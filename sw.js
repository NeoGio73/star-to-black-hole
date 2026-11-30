// Lets the tool, its pre-lab and the print page open without a connection, once they have been opened
// online in this browser. It keeps only this site's own files (18 files, 1402 kB); nothing about the
// student is stored or sent. Written by tools/build-sw.mjs: do not edit by hand.
const VERSION = '969f916eafb0';
const FILES = [
  "index.html",
  "katex/katex.min.css",
  "styles.css",
  "assets/fonts/barlow-semi-condensed-latin-400-normal.woff2",
  "assets/fonts/barlow-semi-condensed-latin-500-normal.woff2",
  "assets/fonts/barlow-semi-condensed-latin-600-normal.woff2",
  "assets/fonts/ibm-plex-mono-latin-400-normal.woff2",
  "assets/fonts/ibm-plex-mono-latin-500-normal.woff2",
  "katex/fonts/KaTeX_Main-Regular.woff2",
  "katex/fonts/KaTeX_Math-Italic.woff2",
  "katex/fonts/KaTeX_Size1-Regular.woff2",
  "katex/fonts/KaTeX_Size2-Regular.woff2",
  "app.js",
  "prelab/index.html",
  "print.html",
  "worksheet/elements.html",
  "worksheet/nuclear.html",
  "worksheet/genchem.html"
];

const CACHE = 's2bh-' + VERSION;
const BASE = new URL('./', self.location).href;
const keyOf = (url) => { const u = new URL(url); u.search = ''; u.hash = ''; return u.href.endsWith('/') ? u.href + 'index.html' : u.href; };
const KEPT = new Set(FILES.map((f) => new URL(f, BASE).href));

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(FILES.map((f) => new Request(new URL(f, BASE).href, { cache: 'no-cache' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('s2bh-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(BASE)) return;
  const key = keyOf(req.url);
  if (!KEPT.has(key)) return;
  e.respondWith(newestOrKept(req, key));
});

// Online, the newest files (so a corrected value reaches students at once); offline, or when the network
// takes longer than four seconds, the copy kept here.
async function newestOrKept(req, key) {
  const cache = await caches.open(CACHE);
  const net = fetch(req).then((res) => {
    if (res.ok && res.type === 'basic' && !res.redirected) cache.put(key, res.clone());
    return res;
  });
  net.catch(() => {});
  try {
    const res = await Promise.race([net, new Promise((r) => setTimeout(r, 4000))]);
    if (res) return res;
  } catch (err) { /* offline */ }
  return (await cache.match(key)) || net;
}
