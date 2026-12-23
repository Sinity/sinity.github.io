// Write a word letter by letter without repeating a block twice in a row; letters that would do so are crossed out.
// Without this script the page shows a picture.
for (const box of document.querySelectorAll(".word")) {
  const say = box.dataset, LONGEST = 40;
  let word = [], fresh = false, note = "";
  const twice = w => {                                                 // the block that stands twice at the end of w, or null
    for (let p = 1; 2 * p <= w.length; p++) if (w.slice(-p).every((c, i) => c === w[w.length - 2 * p + i])) return w.slice(-p);
    return null;
  };
  const offer = () => fresh ? [0, 1, Math.max(1, ...word) + 1] : [0, 1, 2];
  const add = (tag, parent, name) => { const e = document.createElement(tag); if (name) e.className = name; parent.append(e); return e; };
  box.replaceChildren();
  add("p", box).textContent = say.how;
  const plans = add("p", box, "keys"), shown = add("p", box, "written"), letters = add("div", box, "letters"), state = add("p", box), keys = add("p", box, "keys");
  letters.setAttribute("role", "group"); letters.setAttribute("aria-label", say.offer); state.setAttribute("role", "status");
  const key = (parent, text, act) => { const b = add("button", parent); b.type = "button"; b.textContent = text; b.onclick = () => { note = ""; act(); draw(); }; return b; };
  const same = key(plans, say.same, () => { fresh = false; word = []; }), other = key(plans, say.fresh, () => { fresh = true; word = []; });
  const choice = [0, 1, 2].map(i => key(letters, "", () => {
    const c = offer()[i], block = twice([...word, c]);
    if (block) note = say.dead.replace("{c}", c).replace("{b}", block.join(" "));
    else if (word.length < LONGEST) word.push(c);
  }));
  key(keys, say.back, () => word.pop());
  key(keys, say.show, () => { fresh = false; word = [0, 1, 0, 2, 0, 1, 0]; });
  key(keys, say.clear, () => { word = []; });
  function draw() {
    const now = offer(), dead = now.map(c => twice([...word, c]) !== null);
    same.setAttribute("aria-pressed", !fresh); other.setAttribute("aria-pressed", fresh);
    shown.textContent = word.join(" ") || "–";
    choice.forEach((b, i) => { b.textContent = now[i]; b.classList.toggle("dead", dead[i]); b.setAttribute("aria-label", say.item.replace("{c}", now[i]) + (dead[i] ? ", " + say.no : "")); });
    state.textContent = note || say.state.replace("{n}", word.length) + " " + (word.length === LONGEST ? say.end : dead.every(Boolean) ? say.stuck : say.left.replace("{k}", dead.filter(x => !x).length));
  }
  draw();
}
