// Use without a connection: after one visit online, the tool (a whole run), the pre-lab and the print page
// open with the network off; a changed file reaches the page online at once.
//   node test/offline.mjs        (needs a static server on port 8123)
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:8123/';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); console.log(`${c ? 'PASS' : 'FAIL'} ${m}`); };

const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(`${BASE}?tier=low`);
// wait until the worker is in charge and every file is kept
const kept = await page.evaluate(async () => {
  await navigator.serviceWorker.ready;
  for (let i = 0; i < 100; i++) {
    const keys = await caches.keys();
    const c = keys.find((k) => k.startsWith('s2bh-'));
    if (c && navigator.serviceWorker.controller) { const n = (await (await caches.open(c)).keys()).length; if (n >= 15) return n; }
    await new Promise((r) => setTimeout(r, 100));
  }
  return 0;
});
ok(kept >= 15, `worker keeps the site's files (${kept})`);

await ctx.setOffline(true);
const failed = [];
page.on('requestfailed', (r) => failed.push(r.url()));
await page.goto(`${BASE}?mode=nuclear&star=m1&tier=low`);
await page.waitForFunction(() => { const b = document.querySelector('.mode-btn'); return b && !b.disabled; }, null, { timeout: 15000 });
await page.evaluate(() => window.__sim.startRun('nuclear', 'm1'));
// every beat of the run, drawn
const finished = await page.evaluate(async () => {
  const d = window.__sim.director;
  const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  for (let b = 0; b < d.beats.length; b++) { d.goto(b, 0.5); d.playing = false; await frame(); }
  return d.beat === d.beats.length - 1;
});
const reallyOffline = await page.evaluate(async (base) => { try { await fetch(base + 'README.md', { cache: 'no-store' }); return false; } catch (e) { return true; } }, BASE);
ok(reallyOffline, 'offline: a file the worker does not keep cannot be fetched');
ok(finished, 'offline: every beat of a run is drawn');
const fontsOk = await page.evaluate(() => document.fonts.check('16px "Barlow Semi Condensed"') && document.fonts.check('16px KaTeX_Main'));
ok(fontsOk, 'offline: fonts load');
ok(await page.locator('#gl').isVisible(), 'offline: 3D view shown');
await page.goto(`${BASE}prelab/?mode=nuclear`);
ok((await page.locator('h1').count()) > 0 && (await page.locator('section').count()) >= 5, 'offline: pre-lab opens');
await page.goto(`${BASE}print.html`);
ok((await page.locator('table').count()) > 5, 'offline: print page opens');
const lost = failed.filter((u) => u.startsWith(BASE) && !u.endsWith('README.md'));   // README.md is the test's own probe
ok(lost.length === 0, `offline: no site file failed (${lost.join(', ')})`);
ok(errors.length === 0, `offline: no page errors (${errors.join('; ')})`);
await ctx.setOffline(false);

// online again: the network is used
const back = await page.evaluate(async (base) => (await fetch(base + 'README.md', { cache: 'no-store' })).ok, BASE);
ok(back, 'online again: the network is used');
await browser.close();
console.log(fails.length ? `FAILED: ${fails.length}` : 'offline: all passed');
process.exit(fails.length ? 1 : 0);
