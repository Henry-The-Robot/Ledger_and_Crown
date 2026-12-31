// MBA-ST15 (Lead 12-30, from QC on MBA-ST12): the whole study session is measured, not just the game slice.
// Written before the build: it fails until StudyBot.session() exists and docs/study/SESSION-LENGTH.md records its numbers.
// Run: node tests/test-study-length.js
const fs = require("fs"), path = require("path");
let fail = 0; const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); if (!c) fail++; };
let ROOT = __dirname; while (!fs.existsSync(path.join(ROOT, "game.html"))) ROOT = path.dirname(ROOT); // runs from tests/pending/ or tests/
const Bot = require(path.join(ROOT, "core", "study", "bot.js"));
ok(typeof Bot.session === "function", "StudyBot.session() exists");
if (typeof Bot.session === "function") {
  const s = Bot.session(); // modeled minutes: { screening, game, reading, post, totalGame, totalReading }
  ["screening", "game", "reading", "post", "totalGame", "totalReading"].forEach(k => ok(typeof s[k] === "number" && s[k] > 0, k + " is a positive number of minutes"));
  ok(s.game >= 20 && s.game <= 30, `the game arm plays 20-30 minutes (modeled ${s.game && s.game.toFixed(1)})`);
  ok(Math.abs(s.totalGame - (s.screening + s.game + s.post)) < 0.05 && Math.abs(s.totalReading - (s.screening + s.reading + s.post)) < 0.05, "totals add up");
  ok(Math.abs(s.reading - s.game) <= 5, "the reading arm is within 5 minutes of the game arm (matched time on task)");
  const doc = path.join(ROOT, "docs", "study", "SESSION-LENGTH.md");
  const text = fs.existsSync(doc) ? fs.readFileSync(doc, "utf8") : "";
  ok(!!text, "docs/study/SESSION-LENGTH.md exists");
  ok(text.indexOf(s.totalGame.toFixed(1)) >= 0 && text.indexOf(s.totalReading.toFixed(1)) >= 0, "the doc states both modeled totals as session() reports them");
}
console.log(fail ? fail + " FAILED" : "all passed");
process.exit(fail ? 1 : 0);
