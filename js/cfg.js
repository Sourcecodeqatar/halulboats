/* Halul Boats — Build Your Halul configurator (standalone)
   Loaded on build.html only. Reads ?len=NN to preset a hull. */
(function () {
'use strict';
var D = document;
var $  = function (q, c) { return (c || D).querySelector(q); };
var $$ = function (q, c) { return Array.prototype.slice.call((c || D).querySelectorAll(q)); };
var NS = 'http://www.w3.org/2000/svg';
var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) {
  return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]; }); };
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

/* palette: Layout B draws a dark technical render, Layout A a paper blueprint */
var SKIN = (document.documentElement.getAttribute('data-skin') === 'a') ? 'a' : 'b';
var P = SKIN === 'a' ? {
  sky1:'#F8F5F0', sky2:'#F0EBE3', sky3:'#E6DFD4', grid:'#DBD4C7',
  sea1:'#BFD3DB', sea2:'#9CB8C5', sea3:'#7F9EAD', front:'#7593A2',
  crest:'rgba(168,23,68,.34)', foam:'rgba(255,255,255,.5)',
  mech:'#27333A', mechS:'#5E727D', house:'#223038', houseS:'#5E727D',
  glass:'#7FA8C4', rod:'#6E828C', dim:'#8699A3', label:'#A81744',
  glow:'rgba(96,170,200,.5)', glow0:'rgba(96,170,200,0)', cushion:'#FFFFFF'
} : {
  sky1:'#0D1A22', sky2:'#08121A', sky3:'#050A0E', grid:'#132029',
  sea1:'#103445', sea2:'#0A2230', sea3:'#05121A', front:'#071620',
  crest:'rgba(224,86,127,.42)', foam:'rgba(255,255,255,.09)',
  mech:'#131C22', mechS:'#2E3E47', house:'#162128', houseS:'#32424C',
  glass:'#8FB6C9', rod:'#5E717C', dim:'#445862', label:'#C9A86A',
  glow:'rgba(86,196,235,.55)', glow0:'rgba(86,196,235,0)', cushion:'#E8E0D2'
};

var VIEW = 'profile';
var PREVIEW = null;            /* hover preview overlay */

function drawBoat(){
  var svg = $('#boat'); if (!svg) return;
  var C = PREVIEW || CFG;
  while (svg.firstChild) svg.removeChild(svg.firstChild);

  var L    = +C.length;
  var hull = COLOURS[C.colour][0];
  var dark = shade(hull, -52), deep = shade(hull, -92);
  var nEng = C.power === 'quad' ? 4 : C.power === 'triple' ? 3 : 2;
  var cx = 520, W = 1040, H = 450, wl = 316;
  var hl = 268 + (L - 33) / 19 * 104;
  var x0 = cx - hl, x1 = cx + hl;

  var defs = el('defs', {}, svg);
  var sky = el('linearGradient', { id:'bSky', x1:'0', y1:'0', x2:'0', y2:'1' }, defs);
  el('stop', { offset:'0', 'stop-color':P.sky1 }, sky);
  el('stop', { offset:'.62', 'stop-color':P.sky2 }, sky);
  el('stop', { offset:'1', 'stop-color':P.sky3 }, sky);
  var shn = el('linearGradient', { id:'bShn', x1:'0', y1:'0', x2:'0', y2:'1' }, defs);
  el('stop', { offset:'0', 'stop-color':'#ffffff', 'stop-opacity':'.22' }, shn);
  el('stop', { offset:'.55', 'stop-color':'#ffffff', 'stop-opacity':'0' }, shn);
  el('stop', { offset:'1', 'stop-color':'#000000', 'stop-opacity':'.2' }, shn);
  var glow = el('radialGradient', { id:'bGlow', cx:'.5', cy:'.5', r:'.5' }, defs);
  el('stop', { offset:'0', 'stop-color':P.glow }, glow);
  el('stop', { offset:'1', 'stop-color':P.glow0 }, glow);
  el('rect', { x:0, y:0, width:W, height:H, fill:'url(#bSky)' }, svg);

  /* faint station grid — the drawing should feel like a yard drawing */
  var grid = el('g', { stroke:P.grid, 'stroke-width':1, opacity:.75 }, svg);
  for (var gx = 40; gx < W; gx += 52) el('path', { d:'M'+gx+',56 V'+(H-24) }, grid);
  for (var gy = 72; gy < H - 24; gy += 52) el('path', { d:'M30,'+gy+' H'+(W-30) }, grid);

  if (VIEW === 'profile') {
    var sA = 246, sF = 190, tB = 314, stemX = x1 - 26;

    if (C.comfort.indexOf('lights') > -1)
      el('ellipse', { cx:cx, cy:wl + 30, rx:hl * .98, ry:52, fill:'url(#bGlow)' }, svg);

    /* outboards — drawn behind the hull, front engine last */
    for (var i = nEng - 1; i >= 0; i--) {
      var ox = x0 - i * 8, oy = i * 3;
      var eg = el('g', { opacity: i === 0 ? 1 : (.5 - i * .06),
                         transform:'translate(' + ox + ',' + oy + ')' }, svg);
      el('path', { d:'M0,234 h-10 q-8,0 -8,8 v8 q0,8 8,8 h10 z', fill:P.mech }, eg);
      el('rect', { x:-50, y:224, width:36, height:44, rx:7, fill:P.mech, stroke:P.mechS, 'stroke-width':1.4 }, eg);
      el('rect', { x:-40, y:266, width:16, height:20, fill:P.mech, stroke:P.mechS, 'stroke-width':1.2 }, eg);
      el('path', { d:'M-44,286 h24 q6,0 6,7 l-3,16 q-1,5 -6,5 h-18 q-5,0 -6,-5 l-3,-16 q0,-7 6,-7 z',
                   fill:P.mech, stroke:P.mechS, 'stroke-width':1.2 }, eg);
      el('path', { d:'M-32,312 v9', stroke:P.mechS, 'stroke-width':3, 'stroke-linecap':'round' }, eg);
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

    if (C.top === 'pilot') {
      var py = deckY - 86;
      el('path', { d:'M' + (cnX - 78) + ',' + deckY + ' V' + (py + 8) + ' q0,-8 8,-8 h84 l30,34 v' + (deckY - py - 34) + ' z',
                   fill:P.house, stroke:P.houseS, 'stroke-width':1.4, 'stroke-linejoin':'round' }, g);
      el('path', { d:'M' + (cnX + 16) + ',' + (py + 6) + ' l26,30 h-26 z', fill:P.glass, opacity:.5 }, g);
      el('rect', { x:cnX - 66, y:py + 10, width:36, height:22, rx:3, fill:P.glass, opacity:.34 }, g);
      el('rect', { x:cnX - 24, y:py + 10, width:34, height:22, rx:3, fill:P.glass, opacity:.34 }, g);
      el('rect', { x:cnX - 84, y:py - 12, width:148, height:12, rx:3, fill:P.house, stroke:P.houseS, 'stroke-width':1.3 }, g);
      mast(g, cnX, py - 12);
    } else {
      /* console */
      el('path', { d:'M' + (cnX - 46) + ',' + deckY + ' v-40 q0,-7 7,-7 h44 l13,47 z',
                   fill:P.house, stroke:P.houseS, 'stroke-width':1.4, 'stroke-linejoin':'round' }, g);
      el('path', { d:'M' + (cnX + 8) + ',' + (deckY - 45) + ' h7 l11,27 h-8 z', fill:P.glass, opacity:.45 }, g);
      el('path', { d:'M' + (cnX - 38) + ',' + (deckY - 16) + ' h30', stroke:P.houseS, 'stroke-width':2.4, 'stroke-linecap':'round' }, g);
      if (C.top !== 'open') {
        var th = C.top === 'hardtop' ? 11 : 6, ty = deckY - 96;
        el('path', { d:'M' + (cnX - 56) + ',' + (deckY - 50) + ' V' + (ty + th) +
                       'M' + (cnX + 54) + ',' + (deckY - 44) + ' V' + (ty + th),
                     stroke:P.houseS, 'stroke-width':4, 'stroke-linecap':'round', fill:'none' }, g);
        el('rect', { x:cnX - 72, y:ty, width:148, height:th, rx:3, fill:P.house, stroke:P.houseS, 'stroke-width':1.4 }, g);
        mast(g, cnX, ty);
      }
    }

    function mast(p, mx, my){
      if (C.helm.indexOf('radar') > -1)
        el('ellipse', { cx:mx + 4, cy:my - 11, rx:20, ry:9, fill:P.house, stroke:P.houseS, 'stroke-width':1.3 }, p);
      if (C.helm.indexOf('thermal') > -1)
        el('circle', { cx:mx - 40, cy:my - 9, r:6.5, fill:P.house, stroke:P.houseS, 'stroke-width':1.3 }, p);
      if (C.helm.indexOf('star') > -1)
        el('rect', { x:mx + 32, y:my - 16, width:22, height:12, rx:3, fill:P.house, stroke:P.houseS, 'stroke-width':1.3 }, p);
      if (C.helm.indexOf('auto') > -1)
        el('path', { d:'M' + (mx + 8) + ',' + (my - 2) + ' v-7 h12 v7 z', fill:P.label, opacity:.75 }, p);
      el('path', { d:'M' + (mx - 18) + ',' + (my - 13) + ' v-26 M' + (mx + 26) + ',' + (my - 10) + ' v-17',
                   stroke:P.houseS, 'stroke-width':2.2, 'stroke-linecap':'round' }, p);
    }


    /* --- helm & comfort, profile --- */
    var hx = cnX, hy = deckY;
    if (C.helm.indexOf('twin') > -1) {
      el('rect', { x:hx - 36, y:hy - 42, width:20, height:14, rx:2, fill:P.glass, opacity:.72 }, g);
      el('rect', { x:hx - 13, y:hy - 42, width:20, height:14, rx:2, fill:P.glass, opacity:.52 }, g);
    }
    if (C.helm.indexOf('joy') > -1)
      el('path', { d:'M' + (hx + 14) + ',' + (hy - 26) + ' v-9', stroke:P.label, 'stroke-width':3,
                   'stroke-linecap':'round' }, g);
    if (C.comfort.indexOf('ac') > -1) {
      var ag = el('g', { stroke:P.glass, 'stroke-width':1.6, 'stroke-linecap':'round' }, g);
      for (var av = 0; av < 4; av++)
        el('path', { d:'M' + (x0 + 52 + av * 9) + ',' + (sA + 20) + ' v12' }, ag);
      el('rect', { x:x0 + 44, y:sA + 14, width:44, height:24, rx:3, fill:'none',
                   stroke:shade(hull, -62), 'stroke-width':1.3 }, g);
    }
    if (C.comfort.indexOf('audio') > -1) {
      var spY = (C.top === 'open') ? hy - 52 : hy - 86;
      el('circle', { cx:cnX - 66, cy:spY, r:5, fill:'none', stroke:P.glass, 'stroke-width':1.5 }, g);
      el('circle', { cx:cnX + 62, cy:spY, r:5, fill:'none', stroke:P.glass, 'stroke-width':1.5 }, g);
    }
    if (C.comfort.indexOf('fridge') > -1)
      el('rect', { x:cnX - 40, y:hy - 22, width:26, height:20, rx:2, fill:P.house,
                   stroke:P.houseS, 'stroke-width':1.2 }, g);
    if (C.comfort.indexOf('gyro') > -1) {
      el('circle', { cx:cx - hl * .06, cy:wl - 26, r:17, fill:'none', stroke:P.label,
                     'stroke-width':1.6, 'stroke-dasharray':'4 4' }, g);
      el('circle', { cx:cx - hl * .06, cy:wl - 26, r:6, fill:P.label, opacity:.5 }, g);
    }
    if (C.comfort.indexOf('shower') > -1)
      el('path', { d:'M' + (x0 + 20) + ',' + (sA + 8) + ' v-13 q0,-5 5,-5 h7',
                   fill:'none', stroke:P.glass, 'stroke-width':2, 'stroke-linecap':'round' }, g);

    /* rod holders along the covering board */
    if (C.deck.indexOf('rods') > -1) {
      var rg = el('g', { stroke:P.rod, 'stroke-width':2.6, 'stroke-linecap':'round' }, g);
      for (var r = 0; r < 6; r++) {
        var rt = .08 + r * .052, rx = x0 + hl * 2 * rt;
        var ry = sA + (sF - sA) * (rt * rt * .62 + rt * .38) + 4;
        el('path', { d:'M' + rx + ',' + ry + ' l-9,-23' }, rg);
      }
    }

    /* forward seating */
    if (C.deck.indexOf('bowsun') > -1 || C.deck.indexOf('lounge') > -1) {
      var bt = .74, bx = x0 + hl * 2 * bt;
      var by = sA + (sF - sA) * (bt * bt * .62 + bt * .38) + 16;
      el('path', { d:'M' + bx + ',' + by + ' q' + (hl * .2) + ',-7 ' + (hl * .38) + ',-16 l3,12 q-' + (hl * .18) + ',9 -' + (hl * .36) + ',15 z',
                   fill:P.cushion, opacity:.62 }, g);
    }
    /* boarding door */
    if (C.deck.indexOf('divedoor') > -1)
      el('rect', { x:cx - hl * .42, y:sA + 12, width:34, height:30, rx:3, fill:'none',
                   stroke:deep, 'stroke-width':2, 'stroke-dasharray':'5 4' }, g);

    /* water in front of the hull */
    var sea = el('linearGradient', { id:'bSea', x1:'0', y1:'0', x2:'0', y2:'1' }, defs);
    el('stop', { offset:'0', 'stop-color':P.sea1 }, sea);
    el('stop', { offset:'.4', 'stop-color':P.sea2 }, sea);
    el('stop', { offset:'1', 'stop-color':P.sea3 }, sea);
    var refl = el('g', { opacity:.16 }, svg);
    el('path', { d:'M' + (x0 + 30) + ',' + (wl - 2) + ' H' + (x1 - 60) + ' l-40,40 H' + (x0 + 70) + ' Z', fill:hull }, refl);
    el('path', { d:'M0,' + (wl - 4) + ' Q' + (W * .2) + ',' + (wl - 12) + ' ' + (W * .46) + ',' + (wl - 2) +
                   ' T' + W + ',' + (wl - 7) + ' L' + W + ',' + H + ' L0,' + H + ' Z',
                 fill:'url(#bSea)' }, svg);
    el('path', { d:'M0,' + (wl - 4) + ' Q' + (W * .2) + ',' + (wl - 12) + ' ' + (W * .46) + ',' + (wl - 2) + ' T' + W + ',' + (wl - 7),
                 fill:'none', stroke:P.crest, 'stroke-width':1.4 }, svg);
    el('path', { d:'M0,' + (wl + 18) + ' Q' + (W * .28) + ',' + (wl + 9) + ' ' + (W * .56) + ',' + (wl + 20) + ' T' + W + ',' + (wl + 13),
                 fill:'none', stroke:P.foam, 'stroke-width':1.3 }, svg);
    el('path', { d:'M0,' + (wl + 44) + ' Q' + (W * .2) + ',' + (wl + 35) + ' ' + (W * .5) + ',' + (wl + 46) + ' T' + W + ',' + (wl + 38),
                 fill:'none', stroke:P.foam, 'stroke-width':1.2 }, svg);
    el('path', { d:'M0,' + (wl + 76) + ' Q' + (W * .34) + ',' + (wl + 66) + ' ' + (W * .62) + ',' + (wl + 78) + ' T' + W + ',' + (wl + 70),
                 fill:'none', stroke:P.foam, 'stroke-width':1.2 }, svg);


    /* step callout */
    var CAL = {
      2: [cx + hl * .1, (sA + sF) / 2 + 26, -120, -86, 'GELCOAT \u00B7 ' + COLOURS[C.colour][1].toUpperCase()],
      3: [cnX + 10, (C.top === 'open' ? deckY - 48 : deckY - 96), 120, -54,
          ({ open:'OPEN CONSOLE', ttop:'T-TOP', hardtop:'HARDTOP', pilot:'ENCLOSED PILOTHOUSE' })[C.top]],
      4: [x0 - 26, 272, 58, 96, nEng + ' \u00D7 OUTBOARD'],
      5: [x0 + hl * .55, sA + 12, 96, -96, 'DECK & COCKPIT \u00B7 ' + C.deck.length + ' FITTED'],
      6: [cnX - 20, deckY - 34, -130, -66, 'HELM \u00B7 ' + C.helm.length + ' FITTED'],
      7: [cx - hl * .35, sA + 30, -112, 70, 'COMFORT \u00B7 ' + C.comfort.length + ' FITTED']
    };
    if (CAL[step]) callout(svg, CAL[step][0], CAL[step][1], CAL[step][2], CAL[step][3], CAL[step][4]);

    dim(svg, x0, x1, 394, 'HALUL ' + L + '  \u00B7  ' + nEng + ' \u00D7 OUTBOARD  \u00B7  PROFILE');

  } else {
    /* ---------------- deck plan ---------------- */
    var cy = 236, bw = 58 + (L - 33) / 19 * 16, len2 = hl * 2;

    if (C.comfort.indexOf('lights') > -1)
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
    el('path', { d:inn, fill:C.deck.indexOf('teak') > -1 ? '#A8834F' : shade(hull, -14), opacity:.97 }, gp);
    if (C.deck.indexOf('teak') > -1) {
      var tg = el('g', { stroke:'#7E6038', 'stroke-width':1, opacity:.6 }, gp);
      for (var tl2 = 1; tl2 < 9; tl2++)
        el('path', { d:'M' + (x0 + 14) + ',' + (cy - bw + 10 + tl2 * ((bw * 2 - 20) / 9)) + ' H' + (x0 + len2 * .62) }, tg);
    }
    el('path', { d:'M' + (x0 + 9) + ',' + cy + ' H' + (x1 - 26), stroke:dark, 'stroke-width':1, 'stroke-dasharray':'7 6', opacity:.5 }, gp);

    /* outboards across the transom */
    var span = bw * 1.5, step2 = span / nEng;
    for (var e2 = 0; e2 < nEng; e2++) {
      var ey = cy - span / 2 + step2 * (e2 + .5);
      el('rect', { x:x0 - 40, y:ey - 13, width:40, height:26, rx:5, fill:P.mech, stroke:P.mechS, 'stroke-width':1.4 }, gp);
      el('rect', { x:x0 - 14, y:ey - 5, width:14, height:10, rx:2, fill:P.mech }, gp);
    }

    /* console / pilothouse footprint */
    var cw = C.top === 'pilot' ? 150 : 86;
    el('rect', { x:cx - hl * .12, y:cy - 32, width:cw, height:64, rx:9,
                 fill:P.house, stroke:P.houseS, 'stroke-width':1.5 }, gp);
    el('rect', { x:cx - hl * .12 + 13, y:cy - 17, width:24, height:34, rx:4, fill:P.glass, opacity:.32 }, gp);
    el('path', { d:'M' + (cx - hl * .12 + cw - 20) + ',' + (cy - 20) + ' v40', stroke:P.houseS, 'stroke-width':2.4, 'stroke-linecap':'round' }, gp);
    if (C.top !== 'open' && C.top !== 'pilot')
      el('rect', { x:cx - hl * .16, y:cy - bw * .78, width:132, height:bw * 1.56, rx:5, fill:'none',
                   stroke:P.houseS, 'stroke-width':1.4, 'stroke-dasharray':'7 5' }, gp);

    /* forward seating */
    if (C.deck.indexOf('lounge') > -1)
      el('path', { d:'M' + (x0 + len2 * .66) + ',' + (cy - bw * .6) +
                     ' C' + (x0 + len2 * .88) + ',' + (cy - bw * .5) + ' ' + (x1 - 42) + ',' + (cy - bw * .2) + ' ' + (x1 - 34) + ',' + cy +
                     ' C' + (x1 - 42) + ',' + (cy + bw * .2) + ' ' + (x0 + len2 * .88) + ',' + (cy + bw * .5) + ' ' + (x0 + len2 * .66) + ',' + (cy + bw * .6) + ' Z',
                   fill:P.cushion, opacity:.4, stroke:P.label, 'stroke-width':1.2, 'stroke-opacity':.5 }, gp);
    else if (C.deck.indexOf('bowsun') > -1)
      el('g', {}, gp).appendChild((function(){
        var q = D.createElementNS(NS,'g');
        el('rect', { x:x0 + len2 * .72, y:cy - bw * .4, width:len2 * .15, height:bw * .8, rx:bw * .38,
                     fill:P.cushion, opacity:.34, stroke:P.label, 'stroke-width':1.2, 'stroke-opacity':.55 }, q);
        el('path', { d:'M' + (x0 + len2 * .795) + ',' + (cy - bw * .34) + ' v' + (bw * .68),
                     stroke:P.label, 'stroke-width':1, 'stroke-opacity':.4 }, q);
        return q; })());


    /* --- helm & comfort, plan --- */
    var px = cx - hl * .12, pw = cw;
    if (C.helm.indexOf('twin') > -1) {
      el('rect', { x:px + 42, y:cy - 18, width:17, height:16, rx:2, fill:P.glass, opacity:.6 }, gp);
      el('rect', { x:px + 42, y:cy + 2, width:17, height:16, rx:2, fill:P.glass, opacity:.42 }, gp);
    }
    if (C.helm.indexOf('auto') > -1)
      el('rect', { x:px + pw - 34, y:cy - 26, width:14, height:10, rx:2, fill:P.label, opacity:.75 }, gp);
    if (C.helm.indexOf('joy') > -1)
      el('circle', { cx:px + pw - 14, cy:cy + 14, r:5, fill:P.label, opacity:.8 }, gp);
    if (C.comfort.indexOf('ac') > -1) {
      el('rect', { x:x0 + 68, y:cy - bw * .78, width:38, height:20, rx:3, fill:P.house,
                   stroke:P.houseS, 'stroke-width':1.3 }, gp);
      var pg2 = el('g', { stroke:P.glass, 'stroke-width':1.4, 'stroke-linecap':'round' }, gp);
      for (var pv = 0; pv < 3; pv++)
        el('path', { d:'M' + (x0 + 76 + pv * 11) + ',' + (cy - bw * .78 + 5) + ' v10' }, pg2);
    }
    if (C.comfort.indexOf('audio') > -1) {
      var sg = el('g', { fill:'none', stroke:P.glass, 'stroke-width':1.4 }, gp);
      [[x0 + len2 * .3, cy - bw * .72], [x0 + len2 * .3, cy + bw * .72],
       [x0 + len2 * .52, cy - bw * .72], [x0 + len2 * .52, cy + bw * .72]].forEach(function (q) {
        el('circle', { cx:q[0], cy:q[1], r:5 }, sg);
      });
    }
    if (C.comfort.indexOf('fridge') > -1)
      el('rect', { x:x0 + 68, y:cy + bw * .4, width:34, height:28, rx:3, fill:P.house,
                   stroke:P.houseS, 'stroke-width':1.3 }, gp);
    if (C.comfort.indexOf('gyro') > -1) {
      el('circle', { cx:cx - hl * .3, cy:cy, r:20, fill:'none', stroke:P.label,
                     'stroke-width':1.6, 'stroke-dasharray':'4 4' }, gp);
      el('circle', { cx:cx - hl * .3, cy:cy, r:7, fill:P.label, opacity:.5 }, gp);
    }
    if (C.comfort.indexOf('shower') > -1)
      el('circle', { cx:x0 + 16, cy:cy + bw * .6, r:6, fill:'none', stroke:P.glass, 'stroke-width':1.8 }, gp);

    if (C.deck.indexOf('livewell') > -1)
      el('rect', { x:x0 + 26, y:cy - 20, width:34, height:40, rx:4, fill:'#11343F', stroke:P.houseS, 'stroke-width':1.3 }, gp);

    if (C.deck.indexOf('rods') > -1) {
      var rg2 = el('g', { fill:P.rod }, gp);
      for (var q = 0; q < 7; q++) {
        var qx = x0 + 64 + q * ((len2 * .52) / 7);
        el('circle', { cx:qx, cy:cy - bw + 5, r:3.4 }, rg2);
        el('circle', { cx:qx, cy:cy + bw - 5, r:3.4 }, rg2);
      }
    }
    if (C.deck.indexOf('divedoor') > -1)
      el('rect', { x:cx - hl * .34, y:cy + bw - 4, width:52, height:8, rx:2, fill:P.label }, gp);


    /* step callout */
    var CAL2 = {
      2: [cx + hl * .45, cy - bw * .6, 70, -74, 'GELCOAT \u00B7 ' + COLOURS[C.colour][1].toUpperCase()],
      3: [cx - hl * .12 + cw / 2, cy - bw * .78, 90, -62,
          ({ open:'OPEN CONSOLE', ttop:'T-TOP', hardtop:'HARDTOP', pilot:'ENCLOSED PILOTHOUSE' })[C.top]],
      4: [x0 - 16, cy + bw * .5, 64, 96, nEng + ' \u00D7 OUTBOARD'],
      5: [x0 + len2 * .34, cy + bw, 80, 72, 'DECK & COCKPIT \u00B7 ' + C.deck.length + ' FITTED'],
      6: [cx - hl * .12 + 50, cy, -140, -86, 'HELM \u00B7 ' + C.helm.length + ' FITTED'],
      7: [x0 + 86, cy + bw * .55, -66, 78, 'COMFORT \u00B7 ' + C.comfort.length + ' FITTED']
    };
    if (CAL2[step]) callout(svg, CAL2[step][0], CAL2[step][1], CAL2[step][2], CAL2[step][3], CAL2[step][4]);

    dim(svg, x0, x1, 392, 'DECK PLAN  \u00B7  ' + nEng + ' \u00D7 OUTBOARD  \u00B7  ' + L + ' FT');
  }


  function callout(p, x, y, dx, dy, text){
    if (!text) return;
    var lx = x + dx, ly = y + dy, end = lx + (dx < 0 ? -12 : 12);
    var q = el('g', { class:'cal' }, p);
    el('circle', { cx:x, cy:y, r:4.5, fill:'none', stroke:P.label, 'stroke-width':1.6 }, q);
    el('circle', { cx:x, cy:y, r:1.8, fill:P.label }, q);
    el('path', { d:'M' + x + ',' + y + ' L' + lx + ',' + ly + ' H' + end,
                 fill:'none', stroke:P.label, 'stroke-width':1.2, 'stroke-opacity':.8 }, q);
    var t = el('text', { x:end + (dx < 0 ? -7 : 7), y:ly + 4, fill:P.label,
      'text-anchor': dx < 0 ? 'end' : 'start',
      'font-family':'IBM Plex Mono, monospace', 'font-size':11.5, 'letter-spacing':'.1em' }, q);
    t.textContent = text;
  }

  function dim(p, a, b2, y, text){
    el('path', { d:'M' + a + ',' + y + ' H' + b2, stroke:P.dim, 'stroke-width':1.2 }, p);
    el('path', { d:'M' + a + ',' + (y - 7) + ' v14 M' + b2 + ',' + (y - 7) + ' v14', stroke:P.dim, 'stroke-width':1.2 }, p);
    var tx = el('text', { x:cx, y:y - 13, fill:P.label, 'text-anchor':'middle',
      'font-family':'IBM Plex Mono, monospace', 'font-size':12.5, 'letter-spacing':'.16em' }, p);
    tx.textContent = text;
  }

  var TOPN = { open:'Open console', ttop:'T-top', hardtop:'Hardtop', pilot:'Enclosed pilothouse' };
  var PWRN = { twin:'Twin', triple:'Triple', quad:'Quad' };
  $('#hudLen').textContent = L + ' ft';
  $('#hudTop').textContent = TOPN[C.top];
  $('#hudPwr').textContent = PWRN[C.power] + ' outboard';
  $('#hudCol').textContent = COLOURS[C.colour][1];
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
    h += '<div class="bwrap">';

    h += '<div class="bhd"><div><span class="bref mono">Reference ' + briefRef() + '</span>' +
         '<h3>Your Halul, as specified</h3></div>' +
         '<div class="bacts">' +
         '<button class="btn btn--sm" type="button" id="bCopy"><span>Copy</span></button>' +
         '<button class="btn btn--sm" type="button" id="bPrint"><span>Print</span></button>' +
         '</div></div>';

    h += '<div class="bkey">' +
         '<div><small>Length</small><b>Halul ' + CFG.length + ' ft</b></div>' +
         '<div><small>Finish</small><b>' + esc(COLOURS[CFG.colour][1]) + '</b></div>' +
         '<div><small>Topside</small><b>' + esc(optOf('top', CFG.top)[0]) + '</b></div>' +
         '<div><small>Power</small><b>' + esc(optOf('power', CFG.power)[0]) + '</b></div>' +
         '<div><small>Fitted options</small><b>' + (CFG.deck.length + CFG.helm.length + CFG.comfort.length) + '</b></div>' +
         '</div>';

    h += '<div class="bgrid">' +
         section('Intended use', 'purpose', 'single') +
         section('Hull finish', 'colour', 'swatch') +
         section('Shade and shelter', 'top', 'single') +
         section('Engines', 'power', 'single') +
         section('Deck and cockpit', 'deck', 'multi') +
         section('Helm and electronics', 'helm', 'multi') +
         section('Comfort and finish', 'comfort', 'multi') +
         '</div>';

    h += '<div class="bnext"><h4>What happens next</h4><ol>' +
         NEXT.map(function (n, k) {
           return '<li><span class="bnum">0' + (k + 1) + '</span><div><b>' + esc(n[0]) +
                  '</b><em>' + esc(n[1]) + '</em><p>' + esc(n[2]) + '</p></div></li>';
         }).join('') + '</ol></div>';

    h += '<form class="bform" id="bForm" novalidate>' +
         '<h4>Send this brief to the Halul Boats team</h4>' +
         '<p class="fine">Nothing here is binding. We reply within one working day.</p>' +
         '<div class="bform__row">' +
         '<label>Name <i>*</i><input id="bN" type="text" autocomplete="name" required></label>' +
         '<label>Email <i>*</i><input id="bE" type="email" autocomplete="email" required></label>' +
         '</div>' +
         '<div class="bform__row">' +
         '<label>Telephone<input id="bT" type="tel" autocomplete="tel"></label>' +
         '<label>Where she will be kept<input id="bB" type="text" placeholder="Marina or berth"></label>' +
         '</div>' +
         '<label>Anything else we should know<textarea id="bMsgTxt" rows="3" placeholder="Timing, who is usually aboard, what you are unhappy about on the boat you have now."></textarea></label>' +
         '<button class="btn btn--brass" type="submit"><span>Send to the Halul Boats team</span> <i class="arw"></i></button>' +
         '<p class="fine" id="bOut"></p>' +
         '</form>';

    h += '</div>';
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


/* ---------- hover preview: see an option before committing to it -------- */
function clone(){ var c = {}; for (var k in CFG) c[k] = CFG[k] instanceof Array ? CFG[k].slice() : CFG[k]; return c; }
function previewOn(v){
  var s = STEPS[step]; if (!s || !s.key) return;
  var c = clone();
  if (s.type === 'multi') { var i = c[s.key].indexOf(v); if (i > -1) c[s.key].splice(i, 1); else c[s.key].push(v); }
  else c[s.key] = v;
  PREVIEW = c; drawBoat();
}
function previewOff(){ if (PREVIEW) { PREVIEW = null; drawBoat(); } }
var hoverLock = null;   /* the option just clicked — do not re-preview it under the cursor */
function pulse(){
  var box = $('.stage__box'); if (!box) return;
  box.classList.remove('pulse'); void box.offsetWidth; box.classList.add('pulse');
}


function optOf(key, val){
  for (var i = 0; i < STEPS.length; i++) {
    var st = STEPS[i];
    if (st.key !== key) continue;
    if (st.type === 'swatch') return [COLOURS[val][1], COLOURS[val][2]];
    for (var j = 0; j < st.opts.length; j++)
      if (st.opts[j][0] === val) return [st.opts[j][1], st.opts[j][2] || ''];
  }
  return [val, ''];
}
function section(title, key, type){
  var v = CFG[key], rows;
  if (type === 'multi') {
    if (!v.length) return '<div class="bsec"><h4>' + esc(title) + '</h4><p class="bnone">Nothing selected at this step.</p></div>';
    rows = v.map(function (x) { var d = optOf(key, x);
      return '<li><b>' + esc(d[0]) + '</b><span>' + esc(d[1]) + '</span></li>'; }).join('');
  } else {
    var d = optOf(key, v);
    rows = '<li><b>' + esc(d[0]) + '</b><span>' + esc(d[1]) + '</span></li>';
  }
  return '<div class="bsec"><h4>' + esc(title) + '</h4><ul class="blist">' + rows + '</ul></div>';
}
var NEXT = [
  ['We read it', 'Within one working day', 'A member of the yard reads your brief \u2014 not a sales desk. If anything in it is unclear or contradicts itself, we come back with questions before we come back with numbers.'],
  ['Honest numbers', 'Three to five working days', 'A written indication against the scope you have set, with the assumptions stated. If the brief and the budget disagree, we say so at this point rather than at handover.'],
  ['Come and see', 'At your convenience', 'Walk the shed, stand next to a hull of the length you have chosen, and see one halfway through lamination. A sea trial can be arranged with a little notice.'],
  ['Design freeze', 'When you are ready', 'General arrangement, sections, weight study and a signed specification. Only at this point does anything become binding \u2014 and changes after it go through a variation order.']
];
function briefRef(){
  var k = CFG.length + CFG.colour.charAt(0) + CFG.top.charAt(0) + CFG.power.charAt(0) +
          (CFG.deck.length + CFG.helm.length + CFG.comfort.length);
  return 'HB-' + k.toUpperCase() + '-' + String(Date.now()).slice(-4);
}

function goStep(n){
  hoverLock = null; PREVIEW = null;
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
      hoverLock = v;
      PREVIEW = null;
      renderOpts(); drawBoat(); renderSteps(); pulse();
      return;
    }
    if (e.target.closest('#bCopy')) {
      var t = briefText();
      try { navigator.clipboard.writeText(t); $('#bOut').className = 'fine fok';
            $('#bOut').textContent = 'Brief copied to your clipboard.'; }
      catch (err) { $('#bOut').className = 'fine';
            $('#bOut').textContent = 'Select and copy the summary above.'; }
    }
    if (e.target.closest('#bPrint')) print();
  });

  /* hover an option to see it on the drawing before committing */
  $('#opts').addEventListener('mouseover', function (e) {
    var b = e.target.closest && e.target.closest('.opt'); if (!b) return;
    var v = b.getAttribute('data-v');
    if (v === hoverLock) return;              /* the one just clicked: show the real result */
    if (!b.classList.contains('on')) previewOn(v);
  });
  $('#opts').addEventListener('mouseout', function (e) {
    var b = e.target.closest && e.target.closest('.opt'); if (!b) return;
    if (b.contains(e.relatedTarget)) return;
    if (b.getAttribute('data-v') === hoverLock) hoverLock = null;
    previewOff();
  });
  $('#opts').addEventListener('focusin', function (e) {
    var b = e.target.closest && e.target.closest('.opt'); if (!b) return;
    var v = b.getAttribute('data-v');
    if (v !== hoverLock && !b.classList.contains('on')) previewOn(v);
  });
  $('#opts').addEventListener('focusout', previewOff);

  /* brief submit */
  $('#opts').addEventListener('submit', function (e) {
    if (!e.target.closest('#bForm')) return;
    e.preventDefault();
    var n = $('#bN'), m = $('#bE'), out = $('#bOut'), bad = false;
    [n, m].forEach(function (x) { x.classList.remove('bad'); });
    if (!n.value.trim()) { n.classList.add('bad'); bad = true; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.value.trim())) { m.classList.add('bad'); bad = true; }
    if (bad) { out.className = 'fine'; out.textContent = 'A name and a working email are both needed.'; return; }
    var ref = briefRef();
    $('#bForm').innerHTML =
      '<div class="bdone">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.6 12.3l3 3 5.8-6.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '<h4>Your brief is with the yard.</h4>' +
      '<p>Reference <b>' + ref + '</b>, sent to the Halul Boats team in Doha. A member of the yard will read it and come back to ' +
      esc(m.value.trim()) + ' within one working day \u2014 with questions first if anything needs clarifying, then with honest numbers against the scope you have set.</p>' +
      '<p class="fine">Keep the reference. Quoting it saves repeating the specification.</p>' +
      '<div class="bdone__act">' +
      '<button class="btn btn--sm" type="button" id="bPrint2"><span>Print this brief</span></button>' +
      '<a class="btn btn--sm btn--ghost" href="tel:+97470705351"><span>Call the yard instead</span></a>' +
      '</div></div>';
    var p2 = $('#bPrint2'); if (p2) p2.addEventListener('click', function () { print(); });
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

/* preset from ?len=NN, then draw */
(function () {
  var m = /[?&]len=(\d+)/.exec(location.search);
  if (m && ['33','36','38','40','44','52'].indexOf(m[1]) > -1) {
    CFG.length = m[1];
    if (+m[1] >= 44 && CFG.power === 'twin') CFG.power = 'quad';
    if (typeof goStep === 'function') goStep(1);
  }
})();
})();
