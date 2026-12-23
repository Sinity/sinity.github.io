#!/usr/bin/env python3
"""Check a certificate written by `cluster_game -c FILE int g K e a_1 ... a_k`.

The certificate is a complete strategy of the adversary in the integer game on a
cluster (k rows, e conflicts between every two rows, degree d = g*K): for every state that can
occur and every row that the player may choose as pivot, one load for each label of the pivot.
This program shares no code with cluster_game.cpp and uses Python integers only.  It checks

  * every load: T_j <= u_j, sum_j T_j <= d, and sum over the labels T_xj <= min(e, c_pj),
    c_pj = min(u_p,u_j) * min(d, max(u_p,u_j));
  * that the stated bound of a pivot is the sum, over its labels, of the bounds of the residual
    states (0 if a row is empty; u for one row; uv - min(e,c) for two rows; else from the file);
  * that every state has a plan for each mass that occurs in it (rows of equal mass are
    interchangeable, because all links are equal), and that its bound is the largest pivot bound.

Then  L(state) <= bound(state)  follows by induction on the number of rows, since L is the
maximum over pivots of the minimum over loads.  Usage: cluster_certificate_check.py FILE
"""
import sys


def main(path):
    g = K = e = rows = None
    plans = {}    # state (sorted tuple, grid units) -> {pivot mass: bound}
    bound = {}    # state -> stated bound
    cur = None    # (pivot mass, rem tuple, stated bound, list of loads)
    nlabels = 0

    def cap(u, v, d):
        return min(u, v) * min(d, max(u, v))

    def close(cur, pending):
        ap, rem, stated, loads = cur
        pending.append((ap, rem, stated, loads))

    pending = []
    with open(path) as f:
        for line in f:
            t = line.split()
            if not t:
                continue
            if t[0] == 'H':
                g, K, e, rows = int(t[2]), int(t[4]), int(t[6]), int(t[8])
            elif t[0] == 'P':
                if cur:
                    close(cur, pending)
                cur = (int(t[1]), tuple(int(x) for x in t[3:]), int(t[2]), [])
            elif t[0] == 'S':
                if cur:
                    close(cur, pending)
                    cur = None
                bound[tuple(sorted(int(x) for x in t[2:]))] = int(t[1])
            else:
                cur[3].append(tuple(int(x) for x in t))
    if cur:
        close(cur, pending)
    d = g * K

    def value(res):
        """bound for a residual state given in labels (integers)"""
        if min(res) == 0:
            return 0
        if len(res) == 1:
            return res[0]
        if len(res) == 2:
            return res[0] * res[1] - min(e, cap(res[0], res[1], d))
        key = tuple(sorted(x // K for x in res))
        assert all(x % K == 0 for x in res)
        return bound[key]          # KeyError = a state without a plan

    # residuals have fewer rows, and a stated bound is only trusted after its own check below;
    # the order does not matter for soundness because every state in `bound` is checked.
    for ap, rem, stated, loads in pending:
        up = K * ap
        u = [K * a for a in rem]
        assert len(loads) == up, 'one load per label of the pivot'
        used = [0] * len(u)
        total = 0
        for t in loads:
            T = [K * x for x in t]
            assert len(T) == len(u) and all(0 <= T[j] <= u[j] for j in range(len(u)))
            assert sum(T) <= d
            for j in range(len(u)):
                used[j] += T[j]
            total += value([u[j] - T[j] for j in range(len(u))])
            nlabels += 1
        for j in range(len(u)):
            assert used[j] <= min(e, cap(up, u[j], d)), 'budget'
        assert total == stated, (ap, rem, total, stated)
        key = tuple(sorted((ap,) + rem))
        plans.setdefault(key, {})[ap] = total
    for s, b in bound.items():
        assert set(plans.get(s, {})) == set(s), ('a pivot has no plan', s)
        assert max(plans[s].values()) == b, s
    top = max(bound, key=len)
    assert len(top) == rows
    k = len(top)
    L = bound[top]
    print(f'certificate ok: {len(bound)} states, {len(pending)} pivots, {nlabels} loads checked')
    print(f'd = {d}, rows = {k}, masses {sorted(set(K * a for a in top))}, e = {e}: '
          f'L <= {L}, 2 d^k = {2 * d ** k}, ratio L/d^k <= {L / d ** k:.6f}',
          'BELOW 2 d^k' if L < 2 * d ** k else '')


if __name__ == '__main__':
    main(sys.argv[1])
