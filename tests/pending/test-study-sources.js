// MBA-ST13 (Lead 12-30, from QC on MBA-ST12): the study content is proven against sources that live IN this repo, so CI runs every check.
// Written before the build: it fails until content/study/clep/ holds the sources and tools/study-content.js reads them.
// Run: node tests/test-study-sources.js
const fs = require("fs"), path = require("path"), os = require("os");
let fail = 0; const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); if (!c) fail++; };
let ROOT = __dirname; while (!fs.existsSync(path.join(ROOT, "game.html"))) ROOT = path.dirname(ROOT); // runs from tests/pending/ or tests/
const SRC = path.join(ROOT, "content", "study", "clep"), R = p => path.join(ROOT, p);
const has = f => fs.existsSync(path.join(SRC, f));

ok(has("items.json") && has("reading.md"), "content/study/clep/ holds items.json and reading.md (copied from the curriculum project)");
let Conv = null; try { Conv = require(R("tools/study-content.js")); } catch (e) {}
ok(!!Conv && path.resolve(Conv.SRC) === path.resolve(SRC), "tools/study-content.js reads the in-repo sources (Conv.SRC = content/study/clep)");

if (has("items.json") && Conv) {
  const json = JSON.parse(fs.readFileSync(path.join(SRC, "items.json"), "utf8"));
  const Items = require(R("core/study/items-clep.js")), byId = {}; json.items.forEach(i => byId[i.id] = i);
  // 1. No drift, no skip: the shipped files equal a fresh conversion
  const fresh = Conv.build();
  for (const name of Object.keys(fresh)) ok(fs.readFileSync(path.join(Conv.OUT, name), "utf8") === fresh[name], name + " equals a fresh conversion (runs in CI)");
  // 2. Key table: every form of every shipped item carries its source item's key
  let bad = [];
  Items.items.forEach(it => ["A", "B", "C"].forEach(f => { const x = it.forms[f], src = byId[x.source];
    const letters = ["A", "B", "C", "D", "E"].filter(l => src && src.options[l] !== undefined);
    if (!src || x.stem !== src.stem || x.answer !== letters.indexOf(src.key)) bad.push(x.source || it.id + f); }));
  ok(bad.length === 0, "every shipped item's stem and key match items.json (" + (bad.length ? "bad: " + bad.join(", ") : Items.items.length * 3 + " forms checked") + ")");
  // 3. Failure case that really mutates: change one key in a temp copy of the source, convert it, and the result must differ
  const mut = JSON.parse(JSON.stringify(json)), first = mut.items[0], other = ["A", "B", "C", "D", "E"].find(l => l !== first.key && first.options[l] !== undefined);
  first.key = other;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "st13-")); fs.writeFileSync(path.join(tmp, "items.json"), JSON.stringify(mut));
  const shipped = fs.readFileSync(path.join(Conv.OUT, "items-clep.js"), "utf8"), mutated = Conv.convertItems(JSON.parse(fs.readFileSync(path.join(tmp, "items.json"), "utf8")));
  ok(JSON.stringify(mutated.items) !== JSON.stringify(Items.items) && shipped.indexOf(JSON.stringify(mutated.items[0].forms[first.form].answer)) >= 0, "a one-key change in a source copy changes the conversion (the drift check can fail)");
  // 4. The left-out items are a recorded decision
  const doc = path.join(ROOT, "docs", "study", "CONTENT.md");
  ok(fs.existsSync(doc) && /30 of 34/.test(fs.readFileSync(doc, "utf8")), "docs/study/CONTENT.md records that the page uses 30 of 34 items, and why");
}
console.log(fail ? fail + " FAILED" : "all passed");
process.exit(fail ? 1 : 0);
