/* Mathematics: every drill is solved again by another route (numbers, brute force or a parser of its own),
   and the rules of the experiments are checked against values worked out by hand. Called by check-numbers.js. */
module.exports = (ctx, ok) => {
  const T = ctx.TOPICS || ctx.window.TOPICS, M = ctx.MATH || ctx.window.MATH, by = id => T.find(t => t.id === id);
  if (!by('m-logic')) return;
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), PI = Math.PI, rad = d => d * PI / 180, deg = r => r * 180 / PI;
  const close = (a, b, e = 1e-3) => Math.abs(a - b) <= e * Math.max(1, Math.abs(b));
  const num = s => +String(s).replace(/[−–]/g, '-').trim();
  /* question text to a function of x (and of θ in degrees) */
  const js = (s, degrees) => {
    let e = s.replace(/<\/?b>/g, '').replace(/[−–]/g, '-').replace(/·/g, '*').replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁴/g, '^4').replace(/⁵/g, '^5').replace(/eˣ/g, 'Math.exp(x)').replace(/θ/g, 'x');
    for (let i = 0; i < 6; i++) e = e.replace(/\{([^{}]*)\/\/([^{}]*)\}/g, '(($1)/($2))');
    e = e.replace(/\|([^|]*)\|/g, 'Math.abs($1)').replace(/√\{([^{}]*)\}/g, 'Math.sqrt($1)').replace(/√(\d+)/g, 'Math.sqrt($1)');
    const A = degrees ? 'Math.PI/180*' : '';
    e = e.replace(/\b(sin|cos|tan)\^2 (\d*)x/g, (m, f, k) => `Math.${f}(${A}${k || 1}*x)^2`).replace(/\b(sin|cos|tan) (\d*)x/g, (m, f, k) => `Math.${f}(${A}${k || 1}*x)`);
    e = e.replace(/(?<![A-Za-z])x(?![A-Za-z])/g, '(x)').replace(/\^\{([^{}]*)\}/g, '**($1)').replace(/\^(\d+)/g, '**$1')
      .replace(/(\d)\s*(\(|M)/g, '$1*$2').replace(/\)\s*(\(|M|\d)/g, ')*$1').replace(/(^|[^\w)\s])\s*-(?=\S)/g, '$1(-1)*').replace(/^-(?=\S)/, '(-1)*');
    return new Function('x', 'return ' + e);
  };
  const simpson = (f, a, b, n = 2000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };
  const drills = id => (by(id).acts || []).filter(a => a.t === 'drill');
  const want = (m, v, e) => { const a = Array.isArray(m.a) ? m.a[0] : m.a; return typeof a === 'number' ? close(a, v, e) : String(a).toLowerCase() === String(v).toLowerCase(); };
  const run = (id, f, n = 300, i = 0) => { const d = drills(id)[i]; let bad = 0; for (let k = 0; k < n && bad < 3; k++) { const m = d.make(rnd); let v; try { v = f(m.q.replace(/`/g, ''), m); } catch (e) { v = 'error ' + e.message; } const good = v === true || (v !== false && typeof v !== 'string' && want(m, v, m.tol ? m.tol * 2 + 1e-9 : 1e-6)) || (typeof v === 'string' && !/^error/.test(v) && want(m, v)); if (!good) bad++; ok(good, `${id} drill ${i + 1}: ${m.q} says ${JSON.stringify(m.a)}, worked out ${v}`); } };

  /* ---------- algebra ---------- */
  const logic = (s, p, q) => { const t = s.replace(/\s/g, ''); let i = 0; const pk = () => t[i], at = () => { if (pk() === '∼') { i++; return !at(); } if (pk() === '(') { i++; const v = iff(); i++; return v; } return t[i++] === 'p' ? p : q; }, and = () => { let v = at(); while (pk() === '∧') { i++; v = at() && v; } return v; }, or = () => { let v = and(); while (pk() === '∨') { i++; v = and() || v; } return v; }, imp = () => { const v = or(); if (pk() === '→') { i++; const w = imp(); return !v || w; } return v; }, iff = () => { let v = imp(); while (pk() === '↔') { i++; v = v === imp(); } return v; }; const r = iff(); if (i !== t.length) throw new Error('parse ' + s); return r; };
  run('m-logic', q => { const [, p, r, e] = /p is ([TF]) and q is ([TF])\. Find the truth value of (.+)\.$/.exec(q); return logic(e, p === 'T', r === 'T') ? 'T' : 'F'; });
  ok(logic('∼(p∧q)', true, false) && !logic('p→q', true, false) && logic('p↔q', false, false) && logic('∼p∨q', true, true), 'logic parser');
  run('m-sets', q => { const n = {}; q.replace(/n\(([^)]+)\) = (\d+)/g, (m, k, v) => { n[k] = +v; }); const A = n.A, B = n.B; if (/n\(A ∪ B\) = \?/.test(q)) return A + B - n['A ∩ B']; if (/n\(A ∩ B\) = \?/.test(q)) return A + B - n['A ∪ B']; return A - n['A ∩ B']; });
  run('m-sets', q => { const f = js(q.replace(/^.*?(\|x[^|]*\|).*$/, '$1')), r = num(/[<≤] (\d+)/.exec(q)[1]), le = /≤/.test(q), xs = []; for (let x = -60; x <= 60; x++) if (le ? f(x) <= r : f(x) < r) xs.push(x); if (/How many/.test(q)) return xs.length; return /q = \?/.test(q) ? xs[xs.length - 1] + 1 : xs[0] - 1; }, 300, 1);
  run('m-functions', q => { const f = js(/f\(x\) = (.+?)(?: and|\.)/.exec(q)[1]), gm = /g\(x\) = (.+?)\./.exec(q), g = gm && js(gm[1]); let m; if ((m = /\(f∘g\)\((-?\d+)\)/.exec(q))) return f(g(+m[1])); if ((m = /\(g∘f\)\((-?\d+)\)/.exec(q))) return g(f(+m[1])); m = /f⁻¹\((-?\d+)\)/.exec(q); for (let x = -200; x <= 200; x++) if (Math.abs(f(x) - +m[1]) < 1e-9) return x; return 'none'; });
  run('m-curves', (q, m) => { let r; if ((r = /The period of y = (.+) is/.exec(q))) { const f = js(r[1].replace(/^\d+ /, '')); for (let k = 1; k <= 2400; k++) { const P = k * PI / 1200; if ([.3, .7, 1.1, 2.3, -.4].every(x => { const a = f(x), b = f(x + P); return Math.abs(a - b) < 1e-7 || (Math.abs(a) > 1e6 && Math.abs(b) > 1e6); })) return P / PI; } return 'none'; } const f = js(/f\(x\) = (.+) even/.exec(q)[1].replace(/,$/, '')), xs = [.3, .7, 1.3, 2.2]; return xs.every(x => close(f(-x), f(x), 1e-9)) ? 'even' : xs.every(x => close(f(-x), -f(x), 1e-9)) ? 'odd' : 'neither'; });
  run('m-series', q => { let m; if ((m = /^(AP|GP): (-?\d+), (-?\d+), (-?\d+), … Find the (\d+)\w\w term/.exec(q))) { const t = [+m[2], +m[3]]; while (t.length < +m[5]) t.push(m[1] === 'AP' ? 2 * t[t.length - 1] - t[t.length - 2] : t[t.length - 1] * t[1] / t[0]); return t[+m[5] - 1]; }
    if ((m = /^(AP|GP): (-?\d+), (-?\d+), (-?\d+), … Find the sum of (\d+) terms/.exec(q))) { let s = 0, a = +m[2]; for (let i = 0; i < +m[5]; i++) { s += a; a = m[1] === 'AP' ? a + (+m[3] - +m[2]) : a * +m[3] / +m[2]; } return s; }
    if ((m = /^Sum to infinity: (.+?) \+ (.+?) \+/.exec(q))) { const a = js(m[1])(0), b = js(m[2])(0); let s = 0, t = a; for (let i = 0; i < 3000; i++) { s += t; t *= b / a; } return s; } return 'form?'; });
  run('m-series', q => { const [, k, a, b] = /^(A|G|H)\.M\. of (\d+) and (\d+)/.exec(q).map((x, i) => i > 1 ? +x : x); return k === 'A' ? (a + b) / 2 : k === 'G' ? Math.sqrt(a * b) : 2 / (1 / a + 1 / b); }, 200, 1);
  const det = rows => { const A = rows.map(r => [...r]), n = A.length; let d = 1; for (let c = 0; c < n; c++) { let p = c; while (p < n && Math.abs(A[p][c]) < 1e-12) p++; if (p === n) return 0; if (p !== c) { [A[p], A[c]] = [A[c], A[p]]; d = -d; } d *= A[c][c]; for (let r = c + 1; r < n; r++) { const k = A[r][c] / A[c][c]; for (let j = c; j < n; j++) A[r][j] -= k * A[c][j]; } } return d; };
  run('m-matrix', q => det(/\[D ([^\]]+)\]/.exec(q)[1].split(';').map(r => r.trim().split(/\s+/).map(num))));
  ok(det([[2, 1], [0, 1]]) === 2 && det([[1, 2], [3, 4]]) === -2, 'determinant by elimination');
  const cm = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], cpar = s => { s = s.replace(/[−–]/g, '-').replace(/\s/g, ''); const m = /^(-?\d+)?(?:([+-])(\d*)i)?$/.exec(s) || /^()?(-?)(\d*)i$/.exec(s); return [+(m[1] || 0), m[2] === undefined ? 0 : (m[2] === '-' ? -1 : 1) * (m[3] === '' ? 1 : +m[3])]; };
  run('m-quadratic', q => { const [, e, w] = /roots of (.+) = 0\. Find (.+)\.$/.exec(q), f = js(e), c = f(0), a = (f(1) + f(-1)) / 2 - c, b = (f(1) - f(-1)) / 2, D = b * b - 4 * a * c, s = Math.sqrt(Math.abs(D)) / (2 * a), r1 = [-b / (2 * a) + (D >= 0 ? s : 0), D >= 0 ? 0 : s], r2 = [-b / (2 * a) - (D >= 0 ? s : 0), D >= 0 ? 0 : -s];
    const v = { 'α + β': [r1[0] + r2[0], r1[1] + r2[1]], 'αβ': cm(r1, r2), 'α² + β²': [cm(r1, r1)[0] + cm(r2, r2)[0], cm(r1, r1)[1] + cm(r2, r2)[1]], '(α − β)²': cm([r1[0] - r2[0], r1[1] - r2[1]], [r1[0] - r2[0], r1[1] - r2[1]]) }[w]; return Math.abs(v[1]) < 1e-9 ? v[0] : 'complex'; });
  run('m-complex', q => { let m; if ((m = /^i\^\{(\d+)\}/.exec(q))) { let z = [1, 0]; for (let i = 0; i < +m[1]; i++) z = cm(z, [0, 1]); return z[1] === 0 ? String(z[0]) : z[1] === 1 ? 'i' : '-i'; } if ((m = /^\|(.+)\| = \?/.exec(q))) { const z = cpar(m[1]); return Math.hypot(...z); } m = /^(Real|Imaginary) part of \((.+?)\)\((.+?)\)/.exec(q); const z = cm(cpar(m[2]), cpar(m[3])); return m[1] === 'Real' ? z[0] : z[1]; });
  /* ---------- trigonometry, vectors, geometry ---------- */
  run('m-inverse', q => { const [, f, a] = /^(sin|cos|tan)⁻¹\((.+)\) = \?°$/.exec(q), v = js(a)(0); return deg(Math[{ sin: 'asin', cos: 'acos', tan: 'atan' }[f]](v)); });
  run('m-trig-eq', q => { const [, e, k] = /^(.+?), 0° ≤ θ < 360°\. The (\w+) solution/.exec(q), [l, r] = e.split(' = '), f = js(l, 1), g = js(r, 1), s = []; for (let x = 0; x < 360; x++) { const d = f(x) - g(x); if (Math.abs(d) < 1e-9) s.push(x); } return s[k === 'only' ? 0 : ['first', 'second', 'third', 'fourth'].indexOf(k)]; });
  run('m-vectors', q => { const n = q.match(/-?\d+/g).map(Number), [v1, v2, a1, a2, b1, b2] = n, D = a1 * b2 - a2 * b1, x = (v1 * b2 - v2 * b1) / D, y = (a1 * v2 - a2 * v1) / D; return /x = \?/.test(q) ? x : y; });
  run('m-vectors', q => { const c = q.replace(/<\/?b>/g, '').replace(/[−–]/g, '-').replace(/\s/g, ''), g = k => { const m = new RegExp(`([+-]?\\d*)${k}`).exec(c); return m ? (m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : +m[1]) : 0; }; return Math.hypot(g('i'), g('j'), g('k')); }, 300, 1);
  run('m-lines', q => { const [h, k] = /\((-?\d+), (-?\d+)\)/.exec(q).slice(1).map(Number); const e = /to (.+) = 0$/.exec(q)[1].replace(/[−–]/g, '-').replace(/\s/g, ''), co = /^([+-]?\d*)x([+-]\d*)y([+-]\d+)?$/.exec(e), a = co[1] === '' ? 1 : co[1] === '-' ? -1 : +co[1], b = co[2] === '+' ? 1 : co[2] === '-' ? -1 : +co[2], c = +(co[3] || 0); return Math.abs(a * h + b * k + c) / Math.hypot(a, b); });
  run('m-pair', q => { const e = /(?:For|lines) (.+?) = 0/.exec(q)[1].replace(/[−–]/g, '-').replace(/\s/g, ''), cf = t => { const m = new RegExp(`([+-]?\\d*\\.?\\d*)${t}`).exec(e.replace(/xy/, 'Q').replace(/x²/, 'X').replace(/y²/, 'Y')); return m ? (m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : +m[1]) : 0; }, a = cf('X'), h2 = cf('Q'), b = cf('Y');
    /* y = mx in ax² + 2hxy + by² = 0 gives b m² + 2h m + a = 0 */ const D = h2 * h2 - 4 * a * b, m1 = (-h2 + Math.sqrt(D)) / (2 * b), m2 = (-h2 - Math.sqrt(D)) / (2 * b);
    if (/m₁ \+ m₂/.test(q)) return m1 + m2; if (/m₁m₂/.test(q)) return m1 * m2; return Math.abs((m1 - m2) / (1 + m1 * m2)); });
  run('m-space', q => { const p = [...q.matchAll(/\((-?\d+), (-?\d+), (-?\d+)\)/g)].map(m => m.slice(1).map(Number)), d = p[1].map((z, i) => z - p[0][i]), L = Math.hypot(...d); return /^l of/.test(q) ? d[0] / L : L; });
  /* ---------- calculus ---------- */
  run('m-limits', q => { const [, a, e] = /^lim_\{x→(.+?)\} (.+)$/.exec(q), f = js(e); if (a === '∞') return f(1e7); const A = num(a); return (f(A - 1e-6) + f(A + 1e-6)) / 2; });
  run('m-derivative', q => { const [, e, x] = /^f\(x\) = (.+)\. f′\((-?\d+)\) = \?$/.exec(q), f = js(e), X = +x, h = 1e-4; return (f(X + h) - f(X - h)) / (2 * h); });
  run('m-apply', q => { const [, e, k] = /^f\(x\) = (.+)\. The local (maximum|minimum) value/.exec(q), f = js(e), d = x => (f(x + 1e-5) - f(x - 1e-5)) / 2e-5; for (let x = -8; x < 8; x += .01) { const a = d(x), b = d(x + .01); if ((k === 'maximum' && a > 0 && b <= 0) || (k === 'minimum' && a < 0 && b >= 0)) { let lo = x, hi = x + .01; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if ((d(m) > 0) === (k === 'maximum')) lo = m; else hi = m; } return f(lo); } } return 'none'; });
  run('m-integral', q => { const [, a, b, e] = /^∫_\{(-?\d+)\}\^\{(-?\d+)\} (.+) dx$/.exec(q); return simpson(js(e), +a, +b); });
  run('m-area', q => { let m; if ((m = /y = x² and y = (\d*)x$/.exec(q))) { const k = +(m[1] || 1); return simpson(x => Math.abs(k * x - x * x), 0, k); } if ((m = /y = (\d+) − x² and the x-axis/.exec(q))) { const r = Math.sqrt(+m[1]); return simpson(x => Math.abs(+m[1] - x * x), -r, r); } m = /x = (\d+)$/.exec(q); return simpson(x => x * x, 0, +m[1]); });
  /* ---------- statistics, methods, mechanics ---------- */
  run('m-dispersion', q => { const x = q.replace(/^.*? of /, '').replace(/, to 2 decimals$/, '').split(', ').map(Number), n = x.length, mu = x.reduce((a, b) => a + b) / n, v = x.reduce((a, b) => a + (b - mu) ** 2, 0) / n; return /^Mean/.test(q) ? mu : /^Variance/.test(q) ? v : Math.round(Math.sqrt(v) / mu * 1e4) / 100; });
  const DICE = { 'the sum is 7': (a, b) => a + b === 7, 'the sum is 9': (a, b) => a + b === 9, 'a double': (a, b) => a === b, 'the sum is more than 9': (a, b) => a + b >= 10, 'the sum is even': (a, b) => (a + b) % 2 === 0, 'the product is 12': (a, b) => a * b === 12, 'at least one six': (a, b) => a === 6 || b === 6, 'the sum is a prime': (a, b) => [2, 3, 5, 7, 11].includes(a + b), 'both are odd': (a, b) => a % 2 === 1 && b % 2 === 1, 'the difference is 2': (a, b) => Math.abs(a - b) === 2 };
  const DECK = []; ['heart', 'diamond', 'spade', 'club'].forEach(s => ['A', 2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K'].forEach(r => DECK.push({ s, r, red: s === 'heart' || s === 'diamond' })));
  const CARD = { 'a king': c => c.r === 'K', 'a heart': c => c.s === 'heart', 'a face card': c => ['J', 'Q', 'K'].includes(c.r), 'a red card': c => c.red, 'an ace': c => c.r === 'A', 'a black king': c => c.r === 'K' && !c.red, 'a spade': c => c.s === 'spade' };
  run('m-probability', q => { let m; if ((m = /^Two dice are thrown\. P\((.+)\) = \?$/.exec(q))) { let n = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (DICE[m[1]](a, b)) n++; return n / 36; } if ((m = /^One card from a pack of 52\. P\((.+) or (.+)\) = \?$/.exec(q))) return DECK.filter(c => CARD[m[1]](c) || CARD[m[2]](c)).length / 52; m = /chance \{1\/\/(\d)\}, B with chance \{1\/\/(\d)\}/.exec(q); let n = 0, all = 0; for (let x = 0; x < +m[1]; x++) for (let y = 0; y < +m[2]; y++) { all++; if (x === 0 || y === 0) n++; } return n / all; });
  run('m-roots', q => { const [, e, x0] = /^(.+) = 0, x₀ = (\d+)\. x₁ = \?$/.exec(q), f = js(e), x = +x0, d = (f(x + 1e-6) - f(x - 1e-6)) / 2e-6; return x - f(x) / d; });
  run('m-numint', q => { const [, h, ys, k] = /^h = ([\d.]+); y = ([\d, ]+)\. (Simpson|Trapezoidal)/.exec(q), y = ys.split(', ').map(Number), H = +h; let s = 0; if (k === 'Simpson') for (let i = 0; i + 2 < y.length; i += 2) s += H / 3 * (y[i] + 4 * y[i + 1] + y[i + 2]); else for (let i = 0; i + 1 < y.length; i++) s += H / 2 * (y[i] + y[i + 1]); return s; });
  run('m-statics', q => { const [P, Q, A] = q.match(/\d+/g).map(Number), x = P + Q * Math.cos(rad(A)), y = Q * Math.sin(rad(A)); return Math.round(Math.hypot(x, y) * 100) / 100; });
  run('m-dynamics', q => { let m; if ((m = /^u = (\d+) m\/s, a = (\d+) m\/s², t = (\d+) s\. (v|s) = /.exec(q))) { const [u, a, t] = m.slice(1, 4).map(Number); let v = u, s = 0; for (let i = 0; i < 100000; i++) { const dt = t / 100000; s += (v + a * dt / 2) * dt; v += a * dt; } return m[4] === 'v' ? v : s; }
    if ((m = /thrown up at ([\d.]+) m\/s/.exec(q))) { let v = +m[1], h = 0; const dt = 1e-5; while (v > 0) { h += (v - 4.9 * dt) * dt; v -= 9.8 * dt; } return Math.round(h * 100) / 100; }
    m = /plane (\d+) m long at (\d+)°/.exec(q); return Math.round(Math.sqrt(2 * 9.8 * Math.sin(rad(+m[2])) * +m[1]) * 100) / 100; });

  /* ---------- rules of the experiments ---------- */
  ok(M.box({ x: 2 }).v === 128 && M.box({ x: 2 }).dv === 0 && M.box({ x: 1 }).dv > 0 && M.box({ x: 3 }).dv < 0, 'box: largest at x = 2');
  ok(M.numint({ k: 0, n: 4 }).val === '0.782794' && M.numint({ k: 1, n: 4 }).val === '0.785392', 'trapezoid 0.782794 and Simpson 0.785392');
  ok(M.root({ k: 1, s: 3 }).x === '2.620742' && M.root({ k: 0, s: 2 }).a === 2.5 && M.root({ k: 0, s: 2 }).b === 2.75, 'Newton and bisection for x³ − 18');
  ok(close(M.strips({ k: 0, n: 40 }).sum, 41 * 81 / (6 * 1600), 1e-9) && close(M.strips({ k: 1, n: 10 }).sum, 4 / 3 * (1 - 1 / 100), 1e-9), 'strip sums');
  ok(M.forces({ p: 6, q: 8, a: 90 }).R === 10 && M.forces({ p: 5, q: 5, a: 180 }).R === 0 && close(M.forces({ p: 3, q: 5, a: 60 }).R, 7, 1e-9), 'resultants');
  ok(close(M.incline({ t: 30, l: 10 }).a, 4.9, 1e-9) && close(M.incline({ t: 30, l: 10 }).v, Math.sqrt(98), 1e-9), 'smooth plane');
  ok(M.disp({ s: 1, k: 0 }).sk === 0 && M.disp({ s: 1, k: 2 }).sk > 0 && M.disp({ s: 1, k: -2 }).sk < 0, 'skewness signs');
  [0, 1, 2, 3].forEach(k => { let n = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (M.EVT[k][0](a, b)) n++; ok(n === M.EVT[k][2], 'dice event ' + k); });
  for (let k = 0; k < 3; k++) for (let c = -1; c <= 1.0001; c += .1) { const x = M.teq({ k, c: +c.toFixed(1) }), f = [Math.sin, Math.cos, Math.tan][k]; ok(x.sols.length && x.sols.every(s => Math.abs(f(rad(s)) - +c.toFixed(1)) < 2e-3), `trig equation solutions ${k} ${c.toFixed(1)}`); }
  ok(M.mat({ a: 1, b: 2, c: .5, d: 1 }).det === 0 && M.mat({ a: 2, b: 1, c: 0, d: 1 }).det === 2, 'matrix rule');
  ok(M.quad({ a: 1, b: -5, c: 6 }).roots === '2 and 3' && M.quad({ a: 1, b: 2, c: 5 }).d === -16, 'quadratic rule');
  ok(M.pair({ p: 1, q: -1 }).deg === 90 && Math.abs(M.pair({ p: 3, q: .5 }).deg - 45) < 1e-9 && M.pair({ p: 2, q: 2 }).deg === 0, 'pair angles');
  ok(M.line({ h: 4, k: 3 }).d === 2.4 && M.line({ h: 0, k: 3 }).val === 0, 'distance rule');
  ok(M.space({ x: 2, y: 3, z: 6 }).r === 7 && M.space({ x: 1, y: 2, z: 2 }).r === 3, 'space rule');
  ok(M.lim({ k: 0, s: 6 }).l === '3.999' && M.lim({ k: 1, s: 6 }).r === '0.9999998', 'limit rule');
  ok(close(M.der({ k: 1, x: 2, h: .1 }).tan, 12, 1e-12) && close(M.der({ k: 0, x: 1, h: .2 }).sec, 2.2, 1e-9), 'derivative rule');
  ok(M.gp({ r: .5, n: 6 }).gap === 1 / 64 && M.sets({ a: 8, b: 6, c: 3, k: 0 }).uni === 11 && M.vec({ p: 1, q: -2 }).r === '(4, −1)', 'series, sets and vectors');
};
