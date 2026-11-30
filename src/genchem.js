// The General Chemistry I tabs. Energy: hydrogen fusion per mole and per gram against burning hydrogen,
// every step of the arithmetic shown. Light: the star's colour from its surface temperature with Wien's
// law, and an absorption spectrum with a "which element made this line?" matching task.
import katex from 'katex';
import { C, T, REACTIONS, SPECTRAL, BY_SYMBOL, fill, esc, valueHTML, plain, sciHTML, planck, starRGB, review } from './data.js';
import { equationHTML } from './equations.js';
import { MAX_TRIES } from './equations.js';

const tex = (s) => katex.renderToString(s, { throwOnError: false, displayMode: true });
const SVG_NS = 'http://www.w3.org/2000/svg';
const svgEl = (name, attrs = {}, parent) => { const e = document.createElementNS(SVG_NS, name); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
const text = (parent, x, y, s, attrs = {}) => { const t = svgEl('text', { x, y, ...attrs }, parent); t.textContent = s; return t; };
/** Linear 0-1 to an sRGB hex colour for CSS. */
const toHex = (rgb) => '#' + rgb.map((c) => Math.round(255 * Math.min(1, Math.max(0, c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055)))).map((n) => n.toString(16).padStart(2, '0')).join('');

export function createGenchem({ host, light }) {
  let run = null, lastBeat = -1, lastTemp = null;

  // ---- Energy ----
  function buildEnergy() {
    const net = REACTIONS.ppnet;
    const nH = net.lhs[0].n;                       // hydrogen atoms per helium-4, from the net equation
    const Q = C.hydrogen_fusion_energy.value;
    const perMol = (Q * C.MeV_to_J.value * C.avogadro.value) / 1000;
    const gH = nH * C.hydrogen_molar_mass.value;
    const perG = perMol / gH;
    const burnPerG = C.h2_combustion_molar.value / C.h2_molar_mass.value;
    const ratio = perG / burnPerG;
    const E = T.energy;
    host.innerHTML = `<p>${esc(E.intro)}</p>
      <div class="card"><h3 class="card-label">${esc(E.fusion_title)}</h3>
        <p class="small muted">${esc(E.equation_line)}:</p>${equationHTML(net, null)}
        <p>${fill(E.fusion_step1, {}, { html: true })}</p>
        <p>${esc(E.fusion_step2)}</p>
        <div class="formula">${tex(T.formulas.molar)}</div>
        <p class="live">${plain(Q, 4)} MeV × ${sciHTML(C.MeV_to_J.value, 10)} J/MeV × ${sciHTML(C.avogadro.value, 9)} /mol ÷ 1000 J/kJ<br>= ${sciHTML(perMol, 4)} kJ per mole of helium-4</p>
        <p class="small">${esc(E.data_says)} ${valueHTML(C.hydrogen_fusion_per_mol_he)}.</p>
        <p>${fill(E.fusion_step3, { n: nH })}</p>
        <p class="live">${nH} × ${valueHTML(C.hydrogen_molar_mass)} = ${plain(gH, 6)} g of hydrogen per mole of helium-4<br>
          ${sciHTML(perMol, 4)} kJ ÷ ${plain(gH, 6)} g = ${sciHTML(perG, 4)} kJ/g</p>
        <p class="small">${esc(E.data_says)} ${valueHTML(C.hydrogen_fusion_per_g_h)}.</p>
      </div>
      <div class="card"><h3 class="card-label">${esc(E.burn_title)}</h3>
        <p>${fill(E.burn_step1, {}, { html: true })}</p>
        <p>${fill(E.burn_step2, {}, { html: true })}</p>
        <p class="live">${plain(C.h2_combustion_molar.value, 4)} kJ/mol ÷ ${plain(C.h2_molar_mass.value, 6)} g/mol = ${plain(burnPerG, 4)} kJ/g</p>
        <p class="small">${esc(E.data_says)} ${valueHTML(C.h2_combustion_per_g)}.</p>
      </div>
      <div class="card"><h3 class="card-label">${esc(E.ratio_title)}</h3>
        <p>${esc(E.ratio)}</p>
        <p class="live">${sciHTML(perG, 4)} kJ/g ÷ ${plain(burnPerG, 4)} kJ/g = ${sciHTML(ratio, 3)}: fusion releases about ${sciHTML(ratio, 2)} times more energy per gram</p>
        <p class="small">${esc(E.data_says)} ${valueHTML(C.fusion_to_combustion_ratio)}.</p>
        <p class="note">${esc(E.note)}</p>
      </div>`;
  }

  // ---- Light ----
  function buildLight() {
    light.innerHTML = `<p>${esc(T.light.intro)}</p>
      <div class="card" id="lt-wien"></div>
      <div class="card" id="lt-spec"></div>`;
    buildSpectrum(light.querySelector('#lt-spec'));
  }

  function renderWien(stage) {
    const box = light.querySelector('#lt-wien');
    const Ts = stage.surface_temperature, temp = Ts.value;
    const b = C.wien_constant.value;
    const lam = b / temp, nm = lam * 1e9;
    const [v0, v1] = C.visible_range.value;
    const rgb = starRGB(temp).map((c) => Math.pow(c, 2.1));
    box.innerHTML = `<h3 class="card-label">${esc(T.stages[stage.id].name)}: color and temperature</h3>
      <div class="swatch-row"><span class="swatch" style="background:${toHex(rgb)}" aria-hidden="true"></span>
      <p>Surface temperature: ${valueHTML(Ts)}</p></div>
      <p>${esc(T.light.wien)}</p>
      <div class="formula">${tex(T.formulas.wien)}</div>
      <p class="live">λ<sub>max</sub> = ${sciHTML(b, 10)} m K ÷ ${plain(temp, 5)} K = ${sciHTML(lam, 3)} m = ${plain(nm, 3)} nm</p>
      ${nm < v0 || nm > v1 ? `<p class="note">${fill(T.light.outside_visible, {}, { html: true })}</p>` : ''}
      <div class="chart" id="lt-planck"></div>`;
    planckPlot(box.querySelector('#lt-planck'), temp, nm);
  }

  function planckPlot(hostEl, temp, peakNm) {
    const W = 380, H = 190, L = 14, R = 14, Tp = 14, B = 40;
    const from = 100, to = 2500;
    const [v0, v1] = C.visible_range.value;
    const xs = (nm) => L + ((nm - from) / (to - from)) * (W - L - R);
    let max = 0; const pts = [];
    for (let i = 0; i <= 240; i++) { const nm = from + ((to - from) * i) / 240; const y = planck(nm, temp); pts.push([nm, y]); if (y > max) max = y; }
    const ys = (y) => Tp + (1 - y / max) * (H - Tp - B);
    const desc = fill(T.light.planck_description, { temp: `${plain(temp, 5)} K`, from: `${from} nm`, to: `${plain(to)} nm`, peak: `${plain(peakNm, 3)} nm` });
    const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': desc }, hostEl);
    const grad = svgEl('linearGradient', { id: 'vis-grad', x1: 0, x2: 1, y1: 0, y2: 0 }, svgEl('defs', {}, svg));
    for (const [nm, col] of T.light.spectrum_colors) svgEl('stop', { offset: (nm - v0) / (v1 - v0), 'stop-color': col }, grad);
    svgEl('rect', { x: xs(v0), y: Tp, width: xs(v1) - xs(v0), height: H - Tp - B, fill: 'url(#vis-grad)', opacity: 0.35 }, svg);
    svgEl('line', { x1: L, x2: W - R, y1: H - B, y2: H - B, stroke: '#8B949C' }, svg);
    for (const nm of [500, 1000, 1500, 2000, 2500]) { svgEl('line', { x1: xs(nm), x2: xs(nm), y1: H - B, y2: H - B + 4, stroke: '#8B949C' }, svg); text(svg, xs(nm), H - B + 17, `${plain(nm)}`, { 'text-anchor': 'middle', 'font-size': 11.5, fill: '#8B949C' }); }
    text(svg, (L + W - R) / 2, H - 5, 'Wavelength (nm)', { 'text-anchor': 'middle', 'font-size': 12, fill: '#A7AFB6' });
    svgEl('path', { d: pts.map(([nm, y], i) => `${i ? 'L' : 'M'}${xs(nm).toFixed(1)} ${ys(y).toFixed(1)}`).join(''), fill: 'none', stroke: '#E3A535', 'stroke-width': 2 }, svg);
    if (peakNm >= from && peakNm <= to) {
      svgEl('line', { x1: xs(peakNm), x2: xs(peakNm), y1: Tp, y2: H - B, stroke: '#ECE8DF', 'stroke-dasharray': '3 3' }, svg);
      text(svg, Math.min(W - R - 90, xs(peakNm) + 4), Tp + 12, `peak ${plain(peakNm, 3)} nm`, { 'font-size': 11.5, fill: '#ECE8DF' });
    } else text(svg, L + 4, Tp + 12, `peak ${plain(peakNm, 3)} nm, left of this plot`, { 'font-size': 11.5, fill: '#ECE8DF' });
    const cap = document.createElement('p'); cap.className = 'muted small'; cap.textContent = `${T.light.planck_title}. ${desc}`;
    hostEl.appendChild(cap);
  }

  function buildSpectrum(box) {
    const lines = [...SPECTRAL.lines].sort((a, b) => a.nm - b.nm);
    const elems = [...new Set(lines.map((l) => l.element))];
    const [v0, v1] = C.visible_range.value;
    const W = 380, H = 92, L = 10, R = 10;
    const xs = (nm) => L + ((nm - v0) / (v1 - v0)) * (W - L - R);
    box.innerHTML = `<h3 class="card-label">${esc(T.light.match_title)}</h3><p>${esc(T.light.spectrum)}</p><div class="chart" id="lt-spec-svg"></div>
      <p class="small muted">${esc(T.light.spectrum_note)} Source of the wavelengths: ${esc(SPECTRAL._about.source)}${review() ? ` <span class="rv">${esc(SPECTRAL._about.status)}</span>` : ''}</p>
      <ol class="linelist" id="lt-lines"></ol>
      <h4 class="card-label">${esc(T.light.table_title)}</h4>
      <table class="ltable"><thead><tr><th>Element</th><th>Lines (nm)</th></tr></thead><tbody>${elems.slice().sort().map((e) => `<tr><td>${esc(BY_SYMBOL[e].name)} (${e})</td><td>${SPECTRAL.lines.filter((l) => l.element === e).map((l) => `${l.nm.toFixed(1)} nm`).join(', ')}</td></tr>`).join('')}</tbody></table>`;
    const desc = `An absorption spectrum from ${v0} nm to ${v1} nm with ${lines.length} dark lines, numbered from short to long wavelength: ${lines.map((l, i) => `line ${i + 1} at ${l.nm.toFixed(1)} nm`).join(', ')}.`;
    const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': desc }, box.querySelector('#lt-spec-svg'));
    const grad = svgEl('linearGradient', { id: 'spec-grad', x1: 0, x2: 1, y1: 0, y2: 0 }, svgEl('defs', {}, svg));
    for (const [nm, col] of T.light.spectrum_colors) svgEl('stop', { offset: (nm - v0) / (v1 - v0), 'stop-color': col }, grad);
    svgEl('rect', { x: L, y: 20, width: W - L - R, height: 38, fill: 'url(#spec-grad)' }, svg);
    lines.forEach((l, i) => {
      const x = xs(l.nm);
      svgEl('line', { x1: x, x2: x, y1: 20, y2: 58, stroke: '#000', 'stroke-width': 1.6 }, svg);
      text(svg, x, i % 2 ? 7 : 16, String(i + 1), { 'text-anchor': 'middle', 'font-size': 10.5, fill: '#ECE8DF' });
    });
    for (const nm of [400, 500, 600, 700]) text(svg, xs(nm), 74, `${nm}`, { 'text-anchor': 'middle', 'font-size': 11, fill: '#8B949C' });
    text(svg, W / 2, 89, 'Wavelength (nm)', { 'text-anchor': 'middle', 'font-size': 11.5, fill: '#A7AFB6' });
    const list = box.querySelector('#lt-lines');
    lines.forEach((l, i) => {
      const li = document.createElement('li');
      const id = `line-${i}`;
      li.innerHTML = `<label for="${id}">${fill(T.light.line_prompt, { n: i + 1, nm: `${l.nm.toFixed(1)} nm` })}</label>
        <select id="${id}"><option value="">Choose</option>${elems.map((e) => `<option value="${e}">${esc(BY_SYMBOL[e].name)}</option>`).join('')}</select>
        <span class="feedback" aria-live="polite"></span>`;
      const sel = li.querySelector('select'), fb = li.querySelector('.feedback');
      let tries = 0;
      sel.addEventListener('change', () => {
        if (!sel.value) return;
        if (sel.value === l.element) { fb.innerHTML = `<b class="ok">${esc(fill(T.light.right, { element: BY_SYMBOL[l.element].name, nm: `${l.nm.toFixed(1)} nm` }))}</b>`; sel.disabled = true; return; }
        tries++;
        if (tries >= MAX_TRIES) { sel.value = l.element; sel.disabled = true; fb.innerHTML = `<b class="no">${esc(T.tries.revealed)}</b> ${esc(fill(T.light.right, { element: BY_SYMBOL[l.element].name, nm: `${l.nm.toFixed(1)} nm` }))}`; return; }
        fb.textContent = `${fill(T.light.wrong, { element: BY_SYMBOL[sel.value].name })} ${fill(T.tries.tries_left, { n: tries })}`;
      });
      list.appendChild(li);
    });
  }

  return {
    setRun(r) { run = r; lastBeat = -1; lastTemp = null; buildEnergy(); buildLight(); },
    update(director) {
      if (director.beat === lastBeat) return;
      lastBeat = director.beat;
      const b = director.current;
      const stage = b.kind === 'stage' ? b.stage : run.lastStage.stage;
      if (stage.id !== lastTemp) { lastTemp = stage.id; renderWien(stage); }
    },
  };
}
