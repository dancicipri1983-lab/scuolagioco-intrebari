# Explicații pentru întrebările generate de aplicație („De ce?”)
Un fișier pe limbă: `xq/<limbă>.json` = `{"v": N, "lang": "ro", "xq": {"<cheie>": "explicație"}}` (cheile vin din tools/explicatii_lipsa.json).
Telefonul descarcă doar fișierul limbii lui. Când adaugi/schimbi explicații: crește `v` în fișierul limbii și în `xq/index.json` (`v` = cel mai mare).
NU le pune înapoi în pack.json: pachetul se salvează în memoria telefonului (limită ~5 milioane de caractere), iar dacă se umple, jocul nu mai poate salva progresul și actualizările.
