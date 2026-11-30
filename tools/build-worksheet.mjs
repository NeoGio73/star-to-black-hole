// Writes the printable worksheets, worksheet/<mode>.html, from the same data and questions as the tool.
// With --key it writes the answer key instead, to answer-key/<mode>.html, which is not committed: the
// repository and the site are public. Run by `npm run build` (worksheets) and `npm run key` (answer key).
import { writeFileSync, mkdirSync } from 'fs';
import { loadData, ROOT } from './lib.mjs';

const KEY = process.argv.includes('--key');
const D = await loadData();
const { config, STARS, REACTIONS, MASSES, C, T, PARTICLES, buildRun, blankQuestion, halflifeQuestion, originQuestion, valueText, esc, fill, plain, cap, sideWords, elementName } = D;
const W = JSON.parse((await import('fs')).readFileSync(`${ROOT}/data/worksheet.json`, 'utf8'));

const ans = (text, width = 9) => (KEY ? `<span class="ans">${esc(text)}</span>` : `<span class="line" style="min-width:${width}em"></span>`);
const nuc = (A, Z, s) => `<span class="nuc"><span class="az"><span>${A}</span><span>${typeof Z === 'number' ? String(Z).replace('-', '−') : Z}</span></span><span class="s">${s}</span></span>`;
const BOX = '<span class="box" role="img" aria-label="blank">?</span>';
function termHTML(t, hide) {
  const coef = t.n > 1 ? `${t.n} ` : '';
  const isP = 'p' in t;
  const A = isP ? PARTICLES[t.p].A : t.A, Z = isP ? PARTICLES[t.p].Z : t.Z, s = isP ? T.particles[t.p].symbol : t.s;
  if (!hide) return coef + nuc(A, Z, s);
  return coef + nuc(hide === 'A' ? BOX : A, hide === 'Z' ? BOX : Z, hide === 'symbol' ? BOX : s);
}
function equationHTML(r) {
  const b = r.blank;
  const side = (name) => r[name].map((t, i) => termHTML(t, b && b.side === name && b.index === i ? b.hide : null)).join(' + ');
  return `${side('lhs')} → ${side('rhs')}`;
}

function page(mode) {
  const M = config.modes[mode];
  const parts = [];
  const H = (title, text) => `<h2>${parts.length + 1}. ${esc(title)}</h2>${text ? `<p class="lead">${esc(text)}</p>` : ''}`;

  // 1. stages
  parts.push(H(W.stages.title, W.stages.text) + STARS.map((s) => {
    const rows = s.stages.map((st) => `<tr><td>${esc(T.stages[st.id].name)}</td><td>${esc(cap(elementName(st.fuel)))} → ${esc(st.products.map(elementName).join(', '))}</td><td>${ans(valueText(st.core_temperature), 7)}</td><td>${ans(valueText(st.duration), 7)}</td></tr>`).join('');
    const end = `<tr class="end"><td>${esc(W.stages.left_behind)}</td><td colspan="3">${ans(`${s.ending.remnant} (${valueText(s.ending.remnant_mass)})`, 16)}</td></tr>`;
    return `<table class="stages"><caption>${esc(cap(s.label))}: ${esc(s.like)}</caption><thead><tr><th>${esc(W.stages.col_stage)}</th><th>${esc(W.stages.col_burns)}</th><th>${esc(W.stages.col_temp)}</th><th>${esc(W.stages.col_time)}</th></tr></thead><tbody>${rows}${end}</tbody></table>`;
  }).join(''));

  // 2. equations: every blank in the runs of the chosen stars, in run order, each once, under its star
  const seen = new Set();
  let k = 0;
  const item = ({ id, where }) => {
    const r = REACTIONS[id], q = blankQuestion(id, mode);
    if (mode === 'elements') {
      return `<li><div class="where">${esc(where)} · ${esc(r.label)}</div><p>${esc(cap(sideWords(r.lhs, 'lhs')))} make ${esc(sideWords(r.rhs, 'rhs'))}.</p><p>${esc(q.prompt)} ${ans(String(q.answer), 4)} ${esc(q.unit)}</p></li>`;
    }
    return `<li><div class="where">${esc(where)} · ${esc(r.label)}</div><div class="eq">${equationHTML(r)}</div><p class="fill">${esc(W.equations.missing[q.ask])}: ${ans(String(q.answer), 5)}</p></li>`;
  };
  const groups = W.equations.stars.map((sid) => {
    const list = [];
    for (const b of buildRun(sid, mode).beats) for (const it of b.items) {
      if (it.kind !== 'reaction' || !it.needs || seen.has(it.id)) continue;
      seen.add(it.id); list.push({ id: it.id, where: b.name });
    }
    const start = k + 1; k += list.length;
    const s = STARS.find((x) => x.id === sid);
    return `<h3>${esc(cap(s.label))}</h3><ol class="eqs" start="${start}">${list.map(item).join('')}</ol>`;
  }).join('');
  parts.push(H(W.equations.title, W.equations['text_' + mode]) + groups + `<p class="small">${esc(W.equations.note)}</p>`);

  // 3. origin (Elements) or half-life (the nuclear modes)
  if (mode === 'elements') {
    parts.push(H(W.origin.title, W.origin.text) + `<ol class="qs">${T.origin_prompts.questions.map((x) => {
      const q = originQuestion(x.id);
      return `<li><p>${esc(q.prompt)}</p><p>${esc(W.origin.main_source)}: ${ans(KEY ? `${q.sources[0]}${q.accepted.length > 1 ? ` (also accepted: ${q.accepted.slice(1).join('; ')})` : ''}` : '', 18)}</p></li>`;
    }).join('')}</ol>`);
  } else {
    parts.push(H(W.halflife.title, W.halflife.text) + `<ol class="qs">${T.halflife.questions.map((x) => {
      const q = halflifeQuestion(x.id);
      return `<li><p>${esc(q.prompt)}</p><ul class="opts">${q.options.map((o) => `<li class="${KEY && o.right ? 'right' : ''}">${KEY && o.right ? '◉' : '○'} ${esc(o.text)}</li>`).join('')}</ul>${KEY ? `<p class="why">${esc(q.why)}</p>` : ''}</li>`;
    }).join('')}</ol>`);
  }

  if (mode === 'genchem') {
    // 4. energy from mass
    const rs = W.energy.reactions.map((id) => REACTIONS[id]);
    const names = new Set();
    for (const r of rs) for (const t of [...r.lhs, ...r.rhs]) if ('s' in t) names.add(`${t.s}-${t.A}`);
    const massRows = [...names].map((n) => `<tr><td>${esc(n.replace('-', '‑'))}</td><td class="num">${MASSES[n].mass_u} u</td></tr>`).join('');
    const constRows = Object.entries(W.energy.constants).map(([c, label]) => `<tr><td>${esc(label)}</td><td class="num">${esc(valueText(C[c], { sig: 10 }))}</td></tr>`).join('');
    const rows = rs.map((r) => `<tr><td><div class="eq">${equationHTML({ ...r, blank: null })}</div></td><td>${ans(valueText({ value: r.q_MeV, unit: 'MeV' }, { sig: 4 }), 6)}</td><td>${ans(valueText({ value: r.q_kJ_per_mol, unit: 'kJ/mol' }, { sig: 4 }), 8)}</td></tr>`).join('');
    parts.push(H(W.energy.title, W.energy.text) + `<div class="cols"><table class="ref"><caption>${esc(W.energy.masses_head)}</caption><tbody>${massRows}${constRows}</tbody></table></div>
      <table class="energy"><thead><tr><th></th><th>${esc(W.energy.col_q)}</th><th>${esc(W.energy.col_kj)}</th></tr></thead><tbody>${rows}</tbody></table>`);
    // 5. Wien's law
    const b = C.wien_constant.value;
    const rows2 = STARS.map((s) => { const Ts = s.stages[0].surface_temperature; return `<tr><td>${esc(cap(s.label))}</td><td>${esc(valueText(Ts))}</td><td>${ans(`${plain((b / Ts.value) * 1e9, 3)} nm`, 7)}</td></tr>`; }).join('');
    parts.push(H(W.light.title, W.light.text) + `<p class="small">${esc(valueText(C.wien_constant, { sig: 10 }))}</p><table class="light"><thead><tr><th>${esc(W.light.col_star)}</th><th>${esc(W.light.col_temp)}</th><th>${esc(W.light.col_peak)}</th></tr></thead><tbody>${rows2}</tbody></table>`);
  }

  const title = `${config.title}: ${KEY ? W.key_title : W.title}, ${M.label}`;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>
  @page { size: letter; margin: 0.6in; }
  body { font: 11pt/1.4 Georgia, 'Times New Roman', serif; color: #000; background: #fff; max-width: 7.4in; margin: 0 auto; padding: 16px; }
  h1 { font: 600 17pt Arial, Helvetica, sans-serif; margin: 0 0 4px; }
  h2 { font: 600 13pt Arial, Helvetica, sans-serif; margin: 20px 0 4px; border-bottom: 1px solid #000; break-after: avoid; }
  h3 { font: 600 11pt Arial, Helvetica, sans-serif; margin: 12px 0 4px; break-after: avoid; }
  .meta { display: flex; gap: 2em; margin: 8px 0 10px; }
  .meta span.line { min-width: 14em; }
  .lead { margin: 2px 0 8px; }
  .small { font-size: 9.5pt; }
  .key { border: 2px solid #000; padding: 6px 10px; font: 600 11pt Arial, sans-serif; }
  .line { display: inline-block; border-bottom: 1px solid #000; height: 1.1em; vertical-align: bottom; }
  .ans { font: 700 10.5pt Arial, Helvetica, sans-serif; text-decoration: underline; }
  table { border-collapse: collapse; width: 100%; margin: 6px 0 12px; break-inside: avoid; }
  caption { text-align: left; font: 600 10.5pt Arial, sans-serif; padding: 2px 0; }
  th, td { border: 1px solid #000; padding: 4px 6px; text-align: left; vertical-align: middle; }
  th { font: 600 9.5pt Arial, sans-serif; background: #eee; }
  td.num { font-variant-numeric: tabular-nums; }
  tr.end td { border-top: 2px solid #000; }
  ol.eqs > li, ol.qs > li { margin: 0 0 10px; break-inside: avoid; }
  .where { font: 9pt Arial, sans-serif; color: #333; }
  .eq { font-size: 13pt; margin: 4px 0; white-space: nowrap; }
  .nuc { display: inline-flex; align-items: center; margin: 0 1px; }
  .az { display: inline-flex; flex-direction: column; font-size: 0.62em; line-height: 1.05; text-align: right; margin-right: 1px; }
  .box { display: inline-block; min-width: 1.4em; border: 1px solid #000; text-align: center; font: 600 0.8em Arial, sans-serif; }
  .fill, .eqs p { margin: 2px 0; }
  ul.opts { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 4px 22px; }
  ul.opts li.right { font-weight: 700; }
  .why { font-size: 9.5pt; }
  table.ref { width: auto; }
  @media print { a { color: #000; } }
</style></head>
<body>
<h1>${esc(title)}</h1>
${KEY ? `<p class="key">${esc(W.key_warning)}</p>` : `<div class="meta"><span>${esc(W.name_line)}: <span class="line"></span></span><span>${esc(W.date_line)}: <span class="line" style="min-width:8em"></span></span></div>`}
<p>${esc(fill(W.intro, { mode: M.label }))} ${esc(W.link_text)}: <a href="../?mode=${mode}">../?mode=${mode}</a></p>
${parts.join('\n')}
</body></html>
`;
}

const dir = KEY ? `${ROOT}/answer-key` : `${ROOT}/worksheet`;
mkdirSync(dir, { recursive: true });
for (const mode of Object.keys(config.modes)) writeFileSync(`${dir}/${mode}.html`, page(mode));
console.log(`${KEY ? 'answer-key' : 'worksheet'}/: ${Object.keys(config.modes).map((m) => `${m}.html`).join(', ')}`);
