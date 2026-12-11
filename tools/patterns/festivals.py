# still. festival icons — original line drawings on a 48×48 grid. One colour (the accent). No deities.
import math, random
def f(v): return f'{v:.1f}'.rstrip('0').rstrip('.')
def circ(cx, cy, r): return f'M{f(cx)} {f(cy-r)}a{f(r)} {f(r)} 0 1 1 0 {f(2*r)} {f(r)} {f(r)} 0 0 1 0-{f(2*r)}z'
def P(a, r, cx=24, cy=24): return cx + r*math.cos(a), cy + r*math.sin(a)
def star(cx, cy, R, r, n=5, rot=-math.pi/2):
    pts = [P(rot + k*math.pi/n, R if k % 2 == 0 else r, cx, cy) for k in range(2*n)]
    return 'M' + 'L'.join(f'{f(x)} {f(y)}' for x, y in pts) + 'z'
def rays(cx, cy, r1, r2, n, rot=0, dots=None):
    d = ''
    for k in range(n):
        a = rot + 2*math.pi*k/n
        x1, y1 = P(a, r1, cx, cy); x2, y2 = P(a, r2, cx, cy)
        d += f'M{f(x1)} {f(y1)}L{f(x2)} {f(y2)}'
        if dots: d += circ(*P(a, dots, cx, cy), .7)
    return d
def petals(cx, cy, r0, r1, n, w, rot=0):
    d = ''
    for k in range(n):
        a = rot + 2*math.pi*k/n
        x0, y0 = P(a, r0, cx, cy); x1, y1 = P(a, r1, cx, cy)
        rm = (r0 + r1)/2
        c1 = P(a - w, rm, cx, cy); c2 = P(a + w, rm, cx, cy)
        d += f'M{f(x0)} {f(y0)}Q{f(c1[0])} {f(c1[1])} {f(x1)} {f(y1)}Q{f(c2[0])} {f(c2[1])} {f(x0)} {f(y0)}z'
    return d
def scallop(cx, cy, r, n, depth):
    # bumpy circle: n arcs bulging outward
    d = ''
    for k in range(n):
        a0 = 2*math.pi*k/n; a1 = 2*math.pi*(k+1)/n; am = (a0+a1)/2
        x0, y0 = P(a0, r, cx, cy); x1, y1 = P(a1, r, cx, cy); xc, yc = P(am, r + depth*2, cx, cy)
        d += (f'M{f(x0)} {f(y0)}' if k == 0 else '') + f'Q{f(xc)} {f(yc)} {f(x1)} {f(y1)}'
    return d + 'z'
def snowflake():
    d = ''
    for k in range(6):
        a = -math.pi/2 + k*math.pi/3
        x, y = P(a, 18); d += f'M24 24L{f(x)} {f(y)}'
        for rr, ln in ((9, 5), (14, 3.5)):
            bx, by = P(a, rr)
            for s in (-1, 1):
                ex, ey = bx + ln*math.cos(a + s*0.8), by + ln*math.sin(a + s*0.8)
                d += f'M{f(bx)} {f(by)}L{f(ex)} {f(ey)}'
    return d + circ(24, 24, 3)
def crescent(cx, cy, R, ox, oy, r):
    # outer circle (cx,cy,R) minus inner circle (cx+ox, cy+oy, r)
    dx, dy = ox, oy; dd = math.hypot(dx, dy)
    a = (R*R - r*r + dd*dd)/(2*dd); h = math.sqrt(max(R*R - a*a, 0))
    mx, my = cx + a*dx/dd, cy + a*dy/dd
    p1 = (mx + h*dy/dd, my - h*dx/dd); p2 = (mx - h*dy/dd, my + h*dx/dd)
    return (f'M{f(p1[0])} {f(p1[1])}A{f(R)} {f(R)} 0 1 0 {f(p2[0])} {f(p2[1])}'
            f'A{f(r)} {f(r)} 0 1 1 {f(p1[0])} {f(p1[1])}z')
def blob(cx, cy, r, seed, n=9, amp=.28):
    rnd = random.Random(seed); pts = []
    for k in range(n):
        a = 2*math.pi*k/n; rr = r*(1 + rnd.uniform(-amp, amp)); pts.append(P(a, rr, cx, cy))
    d = ''
    for k in range(n):
        p0 = pts[k]; p1 = pts[(k+1) % n]; m = ((p0[0]+p1[0])/2, (p0[1]+p1[1])/2)
        if k == 0:
            pm = pts[-1]; d += f'M{f((pm[0]+p0[0])/2)} {f((pm[1]+p0[1])/2)}'
        d += f'Q{f(p0[0])} {f(p0[1])} {f(m[0])} {f(m[1])}'
    return d + 'z'
def holly_leaf(x0, y0, x1, y1, w):
    L = math.hypot(x1-x0, y1-y0); ux, uy = (x1-x0)/L, (y1-y0)/L; nx, ny = -uy, ux
    d = f'M{f(x0)} {f(y0)}'; side = []
    for s in (1, -1):
        pts = []
        for t, ww in ((.25, w), (.5, w*.75), (.75, w*.9)):
            pts.append((x0 + ux*L*t + nx*ww*s, y0 + uy*L*t + ny*ww*s))
        side.append(pts)
    for (px, py) in side[0]: d += f'Q{f((px+x0)/2 + nx*0)} {f(py)} {f(px)} {f(py)}'
    d = f'M{f(x0)} {f(y0)}'
    def zig(pts, s):
        out = ''; prev = (x0, y0)
        for (px, py) in pts + [(x1, y1)]:
            mx, my = (prev[0]+px)/2 - nx*s*2.2, (prev[1]+py)/2 - ny*s*2.2
            out += f'Q{f(mx)} {f(my)} {f(px)} {f(py)}'; prev = (px, py)
        return out
    d += zig(side[0], 1)
    back = list(reversed(side[1]))
    prev = (x1, y1)
    for (px, py) in back + [(x0, y0)]:
        mx, my = (prev[0]+px)/2 + nx*2.2, (prev[1]+py)/2 + ny*2.2
        d += f'Q{f(mx)} {f(my)} {f(px)} {f(py)}'; prev = (px, py)
    return d + f'zM{f(x0)} {f(y0)}L{f(x1)} {f(y1)}'

F = {
# ── Diwali
'diya': 'M7 28h34c-1.5 7-8.5 11-17 11S8.5 35 7 28zM41 28c1.5-1 2.5-2.5 2.5-4M14 32.5c3 1.6 6.5 2.3 10 2.3s7-.7 10-2.3M24 23c-3.5-2.5-4-7 0-13 4 6 3.5 10.5 0 13zM24 20.5c-1.3-1-1.4-2.8 0-5 1.4 2.2 1.3 4 0 5zM24 23v5M14 17l2.5 2M34 17l-2.5 2M24 4v2.5',
'kandil': 'M24 3v6M24 9l11 10-11 12-11-12zM13 19h22M19 13.5L24 31M29 13.5L24 31M17 26l-2 10M24 31v10M31 26l2 10' + circ(15, 37.5, 1.2) + circ(24, 42.5, 1.2) + circ(33, 37.5, 1.2),
'rangoli': petals(24, 24, 5, 17, 8, .32) + circ(24, 24, 3) + ''.join(circ(*P(2*math.pi*k/8 + math.pi/8, 15), .9) for k in range(8)),
'burst': rays(24, 24, 5, 14, 12, dots=17.5) + circ(24, 24, 1.6),
'sparkler': 'M8 41L25 24' + rays(29, 20, 3, 9, 9, .2) + circ(29, 20, 1.2) + circ(39, 12, .8) + circ(36, 30, .8) + circ(20, 11, .8),
'marigold': scallop(24, 24, 13, 14, 1.4) + scallop(24, 24, 7.5, 9, 1.1) + circ(24, 24, 2.5),
'toran': 'M4 10q20 9 40 0' + ''.join(f'M{x} {y}c-3 4-3 9 0 13 3-4 3-9 0-13zM{x} {y+2}v8' for x, y in ((10, 13), (17, 15.5), (24, 16.3), (31, 15.5), (38, 13))),
# ── Christmas
'tree': 'M24 11l8 9h-4l7 8h-5l8 9H10l8-9h-5l7-8h-4zM21 37h6v6h-6z' + star(24, 7, 4, 1.8) + circ(20, 25, 1) + circ(28, 32, 1) + circ(18, 33, 1),
'bauble': circ(24, 28, 12) + 'M20.5 12.5h7v4h-7zM24 12.5c-2.5-3-.5-7 2.5-6M12.6 24.5c7 3.3 15.8 3.3 22.8 0M12.6 31.5c7 3.3 15.8 3.3 22.8 0' + star(24, 28, 2.6, 1.1),
'snowflake': snowflake(),
'gift': 'M9 20h30v7H9zM11 27h26v14H11zM24 20v21M24 20c-4-.5-9-4-6.5-8 3-2.5 6 3 6.5 8zM24 20c4-.5 9-4 6.5-8-3-2.5-6 3-6.5 8z',
'cane': 'M19 43V16a9.5 9.5 0 0 1 19 0v4h-6v-4a3.5 3.5 0 0 0-7 0v27zM19 37l6-4M19 30l6-4M19 23l6-4M21 11l4.5 4M29 7.5l.5 6M35.5 10.5l-4.5 4',
'holly': holly_leaf(24, 26, 8, 14, 5.5) + holly_leaf(24, 26, 40, 14, 5.5) + circ(24, 29, 3) + circ(19.5, 32, 2.6) + circ(28.5, 32, 2.6),
'bell': 'M24 9c-7 0-10 6-10 13v8l-4 5h28l-4-5v-8c0-7-3-13-10-13zM20.5 35a3.5 3.5 0 0 0 7 0M24 9V6M24 6c-3-3-8-2-8 1s5 2 8-1zM24 6c3-3 8-2 8 1s-5 2-8-1zM17 22c0-4 2-7 4.5-8',
'star': star(24, 25, 17, 7),
# ── New year
'rocket': 'M27 9l9-3-3 9-11 11-6-6zM16 20l-5 1-3 4 7 1M28 32l-1 5-4 3-1-7M17 31l-8 8M14 28l-4 4M20 34l-4 4' + circ(29.5, 14.5, 2.2),
'popper': 'M8 41l8-22 13 13zM11.5 31.5l6 6M13.5 25l8.5 8.5M27 12l2.5-5M34 17l5-2M35 24h5M21 10l-1.5-4.5M31 27q2-2 4 0t4 0' + circ(37, 9, 1) + circ(42, 20, 1) + circ(25, 5, 1),
'balloon': 'M24 5c-7 0-11 5.5-11 12 0 7.5 6 13.5 11 13.5S35 24.5 35 17c0-6.5-4-12-11-12zM21.8 30.5l2.2 3 2.2-3M24 33.5c-3.5 3 3.5 5.5 0 10M17.5 14a7 7 0 0 1 3.5-4',
'clock': circ(24, 26, 15) + 'M24 26v-9M24 26l-2.5-6M24 14v2M36 26h-2M24 38v-2M12 26h2M17 7l2 3.5M31 7l-2 3.5M24 5v4' + circ(24, 26, 1.3),
'jan1': 'M10 11h28a2 2 0 0 1 2 2v26a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V13a2 2 0 0 1 2-2zM8 18h32M16 7v7M32 7v7M21 26.5l3.5-2.5v12M20.5 36h8',
'streamer': 'M5 12c5-5 9 5 14 0s9 5 14 0 7 3 10 1M6 34c3-8 9-4 8 1s-7 2-3-4 10-1 12-6M28 40c4-3 6 3 10 0',
# ── Holi
'splash': blob(22, 25, 11, 4) + circ(37, 12, 2.2) + circ(40, 21, 1.4) + circ(8, 12, 1.8) + circ(38, 36, 1.6) + circ(12, 41, 1.3),
'pichkari': 'M13 20h20v8H13zM33 22.5h5v3h-5zM38 24h3M13 24H6M6 19.5v9M17 20v8M29 20v8M10 20v-4M10 28v4' + circ(43.5, 18, 1) + circ(45, 24, 1) + circ(43.5, 30, 1),
'gulal': 'M7 30h34c-1 6.5-7.5 10.5-17 10.5S8 36.5 7 30zM12 30c1.5-7.5 6.5-12 12-12s10.5 4.5 12 12' + circ(19, 25, .9) + circ(25, 22.5, .9) + circ(29, 26.5, .9) + circ(22, 27.5, .9) + circ(15.5, 13, 1.2) + circ(32, 11, 1.2) + circ(24, 8, 1),
'drop': 'M24 7c6 9 10.5 14 10.5 20.5a10.5 10.5 0 0 1-21 0C13.5 21 18 16 24 7zM18.5 28.5a5.5 5.5 0 0 0 4.5 5',
'dhol': 'M10 14c2.5 0 4 4.5 4 10s-1.5 10-4 10-4-4.5-4-10 1.5-10 4-10zM10 14c9-3 19-3 28 0M10 34c9 3 19 3 28 0M38 14c2.5 0 4 4.5 4 10s-1.5 10-4 10M15 14l4.5 21 4.5-22 4.5 22 4.5-21M12 14c3-8 21-8 24 0',
'flower': petals(24, 24, 3.5, 16, 5, .42, -math.pi/2) + circ(24, 24, 3),
# ── Eid
'moon': crescent(21, 25, 15, 7, -5, 12.5) + star(36, 13, 5, 2.1),
'fanoos': circ(24, 5, 2) + 'M17 14c0-4 3-7 7-7s7 3 7 7zM15 14h18v3H15zM15 17l-2 6 2 12h18l2-12-2-6zM19 17l-1 6 1 12M29 17l1 6-1 12M17 35h14l-2 4H19zM24 39v4M24 30c-2-1.5-2-4 0-7 2 3 2 5.5 0 7z',
'arch': 'M9 42V22c0-7 8-11 15-17 7 6 15 10 15 17v20zM15 42V24c0-4 5-7 9-11 4 4 9 7 9 11v18M5 42h38' + crescent(24, 22, 3.6, 1.8, -1.2, 3),
'rub': 'M12 12h24v24H12zM24 7l17 17-17 17L7 24z' + circ(24, 24, 4),
'dome': 'M5 41h38M10 41V29h28v12M12 29c0-7 6-10 12-13 6 3 12 6 12 13M24 16v-5M21 41v-6a3 3 0 0 1 6 0v6M4 41V20M4 20l1.5-4 1.5 4v21M44 41V20M44 20l-1.5-4-1.5 4v21' + crescent(24, 8, 2.5, 1.3, -.9, 2.1),
# ── Pongal / Sankranti
'pot': 'M16 18h16M17 18c-6 3.5-9 8-9 13 0 6 7 10 16 10s16-4 16-10c0-5-3-9.5-9-13M18 18v-3h12v3M16 15c-1-3 2-5 4-3 1-3.5 5.5-3.5 7 0 2-2 5.5-.5 5 3M32.5 15c1.5 2.5 2 4.5 1.5 7M11 29c8.5 3 17.5 3 26 0' + circ(16, 33.5, .9) + circ(24, 34.8, .9) + circ(32, 33.5, .9),
'cane2': 'M15 44l4-35M19.5 44l4-35M27 44l2-33M31.5 44l2-33M15.8 36.5h4.5M16.8 27.5h4.5M17.8 18.5h4.5M28 35h4.5M28.6 25h4.5M29.3 15h4.5M21.5 9c-4-3-9-3-13 0M21.5 9c1-4 4-6 8-6M31.5 11c3-4 7-5 10-3',
'kite': 'M24 4l12 14-12 18-12-18zM12 18h24M24 4v32M24 36c-3.5 2.5 3.5 4.5 0 8M21 39l2.2 1.2M27 41l-2.2 1.2',
'sun': circ(24, 24, 8) + rays(24, 24, 12, 17, 12, math.pi/12),
'kolam': ''.join(circ(x, y, 1) for x in (14, 24, 34) for y in (14, 24, 34)) +
         'M24 8c4 0 5 3 5 6s-2 5-5 5-5-2-5-5 1-6 5-6zM40 24c0 4-3 5-6 5s-5-2-5-5 2-5 5-5 6 1 6 5zM24 40c-4 0-5-3-5-6s2-5 5-5 5 2 5 5-1 6-5 6zM8 24c0-4 3-5 6-5s5 2 5 5-2 5-5 5-6-1-6-5zM19 14l-5 5M29 14l5 5M29 34l5-5M19 34l-5-5',
'paddy': 'M24 44C24 30 22 18 17 8M24 44c1-10 5-18 12-24M24 44c-2-7-6-12-12-15' +
         ''.join(f'M{f(x)} {f(y)}c-2-1-2.5-3-1.5-4.5 2 .5 3 2.5 1.5 4.5z' for x, y in ((19.5, 14), (21, 19), (22, 25), (31, 24.5), (34, 21))),
# ── Onam
'pookalam': circ(24, 24, 18) + petals(24, 24, 9, 17.5, 12, .2) + circ(24, 24, 9) + petals(24, 24, 2.5, 8.5, 6, .45, math.pi/6) + circ(24, 24, 1.5),
'boat': 'M4 31c10 4 26 4 35 0 2-6 3.5-14 7-19-4 3-6.5 10-9.5 15.5M4 31c-1.5-1.5-.5-3 1.5-3h33M10 28l-3.5-7M16 28l-3.5-7M22 28l-3.5-7M28 28l-3.5-7M6 39q2.5-2 5 0t5 0 5 0 5 0 5 0 5 0',
'leaf': 'M5 33c3-15 24-22 39-17-3 15-24 22-39 17zM5 33L44 16M14 29l1-6M21 26l2-7M28 23l3-6M15 29l6 3M22 26l6 3M29 23l6 2' ,
'kuda': 'M6 25c0-10 8-17 18-17s18 7 18 17zM24 25v15c0 2.5-3.5 2.5-3.5 0M24 8V4M24 8c-5 4-7 10-7 17M24 8c5 4 7 10 7 17M6 25q2 3 4 0t4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0',
'vilakku': 'M14 43h20l-3-4H17zM24 39V24M21 31h6M22 35h4M13 24h22c-1.2 4-5.5 6-11 6s-9.8-2-11-6zM24 20c-2-1.5-2-3.5 0-6.5 2 3 2 5 0 6.5zM16 22c-1.5-1-1.5-3 0-5 1.5 2 1.5 4 0 5zM32 22c-1.5-1-1.5-3 0-5 1.5 2 1.5 4 0 5zM24 13.5V5' + circ(24, 4, 1.2),
'palm': 'M25 44c1.5-10 0-20-3-27M22 17c-5-4-12-4-16 1M22 17c-2-6-7-10-12-10M22 17c2-6 8-9 14-8M22 17c5-2 12 0 16 5M22 17c3 2 6 6 6 11' + circ(20.5, 20.5, 1.6) + circ(24, 21, 1.6),
# ── National (Republic / Independence day)
'flag': 'M10 43V5M10 7c8-3 14 3 22 0v19c-8 3-14-3-22 0zM10 13.3c8-3 14 3 22 0M10 19.6c8-3 14 3 22 0' + circ(21, 16.5, 2.2) + 'M7 43h6',
'chakra': circ(24, 24, 16) + circ(24, 24, 2.5) + rays(24, 24, 2.5, 16, 24),
'bugle': 'M6 22v5M6 24.5h20M26 20.5l14-8v24l-14-8zM12 24.5c0 6 12 6 12 0',
# ── Navratri
'dandiya': 'M8 37L36 9M11 40L39 12M8 37l3 3M36 9l3 3M12 11l28 28M9 14L37 42M12 11l-3 3M40 39l-3 3' + circ(6, 41, 1.5) + circ(42, 41, 1.5),
'garbo': 'M17 18c-6 3.5-9 8-9 13 0 6 7 10 16 10s16-4 16-10c0-5-3-9.5-9-13zM18 18v-3h12v3M24 12c-2-1.5-2-4 0-7 2 3 2 5.5 0 7z' + ''.join(circ(x, y, 1.1) for x, y in ((16, 26), (24, 24.5), (32, 26), (13, 32.5), (20, 31.5), (28, 31.5), (35, 32.5), (24, 37.5))),
# ── Teachers' day
'board': 'M6 9h36v25H6zM13 34l-4 8M35 34l4 8M11 25l3.5-9 3.5 9M12.3 21.8h4.4M21 20.5h6M24 17.5v6M31 16q2-2 4 0t4 0M31 22q2-2 4 0M31 28h6M10 30h4',
'thanks': 'M8 12h32v24H8zM8 12l16 12 16-12M24 32c-4.5-2.8-6.5-4.6-6.5-6.8a3.2 3.2 0 0 1 6.5-.8 3.2 3.2 0 0 1 6.5.8c0 2.2-2 4-6.5 6.8z',
}
FILL = {
 'flower': circ(24, 24, 3), 'moon': '', 'rangoli': circ(24, 24, 3),
}
FILL = {k: v for k, v in FILL.items() if v}

def egg(cx, cy, s=1):
    return (f'M{f(cx)} {f(cy-15*s)}c{f(7*s)} 0 {f(12*s)} {f(10*s)} {f(12*s)} {f(18*s)}s{f(-5*s)} {f(12*s)} {f(-12*s)} {f(12*s)}'
            f'-{f(12*s)} {f(-5*s)} {f(-12*s)} {f(-12*s)}S{f(cx-7*s)} {f(cy-15*s)} {f(cx)} {f(cy-15*s)}z')
F.update({
# ── Easter
'egg': egg(24, 22) + 'M12.6 24l3.8-3 3.8 3 3.8-3 3.8 3 3.8-3 3.8 3 3.8-3M13 30.5h22' + circ(19, 13.5, 1) + circ(28, 15, 1) + circ(24, 36, 1),
'lily': 'M24 44V26M24 26c-3-4-10-6-13-14 6 0 10 3 13 8 3-5 7-8 13-8-3 8-10 10-13 14zM24 20c-1-5 0-10 0-14 0 4 1 9 0 14M24 36c4-4 9-5 12-3-3 3-8 4-12 3M21 18l-1-4M27 18l1-4',
'chick': 'M9 28h30c0 8-7 13-15 13S9 36 9 28zM9 28l4-3 4 3 4-3 3 3 3-3 4 3 4-3 4 3M24 25c-5 0-8-3.5-8-8s3.5-8 8-8 8 3.5 8 8M30 15l4 1.5-4 1.5' + circ(26.5, 14.5, 1),
'basket': 'M6 22h36l-4 19H10zM14 22c0-9 4.5-14 10-14s10 5 10 14M9 29h30M11 35h26M18 22l1 19M30 22l-1 19M24 22v19',
# ── Women's Day
'venus': circ(24, 18, 11) + 'M24 29v15M17.5 37.5h13',
'megaphone': 'M8 20h7l17-9v26l-17-9H8zM15 20v8M12 28l3 10h4l-2-10M37 18c2 2 2 10 0 12M41 14c4 4 4 16 0 20',
'heart': 'M24 41C12 33.5 6 27 6 19.5A9.5 9.5 0 0 1 24 15a9.5 9.5 0 0 1 18 4.5C42 27 36 33.5 24 41z',
# ── Tamil New Year
'mango': 'M21 12c9-1 17 7 16 18-1 9-8 13-15 12-8-1-12-7-11-15 1-6 4-14 10-15zM21 12c0-3-1-6-3-8M21 9c4-5 11-6 16-3-4 4-10 5-16 3z',
'neem': 'M8 42C18 32 28 18 40 6' + ''.join(f'M{f(x)} {f(y)}q{f(a)} {f(b)} {f(c)} {f(d)}q{f(-a*.2+c*.0)} {f(b*.0-4)} {f(-c)} {f(-d)}' for x, y, a, b, c, d in ()) +
        ''.join(petals(0, 0, 0, 0, 1, 0) for _ in ()) + 'M14 36c-5-1-7-4-7-7 4 0 6 3 7 7zM14 36c1-5 4-7 7-7 0 4-3 6-7 7zM21 28c-5-1-7-4-7-7 4 0 6 3 7 7zM21 28c1-5 4-7 7-7 0 4-3 6-7 7zM28 20c-5-1-7-4-7-7 4 0 6 3 7 7zM28 20c1-5 4-7 7-7 0 4-3 6-7 7z' + circ(39, 13, 1.3) + circ(35, 6, 1.3) + circ(42, 8, 1.1),
'thali': circ(24, 26, 17) + circ(24, 26, 13) + circ(18, 23, 4) + circ(29, 21, 3.5) + circ(28, 31, 4.5) + 'M17 32l2 1.5',
# ── Ganesh Chaturthi (no deity: modak, hibiscus, drum, durva)
'modak': 'M24 6c-2 6-14 14-14 24 0 6 6 10 14 10s14-4 14-10C38 20 26 12 24 6zM24 6c-3 10-6 18-6 33M24 6c3 10 6 18 6 33M24 6c-1 10-1 22 0 34M10 32c4 2 24 2 28 0',
'hibiscus': petals(24, 24, 2.5, 16, 5, .55, -math.pi/2) + 'M24 24l9 9' + circ(34, 34, 1.2) + circ(31, 36, 1) + circ(36, 31, 1),
'laddoo': circ(16, 33, 7) + circ(32, 33, 7) + circ(24, 20, 7) + 'M6 41h36' + circ(14, 31, .7) + circ(30, 35, .7) + circ(26, 18, .7),
# ── Ayudha / Saraswati Puja
'veena': 'M8 40a6 6 0 1 1 8.5-8.5L36 12M10 38l26-26M36 12l4-4M34 8l6 6' + circ(37, 23, 5) + 'M31 18l2 2M11 33l4 4M14 30l4 4M19 25l4 4M24 20l4 4',
'wrench': 'M28 6a9 9 0 0 0-8 12L7 31a3.5 3.5 0 0 0 5 5l13-13a9 9 0 0 0 12-8l-5 5-5-1-1-5 5-5c-1-.6-2-1-3-1z',
'hammer': 'M14 12h18l5 5-5 4H14zM21 21v21M26 21v21M21 42h5',
'books': 'M8 41h32M10 41V22h7v19M17 41V16h8v25M25 41l5-21 7 1.7-5 21M12 26h3M19 21h4M19 36h4',
# ── Guru Nanak Jayanti (no faces/figures)
'gurdwara': 'M5 42h38M10 42V28h28v14M13 28c0-6 5-9 11-13 6 4 11 7 11 13M24 15v-4' + circ(24, 9, 1.8) + 'M20 42v-7a4 4 0 0 1 8 0v7M4 42V24l3-3 3 3M38 24l3-3 3 3v18',
# ── Children's Day
'rose': 'M24 22c-6 0-9-4-9-9 3 1 5 0 6-3 2 2 4 2 6 0 1 3 3 4 6 3 0 5-3 9-9 9zM21 13c1 3 5 3 6 0M24 22v22M24 33c-4-3-9-3-12 0 3 3 9 3 12 0M24 28c3-3 7-3 10-1-3 3-7 3-10 1',
'boat2': 'M5 30h38l-6 9H11zM10 30l14-21 14 21M24 9v21M24 16l8 14',
'spintop': 'M24 4v6M12 18h24l-12 22zM12 18c3-6 21-6 24 0M15 25h18M19 32h10',
'crayon': 'M10 40l4-12L32 10l6 6-18 18zM14 28l6 6M28 14l6 6M10 40l5.5-1.5M24 18l6 6',
'ball': circ(24, 24, 16) + 'M8 24c8-4 24-4 32 0M24 8c-6 8-6 24 0 32M12 13c6 4 18 4 24 0M12 35c6-4 18-4 24 0',
# ── Independence day extra
'dove': 'M8 26c6-2 11 0 15 4 3-4 6-12 4-21 8 4 12 12 11 21l6 2-6 3c-3 6-10 9-17 8-5-1-9-6-13-17zM38 30l-4-2M17 33c3 0 6-1 8-3' + circ(38, 26, .9),
'bow': 'M12 6c16 4 26 14 30 30M12 6l30 30M8 40l26-26M30 14l4 0 0-4M8 40l1-4M8 40l4-1',
})

def splash(cx, cy, seed):
    rnd = random.Random(seed); n = 14; pts = []
    for k in range(n):
        a = 2*math.pi*k/n; r = (13 if k % 2 == 0 else 8) * rnd.uniform(.8, 1.2); pts.append(P(a, r, cx, cy))
    d = ''
    for k in range(n):
        p0 = pts[k]; p1 = pts[(k+1) % n]; m = ((p0[0]+p1[0])/2, (p0[1]+p1[1])/2)
        if k == 0: pm = pts[-1]; d += f'M{f((pm[0]+p0[0])/2)} {f((pm[1]+p0[1])/2)}'
        d += f'Q{f(p0[0])} {f(p0[1])} {f(m[0])} {f(m[1])}'
    return d + 'z'
F.update({
'streamer': 'M3 9q21 10 42 0' + ''.join(f'M{f(x-3.5)} {f(y)}L{f(x)} {f(y+8)}L{f(x+3.5)} {f(y)}' for x, y in ((9, 11.6), (17, 13.8), (25, 14.4), (33, 13.3), (40.5, 11))) +
            'M3 27q21 10 42 0' + ''.join(f'M{f(x-3.5)} {f(y)}L{f(x)} {f(y+8)}L{f(x+3.5)} {f(y)}' for x, y in ((9, 29.6), (17, 31.8), (25, 32.4), (33, 31.3), (40.5, 29))),
'splash': splash(22, 26, 3) + circ(38, 11, 2.2) + circ(41.5, 19, 1.3) + circ(7, 10, 1.8) + circ(39, 38, 1.6) + circ(9, 41, 1.3),
'gurdwara': 'M4 42h36M9 42V29h26v13M11 29c0-6 5-9.5 11-13.5 6 4 11 7.5 11 13.5M22 15.5V11M18 42v-7a4 4 0 0 1 8 0v7M44 42V5M44 6l-7 3 7 3' + circ(22, 9, 1.6) + 'M5 29h3v-3c0-1.5.8-2.5 1.5-3 .7.5 1.5 1.5 1.5 3v3',
'veena': 'M15 33L38 10M18 36L41 13M38 10l2-4 4 2-2 4' + circ(12, 37, 7.5) + circ(33, 23, 4.5) + 'M22 26l3 3M26 22l3 3M30 18l3 3M34 14l3 3',
'bow': 'M10 6c18 2 30 14 32 32M10 6l32 32M8 40L35 13M35 13l-5.5.8M35 13l-.8 5.5M8 40l1-4.5M8 40l4.5-1M11 37l-4.5.5M11 37l-.5 4.5',
'modak': 'M24 6c-2 6-13 14-13 23 0 6 6 9 13 9s13-3 13-9C37 20 26 12 24 6zM24 6c-3 10-6 18-6 31.5M24 6c3 10 6 18 6 31.5M24 6c-.5 10-.5 22 0 32M5 42h38',
'hammer': 'M10 10h20l6 4-6 4H10zM18 18v24h6V18',
})
