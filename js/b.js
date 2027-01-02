/* ============================================================
   HALUL BOATS — LAYOUT B, multi-page shell behaviour
   Theme, header, mobile drawer, scroll progress, reveals,
   counters, lightbox, enquiry form. Loaded on every page.
   ============================================================ */
(function () {
'use strict';
var D = document, root = D.documentElement;
var $  = function (q, c) { return (c || D).querySelector(q); };
var $$ = function (q, c) { return Array.prototype.slice.call((c || D).querySelectorAll(q)); };
var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
root.className += ' js';

/* ---------------------------------------------------------- theme */
(function () {
  var KEY = 'halul-theme', btn = $('#thm');
  try { var v = localStorage.getItem(KEY); if (v === 'light' || v === 'dark') root.setAttribute('data-theme', v); } catch (e) {}
  var DEF = root.getAttribute('data-skin') === 'a' ? 'light' : 'dark';
  if (!root.getAttribute('data-theme')) root.setAttribute('data-theme', DEF);
  if (btn) btn.addEventListener('click', function () {
    var n = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', n);
    try { localStorage.setItem(KEY, n); } catch (e) {}
  });
})();

/* ---------------------------------------------------------- header, drawer, progress */
(function () {
  var hd = $('#mast'), prg = $('#prg'), brg = $('#brg'), drw = $('#drw');
  function onScroll () {
    var y = scrollY, h = D.body.scrollHeight - innerHeight;
    if (hd) hd.classList.toggle('up', y > 40);
    if (prg) prg.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  if (brg && drw) {
    brg.addEventListener('click', function () {
      var o = drw.classList.toggle('open');
      brg.classList.toggle('x', o);
      brg.setAttribute('aria-expanded', o ? 'true' : 'false');
      D.body.style.overflow = o ? 'hidden' : '';
    });
    $$('#drw a').forEach(function (a) {
      a.addEventListener('click', function () {
        drw.classList.remove('open'); brg.classList.remove('x');
        brg.setAttribute('aria-expanded', 'false'); D.body.style.overflow = '';
      });
    });
  }
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drw && drw.classList.contains('open')) brg.click();
  });
})();

/* ---------------------------------------------------------- reveals */
var io = null;
function arm () {
  if (RM) { $$('.rv').forEach(function (e) { e.classList.add('in'); }); return; }
  if (!io) io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .05 });
  $$('.rv:not(.in)').forEach(function (e) {
    if (e.getBoundingClientRect().top < innerHeight * .95) e.classList.add('in'); else io.observe(e);
  });
}
addEventListener('scroll', arm, { passive: true });
arm();

/* ---------------------------------------------------------- counters */
(function () {
  var els = $$('[data-count]'); if (!els.length) return;
  var ran = false;
  function run () {
    if (ran) return; ran = true;
    els.forEach(function (el) {
      var to = +el.getAttribute('data-count'), sfx = el.getAttribute('data-suffix') || '', t0 = null;
      if (RM) { el.textContent = to + sfx; return; }
      requestAnimationFrame(function step (ts) {
        if (!t0) t0 = ts;
        var k = Math.min(1, (ts - t0) / 1500), e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(to * e) + sfx;
        if (k < 1) requestAnimationFrame(step);
      });
    });
  }
  var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { run(); o.disconnect(); } }, { threshold: .2 });
  o.observe(els[0].closest('section, div, header') || els[0]);
  setTimeout(run, 2600);
})();

/* ---------------------------------------------------------- lightbox */
(function () {
  var lb = $('#lb'); if (!lb) return;
  var img = $('#lbi'), cap = $('#lbc');
  D.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lb]');
    if (b) {
      img.src = b.getAttribute('data-lb');
      if (cap) cap.textContent = b.getAttribute('data-cap') || '';
      lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
      D.body.style.overflow = 'hidden'; return;
    }
    if (e.target === lb || (e.target.closest && e.target.closest('#lbx'))) close();
  });
  function close () { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); D.body.style.overflow = ''; }
  addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();

/* ---------------------------------------------------------- enquiry form */
(function () {
  var f = $('#frm'); if (!f) return;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('#fN'), m = $('#fE'), out = $('#fMsg'), bad = false;
    [n, m].forEach(function (x) { if (x) x.classList.remove('bad'); });
    if (n && !n.value.trim()) { n.classList.add('bad'); bad = true; }
    if (m && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.value.trim())) { m.classList.add('bad'); bad = true; }
    if (bad) { out.className = 'fine'; out.textContent = 'A name and a working email are both needed.'; return; }
    out.className = 'fine fok';
    out.textContent = 'Thank you \u2014 the yard will come back within one working day.';
    f.reset();
  });
})();

/* ---------------------------------------------------------- download gate */
(function () {
  var g = $('#gate'); if (!g) return;
  var want = null;
  $$('[data-file]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      want = { href: b.getAttribute('data-file'), name: b.getAttribute('data-name') || 'Halul Boats' };
      $('#gateWhat').textContent = want.name;
      g.classList.add('open'); g.setAttribute('aria-hidden', 'false');
      D.body.style.overflow = 'hidden';
      setTimeout(function () { var i = $('#gN'); if (i) i.focus(); }, 180);
    });
  });
  function close () { g.classList.remove('open'); g.setAttribute('aria-hidden', 'true'); D.body.style.overflow = ''; }
  g.addEventListener('click', function (e) {
    if (e.target === g || (e.target.closest && e.target.closest('#gateX'))) close();
  });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && g.classList.contains('open')) close(); });

  var gf = $('#gateForm');
  if (gf) gf.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('#gN'), m = $('#gE'), out = $('#gMsg'), bad = false;
    [n, m].forEach(function (x) { x.classList.remove('bad'); });
    if (!n.value.trim()) { n.classList.add('bad'); bad = true; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.value.trim())) { m.classList.add('bad'); bad = true; }
    if (bad) { out.className = 'fine'; out.textContent = 'Both a name and a working email are required.'; return; }
    out.className = 'fine fok'; out.textContent = 'Thank you \u2014 your download is starting.';
    var a = D.createElement('a');
    a.href = want.href; a.download = ''; a.rel = 'noopener';
    D.body.appendChild(a); a.click(); D.body.removeChild(a);
    setTimeout(function () { close(); gf.reset(); out.textContent = ''; }, 1600);
  });
})();
})();
