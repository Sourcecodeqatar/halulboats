# -*- coding: utf-8 -*-
"""Halul Boats — Company Profile 2027. Dark, illustrated, A4."""
import sys; sys.path.insert(0, '/home/claude/profile/lib')
import art
from art import hull, topside, engines, swells

BR='#C9A86A'        # bronze on ink
CR='#B11A49'        # brand crimson — hull stripe and logo only
PAPER='#F4F1EA'

def page(cls, inner, foot=None, head=None):
    h = f'<div class="rh"><img src="img/logo-light.png" alt=""><span>{head}</span></div>' if head else ''
    f = f'<div class="rf"><span>HB/CP/2027</span><span>Page <b>{foot}</b></span></div>' if foot else ''
    return f'<section class="page {cls}">{h}<div class="pad">{inner}</div>{f}</section>\n'

def eyebrow(t): return f'<p class="eyebrow">{t}</p>'
def rule():     return '<div class="rule"></div>'

# ───────────────────────── illustrations ─────────────────────────
def art_cover():
    return f'''<svg class="fig" viewBox="0 0 1000 950" preserveAspectRatio="xMidYMid meet">
  <defs><linearGradient id="cs" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0C1419"/><stop offset=".48" stop-color="#132530"/>
    <stop offset="1" stop-color="#0A141A"/></linearGradient></defs>
  <rect width="1000" height="950" fill="url(#cs)"/>
  <g opacity=".45">{swells(1000, 430, 3, (.12,.09,.06))}</g>
  <g transform="translate(112 392) scale(1.48)">
    {hull(1.0)}{topside('hardtop', 230, 74)}{engines(3, 0, 80)}
  </g>
  <g opacity=".9">{swells(1000, 604, 3, (.20,.14,.09))}</g>
  <path d="M0,648 C170,634 300,656 470,648 C640,640 800,624 1000,638 L1000,950 L0,950 Z" fill="#0A151C"/>
  <path d="M0,648 C170,634 300,656 470,648 C640,640 800,624 1000,638"
        fill="none" stroke="rgba(201,168,106,.30)" stroke-width="1.6"/>
  <path d="M0,722 C190,710 320,732 500,722 C680,712 840,698 1000,712 L1000,950 L0,950 Z" fill="#081119"/>
  <path d="M0,722 C190,710 320,732 500,722 C680,712 840,698 1000,712"
        fill="none" stroke="rgba(233,226,212,.07)" stroke-width="1.3"/>
  {swells(1000, 806, 2, (.05,.035))}
</svg>'''

def art_heritage():
    """Dhow silhouette resolving into a modern hull — heritage to precision."""
    return f'''<svg class="fig" viewBox="0 0 1000 230">
  <rect width="1000" height="230" fill="none"/>
  <!-- dhow, left -->
  <g transform="translate(40 40)" opacity=".62">
    <path d="M0,118 C40,104 150,92 250,86 C268,85 276,90 282,98 C250,138 150,160 60,154 C30,152 8,138 0,118 Z"
          fill="none" stroke="rgba(233,226,212,.40)" stroke-width="1.5"/>
    <path d="M150,86 L138,4" stroke="rgba(233,226,212,.40)" stroke-width="1.5"/>
    <path d="M138,10 C184,34 206,58 214,84 L146,84 Z" fill="rgba(233,226,212,.10)" stroke="rgba(233,226,212,.34)" stroke-width="1.3"/>
    <path d="M282,98 l14,-22" stroke="rgba(233,226,212,.40)" stroke-width="1.5"/>
  </g>
  <!-- transition ticks -->
  <g stroke="rgba(201,168,106,.42)" stroke-width="1.2">
    <path d="M372,126 h16 M402,126 h16 M432,126 h16 M462,126 h16 M492,126 h16"/>
  </g>
  <!-- modern hull, right -->
  <g transform="translate(540 52) scale(.78)">
    {art.hull(1.0, fill='#172931', stroke='#445C66')}
    {art.topside('hardtop', 230, 74, fill='#172931', stroke='#445C66')}
    {art.engines(2, 0, 80, fill='#14222A', stroke='#445C66')}
  </g>
  <text x="40" y="212" fill="#8D9BA1" font-family="Inter" font-size="11" letter-spacing="3">PEARLING DHOW &#183; TIMBER, ORAL CRAFT</text>
  <text x="960" y="212" fill="{BR}" font-family="Inter" font-size="11" letter-spacing="3" text-anchor="end">GRP COMPOSITE &#183; ENGINEERED SCHEDULE</text>
</svg>'''

def art_fleet():
    """Six hulls drawn to relative scale, on a common baseline rail."""
    rows=[('33',0.635),('36',0.692),('38',0.731),('40',0.769),('44',0.846),('52',1.0)]
    SC=0.55          # master scale
    out=[]; y=10
    for name,k in rows:
        s_ = k*SC
        hgt = 150*s_                      # drawn hull box is ~150 tall
        out.append(
          f'<g transform="translate(104 {y:.0f}) scale({s_:.3f})">'
          f'{hull(1.0, fill="#16282F", stroke="#44606B", sw=2.2)}'
          f'{topside("pilot" if name=="52" else "hardtop", 230, 74, fill="#16282F", stroke="#44606B")}'
          f'{engines(2 if name in ("33","36","38") else (3 if name=="40" else 4), 0, 80, fill="#13212A", stroke="#44606B")}'
          f'</g>'
          f'<text x="86" y="{y+hgt*0.62:.0f}" fill="{PAPER}" font-family="Cormorant Garamond" '
          f'font-size="20" text-anchor="end">{name}</text>'
          f'<text x="{104+520*s_+14:.0f}" y="{y+hgt*0.62:.0f}" fill="#8D9BA1" font-family="Inter" '
          f'font-size="10" letter-spacing="1.8">{name} FT</text>')
        y += hgt*0.80 + 8
    return (f'<svg class="fig" viewBox="0 0 470 {y+6:.0f}">'
            f'<path d="M104,4 V{y-4:.0f}" stroke="rgba(233,226,212,.12)" stroke-width="1"/>'
            f'{"".join(out)}</svg>')

def art_laminate():
    """Cross-section through the laminate, outside in. Fixed label pitch."""
    layers=[('NPG isophthalic gelcoat','600\u2013750 microns, twin-stage spray','#E9EEF0',7),
            ('Vinylester skin coat','Two plies \u2014 the osmosis barrier','#C3D2D8',11),
            ('Chopped strand mat','Print-through suppression','#9FB4BE',9),
            ('Biaxial & triaxial E-glass','\u00b145\u00b0 / 0-90\u00b0 stitched, hand-laid','#73909E',24),
            ('Closed-cell PVC foam core','Topsides and deck \u2014 solid below the waterline',CR,56),
            ('Structural laminate over core','Re-laminated, tabbed to stringers','#55737F',21),
            ('Isophthalic polyester matrix','Catalyst set to ambient; post-cured','#3E5B67',12)]
    PITCH=40; BARX=0; BARW=188
    total=sum(h for *_,h in layers)+ (len(layers)-1)*3
    H=max(total, PITCH*len(layers))
    top=(H-total)/2
    bars=[]; labels=[]; y=top
    for i,(t,sub,c,h) in enumerate(layers):
        bars.append(f'<rect x="{BARX}" y="{y:.1f}" width="{BARW}" height="{h}" fill="{c}"/>')
        ly = PITCH*i + PITCH/2
        mid = y + h/2
        labels.append(
          f'<path d="M{BARW+6},{mid:.1f} H{BARW+26} L{BARW+44},{ly:.1f} H{BARW+58}" '
          f'fill="none" stroke="rgba(201,168,106,.42)" stroke-width="1"/>'
          f'<text x="{BARW+70}" y="{ly-3:.1f}" fill="{PAPER}" font-family="Cormorant Garamond" font-size="19">{t}</text>'
          f'<text x="{BARW+70}" y="{ly+12:.1f}" fill="#8D9BA1" font-family="Inter" font-size="10.5">{sub}</text>')
        y += h+3
    return (f'<svg class="fig" viewBox="0 0 640 {H+30:.0f}">'
            f'<g transform="translate(0 6)">{"".join(bars)}{"".join(labels)}</g>'
            f'<text x="0" y="{H+24:.0f}" fill="#8D9BA1" font-family="Inter" font-size="9" '
            f'letter-spacing="2.6">OUTSIDE \u2192 IN \u00b7 \u2248 30.6 MM TOTAL</text></svg>')

def art_section():
    """Deep-V midship section."""
    return f'''<svg class="fig" viewBox="0 0 1000 330">
  <defs><marker id="a2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
    <path d="M0,0 L7,3.5 L0,7z" fill="#7C8C93"/></marker></defs>
  <path d="M60,196 H940" stroke="{CR}" stroke-width="1.2" stroke-dasharray="8 6"/>
  <text x="60" y="186" fill="{CR}" font-family="Inter" font-size="10.5" letter-spacing="2.6">DESIGN WATERLINE</text>
  <path d="M230,112 L230,196 L500,276 L770,196 L770,112" fill="#16282F" stroke="#4A636E" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M230,112 L770,112" stroke="#4A636E" stroke-width="1.8"/>
  <path d="M230,196 l-28,-12 M770,196 l28,-12" stroke="#4A636E" stroke-width="2.2"/>
  <text x="150" y="178" fill="#8D9BA1" font-family="Inter" font-size="10">CHINE</text>
  <path d="M318,232 l-20,-9 M372,252 l-20,-9 M682,232 l20,-9 M628,252 l20,-9" stroke="#4A636E" stroke-width="1.7"/>
  <path d="M500,276 L604,243" stroke="{BR}" stroke-width="1.3"/>
  <path d="M500,276 H604" stroke="{BR}" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="560" y="270" fill="{BR}" font-family="Inter" font-size="10.5">20&#176;&#8211;24&#176; DEADRISE</text>
  <path d="M230,80 H770" stroke="#7C8C93" stroke-width="1" marker-start="url(#a2)" marker-end="url(#a2)"/>
  <text x="500" y="70" fill="#A9B6BB" font-family="Inter" font-size="11" text-anchor="middle" letter-spacing="2">BEAM 11.0 &#8211; 11.5 FT</text>
  <path d="M846,196 V276" stroke="#7C8C93" stroke-width="1" marker-start="url(#a2)" marker-end="url(#a2)"/>
  <text x="860" y="240" fill="#A9B6BB" font-family="Inter" font-size="11" letter-spacing="2">DRAFT 2.3&#8211;3.0 FT</text>
</svg>'''

def art_journey():
    """The hull completing across eight stages."""
    st=['Brief','Design','Freeze','Tooling','Lamination','Systems','Fit-out','Sea trial']
    cells=[]
    for i,name in enumerate(st):
        x=(i%4)*250; y=(i//4)*168
        prog=(i+1)/8
        cells.append(f'''<g transform="translate({x} {y})">
          <path d="M0,0 H232" stroke="rgba(233,226,212,.14)" stroke-width="1"/>
          <text x="0" y="22" fill="{BR}" font-family="Inter" font-size="10" letter-spacing="2.6">0{i+1}</text>
          <text x="0" y="48" fill="{PAPER}" font-family="Cormorant Garamond" font-size="21">{name}</text>
          <g transform="translate(0 62) scale(.34)" opacity="{0.22+prog*0.78:.2f}">
            {art.hull(1.0, fill='#16282F' if prog>0.45 else 'none', stroke='#4A636E', stripe=prog>0.85, sw=3.6)}
            {art.topside('hardtop', 230, 74, fill='#16282F', stroke='#4A636E') if prog>0.70 else ''}
            {art.engines(2, 0, 80, fill='#13212A', stroke='#4A636E') if prog>0.82 else ''}
          </g>
        </g>''')
    return f'<svg class="fig" viewBox="0 0 1000 330">{"".join(cells)}</svg>'

def art_gulf():
    """Temperature and sea-state profile."""
    return f'''<svg class="fig" viewBox="0 0 1000 200">
  <text x="0" y="14" fill="#8D9BA1" font-family="Inter" font-size="10" letter-spacing="2.6">AIR 45&#176;C +</text>
  <path d="M0,30 H1000" stroke="rgba(201,168,106,.34)" stroke-width="1" stroke-dasharray="4 5"/>
  <g opacity=".9">{art.swells(1000, 96, 3, (.26,.18,.12))}</g>
  <path d="M0,96 C150,82 250,108 420,100 C590,92 720,78 1000,92 L1000,200 L0,200 Z" fill="#102028"/>
  <path d="M0,96 C150,82 250,108 420,100 C590,92 720,78 1000,92"
        fill="none" stroke="rgba(201,168,106,.42)" stroke-width="1.4"/>
  <text x="0" y="128" fill="#8D9BA1" font-family="Inter" font-size="10" letter-spacing="2.6">SEA 35&#176;C &#183; 40 PPT</text>
  <path d="M0,168 C120,162 200,176 340,170 C480,164 600,154 1000,166" fill="none"
        stroke="rgba(233,226,212,.16)" stroke-width="1.2" stroke-dasharray="3 4"/>
  <text x="0" y="192" fill="#8D9BA1" font-family="Inter" font-size="10" letter-spacing="2.6">SEABED &#183; SHOALS &amp; CORAL, 2.3&#8211;3.0 FT DRAFT</text>
  <g stroke="rgba(201,168,106,.5)" stroke-width="1.1">
    <path d="M900,30 V92" marker-end=""/><path d="M896,86 l4,6 l4,-6"/><path d="M896,36 l4,-6 l4,6"/>
  </g>
  <text x="912" y="64" fill="{BR}" font-family="Inter" font-size="10" letter-spacing="2">THERMAL LOAD</text>
</svg>'''

def art_closing():
    return f'''<svg class="sea" viewBox="0 0 1000 300" preserveAspectRatio="none">
  <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0E1619"/><stop offset="1" stop-color="#112630"/></linearGradient></defs>
  <rect width="1000" height="300" fill="url(#sg)"/>
  <g transform="translate(330 96) scale(.76)">
    {art.hull(1.0)}{art.topside('hardtop', 230, 74)}{art.engines(2, 0, 80)}
  </g>
  <path d="M0,176 C130,162 210,190 340,184 C470,178 560,158 700,170 C820,180 900,192 1000,180 L1000,300 L0,300 Z" fill="#0C1D25"/>
  <path d="M0,176 C130,162 210,190 340,184 C470,178 560,158 700,170 C820,180 900,192 1000,180"
        fill="none" stroke="rgba(201,168,106,.34)" stroke-width="1.5"/>
  <path d="M0,214 C140,202 230,228 370,220 C510,212 610,196 760,208 C870,217 930,226 1000,218 L1000,300 L0,300 Z" fill="#0A1820"/>
  <path d="M0,214 C140,202 230,228 370,220 C510,212 610,196 760,208 C870,217 930,226 1000,218"
        fill="none" stroke="rgba(233,226,212,.10)" stroke-width="1.3"/>
  <path d="M0,254 C150,244 250,268 400,260 C550,252 650,238 800,250 C890,257 950,264 1000,258 L1000,300 L0,300 Z" fill="#081319"/>
</svg>'''

# ═══════════════════════════ document ═══════════════════════════
CSS = '''
@page { size:A4; margin:0 }
:root{
  --ink:#0E1619; --sea:#13272F; --panel:#121F25;
  --paper:#F4F1EA; --body:#BCC8CD; --mist:#8D9BA1; --steel:#6E7F87;
  --rule:rgba(233,226,212,.14); --rule-s:rgba(233,226,212,.085);
  --bronze:#C9A86A; --crimson:#B11A49;
  --d:"Cormorant Garamond",Georgia,serif; --b:"Inter",system-ui,sans-serif;
  --pad:19mm;
}
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;padding:0;background:#6d6d6d}
body{font-family:var(--b);color:var(--body);font-size:8.6pt;line-height:1.66;font-weight:300;
  -webkit-font-smoothing:antialiased}
.page{position:relative;width:210mm;height:297mm;background:var(--ink);overflow:hidden;
  page-break-after:always;break-after:page}
.page:last-child{page-break-after:auto;break-after:auto}
.pad{position:absolute;inset:20mm var(--pad) 17mm}
.rh{position:absolute;top:10mm;left:var(--pad);right:var(--pad);display:flex;
  justify-content:space-between;align-items:center;font-size:5.4pt;letter-spacing:.3em;
  text-transform:uppercase;color:var(--steel)}
.rh img{height:5mm;width:auto}
.rf{position:absolute;bottom:9mm;left:var(--pad);right:var(--pad);display:flex;
  justify-content:space-between;font-size:5.4pt;letter-spacing:.28em;text-transform:uppercase;color:var(--steel)}
.rf b{color:var(--paper);font-weight:500}

h1,h2,h3{margin:0;color:var(--paper);font-family:var(--d);font-weight:300;letter-spacing:-.008em}
h2{font-size:29pt;line-height:1.05}
h3{font-size:17pt;line-height:1.16;font-weight:400}
h4{margin:0;color:var(--paper);font-family:var(--b);font-weight:500;font-size:8.5pt}
p{margin:0 0 3.6mm}
p:last-child{margin-bottom:0}
.eyebrow{display:block;margin:0 0 5mm;font-size:5.5pt;letter-spacing:.34em;
  text-transform:uppercase;color:var(--bronze);font-weight:500}
.lede{font-family:var(--d);font-size:14pt;line-height:1.4;color:var(--paper);font-weight:300}
.rule{height:.22mm;background:var(--rule);margin:5mm 0 6mm}
.fine{font-size:6.5pt;color:var(--steel);line-height:1.5}
.fig{width:100%;height:auto;display:block}

/* cover */
.cover .art{position:absolute;inset:0 0 33% 0;overflow:hidden}
.cover .art svg{width:100%;height:100%;display:block}
.cover .lg{position:absolute;top:var(--pad);left:var(--pad);height:12mm;z-index:2}
.cover .tag{position:absolute;top:calc(var(--pad) + 3mm);right:var(--pad);z-index:2;font-size:5.5pt;
  letter-spacing:.34em;text-transform:uppercase;color:#C9C2B3}
.cover .band{position:absolute;left:var(--pad);right:var(--pad);bottom:33%;height:.3mm;background:var(--bronze);opacity:.8}
.cover .panel{position:absolute;left:0;right:0;bottom:0;height:33%;padding:13mm var(--pad);
  display:flex;flex-direction:column}
.cover h1{font-size:39pt;font-weight:300;line-height:1.04;color:var(--paper)}
.cover h1 em{font-style:italic;color:var(--bronze);display:block}
.cover .sub{margin-top:7mm;max-width:116mm;color:var(--mist);font-size:8.8pt;line-height:1.68}
.cover .meta{margin-top:auto;padding-top:6mm;border-top:.2mm solid var(--rule);display:flex;
  justify-content:space-between;font-size:5.4pt;letter-spacing:.3em;text-transform:uppercase;color:var(--steel)}

/* divider */
.dv .pad{display:flex;flex-direction:column;justify-content:center}
.dv .no{font-family:var(--d);font-size:15pt;letter-spacing:.3em;color:var(--bronze)}
.dv h2{font-size:33pt;margin-top:7mm}
.dv p{margin-top:6mm;max-width:118mm;color:var(--mist);font-size:9pt;line-height:1.68}
.dv .art{margin-top:11mm}
.dv .idx{margin-top:10mm;padding-top:5mm;border-top:.2mm solid var(--rule);display:grid;gap:3mm}
.dv .idx span{display:flex;gap:4mm;font-size:5.8pt;letter-spacing:.24em;text-transform:uppercase;color:var(--mist)}
.dv .idx b{color:var(--bronze);font-weight:500}

/* stats */
.stats{display:grid;grid-template-columns:repeat(4,1fr);border-top:.22mm solid var(--rule);
  border-bottom:.22mm solid var(--rule-s)}
.stats>div{padding:6mm 5mm 6mm 0}
.stats>div+div{padding-left:6mm;border-left:.22mm solid var(--rule-s)}
.stats b{display:block;font-family:var(--d);font-weight:300;font-size:30pt;line-height:1;color:var(--paper)}
.stats span{display:block;margin-top:3mm;font-size:5.4pt;letter-spacing:.3em;
  text-transform:uppercase;color:var(--mist)}

/* hairline grids */
.grid{display:grid;border-top:.22mm solid var(--rule)}
.g2{grid-template-columns:repeat(2,1fr)}.g3{grid-template-columns:repeat(3,1fr)}
.g4{grid-template-columns:repeat(4,1fr)}
.card{padding:5.4mm 6mm 5.8mm 0;border-bottom:.22mm solid var(--rule-s)}
.g2>.card:nth-child(2n),.g3>.card:nth-child(3n+2),.g3>.card:nth-child(3n),
.g4>.card:nth-child(4n+2),.g4>.card:nth-child(4n+3),.g4>.card:nth-child(4n){
  padding-left:6mm;border-left:.22mm solid var(--rule-s)}
.card h4{margin:0 0 2.2mm;font-size:8.7pt}
.card p{font-size:7.5pt;line-height:1.58;color:var(--mist);margin:0}
.card .val{display:block;font-family:var(--d);font-weight:400;font-size:18pt;color:var(--paper);
  margin:1mm 0 2.4mm;line-height:1.1}
.card .lbl{display:block;font-size:5.4pt;letter-spacing:.3em;text-transform:uppercase;color:var(--steel);font-weight:500}
.card .ic{display:block;width:7mm;height:7mm;margin-bottom:3.4mm}
.card .ic svg{width:100%;height:100%;fill:none;stroke:var(--bronze);stroke-width:1.1;
  stroke-linecap:round;stroke-linejoin:round}

.facts{display:grid;grid-template-columns:repeat(2,1fr);border-top:.22mm solid var(--rule)}
.facts>div{padding:4.6mm 6mm 4.8mm 0;border-bottom:.22mm solid var(--rule-s)}
.facts>div:nth-child(2n){padding-left:6mm;border-left:.22mm solid var(--rule-s)}
.facts dt{font-size:5.4pt;letter-spacing:.3em;text-transform:uppercase;color:var(--steel);
  margin:0 0 2.2mm;font-weight:500}
.facts dd{margin:0;font-family:var(--d);font-size:13pt;color:var(--paper);font-weight:400;line-height:1.24}
.facts dd small{display:block;font-family:var(--b);font-weight:300;font-size:7.1pt;color:var(--mist);
  margin-top:1.8mm;line-height:1.5}

table{width:100%;border-collapse:collapse;font-size:7.7pt;font-weight:300}
thead th{color:var(--steel);font-weight:500;font-size:5.4pt;letter-spacing:.3em;text-transform:uppercase;
  text-align:left;padding:0 4mm 3mm 0;border-bottom:.22mm solid var(--rule)}
tbody td,tbody th{padding:3.8mm 4mm 3.8mm 0;border-bottom:.22mm solid var(--rule-s);
  text-align:left;vertical-align:top}
tbody th{font-family:var(--d);font-weight:400;font-size:13pt;color:var(--paper);white-space:nowrap}
td.num{font-size:7.5pt;white-space:nowrap;color:var(--body)}
td.acc{color:var(--bronze);font-size:7.3pt;white-space:nowrap;font-weight:500;letter-spacing:.08em}

.pull{margin:0;padding:9mm 10mm;background:var(--sea)}
.pull span{display:block;font-family:var(--d);font-weight:300;font-style:italic;font-size:18pt;
  line-height:1.34;color:var(--paper)}
.pull cite{display:block;margin-top:5mm;font-family:var(--b);font-style:normal;font-size:5.4pt;
  letter-spacing:.3em;text-transform:uppercase;color:var(--bronze);font-weight:500}

.note{display:block;padding:6mm 0 0;border-top:.22mm solid var(--rule)}
.note h4{font-family:var(--d);font-size:13pt;font-weight:400;margin:0 0 2.4mm}
.note p{font-size:7.7pt;line-height:1.62;color:var(--body);margin:0;max-width:150mm}

.toc__s{display:flex;align-items:baseline;gap:5mm;padding:3.6mm 0 1.6mm;border-bottom:.22mm solid var(--rule)}
.toc__s b{font-size:5.4pt;letter-spacing:.3em;text-transform:uppercase;color:var(--bronze);font-weight:500}
.toc__s h4{font-family:var(--d);font-size:13pt;font-weight:400}
.toc__s em{margin-left:auto;font-style:normal;font-family:var(--d);font-size:12pt;color:var(--paper)}
.toc__r{display:flex;align-items:baseline;gap:3mm;padding:1.7mm 0;border-bottom:.22mm solid var(--rule-s);
  font-size:7.9pt;color:var(--body)}
.toc__r em{margin-left:auto;font-style:normal;font-size:7pt;color:var(--steel)}

.proc{counter-reset:p;display:grid;grid-template-columns:repeat(2,1fr);border-top:.22mm solid var(--rule)}
.proc>div{position:relative;padding:4.4mm 6mm 4.8mm 11mm;border-bottom:.22mm solid var(--rule-s)}
.proc>div:nth-child(2n){border-left:.22mm solid var(--rule-s);padding-left:17mm}
.proc>div::before{counter-increment:p;content:"0" counter(p);position:absolute;left:0;top:4.8mm;
  font-size:6pt;letter-spacing:.22em;color:var(--bronze);font-weight:500}
.proc>div:nth-child(2n)::before{left:6mm}
.proc h4{font-family:var(--d);font-size:12pt;font-weight:400;margin:0 0 1.8mm}
.proc p{font-size:7.3pt;line-height:1.54;color:var(--mist);margin:0}

.closing .in{position:absolute;inset:var(--pad) var(--pad) 0;display:flex;flex-direction:column}
.closing h2{font-size:31pt}
.closing .why{display:grid;grid-template-columns:1fr 1fr;margin-top:11mm;border-top:.22mm solid var(--rule)}
.closing .why>div{padding:6mm 7mm 6mm 0;border-bottom:.22mm solid var(--rule-s)}
.closing .why>div:nth-child(2n){padding-left:7mm;border-left:.22mm solid var(--rule-s)}
.closing .why>div:last-child{grid-column:1/-1;padding-left:0;border-left:0}
.closing .why b{display:block;font-size:5.5pt;letter-spacing:.3em;text-transform:uppercase;
  color:var(--bronze);font-weight:500}
.closing .why p{margin:3mm 0 0;font-size:8.5pt;line-height:1.62;color:var(--body)}
.closing .cx{margin-top:10mm;display:grid;grid-template-columns:repeat(3,1fr);gap:6mm}
.closing .cx b{display:block;font-size:5.4pt;letter-spacing:.3em;text-transform:uppercase;color:var(--steel);font-weight:500}
.closing .cx p{margin:2.4mm 0 0;font-family:var(--d);font-size:13pt;color:var(--paper);font-weight:400;line-height:1.34}
.closing .sea{position:absolute;left:0;right:0;bottom:0;width:100%;display:block}
.closing .sig{position:absolute;left:var(--pad);bottom:8mm;z-index:2;font-size:5.4pt;
  letter-spacing:.3em;text-transform:uppercase;color:var(--steel)}
.mt4{margin-top:5mm}.mt5{margin-top:7mm}.mt6{margin-top:9mm}.mt7{margin-top:11mm}
.two{display:grid;grid-template-columns:1fr 1fr;gap:9mm}
'''

ICON = {
 'rule':'<path d="M3 15.5 15.5 3 21 8.5 8.5 21z"/><path d="M7 14l2 2M10 11l2 2M13 8l2 2"/>',
 'layers':'<path d="M12 3 3 7.5 12 12l9-4.5z"/><path d="M3 12.5 12 17l9-4.5M3 17 12 21.5 21 17"/>',
 'shed':'<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/>',
 'joinery':'<path d="M3 21V10l9-6 9 6v11z"/><path d="M9 21v-7h6v7M3 13h18"/>',
 'bolt':'<path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12z"/>',
 'check':'<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.4 2.4 4.6-5"/>'}
def ic(k): return f'<span class="ic"><svg viewBox="0 0 24 24">{ICON[k]}</svg></span>'

P=[]
# 01 cover
P.append(f'''<section class="page cover">
  <div class="art">{art_cover()}</div>
  <div class="band"></div>
  <img class="lg" src="img/logo-light.png" alt="Halul Boats">
  <span class="tag">Company Profile 2027</span>
  <div class="panel">
    <h1>Built in Doha.<em>Built for this sea.</em></h1>
    <p class="sub">Twenty-three years, five hundred hulls and sixty government builds from one yard
      in the New Industrial Area &mdash; designed, laminated, rigged, commissioned and serviced
      under a single roof.</p>
    <div class="meta"><span>Halul Boats &middot; State of Qatar</span><span>Edition 2027</span></div>
  </div>
</section>
''')

# 02 opening
P.append(page('', f'''{eyebrow('The argument, in short')}
<h2>One yard in Doha that<br>still answers the telephone.</h2>{rule()}
<div class="two">
  <div><p class="lede">Halul Boats designs, builds, commissions and services boats in the State
    of Qatar. Not an importer, not an assembler &mdash; a boat builder, with a permanent facility,
    a permanent crew and an unbroken trading record since 2004.</p></div>
  <div><p>Everything that determines whether a boat is good happens under one roof: design and
    lofting, mould preparation, lamination, structural bonding, fairing, systems installation,
    joinery, upholstery, paint and commissioning. Nothing structural is subcontracted.</p>
    <p>Where the hull is laminated by one company, the interior fitted by another and the systems
    by a third, no single party owns the result. At Halul, the yard that laid the first ply is
    the yard that answers the warranty call.</p></div>
</div>
<div class="stats mt6">
  <div><b>23</b><span>Years building</span></div>
  <div><b>500+</b><span>Hulls delivered</span></div>
  <div><b>60</b><span>Government builds</span></div>
  <div><b>100%</b><span>Qatari owned</span></div>
</div>
<div class="mt6">{eyebrow('Contents')}
  <div class="toc">
    <div class="toc__s"><b>One</b><h4>The company</h4><em>03</em></div>
    <div class="toc__r">Heritage and milestones<em>05</em></div>
    <div class="toc__r">The yard and the crew<em>06</em></div>
    <div class="toc__s"><b>Two</b><h4>Craft and engineering</h4><em>07</em></div>
    <div class="toc__r">Hull design philosophy<em>08</em></div>
    <div class="toc__r">The laminate, outside in<em>09</em></div>
    <div class="toc__r">Engineered for the Arabian Gulf<em>10</em></div>
    <div class="toc__s"><b>Three</b><h4>The fleet</h4><em>11</em></div>
    <div class="toc__s"><b>Four</b><h4>Build, service and care</h4><em>13</em></div>
    <div class="toc__s"><b>Five</b><h4>Why Halul, and how to begin</h4><em>15</em></div>
  </div>
</div>''', '02', 'Company Profile 2027'))

# 03 divider one
P.append(page('dv', f'''<span class="no">01</span>
<h2>The company</h2>
<p>Twenty-three years, one site, and a crew that has faired several hundred hulls before the one
  in front of them.</p>
<div class="art">{art_heritage()}</div>
<div class="idx">
  <span><b>04</b> Who we are, and what is under the roof</span>
  <span><b>05</b> Heritage and milestones</span>
  <span><b>06</b> The yard and the crew</span>
</div>'''))

# 04 who we are
P.append(page('', f'''{eyebrow('Who we are')}
<h2>A boat builder, not an<br>assembler and not an importer.</h2>{rule()}
<p class="lede">Hulls are laminated on site, fitted out on site and commissioned on site. The
  people who laid the first ply are the people who hand over the keys.</p>
<div class="facts mt6">
  <div><dt>Legal name</dt><dd>Halul Boats<small>Boat manufacturing</small></dd></div>
  <div><dt>Established</dt><dd>2004<small>Twenty-three years of continuous operation</small></dd></div>
  <div><dt>Ownership</dt><dd>100% Qatari owned</dd></div>
  <div><dt>Principal facility</dt><dd>New Industrial Area, Doha<small>Design, lofting, moulding, lamination, fit-out, finishing</small></dd></div>
  <div><dt>Additional presence</dt><dd>Al Wakrah &middot; Al Rayyan</dd></div>
  <div><dt>Build range</dt><dd>12 ft to 60 ft LOA<small>GRP composite construction</small></dd></div>
  <div><dt>Markets served</dt><dd>Qatar and the wider GCC<small>Export supported through Qatar Development Bank&rsquo;s exporter programme</small></dd></div>
  <div><dt>Delivered to date</dt><dd>500+ hulls<small>Including 60 custom government projects</small></dd></div>
</div>
<div class="grid g3 mt6">
  <div class="card"><span class="lbl">Under one roof</span><span class="val">11 disciplines</span>
    <p>Design, lofting, moulds, lamination, bonding, fairing, systems, joinery, upholstery, paint and commissioning.</p></div>
  <div class="card"><span class="lbl">Subcontracted</span><span class="val">Nothing structural</span>
    <p>The yard that laid the first ply is the yard that answers the warranty call.</p></div>
  <div class="card"><span class="lbl">Clients</span><span class="val">Private &amp; state</span>
    <p>Private owners and government agencies, built by the same crew to the same acceptance standard.</p></div>
</div>
<div class="note mt6"><h4>Why single-source construction matters</h4>
  <p>Where lamination, fit-out and systems are split across three companies, no single party owns
  the outcome and a defect becomes a negotiation. A yard that performs all three carries the whole
  result, which is why the warranty is written the way it is.</p></div>''', '04', 'Section One &middot; The company'))

# 05 heritage
P.append(page('', f'''{eyebrow('Heritage')}
<h2>From pearling dhow<br>to precision craft.</h2>{rule()}
<div class="two">
  <div><p>Qatar did not learn boatbuilding recently. For most of its history the peninsula&rsquo;s
    economy was carried on wooden hulls &mdash; the pearling fleets that worked the banks toward
    Bahrain, the trading dhows along the Gulf littoral, the fishing sambuks that fed the coastal
    towns. The craft was oral, generational and unforgiving.</p></div>
  <div><p>What changed in the late twentieth century was material, not mindset. Glass-reinforced
    plastic replaced teak and shisham; moulds replaced adzes. The question a Qatari builder answers
    has not changed at all: will this hull look after the people in it, in this sea, in this heat,
    for a very long time?</p></div>
</div>
<div class="mt6">{art_heritage()}</div>
<table class="mt6">
  <thead><tr><th>Year</th><th>Milestone</th></tr></thead>
  <tbody>
    <tr><th>2004</th><td>Yard established in Doha&rsquo;s New Industrial Area. First GRP hulls delivered to Qatari owners.</td></tr>
    <tr><th>2008</th><td>Range extended through the 29 to 40 ft leisure and sportfishing segment.</td></tr>
    <tr><th>2012</th><td>First custom government commissions &mdash; coast guard, patrol and agency craft.</td></tr>
    <tr><th>2018</th><td>Engineering and management capability deepened for international specification standards.</td></tr>
    <tr><th>2023</th><td>Bespoke programme formalised. Qatari-built craft at the inaugural Qatar Boat Show.</td></tr>
    <tr><th>2026</th><td>500+ hulls delivered. The 44 and 52 join the range; commissions open to 60 ft.</td></tr>
  </tbody>
</table>''', '05', 'Section One &middot; Heritage'))

# 06 the yard
P.append(page('', f'''{eyebrow('The yard')}
<h2>One site, end to end.</h2>{rule()}
<p class="lede">A permanent crew, long-tenured. The men fairing a hull today have faired several
  hundred before it; the cabinetmaker fitting a helm console knows where the wiring will run
  before the electrician arrives.</p>
<div class="grid g3 mt6">
  <div class="card">{ic('rule')}<h4>Design &amp; lofting</h4><p>Lines and sections, weight and balance study, scantlings, systems schedules and build documentation.</p></div>
  <div class="card">{ic('layers')}<h4>Lamination</h4><p>Hand lay-up to a fixed ply schedule, roller consolidation and cure controlled to ambient, not to the clock.</p></div>
  <div class="card">{ic('shed')}<h4>Fabrication</h4><p>Hulls, T-tops, towers, hardtops, tanks and brackets in 316L stainless and marine aluminium.</p></div>
  <div class="card">{ic('joinery')}<h4>Joinery &amp; trim</h4><p>Fitted interiors, helm consoles, seating and soft goods built for the boat they will live on.</p></div>
  <div class="card">{ic('bolt')}<h4>Systems</h4><p>Electrical, plumbing, fuel, HVAC, propulsion and electronics, commissioned and tested before handover.</p></div>
  <div class="card">{ic('check')}<h4>Finishing</h4><p>Fairing, gelcoat and paint &mdash; what separates a boat that looks good on day one from one that still does in year eight.</p></div>
</div>
<blockquote class="pull mt6"><span>Accumulated, specific knowledge is the asset a twenty-three year
  yard has and a new one does not.</span><cite>The crew &middot; New Industrial Area, Doha</cite></blockquote>
<div class="grid g3 mt6">
  <div class="card"><span class="lbl">Tenure</span><span class="val">Permanent crew</span><p>Long-tenured, not hired per project. The same hands across hundreds of hulls.</p></div>
  <div class="card"><span class="lbl">Sequence</span><span class="val">One site</span><p>Lofting through commissioning on a single floor, so each trade knows what the next one needs.</p></div>
  <div class="card"><span class="lbl">Accountability</span><span class="val">One signature</span><p>The yard that laid the first ply signs the handover certificate.</p></div>
</div>''', '06', 'Section One &middot; The yard'))

# 07 divider two
P.append(page('dv', f'''<span class="no">02</span>
<h2>Craft and engineering</h2>
<p>What a hull is made of, and why it is made that way here rather than somewhere with a
  cooler sea.</p>
<div class="art">{art_section()}</div>
<div class="idx">
  <span><b>08</b> Hull design philosophy</span>
  <span><b>09</b> The laminate, outside in</span>
  <span><b>10</b> Engineered for the Arabian Gulf</span>
</div>'''))

# 08 hull design
P.append(page('', f'''{eyebrow('Hull design philosophy')}
<h2>Built for this sea,<br>not adapted to it.</h2>{rule()}
<p>Halul hulls share a common architecture: a moderate-to-deep-V planing form with generous beam,
  a relatively shallow draft, reversed spray chines and longitudinal lifting strakes. Each choice
  is a deliberate response to where the boat will be used.</p>
<div class="mt5">{art_section()}</div>
<div class="grid g2 mt6">
  <div class="card"><h4>Beam as comfort at rest</h4><p>11.0 to 11.5 ft across the range. Beam costs
    a little top speed and buys transverse stability, deck space and a platform that stays
    comfortable when guests all move to one side.</p></div>
  <div class="card"><h4>Draft as an advantage</h4><p>2.3 to 3.0 ft. Qatar&rsquo;s best cruising water
    is shallow — the banks toward Al Khor, the flats off Al Wakrah. A deep-draft import is excluded
    from much of the coastline an owner bought the boat to enjoy.</p></div>
  <div class="card"><h4>Solid below the waterline</h4><p>No core where an impact or a through-hull
    failure could admit water into a sandwich. Topsides and decks are foam-cored for stiffness
    without weight, in closed-cell PVC.</p></div>
  <div class="card"><h4>The blister barrier</h4><p>A vinylester skin coat behind the gelcoat as an
    osmosis barrier &mdash; the standard remedy for warm-water fibreglass, applied as routine
    rather than as an upgrade.</p></div>
</div>''', '08', 'Section Two &middot; Hull design'))

# 09 laminate
P.append(page('', f'''{eyebrow('Composite and laminate engineering')}
<h2>Fibreglass is not one material.<br>It is a specification.</h2>{rule()}
<p class="lede">The difference between a good laminate and a poor one is invisible on delivery day
  and decisive in year eight. Roughly 30.6 mm of topside laminate, seven plies, nothing subcontracted.</p>
<div class="mt6">{art_laminate()}</div>
<div class="note mt6"><h4>Where the core goes, and where it does not</h4>
  <p>Closed-cell PVC foam in topsides, deck and sole gives stiffness without weight. Below the
  waterline there is no core at all: an impact must never admit water into a sandwich, because a
  wet core cannot be dried in place and a repair becomes a rebuild.</p></div>''', '09', 'Section Two &middot; Composites'))

# 10 the gulf
P.append(page('', f'''<blockquote class="pull"><span>Forty-five degrees in the air. Forty parts per
  thousand in the water. Design for that, or import something that was not.</span>
  <cite>Engineered for the Arabian Gulf</cite></blockquote>
<h2 class="mt6">Engineered for the<br>Arabian Gulf.</h2>{rule()}
<div class="mt4">{art_gulf()}</div>
<div class="grid g4 mt6">
  <div class="card"><span class="lbl">Salinity</span><span class="val">&asymp; 40 ppt</span><p>Roughly 15% saltier than open ocean. Fastenings in 316L or better, anodes on a twelve-month cycle.</p></div>
  <div class="card"><span class="lbl">Sea temperature</span><span class="val">35 &deg;C</span><p>Raw-water cooling loses margin in summer. Heat exchangers specified one bracket up.</p></div>
  <div class="card"><span class="lbl">Air temperature</span><span class="val">45 &deg;C +</span><p>Gelcoat, adhesives and upholstery selected for UV and thermal cycling.</p></div>
  <div class="card"><span class="lbl">Sea state</span><span class="val">Short, steep</span><p>Shamal waves are close-period. Beam, deadrise and chines turn slam into lift.</p></div>
  <div class="card"><span class="lbl">Bathymetry</span><span class="val">Shoals</span><p>A 2.3&ndash;3.0 ft draft opens banks deeper imports cannot reach.</p></div>
  <div class="card"><span class="lbl">Airborne dust</span><span class="val">Frequent</span><p>Intakes, filtration and enclosures specified for particulate ingress.</p></div>
  <div class="card"><span class="lbl">Tidal range</span><span class="val">1.5&ndash;2.0 m</span><p>Boarding height, fenders and haul-out windows planned rather than assumed.</p></div>
  <div class="card"><span class="lbl">Marine growth</span><span class="val">Year-round</span><p>Antifouling specified for a twelve-month Gulf cycle, running gear coated separately.</p></div>
</div>''', '10', 'Section Two &middot; The Gulf'))

# 11 divider three
P.append(page('dv', f'''<span class="no">03</span>
<h2>The fleet</h2>
<p>Six series hulls from 33 to 52 ft, and commissions to 60 ft. Drawn here to relative scale.</p>
<div class="art">{art_fleet()}</div>
<div class="idx"><span><b>12</b> Six hulls, compared</span></div>'''))

# 12 the range
P.append(page('', f'''{eyebrow('The current range')}
<h2>Six hulls. One set of hands.</h2>{rule()}
<p>Draft is the number that decides where a boat can go in Qatar. Everything else follows from how
  the owner intends to use her.</p>
<table class="mt5">
  <thead><tr><th>Hull</th><th>LOA</th><th>Beam</th><th>Draft</th><th>Fuel</th><th>Power</th><th>Character</th></tr></thead>
  <tbody>
    <tr><th>Halul 33</th><td class="num">33 ft</td><td class="num">11.0 ft</td><td class="acc">2.3 ft</td><td class="num">1,000 L</td><td class="num">Twin</td><td>The shallow-draft specialist</td></tr>
    <tr><th>Halul 36</th><td class="num">36 ft</td><td class="num">11.5 ft</td><td class="acc">3.0 ft</td><td class="num">&mdash;</td><td class="num">Twin 400</td><td>The all-rounder</td></tr>
    <tr><th>Halul 38</th><td class="num">38 ft</td><td class="num">11.5 ft</td><td class="acc">3.0 ft</td><td class="num">1,100 L</td><td class="num">Twin</td><td>Range and a soft ride</td></tr>
    <tr><th>Halul 40</th><td class="num">40 ft</td><td class="num">11.5 ft</td><td class="acc">3.0 ft</td><td class="num">1,200 L</td><td class="num">Twin / triple</td><td>The long-range all-rounder</td></tr>
    <tr><th>Halul 44</th><td class="num">44 ft</td><td class="num">&mdash;</td><td class="acc">Specified</td><td class="num">&mdash;</td><td class="num">Quad</td><td>The range topper</td></tr>
    <tr><th>Halul 52</th><td class="num">52 ft</td><td class="num">&mdash;</td><td class="acc">Specified</td><td class="num">&mdash;</td><td class="num">On brief</td><td>Bespoke commission</td></tr>
  </tbody>
</table>
<p class="fine mt4">Figures are indicative and confirmed per hull at design freeze. Above 40 ft,
  dimensions are set to the owner&rsquo;s brief rather than inherited from a mould.</p>
<div class="note mt6"><h4>Ten build lengths, not six</h4>
  <p>The six above are the current series range. The yard builds from a 12 ft sports tender to a
  60 ft flagship, and every hull in between can be specified against a brief rather than taken
  from a shelf.</p></div>''', '12', 'Section Three &middot; The range'))

# 13 build journey
P.append(page('', f'''{eyebrow('The build journey')}
<h2>From a conversation to a<br>hull with your name on it.</h2>{rule()}
<p>Eight stages, one yard, one crew. Owners are welcome in the shed at any of them &mdash; and on
  most builds they come more than once.</p>
<div class="mt5">{art_journey()}</div>
<h3 class="mt7">What the warranty actually says</h3>
<table class="mt4">
  <thead><tr><th>Cover</th><th>Period</th><th>Scope</th></tr></thead>
  <tbody>
    <tr><th>Hull structure</th><td class="acc">5 years</td><td>Structural integrity of hull, deck and primary structural bonds against defects in materials and workmanship. Transferable once within the period.</td></tr>
    <tr><th>Gelcoat &amp; finish</th><td class="acc">2 years</td><td>Against defects in application. Excludes fair wear, UV fade beyond normal, impact and chemical damage.</td></tr>
    <tr><th>Yard-built components</th><td class="acc">2 years</td><td>Joinery, fabricated stainless and aluminium, tanks, seating and yard-manufactured fittings.</td></tr>
    <tr><th>Systems installation</th><td class="acc">12 months</td><td>Workmanship of electrical, plumbing, fuel, steering and propulsion installation.</td></tr>
    <tr><th>Proprietary equipment</th><td class="acc">Per OEM</td><td>Engines, generators, electronics and air conditioning carry the manufacturer&rsquo;s warranty, passed through in full.</td></tr>
  </tbody>
</table>''', '13', 'Section Four &middot; The build'))

# 14 service
P.append(page('', f'''{eyebrow('Service, refit and lifetime care')}
<h2>A boat is sold once. It is serviced<br>for the next fifteen years.</h2>{rule()}
<p class="lede">The handover certificate is not the end of the relationship. We opened these hulls
  when we built them, so we know what is behind the lining &mdash; and we service other builders&rsquo;
  boats on the same terms.</p>
<div class="grid g4 mt6">
  <div class="card"><h4>Scheduled service</h4><p>Annual haul-out, antifouling, anodes, engine service, systems check and a written report.</p></div>
  <div class="card"><h4>Rapid repair</h4><p>Same-day assessment on urgent faults; next-day start where parts allow.</p></div>
  <div class="card"><h4>Hull &amp; gelcoat</h4><p>Impact and structural repair, osmosis treatment, gelcoat restoration, fairing, full repaint.</p></div>
  <div class="card"><h4>Engines &amp; repower</h4><p>Diagnostics, servicing, outboard and inboard work, full repower with rigging and re-trial.</p></div>
  <div class="card"><h4>Systems</h4><p>Electrical, air conditioning, plumbing, steering and electronics.</p></div>
  <div class="card"><h4>Seasonal care</h4><p>Pre-season commissioning, summer lay-up, storage, wash and protection.</p></div>
  <div class="card"><h4>Haul-out &amp; berthing</h4><p>Lift, pressure wash and hardstand at our own yard, cradle storage, launch coordination.</p></div>
  <div class="card"><h4>Survey &amp; valuation</h4><p>Pre-purchase and insurance condition surveys on any builder&rsquo;s hull, with a written report.</p></div>
</div>
<h3 class="mt7">Three levels of ongoing care</h3>
<table class="mt4">
  <thead><tr><th>Programme</th><th>Cadence</th><th>For</th><th>Includes</th></tr></thead>
  <tbody>
    <tr><th>Essential</th><td class="acc">Once a year</td><td>Seasonal use, owner-managed</td><td>Annual haul-out and inspection, antifouling and anodes, engine service coordination, systems check and written report.</td></tr>
    <tr><th>Signature</th><td class="acc">Every quarter</td><td>Year-round use</td><td>Everything in Essential, plus quarterly attendance and detailing, pre-season commissioning, priority workshop slot at a fixed labour rate.</td></tr>
    <tr><th>Concierge</th><td class="acc">On call</td><td>Larger craft, managed</td><td>Everything in Signature, plus berthing liaison and crew coordination, trip preparation, 48-hour response and an annual condition report.</td></tr>
  </tbody>
</table>''', '14', 'Section Four &middot; Service and care'))

# 15 closing
P.append(f'''<section class="page closing">
  <div class="in">
    <img src="img/logo-light.png" alt="Halul Boats" style="height:11mm;width:auto">
    <p class="eyebrow" style="margin-top:10mm">Section Five</p>
    <h2>Why Halul,<br>and how to begin.</h2>
    <div class="why">
      <div><b>01 &nbsp;Single source</b><p>Design, lamination, systems, fit-out and commissioning under one roof. One party owns the result.</p></div>
      <div><b>02 &nbsp;Built for this sea</b><p>Salinity, heat, dust, shoal water and short steep chop designed for &mdash; not compensated for afterwards.</p></div>
      <div><b>03 &nbsp;Proven at scale</b><p>Five hundred hulls and sixty government builds, to acceptance standards that leave no room for a good excuse.</p></div>
      <div><b>04 &nbsp;Serviced locally</b><p>The builder is twenty minutes away, holds the drawings, and services other builders&rsquo; hulls too.</p></div>
      <div><b>05 &nbsp;Specified, not selected</b><p>Above forty feet Halul does not sell a model, it accepts a commission &mdash; hull form, deadrise, tankage and structure set to the brief rather than inherited from a mould.</p></div>
    </div>
    <div class="cx">
      <div><b>Telephone</b><p>+974 7070 5351</p></div>
      <div><b>Email</b><p>halulboats@gmail.com</p></div>
      <div><b>The yard</b><p>New Industrial Area<br>Doha, State of Qatar</p></div>
    </div>
  </div>
  {art_closing()}
  <span class="sig">Halul Boats &middot; Company Profile 2027 &middot; HB/CP/2027</span>
</section>''')

HTML = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>Halul Boats — Company Profile 2027</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
<style>{CSS}</style></head><body>
{''.join(P)}
</body></html>'''
open('/home/claude/profile/profile.html','w').write(HTML)
print(f'{len(P)} pages written, {len(HTML):,} chars')
