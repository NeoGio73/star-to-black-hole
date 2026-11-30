// A run is a list of beats, one per stage of the star and then the ending. Each beat carries the items the
// panel works through one at a time (equations, cards, questions). As in the earlier lab, what the 3D view
// shows is a pure function of the beat and the progress p through it, so any point can be jumped to.
import { STARS, C, T, REACTIONS, starRGB, whiteDwarfRadius } from './data.js';

const clamp01 = (t) => Math.min(1, Math.max(0, t));
const smooth = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };
const seg = (p, a, b) => clamp01((p - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const lerpLog = (a, b, t) => Math.exp(lerp(Math.log(a), Math.log(b), t));

// Radii of the layers in the cutaway, as fractions of the star's radius: drawn for clarity, not to scale.
const LAYER_EDGES = [1.0, 0.56, 0.43, 0.34, 0.27, 0.21, 0.15, 0.085];
// Presentation colours for each fuel's layer in the cutaway (linear RGB).
const FUEL_COLORS = {
  H: [0.9, 0.42, 0.12], He: [0.95, 0.72, 0.18], C: [0.3, 0.7, 0.3], Ne: [0.85, 0.25, 0.45], O: [0.25, 0.5, 0.95],
  Si: [0.6, 0.38, 0.9], Fe: [0.45, 0.45, 0.48],
};
const ENVELOPE = [0.42, 0.2, 0.08];
const REMNANT_WHITE = [0.92, 0.95, 1.0];

/** Items of a beat: each is an equation, a card or a question for the panel. */
const rx = (id) => ({ kind: 'reaction', id, needs: !!REACTIONS[id].blank });

export function buildRun(starId, mode) {
  const star = STARS.find((s) => s.id === starId);
  const beats = [];
  const solarKm = C.solar_radius.value;
  star.stages.forEach((st, i) => {
    const items = st.reactions.map(rx);
    if (mode === 'genchem' && i === 0) items.unshift({ kind: 'card', id: 'pressure' });
    if (st.id === 'silicon') items.push({ kind: 'card', id: 'iron_limit' });
    beats.push({ id: st.id, kind: 'stage', stageIndex: i, stage: st, items,
      radiusKm: st.radius.value * solarKm, temp: st.surface_temperature.value, name: T.stages[st.id].name, short: T.stages[st.id].short });
  });
  const remnant = star.ending.remnant;
  const E = (id, items) => ({ id, kind: id, items, name: T.endings[id].name, short: T.endings[id].short, ending: true });
  if (remnant === 'white dwarf') {
    beats.push(E('nebula', []));
    beats.push(E('whitedwarf', mode === 'genchem' ? [{ kind: 'card', id: 'pauli' }] : []));
  } else {
    beats.push(E('collapse', [rx('ec1')]));
    const sn = [rx('d1'), rx('d2'), { kind: 'card', id: 'lightcurve' }];
    if (mode !== 'elements') for (const q of T.halflife.questions) sn.push({ kind: 'halflife', id: q.id, needs: true });
    beats.push(E('supernova', sn));
    if (remnant === 'neutron star') beats.push(E('neutronstar', [{ kind: 'card', id: 'neutronstar' }]));
    else beats.push(E('blackhole', [{ kind: 'card', id: 'horizon' }, ...(mode === 'genchem' ? [{ kind: 'card', id: 'clock' }] : [])]));
  }
  beats.push(E('beyond', [{ kind: 'card', id: 'beyond' }, rx('n1'), rx('n2')]));
  const sum = [{ kind: 'card', id: 'summary' }];
  if (mode === 'elements') for (const q of T.origin_prompts.questions) sum.push({ kind: 'origin', id: q.id, needs: true });
  beats.push(E('summary', sum));

  // seconds of animation per beat, and where each item comes into focus
  for (const b of beats) {
    b.dur = b.kind === 'stage' ? 12 + 1.6 * b.items.length : { nebula: 16, whitedwarf: 13, collapse: 11, supernova: 16, neutronstar: 13, blackhole: 14, beyond: 9, summary: 6 }[b.kind];
    const n = b.items.length;
    const first = b.kind === 'stage' ? (b.stageIndex === 0 ? 0.12 : 0.34) : b.kind === 'supernova' ? 0.42 : b.kind === 'collapse' ? 0.45 : 0.3;
    b.items.forEach((it, k) => { it.at = n === 1 ? first : lerp(first, 0.94, k / (n - 1)); it.beat = b; it.key = `${b.id}:${k}`; });
  }

  // how many kilometres one scene unit stands for in each beat; the star is about 1.1 units in radius
  const last = beats.filter((b) => b.kind === 'stage').pop();
  let K = beats[0].radiusKm / 1.1;
  for (const b of beats) {
    b.K0 = K;
    if (b.kind === 'stage') {
      const r = b.radiusKm / K;
      if (r < 0.6 || r > 1.5) K = b.radiusKm / 1.1;
    } else if (b.kind === 'whitedwarf') K = whiteDwarfRadius(star).value / 0.5;
    else if (b.kind === 'neutronstar') K = C.neutron_star_radius.value / 0.5;
    else if (b.kind === 'blackhole') K = horizonKm(star) / 0.42;
    b.K = K;
  }
  return { star, mode, beats, lastStage: last };
}

/** Horizon radius in km from r = 2GM/c^2, with the remnant mass from the data. */
export function horizonKm(star) {
  const M = star.ending.remnant_mass.value * C.solar_mass.value;
  return (2 * C.gravitational_constant.value * M) / (C.speed_of_light.value ** 2) / 1000;
}

// ---- layers for the cutaway -------------------------------------------------------------------------
function stageLayers(run, k, grow) {
  const stages = run.star.stages;
  // a star that has lost its hydrogen to winds (the data says "envelope": "He") has helium outer layers and no hydrogen shell
  const env = stages[k].envelope || 'H';
  const fuels = stages.slice(0, k + 1).map((s) => s.fuel).filter((f, j) => !(env !== 'H' && f === 'H' && j < k));
  const L = [{ fuel: env, role: 'envelope', outer: 1, inner: LAYER_EDGES[1], color: env === 'H' ? ENVELOPE : (FUEL_COLORS[env] || [0.8, 0.8, 0.8]).map((x) => x * 0.55) }];
  fuels.forEach((fuel, j) => {
    const core = j === fuels.length - 1;
    let outer = LAYER_EDGES[j + 1];
    if (core) outer *= grow;
    const inner = core ? 0 : LAYER_EDGES[j + 2];
    const c = FUEL_COLORS[fuel] || [0.8, 0.8, 0.8];
    L.push({ fuel, role: core ? 'core' : 'shell', outer, inner, color: core ? c.map((x) => Math.min(1, x * 1.35)) : c.map((x) => x * 0.75) });
  });
  return L;
}

const HOLD_EPS = 1e-6;

export class Director {
  constructor(run) {
    this.run = run;
    this.beat = 0; this.p = 0; this.playing = false; this.speed = 1;
    this.held = false; this.pauseAtEquations = true;
    this.cutaway = true; this.reduceMotion = false;
    this.look = { yaw: 0, pitch: 0, zoom: 1 };
    this.onHold = null; this.onBeatChange = null; this.onEnd = null;
    this.out = {};
  }
  get beats() { return this.run.beats; }
  get current() { return this.run.beats[this.beat]; }

  goto(beat, p = 0) {
    beat = Math.max(0, Math.min(this.beats.length - 1, beat));
    const changed = beat !== this.beat;
    this.beat = beat; this.p = clamp01(p); this.held = false;
    if (changed) { this.look.yaw = 0; this.look.pitch = 0; this.look.zoom = 1; }
    if (changed && this.onBeatChange) this.onBeatChange(this.beat);
  }
  /** Jump to an item, stopped on it. */
  gotoItem(item) {
    const b = this.beats.indexOf(item.beat);
    this.goto(b, item.at); this.playing = false; this.held = true;
  }
  next() {
    if (this.beat < this.beats.length - 1) { this.goto(this.beat + 1, 0); return true; }
    this.p = 1; this.playing = false; return false;
  }
  prev() { this.goto(this.p < 0.05 && this.beat > 0 ? this.beat - 1 : this.beat, 0); }

  /** The item in focus: the last one whose position has been reached. */
  get itemIndex() {
    const items = this.current.items; let k = -1;
    for (let i = 0; i < items.length; i++) if (this.p >= items[i].at - HOLD_EPS) k = i;
    return k;
  }
  get item() { const k = this.itemIndex; return k >= 0 ? this.current.items[k] : null; }

  get caption() {
    const b = this.current;
    if (b.kind === 'stage') return null;    // stage captions are built by the panel, which knows the values
    const list = T.endings[b.kind].captions; let text = list[0][1];
    for (const [at, t] of list) if (this.p >= at) text = t;
    return text;
  }
  get captionPhase() {
    const b = this.current;
    if (b.kind === 'stage') return this.p < 0.5 ? 0 : 1;
    const list = T.endings[b.kind].captions; let k = 0;
    list.forEach(([at], i) => { if (this.p >= at) k = i; });
    return k;
  }

  // ---- per frame ----
  frame(dt) {
    const b = this.current;
    if (this.playing) {
      const before = this.p;
      this.p += (dt * this.speed) / b.dur;
      if (this.pauseAtEquations) {
        for (const it of b.items) {
          if (before < it.at - HOLD_EPS && this.p >= it.at - HOLD_EPS) {
            this.p = it.at; this.playing = false; this.held = true;
            if (this.onHold) this.onHold(it);
            break;
          }
        }
      }
      if (this.p >= 1) {
        this.p = 1;
        if (this.beat < this.beats.length - 1) { this.goto(this.beat + 1, 0); this.playing = true; }
        else { this.playing = false; if (this.onEnd) this.onEnd(); }
      }
    }
    return this.pose();
  }

  /** The 3D view's state at the current beat and progress. */
  pose() {
    const run = this.run, b = this.current, p = this.p, beats = run.beats;
    const stages = beats.filter((x) => x.kind === 'stage');
    const lastS = run.lastStage;
    const wdR = whiteDwarfRadius(run.star).value;
    const o = {
      kmPerUnit: b.K, starVisible: true, starRadius: 0, temp: 5772, rgb: null, bright: 1, cut: this.cutaway ? 1 : 0, layers: [],
      glow: 1, nebula: 0, nebulaAlpha: 0, sn: 0, snAlpha: 0, remnant: null, remnantRadius: 0, remnantAlpha: 0, remnantPoint: false,
      earth: false, earthRadius: C.earth_radius.value, earthOffset: 0, bh: false, bhRadius: 0,
      flash: 0, zoom: null, notToScale: false, illustration: false, earthLabel: false, view: b.kind, layerLabels: true,
    };
    // the zoom between beats: drawn over the first part of the beat, in log space
    // with reduced motion the zooms and size changes happen at once instead of sweeping
    const rm = this.reduceMotion;
    const zoomT = rm ? (p >= 0.06 ? 1 : 0) : smooth(seg(p, 0.06, 0.32));
    if (b.K0 !== b.K) {
      o.kmPerUnit = lerpLog(b.K0, b.K, zoomT);
      if (p < 0.5) o.zoom = { factor: b.K0 / b.K };
    }

    if (b.kind === 'stage') {
      const prev = b.stageIndex > 0 ? stages[b.stageIndex - 1] : b;
      const t = rm ? (p >= 0.06 ? 1 : 0) : smooth(seg(p, 0.02, 0.26));
      o.starRadius = lerpLog(prev.radiusKm, b.radiusKm, t);
      o.temp = lerpLog(prev.temp, b.temp, t);
      const grow = b.stageIndex === 0 || (rm && p >= 0.06) ? 1 : rm ? 0 : smooth(seg(p, 0.08, 0.3));
      o.layers = stageLayers(run, b.stageIndex, grow);
      o.notToScale = o.cut > 0;
    } else if (b.kind === 'nebula') {
      const t = smooth(seg(p, 0.12, 0.85));
      o.starRadius = lerpLog(lastS.radiusKm, wdR, t);
      o.temp = lastS.temp; o.whiten = smooth(seg(p, 0.3, 0.9));
      o.cut = 0;
      o.nebula = lerp(1.0, 1.65, smooth(seg(p, 0.05, 1))) * (lastS.radiusKm / o.kmPerUnit);
      o.nebulaAlpha = smooth(seg(p, 0.05, 0.3)) * (1 - 0.35 * smooth(seg(p, 0.7, 1)));
      o.illustration = true;
      if (p > 0.8) { o.starVisible = false; o.remnant = 'wd'; o.remnantRadius = o.starRadius; o.remnantAlpha = 1; }
    } else if (b.kind === 'whitedwarf') {
      o.starVisible = false; o.cut = 0;
      o.remnant = 'wd'; o.remnantRadius = wdR; o.remnantAlpha = 1; o.remnantPoint = p < 0.3;
      o.nebula = 1.65 * (lastS.radiusKm / o.kmPerUnit); o.nebulaAlpha = 0.65 * (1 - smooth(seg(p, 0, 0.25)));
      const e = smooth(seg(p, 0.3, 0.5));
      o.earth = e > 0.01; o.earthOffset = wdR * 2.6; o.earthLabel = e > 0.5;
    } else if (b.kind === 'collapse') {
      o.starRadius = lastS.radiusKm; o.temp = lastS.temp;
      o.layers = stageLayers(run, lastS.stageIndex, 1);
      // silicon now burns in a shell around the new iron-group core
      const si = o.layers[o.layers.length - 1]; si.role = 'shell'; si.inner = LAYER_EDGES[7];
      // the iron-group core appears, then collapses
      const appear = smooth(seg(p, 0.04, 0.3)), fall = smooth(seg(p, 0.5, 0.78));
      o.layers.push({ fuel: 'Fe', role: 'iron', outer: LAYER_EDGES[7] * appear * (1 - 0.97 * fall), inner: 0, color: FUEL_COLORS.Fe });
      o.bright = 1 + 0.6 * smooth(seg(p, 0.85, 1));
      o.notToScale = o.cut > 0;
    } else if (b.kind === 'supernova') {
      o.starRadius = lastS.radiusKm; o.temp = lastS.temp;
      o.starVisible = p < 0.05; o.cut = 0;
      // a short white flash; with reduced motion, a gentle and dim fade instead
      o.flash = this.reduceMotion ? 0.3 * (1 - smooth(seg(p, 0.0, 0.3))) : (p < 0.02 ? p / 0.02 : 1 - seg(p, 0.02, 0.16));
      const s = seg(p, 0.0, 1);
      o.sn = (0.9 + 0.75 * Math.pow(s, 0.6)) * (lastS.radiusKm / o.kmPerUnit);
      o.snAlpha = smooth(seg(p, 0.0, 0.05)) * (1 - 0.7 * smooth(seg(p, 0.4, 1)));
      o.snHeat = 1 - smooth(seg(p, 0.05, 0.85));
      o.glow = 0; o.illustration = true;
    } else if (b.kind === 'neutronstar' || b.kind === 'blackhole') {
      o.starVisible = false; o.cut = 0; o.glow = 0;
      // the explosion's shell fades as the view zooms in on the remnant
      o.sn = 1.65 * (lastS.radiusKm / o.kmPerUnit);
      o.snAlpha = 0.3 * (1 - smooth(seg(p, 0, 0.12))); o.snHeat = 0;
      if (b.kind === 'neutronstar') { o.remnant = 'ns'; o.remnantRadius = C.neutron_star_radius.value; o.remnantAlpha = smooth(seg(p, 0.15, 0.35)); o.remnantPoint = p < 0.3; }
      else { o.bh = p > 0.2; o.bhRadius = horizonKm(run.star); o.illustration = true; }
    } else {
      // beyond iron and the summary keep the view of the remnant
      const endB = beats.find((x) => ['whitedwarf', 'neutronstar', 'blackhole'].includes(x.kind));
      o.starVisible = false; o.cut = 0; o.glow = 0; o.view = endB.kind;
      if (endB.kind === 'whitedwarf') { o.remnant = 'wd'; o.remnantRadius = wdR; o.remnantAlpha = 1; o.earth = true; o.earthOffset = wdR * 2.6; o.earthLabel = true; }
      else if (endB.kind === 'neutronstar') { o.remnant = 'ns'; o.remnantRadius = C.neutron_star_radius.value; o.remnantAlpha = 1; }
      else { o.bh = true; o.bhRadius = horizonKm(run.star); o.illustration = true; }
    }
    o.rgb = starRGB(o.temp);
    // convection cells across the surface: a few huge ones on a supergiant, many small ones on a star like the Sun
    const rSun = Math.max(1, (o.starRadius || C.solar_radius.value) / C.solar_radius.value);
    o.cellScale = 22 - 18 * Math.min(1, Math.log10(rSun) / 3);
    // the bare core left by the nebula is drawn white-hot (a display colour, not a temperature)
    if (o.whiten) o.rgb = o.rgb.map((c, i) => lerp(c, REMNANT_WHITE[i], o.whiten));
    this.out = o;
    return o;
  }
}

/** Pose for the start screen: the Sun-like star, no cutaway. */
export function startPose() {
  const s = STARS[0].stages[0];
  const R = s.radius.value * C.solar_radius.value;
  return {
    kmPerUnit: R / 1.1, starVisible: true, starRadius: R, temp: s.surface_temperature.value, rgb: starRGB(s.surface_temperature.value), bright: 1,
    cut: 0, layers: [], glow: 1, nebula: 0, nebulaAlpha: 0, sn: 0, snAlpha: 0, remnant: null, remnantRadius: 0, remnantAlpha: 0,
    earth: false, earthRadius: 0, earthOffset: 0, bh: false, bhRadius: 0, flash: 0, zoom: null, notToScale: false, view: 'start',
  };
}
