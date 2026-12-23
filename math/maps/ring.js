// The ring of six groups of four: items 2 and 3 of a group clash with items 0 and 1 of the next one.
// Without this script the page shows the same ring as a picture.
for (const box of document.querySelectorAll(".ring")) {
  const N = 6, say = box.dataset, pick = Array(N).fill(-1), R = 92, HALF = 24.5;
  const clash = (i, a, b) => a > 1 && b >= 0 && b < 2;                 // a in group i, b in group i + 1
  const at = (i, k) => {
    const a = -Math.PI / 2 + 2 * Math.PI * i / N, t = (k - 1.5) * HALF;
    return [R * Math.cos(a) - t * Math.sin(a), R * Math.sin(a) + t * Math.cos(a)];
  };
  const good = [];                                                     // all choices without clashes, found by trying all 4096
  for (let m = 0; m < 4 ** N; m++) {
    const c = Array.from({ length: N }, (_, i) => Math.floor(m / 4 ** i) % 4);
    if (c.every((a, i) => !clash(i, a, c[(i + 1) % N]))) good.push(c);
  }
  const lines = [], items = [];
  let svg = "";
  for (let i = 0; i < N; i++) svg += `<rect x="-49" y="${-R - 15}" width="98" height="30" transform="rotate(${60 * i})"/>`;
  for (let i = 0; i < N; i++) for (const a of [2, 3]) for (const b of [0, 1]) {
    const [x, y] = at(i, a), [u, v] = at((i + 1) % N, b);
    svg += `<path d="M${x} ${y}L${u} ${v}"/>`; lines.push([i, a, b]);
  }
  const field = document.createElement("div"); field.className = "field";
  field.innerHTML = `<svg viewBox="-120 -120 240 240" aria-hidden="true">${svg}</svg>`;
  for (let i = 0; i < N; i++) for (let k = 0; k < 4; k++) {
    const b = document.createElement("button"), [x, y] = at(i, k);
    b.type = "button"; b.className = k > 1 ? "dark" : "light";
    b.style.left = (x + 120) / 2.4 + "%"; b.style.top = (y + 120) / 2.4 + "%";
    b.setAttribute("aria-label", say.item.replace("{g}", i + 1).replace("{i}", k + 1));
    b.onclick = () => { pick[i] = pick[i] === k ? -1 : k; draw(); };
    items.push(b); field.append(b);
  }
  const how = document.createElement("p"), state = document.createElement("p"), keys = document.createElement("p");
  how.textContent = say.how; state.setAttribute("role", "status"); keys.className = "keys";
  const key = (text, act) => { const b = document.createElement("button"); b.type = "button"; b.textContent = text; b.onclick = () => { act(); draw(); }; keys.append(b); };
  key(say.show, () => { const c = good[Math.floor(Math.random() * good.length)]; c.forEach((k, i) => pick[i] = k); });
  key(say.clear, () => pick.fill(-1));
  function draw() {
    const hit = new Set(); let c = 0;
    pick.forEach((a, i) => { const j = (i + 1) % N; if (clash(i, a, pick[j])) { c++; hit.add(i); hit.add(j); } });
    items.forEach((b, n) => {
      const i = n >> 2, on = pick[i] === (n & 3);
      b.setAttribute("aria-pressed", on); b.classList.toggle("hit", on && hit.has(i));
    });
    field.querySelectorAll("path").forEach((p, n) => { const [i, a, b] = lines[n]; p.classList.toggle("hit", pick[i] === a && pick[(i + 1) % N] === b); });
    const left = good.filter(g => pick.every((k, i) => k < 0 || g[i] === k)).length;
    state.textContent = !c && !pick.includes(-1) ? say.done : say.clashes.replace("{c}", c) + ". " + say.left.replace("{k}", left) + ".";
  }
  box.replaceChildren(how, field, state, keys); draw();
}
