// Bit i of a family selects subset i. A subset is itself a three-bit mask.
function upperCounts(mask) {
  return Array.from({length: 8}, (_, i) => {
    if (!(mask & (1 << i))) return 0;
    let count = 0;
    for (let j = 0; j < 8; j++)
      if ((mask & (1 << j)) && (i & j) === i) count++;
    return count;
  });
}

function valid(counts) {
  return counts.every(n => !n || n % 2);
}

function conflicts(right, closed) {
  const hits = [];
  right.forEach((r, i) => {
    const next = (i + 1) % right.length;
    if ((closed || next) && r && !right[next]) hits.push([i, next]);
  });
  return hits;
}

function patterns(n, closed) {
  let total = 0;
  for (let mask = 0; mask < 2 ** n; mask++) {
    const right = Array.from({length: n}, (_, i) => !!(mask & (1 << i)));
    if (!conflicts(right, closed).length) total++;
  }
  return total;
}

function mount() {
  const pl = document.documentElement.lang === 'pl';
  const get = id => document.getElementById(id);
  function button(parent, action) {
    const b = document.createElement('button');
    b.type = 'button';
    b.onclick = action;
    parent.append(b);
    return b;
  }

  const names = ['∅', '{a}', '{b}', '{a,b}', '{c}', '{a,c}', '{b,c}', '{a,b,c}'];
  const sets = [], sizes = Array(9).fill(0);
  for (let m = 0; m < 256; m++) {
    const counts = upperCounts(m);
    if (valid(counts)) sizes[counts.filter(Boolean).length]++;
  }
  let family = 7;
  function drawFamily() {
    const counts = upperCounts(family);
    counts.forEach((count, i) => {
      const b = sets[i], even = count && !(count % 2);
      b.textContent = names[i];
      const number = document.createElement('strong');
      number.textContent = count ? String(count) + (even ? ' !' : '') : '–';
      b.append(number);
      const label = i ? names[i] : (pl ? 'Zbiór pusty' : 'Empty set');
      b.setAttribute('aria-label', label + (count
        ? (pl ? ', liczba nadzbiorów: ' : ', superset count: ') + count
        : ''));
      b.setAttribute('aria-pressed', !!count);
      b.classList.toggle('error', !!even);
    });
    const size = counts.filter(Boolean).length;
    const result = !size ? (pl ? 'Pusta rodzina spełnia warunek.' : 'The empty family passes.')
      : valid(counts) ? (pl ? 'Warunek spełniony.' : 'All counts odd.')
      : (pl ? 'Parzyste wyniki oznaczono !' : 'Even counts marked !');
    const total = sizes.reduce((a,b) => a+b);
    get('parity').textContent = result + (pl
      ? ' Poprawne rodziny ('+size+' zbiorów): '+sizes[size]+'. Łącznie: '+total+' z 256.'
      : ' Valid families of size '+size+': '+sizes[size]+'. Overall: '+total+' of 256.');
  }
  for (const i of [7,3,5,6,1,2,4,0]) {
    sets[i] = button(get('sets'), () => { family ^= 1 << i; drawFamily(); });
  }
  get('reset').onclick = () => { family = 7; drawFamily(); };
  drawFamily();

  const arrows = get('arrows'), closed = get('closed');
  let right;
  function drawRing() {
    const n = right.length, hits = conflicts(right, closed.checked);
    arrows.classList.toggle('chain', !closed.checked);
    right.forEach((r, i) => {
      const b = arrows.children[i];
      const angle = 2 * Math.PI * i / n;
      b.style.left = (50 + 39 * Math.sin(angle)) + '%';
      b.style.top = (50 - 39 * Math.cos(angle)) + '%';
      b.textContent = (i+1) + (r ? ' →' : ' ←');
      b.setAttribute('aria-label', (pl ? 'Grupa ' : 'Group ') + (i+1) +
        (pl ? (r ? ', prawa' : ', lewa') : (r ? ', right' : ', left')));
      b.classList.toggle('error', hits.some(pair => pair.includes(i)));
    });
    const count = patterns(n, closed.checked);
    const status = hits.length ? (pl ? 'Konflikty: ' : 'Clashes: ') +
      hits.map(([a,b]) => (a+1)+'–'+(b+1)).join(', ') : (pl ? 'Bez konfliktów' : 'No clashes');
    get('clashes').textContent = status + (pl ? '. Poprawne układy: ' : '. Valid patterns: ') +
      count + (pl ? '. Wybory: ' : '. Choices: ') + count + ' × 2' + '⁰¹²³⁴⁵⁶⁷⁸'[n] + ' = ' + count * 2 ** n + '.';
  }
  function rebuild() {
    right = Array(Number(get('groups').value)).fill(true);
    arrows.replaceChildren();
    right.forEach((_, i) => button(arrows, () => { right[i] = !right[i]; drawRing(); }));
    drawRing();
  }
  get('groups').onchange = rebuild;
  closed.onchange = drawRing;
  rebuild();
  document.querySelectorAll('#ring .board, #family .board').forEach(el => { el.hidden = false; });
}

if (typeof document !== 'undefined') mount();
if (typeof module !== 'undefined') module.exports = {upperCounts, valid, conflicts, patterns};
