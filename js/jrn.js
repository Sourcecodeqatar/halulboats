/* ============================================================
   HALUL BOATS — build journey (process.html)
   Draws the spine as you scroll, tracks the active stage in the
   sticky bar, and plays each stage icon on as it arrives.
   ============================================================ */
(function () {
'use strict';
var D = document;
var $  = function (q) { return D.querySelector(q); };
var $$ = function (q) { return Array.prototype.slice.call(D.querySelectorAll(q)); };
var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

var list = $('#jrn'); if (!list) return;
var items = $$('.jrn__i');
var prog  = $('#jrnProg');
var fill  = $('#jrnFill');
var now   = $('#jrnNow');
var title = $('#jrnTitle');
var bar   = $('#jrnbar');
var names = items.map(function (li) { var h = li.querySelector('h3'); return h ? h.textContent : ''; });

/* icon line-draw: measure each path, then release it when the stage arrives */
if (!RM) {
  $$('.jrn__ic path, .jrn__ic circle, .jrn__ic rect').forEach(function (p) {
    var len;
    try { len = p.getTotalLength ? p.getTotalLength() : 0; } catch (e) { len = 0; }
    if (!len) { // circles/rects without getTotalLength in some engines
      var b = p.getBBox ? p.getBBox() : null;
      len = b ? (b.width + b.height) * 2.4 : 180;
    }
    p.style.strokeDasharray  = len;
    p.style.strokeDashoffset = len;
  });
}

function play (li) {
  if (RM) return;
  $$('.jrn__ic path, .jrn__ic circle, .jrn__ic rect').forEach(function () {});
  var ps = li.querySelectorAll('.jrn__ic path, .jrn__ic circle, .jrn__ic rect');
  Array.prototype.forEach.call(ps, function (p, n) {
    p.style.transition = 'stroke-dashoffset .9s cubic-bezier(.2,.7,.3,1) ' + (n * 0.09 + 0.12) + 's';
    p.style.strokeDashoffset = 0;
  });
}

/* reveal each stage, then play its icon */
var io = new IntersectionObserver(function (es) {
  es.forEach(function (en) {
    if (!en.isIntersecting) return;
    en.target.classList.add('in');
    play(en.target);
    io.unobserve(en.target);
  });
}, { rootMargin: '0px 0px -12% 0px', threshold: 0.18 });
items.forEach(function (li) { io.observe(li); });

/* spine fill + sticky stage readout */
function onScroll () {
  var r = list.getBoundingClientRect();
  var mid = innerHeight * 0.52;
  var done = Math.min(1, Math.max(0, (mid - r.top) / r.height));
  if (prog) prog.style.height = (done * 100) + '%';
  if (fill) fill.style.width  = (done * 100) + '%';

  var cur = 0;
  for (var i = 0; i < items.length; i++) {
    if (items[i].getBoundingClientRect().top <= mid) cur = i;
  }
  if (now && now.textContent !== ('0' + (cur + 1)).slice(-2)) {
    now.textContent = ('0' + (cur + 1)).slice(-2);
    if (title) title.textContent = names[cur];
  }
  items.forEach(function (li, i) { li.classList.toggle('now', i === cur); });
  if (bar) bar.classList.toggle('show', r.top < mid && r.bottom > 160);
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();
})();
