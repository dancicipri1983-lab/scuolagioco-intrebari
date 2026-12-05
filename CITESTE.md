# „Citește și înțelege” (cheia "rc" din pack.json)
Listă de texte scurte cu întrebări de înțelegere, ca la probele INVALSI:
```json
"rc": [{"id": "r001", "c": 2, "ic": "🐿️",
        "ti": {"ro": "Veverița Lulu", "it": "...", "en": "...", "es": "...", "fr": "...", "de": "...", "nb": "...", "pl": "..."},
        "t":  {"ro": "textul…", "...": "..."},
        "q":  {"ro": ["Unde locuiește Lulu?|într-un stejar|într-o peșteră|într-un lac|pe un nor", "..."], "...": [...]}}]
```
- id: „r” + număr (r001, r002…), unic · c: clasa 0–13 · ic: un emoji · ti: titlul (max 80 caractere) în 8 limbi
- t: textul în 8 limbi (it, ro, en, es, fr, de, nb, pl), max 1600 caractere; clasa 1: 3–5 propoziții scurte; clasa 3: 8–12 propoziții; clasa 5+: 2–3 paragrafe. Texte ORIGINALE (povestiri, texte informative despre natură, științe, locuri, obiceiuri), fără personaje protejate.
- q: 4–6 întrebări pe limbă, „întrebare|corect|greșit1|greșit2|greșit3”, aceeași ordine în toate limbile. Răspunsul se găsește în text (sau se deduce clar din el): cine, ce, unde, când, de ce, ce înseamnă un cuvânt, care e ideea principală.
- Fără caracterele < > ` și fără „|” în texte; fără date personale.
- Telefonul arată textele clasei copilului (±1) și păstrează doar limba copilului + it + en.
