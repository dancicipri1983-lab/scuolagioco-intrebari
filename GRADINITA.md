# Întrebări pentru grădiniță (clasa 0, 4–6 ani, copii care NU citesc)

Se adaugă în pack.json ca orice întrebare (`b.<limbă>.<materie>`), cu **clasa 0**:
`0|întrebare scurtă§emoji|răspuns corect|greșit1|greșit2|greșit3`

Reguli (verificate de validate.py):
- **Întrebarea**: max 60 de caractere, o singură cerință, cu cuvinte simple. Aplicația o **citește cu voce** automat (copiii mici nu citesc), deci trebuie să sune natural spusă cu voce tare: de exemplu „Care animal face miau?” sau „Ce purtăm când plouă?”.
- **§emoji** (opțional): imaginea întrebării, 1–5 emoji (de ex. `§🐱`).
- **Răspunsurile**: DOAR emoji (1–3 emoji fiecare, fără litere sau cifre), toate 4 diferite și ușor de deosebit vizual (nu două animale foarte asemănătoare).
- O singură variantă corectă fără ambiguitate; fără frică, violență sau teme triste.
- Teme potrivite: animale și sunetele lor, culori, forme, mărimi, anotimpuri și vreme, corpul, emoții, igienă, siguranță simplă (stradă, foc), mâncare sănătoasă, meserii, obiecte din casă, mijloace de transport.
- Aceeași întrebare, aceeași clasă și aceleași emoji în toate cele 8 limbi (doar textul întrebării se traduce).
- Explicația `bx` (opțional, 80–160 caractere) e tot citită cu voce: propoziții scurte.

Dificultatea se adaptează singură: aplicația urmărește cât de bine răspunde copilul la fiecare materie (nivelurile 1–3) și alege întrebări mai ușoare sau mai grele.
