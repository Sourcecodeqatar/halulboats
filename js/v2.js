/* ============================================================
   HALUL BOATS — LAYOUT B  "THE YARD"
   No dependencies. The centrepiece is a parametric boat that
   is redrawn from the configuration on every change — length,
   hull colour, topside, engine count and fitted options all
   change the drawing, in profile and in deck plan.
   ============================================================ */
(function () {
'use strict';

var D = document, root = D.documentElement;
var $  = function (q, c) { return (c || D).querySelector(q); };
var $$ = function (q, c) { return Array.prototype.slice.call((c || D).querySelectorAll(q)); };
var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
var NS = 'http://www.w3.org/2000/svg';
root.className += ' js';

var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) {
  return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]; }); };

/* ---------------------------------------------------------- theme */
var THEME = (function () {
  var KEY = 'halul-theme', btn = $('#thm'), mq = matchMedia('(prefers-color-scheme: dark)');
  function active(){ return root.getAttribute('data-theme') || 'dark'; }
  try { var v = localStorage.getItem(KEY); if (v === 'light' || v === 'dark') root.setAttribute('data-theme', v); } catch(e){}
  if (!root.getAttribute('data-theme')) root.setAttribute('data-theme', mq.matches ? 'dark' : 'dark');
  if (btn) btn.addEventListener('click', function(){
    var n = active() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', n);
    try { localStorage.setItem(KEY, n); } catch(e){}
  });
  return { get: active };
})();

/* ---------------------------------------------------------- content */
var MODELS = [
  { id:'33', name:'Halul 33', img:'img/m33.jpg', len:'33 ft', k:'The shallow-draft specialist',
    d:'Twelve aboard on 2.3 ft of draft — the banks north toward Al Khor and the flats off Al Wakrah, water a deep-draft import cannot reach.' },
  { id:'36', name:'Halul 36', img:'img/m36.jpg', len:'36 ft', k:'The all-rounder',
    d:'Half a metre more freeboard than the 33 and a proper hardtop over the helm, which matters more in July than any spec sheet suggests.' },
  { id:'38', name:'Halul 38', img:'img/m38.jpg', len:'38 ft', k:'Range and a soft ride',
    d:'A finer, faster hull with 1,100 litres aboard — built for owners whose priority is range and a soft ride rather than deck area.' },
  { id:'40', name:'Halul 40', img:'img/m40.jpg', len:'40 ft', k:'The long-range all-rounder',
    d:'The largest series hull and the natural choice for one boat that does everything. This is the boat people keep out after dark.' },
  { id:'44', name:'Halul 44', img:'img/m44.jpg', len:'44 ft', k:'The range topper',
    d:'Four engines on the transom, a glass bridge at the helm and a full-width lounge forward. The clearest statement of what the yard can do.' },
  { id:'52', name:'Halul 52', img:'img/m52.jpg', len:'52 ft', k:'The flagship',
    d:'Above forty feet we do not sell a model — we accept a commission, and the hull is set to your brief rather than inherited from a mould.' }
];

var BEATS = [
  ['01','Gelcoat and skin coat','NPG isophthalic gelcoat at 600–750 microns, then two plies of vinylester as the osmosis barrier at the waterline. The first millimetre is the one that decides how she looks in year eight.'],
  ['02','Glass, laid by hand','Chopped strand mat to suppress print-through, then ±45° and 0-90° stitched biaxial and triaxial E-glass, hand-laid and consolidated by roller against a polished female tool.'],
  ['03','Core, where it belongs','Closed-cell PVC foam in topsides, deck and sole — stiffness without weight. Below the waterline there is no core at all. An impact must never admit water into a sandwich.'],
  ['04','Structure and cure','Skin re-laminated and tabbed to stringers and bulkheads, catalyst ratio set to ambient, post-cured before fit-out. Roughly 30.6 mm of topside laminate, seven plies, nothing subcontracted.']
];

var COND = [
  ['droplet','Salinity','≈ 40 ppt','Roughly 15% saltier than open ocean. Every fastening is AISI 316L or better, dissimilar metals are isolated, anodes sized to a twelve-month cycle.'],
  ['thermo','Sea temperature','up to 35 °C','Raw-water cooling loses margin in summer. Heat exchangers and condensers are specified one bracket up so she holds output in August.'],
  ['sun','Air temperature','45 °C +','Gelcoat, adhesives and upholstery selected for UV and thermal cycling. Dark hulls are advised against, or compensated for in the laminate.'],
  ['waves','Sea state','short, steep chop','Shamal waves are close-period, not long swell. Wide beam, deadrise forward and reversed chines turn slam into lift.'],
  ['depth','Bathymetry','shoals & coral','Qatari cruising grounds are shallow. A 2.3–3.0 ft draft opens banks that deeper imported hulls cannot reach.'],
  ['wind','Airborne dust','frequent','Intakes, filtration and electronics enclosures specified for particulate ingress, with service intervals set accordingly.'],
  ['ruler','Tidal range','≈ 1.5–2.0 m','Small by ocean standards, but enough that boarding height, fenders and haul-out windows are planned rather than assumed.'],
  ['shield','Marine growth','year-round','Warm water never stops fouling. Antifouling specified for a twelve-month Gulf cycle, and running gear coated separately.']
];

var PROC = [
  ['Conversation','How you intend to use her, where you keep her, who is usually aboard. No drawings yet.'],
  ['Brief and budget','Honest numbers against honest scope. If the brief and the budget disagree, we say so now rather than at handover.'],
  ['Design freeze','Hull form, deadrise, tankage and structure set. Above 40 ft this is drawn from first principles.'],
  ['Tooling and lay-up','Laid against a polished female tool, ply by ply, consolidated by roller. You are welcome to watch.'],
  ['Structure','Stringers, bulkheads and tabbing. The part nobody ever sees and everything depends on.'],
  ['Fit-out','Console, seating, electrics, plumbing, climate, electronics. The long part.'],
  ['Rigging and commissioning','Engines hung, rigged and run. Systems proved dockside before she ever leaves.'],
  ['Sea trial and handover','Out on the water with you aboard. Snags listed, fixed, re-trialled, then the keys.']
];

var SVCS = [
  ['clock','Scheduled service','Annual haul-out, antifouling, anodes, engine service, systems check and a written report.'],
  ['bolt','Rapid repair','Same-day assessment on urgent faults; next-day start where parts allow.'],
  ['layers','Hull & gelcoat','Impact and structural repair, osmosis treatment, gelcoat restoration, fairing and full repaint.'],
  ['prop','Engines & repower','Diagnostics, servicing, outboard and inboard work, full repower with rigging and re-trial.'],
  ['sun','Systems','Electrical, air conditioning, plumbing, steering and electronics — the faults that actually ruin a day.'],
  ['snow','Seasonal care','Pre-season commissioning, summer lay-up, storage, wash and protection programmes.'],
  ['anchor','Haul-out & berthing','Lift, pressure wash and hardstand at our own yard, cradle storage, launch and berth coordination.'],
  ['shield','Survey & valuation','Pre-purchase and insurance condition surveys on any builder\u2019s hull, with a written report you can act on.']
];

var TL = [
  ['2004','The yard opens in Doha. First hulls laid for local owners.'],
  ['2009','First government order — patrol craft to specification.'],
  ['2014','Range extended past 40 ft; bespoke commissions begin.'],
  ['2019','Service and refit established as a business in its own right.'],
  ['2023','Flagship 52 launched — enclosed helm, beach-club transom.'],
  ['2026','Five hundredth hull delivered. Sixty government builds.']
];

var GAL = ['img/g3.jpg','img/g5.jpg','img/g1.jpg','img/g9.jpg','img/g4.jpg','img/g10.jpg','img/g7.jpg','img/g6.jpg','img/g8.jpg','img/g2.jpg'];

var ICON = {
  droplet:'<path d="M12 3s6 6.4 6 10.2A6 6 0 0 1 6 13.2C6 9.4 12 3 12 3z"/>',
  thermo:'<path d="M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.2 4.2l1.5 1.5M18.3 18.3l1.5 1.5M2 12h2M20 12h2M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5"/>',
  waves:'<path d="M2 7c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2M2 13c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2M2 19c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2"/>',
  depth:'<path d="M3 17l5-6 4 4 4-7 5 9"/><path d="M3 21h18"/>',
  wind:'<path d="M3 8h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 18h9"/>',
  ruler:'<path d="M3 15.5 15.5 3 21 8.5 8.5 21z"/><path d="M7 14l2 2M10 11l2 2M13 8l2 2"/>',
  shield:'<path d="M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6z"/><path d="M9.2 12l2 2 3.6-3.8"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.4 2"/>',
  bolt:'<path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12z"/>',
  layers:'<path d="M12 3 3 7.5 12 12l9-4.5z"/><path d="M3 12.5 12 17l9-4.5M3 17 12 21.5 21 17"/>',
  prop:'<circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 1-7 3-7s2 4-1 6M14 12c4 0 7 1 7 3s-4 2-6-1M12 14c0 4-1 7-3 7s-2-4 1-6M10 12c-4 0-7-1-7-3s4-2 6 1"/>',
  snow:'<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10"/>',
  anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V22M5 12H3a9 9 0 0 0 18 0h-2M8 11h8"/>'
};

/* ---------------------------------------------------------- loader */
(function () {
  var el = $('#ld'); if (!el) return;
  var bar = $('#ldBar'), pct = $('#ldPct'), msg = $('#ldMsg');
  var STEPS = [[0,'Opening the shed'],[28,'Laying up the hull'],[55,'Hanging the engines'],[82,'Casting off']];
  var p = 0, cur = -1, t0 = Date.now(), MIN = RM ? 0 : 1500, done = false;
  function paint(){
    var v = Math.round(p);
    bar.style.width = v + '%'; pct.textContent = (v < 10 ? '0' : '') + v;
    var s = 0; for (var i = 0; i < STEPS.length; i++) if (p >= STEPS[i][0]) s = i;
    if (s !== cur) { cur = s; msg.textContent = STEPS[s][1]; }
  }
  var tick = setInterval(function(){ p = Math.min(96, p + Math.random() * 5 + 1.8); paint(); }, 110);
  function finish(){
    if (done) return;
    var wait = MIN - (Date.now() - t0);
    if (wait > 0) { setTimeout(finish, wait); return; }
    done = true; clearInterval(tick); p = 100; paint();
    setTimeout(function(){ el.classList.add('done'); arm(); setTimeout(function(){ el.style.display='none'; }, 1100); }, RM ? 60 : 420);
  }
  if (D.readyState === 'complete') setTimeout(finish, 400); else addEventListener('load', function(){ setTimeout(finish, 300); });
  setTimeout(finish, 4500);
  paint();
})();

/* ---------------------------------------------------------- reveals */
var io = null;
function arm(){
  if (RM) { $$('.rv').forEach(function(e){ e.classList.add('in'); }); return; }
  if (!io) io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin:'0px 0px -8% 0px', threshold:.05 });
  $$('.rv:not(.in)').forEach(function(e){
    if (e.getBoundingClientRect().top < innerHeight * .95) e.classList.add('in'); else io.observe(e);
  });
}

/* ---------------------------------------------------------- counters */
(function(){
  var done = false;
  function run(){
    if (done) return; done = true;
    $$('[data-count]').forEach(function(el){
      var to = +el.getAttribute('data-count'), sfx = el.getAttribute('data-suffix') || '', t0 = null;
      if (RM) { el.textContent = to + sfx; return; }
      requestAnimationFrame(function step(ts){
        if (!t0) t0 = ts;
        var k = Math.min(1, (ts - t0) / 1600), e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(to * e) + sfx;
        if (k < 1) requestAnimationFrame(step);
      });
    });
  }
  setTimeout(run, 1900);
})();

/* ---------------------------------------------------------- rail + nav */
(function(){
  var rail = $('#rail'), prog = $('#railProg'), top = $('#top');
  var links = $$('#rail a[data-ch]');
  var secs = links.map(function(a){ return $(a.getAttribute('href')); });
  function onScroll(){
    var y = scrollY, h = D.body.scrollHeight - innerHeight;
    if (prog) prog.style.height = (h > 0 ? (y / h) * 100 : 0) + '%';
    if (top) top.classList.toggle('up', y > innerHeight * .6);
    var cur = 0;
    for (var i = 0; i < secs.length; i++) {
      if (secs[i] && secs[i].getBoundingClientRect().top <= innerHeight * .38) cur = i;
    }
    links.forEach(function(a, i){ a.classList.toggle('on', i === cur); });
  }
  addEventListener('scroll', onScroll, { passive:true });
  addEventListener('resize', onScroll);
  onScroll();

  var brg = $('#brg'), mnav = $('#mnav');
  if (brg) brg.addEventListener('click', function(){
    var o = mnav.classList.toggle('open');
    brg.setAttribute('aria-expanded', o ? 'true' : 'false');
    D.body.style.overflow = o ? 'hidden' : '';
  });
  $$('#mnav a').forEach(function(a){ a.addEventListener('click', function(){
    mnav.classList.remove('open'); brg.setAttribute('aria-expanded','false'); D.body.style.overflow = '';
  }); });
})();

/* ---------------------------------------------------------- 01 fleet rail */
(function(){
  var rail = $('#flRail'); if (!rail) return;
  rail.innerHTML = MODELS.map(function(m){
    return '<button class="fl" data-m="'+m.id+'">' +
      '<span class="fl__img"><img src="'+m.img+'" alt="'+esc(m.name)+'" loading="lazy">' +
        '<span class="fl__len mono">'+esc(m.len)+'</span>' +
        '<span class="fl__b"><span class="fl__k">'+esc(m.k)+'</span>' +
        '<span class="fl__n">'+esc(m.name)+'</span>' +
        '<span class="fl__d">'+esc(m.d)+'</span>' +
        '<span class="fl__go">Configure this hull <i class="arw"></i></span></span>' +
      '</span></button>';
  }).join('');

  var idx = $('#flIdx'), bar = $('#flBar'), prev = $('#flPrev'), next = $('#flNext');
  function step(){ var c = rail.querySelector('.fl'); return c ? c.offsetWidth + 20 : 420; }
  function sync(){
    var max = rail.scrollWidth - rail.clientWidth;
    var n = max > 0 ? Math.round(rail.scrollLeft / step()) : 0;
    n = Math.max(0, Math.min(MODELS.length - 1, n));
    idx.textContent = ('0'+(n+1)).slice(-2) + ' / 0' + MODELS.length;
    bar.style.width = (max > 0 ? Math.max(10, (rail.scrollLeft / max) * 100) : 18) + '%';
    prev.disabled = rail.scrollLeft < 8;
    next.disabled = rail.scrollLeft > max - 8;
  }
  rail.addEventListener('scroll', sync, { passive:true });
  prev.addEventListener('click', function(){ rail.scrollBy({ left:-step(), behavior:'smooth' }); });
  next.addEventListener('click', function(){ rail.scrollBy({ left: step(), behavior:'smooth' }); });
  addEventListener('resize', sync);
  sync();

  rail.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.fl'); if (!b) return;
    CFG.length = b.getAttribute('data-m');
    goStep(1);
    $('#build').scrollIntoView({ behavior:'smooth' });
  });
})();

/* ---------------------------------------------------------- static renders */
(function(){
  var b = $('#beats');
  if (b) b.innerHTML = BEATS.map(function(r){
    return '<div class="beat"><p class="beat__n mono">'+r[0]+'</p><h3>'+esc(r[1])+'</h3><p>'+esc(r[2])+'</p></div>';
  }).join('');

  var c = $('#cond');
  if (c) c.innerHTML = COND.map(function(r){
    return '<div><svg viewBox="0 0 24 24" aria-hidden="true">'+ICON[r[0]]+'</svg>' +
      '<h4>'+esc(r[1])+'</h4><b>'+esc(r[2])+'</b><p>'+esc(r[3])+'</p></div>';
  }).join('');

  var p = $('#proc');
  if (p) p.innerHTML = PROC.map(function(r, i){
    return '<li><span class="proc__n">'+('0'+(i+1)).slice(-2)+'</span><div><h4>'+esc(r[0])+'</h4><p>'+esc(r[1])+'</p></div></li>';
  }).join('');

  var s = $('#svc');
  if (s) s.innerHTML = SVCS.map(function(r){
    return '<div><svg viewBox="0 0 24 24" aria-hidden="true">'+ICON[r[0]]+'</svg>' +
      '<h4>'+esc(r[1])+'</h4><p>'+esc(r[2])+'</p></div>';
  }).join('');

  var t = $('#tl');
  if (t) t.innerHTML = TL.map(function(r){
    return '<li><b>'+esc(r[0])+'</b><span>'+esc(r[1])+'</span></li>';
  }).join('');

  var g = $('#gstrip');
  if (g) g.innerHTML = GAL.map(function(src, i){
    return '<button data-g="'+i+'" aria-label="Open image '+(i+1)+'"><img src="'+src+'" alt="" loading="lazy"></button>';
  }).join('');
})();

/* ---------------------------------------------------------- lightbox */
(function(){
  var lb = $('#lb'), img = $('#lbi');
  D.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-g]');
    if (b) { img.src = GAL[+b.getAttribute('data-g')]; lb.classList.add('open'); lb.setAttribute('aria-hidden','false'); D.body.style.overflow='hidden'; }
    if (e.target === lb || (e.target.closest && e.target.closest('#lbx'))) close();
  });
  function close(){ lb.classList.remove('open'); lb.setAttribute('aria-hidden','true'); D.body.style.overflow=''; }
  addEventListener('keydown', function(e){ if (e.key === 'Escape') close(); });
})();

/* ============================================================
   02  BUILD YOUR HALUL
   ============================================================ */

var COLOURS = {
  pearl:    ['#EDEAE4','Pearl white','The default, and the right answer in this climate.'],
  ice:      ['#D5DCE1','Ice grey','Hides salt haze between washes better than white.'],
  smoke:    ['#8A949A','Smoke','A working finish. Popular on charter and dive boats.'],
  graphite: ['#3A444A','Graphite','Striking, and hot. We compensate in the laminate.'],
  navy:     ['#1D3048','Deep navy','Classic, dark, and specified with eyes open.'],
  crimson:  ['#7E1B34','Halul crimson','The yard\u2019s own. Rarely asked for. Always remembered.']
};

var CFG = {
  purpose:'family', length:'40', colour:'pearl', top:'hardtop', power:'twin',
  deck:['bowsun','rods'], helm:['twin','radar'], comfort:['ac','lights']
};

var STEPS = [
  { id:'purpose', label:'Purpose', type:'single', key:'purpose',
    title:'How will you use her?',
    sub:'This is the first question we ask in the shed, and it quietly decides most of what follows.',
    note:'<b>Why it matters.</b> A boat optimised for twelve people on a Friday is not the same boat as one optimised for two anglers at 4 a.m. We would rather build the one you will actually use.',
    opts:[
      ['family','Family days & entertaining','Shade, seating and a settled platform at anchor.'],
      ['fishing','Offshore fishing','Range, rod stowage, live bait and a dry cockpit at speed.'],
      ['dive','Diving & watersports','A boarding door, deck space and somewhere to put wet kit.'],
      ['gov','Patrol, commercial or government','Duty cycle, specification compliance and parts you can get.'],
      ['cruise','Extended cruising','Tankage, climate, somewhere to sleep and shelter from the sun.']
    ] },

  { id:'length', label:'Length', type:'length', key:'length',
    title:'How long?',
    sub:'Length buys range, deck area and comfort in a chop. It also buys berth cost and draft.',
    note:'<b>Why it matters.</b> Draft is the number that decides where you can go in Qatar. The 33 works 2.3 ft of water and reaches banks a deeper imported hull simply cannot.',
    opts:[
      ['33','33','Shallowest draft'],['36','36','The all-rounder'],['38','38','Range & soft ride'],
      ['40','40','Does everything'],['44','44','Range topper'],['52','52','Bespoke commission']
    ] },

  { id:'colour', label:'Hull finish', type:'swatch', key:'colour',
    title:'Hull finish',
    sub:'NPG isophthalic gelcoat, 600–750 microns, twin-stage spray.',
    note:'<b>Why it matters.</b> A dark hull in Doha runs measurably hotter and shows thermal cycling sooner. We will build you one — we will also specify the laminate differently and tell you what to expect.',
    opts:[] },

  { id:'top', label:'Topside', type:'single', key:'top',
    title:'Shade and shelter',
    sub:'In this climate, the single biggest comfort decision on the boat.',
    note:'<b>Why it matters.</b> Between May and September the difference between a T-top and an enclosed helm is the difference between using the boat and talking about using it.',
    opts:[
      ['open','Open console','Clean, light, maximum deck. Best for short morning runs.'],
      ['ttop','T-top','Shade over the helm without closing the boat in. The common choice.'],
      ['hardtop','Hardtop','Solid roof, side supports, lighting and electronics mounted properly.'],
      ['pilot','Enclosed pilothouse','Air-conditioned helm. Year-round use, and the only sane answer above 44 ft.']
    ] },

  { id:'power', label:'Power', type:'single', key:'power',
    title:'Engines on the transom',
    sub:'Rigged, run and commissioned in-house before she leaves the yard.',
    note:'<b>Why it matters.</b> Offshore, the argument for more engines is not speed — it is reserve. Running home on three of four is an inconvenience. On one of two it is an incident.',
    opts:[
      ['twin','Twin outboard','The standard fit from 33 to 40. Efficient and simple.'],
      ['triple','Triple outboard','More reserve and better hole-shot when loaded.'],
      ['quad','Quad outboard','The 44 and above. Redundancy you will hopefully never use.']
    ] },

  { id:'deck', label:'Deck layout', type:'multi', key:'deck',
    title:'Deck and cockpit',
    sub:'Choose as many as you want. The drawing updates as you go.',
    note:'<b>Why it matters.</b> Deck layout is the part owners change their minds about most, and the part that is hardest to change afterwards. Think about a normal day aboard, not the best one.',
    opts:[
      ['bowsun','Bow sunbed','Turns the foredeck into the best seat on the boat.'],
      ['lounge','Full-width forward lounge','Seating across the bow. The 44 signature.'],
      ['livewell','Live bait well','Insulated, plumbed and pumped.'],
      ['rods','Rod holders & storage','Gunwale holders and rocket launcher on the top.'],
      ['divedoor','Boarding / dive door','A door in the side. Obvious once you have used one.'],
      ['teak','Teak sole','Laid properly. We will usually recommend synthetic and explain why.']
    ] },

  { id:'helm', label:'Helm', type:'multi', key:'helm',
    title:'Helm and electronics',
    sub:'Specified to the boat\u2019s own wiring, not bolted on afterwards.',
    note:'<b>Why it matters.</b> Electronics fitted at build are wired into the loom, fused properly and documented. Retro-fitted electronics are the single most common cause of the faults we see in service.',
    opts:[
      ['twin','Twin multifunction displays','Chart, sonar and engine data side by side.'],
      ['radar','Radar','Essential in dust haze, which is more common than fog here.'],
      ['auto','Autopilot','Holds a heading on a long run so you do not have to.'],
      ['thermal','Thermal night vision','Unlit dhows and fish traps after dark. This is why.'],
      ['star','Starlink','Connectivity offshore, for work or for the people aboard.'],
      ['joy','Joystick docking','Makes a quad-engine 44 behave in a tight marina berth.']
    ] },

  { id:'comfort', label:'Comfort', type:'multi', key:'comfort',
    title:'Comfort and finish',
    sub:'The things that decide whether she gets used in August.',
    note:'<b>Why it matters.</b> Air conditioning on a Gulf boat is not a luxury item, it is the difference between a three-hour trip and a full day. We size it for 45 °C ambient, not for a brochure.',
    opts:[
      ['ac','Marine air conditioning','Sized for Gulf ambient temperatures, not catalogue figures.'],
      ['lights','Underwater lighting','The reason people stay out after dark.'],
      ['audio','Audio system','Amplified, with the speakers mounted where they survive salt.'],
      ['fridge','Fridge & icebox','Insulated properly. Ice still matters at 45 °C.'],
      ['gyro','Gyro stabilisation','A still boat at anchor. Transforms time spent not moving.'],
      ['shower','Freshwater shower','Transom shower and a deck wash. Small thing, used daily.']
    ] },

  { id:'brief', label:'Your brief', type:'brief', key:null,
    title:'Your brief',
    sub:'This is what we would take into the next conversation. Send it and we will come back with honest numbers against honest scope.',
    note:'<b>What happens next.</b> A member of the yard reads this, not a sales desk. If the brief and the budget disagree, we will say so at that point rather than at handover.',
    opts:[] }
];

var step = 0;

/* ---------- the parametric boat ---------- */
function el(n, a, p){
  var e = D.createElementNS(NS, n);
  for (var k in a) if (a.hasOwnProperty(k)) e.setAttribute(k, a[k]);
  if (p) p.appendChild(e);
  return e;
}
function shade(hex, amt){
  var n = parseInt(hex.slice(1), 16);
  var r = Math.max(0, Math.min(255, (n >> 16) + amt));
  var g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
  var b = Math.max(0, Math.min(255, (n & 255) + amt));
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
var VIEW = 'profile';

function drawBoat(){
  var svg = $('#boat'); if (!svg) return;
  while (svg.firstChild) svg.removeChild(svg.firstChild);

  var L    = +CFG.length;
  var hull = COLOURS[CFG.colour][0];
  var dark = shade(hull, -52), deep = shade(hull, -92);
  var nEng = CFG.power === 'quad' ? 4 : CFG.power === 'triple' ? 3 : 2;
  var cx = 520, W = 1040, H = 450, wl = 316;
  var hl = 268 + (L - 33) / 19 * 104;
  var x0 = cx - hl, x1 = cx + hl;

  var defs = el('defs', {}, svg);
  var sky = el('linearGradient', { id:'bSky', x1:'0', y1:'0', x2:'0', y2:'1' }, defs);
  el('stop', { offset:'0', 'stop-color':'#0D1A22' }, sky);
  el('stop', { offset:'.62', 'stop-color':'#08121A' }, sky);
  el('stop', { offset:'1', 'stop-color':'#050A0E' }, sky);
  var shn = el('linearGradient', { id:'bShn', x1:'0', y1:'0', x2:'0', y2:'1' }, defs);
  el('stop', { offset:'0', 'stop-color':'#ffffff', 'stop-opacity':'.22' }, shn);
  el('stop', { offset:'.55', 'stop-color':'#ffffff', 'stop-opacity':'0' }, shn);
  el('stop', { offset:'1', 'stop-color':'#000000', 'stop-opacity':'.2' }, shn);
  var glow = el('radialGradient', { id:'bGlow', cx:'.5', cy:'.5', r:'.5' }, defs);
  el('stop', { offset:'0', 'stop-color':'rgba(86,196,235,.55)' }, glow);
  el('stop', { offset:'1', 'stop-color':'rgba(86,196,235,0)' }, glow);
  el('rect', { x:0, y:0, width:W, height:H, fill:'url(#bSky)' }, svg);

  /* faint station grid — the drawing should feel like a yard drawing */
  var grid = el('g', { stroke:'#132029', 'stroke-width':1, opacity:.75 }, svg);
  for (var gx = 40; gx < W; gx += 52) el('path', { d:'M'+gx+',56 V'+(H-24) }, grid);
  for (var gy = 72; gy < H - 24; gy += 52) el('path', { d:'M30,'+gy+' H'+(W-30) }, grid);

  if (VIEW === 'profile') {
    var sA = 246, sF = 190, tB = 314, stemX = x1 - 26;

    if (CFG.comfort.indexOf('lights') > -1)
      el('ellipse', { cx:cx, cy:wl + 30, rx:hl * .98, ry:52, fill:'url(#bGlow)' }, svg);

    /* outboards — drawn behind the hull, front engine last */
    for (var i = nEng - 1; i >= 0; i--) {
      var ox = x0 - i * 8, oy = i * 3;
      var eg = el('g', { opacity: i === 0 ? 1 : (.5 - i * .06),
                         transform:'translate(' + ox + ',' + oy + ')' }, svg);
      el('path', { d:'M0,234 h-10 q-8,0 -8,8 v8 q0,8 8,8 h10 z', fill:'#1A242B' }, eg);
      el('rect', { x:-50, y:224, width:36, height:44, rx:7, fill:'#131C22', stroke:'#2E3E47', 'stroke-width':1.4 }, eg);
      el('rect', { x:-40, y:266, width:16, height:20, fill:'#101920', stroke:'#2E3E47', 'stroke-width':1.2 }, eg);
      el('path', { d:'M-44,286 h24 q6,0 6,7 l-3,16 q-1,5 -6,5 h-18 q-5,0 -6,-5 l-3,-16 q0,-7 6,-7 z',
                   fill:'#131C22', stroke:'#2E3E47', 'stroke-width':1.2 }, eg);
      el('path', { d:'M-32,312 v9', stroke:'#2E3E47', 'stroke-width':3, 'stroke-linecap':'round' }, eg);
    }

    var g = el('g', {}, svg);

    /* hull */
    var hullD = 'M' + x0 + ',' + sA +
      ' C' + (x0 + hl * .78) + ',' + (sA - 11) + ' ' + (x1 - hl * .56) + ',' + (sF + 8) + ' ' + x1 + ',' + sF +
      ' C' + (x1 + 7) + ',' + (sF + 26) + ' ' + (x1 + 1) + ',' + (sF + 78) + ' ' + stemX + ',' + (wl - 6) +
      ' C' + (x1 - hl * .46) + ',' + (wl + 8) + ' ' + (x0 + hl * .56) + ',' + (wl + 10) + ' ' + x0 + ',' + tB + ' Z';
    el('path', { d:hullD, fill:hull, 'stroke-linejoin':'round' }, g);
    el('path', { d:hullD, fill:'url(#bShn)' }, g);
    el('path', { d:hullD, fill:'none', stroke:dark, 'stroke-width':1.6, 'stroke-linejoin':'round' }, g);

    /* boot top along the waterline */
    el('path', { d:'M' + x0 + ',' + (tB - 15) +
      ' C' + (x0 + hl * .56) + ',' + (wl - 5) + ' ' + (x1 - hl * .46) + ',' + (wl - 7) + ' ' + (stemX + 2) + ',' + (wl - 20) +
      ' l6,9 C' + (x1 - hl * .46) + ',' + (wl + 8) + ' ' + (x0 + hl * .56) + ',' + (wl + 10) + ' ' + x0 + ',' + tB + ' Z',
      fill:deep, opacity:.72 }, g);

    /* sheer stripe */
    el('path', { d:'M' + (x0 + 2) + ',' + (sA + 3) +
      ' C' + (x0 + hl * .78) + ',' + (sA - 8) + ' ' + (x1 - hl * .56) + ',' + (sF + 11) + ' ' + (x1 - 3) + ',' + (sF + 4) +
      ' l2,10 C' + (x1 - hl * .56) + ',' + (sF + 21) + ' ' + (x0 + hl * .78) + ',' + (sA + 2) + ' ' + (x0 + 2) + ',' + (sA + 13) + ' Z',
      fill:'#B11A49' }, g);

    /* deck line and coverboard */
    el('path', { d:'M' + (x0 + 10) + ',' + (sA + 16) +
      ' C' + (x0 + hl * .78) + ',' + (sA + 5) + ' ' + (x1 - hl * .58) + ',' + (sF + 24) + ' ' + (x1 - 42) + ',' + (sF + 20),
      fill:'none', stroke:shade(hull, -30), 'stroke-width':1.3 }, g);

    /* superstructure */
    var t = .46, cnX = x0 + hl * 2 * t;
    var deckY = sA + (sF - sA) * (t * t * .62 + t * .38) + 14;

    if (CFG.top === 'pilot') {
      var py = deckY - 86;
      el('path', { d:'M' + (cnX - 78) + ',' + deckY + ' V' + (py + 8) + ' q0,-8 8,-8 h84 l30,34 v' + (deckY - py - 34) + ' z',
                   fill:'#162128', stroke:'#32424C', 'stroke-width':1.4, 'stroke-linejoin':'round' }, g);
      el('path', { d:'M' + (cnX + 16) + ',' + (py + 6) + ' l26,30 h-26 z', fill:'#8FB6C9', opacity:.5 }, g);
      el('rect', { x:cnX - 66, y:py + 10, width:36, height:22, rx:3, fill:'#8FB6C9', opacity:.34 }, g);
      el('rect', { x:cnX - 24, y:py + 10, width:34, height:22, rx:3, fill:'#8FB6C9', opacity:.34 }, g);
      el('rect', { x:cnX - 84, y:py - 12, width:148, height:12, rx:3, fill:'#1B2730', stroke:'#32424C', 'stroke-width':1.3 }, g);
      mast(g, cnX, py - 12);
    } else {
      /* console */
      el('path', { d:'M' + (cnX - 46) + ',' + deckY + ' v-40 q0,-7 7,-7 h44 l13,47 z',
                   fill:'#162128', stroke:'#32424C', 'stroke-width':1.4, 'stroke-linejoin':'round' }, g);
      el('path', { d:'M' + (cnX + 8) + ',' + (deckY - 45) + ' h7 l11,27 h-8 z', fill:'#8FB6C9', opacity:.45 }, g);
      el('path', { d:'M' + (cnX - 38) + ',' + (deckY - 16) + ' h30', stroke:'#3E505B', 'stroke-width':2.4, 'stroke-linecap':'round' }, g);
      if (CFG.top !== 'open') {
        var th = CFG.top === 'hardtop' ? 11 : 6, ty = deckY - 96;
        el('path', { d:'M' + (cnX - 56) + ',' + (deckY - 50) + ' V' + (ty + th) +
                       'M' + (cnX + 54) + ',' + (deckY - 44) + ' V' + (ty + th),
                     stroke:'#32424C', 'stroke-width':4, 'stroke-linecap':'round', fill:'none' }, g);
        el('rect', { x:cnX - 72, y:ty, width:148, height:th, rx:3, fill:'#1B2730', stroke:'#32424C', 'stroke-width':1.4 }, g);
        mast(g, cnX, ty);
      }
    }

    function mast(p, mx, my){
      if (CFG.helm.indexOf('radar') > -1)
        el('ellipse', { cx:mx + 4, cy:my - 11, rx:20, ry:9, fill:'#1E2B33', stroke:'#3E505B', 'stroke-width':1.3 }, p);
      if (CFG.helm.indexOf('thermal') > -1)
        el('circle', { cx:mx - 40, cy:my - 9, r:6.5, fill:'#1E2B33', stroke:'#3E505B', 'stroke-width':1.3 }, p);
      if (CFG.helm.indexOf('star') > -1)
        el('rect', { x:mx + 32, y:my - 16, width:22, height:12, rx:3, fill:'#1E2B33', stroke:'#3E505B', 'stroke-width':1.3 }, p);
      el('path', { d:'M' + (mx - 18) + ',' + (my - 13) + ' v-26 M' + (mx + 26) + ',' + (my - 10) + ' v-17',
                   stroke:'#4B5E69', 'stroke-width':2.2, 'stroke-linecap':'round' }, p);
    }

    /* rod holders along the covering board */
    if (CFG.deck.indexOf('rods') > -1) {
      var rg = el('g', { stroke:'#5E717C', 'stroke-width':2.6, 'stroke-linecap':'round' }, g);
      for (var r = 0; r < 6; r++) {
        var rt = .08 + r * .052, rx = x0 + hl * 2 * rt;
        var ry = sA + (sF - sA) * (rt * rt * .62 + rt * .38) + 4;
        el('path', { d:'M' + rx + ',' + ry + ' l-9,-23' }, rg);
      }
    }

    /* forward seating */
    if (CFG.deck.indexOf('bowsun') > -1 || CFG.deck.indexOf('lounge') > -1) {
      var bt = .74, bx = x0 + hl * 2 * bt;
      var by = sA + (sF - sA) * (bt * bt * .62 + bt * .38) + 16;
      el('path', { d:'M' + bx + ',' + by + ' q' + (hl * .2) + ',-7 ' + (hl * .38) + ',-16 l3,12 q-' + (hl * .18) + ',9 -' + (hl * .36) + ',15 z',
                   fill:'#E8E0D2', opacity:.62 }, g);
    }
    /* boarding door */
    if (CFG.deck.indexOf('divedoor') > -1)
      el('rect', { x:cx - hl * .42, y:sA + 12, width:34, height:30, rx:3, fill:'none',
                   stroke:deep, 'stroke-width':2, 'stroke-dasharray':'5 4' }, g);

    /* water in front of the hull */
    var sea = el('linearGradient', { id:'bSea', x1:'0', y1:'0', x2:'0', y2:'1' }, defs);
    el('stop', { offset:'0', 'stop-color':'#103445' }, sea);
    el('stop', { offset:'.4', 'stop-color':'#0A2230' }, sea);
    el('stop', { offset:'1', 'stop-color':'#05121A' }, sea);
    var refl = el('g', { opacity:.16 }, svg);
    el('path', { d:'M' + (x0 + 30) + ',' + (wl - 2) + ' H' + (x1 - 60) + ' l-40,40 H' + (x0 + 70) + ' Z', fill:hull }, refl);
    el('path', { d:'M0,' + (wl - 4) + ' Q' + (W * .2) + ',' + (wl - 12) + ' ' + (W * .46) + ',' + (wl - 2) +
                   ' T' + W + ',' + (wl - 7) + ' L' + W + ',' + H + ' L0,' + H + ' Z',
                 fill:'url(#bSea)' }, svg);
    el('path', { d:'M0,' + (wl - 4) + ' Q' + (W * .2) + ',' + (wl - 12) + ' ' + (W * .46) + ',' + (wl - 2) + ' T' + W + ',' + (wl - 7),
                 fill:'none', stroke:'rgba(224,86,127,.42)', 'stroke-width':1.4 }, svg);
    el('path', { d:'M0,' + (wl + 18) + ' Q' + (W * .28) + ',' + (wl + 9) + ' ' + (W * .56) + ',' + (wl + 20) + ' T' + W + ',' + (wl + 13),
                 fill:'none', stroke:'rgba(255,255,255,.09)', 'stroke-width':1.3 }, svg);
    el('path', { d:'M0,' + (wl + 44) + ' Q' + (W * .2) + ',' + (wl + 35) + ' ' + (W * .5) + ',' + (wl + 46) + ' T' + W + ',' + (wl + 38),
                 fill:'none', stroke:'rgba(255,255,255,.06)', 'stroke-width':1.2 }, svg);
    el('path', { d:'M0,' + (wl + 76) + ' Q' + (W * .34) + ',' + (wl + 66) + ' ' + (W * .62) + ',' + (wl + 78) + ' T' + W + ',' + (wl + 70),
                 fill:'none', stroke:'rgba(255,255,255,.045)', 'stroke-width':1.2 }, svg);

    dim(svg, x0, x1, 394, 'HALUL ' + L + '  \u00B7  ' + nEng + ' \u00D7 OUTBOARD  \u00B7  PROFILE');

  } else {
    /* ---------------- deck plan ---------------- */
    var cy = 236, bw = 58 + (L - 33) / 19 * 16, len2 = hl * 2;

    if (CFG.comfort.indexOf('lights') > -1)
      el('ellipse', { cx:cx, cy:cy, rx:hl * 1.04, ry:bw * 2, fill:'url(#bGlow)' }, svg);

    var gp = el('g', {}, svg);
    var plan = 'M' + x0 + ',' + (cy - bw) +
      ' L' + (x0 + len2 * .2) + ',' + (cy - bw) +
      ' C' + (x0 + len2 * .58) + ',' + (cy - bw * .98) + ' ' + (x0 + len2 * .88) + ',' + (cy - bw * .58) + ' ' + x1 + ',' + cy +
      ' C' + (x0 + len2 * .88) + ',' + (cy + bw * .58) + ' ' + (x0 + len2 * .58) + ',' + (cy + bw * .98) + ' ' + (x0 + len2 * .2) + ',' + (cy + bw) +
      ' L' + x0 + ',' + (cy + bw) + ' Z';
    el('path', { d:plan, fill:hull, 'stroke-linejoin':'round' }, gp);
    el('path', { d:plan, fill:'url(#bShn)', opacity:.5 }, gp);
    el('path', { d:plan, fill:'none', stroke:dark, 'stroke-width':1.8, 'stroke-linejoin':'round' }, gp);

    /* inner gunwale */
    var inn = 'M' + (x0 + 10) + ',' + (cy - bw + 11) +
      ' L' + (x0 + len2 * .2) + ',' + (cy - bw + 11) +
      ' C' + (x0 + len2 * .56) + ',' + (cy - bw * .86) + ' ' + (x0 + len2 * .84) + ',' + (cy - bw * .48) + ' ' + (x1 - 24) + ',' + cy +
      ' C' + (x0 + len2 * .84) + ',' + (cy + bw * .48) + ' ' + (x0 + len2 * .56) + ',' + (cy + bw * .86) + ' ' + (x0 + len2 * .2) + ',' + (cy + bw - 11) +
      ' L' + (x0 + 10) + ',' + (cy + bw - 11) + ' Z';
    el('path', { d:inn, fill:CFG.deck.indexOf('teak') > -1 ? '#A8834F' : shade(hull, -14), opacity:.97 }, gp);
    if (CFG.deck.indexOf('teak') > -1) {
      var tg = el('g', { stroke:'#7E6038', 'stroke-width':1, opacity:.6 }, gp);
      for (var tl2 = 1; tl2 < 9; tl2++)
        el('path', { d:'M' + (x0 + 14) + ',' + (cy - bw + 10 + tl2 * ((bw * 2 - 20) / 9)) + ' H' + (x0 + len2 * .62) }, tg);
    }
    el('path', { d:'M' + (x0 + 9) + ',' + cy + ' H' + (x1 - 26), stroke:dark, 'stroke-width':1, 'stroke-dasharray':'7 6', opacity:.5 }, gp);

    /* outboards across the transom */
    var span = bw * 1.5, step2 = span / nEng;
    for (var e2 = 0; e2 < nEng; e2++) {
      var ey = cy - span / 2 + step2 * (e2 + .5);
      el('rect', { x:x0 - 40, y:ey - 13, width:40, height:26, rx:5, fill:'#131C22', stroke:'#2E3E47', 'stroke-width':1.4 }, gp);
      el('rect', { x:x0 - 14, y:ey - 5, width:14, height:10, rx:2, fill:'#1A242B' }, gp);
    }

    /* console / pilothouse footprint */
    var cw = CFG.top === 'pilot' ? 150 : 86;
    el('rect', { x:cx - hl * .12, y:cy - 32, width:cw, height:64, rx:9,
                 fill:'#162128', stroke:'#32424C', 'stroke-width':1.5 }, gp);
    el('rect', { x:cx - hl * .12 + 13, y:cy - 17, width:24, height:34, rx:4, fill:'#8FB6C9', opacity:.32 }, gp);
    el('path', { d:'M' + (cx - hl * .12 + cw - 20) + ',' + (cy - 20) + ' v40', stroke:'#3E505B', 'stroke-width':2.4, 'stroke-linecap':'round' }, gp);
    if (CFG.top !== 'open' && CFG.top !== 'pilot')
      el('rect', { x:cx - hl * .16, y:cy - bw * .78, width:132, height:bw * 1.56, rx:5, fill:'none',
                   stroke:'#3E505B', 'stroke-width':1.4, 'stroke-dasharray':'7 5' }, gp);

    /* forward seating */
    if (CFG.deck.indexOf('lounge') > -1)
      el('path', { d:'M' + (x0 + len2 * .66) + ',' + (cy - bw * .6) +
                     ' C' + (x0 + len2 * .88) + ',' + (cy - bw * .5) + ' ' + (x1 - 42) + ',' + (cy - bw * .2) + ' ' + (x1 - 34) + ',' + cy +
                     ' C' + (x1 - 42) + ',' + (cy + bw * .2) + ' ' + (x0 + len2 * .88) + ',' + (cy + bw * .5) + ' ' + (x0 + len2 * .66) + ',' + (cy + bw * .6) + ' Z',
                   fill:'#E8E0D2', opacity:.4, stroke:'#C9A86A', 'stroke-width':1.2, 'stroke-opacity':.5 }, gp);
    else if (CFG.deck.indexOf('bowsun') > -1)
      el('g', {}, gp).appendChild((function(){
        var q = D.createElementNS(NS,'g');
        el('rect', { x:x0 + len2 * .72, y:cy - bw * .4, width:len2 * .15, height:bw * .8, rx:bw * .38,
                     fill:'#E8E0D2', opacity:.34, stroke:'#C9A86A', 'stroke-width':1.2, 'stroke-opacity':.55 }, q);
        el('path', { d:'M' + (x0 + len2 * .795) + ',' + (cy - bw * .34) + ' v' + (bw * .68),
                     stroke:'#C9A86A', 'stroke-width':1, 'stroke-opacity':.4 }, q);
        return q; })());

    if (CFG.deck.indexOf('livewell') > -1)
      el('rect', { x:x0 + 26, y:cy - 20, width:34, height:40, rx:4, fill:'#11343F', stroke:'#2D5260', 'stroke-width':1.3 }, gp);

    if (CFG.deck.indexOf('rods') > -1) {
      var rg2 = el('g', { fill:'#5E717C' }, gp);
      for (var q = 0; q < 7; q++) {
        var qx = x0 + 64 + q * ((len2 * .52) / 7);
        el('circle', { cx:qx, cy:cy - bw + 5, r:3.4 }, rg2);
        el('circle', { cx:qx, cy:cy + bw - 5, r:3.4 }, rg2);
      }
    }
    if (CFG.deck.indexOf('divedoor') > -1)
      el('rect', { x:cx - hl * .34, y:cy + bw - 4, width:52, height:8, rx:2, fill:'#C9A86A' }, gp);

    dim(svg, x0, x1, 392, 'DECK PLAN  \u00B7  ' + nEng + ' \u00D7 OUTBOARD  \u00B7  ' + L + ' FT');
  }

  function dim(p, a, b2, y, text){
    el('path', { d:'M' + a + ',' + y + ' H' + b2, stroke:'#445862', 'stroke-width':1.2 }, p);
    el('path', { d:'M' + a + ',' + (y - 7) + ' v14 M' + b2 + ',' + (y - 7) + ' v14', stroke:'#445862', 'stroke-width':1.2 }, p);
    var tx = el('text', { x:cx, y:y - 13, fill:'#C9A86A', 'text-anchor':'middle',
      'font-family':'IBM Plex Mono, monospace', 'font-size':12.5, 'letter-spacing':'.16em' }, p);
    tx.textContent = text;
  }

  var TOPN = { open:'Open console', ttop:'T-top', hardtop:'Hardtop', pilot:'Enclosed pilothouse' };
  var PWRN = { twin:'Twin', triple:'Triple', quad:'Quad' };
  $('#hudLen').textContent = L + ' ft';
  $('#hudTop').textContent = TOPN[CFG.top];
  $('#hudPwr').textContent = PWRN[CFG.power] + ' outboard';
  $('#hudCol').textContent = COLOURS[CFG.colour][1];
}

/* ---------- steps + options ---------- */
function renderSteps(){
  $('#steps').innerHTML = STEPS.map(function(s, i){
    return '<li class="'+(i === step ? 'on' : (i < step ? 'done' : ''))+'">' +
      '<button type="button" data-s="'+i+'"><i>'+('0'+(i+1)).slice(-2)+'</i>'+esc(s.label)+'</button></li>';
  }).join('');
}

function renderOpts(){
  var s = STEPS[step], h = '';
  h += '<div class="opts__hd"><h3 class="opts__t">'+esc(s.title)+'</h3>' +
       '<span class="opts__c mono">STEP '+('0'+(step+1)).slice(-2)+' / '+('0'+STEPS.length).slice(-2)+'</span></div>';
  h += '<p class="opts__s">'+esc(s.sub)+'</p>';

  if (s.type === 'swatch') {
    h += '<div class="grid grid--sw">' + Object.keys(COLOURS).map(function(k){
      var c = COLOURS[k];
      return '<button class="opt opt--sw'+(CFG.colour === k ? ' on' : '')+'" data-v="'+k+'" title="'+esc(c[2])+'">' +
        '<i style="--c:'+c[0]+'"></i><span>'+esc(c[1])+'</span></button>';
    }).join('') + '</div>';
    h += '<p class="fine" style="margin-top:12px">'+esc(COLOURS[CFG.colour][2])+'</p>';

  } else if (s.type === 'length') {
    h += '<div class="grid grid--sw">' + s.opts.map(function(o){
      return '<button class="opt opt--len'+(CFG.length === o[0] ? ' on' : '')+'" data-v="'+o[0]+'">' +
        '<b>'+o[1]+'</b><small>'+esc(o[2])+'</small></button>';
    }).join('') + '</div>';

  } else if (s.type === 'single' || s.type === 'multi') {
    var cur = CFG[s.key];
    h += '<div class="grid grid--wide">' + s.opts.map(function(o){
      var on = s.type === 'multi' ? cur.indexOf(o[0]) > -1 : cur === o[0];
      return '<button class="opt'+(on ? ' on' : '')+'" data-v="'+o[0]+'">' +
        esc(o[1]) + '<small>'+esc(o[2])+'</small></button>';
    }).join('') + '</div>';

  } else if (s.type === 'brief') {
    h += '<dl class="brief">' + briefRows().map(function(r){
      return '<div class="brief__row'+(r[2] ? ' brief--full' : '')+'"><dt>'+esc(r[0])+'</dt><dd>'+r[1]+'</dd></div>';
    }).join('') + '</dl>';
    h += '<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:20px">' +
         '<button class="btn btn--brass" id="bSend"><span>Send this brief to the yard</span> <i class="arw"></i></button>' +
         '<button class="btn btn--sm" id="bCopy"><span>Copy as text</span></button></div>' +
         '<p class="fine" id="bOut" style="margin-top:12px"></p>';
  }

  h += '<div class="note"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.6" stroke-linecap="round"/></svg><p>'+s.note+'</p></div>';
  $('#opts').innerHTML = h;

  $('#bPrev').disabled = step === 0;
  $('#bNext').style.display = step === STEPS.length - 1 ? 'none' : '';
}

function label(key, val){
  var s = null;
  for (var i = 0; i < STEPS.length; i++) if (STEPS[i].key === key) s = STEPS[i];
  if (!s) return val;
  for (var j = 0; j < s.opts.length; j++) if (s.opts[j][0] === val) return s.opts[j][1];
  return val;
}
function multiList(key){
  var v = CFG[key];
  if (!v.length) return '<span>Nothing selected</span>';
  return v.map(function(x){ return esc(label(key, x)); }).join(' &middot; ');
}
function briefRows(){
  return [
    ['Intended use',  esc(label('purpose', CFG.purpose))],
    ['Length',        'Halul ' + CFG.length + ' ft'],
    ['Hull finish',   esc(COLOURS[CFG.colour][1])],
    ['Topside',       esc(label('top', CFG.top))],
    ['Power',         esc(label('power', CFG.power))],
    ['Deck & cockpit', multiList('deck'), true],
    ['Helm & electronics', multiList('helm'), true],
    ['Comfort & finish',   multiList('comfort'), true]
  ];
}
function briefText(){
  return briefRows().map(function(r){
    return r[0] + ': ' + String(r[1]).replace(/<[^>]+>/g,'').replace(/&middot;/g,'·').replace(/&amp;/g,'&');
  }).join('\n');
}

function goStep(n){
  step = Math.max(0, Math.min(STEPS.length - 1, n));
  renderSteps(); renderOpts(); drawBoat();
}

(function(){
  if (!$('#boat')) return;
  renderSteps(); renderOpts(); drawBoat();

  $('#steps').addEventListener('click', function(e){
    var b = e.target.closest('button[data-s]'); if (b) goStep(+b.getAttribute('data-s'));
  });
  $('#bPrev').addEventListener('click', function(){ goStep(step - 1); });
  $('#bNext').addEventListener('click', function(){ goStep(step + 1); });
  $('#bReset').addEventListener('click', function(){
    CFG = { purpose:'family', length:'40', colour:'pearl', top:'hardtop', power:'twin',
            deck:['bowsun','rods'], helm:['twin','radar'], comfort:['ac','lights'] };
    goStep(0);
  });

  $('#opts').addEventListener('click', function(e){
    var b = e.target.closest('.opt'); 
    if (b) {
      var s = STEPS[step], v = b.getAttribute('data-v');
      if (s.type === 'multi') {
        var a = CFG[s.key], i = a.indexOf(v);
        if (i > -1) a.splice(i, 1); else a.push(v);
      } else if (s.key) {
        CFG[s.key] = v;
        if (s.key === 'purpose') applyPurpose(v);
        if (s.key === 'length' && +v >= 44 && CFG.power === 'twin') CFG.power = 'quad';
      }
      renderOpts(); drawBoat(); renderSteps();
      return;
    }
    if (e.target.closest('#bCopy')) {
      var t = briefText();
      try { navigator.clipboard.writeText(t); $('#bOut').textContent = 'Brief copied to your clipboard.'; }
      catch (err) { $('#bOut').textContent = 'Select and copy the summary above.'; }
    }
    if (e.target.closest('#bSend')) {
      var m = $('#fM');
      if (m) m.value = 'My configured brief:\n\n' + briefText();
      $('#contact').scrollIntoView({ behavior:'smooth' });
      setTimeout(function(){ var n = $('#fN'); if (n) n.focus(); }, 700);
    }
  });

  $('#vbtns').addEventListener('click', function(e){
    var b = e.target.closest('.vbtn'); if (!b) return;
    VIEW = b.getAttribute('data-view');
    $$('.vbtn').forEach(function(x){ x.classList.toggle('on', x === b); });
    drawBoat();
  });
})();

function applyPurpose(p){
  if (p === 'fishing')      { CFG.deck = ['livewell','rods','teak']; CFG.helm = ['twin','radar','thermal']; CFG.comfort = ['fridge','lights']; CFG.top = 'ttop'; }
  else if (p === 'dive')    { CFG.deck = ['divedoor','rods']; CFG.helm = ['twin','radar']; CFG.comfort = ['shower','fridge']; CFG.top = 'ttop'; }
  else if (p === 'gov')     { CFG.deck = ['rods']; CFG.helm = ['twin','radar','auto','thermal']; CFG.comfort = ['ac']; CFG.top = 'pilot'; CFG.colour = 'smoke'; }
  else if (p === 'cruise')  { CFG.deck = ['bowsun','teak']; CFG.helm = ['twin','radar','auto','star']; CFG.comfort = ['ac','lights','fridge','gyro']; CFG.top = 'pilot'; }
  else                      { CFG.deck = ['bowsun','lounge']; CFG.helm = ['twin','radar']; CFG.comfort = ['ac','lights','audio','shower']; CFG.top = 'hardtop'; }
}

/* ---------------------------------------------------------- contact form */
(function(){
  var f = $('#frm'); if (!f) return;
  f.addEventListener('submit', function(e){
    e.preventDefault();
    var n = $('#fN'), m = $('#fE'), out = $('#fMsg'), bad = false;
    [n, m].forEach(function(x){ x.classList.remove('bad'); });
    if (!n.value.trim()) { n.classList.add('bad'); bad = true; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.value.trim())) { m.classList.add('bad'); bad = true; }
    if (bad) { out.className = 'fine'; out.textContent = 'A name and a working email are both needed.'; return; }
    out.className = 'fine fok';
    out.textContent = 'Thank you — the yard will come back within one working day.';
    f.reset();
  });
})();

addEventListener('scroll', arm, { passive:true });
arm();
})();
