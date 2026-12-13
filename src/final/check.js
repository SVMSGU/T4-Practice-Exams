const { qs } = require("./exam.js");
const fs = require("fs");
const led = require("./ledger.json").map((x) => String(x.ans).toLowerCase().trim());
const c = [0, 0, 0, 0, 0], seen = []; let prob = 0;
const P = (...a) => { prob++; console.log(...a); };
if (qs.length !== 100) P("COUNT", qs.length);
qs.forEach((q, i) => {
  c[q.correct]++;
  const L = q.options.map((o) => o.length);
  if (L[q.correct] === Math.max(...L)) P("LONGEST", i + 1, q.id, q.options[q.correct]);
  if (Object.keys(q.wrong).length !== 4 || q.options.length !== 5 || Object.keys(q.wrong).map(Number).includes(q.correct)) P("BAD", i + 1);
  if (new Set(q.options).size !== 5) P("DUPOPT", i + 1);
  const k = (x) => x.weeks.length > 1 ? "INT" : x.lec;
  if (i && k(qs[i - 1]) === k(q)) P("ADJ", i + 1);
  if (i > 1 && q.correct === qs[i - 1].correct && q.correct === qs[i - 2].correct) P("TRIPLE", i + 1);
  const a = q.options[q.correct].toLowerCase().trim();
  if (led.includes(a)) P("LEDGER DUP", i + 1, a);
  seen.push(a);
});
["q1.js", "q2.js", "q3.js", "q4.js", "bank.js", "order.json"].forEach((f) => { if (/[–—]/.test(fs.readFileSync(f, "utf8"))) P("DASH in", f); });
if (/[–—]/.test(JSON.stringify(qs))) P("DASH in qs");
const d = seen.filter((x, i) => seen.indexOf(x) !== i); if (d.length) P("DUP CORRECT", d);
if (c.some((x) => x !== 20)) P("LETTER COUNTS", c);
console.log("letters A-E:", c.join(" "), "| items:", qs.length);
for (let b = 0; b < 4; b++) {
  const bl = qs.slice(b * 25, b * 25 + 25), x = bl.filter((q) => q.weeks.length > 1).length;
  const m = [1, 2, 3, 4].map((mm) => bl.filter((q) => q.weeks.length === 1 && q.mods[0] === mm).length);
  if (x < 4 || x > 6 || m.some((v) => v < 4)) P("BLOCK", b + 1);
  console.log(`block ${b + 1}: M1 ${m[0]}, M2 ${m[1]}, M3 ${m[2]}, M4 ${m[3]}, integration ${x}`);
}
console.log(prob ? prob + " PROBLEMS" : "ALL CHECKS PASS");
