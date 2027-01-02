#!/usr/bin/env node
/* Halul Boats — Layout B multi-page site generator.
   node build.js <outDir> <assetPrefix>
     assetPrefix ''    → assets alongside pages (standalone artifact)
     assetPrefix '../' → pages in a subfolder of the repo          */

const fs = require('fs'), path = require('path');
const D = require('./data.js');

const OUT = process.argv[2] || '/home/claude/halulboats/layout-b';
const A   = process.argv[3] === undefined ? '../' : process.argv[3];
const LAYOUT_A = process.argv[4] || (A ? '../index.html' : 'https://claude.ai/artifact/3PrWbEMWP1mdYnLboX6hSA');
const SKIN  = process.argv[5] === 'a' ? 'a' : 'b';          // visual language
const OTHER = process.argv[6] || '';                        // link to the sibling layout

const e = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${D.ICON[k] || D.ICON.boat}</svg>`;
const slug = m => `halul-${m.id}.html`;

/* ---------------------------------------------------------------- nav */
const NAV = [
  ['fleet',   'The Fleet',   'fleet.html'],
  ['build',   'Build Yours', 'build.html'],
  ['craft',   'The Craft',   'craft.html'],
  ['process', 'Process',     'process.html'],
  ['service', 'Service',     'service.html'],
  ['about',   'About',       'about.html'],
  ['gallery', 'Gallery',     'gallery.html'],
  ['downloads','Downloads',  'downloads.html']
];

const head = (title, desc, active) => `<!DOCTYPE html>
<html lang="en" data-skin="${SKIN}"${SKIN === "a" ? "" : ' data-theme="dark"'}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${e(title)} &middot; Halul Boats</title>
<meta name="description" content="${e(desc)}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="${SKIN === 'a' ? '#F4F1EC' : '#07090B'}">
<meta property="og:title" content="${e(title)} &middot; Halul Boats">
<meta property="og:description" content="${e(desc)}">
<meta property="og:type" content="website">
<link rel="icon" href="${A}img/logo-mark.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,400;0,600;0,700;0,800;1,800&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${A}css/v2.css">
<link rel="stylesheet" href="${A}css/b.css">${SKIN === 'a' ? `\n<link rel="stylesheet" href="${A}css/a.css">` : ''}
</head>
<body>
<div class="prg" id="prg"></div>
${header(active)}
${drawer(active)}
`;

function logo (cls) {
  return `<img class="lg-l" src="${A}img/logo-light.png" alt="Halul Boats"${cls ? ` style="${cls}"` : ''}>` +
         `<img class="lg-d" src="${A}img/logo-dark.png" alt="Halul Boats"${cls ? ` style="${cls}"` : ''}>`;
}

function header (active) {
  const items = NAV.map(([k, label, href]) => {
    if (k === 'fleet') {
      const dd = D.MODELS.map(m =>
        `<a href="${slug(m)}"><img src="${A}${m.img}" alt="" loading="lazy"><span><b>${e(m.name)}</b><small>${e(m.kicker)}</small></span></a>`).join('\n        ');
      return `<li><a href="${href}" class="${active === k ? 'on' : ''}">${label}<i class="cv"></i></a>
      <div class="dd">
        ${dd}
        <a class="dd__all" href="fleet.html"><span>All six hulls, compared</span><i class="arw"></i></a>
      </div></li>`;
    }
    return `<li><a href="${href}" class="${active === k ? 'on' : ''}">${label}</a></li>`;
  }).join('\n    ');

  return `<header class="mast" id="mast">
  <a class="mast__logo" href="index.html" aria-label="Halul Boats — home">${logo()}</a>
  <ul class="nav">
    ${items}
  </ul>
  <div class="mast__act">
    <button class="thm" id="thm" type="button" aria-label="Switch theme">
      <svg class="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 1 0 10.5 10.5z"/></svg>
      <svg class="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M4.2 4.2l1.7 1.7M18.1 18.1l1.7 1.7M2 12h2.4M19.6 12H22M4.2 19.8l1.7-1.7M18.1 5.9l1.7-1.7" stroke-linecap="round"/></svg>
    </button>
    <a class="btn btn--sm btn--brass" href="contact.html"><span>Enquire</span> <i class="arw"></i></a>
    <button class="brg" id="brg" type="button" aria-label="Menu" aria-expanded="false"><i></i></button>
  </div>
</header>`;
}

function drawer (active) {
  const main = NAV.map(([k, label, href], i) =>
    `<a href="${href}"${active === k ? ' style="color:var(--brass)"' : ''}><small>0${i + 1}</small>${label}</a>`).join('\n  ');
  const hulls = D.MODELS.map(m => `<a class="sub" href="${slug(m)}">${e(m.name)} &middot; ${e(m.kicker)}</a>`).join('\n  ');
  return `<nav class="drw" id="drw" aria-label="Menu">
  ${main}
  ${hulls}
  <a class="btn btn--brass" href="contact.html"><span>Talk to the yard</span> <i class="arw"></i></a>
  <a class="sub" href="tel:+97470705351" style="border:0">+974 7070 5351</a>
</nav>`;
}

/* ---------------------------------------------------------------- footer */
const footer = () => `
${callband()}
<footer class="ft2">
  <div class="wrap">
    <div class="ft2__top">
      <div>
        ${logo('height:40px')}
        <p>Boats built in Doha since 2004, for forty-degree air and forty-parts-per-thousand water. Five hundred hulls, sixty of them for government. Not imported. Not adapted. Built here.</p>
      </div>
      <div>
        <h4>The Fleet</h4>
        <ul>${D.MODELS.map(m => `<li><a href="${slug(m)}">${e(m.name)}</a></li>`).join('')}
        <li><a href="fleet.html">All six, compared</a></li></ul>
      </div>
      <div>
        <h4>The Yard</h4>
        <ul>
          <li><a href="build.html">Build your Halul</a></li>
          <li><a href="craft.html">How we build</a></li>
          <li><a href="process.html">The process</a></li>
          <li><a href="service.html">Service &amp; care</a></li>
          <li><a href="about.html">About Halul</a></li>
          <li><a href="gallery.html">Gallery</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul>
          <li><a href="tel:+97470705351">+974 7070 5351</a></li>
          <li><a href="mailto:halulboats@gmail.com">halulboats@gmail.com</a></li>
          <li>New Industrial Area<br>Doha, State of Qatar</li>
          <li><a href="downloads.html">Profile &amp; the Halul Book</a></li>
        </ul>
      </div>
    </div>
    <div class="ft2__bot">
      <span>&copy; 2026 Halul Boats. All rights reserved.</span>
      <span>Qatari owned &middot; Qatari built</span>
    </div>
  </div>
</footer>`;

const callband = () => `
<section class="callband">
  <div class="wrap callband__in">
    <div>
      <p class="eyebrow"><i class="eyebrow__rule"></i>Talk to the yard</p>
      <h3>Saturday to Thursday, 8am&ndash;6pm.<br>Ask for the shed, not a showroom.</h3>
    </div>
    <div class="callband__act">
      <a class="btn btn--brass btn--lg" href="tel:+97470705351"><i class="ph"></i><span>+974 7070 5351</span></a>
      <a class="btn btn--ghost" href="contact.html"><span>Send a message</span> <i class="arw"></i></a>
    </div>
  </div>
</section>`;

const lightbox = () => `<div class="lb" id="lb" aria-hidden="true"><button class="lbx" id="lbx" type="button" aria-label="Close">&#10005;</button><img id="lbi" alt=""><p id="lbc" class="fine" style="color:#F4F1EC;text-align:center;margin-top:14px"></p></div>`;

const switcher = () => `
<style>
.lsw{position:fixed;left:18px;bottom:18px;z-index:9000;display:flex;align-items:center;gap:2px;padding:5px;
  border-radius:999px;background:rgba(10,14,18,.88);backdrop-filter:blur(14px) saturate(150%);
  -webkit-backdrop-filter:blur(14px) saturate(150%);border:1px solid rgba(255,255,255,.14);
  box-shadow:0 10px 30px rgba(0,0,0,.4);font-family:"IBM Plex Mono",ui-monospace,monospace}
.lsw span{font-size:.56rem;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.42);padding:0 9px 0 11px}
.lsw a{display:block;padding:7px 15px;border-radius:999px;font-size:.66rem;letter-spacing:.12em;
  text-transform:uppercase;text-decoration:none;color:rgba(255,255,255,.66);transition:.22s}
.lsw a:hover{color:#fff;background:rgba(255,255,255,.08)}
.lsw a.on{background:#B11A49;color:#fff}
@media (max-width:760px){.lsw{left:50%;transform:translateX(-50%);bottom:12px;padding:4px}.lsw span{display:none}}
@media print{.lsw{display:none}}
</style>
<nav class="lsw" aria-label="Layout versions">
  <span>Layout</span>
  ${SKIN === 'a'
    ? `<a href="index.html" class="on">A</a><a href="${OTHER}"${OTHER.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>B</a>`
    : `<a href="${OTHER || LAYOUT_A}"${(OTHER || LAYOUT_A).startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>A</a><a href="index.html" class="on">B</a>`}
</nav>`;

const tail = (extraJs = '') => `
${lightbox()}
${switcher()}
<script src="${A}js/b.js"></script>
${extraJs}
</body>
</html>
`;

/* ---------------------------------------------------------------- partials */
const eyebrow = t => `<p class="eyebrow"><i class="eyebrow__rule"></i>${e(t)}</p>`;

const phero = ({ crumb, eyebrow: eb, h1, lede, meta, img }) => `
<header class="phero${img ? ' phero--img' : ''}">
  ${img ? `<div class="phero__bg"><img src="${A}${img}" alt=""></div>` : ''}
  <div class="wrap">
    ${crumb ? `<nav class="crumb"><a href="index.html">Home</a><span>/</span>${crumb}</nav>` : ''}
    ${eb ? eyebrow(eb) : ''}
    <h1>${h1}</h1>
    ${lede ? `<p class="lede">${lede}</p>` : ''}
    ${meta ? `<div class="phero__meta">${meta.map(([k, v]) => `<span>${e(k)} <b>${e(v)}</b></span>`).join('')}</div>` : ''}
  </div>
</header>`;

const band = (h, p, acts) => `
<section class="band">
  <div class="wrap">
    <h2>${h}</h2>
    <p>${p}</p>
    <div class="band__act">${acts}</div>
  </div>
</section>`;

const condGrid = items => `<div class="cond">${items.map(([i, t, v, d]) =>
  `<div>${ic(i)}<h4>${e(t)}</h4><b>${e(v)}</b><p>${e(d)}</p></div>`).join('')}</div>`;

const svcGrid = items => `<div class="svc">${items.map(([i, t, d]) =>
  `<div>${ic(i)}<h4>${e(t)}</h4><p>${e(d)}</p></div>`).join('')}</div>`;

const fleetCards = () => `<div class="fgrid">${D.MODELS.map(m => `
  <a class="fc rv" href="${slug(m)}">
    <span class="fc__img"><img src="${A}${m.img}" alt="${e(m.name)}" loading="lazy"><span class="fc__len">${e(m.len)} &middot; ${e(m.cat)}</span></span>
    <span class="fc__b">
      <span class="fc__k">${e(m.kicker)}</span>
      <span class="fc__n">${e(m.name)}</span>
      <span class="fc__d">${e(m.blurb)}</span>
      <span class="fc__tags">${m.tags.map(t => `<span>${e(t)}</span>`).join('')}</span>
      <span class="fc__go">View this hull <i class="arw"></i></span>
    </span>
  </a>`).join('')}</div>`;

/* ---------------------------------------------------------------- pages */
const pages = {};

/* ---- HOME ---- */
pages['index.html'] = head('Boats built for the Gulf', 'Halul Boats — fibreglass boats designed, built and serviced in Doha since 2004. Six hulls from 33 to 52 ft, plus bespoke commissions.', 'home') + `
<main class="page">

<section class="hero hero--b">
  <video class="hero__v" autoplay muted loop playsinline poster="${A}media/hero-poster.jpg"><source src="${A}media/hero.mp4" type="video/mp4"></video>
  <div class="hero__s"></div>
  <div class="wrap hero__in">
    <p class="eyebrow kick"><i class="eyebrow__rule"></i>Doha, Qatar &middot; Since 2004</p>
    <h1 class="hero__ttl"><span class="ln"><span>Built for</span></span><span class="ln"><span><em>the rough seas</em></span></span></h1>
    <p class="hero__p">Five hundred hulls, drawn for forty-degree air and forty-parts-per-thousand water, and built by the people who answer for them. Not imported. Not adapted. Built here.</p>
    <div class="hero__cta">
      <a class="btn btn--brass" href="build.html"><span>Build your Halul</span> <i class="arw"></i></a>
      <a class="btn btn--ghost" href="fleet.html"><span>See the fleet</span> <i class="arw"></i></a>
    </div>
  </div>
</section>

<section class="stats">
  <div class="wrap"><div class="stats__g">
    <div><b><span data-count="22">0</span></b><small>Years building</small></div>
    <div><b><span data-count="500" data-suffix="+">0</span></b><small>Hulls delivered</small></div>
    <div><b><span data-count="60">0</span></b><small>Government builds</small></div>
    <div><b><span data-count="100" data-suffix="%">0</span></b><small>Qatari owned</small></div>
  </div></div>
</section>

<section class="sec">
  <div class="wrap">
    ${eyebrow('The fleet')}
    <h2 class="h2 rv">Six hulls.<br>One set of hands.</h2>
    <p class="lede rv" style="max-width:58ch">From a 33 that works water nothing else can reach, to a 52 that begins as a conversation rather than a model. Every one laid up, rigged, commissioned and serviced by the same yard.</p>
    <div style="margin-top:46px">${fleetCards()}</div>
    <div style="margin-top:34px"><a class="btn btn--ghost" href="fleet.html"><span>Compare all six</span> <i class="arw"></i></a></div>
  </div>
</section>

<section class="sec sec--alt">
  <div class="wrap">
    <div class="split">
      <div class="split__media"><img src="${A}img/m44.jpg" alt="Halul 44"></div>
      <div>
        ${eyebrow('Build your Halul')}
        <h2 class="h2 rv">Start with how<br>you will use her.</h2>
        <p class="lede rv">Nine questions, no price list. Choose the length, the finish, the shade over the helm, the engines on the transom and the way the deck is laid out &mdash; and watch the drawing change as you go.</p>
        <p class="rv">It ends with a written brief you send to the yard, not a checkout. That is how a commission actually starts here.</p>
        <div class="rv" style="margin-top:30px"><a class="btn btn--brass" href="build.html"><span>Open the configurator</span> <i class="arw"></i></a></div>
      </div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${eyebrow('Engineered for the Arabian Gulf')}
    <h2 class="h2 rv">Forty degrees in the air.<br>Forty parts per thousand in the water.</h2>
    <p class="lede rv">Design for that &mdash; or import something that was not. A hull drawn for the Mediterranean works here. It simply will not last as well, cool as well, or ride as well.</p>
    <div class="rv" style="margin-top:44px">${condGrid(D.COND.slice(0, 4))}</div>
    <div style="margin-top:30px"><a class="btn btn--ghost" href="craft.html"><span>How a Halul is built</span> <i class="arw"></i></a></div>
  </div>
</section>

<section class="sec sec--alt">
  <div class="wrap">
    ${eyebrow('After delivery')}
    <h2 class="h2 rv">A boat is sold once.<br>It is serviced for the next fifteen years.</h2>
    <p class="lede rv">We opened these hulls when we built them, so we know what is behind the lining. We service Halul craft and other builders&rsquo; boats alike &mdash; assessment before any quotation.</p>
    <div class="rv" style="margin-top:44px">${svcGrid(D.SVCS.slice(0, 4))}</div>
    <div style="margin-top:30px"><a class="btn btn--ghost" href="service.html"><span>Service &amp; care programmes</span> <i class="arw"></i></a></div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${eyebrow('On home water')}
    <h2 class="h2 rv">Hulls, where they belong.</h2>
    <div class="gstrip rv" style="margin-top:38px">${D.GAL.slice(0, 6).map(([src, cap]) =>
      `<button type="button" data-lb="${A}${src}" data-cap="${e(cap)}" aria-label="${e(cap)}"><img src="${A}${src}" alt="${e(cap)}" loading="lazy"></button>`).join('')}</div>
    <div style="margin-top:30px"><a class="btn btn--ghost" href="gallery.html"><span>Full photo &amp; video gallery</span> <i class="arw"></i></a></div>
  </div>
</section>

${band('Come and stand next to one.',
  'A photograph has never sold a hull. Walk the shed, see one halfway through lamination, or take one out on the water. All three can be arranged.',
  `<a class="btn btn--brass" href="contact.html"><span>Talk to the yard</span> <i class="arw"></i></a><a class="btn btn--ghost" href="build.html"><span>Build yours first</span> <i class="arw"></i></a>`)}

</main>
${footer()}` + tail();

/* ---- FLEET ---- */
const specKeys = ['LOA', 'Beam', 'Draft', 'Fuel', 'Power', 'Capacity'];
const specOf = (m, k) => { const r = m.specs.find(s => s[0] === k); return r ? r[1] : '\u2014'; };

pages['fleet.html'] = head('The Fleet', 'Six Halul hulls from 33 to 52 ft — specifications, highlights and what each one is actually for.', 'fleet') + `
<main class="page">
${phero({
  crumb: '<span>The Fleet</span>',
  eyebrow: 'The fleet',
  h1: 'Six hulls.<br>One set of hands.',
  lede: 'Four series hulls, a flagship and a bespoke programme. Every one laid up against a polished female tool in the same shed, by the same people, and serviced by them afterwards.',
  meta: [['Range', '33 \u2013 52 ft'], ['Commissions to', '60 ft'], ['Built in', 'Doha, Qatar']]
})}

<section class="sec">
  <div class="wrap">${fleetCards()}</div>
</section>

<section class="sec sec--alt">
  <div class="wrap">
    ${eyebrow('Side by side')}
    <h2 class="h2 rv">The six, compared.</h2>
    <p class="lede rv">Draft is the number that decides where you can go in Qatar. Everything else follows from how you intend to use her.</p>
    <div class="tblwrap rv" style="margin-top:38px">
      <table class="tbl">
        <thead><tr><th>Hull</th>${specKeys.map(k => `<th>${k}</th>`).join('')}<th>Tier</th></tr></thead>
        <tbody>${D.MODELS.map(m => `<tr>
          <th><a href="${slug(m)}" style="color:inherit;text-decoration:none">${e(m.name)}</a></th>
          ${specKeys.map(k => `<td>${e(specOf(m, k))}</td>`).join('')}
          <td>${e(m.cat)}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
    <p class="fine" style="margin-top:14px">Figures are indicative and confirmed per hull at design freeze. Above 40 ft, dimensions are set to the owner&rsquo;s brief rather than inherited from a mould.</p>
  </div>
</section>

${band('Not sure which one?',
  'Answer nine questions about how you intend to use her and the configurator will draw it. No prices, no spec tables &mdash; just the boat taking shape.',
  `<a class="btn btn--brass" href="build.html"><span>Build your Halul</span> <i class="arw"></i></a><a class="btn btn--ghost" href="contact.html"><span>Ask the yard</span> <i class="arw"></i></a>`)}
</main>
${footer()}` + tail();

/* ---- HULL PAGES ---- */
D.MODELS.forEach((m, i) => {
  const prev = D.MODELS[i - 1], next = D.MODELS[i + 1];
  pages[slug(m)] = head(m.name, `${m.name} — ${m.kicker}. ${m.blurb}`, 'fleet') + `
<main class="page">
${phero({
  crumb: `<a href="fleet.html">The Fleet</a><span>/</span><span>${e(m.name)}</span>`,
  eyebrow: m.kicker,
  h1: e(m.name),
  lede: e(m.blurb),
  meta: [['LOA', m.len], ['Tier', m.cat], ['Power', specOf(m, 'Power')]],
  img: m.img
})}

<section class="sec">
  <div class="wrap">
    <div class="hpg">
      <div class="hpg__body">
        <p class="rv">${e(m.desc)}</p>
        <ul class="hl rv">${m.hl.map(h => `<li>${e(h)}</li>`).join('')}</ul>
        <div class="rv" style="margin-top:34px;display:flex;flex-wrap:wrap;gap:8px">
          ${m.tags.map(t => `<span class="chip">${e(t)}</span>`).join('')}
        </div>
      </div>
      <aside class="specs rv">
        <div class="specs__h">${e(m.name)} &middot; Specification</div>
        <dl>
          ${m.specs.map(([k, v]) => `<dt>${e(k)}</dt><dd>${e(v)}</dd>`).join('')}
          <div class="specs__cta">
            <a class="btn btn--brass" href="build.html?len=${m.id}"><span>Configure a ${e(m.id)}</span> <i class="arw"></i></a>
            <a class="btn btn--ghost btn--sm" href="contact.html" style="width:100%;justify-content:center;margin-top:10px"><span>Enquire about this hull</span></a>
          </div>
        </dl>
      </aside>
    </div>
  </div>
</section>

<section class="sec sec--alt">
  <div class="wrap">
    ${eyebrow('Built the same way')}
    <h2 class="h2 rv">What is underneath her.</h2>
    <p class="lede rv">Every hull in the range shares the same laminate discipline: solid below the waterline, cored above it, hand-laid and consolidated by roller, post-cured before fit-out.</p>
    <div class="rv" style="margin-top:40px">${svcGrid(D.DISC.slice(0, 3))}</div>
    <div style="margin-top:30px"><a class="btn btn--ghost" href="craft.html"><span>The full build specification</span> <i class="arw"></i></a></div>
  </div>
</section>

<nav class="pnav">
  ${prev ? `<a href="${slug(prev)}"><small>&larr; Previous</small><b>${e(prev.name)}</b></a>`
         : `<a class="dis" href="#"><small>&larr; Previous</small><b>&mdash;</b></a>`}
  ${next ? `<a href="${slug(next)}"><small>Next &rarr;</small><b>${e(next.name)}</b></a>`
         : `<a class="dis" href="#"><small>Next &rarr;</small><b>&mdash;</b></a>`}
</nav>
</main>
${footer()}` + tail();
});

/* ---- BUILD ---- */
const STEP_LABELS = ['Purpose', 'Length', 'Hull finish', 'Topside', 'Power', 'Deck layout', 'Helm', 'Comfort', 'Your brief'];
pages['build.html'] = head('Build your Halul', 'Configure a Halul hull — length, finish, topside, power and deck layout — and watch the drawing change. No prices, no spec tables.', 'build') + `
<main class="page">
${phero({
  crumb: '<span>Build Yours</span>',
  eyebrow: 'Build your Halul',
  h1: 'Start with how<br>you will use her.',
  lede: 'Every choice below changes the drawing, and every choice carries a reason. Nothing here is a price list &mdash; it is the conversation we would have with you in the shed, in the order we would have it.',
  meta: [['Steps', '9'], ['Takes', 'About 3 minutes'], ['Ends with', 'A brief, not a basket']]
})}

<section class="sec" style="padding-top:clamp(36px,5vw,64px)">
  <div class="wrap">
    <div class="bld__grid">
      <ol class="steps" id="steps">${STEP_LABELS.map((l, i) =>
        `<li class="${i === 0 ? 'on' : ''}"><button type="button" data-s="${i}"><i>0${i + 1}</i>${l}</button></li>`).join('')}</ol>
      <div class="stage">
        <div class="stage__box">
          <svg class="boat" id="boat" viewBox="0 54 1040 396" role="img" aria-label="Your configured Halul"></svg>
          <div class="vbtns" id="vbtns">
            <button class="vbtn on" type="button" data-view="profile">Side</button>
            <button class="vbtn" type="button" data-view="plan">Deck</button>
          </div>
        </div>
        <div class="stage__hud">
          <span>Length <b id="hudLen">40 ft</b></span>
          <span>Topside <b id="hudTop">Hardtop</b></span>
          <span>Power <b id="hudPwr">Twin outboard</b></span>
          <span>Finish <b id="hudCol">Pearl white</b></span>
        </div>
        <div class="opts" id="opts"></div>
        <div class="bnav">
          <button class="btn btn--ghost btn--sm" type="button" id="bPrev"><span>Back</span></button>
          <button class="btn btn--sm" type="button" id="bReset"><span>Start again</span></button>
          <button class="btn btn--brass btn--sm" type="button" id="bNext"><span>Next</span> <i class="arw"></i></button>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="sec sec--alt">
  <div class="wrap">
    ${eyebrow('What happens next')}
    <h2 class="h2 rv">A brief, not a basket.</h2>
    <p class="lede rv">Your configuration becomes a written brief that a member of the yard reads &mdash; not a sales desk. We come back with honest numbers against honest scope, and if the brief and the budget disagree we say so at that point rather than at handover.</p>
    <ol class="proc rv" style="margin-top:44px">${D.PROC.slice(0, 3).map((r, i) =>
      `<li><span class="proc__n">0${i + 1}</span><div><h4>${e(r[0])}</h4><p>${e(r[1])}</p></div></li>`).join('')}</ol>
    <div style="margin-top:30px"><a class="btn btn--ghost" href="process.html"><span>All eight stages</span> <i class="arw"></i></a></div>
  </div>
</section>
</main>
${footer()}` + tail(`<script src="${A}js/cfg.js"></script>`);

/* ---- CRAFT ---- */
pages['craft.html'] = head('The Craft', 'How a Halul hull is laid up — gelcoat, vinylester skin, stitched E-glass, foam core and structure — and why it is specified for the Gulf.', 'craft') + `
<main class="page">
${phero({
  crumb: '<span>The Craft</span>',
  eyebrow: 'The yard',
  h1: 'Fibreglass is not one material.<br>It is a specification.',
  lede: 'The difference between a good laminate and a poor one is invisible on delivery day and decisive in year eight. Here is ours, ply by ply.',
  meta: [['Topside laminate', '\u2248 30.6 mm'], ['Plies', 'Seven'], ['Subcontracted', 'Nothing']]
})}

<section class="sec">
  <div class="wrap">
    <div class="split split--sticky">
      <div class="split__media"><img src="${A}img/w-helm.jpg" alt="Helm console after eight Gulf summers"><p class="fine" style="margin-top:12px">What the schedule buys: a console still tight after eight Gulf summers.</p></div>
      <div id="beats">${D.BEATS.map(r =>
        `<div class="beat rv"><p class="beat__n mono">${r[0]}</p><h3>${e(r[1])}</h3><p>${e(r[2])}</p></div>`).join('')}</div>
    </div>
  </div>
</section>

<section class="sec sec--alt">
  <div class="wrap">
    ${eyebrow('The laminate stack')}
    <h2 class="h2 rv">Seven layers, outside in.</h2>
    <p class="lede rv">Topsides, deck and sole are cored for stiffness without weight. Below the waterline there is no core at all &mdash; an impact must never admit water into a sandwich.</p>
    <div class="lam rv" style="margin-top:42px">${D.LAMINATE.map(([t, s, c, th]) =>
      `<div class="lr"><span class="lr__sw" style="background:${c}"></span><span><b>${e(t)}</b><small>${e(s)}</small></span><span class="lr__t">${e(th)}</span></div>`).join('')}</div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${eyebrow('Engineered for the Arabian Gulf')}
    <h2 class="h2 rv">Forty degrees in the air.<br>Forty parts per thousand in the water.</h2>
    <p class="lede rv">Eight conditions that change how a boat must be specified here, and what we do about each one.</p>
    <div class="rv" style="margin-top:44px">${condGrid(D.COND)}</div>
  </div>
</section>

${band('See one halfway through lamination.',
  'The shed is open. The most convincing thing we can show you is a hull with its skin off and its structure visible.',
  `<a class="btn btn--brass" href="contact.html"><span>Arrange a yard visit</span> <i class="arw"></i></a><a class="btn btn--ghost" href="process.html"><span>The build process</span> <i class="arw"></i></a>`)}
</main>
${footer()}` + tail();

/* ---- PROCESS ---- */
pages['process.html'] = head('The Process', 'Eight stages from first conversation to sea trial and handover, and what happens at each one.', 'process') + `
<main class="page">
${phero({
  crumb: '<span>Process</span>',
  eyebrow: 'The process',
  h1: 'From a conversation<br>to a hull with your<br>name on it.',
  lede: 'Eight stages, one yard, one crew. You are welcome in the shed at any of them &mdash; and on most builds, owners come more than once.',
  meta: [['Stages', 'Eight'], ['Design freeze', 'Stage three'], ['Yard visits', 'Any time']]
})}

<section class="sec jrnsec">
  <div class="wrap">
    <div class="jrnbar" id="jrnbar">
      <span class="jrnbar__l mono">Stage <b id="jrnNow">01</b> of 08</span>
      <span class="jrnbar__t" id="jrnTitle">Conversation</span>
      <span class="jrnbar__track"><i id="jrnFill"></i></span>
    </div>

    <ol class="jrn" id="jrn">
      <span class="jrn__spine" aria-hidden="true"><i id="jrnProg"></i></span>
      ${D.PROC.map((r, i) => `
      <li class="jrn__i rv" data-s="${i}" style="--i:${i}">
        <span class="jrn__node"><b class="mono">${String(i + 1).padStart(2, '0')}</b></span>
        <article class="jrn__card">
          <span class="jrn__ic">
            <svg viewBox="0 0 48 48" aria-hidden="true">${D.STAGE_ICON[i]}</svg>
          </span>
          <div class="jrn__tx">
            <h3>${e(r[0])}</h3>
            <p>${e(r[1])}</p>
            <p class="jrn__out"><i></i>${e(D.STAGE_OUT[i])}</p>
          </div>
        </article>
      </li>`).join('')}
    </ol>
  </div>
</section>

<section class="sec sec--alt">
  <div class="wrap">
    ${eyebrow('What is covered')}
    <h2 class="h2 rv">What the warranty actually says.</h2>
    <p class="lede rv">Written in plain terms, because a warranty nobody can read is not a warranty.</p>
    <div class="tblwrap rv" style="margin-top:38px">
      <table class="tbl">
        <thead><tr><th>Cover</th><th>Period</th><th>What it means</th></tr></thead>
        <tbody>${D.WARRANTY.map(([k, p, d]) =>
          `<tr><th>${e(k)}</th><td style="color:var(--brass)">${e(p)}</td><td style="white-space:normal;max-width:60ch">${e(d)}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  </div>
</section>

${band('Start at stage one.',
  'The first stage costs nothing and commits you to nothing. Tell us how you intend to use her and where you keep her.',
  `<a class="btn btn--brass" href="contact.html"><span>Start the conversation</span> <i class="arw"></i></a><a class="btn btn--ghost" href="build.html"><span>Or configure one first</span> <i class="arw"></i></a>`)}
</main>
${footer()}` + tail(`<script src="${A}js/jrn.js"></script>`);

/* ---- SERVICE ---- */
pages['service.html'] = head('Service & Care', 'Scheduled service, rapid repair, hull and gelcoat work, repower, haul-out and three care programmes — for Halul hulls and other builders’ boats.', 'service') + `
<main class="page">
${phero({
  crumb: '<span>Service</span>',
  eyebrow: 'After delivery',
  h1: 'A boat is sold once.<br>It is serviced for the<br>next fifteen years.',
  lede: 'We opened these hulls when we built them, so we know what is behind the lining. We service Halul craft and other builders&rsquo; boats alike &mdash; assessment before any quotation.',
  meta: [['Own yard', 'Haul-out &amp; hardstand'], ['Any builder', 'Welcome'], ['Urgent faults', 'Same-day assessment']]
})}

<section class="sec">
  <div class="wrap">
    ${eyebrow('What the workshop does')}
    <h2 class="h2 rv">Eight things we are asked for most.</h2>
    <div class="rv" style="margin-top:44px">${svcGrid(D.SVCS)}</div>
  </div>
</section>

<section class="sec sec--alt">
  <div class="wrap">
    ${eyebrow('Care programmes')}
    <h2 class="h2 rv">Three levels of ongoing care.</h2>
    <p class="lede rv">Pick the one that matches how often you actually use her, not how often you intend to.</p>
    <div class="care rv" style="margin-top:46px">${D.CARE.map(([n, f, rate, items, pick]) => `
      <div class="cc${pick ? ' pick' : ''}">
        ${pick ? '<span class="cc__tab">Most chosen</span>' : ''}
        <h3>${e(n)}</h3>
        <p class="cc__for">${e(f)}</p>
        <p class="cc__rate">${e(rate)}</p>
        <ul>${items.map(x => `<li>${e(x)}</li>`).join('')}</ul>
        <a class="btn btn--ghost btn--sm" href="contact.html" style="width:100%;justify-content:center"><span>Enquire</span></a>
      </div>`).join('')}</div>
  </div>
</section>

${band('Tell us the boat, the symptom and the berth.',
  'Urgent faults get a same-day assessment and a next-day start where parts allow. It does not have to be a Halul.',
  `<a class="btn btn--brass" href="contact.html"><span>Book a service</span> <i class="arw"></i></a><a class="btn btn--ghost" href="tel:+97470705351"><span>+974 7070 5351</span></a>`)}
</main>
${footer()}` + tail();

/* ---- ABOUT ---- */
pages['about.html'] = head('About Halul Boats', 'Twenty-two years in one place. Five hundred hulls, sixty government builds, six disciplines — Qatari owned, Qatari built.', 'about') + `
<main class="page">
${phero({
  crumb: '<span>About</span>',
  eyebrow: 'The record',
  h1: 'Twenty-two years,<br>in one place.',
  lede: 'Halul Boats has built in Doha since 2004 &mdash; for private owners, for government agencies, and for commercial operators who cannot afford a boat that stops. The yard designs, builds, commissions and services every hull it sells, and nothing structural is subcontracted.',
  meta: [['Founded', '2004'], ['Hulls delivered', '500+'], ['Government builds', '60'], ['Ownership', '100% Qatari']],
  img: 'img/w-marina.jpg'
})}

<section class="sec">
  <div class="wrap">
    ${eyebrow('How it went')}
    <h2 class="h2 rv">The line from 2004.</h2>
    <ul class="tl rv" id="tl" style="margin-top:42px">${D.TL.map(([y, t]) =>
      `<li><b>${e(y)}</b><span>${e(t)}</span></li>`).join('')}</ul>
  </div>
</section>

<section class="sec sec--alt">
  <div class="wrap">
    ${eyebrow('What the yard covers')}
    <h2 class="h2 rv">Six disciplines under one roof.</h2>
    <p class="lede rv">The same shed, the same laminators and the same engineers across every category we build.</p>
    <div class="rv" style="margin-top:44px">${svcGrid(D.DISC)}</div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${eyebrow('Where we are')}
    <h2 class="h2 rv">New Industrial Area, Doha.</h2>
    <div class="split split--sticky" style="margin-top:42px">
      <div class="split__media"><img src="${A}img/w-cabin.jpg" alt="Interior joinery built in-house"></div>
      <div>
        <div class="beat rv"><h3>Design and engineering</h3><p>Hull form, scantlings, weight study and systems schedules produced in-house. Above 40 ft, drawn from first principles rather than inherited from a mould.</p></div>
        <div class="beat rv"><h3>Lamination and structure</h3><p>Polished female tooling, hand lay-up, roller consolidation, post-cure. Stringers, bulkheads and tabbing by the same crew that lays the skin.</p></div>
        <div class="beat rv"><h3>Fit-out and rigging</h3><p>Joinery, upholstery, electrical, plumbing, HVAC and electronics. Engines hung, rigged and proved dockside before the boat leaves.</p></div>
        <div class="beat rv"><h3>Service and refit</h3><p>Our own haul-out, hardstand and workshop &mdash; for boats we built and boats we did not.</p></div>
      </div>
    </div>
  </div>
</section>

${band('Qatari owned. Qatari built.',
  'Five hundred hulls answer for themselves better than any page can. Come and stand next to one.',
  `<a class="btn btn--brass" href="contact.html"><span>Arrange a visit</span> <i class="arw"></i></a><a class="btn btn--ghost" href="fleet.html"><span>See the fleet</span> <i class="arw"></i></a>`)}
</main>
${footer()}` + tail();

/* ---- GALLERY ---- */
const cats = ['All', ...Array.from(new Set(D.GAL.map(g => g[2])))];
pages['gallery.html'] = head('Gallery', 'Halul hulls on home water — fleet, detail, on the water and the yard itself.', 'gallery') + `
<main class="page">
${phero({
  crumb: '<span>Gallery</span>',
  eyebrow: 'On home water',
  h1: 'Hulls, where they belong.',
  lede: 'Photographed in Doha, Lusail, the Pearl and at the yard. Click any frame to open it.',
  meta: [['Images', String(D.GAL.length)], ['Shot in', 'Qatar']]
})}

<section class="sec">
  <div class="wrap">
    <div class="filters rv" id="gfil">${cats.map((c, i) =>
      `<button class="chip${i === 0 ? ' on' : ''}" type="button" data-f="${e(c)}">${e(c)}</button>`).join('')}</div>
    <div class="fgrid" id="ggrid" style="margin-top:34px;grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
      ${D.GAL.map(([src, cap, cat]) => `
      <button class="fc rv" type="button" data-cat="${e(cat)}" data-lb="${A}${src}" data-cap="${e(cap)}" style="text-align:left;cursor:zoom-in">
        <span class="fc__img" style="aspect-ratio:4/3"><img src="${A}${src}" alt="${e(cap)}" loading="lazy"><span class="fc__len">${e(cat)}</span></span>
        <span class="fc__b" style="padding:16px 18px 18px"><span class="fc__d" style="margin:0">${e(cap)}</span></span>
      </button>`).join('')}
    </div>
    <p class="fine" id="gcount" style="margin-top:22px"></p>
  </div>
</section>

${band('Prefer to see one in person?',
  'The yard is in the New Industrial Area and the shed is open. A sea trial can be arranged with a little notice.',
  `<a class="btn btn--brass" href="contact.html"><span>Arrange a visit</span> <i class="arw"></i></a>`)}
</main>
${footer()}` + tail(`<script>
(function(){
  var g=document.getElementById('ggrid'),f=document.getElementById('gfil'),c=document.getElementById('gcount');
  var all=Array.prototype.slice.call(g.children);
  function apply(v){
    var n=0;
    all.forEach(function(el){
      var hit = v==='All' || el.getAttribute('data-cat')===v;
      el.style.display = hit ? '' : 'none'; if(hit) n++;
    });
    c.textContent = n + (n===1?' image':' images') + (v==='All'?'':' in '+v) + '.';
  }
  f.addEventListener('click',function(ev){
    var b=ev.target.closest('.chip'); if(!b) return;
    Array.prototype.slice.call(f.children).forEach(function(x){x.classList.toggle('on',x===b);});
    apply(b.getAttribute('data-f'));
  });
  apply('All');
})();
</script>`);

/* ---- CONTACT ---- */
pages['contact.html'] = head('Contact', 'Talk to Halul Boats in Doha — enquiries, service bookings, yard visits and sea trials. Company profile and brochure available.', 'contact') + `
<main class="page">
${phero({
  crumb: '<span>Contact</span>',
  eyebrow: 'Talk to the yard',
  h1: 'Come and stand<br>next to one.',
  lede: 'A photograph has never sold a hull. Walk the shed, see one halfway through lamination, or take one out on the water. All three can be arranged.',
  meta: [['Reply within', 'One working day'], ['Yard visits', 'By arrangement']]
})}

<section class="sec">
  <div class="wrap">
    <div class="ct">
      <div>
        <ul class="ctl">
          <li><small>Telephone</small><a href="tel:+97470705351">+974 7070 5351</a></li>
          <li><small>Email</small><a href="mailto:halulboats@gmail.com">halulboats@gmail.com</a></li>
          <li><small>The yard</small><span>New Industrial Area<br>Doha, State of Qatar</span></li>
          <li><small>Hours</small><span>Saturday &ndash; Thursday, 8am &ndash; 6pm<br>Friday by arrangement</span></li>
        </ul>
      </div>
      <form class="frm" id="frm" novalidate>
        <div class="frm__row">
          <label>Name<input id="fN" type="text" autocomplete="name" required></label>
          <label>Email<input id="fE" type="email" autocomplete="email" required></label>
        </div>
        <div class="frm__row">
          <label>Telephone<input id="fT" type="tel" autocomplete="tel"></label>
          <label>Interest<select id="fI">
            <option>A new build</option><option>A specific hull</option><option>Service or repair</option>
            <option>A bespoke commission</option><option>A yard visit or sea trial</option><option>Something else</option>
          </select></label>
        </div>
        <label>Message<textarea id="fM" rows="5" placeholder="Tell us how you intend to use her."></textarea></label>
        <button class="btn btn--brass" type="submit"><span>Send to the yard</span> <i class="arw"></i></button>
        <p class="fine" id="fMsg"></p>
      </form>
    </div>
  </div>
</section>

<section class="sec sec--alt" id="downloads">
  <div class="wrap">
    ${eyebrow('Downloads')}
    <h2 class="h2 rv">Take the yard with you.</h2>
    <p class="lede rv">The company profile and the full brochure, as PDFs. A name and a working email are required &mdash; we use them to follow up, and nothing else.</p>
    <div class="dls rv" style="margin-top:40px">
      <div class="dl">
        ${ic('doc')}
        <div><b>Company profile</b><small>15 pages &middot; PDF &middot; 335 KB</small>
        <button class="btn btn--ghost btn--sm" type="button" data-file="${A}files/Halul-Boats-Company-Profile-2027.pdf" data-name="Company Profile (15 pages)"><span>Download</span> <i class="arw"></i></button></div>
      </div>
      <div class="dl">
        ${ic('doc')}
        <div><b>Full brochure</b><small>23 pages &middot; PDF &middot; 4.3 MB</small>
        <button class="btn btn--ghost btn--sm" type="button" data-file="${A}files/Halul-Boats-Brochure-2026.pdf" data-name="Full brochure (23 pages)"><span>Download</span> <i class="arw"></i></button></div>
      </div>
    </div>
  </div>
</section>
</main>

<div class="lb" id="gate" aria-hidden="true">
  <button class="lbx" id="gateX" type="button" aria-label="Close">&#10005;</button>
  <form class="frm" id="gateForm" novalidate style="max-width:440px;width:100%;background:var(--surface);padding:34px;border-radius:5px;border:1px solid var(--line)">
    <p class="eyebrow" style="margin-bottom:14px"><i class="eyebrow__rule"></i>Download</p>
    <h3 style="font-family:var(--font-d);font-weight:800;font-size:1.5rem;letter-spacing:-.025em;color:var(--foam);margin:0 0 6px" id="gateWhat">Company profile</h3>
    <p class="fine" style="margin:0 0 22px">Tell us who you are and the file will start downloading.</p>
    <label>Name<input id="gN" type="text" autocomplete="name" required></label>
    <label>Email<input id="gE" type="email" autocomplete="email" required></label>
    <button class="btn btn--brass" type="submit" style="width:100%;justify-content:center"><span>Download</span> <i class="arw"></i></button>
    <p class="fine" id="gMsg"></p>
  </form>
</div>
${footer()}` + tail();


/* ---- DOWNLOADS ---- */
pages['downloads.html'] = head('Downloads', 'The Halul Boats company profile and the Halul Book, as PDFs.', 'downloads') + `
<main class="page">
${phero({
  crumb: '<span>Downloads</span>',
  eyebrow: 'Downloads',
  h1: 'Take the yard<br>with you.',
  lede: 'Two documents: the company profile for the short version, and the Halul Book for the long one. A name and a working email are required &mdash; we use them to follow up, and nothing else.',
  meta: [['Format', 'PDF &middot; A4'], ['Languages', 'English'], ['Updated', '2026']]
})}

<section class="sec">
  <div class="wrap">
    <div class="dlb">
      <article class="dlc">
        <span class="dlc__badge mono">15 pages</span>
        <figure class="dlc__cv"><img src="${A}img/m44.jpg" alt="Halul Boats company profile"><span class="dlc__sp">Company<br>Profile</span></figure>
        <div class="dlc__b">
          <h3>Company Profile</h3>
          <p>Who the yard is, what it has delivered and how it is set up &mdash; twenty-two years, five hundred hulls, sixty government builds. The document to send to a procurement desk or a tender panel.</p>
          <ul class="dlc__l">
            <li>Capability, capacity and delivery record</li>
            <li>The six disciplines and the range</li>
            <li>Engineering standards and the Gulf specification</li>
            <li>Service, warranty and after-delivery care</li>
          </ul>
          <button class="btn btn--brass" type="button" data-file="${A}files/Halul-Boats-Company-Profile-2027.pdf" data-name="Company Profile (12 pages)"><span>Download the profile</span> <i class="arw"></i></button>
          <p class="fine">PDF &middot; A4 &middot; 2.1 MB</p>
        </div>
      </article>

      <article class="dlc">
        <span class="dlc__badge mono">23 pages</span>
        <figure class="dlc__cv"><img src="${A}img/m52.jpg" alt="The Halul Book"><span class="dlc__sp">The Halul<br>Book</span></figure>
        <div class="dlc__b">
          <h3>The Halul Book</h3>
          <p>The long version. Every hull in the range, the laminate schedule ply by ply, what the Arabian Gulf does to a boat and what we do about it, the build process and the care programmes.</p>
          <ul class="dlc__l">
            <li>All six hulls with specifications and highlights</li>
            <li>The laminate stack, outside in</li>
            <li>Eight Gulf conditions and the response to each</li>
            <li>Build journey, warranty and ongoing care</li>
          </ul>
          <button class="btn btn--brass" type="button" data-file="${A}files/Halul-Boats-Brochure-2026.pdf" data-name="The Halul Book (23 pages)"><span>Download the book</span> <i class="arw"></i></button>
          <p class="fine">PDF &middot; A4 &middot; 4.3 MB</p>
        </div>
      </article>
    </div>
  </div>
</section>

${band('Would you rather see the real thing?',
  'Neither document does what twenty minutes in the shed does. The yard is in the New Industrial Area and visitors are welcome.',
  `<a class="btn btn--brass" href="contact.html"><span>Arrange a yard visit</span> <i class="arw"></i></a><a class="btn btn--ghost" href="fleet.html"><span>See the fleet</span> <i class="arw"></i></a>`)}
</main>

<div class="lb" id="gate" aria-hidden="true">
  <button class="lbx" id="gateX" type="button" aria-label="Close">&#10005;</button>
  <form class="frm" id="gateForm" novalidate style="max-width:440px;width:100%;background:var(--surface);padding:34px;border-radius:5px;border:1px solid var(--line)">
    <p class="eyebrow" style="margin-bottom:14px"><i class="eyebrow__rule"></i>Download</p>
    <h3 style="font-family:var(--font-d);font-weight:800;font-size:1.5rem;letter-spacing:-.025em;color:var(--foam);margin:0 0 6px" id="gateWhat">Company Profile</h3>
    <p class="fine" style="margin:0 0 22px">Tell us who you are and the file will start downloading.</p>
    <label>Name<input id="gN" type="text" autocomplete="name" required></label>
    <label>Email<input id="gE" type="email" autocomplete="email" required></label>
    <button class="btn btn--brass" type="submit" style="width:100%;justify-content:center"><span>Download</span> <i class="arw"></i></button>
    <p class="fine" id="gMsg"></p>
  </form>
</div>
${footer()}` + tail();

/* ---------------------------------------------------------------- write */
fs.mkdirSync(OUT, { recursive: true });
let n = 0;
for (const [name, html] of Object.entries(pages)) {
  fs.writeFileSync(path.join(OUT, name), html);
  n++;
}
console.log(`${n} pages → ${OUT}  skin ${SKIN.toUpperCase()}  (assets "${A || './'}")`);
console.log(Object.keys(pages).join('  '));
