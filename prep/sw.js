// Offline support. Pages load from the network first (so updates show up right away)
// and fall back to the cached copy when there's no connection.
// 0.92p (audit I4, M6): same rules as the main app's sw.js, keep both in step.
//  - Only B&K Prep's own caches (PREFIX) are ever deleted: Body & Kitchen and any other page on symo-697.github.io
//    share Cache Storage with us.
//  - An error page (404, 5xx…) never replaces or hides the saved copy; never wait more than 4 s for the network.
//  - 0.92q (audit I7): the fonts are files of this site (../fonts/, shared with B&K), precached in SHELL. Nothing from
//    another site is ever cached (no RUNTIME list any more). New font or library: add it to the repo and to SHELL, never a CDN.
const CACHE = "bk-prep-v9";
const PREFIX = "bk-prep-";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png",
  "../fonts/bricolage-latin.woff2", "../fonts/bricolage-latin-ext.woff2", "../fonts/figtree-latin.woff2", "../fonts/figtree-latin-ext.woff2"];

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
  if (!ours) return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    // clone now, before the page reads the body (a late clone fails: "body already used")
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}); }
    return res;
  })));
});
