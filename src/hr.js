// The HR diagram tab: every star's life as a path on a chart of surface temperature against brightness, the
// current star highlighted, and a dot that follows the star as the run plays. The chart is drawn by
// src/hrchart.js, which the pre-lab uses too.
import { C, T, fill, esc } from './data.js';
import { formula } from './formulas.js';
import { hrSVG, pointsOf, luminosity, px, py, lumNum, lumWords, tempWords, radiusWords } from './hrchart.js';

export function createHR(host) {
  host.innerHTML = `<section class="hr">
    <h3 class="card-label">${esc(T.hr.title)}</h3>
    <p class="small">${esc(T.hr.intro)}</p>
    <div class="chart plot" id="hr-chart"></div>
    <p class="small muted">${esc(T.hr.others)}</p>
    <p class="small">${esc(T.hr.how)}</p>
    <div class="formula">${formula('luminosity')}</div>
    <p class="small muted" id="hr-gone" hidden>${esc(T.hr.gone)}</p>
    <table class="hr-table"><caption class="small">${esc(T.hr.table_caption)}</caption>
      <thead><tr><th scope="col">${esc(T.hr.col_stage)}</th><th scope="col">${esc(T.hr.col_temp)}</th><th scope="col">${esc(T.hr.col_lum)}</th><th scope="col">${esc(T.hr.col_radius)}</th></tr></thead>
      <tbody id="hr-rows"></tbody></table>
  </section>`;
  const chartHost = host.querySelector('#hr-chart');
  let svg = null, dot = null, ring = null, run = null, lastXY = '', descStage = -1;

  function draw() {
    chartHost.innerHTML = hrSVG({ mine: run ? run.star.id : null, clip: 'hr-clip' });
    svg = chartHost.querySelector('svg');
    ring = svg.querySelector('.hr-ring');
    dot = svg.querySelector('.hr-dot');
    lastXY = '';
  }

  function describe(director) {
    if (!run) return;
    const s = run.star, pts = pointsOf(s), last = s.stages[s.stages.length - 1];
    let d = fill(T.hr.description, { mass: s.label, t0: tempWords(pts[0].t), l0: lumNum(pts[0].l), last: T.stages[last.id].name.toLowerCase(), t1: tempWords(pts[pts.length - 1].t), l1: lumNum(pts[pts.length - 1].l) });
    const b = director && director.current;
    if (b && b.kind === 'stage') {
      const p = pts[b.stageIndex];
      d += ' ' + fill(T.hr.description_now, { stage: b.name.toLowerCase(), t: tempWords(p.t), l: lumNum(p.l) });
    }
    svg.setAttribute('aria-label', d);
  }

  return {
    setRun(r) {
      run = r;
      draw();
      const pts = pointsOf(run.star);
      host.querySelector('#hr-rows').innerHTML = run.star.stages.map((st, i) => `<tr><th scope="row">${esc(T.stages[st.id].name)}</th><td>${esc(tempWords(pts[i].t))}</td><td>${esc(lumWords(pts[i].l))}</td><td>${esc(radiusWords(st.radius.value))}</td></tr>`).join('');
      descStage = -1;
      describe(null);
    },
    /** Called each frame while the tab is open: moves the dot to the star's state in the 3D view. */
    update(o, director) {
      if (!run || !svg) return;
      if (director && director.beat !== descStage) { descStage = director.beat; describe(director); }
      const b = director && director.current;
      const alive = !!o && o.starVisible && b && (b.kind === 'stage' || b.kind === 'collapse');
      host.querySelector('#hr-gone').hidden = alive || !b || b.kind === 'stage';
      if (!alive) { if (lastXY !== 'off') { dot.setAttribute('opacity', 0); ring.setAttribute('opacity', 0); lastXY = 'off'; } return; }
      const r = o.starRadius / C.solar_radius.value, l = luminosity(r, o.temp);
      const x = px(o.temp).toFixed(1), y = py(l).toFixed(1), key = `${x},${y}`;
      if (key === lastXY) return;
      lastXY = key;
      for (const c of [dot, ring]) { c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('opacity', 1); }
    },
  };
}
