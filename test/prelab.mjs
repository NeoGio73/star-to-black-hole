// The pre-lab page in each mode, on a desktop and a phone, with and without JavaScript; every explorer and
// the self-check by keyboard; no console errors; nothing stored.
//   node test/prelab.mjs [outprefix]
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const out = process.argv[2] || '/tmp/prelab';
const BASE = process.env.BASE || 'http://127.0.0.1:8123/prelab/';
const browser = await chromium.launch();
let fail = 0;
const check = (cond, msg) => { if (!cond) { fail++; console.log('  FAIL', msg); } };
for (const [vw, vh, tag] of [[1280, 900, 'desk'], [375, 812, 'phone']]) {
  for (const mode of ['', 'elements', 'nuclear', 'genchem']) {
    const page = await browser.newPage({ viewport: { width: vw, height: vh } });
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(BASE + (mode ? `?mode=${mode}` : ''));
    await page.waitForTimeout(200);
    const info = await page.evaluate(() => ({
      sections: [...document.querySelectorAll('main section[data-modes]')].filter((s) => !s.hidden).map((s) => s.id),
      qs: [...document.querySelectorAll('#quiz > li')].filter((l) => !l.hidden).length,
      explorers: [...document.querySelectorAll('.explorer')].filter((e) => !e.closest('[hidden]')).map((e) => e.id),
      go: document.querySelector('.go').getAttribute('href'),
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      small: [...document.querySelectorAll('.explorer button, .explorer select, .options button, .modelink, .go')].filter((b) => b.offsetParent && b.getBoundingClientRect().height < 43.5).length,
    }));
    check(!errors.length, `${tag} ${mode}: console errors ${errors.join(' | ')}`);
    check(!info.overflow, `${tag} ${mode}: the page scrolls sideways`);
    check(info.small === 0, `${tag} ${mode}: ${info.small} controls under 44 px`);
    if (mode) check(info.go === `../?mode=${mode}`, `${tag} ${mode}: start link ${info.go}`);
    // the self-check by keyboard: Tab to the first option of the first question and press Enter
    const first = await page.$('#quiz > li:not([hidden]) .options button');
    await first.focus(); await page.keyboard.press('Enter');
    const fb = await page.textContent('#quiz > li:not([hidden]) .feedback');
    check(/Right|Not quite/.test(fb), `${tag} ${mode}: self-check gives no feedback`);
    // each explorer: press its first button or change its first control by keyboard
    for (const id of info.explorers) {
      const before = await page.$eval(`#${id} .ex-ui`, (e) => e.textContent);
      const ctl = await page.$(`#${id} .ex-ui button, #${id} .ex-ui input[type=range], #${id} .ex-ui select, #${id} .ex-ui input`);
      await ctl.focus();
      const tagName = await ctl.evaluate((e) => e.tagName + (e.type || ''));
      if (/range/.test(tagName)) await page.keyboard.press('ArrowRight');
      else if (/SELECT/.test(tagName)) await page.keyboard.press('ArrowDown');
      else if (/BUTTON/.test(tagName)) await page.keyboard.press('Enter');
      else { await page.keyboard.press('End'); await page.keyboard.type('0'); }
      await page.waitForTimeout(80);
      const after = await page.$eval(`#${id} .ex-ui`, (e) => e.textContent);
      check(after !== before || /balance/.test(id), `${tag} ${mode}: explorer ${id} did not respond to the keyboard`);
    }
    const stored = await page.evaluate(() => localStorage.length);
    check(stored === 0, `${tag} ${mode}: something was stored`);
    console.log(`${tag} ${mode || 'all'}: ${info.sections.length} sections, ${info.qs} questions, explorers ${info.explorers.join(' ')}`);
    await page.screenshot({ path: `${out}-${tag}-${mode || 'all'}.png`, fullPage: true });
    await page.close();
  }
}
// without JavaScript the readings, diagrams and questions are still there
const ctx = await browser.newContext({ javaScriptEnabled: false });
const p2 = await ctx.newPage();
await p2.goto(BASE);
const nojs = await p2.evaluate(() => ({ p: document.querySelectorAll('main section p').length, svg: document.querySelectorAll('figure.diagram').length, q: document.querySelectorAll('#quiz > li').length }));
const nq = JSON.parse(require('fs').readFileSync(new URL('../data/prelab.json', import.meta.url), 'utf8')).questions.length;
check(nojs.p > 30 && nojs.svg >= 6 && nojs.q === nq, `no JavaScript: ${JSON.stringify(nojs)}`);
console.log('no JavaScript:', JSON.stringify(nojs));
await browser.close();
console.log(fail ? `${fail} failures` : 'all pre-lab checks pass');
process.exit(fail ? 1 : 0);
