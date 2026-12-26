// Network first, saved copy when offline.
const C = "one-eighty-3", F = ["./", "index.html", "app.html", "app.css", "app.js", "bank.js", "manifest.json", "icon.svg", "icon-192.png", "result.webp", "../fonts/base.css", "../fonts/inter-tight-latin-400-normal.woff2", "../fonts/inter-tight-latin-700-normal.woff2", "../fonts/courier-prime-latin-400-normal.woff2", "../fonts/courier-prime-latin-700-normal.woff2"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))) });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x != C && /^(neet|one-eighty)-/.test(x)).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener("fetch", e => { if (e.request.method == "GET" && e.request.url.startsWith(location.origin)) e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true }))) });
