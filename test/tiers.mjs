// The start screen settles on a tier; each tier can be chosen by hand and is remembered; reduced motion
// dims the flash and makes zooms instant.
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let fail = 0;
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto('http://127.0.0.1:8123/');
await page.waitForFunction(() => { const b = document.querySelector('.mode-btn'); return b && !b.disabled; }, null, { timeout: 30000 });
const auto = await page.textContent('#start .tier-status');
console.log('auto check:', auto);
if (!/^Graphics: (High|Medium|Low) \(/.test(auto)) fail++;
for (const t of ['high', 'medium', 'low']) {
  await page.click(`#start .tierbar [data-tier="${t}"]`);
  await page.waitForTimeout(200);
  const r = await page.evaluate(() => ({ tier: window.__sim.tier, pressed: document.querySelector('#start .tierbar [aria-pressed="true"]').dataset.tier, stored: JSON.parse(localStorage.getItem('s2bh.prefs')).tier }));
  const ok = r.tier === t && r.pressed === t && r.stored === t;
  if (!ok) fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${t} by hand: ${JSON.stringify(r)}`);
}
await page.reload(); await page.waitForTimeout(500);
const kept = await page.evaluate(() => window.__sim.tier);
console.log(`${kept === 'low' ? 'PASS' : 'FAIL'} choice remembered after reload: ${kept}`); if (kept !== 'low') fail++;
await page.close();
const rm = await browser.newPage({ reducedMotion: 'reduce' });
rm.on('pageerror', (e) => errors.push(e.message));
await rm.goto('http://127.0.0.1:8123/?tier=low');
await rm.waitForTimeout(500);
const r = await rm.evaluate(() => {
  window.__sim.startRun('nuclear', 'm15');
  const d = window.__sim.director, i = d.beats.findIndex((b) => b.kind === 'supernova');
  let maxFlash = 0;
  for (let p = 0; p <= 0.3; p += 0.005) { d.goto(i, p); maxFlash = Math.max(maxFlash, d.pose().flash); }
  d.goto(1, 0.1); const k1 = d.pose().kmPerUnit; d.goto(1, 0.2); const k2 = d.pose().kmPerUnit;
  return { reduce: d.reduceMotion, maxFlash, zoomInstant: k1 === k2 };
});
const ok = r.reduce && r.maxFlash <= 0.31 && r.zoomInstant;
if (!ok) fail++;
console.log(`${ok ? 'PASS' : 'FAIL'} reduced motion: ${JSON.stringify(r)}`);
if (errors.length) { fail++; console.log(errors.join('\n')); }
await browser.close();
process.exit(fail ? 1 : 0);
