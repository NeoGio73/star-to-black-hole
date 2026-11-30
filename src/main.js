// Boot, the start screen and its graphics check, the render loop, the transport, the labels and scale bar
// in the 3D view, captions and the text description of the view.
import * as THREE from 'three';
import { TIERS, ORDER, BENCH, ADAPT, webglAvailable, createRenderer } from './engine.js';
import { createScene } from './scene.js';
import { buildRun, Director, startPose, horizonKm } from './director.js';
import { createPanel } from './panel.js';
import { createTimeline } from './timeline.js';
import { createSound } from './audio.js';
import { createCode } from './codescreen.js';
import { createGenchem } from './genchem.js';
import { createPerf } from './perf.js';
import { createHR } from './hr.js';
import { blankQuestion } from './questions.js';
import {
  STARS, C, T, CONFIG, ORIGIN, MASSES, REACTIONS, BY_SYMBOL, fill, cap, esc, valueText, valueByRef, plain, nice, elementName, colorWord, setReview,
  UNVERIFIED, review, unitText, REQUIRED, whiteDwarfRadius, starRGB,
} from './data.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const MODES = Object.keys(CONFIG.modes);
let mode = MODES.includes(params.get('mode')) ? params.get('mode') : null;
let starId = STARS.some((s) => s.id === params.get('star')) ? params.get('star') : STARS[0].id;
setReview(params.get('review') === '1');
const reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', () => { if (director) director.reduceMotion = reduceMotion.matches; });
const listWords = (arr) => (arr.length < 2 ? arr.join('') : `${arr.slice(0, -1).join(', ')} and ${arr[arr.length - 1]}`);

// ---- storage: interface preferences and which stars are finished, nothing else ----
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable: memory only */ } },
};
const PREFS = 's2bh.prefs', PROGRESS = 's2bh.progress';
const prefs = Object.assign({ pause: true, sound: false, tier: 'auto' }, store.get(PREFS, {}));
const progress = Object.assign({ elements: [], nuclear: [], genchem: [] }, store.get(PROGRESS, {}));
const savePrefs = () => store.set(PREFS, prefs);
const saveProgress = () => store.set(PROGRESS, progress);

// ---- fonts: load every face now, so nothing is fetched after load ----
if (document.fonts && document.fonts.load) {
  for (const f of ['400 16px "Barlow Semi Condensed"', '500 16px "Barlow Semi Condensed"', '600 16px "Barlow Semi Condensed"', '400 16px "IBM Plex Mono"', '500 16px "IBM Plex Mono"', '16px KaTeX_Main', 'italic 16px KaTeX_Math', '16px KaTeX_Size1', '16px KaTeX_Size2']) document.fonts.load(f).catch(() => {});
}

// ---- title ----
document.title = CONFIG.title;
for (const el of document.querySelectorAll('[data-title]')) el.textContent = CONFIG.title;

if (!webglAvailable()) {
  document.body.classList.add('no-webgl');
  $('nowebgl').hidden = false;
  throw new Error('WebGL is not available');
}

const canvas = $('gl'), viewport = $('viewport');
const renderer = createRenderer(canvas);
const perfOn = params.get('perf') === '1';
renderer.info.autoReset = !perfOn;    // the device check counts every pass of a frame together
const view = createScene(renderer);
const camera = view.camera;

// ---- tiers ----
let tierKey = 'medium', auto = true, renderScale = 1;
function setTier(key) {
  tierKey = key; renderScale = TIERS[key].scale;
  view.setTier(TIERS[key]);
  applySize(); refreshTierButtons();
}
function applySize() {
  const w = Math.max(1, viewport.clientWidth), h = Math.max(1, viewport.clientHeight);
  const T0 = TIERS[tierKey];
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, T0.maxDpr) * renderScale);
  renderer.setSize(w, h, false);
  view.resize(w, h, renderer.getPixelRatio());
  camera.aspect = w / h;
  camera.fov = Math.max(40, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(26)) / camera.aspect)));
  camera.updateProjectionMatrix();
}
new ResizeObserver(() => applySize()).observe(viewport);

let statusText = '';
function refreshTierButtons() {
  for (const bar of document.querySelectorAll('.tierbar')) {
    if (!bar.childElementCount) {
      for (const k of ['auto', 'high', 'medium', 'low']) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'chip'; b.dataset.tier = k; b.textContent = k === 'auto' ? 'Auto' : TIERS[k].label;
        b.addEventListener('click', () => pickTier(k));
        bar.appendChild(b);
      }
    }
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tier === (auto ? 'auto' : tierKey))));
  }
  for (const el of document.querySelectorAll('.tier-status')) el.textContent = statusText;
}
function pickTier(k) {
  prefs.tier = k; savePrefs();
  if (k === 'auto') { auto = true; setTier('medium'); runBenchmark(false); return; }
  auto = false; setTier(k);
  statusText = `Graphics: ${TIERS[k].label} (chosen by hand)`; refreshTierButtons();
}

// ---- the start-screen check: about 90 frames at Medium, then High if fast or Low if slow ----
const frameTimes = [];
let benchmarking = false, benchMs = 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function measure(n) {
  frameTimes.length = 0; benchmarking = true;
  const t0 = performance.now();
  while (frameTimes.length < n) {
    if (performance.now() - t0 > BENCH.timeout) {
      // a slow device: judge it on the frames it managed, if there are enough of them
      benchmarking = false;
      if (frameTimes.length < 15) return null;
      break;
    }
    await sleep(50);
  }
  benchmarking = false;
  const s = [...frameTimes].sort((a, b) => a - b);
  return s[Math.floor(s.length * 0.5)] * 0.5 + (s.reduce((a, b) => a + b, 0) / s.length) * 0.5;
}
async function runBenchmark(first) {
  setStartEnabled(false);
  statusText = 'Checking graphics…'; refreshTierButtons();
  await sleep(first ? 700 : 300);
  let ms = await measure(BENCH.frames);
  if (ms !== null && auto) {
    if (ms < BENCH.fast) {
      setTier('high'); await sleep(600);
      const ms2 = await measure(BENCH.frames);
      if (ms2 === null || ms2 > BENCH.keepHigh) setTier('medium'); else ms = ms2;
    } else if (ms > BENCH.slow) {
      setTier('low'); await sleep(600);
      const ms2 = await measure(BENCH.frames);
      if (ms2 !== null) ms = ms2;
    }
  }
  benchMs = ms || 0;
  statusText = ms === null ? `Graphics: ${TIERS[tierKey].label} (could not measure the frame rate)` : `Graphics: ${TIERS[tierKey].label} (${Math.round(1000 / ms)} frames per second measured)`;
  refreshTierButtons();
  setStartEnabled(true);
}

// ---- the start screen ----
const startEl = $('start');
function buildStart() {
  const modesHost = $('start-modes');
  modesHost.innerHTML = MODES.map((m) => {
    const M = CONFIG.modes[m];
    const done = REQUIRED.filter((s) => progress[m].includes(s.id)).length;
    const pts = CONFIG.features.completion_code ? ` · ${M.extra_credit_points} ${M.extra_credit_points === 1 ? 'point' : 'points'} of extra credit` : '';
    return `<div class="mode-card${mode === m ? ' chosen' : ''}">
      <button type="button" class="btn mode-btn${!mode || mode === m ? ' primary' : ''}" data-mode="${m}" disabled><span class="mode-name">${esc(M.label)}</span><span class="mode-for">${esc(M.for)}</span></button>
      <p class="small muted">${done} of ${REQUIRED.length} stars finished${pts} · <a href="prelab/?mode=${m}">Pre-lab for this mode</a></p>
      ${code.enabled && code.allDone(m) ? `<button type="button" class="btn small-btn" data-code="${m}">Get your completion code</button>` : ''}
    </div>`;
  }).join('');
  modesHost.querySelectorAll('.mode-btn').forEach((b) => b.addEventListener('click', () => startRun(b.dataset.mode, starId)));
  modesHost.querySelectorAll('[data-code]').forEach((b) => b.addEventListener('click', () => code.open(b.dataset.code)));
  const starHost = $('start-stars');
  starHost.innerHTML = STARS.map((s) => `<button type="button" class="chip" data-star="${s.id}" aria-pressed="${s.id === starId}">${esc(s.label)} <small>${esc(s.like)}${s.optional ? ' · extra' : ''}</small></button>`).join('');
  starHost.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
    starId = b.dataset.star;
    starHost.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  }));
  $('start-prelab').href = mode ? `prelab/?mode=${mode}` : 'prelab/';
}
let startEnabled = false;
function setStartEnabled(on) {
  startEnabled = on;
  document.querySelectorAll('.mode-btn').forEach((b) => {
    b.disabled = !on;
    const name = b.querySelector('.mode-name');
    name.textContent = on ? CONFIG.modes[b.dataset.mode].label : 'Checking graphics…';
  });
  if (on && mode) { const b = document.querySelector(`.mode-btn[data-mode="${mode}"]`); if (b && startEl.contains(document.activeElement) === false) b.focus({ preventScroll: true }); }
}

// ---- a run ----
let run = null, director = null, panel = null, genchem = null, hr = null;
const timeline = createTimeline($('timeline'), { onPick: (i) => { director.goto(i, 0); director.playing = true; sync(); } });
const sound = createSound();
const code = createCode({ progress, store });

function startRun(m, sId) {
  mode = m; starId = sId;
  const url = new URL(location.href);
  url.searchParams.set('mode', mode); url.searchParams.set('star', starId);
  history.replaceState(null, '', url);
  run = buildRun(starId, mode);
  director = new Director(run);
  director.pauseAtEquations = prefs.pause;
  director.reduceMotion = reduceMotion.matches;
  director.onHold = onHold;
  director.onBeatChange = () => { if (panel) panel.beatChanged(); sound.beat(director.current.kind); };
  if (!panel) {
    panel = createPanel({ mode, onGoto: gotoItem, onChange: onItemChange, reachedEnd: () => !!run && maxBeat >= run.beats.length - 1 });
    if (mode === 'genchem') genchem = createGenchem({ host: $('panel-energy'), light: $('panel-light') });
    hr = createHR($('panel-hr'));
  }
  panel.setRun(run, director);
  if (genchem) genchem.setRun(run);
  hr.setRun(run);
  timeline.build(run);
  document.body.classList.remove('starting');
  startEl.hidden = true;
  $('mode-label').textContent = CONFIG.modes[mode].label;
  $('prelab-link').href = `prelab/?mode=${mode}`;
  document.querySelectorAll('#star-pick button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.star === starId)));
  maxBeat = 0; lastDesc = ''; lastCaption = ''; saidKey = '';
  director.playing = true;
  sync();
  applySize();
  $('btn-play').focus({ preventScroll: true });
}

let maxBeat = 0, syncedBeat = -1, lastInput = 'pointer';
window.addEventListener('keydown', () => { lastInput = 'key'; }, true);
window.addEventListener('pointerdown', () => { lastInput = 'pointer'; }, true);

function onHold(item) {
  sync();
  sound.hold();
  // keyboard users land in the answer box; pointer users are left where they are (no phone keyboard pops up)
  if (lastInput === 'key' && item.needs && (document.activeElement === $('btn-play') || document.activeElement === document.body)) {
    setTimeout(() => panel.focusAnswer(), 30);
  }
}
function onItemChange(item, st) {
  if (st.done && item.needs) {
    sound[st.revealed ? 'reveal' : 'right']();
    // keyboard users go on to Continue, or, once the run has reached its end, to the next open item
    if (director.held && director.item === item && lastInput === 'key') setTimeout(() => (document.querySelector('#eq-now .after-actions button') || $('btn-play')).focus({ preventScroll: true }), 60);
  } else if (item.needs && st.tries) sound.wrong();
  checkFinished();
  sync();
}
function gotoItem(item) { director.gotoItem(item); panel.showItem(item); sync(); }

function checkFinished() {
  if (!run) return;
  const sumIdx = run.beats.length - 1;
  if (maxBeat < sumIdx || !panel.allDone()) { code.note(run, false); return; }
  const list = progress[mode];
  if (!list.includes(starId)) { list.push(starId); saveProgress(); }
  code.note(run, true, mode);
}

// ---- transport ----
const btnPlay = $('btn-play');
const GOTO = ' <button type="button" class="linkbtn narrow-only" data-goto-now>Go to the card</button>';
const HELD = 'Paused on a new item. Work it in the panel card marked <b>Now</b>, then press <b>Continue</b>.' + GOTO;
const HELD_OPEN = 'Answer the card marked <b>Now</b> to go on. After three tries the worked answer is shown.' + GOTO;
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-goto-now]')) return;
  panel.showTab('eq');
  const card = document.querySelector('#eq-now .card');
  if (card) { card.scrollIntoView({ block: 'start', behavior: reduceMotion.matches ? 'auto' : 'smooth' }); const f = card.querySelector('input:not([readonly]), .opt:not([disabled])'); if (f) f.focus({ preventScroll: true }); }
});
let heldNudge = false;
function togglePlay() {
  if (!director) return;
  if (director.playing) { director.playing = false; sync(); return; }
  if (director.held && !panel.currentDone()) { heldNudge = true; panel.focusAnswer(); sync(); return; }
  heldNudge = false;
  if (director.p >= 1 && director.beat === run.beats.length - 1) return;
  director.held = false; director.playing = true; sync();
}
function step(dir) {
  if (!director) return;
  if (dir > 0) director.next(); else director.prev();
  director.playing = true; heldNudge = false; sync();
}
btnPlay.addEventListener('click', togglePlay);
$('btn-back').addEventListener('click', () => step(-1));
$('btn-fwd').addEventListener('click', () => step(1));
$('btn-prev-stage').addEventListener('click', () => step(-1));
$('btn-next-stage').addEventListener('click', () => step(1));
$('btn-cut').addEventListener('click', () => {
  if (!director) return;
  director.cutaway = !director.cutaway; sync();
});
function sync() {
  if (!director) return;
  const held = director.held && !director.playing;
  $('ico-play').toggleAttribute('hidden', director.playing); $('ico-pause').toggleAttribute('hidden', !director.playing);
  btnPlay.classList.toggle('held', held);
  btnPlay.setAttribute('aria-label', director.playing ? 'Pause' : held ? 'Continue' : 'Play');
  btnPlay.querySelector('.label').textContent = director.playing ? 'Pause' : held ? 'Continue' : 'Play';
  $('btn-cut').setAttribute('aria-pressed', String(director.cutaway));
  const b = director.current;
  $('beat-count').textContent = b.kind === 'stage' ? `Stage ${b.stageIndex + 1} of ${run.beats.filter((x) => x.kind === 'stage').length}` : 'The ending';
  $('beat-name').textContent = b.name;
  $('btn-holds').setAttribute('aria-pressed', String(director.pauseAtEquations));
}

// pause at each equation: on unless turned off; remembered in this browser
const btnHolds = $('btn-holds');
function syncHolds() {
  btnHolds.setAttribute('aria-pressed', String(prefs.pause));
  $('ico-hold-on').toggleAttribute('hidden', !prefs.pause); $('ico-hold-off').toggleAttribute('hidden', prefs.pause);
}
btnHolds.addEventListener('click', () => {
  prefs.pause = !prefs.pause; savePrefs(); syncHolds();
  if (director) director.pauseAtEquations = prefs.pause;
});
syncHolds();

// star picker in the top bar: starts a new run for that star in the same mode
// compact: the numbers after one label, so five stars fit one row; each button's name is the full label
$('star-pick').innerHTML = `<span class="star-pick-lbl" aria-hidden="true">Solar masses</span>` + STARS.map((s) => `<button type="button" class="chip" data-star="${s.id}" aria-pressed="false" aria-label="${esc(s.label)}" title="${esc(cap(s.label))}: ${esc(s.like)}">${plain(s.mass_solar)}</button>`).join('');
for (const b of document.querySelectorAll('#star-pick button')) {
  b.addEventListener('click', () => {
    if (!mode || (run && b.dataset.star === starId)) return;
    // answered work on an unfinished star would be lost: ask first
    const started = run && run.beats.flatMap((x) => x.items).some((it) => { const st = run.state.get(it.key) || {}; return it.needs && (st.done || st.tries); });
    if (started && !progress[mode].includes(starId) && !window.confirm('Start this star? Your answers for the current star are not kept.')) return;
    startRun(mode, b.dataset.star);
  });
}

// sound: off until turned on
const btnSound = $('btn-sound');
let soundNoteUntil = 0;
function syncSound() { btnSound.setAttribute('aria-pressed', String(prefs.sound)); btnSound.querySelector('span').textContent = prefs.sound ? 'Sound on' : 'Sound off'; }
btnSound.addEventListener('click', async () => {
  prefs.sound = !prefs.sound; savePrefs(); syncSound();
  if (prefs.sound) { await sound.enable(); soundNoteUntil = performance.now() + 7000; }
  sound.on = prefs.sound;
});
sound.on = false;
syncSound();
// the browser only allows sound after a click or key press, so a remembered "on" waits for the first one
window.addEventListener('pointerdown', () => { if (prefs.sound && !sound.ready) sound.enable().then(() => { sound.on = prefs.sound; }); }, { once: true });
window.addEventListener('keydown', () => { if (prefs.sound && !sound.ready) sound.enable().then(() => { sound.on = prefs.sound; }); }, { once: true });

// dialogs
// open at the top, with focus on the dialog's heading (not on its last link)
const openDialog = (d) => {
  if (d.showModal) d.showModal(); else d.setAttribute('open', '');
  const h = d.querySelector('h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  d.scrollTop = 0; const f = d.querySelector('form'); if (f) f.scrollTop = 0;
};
$('btn-about').addEventListener('click', () => openDialog($('about')));
$('btn-graphics').addEventListener('click', () => openDialog($('graphics')));
$('start-about').addEventListener('click', () => openDialog($('about')));
buildAbout();

document.addEventListener('keydown', (e) => {
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || !director || !startEl.hidden) return;
  const el = e.target;
  if (el.closest && el.closest('input, textarea, select, button, dialog, [role=tab], a, svg, .pt-grid')) return;
  if (e.key === ' ' || e.key === 'k') { togglePlay(); e.preventDefault(); }
  else if (e.key === 'n') step(1);
  else if (e.key === 'p') step(-1);
  else if (e.key === 'c') $('btn-cut').click();
});

// ---- "About this value" ----
const pop = $('val-pop');
let popFrom = null;
document.addEventListener('click', (e) => {
  const b = e.target.closest('.val');
  if (b) { openPop(b); e.preventDefault(); return; }
  if (!pop.hidden && !pop.contains(e.target)) closePop(false);
});
function openPop(btn) {
  const v = valueByRef(Number(btn.dataset.vref));
  if (!v) return;
  popFrom = btn;
  const statusWords = { sourced: 'sourced: taken from the source named', calculated: 'calculated from other values in the data', 'to-verify': 'to verify: a typical figure waiting for a check against its source', draft: 'draft: a placeholder or a first version, not yet checked' }[v.status] || v.status;
  pop.innerHTML = `<div class="pop-head"><b>About this value</b><button type="button" class="pop-close" aria-label="Close">×</button></div>
    <p class="pop-val">${btn.innerHTML.replace(/<span class="rv-mark".*?<\/span>/, '')}</p>
    <p><span class="muted">Source:</span> ${esc(v.source || 'not given')}</p>
    <p><span class="muted">Status:</span> ${esc(statusWords)}</p>${v.note ? `<p class="muted small">${esc(v.note)}</p>` : ''}`;
  pop.hidden = false;
  const r = btn.getBoundingClientRect(), pw = Math.min(340, window.innerWidth - 24);
  pop.style.width = `${pw}px`;
  pop.style.left = `${Math.max(12, Math.min(window.innerWidth - pw - 12, r.left))}px`;
  const below = r.bottom + 8 + pop.offsetHeight < window.innerHeight;
  pop.style.top = `${below ? r.bottom + 8 : Math.max(8, r.top - pop.offsetHeight - 8)}px`;
  pop.querySelector('.pop-close').addEventListener('click', () => closePop(true));
  pop.querySelector('.pop-close').focus();
}
function closePop(refocus) { pop.hidden = true; if (refocus && popFrom) popFrom.focus(); popFrom = null; }
pop.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); closePop(true); } });
window.addEventListener('scroll', () => { if (!pop.hidden) closePop(false); }, true);

// ---- looking around ----
const look = { yaw: 0, pitch: 0, zoom: 1 };
const pointers = new Map(); let pinch = 0;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const curLook = () => (director ? director.look : look);
viewport.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button, a, .hud-controls')) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  viewport.setPointerCapture(e.pointerId); viewport.classList.add('dragging');
  if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); }
});
viewport.addEventListener('pointermove', (e) => {
  const p = pointers.get(e.pointerId); if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
  const L = curLook();
  if (pointers.size === 1) { L.yaw = clamp(L.yaw - dx * 0.006, -3, 3); L.pitch = clamp(L.pitch + dy * 0.004, -0.8, 0.8); }
  else if (pointers.size === 2) {
    const [a, b] = [...pointers.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
    if (pinch > 0) L.zoom = clamp(L.zoom * (pinch / Math.max(d, 1)), 0.6, 1.8);
    pinch = d;
  }
});
const release = (e) => { pointers.delete(e.pointerId); pinch = 0; if (!pointers.size) viewport.classList.remove('dragging'); };
viewport.addEventListener('pointerup', release); viewport.addEventListener('pointercancel', release);
viewport.addEventListener('wheel', (e) => { if (!director) return; e.preventDefault(); const L = curLook(); L.zoom = clamp(L.zoom * Math.exp(e.deltaY * 0.0012), 0.6, 1.8); }, { passive: false });
viewport.addEventListener('dblclick', () => { const L = curLook(); L.yaw = 0; L.pitch = 0; L.zoom = 1; });

function placeCamera(L, time) {
  const drift = reduceMotion.matches ? 0 : Math.sin(time * 0.05) * 0.12;
  const az = Math.PI / 4 + L.yaw + drift, el = 0.32 + L.pitch, d = 5.2 * L.zoom;
  camera.position.set(Math.sin(az) * Math.cos(el) * d, Math.sin(el) * d, Math.cos(az) * Math.cos(el) * d);
  camera.lookAt(0, 0, 0);
}

// ---- overlays: scale bar, labels, badges, flash ----
const labelHost = $('labels'), badges = $('badges'), scalebar = $('scalebar'), flashEl = $('flash');
const tags = new Map();
const sunMarker = document.createElement('div');
sunMarker.className = 'sun-marker'; labelHost.appendChild(sunMarker);
// leader lines from each layer to its label, in one SVG over the view
const leaderSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
leaderSvg.setAttribute('class', 'leaders'); leaderSvg.setAttribute('aria-hidden', 'true');
$('labels').appendChild(leaderSvg);
let leaderKey = '';
function drawLeaders(list) {
  const key = list.map((l) => l.map((v) => v.toFixed(0)).join(',')).join(';');
  if (key === leaderKey) return;
  leaderKey = key;
  leaderSvg.innerHTML = list.map(([x1, y1, x2, y2]) => `<circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="2.6"/><polyline points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x2 - 10).toFixed(1)},${y2.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}"/>`).join('');
}
function tag(key, text) {
  let t = tags.get(key);
  if (!t) { t = document.createElement('div'); t.className = 'tag'; labelHost.appendChild(t); tags.set(key, t); t._text = ''; }
  if (t._text !== text) { t._text = text; t.textContent = text; t._w = 0; }
  t._used = true;
  return t;
}
const v3 = new THREE.Vector3();
function niceStep(x) {
  const e = Math.floor(Math.log10(x)), m = x / 10 ** e;
  return (m >= 5 ? 5 : m >= 2 ? 2 : 1) * 10 ** e;
}
let lastScaleLabel = '';
function overlays(o, w, h) {
  // scale bar: about 120 px, rounded to 1, 2 or 5 of a unit
  const ppu = view.pixelsPerUnit(h), kmPerPx = o.kmPerUnit / ppu;
  const Rsun = C.solar_radius.value;
  let km = kmPerPx * 120, label, sr = '';
  if (km >= Rsun) {
    const n = niceStep(km / Rsun); km = n * Rsun;
    label = `${plain(n)} ${n === 1 ? 'solar radius' : 'solar radii'}`; sr = ` (${nice(km)} km)`;
  } else { km = niceStep(km); label = `${nice(km)} km`; }
  const px = km / kmPerPx;
  scalebar.querySelector('.bar').style.width = `${px.toFixed(1)}px`;
  const full = label + sr;
  if (full !== lastScaleLabel) { lastScaleLabel = full; scalebar.querySelector('.lbl').textContent = full; if (panel) panel.setScale(`bar = ${full}`); }

  // badges
  const bs = [];
  if (o.zoom) {
    const f = o.zoom.factor, inward = f > 1, x = inward ? f : 1 / f;
    const fx = x >= 1e6 ? nice(Number(x.toPrecision(2))) : plain(Number(x.toPrecision(2)));
    bs.push(`<span class="badge zoom">${esc(fill(inward ? T.view.zoom_in : T.view.zoom_out, { factor: '×' + fx }))}</span>`);
  }
  if (o.notToScale) bs.push(`<span class="badge">${esc(T.view.not_to_scale)}</span>`);
  if (o.illustration) bs.push(`<span class="badge">${esc(T.view.illustration)}</span>`);
  if (performance.now() < soundNoteUntil) bs.push(`<span class="badge">${esc(T.view.sound_note)}</span>`);
  const bh = bs.join('');
  if (badges._html !== bh) { badges._html = bh; badges.innerHTML = bh; }

  const f = Math.round(o.flash * 100) / 100;
  if (flashEl._f !== f) { flashEl._f = f; flashEl.style.opacity = String(f); }

  // labels
  for (const t of tags.values()) { t._used = false; t._fixed = null; }
  const leaders = [];
  if (run && o.cut > 0.5 && o.layers && o.layers.length && o.starVisible) {
    // the layers' names in a column beside the star, outside in, each with a line to its layer
    const list = [];
    o.layers.forEach((l, i) => {
      if (l.outer < 0.02) return;
      const name = l.role === 'envelope' ? (l.fuel === 'He' ? T.view.layer_envelope_he : T.view.layer_envelope) : l.role === 'iron' ? T.view.layer_iron
        : fill(l.role === 'core' ? T.view.layer_core : T.view.layer_shell, { fuel: cap(elementName(l.fuel)) });
      const anchor = view.project(view.layerAnchor(i, l.inner, l.outer, v3), w, h);
      if (anchor) list.push({ key: 'layer' + i, name, anchor, order: l.role === 'iron' ? 1e3 : i });
    });
    list.sort((a, b) => a.order - b.order);
    const c = view.project(view.starCenter(v3), w, h);
    const rPx = (o.starRadius / o.kmPerUnit) * ppu;
    if (c && w >= 520) {
      const tagsNow = list.map((x) => { const t = tag(x.key, x.name); if (!t._w) { t._w = t.offsetWidth; t._h = t.offsetHeight; } return t; });
      const colW = Math.max(...tagsNow.map((t) => t._w));
      const rowH = (tagsNow[0] ? tagsNow[0]._h : 24) + 5;
      let x = c.x + rPx * 0.98 + 26;
      if (x + colW > w - 8) x = Math.max(8, w - colW - 8);
      let y = c.y - ((list.length - 1) * rowH) / 2;
      y = Math.max(52, Math.min(h - 70 - list.length * rowH, y));
      list.forEach((item, k) => {
        const t = tagsNow[k];
        t._fixed = { x, y: y + k * rowH };
        leaders.push([item.anchor.x, item.anchor.y, x, y + k * rowH + t._h / 2]);
      });
    } else {
      list.forEach((item) => { const t = tag(item.key, item.name); t._x = item.anchor.x; t._y = item.anchor.y; });
    }
  }
  drawLeaders(leaders);
  // the whole star, the cut one and the Sun: a label under each star, one above the Sun
  const L = o.layout;
  const below = (key, text, center, r) => {
    const p = view.project(center, w, h);
    if (!p) return;
    const t = tag(key, text);
    if (!t._w) { t._w = t.offsetWidth; t._h = t.offsetHeight; }
    t._fixed = { x: Math.max(6, Math.min(w - t._w - 6, p.x - t._w / 2)), y: Math.min(h - t._h - 60, p.y + r + 10) };
  };
  if (run && L && L.twin !== null && L.pairT > 0.6 && o.starVisible) {
    const r = (o.starRadius / o.kmPerUnit) * ppu;
    below('twin', T.view.whole_label, view.twinCenter(v3), r);
    below('cut', T.view.cut_label, view.starCenter(v3), r);
  }
  let marker = false;
  if (run && L && L.sun !== null && o.starVisible) {
    const p = view.project(view.sunCenter(v3), w, h);
    if (p) {
      const t = tag('sun', L.sunDraw ? T.view.sun_label : T.view.sun_tiny_label);
      t.classList.add('sun-tag');
      if (!t._w) { t._w = t.offsetWidth; t._h = t.offsetHeight; }
      const r = L.sunDraw ? L.sunR * ppu : 7;
      t._fixed = { x: Math.max(6, Math.min(w - t._w - 6, p.x - t._w / 2)), y: Math.max(56, p.y - r - 10 - t._h) };
      if (!L.sunDraw) { marker = true; sunMarker.style.transform = `translate(${(p.x - 7).toFixed(1)}px, ${(p.y - 7).toFixed(1)}px)`; }
    }
  }
  sunMarker.style.opacity = marker ? '1' : '0';
  if (o.earthLabel) {
    // the Earth sits to the viewer's right of the white dwarf
    v3.set(1, 0, 0).applyQuaternion(camera.quaternion).multiplyScalar(o.earthOffset / o.kmPerUnit);
    v3.addScaledVector(new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion), (o.earthRadius / o.kmPerUnit) * 1.25);
    const s = view.project(v3, w, h);
    if (s) { const t = tag('earth', T.view.earth_label); t._x = s.x; t._y = s.y - 6; }
  }
  if (o.remnant && o.remnantAlpha > 0.5 && run) {
    const name = o.remnant === 'wd' ? T.endings.whitedwarf.name : T.endings.neutronstar.name;
    v3.set(0, 1, 0).applyQuaternion(camera.quaternion).multiplyScalar((o.remnantRadius / o.kmPerUnit) * 1.6 + 0.12);
    const s = view.project(v3, w, h);
    if (s) { const t = tag('remnant', name); t._x = s.x; t._y = s.y - 6; }
  }
  // place, stacking labels that would overlap
  const boxes = [];
  for (const t of tags.values()) {
    if (!t._used || !t._fixed) continue;
    boxes.push({ x: t._fixed.x, y: t._fixed.y, w: t._w, h: t._h });
    t.style.transform = `translate(${t._fixed.x.toFixed(1)}px, ${t._fixed.y.toFixed(1)}px)`;
    t.style.opacity = '1';
  }
  const sorted = [...tags.values()].filter((t) => t._used && !t._fixed).sort((a, b) => a._y - b._y);
  for (const t of sorted) {
    if (!t._w) { t._w = t.offsetWidth; t._h = t.offsetHeight; }
    let x = t._x + 10, y = t._y - t._h / 2;
    x = Math.min(w - t._w - 6, Math.max(6, x));
    for (let k = 0; k < 6; k++) {
      const hit = boxes.find((bb) => x < bb.x + bb.w + 4 && x + t._w + 4 > bb.x && y < bb.y + bb.h + 2 && y + t._h + 2 > bb.y);
      if (!hit) break;
      y = hit.y + hit.h + 3;
    }
    boxes.push({ x, y, w: t._w, h: t._h });
    t.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    t.style.opacity = '1';
  }
  for (const t of tags.values()) if (!t._used) t.style.opacity = '0';
}

// ---- captions and the description of the view ----
let lastCaption = '', lastDesc = '', saidKey = '', descSince = 0;
const capEl = $('caption'), descEl = $('view-desc'), descVis = $('view-desc-visible');
function endCtx() {
  const s = run.star;
  return { remnant_mass: s.ending.remnant_mass, white_dwarf_radius: whiteDwarfRadius(s), horizon_radius: { value: Number(horizonKm(s).toPrecision(3)), unit: 'km', status: 'calculated' } };
}
function captionText() {
  const b = director.current;
  if (b.kind === 'stage') {
    const s = b.stage;
    if (director.captionPhase === 0) return fill(T.stage_caption, { stage: b.name, core_temperature: s.core_temperature, fuel: elementName(s.fuel), products: listWords(s.products.map(elementName)) });
    return `${fill(T.stage_duration, { duration: s.duration })} ${s.remark || T.stages[s.id].remark}${s.note ? ' ' + s.note : ''}`;
  }
  return fill(director.caption, endCtx());
}
function descText(o) {
  const b = director.current, s = run.star;
  const zoom = o.zoom ? ' ' + fill(o.zoom.factor > 1 ? T.view.zoom_in : T.view.zoom_out, { factor: '×' + plain(Number((o.zoom.factor > 1 ? o.zoom.factor : 1 / o.zoom.factor).toPrecision(2))) }) + '.' : '';
  let d;
  if (b.kind === 'stage' || b.kind === 'collapse') {
    const st = b.kind === 'stage' ? b.stage : run.lastStage.stage;
    d = fill(T.view.star, { mass: s.label, stage: b.kind === 'stage' ? b.name : T.endings.collapse.name, color: colorWord(st.surface_temperature.value), radius: st.radius });
    if (o.cut > 0.5) d += ' ' + fill(T.view.cutaway, { layers: o.layers.map((l) => (l.role === 'envelope' ? (l.fuel === 'He' ? T.view.layer_envelope_he : T.view.layer_envelope) : l.role === 'iron' ? T.view.layer_iron : fill(l.role === 'core' ? T.view.layer_core : T.view.layer_shell, { fuel: elementName(l.fuel) }))).join('; ') });
    if (b.kind === 'collapse') d += ' ' + T.view.collapse;
    if (o.layout && b.kind === 'stage') {
      if (o.layout.pairOn) d += ' ' + T.view.pair;
      if (o.layout.sunOn) d += ' ' + (st.radius.value < 1 ? T.view.sun_bigger : fill(o.layout.sunDraw ? T.view.sun : T.view.sun_tiny, { ratio: plain(st.radius.value) }));
    }
  } else d = fill(T.view[o.view] || T.view.summary, { ...endCtx(), remnant: s.ending.remnant });
  return `${d}${zoom} Scale bar: ${lastScaleLabel}.`;
}

// ---- the whole star beside the cut-open one, and the Sun at the same scale ----
// On a wide view with the cutaway on, a stage shows the whole star on the left and the same star cut open on
// the right, both drawn smaller so the layer labels still fit (the scale bar follows). The Sun is drawn to
// the left at the same scale, unless the star is about its size; when it would be under a few pixels, a ring
// marks where it would be. Everything here is placement: the sizes come from the data.
let pairT = 0;
const SUN_RGB = starRGB(C.sun_surface_temperature.value);
function layout(o, dt) {
  const b = director.current;
  if (b.kind !== 'stage' || !o.starVisible) { pairT = 0; return; }
  const w = viewport.clientWidth, h = viewport.clientHeight;
  const pairOn = o.cut > 0.5 && w >= 600 && w / h >= 1.1;
  const goal = pairOn ? 1 : 0;
  pairT = reduceMotion.matches ? goal : pairT + (goal - pairT) * Math.min(1, dt * 5);
  if (Math.abs(pairT - goal) < 0.003) pairT = goal;
  const ppu = view.pixelsPerUnit(h);
  const Rpx = (o.starRadius / o.kmPerUnit) * ppu;       // the star's radius on screen, as the director frames it
  const ratio = o.starRadius / C.solar_radius.value;    // the star's radius in solar radii
  const sunOn = ratio >= 2 || ratio < 0.9;          // not when the star is about the Sun's own size
  const gap = 18, MARK = 14;
  // one star, centred: smaller only if the Sun would not fit to its left
  const f1 = sunOn ? Math.min(1, (w / 2 - 10 - gap) / (Rpx * (1 + 2 / ratio))) : 1;
  const sun1 = -(Rpx * f1 + gap + Math.max(MARK, (2 * Rpx * f1) / ratio) / 2);
  // two stars side by side, the cut one on the right with room for its labels
  const SEP = 1.2;                                     // centre to centre, in star diameters
  const A = w - (w >= 520 ? 200 : 0) - 48;
  let D = sunOn ? (A - gap) / (1 + SEP + 1 / ratio) : A / (1 + SEP);
  if (sunOn && D / ratio < MARK) D = (A - gap - MARK) / (1 + SEP);
  D = Math.min(D, 2 * Rpx);
  const sunD = sunOn ? Math.max(MARK, D / ratio) : 0;
  const total = (sunOn ? sunD + gap : 0) + (1 + SEP) * D;
  const left = 28 + (A - total) / 2;
  const twinX = left + (sunOn ? sunD + gap : 0) + D / 2;
  const u = (x) => (x - w / 2) / ppu;
  const fP = D / (2 * Rpx);
  const lerpT = (a, c) => a + (c - a) * pairT;
  const f = lerpT(f1, fP);
  o.kmPerUnit /= f;
  const sunR = C.solar_radius.value / o.kmPerUnit;
  o.layout = {
    main: lerpT(0, u(twinX + SEP * D)),
    twin: pairT > 0.01 ? lerpT(0, u(twinX)) : null,
    sun: sunOn ? lerpT(sun1 / ppu, u(left + sunD / 2)) : null,
    sunR, sunDraw: 2 * sunR * ppu >= 3, sunRgb: SUN_RGB, pairOn, sunOn, pairT,
  };
}

// ---- render loop ----
let lastT = performance.now(), time = 0, fpsAcc = 0, fpsN = 0, fps = 60, lowFor = 0;
function adapt(dt) {
  fpsAcc += dt; fpsN++;
  if (fpsAcc > 0.5) { fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; }
  if (!auto || !director || !director.playing || benchmarking) { lowFor = 0; return; }
  if (fps < ADAPT.fps) lowFor += dt; else lowFor = 0;
  if (lowFor > ADAPT.seconds) {
    lowFor = 0;
    const T0 = TIERS[tierKey];
    if (renderScale - ADAPT.step >= T0.minScale - 1e-6) { renderScale -= ADAPT.step; applySize(); }
    else if (ORDER.indexOf(tierKey) > 0) { setTier(ORDER[ORDER.indexOf(tierKey) - 1]); statusText = `Graphics: ${TIERS[tierKey].label} (lowered automatically)`; refreshTierButtons(); }
  }
}
const sim = { freeze: false };
let poseOverride = null;    // the device check shows its own views for a moment
function tick(now) {
  requestAnimationFrame(tick);
  const raw = Math.max(0, (now - lastT) / 1000), dt = Math.min(0.1, raw); lastT = now;
  if (sim.freeze) return;
  if (benchmarking && !document.hidden && raw < 0.5) frameTimes.push(raw * 1000);
  time += dt * (reduceMotion.matches ? 0.35 : 1);
  if (!document.hidden && raw < 0.5) adapt(raw);
  let o;
  if (poseOverride) { o = poseOverride.frame(0); placeCamera(poseOverride.look, time); }
  else if (director) {
    o = director.frame(dt);
    if (director.beat > maxBeat) { maxBeat = director.beat; if (maxBeat === run.beats.length - 1) checkFinished(); }
    if (director.beat !== syncedBeat) { syncedBeat = director.beat; sync(); }
    placeCamera(director.look, time);
    layout(o, dt);
  } else { o = startPose(); placeCamera(look, time); }
  view.update(dt, time, o);
  if (perfOn) renderer.info.reset();
  view.render();
  const w = viewport.clientWidth, h = viewport.clientHeight;
  overlays(o, w, h);
  if (director) {
    panel.update();
    timeline.update(director.beat, director.p);
    const held = director.held && !director.playing;
    const cap0 = held ? (heldNudge && !panel.currentDone() ? HELD_OPEN : HELD) : captionText();
    if (cap0 !== lastCaption) { lastCaption = cap0; capEl.innerHTML = held ? cap0 : esc(cap0); }
    const d = poseOverride ? lastDesc : descText(o);
    if (d !== lastDesc) { lastDesc = d; descVis.textContent = d; descSince = now; }
    // the hidden copy is read out: once per beat (and when the cutaway is turned on or off), after the view
    // has settled, not at every step of a zoom
    const key = `${director.beat}|${director.cutaway}|${o.view || ''}`;
    if (key !== saidKey && !o.zoom && !poseOverride && now - descSince > 700) { saidKey = key; if (descEl.textContent !== d) descEl.textContent = d; }
    if (!director.playing && btnPlay.getAttribute('aria-label') === 'Pause') sync();
    sound.update(director.current.kind, director.p, director.playing, director.current.kind === 'stage' ? director.current.stage.id : null);
    if (genchem) genchem.update(director);
    if (panel.tab === 'hr' && !poseOverride) hr.update(o, director);
  } else {
    const d = `${T.view.start} Scale bar: ${lastScaleLabel}.`;
    if (d !== lastDesc) { lastDesc = d; $('start-desc').textContent = d; }
  }
}

// ---- go ----
buildStart();
document.body.classList.add('starting');
applySize();
const urlTier = params.get('tier');
if (TIERS[urlTier]) { auto = false; setTier(urlTier); statusText = `Graphics: ${TIERS[urlTier].label} (chosen in the address)`; }
else if (TIERS[prefs.tier]) { auto = false; setTier(prefs.tier); statusText = `Graphics: ${TIERS[prefs.tier].label} (chosen by hand)`; }
else setTier('medium');
refreshTierButtons();
requestAnimationFrame((t) => { lastT = t; tick(t); });
if (auto) runBenchmark(true); else setStartEnabled(true);
refreshTierButtons();

// ---- use without a connection: sw.js keeps the site's files once the page has been opened online ----
if ('serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) {
  const reg = () => navigator.serviceWorker.register('sw.js').catch(() => {});
  if (document.readyState === 'complete') reg(); else window.addEventListener('load', reg, { once: true });
}

// ---- the device check (?perf=1) ----
const perf = perfOn ? createPerf({
  renderer, title: CONFIG.title, tiers: TIERS,
  state: () => ({ tier: tierKey, auto, scale: renderScale, status: statusText, benchMs }),
  busy: () => benchmarking,
  begin() {
    const saved = { tier: tierKey, auto, scale: renderScale, playing: !!director && director.playing };
    auto = false;
    if (director) director.playing = false;
    return () => {
      setTier(saved.tier); renderScale = saved.scale; applySize();
      auto = saved.auto;
      if (director) { director.playing = saved.playing; sync(); }
      refreshTierButtons();
    };
  },
  setTier,
  pose(d) { poseOverride = d; },
  makePose(star, beat, p) {
    const d = new Director(buildRun(star, 'nuclear'));
    d.goto(typeof beat === 'number' ? beat : d.beats.findIndex((x) => x.kind === beat), p);
    d.playing = false;
    d.label = `${STARS.find((s) => s.id === star).label}: ${d.current.name}`;
    return d;
  },
}) : null;

function buildAbout() {
  const sources = new Set();
  const walk = (n) => {
    if (Array.isArray(n)) n.forEach(walk);
    else if (n && typeof n === 'object') { if (typeof n.source === 'string' && n.status) sources.add(n.source); for (const k in n) if (k !== 'source') walk(n[k]); }
  };
  walk(STARS); walk(C);
  $('about-list').innerHTML = T.about.map((s) => `<li>${esc(s)}</li>`).join('');
  $('about-sources').innerHTML = [...sources].sort().map((s) => `<li>${esc(s)}</li>`).join('')
    + `<li>Atomic masses: ${esc(MASSES._about.source)}</li><li>Origin of the elements: ${esc(ORIGIN._about.source)} ${esc(ORIGIN._about.license)}</li>`;
}

/** The answer to an item, for the automated tests. */
function answerOf(item) {
  if (!REACTIONS[item.id]) return null;
  const q = blankQuestion(item.id, mode);
  return q ? q.answer : null;
}

// automated tests and debugging
Object.defineProperties(sim, Object.getOwnPropertyDescriptors({ get director() { return director; }, get run() { return run; }, get panel() { return panel; }, setTier, TIERS, renderer, view, startRun, get tier() { return tierKey; }, get status() { return statusText; }, progress, answer: answerOf, perf }));
window.__sim = sim;
