/* ScuolaGioco 12.5 interface update. */
(() => {
  const labels = {
    ro: ['Explorează', 'Profilul meu', 'Recompense'],
    it: ['Esplora', 'Il mio profilo', 'Ricompense'],
    en: ['Explore', 'My profile', 'Rewards'],
    es: ['Explorar', 'Mi perfil', 'Premios'],
    fr: ['Explorer', 'Mon profil', 'Récompenses'],
    de: ['Entdecken', 'Mein Profil', 'Belohnungen'],
    nb: ['Utforsk', 'Min profil', 'Belønninger'],
    pl: ['Odkrywaj', 'Mój profil', 'Nagrody'],
  };
  const words = () => labels[LC] || labels.en;
  const journey = {
    "ro": [
      "Continuă aventura",
      "Alege o insulă",
      "Aventura de azi",
      "Ajută-l pe Pico să refacă pădurea. Fiecare etapă trecută deblochează următoarea.",
      "🌱 Semințe",
      "🍄 Ciuperci",
      "🌿 Puieți",
      "🌳 Pădure"
    ],
    "it": [
      "Continua l’avventura",
      "Scegli un’isola",
      "L’avventura di oggi",
      "Aiuta Pico a far rinascere il bosco. Ogni tappa superata sblocca la prossima.",
      "🌱 Semi",
      "🍄 Funghi",
      "🌿 Germogli",
      "🌳 Bosco"
    ],
    "en": [
      "Continue adventure",
      "Choose an island",
      "Today’s adventure",
      "Help Pico restore the forest. Each completed stage unlocks the next.",
      "🌱 Seeds",
      "🍄 Mushrooms",
      "🌿 Saplings",
      "🌳 Forest"
    ],
    "es": [
      "Continúa la aventura",
      "Elige una isla",
      "La aventura de hoy",
      "Ayuda a Pico a recuperar el bosque. Cada etapa superada desbloquea la siguiente.",
      "🌱 Semillas",
      "🍄 Setas",
      "🌿 Brotes",
      "🌳 Bosque"
    ],
    "fr": [
      "Continuer l’aventure",
      "Choisir une île",
      "L’aventure du jour",
      "Aide Pico à restaurer la forêt. Chaque étape réussie débloque la suivante.",
      "🌱 Graines",
      "🍄 Champignons",
      "🌿 Pousses",
      "🌳 Forêt"
    ],
    "de": [
      "Abenteuer fortsetzen",
      "Wähle eine Insel",
      "Das heutige Abenteuer",
      "Hilf Pico, den Wald wieder aufzubauen. Jede geschaffte Etappe schaltet die nächste frei.",
      "🌱 Samen",
      "🍄 Pilze",
      "🌿 Setzlinge",
      "🌳 Wald"
    ],
    "nb": [
      "Fortsett eventyret",
      "Velg en øy",
      "Dagens eventyr",
      "Hjelp Pico med å gjenreise skogen. Hvert fullførte trinn låser opp det neste.",
      "🌱 Frø",
      "🍄 Sopp",
      "🌿 Småtrær",
      "🌳 Skog"
    ],
    "pl": [
      "Kontynuuj przygodę",
      "Wybierz wyspę",
      "Dzisiejsza przygoda",
      "Pomóż Pico odbudować las. Każdy ukończony etap odblokowuje następny.",
      "🌱 Nasiona",
      "🍄 Grzyby",
      "🌿 Sadzonki",
      "🌳 Las"
    ]
  };
  const journeyWords = () => journey[LC] || journey.en;
  function nextIsland() {
    const progress = islSt();
    return ISL.findIndex((_, index) => index <= progress.u && (progress.l[index] || 0) < 4);
  }

  function button(label, action, icon) {
    const element = document.createElement('button');
    element.type = 'button';
    element.className = 'sg-journey-button';
    if (icon) {
      const visual = document.createElement('span');
      visual.setAttribute('aria-hidden', 'true');
      visual.textContent = icon;
      element.append(visual);
    }
    element.append(document.createTextNode(label));
    element.addEventListener('click', action);
    return element;
  }

  const schoolLabels = {
    it: ['Programma scolastica', 'Scegli la classe della primaria', 'In preparazione'],
    ro: ['Programa școlară', 'Alege clasa din ciclul primar', 'În pregătire'],
    en: ['School curriculum', 'Choose a primary school grade', 'In preparation'],
    es: ['Programa escolar', 'Elige un curso de primaria', 'En preparación'],
    fr: ['Programme scolaire', 'Choisis une classe du primaire', 'En préparation'],
    de: ['Schulprogramm', 'Wähle eine Grundschulklasse', 'In Vorbereitung'],
    nb: ['Skoleprogram', 'Velg et trinn på barneskolen', 'Under arbeid'],
    pl: ['Program szkolny', 'Wybierz klasę szkoły podstawowej', 'W przygotowaniu'],
  };
  const schoolWords = () => schoolLabels[LC] || schoolLabels.en;
  const schoolSubjects = ['mat', 'ita', 'sci', 'sto', 'geo', 'dig', 'ing'];
  const generatedSchoolSubjects = new Set(['mat', 'ita']);

  function schoolRows(id, grade) {
    if (grade < (SM[id].min ?? 1) || (id === 'ing' && LC === 'en')) return [];
    return getBank(id, LC).filter(row => row.g === grade);
  }

  globalThis.sgSchoolPractice = function (id, grade) {
    if (!schoolSubjects.includes(id) || !Number.isInteger(grade) || grade < 1 || grade > 5) return;
    const rows = generatedSchoolSubjects.has(id) ? [] : shuffle(schoolRows(id, grade).slice());
    const list = [];
    const seen = new Set();
    const add = q => {
      if (!q?.opts || q.opts.length < 2) return;
      const key = q.q + '|' + (q.vis || '');
      if (seen.has(key)) return;
      seen.add(key);
      q.sid = id;
      list.push(q);
    };
    if (generatedSchoolSubjects.has(id)) {
      for (let attempt = 0; attempt < 35 && list.length < 8; attempt++) add(SM[id].g(grade, 0));
    } else {
      for (const row of rows) {
        add(Q(row.q, row.a, row.w, {vis: row.vis, visc: row.vis ? 'emo' : ''}));
        if (list.length === 8) break;
      }
    }
    if (!list.length) return sgSchoolOpen(grade);
    start(id, {list, kind: 'school', title: esc(sName(id)) + ' · ' + esc(clsLabel(grade)),
      again: `sgSchoolPractice('${id}',${grade})`, extra: {col: SM[id].col, schoolGrade: grade}});
  };

  globalThis.sgSchoolOpen = function (grade = Math.min(5, Math.max(1, S.cls || 1))) {
    stopSpeak();
    stopGame();
    const [title, chooseGrade, planned] = schoolWords();
    show(`${backBar(esc(title))}<section class="sg-school-screen"></section>`, 'sgschool');
    const section = app.querySelector('.sg-school-screen');
    const grades = document.createElement('div');
    grades.className = 'sg-school-grades';
    grades.setAttribute('role', 'group');
    grades.setAttribute('aria-label', chooseGrade);
    for (let level = 1; level <= 5; level++) {
      const tab = button(String(level), () => sgSchoolOpen(level));
      tab.setAttribute('aria-label', clsLabel(level));
      tab.setAttribute('aria-pressed', String(grade === level));
      grades.append(tab);
    }
    const subjects = document.createElement('div');
    subjects.className = 'sg-school-subjects';
    for (const id of schoolSubjects) {
      const available = generatedSchoolSubjects.has(id) || schoolRows(id, grade).length > 0;
      const card = button(sName(id), () => sgSchoolPractice(id, grade), sIcon(id));
      card.disabled = !available;
      if (!available) {
        const status = document.createElement('small');
        status.textContent = planned;
        card.append(status);
      }
      subjects.append(card);
    }
    section.append(grades, subjects);
  };

  let exploreOpen = false;
  const drawHome = home;
  home = function (...args) {
    drawHome.apply(this, args);
    const root = app.querySelector('.home-v2');
    const hero = root?.querySelector('.magic-hero');
    if (!hero || root.querySelector('.sg-journey-explore')) return;
    const index = nextIsland();
    const [continueText, chooseText, today] = journeyWords();
    const title = hero.querySelector('h1');
    const kicker = hero.querySelector('.hero-kicker');
    const cta = hero.querySelector('.hero-cta');
    if (title) title.textContent = index < 0 ? t('is_t') : tA('is_n')[index];
    if (kicker) kicker.textContent = today;
    if (cta) {
      cta.removeAttribute('onclick');
      cta.textContent = index < 0 ? chooseText : continueText;
      cta.addEventListener('click', () => {
        const current = nextIsland();
        if (current < 0) islScr();
        else islOpen(current);
      });
    }

    const explore = document.createElement('details');
    explore.className = 'sg-journey-explore';
    explore.open = exploreOpen;
    const summary = document.createElement('summary');
    summary.textContent = words()[0];
    explore.append(summary);
    const catalog = document.createElement('div');
    catalog.className = 'sg-journey-catalog';
    for (const card of [...root.children]) {
      if (card !== hero && !card.matches('.magic-top')) catalog.append(card);
    }
    catalog.prepend(button(t('adv'), () => adventureMenu(), '🧭'));
    explore.append(catalog);
    explore.addEventListener('toggle', () => { exploreOpen = explore.open; });

    const nav = document.createElement('nav');
    nav.className = 'sg-journey-nav';
    nav.setAttribute('aria-label', words()[0]);
    nav.append(
      button(t('is_t'), () => islScr(), '🗺️'),
      button(t('daily'), () => startDaily(), '📚'),
      button(words()[2], () => prizes(), '🏆'),
    );
    const school = button(schoolWords()[0], () => sgSchoolOpen(), '🎒');
    school.classList.add('sg-school-entry');
    hero.after(nav, school, explore);
  };

  const openIsland = islOpen;
  islOpen = function (index) {
    openIsland(index);
    const card = app.querySelector('.scr > .card');
    if (index !== 0 || !card) return;
    const completed = Math.max(0, Math.min(4, islSt().l[0] || 0));
    const [, , , description, ...stages] = journeyWords();
    const forest = document.createElement('section');
    forest.className = 'sg-journey-forest';
    forest.dataset.completed = String(completed);
    forest.innerHTML = `<div class="sg-journey-scene">${picoSVG(108, '', completed === 4 ? 'clap' : 'point')}
        <div class="sg-journey-garden" aria-hidden="true">${['🌱','🍄','🌿','🌳'].slice(0, completed).join(' ')}</div>
      </div><p>${esc(description)}</p>
      <ol>${stages.map((stage, step) => `<li class="${step < completed ? 'is-restored' : ''}"
        ${step === completed ? 'aria-current="step"' : ''}>${esc(stage)}</li>`).join('')}</ol>`;
    card.before(forest);
  };

  const render = show;
  show = function (html, name) {
    render(html, name);
    if (name === 'result' && sess?.kind === 'school') {
      const row = document.createElement('div');
      row.className = 'bar sg-journey-result';
      row.append(button(schoolWords()[0], () => sgSchoolOpen(sess.extra.schoolGrade), '🎒'));
      app.querySelector('.scr')?.append(row);
    }
    if (name === 'result' && ['isl', 'boss'].includes(sess?.kind) && sess.extra?.isl === 0) {
      const row = document.createElement('div');
      row.className = 'bar sg-journey-result';
      row.append(button(tA('is_n')[0], () => islOpen(0), '🌳'));
      app.querySelector('.scr')?.append(row);
    }
  };

  if (screen === 'home') home();
})();

/* Dă jocul și altor copii: link, cod QR și descărcarea APK-ului public (zona părinților). */
(() => {
  const URL_APK = 'https://raw.githubusercontent.com/dancicipri1983-lab/scuolagioco-intrebari/main/apk/ScuolaGioco.apk';
  const QR = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0nMS4wJyBlbmNvZGluZz0nVVRGLTgnPz4KPHN2ZyB3aWR0aD0iMzZtbSIgaGVpZ2h0PSIzNm1tIiB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCAzNiAzNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMS42LDEuNkgyLjRWMi40SDEuNnpNMi40LDEuNkgzLjJWMi40SDIuNHpNMy4yLDEuNkg0VjIuNEgzLjJ6TTQsMS42SDQuOFYyLjRINHpNNC44LDEuNkg1LjZWMi40SDQuOHpNNS42LDEuNkg2LjRWMi40SDUuNnpNNi40LDEuNkg3LjJWMi40SDYuNHpNMTEuMiwxLjZIMTJWMi40SDExLjJ6TTEzLjYsMS42SDE0LjRWMi40SDEzLjZ6TTE1LjIsMS42SDE2VjIuNEgxNS4yek0xNiwxLjZIMTYuOFYyLjRIMTZ6TTE2LjgsMS42SDE3LjZWMi40SDE2Ljh6TTE3LjYsMS42SDE4LjRWMi40SDE3LjZ6TTE5LjIsMS42SDIwVjIuNEgxOS4yek0yMCwxLjZIMjAuOFYyLjRIMjB6TTIyLjQsMS42SDIzLjJWMi40SDIyLjR6TTI0LDEuNkgyNC44VjIuNEgyNHpNMjQuOCwxLjZIMjUuNlYyLjRIMjQuOHpNMjUuNiwxLjZIMjYuNFYyLjRIMjUuNnpNMjYuNCwxLjZIMjcuMlYyLjRIMjYuNHpNMjcuMiwxLjZIMjhWMi40SDI3LjJ6TTI4LjgsMS42SDI5LjZWMi40SDI4Ljh6TTI5LjYsMS42SDMwLjRWMi40SDI5LjZ6TTMwLjQsMS42SDMxLjJWMi40SDMwLjR6TTMxLjIsMS42SDMyVjIuNEgzMS4yek0zMiwxLjZIMzIuOFYyLjRIMzJ6TTMyLjgsMS42SDMzLjZWMi40SDMyLjh6TTMzLjYsMS42SDM0LjRWMi40SDMzLjZ6TTEuNiwyLjRIMi40VjMuMkgxLjZ6TTYuNCwyLjRINy4yVjMuMkg2LjR6TTEwLjQsMi40SDExLjJWMy4ySDEwLjR6TTExLjIsMi40SDEyVjMuMkgxMS4yek0xMiwyLjRIMTIuOFYzLjJIMTJ6TTEzLjYsMi40SDE0LjRWMy4ySDEzLjZ6TTE0LjQsMi40SDE1LjJWMy4ySDE0LjR6TTE1LjIsMi40SDE2VjMuMkgxNS4yek0xNy42LDIuNEgxOC40VjMuMkgxNy42ek0yMS42LDIuNEgyMi40VjMuMkgyMS42ek0yMy4yLDIuNEgyNFYzLjJIMjMuMnpNMjcuMiwyLjRIMjhWMy4ySDI3LjJ6TTI4LjgsMi40SDI5LjZWMy4ySDI4Ljh6TTMzLjYsMi40SDM0LjRWMy4ySDMzLjZ6TTEuNiwzLjJIMi40VjRIMS42ek0zLjIsMy4ySDRWNEgzLjJ6TTQsMy4ySDQuOFY0SDR6TTQuOCwzLjJINS42VjRINC44ek02LjQsMy4ySDcuMlY0SDYuNHpNOCwzLjJIOC44VjRIOHpNOC44LDMuMkg5LjZWNEg4Ljh6TTEwLjQsMy4ySDExLjJWNEgxMC40ek0xMi44LDMuMkgxMy42VjRIMTIuOHpNMTQuNCwzLjJIMTUuMlY0SDE0LjR6TTE1LjIsMy4ySDE2VjRIMTUuMnpNMTYsMy4ySDE2LjhWNEgxNnpNMTguNCwzLjJIMTkuMlY0SDE4LjR6TTE5LjIsMy4ySDIwVjRIMTkuMnpNMjAuOCwzLjJIMjEuNlY0SDIwLjh6TTIyLjQsMy4ySDIzLjJWNEgyMi40ek0yNCwzLjJIMjQuOFY0SDI0ek0yNS42LDMuMkgyNi40VjRIMjUuNnpNMjYuNCwzLjJIMjcuMlY0SDI2LjR6TTI3LjIsMy4ySDI4VjRIMjcuMnpNMjguOCwzLjJIMjkuNlY0SDI4Ljh6TTMwLjQsMy4ySDMxLjJWNEgzMC40ek0zMS4yLDMuMkgzMlY0SDMxLjJ6TTMyLDMuMkgzMi44VjRIMzJ6TTMzLjYsMy4ySDM0LjRWNEgzMy42ek0xLjYsNEgyLjRWNC44SDEuNnpNMy4yLDRINFY0LjhIMy4yek00LDRINC44VjQuOEg0ek00LjgsNEg1LjZWNC44SDQuOHpNNi40LDRINy4yVjQuOEg2LjR6TTgsNEg4LjhWNC44SDh6TTEwLjQsNEgxMS4yVjQuOEgxMC40ek0xMiw0SDEyLjhWNC44SDEyek0xMi44LDRIMTMuNlY0LjhIMTIuOHpNMTQuNCw0SDE1LjJWNC44SDE0LjR6TTE4LjQsNEgxOS4yVjQuOEgxOC40ek0yMS42LDRIMjIuNFY0LjhIMjEuNnpNMjIuNCw0SDIzLjJWNC44SDIyLjR6TTI0LjgsNEgyNS42VjQuOEgyNC44ek0yNi40LDRIMjcuMlY0LjhIMjYuNHpNMjguOCw0SDI5LjZWNC44SDI4Ljh6TTMwLjQsNEgzMS4yVjQuOEgzMC40ek0zMS4yLDRIMzJWNC44SDMxLjJ6TTMyLDRIMzIuOFY0LjhIMzJ6TTMzLjYsNEgzNC40VjQuOEgzMy42ek0xLjYsNC44SDIuNFY1LjZIMS42ek0zLjIsNC44SDRWNS42SDMuMnpNNCw0LjhINC44VjUuNkg0ek00LjgsNC44SDUuNlY1LjZINC44ek02LjQsNC44SDcuMlY1LjZINi40ek04LDQuOEg4LjhWNS42SDh6TTguOCw0LjhIOS42VjUuNkg4Ljh6TTkuNiw0LjhIMTAuNFY1LjZIOS42ek0xMS4yLDQuOEgxMlY1LjZIMTEuMnpNMTIsNC44SDEyLjhWNS42SDEyek0xMy42LDQuOEgxNC40VjUuNkgxMy42ek0xNC40LDQuOEgxNS4yVjUuNkgxNC40ek0xNS4yLDQuOEgxNlY1LjZIMTUuMnpNMTYsNC44SDE2LjhWNS42SDE2ek0xNi44LDQuOEgxNy42VjUuNkgxNi44ek0xNy42LDQuOEgxOC40VjUuNkgxNy42ek0xOC40LDQuOEgxOS4yVjUuNkgxOC40ek0yMCw0LjhIMjAuOFY1LjZIMjB6TTIwLjgsNC44SDIxLjZWNS42SDIwLjh6TTIxLjYsNC44SDIyLjRWNS42SDIxLjZ6TTI0LDQuOEgyNC44VjUuNkgyNHpNMjUuNiw0LjhIMjYuNFY1LjZIMjUuNnpNMjYuNCw0LjhIMjcuMlY1LjZIMjYuNHpNMjcuMiw0LjhIMjhWNS42SDI3LjJ6TTI4LjgsNC44SDI5LjZWNS42SDI4Ljh6TTMwLjQsNC44SDMxLjJWNS42SDMwLjR6TTMxLjIsNC44SDMyVjUuNkgzMS4yek0zMiw0LjhIMzIuOFY1LjZIMzJ6TTMzLjYsNC44SDM0LjRWNS42SDMzLjZ6TTEuNiw1LjZIMi40VjYuNEgxLjZ6TTYuNCw1LjZINy4yVjYuNEg2LjR6TTgsNS42SDguOFY2LjRIOHpNOS42LDUuNkgxMC40VjYuNEg5LjZ6TTEwLjQsNS42SDExLjJWNi40SDEwLjR6TTEyLDUuNkgxMi44VjYuNEgxMnpNMTIuOCw1LjZIMTMuNlY2LjRIMTIuOHpNMTUuMiw1LjZIMTZWNi40SDE1LjJ6TTE4LjQsNS42SDE5LjJWNi40SDE4LjR6TTE5LjIsNS42SDIwVjYuNEgxOS4yek0yMy4yLDUuNkgyNFY2LjRIMjMuMnpNMjQsNS42SDI0LjhWNi40SDI0ek0yNC44LDUuNkgyNS42VjYuNEgyNC44ek0yNS42LDUuNkgyNi40VjYuNEgyNS42ek0yOC44LDUuNkgyOS42VjYuNEgyOC44ek0zMy42LDUuNkgzNC40VjYuNEgzMy42ek0xLjYsNi40SDIuNFY3LjJIMS42ek0yLjQsNi40SDMuMlY3LjJIMi40ek0zLjIsNi40SDRWNy4ySDMuMnpNNCw2LjRINC44VjcuMkg0ek00LjgsNi40SDUuNlY3LjJINC44ek01LjYsNi40SDYuNFY3LjJINS42ek02LjQsNi40SDcuMlY3LjJINi40ek04LDYuNEg4LjhWNy4ySDh6TTkuNiw2LjRIMTAuNFY3LjJIOS42ek0xMS4yLDYuNEgxMlY3LjJIMTEuMnpNMTIuOCw2LjRIMTMuNlY3LjJIMTIuOHpNMTQuNCw2LjRIMTUuMlY3LjJIMTQuNHpNMTYsNi40SDE2LjhWNy4ySDE2ek0xNy42LDYuNEgxOC40VjcuMkgxNy42ek0xOS4yLDYuNEgyMFY3LjJIMTkuMnpNMjAuOCw2LjRIMjEuNlY3LjJIMjAuOHpNMjIuNCw2LjRIMjMuMlY3LjJIMjIuNHpNMjQsNi40SDI0LjhWNy4ySDI0ek0yNS42LDYuNEgyNi40VjcuMkgyNS42ek0yNy4yLDYuNEgyOFY3LjJIMjcuMnpNMjguOCw2LjRIMjkuNlY3LjJIMjguOHpNMjkuNiw2LjRIMzAuNFY3LjJIMjkuNnpNMzAuNCw2LjRIMzEuMlY3LjJIMzAuNHpNMzEuMiw2LjRIMzJWNy4ySDMxLjJ6TTMyLDYuNEgzMi44VjcuMkgzMnpNMzIuOCw2LjRIMzMuNlY3LjJIMzIuOHpNMzMuNiw2LjRIMzQuNFY3LjJIMzMuNnpNOCw3LjJIOC44VjhIOHpNOC44LDcuMkg5LjZWOEg4Ljh6TTExLjIsNy4ySDEyVjhIMTEuMnpNMTIsNy4ySDEyLjhWOEgxMnpNMTMuNiw3LjJIMTQuNFY4SDEzLjZ6TTE0LjQsNy4ySDE1LjJWOEgxNC40ek0xNy42LDcuMkgxOC40VjhIMTcuNnpNMTguNCw3LjJIMTkuMlY4SDE4LjR6TTE5LjIsNy4ySDIwVjhIMTkuMnpNMjAuOCw3LjJIMjEuNlY4SDIwLjh6TTIyLjQsNy4ySDIzLjJWOEgyMi40ek0yNS42LDcuMkgyNi40VjhIMjUuNnpNMjcuMiw3LjJIMjhWOEgyNy4yek0xLjYsOEgyLjRWOC44SDEuNnpNMy4yLDhINFY4LjhIMy4yek00LDhINC44VjguOEg0ek00LjgsOEg1LjZWOC44SDQuOHpNNS42LDhINi40VjguOEg1LjZ6TTYuNCw4SDcuMlY4LjhINi40ek05LjYsOEgxMC40VjguOEg5LjZ6TTEyLDhIMTIuOFY4LjhIMTJ6TTEyLjgsOEgxMy42VjguOEgxMi44ek0xMy42LDhIMTQuNFY4LjhIMTMuNnpNMTUuMiw4SDE2VjguOEgxNS4yek0xNi44LDhIMTcuNlY4LjhIMTYuOHpNMTkuMiw4SDIwVjguOEgxOS4yek0yMS42LDhIMjIuNFY4LjhIMjEuNnpNMjIuNCw4SDIzLjJWOC44SDIyLjR6TTIzLjIsOEgyNFY4LjhIMjMuMnpNMjQuOCw4SDI1LjZWOC44SDI0Ljh6TTI3LjIsOEgyOFY4LjhIMjcuMnpNMjguOCw4SDI5LjZWOC44SDI4Ljh6TTI5LjYsOEgzMC40VjguOEgyOS42ek0zMC40LDhIMzEuMlY4LjhIMzAuNHpNMzEuMiw4SDMyVjguOEgzMS4yek0zMiw4SDMyLjhWOC44SDMyek0zLjIsOC44SDRWOS42SDMuMnpNNCw4LjhINC44VjkuNkg0ek03LjIsOC44SDhWOS42SDcuMnpNMTAuNCw4LjhIMTEuMlY5LjZIMTAuNHpNMTEuMiw4LjhIMTJWOS42SDExLjJ6TTEzLjYsOC44SDE0LjRWOS42SDEzLjZ6TTE0LjQsOC44SDE1LjJWOS42SDE0LjR6TTE2LDguOEgxNi44VjkuNkgxNnpNMTYuOCw4LjhIMTcuNlY5LjZIMTYuOHpNMTcuNiw4LjhIMTguNFY5LjZIMTcuNnpNMTkuMiw4LjhIMjBWOS42SDE5LjJ6TTIwLDguOEgyMC44VjkuNkgyMHpNMjEuNiw4LjhIMjIuNFY5LjZIMjEuNnpNMjIuNCw4LjhIMjMuMlY5LjZIMjIuNHpNMjQsOC44SDI0LjhWOS42SDI0ek0yNS42LDguOEgyNi40VjkuNkgyNS42ek0yNi40LDguOEgyNy4yVjkuNkgyNi40ek0yNy4yLDguOEgyOFY5LjZIMjcuMnpNMjgsOC44SDI4LjhWOS42SDI4ek0yOC44LDguOEgyOS42VjkuNkgyOC44ek0yOS42LDguOEgzMC40VjkuNkgyOS42ek0zMC40LDguOEgzMS4yVjkuNkgzMC40ek0zMiw4LjhIMzIuOFY5LjZIMzJ6TTMzLjYsOC44SDM0LjRWOS42SDMzLjZ6TTYuNCw5LjZINy4yVjEwLjRINi40ek04LjgsOS42SDkuNlYxMC40SDguOHpNOS42LDkuNkgxMC40VjEwLjRIOS42ek0xMC40LDkuNkgxMS4yVjEwLjRIMTAuNHpNMTIsOS42SDEyLjhWMTAuNEgxMnpNMTIuOCw5LjZIMTMuNlYxMC40SDEyLjh6TTE0LjQsOS42SDE1LjJWMTAuNEgxNC40ek0xNiw5LjZIMTYuOFYxMC40SDE2ek0xNy42LDkuNkgxOC40VjEwLjRIMTcuNnpNMTguNCw5LjZIMTkuMlYxMC40SDE4LjR6TTIwLjgsOS42SDIxLjZWMTAuNEgyMC44ek0yMy4yLDkuNkgyNFYxMC40SDIzLjJ6TTI0LDkuNkgyNC44VjEwLjRIMjR6TTI1LjYsOS42SDI2LjRWMTAuNEgyNS42ek0yNy4yLDkuNkgyOFYxMC40SDI3LjJ6TTI4LDkuNkgyOC44VjEwLjRIMjh6TTMwLjQsOS42SDMxLjJWMTAuNEgzMC40ek0zLjIsMTAuNEg0VjExLjJIMy4yek00LDEwLjRINC44VjExLjJINHpNNC44LDEwLjRINS42VjExLjJINC44ek04LDEwLjRIOC44VjExLjJIOHpNOC44LDEwLjRIOS42VjExLjJIOC44ek05LjYsMTAuNEgxMC40VjExLjJIOS42ek0xMC40LDEwLjRIMTEuMlYxMS4ySDEwLjR6TTEyLjgsMTAuNEgxMy42VjExLjJIMTIuOHpNMTMuNiwxMC40SDE0LjRWMTEuMkgxMy42ek0xNC40LDEwLjRIMTUuMlYxMS4ySDE0LjR6TTE2LjgsMTAuNEgxNy42VjExLjJIMTYuOHpNMTguNCwxMC40SDE5LjJWMTEuMkgxOC40ek0xOS4yLDEwLjRIMjBWMTEuMkgxOS4yek0yMCwxMC40SDIwLjhWMTEuMkgyMHpNMjAuOCwxMC40SDIxLjZWMTEuMkgyMC44ek0yMi40LDEwLjRIMjMuMlYxMS4ySDIyLjR6TTI0LDEwLjRIMjQuOFYxMS4ySDI0ek0yNi40LDEwLjRIMjcuMlYxMS4ySDI2LjR6TTI3LjIsMTAuNEgyOFYxMS4ySDI3LjJ6TTI4LjgsMTAuNEgyOS42VjExLjJIMjguOHpNMjkuNiwxMC40SDMwLjRWMTEuMkgyOS42ek0zMS4yLDEwLjRIMzJWMTEuMkgzMS4yek0zLjIsMTEuMkg0VjEySDMuMnpNNCwxMS4ySDQuOFYxMkg0ek00LjgsMTEuMkg1LjZWMTJINC44ek01LjYsMTEuMkg2LjRWMTJINS42ek02LjQsMTEuMkg3LjJWMTJINi40ek04LDExLjJIOC44VjEySDh6TTkuNiwxMS4ySDEwLjRWMTJIOS42ek0xMiwxMS4ySDEyLjhWMTJIMTJ6TTE1LjIsMTEuMkgxNlYxMkgxNS4yek0xNy42LDExLjJIMTguNFYxMkgxNy42ek0yMC44LDExLjJIMjEuNlYxMkgyMC44ek0yMS42LDExLjJIMjIuNFYxMkgyMS42ek0yMi40LDExLjJIMjMuMlYxMkgyMi40ek0yMy4yLDExLjJIMjRWMTJIMjMuMnpNMjQuOCwxMS4ySDI1LjZWMTJIMjQuOHpNMjYuNCwxMS4ySDI3LjJWMTJIMjYuNHpNMzEuMiwxMS4ySDMyVjEySDMxLjJ6TTMyLDExLjJIMzIuOFYxMkgzMnpNMzIuOCwxMS4ySDMzLjZWMTJIMzIuOHpNMS42LDEySDIuNFYxMi44SDEuNnpNMy4yLDEySDRWMTIuOEgzLjJ6TTQuOCwxMkg1LjZWMTIuOEg0Ljh6TTgsMTJIOC44VjEyLjhIOHpNOS42LDEySDEwLjRWMTIuOEg5LjZ6TTEwLjQsMTJIMTEuMlYxMi44SDEwLjR6TTEyLjgsMTJIMTMuNlYxMi44SDEyLjh6TTE1LjIsMTJIMTZWMTIuOEgxNS4yek0xNiwxMkgxNi44VjEyLjhIMTZ6TTE4LjQsMTJIMTkuMlYxMi44SDE4LjR6TTE5LjIsMTJIMjBWMTIuOEgxOS4yek0yMCwxMkgyMC44VjEyLjhIMjB6TTIyLjQsMTJIMjMuMlYxMi44SDIyLjR6TTI0LDEySDI0LjhWMTIuOEgyNHpNMjUuNiwxMkgyNi40VjEyLjhIMjUuNnpNMjYuNCwxMkgyNy4yVjEyLjhIMjYuNHpNMjcuMiwxMkgyOFYxMi44SDI3LjJ6TTI4LDEySDI4LjhWMTIuOEgyOHpNMjguOCwxMkgyOS42VjEyLjhIMjguOHpNMjkuNiwxMkgzMC40VjEyLjhIMjkuNnpNMzAuNCwxMkgzMS4yVjEyLjhIMzAuNHpNMzEuMiwxMkgzMlYxMi44SDMxLjJ6TTMyLDEySDMyLjhWMTIuOEgzMnpNMzIuOCwxMkgzMy42VjEyLjhIMzIuOHpNMzMuNiwxMkgzNC40VjEyLjhIMzMuNnpNMi40LDEyLjhIMy4yVjEzLjZIMi40ek0zLjIsMTIuOEg0VjEzLjZIMy4yek00LDEyLjhINC44VjEzLjZINHpNNC44LDEyLjhINS42VjEzLjZINC44ek01LjYsMTIuOEg2LjRWMTMuNkg1LjZ6TTYuNCwxMi44SDcuMlYxMy42SDYuNHpNOS42LDEyLjhIMTAuNFYxMy42SDkuNnpNMTIsMTIuOEgxMi44VjEzLjZIMTJ6TTEzLjYsMTIuOEgxNC40VjEzLjZIMTMuNnpNMTYsMTIuOEgxNi44VjEzLjZIMTZ6TTE3LjYsMTIuOEgxOC40VjEzLjZIMTcuNnpNMjAuOCwxMi44SDIxLjZWMTMuNkgyMC44ek0yMi40LDEyLjhIMjMuMlYxMy42SDIyLjR6TTIzLjIsMTIuOEgyNFYxMy42SDIzLjJ6TTI0LDEyLjhIMjQuOFYxMy42SDI0ek0yNC44LDEyLjhIMjUuNlYxMy42SDI0Ljh6TTI1LjYsMTIuOEgyNi40VjEzLjZIMjUuNnpNMjcuMiwxMi44SDI4VjEzLjZIMjcuMnpNMjgsMTIuOEgyOC44VjEzLjZIMjh6TTI5LjYsMTIuOEgzMC40VjEzLjZIMjkuNnpNMzIsMTIuOEgzMi44VjEzLjZIMzJ6TTMuMiwxMy42SDRWMTQuNEgzLjJ6TTQuOCwxMy42SDUuNlYxNC40SDQuOHpNOCwxMy42SDguOFYxNC40SDh6TTguOCwxMy42SDkuNlYxNC40SDguOHpNOS42LDEzLjZIMTAuNFYxNC40SDkuNnpNMTEuMiwxMy42SDEyVjE0LjRIMTEuMnpNMTIsMTMuNkgxMi44VjE0LjRIMTJ6TTEyLjgsMTMuNkgxMy42VjE0LjRIMTIuOHpNMTMuNiwxMy42SDE0LjRWMTQuNEgxMy42ek0xOC40LDEzLjZIMTkuMlYxNC40SDE4LjR6TTIwLjgsMTMuNkgyMS42VjE0LjRIMjAuOHpNMjQsMTMuNkgyNC44VjE0LjRIMjR6TTI2LjQsMTMuNkgyNy4yVjE0LjRIMjYuNHpNMjcuMiwxMy42SDI4VjE0LjRIMjcuMnpNMjguOCwxMy42SDI5LjZWMTQuNEgyOC44ek0zMC40LDEzLjZIMzEuMlYxNC40SDMwLjR6TTMxLjIsMTMuNkgzMlYxNC40SDMxLjJ6TTMzLjYsMTMuNkgzNC40VjE0LjRIMzMuNnpNMS42LDE0LjRIMi40VjE1LjJIMS42ek00LDE0LjRINC44VjE1LjJINHpNNC44LDE0LjRINS42VjE1LjJINC44ek01LjYsMTQuNEg2LjRWMTUuMkg1LjZ6TTYuNCwxNC40SDcuMlYxNS4ySDYuNHpNOC44LDE0LjRIOS42VjE1LjJIOC44ek05LjYsMTQuNEgxMC40VjE1LjJIOS42ek0xMC40LDE0LjRIMTEuMlYxNS4ySDEwLjR6TTEyLjgsMTQuNEgxMy42VjE1LjJIMTIuOHpNMTQuNCwxNC40SDE1LjJWMTUuMkgxNC40ek0xNS4yLDE0LjRIMTZWMTUuMkgxNS4yek0xOS4yLDE0LjRIMjBWMTUuMkgxOS4yek0yMC44LDE0LjRIMjEuNlYxNS4ySDIwLjh6TTIxLjYsMTQuNEgyMi40VjE1LjJIMjEuNnpNMjIuNCwxNC40SDIzLjJWMTUuMkgyMi40ek0yNC44LDE0LjRIMjUuNlYxNS4ySDI0Ljh6TTI2LjQsMTQuNEgyNy4yVjE1LjJIMjYuNHpNMjgsMTQuNEgyOC44VjE1LjJIMjh6TTI5LjYsMTQuNEgzMC40VjE1LjJIMjkuNnpNMzEuMiwxNC40SDMyVjE1LjJIMzEuMnpNMzIsMTQuNEgzMi44VjE1LjJIMzJ6TTMyLjgsMTQuNEgzMy42VjE1LjJIMzIuOHpNMS42LDE1LjJIMi40VjE2SDEuNnpNMi40LDE1LjJIMy4yVjE2SDIuNHpNNC44LDE1LjJINS42VjE2SDQuOHpNNS42LDE1LjJINi40VjE2SDUuNnpNNy4yLDE1LjJIOFYxNkg3LjJ6TTEwLjQsMTUuMkgxMS4yVjE2SDEwLjR6TTEyLDE1LjJIMTIuOFYxNkgxMnpNMTMuNiwxNS4ySDE0LjRWMTZIMTMuNnpNMTYsMTUuMkgxNi44VjE2SDE2ek0xNi44LDE1LjJIMTcuNlYxNkgxNi44ek0xNy42LDE1LjJIMTguNFYxNkgxNy42ek0yMCwxNS4ySDIwLjhWMTZIMjB6TTIxLjYsMTUuMkgyMi40VjE2SDIxLjZ6TTIyLjQsMTUuMkgyMy4yVjE2SDIyLjR6TTI0LDE1LjJIMjQuOFYxNkgyNHpNMjUuNiwxNS4ySDI2LjRWMTZIMjUuNnpNMjYuNCwxNS4ySDI3LjJWMTZIMjYuNHpNMjcuMiwxNS4ySDI4VjE2SDI3LjJ6TTI4LjgsMTUuMkgyOS42VjE2SDI4Ljh6TTI5LjYsMTUuMkgzMC40VjE2SDI5LjZ6TTMwLjQsMTUuMkgzMS4yVjE2SDMwLjR6TTMyLjgsMTUuMkgzMy42VjE2SDMyLjh6TTMzLjYsMTUuMkgzNC40VjE2SDMzLjZ6TTMuMiwxNkg0VjE2LjhIMy4yek02LjQsMTZINy4yVjE2LjhINi40ek03LjIsMTZIOFYxNi44SDcuMnpNOS42LDE2SDEwLjRWMTYuOEg5LjZ6TTEyLDE2SDEyLjhWMTYuOEgxMnpNMTYsMTZIMTYuOFYxNi44SDE2ek0xNy42LDE2SDE4LjRWMTYuOEgxNy42ek0xOS4yLDE2SDIwVjE2LjhIMTkuMnpNMjAuOCwxNkgyMS42VjE2LjhIMjAuOHpNMjEuNiwxNkgyMi40VjE2LjhIMjEuNnpNMjIuNCwxNkgyMy4yVjE2LjhIMjIuNHpNMjMuMiwxNkgyNFYxNi44SDIzLjJ6TTI0LDE2SDI0LjhWMTYuOEgyNHpNMjUuNiwxNkgyNi40VjE2LjhIMjUuNnpNMjcuMiwxNkgyOFYxNi44SDI3LjJ6TTI4LjgsMTZIMjkuNlYxNi44SDI4Ljh6TTMwLjQsMTZIMzEuMlYxNi44SDMwLjR6TTMxLjIsMTZIMzJWMTYuOEgzMS4yek0zMiwxNkgzMi44VjE2LjhIMzJ6TTEuNiwxNi44SDIuNFYxNy42SDEuNnpNNC44LDE2LjhINS42VjE3LjZINC44ek01LjYsMTYuOEg2LjRWMTcuNkg1LjZ6TTExLjIsMTYuOEgxMlYxNy42SDExLjJ6TTEyLjgsMTYuOEgxMy42VjE3LjZIMTIuOHpNMTMuNiwxNi44SDE0LjRWMTcuNkgxMy42ek0xNy42LDE2LjhIMTguNFYxNy42SDE3LjZ6TTIwLDE2LjhIMjAuOFYxNy42SDIwek0yMC44LDE2LjhIMjEuNlYxNy42SDIwLjh6TTIyLjQsMTYuOEgyMy4yVjE3LjZIMjIuNHpNMjMuMiwxNi44SDI0VjE3LjZIMjMuMnpNMjguOCwxNi44SDI5LjZWMTcuNkgyOC44ek0zMC40LDE2LjhIMzEuMlYxNy42SDMwLjR6TTMxLjIsMTYuOEgzMlYxNy42SDMxLjJ6TTEuNiwxNy42SDIuNFYxOC40SDEuNnpNMi40LDE3LjZIMy4yVjE4LjRIMi40ek02LjQsMTcuNkg3LjJWMTguNEg2LjR6TTEyLDE3LjZIMTIuOFYxOC40SDEyek0xMi44LDE3LjZIMTMuNlYxOC40SDEyLjh6TTE0LjQsMTcuNkgxNS4yVjE4LjRIMTQuNHpNMTYsMTcuNkgxNi44VjE4LjRIMTZ6TTE2LjgsMTcuNkgxNy42VjE4LjRIMTYuOHpNMTguNCwxNy42SDE5LjJWMTguNEgxOC40ek0xOS4yLDE3LjZIMjBWMTguNEgxOS4yek0yMS42LDE3LjZIMjIuNFYxOC40SDIxLjZ6TTI2LjQsMTcuNkgyNy4yVjE4LjRIMjYuNHpNMjkuNiwxNy42SDMwLjRWMTguNEgyOS42ek0zMC40LDE3LjZIMzEuMlYxOC40SDMwLjR6TTMxLjIsMTcuNkgzMlYxOC40SDMxLjJ6TTMyLDE3LjZIMzIuOFYxOC40SDMyek00LDE4LjRINC44VjE5LjJINHpNNS42LDE4LjRINi40VjE5LjJINS42ek04LjgsMTguNEg5LjZWMTkuMkg4Ljh6TTEwLjQsMTguNEgxMS4yVjE5LjJIMTAuNHpNMTMuNiwxOC40SDE0LjRWMTkuMkgxMy42ek0xNC40LDE4LjRIMTUuMlYxOS4ySDE0LjR6TTE1LjIsMTguNEgxNlYxOS4ySDE1LjJ6TTE2LjgsMTguNEgxNy42VjE5LjJIMTYuOHpNMTcuNiwxOC40SDE4LjRWMTkuMkgxNy42ek0xOC40LDE4LjRIMTkuMlYxOS4ySDE4LjR6TTIwLDE4LjRIMjAuOFYxOS4ySDIwek0yMC44LDE4LjRIMjEuNlYxOS4ySDIwLjh6TTI0LDE4LjRIMjQuOFYxOS4ySDI0ek0yNS42LDE4LjRIMjYuNFYxOS4ySDI1LjZ6TTI2LjQsMTguNEgyNy4yVjE5LjJIMjYuNHpNMjcuMiwxOC40SDI4VjE5LjJIMjcuMnpNMjgsMTguNEgyOC44VjE5LjJIMjh6TTI4LjgsMTguNEgyOS42VjE5LjJIMjguOHpNMjkuNiwxOC40SDMwLjRWMTkuMkgyOS42ek0zMC40LDE4LjRIMzEuMlYxOS4ySDMwLjR6TTMyLjgsMTguNEgzMy42VjE5LjJIMzIuOHpNMzMuNiwxOC40SDM0LjRWMTkuMkgzMy42ek0yLjQsMTkuMkgzLjJWMjBIMi40ek0zLjIsMTkuMkg0VjIwSDMuMnpNNC44LDE5LjJINS42VjIwSDQuOHpNNS42LDE5LjJINi40VjIwSDUuNnpNNi40LDE5LjJINy4yVjIwSDYuNHpNNy4yLDE5LjJIOFYyMEg3LjJ6TTguOCwxOS4ySDkuNlYyMEg4Ljh6TTkuNiwxOS4ySDEwLjRWMjBIOS42ek0xMC40LDE5LjJIMTEuMlYyMEgxMC40ek0xMS4yLDE5LjJIMTJWMjBIMTEuMnpNMTMuNiwxOS4ySDE0LjRWMjBIMTMuNnpNMTUuMiwxOS4ySDE2VjIwSDE1LjJ6TTE3LjYsMTkuMkgxOC40VjIwSDE3LjZ6TTIyLjQsMTkuMkgyMy4yVjIwSDIyLjR6TTIzLjIsMTkuMkgyNFYyMEgyMy4yek0yNCwxOS4ySDI0LjhWMjBIMjR6TTI1LjYsMTkuMkgyNi40VjIwSDI1LjZ6TTI3LjIsMTkuMkgyOFYyMEgyNy4yek0yOCwxOS4ySDI4LjhWMjBIMjh6TTI5LjYsMTkuMkgzMC40VjIwSDI5LjZ6TTQsMjBINC44VjIwLjhINHpNNC44LDIwSDUuNlYyMC44SDQuOHpNNS42LDIwSDYuNFYyMC44SDUuNnpNNy4yLDIwSDhWMjAuOEg3LjJ6TTkuNiwyMEgxMC40VjIwLjhIOS42ek0xMC40LDIwSDExLjJWMjAuOEgxMC40ek0xMiwyMEgxMi44VjIwLjhIMTJ6TTE2LDIwSDE2LjhWMjAuOEgxNnpNMTcuNiwyMEgxOC40VjIwLjhIMTcuNnpNMTguNCwyMEgxOS4yVjIwLjhIMTguNHpNMTkuMiwyMEgyMFYyMC44SDE5LjJ6TTIwLjgsMjBIMjEuNlYyMC44SDIwLjh6TTIzLjIsMjBIMjRWMjAuOEgyMy4yek0yNi40LDIwSDI3LjJWMjAuOEgyNi40ek0yNy4yLDIwSDI4VjIwLjhIMjcuMnpNMjkuNiwyMEgzMC40VjIwLjhIMjkuNnpNMzEuMiwyMEgzMlYyMC44SDMxLjJ6TTMzLjYsMjBIMzQuNFYyMC44SDMzLjZ6TTEuNiwyMC44SDIuNFYyMS42SDEuNnpNNS42LDIwLjhINi40VjIxLjZINS42ek02LjQsMjAuOEg3LjJWMjEuNkg2LjR6TTguOCwyMC44SDkuNlYyMS42SDguOHpNMTEuMiwyMC44SDEyVjIxLjZIMTEuMnpNMTIsMjAuOEgxMi44VjIxLjZIMTJ6TTE1LjIsMjAuOEgxNlYyMS42SDE1LjJ6TTE2LjgsMjAuOEgxNy42VjIxLjZIMTYuOHpNMTkuMiwyMC44SDIwVjIxLjZIMTkuMnpNMjAsMjAuOEgyMC44VjIxLjZIMjB6TTIwLjgsMjAuOEgyMS42VjIxLjZIMjAuOHpNMjEuNiwyMC44SDIyLjRWMjEuNkgyMS42ek0yMi40LDIwLjhIMjMuMlYyMS42SDIyLjR6TTI0LjgsMjAuOEgyNS42VjIxLjZIMjQuOHpNMjYuNCwyMC44SDI3LjJWMjEuNkgyNi40ek0zMiwyMC44SDMyLjhWMjEuNkgzMnpNMzIuOCwyMC44SDMzLjZWMjEuNkgzMi44ek0xLjYsMjEuNkgyLjRWMjIuNEgxLjZ6TTIuNCwyMS42SDMuMlYyMi40SDIuNHpNMy4yLDIxLjZINFYyMi40SDMuMnpNNC44LDIxLjZINS42VjIyLjRINC44ek01LjYsMjEuNkg2LjRWMjIuNEg1LjZ6TTcuMiwyMS42SDhWMjIuNEg3LjJ6TTgsMjEuNkg4LjhWMjIuNEg4ek0xMS4yLDIxLjZIMTJWMjIuNEgxMS4yek0xMiwyMS42SDEyLjhWMjIuNEgxMnpNMTMuNiwyMS42SDE0LjRWMjIuNEgxMy42ek0xNC40LDIxLjZIMTUuMlYyMi40SDE0LjR6TTE2LjgsMjEuNkgxNy42VjIyLjRIMTYuOHpNMTcuNiwyMS42SDE4LjRWMjIuNEgxNy42ek0yMCwyMS42SDIwLjhWMjIuNEgyMHpNMjQsMjEuNkgyNC44VjIyLjRIMjR6TTI0LjgsMjEuNkgyNS42VjIyLjRIMjQuOHpNMjYuNCwyMS42SDI3LjJWMjIuNEgyNi40ek0yOCwyMS42SDI4LjhWMjIuNEgyOHpNMjguOCwyMS42SDI5LjZWMjIuNEgyOC44ek0yOS42LDIxLjZIMzAuNFYyMi40SDI5LjZ6TTMwLjQsMjEuNkgzMS4yVjIyLjRIMzAuNHpNMzEuMiwyMS42SDMyVjIyLjRIMzEuMnpNMzIuOCwyMS42SDMzLjZWMjIuNEgzMi44ek0zMy42LDIxLjZIMzQuNFYyMi40SDMzLjZ6TTEuNiwyMi40SDIuNFYyMy4ySDEuNnpNMi40LDIyLjRIMy4yVjIzLjJIMi40ek02LjQsMjIuNEg3LjJWMjMuMkg2LjR6TTcuMiwyMi40SDhWMjMuMkg3LjJ6TTgsMjIuNEg4LjhWMjMuMkg4ek04LjgsMjIuNEg5LjZWMjMuMkg4Ljh6TTEwLjQsMjIuNEgxMS4yVjIzLjJIMTAuNHpNMTEuMiwyMi40SDEyVjIzLjJIMTEuMnpNMTIuOCwyMi40SDEzLjZWMjMuMkgxMi44ek0xMy42LDIyLjRIMTQuNFYyMy4ySDEzLjZ6TTE1LjIsMjIuNEgxNlYyMy4ySDE1LjJ6TTE2LDIyLjRIMTYuOFYyMy4ySDE2ek0xOC40LDIyLjRIMTkuMlYyMy4ySDE4LjR6TTIzLjIsMjIuNEgyNFYyMy4ySDIzLjJ6TTI0LjgsMjIuNEgyNS42VjIzLjJIMjQuOHpNMjcuMiwyMi40SDI4VjIzLjJIMjcuMnpNMjgsMjIuNEgyOC44VjIzLjJIMjh6TTI5LjYsMjIuNEgzMC40VjIzLjJIMjkuNnpNMi40LDIzLjJIMy4yVjI0SDIuNHpNNS42LDIzLjJINi40VjI0SDUuNnpNOCwyMy4ySDguOFYyNEg4ek0xMC40LDIzLjJIMTEuMlYyNEgxMC40ek0xMS4yLDIzLjJIMTJWMjRIMTEuMnpNMTYsMjMuMkgxNi44VjI0SDE2ek0xNi44LDIzLjJIMTcuNlYyNEgxNi44ek0xOC40LDIzLjJIMTkuMlYyNEgxOC40ek0yNCwyMy4ySDI0LjhWMjRIMjR6TTI1LjYsMjMuMkgyNi40VjI0SDI1LjZ6TTI2LjQsMjMuMkgyNy4yVjI0SDI2LjR6TTI3LjIsMjMuMkgyOFYyNEgyNy4yek0yOC44LDIzLjJIMjkuNlYyNEgyOC44ek0yOS42LDIzLjJIMzAuNFYyNEgyOS42ek0zMS4yLDIzLjJIMzJWMjRIMzEuMnpNMzMuNiwyMy4ySDM0LjRWMjRIMzMuNnpNMS42LDI0SDIuNFYyNC44SDEuNnpNMi40LDI0SDMuMlYyNC44SDIuNHpNNCwyNEg0LjhWMjQuOEg0ek02LjQsMjRINy4yVjI0LjhINi40ek03LjIsMjRIOFYyNC44SDcuMnpNOCwyNEg4LjhWMjQuOEg4ek04LjgsMjRIOS42VjI0LjhIOC44ek05LjYsMjRIMTAuNFYyNC44SDkuNnpNMTAuNCwyNEgxMS4yVjI0LjhIMTAuNHpNMTIsMjRIMTIuOFYyNC44SDEyek0xMi44LDI0SDEzLjZWMjQuOEgxMi44ek0xNS4yLDI0SDE2VjI0LjhIMTUuMnpNMTYsMjRIMTYuOFYyNC44SDE2ek0yMS42LDI0SDIyLjRWMjQuOEgyMS42ek0yMi40LDI0SDIzLjJWMjQuOEgyMi40ek0yNC44LDI0SDI1LjZWMjQuOEgyNC44ek0yNi40LDI0SDI3LjJWMjQuOEgyNi40ek0zMS4yLDI0SDMyVjI0LjhIMzEuMnpNMzIsMjRIMzIuOFYyNC44SDMyek0zMy42LDI0SDM0LjRWMjQuOEgzMy42ek0xLjYsMjQuOEgyLjRWMjUuNkgxLjZ6TTIuNCwyNC44SDMuMlYyNS42SDIuNHpNNCwyNC44SDQuOFYyNS42SDR6TTUuNiwyNC44SDYuNFYyNS42SDUuNnpNNy4yLDI0LjhIOFYyNS42SDcuMnpNOCwyNC44SDguOFYyNS42SDh6TTEwLjQsMjQuOEgxMS4yVjI1LjZIMTAuNHpNMTIuOCwyNC44SDEzLjZWMjUuNkgxMi44ek0xMy42LDI0LjhIMTQuNFYyNS42SDEzLjZ6TTE1LjIsMjQuOEgxNlYyNS42SDE1LjJ6TTE2LDI0LjhIMTYuOFYyNS42SDE2ek0xNy42LDI0LjhIMTguNFYyNS42SDE3LjZ6TTE5LjIsMjQuOEgyMFYyNS42SDE5LjJ6TTIwLDI0LjhIMjAuOFYyNS42SDIwek0yMi40LDI0LjhIMjMuMlYyNS42SDIyLjR6TTI0LDI0LjhIMjQuOFYyNS42SDI0ek0yNC44LDI0LjhIMjUuNlYyNS42SDI0Ljh6TTI1LjYsMjQuOEgyNi40VjI1LjZIMjUuNnpNMjYuNCwyNC44SDI3LjJWMjUuNkgyNi40ek0yNy4yLDI0LjhIMjhWMjUuNkgyNy4yek0yOC44LDI0LjhIMjkuNlYyNS42SDI4Ljh6TTI5LjYsMjQuOEgzMC40VjI1LjZIMjkuNnpNMzAuNCwyNC44SDMxLjJWMjUuNkgzMC40ek0zMS4yLDI0LjhIMzJWMjUuNkgzMS4yek0zMy42LDI0LjhIMzQuNFYyNS42SDMzLjZ6TTEuNiwyNS42SDIuNFYyNi40SDEuNnpNNi40LDI1LjZINy4yVjI2LjRINi40ek03LjIsMjUuNkg4VjI2LjRINy4yek04LjgsMjUuNkg5LjZWMjYuNEg4Ljh6TTE0LjQsMjUuNkgxNS4yVjI2LjRIMTQuNHpNMTUuMiwyNS42SDE2VjI2LjRIMTUuMnpNMTYuOCwyNS42SDE3LjZWMjYuNEgxNi44ek0xOC40LDI1LjZIMTkuMlYyNi40SDE4LjR6TTIxLjYsMjUuNkgyMi40VjI2LjRIMjEuNnpNMjMuMiwyNS42SDI0VjI2LjRIMjMuMnpNMjQsMjUuNkgyNC44VjI2LjRIMjR6TTI0LjgsMjUuNkgyNS42VjI2LjRIMjQuOHpNMjcuMiwyNS42SDI4VjI2LjRIMjcuMnpNMjgsMjUuNkgyOC44VjI2LjRIMjh6TTI4LjgsMjUuNkgyOS42VjI2LjRIMjguOHpNMS42LDI2LjRIMi40VjI3LjJIMS42ek0zLjIsMjYuNEg0VjI3LjJIMy4yek04LDI2LjRIOC44VjI3LjJIOHpNOC44LDI2LjRIOS42VjI3LjJIOC44ek05LjYsMjYuNEgxMC40VjI3LjJIOS42ek0xMC40LDI2LjRIMTEuMlYyNy4ySDEwLjR6TTEyLjgsMjYuNEgxMy42VjI3LjJIMTIuOHpNMTQuNCwyNi40SDE1LjJWMjcuMkgxNC40ek0xNiwyNi40SDE2LjhWMjcuMkgxNnpNMTYuOCwyNi40SDE3LjZWMjcuMkgxNi44ek0xNy42LDI2LjRIMTguNFYyNy4ySDE3LjZ6TTE4LjQsMjYuNEgxOS4yVjI3LjJIMTguNHpNMTkuMiwyNi40SDIwVjI3LjJIMTkuMnpNMjAuOCwyNi40SDIxLjZWMjcuMkgyMC44ek0yMy4yLDI2LjRIMjRWMjcuMkgyMy4yek0yNy4yLDI2LjRIMjhWMjcuMkgyNy4yek0yOCwyNi40SDI4LjhWMjcuMkgyOHpNMjguOCwyNi40SDI5LjZWMjcuMkgyOC44ek0yOS42LDI2LjRIMzAuNFYyNy4ySDI5LjZ6TTMzLjYsMjYuNEgzNC40VjI3LjJIMzMuNnpNMS42LDI3LjJIMi40VjI4SDEuNnpNMy4yLDI3LjJINFYyOEgzLjJ6TTUuNiwyNy4ySDYuNFYyOEg1LjZ6TTYuNCwyNy4ySDcuMlYyOEg2LjR6TTgsMjcuMkg4LjhWMjhIOHpNOC44LDI3LjJIOS42VjI4SDguOHpNMTIsMjcuMkgxMi44VjI4SDEyek0xMy42LDI3LjJIMTQuNFYyOEgxMy42ek0xNS4yLDI3LjJIMTZWMjhIMTUuMnpNMTYsMjcuMkgxNi44VjI4SDE2ek0xNi44LDI3LjJIMTcuNlYyOEgxNi44ek0yMC44LDI3LjJIMjEuNlYyOEgyMC44ek0yMS42LDI3LjJIMjIuNFYyOEgyMS42ek0yMi40LDI3LjJIMjMuMlYyOEgyMi40ek0yNC44LDI3LjJIMjUuNlYyOEgyNC44ek0yNS42LDI3LjJIMjYuNFYyOEgyNS42ek0yNy4yLDI3LjJIMjhWMjhIMjcuMnpNMjgsMjcuMkgyOC44VjI4SDI4ek0yOC44LDI3LjJIMjkuNlYyOEgyOC44ek0yOS42LDI3LjJIMzAuNFYyOEgyOS42ek0zMC40LDI3LjJIMzEuMlYyOEgzMC40ek0zMiwyNy4ySDMyLjhWMjhIMzJ6TTMzLjYsMjcuMkgzNC40VjI4SDMzLjZ6TTgsMjhIOC44VjI4LjhIOHpNOC44LDI4SDkuNlYyOC44SDguOHpNOS42LDI4SDEwLjRWMjguOEg5LjZ6TTEyLDI4SDEyLjhWMjguOEgxMnpNMTQuNCwyOEgxNS4yVjI4LjhIMTQuNHpNMTUuMiwyOEgxNlYyOC44SDE1LjJ6TTE2LDI4SDE2LjhWMjguOEgxNnpNMTYuOCwyOEgxNy42VjI4LjhIMTYuOHpNMTcuNiwyOEgxOC40VjI4LjhIMTcuNnpNMTguNCwyOEgxOS4yVjI4LjhIMTguNHpNMjAsMjhIMjAuOFYyOC44SDIwek0yMS42LDI4SDIyLjRWMjguOEgyMS42ek0yNCwyOEgyNC44VjI4LjhIMjR6TTI1LjYsMjhIMjYuNFYyOC44SDI1LjZ6TTI3LjIsMjhIMjhWMjguOEgyNy4yek0zMC40LDI4SDMxLjJWMjguOEgzMC40ek0zMS4yLDI4SDMyVjI4LjhIMzEuMnpNMzIuOCwyOEgzMy42VjI4LjhIMzIuOHpNMzMuNiwyOEgzNC40VjI4LjhIMzMuNnpNMS42LDI4LjhIMi40VjI5LjZIMS42ek0yLjQsMjguOEgzLjJWMjkuNkgyLjR6TTMuMiwyOC44SDRWMjkuNkgzLjJ6TTQsMjguOEg0LjhWMjkuNkg0ek00LjgsMjguOEg1LjZWMjkuNkg0Ljh6TTUuNiwyOC44SDYuNFYyOS42SDUuNnpNNi40LDI4LjhINy4yVjI5LjZINi40ek0xMC40LDI4LjhIMTEuMlYyOS42SDEwLjR6TTExLjIsMjguOEgxMlYyOS42SDExLjJ6TTEyLDI4LjhIMTIuOFYyOS42SDEyek0xMi44LDI4LjhIMTMuNlYyOS42SDEyLjh6TTE1LjIsMjguOEgxNlYyOS42SDE1LjJ6TTE3LjYsMjguOEgxOC40VjI5LjZIMTcuNnpNMTguNCwyOC44SDE5LjJWMjkuNkgxOC40ek0yMS42LDI4LjhIMjIuNFYyOS42SDIxLjZ6TTIyLjQsMjguOEgyMy4yVjI5LjZIMjIuNHpNMjMuMiwyOC44SDI0VjI5LjZIMjMuMnpNMjQsMjguOEgyNC44VjI5LjZIMjR6TTI0LjgsMjguOEgyNS42VjI5LjZIMjQuOHpNMjYuNCwyOC44SDI3LjJWMjkuNkgyNi40ek0yNy4yLDI4LjhIMjhWMjkuNkgyNy4yek0yOC44LDI4LjhIMjkuNlYyOS42SDI4Ljh6TTMwLjQsMjguOEgzMS4yVjI5LjZIMzAuNHpNMzEuMiwyOC44SDMyVjI5LjZIMzEuMnpNMS42LDI5LjZIMi40VjMwLjRIMS42ek02LjQsMjkuNkg3LjJWMzAuNEg2LjR6TTgsMjkuNkg4LjhWMzAuNEg4ek04LjgsMjkuNkg5LjZWMzAuNEg4Ljh6TTEwLjQsMjkuNkgxMS4yVjMwLjRIMTAuNHpNMTIsMjkuNkgxMi44VjMwLjRIMTJ6TTEyLjgsMjkuNkgxMy42VjMwLjRIMTIuOHpNMTMuNiwyOS42SDE0LjRWMzAuNEgxMy42ek0xNC40LDI5LjZIMTUuMlYzMC40SDE0LjR6TTE1LjIsMjkuNkgxNlYzMC40SDE1LjJ6TTE2LDI5LjZIMTYuOFYzMC40SDE2ek0xNi44LDI5LjZIMTcuNlYzMC40SDE2Ljh6TTE3LjYsMjkuNkgxOC40VjMwLjRIMTcuNnpNMTguNCwyOS42SDE5LjJWMzAuNEgxOC40ek0xOS4yLDI5LjZIMjBWMzAuNEgxOS4yek0yMy4yLDI5LjZIMjRWMzAuNEgyMy4yek0yNCwyOS42SDI0LjhWMzAuNEgyNHpNMjYuNCwyOS42SDI3LjJWMzAuNEgyNi40ek0yNy4yLDI5LjZIMjhWMzAuNEgyNy4yek0zMC40LDI5LjZIMzEuMlYzMC40SDMwLjR6TTMxLjIsMjkuNkgzMlYzMC40SDMxLjJ6TTMyLjgsMjkuNkgzMy42VjMwLjRIMzIuOHpNMS42LDMwLjRIMi40VjMxLjJIMS42ek0zLjIsMzAuNEg0VjMxLjJIMy4yek00LDMwLjRINC44VjMxLjJINHpNNC44LDMwLjRINS42VjMxLjJINC44ek02LjQsMzAuNEg3LjJWMzEuMkg2LjR6TTgsMzAuNEg4LjhWMzEuMkg4ek04LjgsMzAuNEg5LjZWMzEuMkg4Ljh6TTExLjIsMzAuNEgxMlYzMS4ySDExLjJ6TTEyLjgsMzAuNEgxMy42VjMxLjJIMTIuOHpNMTMuNiwzMC40SDE0LjRWMzEuMkgxMy42ek0xNC40LDMwLjRIMTUuMlYzMS4ySDE0LjR6TTE2LjgsMzAuNEgxNy42VjMxLjJIMTYuOHpNMTguNCwzMC40SDE5LjJWMzEuMkgxOC40ek0yMC44LDMwLjRIMjEuNlYzMS4ySDIwLjh6TTIxLjYsMzAuNEgyMi40VjMxLjJIMjEuNnpNMjIuNCwzMC40SDIzLjJWMzEuMkgyMi40ek0yNC44LDMwLjRIMjUuNlYzMS4ySDI0Ljh6TTI3LjIsMzAuNEgyOFYzMS4ySDI3LjJ6TTI4LDMwLjRIMjguOFYzMS4ySDI4ek0yOC44LDMwLjRIMjkuNlYzMS4ySDI4Ljh6TTI5LjYsMzAuNEgzMC40VjMxLjJIMjkuNnpNMzAuNCwzMC40SDMxLjJWMzEuMkgzMC40ek0zMiwzMC40SDMyLjhWMzEuMkgzMnpNMS42LDMxLjJIMi40VjMySDEuNnpNMy4yLDMxLjJINFYzMkgzLjJ6TTQsMzEuMkg0LjhWMzJINHpNNC44LDMxLjJINS42VjMySDQuOHpNNi40LDMxLjJINy4yVjMySDYuNHpNOCwzMS4ySDguOFYzMkg4ek04LjgsMzEuMkg5LjZWMzJIOC44ek0xMS4yLDMxLjJIMTJWMzJIMTEuMnpNMTIsMzEuMkgxMi44VjMySDEyek0xMi44LDMxLjJIMTMuNlYzMkgxMi44ek0xNC40LDMxLjJIMTUuMlYzMkgxNC40ek0xNS4yLDMxLjJIMTZWMzJIMTUuMnpNMTYsMzEuMkgxNi44VjMySDE2ek0xNi44LDMxLjJIMTcuNlYzMkgxNi44ek0xOC40LDMxLjJIMTkuMlYzMkgxOC40ek0xOS4yLDMxLjJIMjBWMzJIMTkuMnpNMjAsMzEuMkgyMC44VjMySDIwek0yMS42LDMxLjJIMjIuNFYzMkgyMS42ek0yNCwzMS4ySDI0LjhWMzJIMjR6TTI1LjYsMzEuMkgyNi40VjMySDI1LjZ6TTI2LjQsMzEuMkgyNy4yVjMySDI2LjR6TTI3LjIsMzEuMkgyOFYzMkgyNy4yek0yOCwzMS4ySDI4LjhWMzJIMjh6TTI5LjYsMzEuMkgzMC40VjMySDI5LjZ6TTMyLDMxLjJIMzIuOFYzMkgzMnpNMzIuOCwzMS4ySDMzLjZWMzJIMzIuOHpNMzMuNiwzMS4ySDM0LjRWMzJIMzMuNnpNMS42LDMySDIuNFYzMi44SDEuNnpNMy4yLDMySDRWMzIuOEgzLjJ6TTQsMzJINC44VjMyLjhINHpNNC44LDMySDUuNlYzMi44SDQuOHpNNi40LDMySDcuMlYzMi44SDYuNHpNOCwzMkg4LjhWMzIuOEg4ek05LjYsMzJIMTAuNFYzMi44SDkuNnpNMTAuNCwzMkgxMS4yVjMyLjhIMTAuNHpNMTEuMiwzMkgxMlYzMi44SDExLjJ6TTEyLDMySDEyLjhWMzIuOEgxMnpNMTMuNiwzMkgxNC40VjMyLjhIMTMuNnpNMTQuNCwzMkgxNS4yVjMyLjhIMTQuNHpNMTcuNiwzMkgxOC40VjMyLjhIMTcuNnpNMTguNCwzMkgxOS4yVjMyLjhIMTguNHpNMTkuMiwzMkgyMFYzMi44SDE5LjJ6TTIwLjgsMzJIMjEuNlYzMi44SDIwLjh6TTIzLjIsMzJIMjRWMzIuOEgyMy4yek0yNCwzMkgyNC44VjMyLjhIMjR6TTI0LjgsMzJIMjUuNlYzMi44SDI0Ljh6TTI2LjQsMzJIMjcuMlYzMi44SDI2LjR6TTI4LDMySDI4LjhWMzIuOEgyOHpNMjguOCwzMkgyOS42VjMyLjhIMjguOHpNMjkuNiwzMkgzMC40VjMyLjhIMjkuNnpNMzAuNCwzMkgzMS4yVjMyLjhIMzAuNHpNMzEuMiwzMkgzMlYzMi44SDMxLjJ6TTMyLDMySDMyLjhWMzIuOEgzMnpNMS42LDMyLjhIMi40VjMzLjZIMS42ek02LjQsMzIuOEg3LjJWMzMuNkg2LjR6TTguOCwzMi44SDkuNlYzMy42SDguOHpNOS42LDMyLjhIMTAuNFYzMy42SDkuNnpNMTEuMiwzMi44SDEyVjMzLjZIMTEuMnpNMTIsMzIuOEgxMi44VjMzLjZIMTJ6TTE0LjQsMzIuOEgxNS4yVjMzLjZIMTQuNHpNMTUuMiwzMi44SDE2VjMzLjZIMTUuMnpNMTYuOCwzMi44SDE3LjZWMzMuNkgxNi44ek0xOC40LDMyLjhIMTkuMlYzMy42SDE4LjR6TTE5LjIsMzIuOEgyMFYzMy42SDE5LjJ6TTIwLDMyLjhIMjAuOFYzMy42SDIwek0yMC44LDMyLjhIMjEuNlYzMy42SDIwLjh6TTI3LjIsMzIuOEgyOFYzMy42SDI3LjJ6TTI4LjgsMzIuOEgyOS42VjMzLjZIMjguOHpNMzAuNCwzMi44SDMxLjJWMzMuNkgzMC40ek0zMi44LDMyLjhIMzMuNlYzMy42SDMyLjh6TTEuNiwzMy42SDIuNFYzNC40SDEuNnpNMi40LDMzLjZIMy4yVjM0LjRIMi40ek0zLjIsMzMuNkg0VjM0LjRIMy4yek00LDMzLjZINC44VjM0LjRINHpNNC44LDMzLjZINS42VjM0LjRINC44ek01LjYsMzMuNkg2LjRWMzQuNEg1LjZ6TTYuNCwzMy42SDcuMlYzNC40SDYuNHpNOCwzMy42SDguOFYzNC40SDh6TTguOCwzMy42SDkuNlYzNC40SDguOHpNMTAuNCwzMy42SDExLjJWMzQuNEgxMC40ek0xMy42LDMzLjZIMTQuNFYzNC40SDEzLjZ6TTE0LjQsMzMuNkgxNS4yVjM0LjRIMTQuNHpNMTUuMiwzMy42SDE2VjM0LjRIMTUuMnpNMTYsMzMuNkgxNi44VjM0LjRIMTZ6TTE3LjYsMzMuNkgxOC40VjM0LjRIMTcuNnpNMTkuMiwzMy42SDIwVjM0LjRIMTkuMnpNMjEuNiwzMy42SDIyLjRWMzQuNEgyMS42ek0yMi40LDMzLjZIMjMuMlYzNC40SDIyLjR6TTIzLjIsMzMuNkgyNFYzNC40SDIzLjJ6TTI0LjgsMzMuNkgyNS42VjM0LjRIMjQuOHpNMjUuNiwzMy42SDI2LjRWMzQuNEgyNS42ek0yOS42LDMzLjZIMzAuNFYzNC40SDI5LjZ6TTMwLjQsMzMuNkgzMS4yVjM0LjRIMzAuNHpNMzIsMzMuNkgzMi44VjM0LjRIMzJ6IiBpZD0icXItcGF0aCIgZmlsbD0iIzAwMDAwMCIgZmlsbC1vcGFjaXR5PSIxIiBmaWxsLXJ1bGU9Im5vbnplcm8iIHN0cm9rZT0ibm9uZSIvPjwvc3ZnPg==';
  const T = {"ro": ["📤 Dă jocul și altor copii", "Alt părinte scanează codul cu camera telefonului sau îi trimiți linkul. Jocul e gratuit, fără reclame.", "📲 Trimite linkul", "📋 Copiază linkul", "⬇️ Descarcă APK-ul", "Linkul a fost copiat", "Cum îl instalează celălalt părinte: deschide linkul pe un telefon Android, descarcă fișierul, apoi „Instalează”. Prima dată Android cere permisiunea „Instalează aplicații necunoscute”; dacă apare Play Protect, alege „Mai multe detalii” → „Instalează oricum”.", "Salut! Îți trimit ScuolaGioco, un joc educativ gratuit pentru copii (matematică, limbi, științe), fără reclame. Descarcă-l pe Android de aici:"], "it": ["📤 Regala il gioco ad altri bambini", "Un altro genitore inquadra il codice con la fotocamera oppure gli mandi il link. Il gioco è gratuito, senza pubblicità.", "📲 Invia il link", "📋 Copia il link", "⬇️ Scarica l’APK", "Link copiato", "Come lo installa l’altro genitore: apre il link su un telefono Android, scarica il file e preme «Installa». La prima volta Android chiede il permesso «Installa app sconosciute»; se compare Play Protect, scegli «Altri dettagli» → «Installa comunque».", "Ciao! Ti mando ScuolaGioco, un gioco educativo gratuito per bambini (matematica, lingue, scienze), senza pubblicità. Scaricalo su Android da qui:"], "en": ["📤 Share the game with other children", "Another parent scans the code with the phone camera, or you send them the link. The game is free, with no ads.", "📲 Send the link", "📋 Copy the link", "⬇️ Download the APK", "Link copied", "How the other parent installs it: open the link on an Android phone, download the file, then tap “Install”. The first time Android asks to allow “Install unknown apps”; if Play Protect appears, choose “More details” → “Install anyway”.", "Hi! Here is ScuolaGioco, a free educational game for children (maths, languages, science), with no ads. Download it for Android here:"], "es": ["📤 Comparte el juego con otros niños", "Otro padre escanea el código con la cámara o le envías el enlace. El juego es gratis y sin anuncios.", "📲 Enviar el enlace", "📋 Copiar el enlace", "⬇️ Descargar el APK", "Enlace copiado", "Cómo lo instala el otro padre: abre el enlace en un móvil Android, descarga el archivo y pulsa «Instalar». La primera vez Android pide permitir «Instalar apps desconocidas»; si aparece Play Protect, elige «Más detalles» → «Instalar de todos modos».", "¡Hola! Te envío ScuolaGioco, un juego educativo gratis para niños (matemáticas, idiomas, ciencias), sin anuncios. Descárgalo para Android aquí:"], "fr": ["📤 Partager le jeu avec d’autres enfants", "Un autre parent scanne le code avec l’appareil photo, ou tu lui envoies le lien. Le jeu est gratuit, sans publicité.", "📲 Envoyer le lien", "📋 Copier le lien", "⬇️ Télécharger l’APK", "Lien copié", "Comment l’autre parent l’installe : il ouvre le lien sur un téléphone Android, télécharge le fichier puis appuie sur « Installer ». La première fois, Android demande d’autoriser « Installer des applis inconnues » ; si Play Protect apparaît, choisir « Plus de détails » → « Installer quand même ».", "Bonjour ! Voici ScuolaGioco, un jeu éducatif gratuit pour les enfants (maths, langues, sciences), sans publicité. Télécharge-le pour Android ici :"], "de": ["📤 Das Spiel mit anderen Kindern teilen", "Ein anderer Elternteil scannt den Code mit der Kamera, oder du schickst den Link. Das Spiel ist kostenlos und ohne Werbung.", "📲 Link senden", "📋 Link kopieren", "⬇️ APK herunterladen", "Link kopiert", "So installiert es der andere Elternteil: Link auf einem Android-Handy öffnen, Datei herunterladen, „Installieren“ tippen. Beim ersten Mal fragt Android nach „Unbekannte Apps installieren“; erscheint Play Protect, „Weitere Details“ → „Trotzdem installieren“ wählen.", "Hallo! Hier ist ScuolaGioco, ein kostenloses Lernspiel für Kinder (Mathe, Sprachen, Naturkunde), ohne Werbung. Für Android hier herunterladen:"], "nb": ["📤 Del spillet med andre barn", "En annen forelder skanner koden med kameraet, eller du sender lenken. Spillet er gratis og uten reklame.", "📲 Send lenken", "📋 Kopier lenken", "⬇️ Last ned APK-en", "Lenken er kopiert", "Slik installerer den andre forelderen: åpne lenken på en Android-telefon, last ned filen og trykk «Installer». Første gang ber Android om å tillate «Installer ukjente apper»; hvis Play Protect vises, velg «Flere detaljer» → «Installer likevel».", "Hei! Her er ScuolaGioco, et gratis læringsspill for barn (matte, språk, naturfag), uten reklame. Last det ned for Android her:"], "pl": ["📤 Podziel się grą z innymi dziećmi", "Inny rodzic skanuje kod aparatem telefonu albo wysyłasz mu link. Gra jest darmowa i bez reklam.", "📲 Wyślij link", "📋 Kopiuj link", "⬇️ Pobierz APK", "Link skopiowany", "Jak zainstaluje ją drugi rodzic: otwiera link na telefonie z Androidem, pobiera plik i naciska „Zainstaluj”. Za pierwszym razem Android prosi o zgodę „Instaluj nieznane aplikacje”; jeśli pojawi się Play Protect, wybierz „Więcej szczegółów” → „Zainstaluj mimo to”.", "Cześć! Przesyłam ScuolaGioco, darmową grę edukacyjną dla dzieci (matematyka, języki, przyroda), bez reklam. Pobierz na Androida tutaj:"]};
  const w = () => T[LC] || T.en;
  const drawParents = parents;
  parents = function (...args) {
    drawParents.apply(this, args);
    const scr = app.querySelector('.scr');
    if (!scr || scr.querySelector('.sg-share')) return;
    const x = w();
    const card = document.createElement('div');
    card.className = 'card sg-share';
    const h = document.createElement('h2'); h.textContent = x[0];
    const p = document.createElement('p'); p.className = 'sub'; p.textContent = x[1];
    const img = document.createElement('img'); img.src = QR; img.alt = ''; img.className = 'sg-share-qr';
    const link = document.createElement('div'); link.className = 'sg-share-link'; link.textContent = URL_APK;
    const bar = document.createElement('div'); bar.className = 'sg-share-bar';
    const mk = (label, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'big'; b.textContent = label; b.addEventListener('click', fn); bar.append(b); };
    mk(x[2], () => { try { AndroidInvite.share(x[7] + ' ' + URL_APK); } catch (e) { try { navigator.share({ text: x[7], url: URL_APK }); } catch (e2) { } } });
    mk(x[3], () => { let ok = false; try { ok = AndroidInvite.copy(URL_APK); } catch (e) { try { navigator.clipboard.writeText(URL_APK); ok = true; } catch (e2) { } } if (ok) toast(x[5]); });
    mk(x[4], () => { try { AndroidInvite.openUrl(URL_APK); } catch (e) { } });
    const how = document.createElement('p'); how.className = 'sg-share-how'; how.textContent = x[6];
    card.append(h, p, img, link, bar, how);
    scr.append(card);
  };
})();

/* Legătura „Programa școlară” ↔ Concurs online + „Continuă” ultima lecție (Claude). */
(() => {
  if (typeof sgSchoolOpen !== 'function') return;
  const T = {"ro": ["⚔️ Concurs cu prietenii · {c}", "▶️ Continuă: {s} · {c}", "🎒 Programa școlară · {s} · {c}", "⚔️ Provoacă un prieten pe aceeași lecție"], "it": ["⚔️ Sfida gli amici · {c}", "▶️ Continua: {s} · {c}", "🎒 Programma scolastica · {s} · {c}", "⚔️ Sfida un amico sulla stessa lezione"], "en": ["⚔️ Contest with friends · {c}", "▶️ Continue: {s} · {c}", "🎒 School curriculum · {s} · {c}", "⚔️ Challenge a friend on the same lesson"], "es": ["⚔️ Concurso con amigos · {c}", "▶️ Continuar: {s} · {c}", "🎒 Programa escolar · {s} · {c}", "⚔️ Reta a un amigo en la misma lección"], "fr": ["⚔️ Concours entre amis · {c}", "▶️ Continuer : {s} · {c}", "🎒 Programme scolaire · {s} · {c}", "⚔️ Défie un ami sur la même leçon"], "de": ["⚔️ Wettbewerb mit Freunden · {c}", "▶️ Weiter: {s} · {c}", "🎒 Schulprogramm · {s} · {c}", "⚔️ Fordere einen Freund zur gleichen Lektion heraus"], "nb": ["⚔️ Konkurranse med venner · {c}", "▶️ Fortsett: {s} · {c}", "🎒 Skoleprogram · {s} · {c}", "⚔️ Utfordre en venn på samme leksjon"], "pl": ["⚔️ Konkurs z przyjaciółmi · {c}", "▶️ Kontynuuj: {s} · {c}", "🎒 Program szkolny · {s} · {c}", "⚔️ Wyzwij przyjaciela na tej samej lekcji"]};
  const w = () => T[LC] || T.en;
  const fill = (s, id, g) => s.replace('{s}', sName(id)).replace('{c}', clsLabel(g));
  let duelSchool = null;
  globalThis.sgSchoolDuel = function (id, grade) {
    if (!SM[id] || !Number.isInteger(grade)) return;
    duelSchool = { id, grade };
    duH.sub = id; duH.n = duH.n || 10; if (duH.l == null) duH.l = 0; duH.mode = duH.mode || 'solo';
    duHostSetup();
  };
  const hostSetup = duHostSetup;
  duHostSetup = function (...a) {
    hostSetup.apply(this, a);
    if (!duelSchool) return;
    duelSchool.id = duH.sub;
    const card = app.querySelector('.scr .card');
    const note = card && card.querySelector('.note');
    if (note) note.textContent = w()[2].replace('{s}', duH.sub === 'mix' ? t('mix') : sName(duH.sub)).replace('{c}', clsLabel(duelSchool.grade));
  };
  const create = duCreate;
  duCreate = function (...a) {
    const pick = duelSchool;
    create.apply(this, a);
    if (pick && DU.hcfg) DU.hcfg.cls = pick.grade;
    duelSchool = null;
  };
  const practice = sgSchoolPractice;
  sgSchoolPractice = function (id, grade) {
    try { S.sgLast = { id, grade }; save(); } catch (e) { }
    return practice(id, grade);
  };
  const open = sgSchoolOpen;
  sgSchoolOpen = function (...a) {
    open.apply(this, a);
    const sec = app.querySelector('.sg-school-screen');
    if (!sec) return;
    const L = S.sgLast;
    if (L && SM[L.id]) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'big pri';
      b.textContent = fill(w()[1], L.id, L.grade); b.addEventListener('click', () => sgSchoolPractice(L.id, L.grade));
      sec.prepend(b);
    }
    const grade = Number((sec.querySelector('.sg-school-grades [aria-pressed="true"]') || {}).textContent) || Math.min(5, Math.max(1, S.cls || 1));
    const d = document.createElement('button'); d.type = 'button'; d.className = 'big';
    d.textContent = w()[0].replace('{c}', clsLabel(grade));
    d.addEventListener('click', () => {
      const id = (S.sgLast && S.sgLast.grade === grade) ? S.sgLast.id : 'mat';
      sgSchoolDuel(id, grade);
    });
    sec.append(d);
  };
  const render = show;
  show = function (html, name) {
    render(html, name);
    if (name === 'result' && sess && sess.kind === 'school' && sess.extra && sess.extra.schoolGrade) {
      const row = document.createElement('div'); row.className = 'bar';
      const b = document.createElement('button'); b.type = 'button'; b.className = 'big';
      b.textContent = w()[3]; const id = sess.id, g = sess.extra.schoolGrade;
      b.addEventListener('click', () => sgSchoolDuel(id, g));
      row.append(b); const scr = app.querySelector('.scr'); if (scr) scr.append(row);
    }
  };
})();

/* Use the installed language voices for Pico's welcome and audio previews. */
(() => {
  const labels = {
    it: ['Voce di Pico', 'Ciao, sono Pico. Pronto per una nuova avventura?', 'Ascolta il saluto', 'Salva la voce', 'Voce salvata'],
    ro: ['Vocea lui Pico', 'Salut, sunt Pico. Pornim într-o aventură nouă?', 'Ascultă salutul', 'Salvează vocea', 'Voce salvată'],
    en: ['Pico’s voice', 'Hi, I’m Pico. Ready for a new adventure?', 'Hear the greeting', 'Save voice', 'Voice saved'],
    es: ['La voz de Pico', 'Hola, soy Pico. ¿Empezamos una aventura nueva?', 'Escucha el saludo', 'Guarda la voz', 'Voz guardada'],
    fr: ['La voix de Pico', 'Salut, je suis Pico. On part pour une nouvelle aventure ?', 'Écouter le salut', 'Enregistrer la voix', 'Voix enregistrée'],
    de: ['Picos Stimme', 'Hallo, ich bin Pico. Bereit für ein neues Abenteuer?', 'Begrüßung anhören', 'Stimme speichern', 'Stimme gespeichert'],
    nb: ['Picos stemme', 'Hei, jeg er Pico. Klar for et nytt eventyr?', 'Hør hilsenen', 'Lagre stemme', 'Stemmen er lagret'],
    pl: ['Głos Pico', 'Cześć, jestem Pico. Gotowi na nową przygodę?', 'Posłuchaj powitania', 'Zapisz głos', 'Głos zapisany'],
  };
  const words = lang => labels[lang] || labels.en;
  const originalSpeak = speak;
  speak = function (text, lang) {
    if (document.getElementById('wlov') && text === t('hello', {n: S.name}) + ' ' + t('wl_go')) {
      text = words(LC)[1];
    }
    return originalSpeak(text, lang);
  };

  const render = voiceScr;
  voiceScr = function (...args) {
    render.apply(this, args);
    const bridge = window.AndroidTTS;
    const container = app.querySelector('.scr');
    if (!bridge?.voices || !bridge.getPref || !bridge.setVoice || !container) return;

    const language = VO.lang || LC;
    const locale = LP[language].tts;
    const [title, , listen, saveVoice, saved] = words(LC);
    let installed;
    let current;
    try {
      installed = JSON.parse(bridge.voices(locale)).filter(voice => !voice.ni && !voice.net && voice.n);
      current = bridge.getPref(locale);
    } catch {
      return;
    }
    if (!installed.length) return;
    installed.sort((a, b) => (b.q - a.q) || a.n.localeCompare(b.n));

    const card = document.createElement('section');
    card.className = 'card sg-pico-voice';
    const label = document.createElement('label');
    label.htmlFor = 'sg-pico-voice';
    label.textContent = title;
    const picker = document.createElement('select');
    picker.id = 'sg-pico-voice';
    const options = [['', t('vo_auto')]];
    const seen = new Set();
    for (const voice of installed) {
      if (seen.has(voice.n)) continue;
      seen.add(voice.n);
      options.push([voice.n, t('vo_v') + ' ' + options.length + (voice.c ? ' · ' + voice.c : '')]);
    }
    if (current && !seen.has(current)) options.push([current, t('vo_v') + ' · ' + current]);
    for (const [value, text] of options) {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = text;
      picker.append(option);
    }
    picker.value = current;
    const status = document.createElement('span');
    status.setAttribute('role', 'status');
    const controls = document.createElement('div');
    controls.className = 'sg-pico-voice-controls';
    function action(text, callback) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'big';
      b.textContent = text;
      b.addEventListener('click', callback);
      return b;
    }
    controls.append(action(listen, () => {
      const selected = picker.value;
      const previous = bridge.getPref(locale);
      try {
        if (previous !== selected) bridge.setVoice(locale, selected);
        originalSpeak(words(language)[1], locale);
      } finally {
        if (previous !== selected) bridge.setVoice(locale, previous);
      }
    }), action(saveVoice, () => {
      bridge.setVoice(locale, picker.value);
      voiceScr();
      const message = app.querySelector('.sg-pico-voice [role="status"]');
      if (message) message.textContent = saved;
    }));
    picker.addEventListener('change', () => { status.textContent = ''; });
    card.append(label, picker, controls, status);
    container.querySelector('.card')?.before(card);
  };
})();

/* Optional offline recordings for the Romanian and Italian pilot. */
(() => {
  let activeClip = null;
  const previousStop = stopSpeak;
  stopSpeak = function (...args) {
    if (activeClip) {
      const clip = activeClip;
      activeClip = null;
      clip.pause();
    }
    return previousStop.apply(this, args);
  };

  function clips() {
    return LC === 'ro' || LC === 'it' ? globalThis.sgPicoNeuralClips?.[LC] : null;
  }

  function play(encoded, fallback) {
    if (typeof encoded !== 'string' || encoded.length > 100000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded))
      return fallback();
    stopSpeak();
    const clip = new Audio('data:audio/mpeg;base64,' + encoded);
    activeClip = clip;
    function finish() {
      if (activeClip !== clip) return false;
      activeClip = null;
      picoTalk(0);
      return true;
    }
    function fail() {
      if (finish()) fallback();
    }
    clip.onplaying = () => {
      if (activeClip === clip) picoTalk(Math.min(15000, (clip.duration || 4) * 1000));
    };
    clip.onended = finish;
    clip.onerror = fail;
    try { clip.play().catch(fail); } catch { fail(); }
  }

  const previousRead = readQ;
  readQ = function (...args) {
    const question = sess?.q;
    const audio = question?.sid === 'sci' && !question.story && !question.vis &&
      !question.say && !question.ftts && clips()?.questions;
    const fallback = () => {
      if (sess?.q === question && screen === 'quiz') previousRead.apply(this, args);
    };
    if (!audio || !Object.prototype.hasOwnProperty.call(audio, question.q)) return previousRead.apply(this, args);
    return play(audio[question.q], fallback);
  };

  const previousSpeak = speak;
  speak = function (text, lang) {
    const welcome = document.getElementById('wlov');
    const audio = welcome && text === t('hello', {n: S.name}) + ' ' + t('wl_go') && clips()?.welcome;
    if (!audio) return previousSpeak(text, lang);
    return play(audio, () => {
      if (document.getElementById('wlov') === welcome) previousSpeak(text, lang);
    });
  };

  const previousClose = welcomeClose;
  welcomeClose = function (...args) {
    if (activeClip) stopSpeak();
    return previousClose.apply(this, args);
  };
})();

/* Primary grade 2: sort familiar objects by their material. */
(() => {
  const copy = {
    it: ['Laboratorio dei materiali', 'Trascina l’oggetto nel cesto giusto o tocca il cesto.', 'Carta', 'Legno', 'Metallo', 'Ascolta', 'Indizio', 'Riprova.', 'Esatto!', 'Continua', 'Hai ordinato tutti gli oggetti!', 'Gioca ancora', 'Pagina di quaderno', 'Cartolina', 'Ramoscello', 'Flauto di legno', 'Graffetta', 'Chiave', 'Si può piegare e strappare.', 'Viene da un albero e può avere venature.', 'È duro e spesso lucido.'],
    ro: ['Laboratorul materialelor', 'Trage obiectul în coșul potrivit sau atinge coșul.', 'Hârtie', 'Lemn', 'Metal', 'Ascultă', 'Indiciu', 'Mai încearcă.', 'Corect!', 'Continuă', 'Ai sortat toate obiectele!', 'Joacă din nou', 'Pagină de caiet', 'Carte poștală', 'Crenguță', 'Fluier de lemn', 'Agrafă de birou', 'Cheie', 'Se poate îndoi și rupe.', 'Vine dintr-un copac și poate avea dungi naturale.', 'Este tare și adesea lucios.'],
    en: ['Materials lab', 'Drag the object into the right basket or tap the basket.', 'Paper', 'Wood', 'Metal', 'Listen', 'Hint', 'Try again.', 'Correct!', 'Continue', 'You sorted every object!', 'Play again', 'Notebook page', 'Postcard', 'Twig', 'Wooden flute', 'Paper clip', 'Key', 'You can fold it and tear it.', 'It comes from a tree and can have a grain.', 'It is hard and often shiny.'],
    es: ['Laboratorio de materiales', 'Arrastra el objeto a la cesta correcta o toca la cesta.', 'Papel', 'Madera', 'Metal', 'Escucha', 'Pista', 'Inténtalo otra vez.', '¡Correcto!', 'Continuar', '¡Has clasificado todos los objetos!', 'Jugar de nuevo', 'Hoja de cuaderno', 'Postal', 'Ramita', 'Flauta de madera', 'Clip', 'Llave', 'Se puede doblar y rasgar.', 'Viene de un árbol y puede tener vetas.', 'Es duro y suele brillar.'],
    fr: ['Atelier des matériaux', 'Glisse l’objet dans le bon panier ou touche le panier.', 'Papier', 'Bois', 'Métal', 'Écouter', 'Indice', 'Réessaie.', 'Bravo !', 'Continuer', 'Tu as trié tous les objets !', 'Rejouer', 'Page de cahier', 'Carte postale', 'Brindille', 'Flûte en bois', 'Trombone', 'Clé', 'On peut le plier et le déchirer.', 'Il vient d’un arbre et peut avoir des veines.', 'Il est dur et souvent brillant.'],
    de: ['Materiallabor', 'Zieh den Gegenstand in den passenden Korb oder tippe auf den Korb.', 'Papier', 'Holz', 'Metall', 'Anhören', 'Tipp', 'Versuch es noch mal.', 'Richtig!', 'Weiter', 'Du hast alle Dinge sortiert!', 'Noch mal spielen', 'Heftseite', 'Postkarte', 'Zweig', 'Holzflöte', 'Büroklammer', 'Schlüssel', 'Man kann es falten und zerreißen.', 'Es kommt von einem Baum und kann eine Maserung haben.', 'Es ist hart und glänzt oft.'],
    nb: ['Materiallaboratoriet', 'Dra tingen til riktig kurv eller trykk på kurven.', 'Papir', 'Tre', 'Metall', 'Lytt', 'Hint', 'Prøv igjen.', 'Riktig!', 'Fortsett', 'Du sorterte alle tingene!', 'Spill igjen', 'Side fra en skrivebok', 'Postkort', 'Kvist', 'Trefløyte', 'Binders', 'Nøkkel', 'Du kan brette og rive det.', 'Det kommer fra et tre og kan ha årringer.', 'Det er hardt og skinner ofte.'],
    pl: ['Laboratorium materiałów', 'Przeciągnij przedmiot do właściwego kosza lub dotknij kosza.', 'Papier', 'Drewno', 'Metal', 'Posłuchaj', 'Wskazówka', 'Spróbuj ponownie.', 'Brawo!', 'Dalej', 'Wszystkie przedmioty posortowane!', 'Zagraj ponownie', 'Kartka z zeszytu', 'Pocztówka', 'Gałązka', 'Drewniany flet', 'Spinacz biurowy', 'Klucz', 'Można go zgiąć i podrzeć.', 'Pochodzi z drzewa i może mieć widoczne słoje.', 'Jest twardy i często błyszczący.'],
  };
  const objects = [
    {icon: '📄', material: 0}, {icon: '💌', material: 0},
    {icon: '🪵', material: 1}, {icon: '🪈', material: 1},
    {icon: '📎', material: 2}, {icon: '🔑', material: 2},
  ];
  const language = () => copy[LC] || copy.en;
  function control(text, cls, action) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.textContent = text;
    b.addEventListener('click', action);
    return b;
  }

  globalThis.sgMaterialsLab = function () {
    stopSpeak();
    stopGame();
    const [title, instructions, paper, wood, metal, listen, hint, retry, correct, next,
      completed, replay, ...content] = language();
    const materialNames = [paper, wood, metal];
    const names = content.slice(0, 6);
    const clues = content.slice(6);
    const deck = shuffle(objects.map((object, index) => ({...object, name: names[index]})));
    show(`${backBar(esc(title), 'sgSchoolOpen(2)')}<section class="card sg-materials">
      <div class="sg-materials-pico" aria-hidden="true"></div><div class="sg-materials-task"></div><div class="sg-materials-baskets"></div>
      <p class="sg-materials-feedback" role="status" aria-live="polite"></p>
      <div class="sg-materials-tools"></div></section>`, 'sgmaterials');
    const scene = app.querySelector('.sg-materials');
    const task = scene.querySelector('.sg-materials-task');
    const mascot = scene.querySelector('.sg-materials-pico');
    const animate = S.anim3d !== false && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scene.classList.toggle('sg-materials-still', !animate);
    const tools = scene.querySelector('.sg-materials-tools');
    const baskets = scene.querySelector('.sg-materials-baskets');
    const feedback = scene.querySelector('.sg-materials-feedback');
    let step = 0;
    let sorted = false;
    const binTokens = [];

    function pose(name) {
      mascot.dataset.pose = name;
      mascot.innerHTML = picoSVG(74, '', name);
      mascot.querySelector('.pico')?.removeAttribute('onclick');
    }

    function pointInScene(x, y) {
      const bounds = scene.getBoundingClientRect();
      return [x - bounds.left - scene.clientLeft, y - bounds.top - scene.clientTop];
    }

    function position(token, x, y) {
      const [left, top] = pointInScene(x, y);
      token.style.left = left + 'px';
      token.style.top = top + 'px';
    }

    function makeToken(icon, x, y) {
      const token = document.createElement('span');
      token.className = 'sg-materials-token';
      token.setAttribute('aria-hidden', 'true');
      token.textContent = icon;
      position(token, x, y);
      scene.append(token);
      return token;
    }

    function finishToken(token, destination) {
      if (!token) return;
      if (!animate || !token.animate || !destination) {
        token.remove();
        return;
      }
      const bounds = destination.getBoundingClientRect();
      const [left, top] = pointInScene(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
      const dx = left - parseFloat(token.style.left);
      const dy = top - parseFloat(token.style.top);
      const flight = token.animate([
        {transform: 'translate(-50%, -50%) scale(1)', opacity: 1},
        {transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.45)`, opacity: .3},
      ], {duration: 280, easing: 'cubic-bezier(.16,.7,.4,1)'});
      flight.onfinish = () => token.remove();
      flight.oncancel = () => token.remove();
    }

    function enableDrag(object, icon) {
      let drag;
      const binAt = (x, y) => [...baskets.children].findIndex(bin => {
        const r = bin.getBoundingClientRect();
        return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      });
      const highlight = index => [...baskets.children].forEach((bin, i) => bin.classList.toggle('is-target', index === i));
      object.addEventListener('pointerdown', event => {
        if (sorted || drag || !event.isPrimary || event.button !== 0) return;
        drag = {id: event.pointerId, x: event.clientX, y: event.clientY, token: null};
        object.setPointerCapture(drag.id);
      });
      object.addEventListener('pointermove', event => {
        if (drag?.id !== event.pointerId) return;
        const {clientX: x, clientY: y} = event;
        if (!drag.token && Math.hypot(x - drag.x, y - drag.y) < 7) return;
        if (!drag.token) {
          drag.token = makeToken(icon, x, y);
          object.classList.add('is-dragging');
        }
        position(drag.token, x, y);
        highlight(binAt(x, y));
      });
      function end(event, drop) {
        if (drag?.id !== event.pointerId) return;
        const {token} = drag;
        drag = null;
        object.classList.remove('is-dragging');
        highlight(-1);
        if (!token) return;
        if (drop) position(token, event.clientX, event.clientY);
        const bin = drop ? binAt(event.clientX, event.clientY) : -1;
        if (bin < 0) finishToken(token, object);
        else choose(bin, token);
      }
      object.addEventListener('pointerup', event => end(event, true));
      object.addEventListener('pointercancel', event => end(event, false));
      object.addEventListener('lostpointercapture', event => end(event, false));
    }

    function render() {
      const item = deck[step];
      sorted = false;
      feedback.textContent = '';
      for (const bin of baskets.children) {
        bin.disabled = !item;
        bin.classList.remove('is-correct', 'is-wrong');
      }
      pose(item ? 'point' : 'clap');
      task.replaceChildren();
      tools.replaceChildren();
      if (!item) {
        const heading = document.createElement('h2');
        heading.textContent = completed;
        task.append(heading);
        tools.append(control(replay, 'big pri', () => sgMaterialsLab()));
        if (S.anim3d !== false && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) confetti(14);
        tools.querySelector('button').focus();
        return;
      }
      const label = document.createElement('p');
      label.textContent = instructions;
      const object = document.createElement('div');
      object.className = 'sg-materials-object';
      const icon = document.createElement('span');
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = item.icon;
      const name = document.createElement('strong');
      name.textContent = item.name;
      object.append(icon, name);
      enableDrag(object, item.icon);
      const progress = document.createElement('progress');
      progress.max = deck.length;
      progress.value = step;
      progress.setAttribute('aria-label', title);
      const count = document.createElement('span');
      count.textContent = `${step}/${deck.length}`;
      task.append(label, object, progress, count);
      tools.append(
        control('🔊 ' + listen, 'big', () => speak(item.name + '. ' + instructions)),
        control('💡 ' + hint, 'big', () => { feedback.textContent = clues[item.material]; }),
      );
    }

    function choose(bin, token) {
      if (sorted || step >= deck.length) {
        token?.remove();
        return;
      }
      const item = deck[step];
      const basket = baskets.children[bin];
      const source = task.querySelector('.sg-materials-object');
      for (const target of baskets.children) target.classList.remove('is-wrong');
      if (item.material !== bin) {
        basket.classList.add('is-wrong');
        pose('think');
        finishToken(token, source);
        sKo();
        feedback.textContent = retry + ' ' + clues[item.material];
        return;
      }
      sorted = true;
      if (animate && !token) {
        const r = source.getBoundingClientRect();
        token = makeToken(item.icon, r.left + r.width / 2, r.top + r.height / 2);
      }
      finishToken(token, basket);
      source.classList.add('is-sorted');
      basket.classList.add('is-correct');
      pose('clap');
      sOk();
      feedback.textContent = correct + ' ' + item.name + ' → ' + materialNames[bin];
      binTokens[bin].textContent += item.icon;
      task.querySelector('progress').value = step + 1;
      task.lastElementChild.textContent = `${step + 1}/${deck.length}`;
      for (const button of baskets.children) button.disabled = true;
      const nextButton = control(next, 'big pri', () => {
        stopSpeak();
        step++;
        render();
        if (step < deck.length) baskets.firstElementChild.focus();
      });
      tools.append(nextButton);
      nextButton.focus();
    }

    materialNames.forEach((material, index) => {
      const bin = control(material, 'sg-materials-basket', () => choose(index));
      const tokens = document.createElement('span');
      tokens.setAttribute('aria-hidden', 'true');
      bin.append(tokens);
      binTokens.push(tokens);
      baskets.append(bin);
    });
    render();
  };

  const openSchool = sgSchoolOpen;
  sgSchoolOpen = function (...args) {
    openSchool.apply(this, args);
    const section = app.querySelector('.sg-school-screen');
    const active = section?.querySelector('.sg-school-grades [aria-pressed="true"]');
    if (active?.textContent === '2') {
      const entry = control('🧪 ' + language()[0], 'big pri sg-materials-entry', () => sgMaterialsLab());
      section.querySelector('.sg-school-grades').after(entry);
    }
  };
})();

/* Pico's play area: illustrated choices and spoken instructions. */
(() => {
  const copy = {
    it: ['Gioca con Pico', 'Scegli un gioco. Tocca la figura per iniziare.', 'Ascolta', 'Laboratorio dei materiali', 'Ordina gli oggetti nei cesti.'],
    ro: ['Joacă-te cu Pico', 'Alege un joc. Atinge imaginea ca să începi.', 'Ascultă', 'Laboratorul materialelor', 'Sortează obiectele în coșuri.'],
    en: ['Play with Pico', 'Choose a game. Tap its picture to start.', 'Listen', 'Materials lab', 'Sort the objects into baskets.'],
    es: ['Juega con Pico', 'Elige un juego. Toca su imagen para empezar.', 'Escucha', 'Laboratorio de materiales', 'Ordena los objetos en las cestas.'],
    fr: ['Joue avec Pico', 'Choisis un jeu. Touche son image pour commencer.', 'Écouter', 'Atelier des matériaux', 'Trie les objets dans les paniers.'],
    de: ['Spiel mit Pico', 'Wähle ein Spiel. Tippe zum Starten auf das Bild.', 'Anhören', 'Materiallabor', 'Sortiere die Gegenstände in die Körbe.'],
    nb: ['Lek med Pico', 'Velg et spill. Trykk på bildet for å starte.', 'Lytt', 'Materiallaboratoriet', 'Sorter tingene i kurvene.'],
    pl: ['Graj z Pico', 'Wybierz grę. Dotknij obrazka, aby zacząć.', 'Posłuchaj', 'Laboratorium materiałów', 'Posortuj przedmioty do koszy.'],
  };
  const shelves = {
    it: ['Giochi da provare', 'Da scoprire', 'Indietro', 'Avanti'],
    ro: ['Jocuri de încercat', 'De descoperit', 'Înapoi', 'Înainte'],
    en: ['Games to try', 'Discover', 'Previous', 'Next'],
    es: ['Juegos para probar', 'Descubre', 'Anterior', 'Siguiente'],
    fr: ['Jeux à essayer', 'À découvrir', 'Précédent', 'Suivant'],
    de: ['Spiele zum Ausprobieren', 'Entdecken', 'Zurück', 'Weiter'],
    nb: ['Spill å prøve', 'Oppdag', 'Forrige', 'Neste'],
    pl: ['Gry do wypróbowania', 'Odkrywaj', 'Poprzednie', 'Następne'],
  };
  const images = {
    balloons: 'jocuri', memory: 'surpriza', feed: 'jocuri-2', lab: 'harta',
    school: 'aventuri', stories: 'povesti', islands: 'harta-2',
  };
  const words = () => copy[LC] || copy.en;
  function art(card, icon, id) {
    const picture = document.createElement('span');
    picture.className = 'sg-play-art';
    picture.setAttribute('aria-hidden', 'true');
    const image = document.createElement('img');
    image.src = 'il/' + images[id] + '.webp';
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.draggable = false;
    const badge = document.createElement('b');
    badge.textContent = icon;
    picture.append(image, badge);
    card.append(picture);
  }

  function openPlay() {
    stopSpeak();
    stopGame();
    const [title, hint, listen, labName, labHint] = words();
    show(`${backBar(esc(title))}<div class="sg-play-stage"></div><div class="sg-play-shelves"></div>`, 'sgplay');
    const stage = app.querySelector('.sg-play-stage');
    stage.innerHTML = picoSVG(94, '', 'point');
    stage.querySelector('.pico')?.removeAttribute('onclick');
    const sentence = document.createElement('p');
    sentence.textContent = hint;
    const listenButton = document.createElement('button');
    listenButton.type = 'button';
    listenButton.className = 'big sg-play-listen';
    listenButton.textContent = '🔊 ' + listen;
    listenButton.addEventListener('click', () => {
      speak(hint);
      picoMood('happy');
    });
    stage.append(sentence, listenButton);

    const activities = [
      ['balloons', '🎈', t('g_bal'), t('g_bal_d'), () => balloons()],
      ['memory', '🃏', t('g_mem'), t('g_mem_d'), () => memory()],
      ['feed', '🦖', t('g_feed'), t('g_feed_d'), () => feedGame()],
    ];
    if (S.cls >= 1 && S.cls <= 5 && typeof sgMaterialsLab === 'function') {
      activities.push(['lab', '🧪', labName, labHint, () => sgMaterialsLab()]);
    }
    const [games, discover, previous, following] = shelves[LC] || shelves.en;
    const sections = app.querySelector('.sg-play-shelves');
    addShelf(sections, games, activities, previous, following);
    addShelf(sections, discover, [
      ['school', '🎒',
        ({it:'Programma scolastico',ro:'Programa școlară',en:'School curriculum',es:'Programa escolar',
          fr:'Programme scolaire',de:'Schulprogramm',nb:'Skoleprogram',pl:'Program szkolny'}[LC]), '', () => sgSchoolOpen()],
      ['stories', '📖', t('st_title'), '', () => storiesScr()],
      ['islands', '🗺️', t('is_t'), '', () => islScr()],
    ], previous, following);
  }

  function addShelf(parent, title, activities, previous, following) {
    const section = document.createElement('section');
    section.className = 'sg-play-shelf';
    const header = document.createElement('header');
    const heading = document.createElement('h2');
    heading.textContent = title;
    const grid = document.createElement('div');
    grid.className = 'sg-play-choices';
    const arrows = [-1, 1].map((direction, index) => {
      const arrow = document.createElement('button');
      arrow.type = 'button';
      arrow.textContent = direction < 0 ? '‹' : '›';
      arrow.setAttribute('aria-label', index ? following : previous);
      arrow.addEventListener('click', () => {
        const width = grid.firstElementChild?.getBoundingClientRect().width || grid.clientWidth;
        const motion = S.anim3d !== false && !matchMedia('(prefers-reduced-motion: reduce)').matches;
        grid.scrollTo({left: grid.scrollLeft + direction * (width + 12), behavior: motion ? 'smooth' : 'auto'});
      });
      return arrow;
    });
    header.append(heading, ...arrows);
    section.append(header, grid);
    parent.append(section);
    for (const [id, icon, label, description, launch] of activities) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'sg-play-card';
      card.dataset.activity = id;
      art(card, icon, id);
      const name = document.createElement('strong');
      name.textContent = label;
      card.append(name);
      if (description) {
        const summary = document.createElement('small');
        summary.textContent = description;
        card.append(summary);
      }
      card.addEventListener('click', () => { stopSpeak(); launch(); });
      grid.append(card);
    }
    const update = () => {
      arrows[0].disabled = grid.scrollLeft < 2;
      arrows[1].disabled = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 2;
    };
    grid.addEventListener('scroll', update, {passive: true});
    update();
  }

  function addPlayEntry() {
    const entry = app.querySelector('.sg-school-entry');
    if (!entry || app.querySelector('.sg-play-entry')) return;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'sg-play-entry';
    card.innerHTML = picoSVG(67, '', 'jump');
    card.querySelector('.pico')?.removeAttribute('onclick');
    const name = document.createElement('strong');
    name.textContent = words()[0];
    const arrow = document.createElement('span');
    arrow.textContent = '▶';
    arrow.setAttribute('aria-hidden', 'true');
    card.append(name, arrow);
    card.addEventListener('click', openPlay);
    entry.before(card);
    if (S.anim3d === false) card.classList.add('sg-play-still');
  }
  const previousHome = home;
  home = function (...args) {
    previousHome.apply(this, args);
    addPlayEntry();
  };
  if (screen === 'home') addPlayEntry();
})();

/* Pico: replica „atinge-mă, mă gâdil” înlocuită (nepotrivită). */
(() => {
  const fix = {
    it: "Lo sai? Ogni errore ti rende più bravo! 🧠", ro: "Știai? Fiecare greșeală te face mai isteț! 🧠",
    en: "Did you know? Every mistake makes you smarter! 🧠", es: "¿Sabías? ¡Cada error te hace más listo! 🧠",
    fr: "Tu savais ? Chaque erreur te rend plus malin ! 🧠", de: "Wusstest du? Jeder Fehler macht dich schlauer! 🧠",
    nb: "Visste du? Hver feil gjør deg smartere! 🧠", pl: "Wiesz co? Każdy błąd czyni cię mądrzejszym! 🧠",
  };
  const bad = /solletic|gâdil|tickle|cosquill|chatouill|kitzel|kiler|łaskocz/i;
  try {
    for (const l of Object.keys(fix)) {
      const ui = typeof LP !== "undefined" && LP[l] && LP[l].ui;
      if (ui && Array.isArray(ui.pico_hi)) ui.pico_hi = ui.pico_hi.map((x) => (bad.test(x) ? fix[l] : x));
    }
  } catch (e) {}
})();

/* Filtru de cuvinte nepotrivite, actualizat automat din cenzura.json (depozitul public).
   - lista scrisă de noi (toate limbile) + lista automată (_auto, doar limba copilului) pentru chat și porecle
   - nu atinge întrebările (acolo rămâne doar lista scrisă de noi)
   - prinde și scrieri ca „c4zz0”, „fuuuck” */
(() => {
  const CZ_URL = "https://raw.githubusercontent.com/dancicipri1983-lab/scuolagioco-intrebari/main/cenzura.json";
  const CZ_KEY = "sg_cz_v1";
  const LEET = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s", "!": "i" };
  const norm = (s) => String(s || "").toLowerCase().replace(/ß/g, "ss").replace(/ł/g, "l").replace(/ø/g, "o").replace(/æ/g, "ae")
    .normalize("NFD").replace(/[̀-ͯ]/g, "");
  const deleet = (s) => s.replace(/[013457@$!]/g, (c) => LEET[c] || c);
  const squeeze2 = (s) => s.replace(/(.)\1{2,}/g, "$1$1");
  const squeeze1 = (s) => s.replace(/(.)\1+/g, "$1");
  const CZX = { core: { ex: new Set(), st: [] }, auto: {}, ok: [], v: 0 };
  function load(j) {
    try {
      if (!j || typeof j !== "object") return;
      const core = { ex: new Set(), st: [] }, auto = {};
      const permis = j._permis || {};
      for (const l of ["it", "ro", "en", "es", "fr", "de", "nb", "pl"]) {
        const pm = new Set((permis[l] || []).map(norm));
        for (const w0 of j[l] || []) { const w = norm(w0); if (!w || pm.has(w)) continue; w.endsWith("*") ? core.st.push(w.slice(0, -1)) : core.ex.add(w); }
        const a = { ex: new Set(), ph: [] };
        for (const w0 of (j._auto || {})[l] || []) { const w = norm(w0); if (!w || pm.has(w)) continue; w.includes(" ") ? a.ph.push(w) : a.ex.add(w); }
        auto[l] = a;
      }
      CZX.core = core; CZX.auto = auto; CZX.ok = (j._ok || []).map(norm); CZX.v = j._v || 0;
    } catch (e) { }
  }
  try { const c = JSON.parse(localStorage.getItem(CZ_KEY) || "null"); if (c && c.j) load(c.j); } catch (e) { }
  function refresh() {
    let c = null; try { c = JSON.parse(localStorage.getItem(CZ_KEY) || "null"); } catch (e) { }
    if (c && Date.now() - (c.t || 0) < 12 * 3600e3) return;
    fetch(CZ_URL + "?t=" + Math.floor(Date.now() / 36e5), { cache: "no-store" }).then((r) => r.ok ? r.json() : null).then((j) => {
      if (!j || typeof j !== "object" || !Array.isArray(j.ro)) return;
      load(j); try { localStorage.setItem(CZ_KEY, JSON.stringify({ t: Date.now(), j })); } catch (e) { }
    }).catch(() => { });
  }
  setTimeout(refresh, 4000);
  const myLang = () => { try { return (S && S.lang) || LC || "it"; } catch (e) { return "it"; } };
  function badTok(t, a) {
    for (const v of new Set([t, deleet(t), squeeze2(deleet(t)), squeeze1(deleet(t))])) {
      if (v.length < 2) continue;
      if (CZX.core.ex.has(v) || CZX.core.st.some((s) => v.startsWith(s))) return true;
      if (a && a.ex.has(v)) return true;
    }
    return false;
  }
  function star(text) {
    const s = String(text || ""); const a = CZX.auto[myLang()];
    const parts = s.split(/([\p{L}\p{N}@$!]+)/u);
    const toks = []; for (let i = 1; i < parts.length; i += 2) toks.push(i);
    let hit = false;
    for (const i of toks) { const n = norm(parts[i]); if (badTok(n, a)) { parts[i] = "*".repeat(parts[i].length); hit = true; } }
    if (a && a.ph.length) {
      for (let k = 0; k + 1 < toks.length; k++) {
        const pair = norm(parts[toks[k]]) + " " + norm(parts[toks[k + 1]]);
        if (a.ph.includes(pair)) { parts[toks[k]] = "*".repeat(parts[toks[k]].length); parts[toks[k + 1]] = "*".repeat(parts[toks[k + 1]].length); hit = true; }
      }
    }
    return hit ? parts.join("") : s;
  }
  window.sgCzStar = star;
  window.sgCzHas = (t) => star(t) !== String(t || "");
  try {
    if (typeof _mdClean === "function" && typeof BADW2 !== "undefined") {
      /* 12.6: „love/amore/iubit” erau filtrate prea strict (ex. „îmi iubesc câinele”) */
      const B3 = new RegExp(BADW2.source.replace("|amore|iubit\\w*|love|", "|"), "giu");
      chatClean = function (x) { return star(_mdClean(x).replace(B3, (m) => "*".repeat(m.length))); };
    } else if (typeof chatClean === "function") { const _c = chatClean; chatClean = function (x) { return star(_c(x)); }; }
  } catch (e) { }
  try { if (typeof mdBad === "function") { const _b = mdBad; mdBad = function (s) { return _b(s) || window.sgCzHas(s); }; } } catch (e) { }
})();
/* atribuire CC BY 4.0 pentru lista LDNOOBW (Zona părinților) */
(() => { try { const _p = parents; parents = function (m) { _p(m); try { const cards = document.querySelectorAll(".card"); const last = cards[cards.length - 1];
  if (last && !document.getElementById("czcred")) last.insertAdjacentHTML("beforeend", '<div id="czcred" class="note" style="margin-top:8px;font-size:12px;opacity:.75">🧹 Filtru: LDNOOBW (Shutterstock, CC BY 4.0) · censor-text/profanity-list (public domain)</div>');
} catch (e) { } }; } catch (e) { } })();

/* Claude 2026-12-05 – raport Cipri: în poveștile interactive, provocarea „limbă” trebuie să fie în limba poveștii
   (înainte, la română putea apărea o întrebare de italiană). it → italiană, ro → română, altele → logică (fără text străin). */
(function () { try {
  if (typeof langSid !== "function") return;
  langSid = function () {
    if (LC === "it") return "ita";
    if (LC === "ro") return (typeof SM !== "undefined" && SM.rom) ? "rom" : "ita";
    if (typeof SM !== "undefined" && SM.lmx && typeof SUBJ !== "undefined" && SUBJ.some(function (s) { return s.id === "lmx"; })) return "lmx";
    return (typeof SM !== "undefined" && SM.log) ? "log" : "mat";
  };
} catch (e) { } })();


/* Claude 2026-12-05 – memoria telefonului (localStorage, ~5 milioane de caractere) se umpluse cu pachetul în toate cele 8 limbi:
   „Verifica non riuscita” la actualizarea interfeței și risc ca progresul să nu se mai salveze.
   Acum: în memorie rămân doar limba copilului + italiană + engleză; explicațiile „De ce?” vin separat, doar pentru limba copilului (xq/<limbă>.json). */
(function () { try {
  if (typeof packClean !== "function") return;
  var XU = "https://raw.githubusercontent.com/dancicipri1983-lab/scuolagioco-intrebari/main/xq/";
  function keep() { var k = [S.lang || LC, LC, "it", "en"]; return k; }
  function slim(o) {
    ["b", "bx", "wq", "xq"].forEach(function (f) {
      if (o && o[f] && typeof o[f] === "object") for (var l in o[f]) if (keep().indexOf(l) < 0) delete o[f][l];
    });
    return o;
  }
  function xqStored(l) { try { var d = JSON.parse(localStorage.getItem("sg_xq_" + l) || "null"); return d && d.lang === l && d.xq ? d : null; } catch (e) { return null; } }
  var XQ = { l: "", m: null };
  function xqMem() { var l = S.lang || LC; if (XQ.l !== l) { var d = xqStored(l); XQ = { l: l, m: d ? d.xq : null }; } return XQ.m; }
  if (typeof xLookup === "function" && typeof xKey === "function") {
    var _xl = xLookup;
    xLookup = function (q) { try { var m = xqMem(); var v = m && m[xKey(q)]; if (v) return v; } catch (e) { } return _xl(q); };
  }
  var _pc = packClean;
  packClean = function (j) { var o = _pc(j); if (!o) return o; try { slim(o); delete o.xq; } catch (e) { } return o; };
  function xqFetch(force) {
    var l = S.lang || LC, have = xqStored(l), at = +localStorage.getItem("sg_xq_at_" + l) || 0;
    if (!force && have && Date.now() - at < 3 * 864e5) return;
    try { localStorage.setItem("sg_xq_at_" + l, String(Date.now())); } catch (e) { }
    httpGet(XU + l + ".json").then(function (x) {
      var d = JSON.parse(x); if (!d || d.lang !== l || typeof d.xq !== "object") return;
      var m = {}, n = 0; for (var k in d.xq) { if (n++ > 20000) break; var v = String(d.xq[k] || "").replace(/[<>`]/g, "").slice(0, 600); if (v && k.length < 400) m[k] = v; }
      var rec = { v: +d.v || 1, lang: l, xq: m };
      try { localStorage.setItem("sg_xq_" + l, JSON.stringify(rec)); } catch (e) { }
      XQ = { l: l, m: m };
    }).catch(function () { });
  }
  /* eliberează imediat memoria: pachetul deja salvat se rescrie fără celelalte limbi */
  try {
    if (typeof PACK !== "undefined" && PACK && PACK.b && Object.keys(PACK.b).length > keep().length) {
      slim(PACK);
      var old = PACK.xq; delete PACK.xq;
      var s2 = JSON.stringify(PACK); localStorage.setItem("sg_pack", s2);
      if (old) PACK.xq = old; /* explicațiile vechi rămân în memoria de lucru până vin cele noi */
    }
  } catch (e) { }
  /* la schimbarea limbii: descarcă din nou pachetul (pentru limba nouă) și explicațiile ei */
  if (typeof applyLang === "function") {
    var _al = applyLang;
    applyLang = function () { var r = _al.apply(this, arguments); try { var l = S.lang || LC; if (!PACK || !PACK.b || !PACK.b[l]) { if (typeof packCheck === "function") packCheck(true); } xqFetch(true); } catch (e) { } return r; };
  }
  setTimeout(function () { xqFetch(false); }, 6000);
} catch (e) { } })();


/* Claude 2026-12-05 – sunete potrivite vârstei (cerința lui Cipri, 02.12).
   Automat după clasă: mici (grădiniță–clasa a 2-a) = blânde, fără bâzâit la greșeală, mai încete;
   mijlocii (3–6) = ca până acum; mari (7–13) = discrete, scurte, muzică foarte încet.
   Părintele poate alege și manual în Zona părinților. */
(function () { try {
  if (typeof tone !== "function") return;
  var L = {
    ro: ["Sunete", "Automat (după vârstă)", "Blânde", "Normale", "Discrete"],
    it: ["Suoni", "Automatico (in base all’età)", "Delicati", "Normali", "Discreti"],
    en: ["Sounds", "Automatic (by age)", "Gentle", "Normal", "Discreet"],
    es: ["Sonidos", "Automático (según la edad)", "Suaves", "Normales", "Discretos"],
    fr: ["Sons", "Automatique (selon l’âge)", "Doux", "Normaux", "Discrets"],
    de: ["Töne", "Automatisch (nach Alter)", "Sanft", "Normal", "Dezent"],
    nb: ["Lyder", "Automatisk (etter alder)", "Myke", "Vanlige", "Diskré"],
    pl: ["Dźwięki", "Automatycznie (wg wieku)", "Łagodne", "Normalne", "Dyskretne"]
  };
  function w(i) { return (L[LC] || L.en)[i]; }
  /* profil: g = volum, d = durată, soft = fără undă „square” (bâzâit), m = volum muzică, p = înălțime */
  var P = {
    soft: { g: 0.12, d: 1.15, soft: true, m: 0.026, p: 0.94 },
    normal: { g: 0.18, d: 1, soft: false, m: 0.035, p: 1 },
    discreet: { g: 0.09, d: 0.7, soft: true, m: 0.015, p: 1 }
  };
  function prof() {
    var s = S.sndProf || "auto";
    if (P[s]) return P[s];
    var c = typeof S.cls === "number" ? S.cls : 3;
    return c <= 2 ? P.soft : c >= 7 ? P.discreet : P.normal;
  }
  window.sgSndProf = prof;
  tone = function (seq, type) {
    if (!S.sound) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      var p = prof(), tt = AC.currentTime, ty = type || "triangle";
      var harsh = ty === "square";
      if (p.soft && harsh) ty = "sine";
      for (var i = 0; i < seq.length; i++) {
        var f = seq[i][0] * p.p, d = seq[i][1] * p.d;
        /* la cei mici, sunetul de greșeală (tonuri joase) devine un „bum” moale, nu un bâzâit */
        if (p === P.soft && f < 320) { f = f * 1.3; }
        var o = AC.createOscillator(), g = AC.createGain();
        o.type = ty; o.frequency.value = f;
        var gain = p.g * (harsh && !p.soft ? 0.7 : 1);
        g.gain.setValueAtTime(0.0001, tt);
        g.gain.exponentialRampToValueAtTime(gain, tt + 0.012);
        g.gain.exponentialRampToValueAtTime(0.001, tt + d);
        o.connect(g); g.connect(AC.destination); o.start(tt); o.stop(tt + d + 0.02);
        tt += d * 0.8;
      }
    } catch (e) { }
  };
  if (typeof musicStart === "function" && typeof MUS !== "undefined" && typeof MEL !== "undefined") {
    musicStart = function () {
      if (MUS.on || S.music === false) return;
      try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); } catch (e) { return; }
      MUS.on = true; MUS.step = 0;
      MUS.timer = setInterval(function () {
        if (document.hidden || S.music === false) return;
        var n = MEL[MUS.step % MEL.length]; MUS.step++; if (n < 0) return;
        try {
          var p = prof(), tt = AC.currentTime, f = 523.25 * Math.pow(2, n / 12) * p.p;
          var o = AC.createOscillator(), g = AC.createGain(); o.type = "sine"; o.frequency.value = f;
          g.gain.setValueAtTime(p.m, tt); g.gain.exponentialRampToValueAtTime(0.001, tt + 0.32);
          o.connect(g); g.connect(AC.destination); o.start(tt); o.stop(tt + 0.34);
          if (MUS.step % 2 === 1) {
            var o2 = AC.createOscillator(), g2 = AC.createGain(); o2.type = "triangle"; o2.frequency.value = f / 4;
            g2.gain.setValueAtTime(p.m * 0.85, tt); g2.gain.exponentialRampToValueAtTime(0.001, tt + 0.4);
            o2.connect(g2); g2.connect(AC.destination); o2.start(tt); o2.stop(tt + 0.42);
          }
        } catch (e) { }
      }, 280);
    };
  }
  window.sgSnd = function (v) { S.sndProf = v; save(); try { tone([[660, 0.12], [880, 0.12], [1175, 0.2]]); } catch (e) { } parents(); };
  if (typeof parents === "function") {
    var _par = parents;
    parents = function (m) {
      _par(m);
      try {
        var cards = document.querySelectorAll(".card"); var last = cards[cards.length - 1]; if (!last) return;
        var cur = S.sndProf || "auto";
        var opts = [["auto", 1], ["soft", 2], ["normal", 3], ["discreet", 4]];
        last.insertAdjacentHTML("afterend", '<div class="card mt"><h2 style="margin:0 0 6px">🔉 ' + w(0) + '</h2><div class="chips">' +
          opts.map(function (o) { return '<button class="chip ' + (cur === o[0] ? "on" : "") + '" onclick="sgSnd(\'' + o[0] + '\')">' + w(o[1]) + '</button>'; }).join("") + "</div></div>");
      } catch (e) { }
    };
  }
} catch (e) { } })();

/* Claude 2026-12-05 – grădiniță: întrebările de „clasa 0” din pachet (răspunsuri doar emoji, citite cu voce; vezi GRADINITA.md)
   se amestecă cu jocurile generate de aplicație la Științe, pentru mai multă varietate. */
(function () { try {
  if (typeof SM === "undefined" || !SM.sci || typeof getBank !== "function" || typeof fromBank !== "function") return;
  var g0 = SM.sci.g;
  SM.sci.g = function (c, l) {
    if (c === 0 && Math.random() < 0.5) {
      try {
        var rows = getBank("sci", LC).filter(function (r) { return r.g === 0; });
        if (rows.length >= 5) { var q = fromBank(rows, 0, l); if (q) { q.say = q.say || q.q; return q; } }
      } catch (e) { }
    }
    return g0.apply(this, arguments);
  };
} catch (e) { } })();

/* Rapoarte + întrebări pentru Pico: pe serverul propriu (nu pe canalul public ntfy), cu date personale șterse înainte de trimitere */
(function(){
 const OLD='https://ntfy.sh/sgr-7f3a91c2e5b84d06',NEW='https://scuolagioco-turn.scuolagioco.workers.dev/r';
 const scrub=function(s){return String(s)
  .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g,'[email]')
  .replace(/(https?:\/\/|www\.)\S+/gi,'[link]')
  .replace(/(\+|00)?\d[\d\s.\/-]{6,}\d/g,function(m){return m.replace(/\D/g,'').length>=9?'[nr]':m})
  .replace(/\b(via|viale|v\.le|piazza|p\.za|corso|vicolo|largo|strada|str\.|stradela|bulevardul|bd\.|calea|aleea|street|st\.|road|rd\.|avenue|ave\.|rue|calle|avenida|ulica|ul\.|straße|strasse)\s+[^\d,;\n]{2,40}\s*\d+[a-z]?\b/gi,'[adresa]')};
 const deep=function(o){if(typeof o==='string')return scrub(o);if(Array.isArray(o))return o.map(deep);if(o&&typeof o==='object'){const r={};for(const k in o)r[k]=deep(o[k]);return r}return o};
 const _hp=httpPost;
 httpPost=function(url,headers,body){
  if(String(url).indexOf(OLD)===0){let b=body;try{b=JSON.stringify(deep(JSON.parse(body)))}catch(e){b=scrub(body)}
   return _hp(NEW,Object.assign({},headers||{},{'X-SG-App':'scuolagioco','Content-Type':'application/json'}),b)}
  return _hp(url,headers,body)};
 window.__sgScrub=scrub;
})();

/* Pauză la citirea explicației: cât timp copilul ține degetul pe explicație, avansul automat și bara stau pe loc;
   la ridicarea degetului continuă exact de unde au rămas. */
(function(){
 const H={ro:'✋ Ține degetul pe explicație ca s-o citești în liniște',it:'✋ Tieni il dito sulla spiegazione per leggerla con calma',en:'✋ Hold your finger on the explanation to read it calmly',es:'✋ Mantén el dedo sobre la explicación para leerla con calma',fr:'✋ Garde le doigt sur l’explication pour la lire tranquillement',de:'✋ Halte den Finger auf die Erklärung, um sie in Ruhe zu lesen',nb:'✋ Hold fingeren på forklaringen for å lese den i ro',pl:'✋ Przytrzymaj palec na wyjaśnieniu, żeby spokojnie je przeczytać'};
 const P={ro:'⏸ Pauză',it:'⏸ In pausa',en:'⏸ Paused',es:'⏸ En pausa',fr:'⏸ En pause',de:'⏸ Pause',nb:'⏸ Pause',pl:'⏸ Pauza'};
 const tx=o=>o[LC]||o.en;
 try{const st=document.createElement('style');st.textContent='.xbox.xpaused{outline:3px dashed #ffb703;outline-offset:2px}.xhint{font-size:13px;opacity:.75;margin:6px 2px 0;text-align:center}.xpz{display:none;font-weight:700;color:#e85d04;text-align:center;margin-top:4px}.xbox.xpaused~.xpz{display:block}';document.head.appendChild(st)}catch(e){}
 const _ans=answer;
 answer=function(i){const was=sess&&sess.done;_ans.apply(this,arguments);
  try{if(was||!sess||!sess.hold||!sess.holdT)return;const fb=document.getElementById('fb');const box=fb&&fb.querySelector('.xbox');const bar=fb&&fb.querySelector('.xgo i');if(!box||!bar)return;
   const me=sess;const ms=parseFloat(bar.style.animationDuration)||8000;
   clearTimeout(me.holdT);let rem=ms,t0=Date.now(),paused=false,done=false;
   const fire=()=>{if(done||sess!==me||!me.hold)return;done=true;cleanup();xGo()};
   const run=()=>{clearTimeout(me.holdT);t0=Date.now();me.holdT=setTimeout(fire,Math.max(0,rem))};
   const pause=()=>{if(paused||done||sess!==me||!me.hold)return;paused=true;clearTimeout(me.holdT);rem-=Date.now()-t0;bar.style.animationPlayState='paused';box.classList.add('xpaused')};
   const resume=()=>{if(!paused||done)return;paused=false;bar.style.animationPlayState='running';box.classList.remove('xpaused');if(sess===me&&me.hold)run()};
   const vis=()=>{if(document.hidden)pause();else resume()};
   function cleanup(){document.removeEventListener('visibilitychange',vis);['pointerup','pointercancel'].forEach(e=>window.removeEventListener(e,resume))}
   box.style.touchAction='pan-y';box.style.userSelect='none';
   box.addEventListener('pointerdown',e=>{pause();try{box.setPointerCapture(e.pointerId)}catch(x){}});
   ['pointerup','pointercancel','lostpointercapture','pointerleave'].forEach(e=>box.addEventListener(e,resume));
   ['pointerup','pointercancel'].forEach(e=>window.addEventListener(e,resume));
   box.addEventListener('contextmenu',e=>e.preventDefault());
   document.addEventListener('visibilitychange',vis);
   box.insertAdjacentHTML('afterend',`<div class="xpz">${tx(P)}</div><div class="xhint">${tx(H)}</div>`);
   run();
  }catch(e){}};
})();

/* /* Claude 2026-12-05 – revizuire pedagogică grădiniță (matematică): fără calcule abstracte cu „+”.
   Numărare, comparații (mai multe / mai puține / tot atâtea), adunare doar ca „grupuri puse împreună” cu imagini,
   numărarea formelor dintr-un amestec, recunoașterea cifrelor. Totul se poate face doar privind imaginile. */
(function () { try {
  if (typeof gKidMath !== "function") return;
  var K = {
    ro: { less: "Unde sunt mai puține?", same: "Unde sunt tot atâtea?", total: "Câte sunt în total?", only: "Numără doar {x}" },
    it: { less: "Dove ce ne sono di meno?", same: "Dove ce ne sono altrettanti?", total: "Quanti sono in tutto?", only: "Conta solo {x}" },
    en: { less: "Where are there fewer?", same: "Where are there just as many?", total: "How many are there altogether?", only: "Count only {x}" },
    es: { less: "¿Dónde hay menos?", same: "¿Dónde hay los mismos?", total: "¿Cuántos hay en total?", only: "Cuenta solo {x}" },
    fr: { less: "Où y en a-t-il le moins ?", same: "Où y en a-t-il autant ?", total: "Combien y en a-t-il en tout ?", only: "Compte seulement {x}" },
    de: { less: "Wo sind es weniger?", same: "Wo sind es gleich viele?", total: "Wie viele sind es zusammen?", only: "Zähle nur {x}" },
    nb: { less: "Hvor er det færrest?", same: "Hvor er det like mange?", total: "Hvor mange er det til sammen?", only: "Tell bare {x}" },
    pl: { less: "Gdzie jest mniej?", same: "Gdzie jest tyle samo?", total: "Ile jest razem?", only: "Policz tylko {x}" }
  };
  var k = function (n) { return (K[LC] || K.en)[n]; };
  var grp = function (e, n) { var s = ""; for (var i = 0; i < n; i++) s += e + (i % 5 === 4 && i < n - 1 ? " " : ""); return s; };
  var old = gKidMath;
  gKidMath = function (l) {
    l = l || 0;
    var tp = pick(["count", "count", "count", "more", "less", "same", "total", "only", "digit"]);
    try {
      if (tp === "less") { var e = pick(EMO); var ns = shuffle([1, 2, 3, 4, 5, 6].slice(0, [4, 5, 6][l])).slice(0, 3); var mn = Math.min.apply(null, ns);
        return Q(k("less"), grp(e, mn), ns.filter(function (x) { return x !== mn; }).map(function (x) { return grp(e, x); }), { say: k("less") }); }
      if (tp === "same") { var ee = shuffle(EMO.slice()); var a = ee[0], b = ee[1]; var n = R(1, [4, 5, 6][l]);
        var others = shuffle([1, 2, 3, 4, 5, 6].filter(function (x) { return x !== n; })).slice(0, 3);
        return Q(k("same"), grp(b, n), others.map(function (x) { return grp(b, x); }), { vis: grp(a, n), visc: "emo", say: k("same") }); }
      if (tp === "total") { var e2 = pick(EMO); var x = R(1, 3), y = R(1, [2, 3, 4][l]);
        return Q(k("total"), x + y, nw(x + y, { min: 1 }), { vis: grp(e2, x) + "    " + grp(e2, y), visc: "emo", say: k("total") }); }
      if (tp === "only") { var sh = shuffle(VSHAPE.slice()); var tg = sh[0][0]; var cnt = R(1, [3, 4, 5][l]); var arr = [];
        for (var i = 0; i < cnt; i++) arr.push(tg);
        var extra = R(2, [3, 4, 5][l]); for (var j = 0; j < extra; j++) arr.push(sh[1 + (j % Math.min(3, sh.length - 1))][0]);
        var q = k("only").replace("{x}", tg);
        return Q(q, cnt, nw(cnt, { min: 1 }), { vis: shuffle(arr).join(""), visc: "emo", say: q.replace(tg, "") + " " + (typeof vw === "function" ? vw(sh[0], LC) : "") }); }
      if (tp === "more" || tp === "count" || tp === "digit") {
        var r = old(l); var guard = 0;
        while (r && /\+/.test(String(r.vis || "")) && guard++ < 6) r = old(l); /* fără „+” */
        return r;
      }
    } catch (err) { }
    return old(l);
  };
} catch (e) { } })();

/* Claude 2026-12-05 – „Verifica”: test scurt cu exerciții de mai multe feluri (alegere, adevărat/fals, unește perechile,
   pune în ordine, completează), scor la final și revederea greșelilor cu explicație. Modul original: folosește generatoarele
   și întrebările existente ale clasei și ale țării alese (programa), funcționează offline. */
(function(){try{
 if(typeof SM==='undefined'||typeof show!=='function')return;
 const TX={
  ro:{t:'Verificare',sub:'Un test cu 10 exerciții de mai multe feluri',pick:'Alege materia',mix:'Toate materiile',tf:'Adevărat sau fals?',yes:'Adevărat',no:'Fals',match:'Unește fiecare întrebare cu răspunsul ei',ord:'Pune în ordine, de la cel mai mic la cel mai mare',fill:'Completează',chk:'Verifică',nx:'Mai departe',res:'Rezultat',rev:'De revăzut',again:'Încă un test',ok:'Răspuns corect',last:'Ultimele teste',reset:'Ia-o de la capăt',of:'din'},
  it:{t:'Verifica',sub:'Una prova con 10 esercizi di tipi diversi',pick:'Scegli la materia',mix:'Tutte le materie',tf:'Vero o falso?',yes:'Vero',no:'Falso',match:'Collega ogni domanda alla sua risposta',ord:'Metti in ordine, dal più piccolo al più grande',fill:'Completa',chk:'Controlla',nx:'Avanti',res:'Risultato',rev:'Da ripassare',again:'Un’altra verifica',ok:'Risposta giusta',last:'Ultime verifiche',reset:'Ricomincia',of:'su'},
  en:{t:'Quiz test',sub:'A test with 10 exercises of different kinds',pick:'Choose the subject',mix:'All subjects',tf:'True or false?',yes:'True',no:'False',match:'Match each question with its answer',ord:'Put in order, from smallest to largest',fill:'Fill in the gap',chk:'Check',nx:'Next',res:'Result',rev:'To review',again:'Another test',ok:'Correct answer',last:'Recent tests',reset:'Start over',of:'of'},
  es:{t:'Examen',sub:'Una prueba con 10 ejercicios de distintos tipos',pick:'Elige la asignatura',mix:'Todas las asignaturas',tf:'¿Verdadero o falso?',yes:'Verdadero',no:'Falso',match:'Une cada pregunta con su respuesta',ord:'Ordena, de menor a mayor',fill:'Completa',chk:'Comprobar',nx:'Siguiente',res:'Resultado',rev:'Para repasar',again:'Otra prueba',ok:'Respuesta correcta',last:'Últimas pruebas',reset:'Empezar de nuevo',of:'de'},
  fr:{t:'Contrôle',sub:'Un test de 10 exercices de types différents',pick:'Choisis la matière',mix:'Toutes les matières',tf:'Vrai ou faux ?',yes:'Vrai',no:'Faux',match:'Relie chaque question à sa réponse',ord:'Range dans l’ordre, du plus petit au plus grand',fill:'Complète',chk:'Vérifier',nx:'Suivant',res:'Résultat',rev:'À revoir',again:'Un autre contrôle',ok:'Bonne réponse',last:'Derniers contrôles',reset:'Recommencer',of:'sur'},
  de:{t:'Test',sub:'Ein Test mit 10 Aufgaben verschiedener Art',pick:'Wähle das Fach',mix:'Alle Fächer',tf:'Richtig oder falsch?',yes:'Richtig',no:'Falsch',match:'Verbinde jede Frage mit ihrer Antwort',ord:'Ordne vom kleinsten zum größten',fill:'Ergänze',chk:'Prüfen',nx:'Weiter',res:'Ergebnis',rev:'Zum Wiederholen',again:'Noch ein Test',ok:'Richtige Antwort',last:'Letzte Tests',reset:'Neu anfangen',of:'von'},
  nb:{t:'Prøve',sub:'En prøve med 10 oppgaver av ulike slag',pick:'Velg fag',mix:'Alle fag',tf:'Sant eller usant?',yes:'Sant',no:'Usant',match:'Koble hvert spørsmål til svaret',ord:'Sett i rekkefølge, fra minst til størst',fill:'Fyll inn',chk:'Sjekk',nx:'Neste',res:'Resultat',rev:'Å øve mer på',again:'En prøve til',ok:'Riktig svar',last:'Siste prøver',reset:'Begynn på nytt',of:'av'},
  pl:{t:'Sprawdzian',sub:'Test z 10 zadaniami różnego rodzaju',pick:'Wybierz przedmiot',mix:'Wszystkie przedmioty',tf:'Prawda czy fałsz?',yes:'Prawda',no:'Fałsz',match:'Połącz każde pytanie z odpowiedzią',ord:'Ułóż po kolei, od najmniejszego do największego',fill:'Uzupełnij',chk:'Sprawdź',nx:'Dalej',res:'Wynik',rev:'Do powtórki',again:'Jeszcze jeden test',ok:'Poprawna odpowiedź',last:'Ostatnie testy',reset:'Od nowa',of:'z'}};
 const vt=k=>(TX[LC]||TX.en)[k];
 const subjName=id=>{try{return t('sub_'+id)}catch(e){return id}};
 const okSubj=()=>SUBJ.filter(s=>SM[s.id]&&typeof SM[s.id].g==='function'&&!['rel','relo','relc'].includes(s.id));
 let V=null;
 function gen(sid){for(let k=0;k<12;k++){try{const q=SM[sid].g(S.cls,1+(k%2));if(q&&q.q&&q.opts&&q.opts.length>=2&&q.opts.includes(q.a)){q.sid=q.sid||sid;const key=q.q+'|'+q.a;if(!V.used.has(key)){V.used.add(key);return q}}}catch(e){}}return null}
  const short=q=>String(q.a).length<=28&&String(q.q).length>=12&&String(q.q).length<=90&&!String(q.vis||'').trim();
 function numRange(){const c=S.cls|0;return c<=0?10:c===1?20:c===2?100:c===3?1000:c===4?10000:100000}
 function mkOrder(){const m=numRange();const s=new Set();while(s.size<4)s.add(R(0,m));const a=[...s];return{type:'ord',items:shuffle(a.map(String)),sol:a.sort((x,y)=>x-y).map(String)}}
 function mkFill(){const c=S.cls|0;let a,b,op;if(c>=3&&Math.random()<.5){a=R(2,9);b=R(2,9);op='×'}else{const m=Math.min(numRange(),c<=1?20:100);a=R(1,Math.floor(m/2));b=R(1,Math.floor(m/2));op='+'}
  const r=op==='×'?a*b:a+b;const ans=b;const w=nw(ans,{min:1});return{type:'fill',txt:`${a} ${op} ▢ = ${r}`,a:String(ans),opts:shuffle([String(ans)].concat(w.slice(0,3).map(String)))}}
 function mkTF(sid){const q=gen(sid);if(!q)return null;const wr=q.opts.filter(o=>o!==q.a);const truth=Math.random()<.5||!wr.length;const shown=truth?q.a:pick(wr);return{type:'tf',q,shown,truth}}
 function mkMatch(sid){const qs=[];for(let k=0;k<30&&qs.length<3;k++){const q=gen(sid);if(q&&short(q)&&!qs.some(x=>x.a===q.a||x.q===q.q))qs.push(q)}if(qs.length<3)return null;return{type:'match',qs,right:shuffle(qs.map(q=>q.a)),sel:null,pairs:{}}}
 function build(sid){V={sid,used:new Set(),i:0,items:[],score:0,res:[]};const pickS=()=>sid==='mix'?pick(okSubj()).id:sid;const mat=sid==='mat'||sid==='mix';
  const plan=['mc','tf','mc','match','mc',mat?'fill':'tf','mc',mat&&S.cls>=1?'ord':'mc','tf','mc'];
  for(const p of plan){const s=p==='fill'||p==='ord'?'mat':pickS();let it=null;
   if(p==='mc'){const q=gen(s);if(q)it={type:'mc',q}}else if(p==='tf')it=mkTF(s);else if(p==='match')it=mkMatch(s);else if(p==='fill')it=mkFill();else if(p==='ord')it=mkOrder();
   if(!it){const q=gen(s);if(q)it={type:'mc',q}}if(it)V.items.push(it)}}
 const head=()=>backBar('🧪 '+vt('t'),'vfHome()')+`<div class="note" style="text-align:center;margin:4px 0 8px">${V.i+1} / ${V.items.length}</div>`;
 const vis=q=>q.vis&&!String(q.vis).startsWith('<')?`<div class="vis" style="font-size:30px;text-align:center;margin:6px 0">${esc(q.vis)}</div>`:'';
 const btn=(lbl,on,cls)=>`<button class="big ${cls||''}" style="width:100%;margin:5px 0" onclick="${on}">${esc(lbl)}</button>`;
 function render(){const it=V.items[V.i];if(!it){done();return}let h=head()+'<div class="card">';
  if(it.type==='mc'){h+=`<h2 style="margin:0 0 6px">${esc(it.q.q)}</h2>${vis(it.q)}`+it.q.opts.map((o,i)=>btn(o,`vfAns(${i})`)).join('')}
  else if(it.type==='tf'){h+=`<div class="lbl" style="margin-top:0">${esc(vt('tf'))}</div><h2 style="margin:4px 0">${esc(it.q.q)}</h2>${vis(it.q)}<div style="font-size:22px;font-weight:700;text-align:center;margin:8px 0">→ ${esc(it.shown)}</div><div class="grid2">${btn('✅ '+vt('yes'),'vfTF(true)')}${btn('❌ '+vt('no'),'vfTF(false)')}</div>`}
  else if(it.type==='match'){h+=`<div class="lbl" style="margin-top:0">${esc(vt('match'))}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">`;
   h+='<div>'+it.qs.map((q,i)=>{const p=it.pairs[i];return `<button class="big ${it.sel===i?'pri':''}" style="width:100%;margin:4px 0;font-size:14px;${p!=null?'opacity:.55':''}" onclick="vfMsel(${i})">${esc(q.q)}${p!=null?' → '+esc(it.right[p]):''}</button>`}).join('')+'</div>';
   h+='<div>'+it.right.map((a,j)=>{const used=Object.values(it.pairs).includes(j);return `<button class="big" style="width:100%;margin:4px 0;font-size:14px;${used?'opacity:.35':''}" ${used?'disabled':''} onclick="vfMto(${j})">${esc(a)}</button>`}).join('')+'</div></div>';
   h+=`<div class="grid2">${btn(vt('reset'),'vfMreset()')}${Object.keys(it.pairs).length===it.qs.length?btn(vt('chk'),'vfMchk()','pri'):''}</div>`}
  else if(it.type==='ord'){it.cur=it.cur||[];h+=`<div class="lbl" style="margin-top:0">${esc(vt('ord'))}</div><div style="min-height:52px;font-size:22px;font-weight:700;text-align:center;margin:8px 0">${it.cur.map(esc).join('  <  ')||'…'}</div><div class="grid2">`+it.items.map((x,i)=>it.cur.includes(x)?'':btn(x,`vfOadd(${i})`)).join('')+`</div><div class="grid2">${btn(vt('reset'),'vfOreset()')}${it.cur.length===it.items.length?btn(vt('chk'),'vfOchk()','pri'):''}</div>`}
  else if(it.type==='fill'){h+=`<div class="lbl" style="margin-top:0">${esc(vt('fill'))}</div><div style="font-size:30px;font-weight:800;text-align:center;margin:10px 0">${esc(it.txt)}</div><div class="grid2">`+it.opts.map((o,i)=>btn(o,`vfFill(${i})`)).join('')+'</div>'}
  h+='</div>';show(h,'vf')}
 function mark(ok,item,detail){V.res.push({ok,item,detail});if(ok){V.score++;try{tone([[660,.08],[880,.12]])}catch(e){}}else{try{tone([[300,.15]],'sawtooth')}catch(e){}}
  if(item.q){try{misRecord(item.q,ok,'quiz')}catch(e){}}V.i++;setTimeout(render,ok?350:700);flash(ok)}
 function flash(ok){try{const d=document.createElement('div');d.textContent=ok?'✅':'❌';d.style.cssText='position:fixed;left:50%;top:40%;transform:translate(-50%,-50%);font-size:72px;z-index:99;pointer-events:none';document.body.appendChild(d);setTimeout(()=>d.remove(),600)}catch(e){}}
 window.vfAns=i=>{const it=V.items[V.i];mark(it.q.opts[i]===it.q.a,it,it.q.opts[i])};
 window.vfTF=v=>{const it=V.items[V.i];mark(v===it.truth,it,v?vt('yes'):vt('no'))};
 window.vfMsel=i=>{const it=V.items[V.i];if(it.pairs[i]!=null)delete it.pairs[i];it.sel=i;render()};
 window.vfMto=j=>{const it=V.items[V.i];if(it.sel==null)return;it.pairs[it.sel]=j;it.sel=null;render()};
 window.vfMreset=()=>{const it=V.items[V.i];it.pairs={};it.sel=null;render()};
 window.vfMchk=()=>{const it=V.items[V.i];const ok=it.qs.every((q,i)=>it.right[it.pairs[i]]===q.a);it.qs.forEach((q,i)=>{try{misRecord(q,it.right[it.pairs[i]]===q.a,'quiz')}catch(e){}});mark(ok,{type:'match',qs:it.qs},'')};
 window.vfOadd=i=>{const it=V.items[V.i];it.cur.push(it.items[i]);render()};
 window.vfOreset=()=>{V.items[V.i].cur=[];render()};
 window.vfOchk=()=>{const it=V.items[V.i];mark(it.cur.join(',')===it.sol.join(','),it,it.cur.join(' < '))};
 window.vfFill=i=>{const it=V.items[V.i];mark(it.opts[i]===it.a,it,it.opts[i])};
 function solTxt(r){const it=r.item;if(it.type==='mc')return [it.q.q,it.q.a];if(it.type==='tf')return [it.q.q+' → '+it.shown,it.truth?vt('yes'):vt('no')+' ('+it.q.a+')'];if(it.type==='match')return [vt('match'),it.qs.map(q=>q.q+' → '+q.a).join(' · ')];if(it.type==='ord')return [vt('ord'),it.sol.join(' < ')];if(it.type==='fill')return [it.txt,it.a];return ['','']}
 function done(){const n=V.items.length,sc=V.score;S.vf=(S.vf||[]).concat([{d:dayKey(),s:V.sid,c:S.cls,sc,n}]).slice(-30);try{addStars(sc)}catch(e){S.stars+=sc;save()}save();if(sc>=n*0.8)try{confetti(24)}catch(e){}
  let h=backBar('🧪 '+vt('t'),'vfHome()')+`<div class="card" style="text-align:center"><div class="lbl" style="margin-top:0">${esc(vt('res'))}</div><div style="font-size:44px;font-weight:800">${sc} ${esc(vt('of'))} ${n}</div><div style="font-size:30px">${sc>=n*0.9?'🏆':sc>=n*0.7?'🌟':sc>=n*0.5?'👍':'💪'}</div><div class="note">⭐ +${sc}</div></div>`;
  const bad=V.res.filter(r=>!r.ok);if(bad.length){h+=`<div class="card"><h2 style="margin:0 0 6px">${esc(vt('rev'))}</h2>`+bad.map(r=>{const s=solTxt(r);let x='';try{if(r.item.q){const e=xExplain(r.item.q);if(e)x=e.intro||''}}catch(e){}return `<div style="padding:8px 0;border-bottom:1px solid #eee"><div>${esc(s[0])}</div><div class="note" style="margin:2px 0 0">✅ ${esc(vt('ok'))}: <b>${esc(s[1])}</b></div>${x?`<div class="note" style="margin:2px 0 0">💡 ${esc(x)}</div>`:''}</div>`}).join('')+'</div>'}
  h+=`<div class="bar"><button class="big pri" onclick="vfStart('${V.sid}')">🔁 ${esc(vt('again'))}</button></div>`;show(h,'vf')}
 window.__vfState=()=>V;
 window.vfStart=sid=>{build(sid);if(!V.items.length){vfHome();return}render()};
 window.vfHome=()=>{let h=backBar('🧪 '+vt('t'),'home()')+`<div class="card"><div class="note" style="margin-top:0">${esc(vt('sub'))}</div><div class="lbl">${esc(vt('pick'))}</div><div class="grid2">`+okSubj().map(s=>`<button class="big" onclick="vfStart('${s.id}')">${s.ic} ${esc(subjName(s.id))}</button>`).join('')+`<button class="big pri" onclick="vfStart('mix')">🎲 ${esc(vt('mix'))}</button></div></div>`;
  const L=(S.vf||[]).slice(-5).reverse();if(L.length)h+=`<div class="card"><div class="lbl" style="margin-top:0">${esc(vt('last'))}</div>`+L.map(x=>`<div class="note">${esc(x.d)} · ${esc(x.s==='mix'?vt('mix'):subjName(x.s))}: <b>${x.sc}/${x.n}</b></div>`).join('')+'</div>';show(h,'vfh')};
 const _home=home;home=function(){_home.apply(this,arguments);try{if((S.cls|0)<1)return;const anchor=document.querySelector('.revbtn')||document.querySelector('.worldbtn');if(!anchor||document.querySelector('.vfbtn'))return;
  anchor.insertAdjacentHTML('afterend',`<button class="worldbtn vfbtn" onclick="vfHome()"><span class="wbic">🧪</span><span><div class="nm">${esc(vt('t'))}</div><div class="lv">${esc(vt('sub'))}</div></span><span class="wbarrow">➜</span></button>`)}catch(e){}};
 const _ob=window.onBack;window.onBack=function(){if(screen==='vf'){vfHome();return true}if(screen==='vfh'){home();return true}return _ob?_ob():false};
}catch(e){}})();

/* Claude 2026-12-05 – Învățare adaptivă P1 (local, offline, fără date trimise nicăieri):
   - stăpânire estimată pe materie (+ incertitudine) din răspunsurile recente, cu „uitare” treptată;
   - dificultatea urmează copilul spre ~75% reușită (nu se folosește viteza; fără etichete puse copilului);
   - repetare spațiată mai lungă pentru greșeli: 1 → 3 → 7 zile;
   - tipuri de greșeli la matematică (cu 1 mai mult/puțin, cifre inversate, altă operație);
   - în Zona părinților: „Cum exersează”, pe materii, fără diagnostic. */
(function(){try{
 if(typeof answer!=='function'||typeof S==='undefined')return;
 const DECAY=0.97;
 const A=()=>{S.ad=S.ad||{};return S.ad};
 function rec(sid,ok){const a=A();const m=a[sid]||(a[sid]={a:1,b:1,n:0,t:0,e:{}});m.a=1+(m.a-1)*DECAY+(ok?1:0);m.b=1+(m.b-1)*DECAY+(ok?0:1);m.n++;m.t=Date.now();return m}
 const mean=m=>m.a/(m.a+m.b);
 const sd=m=>{const s=m.a+m.b;return Math.sqrt(m.a*m.b/(s*s*(s+1)))};
 function errType(q,given){const a=parseFloat(String(q.a).replace(',','.')),g=parseFloat(String(given).replace(',','.'));if(isNaN(a)||isNaN(g)||!/^-?[\d.,]+$/.test(String(given).trim()))return null;
  if(Math.abs(a-g)===1)return 'p1';const sa=String(q.a),sg=String(given);if(sa.length>1&&sa.split('').reverse().join('')===sg)return 'rev';
  const m=String(q.q+' '+(q.vis||'')).match(/(\d+)\s*([+\-−×x:÷])\s*(\d+)/);if(m){const x=+m[1],y=+m[3];const alt=[x+y,x-y,x*y,y?x/y:NaN];if(alt.includes(g))return 'op'}return 'oth'}
 /* nivelul: spre ~75% reușită, doar când avem destule răspunsuri (incertitudine mică) */
 function steer(sid,m){try{if(typeof fixLvl==='function'&&fixLvl(sid)!=null)return;if(typeof lk!=='function'||!S.lvl)return;const k=lk(sid);if(S.lvl[k]==null)return;
  if(m.n<8||sd(m)>0.12)return;const p=mean(m);if(p>0.85)S.lvl[k]=Math.min(2,S.lvl[k]+0.1);else if(p<0.6)S.lvl[k]=Math.max(0,S.lvl[k]-0.1)}catch(e){}}
 const _ans=answer;
 answer=function(i){const was=sess&&sess.done;const q=sess&&sess.q;const kind=sess&&sess.kind;_ans.apply(this,arguments);
  try{if(was||!q||!sess||!sess.done||!q.sid||['duel','story','adv'].includes(kind))return;const given=i>=0?q.opts[i]:'';const ok=given===q.a;
   const m=rec(q.sid,ok);if(!ok&&q.sid==='mat'){const e=errType(q,given);if(e)m.e[e]=(m.e[e]||0)+1}steer(q.sid,m);save()}catch(e){}};
 /* repetare spațiată: 1 → 3 → 7 zile (înainte: ieșea după 2 reușite) */
 if(typeof misRecord==='function'){const _mr=misRecord;misRecord=function(q,ok,kind){
  if(ok&&kind==='rev'&&q){try{const k=q.rk||misKey(q);const m=(S.mis||[]).find(x=>x.k===k);if(m){m.c=(m.c||0)+1;if(m.c>=3)S.mis=S.mis.filter(x=>x!==m);else m.due=Date.now()+(m.c===1?3:7)*864e5;save();return}}catch(e){}}
  return _mr.apply(this,arguments)}}
 /* Zona părinților */
 const TX={ro:{t:'Cum exersează',few:'încă puține răspunsuri',good:'merge bine',mid:'exersează',more:'mai are nevoie de exercițiu',e:{p1:'greșește cu 1',rev:'inversează cifrele',op:'confundă operația',oth:'alte greșeli'},note:'Estimare din răspunsurile recente, păstrată doar pe acest telefon. Nu e o notă și nu e un diagnostic.'},
  it:{t:'Come si esercita',few:'ancora poche risposte',good:'va bene',mid:'si sta esercitando',more:'ha bisogno di più esercizio',e:{p1:'sbaglia di 1',rev:'inverte le cifre',op:'confonde l’operazione',oth:'altri errori'},note:'Stima dalle risposte recenti, salvata solo su questo telefono. Non è un voto né una diagnosi.'},
  en:{t:'How practice is going',few:'few answers yet',good:'going well',mid:'practising',more:'needs more practice',e:{p1:'off by 1',rev:'swaps digits',op:'mixes up the operation',oth:'other mistakes'},note:'Estimate from recent answers, stored only on this phone. Not a grade and not a diagnosis.'},
  es:{t:'Cómo practica',few:'aún pocas respuestas',good:'va bien',mid:'practicando',more:'necesita más práctica',e:{p1:'se equivoca por 1',rev:'invierte las cifras',op:'confunde la operación',oth:'otros errores'},note:'Estimación de las respuestas recientes, guardada solo en este teléfono. No es una nota ni un diagnóstico.'},
  fr:{t:'Comment il s’entraîne',few:'encore peu de réponses',good:'ça va bien',mid:'s’entraîne',more:'a besoin de plus d’entraînement',e:{p1:'se trompe de 1',rev:'inverse les chiffres',op:'confond l’opération',oth:'autres erreurs'},note:'Estimation à partir des réponses récentes, gardée seulement sur ce téléphone. Ce n’est ni une note ni un diagnostic.'},
  de:{t:'Wie geübt wird',few:'noch wenige Antworten',good:'läuft gut',mid:'übt',more:'braucht mehr Übung',e:{p1:'liegt um 1 daneben',rev:'vertauscht Ziffern',op:'verwechselt die Rechenart',oth:'andere Fehler'},note:'Schätzung aus den letzten Antworten, nur auf diesem Telefon gespeichert. Keine Note und keine Diagnose.'},
  nb:{t:'Hvordan øvingen går',few:'få svar ennå',good:'går bra',mid:'øver',more:'trenger mer øving',e:{p1:'bommer med 1',rev:'bytter om sifre',op:'blander regneartene',oth:'andre feil'},note:'Anslag ut fra nylige svar, lagret bare på denne telefonen. Ikke en karakter og ikke en diagnose.'},
  pl:{t:'Jak idą ćwiczenia',few:'jeszcze mało odpowiedzi',good:'idzie dobrze',mid:'ćwiczy',more:'potrzebuje więcej ćwiczeń',e:{p1:'myli się o 1',rev:'zamienia cyfry',op:'myli działanie',oth:'inne błędy'},note:'Szacunek z ostatnich odpowiedzi, zapisany tylko w tym telefonie. To nie ocena ani diagnoza.'}};
 const tx=k=>(TX[LC]||TX.en)[k];
 window.sgAdapt={mean,sd,errType,rec};
 const _par=parents;parents=function(m){_par.apply(this,arguments);try{const a=S.ad||{};const ids=(SUBJ||[]).map(s=>s.id).filter(id=>a[id]&&a[id].n>0);if(!ids.length)return;
  const anchor=[...document.querySelectorAll('.card.mt')].pop();if(!anchor)return;
  const row=id=>{const m=a[id];const p=mean(m),u=sd(m);const lab=m.n<8||u>0.12?tx('few'):p>=0.8?tx('good'):p>=0.6?tx('mid'):tx('more');const s=(SUBJ.find(x=>x.id===id)||{}).ic||'';let nm=id;try{nm=t('sub_'+id)}catch(e){}
   const er=id==='mat'&&m.e?Object.keys(m.e).filter(k=>m.e[k]>=2).sort((x,y)=>m.e[y]-m.e[x]).slice(0,2).map(k=>tx('e')[k]).join(', '):'';
   return `<div style="padding:6px 0;border-bottom:1px solid #eee"><div style="display:flex;justify-content:space-between"><b>${s} ${esc(nm)}</b><span class="note" style="margin:0">${esc(lab)}</span></div><div style="height:8px;background:#eee;border-radius:6px;margin-top:4px;overflow:hidden"><div style="height:100%;width:${Math.round(p*100)}%;background:${p>=0.8?'#06d6a0':p>=0.6?'#ffb703':'#fb8500'};opacity:${m.n<8?0.45:1}"></div></div>${er?`<div class="note" style="margin:2px 0 0">✏️ ${esc(er)}</div>`:''}</div>`};
  anchor.insertAdjacentHTML('afterend',`<div class="card mt"><h2 style="margin:0 0 6px">📈 ${esc(tx('t'))}</h2>${ids.map(row).join('')}<div class="note">${esc(tx('note'))}</div></div>`)}catch(e){}};
}catch(e){}})();

/* Claude 2026-12-05 – „Tabelline”: tabla adunării, scăderii, înmulțirii și împărțirii până la 10.
   Alegi operația și numărul: „Învață” arată tabla, „Exersează” pune 10 întrebări (ordine amestecată), la final scor și greșelile. */
(function(){try{
 if(typeof show!=='function'||typeof backBar!=='function')return;
 const TX={
  ro:{h100:'Până la 100',pyt:'Tabla înmulțirii',t:'Tabele de calcul',sub:'+ − × : până la 100',op:'Alege operația',num:'Alege tabla',all:'Toate',learn:'📖 Învață',prac:'✏️ Exersează',of:'din',res:'Rezultat',again:'🔁 Încă o dată',err:'🔁 Exersează greșelile',ok:'Corect',home:'Tabele',tbl:'Tabla lui'},
  it:{h100:'Fino a 100',pyt:'Tavola pitagorica',t:'Tabelline',sub:'+ − × : fino a 100',op:'Scegli l’operazione',num:'Scegli la tabellina',all:'Tutte',learn:'📖 Impara',prac:'✏️ Esercitati',of:'su',res:'Risultato',again:'🔁 Ancora',err:'🔁 Ripassa gli errori',ok:'Giusto',home:'Tabelline',tbl:'Tabellina del'},
  en:{h100:'Up to 100',pyt:'Multiplication square',t:'Times tables',sub:'+ − × ÷ up to 100',op:'Choose the operation',num:'Choose the table',all:'All',learn:'📖 Learn',prac:'✏️ Practise',of:'of',res:'Result',again:'🔁 Again',err:'🔁 Practise mistakes',ok:'Correct',home:'Tables',tbl:'Table of'},
  es:{h100:'Hasta 100',pyt:'Tabla pitagórica',t:'Tablas',sub:'+ − × : hasta 100',op:'Elige la operación',num:'Elige la tabla',all:'Todas',learn:'📖 Aprende',prac:'✏️ Practica',of:'de',res:'Resultado',again:'🔁 Otra vez',err:'🔁 Repasa los errores',ok:'Correcto',home:'Tablas',tbl:'Tabla del'},
  fr:{h100:'Jusqu’à 100',pyt:'Table de Pythagore',t:'Tables',sub:'+ − × : jusqu’à 100',op:'Choisis l’opération',num:'Choisis la table',all:'Toutes',learn:'📖 Apprends',prac:'✏️ Entraîne-toi',of:'sur',res:'Résultat',again:'🔁 Encore',err:'🔁 Revois les erreurs',ok:'Juste',home:'Tables',tbl:'Table de'},
  de:{h100:'Bis 100',pyt:'Einmaleins-Tafel',t:'Einmaleins & Co.',sub:'+ − × : bis 100',op:'Wähle die Rechenart',num:'Wähle die Reihe',all:'Alle',learn:'📖 Lernen',prac:'✏️ Üben',of:'von',res:'Ergebnis',again:'🔁 Noch einmal',err:'🔁 Fehler üben',ok:'Richtig',home:'Reihen',tbl:'Reihe der'},
  nb:{h100:'Opp til 100',pyt:'Gangetabellen',t:'Regnetabeller',sub:'+ − × : opp til 100',op:'Velg regneart',num:'Velg tabell',all:'Alle',learn:'📖 Lær',prac:'✏️ Øv',of:'av',res:'Resultat',again:'🔁 En gang til',err:'🔁 Øv på feilene',ok:'Riktig',home:'Tabeller',tbl:'Tabellen til'},
  pl:{h100:'Do 100',pyt:'Tabliczka mnożenia',t:'Tabliczki',sub:'+ − × : do 100',op:'Wybierz działanie',num:'Wybierz tabliczkę',all:'Wszystkie',learn:'📖 Ucz się',prac:'✏️ Ćwicz',of:'z',res:'Wynik',again:'🔁 Jeszcze raz',err:'🔁 Ćwicz błędy',ok:'Dobrze',home:'Tabliczki',tbl:'Tabliczka'}};
 const tx=k=>(TX[LC]||TX.en)[k];
 const OPS=[['+','➕'],['−','➖'],['×','✖️'],[':','➗']];
 const preschool=()=>(S.cls|0)===0||(typeof window.sgGrade==='function'&&(window.sgGrade()||[])[0]==='zer');
 let TB={op:'×',n:2,qs:[],i:0,sc:0,bad:[]};
 /* până la 100: + și − cu numere până la 100; × și : toată tabla 10×10 */
 function f100(op){if(op==='+'){const a=R(1,99);const b=R(1,100-a);return{a,b,r:a+b}}if(op==='−'){const a=R(2,100);const b=R(1,a-1);return{a,b,r:a-b}}const x=R(1,10),y=R(1,10);if(op==='×')return{a:x,b:y,r:x*y};return{a:x*y,b:x,r:y}}
 /* fapt: pentru tabla lui n, al k-lea rând (k=1..10) */
 function fact(op,n,k){if(op==='+')return{a:n,b:k,r:n+k};if(op==='−')return{a:n+k,b:n,r:k};if(op==='×')return{a:n,b:k,r:n*k};return{a:n*k,b:n,r:k}}
 const txt=(op,f)=>`${f.a} ${op} ${f.b}`;
 function opts(r){const s=new Set([r]);const c=[r-1,r+1,r-2,r+2,r+10,r-10,r*2,Math.round(r/2)].filter(x=>x>=0&&x!==r);for(const x of shuffle(c)){if(s.size>=4)break;s.add(x)}while(s.size<4)s.add(R(0,r+12));return shuffle([...s])}
 window.tbHome=function(){if(preschool())return home();let h=backBar('🔢 '+tx('t'),'home()')+`<div class="card"><div class="lbl" style="margin-top:0">${esc(tx('op'))}</div><div class="grid2" style="grid-template-columns:repeat(4,1fr)">`+
  OPS.map(([o,e])=>`<button class="big ${TB.op===o?'pri':''}" style="font-size:26px" onclick="tbOp('${o}')">${e}</button>`).join('')+`</div><div class="lbl">${esc(tx('num'))}</div><div class="grid2" style="grid-template-columns:repeat(5,1fr)">`+
  [1,2,3,4,5,6,7,8,9,10].map(n=>`<button class="big ${TB.n===n?'pri':''}" style="font-size:22px" onclick="tbNum(${n})">${n}</button>`).join('')+`</div><button class="big ${TB.n===0?'pri':''}" style="width:100%;margin-top:6px" onclick="tbNum(0)">🎲 ${esc(tx('all'))}</button><button class="big ${TB.n===100?'pri':''}" style="width:100%;margin-top:6px" onclick="tbNum(100)">💯 ${esc(tx('h100'))}</button></div>`;
  if(TB.n===100){if(TB.op==='×'||TB.op===':')h+=`<div class="card"><h2 style="margin:0 0 6px">${esc(tx('pyt'))}</h2><div style="display:grid;grid-template-columns:repeat(11,1fr);gap:2px;font-size:13px;font-weight:700;text-align:center">`+[0,1,2,3,4,5,6,7,8,9,10].map(i=>[0,1,2,3,4,5,6,7,8,9,10].map(j=>{const v=i&&j?i*j:(i||j||'×');const hd=!i||!j;return `<div style="padding:3px 0;border-radius:4px;${hd?'background:var(--pri,#ffd166);':''}">${v}</div>`}).join('')).join('')+'</div></div>'}
  else if(TB.n){h+=`<div class="card"><h2 style="margin:0 0 6px">${esc(tx('tbl'))} ${TB.n} (${TB.op})</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 14px;font-size:20px;font-weight:700">`+
   [1,2,3,4,5,6,7,8,9,10].map(k=>{const f=fact(TB.op,TB.n,k);return `<div>${txt(TB.op,f)} = <span style="color:var(--ok,#2a9d8f)">${f.r}</span></div>`}).join('')+'</div></div>'}
  h+=`<div class="bar"><button class="big pri" onclick="tbStart()">${esc(tx('prac'))}</button></div>`;show(h,'tbh')};
 window.tbOp=o=>{TB.op=o;tbHome()};window.tbNum=n=>{TB.n=n;tbHome()};
 window.tbStart=function(list){if(preschool())return home();TB.qs=list||shuffle([1,2,3,4,5,6,7,8,9,10]).map(k=>{const op=TB.op;if(TB.n===100){const f=f100(op);return{q:txt(op,f),a:f.r,o:opts(f.r)}}const n=TB.n||R(1,10);const f=fact(op,n,TB.n?k:R(1,10));return{q:txt(op,f),a:f.r,o:opts(f.r)}});TB.i=0;TB.sc=0;TB.bad=[];tbQ()};
 function tbQ(){const q=TB.qs[TB.i];if(!q){tbEnd();return}show(backBar('🔢 '+tx('t'),'tbHome()')+`<div class="note" style="text-align:center">${TB.i+1} / ${TB.qs.length}</div><div class="card" style="text-align:center"><div style="font-size:44px;font-weight:800;margin:14px 0">${esc(q.q)} = ?</div><div class="grid2">`+q.o.map(x=>`<button class="big" style="font-size:28px" onclick="tbAns(${x})">${x}</button>`).join('')+'</div></div>','tb');}
 window.tbAns=function(x){const q=TB.qs[TB.i];const ok=x===q.a;if(ok){TB.sc++;try{tone([[660,.08],[880,.12]])}catch(e){}}else{TB.bad.push(q);try{tone([[300,.15]],'sawtooth')}catch(e){}}
  const c=document.querySelector('.card');if(c)c.insertAdjacentHTML('beforeend',`<div style="font-size:26px;margin-top:10px;font-weight:700">${ok?'✅':'❌'} ${esc(q.q)} = ${q.a}</div>`);document.querySelectorAll('.card .big').forEach(b=>b.disabled=true);
  try{misRecord({q:q.q+' = ?',a:String(q.a),opts:q.o.map(String),sid:'mat'},ok,'quiz')}catch(e){}
  TB.i++;setTimeout(tbQ,ok?600:1400)};
 function tbEnd(){const n=TB.qs.length;try{addStars(TB.sc)}catch(e){S.stars=(S.stars||0)+TB.sc;save()}if(TB.sc===n)try{confetti(24)}catch(e){}
  let h=backBar('🔢 '+tx('t'),'tbHome()')+`<div class="card" style="text-align:center"><div class="lbl" style="margin-top:0">${esc(tx('res'))}</div><div style="font-size:44px;font-weight:800">${TB.sc} ${esc(tx('of'))} ${n}</div><div style="font-size:30px">${TB.sc===n?'🏆':TB.sc>=7?'🌟':'💪'}</div><div class="note">⭐ +${TB.sc}</div></div>`;
  if(TB.bad.length)h+=`<div class="card">`+TB.bad.map(q=>`<div style="font-size:20px;padding:4px 0">❌ ${esc(q.q)} = <b>${q.a}</b></div>`).join('')+'</div>';
  h+=`<div class="bar">${TB.bad.length?`<button class="big pri" onclick="tbRetry()">${esc(tx('err'))}</button>`:''}<button class="big ${TB.bad.length?'':'pri'}" onclick="tbStart()">${esc(tx('again'))}</button></div>`;show(h,'tb')}
 window.tbRetry=()=>tbStart(shuffle(TB.bad.map(q=>Object.assign({},q,{o:opts(q.a)}))));
 const _home=home;home=function(){_home.apply(this,arguments);try{if((S.cls|0)<1)return;const anchor=document.querySelector('.vfbtn')||document.querySelector('.revbtn')||document.querySelector('.worldbtn');if(!anchor||document.querySelector('.tbbtn')||preschool())return;
  anchor.insertAdjacentHTML('afterend',`<button class="worldbtn tbbtn" onclick="tbHome()"><span class="wbic">🔢</span><span><div class="nm">${esc(tx('t'))}</div><div class="lv">${esc(tx('sub'))}</div></span><span class="wbarrow">➜</span></button>`)}catch(e){}};
 const _ob=window.onBack;window.onBack=function(){if(screen==='tb'){tbHome();return true}if(screen==='tbh'){home();return true}return _ob?_ob():false};
}catch(e){}})();

/* Claude 2026-12-05 – nume nou peste tot: jocul = PicoFamilyKids, aplicația părintelui = PicoFamily, cu logo-ul nou.
   Doar ce vede omul; codurile interne (pachet Android, servere, chei) rămân, ca actualizările și progresul să meargă. */
(function(){try{
 const fix=s=>typeof s==='string'?s.replace(/Scuola ?Gioco(?![|A-Za-z])/g,'PicoFamilyKids').replace(/SCUOLA ?GIOCO/g,'PICOFAMILYKIDS').replace(/\bScutul\b/g,'PicoFamily'):s;
 if(typeof LP==='object')for(const l in LP){const u=LP[l]&&LP[l].ui;if(u)for(const k in u)u[k]=fix(u[k])}
 document.title='PicoFamilyKids';
 const LOGO='logo_pfk.webp';
 const img=w=>`<img class="pfklogo" src="${LOGO}" alt="PicoFamilyKids" style="width:${w}px;max-width:80vw;height:auto;display:block;margin:0 auto" onerror="this.remove()">`;
 /* texte afișate de modulele vechi (subsol, salut de pe ecranul principal, răspunsuri din pachetul salvat) */
 const ob=new MutationObserver(()=>{document.querySelectorAll('.verfoot,.magic-eyebrow,.wqa,.fb,.note').forEach(e=>{if(/Scuola ?Gioco|SCUOLA ?GIOCO|\bScutul\b/.test(e.textContent)&&!e.querySelector('*'))e.textContent=fix(e.textContent)})});
 ob.observe(document.body,{childList:true,subtree:true});
 /* logo pe ecranul de început (în locul lui Pico mic) */
 if(typeof onboard==='function'){const _ob=onboard;onboard=function(){const r=_ob.apply(this,arguments);try{const p=document.querySelector('.pwrap');if(p&&!document.querySelector('.pfklogo')){p.insertAdjacentHTML('beforebegin',img(240));const i=document.querySelector('.pfklogo');if(i)i.onload=()=>{p.style.display='none'}}}catch(e){}return r}}
 /* logo sus în Zona părinților */
 if(typeof parents==='function'){const _pa=parents;parents=function(){const r=_pa.apply(this,arguments);try{if(!document.querySelector('.pfklogo')){const f=document.querySelector('.card');if(f)f.insertAdjacentHTML('beforebegin',`<div class="center" style="margin:4px 0 8px">${img(150)}</div>`)}}catch(e){}return r}}
}catch(e){}})();

/* Claude 2026-12-05 – Tutor Pico (ca „Tutor AI” din manualele digitale, dar FĂRĂ AI și fără date trimise):
   după fiecare răspuns, la orice materie: 🪄 Mai simplu · ✏️ Încă 3 la fel · 🗺️ Harta lecției.
   Matematica e explicată calculat pe loc (obiecte, zeci/unități, probă). La celelalte materii textele simple
   vin din tu/<limbă>.json (doar limba copilului, pregătite dinainte); până există, se folosește explicația „De ce?”. */
(function(){try{
 if(typeof answer!=='function'||typeof genQ!=='function'||typeof Q!=='function')return;
 const K=['simp','more','map','ans','short','added','none','count','cross','groups','share','tens','order','proof','zero','sum','dif','mul','div','rel','rep','par'];
 const L={
  ro:['🪄 Mai simplu','✏️ Încă 3 la fel','🗺️ Harta lecției','Răspunsul corect','Pe scurt','Pico a adăugat 3 întrebări asemănătoare','Nu am găsit întrebări asemănătoare.','Numărăm','Tăiem','{a} grupuri a câte {b}','Împărțim {a} în grupuri de câte {b}','Întâi zecile, apoi unitățile','Ordinea nu contează','Proba','Cu 0','Adunarea','Scăderea','Înmulțirea','Împărțirea','Legat de asta','Adunare repetată','Tutor Pico (Mai simplu · Încă 3 · Hartă)'],
  it:['🪄 Più semplice','✏️ Altre 3 simili','🗺️ Mappa della lezione','La risposta giusta','In breve','Pico ha aggiunto 3 domande simili','Non ho trovato domande simili.','Contiamo','Togliamo','{a} gruppi da {b}','Dividiamo {a} in gruppi da {b}','Prima le decine, poi le unità','L’ordine non conta','Prova','Con lo 0','L’addizione','La sottrazione','La moltiplicazione','La divisione','Collegato a questo','Addizione ripetuta','Tutor Pico (Più semplice · Altre 3 · Mappa)'],
  en:['🪄 Simpler','✏️ 3 more like this','🗺️ Lesson map','The right answer','In short','Pico added 3 similar questions','I found no similar questions.','Let’s count','We take away','{a} groups of {b}','We split {a} into groups of {b}','Tens first, then ones','Order doesn’t matter','Check','With 0','Addition','Subtraction','Multiplication','Division','Related to this','Repeated addition','Pico Tutor (Simpler · 3 more · Map)'],
  es:['🪄 Más fácil','✏️ 3 más parecidas','🗺️ Mapa de la lección','La respuesta correcta','En breve','Pico ha añadido 3 preguntas parecidas','No encontré preguntas parecidas.','Contamos','Quitamos','{a} grupos de {b}','Repartimos {a} en grupos de {b}','Primero las decenas, luego las unidades','El orden no importa','Prueba','Con el 0','La suma','La resta','La multiplicación','La división','Relacionado con esto','Suma repetida','Tutor Pico (Más fácil · 3 más · Mapa)'],
  fr:['🪄 Plus simple','✏️ 3 autres pareilles','🗺️ Carte de la leçon','La bonne réponse','En bref','Pico a ajouté 3 questions semblables','Je n’ai pas trouvé de questions semblables.','On compte','On enlève','{a} groupes de {b}','On partage {a} en groupes de {b}','D’abord les dizaines, puis les unités','L’ordre ne compte pas','Preuve','Avec 0','L’addition','La soustraction','La multiplication','La division','Lié à cela','Addition répétée','Tuteur Pico (Plus simple · 3 autres · Carte)'],
  de:['🪄 Einfacher','✏️ 3 ähnliche dazu','🗺️ Lernkarte','Die richtige Antwort','Kurz gesagt','Pico hat 3 ähnliche Fragen hinzugefügt','Ich habe keine ähnlichen Fragen gefunden.','Wir zählen','Wir nehmen weg','{a} Gruppen mit je {b}','Wir teilen {a} in Gruppen mit je {b}','Erst die Zehner, dann die Einer','Die Reihenfolge ist egal','Probe','Mit 0','Die Addition','Die Subtraktion','Die Multiplikation','Die Division','Das gehört dazu','Wiederholte Addition','Pico-Tutor (Einfacher · 3 dazu · Karte)'],
  nb:['🪄 Enklere','✏️ 3 til som denne','🗺️ Leksjonskart','Riktig svar','Kort sagt','Pico la til 3 lignende spørsmål','Jeg fant ingen lignende spørsmål.','Vi teller','Vi tar bort','{a} grupper med {b}','Vi deler {a} i grupper med {b}','Først tierne, så enerne','Rekkefølgen spiller ingen rolle','Prøve','Med 0','Addisjon','Subtraksjon','Multiplikasjon','Divisjon','Henger sammen med dette','Gjentatt addisjon','Pico-veileder (Enklere · 3 til · Kart)'],
  pl:['🪄 Prościej','✏️ Jeszcze 3 podobne','🗺️ Mapa lekcji','Prawidłowa odpowiedź','W skrócie','Pico dodał 3 podobne pytania','Nie znalazłem podobnych pytań.','Liczymy','Zabieramy','{a} grupy po {b}','Dzielimy {a} na grupy po {b}','Najpierw dziesiątki, potem jedności','Kolejność nie ma znaczenia','Sprawdzenie','Z zerem','Dodawanie','Odejmowanie','Mnożenie','Dzielenie','Związane z tym','Dodawanie wielokrotne','Tutor Pico (Prościej · 3 podobne · Mapa)']};
 const tx=(k,o)=>{const a=L[S.lang||LC]||L[LC]||L.en;let s=a[K.indexOf(k)]||L.en[K.indexOf(k)];if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
 const ALLOW=['quiz','daily','rev','theme','isl'];
 try{const st=document.createElement('style');st.textContent=`.tubar{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0 2px}.tubar .chip{font-size:15px}
.tupan{background:var(--card2,#fff8e6);border-radius:14px;padding:10px 12px;margin:8px 0;text-align:left;font-size:17px;line-height:1.45}.tupan .tul{margin:3px 0}.tupan .tuo{font-size:24px;letter-spacing:2px;word-break:break-all}
.tmap{display:flex;flex-direction:column;align-items:center;gap:0}.tmc{background:var(--pri,#ffd166);border-radius:18px;padding:8px 14px;font-weight:800;font-size:18px;text-align:center}
.tml{width:3px;height:12px;background:#bbb}.tmb{display:grid;grid-template-columns:1fr;gap:6px;width:100%}.tmn{border-left:5px solid var(--ok,#2a9d8f);background:rgba(0,0,0,.04);border-radius:10px;padding:6px 10px;font-size:15px}`;document.head.appendChild(st)}catch(e){}

 /* --- texte pregătite: tu/<limbă>.json = {"v","lang","s":{întrebare:text simplu},"m":{întrebare:[noduri hartă]}} --- */
 const TU_URL='https://raw.githubusercontent.com/dancicipri1983-lab/scuolagioco-intrebari/main/tu/';
 let TU={l:'',d:null};
 function tuStored(l){try{const d=JSON.parse(localStorage.getItem('sg_tu_'+l)||'null');return d&&d.lang===l?d:null}catch(e){return null}}
 function tuData(){const l=S.lang||LC;if(TU.l!==l)TU={l,d:tuStored(l)};return TU.d}
 function tuFetch(){const l=S.lang||LC;const at=+localStorage.getItem('sg_tu_at_'+l)||0;if(tuStored(l)&&Date.now()-at<2*864e5)return;
  try{localStorage.setItem('sg_tu_at_'+l,String(Date.now()))}catch(e){}
  httpGet(TU_URL+l+'.json?t='+Math.floor(Date.now()/36e5)).then(x=>{const d=JSON.parse(x);if(!d||d.lang!==l)return;const c=v=>String(v||'').replace(/[<>`]/g,'').slice(0,400);
   const s={},m={};let n=0;for(const k in (d.s||{})){if(n++>30000)break;const v=c(d.s[k]);if(v&&k.length<400)s[k]=v}
   n=0;for(const k in (d.m||{})){if(n++>30000)break;if(Array.isArray(d.m[k])&&k.length<400)m[k]=d.m[k].slice(0,5).map(c).filter(Boolean)}
   const rec={v:+d.v||1,lang:l,s,m};TU={l,d:rec};const js=JSON.stringify(rec);if(js.length<900000)try{localStorage.setItem('sg_tu_'+l,js)}catch(e){}}).catch(()=>{})}
 setTimeout(()=>{try{tuFetch()}catch(e){}},4000);
 const key=q=>String(q&&q.q||'').split('§')[0].trim();

 /* --- matematică --- */
 const num=x=>/^-?\d+$/.test(String(x).trim())?+String(x).trim():null;
 function mathOf(q){try{const src=(typeof XN==='function'?XN(q.vis||''):String(q.vis||''))+' '+String(q.q||'');const m=src.match(/(\d+)\s*([+\-−×x*:÷])\s*(\d+)/);if(!m)return null;
  const a=+m[1],b=+m[3];let op=m[2];op=op==='-'?'−':op==='x'||op==='*'?'×':op==='÷'?':':op;const r=num(q.a);if(r==null)return null;
  const v=op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:(b&&a%b===0?a/b:NaN);if(v!==r)return null;return{a,b,op,r}}catch(e){return null}}
 const obj=n=>'🍎'.repeat(n);
 function mathSimple(M){const{a,b,op,r}=M;const L2=[];
  if(op==='+'){if(r<=20){L2.push(tx('count')+':');L2.push(`<span class="tuo">${obj(a)}</span> + <span class="tuo">${obj(b)}</span>`);L2.push(`= <b>${r}</b>`)}
   else{const at=a-a%10,bt=b-b%10;L2.push(tx('tens')+':');L2.push(`${at} + ${bt} = ${at+bt}`);L2.push(`${a%10} + ${b%10} = ${a%10+b%10}`);L2.push(`${at+bt} + ${a%10+b%10} = <b>${r}</b>`)}}
  else if(op==='−'){if(a<=20){L2.push(tx('cross')+' '+b+':');L2.push(`<span class="tuo">${obj(r)}${'❌'.repeat(b)}</span>`);L2.push(`= <b>${r}</b>`)}
   else{const bt=b-b%10,bu=b%10;L2.push(tx('tens')+':');L2.push(`${a} − ${bt} = ${a-bt}`);L2.push(`${a-bt} − ${bu} = <b>${r}</b>`)}}
  else if(op==='×'){if(r<=30&&a<=10&&b<=10){L2.push(tx('groups',{a,b})+':');L2.push(Array.from({length:a},()=>`<span class="tuo">${obj(b)}</span>`).join(' | '));L2.push(`${Array(a).fill(b).join(' + ')} = <b>${r}</b>`)}
   else if(b>5&&b<=10){const b1=5,b2=b-5;L2.push(`${a} × ${b} = ${a} × ${b1} + ${a} × ${b2}`);L2.push(`${a*b1} + ${a*b2} = <b>${r}</b>`)}
   else{L2.push(tx('rep')+':');L2.push(`${Array(Math.min(b,12)).fill(a).join(' + ')} = <b>${r}</b>`)}}
  else{if(a<=30){L2.push(tx('share',{a,b})+':');L2.push(Array.from({length:r},()=>`<span class="tuo">${obj(b)}</span>`).join(' | '));L2.push(`→ <b>${r}</b>`)}
   else{L2.push(`${r} × ${b} = ${a}`);L2.push(`${a} : ${b} = <b>${r}</b>`)}}
  return L2}
 function mathMap(M){const{a,b,op,r}=M;const nm={'+':'sum','−':'dif','×':'mul',':':'div'}[op];let B=[];
  if(op==='+')B=[`${a} + ${b} = ${r}`,`${tx('order')}: ${b} + ${a} = ${r}`,`${tx('proof')}: ${r} − ${b} = ${a}`,`${tx('zero')}: ${a} + 0 = ${a}`];
  else if(op==='−')B=[`${a} − ${b} = ${r}`,`${tx('proof')}: ${r} + ${b} = ${a}`,`${tx('zero')}: ${a} − 0 = ${a}`,`${a} − ${a} = 0`];
  else if(op==='×')B=[`${a} × ${b} = ${r}`,`${tx('order')}: ${b} × ${a} = ${r}`,`${tx('rep')}: ${Array(Math.min(b,6)).fill(a).join(' + ')}${b>6?' + …':''} = ${r}`,`${tx('proof')}: ${r} : ${b} = ${a}`];
  else B=[`${a} : ${b} = ${r}`,`${tx('proof')}: ${r} × ${b} = ${a}`,`${a} : 1 = ${a}`,`${a} : ${a} = 1`];
  return{c:{'+':'➕','−':'➖','×':'✖️',':':'➗'}[op]+' '+tx(nm),b:B}}
 function mathMore(M,q){const cap=x=>x<=10?10:x<=20?20:x<=100?100:1000;const out=[];const seen=new Set([q.q]);
  for(let t=0;t<40&&out.length<3;t++){let a,b,r;const op=M.op;
   if(op==='+'){const S2=cap(M.r);a=R(1,S2-1);b=R(1,Math.max(1,S2-a));r=a+b}
   else if(op==='−'){const A=cap(M.a);a=R(2,A);b=R(1,a-1);r=a-b}
   else if(op==='×'){const m=Math.max(M.a,M.b)>10?12:10;a=R(2,m);b=R(2,10);r=a*b}
   else{b=R(2,10);r=R(1,10);a=b*r}
   const qq=`${a} ${op} ${b} = ?`;if(seen.has(qq))continue;seen.add(qq);
   const w=[r+1,r-1,r+2,r+10,r-10,r-2].filter(x=>x>=0&&x!==r);out.push(Object.assign(Q(qq,r,shuffle(w)),{sid:q.sid||'mat'}))}
  return out}

 /* --- alte materii: întrebări înrudite din aceeași bancă --- */
 const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
 const words=s=>new Set((norm(s).match(/\p{L}{5,}/gu)||[]));
 function expOf(q){try{const x=xExplain(q);return x?String(x.intro||''):''}catch(e){return ''}}
 function related(q,n){try{const B=getBank(q.sid,LC);if(!B||!B.length)return[];const w=words(q.q+' '+q.a+' '+expOf(q));const g=S.cls|0;
  return B.filter(x=>x.q!==key(q)&&Math.abs(x.g-g)<=2).map(x=>{let s=0;for(const y of words(x.q+' '+x.a))if(w.has(y))s++;return{x,s:s+Math.random()*.3}}).filter(o=>o.s>=1).sort((a,b)=>b.s-a.s).slice(0,n).map(o=>o.x)}catch(e){return[]}}
 function bankMore(q){let rel=related(q,3);if(rel.length<3){try{const B=getBank(q.sid,LC)||[];const g=S.cls|0;const pool=shuffle(B.filter(x=>x.q!==key(q)&&Math.abs(x.g-g)<=1&&!rel.includes(x)));rel=rel.concat(pool.slice(0,3-rel.length))}catch(e){}}
  return rel.map(it=>Object.assign(Q(it.q,it.a,it.w,{vis:it.vis,visc:it.vis?'emo':''}),{sid:q.sid}))}
 function genMore(q){const out=[];const seen=new Set([q.q]);try{for(let t=0;t<30&&out.length<3;t++){const x=SM[q.sid].g(S.cls,Math.round(getLvl(q.sid)));if(x&&!seen.has(x.q+(x.vis||''))){seen.add(x.q+(x.vis||''));x.sid=x.sid||q.sid;out.push(x)}}}catch(e){}return out}

 /* --- pe ecran --- */
 const T={q:null,ok:false};
 function pan(h){const fb=document.getElementById('fb');if(!fb)return;let p=fb.querySelector('.tupan');if(!p){const bar=fb.querySelector('.tubar');(bar||fb).insertAdjacentHTML(bar?'afterend':'beforeend','<div class="tupan pop"></div>');p=fb.querySelector('.tupan')}p.innerHTML=h;
  setTimeout(()=>{try{p.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}},80)}
 function stay(){/* răspuns corect: oprește trecerea automată, ca să poată citi */try{if(!T.ok||!sess||sess.hold)return;sess.hold=true;clearTimeout(sess.holdT);const fb=document.getElementById('fb');const x=fb&&fb.querySelector('.xgo');
  if(x){const i=x.querySelector('i');if(i)i.remove()}else if(fb)fb.insertAdjacentHTML('beforeend',`<div class="bar"><button class="big pri xgo" onclick="xGo()">${t('next_btn')}</button></div>`)}catch(e){}}
 window.tuSimp=function(){const q=T.q;if(!q)return;stay();const M=mathOf(q);let h;
  if(M)h=mathSimple(M).map(l=>`<div class="tul">${l}</div>`).join('');
  else{const d=tuData();const s=d&&d.s&&d.s[key(q)];const e=s||((expOf(q).match(/^[^.!?]{8,160}[.!?]/)||[expOf(q)])[0]||'').trim();
   h=`<div class="tul">✅ ${esc(tx('ans'))}: <b>${esc(q.a)}</b></div>`+(e?`<div class="tul">💡 ${s?'':esc(tx('short'))+': '}${esc(e)}</div>`:'')}
  pan(h);try{if(typeof speak==='function'&&!M){const d=tuData();const s=d&&d.s&&d.s[key(q)];if(s)speak(s)}}catch(e){}};
 window.tuMap=function(){const q=T.q;if(!q)return;stay();const M=mathOf(q);let c,B;
  if(M){const mm=mathMap(M);c=mm.c;B=mm.b}
  else{const d=tuData();const pre=d&&d.m&&d.m[key(q)];const ic=(SM[q.sid]&&SM[q.sid].ic)||'💡';c=ic+' '+q.a;
   B=pre&&pre.length?pre:[key(q)+' → '+q.a,expOf(q)].concat(related(q,4).map(x=>{const e=(typeof expFor==='function'&&expFor(x.q))||'';return e?(e.match(/^[^.!?]{8,140}[.!?]/)||[e.slice(0,140)])[0]:x.q+' → '+x.a})).filter(Boolean).slice(0,5)}
  pan(`<div class="tmap"><div class="tmc">${esc(c)}</div><div class="tml"></div><div class="tmb">${B.map(b=>`<div class="tmn">${esc(b)}</div>`).join('')}</div></div>`)};
 window.tuMore=function(){const q=T.q;if(!q||!sess)return;const M=mathOf(q);let qs=M?mathMore(M,q):(getBank(q.sid,LC)||[]).length?bankMore(q):genMore(q);
  if(!qs.length){pan(`<div class="tul">${esc(tx('none'))}</div>`);return}
  if(sess.list){const at=T.ok?sess.i:sess.i+1;sess.list.splice(at,0,...qs)}else{sess.tq=(sess.tq||[]).concat(qs)}sess.n+=qs.length;
  const fb=document.getElementById('fb');const b=fb&&fb.querySelector('.tubar .tumore');if(b)b.disabled=true;pan(`<div class="tul">✏️ ${esc(tx('added'))} 👍</div>`);try{toast('✏️ +'+qs.length)}catch(e){}};
 const _g=genQ;genQ=function(){try{if(sess&&!sess.list&&sess.tq&&sess.tq.length){const q=sess.tq.shift();sess.used&&sess.used.add(q.q+(q.vis||''));return q}}catch(e){}return _g.apply(this,arguments)};
 const _ans=answer;answer=function(i){const was=sess&&sess.done;const q=sess&&sess.q;_ans.apply(this,arguments);
  try{if(was||!q||!sess||!sess.done||S.tuOff||!ALLOW.includes(sess.kind))return;T.q=q;T.ok=i>=0&&q.opts&&q.opts[i]===q.a;const fb=document.getElementById('fb');if(!fb||fb.querySelector('.tubar'))return;
   const h=`<div class="tubar"><button class="chip" onclick="tuSimp()">${esc(tx('simp'))}</button><button class="chip tumore" onclick="tuMore()">${esc(tx('more'))}</button><button class="chip" onclick="tuMap()">${esc(tx('map'))}</button></div>`;
   const bar=fb.querySelector('.bar');if(bar)bar.insertAdjacentHTML('beforebegin',h);else fb.insertAdjacentHTML('beforeend',h)}catch(e){}};
 /* comutator în Zona părinților */
 const _par=parents;parents=function(m){_par.apply(this,arguments);try{const anchor=[...document.querySelectorAll('.card.mt')].pop();if(!anchor)return;
  anchor.insertAdjacentHTML('afterend',`<div class="card mt"><h2 style="margin:0 0 6px">🦉 ${esc(tx('par'))}</h2><div class="chips"><button class="chip ${!S.tuOff?'on':''}" onclick="S.tuOff=false;save();parents()">✅</button><button class="chip ${S.tuOff?'on':''}" onclick="S.tuOff=true;save();parents()">⛔</button></div></div>`)}catch(e){}};
}catch(e){}})();

/* Claude 2026-12-05 – „Activități”: Ceasul și calendarul, Logică (labirint, sudoku, intrusul, ce urmează), Emoții și respirație,
   Scriere cu degetul, Forme (unește punctele). Totul se generează pe telefon, fără internet, în 8 limbi. */
(function(){try{
 if(typeof show!=='function'||typeof backBar!=='function')return;
 const K='t sub clock clockq cal after before mafter week logic maze mazeh sudoku sudh odd oddq seq emo emoq breathe inhale exhale write writeh clear check shapes shapeh shapeq good again res more tryagain'.split(' ');
 const L={
 ro:['Activități','Ceas · Logică · Emoții · Scriere · Forme','Ceasul și calendarul','Ce oră arată ceasul?','Calendarul','Ce zi vine după {d}?','Ce zi este înainte de {d}?','Ce lună vine după {m}?','Câte zile are o săptămână?','Logică','Labirint','Du-l pe Pico la steluță ⭐','Sudoku','Pe fiecare rând, coloană și pătrat: toate cele 4, o singură dată. Atinge căsuțele goale.','Intrusul','Care nu se potrivește?','Ce urmează?','Emoții','Cum se simte?','Respirăm împreună','Inspiră…','Expiră…','Scriere','Urmărește cu degetul','Șterge','Gata','Forme','Unește punctele în ordine: 1, 2, 3…','Ce formă ai desenat?','Bravo!','Încă o dată','Rezultat','Mai multe','Mai încearcă!'],
 it:['Attività','Orologio · Logica · Emozioni · Scrittura · Forme','Orologio e calendario','Che ore segna l’orologio?','Il calendario','Che giorno viene dopo {d}?','Che giorno viene prima di {d}?','Che mese viene dopo {m}?','Quanti giorni ha una settimana?','Logica','Labirinto','Porta Pico alla stellina ⭐','Sudoku','In ogni riga, colonna e quadrato: tutti e 4, una volta sola. Tocca le caselle vuote.','L’intruso','Quale non c’entra?','Che cosa viene dopo?','Emozioni','Come si sente?','Respiriamo insieme','Inspira…','Espira…','Scrittura','Ripassa con il dito','Cancella','Fatto','Forme','Unisci i puntini in ordine: 1, 2, 3…','Che forma hai disegnato?','Bravo!','Ancora','Risultato','Altro','Riprova!'],
 en:['Activities','Clock · Logic · Feelings · Writing · Shapes','Clock and calendar','What time does the clock show?','The calendar','Which day comes after {d}?','Which day comes before {d}?','Which month comes after {m}?','How many days are in a week?','Logic','Maze','Take Pico to the star ⭐','Sudoku','Every row, column and square has all 4, just once. Tap the empty boxes.','Odd one out','Which one doesn’t belong?','What comes next?','Feelings','How does it feel?','Let’s breathe together','Breathe in…','Breathe out…','Writing','Trace it with your finger','Clear','Done','Shapes','Join the dots in order: 1, 2, 3…','Which shape did you draw?','Well done!','Again','Result','More','Try again!'],
 es:['Actividades','Reloj · Lógica · Emociones · Escritura · Formas','Reloj y calendario','¿Qué hora marca el reloj?','El calendario','¿Qué día viene después del {d}?','¿Qué día va antes del {d}?','¿Qué mes viene después de {m}?','¿Cuántos días tiene una semana?','Lógica','Laberinto','Lleva a Pico hasta la estrella ⭐','Sudoku','En cada fila, columna y cuadrado: los 4, una sola vez. Toca las casillas vacías.','El intruso','¿Cuál no encaja?','¿Qué viene después?','Emociones','¿Cómo se siente?','Respiramos juntos','Inspira…','Espira…','Escritura','Repasa con el dedo','Borrar','Listo','Formas','Une los puntos en orden: 1, 2, 3…','¿Qué forma has dibujado?','¡Muy bien!','Otra vez','Resultado','Más','¡Inténtalo otra vez!'],
 fr:['Activités','Horloge · Logique · Émotions · Écriture · Formes','L’horloge et le calendrier','Quelle heure indique l’horloge ?','Le calendrier','Quel jour vient après {d} ?','Quel jour vient avant {d} ?','Quel mois vient après {m} ?','Combien de jours a une semaine ?','Logique','Labyrinthe','Amène Pico jusqu’à l’étoile ⭐','Sudoku','Chaque ligne, colonne et carré contient les 4, une seule fois. Touche les cases vides.','L’intrus','Lequel ne va pas avec les autres ?','Qu’est-ce qui vient ensuite ?','Émotions','Comment se sent-il ?','Respirons ensemble','Inspire…','Expire…','Écriture','Repasse avec le doigt','Effacer','Fini','Formes','Relie les points dans l’ordre : 1, 2, 3…','Quelle forme as-tu dessinée ?','Bravo !','Encore','Résultat','Plus','Essaie encore !'],
 de:['Aktivitäten','Uhr · Logik · Gefühle · Schreiben · Formen','Uhr und Kalender','Wie spät ist es auf der Uhr?','Der Kalender','Welcher Tag kommt nach {d}?','Welcher Tag kommt vor {d}?','Welcher Monat kommt nach {m}?','Wie viele Tage hat eine Woche?','Logik','Labyrinth','Bring Pico zum Stern ⭐','Sudoku','In jeder Zeile, Spalte und jedem Quadrat: alle 4, nur einmal. Tippe auf die leeren Felder.','Was passt nicht?','Was gehört nicht dazu?','Was kommt als Nächstes?','Gefühle','Wie fühlt es sich?','Wir atmen zusammen','Einatmen…','Ausatmen…','Schreiben','Fahre mit dem Finger nach','Löschen','Fertig','Formen','Verbinde die Punkte der Reihe nach: 1, 2, 3…','Welche Form hast du gezeichnet?','Super!','Noch einmal','Ergebnis','Mehr','Versuch es noch einmal!'],
 nb:['Aktiviteter','Klokke · Logikk · Følelser · Skriving · Former','Klokke og kalender','Hva viser klokka?','Kalenderen','Hvilken dag kommer etter {d}?','Hvilken dag kommer før {d}?','Hvilken måned kommer etter {m}?','Hvor mange dager har en uke?','Logikk','Labyrint','Få Pico til stjernen ⭐','Sudoku','Hver rad, kolonne og rute har alle 4, bare én gang. Trykk på de tomme rutene.','Hvem passer ikke?','Hvilken passer ikke inn?','Hva kommer så?','Følelser','Hvordan føler den seg?','Vi puster sammen','Pust inn…','Pust ut…','Skriving','Følg med fingeren','Visk ut','Ferdig','Former','Koble prikkene i rekkefølge: 1, 2, 3…','Hvilken form tegnet du?','Bra!','En gang til','Resultat','Mer','Prøv igjen!'],
 pl:['Zajęcia','Zegar · Logika · Emocje · Pisanie · Kształty','Zegar i kalendarz','Którą godzinę pokazuje zegar?','Kalendarz','Jaki dzień jest po: {d}?','Jaki dzień jest przed: {d}?','Jaki miesiąc jest po: {m}?','Ile dni ma tydzień?','Logika','Labirynt','Zaprowadź Pico do gwiazdki ⭐','Sudoku','W każdym wierszu, kolumnie i kwadracie: wszystkie 4, tylko raz. Dotknij pustych pól.','Co nie pasuje?','Co nie pasuje do reszty?','Co będzie dalej?','Emocje','Jak się czuje?','Oddychamy razem','Wdech…','Wydech…','Pisanie','Obrysuj palcem','Wyczyść','Gotowe','Kształty','Połącz kropki po kolei: 1, 2, 3…','Jaki kształt narysowałeś?','Brawo!','Jeszcze raz','Wynik','Więcej','Spróbuj jeszcze raz!']};
 const tx=(k,o)=>{const a=L[S.lang||LC]||L[LC]||L.en;let s=a[K.indexOf(k)]||L.en[K.indexOf(k)];if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
 const LOC={ro:'ro-RO',it:'it-IT',en:'en-GB',es:'es-ES',fr:'fr-FR',de:'de-DE',nb:'nb-NO',pl:'pl-PL'};
 const loc=()=>LOC[S.lang||LC]||'en-GB';
 const cls=()=>S.cls|0;
 const ok=()=>{try{sOk()}catch(e){try{tone([[660,.08],[880,.12]])}catch(x){}}};
 const ko=()=>{try{sKo()}catch(e){try{tone([[300,.15]],'sawtooth')}catch(x){}}};
 const star=n=>{try{addStars(n)}catch(e){S.stars=(S.stars||0)+n;save()}};
 const say=x=>{try{speak(x)}catch(e){}};
 try{const st=document.createElement('style');st.textContent=`.acgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.actile{border:0;border-radius:18px;padding:14px 8px;background:var(--card,#fff);box-shadow:0 3px 0 rgba(0,0,0,.08);font-size:16px;font-weight:700}.actile span{display:block;font-size:40px}
.mz{display:grid;margin:8px auto;background:#fff;border:3px solid #333;touch-action:none}.mz div{box-sizing:border-box;border-color:#333;border-style:solid;display:flex;align-items:center;justify-content:center}
.sdk{display:grid;grid-template-columns:repeat(4,1fr);gap:0;max-width:300px;margin:8px auto;border:3px solid #333}.sdk button{aspect-ratio:1;font-size:30px;border:1px solid #bbb;background:#fff;padding:0}.sdk button.fx{background:#eef;font-weight:800}.sdk button.bad{background:#fdd}
.brc{width:120px;height:120px;border-radius:50%;margin:30px auto;background:radial-gradient(circle,#8ecae6,#219ebc);transition:transform 4s ease-in-out}
.trc{touch-action:none;background:#fff;border-radius:16px;display:block;margin:8px auto;max-width:100%}`;document.head.appendChild(st)}catch(e){}
 const back=f=>backBar('🧩 '+tx('t'),f||'acHome()');
 const SCR=new Set(['ach','acq','acmz','acsd','acbr','acwr','acsh']);
 const _ob=window.onBack;window.onBack=function(){if(screen==='ach'){home();return true}if(SCR.has(screen)){acHome();return true}return _ob?_ob():false};

 window.acHome=function(){const T=[['🕒','clock','acClock()'],['🧠','logic','acLogic()'],['😊','emo','acEmo()'],['✍️','write','acWrite()'],['🔺','shapes','acShapes()'],['🌬️','breathe','acBreath()']];
  show(backBar('🧩 '+tx('t'),'home()')+`<div class="acgrid">${T.map(([e,k,f])=>`<button class="actile" onclick="${f}"><span>${e}</span>${esc(tx(k))}</button>`).join('')}</div>`,'ach')};

 /* ---------- quiz generic cu 4 variante ---------- */
 let QZ=null;
 function quiz(title,qs,again){QZ={title,qs,i:0,sc:0,again};qShow()}
 function qShow(){const q=QZ.qs[QZ.i];if(!q){const n=QZ.qs.length;star(QZ.sc);if(QZ.sc===n)try{confetti(20)}catch(e){}
   show(back()+`<div class="card center"><div class="lbl" style="margin-top:0">${esc(tx('res'))}</div><div style="font-size:44px;font-weight:800">${QZ.sc} / ${n}</div><div style="font-size:30px">${QZ.sc===n?'🏆':QZ.sc>=n*.7?'🌟':'💪'}</div><div class="note">⭐ +${QZ.sc}</div></div><div class="bar"><button class="big pri" onclick="${QZ.again}">🔁 ${esc(tx('again'))}</button></div>`,'acq');return}
  show(back()+`<div class="note center">${QZ.i+1} / ${QZ.qs.length}</div><div class="card center">${q.vis||''}<div style="font-size:24px;font-weight:800;margin:10px 0">${esc(q.q)}</div><div class="grid2">${q.o.map((x,i)=>`<button class="big acopt" style="font-size:${q.big?40:22}px" onclick="acAns(${i})">${esc(x)}</button>`).join('')}</div><div id="acfb"></div></div>`,'acq')}
 window.acAns=function(i){const q=QZ.qs[QZ.i];const b=[...document.querySelectorAll('.acopt')];b.forEach(x=>x.disabled=true);const good=q.o[i]===q.a;
  if(good){QZ.sc++;ok();b[i].classList.add('ok')}else{ko();b[i].classList.add('ko');const c=q.o.indexOf(q.a);if(b[c])b[c].classList.add('ok')}
  const fb=document.getElementById('acfb');QZ.i++;
  /* după greșeală sau explicație: nu trece singur mai departe; copilul apasă când a terminat de citit/ascultat */
  if(!good||q.x){if(fb)fb.innerHTML=(q.x?`<div class="note" style="margin-top:8px">💡 ${esc(q.x)}</div>`:'')+`<div class="bar"><button class="big pri" onclick="acNext()">${esc(t('next_btn'))}</button></div>`;return}
  setTimeout(qShow,900)};
 window.acNext=()=>qShow();
 const opts=(a,pool)=>shuffle([a].concat(shuffle(pool.filter(x=>x!==a)).slice(0,3)));

 /* ---------- ceasul ---------- */
 function clockSVG(h,m){const ha=((h%12)+m/60)*30,ma=m*6;const tick=[...Array(12)].map((_,i)=>{const a=i*30*Math.PI/180;return `<text x="${100+78*Math.sin(a)}" y="${106-78*Math.cos(a)}" font-size="16" font-weight="700" text-anchor="middle">${i||12}</text>`}).join('');
  return `<svg viewBox="0 0 200 200" width="190" height="190" style="display:block;margin:0 auto"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#333" stroke-width="5"/>${tick}<line x1="100" y1="100" x2="${100+45*Math.sin(ha*Math.PI/180)}" y2="${100-45*Math.cos(ha*Math.PI/180)}" stroke="#333" stroke-width="8" stroke-linecap="round"/><line x1="100" y1="100" x2="${100+68*Math.sin(ma*Math.PI/180)}" y2="${100-68*Math.cos(ma*Math.PI/180)}" stroke="#e63946" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="#333"/></svg>`}
 const hm=(h,m)=>h+':'+String(m).padStart(2,'0');
 function clockQ(){const c=cls();const step=c<=1?60:c===2?30:c===3?15:5;const h=R(1,12),m=step===60?0:R(0,60/step-1)*step;const a=hm(h,m);
  const pool=new Set();while(pool.size<8){const dh=R(1,12),dm=step===60?0:R(0,60/step-1)*step;pool.add(hm(dh,dm))}pool.add(hm(m?Math.floor(m/5)%12||12:h,h*5%60));
  return{q:tx('clockq'),vis:clockSVG(h,m),a,o:opts(a,[...pool])}}
 function calQ(){const dn=[...Array(7)].map((_,i)=>new Intl.DateTimeFormat(loc(),{weekday:'long'}).format(new Date(2024,0,1+i)));const mn=[...Array(12)].map((_,i)=>new Intl.DateTimeFormat(loc(),{month:'long'}).format(new Date(2024,i,15)));
  const k=R(0,3);if(k===0){const i=R(0,6);return{q:tx('after',{d:dn[i]}),vis:'<div style="font-size:44px">📅</div>',a:dn[(i+1)%7],o:opts(dn[(i+1)%7],dn)}}
  if(k===1){const i=R(0,6);return{q:tx('before',{d:dn[i]}),vis:'<div style="font-size:44px">📅</div>',a:dn[(i+6)%7],o:opts(dn[(i+6)%7],dn)}}
  if(k===2&&cls()>=1){const i=R(0,11);return{q:tx('mafter',{m:mn[i]}),vis:'<div style="font-size:44px">🗓️</div>',a:mn[(i+1)%12],o:opts(mn[(i+1)%12],mn)}}
  return{q:tx('week'),vis:'<div style="font-size:44px">📅</div>',a:'7',o:opts('7',['5','6','8','10','12'])}}
 window.acClock=function(){const qs=[...Array(cls()<1?6:10)].map((_,i)=>i%3===2&&cls()>=1?calQ():clockQ());quiz(tx('clock'),qs,'acClock()')};

 /* ---------- logică ---------- */
 window.acLogic=function(){show(back()+`<div class="acgrid"><button class="actile" onclick="acMaze()"><span>🌀</span>${esc(tx('maze'))}</button>${cls()>=1?`<button class="actile" onclick="acSudoku()"><span>🔢</span>${esc(tx('sudoku'))}</button>`:''}<button class="actile" onclick="acOdd()"><span>🔍</span>${esc(tx('odd'))}</button><button class="actile" onclick="acSeq()"><span>➡️</span>${esc(tx('seq'))}</button></div>`,'ach')};
 const CAT=[['🐶','🐱','🐭','🐰','🦊','🐻','🐼','🐨','🐯','🦁'],['🍎','🍌','🍇','🍓','🍒','🍐','🍑','🍍','🥝','🍋'],['🚗','🚕','🚌','🚓','🚑','🚒','🚜','🚲','🛵','🚂'],['⚽','🏀','🏈','⚾','🎾','🏐','🏓','🏸'],['🥕','🥦','🌽','🥒','🍆','🥔','🧅','🫑'],['🌲','🌵','🌴','🌳','🌻','🌷','🌹','🍀']];
 window.acOdd=function(){const qs=[...Array(8)].map(()=>{const [A,B]=shuffle(CAT.slice());const g=shuffle(A.slice()).slice(0,3);const x=pick(B);return{q:tx('oddq'),a:x,o:shuffle(g.concat([x])),big:1}});quiz(tx('odd'),qs,'acOdd()')};
 function seqQ(){const c=cls();const k=c<=1?R(0,1):R(0,3);
  if(k===0){const s=shuffle(pick(CAT).slice()).slice(0,2);const pat=[0,1,0,1,0,1];return{q:tx('seq'),vis:`<div style="font-size:36px">${pat.map(i=>s[i]).join(' ')} ❓</div>`,a:s[0],o:opts(s[0],s.concat(pick(CAT).slice(0,4))),big:1}}
  if(k===1){const s=shuffle(pick(CAT).slice()).slice(0,3);const pat=[0,1,2,0,1,2,0,1];return{q:tx('seq'),vis:`<div style="font-size:32px">${pat.map(i=>s[i]).join(' ')} ❓</div>`,a:s[2],o:opts(s[2],s.concat(pick(CAT).slice(0,4))),big:1}}
  const d=c<=2?R(1,3):R(2,10),st=R(0,20),neg=c>=3&&Math.random()<.3;const ns=[...Array(4)].map((_,i)=>neg?st+40-i*d:st+i*d);const a=String(neg?st+40-4*d:st+4*d);
  return{q:tx('seq'),vis:`<div style="font-size:30px;font-weight:800">${ns.join(', ')}, ?</div>`,a,o:opts(a,[+a+1,+a-1,+a+d,+a-d,+a+2].map(String))}}
 window.acSeq=function(){quiz(tx('seq'),[...Array(8)].map(seqQ),'acSeq()')};
 /* labirint */
 let MZ=null;
 window.acMaze=function(){const n=Math.min(10,5+Math.floor(cls()/2));const W=[...Array(n*n)].map(()=>[1,1,1,1]);const vis=new Set([0]);const st=[0];
  while(st.length){const c=st[st.length-1],x=c%n,y=Math.floor(c/n);const nb=[[0,-1,0,2],[1,0,1,3],[0,1,2,0],[-1,0,3,1]].filter(([dx,dy])=>{const X=x+dx,Y=y+dy;return X>=0&&Y>=0&&X<n&&Y<n&&!vis.has(Y*n+X)});
   if(!nb.length){st.pop();continue}const [dx,dy,w,o]=pick(nb);const nc=(y+dy)*n+x+dx;W[c][w]=0;W[nc][o]=0;vis.add(nc);st.push(nc)}
  MZ={n,W,p:0};mzDraw()};
 function mzDraw(){const {n,W,p}=MZ;const sz=Math.floor(Math.min(320,innerWidth-40)/n);
  const cells=W.map((w,i)=>`<div style="width:${sz}px;height:${sz}px;border-width:${w[0]?2:0}px ${w[1]?2:0}px ${w[2]?2:0}px ${w[3]?2:0}px;font-size:${sz*.7}px">${i===p?'🤖':i===n*n-1?'⭐':''}</div>`).join('');
  show(back('acLogic()')+`<div class="note center">${esc(tx('mazeh'))}</div><div class="mz" id="mz" style="grid-template-columns:repeat(${n},${sz}px);width:${sz*n+6}px">${cells}</div>
  <div style="display:grid;grid-template-columns:repeat(3,70px);gap:6px;justify-content:center"><span></span><button class="big" onclick="mzGo(0)">⬆️</button><span></span><button class="big" onclick="mzGo(3)">⬅️</button><button class="big" onclick="mzGo(2)">⬇️</button><button class="big" onclick="mzGo(1)">➡️</button></div>`,'acmz');
  const el=document.getElementById('mz');let sx=0,sy=0;el.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
  el.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;mzGo(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0))})}
 window.mzGo=function(d){const {n,W}=MZ;if(W[MZ.p][d]){ko();return}const x=MZ.p%n,y=Math.floor(MZ.p/n);MZ.p=[(y-1)*n+x,y*n+x+1,(y+1)*n+x,y*n+x-1][d];try{tone([[520,.04]])}catch(e){}
  if(MZ.p===n*n-1){mzDraw();ok();star(3);try{confetti(20)}catch(e){}setTimeout(()=>{show(back('acLogic()')+`<div class="card center"><div style="font-size:60px">🏆</div><h2>${esc(tx('good'))}</h2><div class="note">⭐ +3</div></div><div class="bar"><button class="big pri" onclick="acMaze()">🔁 ${esc(tx('again'))}</button></div>`,'acmz')},700);return}mzDraw()};
 /* sudoku 4×4 */
 let SD=null;
 window.acSudoku=function(){let g=[[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]];const p=shuffle([1,2,3,4]);g=g.map(r=>r.map(v=>p[v-1]));
  if(Math.random()<.5)g=[g[1],g[0],g[2],g[3]];if(Math.random()<.5)g=[g[2],g[3],g[0],g[1]];if(Math.random()<.5)g=g[0].map((_,c)=>g.map(r=>r[c]));
  const sym=cls()<=2?['','🍎','🍌','🍇','🍓']:['','1','2','3','4'];const holes=new Set(shuffle([...Array(16).keys()]).slice(0,cls()<=1?5:cls()<=3?7:9));
  SD={g,sym,cur:[].concat(...g).map((v,i)=>holes.has(i)?0:v),fx:[].concat(...g).map((v,i)=>!holes.has(i))};sdDraw()};
 function sdDraw(bad){const {cur,fx,sym}=SD;show(back('acLogic()')+`<div class="note center">${esc(tx('sudh'))}</div><div class="sdk">${cur.map((v,i)=>{const r=Math.floor(i/4),c=i%4;const bw=`border-right-width:${c===1?3:1}px;border-bottom-width:${r===1?3:1}px;border-color:#333 ${c===1?'#333':'#bbb'} ${r===1?'#333':'#bbb'} #bbb`;return `<button class="${fx[i]?'fx':''} ${bad&&bad.has(i)?'bad':''}" style="${bw}" ${fx[i]?'disabled':''} onclick="sdTap(${i})">${sym[v]}</button>`}).join('')}</div><div class="bar"><button class="big pri" onclick="sdCheck()">✔️ ${esc(tx('check'))}</button></div>`,'acsd')}
 window.sdTap=i=>{SD.cur[i]=(SD.cur[i]+1)%5;try{tone([[600,.03]])}catch(e){}sdDraw()};
 window.sdCheck=function(){const sol=[].concat(...SD.g);const bad=new Set(SD.cur.map((v,i)=>v!==sol[i]?i:-1).filter(i=>i>=0));if(!bad.size){ok();star(3);try{confetti(20)}catch(e){}
   show(back('acLogic()')+`<div class="card center"><div style="font-size:60px">🏆</div><h2>${esc(tx('good'))}</h2><div class="note">⭐ +3</div></div><div class="bar"><button class="big pri" onclick="acSudoku()">🔁 ${esc(tx('again'))}</button></div>`,'acsd')}else{ko();sdDraw(bad);try{toast(tx('tryagain'))}catch(e){}}};

 /* ---------- emoții ---------- */
 const EMO={ro:['bucuros','trist','furios','speriat','surprins','obosit'],it:['felice','triste','arrabbiato','spaventato','sorpreso','stanco'],en:['happy','sad','angry','scared','surprised','tired'],es:['contento','triste','enfadado','asustado','sorprendido','cansado'],fr:['joyeux','triste','en colère','effrayé','surpris','fatigué'],de:['fröhlich','traurig','wütend','ängstlich','überrascht','müde'],nb:['glad','lei seg','sint','redd','overrasket','trøtt'],pl:['wesoły','smutny','zły','przestraszony','zaskoczony','zmęczony']};
 const FACES=[['😀','😄','🥳','😊'],['😢','😞','😭','🥺'],['😠','😡','😤'],['😨','😱','😰'],['😲','😮','🤯'],['😴','🥱','😪']];
 const SCEN={ro:[['Ești furios. Ce te ajută?','Respir adânc de 3 ori',['Lovesc pe cineva','Arunc jucăriile','Țip la toți']],['Ești trist. Ce te ajută?','Vorbesc cu cineva drag',['Nu spun nimănui nimic','Rup desenele','Mă supăr pe toți']],['Ți-e frică de ceva. Ce te ajută?','Spun unui adult de încredere',['Păstrez secretul','Fug fără să spun nimic','Mă prefac că nu e nimic']],['Un prieten e trist. Ce poți face?','Îl întreb ce s-a întâmplat',['Râd de el','Plec fără să zic nimic','Îi iau jucăria']]],
  it:[['Sei arrabbiato. Che cosa ti aiuta?','Respiro profondamente 3 volte',['Picchio qualcuno','Lancio i giocattoli','Urlo contro tutti']],['Sei triste. Che cosa ti aiuta?','Parlo con una persona cara',['Non lo dico a nessuno','Strappo i disegni','Me la prendo con tutti']],['Hai paura di qualcosa. Che cosa ti aiuta?','Lo dico a un adulto di fiducia',['Tengo il segreto','Scappo senza dire niente','Faccio finta di niente']],['Un amico è triste. Che cosa puoi fare?','Gli chiedo che cosa è successo',['Lo prendo in giro','Me ne vado senza dire niente','Gli prendo il gioco']]],
  en:[['You feel angry. What helps?','I take 3 deep breaths',['I hit someone','I throw my toys','I shout at everyone']],['You feel sad. What helps?','I talk to someone I love',['I tell nobody anything','I tear up my drawings','I get cross with everyone']],['You are scared of something. What helps?','I tell an adult I trust',['I keep it a secret','I run away without saying anything','I pretend nothing is wrong']],['A friend is sad. What can you do?','I ask what happened',['I laugh at them','I walk away without a word','I take their toy']]],
  es:[['Estás enfadado. ¿Qué te ayuda?','Respiro hondo 3 veces',['Pego a alguien','Tiro los juguetes','Grito a todos']],['Estás triste. ¿Qué te ayuda?','Hablo con alguien querido',['No se lo cuento a nadie','Rompo los dibujos','Me enfado con todos']],['Tienes miedo de algo. ¿Qué te ayuda?','Se lo cuento a un adulto de confianza',['Guardo el secreto','Huyo sin decir nada','Hago como si nada']],['Un amigo está triste. ¿Qué puedes hacer?','Le pregunto qué ha pasado',['Me río de él','Me voy sin decir nada','Le quito el juguete']]],
  fr:[['Tu es en colère. Qu’est-ce qui t’aide ?','Je respire profondément 3 fois',['Je tape quelqu’un','Je lance mes jouets','Je crie sur tout le monde']],['Tu es triste. Qu’est-ce qui t’aide ?','Je parle à quelqu’un que j’aime',['Je ne dis rien à personne','Je déchire mes dessins','Je m’énerve contre tout le monde']],['Tu as peur de quelque chose. Qu’est-ce qui t’aide ?','Je le dis à un adulte de confiance',['Je garde le secret','Je m’enfuis sans rien dire','Je fais comme si de rien n’était']],['Un ami est triste. Que peux-tu faire ?','Je lui demande ce qui s’est passé',['Je me moque de lui','Je pars sans rien dire','Je lui prends son jouet']]],
  de:[['Du bist wütend. Was hilft dir?','Ich atme 3-mal tief durch',['Ich haue jemanden','Ich werfe Spielsachen','Ich schreie alle an']],['Du bist traurig. Was hilft dir?','Ich rede mit jemandem, den ich mag',['Ich sage niemandem etwas','Ich zerreiße meine Bilder','Ich bin auf alle böse']],['Du hast vor etwas Angst. Was hilft dir?','Ich erzähle es einem Erwachsenen, dem ich vertraue',['Ich behalte es als Geheimnis','Ich laufe weg, ohne etwas zu sagen','Ich tue so, als wäre nichts']],['Ein Freund ist traurig. Was kannst du tun?','Ich frage, was passiert ist',['Ich lache ihn aus','Ich gehe ohne ein Wort weg','Ich nehme ihm das Spielzeug weg']]],
  nb:[['Du er sint. Hva hjelper?','Jeg puster dypt 3 ganger',['Jeg slår noen','Jeg kaster lekene','Jeg roper til alle']],['Du er lei deg. Hva hjelper?','Jeg snakker med noen jeg er glad i',['Jeg sier ingenting til noen','Jeg river i stykker tegningene','Jeg blir sur på alle']],['Du er redd for noe. Hva hjelper?','Jeg forteller det til en voksen jeg stoler på',['Jeg holder det hemmelig','Jeg løper vekk uten å si noe','Jeg later som ingenting']],['En venn er lei seg. Hva kan du gjøre?','Jeg spør hva som har skjedd',['Jeg ler av vennen','Jeg går uten å si noe','Jeg tar leken fra vennen']]],
  pl:[['Jesteś zły. Co ci pomaga?','Biorę 3 głębokie oddechy',['Biję kogoś','Rzucam zabawkami','Krzyczę na wszystkich']],['Jest ci smutno. Co ci pomaga?','Rozmawiam z kimś bliskim',['Nikomu nic nie mówię','Drę rysunki','Złoszczę się na wszystkich']],['Boisz się czegoś. Co ci pomaga?','Mówię o tym zaufanemu dorosłemu',['Trzymam to w tajemnicy','Uciekam bez słowa','Udaję, że nic się nie stało']],['Przyjaciel jest smutny. Co możesz zrobić?','Pytam, co się stało',['Śmieję się z niego','Odchodzę bez słowa','Zabieram mu zabawkę']]]};
 window.acEmo=function(){const N=EMO[S.lang||LC]||EMO.en,Sc=SCEN[S.lang||LC]||SCEN.en;
  const qs=shuffle([0,1,2,3,4,5]).slice(0,5).map(i=>({q:tx('emoq'),vis:`<div style="font-size:90px">${pick(FACES[i])}</div>`,a:N[i],o:opts(N[i],N)}));
  shuffle(Sc.slice()).slice(0,3).forEach(([q,a,w])=>qs.push({q,a,o:shuffle([a].concat(w)),vis:'<div style="font-size:50px">💭</div>'}));
  quiz(tx('emo'),qs,'acEmo()')};
 let BR=null;
 window.acBreath=function(){clearInterval(BR);let n=0;show(back()+`<div class="card center"><h2>${esc(tx('breathe'))}</h2><div class="brc" id="brc"></div><div id="brt" style="font-size:26px;font-weight:800">${esc(tx('inhale'))}</div><div class="note" id="brn">1 / 6</div></div>`,'acbr');
  const step=()=>{const c=document.getElementById('brc');if(!c||screen!=='acbr'){clearInterval(BR);return}const inh=n%2===0;c.style.transform=inh?'scale(1.9)':'scale(1)';document.getElementById('brt').textContent=tx(inh?'inhale':'exhale');say(tx(inh?'inhale':'exhale'));
   document.getElementById('brn').textContent=Math.floor(n/2)+1+' / 6';n++;if(n>12){clearInterval(BR);star(2);document.getElementById('brt').textContent='😌 '+tx('good');document.getElementById('brn').textContent='⭐ +2'}};
  setTimeout(step,300);BR=setInterval(step,4200)};

 /* ---------- scriere cu degetul ---------- */
 const ALPH={ro:'AĂÂBCDEFGHIÎJKLMNOPRSȘTȚUVXZ',it:'ABCDEFGHILMNOPQRSTUVZ',en:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',es:'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ',fr:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',de:'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ',nb:'ABCDEFGHIJKLMNOPRSTUVYÆØÅ',pl:'AĄBCĆDEĘFGHIJKLŁMNŃOÓPRSŚTUWYZŹŻ'};
 let WR={set:'A',i:0};
 window.acWrite=function(set){if(set)WR={set,i:0};const s=wrList();const ch=s[WR.i%s.length];
  show(back()+`<div class="chips" style="justify-content:center">${['A','a','1'].map(x=>`<button class="chip ${WR.set===x?'on':''}" onclick="acWrite('${x}')">${x==='A'?'ABC':x==='a'?'abc':'123'}</button>`).join('')}</div><div class="note center">${esc(tx('writeh'))}</div>
  <canvas id="trc" class="trc" width="300" height="300"></canvas><div class="bar"><button class="big" onclick="acWrite()">🧽 ${esc(tx('clear'))}</button><button class="big pri" onclick="wrCheck()">✔️ ${esc(tx('check'))}</button></div>`,'acwr');wrSetup(ch)};
 function wrList(){const A=ALPH[S.lang||LC]||ALPH.en;return WR.set==='1'?'0123456789':WR.set==='a'?A.toLocaleLowerCase(loc()):A}
 let WC=null;
 function wrSetup(ch){const c=document.getElementById('trc');const g=c.getContext('2d');const font='bold 230px "Comic Sans MS","Nunito",sans-serif';
  g.fillStyle='#fff';g.fillRect(0,0,300,300);g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#d9d9e8';g.fillText(ch,150,160);
  g.setLineDash([6,8]);g.strokeStyle='#9aa0c0';g.lineWidth=2;g.strokeText(ch,150,160);g.setLineDash([]);
  const m=document.createElement('canvas');m.width=m.height=300;const mg=m.getContext('2d');mg.font=font;mg.textAlign='center';mg.textBaseline='middle';mg.fillStyle='#000';mg.fillText(ch,150,160);
  const md=document.createElement('canvas');md.width=md.height=300;const dg=md.getContext('2d');dg.font=font;dg.textAlign='center';dg.textBaseline='middle';dg.strokeStyle='#000';dg.lineWidth=40;dg.lineJoin='round';dg.strokeText(ch,150,160);dg.fillText(ch,150,160);
  const ink=document.createElement('canvas');ink.width=ink.height=300;const ig=ink.getContext('2d');ig.strokeStyle='#000';ig.lineWidth=26;ig.lineCap=ig.lineJoin='round';
  WC={c,g,m:mg.getImageData(0,0,300,300).data,d:dg.getImageData(0,0,300,300).data,ig,ch};let last=null;
  const pos=e=>{const r=c.getBoundingClientRect();const p=e.touches?e.touches[0]:e;return[(p.clientX-r.left)*300/r.width,(p.clientY-r.top)*300/r.height]};
  const draw=p=>{for(const [G,col,w] of [[g,'#ff7b00',22],[ig,'#000',26]]){G.strokeStyle=col;G.lineWidth=w;G.lineCap=G.lineJoin='round';G.beginPath();G.moveTo(...(last||p));G.lineTo(...p);G.stroke()}last=p};
  c.addEventListener('pointerdown',e=>{e.preventDefault();last=null;draw(pos(e));c.setPointerCapture&&c.setPointerCapture(e.pointerId)});
  c.addEventListener('pointermove',e=>{if(last&&e.buttons)draw(pos(e))});c.addEventListener('pointerup',()=>{last=null});
  say(ch)}
 window.wrCheck=function(){if(!WC)return;const ink=WC.ig.getImageData(0,0,300,300).data;let tot=0,cov=0,inkn=0,out=0;
  for(let i=3;i<ink.length;i+=4){const L1=WC.m[i]>100,I=ink[i]>100;if(L1){tot++;if(I)cov++}if(I){inkn++;if(WC.d[i]<100)out++}}
  const good=tot&&cov/tot>=.55&&inkn&&out/inkn<.35;if(good){ok();star(1);try{confetti(10)}catch(e){}try{toast('⭐ '+tx('good'))}catch(e){}WR.i++;setTimeout(()=>acWrite(),900)}else{ko();try{toast(tx('tryagain'))}catch(e){}}};

 /* ---------- forme: unește punctele ---------- */
 const SHN={ro:['triunghi','pătrat','dreptunghi','romb','pentagon','hexagon','stea'],it:['triangolo','quadrato','rettangolo','rombo','pentagono','esagono','stella'],en:['triangle','square','rectangle','rhombus','pentagon','hexagon','star'],es:['triángulo','cuadrado','rectángulo','rombo','pentágono','hexágono','estrella'],fr:['triangle','carré','rectangle','losange','pentagone','hexagone','étoile'],de:['Dreieck','Quadrat','Rechteck','Raute','Fünfeck','Sechseck','Stern'],nb:['trekant','kvadrat','rektangel','rombe','femkant','sekskant','stjerne'],pl:['trójkąt','kwadrat','prostokąt','romb','pięciokąt','sześciokąt','gwiazda']};
 function shapePts(k){const C=150;const poly=(n,r,rot)=>[...Array(n)].map((_,i)=>{const a=rot+i*2*Math.PI/n;return[C+r*Math.cos(a),C+r*Math.sin(a)]});
  if(k===0)return poly(3,110,-Math.PI/2);if(k===1)return[[60,60],[240,60],[240,240],[60,240]];if(k===2)return[[30,90],[270,90],[270,210],[30,210]];if(k===3)return[[150,30],[250,150],[150,270],[50,150]];
  if(k===4)return poly(5,115,-Math.PI/2);if(k===5)return poly(6,115,0);return[...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?50:120;return[C+r*Math.cos(a),C+r*Math.sin(a)]})}
 let SH=null;
 window.acShapes=function(){const max=cls()<=1?4:cls()<=3?6:7;const k=R(0,max-1);const P=shapePts(k);SH={k,P,n:0};shDraw()};
 function shDraw(){const {P,n}=SH;const lines=P.slice(0,n).map((p,i)=>i?`<line x1="${P[i-1][0]}" y1="${P[i-1][1]}" x2="${p[0]}" y2="${p[1]}" stroke="#ff7b00" stroke-width="7" stroke-linecap="round"/>`:'').join('')+(n>P.length?`<line x1="${P[P.length-1][0]}" y1="${P[P.length-1][1]}" x2="${P[0][0]}" y2="${P[0][1]}" stroke="#ff7b00" stroke-width="7" stroke-linecap="round"/>`:'');
  const dots=P.map((p,i)=>`<g onclick="shTap(${i})" style="cursor:pointer"><circle cx="${p[0]}" cy="${p[1]}" r="22" fill="${i<n?'#2a9d8f':'#fff'}" stroke="#333" stroke-width="3"/><text x="${p[0]}" y="${p[1]+7}" font-size="20" font-weight="800" text-anchor="middle" fill="${i<n?'#fff':'#333'}">${i+1}</text></g>`).join('');
  show(back()+`<div class="note center">${esc(tx('shapeh'))}</div><svg viewBox="0 0 300 300" width="300" height="300" style="display:block;margin:0 auto;max-width:100%;background:#fff;border-radius:16px">${lines}${dots}</svg>`,'acsh')}
 window.shTap=function(i){const {P}=SH;const want=SH.n<P.length?SH.n:0;if(i!==want){ko();return}try{tone([[500+SH.n*60,.06]])}catch(e){}SH.n++;
  if(SH.n>P.length){shDraw();const N=SHN[S.lang||LC]||SHN.en;const max=cls()<=1?4:cls()<=3?6:7;setTimeout(()=>{QZ=null;quiz(tx('shapes'),[{q:tx('shapeq'),a:N[SH.k],o:opts(N[SH.k],N.slice(0,max).concat(N.slice(0,3))),vis:document.querySelector('svg').outerHTML.replace(/onclick="[^"]*"/g,'')}],'acShapes()')},600);return}
  shDraw()};

 window.__acState=()=>({MZ,SD,SH,QZ}); /* pentru teste */
 /* buton pe ecranul principal */
 const _home=home;home=function(){_home.apply(this,arguments);try{if(document.querySelector('.acbtn'))return;const a=document.querySelector('.tbbtn')||document.querySelector('.vfbtn')||document.querySelector('.worldbtn');if(!a)return;
  a.insertAdjacentHTML('afterend',`<button class="worldbtn acbtn" onclick="acHome()"><span class="wbic">🧩</span><span><div class="nm">${esc(tx('t'))}</div><div class="lv">${esc(tx('sub'))}</div></span><span class="wbarrow">➜</span></button>`)}catch(e){}};
}catch(e){}})();

/* Claude 2026-12-05 – Familie: Raportul săptămânii (pentru părinte), Recompensă stabilită de părinte, Provocarea săptămânii.
   Totul rămâne pe telefon; raportul se poate trimite de părinte, dacă vrea, cu butonul de distribuire. */
(function(){try{
 if(typeof answer!=='function'||typeof parents!=='function')return;
 const K='rep q okp stars days rev none share rw goal perday perweek rwtext save off won fam famdone famok subj'.split(' ');
 const L={
 ro:['📊 Raportul săptămânii','întrebări','corecte','stele','zile active','De repetat','Încă nu sunt destule răspunsuri în ultimele 7 zile.','Trimite raportul','🎁 Recompensă de la părinte','Obiectiv (stele)','pe zi','pe săptămână','Recompensa (de ex.: o înghețată)','Salvează','Oprește','Ai câștigat: {r}! Arată-i părintelui 🎉','👨‍👩‍👧 Provocarea săptămânii','Am făcut-o cu părintele ✅','Bravo, familie! ⭐ +5','Materii'],
 it:['📊 Resoconto della settimana','domande','giuste','stelle','giorni attivi','Da ripassare','Non ci sono ancora abbastanza risposte negli ultimi 7 giorni.','Invia il resoconto','🎁 Premio del genitore','Obiettivo (stelle)','al giorno','a settimana','Il premio (es.: un gelato)','Salva','Disattiva','Hai vinto: {r}! Fallo vedere al genitore 🎉','👨‍👩‍👧 La sfida della settimana','L’abbiamo fatta insieme ✅','Brava, famiglia! ⭐ +5','Materie'],
 en:['📊 This week’s report','questions','correct','stars','active days','To practise again','Not enough answers in the last 7 days yet.','Send the report','🎁 Reward from a parent','Goal (stars)','per day','per week','The reward (e.g.: an ice cream)','Save','Turn off','You won: {r}! Show your parent 🎉','👨‍👩‍👧 Challenge of the week','We did it together ✅','Well done, family! ⭐ +5','Subjects'],
 es:['📊 Informe de la semana','preguntas','correctas','estrellas','días activos','Para repasar','Todavía no hay suficientes respuestas en los últimos 7 días.','Enviar el informe','🎁 Premio del padre o la madre','Objetivo (estrellas)','al día','a la semana','El premio (p. ej.: un helado)','Guardar','Desactivar','¡Has ganado: {r}! Enséñaselo a tu padre o madre 🎉','👨‍👩‍👧 El reto de la semana','Lo hicimos juntos ✅','¡Bien hecho, familia! ⭐ +5','Materias'],
 fr:['📊 Le bilan de la semaine','questions','justes','étoiles','jours actifs','À revoir','Pas encore assez de réponses ces 7 derniers jours.','Envoyer le bilan','🎁 Récompense du parent','Objectif (étoiles)','par jour','par semaine','La récompense (ex. : une glace)','Enregistrer','Désactiver','Tu as gagné : {r} ! Montre-le à ton parent 🎉','👨‍👩‍👧 Le défi de la semaine','On l’a fait ensemble ✅','Bravo, la famille ! ⭐ +5','Matières'],
 de:['📊 Wochenbericht','Fragen','richtig','Sterne','aktive Tage','Noch einmal üben','In den letzten 7 Tagen gibt es noch nicht genug Antworten.','Bericht senden','🎁 Belohnung von den Eltern','Ziel (Sterne)','pro Tag','pro Woche','Die Belohnung (z. B. ein Eis)','Speichern','Ausschalten','Du hast gewonnen: {r}! Zeig es deinen Eltern 🎉','👨‍👩‍👧 Aufgabe der Woche','Wir haben es zusammen gemacht ✅','Super, Familie! ⭐ +5','Fächer'],
 nb:['📊 Ukens rapport','spørsmål','riktige','stjerner','aktive dager','Øv mer på','Ikke nok svar de siste 7 dagene ennå.','Send rapporten','🎁 Belønning fra en forelder','Mål (stjerner)','per dag','per uke','Belønningen (f.eks.: en is)','Lagre','Slå av','Du vant: {r}! Vis det til en forelder 🎉','👨‍👩‍👧 Ukens utfordring','Vi gjorde det sammen ✅','Bra, familie! ⭐ +5','Fag'],
 pl:['📊 Raport tygodnia','pytań','poprawnych','gwiazdek','aktywne dni','Do powtórki','Za mało odpowiedzi w ostatnich 7 dniach.','Wyślij raport','🎁 Nagroda od rodzica','Cel (gwiazdki)','dziennie','tygodniowo','Nagroda (np.: lody)','Zapisz','Wyłącz','Wygrałeś: {r}! Pokaż rodzicowi 🎉','👨‍👩‍👧 Wyzwanie tygodnia','Zrobiliśmy to razem ✅','Brawo, rodzino! ⭐ +5','Przedmioty']};
 const tx=(k,o)=>{const a=L[S.lang||LC]||L[LC]||L.en;let s=a[K.indexOf(k)]||L.en[K.indexOf(k)];if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
 const CH={
 ro:['Gătiți împreună o rețetă și cântăriți ingredientele.','Faceți o plimbare și găsiți 5 frunze diferite.','Numărați câte ferestre și uși are casa voastră.','Plantați o sămânță într-un pahar și udați-o zilnic.','Experiment: ce plutește și ce se scufundă în apă?','Desenați harta camerei, cu ușa și fereastra.','La cumpărături: copilul plătește și verifică restul.','Citiți împreună o poveste și desenați personajul preferat.','Construiți un turn din 20 de obiecte din casă.','Sortați gunoiul din casă: hârtie, plastic, sticlă, organic.','Măsurați camera în pași și apoi cu metrul.','Sunați un bunic și întrebați-l cu ce se juca în copilărie.'],
 it:['Cucinate insieme una ricetta e pesate gli ingredienti.','Fate una passeggiata e trovate 5 foglie diverse.','Contate quante finestre e porte ha la vostra casa.','Piantate un seme in un bicchiere e annaffiatelo ogni giorno.','Esperimento: che cosa galleggia e che cosa affonda nell’acqua?','Disegnate la mappa della cameretta, con porta e finestra.','Al negozio: il bambino paga e controlla il resto.','Leggete insieme una storia e disegnate il personaggio preferito.','Costruite una torre con 20 oggetti di casa.','Fate la raccolta differenziata: carta, plastica, vetro, umido.','Misurate la stanza a passi e poi con il metro.','Telefonate a un nonno e chiedetegli a che cosa giocava da piccolo.'],
 en:['Cook a recipe together and weigh the ingredients.','Go for a walk and find 5 different leaves.','Count how many windows and doors your home has.','Plant a seed in a cup and water it every day.','Experiment: what floats and what sinks in water?','Draw a map of the bedroom, with the door and window.','At the shop: the child pays and checks the change.','Read a story together and draw your favourite character.','Build a tower from 20 things you find at home.','Sort the rubbish at home: paper, plastic, glass, food waste.','Measure the room in steps, then with a tape measure.','Call a grandparent and ask what games they played as a child.'],
 es:['Cocinad juntos una receta y pesad los ingredientes.','Dad un paseo y encontrad 5 hojas diferentes.','Contad cuántas ventanas y puertas tiene vuestra casa.','Plantad una semilla en un vaso y regadla cada día.','Experimento: ¿qué flota y qué se hunde en el agua?','Dibujad el mapa del dormitorio, con la puerta y la ventana.','En la tienda: el niño paga y comprueba el cambio.','Leed juntos un cuento y dibujad el personaje favorito.','Construid una torre con 20 objetos de casa.','Separad la basura de casa: papel, plástico, vidrio, orgánico.','Medid la habitación con pasos y luego con el metro.','Llamad a un abuelo y preguntadle a qué jugaba de pequeño.'],
 fr:['Cuisinez une recette ensemble et pesez les ingrédients.','Faites une promenade et trouvez 5 feuilles différentes.','Comptez les fenêtres et les portes de votre maison.','Plantez une graine dans un verre et arrosez-la chaque jour.','Expérience : qu’est-ce qui flotte et qu’est-ce qui coule ?','Dessinez le plan de la chambre, avec la porte et la fenêtre.','Au magasin : l’enfant paie et vérifie la monnaie.','Lisez une histoire ensemble et dessinez le personnage préféré.','Construisez une tour avec 20 objets de la maison.','Triez les déchets de la maison : papier, plastique, verre, déchets alimentaires.','Mesurez la pièce en pas, puis avec un mètre.','Appelez un grand-parent et demandez-lui à quoi il jouait enfant.'],
 de:['Kocht zusammen ein Rezept und wiegt die Zutaten ab.','Macht einen Spaziergang und findet 5 verschiedene Blätter.','Zählt, wie viele Fenster und Türen euer Zuhause hat.','Pflanzt einen Samen in einen Becher und gießt ihn jeden Tag.','Experiment: Was schwimmt und was geht im Wasser unter?','Zeichnet einen Plan vom Kinderzimmer mit Tür und Fenster.','Beim Einkaufen: Das Kind bezahlt und prüft das Wechselgeld.','Lest zusammen eine Geschichte und malt die Lieblingsfigur.','Baut einen Turm aus 20 Dingen aus der Wohnung.','Trennt den Müll zu Hause: Papier, Plastik, Glas, Biomüll.','Messt das Zimmer in Schritten und dann mit dem Maßband.','Ruft Oma oder Opa an und fragt, was sie als Kind gespielt haben.'],
 nb:['Lag en oppskrift sammen og vei ingrediensene.','Gå en tur og finn 5 forskjellige blader.','Tell hvor mange vinduer og dører hjemmet deres har.','Plant et frø i et glass og vann det hver dag.','Eksperiment: hva flyter og hva synker i vann?','Tegn et kart over rommet, med dør og vindu.','I butikken: barnet betaler og sjekker vekslepengene.','Les en historie sammen og tegn favorittfiguren.','Bygg et tårn av 20 ting dere finner hjemme.','Sorter søppelet hjemme: papir, plast, glass, matavfall.','Mål rommet i skritt og så med målebånd.','Ring en besteforelder og spør hva de lekte som barn.'],
 pl:['Ugotujcie razem przepis i zważcie składniki.','Idźcie na spacer i znajdźcie 5 różnych liści.','Policzcie, ile okien i drzwi ma wasz dom.','Posadźcie nasionko w kubku i podlewajcie je codziennie.','Eksperyment: co pływa, a co tonie w wodzie?','Narysujcie mapę pokoju z drzwiami i oknem.','W sklepie: dziecko płaci i sprawdza resztę.','Przeczytajcie razem bajkę i narysujcie ulubioną postać.','Zbudujcie wieżę z 20 przedmiotów z domu.','Posegregujcie śmieci w domu: papier, plastik, szkło, bio.','Zmierzcie pokój krokami, a potem miarką.','Zadzwońcie do dziadka lub babci i zapytajcie, w co bawili się w dzieciństwie.']};
 const day=(d)=>{const x=d||new Date();return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
 const week=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+3-(d.getDay()+6)%7);const w1=new Date(d.getFullYear(),0,4);return d.getFullYear()*100+1+Math.round(((d-w1)/864e5-3+(w1.getDay()+6)%7)/7)};
 function wk(){S.wk=S.wk||{};const k=day();if(!S.wk[k]){S.wk[k]={};const keys=Object.keys(S.wk).sort();while(keys.length>35)delete S.wk[keys.shift()]}return S.wk[k]}
 /* înregistrare zilnică (local) */
 const _ans=answer;answer=function(i){const was=sess&&sess.done;const q=sess&&sess.q;_ans.apply(this,arguments);
  try{if(was||!q||!sess||!sess.done||sess.kind==='duel')return;const d=wk();const id=q.sid||'mix';const r=d[id]||(d[id]=[0,0]);r[1]++;if(i>=0&&q.opts&&q.opts[i]===q.a)r[0]++;save()}catch(e){}};
 if(typeof addStars==='function'){const _as=addStars;addStars=function(n){const r=_as.apply(this,arguments);try{const d=wk();d._s=(d._s||0)+(+n||0);save();rwCheck()}catch(e){}return r}}
 function last7(){const out={};let st=0,act=0;for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()-i);const x=(S.wk||{})[day(d)];if(!x)continue;let any=false;for(const k in x){if(k==='_s'){st+=x._s;continue}any=true;const o=out[k]||(out[k]=[0,0]);o[0]+=x[k][0];o[1]+=x[k][1]}if(any||x._s)act++}return{out,st,act}}
 const sname=id=>{try{const n=t('sub_'+id);return n&&n!=='sub_'+id?n:id}catch(e){return id}};
 function repHtml(){const {out,st,act}=last7();const ids=Object.keys(out).sort((a,b)=>out[b][1]-out[a][1]);const tot=ids.reduce((s,k)=>s+out[k][1],0),okn=ids.reduce((s,k)=>s+out[k][0],0);
  if(tot<5)return `<div class="card mt"><h2 style="margin:0 0 6px">${esc(tx('rep'))}</h2><div class="note">${esc(tx('none'))}</div></div>`;
  const weak=ids.filter(k=>out[k][1]>=5&&out[k][0]/out[k][1]<.65);
  return `<div class="card mt"><h2 style="margin:0 0 6px">${esc(tx('rep'))}</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;text-align:center"><div><b style="font-size:24px">${tot}</b><div class="note">${esc(tx('q'))}</div></div><div><b style="font-size:24px">${Math.round(okn*100/tot)}%</b><div class="note">${esc(tx('okp'))}</div></div><div><b style="font-size:24px">⭐ ${st}</b><div class="note">${esc(tx('stars'))}</div></div><div><b style="font-size:24px">${act}/7</b><div class="note">${esc(tx('days'))}</div></div></div>
  <div class="lbl">${esc(tx('subj'))}</div>${ids.slice(0,10).map(k=>{const p=Math.round(out[k][0]*100/out[k][1]);return `<div style="display:flex;align-items:center;gap:8px;margin:3px 0"><span style="flex:0 0 40%;font-size:14px">${esc(sname(k))}</span><span style="flex:1;background:#eee;border-radius:6px;height:12px;overflow:hidden"><i style="display:block;height:100%;width:${p}%;background:${p>=80?'#2a9d8f':p>=60?'#f4a261':'#e76f51'}"></i></span><span style="font-size:13px">${p}% · ${out[k][1]}</span></div>`}).join('')}
  ${weak.length?`<div class="lbl">🔁 ${esc(tx('rev'))}</div><div class="note">${weak.map(k=>esc(sname(k))).join(', ')}</div>`:''}
  <div class="bar"><button class="big" onclick="famShare()">📤 ${esc(tx('share'))}</button></div></div>`}
 window.famShare=function(){const {out,st,act}=last7();const ids=Object.keys(out);const tot=ids.reduce((s,k)=>s+out[k][1],0),okn=ids.reduce((s,k)=>s+out[k][0],0);
  const txt=`PicoFamilyKids – ${tx('rep').replace('📊 ','')}\n${tot} ${tx('q')} · ${tot?Math.round(okn*100/tot):0}% ${tx('okp')} · ⭐ ${st} · ${act}/7 ${tx('days')}\n`+ids.map(k=>`${sname(k)}: ${Math.round(out[k][0]*100/out[k][1])}% (${out[k][1]})`).join('\n');
  try{if(window.AndroidInvite&&AndroidInvite.share){AndroidInvite.share(txt);return}}catch(e){}try{navigator.clipboard.writeText(txt);toast('📋')}catch(e){}};
 /* recompensă */
 const rwKey=()=>S.rw&&S.rw.per==='w'?'w'+week():day();
 function rwProg(){if(!S.rw||!S.rw.on)return 0;if(S.rw.per==='w'){let s=0;for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()-i);const x=(S.wk||{})[day(d)];const dw=(d.getDay()+6)%7,tw=(new Date().getDay()+6)%7;if(i>tw)break;if(x&&x._s)s+=x._s}return s}const x=(S.wk||{})[day()];return x&&x._s||0}
 function rwCheck(){try{if(!S.rw||!S.rw.on)return;const k=rwKey();if(S.rw.won===k)return;if(rwProg()>=S.rw.goal){S.rw.won=k;save();setTimeout(()=>{try{confetti(30)}catch(e){}toast('🎁 '+tx('won',{r:S.rw.txt}))},600)}}catch(e){}}
 function rwParHtml(){const r=S.rw||{goal:30,per:'d',txt:'',on:false};return `<div class="card mt"><h2 style="margin:0 0 6px">${esc(tx('rw'))}</h2><div class="lbl" style="margin-top:0">${esc(tx('goal'))}</div>
  <div class="chips">${[10,20,30,50,100,200].map(n=>`<button class="chip ${r.goal===n?'on':''}" onclick="rwSet('goal',${n})">${n}</button>`).join('')}</div>
  <div class="chips"><button class="chip ${r.per!=='w'?'on':''}" onclick="rwSet('per','d')">${esc(tx('perday'))}</button><button class="chip ${r.per==='w'?'on':''}" onclick="rwSet('per','w')">${esc(tx('perweek'))}</button></div>
  <input class="field" id="rwt" maxlength="40" placeholder="${esc(tx('rwtext'))}" value="${esc(r.txt||'')}"><div class="bar"><button class="big pri" onclick="rwSave()">💾 ${esc(tx('save'))}</button>${r.on?`<button class="big" onclick="S.rw.on=false;save();parents()">⛔ ${esc(tx('off'))}</button>`:''}</div></div>`}
 window.rwSet=function(k,v){S.rw=S.rw||{goal:30,per:'d',txt:'',on:false};S.rw[k]=v;save();parents()};
 window.rwSave=function(){S.rw=S.rw||{goal:30,per:'d'};const v=(document.getElementById('rwt').value||'').replace(/[<>`]/g,'').trim().slice(0,40);if(!v)return;S.rw.txt=v;S.rw.on=true;S.rw.won=null;save();toast('✅');parents()};
 /* în zona părinților */
 const _par=parents;parents=function(){_par.apply(this,arguments);try{const a=[...document.querySelectorAll('.card.mt')].pop();if(a)a.insertAdjacentHTML('afterend',repHtml()+rwParHtml())}catch(e){}};
 /* pe ecranul principal */
 window.famDone=function(){const w=week();if(S.famW===w)return;S.famW=w;save();try{addStars(5)}catch(e){}try{confetti(24)}catch(e){}toast(tx('famok'));home()};
 const _home=home;home=function(){_home.apply(this,arguments);try{if(document.querySelector('.famcard'))return;const a=document.querySelector('.acbtn')||document.querySelector('.tbbtn')||document.querySelector('.worldbtn');if(!a)return;let h='';
  if(S.rw&&S.rw.on){const p=rwProg(),g=S.rw.goal;h+=`<div class="card famcard" style="padding:10px 14px"><b>🎁 ${esc(S.rw.txt)}</b><div style="background:#eee;border-radius:8px;height:14px;margin:6px 0;overflow:hidden"><i style="display:block;height:100%;width:${Math.min(100,p*100/g)}%;background:#ffb703"></i></div><div class="note">⭐ ${Math.min(p,g)} / ${g} ${esc(tx(S.rw.per==='w'?'perweek':'perday'))}</div></div>`}
  const C=CH[S.lang||LC]||CH.en;const w=week();const c=C[w%C.length];const done=S.famW===w;
  h+=`<div class="card famcard" style="padding:10px 14px"><b>${esc(tx('fam'))}</b><div style="margin:6px 0">${esc(c)}</div>${done?`<div class="note">✅ ⭐ +5</div>`:`<button class="chip on" onclick="famDone()">${esc(tx('famdone'))}</button>`}</div>`;
  a.insertAdjacentHTML('afterend',h)}catch(e){}};
}catch(e){}})();

/* Claude 2026-12-05 – „Citește și înțelege” (ca la probele INVALSI): un text scurt, apoi întrebări despre el.
   Textele vin din pack.json → "rc" (pregătite de sarcina de conținut), păstrate doar în limba copilului + it + en. */
(function(){try{
 if(typeof packClean!=='function'||typeof show!=='function')return;
 const TX={ro:['Citește și înțelege','Citește textul, apoi răspunde','Am citit, la întrebări ➜','Textul','Textele vin în curând, cu următorul pachet de întrebări.','Rezultat','Alt text'],
  it:['Leggi e comprendi','Leggi il testo, poi rispondi','Ho letto, alle domande ➜','Il testo','I testi arrivano presto, con il prossimo pacchetto di domande.','Risultato','Altro testo'],
  en:['Read and understand','Read the text, then answer','I’ve read it, to the questions ➜','The text','The texts are coming soon with the next question pack.','Result','Another text'],
  es:['Lee y comprende','Lee el texto y luego responde','Ya lo he leído, a las preguntas ➜','El texto','Los textos llegarán pronto con el próximo paquete de preguntas.','Resultado','Otro texto'],
  fr:['Lire et comprendre','Lis le texte, puis réponds','J’ai lu, aux questions ➜','Le texte','Les textes arrivent bientôt avec le prochain paquet de questions.','Résultat','Un autre texte'],
  de:['Lesen und verstehen','Lies den Text und antworte dann','Gelesen, zu den Fragen ➜','Der Text','Die Texte kommen bald mit dem nächsten Fragenpaket.','Ergebnis','Anderer Text'],
  nb:['Les og forstå','Les teksten, og svar så','Jeg har lest, til spørsmålene ➜','Teksten','Tekstene kommer snart med neste spørsmålspakke.','Resultat','En annen tekst'],
  pl:['Czytam i rozumiem','Przeczytaj tekst, potem odpowiedz','Przeczytałem, do pytań ➜','Tekst','Teksty pojawią się wkrótce z następnym pakietem pytań.','Wynik','Inny tekst']};
 const tx=i=>(TX[S.lang||LC]||TX[LC]||TX.en)[i];
 const keep=()=>[S.lang||LC,LC,'it','en'];
 const cl=(v,n)=>String(v||'').replace(/[<>`]/g,'').slice(0,n);
 const _pc=packClean;packClean=function(j){const o=_pc.apply(this,arguments);if(!o)return o;try{const out=[];
  if(Array.isArray(j.rc))for(const r of j.rc.slice(0,600)){if(!r||typeof r!=='object'||!/^r\d{1,5}$/.test(r.id||''))continue;const c=Math.max(0,Math.min(13,r.c|0));const T={},Q={};
   for(const l of keep()){if(r.t&&typeof r.t[l]==='string'&&Array.isArray(r.q&&r.q[l])){T[l]=cl(r.t[l],1600);Q[l]=r.q[l].slice(0,8).map(x=>cl(x,300)).filter(x=>{const p=x.split('|');return p.length>=3&&p.every(y=>y.trim())&&new Set(p.slice(1)).size===p.length-1})}}
   if(Object.keys(T).length)out.push({id:r.id,c,ic:cl(r.ic||'📖',4),ti:r.ti&&typeof r.ti==='object'?Object.fromEntries(keep().filter(l=>r.ti[l]).map(l=>[l,cl(r.ti[l],80)])):{},t:T,q:Q})}
  o.rc=out}catch(e){}return o};
 const list=()=>{const l=S.lang||LC;const g=S.cls|0;return ((typeof PACK!=='undefined'&&PACK&&PACK.rc)||[]).filter(r=>r.t[l]&&r.q[l]&&r.q[l].length&&Math.abs(r.c-g)<=1)};
 let RC=null;
 window.rcStart=function(){const L2=list();const l=S.lang||LC;
  if(!L2.length){show(backBar('📖 '+tx(0),'acHome()')+`<div class="card center"><div style="font-size:60px">📚</div><div class="note">${esc(tx(4))}</div></div>`,'rc');return}
  S.rcDone=S.rcDone||[];let pool=L2.filter(r=>!S.rcDone.includes(r.id));if(!pool.length){S.rcDone=[];pool=L2}const r=pick(pool);
  RC={r,i:0,sc:0,qs:shuffle(r.q[l].slice()).slice(0,5)};
  show(backBar('📖 '+tx(0),'acHome()')+`<div class="note center">${esc(tx(1))}</div><div class="card"><h2 style="margin:0 0 8px">${esc(r.ic)} ${esc(r.ti[l]||tx(3))}</h2><div style="font-size:19px;line-height:1.6;white-space:pre-wrap">${esc(r.t[l])}</div></div>
  <div class="bar"><button class="big" onclick="try{speak(RCtxt())}catch(e){}">🔊</button><button class="big pri" onclick="rcQ()">${esc(tx(2))}</button></div>`,'rc')};
 window.RCtxt=()=>RC?RC.r.t[S.lang||LC]:'';
 window.rcQ=function(){const q=RC.qs[RC.i];const l=S.lang||LC;if(!q){const n=RC.qs.length;try{addStars(RC.sc*2)}catch(e){}if(RC.sc===n)try{confetti(24)}catch(e){}S.rcDone=(S.rcDone||[]).concat(RC.r.id).slice(-200);save();
   show(backBar('📖 '+tx(0),'acHome()')+`<div class="card center"><div class="lbl" style="margin-top:0">${esc(tx(5))}</div><div style="font-size:44px;font-weight:800">${RC.sc} / ${n}</div><div class="note">⭐ +${RC.sc*2}</div></div><div class="bar"><button class="big pri" onclick="rcStart()">📖 ${esc(tx(6))}</button></div>`,'rc');return}
  const p=q.split('|');const a=p[1];const o=shuffle(p.slice(1));
  show(backBar('📖 '+tx(0),'acHome()')+`<details class="card"><summary>📄 ${esc(tx(3))}</summary><div style="font-size:16px;line-height:1.5;white-space:pre-wrap;margin-top:6px">${esc(RC.r.t[l])}</div></details>
  <div class="card center"><div class="note">${RC.i+1} / ${RC.qs.length}</div><div style="font-size:22px;font-weight:800;margin:8px 0">${esc(p[0])}</div><div class="grid2">${o.map(x=>`<button class="big rcopt" style="font-size:18px" onclick="rcAns(this,${JSON.stringify(x===a)})">${esc(x)}</button>`).join('')}</div></div>`,'rc')};
 window.rcAns=function(b,good){document.querySelectorAll('.rcopt').forEach(x=>x.disabled=true);const a=RC.qs[RC.i].split('|')[1];
  if(good){RC.sc++;b.classList.add('ok');try{sOk()}catch(e){}}else{b.classList.add('ko');document.querySelectorAll('.rcopt').forEach(x=>{if(x.textContent===a)x.classList.add('ok')});try{sKo()}catch(e){}}RC.i++;setTimeout(rcQ,good?900:1800)};
 const _ob=window.onBack;window.onBack=function(){if(screen==='rc'){try{acHome()}catch(e){home()}return true}return _ob?_ob():false};
 /* intrare: o căsuță în „Activități” */
 if(typeof acHome==='function'){const _ah=acHome;acHome=function(){_ah.apply(this,arguments);try{const g=document.querySelector('.acgrid');if(g&&!g.querySelector('.rctile'))g.insertAdjacentHTML('afterbegin',`<button class="actile rctile" onclick="rcStart()"><span>📖</span>${esc(tx(0))}</button>`)}catch(e){}}}
}catch(e){}})();

/* Claude 2026-12-05 – Modul clasă: părintele introduce codul clasei de la învățătoare; copilul vede temele pe ecranul principal.
   La server ajung DOAR: porecla, codul aleatoriu al telefonului, scorurile temelor și procentul pe materii din ultimele 7 zile (UE, șterse la 31 august). */
(function(){try{
 if(typeof parents!=='function'||typeof httpPost!=='function')return;
 const API='https://scuolagioco-turn.scuolagioco.workers.dev/cls/';
 const K='kl klh code nick join leave joined hw go done err priv due sure'.split(' ');
 const L={
 ro:['🏫 Clasa','Dacă învățătoarea folosește PicoFamilyKids, scrie aici codul clasei primit de la ea.','Codul clasei (6 caractere)','Porecla copilului (nu numele complet)','Intră în clasă','Ieși din clasă (se șterg datele de pe server)','Ești în clasa „{c}” ca „{n}”.','🏫 Teme de la învățătoare','Începe','Făcută','Cod greșit sau nu e internet.','Învățătoarea vede doar porecla, temele făcute și procentul pe materii.','până la','Sigur ieși din clasă?'],
 it:['🏫 Classe','Se la maestra usa PicoFamilyKids, scrivi qui il codice della classe che ti ha dato.','Codice della classe (6 caratteri)','Soprannome del bambino (non il nome completo)','Entra nella classe','Esci dalla classe (i dati sul server vengono cancellati)','Sei nella classe «{c}» come «{n}».','🏫 Compiti della maestra','Inizia','Fatto','Codice errato o niente internet.','La maestra vede solo il soprannome, i compiti fatti e la percentuale per materia.','entro','Uscire davvero dalla classe?'],
 en:['🏫 Class','If the teacher uses PicoFamilyKids, type the class code she gave you here.','Class code (6 characters)','Child’s nickname (not the full name)','Join the class','Leave the class (server data is deleted)','You are in class “{c}” as “{n}”.','🏫 Homework from the teacher','Start','Done','Wrong code or no internet.','The teacher only sees the nickname, the homework done and the percentage per subject.','by','Really leave the class?'],
 es:['🏫 Clase','Si la maestra usa PicoFamilyKids, escribe aquí el código de la clase que te dio.','Código de la clase (6 caracteres)','Apodo del niño (no el nombre completo)','Entrar en la clase','Salir de la clase (se borran los datos del servidor)','Estás en la clase «{c}» como «{n}».','🏫 Deberes de la maestra','Empezar','Hecho','Código incorrecto o sin internet.','La maestra solo ve el apodo, los deberes hechos y el porcentaje por materia.','hasta','¿Salir de verdad de la clase?'],
 fr:['🏫 Classe','Si la maîtresse utilise PicoFamilyKids, écris ici le code de la classe qu’elle t’a donné.','Code de la classe (6 caractères)','Surnom de l’enfant (pas le nom complet)','Rejoindre la classe','Quitter la classe (les données du serveur sont effacées)','Tu es dans la classe « {c} » en tant que « {n} ».','🏫 Devoirs de la maîtresse','Commencer','Fait','Code incorrect ou pas d’internet.','La maîtresse voit seulement le surnom, les devoirs faits et le pourcentage par matière.','pour le','Vraiment quitter la classe ?'],
 de:['🏫 Klasse','Wenn die Lehrerin PicoFamilyKids nutzt, gib hier den Klassencode ein, den sie dir gegeben hat.','Klassencode (6 Zeichen)','Spitzname des Kindes (nicht der volle Name)','Der Klasse beitreten','Klasse verlassen (Daten auf dem Server werden gelöscht)','Du bist in der Klasse „{c}“ als „{n}“.','🏫 Hausaufgaben der Lehrerin','Starten','Erledigt','Falscher Code oder kein Internet.','Die Lehrerin sieht nur den Spitznamen, die erledigten Aufgaben und den Prozentsatz pro Fach.','bis','Klasse wirklich verlassen?'],
 nb:['🏫 Klasse','Hvis læreren bruker PicoFamilyKids, skriv inn klassekoden du fikk her.','Klassekode (6 tegn)','Barnets kallenavn (ikke fullt navn)','Bli med i klassen','Forlat klassen (data på serveren slettes)','Du er i klassen «{c}» som «{n}».','🏫 Lekser fra læreren','Start','Ferdig','Feil kode eller ikke internett.','Læreren ser bare kallenavnet, leksene som er gjort og prosenten per fag.','innen','Vil du virkelig forlate klassen?'],
 pl:['🏫 Klasa','Jeśli nauczycielka korzysta z PicoFamilyKids, wpisz tutaj kod klasy, który od niej dostałeś.','Kod klasy (6 znaków)','Pseudonim dziecka (nie pełne imię i nazwisko)','Dołącz do klasy','Opuść klasę (dane na serwerze zostaną usunięte)','Jesteś w klasie „{c}” jako „{n}”.','🏫 Zadania od nauczycielki','Zacznij','Zrobione','Zły kod albo brak internetu.','Nauczycielka widzi tylko pseudonim, zrobione zadania i procent z przedmiotów.','do','Na pewno opuścić klasę?']};
 const tx=(k,o)=>{const a=L[S.lang||LC]||L[LC]||L.en;let s=a[K.indexOf(k)]||L.en[K.indexOf(k)];if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
 const H={'content-type':'application/json','X-SG-App':'scuolagioco'};
 const pid=()=>{try{return myPid()}catch(e){return ''}};
 const sname=id=>{try{const n=t('sub_'+id);return n&&n!=='sub_'+id?n:id}catch(e){return id}};
 window.klJoin=function(){const c=(document.getElementById('klc').value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');const n=(document.getElementById('kln').value||'').replace(/[<>`]/g,'').trim().slice(0,16);
  if(c.length!==6||!n){toast(tx('err'));return}
  httpPost(API+c+'/join',H,JSON.stringify({pid:pid(),nick:n,tok:S.kl&&S.kl.c===c?S.kl.tok:''})).then(x=>{const j=JSON.parse(x);if(!j.ok)throw 0;S.kl={c,tok:j.tok,name:String(j.name||c).slice(0,40),nick:n,hw:j.hw||[],done:{},at:Date.now()};save();toast('✅');try{confetti(14)}catch(e){}parents()}).catch(()=>toast(tx('err')))};
 window.klLeave=function(){if(!S.kl||!confirm(tx('sure')))return;const k=S.kl;httpPost(API+k.c+'/leave',H,JSON.stringify({pid:pid(),tok:k.tok})).catch(()=>{});S.kl=null;save();parents()};
 function sync(force){const k=S.kl;if(!k)return;if(!force&&Date.now()-(k.at||0)<10*60000)return;k.at=Date.now();save();
  httpGet(API+k.c+'/hw?pid='+encodeURIComponent(pid())+'&tok='+encodeURIComponent(k.tok)).then(x=>{const j=JSON.parse(x);if(!j.ok)return;k.hw=(j.hw||[]).slice(0,30);k.name=String(j.name||k.name).slice(0,40);k.done={};(j.done||[]).forEach(d=>{if(d.hid[0]==='h')k.done[d.hid]=[d.ok,d.tot]});save();if(screen==='home')home()}).catch(()=>{});
  /* o dată pe zi: procentul pe materii din ultimele 7 zile */
  try{const d=new Date().toDateString();if(k.wd!==d&&S.wk){const out={};for(let i=0;i<7;i++){const x=new Date();x.setDate(x.getDate()-i);const key=x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');const w=S.wk[key];if(!w)continue;for(const s in w){if(s==='_s'||!/^[a-z_]{2,16}$/.test(s))continue;const o=out[s]||(out[s]=[0,0]);o[0]+=w[s][0];o[1]+=w[s][1]}}
   const r=Object.keys(out).slice(0,30).map(s=>({h:'w:'+s,ok:out[s][0],tot:out[s][1]}));if(r.length)httpPost(API+k.c+'/res',H,JSON.stringify({pid:pid(),tok:k.tok,r})).then(()=>{k.wd=d;save()}).catch(()=>{})}}catch(e){}}
 window.klGo=function(id){const k=S.kl;if(!k)return;const h=(k.hw||[]).find(x=>x.id===id);if(!h)return;const sid=(typeof SM==='object'&&SM[h.sid])?h.sid:'mix';
  start(sid,{n:Math.max(5,Math.min(30,h.n|0)),title:'🏫 '+(h.title||sname(h.sid))});sess.hw=id};
 const _res=result;result=function(){try{if(sess&&sess.hw&&S.kl){const k=S.kl,id=sess.hw;k.done=k.done||{};k.done[id]=[sess.ok,sess.n];save();httpPost(API+k.c+'/res',H,JSON.stringify({pid:pid(),tok:k.tok,r:[{h:id,ok:sess.ok,tot:sess.n}]})).catch(()=>{})}}catch(e){}return _res.apply(this,arguments)};
 /* zona părinților */
 const _par=parents;parents=function(){_par.apply(this,arguments);try{const a=[...document.querySelectorAll('.card.mt')].pop();if(!a)return;const k=S.kl;
  a.insertAdjacentHTML('afterend',`<div class="card mt"><h2 style="margin:0 0 6px">${esc(tx('kl'))}</h2>${k?`<div>${esc(tx('joined',{c:k.name,n:k.nick}))}</div><div class="note">${esc(tx('priv'))}</div><div class="bar"><button class="big" onclick="klLeave()">🚪 ${esc(tx('leave'))}</button></div>`
   :`<div class="note" style="margin-top:0">${esc(tx('klh'))}</div><input class="field" id="klc" maxlength="6" autocapitalize="characters" placeholder="${esc(tx('code'))}" style="text-transform:uppercase;letter-spacing:4px"><input class="field" id="kln" maxlength="16" placeholder="${esc(tx('nick'))}" value=""><div class="note">${esc(tx('priv'))}</div><div class="bar"><button class="big pri" onclick="klJoin()">🏫 ${esc(tx('join'))}</button></div>`}</div>`)}catch(e){}};
 /* ecranul principal: temele care nu sunt făcute */
 const _home=home;home=function(){_home.apply(this,arguments);try{const k=S.kl;if(!k)return;sync(false);if(document.querySelector('.klcard'))return;const todo=(k.hw||[]).filter(h=>!(k.done||{})[h.id]).slice(0,5);if(!todo.length)return;
  const a=document.querySelector('.phero')||document.querySelector('.magic-top');if(!a)return;
  a.insertAdjacentHTML('afterend',`<div class="card klcard" style="padding:10px 14px"><b>${esc(tx('hw'))}</b>${todo.map(h=>`<div style="display:flex;align-items:center;gap:8px;margin-top:6px"><span style="flex:1">${esc(sname(h.sid))}${h.title?' · '+esc(h.title):''} · ${h.n}${h.due?` <span class="note">(${esc(tx('due'))} ${esc(h.due)})</span>`:''}</span><button class="chip on" onclick="klGo('${h.id}')">${esc(tx('go'))}</button></div>`).join('')}</div>`)}catch(e){}};
}catch(e){}})();

/* Claude 2026-12-05 – Vocea poveștilor: părintele (sau copilul, din player) alege între vocea înregistrată
   și vocea telefonului (motorul de voce instalat pe telefon, de ex. Google). Implicit: vocea telefonului. */
(function(){try{
 if(typeof storyStop!=='function'&&typeof spBtns!=='function')return;
 const TX={ro:['🎬 Vocea poveștilor','📱 Vocea telefonului','🎙️ Voce înregistrată','Alege vocea telefonului','Dacă vocea telefonului sună rău, alege altă voce sau instalează „Servicii de vorbire Google” din Magazin Play.'],
  it:['🎬 La voce delle storie','📱 Voce del telefono','🎙️ Voce registrata','Scegli la voce del telefono','Se la voce del telefono suona male, scegline un’altra o installa «Servizi di sintesi vocale di Google» dal Play Store.'],
  en:['🎬 Story voice','📱 Phone voice','🎙️ Recorded voice','Choose the phone voice','If the phone voice sounds bad, choose another voice or install “Speech Services by Google” from the Play Store.'],
  es:['🎬 La voz de los cuentos','📱 Voz del teléfono','🎙️ Voz grabada','Elegir la voz del teléfono','Si la voz del teléfono suena mal, elige otra o instala «Servicios de voz de Google» desde Play Store.'],
  fr:['🎬 La voix des histoires','📱 Voix du téléphone','🎙️ Voix enregistrée','Choisir la voix du téléphone','Si la voix du téléphone est mauvaise, choisis-en une autre ou installe « Services de reconnaissance vocale Google » depuis le Play Store.'],
  de:['🎬 Stimme der Geschichten','📱 Stimme des Telefons','🎙️ Aufgenommene Stimme','Telefonstimme wählen','Wenn die Telefonstimme schlecht klingt, wähle eine andere oder installiere „Sprachdienste von Google“ aus dem Play Store.'],
  nb:['🎬 Stemmen i historiene','📱 Telefonens stemme','🎙️ Innspilt stemme','Velg telefonens stemme','Hvis telefonstemmen høres dårlig ut, velg en annen eller installer «Talegjenkjenning og -syntese fra Google» fra Play Butikk.'],
  pl:['🎬 Głos bajek','📱 Głos telefonu','🎙️ Nagrany głos','Wybierz głos telefonu','Jeśli głos telefonu brzmi źle, wybierz inny albo zainstaluj „Usługi mowy od Google” ze Sklepu Play.']};
 const tx=i=>(TX[S.lang||LC]||TX[LC]||TX.en)[i];
 /* implicit: vocea telefonului, până când părintele alege altfel */
 if(S.sAudio===undefined){S.sAudio=false;try{save()}catch(e){}}
 window.svSet=function(rec){S.sAudio=!!rec;save();try{toast(tx(rec?2:1))}catch(e){}};
 /* buton în player: schimbă vocea și reia scena */
 if(typeof spBtns==='function'){const _sb=spBtns;spBtns=function(){const r=_sb.apply(this,arguments);try{if(!SP||!SP.s||!SP.s.au)return r;const a=document.getElementById('spauto');if(a&&!document.getElementById('spvoice'))
  a.insertAdjacentHTML('beforebegin',`<button class="pill" id="spvoice" onclick="svToggle()">${S.sAudio===false?'📱':'🎙️'}</button>`);else{const b=document.getElementById('spvoice');if(b)b.textContent=S.sAudio===false?'📱':'🎙️'}}catch(e){}return r}}
 window.svToggle=function(){S.sAudio=S.sAudio===false;save();try{toast(tx(S.sAudio?2:1))}catch(e){}try{if(window.AndroidTTS)AndroidTTS.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}try{spScene()}catch(e){try{spBtns()}catch(x){}}};
 /* zona părinților */
 const _par=parents;parents=function(){_par.apply(this,arguments);try{const a=[...document.querySelectorAll('.card.mt')].pop();if(!a)return;const rec=S.sAudio!==false;
  a.insertAdjacentHTML('afterend',`<div class="card mt"><h2 style="margin:0 0 6px">${esc(tx(0))}</h2><div class="chips"><button class="chip ${!rec?'on':''}" onclick="svSet(false);parents()">${esc(tx(1))}</button><button class="chip ${rec?'on':''}" onclick="svSet(true);parents()">${esc(tx(2))}</button></div>
  ${typeof voiceScr==='function'?`<div class="bar"><button class="big" onclick="voiceScr()">🗣️ ${esc(tx(3))}</button></div>`:''}<div class="note">${esc(tx(4))}</div></div>`)}catch(e){}};
}catch(e){}})();

/* Claude 2026-12-05 – Când apelurile nu pornesc după o reinstalare fără cod de salvare: buton care pornește apelurile
   cu o identitate nouă (serverul nu permite preluarea identității vechi, ca nimeni să nu se poată da drept copil).
   Stelele și progresul rămân; prietenii trebuie adăugați din nou. */
(function(){try{
 if(typeof invParents!=='function')return;
 const TX={ro:['🔄 Pornește apelurile din nou (identitate nouă)','Dacă ai un 💾 cod de salvare sau un cod de recuperare, importă-l mai bine pe acela: revin și prietenii. Altfel: stelele și progresul rămân, dar prietenii trebuie adăugați din nou cu codul de invitație. Continui?'],
  it:['🔄 Riattiva le chiamate (nuova identità)','Se hai un 💾 codice di salvataggio o un codice di recupero, importa piuttosto quello: tornano anche gli amici. Altrimenti stelle e progressi restano, ma gli amici vanno aggiunti di nuovo con il codice di invito. Continuare?'],
  en:['🔄 Turn calls on again (new identity)','If you have a 💾 save code or a recovery code, import that instead: friends come back too. Otherwise stars and progress stay, but friends must be added again with the invite code. Continue?'],
  es:['🔄 Reactivar las llamadas (identidad nueva)','Si tienes un 💾 código de guardado o de recuperación, mejor impórtalo: vuelven también los amigos. Si no, las estrellas y el progreso se quedan, pero hay que volver a añadir a los amigos con el código de invitación. ¿Continuar?'],
  fr:['🔄 Réactiver les appels (nouvelle identité)','Si tu as un 💾 code de sauvegarde ou de récupération, importe-le plutôt : les amis reviennent aussi. Sinon, les étoiles et la progression restent, mais il faut rajouter les amis avec le code d’invitation. Continuer ?'],
  de:['🔄 Anrufe wieder einschalten (neue Identität)','Wenn du einen 💾 Speichercode oder Wiederherstellungscode hast, importiere lieber diesen: dann kommen auch die Freunde zurück. Sonst bleiben Sterne und Fortschritt, aber Freunde müssen mit dem Einladungscode neu hinzugefügt werden. Weiter?'],
  nb:['🔄 Slå på samtaler igjen (ny identitet)','Har du en 💾 lagringskode eller gjenopprettingskode, importer heller den: da kommer vennene også tilbake. Ellers beholdes stjerner og fremgang, men venner må legges til på nytt med invitasjonskoden. Fortsette?'],
  pl:['🔄 Włącz rozmowy ponownie (nowa tożsamość)','Jeśli masz 💾 kod zapisu albo kod odzyskiwania, lepiej go zaimportuj: wrócą też znajomi. W przeciwnym razie gwiazdki i postępy zostaną, ale znajomych trzeba dodać ponownie kodem zaproszenia. Kontynuować?']};
 const tx=i=>(TX[S.lang||LC]||TX[LC]||TX.en)[i];
 window.vcReset=function(){if(!confirm(tx(1)))return;try{const c=(S.vc=S.vc||{});delete c.taken;delete c.tok;S.pid=null;try{myPid()}catch(e){}save();try{toast('✅')}catch(e){}setTimeout(()=>location.reload(),600)}catch(e){}};
 const _ip=invParents;invParents=function(){let h=_ip.apply(this,arguments);try{const c=S.vc||{};if(c.taken&&!c.tok)h+=`<div class="bar"><button class="big pri" onclick="vcReset()">${esc(tx(0))}</button></div>`}catch(e){}return h};
}catch(e){}})();
/* Claude 2026-12-06 – remedieri repetare (audit ChatGPT SRS-AUDIT-CHATGPT-2026-12-06):
   1) identitate stabilă a întrebării: materie + text COMPLET + răspuns + imagine (hash), fără trunchiere la 80 de caractere;
   2) o singură coadă activă pe întrebare: o greșeală o scoate din „repetare la distanță” (SRS) și o pune la „greșeli”;
   3) la recapitulare se folosește cheia originală (rk) și în SRS, deci cutia avansează chiar dacă textul s-a schimbat;
   4) duelul nu mai intră în coada greșelilor;
   5) recapitularea nu mai arată aceeași întrebare de două ori (prioritate: greșelile); doar întrebările din limba curentă.
   Migrare o singură dată (S.srsV=2): cheile vechi se recalculează din datele salvate; dublurile se unesc, nimic nu se pierde. */
(function(){try{
 if(typeof misRecord!=='function'||typeof srsRecord!=='function'||typeof misSer!=='function')return;
 const h53=(str,seed=0)=>{let h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(let i=0,ch;i<str.length;i++){ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (4294967296*(2097151&h2)+(h1>>>0)).toString(36)};
 const key2=q=>'v2|'+String(q&&q.sid||'')+'|'+h53(String(q&&q.q||'')+'\u0001'+String(q&&q.a||'')+'\u0001'+String(q&&q.vis||''));
 misKey=function(q){return key2(q)};
 const lang=()=>S.lang||LC;
 const _ser=misSer;misSer=function(q){const o=_ser.apply(this,arguments);try{o.l=lang()}catch(e){}return o};
 /* migrare */
 try{if((S.srsV|0)<2){const mis=[],srs=[],seen=new Map();
   for(const m of (S.mis||[])){if(!m||!m.d)continue;const k=key2(m.d);const o=seen.get(k);if(o){o.c=Math.min(o.c||0,m.c||0);o.due=Math.min(o.due,m.due);continue}const n=Object.assign({},m,{k});seen.set(k,n);mis.push(n)}
   const sk=new Map();for(const m of (S.srs||[])){if(!m||!m.d)continue;const k=key2(m.d);if(seen.has(k))continue;const o=sk.get(k);if(o){o.b=Math.min(o.b||0,m.b||0);o.due=Math.min(o.due,m.due);continue}const n=Object.assign({},m,{k});sk.set(k,n);srs.push(n)}
   S.mis=mis;S.srs=srs;S.srsV=2;save()}}catch(e){}
 const okLang=m=>!m.d||!m.d.l||m.d.l===lang();
 /* greșeli: fără duel; după o greșeală acceptată, întrebarea iese din SRS */
 const _mr=misRecord;misRecord=function(q,ok,kind){if(kind==='duel')return;const r=_mr.apply(this,arguments);
  try{if(!ok&&q){const k=q.rk||misKey(q);if((S.mis||[]).some(x=>x.k===k)&&(S.srs||[]).some(x=>x.k===k)){S.srs=S.srs.filter(x=>x.k!==k);save()}}}catch(e){}return r};
 /* SRS: cheia originală la recapitulare; nu adaugă ce e deja la greșeli */
 srsRecord=function(q,ok,kind){try{S.srs=S.srs||[];const k=q.rk||misKey(q);const DAY=864e5;let m=S.srs.find(x=>x.k===k);
  if(kind==='rev'){if(m){if(ok){m.b++;if(m.b>=SRS_DAYS.length)S.srs=S.srs.filter(x=>x!==m);else m.due=Date.now()+SRS_DAYS[m.b]*DAY}else S.srs=S.srs.filter(x=>x!==m);save()}return}
  if(!srsOk(q,kind))return;if(!ok){if(m){S.srs=S.srs.filter(x=>x!==m);save()}return}
  if(!m&&!(S.mis||[]).some(x=>x.k===k)){S.srs.push({k,d:misSer(q),b:0,due:Date.now()+SRS_DAYS[0]*DAY});if(S.srs.length>300)S.srs.splice(0,S.srs.length-300);save()}}catch(e){}};
 /* recapitularea: greșelile întâi, fără dubluri, doar limba curentă */
 const misOnly=()=>(S.mis||[]).filter(m=>m.due<=Date.now()&&m.d&&m.d.opts&&okLang(m));
 const srsOnly=()=>{const mk=new Set((S.mis||[]).map(x=>x.k));return(S.srs||[]).filter(m=>m.due<=Date.now()&&m.d&&m.d.opts&&okLang(m)&&!mk.has(m.k))};
 srsDue=srsOnly;misDue=function(){return misOnly().concat(srsOnly())};
 revStart=function(){const mis=misOnly(),sr=srsOnly();if(!mis.length&&!sr.length){toast('🎉 '+t('rev_done'));home();return}
  const seen=new Set(),list=[];for(const m of shuffle(mis.slice()).slice(0,6).concat(shuffle(sr.slice()))){if(seen.has(m.k))continue;seen.add(m.k);list.push(Object.assign({},m.d,{rk:m.k,opts:shuffle(m.d.opts.slice())}));if(list.length>=10)break}
  start('mix',{list,kind:'rev',title:'🔁 '+t(sr.length?'srs_t':'rev_t'),again:'revStart()',extra:{col:'#06d6a0'}})};
 window.__srsKey=key2; /* pentru teste */
}catch(e){}})();

/* Claude 2026-12-06 – Design animat PicoFamilyKids (direcția aprobată de Cipri, predată de ChatGPT):
   pictograme SVG originale, multicolore, pseudo-3D (formă + latură mai închisă + reflex alb), animații discrete de 3 s,
   decalate; carduri pastel (alb → culoare), colțuri 20px, umbră discretă, bază reliefată 4px; atingere elastică ~550 ms.
   Pico NU e atins: nimic din .pico / .pimg nu e selectat sau modificat. Simbolurile din întrebări nu sunt înlocuite.
   Animațiile se opresc în fundal, respectă prefers-reduced-motion și opțiunea „Animații” din Zona părinților. Offline. */
(function(){try{
 if(typeof show!=='function'||typeof home!=='function')return;
 const C={v:['#8b5cf6','#6d3fd6','#ede7ff'],b:['#3b82f6','#2563c9','#e3eeff'],m:['#2ec4a6','#1f9c84','#ddf7f1'],g:['#f6b93b','#d99415','#fff3d6'],p:['#f472b6','#d9468f','#ffe4f1'],c:['#fb7a5c','#de5a3d','#ffe7e0'],s:['#7c8db5','#5d6d93','#e8edf7'],t:['#22b8cf','#1592a6','#dcf6fa']};
 /* fiecare pictogramă: [temă, conținut SVG pe 64×64; „S”=latura închisă, „F”=fața, „H”=reflex] */
 const I={
  calc:['b',`<rect x="14" y="10" width="36" height="46" rx="8" fill="S"/><rect x="14" y="7" width="36" height="45" rx="8" fill="F"/><rect x="19" y="12" width="26" height="10" rx="3" fill="#fff"/><g class="a-blink">${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${19+c*9}" y="${26+r*8}" width="7" height="6" rx="2" fill="${r===2&&c===2?'#f6b93b':'#fff'}"/>`).join('')).join('')}</g>`],
  book:['v',`<path d="M8 18q12-6 24 2q12-8 24-2v32q-12-6-24 2q-12-8-24-2z" fill="S"/><path d="M8 15q12-6 24 2v32q-12-8-24-2z" fill="F"/><g class="a-flip"><path d="M32 17q12-8 24-2v32q-12-6-24 2z" fill="F"/><path d="M35 21q9-5 18-1v24q-9-4-18 1z" fill="#fff"/></g><path d="M11 20q9-4 18 1v24q-9-5-18-1z" fill="#fff"/>`],
  tube:['t',`<path d="M24 8h16v4h-2v28a6 6 0 0 1-12 0V12h-2z" fill="S" transform="translate(2 3)"/><path d="M24 8h16v4h-2v28a6 6 0 0 1-12 0V12h-2z" fill="#fff" stroke="F" stroke-width="3"/><path d="M28 30h8v10a4 4 0 0 1-8 0z" fill="F"/><g class="a-bub"><circle cx="32" cy="34" r="2" fill="#fff"/><circle cx="34" cy="28" r="1.6" fill="F"/><circle cx="30" cy="24" r="1.3" fill="F"/></g>`],
  globe:['b',`<circle cx="33" cy="35" r="22" fill="S"/><circle cx="32" cy="32" r="22" fill="F"/><clipPath id="gc_ID"><circle cx="32" cy="32" r="22"/></clipPath><g clip-path="url(#gc_ID)"><g class="a-spin"><path d="M10 22q8-6 14 0t10 10-6 14-8 10M44 12q6 8 0 14t4 12 6 12M-34 22q8-6 14 0t10 10-6 14-8 10" stroke="#2ec4a6" stroke-width="7" fill="none" stroke-linecap="round"/></g></g><ellipse cx="24" cy="22" rx="6" ry="4" fill="#fff" opacity=".5"/>`],
  temple:['g',`<path d="M8 22L32 8l24 14z" fill="S" transform="translate(0 3)"/><path d="M8 22L32 8l24 14z" fill="F"/><rect x="10" y="22" width="44" height="5" fill="S"/>${[0,1,2,3].map(i=>`<rect x="${14+i*10}" y="28" width="6" height="20" rx="2" fill="#fff"/>`).join('')}<rect x="8" y="48" width="48" height="7" rx="2" fill="F"/><rect x="8" y="53" width="48" height="3" fill="S"/><g class="a-shine"><circle cx="32" cy="17" r="3" fill="#fff"/></g>`],
  notes:['p',`<g class="a-sway"><path d="M24 14l24-6v30" stroke="S" stroke-width="5" fill="none" stroke-linecap="round" transform="translate(2 2)"/><path d="M24 14l24-6v30M24 14v30" stroke="F" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="18" cy="45" rx="8" ry="6" fill="F"/><ellipse cx="42" cy="39" rx="8" ry="6" fill="F"/><ellipse cx="16" cy="43" rx="3" ry="2" fill="#fff" opacity=".7"/></g>`],
  pad:['v',`<path d="M14 22h36q10 0 10 16 0 12-8 12-5 0-9-7H21q-4 7-9 7-8 0-8-12 0-16 10-16z" fill="S" transform="translate(0 3)"/><path d="M14 22h36q10 0 10 16 0 12-8 12-5 0-9-7H21q-4 7-9 7-8 0-8-12 0-16 10-16z" fill="F"/><rect x="14" y="30" width="12" height="4" rx="2" fill="#fff"/><rect x="18" y="26" width="4" height="12" rx="2" fill="#fff"/><g class="a-blink"><circle cx="44" cy="29" r="3" fill="#f6b93b"/><circle cx="50" cy="35" r="3" fill="#f472b6"/></g>`],
  cup:['g',`<path d="M18 10h28v14a14 14 0 0 1-28 0z" fill="S" transform="translate(2 2)"/><path d="M18 10h28v14a14 14 0 0 1-28 0z" fill="F"/><path d="M18 14h-6v4a8 8 0 0 0 8 8M46 14h6v4a8 8 0 0 1-8 8" stroke="F" stroke-width="4" fill="none"/><rect x="29" y="37" width="6" height="9" fill="S"/><rect x="20" y="46" width="24" height="8" rx="3" fill="F"/><g class="a-shine"><path d="M32 14l2.4 5 5.4.6-4 3.7 1.1 5.3-4.9-2.7-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z" fill="#fff"/></g>`],
  map:['c',`<path d="M6 16l16-6 20 6 16-6v38l-16 6-20-6-16 6z" fill="#e3eeff" stroke="#7c8db5" stroke-width="2"/><path d="M22 10v38M42 16v38" stroke="#7c8db5" stroke-width="2"/><g class="a-bob"><path d="M40 8a10 10 0 0 1 10 10c0 8-10 18-10 18S30 26 30 18A10 10 0 0 1 40 8z" fill="F"/><circle cx="40" cy="18" r="4" fill="#fff"/></g>`],
  cards:['p',`<g class="a-flip"><rect x="8" y="14" width="26" height="36" rx="5" fill="#8b5cf6" transform="rotate(-10 21 32)"/><rect x="11" y="18" width="20" height="28" rx="3" fill="#ede7ff" transform="rotate(-10 21 32)"/></g><rect x="30" y="12" width="26" height="36" rx="5" fill="S" transform="translate(1 3)"/><rect x="30" y="12" width="26" height="36" rx="5" fill="F"/><path d="M43 22l2 4 4.5.5-3.3 3 1 4.4-4.2-2.3-4.2 2.3 1-4.4-3.3-3 4.5-.5z" fill="#fff"/>`],
  chart:['m',`<rect x="8" y="50" width="48" height="5" rx="2" fill="#7c8db5"/>${[[12,30,'#3b82f6'],[24,20,'#2ec4a6'],[36,36,'#3b82f6'],[48,12,'#2ec4a6']].map(([x,h,c],i)=>`<g class="a-grow" style="animation-delay:${i*.2}s"><rect x="${x+1}" y="${50-h}" width="8" height="${h}" rx="2" fill="#0003"/><rect x="${x}" y="${48-h}" width="8" height="${h}" rx="2" fill="${c}"/></g>`).join('')}`],
  gear:['s',`<g class="a-turn"><path d="M28 6h8l1.5 7 5 2 6-4 5.6 5.6-4 6 2 5 7 1.5v8l-7 1.5-2 5 4 6-5.6 5.6-6-4-5 2L36 58h-8l-1.5-7-5-2-6 4-5.6-5.6 4-6-2-5L5 36v-8l7-1.5 2-5-4-6L15.6 9.9l6 4 5-2z" fill="F"/><circle cx="32" cy="32" r="9" fill="#fff"/></g>`],
  puzzle:['m',`<path d="M10 14h14a5 5 0 1 1 10 0h14v14a5 5 0 1 1 0 10v14H34a5 5 0 1 0-10 0H10V38a5 5 0 1 0 0-10z" fill="S" transform="translate(2 3)"/><path d="M10 14h14a5 5 0 1 1 10 0h14v14a5 5 0 1 1 0 10v14H34a5 5 0 1 0-10 0H10V38a5 5 0 1 0 0-10z" fill="F"/><circle cx="20" cy="22" r="3" fill="#fff" opacity=".6"/>`],
  chat:['b',`<path d="M8 14q0-6 6-6h30q6 0 6 6v18q0 6-6 6H22l-10 8v-8q-4-1-4-6z" fill="S" transform="translate(2 3)"/><path d="M8 14q0-6 6-6h30q6 0 6 6v18q0 6-6 6H22l-10 8v-8q-4-1-4-6z" fill="F"/><g class="a-blink"><circle cx="20" cy="23" r="3" fill="#fff"/><circle cx="29" cy="23" r="3" fill="#fff"/><circle cx="38" cy="23" r="3" fill="#fff"/></g><path d="M30 34h22q6 0 6 6v8q0 4-4 5v7l-8-7H30q-6 0-6-6" fill="#f472b6"/>`],
  pencil:['g',`<g class="a-sway"><path d="M14 50l4-12 26-26 8 8-26 26z" fill="S" transform="translate(2 2)"/><path d="M14 50l4-12 26-26 8 8-26 26z" fill="F"/><path d="M44 12l8 8 3-3a3 3 0 0 0 0-4l-4-4a3 3 0 0 0-4 0z" fill="#f472b6"/><path d="M14 50l4-12 8 8z" fill="#ffe4c4"/><path d="M14 50l1.5-4.5 3 3z" fill="#555"/></g>`],
  abc:['v',`<rect x="8" y="12" width="48" height="40" rx="10" fill="S" transform="translate(0 3)"/><rect x="8" y="12" width="48" height="40" rx="10" fill="F"/><text x="32" y="40" font-size="20" font-weight="900" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif">ABC</text>`],
  coin:['g',`<g class="a-turn2"><circle cx="33" cy="35" r="20" fill="S"/><circle cx="32" cy="32" r="20" fill="F"/><circle cx="32" cy="32" r="14" fill="none" stroke="#fff" stroke-width="2.5" opacity=".8"/><text x="32" y="39" font-size="20" font-weight="900" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif">€</text></g>`],
  shield:['m',`<path d="M32 6l20 8v14c0 14-9 24-20 30C21 52 12 42 12 28V14z" fill="S" transform="translate(2 3)"/><path d="M32 6l20 8v14c0 14-9 24-20 30C21 52 12 42 12 28V14z" fill="F"/><path d="M23 31l6 6 12-13" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
  laptop:['t',`<rect x="12" y="12" width="40" height="28" rx="4" fill="S" transform="translate(1 2)"/><rect x="12" y="12" width="40" height="28" rx="4" fill="F"/><rect x="16" y="16" width="32" height="20" rx="2" fill="#fff"/><g class="a-blink"><path d="M21 24l-3 3 3 3M43 24l3 3-3 3M29 31l6-10" stroke="F" stroke-width="2.5" fill="none" stroke-linecap="round"/></g><path d="M6 44h52l-4 8H10z" fill="#7c8db5"/>`],
  dice:['c',`<rect x="12" y="12" width="40" height="40" rx="10" fill="S" transform="translate(2 3)"/><g class="a-turn2"><rect x="12" y="12" width="40" height="40" rx="10" fill="F"/>${[[22,22],[42,22],[32,32],[22,42],[42,42]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`).join('')}</g>`],
  clock:['b',`<circle cx="33" cy="35" r="22" fill="S"/><circle cx="32" cy="32" r="22" fill="F"/><circle cx="32" cy="32" r="17" fill="#fff"/><path d="M32 32V21" stroke="#2563c9" stroke-width="4" stroke-linecap="round"/><g class="a-turn" style="transform-origin:32px 32px"><path d="M32 32h11" stroke="#f472b6" stroke-width="3" stroke-linecap="round"/></g><circle cx="32" cy="32" r="3" fill="#2563c9"/>`],
  brain:['p',`<path d="M24 12a9 9 0 0 1 8 4 9 9 0 0 1 16 6 9 9 0 0 1 2 16 9 9 0 0 1-12 12 9 9 0 0 1-12 0 9 9 0 0 1-12-12 9 9 0 0 1 2-16 9 9 0 0 1 8-10z" fill="S" transform="translate(1 3)"/><path d="M24 12a9 9 0 0 1 8 4 9 9 0 0 1 16 6 9 9 0 0 1 2 16 9 9 0 0 1-12 12 9 9 0 0 1-12 0 9 9 0 0 1-12-12 9 9 0 0 1 2-16 9 9 0 0 1 8-10z" fill="F"/><path d="M32 16v34M24 26q4 4 8 0M32 36q4 4 8 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><g class="a-shine"><circle cx="46" cy="14" r="3" fill="#f6b93b"/></g>`],
  shapes:['c',`<g class="a-bob"><path d="M18 8l14 24H4z" fill="#f6b93b"/></g><rect x="34" y="10" width="22" height="22" rx="4" fill="#3b82f6"/><circle cx="22" cy="44" r="12" fill="F"/><path d="M44 36l6 10-6 10-6-10z" fill="#2ec4a6"/>`],
  wind:['t',`<g class="a-sway"><path d="M8 24h30a8 8 0 1 0-8-8M8 34h40a8 8 0 1 1-8 8M8 44h20" stroke="F" stroke-width="6" fill="none" stroke-linecap="round"/></g>`],
  star:['g',`<path d="M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="S" transform="translate(1 3)"/><g class="a-shine"><path d="M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="F"/></g><path d="M26 22l4-8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`],
  school:['c',`<path d="M8 26L32 10l24 16" fill="none" stroke="S" stroke-width="5" stroke-linejoin="round" transform="translate(0 3)"/><rect x="12" y="26" width="40" height="28" rx="3" fill="F"/><path d="M8 26L32 10l24 16" fill="none" stroke="F" stroke-width="5" stroke-linejoin="round"/><rect x="27" y="40" width="10" height="14" rx="2" fill="#fff"/><rect x="17" y="32" width="7" height="7" rx="1.5" fill="#fff"/><rect x="40" y="32" width="7" height="7" rx="1.5" fill="#fff"/><g class="a-sway"><path d="M32 10V2l8 3-8 3" fill="#f6b93b"/></g>`],
  tree:['m',`<rect x="29" y="38" width="6" height="16" rx="2" fill="#a0673a"/><g class="a-sway"><circle cx="32" cy="26" r="16" fill="S"/><circle cx="31" cy="24" r="15" fill="F"/><circle cx="25" cy="19" r="4" fill="#fff" opacity=".4"/></g>`],
  target:['c',`<circle cx="33" cy="35" r="22" fill="S"/><circle cx="32" cy="32" r="22" fill="F"/><circle cx="32" cy="32" r="15" fill="#fff"/><circle cx="32" cy="32" r="9" fill="F"/><g class="a-bob"><path d="M32 32L52 12M46 10l6 2 2 6" stroke="#3b82f6" stroke-width="4" fill="none" stroke-linecap="round"/></g>`],
  house:['b',`<path d="M8 30L32 10l24 20" fill="none" stroke="S" stroke-width="6" stroke-linejoin="round" transform="translate(0 3)"/><rect x="14" y="28" width="36" height="26" rx="4" fill="F"/><path d="M8 30L32 10l24 20" fill="none" stroke="F" stroke-width="6" stroke-linejoin="round"/><rect x="27" y="38" width="10" height="16" rx="2" fill="#fff"/>`],
  island:['t',`<ellipse cx="32" cy="50" rx="26" ry="7" fill="#3b82f6"/><ellipse cx="32" cy="46" rx="18" ry="6" fill="#f6b93b"/><path d="M33 46q-2-14 2-26" stroke="#a0673a" stroke-width="4" fill="none" stroke-linecap="round"/><g class="a-sway" style="transform-origin:35px 20px"><path d="M35 20q-12-6-20 2q10-2 20-2zM35 20q12-8 20 0q-10-2-20 0zM35 20q-4-12 4-14q-2 8-4 14z" fill="F"/></g>`],
  child:['p',`<circle cx="32" cy="20" r="11" fill="#ffd7b5"/><path d="M21 18q2-10 11-10t11 10q-6-5-11-3t-11 3z" fill="#a0673a"/><path d="M16 56q0-20 16-20t16 20z" fill="S" transform="translate(0 2)"/><path d="M16 56q0-20 16-20t16 20z" fill="F"/><circle cx="28" cy="20" r="1.5" fill="#333"/><circle cx="36" cy="20" r="1.5" fill="#333"/><path d="M28 25q4 3 8 0" stroke="#333" stroke-width="1.5" fill="none" stroke-linecap="round"/>`],
  family:['v',`<circle cx="20" cy="18" r="8" fill="#ffd7b5"/><circle cx="44" cy="18" r="8" fill="#ffd7b5"/><circle cx="32" cy="32" r="6" fill="#ffd7b5"/><path d="M8 54q0-24 12-24t12 24z" fill="F"/><path d="M32 54q0-24 12-24t12 24z" fill="#f472b6"/><g class="a-bob"><path d="M24 56q0-14 8-14t8 14z" fill="#f6b93b"/></g>`],
  english:['b',`<path d="M8 14q0-6 6-6h36q6 0 6 6v22q0 6-6 6H26l-10 8v-8h-2q-6 0-6-6z" fill="S" transform="translate(1 3)"/><path d="M8 14q0-6 6-6h36q6 0 6 6v22q0 6-6 6H26l-10 8v-8h-2q-6 0-6-6z" fill="F"/><text x="32" y="33" font-size="17" font-weight="900" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif">EN</text>`],
  cross:['g',`<path d="M28 6h8v14h14v8H36v28h-8V28H14v-8h14z" fill="S" transform="translate(2 2)"/><path d="M28 6h8v14h14v8H36v28h-8V28H14v-8h14z" fill="F"/><g class="a-shine"><circle cx="32" cy="24" r="3" fill="#fff"/></g>`],
  balloon:['c',`<path d="M32 48q-2 6 2 10" stroke="#7c8db5" stroke-width="2" fill="none"/><g class="a-bob"><ellipse cx="33" cy="26" rx="16" ry="19" fill="S"/><ellipse cx="32" cy="24" rx="16" ry="19" fill="F"/><path d="M29 43h6l-3 5z" fill="F"/><ellipse cx="26" cy="16" rx="4" ry="6" fill="#fff" opacity=".5"/></g>`],
  bolt:['g',`<path d="M36 4L14 36h16l-4 24 24-34H34z" fill="S" transform="translate(2 2)"/><g class="a-blink"><path d="M36 4L14 36h16l-4 24 24-34H34z" fill="F"/></g>`],
  basket:['c',`<path d="M16 26q0-16 16-16t16 16" stroke="#a0673a" stroke-width="4" fill="none"/><path d="M8 26h48l-6 28H14z" fill="S" transform="translate(0 2)"/><path d="M8 26h48l-6 28H14z" fill="F"/><path d="M18 30l3 20M32 30v20M46 30l-3 20" stroke="#fff" stroke-width="2.5" opacity=".7"/><g class="a-bob"><circle cx="26" cy="22" r="6" fill="#f472b6"/><circle cx="38" cy="21" r="6" fill="#2ec4a6"/></g>`],
  run:['m',`<g class="a-sway"><circle cx="38" cy="12" r="6" fill="F"/><path d="M36 20l-8 14 8 8-4 14M28 34l-12 6M34 24l10 6 8-4M36 42l10 10" stroke="F" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`],
  sword:['s',`<path d="M14 50L46 18M50 14l-6 0 0 6M18 50l-6 6M14 42l8 8" stroke="F" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M50 50L18 18M14 14l6 0 0 6M46 50l6 6M50 42l-8 8" stroke="#f6b93b" stroke-width="5" fill="none" stroke-linecap="round"/>`]};
 /* emoji → pictogramă (doar în navigare și pe carduri, nu în întrebări) */
 const MAP={'🧭':'globe','🏝':'island','🧒':'child','👨‍👩‍👧':'family','👨‍👩‍👧‍👦':'family','🇬🇧':'english','✝':'cross','⛪':'cross','🎈':'balloon','⚡':'bolt','🧺':'basket','🏃':'run','🔢':'calc','➗':'calc','🧮':'calc','📚':'book','📖':'book','📕':'book','🔬':'tube','🧪':'tube','🌍':'globe','🌎':'globe','🌏':'globe','🧭':'globe','🏛':'temple','🎵':'notes','🎶':'notes','🎼':'notes','🎮':'pad','🕹':'pad','🏆':'cup','🥇':'cup','🗺':'map','🃏':'cards','🎴':'cards','📊':'chart','📈':'chart','⚙':'gear','🧩':'puzzle','💬':'chat','✏':'pencil','✍':'pencil','🔤':'abc','💶':'coin','💰':'coin','🛡':'shield','💻':'laptop','🎲':'dice','🕒':'clock','⏰':'clock','🧠':'brain','🔺':'shapes','🌬':'wind','⭐':'star','🌟':'star','🏫':'school','🎒':'school','🌳':'tree','🎯':'target','🏠':'house','⚔':'sword'};
 const SEL='.sg-journey-button > span, .subj .ic, .wbic, .quick-icon, .nwic, .magic-game .aemo, .actile > span, .sg-journey-button > span[aria-hidden="true"], .sg-play-art > b, .explore-card .eic, .msi';
 let n=0;
 function svg(name){const d=I[name];if(!d)return '';const c=C[d[0]];const id='pf'+(++n);
  return `<svg class="pfk-ic" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${d[1].replace(/="S"/g,`="${c[1]}"`).replace(/="F"/g,`="${c[0]}"`).replace(/_ID/g,id)}</svg>`}
 function paint(root){try{(root||document).querySelectorAll(SEL).forEach(el=>{if(el.closest('.pico,.pimg,.q,.qtext,.opts,.vis')||el.dataset.pfk)return;
   const im=el.querySelector('img');const raw=(el.dataset.pfkE||(im&&im.alt)||el.textContent||'').trim().replace(/️/g,'');const name=MAP[raw];if(!name)return;
   el.dataset.pfk='1';el.dataset.pfkE=raw;el.classList.add('pfk-icw');el.innerHTML=svg(name);el.setAttribute('aria-hidden','true');
   const tile=el.closest('.subj,.worldbtn,.magic-quick-card,.actile,.nwbtn,.magic-game,.explore-card,.sg-journey-button');if(tile&&!tile.style.getPropertyValue('--pc')){const c=C[I[name][0]];tile.style.setProperty('--pc',c[2]);tile.style.setProperty('--pcd',c[0]);tile.classList.add('pfk-tile')}
   el.style.animationDelay=((n%7)*0.37)+'s'})}catch(e){}}
 /* ChatGPT etapa 1 (pictograme outline) e înlocuită de acest design: refacem emoji-urile originale dacă au fost deja schimbate */
 const css=`.pfk-icw{display:inline-grid!important;place-items:center;line-height:1;font-size:0!important;background:none!important;border:0!important;box-shadow:none!important}
.pfk-icw .pfk-ic{width:clamp(44px,13vw,64px);height:clamp(44px,13vw,64px);display:block;overflow:visible;filter:drop-shadow(0 2px 1px #0002)}
.wbic.pfk-icw .pfk-ic,.quick-icon.pfk-icw .pfk-ic,.nwic.pfk-icw .pfk-ic{width:clamp(40px,11vw,54px);height:clamp(40px,11vw,54px)}
.msi.pfk-icw .pfk-ic{width:34px;height:34px}
.pfk-tile{background:linear-gradient(160deg,#fff 30%,var(--pc,#ede7ff) 100%)!important;border-radius:20px!important;box-shadow:0 4px 0 color-mix(in srgb,var(--pcd,#8b5cf6) 35%,#fff),0 6px 14px #3a2a6a14!important;color:#2b2160}
.pfk-pop{animation:pfkPop .55s cubic-bezier(.34,1.56,.64,1)}
@keyframes pfkPop{0%{transform:scale(1)}30%{transform:scale(.93)}70%{transform:scale(1.05)}100%{transform:scale(1)}}
.pfk-ic .a-bob{animation:pfkBob 3s ease-in-out infinite}.pfk-ic .a-sway{animation:pfkSway 3s ease-in-out infinite;transform-origin:32px 40px}
.pfk-ic .a-spin{animation:pfkSpin 6s linear infinite}.pfk-ic .a-bub{animation:pfkBub 3s ease-in infinite}.pfk-ic .a-shine{animation:pfkShine 3s ease-in-out infinite;transform-origin:32px 20px}
.pfk-ic .a-flip{animation:pfkFlip 3s ease-in-out infinite;transform-origin:32px 32px}.pfk-ic .a-blink{animation:pfkBlink 3s ease-in-out infinite}
.pfk-ic .a-grow{animation:pfkGrow 3s ease-in-out infinite;transform-origin:32px 50px}.pfk-ic .a-turn{animation:pfkTurn 8s linear infinite;transform-origin:32px 32px}.pfk-ic .a-turn2{animation:pfkTurn2 3s ease-in-out infinite;transform-origin:32px 32px}
@keyframes pfkBob{50%{transform:translateY(-3px)}}@keyframes pfkSway{25%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}
@keyframes pfkSpin{from{transform:translateX(0)}to{transform:translateX(44px)}}@keyframes pfkBub{0%{transform:translateY(4px);opacity:0}30%{opacity:1}100%{transform:translateY(-12px);opacity:0}}
@keyframes pfkShine{50%{transform:scale(1.25);opacity:.75}}@keyframes pfkFlip{50%{transform:scaleX(.82)}}@keyframes pfkBlink{50%{opacity:.55}}
@keyframes pfkGrow{50%{transform:scaleY(.82)}}@keyframes pfkTurn{to{transform:rotate(360deg)}}@keyframes pfkTurn2{50%{transform:rotate(-10deg)}}
body.pfk-still .pfk-ic *,body.pfk-hidden .pfk-ic *{animation:none!important}
@media (prefers-reduced-motion:reduce){.pfk-ic *{animation:none!important}.pfk-pop{animation:none}}`;
 const st=document.createElement('style');st.id='pfk-design';st.textContent=css;document.head.appendChild(st);
 const still=()=>document.body.classList.toggle('pfk-still',S.anim===false);
 document.addEventListener('visibilitychange',()=>document.body.classList.toggle('pfk-hidden',document.hidden));
 document.addEventListener('pointerdown',e=>{try{if(S.anim===false)return;const t=e.target.closest('.pfk-tile');if(!t||t.closest('.pico'))return;t.classList.remove('pfk-pop');void t.offsetWidth;t.classList.add('pfk-pop')}catch(x){}},{passive:true});
 const _show=show;show=function(){const r=_show.apply(this,arguments);paint();still();return r};
 const _home=home;home=function(){const r=_home.apply(this,arguments);paint();still();return r};
 /* Zona părinților: Animații pornite / oprite */
 const TX={ro:'✨ Animații',it:'✨ Animazioni',en:'✨ Animations',es:'✨ Animaciones',fr:'✨ Animations',de:'✨ Animationen',nb:'✨ Animasjoner',pl:'✨ Animacje'};
 if(typeof parents==='function'){const _p=parents;parents=function(){const r=_p.apply(this,arguments);try{const a=[...document.querySelectorAll('.card.mt')].pop();if(a)a.insertAdjacentHTML('afterend',`<div class="card mt"><h2 style="margin:0 0 6px">${TX[S.lang||LC]||TX.en}</h2><div class="chips"><button class="chip ${S.anim!==false?'on':''}" onclick="S.anim=true;save();parents()">✅</button><button class="chip ${S.anim===false?'on':''}" onclick="S.anim=false;save();parents()">⛔</button></div></div>`)}catch(e){}return r}}
 /* elemente adăugate mai târziu (de ex. de interfața actualizată): pictate la următorul cadru */
 let pend=false;try{new MutationObserver(()=>{if(pend)return;pend=true;requestAnimationFrame(()=>{pend=false;paint()})}).observe(document.body,{childList:true,subtree:true})}catch(e){}
 paint();still();
 window.__pfkIcons=Object.keys(I); /* pentru teste */
}catch(e){}})();
