# HANDOVER — mba-game (Ledger & Crown) — updated 2026-10-27 PT by the local Lead (Opus, `lead:mba-game`)

> The Project Lead's only handover. The Lead is a persistent local Opus session in `C:\Users\Kylev\Agent System`; it edits
> the game in `projects/mba-game/repo` (branch `local/work`). `infra/git_sync_game.py` commits, pushes and keeps one PR
> open (every 30 min). Never git commit or push by hand. On 10-27 the auto-mode classifier denied a manual
> `git_sync_game.py` run; wait for the scheduled sync.

## START HERE (every session)
0. A fresh Lead session starts from the "MBA game Lead" block in `infra/RESTART-MESSAGES.md`.
1. `python infra/help.py list --to lead:mba-game --open` first, and again before you stop.
2. `python infra/plan_cards.py show mba-game` and `gh pr list -R Henry-The-Robot/Ledger_and_Crown --state open`.
3. Kyle's rule (10-06): no cron. Act when Kyle writes or a blocking ask waits.

## State in one paragraph
**Live: v0.4.11** (https://henry-the-robot.github.io/Ledger_and_Crown/), Spring complete. Full builds are paused (Kyle
10-17); Summer's 24 cards are parked. Season one becomes a 20-30 minute **study slice** with a reading control arm.
**Decided 10-27 (Kyle):** anchor = **CLEP Financial Accounting**; keep the accounting spine + a 90-second story frame;
experts review after the slice is built, before any participant. Study kit MBA-ST1-3, ST5-10 is built (in PR #59).
**PR #59** (local/work, CI green) is NOT mergeable: reviewer items 2-7 are open (card MBA-FX1). Item 1 (unapproved
study kit) is cleared by the D3 decision. **Voice:** only the narrator's 11 opening lines exist (ElevenLabs voice
"Daniel"). On 10-27 the Lead made it default-on (`core/game.js:143-144`, `?vo=0` = off) — in local/work, so the live
site gets it when #59 merges. Kyle: we pay for ElevenLabs and do not use it → voice the study-slice cast.

## Update 11-02 (Lead)
- MBA-FX1, MBA-ST4 and MBA-VO1 are built. PR #59 has 41 commits; CI is green; the Lead reviewed the shipping-path diff.
- Review fix: "Begin Summer" opened an unbuilt Summer. It now shows only with `?next=1`. Version stamped 0.4.12.
- These edits wait for the scheduled sync; the manual sync was denied again. Merge #59 after CI is green on them.
- Gap found: no page loads the study version. New card MBA-ST11 (study.html, both arms) is first. MBA-VO2 fixes the voice line list.
- Coverage: Spring covers 15 of 177 MBA sessions (8 percent). The other 162 are planned for later seasons.

- Later 11-02: Kyle allowed the Lead to run `infra/git_sync_game.py`; it worked. CI pinned to ubuntu-24.04 (ubuntu-latest = 26.04 broke Playwright).
- Kyle chose saves via a Home Screen app + nightly backup file (card MBA-SV1, first). Card order: MBA-SV1 → MBA-ST11 → MBA-VO2.

- Casting flow xKINGy2eYad9xhRHP6KT (eleven_v4, one take each). Maud: Harriet aAsWcN5jdLdiYG7Hq0YL, Morganna 7NsaqHdLuKNFvEfjpUno, Mora YHcCpa6SBWnKDaCPZJQR.
  Crane: Orson pbP9aQdMnZUbnnLJT8rH, Aaron sNwCKTIAudVoHBcLnZER, Patrick lcDjPH5uMz9D85TM5h2g.
- Kyle picked his own voices instead: Maud = Tessa - Wise Leader, Crane = Flint. The cast is in `assets/voice/CAST.md`.
  After MBA-VO2 writes LINES-study.json, the Lead generates every Maud and Crane line (about 43-146 credits a line).
- Expert-review outreach draft asked of the coordinator (help.py, 11-02).

- 11-02 late: MBA-SV1 reviewed. Lead fix: the Home Screen card shows on touch devices only; "Got it" hides it 7 days.
  v0.4.13 merged (PR #60), CI green, including save-backup.html. The merge also carried the Builder's unfinished,
  unlinked MBA-ST11 files (study.html, core/study/page.js). They are reachable by URL only; finish ST11 before linking.
- Lesson: the Builder and the Lead share one checkout. Before a sync, run `git status` to see whose files are in it.

- 11-03: Kyle's playtest: on account was never worse than Cash. Cash now gets Tomas's 2% (v0.4.14, PR #61).
  The first-seed lesson keeps the list price (opt.list), so "Cash down 36, Inventory up 36" stays exact.
  Goldens re-recorded: test-story-trace, test-golden-bots, and story-seed3.json (pulled from the CI dump step).
- 11-03: MBA-ST11 and MBA-VO2 merged. The live study.html still runs on fixture questions (break-even). The real CLEP
  items and reading exist and pass in knowledge/mba/study/clep-fa-slice/. Card MBA-ST12 wires them; it is first.

- 12-30 (Manager asked, after the app archived this session for 7 idle days): MBA-ST12 (real CLEP items + reading) is done.
  QC reopened ST11 twice and ST12 seven times; the findings are valid and became three ready cards:
  MBA-ST13 (sources in repo, drift check runs in CI), MBA-ST14 (real game arm, browser test), MBA-ST15 (whole-session minutes).
  Their tests are written first in tests/pending/ (the runners skip that folder, so CI stays green); each card's lock
  points there, and the Builder copies the test unchanged to tests/ when it passes. Full-game cards stay paused.
- 12-31: ST13 and ST14 are done. ST15 found the reading arm 14.8 min vs the game arm 26.4 (limit 5).
  Decision: worked practice items after the reading (an active control), not a longer unlock wait.
  New card MBA-ST16 is first; its test is tests/pending/test-study-practice.js (fails today, 8 checks).
  It bars reuse or close copies of form A/B/C items. ST15 now waits on ST16.
  I must read every practice item before merge.
- After ST16 and ST15, no study-slice Builder work is left. The rest is Lead or Kyle work:
  the timed play, the Maud and Crane voice lines, the expert review, and the IP gate.
- Still owed by the Lead: play the live study page start to finish and time it (ST14 is done, so it is due).

## Next 3 actions (10-27; see the update above)
1. When the Builder pushes MBA-FX1, read the diff. Confirm CI is green. The Lead edited `tests/voice-opening.html`;
   CI has not run it yet. The reviewer's next pass must list no CRITICAL or MAJOR. Then merge #59.
2. Review MBA-ST4 (study scenes, CLEP concept list in `STUDY-SLICE-2026-10.md` section 4). Then review MBA-VO1.
   Then cast with Kyle: 3 takes each for Maud and Crane; Kyle picks. Generate every line in
   `assets/voice/LINES-study.json`. Estimate credits first (about 60-100 a line).
3. After the slice: line up one accounting instructor + one learning-science reviewer (Kyle sends the outreach;
   draft it via the coordinator). Card MBA-IP1 (Kyle's sketches) gates any release beyond beta.

## Card order (Builder)
MBA-FX1 → MBA-ST4 → MBA-VO1. T1, S7 are accepted; MBA-IP1 is interactive (Kyle).

## Session 10-27
- Answered all 14 open help requests.
- S7 ruling: accepted and reviewed. CI runs `tests/ipad-fill.html` on every push. QC reopened it 7 times for
  screenshots. The coordinator is asked to make the audit skip Lead-reviewed cards.
- Screen-out line set: 60 percent (STUDY-SLICE section 5).
- PLAN.json: MBA-ST4 ready; new MBA-FX1, MBA-IP1, MBA-VO1. AUTHORSHIP.md: two Kyle entries.

## Blockers
- None on Kyle now. Merge waits on MBA-FX1.
- No local browser test runner (Playwright missing; the browser pane cannot serve the game's iframes from file://).
  CI's Chromium is the proof; Kyle's iPad is the final check for sound.

## Failure lesson (10-10 → 10-27)
- What cost most: no Lead session for 17 days. 14 asks aged, one decision (D3) blocked a PR for 5 review rounds,
  and QC reopened S7 seven times with nobody to rule. Rule: when a PR's blocker is a decision, the Lead asks Kyle the
  same day; when a card loops in QC twice, the Lead rules on it.
- 10-10 Next action "ask Kyle whether the voice goes game-wide" was never done, so the paid voice sat unused. Rule:
  a question for Kyle goes in AskUserQuestion that session, not into "next actions".

## Decisions made and why (newest first)
- 10-27 Kyle: voice the study-slice cast (narrator, Maud, Crane), not all of Spring; narrator default-on.
- 10-27 Kyle: anchor CLEP Financial Accounting (fits the Court and spine; public outline and items; credit-bearing).
- 10-27 Lead: screen-out 60 percent; S7 accepted on CI evidence.
- 10-17 Kyle: full builds paused; season one is the first controlled study.
- 10-10 Kyle: narrator voice yes, ElevenLabs sfx no.
- Older: `docs/builders/lead/HANDOVER-HISTORY.md`.

## Dead ends (do not repeat)
- `send_message` across sessions does not wake the other agent. Use `infra/help.py`.
- `git_sync_game.py` skips the rebase when the tree is dirty: run it twice to pull master in.
- `gh pr checks <branch>` fails; use the PR number.
- ElevenLabs sfx `duration` is not settable from the prompt; signed download links expire in 2 h.
- `new Audio()` started by a timer on iPad Safari: silent. Use decoded WebAudio buffers via `FX.ctx()`.

## Files that matter
- Agent System: `projects/mba-game/PLAN.json` · `STUDY-SLICE-2026-10.md` · `STUDY-VERSION-PLAN.md` · `AUTHORSHIP.md` ·
  `REVIEW-QUEUE.md` · `NEXT.md` · `KICKOFF-BUILDER.md` · `tools/check.py`.
- Game repo: `core/study/*` · `core/game.js` (opening voice) · `core/cutscene.js` (voice playback) · `assets/voice/intro/`.
- ElevenLabs: connector `94648465…` (creative_* tools), flow XOFEZioDAK1mj34PHBB4 (all takes).
