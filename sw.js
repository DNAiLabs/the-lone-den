/* The Lone Den — tiny offline shell service worker.
   - Page loads: network first, fall back to the cached app shell when offline.
   - Built assets (/assets/*, icons, fonts): cache first.
   - Everything else (Supabase, Netlify Forms POSTs, other sites) is left alone. */
const CACHE = "lone-den-v1";
const SCOPE = self.registration.scope;
const SHELL = [SCOPE, SCOPE + "index.html", SCOPE + "manifest.webmanifest", SCOPE + "icons/icon-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);

  if (req.mode === "navigate" && sameOrigin) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(SCOPE + "index.html", copy));
          return res;
        })
        .catch(() => caches.match(SCOPE + "index.html").then((r) => r || caches.match(SCOPE))),
    );
    return;
  }

  if ((sameOrigin && (url.pathname.includes("/assets/") || url.pathname.includes("/icons/"))) || isFont) {
    e.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok || res.type === "opaque") {
              const copy = res.clone();
              caches.open(CACHE).then((c) => c.put(req, copy));
            }
            return res;
          }),
      ),
    );
  }
});
