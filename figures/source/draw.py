"""Draws the figures of the two pages. Tilings are checked in exact integer arithmetic, and the numbers in the
captions are counted and asserted here. The plan of a quarter-plane and the two infinite regions are sketches.
Run: python3 -I draw.py [CHROME]   writes ../*.svg, and with the path of a headless Chrome also the preview images."""
import math, random, re, subprocess, sys, tempfile
from collections import Counter
from fractions import Fraction
from itertools import combinations, permutations, product
from pathlib import Path

HERE = Path(__file__).resolve().parent; OUT = HERE.parent

# Every theme has one glaze. g: the glaze itself, which also separates tiles; a-d and p (quiet): fills; l, m: lines, quiet lines;
# t, u, w: numbers on a or b, on c, on p. Style sheets name the same colours.
INK = "#1f2b33"
SEA = dict(g="#12605f", a="#8fc9bd", b="#ffffff", c="#f3d58a", d="#ffffff", p="#1f7473", l="#ffffff", m="#8fc9bd", t="#0b4342", u=INK, w="#ffffff")
OXBLOOD = dict(g="#8a2c36", a="#eab0a0", b="#ffffff", c="#f3d58a", d="#ffffff", p="#a0424a", l="#ffffff", m="#eab0a0", t="#6d1d27", u=INK, w="#ffffff")
OCHRE = dict(g="#e0aa3e", a=INK, b="#8a2c36", c="#ffffff", d=INK, p="#f3d58a", l=INK, m="#6b5320", t="#ffffff", u=INK, w=INK)
SKY = dict(g="#a9cbdc", a=INK, b="#8a2c36", c="#1b6a88", d=INK, p="#c9e0ea", l=INK, m="#527080", t="#ffffff", u="#ffffff", w=INK)
MIXED = dict(g="#ffffff", a="#12605f", b="#8a2c36", c="#e0aa3e", d=INK, p="#a9cbdc", l=INK, m=INK, t="#ffffff", u=INK, w=INK)

# The digits of Familjen Grotesk Bold (SIL Open Font License, see ../../fonts), as outlines: advance width, path; 1200 units to the em.
DIGITS = [
    (680, "M340 -14Q186 -14 110 93Q34 200 34 390Q34 580 110 687Q186 794 340 794Q495 794 570 687Q646 580 646 390Q646 200 570 93Q495 -14 340 -14ZM340 118Q411 118 444 186Q478 254 478 390Q478 526 444 594Q411 662 340 662Q269 662 236 594Q202 526 202 390Q202 254 236 186Q269 118 340 118Z"),
    (680, "M82 0V122H267V532H99L98 640L146 644Q191 648 220 658Q250 669 268 697Q286 725 295 780H429V122H598V0Z"),
    (680, "M54 0V132Q137 195 199 246Q261 296 305 338Q371 400 404 450Q438 500 438 555Q438 605 410 636Q381 668 327 668Q266 668 235 628Q204 589 204 524H54Q54 605 85 666Q116 727 178 760Q239 794 330 794Q459 794 530 728Q600 663 600 556Q600 479 560 414Q520 350 441 279Q407 248 366 216Q324 183 283 156V132H626V0Z"),
    (680, "M338 -13Q262 -13 206 8Q149 29 112 65Q74 101 56 146Q38 191 38 240H196Q201 190 236 152Q270 113 338 113Q402 113 434 147Q466 181 466 229Q466 291 416 326Q366 360 281 360H246V470L334 564Q352 583 370 600Q389 617 409 630V654H82V780H592V648L414 473V449Q513 434 570 380Q628 326 628 232Q628 158 592 103Q556 48 491 18Q426 -13 338 -13Z"),
    (680, "M35 179V313L361 780H535V774L280 414Q264 392 247 370Q230 348 207 325V301H645V179ZM391 0V240H395V432H536V239H540V0Z"),
    (680, "M335 -12Q258 -12 205 10Q152 31 119 65Q86 99 70 138Q54 176 52 210H210Q213 188 228 166Q242 144 270 129Q299 114 340 114Q407 114 438 157Q470 200 470 267Q470 336 435 376Q400 416 338 416Q303 416 279 403Q255 390 240 372Q226 355 219 340H65L112 780H576V654H239L217 468H241Q261 497 296 514Q330 530 385 530Q461 530 516 498Q571 465 602 406Q632 347 632 269Q632 185 596 122Q560 59 494 24Q427 -12 335 -12Z"),
    (680, "M345 -14Q251 -14 186 23Q120 60 86 124Q52 187 52 266Q52 329 71 384Q90 440 120 491Q150 542 183 588Q185 590 200 610Q214 630 236 660Q257 690 280 722Q304 754 325 780H514V774Q495 751 448 696Q401 640 342 565Q306 519 286 492Q267 465 264 460H288Q305 474 333 489Q361 504 407 504Q471 504 523 474Q575 445 606 390Q636 335 636 260Q636 183 602 120Q568 58 504 22Q439 -14 345 -14ZM347 106Q410 106 446 146Q483 185 483 254Q483 325 446 364Q409 402 347 402Q281 402 244 360Q206 319 206 255Q206 216 222 182Q237 148 268 127Q300 106 347 106Z"),
    (680, "M120 0V6L376 496Q402 546 423 574Q444 602 472 624V648H60V780H620V642L300 0Z"),
    (680, "M340 -14Q195 -14 116 48Q36 111 36 208Q36 280 79 328Q122 376 192 397V421Q136 441 102 482Q68 524 68 588Q68 646 98 692Q128 739 188 766Q248 794 338 794Q469 794 540 736Q612 678 612 586Q612 522 580 482Q547 441 488 421V397Q561 376 602 328Q644 279 644 208Q644 145 610 95Q575 45 508 16Q440 -14 340 -14ZM340 106Q408 106 444 140Q480 175 480 229Q480 284 444 318Q408 352 340 352Q273 352 236 318Q200 284 200 229Q200 175 236 140Q273 106 340 106ZM340 466Q397 466 428 494Q459 523 459 570Q459 617 428 646Q397 674 340 674Q284 674 252 646Q221 617 221 570Q221 523 252 494Q284 466 340 466Z"),
    (680, "M166 0V6Q186 29 232 84Q279 140 338 215Q374 261 394 288Q413 316 416 320H392Q376 307 348 292Q320 276 273 276Q209 276 157 306Q105 336 74 390Q44 445 44 520Q44 598 78 660Q112 722 177 758Q242 794 335 794Q430 794 495 757Q560 720 594 656Q628 593 628 514Q628 452 609 396Q590 340 560 290Q530 239 497 192Q495 190 480 170Q466 150 444 120Q423 90 400 58Q376 26 355 0ZM333 378Q399 378 436 420Q474 461 474 525Q474 565 458 598Q443 632 412 653Q380 674 333 674Q270 674 234 634Q197 595 197 526Q197 455 234 416Q272 378 333 378Z"),
]

f = lambda v: f"{v:.2f}".rstrip("0").rstrip(".") if isinstance(v, float) else str(v)
def save(name, pal, x, y, w, h, body, dark=None):
    body = "".join(body)
    rules = "".join(f".{k}{{fill:{pal[k]}}}" for k in "abcdpglmtuw") + f".s{{stroke:{pal['g']}}}.k,.q,.r,.n{{fill:none}}.k{{stroke:{pal['l']}}}.q{{stroke:{pal['m']}}}.r{{stroke:{pal['b']}}}.n{{stroke:{pal['a']}}}.o{{stroke:{pal['l']}}}.f{{stroke:{pal['l']};fill:{pal['g']}}}"
    if dark: rules += f"@media(prefers-color-scheme:dark){{.s{{stroke:{dark}}}}}"
    defs = "".join(f'<path id="n{d}" d="{p}"/>' for d, (_, p) in enumerate(DIGITS) if f'"#n{d}"' in body)
    (OUT / f"{name}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{f(x)} {f(y)} {f(w)} {f(h)}" width="{f(w * 600 / max(w, h))}" height="{f(h * 600 / max(w, h))}"><style>{rules}</style><defs>{defs}</defs>{body}</svg>\n')
def sq(x, y, s, c, sw): return f'<rect class="{c} s" x="{f(x)}" y="{f(y)}" width="{f(s)}" height="{f(s)}" stroke-width="{f(sw)}"/>'
def line(x, y, u, v, c, w, extra=""): return f'<path class="{c}" d="M{f(x)} {f(y)}L{f(u)} {f(v)}" stroke-width="{f(w)}" stroke-linecap="round"{extra}/>'
def dot(x, y, r, c, sw=None): return f'<circle class="{c}" cx="{f(x)}" cy="{f(y)}" r="{f(r)}"' + (f' stroke-width="{f(sw)}"' if sw else "") + "/>"
def num(x, y, s, n, c):
    """The number n, centred at (x, y), with letters of size s."""
    k = s / 1200; at, out = 0, []
    for d in map(int, str(n)): out.append(f'<use href="#n{d}" x="{at}"/>'); at += DIGITS[d][0]
    return f'<g class="{c}" transform="translate({f(x - at * k / 2)} {f(y + 390 * k)}) scale({k:.5f} {-k:.5f})">{"".join(out)}</g>'

# ---------------------------------------------------------------- tilings
def bouwkamp(side, sides, height=None):
    h, out = [0] * side, []
    for s in sides:
        y = min(h); x = h.index(y)
        assert h[x:x + s] == [y] * s
        h[x:x + s] = [y + s] * s; out.append((s, x, y))
    assert set(h) == {height or side}
    return check(out, side, height or side)
def check(tiles, w, h):
    assert len({s for s, *_ in tiles}) == len(tiles) and sum(s * s for s, *_ in tiles) == w * h
    assert all(0 <= x <= w - s and 0 <= y <= h - s for s, x, y in tiles)
    disjoint(tiles); return tiles
def disjoint(tiles):
    for (s, x, y), (t, u, v) in combinations(tiles, 2):
        assert x + s <= u or u + t <= x or y + s <= v or v + t <= y
S112 = bouwkamp(112, [50, 35, 27, 8, 19, 15, 17, 11, 6, 24, 29, 25, 9, 2, 7, 18, 16, 42, 4, 37, 33])
S110 = bouwkamp(110, [60, 50, 23, 27, 24, 22, 14, 7, 16, 8, 6, 12, 15, 13, 2, 28, 26, 4, 21, 3, 18, 17])
S139 = check([(80, 0, 0), (59, 80, 0), (21, 80, 59), (38, 101, 59), (26, 0, 80), (19, 26, 80), (15, 45, 80), (14, 60, 80),
    (27, 74, 80), (1, 60, 94), (13, 61, 94), (16, 45, 95), (18, 101, 97), (20, 119, 97), (7, 26, 99), (12, 33, 99), (33, 0, 106),
    (32, 61, 107), (8, 93, 107), (28, 33, 111), (24, 93, 115), (2, 117, 115), (22, 117, 117)], 139, 139)
KEPT = [
    (1, 0, 0), (2, 1, 0), (3, 0, -3), (4, -4, -3), (5, -9, -4), (6, -10, -10), (7, -4, -10), (8, -10, -18), (9, -11, -27),
    (10, -9, 1), (11, -10, 11), (12, 3, -10), (13, -24, -31), (14, -24, -18), (15, -24, -4), (16, -40, -5), (17, -2, -27),
    (18, -29, -49), (26, -50, -31), (30, -40, 11), (20, 1, 2), (29, 15, -27), (31, -10, 22), (22, -11, -49),
    (21, -50, -52), (40, -29, -89), (46, -86, -5), (47, -97, -52), (51, 21, 2), (33, 11, -60), (62, 44, -60),
    (39, -125, -5), (28, -125, -33), (37, -66, -89), (19, -116, -52), (50, -116, -102), (76, -86, 41), (67, -192, -33),
    (106, -192, 34), (23, -86, 117), (53, -63, 117), (82, -10, 53), (35, -10, 135), (69, -185, -102), (88, -63, 170),
    (118, -181, 140), (77, -66, -166), (64, -130, -166), (55, -185, -157), (34, 72, 2), (124, -309, -157), (99, 72, 36),
    (65, 106, -29), (173, -365, -33), (184, -365, 140), (66, -181, 258), (140, -115, 258), (95, 11, -155), (146, 25, 135),
    (56, -365, -89), (68, -377, -157), (141, -130, -307), (126, 106, -155), (61, 171, -29), (247, -377, -404),
    (97, -130, -404), (74, -189, 324), (44, -33, -351), (117, 25, 281), (176, -365, 324), (196, 11, -351), (25, 207, -180),
    (249, 171, 32), (188, 232, -156), (24, 232, -180), (49, 207, -229), (73, 256, -229), (122, 207, -351),
    (437, 420, -156), (102, -189, 398), (278, -365, 500), (229, -87, 398), (151, -87, 627), (78, 64, 627), (424, 142, 281),
    (429, -365, 778), (502, 64, 705), (1296, -1661, -89), (315, -692, -404), (291, 566, 281), (728, 857, -156),
    (2227, -1661, 1207), (1019, 566, 572), (3523, -5184, -89)]          # the first 94 squares of a tiling of the plane in which 1 to n are connected for every n up to 18
assert len({s for s, *_ in KEPT}) == 94
disjoint(KEPT)
def tried():
    """The squares in math/maps/grow.js are those of KEPT that meet the view, upside down, and they fill it."""
    js = (Path(__file__).resolve().parents[2] / "math/maps/grow.js").read_text(); x, y, w, h = map(int, re.search(r"VIEW = \[(.*?)\]", js)[1].split(","))
    cut = lambda a, s, b, t: max(0, min(a + s, b + t) - max(a, b)); seen = [(s, u, -v - s) for s, u, v in sorted(KEPT)]
    seen = [q for q in seen if cut(q[1], q[0], x, w) * cut(q[2], q[0], y, h)]
    assert sum(cut(u, s, x, w) * cut(v, s, y, h) for s, u, v in seen) == w * h
    assert [tuple(map(int, q)) for q in re.findall(r"\[(\d+), (-?\d+), (-?\d+)\]", js.split("VIEW = ")[0])] == seen
tried()

def touch(a, b):
    (s, x, y), (t, u, v) = a, b
    dx, dy = min(x + s, u + t) - max(x, u), min(y + s, v + t) - max(y, v)
    return min(dx, dy) == 0 < max(dx, dy)
def colour(tiles, names, seed=0, weights=None):
    """A colouring in which tiles that share a piece of an edge differ (search by backtracking, big tiles first)."""
    order = sorted(tiles, reverse=True); nb = {a: [b for b in order if b != a and touch(a, b)] for a in order}; got = {}
    rng = random.Random(seed)
    def go(k):
        if k == len(order): return True
        for c in rng.sample(names, len(names)):
            if all(got.get(b) != c for b in nb[order[k]]):
                got[order[k]] = c
                if go(k + 1): return True
                del got[order[k]]
        return False
    assert go(0); assert all(got[a] != got[b] for a in order for b in nb[a])
    return got
ON = dict(a="t", b="t", c="u", d="t", p="w")
def tiles(name, pal, T, w, col, sw=.8, least=9, holes=(), dark=None):
    body = []
    for s, x, y in sorted(T, reverse=True):
        c = col[(s, x, y)]
        if s in holes:
            i = sw * 1.1
            body.append(f'<rect class="r" x="{f(x + i)}" y="{f(y + i)}" width="{f(s - 2 * i)}" height="{f(s - 2 * i)}" stroke-width="{f(sw)}" stroke-dasharray="{f(sw * 2.4)} {f(sw * 2)}"/>')
        else: body.append(sq(x, y, s, c, sw))
        if s >= least: body.append(num(x + s / 2, y + s / 2, min(s * .42, w * .085), s, "b" if s in holes else ON[c]))
    save(name, pal, 0, 0, w, w, body, dark)

def one_square(name="one-square", wide=False):
    """A plan, not to scale. The wide version shows the beginning of the next square too."""
    body = [sq(160, 0, 160, "c", 1.3)] if wide else []
    def pin(x, y, s, t):                       # a small square in the middle, its sides prolonged like a pinwheel
        a, b = (s - t) / 2, (s + t) / 2
        for r, c in (((0, 0, b, a), "a"), ((b, 0, s - b, b), "a"), ((a, b, s - a, s - b), "a"), ((0, a, a, s - a), "a")):
            body.append(f'<rect class="{c} s" x="{f(x + r[0])}" y="{f(160 - y - r[1] - r[3])}" width="{f(r[2])}" height="{f(r[3])}" stroke-width="1.1"/>')
        body.append(sq(x + a, 160 - y - b, t, "b", 1.1))
    fills = {20: "a", 40: "c", 80: "p"}
    for s, c in fills.items():
        for x, y in ((s, 0), (0, s)): body.append(sq(x, 160 - y - s, s, c, 1.3))
    pin(0, 0, 20, 5); pin(20, 20, 20, 6); pin(40, 40, 40, 9); pin(80, 80, 80, 13)
    for c, s, n in ((60, 6, 3), (120, 8, 4)): body.append(num(c, 160 - c, s, n, "t"))
    x, y = (240, 0) if wide else (168, -8)
    body += [line(0, 160, x, 160, "k", 1.4), line(0, 160, 0, y, "k", 1.4)]
    save(name, SEA, -.7, y, x, 161 - y, body)

def more_tilings():
    b = ['<path class="a" fill-rule="evenodd" d="M0 0H100V100H0Z M30 30V72H54V52H72V30Z"/>', '<path class="k" stroke-width="1.6" d="M30 30V72H54V52H72V30Z"/>',
         '<g transform="translate(112)"><path class="b" d="M0 34H34V0H66V34H100V66H66V100H34V66H0Z"/>'
         '<path class="k" stroke-width="1.6" d="M0 34H34V0M66 0V34H100M100 66H66V100M34 100V66H0"/></g>']
    save("more-tilings", SEA, 0, 0, 212, 100, b)

R3 = 3 ** .5 / 2
def triangles():
    """The square of side 112 slanted and cut: every side occurs exactly twice."""
    body = []
    P = lambda i, j: (i + j / 2, (112 - j) * R3)
    for s, x, y0 in sorted(S112, reverse=True):
        y = 112 - y0 - s
        for t, c in (([(x, y), (x + s, y), (x, y + s)], "a"), ([(x + s, y + s), (x, y + s), (x + s, y)], "c")):
            pts = [P(*p) for p in t]
            body.append(f'<path class="{c} s" stroke-width=".9" stroke-linejoin="round" d="M' + "L".join(f"{f(a)} {f(b)}" for a, b in pts) + 'Z"/>')
            if s > 15:
                cx, cy = sum(p[0] for p in pts) / 3, sum(p[1] for p in pts) / 3
                body.append(num(cx, cy, s * .25, s, ON[c]))
    save("triangles", SEA, 0, 0, 168, 112 * R3, body)

def connected(name="connected", x0=-49.5, y0=-23.5, w0=74, h0=74):
    flip = lambda s, y: -y - s
    w = sorted(KEPT, reverse=True)
    near = [(s, x, y) for s, x, y in w if x < x0 + w0 and x + s > x0 and flip(s, y) < y0 + h0 and y0 < -y]
    assert all(any(touch(a, b) for b in KEPT[:k]) for k, a in enumerate(KEPT[:18]) if k)     # 1 to 18 are connected at every stage
    cut = lambda a, s, b, t: max(0, min(a + s, b + t) - max(a, b))
    assert sum(cut(x, s, x0, w0) * cut(flip(s, y), s, y0, h0) for s, x, y in w) == w0 * h0       # no gap in the picture
    body = []
    for s, x, y in near:
        c = "a" if s <= 18 else "p"
        body.append(sq(x, flip(s, y), s, c, .5))
        if s <= 18 and s > 2: body.append(num(x + s / 2, flip(s, y) + s / 2, max(1.9, s * .42), s, "t"))
    save(name, SEA, x0, y0, w0, h0, body)

def consecutive():
    at = [(66,16,16),(65,17,82),(68,17,147),(55,30,215),(70,30,270),(69,82,16),(62,82,85),(59,85,147),(64,85,206),(49,100,270),
          (56,151,29),(63,144,85),(58,144,148),(53,149,206),(60,149,259),(67,207,29),(52,207,96),(57,202,148),(54,202,205),(47,209,259),
          (46,274,50),(61,259,96),(48,259,157),(51,256,205),(50,256,256)]
    T = [(s, x, 356 - y - s) for s, x, y in at]
    assert sorted(s for s, *_ in T) == list(range(46, 71)); disjoint(T)
    assert all(0 <= x <= 356 - s and 0 <= y <= 356 - s for s, x, y in T)
    body = [f'<rect class="p" width="356" height="356"/>']
    for s, x, y in T:
        c = "a" if (at.index((s, x, 356 - y - s)) // 5 + at.index((s, x, 356 - y - s)) % 5) % 2 == 0 else "c"
        body += [sq(x, y, s, c, 2.4), num(x + s / 2, y + s / 2, 23, s, ON[c])]
    save("consecutive", SEA, 0, 0, 356, 356, body)

def odd():
    assert sum(s % 2 for s, *_ in S139) == 9
    tiles("odd-tiles", OXBLOOD, S139, 139, {t: "b" if t[0] % 2 else "p" for t in S139}, .9, 12)
def gcds():
    O = [s for s, *_ in S110 if s % 2]
    assert len(O) == 8 and math.gcd(*[s for s, *_ in S110]) == 1 and math.gcd(*[s for s, *_ in S110 if s % 2 == 0]) == 2
    tiles("tile-gcd", OXBLOOD, S110, 110, {t: "a" for t in S110}, .8, 12, O)

# ---------------------------------------------------------------- words
def ends_in_power(w, k): return any(all(w[-p * k:][i] == w[-p * k:][i + p] for i in range(p * (k - 1))) for p in range(1, len(w) // k + 1))
def fan(offer, k, depth, a0, a1, radii, stub, W):
    """Tree of words; a branch ends (dashed) as soon as k equal blocks stand in a row."""
    size = {}
    def weigh(w):
        size[w] = sum(weigh(w + x) if not ends_in_power(w + x, k) else stub for x in offer(w)) if len(w) < depth else 1
        return size[w]
    weigh(""); back, body, count = [], [], [0] * (depth + 1)
    pol = lambda r, a: (r * math.cos(a), r * math.sin(a))
    def go(w, lo, hi):
        n = len(w); mid = (lo + hi) / 2; at = pol(radii[n], mid); count[n] += 1
        if n < depth:
            for x in offer(w):
                dead = ends_in_power(w + x, k); part = (hi - lo) * (stub if dead else size[w + x]) / size[w]; a = lo + part / 2
                if dead:
                    r = radii[n] + (radii[n + 1] - radii[n]) * .62; back.append(line(*at, *pol(r, a), "r", W[n] * .8, f' stroke-dasharray="{f(W[n] * 1.4)} {f(W[n] * 2.4)}"'))
                else: back.append(line(*at, *pol(radii[n + 1], a), "k", W[n])); go(w + x, lo, lo + part)
                lo += part
        c = "d" if not w else {"0": "a", "1": "c", "2": "p", "3": "b", "4": "b"}[w[-1]]
        body.append(dot(*at, W[n] * 2.5, c + " o", W[n] * .45))
    go("", a0, a1); return back, body, count
def words():
    """The numbers in the captions are the leaves of these trees: every word is grown letter by letter from the letters
    on offer, and a branch is dropped when its end is a square (or a cube). Independent check: all words are filtered."""
    pi = math.pi; W = [2.6, 2.2, 1.7, 1.3, 1.15, 1.1, 1]; R = [6, 34, 62, 86, 106]
    same = lambda w: "012"
    other = lambda w: "013" if w[-1:] == "2" else "012"
    b, t, n1 = fan(same, 2, 4, pi + .1, 2 * pi - .1, R, .55, W); c, u, n2 = fan(other, 2, 4, .1, pi - .1, R, .55, W)
    assert n1 == [1, 3, 6, 12, 18] and n2 == [1, 3, 7, 17, 34]
    free = lambda w, k: not any(w[i:i + p] * k == w[i:i + p * k] for i in range(len(w)) for p in range(1, len(w) // k + 1) if i + p * k <= len(w))
    def every(letters, k, offered=lambda w: True): return sum(free("".join(w), k) and offered("".join(w)) for w in product(letters, repeat=4))
    changed = lambda w: w[0] != "3" and all((y != "2" if x == "2" else y != "3") for x, y in zip(w, w[1:]))
    assert (every("012", 2), every("0123", 2, changed), every("0123", 2), every("012", 3)) == (18, 34, 96, 66)
    up, down = '<g transform="translate(0 -7)">', '<g transform="translate(0 7)">'
    save("words-three", OCHRE, -112, -119, 224, 238, [up, *b, *t, "</g>", down, *c, *u, "</g>"])
    b, t, n = fan(lambda w: "0123", 2, 4, -pi / 2, 1.5 * pi, [0, 28, 60, 88, 108], .45, [2.4, 2, 1.4, 1, .8])
    assert n == [1, 4, 12, 36, 96]; save("words-large", OCHRE, -112, -112, 224, 224, b + t)
    b, t, n = fan(same, 3, 4, -pi / 2, 1.5 * pi, [0, 30, 62, 89, 108], .6, [2.4, 2, 1.4, 1.1, .9])
    assert n == [1, 3, 9, 24, 66]; save("words-power", OCHRE, -112, -112, 224, 224, b + t)

# ---------------------------------------------------------------- choices
def ring(n, R, gap, half, r, cx=0, cy=0, chosen=True, lw=.8):
    """n groups of 4; the last two items of a group clash with the first two of the next group."""
    P, body, top = {}, [], []
    for i in range(n):
        a = -math.pi / 2 + 2 * math.pi * i / n; ux, uy = -math.sin(a), math.cos(a)
        for k in range(4):
            d = (k - 1.5) * half
            P[i, k] = (cx + R * math.cos(a) + d * ux, cy + R * math.sin(a) + d * uy)
    E = [((i, k), ((i + 1) % n, j)) for i in range(n) for k in (2, 3) for j in (0, 1)]
    deg = Counter(v for e in E for v in e); assert set(deg.values()) == {2}
    S = set(map(frozenset, E))
    count = sum(all(frozenset(((i, c[i]), ((i + 1) % n, c[(i + 1) % n]))) not in S for i in range(n)) for c in product(range(4), repeat=n))
    assert count == 2 ** (n + 1)                         # all 4^n choices are tried; 128 for six groups
    pick = {(i, (2, 3)[i * 5 % 3 % 2]) for i in range(n)}
    assert all(not (a in pick and b in pick) for a, b in E)
    for a, b in E: body.append(line(*P[a], *P[b], "q", lw))
    for v, (x, y) in P.items():
        if chosen and v in pick: top.append(dot(x, y, r * 1.85, "f", lw * 1.9))
        top.append(dot(x, y, r, "a" if v[1] > 1 else "c"))
    return body + top
def rings():
    save("ring-six", SKY, -112, -112, 224, 224, ring(6, 90, 0, 21, 7, lw=1.7))
    body = []
    for n, x, y in ((4, 0, 0), (5, 100, 0), (6, 0, 100), (7, 100, 100)): body += ring(n, 36, 0, (0, 0, 0, 0, 12, 10, 8.4, 7.2)[n], 2.7, x, y, lw=.8)
    save("rings", SKY, -49, -49, 198, 198, body)
def left_out():
    """The ring of three groups of four, and what remains without one group. In the ring both inequalities of the paper are equalities."""
    body = [f'<g transform="translate(0 -36)">', *ring(3, 52, 0, 19, 6.2, chosen=False, lw=1.5), "</g>"]
    E = [((i, k), ((i + 1) % 3, j)) for i in range(3) for k in (2, 3) for j in (0, 1)]
    count = lambda rows: sum(not any(c.get(a[0]) == a[1] and c.get(b[0]) == b[1] for a, b in E) for t in product(range(4), repeat=len(rows)) for c in [dict(zip(rows, t))])
    full, less = count((0, 1, 2)), [count(tuple(r for r in range(3) if r != g)) for g in range(3)]; assert full == 16 and less == [12] * 3
    d = 2; assert sum(Fraction(full, d * x) for x in less) == 2 and sum(Fraction(d ** 2, x) for x in less) == 1
    R, half = 21, 8
    def at(i, k):
        a = -math.pi / 2 + 2 * math.pi * i / 3; t = (k - 1.5) * half
        return R * math.cos(a) - t * math.sin(a), R * math.sin(a) + t * math.cos(a)
    for g in range(3):
        body.append(f'<g transform="translate({(g - 1) * 74} 76)">')
        body += [line(*at(*a), *at(*b), "q", 1) for a, b in E if g not in (a[0], b[0])]
        body += [f'<circle class="q" fill="none" stroke-width=".7" stroke-dasharray="1.4 1.4" cx="{f(at(g, k)[0])}" cy="{f(at(g, k)[1])}" r="2.6"/>' for k in range(4)]
        body += [dot(*at(i, k), 2.9, "a" if k > 1 else "c") for i in range(3) if i != g for k in range(4)] + ["</g>"]
    save("left-out", SKY, -112, -112, 224, 224, body)
def soft():
    """The ring of six groups again, with a choice that has three clashes. In the paper such a choice has the weight (1 - u)^3."""
    n, R, half = 6, 90, 21; c = [3, 0, 2, 1, 3, 1]         # items 2, 3 of a group clash with items 0, 1 of the next group
    hit = lambda c, i: c[i] > 1 and c[(i + 1) % n] < 2
    assert Counter(sum(hit(x, i) for i in range(n)) for x in product(range(4), repeat=n)) == {0: 128, 1: 1920, 2: 1920, 3: 128}   # 2^6 ((1 + s)^6 + (1 - s)^6) with s^2 = 1 - u
    assert [i for i in range(n) if hit(c, i)] == [0, 2, 4]
    def at(i, k):
        a = -math.pi / 2 + 2 * math.pi * i / n; t = (k - 1.5) * half
        return R * math.cos(a) - t * math.sin(a), R * math.sin(a) + t * math.cos(a)
    body = [f'<rect class="p" x="-44" y="{-R - 15}" width="88" height="30" transform="rotate({60 * i})"/>' for i in range(n)]
    for red in (False, True):
        for i in range(n):
            for k in (2, 3):
                for j in (0, 1):
                    if (c[i] == k and c[(i + 1) % n] == j) == red: body.append(line(*at(i, k), *at((i + 1) % n, j), "r" if red else "q", 5 if red else 1.3))
    for i in range(n):
        for k in range(4): body.append(dot(*at(i, k), 10 if c[i] == k else 5, "b" if c[i] == k else "m"))
    save("soft", SKY, -118, -118, 236, 236, body)
def soft_ring():
    """Total weight of the ring of six groups against u, solid where the ring is proved to be the minimum."""
    n, w, h, cut = 6, 216, 168, Fraction(18, 25)
    y = lambda u: ((1 + math.sqrt(1 - u))**n + (1 - math.sqrt(1 - u))**n) / 2**n
    assert y(0) == 1 and y(1) == 2 / 2**n and all(y(i / 100) > y((i + 1) / 100) for i in range(100))
    curve = lambda a, b: "M" + "L".join(f"{f(w * u)} {f(-h * y(u))}" for u in (a + (b - a) * i / 60 for i in range(61)))
    c = float(cut); area = curve(0, c) + f"L{f(w * c)} 0L0 0Z"
    body = [f'<path class="p" d="{area}"/>', line(0, 0, w, 0, "k", 2), line(0, 0, 0, -h, "k", 2),
            f'<path class="k" d="{curve(0, c)}" stroke-width="6" stroke-linecap="round"/>',
            f'<path class="r" d="{curve(c, 1)}" stroke-width="5" stroke-dasharray="7 7"/>', dot(w * c, -h * y(c), 7, "b")]
    save("soft-ring", SKY, -12, -h - 14, w + 24, h + 28, body)
def percolation():
    """The ring of six groups with half of its items removed, and one of the two choices without clashes that are left."""
    n, R, half = 6, 90, 21
    kept = [{0, 2, 3}, {1}, {0, 3}, {1, 2}, {0, 2}, {0, 1}]
    ok = lambda c: not any(c[i] > 1 and c[(i + 1) % n] < 2 for i in range(n))
    left = [c for c in product(range(4), repeat=n) if ok(c) and all(x in k for x, k in zip(c, kept))]
    assert sum(map(len, kept)) == 12 and len(left) == 2, (sum(map(len, kept)), left)
    c = left[0]; body = [f'<rect class="p" x="-44" y="{-R - 15}" width="88" height="30" transform="rotate({60 * i})"/>' for i in range(n)]
    for i in range(n):
        a = -math.pi / 2 + 2 * math.pi * i / n
        for k in range(4):
            t = (k - 1.5) * half; p = R * math.cos(a) - t * math.sin(a), R * math.sin(a) + t * math.cos(a)
            body.append(dot(*p, 10, "b") if c[i] == k else dot(*p, 7, "a") if k in kept[i] else dot(*p, 3, "m"))
    save("percolation", SKY, -118, -118, 236, 236, body)
def cubes():
    """Five of the six faces of a cube, a square tree in dimension three, seen through the missing face."""
    R, r = 104, 50; o = [(-R, -R), (R, -R), (R, R), (-R, R)]; i = [(-r, -r), (r, -r), (r, r), (-r, r)]
    side = [f'<path class="{"ap"[k % 2]} s" d="M' + "L".join(f"{x} {y}" for x, y in (o[k], o[(k + 1) % 4], i[(k + 1) % 4], i[k])) + 'Z" stroke-width="5" stroke-linejoin="round"/>' for k in range(4)]
    save("cubes", SEA, -118, -118, 236, 236, side + [f'<rect class="c s" x="{-r}" y="{-r}" width="{2 * r}" height="{2 * r}" stroke-width="5"/>'])
def common_words():
    """Two words and the longest block that occurs in both."""
    u, v = "01101001110010", "11100111000101"; n = len(u)
    m, i, j = max((m, i, j) for m in range(1, n + 1) for i in range(n - m + 1) for j in range(n - m + 1) if u[i:i + m] == v[j:j + m]); assert m == 8
    X = lambda k: (k - (n - 1) / 2) * 16; body = []
    body.append(f'<path class="p" d="M{f(X(i) - 8)} -32L{f(X(i + m - 1) + 8)} -32L{f(X(j + m - 1) + 8)} 32L{f(X(j) - 8)} 32Z" opacity=".5"/>')
    for w, a, y in ((u, i, -46), (v, j, 46)):
        body.append(f'<rect class="p" x="{f(X(a) - 8)}" y="{y - 14}" width="{16 * m}" height="28" rx="6"/>')
        body += [dot(X(k), y, 5.6, "a") if x == "1" else dot(X(k), y, 4.8, "n", 1.8) for k, x in enumerate(w)]
    save("common-words", SKY, -118, -118, 236, 236, body)
def entropy_extremes():
    """Two sets that cover half of the circle: one arc, and 32 of 64 cells with small Fourier coefficients."""
    n, R = 64, 43; turn = [complex(math.cos(2 * math.pi * k / n), math.sin(2 * math.pi * k / n)) for k in range(n)]
    size = lambda A: max(abs(sum(turn[j * k % n] for k in A)) for j in range(1, n // 2 + 1))
    arc = list(range(n // 2)); scattered = min((sorted(random.Random(i).sample(range(n), n // 2)) for i in range(400)), key=size)
    assert len(scattered) == n // 2 and size(arc) > 20 > 3 * size(scattered) / 1.5, (size(arc), size(scattered))
    body = []
    for cx, A in ((-57, arc), (57, scattered)):
        body.append(f'<circle fill="none" stroke="#c9e0ea" cx="{cx}" cy="0" r="{R}" stroke-width="20"/>')
        for k in A:
            if k - 1 in A: continue
            e = k
            while e + 1 in A: e += 1
            a, b = (2 * math.pi * x / n - math.pi / 2 for x in (k, e + 1))
            body.append(f'<path class="r" d="M{f(cx + R * math.cos(a))} {f(R * math.sin(a))}A{R} {R} 0 {int(e + 1 - k > n // 2)} 1 {f(cx + R * math.cos(b))} {f(R * math.sin(b))}" stroke-width="20"/>')
    save("entropy-extremes", SKY, -118, -118, 236, 236, body)
def sine_variance():
    """Variance of the number of ones among j bits at density 1/2, for independent bits and for the sine process."""
    n, V = 24, [0, .25]; K2 = [0] + [(math.sin(math.pi * j / 2) / (math.pi * j))**2 for j in range(1, n + 1)]
    for j in range(1, n): V.append(2 * V[j] - V[j - 1] - 2 * K2[j])
    assert len(V) == n + 1 and all(0 < V[j] <= j / 4 for j in range(1, n + 1)) and V[n] < .7
    X = lambda j: 9 * j; body = [line(0, 0, 224, 0, "k", 2), line(0, 0, 0, -178, "k", 2)]
    body += [dot(X(j), -7 * j, 3.6, "a") for j in range(1, n + 1)] + [dot(X(j), -28 * V[j], 3.6, "b") for j in range(1, n + 1)]
    save("sine-variance", SKY, -10, -208, 244, 244, body)
def random_sampling():
    """A set that covers half of the square torus, and 144 lattice points of which fair coins kept 72."""
    w = 102; y = lambda x: 26 * math.sin(2 * math.pi * x) + 9 * math.cos(6 * math.pi * x)
    assert abs(sum(y(k / 600) for k in range(600))) < 1e-9 and max(abs(y(k / 600)) for k in range(600)) < w / 2
    wave = "L".join(f"{f(-112 + w * k / 60)} {f(y(k / 60))}" for k in range(61)); body = [f'<rect class="p" x="-112" y="{-w // 2}" width="{w}" height="{w}"/>', f'<path class="c" d="M-112 {w // 2}L{wave}L{w - 112} {w // 2}Z"/>']
    coins = lambda r: [r.random() < .5 for _ in range(144)]; kept = next(c for c in (coins(random.Random(i)) for i in range(200)) if sum(c) == 72)
    body += [dot(10 + 8.5 * (k % 12) + 4.25, -51 + 8.5 * (k // 12) + 4.25, 3.4 if x else 1.3, "a" if x else "m") for k, x in enumerate(kept)]
    save("random-sampling", SKY, -118, -118, 236, 236, body)
def short_memory():
    """Signs, and below them the bits that say whether two neighbouring signs agree."""
    s = [1, 1, -1, 1, 1, 1, 1]; bits = [a == b for a, b in zip(s, s[1:])]; assert (sum(bits), len(bits)) == (4, 6)
    X = lambda k: (k - 3) * 32; body = []
    for k in range(6): body += [line(X(k), -36, X(k + .5), 40, "q", 2), line(X(k + 1), -36, X(k + .5), 40, "q", 2)]
    body += [dot(X(k), -36, 13, "b" if x > 0 else "c") for k, x in enumerate(s)]
    body += [dot(X(k + .5), 40, 9, "a") if x else f'<circle fill="#c9e0ea" stroke="{INK}" cx="{f(X(k + .5))}" cy="40" r="8" stroke-width="2.4"/>' for k, x in enumerate(bits)]
    save("short-memory", SKY, -118, -118, 236, 236, body)
def dense_matchings():
    """Twelve points split into four blocks of three."""
    blocks = [((0, 0), (1, 0), (0, 1)), ((2, 0), (3, 0), (3, 1)), ((1, 1), (0, 2), (1, 2)), ((2, 1), (2, 2), (3, 2))]
    assert sorted(p for b in blocks for p in b) == sorted(product(range(4), range(3)))
    at = lambda p: ((p[0] - 1.5) * 62, (p[1] - 1) * 62)
    body = [f'<path fill="{OXBLOOD[c]}" stroke="{OXBLOOD[c]}" d="M' + "L".join(f"{f(x)} {f(y)}" for x, y in map(at, b)) + 'Z" stroke-width="30" stroke-linejoin="round"/>' for b, c in zip(blocks, "apca")]
    save("dense-matchings", OXBLOOD, -118, -118, 236, 236, body + [f'<circle fill="{INK}" cx="{f(x)}" cy="{f(y)}" r="7"/>' for b in blocks for x, y in map(at, b)])
def lorentzian_colourings():
    """The five-cycle with every vertex replaced by two adjacent vertices with the same other neighbours."""
    V = list(product(range(5), range(2))); E = [(u, v) for u, v in combinations(V, 2) if (u[0] - v[0]) % 5 in (0, 1, 4)]
    N = {v: {b if a == v else a for a, b in E if v in (a, b)} for v in V}
    assert len(E) == 25 and all(len(x) == 5 for x in N.values()) and all(N[i, 0] - {(i, 1)} == N[i, 1] - {(i, 0)} for i in range(5))
    at = lambda v: (92 * math.sin(math.radians(72 * v[0] - 13 + 26 * v[1])), 6 - 92 * math.cos(math.radians(72 * v[0] - 13 + 26 * v[1])))
    body = [line(*at(u), *at(v), "q", 2) for u, v in E if u[0] != v[0]] + [line(*at(u), *at(v), "k", 6) for u, v in E if u[0] == v[0]]
    save("lorentzian-colourings", SEA, -118, -118, 236, 236, body + [dot(*at(v), 10, "c") for v in V])
def partial_counts():
    """Choices from exactly k groups in the ring of 30 groups with d = 1, on a logarithmic scale; red where the ring is proved to be the minimum."""
    n = 30; R = [2 * n * math.comb(2 * n - k, k) // (2 * n - k) for k in range(n + 1)]; assert R[:3] == [1, 2 * n, n * (2 * n - 3)] and R[n] == 2
    proved = [k for k in range(1, n + 1) if 130 * k <= 53 * n + 260]; assert proved == list(range(1, 15))
    body = [f'<rect class="{"b" if k in proved else "p"}" x="{f(7.2 * (k - 1))}" y="{f(-7 * math.log(R[k]))}" width="5.4" height="{f(7 * math.log(R[k]))}"/>' for k in range(1, n + 1)]
    save("partial-counts", SKY, -10, -210, 234, 234, body + [line(-2, 0, 216, 0, "k", 2)])
def pair_information():
    """Mutual information of each pair among eight neighbouring bits of the discrete sine process at density 1/2."""
    n = 8; X = lambda k: (k - (n - 1) / 2) * 29; info = {}
    for i, j in combinations(range(n), 2):
        d = (math.sin(math.pi * (j - i) / 2) / (math.pi * (j - i)))**2
        info[i, j] = 2 * sum(q * math.log(4 * q) for q in (.25 - d, .25 + d))
    assert all((info[i, j] < 1e-9) == ((j - i) % 2 == 0) for i, j in info) and max(info.values()) == info[0, 1] > 8 * info[0, 3]
    body = [f'<path class="r" d="M{f(X(i))} 62A{f((X(j) - X(i)) / 2)} {f((X(j) - X(i)) / 2)} 0 0 1 {f(X(j))} 62" stroke-width="{f(26 * math.sqrt(v))}" opacity=".8"/>' for (i, j), v in sorted(info.items(), key=lambda x: x[1]) if v > 1e-9]
    save("pair-information", SKY, -118, -118, 236, 236, body + [dot(X(k), 62, 8, "a") for k in range(n)])
def finite_range():
    """The entries of a kernel of range 2 on 13 positions."""
    n, b, c = 13, 2, 17; at = lambda k: (k - n / 2) * c
    cells = [(i, j) for i in range(n) for j in range(n)]; near = [x for x in cells if abs(x[0] - x[1]) <= b]; assert len(near) == n * (2 * b + 1) - b * (b + 1)
    save("finite-range", SKY, -118, -118, 236, 236, [f'<rect class="{"p" if abs(i - j) > b else "a" if i == j else "b"} s" x="{f(at(j))}" y="{f(at(i))}" width="{c}" height="{c}" stroke-width="2"/>' for i, j in cells])
def three_marked_rows():
    """Eight rows of two halves: a ring of four rows, and four rows without conflicts."""
    ring = [((c * 52 - s * 17, s * 52 + c * 17 - 32), (c * 52 + s * 17, s * 52 - c * 17 - 32)) for c, s in ((0, -1), (1, 0), (0, 1), (-1, 0))]
    free = [((x - 12, 86), (x + 12, 86)) for x in (-84, -28, 28, 84)]; E = [(ring[i][0], ring[(i + 1) % 4][1]) for i in range(4)]
    assert len({p for e in E for p in e}) == 8 and all(abs(math.dist(*e) - math.dist(*E[0])) < 1e-9 < math.dist(*e) < 52 for e in E)
    body = [line(*u, *v, "q", 5) for u, v in E]
    for u, v in ring + free: body += [line(*u, *v, "k", 29), line(*u, *v, "s", 24), dot(*u, 8, "a"), dot(*v, 8, "b")]
    save("three-marked-rows", SKY, -118, -118, 236, 236, body)
def covers():
    """Nine points covered by four blocks of three: three around a triangle, and one block on its own."""
    A, B, C = (-34, -72), (-92, 40), (24, 40); mid = lambda u, v: ((u[0] + v[0]) / 2, (u[1] + v[1]) / 2)
    blocks = [(A, mid(A, B), B), (B, mid(B, C), C), (C, mid(C, A), A), ((80, -60), (80, -8), (80, 44))]; points = {x for b in blocks for x in b}
    assert len(points) == 9 and sorted(len(set(u) & set(v)) for u, v in combinations(blocks, 2)) == [0, 0, 0, 1, 1, 1]
    save("covers", SEA, -118, -118, 236, 236, [line(*b[0], *b[2], c, 32, ' opacity=".85"') for b, c in zip(blocks, "qqqr")] + [f'<circle fill="{INK}" cx="{f(x)}" cy="{f(y)}" r="8"/>' for x, y in sorted(points)])
def one_out():
    """The six edges and four triangles on four points; every edge picks one triangle that contains it."""
    E, T = list(combinations(range(4), 2)), list(combinations(range(4), 3)); own = [[t for t in T if set(e) <= set(t)] for e in E]
    pick = next(c for c in product(range(2), repeat=6) if len({o[k] for o, k in zip(own, c)}) == 4)
    assert all(len(o) == 2 for o in own) and sum(all(t in own[E.index(e)] for e, t in zip(p, T)) for p in permutations(E, 4)) == 30
    X = lambda k: (k - 2.5) * 37; Y = lambda t: (T.index(t) - 1.5) * 56
    body = [line(X(i), -62, Y(t), 54, "q", 2.4) for i, o in enumerate(own) for k, t in enumerate(o) if k != pick[i]] + [line(X(i), -62, Y(o[pick[i]]), 54, "k", 6) for i, o in enumerate(own)]
    body += [dot(X(i), -62, 10, "b") for i in range(6)] + [f'<path class="c" d="M{f(Y(t))} 36L{f(Y(t) + 21)} 72L{f(Y(t) - 21)} 72Z"/>' for t in T]
    save("one-out", SEA, -118, -118, 236, 236, body)
def transition():
    """Five consecutive triples. An edge on the pentagon occurs twice."""
    pts = [(96*math.sin(2*math.pi*i/5), 9-96*math.cos(2*math.pi*i/5)) for i in range(5)]
    faces = [[i, (i+1)%5, (i+2)%5] for i in range(5)]
    counts = Counter(frozenset(e) for t in faces for e in combinations(t, 2))
    assert all(counts[frozenset((i, (i+j)%5))] == 3-j for i in range(5) for j in (1, 2))
    body = ['<path class="p" d="M' + 'L'.join(f'{f(x)} {f(y)}' for x, y in (pts[-1], pts[0], pts[1])) + 'Z"/>']
    for i, p in enumerate(pts):
        body.append(line(*p, *pts[(i+2)%5], "k", 3.2))
        body.append(line(*p, *pts[(i+1)%5], "", 6, ' stroke="#f3d58a"'))
    body.extend(dot(*p, 9, "c s", 2) for p in pts)
    save("transition", SEA, -118, -118, 236, 236, body)

def finite_groups():
    """The two returning strips for 3x=0. Equal numbers identify vertices."""
    strips = [(1, 0, 3, 4, 2, 1), (0, 1, 5, 6, 2, 0)]
    faces = {(0, 1, 2)} | {tuple(sorted(w[i:i+3])) for w in strips for i in range(4)}
    assert len(faces) == 9 and set().union(*faces) == set(range(7))
    body = []
    for row, w in enumerate(strips):
        p = [(36*i-90, 106*row-53+(-1)**i*30) for i in range(6)]
        for i in range(4):
            path = 'M' + 'L'.join(f'{x} {y}' for x, y in p[i:i+3]) + 'Z'
            body.append(f'<path class="p" d="{path}"/>')
            body.append(line(*p[i], *p[i+2], "q", 2.5))
        body.extend(line(*x, *y, "k", 4) for x, y in zip(p, p[1:]))
        for (x, y), v in zip(p, w):
            body.extend([dot(x, y, 14, "c" if v < 3 else "a"), num(x, y, 24, v, "t")])
    save("finite-groups", SEA, -118, -118, 236, 236, body)

def cocycles():
    """Show the two faces at the edge 12 in one possible 1-out complex."""
    faces = [(0,1,2), (0,3,4), (1,2,3), (1,3,4), (2,3,4)]
    picks = {e: next(t for t in faces if set(e) <= set(t)) for e in combinations(range(5), 2)}
    picks[1,2] = (1,2,3)
    gold = {(0,1), (0,2)}
    assert set(picks.values()) == set(faces)
    assert {e for e, t in picks.items() if t == faces[0]} == gold
    assert all(sum(set(e) <= set(t) for t in faces) == 1 for e in gold)
    assert [t for t in faces if {1,2} <= set(t)] == [faces[0], faces[2]]
    p = [(0,-91),(-87,6),(87,6),(20,87)]
    body = ['<path class="p" d="M0 -91L-87 6L87 6Z"/>', '<path class="g" d="M-87 6L20 87L87 6Z"/>']
    body += [line(*p[i], *p[3], "q", 3) for i in (1,2)] + [line(*p[1], *p[2], "k", 3.5)]
    for i in (-1, 1):
        body += [line(*p[0], *p[1 if i < 0 else 2], "", 7, ' stroke="#f3d58a"'),
                 line(i*43, -37, i*19, -24, "k", 3.5), line(i*19, -24, i*24, -36, "k", 3.5),
                 line(i*19, -24, i*32, -22, "k", 3.5)]
    body += [dot(*pt, 9, "b s" if i < 3 else "a s", 2) for i, pt in enumerate(p)]
    save("cocycles", SEA, -118, -118, 236, 236, body)

def torsion():
    """The projective plane with six vertices: a hexagon with opposite points identified."""
    at = lambda r, k: (r * math.sin(math.radians(60 * k)), -r * math.cos(math.radians(60 * k))); rim = [at(98, k) for k in range(6)]; mid = [at(46, 2 * i) for i in range(3)]
    name = {**{x: k % 3 for k, x in enumerate(rim)}, **{x: 3 + i for i, x in enumerate(mid)}}
    tri = [tuple(mid)] + [(mid[i], mid[(i + 1) % 3], rim[2 * i + 1]) for i in range(3)] + [(mid[i], rim[2 * i], rim[(2 * i + s) % 6]) for i in range(3) for s in (1, -1)]
    pairs = [frozenset(e) for t in tri for e in combinations([name[x] for x in t], 2)]
    assert len(tri) == 10 and all(pairs.count(frozenset(e)) == 2 for e in combinations(range(6), 2))
    body = [f'<path class="p" stroke="{SEA["a"]}" d="M' + "L".join(f"{f(x)} {f(y)}" for x, y in t) + 'Z" stroke-width="4" stroke-linejoin="round"/>' for t in tri]
    body += [dot(*x, 13, "abc"[k % 3]) for k, x in enumerate(rim)] + [f'<circle fill="{INK}" stroke="{SEA["a"]}" cx="{f(x)}" cy="{f(y)}" r="7" stroke-width="3"/>' for x, y in mid]
    save("torsion", SEA, -118, -118, 236, 236, body)
def four_rows():
    """The ring of four groups with d = 2 after two clashes were exchanged for two others."""
    I = list(product(range(4), range(4))); ring = {((i, a), ((i + 1) % 4, 2 + b)) for i in range(4) for a in (0, 1) for b in (0, 1)}
    out, new = [((0, 0), (1, 2)), ((2, 0), (3, 2))], [((0, 0), (3, 2)), ((2, 0), (1, 2))]; kept = sorted(ring - set(out)); assert len(kept) == 14
    free = lambda E: sum(not any({(i, c[i]), (j, c[j])} == set(e) for e in E for i, j in [(e[0][0], e[1][0])]) for c in product(range(4), repeat=4))
    two = [v for v in I if len({x[0] for e in kept + new if v in e for x in e if x != v}) == 2]
    assert free(ring) == 32 and free(kept + new) == 48 and len(two) == 4
    def at(v):
        i, k = v; t = (-10, -30, 10, 30)[k]; c, s_ = ((0, -1), (1, 0), (0, 1), (-1, 0))[i]
        return c * 80 + s_ * t, s_ * 80 - c * t
    body = [f'<rect class="p" x="{f(80 * c - (44 if s_ else 15))}" y="{f(80 * s_ - (15 if s_ else 44))}" width="{88 if s_ else 30}" height="{30 if s_ else 88}" rx="15"/>' for c, s_ in ((0, -1), (1, 0), (0, 1), (-1, 0))]
    body += [line(*at(u), *at(v), "q", 2.6) for u, v in kept] + [line(*at(u), *at(v), "r", 5) for u, v in new]
    save("four-rows", SKY, -118, -118, 236, 236, body + [dot(*at(v), 7.5, "b" if v in two else "a") for v in I])
def words_deletions():
    """A square-free word of nine letters, and what is left after three deletions."""
    word, cut = "axbcyabzc", {1, 4, 7}; rest = [i for i in range(9) if i not in cut]
    square = lambda w: any(w[i:i + m] == w[i + m:i + 2 * m] for m in range(1, len(w) // 2 + 1) for i in range(len(w) - 2 * m + 1))
    left = "".join(word[i] for i in rest); assert not square(word) and left == "abcabc" and square(left)
    X, Y = lambda i: (i - 4) * 25, lambda k: (k - 2.5) * 25; body = [f'<rect class="p" x="{f(Y(a) - 14)}" y="38" width="78" height="28" rx="14"/>' for a in (0, 3)]
    body += [line(X(i), -48, Y(k), 52, "q", 2) for k, i in enumerate(rest)] + [f'<circle fill="{OCHRE["g"]}" stroke="{OCHRE["m"]}" cx="{f(X(i))}" cy="-48" r="8" stroke-width="2.6"/>' for i in sorted(cut)]
    save("words-deletions", OCHRE, -118, -118, 236, 236, body + [dot(X(i), -48, 9.5, word[i]) for i in rest] + [dot(Y(k), 52, 9.5, left[k]) for k in range(6)])
def descent_sets():
    """The 64 descent sets of permutations of 1..7; bright if the number of permutations is odd."""
    n = 7; odd = []
    for S in range(64):
        b = 0
        for T in range(64):
            if T & ~S: continue
            c = [0] + [i for i in range(1, n) if T >> (i - 1) & 1] + [n]; m = math.factorial(n)
            for u, v in zip(c, c[1:]): m //= math.factorial(v - u)
            b += (-1)**(S ^ T).bit_count() * m
        assert b > 0; odd.append(b % 2)
    assert sum(odd) == 32
    save("descent-sets", OXBLOOD, -118, -118, 236, 236, [f'<rect class="{"c" if x else "p"}" x="{f((k % 8 - 4) * 25 + 1.5)}" y="{f((k // 8 - 4) * 25 + 1.5)}" width="22" height="22" rx="4"/>' for k, x in enumerate(odd)])
def odd_powers():
    """An odd subset of the product of two chains with six elements."""
    n = 6
    def subset(seed):
        rng, S = random.Random(seed), set()
        for x, y in sorted(product(range(n), repeat=2), key=lambda p: -sum(p)):
            if sum(u >= x and v >= y for u, v in S) % 2 == 0 and rng.random() < .6: S.add((x, y))
        return S
    S = max(map(subset, range(200)), key=lambda S: (len({x for x, _ in S}) + len({y for _, y in S}), -abs(len(S) - 13)))
    assert all(sum(u >= x and v >= y for u, v in S) % 2 for x, y in S)
    at = lambda k: (k - 2.5) * 34
    body = [line(at(k), at(0), at(k), at(5), "q", 1.8) for k in range(n)] + [line(at(0), at(k), at(5), at(k), "q", 1.8) for k in range(n)]
    save("odd-powers", OXBLOOD, -118, -118, 236, 236, body + [dot(at(x), -at(y), 10 if (x, y) in S else 4, "c" if (x, y) in S else "a") for x, y in product(range(n), repeat=2)])
def tangrams():
    """The word abba, cut twice, and the word abab."""
    word, pieces, order = "abba", [(0, 2), (2, 3), (3, 4)], [0, 2, 1]
    new = [i for k in order for i in range(*pieces[k])]; X = "".join(word[i] for i in new); assert X == "abab" and new != [0, 1, 2, 3]
    col = {"a": "a", "b": "b"}; top = [-66, -28, 21, 70]; low = [-66, -28, 28, 66]
    cap = lambda x, u, y: f'<rect class="p" x="{f(x - 19)}" y="{f(y - 19)}" width="{f(u - x + 38)}" height="38" rx="19"/>'
    body = [cap(top[a], top[b - 1], -50) for a, b in pieces] + [cap(low[0], low[1], 50), cap(low[2], low[3], 50)]
    body += [line(top[i], -50, low[k], 50, "q", 2) for k, i in enumerate(new)]
    save("tangrams", OCHRE, -118, -118, 236, 236, body + [dot(top[i], -50, 13, col[word[i]]) for i in range(4)] + [dot(low[k], 50, 13, col[X[k]]) for k in range(4)])
def three_odd_tiles():
    """The odd squares 3, 5, 11, and the first even squares in the two notched quadrants, as in the paper."""
    a, b, c, R = 3, 5, 11, 40
    def spiral(w, h, top):
        """Squares (u, v, side) around the missing rectangle w x h in the corner."""
        out = []
        while min(w, h) < 4 * R:
            if top: out.append((0, h, w)); h += w
            else: out.append((w, 0, h)); w += h
            top = not top
        return out
    X = [(u - a, v + b, n) for u, v, n in spiral(c + a, c - b, False)]
    Y = [(c + b - u - n, c - a - v - n, n) for u, v, n in spiral(c + b, c - a, True)]
    odd = [(-a, c - a, a), (0, 0, c), (c, 0, b)]; sides = [n for *_, n in X + Y]
    assert len(set(sides)) == len(sides) and all(n % 2 == 0 for n in sides)
    for x, y in product(range(-R, R), repeat=2):
        hit = sum(u <= x < u + n and v <= y < v + n for u, v, n in odd + X + Y)
        assert hit == (0 if x < -a and y >= c - a or x >= c + b and y < b else 1)
    x0, y0, W = -21.5, -21.5, 56; body = [f'<rect fill="{SEA["m"]}" opacity=".45" x="{x0}" y="{f(-(y0 + W))}" width="{f(-a - x0)}" height="{f(y0 + W - (c - a))}"/>', f'<rect fill="{SEA["m"]}" opacity=".45" x="{c + b}" y="{-b}" width="{f(x0 + W - c - b)}" height="{f(b - y0)}"/>']
    body += [sq(u, -v - n, n, "p", .7) for u, v, n in X + Y] + [sq(u, -v - n, n, "c", .7) for u, v, n in odd]
    body += [num(u + n / 2, -v - n / 2, {3: 1.9, 5: 3.2, 11: 5.5}[n], n, "u") for u, v, n in odd]
    save("three-odd-tiles", SEA, x0, -(y0 + W), W, W, body)
def sparse_evens():
    """A sketch of the chain of odd squares and of the strips; the sides are not to scale."""
    small, large = [6, 8, 10], [22, 52]; x = y = 0; chain = []; strips = []; far = 200
    for i in range(3):
        n = small[i]; chain.append((x, y, n)); up = y + n
        if i < 2:
            m = large[i]; chain.append((x + n, y, m)); strips += [(x + n, y + m, x + n - far, y + m), (x + n + m, y, x + n + m, y - far)]
            x, y = x + n + m, y + m - small[i + 1]
    assert all(u1 + n1 == u2 for (u1, _, n1), (u2, _, _) in zip(chain, chain[1:]))
    strips += [(0, small[0], -far, small[0]), (0, 0, 0, -far)]
    x0, y0, W = -16, -22, 124; body = [line(u, -v, p, -q, "q", 1) for u, v, p, q in strips]
    save("sparse-evens", SEA, x0, -(y0 + W), W, W, body + [sq(u, -v - n, n, "c" if n in large else "a", .8) for u, v, n in chain])
def binary():
    """A nice unicyclic graph: a pentagon with two branches, and one triangle with exactly two edges in it."""
    at = lambda r, k: (r * math.sin(math.radians(72 * k)), 8 - r * math.cos(math.radians(72 * k)))
    P = [at(62, k) for k in range(5)] + [at(106, 1), at(106, 3)]; E = {(k, (k + 1) % 5) for k in range(5)} | {(1, 5), (3, 6)}
    deg = [sum(v in e for e in E) for v in range(7)]; assert len(E) == len(P) == 7 and deg == [2, 3, 2, 3, 2, 1, 1]
    tri = (0, 1, 5); inside = [e for e in combinations(tri, 2) if e in E or e[::-1] in E]; assert len(inside) == 2
    body = ['<path class="p" d="M' + "L".join(f"{f(P[v][0])} {f(P[v][1])}" for v in tri) + 'Z"/>', line(*P[0], *P[5], "q", 1.8)]
    body += [line(*P[u], *P[v], "k", 4) for u, v in sorted(E)]
    save("binary", SEA, -118, -118, 236, 236, body + [dot(*x, 11, "c" if k < 5 else "a") for k, x in enumerate(P)])
def projection_laws():
    """The sharp six-cycle coupling, in twelfths."""
    table = [[2, 0, 0, 1], [0, 2, 0, 1], [0, 0, 2, 1], [1, 1, 1, 0]]
    assert all(sum(s) == 3 for s in [*table, *zip(*table)])
    assert sum(Fraction(v, 12)**2 for row in table for v in row) == Fraction(1, 8)
    body = []
    for i, row in enumerate(table):
        for j, v in enumerate(row):
            x, y = 52*j - 78, 52*i - 78
            body.append(sq(x-25, y-25, 50, ["p", "c", "a"][v], 2))
            if i != j and i < 3 and j < 3:
                body.extend(line(x-8, y+dy, x+8, y-dy, "r", 3.5) for dy in (-8, 8))
            else:
                body.append(num(x, y, 29, v, "t" if v else "w"))
    save("projection-laws", SKY, -118, -118, 236, 236, body)

def row_orders():
    """The four-row path. The row visited first is forced."""
    rows = [0, 1, 0, 1, 2, 3, 2, 0, 1, 2, 3, 2, 3, 1, 3, 0]
    assert Counter(rows) == dict.fromkeys(range(4), 4)
    assert all(a != b for a, b in zip(rows, rows[1:]))
    points = [(56*(j if i % 2 == 0 else 3-j)-84, 56*i-84) for i in range(4) for j in range(4)]
    body = [line(*p, *q, "k", 5) for p, q in zip(points, points[1:])]
    for p, r in zip(points, rows):
        body.extend([dot(*p, 19, "b" if r == 2 else "a"), num(*p, 27, r, "t")])
    save("row-orders", SKY, -118, -118, 236, 236, body)

def seven_deletions():
    """The four systems of seven groups of two items in which the reciprocals of the counts without one group add up to 1."""
    body = []
    for sizes, x, y in (((7,), -59, -59), ((3, 4), 59, -59), ((2, 5), -59, 59), ((1, 6), 59, 59)):
        start = [sum(sizes[:i]) for i in range(len(sizes))]; ring = [[(s + i, s + (i + 1) % k) for i in range(k) if k > 1] for s, k in zip(start, sizes)]
        E = [e for r in ring for e in r]                    # item 0 of a group clashes with item 1 of the next group in its ring
        ways = [sum(not any(u != g != v and c[u] == 0 and c[v] == 1 for u, v in E) for c in product((0, 1), repeat=7) if c[g] == 0) for g in range(7)]
        assert sum(Fraction(1, w) for w in ways) == 1 and ways == [k * (2 if len(sizes) > 1 else 1) for k in sizes for _ in range(k)]
        P = []
        for j, k in enumerate(sizes):
            r = 44 if j == len(sizes) - 1 else (0, 0, 15, 18)[k]; turn = math.pi / 4 if k == 4 else math.pi / 2 if k == 2 else 0
            if k == 4: r = 50
            P += [(x + r * math.sin(2 * math.pi * i / k + turn), y - r * math.cos(2 * math.pi * i / k + turn)) for i in range(k)]
        assert all(math.dist(p, q) > 25 for p, q in combinations(P, 2))
        body += [line(*P[u], *P[v], "q", 3) for u, v in E]
        for g, p in enumerate(P): body += [dot(*p, 11.5, "b" if len(sizes) > 1 and g < sizes[0] else "a"), num(*p, 14, ways[g], "t")]
    save("seven-deletions", SKY, -118, -118, 236, 236, body)
def cacti():
    """The complete graph on five groups with one further group on every edge."""
    P = [(92 * math.sin(math.radians(72 * k)), 8 - 92 * math.cos(math.radians(72 * k))) for k in range(5)]; E = list(combinations(range(5), 2)); k, m = 5, len(E)
    assert Fraction(k + 5 * m, 2**(m - k + 1)) == Fraction(55, 64)
    M = [tuple((P[u][i] + P[v][i]) / 2 for i in (0, 1)) for u, v in E]
    save("cacti", SKY, -118, -118, 236, 236, [line(*P[u], *P[v], "q", 2) for u, v in E] + [dot(*x, 7, "b") for x in M] + [dot(*x, 13, "a") for x in P])
def greedy_colours():
    """Eleven squares placed in this order; the greedy rule gives the last one colour 5."""
    T = [(-228, 0, 60), (-168, 0, 58), (-110, 57, 7), (-103, 57, 33), (-70, 56, 16), (-54, 71, 17), (-37, 54, 19), (-18, 54, 18), (-110, 0, 56), (-54, 0, 54), (-223, -229, 229)]
    def meet(p, q):
        (x, y, s), (u, v, t) = p, q; a = min(x + s, u + t) - max(x, u); b = min(y + s, v + t) - max(y, v)
        assert min(a, b) <= 0; return min(a, b) == 0 and max(a, b) > 0
    col = []
    for i, p in enumerate(T): near = {col[j] for j in range(i) if meet(p, T[j])}; assert near or not i; col.append(next(c for c in range(1, 9) if c not in near))
    assert col == [1, 2, 1, 2, 1, 2, 1, 2, 3, 4, 5]
    body = [f'<rect class="s" fill="#eab0a0" x="-223" y="-229" width="229" height="229" stroke-width="2"/>', num(-109, -76, 60, 5, "u")]
    for (x, y, s), c in zip(T[:-1], col): body += [sq(x, y, s, " abpc"[c], 2)] + ([num(x + s / 2, y + s / 2, max(s * .42, 10), c, ON[" abpc"[c]])] if s > 7 else [])
    save("greedy-colours", SEA, -234, -148, 246, 246, body)
def fresh_reads():
    """Twelve bits in three groups of four with even sums; two reads before each guess."""
    n, w = 12, 2; assert n // (w + 2) == 3; X = lambda k: (k - 1.5) * 50; body = []
    for r in range(3):
        y = (r - 1) * 68; body.append(f'<rect class="p" x="-103" y="{f(y - 25)}" width="206" height="50" rx="25"/>'); miss = (0, 2, 1)[r]
        for k in range(4):
            if k == miss: body.append(f'<circle fill="none" stroke="{INK}" cx="{f(X(k))}" cy="{f(y)}" r="12" stroke-width="2.4"/>')
            else: body.append(f'<circle fill="#e0aa3e" cx="{f(X(k))}" cy="{f(y)}" r="13"/>' if k < 3 else dot(X(k), y, 13, "b"))
    save("fresh-reads", SKY, -118, -118, 236, 236, body)
def greedy_hypertrees():
    """One run of the process on 20 points: accept a triangle if the family can still be taken apart."""
    n = 20; T = list(combinations(range(n), 3)); random.Random(4).shuffle(T); F, count = [], [0]
    def peels(G):
        at = {}
        for t in G:
            for e in combinations(t, 2): at.setdefault(e, set()).add(t)
        todo = [e for e in at if len(at[e]) == 1]; left = len(G)
        while todo:
            e = todo.pop()
            if len(at[e]) != 1: continue
            t, = at[e]; left -= 1
            for g in combinations(t, 2):
                at[g].discard(t)
                if len(at[g]) == 1: todo.append(g)
        return left == 0
    for t in T:
        if peels(F + [t]): F.append(t)
        count.append(len(F))
    top = (n - 1) * (n - 2) // 2; assert (len(T), top) == (1140, 171) and .9 * top < len(F) <= top
    X, Y = (lambda i: -96 + 192 * i / len(T)), (lambda k: 88 - 160 * k / top)
    jumps = [i for i in range(1, len(T) + 1) if count[i] > count[i - 1]]
    path = f"M{f(X(0))} {f(Y(0))}" + "".join(f"L{f(X(i))} {f(Y(count[i]))}" for i in jumps) + f"H{f(X(len(T)))}"
    body = [line(X(0), Y(0), X(len(T)), Y(0), "k", 2.4), line(X(0), Y(top), X(len(T)), Y(top), "q", 2.4, ' stroke-dasharray="7 7"')]
    save("greedy-hypertrees", SEA, -118, -118, 236, 236, body + [f'<path fill="none" stroke="#f3d58a" d="{path}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>']); return len(F)
def collapsible():
    """The growth constants of all hypertrees and of collapsible ones, with their bounds, as lengths."""
    from math import exp, expm1, log
    lo, hi = 1.0, 3.0
    for _ in range(80):
        m = (lo + hi) / 2
        lo, hi = (m, hi) if 1 / m - 1 / expm1(m) > 1 / 3 else (lo, m)
    every = exp(-log(lo / -expm1(-lo)) + lo / 3); phi = lambda b: 1 - b * log(1 + 1 / b)
    low = exp(-(32 / 75 * phi(.5) + 2 * (64 / 225 - 16 / 135) * phi(1.75) + (128 / 675 - 64 / 405 + 1 / 27) * phi(3))); high = 16 * exp(-3); old = exp(-.5)
    assert [round(x, 3) for x in (old, low, high, every)] == [.607, .763, .797, .841]
    bar = lambda y, u, v, c: f'<rect fill="{c}" x="{f(-100 + 230 * u)}" y="{f(y - 19)}" width="{f(230 * (v - u))}" height="38"/>'
    body = [bar(-58, 0, every, "#ffffff"), bar(0, 0, low, "#f3d58a"), bar(0, low, high, "#a99b63"), bar(58, 0, old, "#8fc9bd")]
    save("collapsible", SEA, -118, -118, 236, 236, body)
def exchange():
    """All collapsible hypertrees on five points, joined by exchanges of one triangle, by distance from a cone."""
    from math import atan2, cos, pi, sin
    F = list(combinations(range(5), 3))
    def peels(X):
        X = list(X)
        while X:
            free = [t for t in X if any(sum(set(e) <= set(u) for u in X) == 1 for e in combinations(t, 2))]
            if not free: return False
            X.remove(free[0])
        return True
    V = [frozenset(X) for X in combinations(F, 6) if peels(X)]; cone = frozenset(t for t in F if 0 in t)
    N = {v: [u for u in V if len(u - v) == 1] for v in V}; ring = {k: [v for v in V if len(v - cone) == k] for k in range(4)}
    assert len(V) == 125 and sum(map(len, ring.values())) == 125 and all(any(len(u - cone) == k - 1 for u in N[v]) for k in (1, 2, 3) for v in ring[k])
    at = {cone: (0.0, 0.0)}; radius = {1: 34, 2: 68, 3: 102}
    for k in (1, 2, 3):
        def angle(v):
            q = [at[u] for u in N[v] if len(u - cone) == k - 1]; return atan2(sum(y for _, y in q), sum(x for x, _ in q))
        order = sorted(ring[k], key=(lambda v: sorted(v - cone)) if k == 1 else (lambda v: (round(angle(v), 6), sorted(v))))
        for i, v in enumerate(order): a = 2 * pi * i / len(order) - pi / 2 * (k == 1) - pi * (k > 1); at[v] = (radius[k] * cos(a), radius[k] * sin(a))
    body = [line(*at[u], *at[v], "q", .5, ' opacity=".45"') for u, v in combinations(V, 2) if v in N[u] and len(u - cone) != len(v - cone)]
    save("exchange", SEA, -118, -118, 236, 236, body + [f'<circle fill="{"#f3d58a" if v == cone else "#ffffff"}" cx="{f(at[v][0])}" cy="{f(at[v][1])}" r="{7 if v == cone else 2.6}"/>' for v in V])
def bases():
    """Twenty-two positions of a 6 x 7 matrix that determine a generic matrix of rank two up to finitely many."""
    a, b, d, P = 6, 7, 2, 1000003; r = d * (a + b - d); draw = random.Random(11)
    U = [[draw.randrange(1, P) for _ in range(d)] for _ in range(a)]; V = [[draw.randrange(1, P) for _ in range(d)] for _ in range(b)]
    def rank(E):
        rows = [[V[j][q] if i == u else 0 for u in range(a) for q in range(d)] + [U[i][q] if j == v else 0 for v in range(b) for q in range(d)] for i, j in E]; n = 0
        for c in range(d * (a + b)):
            k = next((k for k in range(n, len(rows)) if rows[k][c]), None)
            if k is None: continue
            rows[n], rows[k] = rows[k], rows[n]; inv = pow(rows[n][c], -1, P)
            for m in range(n + 1, len(rows)):
                if rows[m][c]:
                    q = rows[m][c] * inv % P; rows[m] = [(x - q * y) % P for x, y in zip(rows[m], rows[n])]
            n += 1
        return n
    cells = [(i, j) for i in range(a) for j in range(b)]; assert (r, rank(cells)) == (22, 22)
    while rank(E := draw.sample(cells, r)) < r: pass
    body = [f'<rect fill="{"#f3d58a" if c in E else "#8fc9bd"}"{"" if c in E else chr(32) + "opacity=" + chr(34) + ".35" + chr(34)} x="{f(-98 + 28 * c[1])}" y="{f(-84 + 28 * c[0])}" width="25" height="25"/>' for c in cells]
    save("bases", SEA, -118, -118, 236, 236, body)
def classes():
    """One group of 2d = 12 items and four others. One item of these clashes with at most 3, 2, 2 and 1 items of the group; 3 + 2 + 2 + 1 <= 1.47 d."""
    d, D = 6, [3, 2, 2, 1]; assert sum(D) <= 1.47 * d and max(D) <= d
    X = lambda k: (k - (2 * d - 1) / 2) * 18
    body = [f'<rect class="p" x="-110" y="62" width="220" height="32"/>']; first = 0; top = []
    for j, m in enumerate(D):
        cx = (j - 1.5) * 57; body.append(f'<rect class="p" x="{f(cx - 25)}" y="-94" width="50" height="62"/>')
        for r in range(4):
            for c in range(3): top.append(dot(cx + (c - 1) * 14, -83.5 + r * 14, 7 if (r, c) == (3, 1) else 3.6, "a" if (r, c) == (3, 1) else "m"))
        body += [line(cx, -41.5, X(k), 78, "r", 1.8) for k in range(first, first + m)]; first += m
    body += top + [dot(X(k), 78, 6.5, "b" if k < first else "a") for k in range(2 * d)]
    save("classes", SKY, -118, -118, 236, 236, body)
def known():
    """Which cases of the conjecture (at least 2d^n choices without clashes) are proved: n groups to the right, d upwards."""
    N, H, q = 11, 7, 20; body = []
    before = lambda n, d: n <= 5 or d == 1                   # Cames van Batenburg, Haxell, Kang, Wdowinski (n <= 3), BeiningWu (n = 4, 5)
    ours = lambda n, d: not before(n, d) and (n <= 8 or d == 2)   # in Lean
    for n in range(1, N + 1):
        for d in range(1, H + 1): body.append(sq((n - 1) * q, (H - d) * q, q, "c" if before(n, d) else "a" if ours(n, d) else "p", 1.6))
    for n in range(1, N): body.append(num((n - .5) * q, H * q + 9, 10, n, "w"))
    for d in range(1, H): body.append(num(-9, (H - d + .5) * q, 10, d, "w"))
    body += [f'<text class="w" x="{(N - .5) * q}" y="{H * q + 9}" font-size="12" font-style="italic" text-anchor="middle" dominant-baseline="central">n</text>',
             f'<text class="w" x="-9" y="{q / 2}" font-size="12" font-style="italic" text-anchor="middle" dominant-baseline="central">d</text>']
    save("known", SKY, -20, -6, N * q + 26, H * q + 26, body)
def dense():
    """Six groups of 2d = 6 items, every item clashes with at most d = 3 others; one choice without clashes."""
    n, d, rng = 6, 3, random.Random(11); V = [(i, k) for i in range(n) for k in range(2 * d)]
    deg, E = Counter(), []
    cand = [(a, b) for a, b in combinations(V, 2) if b[0] - a[0] == 1]; rng.shuffle(cand)
    for a, b in cand:
        if deg[a] < d and deg[b] < d: E.append((a, b)); deg[a] += 1; deg[b] += 1
    assert max(deg.values()) == d
    S = set(E); good = [c for c in product(range(2 * d), repeat=n) if all(((i, c[i]), (i + 1, c[i + 1])) not in S for i in range(n - 1))]
    c = max(good, key=lambda c: (sum(1 <= abs(c[i] - c[i + 1]) <= 3 for i in range(n - 1)) + len(set(c)), rng.random()))
    at = lambda v: (v[1] * 40, v[0] * 40)
    body = [line(*at(a), *at(b), "q", 1.1) for a, b in E]
    for v in V:
        if c[v[0]] == v[1]: body.append(dot(*at(v), 11, "f", 2.2))
        body.append(dot(*at(v), 6, "a" if c[v[0]] == v[1] else "c"))
    save("transversals", SKY, -14, -14, 228, 228, body)
def union():
    """Five groups of five; two items clash when they are in the same column. A choice has no clash when its columns differ."""
    assert sum(len(set(c)) == 5 for c in product(range(5), repeat=5)) == 120      # all 5^5 choices are tried
    body = []; pick = [1, 3, 0, 4, 2]; assert sorted(pick) == list(range(5))
    for k in range(5): body.append(line(k * 46, 0, k * 46, 184, "q", 13))
    for i in range(5):
        for k in range(5):
            on = pick[i] == k
            if on: body.append(dot(k * 46, i * 46, 14.5, "f", 2.4))
            body.append(dot(k * 46, i * 46, 8 if on else 5, "a" if on else "g"))
    save("union", SKY, -20, -20, 224, 224, body)
def free_rows():
    """The ring of seven groups of four, unrolled. A random choice; groups whose item takes part in no clash are marked."""
    n = 7; c = [2, 3, 0, 1, 0, 3, 2]                      # items 2, 3 of group i clash with items 0, 1 of group i + 1
    bad = {i for i in range(n) if c[i] > 1 and c[(i + 1) % n] < 2}; bad |= {(i + 1) % n for i in bad}
    assert bad == {1, 2}
    body = []; X, Y = (lambda k: k * 44), (lambda i: i * 32)
    for i in range(n):
        ok = i not in bad
        body.append(f'<rect class="{"p" if ok else "g"}" x="-15" y="{Y(i) - 12}" width="162" height="24"/>')
    for i in range(n - 1):
        for k in (2, 3):
            for j in (0, 1): body.append(line(X(k), Y(i), X(j), Y(i + 1), "r" if c[i] == k and c[i + 1] == j else "q", 2.6 if c[i] == k and c[i + 1] == j else .8))
    for i in range(n):
        for k in range(4):
            on = c[i] == k
            body.append(dot(X(k), Y(i), 7.5 if on else 3.6, ("b" if i in bad else "a") if on else "m"))
    save("free-rows", SKY, -48, -15, 228, 222, body)
def clear_sets():
    """The structure theorem on five groups of four items with 20 clashes: without the two dashed clashes groups 1 to 3 form
    a ring and groups 4 and 5 a pair, each with one clash missing."""
    ring3 = [((i, x), (i % 3 + 1, y)) for i in (1, 2, 3) for x in (3, 4) for y in (1, 2) if (i, x, y) != (3, 4, 1)]
    pair = [((4, x), (5, y)) for x in range(1, 5) for y in (x, x % 4 + 1) if (x, y) != (1, 1)]
    cut = [((3, 4), (4, 1)), ((1, 1), (5, 1))]
    def clear(E):                                        # clear groups, summed over all 4^5 = 1024 choices
        S = set(E); return sum(5 - len({i for v in combinations(list(zip(range(1, 6), c)), 2) if v in S or v[::-1] in S for i, _ in v}) for c in product(range(1, 5), repeat=5))
    keep = ring3 + pair; deg = Counter(v for e in keep + cut for v in e)
    assert len(keep + cut) == 20 and len(deg) == 20 and set(deg.values()) == {2} and (clear(keep + cut), clear(keep)) == (2624, 2816)
    P = {}
    for i, a in ((1, 150), (2, 270), (3, 30)):
        a = math.radians(a)
        for x in range(1, 5): P[i, x] = (56 * math.cos(a) - (x - 2.5) * 20 * math.sin(a), 56 * math.sin(a) + (x - 2.5) * 20 * math.cos(a) - 46)
    for x in range(1, 5): P[4, x], P[5, x] = (36, 27 + x * 18), (-36, 27 + x * 18)
    body = [line(*P[a], *P[b], "q", 1.7) for a, b in keep] + [line(*P[a], *P[b], "r", 2.6, ' stroke-dasharray="5 6.5"') for a, b in cut]
    save("clear-sets", SKY, -112, -112, 224, 224, body + [dot(*p, 7, "a" if (v[1] > 2 if v[0] < 4 else v[0] == 4) else "c") for v, p in P.items()])
def table():
    """Eight people look left or right; two neighbours who look at each other are in conflict."""
    c = [1, 1, 0, 1, 0, 0, 1, 1]; n = 8
    bad = {i for i in range(n) if c[i] == 1 and c[(i + 1) % n] == 0}; bad |= {(i + 1) % n for i in bad}
    assert sum(all(not (w[i] == 1 and w[(i + 1) % n] == 0) for i in range(n)) for w in product((0, 1), repeat=n)) == 2
    body = [dot(0, 0, 58, "p")]
    for i in range(n):
        a = -math.pi / 2 + 2 * math.pi * i / n; x, y = 86 * math.cos(a), 86 * math.sin(a); deg = math.degrees(a) + (90 if c[i] else -90)
        body.append(f'<g transform="translate({f(x)} {f(y)}) rotate({f(deg)})"><circle class="{"b" if i in bad else "a"}" r="13"/><path class="{"r" if i in bad else "n"}" stroke-width="4" d="M12 0H28"/><path class="{"b" if i in bad else "a"}" d="M25 -7L36 0L25 7Z"/></g>')
    save("table", SKY, -112, -112, 224, 224, body)
def family():
    """Subsets of a set of four; every marked subset lies in an odd number of marked subsets, itself included."""
    A = list(range(16)); rng = random.Random(3); best = None
    for _ in range(40000):
        F = [s for s in A if rng.random() < .5]
        if 8 <= len(F) <= 9 and all(sum(s & t == s for t in F) % 2 for s in F):
            key = len({bin(s).count("1") for s in F}); best = max(best or (0, []), (key, F))
    F = best[1]; up = {s: sum(s & t == s for t in F) for s in F}
    assert len(F) == 9 and all(up[s] % 2 for s in F)
    pos = {}
    for r in range(5):
        L = sorted((s for s in A if bin(s).count("1") == r), key=lambda s: [-(s >> k & 1) for k in range(4)])
        for j, s in enumerate(L): pos[s] = ((j - (len(L) - 1) / 2) * 40, -r * 48)
    body = [line(*pos[s], *pos[s | 1 << k], "k" if s in F and s | 1 << k in F else "q", 2.4 if s in F and s | 1 << k in F else 1) for s in A for k in range(4) if not s >> k & 1]
    for s in A:
        body += [dot(*pos[s], 12, "a"), num(*pos[s], 15, up[s], "t")] if s in F else [f'<circle class="g" cx="{f(pos[s][0])}" cy="{f(pos[s][1])}" r="6"/>', dot(*pos[s], 6, "q", 1.6)]
    save("odd-counts", SKY, -114, -210, 228, 228, body)

def collapse():
    # A basis of three triangles on four vertices, each with a free outer edge.
    outer = [(0, -104), (100, 72), (-100, 72)]
    body = []
    for (x, y), (u, v), colour in zip(outer, outer[1:] + outer[:1], "aca"):
        body.append(f'<path class="{colour} s" stroke-width="4" d="M0 10L{x} {y}L{u} {v}Z"/>')
    body.append(line(-100, 72, 100, 72, "k", 6))
    body.extend(dot(x, y, 7, "b") for x, y in outer + [(0, 10)])
    save("collapse", SEA, -116, -116, 232, 210, body)

def local_limit():
    """Triangles at an edge of a random two-dimensional hypertree: uniform measure and torsion-weighted measure."""
    from math import exp, factorial
    lo, hi = 1.0, 3.0
    for _ in range(80):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if 1 / mid - 1 / (exp(mid) - 1) > 1 / 3 else (lo, mid)
    lam = lo; x = 1 - lam / 3; mu = 2 * x
    uniform = lambda k: exp(-mu) / (exp(lam) - 1) * ((lam + mu)**k - mu**k) / factorial(k)
    weighted = lambda k: exp(-2) * 2**(k - 1) / factorial(k - 1)
    for law in (uniform, weighted):
        assert abs(sum(law(k) for k in range(1, 60)) - 1) < 1e-12 and abs(sum(k * law(k) for k in range(1, 60)) - 3) < 1e-9
    assert abs(uniform(1) - .16084) < 1e-5 and all((uniform(k) > weighted(k)) == (k == 1 or k >= 5) for k in range(1, 8))
    body = []
    for k in range(1, 8):
        for j, law in enumerate((uniform, weighted)):
            height = 560 * law(k)
            body.append(f'<rect class="{"cb"[j]}" x="{f(32 * (k - 1) + 13 * j)}" y="{f(-height)}" width="12" height="{f(height)}"/>')
        body.append(num(32 * (k - 1) + 12.5, 15, 15, k, "l"))
    save("local-limit", SEA, -8, -170, 233, 200, body)

def forests():
    """The exponential cost of being a forest for triangles, against the size as a share of a hypertree."""
    from math import exp, expm1, log
    lo, hi = 1.0, 3.0
    for _ in range(80):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if 1 / mid - 1 / expm1(mid) > 1 / 3 else (lo, mid)
    lam = lo; x = lam / expm1(lam); I = log(x) + 2 * (1 - x); start = 1 - exp(-lam)
    def point(t):
        c = x / ((1 - t) * t); r = c * (1 - t**3 - 3 * (1 - t) * t**2) / 3; A = t + r
        return A, A * (1 - log(3 * A)) + t * log(t) + (1 - t) * log(1 - t) - t * (2 * log(t) - I) - r * (1 - log(c))
    curve = [point(start + (1 - start) * i / 80) for i in range(80)] + [(1, 1 - log(3) + I)]
    assert abs(curve[0][0] - .91794) < 1e-5 and abs(curve[0][1]) < 1e-9 and abs(curve[-1][1] - .07403) < 1e-5
    assert all(p[0] < q[0] and p[1] < q[1] for p, q in zip(curve, curve[1:]))
    at = lambda p: f"{f(1080 * (p[0] - .8))} {f(-2000 * p[1])}"
    body = [line(0, 0, 216, 0, "q", 2), line(0, 0, 0, -160, "q", 2), f'<path class="k" d="M0 0L{"L".join(map(at, curve))}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>',
            f'<circle fill="#f3d58a" cx="{f(1080 * (curve[0][0] - .8))}" cy="0" r="8"/>']
    save("forests", SEA, -14, -168, 246, 184, body)

def energy_transversals():
    """Proven bases for the number of independent transversals, divided by d: the earlier estimate and the one with the potential."""
    from math import exp
    def share(d, new, cells=20000, top=60):
        total, h = 0, top / cells
        for i in range(cells):
            theta = exp((i + .5) * h); t = (theta - 1) / d
            best = max((k + 1) * (d - 1) / (c * theta + (k + 2) * d - k - 1) for k, c in enumerate((1, 3, 6, 37 / 3)))
            if new:
                s = 1 / 2 if t <= 2 / 7 else 1 / 3 if t <= 1 else 1 / (1 + 2 * t)
                best = max(best, ((2 / (2 + t) + (1 + s) / (1 + t)) / (3 + s) * theta - 1) / (theta - 1))
            total += best * h
        return exp(total) / d
    body = []
    for i, (d, low) in enumerate([(10, 5.292), (50, 19.42), (100, 34.14), (1000, 218.85)]):
        old, new = share(d, False), share(d, True)
        assert old < new and low / d <= new < (low + .02) / d + 1e-4
        for j, v in enumerate((old, new)):
            body.append(f'<rect class="{"ab"[j]}" x="{f(56 * i + 22 * j)}" y="{f(-280 * v)}" width="20" height="{f(280 * v)}"/>')
        body.append(num(56 * i + 21, 17, 16, d, "l"))
    save("energy-transversals", SKY, -8, -178, 226, 208, body)

def variance():
    """The five independent sets on P3, all of equal weight."""
    sizes = [sum(b) for b in product((0, 1), repeat=3) if not b[1] or not (b[0] or b[2])]
    assert Counter(sizes) == {0: 1, 1: 3, 2: 1}
    mean = Fraction(sum(sizes), len(sizes))
    assert mean == 1 and sum((x-mean)**2 for x in sizes) / len(sizes) == Fraction(2, 5)
    assert sum(Fraction(1, (d+2)**2) for d in [1, 2, 1]) == Fraction(41, 144)
    body = []
    for x, y, chosen in [(135, 23, 0), (43, 87, 1), (135, 87, 2), (227, 87, 4), (135, 151, 5)]:
        body.append(line(x-24, y, x+24, y, "q", 3))
        for j in range(3):
            u = x + (j-1)*24
            if chosen & (1 << j):
                body.append(dot(u, y, 11, "c"))
            else:
                body.append(dot(u, y, 8, "f", 2.5))
    save("variance", SEA, 0, 0, 270, 174, body)

def rates():
    # Determinants, before taking powers. Use one scale for both series.
    joint = [Fraction(n, 400) for n in (621, 379, 379, 221)]
    separate = [Fraction(n, 16) for n in (25, 15, 15, 9)]
    assert sum(joint) == sum(separate) == 4
    body = []
    for i, pair in enumerate(zip(joint, separate)):
        for j, value in enumerate(pair):
            height = float(value * 112)
            body.append(f'<rect class="{"ba"[j]}" x="{i * 58 + j * 23}" y="{-height}" width="20" height="{height}"/>')
        for k in range(2):
            x = i * 58 + 12 + k * 19
            body.append(line(x - 6, 14, x + 6, 14, "k", 3))
            if not i & (2 >> k):
                body.append(line(x, 8, x, 20, "k", 3))
    save("rates", SKY, -5, -180, 227, 206, body)

def cube_cycles():
    """A Hamilton cycle of the four-dimensional cube, in the projection with eight vertices outside."""
    at = lambda v: tuple(37 * sum((1 if v >> k & 1 else -1) * w for k, w in enumerate(d)) for d in ([math.cos(math.pi * (k + .5) / 4) for k in range(4)], [math.sin(math.pi * (k + .5) / 4) for k in range(4)]))
    E = [(u, v) for u, v in combinations(range(16), 2) if (u ^ v).bit_count() == 1]; tour = [i ^ i >> 1 for i in range(16)]
    assert len(E) == 32 and sorted(tour) == list(range(16)) and all((u ^ v).bit_count() == 1 for u, v in zip(tour, tour[1:] + tour[:1]))
    assert min(math.dist(at(u), at(v)) for u, v in combinations(range(16), 2)) > 20
    path = "M" + "L".join(f"{f(x)} {f(y)}" for x, y in map(at, tour)) + "Z"
    save("cube-cycles", SEA, -118, -118, 236, 236, [line(*at(u), *at(v), "q", 2) for u, v in E] + [f'<path fill="none" stroke="#f3d58a" d="{path}" stroke-width="6" stroke-linejoin="round"/>'] + [dot(*at(v), 8, "b") for v in range(16)])
def product_cycles():
    """A Hamilton cycle in the product of a path on four points and a path on three."""
    V = list(product(range(4), range(3))); near = lambda u, v: abs(u[0] - v[0]) + abs(u[1] - v[1]) == 1; E = [(u, v) for u, v in combinations(V, 2) if near(u, v)]
    tour = [(0, 0), (1, 0), (2, 0), (3, 0), (3, 1), (3, 2), (2, 2), (2, 1), (1, 1), (1, 2), (0, 2), (0, 1)]
    assert len(E) == 17 and sorted(tour) == V and all(near(u, v) for u, v in zip(tour, tour[1:] + tour[:1]))
    at = lambda v: ((v[0] - 1.5) * 60, (v[1] - 1) * 60)
    path = "M" + "L".join(f"{f(x)} {f(y)}" for x, y in map(at, tour)) + "Z"
    save("product-cycles", SEA, -118, -118, 236, 236, [line(*at(u), *at(v), "q", 2.5) for u, v in E] + [f'<path fill="none" stroke="#f3d58a" d="{path}" stroke-width="7" stroke-linejoin="round"/>'] + [dot(*at(v), 10, "b") for v in V])

def preview(name, chrome, title, lines, figure):
    """A picture of 1200 x 630 for links to the page: the title beside an exact tiling."""
    side = 566; page = f'''<style>@font-face{{font-family:F;font-weight:400 700;src:url({(OUT.parent / "fonts/familjen-grotesk.woff2").as_uri()})}}@font-face{{font-family:F;font-weight:400 700;src:url({(OUT.parent / "fonts/familjen-grotesk-polish.woff2").as_uri()});unicode-range:U+104-17C}}
body{{margin:0;width:1200px;height:630px;background:#fff;color:{INK};font-family:F;position:relative;overflow:hidden}}div,img{{position:absolute}}h1{{position:absolute;left:44px;bottom:112px;margin:0;font-size:{lines[1]}px;line-height:.92;letter-spacing:-.035em;font-weight:600;width:560px}}p{{position:absolute;left:48px;bottom:32px;margin:0;font-size:27px;line-height:1.25;width:520px}}</style>
<h1>{title}</h1><p>{lines[0]}</p>{figure(1200 - side - 32, 32, side)}'''
    with tempfile.TemporaryDirectory() as d:
        src = Path(d) / "p.html"; src.write_text(page, encoding="utf-8")
        subprocess.run([chrome, "--headless", f"--user-data-dir={d}/profile", "--disable-background-networking", "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=1200,630", "--virtual-time-budget=2000",
                        f"--screenshot={OUT / name}", src.as_uri()], check=True)

# The opening of the mathematics page: 33 x 32, nine different squares. The same numbers stand in math/index.html.
OPENING = check([(18, 0, 0), (15, 18, 0), (14, 0, 18), (10, 14, 22), (9, 24, 23), (8, 25, 15), (7, 18, 15), (4, 14, 18), (1, 24, 22)], 33, 32)
def opening(x, y, side):
    look = {18: ("#8a2c36", "odd-tiles"), 15: ("#12605f", "one-square"), 14: ("#e0aa3e", "words-three"), 10: ("#a9cbdc", "ring-six"), 9: ("#8a2c36", "tile-gcd"),
            8: ("#12605f", "triangles"), 7: ("#12605f", "connected"), 4: (INK, None), 1: ("#e0aa3e", None)}
    k, out = side / 33, []
    for s, u, v in OPENING:
        c, fig = look[s]; q = s * k - 5
        out.append(f'<div style="left:{x + u * k}px;top:{y + v * k}px;width:{q}px;height:{q}px;background:{c}">' + (f'<img src="{(OUT / fig).as_uri()}.svg" style="left:8%;top:8%;width:84%;height:84%;object-fit:contain">' if fig else "") + "</div>")
    return "".join(out)

def random_words():
    """A permutation as points. The chain is one of its longest increasing subsequences."""
    w = (3, 1, 4, 6, 2, 5, 8, 7); chain = (1, 2, 5, 8); up = [c for k in range(9) for c in combinations(w, k) if list(c) == sorted(c)]
    best = max(map(len, up)); assert best == 4 and sum(len(c) == best for c in up) == 10 and chain in up
    at = {v: (-91 + 26 * i, 91 - 26 * (v - 1)) for i, v in enumerate(w)}
    out = [line(*at[u], *at[v], "r", 9) for u, v in zip(chain, chain[1:])] + [dot(*at[v], 12, "b" if v in chain else "a") for v in w]
    save("random-words", OCHRE, -118, -118, 236, 236, out)

def making_orders():
    """The four orders of nine candidates. Exact search over the orders that keep the unanimous comparisons: no two of them suffice."""
    B = [w.split() for w in ("u1 u2 u3 t o v1 v2 v3 c", "u1 o v1 c u2 v2 u3 t v3", "u2 o v2 c u3 v3 u1 t v1", "u3 o v3 c u1 v1 u2 t v2")]
    votes = Counter((x, y) for b in B for x, y in combinations(b, 2)); every = {q for q, n in votes.items() if n == 4}; half = {q for q, n in votes.items() if n >= 2}
    def orders(left):
        if not left: yield (); return
        for x in sorted(left):
            if not any((y, x) in every for y in left): yield from ((x, *r) for r in orders(left - {x}))
    have = {frozenset(half & set(combinations(r, 2))) for r in orders(frozenset(B[0]))}
    assert not any(half - a <= b for a in have for b in have)
    y = lambda b, x: -96 + 24 * B[b].index(x); X = lambda b: -90 + 60 * b; out = []
    for x in B[0]:
        k = {"u": "k", "v": "r"}.get(x[0], "q")
        for b in range(3): out.append(f'<path class="{k}" d="M{X(b)} {y(b, x)}C{X(b) + 30} {y(b, x)} {X(b) + 30} {y(b + 1, x)} {X(b + 1)} {y(b + 1, x)}" stroke-width="{6 if k != "q" else 4}"/>')
    out += [dot(X(b), y(b, x), 9, {"u": "a", "v": "b"}.get(x[0], "c")) for b in range(4) for x in B[b]]
    save("making-orders", SKY, -118, -118, 236, 236, out)

def bent_strips():
    """Three squares of side 2 as a strip and as an L, with one domino tiling each."""
    I = frozenset(product(range(6), range(2))); L = frozenset(p for p in product(range(4), range(4)) if p[0] < 2 or p[1] > 1)
    def tilings(R):
        if not R: yield (); return
        x, y = min(R)
        for q in ((x + 1, y), (x, y + 1)):
            if q in R: yield from ((((x, y), q), *r) for r in tilings(R - {(x, y), q}))
    TI, TL = list(tilings(I)), list(tilings(L)); assert (len(TI), len(TL)) == (13, 12)
    mixed = lambda T: max(T, key=lambda t: (-abs(sum(a[0] == b[0] for a, b in t) * 2 - len(t)), str(t)))
    s, out = 33, []
    for T, ox, oy in ((mixed(TI), -99, -112), (mixed(TL), -66, -28)):
        for (x, y), (u, v) in T:
            out.append(f'<rect class="{"a" if x == u else "c"}" x="{ox + x * s + 2}" y="{oy + y * s + 2}" width="{(u - x + 1) * s - 4}" height="{(v - y + 1) * s - 4}" rx="5"/>')
    save("bent-strips", OXBLOOD, -118, -118, 236, 236, out)

def few_squares():
    """Five squares with sides 4, 4, 3, 2, 1 repeat over the lattice of all (x, y) with x = 11 y modulo 46."""
    at = ((4, 0), (4, 4), (3, 8), (2, 22), (1, 21))
    assert sorted((r + i - 11 * j) % 46 for s, r in at for i, j in product(range(s), repeat=2)) == list(range(46)) and sum(s * s for s, _ in at) == 46
    ways = [c for k in range(1, 5) for c in combinations(range(1, 8), k) if sum(x * x for x in c) == 46]
    assert ways == [(1, 3, 6), (1, 2, 4, 5)] and not any(sum(x * x for x in c) == 46 for k in range(1, 5) for c in product(range(1, 8), repeat=k) if len(set(c)) < k)
    k, out, near = 19, [], {}
    spots = [(s, x, y) for s, r in at for x in range(-12, 13) for y in range(-12, 13) if (x - 11 * y - r) % 46 == 0]
    mid = lambda t: math.hypot(t[1] + t[0] / 2, t[2] + t[0] / 2)
    for s, r in at: near[r] = min((t for t in spots if (t[1] - 11 * t[2] - r) % 46 == 0), key=mid)
    for t in spots:
        s, x, y = t; c = {4: "a", 3: "c", 2: "b", 1: "d"}[s] if t in near.values() else "p"
        out.append(sq(x * k, y * k, s * k, c, 2.5))
        if c != "p": out.append(num((x + s / 2) * k, (y + s / 2) * k, s * 9 + 3, s, "t" if c == "a" else "u"))
    save("few-squares", SEA, -118, -118, 236, 236, out)

def detours():
    """A minimum spanning tree of 70 random points. The red points are Delaunay neighbours, since the disc on their segment is empty."""
    R = random.Random(17); P = [(R.uniform(-104, 104), R.uniform(-104, 104)) for _ in range(70)]; d = lambda a, b: math.dist(P[a], P[b])
    root = list(range(70)); link = {i: [] for i in root}
    def top(i):
        while root[i] != i: i = root[i]
        return i
    for a, b in sorted(combinations(range(70), 2), key=lambda e: d(*e)):
        if top(a) != top(b): root[top(a)] = top(b); link[a].append(b); link[b].append(a)
    def path(a, b, last=None):
        if a == b: return [a]
        for c in link[a]:
            if c != last and (q := path(c, b, a)): return [a] + q
    empty = lambda a, b: all(math.dist(P[c], ((P[a][0] + P[b][0]) / 2, (P[a][1] + P[b][1]) / 2)) > d(a, b) / 2 for c in range(70) if c not in (a, b))
    a, b = max((e for e in combinations(range(70), 2) if empty(*e)), key=lambda e: len(path(*e))); way = path(a, b); assert len(way) - 1 == 35
    on = set(zip(way, way[1:])) | set(zip(way[1:], way))
    out = [line(*P[i], *P[j], "k" if (i, j) in on else "q", 5 if (i, j) in on else 2.5) for i in link for j in link[i] if i < j]
    out += [line(*P[a], *P[b], "r", 4, ' stroke-dasharray="1 8"')] + [dot(*P[i], 8 if i in (a, b) else 4.5, "b" if i in (a, b) else "a") for i in link]
    save("detours", SKY, -118, -118, 236, 236, out)

def ruin():
    """A reserve with premium 2. A claim is 1 with probability 0.9, otherwise it has the tail 1/sqrt(y). One run of the generator."""
    R = random.Random(1072); u, path, claims = 0, [0], []
    while u >= 0: y = 1 if R.random() < .9 else R.random() ** -2; claims.append(y); u += 2 - y; path.append(u)
    assert len(claims) == 33 and round(claims[-1]) == 32 and max(claims[:-1]) < 6 and sum(y > 1 for y in claims) == 4
    X = lambda i: -100 + 6 * i; Y = lambda v: 48 - 6 * v
    out = [line(-106, Y(0), 106, Y(0), "q", 2.5, ' stroke-dasharray="1 7"')]
    out.append(f'<path class="k" d="M{" L".join(f"{f(float(X(i)))} {f(float(Y(v)))}" for i, v in enumerate(path[:-1]))}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>')
    out += [line(X(32), Y(path[-2]), X(33), Y(path[-1]), "r", 5), dot(X(33), Y(path[-1]), 9, "b")]
    save("ruin", OCHRE, -118, -118, 236, 236, out)

def pair_clocks():
    """Two copies of a chain that moves one place on a circle of seven in every step. The distance between them never changes."""
    n, a, b = 7, 1, 4; assert len({(b + t - a - t) % n for t in range(3 * n)}) == 1 and math.gcd(n, b - a) == 1
    out = []
    for cx, cy, k in ((-52, -44, a), (52, 44, b)):
        at = lambda i, r=50: (cx + r * math.sin(2 * math.pi * i / n), cy - r * math.cos(2 * math.pi * i / n))
        x, y = at(k, 34); u, v = at(k + 1); w, z = at(k)
        out += [f'<circle class="p" cx="{cx}" cy="{cy}" r="62"/>'] + [dot(*at(i), 7, "a") for i in range(n) if i != k]
        out += [line(cx, cy, x, y, "k", 5), dot(cx, cy, 5, "c"), dot(w, z, 11, "c")]
        g = [at(k + .22 + .5 * j / 12, 50) for j in range(13)]
        out.append(f'<path class="k" d="M{" L".join(f"{f(q)} {f(r)}" for q, r in g)}" stroke-width="3" stroke-linecap="round"/>')
    save("pair-clocks", SEA, -118, -118, 236, 236, out)

def variance_falls():
    """The variance of f = (1, -1, 0, 0) from the third state of a reversible chain with four states, in exact arithmetic."""
    F = Fraction; r = F(77, 120)
    P = [[r, 0, F(1, 40), F(1, 3)], [0, r, F(1, 40), F(1, 3)], [F(1, 4), F(1, 4), F(1, 2), 0], [F(10, 117), F(10, 117), 0, F(97, 117)]]
    law, V = [0, 0, 1, 0], []
    for _ in range(17): V.append(law[0] + law[1] - (law[0] - law[1]) ** 2); law = [sum(law[i] * P[i][j] for i in range(4)) for j in range(4)]
    assert V[:4] == [0, F(1, 2), F(137, 240), F(590831, 1123200)] and V[2] == max(V) and all(x > y > F(1, 3) for x, y in zip(V[2:], V[3:])) and V[16] - F(1, 3) < F(3, 100)
    X = lambda t: -96 + 12 * t; Y = lambda v: float(84 - 290 * v)
    out = [line(-104, Y(F(1, 3)), 104, Y(F(1, 3)), "q", 2.5, ' stroke-dasharray="1 7"')]
    out.append(f'<path class="k" d="M{" L".join(f"{X(t)} {f(Y(v))}" for t, v in enumerate(V))}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>')
    out += [dot(X(t), Y(v), 10 if t == 2 else 5.5, "b" if t == 2 else "a") for t, v in enumerate(V)]
    save("variance-falls", OCHRE, -118, -118, 236, 236, out)

def equal_cycles():
    """The Petersen graph with one of its six perfect matchings taken out, and four vertices that become copies of K(2,3)."""
    E = [(i, (i + 1) % 5) for i in range(5)] + [(i, i + 5) for i in range(5)] + [(5 + i, 5 + (i + 2) % 5) for i in range(5)]
    def matchings(E, V):
        if not V: yield (); return
        v = min(V)
        for e in E:
            if v in e and set(e) <= V: yield from ((e, *m) for m in matchings(E, V - set(e)))
    def lengths(E, V, M):
        left = {v: [] for v in V}; out = []
        for a, b in E:
            if (a, b) not in M: left[a].append(b); left[b].append(a)
        V = set(V)
        while V:
            stack, seen = [min(V)], set()
            while stack:
                v = stack.pop()
                if v not in seen: seen.add(v); stack += left[v]
            V -= seen; out.append(len(seen))
        return sorted(out)
    V = set(range(10)); Ms = list(matchings(E, V)); assert len(Ms) == 6 and all(lengths(E, V, set(m)) == [5, 5] for m in Ms)
    I = (0, 2, 8, 9); assert not any(set(e) <= set(I) for e in E)
    G, W = list(E), set(V)
    for s in I:
        near = [i for i, e in enumerate(G) if s in e]; k = max(W) + 1; assert len(near) == 3
        for j, i in enumerate(near): G[i] = tuple(k + j if v == s else v for v in G[i])
        G += [(q, k + j) for q in (k + 3, k + 4) for j in range(3)]; W = (W - {s}) | set(range(k, k + 5))
    assert len(W) == 26 and all(lengths(G, W, set(m)) == [13, 13] for m in matchings(G, W))
    M = next(set(m) for m in Ms if any(e[1] - e[0] != 5 for e in m)); at = lambda v: ((98 if v < 5 else 48) * math.sin(2 * math.pi * v / 5), 8 - (98 if v < 5 else 48) * math.cos(2 * math.pi * v / 5))
    out = [line(*at(a), *at(b), "q", 2.5, ' stroke-dasharray="1 7"') for a, b in E if (a, b) in M]
    left = [e for e in E if e not in M]; one = {min(V)}
    for _ in range(10): one |= {v for e in left for v in e if one & set(e)}
    out += [line(*at(a), *at(b), "k" if a in one else "n", 6) for a, b in left]
    save("equal-cycles", OXBLOOD, -118, -118, 236, 236, out + [dot(*at(v), 11 if v in I else 7, "c" if v in I else "b") for v in V])

def net_block():
    """Three nets of the tesseract, the first three lines of nets.txt in the paper. Their 24 cubes have the heights 0 to 23 under x + 2y + 4z."""
    nets = [[tuple(map(int, c.split(","))) for c in l.split()] for l in (
        "-2,0,1 -1,0,1 -1,1,1 0,-1,2 0,0,0 0,0,1 0,0,2 1,0,0", "0,1,2 1,0,2 1,1,1 1,1,2 1,1,3 1,1,4 1,2,2 2,1,2", "-1,1,4 -1,1,5 0,0,4 0,1,3 0,1,4 0,2,4 0,3,4 1,3,4")]
    own = {c: i for i, n in enumerate(nets) for c in n}; assert len(own) == 24 and sorted(x + 2 * y + 4 * z for x, y, z in own) == list(range(24))
    def joined(cells):
        seen, todo = set(), [min(cells)]
        while todo:
            c = todo.pop()
            if c in cells and c not in seen: seen.add(c); todo += [tuple(v + s * (i == j) for j, v in enumerate(c)) for i in range(3) for s in (1, -1)]
        return seen == set(cells)
    assert joined(own) and all(joined(set(n)) for n in nets)
    own = {(z, -y, x): i for (x, y, z), i in own.items()}  # turned, so that every net shows at least ten faces
    k = 21; at = lambda x, y, z: ((x - y) * k * math.cos(math.pi / 6), (x + y) * k / 2 - z * k)
    tone = (("#f7fbfa", "#c3dcd6", "#8fc9bd"), ("#f3d58a", "#d9b55c", "#b98f35"), ("#eab0a0", "#cf8574", "#a9584c")); faces = []
    for c in sorted(own, key=lambda c: (sum(c), c)):
        x, y, z = c
        for m, (step, corners) in enumerate((((0, 0, 1), ((0, 0, 1), (1, 0, 1), (1, 1, 1), (0, 1, 1))), ((0, 1, 0), ((0, 1, 0), (1, 1, 0), (1, 1, 1), (0, 1, 1))), ((1, 0, 0), ((1, 0, 0), (1, 1, 0), (1, 1, 1), (1, 0, 1))))):
            if (x + step[0], y + step[1], z + step[2]) not in own: faces.append((tone[own[c]][m], [at(x + u, y + v, z + w) for u, v, w in corners]))
    xs = [p[0] for _, q in faces for p in q]; ys = [p[1] for _, q in faces for p in q]; dx, dy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    assert max(max(xs) - min(xs), max(ys) - min(ys)) < 216
    save("net-block", SEA, -118, -118, 236, 236, [f'<path class="s" fill="{t}" d="M{"L".join(f"{f(x - dx)} {f(y - dy)}" for x, y in q)}Z" stroke-width="1.6" stroke-linejoin="round"/>' for t, q in faces])

def flags():
    """A run of the construction of Theorem 9 for graphs, with 24 disjoint pairs of vertices (columns), the levels 3 to 32 (rows) and d = 1/m.
    Dark and white are the two bits. Outlined entries are forced by a flag, and every block of levels with total d at least 1 forces the other bit.
    The other entries compare one uniform number per pair, the same at all levels, with the probability u of the paper."""
    R = random.Random(9); n, T, E = 24, 30, 24; k = 7.2
    P = [(2 * i, 2 * i + 1) for i in range(E)]; V = 2 * E; U = [R.random() for _ in P]
    level, c, mass, rows = 0, 0, 0, []
    for m in range(3, 3 + T):
        d = 1 / m; t = 1 - math.sqrt(1 - d); J = [R.randrange(2 ** m) for _ in range(V)]; bits = {}
        flag = lambda i, j: bits.setdefault((i, J[j]), R.random() < t)
        u = (.5 - c * d) / (1 - d); assert 0 <= u <= 1
        marks = [flag(i, j) | flag(j, i) for i, j in P]; rows.append([(c if h else int(x < u), h) for h, x in zip(marks, U)])
        mass += d
        if mass >= 1: c, mass = 1 - c, 0
    hits = [[r[e] for r in rows] for e in range(E)]
    out = [f'<rect class="{"a" if b else "c"}" x="{f(-104 + e * 8.7)}" y="{f(-105 + i * 7)}" width="7.3" height="5.6"/>' for i, r in enumerate(rows) for e, (b, h) in enumerate(r)]
    out += [f'<rect class="r" x="{f(-105.1 + e * 8.7)}" y="{f(-106.1 + i * 7)}" width="9.5" height="7.8" stroke-width="2.2"/>' for i, r in enumerate(rows) for e, (b, h) in enumerate(r) if h]
    assert sum(h for r in rows for _, h in r) == 60 and all(any(h for _, h in q) for q in hits)
    save("flags", OCHRE, -118, -118, 236, 236, out)

def torus_graph():
    """The graph on the torus with 32 perfect matchings, Section 3 of the paper on surfaces. The strings are its printed rotation system."""
    rows, cols = "1243 013 01342 0231 0321".split(), "1423 01324 0432 02341 02".split()
    L = ((1.053, 0.368), (-0.031, 0.939))
    at = ((0.255, 0.234), (0.394, 0.02), (0.794, 0.525), (0.827, 0.107), (0.289, 0.596), (0.622, -0.175), (0.546, 0.32), (-0.02, 0.439), (0.07, -0.068), (-0.002, 0.195))
    shift = {e: (0, 0) for e in ((r, int(c)) for r in range(5) for c in rows[r])}
    shift.update({(2, 0): (0, 1), (2, 2): (1, 0), (2, 3): (1, 0), (2, 4): (1, 0), (3, 2): (1, -1), (3, 3): (1, 0), (4, 0): (0, 1), (4, 3): (0, 1)})
    move = lambda p, i, j: (p[0] + i * L[0][0] + j * L[1][0], p[1] + i * L[0][1] + j * L[1][1])
    def around(p, ends):
        o = "".join(str(v) for v, q in sorted(ends, key=lambda e: math.atan2(e[1][1] - p[1], e[1][0] - p[0]))); return {o[i:] + o[:i] for i in range(len(o))}
    turn = [around(at[r], [(c, move(at[5 + c], *s)) for (q, c), s in shift.items() if q == r]) for r in range(5)] + [around(at[5 + c], [(r, move(at[r], -s[0], -s[1])) for (r, q), s in shift.items() if q == c]) for c in range(5)]
    assert all(w in t for w, t in zip(rows + cols, turn)) or all(w[::-1] in t for w, t in zip(rows + cols, turn))
    all_m = [m for m in permutations(range(5)) if all(e in shift for e in enumerate(m))]
    assert len(shift) == 20 and len(all_m) == 32 and sorted(sum(m[r] == 4 for m in all_m) for r in (0, 2)) == [14, 18]
    k, cell = 150, [(-.5, -.5), (.5, -.5), (.5, .5), (-.5, .5)]; mid = [sum(p[i] for p in at) / 10 for i in (0, 1)]
    put = lambda p: ((p[0] - mid[0]) * k, (p[1] - mid[1]) * k); shown = lambda q: max(abs(q[0]), abs(q[1])) < 99
    corner = [move((0, 0), *c) for c in cell]; best = next(m for m in all_m if m[2] == 4); lines, dots = [], []
    for i, j in product(range(-2, 3), repeat=2):
        for (r, c), s in shift.items():
            a, b = put(move(at[r], i, j)), put(move(at[5 + c], i + s[0], j + s[1])); x, y = shown(a), shown(b)
            stub = lambda p, q: (p[0] + .42 * (q[0] - p[0]), p[1] + .42 * (q[1] - p[1]))  # an edge that leaves the picture ends early
            if x or y: lines.append((best[r] == c, line(*(a if x else stub(b, a)), *(b if y else stub(a, b)), "r" if best[r] == c else "k", 7 if best[r] == c else 2.6)))
        for v in range(10):
            x, y = put(move(at[v], i, j))
            if shown((x, y)): dots.append(dot(x, y, 8, "a") if v < 5 else f'<circle fill="#ffffff" cx="{f(x)}" cy="{f(y)}" r="7" stroke="{INK}" stroke-width="2.6"/>')
    out = [f'<path class="p" d="M{"L".join(f"{f(x * k)} {f(y * k - 4)}" for x, y in corner)}Z"/>'] + [t for _, t in sorted(lines, key=lambda x: x[0])] + dots
    save("torus-graph", SKY, -118, -118, 236, 236, out)

def two_calls():
    """Three optional leaves give eight graphs, Section 6 of the paper on boundary queries. The total without leaves is given, the calls for
    leaves 2 and 3 determine the other five. The five identities are checked in each of the three signature columns."""
    v = [(1, 2, Fraction(3, 2), Fraction(3, 2)), (2, 1, 2, 2), (2, 2, Fraction(7, 4), 2)]
    def row(mask):
        w = [math.prod(Fraction(v[i][c]) for i in range(3) if mask >> i & 1) for c in range(4)]
        return (Fraction(w[0] + w[1], 2), Fraction(w[2], 2), Fraction(w[3], 2))  # a and b share the empty signature
    for x, y, z, F in ((row(0)[j], row(2)[j], row(4)[j], [row(m)[j] for m in range(8)]) for j in range(3)):
        assert F == [x, 3 * x / 2, y, 2 * y - x, z, 3 * z / 2, 2 * y + 2 * z - 4 * x, 4 * y + 3 * z - 8 * x]
    at = {0: (0, 90), 1: (-74, 32), 2: (0, 32), 4: (74, 32), 3: (-74, -32), 5: (0, -32), 6: (74, -32), 7: (0, -90)}
    out = [line(*at[m], *at[m | 1 << i], "q", 2.5) for m in at for i in range(3) if not m >> i & 1]
    for m, (x, y) in at.items():
        tone, ink = ("a", "#ffffff") if m == 0 else ("b", "#ffffff") if m in (2, 4) else ("c", INK)
        out.append(dot(x, y, 24, tone))
        for i in range(3):
            q = 2 * math.pi * i / 3; u, w = x - 15 * math.sin(2 * math.pi / 3 - q), y - 15 * math.cos(2 * math.pi / 3 - q)
            if m >> i & 1: out.append(f'<path d="M{f(x)} {f(y)}L{f(u)} {f(w)}" stroke="{ink}" stroke-width="3" stroke-linecap="round"/><circle cx="{f(u)}" cy="{f(w)}" r="3.8" fill="{ink}"/>')
        out.append(f'<circle cx="{f(x)}" cy="{f(y)}" r="5.2" fill="{ink}"/>')
    save("two-calls", OCHRE, -118, -118, 236, 236, out)

def placed_pieces():
    """One move of a puzzle with 14 pieces. It realizes a prescribed injection of 6 of them, and the other 8 go anywhere."""
    R = random.Random(0); n, m = 14, 6; chosen = sorted(R.sample(range(n), m)); goal = dict(zip(chosen, R.sample(range(n), m)))
    rest = [j for j in range(n) if j not in goal.values()]; R.shuffle(rest); s = dict(goal); s.update(zip((i for i in range(n) if i not in goal), rest))
    assert sorted(s) == sorted(s.values()) == list(range(n)) and all(s[i] != i for i in s) and all(s[i] == goal[i] for i in chosen) and len(goal) == m
    X = lambda i: -97.5 + 15 * i; way = lambda i, c, w: f'<path class="{c}" d="M{f(X(i))} -78C{f(X(i))} 0 {f(X(s[i]))} 0 {f(X(s[i]))} 78" stroke-width="{f(w)}" stroke-linecap="round"/>'
    out = [way(i, "q", 2.4) for i in range(n) if i not in goal]
    out += [f'<path fill="none" stroke="#f3d58a" d="M{f(X(i))} -78C{f(X(i))} 0 {f(X(s[i]))} 0 {f(X(s[i]))} 78" stroke-width="5" stroke-linecap="round"/>' for i in chosen]
    out += [dot(X(i), -78, 6.4, "c" if i in goal else "a") for i in range(n)] + [dot(X(s[i]), 78, 6.4, "c" if i in goal else "a") for i in range(n)]
    save("placed-pieces", SEA, -118, -118, 236, 236, out)

def walk_segments():
    """Two independent planar walks with uniform steps on a disc, joined by a segment at every fourth time. The closest segment is marked."""
    R = random.Random(10); n, every = 64, 4; ways = []
    for _ in range(2):
        x = y = 0.; way = [(0., 0.)]
        for _ in range(n): r, q = math.sqrt(R.random()), 2 * math.pi * R.random(); x += r * math.cos(q); y += r * math.sin(q); way.append((x, y))
        ways.append(way)
    def dist(a, b):
        u, v = b[0] - a[0], b[1] - a[1]; t = max(0, min(1, -(a[0] * u + a[1] * v) / (u * u + v * v))); return math.hypot(a[0] + t * u, a[1] + t * v)
    times = list(range(every, n + 1, every)); near = min(times[3:], key=lambda t: dist(ways[0][t], ways[1][t])); assert dist(ways[0][near], ways[1][near]) < .35
    xs, ys = zip(*(q for w in ways for q in w)); k = 206 / max(max(xs) - min(xs), max(ys) - min(ys)); mx, my = (max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2
    at = lambda q: ((q[0] - mx) * k, (q[1] - my) * k)
    out = [line(*at(ways[0][t]), *at(ways[1][t]), "q", 1.8) for t in times if t != near]
    for w, c in zip(ways, ("k", "n")): out.append(f'<path class="k" d="M{" L".join(f"{f(at(q)[0])} {f(at(q)[1])}" for q in w)}" stroke="{INK if c == "k" else "#1b6a88"}" style="stroke:{INK if c == "k" else "#1b6a88"}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>')
    a, b = at(ways[0][near]), at(ways[1][near]); o = at((0, 0))
    out += [line(*a, *b, "r", 5), dot(*a, 6, "b"), dot(*b, 6, "b"), dot(*o, 8.5, "b"), f'<circle cx="{f(o[0])}" cy="{f(o[1])}" r="4" fill="#ffffff"/>']
    save("walk-segments", SKY, -118, -118, 236, 236, out)

def three_goods():
    """One machine makes three goods in turn, two cycles. The stocks rise with slope 2/3 while a good is made and fall with slope 1/3 otherwise."""
    F = Fraction; r = 3; lam = F(1, r)
    def stock(i, t):
        u = (t - F(i, r)) % 1; return u * (1 - lam) if u <= lam else lam * (1 - lam) - (u - lam) * lam
    grid = [F(j, 18) for j in range(37)]; total = {sum(stock(i, t) for i in range(r)) for t in grid}
    assert total == {F(1, 3)} and r * F(1, 3) == F(r - 1, 2) and all(stock(i, t) >= 0 for i in range(r) for t in grid)
    X = lambda t: float(-100 + 100 * t); tone = ("#eab0a0", "#ffffff", "#f3d58a"); out = []
    for i in range(r):
        base = -46 + 60 * i; Y = lambda v: float(base - 200 * v)
        knots = sorted({F(0), F(2)} | {F(i + 3 * c, r) for c in range(2)} | {F(i + 1 + 3 * c, r) for c in range(2)}); knots = [t for t in knots if 0 <= t <= 2]
        d = "L".join(f"{f(X(t))} {f(Y(stock(i, t)))}" for t in knots)
        out.append(f'<path d="M{f(X(0))} {f(float(base))}L{d}L{f(X(2))} {f(float(base))}Z" fill="{tone[i]}" fill-opacity=".28"/><path d="M{d}" fill="none" stroke="{tone[i]}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>')
    for j in range(6): out.append(f'<rect x="{f(X(F(j, 3)) + 1)}" y="88" width="{f(100 / 3 - 2)}" height="14" rx="3" fill="{tone[j % 3]}"/>')
    save("three-goods", OXBLOOD, -118, -118, 236, 236, out)

def deleted_bonds():
    """A grid with random open edges. A random matching, chosen without looking at them, is deleted, and no open path from left to right is left."""
    R = random.Random(11); n = 10; V = list(product(range(n), repeat=2))
    E = [((x, y), (x + a, y + b)) for x, y in V for a, b in ((1, 0), (0, 1)) if x + a < n and y + b < n]
    opened = {e for e in E if R.random() < .55}; free, cut = set(V), []
    for e in R.sample(E, len(E)):
        if R.random() < .16 and set(e) <= free: free -= set(e); cut.append(e)
    def left(edges):
        seen = {v for v in V if v[0] == 0}; todo = list(seen)
        while todo:
            v = todo.pop()
            for e in edges:
                if v in e:
                    w = e[e[0] == v]
                    if w not in seen: seen.add(w); todo.append(w)
        return seen
    before, after = left(opened), left(opened - set(cut)); gone = [e for e in cut if e in opened]
    assert len({v for e in cut for v in e}) == 2 * len(cut)
    assert any(v[0] == n - 1 for v in before) and not any(v[0] == n - 1 for v in after)
    at = lambda v: (22 * v[0] - 99, 22 * v[1] - 99)
    out = [line(*at(a), *at(b), "k", 1.4, ' style="stroke:#1f7473"') for a, b in E if (a, b) not in opened]
    out += [line(*at(a), *at(b), "k", 5, "" if a in after else ' style="stroke:#8fc9bd"') for a, b in sorted(opened - set(cut))]
    out += [line(*at(a), *at(b), "k", 5.5, ' style="stroke:#f0b429" stroke-dasharray="0.1 7.2333"') for a, b in sorted(gone)]
    save("deleted-bonds", SEA, -118, -118, 236, 236, out)

def cheapest_dance():
    """The dance of eight dancers with cost 34: nine rows from top to bottom. Every two dancers stand side by side in some row."""
    rows = "01234567 01234657 01243657 06241357 06241537 60241753 61240753 61427053 61472503".split()
    assert sum(abs(a.index(x) - b.index(x)) for a, b in zip(rows, rows[1:]) for x in a) == 34 and all(sorted(r) == sorted(rows[0]) for r in rows)
    assert len({frozenset(q) for r in rows for q in zip(r, r[1:])}) == 28
    at = lambda i, x: (28 * rows[i].index(x) - 98, 25 * i - 100); out = []
    first = min(i for i, r in enumerate(rows) if "03" in r or "30" in r)
    for x in "12456703":
        c, w = {"0": ("#8a2c36", 6), "3": ("#ffffff", 6)}.get(x, (INK, 2.6)); d = "M%s %s" % tuple(map(f, at(0, x)))
        for i in range(8):
            (a, b), (u, v) = at(i, x), at(i + 1, x); d += f"C{f(a)} {f(b + 11)} {f(u)} {f(v - 11)} {f(u)} {f(v)}"
        out.append(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{f(w)}" stroke-linecap="round"{"" if w > 3 else " stroke-opacity=" + chr(34) + ".55" + chr(34)}/>')
        out += [f'<circle cx="{f(at(i, x)[0])}" cy="{f(at(i, x)[1])}" r="{f(5.5 if w > 3 else 3.6)}" fill="{c}"/>' for i in range(9)]
    (a, b), (u, v) = at(first, "0"), at(first, "3"); l = min(a, u) - 11; out.append(f'<rect x="{f(l)}" y="{f(b - 11)}" width="{f(abs(a - u) + 22)}" height="22" rx="11" fill="none" stroke="{INK}" stroke-width="2.4"/>')
    save("cheapest-dance", OCHRE, -118, -118, 236, 236, out)

def cancelling_sums():
    """Values v_i + y_i - y_(i-1) with random halves v_i and random whole numbers y_i, and their sums. The pale sums take the same values in random order."""
    R = random.Random(9); n = 40; y = [R.randint(-7, 7) for _ in range(n + 1)]; x = [R.choice((-.5, .5)) + y[i + 1] - y[i] for i in range(n)]
    def sums(z):
        t = [0.]
        for a in z: t.append(t[-1] + a)
        return t
    z = x[:]; R.shuffle(z); p, q = sums(x), sums(z); assert all((2 * a) % 2 == 1 for a in x) and p[-1] == q[-1] and max(map(abs, q)) > 2.5 * max(map(abs, p))
    k = 92 / max(map(abs, q)); X = lambda i: -100 + 200 * i / n
    out = [f'<rect x="{f(X(i) + .7)}" y="{f(min(0., -a * k))}" width="{f(200 / n - 1.4)}" height="{f(abs(a) * k)}" fill="#1f7473"/>' for i, a in enumerate(x)] + [line(-100, 0, 100, 0, "k", 1.2, ' style="stroke:#8fc9bd"')]
    for t, c, w in ((q, "#8fc9bd", 3), (p, "#ffffff", 4.6)): out.append(f'<path d="M{"L".join(f"{f(X(i))} {f(-a * k)}" for i, a in enumerate(t))}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>')
    save("cancelling-sums", SEA, -118, -118, 236, 236, out)

def three_edges():
    """Two hypergraphs with three edges (triangles). The upper one has a colouring with one vertex of each colour in every edge. The lower one has none, although any three rows of its incidence matrix have one."""
    U, V = [(4, 5, 3), (4, 6, 2), (5, 6, 1)], [(4, 5, 1), (4, 6, 1), (5, 6, 1)]
    def colourings(E, rows):
        return [c for q in product("abc", repeat=len(rows)) for c in [dict(zip(rows, q))] if all(len({c[v] for v in e if v in c}) == len([v for v in e if v in c]) for e in E)]
    c = {4: "a", 1: "a", 5: "b", 2: "b", 6: "c", 3: "c"}; assert c in colourings(U, sorted(c)) and not colourings(V, [1, 4, 5, 6]) and all(colourings(V, list(r)) for r in combinations([1, 4, 5, 6], 3))
    h = 104; w = 2 * h / math.sqrt(3); out = []
    x, y = -46, -108; A = {3: (x, y), 1: (x + w / 2, y + h), 2: (x - w / 2, y + h), 4: (x - w / 4, y + h / 2), 5: (x + w / 4, y + h / 2), 6: (x, y + h)}
    x, y = 46, 4; B = {4: (x, y), 5: (x + w / 2, y + h), 6: (x - w / 2, y + h), 1: (x, y + 2 * h / 3)}
    for E, at in ((U, A), (V, B)):
        for e in E:
            m = [sum(at[v][i] for v in e) / 3 for i in (0, 1)]; q = [[m[i] + (at[v][i] - m[i]) * .93 for i in (0, 1)] for v in e]
            out.append(f'<path class="p" d="M{"L".join(f"{f(a)} {f(b)}" for a, b in q)}Z"/>')
        for v, (a, b) in at.items(): out.append(dot(a, b, 9, "g") + '<circle cx="%s" cy="%s" r="8" fill="none" stroke="%s" stroke-width="3" stroke-dasharray="4.2 4.18"/>' % (f(a), f(b), INK) if at is B and v == 1 else dot(a, b, 9, c[v]))
    save("three-edges", OCHRE, -118, -118, 236, 236, out)

def rooted_cycles():
    """Two permutations of 1, ..., 8 as cycles. Every cycle contains exactly one of the roots 1, 2, 3 (red). The upper one followed by the lower one is (1 2 3)(4 5 6 7 8)."""
    first, then = [(1, 4), (2, 6, 8), (3, 5, 7)], [(1, 5), (2, 4), (3, 8, 7, 6)]
    step = lambda C, x: next(c[(c.index(x) + 1) % len(c)] for c in C if x in c)
    assert all(sum(x < 4 for x in c) == 1 for c in first + then) and all(sorted(x for c in C for x in c) == list(range(1, 9)) for C in (first, then))
    assert [step(then, step(first, x)) for x in range(1, 9)] == [2, 3, 1, 5, 6, 7, 8, 4]
    out = []
    for C, y in ((first, -54), (then, 54)):
        for c, x in zip(C, (-74, 0, 74)):
            n = len(c); r = {2: 21, 3: 24, 4: 27}[n]; T = [2 * math.pi * i / n - math.pi / 2 for i in range(n)]
            out.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{INK}" stroke-width="2.6"/>')
            for t in T:
                m = t + math.pi / n; a, b = x + r * math.cos(m), y + r * math.sin(m); u, v = -math.sin(m), math.cos(m)
                out.append(f'<path d="M{f(a + 5 * u)} {f(b + 5 * v)}L{f(a - 4 * u + 4.4 * v)} {f(b - 4 * v - 4.4 * u)}L{f(a - 4 * u - 4.4 * v)} {f(b - 4 * v + 4.4 * u)}Z" fill="{INK}"/>')
            for t, e in zip(T, c):
                a, b = x + r * math.cos(t), y + r * math.sin(t); out += [dot(a, b, 10.5, "b" if e < 4 else "c"), num(a, b, 14, e, "t" if e < 4 else "u")]
    save("rooted-cycles", OCHRE, -118, -118, 236, 236, out)

def two_edits():
    """Two words of seven letters at edit distance two. The second letter of the upper word is removed and a letter is added at the end."""
    x, y = "abcabca", "acabcab"; assert x[:1] + x[2:] + "b" == y and sum(p != q for p, q in zip(x, y)) == 6
    def near(u, v):
        row = list(range(len(v) + 1))
        for i, a in enumerate(u, 1):
            old, row = row, [i]
            for j, b in enumerate(v, 1): row.append(old[j - 1] if a == b else 1 + min(old[j - 1], old[j], row[j - 1]))
        return row[-1]
    assert near(x, y) == 2 and sum(near(x, w) == 2 for w in product("abc", repeat=7)) == 144
    at = lambda i, k: (-93 + 31 * i, -52 if k == 0 else 52); link = [(0, 0)] + [(i, i - 1) for i in range(2, 7)]; assert all(x[i] == y[j] for i, j in link)
    out = [line(*at(i, 0), *at(j, 1), "k", 4) for i, j in link] + [dot(*at(i, k), 11, c) for k, w in ((0, x), (1, y)) for i, c in enumerate(w)]
    for i, k in ((1, 0), (6, 1)): out.append('<circle cx="%s" cy="%s" r="17" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="5.4 5.28"/>' % tuple(map(f, at(i, k))))
    save("two-edits", OXBLOOD, -118, -118, 236, 236, out)

def count_papers():
    """Check that the two public editions really list the same set of papers."""
    en,pl=((OUT.parent/p).read_text(encoding="utf-8") for p in ("math/index.html","pl/math/index.html"))
    def articles(page):
        return re.findall(r'<article id="([^"]*)" class="paper">',page)
    assert articles(en)==articles(pl)
    n=len(articles(en))
    assert f'<b>{n}</b>Research papers' in en and f'<b>{n}</b>Prace badawcze' in pl
    assert all('class="plate' in a.split('</article>')[0] for a in en.split('class="paper">')[1:])
    return str(n),str(n)

def one_item():
    """Three groups of four items with at most two clashes each. The marked item lies in 3 choices without a clash, the others of its group in 10."""
    I = list(product(range(3), range(4))); u = (0, 1)
    E = [(u, (1, 3)), (u, (2, 3))] + [((1, a), (2, b)) for a in range(3) for b in range(3) if a != b]
    assert max(Counter(v for e in E for v in e).values()) == 2
    free = [c for c in product(range(4), repeat=3) if not any(c[g] == a and c[h] == b for (g, a), (h, b) in E)]
    assert [sum(c[0] == a for c in free) for a in range(4)] == [10, 3, 10, 10] and len(free) == 33 >= 2 * 2 ** 3
    at = lambda v: ((v[1] - 1) * 40, -84) if v[0] == 0 else ((-1) ** v[0] * 72, {3: -22, 0: 14, 1: 50, 2: 86}[v[1]])
    body = ['<rect class="p" x="-62" y="-102" width="164" height="36" rx="18"/>'] + [f'<rect class="p" x="{x - 18}" y="-40" width="36" height="144" rx="18"/>' for x in (-72, 72)]
    body += [line(*at(a), *at(b), "r" if a == u else "q", 4.5 if a == u else 2.6) for a, b in E]
    save("one-item", SKY, -118, -118, 236, 236, body + [dot(*at(v), 11 if v == u else 8.5, "b" if v == u else "a") for v in I])

def merging():
    """Eight groups. Strong links join them into three, and the other links leave a path between the three."""
    X = [(-5, -3), (-4, 5), (5, 1), (29, 4), (39, 4), (34, 13), (64, -4), (72, 4)]
    strong, weak = [(0, 1), (1, 2), (3, 4), (4, 5), (3, 5), (6, 7)], [(2, 3), (1, 3), (2, 5), (4, 6), (4, 7), (5, 7)]
    part = list(range(8))
    for a, b in strong: part = [part[a] if q == part[b] else q for q in part]
    left = {tuple(sorted((part[a], part[b]))) for a, b in weak}; assert len(set(part)) == 3 and len(left) == 2 and all(a != b for a, b in left)
    at = lambda i: ((X[i][0] - 34) * 2.35, 20 - X[i][1] * 2.9 - 62); far = [(-62, 84), (0, 60), (62, 84)]
    body = [f'<circle class="p" cx="{f(sum(at(i)[0] for i in g) / len(g))}" cy="{f(sum(at(i)[1] for i in g) / len(g))}" r="33"/>' for g in ([i for i in range(8) if part[i] == q] for q in sorted(set(part)))]
    body += [line(*at(a), *at(b), "q", 2.2, ' stroke-dasharray="4 5"') for a, b in weak] + [line(*at(a), *at(b), "k", 5) for a, b in strong] + [dot(*at(i), 6.5, "a") for i in range(8)]
    body += [line(0, 4, 0, 36, "q", 3), line(-7, 28, 0, 36, "q", 3), line(7, 28, 0, 36, "q", 3)] + [line(*far[i], *far[i + 1], "q", 2.2, ' stroke-dasharray="4 5"') for i in (0, 1)] + [dot(*v, 9, "a") for v in far]
    save("merging", SKY, -118, -118, 236, 236, body)

if __name__ == "__main__":
    count, polish = count_papers()
    tiles("square-112", MIXED, S112, 112, colour(S112, ["a", "b", "c", "p"], 4), .5, 6, dark="#182026")
    for draw in (one_square, more_tilings, triangles, connected, consecutive, odd, gcds, words, rings, dense, union, free_rows, clear_sets, soft, left_out, classes, known, table, family, collapse, local_limit, forests, energy_transversals, soft_ring, percolation, cubes, common_words, entropy_extremes, sine_variance, random_sampling, short_memory, dense_matchings, lorentzian_colourings, partial_counts, pair_information, finite_range, three_marked_rows, covers, one_out, transition, finite_groups, cocycles, torsion, four_rows, words_deletions, descent_sets, odd_powers, tangrams, three_odd_tiles, sparse_evens, binary, projection_laws, row_orders, seven_deletions, cacti, greedy_colours, fresh_reads, greedy_hypertrees, collapsible, exchange, bases, rates, variance, cube_cycles, product_cycles, random_words, making_orders, bent_strips, one_item, merging, few_squares, detours, ruin, pair_clocks, variance_falls, equal_cycles, net_block, flags, torus_graph, two_calls, placed_pieces, walk_segments, three_goods, deleted_bonds, cheapest_dance, cancelling_sums, three_edges, rooted_cycles, two_edits): draw()
    one_square("one-square-wide", True); connected("connected-wide", -64, -22.5, 103, 72)
    if len(sys.argv) > 1:
        preview("preview-math.png", sys.argv[1], "Tilings, words and choices", (f"{count} papers in mathematics,<br>most of them checked in Lean", 104), opening)
        preview("preview-math-pl.png", sys.argv[1], "Parkietaże, słowa i&nbsp;wybory", (f"Matematyka · liczba prac: {polish}<br>Dowody i przykłady", 92), opening)
        square = lambda x, y, s: f'<img src="{(OUT / "square-112.svg").as_uri()}" style="left:{x}px;top:{y}px;width:{s}px;height:{s}px">'
        preview("preview.png", sys.argv[1], "Sinity", ("Software and mathematics,<br>made with AI systems", 176), square)
        preview("preview-pl.png", sys.argv[1], "Sinity", ("Oprogramowanie i&nbsp;matematyka<br>tworzone z&nbsp;pomocą systemów AI", 176), square)
