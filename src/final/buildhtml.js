const fs = require("fs");
const { qs } = require("./exam.js");
const data = qs.map((q) => ({ stem: q.stem, options: q.options, correct: q.correct, why: q.why, wrong: q.wrong, lec: q.lec, weeks: q.weeks, mods: q.mods, disc: q.disc, species: q.species, type: q.type }));
const json = JSON.stringify(data).replace(/</g, "\\u003c").split(String.fromCharCode(0x2028)).join("\\u2028").split(String.fromCharCode(0x2029)).join("\\u2029");
const out = fs.readFileSync("template.html", "utf8").replace("__DATA__", () => json);
fs.writeFileSync("Final Mock Exam.html", out);
console.log("bytes", out.length, "dashes", (out.match(/[–—]/g) || []).length, "http", (out.match(/https?:|@import|<link|src=/g) || []).length);
