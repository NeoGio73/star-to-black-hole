// Nuclear equations as accessible HTML: mass number as a superscript and atomic number as a subscript to
// the left of the symbol, the blank as a real labeled input, the two sums underneath, and three tries
// before the worked answer is shown. Elements mode gets a counting card instead.
import {
  REACTIONS, MASSES, C, T, BY_SYMBOL, BY_Z, fill, cap, esc, termName, termA, termZ, isNuclide, sideWords, sums, termMass,
  elementName, plain, sciHTML, valueHTML, minus,
} from './data.js';
import { formula } from './formulas.js';

export const MAX_TRIES = 3;
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
const zText = (t, z) => (('p' in t) && z > 0 ? `+${z}` : minus(z));

function symbolOf(t) {
  if ('p' in t) return T.particles[t.p].symbol;
  return t.s;
}

/** One term in nuclear notation. `hide` is 'A', 'Z' or 'symbol' for the blank. */
function termHTML(t, side, hide, inputId) {
  const A = termA(t), Z = termZ(t), sym = symbolOf(t);
  const coef = t.n > 1 ? `<span class="coef">${t.n}</span>` : '';
  const a = hide === 'A' ? `<input class="blank num" id="${inputId}" inputmode="numeric" autocomplete="off" aria-label="Mass number of the missing nucleus">` : `<span aria-hidden="true">${A}</span>`;
  const z = hide === 'Z' ? `<input class="blank num" id="${inputId}" inputmode="numeric" autocomplete="off" aria-label="Atomic number of the missing nucleus">` : `<span aria-hidden="true">${zText(t, Z)}</span>`;
  const s = hide === 'symbol' ? `<input class="blank sym" id="${inputId}" maxlength="3" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Symbol of the missing nucleus">` : `<span class="s" aria-hidden="true">${sym}</span>`;
  // what a screen reader hears: the name, unless the blank would give it away
  let label;
  if (hide) {
    const parts = ['missing nucleus'];
    if (hide !== 'A') parts.push(`mass number ${A}`);
    if (hide !== 'Z') parts.push(`atomic number ${Z}`);
    if (hide !== 'symbol') parts.push(`symbol ${sym}`);
    label = parts.join(', ');
  } else {
    label = `${t.n > 1 ? t.n + ' ' : ''}${termName(t, { side })}, mass number ${A}, atomic number ${minus(Z)}`;
  }
  const blankCls = hide ? ' has-blank' : '';
  return `<span class="term${blankCls}">${coef}<span class="nuc"${hide ? '' : ` role="img" aria-label="${esc(label)}"`}>${hide ? `<span class="sr-only">${esc(label)}:</span>` : ''}<span class="az"${hide ? '' : ' aria-hidden="true"'}>${a}${z}</span>${hide === 'symbol' ? s : `<span class="s"${hide ? '' : ' aria-hidden="true"'}>${sym}</span>`}</span></span>`;
}

/** The whole equation. */
export function equationHTML(r, blank, inputId) {
  const side = (name) => r[name].map((t, i) => termHTML(t, name, blank && blank.side === name && blank.index === i ? blank.hide : null, inputId)).join('<span class="op" role="img" aria-label="plus">+</span>');
  return `<div class="eq">${side('lhs')}<span class="op arrow" role="img" aria-label="yields">→</span>${side('rhs')}</div>`;
}

/** Live sums under the equation, for mass numbers and atomic numbers; guess fills the blank (or null). */
function checkHTML(r, blank, guess) {
  const row = (key, name) => {
    const side = (sideName) => {
      let total = 0, known = true;
      const parts = r[sideName].map((t, i) => {
        const isBlank = blank && blank.side === sideName && blank.index === i && blank.hide === key;
        let v = key === 'A' ? termA(t) : termZ(t);
        if (isBlank) {
          if (guess === null) { known = false; return t.n > 1 ? `${t.n} × ?` : '?'; }
          v = guess;
        }
        total += v * t.n;
        const vs = v < 0 ? `(${minus(v)})` : key === 'Z' && ('p' in t) && v > 0 ? `(+${v})` : String(v);
        return t.n > 1 ? `${t.n} × ${vs}` : vs;
      });
      return { text: parts.join(' + '), total: known ? total : null };
    };
    const l = side('lhs'), rr = side('rhs');
    const ready = l.total !== null && rr.total !== null;
    const state = !ready ? '' : l.total === rr.total ? `<span class="ok"><span class="sr-only">;</span> ${T.nuclear.balanced}</span>` : `<span class="no"><span class="sr-only">;</span> ${T.nuclear.not_balanced}</span>`;
    return `<div class="sumrow"><span class="lbl">${name}<span class="sr-only">:</span></span> <span class="vs">left</span> <span class="side">${l.text} = ${l.total === null ? '?' : minus(l.total)}<span class="sr-only">;</span></span> <span class="vs">right</span> <span class="side">${rr.text} = ${rr.total === null ? '?' : minus(rr.total)}</span>${state}<span class="sr-only">.</span></div>`;
  };
  return row('A', T.nuclear.check_A) + row('Z', T.nuclear.check_Z);
}
const termOf = (r, blank) => r[blank.side][blank.index];

// ---- energy (General Chemistry I) -----------------------------------------------------------------
export function energyHTML(r) {
  const before = r.lhs.reduce((s, t) => s + termMass(t), 0), after = r.rhs.reduce((s, t) => s + termMass(t), 0);
  const dm = before - after, q = dm * C.u_to_MeV.value;
  const kj = (q * C.MeV_to_J.value * C.avogadro.value) / 1000;
  const qObj = { value: r.q_MeV, unit: 'MeV', source: r.q_note, status: r.q_status };
  const kObj = { value: r.q_kJ_per_mol, unit: 'kJ/mol', source: r.q_note, status: r.q_status };
  const mT = (terms) => terms.filter((t) => !('p' in t)).map((t) => `${t.n > 1 ? t.n + ' × ' : ''}${massOf(t)} u`).join(' + ');
  return `<div class="energy">
    <div class="card-label">${T.equation_energy.title}: ${valueHTML(qObj, { sig: 4 })} = ${valueHTML(kObj, { sig: 4 })}</div>
    <div class="formula">${formula('q', false)}</div>
    <p class="live">${T.equation_energy.mass_line}: (${mT(r.lhs)}) − (${mT(r.rhs)}) = ${plain(dm, 6)} u<br>
    Q = ${plain(dm, 6)} u × ${plain(C.u_to_MeV.value, 9)} MeV/u = ${plain(q, 4)} MeV</p>
    <div class="formula">${formula('molar', false)}</div>
    <p class="live">${plain(q, 4)} MeV × ${sciHTML(C.MeV_to_J.value, 4)} J/MeV × ${sciHTML(C.avogadro.value, 4)} /mol ÷ 1000 J/kJ = ${sciHTML(kj, 4)} kJ/mol</p>
    <p class="note">${q < 0 ? T.equation_energy.absorb + ' ' + T.cards.endothermic : T.equation_energy.release} ${esc(r.q_note)}</p>
  </div>`;
}
function massOf(t) {
  return MASSES[t.s === 'n' ? 'n' : `${t.s}-${t.A}`].mass_u;
}

// ---- the item for one reaction --------------------------------------------------------------------
/**
 * Builds the card body for a reaction item. st holds { tries, done, revealed } and survives re-rendering.
 * onChange(st) is called whenever the item's state changes.
 */
export function reactionBody(item, mode, st, onChange) {
  const r = REACTIONS[item.id];
  const wrap = el('div', 'item-body');
  const note = r.note ? `<p class="note">${esc(r.note)}</p>` : '';
  if (!r.blank) {
    // a net equation: read it and check the sums
    wrap.innerHTML = `${mode === 'elements' ? `<p class="words">${cap(sideWords(r.lhs, 'lhs'))} make ${sideWords(r.rhs, 'rhs')}.</p>` : ''}${equationHTML(r, null)}<div class="check">${checkHTML(r, null, null)}</div><p class="note">${T.cards.net}</p>${note}${mode === 'genchem' ? energyHTML(r) : ''}`;
    if (!st.done) { st.done = true; onChange(st); }
    return wrap;
  }
  return mode === 'elements' ? countingBody(r, wrap, st, onChange, note) : blankBody(r, wrap, st, onChange, note, mode);
}

function feedbackEl() { const p = el('p', 'feedback'); p.setAttribute('aria-live', 'polite'); return p; }
function triesText(st) { return st.done ? '' : st.tries ? fill(T.tries.tries_left, { n: st.tries }) : ''; }

function blankBody(r, wrap, st, onChange, note, mode) {
  const b = r.blank, target = termOf(r, b);
  const id = `blank-${r.id}`;
  const answer = b.hide === 'A' ? target.A : b.hide === 'Z' ? target.Z : target.s;
  wrap.innerHTML = `<p class="prompt" id="${id}-prompt">${T.nuclear['prompt_' + b.hide]}</p>${equationHTML(r, b, id)}`;
  const check = el('div', 'check'); check.setAttribute('aria-live', 'off');
  const row = el('div', 'answer-row');
  const btn = el('button', 'btn primary', 'Check'); btn.type = 'button';
  row.appendChild(btn);
  const tries = el('span', 'tries muted small');
  row.appendChild(tries);
  const fb = feedbackEl();
  wrap.append(row, check, fb);
  const worked = el('div', 'worked'); wrap.appendChild(worked);
  if (note) wrap.insertAdjacentHTML('beforeend', note);
  const energy = el('div'); wrap.appendChild(energy);
  const input = wrap.querySelector('input');
  input.setAttribute('aria-describedby', `${id}-prompt`);

  const guessNum = () => { const v = input.value.trim().replace('−', '-'); return /^[+-]?\d+$/.test(v) ? parseInt(v, 10) : null; };
  const refreshCheck = () => {
    const g = b.hide === 'symbol' ? null : guessNum();
    check.innerHTML = checkHTML(r, b, g);
  };
  const workedText = () => {
    const sideTerms = r[b.side];
    const others = (key) => sideTerms.reduce((s, t, i) => s + (i === b.index ? 0 : (key === 'A' ? termA(t) : termZ(t)) * t.n), 0);
    const left = sums(b.side === 'rhs' ? r.lhs : r.rhs);
    if (b.hide === 'A') return fill(T.nuclear.worked_A, { left: left.a, others: others('A'), answer: target.A });
    if (b.hide === 'Z') return fill(T.nuclear.worked_Z, { left: minus(left.z), others: minus(others('Z')), answer: target.Z });
    return fill(T.nuclear.worked_symbol, { answer_z: target.Z, name: elementName(target.s), answer: target.s });
  };
  const finish = (revealed) => {
    st.done = true; st.revealed = revealed;
    input.value = String(answer); input.readOnly = true; btn.disabled = true;
    refreshCheck();
    worked.innerHTML = `<p class="live">${workedText()}</p>`;
    fb.innerHTML = revealed ? `<b class="no">${T.tries.revealed}</b>` : `<b class="ok">${T.tries.right}</b>`;
    if (mode === 'genchem') energy.innerHTML = energyHTML(r);
    tries.textContent = '';
    onChange(st);
  };
  const submit = () => {
    if (st.done) return;
    let g;
    if (b.hide === 'symbol') {
      const raw = input.value.trim();
      if (!raw) { fb.textContent = T.tries.empty; return; }
      g = raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
      if (g === answer) return finish(false);
      st.tries++;
      const e = BY_SYMBOL[g];
      fb.textContent = (e ? fill(T.nuclear.wrong_symbol, { guess: g, name: e.name, z: e.Z, needed: target.Z }) : fill(T.nuclear.unknown_symbol, { guess: raw })) + ' ' + T.tries.try_again;
    } else {
      g = guessNum();
      if (input.value.trim() === '') { fb.textContent = T.tries.empty; return; }
      if (g === null) { fb.textContent = T.tries.whole_number; return; }
      if (g === answer) return finish(false);
      st.tries++;
      const key = b.hide;
      const otherSide = sums(b.side === 'rhs' ? r.lhs : r.rhs);
      const thisSide = r[b.side].reduce((s, t, i) => s + (i === b.index ? g * t.n : (key === 'A' ? termA(t) : termZ(t)) * t.n), 0);
      const vals = { guess: minus(g), left: minus(key === 'A' ? otherSide.a : otherSide.z), right: minus(thisSide) };
      if (b.side === 'lhs') [vals.left, vals.right] = [vals.right, vals.left];
      fb.textContent = fill(T.nuclear['wrong_' + key], vals) + ' ' + T.tries.try_again;
    }
    if (st.tries >= MAX_TRIES) return finish(true);
    tries.textContent = triesText(st);
    onChange(st);
    input.select();
  };
  btn.addEventListener('click', submit);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
  input.addEventListener('input', refreshCheck);
  refreshCheck();
  tries.textContent = triesText(st);
  if (st.done) finish(st.revealed);
  return wrap;
}

/** Elements mode: words, the count of protons and neutrons before, and one question about the new nucleus. */
function countingBody(r, wrap, st, onChange, note) {
  const b = r.blank, target = termOf(r, b);
  const nuclides = (terms) => terms.filter((t) => 's' in t);
  const pCount = (terms) => nuclides(terms).map((t) => ({ n: t.n, z: t.Z, nn: t.A - t.Z }));
  const line = (parts, key) => {
    const list = parts.map((x) => (x.n > 1 ? `${x.n} × ${x[key]}` : `${x[key]}`));
    const total = parts.reduce((s, x) => s + x.n * x[key], 0);
    return `${list.join(' + ')} = ${total}`;
  };
  const before = pCount(r.lhs);
  const freeNeutron = target.s === 'n';
  const ask = freeNeutron ? 'free' : b.hide === 'A' ? 'neutrons' : 'protons';
  const nuclide = termName(target);
  const answer = ask === 'neutrons' ? target.A - target.Z : target.Z;
  const id = `count-${r.id}`;
  const q = freeNeutron ? T.elements.question_free_neutron : fill(T.elements['question_' + ask], { nuclide });
  wrap.innerHTML = `<p class="words">${cap(sideWords(r.lhs, 'lhs'))} make ${sideWords(r.rhs, 'rhs')}.</p>
    <div class="counts"><div class="count-head">${T.elements.before}</div>
      <div class="count-row"><span class="lbl">Protons</span><span>${line(before, 'z')} protons</span></div>
      <div class="count-row"><span class="lbl">Neutrons</span><span>${line(before, 'nn')} neutrons</span></div></div>
    <p class="prompt"><label for="${id}">${q}</label></p>`;
  const row = el('div', 'answer-row');
  row.innerHTML = `<input class="blank num wide" id="${id}" inputmode="numeric" autocomplete="off"><span class="unit">${ask === 'neutrons' ? 'neutrons' : 'protons'}</span>`;
  const btn = el('button', 'btn primary', 'Check'); btn.type = 'button';
  row.appendChild(btn);
  const tries = el('span', 'tries muted small'); row.appendChild(tries);
  const fb = feedbackEl();
  const worked = el('div', 'worked');
  wrap.append(row, fb, worked);
  if (note) wrap.insertAdjacentHTML('beforeend', note);
  const input = row.querySelector('input');

  const conversion = () => {
    const out = [];
    for (const t of r.rhs) if (t.p === 'positron') out.push(T.conversions.positron);
    for (const t of r.rhs) if (t.p === 'electron') out.push(T.conversions.electron_emitted);
    for (const t of r.lhs) if (t.p === 'electron') out.push(T.conversions.electron_captured);
    return [...new Set(out)].join(' ');
  };
  const workedText = () => {
    if (ask === 'free') return T.elements.worked_free_neutron;
    if (ask === 'neutrons') return fill(T.elements.worked_neutrons, { nuclide: cap(nuclide), a: target.A, z: target.Z, answer });
    const left = before.reduce((s, x) => s + x.n * x.z, 0);
    const others = r.rhs.reduce((s, t, i) => s + (i === b.index || !('s' in t) ? 0 : t.n * t.Z), 0);
    return fill(T.elements.worked_protons, { left, others, conversion: conversion(), answer, name: elementName(target.s) });
  };
  const after = () => {
    const parts = pCount(r.rhs);
    return `<div class="counts"><div class="count-head">${T.elements.after}</div>
      <div class="count-row"><span class="lbl">Protons</span><span>${line(parts, 'z')} protons</span></div>
      <div class="count-row"><span class="lbl">Neutrons</span><span>${line(parts, 'nn')} neutrons</span></div></div>${equationHTML(r, null)}`;
  };
  const finish = (revealed) => {
    st.done = true; st.revealed = revealed;
    input.value = String(answer); input.readOnly = true; btn.disabled = true;
    const right = ask === 'free' ? T.elements.right_free_neutron : ask === 'neutrons' ? fill(T.elements.right_neutrons, { a: target.A, z: target.Z, answer }) : fill(T.elements.right_protons, { answer, name: elementName(target.s) });
    fb.innerHTML = revealed ? `<b class="no">${T.tries.revealed}</b>` : `<b class="ok">${right}</b>`;
    worked.innerHTML = `${revealed ? `<p class="live">${workedText()}</p>` : ''}${after()}`;
    tries.textContent = '';
    onChange(st);
  };
  const submit = () => {
    if (st.done) return;
    const v = input.value.trim();
    if (!v) { fb.textContent = T.tries.empty; return; }
    if (!/^\d+$/.test(v)) { fb.textContent = T.tries.whole_number; return; }
    const g = parseInt(v, 10);
    if (g === answer) return finish(false);
    st.tries++;
    const hint = ask === 'neutrons' ? T.elements.hint_neutrons : fill(T.elements.hint_protons, { conversion: conversion() });
    fb.textContent = `${T.tries.try_again} ${ask === 'free' ? '' : hint}`.trim();
    if (st.tries >= MAX_TRIES) return finish(true);
    tries.textContent = triesText(st);
    onChange(st);
    input.select();
  };
  btn.addEventListener('click', submit);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
  tries.textContent = triesText(st);
  if (st.done) finish(st.revealed);
  return wrap;
}

/** A multiple-choice question: options [{ html, right }], three wrong picks show the answer. */
export function choiceBody({ prompt, options, why, wrong }, st, onChange) {
  const wrap = el('div', 'item-body');
  const pid = `q-${Math.random().toString(36).slice(2, 8)}`;
  wrap.innerHTML = `<p class="prompt" id="${pid}">${prompt}</p>`;
  const group = el('div', 'options'); group.setAttribute('role', 'group'); group.setAttribute('aria-labelledby', pid);
  const fb = feedbackEl();
  const tries = el('p', 'tries muted small');
  st.order = st.order || options.map((_, i) => i).sort(() => Math.random() - 0.5);
  const buttons = st.order.map((i) => {
    const o = options[i];
    const btn = el('button', 'opt', o.html); btn.type = 'button'; btn.setAttribute('aria-pressed', 'false');
    btn._right = !!o.right;   // for the automated tests; not in the markup
    btn.addEventListener('click', () => {
      if (st.done) return;
      if (o.right) return finish(false, btn);
      st.tries++; btn.disabled = true; btn.dataset.state = 'wrong'; btn.setAttribute('aria-pressed', 'true');
      st.wrongs = [...(st.wrongs || []), i];
      fb.innerHTML = `<b class="no">${typeof wrong === 'function' ? wrong(o) : wrong}</b> ${T.tries.try_again}`;
      if (st.tries >= MAX_TRIES) return finish(true);
      tries.textContent = fill(T.tries.tries_left, { n: st.tries });
      onChange(st);
    });
    group.appendChild(btn);
    return { btn, o, i };
  });
  function finish(revealed, picked) {
    st.done = true; st.revealed = revealed;
    for (const x of buttons) {
      x.btn.disabled = true;
      if (x.o.right) { x.btn.dataset.state = 'right'; x.btn.setAttribute('aria-pressed', picked ? 'true' : 'false'); }
    }
    fb.innerHTML = `${revealed ? `<b class="no">${T.tries.revealed}</b>` : `<b class="ok">${T.tries.right}</b>`} ${why}`;
    tries.textContent = '';
    onChange(st);
  }
  wrap.append(group, fb, tries);
  if (st.wrongs) for (const x of buttons) if (st.wrongs.includes(x.i)) { x.btn.disabled = true; x.btn.dataset.state = 'wrong'; }
  if (st.done) finish(st.revealed, null);
  else if (st.tries) tries.textContent = fill(T.tries.tries_left, { n: st.tries });
  return wrap;
}
