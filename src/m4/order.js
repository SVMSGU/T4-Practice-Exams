// Seeded constructive order: 6 sets of 10; each set has every week (12-15) at least twice and 1-2 integration items;
// no two consecutive questions share a lecture key (integration items share key "INT").
const { bank } = require("./bank.js");
const fs = require("fs");
let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const key = (i) => bank[i].weeks.length > 1 ? "INT" : bank[i].lec;
const ints = bank.map((q, i) => i).filter((i) => bank[i].weeks.length > 1);
const byWeek = [12, 13, 14, 15].map((w) => bank.map((q, i) => i).filter((i) => bank[i].weeks.length === 1 && bank[i].weeks[0] === w));

let best;
for (let t = 0; t < 5000 && !best; t++) {
  const sets = [[], [], [], [], [], []];
  const intSh = shuffle(ints);
  const twoInt = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 2); // sets with 2 integration items
  let k = 0;
  for (let b = 0; b < 6; b++) { const n = twoInt.includes(b) ? 2 : 1; for (let j = 0; j < n; j++) sets[b].push(intSh[k++]); }
  const oneIntSets = shuffle([0, 1, 2, 3, 4, 5].filter((b) => !twoInt.includes(b)));
  byWeek.forEach((list, wi) => {
    const sh = shuffle(list); let p = 0;
    for (let b = 0; b < 6; b++) { sets[b].push(sh[p++], sh[p++]); }
    sets[oneIntSets[wi]].push(sh[p++]); // the one extra question per week
  });
  // permute within each set, checking adjacency across set boundaries
  const seq = []; let ok = true;
  for (let b = 0; b < 6 && ok; b++) {
    let placed = null;
    for (let r = 0; r < 4000 && !placed; r++) {
      const perm = shuffle(sets[b]);
      const prev = seq.length ? seq[seq.length - 1] : null;
      let good = prev === null || key(prev) !== key(perm[0]);
      for (let i = 1; i < perm.length && good; i++) if (key(perm[i]) === key(perm[i - 1])) good = false;
      if (good) placed = perm;
    }
    if (!placed) ok = false; else seq.push(...placed);
  }
  if (ok) best = seq;
}
if (!best) throw new Error("no order found");
// positions: 12 each, no 3 identical in a row
let pos;
for (let t = 0; !pos; t++) {
  const p = shuffle([].concat(...[0, 1, 2, 3, 4].map((x) => Array(12).fill(x))));
  if (p.every((v, i) => i < 2 || !(v === p[i - 1] && v === p[i - 2]))) pos = p;
}
fs.writeFileSync("order.json", JSON.stringify({ order: best, pos }));
console.log(best.join(","), pos.join(""));
