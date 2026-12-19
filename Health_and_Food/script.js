/**
 * Health & Food — Landing page
 * Accordéons et interactions
 */

document.addEventListener('DOMContentLoaded', function () {
  // Menu hamburger (mobile)
  const header = document.querySelector('.header');
  const navToggle = document.getElementById('nav-toggle-btn');
  const nav = document.getElementById('nav-menu');

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      const isOpen = header.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    });

    // Fermer le menu au clic sur un lien (ancres) pour une meilleure UX mobile
    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Ouvrir le menu');
      });
    });
  }

  // Prévention ~ nutrition : dévoiler le détail au clic (mobile / tactile)
  const preventionItems = document.querySelectorAll('.prevention-item[data-prevention]');
  preventionItems.forEach(function (item) {
    item.addEventListener('click', function () {
      item.classList.toggle('prevention-item-open');
    });
  });

  // Accordéons
  const accordions = document.querySelectorAll('[data-accordion]');

  accordions.forEach(function (accordion) {
    const trigger = accordion.querySelector('.accordion-trigger');
    const panel = accordion.querySelector('.accordion-panel');

    if (!trigger || !panel) return;

    trigger.addEventListener('click', function () {
      const isOpen = accordion.hasAttribute('data-open');

      // Fermer les autres
      accordions.forEach(function (other) {
        if (other !== accordion) {
          other.removeAttribute('data-open');
          const otherTrigger = other.querySelector('.accordion-trigger');
          const otherPanel = other.querySelector('.accordion-panel');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.style.maxHeight = null;
        }
      });

      if (isOpen) {
        accordion.removeAttribute('data-open');
        trigger.setAttribute('aria-expanded', 'false');
        panel.style.maxHeight = null;
      } else {
        accordion.setAttribute('data-open', '');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  // Réajuster hauteur des accordéons ouverts au redimensionnement
  window.addEventListener('resize', function () {
    accordions.forEach(function (accordion) {
      if (!accordion.hasAttribute('data-open')) return;
      const panel = accordion.querySelector('.accordion-panel');
      if (panel) panel.style.maxHeight = panel.scrollHeight + 'px';
    });
  });
});

// ============ Comment démarrer : animation compétence Gemini ============
(function () {
  var screen = document.getElementById('demo-screen');
  var steps = document.querySelectorAll('#demarrer-steps li');
  var replay = document.getElementById('demo-replay');
  if (!screen || !steps.length) return;
  var cursor = screen.querySelector('.demo-cursor');
  // phase de l'écran, étape surlignée, durée (ms), clic ?
  var timeline = [
    [0, 0, 1800, false],
    [1, 1, 2200, false],
    [2, 2, 1400, true],
    [3, 2, 1400, false],
    [3, 3, 1500, true],
    [4, 3, 3200, false]
  ];
  var i = 0, timer = null, loops = 0;
  function show(k) {
    var t = timeline[k];
    screen.setAttribute('data-phase', t[0]);
    steps.forEach(function (li, n) { li.classList.toggle('active', n === t[1]); });
    if (t[3]) {
      setTimeout(function () { cursor.classList.remove('click'); void cursor.offsetWidth; cursor.classList.add('click'); }, 850);
    }
  }
  function next() {
    show(i);
    var d = timeline[i][2];
    i = (i + 1) % timeline.length;
    if (i === 0) loops++;
    if (loops >= 3) { timer = null; return; } // s'arrête après 3 tours
    timer = setTimeout(next, d);
  }
  function start() { clearTimeout(timer); i = 0; loops = 0; next(); }
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    screen.setAttribute('data-phase', '3');
    steps.forEach(function (li) { li.classList.add('active'); });
  } else if ('IntersectionObserver' in window) {
    var started = false;
    new IntersectionObserver(function (entries, obs) {
      if (entries[0].isIntersecting && !started) { started = true; start(); obs.disconnect(); }
    }, { threshold: 0.3 }).observe(screen);
  } else { start(); }
  steps.forEach(function (li, n) {
    li.addEventListener('click', function () {
      clearTimeout(timer); timer = null;
      var k = [0, 1, 2, 4][n]; show(k);
    });
  });
  if (replay) replay.addEventListener('click', start);
})();
