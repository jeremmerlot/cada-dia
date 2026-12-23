// Captures ciblées : exercices et retours d’information
const puppeteer = require("puppeteer-core");
const SHOTS = require("path").join(__dirname, "shots");
const url = "file://" + require("path").join(__dirname, "..", "dist", "test.html") + "";
const dir = SHOTS + "/";
(async () => {
  const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-gpu"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  const errors = []; page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(url); await page.waitForFunction("window.__T");
  await page.evaluate(() => { localStorage.clear(); });
  await page.reload(); await page.waitForFunction("window.__T");
  // départ à zéro, séance ouverte
  await page.evaluate(() => { const T = window.__T; T.S.placement = { date: T.ymd(), level: "A0", scores: [], startUnit: 0, skipped: true }; T.S.skipped = true; T.startSession(false); });
  const setup = () => page.evaluate(() => { const T = window.__T; });
  const shot = async (n) => { await new Promise((r) => setTimeout(r, 120)); await page.screenshot({ path: dir + n + ".png" }); };
  // 1. mot nouveau, typed word avec bonne réponse
  await page.evaluate(() => document.querySelector("#go").click());
  await shot("20-learn");
  // 2. phrase tapée avec erreur : diff
  await page.evaluate(() => {
    const T = window.__T, s = T.SENT["u2_s3"];
    T.R.q = { blk: 3, steps: [] };
    T.showItem({ kind: "typed", sub: "Traduisez en espagnol", prompt: s.fr, sentence: true, answers: [s.es, ...s.alt], model: s.es, speakAfter: null, grade: () => {}, sid: s.id });
  });
  await page.evaluate(() => { const i = document.querySelector("#ans"); i.value = "Mis padres son simpatico"; document.querySelector(".tform").dispatchEvent(new Event("submit", { cancelable: true })); });
  await shot("21-typed-sentence-feedback");
  // 3. tuiles
  await page.evaluate(() => {
    const T = window.__T, s = T.SENT["u4_s1"];
    T.showItem({ kind: "tiles", sub: "Reconstituez la phrase en espagnol", prompt: s.fr, sentence: true, tiles: [...s.es.split(" "), "pan", "leche"].map((t, i) => ({ id: i, t })), answers: [s.es], model: s.es, grade: () => {} });
  });
  await page.evaluate(() => { const b = [...document.querySelectorAll(".tbank .tile-w")]; b[0].click(); b[1].click(); });
  await shot("22-tiles");
  // 4. cloze QCM, mauvaise réponse
  await page.evaluate(() => {
    const T = window.__T, x = T.GX["u2_x2"];
    T.showItem({ kind: "mc", sub: "Complétez la phrase", prompt: x.q, cloze: true, options: x.o, correct: x.o[x.a], why: x.w, grade: () => {} });
  });
  await page.evaluate(() => { [...document.querySelectorAll(".opt")].find((b) => b.querySelector(".t").textContent === "soy").click(); });
  await shot("23-cloze-wrong");
  // 5. conjugaison tapée, accent manquant
  await page.evaluate(() => {
    const T = window.__T, x = T.GX["u7_x2"];
    T.showItem({ kind: "typed", sub: "Complétez avec la bonne forme", prompt: x.q, cloze: true, answers: x.a, strictAcc: true, why: x.w, grade: () => {} });
  });
  await page.evaluate(() => { const i = document.querySelector("#ans"); i.value = "compre"; document.querySelector(".tform").dispatchEvent(new Event("submit", { cancelable: true })); });
  await shot("24-accent");
  // 6. rappel de grammaire
  await page.evaluate(() => { const T = window.__T; T.showItem({ kind: "gintro", u: T.UNITS[3] }); });
  await shot("25-gintro");
  // 7. dictée (affichage)
  await page.evaluate(() => { const T = window.__T, s = T.SENT["u1_s1"]; T.showItem({ kind: "dict", sub: "Écrivez ce que vous entendez", text: s.es, prompt: "", fr: s.fr, answers: [s.es], sentence: true, model: s.es, ex: { es: s.es, fr: s.fr }, grade: () => {} }); });
  await shot("26-dict-nospeech");
  // 8. test de niveau, une question
  await page.evaluate(() => { window.__T.R = null; window.__T.startPlacement(); });
  await page.evaluate(() => document.querySelectorAll(".opt")[1].click());
  await shot("27-placement-selected");
  // 9. thème sombre
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "dark" }]);
  await page.evaluate(() => { window.__T.R = null; window.__T.go("home"); });
  await shot("28-home-dark");
  await page.evaluate(() => { window.__T.go("progress"); });
  await shot("29-progress-dark");
  console.log(errors.length ? errors : "aucune erreur JS");
  await browser.close();
})();
