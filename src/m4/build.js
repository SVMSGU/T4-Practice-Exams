const lib = require("./lib");
const { C, F, L, tb } = lib;
const { qs } = require("./exam.js");
const N = qs.length;
const pres = lib.newPres("Module 4 Systems 4 SSI: Module Practice Exam");
const isX = (q) => q.weeks.length > 1;
const pill = (q) => isX(q) ? "Integration: " + q.weeks.map((w) => "W" + w).join(" + ") : q.lec;
const SHORT = { "Equine Respiratory Conditions": "Equine resp", "CV and Respiratory Toxins": "Toxins", "Focal-to-Multifocal Alopecia": "Focal alopecia", "Pruritic Diseases Part I": "Pruritus I", "Pruritic Diseases Part II": "Pruritus II", "Erosive and Crusting Dermatoses": "Erosive", "CBL The Itchy Pet Sessions 1-2": "CBL itchy 1-2", "Alopecia": "Alopecia", "Otitis Externa and Media/Interna": "Otitis", "Nodular Diseases": "Nodular", "Feline Dermatoses": "Feline derm", "Butts, Paws, and Others": "Butts, paws", "CBL Red Eye and Itchy Pet 3-4": "CBL eye, itchy", "Eye Exam and Ocular Pharmacology": "Eye exam", "Diseases of the Eyelids": "Eyelids", "Conjunctiva and Lacrimal System": "Conjunctiva", "Disorders of the Lens": "Lens", "Corneal Injury and Disease": "Cornea", "Large Animal Eye Exam and Surgery": "LA eye surgery", "Equine Dermatology": "Equine derm", "Farm Animal Dermatology": "Farm derm", "Equine Wounds and Skin Conditions": "Equine wounds", "CBL Eye Cases and Woody the Alpaca": "CBL eye cases", "Diseases of the Uvea": "Uvea", "Glaucoma": "Glaucoma", "Posterior Segment": "Post. segment", "Ocular Signs of Systemic Disease": "OMSD", "Large Animal Eye Disease": "LA eye disease", "Investigating Vision Loss": "Vision loss" };
const lname = (s) => s.split(": ")[1];
const keyName = (q) => isX(q) ? q.weeks.map((w) => "W" + w).join("+") + " Integr." : q.lec.split(":")[0] + " " + SHORT[lname(q.lec)];

lib.titleSlide(pres, "Module 4 Systems 4 SSI", "Module Practice Exam (60 Questions)",
  "PREP Perform step, built from the Systems 4 SSI Weeks 12-15 lecture slides",
  ["6 sets of 10, no feedback until the end", "About 75 minutes; set a timer", "Answer key, score by week and lecture, and full feedback follow"]);

// Instructions
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, "Before You Start");
  const steps = [
    ["Close your notes", "This exam covers Weeks 12, 13, 14, and 15, with every question new. The point is to find out what you know right now."],
    ["Time yourself", "Allow about 75 minutes, or roughly 12 minutes per set of 10 questions."],
    ["Record every answer", "Write the letter for each question on paper or the answer sheet on the next slide."],
    ["Mark changed answers", "Put a star next to any answer you change, so you can see later whether changing helped."],
    ["Expect integration", "Some questions combine material from two weeks. Do not peek; feedback starts after Question 60."],
  ];
  steps.forEach((st, i) => {
    const y = 1.35 + i * 1.07;
    lib.circle(pres, s, 0.7, y + 0.1, String(i + 1), C.BERRY, C.WHITE, 0.55, 20);
    s.addText(st[0], tb({ x: 1.5, y, w: 10.8, h: 0.42, fontSize: 22, bold: true, color: C.BERRY }));
    s.addText(st[1], tb({ x: 1.5, y: y + 0.42, w: 10.8, h: 0.45, fontSize: 18, color: C.INK }));
  });
}
// Answer sheet
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, "Answer Sheet");
  const rows = [];
  for (let r = 0; r < 10; r++) {
    const row = [];
    for (let c = 0; c < 6; c++) { const n = c * 10 + r + 1; row.push({ text: `${n}.`, options: { bold: true, color: C.BERRY } }, { text: "", options: {} }); }
    rows.push(row);
  }
  s.addTable(rows, { x: 0.6, y: 1.3, w: 12.1, colW: [0.72, 1.297, 0.72, 1.297, 0.72, 1.297, 0.72, 1.297, 0.72, 1.297, 0.72, 1.297], rowH: 0.5, fontFace: F, fontSize: 16, color: C.INK, border: { type: "solid", pt: 1, color: C.LINE }, valign: "middle", margin: [0.03, 0.06, 0.03, 0.06] });
}

for (let b = 0; b < 6; b++) {
  lib.divider(pres, `Set ${b + 1} of 6: Questions ${b * 10 + 1}-${b * 10 + 10}`, b === 0
    ? "Start your timer. Answer from the stem first, then choose one letter. No feedback until all 60 are done."
    : "Keep going. Record your answers and mark any you change.");
  for (let i = b * 10; i < b * 10 + 10; i++) {
    const s = lib.questionSlide(pres, `Question ${i + 1}`, { ...qs[i] }, false);
  }
}

lib.divider(pres, "Stop: Answers Follow", "Finish all 60 before you advance. Next: the answer key, your score by week and by lecture, and feedback on every question.");

// Answer key (3 slides)
for (let p = 0; p < 3; p++) {
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, `Answer Key (${p + 1} of 3)`);
  const head = ["Q", "Answer", "Week and lecture"].map((t) => ({ text: t, options: { bold: true, color: C.WHITE, fill: { color: C.BERRY } } }));
  const mk = (i) => [{ text: String(i + 1), options: { bold: true, color: C.BERRY } }, { text: `${L[qs[i].correct]}. ${qs[i].options[qs[i].correct]}`, options: { color: C.INK } }, { text: keyName(qs[i]), options: { color: C.MUTED } }];
  const left = [head], right = [head];
  for (let i = p * 20; i < p * 20 + 10; i++) left.push(mk(i));
  for (let i = p * 20 + 10; i < p * 20 + 20; i++) right.push(mk(i));
  const opt = (x) => ({ x, y: 1.25, w: 5.95, colW: [0.5, 3.4, 2.05], rowH: 0.47, fontFace: F, fontSize: 16, border: { type: "solid", pt: 1, color: C.LINE }, valign: "middle", margin: [0.02, 0.08, 0.02, 0.08] });
  s.addTable(left, opt(0.6));
  s.addTable(right, opt(6.75));
}

// Score by week (integration items count toward each week they draw on)
const hdr = (cols) => cols.map((t) => ({ text: t, options: { bold: true, color: C.WHITE, fill: { color: C.BERRY } } }));
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, "Your Score by Week");
  const rows = [hdr(["Week", "Questions", "Score"])];
  [12, 13, 14, 15].forEach((w) => {
    const nums = qs.map((q, i) => (q.weeks.includes(w) ? i + 1 : 0)).filter(Boolean);
    rows.push([{ text: `Week ${w}`, options: { bold: true, color: C.INK } }, { text: nums.join(", "), options: { color: C.INK } }, { text: `____ / ${nums.length}`, options: { color: C.BERRY, bold: true } }]);
  });
  rows.push([{ text: "Total", options: { bold: true, color: C.BERRY } }, { text: "Each question counted once", options: { color: C.MUTED, italic: true } }, { text: `____ / ${N}`, options: { bold: true, color: C.BERRY } }]);
  s.addTable(rows, { x: 0.6, y: 1.25, w: 12.1, colW: [1.6, 8.6, 1.9], fontFace: F, fontSize: 16, border: { type: "solid", pt: 1, color: C.LINE }, valign: "middle", margin: [0.06, 0.1, 0.06, 0.1] });
  s.addText("Integration questions appear under every week they draw on, so the week rows add up to more than 60. Start your review with the week that has the lowest percentage.", tb({ x: 0.6, y: 5.75, w: 12.1, h: 0.9, fontSize: 17, italic: true, color: C.BERRY, valign: "middle" }));
}
// Score by lecture, one slide per week
[12, 13, 14, 15].forEach((w) => {
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, `Your Score by Lecture: Week ${w}`);
  const lecs = [];
  qs.forEach((q, i) => { if (isX(q) || q.weeks[0] !== w) return; let e = lecs.find((x) => x.lec === q.lec); if (!e) { e = { lec: q.lec, nums: [] }; lecs.push(e); } e.nums.push(i + 1); });
  lecs.sort((a, b) => a.lec.localeCompare(b.lec));
  const xs = qs.map((q, i) => (isX(q) && q.weeks.includes(w) ? i + 1 : 0)).filter(Boolean);
  const rows = [hdr(["Lecture", "Questions", "Score"])];
  lecs.forEach((e) => rows.push([{ text: lname(e.lec), options: { color: C.INK } }, { text: e.nums.join(", "), options: { color: C.INK } }, { text: `____ / ${e.nums.length}`, options: { color: C.BERRY, bold: true } }]));
  rows.push([{ text: "Integration questions", options: { color: C.INK, italic: true } }, { text: xs.join(", "), options: { color: C.INK } }, { text: `____ / ${xs.length}`, options: { color: C.BERRY, bold: true } }]);
  s.addTable(rows, { x: 0.6, y: 1.25, w: 12.1, colW: [6.2, 4.0, 1.9], rowH: 0.46, fontFace: F, fontSize: 16, border: { type: "solid", pt: 1, color: C.LINE }, valign: "middle", margin: [0.02, 0.1, 0.02, 0.1] });
});

lib.divider(pres, "Feedback on Every Question", "For each miss, write a one-line reason before you read the explanation: didn't know it, misread it, or changed my answer.");

qs.forEach((d, i) => {
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, `Question ${i + 1}: Answer ${L[d.correct]}`, { w: 7.0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.75, y: 0.47, w: 4.95, h: 0.5, rectRadius: 0.12, fill: { color: C.TINT }, line: { color: C.TINT } });
  s.addText(pill(d), tb({ x: 7.85, y: 0.47, w: 4.75, h: 0.5, fontSize: 16, color: C.BERRY, align: "center", valign: "middle" }));
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.25, w: 12.1, h: 2.75, rectRadius: 0.1, fill: { color: C.TINT }, line: { color: C.BERRY, width: 2 } });
  lib.circle(pres, s, 0.85, 1.42, L[d.correct], C.BERRY, C.WHITE);
  s.addText(d.options[d.correct], tb({ x: 1.5, y: 1.38, w: 10.9, h: 0.52, fontSize: 20, bold: true, color: C.BERRY, valign: "middle" }));
  s.addText(d.why, tb({ x: 0.85, y: 2.0, w: 11.6, h: 1.92, fontSize: 17, color: C.INK, valign: "top" }));
  [0, 1, 2, 3, 4].filter((k) => k !== d.correct).forEach((idx, k) => {
    const col = k % 2, row = Math.floor(k / 2);
    const x = 0.6 + col * 6.15, y = 4.15 + row * 1.37;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 5.95, h: 1.25, rectRadius: 0.08, fill: { color: C.WHITE }, line: { color: C.LINE, width: 1 } });
    s.addText([{ text: `${L[idx]}. ${d.options[idx]}: `, options: { bold: true, color: C.BERRY } }, { text: d.wrong[idx], options: { color: C.INK } }],
      tb({ x: x + 0.15, y: y + 0.08, w: 5.65, h: 1.09, fontSize: 16, valign: "top" }));
  });
  s.addNotes(`Source: ${d.lec}\nWeeks: ${d.weeks.join(", ")}\nFaculty flags: ${d.flags}`);
});

// Miss analysis
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  lib.title(pres, s, "Group Your Misses, Then Fix Them");
  const cols = [
    ["Didn't know it", "Brain Dump the lecture where these misses cluster (start with your lowest-scoring week), then retest it with Run Socratic."],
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
  s.addText("Start with the week with the lowest score, then Brain Dump the lecture with the most \"didn't know it\" misses.", tb({ x: 0.6, y: 5.35, w: 12.1, h: 0.9, fontSize: 20, italic: true, color: C.BERRY, valign: "middle" }));
}

pres.writeFile({ fileName: "moduleraw.pptx" }).then(() => console.log("written"));
