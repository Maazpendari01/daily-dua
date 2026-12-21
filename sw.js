// Offline support. Bump VERSION whenever you upload changed files so phones pick them up.
// Other apps live on the same website (maazpendari01.github.io), so this worker only ever
// touches caches whose names start with "daily-dua-".
const VERSION = "daily-dua-v16";
const FONTS = "daily-dua-fonts";
const FILES = ["./", "./index.html", "./css/app.css", "./js/app.js", "./js/data.js", "./js/library.js", "./js/hijri.js", "./js/today.js", "./js/times.js", "./js/namaz.js", "./js/guide.js", "./js/seerah.js", "./js/hausla.js",
  "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png"];
const precache = () => caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))));

self.addEventListener("install", (e) => { e.waitUntil(precache()); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("daily-dua-") && x !== VERSION && x !== FONTS).map((x) => caches.delete(x)))));
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  // Arabic fonts from Google: keep a copy so the Arabic still looks right offline.
  if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(FONTS).then(async (c) => {
      const hit = await c.match(e.request);
      const net = () => fetch(e.request).then((r) => { if (r.ok || r.type === "opaque") c.put(e.request, r.clone()); return r; });
      // Font files never change; the small CSS file is refreshed in the background.
      if (hit) { if (u.hostname === "fonts.googleapis.com") e.waitUntil(net().catch(() => {})); return hit; }
      return net();
    }));
    return;
  }
  if (u.origin !== location.origin) return;
  const page = e.request.mode === "navigate";
  // Open from the phone's copy. All files change together only when VERSION changes (a new
  // sw.js makes the browser install a fresh, complete set), so old and new files never mix.
  e.respondWith(caches.open(VERSION).then(async (c) => {
    const hit = await c.match(page ? "./index.html" : e.request, { ignoreSearch: true });
    if (hit) return hit;
    // Cache missing (first visit, or deleted by another app on this website): fill it again.
    if (page) e.waitUntil(precache().catch(() => {}));
    return fetch(e.request).catch(() => (page ? c.match("./index.html") : Response.error()));
  }));
});
