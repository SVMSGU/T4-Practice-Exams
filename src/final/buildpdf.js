const fs = require("fs");
const D = require("docx");
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType, Footer, PageNumber, BorderStyle, PageBreak, HeadingLevel } = D;
const { qs } = require("./exam.js");
const { isX, keyName, MODS, DISC, SPEC } = require("./labels.js");
const L = ["A", "B", "C", "D", "E"];
const FONT = "Cambria", NAVY = "1F3A5F", TEAL = "3C7A89", MUTED = "5B6770", LINE = "C9D6DE", TINT = "EAF2F5";
const FOOT = "Question design framework by Dr. R. Azziz, Board Review Strategist, SGU SVM";
const W = 12240 - 2 * 1080; // content width (0.75 in margins)

const styles = {
  default: { document: { run: { font: FONT, size: 24, color: "2B2B2B" }, paragraph: { spacing: { after: 80 } } } },
  paragraphStyles: [
    { id: "Title", name: "Title", basedOn: "Normal", run: { font: FONT, size: 44, bold: true, color: NAVY }, paragraph: { spacing: { before: 0, after: 160 }, keepNext: true } },
    { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 34, bold: true, color: NAVY }, paragraph: { spacing: { before: 120, after: 160 }, keepNext: true, outlineLevel: 0 } },
    { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 28, bold: true, color: NAVY }, paragraph: { spacing: { before: 240, after: 100 }, keepNext: true, outlineLevel: 1 } },
  ],
};
const footer = () => ({ default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.LEFT, tabStops: [{ type: "right", position: W }], children: [new TextRun({ text: FOOT, size: 24, color: MUTED }), new TextRun({ text: "\tPage ", size: 24, color: MUTED }), new TextRun({ children: [PageNumber.CURRENT], size: 24, color: MUTED })] })] }) });
const page = { size: { width: 12240, height: 15840 }, margin: { top: 1080, bottom: 1080, left: 1080, right: 1080, footer: 500 } };
const P = (text, o = {}) => new Paragraph({ ...o, children: Array.isArray(text) ? text : [new TextRun({ text, ...(o.run || {}) })] });
const H1 = (t, brk) => new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: !!brk, children: [new TextRun(t)] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(t)] });
const border = { style: BorderStyle.SINGLE, size: 4, color: LINE };
const borders = { top: border, bottom: border, left: border, right: border };
function table(widths, head, rows) {
  const cell = (t, w, h, opts = {}) => new TableCell({ borders, width: { size: w, type: WidthType.DXA }, shading: h ? { type: ShadingType.CLEAR, color: "auto", fill: NAVY } : undefined, margins: { top: 50, bottom: 50, left: 100, right: 100 },
    children: [new Paragraph({ spacing: { after: 0 }, keepLines: true, children: [new TextRun({ text: String(t), bold: h || opts.bold, color: h ? "FFFFFF" : opts.color, italics: opts.italic })] })] });
  return new Table({ width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA }, columnWidths: widths,
    rows: [new TableRow({ tableHeader: true, cantSplit: true, children: head.map((t, i) => cell(t, widths[i], true)) }),
      ...rows.map((r) => new TableRow({ cantSplit: true, children: r.map((c, i) => (typeof c === "object" ? cell(c.t, widths[i], false, c) : cell(c, widths[i], false))) }))] });
}
const nums = (f) => qs.map((q, i) => (f(q) ? i + 1 : 0)).filter(Boolean);

// ---------- Exam ----------
const ex = [];
ex.push(P("Systems 4 Final Mock Exam", { style: "Title" }));
ex.push(P("100 Questions Across Modules 1-4", { run: { size: 30, color: TEAL } }));
ex.push(P("About 2 hours: 4 blocks of 25, 30 minutes each", { run: { italics: true, color: MUTED }, spacing: { after: 300 } }));
ex.push(H2("Before You Start"));
[["Close your notes. ", "This exam covers all four modules (Weeks 1-15), with every question new. The point is to find out what you know right now."],
 ["Allow 30 minutes per block. ", "There are 4 blocks of 25 questions. Set a 30-minute timer for each block, about 2 hours in all."],
 ["Record every answer. ", "Write the letter for each question on the answer sheet on the last page."],
 ["Star changed answers. ", "Put a star next to any answer you change, so you can see later whether changing helped."],
 ["Expect cross-module questions. ", "Some questions combine material from two modules."],
 ["Score yourself afterward. ", "Use the separate Answer Key, which has score tables by module, discipline, and species and an explanation for every question."]]
  .forEach((s, i) => ex.push(P([new TextRun({ text: `${i + 1}. `, bold: true, color: NAVY }), new TextRun({ text: s[0], bold: true, color: NAVY }), new TextRun(s[1])], { spacing: { after: 160 }, indent: { left: 360, hanging: 360 } })));
for (let b = 0; b < 4; b++) {
  ex.push(H1(`Block ${b + 1} of 4: Questions ${b * 25 + 1}-${b * 25 + 25}`, true));
  ex.push(P(b === 0 ? "Start a 30-minute timer. Answer from the stem first, then choose one letter." : "Reset your timer for 30 minutes. Record your answers and star any you change.", { run: { italics: true, color: MUTED }, spacing: { after: 200 } }));
  const none = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
  const nb = { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none };
  const rows = [];
  for (let i = b * 25; i < b * 25 + 25; i++) {
    const q = qs[i];
    const kids = [P([new TextRun({ text: `${i + 1}. `, bold: true, color: NAVY }), new TextRun(q.stem)], { spacing: { before: 120, after: 100 } })];
    q.options.forEach((o, j) => kids.push(P([new TextRun({ text: `${L[j]}.  `, bold: true, color: NAVY }), new TextRun(o)], { indent: { left: 720, hanging: 360 }, spacing: { after: j < 4 ? 30 : 160 } })));
    rows.push(new TableRow({ cantSplit: true, children: [new TableCell({ borders: { top: none, bottom: none, left: none, right: none }, width: { size: W, type: WidthType.DXA }, margins: { top: 0, bottom: 0, left: 0, right: 0 }, children: kids })] }));
  }
  ex.push(new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [W], borders: nb, rows }));
}
ex.push(H1("Answer Sheet", true));
ex.push(P("Write one letter per question. Star any answer you change.", { run: { italics: true, color: MUTED }, spacing: { after: 160 } }));
{
  const cw = [700, 1820], widths = [].concat(cw, cw, cw, cw);
  const rows = [];
  for (let r = 0; r < 25; r++) {
    const cells = [];
    for (let c = 0; c < 4; c++) {
      const n = c * 25 + r + 1;
      cells.push(new TableCell({ borders, width: { size: 700, type: WidthType.DXA }, margins: { top: 40, bottom: 40, left: 80, right: 80 }, children: [new Paragraph({ spacing: { after: 0 }, children: [new TextRun({ text: `${n}.`, bold: true, color: NAVY })] })] }));
      cells.push(new TableCell({ borders, width: { size: 1820, type: WidthType.DXA }, children: [new Paragraph({ spacing: { after: 0 }, children: [] })] }));
    }
    rows.push(new TableRow({ cantSplit: true, height: { value: 500, rule: "atLeast" }, children: cells }));
  }
  ex.push(new Table({ width: { size: widths.reduce((a, b) => a + b), type: WidthType.DXA }, columnWidths: widths, rows }));
}
const meta = { creator: "Dr. Renae Azziz", lastModifiedBy: "Dr. Renae Azziz", description: "Board-style practice questions", styles };
const exam = new Document({ ...meta, title: "Systems 4 Final Mock Exam", sections: [{ properties: { page }, footers: footer(), children: ex }] });

// ---------- Answer key ----------
const k = [];
k.push(P("Systems 4 Final Mock Exam: Answer Key", { style: "Title" }));
k.push(P("Answers, score tables, and an explanation for every question. Cross-module questions are labeled with both modules (for example, M3+M1 W9+W1).", { run: { color: MUTED }, spacing: { after: 200 } }));
k.push(H2("Answer Table"));
k.push(table([700, 950, 3630, 4800], ["Q", "Letter", "Correct option", "Module and lecture"],
  qs.map((q, i) => [{ t: i + 1, bold: true, color: NAVY }, { t: L[q.correct], bold: true }, q.options[q.correct], { t: isX(q) ? `Integration ${keyName(q)}` : `M${q.mods[0]} ${q.lec}`, color: MUTED }])));
const sc = (rows) => rows.map((r) => [{ t: r[0], bold: true }, r[1].join(", "), { t: `____ / ${r[1].length}`, bold: true, color: NAVY }]);
k.push(H1("Score Tables", true));
k.push(H2("Score by Module"));
k.push(P("Cross-module questions count toward both modules they draw on, so the module rows add up to more than 100.", { run: { italics: true, color: MUTED } }));
k.push(table([3000, 5380, 1700], ["Module", "Questions", "Score"], [...sc([1, 2, 3, 4].map((m) => [MODS[m], nums((q) => q.mods.includes(m))])), [{ t: "Total", bold: true, color: NAVY }, { t: "Each question counted once", italic: true, color: MUTED }, { t: "____ / 100", bold: true, color: NAVY }]]));
k.push(H2("Score by Discipline"));
k.push(table([3000, 5380, 1700], ["Discipline", "Questions", "Score"], sc(DISC.map((d) => [d, nums((q) => q.disc === d)]))));
k.push(H2("Score by Species"));
k.push(table([2400, 5980, 1700], ["Species", "Questions", "Score"], sc(SPEC.filter((s) => qs.some((q) => q.species === s)).map((s) => [s, nums((q) => q.species === s)]))));
k.push(H2(`Cross-Module Questions (____ / ${qs.filter(isX).length})`));
k.push(table([900, 4980, 2700, 1500], ["Q", "Weeks", "Modules", "Right?"], qs.map((q, i) => ({ q, i })).filter(({ q }) => isX(q)).map(({ q, i }) => [{ t: i + 1, bold: true, color: NAVY }, q.lec.replace("Integration: ", ""), q.mods.map((m) => "Module " + m).join(" + "), ""])));
k.push(P("Start with your lowest module and lowest discipline, then Brain Dump the lecture with the most \"didn't know it\" misses.", { run: { italics: true, color: NAVY }, spacing: { before: 200 } }));
k.push(H1("Explanations", true));
qs.forEach((q, i) => {
  k.push(P([new TextRun({ text: `Question ${i + 1}: ${L[q.correct]}. ${q.options[q.correct]}`, bold: true, color: NAVY, size: 26 })], { keepNext: true, keepLines: true, spacing: { before: 280, after: 40 } }));
  k.push(P([new TextRun({ text: `${q.lec}  |  ${q.disc}  |  ${q.species}`, italics: true, color: MUTED })], { keepNext: true, keepLines: true, spacing: { after: 60 } }));
  k.push(P([new TextRun({ text: "Why: ", bold: true, color: NAVY }), new TextRun(q.why)], { keepNext: true, keepLines: true, spacing: { after: 80 } }));
  const others = [0, 1, 2, 3, 4].filter((j) => j !== q.correct);
  others.forEach((j, n) => k.push(P([new TextRun({ text: `${L[j]}. ${q.options[j]}: `, bold: true }), new TextRun(q.wrong[j])], { keepNext: n < 3, keepLines: true, indent: { left: 360 }, spacing: { after: 50 } })));
});
const key = new Document({ ...meta, title: "Systems 4 Final Mock Exam Answer Key", sections: [{ properties: { page }, footers: footer(), children: k }] });

Promise.all([Packer.toBuffer(exam).then((b) => fs.writeFileSync("exam.docx", b)), Packer.toBuffer(key).then((b) => fs.writeFileSync("key.docx", b))]).then(() => console.log("docx written"));
