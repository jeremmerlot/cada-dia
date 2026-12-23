// Service worker : généré par build.js (la version change à chaque build)
const CACHE = "cada-dia-__VERSION__";
const FONTS = "cada-dia-fonts";
const SHELL = ["index.html", "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith("cada-dia-") && k !== CACHE && k !== FONTS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (req.mode === "navigate") {
      // Page : réseau d'abord (une mise à jour apparaît tout de suite), cache si hors ligne ou réseau lent (4 s)
      e.respondWith((async () => {
        const cache = await caches.open(CACHE);
        const network = fetch(req).then((r) => { if (r.ok) cache.put("index.html", r.clone()); return r; });
        const cached = await cache.match("index.html");
        if (!cached) return network;
        return Promise.race([network.catch(() => cached), new Promise((res) => setTimeout(() => res(cached), 4000))]);
      })());
      return;
    }
    // Icônes, manifeste : cache d'abord
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
    return;
  }
  // Polices Google : cache d'abord, rafraîchies en arrière-plan
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(FONTS).then((c) => c.match(req).then((hit) => {
      const net = fetch(req).then((r) => { c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    })));
  }
});
