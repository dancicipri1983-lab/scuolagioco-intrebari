import pathlib, subprocess, urllib.request, tempfile, wave
from piper import PiperVoice
from kokoro import KPipeline
import soundfile as sf
from scipy.io.wavfile import write
OUT=pathlib.Path("voice-samples")
OUT.mkdir(exist_ok=True)
TEXT={
"ro":["Bună! Sunt Pico! Ești pregătit pentru o aventură?","Cât fac trei plus patru? Gândește-te puțin.","Într-o pădure fermecată trăia un iepuraș curios."],
"it":["Ciao! Sono Pico! Sei pronto per una nuova avventura?","Quanto fa tre più quattro? Pensaci un momento.","In un bosco incantato viveva un coniglietto curioso."],
"en":["Hello! I'm Pico! Are you ready for a new adventure?","What is three plus four? Think for a moment.","Once upon a time, a curious rabbit lived in an enchanted forest."],
"de":["Hallo! Ich bin Pico! Bist du bereit für ein Abenteuer?","Wie viel ist drei plus vier? Denk kurz nach.","In einem Zauberwald lebte ein neugieriges Kaninchen."],
"fr":["Salut ! Je suis Pico ! Tu es prêt pour une aventure ?","Combien font trois plus quatre ? Réfléchis un instant.","Dans une forêt enchantée vivait un petit lapin curieux."],
"es":["¡Hola! Soy Pico. ¿Estás listo para una aventura?","¿Cuánto son tres más cuatro? Piénsalo un momento.","En un bosque encantado vivía un conejito curioso."],
"nb":["Hei! Jeg er Pico! Er du klar for et eventyr?","Hva er tre pluss fire? Tenk litt.","I en fortryllet skog bodde en nysgjerrig kanin."],
"pl":["Cześć! Jestem Pico! Czy jesteś gotowy na przygodę?","Ile to jest trzy plus cztery? Pomyśl chwilę.","W zaczarowanym lesie mieszkał ciekawski królik."]}
MODELS={"ro":["ro_RO-mihai-medium"],"it":["it_IT-paola-medium","it_IT-serena-medium"],"en":["en_GB-cori-medium","en_US-joe-medium","en_US-kristin-medium"],"de":["de_DE-kerstin-medium","de_DE-thorsten-medium"],"fr":["fr_FR-siwis-medium"],"es":["es_ES-davefx-medium","es_ES-sharvard-medium"],"nb":["no_NO-talesyntese-medium"],"pl":["pl_PL-gosia-medium","pl_PL-darkman-medium"]}
K={"it":("i",["if_sara","im_nicola"]),"en":("a",["af_heart","af_bella","am_adam","am_michael"]),"fr":("f",["ff_siwis"]),"es":("e",["ef_dora","em_alex"])}
errors=[]
def encode(wav,engine,lang,name,i):
    dest=OUT/engine/lang/name
    dest.mkdir(parents=True,exist_ok=True)
    subprocess.run(["ffmpeg","-y","-loglevel","error","-i",str(wav),"-c:a","libmp3lame","-b:a","96k",str(dest/(["pico","profesor","narator"][i]+".mp3"))],check=True)
with tempfile.TemporaryDirectory() as tmp:
    root=pathlib.Path(tmp)
    wav=root/"sample.wav"
    for lang,names in MODELS.items():
        for name in names:
            try:
                locale,person,quality=name.split("-")
                url=f"https://huggingface.co/rhasspy/piper-voices/resolve/main/{locale.split('_')[0]}/{locale}/{person}/{quality}/{name}"
                model=root/(name+".onnx")
                for ext in [".onnx",".onnx.json"]:
                    urllib.request.urlretrieve(url+ext,root/(name+ext))
                voice=PiperVoice.load(str(model))
                for i,t in enumerate(TEXT[lang]):
                    with wave.open(str(wav),"wb") as wf: voice.synthesize_wav(t,wf)
                    encode(wav,"piper",lang,name,i)
            except Exception as e: errors.append(f"{name}: {e}")
    for lang,(code,names) in K.items():
        try: pipeline=KPipeline(lang_code=code,repo_id="hexgrad/Kokoro-82M")
        except Exception as e:
            errors.append(f"Kokoro {lang}: {e}"); continue
        for name in names:
            try:
                import numpy as np
                for i,t in enumerate(TEXT[lang]):
                    audio=np.concatenate([a.detach().cpu().numpy() if hasattr(a,"detach") else a for _,_,a in pipeline(t,voice=name)])
                    sf.write(wav,audio,24000)
                    encode(wav,"kokoro",lang,name,i)
            except Exception as e: errors.append(f"{name}: {e}")
(OUT/"report.txt").write_text("\n".join(errors) or "No generation errors",encoding="utf-8")
if not list(OUT.rglob("*.mp3")): raise RuntimeError("No audio generated")
