// Small SVG plots with text descriptions: the supernova light curve, the clock rate near a black hole
// (from the earlier lab) and the reaction energies by stage.
import { C, T, REACTIONS, fill, plain, minus, esc, supText } from './data.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const svgEl = (name, attrs = {}, parent) => {
  const e = document.createElementNS(SVG_NS, name);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
};
const text = (parent, x, y, s, attrs = {}) => { const t = svgEl('text', { x, y, ...attrs }, parent); t.textContent = s; return t; };
const COL = { grid: '#2A323A', axis: '#8B949C', ink: '#ECE8DF', ink2: '#A7AFB6', curve: '#E3A535', curve2: '#6FA8E8', surface: '#12161A', neg: '#E0816A' };

/** Heating by the Ni-56 → Co-56 → Fe-56 chain, relative to its value at t = 0. */
export function decayHeating(tDays) {
  const l1 = Math.LN2 / C.ni56_half_life.value, l2 = Math.LN2 / C.co56_half_life.value;
  const q1 = REACTIONS.d1.q_MeV, q2 = REACTIONS.d2.q_MeV;
  const n1 = Math.exp(-l1 * tDays);
  const n2 = (l1 / (l2 - l1)) * (Math.exp(-l1 * tDays) - Math.exp(-l2 * tDays));
  return (l1 * n1 * q1 + l2 * n2 * q2) / (l1 * q1);
}

export function lightCurve(host) {
  const W = 380, H = 210, L = 52, R = 14, Tp = 14, B = 40, days = 400;
  const desc = fill(T.lightcurve.description, { days: `${days} days` });
  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': desc }, host);
  const yMin = -3, yMax = 0;
  const px = (t) => L + (t / days) * (W - L - R);
  const py = (v) => Tp + ((yMax - Math.log10(Math.max(v, 1e-6))) / (yMax - yMin)) * (H - Tp - B);
  for (let e = yMin; e <= yMax; e++) {
    svgEl('line', { x1: L, x2: W - R, y1: py(10 ** e), y2: py(10 ** e), stroke: COL.grid }, svg);
    text(svg, L - 6, py(10 ** e) + 4, e === 0 ? '1' : `10${supText(e)}`, { 'text-anchor': 'end', 'font-size': 12, fill: COL.axis });
  }
  for (let t = 0; t <= days; t += 100) {
    svgEl('line', { x1: px(t), x2: px(t), y1: py(10 ** yMin), y2: py(10 ** yMin) + 4, stroke: COL.axis }, svg);
    text(svg, px(t), H - B + 18, `${t}`, { 'text-anchor': 'middle', 'font-size': 12, fill: COL.axis });
  }
  text(svg, (L + W - R) / 2, H - 6, T.lightcurve.x, { 'text-anchor': 'middle', 'font-size': 12, fill: COL.ink2 });
  let d = '';
  for (let i = 0; i <= 200; i++) { const t = (i / 200) * days; d += `${i ? 'L' : 'M'}${px(t).toFixed(1)} ${py(decayHeating(t)).toFixed(1)}`; }
  svgEl('path', { d, fill: 'none', stroke: COL.curve, 'stroke-width': 2.2 }, svg);
  // half-life marks
  for (const [k, label] of [['ni56_half_life', 'Ni-56'], ['co56_half_life', 'Co-56']]) {
    const t = C[k].value, x = px(t);
    svgEl('line', { x1: x, x2: x, y1: Tp, y2: py(10 ** yMin), stroke: COL.curve2, 'stroke-dasharray': '3 3' }, svg);
    text(svg, x + 4, Tp + 12 + (label === 'Co-56' ? 14 : 0), `${label} half-life, ${plain(t)} ${C[k].unit}`, { 'font-size': 11, fill: COL.curve2 });
  }
  const cap = document.createElement('p'); cap.className = 'muted small'; cap.textContent = `${T.lightcurve.y}. ${desc}`;
  host.appendChild(cap);
  return svg;
}

// ---- the clock-rate plot, adapted from the earlier lab -------------------------------------------------
export function clockPlot(host) {
  const P = { w: 372, h: 200, l: 36, r: 14, t: 16, b: 40, xMax: 200 };
  const LOG = Math.log10(P.xMax);
  const rate = (x) => (x <= 1 ? 0 : Math.sqrt(1 - 1 / x));
  const px = (x) => P.l + (Math.log10(Math.max(1, Math.min(P.xMax, x))) / LOG) * (P.w - P.l - P.r);
  const py = (r) => P.t + (1 - r) * (P.h - P.t - P.b);
  const xFromPx = (sx) => Math.pow(10, Math.min(1, Math.max(0, (sx - P.l) / (P.w - P.l - P.r))) * LOG);
  // a slider for assistive technology: the arrow keys move the reading point and its value is read out
  const svg = svgEl('svg', { viewBox: `0 0 ${P.w} ${P.h}`, role: 'slider', tabindex: '0', 'aria-label': `${T.clockplot.description} Use the left and right arrow keys to read values.`, 'aria-valuemin': 1, 'aria-valuemax': P.xMax, 'aria-orientation': 'horizontal' }, host);
  for (const r of [0, 0.5, 1]) {
    svgEl('line', { x1: P.l, x2: P.w - P.r, y1: py(r), y2: py(r), stroke: COL.grid }, svg);
    text(svg, P.l - 8, py(r) + 4, r === 0.5 ? '0.5' : String(r), { 'text-anchor': 'end', 'font-size': 12, fill: COL.axis });
  }
  for (const x of [1, 2, 5, 10, 20, 50, 100, 200]) {
    svgEl('line', { x1: px(x), x2: px(x), y1: py(0), y2: py(0) + 4, stroke: COL.axis }, svg);
    text(svg, px(x), P.h - P.b + 18, String(x), { 'text-anchor': 'middle', 'font-size': 12, fill: COL.axis });
  }
  text(svg, (P.l + P.w - P.r) / 2, P.h - 6, T.clockplot.x, { 'text-anchor': 'middle', 'font-size': 12, fill: COL.ink2 });
  let d = '';
  for (let i = 0; i <= 140; i++) { const t = i / 140, x = Math.pow(10, LOG * t * t); d += `${i ? 'L' : 'M'}${px(x).toFixed(2)} ${py(rate(x)).toFixed(2)}`; }
  svgEl('path', { d, fill: 'none', stroke: COL.curve, 'stroke-width': 2, 'stroke-linejoin': 'round' }, svg);
  const probe = svgEl('g', { visibility: 'hidden' }, svg);
  const line = svgEl('line', { y1: P.t, y2: py(0), stroke: '#5B6672' }, probe);
  const dot = svgEl('circle', { r: 4, fill: COL.ink, stroke: COL.surface, 'stroke-width': 2 }, probe);
  const out = document.createElement('p'); out.className = 'live';    // shown; the slider's own value is what is read out
  out.textContent = `${T.clockplot.y}: move over the plot, or focus it and use the arrow keys.`;
  host.appendChild(out);
  let probeX = 10;
  function show(x) {
    probeX = Math.min(P.xMax, Math.max(1, x));
    const r = rate(probeX), sx = px(probeX);
    probe.setAttribute('visibility', 'visible');
    line.setAttribute('x1', sx); line.setAttribute('x2', sx); dot.setAttribute('cx', sx); dot.setAttribute('cy', py(r));
    out.textContent = `At ${plain(probeX, 3)} horizon radii: a clock runs at ${r.toFixed(3)} seconds per second of a distant clock (√(1 − 1/${plain(probeX, 3)}) = ${r.toFixed(3)}).`;
    svg.setAttribute('aria-valuenow', plain(probeX, 3)); svg.setAttribute('aria-valuetext', `${plain(probeX, 3)} horizon radii: a clock runs at ${r.toFixed(3)} seconds per second of a distant clock`);
  }
  const fromEvent = (e) => { const b = svg.getBoundingClientRect(); return xFromPx(((e.clientX - b.left) / b.width) * P.w); };
  svg.addEventListener('pointermove', (e) => show(fromEvent(e)));
  svg.addEventListener('focus', () => show(probeX));
  svg.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 0.1 : 0.02;
    if (e.key === 'ArrowLeft') { show(Math.pow(10, Math.log10(probeX) - step)); e.preventDefault(); }
    if (e.key === 'ArrowRight') { show(Math.pow(10, Math.log10(probeX) + step)); e.preventDefault(); }
  });
  return svg;
}

// ---- reaction energies by stage ---------------------------------------------------------------------
export function energyChart(host, star) {
  const list = [];
  for (const st of star.stages) for (const id of st.reactions) if (REACTIONS[id].kind !== 'net') list.push({ st, r: REACTIONS[id] });
  const W = 380, H = 220, L = 44, R = 8, Tp = 12, B = 46;
  const max = Math.max(...list.map((x) => x.r.q_MeV)), min = Math.min(0, ...list.map((x) => x.r.q_MeV));
  const top = Math.ceil(max / 2) * 2, bot = Math.floor(min / 2) * 2;
  const py = (v) => Tp + ((top - v) / (top - bot)) * (H - Tp - B);
  const bw = (W - L - R) / list.length;
  const neg = list.filter((x) => x.r.q_MeV < 0).map((x) => x.r.id).join(', ');
  const desc = `Bar chart of ${list.length} reaction energies in MeV, by stage. Most are positive (energy released); ${neg ? `these absorb energy: ${neg}` : 'none absorb energy'}.`;
  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': desc }, host);
  for (let v = bot; v <= top; v += 2) {
    svgEl('line', { x1: L, x2: W - R, y1: py(v), y2: py(v), stroke: v === 0 ? COL.axis : COL.grid }, svg);
    text(svg, L - 6, py(v) + 4, `${minus(v)}`, { 'text-anchor': 'end', 'font-size': 11, fill: COL.axis });
  }
  text(svg, 10, Tp + (H - Tp - B) / 2, 'MeV', { 'font-size': 11, fill: COL.ink2, transform: `rotate(-90 10 ${Tp + (H - Tp - B) / 2})`, 'text-anchor': 'middle' });
  let lastSt = null;
  list.forEach((x, i) => {
    const v = x.r.q_MeV, x0 = L + i * bw;
    svgEl('rect', { x: x0 + 1, width: Math.max(1, bw - 2), y: Math.min(py(v), py(0)), height: Math.abs(py(v) - py(0)), fill: v < 0 ? COL.neg : COL.curve }, svg)
      .appendChild(Object.assign(document.createElementNS(SVG_NS, 'title'), { textContent: `${x.r.id}: ${plain(v, 4)} MeV` }));
    if (x.st !== lastSt) {
      lastSt = x.st;
      svgEl('line', { x1: x0, x2: x0, y1: py(bot), y2: H - B + 6, stroke: COL.grid }, svg);
      text(svg, x0 + 2, H - B + 18, T.stages[x.st.id].short, { 'font-size': 10.5, fill: COL.ink2 });
    }
  });
  const cap = document.createElement('p'); cap.className = 'muted small'; cap.textContent = desc;
  host.appendChild(cap);
  return svg;
}

export { esc };
