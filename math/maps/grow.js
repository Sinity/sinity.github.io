// Lay the squares 1, 2, 3, ... against each other, and find out why the small ones cannot stay together.
// The test for dead ends is that of Section 3 of the paper "The small squares cannot stay together" (Lemmas 4 and 5; scripts/pa.cc in its repository).
// Without this script the page shows the middle of a tiling as a picture.

// A square is [side, x, y]. The result is null if the squares pass the test, otherwise the reason why no tiling contains them.
function deadEnd(put) {
  const used = new Set(), covers = (p, x, y) => p.find(([s, a, b]) => a <= x && x < a + s && b <= y && y < b + s);
  for (const [s] of put) used.add(s);
  const least = () => { let m = 1; while (used.has(m)) m++; return m; };
  const turned = (p, t) => p.map(([s, x, y]) => { if (t & 1) x = -x - s; if (t & 2) y = -y - s; return t & 4 ? [s, y, x] : [s, x, y]; });
  const back = (t, points) => points.map(([x, y]) => { if (t & 4) [x, y] = [y, x]; return [t & 1 ? -x : x, t & 2 ? -y : y]; });
  function floor(p, x, y) {                                            // from the free cell (x, y) to the right: the length, and whether a covered cell ends it
    for (let u = x; ;) {
      if (covers(p, u, y)) return [u - x, true];
      const below = covers(p, u, y - 1); if (!below) return [u - x, false];
      let end = below[1] + below[0];
      for (const [s, a, b] of p) if (b <= y && y < b + s && a > u) end = Math.min(end, a);
      u = end;
    }
  }
  function wall(p, x, y) {                                             // down from the convex corner (x, y)
    for (let v = y - 1; ;) {
      if (covers(p, x, v)) return [y - 1 - v, true];
      const left = covers(p, x - 1, v); if (!left) return [y - 1 - v, false];
      let end = left[2] - 1;
      for (const [s, a, b] of p) if (a <= x && x < a + s && b + s - 1 < v) end = Math.max(end, b + s - 1);
      v = end;
    }
  }
  function fault(p, corners) {                                         // room at every concave corner, and Lemma 4
    const m = least(), good = l => l >= m && (l > 2 * m || !used.has(l));
    for (let t = 0; t < 8; t++) {
      const q = turned(p, t);
      for (const [s, a, b] of q) for (const [r, c, d] of q) {
        const x = a + s, y = d + r; let room = Infinity;
        if (y < b || y >= b + s || x < c || x >= c + r) continue;
        for (const [w, u, v] of q) if (u + w > x && v + w > y) room = Math.min(room, Math.max(u - x, v - y));
        if (room <= 0) continue;
        if (room < m) return { kind: "room", k: m, lines: [back(t, [[x, y], [x + m, y], [x + m, y + m], [x, y + m], [x, y]])] };
        if (corners && t < 4) corners.push([t, x, y, room]);
        const [l, stop] = floor(q, x, y);
        if (stop) { if (!good(l)) return { kind: "edge", k: m, a: l, lines: [back(t, [[x, y], [x + l, y]])] }; continue; }
        if (t > 3) continue;
        const [h, ground] = wall(q, x + l, y);
        if (ground && !good(l) && !good(h)) return { kind: "step", k: m, a: l, b: h, lines: [back(t, [[x, y], [x + l, y], [x + l, y - h]])] };
      }
    }
    return null;
  }
  const corners = [], now = fault(put, corners); if (now) return now;
  const m = least(), span = i => Math.max(...put.map(q => q[i] + q[0])) - Math.min(...put.map(q => q[i]));
  let far = span(1) + span(2) + 4 * m + 10; while (used.has(far)) far++;   // Lemma 5: this side stands for all larger ones
  for (const [t, x, y, room] of corners) {
    const fits = s => { if (used.has(s)) return false; used.add(s); const f = fault([...put, [s, t & 1 ? -x - s : x, t & 2 ? -y - s : y]]); used.delete(s); return !f; };
    let some = room >= far && fits(far);
    for (let s = m; s <= Math.min(room, far) && !some; s++) some = fits(s);
    if (!some) return { kind: "corner", k: m, lines: [back(t, [[x, y + Math.min(room, m)], [x, y], [x + Math.min(room, m), y]])] };
  }
  return null;
}

for (const box of document.querySelectorAll(".grow")) {
  const say = box.dataset, MOST = 18;
  // Part of the tiling in the paper: all squares that meet the view VIEW; 1 to 18 come first.
  const TILING = [[1, 0, -1], [2, 1, -2], [3, 0, 0], [4, -4, -1], [5, -9, -1], [6, -10, 4], [7, -4, 3], [8, -10, 10], [9, -11, 18], [10, -9, -11], [11, -10, -22], [12, 3, -2], [13, -24, 18], [14, -24, 4], [15, -24, -11], [16, -40, -11], [17, -2, 10], [18, -29, 31], [19, -116, 33], [20, 1, -22], [21, -50, 31], [22, -11, 27], [26, -50, 5], [28, -125, 5], [29, 15, -2], [30, -40, -41], [31, -10, -53], [33, 11, 27], [34, 72, -36], [37, -66, 52], [39, -125, -34], [40, -29, 49], [46, -86, -41], [47, -97, 5], [50, -116, 52], [51, 21, -53], [62, 44, -2], [64, -130, 102], [69, -185, 33], [76, -86, -117], [77, -66, 89], [82, -10, -135], [95, 11, 60], [99, 72, -135], [106, -192, -140]], VIEW = [-122, -66, 204, 204];
  let put, spots, at, dead, shown;
  const apart = ([s, x, y], [t, u, v]) => x + s <= u || u + t <= x || y + s <= v || v + t <= y;
  const middle = ([s, x, y]) => [x + s / 2, y + s / 2];
  const bounds = list => [Math.min(...list.map(q => q[1])), Math.min(...list.map(q => q[2])), Math.max(...list.map(q => q[1] + q[0])), Math.max(...list.map(q => q[2] + q[0]))];
  function places() {                                                  // where the next square lies along another one and is flush with its end, in order around the middle
    const s = put.length + 1, all = new Map();
    for (const [t, u, v] of put) for (const k of [0, t - s]) for (const q of [[s, u + k, v - s], [s, u + k, v + t], [s, u - s, v + k], [s, u + t, v + k]])
      if (put.every(p => apart(p, q))) all.set(q.join(), q);
    const [a, b, c, d] = bounds(put), turn = q => { const [x, y] = middle(q); return Math.atan2(y - (b + d) / 2, x - (a + c) / 2); };
    return [...all.values()].sort((p, q) => turn(p) - turn(q));
  }
  const add = (tag, parent, name) => { const e = document.createElement(tag); if (name) e.className = name; parent.append(e); return e; };
  box.replaceChildren();
  add("p", box).textContent = say.how;
  const field = add("div", box, "field"), state = add("p", box), keys = add("p", box, "keys"); state.setAttribute("role", "status");
  field.innerHTML = '<svg aria-hidden="true"></svg>'; const svg = field.firstChild;
  const key = (text, act) => { const b = add("button", keys); b.type = "button"; b.textContent = text; b.onclick = () => { act(); draw(); if (b.disabled) (back.disabled ? again : back).focus({ preventScroll: true }); }; return b; };
  const WAYS = Array.from({ length: 8 }, (_, t) => {                   // 1 to 18 as in the paper, turned and reflected, with the square 1 at the start
    const p = TILING.slice(0, MOST).map(([s, x, y]) => { if (t & 1) x = -x - s; if (t & 2) y = -y - s; return t & 4 ? [s, y, x] : [s, x, y]; });
    return p.map(([s, x, y]) => [s, x - p[0][1], y - p[0][2]]);
  });
  const known = () => WAYS.find(w => put.every((q, i) => q.join() === w[i].join()));
  const alive = q => !deadEnd([...put, q]);
  const next = () => { dead = deadEnd(put); spots = dead || put.length >= MOST ? [] : places(); at = 0; };
  const lay = () => { if (!shown && spots.length) { put.push(spots[at]); next(); } };
  const start = () => { put = [[1, 0, 0]]; shown = false; next(); };
  const down = key("", lay);
  const turn = [["←", say.before, -1], ["→", say.after, 1]].map(([text, name, by]) => { const b = key(text, () => { at = (at + by + spots.length) % spots.length; }); b.setAttribute("aria-label", name); return b; });
  const back = key(say.back, () => { put.pop(); next(); });
  let hint = "";
  const help = key(say.hint, () => { const good = spots.filter(alive); hint = say.good.replace("{g}", good.length).replace("{p}", spots.length).replace("{k}", put.length + 1); 
    const way = known(), to = way ? spots.findIndex(q => q.join() === way[put.length].join()) : spots.indexOf(good[Math.floor(Math.random() * good.length)]); if (to >= 0) at = to; });
  const show = key(say.show, () => { start(); shown = true; });
  const again = key(say.clear, start);
  function nearest(e) {                                                // the place nearest to the pointer
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); let best = 0, far = Infinity;
    spots.forEach((q, i) => { const [x, y] = middle(q), r = Math.max(Math.abs(p.x - x), Math.abs(p.y - y)); if (r < far) { far = r; best = i; } });
    return best;
  }
  svg.onpointermove = e => { if (e.pointerType === "mouse" && spots.length && !shown) { const i = nearest(e); if (i !== at) { at = i; draw(); } } };
  svg.onclick = e => { if (shown || !spots.length) return; const i = nearest(e); if (i === at) lay(); else at = i; draw(); };   // on a touch screen: first choose, then tap again
  const square = ([s, x, y], name, size) => `<rect class="${name}" x="${x}" y="${y}" width="${s}" height="${s}"/>` + (size ? `<text x="${x + s / 2}" y="${y + s / 2}" font-size="${size}">${s}</text>` : "");
  function draw() {
    const n = put.length, ghost = spots[at];
    if (shown) {
      svg.setAttribute("viewBox", VIEW.join(" "));
      svg.innerHTML = TILING.map(q => square(q, q[0] <= MOST ? "" : q[0] === MOST + 1 ? "far" : "rest", q[0] > 5 && q[0] < 90 ? Math.min(12, q[0] * .5) : 0)).join("");
      state.textContent = say.tiling;
    } else {
      const [a, b, c, d] = bounds(put), m = ghost ? n + 1.5 : 2.5, w = Math.max(c - a, d - b) + 2 * m;
      svg.setAttribute("viewBox", [(a + c - w) / 2, (b + d - w) / 2, w, w].join(" "));
      svg.innerHTML = put.map(q => square(q, "", q[0] * .5)).join("") + (ghost ? square(ghost, "ghost", ghost[0] * .5) : "") +
        (dead ? dead.lines.map(l => `<path d="M${l.map(p => p.join(" ")).join("L")}"/>`).join("") : "");
      state.textContent = dead ? say.dead + " " + say[dead.kind].replace("{a}", dead.a).replace("{b}", dead.b).replaceAll("{k}", dead.k) : n === MOST ? (known() ? say.end : say.other) : hint || (n === 1 ? say.first : say.state).replace("{n}", n);
    }
    hint = "";
    down.textContent = say.lay.replace("{k}", Math.min(n + 1, MOST));
    down.disabled = help.disabled = !spots.length || shown; turn.forEach(b => { b.disabled = spots.length < 2 || shown; }); back.disabled = n < 2 || shown; show.setAttribute("aria-pressed", shown);
  }
  start(); draw();
}
