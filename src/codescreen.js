// The completion code, with the owner's existing scheme (src/code.js, copied unchanged). It is offered only
// when every star the code needs (all but the optional ones) is finished in the current mode. The username is used in memory only: it is never
// stored or sent.
import { certCode, dayKey, normalizeUser } from './code.js';
import { CONFIG, REQUIRED, esc } from './data.js';

const $ = (id) => document.getElementById(id);

export function createCode({ progress }) {
  const on = !!CONFIG.features.completion_code;
  const dlg = $('codedlg');
  let currentMode = null;

  function open(mode) {
    if (!on) return;
    currentMode = mode;
    const M = CONFIG.modes[mode];
    const pts = M.extra_credit_points;
    dlg.innerHTML = `<div class="dlg">
      <div class="eyebrow accent">${esc(M.label)}</div>
      <h2 id="code-title">Completion code</h2>
      <p>You finished all ${REQUIRED.length} stars in this mode: ${pts} ${pts === 1 ? 'point' : 'points'} of extra credit.</p>
      <label for="code-user">Your course username (the one you sign in with, not your email):</label>
      <div class="answer-row"><input id="code-user" class="blank wide code-user" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" class="btn primary" id="code-go">Show my code</button></div>
      <p id="code-err" class="no" aria-live="polite"></p>
      <div id="code-out" hidden aria-live="polite">
        <p>Your code for <b id="code-name"></b>:</p>
        <p class="code-val" id="code-val"></p>
        <p class="muted" id="code-meta"></p>
        <p>Enter your course username and this code in the course assignment.</p>
      </div>
      ${CONFIG.features.code_registered ? '' : '<p class="warnbox">This tool’s code is not registered in the instructor’s checker yet.</p>'}
      <p class="small muted">Your username is used only to make the code on this page. It is not saved or sent anywhere.</p>
      <button type="button" class="btn" id="code-close">Close</button>
    </div>`;
    const input = $('code-user');
    const show = () => {
      const raw = input.value.trim();
      const user = normalizeUser(raw);
      if (user.length < 2) { $('code-err').textContent = 'Type your course username first.'; $('code-out').hidden = true; return; }
      $('code-err').textContent = '';
      const day = dayKey(new Date());
      $('code-val').textContent = certCode(M.code_prefix, M.code_secret, user, pts, day);
      $('code-name').textContent = user;
      $('code-meta').textContent = `${pts} ${pts === 1 ? 'point' : 'points'} · ${day}`;
      $('code-out').hidden = false;
    };
    $('code-go').addEventListener('click', show);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); show(); } });
    $('code-close').addEventListener('click', () => dlg.close());
    // the username leaves memory with the dialog
    dlg.addEventListener('close', () => { dlg.innerHTML = ''; }, { once: true });
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    input.focus();
  }

  return {
    enabled: on,
    open,
    allDone: (mode) => REQUIRED.every((s) => progress[mode].includes(s.id)),
    /** The note at the end of the summary: finished or not, and the code button once every needed star is done. */
    note(run, finished, mode) {
      const el = $('finish-note');
      if (!el) return;
      if (!finished) { el.innerHTML = ''; return; }
      const n = REQUIRED.filter((s) => progress[mode].includes(s.id)).length;
      const all = n === REQUIRED.length;
      const extra = run.star.optional ? ' This is an extra star: the completion code does not need it.' : '';
      el.innerHTML = `<p><b class="ok">This star is finished in this mode.</b>${extra} Stars finished in this mode${extra ? ' that the code needs' : ''}: ${n} of ${REQUIRED.length}.</p>
        ${all && on ? '<button type="button" class="btn primary" id="btn-code">Get your completion code</button>' : ''}
        ${!all ? `<p class="small muted">Pick another star in the top bar to go on.</p>` : ''}`;
      const b = $('btn-code');
      if (b) b.addEventListener('click', () => open(mode));
    },
  };
}
