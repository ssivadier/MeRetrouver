/* =============================================================================
   Me Retrouver — JavaScript commun à toutes les pages (sans dépendance)
   1 Menu mobile · 2 Apparition au défilement · 3 En-tête fixe au défilement
   4 Suivi Google Analytics
   ============================================================================= */
(() => {
  'use strict';
  const doc = document;

  /* 1. Menu mobile ---------------------------------------------------------- */
  const toggle = doc.querySelector('[data-menu-toggle]');
  const menu = doc.getElementById('site-menu');
  if (toggle && menu) {
    const setOpen = (open, refocus) => {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      if (open) menu.querySelector('a')?.focus();
      if (!open && refocus) toggle.focus();
    };
    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
    doc.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) setOpen(false, true);
    });
    doc.addEventListener('mousedown', (e) => {
      if (menu.classList.contains('is-open') && !menu.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false);
    });
  }

  /* 2. Apparition au défilement --------------------------------------------- */
  const items = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-visible'));
  }

  /* 3. En-tête : posé sur la première bande, il devient une barre fixe dès qu'on défile ------ */
  const header = doc.querySelector('.site-header');
  if (header) {
    let stuck = false;
    const update = () => {
      const next = window.scrollY > 140;
      if (next !== stuck) {
        stuck = next;
        header.classList.toggle('is-stuck', next);
      }
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* 4. Google Analytics : événement de conversion sur « Prendre RDV » --------- */
  doc.addEventListener('click', (e) => {
    if (e.target.closest('[data-booking]') && typeof window.gtag === 'function') {
      window.gtag('event', 'take_rdv_click', {
        event_category: 'conversion',
        event_label: 'booking_button',
        value: 1,
        transport_type: 'beacon',
      });
    }
  });
})();
