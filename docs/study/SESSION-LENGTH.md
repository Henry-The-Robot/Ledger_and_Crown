# Study session length (modeled)

Source: `StudyBot.session()` in `core/study/bot.js`. Run `node tests/test-study-length.js`.
All numbers are modeled minutes, not measured with people.

| Part | Minutes |
|---|---|
| Screening (form A, 10 items) | 4.1 |
| Game arm (the route, 13 steps) | 26.4 |
| Reading arm: text (3,523 words, read at 238 wpm; the done button unlocks at 10) | 14.8 |
| Reading arm: practice (12 worked items, with solutions) | 7.7 |
| Reading arm, total | 22.5 |
| Post-test (form B, 10 items) | 4.1 |
| **Total, game arm** | **34.7** |
| **Total, reading arm** | **30.7** |

## How each part is modeled
- Test item: stem and options read at 238 wpm, plus 1.5 s to tap and 15 s to decide (the bot's `RATES`).
- Game arm: `StudyBot.play()` on `study-route.json` and the real lesson records.
- Reading arm: the longer of the reading time and the 10-minute unlock in `core/study/reading.js`, plus the practice time.
- Practice items (card MBA-ST16, Lead decision 2026-12-31): the reading arm answers 12 worked practice items after the text, one at a time. Each answer shows its solution. They are not scored. This is an active control: both arms practice with feedback, so time on task matches, not only clock time.
- Practice time per item: stem and options at 238 wpm, plus 1.5 s to tap and 15 s to decide (the bot's `RATES`), plus the solution words at 238 wpm.
- Reading rate: 238 wpm, adult silent reading of non-fiction. Source: Brysbaert (2019), J. Memory and Language 109, 104047. [Certain]
- No rate was tuned to make the arms match.

## Result against the plan
- The game arm is inside 20-30 minutes: 26.4. Pass.
- The arms differ by 4.0 minutes (reading 22.5, game 26.4). The plan allows 5. Pass. Before the practice items the difference was 11.6.
- Sensitivity of the reading rate (practice included): at 150 wpm the reading arm is 32.7 minutes (difference 6.3). At 200 wpm it is 25.8 (difference 0.6).
- The 150 wpm case is a slow reader and is outside the 5-minute limit. The study does not tune the rate to fit.
