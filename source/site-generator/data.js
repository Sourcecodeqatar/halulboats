/* Halul Boats — Layout B site content */

exports.MODELS = [
  { id:'33', name:'Halul 33', img:'img/m33.jpg', len:'33 ft', cat:'Series',
    kicker:'The shallow-draft specialist',
    blurb:'The most-built hull in the range, and the shallowest working draft in it.',
    desc:'Twelve aboard on 2.3 ft of draft. That one number is why the 33 is the boat of choice for the banks north toward Al Khor and the flats off Al Wakrah \u2014 water a deep-draft import simply cannot reach. Wide beam keeps her settled when everybody moves to one side to look at something, which is what actually happens on a Friday.',
    specs:[['LOA','33 ft'],['Beam','11.0 ft'],['Draft','2.3 ft'],['Fuel','1,000 L'],['Capacity','Up to 12'],['Power','Twin outboard']],
    tags:['Twin outboard','Up to 12 persons','Shallow draft'],
    hl:['Shallowest working draft in the range, at 2.3 ft',
        'Solid hand-laid laminate below the waterline',
        'Reversed spray chines keep the cockpit dry at speed',
        'Six 316L stainless cleats as standard'] },

  { id:'36', name:'Halul 36', img:'img/m36.jpg', len:'36 ft', cat:'Series',
    kicker:'The all-rounder',
    blurb:'Twin Mercury 400s, hardtop helm and a six-cleat mooring package.',
    desc:'Half a metre more freeboard than the 33 and a proper hardtop over the helm, which matters more in July than any spec sheet suggests. Equally at home on a day run to the islands or a long weekend offshore, and the easiest boat in the range to berth and run.',
    specs:[['LOA','36 ft'],['Beam','11.5 ft'],['Draft','3.0 ft'],['Power','Twin 400 hp'],['Helm','Hardtop'],['Mooring','Six cleats']],
    tags:['Twin Mercury 400','Six-cleat package','Hardtop helm'],
    hl:['Twin Mercury 400 hp outboards, joystick docking available',
        'Hardtop helm with shade over the full console',
        'Six-cleat mooring package sized for Doha marinas',
        'Rod storage and live-well options without losing deck space'] },

  { id:'38', name:'Halul 38', img:'img/m38.jpg', len:'38 ft', cat:'Series',
    kicker:'Range and a soft ride',
    blurb:'Teak sole, open cockpit, twin outboards. Dawn offshore, family at the weekend.',
    desc:'A slightly finer, faster hull than the 40 with 1,100 litres aboard \u2014 built for owners whose priority is range and a soft ride rather than maximum deck area. The teak sole is laid properly, though for a boat used year-round we will usually recommend synthetic and tell you why.',
    specs:[['LOA','38 ft'],['Beam','11.5 ft'],['Draft','3.0 ft'],['Fuel','1,100 L'],['Sole','Teak'],['Power','Twin outboard']],
    tags:['Twin outboard','Teak sole','Extended range'],
    hl:['1,100 litres standard tankage, more available',
        'Finer entry forward for a softer ride in a short chop',
        'Open cockpit laid out for fishing and for entertaining',
        'Teak or synthetic decking, specified per hull'] },

  { id:'40', name:'Halul 40', img:'img/m40.jpg', len:'40 ft', cat:'Series',
    kicker:'The long-range all-rounder',
    blurb:'Twelve hundred litres of fuel and a cockpit laid out for evenings as much as mornings.',
    desc:'The largest of the series hulls and the natural choice for one boat that does everything: offshore fishing at dawn, family at the weekend, entertaining at anchor. Underwater lighting and a full entertainment fit are specified more often on the 40 than on anything else we build \u2014 because this is the boat people keep out after dark.',
    specs:[['LOA','40 ft'],['Beam','11.5 ft'],['Draft','3.0 ft'],['Fuel','1,200 L'],['Lighting','Underwater'],['Power','Twin / triple']],
    tags:['Twin outboard','Underwater lighting','Offshore capable'],
    hl:['1,200 litres standard \u2014 the longest range in the series',
        'Underwater lighting and full entertainment fit available',
        'Deep-V forward sections for offshore passage-making',
        'Marine air conditioning sized for Gulf ambient temperatures'] },

  { id:'44', name:'Halul 44', img:'img/m44.jpg', len:'44 ft', cat:'Flagship',
    kicker:'The range topper',
    blurb:'Quad outboard power, full-width forward lounge, teak coverboards, hardtop helm.',
    desc:'For an owner who runs offshore in company and does not want to think about reserve. Four engines on the transom, a glass bridge at the helm and a full-width lounge forward that turns the bow into the best seat on the boat. The clearest statement of what the yard can now do.',
    specs:[['LOA','44 ft'],['Power','Quad outboard'],['Helm','Glass bridge'],['Deck','Teak'],['Lounge','Full width'],['Draft','Specified']],
    tags:['Quad outboard','Full-width lounge','Glass bridge'],
    hl:['Quad outboard installation, rigged and commissioned in-house',
        'Glass-bridge helm \u2014 radar, AIS, autopilot, sonar, thermal',
        'Full-width forward lounge with teak coverboards',
        'Gyro stabilisation available for a still boat at anchor'] },

  { id:'52', name:'Halul 52', img:'img/m52.jpg', len:'52 ft', cat:'Bespoke',
    kicker:'The flagship',
    blurb:'Walkaround deck, enclosed helm, beach-club transom, interior specified against the brief.',
    desc:'Above 40 ft we do not sell a model \u2014 we accept a commission. The 52 is a design exercise that begins with how the owner intends to live aboard her: cabins, heads, galley, climate, generator power, tender stowage and finish specified from first principles, with hull form, deadrise, tankage and structure set to that brief rather than inherited from a mould.',
    specs:[['LOA','52 ft'],['Tier','Bespoke'],['Helm','Enclosed'],['Transom','Beach club'],['Deck','Walkaround'],['Quoted','On brief']],
    tags:['Bespoke commission','Enclosed helm','Quoted on brief'],
    hl:['Air-conditioned enclosed helm for year-round use',
        'Beach-club transom with a full-beam bathing platform',
        'Cabins, heads and galley laid out to the owner\u2019s brief',
        'Generator power, watermaker and stabilisation as specified'] }
];

exports.BEATS = [
  ['01','Gelcoat and skin coat','NPG isophthalic gelcoat at 600\u2013750 microns, then two plies of vinylester as the osmosis barrier at the waterline. The first millimetre is the one that decides how she looks in year eight.'],
  ['02','Glass, laid by hand','Chopped strand mat to suppress print-through, then \u00b145\u00b0 and 0-90\u00b0 stitched biaxial and triaxial E-glass, hand-laid and consolidated by roller against a polished female tool.'],
  ['03','Core, where it belongs','Closed-cell PVC foam in topsides, deck and sole \u2014 stiffness without weight. Below the waterline there is no core at all. An impact must never admit water into a sandwich.'],
  ['04','Structure and cure','Skin re-laminated and tabbed to stringers and bulkheads, catalyst ratio set to ambient, post-cured before fit-out. Roughly 30.6 mm of topside laminate, seven plies, nothing subcontracted.']
];

exports.LAMINATE = [
  ['NPG isophthalic gelcoat','600\u2013750 microns, twin-stage spray, controlled film build','#F2F6F7','0.60\u20130.75 mm'],
  ['Vinylester skin coat','Two plies \u2014 the osmosis barrier at the waterline','#D4DFE4','1.2 mm \u00b7 2 plies'],
  ['Chopped strand mat interface','Print-through suppression, resin-rich transition','#A9BEC8','0.9 mm \u00b7 450 gsm'],
  ['Biaxial & triaxial E-glass','\u00b145\u00b0 / 0-90\u00b0 stitched fabrics, hand-laid and consolidated','#7E9AA8','4.2 mm \u00b7 4 plies'],
  ['Closed-cell PVC foam core','Topsides, deck and sole \u2014 solid below the waterline','#B11A49','20 mm \u00b7 80 kg/m\u00b3'],
  ['Structural laminate over core','Skin re-laminated and tabbed to stringers and bulkheads','#5E7E8E','3.6 mm \u00b7 3 plies'],
  ['Isophthalic polyester matrix','Catalyst ratio set to ambient; post-cured before fit-out','#45606E','Catalyst 1.5\u20132.0%']
];

exports.COND = [
  ['droplet','Salinity','\u2248 40 ppt','Roughly 15% saltier than open ocean. Every fastening and fitting is AISI 316L or better, dissimilar metals are isolated, and anodes are sized to a twelve-month cycle.'],
  ['thermo','Sea temperature','up to 35 \u00b0C','Raw-water cooling loses margin in summer. Heat exchangers, gensets and condensers are specified one bracket up so the boat holds output in August, not just in February.'],
  ['sun','Air temperature','45 \u00b0C +','Gelcoat, adhesives and upholstery are selected for UV and thermal cycling. Dark hulls are advised against, or compensated for in the laminate schedule.'],
  ['waves','Sea state','short, steep chop','Shamal waves are close-period, not long swell. Wide beam, deadrise forward and reversed chines turn slam into lift instead of spine load.'],
  ['depth','Bathymetry','shoals & coral','Qatari cruising grounds are shallow. A 2.3\u20133.0 ft draft opens the Al Khor and Al Wakrah banks that deeper imported hulls cannot reach.'],
  ['wind','Airborne dust','frequent','Engine intakes, filtration and electronics enclosures are specified for particulate ingress, with service intervals set accordingly.'],
  ['ruler','Tidal range','\u2248 1.5\u20132.0 m','Small by ocean standards, but enough that boarding height, fender placement and haul-out windows are planned around it rather than assumed.'],
  ['shield','Marine growth','year-round','Warm water never stops fouling. Antifouling is specified for a twelve-month Gulf cycle rather than a temperate season, and running gear is coated separately.']
];

exports.PROC = [
  ['Conversation','How you intend to use her, where you keep her, who is usually aboard, and what you are unhappy about on the boat you have now. No drawings yet, and nothing to sign.'],
  ['Brief and budget','Honest numbers against honest scope. If the brief and the budget disagree, we say so at this point rather than at handover. Owner interview, use profile, berth constraints, budget envelope.'],
  ['Design freeze','General arrangement, sections, weight study, styling and interior concept, then a signed specification with scantlings and a systems schedule. Changes after this go through a variation order.'],
  ['Tooling and lay-up','Plug and mould preparation, or conditioning of an existing tool. Hull, deck and structural grid laid against a polished female tool, ply by ply, consolidated by roller. You are welcome to watch.'],
  ['Structure','Stringers, bulkheads, bonding, tabbing and fairing. The part nobody ever sees and everything else depends on.'],
  ['Systems and fit-out','Propulsion, electrical, plumbing, HVAC and electronics installed and tested. Then joinery, upholstery, hardware, paint and final finish. The long part.'],
  ['Rigging and commissioning','Engines hung, rigged and run. Systems proved dockside before she ever leaves the yard.'],
  ['Sea trial and handover','Yard trial, then owner trial with you aboard. Snags listed, fixed and re-trialled, then handover, registration support and the keys.']
];

exports.SVCS = [
  ['clock','Scheduled service','Annual haul-out, antifouling, anodes, engine service, systems check and a written report.'],
  ['bolt','Rapid repair','Same-day assessment on urgent faults; next-day start where parts allow. Tell us the boat, the symptom and the berth.'],
  ['layers','Hull & gelcoat','Impact and structural repair, osmosis treatment, gelcoat restoration, fairing and full repaint.'],
  ['prop','Engines & repower','Diagnostics, servicing, outboard and inboard work, and full repower with rigging, controls and re-trial.'],
  ['sun','Systems','Electrical, air conditioning, plumbing, steering and electronics \u2014 the faults that actually ruin a day.'],
  ['snow','Seasonal care','Pre-season commissioning, summer lay-up, storage, wash and protection programmes.'],
  ['anchor','Haul-out & berthing','Lift, pressure wash and hardstand at our own yard, cradle storage over summer, and launch and berth coordination.'],
  ['shield','Survey & valuation','Pre-purchase and insurance condition surveys on any builder\u2019s hull, with laminate readings and a written report you can act on.']
];

exports.CARE = [
  ['Essential','Owners who use the boat seasonally and manage it themselves','Once a year',
   ['Annual haul-out and inspection','Antifouling and anode replacement','Engine service coordination','Systems check and written report'], false],
  ['Signature','Year-round use, ready without arranging it','Every quarter',
   ['Everything in Essential','Quarterly attendance and detailing','Pre-season commissioning','Priority workshop slot, fixed labour rate'], true],
  ['Concierge','Larger craft, managed rather than maintained','On call',
   ['Everything in Signature','Berthing liaison and crew coordination','Trip preparation and provisioning','48-hour response, annual condition report'], false]
];

exports.WARRANTY = [
  ['Hull structure','5 years','Structural integrity of hull, deck and primary structural bonds against defects in materials and workmanship. Transferable once within the period.'],
  ['Gelcoat and finish','2 years','Against defects in application. Excludes fair wear, UV fade beyond normal, impact and chemical damage.'],
  ['Yard-built components','2 years','Joinery, fabricated stainless and aluminium, tanks, seating and yard-manufactured fittings.'],
  ['Systems installation','12 months','Workmanship of electrical, plumbing, fuel, steering and propulsion installation.'],
  ['Proprietary equipment','Per OEM','Engines, generators, electronics and air conditioning carry the manufacturer\u2019s warranty, passed through in full.']
];

exports.DISC = [
  ['boat','Leisure','Centre consoles, walkarounds, cuddy and flybridge cruisers for private owners.'],
  ['prop','Sportfishing','Live-wells, rod storage, tower options and offshore-rated tankage.'],
  ['shield','Patrol & defence','Coast guard, police and border craft built to government specification.'],
  ['layers','Houseboats','Extended-stay platforms for island and coastal cruising.'],
  ['anchor','Commercial','Crew transfer, dive support, charter and hospitality tenders.'],
  ['bolt','Refit & service','Repower, restyle, structural repair and full lifecycle care.']
];

exports.TL = [
  ['2004','Yard established in Doha\u2019s New Industrial Area. First GRP hulls delivered to Qatari owners.'],
  ['2008\u20132012','Range extended through the 29 to 40 ft leisure and sportfishing segment.'],
  ['2012\u20132018','First custom government commissions \u2014 coast guard, patrol and agency craft.'],
  ['2018\u20132022','Engineering and management capability deepened for international specification standards.'],
  ['2023\u20132025','Bespoke programme formalised. Qatari-built craft at the inaugural Qatar Boat Show.'],
  ['2026','500+ hulls delivered. The 44 and 52 join the range; commissions open to 60 ft.']
];

exports.GAL = [
  ['img/g3.jpg','Halul 40 at the Pearl after dark','Fleet'],
  ['img/g5.jpg','Halul 36 running off Lusail','On the water'],
  ['img/g1.jpg','Halul 44 alongside at Old Doha Port','Fleet'],
  ['img/g9.jpg','The 52 on show under Halul colours','Fleet'],
  ['img/g4.jpg','Teak sole and open cockpit on the 38','Detail'],
  ['img/g10.jpg','Enclosed pilothouse running offshore','On the water'],
  ['img/g7.jpg','Halul 33 from above, twin outboards','On the water'],
  ['img/g6.jpg','Underwater lighting at the marina','Detail'],
  ['img/g8.jpg','Alongside at the marina, early evening','Detail'],
  ['img/g2.jpg','Glass-bridge helm with twin displays','Detail'],
  ['img/w-helm.jpg','Twin displays still tight after eight Gulf summers','Detail'],
  ['img/w-cabin.jpg','Interior joinery, built in-house','Detail'],
  ['img/w-marina.jpg','The yard\u2019s own berths, New Industrial Area','The yard'],
  ['img/w-night.jpg','Evening at anchor','On the water'],
  ['img/w-36.jpg','Halul 36 under way','On the water'],
  ['img/w-52.jpg','The 52 at rest','Fleet'],
  ['img/t-33.jpg','Halul 33 on the banks','On the water'],
  ['img/t-52.jpg','Walkaround deck on the flagship','Detail']
];

exports.ICON = {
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
  anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V22M5 12H3a9 9 0 0 0 18 0h-2M8 11h8"/>',
  boat:'<path d="M3 17h18l-2 4H5zM5 17V8l7-5 7 5v9"/><path d="M12 3v14"/>',
  doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 14h6M9 17h4"/>'
};

/* bespoke line icons for the eight build stages — drawn on scroll */
exports.STAGE_ICON = [
  /* 01 conversation  */ '<path d="M5 14a5 5 0 0 1 5-5h16a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5H15l-7 6v-6a3 3 0 0 1-3-3z"/><path d="M34 17h4a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5v6l-7-6h-6"/>',
  /* 02 brief+budget  */ '<path d="M9 6h17l8 8v20a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z"/><path d="M26 6v8h8"/><path d="M12 22h13M12 28h9"/><circle cx="36" cy="34" r="8"/><path d="M36 30v8M33.5 32.5h5M33.5 35.5h5"/>',
  /* 03 design freeze */ '<path d="M6 38c9 0 11-24 18-24s9 24 18 24"/><path d="M14 8v16M34 8v16"/><path d="M10 8h8M30 8h8"/><path d="M14 16h20"/>',
  /* 04 tooling       */ '<path d="M5 36c0-13 8-22 19-22s19 9 19 22"/><rect x="13" y="4" width="22" height="7" rx="3.5"/><path d="M24 11v5"/><path d="M5 40h38"/>',
  /* 05 structure     */ '<path d="M6 10v15c0 8 8 15 18 15s18-7 18-15V10"/><path d="M13 12v14M24 12v22M35 12v14"/><path d="M6 10h36"/>',
  /* 06 systems       */ '<circle cx="24" cy="24" r="13"/><path d="M24 15v9l6.5 4"/><path d="M24 4v5M24 39v5M4 24h5M39 24h5M10 10l3.5 3.5M34.5 34.5L38 38M38 10l-3.5 3.5M13.5 34.5L10 38"/>',
  /* 07 rigging       */ '<circle cx="24" cy="24" r="4.5"/><path d="M24 19.5c0-9 2.5-15.5 7-15.5s4 9-2.5 13M28.5 24c9 0 15.5 2.5 15.5 7s-9 4-13-2.5M24 28.5c0 9-2.5 15.5-7 15.5s-4-9 2.5-13M19.5 24c-9 0-15.5-2.5-15.5-7s9-4 13 2.5"/>',
  /* 08 sea trial     */ '<path d="M10 28V14l14-9 14 9v14"/><path d="M6 30h36l-5 9H11z"/><path d="M3 44c4.5 0 4.5-3 9-3s4.5 3 9 3 4.5-3 9-3 4.5 3 9 3"/><path d="M24 12v9"/>'
];

/* a short "what you get" line per stage */
exports.STAGE_OUT = [
  'No drawings. No deposit.',
  'A written scope and an honest number.',
  'A signed specification.',
  'A hull you can walk around.',
  'The part nobody sees.',
  'Systems proved, not promised.',
  'Engines run dockside.',
  'Keys, papers and a snag list closed.'
];
