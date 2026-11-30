// Writes sw.js: the list of the site's files to keep for use without a connection, and a version made from
// their contents, so any change to a file makes browsers fetch the new set. Runs last in npm run build.
import { readFileSync, writeFileSync } from 'fs';
import { createHash } from 'crypto';
import { ROOT } from './lib.mjs';

const html = readFileSync(`${ROOT}/index.html`, 'utf8');
// the tool's page, everything it links to or preloads, the pre-lab, the print page and the worksheets
const linked = [...html.matchAll(/<link[^>]+href="([^"]+)"/g), ...html.matchAll(/<script[^>]+src="([^"]+)"/g)]
  .map((m) => m[1]).filter((u) => !/^(data:|https?:|#)/.test(u));
const FILES = ['index.html', ...new Set(linked), 'prelab/index.html', 'print.html', ...['elements', 'nuclear', 'genchem'].map((m) => `worksheet/${m}.html`)];

const hash = createHash('sha256');
for (const f of FILES) { hash.update(f); hash.update(readFileSync(`${ROOT}/${f}`)); }
const version = hash.digest('hex').slice(0, 12);
const kb = Math.round(FILES.reduce((n, f) => n + readFileSync(`${ROOT}/${f}`).length, 0) / 1024);

writeFileSync(`${ROOT}/sw.js`, `// Lets the tool, its pre-lab and the print page open without a connection, once they have been opened
// online in this browser. It keeps only this site's own files (${FILES.length} files, ${kb} kB); nothing about the
// student is stored or sent. Written by tools/build-sw.mjs: do not edit by hand.
const VERSION = '${version}';
const FILES = ${JSON.stringify(FILES, null, 2)};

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
`);
console.log(`sw.js: ${FILES.length} files, ${kb} kB, version ${version}`);
