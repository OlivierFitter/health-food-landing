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

// ============ Fenêtre « Avant d'ouvrir Gemini » (animation accélérée) ============
(function () {
  var SKIP_KEY = 'hf-skip-howto';
  var links = document.querySelectorAll('a[href*="gemini.google.com"]');
  if (!links.length) return;
  function skipWanted() { try { return localStorage.getItem(SKIP_KEY) === '1'; } catch (e) { return false; } }
  function setSkip(v) { try { if (v) localStorage.setItem(SKIP_KEY, '1'); else localStorage.removeItem(SKIP_KEY); } catch (e) {} }

  var onIndex = !!document.getElementById('demarrer');
  var legal = 'mentions-legales.html#donnees';
  var modal = document.createElement('div');
  modal.className = 'gem-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'gem-modal-title');
  modal.innerHTML =
    '<div class="gem-modal-box">' +
      '<button type="button" class="gem-modal-close" aria-label="Fermer">&times;</button>' +
      '<div class="gem-modal-text">' +
        '<h2 id="gem-modal-title">Avant d\'ouvrir Gemini</h2>' +
        '<p class="gem-modal-lead">Health &amp; Food est une <strong>compétence</strong> de Gemini. Une fois la page ouverte :</p>' +
        '<ol class="gem-modal-steps">' +
          '<li><span class="demarrer-num">1</span><span>Onglet <b>Compétences</b>, repérez <b>health-and-food-ii</b></span></li>' +
          '<li><span class="demarrer-num">2</span><span>Cliquez sur les <b>trois points ⋯</b></span></li>' +
          '<li><span class="demarrer-num">3</span><span>Cliquez sur <b>Utiliser</b>, puis décrivez votre repas</span></li>' +
        '</ol>' +
        '<a class="btn btn-primary gem-modal-go" target="_blank" rel="noopener" href="#">Lancer maintenant ' +
          '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>' +
        '<p class="gem-modal-privacy">Il faut un compte Google, et ce que vous écrivez ou envoyez part chez Google. <a href="' + legal + '">Vos données</a></p>' +
        '<label class="gem-modal-skip"><input type="checkbox" class="gem-modal-skipbox"> Ne plus afficher ce rappel</label>' +
      '</div>' +
      '<div class="gem-modal-phone" aria-hidden="true">' +
        '<div class="demo-screen fast" data-phase="0">' +
          '<div class="demo-view demo-skills">' +
            '<div class="demo-topbar"><span class="demo-burger"></span><span class="demo-pill">&#9906;&nbsp;&nbsp;+</span></div>' +
            '<div class="demo-tabs"><span>Découvrir</span><span>Connecteurs</span><span class="on">Compétences</span></div>' +
            '<div class="demo-h">Compétences</div>' +
            '<div class="demo-sub">Ajoutez ou créez des compétences pour étendre les capacités de Gemini</div>' +
            '<div class="demo-label">Installées (1)</div>' +
            '<div class="demo-row"><span class="demo-ico">&#9636;</span><span class="demo-txt"><b>health-and-food-ii</b><small>Analyse experte des repas…</small></span><span class="demo-dots">&middot;&middot;&middot;</span></div>' +
            '<div class="demo-menu"><div class="demo-item demo-use">Utiliser</div><div class="demo-item">Modifier avec Gemini</div><div class="demo-item">Modifier manuellement</div><div class="demo-item">Partager</div><div class="demo-item">Télécharger</div></div>' +
          '</div>' +
          '<div class="demo-view demo-chat">' +
            '<div class="demo-chat-head">health-and-food-ii</div>' +
            '<div class="demo-bubble demo-bot">Bonjour ! Décrivez votre repas ou envoyez une photo de votre assiette.</div>' +
            '<div class="demo-bubble demo-user">Midi : poulet grillé, riz, haricots verts</div>' +
            '<div class="demo-input">Écrivez ici…</div>' +
          '</div>' +
          '<span class="demo-cursor"></span>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  var screen = modal.querySelector('.demo-screen');
  var cursor = modal.querySelector('.demo-cursor');
  var steps = modal.querySelectorAll('.gem-modal-steps li');
  var go = modal.querySelector('.gem-modal-go');
  var skipBox = modal.querySelector('.gem-modal-skipbox');
  var closeBtn = modal.querySelector('.gem-modal-close');
  // [phase écran, étape surlignée, durée ms, clic ?] — version accélérée (~5 s)
  var timeline = [[0, -1, 400, false], [1, 0, 900, false], [2, 1, 800, true], [3, 1, 600, false], [3, 2, 900, true], [4, 2, 1600, false]];
  var i = 0, timer = null, lastFocus = null;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(k) {
    var t = timeline[k];
    screen.setAttribute('data-phase', t[0]);
    steps.forEach(function (li, n) { li.classList.toggle('active', n === t[1]); });
    if (t[3]) setTimeout(function () { cursor.classList.remove('click'); void cursor.offsetWidth; cursor.classList.add('click'); }, 480);
  }
  function tick() { show(i); var d = timeline[i][2]; i = (i + 1) % timeline.length; timer = setTimeout(tick, d); }
  function play() { clearTimeout(timer); i = 0; if (reduce) { screen.setAttribute('data-phase', '3'); steps.forEach(function (li) { li.classList.add('active'); }); } else { tick(); } }

  function open(href) {
    go.href = href;
    skipBox.checked = false;
    lastFocus = document.activeElement;
    modal.classList.add('open');
    document.body.classList.add('gem-modal-lock');
    play();
    go.focus();
  }
  function close() {
    clearTimeout(timer);
    modal.classList.remove('open');
    document.body.classList.remove('gem-modal-lock');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1 || skipWanted()) return; // ouverture directe
      e.preventDefault();
      if (header && header.classList) header.classList.remove('nav-open');
      open(a.href);
    });
  });
  var header = document.querySelector('.header');
  go.addEventListener('click', function () { if (skipBox.checked) setSkip(true); setTimeout(close, 50); });
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
  document.addEventListener('keydown', function (e) {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { // garder le focus dans la fenêtre
      var f = modal.querySelectorAll('a[href], button, input');
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
