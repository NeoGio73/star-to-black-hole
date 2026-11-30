// Writes print.html: one long page for the physics reviewer, generated from the same data as the tool.
// For each star: every stage, value, unit, source and status, and every equation with its energy. Then the
// constants, the atomic masses, the origin table, the science text the tool shows and the pre-lab.
// Black and white, wide margins, a notes column to write in. Run by `npm run build`.
import { writeFileSync } from 'fs';
import { loadData, ROOT } from './lib.mjs';

const D = await loadData();
const { prelab, config, C, STARS, REACTIONS, REACTION_LIST, MASSES, SPECTRAL, ORIGIN, ELEMENTS, T, valueText, esc, plain, termName } = D;
const UNVER = new Set(['to-verify', 'draft']);
const status = (s) => `<span class="st${UNVER.has(s) ? ' flag' : ''}">${UNVER.has(s) ? '⚑ ' : ''}${esc(s || '')}</span>`;
const raw = (v) => (Array.isArray(v) ? v.map((x) => String(x)).join(' to ') : v === null ? '—' : String(v));
const nuc = (A, Z, s) => `<span class="nuc"><span class="az"><span>${A}</span><span>${String(Z).replace('-', '−')}</span></span><span class="s">${s}</span></span>`;
const PART = { positron: ['e', 0, '+1'], electron: ['e', 0, '−1'], neutrino: ['ν', 0, 0], antineutrino: ['ν̄', 0, 0], gamma: ['γ', 0, 0] };
const term = (t, blank) => {
  const coef = t.n > 1 ? `${t.n} ` : '';
  const body = 'p' in t ? nuc(PART[t.p][1], PART[t.p][2], PART[t.p][0]) : nuc(t.A, t.Z, t.s === 'n' ? 'n' : t.s);
  return `${coef}${blank ? `<span class="blank" title="blank in the nuclear modes">${body}</span>` : body}`;
};
const eqHTML = (r) => {
  const b = r.blank;
  const side = (name) => r[name].map((t, i) => term(t, b && b.side === name && b.index === i)).join(' + ');
  return `${side('lhs')} → ${side('rhs')}`;
};
const fillT = (s) => esc(String(s)).replace(/\{([a-z0-9_]+)\}/g, (m, k) => (k in C ? `<b>${esc(valueText(C[k]))}</b>` : `<i>{${esc(k)}}</i>`));
const note = '<td class="notes"></td>';
const H = (s) => `<h2>${s}</h2>`;
const MODE_NAMES = Object.fromEntries(Object.entries(config.modes).map(([k, m]) => [k, m.label]));

// ---- stars --------------------------------------------------------------------------------------
const valRow = (what, v) => `<tr><td>${esc(what)}</td><td class="num">${esc(raw(v.value))}</td><td>${esc(v.unit || '')}</td><td class="src">${esc(v.source || '')}${v.note ? `<br><i>${esc(v.note)}</i>` : ''}</td><td>${status(v.status)}</td>${note}</tr>`;
const starHTML = STARS.map((s) => {
  const rows = [];
  s.stages.forEach((st, i) => {
    rows.push(`<tr class="grp"><th colspan="6">Stage ${i + 1}: ${esc(T.stages[st.id].name)} · fuel ${esc(st.fuel)} · products ${esc(st.products.join(', '))}${st.note ? ` · note: ${esc(st.note)}` : ''}</th></tr>`);
    rows.push(valRow('Core temperature', st.core_temperature));
    rows.push(valRow('Duration', st.duration));
    rows.push(valRow('Radius (added during the build)', st.radius));
    rows.push(valRow('Surface temperature (added during the build)', st.surface_temperature));
    rows.push(`<tr><td>Equations</td><td colspan="4">${st.reactions.map(esc).join(', ')}</td>${note}</tr>`);
  });
  const e = s.ending;
  rows.push(`<tr class="grp"><th colspan="6">Ending</th></tr>`);
  rows.push(`<tr><td>Event and remnant</td><td colspan="2">${esc(e.event)}; ${esc(e.remnant)}</td><td class="src">${esc(e.source)}</td><td>${status(e.status)}</td>${note}</tr>`);
  rows.push(valRow('Remnant mass', e.remnant_mass));
  if (e.remnant_radius) rows.push(valRow('Remnant radius (this star only)', e.remnant_radius));
  const endIds = e.remnant === 'white dwarf' ? [] : ['ec1', 'd1', 'd2'];
  rows.push(`<tr><td>Equations at the end</td><td colspan="4">${[...endIds, 'n1', 'n2'].join(', ')} (n1 and n2 are on the “Beyond iron” card in every run)</td>${note}</tr>`);
  return `<section class="star"><h2>${esc(s.label)}: ${esc(s.like)}${s.optional ? ' (optional: the completion code does not need it)' : ''}</h2>
    <p>Id <code>${s.id}</code> · starting mass ${plain(s.mass_solar)} solar masses · origin category “${esc(ORIGIN.categories[s.origin_category])}”</p>
    <table class="vals"><thead><tr><th>Quantity</th><th>Value</th><th>Unit</th><th>Source</th><th>Status</th><th class="notes">Reviewer notes</th></tr></thead><tbody>${rows.join('')}</tbody></table></section>`;
}).join('');

// ---- equations ------------------------------------------------------------------------------------
const stageOrder = [...new Set(REACTION_LIST.map((r) => r.stage))];
const eqRows = stageOrder.map((sg) => `<tr class="grp"><th colspan="6">${esc(sg)}</th></tr>` + REACTION_LIST.filter((r) => r.stage === sg).map((r) => `<tr>
  <td><code>${r.id}</code></td>
  <td><div class="eq">${eqHTML(r)}</div><div class="lbl">${esc(r.label)}${r.blank ? ` · blank: ${esc(r.blank.hide === 'symbol' ? 'symbol' : r.blank.hide === 'A' ? 'mass number' : 'atomic number')} of ${esc(termName(r[r.blank.side][r.blank.index]))}` : ' · net equation, no blank'}</div>${r.note ? `<div class="lbl">Note: ${esc(r.note)}</div>` : ''}</td>
  <td class="num">${plain(r.q_MeV, 6)} MeV${r.q_MeV < 0 ? '<br><i>absorbs energy</i>' : ''}</td>
  <td class="num">${raw(r.q_kJ_per_mol)} kJ/mol</td>
  <td>${status(r.q_status)}</td>${note}</tr>`).join('')).join('');

// ---- constants, masses, spectral lines ----------------------------------------------------------------
const constRows = Object.entries(C).map(([k, v]) => `<tr><td><code>${k}</code></td><td class="num">${esc(raw(v.value))}</td><td>${esc(v.unit || '')}</td><td class="src">${esc(v.source)}${v.note ? `<br><i>${esc(v.note)}</i>` : ''}</td><td>${status(v.status)}</td>${note}</tr>`).join('');
const massRows = Object.entries(MASSES).filter(([k]) => k !== '_about').map(([k, m]) => `<tr><td>${esc(k)}</td><td class="num">${m.mass_u} u</td><td>A = ${m.A}, Z = ${m.Z}</td>${note}</tr>`).join('');
const lineRows = SPECTRAL.lines.map((l) => `<tr><td>${esc(l.element)}</td><td>${esc(l.name)}</td><td class="num">${l.nm.toFixed(1)} nm</td>${note}</tr>`).join('');

// ---- origin ------------------------------------------------------------------------------------------
const originRows = ORIGIN.elements.map((e) => `<tr><td class="num">${e.Z}</td><td>${e.symbol}</td><td>${esc(ELEMENTS[e.Z - 1].name)}</td><td>${e.sources.map((c) => `${esc(ORIGIN.categories[c])}${e.shares && e.sources.length > 1 ? ` (${Math.round(e.shares[c] * 1000) / 10}%)` : ''}`).join('; ')}${e.note ? `<br><i>${esc(e.note)}</i>` : ''}</td>${note}</tr>`).join('');

// ---- science text shown by the tool (data/text.json) ----------------------------------------------------
function textList(obj, path = '') {
  const out = [];
  const walk = (n, p) => {
    if (typeof n === 'string') { if (!p.startsWith('_') && !/formulas|colors|spectrum_colors/.test(p)) out.push(`<tr><td><code>${esc(p)}</code></td><td>${fillT(n)}</td>${note}</tr>`); }
    else if (Array.isArray(n)) n.forEach((x, i) => walk(x, `${p}[${i}]`));
    else if (n && typeof n === 'object') for (const k in n) if (k !== '_about' && k !== '_note') walk(n[k], p ? `${p}.${k}` : k);
  };
  walk(obj, path);
  return out.join('');
}

// ---- pre-lab ------------------------------------------------------------------------------------------
const notation = (s) => s.replace(/\[\[([^,\]]+),([^,\]]+),([^\]]+)\]\]/g, (_, a, z, sym) => nuc(a.trim(), z.trim().replace('-', '−'), sym.trim()));
const prelabSecs = prelab.sections.map((s, i) => `<div class="pl"><h3>${i + 1}. ${esc(s.title)} <span class="modes">(${s.modes.map((m) => esc(MODE_NAMES[m])).join(', ')})</span></h3>
  <p class="pts"><b>Points to teach:</b> ${s.points.map(fillT).join(' ')}</p>
  ${s.reading.map((p) => `<p>${notation(fillT(p))}</p>`).join('')}
  ${s.explorer ? `<p class="pts"><b>Explorer, ${esc(s.explorer.title)}:</b> ${esc(s.explorer.what)}</p>` : ''}
  <div class="write"></div></div>`).join('');
const prelabQs = prelab.questions.map((q, i) => `<li><p><b>${fillT(q.text)}</b> <span class="modes">(${q.modes.map((m) => esc(MODE_NAMES[m])).join(', ')})</span></p>
  <ol type="a">${q.options.map((o, k) => `<li>${fillT(o)}${k === q.correct ? ' <b>(correct)</b>' : ''}</li>`).join('')}</ol>
  <p class="why">Why: ${fillT(q.why)}</p><div class="write short"></div></li>`).join('');

// ---- list of everything unverified ----------------------------------------------------------------------
const todo = [];
const collect = (n, p) => {
  if (Array.isArray(n)) n.forEach((x, i) => collect(x, `${p}[${i}]`));
  else if (n && typeof n === 'object') { if (UNVER.has(n.status)) todo.push([n.status, p, n.source]); for (const k in n) collect(n[k], `${p}/${k}`); }
};
collect(C, 'constants'); collect(STARS, 'stars'); collect(SPECTRAL, 'spectral_lines'); collect({ origin: ORIGIN._about }, '');
const todoRows = todo.map(([s, p, src]) => `<tr><td>${status(s)}</td><td><code>${esc(p)}</code></td><td class="src">${esc(src || '')}</td>${note}</tr>`).join('');

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(config.title)}: every value, for review</title>
<!-- Built by tools/build-print.mjs from data/*.json. Edit the data, not this file. -->
<style>
  @page { size: auto; margin: 22mm 20mm; }
  body { margin: 0 auto; max-width: 1000px; padding: 24px 32px 60px; font: 11pt/1.45 Georgia, "Times New Roman", serif; color: #000; background: #fff; }
  h1 { font-size: 22pt; margin: 0 0 6px; }
  h2 { font-size: 15pt; margin: 28px 0 8px; border-bottom: 1.5pt solid #000; padding-bottom: 3px; }
  h3 { font-size: 12pt; margin: 18px 0 6px; }
  p { margin: 6px 0; }
  code { font: 9.5pt ui-monospace, Consolas, Menlo, monospace; }
  table { width: 100%; border-collapse: collapse; margin: 8px 0 14px; font-size: 9.5pt; }
  th, td { border: 0.6pt solid #000; padding: 4px 6px; vertical-align: top; text-align: left; }
  thead th { background: #fff; font-size: 8.5pt; text-transform: uppercase; letter-spacing: .04em; }
  tr.grp th { background: #fff; border-top: 1.5pt solid #000; font-size: 10pt; }
  td.num { white-space: nowrap; }
  td.src { font-size: 8.8pt; }
  th.notes, td.notes { width: 24%; }
  .st { white-space: nowrap; }
  .st.flag { font-weight: bold; }
  .nuc { display: inline-flex; align-items: center; white-space: nowrap; vertical-align: -0.3em; }
  .nuc .az { display: inline-flex; flex-direction: column; align-items: flex-end; margin-right: 1px; font-size: .66em; line-height: 1.02; }
  .eq { font-size: 13pt; margin: 2px 0; }
  .blank { border: 1pt dashed #000; padding: 0 2px; }
  .lbl { font-size: 9pt; }
  .legend { border: 0.8pt solid #000; padding: 8px 12px; }
  .pl { break-inside: avoid; }
  .pl .pts { font-size: 9.5pt; }
  .modes { font-weight: normal; font-size: 9pt; }
  .write { height: 34mm; border: 0.6pt dashed #000; margin: 6px 0 14px; }
  .write.short { height: 16mm; }
  .why { font-size: 9.5pt; }
  section.star { break-before: page; }
  section.star:first-of-type { break-before: auto; }
  .pagebreak { break-before: page; }
  @media screen { body { background: #fff; } }
</style></head>
<body>
<h1>${esc(config.title)}: every value, for review</h1>
<p>One page for paper review, built from the data files the tool reads. Every number the tool shows comes from these tables. Write corrections in the notes column; the owner copies them into <code>data/*.json</code>.</p>
<div class="legend"><p><b>Status:</b> <b>sourced</b> = taken from the source named; <b>calculated</b> = worked out from other values; <b>⚑ to-verify</b> = a typical figure waiting for a check against its source; <b>⚑ draft</b> = a placeholder or first version. ${todo.length} values are marked ⚑ (listed at the end).</p>
<p><b>Energies</b> are calculated from atomic masses (electrons included), so they include the energy released when positrons meet electrons; neutrino losses are not subtracted. A negative energy means the step absorbs energy. A dashed box marks the term that is blank for the student in the nuclear-equation modes.</p></div>

${H('1. The stars')}
${starHTML}

<h2 class="pagebreak">2. Every equation, with its energy</h2>
<table><thead><tr><th>Id</th><th>Equation</th><th>Energy</th><th>Per mole</th><th>Status</th><th class="notes">Reviewer notes</th></tr></thead><tbody>${eqRows}</tbody></table>

<h2 class="pagebreak">3. Constants</h2>
<table><thead><tr><th>Key</th><th>Value</th><th>Unit</th><th>Source</th><th>Status</th><th class="notes">Reviewer notes</th></tr></thead><tbody>${constRows}</tbody></table>
<h3>Spectral lines</h3>
<p>Source: ${esc(SPECTRAL._about.source)} · status ${status(SPECTRAL._about.status)}</p>
<table><thead><tr><th>Element</th><th>Line</th><th>Wavelength</th><th class="notes">Reviewer notes</th></tr></thead><tbody>${lineRows}</tbody></table>

<h2 class="pagebreak">4. Atomic masses</h2>
<p>${esc(MASSES._about.what)} Source: ${esc(MASSES._about.source)} · status ${status(MASSES._about.status)} · conversion ${MASSES._about.u_to_MeV} MeV/u.</p>
<table><thead><tr><th>Nuclide</th><th>Atomic mass</th><th>A and Z</th><th class="notes">Reviewer notes</th></tr></thead><tbody>${massRows}</tbody></table>

<h2 class="pagebreak">5. Cosmic origin of each element</h2>
<p>${esc(ORIGIN._about.what)} Source: ${esc(ORIGIN._about.source)} · status ${status(ORIGIN._about.status)} · license ${esc(ORIGIN._about.license)}. Main source first.</p>
<table><thead><tr><th>Z</th><th>Symbol</th><th>Name</th><th>Sources</th><th class="notes">Reviewer notes</th></tr></thead><tbody>${originRows}</tbody></table>

<h2 class="pagebreak">6. Science text the tool shows</h2>
<p>From <code>data/text.json</code>, status ${status(T._about.status)}: ${esc(T._about.source)} Values in bold are filled in from the constants.</p>
<table><thead><tr><th>Key</th><th>Text</th><th class="notes">Reviewer notes</th></tr></thead><tbody>${textList(T)}</tbody></table>

<h2 class="pagebreak">7. The pre-lab: readings</h2>
<p>From <code>data/prelab.json</code>, status ${status(prelab._about.status)}. The readings were written during the build and have not been read by the owner yet.</p>
${prelabSecs}
<h2 class="pagebreak">8. The pre-lab: self-check questions</h2>
<ol>${prelabQs}</ol>

<h2 class="pagebreak">9. Every value marked ⚑</h2>
<table><thead><tr><th>Status</th><th>Where</th><th>Source</th><th class="notes">Reviewer notes</th></tr></thead><tbody>${todoRows}</tbody></table>
</body></html>
`;
writeFileSync(`${ROOT}/print.html`, html);
console.log(`print.html: ${STARS.length} stars, ${REACTION_LIST.length} equations, ${Object.keys(C).length} constants, ${todo.length} flagged values, ${(html.length / 1024).toFixed(0)} kB`);
