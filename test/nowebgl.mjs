// Without WebGL the tool shows a plain message and the pre-lab link instead of a blank page.
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const browser = await chromium.launch({ args: ['--disable-webgl', '--disable-webgl2', '--disable-3d-apis'] });
const page = await browser.newPage();
await page.goto('http://127.0.0.1:8123/');
await page.waitForTimeout(800);
const r = await page.evaluate(() => ({ shown: !document.getElementById('nowebgl').hidden, link: !!document.querySelector('#nowebgl a[href="prelab/"]'), app: getComputedStyle(document.getElementById('app')).display }));
console.log(r.shown && r.link && r.app === 'none' ? 'PASS no WebGL: message and pre-lab link shown' : 'FAIL ' + JSON.stringify(r));
await browser.close();
process.exit(r.shown && r.link ? 0 : 1);
