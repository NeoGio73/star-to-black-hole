// The device check, opened with ?perf=1 in the address. It shows how fast this device draws the 3D view,
// what the browser reports about the graphics chip and screen, and can time every graphics setting over
// the same four views. The report stays on the screen and on the clipboard; nothing is sent anywhere.

const VIEWS = [
  // star, beat (index, or the kind of an ending), how far into it
  ['m25', 5, 0.6],
  ['m15', 'supernova', 0.3],
  ['m1', 'nebula', 0.5],
  ['m25', 'blackhole', 0.6],
];
const TEST_TIERS = ['low', 'medium', 'high'];

const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : NaN; };
const pct = (a, q) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * q))] : NaN; };
const ms1 = (x) => (Number.isFinite(x) ? x.toFixed(1) : '–');
const fpsOf = (ms) => (Number.isFinite(ms) && ms > 0 ? Math.round(1000 / ms) : '–');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/**
 * api: renderer, title, tiers (the TIERS table), state() → { tier, auto, scale, status, benchMs },
 * busy() → true while the start-screen check runs, begin() → a function that puts everything back,
 * setTier(key), pose(director or null), makePose(star, beat, p) → a director at that moment.
 */
export function createPerf(api) {
  const { renderer } = api;
  const gl = renderer.getContext();
  let gpu = '', vendor = '';
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    gpu = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    vendor = String(gl.getParameter(ext ? ext.UNMASKED_VENDOR_WEBGL : gl.VENDOR));
  } catch (e) { gpu = 'not reported'; }
  const caps = renderer.capabilities;

  // frame times, from the browser's own frame clock
  const recent = [];
  let last = 0, sampler = null;
  const loop = (now) => {
    requestAnimationFrame(loop);
    if (last && !document.hidden) {
      const d = now - last;
      if (d < 500) { recent.push(d); if (recent.length > 120) recent.shift(); if (sampler) sampler(d); }
    }
    last = now;
  };
  requestAnimationFrame(loop);

  // the panel
  const el = document.createElement('section');
  el.className = 'perf';
  el.setAttribute('aria-labelledby', 'perf-title');
  el.innerHTML = `
    <div class="perf-head">
      <h2 id="perf-title">Device check</h2>
      <button type="button" class="chip" id="perf-fold" aria-expanded="true" aria-controls="perf-body">Hide</button>
    </div>
    <div id="perf-body">
      <p class="small muted">For checking the tool on a real device. Nothing here is sent anywhere.</p>
      <dl class="perf-live" id="perf-live"></dl>
      <div class="perf-actions">
        <button type="button" class="btn" id="perf-test">Time each graphics setting</button>
        <button type="button" class="btn" id="perf-copy">Copy the report</button>
      </div>
      <p class="small" id="perf-status" role="status"></p>
      <div id="perf-results"></div>
      <details class="small"><summary>Report text</summary><textarea id="perf-text" readonly rows="10" aria-label="Report text"></textarea></details>
    </div>`;
  document.body.appendChild(el);
  const $ = (id) => el.querySelector('#' + id);
  const fold = $('perf-fold'), body = $('perf-body');
  fold.addEventListener('click', () => {
    const open = body.hidden;
    body.hidden = !open; fold.textContent = open ? 'Hide' : 'Show';
    fold.setAttribute('aria-expanded', String(open));
  });

  let results = null;     // { [tier]: { [view label]: { med, p95, n } } }
  let labels = [];

  function live() {
    const s = api.state();
    const cv = renderer.domElement;
    const info = renderer.info.render;
    const med = median(recent), p95 = pct(recent, 0.95);
    return [
      ['Frame rate', `${fpsOf(recent.length ? recent.reduce((a, b) => a + b, 0) / recent.length : NaN)} frames per second`],
      ['Frame time', `median ${ms1(med)} ms · slowest 5 %: ${ms1(p95)} ms`],
      ['Graphics', `${api.tiers[s.tier].label}${s.auto ? ' (Auto)' : ''} · render scale ${s.scale.toFixed(2)}`],
      ['Drawn', `${cv.width} × ${cv.height} pixels for a ${cv.clientWidth} × ${cv.clientHeight} view · device pixel ratio ${window.devicePixelRatio || 1}`],
      ['Per frame', `${info.calls} draw calls · ${info.triangles.toLocaleString('en-US')} triangles · ${info.points.toLocaleString('en-US')} points`],
      ['Start check', s.benchMs ? `${ms1(s.benchMs)} ms per frame (${fpsOf(s.benchMs)} frames per second)` : 'not run (setting chosen by hand or in the address)'],
      ['Graphics chip', `${gpu}${vendor && !gpu.includes(vendor) ? ` (${vendor})` : ''}`],
      ['WebGL', `${caps.isWebGL2 ? '2' : '1'} · largest texture ${caps.maxTextureSize} pixels · shader precision ${caps.precision}`],
      ['Device', `${navigator.hardwareConcurrency || '?'} processor threads · ${navigator.deviceMemory ? navigator.deviceMemory + ' GB memory' : 'memory not reported'} · screen ${screen.width} × ${screen.height}`],
    ];
  }
  function showLive() {
    if (body.hidden) return;
    $('perf-live').innerHTML = live().map(([k, v]) => `<dt>${escH(k)}</dt><dd>${escH(v)}</dd>`).join('');
  }
  setInterval(showLive, 500);
  showLive();

  function resultsTable() {
    if (!results) return '';
    const head = `<tr><th scope="col">View</th>${TEST_TIERS.map((t) => `<th scope="col">${escH(api.tiers[t].label)}</th>`).join('')}</tr>`;
    const rows = labels.map((lb) => `<tr><th scope="row">${escH(lb)}</th>${TEST_TIERS.map((t) => {
      const r = results[t] && results[t][lb];
      return `<td>${r ? `${ms1(r.med)} ms <span class="muted">(${fpsOf(r.med)} per second)</span>` : '–'}</td>`;
    }).join('')}</tr>`).join('');
    return `<table class="perf-table"><caption class="small">Median time per frame in each view</caption><thead>${head}</thead><tbody>${rows}</tbody></table>
      <p class="small muted">A display that refreshes 60 times a second never shows a frame faster than 16.7 ms, so a setting at that figure has time to spare. The tool lowers its setting by itself in Auto when it stays below 30 frames per second.</p>`;
  }

  function reportText() {
    const s = api.state();
    const lines = [`${api.title}: device check, ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC`, location.href, navigator.userAgent, ''];
    for (const [k, v] of live()) lines.push(`${k}: ${v}`);
    if (results) {
      lines.push('', 'Median time per frame (frames per second)');
      lines.push(['View'.padEnd(34), ...TEST_TIERS.map((t) => api.tiers[t].label.padEnd(16))].join(''));
      for (const lb of labels) lines.push([lb.padEnd(34), ...TEST_TIERS.map((t) => { const r = results[t] && results[t][lb]; return (r ? `${ms1(r.med)} ms (${fpsOf(r.med)})` : '–').padEnd(16); })].join(''));
      lines.push(`Afterwards: ${api.tiers[s.tier].label}${s.auto ? ' (Auto)' : ''}`);
    }
    return lines.join('\n');
  }

  // time n frames, or as many as fit in the time limit
  function sample(n, limit) {
    return new Promise((done) => {
      const got = [];
      const t0 = performance.now();
      const finish = () => { sampler = null; clearTimeout(timer); done(got); };
      const timer = setTimeout(finish, limit);
      sampler = (d) => { if (performance.now() - t0 > 0) got.push(d); if (got.length >= n) finish(); };
    });
  }

  let testing = false;
  async function runTest(opt = {}) {
    if (testing || api.busy()) return null;
    const frames = opt.frames || 60, settle = opt.settle || 500, limit = opt.limit || 6000;
    testing = true;
    const btn = $('perf-test'), status = $('perf-status');
    btn.disabled = true;
    results = {};
    const restore = api.begin();
    const poses = VIEWS.map(([star, beat, p]) => api.makePose(star, beat, p));
    labels = poses.map((d) => d.label);
    let k = 0;
    try {
      for (const t of TEST_TIERS) {
        api.setTier(t);
        results[t] = {};
        for (let i = 0; i < poses.length; i++) {
          k++;
          status.textContent = `Timing ${api.tiers[t].label}: ${labels[i]} (${k} of ${TEST_TIERS.length * poses.length})…`;
          api.pose(poses[i]);
          await sleep(i === 0 ? settle * 2 : settle);    // the first view after a change also builds the new shaders
          const got = await sample(frames, limit);
          results[t][labels[i]] = { med: median(got), p95: pct(got, 0.95), n: got.length };
        }
      }
    } finally {
      api.pose(null);
      restore();
      testing = false;
      btn.disabled = false;
    }
    $('perf-results').innerHTML = resultsTable();
    $('perf-text').value = reportText();
    status.textContent = 'Done. The table is below; the setting is back to what it was.';
    return results;
  }
  $('perf-test').addEventListener('click', () => runTest());

  $('perf-copy').addEventListener('click', async () => {
    const text = reportText();
    const ta = $('perf-text');
    ta.value = text;
    const status = $('perf-status');
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Copied. Paste it into an email or a document.';
    } catch (e) {
      ta.closest('details').open = true; ta.focus(); ta.select();
      status.textContent = 'This browser would not copy it. The text below is selected: copy it with the keyboard or the menu.';
    }
  });

  return { runTest, reportText, get results() { return results; } };
}
