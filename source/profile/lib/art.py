# Reusable SVG illustration pieces for the Halul profile — drawn, not photographed.
INK='#0E1619'; SEA='#13272F'; LINE='rgba(233,226,212,.16)'
BRONZE='#C9A86A'; CRIM='#B11A49'; PAPER='#F2EFE8'; MIST='#8D9BA1'

def hull(L=1.0, fill='#1B2D35', stroke='#3A4F58', stripe=True, sw=1.6):
    """Hull profile silhouette, bow right, drawn in a 0..(520*L) x 0..150 box."""
    W = 520*L
    sA, sF, wl = 78, 44, 128
    d = (f'M0,{sA} C{W*.36},{sA-7} {W*.72},{sF+5} {W},{sF} '
         f'C{W+7},{sF+16} {W+2},{sF+50} {W-22},{wl-4} '
         f'C{W*.62},{wl+9} {W*.26},{wl+11} 0,{wl} Z')
    g = f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"/>'
    if stripe:
        s = (f'M2,{sA+2} C{W*.36},{sA-5} {W*.72},{sF+7} {W-3},{sF+2} '
             f'l2,7 C{W*.72},{sF+14} {W*.36},{sA+2} 2,{sA+9} Z')
        g += f'<path d="{s}" fill="{CRIM}"/>'
    return g

def topside(kind, cx, deck, fill='#1B2D35', stroke='#3A4F58'):
    """console / t-top / hardtop / pilothouse above the deck line."""
    o=''
    if kind=='pilot':
        py=deck-52
        o+=f'<path d="M{cx-42},{deck} V{py+5} q0,-5 5,-5 h52 l18,21 v{deck-py-21} z" fill="{fill}" stroke="{stroke}" stroke-width="1.4"/>'
        o+=f'<path d="M{cx+12},{py+4} l16,18 h-16 z" fill="#6E93A6" opacity=".5"/>'
        o+=f'<rect x="{cx-34}" y="{py+6}" width="20" height="13" fill="#6E93A6" opacity=".34"/>'
        o+=f'<rect x="{cx-10}" y="{py+6}" width="19" height="13" fill="#6E93A6" opacity=".34"/>'
    else:
        o+=f'<path d="M{cx-26},{deck} v-24 q0,-4 4,-4 h26 l8,28 z" fill="{fill}" stroke="{stroke}" stroke-width="1.4"/>'
        if kind in ('ttop','hardtop'):
            th = 6 if kind=='hardtop' else 3
            ty = deck-56
            o+=f'<path d="M{cx-33},{deck-30} V{ty+th} M{cx+32},{deck-26} V{ty+th}" stroke="{stroke}" stroke-width="2.6" stroke-linecap="round"/>'
            o+=f'<rect x="{cx-42}" y="{ty}" width="86" height="{th}" fill="{fill}" stroke="{stroke}" stroke-width="1.3"/>'
    return o

def engines(n, x, y, fill='#16242B', stroke='#374C55'):
    o=''
    for i in range(n-1,-1,-1):
        ox,oy = x-i*5, y+i*2
        op = 1 if i==0 else .45
        o+=(f'<g opacity="{op}" transform="translate({ox},{oy})">'
            f'<rect x="-27" y="-4" width="27" height="26" rx="4" fill="{fill}" stroke="{stroke}" stroke-width="1.3"/>'
            f'<rect x="-20" y="22" width="11" height="13" fill="{fill}" stroke="{stroke}" stroke-width="1.1"/>'
            f'<path d="M-23,35 h17 q4,0 4,5 l-2,10 q-1,3 -4,3 h-13 q-3,0 -4,-3 l-2,-10 q0,-5 4,-5 z" fill="{fill}" stroke="{stroke}" stroke-width="1.1"/>'
            f'</g>')
    return o

def swells(w=1000, y=0, n=3, op=(.30,.20,.13)):
    """Layered sea line-work."""
    o=''
    for i in range(n):
        yy = y + i*16
        o+=(f'<path d="M0,{yy} C{w*.17},{yy-7} {w*.3},{yy+6} {w*.47},{yy+1} '
            f'C{w*.64},{yy-4} {w*.8},{yy+8} {w},{yy+2}" fill="none" '
            f'stroke="rgba(233,226,212,{op[i] if i<len(op) else .1})" stroke-width="1.2"/>')
    return o
