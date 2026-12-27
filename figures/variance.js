// At unit activity every independent set is equally likely.
function pathExperiment(edgeCount) {
  const edges = [[0, 1], [1, 2], [0, 2]].slice(0, edgeCount);
  const degrees = [0, 1, 2].map(v => edges.filter(e => e.includes(v)).length);
  let count = 0, sum = 0, squares = 0;
  for (let mask = 0; mask < 8; mask++) {
    const chosen = v => Boolean(mask & (1 << v));
    if (edges.some(([i, j]) => chosen(i) && chosen(j))) continue;
    const size = [0, 1, 2].filter(chosen).length;
    count++;
    sum += size;
    squares += size * size;
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function fraction(n, d) {
    const g = gcd(n, d);
    return (n / g) + '/' + (d / g);
  }
  // 144 is a common denominator for 1/4, 1/9 and 1/16.
  return [String(count), fraction(3, (Math.max(...degrees) + 2) ** 2),
    fraction(degrees.reduce((s, d) => s + 144 / (d + 2) ** 2, 0), 144),
    fraction(squares * count - sum * sum, count * count)];
}
if (typeof module !== 'undefined') module.exports = pathExperiment;
if (typeof document !== 'undefined') {
  const choices = document.getElementById('variance-choices');
  const buttons = choices.querySelectorAll('button');
  const cells = document.querySelectorAll('#variance-values td');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const row = pathExperiment(Number(button.dataset.edges));
      for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
      cells.forEach((cell, i) => { cell.textContent = row[i]; });
    });
  }
  choices.hidden = false;
}
