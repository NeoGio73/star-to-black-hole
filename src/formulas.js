// The formulas of data/text.json as HTML, made with KaTeX when app.js is built (tools/build-app.mjs).
import RENDERED from 'virtual:formulas';

/** The formula with this key in T.formulas; display: on its own line, otherwise in the line of text. */
export const formula = (key, display = true) => RENDERED[display ? 'display' : 'inline'][key];
