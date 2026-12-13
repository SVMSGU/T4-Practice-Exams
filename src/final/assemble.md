# Final Mock Exam: assembly brief (read fully)

Assemble Dr. Renae Azziz's 100-question cumulative Final Mock Exam (SGU Term 4 Systems 4 FCM, Modules 1-4) from four reviewed question files. Do not change question content except to fix a defect you find (report any change). Do not ask questions.

Command hygiene: the user is offline and cannot answer permission prompts. Use only plain commands inside /home/claude, /mnt/user-data, /tmp (ls, cat, cp, mkdir, node, python3, grep, sed, soffice wrapper, pdftoppm, pdfinfo). No find across /, no process killing, no sudo, curl, or network. Prefer the Read tool for viewing files and images.

## Inputs
- /home/claude/final/q1.js .. q4.js: arrays of items {id, lec, weeks, mods, stem, options (correct FIRST), why, wrong[4], disc, species, type, flags}. Cross-module items have lec "Integration: Wx + Wy" and two mods.
- Template: /home/claude/m2 (bank.js format, order.js, exam.js, check.js, build.js, lib.js, finalize.py, render.sh) builds a proven 60-question Exam Mode deck. Read build.js and lib.js fully and reuse their look (16:9 LAYOUT_WIDE, DARK/LIGHT masters, Cambria, navy and teal palette, letter circles, footer "Question design framework by Dr. R. Azziz, Board Review Strategist, SGU SVM" plus slide number on every slide).
- Skills: pptx (/root/.claude/skills/synced/37fbfba3-4cf7-4050-b730-28ac780c89c8_8dc8d613-02ec-4dd4-8e7e-54617ef4448a/pptx/SKILL.md) and docx (.../docx/SKILL.md). Read them.

## Step 1: order and answer positions (work in /home/claude/final)
- Combine all 100 items. Order them in 4 blocks of 25 with a seeded search: no two consecutive items share a lecture (all integration items share key "INT"); each block has at least 4 single-lecture items from every module and 4 to 6 integration items.
- Answer positions: exactly 20 per letter A-E, never 3 identical letters in a row. Map wrong feedback to letters as in m1/m2 exam.js.
- check script: 100 items, 20 per letter, correct option never the longest, 4 wrong entries, no ADJ, no dashes (U+2013, U+2014) anywhere, no duplicate correct answers, no correct answer in /home/claude/final/ledger.json (case-insensitive).

## Step 2: slide deck "Final Mock Exam.pptx" (Exam Mode, adapted from m2/build.js)
Title slide ("Systems 4 FCM Final Mock Exam", "100 Questions Across Modules 1-4", "About 2 hours: 4 blocks of 25, 30 minutes each"); "Before You Start" instructions (closed notes, 30 minutes per block, record answers, star changed answers, cross-module questions included); answer sheet (100 cells: 10 rows by 10 columns, readable at 16 pt; split over 2 slides if needed); 4 block dividers each followed by 25 question slides (no lecture labels before answers); "Stop: Answers Follow"; answer key (4 slides of 25: Q, answer letter and option, module and lecture short label); score tables: by module (4 rows; integration items count toward both modules; total row out of 100), by discipline (10 rows), by species, and cross-module items; feedback divider; one feedback slide per question (correct answer box + why + four short wrong-option cards, pill shows lecture or "Integration: W8 + W1"); closing "Group Your Misses, Then Fix Them" slide adding "Start with your lowest module and lowest discipline." Speaker notes per question: source lecture(s), discipline, species, type, faculty flags.
Render with a render.sh using unique temp names (/tmp/fxr.*, /tmp/fxrs-*) and inspect EVERY contact sheet (no overflow; long stems fit; key and score tables above footer). Run the pptx validator. Finalize metadata with m2/finalize.py (author and last-modified-by Dr. Renae Azziz, no pptxgen footprint).

## Step 3: interactive HTML "Final Mock Exam.html"
One self-contained file (inline CSS and JS, no external requests, no fonts to download; font-family Cambria, Georgia, serif). Navy and teal palette consistent with the deck. Features: start screen with instructions; 120-minute countdown timer (pause allowed); one question per screen with A-E choices; previous/next; question navigator grid showing answered and flagged; "flag for review"; submit with confirmation; results screen with total score, score by module (integration counts toward both), by discipline, by species, and cross-module; review mode showing each question with the student's answer, the correct answer highlighted, "why" text, and the wrong-option explanation for the option chosen; filter review to "missed only". Keep state in JS variables; if you also use localStorage, wrap every access in try/catch. Mobile friendly. Footer: "Question design framework by Dr. R. Azziz, Board Review Strategist, SGU SVM". No em or en dashes anywhere. Test it: run the HTML's logic with node (extract the data and scoring functions) or a quick headless check, and verify the data count is 100 and every correct index is right.

## Step 4: PDFs (build with docx-js, convert with the docx skill's soffice wrapper)
- "Final Mock Exam.pdf": title page with instructions, then 4 blocks of 25 questions (number, stem, A-E options), then a 100-line answer sheet page. Cambria, body 12 pt minimum, keep each question on one page (keepNext/keepLines), page numbers, footer line as above.
- "Final Mock Exam Answer Key.pdf": answer table (Q, letter, option, module/lecture), the four score tables, then per-question explanations (correct answer, why, each wrong option's reason). Cambria 12 pt minimum.
- Set PDF metadata author to Dr. Renae Azziz; set Creator and Producer to empty or "Dr. Renae Azziz" (use pypdf if available); confirm no "Claude", "pptxgen", "docx" or "LibreOffice" strings remain in metadata. Render pages to images and inspect.

## Output
Save all four final files to /mnt/user-data/outputs/Final Mock Exam/ with exactly these names:
- Final Mock Exam.pptx
- Final Mock Exam.html
- Final Mock Exam.pdf
- Final Mock Exam Answer Key.pdf

## Report (concise)
File paths, check results (letter counts, block composition, module/discipline/species/type distribution), any content fixes you made, and the combined faculty flags list (id + flag) for items whose flags are not "None".
