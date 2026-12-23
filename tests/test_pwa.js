// Installation : manifeste, icônes, service worker, rechargement hors ligne (serveur local requis)
const puppeteer = require("puppeteer-core");
const BASE = process.env.BASE || "http://127.0.0.1:8765/";
let fails = 0;
const ok = (c, m) => { console.log((c ? "  ok    " : "  ECHEC ") + m); if (!c) fails++; };
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 844 });
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(BASE, { waitUntil: "load" });
  const mf = await p.evaluate(async () => { const l = document.querySelector('link[rel=manifest]'); const r = await fetch(l.href); return { status: r.status, json: await r.json() }; });
  ok(mf.status === 200 && mf.json.display === "standalone" && mf.json.start_url === "./", "manifeste lisible, display standalone");
  for (const ic of mf.json.icons) {
    const st = await p.evaluate(async (u) => (await fetch(u)).status, new URL(ic.src, BASE).href);
    ok(st === 200, "icône " + ic.src + " (" + ic.sizes + ", " + ic.purpose + ")");
  }
  const at = await p.evaluate(async () => { const l = document.querySelector('link[rel=apple-touch-icon]'); const r = await fetch(l.href); const bm = await createImageBitmap(await r.blob()); return [r.status, bm.width, bm.height]; });
  ok(at[0] === 200 && at[1] === 180 && at[2] === 180, "apple-touch-icon 180x180");
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.reload({ waitUntil: "load" });
  const ctrl = await p.evaluate(() => !!navigator.serviceWorker.controller);
  ok(ctrl, "service worker actif et page contrôlée");
  const keys = await p.evaluate(async () => { const c = await caches.keys(); const n = c.find((k) => /^cada-dia-[0-9a-f]{10}$/.test(k)); return [c, n ? (await (await caches.open(n)).keys()).map((r) => new URL(r.url).pathname) : []]; });
  ok(keys[1].length >= 6, "cache rempli : " + keys[1].join(", "));
  await p.setOfflineMode(true);
  await p.reload({ waitUntil: "load" });
  await new Promise((r) => setTimeout(r, 600));
  const txt = await p.$eval("#view", (e) => e.innerText.slice(0, 60)).catch(() => "");
  ok(/espagnol/i.test(txt), "rechargement hors ligne : l'app s'affiche (« " + txt.replace(/\n/g, " ") + " »)");
  await p.setOfflineMode(false);
  ok(errs.length === 0, "aucune erreur JS" + (errs.length ? " : " + errs.join(" | ") : ""));
  await b.close();
  console.log(fails ? "\nECHECS : " + fails : "\nTOUT EST OK");
  process.exit(fails ? 1 : 0);
})();
