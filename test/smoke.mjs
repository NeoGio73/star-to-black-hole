// Loads the page in Chromium, reports console errors and takes screenshots.
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const url = process.argv[2] || 'http://127.0.0.1:8123/';
const out = process.argv[3] || '/tmp/shot';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1400, height: 860 } });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
await page.goto(url);
await page.waitForTimeout(9000);
await page.screenshot({ path: out + '-start.png' });
console.log('status:', await page.evaluate(() => window.__sim && window.__sim.status));
console.log(errors.join('\n') || 'no console errors');
await browser.close();
