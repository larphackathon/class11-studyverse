/* Runs one experiment: animation, dragging, sliders, readings and goals. */
(function () {
  'use strict';
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, W = 480, H = 320;
  const first = L => Object.fromEntries(L.v.map(v => [v[0], v[5]]));
  const fit = (L, k, x) => { const d = L.v.find(v => v[0] === k), n = Math.round((x - d[2]) / d[4]); return +Math.max(d[2], Math.min(d[3], d[2] + n * d[4])).toFixed(6); };
  function size(cv, cw) { const w = (cw == null ? cv.clientWidth : cw) || 480, r = Math.min(2, devicePixelRatio || 1), n = Math.round(w * r); if (cv.width !== n) { cv.width = n; cv.height = Math.round(n * H / W); } return cv.width / W; }
  /* cw: the canvas width read once by the caller; reading clientWidth forces a layout, which is slow when many pictures are drawn */
  function paint(cv, pen, sim, v, t, dt, st, cw) {
    if (cw == null) cw = cv.clientWidth; const k = size(cv, cw), c = pen.c; pen.big = cw && cw < 400 ? 1.1 : 1; pen.min = cw < 260 ? 17 : 0; c.setTransform(k, 0, 0, k, 0, 0); c.globalAlpha = 1; c.fillStyle = '#161b4d'; c.fillRect(0, 0, W, H); c.save(); sim.draw(pen, v, t, dt, st); c.restore();
  }
  /* A still picture of an experiment after it has run for a moment. Used for posters and unit pictures. */
  function still(cv, id, set) {
    const topic = TOPICS.find(t => t.id === id), sim = SIM[id], v = { ...first(topic.lab), ...set }, pen = Pen(cv.getContext('2d')), st = {}, end = sim.still == null ? 1 : sim.still;
    const cw = cv.clientWidth;
    if (sim.keep) for (let t = 0; t < end; t += .05) paint(cv, pen, sim, v, t, .05, st, cw);
    paint(cv, pen, sim, v, end, .02, st, cw);
  }
  function mount(box, topic, o = {}) {
    const sim = SIM[topic.id], L = topic.lab, math = o.math, F = Motion, st = {}, v = { ...first(L), ...o.set };
    const goals = sim.goals || [], done = o.done || [];
    box.innerHTML = `<div class="stage${o.mini ? ' mini' : ''}"><div class="screen"><canvas role="img" aria-label="Moving experiment: ${L.h.replace(/[^\w\s,.'’-]/g, '')}"></canvas>${sim.tip ? `<p class="s-tip">${sim.tip}</p>` : ''}<div class="s-b"><button type="button" data-s="play"></button><button type="button" data-s="again">Start again</button></div></div>${o.mini ? '' : `<div class="desk"><section class="goals"><h3>Can you do this?</h3><ol>${goals.map((g, i) => `<li data-g="${i}"${done[i] ? ' class="ok"' : ''}><i aria-hidden="true"></i><span>${g[0]}</span></li>`).join('')}</ol></section><div class="sliders">${L.v.map(x => `<label><span>${math(x[1])}</span><output data-o="${x[0]}"></output><input type="range" data-v="${x[0]}" min="${x[2]}" max="${x[3]}" step="${x[4]}"></label>`).join('')}</div></div><div class="under"><dl class="reads"></dl><p class="say" aria-live="polite"></p></div>`}</div>`;
    const cv = box.querySelector('canvas'), pen = Pen(cv.getContext('2d')), playB = box.querySelector('[data-s=play]');
    let t = 0, playing = !calm(), last = 0, seen = true, drag = null, touched = false, wait = 0;
    if (!playing) { const cw = cv.clientWidth; for (let i = 0; i < (sim.keep ? 30 : 0); i++) paint(cv, pen, sim, v, i / 30, 1 / 30, st, cw); t = sim.still == null ? 1 : sim.still; }
    const label = () => { playB.textContent = playing ? 'Pause' : 'Play'; };
    function read() {
      if (o.mini) return;
      L.v.forEach(x => { const r = box.querySelector(`[data-v="${x[0]}"]`); if (+r.value !== v[x[0]]) r.value = v[x[0]]; r.style.setProperty('--f', (v[x[0]] - x[2]) / (x[3] - x[2])); box.querySelector(`[data-o="${x[0]}"]`).innerHTML = F.sci(v[x[0]]) + ' ' + math(x[6]); });
      box.querySelector('.reads').innerHTML = L.out(v).map(r => `<div><dt>${math(r[0])}</dt><dd>${typeof r[1] === 'number' ? F.sci(r[1], r[3]) : math(r[1])} ${math(r[2] || '')}</dd></div>`).join('');
      box.querySelector('.say').innerHTML = L.say ? math(L.say(v)) : '';
    }
    function check() { goals.forEach((g, i) => { if (!done[i] && g[1](v)) { done[i] = 1; const li = box.querySelector(`[data-g="${i}"]`); if (li) li.classList.add('ok', 'new'); if (o.onGoal) o.onGoal(i, done); } }); }
    function set(n) { let ch = false; for (const k in n) { const x = fit(L, k, n[k]); if (Number.isFinite(x) && x !== v[k]) { v[k] = x; ch = true; } } if (!ch) return; touched = true; if (!sim.keep) t = playing ? 0 : (sim.still == null ? 1 : sim.still); read(); clearTimeout(wait); wait = setTimeout(check, 450); if (!playing) frame(0, true); }
    function frame(dt) {
      pen.dragging = !!drag; paint(cv, pen, sim, v, t, dt, st);
      if (sim.h) sim.h(v).forEach(h => { const p = touched || !playing ? 0 : (t * .8) % 1, c = pen.c; if (!touched) pen.fade(1 - p, () => pen.circ(h[0], h[1], 12 + p * 16, null, '#fff', 2)); c.globalAlpha = 1; pen.circ(h[0], h[1], 11, 'rgba(255,255,255,.28)', '#fff', 2.5); });
    }
    const loop = now => { if (!cv.isConnected) return io.disconnect(); requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now; if (!playing || !seen) return; t += dt; frame(dt); };
    const io = new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; }); io.observe(cv);
    const at = e => { const r = cv.getBoundingClientRect(), q = e.touches ? e.touches[0] : e; return [(q.clientX - r.left) / r.width * W, (q.clientY - r.top) / r.height * H, r.width]; };
    const grab = ([x, y, w]) => { if (!sim.h) return null; const reach = 30 * Math.max(1, 480 / w); return sim.h(v).map(h => [Math.hypot(h[0] - x, h[1] - y), h]).filter(q => q[0] < reach).sort((a, b) => a[0] - b[0]).map(q => q[1])[0]; };
    cv.addEventListener('touchstart', e => { if (grab(at(e))) e.preventDefault(); }, { passive: false });
    cv.addEventListener('pointerdown', e => { const p = at(e), h = grab(p); if (h) { drag = { k: h[2], dx: h[0] - p[0], dy: h[1] - p[1] }; cv.setPointerCapture(e.pointerId); } });
    cv.addEventListener('click', e => { if (sim.tap) { const p = at(e), n = sim.tap(v, p[0], p[1]); if (n) set(n); } });
    cv.addEventListener('pointermove', e => { const p = at(e); if (drag) set(sim.drag(v, p[0] + drag.dx, p[1] + drag.dy, drag.k, st)); else cv.style.cursor = grab(p) ? 'grab' : sim.tap ? 'pointer' : ''; });
    ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, () => { drag = null; if (!playing) frame(0); }));
    box.addEventListener('input', e => { if (e.target.dataset.v) set({ [e.target.dataset.v]: +e.target.value }); });
    box.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; if (b.dataset.s === 'play') { playing = !playing; label(); } else { t = 0; for (const k in st) delete st[k]; playing = true; label(); } });
    label(); read(); frame(.02); document.fonts.ready.then(() => cv.isConnected && frame(0)); last = performance.now(); requestAnimationFrame(loop);
    return { set, get v() { return { ...v }; }, handles: () => sim.h ? sim.h(v) : [] };
  }
  window.Stage = { mount, still };
})();
