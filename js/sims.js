/* Moving experiments, one for each topic. Every stage is 480 x 320 units.
   draw(g, v, t, dt, st): v = slider values, t = seconds since the last change, st = memory of the experiment.
   h(v) = handles that can be dragged, drag(v, x, y, key) = new values. goals = [text, test]. */
(function () {
  'use strict';
  const PI = Math.PI, TAU = 2 * PI, rad = d => d * PI / 180, deg = r => r * 180 / PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, f = Motion.fmt;
  const C = { ink: '#f1f3ff', soft: '#a9b1e4', dim: '#3a4286', key: '#74b9ff', ex: '#66e2a5', bad: '#ff8f80', sun: '#ffc43d', vio: '#cda6ff', wall: '#262d6b' };
  const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const heat = k => { k = clamp(k, 0, 1); return `rgb(${Math.round(lerp(95, 255, k))},${Math.round(lerp(165, 110, k))},${Math.round(lerp(255, 80, k))})`; };
  const pick = (e, list, max) => list.find(m => e * m <= max) || list[list.length - 1];
  const SIM = window.SIM = {};
  window.SIMC = C;

  /* drawing tools used by every experiment */
  window.Pen = c => {
    const g = {
      c, line(x1, y1, x2, y2, col = C.ink, w = 2.5, dash) { c.beginPath(); c.setLineDash(dash || []); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke(); c.setLineDash([]); },
      poly(p, col, w = 2.5, fill, dash, close) { if (p.length < 2) return; c.beginPath(); c.setLineDash(dash || []); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); if (close || fill) c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (col) { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); } c.setLineDash([]); },
      circ(x, y, r, fill, col, w = 2) { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (col) { c.strokeStyle = col; c.lineWidth = w; c.stroke(); } },
      arc(x, y, r, a, b, col = C.sun, w = 2) { c.beginPath(); c.arc(x, y, r, Math.min(a, b), Math.max(a, b)); c.strokeStyle = col; c.lineWidth = w; c.stroke(); },
      rect(x, y, w, h, fill, col, r = 5, lw = 2) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (col) { c.strokeStyle = col; c.lineWidth = lw; c.stroke(); } },
      text(s, x, y, col = C.ink, size = 15, align = 'center', bold = 600) { if (g.min > size) return; c.font = `${bold} ${size * (g.big || 1)}px Mukta, "Nirmala UI", sans-serif`; c.textAlign = align; c.lineJoin = 'round'; c.strokeStyle = '#161b4d'; c.lineWidth = 4; if (!['#141846', '#1d2350', '#77705a', '#c2382b'].includes(col)) c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); },
      arrow(x1, y1, x2, y2, col = C.ink, w = 3.5, label, dx = 0, dy = 0) { const L = hyp(x2 - x1, y2 - y1); if (L < 3) return; const a = Math.atan2(y2 - y1, x2 - x1), z = Math.min(11, L * .6); g.line(x1, y1, x2 - cos(a) * z * .7, y2 - sin(a) * z * .7, col, w); g.poly([[x2, y2], [x2 - z * cos(a - .45), y2 - z * sin(a - .45)], [x2 - z * cos(a + .45), y2 - z * sin(a + .45)]], col, 1, col); if (label) g.text(label, x2 + cos(a) * 15 + dx, y2 + sin(a) * 15 + 5 + dy, col, 15); },
      glow(x, y, r, col, a = .6) { const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, 'transparent'); c.globalAlpha = a; c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.globalAlpha = 1; },
      fade(a, fn) { c.save(); c.globalAlpha *= a; fn(); c.restore(); },
      at(x, y, a, fn) { c.save(); c.translate(x, y); c.rotate(a); fn(); c.restore(); },
      floor(y, col = C.dim) { c.fillStyle = C.wall; c.fillRect(0, y, 480, 320 - y); g.line(0, y, 480, y, col, 2); },
      spring(x1, y1, x2, y2, n = 9, w = 9, col = C.ink) { const p = [[x1, y1]], a = Math.atan2(y2 - y1, x2 - x1), L = hyp(x2 - x1, y2 - y1); for (let i = 0; i <= n * 2; i++) { const k = .08 + .84 * i / (n * 2), s = i % 2 ? w : -w; p.push([x1 + cos(a) * L * k - sin(a) * s, y1 + sin(a) * L * k + cos(a) * s]); } p.push([x2, y2]); g.poly(p, col, 2.2); },
      run(p, t, speed, gap, r, col) { let L = 0; const seg = p.slice(1).map((q, i) => { const l = hyp(q[0] - p[i][0], q[1] - p[i][1]); L += l; return l; }); for (let d = (t * speed) % gap; d < L; d += gap) { let k = d, i = 0; while (i < seg.length - 1 && k > seg[i]) k -= seg[i++]; const z = seg[i] ? k / seg[i] : 0; g.circ(lerp(p[i][0], p[i + 1][0], z), lerp(p[i][1], p[i + 1][1], z), r, col); } },
      car(x, y, a = 0, col = C.sun) { g.at(x, y, a, () => { g.rect(-27, -24, 54, 20, col, null, 6); g.rect(-21, -21, 12, 9, '#1d2357', null, 2); g.rect(-6, -21, 12, 9, '#1d2357', null, 2); g.rect(9, -21, 13, 9, '#1d2357', null, 2); g.circ(-15, -3, 5.5, '#0d1138', C.ink, 2); g.circ(15, -3, 5.5, '#0d1138', C.ink, 2); }); }
    };
    return g;
  };

  /* ---------- 1. Physical quantities ---------- */
  const DIM = [['a', 'M', 'mass', C.key, 120], ['b', 'L', 'length', C.vio, 240], ['c', 'T', 'time', C.ex, 360]];
  SIM['physical-quantities'] = {
    tip: 'Tap above the line to add a block, or below it to divide by one.',
    draw(g, v, t) {
      g.line(50, 150, 430, 150, C.ink, 4);
      DIM.forEach(([k, s, name, col, x]) => { const n = v[k]; for (let i = 0; i < Math.abs(n); i++) { const grow = clamp(t * 5 - i * .5, 0, 1), y = n > 0 ? 150 - 6 - (i + 1) * 38 : 156 + i * 38; g.fade(Math.max(grow, .2), () => { g.rect(x - 32, y + (n > 0 ? -1 : 1) * (1 - grow) * 14, 64, 34, col, null, 7); g.text(s, x, y + 24 + (n > 0 ? -1 : 1) * (1 - grow) * 14, '#141846', 20, 'center', 800); }); } if (!n) g.text(name, x, 140, C.soft, 14); });
      g.text('multiply', 34, 100, C.soft, 13); g.text('divide', 34, 200, C.soft, 13);
      g.text(window.TOPICS.find(q => q.id === 'physical-quantities').lab.say(v), 240, 302, C.sun, 16, 'center', 800);
    },
    tap(v, x, y) { const d = DIM.find(q => Math.abs(q[4] - x) < 50); return d && y < 280 ? { [d[0]]: v[d[0]] + (y < 150 ? 1 : -1) } : null; },
    goals: [['Build work or energy', v => [v.a, v.b, v.c].join() === '1,2,-2'], ['Build pressure', v => [v.a, v.b, v.c].join() === '1,-1,-2'], ['Build power', v => [v.a, v.b, v.c].join() === '1,2,-3']]
  };

  /* ---------- 2. Vectors ---------- */
  const VO = [150, 246], VK = 24, tipQ = v => [VO[0] + v.Q * cos(rad(v.t)) * VK, VO[1] - v.Q * sin(rad(v.t)) * VK];
  SIM.vectors = {
    tip: 'Drag the round ends of P and Q.', h: v => [[VO[0] + v.P * VK, VO[1], 'P'], [...tipQ(v), 'Q']],
    drag: (v, x, y, k) => k === 'P' ? { P: (x - VO[0]) / VK } : { Q: hyp(x - VO[0], y - VO[1]) / VK, t: deg(Math.atan2(Math.max(0, VO[1] - y), x - VO[0])) },
    draw(g, v, t) {
      const [ox, oy] = VO, p = [ox + v.P * VK, oy], q = tipQ(v), r = [p[0] + q[0] - ox, q[1]];
      for (let i = 0; i <= 19; i++) g.line(6 + i * VK, 6, 6 + i * VK, 318, '#222866', 1); for (let i = 0; i <= 13; i++) g.line(0, oy - 240 + i * VK, 480, oy - 240 + i * VK, '#222866', 1);
      g.poly([VO, p, r, q], null, 0, 'rgba(116,185,255,.12)'); g.line(...q, ...r, C.key, 2, [6, 6]); g.line(...p, ...r, C.ex, 2, [6, 6]);
      g.arrow(ox, oy, ...p, C.key, 5); g.arrow(ox, oy, ...q, C.ex, 5); const low = v.t < 8 || v.t > 172 ? 14 : 0; g.arrow(ox, oy + low, r[0], r[1] + low, C.sun, 6);
      if (v.t) { g.arc(ox, oy, 26, -rad(v.t), 0, C.soft); g.text(v.t + '°', ox + 44 * cos(rad(v.t / 2)), oy - 40 * sin(rad(v.t / 2)) + 5, C.soft, 14); }
      const s = t % 7, path = s < 2 ? [VO, p, s / 2] : s < 4 ? [p, r, (s - 2) / 2] : s > 4.6 && s < 6.6 ? [VO, r, (s - 4.6) / 2] : null;
      if (path) g.circ(lerp(path[0][0], path[1][0], path[2]), lerp(path[0][1], path[1][1], path[2]), 6, '#fff');
      g.text('P = ' + v.P + ' N', (ox + p[0]) / 2, oy + (v.t < 8 || v.t > 172 ? 38 : 24), C.key); g.text('Q = ' + v.Q + ' N', (ox + q[0]) / 2 - 8, (oy + q[1]) / 2 - 10, C.ex, 15, 'end');
      const R = hyp(v.P + v.Q * cos(rad(v.t)), v.Q * sin(rad(v.t))); g.text('R = ' + f(R) + ' N', 466, 34, C.sun, 20, 'end', 800); g.text(s < 4 ? 'Walk P, then Q…' : '…or go straight along R', 14, 34, C.soft, 14, 'start');
    },
    goals: [['With P = 3 and Q = 4, make R exactly 5', v => v.P === 3 && v.Q === 4 && v.t === 90], ['Make R as small as possible with P = 6, Q = 6', v => v.P === 6 && v.Q === 6 && v.t === 180], ['Make two equal forces give a resultant of the same size', v => v.P === v.Q && v.t === 120]]
  };

  /* ---------- 3. Motion graphs ---------- */
  const MG = window.TOPICS.find(t => t.id === 'motion-graphs');
  MG.lab = {
    h: 'Drive the car and watch its graphs draw themselves', p: 'Set u = 10 and a = -2. When does the car stop and turn back? What do the two graphs do at that moment?',
    v: [['u', 'Initial velocity u', -12, 12, 1, 4, 'm/s'], ['a', 'Acceleration a', -3, 3, .5, 1, 'm/s^2']],
    out: v => { const s = P10(v); return [['Displacement after 10 s', s, 'm'], ['Distance after 10 s', Motion.distance([[0, v.u], [10, v.u + 10 * v.a]]), 'm'], ['Velocity at 10 s', v.u + 10 * v.a, 'm/s'], ['Turns back at', v.a && -v.u / v.a > 0 && -v.u / v.a < 10 ? f(-v.u / v.a) + ' s' : 'never']]; },
    say: v => !v.a ? (v.u ? 'Constant velocity: the v-t line is flat and the s-t line is straight.' : 'At rest: both lines lie flat.') : v.u * v.a < 0 ? 'u and a have opposite signs, so the car slows down first, then turns back.' : 'The car speeds up, so the s-t graph curves away.'
  };
  const P10 = v => 10 * v.u + 50 * v.a;
  function mini(g, x, y, w, h, yr, title, col, fn, T, opt = {}) {
    const X = q => x + q / 10 * w, Y = q => y + h - (q - yr[0]) / (yr[1] - yr[0]) * h; g.rect(x, y, w, h, '#1b2158', null, 3);
    for (let i = 0; i <= 5; i++) g.line(X(i * 2), y, X(i * 2), y + h, '#2d3575', 1);
    if (opt.fill) for (const [a, b] of opt.fill) { const p = [[X(a), Y(0)]]; for (let i = 0; i <= 20; i++) { const q = lerp(a, b, i / 20); p.push([X(q), Y(fn(q))]); } p.push([X(b), Y(0)]); g.poly(p, null, 0, fn((a + b) / 2) < 0 ? 'rgba(255,143,128,.4)' : 'rgba(116,185,255,.4)'); }
    g.line(x, y, x, y + h, C.soft, 2); g.line(x, Y(0), x + w, Y(0), C.soft, 2);
    const p = []; for (let i = 0; i <= 60; i++) { const q = T * i / 60; p.push([X(q), Y(fn(q))]); } g.poly(p, col, 3.5); if (opt.m != null) { const z = 1.6, a = [], m = opt.m; for (const d of [-z, z]) { const yy = clamp(Y(fn(T) + m * d), y, y + h); a.push([X(T) + (Y(fn(T)) - yy) / ((h / (yr[1] - yr[0])) * (m || 1e-9)) * (w / 10), m ? yy : Y(fn(T))]); } if (!m) { a[0][0] = X(T) - 24; a[1][0] = X(T) + 24; } g.poly(a, C.vio, 2.5, null, [5, 4]); }
    g.circ(X(T), Y(fn(T)), 6, '#fff'); g.text(title, x + w / 2, y - 8, col, 15, 'center', 800); g.text(f(yr[1]), x - 4, y + 11, C.soft, 12, 'end'); if (yr[0]) g.text(f(yr[0]), x - 4, y + h, C.soft, 12, 'end'); g.text('0', x - 4, Y(0) + 4, C.soft, 12, 'end'); g.text('10 s', x + w, y + h + 16, C.soft, 12, 'end');
  }
  let hold = null; // keeps the v-t scale steady while a finger is on the graph
  const vAxis = v => { const a = Motion.axis(Math.min(v.u, v.u + 10 * v.a), Math.max(v.u, v.u + 10 * v.a)); return hold ? Motion.axis(Math.min(a[0], hold[0]), Math.max(a[1], hold[1])) : a; }, vY = (v, q) => { const a = vAxis(v); return 286 - (q - a[0]) / (a[1] - a[0]) * 150; };
  SIM['motion-graphs'] = {
    tip: 'Drag the two ends of the v-t line.', h: v => [[286, vY(v, v.u), 'u'], [466, vY(v, v.u + 10 * v.a), 'a']],
    drag: (v, x, y, key) => { const a = vAxis(v), q = a[0] + (286 - y) / 150 * (a[1] - a[0]); return key === 'u' ? { u: q } : { a: (q - v.u) / 10 }; },
    still: 7,
    draw(g, v, t) {
      hold = g.dragging ? vAxis(v) : null; const T = g.dragging ? 10 : Math.min(10, t % 12), s = x => v.u * x + v.a * x * x / 2, w = x => v.u + v.a * x, t0 = v.a ? -v.u / v.a : -1, turn = t0 > 0 && t0 < 10, ss = [s(10), 0].concat(turn ? [s(t0)] : []), ys = Motion.axis(Math.min(...ss), Math.max(...ss)), yv = vAxis(v);
      g.c.fillStyle = C.wall; g.c.fillRect(0, 62, 480, 24); g.line(0, 74, 480, 74, C.soft, 1.5, [12, 10]); const X = q => 40 + (q - ys[0]) / (ys[1] - ys[0]) * 400; for (let i = 0; i <= 5; i++) { const q = lerp(ys[0], ys[1], i / 5); g.text(f(q) + (i === 5 ? ' m' : ''), X(q), 102, C.soft, 12); }
      const x = X(s(T)), m = w(T); g.car(x, 70, 0, C.sun); if (Math.abs(m) > .05) g.arrow(x, 28, x + clamp(m * 4, -80, 80), 28, C.ex, 4); g.text(Math.abs(m) < .15 ? 'at rest' : 'v = ' + f(m, 1) + ' m/s', clamp(x, 140, 420), 18, C.ex, 15);
      mini(g, 44, 136, 180, 150, ys, 's-t: slope = velocity', C.vio, s, T, { m }); mini(g, 286, 136, 180, 150, yv, 'v-t: area = displacement', C.key, w, T, { fill: turn && T > t0 ? [[0, t0], [t0, T]] : [[0, T]] }); g.line(286, vY(v, v.u), 466, vY(v, w(10)), C.key, 1.5, [4, 6]);
      g.text('t = ' + f(T, 1) + ' s', 10, 22, C.sun, 18, 'start', 800);
    },
    goals: [['Make the car stop at exactly 5 s and come back', v => v.a && -v.u / v.a === 5], ['Finish exactly where you started after 10 s', v => v.u && P10(v) === 0], ['Draw a flat v-t graph below the axis', v => v.u < 0 && !v.a]]
  };

  /* ---------- 4. Projectiles ---------- */
  const PO = [34, 280], PK = 4.7;
  SIM.equations = {
    tip: 'Drag the end of the arrow to aim.', still: 1.9, h: v => [[PO[0] + v.u * 3.2 * cos(rad(v.t)), PO[1] - v.u * 3.2 * sin(rad(v.t)), 'u']],
    drag: (v, x, y) => ({ u: hyp(x - PO[0], PO[1] - y) / 3.2, t: deg(Math.atan2(PO[1] - y, x - PO[0])) }),
    draw(g, v, t, dt, st) {
      const ux = v.u * cos(rad(v.t)), uy = v.u * sin(rad(v.t)), T = 2 * uy / 10, at = q => [PO[0] + ux * q * PK, PO[1] - (uy * q - 5 * q * q) * PK], path = Array.from({ length: 41 }, (_, i) => at(T * i / 40)), key = v.u + ',' + v.t;
      if (st.key !== key) { if (st.path && t < .1 && !g.dragging) { st.old = [...(st.old || []), st.path].slice(-3); } st.key = key; st.path = path; }
      g.floor(280); (st.old || []).forEach(p => g.poly(p, '#4a53a3', 2, null, [3, 6])); for (let i = 1; i <= 9; i++) g.text(i * 10 + '', PO[0] + i * 10 * PK, 298, C.soft, 12); g.text('metres', 34, 314, C.soft, 12, 'start');
      const fx = PO[0] + 60 * PK; g.line(fx, 280, fx, 244, C.ink, 3); g.poly([[fx, 244], [fx + 22, 252], [fx, 260]], C.bad, 1, C.bad);
      g.poly(path, C.soft, 2, null, [5, 6]); g.at(...PO, -rad(v.t), () => g.rect(-12, -9, 40, 18, C.key, null, 8)); g.circ(...PO, 12, C.dim, C.ink);
      const q = Math.min(T, t % (T + 1.3)), [x, y] = at(q), vy = uy - 10 * q; g.poly(Array.from({ length: 30 }, (_, i) => at(q * i / 29)), C.sun, 3.5);
      if (q < T) { g.arrow(x, y, x + ux * 2.2, y, C.ex, 3.5); g.arrow(x, y, x, y - vy * 2.2, C.bad, 3.5); } g.circ(x, y, 8, C.sun, '#fff');
      const top = at(T / 2); g.text('H = ' + f(uy * uy / 20, 1) + ' m', clamp(top[0], 70, 410), Math.max(20, top[1] - 14), C.vio); if (q >= T) g.text('R = ' + f(ux * T, 1) + ' m', clamp(x, 50, 430), 262, C.sun, 17, 'center', 800);
      g.text('horizontal velocity: constant', 470, 22, C.ex, 13, 'end'); g.text('vertical velocity: changes by g', 470, 40, C.bad, 13, 'end');
    },
    goals: [['Hit the flag at 60 m', v => Math.abs(v.u ** 2 * sin(rad(2 * v.t)) / 10 - 60) <= 2], ['Hit the flag with a steeper shot (more than 45°)', v => v.t > 45 && Math.abs(v.u ** 2 * sin(rad(2 * v.t)) / 10 - 60) <= 2], ['Reach a height of 40 m', v => (v.u * sin(rad(v.t))) ** 2 / 20 >= 40]]
  };

  /* ---------- 5. Dynamics ---------- */
  const slides = v => Math.tan(rad(v.t)) > v.m + 1e-9, accel = v => slides(v) ? 10 * (sin(rad(v.t)) - v.m * cos(rad(v.t))) : 0;
  SIM.dynamics = {
    tip: 'Drag the top of the plane to tilt it.', h: v => [[60 + 300 * cos(rad(v.t)), 284 - 300 * sin(rad(v.t)), 't']], drag: (v, x, y) => ({ t: deg(Math.atan2(284 - y, x - 60)) }), still: 0,
    draw(g, v, t) {
      const a = rad(v.t), c = cos(a), s = sin(a), A = accel(v), go = Math.max(0, t % 5 - .6), d = Math.max(30, 225 - .5 * A * go * go * 22), bx = 60 + d * c, by = 284 - d * s; g.floor(284);
      g.poly([[60, 284], [60 + 300 * c, 284 - 300 * s], [60 + 300 * c, 284]], C.key, 3, 'rgba(116,185,255,.15)'); if (v.t) { g.arc(60, 284, 44, -a, 0, C.sun); g.text(v.t + '°', 60 + 66 * cos(a / 2), 288 - 62 * sin(a / 2), C.sun, 16); }
      g.at(bx, by, -a, () => { g.rect(-22, -40, 44, 40, '#8a5cf6', '#fff', 5); g.text(v.M + ' kg', 0, -15, '#fff', 13); });
      const ox = bx - 20 * s, oy = by - 20 * c, W = 78, pull = W * s, fr = slides(v) ? v.m * W * c : pull; g.arrow(ox, oy, ox, oy + W, C.bad, 4, 'mg', 0, 0); g.arrow(ox, oy, ox - W * c * s, oy - W * c * c, C.key, 4, 'R'); if (fr > 2) g.arrow(ox + 24 * c, oy - 24 * s, ox + (24 + fr) * c, oy - (24 + fr) * s, C.ex, 4, 'friction', 22, -8); if (pull > 2) g.arrow(ox - 24 * c, oy + 24 * s, ox - (24 + pull) * c, oy + (24 + pull) * s, C.sun, 4);
      g.text(slides(v) ? 'It slides: a = ' + f(A) + ' m/s²' : 'It stays still', 468, 30, slides(v) ? C.bad : C.ex, 18, 'end', 800); g.text('tan θ = ' + f(Math.tan(a)) + (slides(v) ? '  >  ' : '  ≤  ') + 'μ = ' + f(v.m), 468, 52, C.soft, 14, 'end'); g.text('yellow arrow: mg sin θ', 14, 24, C.sun, 13, 'start');
    },
    goals: [['With μ = 0.5, find the first angle at which it slides', v => v.m === .5 && v.t === 27], ['Keep the block still at 40°', v => v.t === 40 && !slides(v)], ['Make it accelerate at more than 7 m/s²', v => accel(v) > 7]]
  };

  /* ---------- 6. Collisions ---------- */
  const hit = v => { const V = (v.a * v.u + v.b * v.w) / (v.a + v.b), k = v.e * (v.u - v.w); return [V - v.b * k / (v.a + v.b), V + v.a * k / (v.a + v.b)]; };
  SIM['work-energy'] = {
    tip: 'Drag the two arrows at the top to set the speeds before the collision.', h: v => [[40 + v.u * 7, 34, 'u'], [380 + v.w * 7, 34, 'w']], drag: (v, x, y, key) => key === 'u' ? { u: (x - 40) / 7 } : { w: (x - 380) / 7 },
    still: 2,
    draw(g, v, t) {
      const [p, q] = hit(v), s = t % 3.6 - 1.4, z = 13, wa = 36 + v.a * 4, wb = 36 + v.b * 4, X = 225, after = s > 0, x1 = X - wa / 2 + (after ? p : v.u) * z * s, x2 = X + wb / 2 + (after ? q : v.w) * z * s; g.floor(170); g.text('before, cart 1', 40, 18, C.key, 13, 'start'); g.arrow(40, 34, 40 + v.u * 7, 34, C.key, 4); g.text('before, cart 2', 380, 18, C.ex, 13); if (v.w) g.arrow(380, 34, 380 + v.w * 7, 34, C.ex, 4);
      const cart = (x, w, col, m, vel) => { g.rect(x - w / 2, 170 - 12 - w * .7, w, w * .7, col, '#fff', 6); g.circ(x - w / 3.4, 163, 7, '#0d1138', C.ink); g.circ(x + w / 3.4, 163, 7, '#0d1138', C.ink); g.text(m + ' kg', x, 170 - 12 - w * .35 + 5, '#141846', 14, 'center', 800); const y = 170 - 30 - w * .7; if (Math.abs(vel) > .05) g.arrow(x, y, x + clamp(vel * 7, -90, 90), y, C.ink, 3.5); g.text(f(vel) + ' m/s', clamp(x, 40, 440), y - 12, col, 15); };
      cart(x1, wa, C.key, v.a, after ? p : v.u); cart(x2, wb, C.ex, v.b, after ? q : v.w); if (s > 0 && s < .25) { g.glow(X, 130, 70, C.sun, 1 - s * 4); }
      const K = (a, b) => .5 * v.a * a * a + .5 * v.b * b * b, k0 = K(v.u, v.w), k1 = K(p, q), W = 300, bar = (y, a, b, name, lost) => { g.text(name, 94, y + 14, C.soft, 13, 'end'); g.rect(104, y, W * a / k0, 18, C.key, null, 3); g.rect(104 + W * a / k0, y, W * b / k0, 18, C.ex, null, 3); if (lost > .5) { g.rect(104 + W * (a + b) / k0, y, W * lost / k0, 18, '#7a3550', C.bad, 3, 1.5); } };
      bar(206, .5 * v.a * v.u ** 2, .5 * v.b * v.w ** 2, 'before', 0); bar(234, .5 * v.a * p * p, .5 * v.b * q * q, 'after', k0 - k1); g.text('Kinetic energy', 104, 199, C.ink, 14, 'start'); g.text(f(k0, 1) + ' J', 412, 220, C.ink, 14, 'start'); g.text(f(k1, 1) + ' J', 412, 248, C.ink, 14, 'start');
      g.text(k0 - k1 > .05 ? f(k0 - k1, 1) + ' J became heat and sound. Momentum is still ' + f(v.a * v.u + v.b * v.w, 1) + ' kg m/s.' : 'No kinetic energy lost. Momentum stays ' + f(v.a * v.u + v.b * v.w, 1) + ' kg m/s.', 240, 286, k0 - k1 > .05 ? C.bad : C.ex, 15);
    },
    goals: [['Make the two carts exchange velocities', v => v.a === v.b && v.e === 1], ['Make them stick together', v => v.e === 0], ['Stop a 2 kg cart dead against a resting 4 kg cart', v => v.a === 2 && v.b === 4 && v.w === 0 && Math.abs(hit(v)[0]) < .01]]
  };

  /* ---------- 7. Circular motion ---------- */
  const bendR = r => 110 * Math.pow(r / 200, .35);
  SIM['circular-motion'] = {
    tip: 'Drag the end of the dashed line to change the bend.', h: v => [[190 + bendR(v.r) * cos(-.9), 165 + bendR(v.r) * sin(-.9), 'r']], drag: (v, x, y) => ({ r: 200 * Math.pow(Math.max(1, hyp(x - 190, y - 165)) / 110, 1 / .35) }),
    still: .6,
    draw(g, v, t, dt, st) {
      const cx = 190, cy = 165, Rp = bendR(v.r), k = Rp / v.r, need = v.v * v.v / v.r, can = v.m * 10, safe = need <= can + 1e-9, w = v.v / v.r * 4;
      g.circ(cx, cy, Rp, null, '#39417f', 46); g.circ(cx, cy, Rp, null, C.soft, 1.5); g.circ(cx, cy, 3, C.ink); g.line(cx, cy, cx + Rp * cos(-.9), cy + Rp * sin(-.9), C.soft, 1.5, [4, 5]); g.text('r = ' + v.r + ' m', cx, cy + 18, C.ink, 13);
      let x, y, h, n; const go = .25 + .9 / Math.max(w, .4); let q = t; if (!safe) q = t % (go + 2.4);
      const a = -PI + w * Math.min(q, safe ? q : go); x = cx + Rp * cos(a); y = cy + Rp * sin(a); h = a + PI / 2; n = [-cos(a), -sin(a)];
      if (!safe && q > go) { const r2 = v.v * v.v / can * k, c2 = [x + n[0] * r2, y + n[1] * r2], b = a + v.v * 4 * k / r2 * (q - go); const skid = []; for (let i = 0; i <= 20; i++) { const z = lerp(a, b, i / 20); skid.push([c2[0] + r2 * cos(z), c2[1] + r2 * sin(z)]); } g.poly(skid, C.bad, 4, null, [8, 7]); x = c2[0] + r2 * cos(b); y = c2[1] + r2 * sin(b); h = b + PI / 2; n = [-cos(b), -sin(b)]; g.text('It skids!', cx, cy - 12, C.bad, 20, 'center', 800); }
      g.at(x, y, h, () => { g.rect(-19, -10, 38, 20, C.sun, '#fff', 6); g.rect(4, -7, 8, 14, '#1d2357', null, 2); }); g.arrow(x, y, x + cos(h) * 52, y + sin(h) * 52, C.ex, 4, 'v'); g.arrow(x, y, x + n[0] * 46, y + n[1] * 46, C.bad, 4);
      const top = Math.max(need, can, 1) * 1.1, bar = (bx, val, col, a1, a2) => { const H = 190 * val / top; g.rect(bx, 250 - H, 34, H, col, null, 4); g.text(f(val, 1), bx + 17, 242 - H, col, 15); g.text(a1, bx + 17, 270, C.soft, 13); g.text(a2, bx + 17, 285, C.soft, 13); }; bar(352, need, safe ? C.ex : C.bad, 'needed', 'v²/r'); bar(414, can, C.key, 'friction', 'can give'); g.text('m/s²', 416, 306, C.soft, 12); g.text('Seen from above, 4 times faster than real', 12, 310, C.soft, 12, 'start');
    },
    goals: [['With r = 60 m and μ = 0.4, find the fastest safe speed', v => v.r === 60 && v.m === .4 && v.v === 15], ['Wet road: set μ = 0.2 and still turn safely at 20 m/s', v => Math.abs(v.m - .2) < .001 && v.v === 20 && 400 / v.r <= 2 + 1e-9], ['Make the car skid', v => v.v * v.v / v.r > v.m * 10 + 1e-9]]
  };

  /* ---------- 8. Gravitation ---------- */
  const GM = 6.67e-11 * 6e24, orbitT = h => TAU * Math.sqrt((6.4e6 + h * 1e3) ** 3 / GM) / 3600;
  const STARS = Array.from({ length: 60 }, () => [rnd() * 480, rnd() * 320, rnd() * 1.3 + .3]);
  SIM.gravitation = {
    tip: 'Drag the edge of the Earth. A smaller Earth means a higher orbit.', h: v => [[190, 162 + 132 * 6400 / (6400 + v.h), 'h']], drag: (v, x, y) => ({ h: 6400 * (132 / clamp(y - 162, 10, 131) - 1) }),
    still: .5,
    draw(g, v, t) {
      STARS.forEach(s => g.circ(s[0], s[1], s[2], '#8d95d6')); const cx = 190, cy = 162, r = 132, R = r * 6400 / (6400 + v.h), T = orbitT(v.h), a = -TAU * t / T - .6, e = -TAU * t / 24 - .6;
      g.glow(cx, cy, R * 1.25, '#3b82f6', .5); g.circ(cx, cy, R, '#2563c9', '#9cc9ff'); g.at(cx, cy, e, () => { g.c.save(); g.c.beginPath(); g.c.arc(0, 0, R, 0, TAU); g.c.clip(); [[.45, .25, .34], [-.4, .5, .3], [-.35, -.45, .4], [.5, -.5, .2]].forEach(q => g.circ(q[0] * R, q[1] * R, q[2] * R, '#3fa66b')); g.c.restore(); g.line(R * .82, 0, R, 0, C.bad, 4); g.circ(R, 0, 4, C.bad); });
      g.circ(cx, cy, r, null, '#5a64b8', 1.5); for (let i = 1; i < 26; i++) g.fade(1 - i / 26, () => g.circ(cx + r * cos(a + i * .035), cy + r * sin(a + i * .035), 2.4, C.sun));
      const x = cx + r * cos(a), y = cy + r * sin(a); g.arrow(x, y, x + sin(a) * 46, y - cos(a) * 46, C.ex, 4, 'v'); g.arrow(x, y, x - cos(a) * Math.min(38, r - 10), y - sin(a) * Math.min(38, r - 10), C.bad, 4); g.at(x, y, a, () => { g.rect(-5, -17, 10, 10, C.key, null, 1); g.rect(-5, 7, 10, 10, C.key, null, 1); g.rect(-7, -7, 14, 14, '#fff', null, 3); });
      const geo = Math.abs(v.h - 35900) <= 300; g.text('One orbit', 466, 60, C.soft, 13, 'end'); g.text(f(T, 1) + ' hours', 466, 82, C.sun, 20, 'end', 800); g.text('Speed', 466, 118, C.soft, 13, 'end'); g.text(f(Math.sqrt(GM / (6.4e6 + v.h * 1e3)) / 1000) + ' km/s', 466, 140, C.ex, 20, 'end', 800); g.text(geo ? 'Above the red spot' : 'Red spot: a place on', 466, 180, geo ? C.sun : C.soft, 13, 'end'); g.text(geo ? 'This is geostationary' : 'the turning Earth', 466, 197, geo ? C.sun : C.soft, 13, 'end'); g.text('Drawn to scale. 1 second here = 1 hour.', 12, 312, C.soft, 12, 'start');
    },
    goals: [['Make the satellite stay above the red spot', v => Math.abs(v.h - 35900) <= 300], ['Find the height where g is half its surface value', v => Math.abs(GM / (6.4e6 + v.h * 1e3) ** 2 - 4.9) < .16], ['Make one orbit take about 12 hours', v => Math.abs(orbitT(v.h) - 12) < .1]]
  };

  /* ---------- 9. Elasticity ---------- */
  const ext = v => v.F * v.l / (PI * (v.r / 1000) ** 2) / (v.Y * 1e9) * 1000;
  SIM.elasticity = {
    tip: 'Drag the edge of the wire’s end view to make it thicker.', h: v => [[400 + v.r * 30, 216, 'r']], drag: (v, x) => ({ r: (x - 400) / 30 }),
    still: 4,
    draw(g, v, t) {
      const e = ext(v), m = pick(e, [60, 30, 15, 6, 3, 1], 120), L0 = 70 + v.l * 14, x = 150, dx = e * m * (1 - Math.exp(-1.8 * t) * cos(9 * t)), y = 26 + L0 + dx, w = 1 + v.r * 6; g.rect(70, 12, 160, 14, C.dim, C.soft, 3);
      g.line(x, 26, x, y, v.Y >= 160 ? '#cfd6ff' : '#ffb27a', w); g.line(84, 26 + L0, 330, 26 + L0, C.soft, 1.5, [5, 5]); g.text('first length', 336, 31 + L0, C.soft, 13, 'start'); if (e * m > 10) { g.line(x + 46, 26 + L0, x + 46, 26 + L0 + e * m, C.sun, 3); g.text(f(e) + ' mm', x + 54, 32 + L0 + e * m / 2, C.sun, 18, 'start', 800); }
      const s = 20 + Math.sqrt(v.F) * 2; if (v.F) { g.rect(x - s / 2, y, s, s * .85, C.key, '#fff', 4); g.text(v.F + ' N', x, y + s * .42 + 6, '#141846', 14, 'center', 800); }
      g.circ(400, 216, 34, '#1b2158', C.soft); g.circ(400, 216, v.r * 30, v.Y >= 160 ? '#cfd6ff' : '#ffb27a'); g.text('wire, end view', 400, 268, C.soft, 13); g.text('Stored energy', 400, 40, C.soft, 13); g.text(Motion.sci(.5 * v.F * e / 1000).replace(/<sup>(.*?)<\/sup>/, (_, q) => [...q].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] || '⁻').join('')) + ' J', 400, 64, C.ex, 18, 'center', 800); g.text(`Stretch drawn larger than real (1 mm = ${m} units)`, 12, 312, C.soft, 12, 'start');
    },
    goals: [['Stretch a 2 m steel wire (200 GPa) by 5 mm or more', v => v.Y === 200 && v.l === 2 && ext(v) >= 5], ['Hold 200 N with a stretch of less than 0.5 mm', v => v.F === 200 && ext(v) < .5], ['Store more than 1 J', v => .5 * v.F * ext(v) / 1000 > 1]]
  };

  /* ---------- 10. Heat and temperature ---------- */
  const TY = c => 272 - (c + 100) / 220 * 226;
  SIM['heat-temperature'] = {
    keep: 1, still: 1, tip: 'Drag the red level of the thermometer.', h: v => [[404, TY(v.c), 'c']], drag: (v, x, y) => ({ c: (272 - y) / 226 * 220 - 100 }),
    draw(g, v, t, dt, st) {
      const K = v.c + 273.15, ph = v.c < 0 ? 0 : v.c < 100 ? 1 : 2, B = [24, 40, 316, 284], top = ph === 1 ? 140 : B[1]; st.p = st.p || Array.from({ length: 35 }, (_, i) => ({ hx: 60 + i % 7 * 37, hy: 112 + Math.floor(i / 7) * 37, x: 60 + i % 7 * 37, y: 112 + Math.floor(i / 7) * 37, a: rnd() * TAU, z: rnd() * 9 }));
      g.rect(B[0], B[1], B[2] - B[0], B[3] - B[1], '#1b2158', C.soft, 8); if (ph === 1) g.rect(B[0] + 2, top - 12, B[2] - B[0] - 4, B[3] - top + 10, 'rgba(80,140,255,.22)', null, 6); const sp = Math.sqrt(K) * (ph === 2 ? 11 : 3.4), col = heat((v.c + 60) / 190);
      st.p.forEach(p => { if (ph === 0) { const a = Math.sqrt(K) * .22; p.x += (p.hx + sin(t * 23 + p.z) * a - p.x) * Math.min(1, dt * 12); p.y += (p.hy + cos(t * 19 + p.z * 2) * a - p.y) * Math.min(1, dt * 12); } else { p.a += (rnd() - .5) * (ph === 1 ? 10 : .4) * dt * 4; p.x += cos(p.a) * sp * dt; p.y += sin(p.a) * sp * dt; if (p.x < B[0] + 9 || p.x > B[2] - 9) { p.a = PI - p.a; p.x = clamp(p.x, B[0] + 9, B[2] - 9); } if (p.y < top || p.y > B[3] - 9) { p.a = -p.a; p.y = clamp(p.y, top, B[3] - 9); } } g.circ(p.x, p.y, 8, col, '#141846', 1.5); });
      g.text(['Ice: molecules vibrate in fixed places', 'Water: molecules slide past each other', 'Steam: molecules fly freely'][ph], 170, 26, col, 15, 'center', 800); g.text('Average kinetic energy rises with temperature', 170, 306, C.soft, 13);
      g.rect(393, 34, 22, 244, '#1b2158', C.ink, 11); g.rect(398, TY(v.c), 12, 278 - TY(v.c), C.bad, null, 5); g.circ(404, 284, 17, C.bad, C.ink); [0, 100].forEach(q => { g.line(416, TY(q), 426, TY(q), C.ink, 2); g.text(q + '°C', 430, TY(q) + 5, C.soft, 13, 'start'); }); g.text(f(v.c) + ' °C', 384, 60, C.bad, 15, 'end', 800); g.text(f(v.c * 1.8 + 32, 1) + ' °F', 384, 80, C.sun, 15, 'end', 800); g.text(f(K, 0) + ' K', 384, 100, C.key, 15, 'end', 800);
    },
    goals: [['Find where °C and °F show the same number', v => v.c === -40], ['Just melt the ice', v => v.c === 0], ['Turn all of it to steam', v => v.c >= 100]]
  };

  /* ---------- 11. Thermal expansion ---------- */
  SIM['thermal-expansion'] = {
    tip: 'Drag the gas knob under the flames.', h: v => [[80 + v.t * 1.8, 230, 't']], drag: (v, x) => ({ t: (x - 80) / 1.8 }),
    still: 3,
    draw(g, v, t) {
      const e = v.l * v.a * v.t / 1000, m = pick(e, [30, 12, 5, 2, 1, .6], 110), k = 1 - Math.exp(-1.5 * t), L = 250 + e * m * k, hot = v.t / 100 * k; g.rect(20, 90, 24, 110, C.dim, C.soft, 3); g.rect(44, 120, L, 50, heat(hot), '#fff', 4);
      const n = 11; for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const A = .6 + hot * 5; g.circ(44 + L * (i + .5) / n + sin(t * 26 + i * 2 + j) * A, 133 + j * 24 + cos(t * 23 + i) * A, 6, 'rgba(20,24,70,.55)'); }
      const flames = Math.round(v.t / 20); for (let i = 0; i < flames; i++) { const x = 80 + i * 45, h = 24 + sin(t * 12 + i * 2) * 5; g.poly([[x - 10, 214], [x, 214 - h], [x + 10, 214]], null, 0, C.sun); g.poly([[x - 5, 214], [x, 214 - h * .55], [x + 5, 214]], null, 0, C.bad); }
      g.line(80, 230, 260, 230, C.dim, 6); g.line(80, 230, 80 + v.t * 1.8, 230, C.bad, 6); g.circ(80 + v.t * 1.8, 230, 9, C.sun, '#fff'); g.text('gas', 58, 235, C.soft, 13); g.line(294, 84, 294, 206, C.soft, 2, [5, 5]); g.text('before', 294, 76, C.soft, 13); if (e * m > 4) { g.arrow(294, 232, 294 + e * m, 232, C.sun, 4); } g.text('grew by ' + f(e) + ' mm', 294, 258, C.sun, 19, 'start', 800); g.text(`A ${v.l} m rod heated by ${v.t} K`, 44, 60, C.ink, 16, 'start'); g.text('The atoms vibrate more, so they stay farther apart.', 12, 290, C.ink, 14, 'start'); g.text('Expansion drawn much larger than real.', 12, 310, C.soft, 12, 'start');
    },
    goals: [['Make the rod grow by 10 mm (9.5 to 10.5)', v => Math.abs(v.l * v.a * v.t / 1000 - 10) <= .5], ['Double the starting expansion by changing only the temperature', v => v.l === 12 && v.a === 12 && v.t === 60], ['Make aluminium (α = 23) grow 20 mm or more', v => v.a === 23 && v.l * v.a * v.t / 1000 >= 20]]
  };

  /* ---------- 12. Quantity of heat ---------- */
  const mixT = v => { const a = v.m * v.s, b = v.w * 4200; return (a * v.h + b * 20) / (a + b); };
  SIM['quantity-of-heat'] = {
    tip: 'Drag the water level up or down.', h: v => [[200, 210 - v.w * 45, 'w']], drag: (v, x, y) => ({ w: (210 - y) / 45 }),
    still: 7,
    draw(g, v, t) {
      const T = mixT(v), q = t % 9, s = Math.max(0, q - 1), d = Math.exp(-1.1 * s), hm = q < 1 ? v.h : T + (v.h - T) * d, hw = q < 1 ? 20 : T - (T - 20) * d, lev = 250 - 40 - v.w * 45, w = 30 + v.m * 16, y = q < 1 ? lerp(20, 246 - w, q * q) : 246 - w;
      g.rect(40, 100, 190, 154, '#1b2158', null, 8); g.rect(44, lev, 182, 250 - lev, heat((hw - 10) / 85), null, 5); g.fade(.5, () => { for (let i = 0; i < 5; i++) if (q > 1 && hm - hw > 4) g.circ(135 + (i - 2) * 14, lerp(246 - w, lev + 6, (t * .9 + i * .21) % 1), 3 + i % 3, '#fff'); }); g.line(40, 96, 40, 254, C.ink, 3); g.line(230, 96, 230, 254, C.ink, 3); g.line(40, 254, 230, 254, C.ink, 3);
      g.rect(135 - w / 2, y, w, w, heat((hm - 10) / 85), '#fff', 5); g.text(f(hm, 0) + '°', 135, y + w / 2 + 6, '#141846', 16, 'center', 800); if (q > 1 && hm - hw > 1) for (let i = 0; i < 4; i++) { const z = (t * 1.1 + i / 4) % 1, a = i * 1.57 + .6; g.fade((1 - z) * d, () => g.circ(135 + cos(a) * (w / 2 + z * 36), y + w / 2 + sin(a) * (w / 2 + z * 20), 5, C.sun)); } g.text('water ' + f(hw, 1) + '°C', 135, 276, C.key, 16, 'center', 800);
      const X = z => 280 + z / 8 * 180, Y = z => 250 - z / 100 * 190; g.rect(280, 60, 180, 190, '#1b2158', null, 3); g.line(280, 60, 280, 250, C.soft); g.line(280, 250, 460, 250, C.soft); const c = fn => Array.from({ length: 41 }, (_, i) => { const z = q * i / 40; return [X(z * 8 / 9), Y(fn(z))]; }); g.poly(c(z => z < 1 ? v.h : T + (v.h - T) * Math.exp(-1.1 * (z - 1))), C.bad, 3.5); g.poly(c(z => z < 1 ? 20 : T - (T - 20) * Math.exp(-1.1 * (z - 1))), C.key, 3.5); if (q > 4.5) { g.line(280, Y(T), 460, Y(T), C.sun, 1.5, [5, 5]); g.text('both ' + f(T, 1) + '°C', 455, Y(T) - 8, C.sun, 16, 'end', 800); } g.text('temperature', 284, 52, C.soft, 13, 'start'); g.text('time', 460, 268, C.soft, 13, 'end'); g.text('Heat lost by metal = heat gained by water', 240, 308, C.ink, 14);
    },
    goals: [['Get a final temperature above 40°C', v => mixT(v) > 40], ['Make the final temperature exactly halfway', v => Math.abs(mixT(v) - (v.h + 20) / 2) < .2], ['Drop in the metal but warm the water by less than 1°C', v => mixT(v) - 20 < 1]]
  };

  /* ---------- 13. Heat flow ---------- */
  const flow = v => v.k * v.A * v.d / (v.l / 1000);
  SIM['heat-flow'] = {
    tip: 'Drag the edge of the wall to make it thicker.', h: v => [[232 + v.l * .55, 140, 'l']], drag: (v, x) => ({ l: (x - 232) / .55 }),
    keep: 1, still: 5,
    draw(g, v, t, dt, st) {
      const P = flow(v), rate = clamp(.35 * Math.sqrt(P), .3, 28), w = 14 + v.l * 1.1, x0 = 225 - w / 2, hot = clamp(.45 + v.d / 55, 0, 1); let z = g.c.createLinearGradient(0, 0, 480, 0); z.addColorStop(0, '#6b2f45'); z.addColorStop(.42, '#3d2a58'); z.addColorStop(.58, '#1b2868'); z.addColorStop(1, '#16307a'); g.c.fillStyle = z; g.c.fillRect(0, 30, 480, 220);
      z = g.c.createLinearGradient(x0, 0, x0 + w, 0); z.addColorStop(0, heat(hot)); z.addColorStop(1, heat(.05)); g.rect(x0, 30, w, 220, z, '#fff', 3); st.p = st.p || []; st.q = (st.q || 0) + rate * dt; while (st.q > 1 && st.p.length < 160) { st.q--; st.p.push([rnd() * 20, 50 + rnd() * 180]); } st.p = st.p.filter(p => (p[0] += 95 * dt) < 480); st.p.forEach(p => { g.glow(p[0], p[1], 11, C.sun, .7); g.circ(p[0], p[1], 3.5, C.sun); });
      const ya = 210 - Math.min(140, 30 + v.d * 3.6), yb = 210; g.poly([[0, ya], [x0, ya], [x0 + w, yb], [480, yb]], '#fff', 3); g.text('warm side', 60, ya - 10, '#fff', 14); g.text(v.d + ' K colder', 420, yb - 10, '#fff', 14); g.text(v.l + ' mm', 225, 22, C.ink, 15); g.text(f(P, P < 10 ? 2 : 0) + ' W', 240, 275, C.sun, 24, 'center', 800); g.text('heat passing through every second', 240, 291, C.soft, 13); g.text('more dots: more heat', 468, 313, C.soft, 12, 'end'); g.text('white line: temperature', 12, 313, C.soft, 12, 'start');
    },
    goals: [['Cut the heat loss below 100 W', v => flow(v) < 100], ['Keep glass (k = 0.8) but lose less than 200 W', v => v.k === .8 && flow(v) < 200], ['Make a temperature gradient above 5000 K/m', v => v.d / (v.l / 1000) > 5000]]
  };

  /* ---------- 14. Ideal gas ---------- */
  const gasP = v => v.n * 8.31 * v.T / (v.V / 1000);
  SIM['ideal-gas'] = {
    keep: 1, still: 1, tip: 'Drag the piston to squeeze the gas.', h: v => [[58 + v.V * 6.4, 170, 'V']], drag: (v, x) => ({ V: (x - 58) / 6.4 }),
    draw(g, v, t, dt, st) {
      const px = 46 + v.V * 6.4, N = Math.round(v.n * 18), s = Math.sqrt(v.T) * 11, P = gasP(v), col = heat((v.T - 100) / 480); st.p = st.p || []; while (st.p.length < N) st.p.push({ x: 40 + rnd() * 20, y: 100 + rnd() * 130, a: rnd() * TAU, f: .6 + rnd() * .8 }); st.p.length = N; st.hit = (st.hit || []).filter(h => (h[2] -= dt * 4) > 0);
      g.rect(24, 88, 372, 164, '#1b2158', null, 4); g.line(22, 86, 396, 86, C.ink, 4); g.line(22, 254, 396, 254, C.ink, 4); g.line(22, 86, 22, 254, C.ink, 4); g.rect(px, 89, 18, 162, C.soft, '#fff', 3); g.line(px + 18, 170, 420, 170, C.soft, 9); st.hit.forEach(h => g.glow(h[0], h[1], 16, '#fff', h[2]));
      st.p.forEach(p => { p.x += cos(p.a) * s * p.f * dt; p.y += sin(p.a) * s * p.f * dt; if (p.x < 31) { p.x = 31; p.a = PI - p.a; st.hit.push([26, p.y, 1]); } if (p.x > px - 6) { p.x = Math.max(31, px - 6); if (cos(p.a) > 0) p.a = PI - p.a; st.hit.push([px, p.y, 1]); } if (p.y < 95 || p.y > 245) { p.a = -p.a; p.y = clamp(p.y, 95, 245); } g.circ(p.x, p.y, 5, col); });
      const a = lerp(-2.4, 2.4, clamp(P / 1e6, 0, 1.04)); g.circ(428, 48, 36, '#1b2158', P > 1e6 ? C.bad : C.ink, 3); for (let i = 0; i <= 10; i++) { const q = lerp(-2.4, 2.4, i / 10) - PI / 2; g.line(428 + cos(q) * 29, 48 + sin(q) * 29, 428 + cos(q) * 33, 48 + sin(q) * 33, C.soft, 2); } g.line(428, 48, 428 + cos(a - PI / 2) * 25, 48 + sin(a - PI / 2) * 25, C.bad, 3.5); g.circ(428, 48, 4, C.ink);
      g.text(f(P / 1e5) + ' × 10⁵ Pa', 380, 44, C.sun, 20, 'end', 800); g.text('pressure', 380, 62, C.soft, 13, 'end'); g.text(v.T + ' K', 24, 44, col, 20, 'start', 800); g.text('temperature', 24, 62, C.soft, 13, 'start'); g.text('White flashes are molecules hitting the walls', 240, 290, C.ink, 13); g.text(v.V + ' litre', (24 + px) / 2, 274, C.key, 15);
    },
    goals: [['Set the pressure to 2 × 10⁵ Pa', v => Math.abs(gasP(v) - 2e5) < 6e3], ['Heat 1 mol to 600 K but keep the pressure near 10⁵ Pa', v => v.n === 1 && v.T === 600 && Math.abs(gasP(v) - 1e5) < 3e3], ['Push the pressure above 10⁶ Pa', v => gasP(v) > 1e6]]
  };

  /* ---------- 15 and 18. Mirrors and lenses ---------- */
  function optic(mirror) {
    const x0 = mirror ? 330 : 240, y0 = 165, side = mirror ? -1 : 1;
    const scale = v => { const F = v.F, u = v.u, w = u === F ? 0 : Math.abs(u * F / (u - F)), far = Math.max(u, 2 * Math.abs(F), Math.min(w, 1.6 * u + 1.5 * Math.abs(F))); return Math.min(6.5, (mirror ? 310 : 225) / far, mirror && F < 0 ? 66 / -F : 99); };
    const candle = (g, x, h, a = 1, virt) => g.fade(a, () => { const s = Math.sign(h) || 1, w = Math.max(5, Math.min(13, Math.abs(h) * .2)), H = h * .72; g.rect(x - w / 2, Math.min(y0, y0 - H), w, Math.abs(H), virt ? null : '#f4ecd2', '#f4ecd2', 2); g.glow(x, y0 - h * .86, Math.abs(h) * .4 + 6, C.sun, .55); g.poly([[x - w * .42, y0 - H - s * 2], [x, y0 - h], [x + w * .42, y0 - H - s * 2], [x, y0 - H]], C.sun, 1, virt ? null : C.sun); });
    return {
      tip: 'Drag the candle closer or farther.', h: v => v.F ? [[x0 - v.u * scale(v), y0 + 26, 'u']] : [], still: 1,
      drag(v, x, y, key, st) { return { u: (x0 - x) / (st.k = st.k || scale(v)) }; },
      draw(g, v, t, dt, st) {
        const { u, F } = v; if (!F) { g.text('Choose a focal length that is not zero.', 240, 160, C.ink, 18); return; } if (!g.dragging) st.k = 0; const k = st.k || scale(v), vv = u === F ? Infinity : u * F / (u - F), m = isFinite(vv) ? vv / u : 0, H = Math.min(66, isFinite(vv) && Math.abs(m) > 1 ? 122 / Math.abs(m) : 66, 66), ox = x0 - u * k, ix = x0 + side * vv * k, top = y0 - H, on = isFinite(vv) && ix > 8 && ix < 472;
        g.line(6, y0, 474, y0, C.soft, 1.5);
        if (mirror) { const c = F > 0 ? -1 : 1, p = []; for (let i = -20; i <= 20; i++) p.push([x0 + c * (i * i) / 20, y0 + i * 6.2]); g.poly(p, '#dfe6ff', 6); for (let i = -18; i <= 18; i += 4) g.line(x0 + c * i * i / 20 + 4, y0 + i * 6.2, x0 + c * i * i / 20 + 12, y0 + i * 6.2 + 6, C.soft, 1.5); }
        else { const c = g.c; c.beginPath(); if (F > 0) { c.moveTo(x0, 38); c.quadraticCurveTo(x0 + 26, y0, x0, 292); c.quadraticCurveTo(x0 - 26, y0, x0, 38); } else { c.moveTo(x0 - 14, 38); c.lineTo(x0 + 14, 38); c.quadraticCurveTo(x0 - 4, y0, x0 + 14, 292); c.lineTo(x0 - 14, 292); c.quadraticCurveTo(x0 + 4, y0, x0 - 14, 38); } c.closePath(); c.fillStyle = 'rgba(116,185,255,.3)'; c.fill(); c.strokeStyle = C.key; c.lineWidth = 2.5; c.stroke(); }
        const fp = mirror ? [[-1, 'F'], [-2, 'C']] : [[1, 'F'], [-1, 'F']]; fp.forEach(([q, n]) => { const x = x0 + q * F * k; if (x > 6 && x < 474) { g.circ(x, y0, 4.5, C.bad); g.text(n, x, y0 + 21, C.bad, 14); } });
        const far = side * 900, a = [[ox, top], [x0, top], [x0 + far, top + H / (F * k) * 900]], b = [[ox, top], [x0, y0], [x0 + far, y0 + H / (u * k) * 900]]; g.c.save(); g.c.beginPath(); g.c.rect(0, 0, 480, 320); g.c.clip(); g.poly(a, C.ex, 2.5); g.poly(b, C.vio, 2.5); g.run(a, t, 110, 62, 4, '#fff'); g.run(b, t, 110, 62, 4, '#fff'); if (isFinite(vv) && vv < 0) { g.line(x0, top, ix, y0 + m * H, C.ex, 2, [5, 6]); g.line(x0, y0, ix, y0 + m * H, C.vio, 2, [5, 6]); } candle(g, ox, H); if (on) candle(g, ix, -m * H, vv < 0 ? .65 : 1, vv < 0); g.c.restore();
        g.text('object ' + f(u) + ' cm', clamp(ox, 50, 430), y0 + 46, C.key, 14); if (on) g.text((vv > 0 ? 'real' : 'virtual') + ' image', clamp(ix, 55, 425), vv > 0 ? y0 - 12 : y0 + 64, C.sun, 14); g.text(isFinite(vv) ? `${vv > 0 ? 'Real, inverted' : 'Virtual, upright'}, ${Math.abs(m) > 1.001 ? 'magnified' : Math.abs(m) < .999 ? 'diminished' : 'same size'}` : 'Rays are parallel: image at infinity', 12, 26, C.sun, 18, 'start', 800); if (isFinite(vv)) g.text(`v = ${f(vv, 1)} cm, m = ${f(Math.abs(m))}${on ? '' : ' (image is outside this picture)'}`, 12, 48, C.soft, 14, 'start');
      },
      goals: [['Get a real image of the same size', v => v.F > 0 && v.u === 2 * v.F], ['Get an upright image that is larger than the object', v => v.F > 0 && v.u < v.F], [mirror ? 'Get the small upright view of a side mirror' : 'Use a lens of power −10 D', v => mirror ? v.F < 0 : v.F === -10]]
    };
  }
  SIM.mirrors = optic(true); SIM.lenses = optic(false);

  /* ---------- 16. Refraction ---------- */
  SIM.refraction = {
    keep: 1, still: 1, tip: 'Drag the laser around.', h: v => [[200 - 138 * sin(rad(v.i)), 160 - 138 * cos(rad(v.i)), 'i']], drag: (v, x, y) => ({ i: deg(Math.atan2(200 - x, Math.max(1, 160 - y))) }),
    draw(g, v, t) {
      const s = v.a * sin(rad(v.i)) / v.b, tir = s > 1, r = tir ? 0 : Math.asin(s), i = rad(v.i), O = [200, 160], tint = m => `rgba(116,185,255,${clamp((m - 1) * .36, 0, .5)})`; g.c.fillStyle = tint(v.a); g.c.fillRect(0, 0, 480, 160); g.c.fillStyle = tint(v.b); g.c.fillRect(0, 160, 480, 160); g.line(0, 160, 480, 160, C.ink, 2); g.line(200, 14, 200, 306, C.soft, 1.5, [6, 6]);
      const A = [200 - 138 * sin(i), 160 - 138 * cos(i)], B = [200 + 260 * sin(i), 160 - 260 * cos(i)], D = [200 + 260 * sin(r), 160 + 260 * cos(r)]; g.line(...A, ...O, C.bad, 5); g.run([A, O], t, 120 / v.a, 34, 3.5, '#fff'); g.fade(tir ? 1 : .28, () => g.line(...O, ...B, C.bad, tir ? 5 : 3)); if (tir) g.run([O, B], t, 120 / v.a, 34, 3.5, '#fff'); else { g.line(...O, ...D, C.bad, 5); g.run([O, D], t, 120 / v.b, 34, 3.5, '#fff'); }
      g.at(A[0], A[1], Math.atan2(cos(i), sin(i)), () => g.rect(-30, -10, 36, 20, '#555fb8', '#fff', 5)); if (v.i > 3) { g.arc(200, 160, 42, -PI / 2 - i, -PI / 2, C.sun); g.text(v.i + '°', 200 - 60 * sin(i / 2), 160 - 60 * cos(i / 2) + 5, C.sun, 16); } if (!tir && r > .05) { g.arc(200, 160, 42, PI / 2 - r, PI / 2, C.sun); g.text(f(deg(r), 1) + '°', 200 + 66 * sin(r / 2) + 6, 160 + 64 * cos(r / 2), C.sun, 16); }
      g.text('μ = ' + f(v.a), 466, 148, C.ink, 16, 'end'); g.text('μ = ' + f(v.b), 466, 182, C.ink, 16, 'end'); g.text(tir ? 'Total internal reflection' : v.a === v.b || !v.i ? 'No bending' : v.a < v.b ? 'Bends towards the normal' : 'Bends away from the normal', 466, 30, tir ? C.sun : C.ink, 18, 'end', 800); if (v.a > v.b) g.text('critical angle ' + f(deg(Math.asin(v.b / v.a)), 1) + '°', 466, 52, C.soft, 14, 'end'); g.text('White dots move slower where μ is larger', 12, 312, C.soft, 12, 'start');
    },
    goals: [['Trap all the light (total internal reflection)', v => v.a * sin(rad(v.i)) / v.b > 1], ['From glass (1.5) to air (1), find the first angle that traps it', v => v.a === 1.5 && v.b === 1 && v.i === 42], ['Make the ray bend towards the normal', v => v.a < v.b && v.i > 0]]
  };

  /* ---------- 17. Prisms ---------- */
  SIM.prisms = {
    keep: 1, still: 1, tip: 'Drag the laser to change the angle.', h: v => { const q = entry(v); return [[q[0] - 118 * cos(q[2]), q[1] - 118 * sin(q[2]), 'i']]; }, drag: (v, x, y) => { const q = entry(v); return { i: v.A / 2 - deg(Math.atan2(q[1] - y, q[0] - x)) }; },
    draw(g, v, t) {
      const h = rad(v.A / 2), [ex, ey, d] = entry(v), ap = [240, 50], hw = 220 * Math.tan(h), r1 = Math.asin(sin(rad(v.i)) / v.m), r2 = rad(v.A) - r1, s = v.m * sin(r2), a = h - r1; g.poly([ap, [240 - hw, 270], [240 + hw, 270]], C.key, 3, 'rgba(116,185,255,.22)'); g.text('A = ' + v.A + '°', 240, 36, C.key, 16);
      const n = [cos(h), -sin(h)], z = ((ap[0] - ex) * n[0] + (ap[1] - ey) * n[1]) / (cos(a) * n[0] + sin(a) * n[1]), X = [ex + cos(a) * z, ey + sin(a) * z], S = [ex - 118 * cos(d), ey - 118 * sin(d)], back = [ex + 190 * cos(d), ey + 190 * sin(d)]; g.line(ex - cos(h) * 40, ey - sin(h) * 40, ex + cos(h) * 34, ey + sin(h) * 34, C.soft, 1.5, [4, 5]); g.line(ex, ey, ...back, C.soft, 1.5, [5, 6]);
      let p = [S, [ex, ey], X], dev = null; if (s <= 1) { const e = Math.asin(s), o = -h + e; p.push([X[0] + 300 * cos(o), X[1] + 300 * sin(o)]); dev = v.i + deg(e) - v.A; g.line(X[0] - cos(h) * 34, X[1] + sin(h) * 34, X[0] + cos(h) * 40, X[1] - sin(h) * 40, C.soft, 1.5, [4, 5]); g.text('e = ' + f(deg(e), 1) + '°', clamp(X[0] + 62, 0, 440), X[1] - 26, C.ex, 14); } else { const o = PI - h - r2; p.push([X[0] + 200 * cos(o), X[1] + 200 * sin(o)]); }
      g.poly(p, C.sun, 4); g.run(p, t, 110, 40, 3.5, '#fff'); g.at(...S, d, () => g.rect(-30, -10, 34, 20, '#555fb8', '#fff', 5)); g.text('i = ' + v.i + '°', ex - 58, ey - 26, C.ex, 14); const D = v.m * sin(h) < 1 ? 2 * deg(Math.asin(v.m * sin(h))) - v.A : null; g.text(dev === null ? 'Total internal reflection inside' : 'Deviation δ = ' + f(dev, 1) + '°', 12, 296, C.sun, 19, 'start', 800); if (D !== null && dev !== null) g.text(dev - D < .15 ? 'This is minimum deviation: the ray is symmetrical' : 'smallest possible: ' + f(D, 1) + '°', 12, 315, dev - D < .15 ? C.ex : C.soft, 14, 'start');
    },
    goals: [['With A = 60° and μ = 1.5, find minimum deviation', v => v.A === 60 && v.m === 1.5 && v.i === 49], ['Trap the light inside the prism', v => v.m * sin(rad(v.A) - Math.asin(sin(rad(v.i)) / v.m)) > 1], ['Use a thin prism (20°) and get a deviation near A(μ − 1)', v => v.A === 20 && Math.abs(v.i + deg(Math.asin(v.m * sin(rad(v.A) - Math.asin(sin(rad(v.i)) / v.m)))) - v.A - v.A * (v.m - 1)) < .35]]
  };
  function entry(v) { const h = rad(v.A / 2), y = 138; return [240 - 88 * Math.tan(h), y, h - rad(v.i)]; }

  /* ---------- 19. Dispersion ---------- */
  const RB = ['#ff5a4f', '#ff9a3c', '#ffd93d', '#5fe08a', '#4fb3ff', '#6a7bff', '#b47bff'];
  SIM.dispersion = {
    tip: 'Drag the corner of the prism to change its angle.', h: v => [[180 + v.A * 5.5, 250, 'A']], drag: (v, x) => ({ A: (x - 180) / 5.5 }),
    keep: 1, still: 1,
    draw(g, v, t) {
      const w = 20 + v.A * 11, X = 170, dv = v.A * (v.m - 1), sp = v.A * v.s; g.poly([[X, 60], [X - w / 2, 250], [X + w / 2, 250]], C.key, 3, 'rgba(116,185,255,.25)'); g.text('A = ' + v.A + '°', X, 46, C.key); g.line(10, 150, X, 150, '#fff', 7); g.run([[10, 150], [X, 150]], t, 120, 36, 3.5, C.sun); g.text('white light', 60, 138, C.ink, 14); g.line(X, 150, 440, 150, C.soft, 1.5, [5, 6]); g.rect(440, 40, 12, 250, C.ink, null, 2);
      RB.forEach((c, i) => { const a = rad(dv * 2.6 + (i - 3) / 6 * sp * 60), y = 150 + 270 * Math.tan(a), hw = Math.max(2.5, sp * 60 / 6 * 270 * PI / 360); g.c.globalCompositeOperation = 'screen'; g.poly([[X, 150], [440, y - hw], [440, y + hw]], null, 0, c + 'cc'); g.c.globalCompositeOperation = 'source-over'; g.rect(440, y - hw, 12, hw * 2, c, null, 1); if (!i || i === 6) g.text(i ? 'violet' : 'red', 428, y + (i ? 20 : -10), c, 14, 'end'); });
      g.text('Mean deviation ' + f(dv) + '°', 12, 284, C.sun, 16, 'start', 800); g.text('Spread ' + f(sp, 3) + '°', 12, 304, C.vio, 16, 'start', 800); g.text('Angles drawn larger than real', 466, 312, C.soft, 12, 'end');
    },
    goals: [['Spread the colours by 0.2° or more', v => v.A * v.s >= .2 - 1e-9], ['Make a glass with dispersive power above 0.05', v => v.s / (v.m - 1) > .05], ['Get a mean deviation of 5°', v => Math.abs(v.A * (v.m - 1) - 5) < .06]]
  };

  /* ---------- 20. Electric charges ---------- */
  SIM['electric-charges'] = {
    keep: 1, still: 1, tip: 'Drag a charge to change the distance.', h: v => [[240 + v.r * 1.8 + 8, 150, 'r']], drag: (v, x) => ({ r: (x - 248) / 1.8 }),
    draw(g, v, t) {
      const x1 = 240 - v.r * 1.8 - 8, x2 = 240 + v.r * 1.8 + 8, F = 9e9 * Math.abs(v.a * v.b) * 1e-12 / (v.r / 100) ** 2, s = Math.sign(v.a * v.b), L = F ? clamp(24 + 22 * Math.log10(F / .1), 12, 105) : 0, ch = (x, q) => { const c = q > 0 ? C.bad : q < 0 ? C.key : C.soft; if (q) for (let i = 0; i < 3; i++) { const z = (t * .5 + i / 3) % 1; g.fade((1 - z) * .4, () => g.circ(x, 150, 18 + z * 46, null, c, 2)); } g.circ(x, 150, 18, c, '#fff', 2.5); g.text(q > 0 ? '+' : q < 0 ? '−' : '0', x, 158, '#141846', 24, 'center', 800); g.text(f(q) + ' μC', x, 200, c, 16); };
      g.line(x1, 232, x2, 232, C.soft, 1.5); g.line(x1, 225, x1, 239, C.soft); g.line(x2, 225, x2, 239, C.soft); g.text(v.r + ' cm', 240, 252, C.ink, 16); ch(x1, v.a); ch(x2, v.b); if (s) { const up = s < 0 && x2 - x1 < 2 * L + 60, o = up ? 0 : 24; g.arrow(x1 - s * o, up ? 112 : 150, x1 - s * (o + L), up ? 112 : 150, C.sun, 5); g.arrow(x2 + s * o, up ? 92 : 150, x2 + s * (o + L), up ? 92 : 150, C.sun, 5); }
      g.text(F ? Motion.sci(F).replace(/<.*?>/g, '') + ' N' : '0 N', 240, 44, C.sun, 26, 'center', 800); g.text(s > 0 ? 'Like charges repel' : s < 0 ? 'Unlike charges attract' : 'A neutral body feels no Coulomb force here', 240, 68, C.soft, 15); g.text('Both arrows are always equal: Newton’s third law', 240, 300, C.soft, 13);
    },
    goals: [['Make the charges repel each other', v => v.a * v.b > 0], ['Make the force exactly 4 times the starting force by moving only the charges’ distance', v => v.a === 4 && v.b === -3 && v.r === 20], ['Get a force of more than 50 N', v => 9e9 * Math.abs(v.a * v.b) * 1e-12 / (v.r / 100) ** 2 > 50]]
  };

  /* ---------- 21. Electric field ---------- */
  const EF = (v, x, y) => { let X = 0, Y = 0; for (const [q, cx] of [[v.a, 0], [v.b, 10]]) { const dx = x - cx, r = hyp(dx, y) || .1, e = 9 * q / (r * r) * 1e4 / 1000; X += e * dx / r; Y += e * y / r; } return [X, Y]; };
  SIM['electric-field'] = {
    keep: 1, still: 1, tip: 'Drag the yellow test point along the line.', h: v => [[90 + v.x * 30, 160, 'x']], drag: (v, x) => ({ x: (x - 90) / 30 }),
    draw(g, v, t, dt, st) {
      for (let i = 0; i < 17; i++) for (let j = 0; j < 11; j++) { const x = 15 + i * 28.2, y = 20 + j * 28, [a, b] = EF(v, (x - 90) / 30, (y - 160) / 30), m = hyp(a, b); if (m < 1e-6 || hyp(x - 90, y - 160) < 22 || hyp(x - 390, y - 160) < 22) continue; const L = 10, u = a / m, w = b / m; g.fade(clamp(.2 + Math.log10(1 + m) * .34, .2, .95), () => g.arrow(x - u * L, y - w * L, x + u * L, y + w * L, C.key, 2)); }
      st.p = st.p || Array.from({ length: 26 }, () => [rnd() * 480, rnd() * 320, rnd() * 4]); st.p.forEach(p => { const [a, b] = EF(v, (p[0] - 90) / 30, (p[1] - 160) / 30), m = hyp(a, b); p[2] -= dt; if (m > 1e-6) { const s = 34 + 22 * Math.log10(1 + m); p[0] += a / m * s * dt; p[1] += b / m * s * dt; } if (p[2] < 0 || p[0] < 0 || p[0] > 480 || p[1] < 0 || p[1] > 320 || hyp(p[0] - 90, p[1] - 160) < 14 || hyp(p[0] - 390, p[1] - 160) < 14) { const near = rnd() < .6 && (v.a > 0 || v.b > 0), c = v.a > 0 && (v.b <= 0 || rnd() < .5) ? 90 : 390, q = rnd() * TAU; p[0] = near ? c + cos(q) * 20 : rnd() * 480; p[1] = near ? 160 + sin(q) * 20 : rnd() * 320; p[2] = 2 + rnd() * 4; } g.circ(p[0], p[1], 3, '#fff'); });
      [[90, v.a], [390, v.b]].forEach(([x, q]) => { const c = q > 0 ? C.bad : q < 0 ? C.key : C.soft; g.circ(x, 160, 17, c, '#fff', 2.5); g.text(q > 0 ? '+' : q < 0 ? '−' : '0', x, 168, '#141846', 22, 'center', 800); g.text(f(q) + ' nC', x, 198, c, 15); }); const [e] = EF(v, v.x, 0), px = 90 + v.x * 30, L = e ? Math.sign(e) * clamp(20 + 18 * Math.log10(1 + Math.abs(e)), 18, 80) : 0; if (Math.abs(e) > 1e-6) g.arrow(px, 160, px + L, 160, C.sun, 5); g.circ(px, 160, 7, C.sun, '#141846'); g.rect(130, 4, 220, 30, '#161b4d', null, 8); g.text(Math.abs(e) < 1e-6 ? 'E = 0 here' : 'E = ' + f(Math.abs(e), 1) + ' kN/C ' + (e > 0 ? 'right' : 'left'), 240, 26, C.sun, 18, 'center', 800); g.text('White dots drift the way a positive charge is pushed', 240, 312, C.soft, 13);
    },
    goals: [['Find the point where two equal charges give E = 0', v => v.a === v.b && v.a && v.x === 5], ['Find E = 0 for two unequal charges', v => v.a !== v.b && v.a * v.b > 0 && Math.abs(v.a / v.x ** 2 - v.b / (10 - v.x) ** 2) < 1e-9], ['Make the field point left at the middle', v => v.x === 5 && v.a < v.b]]
  };

  /* ---------- 22. Electric potential ---------- */
  SIM['electric-potential'] = {
    keep: 1, still: 1, tip: 'Drag the test charge closer or farther.', h: v => [[110 + v.r * 3.3, 150, 'r']], drag: (v, x) => ({ r: (x - 110) / 3.3 }),
    draw(g, v, t) {
      const V = 900 * v.q / v.r, px = 110 + v.r * 3.3, step = Math.abs(v.q) > 4 ? 100 : 25, col = v.q > 0 ? C.bad : v.q < 0 ? C.key : C.soft; g.c.save(); g.c.beginPath(); g.c.rect(0, 0, 480, 252); g.c.clip(); if (v.q) { g.glow(110, 150, 240, col, .4); for (let i = 1; i < 9; i++) { const r = 900 * Math.abs(v.q) / (i * step); if (r * 3.3 > 20 && r < 115) { g.circ(110, 150, r * 3.3, null, col, 1.6); const a = -.55 - i * .12; if (i < 4) g.text(f(Math.sign(v.q) * i * step) + ' V', 110 + r * 3.3 * cos(a), 150 + r * 3.3 * sin(a), C.ink, 12); } } } g.c.restore();
      g.circ(110, 150, 18, col, '#fff', 2.5); g.text(v.q > 0 ? '+' : v.q < 0 ? '−' : '0', 110, 158, '#141846', 24, 'center', 800); if (v.q) { const L = clamp(16 + 22 * Math.log10(1 + Math.abs(V) / v.r), 16, 66) * Math.sign(v.q); g.arrow(px, 150, px + L, 150, C.sun, 5, 'E'); } g.circ(px, 150, 10, '#fff', C.ex, 3); g.text('+', px, 156, '#141846', 16, 'center', 800); g.text('V = ' + f(V, 1) + ' V', 466, 30, C.ink, 22, 'end', 800); g.text('E = ' + Motion.sci(Math.abs(V) / (v.r / 100)).replace(/<sup>(.*?)<\/sup>/, (_, q) => [...q].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] || '⁻').join('')) + ' V/m', 466, 54, C.sun, 16, 'end');
      g.c.fillStyle = C.wall; g.c.fillRect(0, 252, 480, 68); g.text(v.q ? 'Each circle is an equipotential: no work is needed to move along it.' : 'No charge, so no potential.', 240, 276, C.ink, 14); g.text('Where the circles are crowded, the field is stronger.', 240, 298, C.soft, 13);
    },
    goals: [['Find a point at exactly 90 V', v => Math.abs(900 * v.q / v.r - 90) < .01], ['Make a negative potential', v => v.q < 0], ['Make a field stronger than 10 000 V/m', v => 9 * Math.abs(v.q) / (v.r / 100) ** 2 > 1e4]]
  };

  /* ---------- 23. Capacitor ---------- */
  const cap = v => 8.85 * v.e * v.A * 1e-4 / (v.d / 1000);
  SIM.capacitor = {
    keep: 1, still: 1, tip: 'Drag the top plate to change the gap.', h: v => [[190, 150 - (18 + v.d * 24) / 2, 'd']], drag: (v, x, y) => ({ d: ((150 - y) * 2 - 18) / 24 }),
    draw(g, v, t) {
      const w = 90 + v.A * 1.1, gap = 18 + v.d * 24, y1 = 150 - gap / 2, y2 = 150 + gap / 2, x0 = 190 - w / 2, Q = cap(v) * v.V, n = clamp(Math.round(2 + 2.3 * Math.log10(Math.max(1, Q))), 1, 16), E = v.V / v.d; g.line(190, 12, 190, y1, C.ink, 3); g.line(190, y2, 190, 288, C.ink, 3); if (v.e > 1) { g.rect(x0, y1 + 7, w, gap - 14, 'rgba(205,166,255,.25)', C.vio, 3); const al = clamp(Math.log10(1 + E) / 2.7, .1, 1), c = Math.max(3, Math.floor(w / 42)); if (gap > 34) for (let i = 0; i < c; i++) { const x = x0 + w * (i + .5) / c, a = PI / 2 + sin(t * 2.5 + i * 1.9) * 1.3 * (1 - al); g.at(x, 150, a, () => { g.circ(-6, 0, 6, C.key); g.circ(6, 0, 6, C.bad); }); } }
      const na = clamp(Math.round(2 + 2.2 * Math.log10(1 + E)), 2, 9); for (let i = 0; i < na; i++) { const x = x0 + w * (i + .5) / na + (v.e > 1 ? 9 : 0); g.fade(.6, () => g.arrow(x, y1 + 9, x, y2 - 9, C.sun, 2)); } g.rect(x0, y1 - 6, w, 12, C.bad, '#fff', 3); g.rect(x0, y2 - 6, w, 12, C.key, '#fff', 3); for (let i = 0; i < n; i++) { const x = x0 + w * (i + .5) / n; g.text('+', x, y1 - 11, C.bad, 17, 'center', 800); g.text('−', x, y2 + 22, C.key, 17, 'center', 800); }
      g.text(f(cap(v), 1) + ' pF', 468, 70, C.sun, 24, 'end', 800); g.text('capacitance', 468, 88, C.soft, 13, 'end'); g.text(f(Q / 1000) + ' nC', 468, 130, C.ink, 19, 'end', 800); g.text('charge at ' + v.V + ' V', 468, 148, C.soft, 13, 'end'); g.text(v.d + ' mm gap', 468, 190, C.ink, 15, 'end'); g.text(v.e > 1 ? 'Its molecules turn, so the plates hold more charge at the same voltage.' : 'Air between the plates. Try a dielectric: raise ε_r above 1.'.replace('ε_r', 'εᵣ'), 240, 311, v.e > 1 ? C.vio : C.soft, 13);
    },
    goals: [['Double the starting capacitance without a dielectric', v => v.e === 1 && Math.abs(cap(v) - 177) < 1], ['Reach 500 pF or more', v => cap(v) >= 500], ['Store more than 10⁻⁴ J', v => .5 * cap(v) * 1e-12 * v.V ** 2 > 1e-4]]
  };

  /* ---------- 24. DC circuits ---------- */
  SIM['dc-circuits'] = {
    tip: 'Slide the knob beside the lamp to change its resistance.', h: v => [[402 + v.R * 3.2, 188, 'R']], drag: (v, x) => ({ R: (x - 402) / 3.2 }),
    keep: 1, still: 1,
    draw(g, v, t, dt, st) {
      const I = v.E / (v.R + v.r), V = I * v.R, P = I * I * v.R, Pm = v.E * v.E / 4 / v.r, p = [[110, 250], [110, 70], [370, 70], [370, 250], [110, 250]]; st.s = (st.s || 0) + Math.min(260, I * 15) * dt; g.poly(p, '#59629f', 9); const q = [...p].reverse(); { let L = 880, gap = 880 / 30; for (let d = st.s % gap; d < L; d += gap) { let k = d, i = 0, l; while ((l = hyp(q[i + 1][0] - q[i][0], q[i + 1][1] - q[i][1])) < k) { k -= l; i++; } g.circ(lerp(q[i][0], q[i + 1][0], k / l), lerp(q[i][1], q[i + 1][1], k / l), 4.5, C.key); } }
      g.rect(74, 112, 72, 96, '#1b2158', C.soft, 8); g.line(92, 148, 128, 148, C.ink, 4); g.line(101, 160, 119, 160, C.ink, 7); g.text('+', 138, 145, C.bad, 18); g.text('−', 138, 172, C.key, 18); g.text(v.E + ' V', 110, 136, C.ink, 15, 'center', 800); g.text('r = ' + f(v.r) + ' Ω', 110, 198, C.soft, 13);
      g.glow(370, 160, 30 + 70 * Math.sqrt(P / Pm) * Math.min(1, v.E / 10 + .2), C.sun, .85 * Math.sqrt(P / Pm)); g.circ(370, 160, 30, 'rgba(255,220,120,' + (.12 + .6 * P / Pm) + ')', '#fff', 2.5); g.poly(Array.from({ length: 13 }, (_, i) => [358 + (i % 2) * 24, 142 + i * 3]), C.sun, 2.2); g.text('R = ' + f(v.R) + ' Ω', 412, 165, C.ink, 15, 'start'); g.line(402, 188, 466, 188, C.dim, 6); g.line(402, 188, 402 + v.R * 3.2, 188, C.sun, 6); g.circ(402 + v.R * 3.2, 188, 8, C.sun, '#fff'); g.arrow(200, 46, 280, 46, C.sun, 4); g.text('current I = ' + f(I) + ' A', 240, 34, C.sun, 17, 'center', 800); g.text('electrons go the other way', 240, 94, C.key, 13);
      g.text('Terminal voltage', 240, 146, C.soft, 13); g.text(f(V) + ' V', 240, 170, C.ex, 24, 'center', 800); g.text(f(I * v.r) + ' V lost inside the battery', 240, 192, C.bad, 13); g.text('Power in the lamp ' + f(P) + ' W (greatest possible ' + f(Pm) + ' W)', 240, 290, C.ink, 15); g.text('Electrons really move far more slowly than this.', 240, 310, C.soft, 12);
    },
    goals: [['Give the lamp the greatest possible power', v => v.R === v.r], ['Make a current of exactly 2 A', v => Math.abs(v.E / (v.R + v.r) - 2) < 1e-9], ['Lose less than 10% of the voltage inside the battery', v => v.r / (v.R + v.r) < .1]]
  };

  /* ---------- 25. Nuclear physics ---------- */
  const near = v => 9e9 * 2 * v.Z * 1.6e-19 / (v.E * 1e6) * 1e15;
  SIM['nuclear-physics'] = {
    tip: 'Drag the yellow marker to choose how close the alpha particle gets.', h: v => [[290 - near(v), 258, 'E']], drag: (v, x) => ({ E: v.E * near(v) / Math.max(2, 290 - x) }),
    keep: 1, still: 5,
    draw(g, v, t, dt, st) {
      const N = [290, 160], d0 = near(v), v0 = 105 * Math.sqrt(v.E / 5), k = d0 * v0 * v0 / 2, R = 1.2 * Math.cbrt(2.5 * v.Z), key = v.E + ',' + v.Z; if (st.key !== key) { st.key = key; st.p = []; st.q = 1; st.n = 0; } st.q += dt * 7; while (st.q > 1) { st.q--; st.n++; const b = st.n % 12 === 0 ? 0 : (rnd() - .5) * 300; st.p.push({ x: -6, y: 160 + b, u: v0 * Math.sqrt(Math.max(.05, 1 - d0 / hyp(296, b))), w: 0, tr: [], h: !b }); }
      g.circ(...N, 110, null, '#333b80', 1.5); st.p = st.p.filter(p => p.x > -20 && p.x < 500 && p.y > -20 && p.y < 340); st.p.forEach(p => { for (let i = 0; i < 8; i++) { const dx = p.x - N[0], dy = p.y - N[1], r = Math.max(4, hyp(dx, dy)), a = k / (r * r * r) * dt / 8; p.u += dx * a; p.w += dy * a; p.x += p.u * dt / 8; p.y += p.w * dt / 8; } p.tr.push([p.x, p.y]); if (p.tr.length > 70) p.tr.shift(); const back = p.u < 0, c = p.h ? C.sun : back ? C.bad : '#8f98e6'; g.fade(p.h || back ? .95 : .5, () => g.poly(p.tr, c, p.h || back ? 2.5 : 1.6)); g.circ(p.x, p.y, 3.4, c); });
      g.glow(...N, 34, C.bad, .7); g.circ(...N, Math.max(4, R), C.bad, '#fff', 1.5); g.line(N[0] - d0, 258, N[0], 258, C.sun, 3); g.line(N[0] - d0, 250, N[0] - d0, 266, C.sun); g.line(N[0], 250, N[0], 266, C.sun); g.text(f(d0, 1) + ' × 10⁻¹⁵ m', clamp(N[0] - d0 / 2, 90, 400), 282, C.sun, 18, 'center', 800); g.text('closest a head-on alpha can get', clamp(N[0] - d0 / 2, 110, 380), 300, C.soft, 13); g.text('Alpha particles ' + f(v.E) + ' MeV', 12, 24, C.ink, 16, 'start', 800); g.text('yellow: head-on, red: turned back', 12, 44, C.soft, 13, 'start'); g.text('Nucleus drawn to scale', 468, 24, C.bad, 14, 'end');
    },
    goals: [['Get an alpha closer than 30 × 10⁻¹⁵ m', v => near(v) < 30], ['Halve the starting closest distance by changing only the energy', v => v.Z === 79 && v.E === 10], ['Keep every alpha at least 100 × 10⁻¹⁵ m away', v => near(v) > 100]]
  };

  /* ---------- 26. Solids ---------- */
  SIM.solids = {
    tip: 'Drag the blue band up or down to change the gap.', h: v => [[190, 204 - v.g * 25, 'g']], drag: (v, x, y) => ({ g: (204 - y) / 25 }),
    keep: 1, still: 2,
    draw(g, v, t, dt, st) {
      const gap = v.g * 25, vb = 232, cb = vb - gap, lf = -v.g / (2 * 8.617e-5 * v.T) / Math.LN10, n = v.g < .05 ? 22 : clamp(Math.round(22 + lf * 1.9), 0, 20); g.rect(40, cb - 56, 300, 56, 'rgba(116,185,255,.25)', C.key, 4); g.rect(40, vb, 300, 56, 'rgba(102,226,165,.25)', C.ex, 4); g.text('conduction band', 350, cb - 24, C.key, 14, 'start'); g.text('valence band', 350, vb + 32, C.ex, 14, 'start'); if (gap > 14) { g.line(330, cb, 330, vb, C.vio, 2.5); g.text('gap ' + f(v.g) + ' eV', 350, (cb + vb) / 2 + 5, C.vio, 15, 'start'); }
      const a = 1 + v.T / 250; for (let i = 0; i < 24; i++) { const x = 55 + i % 12 * 25, y = vb + 18 + Math.floor(i / 12) * 22, hole = i % 24 < n && v.g >= .05; g.circ(x + sin(t * 15 + i * 2) * a, y + cos(t * 13 + i) * a, 6, hole ? null : C.ex, hole ? '#fff' : null, 2); }
      for (let i = 0; i < n; i++) { const x = 46 + (i * 67 + t * 60) % 288, y = cb - 14 - (i * 29) % 34; g.circ(x, y, 6, C.sun); } g.text(v.g < .05 ? 'Conductor: the bands meet' : v.g <= 3 ? 'Semiconductor' : 'Insulator', 12, 24, C.sun, 18, 'start', 800); g.text(v.g < .05 ? 'Many electrons are always free.' : n ? 'Heat lifted some electrons up. White rings are holes.' : 'Almost no electron can cross this gap.', 12, 303, C.ink, 14, 'start'); g.text('Number of electrons is a guide, not a count', 468, 319, C.soft, 11, 'end');
    },
    goals: [['Make a conductor', v => v.g < .05], ['Make silicon and heat it to 500 K', v => v.g === 1.1 && v.T === 500], ['Make diamond', v => v.g === 5.5]]
  };

  /* ---------- 27. Recent trends ---------- */
  SIM['recent-trends'] = {
    keep: 1, still: 1, tip: 'Tap the left half to add an up quark, the right half to add a down quark.',
    tap(v, x) { return v.u + v.d >= 3 ? (x < 240 ? { u: 1, d: 0 } : { u: 0, d: 1 }) : x < 240 ? { u: v.u + 1 } : { d: v.d + 1 }; },
    draw(g, v, t) {
      const q = [...Array(v.u).fill('u'), ...Array(v.d).fill('d')], n = q.length, p = q.map((_, i) => [240 + (n > 1 ? cos(t * .9 + i * TAU / n) * (52 + sin(t * 3 + i) * 7) : 0), 150 + (n > 1 ? sin(t * .9 + i * TAU / n) * (52 + cos(t * 2.6 + i) * 7) : 0)]), ch = (2 * v.u - v.d) / 3, name = n === 3 ? { 2: 'Proton', 1: 'Neutron', 3: 'Delta, Δ⁺⁺', 0: 'Delta, Δ⁻' }[v.u] : n < 3 ? 'Add more quarks: a baryon needs three' : 'Too many: a baryon has exactly three'; if (n === 3) { g.glow(240, 150, 130, C.vio, .5); g.circ(240, 150, 100, null, C.vio, 2.5); }
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) g.spring(...p[i], ...p[j], 7, 4, '#8f98e6'); p.forEach((z, i) => { const u = q[i] === 'u'; g.circ(...z, 23, u ? C.bad : C.key, '#fff', 2.5); g.text(q[i], z[0], z[1] + 5, '#141846', 22, 'center', 800); g.text(u ? '+⅔' : '−⅓', z[0] + 30, z[1] - 18, u ? C.bad : C.key, 15); }); g.text(name, 240, 284, n === 3 ? C.sun : C.soft, 20, 'center', 800); g.text('Total charge = ' + (Number.isInteger(ch) ? f(ch) : f(ch)) + ' e', 240, 306, C.ink, 15); g.text('+ up', 60, 160, C.bad, 18, 'center', 800); g.text('+ down', 420, 160, C.key, 18, 'center', 800);
    },
    goals: [['Build a neutron', v => v.u === 1 && v.d === 2], ['Build a baryon with charge +2e', v => v.u === 3 && !v.d], ['Build a baryon with charge −1e', v => v.u === 0 && v.d === 3]]
  };
})();
