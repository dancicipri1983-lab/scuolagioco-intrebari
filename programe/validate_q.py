"""Verifică întrebările pe țări: programe/q/<cc>.json. Rulează din rădăcina depozitului: python3 programe/validate_q.py
Format: {"cc":"RO","lang":"ro","v":N,"q":{"mat":["g|întrebare§emoji|răspuns|greșit1|greșit2|greșit3", ...], "lm":[...], ...}}
g = nivelul intern 0–13 din programe/<cc>.json (grades[i][3]). Materii: mat lm sci sto geo ing inf civ."""
import json, os, sys, glob
sys.path.insert(0, '.')
from cenzura import bad
KEYS = {"mat","lm","sci","sto","geo","ing","inf","civ"}
err = []; tot = 0
idx = json.load(open('programe/index.json'))
for f in sorted(glob.glob('programe/q/*.json')):
    j = json.load(open(f, encoding='utf-8')); cc = j.get('cc')
    prog = json.load(open(f'programe/{cc.lower()}.json', encoding='utf-8'))
    lvls = {g[3] for g in prog['grades']}
    if j.get('lang') != prog['lang']: err.append(f'{f}: lang trebuie să fie {prog["lang"]}')
    if not isinstance(j.get('v'), int) or j['v'] < 1: err.append(f'{f}: v invalid')
    if idx.get('q', {}).get(cc) != j.get('v'): err.append(f'{f}: index.json q.{cc} trebuie să fie {j.get("v")}')
    for k, rows in j.get('q', {}).items():
        if k not in KEYS: err.append(f'{f}: materie necunoscută {k}'); continue
        seen = set()
        for i, ln in enumerate(rows):
            tot += 1; p = ln.split('|')
            if len(p) != 6: err.append(f'{cc}.{k}[{i}] nu are 6 câmpuri'); continue
            if not p[0].isdigit() or int(p[0]) not in lvls: err.append(f'{cc}.{k}[{i}] nivel {p[0]} nu există în {cc}')
            if any(not x.strip() for x in p) or len({x.strip().lower() for x in p[2:]}) != 4: err.append(f'{cc}.{k}[{i}] variante goale/duplicate')
            if any(c in ln for c in '<>`\n\\'): err.append(f'{cc}.{k}[{i}] caractere interzise')
            if len(p[1]) > 260 or any(len(x) > 90 for x in p[2:]): err.append(f'{cc}.{k}[{i}] prea lung')
            q = p[1].split('§')[0].strip().lower()
            if q in seen: err.append(f'{cc}.{k}[{i}] duplicat')
            seen.add(q)
            w = bad(ln, prog['lang'])
            if w: err.append(f'{cc}.{k}[{i}] cuvânt nepotrivit: {w}')
print('\n'.join(err[:60]) if err else f'OK · {tot} întrebări pe țări')
sys.exit(1 if err else 0)
