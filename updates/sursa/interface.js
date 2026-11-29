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
    hero.after(nav, explore);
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
    if (name === 'result' && ['isl', 'boss'].includes(sess?.kind) && sess.extra?.isl === 0) {
      const row = document.createElement('div');
      row.className = 'bar sg-journey-result';
      row.append(button(tA('is_n')[0], () => islOpen(0), '🌳'));
      app.querySelector('.scr')?.append(row);
    }
  };

  if (screen === 'home') home();
})();
