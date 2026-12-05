# Programe școlare pe țări (ScuolaGioco)

Un fișier pe țară (`it.json`, `ro.json`, `gb.json`, `es.json`, `fr.json`, `de.json`, `no.json`, `pl.json`) și `index.json` cu versiunea.
Aplicația le descarcă singură la 3 zile; dacă `v` e mai mare decât cea din aplicație, le folosește.

- `grades`: `[id, eticheta locală, vârsta la început, nivel intern 0–13, ciclul]` – nivelul intern = vârsta − 5 (dificultatea întrebărilor).
- `t[id][materie]`: ce se învață (mat, lm = limba maternă, sci, sto, geo, ing, inf, civ).
- `surse`: documentele oficiale (ministere / BOE / gov.uk / Éduscol / KMK / Udir / MEN) din care s-a făcut rezumatul.

Întrebări specifice unei țări în pachete: rândul începe cu `nivel@ȚARĂ|`, de ex. `4@RO|Cine a fost Ștefan cel Mare?|…`. Rândurile fără țară sunt pentru toți.

## Versiuni de programă pe generații (`vers`, opțional)
Când o țară schimbă programa treptat (de ex. Italia, DM 221/2025), `vers` spune ce programă are copilul, după anul în care a început ciclul:
- `start`: primul an școlar cu programa nouă; `new` / `old`: codurile programelor; `stages`: clasele fiecărui ciclu, în ordine.
- Clasa a i-a din ciclu în anul școlar Y a început în Y−i+1: dacă e ≥ `start` → `new`, altfel `old`. `all`: ciclu cu o singură programă. `exc`: excepții (clasa `g`, din anul `y`, materiile `s` → `new`).
- `lab`: numele programelor (it/ro/en), `reg`: regiuni cu ordinamente proprii (doar notă, nu se schimbă temele), `tv[cod][clasă][materie]`: text care înlocuiește `t` pentru acea programă (gol = la fel ca `t`).
Textele din `tv` se adaugă doar din surse oficiale.
