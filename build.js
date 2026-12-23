// Assemble src/* en un seul fichier index.html (racine, servi par GitHub Pages). dist/ = fichiers de test, non versionnés
const fs = require("fs");
const path = require("path");
const src = (f) => fs.readFileSync(path.join(__dirname, "src", f), "utf8");
const js = ["content_a1.js", "content_a2.js", "content_b1.js", "core.js", "engine.js", "ui_session.js", "ui_main.js"].map(src).join("\n");
// Garde-fou : une séquence de fermeture de script dans le JS casserait la page
if (/<\/script/i.test(js)) throw new Error("balise </script> trouvée dans le JS");
let html = src("template.html").replace("/*@CSS*/", () => src("style.css")).replace("/*@JS*/", () => js);
fs.mkdirSync(path.join(__dirname, "dist"), { recursive: true });
fs.writeFileSync(path.join(__dirname, "index.html"), html);
// Service worker : version = empreinte de la page, pour que chaque build invalide l'ancien cache
const ver = require("crypto").createHash("sha1").update(html).digest("hex").slice(0, 10);
fs.writeFileSync(path.join(__dirname, "sw.js"), src("sw.template.js").replace("__VERSION__", ver));
fs.writeFileSync(path.join(__dirname, "dist", "bundle.js"), js);
// Variante de test : expose les internes (jamais publiée)
const hook = `window.__T={get S(){return S},set S(v){S=v},get R(){return R},get route(){return route},evalTyped,norm,normStrict,UNITS,PLACEMENT,GX,W,SENT,ALLW,BLOCKS,unitStats,currentUnit,nextStep,srsUpdate,introduce,today,ymd,showItem,startSession,startPlacement,startCheckpoint,render,persist,stepSession,gen,initBlock,blockBase,streak,startedUnits,levelProgress,
 addSecs(n){const rec=dayRec();rec.s+=n;const P=S.plan;if(P){const i=R&&R.extra?5:Math.min(P.blk,5);P.bs[i]+=n;}},go};`;
fs.writeFileSync(path.join(__dirname, "dist", "test.html"), html.replace("boot();", hook + "\nboot();"));
console.log("ok", (html.length / 1024).toFixed(1) + " KB");
