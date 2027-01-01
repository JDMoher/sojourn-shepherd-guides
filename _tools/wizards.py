#!/usr/bin/env python3
"""Draws the Wizard in his outfits: assets/wizards/<name>.svg, from _includes/wizard.svg. Our own shapes only.
Run from the top of the repository: python3 _tools/wizards.py"""
import re
base = open('_includes/wizard.svg').read().strip()
I = '#17352f'
S = f'stroke="{I}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"'
S3 = S.replace('"5"', '"3"')
GOLD, CREAM, WHITE = '#ffe08a', '#e9dcb9', '#fffdf0'

def star(x, y, r, c=GOLD):
    return f'<path d="M{x} {y-r}l{r*.3:.1f} {r*.7:.1f}l{r*.7:.1f} {r*.3:.1f}l-{r*.7:.1f} {r*.3:.1f}l-{r*.3:.1f} {r*.7:.1f}l-{r*.3:.1f} -{r*.7:.1f}l-{r*.7:.1f} -{r*.3:.1f}l{r*.7:.1f} -{r*.3:.1f}z" fill="{c}" {S3}/>'
def dots(pts, c=WHITE): return ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke="{I}" stroke-width="1.5"/>' for x, y, r in pts)
def burst(x, y, r, c):
    from math import cos, sin, pi
    return f'<g stroke="{c}" stroke-width="5" stroke-linecap="round">' + ''.join(f'<path d="M{x+r*.4*cos(a):.1f} {y+r*.4*sin(a):.1f}L{x+r*cos(a):.1f} {y+r*sin(a):.1f}"/>' for a in [k*pi/4+.2 for k in range(8)]) + '</g>'
def gear(x, y, r, c):
    t = ''.join(f'<rect x="{x-r*.2:.1f}" y="{y-r*1.28:.1f}" width="{r*.4:.1f}" height="{r*.6:.1f}" transform="rotate({k*45} {x} {y})" fill="{c}" {S3}/>' for k in range(8))
    return t + f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" {S3}/><circle cx="{x}" cy="{y}" r="{r*.38:.1f}" fill="{CREAM}" {S3}/>'
def flower(x, y, c, r=9):
    return ''.join(f'<circle cx="{x+a*r}" cy="{y+b*r}" r="{r*.8}" fill="{c}" {S3}/>' for a, b in ((0, -1), (.95, -.3), (.6, .8), (-.6, .8), (-.95, -.3))) + f'<circle cx="{x}" cy="{y}" r="{r*.65}" fill="{GOLD}" {S3}/>'
def leaf(x, y, a): return f'<path d="M{x} {y}q12 -14 26 0q-14 12 -26 0z" transform="rotate({a} {x} {y})" fill="#6fae55" {S3}/>'
brim = lambda c, rx=118, ry=15: f'<ellipse cx="240" cy="129" rx="{rx}" ry="{ry}" fill="{c}" {S}/>'
scarf = lambda c, d: f'<path d="M150 290Q240 322 330 290L334 312Q240 344 146 312Z" fill="{c}" {S}/><path d="M300 312l30 62l-26 10l-26 -62z" fill="{c}" {S}/><path d="M308 332l16 -7M316 350l16 -7" stroke="{d}" stroke-width="6"/>'

# hat: on the head. hand: in the left hand. back: behind him. front: over the screen. robe, trim: colors. beard: goes over the beard.
O = {
 'classic': {},
 'steam': dict(robe='#4a5a66', trim='#d79a45',
   hat=f'<path d="M180 122L172 42Q240 24 308 42L300 122Z" fill="#5b3a22" {S}/><path d="M178 100Q240 118 302 100L301 124H180Z" fill="#c98f43" {S}/>{brim("#5b3a22")}{gear(282,74,17,"#d79a45")}<path d="M176 96H304" stroke="{I}" stroke-width="0"/><g><circle cx="212" cy="98" r="21" fill="#c98f43" {S}/><circle cx="212" cy="98" r="12" fill="#9fdcea" {S3}/><circle cx="256" cy="98" r="21" fill="#c98f43" {S}/><circle cx="256" cy="98" r="12" fill="#9fdcea" {S3}/></g>',
   back=f'<g fill="#fffdf0" opacity=".9"><circle cx="128" cy="76" r="17"/><circle cx="108" cy="48" r="12"/><circle cx="132" cy="28" r="8"/></g>',
   hand=f'<g transform="rotate(-8 132 356)"><path d="M96 340q4 -18 22 -14h28q18 -4 22 14l7 34q0 16 -15 11l-15 -14h-26l-15 14q-15 5 -15 -11z" fill="#2b3a40" {S}/><path d="M108 346h14M115 339v14" stroke="{CREAM}" stroke-width="4.5" stroke-linecap="round"/><circle cx="148" cy="341" r="4" fill="#e2452c"/><circle cx="156" cy="350" r="4" fill="{GOLD}"/><circle cx="141" cy="351" r="4" fill="#58b6d6"/></g>'),
 'winter': dict(robe='#a5321f', trim=WHITE,
   hat=f'<path d="M174 120Q196 50 250 30Q318 30 336 92L322 104Q304 74 286 74Q304 96 306 120Z" fill="#c23a26" {S}/><circle cx="331" cy="104" r="17" fill="{WHITE}" {S}/><rect x="134" y="108" width="212" height="32" rx="16" fill="{WHITE}" {S}/>',
   front=scarf('#2f8a5a', GOLD), back=dots([(112,60,7),(140,110,5),(104,170,6),(150,34,5),(396,44,7),(430,100,6),(350,30,5),(420,140,5),(104,256,5)]),
   hand=f'<path d="M118 354v20" stroke="{I}" stroke-width="5"/><path d="M100 378h36l5 42h-46z" fill="{GOLD}" {S}/><path d="M104 378q14 -20 28 0" fill="#b9803f" {S}/><path d="M118 388q9 13 0 23q-9 -10 0 -23z" fill="#e2702c"/>'),
 'new-year': dict(robe='#3c3f8f', trim=GOLD,
   hat=f'<path d="M182 124L246 14L300 124Z" fill="#d8456b" {S}/><path d="M204 88Q244 104 283 88M222 56Q246 68 267 56" stroke="{GOLD}" stroke-width="9" fill="none"/><path d="M180 124Q240 140 302 124" fill="none" stroke="{GOLD}" stroke-width="13" stroke-linecap="round"/><circle cx="246" cy="18" r="13" fill="{GOLD}" {S}/>',
   back=burst(128,70,32,'#ffb13d')+burst(372,58,36,'#f0728f')+burst(118,206,20,'#58c3d6')+dots([(160,40,4),(330,24,4),(420,110,4),(104,130,4)],GOLD),
   hand=f'<path d="M118 352L140 300" stroke="{I}" stroke-width="6" stroke-linecap="round"/>{burst(142,294,24,"#ffb13d")}{star(142,294,11)}'),
 'spring': dict(robe='#5c9a4a', trim='#ffd0dd',
   hat=f'<path d="M134 128Q240 92 346 128" fill="none" stroke="{I}" stroke-width="18" stroke-linecap="round"/><path d="M134 128Q240 92 346 128" fill="none" stroke="#6fae55" stroke-width="9" stroke-linecap="round"/>{leaf(166,112,-50)}{leaf(222,98,-60)}{leaf(282,100,-40)}{leaf(324,116,-20)}{flower(150,122,"#f5a3bb",11)}{flower(198,108,"#fffdf0",12)}{flower(246,101,"#e97a98",13)}{flower(294,109,"#fffdf0",12)}{flower(336,124,"#f5a3bb",11)}',
   hand=f'<path d="M118 356V300M118 340L104 306M118 340L134 308" stroke="#3f7d3a" stroke-width="6" stroke-linecap="round" fill="none"/>{flower(118,292,"#ffb13d",9)}{flower(100,302,"#e97a98",8)}{flower(138,304,"#fffdf0",8)}'),
 'summer': dict(robe='#1f8fb0', trim=GOLD,
   hat=f'<path d="M176 126Q178 58 240 56Q302 58 304 126Z" fill="#ecc873" {S}/><path d="M180 100Q240 116 300 100L304 126H176Z" fill="#e2702c" {S}/>{brim("#ecc873",134,17)}<path d="M130 132q110 14 220 0" fill="none" stroke="#b98f3c" stroke-width="3"/>',
   front=f'<path d="M180 180h120" stroke="{I}" stroke-width="7"/><rect x="176" y="172" width="58" height="38" rx="15" fill="#11262b" stroke="{GOLD}" stroke-width="5"/><rect x="246" y="172" width="58" height="38" rx="15" fill="#11262b" stroke="{GOLD}" stroke-width="5"/><path d="M190 182l14 0M260 182l14 0" stroke="#9fdcea" stroke-width="5" stroke-linecap="round"/>',
   back=f'<circle cx="126" cy="58" r="23" fill="{GOLD}"/>{burst(126,58,44,GOLD)}',
   hand=f'<path d="M118 372l-22 -46a25 25 0 0 1 44 0z" fill="#ecc873" {S}/><circle cx="118" cy="316" r="23" fill="#f5a3bb" {S}/><circle cx="110" cy="308" r="4" fill="#fff"/>'),
 'halloween': dict(robe='#4b2f6b', trim='#f08a2c', red='#2b2238', star_='#f08a2c',
   back=f'<path d="M104 80q12 -22 26 -8q6 -8 12 0q14 -14 26 8q-14 -6 -20 6q-6 -6 -12 0q-6 6 -12 0q-6 -12 -20 -6z" fill="#2b2238"/><path d="M344 30q9 -16 20 -6q5 -6 9 0q11 -10 20 6q-11 -5 -15 5q-5 -5 -10 0q-5 5 -9 0q-5 -10 -15 -5z" fill="#2b2238"/>',
   hand=f'<path d="M104 342q14 -26 28 0" fill="none" stroke="{I}" stroke-width="5"/><ellipse cx="102" cy="376" rx="20" ry="28" fill="#e57a22" {S}/><ellipse cx="134" cy="376" rx="20" ry="28" fill="#e57a22" {S}/><ellipse cx="118" cy="376" rx="22" ry="30" fill="#f08a2c" {S}/><path d="M104 370l7 -10l7 10zM118 370l7 -10l7 10zM102 382q16 16 32 0l-6 1l-4 5l-6 -5l-6 5l-4 -5z" fill="{GOLD}"/><path d="M118 346v-9" stroke="#3f7d3a" stroke-width="8" stroke-linecap="round"/>'),
 'explorer': dict(robe='#8a6a3a', trim='#3f6e4a',
   hat=f'<path d="M172 124Q166 62 206 50Q240 68 274 50Q314 62 308 124Z" fill="#7a5128" {S}/><path d="M172 104Q240 120 308 104L308 126H172Z" fill="#3a2a1c" {S}/>{brim("#7a5128",132,17)}',
   front=f'<path d="M168 294L300 420" stroke="{I}" stroke-width="15"/><path d="M168 294L300 420" stroke="#5b3a22" stroke-width="8"/>',
   hand=f'<g transform="rotate(-10 120 350)"><path d="M78 320l26 9l28 -9l26 9v56l-26 -9l-28 9l-26 -9z" fill="#f0dcae" {S}/><path d="M104 329v56M132 320v56" stroke="{I}" stroke-width="2" opacity=".4"/><path d="M88 366q14 -28 30 -14t28 -12" fill="none" stroke="#a5321f" stroke-width="4" stroke-dasharray="6 6"/><path d="M140 334l10 10m0 -10l-10 10" stroke="#a5321f" stroke-width="4.5" stroke-linecap="round"/></g>'),
 'warrior': dict(robe='#7c2226', trim='#c9d2d8',
   hat=f'<path d="M240 48Q196 8 168 26Q206 30 222 58Z" fill="#c23a26" {S}/><path d="M144 134Q140 46 240 44Q340 46 336 134Z" fill="#b9c4cc" {S}/><path d="M226 46h28v90h-28z" fill="#e4ebf0" {S3}/><path d="M138 120h204v22h-204z" fill="#8f9ca6" {S}/><circle cx="160" cy="131" r="4" fill="{I}"/><circle cx="320" cy="131" r="4" fill="{I}"/><circle cx="240" cy="131" r="4" fill="{I}"/>',
   hand=f'<path d="M84 320q34 4 36 -10q4 14 38 10q4 62 -38 84q-40 -22 -36 -84z" fill="#c9d2d8" {S}/><path d="M97 331q20 2 23 -6q4 8 25 6q0 44 -25 58q-24 -14 -23 -58z" fill="#2264b5" {S3}/>{star(121,356,17)}'),
 'healer': dict(robe='#eef3ea', trim='#3f9d6a',
   hat=f'<path d="M168 126Q170 66 240 30Q310 66 312 126Z" fill="{WHITE}" {S}/><path d="M168 126Q240 104 312 126" fill="none" stroke="#3f9d6a" stroke-width="11"/><path d="M232 62h16v14h14v16h-14v14h-16v-14h-14v-16h14z" fill="#3f9d6a" {S3}/><ellipse cx="240" cy="18" rx="48" ry="9" fill="none" stroke="{I}" stroke-width="12"/><ellipse cx="240" cy="18" rx="48" ry="9" fill="none" stroke="{GOLD}" stroke-width="6"/>',
   hand=f'<path d="M108 318h20v20q24 12 24 36q0 26 -34 26q-34 0 -34 -26q0 -24 24 -36z" fill="#cfeee6" {S}/><path d="M89 368q29 -12 58 0q6 27 -29 27q-35 0 -29 -27z" fill="#e0526e"/><rect x="104" y="306" width="28" height="15" rx="4" fill="#b9803f" {S}/>'),
 'bard': dict(robe='#7b3f8c', trim=GOLD,
   hat=f'<path d="M160 122Q166 62 262 58Q322 66 318 122Z" fill="#3f9d6a" {S}/><path d="M148 130Q240 96 342 126L334 142Q240 116 156 146Z" fill="#2f7a50" {S}/><path d="M288 104Q352 74 356 14Q300 24 276 98" fill="{GOLD}" {S}/><path d="M282 102Q316 66 346 28" stroke="{I}" stroke-width="3" fill="none"/>',
   back=f'<g fill="{I}"><path d="M112 128v-42l26 -7v42" fill="none" stroke="{I}" stroke-width="6"/><ellipse cx="105" cy="130" rx="10" ry="7"/><ellipse cx="131" cy="123" rx="10" ry="7"/></g>',
   hand=f'<g transform="rotate(38 130 360)"><rect x="122" y="268" width="16" height="74" fill="#5b3a22" {S}/><path d="M116 250h28v20h-28z" fill="#7a5128" {S}/><ellipse cx="130" cy="372" rx="30" ry="36" fill="#c98742" {S}/><circle cx="130" cy="362" r="10" fill="#2b1a10"/><path d="M125 270v118M130 270v118M135 270v118" stroke="{CREAM}" stroke-width="1.6"/></g>'),
 'rogue': dict(robe='#2f3a44', trim='#7f8d98',
   hat=f'<path d="M118 190Q104 74 226 22Q244 44 272 46Q376 84 362 190Q352 138 318 128H162Q128 138 118 190Z" fill="#37444f" {S}/><path d="M162 128Q240 108 318 128" fill="none" stroke="#7f8d98" stroke-width="5"/>',
   front=f'<path d="M150 290Q240 330 330 290L336 316Q240 354 144 316Z" fill="#37444f" {S}/><circle cx="240" cy="326" r="11" fill="#c9d2d8" {S3}/>',
   hand=f'<path d="M118 352l-8 -56l8 -18l8 18l-2 56z" fill="#dfe7ee" {S}/><path d="M100 350h38" stroke="{I}" stroke-width="13" stroke-linecap="round"/><path d="M100 350h38" stroke="#c98f43" stroke-width="7" stroke-linecap="round"/><path d="M119 354v24" stroke="#5b3a22" stroke-width="11" stroke-linecap="round"/>'),
}
ROBE, HATRED = '#12808a', '#a5321f'
hat_re = re.compile(r'(<g class="wz-hat"[^>]*>)(.*?)(</g></g></svg>)$', re.S)
for name, o in O.items():
    s = base.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ', 1)
    if 'hat' in o: s = hat_re.sub(lambda m: m[1] + o['hat'] + m[3], s)
    if 'red' in o: s = s.replace(HATRED, o['red'])
    if 'star_' in o: s = s[:s.index('wz-hat')] + s[s.index('wz-hat'):].replace(GOLD, o['star_'])
    if 'robe' in o:
        i = s.index('wz-hat')
        s = s[:i].replace(ROBE, o['robe']) + s[i:]
        s = s.replace(f'stroke="{GOLD}" stroke-width="7"/>', f'stroke="{o["trim"]}" stroke-width="7"/>', 1)
    if 'back' in o: s = s.replace('<path d="M172 300', '<g class="wz-back">' + o['back'] + '</g><path d="M172 300', 1)
    if 'front' in o: s = s.replace('<g class="wz-hat"', o['front'] + '<g class="wz-hat"', 1)
    if 'hand' in o:
        h = re.search(r'<circle cx="118" cy="354" r="15"[^>]*/>', s)[0]
        s = s.replace(h, '<g class="wz-hand">' + o['hand'] + '</g>' + h, 1)
    if name != 'classic': s = s.replace('viewBox="92 4 364 436"', 'viewBox="52 -8 416 448"', 1)
    if name == 'healer': s = s.replace('stroke="#eef3ea" stroke-width="4"', 'stroke="#3f9d6a" stroke-width="4"')
    s = s.replace('<g class="wz-scroll"', '<g class="wz-scroll" opacity="0"', 1)  # a still picture shows only his face
    open(f'assets/wizards/{name}.svg', 'w').write(s + '\n')
print(len(O), 'outfits')
