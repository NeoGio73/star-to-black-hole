// The timeline under the 3D view: one segment per stage on a logarithmic time axis, each labeled with its
// duration and unit, then the ending as separate segments that are not on the time axis.
import { durationDays, valueText, esc, review, UNVERIFIED } from './data.js';

const REF_DAYS = 0.1;   // the axis starts at a tenth of a day, so even the shortest stage has some width

export function createTimeline(host, { onPick }) {
  let run = null, buttons = [], fills = [];
  function build(r) {
    run = r;
    const stages = run.beats.filter((b) => b.kind === 'stage');
    const decades = stages.map((b) => Math.log10(durationDays(b.stage.duration) / REF_DAYS));
    host.innerHTML = `<div class="tl-row"><div class="tl-stages" role="group" aria-label="Stages, widths on a log scale of time"></div><div class="tl-ends" role="group" aria-label="The ending"></div></div>
      <div class="tl-key muted small"><span class="tl-decade" aria-hidden="true"></span><span>Stage widths are on a log scale: the bracket is a factor of 10 in time. The ending is not on the time scale.</span></div>`;
    const sHost = host.querySelector('.tl-stages'), eHost = host.querySelector('.tl-ends');
    buttons = []; fills = [];
    run.beats.forEach((b, i) => {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'tl-seg' + (b.kind === 'stage' ? '' : ' end');
      const dur = b.kind === 'stage' ? valueText(b.stage.duration) : '';
      const flag = b.kind === 'stage' && UNVERIFIED.has(b.stage.duration.status) && review() ? '⚑ ' : '';
      btn.innerHTML = `<span class="fill" aria-hidden="true"></span><span class="t">${esc(b.short)}</span>${dur ? `<span class="d">${flag}${esc(dur)}</span>` : ''}`;
      btn.setAttribute('aria-label', `${b.name}${dur ? `, ${dur}` : ''}`);
      btn.addEventListener('click', () => onPick(i));
      if (b.kind === 'stage') {
        btn.style.flexGrow = String(decades[b.stageIndex]);
        sHost.appendChild(btn);
      } else eHost.appendChild(btn);
      buttons.push(btn); fills.push(btn.querySelector('.fill'));
    });
    // the key's bracket: one decade at the same scale as the segments
    const sizeKey = () => {
      const first = sHost.firstElementChild, key = host.querySelector('.tl-decade');
      if (key && first && first.clientWidth) key.style.width = `${Math.max(6, first.getBoundingClientRect().width / decades[0])}px`;
    };
    requestAnimationFrame(sizeKey);
    if (!host._ro) { host._ro = new ResizeObserver(() => host._sizeKey && host._sizeKey()); host._ro.observe(host); }
    host._sizeKey = sizeKey;
  }
  let lastBeat = -1, lastP = -1;
  function update(beat, p) {
    if (beat !== lastBeat) {
      buttons.forEach((b, k) => {
        b.classList.toggle('done', k < beat); b.classList.toggle('current', k === beat);
        if (k === beat) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
        fills[k].style.transform = `scaleX(${k < beat ? 1 : 0})`;
      });
      lastBeat = beat; lastP = -1;
    }
    const q = Math.round(p * 200) / 200;
    if (q !== lastP) { lastP = q; fills[beat].style.transform = `scaleX(${q})`; }
  }
  return { build, update };
}
