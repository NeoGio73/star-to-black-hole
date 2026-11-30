// All science comes from data/*.json. This module loads it and formats values with their units.
import starsData from '../data/stars.json';
import reactionsData from '../data/reactions.json';
import massesData from '../data/masses.json';
import constantsData from '../data/constants.json';
import elementsData from '../data/elements.json';
import originData from '../data/origin/origin.json';
import configData from '../data/config.json';
import textData from '../data/text.json';

export const STARS = starsData.stars;
export const REACTIONS = Object.fromEntries(reactionsData.reactions.map((r) => [r.id, r]));
export const REACTION_LIST = reactionsData.reactions;
export const MASSES = massesData;
export const C = constantsData.constants;
export const SPECTRAL = constantsData.spectral_lines;
export const ELEMENTS = elementsData.elements;
export const ORIGIN = originData;
export const CONFIG = configData;
export const T = textData;
export const PARTICLES = reactionsData._about.particles;

export const BY_SYMBOL = Object.fromEntries(ELEMENTS.map((e) => [e.symbol, e]));
export const BY_Z = Object.fromEntries(ELEMENTS.map((e) => [e.Z, e]));
export const ORIGIN_BY_Z = Object.fromEntries(ORIGIN.elements.map((e) => [e.Z, e]));
export const starById = (id) => STARS.find((s) => s.id === id);
/** The stars the completion code needs: all but those marked optional in the data. */
export const REQUIRED = STARS.filter((s) => !s.optional);
/** A white dwarf's radius: the star's own value if the data gives one, otherwise the general figure. */
export const whiteDwarfRadius = (star) => (star.ending && star.ending.remnant_radius) || C.white_dwarf_radius;

// ---- review marks ----------------------------------------------------------------------------------
export const UNVERIFIED = new Set(['to-verify', 'draft']);
let reviewOn = false;
export const setReview = (on) => { reviewOn = !!on; };
export const review = () => reviewOn;

// ---- numbers ---------------------------------------------------------------------------------------
const MINUS = '−';
const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
export const supText = (n) => String(n).split('').map((c) => SUP[c] || c).join('');
export const minus = (s) => String(s).replace(/-/g, MINUS);

/** Trim a fixed-point string: 2.500 -> 2.5, 3.000 -> 3. */
const trim = (s) => (s.indexOf('.') >= 0 ? s.replace(/0+$/, '').replace(/\.$/, '') : s);

/** A number with thousands separators and up to `sig` significant figures (no exponent). */
export function plain(v, sig = 4) {
  if (v === 0) return '0';
  const a = Math.abs(v);
  const digits = Math.max(0, sig - 1 - Math.floor(Math.log10(a)));
  let s = trim(a.toFixed(Math.min(digits, 10)));
  const [i, f] = s.split('.');
  s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  return (v < 0 ? MINUS : '') + s;
}

/** Scientific notation: { mant: '2.58', exp: 9 }. */
export function sciParts(v, sig = 3) {
  const e = Math.floor(Math.log10(Math.abs(v)));
  let m = v / Math.pow(10, e);
  let s = trim(m.toFixed(Math.max(0, sig - 1)));
  if (Math.abs(parseFloat(s)) >= 10) return { mant: trim((m / 10).toFixed(Math.max(0, sig - 1))), exp: e + 1 };
  return { mant: s, exp: e };
}
export function sciHTML(v, sig = 3) {
  const { mant, exp } = sciParts(v, sig);
  return `${minus(mant)} × 10<sup>${minus(exp)}</sup>`;
}
export function sciText(v, sig = 3) {
  const { mant, exp } = sciParts(v, sig);
  return `${minus(mant)} × 10${supText(exp)}`;
}

/** Friendly number: words for millions and billions, scientific beyond, separators below. */
export function nice(v, { sig = 3, html = false } = {}) {
  const a = Math.abs(v);
  if (a !== 0 && (a < 1e-2 || a >= 1e12)) return html ? sciHTML(v, sig) : sciText(v, sig);
  if (a >= 1e9) return `${plain(v / 1e9, sig)} billion`;
  if (a >= 1e6) return `${plain(v / 1e6, sig)} million`;
  return plain(v, Math.max(sig, Math.ceil(Math.log10(a + 1e-9))));
}

/** Units as written in the data, with ^n turned into superscripts. */
export function unitHTML(u) {
  return String(u).replace(/\^(-?\d+)/g, (_, n) => `<sup>${minus(n)}</sup>`).replace(/\bH2\b/g, 'H<sub>2</sub>');
}
export function unitText(u) {
  return String(u).replace(/\^(-?\d+)/g, (_, n) => supText(n)).replace(/\bH2\b/g, 'H\u2082');
}

/** Significant figures as written in the data: 26.73 -> 4, 15000000 -> 2, 2579000000 -> 4. */
export function sigOf(v) {
  if (!v) return 1;
  const m = Math.abs(v).toExponential(12).split('e')[0].replace('.', '').replace(/0+$/, '');
  return Math.max(1, Math.min(12, m.length));
}

const SINGULAR = { 'solar radii': 'solar radius', 'solar masses': 'solar mass', years: 'year', months: 'month', days: 'day', hours: 'hour' };
const unitFor = (obj) => (obj.value === 1 && SINGULAR[obj.unit] ? SINGULAR[obj.unit] : obj.unit || '');

/** "15 million K", "2 to 3 solar masses (range)". */
export function valueText(obj, opts = {}) {
  if (!obj) return '';
  const u = unitText(unitFor(obj));
  if (Array.isArray(obj.value)) {
    const unit = u.replace(/\s*\(range\)\s*$/, '');
    return `${obj.value.map((x) => nice(x, { sig: sigOf(x), ...opts })).join(' to ')} ${unit}`.trim();
  }
  return `${nice(obj.value, { sig: sigOf(obj.value), ...opts })} ${u}`.trim();
}
export function valueHTMLText(obj, opts = {}) {
  if (!obj) return '';
  const u = unitHTML(unitFor(obj));
  if (Array.isArray(obj.value)) {
    const unit = u.replace(/\s*\(range\)\s*$/, '');
    return `${obj.value.map((x) => nice(x, { sig: sigOf(x), ...opts, html: true })).join(' to ')} ${unit}`.trim();
  }
  return `${nice(obj.value, { sig: sigOf(obj.value), ...opts, html: true })} ${u}`.trim();
}

// ---- values with "About this value" -----------------------------------------------------------------
const registry = [];
export function valueRef(obj) { registry.push(obj); return registry.length - 1; }
export const valueByRef = (i) => registry[i];

/** A value as a button that opens its source. Review marks follow ?review=1. */
export function valueHTML(obj, opts = {}) {
  if (!obj) return '';
  const ref = valueRef(obj);
  const flag = UNVERIFIED.has(obj.status);
  const mark = flag && reviewOn ? `<span class="rv-mark" aria-hidden="true">⚑</span>` : '';
  const inline = flag && reviewOn ? ` <span class="rv">${obj.status}: ${esc(obj.source || '')}</span>` : '';
  return `<button type="button" class="val" data-vref="${ref}" aria-haspopup="dialog" title="About this value">${mark}${valueHTMLText(obj, opts)}</button>${inline}`;
}

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---- tokens in text ---------------------------------------------------------------------------------
/**
 * Fills {token} from `ctx` first (strings, or value objects), then from constants.json.
 * Unknown tokens are left visible so they are easy to spot.
 */
export function fill(str, ctx = {}, { html = false } = {}) {
  return String(str).replace(/\{([A-Za-z0-9_]+)\}/g, (m, k) => {
    let v = k in ctx ? ctx[k] : C[k];
    if (v === undefined) return m;
    if (v && typeof v === 'object' && 'value' in v) {
      const flag = UNVERIFIED.has(v.status) && reviewOn ? '⚑' : '';
      return flag + (html ? valueHTMLText(v) : valueText(v));
    }
    return String(v);
  });
}
/** Fill and capitalize the first letter. */
export const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/** An element's share from one cosmic source, as the periodic table's card gives it: to the nearest 5%. */
export const shareWords = (x) => (x >= 0.05 ? `about ${Math.round((x * 100) / 5) * 5}%` : 'less than 5%');

// ---- nuclides and particles -------------------------------------------------------------------------
export const elementName = (sym) => (BY_SYMBOL[sym] ? BY_SYMBOL[sym].name.toLowerCase() : sym);

/** "carbon-12", "neutron", "positron". */
export function termName(t, { side = 'rhs' } = {}) {
  if ('p' in t) {
    const P = T.particles[t.p];
    if (t.p === 'electron' && side === 'rhs') return t.n > 1 ? P.emitted_plural : P.emitted_name;
    return t.n > 1 ? P.plural : P.name;
  }
  if (t.s === 'n') return t.n > 1 ? T.particles.neutron.plural : T.particles.neutron.name;
  return `${elementName(t.s)}-${t.A}`;
}
export const termA = (t) => ('p' in t ? PARTICLES[t.p].A : t.A);
export const termZ = (t) => ('p' in t ? PARTICLES[t.p].Z : t.Z);
export const isNuclide = (t) => 's' in t && t.s !== 'n';

/** Words for one side of an equation: "3 helium-4 nuclei", "1 carbon-12 nucleus and a gamma ray". */
export function sideWords(terms, side) {
  const parts = terms.map((t) => {
    const name = termName(t, { side });
    if (isNuclide(t)) return `${t.n} ${name} ${t.n > 1 ? 'nuclei' : 'nucleus'}`;
    return `${t.n} ${name}`;
  });
  if (parts.length < 2) return parts.join('');
  return `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`;
}

export function sums(terms) {
  let a = 0, z = 0;
  for (const t of terms) { a += termA(t) * t.n; z += termZ(t) * t.n; }
  return { a, z };
}

/** Mass of a term in u (particles count as zero, as in the energies in the data). */
export function termMass(t) {
  if ('p' in t) return 0;
  const key = t.s === 'n' ? 'n' : `${t.s}-${t.A}`;
  return MASSES[key].mass_u * t.n;
}

// ---- star colour from surface temperature: blackbody brightness at three display wavelengths ------
export function planck(lambdaNm, T) {
  const h = C.planck_constant.value, c = C.speed_of_light.value, k = C.boltzmann_constant.value;
  const l = lambdaNm * 1e-9;
  return 1 / (Math.pow(l, 5) * (Math.exp((h * c) / (l * k * T)) - 1));
}
/** Linear RGB, brightest channel = 1. */
export function starRGB(T) {
  const rgb = C.display_rgb_wavelengths.value.map((l) => planck(l, T));
  const m = Math.max(...rgb);
  return rgb.map((x) => x / m);
}
export function colorWord(temp) {
  let w = T.colors.bands[0][1];
  for (const [lo, name] of T.colors.bands) if (temp >= lo) w = name;
  return w;
}

// ---- durations ---------------------------------------------------------------------------------------
export function durationDays(d) {
  const u = d.unit;
  if (/^year/.test(u)) return d.value * C.days_per_year.value;
  if (/^month/.test(u)) return d.value * C.days_per_month.value;
  if (/^day/.test(u)) return d.value;
  if (/^hour/.test(u)) return d.value / 24;
  return d.value;
}
