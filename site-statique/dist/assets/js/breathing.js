/* =============================================================================
   Me Retrouver — exercice « Respirez avec moi » (accueil)
   Le cercle grandit 4 s (inspiration) puis se referme 6 s (expiration) : voir @keyframes inhale dans main.css.
   Un compte à rebours discret accompagne chaque phase ; l'exercice s'arrête de lui-même
   après data-cycles cycles (6 × 10 s = 1 minute) et affiche un mot de fin.
   Les mots affichés viennent des attributs data-* du bloc (home.json, section breath).
   ============================================================================= */
(() => {
  'use strict';
  const card = document.querySelector('[data-breath]');
  if (!card) return;
  const button = card.querySelector('[data-breath-toggle]');
  const phase = card.querySelector('[data-breath-phase]');
  const count = card.querySelector('[data-breath-count]');
  const { idle, inhale, exhale, start, stop, done } = card.dataset;
  const CYCLES = Number(card.dataset.cycles) || 6;
  const INHALE_S = 4;
  const EXHALE_S = 6;
  let timers = [];
  let cyclesDone = 0;

  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const clearAll = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };

  // Affiche 4, 3, 2, 1 (ou 6 … 1) pendant une phase
  const countdown = (seconds) => {
    for (let s = 0; s < seconds; s += 1) later(() => { if (count) count.textContent = String(seconds - s); }, s * 1000);
  };

  const cycle = () => {
    if (cyclesDone >= CYCLES) {
      finish();
      return;
    }
    phase.textContent = inhale;
    countdown(INHALE_S);
    later(() => {
      phase.textContent = exhale;
      countdown(EXHALE_S);
      later(() => {
        cyclesDone += 1;
        cycle();
      }, EXHALE_S * 1000);
    }, INHALE_S * 1000);
  };

  // Garde le cercle visible : après le clic, l'animation ne doit pas sortir de l'écran
  const keepInView = () => {
    const r = card.getBoundingClientRect();
    if (r.top < 80 || r.bottom > window.innerHeight - 16) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      card.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
    }
  };

  const setRunning = (on, message) => {
    card.classList.toggle('is-running', on);
    card.classList.toggle('is-done', Boolean(message));
    button.textContent = on ? stop : start;
    clearAll();
    if (count) count.textContent = '';
    if (on) {
      cyclesDone = 0;
      cycle();
      keepInView();
    } else {
      phase.textContent = message || idle;
    }
  };

  const finish = () => setRunning(false, done);

  button.addEventListener('click', () => setRunning(!card.classList.contains('is-running')));
  // L'exercice s'arrête si on change d'onglet (sinon le décompte et l'animation se désynchronisent)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && card.classList.contains('is-running')) setRunning(false);
  });
})();
