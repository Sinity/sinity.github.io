// Game on numbers (approach 8 of the research map) on a cluster: k rows, every pair linked by the same number of conflicts.
// The player names a row (pivot); the opponent chooses for each of its labels how many labels it blocks in every other row.
//
// Because all links are equal, a state is the multiset of live masses.
// Masses and loads are multiples of 1/g (unit d); "grid units" below are these multiples.
//
// Mode frac:  cluster_game frac g Enum Eden a_1 ... a_k
//   link = (Enum/Eden)/g^2 in units d^2; masses a_i/g.  The adversary may use only loads that
//   are multiples of 1/g, but may mix them in any proportions (a linear programme per pivot).
//   The result U satisfies  V <= U  (V = continuous game: the adversary is restricted here)
//   and  U <= L_g / g^k  (in the integer game with d = g the adversary cannot mix freely).
//   Floating point (long double); the mixtures are primal solutions of the LP.
//
// Mode int:   cluster_game int g K e a_1 ... a_k
//   Integer game with d = g*K, masses K*a_i labels, e conflicts per pair.  The adversary uses
//   loads that are multiples of K only (all loads if K = 1) and an explicit integer assignment
//   of loads to the labels of the pivot, found by rounding the LP.  Every assignment is checked
//   against the degree d and the budgets, so the result is a rigorous UPPER bound for L.
//   All values are integers below 2^63, held exactly in long double.
//
// Option -v prints, for the top state, each pivot and the adversary's mixture.
// Option -c FILE (mode int): writes the adversary's whole strategy, one load per label for every pivot of
//   every state that can occur; cluster_certificate_check.py checks it with Python integers.
// Environment: THREADS=n (mode frac: the states three moves below the top are solved in parallel),
//   ROUND_BITS=b (mode int: at most 2^b roundings per pivot; default 6).
// Values in mode int are exact while (2d)^k < 2^63 (long double); beyond that they are rounded (relative 1e-19 per sum).
// Build: g++ -O2 -std=c++17 -pthread -o cluster_game cluster_game.cpp
#include <bits/stdc++.h>
#include <thread>
#include <mutex>
#include <atomic>
using namespace std;
typedef long double ld;

static int g, K;
static bool INTMODE;
static ld Egrid;          // frac: link in grid units (e g^2)
static long long eint;    // int: conflicts per pair
// memo in shards, so that several threads can share it (environment THREADS, frac mode only)
static const int NSH = 1024;
static unordered_map<string, ld> memo_sh[NSH];
static mutex memo_mx[NSH];
static inline int shard(const string& k) { return hash<string>()(k) % NSH; }
static bool memo_get(const string& k, ld& v) { int h = shard(k); lock_guard<mutex> l(memo_mx[h]); auto it = memo_sh[h].find(k); if (it == memo_sh[h].end()) return false; v = it->second; return true; }
static void memo_put(const string& k, ld v) { int h = shard(k); lock_guard<mutex> l(memo_mx[h]); memo_sh[h][k] = v; }
static size_t memo_size() { size_t n = 0; for (int h = 0; h < NSH; h++) n += memo_sh[h].size(); return n; }
static atomic<long long> nLP(0);
static thread_local vector<string>* COLLECT = nullptr;   // if set, residual states are listed instead of solved
static int ROUND_BITS = 6;     // environment ROUND_BITS: fewer roundings per pivot = faster, weaker bound
static FILE* CERT = nullptr;   // int mode, option -c FILE: the adversary's whole strategy, for cluster_certificate_check.py

static ld cap_grid(int a, int b) { return (ld)min(a, b) * (ld)min(g, max(a, b)); }

struct LPResult { ld val; vector<int> cols; vector<ld> w; vector<ld> lambda; };

// min sum pi_c W_c,  sum pi_c = 1,  sum pi_c r_c[i] <= beta[i],  pi >= 0.  Column 0 has r = 0.
static LPResult lp(const vector<ld>& W, const vector<ld>& r, int R, const vector<ld>& beta) {
    int N = W.size(), M = R + 1;
    ld scale = 0; for (ld w : W) scale = max(scale, fabsl(w));
    if (scale == 0) scale = 1;
    vector<int> basis(M); basis[0] = 0; for (int i = 0; i < R; i++) basis[i + 1] = N + i;
    vector<ld> Binv(M * M, 0); for (int i = 0; i < M; i++) Binv[i * M + i] = 1;
    vector<ld> xB(M); xB[0] = 1; for (int i = 0; i < R; i++) xB[i + 1] = beta[i];
    auto cost = [&](int v) { return v < N ? W[v] / scale : (ld)0; };
    const ld tol = 1e-13L;
    int degenerate = 0;
    for (int iter = 0; iter < 100000; iter++) {
        vector<ld> y(M, 0);
        for (int i = 0; i < M; i++) { ld cb = cost(basis[i]); if (cb != 0) for (int j = 0; j < M; j++) y[j] += cb * Binv[i * M + j]; }
        bool bland = degenerate > 30;
        int enter = -1; ld best = -tol;
        for (int c = 0; c < N; c++) {
            ld rc = W[c] / scale - y[0];
            const ld* rr = &r[(size_t)c * R];
            for (int i = 0; i < R; i++) rc -= y[i + 1] * rr[i];
            if (rc < best) { best = rc; enter = c; if (bland) break; }
        }
        if (enter < 0 || !bland) for (int i = 0; i < R; i++) { ld rc = -y[i + 1]; if (rc < best) { best = rc; enter = N + i; if (bland) break; } }
        if (enter < 0) break;
        vector<ld> A(M, 0), dcol(M, 0);
        if (enter < N) { A[0] = 1; for (int i = 0; i < R; i++) A[i + 1] = r[(size_t)enter * R + i]; } else A[enter - N + 1] = 1;
        for (int i = 0; i < M; i++) { ld s = 0; for (int j = 0; j < M; j++) s += Binv[i * M + j] * A[j]; dcol[i] = s; }
        int leave = -1; ld theta = 0;
        for (int i = 0; i < M; i++) if (dcol[i] > 1e-12L) {
            ld t = max((ld)0, xB[i]) / dcol[i];
            if (leave < 0 || t < theta - 1e-15L || (t <= theta + 1e-15L && basis[i] < basis[leave])) { leave = i; theta = t; }
        }
        if (leave < 0) { fprintf(stderr, "LP unbounded?\n"); exit(1); }
        if (theta < 1e-14L) degenerate++; else degenerate = 0;
        ld piv = dcol[leave];
        for (int j = 0; j < M; j++) Binv[leave * M + j] /= piv;
        xB[leave] = theta;
        for (int i = 0; i < M; i++) if (i != leave && dcol[i] != 0) {
            ld f = dcol[i];
            for (int j = 0; j < M; j++) Binv[i * M + j] -= f * Binv[leave * M + j];
            xB[i] -= f * theta;
        }
        basis[leave] = enter;
    }
    LPResult res; res.val = 0;
    {   // prices of the budgets (only used to order columns when rounding)
        vector<ld> y(M, 0);
        for (int i = 0; i < M; i++) { ld cb = cost(basis[i]); if (cb != 0) for (int j = 0; j < M; j++) y[j] += cb * Binv[i * M + j]; }
        res.lambda.resize(R); for (int i = 0; i < R; i++) res.lambda[i] = max((ld)0, -y[i + 1]) * scale;
    }
    for (int i = 0; i < M; i++) if (basis[i] < N && xB[i] > 0) { res.cols.push_back(basis[i]); res.w.push_back(xB[i]); res.val += xB[i] * W[basis[i]]; }
    nLP++;
    return res;
}

static ld value(const vector<uint8_t>& s, bool verbose);

struct Enum {
    const vector<uint8_t>& rem;            // other rows, sorted descending
    vector<int> gstart, gsize;             // groups of equal mass
    vector<ld>& W; vector<ld>& r; vector<uint8_t>& loads;
    vector<uint8_t> cur; int R, n;
    Enum(const vector<uint8_t>& rem_, vector<ld>& W_, vector<ld>& r_, vector<uint8_t>& l_) : rem(rem_), W(W_), r(r_), loads(l_) {
        n = rem.size(); cur.assign(n, 0);
        for (int i = 0; i < n; i++) if (i == 0 || rem[i] != rem[i - 1]) { gstart.push_back(i); gsize.push_back(1); } else gsize.back()++;
        R = gstart.size();
    }
    void emit(bool kill) {
        ld w = 0;
        if (!kill) {
            vector<uint8_t> res(n); for (int i = 0; i < n; i++) res[i] = rem[i] - cur[i]; sort(res.rbegin(), res.rend());
            if (COLLECT) { if (n >= 3) COLLECT->push_back(string(res.begin(), res.end())); return; }
            w = value(res, false);
        } else if (COLLECT) return;
        W.push_back(w);
        for (int gi = 0; gi < R; gi++) { int sum = 0; for (int j = 0; j < gsize[gi]; j++) sum += cur[gstart[gi] + j]; r.push_back((ld)sum / gsize[gi]); }
        loads.insert(loads.end(), cur.begin(), cur.end());
    }
    // loads strictly below the mass (no kill); nonincreasing inside a group
    void rec(int pos, int left) {
        if (pos == n) { emit(false); return; }
        bool first = (pos == 0 || rem[pos] != rem[pos - 1]);
        int hi = min(left, (int)rem[pos] - 1);
        if (!first) hi = min(hi, (int)cur[pos - 1]);
        for (int l = 0; l <= hi; l++) { cur[pos] = l; rec(pos + 1, left - l); }
        cur[pos] = 0;
    }
    void run() {
        rec(0, g);   // first column is the zero load
        // kills: one row of a group loaded with its whole mass, nothing else (cheapest way to get 0)
        for (int gi = 0; gi < R; gi++) if (rem[gstart[gi]] <= g) { cur[gstart[gi]] = rem[gstart[gi]]; emit(true); cur[gstart[gi]] = 0; }
    }
};

static ld solve_pivot(const vector<uint8_t>& s, int pi, bool verbose) {
    int ap = s[pi];
    vector<uint8_t> rem; for (int i = 0; i < (int)s.size(); i++) if (i != pi) rem.push_back(s[i]);
    vector<ld> W, r; vector<uint8_t> loads;
    Enum en(rem, W, r, loads); en.run();
    int R = en.R, n = rem.size(), N = W.size();
    long long nlab = INTMODE ? (long long)K * ap : 0;
    vector<long long> brow(n, 0);        // int mode: budget per row, in units of (load multiple of K) x labels
    vector<ld> beta(R);
    for (int gi = 0; gi < R; gi++) {
        int a = rem[en.gstart[gi]];
        if (INTMODE) {
            long long c = (long long)K * K * (long long)cap_grid(ap, a);
            long long b = min(eint, c) / K;
            for (int j = 0; j < en.gsize[gi]; j++) brow[en.gstart[gi] + j] = b;
            beta[gi] = (ld)b / nlab;
        } else beta[gi] = min(Egrid, cap_grid(ap, a)) / ap;
    }
    LPResult res = lp(W, r, R, beta);
    if (!INTMODE) {
        if (verbose) {
            printf("  pivot mass %d: value %.10Lf  mixture:", ap, ap * res.val);
            for (size_t i = 0; i < res.cols.size(); i++) { printf("  %.6Lf x [", res.w[i]); for (int j = 0; j < n; j++) printf("%d%s", loads[(size_t)res.cols[i] * n + j], j + 1 < n ? " " : ""); printf("]->%.6Lf", W[res.cols[i]]); }
            printf("\n");
        }
        return ap * res.val;
    }
    // Integer assignment.  Several roundings of the LP mixture are tried (each basis column rounded
    // down or up, the rest filled greedily in two different orders); every one is a legal play of the
    // adversary, checked label by label, so the least total is a valid upper bound.
    vector<long long> use(n, 0);
    ld total = 0; long long placed = 0;
    vector<pair<int, long long>> tally;
    vector<uint8_t> plan, bestPlan;     // loads label by label, in the order of the rows of rem
    auto tryplace = [&](int c) -> bool {
        const uint8_t* lc = &loads[(size_t)c * n];
        int row[64]; int sum = 0;
        for (int gi = 0; gi < R; gi++) {
            int st = en.gstart[gi], sz = en.gsize[gi];
            for (int j = 0; j < sz; j++) row[st + j] = st + j;
            // loads inside a group are nonincreasing: the largest go to the least used rows
            stable_sort(row + st, row + st + sz, [&](int x, int y) { return use[x] < use[y]; });
        }
        for (int j = 0; j < n; j++) { sum += lc[j]; if (lc[j] > rem[row[j]] || use[row[j]] + lc[j] > brow[row[j]]) return false; }
        if (sum > g) return false;                       // degree: K*sum <= g*K = d
        for (int j = 0; j < n; j++) use[row[j]] += lc[j];
        if (CERT) { size_t o = plan.size(); plan.resize(o + n); for (int j = 0; j < n; j++) plan[o + row[j]] = lc[j]; }
        total += W[c]; placed++;
        if (!tally.empty() && tally.back().first == c) tally.back().second++; else tally.push_back({c, 1});
        return true;
    };
    int nb = res.cols.size();
    vector<int> order(nb); iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return W[res.cols[x]] < W[res.cols[y]]; });
    vector<int> byW(N), byScore(N); iota(byW.begin(), byW.end(), 0);
    stable_sort(byW.begin(), byW.end(), [&](int x, int y) { return W[x] < W[y]; });
    vector<ld> score(N);
    for (int c = 0; c < N; c++) { ld sc = W[c]; for (int i = 0; i < R; i++) sc += res.lambda[i] * r[(size_t)c * R + i]; score[c] = sc; }
    byScore = byW; stable_sort(byScore.begin(), byScore.end(), [&](int x, int y) { return score[x] < score[y]; });
    vector<long long> fl(nb); vector<int> frac_idx;
    for (int i = 0; i < nb; i++) { ld t = res.w[i] * nlab; fl[i] = (long long)floorl(t + 1e-9L); if (t - fl[i] > 1e-6L) frac_idx.push_back(i); }
    if ((int)frac_idx.size() > ROUND_BITS) frac_idx.resize(ROUND_BITS);   // 2^ROUND_BITS roundings, two fill orders each
    ld bestTotal = -1; vector<pair<int, long long>> bestTally;
    for (int mask = 0; mask < (1 << frac_idx.size()); mask++) for (int fillmode = 0; fillmode < 2; fillmode++) {
        fill(use.begin(), use.end(), 0); total = 0; placed = 0; tally.clear(); plan.clear();
        vector<long long> cnt = fl; for (size_t b = 0; b < frac_idx.size(); b++) if (mask >> b & 1) cnt[frac_idx[b]]++;
        for (int oi : order) for (long long t = 0; t < cnt[oi] && placed < nlab; t++) if (!tryplace(res.cols[oi])) break;
        const vector<int>& all = fillmode ? byScore : byW;
        size_t ptr = 0;
        while (placed < nlab) {
            while (ptr < all.size() && !tryplace(all[ptr])) ptr++;   // budgets only shrink, so a failed column stays failed
            if (ptr == all.size()) { fprintf(stderr, "no column fits\n"); exit(1); }
        }
        if (bestTotal < 0 || total < bestTotal) { bestTotal = total; bestTally = tally; bestPlan = plan; }
    }
    total = bestTotal; tally = bestTally;
    if (CERT) {
        fprintf(CERT, "P %d %.0Lf", ap, total); for (int j = 0; j < n; j++) fprintf(CERT, " %d", rem[j]); fprintf(CERT, "\n");
        for (long long x = 0; x < nlab; x++) { for (int j = 0; j < n; j++) fprintf(CERT, "%d%c", bestPlan[(size_t)x * n + j], j + 1 < n ? ' ' : '\n'); }
    }
    if (verbose) {
        printf("  pivot mass %d (%lld labels): bound %.0Lf  loads:", ap, nlab, total);
        for (auto& t : tally) { printf("  %lld x [", t.second); for (int j = 0; j < n; j++) printf("%d%s", loads[(size_t)t.first * n + j], j + 1 < n ? " " : ""); printf("]->%.0Lf", W[t.first]); }
        printf("\n");
    }
    return total;
}

static ld value(const vector<uint8_t>& s, bool verbose) {
    int k = s.size();
    if (k == 0) return 1;
    if (s.back() == 0) return 0;
    if (k == 1) return INTMODE ? (ld)K * s[0] : (ld)s[0];
    if (k == 2 && !verbose) {
        if (INTMODE) return (ld)K * s[0] * K * s[1] - min((ld)eint, (ld)K * K * cap_grid(s[0], s[1]));
        return (ld)s[0] * s[1] - min(Egrid, cap_grid(s[0], s[1]));
    }
    string key(s.begin(), s.end());
    if (!verbose) { ld v; if (memo_get(key, v)) return v; }
    ld best = 0;
    for (int pi = 0; pi < k; pi++) {
        if (pi > 0 && s[pi] == s[pi - 1]) continue;
        ld v = solve_pivot(s, pi, verbose);
        best = max(best, v);
    }
    memo_put(key, best);
    if (CERT && INTMODE) { fprintf(CERT, "S %.0Lf", best); for (int x : s) fprintf(CERT, " %d", x); fprintf(CERT, "\n"); }
    return best;
}

int main(int argc, char** argv) {
    bool verbose = false; vector<string> a;
    for (int i = 1; i < argc; i++) { if (string(argv[i]) == "-v") verbose = true; else if (string(argv[i]) == "-c" && i + 1 < argc) CERT = fopen(argv[++i], "w"); else a.push_back(argv[i]); }
    if (getenv("ROUND_BITS")) ROUND_BITS = atoi(getenv("ROUND_BITS"));
    if (a.size() < 5) { fprintf(stderr, "usage: cluster_game frac g Enum Eden a_1..a_k | cluster_game int g K e a_1..a_k   [-v]\n"); return 1; }
    INTMODE = (a[0] == "int"); g = atoi(a[1].c_str());
    size_t first;
    if (INTMODE) { K = atoi(a[2].c_str()); eint = atoll(a[3].c_str()); first = 4; }
    else { K = 1; Egrid = (ld)atoll(a[2].c_str()) / atoll(a[3].c_str()); first = 4; }
    vector<uint8_t> s; for (size_t i = first; i < a.size(); i++) s.push_back(atoi(a[i].c_str()));
    sort(s.rbegin(), s.rend());
    int k = s.size();
    if (getenv("THREADS") && !INTMODE && !verbose && k >= 6) {
        // list the states three moves below the top and solve them in parallel; the rest is then quick
        int nt = atoi(getenv("THREADS"));
        auto children = [&](const string& st) {
            vector<string> out; vector<uint8_t> v(st.begin(), st.end());
            for (int pi = 0; pi < (int)v.size(); pi++) {
                if (pi > 0 && v[pi] == v[pi - 1]) continue;
                vector<uint8_t> rem; for (int i = 0; i < (int)v.size(); i++) if (i != pi) rem.push_back(v[i]);
                vector<ld> W, r; vector<uint8_t> loads; Enum en(rem, W, r, loads);
                COLLECT = &out; en.run(); COLLECT = nullptr;
            }
            return out;
        };
        set<string> level{string(s.begin(), s.end())};
        for (int depth = 0; depth < 3; depth++) { set<string> next; for (auto& st : level) for (auto& c : children(st)) next.insert(c); level.swap(next); }
        vector<string> tasks(level.begin(), level.end());
        mt19937 rng(1); shuffle(tasks.begin(), tasks.end(), rng);
        fprintf(stderr, "%zu states three moves down, %d threads\n", tasks.size(), nt);
        atomic<size_t> nextTask(0); vector<thread> th;
        for (int t = 0; t < nt; t++) th.emplace_back([&]() { for (;;) { size_t i = nextTask++; if (i >= tasks.size()) break; value(vector<uint8_t>(tasks[i].begin(), tasks[i].end()), false); } });
        for (auto& t : th) t.join();
    }
    if (CERT && INTMODE) fprintf(CERT, "H g %d K %d e %lld rows %d\n", g, K, eint, k);
    ld v = value(s, verbose);
    if (CERT) fclose(CERT), CERT = nullptr;
    ld d = (ld)g * K;
    if (INTMODE) printf("int  d=%d (g=%d K=%d) e=%lld rows=%d: L <= %.0Lf = %.6Lf d^%d   (2 d^k = %.0Lf)  states %zu LPs %lld\n", g * K, g, K, eint, k, v, v / powl(d, k), k, 2 * powl(d, k), memo_size(), (long long)nLP);
    else printf("frac g=%d link=%.6Lf rows=%d: U = %.10Lf (grid units %.6Lf)  states %zu LPs %lld\n", g, Egrid / g / g, k, v / powl(g, k), v, memo_size(), (long long)nLP);
    return 0;
}
