// Independent references: explicit sets and full four-item assignments.
const assert = require('node:assert/strict');
const {upperCounts, valid, conflicts, patterns} = require('../figures/count.js');
const subsets = ['', 'a', 'b', 'ab', 'c', 'ac', 'bc', 'abc'];
let total = 0;
for (let mask = 0; mask < 256; mask++) {
  const chosen = subsets.filter((_, i) => Math.floor(mask / 2**i) % 2);
  const counts = subsets.map(s => chosen.includes(s)
    ? chosen.filter(t => [...s].every(c => t.includes(c))).length : 0);
  assert.deepEqual(upperCounts(mask), counts);
  const ok = chosen.every(s => counts[subsets.indexOf(s)] % 2 === 1);
  assert.equal(valid(counts), ok);
  total += Number(ok);
}
assert.equal(total, 43);
for (let n = 3; n <= 8; n++) {
  for (const closed of [false,true]) {
    let good = 0;
    for (let m = 0; m < 4**n; m++) {
      const items = Array.from({length:n}, (_, i) => Math.floor(m / 4**i) % 4);
      const edges = [];
      for (let j = 1; j < n + Number(closed); j++)
        if (items[j-1] >= 2 && items[j%n] < 2) edges.push([j-1,j%n]);
      assert.deepEqual(conflicts(items.map(v => v >= 2), closed), edges);
      if (!edges.length) good++;
    }
    assert.equal(patterns(n, closed) * 2**n, good);
    assert.equal(good, (closed ? 2 : n+1) * 2**n);
  }
}
console.log('43/256 families, every upper count and every clash in 174720 choices checked.');

// Check the table against a second enumeration, including the 16-subset case.
const fs = require('node:fs');
const path = require('node:path');
const page = fs.readFileSync(path.join(__dirname, '../math/index.html'), 'utf8');
for (let n = 1; n <= 4; n++) {
  const size = 2**n;
  let families = 0;
  for (let m = 0; m < 2**size; m++) {
    const members = [];
    for (let i = 0; i < size; i++) if (m & (1 << i)) members.push(i);
    if (members.every(s => members.filter(t => (s | t) === t).length % 2)) families++;
  }
  const row = [n, size, families, (families**(1/size)).toFixed(3)];
  assert.ok(page.includes('<tr>'+row.map(x => '<td>'+x+'</td>').join('')+'</tr>'));
}

// For h(t) = 1/4 + cos(2πt)/5, the two diagonal entries are 1/4
// and the off-diagonal entries are 1/10. Check the displayed fractions
// exactly, then do a numerical sanity check of the powered averages.
let gap = 0;
for (const x of [1, -1]) for (const y of [1, -1]) {
  const signs = [x, y].map(s => s > 0 ? '+' : '−').join('');
  const product = (4 + x) * (4 + y);
  const joint = 25 * product - 4 * x * y;
  const row = '<th scope="row">' + signs + '</th><td>' + joint + '/400</td><td>' + product + '/16</td>';
  assert.ok(page.includes(row));
  gap += ((joint / 400)**1.01 - (product / 16)**1.01) / 4;
}
assert.ok(gap > 1 / 4000000);
console.log('Two-site table checked. Numerical difference of averages:', gap);

const onThree = require('../figures/variance.js');
assert.deepEqual(onThree(1), ['6', '1/3', '17/36', '17/36']);
assert.deepEqual(onThree(2), ['5', '3/16', '41/144', '2/5']);
assert.deepEqual(onThree(3), ['4', '3/16', '3/16', '3/16']);
