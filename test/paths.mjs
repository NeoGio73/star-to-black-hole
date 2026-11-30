// Paths the keyboard test does not take: the pause turned off (and finishing open items from the summary),
// switching stars in the middle of a run, resizing and rotating, a hidden tab, sound on through a run,
// review marks in every mode, the timeline and the view controls, and the Light tab's matching task.
//   node test/paths.mjs        (needs a static server on port 8123)
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
// which stars still have values to check: the review-mark checks below follow the data, not a fixed star
const UNCHECKED = ['to-verify', 'draft'];
const STARS = JSON.parse(require('fs').readFileSync(new URL('../data/stars.json', import.meta.url), 'utf8')).stars;
const flaggedDurations = (s) => s.stages.filter((st) => UNCHECKED.includes(st.duration.status)).length;
const DUR_STAR = STARS.find((s) => flaggedDurations(s) > 0) || STARS.find((s) => s.id === 'm5');
const MARK_STAR = STARS.find((s) => ['core_temperature', 'duration'].some((k) => UNCHECKED.includes(s.stages[0][k].status))) || STARS.find((s) => s.id === 'm15');
const BASE = process.env.BASE || 'http://127.0.0.1:8123/';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
let fail = 0;
const check = (ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) fail++; };

async function open(mode, star, extra = '') {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') page.errors.push(m.text()); });
  page.on('dialog', (d) => d.accept());
  await page.goto(`${BASE}?tier=low&mode=${mode}&star=${star}${extra}`);
  await page.waitForFunction(() => { const b = document.querySelector('.mode-btn'); return b && !b.disabled; });
  return { ctx, page };
}
const state = (page) => page.evaluate(() => { const d = window.__sim.director, r = window.__sim.run; return { beat: d.beat, n: r.beats.length, p: d.p, playing: d.playing, held: d.held, star: r.star.id, allDone: window.__sim.panel.allDone(), open: r.beats.flatMap((b) => b.items).filter((it) => it.needs && !(r.state.get(it.key) || {}).done).length }; });

// 1. pause off: the run plays straight through, open items stay open, and the summary leads back to them
{
  const { ctx, page } = await open('nuclear', 'm1');
  await page.click('.mode-btn[data-mode="nuclear"]');
  await page.click('#btn-holds');                        // pause off (the top bar shows once a run starts)
  await page.evaluate(() => { const d = window.__sim.director; d.held = false; d.playing = true; });
  await page.evaluate(() => { window.__sim.director.speed = 40; });
  await page.waitForFunction(() => { const d = window.__sim.director; return d.beat === window.__sim.run.beats.length - 1 && d.p >= 1; }, null, { timeout: 120000 });
  let s = await state(page);
  check(!s.playing && s.open > 0, `pause off: ran to the end without stopping, ${s.open} items left open`);
  const pref = await page.evaluate(() => JSON.parse(localStorage.getItem('s2bh.prefs')).pause);
  check(pref === false, 'pause off: the setting is remembered');
  // the summary card lists the open items; go to the first, then follow "Next open item" by keyboard
  await page.evaluate(() => { const d = window.__sim.director; window.__sim.panel.showItem(d.beats[d.beats.length - 1].items[0]); });
  const listed = await page.$$eval('#eq-now [data-goto]', (b) => b.length);
  check(listed > 0 && listed <= 5, `pause off: the summary lists open items (${listed} shown)`);
  const first = await page.$('#eq-now [data-goto]');
  await first.focus(); await page.keyboard.press('Enter');
  let guard = 0, lastLabel = '';
  while ((await state(page)).open > 0 && guard++ < 40) {
    await page.waitForTimeout(150);
    const ans = await page.evaluate(() => { const it = window.__sim.director.item; return { v: window.__sim.answer(it), id: it.id }; });
    const input = await page.$('#eq-now input.blank:not([readonly])');
    if (!input) { console.log('   no answer box for', ans.id); break; }
    await input.focus(); await page.keyboard.type(String(ans.v)); await page.keyboard.press('Enter');
    // focus lands on "Next open item" (or "back to the summary"); Enter follows it
    await page.waitForFunction(() => document.activeElement && document.activeElement.closest('.after-actions'), null, { timeout: 2000 }).catch(() => {});
    lastLabel = await page.evaluate(() => document.activeElement && document.activeElement.textContent);
    await page.keyboard.press('Enter');
  }
  check(/back to the summary/.test(lastLabel || ''), `pause off: "Next open item" leads through every open item, then back to the summary`);
  // back to the summary: the star is finished
  await page.evaluate(() => { const d = window.__sim.director; d.goto(d.beats.length - 1, 1); window.__sim.panel.showItem(d.beats[d.beats.length - 1].items[0]); });
  await page.waitForTimeout(200);
  s = await state(page);
  const prog = await page.evaluate(() => JSON.parse(localStorage.getItem('s2bh.progress') || '{}'));
  check(s.open === 0 && (prog.nuclear || []).includes('m1'), 'pause off: open items finished from the summary, star finished');
  check(!page.errors.length, `pause off: no console errors ${page.errors.slice(0, 2).join(' | ')}`);
  await ctx.close();
}

// 2. switching stars in the middle of a run
{
  const { ctx, page } = await open('elements', 'm1');
  await page.click('.mode-btn[data-mode="elements"]');
  await page.evaluate(() => { const d = window.__sim.director; d.gotoItem(d.beats[0].items[0]); window.__sim.panel.showItem(d.beats[0].items[0]); });
  await page.fill('#eq-now input.blank', '7'); await page.press('#eq-now input.blank', 'Enter');   // one wrong try
  await page.click('#star-pick [data-star="m25"]');      // asks first; the test accepts
  await page.waitForTimeout(400);
  const s = await state(page);
  const list = await page.$$eval('#eq-list .grp-name', (g) => g.map((x) => x.textContent));
  const tl = await page.$$eval('#timeline .tl-seg', (x) => x.length);
  check(s.star === 'm25' && s.beat === 0, 'switch star: the new star starts at its first stage');
  check(list.includes('Silicon burning') && tl === 11, `switch star: the item list and timeline belong to the new star (${tl} segments)`);
  const url = await page.evaluate(() => location.search);
  check(/star=m25/.test(url), 'switch star: the address follows');
  check(!page.errors.length, `switch star: no console errors ${page.errors.slice(0, 2).join(' | ')}`);
  await ctx.close();
}

// 3. resizing and rotating during a run, and a hidden tab
{
  const { ctx, page } = await open('nuclear', 'm15');
  await page.click('.mode-btn[data-mode="nuclear"]');
  await page.evaluate(() => { const d = window.__sim.director; d.goto(2, 0.5); d.cutaway = true; });
  for (const [w, h] of [[390, 844], [844, 390], [768, 1024], [1920, 1080], [1280, 800]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(350);
    const r = await page.evaluate(() => {
      const c = document.getElementById('gl'), v = document.getElementById('viewport');
      return { cw: c.clientWidth, vw: v.clientWidth, ch: c.clientHeight, vh: v.clientHeight, aspect: window.__sim.view.camera.aspect, scale: document.querySelector('#scalebar .lbl').textContent, overflow: document.documentElement.scrollWidth - window.innerWidth };
    });
    const ok = Math.abs(r.cw - r.vw) <= 1 && Math.abs(r.ch - r.vh) <= 1 && Math.abs(r.aspect - r.vw / r.vh) < 0.02 && r.scale && r.overflow <= 0;
    check(ok, `resize to ${w}×${h}: canvas fills the view, camera aspect matches, scale bar "${r.scale}", no sideways scroll`);
  }
  // a hidden tab: the animation does not jump ahead when the tab comes back
  await page.evaluate(() => { const d = window.__sim.director; d.goto(1, 0.05); d.playing = true; d.pauseAtEquations = false; d.speed = 1; });
  const before = (await state(page)).p;
  const other = await ctx.newPage(); await other.goto('about:blank'); await other.bringToFront();
  await page.waitForTimeout(3000);
  await page.bringToFront(); await page.waitForTimeout(300);
  const after = await state(page);
  check(after.beat === 1 && after.p - before < 0.25, `hidden tab: progress moved ${(after.p - before).toFixed(3)} of the beat in 3.3 s, no jump`);
  check(!page.errors.length, `resize and hidden tab: no console errors ${page.errors.slice(0, 2).join(' | ')}`);
  await ctx.close();
}

// 4. sound on through a whole run (pause off, fast)
{
  const { ctx, page } = await open('genchem', 'm60');
  await page.click('.mode-btn[data-mode="genchem"]');
  await page.click('#btn-sound');
  await page.click('#btn-holds');
  await page.evaluate(() => { window.__sim.director.speed = 40; });
  await page.waitForFunction(() => { const d = window.__sim.director; return d.beat === window.__sim.run.beats.length - 1 && d.p >= 1; }, null, { timeout: 120000 });
  const snd = await page.evaluate(() => JSON.parse(localStorage.getItem('s2bh.prefs')).sound);
  check(snd === true && !page.errors.length, `sound on through a run: no errors ${page.errors.slice(0, 2).join(' | ')}`);
  await ctx.close();
}

// 5b. the HR diagram: in every mode, one row per stage, a description, and a dot that follows the star
for (const mode of ['elements', 'nuclear', 'genchem']) {
  const { ctx, page } = await open(mode, 'm60');
  await page.click(`.mode-btn[data-mode="${mode}"]`);
  await page.evaluate(() => { const d = window.__sim.director; d.goto(0, 0.6); d.playing = false; });
  await page.click('#tab-hr');
  await page.waitForTimeout(300);
  const a = await page.evaluate(() => ({ rows: document.querySelectorAll('#hr-rows tr').length, stages: window.__sim.run.star.stages.length, label: document.querySelector('#hr-chart svg').getAttribute('aria-label'), dot: [...document.querySelectorAll('#hr-chart circle')].filter((c) => c.getAttribute('opacity') === '1').map((c) => c.getAttribute('cx')) }));
  await page.evaluate(() => { const d = window.__sim.director; d.goto(1, 0.6); d.playing = false; });
  await page.waitForTimeout(200);
  await page.click('#tab-hr');      // a new stage brings the panel back to its equation
  await page.waitForTimeout(300);
  const b = await page.evaluate(() => ({ dot: [...document.querySelectorAll('#hr-chart circle')].filter((c) => c.getAttribute('opacity') === '1').map((c) => c.getAttribute('cx')), label: document.querySelector('#hr-chart svg').getAttribute('aria-label') }));
  await page.evaluate(() => { const d = window.__sim.director; d.goto(d.beats.findIndex((x) => x.kind === 'blackhole'), 0.5); d.playing = false; });
  await page.waitForTimeout(200);
  await page.click('#tab-hr');
  await page.waitForTimeout(300);
  const c = await page.evaluate(() => ({ dots: [...document.querySelectorAll('#hr-chart circle')].filter((x) => x.getAttribute('opacity') === '1').length, gone: !document.getElementById('hr-gone').hidden }));
  check(a.rows === a.stages && /60 solar masses/.test(a.label || ''), `${mode} HR diagram: ${a.rows} rows for ${a.stages} stages, with a description`);
  check(a.dot.length === 2 && b.dot.length === 2 && Number(b.dot[0]) < Number(a.dot[0]) && /helium burning/.test(b.label), `${mode} HR diagram: the dot moves left as the 60 solar mass star becomes a Wolf-Rayet star (${a.dot[0]} → ${b.dot[0]})`);
  check(c.dots === 0 && c.gone, `${mode} HR diagram: after the star dies the dot goes and the note says so`);
  check(!page.errors.length, `${mode} HR diagram: no errors ${page.errors.join(' | ')}`);
  await ctx.close();
}

// 5a. the timeline flags durations still to be checked (a star that has some, if any star does)
{
  const { ctx, page } = await open('nuclear', DUR_STAR.id, '&review=1');
  await page.click('.mode-btn[data-mode="nuclear"]');
  await page.waitForTimeout(300);
  const flags = await page.$$eval('#timeline .d', (x) => x.filter((e) => e.textContent.includes('⚑')).length);
  check(flags === flaggedDurations(DUR_STAR), `review marks: the ${DUR_STAR.id} star's ${flaggedDurations(DUR_STAR)} unchecked durations are flagged on the timeline (${flags})`);
  await ctx.close();
}

// 5. review marks in every mode, the timeline, the view controls and keyboard shortcuts
for (const mode of ['elements', 'nuclear', 'genchem']) {
  // a star whose first stage still has a value to check, so the panel must show marks
  const { ctx, page } = await open(mode, MARK_STAR.id, '&review=1');
  await page.click(`.mode-btn[data-mode="${mode}"]`);
  await page.waitForTimeout(300);
  const marks = await page.$$eval('.rv-mark, .rv', (x) => x.length);
  const tlFlags = await page.$$eval('#timeline .d', (x) => x.filter((e) => e.textContent.includes('⚑')).length);
  // the timeline flags exactly the stages whose duration is still to be checked (none, once all are sourced)
  const tlWant = await page.evaluate(() => window.__sim.run.beats.filter((b) => b.kind === 'stage' && ['to-verify', 'draft'].includes(b.stage.duration.status)).length);
  check(marks > 0 && tlFlags === tlWant, `review marks in ${mode}: ${marks} marks in the panel, ${tlFlags} of ${tlWant} flagged durations on the timeline`);
  // timeline: jump to the supernova, back to helium
  await page.click('#timeline .tl-seg:nth-child(2)');
  await page.waitForTimeout(150);
  let s = await state(page);
  check(s.beat === 1, `${mode}: a timeline segment jumps to its stage`);
  await page.focus('#viewport'); await page.evaluate(() => document.activeElement.blur());
  await page.keyboard.press('n'); await page.waitForTimeout(100);
  s = await state(page);
  check(s.beat === 2, `${mode}: the N key moves to the next stage`);
  await page.keyboard.press('c'); await page.waitForTimeout(100);
  const cut = await page.evaluate(() => window.__sim.director.cutaway);
  check(cut === false, `${mode}: the C key turns the cutaway off`);
  await page.click('#btn-cut');
  if (mode === 'genchem') {
    // paused, so a new equation does not switch the panel to its tab while the keys are pressed
    await page.evaluate(() => { window.__sim.director.playing = false; });
    await page.click('#tab-light');
    const n = await page.$$eval('#panel-light select', (x) => x.length);
    // answer every line by keyboard: focus the select and pick with the arrow keys until right
    let right = 0;
    for (let i = 0; i < n; i++) {
      const sel = await page.$(`#line-${i}`);
      const want = await page.evaluate((i) => { const t = document.querySelector(`#line-${i}`).closest('li').querySelector('label').textContent; return t; }, i);
      for (let k = 0; k < 4; k++) {
        if (await sel.isDisabled()) break;
        await sel.focus(); await page.keyboard.press('ArrowDown'); await page.waitForTimeout(60);
      }
      if (await page.$eval(`#line-${i}`, (s) => s.closest('li').querySelector('.feedback').textContent.length > 0)) right++;
    }
    check(right === n, `genchem Light tab: all ${n} lines matched or shown by keyboard (${right} of ${n})`);
  }
  check(!page.errors.length, `${mode} review and controls: no console errors ${page.errors.slice(0, 2).join(' | ')}`);
  await ctx.close();
}

await browser.close();
console.log(fail ? `${fail} failures` : 'all path checks pass');
process.exit(fail ? 1 : 0);
