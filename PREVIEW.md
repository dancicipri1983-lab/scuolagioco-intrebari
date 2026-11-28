# ScuolaGioco 2.0 Preview

Ramura Android Preview folosește interfața WebView recuperată din `apk/ScuolaGioco.apk` (versiunea 12.4, cod 69, min SDK 24). Repository-ul conține APK-ul și sursa pachetelor didactice, fără proiect Gradle sau fișiere Java/Kotlin originale. APK-ul auxiliar `apk/Scutul.apk` și scripturile Raspberry Pi sunt componente separate ale sistemului.

## Interfață și pedagogie

- `preview/app.js` adaugă profilul copilului, meniul ilustrat, harta insulelor, aspectul recompenselor și modificările de quiz. Legăturile către funcțiile existente și editorul de avatar sunt păstrate. Traseul cu 20 de niveluri pe materie și starea insulelor rămân compatibile cu modelul de date existent.
- `preview/theme.css` definește tema comună și componentele ecranelor principale. Scena și cele șase icoane originale sunt ilustrații generate cu ChatGPT, livrate ca WebP. Pico folosește pozele și accesoriile originale, cu expresii de salut, gândire, vorbire, reușită și încercare din nou.
- Quizul individual, provocarea zilnică și insulele prioritizează întrebările noi. Istoricul local păstrează ultimele 900 de identități normalizate. Sesiunea nu repetă aceeași întrebare prin selectorul Preview. Când materialul este limitat, selectorul preferă întrebările văzute cel mai demult. Modul de recapitulare păstrează repetiția intenționată.
- Clasa aleasă la configurare este indicatorul de vârstă. Exercițiile generate folosesc clasa și nivelul materiei, iar banca prioritizează întrebările apropiate de clasă. Răspunsurile modifică nivelul automat în quizurile individuale și în provocarea zilnică. Nivelurile fixe și dificultatea etapelor rămân disponibile.
- Pachetul de conținut intră în APK pentru prima lansare offline. Vocabularul și propozițiile deja înregistrate cu Piper sunt incluse offline în cele opt limbi. Poveștile păstrează înregistrările și fluxul original, iar întrebările dinamice păstrează sinteza Android, în funcție de vocile instalate. Creditele vocilor sunt în [VOCI.md](VOCI.md) și [CREDITE.md](CREDITE.md).
- Imaginile noi sunt comprimate și au sub 250 KB în total. Grilele mari de avatar folosesc încărcare amânată. Tema respectă preferința de reducere a mișcării. Pentru evaluarea performanței WebView rămâne necesar un dispozitiv Android.

## Compilare și semnare

Workflow-ul **Android Preview** validează conținutul, decodează APK-ul original, rulează `tools/preview_patch.py`, compilează resursele cu AAPT2 din Android Build Tools 35.0.0, aliniază și semnează fișierul. Verifică semnătura, alinierea, pachetul `it.cipri.scuolagioco.preview` și activitatea de lansare. APK-ul și SHA-256 sunt publicate ca artefact al rulării de pe `android-preview`.

Semnarea folosește cheia Preview dacă sunt configurate `PREVIEW_KEYSTORE_BASE64` (PKCS12 cu aliasul `preview`) și `PREVIEW_KEY_PASSWORD`. Fallback-ul generează o cheie distinctă per rulare. Pentru actualizarea peste o versiune Preview anterioară e necesară aceeași cheie. Instalarea separată de producție folosește ID-ul distinct de aplicație. Actualizarea APK-ului din producție este dezactivată în Preview, iar actualizarea pachetului didactic este păstrată.

## Audit și reconstrucție Android

Versiunea anterioară de workflow a eșuat cu `First type is not attr!` în AAPT. Rularea `46191874647` a trecut după schimbarea la AAPT2. APK-ul are un singur DEX, un WebView și punți native Android pentru voce, microfon, partajare, invitații, rețea, galerie și actualizări. Modificările Preview sunt ținute în fișiere lizibile, aplicate la puncte de integrare verificate. Această procedură construiește un APK reproductibil din baza versionată.

Un proiect Gradle/Android Studio complet se poate reconstrui prin separarea interfeței WebView într-un modul de assets și reimplementarea punților native, a notificărilor, serviciului de invitații și regulilor de backup. Manifestul și Smali-ul decodat furnizează contractele de compatibilitate. Pentru paritate sunt necesare teste de integrare pe Android și cu două dispozitive. Proiectul Gradle nativ rămâne o etapă separată.

Scripturile Python includ generatoare de întrebări și povești, producție audio Piper, validare și filtrare de conținut, un patch APK istoric și utilitare pentru Scutul/Raspberry Pi. Pentru baseline și Preview se execută `python validate.py` și verificarea sintactică Python. Generatoarele care rescriu pachetul și utilitarele care schimbă starea dispozitivelor sunt verificate prin citire și sintaxă.
