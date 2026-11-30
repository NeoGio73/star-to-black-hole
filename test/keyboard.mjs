// Runs stars from start to ending using only the keyboard, and checks there are no console errors.
//   node test/keyboard.mjs [mode] [star] [--wrong]      (defaults: every mode and every star)
// Needs a static server on http://127.0.0.1:8123/ (python3 -m http.server 8123 from the repository root).
// The test reads the page's state to know the answers, but every interaction is a key press.
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const WRONG = process.argv.includes('--wrong');
const BASE = process.env.BASE || 'http://127.0.0.1:8123/';
const modes = args[0] ? [args[0]] : ['elements', 'nuclear', 'genchem'];
const stars = args[1] ? [args[1]] : ['m1', 'm5', 'm15', 'm25', 'm60'];

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let failures = 0;
for (const mode of modes) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  for (const star of stars) {
    const page = await context.newPage();
    // THROTTLE=4 slows the CPU fourfold, to see the test as a slow machine would run it
    if (process.env.THROTTLE) { const cdp = await context.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: Number(process.env.THROTTLE) }); }
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    await page.goto(`${BASE}?mode=${mode}&star=${star}&tier=low`);
    await page.waitForFunction(() => { const b = document.querySelector('.mode-btn'); return b && !b.disabled; });
    // the chosen mode's button has focus once the graphics check is done
    const focused = await page.evaluate(() => document.activeElement && document.activeElement.dataset.mode);
    if (focused !== mode) { console.log(`  ${mode}/${star}: start button not focused (${focused})`); failures++; }
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => window.__sim.director);
    // speed up the animation between stops; holds still happen at every item
    await page.evaluate(() => { window.__sim.director.speed = 12; });
    let steps = 0, answered = 0, revealed = 0, problems = [];
    const t0 = Date.now();
    while (steps < 400 && Date.now() - t0 < 240000) {
      steps++;
      const s = await page.evaluate(() => {
        const sim = window.__sim, d = sim.director, it = d.item, st = it && sim.run.state.get(it.key);
        const ae = document.activeElement;
        return { beat: d.beat, n: sim.run.beats.length, p: d.p, playing: d.playing, held: d.held, kind: it && it.kind, id: it && it.id, needs: it && it.needs, done: st && st.done,
          focus: ae ? (ae.id || ae.className || ae.tagName) : '', focusTag: ae && ae.tagName, inPanel: !!(ae && ae.closest && ae.closest('#eq-now')), allDone: sim.panel.allDone() };
      });
      if (s.beat === s.n - 1 && !s.playing && s.p >= 1 && s.allDone) break;
      if (s.playing) { await page.waitForTimeout(60); continue; }
      if (s.held && s.needs && !s.done) {
        // the tool moves focus into the card a moment after it stops; on a slow machine that moment is longer
        await page.waitForFunction(() => !!(document.activeElement && document.activeElement.closest && document.activeElement.closest('#eq-now')), null, { timeout: 2000 }).catch(() => {});
        s.inPanel = await page.evaluate(() => !!(document.activeElement && document.activeElement.closest && document.activeElement.closest('#eq-now')));
        s.focus = await page.evaluate(() => document.activeElement && (document.activeElement.id || document.activeElement.className));
        if (!s.inPanel) { problems.push(`answer box not focused at ${s.id} (focus: ${s.focus})`); await page.evaluate(() => window.__sim.panel.focusAnswer()); }
        const ans = await page.evaluate(() => {
          const sim = window.__sim, it = sim.director.item, card = document.querySelector('#eq-now .card');
          const input = card.querySelector('input.blank:not([readonly])');
          if (input) return { type: 'input', value: window.__sim.answer(it) };
          const opts = [...card.querySelectorAll('.opt')];
          return { type: 'choice', right: opts.findIndex((b) => b._right), count: opts.length, focusIdx: opts.indexOf(document.activeElement) };
        });
        if (ans.type === 'input') {
          if (WRONG && answered % 3 === 0) {
            for (let k = 0; k < 3; k++) { await page.keyboard.press('Control+A'); await page.keyboard.type(String(ans.value) === '999' ? '998' : (/^\d+$/.test(String(ans.value)) ? '999' : 'Xx')); await page.keyboard.press('Enter'); await page.waitForTimeout(30); }
            revealed++;
          } else {
            await page.keyboard.press('Control+A');
            await page.keyboard.type(String(ans.value));
            await page.keyboard.press('Enter');
          }
        } else {
          // move from the focused option to the right one with Tab, then press Enter
          let i = ans.focusIdx < 0 ? 0 : ans.focusIdx;
          if (WRONG && answered % 3 === 0) {
            // pick wrong options three times
            let picked = 0;
            for (let j = 0; j < ans.count && picked < 3; j++) {
              await page.evaluate((j) => document.querySelectorAll('#eq-now .card .opt')[j].focus(), j);
              const isRight = await page.evaluate((j) => document.querySelectorAll('#eq-now .card .opt')[j]._right, j);
              if (!isRight) { await page.keyboard.press('Enter'); picked++; }
            }
            revealed++;
          } else {
            while (i < ans.right) { await page.keyboard.press('Tab'); i++; }
            await page.keyboard.press('Enter');
          }
        }
        answered++;
        // after an answer the tool moves focus to Continue once the result has been announced
        await page.waitForFunction(() => { const it = window.__sim.director.item; const st = it && window.__sim.run.state.get(it.key); return st && st.done && document.activeElement && document.activeElement.id === 'btn-play'; }, null, { timeout: 2000 }).catch(() => {});
        const after = await page.evaluate(() => { const sim = window.__sim, it = sim.director.item; return { done: sim.run.state.get(it.key).done, focus: document.activeElement && document.activeElement.id }; });
        if (!after.done) problems.push(`item ${s.id} not done after answering`);
        if (after.focus !== 'btn-play') problems.push(`focus not on Continue after ${s.id} (${after.focus})`);
        await page.keyboard.press('Enter');
        continue;
      }
      // held on a card or a net equation, or paused at the end of a beat: Continue
      if (s.focus !== 'btn-play') { problems.push(`focus not on Continue at ${s.kind}:${s.id} (${s.focus})`); await page.evaluate(() => document.getElementById('btn-play').focus()); }
      await page.keyboard.press('Enter');
      await page.waitForTimeout(40);
    }
    const end = await page.evaluate(() => ({ beat: window.__sim.director.beat, n: window.__sim.run.beats.length, all: window.__sim.panel.allDone(), progress: JSON.parse(localStorage.getItem('s2bh.progress') || '{}') }));
    const finished = (end.progress[mode] || []).includes(star);
    const ok = end.beat === end.n - 1 && end.all && finished && !errors.length && !problems.length;
    if (!ok) failures++;
    console.log(`${ok ? 'PASS' : 'FAIL'} ${mode}/${star}: ${answered} answered${revealed ? ` (${revealed} by three wrong tries)` : ''}, ${steps} steps, finished=${finished}`);
    for (const p of [...new Set(problems)].slice(0, 8)) console.log('   problem:', p);
    for (const e of errors.slice(0, 5)) console.log('   error:', e);
    await page.close();
  }
  await context.close();
}
await browser.close();
process.exit(failures ? 1 : 0);
