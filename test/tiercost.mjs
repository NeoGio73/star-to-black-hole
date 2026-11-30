// Relative cost of the three graphics tiers: median frame time over the same views, in software rendering.
// The absolute numbers say nothing about a real device; the ratios between tiers do.
//   node test/tiercost.mjs        (needs a static server on port 8123)
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const views = [['start screen', null, null, null], ['stage, cutaway', 'm25', 5, 0.6], ['supernova', 'm15', 'supernova', 0.3], ['nebula', 'm1', 'nebula', 0.5], ['black hole', 'm25', 'blackhole', 0.6]];
const res = {};
for (const tier of ['low', 'medium', 'high']) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto(`http://127.0.0.1:8123/?tier=${tier}`);
  await page.waitForTimeout(800);
  res[tier] = {};
  for (const [name, star, beat, p] of views) {
    if (star) await page.evaluate(([s, b, p]) => { if (!window.__sim.run || window.__sim.run.star.id !== s) window.__sim.startRun('nuclear', s); const d = window.__sim.director; d.goto(typeof b === 'number' ? b : d.beats.findIndex((x) => x.kind === b), p); d.playing = false; }, [star, beat, p]);
    await page.waitForTimeout(400);
    res[tier][name] = await page.evaluate(() => new Promise((done) => {
      const t = []; let last = performance.now();
      const f = (now) => { t.push(now - last); last = now; if (t.length < 45) requestAnimationFrame(f); else { t.sort((a, b) => a - b); done(t[Math.floor(t.length / 2)]); } };
      requestAnimationFrame(f);
    }));
  }
  await page.close();
}
await browser.close();
console.log('median ms per frame (software rendering, 1280×800)');
console.log('view'.padEnd(16) + ['low', 'medium', 'high'].map((t) => t.padStart(9)).join('') + '   high ÷ low');
for (const [name] of views) console.log(name.padEnd(16) + ['low', 'medium', 'high'].map((t) => res[t][name].toFixed(1).padStart(9)).join('') + `   ${(res.high[name] / res.low[name]).toFixed(1)}×`);
