const lib = require("./lib");
const { C, F, L, tb } = lib;
const { qs } = require("./exam.js");
const { isX, keyName, pill, MODS, DISC, SPEC } = require("./labels.js");
const N = qs.length;
const pres = lib.newPres("Systems 4 Final Mock Exam");

lib.titleSlide(pres, "Systems 4 Final Mock Exam", "100 Questions Across Modules 1-4",
  "About 2 hours: 4 blocks of 25, 30 minutes each",
  ["Cumulative: Weeks 1-15, built from the Systems 4 FCM, IIO, CVR, and SSI lecture slides", "No feedback until all 100 are done", "Answer key, score tables, and full feedback follow"]);

// Instructions
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, "Before You Start");
  const steps = [
    ["Close your notes", "This exam covers all four modules, with every question new. The point is to find out what you know right now."],
    ["Allow 30 minutes per block", "There are 4 blocks of 25 questions. Set a 30-minute timer for each block, about 2 hours in all."],
    ["Record every answer", "Write the letter for each question on paper or the answer sheet on the next slide."],
    ["Star changed answers", "Put a star next to any answer you change, so you can see later whether changing helped."],
    ["Expect cross-module questions", "Some questions combine material from two modules. Do not peek; feedback starts after Question 100."],
  ];
  steps.forEach((st, i) => {
    const y = 1.35 + i * 1.07;
    lib.circle(pres, s, 0.7, y + 0.1, String(i + 1), C.BERRY, C.WHITE, 0.55, 20);
    s.addText(st[0], tb({ x: 1.5, y, w: 10.8, h: 0.42, fontSize: 22, bold: true, color: C.BERRY }));
    s.addText(st[1], tb({ x: 1.5, y: y + 0.42, w: 10.8, h: 0.45, fontSize: 18, color: C.INK }));
  });
}
// Answer sheet: 10 rows by 10 columns
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, "Answer Sheet");
  const rows = [];
  for (let r = 0; r < 10; r++) {
    const row = [];
    for (let c = 0; c < 10; c++) { const n = c * 10 + r + 1; row.push({ text: `${n}.`, options: { bold: true, color: C.BERRY } }, { text: "", options: {} }); }
    rows.push(row);
  }
  const colW = []; for (let c = 0; c < 10; c++) colW.push(0.6, 0.61);
  s.addTable(rows, { x: 0.6, y: 1.3, w: 12.1, colW, rowH: 0.52, fontFace: F, fontSize: 16, color: C.INK, border: { type: "solid", pt: 1, color: C.LINE }, valign: "middle", margin: [0.02, 0.04, 0.02, 0.04] });
}

for (let b = 0; b < 4; b++) {
  lib.divider(pres, `Block ${b + 1} of 4: Questions ${b * 25 + 1}-${b * 25 + 25}`, b === 0
    ? "Start a 30-minute timer. Answer from the stem first, then choose one letter. No feedback until all 100 are done."
    : "Reset your timer for 30 minutes. Record your answers and star any you change.");
  for (let i = b * 25; i < b * 25 + 25; i++) lib.questionSlide(pres, `Question ${i + 1}`, { ...qs[i] }, false);
}

lib.divider(pres, "Stop: Answers Follow", "Finish all 100 before you advance. Next: the answer key, your score by module, discipline, and species, and feedback on every question.");

// Answer key (4 slides of 25)
const hdr = (cols) => cols.map((t) => ({ text: t, options: { bold: true, color: C.WHITE, fill: { color: C.BERRY } } }));
for (let p = 0; p < 4; p++) {
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, `Answer Key (${p + 1} of 4): Questions ${p * 25 + 1}-${p * 25 + 25}`);
  const head = hdr(["Q", "Answer", "Module and lecture"]);
  const mk = (i) => [{ text: String(i + 1), options: { bold: true, color: C.BERRY } }, { text: `${L[qs[i].correct]}. ${qs[i].options[qs[i].correct]}`, options: { color: C.INK } }, { text: keyName(qs[i]), options: { color: C.MUTED } }];
  const left = [head], right = [head];
  for (let i = p * 25; i < p * 25 + 13; i++) left.push(mk(i));
  for (let i = p * 25 + 13; i < p * 25 + 25; i++) right.push(mk(i));
  const opt = (x) => ({ x, y: 1.2, w: 5.95, colW: [0.55, 3.2, 2.2], rowH: 0.375, fontFace: F, fontSize: 14, border: { type: "solid", pt: 1, color: C.LINE }, valign: "middle", margin: [0.01, 0.06, 0.01, 0.06] });
  s.addTable(left, opt(0.6));
  s.addTable(right, opt(6.75));
}

const nums = (f) => qs.map((q, i) => (f(q) ? i + 1 : 0)).filter(Boolean);
const scoreTable = (s, rows, colW, fontSize = 14, rowH) => s.addTable(rows, { x: 0.6, y: 1.2, w: 12.1, colW, rowH, fontFace: F, fontSize, border: { type: "solid", pt: 1, color: C.LINE }, valign: "middle", margin: [0.03, 0.1, 0.03, 0.1] });
const row = (label, list, italic) => [{ text: label, options: { bold: !italic, italic: !!italic, color: C.INK } }, { text: list.join(", "), options: { color: C.INK } }, { text: `____ / ${list.length}`, options: { color: C.BERRY, bold: true } }];

// Score by module (integration items count toward both modules)
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, "Your Score by Module");
  const rows = [hdr(["Module", "Questions", "Score"])];
  [1, 2, 3, 4].forEach((m) => rows.push(row(MODS[m], nums((q) => q.mods.includes(m)))));
  rows.push([{ text: "Total", options: { bold: true, color: C.BERRY } }, { text: "Each question counted once", options: { color: C.MUTED, italic: true } }, { text: `____ / ${N}`, options: { bold: true, color: C.BERRY } }]);
  scoreTable(s, rows, [2.9, 7.3, 1.9], 16, 0.75);
  s.addText("Cross-module questions appear under both modules they draw on, so the module rows add up to more than 100. Start your review with the module that has the lowest percentage.", tb({ x: 0.6, y: 5.8, w: 12.1, h: 0.9, fontSize: 17, italic: true, color: C.BERRY, valign: "middle" }));
}
// Score by discipline
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, "Your Score by Discipline");
  const rows = [hdr(["Discipline", "Questions", "Score"])];
  DISC.forEach((d) => rows.push(row(d, nums((q) => q.disc === d))));
  scoreTable(s, rows, [3.4, 6.8, 1.9], 16, 0.46);
}
// Score by species
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, "Your Score by Species");
  const rows = [hdr(["Species", "Questions", "Score"])];
  SPEC.filter((sp) => qs.some((q) => q.species === sp)).forEach((sp) => rows.push(row(sp, nums((q) => q.species === sp))));
  scoreTable(s, rows, [2.4, 7.8, 1.9], 16, 0.55);
}
// Cross-module items
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  const xs = qs.map((q, i) => ({ q, i })).filter(({ q }) => isX(q));
  lib.title(pres, s, `Your Score on Cross-Module Questions: ____ / ${xs.length}`);
  const head = hdr(["Q", "Weeks", "Modules", "Right?"]);
  const mk = ({ q, i }) => [{ text: String(i + 1), options: { bold: true, color: C.BERRY } }, { text: q.lec.replace("Integration: ", ""), options: { color: C.INK } }, { text: q.mods.map((m) => "M" + m).join(" + "), options: { color: C.INK } }, { text: "", options: {} }];
  const half = Math.ceil(xs.length / 2);
  const opt = (x) => ({ x, y: 1.2, w: 5.95, colW: [0.6, 2.75, 1.5, 1.1], rowH: 0.4, fontFace: F, fontSize: 14, border: { type: "solid", pt: 1, color: C.LINE }, valign: "middle", margin: [0.02, 0.08, 0.02, 0.08] });
  s.addTable([head, ...xs.slice(0, half).map(mk)], opt(0.6));
  s.addTable([head, ...xs.slice(half).map(mk)], opt(6.75));
}

lib.divider(pres, "Feedback on Every Question", "For each miss, write a one-line reason before you read the explanation: didn't know it, misread it, or changed my answer.");

qs.forEach((d, i) => {
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, `Question ${i + 1}: Answer ${L[d.correct]}`, { w: 6.0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.8, y: 0.47, w: 5.9, h: 0.5, rectRadius: 0.12, fill: { color: C.TINT }, line: { color: C.TINT } });
  s.addText(pill(d), tb({ x: 6.9, y: 0.47, w: 5.7, h: 0.5, fontSize: 16, color: C.BERRY, align: "center", valign: "middle" }));
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.22, w: 12.1, h: 2.55, rectRadius: 0.1, fill: { color: C.TINT }, line: { color: C.BERRY, width: 2 } });
  lib.circle(pres, s, 0.85, 1.36, L[d.correct], C.BERRY, C.WHITE);
  s.addText(d.options[d.correct], tb({ x: 1.5, y: 1.33, w: 10.9, h: 0.52, fontSize: 20, bold: true, color: C.BERRY, valign: "middle" }));
  s.addText(d.why, tb({ x: 0.85, y: 1.92, w: 11.6, h: 1.78, fontSize: 16, color: C.INK, valign: "top" }));
  [0, 1, 2, 3, 4].filter((k) => k !== d.correct).forEach((idx, k) => {
    const col = k % 2, rw = Math.floor(k / 2);
    const x = 0.6 + col * 6.15, y = 3.9 + rw * 1.5;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 5.95, h: 1.4, rectRadius: 0.08, fill: { color: C.WHITE }, line: { color: C.LINE, width: 1 } });
    s.addText([{ text: `${L[idx]}. ${d.options[idx]}: `, options: { bold: true, color: C.BERRY } }, { text: d.wrong[idx], options: { color: C.INK } }],
      tb({ x: x + 0.15, y: y + 0.07, w: 5.65, h: 1.26, fontSize: 15, valign: "top" }));
  });
  s.addNotes(`Source: ${d.lec}\nWeeks: ${d.weeks.join(", ")} (Module${d.mods.length > 1 ? "s" : ""} ${d.mods.join(" and ")})\nDiscipline: ${d.disc}\nSpecies: ${d.species}\nType: ${d.type}\nFaculty flags: ${d.flags}\nItem ID: ${d.id}`);
});

// Miss analysis
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, "Group Your Misses, Then Fix Them");
  const cols = [
    ["Didn't know it", "Brain Dump the lecture where these misses cluster (start with your lowest-scoring module), then retest it with Run Socratic."],
    ["Misread it", "Read the last line (the lead-in) first, then read the case looking for the clues it asks about."],
    ["Changed my answer", "Keep your first answer unless something in the case proves it wrong."],
  ];
  cols.forEach((c, i) => {
    const x = 0.6 + i * 4.1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.4, w: 3.85, h: 3.6, rectRadius: 0.12, fill: { color: i === 0 ? C.TINT : C.WHITE }, line: { color: C.LINE, width: 1.25 } });
    lib.circle(pres, s, x + 0.25, 1.6, String(i + 1), C.BERRY, C.WHITE, 0.55, 20);
    s.addText(c[0], tb({ x: x + 0.95, y: 1.6, w: 2.75, h: 0.55, fontSize: 22, bold: true, color: C.BERRY, valign: "middle" }));
    s.addText(c[1], tb({ x: x + 0.25, y: 2.4, w: 3.4, h: 2.4, fontSize: 18, color: C.INK, valign: "top" }));
  });
  s.addText("Start with your lowest module and lowest discipline, then Brain Dump the lecture with the most \"didn't know it\" misses.", tb({ x: 0.6, y: 5.35, w: 12.1, h: 0.9, fontSize: 20, italic: true, color: C.BERRY, valign: "middle" }));
}

pres.writeFile({ fileName: "finalraw.pptx" }).then(() => console.log("written"));
