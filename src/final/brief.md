# Final Mock Exam: drafting brief (read fully)

You are drafting questions for Dr. Renae Azziz's cumulative "Final Mock Exam" (100 questions) for SGU Term 4 Systems 4 FCM (veterinary). Four drafters work in parallel, one per module. Slide accuracy matters most. Do not ask questions; decide reasonably and report.

Command hygiene: the user is offline and cannot answer permission prompts. Use only plain commands inside /home/claude, /mnt/user-data, /tmp, and the skill directory (ls, cat, cp, mkdir, node, python3, grep, sed, pdftotext, pdftoppm). No find across /, no process killing, no sudo, curl, or network. Prefer the Read tool for viewing files.

## Rules
1. Read the question-writing rules in /root/.claude/skills/synced/37fbfba3-4cf7-4050-b730-28ac780c89c8_8dc8d613-02ec-4dd4-8e7e-54617ef4448a/weekly-study-set/SKILL.md ("Question-writing rules" and "Module Practice Exam" sections).
2. STAY ON THE SLIDES. Every correct answer, every reasoning step in a stem, and every reason a distractor fails must be stated on the slides. Do not test unclear slides (garbled tables, numbers without context, unanswered polls, word clouds, blank activities, unlabeled images or ECG strips) or known slide conflicts (see each week's speaker-note flags in /home/claude/wN/*.js and /home/claude/flags.md). Distractors come from other slide content so the feedback is explainable from slides. Do not copy slide cases or polls; write new cases. Cross-module items: each linking step must be stated on the slides of each week used.
3. HARD: every item needs at least two reasoning steps (for example: interpret findings, then choose management). Options: five short noun phrases from one domain; correct option never the longest; no "all/none of the above", no "NOT" stems; Half-Truth or Common Misconception distractors.
4. NO REPEATS: /home/claude/final/ledger.json lists all 1,290 earlier questions (weekly sets and module exams) with week, lecture, correct answer, stem snippet. Never reuse a correct answer, a case, or the same concept tested with the same construct. Read the relevant weeks' set1.js, set2.js, exam1.js and the module bank (/home/claude/mN/bank.js) to see what was tested.
5. Style: NO em dashes or en dashes anywhere (use commas, periods, semicolons, parentheses, colons). Use "clinical signs", not "symptoms". Lab values with reference intervals.
6. Feedback: "why" is 2-3 sentences tying stem clues to the answer and citing the slide fact (name the week and lecture for cross-module items). Each of the 4 "wrong" entries is one sentence: why tempting and why it fails here.

## Sources
Slide text: /home/claude/wN/txt for N = 1..15 (read the lectures you test in full; render image-only tables with pdftoppm from "/mnt/user-data/uploads/T4/MODULE X/WEEK N/" if needed). Week 1-3 slide text may also be in /home/claude/w1/txt, w2/txt, w3/txt.

## Output format
Write /home/claude/final/qM.js (M = your module number) as:
module.exports = [
  { id: "M3-01", lec: "W8: Arrhythmias", weeks: [8], mods: [3],
    stem: "...", options: ["correct", "d1", "d2", "d3", "d4"],  // correct FIRST
    why: "...", wrong: ["why d1 fails", "why d2 fails", "why d3 fails", "why d4 fails"],
    disc: "Cardiorespiratory", species: "Dog", type: "Next step",
    flags: "None" },
  ...
];
For cross-module items: lec like "Integration: W8 + W1", weeks lists both weeks, mods lists both modules.
disc must be one of: Anesthesia, Surgery, Imaging, Clinical pathology, Infectious disease, Oncology, Cardiorespiratory, Dermatology, Ophthalmology, Public health and pharmacology.
species one of: Dog, Cat, Horse, Cattle, Small ruminant, Pig, Camelid, Multiple.
type one of: Diagnosis, Next step, Mechanism, Interpretation, Management, Prevention, Calculation.
flags: "None", or supplied values / anything a faculty member should confirm.

Self-check before finishing: write a small node script that loads your file and confirms count, 5 unique options, 4 wrong entries, correct option not the longest, no dashes, no correct answer in ledger.json (case-insensitive), no duplicate correct answers within your file. Fix until clean.

## Report
Concise: file path, counts by week/lecture/disc/species/type, the cross-module items, any flags.
