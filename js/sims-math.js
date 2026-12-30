/* Moving experiments for Mathematics. Same rules as sims.js: a stage of 480 x 320, text on the canvas has no markup.
   MATH holds the rules; the lessons use them for their readings, and the tests check them on their own. */
(function () {
  'use strict';
  const PI = Math.PI, TAU = 2 * PI, sin = Math.sin, cos = Math.cos, C = window.SIMC, SIM = window.SIM, fmt = Motion.fmt;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, ease = k => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
  const range = n => [...Array(n).keys()], deg = r => r * 180 / PI, rad = d => d * PI / 180, near = (a, b, e = 1e-9) => Math.abs(a - b) < e;
  const DARK = '#141846', GRID = '#252c6e', BG = '#161b4d', MINUS = '\u2212';
  const head = (g, s) => g.text(s, 12, 24, C.sun, 18, 'start', 800);
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a), sgn = n => n < 0 ? `${MINUS} ${fmt(-n)}` : `+ ${fmt(n)}`;
  const frac = (n, d) => { if (!n) return '0'; const g = gcd(Math.abs(n), d); return d / g === 1 ? fmt(n / g) : `{${n < 0 ? MINUS : ''}${Math.abs(n) / g}//${d / g}}`; };

  /* a plotting window: x0..x1 and y0..y1 drawn in the box L..R, T..B */
  const PL = (x0, x1, y0, y1, L = 44, T = 46, R = 466, B = 296) => ({ x0, x1, y0, y1, L, T, R, B, X: x => L + (x - x0) * (R - L) / (x1 - x0), Y: y => B - (y - y0) * (B - T) / (y1 - y0) });
  const clip = (g, P, fn) => { const c = g.c; c.save(); c.beginPath(); c.rect(P.L, P.T, P.R - P.L, P.B - P.T); c.clip(); fn(); c.restore(); };
  const ticks = (a, b, s) => { const r = []; for (let i = Math.ceil(a / s - 1e-9); i * s <= b + 1e-9; i++) r.push(+(i * s).toFixed(9)); return r; };
  function axes(g, P, sx, sy, lx, ly, nx) {
    ticks(P.x0, P.x1, sx).forEach(x => g.line(P.X(x), P.T, P.X(x), P.B, GRID, 1));
    ticks(P.y0, P.y1, sy).forEach(y => g.line(P.L, P.Y(y), P.R, P.Y(y), GRID, 1));
    const ox = clamp(0, P.x0, P.x1), oy = clamp(0, P.y0, P.y1);
    g.line(P.L, P.Y(oy), P.R, P.Y(oy), C.soft, 1.6); g.line(P.X(ox), P.T, P.X(ox), P.B, C.soft, 1.6);
    if (lx) ticks(P.x0, P.x1, lx).forEach(x => { if (Math.abs(x) > 1e-9 && P.X(x) > P.L + 6 && P.X(x) < P.R - 6) g.text(nx ? nx(x) : fmt(x), P.X(x), Math.min(P.B + 14, P.Y(oy) + 15), C.soft, 11); });
    if (ly) ticks(P.y0, P.y1, ly).forEach(y => { if (Math.abs(y) > 1e-9 && P.Y(y) > P.T + 6 && P.Y(y) < P.B - 4) g.text(fmt(y), Math.max(P.L - 4, P.X(ox) - 5), P.Y(y) + 4, C.soft, 11, 'end'); });
  }
  /* a curve y = f(x) from a to b; it breaks where f is not defined or jumps */
  function curve(g, P, f, col, w = 3, a = P.x0, b = P.x1, n = 260, dash) {
    let seg = [], py = null; const out = () => { if (seg.length > 1) g.poly(seg, col, w, null, dash); seg = []; };
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x); if (!Number.isFinite(y) || Math.abs(y) > 1e6) { out(); py = null; continue; } const Y = P.Y(y); if (py !== null && Math.abs(Y - py) > 600) out(); seg.push([P.X(x), clamp(Y, -2000, 2000)]); py = Y; }
    out();
  }
  const dot = (g, x, y, col, r = 6) => g.circ(x, y, r, col, BG, 2);
  const hole = (g, x, y, col) => g.circ(x, y, 6, BG, col, 2.5);

  /* ================= rules ================= */
  const SYM = ['∧', '∨', '→', '↔'], TV = x => x ? 'T' : 'F';
  const FUN = [[x => 2 * x + 1, x => (x - 1) / 2, '2x + 1', '{x − 1//2}', '(x − 1)/2'], [x => x ** 3, Math.cbrt, 'x³', '∛x', '∛x'], [Math.exp, Math.log, 'eˣ', 'ln x', 'ln x']];
  const PER = ['2π', 'π', '{2π//3}', '{π//2}'], PERP = ['2π', 'π', '2π/3', 'π/2'];
  const cxs = (a, b) => { a = +a.toFixed(6); b = +b.toFixed(6); if (!b) return fmt(a); const m = Math.abs(b) === 1 ? '' : fmt(Math.abs(b)); if (!a) return `${b < 0 ? MINUS : ''}${m}i`; return `${fmt(a)} ${b < 0 ? MINUS : '+'} ${m}i`; };
  const INV = [[Math.asin, 'sin', 'sine', '[−90°, 90°]'], [Math.acos, 'cos', 'cosine', '[0°, 180°]'], [Math.atan, 'tan', 'tangent', '(−90°, 90°)']];
  const TR = [x => sin(rad(x)), x => cos(rad(x)), x => Math.tan(rad(x))], TN = ['sin', 'cos', 'tan'];
  const VA = [2, 1], VB = [-1, 1], AIM = [4, -1];
  const LIMF = [x => (x * x - 4) / (x - 2), x => sin(x) / x, x => x < 1 ? x + 1 : x + 2], LIMA = [2, 0, 1], HS = [2, 1, .5, .1, .01, .001];
  const DER = [[x => x * x, x => 2 * x, 'x²'], [x => x ** 3, x => 3 * x * x, 'x³'], [sin, cos, 'sin x']];
  const ACC = [[x => 2 * x, x => x * x, '2x', 'x²'], [x => x * x, x => x ** 3 / 3, 'x²', 'x³/3'], [cos, sin, 'cos x', 'sin x']];
  const ZS = range(40).map(i => { const p = (i + .5) / 40; return .5513 * Math.log(p / (1 - p)); });
  const THROWS = (() => { let s = 20781; const r = () => (s = (s * 48271) % 2147483647) % 6 + 1; return range(300).map(() => [r(), r()]); })();
  const EVT = [[(a, b) => a + b === 7, 'the sum is 7', 6], [(a, b) => (a + b) % 2 === 0, 'the sum is even', 18], [(a, b) => a === b, 'a double', 6], [(a, b) => a + b > 9, 'the sum is more than 9', 6]];
  const RT = Math.cbrt(18), F18 = x => x ** 3 - 18, NI = x => 1 / (1 + x * x);

  const MATH = window.MATH = {
    THROWS, EVT, ZS,
    logic(v) {
      const p = !!v.p, q = !!v.q, val = [p && q, p || q, !p || q, p === q][v.k];
      const why = ['p ∧ q is true only when both p and q are true.', 'p ∨ q is false only when both p and q are false.', 'p → q is false only when p is true and q is false.', 'p ↔ q is true when p and q have the same truth value.'][v.k];
      return { val, name: `p ${SYM[v.k]} q`, say: `${why} Here p is ${TV(p)} and q is ${TV(q)}, so p ${SYM[v.k]} q is ${TV(val)}.` };
    },
    sets(v) {
      const c = Math.min(v.c, v.a, v.b), oa = v.a - c, ob = v.b - c, uni = v.a + v.b - c;
      const say = [`n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = ${v.a} + ${v.b} − ${c} = ${uni}. The ${c} common elements are counted only once.`, c ? `A ∩ B has the ${c} elements that are in both sets.` : 'A ∩ B is empty: the sets are disjoint.', `A − B has the elements of A that are not in B: ${v.a} − ${c} = ${oa}.`, `B − A has the elements of B that are not in A: ${v.b} − ${c} = ${ob}.`][v.k];
      return { c, oa, ob, both: c, uni, say: (v.c > c ? `The common part cannot be bigger than a set, so it is ${c}. ` : '') + say };
    },
    fun(v) {
      const [f, , n, m] = FUN[v.k], y = f(v.x);
      return { y, p: `(${fmt(v.x)}, ${fmt(y)})`, q: `(${fmt(y)}, ${fmt(v.x)})`, say: `f(x) = ${n}, so f(${fmt(v.x)}) = ${fmt(y)} and f⁻¹(${fmt(y)}) = ${fmt(v.x)}, where f⁻¹(x) = ${m}. The point (a, b) on f becomes (b, a) on f⁻¹: a reflection in the line y = x.` };
    },
    wave(v) {
      const name = `y = ${v.a === 1 ? '' : v.a + ' '}${v.k ? 'cos' : 'sin'} ${v.b === 1 ? '' : v.b}x`;
      return { name, per: PER[v.b - 1], range: `[−${v.a}, ${v.a}]`, say: `The period is {2π//b} = ${PER[v.b - 1]}: b squeezes the wave sideways. The height a = ${v.a} only stretches it up and down, so the range is [−${v.a}, ${v.a}].` };
    },
    gp(v) {
      const g = v.r ** v.n, sn = 1 - g;
      return { sn, inf: 1, gap: g, say: `The pieces are a, ar, ar², … with a = 1 − r. S_n = {a(1 − r^n)//1 − r} = 1 − r^n = ${fmt(sn, 4)}. Because r < 1, r^n becomes very small, so the sum comes close to {a//1 − r} = 1 but never passes it.` };
    },
    mat(v) {
      const det = +(v.a * v.d - v.b * v.c).toFixed(6), area = Math.abs(det);
      const inv = det ? `${det < 0 ? MINUS : ''}{1//${fmt(area)}}[M ${fmt(v.d)} ${fmt(-v.b)}; ${fmt(-v.c)} ${fmt(v.a)}]` : 'none (det = 0)';
      return { det, area, inv, say: `The columns (${fmt(v.a)}, ${fmt(v.c)}) and (${fmt(v.b)}, ${fmt(v.d)}) are where i and j go. The unit square becomes a parallelogram of area |det| = ${fmt(area)}. ${det === 0 ? 'det = 0: the square is squashed onto a line, so there is no inverse.' : det < 0 ? 'det is negative: the picture is also flipped over.' : 'det is positive: the picture is not flipped.'}` };
    },
    quad(v) {
      const { a, b, c } = v, d = b * b - 4 * a * c, s = Math.sqrt(Math.abs(d)) / (2 * a), m = -b / (2 * a);
      const roots = d > 0 ? `${fmt(m - s)} and ${fmt(m + s)}` : d === 0 ? `${fmt(m)} (equal)` : `${fmt(m)} ± ${fmt(s)}i`;
      const eq = `${a === 1 ? '' : a}x²${b ? ` ${sgn(b)}x`.replace(/ 1x$/, ' x') : ''}${c ? ` ${sgn(c)}` : ''} = 0`;
      return { d, roots, eq, sp: `S = ${fmt(-b / a)}, P = ${fmt(c / a)}`, say: `For ${eq}, D = b² − 4ac = ${b * b} − ${4 * a * c} = ${d}. ${d > 0 ? 'D > 0: two different real roots, where the curve cuts the x-axis.' : d === 0 ? 'D = 0: equal roots; the curve just touches the x-axis.' : 'D < 0: no real roots; the roots are complex conjugates and the curve stays off the x-axis.'}` };
    },
    cx(v) {
      const a = v.x, b = v.y, w = [[a, -b], [-b, a], [a * a - b * b, 2 * a * b]][v.k], mod = Math.hypot(a, b);
      return { z: cxs(a, b), mod, w: `${['z̄', 'iz', 'z²'][v.k]} = ${cxs(w[0], w[1])}`, pt: w, say: ['The conjugate is the mirror image of z in the real axis: the same length, the opposite angle.', 'Multiplying by i turns z through 90° anticlockwise and keeps its length.', `Squaring doubles the angle and squares the length: |z²| = ${fmt(mod * mod)}.`][v.k] };
    },
    inv(v) {
      const [f, n, w, part] = INV[v.k], r = f(v.x), a = deg(r);
      return { a, ang: `${fmt(a, 1)}°`, rad: r, part, say: `${n}⁻¹(${fmt(v.x)}) = ${fmt(a, 1)}°. Many angles have this ${w}, but the principal value is the only one in ${part}.` };
    },
    teq(v) {
      const c = v.c, a = deg([Math.asin, Math.acos, Math.atan][v.k](c)), m = x => +(((x % 360) + 360) % 360).toFixed(1);
      const s = [...new Set([[a, 180 - a], [a, 360 - a], [a, a + 180]][v.k].map(m))].sort((x, y) => x - y);
      const gen = [`θ = n × 180° + (−1)^n × ${fmt(a, 1)}°`, `θ = n × 360° ± ${fmt(a, 1)}°`, `θ = n × 180° + ${fmt(a, 1)}°`][v.k];
      return { sols: s, eq: `${TN[v.k]} θ = ${fmt(c)}`, list: s.map(x => fmt(x, 1) + '°').join(', '), gen, say: `The line y = ${fmt(c)} meets one turn of the ${TN[v.k]} curve ${s.length === 1 ? 'only once' : s.length + ' times'}. Adding whole periods (${v.k === 1 ? '360°' : v.k ? '180°' : '360°'}) gives all the other solutions: ${gen}, n an integer.` };
    },
    vec(v) {
      const r = [v.p * VA[0] + v.q * VB[0], v.p * VA[1] + v.q * VB[1]], hit = r[0] === AIM[0] && r[1] === AIM[1];
      return { pt: r, r: `(${fmt(r[0])}, ${fmt(r[1])})`, len: Math.hypot(...r), say: `${fmt(v.p)}<b>a</b> + ${fmt(v.q)}<b>b</b> = ${fmt(v.p)}(2, 1) + ${fmt(v.q)}(−1, 1) = (${fmt(r[0])}, ${fmt(r[1])}). ${hit ? 'You reached the yellow point.' : '<b>a</b> and <b>b</b> are not parallel, so every point of the plane is reached in exactly one way.'}` };
    },
    line(v) {
      const val = 3 * v.h + 4 * v.k - 12, d = Math.abs(val) / 5;
      return { val, d, side: val === 0 ? 'on the line' : val < 0 ? 'same side as O' : 'opposite side to O', say: `d = {|3(${v.h}) + 4(${v.k}) − 12|//√{3² + 4²}} = {${Math.abs(val)}//5} = ${fmt(d)}. ${val === 0 ? 'The point is on the line.' : `The sign of 3h + 4k − 12 is the same as at O (−12) ${val < 0 ? 'so the point is on the side of the origin' : 'only on the origin side; here it is opposite'}.`}` };
    },
    pair(v) {
      const p = v.p, q = v.q, a = p * q, h2 = -(p + q), disc = (p - q) ** 2 / 4, d = 1 + p * q;
      const ang = p === q ? 0 : d === 0 ? 90 : deg(Math.atan(Math.abs((p - q) / d)));
      const eq = `${a ? `${a === 1 ? '' : a === -1 ? MINUS : fmt(a)}x² ` : ''}${h2 ? `${a ? (h2 < 0 ? MINUS + ' ' : '+ ') : h2 < 0 ? MINUS : ''}${Math.abs(h2) === 1 ? '' : fmt(Math.abs(h2))}xy ` : ''}${a || h2 ? '+ ' : ''}y² = 0`;
      return { eq, disc, ang: `${fmt(ang, 1)}°`, deg: ang, say: p === q ? 'h² − ab = 0: the two lines are the same line (coincident).' : d === 0 ? 'a + b = 0: the lines are perpendicular.' : `y = ${fmt(p)}x and y = ${fmt(q)}x give (y − ${fmt(p)}x)(y − ${fmt(q)}x) = 0. tan θ = {2√{h² − ab}//|a + b|} = ${fmt(Math.abs((p - q) / d), 3)}, so θ = ${fmt(ang, 1)}°.` };
    },
    space(v) {
      const s = v.x * v.x + v.y * v.y + v.z * v.z, r = Math.sqrt(s), whole = Number.isInteger(r);
      const dc = !s ? 'not defined at O' : whole ? `(${frac(v.x, r)}, ${frac(v.y, r)}, ${frac(v.z, r)})` : `(${fmt(v.x / r, 3)}, ${fmt(v.y / r, 3)}, ${fmt(v.z / r, 3)})`;
      return { r, d: whole ? `√{${s}} = ${r}` : `√{${s}} ≈ ${fmt(r)}`, dc, say: `OP = √{x² + y² + z²} = √{${v.x * v.x} + ${v.y * v.y} + ${v.z * v.z}}. The direction cosines are {x//OP}, {y//OP}, {z//OP}, and l² + m² + n² = 1.` };
    },
    lim(v) {
      const f = LIMF[v.k], a = LIMA[v.k], H = HS[v.s - 1], l = f(a - H), r = f(a + H);
      return { H, l: fmt(l, 7), r: fmt(r, 7), lim: ['4', '1', 'does not exist'][v.k], say: [`For x ≠ 2, {x² − 4//x − 2} = x + 2. At a distance ${H} from 2 the values are ${fmt(l, 7)} and ${fmt(r, 7)}: both come close to 4, although f(2) is not defined.`, `x is in radians. Near 0, sin x ≈ x, so {sin x//x} comes close to 1 from both sides, although it is not defined at 0.`, 'From the left the values come close to 2, from the right close to 3. The one-sided limits are different, so the limit does not exist: a jump discontinuity.'][v.k] };
    },
    der(v) {
      const [f, d, n] = DER[v.k], sec = (f(v.x + v.h) - f(v.x)) / v.h, tan = d(v.x);
      return { sec, tan, diff: sec - tan, say: `For f(x) = ${n}, the secant slope {f(x + h) − f(x)//h} = ${fmt(sec, 3)}. As h → 0 it comes close to the tangent slope f′(${fmt(v.x)}) = ${fmt(tan, 3)}.` };
    },
    box(v) {
      const x = v.x, V = x * (12 - 2 * x) ** 2, dv = (12 - 2 * x) * (12 - 6 * x);
      return { v: V, dv, shape: x < 2 ? 'wide and flat' : x > 2 ? 'tall and thin' : 'the largest', say: `V = x(12 − 2x)² = ${fmt(V)} cm³. dV/dx = (12 − 2x)(12 − 6x) = ${fmt(dv)}: ${dv > 0 ? 'V is still rising, cut deeper.' : dv < 0 ? 'V is falling, the cuts are too deep.' : 'zero, and V″ < 0, so this is the largest box: 128 cm³.'}` };
    },
    acc(v) {
      const [f, F, fn, Fn] = ACC[v.k], A = F(v.x);
      return { area: A, F: `${Fn} = ${fmt(A, 3)}`, f: `${fn} = ${fmt(f(v.x), 3)}`, say: `The area from 0 to ${fmt(v.x)} is F(x) = ${Fn} = ${fmt(A, 3)}. When the edge moves on, the area grows at the rate of the height: F′(x) = f(x) = ${fn}. So integration is the reverse of differentiation.${v.k === 2 && v.x > PI / 2 ? ' Past π/2 the curve is below the x-axis, so the signed area falls.' : ''}` };
    },
    strips(v) {
      const n = v.n, k = v.k, h = (k ? 2 : 1) / n, g = k ? x => 2 * x - x * x : x => x * x;
      let s = 0; for (let i = 1; i <= n; i++) s += g(i * h) * h;
      const ex = k ? 4 / 3 : 1 / 3;
      return { sum: s, exact: k ? '{4//3}' : '{1//3}', ex, err: s - ex, say: `${n} strips of width ${fmt(h, 3)} give ${fmt(s, 4)}; the exact area is ${k ? '{4//3}' : '{1//3}'}. More strips make the error smaller. In the limit the sum becomes the definite integral ${k ? '∫(2x − x²) dx from 0 to 2' : '∫x² dx from 0 to 1'}.` };
    },
    data(v) { return ZS.map(z => 50 + 5 * v.s * (v.k ? (Math.exp(.25 * v.k * z) - 1) / (.25 * v.k) : z)); },
    disp(v) {
      const x = MATH.data(v), n = x.length, mean = x.reduce((a, b) => a + b, 0) / n, sd = Math.sqrt(x.reduce((a, b) => a + (b - mean) ** 2, 0) / n);
      const o = [...x].sort((a, b) => a - b), med = (o[n / 2 - 1] + o[n / 2]) / 2, cv = sd / mean * 100, sk = +(3 * (mean - med) / sd).toFixed(3);
      return { mean: +mean.toFixed(3), med, sd, cvn: cv, cv: `${fmt(cv, 1)}%`, sk: sk || 0, say: `σ = ${fmt(sd)} is the typical distance from the mean; C.V. = {σ//mean} × 100 = ${fmt(cv, 1)}%. ${v.k === 0 ? 'The data is symmetric: mean = median, so Sk = 0.' : v.k > 0 ? 'A long tail on the right pulls the mean above the median, so Sk = {3(mean − median)//σ} is positive.' : 'A long tail on the left pulls the mean below the median, so Sk is negative.'}` };
    },
    dice(v) {
      const [t, , m] = EVT[v.k], hit = THROWS.slice(0, v.n).filter(p => t(...p)).length, emp = hit / v.n, th = m / 36;
      return { hit, emp: fmt(emp, 3), en: emp, thn: th, th: frac(m, 36), say: `In ${v.n} throws the event happened ${hit} times: {${hit}//${v.n}} = ${fmt(emp, 3)}. The theory gives ${frac(m, 36)} = ${fmt(th, 3)}. ${v.n < 100 ? 'With few throws the two can be far apart.' : 'With many throws the experiment settles near the theory.'}` };
    },
    root(v) {
      let a = 2, b = 3, x = 3; const H = [];
      if (v.k) { H.push(x); for (let i = 0; i < v.s; i++) { x = x - F18(x) / (3 * x * x); H.push(x); } }
      else { H.push([a, b]); for (let i = 0; i < v.s; i++) { const m = (a + b) / 2; if (F18(m) < 0) a = m; else b = m; H.push([a, b]); } x = (a + b) / 2; }
      return { H, a, b, xn: x, x: fmt(x, 6), f: F18(x), err: Math.abs(x - RT), say: v.k ? (v.s ? `x_{${v.s}} = x_{${v.s - 1}} − {f(x)//f′(x)} = ${fmt(x, 6)}. The tangent leads almost straight to the root, and the correct digits roughly double each step.` : 'Start at x₀ = 3. Each step follows the tangent down to the x-axis.') : `The root lies in [${fmt(a, 5)}, ${fmt(b, 5)}], because f changes sign there. The middle ${fmt(x, 5)} is at most ${fmt(.5 ** (v.s + 1), 5)} from the root; each step halves this.` };
    },
    numint(v) {
      const n = v.n, h = 1 / n, y = range(n + 1).map(i => NI(i * h)), inner = y.slice(1, -1);
      const val = v.k ? h / 3 * (y[0] + y[n] + inner.reduce((s, q, i) => s + (i % 2 ? 2 : 4) * q, 0)) : h / 2 * (y[0] + y[n] + 2 * inner.reduce((s, q) => s + q, 0));
      return { y, vn: val, val: fmt(val, 6), ex: fmt(PI / 4, 6), err: Math.abs(val - PI / 4), say: v.k ? `Simpson’s rule fits a parabola through each three points: {h//3}[y₀ + yₙ + 4(odd) + 2(even)] = ${fmt(val, 6)}, very close to {π//4}.` : `The trapezoidal rule joins the points by straight lines: {h//2}[y₀ + yₙ + 2(the rest)] = ${fmt(val, 6)}. More strips make the error smaller.` };
    },
    forces(v) {
      const P = v.p, Q = v.q, A = rad(v.a), X = P + Q * cos(A), Y = Q * sin(A), R = Math.sqrt(Math.max(0, P * P + Q * Q + 2 * P * Q * cos(A))), z = R < 1e-6;
      return { R: z ? 0 : R, r: z ? 0 : R, t: z ? 'none' : deg(Math.atan2(Y, X)), say: `R² = P² + Q² + 2PQ cos α = ${P * P} + ${Q * Q} + 2(${P})(${Q}) cos ${v.a}°, so R = ${fmt(z ? 0 : R)} N. ${z ? 'Equal and opposite forces cancel.' : `tan θ = {Q sin α//P + Q cos α} gives θ = ${fmt(deg(Math.atan2(Y, X)), 1)}° with P.`}` };
    },
    incline(v) {
      const a = 9.8 * sin(rad(v.t)), h = v.l * sin(rad(v.t)), s = Math.sqrt(2 * 9.8 * h), t = Math.sqrt(2 * v.l / a);
      return { a, h, v: s, t, say: `a = g sin θ = 9.8 × sin ${v.t}° = ${fmt(a)} m/s². The height is ${fmt(h)} m, so v = √{2gh} = ${fmt(s)} m/s at the bottom, after ${fmt(t)} s. A ball dropped from the same height lands with the same speed, only sooner.` };
    }
  };

  /* ================= experiments ================= */

  /* ---------- logic: switches and a lamp ---------- */
  const sw = (g, x1, y1, x2, y2, closed, label, col) => { g.circ(x1, y1, 4, C.ink); g.circ(x2, y2, 4, C.ink); const a = closed ? 0 : .6, L = Math.hypot(x2 - x1, y2 - y1), b = Math.atan2(y2 - y1, x2 - x1) + a; g.line(x1, y1, x1 + L * cos(b), y1 + L * sin(b), closed ? C.sun : C.soft, 4); if (label) g.text(label, (x1 + x2) / 2, Math.min(y1, y2) - 18, col || C.ink, 14, 'center', 800); };
  SIM['m-logic'] = {
    tip: 'Turn the switches with the sliders. A lit lamp means T.', still: 1.6,
    draw(g, v, t) {
      const x = MATH.logic(v), p = !!v.p, q = !!v.q, k = v.k, Lx = 40, Rx = 250, top = 92, low = 156, bot = 276, W = C.soft;
      head(g, `${x.name} is ${x.val ? 'true' : 'false'}`);
      g.line(Lx, bot, Lx, top, W, 2.5); g.line(Lx, top, 90, top, W, 2.5); g.line(210, top, Rx, top, W, 2.5); g.line(Rx, top, Rx, bot, W, 2.5); g.line(Lx, bot, Rx, bot, W, 2.5);
      let path;
      if (k === 0) { g.line(90, top, 100, top, W, 2.5); g.line(140, top, 160, top, W, 2.5); g.line(200, top, 210, top, W, 2.5); sw(g, 100, top, 140, top, p, `p: ${TV(p)}`); sw(g, 160, top, 200, top, q, `q: ${TV(q)}`); path = [[Lx, bot], [Lx, top], [Rx, top], [Rx, bot], [Lx, bot]]; }
      else if (k < 3) {
        const up = k === 1 ? p : !p; g.line(90, top, 90, low, W, 2.5); g.line(210, top, 210, low, W, 2.5);
        [[top, up, k === 1 ? `p: ${TV(p)}` : `∼p: ${TV(!p)}`], [low, q, `q: ${TV(q)}`]].forEach(([y, on, s]) => { g.line(90, y, 125, y, W, 2.5); g.line(175, y, 210, y, W, 2.5); sw(g, 125, y, 175, y, on, s, k === 2 && y === top ? C.vio : C.ink); });
        const by = up ? top : low; path = [[Lx, bot], [Lx, top], [90, top], [90, by], [210, by], [210, top], [Rx, top], [Rx, bot], [Lx, bot]];
      } else {
        g.line(130, top, 170, top, W, 2.5); g.line(130, low, 170, low, W, 2.5); g.circ(130, low, 4, C.ink); g.circ(170, low, 4, C.ink); g.circ(130, top, 4, C.ink); g.circ(170, top, 4, C.ink);
        g.line(90, top, 130, p ? top : low, C.sun, 4); g.line(210, top, 170, q ? top : low, C.sun, 4); g.text(`p: ${TV(p)}`, 92, top - 16, C.ink, 14, 'center', 800); g.text(`q: ${TV(q)}`, 208, top - 16, C.ink, 14, 'center', 800); g.text('two-way switches', 150, low + 26, C.soft, 12);
        const y = p ? top : low; path = [[Lx, bot], [Lx, top], [90, top], [130, y], [170, y], [210, top], [Rx, top], [Rx, bot], [Lx, bot]];
      }
      g.rect(Lx - 16, 196, 32, 26, BG); g.line(Lx - 15, 202, Lx + 15, 202, C.ink, 3); g.line(Lx - 8, 214, Lx + 8, 214, C.ink, 5); g.text('cell', Lx + 22, 213, C.soft, 12, 'start');
      if (x.val) { g.run(path, t, 80, 30, 3.5, C.sun); g.glow(Rx, 206, 62 + 6 * sin(t * 5), C.sun, .55); }
      g.circ(Rx, 206, 19, x.val ? C.sun : DARK, C.ink, 2.5); g.text(x.val ? 'ON' : 'off', Rx, 211, x.val ? DARK : C.soft, 12, 'center', 800);
      const X0 = 296, cols = [318, 360, 425], rows = [[1, 1], [1, 0], [0, 1], [0, 0]], cur = rows.findIndex(r => !!r[0] === p && !!r[1] === q);
      g.rect(X0, 50, 172, 210, DARK, C.dim, 10, 2); ['p', 'q', x.name].forEach((s, i) => g.text(s, cols[i], 78, C.sun, 15, 'center', 800)); g.line(X0 + 8, 90, X0 + 164, 90, C.dim, 1.5);
      rows.forEach((r, i) => { const y = 120 + i * 36, a = clamp(t * 3 - i * .5, 0, 1), val = MATH.logic({ p: r[0], q: r[1], k }).val; g.fade(Math.max(a, .15), () => { if (i === cur) g.rect(X0 + 6, y - 22, 160, 32, `rgba(255,196,61,${.22 + .12 * sin(t * 4)})`, C.sun, 6, 2); g.text(TV(r[0]), cols[0], y, C.ink, 16, 'center', 700); g.text(TV(r[1]), cols[1], y, C.ink, 16, 'center', 700); g.text(TV(val), cols[2], y, val ? C.ex : C.bad, 17, 'center', 800); }); });
      g.text('Truth table', X0 + 86, 284, C.soft, 13);
    },
    goals: [['Light the lamp with p ∧ q.', v => v.k === 0 && v.p === 1 && v.q === 1], ['Find the only way p → q is false.', v => v.k === 2 && v.p === 1 && v.q === 0], ['Make p ↔ q true with both switches off.', v => v.k === 3 && v.p === 0 && v.q === 0]]
  };

  /* ---------- sets: a Venn diagram with dots ---------- */
  SIM['m-sets'] = {
    tip: 'Each dot is one element. Watch which region the formula counts.', still: 2.4,
    draw(g, v, t) {
      const x = MATH.sets(v), c = x.c; let A = [185, 172, 100], B = [295, 172, 100];
      if (c === 0) { A = [128, 172, 90]; B = [352, 172, 90]; } else if (c === v.a && c === v.b) { A = [240, 172, 100]; B = [240, 172, 100]; } else if (c === v.b) { A = [228, 166, 104]; B = [262, 180, 58]; } else if (c === v.a) { B = [252, 166, 104]; A = [218, 180, 58]; }
      head(g, ['A ∪ B', 'A ∩ B', 'A − B', 'B − A'][v.k] + ` has ${[x.uni, c, x.oa, x.ob][v.k]} element${[x.uni, c, x.oa, x.ob][v.k] === 1 ? '' : 's'}`);
      const cA = (px, py) => Math.hypot(px - A[0], py - A[1]) < A[2] - 9, cB = (px, py) => Math.hypot(px - B[0], py - B[1]) < B[2] - 9, cc = g.c, fill = `rgba(255,196,61,${.2 + .1 * sin(t * 3)})`;
      g.rect(18, 46, 444, 252, DARK, C.dim, 10, 2); g.text('U', 34, 68, C.soft, 15, 'center', 800);
      const disc = (Q, col) => g.circ(Q[0], Q[1], Q[2], col);
      if (v.k === 0) { disc(A, fill); disc(B, fill); } else if (v.k === 1) { cc.save(); cc.beginPath(); cc.arc(A[0], A[1], A[2], 0, TAU); cc.clip(); disc(B, fill); cc.restore(); } else if (v.k === 2) { disc(A, fill); disc(B, DARK); } else { disc(B, fill); disc(A, DARK); }
      g.circ(A[0], A[1], A[2], null, C.key, 3); g.circ(B[0], B[1], B[2], null, C.ex, 3);
      g.text('A', A[0] - A[2] * .72, A[1] - A[2] * .72, C.key, 18, 'center', 800); g.text('B', B[0] + B[2] * .72, B[1] - B[2] * .72, C.ex, 18, 'center', 800);
      const pts = []; for (let py = 60; py < 292; py += 19) for (let px = 30; px < 452; px += 19) pts.push([px, py]);
      const edge = (a, b) => Math.min(Math.abs(Math.hypot(a - A[0], b - A[1]) - A[2]), Math.abs(Math.hypot(a - B[0], b - B[1]) - B[2])), place = (test, n, col) => { const in_ = pts.filter(q => test(...q)); if (!in_.length) return []; const m = in_.reduce((p, q) => edge(...q) > edge(...p) ? q : p); return in_.sort((p, q) => Math.hypot(p[0] - m[0], p[1] - m[1]) - Math.hypot(q[0] - m[0], q[1] - m[1])).slice(0, n).map(q => [...q, col]); };
      const D = [...place((a, b) => cA(a, b) && !cB(a, b), x.oa, C.key), ...place((a, b) => cA(a, b) && cB(a, b), c, C.sun), ...place((a, b) => cB(a, b) && !cA(a, b), x.ob, C.ex)];
      D.forEach((d, i) => { const a = clamp(t * 9 - i, 0, 1); if (a > 0) g.circ(d[0], d[1] - (1 - a) * 12, 6.5, d[2], BG, 1.5); });
      g.text(['n(A ∪ B) = ' + `${v.a} + ${v.b} − ${c} = ${x.uni}`, `n(A ∩ B) = ${c}`, `n(A − B) = ${v.a} − ${c} = ${x.oa}`, `n(B − A) = ${v.b} − ${c} = ${x.ob}`][v.k], 240, 293, C.sun, 15, 'center', 800);
    },
    goals: [['Make the sets disjoint.', v => Math.min(v.c, v.a, v.b) === 0], ['Put B inside A.', v => v.c >= v.b && v.a > v.b], ['Make n(A ∪ B) = 15 with a common part.', v => { const c = Math.min(v.c, v.a, v.b); return c > 0 && v.a + v.b - c === 15; }]]
  };

  /* ---------- a function and its inverse ---------- */
  SIM['m-functions'] = {
    tip: 'The point jumps across the line y = x to its mirror place.', still: 2,
    draw(g, v, t) {
      const [f, fi, n, , ni] = FUN[v.k], W = [[-4, 6], [-8, 8], [-3, 8]][v.k], P = PL(W[0], W[1], W[0], W[1], 40, 46, 290, 296), y = f(v.x);
      head(g, `f(x) = ${n} and its inverse`);
      const st = v.k === 1 ? 2 : 1; axes(g, P, st, st, st * 2, st * 2);
      clip(g, P, () => { g.line(P.X(W[0]), P.Y(W[0]), P.X(W[1]), P.Y(W[1]), C.soft, 1.5, [6, 6]); curve(g, P, f, C.key, 3.5); curve(g, P, fi, C.ex, 3.5, v.k === 2 ? 1e-3 : W[0]);
        const a = [P.X(v.x), P.Y(y)], b = [P.X(y), P.Y(v.x)], u = ease((t - .4) / 1.3), m = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
        g.line(a[0], a[1], m[0], m[1], C.sun, 2, [5, 5]); dot(g, a[0], a[1], C.key, 7); if (u > .98) dot(g, b[0], b[1], C.ex, 7); else dot(g, m[0], m[1], C.sun, 6); });
      g.text('y = x', P.X(W[1]) - 6, P.Y(W[1]) + 18, C.soft, 12, 'end');
      const X0 = 304; g.text(`f(x) = ${n}`, X0, 80, C.key, 16, 'start', 800); g.text(`f⁻¹(x) = ${ni}`, X0, 108, C.ex, 16, 'start', 800);
      g.text('point on f', X0, 152, C.soft, 13, 'start'); g.text(`(${fmt(v.x)}, ${fmt(y)})`, X0, 174, C.key, 17, 'start', 800);
      g.text('mirror point on f⁻¹', X0, 210, C.soft, 13, 'start'); g.text(`(${fmt(y)}, ${fmt(v.x)})`, X0, 232, C.ex, 17, 'start', 800); g.text('x and y change places', X0, 270, C.sun, 13, 'start', 700);
    },
    goals: [['Find a point of 2x + 1 that is its own mirror image.', v => v.k === 0 && v.x === -1], ['Show the mirror of (0, 1) on ln x.', v => v.k === 2 && v.x === 0], ['Find where x³ meets its inverse at a negative x.', v => v.k === 1 && v.x === -1]]
  };

  /* ---------- waves ---------- */
  SIM['m-curves'] = {
    tip: 'The faint wave is y = sin x. Compare yours with it.', still: 2.6,
    draw(g, v, t) {
      const x = MATH.wave(v), P = PL(0, TAU, -3.6, 3.6, 40, 50, 466, 300), f = z => v.a * (v.k ? cos : sin)(v.b * z), u = ease(t / 2.4);
      head(g, x.name.replace('y = ', 'y = '));
      axes(g, P, PI / 2, 1, 0, 1); ['π/2', 'π', '3π/2', '2π'].forEach((s, i) => g.text(s, P.X((i + 1) * PI / 2), P.Y(0) + 16, C.soft, 12));
      g.line(P.L, P.Y(v.a), P.R, P.Y(v.a), C.vio, 1.2, [4, 6]); g.line(P.L, P.Y(-v.a), P.R, P.Y(-v.a), C.vio, 1.2, [4, 6]);
      curve(g, P, sin, C.dim, 2, 0, TAU, 160, [5, 5]); curve(g, P, f, C.key, 3.5, 0, TAU * u, 360);
      const e = TAU * u; dot(g, P.X(e), P.Y(f(e)), C.sun, 6);
      const per = TAU / v.b; if (u > per / TAU) { const y = P.Y(Math.min(3.35, v.a + .35)); g.line(P.X(0), y, P.X(per), y, C.sun, 2.5); g.line(P.X(0), y - 6, P.X(0), y + 6, C.sun, 2.5); g.line(P.X(per), y - 6, P.X(per), y + 6, C.sun, 2.5); g.text(`one period = ${PERP[v.b - 1]}`, P.X(per / 2), y - 8, C.sun, 13, 'center', 800); }
      g.text(`range [−${v.a}, ${v.a}]`, P.R - 4, P.Y(-v.a) + 16, C.vio, 12, 'end', 700);
    },
    goals: [['Make the period π.', v => v.b === 2], ['Make y = 3 cos 4x.', v => v.k === 1 && v.a === 3 && v.b === 4], ['Make the range [−2, 2] with period 2π/3.', v => v.a === 2 && v.b === 3]]
  };

  /* ---------- a geometric series fills a square ---------- */
  SIM['m-series'] = {
    tip: 'Each new piece is r times the piece before it.', still: 4,
    draw(g, v, t) {
      const x = MATH.gp(v), S = 200, X = 34, Y = 66, col = [C.key, C.ex, C.vio, C.sun]; head(g, `Sum of ${v.n} term${v.n > 1 ? 's' : ''} = ${fmt(x.sn, 4)}`);
      g.rect(X, Y, S, S, DARK, C.ink, 2, 2.5); let R = [X, Y, S, S]; const shown = Math.min(v.n, Math.floor(t / .28) + 1);
      for (let i = 0; i < shown; i++) { const [a, b, w, h] = R, k = 1 - v.r, grow = ease((t - i * .28) / .28); let piece; if (i % 2 === 0) { piece = [a, b, w * k, h]; R = [a + w * k, b, w * v.r, h]; } else { piece = [a, b, w, h * k]; R = [a, b + h * k, w, h * v.r]; } g.rect(piece[0], piece[1], Math.max(.5, piece[2] * (i % 2 ? 1 : grow)), Math.max(.5, piece[3] * (i % 2 ? grow : 1)), col[i % 4], BG, 0, 1); }
      g.text('the whole square = 1', X + S / 2, Y + S + 22, C.soft, 13);
      const P = PL(0, 12.6, 0, 1.12, 292, 62, 466, 262); axes(g, P, 2, .25, 2, .25);
      g.line(P.L, P.Y(1), P.R, P.Y(1), C.sun, 2, [7, 5]); g.text('sum to infinity = 1', P.R, P.Y(1) - 8, C.sun, 12, 'end', 700);
      const pts = range(shown).map(i => [P.X(i + 1), P.Y(1 - v.r ** (i + 1))]); g.poly(pts, C.ex, 2); pts.forEach((p, i) => dot(g, p[0], p[1], col[i % 4], 4.5));
      g.text('n', P.R, P.B + 28, C.soft, 12, 'end'); g.text(`still missing rⁿ = ${v.r ** v.n < .001 ? (v.r ** v.n).toExponential(1) : fmt(v.r ** v.n, 4)}`, 379, 300, C.ink, 14, 'center', 700);
    },
    goals: [['Get within 0.001 of 1.', v => v.r ** v.n < .001], ['Make the first piece 0.7 of the square.', v => near(v.r, .3)], ['Use 12 terms and still miss more than 0.2.', v => v.n === 12 && v.r ** 12 > .2]]
  };

  /* ---------- a matrix moves the plane ---------- */
  SIM['m-matrix'] = {
    tip: 'The blue arrow is where i goes, the green arrow where j goes.', still: 2,
    draw(g, v, t) {
      const x = MATH.mat(v), u = ease(t / 1.6), m = [lerp(1, v.a, u), lerp(0, v.b, u), lerp(0, v.c, u), lerp(1, v.d, u)], O = [240, 180], s = 34;
      const T = (p, q) => [O[0] + (m[0] * p + m[1] * q) * s, O[1] - (m[2] * p + m[3] * q) * s];
      head(g, `det = ${fmt(x.det)}`);
      const c = g.c; c.save(); c.beginPath(); c.rect(0, 40, 480, 280); c.clip();
      for (let i = -8; i <= 8; i++) { g.line(...T(i, -8), ...T(i, 8), GRID, 1.2); g.line(...T(-8, i), ...T(8, i), GRID, 1.2); }
      g.line(O[0] - 240, O[1], O[0] + 240, O[1], C.dim, 1); g.line(O[0], 40, O[0], 320, C.dim, 1);
      g.poly([[O[0], O[1]], [O[0] + s, O[1]], [O[0] + s, O[1] - s], [O[0], O[1] - s]], C.soft, 1.5, null, [4, 4], true);
      const sq = [T(0, 0), T(1, 0), T(1, 1), T(0, 1)], det = m[0] * m[3] - m[1] * m[2]; g.poly(sq, det < -1e-9 ? C.bad : C.sun, 2.5, det < -1e-9 ? 'rgba(255,143,128,.3)' : 'rgba(255,196,61,.3)', null, true);
      g.arrow(O[0], O[1], ...T(1, 0), C.key, 4.5); g.arrow(O[0], O[1], ...T(0, 1), C.ex, 4.5);
      const ring = range(73).map(i => T(cos(i * TAU / 72), sin(i * TAU / 72))); g.poly(ring, C.vio, 1.5, null, [4, 4]); const w = t * 1.3; g.line(O[0], O[1], ...T(cos(w), sin(w)), C.vio, 1.5); dot(g, ...T(cos(w), sin(w)), C.vio, 5); c.restore();
      g.rect(10, 238, 150, 72, DARK, C.dim, 8, 1.5); g.text(`i → (${fmt(v.a)}, ${fmt(v.c)})`, 20, 260, C.key, 14, 'start', 800); g.text(`j → (${fmt(v.b)}, ${fmt(v.d)})`, 20, 280, C.ex, 14, 'start', 800); g.text(`area = ${fmt(x.area)}`, 20, 300, C.sun, 14, 'start', 800);
      if (u > .98 && x.det === 0) g.text('squashed flat: no inverse', 470, 300, C.bad, 14, 'end', 800); else if (u > .98 && x.det < 0) g.text('flipped over', 470, 300, C.bad, 14, 'end', 800);
    },
    goals: [['Squash the square flat (det = 0).', v => v.a * v.d - v.b * v.c === 0], ['Flip it over with det = −1.', v => v.a * v.d - v.b * v.c === -1], ['Make the area 4.', v => Math.abs(v.a * v.d - v.b * v.c) === 4]]
  };

  /* ---------- the parabola and its roots ---------- */
  SIM['m-quadratic'] = {
    tip: 'The red dots are the roots: where the curve meets the x-axis.', still: 1.6,
    draw(g, v, t) {
      const x = MATH.quad(v), P = PL(-8, 8, -16, 16, 40, 46, 466, 300), f = z => v.a * z * z + v.b * z + v.c, m = -v.b / (2 * v.a);
      head(g, x.eq);
      axes(g, P, 1, 2, 2, 4);
      clip(g, P, () => { g.line(P.X(m), P.T, P.X(m), P.B, C.vio, 1.5, [5, 5]); curve(g, P, f, C.key, 3.5);
        const z = -8 + ((t * 4) % 16); dot(g, P.X(z), P.Y(f(z)), C.sun, 5); dot(g, P.X(m), P.Y(f(m)), C.vio, 5);
        if (x.d >= 0) { const s = Math.sqrt(x.d) / (2 * v.a), pulse = 7 + 2 * sin(t * 5); [m - s, m + s].forEach(r => { g.circ(P.X(r), P.Y(0), pulse, C.bad, BG, 2); }); } });
      g.rect(300, 54, 162, 72, DARK, C.dim, 8, 1.5); g.text(`D = ${x.d}`, 312, 78, x.d > 0 ? C.ex : x.d === 0 ? C.sun : C.bad, 16, 'start', 800);
      g.text(x.d > 0 ? 'two real roots' : x.d === 0 ? 'equal roots' : 'no real root', 312, 98, C.ink, 13, 'start'); g.text(`roots: ${x.roots}`, 312, 116, C.ink, 13, 'start', 700);
      g.text('axis of symmetry', P.X(m) + 6, P.B - 8, C.vio, 11, 'start');
    },
    goals: [['Make the roots equal.', v => v.b * v.b - 4 * v.a * v.c === 0], ['Lift the curve off the axis: no real roots.', v => v.b * v.b - 4 * v.a * v.c < 0], ['Make the roots 2 and 3.', v => v.a === 1 && v.b === -5 && v.c === 6]]
  };

  /* ---------- complex numbers turn ---------- */
  SIM['m-complex'] = {
    tip: 'Watch the yellow arrow move from z to the answer.', still: 2,
    draw(g, v, t) {
      const x = MATH.cx(v), a = v.x, b = v.y, r = Math.hypot(a, b), th = Math.atan2(b, a), u = ease((t - .3) / 1.5);
      let w; if (v.k === 0) w = [a, lerp(b, -b, u)]; else if (v.k === 1) { const f = th + u * PI / 2; w = [r * cos(f), r * sin(f)]; } else { const R = r ** (1 + u), f = th * (1 + u); w = [R * cos(f), R * sin(f)]; }
      const big = Math.max(r, Math.hypot(...x.pt), 1), s = Math.min(30, 128 / big), O = [190, 180], S = (p, q) => [O[0] + p * s, O[1] - q * s];
      head(g, x.w);
      for (let i = -12; i <= 12; i++) { if (Math.abs(i * s) < 180) { g.line(O[0] + i * s, 44, O[0] + i * s, 316, GRID, 1); } if (Math.abs(i * s) < 136) g.line(10, O[1] - i * s, 370, O[1] - i * s, GRID, 1); }
      g.line(10, O[1], 370, O[1], C.soft, 1.6); g.line(O[0], 44, O[0], 316, C.soft, 1.6); g.text('Re', 366, O[1] - 8, C.soft, 13, 'end'); g.text('Im', O[0] + 8, 58, C.soft, 13, 'start');
      if (v.k === 1) g.circ(O[0], O[1], r * s, null, C.dim, 1.5);
      if (v.k === 0) g.line(...S(a, b), ...S(a, -b), C.dim, 1.5, [5, 5]);
      g.arrow(O[0], O[1], ...S(a, b), C.key, 4.5); g.arrow(O[0], O[1], ...S(...w), C.sun, 4.5); dot(g, ...S(a, b), C.key, 5); dot(g, ...S(...w), C.sun, 5);
      g.text('z', S(a, b)[0] + 10, S(a, b)[1] - 8, C.key, 15, 'start', 800);
      g.rect(380, 60, 92, 112, DARK, C.dim, 8, 1.5); g.text('z', 392, 84, C.soft, 13, 'start'); g.text(x.z, 392, 104, C.key, 15, 'start', 800); g.text('|z|', 392, 130, C.soft, 13, 'start'); g.text(fmt(r), 392, 152, C.key, 15, 'start', 800);
      g.text(['mirror in the real axis', 'a quarter turn', 'double the angle'][v.k], 470, 300, C.sun, 14, 'end', 800);
    },
    goals: [['Make |z| = 5.', v => v.x * v.x + v.y * v.y === 25], ['Make z equal to its own conjugate.', v => v.y === 0], ['Make z² a negative real number.', v => v.k === 2 && v.x === 0 && v.y !== 0]]
  };

  /* ---------- inverse circular functions ---------- */
  SIM['m-inverse'] = {
    tip: 'Only the green part of the circle is allowed.', still: 1.8,
    draw(g, v, t) {
      const x = MATH.inv(v), cx = 120, cy = 180, r = 88, th = rad(x.a) * ease(t / 1.5), k = v.k;
      head(g, `${INV[k][1]}⁻¹(${fmt(v.x)}) = ${x.ang}`);
      g.line(cx - r - 16, cy, cx + r + 22, cy, C.soft, 1.5); g.line(cx, cy - r - 16, cx, cy + r + 16, C.soft, 1.5); g.circ(cx, cy, r, null, C.dim, 2);
      if (k === 1) g.arc(cx, cy, r, -PI, 0, C.ex, 6); else g.arc(cx, cy, r, -PI / 2, PI / 2, C.ex, 6);
      if (k === 2) { hole(g, cx, cy - r, C.ex); hole(g, cx, cy + r, C.ex); g.line(cx + r, cy - r - 10, cx + r, cy + r + 10, C.vio, 1.5); dot(g, cx + r, cy - v.x * r, C.vio, 5); }
      else if (k === 0) g.line(cx - r - 10, cy - v.x * r, cx + r + 10, cy - v.x * r, C.vio, 2, [6, 5]); else g.line(cx + v.x * r, cy - r - 10, cx + v.x * r, cy + r + 10, C.vio, 2, [6, 5]);
      const px = cx + r * cos(th), py = cy - r * sin(th); g.line(cx, cy, px, py, C.sun, 3); if (k === 2) g.line(px, py, cx + r, cy - v.x * r, C.sun, 1.5, [3, 4]); dot(g, px, py, C.sun, 6.5);
      if (Math.abs(th) > .02) g.arc(cx, cy, 26, -th, 0, C.sun, 2.5);
      g.text(['y = x', 'x = value', 'tan line'][k], 30, 308, C.vio, 12, 'start');
      const P = PL(-1.1, 1.1, k === 1 ? -10 : -100, k === 1 ? 190 : 100, 268, 52, 466, 292); axes(g, P, .5, k === 1 ? 45 : 45, .5, k === 1 ? 45 : 45);
      curve(g, P, z => deg(INV[k][0](z)), C.ex, 3, -1, 1); dot(g, P.X(v.x), P.Y(x.a), C.sun, 6); g.text(`y = ${INV[k][1]}⁻¹ x (degrees)`, 367, 312, C.ex, 12, 'center', 700);
    },
    goals: [['Find the angle 30°.', v => v.k === 0 && near(v.x, .5)], ['Make cos⁻¹ give 180°.', v => v.k === 1 && near(v.x, -1)], ['Make tan⁻¹ give −45°.', v => v.k === 2 && near(v.x, -1)]]
  };

  /* ---------- trigonometric equations ---------- */
  SIM['m-trig-eq'] = {
    tip: 'A dot runs along one turn. Each crossing is a solution.', still: 3.4,
    draw(g, v, t) {
      const x = MATH.teq(v), P = PL(0, 360, -2, 2, 44, 48, 466, 280), f = TR[v.k], run = Math.min(360, t * 115);
      head(g, x.eq);
      axes(g, P, 45, .5, 90, 1, z => z + '°');
      clip(g, P, () => { curve(g, P, f, C.key, 3.2, 0, 360, 360); g.line(P.L, P.Y(v.c), P.R, P.Y(v.c), C.sun, 2.5); if (run < 360 && Number.isFinite(f(run)) && Math.abs(f(run)) < 2) dot(g, P.X(run), P.Y(f(run)), C.vio, 5.5); });
      x.sols.forEach((s, i) => { if (run >= s) { g.line(P.X(s), P.Y(v.c), P.X(s), P.Y(0), C.ex, 1.5, [4, 4]); dot(g, P.X(s), P.Y(v.c), C.ex, 7); g.text(fmt(s, 1) + '°', P.X(s), v.c > 0 ? P.Y(0) + 18 + (i % 2) * 14 : P.Y(0) - 10 - (i % 2) * 14, C.ex, 13, 'center', 800); } });
      g.text(`y = ${fmt(v.c)}`, P.R, P.Y(v.c) - 8, C.sun, 13, 'end', 800); g.text(run >= 360 ? `${x.sols.length} solution${x.sols.length > 1 ? 's' : ''} in one turn` : '', 240, 306, C.ink, 14, 'center', 700);
    },
    goals: [['Find an equation with only one solution in one turn.', v => MATH.teq(v).sols.length === 1], ['Make the solutions 60° and 300°.', v => v.k === 1 && near(v.c, .5)], ['Solve tan θ = 0.', v => v.k === 2 && near(v.c, 0)]]
  };

  /* ---------- a vector from two others ---------- */
  SIM['m-vectors'] = {
    tip: 'First x times a, then y times b. The yellow arrow is the sum.', still: 3,
    draw(g, v, t) {
      const x = MATH.vec(v), O = [240, 172], s = 20, S = (p, q) => [O[0] + p * s, O[1] - q * s], u1 = ease(t / .9), u2 = ease((t - .9) / .9), u3 = ease((t - 1.8) / .8);
      const co = z => z === 1 ? '' : z === -1 ? MINUS : fmt(z); head(g, `${co(v.p)}a ${v.q < 0 ? MINUS : '+'} ${co(Math.abs(v.q))}b = ${x.r}`);
      for (let i = -12; i <= 12; i++) g.line(O[0] + i * s, 42, O[0] + i * s, 318, GRID, 1); for (let i = -6; i <= 7; i++) g.line(0, O[1] - i * s, 480, O[1] - i * s, GRID, 1);
      g.line(0, O[1], 480, O[1], C.soft, 1.5); g.line(O[0], 42, O[0], 318, C.soft, 1.5);
      const T = S(...AIM); g.circ(T[0], T[1], 10 + 2 * sin(t * 4), null, C.sun, 3); g.text('target (4, −1)', T[0] + 14, T[1] + 22, C.sun, 12, 'start', 700);
      g.arrow(O[0], O[1], ...S(...VA), C.key, 2.5); g.arrow(O[0], O[1], ...S(...VB), C.ex, 2.5); g.text('a', S(...VA)[0] + 6, S(...VA)[1] - 4, C.key, 14, 'start', 800); g.text('b', S(...VB)[0] - 8, S(...VB)[1] - 4, C.ex, 14, 'end', 800);
      const A = [v.p * VA[0] * u1, v.p * VA[1] * u1], E = [A[0] + v.q * VB[0] * u2, A[1] + v.q * VB[1] * u2];
      g.arrow(O[0], O[1], ...S(...A), C.key, 5); if (t > .9) g.arrow(...S(...A), ...S(...E), C.ex, 5);
      if (u3 > 0) g.arrow(O[0], O[1], ...S(x.pt[0] * u3, x.pt[1] * u3), C.sun, 4);
      g.rect(8, 250, 166, 60, DARK, C.dim, 8, 1.5); g.text(`x = ${fmt(v.p)}, y = ${fmt(v.q)}`, 18, 274, C.ink, 14, 'start', 700); g.text(`result ${x.r}`, 18, 296, C.sun, 14, 'start', 800);
    },
    goals: [['Reach the yellow point (4, −1).', v => v.p === 1 && v.q === -2], ['Make the result the zero vector.', v => v.p === 0 && v.q === 0], ['Make the result point straight up.', v => 2 * v.p - v.q === 0 && v.p + v.q > 0]]
  };

  /* ---------- distance from a line ---------- */
  SIM['m-lines'] = {
    tip: 'The red segment is the perpendicular distance.', still: 1.6,
    draw(g, v, t) {
      const x = MATH.line(v), P = PL(-5, 9.5, -5, 9, 20, 40, 300, 310), fl = z => (12 - 3 * z) / 4, F = [v.h - x.val * 3 / 25, v.k - x.val * 4 / 25], u = ease(t / 1.3);
      head(g, `d = ${fmt(x.d)}`);
      axes(g, P, 1, 1, 2, 2);
      clip(g, P, () => { g.poly([[P.X(-5), P.Y(fl(-5))], [P.X(9.5), P.Y(fl(9.5))], [P.X(9.5), P.Y(-5)], [P.X(-5), P.Y(-5)]], null, 0, 'rgba(116,185,255,.1)'); g.line(P.X(-5), P.Y(fl(-5)), P.X(9.5), P.Y(fl(9.5)), C.key, 3.5);
        const a = [P.X(v.h), P.Y(v.k)], b = [P.X(F[0]), P.Y(F[1])], m = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
        if (x.val) { g.line(a[0], a[1], m[0], m[1], C.bad, 3.5); if (u > .97) { const d = [3 / 5, -4 / 5].map(z => z * 9 * Math.sign(x.val)), n = [4 / 5, 3 / 5].map(z => z * 9); g.poly([[b[0] + n[0], b[1] + n[1]], [b[0] + n[0] - d[0], b[1] + n[1] - d[1]], [b[0] - d[0], b[1] - d[1]]], C.ink, 1.5); } }
        dot(g, a[0], a[1], C.sun, 7); });
      g.text('3x + 4y = 12', P.X(-4.6), P.Y(fl(-4.6)) - 10, C.key, 13, 'start', 800); g.text('O side', P.X(-4.6), P.Y(-4.4), C.key, 12, 'start');
      const X0 = 310; g.text(`P = (${v.h}, ${v.k})`, X0, 76, C.sun, 16, 'start', 800); g.text('3h + 4k − 12', X0, 112, C.soft, 13, 'start'); g.text(`= ${fmt(x.val)}`, X0, 134, C.ink, 16, 'start', 800);
      g.text('d = |3h + 4k − 12| ÷ 5', X0, 170, C.soft, 13, 'start'); g.text(`= ${Math.abs(x.val)} ÷ 5 = ${fmt(x.d)}`, X0, 192, C.bad, 16, 'start', 800); g.text(x.side, X0, 232, C.ink, 14, 'start', 700);
    },
    goals: [['Put the point on the line.', v => 3 * v.h + 4 * v.k === 12], ['Make the distance exactly 2.', v => Math.abs(3 * v.h + 4 * v.k - 12) === 10], ['Find a point on the origin side at distance 3.', v => 3 * v.h + 4 * v.k - 12 === -15]]
  };

  /* ---------- a pair of lines ---------- */
  SIM['m-pair'] = {
    tip: 'Two lines through O come from one equation of second degree.', still: 1.8,
    draw(g, v, t) {
      const x = MATH.pair(v), O = [176, 182], s = 34, u = ease(t / 1.4), a1 = Math.atan(v.p) * u, a2 = Math.atan(v.q) * u;
      head(g, x.eq);
      const c = g.c; c.save(); c.beginPath(); c.rect(10, 42, 334, 272); c.clip();
      for (let i = -6; i <= 6; i++) { g.line(O[0] + i * s, 42, O[0] + i * s, 316, GRID, 1); g.line(0, O[1] + i * s, 344, O[1] + i * s, GRID, 1); }
      g.line(10, O[1], 344, O[1], C.soft, 1.5); g.line(O[0], 42, O[0], 316, C.soft, 1.5);
      const L = (a, col) => g.line(O[0] - 400 * cos(a), O[1] + 400 * sin(a), O[0] + 400 * cos(a), O[1] - 400 * sin(a), col, 3.5); L(a2, C.ex); L(a1, C.key);
      if (u > .97 && v.p !== v.q) { let p = Math.atan(v.p), q = Math.atan(v.q); if (Math.abs(p - q) > PI / 2) { if (p < q) p += PI; else q += PI; } g.arc(O[0], O[1], 40, -Math.max(p, q), -Math.min(p, q), C.sun, 3); }
      c.restore(); dot(g, O[0], O[1], C.ink, 4);
      const co = z => z === 1 ? '' : z === -1 ? MINUS : fmt(z), X0 = 354; g.text(`y = ${co(v.p)}x`.replace('= 0x', '= 0'), X0, 72, C.key, 15, 'start', 800); g.text(`y = ${co(v.q)}x`.replace('= 0x', '= 0'), X0, 96, C.ex, 15, 'start', 800);
      g.text(`a = ${fmt(v.p * v.q)}, b = 1`, X0, 134, C.ink, 13, 'start'); g.text(`h = ${fmt(-(v.p + v.q) / 2)}`, X0, 154, C.ink, 13, 'start'); g.text(`h² − ab = ${fmt(x.disc)}`, X0, 178, C.ink, 13, 'start', 700);
      g.text(`angle ${x.ang}`, X0, 214, C.sun, 16, 'start', 800); g.text(v.p === v.q ? 'coincident' : 1 + v.p * v.q === 0 ? 'perpendicular' : '', X0, 240, C.bad, 14, 'start', 800);
    },
    goals: [['Make the lines perpendicular.', v => 1 + v.p * v.q === 0], ['Make the two lines coincide.', v => v.p === v.q], ['Make the angle 45°.', v => Math.abs(MATH.pair(v).deg - 45) < .01]]
  };

  /* ---------- a point in space ---------- */
  SIM['m-space'] = {
    tip: 'Walk x along, then y across, then z up. The yellow line is OP.', still: 3,
    draw(g, v, t) {
      const x = MATH.space(v), O = [168, 238], s = 26, J = (a, b, c) => [O[0] - a * s * .62 + b * s, O[1] + a * s * .42 - c * s];
      head(g, `OP = ${x.d.replace(/[{}]/g, '').replace('√', '√')}`);
      [[7, 0, 0, 'X'], [0, 7, 0, 'Y'], [0, 0, 6.6, 'Z']].forEach(([a, b, c, n]) => { g.arrow(...O, ...J(a, b, c), C.soft, 2); g.text(n, J(a, b, c)[0] + (n === 'X' ? -12 : 10), J(a, b, c)[1] + 4, C.soft, 14, 'center', 800); });
      const X = v.x, Y = v.y, Z = v.z, E = [[[0, 0, 0], [X, 0, 0]], [[X, 0, 0], [X, Y, 0]], [[0, 0, 0], [0, Y, 0]], [[0, Y, 0], [X, Y, 0]], [[0, 0, Z], [X, 0, Z]], [[X, 0, Z], [X, Y, Z]], [[0, 0, Z], [0, Y, Z]], [[0, Y, Z], [X, Y, Z]], [[0, 0, 0], [0, 0, Z]], [[X, 0, 0], [X, 0, Z]], [[0, Y, 0], [0, Y, Z]], [[X, Y, 0], [X, Y, Z]]];
      E.forEach(([p, q]) => g.line(...J(...p), ...J(...q), C.dim, 1.5, [4, 4]));
      const legs = [[[0, 0, 0], [X, 0, 0], C.key], [[X, 0, 0], [X, Y, 0], C.ex], [[X, Y, 0], [X, Y, Z], C.vio]];
      legs.forEach(([p, q, col], i) => { const u = ease(t / .7 - i); if (u > 0) { const m = p.map((z, j) => lerp(z, q[j], u)); g.line(...J(...p), ...J(...m), col, 4); } });
      const u = ease((t - 2.1) / .7); if (u > 0) g.line(...O, ...J(X * u, Y * u, Z * u), C.sun, 4); dot(g, ...J(X, Y, Z), C.sun, 6.5); g.text('P', J(X, Y, Z)[0] + 10, J(X, Y, Z)[1] - 8, C.sun, 15, 'start', 800); g.text('O', O[0] - 10, O[1] + 16, C.ink, 14, 'center', 800);
      const X0 = 348; g.text(`P = (${X}, ${Y}, ${Z})`, X0, 74, C.sun, 16, 'start', 800); g.text(`x = ${X}`, X0, 104, C.key, 14, 'start', 700); g.text(`y = ${Y}`, X0, 124, C.ex, 14, 'start', 700); g.text(`z = ${Z}`, X0, 144, C.vio, 14, 'start', 700);
      g.text('OP² = x² + y² + z²', X0, 180, C.soft, 13, 'start'); g.text(`= ${X * X + Y * Y + Z * Z}`, X0, 200, C.ink, 15, 'start', 800);
      g.text('l, m, n =', X0, 236, C.soft, 13, 'start'); g.text(x.r ? [X, Y, Z].map(q => fmt(q / x.r, 2)).join(', ') : 'not defined', X0, 256, C.ink, 14, 'start', 700);
    },
    goals: [['Make OP = 7.', v => v.x * v.x + v.y * v.y + v.z * v.z === 49], ['Put P on the z-axis.', v => v.x === 0 && v.y === 0 && v.z > 0], ['Make OP = 3 with no zero coordinate.', v => v.x * v.y * v.z !== 0 && v.x * v.x + v.y * v.y + v.z * v.z === 9]]
  };

  /* ---------- limits ---------- */
  SIM['m-limits'] = {
    tip: 'Two dots walk towards the point, one from each side.', still: 2.2,
    draw(g, v, t) {
      const x = MATH.lim(v), f = LIMF[v.k], a = LIMA[v.k], hh = lerp(2, x.H, ease(t / 2)), W = [[0, 4, 0, 6.6], [-6.5, 6.5, -.45, 1.75], [-1, 3, 0, 5.4]][v.k], P = PL(...W, 44, 48, 466, 296);
      head(g, ['f(x) = (x² − 4) ÷ (x − 2) near 2', 'f(x) = sin x ÷ x near 0', 'a jump at x = 1'][v.k]);
      axes(g, P, v.k === 1 ? 1 : .5, v.k === 1 ? .25 : 1, v.k === 1 ? 2 : 1, v.k === 1 ? .5 : 1);
      clip(g, P, () => { if (v.k === 2) { curve(g, P, f, C.key, 3.5, -1, .999); curve(g, P, f, C.key, 3.5, 1, 3); hole(g, P.X(1), P.Y(2), C.key); dot(g, P.X(1), P.Y(3), C.key, 5); } else { curve(g, P, f, C.key, 3.5); hole(g, P.X(a), P.Y(v.k ? 1 : 4), C.key); }
        const L = [4, 1, 3][v.k]; g.circ(P.X(a), P.Y(L), 11 + 5 * sin(t * 5), null, C.sun, 2);
        [[a - hh, C.vio], [a + hh, C.ex]].forEach(([z, col]) => { const y = f(z); g.line(P.X(z), P.Y(y), P.X(z), P.Y(Math.max(0, W[2])), col, 1.2, [3, 4]); g.line(P.X(z), P.Y(y), P.L, P.Y(y), col, 1.2, [3, 4]); dot(g, P.X(z), P.Y(y), col, 6.5); }); });
      const bx = v.k === 1 ? 52 : 250, by = v.k === 1 ? 52 : 214; g.rect(bx, by, 212, 74, DARK, C.dim, 8, 1.5); g.text(`from the left: ${x.l}`, bx + 12, by + 24, C.vio, 14, 'start', 800); g.text(`from the right: ${x.r}`, bx + 12, by + 44, C.ex, 14, 'start', 800); g.text(`limit: ${x.lim}`, bx + 12, by + 64, C.sun, 14, 'start', 800);
    },
    goals: [['Come within 0.001 of x = 2.', v => v.k === 0 && v.s === 6], ['Show that sin x ÷ x comes close to 1.', v => v.k === 1 && v.s >= 4], ['Find a limit that does not exist.', v => v.k === 2]]
  };

  /* ---------- secant to tangent ---------- */
  SIM['m-derivative'] = {
    tip: 'The red secant turns into the green tangent as Q slides to P.', still: 2.2,
    draw(g, v, t) {
      const x = MATH.der(v), [f, d, n] = DER[v.k], hh = lerp(Math.max(2, v.h), v.h, ease(t / 1.8)), a = v.x - 1.4, b = v.x + Math.max(2, v.h) + 1;
      let lo = Infinity, hi = -Infinity; for (let i = 0; i <= 60; i++) { const y = f(a + (b - a) * i / 60); lo = Math.min(lo, y); hi = Math.max(hi, y); } const pad = (hi - lo) * .18 + .3;
      const P = PL(a, b, lo - pad, hi + pad, 44, 48, 466, 296); head(g, `f(x) = ${n}: slope at x = ${fmt(v.x)}`);
      axes(g, P, .5, (hi - lo) > 20 ? 5 : (hi - lo) > 6 ? 2 : .5, 1, (hi - lo) > 20 ? 10 : (hi - lo) > 6 ? 2 : 1);
      clip(g, P, () => { curve(g, P, f, C.key, 3.5); const px = v.x, py = f(px), qx = px + hh, qy = f(qx), m = (qy - py) / hh, k = d(px);
        g.line(P.X(a), P.Y(py + m * (a - px)), P.X(b), P.Y(py + m * (b - px)), C.bad, 2.5); g.line(P.X(a), P.Y(py + k * (a - px)), P.X(b), P.Y(py + k * (b - px)), C.ex, 2.5, [8, 5]);
        g.line(P.X(px), P.Y(py), P.X(qx), P.Y(py), C.soft, 1.5, [3, 3]); g.line(P.X(qx), P.Y(py), P.X(qx), P.Y(qy), C.soft, 1.5, [3, 3]);
        dot(g, P.X(px), P.Y(py), C.sun, 7); dot(g, P.X(qx), P.Y(qy), C.bad, 6); g.text('P', P.X(px) - 10, P.Y(py) - 10, C.sun, 15, 'end', 800); g.text('Q', P.X(qx) + 10, P.Y(qy) + 4, C.bad, 15, 'start', 800); });
      g.rect(54, 56, 200, 56, DARK, C.dim, 8, 1.5); g.text(`secant: ${fmt((f(v.x + hh) - f(v.x)) / hh, 3)}`, 64, 79, C.bad, 14, 'start', 800); g.text(`tangent: ${fmt(x.tan, 3)}`, 64, 100, C.ex, 14, 'start', 800);
    },
    goals: [['Make the secant almost the tangent: h = 0.1.', v => near(v.h, .1)], ['Find a point where the tangent is flat.', v => v.k < 2 && v.x === 0], ['Make the tangent slope 12.', v => v.k === 1 && Math.abs(v.x) === 2]]
  };

  /* ---------- the biggest box ---------- */
  SIM['m-apply'] = {
    tip: 'Red corners are cut away, the sides fold up, and the dot moves on V(x).', still: 1.8,
    draw(g, v, t) {
      const x = MATH.box(v), c = v.x, u = ease(t / 1.5), s = 12, X = 26, Y = 52;
      head(g, `V = ${fmt(x.v)} cm³ (${x.shape})`);
      g.rect(X, Y, 12 * s, 12 * s, '#2a327a', C.ink, 2, 2); const k = c * s, a = `rgba(255,143,128,${.5 + .25 * sin(t * 4)})`;
      [[X, Y], [X + 12 * s - k, Y], [X, Y + 12 * s - k], [X + 12 * s - k, Y + 12 * s - k]].forEach(([p, q]) => g.rect(p, q, k, k, a, C.bad, 0, 1.5));
      g.poly([[X + k, Y + k], [X + 12 * s - k, Y + k], [X + 12 * s - k, Y + 12 * s - k], [X + k, Y + 12 * s - k]], C.sun, 1.5, null, [4, 4], true); g.text('12 cm', X + 6 * s, Y - 6, C.soft, 12);
      const w = (12 - 2 * c) * 7, hgt = c * 7 * u, dx = w * .45, dy = -w * .3, A = [40, 306], B = [40 + w, 306], Cc = [40 + w + dx, 306 + dy], D = [40 + dx, 306 + dy], up = p => [p[0], p[1] - hgt];
      g.poly([A, B, Cc, D], C.dim, 1.5, '#1f2668', null, true); g.poly([D, up(D)], C.dim, 1.5, null, [3, 3]); g.poly([A, B, up(B), up(A)], C.key, 2, 'rgba(116,185,255,.35)', null, true); g.poly([B, Cc, up(Cc), up(B)], C.key, 2, 'rgba(116,185,255,.2)', null, true); g.poly([up(A), up(B), up(Cc), up(D)], C.key, 2, null, null, true);
      const P = PL(0, 6, 0, 140, 236, 52, 466, 286), V = z => z * (12 - 2 * z) ** 2; axes(g, P, 1, 20, 1, 40);
      curve(g, P, V, C.ex, 3, 0, 6); g.line(P.X(2), P.Y(128), P.X(2), P.Y(0), C.dim, 1.2, [3, 4]); g.text('max 128 at x = 2', P.X(2) + 8, P.Y(128) - 8, C.soft, 12, 'start');
      const cx = c * u + .5 * (1 - u), cy = V(cx); dot(g, P.X(cx), P.Y(cy), C.sun, 7); if (u > .98) { const dd = (12 - 2 * c) * (12 - 6 * c); g.line(P.X(c - .5), P.Y(cy - dd * .5), P.X(c + .5), P.Y(cy + dd * .5), C.sun, 2); }
      g.text('V(x)', P.R - 4, P.T + 14, C.ex, 13, 'end', 800); g.text('x (cm)', P.R, P.B + 26, C.soft, 12, 'end');
    },
    goals: [['Build the largest box.', v => v.x === 2], ['Make a box of volume 64 cm³.', v => v.x === 4], ['Cut so deep that dV/dx is negative.', v => v.x > 2]]
  };

  /* ---------- area builds the anti-derivative ---------- */
  SIM['m-integral'] = {
    tip: 'Top: the area grows. Bottom: its size draws F(x).', still: 1.8,
    draw(g, v, t) {
      const x = MATH.acc(v), [f, F, fn, Fn] = ACC[v.k], e = v.x * ease(t / 1.6), W1 = [[-.6, 7], [-1, 10.8], [-1.15, 1.15]][v.k], W2 = [[-1, 10.8], [-1, 11.5], [-.25, 1.15]][v.k];
      const P1 = PL(0, 3.2, ...W1, 44, 46, 466, 164), P2 = PL(0, 3.2, ...W2, 44, 186, 466, 304);
      head(g, `area from 0 to ${fmt(v.x)} = ${fmt(x.area, 3)}`);
      axes(g, P1, .5, 100, 1, 0); axes(g, P2, .5, 100, 1, 0);
      if (e > .01) { const pts = [[P1.X(0), P1.Y(0)]]; for (let i = 0; i <= 60; i++) { const z = e * i / 60; pts.push([P1.X(z), P1.Y(f(z))]); } pts.push([P1.X(e), P1.Y(0)]); g.poly(pts, null, 0, 'rgba(255,196,61,.4)'); }
      curve(g, P1, f, C.key, 3.5, 0, 3.2); g.line(P1.X(e), P1.T, P1.X(e), P1.B, C.sun, 2, [4, 4]); g.text(`f(x) = ${fn}`, P1.L + 8, P1.T + 14, C.key, 13, 'start', 800);
      curve(g, P2, F, C.dim, 2, 0, 3.2, 160, [4, 4]); curve(g, P2, F, C.ex, 3.5, 0, Math.max(.001, e)); dot(g, P2.X(e), P2.Y(F(e)), C.sun, 6); g.line(P2.X(e), P2.T, P2.X(e), P2.B, C.sun, 2, [4, 4]);
      g.text(`F(x) = ${Fn}`, P2.L + 8, P2.T + 14, C.ex, 13, 'start', 800);
    },
    goals: [['Make the area under x² equal 9.', v => v.k === 1 && v.x === 3], ['Make the area under 2x equal 4.', v => v.k === 0 && v.x === 2], ['Go past π/2 on cos x, where the area starts to fall.', v => v.k === 2 && v.x >= 1.75]]
  };

  /* ---------- strips become an area ---------- */
  SIM['m-area'] = {
    tip: 'Each strip is a thin rectangle. Add more and the gaps vanish.', still: 2,
    draw(g, v, t) {
      const x = MATH.strips(v), k = v.k, n = v.n, b = k ? 2 : 1, h = b / n, P = k ? PL(0, 2.1, 0, 4.4, 44, 48, 466, 290) : PL(0, 1.06, 0, 1.12, 44, 48, 466, 290), m = Math.min(n, Math.floor(t * n / 1.4) + 1);
      head(g, `${n} strips: ${fmt(x.sum, 4)} (exact ${k ? '4/3' : '1/3'})`);
      axes(g, P, k ? .5 : .25, k ? 1 : .25, k ? .5 : .25, k ? 1 : .25);
      for (let i = 1; i <= m; i++) { const z = i * h, y0 = k ? z * z : 0, y1 = k ? 2 * z : z * z; g.rect(P.X(z - h), P.Y(y1), P.X(z) - P.X(z - h), P.Y(y0) - P.Y(y1), i % 2 ? 'rgba(116,185,255,.45)' : 'rgba(102,226,165,.45)', C.ink, 0, 1); }
      if (k) { curve(g, P, z => 2 * z, C.sun, 3, 0, 2.1); curve(g, P, z => z * z, C.vio, 3, 0, 2.1); g.text('y = 2x', P.X(1.6), P.Y(3.6), C.sun, 13, 'center', 800); g.text('y = x²', P.X(1.9), P.Y(2.6), C.vio, 13, 'start', 800); }
      else { curve(g, P, z => z * z, C.sun, 3, 0, 1.06); g.text('y = x²', P.X(.8), P.Y(.8), C.sun, 13, 'end', 800); }
      g.text(`error ${fmt(x.err, 4)}`, 456, 306, x.err > 0 ? C.bad : C.ex, 13, 'end', 700);
    },
    goals: [['Use 40 strips.', v => v.n === 40], ['Get the error below 0.02.', v => Math.abs(MATH.strips(v).err) < .02], ['Switch to the area between two curves.', v => v.k === 1]]
  };

  /* ---------- spread and skewness ---------- */
  SIM['m-dispersion'] = {
    tip: 'Yellow line: mean. Green line: median. The band is one σ each side.', still: 2.4,
    draw(g, v, t) {
      const x = MATH.disp(v), d = MATH.data(v), P = PL(-20, 125, 0, 1, 26, 60, 462, 262);
      head(g, `σ = ${fmt(x.sd)}, C.V. = ${x.cv}, Sk = ${fmt(x.sk)}`);
      g.rect(P.X(x.mean - x.sd), 56, P.X(x.mean + x.sd) - P.X(x.mean - x.sd), 206, 'rgba(205,166,255,.16)');
      g.line(P.L, P.B, P.R, P.B, C.soft, 2); ticks(-20, 120, 20).forEach(z => { g.line(P.X(z), P.B, P.X(z), P.B + 6, C.soft, 1.5); g.text(fmt(z), P.X(z), P.B + 20, C.soft, 12); });
      const bin = 4, stack = {}; [...d].sort((a, b) => a - b).forEach((z, i) => { const bi = Math.round(z / bin), n = stack[bi] = (stack[bi] || 0) + 1, X = P.X(bi * bin), Y = P.B - 7 - (n - 1) * 11, a = ease(t * 2.2 - i * .03); g.circ(X, lerp(60, Y, a), 5, C.key, BG, 1.2); });
      const u = ease((t - 1.2) / .6); if (u > 0) g.fade(u, () => { g.line(P.X(x.mean), 52, P.X(x.mean), P.B, C.sun, 3); g.line(P.X(x.med), 52, P.X(x.med), P.B, C.ex, 2.5, [6, 4]); g.text('mean', P.X(x.mean) + (x.mean >= x.med ? 6 : -6), 70, C.sun, 13, x.mean >= x.med ? 'start' : 'end', 800); g.text('median', P.X(x.med) + (x.mean >= x.med ? -6 : 6), 88, C.ex, 13, x.mean >= x.med ? 'end' : 'start', 800); });
      g.text(v.k ? (v.k > 0 ? 'tail to the right: positive skew' : 'tail to the left: negative skew') : 'symmetric', 240, 308, C.ink, 14, 'center', 700);
    },
    goals: [['Make the data skewed to the left.', v => v.k < 0], ['Make C.V. less than 6%.', v => MATH.disp(v).cvn < 6], ['Make σ more than 12.', v => MATH.disp(v).sd > 12]]
  };

  /* ---------- two dice ---------- */
  const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  const die = (g, x, y, n, a, hot) => g.at(x, y, a, () => { g.rect(-26, -26, 52, 52, '#f1f3ff', hot ? C.sun : C.soft, 9, hot ? 4 : 2); PIPS[n].forEach(([p, q]) => g.circ(p * 13, q * 13, 5, DARK)); });
  SIM['m-probability'] = {
    tip: 'The line shows the fraction of hits so far. The dashed line is the theory.', still: 2.7,
    draw(g, v, t) {
      const x = MATH.dice(v), [ev, name] = EVT[v.k], shown = Math.max(1, Math.min(v.n, Math.ceil(t * v.n / 2.5))), cur = THROWS[shown - 1], hot = ev(...cur), roll = shown < v.n ? sin(t * 30) * .25 : 0;
      head(g, `P(${name})`);
      die(g, 56, 96, cur[0], roll, hot); die(g, 126, 96, cur[1], -roll, hot); g.text(`throw ${shown} of ${v.n}`, 91, 148, C.ink, 14, 'center', 700); g.text(hot ? 'a hit!' : '', 91, 168, C.sun, 14, 'center', 800);
      let hits = 0; const P = PL(0, v.n, 0, 1, 200, 50, 466, 250), pts = []; for (let i = 0; i < shown; i++) { if (ev(...THROWS[i])) hits++; pts.push([P.X(i + 1), P.Y(hits / (i + 1))]); }
      axes(g, P, v.n / 5, .25, v.n / 5, .25); g.line(P.L, P.Y(x.thn), P.R, P.Y(x.thn), C.sun, 2, [7, 5]); g.poly(pts, C.ex, 2.5); dot(g, ...pts[pts.length - 1], C.ex, 5);
      g.text('throws', P.R, P.B + 28, C.soft, 12, 'end');
      const bw = 150; g.text('experiment', 20, 214, C.soft, 12, 'start'); g.rect(20, 222, bw, 16, DARK, C.dim, 4, 1); g.rect(20, 222, bw * hits / shown, 16, C.ex, null, 4); g.text(fmt(hits / shown, 3), 176, 235, C.ex, 13, 'start', 800);
      g.text('theory', 20, 262, C.soft, 12, 'start'); g.rect(20, 270, bw, 16, DARK, C.dim, 4, 1); g.rect(20, 270, bw * x.thn, 16, C.sun, null, 4); g.text(fmt(x.thn, 3), 176, 283, C.sun, 13, 'start', 800);
    },
    goals: [['Throw 300 times.', v => v.n === 300], ['Choose an event with probability 1/2.', v => v.k === 1], ['Get the experiment within 0.005 of the theory.', v => { const x = MATH.dice(v); return Math.abs(x.en - x.thn) < .005; }]]
  };

  /* ---------- roots: bisection and Newton ---------- */
  SIM['m-roots'] = {
    tip: 'Bisection keeps the half with a sign change. Newton follows tangents.', still: 1.4,
    draw(g, v, t) {
      const x = MATH.root(v), P = PL(1.8, 3.2, -14, 16, 44, 48, 466, 282), u = ease(t / 1);
      head(g, `${v.k ? 'Newton-Raphson' : 'Bisection'}, step ${v.s}: x = ${fmt(x.xn, 5)}`);
      axes(g, P, .1, 2, .2, 4);
      clip(g, P, () => {
        if (!v.k) { const [a1, b1] = x.H[Math.max(0, v.s - 1)], [a2, b2] = x.H[v.s], A = lerp(a1, a2, u), B = lerp(b1, b2, u); g.rect(P.X(A), P.T, P.X(B) - P.X(A), P.B - P.T, 'rgba(102,226,165,.16)'); g.line(P.X(A), P.T, P.X(A), P.B, C.ex, 1.5); g.line(P.X(B), P.T, P.X(B), P.B, C.ex, 1.5); curve(g, P, F18, C.key, 3.2);
          dot(g, P.X(a2), P.Y(F18(a2)), C.bad, 6); dot(g, P.X(b2), P.Y(F18(b2)), C.ex, 6); const z = lerp(a2, b2, .5 + .5 * sin(t * 2.4)); dot(g, P.X(z), P.Y(F18(z)), C.vio, 4.5); const m = (a2 + b2) / 2; g.line(P.X(m), P.Y(0) - 10, P.X(m), P.Y(0) + 10, C.sun, 3); dot(g, P.X(m), P.Y(0), C.sun, 5); }
        else { curve(g, P, F18, C.key, 3.2); x.H.slice(0, -1).forEach((p, i) => { const q = x.H[i + 1], last = i === x.H.length - 2, k = last ? u : 1; g.line(P.X(p), P.Y(0), P.X(p), P.Y(F18(p)), C.dim, 1.2, [3, 3]); g.line(P.X(p), P.Y(F18(p)), P.X(lerp(p, q, k)), P.Y(lerp(F18(p), 0, k)), C.bad, 2.5); dot(g, P.X(p), P.Y(F18(p)), C.bad, 4.5); }); dot(g, P.X(x.xn), P.Y(0), C.sun, 6); g.circ(P.X(x.xn), P.Y(0), 10 + 4 * sin(t * 5), null, C.sun, 2); }
      });
      g.text('y = x³ − 18', P.X(3.15), P.Y(15) + 10, C.key, 13, 'end', 800); g.rect(54, 56, 176, 52, DARK, C.dim, 8, 1.5); g.text(`x = ${x.x}`, 64, 78, C.sun, 14, 'start', 800); g.text(`error ${x.err < 1e-6 ? 'below 0.000001' : fmt(x.err, 6)}`, 64, 98, C.ink, 13, 'start');
    },
    goals: [['With bisection, get within 0.01 of the root.', v => v.k === 0 && MATH.root(v).err < .01], ['With Newton, get three correct decimals.', v => v.k === 1 && MATH.root(v).err < .0005], ['See how far Newton jumps in step 1.', v => v.k === 1 && v.s === 1]]
  };

  /* ---------- trapezoidal and Simpson ---------- */
  SIM['m-numint'] = {
    tip: 'Straight tops for the trapezoidal rule, curved tops for Simpson.', still: 2,
    draw(g, v, t) {
      const x = MATH.numint(v), n = v.n, h = 1 / n, P = PL(0, 1.06, 0, 1.12, 44, 48, 466, 290), parts = v.k ? n / 2 : n, m = Math.min(parts, Math.floor(t * parts / 1.3) + 1);
      head(g, `${v.k ? 'Simpson' : 'Trapezoidal'}, n = ${n}: ${x.val}`);
      axes(g, P, .125, .25, .25, .25);
      for (let i = 0; i < m; i++) { const col = i % 2 ? 'rgba(102,226,165,.45)' : 'rgba(116,185,255,.45)';
        if (!v.k) g.poly([[P.X(i * h), P.Y(0)], [P.X(i * h), P.Y(x.y[i])], [P.X((i + 1) * h), P.Y(x.y[i + 1])], [P.X((i + 1) * h), P.Y(0)]], C.ink, 1, col, null, true);
        else { const a = 2 * i * h, y0 = x.y[2 * i], y1 = x.y[2 * i + 1], y2 = x.y[2 * i + 2], q = z => { const s = (z - a) / h; return y0 * (s - 1) * (s - 2) / 2 - y1 * s * (s - 2) + y2 * s * (s - 1) / 2; }, pts = [[P.X(a), P.Y(0)]]; for (let j = 0; j <= 24; j++) { const z = a + 2 * h * j / 24; pts.push([P.X(z), P.Y(q(z))]); } pts.push([P.X(a + 2 * h), P.Y(0)]); g.poly(pts, C.ink, 1, col, null, true); } }
      curve(g, P, NI, C.sun, 3, 0, 1.06); x.y.forEach((y, i) => dot(g, P.X(i * h), P.Y(y), C.sun, 3.5)); g.text('y = 1 ÷ (1 + x²)', P.X(1.02), P.Y(.62), C.sun, 13, 'end', 800);
      g.text(`exact π/4 = 0.785398, error ${x.err < 1e-6 ? 'below 0.000001' : fmt(x.err, 6)}`, 456, 308, C.ink, 13, 'end', 700);
    },
    goals: [['Use Simpson’s rule with 2 strips.', v => v.k === 1 && v.n === 2], ['Get the trapezoidal error below 0.001.', v => v.k === 0 && MATH.numint(v).err < .001], ['Get the error below 0.00001.', v => MATH.numint(v).err < 1e-5]]
  };

  /* ---------- resultant of two forces ---------- */
  SIM['m-statics'] = {
    tip: 'P and Q make a parallelogram. Its diagonal is the resultant R.', still: 2.4,
    draw(g, v, t) {
      const x = MATH.forces(v), O = [150, 236], s = 13, A = rad(v.a), u1 = ease(t / .8), u2 = ease((t - .8) / .6), u3 = ease((t - 1.4) / .8);
      const p = [v.p * s, 0], q = [v.q * s * cos(A), -v.q * s * sin(A)], r = [p[0] + q[0], p[1] + q[1]], at = (w, k) => [O[0] + w[0] * k, O[1] + w[1] * k];
      head(g, `R = ${fmt(x.R)} N`);
      g.line(10, O[1], 470, O[1], GRID, 1);
      if (u2 > 0) { g.line(...at(p, 1), ...at(r, 1).map((z, i) => lerp(at(p, 1)[i], z, u2)), C.dim, 2, [6, 5]); g.line(...at(q, 1), ...at(r, 1).map((z, i) => lerp(at(q, 1)[i], z, u2)), C.dim, 2, [6, 5]); }
      g.arrow(...O, ...at(p, u1), C.key, 5); g.arrow(...O, ...at(q, u1), C.ex, 5); if (u3 > 0 && x.R > .01) g.arrow(...O, ...at(r, u3), C.sun, 5.5);
      if (v.a) g.arc(...O, 30, -A, 0, C.ex, 2); g.text(`${v.a}°`, O[0] + 42 * cos(A / 2), O[1] - 40 * sin(A / 2) + 4, C.ex, 13, 'center', 800);
      g.text(`P = ${v.p} N`, ...at(p, 1).map((z, i) => z + [0, 20][i]), C.key, 14, 'center', 800); g.text(`Q = ${v.q} N`, at(q, 1)[0] + (cos(A) < 0 ? -10 : 10), at(q, 1)[1] - 10, C.ex, 14, cos(A) < 0 ? 'end' : 'start', 800);
      if (u3 > .9 && x.R > .01) g.text('R', at(r, 1)[0] + 10, at(r, 1)[1] - 8, C.sun, 16, 'start', 800);
      g.rect(10, 262, 460, 50, DARK, C.dim, 8, 1.5); g.text(`R² = ${v.p}² + ${v.q}² + 2(${v.p})(${v.q}) cos ${v.a}°`, 22, 284, C.ink, 14, 'start', 700); g.text(x.R > .01 ? `R = ${fmt(x.R)} N at ${fmt(x.t, 1)}° to P` : 'R = 0: the forces cancel', 22, 304, C.sun, 14, 'start', 800);
    },
    goals: [['Make R = P + Q.', v => v.a === 0], ['Make R = 0.', v => v.p === v.q && v.a === 180], ['Make R = 10 N from forces of 6 N and 8 N.', v => v.a === 90 && v.p * v.q === 48 && v.p + v.q === 14]]
  };

  /* ---------- a smooth inclined plane ---------- */
  SIM['m-dynamics'] = {
    tip: 'The block slides down the slope; the ball falls from the same height.', still: 1,
    draw(g, v, t) {
      const x = MATH.incline(v), th = rad(v.t), L = v.l, k = Math.min(330 / (L * cos(th)), 168 / (L * sin(th))), G = 284, T = [40, G - L * sin(th) * k], B = [40 + L * cos(th) * k, G], cyc = t % (x.t + 1.4);
      head(g, `a = g sin ${v.t}° = ${fmt(x.a)} m/s²`);
      g.floor(G); g.poly([T, B, [40, G]], C.soft, 2, '#2a327a', null, true); g.arc(B[0], B[1], 34, PI, PI + th, C.sun, 2.5); g.text(`${v.t}°`, B[0] - 46, B[1] - 8, C.sun, 13, 'end', 800);
      const s = Math.min(L, .5 * x.a * cyc * cyc), f = s / L, bx = lerp(T[0], B[0], f), by = lerp(T[1], B[1], f), sp = Math.min(x.v, x.a * cyc);
      g.at(bx, by, th, () => g.rect(-14, -26, 28, 26, C.key, BG, 4, 2));
      const bxB = Math.min(B[0] + 46, 454), h = x.h * k, tf = Math.sqrt(2 * x.h / 9.8), ft = Math.min(cyc, tf), yb = G - h + .5 * 9.8 * ft * ft * k, sb = 9.8 * ft;
      g.line(bxB, G - h, bxB, G, C.dim, 1.2, [3, 4]); g.circ(bxB, Math.min(G - 10, yb - 10), 10, C.vio, BG, 2); g.text(`h = ${fmt(x.h)} m`, bxB - 8, G - h - 8, C.soft, 12, 'end');
      g.rect(232, 36, 240, 64, DARK, C.dim, 8, 1.5); g.text(`block: ${fmt(sp, 1)} m/s`, 244, 58, C.key, 14, 'start', 800); g.text(`ball: ${fmt(sb, 1)} m/s`, 360, 58, C.vio, 14, 'start', 800); g.text(`time ${fmt(Math.min(cyc, x.t), 1)} s of ${fmt(x.t)} s`, 244, 86, C.ink, 13, 'start');
    },
    goals: [['Make the acceleration 4.9 m/s².', v => v.t === 30], ['Reach the bottom at 9.9 m/s.', v => Math.abs(MATH.incline(v).v - 9.9) < .05], ['Take more than 3 s to slide down.', v => MATH.incline(v).t > 3]]
  };
})();
