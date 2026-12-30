/* Exact motion maths and graph-paper drawing. No approximations: every point is computed from the numbers given. */
(function (root) {
  'use strict';
  const P = {};
  /* A velocity-time graph made of straight parts is a list of [t, v] points. */
  P.slope = (a, b) => (b[1] - a[1]) / (b[0] - a[0]);
  P.parts = pts => pts.slice(1).map((b, i) => {
    const a = pts[i], dt = b[0] - a[0], slope = P.slope(a, b), area = (a[1] + b[1]) / 2 * dt;
    let dist = Math.abs(area);
    if (a[1] * b[1] < 0) { // the line crosses the time axis: add the two triangles separately
      const t0 = -a[1] / slope;
      dist = Math.abs(a[1]) * t0 / 2 + Math.abs(b[1]) * (dt - t0) / 2;
    }
    return { a, b, dt, slope, area, dist };
  });
  P.displacement = pts => P.parts(pts).reduce((s, p) => s + p.area, 0);
  P.distance = pts => P.parts(pts).reduce((s, p) => s + p.dist, 0);
  P.vAt = (pts, t) => { for (const p of P.parts(pts)) if (t <= p.b[0]) return p.a[1] + p.slope * (t - p.a[0]); return pts[pts.length - 1][1]; };
  P.sAt = (pts, t) => {
    let s = 0;
    for (const p of P.parts(pts)) {
      if (t >= p.b[0]) { s += p.area; continue; }
      const d = Math.max(0, t - p.a[0]); return s + p.a[1] * d + p.slope * d * d / 2;
    }
    return s;
  };
  const clean = n => +(+n).toFixed(6);
  P.fmt = (n, d = 2) => { const x = +(+n).toFixed(d); return String(Object.is(x, -0) ? 0 : x).replace('-', '\u2212'); };

  P.sci = (n, d = 3) => { if (!isFinite(n)) return 'not defined'; const a = Math.abs(n); if (a !== 0 && (a >= 1e5 || a < 1e-2)) { const e = Math.floor(Math.log10(a) + 1e-12); return `${P.fmt(n / 10 ** e, 2)} × 10<sup>${String(e).replace('-', '\u2212')}</sup>`; } return P.fmt(n, a >= 100 ? 1 : a >= 1 ? 2 : d); };

  P.axis = (lo, hi) => { // a sensible scale that always includes zero
    lo = Math.min(0, lo); hi = Math.max(0, hi); if (lo === hi) hi = 1;
    const raw = (hi - lo) / 5, k = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / k;
    const st = (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * k;
    return [clean(Math.floor(lo / st + 1e-9) * st), clean(Math.ceil(hi / st - 1e-9) * st), clean(st)];
  };

  /* spec: x:[min,max,step] y:[min,max,step] xl yl lines:[{p|f,c,dash}] fills:[{p|f,from,to,c}] dots labels alt small */
  P.plot = o => {
    const W = o.small ? 180 : 360, H = o.small ? 120 : (o.h || 240);
    const m = o.small ? { l: 18, r: 6, t: 6, b: 18 } : { l: 46, r: 14, t: 14, b: 42 };
    const [x0, x1, xs] = o.x, [y0, y1, ys] = o.y, w = W - m.l - m.r, h = H - m.t - m.b;
    const X = v => +(m.l + (v - x0) / (x1 - x0) * w).toFixed(2), Y = v => +(m.t + (y1 - v) / (y1 - y0) * h).toFixed(2);
    const path = pts => pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]) + ' ' + Y(p[1])).join('');
    const sample = (f, a, b) => Array.from({ length: 121 }, (_, i) => { const t = a + (b - a) * i / 120; return [t, f(t)]; });
    const pts = l => l.p || sample(l.f, l.from ?? x0, l.to ?? x1);
    let g = '';
    const rule = (a, b, st, vert) => {
      const n = Math.round((b - a) / st);
      for (let i = 0; i <= n * 5; i++) {
        const v = a + st * i / 5, major = i % 5 === 0; if (o.small && !major) continue;
        g += vert ? `<path class="${major ? 'gM' : 'gm'}" d="M${X(v)} ${m.t}V${m.t + h}"/>` : `<path class="${major ? 'gM' : 'gm'}" d="M${m.l} ${Y(v)}H${m.l + w}"/>`;
      }
    };
    rule(x0, x1, xs, true); rule(y0, y1, ys, false);
    let s = `<rect class="gp" x="${m.l}" y="${m.t}" width="${w}" height="${h}"/>${g}`;
    (o.fills || []).forEach(f => { const q = pts(f); s += `<path class="fill c-${f.c || 'key'}" d="M${X(q[0][0])} ${Y(0)}L${path(q).slice(1)}L${X(q[q.length - 1][0])} ${Y(0)}Z"/>`; });
    s += `<path class="ax" d="M${X(Math.max(0, x0))} ${m.t}V${m.t + h}M${m.l} ${Y(0)}H${m.l + w}"/>`;
    (o.lines || []).forEach(l => { s += `<path class="ln c-${l.c || 'ink'}${l.dash ? ' dash' : ''}" d="${path(pts(l))}"/>`; });
    (o.dots || []).forEach(d => { s += `<circle class="dot c-${d[2] || 'ink'}" cx="${X(d[0])}" cy="${Y(d[1])}" r="${o.small ? 3 : 4.5}"/>`; });
    if (!o.small) {
      const nx = Math.round((x1 - x0) / xs), ny = Math.round((y1 - y0) / ys);
      for (let i = 0; i <= nx; i++) { const v = clean(x0 + xs * i); s += `<text class="tk" x="${X(v)}" y="${m.t + h + 17}" text-anchor="middle">${P.fmt(v)}</text>`; }
      for (let i = 0; i <= ny; i++) { const v = clean(y0 + ys * i); s += `<text class="tk" x="${m.l - 6}" y="${Y(v) + (i ? 4 : 0)}" text-anchor="end">${P.fmt(v)}</text>`; }
      s += `<text class="al" x="${m.l + w / 2}" y="${H - 6}" text-anchor="middle">${o.xl || 'Time (s)'}</text><text class="al" transform="translate(12 ${m.t + h / 2}) rotate(-90)" text-anchor="middle">${o.yl}</text>`;
    } else s += `<text class="al" x="${W - 8}" y="${H - 5}" text-anchor="end">${o.xl || 't'}</text><text class="al" x="5" y="15">${o.yl}</text>`;
    (o.labels || []).forEach(l => { s += `<text class="lb c-${l[3] || 'ink'}" x="${X(l[0])}" y="${Y(l[1])}" text-anchor="${l[4] || 'middle'}">${l[2]}</text>`; });
    return `<svg class="plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="${(o.alt || o.yl + ' against ' + (o.xl || 'time')).replace(/"/g, '&quot;')}">${s}</svg>`;
  };
  root.Motion = P;
})(globalThis);
