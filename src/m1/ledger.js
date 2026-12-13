const out = [];
for (const w of [1, 2, 3]) {
  const d = `/home/claude/w${w}/`;
  for (const f of ["set1.js", "set2.js"]) {
    require(d + f).forEach((q) => out.push({ w, src: f, lec: q.topic.split(":")[0], topic: q.topic, ans: q.options[q.correct], stem: q.stem.slice(0, 110) }));
  }
  const e = require(d + "exam1.js"); const qs = (e.qs || []).concat(require(d + "exam2.js"));
  qs.forEach((q) => out.push({ w, src: "exam", lec: q.lec, topic: q.lec, ans: q.options[q.correct], stem: q.stem.slice(0, 110) }));
}
require("fs").writeFileSync("ledger.json", JSON.stringify(out, null, 1));
console.log(out.length);
out.forEach((o) => console.log(`W${o.w} ${o.src} | ${o.topic.slice(0, 70)} | ${o.ans}`));
