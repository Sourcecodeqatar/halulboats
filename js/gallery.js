/* Halul Boats — gallery page. Standalone: shares css/site.css only. */
(function () {
  'use strict';
  var D = document, root = D.documentElement;
  var $ = function (s, c) { return (c || D).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || D).querySelectorAll(s)); };
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.className += ' js';

  /* ---------- theme (same key as the main site) ---------- */
  (function () {
    var KEY = 'halul-theme', btn = $('#themer'), mq = matchMedia('(prefers-color-scheme: dark)');
    function active() { return root.getAttribute('data-theme') || (mq.matches ? 'dark' : 'light'); }
    function paint() {
      if (!btn) return;
      var d = active() === 'dark';
      btn.setAttribute('aria-label', d ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('title', d ? 'Light theme' : 'Dark theme');
    }
    try { var v = localStorage.getItem(KEY); if (v === 'light' || v === 'dark') root.setAttribute('data-theme', v); } catch (e) {}
    paint();
    if (btn) btn.addEventListener('click', function () {
      var n = active() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', n);
      try { localStorage.setItem(KEY, n); } catch (e) {}
      paint();
    });
    try { mq.addEventListener('change', paint); } catch (e) {}
  })();

  /* ---------- nav ---------- */
  (function () {
    var bar = $('#scrollbar'), burger = $('#burger'), mob = $('#mobnav');
    addEventListener('scroll', function () {
      var h = D.body.scrollHeight - innerHeight;
      if (bar) bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
    }, { passive: true });
    if (burger) burger.addEventListener('click', function () {
      var o = mob.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
    $$('#mobnav a').forEach(function (a) {
      a.addEventListener('click', function () {
        mob.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false');
      });
    });
  })();

  /* ---------- the collection ----------
     cat: fleet | water | detail | yard | events        */
  var CATS = [
    ['all', 'All categories'], ['fleet', 'The fleet'], ['water', 'On the water'],
    ['detail', 'Details & finish'], ['events', 'Shows & events'], ['build', 'Build & craft']
  ];
  var ITEMS = [
    { t: 'photo', cat: 'water',  src: 'img/g3.jpg',      big: 1, cap: 'Halul 40 at the Pearl after dark' },
    { t: 'video', cat: 'water',  src: 'media/hero.mp4',  poster: 'media/hero-poster.jpg',
      cap: 'Showreel — the range under way off Doha', dur: '0:16' },
    { t: 'photo', cat: 'fleet',  src: 'img/m33.jpg',     cap: 'Halul 33 — twin outboards, shallow draft' },
    { t: 'photo', cat: 'detail', src: 'img/g2.jpg',      cap: 'Glass-bridge helm with twin displays' },
    { t: 'photo', cat: 'water',  src: 'img/g5.jpg',      cap: 'Halul 36 running off Lusail' },
    { t: 'video', cat: 'build',  src: 'media/laminate-build.mp4', poster: 'media/laminate-poster.jpg',
      cap: 'How a hull is built — seven plies, laid by hand', dur: '0:18' },
    { t: 'photo', cat: 'events', src: 'img/g9.jpg',      big: 1, cap: 'The 52 on show under Halul colours' },
    { t: 'photo', cat: 'fleet',  src: 'img/m44.jpg',     cap: 'Halul 44 — quad outboards' },
    { t: 'photo', cat: 'detail', src: 'img/g4.jpg',      cap: 'Teak sole and open cockpit on the 38' },
    { t: 'photo', cat: 'water',  src: 'img/g10.jpg',     cap: 'Enclosed pilothouse running offshore' },
    { t: 'photo', cat: 'fleet',  src: 'img/m52.jpg',     cap: 'Halul 52 — the flagship' },
    { t: 'photo', cat: 'events', src: 'img/g6.jpg',      cap: 'Underwater lighting at the marina' },
    { t: 'photo', cat: 'water',  src: 'img/g1.jpg',      cap: 'Halul 44 alongside at Old Doha Port' },
    { t: 'photo', cat: 'fleet',  src: 'img/m38.jpg',     cap: 'Halul 38 — teak and twin Honda' },
    { t: 'photo', cat: 'detail', src: 'img/g7.jpg',      cap: 'Halul 33 from above, twin outboards' },
    { t: 'photo', cat: 'events', src: 'img/g8.jpg',      cap: 'Alongside at the marina, early evening' },
    { t: 'photo', cat: 'fleet',  src: 'img/m36.jpg',     cap: 'Halul 36 — twin Mercury 400' },
    { t: 'photo', cat: 'fleet',  src: 'img/m40.jpg',     cap: 'Halul 40 — dusk at the Pearl' }
  ];

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var media = 'all', cat = 'all', shown = [];

  /* category chips */
  $('#galCat').innerHTML = CATS.map(function (c, i) {
    return '<button class="chip' + (i === 0 ? ' is-on' : '') + '" data-cat="' + c[0] + '">' + esc(c[1]) + '</button>';
  }).join('');

  var grid = $('#galGrid'), empty = $('#galEmpty'), count = $('#galCount');

  function render() {
    shown = ITEMS.filter(function (it) {
      return (media === 'all' || it.t === media) && (cat === 'all' || it.cat === cat);
    });
    grid.innerHTML = shown.map(function (it, i) {
      var label = CATS.filter(function (c) { return c[0] === it.cat; })[0];
      var inner = it.t === 'video'
        ? '<img src="' + it.poster + '" alt="" loading="lazy">' +
          '<span class="gtile__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.2 19 12 8 18.8Z"/></svg></span>' +
          '<span class="gtile__dur mono">' + esc(it.dur) + '</span>'
        : '<img src="' + it.src + '" alt="' + esc(it.cap) + '" loading="lazy">';
      return '<button class="gtile' + (it.big ? ' gtile--big' : '') + ' rv" data-i="' + i + '"' +
             ' style="transition-delay:' + Math.min(i, 8) * 0.05 + 's" aria-label="' + esc(it.cap) + '">' +
             inner +
             '<span class="gtile__meta"><span class="gtile__cat mono">' + esc(label ? label[1] : it.cat) + '</span>' +
             '<span class="gtile__cap">' + esc(it.cap) + '</span></span></button>';
    }).join('');
    empty.hidden = shown.length > 0;
    count.textContent = shown.length + (shown.length === 1 ? ' item' : ' items');
    arm();
  }

  var io = null;
  function arm() {
    if (RM) { $$('.rv').forEach(function (e) { e.classList.add('in'); }); return; }
    if (!io) io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    $$('.rv:not(.in)').forEach(function (e) {
      if (e.getBoundingClientRect().top < innerHeight * 0.96) e.classList.add('in'); else io.observe(e);
    });
  }

  D.addEventListener('click', function (e) {
    var m = e.target.closest('[data-media]');
    if (m) {
      media = m.getAttribute('data-media');
      $$('#galMedia .chip').forEach(function (b) {
        var on = b.getAttribute('data-media') === media;
        b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      render(); return;
    }
    var c = e.target.closest('[data-cat]');
    if (c) {
      cat = c.getAttribute('data-cat');
      $$('#galCat .chip').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-cat') === cat); });
      render(); return;
    }
    var g = e.target.closest('.gtile');
    if (g) openLb(+g.getAttribute('data-i'));
  });

  /* ---------- lightbox: photos and video ---------- */
  var lb = $('#lb'), stage = $('#lbStage'), cap = $('#lbCap'), at = 0;
  function openLb(i) {
    at = i; paintLb();
    lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
    D.body.style.overflow = 'hidden';
  }
  function closeLb() {
    lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true');
    D.body.style.overflow = ''; stage.innerHTML = '';
  }
  function paintLb() {
    var it = shown[at]; if (!it) return;
    stage.innerHTML = it.t === 'video'
      ? '<video src="' + it.src + '" poster="' + it.poster + '" controls autoplay loop playsinline></video>'
      : '<img src="' + it.src + '" alt="' + esc(it.cap) + '">';
    cap.textContent = (at + 1) + ' / ' + shown.length + '  ·  ' + it.cap;
  }
  function step(d) { at = (at + d + shown.length) % shown.length; paintLb(); }
  $('#lbX').addEventListener('click', closeLb);
  $('#lbP').addEventListener('click', function () { step(-1); });
  $('#lbN').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  addEventListener('keydown', function (e) {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  render();
  addEventListener('scroll', arm, { passive: true });
})();
