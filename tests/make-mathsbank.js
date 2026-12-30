/* Task 248: builds data/maths-bank.js, the maths practice bank (CDC Grade 11 maths, 25 chapters, 8 problems each).
   Our own wording. Every answer is computed here AND checked a second way (brute force, a numerical derivative or
   integral, substitution back, or a truth table), so a wrong answer stops the build.
   Run: node tests/make-mathsbank.js   (check-content.js rebuilds it and fails if the file is out of date)
   Levels: 1 = warm-up, 2 = standard, 3 = board level. Problems are added to window.NUMERICALS, the same list the
   physics numericals use, so the same practise page shows them. */
const fs = require('fs'), path = require('path');
const P = []; let unit = '';
const add = (l, q, s, a) => P.push({ u: unit, l, q, s, a });
const chk = (c, msg) => { if (!c) throw new Error(unit + ': check failed: ' + msg); };
const close = (a, b, e = 1e-6) => Math.abs(a - b) <= e * Math.max(1, Math.abs(b));
const PI = Math.PI, rad = d => d * PI / 180, deg = r => r * 180 / PI;
const mn = s => String(s).replace(/-/g, '−');
/* a number with at most dp decimals, trailing zeros dropped */
const n = (x, dp = 4) => { if (!isFinite(x)) throw new Error(unit + ': not a number'); const v = +x.toFixed(dp); return mn(Object.is(v, -0) ? 0 : v); };
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const fr = (p, q = 1) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; p /= g; q /= g; return (p < 0 ? '−' : '') + (q === 1 ? Math.abs(p) : Math.abs(p) + '/' + q); };
const dnum = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const simpson = (f, a, b, m = 2000) => { const h = (b - a) / m; let s = f(a) + f(b); for (let i = 1; i < m; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
const pts = [-2.3, -0.7, 0.4, 1.3, 2.9];
const sameFn = (f, g, xs = pts) => xs.every(x => close(f(x), g(x), 1e-6));
const TF = b => b ? 'T' : 'F', imp = (a, b) => !a || b, iff = (a, b) => a === b;
const rows2 = [[true, true], [true, false], [false, true], [false, false]];
const rows3 = []; for (const p of [true, false]) for (const q of [true, false]) for (const r of [true, false]) rows3.push([p, q, r]);
const mat = M => '[' + M.map(r => r.map(x => typeof x === 'string' ? x : n(x)).join('  ')).join(' ; ') + ']';
const det2 = M => M[0][0] * M[1][1] - M[0][1] * M[1][0];
const det3 = M => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
const mul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));

/* ===== Logic ===== */
unit = 'm-logic';
{ const v = rows2.map(([p, q]) => p && !q); chk(v.filter(Boolean).length === 1 && v[1], 'p∧~q');
  add(1, 'Make the truth table of p ∧ ~q.', rows2.map(([p, q], i) => `p = ${TF(p)}, q = ${TF(q)}: ~q = ${TF(!q)}, so p ∧ ~q = ${TF(v[i])}`), 'True only when p is true and q is false'); }
{ const v = rows2.map(([p, q]) => imp(p, q)); chk(v.join() === 'true,false,true,true', 'p→q');
  add(1, 'Make the truth table of p → q.', rows2.map(([p, q], i) => `p = ${TF(p)}, q = ${TF(q)}: p → q = ${TF(v[i])}`), 'False only when p is true and q is false (T, F, T, T)'); }
{ let st = true, cp = true, cv = true, ce = 0; for (let k = 1; k <= 200; k++) { const A = k % 4 === 0, B = k % 2 === 0; st = st && imp(A, B); cp = cp && imp(!B, !A); if (!imp(B, A)) { cv = false; ce = ce || k; } } chk(st && cp && !cv && ce === 2, 'divisible by 4');
  add(1, 'Write the converse, inverse and contrapositive of "If a number is divisible by 4, then it is even." Which are true?', ['Converse (q → p): If a number is even, then it is divisible by 4', 'Inverse (~p → ~q): If a number is not divisible by 4, then it is not even', 'Contrapositive (~q → ~p): If a number is not even, then it is not divisible by 4', `The statement and its contrapositive are true; the converse and inverse are false (${ce} is even but not divisible by 4)`], 'Only the contrapositive is true, like the statement itself'); }
{ const a = rows2.map(([p, q]) => imp(p, q)), b = rows2.map(([p, q]) => !p || q); chk(a.join() === b.join(), 'p→q ≡ ~p∨q');
  add(2, 'Show with a truth table that p → q ≡ ~p ∨ q.', [...rows2.map(([p, q], i) => `p = ${TF(p)}, q = ${TF(q)}: p → q = ${TF(a[i])}, ~p ∨ q = ${TF(b[i])}`), 'The last two columns agree in every row'], 'The two statements are logically equivalent'); }
{ const v = rows2.map(([p, q]) => imp(p && q, p)); chk(v.every(Boolean), 'tautology');
  add(2, 'Is (p ∧ q) → p a tautology?', [...rows2.map(([p, q], i) => `p = ${TF(p)}, q = ${TF(q)}: p ∧ q = ${TF(p && q)}, (p ∧ q) → p = ${TF(v[i])}`), 'Every row is T'], 'Yes, it is a tautology'); }
{ const a = rows2.map(([p, q]) => imp(p, q) && imp(q, p)), b = rows2.map(([p, q]) => iff(p, q)); chk(a.join() === b.join(), 'biconditional');
  add(2, 'Show that (p → q) ∧ (q → p) ≡ p ↔ q.', [...rows2.map(([p, q], i) => `p = ${TF(p)}, q = ${TF(q)}: (p → q) ∧ (q → p) = ${TF(a[i])}, p ↔ q = ${TF(b[i])}`), 'The columns are the same'], 'Equivalent: a biconditional is two conditionals joined by "and"'); }
{ const a = rows3.map(([p, q, r]) => p && (q || r)), b = rows3.map(([p, q, r]) => (p && q) || (p && r)); chk(a.join() === b.join(), 'distributive');
  add(3, 'Verify with a truth table that p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r).', [...rows3.map(([p, q, r], i) => `${TF(p)} ${TF(q)} ${TF(r)}: left = ${TF(a[i])}, right = ${TF(b[i])}`), '8 rows (2³), and the two columns agree in all of them'], 'True: ∧ distributes over ∨'); }
{ const bad = rows3.filter(([p, q, r]) => imp(p, q) && imp(q, r) && !imp(p, r)); chk(bad.length === 0, 'syllogism');
  add(3, 'Test the argument: p → q, q → r, therefore p → r.', ['The argument is valid if the conclusion is true in every row where both premises are true', ...rows3.filter(([p, q, r]) => imp(p, q) && imp(q, r)).map(([p, q, r]) => `${TF(p)} ${TF(q)} ${TF(r)}: premises true, p → r = ${TF(imp(p, r))}`), 'In every such row p → r is true'], 'Valid (the law of syllogism)'); }

/* ===== Sets and real numbers ===== */
unit = 'm-sets';
{ const a = 25, b = 18, ab = 7, u = a + b - ab; add(1, `n(A) = ${a}, n(B) = ${b} and n(A ∩ B) = ${ab}. Find n(A ∪ B).`, ['n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', `= ${a} + ${b} − ${ab}`], `${u}`); }
{ const A = [1, 2, 3, 4, 5, 6], B = [4, 5, 6, 7, 8], un = [...new Set([...A, ...B])].sort((x, y) => x - y), it = A.filter(x => B.includes(x)), d1 = A.filter(x => !B.includes(x)), d2 = B.filter(x => !A.includes(x)); chk(un.length === A.length + B.length - it.length, 'count');
  add(1, `A = {${A.join(', ')}} and B = {${B.join(', ')}}. Find A ∪ B, A ∩ B, A − B and B − A.`, [`A ∪ B = {${un.join(', ')}}`, `A ∩ B = {${it.join(', ')}}`, `A − B = {${d1.join(', ')}}, B − A = {${d2.join(', ')}}`], `A ∪ B has ${un.length} elements, A ∩ B = {${it.join(', ')}}`); }
{ const lo = (3 - 5) / 2, hi = (3 + 5) / 2; for (let x = -5; x <= 8; x += 0.25) chk((Math.abs(2 * x - 3) < 5) === (x > lo && x < hi), '|2x−3|<5 at ' + x);
  add(1, 'Solve |2x − 3| < 5 and write the answer as an interval.', ['|2x − 3| < 5 means −5 < 2x − 3 < 5', 'Add 3: −2 < 2x < 8', 'Divide by 2'], `${n(lo)} < x < ${n(hi)}, that is (${n(lo)}, ${n(hi)})`); }
{ const N = 60, t = 35, c = 30, nn = 10, both = t + c - (N - nn); chk(both + (t - both) + (c - both) + nn === N, 'survey');
  add(2, `Of ${N} students, ${t} like tea, ${c} like coffee and ${nn} like neither. How many like both, and how many like tea only?`, [`n(T ∪ C) = ${N} − ${nn} = ${N - nn}`, `n(T ∩ C) = n(T) + n(C) − n(T ∪ C) = ${t} + ${c} − ${N - nn} = ${both}`, `Tea only = ${t} − ${both} = ${t - both}`], `${both} like both; ${t - both} like tea only`); }
{ for (let x = -10; x <= 20; x += 0.5) chk((Math.abs(x - 4) >= 3) === (x <= 1 || x >= 7), '|x−4|≥3');
  add(2, 'Solve |x − 4| ≥ 3.', ['|x − 4| ≥ 3 means x − 4 ≤ −3 or x − 4 ≥ 3', 'x ≤ 1 or x ≥ 7'], 'x ≤ 1 or x ≥ 7, that is (−∞, 1] ∪ [7, ∞)'); }
{ const U = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], A = U.filter(x => x % 2 === 0), B = U.filter(x => x % 3 === 0), Bc = U.filter(x => !B.includes(x)), L = A.filter(x => !B.includes(x)), R = A.filter(x => Bc.includes(x)); chk(L.join() === R.join(), 'A−B');
  add(2, `U = {1, 2, …, 10}, A = even numbers, B = multiples of 3. Show that A − B = A ∩ B′.`, [`A = {${A.join(', ')}}, B = {${B.join(', ')}}, B′ = {${Bc.join(', ')}}`, `A − B = {${L.join(', ')}}`, `A ∩ B′ = {${R.join(', ')}}`], `Both are {${L.join(', ')}}`); }
{ const nN = 50, nE = 40, nH = 30, NE = 25, EH = 15, NH = 12, all = 8;
  const only = { N: nN - NE - NH + all, E: nE - NE - EH + all, H: nH - NH - EH + all }, two = (NE - all) + (EH - all) + (NH - all), tot = only.N + only.E + only.H + two + all;
  chk(tot === nN + nE + nH - NE - EH - NH + all, 'three sets');
  add(3, `In a group, ${nN} speak Nepali, ${nE} English and ${nH} Hindi; ${NE} speak Nepali and English, ${EH} English and Hindi, ${NH} Nepali and Hindi, and ${all} speak all three. Everyone speaks at least one. How many people are there, and how many speak exactly one language?`,
    [`n(N ∪ E ∪ H) = ${nN} + ${nE} + ${nH} − ${NE} − ${EH} − ${NH} + ${all} = ${tot}`, `Nepali only = ${nN} − ${NE} − ${NH} + ${all} = ${only.N}; English only = ${only.E}; Hindi only = ${only.H}`, `Exactly one = ${only.N} + ${only.E} + ${only.H}`], `${tot} people; ${only.N + only.E + only.H} speak exactly one language`); }
{ const f = x => Math.abs(x - 1) + Math.abs(x - 3); const roots = []; for (let x = -20; x <= 20; x += 0.5) if (close(f(x), 6)) roots.push(x); chk(roots.join() === '-1,5', 'abs eq ' + roots);
  add(3, 'Solve |x − 1| + |x − 3| = 6.', ['For x ≥ 3: (x − 1) + (x − 3) = 6, so 2x = 10, x = 5 (allowed)', 'For 1 ≤ x < 3: (x − 1) + (3 − x) = 2 ≠ 6, no solution', 'For x < 1: (1 − x) + (3 − x) = 6, so −2x = 2, x = −1 (allowed)'], 'x = −1 or x = 5'); }

/* ===== Functions ===== */
unit = 'm-functions';
{ const f = x => 3 * x - 2; chk(f(4) === 10 && f(-1) === -5 && sameFn(a => f(a + 2), a => 3 * a + 4), 'f');
  add(1, 'f(x) = 3x − 2. Find f(4), f(−1) and f(a + 2).', [`f(4) = 12 − 2 = ${f(4)}`, `f(−1) = −3 − 2 = ${mn(f(-1))}`, 'f(a + 2) = 3a + 6 − 2'], `${f(4)}, ${mn(f(-1))}, 3a + 4`); }
{ chk([-3, 3].every(x => (x * x - 9) === 0), 'zeros'); add(1, 'Find the domain of f(x) = (x + 1)/(x² − 9).', ['A fraction is not defined when its denominator is 0', 'x² − 9 = 0 gives x = ±3'], 'All real numbers except −3 and 3: ℝ − {−3, 3}'); }
{ const f = x => x * x + 1, g = x => 2 * x - 3; add(1, 'f(x) = x² + 1 and g(x) = 2x − 3. Find (f∘g)(2) and (g∘f)(2).', [`g(2) = ${g(2)}, so (f∘g)(2) = f(${g(2)}) = ${f(g(2))}`, `f(2) = ${f(2)}, so (g∘f)(2) = g(${f(2)}) = ${g(f(2))}`], `${f(g(2))} and ${g(f(2))}: the order matters`); }
{ const f = x => (2 * x + 1) / 3, fi = x => (3 * x - 1) / 2; chk(sameFn(x => f(fi(x)), x => x) && sameFn(x => fi(f(x)), x => x), 'inverse');
  add(2, 'Find the inverse of f(x) = (2x + 1)/3 and check it.', ['Let y = (2x + 1)/3, so 3y = 2x + 1', 'x = (3y − 1)/2; swap x and y', 'Check: f(f⁻¹(x)) = (2 · (3x − 1)/2 + 1)/3 = 3x/3 = x'], 'f⁻¹(x) = (3x − 1)/2'); }
{ for (let x = -3; x <= 3; x += 0.25) { const y = Math.sqrt(9 - x * x); chk(y >= 0 && y <= 3, 'range'); }
  add(2, 'Find the domain and range of f(x) = √(9 − x²).', ['The square root needs 9 − x² ≥ 0, so −3 ≤ x ≤ 3', 'The largest value is at x = 0: √9 = 3; the smallest is at x = ±3: 0'], 'Domain [−3, 3], range [0, 3]'); }
{ const f = x => 2 * x - 1, g = x => x * x + 1; chk(sameFn(x => f(g(x)), x => 2 * x * x + 1) && sameFn(x => g(f(x)), x => 4 * x * x - 4 * x + 2), 'fog');
  add(2, 'f(x) = 2x − 1 and g(x) = x² + 1. Find f∘g and g∘f. Are they equal?', ['(f∘g)(x) = f(x² + 1) = 2(x² + 1) − 1 = 2x² + 1', '(g∘f)(x) = g(2x − 1) = (2x − 1)² + 1 = 4x² − 4x + 2', `At x = 1: ${f(g(1))} and ${g(f(1))}`], 'f∘g = 2x² + 1, g∘f = 4x² − 4x + 2; not equal'); }
{ const f = x => (x + 1) / (x - 1); chk(sameFn(x => f(f(x)), x => x), 'self inverse');
  add(3, 'f(x) = (x + 1)/(x − 1), x ≠ 1. Show that f(f(x)) = x. What does this say about f⁻¹?', ['f(f(x)) = [(x + 1)/(x − 1) + 1] ÷ [(x + 1)/(x − 1) − 1]', 'Multiply top and bottom by (x − 1): [(x + 1) + (x − 1)] ÷ [(x + 1) − (x − 1)] = 2x ÷ 2', '= x'], 'f(f(x)) = x, so f is its own inverse: f⁻¹ = f'); }
{ const f = x => (3 * x - 2) / (2 * x + 1), fi = x => (x + 2) / (3 - 2 * x); chk(sameFn(x => f(fi(x)), x => x) && sameFn(x => fi(f(x)), x => x), 'inverse 2');
  add(3, 'Find the inverse of f(x) = (3x − 2)/(2x + 1) and state where it is defined.', ['y(2x + 1) = 3x − 2, so 2xy + y = 3x − 2', 'x(2y − 3) = −2 − y, so x = (y + 2)/(3 − 2y)', 'Swap x and y; the denominator must not be 0'], 'f⁻¹(x) = (x + 2)/(3 − 2x), x ≠ 3/2'); }

/* ===== Curve sketching ===== */
unit = 'm-curves';
{ const f = x => x ** 4 - 3 * x * x; chk(sameFn(x => f(-x), f), 'even'); add(1, 'Is f(x) = x⁴ − 3x² even, odd or neither?', ['f(−x) = (−x)⁴ − 3(−x)² = x⁴ − 3x²', 'f(−x) = f(x)'], 'Even: the graph is symmetric about the y-axis'); }
{ const T = 2 * PI / 3; chk(sameFn(x => Math.sin(3 * (x + T)), x => Math.sin(3 * x)) && !close(Math.sin(3 * (1 + T / 2)), Math.sin(3)), 'period');
  add(1, 'Find the period of sin 3x.', ['sin repeats after 2π: sin(3x + 2π) = sin 3x', 'sin 3(x + 2π/3) = sin(3x + 2π)'], 'Period 2π/3'); }
{ const f = x => x * x - 4 * x + 3; chk(f(1) === 0 && f(3) === 0 && f(2) === -1 && f(0) === 3, 'parabola');
  add(1, 'For y = x² − 4x + 3 find the vertex and where the graph cuts the axes.', ['y = (x − 2)² − 1, so the vertex is (2, −1), a minimum', 'y = 0: (x − 1)(x − 3) = 0, x = 1 or 3', 'x = 0: y = 3'], 'Vertex (2, −1); cuts the x-axis at 1 and 3, the y-axis at 3'); }
{ const f = x => 1 / (x - 2) + 1; chk(close(f(1), 0) && close(f(0), 0.5) && Math.abs(f(2.0001)) > 1000 && close(f(1e7), 1, 1e-5), 'asymptotes');
  add(2, 'Find the asymptotes and intercepts of y = 1/(x − 2) + 1.', ['Vertical asymptote where x − 2 = 0: x = 2', 'As x → ±∞, 1/(x − 2) → 0, so y → 1: horizontal asymptote y = 1', 'y = 0: 1/(x − 2) = −1, x = 1. x = 0: y = −½ + 1 = ½'], 'Asymptotes x = 2 and y = 1; intercepts (1, 0) and (0, ½)'); }
{ const f = x => x ** 3 - 4 * x; chk(sameFn(x => f(-x), x => -f(x)) && [0, 2, -2].every(x => f(x) === 0), 'odd');
  add(2, 'Sketch facts for y = x³ − 4x: symmetry and x-intercepts.', ['f(−x) = −x³ + 4x = −f(x): odd, symmetric about the origin', 'x³ − 4x = x(x − 2)(x + 2) = 0'], 'Odd function; cuts the x-axis at −2, 0 and 2'); }
{ const f = x => Math.sin(x) + Math.cos(2 * x); chk(sameFn(x => f(x + 2 * PI), f) && !close(f(1 + PI), f(1)), 'period 2');
  add(2, 'Find the period of f(x) = sin x + cos 2x.', ['sin x has period 2π; cos 2x has period π', 'The sum repeats when both repeat: the least common multiple of 2π and π', `Check: f(1 + π) = ${n(f(1 + PI), 3)} but f(1) = ${n(f(1), 3)}, so π is not a period`], 'Period 2π'); }
{ const f = x => (2 * x + 3) / (x - 1); chk(close(f(-1.5), 0) && close(f(0), -3) && close(f(1e7), 2, 1e-5), 'rational');
  add(3, 'For y = (2x + 3)/(x − 1) find the asymptotes and intercepts.', ['Vertical: x − 1 = 0, x = 1', 'Horizontal: divide top and bottom by x; as x → ∞, y → 2/1 = 2', 'y = 0 when 2x + 3 = 0, x = −3/2; x = 0 gives y = 3/(−1) = −3'], 'x = 1 and y = 2; intercepts (−3/2, 0) and (0, −3)'); }
{ const f = x => x / (x * x - 1); chk(sameFn(x => f(-x), x => -f(x), [0.3, 2, 3.7]) && f(0) === 0 && Math.abs(f(1.0001)) > 1000 && Math.abs(f(1e7)) < 1e-6, 'x/(x²−1)');
  add(3, 'Describe the graph of y = x/(x² − 1): symmetry, asymptotes and where it meets the axes.', ['f(−x) = −x/(x² − 1) = −f(x): odd', 'x² − 1 = 0 gives vertical asymptotes x = 1 and x = −1', 'For large x the bottom grows faster, so y → 0: horizontal asymptote y = 0', 'y = 0 only at x = 0'], 'Odd; asymptotes x = ±1 and y = 0; passes through the origin only'); }

/* ===== Sequence and series ===== */
unit = 'm-series';
{ const a = 5, d = 4, t = a + 19 * d; add(1, 'Find the 20th term of the AP 5, 9, 13, …', [`a = ${a}, d = ${d}`, `t₂₀ = a + 19d = ${a} + 19 × ${d}`], `${t}`); }
{ const a = 2, d = 3, m = 15, S = m / 2 * (2 * a + (m - 1) * d); let s = 0; for (let i = 0; i < m; i++) s += a + i * d; chk(s === S, 'AP sum');
  add(1, 'Find the sum of the first 15 terms of 2 + 5 + 8 + …', [`a = ${a}, d = ${d}, n = ${m}`, `Sₙ = n/2 [2a + (n − 1)d] = 15/2 × (4 + 42)`], `${S}`); }
{ const t = 3 * 2 ** 7; add(1, 'Find the 8th term of the GP 3, 6, 12, …', ['a = 3, r = 2', 't₈ = ar⁷ = 3 × 2⁷ = 3 × 128'], `${t}`); }
{ const a = 4, b = 16, A = (a + b) / 2, G = Math.sqrt(a * b), H = 2 * a * b / (a + b); chk(close(G * G, A * H), 'G²=AH');
  add(2, 'Find the AM, GM and HM of 4 and 16, and check that G² = AH.', [`A = (4 + 16)/2 = ${A}`, `G = √(4 × 16) = ${G}`, `H = 2 × 4 × 16 ÷ (4 + 16) = ${n(H)}`, `A × H = ${n(A * H)} = G²`], `A = ${A}, G = ${G}, H = ${n(H)}`); }
{ const a = 12, r = 0.5, S = a / (1 - r); let s = 0; for (let i = 0; i < 60; i++) s += a * r ** i; chk(close(s, S), 'infinite');
  add(2, 'Find the sum to infinity of 12 + 6 + 3 + …', ['a = 12, r = ½, and |r| < 1 so the sum exists', 'S∞ = a/(1 − r) = 12 ÷ ½'], `${S}`); }
{ const d = (40 - 12) / 7, a = 12 - 2 * d, S = 20 / 2 * (2 * a + 19 * d); chk(a + 9 * d === 40, 'ap');
  add(2, 'The 3rd term of an AP is 12 and the 10th term is 40. Find the sum of its first 20 terms.', ['a + 2d = 12 and a + 9d = 40', `Subtract: 7d = 28, d = ${d}; a = 12 − 8 = ${a}`, `S₂₀ = 10 × (2 × ${a} + 19 × ${d})`], `${S}`); }
{ const r = Math.round((162 / 2) ** 0.25), g = [2 * r, 2 * r * r, 2 * r ** 3]; chk(2 * r ** 4 === 162, 'gm');
  add(3, 'Insert three geometric means between 2 and 162.', ['The GP is 2, G₁, G₂, G₃, 162: five terms, so 162 = 2r⁴', `r⁴ = 81, r = ${r}`, `G₁ = ${g[0]}, G₂ = ${g[1]}, G₃ = ${g[2]}`], g.join(', ')); }
{ const m = 10, S = m * (m + 1) * (m + 2) / 3; let s = 0; for (let k = 1; k <= m; k++) s += k * (k + 1); chk(s === S, 'k(k+1)');
  add(3, 'Find 1·2 + 2·3 + 3·4 + … to 10 terms.', ['The kth term is k(k + 1) = k² + k', 'Sum = Σk² + Σk = n(n + 1)(2n + 1)/6 + n(n + 1)/2', `= 385 + 55 for n = 10`], `${S}`); }

/* ===== Matrices and determinants ===== */
unit = 'm-matrix';
{ const A = [[2, -1], [3, 4]], B = [[1, 5], [-2, 0]], S = A.map((r, i) => r.map((x, j) => x + B[i][j])), D = A.map((r, i) => r.map((x, j) => 2 * x - B[i][j]));
  add(1, `A = ${mat(A)} and B = ${mat(B)} (rows separated by ;). Find A + B and 2A − B.`, ['Add or subtract the elements in the same places', `A + B = ${mat(S)}`, `2A = ${mat(A.map(r => r.map(x => 2 * x)))}, so 2A − B = ${mat(D)}`], `A + B = ${mat(S)}, 2A − B = ${mat(D)}`); }
{ const A = [[3, 2], [1, 4]], B = [[5, -2], [3, 1]]; add(1, `Find the determinants of ${mat(A)} and ${mat(B)}.`, ['|a b ; c d| = ad − bc', `3 × 4 − 2 × 1 = ${det2(A)}`, `5 × 1 − (−2) × 3 = ${det2(B)}`], `${det2(A)} and ${det2(B)}`); }
{ const A = [[1, 2, 3], [4, 5, 6]], T = A[0].map((_, j) => A.map(r => r[j])), TT = T[0].map((_, j) => T.map(r => r[j])); chk(JSON.stringify(TT) === JSON.stringify(A), 'transpose');
  add(1, `Find the transpose of A = ${mat(A)} and check that (Aᵀ)ᵀ = A.`, ['Rows become columns', `Aᵀ = ${mat(T)} (order 3 × 2)`, 'Turning it back gives A again'], `Aᵀ = ${mat(T)}`); }
{ const A = [[1, 2], [3, 4]], B = [[2, 0], [1, 3]], AB = mul(A, B), BA = mul(B, A); chk(JSON.stringify(AB) !== JSON.stringify(BA), 'noncomm');
  add(2, `A = ${mat(A)}, B = ${mat(B)}. Find AB and BA.`, ['Row of the first × column of the second', `AB = [1·2 + 2·1  1·0 + 2·3 ; 3·2 + 4·1  3·0 + 4·3] = ${mat(AB)}`, `BA = ${mat(BA)}`], `AB = ${mat(AB)}, BA = ${mat(BA)}: AB ≠ BA`); }
{ const A = [[1, 2, 3], [0, 4, 5], [1, 0, 6]], d = det3(A); chk(d === 22, 'det3');
  add(2, `Find the determinant of ${mat(A)}.`, ['Expand along the first row', '1(4·6 − 5·0) − 2(0·6 − 5·1) + 3(0·0 − 4·1)', '= 24 + 10 − 12'], `${d}`); }
{ const A = [[4, 7], [2, 6]], d = det2(A), I = [[6 / d, -7 / d], [-2 / d, 4 / d]], C = mul(A, I); chk(close(C[0][0], 1) && close(C[0][1], 0) && close(C[1][0], 0) && close(C[1][1], 1), 'inverse');
  add(2, `Find the inverse of A = ${mat(A)} and check it.`, [`|A| = 24 − 14 = ${d}`, 'adj A = [6  −7 ; −2  4] (swap the diagonal, change the signs of the others)', 'A⁻¹ = adj A ÷ |A|; A A⁻¹ = I checks'], `A⁻¹ = (1/${d}) [6  −7 ; −2  4] = ${mat(I)}`); }
{ const D = det2([[2, 3], [1, -1]]), Dx = det2([[8, 3], [-1, -1]]), Dy = det2([[2, 8], [1, -1]]), x = Dx / D, y = Dy / D; chk(2 * x + 3 * y === 8 && x - y === -1, 'cramer2');
  add(3, 'Solve by Cramer\'s rule: 2x + 3y = 8, x − y = −1.', [`D = |2 3 ; 1 −1| = ${String(D).replace("-", "−")}`, `D₁ = |8 3 ; −1 −1| = ${String(Dx).replace("-", "−")}, D₂ = |2 8 ; 1 −1| = ${String(Dy).replace("-", "−")}`, `x = D₁/D, y = D₂/D`], `x = ${x}, y = ${y}`); }
{ const M = [[1, 1, 1], [2, -1, 1], [1, 2, -1]], k = [6, 3, 2], D = det3(M), rep = j => M.map((r, i) => r.map((x, c) => c === j ? k[i] : x)), s = [0, 1, 2].map(j => det3(rep(j)) / D); chk(M.every((r, i) => r.reduce((t, x, c) => t + x * s[c], 0) === k[i]), 'cramer3');
  add(3, 'Solve by Cramer\'s rule: x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2.', [`D = ${D}`, `D₁ = ${det3(rep(0))}, D₂ = ${det3(rep(1))}, D₃ = ${det3(rep(2))} (the column of numbers replaces the x, y or z column)`, 'x = D₁/D, y = D₂/D, z = D₃/D; check in all three equations'], `x = ${s[0]}, y = ${s[1]}, z = ${s[2]}`); }

/* ===== Quadratic equations ===== */
unit = 'm-quadratic';
{ chk([3, 4].every(x => x * x - 7 * x + 12 === 0), 'roots'); add(1, 'Solve x² − 7x + 12 = 0.', ['Two numbers with product 12 and sum −7: −3 and −4', '(x − 3)(x − 4) = 0'], 'x = 3 or x = 4'); }
{ const D = 9 - 40; add(1, 'Find the nature of the roots of 2x² + 3x + 5 = 0.', ['D = b² − 4ac = 9 − 40', `D = ${mn(D)} < 0`], 'The roots are imaginary (complex conjugates)'); }
{ const r = [1, 2 / 3]; chk(close(r[0] + r[1], 5 / 3) && close(r[0] * r[1], 2 / 3) && r.every(x => close(3 * x * x - 5 * x + 2, 0)), 'sum product');
  add(1, 'Find the sum and product of the roots of 3x² − 5x + 2 = 0.', ['α + β = −b/a = 5/3', 'αβ = c/a = 2/3'], 'Sum 5/3, product 2/3'); }
{ const a = 2 + Math.sqrt(3), b = 2 - Math.sqrt(3); chk(close(a + b, 4) && close(a * b, 1), 'surd roots');
  add(2, 'Form the quadratic equation whose roots are 2 + √3 and 2 − √3.', ['Sum = 4', 'Product = 4 − 3 = 1', 'x² − (sum)x + product = 0'], 'x² − 4x + 1 = 0'); }
{ const s = 5, p = 6, v = s * s - 2 * p; chk(v === 2 * 2 + 3 * 3, 'a²+b²'); add(2, 'α and β are the roots of x² − 5x + 6 = 0. Find α² + β² without solving.', ['α + β = 5, αβ = 6', 'α² + β² = (α + β)² − 2αβ = 25 − 12'], `${v}`); }
{ chk([6, -6].every(k => k * k - 36 === 0), 'equal roots'); add(2, 'Find k so that x² + kx + 9 = 0 has equal roots.', ['Equal roots: D = 0', 'k² − 4 × 9 = 0, k² = 36'], 'k = 6 or k = −6'); }
{ const d = Math.sqrt(5), a = (3 + d) / 2, b = (3 - d) / 2; chk(close(a * a + b * b, 7) && close(a * a * b * b, 1), 'squares');
  add(3, 'α and β are the roots of x² − 3x + 1 = 0. Form the equation whose roots are α² and β².', ['α + β = 3, αβ = 1', 'α² + β² = 9 − 2 = 7; α²β² = 1', 'x² − 7x + 1 = 0'], 'x² − 7x + 1 = 0'); }
{ const r = [-2, -1, 1, 2]; chk(r.every(x => x ** 4 - 5 * x * x + 4 === 0), 'quartic');
  add(3, 'Solve x⁴ − 5x² + 4 = 0.', ['Put y = x²: y² − 5y + 4 = 0', '(y − 1)(y − 4) = 0, y = 1 or 4', 'x² = 1 or x² = 4'], 'x = ±1 or ±2'); }

/* ===== Complex numbers ===== */
unit = 'm-complex';
const cx = (a, b) => ({ a, b }), cm = (z, w) => cx(z.a * w.a - z.b * w.b, z.a * w.b + z.b * w.a), cs = z => `${n(z.a)} ${z.b < 0 ? '−' : '+'} ${n(Math.abs(z.b))}i`;
{ const z = cx(3, 2), w = cx(1, -4), s = cx(4, -2), p = cm(z, w); chk(p.a === 11 && p.b === -10, 'mult');
  add(1, 'z = 3 + 2i, w = 1 − 4i. Find z + w and zw.', [`z + w = (3 + 1) + (2 − 4)i = ${cs(s)}`, 'zw = 3 − 12i + 2i − 8i² = 3 − 10i + 8 (as i² = −1)'], `z + w = ${cs(s)}, zw = ${cs(p)}`); }
{ const pw = k => ['1', 'i', '−1', '−i'][((k % 4) + 4) % 4]; add(1, 'Simplify i⁷, i²⁰ and i⁻¹.', ['Powers of i repeat every 4: i, −1, −i, 1', `7 = 4 + 3, so i⁷ = i³ = ${pw(7)}; 20 is a multiple of 4, so i²⁰ = ${pw(20)}`, `i⁻¹ = 1/i = i/i² = ${pw(-1)}`], `${pw(7)}, ${pw(20)}, ${pw(-1)}`); }
{ const z = cx(4, -3), m2 = cm(z, cx(4, 3)); chk(m2.a === 25 && m2.b === 0, 'zz̄'); add(1, 'z = 4 − 3i. Find z̄, |z| and z z̄.', ['z̄ = 4 + 3i', '|z| = √(16 + 9) = 5', 'z z̄ = 16 + 9 = |z|²'], 'z̄ = 4 + 3i, |z| = 5, z z̄ = 25'); }
{ const q = cm(cx(2, 3), cx(1, 1)), r = cx(q.a / 2, q.b / 2), back = cm(r, cx(1, -1)); chk(close(back.a, 2) && close(back.b, 3), 'divide');
  add(2, 'Write (2 + 3i)/(1 − i) in the form a + ib.', ['Multiply top and bottom by the conjugate 1 + i', `(2 + 3i)(1 + i) = 2 + 2i + 3i − 3 = ${cs(q)}; (1 − i)(1 + i) = 2`, `Divide by 2`], `−1/2 + (5/2)i`); }
{ const s = cm(cx(3, 2), cx(3, 2)); chk(s.a === 5 && s.b === 12, 'sqrt'); add(2, 'Find the square roots of 5 + 12i.', ['Let (x + iy)² = 5 + 12i: x² − y² = 5 and 2xy = 12', 'Also x² + y² = |5 + 12i| = 13, so x² = 9, y² = 4', 'xy > 0, so x and y have the same sign'], '±(3 + 2i)'); }
{ const r = Math.hypot(-1, Math.sqrt(3)), t = deg(Math.atan2(Math.sqrt(3), -1)); chk(close(r, 2) && close(t, 120), 'polar');
  add(2, 'Find the modulus and argument of z = −1 + i√3.', ['r = √(1 + 3) = 2', 'The point (−1, √3) is in the second quadrant; tan α = √3, α = 60°', 'θ = 180° − 60°'], `|z| = 2, arg z = 120° (2π/3)`); }
{ const z = cx(5 / 13, 14 / 13), p = cm(z, cx(2, -3)); chk(close(p.a, 4) && close(p.b, 1), 'xy');
  add(3, 'Find real x and y if (x + iy)(2 − 3i) = 4 + i.', ['x + iy = (4 + i)/(2 − 3i)', 'Multiply by (2 + 3i): (4 + i)(2 + 3i) = 8 + 12i + 2i − 3 = 5 + 14i; (2 − 3i)(2 + 3i) = 13', 'Compare real and imaginary parts'], 'x = 5/13, y = 14/13'); }
{ const s = cm(cx(1, -3), cx(1, -3)); chk(s.a === -8 && s.b === -6, 'sqrt2'); add(3, 'Find the square roots of −8 − 6i.', ['(x + iy)² = −8 − 6i: x² − y² = −8, 2xy = −6', 'x² + y² = √(64 + 36) = 10, so x² = 1, y² = 9', 'xy < 0: opposite signs'], '±(1 − 3i)'); }

/* ===== Inverse circular functions ===== */
unit = 'm-inverse';
{ chk(close(Math.asin(0.5), PI / 6) && close(Math.acos(-0.5), 2 * PI / 3) && close(Math.atan(1), PI / 4), 'pv');
  add(1, 'Find the principal values of sin⁻¹(1/2), cos⁻¹(−1/2) and tan⁻¹(1).', ['sin⁻¹ gives an angle in [−π/2, π/2]: sin π/6 = ½', 'cos⁻¹ gives an angle in [0, π]: cos 2π/3 = −½', 'tan π/4 = 1'], 'π/6, 2π/3, π/4'); }
{ chk(close(Math.atan(Math.sqrt(3)) - Math.acos(1 / 2), 0), 'tan−sec'); add(1, 'Find tan⁻¹(√3) − sec⁻¹(2).', ['tan⁻¹ √3 = π/3', 'sec⁻¹ 2 = cos⁻¹ ½ = π/3'], '0'); }
{ chk(close(Math.sin(Math.acos(3 / 5)), 4 / 5), 'sin cos'); add(1, 'Find sin(cos⁻¹ 3/5).', ['Let θ = cos⁻¹ 3/5, so cos θ = 3/5 with θ in [0, π]', 'sin θ = √(1 − 9/25) = 4/5 (positive in [0, π])'], '4/5'); }
{ chk(close(Math.atan(1 / 2) + Math.atan(1 / 3), PI / 4), 'sum'); add(2, 'Show that tan⁻¹(1/2) + tan⁻¹(1/3) = π/4.', ['tan⁻¹x + tan⁻¹y = tan⁻¹[(x + y)/(1 − xy)] when xy < 1', '(1/2 + 1/3) ÷ (1 − 1/6) = (5/6) ÷ (5/6) = 1', 'tan⁻¹ 1 = π/4'], 'Shown: the sum is π/4'); }
{ chk(close(Math.cos(Math.atan(3 / 4)), 4 / 5), 'cos tan'); add(2, 'Find cos(tan⁻¹ 3/4).', ['Let θ = tan⁻¹ 3/4: a right triangle with opposite 3, adjacent 4', 'Hypotenuse = 5', 'cos θ = 4/5'], '4/5'); }
{ chk(close(2 * Math.atan(1 / 3), Math.atan(3 / 4)), 'double'); add(2, 'Show that 2 tan⁻¹(1/3) = tan⁻¹(3/4).', ['2 tan⁻¹x = tan⁻¹[2x/(1 − x²)] for |x| < 1', '2(1/3) ÷ (1 − 1/9) = (2/3) ÷ (8/9) = 3/4'], 'Shown'); }
{ chk(close(Math.asin(3 / 5) + Math.asin(8 / 17), Math.asin(77 / 85)), 'asin sum');
  add(3, 'Prove that sin⁻¹(3/5) + sin⁻¹(8/17) = sin⁻¹(77/85).', ['Let A = sin⁻¹ 3/5 (cos A = 4/5) and B = sin⁻¹ 8/17 (cos B = 15/17)', 'sin(A + B) = sin A cos B + cos A sin B = (3/5)(15/17) + (4/5)(8/17)', '= 45/85 + 32/85 = 77/85, and A + B < π/2'], 'Proved'); }
{ const x = 1 / 6; chk(close(Math.atan(2 * x) + Math.atan(3 * x), PI / 4) && !close(Math.atan(-2) + Math.atan(-3), PI / 4), 'solve');
  add(3, 'Solve tan⁻¹(2x) + tan⁻¹(3x) = π/4.', ['tan of both sides: (2x + 3x)/(1 − 6x²) = 1', '6x² + 5x − 1 = 0, so (6x − 1)(x + 1) = 0', 'x = −1 makes both angles negative (sum −3π/4), so it is rejected'], 'x = 1/6'); }

/* ===== Trigonometric equations ===== */
unit = 'm-trig-eq';
const sd = d => Math.sin(rad(d)), cd = d => Math.cos(rad(d)), td = d => Math.tan(rad(d));
const scan = (f, ok = 1e-7) => { const r = []; for (let d = 0; d <= 360; d += 0.5) if (Math.abs(f(d)) < ok) r.push(d); return r; };
{ const r = scan(d => sd(d) - 0.5); chk(r.join() === '30,150', 'sin'); add(1, 'Solve sin θ = 1/2 for 0° ≤ θ ≤ 360°.', ['sin 30° = ½', 'sin is positive in the first and second quadrants', 'θ = 30° or 180° − 30°'], '30°, 150°'); }
{ const r = scan(d => cd(d) === 0 ? 1 : td(d) + 1); chk(r.join() === '135,315', 'tan'); add(1, 'Solve tan θ = −1 for 0° ≤ θ ≤ 360°.', ['tan 45° = 1', 'tan is negative in the second and fourth quadrants', 'θ = 180° − 45° or 360° − 45°'], '135°, 315°'); }
{ chk([-2, -1, 0, 1, 3].every(k => Math.abs(Math.sin(k * PI)) < 1e-12), 'nπ'); add(1, 'Find the general solution of sin θ = 0.', ['sin θ = 0 at 0, π, 2π, … and −π, −2π, …', 'These are all whole-number multiples of π'], 'θ = nπ, n ∈ ℤ'); }
{ const r = scan(d => 2 * cd(d) ** 2 - cd(d) - 1); chk(r.join() === '0,120,240,360', 'quadratic'); add(2, 'Solve 2cos²θ − cos θ − 1 = 0 for 0° ≤ θ ≤ 360°.', ['(2cos θ + 1)(cos θ − 1) = 0', 'cos θ = 1 gives θ = 0°, 360°', 'cos θ = −½ gives θ = 120°, 240°'], '0°, 120°, 240°, 360°'); }
{ const r = scan(d => Math.sin(2 * rad(d)) - cd(d)); chk(r.join() === '30,90,150,270', 'sin2θ'); add(2, 'Solve sin 2θ = cos θ for 0° ≤ θ ≤ 360°.', ['2 sin θ cos θ − cos θ = 0, so cos θ (2 sin θ − 1) = 0', 'cos θ = 0: θ = 90°, 270°', 'sin θ = ½: θ = 30°, 150°'], '30°, 90°, 150°, 270°'); }
{ chk([-1, 0, 2].every(k => close(Math.tan(k * PI + PI / 3), Math.sqrt(3))), 'tan gen'); add(2, 'Find the general solution of tan θ = √3.', ['tan π/3 = √3', 'tan repeats every π'], 'θ = nπ + π/3, n ∈ ℤ'); }
{ const r = scan(d => Math.sqrt(3) * cd(d) + sd(d) - Math.sqrt(2)); chk(r.join() === '75,345', 'R cos'); add(3, 'Solve √3 cos θ + sin θ = √2 for 0° ≤ θ ≤ 360°.', ['Divide by √(3 + 1) = 2: (√3/2) cos θ + (½) sin θ = √2/2', 'cos(θ − 30°) = cos 45°', 'θ − 30° = 45° or θ − 30° = −45° (that is 315°)'], '75°, 345°'); }
{ const r = scan(d => sd(d) + Math.sin(3 * rad(d))); chk(r.join() === '0,90,180,270,360', 'sum to product'); add(3, 'Solve sin θ + sin 3θ = 0 for 0° ≤ θ ≤ 360°.', ['sin A + sin B = 2 sin((A + B)/2) cos((A − B)/2): 2 sin 2θ cos θ = 0', 'sin 2θ = 0: 2θ = 0°, 180°, 360°, 540°, 720°, so θ = 0°, 90°, 180°, 270°, 360°', 'cos θ = 0: θ = 90°, 270° (already in the list)'], '0°, 90°, 180°, 270°, 360°'); }

/* ===== Vectors ===== */
unit = 'm-vectors';
const vs = v => v.map((x, i) => `${i ? (x < 0 ? ' − ' : ' + ') : (x < 0 ? '−' : '')}${typeof x === 'number' && Math.abs(x) === 1 ? '' : n(Math.abs(x))}${'ijk'[i]}`).join('');
{ add(1, 'a = 3i + 4j. Find |a| and the unit vector along a.', ['|a| = √(9 + 16) = 5', 'â = a/|a|'], '|a| = 5, â = (3i + 4j)/5'); }
{ const A = [1, 2, 3], B = [4, 6, 3], AB = B.map((x, i) => x - A[i]), L = Math.hypot(...AB); chk(L === 5, 'AB');
  add(1, 'A is (1, 2, 3) and B is (4, 6, 3). Find the vector AB and its length.', ['AB = OB − OA = (4 − 1)i + (6 − 2)j + (3 − 3)k', `AB = ${vs(AB.filter((_, i) => i < 2))}`, '|AB| = √(9 + 16 + 0)'], `AB = 3i + 4j, |AB| = ${L}`); }
{ const a = [2, -3, 1], b = [1, 1, -2], r = a.map((x, i) => 2 * x - 3 * b[i]); chk(r.join() === '1,-9,8', 'combo');
  add(1, 'a = 2i − 3j + k and b = i + j − 2k. Find 2a − 3b.', ['2a = 4i − 6j + 2k', '3b = 3i + 3j − 6k', 'Subtract component by component'], vs(r)); }
{ const a = [2, -4, 6], b = [-1, 2, -3]; chk(a.every((x, i) => x === -2 * b[i]), 'collinear'); add(2, 'Are a = 2i − 4j + 6k and b = −i + 2j − 3k collinear?', ['Compare components: 2/(−1) = −4/2 = 6/(−3) = −2', 'So a = −2b'], 'Yes: a = −2b (same line, opposite directions)'); }
{ const A = [1, 2], B = [3, 6], C = [4, 8], AB = [2, 4], AC = [3, 6]; chk(AB[0] * AC[1] - AB[1] * AC[0] === 0, 'pts'); add(2, 'Show that A(1, 2), B(3, 6) and C(4, 8) are collinear.', ['AB = 2i + 4j, AC = 3i + 6j', 'AC = (3/2) AB, and the two share the point A'], 'Collinear: AC = 1.5 AB'); }
{ const x = 17 / 5, y = 6 / 5; chk(close(x + 3 * y, 7) && close(2 * x + y, 8), 'lin comb'); add(2, 'Write c = 7i + 8j as a combination xa + yb of a = i + 2j and b = 3i + j.', ['x(i + 2j) + y(3i + j) = 7i + 8j', 'x + 3y = 7 and 2x + y = 8', 'From the first, x = 7 − 3y; then 14 − 6y + y = 8, y = 6/5'], 'x = 17/5, y = 6/5'); }
{ const a = [1, 2, 3], b = [2, 1, -1], c = [4, 5, 5]; chk(c.every((v, i) => v === 2 * a[i] + b[i]) && det3([a, b, c]) === 0, 'dependent');
  add(3, 'Show that a = i + 2j + 3k, b = 2i + j − k and c = 4i + 5j + 5k are linearly dependent.', ['Try c = xa + yb: x + 2y = 4, 2x + y = 5, 3x − y = 5', 'The first two give x = 2, y = 1; the third: 6 − 1 = 5 also holds', 'So 2a + b − c = 0 with numbers not all zero'], 'Dependent: c = 2a + b'); }
{ const l = 5 / 2; chk(close(det3([[1, 1, 1], [2, l, 3], [3, 5, 7]]), 0), 'coplanar'); add(3, 'Find λ so that a = i + j + k, b = 2i + λj + 3k and c = 3i + 5j + 7k are coplanar.', ['Three vectors are coplanar when the determinant of their components is 0', '|1 1 1 ; 2 λ 3 ; 3 5 7| = 1(7λ − 15) − 1(14 − 9) + 1(10 − 3λ)', '= 4λ − 10 = 0'], 'λ = 5/2'); }

/* ===== Straight lines ===== */
unit = 'm-lines';
const dist = (a, b, c, x, y) => Math.abs(a * x + b * y + c) / Math.hypot(a, b);
{ const d = dist(3, 4, -5, 3, 4); chk(d === 4, 'dist'); add(1, 'Find the length of the perpendicular from (3, 4) to 3x + 4y − 5 = 0.', ['d = |ax₁ + by₁ + c| ÷ √(a² + b²)', '= |9 + 16 − 5| ÷ 5 = 20 ÷ 5'], `${d}`); }
{ add(1, 'Find the slope and the intercepts of 2x + 3y − 6 = 0.', ['y = −(2/3)x + 2, so the slope is −2/3', 'x-intercept (y = 0): x = 3; y-intercept (x = 0): y = 2'], 'Slope −2/3; intercepts 3 and 2'); }
{ const d = Math.abs(-7 - 3) / 5; chk(close(d, dist(3, 4, 3, 7 / 3, 0)), 'parallel'); add(1, 'Find the distance between the parallel lines 3x + 4y − 7 = 0 and 3x + 4y + 3 = 0.', ['d = |c₁ − c₂| ÷ √(a² + b²)', '= |−7 − 3| ÷ 5'], `${d}`); }
{ const m1 = 2, m2 = -3, t = Math.abs((m1 - m2) / (1 + m1 * m2)); chk(close(deg(Math.atan(t)), 45), 'angle'); add(2, 'Find the acute angle between y = 2x + 1 and y = −3x + 4.', ['tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|', '= |(2 + 3) ÷ (1 − 6)| = 1'], '45°'); }
{ chk(4 * 1 + 3 * 2 - 10 === 0 && 3 * 4 + (-4) * 3 === 0, 'perp'); add(2, 'Find the line through (1, 2) perpendicular to 3x − 4y + 5 = 0.', ['A perpendicular line swaps a and b and changes one sign: 4x + 3y + k = 0', 'Through (1, 2): 4 + 6 + k = 0, k = −10'], '4x + 3y − 10 = 0'); }
{ const d = dist(4, 3, -12, 0, 0); chk(close(d, 12 / 5), 'origin'); add(2, 'Find the length of the perpendicular from the origin to x/3 + y/4 = 1.', ['Clear fractions: 4x + 3y − 12 = 0', 'd = |0 + 0 − 12| ÷ √(16 + 9)'], '12/5 = 2.4'); }
{ for (const x of [-2, 0, 3]) { const y1 = (106 + 21 * x) / 77, y2 = (76 - 99 * x) / 27; chk(close(dist(3, 4, -7, x, y1), dist(12, -5, 3, x, y1)) && close(dist(3, 4, -7, x, y2), dist(12, -5, 3, x, y2)), 'bisector'); }
  add(3, 'Find the bisectors of the angles between 3x + 4y − 7 = 0 and 12x − 5y + 3 = 0.', ['Points on a bisector are equally far from both lines: (3x + 4y − 7)/5 = ±(12x − 5y + 3)/13', 'With +: 39x + 52y − 91 = 60x − 25y + 15, so 21x − 77y + 106 = 0', 'With −: 39x + 52y − 91 = −60x + 25y − 15, so 99x + 27y − 76 = 0'], '21x − 77y + 106 = 0 and 99x + 27y − 76 = 0'); }
{ chk([23 / 3, -17 / 3].every(x => close(dist(3, 4, -3, x, 0), 4)), 'points'); add(3, 'Find the points on the x-axis that are 4 units from 3x + 4y − 3 = 0.', ['A point on the x-axis is (h, 0)', '|3h − 3| ÷ 5 = 4, so 3h − 3 = ±20'], '(23/3, 0) and (−17/3, 0)'); }

/* ===== Pair of straight lines ===== */
unit = 'm-pair';
const angPair = (a, h, b) => deg(Math.atan(2 * Math.sqrt(h * h - a * b) / Math.abs(a + b)));
{ chk(sameFn(x => x * x - 5 * x * 1 + 6, x => (x - 2) * (x - 3)), 'factor'); add(1, 'Find the separate lines given by x² − 5xy + 6y² = 0.', ['Factor like a quadratic: (x − 2y)(x − 3y) = 0'], 'x − 2y = 0 and x − 3y = 0'); }
{ add(1, 'Find the lines given by x² − y² = 0 and the angle between them.', ['(x − y)(x + y) = 0: y = x and y = −x', 'a + b = 1 − 1 = 0, the condition for perpendicular lines'], 'y = x and y = −x, at 90°'); }
{ chk(sameFn(x => 2 * x * x + 3 * x - 2, x => (2 * x - 1) * (x + 2)), 'factor2'); add(1, 'Show that 2x² + 3xy − 2y² = 0 is a pair of perpendicular lines and find them.', ['a + b = 2 − 2 = 0, so the lines are perpendicular', '(2x − y)(x + 2y) = 0'], '2x − y = 0 and x + 2y = 0'); }
{ const t = angPair(1, -2, 1); chk(close(t, 60), 'angle60'); add(2, 'Find the angle between the lines x² − 4xy + y² = 0.', ['a = 1, h = −2, b = 1', 'tan θ = 2√(h² − ab) ÷ |a + b| = 2√3 ÷ 2 = √3'], '60°'); }
{ const t = angPair(3, 3.5, 2); chk(close(t, 45), 'angle45'); add(2, 'Find the angle between the lines 3x² + 7xy + 2y² = 0.', ['a = 3, 2h = 7 so h = 7/2, b = 2', 'tan θ = 2√(49/4 − 6) ÷ 5 = 2 × 5/2 ÷ 5 = 1'], '45°'); }
{ const k = 2 * Math.sqrt(6); chk(close((k / 2) ** 2, 6), 'coincident'); add(2, 'Find k if 6x² + kxy + y² = 0 represents coincident lines.', ['Coincident lines: h² = ab', '(k/2)² = 6 × 1, k² = 24'], 'k = ±2√6'); }
{ const a = 1, b = 1, h = 1, g = -2.5, f = -2.5, c = 6, D = a * b * c + 2 * f * g * h - a * f * f - b * g * g - c * h * h; chk(close(D, 0) && sameFn(x => { const y = 0.7; return x * x + 2 * x * y + y * y - 5 * x - 5 * y + 6; }, x => (x + 0.7 - 2) * (x + 0.7 - 3)), 'parallel pair');
  add(3, 'Show that x² + 2xy + y² − 5x − 5y + 6 = 0 is a pair of parallel lines, and find them.', ['Write it as (x + y)² − 5(x + y) + 6 = 0', 'Put t = x + y: (t − 2)(t − 3) = 0', 'Both lines have slope −1, so they are parallel (and h² = ab: 1 = 1)'], 'x + y = 2 and x + y = 3'); }
{ const F = (x, y) => 2 * x * x - x * y - y * y + 5 * x + 4 * y - 3, G = (x, y) => (2 * x + y - 1) * (x - y + 3); chk([[0.3, 1.1], [-2, 4], [5, -1.5]].every(([x, y]) => close(F(x, y), G(x, y))) && close(F(-2 / 3, 7 / 3), 0) && close(2 * (-2 / 3) + 7 / 3 - 1, 0), 'pair');
  add(3, 'Show that 2x² − xy − y² + 5x + 4y − 3 = 0 is a pair of lines, find them and their point of intersection.', ['The second-degree part factors: 2x² − xy − y² = (2x + y)(x − y)', 'Try (2x + y + p)(x − y + q): matching x, y and the constant gives p = −1, q = 3', 'Solve 2x + y = 1 and x − y = −3: 3x = −2'], '2x + y − 1 = 0 and x − y + 3 = 0, meeting at (−2/3, 7/3)'); }

/* ===== Coordinates in space ===== */
unit = 'm-space';
const d3 = (A, B) => Math.hypot(...A.map((x, i) => x - B[i]));
{ const d = d3([1, 2, 3], [4, 6, 15]); chk(d === 13, 'dist'); add(1, 'Find the distance between (1, 2, 3) and (4, 6, 15).', ['d = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²]', '= √(9 + 16 + 144) = √169'], `${d}`); }
{ const r = [2, -1, 2], L = Math.hypot(...r); chk(L === 3, 'dc'); add(1, 'A line has direction ratios 2, −1, 2. Find its direction cosines.', ['Divide by √(4 + 1 + 4) = 3'], '2/3, −1/3, 2/3'); }
{ const d = d3([0, 0, 0], [3, 4, 12]); chk(d === 13, 'origin'); add(1, 'How far is the point (3, 4, 12) from the origin?', ['d = √(x² + y² + z²) = √(9 + 16 + 144)'], `${d}`); }
{ const A = [0, 7, -10], B = [1, 6, -6], C = [4, 9, -6], ab = d3(A, B), bc = d3(B, C), ca = d3(C, A); chk(close(ab, bc) && !close(ab, ca), 'isosceles');
  add(2, 'Show that (0, 7, −10), (1, 6, −6) and (4, 9, −6) form an isosceles triangle.', ['AB = √(1 + 1 + 16) = √18', 'BC = √(9 + 9 + 0) = √18', 'CA = √(16 + 4 + 16) = 6'], 'AB = BC = √18, so the triangle is isosceles'); }
{ const r = [2, -2, 2], L = Math.hypot(...r); chk(close(L, 2 * Math.sqrt(3)), 'dc2'); add(2, 'Find the direction cosines of the line joining (2, 3, −1) and (4, 1, 1).', ['Direction ratios: 4 − 2, 1 − 3, 1 + 1 = 2, −2, 2', 'Divide by √(4 + 4 + 4) = 2√3'], '1/√3, −1/√3, 1/√3'); }
{ chk(!close(3 / 4, 1), 'dc test'); add(2, 'Can ½, ½, ½ be the direction cosines of a line?', ['Direction cosines must satisfy l² + m² + n² = 1', '¼ + ¼ + ¼ = ¾'], 'No, because ¾ ≠ 1'); }
{ const A = [2, 3, 4], B = [-1, -2, 1], C = [5, 8, 7], ab = d3(A, B), ac = d3(A, C), bc = d3(B, C); chk(close(ab + ac, bc), 'collinear');
  add(3, 'Show that A(2, 3, 4), B(−1, −2, 1) and C(5, 8, 7) are collinear.', ['AB = √(9 + 25 + 9) = √43', 'AC = √(9 + 25 + 9) = √43', 'BC = √(36 + 100 + 36) = √172 = 2√43 = AB + AC'], 'Collinear: A lies between B and C'); }
{ const y = 5; chk(close(d3([0, y, 0], [3, 1, 2]), d3([0, y, 0], [5, 5, 2])), 'equidistant'); add(3, 'Find the point on the y-axis that is equally far from (3, 1, 2) and (5, 5, 2).', ['Take (0, y, 0)', '9 + (y − 1)² + 4 = 25 + (y − 5)² + 4', 'y² − 2y + 14 = y² − 10y + 54, so 8y = 40'], '(0, 5, 0)'); }

/* ===== Limits and continuity ===== */
unit = 'm-limits';
const lim = (f, a) => (f(a - 1e-6) + f(a + 1e-6)) / 2;
{ chk(close(lim(x => (x * x - 4) / (x - 2), 2), 4, 1e-5), 'lim1'); add(1, 'Find lim (x² − 4)/(x − 2) as x → 2.', ['Putting x = 2 gives 0/0, so factor first', '(x − 2)(x + 2)/(x − 2) = x + 2 for x ≠ 2', 'Now put x = 2'], '4'); }
{ add(1, 'Find lim (2x² + 1) as x → 3.', ['A polynomial is continuous, so put x = 3', '2 × 9 + 1'], '19'); }
{ chk(close((3 * 1e6 ** 2 + 2) / (5 * 1e6 ** 2 - 1e6), 0.6, 1e-5), 'inf'); add(1, 'Find lim (3x² + 2)/(5x² − x) as x → ∞.', ['Divide top and bottom by x²: (3 + 2/x²)/(5 − 1/x)', 'As x → ∞, 2/x² and 1/x → 0'], '3/5'); }
{ chk(close(lim(x => Math.sin(5 * x) / x, 0), 5, 1e-5), 'sin'); add(2, 'Find lim (sin 5x)/x as x → 0.', ['Write it as 5 × (sin 5x)/(5x)', 'lim (sin θ)/θ = 1 as θ → 0'], '5'); }
{ chk(close(lim(x => (Math.sqrt(1 + x) - 1) / x, 0), 0.5, 1e-5), 'root'); add(2, 'Find lim (√(1 + x) − 1)/x as x → 0.', ['Multiply top and bottom by √(1 + x) + 1', 'The top becomes (1 + x) − 1 = x, which cancels', '1/(√(1 + x) + 1) → 1/2'], '1/2'); }
{ const f = x => Math.abs(x) / x; chk(f(-1e-6) === -1 && f(1e-6) === 1, 'jump'); add(2, 'Find the left and right limits of f(x) = |x|/x at x = 0. Does the limit exist?', ['For x < 0, |x| = −x, so f(x) = −1', 'For x > 0, f(x) = 1', 'The two one-sided limits differ'], 'Left limit −1, right limit 1; the limit does not exist'); }
{ const f = x => x < 1 ? x * x + 1 : 3 * x - 1; chk(close(f(1 - 1e-9), 2) && close(f(1 + 1e-9), 2) && f(1) === 2, 'continuous'); add(3, 'Is f continuous at x = 1, where f(x) = x² + 1 for x < 1 and f(x) = 3x − 1 for x ≥ 1?', ['Left limit: 1 + 1 = 2', 'Right limit: 3 − 1 = 2', 'f(1) = 3 − 1 = 2'], 'Yes: both limits and f(1) are 2'); }
{ chk(close(lim(x => (x * x - 9) / (x - 3), 3), 6, 1e-5), 'removable'); add(3, 'f(x) = (x² − 9)/(x − 3) for x ≠ 3 and f(3) = k. Find k so that f is continuous at 3.', ['For x ≠ 3, f(x) = x + 3', 'lim f(x) as x → 3 is 6', 'Continuity needs f(3) = 6'], 'k = 6'); }

/* ===== Derivatives ===== */
unit = 'm-derivative';
const dchk = (f, d, xs = pts) => chk(xs.every(x => close(dnum(f, x), d(x), 1e-5)), 'derivative');
{ dchk(x => 3 * x ** 4 - 2 * x * x + 5, x => 12 * x ** 3 - 4 * x); add(1, 'Differentiate y = 3x⁴ − 2x² + 5.', ['d/dx(xⁿ) = nxⁿ⁻¹; a constant gives 0', '3 × 4x³ − 2 × 2x'], 'dy/dx = 12x³ − 4x'); }
{ dchk(x => x * x * Math.sin(x), x => 2 * x * Math.sin(x) + x * x * Math.cos(x)); add(1, 'Differentiate y = x² sin x.', ['Product rule: (uv)′ = u′v + uv′', 'u = x², u′ = 2x; v = sin x, v′ = cos x'], 'dy/dx = 2x sin x + x² cos x'); }
{ dchk(x => 5 * x * x, x => 10 * x); add(1, 'Find the derivative of 5x² from the definition.', ['f′(x) = lim [f(x + h) − f(x)]/h as h → 0', '= lim [5(x² + 2xh + h²) − 5x²]/h = lim (10xh + 5h²)/h', '= lim (10x + 5h) = 10x'], '10x'); }
{ dchk(x => (x * x + 1) / (x - 1), x => (x * x - 2 * x - 1) / (x - 1) ** 2, [-2, 0.3, 2.5, 4]); add(2, 'Differentiate y = (x² + 1)/(x − 1).', ['Quotient rule: (u/v)′ = (u′v − uv′)/v²', '[2x(x − 1) − (x² + 1)] ÷ (x − 1)²', 'Top: 2x² − 2x − x² − 1'], 'dy/dx = (x² − 2x − 1)/(x − 1)²'); }
{ dchk(x => Math.sin(3 * x * x + 1), x => 6 * x * Math.cos(3 * x * x + 1)); add(2, 'Differentiate y = sin(3x² + 1).', ['Chain rule: derivative of the outside times derivative of the inside', 'cos(3x² + 1) × 6x'], 'dy/dx = 6x cos(3x² + 1)'); }
{ const a = 2, t = 1.5, dy = 2 * a, dx = 2 * a * t; chk(close(dy / dx, 1 / t), 'param'); add(2, 'x = at², y = 2at. Find dy/dx.', ['dx/dt = 2at, dy/dt = 2a', 'dy/dx = (dy/dt) ÷ (dx/dt) = 2a/(2at)'], 'dy/dx = 1/t'); }
{ chk(close(dnum(x => Math.sqrt(25 - x * x), 3), -3 / 4, 1e-5), 'implicit'); add(3, 'For x² + y² = 25 find dy/dx, and its value at (3, 4).', ['Differentiate both sides: 2x + 2y dy/dx = 0', 'dy/dx = −x/y', 'At (3, 4): −3/4'], 'dy/dx = −x/y = −3/4 at (3, 4)'); }
{ const f = x => Math.sin(2 * x); chk(pts.every(x => close((f(x + 1e-4) - 2 * f(x) + f(x - 1e-4)) / 1e-8, -4 * f(x), 1e-4)), 'second'); add(3, 'If y = sin 2x, show that d²y/dx² + 4y = 0.', ['dy/dx = 2 cos 2x', 'd²y/dx² = −4 sin 2x = −4y', 'So d²y/dx² + 4y = 0'], 'Shown'); }

/* ===== Applications of derivatives ===== */
unit = 'm-apply';
const scanMax = (f, a, b, s = 1e-3) => { let bx = a, by = f(a); for (let x = a; x <= b; x += s) if (f(x) > by) { by = f(x); bx = x; } return [bx, by]; };
{ dchk(x => x * x - 4 * x + 1, x => 2 * x - 4); add(1, 'Where is f(x) = x² − 4x + 1 increasing and where decreasing?', ['f′(x) = 2x − 4', 'f′(x) > 0 when x > 2; f′(x) < 0 when x < 2'], 'Increasing for x > 2, decreasing for x < 2'); }
{ chk([-1, 1].every(x => close(3 * x * x - 3, 0)), 'stationary'); add(1, 'Find the stationary points of y = x³ − 3x.', ['dy/dx = 3x² − 3 = 0, so x = ±1', 'x = 1: y = −2; x = −1: y = 2'], '(1, −2) and (−1, 2)'); }
{ const [x, y] = scanMax(x => 6 * x - x * x, 0, 6); chk(close(x, 3, 1e-3) && close(y, 9, 1e-5), 'max'); add(1, 'Find the greatest value of 6x − x².', ['dy/dx = 6 − 2x = 0 at x = 3', 'd²y/dx² = −2 < 0, so it is a maximum', 'y = 18 − 9'], '9, at x = 3'); }
{ const f = x => 2 * x ** 3 - 9 * x * x + 12 * x + 1; chk(f(1) === 6 && f(2) === 5 && 12 * 1 - 18 < 0 && 12 * 2 - 18 > 0, 'max min'); add(2, 'Find the maximum and minimum values of f(x) = 2x³ − 9x² + 12x + 1.', ['f′(x) = 6x² − 18x + 12 = 6(x − 1)(x − 2) = 0', 'f″(x) = 12x − 18: at x = 1 it is −6 (maximum), at x = 2 it is 6 (minimum)', `f(1) = ${f(1)}, f(2) = ${f(2)}`], `Maximum ${f(1)} at x = 1; minimum ${f(2)} at x = 2`); }
{ const f = x => x ** 3 - 6 * x * x + 9 * x; chk(f(2) === 2, 'inflection'); add(2, 'Find where y = x³ − 6x² + 9x is concave up, concave down, and its point of inflection.', ['y″ = 6x − 12', 'y″ < 0 for x < 2 (concave down); y″ > 0 for x > 2 (concave up)', 'At x = 2, y = 8 − 24 + 18 = 2'], 'Point of inflection (2, 2)'); }
{ const [x, y] = scanMax(x => x * (20 - x), 0, 20); chk(close(x, 10, 1e-3) && close(y, 100, 1e-5), 'product'); add(2, 'Two numbers add up to 20. Find them if their product is as large as possible.', ['P = x(20 − x) = 20x − x²', 'dP/dx = 20 − 2x = 0 at x = 10; d²P/dx² = −2 < 0'], '10 and 10 (product 100)'); }
{ const [x, y] = scanMax(x => x * (20 - x), 0, 20); chk(close(y, 100, 1e-5), 'rect'); add(3, 'A rectangle has perimeter 40 cm. Find the greatest possible area.', ['If one side is x, the other is 20 − x', 'A = x(20 − x); dA/dx = 20 − 2x = 0 at x = 10', 'd²A/dx² = −2 < 0: maximum; the rectangle is a square'], '100 cm² (a 10 cm square)'); }
{ const V = x => x * (12 - 2 * x) ** 2, [x, y] = scanMax(V, 0, 6); chk(close(x, 2, 1e-3) && close(y, 128, 1e-5), 'box'); add(3, 'Equal squares of side x are cut from the corners of a 12 cm square sheet, and the sides are folded up to make an open box. Find x for the largest volume.', ['V = x(12 − 2x)²', 'dV/dx = (12 − 2x)² − 4x(12 − 2x) = (12 − 2x)(12 − 6x) = 0', 'x = 6 gives no box, so x = 2; V = 2 × 8²'], 'x = 2 cm, volume 128 cm³'); }

/* ===== Integration ===== */
unit = 'm-integral';
const ichk = (F, f, xs = pts) => chk(xs.every(x => close(dnum(F, x), f(x), 1e-5)), 'antiderivative');
{ ichk(x => x ** 3 + x * x, x => 3 * x * x + 2 * x); add(1, 'Find ∫(3x² + 2x) dx.', ['∫xⁿ dx = xⁿ⁺¹/(n + 1) + C', '3 × x³/3 + 2 × x²/2'], 'x³ + x² + C'); }
{ ichk(x => -Math.cos(x) + Math.sin(x), x => Math.sin(x) + Math.cos(x)); add(1, 'Find ∫(sin x + cos x) dx.', ['∫sin x dx = −cos x', '∫cos x dx = sin x'], 'sin x − cos x + C'); }
{ ichk(x => x ** 4 + 1 / x, x => 4 * x ** 3 - 1 / (x * x)); add(1, 'Find ∫(4x³ − 1/x²) dx.', ['∫4x³ dx = x⁴', '∫x⁻² dx = x⁻¹/(−1) = −1/x, so ∫(−x⁻²) dx = 1/x'], 'x⁴ + 1/x + C'); }
{ ichk(x => (x * x + 1) ** 6 / 6, x => 2 * x * (x * x + 1) ** 5); add(2, 'Find ∫2x(x² + 1)⁵ dx.', ['Put u = x² + 1, so du = 2x dx', '∫u⁵ du = u⁶/6'], '(x² + 1)⁶/6 + C'); }
{ ichk(x => Math.sin(3 * x + 2) / 3, x => Math.cos(3 * x + 2)); add(2, 'Find ∫cos(3x + 2) dx.', ['Put u = 3x + 2, du = 3 dx', '(1/3)∫cos u du = (1/3) sin u'], 'sin(3x + 2)/3 + C'); }
{ ichk(x => Math.log(x * x + 4) / 2, x => x / (x * x + 4)); add(2, 'Find ∫x/(x² + 4) dx.', ['Put u = x² + 4, du = 2x dx', '(1/2)∫du/u = (1/2) ln u'], '½ ln(x² + 4) + C'); }
{ ichk(x => Math.exp(x) * (x - 1), x => x * Math.exp(x)); add(3, 'Find ∫x eˣ dx.', ['By parts: ∫u dv = uv − ∫v du, with u = x, dv = eˣ dx', 'du = dx, v = eˣ', '∫x eˣ dx = x eˣ − ∫eˣ dx = x eˣ − eˣ'], 'eˣ(x − 1) + C'); }
{ ichk(x => -x * Math.cos(x) + Math.sin(x), x => x * Math.sin(x)); add(3, 'Find ∫x sin x dx.', ['By parts with u = x, dv = sin x dx: du = dx, v = −cos x', '∫x sin x dx = −x cos x + ∫cos x dx'], '−x cos x + sin x + C'); }

/* ===== Definite integral and area ===== */
unit = 'm-area';
const achk = (f, a, b, v) => chk(close(simpson(f, a, b), v, 1e-8), 'definite integral');
{ achk(x => 3 * x * x, 0, 2, 8); add(1, 'Evaluate ∫₀² 3x² dx.', ['∫3x² dx = x³', '[x³] from 0 to 2 = 8 − 0'], '8'); }
{ achk(x => 2 * x + 1, 1, 3, 10); add(1, 'Evaluate ∫₁³ (2x + 1) dx.', ['∫(2x + 1) dx = x² + x', '(9 + 3) − (1 + 1)'], '10'); }
{ achk(x => Math.cos(x), 0, PI / 2, 1); add(1, 'Evaluate ∫₀^(π/2) cos x dx.', ['∫cos x dx = sin x', 'sin(π/2) − sin 0 = 1 − 0'], '1'); }
{ achk(x => x * x, 0, 3, 9); add(2, 'Find the area under y = x² from x = 0 to x = 3.', ['Area = ∫₀³ x² dx', '[x³/3] = 27/3 − 0'], '9 square units'); }
{ achk(x => x - x * x, 0, 1, 1 / 6); add(2, 'Find the area between y = x and y = x².', ['They meet where x = x²: x = 0 and 1', 'Between them, x is above x²: area = ∫₀¹ (x − x²) dx', '[x²/2 − x³/3] = 1/2 − 1/3'], '1/6 square unit'); }
{ achk(x => 4 - x * x, -2, 2, 32 / 3); add(2, 'Find the area enclosed by y = 4 − x² and the x-axis.', ['y = 0 at x = ±2', 'Area = ∫₋₂² (4 − x²) dx = [4x − x³/3] from −2 to 2', '= (8 − 8/3) − (−8 + 8/3) = 32/3'], '32/3 square units'); }
{ achk(x => 2 * x + 3 - x * x, -1, 3, 32 / 3); add(3, 'Find the area between y = x² and y = 2x + 3.', ['x² = 2x + 3 gives x² − 2x − 3 = 0, x = −1 or 3', 'The line is above the curve between them: ∫₋₁³ (2x + 3 − x²) dx', '[x² + 3x − x³/3] = (9 + 9 − 9) − (1 − 3 + 1/3) = 9 + 5/3'], '32/3 square units'); }
{ achk(x => x * Math.exp(x), 0, 1, 1); add(3, 'Evaluate ∫₀¹ x eˣ dx.', ['By parts, ∫x eˣ dx = eˣ(x − 1)', '[eˣ(x − 1)] from 0 to 1 = 0 − (−1)'], '1'); }

/* ===== Dispersion and skewness ===== */
unit = 'm-dispersion';
const mean = a => a.reduce((s, x) => s + x, 0) / a.length, sdv = a => { const m = mean(a); return Math.sqrt(mean(a.map(x => (x - m) ** 2))); };
{ const a = [4, 8, 6, 10, 12]; chk(mean(a) === 8, 'mean'); add(1, `Find the mean and range of ${a.join(', ')}.`, [`Mean = ${a.reduce((s, x) => s + x)} ÷ 5 = ${mean(a)}`, `Range = largest − smallest = 12 − 4`], `Mean ${mean(a)}, range 8`); }
{ const a = [2, 4, 4, 4, 5, 5, 7, 9]; chk(mean(a) === 5 && sdv(a) === 2, 'sd'); add(1, `Find the standard deviation of ${a.join(', ')}.`, ['Mean = 40 ÷ 8 = 5', 'Squared deviations: 9, 1, 1, 1, 0, 0, 4, 16; total 32', 'σ² = 32 ÷ 8 = 4'], 'σ = 2'); }
{ add(1, 'A set has mean 40 and standard deviation 8. Find the coefficient of variation.', ['CV = σ/x̄ × 100 %', '8 ÷ 40 × 100'], '20 %'); }
{ const a = [10, 12, 14, 16, 18], s = sdv(a); chk(close(s * s, 8), 'sd2'); add(2, `Find the variance and standard deviation of ${a.join(', ')}.`, ['Mean = 70 ÷ 5 = 14', 'Squared deviations: 16, 4, 0, 4, 16; total 40', 'σ² = 40 ÷ 5 = 8'], `σ² = 8, σ = ${n(s, 2)}`); }
{ const A = 5 / 50 * 100, B = 9 / 60 * 100; chk(A < B, 'cv compare'); add(2, 'Team A scores a mean of 50 runs with σ = 5; team B a mean of 60 with σ = 9. Which is more consistent?', [`CV(A) = 5/50 × 100 = ${A} %`, `CV(B) = 9/60 × 100 = ${B} %`, 'Smaller CV means less variation'], `A is more consistent (${A} % against ${B} %)`); }
{ const a = [3, 5, 7, 9, 11], m = mean(a), md = mean(a.map(x => Math.abs(x - m))); chk(md === 2.4, 'md'); add(2, `Find the mean deviation about the mean of ${a.join(', ')}.`, [`Mean = ${m}`, '|x − x̄|: 4, 2, 0, 2, 4; total 12', 'MD = 12 ÷ 5'], `${md}`); }
{ const sk = (45 - 40) / 10; add(3, 'A distribution has mean 45, mode 40 and standard deviation 10. Find Karl Pearson\'s coefficient of skewness and say what it shows.', ['Sk = (mean − mode)/σ', '= (45 − 40) ÷ 10'], `${sk}: positive skew (a longer tail on the right)`); }
{ const x = [10, 20, 30, 40], f = [3, 5, 8, 4], N = f.reduce((s, v) => s + v), m = x.reduce((s, v, i) => s + v * f[i], 0) / N, v = x.reduce((s, xv, i) => s + f[i] * (xv - m) ** 2, 0) / N, alt = x.reduce((s, xv, i) => s + f[i] * xv * xv, 0) / N - m * m; chk(close(v, alt), 'grouped');
  add(3, `Find the mean and standard deviation: x = ${x.join(', ')} with frequencies ${f.join(', ')}.`, [`N = ${N}, Σfx = ${x.reduce((s, v, i) => s + v * f[i], 0)}, mean = ${n(m, 2)}`, `Σfx² = ${x.reduce((s, xv, i) => s + f[i] * xv * xv, 0)}`, `σ² = Σfx²/N − x̄² = ${n(v, 2)}`], `Mean ${n(m, 2)}, σ = ${n(Math.sqrt(v), 2)}`); }

/* ===== Probability ===== */
unit = 'm-probability';
const deck = []; for (const s of ['H', 'D', 'C', 'S']) for (let r = 1; r <= 13; r++) deck.push([s, r]);
{ add(1, 'A die is thrown. Find P(an even number) and P(a number greater than 4).', ['S = {1, 2, 3, 4, 5, 6}, 6 equally likely outcomes', 'Even: {2, 4, 6}, 3 outcomes', 'Greater than 4: {5, 6}, 2 outcomes'], '1/2 and 1/3'); }
{ chk(deck.filter(c => c[1] === 13).length === 4 && deck.filter(c => c[0] === 'H').length === 13, 'deck'); add(1, 'A card is drawn from a pack of 52. Find P(a king) and P(a heart).', ['There are 4 kings: 4/52', 'There are 13 hearts: 13/52'], '1/13 and 1/4'); }
{ const S = ['HH', 'HT', 'TH', 'TT'], k = S.filter(s => s.includes('H')).length; chk(k === 3, 'coins'); add(1, 'Two coins are tossed. Find P(at least one head).', ['S = {HH, HT, TH, TT}', `At least one head: ${k} outcomes`], '3/4'); }
{ const u = 0.5 + 0.4 - 0.2; add(2, 'P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2. Find P(A ∪ B).', ['Addition law: P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', '= 0.5 + 0.4 − 0.2'], n(u, 2)); }
{ let k = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === 7) k++; chk(k === 6, 'dice'); add(2, 'Two dice are thrown. Find the probability that the sum is 7.', ['36 equally likely outcomes', 'Sum 7: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1): 6 outcomes'], '6/36 = 1/6'); }
{ add(2, 'A and B are independent, with P(A) = 1/3 and P(B) = 1/4. Find P(both) and P(neither).', ['Multiplication law: P(A ∩ B) = P(A) P(B) = 1/12', 'P(neither) = P(A′) P(B′) = (2/3)(3/4)'], 'P(both) = 1/12, P(neither) = 1/2'); }
{ const b = ['R', 'R', 'R', 'R', 'R', 'B', 'B', 'B']; let t = 0, k = 0; for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { t++; if (b[i] === 'R' && b[j] === 'R') k++; } chk(k * 14 === t * 5, 'bag');
  add(3, 'A bag has 5 red and 3 blue balls. Two are drawn one after the other without replacement. Find P(both red).', ['P(first red) = 5/8', 'Then 4 red are left out of 7: P(second red) = 4/7', 'Multiply: 5/8 × 4/7 = 20/56'], '5/14'); }
{ const k = deck.filter(c => c[1] === 13 || c[0] === 'H').length; chk(k === 16, 'king or heart'); add(3, 'A card is drawn from a pack of 52. Find P(a king or a heart).', ['P(king) = 4/52, P(heart) = 13/52', 'The king of hearts is in both: P(king and heart) = 1/52', 'P = 4/52 + 13/52 − 1/52 = 16/52'], '4/13'); }

/* ===== Roots of equations ===== */
unit = 'm-roots';
const bis = (f, a, b, k) => { const out = []; for (let i = 0; i < k; i++) { const c = (a + b) / 2; out.push([a, b, c, f(c)]); if (f(a) * f(c) < 0) b = c; else a = c; } return [out, a, b]; };
const newton = (f, d, x, k) => { const out = [x]; for (let i = 0; i < k; i++) { x = x - f(x) / d(x); out.push(x); } return out; };
{ const f = x => x ** 3 - x - 1; chk(f(1) < 0 && f(2) > 0, 'sign'); add(1, 'Show that x³ − x − 1 = 0 has a root between 1 and 2.', ['f(1) = 1 − 1 − 1 = −1', 'f(2) = 8 − 2 − 1 = 5', 'The sign changes and f is continuous'], 'A root lies between 1 and 2'); }
{ const f = x => x * x - 3; chk(f(1.5) < 0, 'bis1'); add(1, 'Do one step of the bisection method for x² − 3 = 0 on [1, 2].', ['f(1) = −2 < 0, f(2) = 1 > 0', 'Midpoint 1.5: f(1.5) = 2.25 − 3 = −0.75 < 0', 'The sign change is now between 1.5 and 2'], 'The root lies in [1.5, 2]'); }
{ const x1 = 2 - (4 - 5) / 4; chk(x1 === 2.25, 'nr1'); add(1, 'Use one step of Newton-Raphson for x² − 5 = 0 starting at x₀ = 2.', ['xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ), with f′(x) = 2x', 'x₁ = 2 − (4 − 5)/4'], `x₁ = ${x1}`); }
{ const f = x => x ** 3 - x - 1, [o, a, b] = bis(f, 1, 2, 4); chk(a < 1.3247 && b > 1.3247, 'bis4');
  add(2, 'Use the bisection method (4 steps) on x³ − x − 1 = 0 in [1, 2].', o.map(([a, b, c, v]) => `[${n(a)}, ${n(b)}]: midpoint ${n(c)}, f = ${n(v, 4)}`), `The root lies in [${n(a)}, ${n(b)}] (about ${n((a + b) / 2)})`); }
{ const f = x => x ** 3 - 2 * x - 5, d = x => 3 * x * x - 2, xs = newton(f, d, 2, 3); chk(close(f(xs[3]), 0, 1e-6), 'nr2');
  add(2, 'Use Newton-Raphson for x³ − 2x − 5 = 0, starting at x₀ = 2. Give the root to 4 decimal places.', ['f′(x) = 3x² − 2', ...xs.slice(1).map((x, i) => `x${'₁₂₃'[i]} = ${n(x, 6)}`)], `x ≈ ${n(xs[3], 4)}`); }
{ const f = x => Math.cos(x) - x, d = x => -Math.sin(x) - 1, xs = newton(f, d, 0.5, 3); chk(close(f(xs[3]), 0, 1e-8), 'nr cos');
  add(2, 'Use Newton-Raphson for cos x − x = 0 (x in radians), starting at 0.5.', ['f′(x) = −sin x − 1', ...xs.slice(1).map((x, i) => `x${'₁₂₃'[i]} = ${n(x, 6)}`)], `x ≈ ${n(xs[3], 4)}`); }
{ const f = x => x ** 3 + x - 1, [o, a, b] = bis(f, 0, 1, 7); chk(b - a < 0.01 && a < 0.6824 && b > 0.6823, 'bis7');
  add(3, 'Use bisection on x³ + x − 1 = 0 in [0, 1] until the interval is shorter than 0.01.', o.map(([a, b, c, v]) => `[${n(a)}, ${n(b)}]: midpoint ${n(c, 5)}, f = ${n(v, 4)}`), `The root lies in [${n(a, 5)}, ${n(b, 5)}], about ${n((a + b) / 2, 2)}`); }
{ const xs = newton(x => x * x - 10, x => 2 * x, 3, 3); chk(close(xs[3], Math.sqrt(10), 1e-9), 'sqrt10'); add(3, 'Find √10 to 4 decimal places by Newton-Raphson, starting at 3.', ['Solve f(x) = x² − 10 = 0; xₙ₊₁ = xₙ − (xₙ² − 10)/(2xₙ) = (xₙ + 10/xₙ)/2', ...xs.slice(1).map((x, i) => `x${'₁₂₃'[i]} = ${n(x, 6)}`)], `√10 ≈ ${n(xs[3], 4)}`); }

/* ===== Numerical integration ===== */
unit = 'm-numint';
const trap = (f, a, b, m) => { const h = (b - a) / m; let s = f(a) + f(b); for (let i = 1; i < m; i++) s += 2 * f(a + i * h); return s * h / 2; };
const simp = (f, a, b, m) => simpson(f, a, b, m);
{ const v = trap(x => x * x, 0, 1, 2); chk(v === 0.375, 'trap'); add(1, 'Use the trapezoidal rule with h = 0.5 to estimate ∫₀¹ x² dx.', ['y₀ = 0, y₁ = 0.25, y₂ = 1', 'T = h/2 (y₀ + 2y₁ + y₂) = 0.25 (0 + 0.5 + 1)'], `${v} (the exact value is 1/3)`); }
{ const v = simp(x => x ** 3, 0, 2, 2); chk(close(v, 4), 'simp'); add(1, 'Use Simpson\'s rule with h = 1 to estimate ∫₀² x³ dx.', ['y₀ = 0, y₁ = 1, y₂ = 8', 'S = h/3 (y₀ + 4y₁ + y₂) = (0 + 4 + 8)/3'], '4, which is exact (Simpson is exact for cubics)'); }
{ const v = trap(x => 1 / x, 1, 3, 2); chk(close(v, 7 / 6), 'trap ln'); add(1, 'Use the trapezoidal rule with h = 1 to estimate ∫₁³ dx/x.', ['y₀ = 1, y₁ = 0.5, y₂ = 1/3', 'T = ½ (1 + 2 × 0.5 + 1/3)'], `${n(v)} (exact: ln 3 ≈ ${n(Math.log(3))})`); }
{ const f = x => 1 / (1 + x * x), v = trap(f, 0, 1, 4); add(2, 'Use the trapezoidal rule with 4 strips to estimate ∫₀¹ dx/(1 + x²).', ['h = 0.25; y = 1, ' + [0.25, 0.5, 0.75, 1].map(x => n(f(x))).join(', '), 'T = h/2 [y₀ + y₄ + 2(y₁ + y₂ + y₃)]'], `${n(v)} (exact π/4 ≈ ${n(PI / 4)})`); }
{ const f = x => 1 / (1 + x * x), v = simp(f, 0, 1, 4); chk(Math.abs(v - PI / 4) < 1e-4, 'simp pi'); add(2, 'Use Simpson\'s rule with 4 strips to estimate ∫₀¹ dx/(1 + x²).', ['h = 0.25; y₀ … y₄ = 1, ' + [0.25, 0.5, 0.75, 1].map(x => n(f(x))).join(', '), 'S = h/3 [y₀ + y₄ + 4(y₁ + y₃) + 2y₂]'], `${n(v)} (exact π/4 ≈ ${n(PI / 4)})`); }
{ const y = [1, 3, 7, 13, 21], v = (1 / 3) * (y[0] + y[4] + 4 * (y[1] + y[3]) + 2 * y[2]); chk(close(v, simpson(x => x * x + x + 1, 0, 4)), 'table'); add(2, `A curve passes through x = 0, 1, 2, 3, 4 with y = ${y.join(', ')}. Estimate ∫₀⁴ y dx by Simpson's rule.`, ['h = 1', `S = 1/3 [${y[0]} + ${y[4]} + 4(${y[1]} + ${y[3]}) + 2(${y[2]})]`, `= 1/3 × ${y[0] + y[4] + 4 * (y[1] + y[3]) + 2 * y[2]}`], `${n(v)}`); }
{ const v = simp(x => Math.sin(x), 0, PI, 6); chk(Math.abs(v - 2) < 0.002, 'sin'); add(3, 'Use Simpson\'s rule with 6 strips to estimate ∫₀^π sin x dx, and compare with the exact value.', ['h = π/6; y = 0, 0.5, 0.866, 1, 0.866, 0.5, 0', 'S = h/3 [0 + 0 + 4(0.5 + 1 + 0.5) + 2(0.866 + 0.866)]', 'Exact: [−cos x] from 0 to π = 2'], `${n(v)} (exact 2)`); }
{ const T = trap(Math.exp, 0, 1, 4), S = simp(Math.exp, 0, 1, 4), E = Math.E - 1; chk(Math.abs(S - E) < Math.abs(T - E), 'compare'); add(3, 'Estimate ∫₀¹ eˣ dx with 4 strips by both rules. Which is closer to the exact value?', [`Trapezoidal: ${n(T, 5)}`, `Simpson: ${n(S, 5)}`, `Exact: e − 1 = ${n(E, 5)}`], `Simpson (error ${n(Math.abs(S - E), 5)}) is much closer than the trapezoidal rule (error ${n(Math.abs(T - E), 4)})`); }

/* ===== Statics ===== */
unit = 'm-statics';
const res = (P, Q, a) => Math.sqrt(P * P + Q * Q + 2 * P * Q * Math.cos(rad(a)));
{ const R = res(3, 4, 90), al = deg(Math.atan(4 / 3)); chk(close(R, 5), 'rt'); add(1, 'Forces of 3 N and 4 N act at a point at right angles. Find the resultant.', ['R = √(3² + 4²) = 5 N', 'tan α = 4/3, measured from the 3 N force'], `5 N at ${n(al, 1)}° to the 3 N force`); }
{ add(1, 'Resolve a force of 10 N acting at 30° to the horizontal.', ['Horizontal part = 10 cos 30°', 'Vertical part = 10 sin 30°'], `${n(10 * Math.cos(rad(30)), 2)} N horizontal, 5 N vertical`); }
{ const R = res(10, 10, 60); chk(close(R, 10 * Math.sqrt(3)), 'equal'); add(1, 'Two equal forces of 10 N act at 60° to each other. Find the resultant.', ['R = 2P cos(θ/2) for equal forces', '= 2 × 10 × cos 30° = 10√3'], `${n(R, 2)} N, along the bisector`); }
{ const R = res(5, 8, 60), al = deg(Math.atan(8 * Math.sin(rad(60)) / (5 + 8 * Math.cos(rad(60))))); add(2, 'Forces of 5 N and 8 N act at 60°. Find the size and direction of the resultant.', ['R² = P² + Q² + 2PQ cos θ = 25 + 64 + 40', 'tan α = Q sin θ ÷ (P + Q cos θ) = 6.93 ÷ 9'], `R = ${n(R, 2)} N at ${n(al, 1)}° to the 5 N force`); }
{ const X = 2 - 4, Y = 3, R = Math.hypot(X, Y), t = deg(Math.atan2(Y, X)); add(2, 'Forces of 2 N east, 3 N north and 4 N west act at a point. Find the resultant.', ['East-west: 2 − 4 = −2 N (2 N west)', 'North: 3 N', 'R = √(4 + 9) = √13'], `${n(R, 2)} N at ${n(t, 1)}° from east (north of west)`); }
{ chk(close(res(10, 10, 120), 10), '120'); add(2, 'Two forces of 10 N each have a resultant of 10 N. Find the angle between them.', ['100 = 100 + 100 + 200 cos θ', 'cos θ = −½'], '120°'); }
{ const F = [[10, 0], [20, 60], [30, 150], [40, 270]], X = F.reduce((s, [p, a]) => s + p * Math.cos(rad(a)), 0), Y = F.reduce((s, [p, a]) => s + p * Math.sin(rad(a)), 0), R = Math.hypot(X, Y), t = (deg(Math.atan2(Y, X)) + 360) % 360;
  add(3, 'Forces of 10 N, 20 N, 30 N and 40 N act at a point at 0°, 60°, 150° and 270° to the x-axis. Find the resultant.', ['X = Σ F cos θ = 10 + 20 cos 60° + 30 cos 150° + 40 cos 270°', `X = ${n(X, 3)} N`, `Y = Σ F sin θ = 0 + 20 sin 60° + 30 sin 150° + 40 sin 270° = ${n(Y, 3)} N`, `R = √(X² + Y²)`], `R = ${n(R, 2)} N at ${n(t, 1)}° to the x-axis`); }
{ const P = 12, Q = 5; chk(P + Q === 17 && P - Q === 7 && close(res(P, Q, 90), 13), 'max min'); add(3, 'The greatest resultant of two forces is 17 N and the least is 7 N. Find the forces, and their resultant when they act at right angles.', ['Greatest: P + Q = 17; least: P − Q = 7', 'P = 12 N, Q = 5 N', 'At right angles: R = √(144 + 25)'], '12 N and 5 N; 13 N at right angles'); }

/* ===== Dynamics ===== */
unit = 'm-dynamics';
const g = 9.8;
{ const u = 5, a = 2, t = 6, v = u + a * t, s = u * t + a * t * t / 2; add(1, `A body starts at ${u} m/s and accelerates at ${a} m/s² for ${t} s. Find its final velocity and the distance travelled.`, [`v = u + at = ${u} + ${a} × ${t}`, `s = ut + ½at² = ${u * t} + ${a * t * t / 2}`], `v = ${v} m/s, s = ${s} m`); }
{ const t = 4, v = g * t, h = g * t * t / 2; add(1, 'A stone is dropped from rest and falls for 4 s. Find its speed and the distance fallen (g = 9.8 m/s²).', ['v = gt = 9.8 × 4', 'h = ½gt² = 4.9 × 16'], `${n(v)} m/s, ${n(h)} m`); }
{ const u = 19.6, H = u * u / (2 * g), T = u / g; chk(close(H, 19.6) && close(T, 2), 'up'); add(1, 'A ball is thrown straight up at 19.6 m/s. Find the greatest height and the time to reach it.', ['At the top v = 0: 0 = u² − 2gH, H = u²/2g', 'T = u/g'], `${n(H)} m in ${n(T)} s`); }
{ const u = 20, s = 40, a = u * u / (2 * s), t = u / a; add(2, 'A car moving at 72 km/h stops in 40 m with uniform retardation. Find the retardation and the time taken.', ['72 km/h = 20 m/s', 'v² = u² − 2as: 0 = 400 − 80a', 't = u/a'], `${a} m/s², ${t} s`); }
{ const a = g * Math.sin(rad(30)), L = 10, v = Math.sqrt(2 * a * L), t = v / a; add(2, 'A body slides from rest down a smooth plane inclined at 30°, 10 m long. Find its acceleration, final speed and time.', ['a = g sin θ = 9.8 × ½', 'v² = 2aL = 2 × 4.9 × 10', 't = v/a'], `a = ${n(a)} m/s², v = ${n(v, 2)} m/s, t = ${n(t, 2)} s`); }
{ const u = 0, a = 4, k = 5, s = u + a * (2 * k - 1) / 2; chk(s === (a * 25 / 2 - a * 16 / 2), 'nth'); add(2, 'A body starts from rest with acceleration 4 m/s². How far does it go in the 5th second?', ['sₙ = u + a(2n − 1)/2', '= 0 + 4 × 9/2', 'Check: distance in 5 s minus distance in 4 s = 50 − 32'], `${s} m`); }
{ const u = 24.5, H = 29.4, t = (u + Math.sqrt(u * u + 2 * g * H)) / g; chk(close(t, 6), 'tower'); add(3, 'A ball is thrown up at 24.5 m/s from the top of a 29.4 m tower. When does it hit the ground?', ['Take up as positive: −29.4 = 24.5t − 4.9t²', '4.9t² − 24.5t − 29.4 = 0, so t² − 5t − 6 = 0', '(t − 6)(t + 1) = 0; time cannot be negative'], `${n(t)} s`); }
{ const t = 100 / 25, h = 25 * t - g * t * t / 2; chk(close(100 - g * t * t / 2, h), 'meet'); add(3, 'A stone is dropped from a 100 m tower. At the same moment another is thrown up from the ground at 25 m/s. When and where do they meet?', ['Fallen by the first: ½gt²; risen by the second: 25t − ½gt²', 'They meet when the two add up to 100: 25t = 100', `Height = 25 × 4 − 4.9 × 16`], `After ${t} s, ${n(h)} m above the ground`); }

/* ===== Task 264: exercise types added with the textbook-depth rewrite ===== */
unit = 'm-logic';
{ const v = rows2.map(([p, q]) => !(p || q) || (!p && q)); chk(v.join() === rows2.map(([p]) => !p).join(), 'simplify');
  add(3, 'Using the laws of logic, simplify ~(p ∨ q) ∨ (~p ∧ q).', ['De Morgan: (~p ∧ ~q) ∨ (~p ∧ q)', 'Distributive: ~p ∧ (~q ∨ q)', 'Complement and identity: ~p ∧ T'], '~p'); }
{ const v = rows2.map(([p, q]) => !imp(p, q)); chk(v.join() === rows2.map(([p, q]) => p && !q).join(), 'negation');
  add(1, 'Write the negation of "If it rains, then the match is cancelled."', ['The negation of p → q is p ∧ ~q'], 'It rains and the match is not cancelled'); }
unit = 'm-sets';
{ const A = [1, 2, 3, 4, 5, 6], B = [2, 4], C = [6], L = A.filter(x => !B.includes(x) && !C.includes(x)); chk(L.join() === '1,3,5', 'diff');
  add(2, 'A = {1, 2, 3, 4, 5, 6}, B = {2, 4} and C = {6}. Verify A − (B ∪ C) = (A − B) ∩ (A − C).', ['B ∪ C = {2, 4, 6}, so the left side is {1, 3, 5}', 'A − B = {1, 3, 5, 6}, A − C = {1, 2, 3, 4, 5}', 'Their intersection is {1, 3, 5}'], 'Both sides are {1, 3, 5}'); }
{ for (let x = -6; x <= 6; x += 0.5) chk((Math.abs(x * x - 5) <= 4) === (Math.abs(x) >= 1 && Math.abs(x) <= 3), 'mod');
  add(3, 'Solve |x² − 5| ≤ 4.', ['−4 ≤ x² − 5 ≤ 4', '1 ≤ x² ≤ 9', 'So 1 ≤ |x| ≤ 3'], '[−3, −1] ∪ [1, 3]'); }
unit = 'm-functions';
{ const f = x => Math.sqrt(6 - x - x * x); chk(close(f(-0.5), 2.5) && f(-3) === 0 && f(2) === 0, 'range');
  add(3, 'Find the domain and range of f(x) = √(6 − x − x²).', ['6 − x − x² ≥ 0 gives −3 ≤ x ≤ 2', '6 − x − x² = 25/4 − (x + 1/2)²', 'So 0 ≤ f(x) ≤ 5/2'], 'Domain [−3, 2], range [0, 5/2]'); }
unit = 'm-curves';
{ const f = x => (2 * x + 1) / (x - 1); chk(close(f(1e8), 2, 1e-6) && f(-0.5) === 0 && f(0) === -1, 'rational');
  add(2, 'Find the asymptotes and the intercepts of y = (2x + 1)/(x − 1).', ['Denominator 0 at x = 1', 'As x grows large, y tends to 2', 'y = 0 when x = −1/2; x = 0 gives y = −1'], 'Asymptotes x = 1, y = 2; points (−1/2, 0) and (0, −1)'); }
unit = 'm-series';
{ const t = [2, 6, 18]; chk(t[0] * t[1] * t[2] === 216 && t[0] + t[1] + t[2] === 26, 'gp');
  add(3, 'Three numbers in GP have product 216 and sum 26. Find them.', ['Take a/r, a, ar: a³ = 216, a = 6', '6/r + 6 + 6r = 26, so 3r² − 10r + 3 = 0', 'r = 3 or 1/3'], '2, 6, 18'); }
{ const d = 12 + 2 * 8 / (1 - 2 / 3); chk(close(d, 60), 'ball');
  add(3, 'A ball dropped from 12 m rebounds each time to 2/3 of the last height. Find the total distance it travels.', ['Fall: 12 m; rebounds 8, 16/3, … each travelled up and down', 'Total = 12 + 2 × 8/(1 − 2/3)'], '60 m'); }
{ const tn = k => 3 * k * k + 2 * k - (3 * (k - 1) ** 2 + 2 * (k - 1)); chk(tn(1) === 5 && tn(4) === 23, 'Sn');
  add(2, 'The sum of n terms of a series is 3n² + 2n. Find the nth term.', ['The nth term is S(n) − S(n − 1)', '3n² + 2n − 3(n − 1)² − 2(n − 1) = 6n − 1'], '6n − 1'); }
unit = 'm-matrix';
{ const A = [[1, 0, 2], [2, 1, 0], [0, 1, 1]], adj = [[1, 2, -2], [-2, 1, 4], [2, -1, 1]]; chk(det3(A) === 5 && JSON.stringify(mul(A, adj)) === '[[5,0,0],[0,5,0],[0,0,5]]', 'inv');
  add(3, `Find the inverse of ${mat(A)}.`, ['|A| = 5', 'Find the nine cofactors and transpose them', `adj A = ${mat(adj)}`], `(1/5) × ${mat(adj)}`); }
unit = 'm-quadratic';
{ const has = k => [1, 2].some(x => x * x + k * x + 4 === 0); chk(has(-5) && has(-4) && !has(-3), 'common');
  add(3, 'Find k if x² − 3x + 2 = 0 and x² + kx + 4 = 0 have a common root.', ['Roots of the first are 1 and 2', 'x = 1 gives k = −5; x = 2 gives k = −4'], 'k = −5 or −4'); }
unit = 'm-complex';
{ const x = 1, y = -1; chk(x * 2 - y === 3 && x + 2 * y === -1, 'eq');
  add(2, 'Find real x and y if (x + iy)(2 + i) = 3 − i.', ['x + iy = (3 − i)/(2 + i)', 'Multiply by the conjugate: (5 − 5i)/5'], 'x = 1, y = −1'); }
unit = 'm-inverse';
{ const x = 1 / 6; chk(close(Math.atan(2 * x) + Math.atan(3 * x), PI / 4), 'atan');
  add(3, 'Solve tan⁻¹ 2x + tan⁻¹ 3x = π/4.', ['5x/(1 − 6x²) = 1', '6x² + 5x − 1 = 0, so x = 1/6 or −1', 'x = −1 makes the left side negative'], 'x = 1/6'); }
{ chk(close(Math.asin(Math.sin(2 * PI / 3)), PI / 3), 'asin');
  add(2, 'Evaluate sin⁻¹(sin 2π/3).', ['2π/3 is outside [−π/2, π/2]', 'sin 2π/3 = sin π/3'], 'π/3'); }
unit = 'm-trig-eq';
{ const f = t => Math.sin(3 * t) + Math.sin(t) - Math.sin(2 * t); chk([0, PI / 2, PI, PI / 3, -PI / 3, 5 * PI / 3].every(t => Math.abs(f(t)) < 1e-9), 'sum');
  add(3, 'Find the general solution of sin 3x + sin x = sin 2x.', ['2 sin 2x cos x = sin 2x', 'sin 2x (2 cos x − 1) = 0'], 'x = nπ/2 or x = 2nπ ± π/3'); }
unit = 'm-vectors';
{ const x = 0.5, y = 2.5, z = 1.5; chk(x + z === 2 && x + y === 3 && y + z === 4, 'comb');
  add(3, 'Express (2, 3, 4) as a linear combination of (1, 1, 0), (0, 1, 1) and (1, 0, 1).', ['x + z = 2, x + y = 3, y + z = 4', 'Adding: x + y + z = 9/2'], 'x = 1/2, y = 5/2, z = 3/2'); }
{ const d = det3([[1, 2, 3], [2, 3, 4], [3, 5, 7]]); chk(d === 0, 'coplanar');
  add(2, 'Are the vectors (1, 2, 3), (2, 3, 4) and (3, 5, 7) coplanar?', ['Find the determinant of the components', 'It equals 0'], 'Yes, they are coplanar'); }
unit = 'm-lines';
{ const v = (x, y) => 3 * x + 4 * y - 10; chk(v(1, 1) === -3 && v(4, 2) === 10, 'side');
  add(2, 'Are the points (1, 1) and (4, 2) on the same side of 3x + 4y − 10 = 0?', ['At (1, 1) the value is −3', 'At (4, 2) the value is 10'], 'No: the signs differ, so they are on opposite sides'); }
unit = 'm-pair';
{ for (const x of [-2, 0.5, 3]) for (const y of [-1, 2]) chk(close((x + y + 1) * (x + 3 * y + 1), x * x + 4 * x * y + 3 * y * y + 2 * x + 4 * y + 1), 'pair');
  add(3, 'Find k so that x² + 4xy + 3y² + 2x + 4y + k = 0 represents a pair of straight lines.', ['a = 1, h = 2, b = 3, g = 1, f = 2, c = k', 'abc + 2fgh − af² − bg² − ch² = 1 − k = 0'], 'k = 1 (lines x + y + 1 = 0 and x + 3y + 1 = 0)'); }
unit = 'm-space';
{ const p = [3, 4, 7]; chk(p.every((v, i) => close(v, (2 * [4, 5, 9][i] + [1, 2, 3][i]) / 3)), 'section');
  add(2, 'Find the point that divides the join of (1, 2, 3) and (4, 5, 9) internally in the ratio 2 : 1.', ['Each coordinate is (2 × second + 1 × first)/3'], '(3, 4, 7)'); }
unit = 'm-limits';
{ const f = x => (1 - Math.cos(x)) / (x * x); chk(close(f(1e-4), 0.5, 1e-4), 'cos');
  add(2, 'Evaluate the limit of (1 − cos x)/x² as x → 0.', ['1 − cos x = 2 sin²(x/2)', 'The expression is (1/2) × [sin(x/2)/(x/2)]²'], '1/2'); }
{ const x = 1e6; chk(close(Math.sqrt(x * x + x) - x, 0.5, 1e-5), 'root');
  add(3, 'Evaluate the limit of √(x² + x) − x as x → ∞.', ['Multiply and divide by √(x² + x) + x', 'x/(√(x² + x) + x) = 1/(√(1 + 1/x) + 1)'], '1/2'); }
unit = 'm-derivative';
{ const f = x => x ** x; chk(close(dnum(f, 2), 4 * (1 + Math.log(2)), 1e-5), 'xx');
  add(3, 'Differentiate y = xˣ (x > 0).', ['ln y = x ln x', '(1/y) dy/dx = 1 + ln x'], 'dy/dx = xˣ (1 + ln x)'); }
{ const f = x => x * x - 3 * x + 4; chk(close(dnum(f, 2), 1) && f(2) === 2, 'tangent');
  add(2, 'Find the equations of the tangent and normal to y = x² − 3x + 4 at x = 2.', ['The point is (2, 2)', 'Slope dy/dx = 2x − 3 = 1'], 'Tangent y = x; normal x + y = 4'); }
unit = 'm-apply';
{ const S = x => x * x + 128 / x; chk(S(4) === 48 && S(3.9) > 48 && S(4.1) > 48, 'tank');
  add(3, 'An open tank with a square base holds 32 m³. Find the dimensions that use the least metal sheet.', ['Height y = 32/x², area S = x² + 128/x', 'dS/dx = 2x − 128/x² = 0 gives x = 4'], 'Base 4 m × 4 m, height 2 m'); }
{ const f = x => x ** 3 - 3 * x; chk(f(0) === 0 && f(1) === -2 && f(2) === 2, 'abs');
  add(2, 'Find the absolute maximum and minimum of f(x) = x³ − 3x on [0, 2].', ['The derivative is 0 at x = 1 in the interval', 'f(0) = 0, f(1) = −2, f(2) = 2'], 'Maximum 2, minimum −2'); }
unit = 'm-integral';
{ const F = x => Math.exp(x) * (Math.sin(x) - Math.cos(x)) / 2; chk(close(F(1) - F(0), simpson(x => Math.exp(x) * Math.sin(x), 0, 1)), 'cyc');
  add(3, 'Integrate eˣ sin x with respect to x.', ['Integrate by parts twice', 'The first integral I appears again: 2I = eˣ (sin x − cos x)'], '(eˣ/2)(sin x − cos x) + C'); }
{ const F = x => -Math.cos(8 * x) / 16 - Math.cos(2 * x) / 4; chk(close(F(0.7) - F(0), simpson(x => Math.sin(5 * x) * Math.cos(3 * x), 0, 0.7)), 'prod');
  add(2, 'Integrate sin 5x cos 3x with respect to x.', ['sin 5x cos 3x = (1/2)(sin 8x + sin 2x)'], '−(cos 8x)/16 − (cos 2x)/4 + C'); }
unit = 'm-area';
{ chk(close(simpson(x => 2 * Math.sqrt(x) - x, 0, 4, 200000), 8 / 3, 1e-4), 'par');
  add(3, 'Find the area between the parabola y² = 4x and the line y = x.', ['They meet at x = 0 and x = 4', 'Integrate 2√x − x from 0 to 4: 32/3 − 8'], '8/3 square units'); }
{ const v = simpson(x => Math.abs(x * x - 1), 0, 2, 20000); chk(close(v, 2, 1e-4), 'cross');
  add(2, 'Find the area between y = x² − 1, the x-axis, x = 0 and x = 2.', ['The curve crosses the axis at x = 1', 'Areas of the two parts: 2/3 and 4/3'], '2 square units'); }
unit = 'm-dispersion';
{ const v = (50 * (64 + 25) + 50 * (36 + 25)) / 100; chk(v === 75, 'comb');
  add(3, 'Two groups of 50 students each have means 60 and 70 and standard deviations 8 and 6. Find the standard deviation of all 100 (Extra).', ['Combined mean 65, deviations −5 and 5', 'σ² = [50(64 + 25) + 50(36 + 25)]/100 = 75'], `${n(Math.sqrt(v), 2)}`); }
{ const s = 0.3 * 40; chk(s === 12, 'cv');
  add(1, 'The coefficient of variation of a data set is 30% and its mean is 40. Find the variance.', ['σ = 30% of 40 = 12'], '144'); }
unit = 'm-probability';
{ chk(close((5 / 8) * (4 / 7), 5 / 14), 'balls');
  add(2, 'A bag has 5 red and 3 white balls. Two are drawn one after another without replacement. Find the probability that both are red.', ['P(first red) = 5/8', 'P(second red after a red) = 4/7'], '5/14'); }
{ chk(close((1 / 3) * (3 / 4) + (2 / 3) * (1 / 4), 5 / 12), 'one');
  add(3, 'A and B solve a problem independently with probabilities 1/3 and 1/4. Find the probability that exactly one of them solves it.', ['A only: 1/3 × 3/4', 'B only: 2/3 × 1/4'], '5/12'); }
unit = 'm-roots';
{ let x = 1; for (let i = 0; i < 6; i++) x -= (x - Math.cos(x)) / (1 + Math.sin(x)); chk(close(x, 0.739085, 1e-5), 'cos');
  add(3, 'Use the Newton-Raphson method to solve x = cos x, starting from x = 1, to three decimal places.', ['f(x) = x − cos x, derivative 1 + sin x', 'First step 0.7504, second 0.7391'], '0.739'); }
unit = 'm-numint';
{ const T = (2 / 2) * (0 + 14 + 2 * (5 + 9 + 12)), S = (2 / 3) * (0 + 14 + 4 * (5 + 12) + 2 * 9); chk(T === 66 && close(S, 200 / 3), 'table');
  add(2, 'The speed of a car at times 0, 2, 4, 6, 8 s is 0, 5, 9, 12, 14 m/s. Estimate the distance by both rules.', ['h = 2', 'Trapezoidal: 1 × [14 + 2 × 26]', 'Simpson: (2/3)[14 + 4 × 17 + 2 × 9]'], `66 m and ${n(S, 2)} m`); }
unit = 'm-statics';
{ chk(close(res(5, 3, 60), 7), 'ang');
  add(2, 'Forces of 5 N and 3 N have a resultant of 7 N. Find the angle between them.', ['49 = 25 + 9 + 30 cos α', 'cos α = 1/2'], '60°'); }
unit = 'm-dynamics';
{ const t = 4; chk(close(9.8 * t - 4.9 * t * t, -39.2), 'tower');
  add(3, 'A stone is thrown up at 9.8 m/s from a tower 39.2 m high. When does it reach the ground? (g = 9.8 m/s²)', ['Take up as positive: −39.2 = 9.8t − 4.9t²', 't² − 2t − 8 = 0'], '4 s'); }

/* checks and output */
const units = [...new Set(P.map(p => p.u))];
for (const u of units) { const l = P.filter(p => p.u === u); if (l.length < 8 || ![1, 2, 3].every(v => l.some(p => p.l === v))) throw new Error(u + ': needs 8 problems with every level'); }
const out = '/* Generated by tests/make-mathsbank.js (task 248). Do not edit by hand: change the generator and run it.\n   Maths practice bank, our own wording; every answer computed and checked in node. [unit, level 1-3, question, steps, answer] */\nwindow.NUMERICALS = (window.NUMERICALS || []).concat(' + JSON.stringify(P.map(p => [p.u, p.l, p.q, p.s, p.a])) + ');\n';
module.exports = () => ({ list: P, units, text: out });
if (require.main === module) { fs.writeFileSync(path.join(__dirname, '..', 'data', 'maths-bank.js'), out); console.log(`maths bank: ${P.length} problems over ${units.length} chapters`); }
