// The periodic table: real HTML, one button per element. Elements light up as the star makes them. A toggle
// colours all 118 by cosmic origin; each origin category also has a letter code and a pattern, so colour is
// never the only signal. Selecting an element opens its card.
import { ELEMENTS, ORIGIN, ORIGIN_BY_Z, BY_SYMBOL, T, fill, esc, UNVERIFIED, review } from './data.js';

// Presentation only: a letter, a colour and a CSS pattern for each origin category.
/** The sources a cell marks with a letter: the main one, and any other with at least ORIGIN._about.letter_share. */
const lettered = (o) => o.sources.filter((c, i) => i === 0 || !o.shares || (o.shares[c] || 0) >= (ORIGIN._about.letter_share || 0));
/** A share as words: "about 50%", or "less than 5%". */
const shareWords = (x) => (x >= 0.05 ? `about ${Math.round((x * 100) / 5) * 5}%` : 'less than 5%');

export const ORIGIN_STYLE = {
  bigbang: { letter: 'B', color: '#74a3e8', pattern: 'none' },
  cosmicray: { letter: 'R', color: '#c9a227', pattern: 'dots' },
  lowmass: { letter: 'L', color: '#e48d55', pattern: 'diag' },
  massive: { letter: 'M', color: '#e8879d', pattern: 'cross' },
  whitedwarf: { letter: 'W', color: '#8fc9e8', pattern: 'vert' },
  merger: { letter: 'N', color: '#b19ae6', pattern: 'rdiag' },
  none: { letter: 'X', color: '#9ea7ae', pattern: 'horiz' },
};

/** Row and column (1-based) in the 18-column table; the f-block sits in rows 9 and 10. */
export function cellOf(Z) {
  if (Z === 1) return [1, 1];
  if (Z === 2) return [1, 18];
  if (Z <= 10) return [2, Z <= 4 ? Z - 2 : Z + 8];
  if (Z <= 18) return [3, Z <= 12 ? Z - 10 : Z];
  if (Z <= 36) return [4, Z - 18];
  if (Z <= 54) return [5, Z - 36];
  if (Z <= 86) return Z >= 57 && Z <= 71 ? [9, Z - 54] : [6, Z < 57 ? Z - 54 : Z - 68];
  return Z >= 89 && Z <= 103 ? [10, Z - 86] : [7, Z < 89 ? Z - 86 : Z - 100];
}

export function createPeriodic(host, { onSelect } = {}) {
  const draft = UNVERIFIED.has(ORIGIN._about.status);
  host.innerHTML = `
    <div class="pt-head">
      <button type="button" class="btn toggle" id="pt-origin" aria-pressed="false">Color by origin</button>
      ${draft ? `<span class="badge draft" id="pt-draft" title="${esc(ORIGIN._about.source)}">Draft data</span>` : ''}
      <span class="muted small pt-key">Number in each cell: atomic number. <span class="mk-made" aria-hidden="true"></span> made by this star · <span class="mk-rel" aria-hidden="true"></span> released when it dies</span>
    </div>
    <div class="pt-legend" id="pt-legend" hidden></div>
    <div class="pt-scroll"><div class="pt-grid" id="pt-grid" role="group" aria-label="Periodic table. Use the arrow keys to move between elements."></div></div>
    <div class="pt-card" id="pt-card"></div>`;
  const grid = host.querySelector('#pt-grid'), card = host.querySelector('#pt-card'), legend = host.querySelector('#pt-legend');
  const btnOrigin = host.querySelector('#pt-origin');
  const cells = new Map();
  for (const e of ELEMENTS) {
    const [row, col] = cellOf(e.Z);
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'pt-el'; b.dataset.z = e.Z;
    b.style.gridRow = String(row); b.style.gridColumn = String(col);
    const main = ORIGIN_BY_Z[e.Z].sources[0];
    b.dataset.origin = main;
    b.innerHTML = `<span class="z">${e.Z}</span><span class="sym">${e.symbol}</span><span class="code" aria-hidden="true">${lettered(ORIGIN_BY_Z[e.Z]).map((c) => ORIGIN_STYLE[c].letter).join('')}</span>`;
    b.tabIndex = e.Z === 1 ? 0 : -1;
    b.addEventListener('click', () => select(e.Z, true));
    grid.appendChild(b);
    cells.set(e.Z, b);
  }
  // the gaps in periods 6 and 7 point to the rows below
  for (const [row, text] of [[6, '57–71'], [7, '89–103']]) {
    const s = document.createElement('span'); s.className = 'pt-gap'; s.style.gridRow = String(row); s.style.gridColumn = '3'; s.textContent = text; s.setAttribute('aria-hidden', 'true');
    grid.appendChild(s);
  }
  legend.innerHTML = Object.entries(ORIGIN.categories).map(([k, name]) => `<span class="lg"><i class="sw" data-origin="${k}" aria-hidden="true"></i><b>${ORIGIN_STYLE[k].letter}</b> ${esc(name)}</span>`).join('')
    + `<span class="muted small">Letters in a cell: each source with at least ${Math.round((ORIGIN._about.letter_share || 0) * 100)}% of the element, largest first. Fill: main source.${ORIGIN._about.status === 'sourced' ? ' Shares measured from the chart; see About.' : ''}${draft ? ' Draft data: written from memory of the published chart, not yet checked.' : ''}</span>`;

  // arrow keys move through the grid by position
  const pos = new Map(ELEMENTS.map((e) => [e.Z, cellOf(e.Z)]));
  function nearest(row, col, dr, dc) {
    let best = null, bd = 1e9;
    for (const [z, [r, c]] of pos) {
      if (dr && Math.sign(r - row) !== dr) continue;
      if (dc && (r !== row || Math.sign(c - col) !== dc)) continue;
      const d = dr ? Math.abs(r - row) * 100 + Math.abs(c - col) : Math.abs(c - col);
      if (d < bd) { bd = d; best = z; }
    }
    return best;
  }
  grid.addEventListener('keydown', (ev) => {
    const z = Number(ev.target.dataset && ev.target.dataset.z); if (!z) return;
    const [r, c] = pos.get(z);
    let n = null;
    if (ev.key === 'ArrowRight') n = nearest(r, c, 0, 1) || (z < 118 ? z + 1 : null);
    else if (ev.key === 'ArrowLeft') n = nearest(r, c, 0, -1) || (z > 1 ? z - 1 : null);
    else if (ev.key === 'ArrowDown') n = nearest(r, c, 1, 0);
    else if (ev.key === 'ArrowUp') n = nearest(r, c, -1, 0);
    else if (ev.key === 'Home') n = 1;
    else if (ev.key === 'End') n = 118;
    if (n) { ev.preventDefault(); focusCell(n); }
  });
  function focusCell(z) {
    for (const b of cells.values()) b.tabIndex = -1;
    const b = cells.get(z); b.tabIndex = 0; b.focus();
  }

  let made = new Map(), released = new Set(), fuel = new Set(), originOn = false, selected = null;
  btnOrigin.addEventListener('click', () => setOrigin(!originOn));
  function setOrigin(on) {
    originOn = on;
    btnOrigin.setAttribute('aria-pressed', String(on));
    host.classList.toggle('by-origin', on);
    legend.hidden = !on;
  }

  function label(e) {
    const st = made.get(e.symbol);
    const o = ORIGIN_BY_Z[e.Z].sources.map((c) => ORIGIN.categories[c]).join('; ');
    const status = st ? fill(T.periodic.made_at, { stage: st }) : released.has(e.symbol) ? T.periodic.released_at_end : T.periodic.not_made;
    return `${e.name}, ${e.symbol}, atomic number ${e.Z}. ${status} Origin: ${o}.`;
  }
  function refresh() {
    for (const e of ELEMENTS) {
      const b = cells.get(e.Z);
      b.classList.toggle('made', made.has(e.symbol));
      b.classList.toggle('released', !made.has(e.symbol) && released.has(e.symbol));
      b.setAttribute('aria-label', label(e));
    }
    if (selected) showCard(selected);
  }

  function showCard(Z) {
    const e = ELEMENTS[Z - 1], o = ORIGIN_BY_Z[Z];
    const st = made.get(e.symbol);
    const status = st ? fill(T.periodic.made_at, { stage: st }) : released.has(e.symbol) ? T.periodic.released_at_end : T.periodic.not_made;
    const rv = draft && review() ? ` <span class="rv">${esc(ORIGIN._about.status)}: ${esc(ORIGIN._about.source)}</span>` : '';
    card.innerHTML = `<div class="pt-card-in">
      <div class="big-sym"><span class="z">${e.Z}</span>${e.symbol}</div>
      <div><h3>${esc(e.name)}</h3>
      <p>Atomic number ${e.Z}: ${e.Z} ${e.Z === 1 ? 'proton' : 'protons'} in each nucleus.</p>
      <p>${status}${fuel.has(e.symbol) ? ' ' + T.periodic.fuel_note : ''}</p>
      <p>Cosmic origin, main source first${draft ? ' <span class="badge draft">Draft data</span>' : ''}:</p>
      <ul class="origin-list">${o.sources.map((c) => `<li><i class="sw" data-origin="${c}" aria-hidden="true"></i><b>${ORIGIN_STYLE[c].letter}</b> ${esc(ORIGIN.categories[c])}${o.sources.length > 1 && o.shares ? ` <span class="muted">(${shareWords(o.shares[c])})</span>` : ''}</li>`).join('')}</ul>${o.note ? `<p class="small muted">${esc(o.note)}</p>` : ''}${rv}</div></div>`;
  }
  function select(Z, fromClick) {
    selected = Z;
    for (const b of cells.values()) b.classList.toggle('selected', Number(b.dataset.z) === Z);
    showCard(Z);
    if (onSelect) onSelect(Z, fromClick);
  }

  return {
    /** made: Map symbol -> stage name; released: Set of symbols; fuel: Set of starting fuels. */
    set(m, r, f) { made = m; released = r; fuel = f || new Set(); refresh(); },
    select, setOrigin, get originOn() { return originOn; },
    bySymbol: (s) => BY_SYMBOL[s],
  };
}
