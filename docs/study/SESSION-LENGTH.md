# Study session length (modeled)

Source: `StudyBot.session()` in `core/study/bot.js`. Run `node tests/test-study-length.js`.
All numbers are modeled minutes, not measured with people.

| Part | Minutes |
|---|---|
| Screening (form A, 10 items) | 4.1 |
| Game arm (the route, 13 steps) | 26.4 |
| Reading arm (3,523 words, read at 238 wpm; the done button unlocks at 10) | 14.8 |
| Post-test (form B, 10 items) | 4.1 |
| **Total, game arm** | **34.7** |
| **Total, reading arm** | **23.0** |

## How each part is modeled
- Test item: stem and options read at 238 wpm, plus 1.5 s to tap and 15 s to decide (the bot's `RATES`).
- Game arm: `StudyBot.play()` on `study-route.json` and the real lesson records.
- Reading arm: the longer of the reading time and the 10-minute unlock in `core/study/reading.js`.
- Reading rate: 238 wpm, adult silent reading of non-fiction. Source: Brysbaert (2019), J. Memory and Language 109, 104047. [Certain]
- No rate was tuned to make the arms match.

## Result against the plan
- The game arm is inside 20-30 minutes: 26.4. Pass.
- The arms differ by 11.6 minutes. The plan allows 5. **Fail.** The reading arm is too short.
- Sensitivity: at 150 wpm the reading arm is 23.5 minutes (difference 2.9). At 200 wpm it is 17.6 (difference 8.8).
- Open: the Lead decides how to match time on task (a longer unlock floor, or practice items in the reading arm). Asked 2026-12-30.
