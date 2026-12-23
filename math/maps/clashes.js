// Four groups of four items: draw the clashes yourself, at most two for every item, and see how many choices without a clash remain.
// Without this script the page shows rings as a picture.
for (const box of document.querySelectorAll(".clashes")) {
  const N = 4, SIZE = 4 * N, say = box.dataset, R = 96, STEP = 35;
  let lines = [], from = -1;
  const group = v => v >> 2, degree = v => lines.filter(l => l.includes(v)).length;
  const at = v => { const a = -Math.PI / 2 + 2 * Math.PI * group(v) / N, t = ((v & 3) - 1.5) * STEP; return [R * Math.cos(a) - t * Math.sin(a), R * Math.sin(a) + t * Math.cos(a)]; };
  const same = (l, a, b) => l.includes(a) && l.includes(b);
  const fits = (a, b) => group(a) !== group(b) && degree(a) < 2 && degree(b) < 2 && !lines.some(l => same(l, a, b));
  function count() {                                                   // all 256 choices are tried
    const foes = Array(SIZE).fill(0); let good = 0;
    for (const [a, b] of lines) { foes[a] |= 1 << b; foes[b] |= 1 << a; }
    for (let m = 0; m < 4 ** N; m++) {
      let set = 0, ok = true;
      for (let i = 0; i < N; i++) { const v = 4 * i + (m >> 2 * i & 3); if (foes[v] & set) { ok = false; break; } set |= 1 << v; }
      good += ok;
    }
    return good;
  }
  function press(v) {
    if (from < 0 || group(from) === group(v)) from = from === v ? -1 : v;
    else if (lines.some(l => same(l, from, v))) { lines = lines.filter(l => !same(l, from, v)); from = -1; }
    else if (fits(from, v)) { lines.push([from, v]); from = -1; }
    else from = v;
  }
  function fill() {                                                    // add clashes in random order until no more fits
    const pairs = [];
    for (let a = 0; a < SIZE; a++) for (let b = a + 1; b < SIZE; b++) pairs.push([Math.random(), a, b]);
    for (const [, a, b] of pairs.sort((p, q) => p[0] - q[0])) if (fits(a, b)) lines.push([a, b]);
  }
  const add = (tag, parent, name) => { const e = document.createElement(tag); if (name) e.className = name; parent.append(e); return e; };
  box.replaceChildren();
  add("p", box).textContent = say.how;
  const field = add("div", box, "field"), state = add("p", box), keys = add("p", box, "keys"); state.setAttribute("role", "status");
  field.innerHTML = '<svg viewBox="-120 -120 240 240" aria-hidden="true"></svg>';
  const items = Array.from({ length: SIZE }, (_, v) => {
    const b = add("button", field), [x, y] = at(v); b.type = "button"; b.style.left = (x + 120) / 2.4 + "%"; b.style.top = (y + 120) / 2.4 + "%";
    b.onclick = () => { press(v); draw(); }; return b;
  });
  const key = (text, act) => { const b = add("button", keys); b.type = "button"; b.textContent = text; b.onclick = () => { from = -1; act(); draw(); }; };
  key(say.random, () => { if (!fullUp()) fill(); else { lines = []; fill(); } });
  key(say.show, () => { lines = []; for (let i = 0; i < N; i++) for (const a of [2, 3]) for (const b of [0, 1]) lines.push([4 * i + a, 4 * ((i + 1) % N) + b]); });
  key(say.clear, () => { lines = []; });
  const fullUp = () => !items.some((_, a) => items.some((_, b) => fits(a, b)));
  function draw() {
    field.firstChild.innerHTML = Array.from({ length: N }, (_, i) => `<rect x="-70" y="${-R - 17}" width="140" height="34" transform="rotate(${360 / N * i})"/>`).join("") +
      lines.map(([a, b]) => { const [x, y] = at(a), [u, v] = at(b); return `<path d="M${x} ${y}L${u} ${v}"/>`; }).join("");
    items.forEach((b, v) => {
      b.setAttribute("aria-pressed", v === from); b.className = degree(v) === 2 ? "full" : "light";
      b.setAttribute("aria-label", say.item.replace("{g}", group(v) + 1).replace("{i}", (v & 3) + 1).replace("{c}", degree(v)));
    });
    const c = count(); state.textContent = say.state.replace("{e}", lines.length).replace("{c}", c) + " " + (c === 32 ? say.ring : fullUp() ? say.full : say.least);
  }
  draw();
}
