// usage: node ledger.js 4 5 6 7  -> ledger.json of all weekly answers
const path = require("path"); const out = [];
for (const w of process.argv.slice(2)) {
  const d = `/home/claude/w${w}`;
  for (const f of ["set1.js", "set2.js"]) {
    try { require(path.join(d, f)).forEach((q) => out.push({ w: +w, src: f, lec: (q.topic || "").split(":")[0], ans: q.options[q.correct], stem: q.stem.slice(0, 110) })); } catch (e) { console.log("skip", d, f, e.message); }
  }
  try { const m = require(path.join(d, "exam1.js")); (m.qs || m).forEach((q) => out.push({ w: +w, src: "exam", lec: q.lec, ans: q.options[q.correct], stem: q.stem.slice(0, 110) })); } catch (e) { console.log("skip exam", d, e.message); }
}
require("fs").writeFileSync("ledger.json", JSON.stringify(out, null, 1));
console.log(out.length, "entries");
