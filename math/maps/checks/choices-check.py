#!/usr/bin/env python3
"""Exact checks for the research map "Counting choices without clashes".

Counts independent transversals by brute force (integers only) for the small
examples of the map. Needs Python 3 only and runs in well under a minute.
A graph is a list of row sizes and a list of conflicts ((row, label), (row, label)).
"""
import random
from collections import defaultdict
from fractions import Fraction as Q
from itertools import product


def count(sizes, edges):
    adj = defaultdict(set)
    for a, b in edges:
        adj[a].add(b)
        adj[b].add(a)

    def go(i, chosen):
        if i == len(sizes):
            return 1
        return sum(go(i + 1, chosen + [(i, x)]) for x in range(sizes[i])
                   if not any(c in adj[(i, x)] for c in chosen))
    return go(0, [])


def degree(edges):
    deg = defaultdict(int)
    for a, b in edges:
        deg[a] += 1
        deg[b] += 1
    return max(deg.values())


def show(name, got, want):
    assert got == want, (name, got, want)
    print(f"{name}: {got}")


def ring(n, d):
    return [((i, a), ((i + 1) % n, d + b)) for i in range(n) for a in range(d) for b in range(d)]


for n, d in ((3, 2), (4, 2), (4, 3), (5, 2)):
    e = ring(n, d)
    show(f"ring n={n} d={d}", count([2 * d] * n, e), 2 * d**n)
    show("  without one conflict", count([2 * d] * n, e[1:]), 2 * d**n + (n - 1) * d**(n - 2))
    # (d + sqrt d)^n + (d - sqrt d)^n is an integer sequence with s0 = 2, s1 = 2d
    s = [2, 2 * d]
    while len(s) <= n:
        s.append(2 * d * s[-1] - (d * d - d) * s[-2])
    rest = [x for x in e if x[0][1] != x[1][1] - d]
    show("  without a perfect matching in each link", count([2 * d] * n, rest), s[n])

# No. 1: a label in only three transversals (hjamet)
e = [((0, 0), (1, 3)), ((0, 0), (2, 3))] + [((1, b), (2, c)) for b in range(3) for c in range(3) if b != c]
show("no. 1, all transversals", count([4] * 3, e), 33)
show("no. 1, through the first label", count([3, 3], [((0, b), (1, c)) for b in range(3) for c in range(3) if b != c]), 3)

# No. 3: seven rows of six labels, d = 3. X_i = 0,1,2; Y_i, Y_i' = 3,4,5
e = [((i, x), (6, i)) for i in range(6) for x in range(3)]
e += [((i, x), ((i + 1) % 6, y)) for i in range(6) for x in range(3) for y in (3, 4)]
show("no. 3, degree", degree(e), 3)
show("no. 3", count([6] * 7, e), 33696)

# No. 4: six rows of four labels, d = 2; no row can be deleted
e = []
for i in range(6):
    j, k = (i + 3) % 6, (i + 2) % 6
    e += [((i, 3), (j, 1)), ((i, 3), (j, 2)), ((i, 1), (j, 2)), ((i, 0), (k, 0))]
show("no. 4, degree", degree(e), 2)
show("no. 4", count([4] * 6, e), 378)


def pairings(s):
    if not s:
        yield []
        return
    for k in range(1, len(s)):
        for rest in pairings(s[1:k] + s[k + 1:]):
            yield [(s[0], s[k])] + rest


for r in range(6):
    stubs = [b if a[0] == r else a for a, b in e if r in (a[0], b[0])]
    kept = [x for x in e if r not in (x[0][0], x[1][0])]
    ways = list(pairings(stubs))
    move = lambda v: (v[0] - (v[0] > r), v[1])
    least = min(count([4] * 5, [(move(a), move(b)) for a, b in kept + w if a[0] != b[0]]) for w in ways)
    show(f"  row {r} deleted, {len(ways)} pairings, least count", least, 192)

# No. 5: five rows, d = 2; X_1 = 0, X_2 = 1, Y = 2, 3
e = [((i, k - 1), ((i + k) % 5, y)) for i in range(5) for k in (1, 2) for y in (2, 3)]
show("no. 5", count([4] * 5, e), 124)
show("  signed matching sum", 1 - Q(10, 8) + Q(15, 64), Q(-1, 64))

# No. 8 and 9: three rows with the same four colours, and a two-fold cover
e = [((i, x), (j, x)) for i, j in ((0, 1), (1, 2), (0, 2)) for x in range(4)]
show("no. 8", count([4] * 3, e), 24)
show("no. 9", count([4] * 6, [((i, x), ((i + 1) % 6, x)) for i in range(6) for x in range(4)]), 732)

# Approach 3: the family with t(d+t)d^2 transversals
for d, t in ((3, 1), (4, 2), (4, 0), (2, 2)):
    h = (d + t) // 2
    A, E = range(d), range(d, d + h)
    e = [((0, x), (1, y)) for x in A for y in A] + [((2, x), (3, y)) for x in A for y in A]
    for i, j in ((0, 3), (1, 2)):
        e += [((i, x), (j, y)) for x in E for y in E]
    for i, j in ((0, 2), (1, 3)):
        e += [((i, x), (j, y)) for x in E for y in E if (x - y) % h >= t]
    show(f"approach 3, d={d} t={t}", count([d + h] * 4, e), t * (d + t) * d * d)

# Crossed ring
for n, d, p in ((4, 2, 1), (4, 3, 1), (5, 2, 1), (4, 4, 2)):
    lo, hi = range(d), range(d, 2 * d)
    e = [((0, x), (1, y)) for x in lo for y in lo]
    e += [((i, x), (i + 1, y)) for i in range(2, n - 1) for x in hi for y in lo]
    for row, k in ((0, p), (1, d - p)):
        e += [((row, x), (2, y)) for x in hi[:k] for y in lo]
        e += [((row, x), (n - 1, y)) for x in hi[k:] for y in hi]
    show(f"crossed ring n={n} d={d} p={p}, degree", degree(e), d)
    show("  transversals", Q(count([2 * d] * n, e)), 2 * d**n * (1 + Q(p * (d - p), d * d)))
# No. 10: four rows Y, Y', x, f with a free label of weight zeta; are flat weights good anywhere?
# Weights y, y, s, 1 (units w/d). All rows are alike, so row 0 decides.
E10 = {frozenset(p) for i, j in ((0, 1), (2, 3)) for p in product(((i, 0), (i, 1)), ((j, 0), (j, 1)))}
E10 |= {frozenset(((i, 2), (j, 2))) for i in (0, 1) for j in (2, 3)}
C10 = [c for c in product(range(5), repeat=4)
       if not any(frozenset(((i, c[i]), (j, c[j]))) in E10 for i in range(4) for j in range(i))]
T10 = defaultdict(int)  # (label of row 0, number of Y, number of x, number of free labels) -> choices
for c in C10:
    T10[c[0], sum(v < 2 for v in c), c.count(2), c.count(4)] += 1


def row0(y, s, zeta):
    w = [Q(0)] * 5
    for (a, i, j, k), m in T10.items():
        w[a] += m * y**i * s**j * zeta**k
    return w


def solve(f, lo, hi):  # f(lo) < 0 < f(hi)
    for _ in range(60):
        mid = Q(round((lo + hi) / 2 * 2**40), 2**40)
        lo, hi = (mid, hi) if f(mid) < 0 else (lo, mid)
    return lo


def flat(zeta):
    def y_of(s):  # Y as likely as f
        return solve(lambda y: (lambda w: w[0] - w[3])(row0(y, s, zeta)), Q(1, 1000), Q(10**6))
    s = solve(lambda s: (lambda w: w[2] - w[3])(row0(y_of(s), s, zeta)), Q(100), Q(300))
    return y_of(s), s


show("no. 10, transversals", sum(4 not in c for c in C10), 95)
zeta = Q(1, 250)
y, s = flat(zeta)
w = row0(y, s, zeta)
share = w[4] / sum(w)
assert max(abs(v / w[3] - 1) for v in w[:4]) < Q(1, 10**6) and abs(share * 1001 - 1) < Q(1, 10**6)
# good means share <= z / sqrt(z^2 + 4z) with z = zeta / g, g = 2 (y y s)^(1/4)
z = float(zeta) / (2 * float(y * y * s) ** 0.25)
print(f"no. 10, free label {float(share):.7f}, a good row would allow {z / (z * z + 4 * z) ** 0.5:.7f}")
assert float(share) > 1.02 * z / (z * z + 4 * z) ** 0.5
lam = (2 + z + (z * z + 4 * z) ** 0.5) / 2
bound = (2 * float(y * y * s) ** 0.25 * lam) ** 4
print(f"no. 10, weighted count divided by the bound: {float(sum(w)) / bound:.4f}")
assert float(sum(w)) > bound

# No. 11: fourteen rows, value 0 in the given order
pairs = [(0, 1), (2, 3), (0, 2), (1, 3), (0, 3), (1, 2)]  # matching m has the pairs 2m, 2m + 1
rows = [[Q(2)]] * 3 + [[Q(1, 2), Q(3, 2)]] * 6 + [[Q(1), Q(1)]] * 4 + [[Q(2)]]
c11 = {}
for m in range(3):
    for p in (2 * m, 2 * m + 1):
        c11[(m, 0), (3 + p, 0)], c11[(m, 0), (3 + p, 1)] = Q(1, 2), Q(1, 6)
for p, ends in enumerate(pairs):
    for v in ends:
        c11[(3 + p, 1), (9 + v, 0)], c11[(3 + p, 1), (9 + v, 1)] = Q(2, 9), Q(1, 9)
for v in range(4):
    c11[(9 + v, 1), (13, 0)] = Q(1, 4)
load = defaultdict(Q)
for (a, b), c in c11.items():
    load[a] += c * rows[b[0]][b[1]]
    load[b] += c * rows[a[0]][a[1]]
assert len(load) == 24 and all(v == 1 for v in load.values())
blocked = [Q(0)] * 14
for i, r in enumerate(rows):
    if blocked[i] == sum(r):
        break
    keep = [a for a in range(len(r)) if not (len(r) == 2 and a == 0)]
    assert sum(r) - sum(r[a] for a in keep) <= blocked[i]
    for (a, b), c in c11.items():
        if a == (i, keep[0]):
            blocked[b[0]] += c * rows[b[0]][b[1]]
show("no. 11, row where nothing is left", i, 13)
total = Q(0)
for ch in product(*[range(len(r)) for r in rows]):
    v = Q(1)
    for i, a in enumerate(ch):
        v *= rows[i][a]
    for (a, b), c in c11.items():
        if ch[a[0]] == a[1] and ch[b[0]] == b[1]:
            v *= 1 - c
    total += v
print(f"no. 11, Z = {float(total):.4f}")
assert 276 < total < 277

# Approach 24: products of N_x over a row, for random graphs with three rows
rng = random.Random(1)
for _ in range(400):
    d = rng.choice((2, 3))
    cand = [((i, x), (j, y)) for i, j in ((0, 1), (0, 2), (1, 2)) for x in range(2 * d) for y in range(2 * d)]
    rng.shuffle(cand)
    deg, e = defaultdict(int), set()
    for a, b in cand:
        if deg[a] < d and deg[b] < d:
            deg[a] += 1
            deg[b] += 1
            e.add((a, b))
    prod = 1
    for x in range(2 * d):
        prod *= sum(1 for y in range(2 * d) for v in range(2 * d) if ((0, x), (1, y)) not in e
                    and ((0, x), (2, v)) not in e and ((1, y), (2, v)) not in e)
    assert prod >= d ** (4 * d)
print("approach 24, 400 random graphs with three rows: passed")

print("all checks passed")
