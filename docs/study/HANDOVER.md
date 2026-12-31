# HANDOVER — study page builder — updated 2026-12-30 by sonnet-game-builder

## State
- MBA-ST13 done: sources in `content/study/clep/`, converter reads them, drift check runs in CI.
- MBA-ST14 done: `core/study/auto.js` (`StudyAuto.run`), `tests/study-real-arm.html` green in CI.
- MBA-ST15 open: `StudyBot.session()` and `SESSION-LENGTH.md` are built. The arm-match check fails.

## Blocked on the Lead
- Arms differ by 11.6 min (game 26.4, reading 14.8; limit 5). Asked in help 20261230-172940.
- When the Lead decides: change the reading arm, re-run `node tests/pending/test-study-length.js`, update `SESSION-LENGTH.md` totals, copy the test unchanged to `tests/test-study-length.js`, then `done`.

## Notes
- Browser tests do not run on this PC (no Playwright). Serve `repo/` with `python -m http.server` and open the test page in the browser pane.
- Do not tune the reading rate to make the arms match.
