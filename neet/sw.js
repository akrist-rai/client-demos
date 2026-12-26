// Network first, saved copy when offline.
const C = "neet-1", F = ["./", "manifest.json", "icon.svg", "../fonts/base.css", "../fonts/inter-tight-latin-400-normal.woff2", "../fonts/inter-tight-latin-700-normal.woff2", "../fonts/courier-prime-latin-400-normal.woff2", "../fonts/courier-prime-latin-700-normal.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(F))));
self.addEventListener("fetch", e => { if (e.request.method === "GET") e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
