// An automated accessibility audit with axe-core (WCAG 2.0, 2.1 and 2.2, levels A and AA) of the tool in
// every mode and every panel, its dialogs, the pre-lab in every mode, the print page and the worksheets, on a desktop and a
// phone. Needs axe-core (npm install --no-save axe-core) and a static server on port 8123.
//   node test/a11y.mjs [--verbose]
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const AXE = require.resolve('axe-core/axe.min.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8123/';
const verbose = process.argv.includes('--verbose');

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const found = new Map();   // rule id -> { impact, help, where: Set, nodes: Set }
let checked = 0;

async function audit(page, where, include) {
  await page.addScriptTag({ path: AXE });
  const res = await page.evaluate(async (inc) => {
    const r = await window.axe.run(inc ? { include: [inc] } : document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } });
    return r.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.map((n) => `${n.target.join(' ')} :: ${(n.failureSummary || '').split('\n').slice(1, 2).join(' ').trim()}`) }));
  }, include || null);
  checked++;
  for (const v of res) {
    if (!found.has(v.id)) found.set(v.id, { impact: v.impact, help: v.help, where: new Set(), nodes: new Set() });
    const f = found.get(v.id); f.where.add(where); v.nodes.forEach((n) => f.nodes.add(n));
  }
}

for (const [w, h, dev] of [[1366, 860, 'desktop'], [390, 844, 'phone']]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  // start screen, once the graphics check is done
  await page.goto(`${BASE}?tier=low`);
  await page.waitForFunction(() => { const b = document.querySelector('.mode-btn'); return b && !b.disabled; });
  await audit(page, `${dev} start screen`);
  for (const mode of ['elements', 'nuclear', 'genchem']) {
    await page.goto(`${BASE}?tier=low&mode=${mode}&star=m15`);
    await page.waitForFunction(() => { const b = document.querySelector('.mode-btn'); return b && !b.disabled; });
    await page.evaluate((m) => window.__sim.startRun(m, 'm15'), mode);
    // a stopped equation, the iron limit, the supernova and the summary
    for (const [pick, label] of [[(d) => d.beats[0].items[1], 'equation'], [(d) => d.beats[5].items[d.beats[5].items.length - 1], 'iron limit'], [(d) => d.beats.find((b) => b.kind === 'supernova').items.slice(-1)[0], 'supernova'], [(d) => d.beats[d.beats.length - 1].items.slice(-1)[0], 'summary']]) {
      await page.evaluate((src) => { const d = window.__sim.director; const it = (new Function('return ' + src))()(d); d.gotoItem(it); window.__sim.panel.showItem(it); }, pick.toString());
      await page.waitForTimeout(250);
      for (const tab of ['star', 'eq', 'table', 'hr'].concat(mode === 'genchem' ? ['energy', 'light'] : [])) {
        await page.click(`#tab-${tab}`);
        await page.waitForTimeout(80);
        await audit(page, `${dev} ${mode} ${label} ${tab} tab`);
      }
    }
    // origin colouring on, an element card open
    await page.click('#tab-table');
    await page.click('#pt-origin');
    await page.click('.pt-el[data-z="26"]');
    await audit(page, `${dev} ${mode} periodic table with origin colours`);
    // dialogs and the value popover
    await page.click('#tab-star');
    await page.click('#star-info .val');
    await audit(page, `${dev} ${mode} about-this-value popover`);
    await page.keyboard.press('Escape');
    for (const id of ['btn-about', 'btn-graphics']) {
      await page.evaluate((i) => document.getElementById(i).click(), id);
      await page.waitForTimeout(100);
      await audit(page, `${dev} ${mode} ${id.replace('btn-', '')} dialog`);
      await page.keyboard.press('Escape');
    }
  }
  // the completion code screen
  await page.evaluate(() => localStorage.setItem('s2bh.progress', JSON.stringify({ nuclear: ['m1', 'm15', 'm60'] })));
  await page.goto(`${BASE}?tier=low`);
  await page.waitForFunction(() => document.querySelector('[data-code="nuclear"]'));
  await page.click('[data-code="nuclear"]');
  await page.fill('#code-user', 'jdoe'); await page.click('#code-go');
  await audit(page, `${dev} code screen`);
  await page.evaluate(() => localStorage.clear());
  // review marks
  await page.goto(`${BASE}?tier=low&mode=nuclear&star=m60&review=1`);
  await page.waitForFunction(() => { const b = document.querySelector('.mode-btn'); return b && !b.disabled; });
  await page.evaluate(() => window.__sim.startRun('nuclear', 'm60'));
  await page.waitForTimeout(200);
  await audit(page, `${dev} review marks`);
  // the pre-lab and the print page
  for (const q of ['', '?mode=elements', '?mode=nuclear', '?mode=genchem', '?review=1']) {
    await page.goto(`${BASE}prelab/${q}`);
    await audit(page, `${dev} pre-lab ${q || '(all)'}`);
  }
  await page.goto(`${BASE}print.html`);
  await audit(page, `${dev} print page`);
  for (const m of ['elements', 'nuclear', 'genchem']) {
    await page.goto(`${BASE}worksheet/${m}.html`);
    await audit(page, `${dev} worksheet ${m}`);
  }
  await ctx.close();
}
await browser.close();

console.log(`${checked} views audited`);
if (!found.size) { console.log('no violations'); process.exit(0); }
for (const [id, f] of found) {
  console.log(`\n${f.impact.toUpperCase()} ${id}: ${f.help} (${f.where.size} views, ${f.nodes.size} distinct nodes)`);
  console.log('  in: ' + [...f.where].slice(0, verbose ? 100 : 4).join('; ') + (f.where.size > 4 && !verbose ? ' ...' : ''));
  for (const n of [...f.nodes].slice(0, verbose ? 40 : 6)) console.log('   - ' + n.slice(0, 220));
}
process.exit(1);
