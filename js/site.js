/* ===========================================================
   Halul Boats — site behaviour
   =========================================================== */
(function () {
'use strict';

var D = document, root = D.documentElement;
var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
var $ = function (s, c) { return (c || D).querySelector(s); };
var $$ = function (s, c) { return Array.prototype.slice.call((c || D).querySelectorAll(s)); };
var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };

root.className += ' js';

/* ---------- icons ---------- */
var I = {
  fish: '<path d="M16.4 12c0 3-3.1 5.4-6.9 5.4S2.6 15 2.6 12s3.1-5.4 6.9-5.4 6.9 2.4 6.9 5.4z"/><path d="m16.4 12 5-3.9v7.8l-5-3.9z"/><path d="M6.4 10.9h.01"/>',
  shed: '<path d="m3.8 10.6 8.2-6 8.2 6"/><path d="M6.3 10.6V17h11.4v-6.4"/><path d="M10.2 17v-3.4h3.6V17"/><path d="M2.2 20.1c1.6 0 1.6 1.1 3.3 1.1s1.6-1.1 3.3-1.1 1.6 1.1 3.2 1.1 1.6-1.1 3.3-1.1 1.6 1.1 3.3 1.1"/>',
  crew: '<path d="M15.6 19.4v-1.5a3.4 3.4 0 0 0-3.4-3.4H7.1a3.4 3.4 0 0 0-3.4 3.4v1.5"/><circle cx="9.6" cy="7.8" r="3.1"/><path d="M20.3 19.4v-1.5a3.4 3.4 0 0 0-2.5-3.3"/><path d="M15.2 5a3.1 3.1 0 0 1 0 5.7"/>',
  droplet: '<path d="M12 3s6 6.4 6 10.4A6 6 0 0 1 6 13.4C6 9.4 12 3 12 3z"/>',
  thermo: '<path d="M14 14.6V5a2 2 0 1 0-4 0v9.6a4 4 0 1 0 4 0z"/><path d="M12 9v6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"/>',
  waves: '<path d="M2 8.5c2.6-3 5.2 3 7.8 0s5.2 3 7.8 0 2.6 0 4.4 0"/><path d="M2 13c2.6-3 5.2 3 7.8 0s5.2 3 7.8 0 2.6 0 4.4 0"/><path d="M2 17.5c2.6-3 5.2 3 7.8 0s5.2 3 7.8 0 2.6 0 4.4 0"/>',
  depth: '<path d="M3 4v16h18"/><path d="M6.5 15.5l4-4.2 3 3 5.5-6.4"/>',
  wind: '<path d="M3 8h10.5a3 3 0 1 0-3-3"/><path d="M3 12.5h14a3 3 0 1 1-3 3"/><path d="M3 17h7.5"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.4v3M12 18.6v3M2.4 12h3M18.6 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1"/>',
  bolt: '<path d="M13.5 2L4 14h6.5l-1 8L20 10h-7z"/>',
  wrench: '<path d="M15.5 3a5.5 5.5 0 0 0-5 7.7L3 18.2 5.8 21l7.5-7.5A5.5 5.5 0 1 0 15.5 3z"/>',
  layers: '<path d="M12 3l9 4.6-9 4.6-9-4.6z"/><path d="M3 12.2l9 4.6 9-4.6"/><path d="M3 16.6l9 4.6 9-4.6"/>',
  prop: '<circle cx="12" cy="12" r="2"/><path d="M11.4 10.2c-1.3-3.8-.3-7.2 1.6-6.8 1.9.4 2 3.6.6 6.6"/><path d="M13.8 11.4c3.8-1.3 7.2-.3 6.8 1.6-.4 1.9-3.6 2-6.6.6"/><path d="M12.6 13.8c1.3 3.8.3 7.2-1.6 6.8-1.9-.4-2-3.6-.6-6.6"/><path d="M10.2 12.6c-3.8 1.3-7.2.3-6.8-1.6.4-1.9 3.6-2 6.6-.6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.3l3.2 2"/>',
  snow: '<path d="M12 2v20M3.4 7l17.2 10M20.6 7L3.4 17"/>',
  boat: '<path d="M3 16h18l-2.5 5h-13z"/><path d="M6 16V9h9l3 7"/><path d="M8.5 9V6h4v3"/>',
  anchor: '<circle cx="12" cy="5" r="2.4"/><path d="M12 7.6V21"/><path d="M7 11h10"/><path d="M4 14.5A8 8 0 0 0 20 14.5"/>',
  hand: '<path d="M8 12V5.6a1.6 1.6 0 1 1 3.2 0V11M11.2 11V4.4a1.6 1.6 0 1 1 3.2 0V11M14.4 11V6.2a1.6 1.6 0 1 1 3.2 0V14c0 4-2.6 7-6.4 7s-6.4-2.6-6.4-6V11a1.6 1.6 0 1 1 3.2 0"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  ruler: '<path d="M3 15.2L15.2 3 21 8.8 8.8 21z"/><path d="M7 11.2l2 2M10 8.2l2 2M13 5.2l2 2"/>'
};
var svg = function (k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + I[k] + '</svg>'; };

/* ---------- data ---------- */
var MODELS = [
  { id: '33', name: 'Halul 33', cat: 'offshore', img: 'img/m33.jpg', len: '33 ft',
    kicker: 'The shallow-draft specialist',
    blurb: 'The most-built hull in the range, and the shallowest working draft in it.',
    desc: 'Twelve aboard on 2.3 ft of draft. That one number is why the 33 is the boat of choice for the banks north toward Al Khor and the flats off Al Wakrah — water a deep-draft import simply cannot reach. Wide beam keeps her settled when everybody moves to one side to look at something, which is what actually happens on a Friday.',
    specs: [['LOA', '33 ft'], ['Beam', '11.0 ft'], ['Draft', '2.3 ft'], ['Fuel', '1,000 L'], ['Capacity', 'Up to 12'], ['Power', 'Twin outboard']],
    tags: ['Twin outboard', 'Up to 12 persons', 'Shallow draft'],
    hl: ['Shallowest working draft in the range, at 2.3 ft',
         'Solid hand-laid laminate below the waterline',
         'Reversed spray chines keep the cockpit dry at speed',
         'Six 316L stainless cleats as standard'] },

  { id: '36', name: 'Halul 36', cat: 'offshore', img: 'img/m36.jpg', len: '36 ft',
    kicker: 'The all-rounder',
    blurb: 'Twin Mercury 400s, hardtop helm and a six-cleat mooring package.',
    desc: 'Half a metre more freeboard than the 33 and a proper hardtop over the helm, which matters more in July than any spec sheet suggests. Equally at home on a day run to the islands or a long weekend offshore, and the easiest boat in the range to berth and run.',
    specs: [['LOA', '36 ft'], ['Beam', '11.5 ft'], ['Draft', '3.0 ft'], ['Power', 'Twin 400 hp'], ['Helm', 'Hardtop'], ['Mooring', 'Six cleats']],
    tags: ['Twin Mercury 400', 'Six-cleat package', 'Hardtop helm'],
    hl: ['Twin Mercury 400 hp outboards, joystick docking available',
         'Hardtop helm with shade over the full console',
         'Six-cleat mooring package sized for Doha marinas',
         'Rod storage and live-well options without losing deck space'] },

  { id: '38', name: 'Halul 38', cat: 'offshore', img: 'img/m38.jpg', len: '38 ft',
    kicker: 'Range and a soft ride',
    blurb: 'Teak sole, open cockpit, twin outboards. Dawn offshore, family at the weekend.',
    desc: 'A slightly finer, faster hull than the 40 with 1,100 litres aboard — built for owners whose priority is range and a soft ride rather than maximum deck area. The teak sole is laid properly, though for a boat used year-round we will usually recommend synthetic and tell you why.',
    specs: [['LOA', '38 ft'], ['Beam', '11.5 ft'], ['Draft', '3.0 ft'], ['Fuel', '1,100 L'], ['Sole', 'Teak'], ['Power', 'Twin outboard']],
    tags: ['Twin outboard', 'Teak sole', 'Extended range'],
    hl: ['1,100 litres standard tankage, more available',
         'Finer entry forward for a softer ride in a short chop',
         'Open cockpit laid out for fishing and for entertaining',
         'Teak or synthetic decking, specified per hull'] },

  { id: '40', name: 'Halul 40', cat: 'offshore', img: 'img/m40.jpg', len: '40 ft',
    kicker: 'The long-range all-rounder',
    blurb: 'Twelve hundred litres of fuel and a cockpit laid out for evenings as much as mornings.',
    desc: 'The largest of the series hulls and the natural choice for one boat that does everything: offshore fishing at dawn, family at the weekend, entertaining at anchor. Underwater lighting and a full entertainment fit are specified more often on the 40 than on anything else we build — because this is the boat people keep out after dark.',
    specs: [['LOA', '40 ft'], ['Beam', '11.5 ft'], ['Draft', '3.0 ft'], ['Fuel', '1,200 L'], ['Lighting', 'Underwater'], ['Power', 'Twin / triple']],
    tags: ['Twin outboard', 'Underwater lighting', 'Offshore capable'],
    hl: ['1,200 litres standard — the longest range in the series',
         'Underwater lighting and full entertainment fit available',
         'Deep-V forward sections for offshore passage-making',
         'Marine air conditioning sized for Gulf ambient temperatures'] },

  { id: '44', name: 'Halul 44', cat: 'flag', img: 'img/m44.jpg', len: '44 ft',
    kicker: 'The range topper',
    blurb: 'Quad outboard power, full-width forward lounge, teak coverboards, hardtop helm.',
    desc: 'For an owner who runs offshore in company and does not want to think about reserve. Four engines on the transom, a glass bridge at the helm and a full-width lounge forward that turns the bow into the best seat on the boat. The clearest statement of what the yard can now do.',
    specs: [['LOA', '44 ft'], ['Power', 'Quad outboard'], ['Helm', 'Glass bridge'], ['Deck', 'Teak'], ['Lounge', 'Full width'], ['Draft', 'Specified']],
    tags: ['Quad outboard', 'Full-width lounge', 'Glass bridge'],
    hl: ['Quad outboard installation, rigged and commissioned in-house',
         'Glass-bridge helm — radar, AIS, autopilot, sonar, thermal',
         'Full-width forward lounge with teak coverboards',
         'Gyro stabilisation available for a still boat at anchor'] },

  { id: '52', name: 'Halul 52', cat: 'flag', img: 'img/m52.jpg', len: '52 ft',
    kicker: 'The flagship',
    blurb: 'Walkaround deck, enclosed helm, beach-club transom, interior specified against the brief.',
    desc: 'Above 40 ft we do not sell a model — we accept a commission. The 52 is a design exercise that begins with how the owner intends to live aboard her: cabins, heads, galley, climate, generator power, tender stowage and finish specified from first principles, with hull form, deadrise, tankage and structure set to that brief rather than inherited from a mould.',
    specs: [['LOA', '52 ft'], ['Tier', 'Bespoke'], ['Helm', 'Enclosed'], ['Transom', 'Beach club'], ['Deck', 'Walkaround'], ['Quoted', 'On brief']],
    tags: ['Bespoke commission', 'Enclosed helm', 'Quoted on brief'],
    hl: ['Air-conditioned enclosed helm for year-round use',
         'Beach-club transom with a full-beam bathing platform',
         'Cabins, heads and galley laid out to the owner\u2019s brief',
         'Generator power, watermaker and stabilisation as specified'] }
];

var LAMINATE = [
  ['NPG isophthalic gelcoat', '600\u2013750 microns, twin-stage spray, controlled film build', '#F2F6F7',
   'gel',  '0.60\u20130.75 mm', 4],
  ['Vinylester skin coat', 'Two plies \u2014 the osmosis barrier at the waterline', '#D4DFE4',
   'skin', '1.2 mm \u00b7 2 plies', 7],
  ['Chopped strand mat interface', 'Print-through suppression, resin-rich transition', '#A9BEC8',
   'csm',  '0.9 mm \u00b7 450 gsm', 5],
  ['Biaxial & triaxial E-glass', '\u00b145\u00b0 / 0-90\u00b0 stitched fabrics, hand-laid and consolidated', '#7E9AA8',
   'biax', '4.2 mm \u00b7 4 plies', 21],
  ['Closed-cell PVC foam core', 'Topsides, deck and sole \u2014 stiffness without weight; solid below the waterline', '#B11A49',
   'foam', '20 mm \u00b7 80 kg/m\u00b3', 100],
  ['Structural laminate over core', 'Skin re-laminated and tabbed to stringers and bulkheads', '#5E7E8E',
   'weave','3.6 mm \u00b7 3 plies', 18],
  ['Isophthalic polyester matrix', 'Catalyst ratio set to ambient; post-cured before fit-out', '#45606E',
   'resin','Catalyst 1.5\u20132.0%', 9]
];

var GULF = [
  ['droplet', 'Salinity', '\u2248 40 ppt', 'Roughly 15% saltier than open ocean. Every fastening and fitting is AISI 316L or better, dissimilar metals are isolated, and anodes are sized to a twelve-month cycle.'],
  ['thermo', 'Sea temperature', 'up to 35 \u00b0C', 'Raw-water cooling loses margin in summer. Heat exchangers, gensets and condensers are specified one bracket up so the boat holds output in August, not just in February.'],
  ['sun', 'Air temperature', '45 \u00b0C +', 'Gelcoat, adhesives and upholstery are selected for UV and thermal cycling. Dark hulls are advised against, or compensated for in the laminate schedule.'],
  ['waves', 'Sea state', 'short, steep chop', 'Shamal waves are close-period, not long swell. Wide beam, deadrise forward and reversed chines turn slam into lift instead of spine load.'],
  ['depth', 'Bathymetry', 'shoals & coral', 'Qatari cruising grounds are shallow. A 2.3\u20133.0 ft draft opens the Al Khor and Al Wakrah banks that deeper imported hulls cannot reach.'],
  ['wind', 'Airborne dust', 'frequent', 'Engine intakes, filtration and electronics enclosures are specified for particulate ingress, with service intervals set accordingly.'],
  ['ruler', 'Tidal range', '\u2248 1.5\u20132.0 m', 'Small by ocean standards, but enough that boarding height, fender placement and haul-out windows are planned around it rather than assumed.'],
  ['shield', 'Marine growth', 'year-round', 'Warm water never stops fouling. Antifouling is specified for a twelve-month Gulf cycle rather than a temperate season, and running gear is coated separately.']
];

var STAGES = [
  ['Brief', 'Owner interview, use profile, berth constraints and budget envelope.'],
  ['Design', 'General arrangement, sections, weight study, styling and interior concept.'],
  ['Freeze', 'Signed specification, scantlings and systems schedule. Changes go through a variation order.'],
  ['Tooling', 'Plug and mould preparation, or conditioning of an existing tool.'],
  ['Lamination', 'Hull, deck and structural grid. Bonding, tabbing and fairing.'],
  ['Systems', 'Propulsion, electrical, plumbing, HVAC and electronics installed and tested.'],
  ['Fit-out', 'Joinery, upholstery, hardware, paint and final finish.'],
  ['Sea trial', 'Yard trial, owner trial, snag close-out, handover and registration support.']
];

var SERVICES = [
  ['clock', 'Scheduled service', 'Annual haul-out, antifouling, anodes, engine service, systems check and a written report.'],
  ['bolt', 'Rapid repair', 'Same-day assessment on urgent faults; next-day start where parts allow. Tell us the boat, the symptom and the berth.'],
  ['layers', 'Hull & gelcoat', 'Impact and structural repair, osmosis treatment, gelcoat restoration, fairing and full repaint.'],
  ['prop', 'Engines & repower', 'Diagnostics, servicing, outboard and inboard work, and full repower with rigging, controls and re-trial.'],
  ['gear', 'Systems', 'Electrical, air conditioning, plumbing, steering and electronics \u2014 the faults that actually ruin a day.'],
  ['snow', 'Seasonal care', 'Pre-season commissioning, summer lay-up, storage, wash and protection programmes.'],
  ['anchor', 'Haul-out & berthing', 'Lift, pressure wash and hardstand at our own yard, cradle storage over summer, and launch and berth coordination.'],
  ['shield', 'Survey & valuation', 'Pre-purchase and insurance condition surveys on any builder\u2019s hull, with laminate readings and a written report you can act on.']
];

var CARE = [
  ['Essential', 'Owners who use the boat seasonally and manage it themselves',
   ['Annual haul-out and inspection', 'Antifouling and anode replacement', 'Engine service coordination', 'Systems check and written report'],
   false, 'clock', 'Once a year'],
  ['Signature', 'Year-round use, ready without arranging it',
   ['Everything in Essential', 'Quarterly attendance and detailing', 'Pre-season commissioning', 'Priority workshop slot, fixed labour rate'],
   true, 'star', 'Every quarter'],
  ['Concierge', 'Larger craft, managed rather than maintained',
   ['Everything in Signature', 'Berthing liaison and crew coordination', 'Trip preparation and provisioning', '48-hour response, annual condition report'],
   false, 'hand', 'On call']
];

var WARRANTY = [
  ['Hull structure', '5 years', 'Structural integrity of hull, deck and primary structural bonds against defects in materials and workmanship. Transferable once within the period.'],
  ['Gelcoat and finish', '2 years', 'Against defects in application. Excludes fair wear, UV fade beyond normal, impact and chemical damage.'],
  ['Yard-built components', '2 years', 'Joinery, fabricated stainless and aluminium, tanks, seating and yard-manufactured fittings.'],
  ['Systems installation', '12 months', 'Workmanship of electrical, plumbing, fuel, steering and propulsion installation.'],
  ['Proprietary equipment', 'Per OEM', 'Engines, generators, electronics and air conditioning carry the manufacturer\u2019s warranty, passed through in full.']
];

var DISC = [
  ['Leisure', 'Centre consoles, walkarounds, cuddy and flybridge cruisers for private owners.', 'boat'],
  ['Sportfishing', 'Live-wells, rod storage, tower options and offshore-rated tankage.', 'fish'],
  ['Patrol & defence', 'Coast guard, police and border craft to government specification.', 'shield'],
  ['Houseboats', 'Extended-stay platforms for island and coastal cruising.', 'shed'],
  ['Commercial', 'Crew transfer, dive support, charter and hospitality tenders.', 'crew'],
  ['Refit & service', 'Repower, restyle, structural repair and full lifecycle care.', 'wrench']
];

var TIMELINE = [
  ['2004', 'Yard established in Doha\u2019s New Industrial Area. First GRP hulls delivered to Qatari owners.'],
  ['2008\u20132012', 'Range extended through the 29 to 40 ft leisure and sportfishing segment.'],
  ['2012\u20132018', 'First custom government commissions \u2014 coast guard, patrol and agency craft.'],
  ['2018\u20132022', 'Engineering and management capability deepened for international specification standards.'],
  ['2023\u20132025', 'Bespoke programme formalised. Qatari-built craft at the inaugural Qatar Boat Show.'],
  ['2026', '500+ hulls delivered. The 44 and 52 join the range; commissions open to 60 ft.']
];

var GALLERY = [
  ['img/g1.jpg', 'Halul 44 alongside at Old Doha Port'],
  ['img/g2.jpg', 'Glass-bridge helm with twin displays'],
  ['img/g3.jpg', 'Halul 40 at the Pearl after dark'],
  ['img/g4.jpg', 'Teak sole and open cockpit on the 38'],
  ['img/g5.jpg', 'Halul 36 running off Lusail'],
  ['img/g6.jpg', 'Underwater lighting at the marina'],
  ['img/g7.jpg', 'Halul 33 from above, twin outboards'],
  ['img/g8.jpg', 'Alongside at the marina, early evening'],
  ['img/g9.jpg', 'The 52 on show under Halul colours'],
  ['img/g10.jpg', 'Enclosed pilothouse running offshore']
];

/* ---------- render: fleet ---------- */
(function () {
  var g = $('#fleetGrid'); if (!g) return;
  var h = MODELS.map(function (m) {
    return '<button class="mcard" data-cat="' + m.cat + '" data-m="' + m.id + '">' +
      '<span class="mcard__img"><img src="' + m.img + '" alt="' + esc(m.name) + '" loading="lazy">' +
        '<span class="mcard__len mono">' + esc(m.len) + '</span>' +
        '<h3 class="mcard__nm">' + esc(m.name) + '</h3></span>' +
      '<span class="mcard__b">' +
        '<p>' + esc(m.blurb) + '</p>' +
        '<dl class="mspecs">' + m.specs.slice(0, 4).map(function (s) {
          return '<div><dt>' + esc(s[0]) + '</dt><dd>' + esc(s[1]) + '</dd></div>'; }).join('') + '</dl>' +
        '<span class="mcard__go">View the ' + esc(m.name.replace('Halul ', '')) + ' <i class="arr"></i></span>' +
      '</span></button>';
  }).join('');
  h += '<button class="mcard" data-cat="flag" data-goto="#configure">' +
    '<span class="mcard__img"><img src="img/w-52.jpg" alt="A bespoke Halul commission" loading="lazy">' +
    '<span class="mcard__len mono">45 \u2013 60 ft</span>' +
    '<h3 class="mcard__nm">Bespoke</h3></span>' +
    '<span class="mcard__b"><p>Above 40 ft we do not sell a model. We accept a commission, and quote it against a written brief.</p>' +
    '<dl class="mspecs"><div><dt>Tier</dt><dd>Full custom</dd></div><div><dt>Lead time</dt><dd>32\u201348 wks</dd></div>' +
    '<div><dt>Hull form</dt><dd>To brief</dd></div></dl>' +
    '<span class="mcard__go">Start a specification <i class="arr"></i></span></span></button>';
  g.innerHTML = h;
})();

/* ---------- render: laminate ---------- */
(function () {
  var l = $('#lamList'); if (!l) return;
  l.innerHTML = LAMINATE.map(function (r, i) {
    return '<li tabindex="0" style="--lc:' + r[2] + ';--bar:' + r[5] + '%;transition-delay:' + i * 0.05 + 's">' +
      '<span class="lam__sw"><svg viewBox="0 0 48 48" aria-hidden="true">' +
        '<rect width="48" height="48" fill="' + r[2] + '"/>' +
        '<rect width="48" height="48" fill="url(#lp-' + r[3] + ')"/>' +
      '</svg></span>' +
      '<span class="lam__n mono">0' + (i + 1) + '</span>' +
      '<span class="lam__body">' +
        '<span class="lam__t">' + esc(r[0]) + '</span>' +
        '<span class="lam__s">' + esc(r[1]) + '</span>' +
        '<span class="lam__gauge"><i></i><b class="mono">' + esc(r[4]) + '</b></span>' +
      '</span></li>';
  }).join('');
  if (RM) { $$('li', l).forEach(function (e) { e.classList.add('in'); }); }
  else {
    var lo = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); lo.unobserve(e.target); } });
    }, { threshold: .3 });
    $$('li', l).forEach(function (e) { lo.observe(e); });
    setTimeout(function () { $$('li', l).forEach(function (e) { e.classList.add('in'); }); }, 7000);
  }
})();

/* ---------- render: gulf ---------- */
(function () {
  var g = $('#gulfGrid'); if (!g) return;
  g.innerHTML = GULF.map(function (r) {
    return '<article class="gcard rv">' + svg(r[0]) + '<h4>' + esc(r[1]) + '</h4><b>' + esc(r[2]) + '</b><p>' + esc(r[3]) + '</p></article>';
  }).join('');
})();

/* ---------- render: journey rail ---------- */
(function () {
  var r = $('#rail'); if (!r) return;
  r.innerHTML = STAGES.map(function (s, i) {
    return '<article class="scard"><div class="scard__n">0' + (i + 1) + '</div><h4>' + esc(s[0]) + '</h4><p>' + esc(s[1]) + '</p></article>';
  }).join('');
})();

/* ---------- render: service / care / warranty / disciplines / timeline ---------- */
(function () {
  var s = $('#svcGrid');
  if (s) s.innerHTML = SERVICES.map(function (r) {
    return '<article class="scard2 rv">' + svg(r[0]) + '<h4>' + esc(r[1]) + '</h4><p>' + esc(r[2]) + '</p></article>';
  }).join('');

  var c = $('#careGrid');
  if (c) c.innerHTML = CARE.map(function (r) {
    var lvl = CARE.indexOf(r) + 1, bars = '';
    for (var b = 1; b <= 3; b++) bars += '<i' + (b <= lvl ? ' class="on"' : '') + '></i>';
    return '<article class="ccard rv' + (r[3] ? ' ccard--hi' : '') + '" style="transition-delay:' + (lvl - 1) * 0.09 + 's">' +
      (r[3] ? '<span class="ccard__badge mono">Most chosen</span>' : '') +
      '<div class="ccard__top">' +
        '<span class="ccard__ic">' + svg(r[4]) + '</span>' +
        '<span class="ccard__lvl" role="img" aria-label="Level ' + lvl + ' of 3">' + bars + '</span>' +
      '</div>' +
      '<h4>' + esc(r[0]) + '</h4>' +
      '<p class="ccard__cad mono">' + esc(r[5]) + '</p>' +
      '<p class="ccard__w">' + esc(r[1]) + '</p>' +
      '<ul>' + r[2].map(function (x, i) {
        return '<li' + (i === 0 && /^Everything in/.test(x) ? ' class="inc"' : '') + '>' + esc(x) + '</li>';
      }).join('') + '</ul>' +
      '<button class="lnk ccard__cta" type="button" data-enquire="I\u2019d like to discuss the ' + esc(r[0]) +
      ' care plan.">Ask about ' + esc(r[0]) + ' <i class="arr"></i></button></article>';
  }).join('');

  var w = $('#warrTbl');
  if (w) w.innerHTML = WARRANTY.map(function (r) {
    return '<div class="wrow"><b>' + esc(r[0]) + '</b><span class="mono">' + esc(r[1]) + '</span><p>' + esc(r[2]) + '</p></div>';
  }).join('');

  var d = $('#discGrid');
  if (d) d.innerHTML = DISC.map(function (r) {
    var n = DISC.indexOf(r) + 1;
    return '<article class="dcard rv" style="transition-delay:' + ((n - 1) % 3) * 0.08 + 's">' +
      '<span class="dcard__n mono">' + (n < 10 ? '0' : '') + n + '</span>' +
      '<span class="dcard__ic">' + svg(r[2]) + '</span>' +
      '<h5>' + esc(r[0]) + '</h5><p>' + esc(r[1]) + '</p></article>';
  }).join('');

  var t = $('#tline');
  if (t) t.innerHTML = TIMELINE.map(function (r) {
    return '<li><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></li>';
  }).join('');

  var gl = $('#galGrid');
  if (gl) gl.innerHTML = GALLERY.map(function (r, i) {
    return '<button class="gitem" data-g="' + i + '" aria-label="' + esc(r[1]) + '"><img src="' + r[0] + '" alt="' + esc(r[1]) + '" loading="lazy"></button>';
  }).join('');
})();

/* ---------- loader ---------- */
(function () {
  var el = $('#loader'); if (!el) return;
  var fill = $('#loaderFill'), bar = $('#loaderBar'), pct = $('#loaderPct'), stg = $('#loaderStage');
  var p = 0, cur = -1, ended = false, t0 = Date.now(), MIN = RM ? 0 : 1800;
  /* the yard's own sequence, so the wait says something about the work */
  var STAGES = [
    [0, 'Laying up the hull'],
    [22, 'Consolidating the laminate'],
    [42, 'Bonding stringers and bulkheads'],
    [60, 'Fairing the topsides'],
    [76, 'Fitting out'],
    [90, 'Rigging and sea trial']
  ];
  function paint() {
    var v = Math.round(p);
    if (fill) fill.style.height = v + '%';
    if (bar) bar.style.width = v + '%';
    if (pct) pct.textContent = (v < 10 ? '0' : '') + v;
    var s = 0;
    for (var i = 0; i < STAGES.length; i++) if (p >= STAGES[i][0]) s = i;
    if (s !== cur && stg) {
      cur = s;
      stg.classList.add('sw');
      setTimeout(function () { stg.textContent = STAGES[s][1]; stg.classList.remove('sw'); }, 170);
    }
  }
  var tick = setInterval(function () {
    p = Math.min(96, p + (p < 70 ? 4.6 : 2.1) * Math.random() + 1.5);
    paint();
  }, 110);
  function done() {
    if (ended) return;
    var wait = MIN - (Date.now() - t0);
    if (wait > 0) { setTimeout(done, wait); return; }   /* let the hull get built */
    ended = true;
    clearInterval(tick); p = 100; paint();
    setTimeout(function () {
      el.classList.add('is-done'); arm();
      setTimeout(function () { el.style.display = 'none'; }, 1200);
    }, RM ? 120 : 520);
  }
  if (D.readyState === 'complete') setTimeout(done, RM ? 100 : 620);
  else addEventListener('load', function () { setTimeout(done, RM ? 100 : 520); });
  setTimeout(done, 4200);
  paint();
})();

/* ---------- reveals (armed only after load, so the first frame is complete) ---------- */
var armed = false;
function arm() {
  if (armed || RM) { $$('.rv').forEach(function (e) { e.classList.add('in'); }); return; }
  armed = true;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  $$('.rv').forEach(function (e) {
    if (e.getBoundingClientRect().top < innerHeight * 0.95) e.classList.add('in'); else io.observe(e);
  });
  setTimeout(function () { $$('.rv').forEach(function (e) { e.classList.add('in'); }); }, 6000);
}
if (RM) $$('.rv').forEach(function (e) { e.classList.add('in'); });

/* ---------- theme ---------- */
var THEME = (function () {
  var KEY = 'halul-theme', btn = $('#themer');
  var mq = matchMedia('(prefers-color-scheme: dark)');
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function keep(v) { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) {} }
  function active() {
    var a = root.getAttribute('data-theme');
    return a || (mq.matches ? 'dark' : 'light');
  }
  function paint() {
    var dark = active() === 'dark';
    if (btn) {
      btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('title', dark ? 'Light theme' : 'Dark theme');
    }
  }
  function apply(v, remember) {
    if (v) root.setAttribute('data-theme', v); else root.removeAttribute('data-theme');
    if (remember !== false) keep(v);
    paint();
  }
  var init = stored();
  if (init === 'light' || init === 'dark') apply(init, false);
  paint();
  if (btn) btn.addEventListener('click', function () { apply(active() === 'dark' ? 'light' : 'dark'); });
  try { mq.addEventListener('change', paint); } catch (e) {}
  return { get: active, set: apply };
})();

/* ---------- nav ---------- */
(function () {
  var nav = $('#nav'), burger = $('#burger'), mob = $('#mobnav'), bar = $('#scrollbar'), dock = $('#dock');
  var links = $$('.nav__links a'), secs = links.map(function (a) { return $(a.getAttribute('href')); });
  var foot = $('.foot');
  function onScroll() {
    var y = scrollY;
    nav.classList.toggle('is-stuck', y > 40);
    var h = D.body.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    if (dock) {
      // up once past the hero, down again over the footer so it never covers the sign-off
      var fTop = foot ? foot.getBoundingClientRect().top : 1e9;
      var up = y > innerHeight * 0.85 && fTop > innerHeight * 0.75;
      dock.classList.toggle('is-up', up);
      dock.setAttribute('aria-hidden', up ? 'false' : 'true');
    }
    var cur = -1;
    secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= 140) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-cur', i === cur); });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  burger.addEventListener('click', function () {
    var open = mob.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    mob.setAttribute('aria-hidden', open ? 'false' : 'true');
  });
  $$('a', mob).forEach(function (a) {
    a.addEventListener('click', function () {
      mob.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); mob.setAttribute('aria-hidden', 'true');
    });
  });
})();

/* ---------- counters ---------- */
(function () {
  var els = $$('.count'); if (!els.length) return;
  if (RM) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      var el = e.target, to = +el.dataset.to, sfx = el.dataset.suffix || '', t0 = performance.now(), dur = 1500;
      (function step(t) {
        var k = Math.min(1, (t - t0) / dur), e2 = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(to * e2) + sfx;
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: 0.5 });
  els.forEach(function (e) { io.observe(e); });
})();

/* ---------- parallax ---------- */
(function () {
  if (RM) return;
  var els = $$('[data-plx]'); if (!els.length) return;
  var imgs = els.map(function (e) { return { box: e, img: $('img', e), amt: +e.dataset.plx || 14 }; });
  imgs.forEach(function (o) { if (o.img) o.img.style.transform = 'scale(1.16)'; });
  function run() {
    imgs.forEach(function (o) {
      if (!o.img) return;
      var r = o.box.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      var p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      o.img.style.transform = 'scale(1.16) translate3d(0,' + (-p * o.amt).toFixed(2) + '%,0)';
    });
    requestAnimationFrame(run);
  }
  requestAnimationFrame(run);
})();

/* ---------- canvas water ---------- */
function waterCanvas(cv, opts) {
  if (!cv || RM) return;
  var ctx = cv.getContext('2d'), w = 0, h = 0, dpr = Math.min(2, devicePixelRatio || 1), t = 0, vis = true;
  opts = opts || {};
  /* Filled swells, not hairlines: each layer is a body of water with a lit
     crest on top, so it still reads over a bright frame of the hero video. */
  var layers = opts.layers || [
    { a: 14, f: 0.0030, s: 0.0075, y: 0.30, fill: 'rgba(14,52,72,.55)',  crest: 'rgba(150,196,215,.34)', lw: 1.2 },
    { a: 11, f: 0.0046, s: 0.0120, y: 0.46, fill: 'rgba(10,38,55,.62)',  crest: 'rgba(224,86,127,.50)',  lw: 1.6 },
    { a: 16, f: 0.0026, s: 0.0090, y: 0.62, fill: 'rgba(7,26,39,.72)',   crest: 'rgba(177,26,73,.62)',   lw: 1.8 },
    { a: 9,  f: 0.0062, s: 0.0170, y: 0.78, fill: 'rgba(4,16,24,.85)',   crest: 'rgba(190,222,235,.26)', lw: 1.2 }
  ];
  function size() {
    var r = cv.getBoundingClientRect();
    w = Math.max(1, r.width | 0); h = Math.max(1, r.height | 0);
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  addEventListener('resize', size);
  new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }, { threshold: 0 }).observe(cv);

  var pts = [];
  (function draw() {
    requestAnimationFrame(draw);
    if (!vis) return;
    t += 1;
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < layers.length; i++) {
      var L = layers[i], x, n = 0;
      pts.length = 0;
      for (x = 0; x <= w + 6; x += 5) {
        var y = L.y * h
          + Math.sin(x * L.f + t * L.s) * L.a
          + Math.sin(x * L.f * 2.3 + t * L.s * 1.7) * (L.a * 0.34)
          + Math.sin(x * L.f * 0.55 + t * L.s * 0.6) * (L.a * 0.5);
        pts.push(x, y);
      }
      /* body */
      if (L.fill) {
        ctx.beginPath();
        ctx.moveTo(pts[0], pts[1]);
        for (n = 2; n < pts.length; n += 2) ctx.lineTo(pts[n], pts[n + 1]);
        ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
        var g = ctx.createLinearGradient(0, L.y * h - L.a * 2, 0, h);
        g.addColorStop(0, L.fill);
        g.addColorStop(1, 'rgba(4,12,18,.15)');
        ctx.fillStyle = g; ctx.fill();
      }
      /* lit crest */
      ctx.beginPath();
      ctx.moveTo(pts[0], pts[1]);
      for (n = 2; n < pts.length; n += 2) ctx.lineTo(pts[n], pts[n + 1]);
      ctx.strokeStyle = L.crest || L.c; ctx.lineWidth = L.lw || 1.2;
      ctx.stroke();
    }
    /* a glint drifting along the second crest */
    var gx = (t * 1.05) % (w + 300) - 150;
    var gy = layers[1].y * h + Math.sin(gx * layers[1].f + t * layers[1].s) * layers[1].a;
    var rg = ctx.createRadialGradient(gx, gy, 0, gx, gy, 130);
    rg.addColorStop(0, 'rgba(240,170,195,.22)');
    rg.addColorStop(1, 'rgba(240,170,195,0)');
    ctx.fillStyle = rg;
    ctx.beginPath(); ctx.arc(gx, gy, 130, 0, 6.2832); ctx.fill();
  })();
}
waterCanvas($('#heroWave'));
$$('[data-wave]').forEach(function (c) {
  waterCanvas(c, { layers: [
    { a: 8,  f: 0.0055, s: 0.012, y: 0.50, crest: 'rgba(224,86,127,.42)', lw: 1.3 },
    { a: 12, f: 0.0036, s: 0.009, y: 0.66, crest: 'rgba(120,160,178,.42)', lw: 1.1 },
    { a: 6,  f: 0.0082, s: 0.018, y: 0.82, crest: 'rgba(157,178,189,.3)', lw: 1 }
  ] });
});

/* ---------- hull section: draw-on, and pins linked to the spec cards ---------- */
(function () {
  var s = $('#hullSvg'); if (!s) return;
  $$('.hull__shell,.hull__skin,.hull__deck,.hull__arc,.hull__wl', s).forEach(function (p) {
    try { p.style.setProperty('--len', (p.getTotalLength ? p.getTotalLength() : 1200) + 'px'); p.classList.add('dr'); } catch (e) {}
  });
  $$('.hull__lb,.hull__note,.hull__grid,.hull__chine,.hull__dim', s).forEach(function (e) { e.classList.add('ft'); });

  if (RM) { s.classList.add('in'); }
  else {
    new IntersectionObserver(function (es, o) {
      if (es[0].isIntersecting) { s.classList.add('in'); o.disconnect(); }
    }, { threshold: 0.12 }).observe(s);
    setTimeout(function () { s.classList.add('in'); }, 7000);
  }

  /* hovering either a pin or its card lights both and dims the rest */
  var pins = $$('.hull__pin', s), cards = $$('#hullSpec li');
  function light(k) {
    s.classList.toggle('is-focus', !!k);
    pins.forEach(function (p) {
      var on = p.getAttribute('data-k') === k;
      p.classList.toggle('is-lit', !!k && on);
      p.classList.toggle('is-dim', !!k && !on);
    });
    cards.forEach(function (c) { c.classList.toggle('is-lit', !!k && c.getAttribute('data-k') === k); });
  }
  function bind(el) {
    var k = el.getAttribute('data-k');
    ['mouseenter', 'focus'].forEach(function (ev) { el.addEventListener(ev, function () { light(k); }); });
    ['mouseleave', 'blur'].forEach(function (ev) { el.addEventListener(ev, function () { light(null); }); });
    el.addEventListener('click', function () { light(k); });
  }
  pins.concat(cards).forEach(bind);
})();

/* ---------- fleet filter ---------- */
(function () {
  var chips = $$('.chip'), cards = $$('.mcard');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.classList.remove('is-on'); x.setAttribute('aria-selected', 'false'); });
      c.classList.add('is-on'); c.setAttribute('aria-selected', 'true');
      var f = c.dataset.f, n = 0;
      $$('.mcard').forEach(function (card) {
        var hide = !(f === 'all' || card.dataset.cat === f);
        card.classList.toggle('is-hid', hide);
        if (!hide) n++;
      });
      var em = $('#fleetEmpty');
      if (em) em.hidden = n > 0;
    });
  });
  // day filter: no dedicated cards yet, so show a helpful empty behaviour
  cards.forEach(function (c) {
    c.addEventListener('click', function () {
      if (c.dataset.goto) { location.hash = c.dataset.goto.slice(1); return; }
      location.hash = 'model-' + c.dataset.m;
    });
  });
})();

/* ---------- model drawer (hash routed) ---------- */
var drawer = $('#drawer'), dpanel = $('#drawerPanel'), lastFocus = null;
function openModel(id) {
  var m = null;
  for (var i = 0; i < MODELS.length; i++) if (MODELS[i].id === id) m = MODELS[i];
  if (!m) return closeDrawer(true);
  dpanel.innerHTML =
    '<div class="dr__hero"><img src="' + m.img + '" alt="' + esc(m.name) + '">' +
      '<button class="dr__x" data-close aria-label="Close">\u2715</button>' +
      '<div class="dr__ttl"><p>' + esc(m.kicker) + '</p><h3>' + esc(m.name) + '</h3></div></div>' +
    '<div class="dr__b">' +
      '<div class="dr__tags">' + m.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<p>' + esc(m.desc) + '</p>' +
      '<dl class="dr__specs">' + m.specs.map(function (s) {
        return '<div><dt>' + esc(s[0]) + '</dt><dd>' + esc(s[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<h4 class="h3" style="font-size:1.1rem">Specified as standard</h4>' +
      '<ul class="dr__hl">' + m.hl.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<div class="dr__btns">' +
        '<button class="btn btn--solid" data-enquire="I\u2019d like to discuss a ' + esc(m.name) + '.">Enquire about the ' + esc(m.name.replace('Halul ', '')) + ' <i class="arr"></i></button>' +
        '<button class="btn btn--ghost" data-confjump="' + m.id + '">Configure this hull</button>' +
      '</div>' +
    '</div>';
  drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
  D.body.style.overflow = 'hidden';
  var x = $('.dr__x', dpanel); if (x) x.focus();
}
function closeDrawer(silent) {
  drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
  D.body.style.overflow = '';
  if (!silent && /^#model-/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
  if (lastFocus) { try { lastFocus.focus(); } catch (e) {} }
}
function routeHash() {
  var h = location.hash.replace('#', '');
  if (/^model-/.test(h)) { lastFocus = D.activeElement; openModel(h.replace('model-', '')); }
  else if (drawer.classList.contains('is-open')) closeDrawer(true);
}
addEventListener('hashchange', routeHash);
routeHash();

/* ---------- lightbox ---------- */
var lb = $('#lb'), lbImg = $('#lbImg'), lbI = 0;
function openLb(i) {
  lbI = (i + GALLERY.length) % GALLERY.length;
  lbImg.src = GALLERY[lbI][0]; lbImg.alt = GALLERY[lbI][1];
  lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); D.body.style.overflow = 'hidden';
}
function closeLb() { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); D.body.style.overflow = ''; }

/* ---------- journey rail ---------- */
(function () {
  var r = $('#rail'), fill = $('#railFill'); if (!r) return;
  function upd() {
    var max = r.scrollWidth - r.clientWidth;
    var p = max > 0 ? r.scrollLeft / max : 0;
    fill.style.width = (18 + p * 82) + '%';
  }
  r.addEventListener('scroll', upd, { passive: true }); upd();
  addEventListener('resize', upd);
  $$('[data-rail]').forEach(function (b) {
    b.addEventListener('click', function () {
      var card = $('.scard', r); if (!card) return;
      r.scrollBy({ left: (card.offsetWidth + 16) * (+b.dataset.rail), behavior: RM ? 'auto' : 'smooth' });
    });
  });
  r.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    var card = $('.scard', r); if (!card) return;
    r.scrollBy({ left: (card.offsetWidth + 16) * (e.key === 'ArrowRight' ? 1 : -1), behavior: RM ? 'auto' : 'smooth' });
  });
})();

/* ---------- configurator ---------- */
var CONF = { length: '36 ft', use: 'Family & entertaining', prop: 'Triple outboard', helm: 'Open helm, hardtop', extras: ['Teak or synthetic decking'] };
var HINTS = {
  'Island & bank cruising': 'Shallow draft is the priority here — we would steer you toward the 33 or 36 and keep the running gear tucked up.',
  'Offshore fishing': 'We would increase deadrise forward and tankage at design freeze, and talk through live-well plumbing early.',
  'Family & entertaining': 'Beam, shade and seating lead the layout. Most time aboard here is spent stopped, not running.',
  'Charter & commercial': 'Built to a duty cycle rather than a weekend. Expect heavier scantlings and a harder-wearing finish.'
};

(function () {
  var form = $('#confForm'); if (!form) return;

  function paint() {
    $$('.opts', form).forEach(function (g) {
      var key = g.dataset.group, multi = g.dataset.multi;
      $$('.opt', g).forEach(function (b) {
        var v = b.dataset.v.replace(/&amp;/g, '&');
        var on = multi ? CONF.extras.indexOf(v) > -1 : CONF[key] === v;
        b.classList.toggle('is-on', on);
      });
    });
    var num = CONF.length.replace(' ft', '');
    var m = null;
    for (var i = 0; i < MODELS.length; i++) if (MODELS[i].id === num) m = MODELS[i];
    $('#confTitle').textContent = m ? m.name : 'Halul ' + num;
    var img = $('#confImg');
    if (m && img.getAttribute('src') !== m.img) { img.style.opacity = '0'; img.src = m.img; img.alt = m.name; setTimeout(function () { img.style.opacity = '1'; }, 60); }
    $('#confDl').innerHTML =
      row('Length', CONF.length) + row('Use profile', CONF.use) + row('Propulsion', CONF.prop) +
      row('Helm', CONF.helm) + row('Finish & extras', CONF.extras.length ? CONF.extras.join(', ') : 'Standard specification');
    $('#confHint').textContent = HINTS[CONF.use] || '';
    function row(a, b) { return '<div><dt>' + esc(a) + '</dt><dd>' + esc(b) + '</dd></div>'; }
  }

  form.addEventListener('click', function (e) {
    var b = e.target.closest('.opt'); if (!b) return;
    var g = b.closest('.opts'), key = g.dataset.group, v = b.dataset.v.replace(/&amp;/g, '&');
    if (g.dataset.multi) {
      var i = CONF.extras.indexOf(v);
      i > -1 ? CONF.extras.splice(i, 1) : CONF.extras.push(v);
    } else CONF[key] = v;
    paint(); snap();
  });

  // add the sub-labels
  $$('.opt', form).forEach(function (b) {
    if (b.dataset.sub && !$('small', b)) {
      var s = D.createElement('small'); s.textContent = b.dataset.sub; b.appendChild(s);
    }
  });

  function summary() {
    return 'HALUL \u2014 SPECIFICATION ENQUIRY\n' +
      'Length: ' + CONF.length + '\n' +
      'Use profile: ' + CONF.use + '\n' +
      'Propulsion: ' + CONF.prop + '\n' +
      'Helm & climate: ' + CONF.helm + '\n' +
      'Finish & extras: ' + (CONF.extras.length ? CONF.extras.join(', ') : 'Standard specification');
  }
  $('#confSend').addEventListener('click', function () { openModal('Start a specification', summary() + '\n\n'); });
  $('#confCopy').addEventListener('click', function (e) {
    var btn = e.currentTarget;
    try {
      navigator.clipboard.writeText(summary()).then(function () {
        btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy summary'; }, 1800);
      }, function () { btn.textContent = 'Press Ctrl+C'; });
    } catch (err) { btn.textContent = 'Press Ctrl+C'; }
  });

  window.__confPaint = paint;
  paint();
})();

/* ---------- enquiry modal ---------- */
var modal = $('#modal');
function openModal(title, prefill) {
  $('#modalTitle').textContent = title || 'Talk to the yard';
  if (prefill != null) $('#mMsg').value = prefill;
  $('#mNote').textContent = ''; $('#mNote').classList.remove('ok');
  modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); D.body.style.overflow = 'hidden';
  setTimeout(function () { $('#mName').focus(); }, 120);
}
function closeModal() { modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); D.body.style.overflow = ''; }

/* ---------- global click / key handling ---------- */
D.addEventListener('click', function (e) {
  var t = e.target;
  var enq = t.closest('[data-enquire]');
  if (enq) { lastFocus = enq; openModal('Talk to the yard', enq.dataset.enquire + '\n\n'); return; }
  var jump = t.closest('[data-confjump]');
  if (jump) {
    CONF.length = jump.dataset.confjump + ' ft';
    if (window.__confPaint) window.__confPaint();
    closeDrawer(); location.hash = 'configure'; return;
  }
  var g = t.closest('.gitem'); if (g) { lastFocus = g; openLb(+g.dataset.g); return; }
  var ln = t.closest('[data-lb]'); if (ln) { openLb(lbI + (+ln.dataset.lb)); return; }
  if (t.closest('[data-close]')) {
    if (modal.classList.contains('is-open')) closeModal();
    else if (lb.classList.contains('is-open')) closeLb();
    else closeDrawer();
  }
});
addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    if (modal.classList.contains('is-open')) closeModal();
    else if (lb.classList.contains('is-open')) closeLb();
    else if (drawer.classList.contains('is-open')) closeDrawer();
  }
  if (lb.classList.contains('is-open')) {
    if (e.key === 'ArrowRight') openLb(lbI + 1);
    if (e.key === 'ArrowLeft') openLb(lbI - 1);
  }
});

/* ---------- forms ---------- */
function valid(f) {
  var ok = true;
  f.forEach(function (el) {
    var bad = !el.value.trim() || (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value));
    el.classList.toggle('bad', bad); if (bad) ok = false;
  });
  return ok;
}
(function () {
  var f = $('#enqForm'); if (!f) return;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var note = $('#formNote');
    if (!valid([$('#fName'), $('#fEmail')])) {
      note.textContent = 'Add your name and a valid email so we can reply.'; note.classList.remove('ok'); return;
    }
    note.textContent = 'Thank you \u2014 your enquiry is ready to send. On the live site this reaches the yard directly; from here, email halulboats@gmail.com or call +974 7070 5351.';
    note.classList.add('ok');
    f.reset(); snap();
  });
  f.addEventListener('input', snap);
})();
(function () {
  var f = $('#modalForm'); if (!f) return;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var note = $('#mNote');
    if (!valid([$('#mName'), $('#mEmail')])) { note.textContent = 'Add your name and a valid email.'; note.classList.remove('ok'); return; }
    note.textContent = 'Thank you \u2014 ready to send. On the live site this reaches the yard directly; from here, email halulboats@gmail.com or call +974 7070 5351.';
    note.classList.add('ok');
  });
  $('#mCopy').addEventListener('click', function (e) {
    var btn = e.currentTarget, txt = $('#mMsg').value + '\n\n' + $('#mName').value + '\n' + $('#mEmail').value;
    try {
      navigator.clipboard.writeText(txt).then(function () {
        btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy message'; }, 1800);
      }, function () { btn.textContent = 'Press Ctrl+C'; });
    } catch (err) { btn.textContent = 'Press Ctrl+C'; }
  });
  f.addEventListener('input', snap);
})();

/* ---------- layer build-up animation ----------
   A cross-section of the laminate, laid ply by ply against the tool.
   Deterministic: window.__buildFrame(ms) renders any instant, so the
   same code can be filmed frame by frame for the social cut.        */
(function () {
  var svg = $('#buSvg'); if (!svg) return;
  var NS = 'http://www.w3.org/2000/svg';
  var X0 = 66, X1 = 788, W = X1 - X0, TOP = 98, SAG = 30;
  var TH = [15, 19, 19, 40, 62, 35, 20];                 /* drawn thickness   */
  var META = [
    ['0.60\u20130.75 mm', '0.7 mm', 'Wet-film gauge, every panel'],
    ['1.2 mm \u00b7 2 plies', '1.9 mm', 'Barcol hardness before the next ply'],
    ['0.9 mm \u00b7 450 gsm', '2.8 mm', 'Visual \u2014 complete resin wet-out'],
    ['4.2 mm \u00b7 4 plies', '7.0 mm', 'Glass-to-resin ratio by weight'],
    ['20 mm \u00b7 80 kg/m\u00b3', '27.0 mm', 'Bond line proved by tap test'],
    ['3.6 mm \u00b7 3 plies', '30.6 mm', 'Tabbing inspected at every frame'],
    ['Catalyst 1.5\u20132.0%', '30.6 mm', 'Exotherm log \u00b7 24 h post-cure']
  ];
  var N = LAMINATE.length, OFF = [0];
  for (var k = 0; k < N; k++) OFF.push(OFF[k] + TH[k]);
  var BOT = TOP + OFF[N];

  function cy(x, off) { return TOP + off + SAG * Math.sin(Math.PI * (x - X0) / W); }
  function band(off, t) {
    var st = W / 44, d = 'M' + X0 + ',' + cy(X0, off).toFixed(1), x;
    for (x = X0 + st; x <= X1 + 0.1; x += st) d += 'L' + x.toFixed(1) + ',' + cy(x, off).toFixed(1);
    d += 'L' + X1 + ',' + cy(X1, off + t).toFixed(1);
    for (x = X1 - st; x >= X0 - 0.1; x -= st) d += 'L' + x.toFixed(1) + ',' + cy(x, off + t).toFixed(1);
    return d + 'Z';
  }
  function el(n, a, p) {
    var e = D.createElementNS(NS, n);
    for (var key in a) if (a.hasOwnProperty(key)) e.setAttribute(key, a[key]);
    if (p) p.appendChild(e);
    return e;
  }

  /* --- ground, tool, layers --- */
  var defs = $('#buDefs', svg), gM = $('#buMould', svg), gL = $('#buLayers', svg),
      gR = $('#buRoller', svg), gA = $('#buAnno', svg);

  var grad = el('linearGradient', { id: 'buGround', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  el('stop', { offset: '0', 'stop-color': '#0C1E2A' }, grad);
  el('stop', { offset: '1', 'stop-color': '#061119' }, grad);
  var hatch = el('pattern', { id: 'buHatch', width: '9', height: '9', patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
  el('rect', { width: '9', height: '9', fill: '#17303E' }, hatch);
  el('path', { d: 'M0 0V9', stroke: '#294B5C', 'stroke-width': '3' }, hatch);
  el('rect', { x: 0, y: 0, width: 900, height: 440, fill: 'url(#buGround)' }, gM);

  /* the polished female tool the laminate is laid into */
  el('path', { d: band(-46, 46), fill: 'url(#buHatch)', stroke: '#3C5E70', 'stroke-width': 1.4 }, gM);
  el('text', { x: X0, y: 34, fill: '#7FA0B0', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 12, 'letter-spacing': '.18em' }, gM)
    .textContent = 'POLISHED FEMALE TOOL \u2014 GEL COAT GOES DOWN FIRST';

  var paths = [], clips = [];
  for (var i = 0; i < N; i++) {
    var cp = el('clipPath', { id: 'buClip' + i }, defs);
    clips.push(el('rect', { x: X0 - 2, y: 0, width: 0, height: 440 }, cp));
    paths.push(el('path', {
      d: band(OFF[i], TH[i]), fill: LAMINATE[i][2], 'fill-opacity': i === 4 ? .9 : .96,
      stroke: 'rgba(6,17,25,.55)', 'stroke-width': 1, 'clip-path': 'url(#buClip' + i + ')'
    }, gL));
  }

  /* consolidation roller */
  el('rect', { x: -26, y: -13, width: 52, height: 15, rx: 7, fill: '#E8EFF2', stroke: '#9DB2BD' }, gR);
  el('path', { d: 'M0 -13V-30M0 -30H17', stroke: '#9DB2BD', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }, gR);
  el('circle', { cx: 0, cy: -5.5, r: 2.4, fill: '#B11A49' }, gR);

  /* dimension + caption */
  var dimTop = el('line', { x1: X1 + 26, y1: cy(X1, 0), x2: X1 + 26, y2: cy(X1, 0), stroke: '#5E7E8E', 'stroke-width': 1.2 }, gA);
  var dimTxt = el('text', { x: X1 + 40, y: cy(X1, 0) + 4, fill: '#F3A8BD', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 12, 'font-weight': 600 }, gA);
  el('line', { x1: X1 + 20, y1: cy(X1, 0), x2: X1 + 32, y2: cy(X1, 0), stroke: '#5E7E8E', 'stroke-width': 1.2 }, gA);
  var dimEnd = el('line', { x1: X1 + 20, y1: cy(X1, 0), x2: X1 + 32, y2: cy(X1, 0), stroke: '#5E7E8E', 'stroke-width': 1.2 }, gA);
  var lead = el('path', { d: '', stroke: '#B11A49', 'stroke-width': 1.3, fill: 'none', opacity: .9 }, gA);
  var leadDot = el('circle', { cx: 0, cy: 0, r: 3.6, fill: '#B11A49', stroke: '#F7FAFB', 'stroke-width': 1.6 }, gA);
  var cap = el('text', { x: X0, y: BOT + SAG + 48, fill: '#DCE6EA', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 13, 'letter-spacing': '.1em' }, gA);
  var capN = el('text', { x: X0, y: BOT + SAG + 74, fill: '#5E7E8E', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 11, 'letter-spacing': '.2em' }, gA);

  /* --- controls --- */
  var pips = $('#buPips'), playBtn = $('#buPlay');
  for (var j = 0; j < N; j++) {
    (function (n) {
      var b = D.createElement('button');
      b.className = 'pip'; b.type = 'button';
      b.setAttribute('aria-label', 'Layer ' + (n + 1) + ': ' + LAMINATE[n][0]);
      b.addEventListener('click', function () { goTo(n); });
      pips.appendChild(b);
    })(j);
  }
  var pipEls = $$('.pip', pips);

  var STEP = 2600, WIPE = 1550;
  var t = 0, playing = !RM, last = 0, shown = -1, visible = false, raf = 0;

  function render(ms) {
    var total = STEP * N;
    var p = ((ms % total) + total) % total;
    var idx = Math.floor(p / STEP), local = (p % STEP) / WIPE;
    if (local > 1) local = 1;
    var e = local < .5 ? 2 * local * local : 1 - Math.pow(-2 * local + 2, 2) / 2;  /* easeInOutQuad */

    for (var m = 0; m < N; m++) {
      clips[m].setAttribute('width', m < idx ? W + 4 : m === idx ? (W + 4) * e : 0);
      paths[m].setAttribute('opacity', m <= idx ? 1 : 0);
    }
    /* roller rides the ply it is consolidating */
    if (e > 0 && e < 1) {
      var rx = X0 + W * e;
      gR.setAttribute('opacity', 1);
      gR.setAttribute('transform', 'translate(' + rx.toFixed(1) + ',' + cy(rx, OFF[idx]).toFixed(1) + ')');
    } else { gR.setAttribute('opacity', 0); }

    /* dimension grows to the bottom of the laid stack */
    var yb = cy(X1, OFF[idx] + TH[idx] * e);
    dimTop.setAttribute('y2', yb); dimEnd.setAttribute('y1', yb); dimEnd.setAttribute('y2', yb);
    dimTxt.setAttribute('y', (cy(X1, 0) + yb) / 2 + 4);
    dimTxt.textContent = META[idx][1];

    /* leader from the ply being laid down to the caption */
    var lx = X0 + W * 0.17, ly = cy(lx, OFF[idx] + TH[idx] / 2), cyy = BOT + SAG + 36;
    leadDot.setAttribute('cx', lx.toFixed(1)); leadDot.setAttribute('cy', ly.toFixed(1));
    lead.setAttribute('d', 'M' + lx.toFixed(1) + ',' + ly.toFixed(1) +
      'V' + (cyy - 14) + 'L' + (X0 + 10) + ',' + cyy + 'H' + (X0 + 2));

    if (idx !== shown) {
      shown = idx;
      cap.textContent = LAMINATE[idx][0].toUpperCase();
      capN.textContent = 'PLY ' + pad(idx + 1) + ' OF ' + pad(N);
      $('#buN').textContent = pad(idx + 1);
      $('#buT').textContent = LAMINATE[idx][0];
      $('#buD').textContent = LAMINATE[idx][1];
      $('#buM1').textContent = META[idx][0];
      $('#buM2').textContent = META[idx][1];
      $('#buM3').textContent = META[idx][2];
      $('#buCt').textContent = pad(idx + 1) + ' / ' + pad(N);
      pipEls.forEach(function (b, n) {
        b.classList.toggle('is-on', n === idx);
        b.classList.toggle('is-done', n < idx);
      });
      var card = $('#buStep');
      card.classList.remove('bu__fade'); void card.offsetWidth; if (!RM) card.classList.add('bu__fade');
    }
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function loop(now) {
    raf = requestAnimationFrame(loop);
    if (!last) last = now;
    var dt = Math.min(now - last, 80); last = now;
    if (playing && visible) { t += dt; render(t); }
  }
  function goTo(n) {
    playing = false; playBtn.classList.remove('is-playing');
    playBtn.setAttribute('aria-label', 'Play the build sequence');
    t = n * STEP + WIPE; shown = -1; render(t);
  }
  playBtn.addEventListener('click', function () {
    playing = !playing;
    playBtn.classList.toggle('is-playing', playing);
    playBtn.setAttribute('aria-label', playing ? 'Pause the build sequence' : 'Play the build sequence');
  });
  $('#buPrev').addEventListener('click', function () { goTo((shown - 1 + N) % N); });
  $('#buNext').addEventListener('click', function () { goTo((shown + 1) % N); });

  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: .08 }).observe(svg);
  render(0);
  if (!RM) { playBtn.classList.add('is-playing'); raf = requestAnimationFrame(loop); }
  else { playBtn.classList.remove('is-playing'); }

  /* deterministic hook for frame capture */
  window.__buildFrame = function (ms) { playing = false; shown = -1; render(ms); };
  window.__buildMeta = { step: STEP, plies: N, total: STEP * N };
})();

/* ---------- state across republishes ---------- */
function state() {
  return {
    theme: root.getAttribute('data-theme') || '',
    bu: (window.__buildMeta ? 1 : 0),
    conf: CONF,
    enq: { n: val('#fName'), e: val('#fEmail'), t: val('#fTel'), tp: val('#fTopic'), m: val('#fMsg') },
    mod: { n: val('#mName'), e: val('#mEmail'), m: val('#mMsg') }
  };
  function val(s) { var el = $(s); return el ? el.value : ''; }
}
function snap() { try { if (self.claude && self.claude.hot) self.claude.hot.snapshot(state); } catch (e) {} }
function boot(d) {
  d = d || {};
  if (d.theme === 'light' || d.theme === 'dark') THEME.set(d.theme, false);
  if (d.conf) { CONF = d.conf; if (window.__confPaint) window.__confPaint(); }
  if (d.enq) { set('#fName', d.enq.n); set('#fEmail', d.enq.e); set('#fTel', d.enq.t); set('#fTopic', d.enq.tp); set('#fMsg', d.enq.m); }
  if (d.mod) { set('#mName', d.mod.n); set('#mEmail', d.mod.e); set('#mMsg', d.mod.m); }
  function set(s, v) { var el = $(s); if (el && v) el.value = v; }
}
try {
  if (self.claude && self.claude.hot && self.claude.hot.ready) self.claude.hot.ready(boot);
  else boot({});
} catch (e) { boot({}); }

})();

/* ---------- gated downloads ----------
   Name + email are mandatory before the PDF is released. The capture
   posts nowhere yet: wire GATE_ENDPOINT to a form handler or CRM.      */
(function () {
  var D = document;
  var $ = function (q, c) { return (c || D).querySelector(q); };
  var $$ = function (q, c) { return Array.prototype.slice.call((c || D).querySelectorAll(q)); };
  var gate = $('#gate'); if (!gate) return;
  var GATE_ENDPOINT = '';                       /* <- set this before launch */
  var FILES = {
    profile:  { kind: 'Company profile', file: 'files/Halul-Boats-Company-Profile-2026.pdf',
                as: 'Halul-Boats-Company-Profile-2026.pdf' },
    brochure: { kind: 'The Halul Book',  file: 'files/Halul-Boats-Brochure-2026.pdf',
                as: 'Halul-Boats-Brochure-2026.pdf' }
  };
  var ask = $('#gateAsk'), doneBox = $('#gateDone'), form = $('#gateForm'),
      note = $('#gNote'), link = $('#gateLink'), which = null, lastFocus = null;

  function open(key) {
    which = FILES[key]; if (!which) return;
    lastFocus = D.activeElement;
    $('#gateKind').textContent = which.kind;
    ask.hidden = false; doneBox.hidden = true; note.textContent = '';
    $$('#gateForm input').forEach(function (i) { i.classList.remove('bad'); });
    gate.classList.add('is-open'); gate.setAttribute('aria-hidden', 'false');
    D.body.style.overflow = 'hidden';
    /* a returning visitor who already identified themselves goes straight through */
    try {
      var saved = JSON.parse(localStorage.getItem('halul-lead') || 'null');
      if (saved && saved.email) { $('#gName').value = saved.name || ''; $('#gEmail').value = saved.email;
        $('#gCo').value = saved.co || ''; $('#gTel').value = saved.tel || ''; }
    } catch (e) {}
    setTimeout(function () { var n = $('#gName'); if (n && !n.value) n.focus(); else $('#gEmail').focus(); }, 340);
  }
  function close() {
    gate.classList.remove('is-open'); gate.setAttribute('aria-hidden', 'true');
    D.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  /* Plain <a download> on a normal host; the artifact viewer blocks that,
     so there we hand the bytes to the downloads capability instead.      */
  var DL = null;
  if (window.claude && typeof claude.use === 'function') {
    try { claude.use('downloads').then(function (d) { DL = d; }).catch(function () {}); } catch (e) {}
  }
  function release() {
    link.href = which.file; link.setAttribute('download', which.as);
    ask.hidden = true; doneBox.hidden = false;
    if (DL) {
      fetch(which.file).then(function (r) { return r.arrayBuffer(); }).then(function (buf) {
        return DL.save({ filename: which.as, data: new Uint8Array(buf) });
      }).catch(function () {});
      return;
    }
    var a = D.createElement('a');
    a.href = which.file; a.download = which.as; a.rel = 'noopener';
    D.body.appendChild(a); a.click(); D.body.removeChild(a);
  }

  link.addEventListener('click', function (e) {
    if (DL) { e.preventDefault(); release(); }
  });

  D.addEventListener('click', function (e) {
    var g = e.target.closest ? e.target.closest('[data-gate]') : null;
    if (g) { e.preventDefault(); open(g.getAttribute('data-gate')); return; }
    if (e.target.closest && e.target.closest('[data-gclose]')) close();
  });
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && gate.classList.contains('is-open')) close();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('#gName'), m = $('#gEmail'), bad = false;
    [n, m].forEach(function (f) { f.classList.remove('bad'); });
    if (!n.value.trim()) { n.classList.add('bad'); bad = true; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.value.trim())) { m.classList.add('bad'); bad = true; }
    if (bad) { note.textContent = 'A name and a working email are both needed.'; note.classList.remove('ok'); (n.classList.contains('bad') ? n : m).focus(); return; }

    var lead = { name: n.value.trim(), email: m.value.trim(), co: $('#gCo').value.trim(),
                 tel: $('#gTel').value.trim(), interest: $('#gInt').value,
                 doc: which.kind, at: new Date().toISOString() };
    try { localStorage.setItem('halul-lead', JSON.stringify(lead)); } catch (err) {}
    if (GATE_ENDPOINT) {
      try {
        fetch(GATE_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(lead) }).catch(function () {});
      } catch (err) {}
    }
    release();
  });
})();
