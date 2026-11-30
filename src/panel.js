// The panel beside the 3D view: tabs, the card marked "Now", the live lines that work a formula out with
// the current values, the list of this run's items, and the summary at the end.
import katex from 'katex';
import {
  C, T, REACTIONS, ORIGIN, ORIGIN_BY_Z, ELEMENTS, BY_SYMBOL, CONFIG, fill, cap, esc, valueHTML, valueText, plain, sciHTML,
  elementName, UNVERIFIED, review,
} from './data.js';
import { reactionBody, choiceBody } from './equations.js';
import { createPeriodic, ORIGIN_STYLE } from './periodic.js';
import { lightCurve, clockPlot, energyChart } from './plots.js';
import { horizonKm } from './director.js';

const $ = (id) => document.getElementById(id);
const tex = (s, display = true) => katex.renderToString(s, { throwOnError: false, displayMode: display });
const names = (syms) => syms.map((s) => elementName(s));
const listWords = (arr) => (arr.length < 2 ? arr.join('') : `${arr.slice(0, -1).join(', ')} and ${arr[arr.length - 1]}`);

/** Which elements this run has made by beat index b, and which are released at the ending. */
export function elementSets(run, b) {
  const made = new Map();
  run.beats.forEach((beat, i) => {
    if (beat.kind !== 'stage' || i > b) return;
    for (const s of beat.stage.products) if (!made.has(s)) made.set(s, T.stages[beat.stage.id].name.toLowerCase());
  });
  const releaseAt = run.beats.findIndex((x) => x.kind === 'nebula' || x.kind === 'supernova');
  const released = new Set();
  if (b >= releaseAt) for (const e of ORIGIN.elements) if (e.sources.includes(run.star.origin_category) && !made.has(e.symbol)) released.add(e.symbol);
  return { made, released, fuel: new Set([run.star.stages[0].fuel]) };
}

export function createPanel({ mode, onGoto, onChange, reachedEnd = () => false }) {
  const panelEl = document.querySelector('.panel');
  const TABS = ['star', 'eq', 'table'].concat(mode === 'genchem' ? ['energy', 'light'] : []);
  for (const t of ['energy', 'light']) { const b = $('tab-' + t); if (b) b.hidden = !TABS.includes(t); }
  let current = 'star', userTook = false;
  function showTab(name, focus = false) {
    current = name;
    for (const t of TABS) {
      const on = t === name, tab = $('tab-' + t);
      tab.setAttribute('aria-selected', on ? 'true' : 'false'); tab.tabIndex = on ? 0 : -1;
      $('panel-' + t).hidden = !on;
      if (on && focus) tab.focus();
    }
  }
  TABS.forEach((t, i) => {
    const tab = $('tab-' + t);
    tab.addEventListener('click', () => { userTook = true; showTab(t); });
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { userTook = true; showTab(TABS[(i + 1) % TABS.length], true); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { userTook = true; showTab(TABS[(i + TABS.length - 1) % TABS.length], true); e.preventDefault(); }
    });
  });
  showTab('star');

  const periodic = createPeriodic($('panel-table'));
  let run = null, director = null, shownItem = null, shownBeat = -1, pending = null;
  const state = () => run.state;
  const stOf = (item) => { let s = run.state.get(item.key); if (!s) { s = { tries: 0, done: false, revealed: false }; run.state.set(item.key, s); } return s; };

  // ---- items ----
  const itemHost = $('eq-now'), listHost = $('eq-list');
  function itemTitle(item) {
    const b = item.beat;
    const k = b.items.indexOf(item) + 1, n = b.items.length;
    const where = `${b.name} · ${k} of ${n}`;
    if (item.kind === 'reaction') return { where, title: REACTIONS[item.id].label };
    if (item.kind === 'card') return { where, title: item.id === 'summary' ? T.endings.summary.name : T.cards[item.id].title };
    if (item.kind === 'halflife') return { where, title: 'Half-life' };
    return { where, title: 'Where it came from' };
  }
  function renderItem(item, isNow) {
    shownItem = item;
    const st = stOf(item);
    const card = document.createElement('div');
    card.className = 'card' + (isNow ? ' focus' : '');
    card.dataset.key = item.key;
    const { where, title } = itemTitle(item);
    card.innerHTML = `<div class="card-where muted small">${esc(where)}</div><h3 class="card-label">${esc(title)}</h3>`;
    // once the run has reached its end, an answered item leads on to the next open one, or back to the summary
    const actions = document.createElement('div'); actions.className = 'after-actions';
    const refreshActions = () => {
      actions.replaceChildren();
      if (!item.needs || !st.done || !reachedEnd() || item.beat === run.beats[run.beats.length - 1]) return;
      const open = allItems().filter((it) => it.needs && it !== item && !(run.state.get(it.key) || {}).done);
      const target = open[0] || run.beats[run.beats.length - 1].items[0];
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn small-btn';
      b.textContent = open.length ? `Next open item (${open.length} left): ${itemTitle(target).where}: ${itemTitle(target).title}` : 'All done: back to the summary';
      b.addEventListener('click', () => { if (onGoto) onGoto(target); });
      actions.appendChild(b);
    };
    const changed = () => { refreshList(); refreshActions(); if (onChange) onChange(item, st); };
    let body;
    if (item.kind === 'reaction') body = reactionBody(item, mode, st, changed);
    else if (item.kind === 'card') body = cardBody(item, st, changed);
    else if (item.kind === 'halflife') body = halflifeBody(item, st, changed);
    else body = originBody(item, st, changed);
    card.appendChild(body);
    card.appendChild(actions);
    refreshActions();
    itemHost.replaceChildren(card);
    refreshList();
  }
  /** Called each frame with the director's item; switches the card unless the student is typing in it. */
  function follow(item) {
    if (!item) { if (shownItem && shownItem.beat !== director.current) { shownItem = null; itemHost.innerHTML = `<p class="muted">${esc(T.cards.elements_note)}</p>`; } return; }
    if (item === shownItem) { const c = itemHost.firstElementChild; if (c) c.classList.toggle('focus', true); return; }
    const c = itemHost.firstElementChild;
    if (c && shownItem && c.contains(document.activeElement) && !stOf(shownItem).done) { pending = item; return; }
    pending = null;
    renderItem(item, true);
    if (!userTook) showTab('eq');
  }
  document.addEventListener('focusout', () => setTimeout(() => { if (pending && !itemHost.contains(document.activeElement)) { const p = pending; pending = null; renderItem(p, p === director.item); } }, 0));

  function refreshList() {
    if (!run) return;
    const rows = [];
    for (const b of run.beats) {
      if (!b.items.length) continue;
      const items = b.items.map((it) => {
        const st = run.state.get(it.key);
        const done = st && st.done;
        const mark = it.needs ? (done ? (st.revealed ? 'shown' : 'done') : 'open') : (done ? 'read' : 'not yet');
        const { title } = itemTitle(it);
        return `<li><button type="button" class="itembtn${it === shownItem ? ' current' : ''}" data-key="${it.key}"><span class="st st-${mark.replace(' ', '')}">${mark}</span>${esc(title)}</button></li>`;
      }).join('');
      rows.push(`<li class="grp"><span class="grp-name">${esc(b.name)}</span><ul>${items}</ul></li>`);
    }
    listHost.innerHTML = `<ul class="itemlist">${rows.join('')}</ul>`;
  }
  listHost.addEventListener('click', (e) => {
    const btn = e.target.closest('.itembtn'); if (!btn) return;
    const item = allItems().find((it) => it.key === btn.dataset.key);
    if (item && onGoto) onGoto(item);
  });
  const allItems = () => run.beats.flatMap((b) => b.items);

  // ---- cards ----
  function cardBody(item, st, changed) {
    const wrap = document.createElement('div'); wrap.className = 'item-body';
    const c = T.cards[item.id];
    const star = run.star;
    if (item.id === 'summary') { wrap.innerHTML = summaryHTML(); bindSummary(wrap); }
    else {
      wrap.innerHTML = `<p>${fill(c.text, {}, { html: true })}</p>`;
      if (item.id === 'pressure') wrap.insertAdjacentHTML('beforeend', `<div class="formula">${tex(T.formulas.ideal_gas)}</div><p class="note">${fill(c.after, {}, { html: true })}</p>`);
      if (item.id === 'pauli') wrap.insertAdjacentHTML('beforeend', `<p class="note">${fill(c.after, {}, { html: true })}</p><p class="live">Limit: ${valueHTML(C.chandrasekhar_limit)}. This white dwarf: ${valueHTML(star.ending.remnant_mass)}.</p>`);
      if (item.id === 'iron_limit' && mode === 'genchem') {
        const h = document.createElement('div'); h.className = 'chart';
        h.innerHTML = `<h4 class="card-label">${esc(T.cards.iron_chart.title)}</h4><p class="note">${esc(T.cards.iron_chart.text)}</p>`;
        energyChart(h, star); wrap.appendChild(h);
      }
      if (item.id === 'lightcurve') { const h = document.createElement('div'); h.className = 'chart'; lightCurve(h); wrap.appendChild(h); }
      if (item.id === 'horizon') wrap.insertAdjacentHTML('beforeend', horizonHTML());
      if (item.id === 'neutronstar') wrap.insertAdjacentHTML('beforeend', `<p class="live">Mass: ${valueHTML(star.ending.remnant_mass)}. Radius: about ${valueHTML(C.neutron_star_radius)}.</p>`);
      if (item.id === 'clock') { wrap.insertAdjacentHTML('beforeend', `<div class="formula">${tex(T.formulas.clock)}</div>`); const h = document.createElement('div'); h.className = 'chart plot'; clockPlot(h); wrap.appendChild(h); }
    }
    if (!st.done || item.id === 'summary') { st.done = true; setTimeout(changed, 0); }
    return wrap;
  }
  function horizonHTML() {
    const star = run.star, M = star.ending.remnant_mass;
    const r = horizonKm(star);
    const G = C.gravitational_constant, c = C.speed_of_light, Ms = C.solar_mass;
    return `<div class="formula">${tex(T.formulas.horizon)}</div>
      <p class="live">M = ${valueHTML(M)} × ${sciHTML(Ms.value, 6)} kg = ${sciHTML(M.value * Ms.value, 4)} kg<br>
      r<sub>s</sub> = 2 × ${sciHTML(G.value, 5)} m<sup>3</sup> kg<sup>−1</sup> s<sup>−2</sup> × ${sciHTML(M.value * Ms.value, 4)} kg ÷ (${plain(c.value, 9)} m/s)<sup>2</sup> = ${plain(r * 1000, 4)} m = ${plain(r, 3)} km</p>
      <p class="note">Check: ${valueHTML(C.horizon_radius_per_solar_mass)} × ${plain(M.value)} = ${plain(C.horizon_radius_per_solar_mass.value * M.value, 3)} km.</p>`;
  }

  function halflifeBody(item, st, changed) {
    const q = T.halflife.questions.find((x) => x.id === item.id);
    const hl = C[q.half_life];
    const n = q.half_lives;
    const time = { value: +(hl.value * n).toFixed(6), unit: hl.unit, source: `${n} × ${q.half_life}`, status: hl.status };
    const ctx = { half_life: hl, time: valueText(time), n };
    let options, answer;
    if (q.ask === 'fraction') {
      options = [1, 2, 3, 4].map((k) => ({ html: `1/${2 ** k} of the sample`, right: k === n }));
      answer = `1/${2 ** n} of the sample`;
    } else {
      options = [1, 2, 3, 8].map((k) => ({ html: valueText({ value: +(hl.value * k).toFixed(6), unit: hl.unit }), right: k === n }));
      answer = valueText(time);
    }
    const why = fill(q.why, { ...ctx, answer });
    const body = choiceBody({ prompt: fill(q.text, ctx), options, why, wrong: 'Not quite.' }, st, changed);
    body.insertAdjacentHTML('afterbegin', `<div class="formula">${tex(T.formulas.halflife)}</div>`);
    return body;
  }
  function originBody(item, st, changed) {
    const q = T.origin_prompts.questions.find((x) => x.id === item.id);
    const e = BY_SYMBOL[q.element], o = ORIGIN_BY_Z[e.Z];
    const sources = o.sources.map((c) => ORIGIN.categories[c]);
    const options = Object.entries(ORIGIN.categories).filter(([k]) => k !== 'none').map(([k, name]) => ({ html: `<i class="sw" data-origin="${k}" aria-hidden="true"></i><b>${ORIGIN_STYLE[k].letter}</b> ${esc(name)}`, right: o.sources.includes(k) }));
    const draft = UNVERIFIED.has(ORIGIN._about.status) ? ' <span class="badge draft">Draft data</span>' : '';
    const body = choiceBody({ prompt: esc(q.text) + draft, options, why: fill(T.origin_prompts.right, { name: e.name.toLowerCase(), sources: sources.join('; ') }), wrong: fill(T.origin_prompts.wrong, { name: e.name.toLowerCase() }) }, st, changed);
    return body;
  }

  // ---- summary ----
  function summaryHTML() {
    const { made, released } = elementSets(run, run.beats.length);
    const madeSyms = [...made.keys()];
    const relSyms = [...released];
    const groups = new Map();
    for (const e of ORIGIN.elements) {
      if (made.has(e.symbol) || released.has(e.symbol)) continue;
      if (e.sources.length === 1 && e.sources[0] === 'none') continue;
      const k = e.sources[0];
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(e.symbol);
    }
    const chip = (s) => `<span class="chip-el" title="${esc(BY_SYMBOL[s].name)}">${s}</span>`;
    const draft = UNVERIFIED.has(ORIGIN._about.status) ? ' <span class="badge draft">Draft data</span>' : '';
    const open = allItems().filter((it) => it.needs && !(run.state.get(it.key) || {}).done);
    const openHTML = open.length ? `<div class="open"><p><b>${open.length} ${open.length === 1 ? 'item is' : 'items are'} still open.</b> Finish ${open.length === 1 ? 'it' : 'them'} to complete this star:</p><ul>${open.slice(0, 5).map((it) => `<li><button type="button" class="btn small-btn" data-goto="${it.key}">${esc(itemTitle(it).where)}: ${esc(itemTitle(it).title)}</button></li>`).join('')}</ul>${open.length > 5 ? `<p class="small muted">and ${open.length - 5} more, listed under “Everything in this run”.</p>` : ''}</div>` : '';
    return `<p>${esc(T.summary.made)}</p><p class="chips">${madeSyms.map(chip).join('')}</p>
      <p class="muted small">${esc(listWords(names(madeSyms)))}.</p>
      <p>${fill(T.summary.released, { category: esc(ORIGIN.categories[run.star.origin_category]) })}${draft}</p><p class="chips">${relSyms.map(chip).join('')}</p>
      <p>${esc(T.summary.cannot)}${draft}</p>
      ${[...groups.entries()].map(([k, syms]) => `<div class="grp-cannot"><span class="lg"><i class="sw" data-origin="${k}" aria-hidden="true"></i><b>${ORIGIN_STYLE[k].letter}</b> ${esc(ORIGIN.categories[k])}</span><p class="chips">${syms.map(chip).join('')}</p></div>`).join('')}
      <p class="muted small">${esc(T.summary.none_category)}</p>
      ${openHTML}<div id="finish-note"></div>`;
  }
  function bindSummary(wrap) {
    wrap.addEventListener('click', (e) => {
      const b = e.target.closest('[data-goto]'); if (!b) return;
      const item = allItems().find((it) => it.key === b.dataset.goto);
      if (item && onGoto) onGoto(item);
    });
  }

  // ---- the Star tab ----
  function renderStar(beat) {
    const star = run.star, host = $('star-info');
    const like = `${esc(star.label)}: ${esc(star.like)}`;
    if (beat.kind === 'stage') {
      const s = beat.stage, fuel = BY_SYMBOL[s.fuel];
      const K = C.keV_to_K.value, kev = s.core_temperature.value / K;
      const R = s.radius.value * C.solar_radius.value;
      host.innerHTML = `<div class="card focus-able" data-focus="stage">
        <div class="card-where muted small">${like}</div>
        <h3 class="card-label">${esc(beat.name)}</h3>
        <div class="rows">
          <div class="row"><span class="name">Fuel</span><span class="num">${esc(fuel.name)} (${fuel.symbol})</span></div>
          <div class="row"><span class="name">Products</span><span class="num">${esc(listWords(s.products.map((x) => BY_SYMBOL[x].name)))}</span></div>
          <div class="row"><span class="name">Core temperature</span><span class="num">${valueHTML(s.core_temperature)}</span></div>
          <div class="row"><span class="name">Time spent in this stage</span><span class="num">${valueHTML(s.duration)}</span></div>
          <div class="row"><span class="name">Radius of the star</span><span class="num">${valueHTML(s.radius)}</span></div>
          <div class="row"><span class="name">Surface temperature</span><span class="num">${valueHTML(s.surface_temperature)}</span></div>
          <div class="row"><span class="name">Scale of the view</span><span class="num" id="scale-text">…</span></div>
        </div>
        <p class="live">Radius: ${plain(s.radius.value)} × ${valueHTML(C.solar_radius)} = ${plain(R, 4)} km</p>
        ${mode === 'genchem' ? `<p class="live">Core temperature as an energy: ${plain(s.core_temperature.value, 3)} K ÷ ${valueHTML(C.keV_to_K)} = ${plain(kev, 3)} keV</p>` : ''}
        <p class="note">${esc(T.stages[s.id].remark)}${s.note ? ' ' + esc(s.note) : ''}</p>
      </div>`;
    } else {
      const e = star.ending;
      let extra = '';
      if (['whitedwarf', 'beyond', 'summary', 'nebula'].includes(beat.kind) && e.remnant === 'white dwarf') extra = `<div class="row"><span class="name">Radius</span><span class="num">${valueHTML(C.white_dwarf_radius)}</span></div><div class="row"><span class="name">Earth's radius, for size</span><span class="num">${valueHTML(C.earth_radius)}</span></div>`;
      if (e.remnant === 'neutron star' && ['neutronstar', 'beyond', 'summary'].includes(beat.kind)) extra = `<div class="row"><span class="name">Radius</span><span class="num">${valueHTML(C.neutron_star_radius)}</span></div>`;
      if (e.remnant === 'black hole' && ['blackhole', 'beyond', 'summary'].includes(beat.kind)) extra = `<div class="row"><span class="name">Horizon radius</span><span class="num">${plain(horizonKm(star), 3)} km</span></div>`;
      host.innerHTML = `<div class="card">
        <div class="card-where muted small">${like}</div>
        <h3 class="card-label">${esc(beat.name)}</h3>
        <div class="rows">
          <div class="row"><span class="name">Ending</span><span class="num">${esc(cap(e.event))}, leaving a ${esc(e.remnant)}${UNVERIFIED.has(e.status) && review() ? ` <span class="rv">${e.status}: ${esc(e.source)}</span>` : ''}</span></div>
          <div class="row"><span class="name">Mass of the remnant</span><span class="num">${valueHTML(e.remnant_mass)}</span></div>
          ${extra}
          <div class="row"><span class="name">Scale of the view</span><span class="num" id="scale-text">…</span></div>
        </div>
        ${e.remnant === 'black hole' && ['blackhole', 'beyond', 'summary'].includes(beat.kind) ? horizonHTML() : ''}
      </div>`;
      if (e.remnant !== 'white dwarf' && ['supernova', 'neutronstar', 'blackhole', 'beyond', 'summary'].includes(beat.kind)) {
        const h = document.createElement('div'); h.className = 'card';
        h.innerHTML = `<h3 class="card-label">${esc(T.cards.lightcurve.title)}</h3><p class="note">${fill(T.cards.lightcurve.text, {}, { html: true })}</p>`;
        const c = document.createElement('div'); c.className = 'chart'; lightCurve(c); h.appendChild(c);
        host.appendChild(h);
      }
      if (mode === 'genchem' && e.remnant === 'black hole' && ['blackhole', 'beyond', 'summary'].includes(beat.kind)) {
        const h = document.createElement('div'); h.className = 'card';
        h.innerHTML = `<h3 class="card-label">${esc(T.cards.clock.title)}</h3><p class="note">${esc(T.cards.clock.text)}</p><div class="formula">${tex(T.formulas.clock)}</div>`;
        const c = document.createElement('div'); c.className = 'chart plot'; clockPlot(c); h.appendChild(c);
        host.appendChild(h);
      }
    }
    $('scale-text').textContent = lastScale;
  }

  let lastScale = '…';
  function setScale(textLabel) {
    if (textLabel === lastScale) return;
    lastScale = textLabel;
    const el = $('scale-text'); if (el) el.textContent = textLabel;
  }

  function refreshTable() {
    const b = director.beat;
    const { made, released, fuel } = elementSets(run, b);
    periodic.set(made, released, fuel);
  }

  return {
    periodic, showTab, setScale,
    setRun(r, d) {
      run = r; director = d; shownItem = null; shownBeat = -1; pending = null;
      if (!run.state) run.state = new Map();
      itemHost.innerHTML = ''; refreshList();
    },
    /** Each frame. */
    update() {
      if (director.beat !== shownBeat) { shownBeat = director.beat; userTook = false; renderStar(director.current); refreshTable(); }
      follow(director.item);
    },
    beatChanged() { userTook = false; },
    /** Is the current item answered (or not one that needs an answer)? */
    currentDone() { const it = director.item; return !it || !it.needs || stOf(it).done; },
    focusAnswer() {
      showTab('eq');
      const input = itemHost.querySelector('input:not([readonly]), .opt:not([disabled])');
      if (input) input.focus();
    },
    showItem(item) { renderItem(item, item === director.item); showTab('eq'); },
    allDone() { return allItems().every((it) => !it.needs || stOf(it).done); },
    refreshSummary() { if (shownItem && shownItem.kind === 'card' && shownItem.id === 'summary') renderItem(shownItem, true); },
    get tab() { return current; },
  };
}
