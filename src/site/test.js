const fs = require("fs"), vm = require("vm");
const PAGES = [["module-1.html", "/home/claude/m1/exam.js", 60, 90, "m1"], ["module-2.html", "/home/claude/m2/exam.js", 60, 90, "m2"], ["module-3.html", "/home/claude/m3/exam.js", 60, 90, "m3"], ["module-4.html", "/home/claude/m4/exam.js", 60, 90, "m4"], ["final.html", "/home/claude/final/exam.js", 100, 120, "final"]];
let bad = 0;
const fail = (m) => { bad++; console.log("FAIL", m); };
for (const [file, src, n, mins, id] of PAGES) {
  const html = fs.readFileSync("/home/claude/t4site/" + file, "utf8");
  const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const part = js.slice(0, js.indexOf("var S = {"));
  const ctx = {}; vm.createContext(ctx); vm.runInContext(part + ";this.QS=QS;this.score=score;this.CFG=CFG;this.band=band;this.weekLabel=weekLabel;", ctx);
  const { qs } = require(src);
  const QS = ctx.QS;
  if (QS.length !== n) fail(file + " count " + QS.length);
  if (ctx.CFG.minutes !== mins || ctx.CFG.id !== id) fail(file + " cfg");
  QS.forEach((q, i) => {
    if (!(q.correct >= 0 && q.correct < q.options.length)) fail(file + " correct " + i);
    if (q.options[q.correct] !== qs[i].options[qs[i].correct] || q.stem !== qs[i].stem) fail(file + " mismatch " + (i + 1));
    if (Object.keys(q.wrong).length !== 4 || q.wrong[q.correct] !== undefined) fail(file + " wrong map " + (i + 1));
    q.options.forEach((o, j) => { if (j !== q.correct && !q.wrong[j]) fail(file + " missing reason " + i + "/" + j); });
  });
  const all = ctx.score(QS.map((q) => q.correct));
  const none = ctx.score(QS.map(() => null));
  const half = ctx.score(QS.map((q, i) => (i % 2 ? q.correct : (q.correct + 1) % 5)));
  if (all.pct !== 100 || all.total !== n) fail(file + " perfect");
  if (none.total !== 0 || none.pct !== 0) fail(file + " blank");
  if (half.total !== n / 2 || half.pct !== 50) fail(file + " half");
  // week sums: sum of week n == sum of weeks.length; lecture rows sum to week totals
  const expW = QS.reduce((s, q) => s + q.weeks.length, 0);
  const sumW = all.weeks.reduce((s, w) => s + all.byWeek[w].n, 0);
  if (expW !== sumW) fail(file + " week n sum");
  for (const R of [all, half]) all.weeks.forEach((w) => {
    const L = Object.values(R.byLec[w]);
    if (L.reduce((s, r) => s + r.n, 0) !== R.byWeek[w].n || L.reduce((s, r) => s + r.right, 0) !== R.byWeek[w].right) fail(file + " lec sum w" + w);
  });
  // half: right per week should equal manual count
  const man = {}; QS.forEach((q, i) => q.weeks.forEach((w) => { man[w] = (man[w] || 0) + (i % 2 ? 1 : 0); }));
  all.weeks.forEach((w) => { if (half.byWeek[w].right !== man[w]) fail(file + " half week " + w); });
  if (none.lowWeeks.length !== all.weeks.length || all.lowWeeks.length) fail(file + " lowWeeks");
  if (ctx.band(49) !== "under-50" || ctx.band(50) !== "50-69" || ctx.band(69) !== "50-69" || ctx.band(70) !== "70-84" || ctx.band(85) !== "85-up") fail("band");
  const modSum = all.weeks.map((w) => ctx.weekLabel(w) + " " + all.byWeek[w].n).join(", ");
  console.log(file, "n", QS.length, "perfect", all.total, "blank", none.total, "half", half.total, "integration", all.cross.n);
  console.log("   weeks:", modSum);
  if (id === "final") console.log("   modules", JSON.stringify(all.byModule), "disc", Object.keys(all.byDisc).length, "species", Object.keys(all.bySpecies).length);
  // full script with stub DOM and throwing localStorage
  const el = () => ({ classList: { toggle() {}, add() {}, remove() {} }, set textContent(v) {}, set innerHTML(v) {}, onclick: null });
  const ctx2 = { document: { getElementById: el, querySelectorAll: () => [] }, window: { localStorage: { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); } }, scrollTo() {} }, setInterval: () => 1, clearInterval() {}, alert() {}, confirm: () => true };
  vm.createContext(ctx2); vm.runInContext(js, ctx2);
}
console.log(bad ? "FAILURES " + bad : "ALL LOGIC CHECKS PASS");
