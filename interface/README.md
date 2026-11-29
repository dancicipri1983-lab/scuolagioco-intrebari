# Flux comun pentru actualizări ScuolaGioco

Sursele de publicare sunt `interface.js` și `interface.css` pe ramura `android-preview`. Fiecare pachet include toate schimbările de interfață față de APK-ul de bază. Claude și Codex își pot porni lucrul de la aceeași ramură, pot valida contribuțiile în pull request și pot integra modificările prin accesul GitHub deja autorizat. O publicare este declanșată când aceste fișiere se schimbă pe ramura comună. Workflow-ul verifică împachetarea, semnătura și respingerea unei modificări neautorizate a pachetului înainte de publicare.

## Configurare unică în mediul care deține cheia

- Creează în GitHub Actions mediul `ui-production`. Limitează deploy-urile la ramura de încredere `android-preview` și accesul de scriere la colaboratorii autorizați. Pentru flux autonom, nu configura aprobări obligatorii la fiecare deploy. Contribuțiile din pull request rulează cu o cheie temporară.
- Adaugă cheia RSA privată de **interfață**, exact cea care corespunde cheii publice incluse în APK-ul 12.5, ca secret `SCUOLAGIOCO_UI_SIGNING_KEY` în acest mediu. Din mediul care deține cheia, cu un CLI autorizat:

  ```bash
  gh secret set SCUOLAGIOCO_UI_SIGNING_KEY \
    --repo dancicipri1983-lab/scuolagioco-intrebari --env ui-production \
    < /root/scuolagioco-interface-private/signing.pem
  ```

- Calculează SHA-256 al cheii publice DER din fișierul `interface-public-key.txt` efectiv inclus în APK-ul instalat. Salvează amprenta hexazecimală cu litere mici în variabila mediului `SCUOLAGIOCO_UI_PUBLIC_KEY_SHA256`. Workflow-ul compară amprenta înainte să semneze.

  ```bash
  base64 -d < app/src/main/assets/interface-public-key.txt | sha256sum
  ```

- Opțional, dacă versiunea 12.5 a instalat deja un pachet de test cu un număr mai mare decât cel publicat, setează în mediu `SCUOLAGIOCO_UI_MIN_VERSION` la următorul număr disponibil.
- Activează variabila repository `SCUOLAGIOCO_UI_AUTO_PUBLISH=true` după confirmarea canalului 12.5. Următorul commit cu modificări sub `interface/` va semna pachetul și va publica exclusiv `main/updates/interface.json`. Setarea variabilei activează publicarea pe canalul citit de APK-ul instalat.
- Cheia originală de semnare APK rămâne în mediul de compilare. Workflow-ul pentru interfață nu cere acces la ea. Permisiunea de scriere a tokenului GitHub Actions și regulile ramurii `main` trebuie să permită commitul botului de publicare.

## După configurare

Codex și Claude lucrează din aceeași sursă, fiecare în mediul său cu acces GitHub. Pachetele se numerotează pornind de la ultimul pachet semnat din canal. O modificare concurentă pe `main` poate respinge push-ul. Rerularea jobului recitește versiunea și semnează din nou pentru următorul număr. Codul din APK, `version.json` și `pack.json` sunt în afara acestui flux. Utilizatorul primește notificarea și confirmă instalarea din aplicație. Schimbările native Android au propriul flux de semnare APK.

Fiecare asistent lucrează când primește o sarcină. GitHub automatizează validarea, semnarea și publicarea; nu pornește asistenții pentru a decide singuri ce funcții să construiască.
