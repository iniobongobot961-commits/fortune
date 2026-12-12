// Fortune service worker: makes the app installable and lets Android share alerts to it.
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // API calls go straight to the network
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open("fortune-v1").then(k => k.put(e.request, c)); return r }).catch(() => caches.match(e.request)));
});
