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

Versiunea anterioară de workflow a eșuat cu `First type is not attr!` în AAPT. Rularea `46191874647` a trecut după schimbarea la AAPT2. APK-ul are un singur DEX, un WebView și punți native Android pentru voce, microfon, partajare, invitații, rețea, galerie și actualizări. Modificările Preview sunt ținute în fișiere lizibile, aplicate la puncte de integrare verificate. Această procedură permite recompilarea APK-ului din baza versionată.

Un proiect Gradle/Android Studio complet se poate reconstrui prin separarea interfeței WebView într-un modul de assets și reimplementarea punților native, a notificărilor, serviciului de invitații și regulilor de backup. Manifestul și Smali-ul decodat furnizează contractele de compatibilitate. Pentru paritate sunt necesare teste de integrare pe Android și cu două dispozitive. Proiectul Gradle nativ rămâne o etapă separată.

Scripturile Python includ generatoare de întrebări și povești, producție audio Piper, validare și filtrare de conținut, un patch APK istoric și utilitare pentru Scutul/Raspberry Pi. Pentru baseline și Preview se execută `python validate.py` și verificarea sintactică Python. Generatoarele care rescriu pachetul și utilitarele care schimbă starea dispozitivelor sunt verificate prin citire și sintaxă.

## Rezultatele verificărilor

| Verificare | Rezultat |
| --- | --- |
| Pachet didactic | `validate.py` a validat v30, 1.224 întrebări pe limbă, 3 povești și 21 de povești ale zilei. |
| Sursă | Verificarea sintactică a scripturilor Python și a JavaScript-ului Preview a trecut. Am verificat integritatea ZIP și certificatele celor două APK-uri din repository. |
| Interfață originală și Preview | Chromium a deschis 35 de destinații pentru fiecare variantă fără erori JavaScript la deschidere. Testele au acoperit configurarea, profilul, avatarul, recompensele, raportul, poveștile, biblioteca de limbi, ecranele sociale, harta și intrările în mini-jocuri. |
| Layout | Cele cinci ecrane principale au fost verificate fără derulare orizontală la 320, 360, 412 și 768 pixeli CSS. |
| Progres | Răspunsurile corecte au crescut nivelul, unul greșit l-a redus, iar stelele au rămas după redeschidere. Finalizarea simulată a unei etape a deblocat următorul nod pe hartă și a actualizat progresul unei insule. |
| Generare întrebări | 48 de combinații limbă–clasă în modul mixt și 1.259 de combinații limbă–clasă–materie în modul individual au produs fiecare o serie de 10 întrebări distincte. Două sesiuni de științe au pornit cu întrebări diferite. |
| Piper offline | 840 de clipuri incluse, câte 105 în fiecare din cele opt limbi. În Chromium, cu accesul la internet blocat, s-a redat câte un fișier per limbă. |
| Protecția versiunii originale | `main` a fost verificată la `df362e7a6d60e2a6f67ac7522ff337245ee4ca57`. SHA-256 al APK-ului original este `72ad4055ea897f535e04d7bc755944ce3d8ea0be4b12950a8519576a75036e43`. Certificatul SHA-256 de producție este `f9d1e4ffbce88016548c569d8cffddd6f4ab73458d820e6f6920a963ea54d85a`. |

Testul de deschidere acoperă randarea inițială și nu garantează toate interacțiunile de pe fiecare ecran. Duelurile cu două dispozitive, chatul, invitațiile și notificările, microfonul și camera, sincronizarea online, importul complet de backup, scripturile pe Raspberry Pi și rundele complete ale tuturor mini-jocurilor rămân neverificate cap-coadă. Mai rămân verificarea pe telefoane fizice, un benchmark de performanță și o evaluare auditivă a tuturor înregistrărilor. Ecranele secundare păstrează layoutul lor original sub tema comună.

Rularea GitHub Actions [46194020454](https://github.com/dancicipri1983-lab/scuolagioco-intrebari/actions/runs/46194020454), pentru commitul `87c49aa`, a trecut cu ambele joburi. Pe emulatorul Android 14 (API 34), `adb` a instalat ambele APK-uri pe același dispozitiv. Originalul și Preview au pornit fiecare cu `Status: ok`, iar testul a verificat WebView-ul ambelor aplicații. AAPT2, verificarea și semnarea APK-ului, alinierea și încărcarea artefactului au trecut. Primele încercări au evidențiat lipsa `sdkmanager` pe runner și lipsa temporară a arborelui de accesibilitate după pornire. Workflow-ul instalează explicit SDK-ul, iar testul Android reîncearcă după primul cadru.

APK-ul testat se găsește în [artefactul GitHub Actions](https://github.com/dancicipri1983-lab/scuolagioco-intrebari/actions/runs/46194020454/artifacts/15283046476). SHA-256 al APK-ului este `6c5a85f2f46a8d4dffb35f22d3e340bc8e7de920ef6f26dae39a90f2312b5f8b`. Certificatul Preview are SHA-256 `0daad749ea7b2b1c340b7338497a165b1bbd1a8253668e04b14b00e288d7df27`.

Workflow-ul separat [Voice preview](https://github.com/dancicipri1983-lab/scuolagioco-intrebari/actions/runs/46186118370) a publicat mostre Piper și Kokoro pentru evaluare. Android Preview împachetează corpusul Piper lexical existent în repository.

## Parcursul de aventură

Ecranul principal oferă acces direct la următoarea insulă de parcurs, la hartă, provocarea zilei, recompense și profil. „Explorează” reunește cardurile existente, cu comenzile și condițiile lor de disponibilitate. Prima insulă are o misiune ilustrată cu Pico și patru repere de restaurare a pădurii. Reperele citesc progresul existent, iar numărul de răspunsuri necesare și recompensele sunt gestionate de joc ca înainte. Noile texte sunt disponibile în toate cele opt limbi.

Versiunea nouă afișează `12.4-preview.2` (cod 70). Versiunea de producție folosită ca bază este 12.4 (cod 69). Sistemul de semnare rămâne separat pentru Preview.

În Chromium am comparat ecranele principale din APK-ul Preview anterior și din noul build. Toate cele 58 de comenzi existente au rămas accesibile. Am deschis Biblioteca de limbi din „Explorează”, am parcurs primul quiz al pădurii cu zece răspunsuri, am revenit din ecranul rezultatului și am verificat că reperul restaurat persistă după redeschidere. Am verificat alegerea următoarei insule cu prima marcată completă. Au trecut și verificările de deschidere pentru 35 de destinații, generarea a 480 de întrebări în modul mixt, redarea câte unui clip offline în toate cele opt limbi și verificările de layout la patru dimensiuni.

Am parcurs și misiunea integrală în Chromium, cu cele 35 de răspunsuri din trei etape și confruntarea finală. Jocul a marcat toate patru reperele, a acordat stelele și a deblocat insula următoare. În test au fost reduse pauzele dintre întrebări.

Compilarea a fost verificată cu Apktool 2.10 local și cu Apktool 2.7 în CI. Prima rulare cu versiunea nouă a eșuat deoarece Apktool 2.7 scrie codul de versiune între ghilimele. Patch-ul acceptă ambele formate. APK-ul `12.4-preview.2` este în [artefactul GitHub Actions](https://github.com/dancicipri1983-lab/scuolagioco-intrebari/actions/runs/46195254758/artifacts/15283336543). SHA-256 verificat local este `eb617fda879fa5eddb2813d428beaca266b86b3fa317337c993ea4d6c6c552c5`.

Joburile de compilare și de test Android din [rularea 46195254758](https://github.com/dancicipri1983-lab/scuolagioco-intrebari/actions/runs/46195254758) au trecut pentru commitul `fa06aed`. APK-ul original și `12.4-preview.2` s-au instalat împreună și au pornit pe emulatorul Android 14. Compilarea folosește o cheie Preview distinctă de cea a artefactului Preview anterior.
