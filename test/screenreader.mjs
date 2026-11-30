// What a screen reader hears: live regions speak once per change, not at every frame; card titles, the
// blank and the balance sums read cleanly; the clock plot is a slider with a spoken value.
//   node test/screenreader.mjs        (needs a static server on port 8123)
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:8123/';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); console.log(`${c ? 'PASS' : 'FAIL'} ${m}`); };
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(`${BASE}?tier=low&mode=nuclear&star=m15`);
await page.waitForFunction(() => { const b = document.querySelector('.mode-btn'); return b && !b.disabled; });

// a whole run with the pause off, four times as fast, counting what the live regions say
await page.evaluate(() => {
  window.__said = [];
  new MutationObserver((ms) => {
    for (const m of ms) {
      const el = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      const live = el.closest('[aria-live]:not([aria-live=off]), [role=status], [role=alert]');
      if (live && !live.closest('[aria-hidden=true], [hidden]')) window.__said.push([performance.now(), live.id || live.className, live.textContent]);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true });
  document.querySelector('#btn-holds').click();
  window.__sim.startRun('nuclear', 'm15');
  window.__sim.director.speed = 4;
});
await page.waitForFunction(() => window.__sim.director.beat >= window.__sim.director.beats.length - 2, null, { timeout: 120000 });
await page.waitForTimeout(1500);
const said = await page.evaluate(() => window.__said);
const beats = await page.evaluate(() => window.__sim.director.beats.length);
const desc = said.filter((s) => s[1] === 'view-desc');
const descDistinct = desc.filter((s, i) => i === 0 || s[2] !== desc[i - 1][2]);
ok(descDistinct.length <= beats + 2, `view description spoken ${descDistinct.length} times over ${beats} beats`);
let burst = 0;
for (let i = 0; i < said.length; i++) { const n = said.filter((s) => s[1] === said[i][1] && s[0] >= said[i][0] && s[0] < said[i][0] + 1000).length; burst = Math.max(burst, n); }
ok(burst <= 3, `no live region speaks more than 3 times in a second (most: ${burst})`);
ok(!desc.some((s) => /Zoomed/.test(s[2])), 'the spoken description never catches a zoom halfway');

// a held equation: title, blank and sums
await page.evaluate(() => { document.querySelector('#btn-holds').click(); window.__sim.startRun('nuclear', 'm15'); window.__sim.director.speed = 1; });
await page.waitForFunction(() => window.__sim.director.held, null, { timeout: 30000 });
await page.waitForTimeout(300);
const snap = await page.locator('#eq-now').ariaSnapshot();
ok(/heading ".*, now"/.test(snap), 'the card title ends ", now" instead of running into the badge');
const blank = await page.evaluate(() => {
  const t = document.querySelector('#eq-now .has-blank');
  const walk = (n) => (n.nodeType === 3 ? n.textContent : n.nodeType === 1 && n.getAttribute('aria-hidden') !== 'true' && n.tagName !== 'INPUT' ? [...n.childNodes].map(walk).join('') : '');
  return walk(t).trim();
});
ok(/^missing nucleus, mass number \d+, atomic number \d+:$/.test(blank), `the blank reads once: "${blank}"`);
const sums = await page.locator('#eq-now .sumrow').first().evaluate((r) => r.textContent.replace(/\s+/g, ' ').trim());   // the text a screen reader is given
ok(/^Mass numbers: left .+ = .+; right .+ = .+\.$/.test(sums), `the sums read with pauses: "${sums}"`);
ok(!snap.includes('"open '), 'item list does not start a button name with "open"');

// the whole star beside the cut one, and the Sun, are in the description
const desc2 = async (cut) => {
  await page.evaluate((cut) => { const d = window.__sim.director; d.goto(0, 0.6); d.playing = false; d.cutaway = cut; }, cut);
  await page.waitForTimeout(1200);
  return page.locator('#view-desc-visible').innerText();
};
const withCut = await desc2(true), noCut = await desc2(false);
ok(/whole star/.test(withCut) && /Sun is drawn to the left at the same scale/.test(withCut), 'the description names the whole star beside the cut one, and the Sun');
ok(!/whole star/.test(noCut) && /Sun is drawn/.test(noCut), 'without the cutaway: one star, and the Sun');
const tags = await page.evaluate(() => [...document.querySelectorAll('#labels .tag')].filter((t) => t.style.opacity === '1').map((t) => t.textContent));
ok(tags.some((t) => /The Sun/.test(t)), `the Sun is labeled in the view (${tags.join(' | ')})`);

// the clock plot in General Chemistry I
await page.goto(`${BASE}?tier=low&mode=genchem&star=m25`);
await page.waitForFunction(() => { const b = document.querySelector('.mode-btn'); return b && !b.disabled; });
await page.evaluate(() => { window.__sim.startRun('genchem', 'm25'); const d = window.__sim.director; const b = d.beats.findIndex((x) => x.kind === 'blackhole'); const it = d.beats[b].items.find((i) => i.id === 'clock'); d.gotoItem(it); window.__sim.panel.showItem(it); });
await page.waitForTimeout(500);
const slider = page.locator('#eq-now svg[role=slider]');
ok(await slider.count() === 1, 'the clock plot is a slider');
await slider.focus();
await page.keyboard.press('ArrowRight');
const vt = await slider.getAttribute('aria-valuetext');
ok(/horizon radii: a clock runs at [\d.]+ seconds per second/.test(vt || ''), `the slider speaks its value: "${vt}"`);
ok(errors.length === 0, `no page errors ${errors.join('; ')}`);
await browser.close();
console.log(fails.length ? `FAILED: ${fails.length}` : 'screen reader checks: all passed');
process.exit(fails.length ? 1 : 0);
