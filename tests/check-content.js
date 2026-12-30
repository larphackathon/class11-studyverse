/* task 266: an unknown box type stops the whole Notes page (units 18 and 20 had "warn") */
const BOX = ['p', 'h', 'fig', 'list', 'steps', 'check', 'table', 'match', 'defs', 'code', 'say', 'derive', 'worked', 'try', 'key', 'formula', 'example', 'mistake', 'tip'];
/* Run: node tests/check-content.js
   Recomputes the physics by two independent methods and checks that the content is complete. */
const ctx = require('./load.js')();
const { COURSES, Motion: P, TOPIC: T, GLOSSARY: G, PHYSICS, GRAPHTREE: TREE, READER, TOPICS, PRACTICALS, SIM, POSTERS, Pen } = ctx;
let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL', m); } };
const eq = (a, b, m, tol = 1e-6) => ok(Math.abs(a - b) <= tol, `${m}: got ${a}, expected ${b}`);

/* method 2: add up 200,000 thin strips, without using the area formulas */
const strips = pts => { const N = 200000, a = pts[0][0], h = (pts[pts.length - 1][0] - a) / N; let s = 0, d = 0, j = 0; for (let i = 0; i < N; i++) { const t = a + (i + .5) * h; while (t > pts[j + 1][0]) j++; const [p, q] = [pts[j], pts[j + 1]], v = p[1] + (q[1] - p[1]) * (t - p[0]) / (q[0] - p[0]); s += v * h; d += Math.abs(v) * h; } return [s, d]; };
const both = (name, pts, disp, dist) => { const [s, d] = strips(pts); eq(P.displacement(pts), disp, name + ' displacement (areas)'); eq(s, disp, name + ' displacement (strips)', 1e-3); eq(P.distance(pts), dist, name + ' distance (areas)'); eq(d, dist, name + ' distance (strips)', 1e-3); };
both('Example 1', [[0, 0], [5, 10], [15, 10], [20, 0]], 150, 150);
both('Example 2', [[0, 12], [10, -8]], 20, 52);
both('Your turn', [[0, 0], [8, 16], [20, 16], [24, 0]], 288, 288);
both('Quiz q7', [[0, 0], [3, 12], [8, 0]], 48, 48);
both('Exam b2', [[0, 0], [5, 15], [15, 15], [20, 0]], 225, 225);
both('Exam b3', [[0, 10], [8, -10]], 0, 40);
both('Exam jeep', [[0, 0], [6, 18], [16, 18], [22, 0]], 288, 288);
both('Motorbike to 12.5 s', [[0, 0], [10, 20], [12.5, 20]], 150, 150);
both('Motorbike to 10 s', [[0, 0], [10, 20]], 100, 100);
for (const q of [...T.quiz, ...T.exam]) if (q.v) { eq(P.displacement(q.v.pts), q.v.disp, q.id); if (q.v.dist != null) eq(P.distance(q.v.pts), q.v.dist, q.id); }

/* single values quoted in the text */
[[P.slope([2, 4], [6, 16]), 3], [P.slope([0, 5], [4, 21]), 4], [P.slope([0, 10], [5, 40]), 6], [P.slope([0, 6], [4, 18]), 3], [P.slope([1.5, 0], [5, 21]), 6], [P.slope([0, 10], [8, -10]), -2.5], [P.slope([0, 12], [10, -8]), -2], [P.slope([1, 2], [5, 22]), 5], [P.slope([0, 0], [6, 18]) * 1200, 3600],
  [225 / 20, 11.25], [150 / 20, 7.5], [72 / 3.6, 20], [12 * 12.5, 150], [6 * 5 - 4 * 5, 10], [6 * 5 + 4 * 5, 50], [P.vAt([[0, 12], [10, -8]], 6), 0], [P.vAt([[0, 10], [8, -10]], 4), 0], [.5 * 30 * 15, 225], [2 + 3 * 4, 14]].forEach(([a, b], i) => eq(a, b, 'quoted value ' + i));
const jeep = [[0, 0], [6, 18], [16, 18], [22, 0]]; [[6, 54], [16, 234], [22, 288]].forEach(([t, s]) => eq(P.sAt(jeep, t), s, 'jeep s-t at ' + t));
eq(2 * 3, P.slope([1.5, 0], [5, 21]), 'tangent of s = t² at 3 s'); // calculus check: ds/dt = 2t
eq(3 * 3, 0 + 6 * (3 - 1.5), 'tangent touches the curve');

/* every figure fits inside its axes */
const figs = []; (function walk(o) { if (!o || typeof o !== 'object') return; if (Array.isArray(o.x) && Array.isArray(o.y) && o.yl) figs.push(o); Object.values(o).forEach(walk); })(T);
for (const f of figs) { const inside = p => p[0] >= f.x[0] - 1e-9 && p[0] <= f.x[1] + 1e-9 && p[1] >= f.y[0] - 1e-9 && p[1] <= f.y[1] + 1e-9; const all = [...(f.lines || []), ...(f.fills || [])].flatMap(l => l.p || Array.from({ length: 101 }, (_, i) => { const a = l.from ?? f.x[0], b = l.to ?? f.x[1], t = a + (b - a) * i / 100; return [t, l.f(t)]; })); ok(all.every(inside), 'line leaves the graph: ' + f.alt); ok(f.alt, 'figure has no description'); const svg = P.plot(f); ok(!/NaN|undefined|Infinity/.test(svg), 'bad drawing: ' + f.alt); for (const a of ['x', 'y']) eq(((f[a][1] - f[a][0]) / f[a][2]) % 1, 0, 'uneven scale: ' + f.alt); }

/* completeness */
const ids = new Set(T.learn.map(s => s.id)), qs = new Set(T.quiz.map(q => q.id));
for (const q of T.quiz) { ok(q.o.length === 4 && q.a >= 0 && q.a < 4, q.id + ' options'); ok(q.o.every(o => o[0] && o[1]), q.id + ' feedback'); ok(new Set(q.o.map(o => o[0])).size === 4, q.id + ' repeated option'); }
for (const s of T.learn) for (const b of s.b) if (b[0] === 'check') ok(qs.has(b[1]), 'missing check ' + b[1]);
for (const e of T.exam) { eq(e.parts.reduce((s, p) => s + p[1].reduce((a, m) => a + m[1], 0), 0), e.marks, e.id + ' marks'); ok(e.marks === { B: 5, C: 8 }[e.g], e.id + ' group'); }
for (const d of T.doubts) ok(d.h && d.s.length > 1 && d.f && d.c.length === 2 && ids.has(d.go), 'doubt: ' + d.q);
for (const m of JSON.stringify(T).matchAll(/\[\[([A-Za-z][A-Za-z ]*)[\]|]/g)) ok(G[m[1]], 'no Nepali meaning for ' + m[1]);
const units = PHYSICS.flatMap(p => p[1]); eq(units.length, 26, 'units'); eq(units.reduce((s, u) => s + u[1], 0), 128, 'CDC hours');
(function t(x) { if (x.go) { const p = x.go.split('/'); ok(!p[5] || ids.has(p[5]), 'tree link ' + x.go); } (x.c || []).forEach(t); })(TREE);
READER.forEach(r => both('Reader ' + r.name, r.pts, strips(r.pts)[0].toFixed(3) * 1, strips(r.pts)[1].toFixed(3) * 1));

/* ---------- all other chapters ---------- */
const text = Object.fromEntries(TOPICS.map(t => [t.id, JSON.stringify(t)]));
/* [chapter, words that must appear in the text, value worked out here from first principles, value written] */
const { sin: S, asin, atan, sqrt, PI, cos } = Math, r = d => d * PI / 180, d = x => x * 180 / PI, k9 = 9e9, e = 1.6e-19, SB = 5.67e-8;
const N = [
  ['work-energy', '<b>40 m</b>', .5 * 1000 * 400 / 5000, 40], ['work-energy', '3.2 × 10^5 W', .8 * 30000 * 10 * 80 / 60, 3.2e5], ['work-energy', 'v = 16 m/s', sqrt(2 * 10 * 12.8), 16], ['work-energy', '= 36 J', .5 * 10 * 7.2, 36], ['work-energy', '4 m/s', 2 * 2 * 6 / 6, 4], ['work-energy', '= 24 J', .5 * 2 * 36 - .5 * 6 * 4, 24], ['work-energy', '600 W', 200 * 10 * 6 / 20, 600],
  ['circular-motion', '14.0°', d(atan(225 / 900)), 14.0], ['circular-motion', '2.8 m/s', sqrt(8), 2.8], ['circular-motion', '15.8 m/s', sqrt(250), 15.8], ['circular-motion', '26.6°', d(atan(.5)), 26.6], ['circular-motion', '7.7 m/s', sqrt(60), 7.7], ['circular-motion', '7.1 m/s', sqrt(50), 7.1], ['circular-motion', '8.9 m/s', sqrt(80), 8.9],
  ['gravitation', '6.0 × 10^{24} kg', 9.8 * 6.4e6 ** 2 / 6.67e-11, 6.0e24], ['gravitation', '2.37 × 10^3 m/s', sqrt(2 * 1.62 * 1.74e6), 2.37e3], ['gravitation', '7.56 × 10^3 m/s', sqrt(6.67e-11 * 6e24 / 7e6), 7.56e3], ['gravitation', '5.8 × 10^3 s', 2 * PI * 7e6 / sqrt(6.67e-11 * 6e24 / 7e6), 5.8e3], ['gravitation', '97 minutes', 2 * PI * 7e6 / 7561 / 60, 97], ['gravitation', '8.7 m/s^2', 6.67e-11 * 6e24 / 6.8e6 ** 2, 8.7], ['gravitation', '11.2 km/s', sqrt(2 * 9.8 * 6.4e6) / 1000, 11.2],
  ['elasticity', '1.0 mm', 100 * 2 / 1e-6 / 2e11 * 1e3, 1], ['elasticity', '2.0 × 10^{11} N/m^2', 80 * 1.5 / 5e-7 / 1.2e-3, 2e11], ['elasticity', '0.5 J', .5 * 500 * .002, .5],
  ['heat-temperature', '37.0°C', (98.6 - 32) / 1.8, 37], ['thermal-expansion', '4.3 mm', 12 * 1.2e-5 * 30 * 1e3, 4.3], ['thermal-expansion', '1.44 × 10^4 N', 2e11 * 2e-4 * 1.2e-5 * 30, 1.44e4], ['thermal-expansion', '= 4.6 cm^3', 500 * (1.8e-4 - 2.7e-5) * 60, 4.6],
  ['quantity-of-heat', '450 J', .15 * 4200 * 10 / (.2 * 70), 450], ['quantity-of-heat', '54 600 J', .1 * 3.36e5 + .1 * 4200 * 50, 54600], ['quantity-of-heat', '1695 s', .6 * 2.26e6 / 800, 1695], ['quantity-of-heat', 'θ = 20°C', (.2 * 4200 * 30 - .02 * 3.36e5) / (.22 * 4200), 20],
  ['quantity-of-heat', '[94.5,0]', .25 * 2100 * 20 / 1e3 + .25 * 336, 94.5], ['quantity-of-heat', '[764.5,100]', 94.5 + .25 * 420 + .25 * 2260, 764.5],
  ['heat-flow', '1500 W', .8 * 1.5 * 5 / .004, 1500], ['heat-flow', '1134 W', SB * .02 * 1e12, 1134], ['heat-flow', '= 240 W', .04 * 1.2 * 5000, 240], ['heat-flow', '49.6 W', SB * .05 * (400 ** 4 - 300 ** 4), 49.6], ['heat-flow', '5800 K', (1.496e11 / 6.96e8) ** .5 * (1361 / SB) ** .25, 5800],
  ['ideal-gas', '4.0 mol', 5e5 * .02 / 8.31 / 300, 4], ['ideal-gas', '517 m/s', sqrt(3 * 8.31 * 300 / .028), 517], ['ideal-gas', '499 m/s', sqrt(3 * 8.31 * 320 / .032), 499], ['ideal-gas', '24.9 J', 3 * 8.31, 24.9], ['ideal-gas', '12.5 J', 1.5 * 8.31, 12.5],
  ['mirrors', '-1.82 m', 1 / (-1 / 2 - 1 / 20), -1.82], ['mirrors', '0.091', 1 / (1 / 2 + 1 / 20) / 20, .091], ['mirrors', 'f = 1.2 m', 1 / (1 / 1.5 + 1 / 6), 1.2], ['mirrors', '30 cm', 1 / (1 / 10 - 1 / 15), 30],
  ['refraction', '28.1°', d(asin(S(r(45)) / 1.5)), 28.1], ['refraction', '41.8°', d(asin(1 / 1.5)), 41.8], ['refraction', '62.5°', d(asin(1.33 / 1.5)), 62.5], ['refraction', '1.5 m', 2 / 1.33, 1.5], ['refraction', '48.8°', d(asin(1 / 1.33)), 48.8], ['refraction', 'about 24.4°', d(asin(1 / 2.42)), 24.4],
  ['prisms', '1.53', S(r(50)) / S(r(30)), 1.53], ['prisms', '46.3°', 2 * d(asin(.8)) - 60, 46.3], ['prisms', '53.1°', d(asin(.8)), 53.1], ['prisms', '37.2°', 2 * d(asin(.75)) - 60, 37.2], ['prisms', '48.6°', d(asin(.75)), 48.6],
  ['lenses', '-13.3 cm', 1 / (1 / 8 - 1 / 5), -13.3], ['lenses', '80 cm', 20 * .5 / (1.5 / (4 / 3) - 1), 80], ['lenses', 'f = 24 cm', 1 / (.5 * (1 / 20 + 1 / 30)), 24], ['lenses', '4.2 D', 1 / .24, 4.2], ['dispersion', '0.0174', .009 / .517, .0174], ['dispersion', 'f_1 = 10 cm', 1 / (1 / 10 - 1 / 15), 30], ['dispersion', 'f_2 = -15 cm', .02 / 10 - .03 / 15, 0],
  ['electric-charges', '0.20 m', .5 * 2 / 5, .2], ['electric-charges', '1.8 N', k9 * (6e-12 + 12e-12) / .09, 1.8], ['electric-field', '1.76 × 10^{15}', e * 1e4 / 9.1e-31, 1.76e15], ['electric-field', '{10//9}', 1 + 1 / 9, 10 / 9], ['electric-potential', '6.4 × 10^{-15} N', e * 200 / .005, 6.4e-15], ['electric-potential', '0.20 cm', 4.8e-18 / e / 150, .2],
  ['capacitor', '1.77 × 10^{-10} F', 8.85e-12 * .02 / .001, 1.77e-10], ['capacitor', '2.2 × 10^{-5} J', .5 * 1.77e-10 * 500 ** 2, 2.2e-5], ['capacitor', '18 μC', 9 / (1 / 6 + 1 / 3), 18], ['capacitor', '0.02 J', .5 * 4e-6 * 1e4, .02],
  ['dc-circuits', '1.0 × 10^{-4} m/s', 1.36 / (8.5e28 * 1e-6 * e), 1e-4], ['dc-circuits', '4.5 V', .9 * 5, 4.5], ['dc-circuits', '32.3 Ω', 220 ** 2 / 1500, 32.3], ['dc-circuits', '6.8 A', 1500 / 220, 6.8], ['dc-circuits', '10.3 V', 12 - 12 / 7, 10.3], ['dc-circuits', '0.57 A', 12 / 7 * 2 / 6, .57], ['dc-circuits', '1.25 V', 1.5 - .5 * .5, 1.25],
  ['nuclear-physics', '3.0 × 10^{-14} m', k9 * 2 * 79 * e * e / (7.7e6 * e), 3e-14], ['nuclear-physics', '4.6 × 10^{-14} m', k9 * 2 * 79 * e * e / (5e6 * e), 4.6e-14], ['nuclear-physics', '28.3 MeV', (2 * 1.00728 + 2 * 1.00867 - 4.00151) * 931.5, 28.3], ['nuclear-physics', '492.5 MeV', (26 * 1.00728 + 30 * 1.00867 - 55.92068) * 931.5, 492.5], ['nuclear-physics', '8.79 MeV', (26 * 1.00728 + 30 * 1.00867 - 55.92068) * 931.5 / 56, 8.79], ['nuclear-physics', '2.3 × 10^{17}', 3 * 1.67e-27 / (4 * PI * 1.2e-15 ** 3), 2.3e17], ['recent-trends', '9800 km/s', 70 * 140, 9800], ['recent-trends', '13.8 billion', 1 / 2.3e-18 / 3.156e7 / 1e9, 13.8]
];
for (const [t, w, got, want] of N) { ok(text[t].includes(w), `${t}: text no longer says "${w}"`); ok(Math.abs(got - want) <= Math.max(1e-9 * (want === 0), Math.abs(want) * .016), `${t} "${w}": worked out ${got}`); }

const walk = (o, f) => { if (!o || typeof o !== 'object') return; f(o); Object.values(o).forEach(x => walk(x, f)); };
const good = (o, name) => {
  if (o.svg) { ok(!/NaN|undefined|Infinity/.test(o.svg) && o.alt, 'bad diagram ' + name); const [, w, h] = o.svg.match(/viewBox="0 0 (\d+) (\d+)"/); for (const m of o.svg.matchAll(/<text[^>]* x="([-\d.]+)" y="([-\d.]+)"[^>]*>([^<]*)/g)) ok(+m[1] >= 0 && +m[1] <= w && +m[2] >= 8 && +m[2] <= h, `${name}: label "${m[3]}" outside`); return; }
  const ins = p => p[0] >= o.x[0] - 1e-6 && p[0] <= o.x[1] + 1e-6 && p[1] >= o.y[0] - 1e-6 * Math.abs(o.y[1]) - 1e-9 && p[1] <= o.y[1] * (1 + 1e-6) + 1e-9;
  const pts = [...(o.lines || []), ...(o.fills || [])].flatMap(l => l.p || Array.from({ length: 101 }, (_, i) => { const a = l.from ?? o.x[0], b = l.to ?? o.x[1], t = a + (b - a) * i / 100; return [t, l.f(t)]; })).concat((o.dots || []).map(q => q.slice(0, 2)), (o.labels || []).map(q => q.slice(0, 2)));
  const out = pts.find(p => !ins(p)); ok(!out, `${name}: point ${out} leaves the graph`); ok(o.alt && !/NaN|undefined|Infinity/.test(P.plot(o)), 'bad graph ' + name);
  for (const a of ['x', 'y']) { const c = (o[a][1] - o[a][0]) / o[a][2]; ok(Math.abs(c - Math.round(c)) < 1e-6 && c <= 12, `${name}: ${c} ${a} divisions`); }
};
let labs = 0, games = 0, progs = 0;
const { run, judge } = require('./c-runner.js');
/* every C program in the notes is run, and its output is compared with the output written under it */
for (const t of TOPICS) walk(t, o => { if (!Array.isArray(o) || o[0] !== 'code' || !/int main/.test(o[1])) return; progs++; const r = run(o[1], o[4] || ''); ok(!r.err && !r.note, `${t.id}: program stops: ${r.err || r.note} (line ${r.line})\n${o[1]}`); if (o[2] != null) ok(r.out.replace(/\s+$/, '') === o[2].replace(/\s+$/, ''), `${t.id}: program prints ${JSON.stringify(r.out)}, written ${JSON.stringify(o[2])}`); });
for (const c of COURSES) for (const [n, code, inp] of (c.codes || {}).c || []) { progs++; const r = run(code, inp || ''); ok(!r.err && !r.note && r.out.length > 3, `example ${n}: ${r.err || r.note || 'no output'}`); }
console.log(progs + ' C programs run and compared');
const acts = t => (t.acts || []).forEach((a, i) => { games++; const n = `${t.id} activity ${i + 1}`; ok(a.h && ['sort', 'order', 'match', 'gap', 'trace', 'run', 'web', 'drill'].includes(a.t), n + ' type');
  if (a.t === 'sort') { ok(a.items.length >= 5 && a.items.every(x => x[0] && Number.isInteger(x[1]) && x[1] >= 0 && x[1] < a.bins.length), n + ' items'); ok(a.bins.every((_, b) => a.items.some(x => x[1] === b)), n + ' has an empty group'); ok(new Set(a.items.map(x => x[0])).size === a.items.length, n + ' repeats an item'); }
  if (a.t === 'order') ok(a.items.length >= 3 && new Set(a.items).size === a.items.length, n + ' items');
  if (a.t === 'match') ok(a.pairs.length >= 3 && new Set(a.pairs.map(p => p[0])).size === a.pairs.length && a.pairs.every(p => p[0] && p[1]), n + ' pairs');
  if (a.t === 'gap') { const g = [...a.text.matchAll(/\{([^{}]*\|[^{}]*)\}/g)]; ok(g.length >= 3 && g.every(x => new Set(x[1].split('|')).size === x[1].split('|').length && x[1].split('|').every(Boolean)), n + ' gaps'); }
  if (a.t === 'run') { ok(a.cases.length && a.sol && !judge(a, a.sol), `${n}: the model answer fails: ${a.sol && judge(a, a.sol)}`); ok(judge(a, a.code), n + ' is already solved at the start'); a.cases.forEach(c => ok(!run(a.sol, c[0]).note, n + ' needs a header')); }
  if (a.t === 'web') ok(a.tests.length >= 3 && a.sol && a.tests.every(x => x[0] && typeof x[1] === 'function'), n + ' goals');
  if (a.t === 'drill') { const seen = new Set(); for (let i = 0; i < 400; i++) { const m = a.make((x, y) => { ok(Number.isInteger(x) && Number.isInteger(y) && x <= y, `${n}: random range ${x} to ${y}`); return x + Math.floor(Math.random() * (y - x + 1)); }); seen.add(m.q); ok(m.q && m.w && (typeof m.a === 'number' ? Number.isFinite(m.a) : [].concat(m.a).every(s => typeof s === 'string' && s !== '')) && !/NaN|undefined|Infinity|null/.test(m.q + m.w + m.a), `${n}: bad question ${JSON.stringify(m)}`); } ok(seen.size >= 12, `${n}: only ${seen.size} different questions`); }
  if (a.t === 'trace') ok(a.steps.length >= 3 && a.steps.every(s => s.length === 4 && s[0] >= 1 && s[0] <= a.code.length && typeof s[2] === 'string' && s[3]), n + ' steps'); });
for (const t of TOPICS.filter(t => t.id !== 'motion-graphs')) {
  const secs = new Set(t.learn.map(s => s.id)), used = new Set();
  walk(t, o => { if (o.svg || (Array.isArray(o.x) && Array.isArray(o.y))) good(o, t.id + ' figure'); });
  t.quiz.forEach(q => { ok(q.o.length === 4 && new Set(q.o.map(x => x[0])).size === 4 && q.o.every(x => x[0] && x[1]), q.id + ' options'); });
  t.learn.forEach(s => { ok(s.d && s.b.length > 2, t.id + '/' + s.id + ' is thin'); s.b.forEach(b => { if (b[0] === 'try') ok(Array.isArray(b[1]) ? b[1].length && b[1].every(q => q.length === 2 && q[0] && q[1]) : Array.isArray(b[3]) && b[3].every(q => q.length === 4), t.id + '/' + s.id + ' has an exercise the page cannot draw'); }); s.b.forEach(b => ok(BOX.includes(b[0]), t.id + '/' + s.id + ' uses a box type the page cannot draw: ' + b[0])); s.b.forEach(b => { if (b[0] === 'check') { ok(t.quiz.some(q => q.id === b[1]), 'missing ' + b[1]); used.add(b[1]); } if (b[0] === 'worked') ok(b[3].every(x => x.length === 2 && x[0] && x[1]), t.id + ' worked ' + b[1]); }); });
  t.exam.forEach(x => { const m = x.parts.reduce((s, p) => s + p[1].reduce((a, q) => a + q[1], 0), 0); ok(m === x.marks, `${x.id} adds to ${m}, not ${x.marks}`); });
  t.doubts.forEach(x => ok(x.h && x.s.length > 1 && x.f && x.c.length === 2 && secs.has(x.go), 'doubt: ' + x.q));
  for (const m of text[t.id].matchAll(/\[\[([A-Za-z][A-Za-z ]*)[\]|]/g)) ok(G[m[1]], 'no meaning for ' + m[1]);
  ok((t.lab || (t.acts || []).length > 1) && t.why !== '' && t.quiz.length >= 5 && t.doubts.length >= 3, t.id + ' incomplete');
  acts(t); if (!t.lab) continue;
  const L = t.lab, vals = L.v.map(v => { ok((v[5] - v[2]) / v[4] % 1 < 1e-6 || (v[5] - v[2]) / v[4] % 1 > 1 - 1e-6, t.id + ' start value off the slider'); return [v[2], v[2] + v[4] * Math.round((v[3] - v[2]) / v[4] / 2), v[5], v[3]]; });
  (function all(i, o) { if (i === L.v.length) { labs++; if (L.fig) good(L.fig(o), `${t.id} lab ${JSON.stringify(o)}`); L.out(o).forEach(q => ok(typeof q[1] === 'string' || Number.isFinite(q[1]), `${t.id} lab ${q[0]} ${JSON.stringify(o)}`)); return; } new Set(vals[i]).forEach(x => all(i + 1, { ...o, [L.v[i][0]]: +x.toFixed(6) })); })(0, {});
}
/* Draws every experiment at many settings on a pretend canvas and looks for broken numbers. */
let broken = '', drawn = 0;
const grad = { addColorStop() {} }, /* each drawing call is made once per name and checks numbers directly; only non-numbers are turned into text (same test, about 8 times fewer string scans) */
  BADTXT = /NaN|undefined|Infinity/, nonFinite = x => typeof x === 'number' ? !Number.isFinite(x) : BADTXT.test(String(x)), calls = {},
  canvas = new Proxy({ globalAlpha: 1 }, { get: (o, k) => k in o ? o[k] : k === 'canvas' ? { width: 480, height: 320 } : k === 'measureText' ? t => ({ width: String(t).length * 7 }) : calls[k] || (calls[k] = (...a) => { if (a.some(nonFinite)) broken = `${String(k)}(${a})`; return /Gradient/.test(String(k)) ? grad : undefined; }), set: (o, k, v) => { if (typeof v === 'number' && !Number.isFinite(v)) broken = `${String(k)}=${v}`; o[k] = v; return true; } });
for (const t of TOPICS) {
  const one = POSTERS[t.id]; ok(one && one[0] && one[1], t.id + ' one-page summary'); if (!t.lab) { ok(t.art, t.id + ' has no picture'); continue; }
  const L = t.lab, sim = SIM[t.id], steps = v => Math.round((v[3] - v[2]) / v[4]), start = Object.fromEntries(L.v.map(v => [v[0], v[5]])), name = t.id + ' experiment';
  const run = o => { const pen = Pen(canvas), st = {}; drawn++; broken = ''; pen.big = 1; pen.min = 0; for (const time of [0, .3, 1.7, 6]) sim.draw(pen, o, time, .05, st); if (sim.h) sim.h(o).forEach(h => ok(h[0] >= -5 && h[0] <= 485 && h[1] >= -5 && h[1] <= 325, `${name}: handle ${h} outside at ${JSON.stringify(o)}`)); ok(!broken, `${name} ${JSON.stringify(o)} draws ${broken}`); L.out(o).forEach(q => ok(typeof q[1] === 'string' ? !/NaN|undefined/.test(q[1]) : Number.isFinite(q[1]), `${name} reading ${q[0]} ${JSON.stringify(o)}`)); if (L.say) ok(!/NaN|undefined/.test(L.say(o)), name + ' sentence'); };
  (function all(i, o) { if (i === L.v.length) return run(o); const v = L.v[i]; new Set([0, .25, .5, .75, 1].map(f => +(v[2] + v[4] * Math.round(steps(v) * f)).toFixed(6)).concat(v[5])).forEach(x => all(i + 1, { ...o, [v[0]]: x })); })(0, {});
  ok(sim.goals.length === 3, name + ' goals'); sim.goals.forEach(g => ok(!g[1](start), `${name}: goal already done: ${g[0]}`));
  const size = L.v.map(v => steps(v) + 1), tot = size.reduce((a, b) => a * b, 1), jump = Math.max(1, Math.floor(tot / 4e6)), left = new Set(sim.goals);
  for (let i = 0; i < tot && left.size; i += jump) { let k = i; const o = {}; L.v.forEach((v, j) => { o[v[0]] = +(v[2] + (k % size[j]) * v[4]).toFixed(6); k = Math.floor(k / size[j]); }); left.forEach(g => g[1](o) && left.delete(g)); }
  left.forEach(g => ok(false, `${name}: goal cannot be reached: ${g[0]}`));
  const p = POSTERS[t.id]; ok(p && p[0] && p[1] && p[2].length === 3, t.id + ' one-page summary');
  p[2].forEach(([set, cap]) => { ok(cap, t.id + ' caption'); for (const k in set) { const v = L.v.find(x => x[0] === k); ok(v && set[k] >= v[2] && set[k] <= v[3] && Math.abs((set[k] - v[2]) / v[4] - Math.round((set[k] - v[2]) / v[4])) < 1e-6, `${t.id} picture setting ${k}=${set[k]}`); } });
}
const us = new Set(TOPICS.map(t => t.unit)), seen = new Set();
for (const c of COURSES) {
  const u = c.areas.flatMap(a => a[1]), own = TOPICS.filter(t => u.some(x => x[2] === t.unit)), at = i => own.filter(t => c.areas[i][1].some(x => x[2] === t.unit));
  u.forEach(x => { ok(us.has(x[2]), `${c.name}: no notes for ${x[0]}`); ok(!seen.has(x[2]), 'two units called ' + x[2]); seen.add(x[2]); ok(x[0] && x[3], c.name + ' unit text'); });
  ok(own.every(t => t.sub === c.id), c.name + ': a topic names another subject');
  const worth = g => g === 'A' ? 1 : (c.worth || { B: 5, C: 8 })[g], sum = Object.entries(c.plan).reduce((s, [g, p]) => s + worth(g) * p.reduce((a, b) => a + b, 0), 0); eq(sum, c.full, c.name + ' full paper marks');
  if (c.grid) c.grid.forEach((m, i) => eq(Object.entries(c.plan).reduce((s, [g, p]) => s + worth(g) * p[i], 0), m, `${c.name} marks for ${c.areas[i][0]}`));
  for (const g in c.plan) c.plan[g].forEach((n, i) => { const have = at(i).reduce((s, t) => s + (g === 'A' ? t.quiz.filter(q => !q.basic) : t.exam.filter(e => e.g === g)).length, 0); ok(have >= n, `${c.name}, ${c.areas[i][0]}: needs ${n} group ${g} questions, has ${have}`); });
  own.forEach(t => t.exam.forEach(e => ok(e.marks === worth(e.g), e.id + ' marks for its group')));
  (c.lab || []).forEach(p => ok((p.length === 5 || (p.length === 6 && ['aim', 'app', 'steps', 'table', 'result', 'err', 'viva'].every(k => p[5][k]) && p[5].table[1].every(r => r.length === p[5].table[0].length) && p[5].viva.every(v => v[0] && v[1]))) && p[1] && p[2] && p[3].length > 1 && p[4].length > 1, `${c.name} practical ${p[0]}`));
  for (const w in c.words || {}) ok(/[\u0900-\u097f]/.test(c.words[w][0]) && c.words[w][1] && w === w.toLowerCase(), `${c.name} word ${w}`);
  const k = x => own.reduce((s, t) => s + t[x].length, 0); console.log(`${c.name}: ${u.length} units, ${k('learn')} lessons, ${k('quiz')} quiz, ${k('cards')} cards, ${k('exam')} exam, ${k('doubts')} doubts, ${own.filter(t => t.lab).length} experiments, ${own.reduce((s, t) => s + (t.acts || []).length, 0)} activities, ${(c.lab || []).length} practicals`);
}
ok(TOPICS.every(t => seen.has(t.unit)), 'a topic has no unit: ' + TOPICS.filter(t => !seen.has(t.unit)).map(t => t.id)); ok(new Set(TOPICS.map(t => t.id)).size === TOPICS.length, 'repeated topic id');
/* markup that was left open: fractions, formulas and code */
for (const t of TOPICS) walk({ a: t.learn, b: t.quiz, c: t.cards, d: t.doubts, e: t.exam, f: t.acts }, o => Object.values(o).forEach(s => { if (typeof s !== 'string' || o.svg) return; ok((s.match(/`/g) || []).length % 2 === 0, `${t.id}: open code mark in "${s.slice(0, 60)}"`); if (!(o[0] === 'code')) ok((s.match(/~/g) || []).length % 2 === 0, `${t.id}: open formula mark in "${s.slice(0, 60)}"`); }));
try { require('./check-numbers.js')(ctx, ok); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; } units.forEach(u => ok(us.has(u[2]), 'no notes for ' + u[0])); eq(PRACTICALS.length, 12, 'practicals');
/* task 155: formulas taught in the task-141 notes are on the formula sheets (a formula card in the lesson that teaches them) */
{ const card = (t, l, title, rx) => { const T = TOPICS.find(x => x.id === t), L = T && T.learn.find(x => x.id === l), f = L && L.b.find(b => b[0] === 'formula' && (!title || b[1] === title) && rx.test(String(b[2]))); ok(f, `formula sheet is missing ${title || rx} in ${t}/${l}`); };
  card('dc-circuits', 'ohm', 'Temperature coefficient of resistance', /R_0\(1 \+ αθ\)/); card('capacitor', 'capacitance', 'Capacitance of an isolated sphere', /4πε_0R/); card('capacitor', 'combination', 'Common potential and energy lost', /C_1V_1 \+ C_2V_2/);
  card('work-energy', 'collisions', 'Coefficient of restitution', /√\{h_2\/\/h_1\}/); card('stoichiometry', 'limiting', 'Percentage purity', /× 100/); card('dynamics', 'newton', 'Apparent weight in a lift', /m\(g \+ a\)/);
  card('thermal-expansion', 'force', 'Pendulum clock: time lost in a day', /½αΔθ × 86 400/); card('quantity-of-heat', 'calorimetry', 'Water equivalent', /\{mc\/\/c_w\}/); card('equations', 'suvat', 'Distance in the nth second', /\(2n − 1\)/);
  card('circular-motion', 'roads', null, /tan θ = \{v\^2\/\/rg\}/); card('redox', 'electrolysis', null, /m = ZIt/); }
/* task 156: recall cards for the task-141 ideas (added at the end of each topic's cards, so saved card ids stay the same) */
[['vectors', 'What is a null vector?'], ['elasticity', 'What is elastic fatigue?'], ['nuclear-physics', 'What are isotones?'], ['nuclear-physics', 'What is critical mass?'], ['redox', 'What is disproportionation?'], ['atomic-structure', 'What are degenerate orbitals?'], ['hydrocarbons', 'Saytzeff’s rule?'], ['boolean', 'De Morgan: (A + B)′ = ?'], ['os', 'Four conditions needed for a deadlock?'], ['os', 'What is virtual memory?'], ['m-series', 'Sum to infinity of a GP?'], ['m-derivative', 'Is |x| differentiable at x = 0?']].forEach(([t, f]) => { const T = TOPICS.find(x => x.id === t), c = T && T.cards.find(x => x[1] === f); ok(c && c[2] && /-c\d+$/.test(c[0]) && T.cards[T.cards.length - 1][0].includes('-c'), 'recall card missing: ' + t + ' ' + f); });
/* task 158: the frozen pool for numbered papers names only real topics, and never more questions than a topic has */
{ const PP = ctx.PAPER_POOL; ok(PP && Object.keys(PP).length >= 150, 'paper pool missing'); for (const id in PP || {}) { const t = TOPICS.find(x => x.id === id); ok(t, 'paper pool names a topic that does not exist: ' + id); if (!t) continue; const f = PP[id], ids = new Set([...t.quiz, ...t.exam].map(q => q.id));
  ['q', 'm', 'e'].forEach(k => { if (f[k]) ok(ids.has(id + '-' + k + (f[k] - 1)), `paper pool for ${id} needs ${k}${f[k] - 1}, which does not exist`); }); (f.x || []).forEach(x => ok(ids.has(x), 'paper pool id missing: ' + x)); } }
/* task 159: no topic has the same doubt twice */
TOPICS.forEach(t => { const seen = new Set(); (t.doubts || []).forEach(d => { const k = String(d.q).toLowerCase().replace(/[^a-z0-9\u0900-\u097f]+/g, ' ').trim(); ok(!seen.has(k), t.id + ' has the same doubt twice: ' + d.q); seen.add(k); }); });
/* task 160: exam questions on the task-141 ideas, at the end of each topic's exam list */
[['dynamics', /apparent weight/], ['capacitor', /isolated sphere/], ['dc-circuits', /temperature coefficient/], ['work-energy', /coefficient of restitution/], ['stoichiometry', /percentage purity/], ['redox', /disproportionation/], ['os', /deadlock/], ['boolean', /De Morgan/]].forEach(([t, rx]) => { const T = TOPICS.find(x => x.id === t), e = T && T.exam[T.exam.length - 1]; ok(e && e.g === 'B' && e.marks === 5 && rx.test(JSON.stringify(e.parts)), 'new exam question missing at the end of ' + t); });
/* task 162: maths exam questions on the task-141 ideas */
[['m-series', /0\.363636/], ['m-sets', /disjoint/], ['m-derivative', /not differentiable at x = 0/], ['m-trig-eq', /false roots/]].forEach(([t, rx]) => { const T = TOPICS.find(x => x.id === t), e = T && T.exam[T.exam.length - 1]; ok(e && e.g === 'B' && e.marks === 5 && rx.test(JSON.stringify(e.parts)), 'new maths exam question missing at the end of ' + t); });
/* task 165: the newest words have a Nepali meaning and are tappable in at least one lesson */
{ const J = JSON.stringify(TOPICS.map(t => t.learn)); ['coefficient of restitution', 'apparent weight', 'weightless', 'static friction', 'temperature coefficient', 'common potential', 'water equivalent', 'isotopes', 'isobars', 'isotones', 'twinkle', 'chemistry:disproportionation', 'chemistry:percentage purity', 'chemistry:electrochemical equivalent', 'chemistry:oxidation number', 'chemistry:limiting reactant', 'computer:deadlock', 'computer:virtual memory', 'computer:kernel', 'computer:thrashing', 'maths:disjoint', 'maths:sum to infinity', 'maths:differentiable', 'maths:false roots'].forEach(k => { ok(G[k] && /[\u0900-\u097F]/.test(G[k][0]), 'no Nepali meaning for ' + k); ok(J.includes('[[' + k + '|'), k + ' is not tappable in any lesson'); }); }
/* task 168: every idea added in task 141 that had no practice item now has a card (front text listed here) */
{ const IDEAS = [["physical-quantities", "How many dynes make 1 N (by dimensions)?"], ["equations", "Distance covered in the nth second?"], ["dynamics", "Atwood machine: 5 kg and 3 kg over a pulley. Acceleration and tension? (g = 9.8)"], ["dynamics", "How does the first law follow from the second?"], ["dynamics", "When is a body in stable equilibrium?"], ["dynamics", "Why is static friction called self-adjusting?"], ["work-energy", "In an elastic collision, how do approach and separation speeds compare?"], ["circular-motion", "Angle a cyclist leans from the vertical on a turn?"], ["elasticity", "Why are solids elastic?"], ["heat-temperature", "How can a liquid thermometer be made more sensitive?"], ["quantity-of-heat", "What is the critical temperature of a gas?"], ["heat-flow", "Kirchhoff’s law of radiation in short?"], ["mirrors", "What is spherical aberration in a mirror?"], ["refraction", "Relative refractive index of medium 2 with respect to medium 1?"], ["refraction", "Why does a 45°-90°-45° prism reflect totally?"], ["prisms", "What is grazing emergence?"], ["lenses", "Which meniscus lens converges?"], ["dispersion", "Why is the sky blue?"], ["electric-charges", "Where is surface charge density largest on a conductor?"], ["electric-charges", "How does a lightning conductor protect a building?"], ["electric-field", "Principle of superposition of forces?"], ["electric-field", "Charge on an oil drop held still between plates?"], ["electric-field", "What is electrostatic shielding?"], ["capacitor", "Capacitance of a spherical capacitor (outer sphere earthed)?"], ["capacitor", "Why does an earthed conductor nearby increase capacitance?"], ["capacitor", "What is dielectric strength?"], ["dc-circuits", "How are an ammeter and a voltmeter connected?"], ["nuclear-physics", "Four properties of the nuclear force?"], ["nuclear-physics", "What does a multiplication factor k = 1 mean?"], ["solids", "What is the depletion layer of a p-n junction?"], ["recent-trends", "What happens if the Universe’s density is above the critical density?"], ["foundation", "Two limitations of a bare chemical equation?"], ["periodic-table", "Which subshell receives the last electron in f-block elements?"], ["periodic-table", "Why is a cation smaller than its atom?"], ["periodic-table", "Order of penetrating power of subshells?"], ["bonding", "When does an ionic compound dissolve in water?"], ["bonding", "Percent ionic character of HCl (μ = 1.03 D, fully ionic 6.10 D)?"], ["redox", "Time to deposit 6.5 mg of silver with 0.3 A? (Ag = 108)"], ["states-of-matter", "Isotropic or anisotropic: glass and crystals?"], ["equilibrium", "Effect of adding an inert gas at constant volume?"], ["non-metals", "Reaction at the anode of a hydrogen fuel cell?"], ["organic-basics", "Carbocyclic or heterocyclic: pyridine?"], ["organic-principles", "What is steric hindrance?"], ["hydrocarbons", "What forms when acetylene passes through a red-hot iron tube?"], ["applied-basics", "How do CFCs destroy ozone?"], ["applied-basics", "What are VOCs?"], ["applied-basics", "Which gas leaked in the Bhopal tragedy (1984)?"], ["comp-devices", "What is IEEE 1394?"], ["office", "What is the ribbon in MS Office?"], ["c-basics", "#include \"myfuns.h\" vs #include <stdio.h>?"], ["c-control", "What is an Armstrong number?"], ["html", "Which tag replaces body in a frameset page?"], ["multimedia", "What is OBS Studio used for?"], ["security", "What is social engineering?"], ["security", "What is a white hat hacker?"], ["cyber-law", "What is digital literacy?"], ["cyber-law", "What does a certifying authority do in PKI?"], ["cyber-law", "Why is cybercrime jurisdiction hard?"], ["cyber-law", "Aim of Nepal’s National Cyber Security Policy 2080?"], ["cyber-law", "CSR in IT companies, one example?"], ["m-trig-eq", "Why check answers after squaring a trig equation?"], ["m-pair", "When is ax^2 + 2hxy + by^2 = 0 a pair of imaginary lines?"], ["m-roots", "Which converges faster: bisection or Newton-Raphson?"]];
  ok(IDEAS.length >= 60, 'idea list too short'); IDEAS.forEach(([t, f]) => { const T = TOPICS.find(x => x.id === t); ok(T && T.cards.some(c => c[1] === f), 'no practice card for the idea in ' + t + ': ' + f); }); }
/* task 172: the teacher-check page lists exactly what TEACHER-CHECK.md lists (data/teacher.js is made from it by tests/make-teacher.js) */
{ const fs2 = require('fs'), path2 = require('path'), mdp = path2.join(__dirname, '..', '..', 'TEACHER-CHECK.md');
  if (fs2.existsSync(mdp) && fs2.existsSync(path2.join(__dirname, 'make-teacher.js'))) { const want = require('./make-teacher.js').parse(fs2.readFileSync(mdp, 'utf8')), w2 = {}; new Function('window', fs2.readFileSync(path2.join(__dirname, '..', 'data', 'teacher.js'), 'utf8'))(w2);
    ok(JSON.stringify(w2.TEACHER) === JSON.stringify(want), 'data/teacher.js is out of date with TEACHER-CHECK.md: run node tests/make-teacher.js'); ok(want.filter(x => !x.note).length >= 30, 'teacher items ' + want.length); } }
/* task 154: every quiz question can come up in a mock: its unit is in an area that the full paper or the quick test draws from */
COURSES.forEach(C => { const A = {}; C.areas.forEach(([a, us], i) => us.forEach(u => { A[u[2]] = i; })); const live = i => i != null && ((((C.plan || {}).A || [])[i] || 0) > 0 || ((C.quick || [])[i] || 0) > 0);
  TOPICS.filter(t => t.sub === C.id && (t.quiz || []).length).forEach(t => ok(live(A[t.unit]), `${C.id}/${t.id}: its quiz questions can never come up in a mock (unit ${t.unit}, area ${A[t.unit]})`)); });
{ const PJ = ctx.PROJECTS, KINDS = ['Mini research', 'Survey', 'Model construction', 'Paper-based work', 'Ethno-science', 'Innovative work'];
  ok(PJ && PJ.steps.length === 5 && PJ.kinds, 'project steps');
  [['physics', 13], ['chemistry', 12], ['biology', 9]].forEach(([s, n]) => { eq((PJ[s] || []).length, n, s + ' project works');
    (PJ[s] || []).forEach(p => { ok(p.t && p.aim && KINDS.includes(p.kind), s + ' project ' + p.t); ok(p.do.length >= 3 && p.hand.length >= 2, s + ' project steps ' + p.t); ok(![p.t, p.aim, p.tip || '', ...p.do, ...p.hand].some(x => /undefined|\s[।?!]/.test(x) || (x.split('{').length !== x.split('}').length) || (x.split('~').length % 2 === 0)), s + ' project text ' + p.t); });
    ok(new Set(PJ[s].map(p => p.t)).size === n, s + ' project titles unique'); }); }
{ const PJ = ctx.PROJECTS; let terms = 0; ['physics', 'chemistry', 'biology'].forEach(s => PJ[s].forEach(p => [p.aim, p.tip || '', ...p.do, ...p.hand].forEach(x => (x.match(/\[\[[^\]]+\]\]/g) || []).forEach(m => { terms++; const k = m.slice(2, -2).split('|')[0]; ok(G[k] && /[\u0900-\u097F]/.test(G[k][0]) && G[k][1], 'project term has no Nepali meaning: ' + k); })))); ok(terms >= 40, 'project guides mark only ' + terms + ' terms'); }
/* model answers: each belongs to a real exam question, one entry per part, with balanced markup */
{ const A = ctx.ANSWERS || (ctx.window && ctx.window.ANSWERS) || {}, EX = Object.fromEntries(TOPICS.flatMap(t => t.exam).map(e => [e.id, e]));
  for (const id in A) { const e = EX[id]; ok(e, 'model answer for unknown exam question ' + id); if (!e) continue; ok(A[id].length === e.parts.length, `model answer ${id}: ${A[id].length} parts for ${e.parts.length}`);
    A[id].forEach((p, i) => p !== null && [].concat(p).forEach(l => { ok(typeof l === 'string' && l.trim().length > 1, `model answer ${id} part ${i + 1}: empty line`); const x = String(l).replace(/`[^`]*`/g, ''); let d = 0; for (const ch of x) { if (ch === '{') d++; if (ch === '}') d--; if (d < 0) break; } ok(d === 0, `model answer ${id} part ${i + 1}: braces do not match in “${l}”`); ok((x.match(/~/g) || []).length % 2 === 0, `model answer ${id} part ${i + 1}: odd number of ~ in “${l}”`); })); } }
const cnt = k => TOPICS.reduce((s, t) => s + t[k].length, 0);
console.log(`${TOPICS.length} topics: ${cnt('learn')} lessons, ${cnt('quiz')} quiz, ${cnt('cards')} cards, ${cnt('exam')} exam, ${cnt('doubts')} doubts, ${drawn} experiment settings drawn, ${Object.keys(G).length} Nepali meanings.`);
/* task 185: exam marking points are taught. For each science, maths and computer exam question, the words of its marking points must mostly appear in that topic's lessons. Literature and language papers (e-, n-) are left out: their marking points answer unseen passages. */
{ const strs = o => typeof o === 'string' ? [o] : Array.isArray(o) ? o.flatMap(strs) : o && typeof o === 'object' ? Object.values(o).flatMap(strs) : [];
  const norm = s => s.toLowerCase().replace(/\u00ad/g, '').replace(/\[\[[^|\]]*\|([^\]]*)\]\]/g, '$1').replace(/<[^>]*>/g, ' ').replace(/[^a-z ]+/g, ' ');
  const STOP = new Set('which there their these those where would could should about above after again against because before being below between both during each further having other same some such than that then them they this through under until very what when while with within without from into your yours have does doing done make made more most only over also used uses using give given gives write state find show shows shown means called equal value values number answer answers following example examples explain define definition required total based whose since first second third order point points marks part parts take takes taken correct correctly labelled figure method result diagram written stated proper clear neat'.split(' '));
  /* questions whose leftover words are working steps, proof or marking wording, not facts to teach: checked by hand in task 185 */
  const ACCEPT = new Set(['m-sets-e0', 'm-functions-e1']); /* m-sets-e0: proof wording; m-functions-e1: arrow-diagram wording */
  const low = [];
  for (const t of TOPICS) { if (/^[en]-/.test(t.id) || !t.exam || !t.exam.length) continue;
    const lt = ' ' + norm(strs(t.learn).join(' ')) + ' ', has = w => lt.includes(w.slice(0, Math.max(5, w.length - 2)));
    for (const e of t.exam) { const ws = [...new Set(norm(strs(e.parts.map(p => p[1])).join(' ')).split(/\s+/).filter(w => w.length >= 5 && !STOP.has(w)))]; if (ws.length < 3) continue;
      const miss = ws.filter(w => !has(w)), cov = 1 - miss.length / ws.length;
      if (cov < 0.5 && !ACCEPT.has(e.id)) low.push(`${e.id} ${Math.round(cov * 100)}% (${miss.slice(0, 8).join(' ')})`);
      if (ACCEPT.has(e.id)) ok(cov < 0.5, `${e.id} is now taught well enough: take it off the accepted list`); } }
  ok(!low.length, 'exam marking points not taught in the lessons: ' + low.join('; '));
  [['heat-temperature', /triple point of water/i], ['heat-temperature', /water is not used/i], ['biota', /concentrated urine/], ['evolution', /deeper rocks are older/], ['m-complex', /Argument \(amplitude\)/], ['electric-field', /Infinite plane sheet/], ['dc-circuits', /shorter or thicker/], ['cell-division', /2n \+ 1/], ['heat-flow', /Wet insulation/]].forEach(([id, rx]) => { const T = TOPICS.find(x => x.id === id); ok(T && rx.test(JSON.stringify(T.learn)), `${id}: lesson lost the task 185 teaching ${rx}`); }); }
/* task 188: every lesson definition is practised: js/unit.js makes one recall card per definition ("What is meant by …?", answer = the lesson's own definition); card ids are unique, so saved reviews never mix */
{ let terms = 0; const ids = new Set(), dup = [];
  for (const t of TOPICS) { t.cards.forEach(c => { if (ids.has(c[0])) dup.push(c[0]); ids.add(c[0]); });
    for (const L of t.learn) for (const [term, def] of (L.k || [])) { terms++; ok(typeof def === 'string' && def.trim().length >= 10, `${t.id}/${L.id}: definition of "${term}" is empty or too short`); ok(t.cards.some(c => c[1].includes('“' + term + '”') && c[2] === def), `${t.id}: no recall card for the definition "${term}"`); } }
  ok(terms >= 1100, 'definitions missing: only ' + terms); ok(!dup.length, 'repeated card ids: ' + dup.slice(0, 5).join(', ')); }
/* task 191: every wrong option teaches. A wrong option's note must give a reason, not just "No." / "होइन।", and must not copy the right answer's note.
   Science, maths, computer and the English grammar and usage sets have none left; the literature, reading and Nepali sets still have some (they need the set texts or a teacher), and that number may only go down */
{ const bare = /^(no|wrong|incorrect|not this one|not this|not correct|false|होइन|गलत|यो होइन|मिलेन)\s*[.।!]?$/i, isBare = e => bare.test(e) || e.replace(/[^\p{L}\p{N}]/gu, '').length < 3;
  let left = 0; const strict = [], copy = [];
  for (const t of TOPICS) for (const q of t.quiz) { if (!Array.isArray(q.o)) continue; const right = (q.o[q.a][1] || '').trim();
    q.o.forEach((x, i) => { if (i === q.a) return; const e = (x[1] || '').trim(); ok(e.length > 0, `${q.id}: option ${i + 1} has no note`); if (e === right && e) copy.push(q.id);
      if (isBare(e)) { if (/^n-/.test(t.id)) left++; else strict.push(`${q.id} option ${i + 1}`); } }); }
  ok(!strict.length, 'wrong options with no reason (science, maths, computer, English): ' + strict.slice(0, 8).join(', '));
  ok(!copy.length, 'a wrong option copies the right answer’s note: ' + copy.join(', '));
  ok(left === 0, `${left} Nepali wrong options have no reason (all 633 were written in task 242): write a reason instead of "होइन।"`);
  /* task 197: literature reasons may not invent names: every capitalised name inside a wrong option's note must appear in that topic's notes or in the question and its options */
  for (const t of TOPICS) { if (!/^e-(stories|poems|plays|essays|passages)$/.test(t.id)) continue; const notes = JSON.stringify(t.learn);
    for (const q of t.quiz) { if (!Array.isArray(q.o)) continue; const own = q.q + ' ' + q.o.map(x => x[0]).join(' ');
      q.o.forEach((x, i) => { if (i === q.a) return; (x[1].match(/(?<=\S\s)[A-Z][a-z’']+(?:\s[A-Z][a-z’']+)*/g) || []).forEach(nm => { const w = nm.replace(/’s$/, ''); ok(notes.includes(w) || own.includes(w), `${q.id} option ${i + 1}: the name "${w}" is not in the ${t.id} notes`); }); }); } } }
/* task 243: the offline copy list (sw.js) must hold every file of the site, at the current version; and the app manifest's icons must exist */
{ const fs = require('fs'), path = require('path'), sw = require('./make-sw.js')(), cur = fs.existsSync(path.join(__dirname, '..', 'sw.js')) ? fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8') : '';
  ok(cur === sw.text, 'sw.js is out of date (a file was added, removed or changed): run node tests/make-sw.js');
  ok(['index.html', 'css/style.css', 'js/app.js', 'manifest.webmanifest', 'data/teacher.js'].every(f => sw.files.includes(f)), 'sw.js misses a core file');
  const m = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'manifest.webmanifest'), 'utf8'));
  ok(m.name && m.start_url && m.display === 'standalone' && m.icons.some(i => i.sizes === '192x192') && m.icons.some(i => i.sizes === '512x512') && m.icons.every(i => fs.existsSync(path.join(__dirname, '..', i.src))), 'app manifest is missing a field or an icon file'); }
/* task 244: the exam-focus list names only real units of its own subject, with a known type and a band of 1 to 3 */
{ const W = {}; new Function('window', require('fs').readFileSync(require('path').join(__dirname, '..', 'data', 'exam-focus.js'), 'utf8'))(W);
  const F = W.EXAMFOCUS || {}; ok(['physics', 'chemistry', 'biology', 'maths', 'computer', 'english', 'nepali'].every(s => (F[s] || []).length >= 10), 'exam focus: every subject needs at least 10 entries');
  for (const [s, list] of Object.entries(F)) for (const e of list) { const t = TOPICS.find(x => x.unit === e[0]);
    ok(t && (t.subject || t.sub || s) && seen.has(e[0]), `exam focus: ${s} names an unknown unit ${e[0]}`);
    ok(['def', 'why', 'der', 'num', 'diag', 'rxn', 'long'].includes(e[2]) && [1, 2, 3].includes(e[3]) && e[1].length > 10, `exam focus: bad entry ${s} ${e[0]} ${e[1]}`); }
  ok(new Set(Object.values(F).flat().map(e => e[1])).size === Object.values(F).flat().length, 'exam focus: repeated entry'); }
/* task 245: the numericals file is exactly what the generator computes, and every physics chapter has at least 10, from warm-up to board level */
{ const nm = require('./make-numericals.js')(), fs = require('fs'), path = require('path'), cur = fs.readFileSync(path.join(__dirname, '..', 'data', 'numericals.js'), 'utf8');
  ok(cur === nm.text, 'data/numericals.js is out of date or edited by hand: run node tests/make-numericals.js');
  const phys = TOPICS.filter(t => /^(physical-quantities|vectors|kinematics|dynamics|work-energy|circular-motion|gravitation|elasticity|heat-temperature|thermal-expansion|quantity-of-heat|heat-flow|ideal-gas|mirrors|refraction|prisms|lenses|dispersion|electric-charges|electric-field|electric-potential|capacitor|dc-circuits|nuclear-physics|solids|recent-trends)$/.test(t.unit)).map(t => t.unit);
  for (const u of new Set(phys)) { const l = nm.list.filter(x => x.u === u); ok(l.length >= 10 && [1, 2, 3].every(v => l.some(x => x.l === v)), `numericals: ${u} needs at least 10 problems, with warm-up, standard and board-level ones`); }
  ok(nm.list.every(x => seen.has(x.u) && x.q.length > 20 && x.s.length >= 1 && x.a.length > 0 && !/NaN|undefined|Infinity/.test(x.q + x.s.join('') + x.a)), 'numericals: a problem is incomplete or shows NaN');
  ok(new Set(nm.list.map(x => x.q)).size === nm.list.length, 'numericals: repeated question'); }
/* task 246: reactions bank: real chemistry units, every entry complete with an equation, and every equation balanced (checked in check-numbers.js with the lessons' equations) */
{ const RX = ctx.REACTIONS || []; ok(RX.length >= 100, 'reactions bank: at least 100 reactions, found ' + RX.length);
  for (const r of RX) ok(TOPICS.some(t => t.unit === r[0] && t.sub === 'chemistry') && r[1].length > 5 && /^~[^~]+[→⇌][^~]+~$/.test(r[2]) && r[3].length > 2 && r[4].length > 10, 'reactions bank: bad entry ' + r[1]);
  ok(new Set(RX.map(r => r[1])).size === RX.length, 'reactions bank: repeated name');
  for (const u of ['non-metals', 'metals', 'hydrocarbons', 'aromatic', 'manufactures']) ok(RX.filter(r => r[0] === u).length >= 6, 'reactions bank: too few in ' + u); }
/* task 248: the maths bank file is exactly what its generator computes (the generator also checks every answer a second way), with 8 or more problems and every level in all maths chapters */
{ const mb = require('./make-mathsbank.js')(), cur = require('fs').readFileSync(require('path').join(__dirname, '..', 'data', 'maths-bank.js'), 'utf8');
  ok(cur === mb.text, 'data/maths-bank.js is out of date or edited by hand: run node tests/make-mathsbank.js');
  const mu = COURSES.find(c => c.id === 'maths').areas.flatMap(a => a[1].map(x => x[2])); ok(mu.length >= 25, 'maths chapters');
  for (const u of mu) { const l = mb.list.filter(x => x.u === u); ok(l.length >= 8 && [1, 2, 3].every(v => l.some(x => x.l === v)), `maths bank: ${u} needs at least 8 problems with every level`); }
  ok(mb.list.every(x => mu.includes(x.u) && x.q.length > 8 && x.s.length >= 1 && x.a.length > 0 && !/NaN|undefined|Infinity|_[a-z]/.test(x.q + x.s.join('') + x.a)), 'maths bank: a problem is incomplete or shows NaN');
  ok(new Set(mb.list.map(x => x.q)).size === mb.list.length, 'maths bank: repeated question'); }
/* task 254: the chemistry numericals file is exactly what its generator computes (the generator checks every answer a second way), with 8 or more problems and every level in each chapter whose lessons teach calculations */
{ const cn = require('./make-chemnum.js')(), cur = require('fs').readFileSync(require('path').join(__dirname, '..', 'data', 'chem-numericals.js'), 'utf8');
  ok(cur === cn.text, 'data/chem-numericals.js is out of date or edited by hand: run node tests/make-chemnum.js');
  for (const u of ['foundation', 'stoichiometry', 'atomic-structure', 'redox', 'states-of-matter', 'equilibrium']) { const l = cn.list.filter(x => x.u === u); ok(l.length >= 8 && [1, 2, 3].every(v => l.some(x => x.l === v)), `chemistry numericals: ${u} needs at least 8 problems with every level`); }
  ok(cn.list.every(x => TOPICS.some(t => t.unit === x.u && t.sub === 'chemistry') && x.q.length > 20 && x.s.length >= 1 && x.a.length > 0 && !/NaN|undefined|Infinity|_[a-z]|~/.test(x.q + x.s.join('') + x.a)), 'chemistry numericals: a problem is incomplete, shows NaN or raw markup');
  ok(new Set(cn.list.map(x => x.q)).size === cn.list.length, 'chemistry numericals: repeated question');
  const NMall = ctx.NUMERICALS || ctx.window.NUMERICALS; ok(cn.list.every(x => NMall.some(n => n[2] === x.q)), 'chemistry numericals are loaded by the site'); }
/* task 255: C output practice: the file is exactly what its generator makes (each output produced by the C runner and equal to the hand-worked one), 10+ programs with every level in each C chapter, and every program runs again here with the same output */
{ const co = require('./make-coutput.js')(), cur = require('fs').readFileSync(require('path').join(__dirname, '..', 'data', 'c-output.js'), 'utf8'), { run } = require('./c-runner.js');
  ok(cur === co.text, 'data/c-output.js is out of date or edited by hand: run node tests/make-coutput.js');
  for (const u of co.units) { const l = co.list.filter(x => x[0] === u); ok(TOPICS.some(t => t.id === u) && l.length >= 10 && [1, 2, 3].every(v => l.some(x => x[1] === v)), `C output practice: ${u} needs 10 programs with every level`); }
  for (const x of co.list) { const r = run(x[3], ''); ok(!r.err && r.out === x[4] && x[5].length > 15 && !/\bvoid\b/.test(x[3]) && (x[3].match(/\breturn\b/g) || []).length === 1, 'C output practice (runs, same output, no user-defined functions): ' + x[2]); }
  ok((ctx.COUT || ctx.window.COUT || []).length === co.list.length, 'C output practice is loaded by the site'); }
/* task 260: chosen videos: every slot names a real chapter or subtopic, a valid YouTube id, an allowed language (English, Hindi, Nepali), and one-shot and full differ */
{ const V = ctx.VIDEOS || {}, units = new Set(TOPICS.map(t => t.unit)), parts = new Set(TOPICS.flatMap(t => t.learn.map(l => t.id + '/' + l.id)));
  for (const [k, v] of Object.entries(V)) { const m = k.match(/^(.+)#(one|full)$/); ok(m ? units.has(m[1]) : parts.has(k), 'video slot ' + k + ' names no chapter or subtopic'); ok(Array.isArray(v) && /^[A-Za-z0-9_-]{11}$/.test(v[0]) && v[1] && v[2] && ['en', 'hi', 'ne'].includes(v[3]), 'video ' + k + ' is malformed'); if (m && m[2] === 'one' && V[m[1] + '#full']) ok(V[m[1] + '#full'][0] !== v[0], 'one-shot and full are the same video: ' + m[1]); }
  ok(Object.keys(V).length >= 200, 'videos: only ' + Object.keys(V).length); }
/* task 258: the differences drill reads 3-column comparison tables from the lessons; the five tables it skips must still exist (so the skip list stays true), and every comparison has two named sides and at least 2 points */
{ const at = id => { const [tl, k] = id.split('#'), [ti, li] = tl.split('/'), T = TOPICS.find(x => x.id === ti), L = T && T.learn.find(x => x.id === li); return L && L.b[+k]; };
  for (const id of ['periodic-table/trends#3', 'states-of-matter/solids#1', 'number-system/complements#2', 'programming/codes#1', 'programming/codes#2']) { const b = at(id); ok(b && b[0] === 'table' && b[1].length === 3, 'differences skip list: ' + id + ' is no longer that table'); }
  const cmp = TOPICS.flatMap(t => t.learn.flatMap(l => l.b.filter(b => b[0] === 'table' && Array.isArray(b[1]) && b[1].length === 3 && b[2].length >= 2 && /^(|point|basis|feature|property)$/i.test(String(b[1][0]).trim()))));
  ok(cmp.length >= 45, 'comparison tables found: ' + cmp.length); ok(cmp.every(b => String(b[1][1]).trim() && String(b[1][2]).trim() && b[2].every(r => r.length >= 3)), 'every comparison table has two named sides and full rows'); }
/* task 251 (c): every question id is unique across all banks that share saved progress (quiz, extra MCQs, exam, cards, booklet), and within the numericals, reactions and exam-focus lists */
{ const seenId = new Map(), dupId = [], put = (id, where) => { if (seenId.has(id)) dupId.push(`${id} (${seenId.get(id)} and ${where})`); else seenId.set(id, where); };
  for (const t of TOPICS) { t.quiz.forEach(q => put(q.id, 'quiz ' + t.id)); t.exam.forEach(e => put(e.id, 'exam ' + t.id)); t.cards.forEach(k => put(k[0], 'card ' + t.id)); }
  for (const [s, b] of Object.entries(ctx.BOOKS || {})) for (const ch of b.ch) for (const q of ch.qs) put('bk:' + q.id, 'booklet ' + s);
  ok(!dupId.length, 'repeated question ids: ' + dupId.slice(0, 5).join('; '));
  ok(seenId.size > 6000, 'id count looks too small: ' + seenId.size);
  const NM = ctx.NUMERICALS || [], nmIds = NM.map((n, i) => n[0] + '-' + (NM.slice(0, i).filter(x => x[0] === n[0]).length + 1)); ok(new Set(nmIds).size === nmIds.length, 'numerical ids repeat');
  const XFk = Object.values(ctx.EXAMFOCUS || {}).flat().map(e => e[0] + '|' + e[1]); ok(new Set(XFk).size === XFk.length, 'exam-focus keys repeat'); }
/* task 252: every syllabus part (topic) meets the minimum: at least 1 lesson, 5 quiz questions and 2 exam questions */
{ const low = TOPICS.filter(t => t.learn.length < 1 || t.quiz.length < 5 || t.exam.length < 2).map(t => `${t.id} (L${t.learn.length} Q${t.quiz.length} E${t.exam.length})`);
  ok(!low.length, 'syllabus parts below the minimum: ' + low.join(', '));
  const ge = TOPICS.filter(t => /^e-(adj|concord|prep|modals|tense|gerund|conj|relative|voice|reported|words|dict|idioms|functions)$/.test(t.id)).flatMap(t => t.exam);
  ok(ge.length === 28 && ge.every(e => e.g === 'B' && e.marks === 2 && e.parts.length === 1 && e.parts[0][1].reduce((s, x) => s + x[1], 0) === 2 && e.parts[0][2][0] === 'say' && e.note && e.gl === 'Written grammar practice'), 'English grammar written practice: 28 two-mark questions with model answers'); }
/* task 267: past questions: real lessons, known papers, balanced equations, nothing repeated */
if (require('fs').existsSync(require('path').join(__dirname, '..', 'data', 'pyq'))) require('./check-pyq.js')(ok, TOPICS);
console.log(`${n - bad} of ${n} checks passed. ${figs.length} graphs, ${T.quiz.length} quiz questions, ${T.exam.length} exam questions, ${T.doubts.length} doubts.`);
process.exit(bad ? 1 : 0);
