// Study kit — the test driver for the study page (card MBA-ST14). study.html loads this file only when the URL has ?study=1.
// StudyAuto.run({ fast }) plays the page start to the result code the way the study bot does: form A all wrong (so nobody is screened out),
// the route through the REAL game host (core/study/game-host.js, the real game in a frame), form B all right. It writes no saves.
// It resolves { phase, code, steps:[{ id, host:"real" }], decisions, scored }. Tests: tests/study-real-arm.html.
(function (root) {
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  // Do the one thing the game screen is asking for. True if something was done. (Same pump as tests/study-game.html.)
  function pump(w) {
    const d = w.document, panel = d.getElementById("panel"), dlg = d.getElementById("dlg");
    if (d.getElementById("nfok")) { d.getElementById("nfok").click(); return true; }
    const court = d.getElementById("court");
    if (court) { // the Mini-Court: present the first card on each claim, then click through the screens
      const present = court.querySelector('[data-a="present"]:not([disabled])'); if (present) { present.click(); return true; }
      const step = court.querySelector('.ct-btn[data-k]:not([disabled]), .ct-btn[data-a="next"]:not([disabled])'); if (step) { step.click(); return true; }
      const sel = court.querySelector('.ct-card[data-a="sel"]'); if (sel) { sel.click(); return true; }
      return false;
    }
    if (panel && panel.style.display !== "none") {
      const click = id => { const b = d.getElementById(id); if (b) { b.click(); return true; } return false; };
      if (d.getElementById("tlLow") && w.__tl) { d.getElementById("tlLow").value = w.__tl.low; d.getElementById("tlDay").value = w.__tl.day; return click("tlok"); }
      if (click("tlok2") || click("tlok")) return true;
      const pcl = d.querySelector("#panelBody .pclose"); if (pcl) { pcl.click(); return true; }
      if (click("pgok") || click("rnext") || click("pclose")) return true;
      const ins = d.querySelectorAll("#panelBody input.fc"); if (d.getElementById("bok")) { ins.forEach(x => { x.value = x.dataset.ans; }); return click("bok"); }
      if (w.__pick) { const r = d.querySelector(`#cft tr[data-line="${w.__pick}"]`); if (r) { r.click(); return true; } }
      return false;
    }
    if (dlg && dlg.style.display === "flex") {
      const btns = [...dlg.querySelectorAll("button")].filter(b => !b.disabled), num = d.getElementById("num");
      if (!btns.length) return false;
      if (num && w.__want !== undefined) { num.value = w.__want; btns[0].click(); return true; }
      if (num) { const ac = btns.find(b => /Accept/.test(b.textContent)); (ac || btns[0]).click(); return true; }
      const pref = btns.find(b => /Offer \d+ \(half\)|^.?\d?Continue|Accept/.test(b.textContent)); (pref || btns[0]).click(); return true;
    }
    return false;
  }

  // How many decisions the route scores: each after-check and typed problem on a lesson, each check inside a deposit step.
  const scoredIn = route => ((route && route.route) || []).reduce((n, st) => n +
    (st.kind === "lesson" ? (st.after || []).filter(x => x.check || x.practice).length : st.kind === "deposit" ? (st.steps || []).filter(x => x.check).length : 0), 0);

  async function answerForm(study, right) {
    const doc = document;
    while (study.shell.phase() === (right ? "formB" : "formA")) {
      const built = study.shell.items(), label = doc.querySelector(".sp-count"), m = label && /Question (\d+) of/.exec(label.textContent);
      const n = m ? +m[1] - 1 : 0, q = built[n]; if (!q) break;
      const pick = right ? q.answerIndex : (q.answerIndex + 1) % q.options.length;
      const btn = doc.querySelector('.sp-opt[data-i="' + pick + '"]'); if (!btn) break;
      btn.click(); await sleep(20);
    }
  }

  async function run(opts) {
    opts = opts || {};
    const study = root.__study, t0 = Date.now(), errs = [], steps = [];
    if (!study) throw new Error("StudyAuto: the page is not mounted");
    root.addEventListener("error", e => errs.push(e.message));
    const waitFor = async (test, ms) => { const t = Date.now(); while (!test() && Date.now() - t < ms) await sleep(50); return test(); };
    if (!(await waitFor(() => study.shell.phase() !== "code", 5000))) throw new Error("StudyAuto: the page waits for a participant code (add &pc=<code> to the URL)");
    await answerForm(study, false); // form A: all wrong, so the learner is not screened out
    if (study.shell.phase() !== "play") return { phase: study.shell.phase(), code: "", steps, decisions: 0, scored: 0, errors: errs };
    const gh = study.gameHost; if (!gh) throw new Error("StudyAuto: no game host (the reading arm has no game)");
    const frame = await (async () => { let f = null; await waitFor(() => (f = document.getElementById("sp-frame")), 10000); return f; })();
    const w = frame.contentWindow;
    w.addEventListener("error", e => errs.push("game: " + e.message)); w.addEventListener("unhandledrejection", e => errs.push("game rejection: " + (e.reason && e.reason.message || e.reason)));
    await waitFor(() => w.G && w.G.s && w.StudyFrame && w.StudyFrame.state, 30000);
    if (opts.fast) { w.__fastVerbs = true; w.G.fast = true; }
    let last = "";
    while (Date.now() - t0 < 75000 && study.shell.phase() === "play") {
      const r = study.runner, cur = r && r.state() === "playing" && r.current() && r.current().id;
      if (cur && cur !== last) { steps.push({ id: cur, host: gh.stub ? "stub" : "real" }); last = cur; }
      if (errs.length) break;
      if (w.Verbs && w.Verbs.tagging) { w.Verbs.tapDecoy(); w.Verbs.tapNext(); await sleep(4); continue; }
      if (!pump(w)) await sleep(8); else await sleep(2);
    }
    await sleep(600);
    if (study.shell.phase() === "formB") await answerForm(study, true); // form B: all right
    await waitFor(() => study.shell.phase() === "result", 3000);
    const box = document.getElementById("sp-result");
    await waitFor(() => box && box.dataset.ready === "1" || !box, 5000);
    const rows = study.shell.rows(), route = study.routeData || null;
    return { phase: study.shell.phase(), code: box ? box.value : "", steps, decisions: rows.filter(x => x.ev === "outcome").length, scored: scoredIn(route), errors: errs };
  }

  root.StudyAuto = { run, pump, scoredIn };
})(typeof window !== "undefined" ? window : globalThis);
