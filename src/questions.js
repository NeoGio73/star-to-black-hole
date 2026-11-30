// The questions the tool asks, as plain data with their answers. The panel draws them; the worksheets and
// the answer key print them (tools/build-worksheet.mjs), so all three always ask the same thing.
import { T, C, REACTIONS, BY_SYMBOL, ORIGIN, ORIGIN_BY_Z, fill, valueText, termName } from './data.js';

/** The blank of an equation: the question in this mode, and its answer. */
export function blankQuestion(id, mode) {
  const r = REACTIONS[id], b = r.blank;
  if (!b) return null;
  const t = r[b.side][b.index];
  if (mode === 'elements') {
    const ask = t.s === 'n' ? 'free' : b.hide === 'A' ? 'neutrons' : 'protons';
    const nuclide = termName(t);
    const prompt = ask === 'free' ? T.elements.question_free_neutron : fill(T.elements['question_' + ask], { nuclide });
    return { ask, nuclide, prompt, answer: ask === 'neutrons' ? t.A - t.Z : t.Z, unit: ask === 'neutrons' ? 'neutrons' : 'protons', target: t };
  }
  return { ask: b.hide, prompt: T.nuclear['prompt_' + b.hide], answer: b.hide === 'A' ? t.A : b.hide === 'Z' ? t.Z : t.s, target: t };
}

/** A half-life question: its prompt, four options (one right), the answer and why. */
export function halflifeQuestion(id) {
  const q = T.halflife.questions.find((x) => x.id === id);
  const hl = C[q.half_life];
  const n = q.half_lives;
  const time = { value: +(hl.value * n).toFixed(6), unit: hl.unit, source: `${n} × ${q.half_life}`, status: hl.status };
  const ctx = { half_life: hl, time: valueText(time), n };
  let options, answer;
  if (q.ask === 'fraction') {
    options = [1, 2, 3, 4].map((k) => ({ text: `1/${2 ** k} of the sample`, right: k === n }));
    answer = `1/${2 ** n} of the sample`;
  } else {
    options = [1, 2, 3, 8].map((k) => ({ text: valueText({ value: +(hl.value * k).toFixed(6), unit: hl.unit }), right: k === n }));
    answer = valueText(time);
  }
  return { id, prompt: fill(q.text, ctx), options, answer, why: fill(q.why, { ...ctx, answer }) };
}

/** An origin question: the element and every origin category as an option. The main source is right, and so
 *  is any other with at least the share the data sets (ORIGIN._about.accept_share); a smaller share is not. */
export function originQuestion(id) {
  const q = T.origin_prompts.questions.find((x) => x.id === id);
  const e = BY_SYMBOL[q.element], o = ORIGIN_BY_Z[e.Z];
  const sources = o.sources.map((c) => ORIGIN.categories[c]);
  const min = ORIGIN._about.accept_share || 0;
  const ok = (k) => o.sources[0] === k || (o.sources.includes(k) && (!o.shares || (o.shares[k] || 0) >= min));
  const options = Object.entries(ORIGIN.categories).filter(([k]) => k !== 'none').map(([key, name]) => ({ key, name, right: ok(key) }));
  const accepted = options.filter((x) => x.right).map((x) => x.name);
  return {
    id, element: e, prompt: q.text, options, sources, accepted,
    right: fill(T.origin_prompts.right, { name: e.name.toLowerCase(), sources: sources.join('; ') }),
    wrong: fill(T.origin_prompts.wrong, { name: e.name.toLowerCase() }),
  };
}
