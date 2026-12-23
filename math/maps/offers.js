// Be the one who offers the letters: at each of six steps leave out one of the letters 0 to 3, and see how many words without a repeated block remain.
// Without this script the box stays empty and hidden.
for (const box of document.querySelectorAll(".offers")) {
  const STEPS = 6, LETTERS = [0, 1, 2, 3], say = box.dataset;
  const square = w => { for (let p = 1; 2 * p <= w.length; p++) if (w.slice(-p).every((c, i) => c === w[w.length - 2 * p + i])) return true; return false; };
  function count(out) {                                                // the numbers of words after each step, all words are built
    let words = [[]];
    return out.map(o => (words = words.flatMap(w => LETTERS.filter(c => c !== o).map(c => [...w, c])).filter(w => !square(w))).length);
  }
  const equal = count(Array(STEPS).fill(3)); let out = [3, 2, 0, 3, 1, 2];
  const add = (tag, parent, name) => { const e = document.createElement(tag); if (name) e.className = name; parent.append(e); return e; };
  box.replaceChildren();
  add("p", box).textContent = say.how;
  const rows = add("div", box, "steps");
  const steps = out.map((_, i) => {
    const row = add("div", rows); row.setAttribute("role", "group"); row.setAttribute("aria-label", say.step.replace("{i}", i + 1));
    add("span", row).textContent = i + 1;
    const buttons = LETTERS.map(c => { const b = add("button", row); b.type = "button"; b.textContent = c; b.setAttribute("aria-label", say.item.replace("{c}", c)); b.onclick = () => { out[i] = c; draw(); }; return b; });
    return { buttons, words: add("b", row) };
  });
  const state = add("p", box), keys = add("p", box, "keys"); state.setAttribute("role", "status");
  const key = (text, act) => { const b = add("button", keys); b.type = "button"; b.textContent = text; b.onclick = () => { act(); draw(); }; };
  key(say.random, () => { out = out.map(() => Math.floor(Math.random() * 4)); });
  key(say.same, () => { out = out.map(() => 3); });
  function draw() {
    const words = count(out), n = words[STEPS - 1];
    steps.forEach(({ buttons, words: w }, i) => { buttons.forEach((b, c) => b.setAttribute("aria-pressed", out[i] === c)); w.textContent = words[i]; });
    state.textContent = say.state.replace("{n}", n).replace("{m}", equal[STEPS - 1]) + " " + (n === equal[STEPS - 1] ? say.least : say.more);
  }
  draw();
}
