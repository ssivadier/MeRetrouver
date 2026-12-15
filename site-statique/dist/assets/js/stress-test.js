/* Test de stress — calcule le score et affiche le niveau.
   Les questions, libellés et niveaux se modifient dans src/_data/stressTest.json */
(() => {
  'use strict';
  const form = document.getElementById('stress-form');
  const configEl = document.getElementById('stress-config');
  if (!form || !configEl) return;

  const { levels, max } = JSON.parse(configEl.textContent);
  const submit = document.getElementById('stress-submit');
  const result = document.getElementById('stress-result');
  const retry = document.getElementById('stress-retry');
  const questions = form.querySelectorAll('fieldset');

  const answered = () => [...questions].every((q) => q.querySelector('input:checked'));
  const score = () => [...form.querySelectorAll('input:checked')].reduce((sum, i) => sum + Number(i.value), 0);

  // Progression : « 3 / 6 réponses », puis le bouton s'active
  const progress = document.getElementById('stress-progress');
  const showProgress = () => {
    const done = [...questions].filter((q) => q.querySelector('input:checked')).length;
    if (progress) {
      progress.textContent = done === 0 ? progress.dataset.hint : progress.dataset.progress.replace('{done}', done);
    }
  };

  form.addEventListener('change', () => {
    submit.disabled = !answered();
    showProgress();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!answered()) return;
    const total = score();
    const level = levels.find((l) => total >= l.min && total <= l.max) || levels[0];

    result.dataset.tone = level.tone;
    result.querySelector('[data-score]').textContent = `${total} / ${max}`;
    result.querySelector('[data-label]').textContent = level.label;
    result.querySelector('[data-description]').textContent = level.description;
    const meter = result.querySelector('[role="progressbar"]');
    meter.setAttribute('aria-valuenow', total);
    meter.setAttribute('aria-label', `Score de stress : ${total} sur ${max}`);

    form.classList.add('form--locked');
    submit.hidden = true;
    if (progress) progress.hidden = true;
    result.hidden = false;
    // Lance la transition de la barre après l'affichage
    requestAnimationFrame(() => {
      result.querySelector('.meter__bar').style.width = `${(total / max) * 100}%`;
    });
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    result.focus({ preventScroll: true });
  });

  retry.addEventListener('click', () => {
    form.reset();
    form.classList.remove('form--locked');
    result.hidden = true;
    result.querySelector('.meter__bar').style.width = '0';
    submit.hidden = false;
    submit.disabled = true;
    if (progress) progress.hidden = false;
    showProgress();
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
