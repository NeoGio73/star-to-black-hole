// The HR diagram itself, shared by the tool's HR tab (src/hr.js) and the pre-lab (tools/build-prelab.mjs), so both
// draw the same chart from the same data. A star's brightness is worked out from its radius and surface
// temperature (L = R^2 T^4 in units of the Sun's), the same values the 3D view draws, so the chart needs no data
// of its own. The markup carries class names only; each page colors it in its own stylesheet.
import { STARS, C, T, fill, esc, plain, nice, sigOf } from './data.js';

const TSUN = () => C.sun_surface_temperature.value;
/** Brightness in Suns from a radius in solar radii and a surface temperature in K. */
export const luminosity = (r, t) => r * r * (t / TSUN()) ** 4;
export const pointsOf = (s) => s.stages.map((st) => ({ id: st.id, t: st.surface_temperature.value, r: st.radius.value, l: luminosity(st.radius.value, st.surface_temperature.value) }));

// chart geometry: temperature runs from hot (left) to cool (right), both axes logarithmic
export const W = 400, H = 300;
const ML = 66, MR = 12, MT = 12, MB = 46;
const LT = [Math.log10(400000), Math.log10(2500)], LL = [Math.log10(0.3), Math.log10(3e6)];
export const px = (t) => ML + ((LT[0] - Math.log10(t)) / (LT[0] - LT[1])) * (W - ML - MR);
export const py = (l) => H - MB - ((Math.log10(l) - LL[0]) / (LL[1] - LL[0])) * (H - MT - MB);
const inside = (x, y) => x >= ML - 0.5 && x <= W - MR + 0.5 && y >= MT - 0.5 && y <= H - MB + 0.5;

export const lumNum = (l) => (l >= 100 ? nice(Number(l.toPrecision(2))) : plain(Number(l.toPrecision(2))));
export const lumWords = (l) => fill(T.hr.times_sun, { n: lumNum(l) });
export const tempWords = (t) => `${nice(t, { sig: sigOf(t) })} K`;  // as written in the data
export const radiusWords = (r) => `${plain(r)} ${r === 1 ? 'solar radius' : 'solar radii'}`;

const f1 = (v) => v.toFixed(1);
const text = (x, y, s, cls, more = '') => `<text x="${f1(x)}" y="${f1(y)}" class="${cls}"${more}>${esc(s)}</text>`;
const pointList = (pts) => pts.map((p) => `${f1(px(p.t))},${f1(py(p.l))}`).join(' ');

/**
 * The chart as SVG markup. `mine`: the id of the star drawn on top and marked "on"; `clip`: a page-unique id for
 * the clip path; `label`: the chart's accessible description. Each star's path is a <g class="hr-track"
 * data-star="…">, and the empty .hr-ring and .hr-dot circles are there for a page to move to a point.
 */
export function hrSVG({ mine = null, clip = 'hr-clip', label = '' } = {}) {
  const o = [];
  o.push(`<svg viewBox="0 0 ${W} ${H}" class="hr-svg" role="img" aria-label="${esc(label)}">`);
  o.push(`<defs><clipPath id="${clip}"><rect x="${ML}" y="${MT}" width="${W - ML - MR}" height="${H - MT - MB}"/></clipPath></defs>`);
  // grid and axes
  for (const t of [3000, 5000, 10000, 30000, 100000, 300000]) {
    o.push(`<line x1="${f1(px(t))}" x2="${f1(px(t))}" y1="${MT}" y2="${H - MB}" class="hr-grid"/>`);
    o.push(text(px(t), H - MB + 16, t >= 100000 ? `${t / 1000},000` : nice(t), 'hr-tick', ' text-anchor="middle"'));
  }
  for (let e = 0; e <= 6; e++) {
    const l = 10 ** e;
    o.push(`<line x1="${ML}" x2="${W - MR}" y1="${f1(py(l))}" y2="${f1(py(l))}" class="hr-grid"/>`);
    o.push(text(ML - 6, py(l) + 4, e === 6 ? '1 million' : nice(l), 'hr-tick', ' text-anchor="end"'));
  }
  o.push(text((ML + W - MR) / 2, H - 8, T.hr.x, 'hr-axis', ' text-anchor="middle"'));
  o.push(text(13, (MT + H - MB) / 2, T.hr.y, 'hr-axis', ` text-anchor="middle" transform="rotate(-90 13 ${(MT + H - MB) / 2})"`));
  o.push(`<g clip-path="url(#${clip})">`);
  // lines of equal radius: L = R^2 (T/Tsun)^4 is a straight line on these axes
  for (const r of [0.1, 1, 10, 100, 1000]) {
    o.push(`<line x1="${f1(px(400000))}" y1="${f1(py(luminosity(r, 400000)))}" x2="${f1(px(2500))}" y2="${f1(py(luminosity(r, 2500)))}" class="hr-radius"/>`);
    // the label where the line leaves the chart at the top, or at its right end
    let t = 2500, l = luminosity(r, t);
    if (py(l) < MT + 10) { l = 10 ** (LL[1] - 0.12); t = TSUN() * (l / (r * r)) ** 0.25; }
    const x = px(t), y = py(l);
    if (inside(x, y)) o.push(text(x - 4, y + 12, r === 1 ? T.hr.radius_line_one : fill(T.hr.radius_line, { r: plain(r) }), 'hr-radius-label', ' text-anchor="end"'));
  }
  // the main sequence: where each star burns hydrogen
  const ms = STARS.map((s) => pointsOf(s)[0]).sort((a, b) => b.t - a.t);
  o.push(`<polyline points="${pointList(ms)}" class="hr-ms"/>`);
  o.push(text(px(ms[0].t) + 8, py(ms[0].l) - 8, T.hr.main_sequence, 'hr-ms-label'));
  // every star's path; the chosen star last, so it is drawn on top
  for (const s of [...STARS.filter((x) => x.id !== mine), ...STARS.filter((x) => x.id === mine)]) {
    const pts = pointsOf(s);
    o.push(`<g class="hr-track${s.id === mine ? ' on' : ''}" data-star="${s.id}"><polyline points="${pointList(pts)}"/>`);
    for (const p of pts) o.push(`<circle cx="${f1(px(p.t))}" cy="${f1(py(p.l))}" r="2"/>`);
    o.push(`${text(px(pts[0].t) - 6, py(pts[0].l) + 4, plain(s.mass_solar), 'hr-mass', ' text-anchor="end"')}</g>`);
  }
  // the Sun, for reference
  o.push(`<circle cx="${f1(px(TSUN()))}" cy="${f1(py(1))}" r="4" class="hr-sun"/>`);
  o.push(text(px(TSUN()) + 7, py(1) + 14, T.hr.sun, 'hr-sun-label'));
  // where the star is now (placed by the page)
  o.push('<circle r="9" class="hr-ring" opacity="0"/><circle r="5" class="hr-dot" opacity="0"/>');
  o.push('</g></svg>');
  return o.join('');
}
