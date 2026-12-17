/* Przystań – service worker: działa offline, zawsze najpierw próbuje pobrać najnowszą wersję z sieci. */
const CACHE = "przystan-v10";
const FILES = ["./", "./index.html", "./styles.css", "./fonts.css", "./manifest.webmanifest", "./polityka-prywatnosci.html",
  "./js/app.js", "./js/content-lessons.js", "./js/content-exercises.js", "./js/content-posts.js",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png",
  "./fonts/anton-latin-400-normal.woff2", "./fonts/anton-latin-ext-400-normal.woff2", "./fonts/inter-latin-400-normal.woff2", "./fonts/inter-latin-500-normal.woff2", "./fonts/inter-latin-600-normal.woff2", "./fonts/inter-latin-ext-400-normal.woff2", "./fonts/inter-latin-ext-500-normal.woff2", "./fonts/inter-latin-ext-600-normal.woff2", "./fonts/lora-latin-400-italic.woff2", "./fonts/lora-latin-400-normal.woff2", "./fonts/lora-latin-500-italic.woff2", "./fonts/lora-latin-500-normal.woff2", "./fonts/lora-latin-600-normal.woff2", "./fonts/lora-latin-ext-400-italic.woff2", "./fonts/lora-latin-ext-400-normal.woff2", "./fonts/lora-latin-ext-500-italic.woff2", "./fonts/lora-latin-ext-500-normal.woff2", "./fonts/lora-latin-ext-600-normal.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match("./index.html"))));
});
