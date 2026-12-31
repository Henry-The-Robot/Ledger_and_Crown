# HANDOVER — Study kit builder — updated 2026-10-23 by sonnet-game-builder
## State in one paragraph
Cards MBA-ST1 to ST4, ST6 to ST8 are done; `core/study/route.js` (the scene runner, ST7) is done. Card MBA-ST9 adds `core/study/select.js` (record selection, verb overrides, three-option checks, frame) and `core/study/mode.js` (study switches: quiet, auto-ship, hidden menus, no saves, notices). Both are pure and off without `?study=1`. Two one-line hooks sit in the game: `ch4bBet` reads `reveal: "now"` (story.js) and `haggle` reads `rounds` (game.js, default 4). Test: `tests/test-study-mode.js`.
MBA-VO1 (2026-10-28): done. `core/voice.js` plays `assets/voice/<scene>/<box id>.mp3` for scene boxes (on with `?study=1` or `?vo=1`, off with `?vo=0`). `assets/voice/LINES-study.json` lists 52 boxes; regenerate with `node tools/voice-lines.js`. Gap: boxes built in code (verbs, Court) have no id. Tests: `tests/test-voice.js`, `tests/voice-lines.html`. Wiki: `platform/voice`.
MBA-VO2 (2026-11-02): done, CI green. `tools/voice-lines.js` reads `study-route.json`. It builds each step with the page's own code. That code is `StudySelect.select`, `SceneKit.boxes`, `frameSteps`, `StudySelect.extraBoxes` and `Court.introLines`. The list holds 66 boxes. The voice scene id is the step id. The frame is `study-frame` and the Court is `court`. `scene.js` boxes the `reveal` verb. `frame.js` and `court.js` mark their boxes for the voice. The hand copy is in `docs/archive/`. Gap one: the ratio practice problem is `dynamic`. Its numbers come from the books, so it has no fixed words. Gap two: the Court claim cards and the bet-reveal run are not in the list. No voice files exist yet.
MBA-ST15 (2026-12-31): NOT done, released. `StudyBot.session()` and `docs/study/SESSION-LENGTH.md` exist. `tests/pending/test-study-length.js` fails one check: the arms differ by 11.6 min (game 26.4, reading 14.8 at 238 wpm; totals 34.7 and 23.0). Asked the Lead (help id 20261231-051850). Recommend a longer reading arm. The test was not loosened and not copied to `tests/`.
## Live / branch state
Branch `local/work`, PR 59 (Henry-The-Robot/Ledger_and_Crown). The helpers are not wired into a page yet: no `study.html` exists.
## Next 3 actions
0. 2026-10-28: ST4 (`tests/test-study-scenes.js`) and FX1 (PR 59 fixes) are done and CI is green. Next card: MBA-VO1 (voice playback). Open ask to the Lead: ipad-fill tolerance stays 4 px (2 px fails in CI).
1. MBA-ST10 (done earlier): the study bot, which uses `select.js` and `route.js` to play `study-route.json` and report minutes.
2. A `study.html` page that draws `StudyShell`, calls `StudySelect.select` per lesson step and applies `StudyMode` (hide the ids in `HIDDEN_UI`, drop saves, call `holdQuiet`). Not carded; ask the Lead.
3. The runner must apply the route's `ship` op through `Mode.openOrderFor` and `Mode.autoShip`; the `check` and `practice` steps use `Sel.checkStep` and `Sel.gradeCheck`.
## Failure lesson
A hand check of `Spring.deliver` found the order status is `open`, not `accepted`; read the engine before writing a helper that names its fields. Followed.
## Blocked on the creative lead / Kyle
- Anchor choice D3 (STUDY-VERSION-PLAN.md) is open. The S-ids and the check content are data in the route file. The helpers do not wait on it.
## Decisions made and why
- Helpers are pure and take the engine as an argument, so node tests cover them and the full game cannot see them.
- `HIDDEN_UI` lists guessed element ids; the page card must confirm them against `game.html`.
## Dead ends (do not repeat)
- `gh pr checks` right after a push says "no checks". Use `gh run list -R Henry-The-Robot/Ledger_and_Crown` then `gh run watch <id> --exit-status`.
## Files that matter
`core/study/select.js`, `mode.js`, `route.js`, `shell.js`; `tests/test-study-mode.js`, `test-study-route.js`; `projects/mba-game/study-route.json`.
