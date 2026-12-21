#!/usr/bin/env python3
"""Verifică jocuri.json (Pachetul de jocuri PicoFamilyKids) – aceleași reguli ca aplicația (gpack.js) + mai stricte.
Rulează: python3 validate_jocuri.py   → trebuie să afișeze doar „OK …”."""
import json, re, sys, unicodedata
L = ['it', 'ro', 'en', 'es', 'fr', 'de', 'nb', 'pl']
err = []
def E(m): err.append(m)
raw = open('jocuri.json', encoding='utf-8').read()
if len(raw.encode()) > 850_000: E('jocuri.json > 850 KB')
j = json.loads(raw)
if not isinstance(j.get('v'), int) or j['v'] < 1: E('v lipsă')
if not re.fullmatch(r'\d{4}-\d{2}-\d{2}', j.get('date', '')): E('date lipsă')
HEX = re.compile(r'^#[0-9a-fA-F]{6}$'); DAY = re.compile(r'^\d{4}-\d{2}-\d{2}$')
try:
    cz = json.load(open('cenzura.json', encoding='utf-8'))
    bad = set(w.rstrip('*') for k, v in cz.items() if isinstance(v, list) for w in v if isinstance(w, str) and len(w) > 3)
except Exception: bad = set()
def nm(n, where):
    if not isinstance(n, dict): return E(f'{where}: n lipsă')
    for l in L:
        s = n.get(l)
        if not isinstance(s, str) or not s.strip(): E(f'{where}: lipsește numele în {l}'); continue
        if len(s) > 30: E(f'{where}: nume prea lung în {l}')
        if re.search(r'[<>`"\\|]', s): E(f'{where}: caractere interzise în {l}')
        low = unicodedata.normalize('NFD', s.lower()); low = ''.join(c for c in low if unicodedata.category(c) != 'Mn')
        for w in re.findall(r'\w+', low):
            if any(w.startswith(b) for b in bad): E(f'{where}: cuvânt nepotrivit „{w}” în {l}')
def emo(e): return isinstance(e, str) and 0 < len(e) <= 4 and not re.search(r'[A-Za-z0-9<>]', e)
nr = j.get('nr', {})
if len(nr) > 80: E('nr: maximum 80 de tablouri')
for id, p in nr.items():
    w = f'nr.{id}'
    if not re.fullmatch(r'[a-z0-9]{2,16}', id): E(f'{w}: id invalid')
    c, g = p.get('c', []), p.get('g', [])
    if not (2 <= len(c) <= 9) or not all(isinstance(x, str) and HEX.match(x) for x in c): E(f'{w}: culori invalide')
    if not (8 <= len(g) <= 16) or not all(isinstance(r, str) and len(r) == len(g) and re.fullmatch(r'[1-9]+', r) for r in g): E(f'{w}: grila trebuie pătrată 8–16, doar cifre 1–9')
    used = set(''.join(g))
    if used != {str(i + 1) for i in range(len(c))}: E(f'{w}: fiecare culoare 1..{len(c)} trebuie folosită, fără altele (are {sorted(used)})')
    if not DAY.match(p.get('a', '')): E(f'{w}: a (data adăugării) lipsă')
    nm(p.get('n'), w)
for i, d in enumerate(j.get('dots', [])):
    w = f'dots[{i}]'
    if not emo(d.get('ic')): E(f'{w}: ic trebuie să fie un emoji')
    if not HEX.match(str(d.get('col', ''))): E(f'{w}: col invalid')
    pts = d.get('p', [])
    if not (5 <= len(pts) <= 16) or not all(isinstance(q, list) and len(q) == 2 and all(isinstance(x, int) and 0 <= x <= 100 for x in q) for q in pts): E(f'{w}: 5–16 puncte [x,y] întregi 0–100')
    if not DAY.match(d.get('a', '')): E(f'{w}: a lipsă')
    nm(d.get('n'), w)
for i, h in enumerate(j.get('sim', [])):
    g = h.get('g', []); w = f'sim[{i}]'
    if len(g) != 10 or not all(isinstance(r, str) and re.fullmatch(r'[#.]{10}', r) and r == r[::-1] for r in g): E(f'{w}: 10 rânduri × 10 caractere # sau ., simetrice')
    elif ''.join(g).count('#') < 8: E(f'{w}: prea puține pătrățele')
    if not DAY.match(h.get('a', '')): E(f'{w}: a lipsă')
for i, s in enumerate(j.get('songs', [])):
    w = f'songs[{i}]'; a = s.get('s', [])
    if not (4 <= len(a) <= 90) or not all(isinstance(x, int) and -1 <= x <= 7 for x in a) or len([x for x in a if x >= 0]) < 4: E(f'{w}: note 0–7 (Do..Do sus), -1 = pauză, 4–90')
    if not DAY.match(s.get('a', '')): E(f'{w}: a lipsă')
    nm(s.get('n'), w)
for k in ('dots', 'sim', 'songs'):
    if len(j.get(k, [])) > 60: E(f'{k}: maximum 60')
if err:
    print('\n'.join('EROARE ' + e for e in err)); sys.exit(1)
print(f"OK v{j['v']} · {len(nr)} tablouri · {len(j.get('dots',[]))} forme · {len(j.get('sim',[]))} oglinzi · {len(j.get('songs',[]))} cântece")
