// Génère les PNG d'icône à partir de icons/icon.svg (Chrome headless via puppeteer-core)
const puppeteer = require("puppeteer-core");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..", "icons");
const svg = fs.readFileSync(path.join(root, "icon.svg"), "utf8");
const OUT = { "apple-touch-icon.png": 180, "icon-192.png": 192, "icon-512.png": 512 };
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage();
  for (const [name, size] of Object.entries(OUT)) {
    await p.setViewport({ width: size, height: size, deviceScaleFactor: 1 });
    await p.setContent(`<html><body style="margin:0;background:#1f48c9">${svg.replace("<svg ", `<svg width="${size}" height="${size}" `)}</body></html>`);
    await p.screenshot({ path: path.join(root, name), clip: { x: 0, y: 0, width: size, height: size } });
    console.log(name, size);
  }
  await b.close();
})();
