const { bank } = require("./bank.js");
const fs = require("fs");
let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
const key = (q) => q.weeks.length > 1 ? "INT" : q.lec;
const wk = (q) => q.weeks.length > 1 ? 0 : q.weeks[0];
let best;
for (let t = 0; t < 200000 && !best; t++) {
  const idx = bank.map((_, i) => i).sort(() => rnd() - 0.5);
  let ok = true;
  for (let i = 1; i < bank.length && ok; i++) if (key(bank[idx[i]]) === key(bank[idx[i - 1]])) ok = false;
  for (let b = 0; b < 6 && ok; b++) {
    const g = idx.slice(b * 10, b * 10 + 10).map((i) => bank[i]);
    const c = [0, 0, 0, 0]; g.forEach((q) => c[wk(q)]++);
    if (c[0] < 1 || c[0] > 2 || c[1] < 2 || c[2] < 2 || c[3] < 2) ok = false;
  }
  if (ok) best = idx;
}
// positions: 12 each, no 3 identical in a row
let pos;
for (let t = 0; !pos; t++) {
  const p = [].concat(...[0, 1, 2, 3, 4].map((x) => Array(12).fill(x))).sort(() => rnd() - 0.5);
  if (p.every((v, i) => i < 2 || !(v === p[i - 1] && v === p[i - 2]))) pos = p;
}
fs.writeFileSync("order.json", JSON.stringify({ order: best, pos }));
console.log(best, pos.join(""));
