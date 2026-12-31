// MBA-ST16 (Lead 12-31, help 20261231-101855): the reading arm gets worked practice items so both arms match time on task.
// Written before the build: it fails until content/study/clep/practice.json exists and the reading arm uses it.
// Practice items must be NEW: they may not reuse or closely copy any test item (forms A, B, C).
// Run: node tests/test-study-practice.js
const fs = require("fs"), path = require("path");
let fail = 0; const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); if (!c) fail++; };
let ROOT = __dirname; while (!fs.existsSync(path.join(ROOT, "game.html"))) ROOT = path.dirname(ROOT); // runs from tests/pending/ or tests/
const read = p => { const f = path.join(ROOT, p); return fs.existsSync(f) ? fs.readFileSync(f, "utf8") : ""; };
const bank = JSON.parse(read("content/study/clep/items.json") || "{\"items\":[]}").items;
const praw = read("content/study/clep/practice.json");
ok(!!praw, "content/study/clep/practice.json exists");
const P = praw ? JSON.parse(praw) : { items: [] }, items = P.items || [];
ok(typeof P.source === "string" && P.source.length > 10, "practice.json names its source (author and license)");
ok(items.length >= 8 && items.length <= 16, `8-16 practice items (found ${items.length})`);
const CONCEPTS = ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8", "S9", "S10"];
ok(CONCEPTS.every(c => items.some(i => i.concept === c)), "every concept S1-S10 has at least one practice item");
const words = s => String(s).toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
const tri = s => { const w = words(s), t = new Set(); for (let k = 0; k + 2 < w.length; k++) t.add(w.slice(k, k + 3).join(" ")); return t; };
const jac = (a, b) => { let n = 0; a.forEach(x => { if (b.has(x)) n++; }); return a.size + b.size - n ? n / (a.size + b.size - n) : 0; };
const nums = s => (String(s).match(/\d[\d,]*/g) || []).map(x => x.replace(/,/g, "")).filter(x => x.length > 1).sort().join("|");
const ids = new Set();
items.forEach(i => {
  const tag = i.id || "(no id)";
  ok(/^P-\d\d$/.test(i.id || "") && !ids.has(i.id), tag + ": id P-nn, unique"); ids.add(i.id);
  ok(CONCEPTS.indexOf(i.concept) >= 0, tag + ": concept is one of S1-S10");
  ok(i.options && ["A", "B", "C", "D", "E"].every(k => typeof i.options[k] === "string") && !!i.options[i.key], tag + ": five options and a key that names one");
  ok(typeof i.solution === "string" && words(i.solution).length >= 12, tag + ": a worked solution of 12+ words (shown as feedback)");
  if (i.calc && i.calc.expr) { let v; try { v = Function("return (" + i.calc.expr + ")")(); } catch (e) { v = NaN; }
    const opt = Number(String(i.options[i.key]).replace(/[,\s]/g, "").replace("−", "-").replace(/[^0-9.\-]/g, ""));
    ok(Math.abs(v - opt) < 0.5, tag + `: calc ${i.calc.expr} = ${v} matches the keyed option`); }
  const t = tri(i.stem), worst = bank.reduce((m, b) => Math.max(m, jac(t, tri(b.stem))), 0);
  ok(worst < 0.25, tag + `: stem is not a close copy of any test item (max trigram overlap ${worst.toFixed(2)} < 0.25)`);
  const n = nums(i.stem), same = n && bank.find(b => nums(b.stem) === n);
  ok(!same, tag + ": does not reuse a test item's numbers" + (same ? " (" + same.id + ")" : ""));
});
// The failing case is real: a lightly edited copy of a test item must be caught by the same check.
const copy = bank[0] ? bank[0].stem.replace(/bike shop/i, "book shop") : "";
ok(!bank[0] || bank.reduce((m, b) => Math.max(m, jac(tri(copy), tri(b.stem))), 0) >= 0.25, "the overlap check catches an edited copy of A-01");
// The reading arm uses the practice items and the session model counts them.
const Bot = require(path.join(ROOT, "core", "study", "bot.js"));
const s = typeof Bot.session === "function" ? Bot.session() : {};
ok(typeof s.practice === "number" && s.practice > 0, "StudyBot.session().practice is a positive number of minutes");
ok(Math.abs(s.reading - s.game) <= 5, `reading arm within 5 minutes of the game arm (reading ${s.reading && s.reading.toFixed(1)}, game ${s.game && s.game.toFixed(1)})`);
const pages = ["core/study/reading.js", "core/study/page.js", "study.html"].map(read).join("\n");
ok(/practice/i.test(pages), "the reading arm's page code loads the practice items");
ok(/practice/i.test(read("docs/study/CONTENT.md")) && /practice/i.test(read("docs/study/SESSION-LENGTH.md")), "CONTENT.md and SESSION-LENGTH.md describe the practice items");
console.log(fail ? fail + " FAILED" : "all passed");
process.exit(fail ? 1 : 0);
