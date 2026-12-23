#!/usr/bin/env python3
"""Exact checks for the research map "Counting choices without clashes".

Counts independent transversals by brute force (integers only) for the small
examples of the map. Needs Python 3 only and runs in well under a minute.
A graph is a list of row sizes and a list of conflicts ((row, label), (row, label)).
"""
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
print("all checks passed")
