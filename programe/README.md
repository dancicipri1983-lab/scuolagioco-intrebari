# Programe școlare pe țări (ScuolaGioco)

Un fișier pe țară (`it.json`, `ro.json`, `gb.json`, `es.json`, `fr.json`, `de.json`, `no.json`, `pl.json`) și `index.json` cu versiunea.
Aplicația le descarcă singură la 3 zile; dacă `v` e mai mare decât cea din aplicație, le folosește.

- `grades`: `[id, eticheta locală, vârsta la început, nivel intern 0–13, ciclul]` – nivelul intern = vârsta − 5 (dificultatea întrebărilor).
- `t[id][materie]`: ce se învață (mat, lm = limba maternă, sci, sto, geo, ing, inf, civ).
- `surse`: documentele oficiale (ministere / BOE / gov.uk / Éduscol / KMK / Udir / MEN) din care s-a făcut rezumatul.

Întrebări specifice unei țări în pachete: rândul începe cu `nivel@ȚARĂ|`, de ex. `4@RO|Cine a fost Ștefan cel Mare?|…`. Rândurile fără țară sunt pentru toți.
