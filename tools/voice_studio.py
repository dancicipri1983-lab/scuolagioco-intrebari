"""Voice Studio – generează vocile poveștilor cu un motor TTS ales, fără să schimbe aplicația.

Ieșirea are aceeași formă ca gen_audio.py: audio/<poveste>/<limbă>/<scenă>.mp3 (sau .opus),
deci aplicația le redă la fel; dacă un fișier lipsește, aplicația folosește vocea telefonului (sistemul actual).

Motoare (se aleg pe limbă în tools/voice_studio.json, cu rezervă automată):
  piper      – implicit, local, gratuit, toate cele 8 limbi (sistemul actual)
  moss_nano  – MOSS-TTS-Nano (Apache-2.0), CPU; NU are română și norvegiană → rezervă piper
  moss15     – MOSS-TTS-Local-Transformer-v1.5 (are română), doar pe calculator cu GPU
  chirp      – Google Chirp 3 HD: DEZACTIVAT (cu plată; doar cu acordul lui Cipri și cheie în GOOGLE_TTS_KEY)

Cache: audio/.vs_manifest.json ține pentru fiecare fișier amprenta (motor|voce|limbă|text).
Un fișier se regenerează doar dacă textul, vocea sau motorul s-au schimbat.

Comenzi:
  python3 tools/voice_studio.py build [--story ID] [--lang it] [--format mp3|opus]
  python3 tools/voice_studio.py regen --story ID --lang it --scene 3      (o singură replică, ex. pronunție greșită)
  python3 tools/voice_studio.py status
"""
import json, os, sys, hashlib, subprocess, argparse, tempfile, shutil
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import gen_audio as GA  # alocarea vocilor pe personaje (CV, voice_for) și modelele Piper

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFG_F = os.path.join(ROOT, 'tools', 'voice_studio.json')
MAN_F = os.path.join(ROOT, 'audio', '.vs_manifest.json')
LANGS = ['it', 'ro', 'en', 'es', 'fr', 'de', 'nb', 'pl']
NANO_LANGS = {'it', 'en', 'es', 'fr', 'de', 'pl'}
M15_LANGS = {'it', 'ro', 'en', 'es', 'fr', 'de', 'pl'}
DEFAULT_CFG = {
    "engines": {l: ["piper"] for l in LANGS},  # ordinea = preferință, apoi rezervă
    "moss_nano": {"python": "", "repo": "", "voices": {"f": "Ava", "m": "Adam", "narr": "Bella"}, "ref": {}},
    "moss15": {"python": "", "script": ""},
    "chirp": {"enabled": False}
}


def cfg():
    c = json.loads(json.dumps(DEFAULT_CFG))
    if os.path.exists(CFG_F):
        u = json.load(open(CFG_F))
        for k, v in u.items():
            c[k] = {**c.get(k, {}), **v} if isinstance(v, dict) and isinstance(c.get(k), dict) else v
    return c


def fp(*parts):
    return hashlib.sha256('|'.join(map(str, parts)).encode()).hexdigest()[:20]


def encode(wav, out, fmt, pitch=1.0):
    pit = max(.86, min(1.18, pitch))
    af = (f'rubberband=pitch={pit:.3f}:pitchq=quality:formant=preserved,' if abs(pit - 1) > .01 else '') + 'aresample=24000'
    codec = ['-c:a', 'libopus', '-b:a', '24k'] if fmt == 'opus' else ['-c:a', 'libmp3lame', '-b:a', '48k']
    os.makedirs(os.path.dirname(out), exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', af, '-ac', '1'] + codec + [out], check=True)


# ---------------- motoare: fiecare întoarce (wav, eticheta_vocii) sau ridică excepție ----------------
def eng_piper(text, lang, who, chars, C, tmp):
    (m, spk), pit, spd = GA.voice_for(lang, who, chars)
    cmd = ['piper', '-m', GA.model(m), '-f', tmp, '--length-scale', str(round(spd, 2))]
    if spk is not None: cmd += ['--speaker', str(spk)]
    subprocess.run(cmd, input=text.encode(), check=True, capture_output=True)
    return tmp, f'piper:{m}:{spk}', pit


def eng_moss_nano(text, lang, who, chars, C, tmp):
    if lang not in NANO_LANGS: raise RuntimeError('limbă nesuportată de MOSS-TTS-Nano')
    N = C['moss_nano']
    if not N.get('python') or not N.get('repo'): raise RuntimeError('moss_nano neconfigurat (python, repo)')
    g = 'narr' if not who else ((((chars.get(who) or {}) if isinstance(chars.get(who), dict) else {}).get('v') or {}).get('g') or GA.CV.get(who, ('f',))[0])
    ref = (N.get('ref') or {}).get(f'{lang}_{g}') or (N.get('ref') or {}).get(lang)
    code = ("import sys,os;sys.path.insert(0,sys.argv[1]);os.chdir(sys.argv[1]);from onnx_tts_runtime import OnnxTtsRuntime as R;"
            "r=R(model_dir=None,thread_count=os.cpu_count(),max_new_frames=500,do_sample=True,sample_mode='fixed',execution_provider='cpu');"
            "kw=dict(voice='',prompt_audio_path=sys.argv[4]) if sys.argv[4] else dict(voice=sys.argv[5]);"
            "r.synthesize(text=sys.argv[2],output_audio_path=sys.argv[3],sample_mode='fixed',do_sample=True,streaming=False,max_new_frames=500,"
            "voice_clone_max_text_tokens=75,enable_wetext=False,enable_normalize_tts_text=True,seed=7,**kw)")
    voice = N['voices'].get(g, 'Ava')
    subprocess.run([N['python'], '-c', code, N['repo'], text, tmp, ref or '', voice], check=True, capture_output=True)
    return tmp, f'moss_nano:{os.path.basename(ref) if ref else voice}', 1.0


def eng_moss15(text, lang, who, chars, C, tmp):
    if lang not in M15_LANGS: raise RuntimeError('limbă nesuportată de MOSS-TTS v1.5')
    M = C['moss15']
    if not M.get('python') or not M.get('script'): raise RuntimeError('moss15 neconfigurat (necesită GPU)')
    subprocess.run([M['python'], M['script'], lang, text, tmp], check=True, capture_output=True)
    return tmp, 'moss15', 1.0


def eng_chirp(text, lang, who, chars, C, tmp):
    raise RuntimeError('Chirp 3 HD dezactivat: serviciu cu plată, necesită aprobarea lui Cipri')


ENGINES = {'piper': eng_piper, 'moss_nano': eng_moss_nano, 'moss15': eng_moss15, 'chirp': eng_chirp}


def synth(text, lang, who, chars, out, C, man, fmt, force=False):
    """Încearcă motoarele în ordinea din config; dacă unul eșuează trece la următorul (rezervă).
    Nu regenerează dacă amprenta e aceeași și fișierul există."""
    rel = os.path.relpath(out, ROOT)
    errors = []
    for e in C['engines'].get(lang, ['piper']):
        key = fp(e, lang, who, text, fmt)
        if not force and man.get(rel, {}).get('fp') == key and os.path.exists(out):
            return 'cache'
        with tempfile.TemporaryDirectory() as d:
            try:
                wav, vlabel, pit = ENGINES[e](text, lang, who, chars, C, os.path.join(d, 'a.wav'))
                encode(wav, out, fmt, pit)
                man[rel] = {'fp': key, 'engine': e, 'voice': vlabel, 'bytes': os.path.getsize(out)}
                return e
            except Exception as ex:
                errors.append(f'{e}: {ex}')
    raise RuntimeError('; '.join(errors))


def stories(j, sid=None):
    for s in j.get('st', []) + j.get('dz', []) + j.get('bz', []) + j.get('ep', []) + j.get('av', []):
        if not sid or s.get('id') == sid: yield s


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('cmd', choices=['build', 'regen', 'status'])
    ap.add_argument('--story'); ap.add_argument('--lang'); ap.add_argument('--scene', type=int)
    ap.add_argument('--format', default='mp3', choices=['mp3', 'opus'])
    a = ap.parse_args()
    C = cfg(); j = json.load(open(os.path.join(ROOT, 'pack.json'))); chars = j.get('ch', {})
    man = json.load(open(MAN_F)) if os.path.exists(MAN_F) else {}
    if a.cmd == 'status':
        from collections import Counter
        print('fișiere:', len(man), dict(Counter(v['engine'] for v in man.values())), 'motoare:', C['engines']); return
    stats = {}
    for s in stories(j, a.story):
        if 'sc' not in s: continue
        for lang in ([a.lang] if a.lang else LANGS):
            for i, sc in enumerate(s['sc']):
                if a.scene is not None and i != a.scene: continue
                t = (sc.get('t') or {}).get(lang)
                if not t: continue
                out = os.path.join(ROOT, 'audio', s['id'], lang, f'{i}.{a.format}')
                try:
                    r = synth(t, lang, sc.get('w', ''), chars, out, C, man, a.format, force=(a.cmd == 'regen'))
                except Exception as ex:
                    r = 'eroare'; print('EROARE', s['id'], lang, i, ex)
                stats[r] = stats.get(r, 0) + 1
            json.dump(man, open(MAN_F, 'w'), indent=0, ensure_ascii=False)
    print('gata:', stats)


if __name__ == '__main__':
    main()
