// The square of side 110 cut into 22 different squares: take tiles away and watch the greatest common divisor of the rest.
// Without this script the page shows the square as a picture.
for (const box of document.querySelectorAll(".square")) {
  const SIDE = 110, say = box.dataset, tiles = [], top = Array(SIDE).fill(0);
  for (const s of [60, 50, 23, 27, 24, 22, 14, 7, 16, 8, 6, 12, 15, 13, 2, 28, 26, 4, 21, 3, 18, 17]) {   // each tile goes to the highest free place, leftmost first
    const y = Math.min(...top), x = top.indexOf(y);
    tiles.push({ s, x, y, gone: false }); top.fill(y + s, x, x + s);
  }
  const gcd = (a, b) => b ? gcd(b, a % b) : a, rest = () => tiles.filter(t => !t.gone);
  const add = (tag, parent, name) => { const e = document.createElement(tag); if (name) e.className = name; parent.append(e); return e; };
  const press = t => { if (t.gone || rest().length > 1) t.gone = !t.gone; draw(); };       // the last tile stays
  box.replaceChildren();
  add("p", box).textContent = say.how;
  const field = add("div", box, "field");
  field.innerHTML = `<svg viewBox="-1 -1 112 112" aria-hidden="true">${tiles.map(({ s, x, y }) =>
    `<g><rect x="${x}" y="${y}" width="${s}" height="${s}"/>${s > 5 ? `<text x="${x + s / 2}" y="${y + s / 2}" font-size="${Math.min(9, s * .55)}">${s}</text>` : ""}</g>`).join("")}</svg>`;
  field.querySelectorAll("g").forEach((g, i) => { g.onclick = () => press(tiles[i]); });
  const state = add("p", box); state.setAttribute("role", "status");
  const sides = add("div", box, "sides"); sides.setAttribute("role", "group"); sides.setAttribute("aria-label", say.sides);
  for (const t of [...tiles].sort((a, b) => a.s - b.s)) {
    t.key = add("button", sides); t.key.type = "button"; t.key.textContent = t.s; t.key.onclick = () => press(t);
    t.key.setAttribute("aria-label", say.item.replace("{s}", t.s));
  }
  const keys = add("p", box, "keys");
  const key = (text, act) => { const b = add("button", keys); b.type = "button"; b.textContent = text; b.onclick = () => { act(); draw(); }; };
  key(say.show, () => tiles.forEach(t => t.gone = t.s % 2 === 1));
  key(say.clear, () => tiles.forEach(t => t.gone = false));
  function draw() {
    field.querySelectorAll("g").forEach((g, i) => g.classList.toggle("gone", tiles[i].gone));
    tiles.forEach(t => t.key.setAttribute("aria-pressed", t.gone));
    const left = rest(), n = tiles.length - left.length;
    state.textContent = say.state.replace("{n}", n).replace("{g}", left.map(t => t.s).reduce(gcd)) + " " + (n < 8 ? say.few : "");
  }
  draw();
}
