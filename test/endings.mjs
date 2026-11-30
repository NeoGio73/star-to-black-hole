// Screenshots of the endings at several moments: node test/endings.mjs tier outprefix
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [tier = 'high', out = '/tmp/e'] = process.argv.slice(2);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1100, height: 760 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(`http://127.0.0.1:8123/?tier=${tier}`);
await page.waitForTimeout(1000);
const shots = [['m1', 'nebula', [0.1, 0.4, 0.8]], ['m1', 'whitedwarf', [0.2, 0.6]], ['m15', 'collapse', [0.3, 0.7, 0.95]], ['m15', 'supernova', [0.01, 0.06, 0.3, 0.8]], ['m15', 'neutronstar', [0.1, 0.6]], ['m25', 'blackhole', [0.1, 0.6]]];
let k = 0;
for (const [star, kind, ps] of shots) {
  await page.evaluate((s) => window.__sim.startRun('nuclear', s), star);
  for (const p of ps) {
    await page.evaluate(([kind, p]) => { const d = window.__sim.director; d.goto(d.beats.findIndex((b) => b.kind === kind), p); d.playing = false; }, [kind, p]);
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${out}-${String(k++).padStart(2, '0')}.png`, clip: { x: 0, y: 60, width: 640, height: 520 } });
  }
}
console.log(errors.join('\n') || 'no console errors');
await browser.close();
