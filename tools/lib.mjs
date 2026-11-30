// Shared by the build scripts: loads the data through src/data.js (bundled for Node with esbuild), so the
// pre-lab and the print page format values exactly as the tool does.
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { createRequire } from 'module';
import * as esbuild from 'esbuild';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export async function loadData() {
  const res = await esbuild.build({
    entryPoints: [`${ROOT}/src/data.js`], bundle: true, platform: 'node', format: 'cjs', write: false, logLevel: 'error',
  });
  const code = res.outputFiles[0].text;
  const mod = { exports: {} };
  // the bundle only reads JSON that esbuild inlined; it has no other imports
  new Function('module', 'exports', 'require', code)(mod, mod.exports, createRequire(import.meta.url));
  const D = mod.exports;
  const json = (p) => JSON.parse(readFileSync(`${ROOT}/${p}`, 'utf8'));
  return { ...D, prelab: json('data/prelab.json'), config: json('data/config.json'), stars: json('data/stars.json'), constantsFile: json('data/constants.json') };
}
