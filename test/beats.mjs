// Screenshots of every beat of a run: node test/beats.mjs mode star outprefix
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [mode = 'nuclear', star = 'm15', out = '/tmp/b', w = '1400', h = '860'] = process.argv.slice(2);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(`${m.type()}: ${m.text()}`); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message + '\n' + e.stack));
await page.goto(`http://127.0.0.1:8123/?tier=low&mode=${mode}&star=${star}`);
await page.waitForTimeout(1500);
await page.evaluate(([m, s]) => window.__sim.startRun(m, s), [mode, star]);
const n = await page.evaluate(() => window.__sim.run.beats.length);
for (let b = 0; b < n; b++) {
  const p = process.env.P ? +process.env.P : 0.5;
  await page.evaluate(([b, p]) => { const d = window.__sim.director; d.goto(b, p); d.playing = false; }, [b, p]);
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${out}-${String(b).padStart(2, '0')}.png` });
}
console.log(errors.join('\n') || 'no console errors');
await browser.close();
