# Study content (CLEP slice)

## Sources
- `content/study/clep/items.json` and `content/study/clep/reading.md` are copies of the curriculum project's files.
- Origin: `knowledge/mba/study/clep-fa-slice/` in the Agent System. Do not edit the copies. Copy a new version over them.
- `content/study/clep/practice.json` is NOT a copy. It holds the 12 practice items written in this repo (card MBA-ST16). See "Practice items" below.
- `node tools/study-content.js` converts them into `core/study/items-clep.js`, `core/study/reading-clep.js` and `core/study/practice-clep.js`.
- `node tools/study-content.js --check` exits 1 if a shipped file differs from a fresh conversion.
- `tests/test-study-sources.js` and `tests/test-study-content.js` run this check in CI.

## 30 of 34 items
- The source bank holds 34 items. The study page uses 30.
- Forms B and C each hold a second item for concepts S3 and S10. Form A has only one for each.
- The pre-test and the post-test must compare the same concepts on every form. So the page keeps the first item of each concept per form.
- The four extra items (a second S3 and a second S10 on forms B and C) are left out on purpose.
- Result: 10 concepts × 3 forms = 30 items.

## Practice items (reading arm)
- 12 new multiple-choice items, ids P-01 to P-12, at least one for each concept S1 to S10. Five options and one key, as in `items.json`.
- Written fresh from the reading and OpenStax Principles of Accounting, Volume 1 (CC BY-NC-SA 4.0). The file names this in `source`.
- No item copies or lightly edits a test item from forms A, B or C. No item uses a test item's numbers. `tests/test-study-practice.js` checks both.
- The reading page shows them after the text, one at a time. The learner answers, then the worked solution shows. They are not scored.
- Each answer is one `outcome` row in the log, with scene `practice-P-nn`. Analysis must leave these rows out of the game arm's decision counts.
- The Lead reads every practice item before merge.
