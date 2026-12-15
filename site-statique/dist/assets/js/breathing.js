/* =============================================================================
   Me Retrouver — exercice « Respirez avec moi » (accueil)
   Le cercle grandit 4 s (inspiration) puis se referme 6 s (expiration) : voir @keyframes inhale dans main.css.
   Les mots affichés viennent des attributs data-* du bloc (home.json, section breath).
   ============================================================================= */
(() => {
  'use strict';
  const card = document.querySelector('[data-breath]');
  if (!card) return;
  const button = card.querySelector('[data-breath-toggle]');
  const phase = card.querySelector('[data-breath-phase]');
  const { idle, inhale, exhale, start, stop } = card.dataset;
  const INHALE_MS = 4000;
  const EXHALE_MS = 6000;
  let timer = 0;

  const cycle = () => {
    phase.textContent = inhale;
    timer = setTimeout(() => {
      phase.textContent = exhale;
      timer = setTimeout(cycle, EXHALE_MS);
    }, INHALE_MS);
  };

  // Garde le cercle visible : après le clic, l'animation ne doit pas sortir de l'écran
  const keepInView = () => {
    const r = card.getBoundingClientRect();
    if (r.top < 80 || r.bottom > window.innerHeight - 16) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      card.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
    }
  };

  const setRunning = (on) => {
    card.classList.toggle('is-running', on);
    button.textContent = on ? stop : start;
    clearTimeout(timer);
    if (on) {
      cycle();
      keepInView();
    } else {
      phase.textContent = idle;
    }
  };

  button.addEventListener('click', () => setRunning(!card.classList.contains('is-running')));
  // L'exercice s'arrête si on change d'onglet (sinon le décompte et l'animation se désynchronisent)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && card.classList.contains('is-running')) setRunning(false);
  });
})();
