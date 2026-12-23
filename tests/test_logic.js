// Tests de logique : contenu, évaluation des réponses, mémoire espacée, séance complète
const puppeteer = require("puppeteer-core");
const path = "file://" + require("path").join(__dirname, "..", "dist", "test.html") + "";
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log("  ECHEC:", m); } };

(async () => {
  const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-gpu"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("console", (m) => { if (m.type() === "error" && !/manifest at|fonts|ERR_|403/.test(m.text())) errors.push("console: " + m.text()); });
  await page.goto(path);
  await page.waitForFunction("window.__T");

  // ---- 1. Intégrité du contenu
  const content = await page.evaluate(() => {
    const T = window.__T, out = [];
    const ids = new Set();
    T.UNITS.forEach((u) => {
      if (u.words.length !== 20) out.push(`${u.id}: ${u.words.length} mots`);
      if (u.xs.length !== 8) out.push(`${u.id}: ${u.xs.length} exercices`);
      if (u.sents.length !== 7) out.push(`${u.id}: ${u.sents.length} phrases`);
      if (u.goals.length !== 3) out.push(`${u.id}: objectifs`);
      u.words.forEach((w) => { if (!w.es || !w.fr || !w.ex || !w.exfr) out.push(`${w.id} incomplet`); if (ids.has(w.id)) out.push("doublon " + w.id); ids.add(w.id); if (w.es.includes("  ")) out.push(w.id + " espaces"); });
      u.xs.forEach((x) => {
        if (x.t === "c") {
          if (x.o.length !== 4 || new Set(x.o).size !== 4) out.push(`${x.id}: options`);
          if (!(x.a >= 0 && x.a < 4)) out.push(`${x.id}: index`);
          if (!x.q.includes("___")) out.push(`${x.id}: pas de blanc`);
        } else if (x.t === "t") { if (!x.a.length) out.push(`${x.id}: réponses`); } else out.push(`${x.id}: type`);
        if (!x.w) out.push(`${x.id}: explication`);
      });
      u.sents.forEach((s) => {
        const r = T.evalTyped(s.es, [s.es, ...s.alt], {});
        if (!r.ok || !r.exact) out.push(`${s.id}: auto-évaluation`);
        s.alt.forEach((a) => { if (!T.evalTyped(a, [s.es, ...s.alt], {}).ok) out.push(`${s.id}: alt`); });
      });
      u.g.b.forEach((b) => { if (b.conj && b.rows.length !== 6) out.push(u.id + " conj"); });
    });
    if (T.PLACEMENT.length !== 24) out.push("placement " + T.PLACEMENT.length);
    ["A1", "A2", "B1", "B2"].forEach((l) => { if (T.PLACEMENT.filter((q) => q.l === l).length !== 6) out.push("niveau " + l); });
    T.PLACEMENT.forEach((q) => { if (q.o.length !== 4 || new Set(q.o).size !== 4 || q.a !== 0) out.push("question " + q.q); });
    return out;
  });
  console.log("Contenu :", content.length ? content : "OK");
  fails += content.length;

  // ---- 2. Évaluation des réponses
  const ev = await page.evaluate(() => {
    const e = window.__T.evalTyped, r = {};
    r.art1 = e("padre", ["el padre", "papá"], { article: true }).ok;
    r.art2 = e("El Padre", ["el padre"], { article: true }).exact;
    r.accent = e("papa", ["el padre", "papá"], { article: true });
    r.enye = e("ano", ["el año"], { article: true }).ok;
    r.strict = e("compre", ["compré"], { strictAcc: true });
    r.punct = e("como estas", ["¿cómo estás?"], {});
    r.near = e("cervesa", ["la cerveza"], { article: true });
    r.wrong = e("madre", ["el padre"], { article: true }).ok;
    r.empty = e("  ", ["x"], {}).empty;
    r.alt = e("encantado", ["mucho gusto", "encantado", "encantada"], {}).ok;
    r.apos = e("l’eau", ["l'eau"], {}).ok;
    return r;
  });
  ok(ev.art1 && ev.art2, "article optionnel");
  ok(ev.accent.ok && ev.accent.accent, "accent tolérant");
  ok(ev.enye === false, "ñ significatif");
  ok(ev.strict.ok === false && ev.strict.accentOnly, "accent strict");
  ok(ev.punct.ok, "ponctuation ignorée");
  ok(ev.near.near === true && ev.near.ok === false, "presque");
  ok(ev.wrong === false && ev.empty === true && ev.alt && ev.apos, "divers");
  console.log("Évaluation :", fails ? "voir ECHEC" : "OK");

  // ---- 3. Mémoire espacée
  const srs = await page.evaluate(() => {
    const T = window.__T, t = T.today(), S = T.S, o = {};
    S.cards = {};
    T.introduce("x"); o.intro = { ...S.cards.x };
    T.srsUpdate(S.cards, "x", true); o.first = { ...S.cards.x };          // b0 -> 1, due t+1
    T.srsUpdate(S.cards, "x", true); o.second = { ...S.cards.x };         // même jour : inchangé
    T.srsUpdate(S.cards, "x", false); o.wrong = { ...S.cards.x };         // même jour mais faux : retombe à 1
    S.cards.x.ld = t - 1; S.cards.x.b = 4;                                // simule un autre jour
    T.srsUpdate(S.cards, "x", true); o.next = { ...S.cards.x };           // b5, due +16
    S.cards.x.ld = t - 1;
    T.srsUpdate(S.cards, "x", false); o.fail = { ...S.cards.x };          // retombe à 1
    o.t = t; return o;
  });
  ok(srs.intro.b === 0 && srs.intro.d === srs.t + 1, "introduce");
  ok(srs.first.b === 1 && srs.first.d === srs.t + 1, "premier succès : boîte 1");
  ok(srs.second.b === 1, "pas de double progression le même jour");
  ok(srs.wrong.b === 1 && srs.wrong.l === 1, "erreur le même jour");
  ok(srs.next.b === 5 && srs.next.d === srs.t + 16, "boîte 5, intervalle 16 j");
  ok(srs.fail.b === 1 && srs.fail.d === srs.t + 1, "échec : retour boîte 1");
  console.log("Mémoire espacée :", "OK si pas d’ECHEC ci-dessus");

  console.log("Erreurs JS :", errors.length ? errors : "aucune");
  console.log(fails ? `\n${fails} échec(s)` : "\nTOUT EST OK");
  await browser.close();
  process.exit(fails ? 1 : 0);
})();
