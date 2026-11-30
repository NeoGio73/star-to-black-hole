// Writes prelab/index.html from prelab/template.html and the data files. Run by `npm run build`.
// Tokens in braces, such as {ni56_half_life}, become the value and unit of that key in constants.json,
// formatted by the same code the tool uses (src/data.js). [[A,Z,Symbol]] becomes nuclear notation.
// No number is typed into the template: every value comes from data/*.json.
import { readFileSync, writeFileSync } from 'fs';
import { loadData, ROOT } from './lib.mjs';

const D = await loadData();
const { prelab, config, C, ELEMENTS, REACTIONS, SPECTRAL, ORIGIN, T, valueText, plain, esc, sciText, REQUIRED, STARS, hrSVG, pointsOf, px, py, lumWords, tempWords, radiusWords } = D;
// how many stars the completion code needs, in words (a star marked optional in the data is an extra)
const NEEDED = ['no', 'one', 'two', 'three', 'four', 'five', 'six'][REQUIRED.length] || String(REQUIRED.length);
const EXTRA = STARS.filter((s) => s.optional).map((s) => plain(s.mass_solar));
const andList = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const template = readFileSync(`${ROOT}/prelab/template.html`, 'utf8');
const MODES = Object.keys(config.modes);
const used = new Set();                 // constants whose values the page shows (for the sources)

// ---- tokens and notation ----------------------------------------------------------------------------
function fillTokens(s) {
  return String(s).replace(/\{([a-z0-9_]+)\}/g, (m, k) => {
    if (!(k in C)) throw new Error(`unknown token {${k}} in prelab.json`);
    used.add(k);
    return `<span class="v" data-status="${C[k].status}" data-source="${esc(C[k].source)}">${esc(valueText(C[k]))}</span>`;
  });
}
export function nuc(A, Z, sym) {
  const z = String(Z).replace('-', '−');
  return `<span class="nuc" role="img" aria-label="${esc(sym)} with mass number ${A} and atomic number ${z.replace('+', 'plus ')}"><span class="az" aria-hidden="true"><span>${A}</span><span>${z}</span></span><span class="s" aria-hidden="true">${sym}</span></span>`;
}
const notation = (s) => s.replace(/\[\[([^,\]]+),([^,\]]+),([^\]]+)\]\]/g, (_, a, z, sym) => nuc(a.trim(), z.trim(), sym.trim()));
const prose = (s) => notation(fillTokens(esc(s)));

// ---- diagrams (SVG, drawn for this page) ------------------------------------------------------------
const DIAGRAMS = {
  balance(sec) {
    const arrows = [0, 60, 120, 180, 240, 300].map((a) => {
      const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
      return `<line x1="${160 + 118 * c}" y1="${110 + 88 * s}" x2="${160 + 84 * c}" y2="${110 + 62 * s}" class="ar in"/>
        <line x1="${160 + 50 * c}" y1="${110 + 37 * s}" x2="${160 + 74 * c}" y2="${110 + 55 * s}" class="ar out"/>`;
    }).join('');
    return `<svg viewBox="0 0 470 220" role="img" aria-label="A star as a circle. Arrows from outside point inward: gravity. Arrows from the hot core point outward: gas pressure. Not to scale.">
      <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>
      <ellipse cx="160" cy="110" rx="100" ry="76" class="star"/><ellipse cx="160" cy="110" rx="32" ry="24" class="core"/>${arrows}
      <text x="290" y="60" class="lab">${esc(sec.diagram.labels.gravity)}</text><line x1="286" y1="56" x2="262" y2="70" class="lead"/>
      <text x="290" y="120" class="lab">${esc(sec.diagram.labels.pressure)}</text><line x1="286" y1="116" x2="222" y2="116" class="lead"/>
      <text x="290" y="170" class="lab">${esc(sec.diagram.labels.core)}</text><line x1="286" y1="166" x2="185" y2="122" class="lead"/>
      <text x="290" y="205" class="note">${esc(sec.diagram.labels.note)}</text></svg>`;
  },
  notation(sec) {
    return `<div class="diag-notation" role="img" aria-label="Nuclear notation for carbon-12: mass number 12 at the top left, atomic number 6 at the bottom left, symbol C.">
      <div class="big">${nuc(12, 6, 'C')}</div>
      <ul><li><b>12</b> ${esc(sec.diagram.labels.mass)}</li><li><b>6</b> ${esc(sec.diagram.labels.atomic)}</li><li><b>C</b> ${esc(sec.diagram.labels.symbol)}</li></ul></div>`;
  },
  triple(sec) {
    const ball = (cx, cy, k) => [[-6, -6, 'p'], [6, -6, 'n'], [-6, 6, 'n'], [6, 6, 'p']].map(([dx, dy, t], i) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="7" class="${t}"/>`).join('');
    const c12 = [];
    const pos = [[-14, -12], [0, -12], [14, -12], [-21, 0], [-7, 0], [7, 0], [21, 0], [-14, 12], [0, 12], [14, 12], [-7, 24], [7, 24]];
    pos.forEach(([dx, dy], i) => c12.push(`<circle cx="${360 + dx}" cy="${96 + dy}" r="7" class="${i % 2 ? 'n' : 'p'}"/>`));
    return `<svg viewBox="0 0 470 190" role="img" aria-label="Three helium-4 nuclei, each with 2 protons and 2 neutrons, become one carbon-12 nucleus with 6 protons and 6 neutrons.">
      ${ball(60, 70)}${ball(120, 70)}${ball(90, 120)}<text x="220" y="104" class="op">→</text>${c12.join('')}
      <text x="20" y="170" class="lab">${esc(sec.diagram.labels.before)}</text><text x="300" y="170" class="lab">${esc(sec.diagram.labels.after)}</text>
      <circle cx="30" cy="16" r="7" class="p"/><text x="42" y="21" class="lab sm">${esc(sec.diagram.labels.proton)}</text>
      <circle cx="120" cy="16" r="7" class="n"/><text x="132" y="21" class="lab sm">${esc(sec.diagram.labels.neutron)}</text>
      <text x="250" y="21" class="note">${esc(sec.diagram.labels.note)}</text></svg>`;
  },
  halves(sec) {
    const bars = [0, 1, 2, 3, 4].map((k) => {
      const f = 1 / 2 ** k, h = 130 * f;
      return `<rect x="${70 + k * 72}" y="${160 - h}" width="44" height="${h}" class="bar"/><text x="${92 + k * 72}" y="${154 - h}" class="lab mid">${k ? `1/${2 ** k}` : '1'}</text><text x="${92 + k * 72}" y="178" class="lab mid">${k}</text>`;
    }).join('');
    return `<svg viewBox="0 0 470 205" role="img" aria-label="Bars for 0 to 4 half-lives: 1, one half, one quarter, one eighth and one sixteenth of the sample left.">
      <line x1="60" y1="160" x2="440" y2="160" class="axis"/>${bars}
      <text x="250" y="198" class="lab mid">${esc(sec.diagram.labels.x)}</text><text x="10" y="18" class="lab">${esc(sec.diagram.labels.y)}</text></svg>`;
  },
  ironline(sec) {
    const l = sec.diagram.labels;
    return `<svg viewBox="0 0 470 150" role="img" aria-label="Light nuclei on the left and very heavy nuclei on the right both move toward the iron group in the middle: fusing releases energy on the left, splitting releases energy on the right. A sketch with no scale.">
      <defs><marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>
      <rect x="185" y="40" width="100" height="44" rx="4" class="iron"/><text x="235" y="67" class="lab mid b">${esc(l.iron)}</text>
      <text x="20" y="67" class="lab">${esc(l.light)}</text><text x="450" y="67" class="lab end">${esc(l.heavy)}</text>
      <line x1="110" y1="62" x2="178" y2="62" class="ar" marker-end="url(#ah2)"/><line x1="326" y1="62" x2="292" y2="62" class="ar" marker-end="url(#ah2)"/>
      <text x="20" y="110" class="lab sm">${esc(l.fuse)}</text><text x="450" y="110" class="lab sm end">${esc(l.split)}</text>
      <text x="235" y="140" class="note mid">${esc(l.note)}</text></svg>`;
  },
  colors(sec) {
    return `<svg viewBox="0 0 470 120" role="img" aria-label="Two glowing balls: the cooler one red-orange, the hotter one blue-white.">
      <defs><radialGradient id="gc"><stop offset="0" stop-color="#ffd0a0"/><stop offset="1" stop-color="#d84a1c"/></radialGradient><radialGradient id="gh"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#6f9dff"/></radialGradient></defs>
      <circle cx="80" cy="56" r="40" fill="url(#gc)" class="ball"/><circle cx="300" cy="56" r="40" fill="url(#gh)" class="ball"/>
      <text x="130" y="60" class="lab">${esc(sec.diagram.labels.cool)}</text><text x="350" y="60" class="lab">${esc(sec.diagram.labels.hot)}</text></svg>`;
  },
  remnants(sec) {
    const l = sec.diagram.labels;
    const flat = (t) => prose(t).replace(/<[^>]+>/g, '');
    // a label in lines of at most 22 characters, so each fits under its own remnant
    const lines = (x, y, t) => {
      const out = [];
      // a number stays with its unit, and words in brackets stay together
      const words = flat(t).replace(/\d[\d,.]*( [a-z]+)+/g, (m) => m.replace(/ /g, '\u00a0')).replace(/\([^)]*\)/g, (m) => m.replace(/ /g, '\u00a0')).split(' ');
      for (const w of words) { if (out.length && (out[out.length - 1] + ' ' + w).length <= 22) out[out.length - 1] += ' ' + w; else out.push(w); }
      return `<text x="${x}" y="${y}" class="lab sm mid">${out.map((ln, i) => `<tspan x="${x}" dy="${i ? 15 : 0}">${ln}</tspan>`).join('')}</text>`;
    };
    return `<svg viewBox="0 0 470 210" role="img" aria-label="Three remnants: a white dwarf, from stars ${esc(flat(l.light))}; a neutron star, from ${esc(flat(l.heavy))}; a black hole, from stars of ${esc(flat(l.heaviest))}. Not to scale.">
      <circle cx="78" cy="70" r="22" class="wd"/><circle cx="235" cy="70" r="10" class="ns"/><circle cx="392" cy="70" r="16" class="bh"/>
      <text x="78" y="115" class="lab mid">${esc(l.wd)}</text><text x="235" y="115" class="lab mid">${esc(l.ns)}</text><text x="392" y="115" class="lab mid">${esc(l.bh)}</text>
      ${lines(78, 138, l.light)}${lines(235, 138, l.heavy)}${lines(392, 138, l.heaviest)}
      <text x="235" y="200" class="note mid">${esc(l.note)}</text></svg>`;
  },
  hr(sec) {
    return hrSVG({ clip: 'prelab-hr-clip', label: sec.diagram.labels.desc });
  },
};

// ---- sections ---------------------------------------------------------------------------------------
const sections = prelab.sections.map((s, i) => {
  const ex = s.explorer;
  const cap = s.diagram && s.diagram.labels.caption ? `<figcaption>${prose(s.diagram.labels.caption)}</figcaption>` : '';
  const diagram = s.diagram ? `<figure class="diagram${s.diagram.id === 'hr' ? ' hr-fig' : ''}">${DIAGRAMS[s.diagram.id](s)}${cap}</figure>` : '';
  const explorer = ex ? `<div class="explorer" data-explorer="${ex.id}" id="ex-${ex.id}">
      <header><b>Explorer · ${esc(ex.title)}</b><span>${esc(ex.what)}</span></header>
      <div class="body"><p class="help">${esc(ex.help)}</p><div class="ex-ui"><p class="needjs">This explorer needs JavaScript.</p></div></div></div>` : '';
  return `<section id="${s.id}" data-modes="${s.modes.join(' ')}" aria-labelledby="${s.id}-title">
    <h2 id="${s.id}-title"><span class="num">${i + 1}</span>${esc(s.title)}</h2>
    ${s.reading.map((p) => `<p>${prose(p)}</p>`).join('\n    ')}
    ${diagram}
    ${explorer}
  </section>`;
}).join('\n');

// ---- questions: a fixed shuffled order for readers without JavaScript; the page reshuffles on load ----
function seeded(seed) { let x = 0; for (const c of seed) x = (x * 31 + c.charCodeAt(0)) >>> 0; return () => ((x = (x * 1664525 + 1013904223) >>> 0) / 4294967296); }
const questions = prelab.questions.map((q) => {
  const rnd = seeded(q.id);
  const order = q.options.map((_, k) => k).sort(() => rnd() - 0.5);
  return { id: q.id, modes: q.modes, text: prose(q.text), why: prose(q.why), options: order.map((k) => ({ html: prose(q.options[k]), right: k === q.correct })) };
});
const quizStatic = questions.map((q, i) => `<li data-modes="${q.modes.join(' ')}" data-q="${q.id}"><p class="q-text" id="q-${q.id}">${q.text}</p>
    <ul class="options-static">${q.options.map((o) => `<li>${o.html}</li>`).join('')}</ul></li>`).join('\n');

// ---- explorer data (all from the data files) ----------------------------------------------------------
const elementList = ELEMENTS.map((e) => [e.Z, e.symbol, e.name]);
const fusePairs = Object.values(REACTIONS).filter((r) => r.kind === 'fusion' && r.lhs.every((t) => 's' in t)).map((r) => ({ id: r.id, lhs: r.lhs, rhs: r.rhs }));
const fuseNuclides = [];
for (const r of fusePairs) for (const t of r.lhs) if (!fuseNuclides.some((x) => x.s === t.s && x.A === t.A)) fuseNuclides.push({ s: t.s, A: t.A, Z: t.Z });
fuseNuclides.sort((a, b) => a.Z - b.Z || a.A - b.A);
const balanceIds = ['cno1', 'cno2', 'cno3', 'cno5', 'he2', 'c2', 'o1', 'si3', 'd1', 'n2'];
used.add('ni56_half_life'); used.add('hydrogen_fusion_per_g_h'); used.add('h2_combustion_per_g'); used.add('visible_range');
const data = {
  modes: Object.fromEntries(MODES.map((m) => [m, { label: config.modes[m].label, for: config.modes[m].for, points: config.modes[m].extra_credit_points }])),
  completion: !!config.features.completion_code,
  elements: elementList,
  particles: { positron: ['e', 0, 1], electron: ['e', 0, -1], neutrino: ['ν', 0, 0], antineutrino: ['ν̄', 0, 0], gamma: ['γ', 0, 0] },
  fuse: { nuclides: fuseNuclides, reactions: fusePairs },
  balance: balanceIds.map((id) => ({ id, label: REACTIONS[id].label, lhs: REACTIONS[id].lhs, rhs: REACTIONS[id].rhs, blank: REACTIONS[id].blank })),
  clock: { half: C.ni56_half_life.value, unit: C.ni56_half_life.unit, text: valueText(C.ni56_half_life) },
  compare: { fusion: C.hydrogen_fusion_per_g_h.value, fusionUnit: C.hydrogen_fusion_per_g_h.unit, burn: C.h2_combustion_per_g.value, burnUnit: C.h2_combustion_per_g.unit },
  lines: SPECTRAL.lines, visible: C.visible_range.value, colors: T.light.spectrum_colors,
  // the HR explorer: each star's stages, placed on the chart drawn by src/hrchart.js
  hr: STARS.map((s) => ({ id: s.id, label: s.label, extra: !!s.optional, stages: pointsOf(s).map((p, i) => ({
    name: T.stages[s.stages[i].id].name, temp: tempWords(p.t), lum: lumWords(p.l), rad: radiusWords(p.r),
    t: p.t, l: p.l, r: p.r, x: Number(px(p.t).toFixed(1)), y: Number(py(p.l).toFixed(1)),
  })) })),
  questions,
};
for (const k of Object.keys(data.particles)) data.particles[k][0] = T.particles[k].symbol;

// ---- "Before you start" ------------------------------------------------------------------------------
const pts = (m) => `${config.modes[m].extra_credit_points} ${config.modes[m].extra_credit_points === 1 ? 'point' : 'points'}`;
const credit = config.features.completion_code ? `<h3>Credit</h3><ul class="plain">
  ${MODES.map((m) => `<li data-modes="${m}">${esc(config.modes[m].label)} mode: finishing all ${NEEDED} stars${EXTRA.length ? ` (${REQUIRED.map((s) => s.label).join(', ')})` : ''} is worth <b>${pts(m)}</b> of extra credit.</li>`).join('')}
  <li>A star is finished when you reach its summary with every equation and question done. When all ${NEEDED} are finished in a mode, the tool gives you a <b>completion code</b>: type your course username, then enter the username and the code in the course assignment.${EXTRA.length ? ` The ${andList(EXTRA)} solar mass ${EXTRA.length > 1 ? 'stars are extras: run them if you like; the code does not need them' : 'star is an extra: run it if you like; the code does not need it'}.` : ''}</li>
  <li>A wrong answer costs nothing. After three tries the tool shows the worked answer and you go on.</li></ul>` : `<h3>Wrong answers</h3><ul class="plain"><li>A wrong answer costs nothing. After three tries the tool shows the worked answer and you go on.</li></ul>`;
const before = `${credit}
  <h3>Controls</h3>
  <div class="tablewrap"><table><tbody>
    <tr><td><kbd>Tab</kbd> <kbd>Shift</kbd>+<kbd>Tab</kbd></td><td>Move between buttons and answer boxes</td></tr>
    <tr><td><kbd>Enter</kbd></td><td>Check an answer, or press the button that has focus</td></tr>
    <tr><td><kbd>Space</kbd></td><td>Play, pause or continue (when no button has focus)</td></tr>
    <tr><td><kbd>N</kbd> <kbd>P</kbd> <kbd>C</kbd></td><td>Next stage, previous stage, cutaway on or off</td></tr>
    <tr><td>Arrow keys</td><td>Move around the periodic table</td></tr>
    <tr><td>Drag, pinch or scroll</td><td>Look around the 3D view</td></tr>
  </tbody></table></div>
  <h3>What you need</h3>
  <ul class="plain"><li>A phone, tablet, Chromebook or computer with a current browser. The start screen checks your device and picks a graphics setting; you can change it there or with <b>Graphics</b> in the top bar.</li>
  <li>About ${config.prelab_minutes} minutes for this page, and about ${config.minutes_per_star} minutes for each star in the tool. The star of 1 solar mass is shorter.</li>
  <li>Sound is off until you turn it on. Nothing in the tool needs it.</li></ul>
  <h3>Your progress and your privacy</h3>
  <ul class="plain"><li>The tool remembers which stars you have finished in each mode, in this browser on this device. It also remembers your settings.</li>
  <li>Nothing about you is recorded or sent. The tool keeps no names, IDs or scores${config.features.completion_code ? '; your course username is used only on the code screen to make the code, and it is not saved' : ''}. Nothing on this page is scored or saved either.</li></ul>`;

// ---- sources: every value the page uses ----------------------------------------------------------------
const srcMap = new Map();
const addSrc = (src, what) => { if (!src) return; if (!srcMap.has(src)) srcMap.set(src, []); srcMap.get(src).push(what); };
for (const k of used) addSrc(C[k].source, k.replace(/_/g, ' '));
addSrc(SPECTRAL._about.source, 'spectral line wavelengths');
addSrc(`${ORIGIN._about.source} (${ORIGIN._about.license})`, 'cosmic origin of the elements');
addSrc(D.MASSES._about.source, 'atomic masses behind the reaction energies');
// the HR diagram: each stage's radius and surface temperature, by source (the print page lists them one by one)
let hrToVerify = 0;
for (const st of STARS.flatMap((x) => x.stages)) for (const v of [st.radius, st.surface_temperature]) {
  if (v.status === 'to-verify' || v.status === 'draft') hrToVerify++;
  else addSrc(v.source.split(/: |; /)[0], 'star sizes and surface temperatures on the HR diagram');
}
if (hrToVerify) addSrc('Typical values added during the build, not yet checked against a source; the print page lists each one', `${hrToVerify} more star sizes and surface temperatures on the HR diagram`);
const sources = [...srcMap.entries()].map(([src, whats]) => `<li>${esc(src)} <span class="for">(${esc([...new Set(whats)].join('; '))})</span></li>`).join('\n');

const modeChooser = MODES.map((m) => `<a class="modelink" href="?mode=${m}" data-mode="${m}"><b>${esc(config.modes[m].label)}</b><span>${esc(config.modes[m].for)}</span></a>`).join('');

const out = template
  .replace(/\{\{TITLE\}\}/g, esc(config.title))
  .replace('{{MINUTES}}', String(config.prelab_minutes))
  .replace('{{MODES}}', modeChooser)
  .replace('{{SECTIONS}}', sections)
  .replace('{{BEFORE}}', before)
  .replace('{{QUIZ}}', quizStatic)
  .replace('{{SOURCES}}', sources)
  .replace('{{DATA}}', JSON.stringify(data).replace(/</g, '\\u003c'));
if (/\{\{[A-Z]+\}\}/.test(out)) throw new Error('a placeholder in prelab/template.html was not filled');
if (/\{[a-z0-9_]+\}/.test(out.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, ''))) throw new Error('a token was not filled');
writeFileSync(`${ROOT}/prelab/index.html`, out);
console.log(`prelab/index.html: ${prelab.sections.length} sections, ${prelab.questions.length} questions, ${srcMap.size} sources, ${(out.length / 1024).toFixed(0)} kB`);
