// Seeded order: 4 blocks of 25; each block has >=4 single-lecture items from every module and 4-6 integration items;
// no two consecutive questions share a lecture key (integration items share key "INT").
const { bank } = require("./bank.js");
const fs = require("fs");
let s = 20261127; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const isX = (i) => bank[i].weeks.length > 1;
const key = (i) => isX(i) ? "INT" : bank[i].lec;
const idx = bank.map((q, i) => i);
const ints = idx.filter(isX);
const byMod = [1, 2, 3, 4].map((m) => idx.filter((i) => !isX(i) && bank[i].mods[0] === m));
let best;
for (let t = 0; t < 20000 && !best; t++) {
  const blocks = [[], [], [], []], extra = [];
  const iSh = shuffle(ints);
  for (let b = 0; b < 4; b++) blocks[b].push(...iSh.slice(b * 4, b * 4 + 4));
  extra.push(...iSh.slice(16));
  byMod.forEach((list) => { const sh = shuffle(list); for (let b = 0; b < 4; b++) blocks[b].push(...sh.slice(b * 4, b * 4 + 4)); extra.push(...sh.slice(16)); });
  const ex = shuffle(extra);
  for (let b = 0; b < 4; b++) blocks[b].push(...ex.slice(b * 5, b * 5 + 5));
  if (blocks.some((bl) => bl.length !== 25 || bl.filter(isX).length > 6)) continue;
  const seq = []; let ok = true;
  for (let b = 0; b < 4 && ok; b++) {
    let placed = null;
    for (let r = 0; r < 5000 && !placed; r++) {
      const perm = shuffle(blocks[b]);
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
let pos;
for (let t = 0; !pos; t++) {
  const p = shuffle([].concat(...[0, 1, 2, 3, 4].map((x) => Array(20).fill(x))));
  if (p.every((v, i) => i < 2 || !(v === p[i - 1] && v === p[i - 2]))) pos = p;
}
fs.writeFileSync("order.json", JSON.stringify({ order: best, pos }));
console.log(best.join(","), pos.join(""));
