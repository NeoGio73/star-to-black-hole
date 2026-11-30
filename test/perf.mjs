// The device check (?perf=1): the overlay shows, the timing of each graphics setting finishes and puts
// the setting back, the report has every line, and the overlay passes the accessibility audit.
//   node test/perf.mjs        (needs a static server on port 8123; axe-core for the audit if installed)
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
let AXE = null;
try { AXE = require.resolve('axe-core/axe.min.js'); } catch (e) { /* audit skipped */ }
const BASE = process.env.BASE || 'http://127.0.0.1:8123/';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); };

for (const [url, label] of [['?tier=low&perf=1', 'start screen'], ['?tier=medium&perf=1&mode=nuclear&star=m15', 'during a run']]) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + url);
  await page.waitForFunction(() => { const b = document.querySelector('.mode-btn'); return b && !b.disabled; });
  if (url.includes('mode=')) await page.evaluate(() => { window.__sim.startRun('nuclear', 'm15'); window.__sim.director.goto(3, 0.4); });
  ok(await page.isVisible('.perf'), `${label}: overlay not shown`);
  await page.waitForTimeout(800);
  const live = await page.locator('#perf-live').innerText();
  for (const k of ['Frame rate', 'Frame time', 'Graphics', 'Drawn', 'Per frame', 'Graphics chip', 'WebGL', 'Device']) ok(live.includes(k), `${label}: no "${k}" line`);
  const before = await page.evaluate(() => ({ tier: window.__sim.tier, beat: window.__sim.director && window.__sim.director.beat, p: window.__sim.director && window.__sim.director.p }));
  const res = await page.evaluate(() => window.__sim.perf.runTest({ frames: 6, settle: 120, limit: 4000 }));
  ok(res && ['low', 'medium', 'high'].every((t) => Object.keys(res[t]).length === 4 && Object.values(res[t]).every((r) => r.n > 0 && r.med > 0)), `${label}: timing incomplete ${JSON.stringify(res)}`);
  const after = await page.evaluate(() => ({ tier: window.__sim.tier, beat: window.__sim.director && window.__sim.director.beat, p: window.__sim.director && window.__sim.director.p }));
  ok(after.tier === before.tier && after.beat === before.beat, `${label}: not put back (${JSON.stringify(before)} → ${JSON.stringify(after)})`);
  ok((await page.locator('.perf-table tbody tr').count()) === 4, `${label}: results table should have four rows`);
  const text = await page.evaluate(() => window.__sim.perf.reportText());
  ok(text.includes('Median time per frame') && text.split('\n').length > 15, `${label}: report text too short`);
  if (AXE) {
    await page.addScriptTag({ path: AXE });
    const v = await page.evaluate(async () => (await window.axe.run({ include: ['.perf'] }, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })).violations.map((x) => `${x.id}: ${x.nodes.map((n) => n.target.join(' ')).join(', ')}`));
    ok(v.length === 0, `${label}: accessibility ${v.join('; ')}`);
  }
  ok(errors.length === 0, `${label}: page errors ${errors.join('; ')}`);
  console.log(`${label}: tested`);
  await page.close();
}
// without ?perf=1 there is no overlay
const page = await browser.newPage();
await page.goto(BASE + '?tier=low');
await page.waitForTimeout(500);
ok((await page.locator('.perf').count()) === 0, 'overlay shown without ?perf=1');
await browser.close();
console.log(fails.length ? `FAILED\n  ${fails.join('\n  ')}` : 'device check: all passed');
process.exit(fails.length ? 1 : 0);
