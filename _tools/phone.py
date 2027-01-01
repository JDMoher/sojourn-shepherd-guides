#!/usr/bin/env python3
"""Draws the app's play screen in four scenes for the home page: _includes/phone.svg. Made-up places and people only.
Run from the top of the repository: python3 _tools/phone.py"""
from html import escape as E
SANS, MONO = 'system-ui,Roboto,Arial,sans-serif', 'ui-monospace,Consolas,monospace'
def t(x, y, s, size=15, c='#e8ecf5', w=400, a='start', f=None, k=''):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{c}"' + (f' font-weight="{w}"' if w != 400 else '') + (f' text-anchor="{a}"' if a != 'start' else '') + (f' font-family="{f}"' if f else '') + (f' class="{k}"' if k else '') + f'>{E(s, False)}</text>'
def r(x, y, w, h, fill, edge=None, rx=10, k=''):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}"' + (f' stroke="{edge}" stroke-width="1.5"' if edge else '') + (f' class="{k}"' if k else '') + '/>'
TONE = {'plain': ('#1d2333', '#2c3448', '#eef1f8'), 'way': ('#123040', '#38b6f0', '#dff4ff'), 'off': ('#141926', '#1a2030', '#4b5266'), 'gold': ('#2a2214', '#7a6230', '#f4d68c'), 'heal': ('#14301f', '#38b26b', '#d6f7e2'), 'hit': ('#3a161a', '#d9534f', '#ffd9d6')}
def btn(x, y, w, h, s, tone='plain', size=15):
    a, b, c = TONE[tone]
    return r(x, y, w, h, a, b) + t(x + w / 2, y + h / 2 + 5, s, size, c, 600, 'middle')
def pad(ways):
    o = ''
    for i, s in enumerate(['Up', 'N', 'Scan', 'W', 'Look', 'E', 'Down', 'S', 'Map']):
        o += btn(14 + i % 3 * 63, 650 + i // 3 * 58, 57, 51, s, 'way' if s in ways else 'plain' if s in ('Scan', 'Look', 'Map') else 'off', 14)
    return o
def tap(x, y, d): return f'<circle class="tap" cx="{x}" cy="{y}" r="24" style="--d:{d}s"/>'
def grid(items):
    return ''.join(btn(208 + i % 2 * 107, 650 + i // 2 * 58, 101, 51, s, tone, 14) for i, (s, tone) in enumerate(items))
def who(y, name, note, dot):
    return r(208, y, 208, 51, '#1d2333', '#2c3448') + f'<circle cx="225" cy="{y+25}" r="5" fill="{dot}"/>' + t(238, y + 30, name, 15) + t(406, y + 30, note, 13, '#98a2b8', a='end')
def lines(rows, y0=None, y1=555):
    n = len(rows); y = y1 - (n - 1) * 23; o = ''
    for i, (s, c, d) in enumerate(rows):
        if s: o += f'<g class="ln" style="--d:{d}s">{t(16, y + i * 23, s, 14.5, c, f=MONO)}</g>'
    return o
W, G, D, P, Y = '#dfe4ee', '#4ecb83', '#6d768b', '#a99bf0', '#f0b04a'
def room(name, sub, right=''): return t(14, 604, name, 17, '#fff', 700) + t(14, 623, sub, 13, '#98a2b8') + right
def chip(s, x=300): return r(x, 592, 118, 32, '#1b2030', '#3a4257', 9) + t(x + 59, 613, s, 13.5, '#f4d68c', 600, 'middle')
SC = [
 (pad(('N', 'E')) + who(650, 'Miller', 'friendly', '#4ecb83') + who(708, 'Large rat', 'easy', '#4ecb83') + grid([])
   + btn(208, 766, 101, 51, 'Talk', 'gold', 14) + btn(315, 766, 101, 51, 'Check all', 'gold', 14)
   + room('An Old Mill', 'Practice town', chip('Here · 2'))
   + lines([('The Mill Road', Y, .2), ('Wheat leans over a muddy lane.', W, .5), ('Ways out: North South', G, .8), ('', W, 0), ('> north', D, 2), ('', W, 0), ('An Old Mill', Y, 2.5), ('Flour dust hangs in the air.', W, 2.8), ('Ways out: North East', G, 3.1), ('A miller wrings his hands.', W, 3.4), ('A large rat is here.', W, 3.7)]) + tap(105, 675, 1.6), 'Exploring', 68, 75, 120, 'walk'),
 (pad(('N', 'E')) + grid([('Rest', 'plain'), ('Bless', 'plain'), ('Cure Light', 'heal'), ('Fight', 'hit'), ('Gear', 'plain'), ('More', 'plain')])
   + room('The miller', 'Wants to tell you something', chip('Ask about'))
   + lines([('You ask the miller what is wrong.', D, .3), ('', W, 0), ("The miller says 'That rat is as", W, 1.1), ("big as my dog, and it ate my", W, 1.1), ("dog's dinner. Please help me!'", W, 1.1), ('', W, 0), ('Saved in your quest notes:', Y, 2.6), ('Help the miller with the rat.', Y, 2.6)]) + tap(359, 608, .1) + tap(365, 733, 4.2), 'Questing', 68, 75, 118, ''),
 (pad(('N', 'E')) + grid([('Flee', 'hit'), ('Bless', 'plain'), ('Cure Light', 'heal'), ('Attack', 'hit'), ('Bash', 'plain'), ('More', 'plain')])
   + r(0, 576, 432, 3, '#d9534f', rx=0) + t(14, 604, 'Fighting: large rat', 17, '#fff', 700) + t(418, 604, 'nearly beaten', 13, '#98a2b8', a='end') + t(14, 625, 'Your health is low. Heal or get out.', 14, '#ffb0aa', 600, k='warn')
   + lines([('A large rat bares its teeth.', W, .2), ('You swing at the rat and miss.', D, .7), ('The rat bites you hard.', '#ff9d95', 1.2), ('You hit the rat. It staggers.', W, 1.7), ('The rat bites you hard.', '#ff9d95', 2.2), ('', W, 0), ("> cast 'cure light' me", D, 3.3), ('You feel better.', G, 3.8), ('You hit the rat. It falls.', W, 4.6)]) + tap(258, 733, 2.9) + tap(365, 733, 4.2), 'Questing', 22, 75, 112, 'fight'),
 (btn(14, 708, 198, 51, 'Stand up') + btn(220, 708, 198, 51, 'Ways out') + btn(14, 650, 130, 46, 'Reply', 'gold') + btn(152, 650, 130, 46, 'Say', 'gold') + btn(290, 650, 128, 46, 'Wave', 'gold') + btn(14, 766, 404, 51, 'Rent a room and rest for the night')
   + room('The Quiet Inn', 'A safe place to stop', chip('Here · 3'))
   + lines([('The Quiet Inn', Y, .2), ('A warm room with a low fire.', W, .4), ('', W, 0), ('You sit down and rest.', D, 1), ('', W, 0), ("Your friend says 'That was", P, 1.7), ("close!'", P, 1.7), ("You say 'It was a big rat.'", W, 3), ("Your friend says 'Same time", P, 4.1), ("next week?'", P, 4.1)]) + tap(79, 673, 2.6), 'Relaxing', 75, 75, 164, ''),
]
def top(view, hp, mx, mv, kind):
    o = r(0, 0, 432, 172, '#10141e', rx=0) + t(15, 32, 'Newname', 17, '#fff', 700) + t(394, 31, 'Level 3 Cleric', 14, '#98a2b8', a='end') + '<path d="M403 22h14M403 27h14M403 32h14" stroke="#98a2b8" stroke-width="2"/>'
    for y, n, v, m, c, k in ((66, 'Health', hp, mx, '#3dbb74', 'hp'), (106, 'Moves', mv, 164, '#38b6f0', 'mv')):
        o += t(13, y, n, 14, '#e8ecf5', 600) + r(13, y + 8, 250, 9, '#20273a', rx=4.5) + r(13, y + 8, round(250 * v / m), 9, c, rx=4.5, k=k + (' ' + kind if kind == 'fight' and k == 'hp' else ''))
        if not (kind == 'fight' and k == 'hp'): o += t(263, y, f'{v} of {m}', 14, a='end')
        else: o += t(263, y, '22 of 75', 14, a='end', k='low') + t(263, y, '51 of 75', 14, a='end', k='well')
    o += t(13, 153, 'Resting' if view == 'Relaxing' else 'Standing', 14, '#98a2b8') + r(160, 133, 103, 30, '#2a2214', '#7a6230', 10) + t(211, 153, view, 14, '#f4d68c', 600, 'middle')
    o += r(276, 50, 142, 113, '#0b0e16', '#262d40', 12) + '<path d="M347 70V144M307 107H387V70M307 107V144" fill="none" stroke="#5b657c" stroke-width="2"/>'
    for x, y in ((347, 70), (387, 70), (307, 107), (387, 107), (307, 144), (347, 144), (347, 107)): o += r(x - 10, y - 10, 20, 20, '#1d2333', '#7c869c', 4)
    return o + f'<circle class="me {kind}" cx="347" cy="107" r="10" fill="#38b6f0"/>'
s = f'<svg class="ph" viewBox="-14 -14 460 916" role="img" aria-label="An animated drawing of the app: you walk to a mill, talk to a miller, fight a large rat, and rest at an inn with a friend." font-family="{SANS}"><rect x="-10" y="-10" width="452" height="908" rx="44" fill="#06080d" stroke="#17352f" stroke-width="7"/><clipPath id="ph"><rect width="432" height="888" rx="34"/></clipPath><g clip-path="url(#ph)"><rect width="432" height="888" fill="#0a0c12"/>'
for i, (body, view, hp, mx, mv, kind) in enumerate(SC):
    s += f'<g class="sc{" on" if not i else ""}">' + r(0, 172, 432, 404, '#07090d', rx=0) + r(0, 576, 432, 312, '#121724', rx=0) + top(view, hp, mx, mv, kind) + body + '</g>'
s += r(0, 830, 432, 58, '#10141e', rx=0) + r(14, 838, 40, 38, '#1d2333') + '<path d="M24 850h20v14h-20zM28 860h12M28 855h2M33 855h2M38 855h2" fill="none" stroke="#98a2b8" stroke-width="1.5"/>' + r(62, 838, 304, 38, '#141926', '#262d40') + t(76, 862, 'Type a command', 15, '#6d768b') + r(374, 838, 44, 38, '#1d2333') + '<path d="M388 849l16 8l-16 8l4 -8z" fill="#e8ecf5"/></g></svg>'
open('_includes/phone.svg', 'w').write(s + '\n')
print(len(s))
