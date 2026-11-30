// Sound, made in the browser with the Web Audio API, as in the earlier lab: no recorded audio. A low hum that
// rises stage by stage as the core gets hotter and burns faster, wind for the drifting shell, a deep boom for
// the supernova, and short tones for a new equation, a right answer, a wrong one and a shown answer.
// Space carries no sound; the tool says so when sound is turned on. Off until the student turns it on.

/** Four seconds of looping noise: 'white', or 'brown' (deep and rumbling). */
function makeNoiseBuffer(ctx, kind, seed) {
  const sr = ctx.sampleRate, n = sr * 4;
  const buffer = ctx.createBuffer(1, n, sr), d = buffer.getChannelData(0);
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  let b = 0, peak = 0;
  for (let i = 0; i < n; i++) {
    const w = rnd();
    if (kind === 'brown') { b = (b + 0.02 * w) / 1.02; d[i] = b; } else d[i] = w;
    peak = Math.max(peak, Math.abs(d[i]));
  }
  for (let i = 0; i < n; i++) d[i] /= peak;
  const f = Math.round(sr * 0.05);
  for (let i = 0; i < f; i++) { const a = i / f; d[i] = d[i] * a + d[n - f + i] * (1 - a); }
  return buffer;
}

// pitch of the hum for each kind of beat (hertz): presentation only
const HUM = { hydrogen: 55, helium: 61.7, carbon: 69.3, neon: 77.8, oxygen: 87.3, silicon: 98, collapse: 98, nebula: 49, whitedwarf: 220, supernova: 41.2, neutronstar: 196, blackhole: 32.7, beyond: 110, summary: 110 };

export function createSound() {
  let ctx = null, master = null, cues = null, white = null, brown = null;
  const L = {};
  let lastKind = '', boomAt = -1;
  const api = {
    on: false, ready: false,

    /** Must run inside a click or key press: browsers allow sound only after the viewer asks for it. */
    async enable() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      if (!ctx) build(new AC());
      if (ctx.state === 'suspended') await ctx.resume().catch(() => {});
      api.ready = ctx.state === 'running';
      return api.ready;
    },

    /** Every frame: the beat's kind (a stage id is passed as 'stage:<id>'), progress and whether it plays. */
    update(kind, p, playing, stageId) {
      if (!ctx) return;
      const now = ctx.currentTime;
      const key = kind === 'stage' ? stageId : kind;
      const set = (param, v, tc = 0.3) => param.setTargetAtTime(v, now, tc);
      set(master.gain, api.on ? 0.9 : 0, 0.1);
      const f = HUM[key] || 55;
      set(L.humA.frequency, f, 0.8); set(L.humB.frequency, f * 1.5 * 1.003, 0.8);
      // the hum is a little brighter and quicker in the later, hotter stages
      const order = ['hydrogen', 'helium', 'carbon', 'neon', 'oxygen', 'silicon'].indexOf(key);
      set(L.trem.frequency, order >= 0 ? 0.25 + 0.35 * order : 0.2, 1);
      set(L.humFilter.frequency, order >= 0 ? 220 + 80 * order : 260, 1);
      const quiet = playing ? 1 : 0.55;
      const star = kind === 'stage' || kind === 'collapse';
      set(L.hum.gain, (star ? 0.32 : kind === 'blackhole' ? 0.4 : kind === 'neutronstar' || kind === 'whitedwarf' ? 0.08 : kind === 'nebula' ? 0.18 : 0.12) * quiet);
      set(L.rumble.gain, (star ? 0.22 : kind === 'blackhole' ? 0.3 : 0.05) * quiet * (kind === 'collapse' ? 1 + 2 * Math.max(0, p - 0.45) : 1));
      set(L.wind.gain, kind === 'nebula' ? 0.2 * Math.sin(Math.PI * Math.min(1, p)) * quiet : kind === 'supernova' ? 0.25 * (1 - p) * quiet : 0, 0.5);
      // the collapse: the hum slides down as the core falls in
      if (kind === 'collapse' && p > 0.5) set(L.humA.frequency, f * (1 - 0.6 * Math.min(1, (p - 0.5) / 0.3)), 0.2);
      // the supernova boom, once, as the flash starts
      if (kind === 'supernova' && p < 0.05 && lastKind !== 'supernova' && api.on) boom();
      if (kind !== lastKind) lastKind = kind;
    },

    beat() {},
    hold() { tone([660, 990], 0.09, 0.5, 'sine'); },
    right() { tone([660], 0.1, 0.16, 'sine'); setTimeout(() => tone([880], 0.1, 0.25, 'sine'), 110); },
    wrong() { tone([196], 0.12, 0.22, 'triangle'); },
    reveal() { tone([523], 0.1, 0.4, 'sine'); },
  };

  function tone(freqs, gain, dur, type) {
    if (!ctx || !api.on || ctx.state !== 'running') return;
    const t = ctx.currentTime;
    for (const f of freqs) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(cues); o.start(t); o.stop(t + dur + 0.05);
    }
  }

  function boom() {
    if (!ctx || ctx.state !== 'running') return;
    const t = ctx.currentTime;
    if (t - boomAt < 2) return;
    boomAt = t;
    const src = ctx.createBufferSource(); src.buffer = brown;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(60, t + 3.5);
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.9, t + 0.04); g.gain.exponentialRampToValueAtTime(0.001, t + 4);
    src.connect(lp); lp.connect(g); g.connect(master); src.start(t); src.stop(t + 4.2);
  }

  function build(audio) {
    ctx = audio;
    const out = ctx.createDynamicsCompressor();
    out.threshold.value = -16; out.ratio.value = 4; out.connect(ctx.destination);
    master = ctx.createGain(); master.gain.value = 0; master.connect(out);
    cues = ctx.createGain(); cues.gain.value = 1; cues.connect(master);
    white = makeNoiseBuffer(ctx, 'white', 777); brown = makeNoiseBuffer(ctx, 'brown', 4242);
    const loop = (buffer, rate = 1) => { const s = ctx.createBufferSource(); s.buffer = buffer; s.loop = true; s.playbackRate.value = rate; s.start(); return s; };
    const filter = (type, f, q = 0.7) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
    const gain = (v = 0) => { const g = ctx.createGain(); g.gain.value = v; return g; };
    const chain = (...nodes) => { for (let i = 0; i < nodes.length - 1; i++) nodes[i].connect(nodes[i + 1]); return nodes[nodes.length - 1]; };

    // the star's hum: two detuned oscillators, softened, with a slow swell
    L.humA = ctx.createOscillator(); L.humA.type = 'triangle'; L.humA.frequency.value = 55;
    L.humB = ctx.createOscillator(); L.humB.type = 'sine'; L.humB.frequency.value = 82.5;
    L.humFilter = filter('lowpass', 240);
    const swell = gain(0.75);
    L.trem = ctx.createOscillator(); L.trem.frequency.value = 0.25;
    const tremDepth = gain(0.25); L.trem.connect(tremDepth); tremDepth.connect(swell.gain); L.trem.start();
    L.hum = gain();
    L.humA.connect(L.humFilter); L.humB.connect(L.humFilter);
    chain(L.humFilter, swell, L.hum, master);
    L.humA.start(); L.humB.start();
    // a deep rumble of the burning core
    L.rumble = gain(); chain(loop(brown, 0.7), filter('lowpass', 120), L.rumble, master);
    // wind for the drifting shell and the expanding cloud
    const band = filter('bandpass', 500, 0.8);
    const gust = ctx.createOscillator(); gust.frequency.value = 0.11; const gd = gain(180); gust.connect(gd); gd.connect(band.frequency); gust.start();
    L.wind = gain(); chain(loop(white, 0.95), band, L.wind, master);
  }

  return api;
}
