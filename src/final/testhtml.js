// Extract data and scoring logic from the HTML and verify with node
const fs = require("fs"), vm = require("vm");
const html = fs.readFileSync("Final Mock Exam.html", "utf8");
const js = html.match(/<script>([\s\S]*)<\/script>/)[1];
const part = js.slice(0, js.indexOf("var S = {"));
const ctx = {}; vm.createContext(ctx); vm.runInContext(part + ";this.QS=QS;this.score=score;", ctx);
const { qs } = require("./exam.js");
let bad = 0;
if (ctx.QS.length !== 100) { bad++; console.log("count", ctx.QS.length); }
ctx.QS.forEach((q, i) => { if (q.options[q.correct] !== qs[i].options[qs[i].correct] || q.stem !== qs[i].stem) { bad++; console.log("mismatch", i + 1); } if (Object.keys(q.wrong).length !== 4 || q.wrong[q.correct] !== undefined) { bad++; console.log("wrong map", i + 1); } });
const all = ctx.score(ctx.QS.map((q) => q.correct));
const none = ctx.score(ctx.QS.map(() => null));
const half = ctx.score(ctx.QS.map((q, i) => (i % 2 ? q.correct : (q.correct + 1) % 5)));
console.log("perfect", all.total, "none", none.total, "half", half.total, "cross", all.cross, "modules", JSON.stringify(all.byModule));
console.log("disc", Object.keys(all.byDisc).length, "species", JSON.stringify(all.bySpecies));
if (all.total !== 100 || none.total !== 0 || half.total !== 50) bad++;
// full syntax check of whole script with a stub DOM
const el = () => ({ classList: { toggle() {}, add() {}, remove() {} }, set textContent(v) {}, set innerHTML(v) {}, onclick: null });
const dom = { getElementById: el, querySelectorAll: () => [] };
const ctx2 = { document: dom, window: { localStorage: { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); } }, scrollTo() {} }, setInterval: () => 1, clearInterval() {}, alert() {}, confirm: () => true };
vm.createContext(ctx2); vm.runInContext(js, ctx2); console.log("full script ran with localStorage throwing: ok");
console.log(bad ? "FAIL " + bad : "HTML CHECKS PASS");
