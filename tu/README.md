# Tutor Pico – texte pregătite („Mai simplu” și „Harta lecției”)
Un fișier pe limbă: `tu/<limbă>.json` = `{"v": N, "lang": "ro", "s": {"<întrebare>": "explicație mai simplă"}, "m": {"<întrebare>": ["fapt 1", "fapt 2", "fapt 3"]}}`.
- Cheia = textul întrebării din `pack.json` (`b.<limbă>.<materie>`, partea dinaintea lui `§`), exact cum apare acolo, în limba fișierului.
- `s`: 1–2 propoziții foarte simple (max 140 de caractere), pentru un copil care n-a înțeles explicația „De ce?”: cuvinte ușoare, un exemplu din viața de zi cu zi, fără a repeta doar răspunsul.
- `m`: 3–4 fapte scurte (max 110 caractere fiecare) legate de lecție, care formează „harta lecției” în jurul răspunsului corect.
- Fără caracterele < > ` și fără date personale. Doar fapte sigure, potrivite vârstei.
- Telefonul descarcă doar fișierul limbii copilului. Când schimbi un fișier, crește `v` în el și în `tu/index.json`.
- NU pune aceste texte în pack.json (memoria telefonului e limitată).
Matematica nu are nevoie de texte aici: aplicația o explică singură (obiecte, zeci/unități, probă).
