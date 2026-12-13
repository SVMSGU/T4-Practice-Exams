// Builds the T4 practice exam pages into /home/claude/t4site
const fs = require("fs"), path = require("path");
const OUT = "/home/claude/t4site";
const tpl = fs.readFileSync(path.join(__dirname, "exam-template.html"), "utf8");

const modOfWeek = (w) => (w <= 3 ? 1 : w <= 7 ? 2 : w <= 11 ? 3 : 4);
const EXAMS = [
  { id: "m1", file: "module-1.html", src: "/home/claude/m1/exam.js", n: 60, minutes: 90, block: 20, final: false,
    title: "Module 1 Practice Exam: Systems 4 FCM",
    intro: "60 questions from Weeks 1-3, built from the Systems 4 FCM lecture slides. 90 minutes: 3 blocks of 20, about 30 minutes each." },
  { id: "m2", file: "module-2.html", src: "/home/claude/m2/exam.js", n: 60, minutes: 90, block: 20, final: false,
    title: "Module 2 Practice Exam: Systems 4 IIO",
    intro: "60 questions from Weeks 4-7, built from the Systems 4 IIO lecture slides. 90 minutes: 3 blocks of 20, about 30 minutes each." },
  { id: "m3", file: "module-3.html", src: "/home/claude/m3/exam.js", n: 60, minutes: 90, block: 20, final: false,
    title: "Module 3 Practice Exam: Systems 4 CVR",
    intro: "60 questions from Weeks 8-11, built from the Systems 4 CVR lecture slides. 90 minutes: 3 blocks of 20, about 30 minutes each." },
  { id: "m4", file: "module-4.html", src: "/home/claude/m4/exam.js", n: 60, minutes: 90, block: 20, final: false,
    title: "Module 4 Practice Exam: Systems 4 SSI",
    intro: "60 questions from Weeks 12-15, built from the Systems 4 SSI lecture slides. 90 minutes: 3 blocks of 20, about 30 minutes each." },
  { id: "final", file: "final.html", src: "/home/claude/final/exam.js", n: 100, minutes: 120, block: 25, final: true,
    title: "Systems 4 Final Mock Exam",
    intro: "100 questions across Modules 1-4 (Weeks 1-15), built from the Systems 4 FCM, IIO, CVR, and SSI lecture slides. 120 minutes: 4 blocks of 25, about 30 minutes each." },
];

const DASH = /[\u2010-\u2015\u2212]/;
function clean(s, where) {
  if (typeof s !== "string") throw new Error("not a string: " + where);
  if (DASH.test(s)) throw new Error("dash in " + where);
  return s;
}

function normalize(q, i, ex) {
  const w = `${ex.id} q${i + 1}`;
  if (!Array.isArray(q.options) || q.options.length !== 5) throw new Error("options " + w);
  if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct > 4) throw new Error("correct " + w);
  const weeks = q.weeks.map(Number);
  const wrong = {};
  q.options.forEach((o, j) => {
    if (j === q.correct) return;
    const r = q.wrong[j] !== undefined ? q.wrong[j] : q.wrong[String(j)];
    wrong[j] = clean(r, w + " wrong " + j);
  });
  const mods = Array.isArray(q.mods) && q.mods.length ? q.mods.map(Number) : [...new Set(weeks.map(modOfWeek))];
  const out = { stem: clean(q.stem, w + " stem"), options: q.options.map((o, j) => clean(o, w + " opt " + j)), correct: q.correct,
    why: clean(q.why, w + " why"), wrong, lec: clean(q.lec, w + " lec"), weeks, mods };
  if (ex.final) { out.disc = q.disc; out.species = q.species; out.type = q.type; }
  return out;
}

function safeJson(v) {
  return JSON.stringify(v).replace(/</g, "\\u003c").split("\u2028").join("\\u2028").split("\u2029").join("\\u2029");
}

const built = [];
for (const ex of EXAMS) {
  const { qs } = require(ex.src);
  if (qs.length !== ex.n) throw new Error(`${ex.id} has ${qs.length} items`);
  const data = qs.map((q, i) => normalize(q, i, ex));
  const cfg = { id: ex.id, title: ex.title, intro: ex.intro, minutes: ex.minutes, block: ex.block, final: ex.final,
    xnote: ex.final ? "Some questions combine material from two modules or weeks. They count toward every week they draw on."
      : "Some questions combine material from two or more weeks. They count toward every week they draw on.",
    submitNote: ex.final ? "You will see your score by week, lecture, module, discipline, and species, then review every question with explanations."
      : "You will see your score by week and by lecture, then review every question with explanations." };
  const html = tpl.split("__TITLE__").join(ex.title).replace("__CONFIG__", () => safeJson(cfg)).replace("__DATA__", () => safeJson(data));
  fs.writeFileSync(path.join(OUT, ex.file), html);
  built.push([ex.file, html.length]);
}
fs.copyFileSync(path.join(__dirname, "index.html"), path.join(OUT, "index.html"));
built.push(["index.html", fs.statSync(path.join(OUT, "index.html")).size]);
built.forEach((b) => console.log(b[0], b[1]));
