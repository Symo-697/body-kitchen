// Offline support. Pages load from the network first (so updates show up right away)
// and fall back to the cached copy when there's no connection.
// 0.92p (audit I4, I5, M5): rules shared with prep/sw.js, keep both in step.
//  - Only this app's own caches (PREFIX) are ever deleted: B&K Prep and any other page on symo-697.github.io
//    share Cache Storage with us.
//  - An error page (404, 5xx…) never replaces or hides the saved copy.
//  - Third-party files are cached only for fonts and the pinned scanner / PDF libraries (RUNTIME); Open Food Facts,
//    the Anthropic API and anything else not ours go straight to the network and are never cached.
//  - B&K Prep (./prep/) has its own service worker: this one leaves its requests alone.
const CACHE = "body-kitchen-v92p";
const PREFIX = "body-kitchen-";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
const RUNTIME = /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)\//;
const BASE = new URL("./", self.location).pathname;
const SKIP = BASE + "prep/";

self.addEventListener("install", e => {
  // cache: "reload" = take the shell from the server, not from the browser's HTTP cache (GitHub Pages keeps 10 min)
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const ours = url.origin === self.location.origin;
  if (ours && url.pathname.startsWith(SKIP)) return;
  const isPage = ours && (e.request.mode === "navigate" || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/"));
  if (isPage) {
    // Network first, but never wait more than 4 s on a weak connection: show the saved copy instead
    // (the fresh one still lands in the cache for next time).
    const fromCache = () => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"));
    let put = Promise.resolve();
    const net = fetch(e.request, { cache: "no-store" }).then(res => {
      if (res.ok) { const copy = res.clone(); put = caches.open(CACHE).then(c => c.put(e.request, copy)); return res; }
      return fromCache().then(r => r || res); // error page only when nothing is saved
    });
    const slow = new Promise(r => setTimeout(r, 4000)).then(fromCache);
    e.respondWith(Promise.race([net.catch(fromCache), slow.then(r => r || net)])
      .then(r => r || net).catch(() => Response.error()));
    e.waitUntil(net.then(() => put, () => {}).catch(() => {}));
    return;
  }
  if (!ours && !RUNTIME.test(e.request.url)) return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    // clone now, before the page reads the body (a late clone fails: "body already used")
    if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}); }
    return res;
  })));
});
