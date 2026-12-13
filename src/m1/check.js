const { qs } = require("./exam.js");
const led = require("./ledger.json").map((x) => x.ans.toLowerCase());
const c = [0,0,0,0,0], seen = [];
qs.forEach((q, i) => {
  c[q.correct]++;
  const L = q.options.map((o) => o.length);
  if (L[q.correct] === Math.max(...L)) console.log("LONGEST", i + 1, q.options[q.correct]);
  if (Object.keys(q.wrong).length !== 4 || q.options.length !== 5) console.log("BAD", i + 1);
  if (new Set(q.options).size !== 5) console.log("DUPOPT", i + 1);
  const k = (x) => x.weeks.length > 1 ? "INT" : x.lec;
  if (i && k(qs[i - 1]) === k(q)) console.log("ADJ", i + 1);
  const a = q.options[q.correct].toLowerCase();
  if (led.includes(a)) console.log("LEDGER DUP", i + 1, a);
  seen.push(a);
  if (/[—–]/.test(JSON.stringify(q))) console.log("DASH", i + 1);
});
console.log(c, qs.length, "dups", seen.filter((x, i) => seen.indexOf(x) !== i));
for (let b = 0; b < 6; b++) console.log("set", b + 1, qs.slice(b*10, b*10+10).map((q) => q.weeks.length > 1 ? "X" : q.weeks[0]).join(""));
