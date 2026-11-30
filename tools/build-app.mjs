// Builds app.js. The formulas in data/text.json are turned into HTML here, with KaTeX, so the page loads
// KaTeX's style sheet and fonts but none of its code. A formula KaTeX cannot read stops the build.
import { readFileSync } from 'fs';
import * as esbuild from 'esbuild';
import katex from 'katex';
import { ROOT } from './lib.mjs';

const formulas = {
  name: 'formulas',
  setup(b) {
    b.onResolve({ filter: /^virtual:formulas$/ }, (a) => ({ path: a.path, namespace: 'formulas' }));
    b.onLoad({ filter: /.*/, namespace: 'formulas' }, () => {
      const file = `${ROOT}/data/text.json`;
      const T = JSON.parse(readFileSync(file, 'utf8'));
      const out = { display: {}, inline: {} };
      for (const [k, s] of Object.entries(T.formulas)) {
        out.display[k] = katex.renderToString(s, { throwOnError: true, displayMode: true });
        out.inline[k] = katex.renderToString(s, { throwOnError: true, displayMode: false });
      }
      return { contents: `export default ${JSON.stringify(out)};`, loader: 'js', watchFiles: [file] };
    });
  },
};

await esbuild.build({
  entryPoints: [`${ROOT}/src/main.js`], bundle: true, minify: true, format: 'esm', target: 'es2020',
  outfile: `${ROOT}/app.js`, plugins: [formulas], logLevel: 'info',
});
