// The completion code shown on the page matches certCode() for the same inputs, and appears only when all
// three stars are finished in the mode.
import { createRequire } from 'module';
import { readFileSync } from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { certCode, dayKey } = await import('../src/code.js');
const config = JSON.parse(readFileSync(new URL('../data/config.json', import.meta.url)));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let fail = 0;
for (const mode of Object.keys(config.modes)) {
  const page = await browser.newPage();
  await page.goto('http://127.0.0.1:8123/?tier=low');
  // two stars finished: no code offered
  await page.evaluate((m) => localStorage.setItem('s2bh.progress', JSON.stringify({ [m]: ['m1', 'm15'] })), mode);
  await page.reload(); await page.waitForTimeout(500);
  const none = await page.$(`[data-code="${mode}"]`);
  if (none) { console.log(`FAIL ${mode}: code offered with two stars finished`); fail++; }
  // the optional stars do not stand in for a needed one
  await page.evaluate((m) => localStorage.setItem('s2bh.progress', JSON.stringify({ [m]: ['m1', 'm15', 'm25'] })), mode);
  await page.reload(); await page.waitForTimeout(500);
  if (await page.$(`[data-code="${mode}"]`)) { console.log(`FAIL ${mode}: code offered with the optional 25 solar mass star instead of the 60`); fail++; }
  await page.evaluate((m) => localStorage.setItem('s2bh.progress', JSON.stringify({ [m]: ['m1', 'm5', 'm15'] })), mode);
  await page.reload(); await page.waitForTimeout(500);
  if (await page.$(`[data-code="${mode}"]`)) { console.log(`FAIL ${mode}: code offered with the optional star instead of a needed one`); fail++; }
  await page.evaluate((m) => localStorage.setItem('s2bh.progress', JSON.stringify({ [m]: ['m1', 'm15', 'm60'] })), mode);
  await page.reload(); await page.waitForTimeout(500);
  await page.focus(`[data-code="${mode}"]`); await page.keyboard.press('Enter');
  await page.keyboard.type('  JDoe12@school.edu ');
  await page.keyboard.press('Enter');
  const shown = await page.textContent('#code-val');
  const M = config.modes[mode];
  const expect = certCode(M.code_prefix, M.code_secret, 'jdoe12', M.extra_credit_points, dayKey(new Date()));
  const stored = await page.evaluate(() => JSON.stringify(localStorage));
  const ok = shown === expect && !/jdoe/i.test(stored) && new RegExp(`^${M.code_prefix}-[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$`).test(shown);
  if (!ok) fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${mode}: page ${shown}, certCode ${expect}, username stored: ${/jdoe/i.test(stored)}`);
  await page.close();
}
await browser.close();
process.exit(fail ? 1 : 0);
