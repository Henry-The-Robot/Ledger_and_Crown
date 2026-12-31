# Study content (CLEP slice)

## Sources
- `content/study/clep/items.json` and `content/study/clep/reading.md` are copies of the curriculum project's files.
- Origin: `knowledge/mba/study/clep-fa-slice/` in the Agent System. Do not edit the copies. Copy a new version over them.
- `node tools/study-content.js` converts them into `core/study/items-clep.js` and `core/study/reading-clep.js`.
- `node tools/study-content.js --check` exits 1 if a shipped file differs from a fresh conversion.
- `tests/test-study-sources.js` and `tests/test-study-content.js` run this check in CI.

## 30 of 34 items
- The source bank holds 34 items. The study page uses 30.
- Forms B and C each hold a second item for concepts S3 and S10. Form A has only one for each.
- The pre-test and the post-test must compare the same concepts on every form. So the page keeps the first item of each concept per form.
- The four extra items (a second S3 and a second S10 on forms B and C) are left out on purpose.
- Result: 10 concepts × 3 forms = 30 items.
