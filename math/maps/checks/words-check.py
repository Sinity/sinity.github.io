#!/usr/bin/env python3
"""Exact checks for the research map "Words without repetitions".

A(u, k) is the least number of good continuations of the word u by k letters
when an adversary offers q letters at each step and sees the word so far.
Letters matter only up to renaming; a new letter may be offered several times.
F(u, k) is the number of continuations inside one fixed alphabet.
"""
from functools import lru_cache
from itertools import combinations, product


def canon(s):
    m = {}
    return tuple(m.setdefault(c, len(m)) for c in s)


def bad(s, kind):
    n = len(s)
    if kind == "square":
        return any(s[n - p:] == s[n - 2 * p:n - p] for p in range(1, n // 2 + 1))
    if kind == "cube":
        return any(s[n - 2 * p:] == s[n - 3 * p:n - p] for p in range(1, n // 3 + 1))
    return any(s[n - p - 1:] == s[n - 2 * p - 1:n - p] for p in range(1, (n - 1) // 2 + 1))


@lru_cache(None)
def A(u, k, q=3, kind="square"):
    if k == 0:
        return 1
    m = len(set(u))
    v = [0 if bad(u + (z,), kind) else A(canon(u + (z,)), k - 1, q, kind) for z in range(m)]
    v += [0 if bad(u + (m,), kind) else A(u + (m,), k - 1, q, kind)] * q
    return sum(sorted(v)[:q])


def F(u, k, letters, kind="square"):
    if k == 0:
        return 1
    return sum(F(u + (z,), k - 1, letters, kind) for z in letters if not bad(u + (z,), kind))


def show(name, got, want):
    assert got == want, (name, got, want)
    print(f"{name}: {got}")


w = lambda s: canon(map(int, s))
T = [3, 6, 12, 18, 30, 42, 60, 78, 108, 144, 204]
show("square-free words, one alphabet", [F((), n, range(3)) for n in range(1, 12)], T)
show("  adaptive minimum", [A((), n) for n in range(1, 12)], T)
show("after 01203, seven letters: adaptive, reset", (A(w("01203"), 7), F((0, 1, 2), 7, range(3))), (14, 15))
show("0121012 and 0123012, two letters", (A(w("0121012"), 2), A(w("0123012"), 2)), (2, 1))
show("012010 and 012030, six letters", (A(w("012010"), 6), A(w("012030"), 6)), (7, 6))
u = tuple(map(int, "0102013010201"))
show("after 0102013010201, two letters: adaptive, best constant list",
     (A(canon(u), 2), min(F(u, 2, c) for c in combinations(range(7), 3))), (0, 1))
show("lists of four, 01230 and 01210, four letters", (A(w("01230"), 4, 4), A(w("01210"), 4, 4)), (53, 54))
show("cubes, two letters, 0120120 and 0110110, three letters",
     (A(w("0120120"), 3, 2, "cube"), A(w("0110110"), 3, 2, "cube")), (3, 4))
for kind in ("cube", "overlap"):
    for n in range(1, 11):
        assert A((), n, 2, kind) == F((), n, range(2), kind)
    print(f"{kind}, two letters offered: constant lists are worst up to length 10")


def follow(lists):
    def go(s, i):
        return 1 if i == len(lists) else sum(go(s + (z,), i + 1) for z in lists[i] if not bad(s + (z,), "square"))
    return go((), 0)


show("012 four times then 345 four times", follow([(0, 1, 2)] * 4 + [(3, 4, 5)] * 4), 324)
show("012 three times then 345 five times", follow([(0, 1, 2)] * 3 + [(3, 4, 5)] * 5), 360)


def circle(q, n):
    def good(s):
        d = s + s
        return not any(d[i:i + p] == d[i + p:i + 2 * p] for p in range(1, n // 2 + 1) for i in range(n))

    @lru_cache(None)
    def least(s):
        if len(s) == n:
            return int(good(s))
        if s and bad(s, "square"):
            return 0
        m = len(set(s))
        v = [least(canon(s + (z,))) for z in range(m)] + [least(s + (m,))] * q
        return sum(sorted(v)[:q])
    return least(()), sum(good(s) for s in product(range(q), repeat=n))


show("circle, n = 6, three letters: adaptive, constant", circle(3, 6), (0, 18))
show("circle, n = 6, four letters: adaptive, constant", circle(4, 6), (360, 408))
print("all checks passed")
