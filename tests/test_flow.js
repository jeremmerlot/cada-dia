// Parcours complet : test de niveau, séance de 30 minutes simulée, lendemain, contrôle d’unité
const puppeteer = require("puppeteer-core");
const SHOTS = require("path").join(__dirname, "shots");
const url = "file://" + require("path").join(__dirname, "..", "dist", "test.html") + "";
const shot = (page, name) => page.screenshot({ path: `${SHOTS}/${name}.png` });
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log("  ECHEC:", m); } };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* Pilote : répond à l’exercice affiché. wrongRate = part d’erreurs volontaires. */
async function answerCurrent(page, wrongRate) {
  return page.evaluate(async (wrongRate) => {
    const T = window.__T, R = T.R, q = (s) => document.querySelector(s), qa = (s) => [...document.querySelectorAll(s)];
    const click = (e) => e && e.click();
    const wrong = Math.random() < wrongRate;
    if (q("#go")) { click(q("#go")); return "intro"; }
    if (q(".learn")) { click(q("#next")); return "learn"; }
    if (q(".gintro")) { click(q("#next")); return "gintro"; }
    const item = R && (R.item || (R.items && R.items[R.i]));
    if (!item) return "none";
    const exam = R.mode === "exam";
    if (q(".opts")) {
      const btns = qa(".opt");
      let target = btns.find((b) => b.querySelector(".t").textContent === item.correct);
      if (wrong) target = btns.find((b) => b !== target);
      click(target);
      if (exam) { click(qa(".btnrow .btn.primary")[0]); return "mc-exam"; }
      click(q("#next")); return "mc";
    }
    if (q(".tform")) {
      const input = q("#ans");
      input.value = wrong ? "zzz" : (item.answers[0].replace(/^(el|la|los|las|un|una) /, (m) => (Math.random() < 0.5 ? m : "")));
      q(".tform").dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
      if (exam) return "typed-exam";
      if (!q("#next")) return "typed-nofb";
      click(q("#next")); return "typed";
    }
    if (q(".tline")) {
      const toks = item.model.split(/\s+/);
      const order = wrong ? toks.slice().reverse() : toks;
      for (const t of order) { const b = qa(".tbank .tile-w").find((x) => x.textContent === t && !x.disabled); if (b) b.click(); }
      click(qa(".btnrow .btn.primary").pop());
      if (exam) return "tiles-exam";
      if (!q("#next")) return "tiles-nofb";
      click(q("#next")); return "tiles";
    }
    return "unknown";
  }, wrongRate);
}

(async () => {
  require("fs").mkdirSync(SHOTS, { recursive: true });
  const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-gpu"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("console", (m) => { if (m.type() === "error" && !/fonts|ERR_|403|manifest at/.test(m.text())) errors.push("console: " + m.text()); });
  await page.goto(url); await page.waitForFunction("window.__T");
  await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForFunction("window.__T");

  // --- Bienvenue
  ok(await page.evaluate(() => window.__T.route) === "welcome", "écran de bienvenue au premier lancement");
  await shot(page, "01-welcome");

  // --- Test de niveau : A1, A2, B1 juste, B2 faux
  await page.evaluate(() => window.__T.startPlacement());
  await page.evaluate(() => {});
  const answers = [];
  for (let n = 0; n < 24; n++) {
    const r = await page.evaluate(() => {
      const T = window.__T, R = T.R; if (T.route !== "exam") return null;
      const q = R.cur.q;
      const btns = [...document.querySelectorAll(".opt")];
      const wantRight = q.l !== "B2";
      const target = btns.find((b) => (b.querySelector(".t").textContent === q.o[q.a]) === wantRight);
      target.click(); document.querySelector(".btnrow .btn.primary").click();
      return q.l;
    });
    if (r === null) break; answers.push(r);
    if (n === 7) await shot(page, "02-placement-q");
  }
  console.log("Questions posées :", answers.length, "| niveaux :", [...new Set(answers)].join(","));
  ok(answers.length === 24, "24 questions");
  const pl = await page.evaluate(() => ({ route: window.__T.route, p: window.__T.S.placement }));
  ok(pl.route === "placement-result", "écran de résultat");
  ok(pl.p.level === "B1" && pl.p.startUnit === 8, "niveau B1, départ unité 9 : " + JSON.stringify(pl.p.scores) + " " + pl.p.level + " " + pl.p.startUnit);
  await shot(page, "03-placement-result");
  await page.evaluate(() => window.scrollTo(0, 0));

  // --- Séance du jour 1, avec 15 % d’erreurs ; chaque réponse « consomme » 20 s
  await page.evaluate(() => window.__T.startSession(false));
  const kinds = {}; const blocks = [];
  let steps = 0;
  while (steps++ < 600) {
    const route = await page.evaluate(() => window.__T.route);
    if (route === "summary") break;
    const info = await page.evaluate(() => { const R = window.__T.R, P = window.__T.S.plan; return { blk: P.blk, secs: window.__T.S.days[window.__T.ymd()]?.s || 0 }; });
    if (!blocks.includes(info.blk)) blocks.push(info.blk);
    const kind = await answerCurrent(page, 0.15);
    kinds[kind] = (kinds[kind] || 0) + 1;
    if (kind !== "intro" && kind !== "learn" && kind !== "gintro") await page.evaluate(() => window.__T.addSecs(20));
    else await page.evaluate(() => window.__T.addSecs(8));
    if (steps === 4) await shot(page, "04-session-learn");
    if (steps === 12) await shot(page, "05-session-item");
    if (kind === "none" || kind === "unknown") { console.log("  pilote bloqué :", kind, await page.evaluate(() => document.body.innerText.slice(0, 200))); fails++; break; }
  }
  const end = await page.evaluate(() => { const T = window.__T, S = T.S; return { route: T.route, secs: S.days[T.ymd()].s, goal: S.set.goal * 60, cards: Object.keys(S.cards).length, sents: Object.keys(S.sents).length, gram: Object.keys(S.gram).length, plan: S.plan }; });
  console.log("Jour 1 :", JSON.stringify(kinds));
  console.log("Blocs visités :", blocks.join(","), "| secondes :", end.secs, "/", end.goal, "| mots introduits :", end.cards, "| phrases :", end.sents, "| exos grammaire :", end.gram);
  ok(end.route === "summary", "séance terminée sur le résumé (route=" + end.route + ")");
  ok(end.secs >= end.goal, "objectif atteint");
  ok(end.cards >= 6, "des mots ont été introduits");
  await shot(page, "06-summary");

  // --- Après la séance : accueil, parcours, progrès
  await page.evaluate(() => { window.__T.go("home"); }); await shot(page, "07-home");
  await page.evaluate(() => { window.__T.go("path"); }); await shot(page, "08-path");
  await page.evaluate(() => { window.__T.go("unit", window.__T.currentUnit()); }); await shot(page, "09-unit");
  await page.evaluate(() => { window.__T.go("progress"); }); await shot(page, "10-progress");

  // --- Lendemain : tout est dû → bloc de révision en premier
  await page.evaluate(() => {
    const T = window.__T, S = T.S, t = T.today();
    Object.values(S.cards).forEach((c) => { c.d = t - 1; c.ld = t - 2; });
    S.days[T.ymd()].s = 0; S.plan = null; T.persist();
  });
  await page.evaluate(() => window.__T.startSession(false));
  const day2 = await page.evaluate(() => { const T = window.__T; return { blk: T.S.plan.blk, screen: T.R.screen, cap: T.S.plan.cap.slice(0, 5), due: T.R.q.dueCount, list: T.R.q.list.length }; });
  console.log("Jour 2 :", JSON.stringify(day2));
  ok(day2.blk === 0 && day2.screen === "intro" && day2.due > 0, "le bloc Révision ouvre la séance du lendemain");
  await shot(page, "11-review-intro");
  let kinds2 = {}; steps = 0;
  while (steps++ < 600) {
    if ((await page.evaluate(() => window.__T.route)) === "summary") break;
    const kind = await answerCurrent(page, 0.1); kinds2[kind] = (kinds2[kind] || 0) + 1;
    await page.evaluate((k) => window.__T.addSecs(k === "intro" || k === "learn" || k === "gintro" ? 8 : 20), kind);
    if (kind === "none" || kind === "unknown") { console.log("  pilote bloqué :", kind); fails++; break; }
  }
  console.log("Jour 2 :", JSON.stringify(kinds2));
  const boxes = await page.evaluate(() => { const S = window.__T.S, o = {}; Object.values(S.cards).forEach((c) => (o[c.b] = (o[c.b] || 0) + 1)); return o; });
  console.log("Boîtes des mots :", JSON.stringify(boxes));
  ok(boxes[2] > 0, "des mots sont passés en boîte 2 après révision réussie");

  // --- Contrôle d’unité : tout juste (passe), puis tout faux (échec)
  await page.evaluate(() => { window.__T.S.plan = null; });
  const u = await page.evaluate(() => window.__T.currentUnit().idx);
  for (const [rate, expect] of [[0, true], [1, false]]) {
    await page.evaluate((i) => window.__T.startCheckpoint(window.__T.UNITS[i]), u);
    for (let n = 0; n < 12; n++) { const k = await answerCurrent(page, rate); if (!/exam/.test(k) && k !== "mc-exam") { if (k === "none") break; } }
    const r = await page.evaluate(() => ({ route: window.__T.route, res: window.__T.R.result, rec: window.__T.S.units }));
    ok(r.route === "check-result", "résultat de contrôle");
    ok(r.res.passed === expect, `contrôle rate=${rate}: passed=${r.res.passed} (${r.res.ok}/${r.res.n})`);
    await shot(page, rate === 0 ? "12-check-pass" : "13-check-fail");
    console.log("Contrôle :", rate === 0 ? "réussi" : "raté", `${r.res.ok}/${r.res.n}`);
  }
  const final = await page.evaluate(() => { const T = window.__T; return { cu: T.currentUnit() && T.currentUnit().idx, rec: T.S.units[T.UNITS[8].id] }; });
  ok(final.rec && final.rec.best === 1 && final.rec.att === 2, "meilleur score conservé : " + JSON.stringify(final.rec));

  console.log("Erreurs JS :", errors.length ? errors : "aucune");
  console.log(fails ? `\n${fails} échec(s)` : "\nTOUT EST OK");
  await browser.close(); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error("EXCEPTION", e); process.exit(2); });
