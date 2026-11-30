// The HR diagram tab: every star's life as a path on a chart of surface temperature against brightness, the
// current star highlighted, and a dot that follows the star as the run plays. A star's brightness is worked
// out from its radius and surface temperature (L = R^2 T^4 in units of the Sun's), the same values the 3D view
// draws, so the diagram needs no data of its own.
import { STARS, C, T, fill, esc, plain, nice } from './data.js';
import { formula } from './formulas.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const svgEl = (name, attrs = {}, parent) => {
  const e = document.createElementNS(SVG_NS, name);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
};
const label = (parent, x, y, s, attrs = {}) => { const t = svgEl('text', { x, y, ...attrs }, parent); t.textContent = s; return t; };
const COL = { grid: '#2A323A', axis: '#8B949C', ink: '#ECE8DF', ink2: '#A7AFB6', track: '#E3A535', other: '#5B6672', ms: '#6FA8E8', dot: '#FFFFFF' };

const TSUN = () => C.sun_surface_temperature.value;
/** Brightness in Suns from a radius in solar radii and a surface temperature in K. */
export const luminosity = (r, t) => r * r * (t / TSUN()) ** 4;
const pointsOf = (s) => s.stages.map((st) => ({ id: st.id, t: st.surface_temperature.value, r: st.radius.value, l: luminosity(st.radius.value, st.surface_temperature.value) }));

// chart geometry: temperature runs from hot (left) to cool (right), both axes logarithmic
const W = 400, H = 300, ML = 56, MR = 12, MT = 12, MB = 46;
const LT = [Math.log10(400000), Math.log10(2500)], LL = [Math.log10(0.3), Math.log10(3e6)];
const px = (t) => ML + ((LT[0] - Math.log10(t)) / (LT[0] - LT[1])) * (W - ML - MR);
const py = (l) => H - MB - ((Math.log10(l) - LL[0]) / (LL[1] - LL[0])) * (H - MT - MB);
const inside = (x, y) => x >= ML - 0.5 && x <= W - MR + 0.5 && y >= MT - 0.5 && y <= H - MB + 0.5;

const lumNum = (l) => (l >= 100 ? nice(Number(l.toPrecision(2))) : plain(Number(l.toPrecision(2))));
const lumWords = (l) => fill(T.hr.times_sun, { n: lumNum(l) });
const tempWords = (t) => `${nice(Number(t.toPrecision(2)))} K`;

export function createHR(host) {
  host.innerHTML = `<section class="hr">
    <h3 class="card-label">${esc(T.hr.title)}</h3>
    <p class="small">${esc(T.hr.intro)}</p>
    <div class="chart plot" id="hr-chart"></div>
    <p class="small muted">${esc(T.hr.others)}</p>
    <p class="small">${esc(T.hr.how)}</p>
    <div class="formula">${formula('luminosity')}</div>
    <p class="small muted" id="hr-gone" hidden>${esc(T.hr.gone)}</p>
    <table class="hr-table"><caption class="small">${esc(T.hr.table_caption)}</caption>
      <thead><tr><th scope="col">${esc(T.hr.col_stage)}</th><th scope="col">${esc(T.hr.col_temp)}</th><th scope="col">${esc(T.hr.col_lum)}</th><th scope="col">${esc(T.hr.col_radius)}</th></tr></thead>
      <tbody id="hr-rows"></tbody></table>
  </section>`;
  const chartHost = host.querySelector('#hr-chart');
  let svg = null, dot = null, ring = null, run = null, lastXY = '', descStage = -1;

  function draw() {
    chartHost.innerHTML = '';
    svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img' }, chartHost);
    const clip = svgEl('clipPath', { id: 'hr-clip' }, svgEl('defs', {}, svg));
    svgEl('rect', { x: ML, y: MT, width: W - ML - MR, height: H - MT - MB }, clip);
    // grid and axes
    for (const t of [3000, 5000, 10000, 30000, 100000, 300000]) {
      svgEl('line', { x1: px(t), x2: px(t), y1: MT, y2: H - MB, stroke: COL.grid }, svg);
      label(svg, px(t), H - MB + 16, t >= 100000 ? `${t / 1000},000` : nice(t), { 'text-anchor': 'middle', 'font-size': 11, fill: COL.axis });
    }
    for (let e = 0; e <= 6; e++) {
      const l = 10 ** e;
      svgEl('line', { x1: ML, x2: W - MR, y1: py(l), y2: py(l), stroke: COL.grid }, svg);
      label(svg, ML - 6, py(l) + 4, e === 6 ? '1 million' : nice(l), { 'text-anchor': 'end', 'font-size': 11, fill: COL.axis });
    }
    label(svg, (ML + W - MR) / 2, H - 8, T.hr.x, { 'text-anchor': 'middle', 'font-size': 12, fill: COL.ink2 });
    label(svg, 14, (MT + H - MB) / 2, T.hr.y, { 'text-anchor': 'middle', 'font-size': 12, fill: COL.ink2, transform: `rotate(-90 14 ${(MT + H - MB) / 2})` });
    const g = svgEl('g', { 'clip-path': 'url(#hr-clip)' }, svg);
    // lines of equal radius: L = R^2 (T/Tsun)^4 is a straight line on these axes
    for (const r of [0.1, 1, 10, 100, 1000]) {
      const a = { t: 400000, l: luminosity(r, 400000) }, b = { t: 2500, l: luminosity(r, 2500) };
      svgEl('line', { x1: px(a.t), y1: py(a.l), x2: px(b.t), y2: py(b.l), stroke: COL.other, 'stroke-dasharray': '3 4', 'stroke-width': 1 }, g);
      // the label where the line leaves the chart at the top, or at its right end
      let t = 2500, l = luminosity(r, t);
      if (py(l) < MT + 10) { l = 10 ** (LL[1] - 0.12); t = TSUN() * (l / (r * r)) ** 0.25; }
      const x = px(t), y = py(l);
      if (inside(x, y)) label(g, x - 4, y + 12, r === 1 ? T.hr.radius_line_one : fill(T.hr.radius_line, { r: plain(r) }), { 'text-anchor': 'end', 'font-size': 10, fill: COL.axis });
    }
    // the main sequence: where each star burns hydrogen
    const ms = STARS.map((s) => pointsOf(s)[0]).sort((a, b) => b.t - a.t);
    svgEl('polyline', { points: ms.map((p) => `${px(p.t).toFixed(1)},${py(p.l).toFixed(1)}`).join(' '), fill: 'none', stroke: COL.ms, 'stroke-width': 9, 'stroke-opacity': 0.25, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    label(g, px(ms[0].t) + 8, py(ms[0].l) - 8, T.hr.main_sequence, { 'font-size': 10, fill: COL.ms });
    // every star's path; this run's star on top, in color
    const mine = run ? run.star.id : null;
    for (const s of [...STARS.filter((x) => x.id !== mine), ...STARS.filter((x) => x.id === mine)]) {
      const pts = pointsOf(s), on = s.id === mine;
      svgEl('polyline', { points: pts.map((p) => `${px(p.t).toFixed(1)},${py(p.l).toFixed(1)}`).join(' '), fill: 'none', stroke: on ? COL.track : COL.other, 'stroke-width': on ? 2.5 : 1.2, 'stroke-linejoin': 'round' }, g);
      for (const p of pts) svgEl('circle', { cx: px(p.t), cy: py(p.l), r: on ? 3.5 : 2, fill: on ? COL.track : COL.other }, g);
      label(g, px(pts[0].t) - 6, py(pts[0].l) + 4, plain(s.mass_solar), { 'text-anchor': 'end', 'font-size': 10, fill: on ? COL.track : COL.axis, 'font-weight': on ? 700 : 400 });
    }
    // the Sun, for reference
    svgEl('circle', { cx: px(TSUN()), cy: py(1), r: 4, fill: 'none', stroke: COL.ink, 'stroke-width': 1.2 }, g);
    label(g, px(TSUN()) + 7, py(1) + 14, T.hr.sun, { 'font-size': 11, fill: COL.ink });
    // where the star is now
    ring = svgEl('circle', { r: 9, fill: 'none', stroke: COL.dot, 'stroke-width': 1.5, opacity: 0 }, g);
    dot = svgEl('circle', { r: 5, fill: COL.dot, opacity: 0 }, g);
    lastXY = '';
  }

  function describe(director) {
    if (!run) return;
    const s = run.star, pts = pointsOf(s), last = s.stages[s.stages.length - 1];
    let d = fill(T.hr.description, { mass: s.label, t0: tempWords(pts[0].t), l0: lumNum(pts[0].l), last: T.stages[last.id].name.toLowerCase(), t1: tempWords(pts[pts.length - 1].t), l1: lumNum(pts[pts.length - 1].l) });
    const b = director && director.current;
    if (b && b.kind === 'stage') {
      const p = pts[b.stageIndex];
      d += ' ' + fill(T.hr.description_now, { stage: b.name.toLowerCase(), t: tempWords(p.t), l: lumNum(p.l) });
    }
    svg.setAttribute('aria-label', d);
  }

  return {
    setRun(r) {
      run = r;
      draw();
      const pts = pointsOf(run.star);
      host.querySelector('#hr-rows').innerHTML = run.star.stages.map((st, i) => `<tr><th scope="row">${esc(T.stages[st.id].name)}</th><td>${esc(tempWords(pts[i].t))}</td><td>${esc(lumWords(pts[i].l))}</td><td>${esc(plain(st.radius.value))} ${st.radius.value === 1 ? 'solar radius' : 'solar radii'}</td></tr>`).join('');
      descStage = -1;
      describe(null);
    },
    /** Called each frame while the tab is open: moves the dot to the star's state in the 3D view. */
    update(o, director) {
      if (!run || !svg) return;
      if (director && director.beat !== descStage) { descStage = director.beat; describe(director); }
      const b = director && director.current;
      const alive = !!o && o.starVisible && b && (b.kind === 'stage' || b.kind === 'collapse');
      host.querySelector('#hr-gone').hidden = alive || !b || b.kind === 'stage';
      if (!alive) { if (lastXY !== 'off') { dot.setAttribute('opacity', 0); ring.setAttribute('opacity', 0); lastXY = 'off'; } return; }
      const r = o.starRadius / C.solar_radius.value, l = luminosity(r, o.temp);
      const x = px(o.temp).toFixed(1), y = py(l).toFixed(1), key = `${x},${y}`;
      if (key === lastXY) return;
      lastXY = key;
      for (const c of [dot, ring]) { c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('opacity', 1); }
    },
  };
}
