# Final Mock Exam: independent review brief (read fully)

You are an independent reviewer. You did not write these questions. Your job is to verify each item against the lecture slides and fix problems, for Dr. Renae Azziz's cumulative Final Mock Exam (SGU Term 4 Systems 4 FCM, veterinary).

Command hygiene: the user is offline and cannot answer permission prompts. Use only plain commands inside /home/claude, /mnt/user-data, /tmp (ls, cat, cp, node, python3, grep, sed, pdftotext, pdftoppm). No find across /, no process killing, no sudo, curl, or network. Prefer the Read tool for viewing files.

## Read first
- /home/claude/final/brief.md (the drafting rules and the file format).
- Question-writing rules in /root/.claude/skills/synced/37fbfba3-4cf7-4050-b730-28ac780c89c8_8dc8d613-02ec-4dd4-8e7e-54617ef4448a/weekly-study-set/SKILL.md.

## For EVERY item in your assigned files
1. Find the slide text that supports the correct answer (grep /home/claude/wN/txt). Confirm the answer is correct and stated on the slides.
2. Confirm each reasoning step in the stem rests on slide facts (cross-module items: each link on the slides of each week named).
3. Confirm each distractor is clearly wrong for this case and that its "wrong" sentence is supported by the slides. Make sure no distractor is also defensibly correct.
4. Confirm the "why" text and any numbers match the slides exactly (doses, cutoffs, times).
5. Check the item is not testing an unclear slide or a known conflict (see /home/claude/flags.md and the item's flags).
6. Check form: one construct, findings not conclusions in the stem, five short parallel noun-phrase options, correct option not the longest, no "symptoms", no em or en dashes, at least two reasoning steps.
7. Check species and disc tags are sensible.

## Fix policy
- If an item has a fixable problem, edit it in place (keep id, keep correct-first order, keep format). Prefer minimal changes.
- If an item cannot be made fully slide-based, replace it with a new item on the same lecture (or the same module pair for cross-module items) that is fully slide-based, and check that its correct answer is not in /home/claude/final/ledger.json (case-insensitive) and not used elsewhere in /home/claude/final/q1.js..q4.js.
- Update the item's flags to list only what remains for faculty (supplied values, notes).
- After editing, rerun a validation script: count unchanged, 5 unique options, 4 wrong entries, correct not longest, no dashes, no ledger or cross-file duplicate answers.

## Report (concise)
For each file: number verified with no change, list of items changed (id + one line why), any replacements, remaining faculty flags.
