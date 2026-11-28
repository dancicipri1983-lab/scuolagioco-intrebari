/* Preview overlays the original screen renderers and keeps their event handlers. */
(() => {
  const normalize = value => String(value || '').normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();
  const identity = q => JSON.stringify([normalize(q.q), normalize(q.vis)]);
  const previousKey = q => (String(q.q) + (q.vis || '')).slice(0, 80);
  let savedHistory;
  let history;
  let legacyHistory;
  let legacySet;
  let selecting = null;
  function recent() {
    if (savedHistory !== S.previewHistory || !history) {
      savedHistory = S.previewHistory;
      history = new Map((savedHistory || []).map((key, index) => [key, index]));
    }
    return history;
  }
  function rank(q) {
    if (legacyHistory !== S.qSeen || !legacySet) {
      legacyHistory = S.qSeen;
      legacySet = new Set(legacyHistory || []);
    }
    return recent().get(identity(q)) ?? (legacySet.has(previousKey(q)) ? -1 : -2);
  }
  function valid(q) {
    return q && Array.isArray(q.opts) && q.opts.length >= 2 && q.opts.includes(q.a);
  }

  qMark = function (q) {
    const keys = recent();
    const key = identity(q);
    keys.delete(key);
    keys.set(key, Date.now());
    while (keys.size > 900) keys.delete(keys.keys().next().value);
    savedHistory = S.previewHistory = [...keys.keys()];
    // Reindex after moving an item so new entries always sort last after restart.
    history = new Map(savedHistory.map((value, index) => [value, index]));
    save();
  };

  const originalBank = fromBank;
  fromBank = function (bank, grade, level) {
    if (!selecting) return originalBank(bank, grade, level);
    const target = Math.max(0, grade + (level - 1) * .75);
    let best;
    for (const item of bank) {
      if (!Number.isFinite(item.g) || selecting.has(identity(item))) continue;
      // Prefer the age band, then easier review and finally the nearest higher grade.
      const band = item.g > grade + 1 ? 2 : item.g < grade - 2 ? 1 : 0;
      const gap = Math.abs(item.g - target);
      const group = band === 0 ? 0 : band * 20 + gap;
      const distance = gap + Math.random() * .5;
      const seen = rank(item);
      if (!best || (group - best.group || seen - best.seen || distance - best.distance) < 0) {
        best = {item, group, seen, distance};
      }
    }
    const chosen = best?.item;
    return chosen ? Q(chosen.q, chosen.a, chosen.w, {vis: chosen.vis, visc: chosen.vis ? 'emo' : ''}) : null;
  };

  function choose(subjects, used, fixedLevel, useAI = false, plain = false) {
    let oldest = null;
    selecting = used;
    try {
      for (const sid of subjects) {
        const subject = SM[sid];
        if (!subject) continue;
        const level = Math.max(0, Math.min(S.cls <= 1 ? 1 : 2, Math.round(fixedLevel ?? getLvl(sid))));
        let generated = useAI && aiReady() && Math.random() < .45 ? aiTake(sid) : null;
        for (let attempt = 0; attempt < 24; attempt++) {
          let q = generated;
          generated = null;
          if (!q) {
            try { q = subject.g(S.cls, level); } catch { continue; }
          }
          if (!valid(q) || (plain && q.extra) || used.has(identity(q))) continue;
          q.sid = sid;
          const seen = rank(q);
          if (seen === -2) return q;
          if (!oldest || seen < oldest.seen) oldest = {q, seen};
        }
      }
      return oldest?.q || null;
    } finally {
      selecting = null;
    }
  }

  genQ = function () {
    if (sess.list) return sess.list[sess.i];
    const subjects = sess.id === 'mix' ? shuffle(SUBJ.map(s => s.id)) : [sess.id];
    const question = choose(subjects, sess.used, sess.fl, sess.kind === 'quiz');
    if (question) sess.used.add(identity(question));
    return question;
  };
  startDaily = function () {
    refreshSubj();
    const done = S.daily === dayKey();
    const used = new Set();
    const list = [];
    const order = shuffle(SUBJ.map(s => s.id));
    for (let index = 0; index < 10; index++) {
      const subjects = order.slice(index % order.length).concat(order.slice(0, index % order.length));
      const question = choose(subjects, used, null, true);
      if (!question) break;
      used.add(identity(question));
      list.push(question);
    }
    if (!list.length) return errBox(t('err_title'));
    start('mix', {list, mult: done ? 1 : 2, title: '📅 ' + t('daily'), kind: 'daily',
      again: 'home()', extra: {col: '#7250db'}});
  };

  const islandQuestions = islQs;
  islQs = function (index, count, level) {
    const subjects = ISL[index].sub().filter(id => SM[id]);
    const used = new Set();
    const questions = [];
    for (let step = 0; step < count; step++) {
      const question = choose(shuffle(subjects), used, level, false, true);
      if (!question) break;
      questions.push(question);
      used.add(identity(question));
    }
    // Preserve the original win thresholds if a small bank cannot fill a level.
    return questions.length === count ? questions : islandQuestions(index, count, level);
  };

  const voice = lxSay;
  let clip;
  const stop = stopSpeak;
  stopSpeak = function () {
    if (clip) {
      clip.onerror = null;
      clip.pause();
      clip = null;
    }
    return stop.apply(this, arguments);
  };
  lxSay = function (text, lang = lxSt().t) {
    const path = lxAuRel(lang, text);
    if (S.lxTts || !globalThis.previewAudio.has(path)) return voice(text, lang);
    stopSpeak();
    const audio = clip = new Audio(path);
    const fallback = () => {
      if (clip !== audio) return;
      clip = null;
      voice(text, lang);
    };
    audio.onerror = fallback;
    audio.onended = () => { if (clip === audio) clip = null; };
    picoTalk(1300);
    audio.play().catch(fallback);
  };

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
  const art = (name, role = '') => `<img class="preview-art ${role}" src="preview/art/${name}.webp" alt="" draggable="false">`;
  const appear = show;
  show = function (html, name) {
    appear(html, name);
    const surface = app.querySelector('.scr');
    surface?.querySelectorAll('.avp img, .preview-art').forEach(image => {
      image.loading = 'lazy';
      image.decoding = 'async';
    });
    if (name === 'quiz') {
      surface.querySelectorAll('.opt').forEach((option, index) => option.dataset.letter = String.fromCharCode(65 + index));
      const mascot = surface.querySelector('.qpico .pbase');
      if (mascot) mascot.src = 'pico/think.webp';
    }
  };

  globalThis.previewProfile = function () {
    stopSpeak();
    stopGame();
    show(`${backBar(words()[1])}<section class="preview-profile">
      <div class="preview-avatar">${S.avt ? avSVG(S.avt, 104) : esc(S.av)}</div>
      <h1>${esc(S.name)}</h1><p>${clsLabel(S.cls)}</p><strong>⭐ ${S.stars}</strong>
      <button class="big pri" onclick="avatarScr()">${t('av_t')}</button></section>
      <div class="preview-destinations">
        <button onclick="prizes()">${art('chest')}<b>${words()[2]}</b></button>
        <button onclick="wardrobe()">${picoSVG(92, '', 'hi')}<b>Pico</b></button>
        <button onclick="houseScr()">${art('castle')}<b>${t('ho_t')}</b></button>
        <button onclick="gate()">${art('science')}<b>${t('parents_area')}</b></button>
      </div>`, 'preview-profile');
  };

  const originalHome = home;
  home = function () {
    originalHome();
    const root = app.querySelector('.home-v2');
    if (!root) return;
    const hero = root.querySelector('.magic-hero');
    hero?.classList.remove('ilhero');
    hero?.style.removeProperty('background-image');
    hero?.style.removeProperty('background-size');
    hero?.style.removeProperty('background-position');
    const mascot = hero?.querySelector('.hero-mascot');
    if (mascot) {
      mascot.innerHTML = `<button class="preview-pico-button" onclick="welcomePico(true)" aria-label="Pico">${picoSVG(160, 'bob', 'hi')}</button>`;
      mascot.querySelector('.pico')?.removeAttribute('onclick');
    }
    const actions = root.querySelector('.magic-top-actions');
    actions?.insertAdjacentHTML('beforeend', `<button class="magic-icon-btn" onclick="previewProfile()" aria-label="${words()[1]}">${S.avt ? avSVG(S.avt, 26) : esc(S.av)}</button>`);
    hero?.insertAdjacentHTML('afterend', `<nav class="preview-destinations" aria-label="${words()[0]}">
      <button onclick="islScr()">${art('map')}<b>${t('is_t')}</b></button>
      <button onclick="adventureMenu()">${art('book')}<b>${t('adv')}</b></button>
      <button onclick="prizes()">${art('chest')}<b>${words()[2]}</b></button>
    </nav>`);
  };

  const originalPrizes = prizes;
  prizes = function () {
    originalPrizes();
    app.querySelector('.scr > .card')?.insertAdjacentHTML('beforebegin',
      `<section class="preview-prize-banner">${art('chest')}<strong>⭐ ${S.stars}</strong></section>`);
  };

  const destinations = ['science', 'rocket', 'map', 'book', 'chest', 'castle'];
  islScr = function () {
    stopSpeak();
    stopGame();
    const progress = islSt();
    const names = tA('is_n');
    show(`${backBar(t('is_t'))}<div class="preview-islands">
      ${ISL.map((island, index) => {
        const locked = index > progress.u;
        const points = progress.l[index];
        return `<button class="preview-island" ${locked ? 'disabled' : `onclick="islOpen(${index})"`}>
          ${art(destinations[index])}<b>${esc(names[index])}</b>
          <small>${locked ? '🔒 ' + t('is_lock') : '⭐ ' + Math.min(points, 4) + '/4'}</small>
        </button>`;
      }).join('')}</div>`, 'isl');
  };

  const bundled = JSON.parse(globalThis.previewPack);
  delete globalThis.previewPack;
  if (!PACK || packVer() < bundled.v) {
    PACK = packClean(bundled);
    packSubjects();
    packChars();
    for (const key in BK) delete BK[key];
  }
  S.upd = null;
  if (S.cls != null) home();
  else onboard();
})();
