#!/usr/bin/env python3
"""Actualizează automat lista de cuvinte nepotrivite (cenzura.json → "_auto") din liste publice:
  - LDNOOBW (Shutterstock), CC BY 4.0 — it, en, es, fr, de, no, pl
  - censor-text/profanity-list, domeniu public (Unlicense) — aceleași limbi
Lista "ro"/"it"/... de sus (scrisă de noi) rămâne neatinsă și e singura care BLOCHEAZĂ publicarea întrebărilor.
"_auto" e folosită doar de aplicație pentru chat și porecle.
Siguranță împotriva cuvintelor nevinovate:
  - se sar cuvintele din "_permis" (ex. „pesce”, „regina”, „concha”, „Troia”)
  - se sar cuvintele care apar deja în întrebările/poveștile noastre din pack.json (folosite nevinovat)
  - se sar intrările cu cifre, mai scurte de 3 litere sau mai lungi de 2 cuvinte
Folosire: python3 tools/cenzura_sync.py   (scrie cenzura.json doar dacă s-a schimbat ceva)"""
import json, os, re, sys, unicodedata, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SURSE = {
    'ldnoobw': ('https://raw.githubusercontent.com/LDNOOBW/List-of-Dirty-Naughty-Obscene-and-Otherwise-Bad-Words/master/{f}',
                {'it': 'it', 'en': 'en', 'es': 'es', 'fr': 'fr', 'de': 'de', 'nb': 'no', 'pl': 'pl'}),
    'censor-text': ('https://raw.githubusercontent.com/censor-text/profanity-list/main/list/{f}.txt',
                    {'it': 'it', 'en': 'en', 'es': 'es', 'fr': 'fr', 'de': 'de', 'nb': 'no', 'pl': 'pl'}),
}
L8 = ['it', 'ro', 'en', 'es', 'fr', 'de', 'nb', 'pl']


def norm(s):
    s = str(s).lower().replace('ß', 'ss').replace('ł', 'l').replace('ø', 'o').replace('æ', 'ae')
    return ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn').strip()


def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'ScuolaGioco-filter-sync'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode('utf-8', 'replace')


def vocab(pack):
    """cuvintele folosite în conținutul nostru, pe limbi"""
    out = {l: set() for l in L8}
    tok = re.compile(r"[^\W\d_]+", re.U)

    def walk(o, lang):
        if isinstance(o, dict):
            for k, v in o.items():
                walk(v, k if k in L8 else lang)
        elif isinstance(o, list):
            for v in o:
                walk(v, lang)
        elif isinstance(o, str) and lang:
            for t in tok.findall(norm(o)):
                out[lang].add(t)
    walk(pack, None)
    return out


def main():
    cz_path = os.path.join(ROOT, 'cenzura.json')
    cz = json.load(open(cz_path, encoding='utf-8'))
    pack = json.load(open(os.path.join(ROOT, 'pack.json'), encoding='utf-8'))
    voc = vocab(pack)
    permis = {l: {norm(w) for w in cz.get('_permis', {}).get(l, [])} for l in L8}
    core = {l: {norm(w).rstrip('*') for w in cz.get(l, [])} for l in L8}
    auto = {l: set() for l in L8}
    sarite = {l: 0 for l in L8}
    for nume, (tpl, files) in SURSE.items():
        for l, f in files.items():
            try:
                txt = fetch(tpl.format(f=f))
            except Exception as e:
                print(f'! {nume}/{f}: {e}', file=sys.stderr)
                continue
            for line in txt.splitlines():
                w = norm(line.split('#')[0])
                if not w or len(w) < 3 or re.search(r'\d', w) or len(w.split()) > 2 or not re.fullmatch(r"[a-z' -]+", w):
                    continue
                if w in permis[l] or w in core[l]:
                    continue
                if any(t in voc[l] for t in w.split()):
                    sarite[l] += 1
                    continue
                auto[l].add(w)
    nou = {l: sorted(auto[l]) for l in L8 if auto[l]}
    vechi = cz.get('_auto', {})
    if nou == vechi:
        print('fără schimbări')
        return 0
    cz['_auto'] = nou
    cz['_auto_surse'] = 'LDNOOBW (CC BY 4.0, Shutterstock) + censor-text/profanity-list (public domain)'
    cz['_v'] = int(cz.get('_v', 0)) + 1
    json.dump(cz, open(cz_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    for l in L8:
        a, b = set(vechi.get(l, [])), set(nou.get(l, []))
        if a != b:
            print(f'{l}: {len(b)} cuvinte (+{len(b - a)} / -{len(a - b)}), sărite fiind folosite în joc: {sarite[l]}')
    print(f'cenzura.json actualizat, _v={cz["_v"]}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
