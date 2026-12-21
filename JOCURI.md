# Pachetul de jocuri (`jocuri.json`)

Conținut nou pentru jocurile din PicoFamilyKids, descărcat de telefon când e online (cel mult o dată la 3 ore).
Telefonul verifică strict fiecare element (`gpack.js`) și ignoră tot ce nu respectă regulile de mai jos.
Înainte de orice commit: `python3 validate_jocuri.py` trebuie să afișeze doar `OK …`.

Format: JSON compact, `ensure_ascii=False`. Câmpuri de bază: `"v"` (număr, +1 la fiecare schimbare), `"date"` (AAAA-LL-ZZ).
Fiecare element are `"a"` = data adăugării (AAAA-LL-ZZ). Elementele adăugate în ultimele 5 zile apar primele în aplicație, cu 🆕.
Numele `"n"` sunt obligatorii în toate cele 8 limbi: it, ro, en, es, fr, de, nb, pl (max 30 de caractere, fără `< > " \ | ``).

## `nr` – Colorează după numere
`"id": {"c": [culori], "g": [rânduri], "n": {nume}, "a": "data"}`
- `id`: 2–16 litere mici/cifre, unic.
- `c`: 2–9 culori `#rrggbb`. Culoarea 1 = cifra 1 etc.
- `g`: grilă PĂTRATĂ 8–16 rânduri, fiecare rând are exact atâtea cifre câte rânduri sunt. Doar cifre 1–9.
- Fiecare culoare din `c` trebuie folosită, iar cifrele nu pot depăși numărul de culori.
- Subiecte: peisaje, animale, flori, plante, vehicule, obiecte, anotimpuri, personaje originale (fără personaje sau mărci protejate).
- Desenul trebuie să se recunoască: contur clar, culori contrastante, fundal într-o singură culoare.

## `dots` – Unește punctele
`{"ic": "emoji", "col": "#rrggbb", "p": [[x,y], …], "n": {nume}, "a": "data"}`
- 5–16 puncte, coordonate întregi 0–100 (0,0 = stânga sus), în ordinea în care copilul le unește; ultimul se leagă automat de primul.
- `ic` = emoji-ul formei (apare când e gata), `col` = culoarea cu care se umple.

## `sim` – Oglinda magică
`{"g": [10 rânduri], "a": "data"}` – fiecare rând are 10 caractere `#` (plin) sau `.` (gol) și e SIMETRIC (citit invers e la fel). Minimum 8 `#`.

## `songs` – Cântece pentru Pianul magic
`{"s": [note], "n": {nume}, "a": "data"}`
- Note: 0 = Do, 1 = Re, 2 = Mi, 3 = Fa, 4 = Sol, 5 = La, 6 = Si, 7 = Do sus; -1 = pauză între fraze. 4–90 de valori.
- Doar melodii din domeniul public (compozitor mort de peste 70 de ani, cântece populare vechi) sau melodii originale scurte, compuse de noi.
- Cântecele cu cel mult 24 de note apar și la grădiniță.

## Limite
- Maximum 80 de tablouri, câte 60 de forme / oglinzi / cântece. Când se depășește, se șterg cele mai vechi (după `a`).
- Fișierul rămâne sub 850 KB.
