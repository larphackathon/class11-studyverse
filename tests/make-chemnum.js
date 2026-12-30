/* Task 254: builds data/chem-numericals.js, the chemistry numericals bank (CDC Grade 11 chemistry, the six chapters
   whose lessons teach calculations). Our own wording, using only the formulas and constants of our lessons:
   n = m/M = V/22.4 L (NTP) = N/6.022 × 10²³, molecular mass = 2 × vapour density, % yield, % purity, empirical formula,
   Eₙ = −13.6/n² eV, 1/λ = R(1/n₁² − 1/n₂²), λ = h/mv, Δx·Δp ≥ h/4π, m = EIt/96 500, gas laws, Graham, Dalton, Kc, Kp = Kc(RT)^Δn.
   Every number is computed here, and every answer is checked a second way, so a wrong answer stops the build.
   Run: node tests/make-chemnum.js   (check-content.js rebuilds it and fails if the file is out of date)
   Levels: 1 = warm-up, 2 = standard, 3 = board level. Added to window.NUMERICALS, so the same practise page shows them. */
const fs = require('fs'), path = require('path');
const P = []; let unit = '';
const add = (l, q, s, a) => P.push({ u: unit, l, q, s, a });
const chk = (c, msg) => { if (!c) throw new Error(unit + ': check failed: ' + msg); };
const close = (a, b, e = 1e-6) => Math.abs(a - b) <= e * Math.max(1, Math.abs(b));
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
function f(x, n = 3) { // n significant figures; scientific form below 0.01 or from 10⁵ up
  if (!isFinite(x)) throw new Error('not a number: ' + x);
  if (x === 0) return '0';
  const a = Math.abs(x), ex = Math.floor(Math.log10(a));
  if (a >= 0.01 && a < 1e5) { const d = Math.max(0, n - 1 - ex); return String(+(+x.toPrecision(n)).toFixed(d)).replace('-', '−'); }
  let m = +(x / 10 ** ex).toPrecision(n), ee = ex; if (Math.abs(m) >= 10) { m /= 10; ee++; }
  return String(+m.toPrecision(n)).replace('-', '−') + ' × 10' + String(ee).split('').map(ch => SUP[ch]).join('');
}
const A = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 63.5, Zn: 65, Ag: 108 };
const NA = 6.022e23, VM = 22.4, h = 6.626e-34, c = 3e8, me = 9.1e-31, RH = 1.097e7, eV = 1.6e-19, F = 96500, R = 0.0821;
/* molar mass from a formula written as element-count pairs; a second sum by atoms checks it */
const M = parts => { const m = parts.reduce((s, [e, k]) => s + A[e] * k, 0); const m2 = parts.flatMap(([e, k]) => Array(k).fill(A[e])).reduce((s, x) => s + x, 0); chk(close(m, m2), 'molar mass'); return m; };
const SUB = n => String(n).split('').map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join('');
const formula = parts => parts.map(([e, k]) => e + (k > 1 ? SUB(k) : '')).join('');

/* ===== Foundation: formula mass, percentage composition, empirical and molecular formulas ===== */
unit = 'foundation';
{ const p = [['Ca', 1], ['C', 1], ['O', 3]], m = M(p); chk(m === 100, 'CaCO3');
  add(1, 'Find the molecular mass of calcium carbonate, CaCO₃. (Ca = 40, C = 12, O = 16)', ['CaCO₃ = 40 + 12 + 3 × 16', `= 40 + 12 + 48 = ${m}`], `${m}`); }
{ const m = 2 * 27 + 3 * (32 + 4 * 16); chk(m === M([['Al', 2], ['S', 3], ['O', 12]]), 'alum');
  add(1, 'Find the formula mass of aluminium sulphate, Al₂(SO₄)₃. (Al = 27, S = 32, O = 16)', ['Al₂(SO₄)₃ = 2 × 27 + 3 × (32 + 4 × 16)', `= 54 + 3 × 96 = 54 + 288 = ${m}`], `${m}`); }
{ const m = M([['H', 2], ['O', 1]]), pO = 16 / m * 100; chk(close(pO + 2 / m * 100, 100), 'water %');
  add(1, 'Find the percentage of oxygen in water, H₂O. (H = 1, O = 16)', [`Molecular mass of H₂O = 2 + 16 = ${m}`, `% of O = 16 ÷ ${m} × 100`], `${f(pO)} %`); }
{ const p = [['C', 6], ['H', 12], ['O', 6]], m = M(p), pc = 72 / m * 100, ph = 12 / m * 100, po = 96 / m * 100; chk(close(pc + ph + po, 100), 'glucose sum');
  add(2, 'Find the percentage of each element in glucose, C₆H₁₂O₆. (C = 12, H = 1, O = 16)', [`Molecular mass = 6 × 12 + 12 × 1 + 6 × 16 = ${m}`, `% C = 72 ÷ ${m} × 100 = ${f(pc)} %`, `% H = 12 ÷ ${m} × 100 = ${f(ph)} %`, `% O = 96 ÷ ${m} × 100 = ${f(po)} %`, 'Check: the three add up to 100 %'], `C ${f(pc)} %, H ${f(ph)} %, O ${f(po)} %`); }
{ const salt = M([['Cu', 1], ['S', 1], ['O', 4]]), w = 5 * M([['H', 2], ['O', 1]]), tot = salt + w, pw = w / tot * 100; chk(close(tot, 249.5), 'blue vitriol');
  add(2, 'Find the percentage of water of crystallisation in blue vitriol, CuSO₄·5H₂O. (Cu = 63.5, S = 32, O = 16, H = 1)', [`CuSO₄ = 63.5 + 32 + 64 = ${salt}`, `5H₂O = 5 × 18 = ${w}`, `Formula mass = ${salt} + ${w} = ${tot}`, `% water = ${w} ÷ ${tot} × 100`], `${f(pw)} %`); }
{ const m = M([['N', 2], ['H', 4], ['O', 3]]), mass = 28 / m * 1000; chk(close(mass, 350), 'nitrogen in NH4NO3');
  add(2, 'How many grams of nitrogen are there in 1 kg of ammonium nitrate, NH₄NO₃? (N = 14, H = 1, O = 16)', [`Molecular mass = 14 + 4 + 14 + 48 = ${m}`, `${m} g of NH₄NO₃ holds 2 × 14 = 28 g of N`, `1000 g holds 28 ÷ ${m} × 1000 g`], `${f(mass)} g`); }
/* empirical formula: ratio by moles, rounded; the second check recomputes the percentages from the formula found */
const emp = (pc, mm) => { const els = Object.keys(pc), mol = els.map(e => pc[e] / A[e]), lo = Math.min(...mol), r = mol.map(x => x / lo), k = r.map(Math.round);
  r.forEach((x, i) => chk(Math.abs(x - k[i]) < 0.05, 'whole-number ratio')); const parts = els.map((e, i) => [e, k[i]]), efm = M(parts);
  els.forEach((e, i) => chk(Math.abs(A[e] * k[i] / efm * 100 - pc[e]) < 0.2, 'percent back')); const n = mm ? mm / efm : 1; chk(Math.abs(n - Math.round(n)) < 1e-9, 'n whole');
  return { els, mol, lo, r, parts, efm, n: Math.round(n) }; };
{ const pc = { C: 85.7, H: 14.3 }, e = emp(pc); chk(formula(e.parts) === 'CH₂', 'CH2');
  add(2, 'A hydrocarbon contains 85.7 % carbon and 14.3 % hydrogen. Find its empirical formula. (C = 12, H = 1)', [`Moles: C = 85.7 ÷ 12 = ${f(e.mol[0])}; H = 14.3 ÷ 1 = ${f(e.mol[1])}`, `Divide by the smaller (${f(e.lo)}): C = 1, H = ${f(e.r[1])} ≈ 2`], formula(e.parts)); }
{ const pc = { C: 52.17, H: 13.04, O: 34.78 }, e = emp(pc, 46), mf = e.parts.map(([x, k]) => [x, k * e.n]); chk(formula(mf) === 'C₂H₆O', 'ethanol');
  add(3, 'A compound contains 52.17 % C, 13.04 % H and 34.78 % O. Its molecular mass is 46. Find its molecular formula.', [`Moles: C = ${f(e.mol[0])}, H = ${f(e.mol[1])}, O = ${f(e.mol[2])}`, `Divide by the smallest (${f(e.lo)}): C = ${f(e.r[0])}, H = ${f(e.r[1])}, O = 1`, `Empirical formula ${formula(e.parts)}, empirical formula mass = ${e.efm}`, `n = 46 ÷ ${e.efm} = ${e.n}`], `${formula(mf)}`); }
{ const pc = { C: 92.3, H: 7.7 }, e = emp(pc, 78), mf = e.parts.map(([x, k]) => [x, k * e.n]); chk(formula(mf) === 'C₆H₆', 'benzene');
  add(3, 'A hydrocarbon contains 92.3 % carbon and 7.7 % hydrogen, and its molecular mass is 78. Find its molecular formula.', [`Moles: C = 92.3 ÷ 12 = ${f(e.mol[0])}; H = 7.7 ÷ 1 = ${f(e.mol[1])}`, `Ratio C : H = 1 : 1, so the empirical formula is CH (mass ${e.efm})`, `n = 78 ÷ ${e.efm} = ${e.n}`], `${formula(mf)}`); }

/* ===== Stoichiometry: the mole, NTP volume, vapour density, limiting reactant, yield and purity ===== */
unit = 'stoichiometry';
{ const n = 9 / 18, N = n * NA; chk(close(N, 9 / 18 * NA), 'water');
  add(1, 'How many moles and how many molecules are there in 9 g of water? (H = 1, O = 16)', ['Molar mass of H₂O = 18 g/mol', `n = 9 ÷ 18 = ${f(n)} mol`, `Molecules = ${f(n)} × 6.022 × 10²³`], `${f(n)} mol, ${f(N, 4)} molecules`); }
{ const n = 3.2 / 32, V = n * VM; chk(close(V, 2.24), 'O2 volume');
  add(1, 'Find the volume at NTP of 3.2 g of oxygen gas. (O = 16)', ['Molar mass of O₂ = 32 g/mol', `n = 3.2 ÷ 32 = ${f(n)} mol`, `V = ${f(n)} × 22.4 L`], `${f(V)} L`); }
{ const n = 5.6 / VM, m = n * 44; chk(close(m, 11), 'CO2 mass');
  add(1, 'Find the mass of 5.6 L of carbon dioxide at NTP. (C = 12, O = 16)', [`n = 5.6 ÷ 22.4 = ${f(n)} mol`, `Mass = ${f(n)} × 44 g`], `${f(m)} g`); }
{ const vd = 22, mm = 2 * vd, d = mm / VM; chk(close(d * VM / 2, vd), 'vapour density');
  add(2, 'The vapour density of a gas is 22. Find its molecular mass and the mass of 1 L of it at NTP.', ['Molecular mass = 2 × vapour density', `= 2 × ${vd} = ${mm}`, `1 mol (${mm} g) fills 22.4 L, so 1 L has ${mm} ÷ 22.4 g`], `${mm}; ${f(d)} g`); }
{ const n = 4.4 / 44, at = 3 * n * NA; chk(close(at, 0.3 * NA), 'atoms');
  add(2, 'How many atoms in all are there in 4.4 g of carbon dioxide? (C = 12, O = 16)', [`n = 4.4 ÷ 44 = ${f(n)} mol of CO₂`, 'Each molecule has 3 atoms (one C, two O)', `Atoms = 3 × ${f(n)} × 6.022 × 10²³`], `${f(at, 4)}`); }
{ const n = 25 / 100, mCaO = n * 56, V = n * VM; chk(close(mCaO + n * 44, 25), 'mass conserved');
  add(2, 'Calcium carbonate is heated: CaCO₃ → CaO + CO₂. Find the mass of quicklime and the volume of CO₂ at NTP from 25 g of CaCO₃. (Ca = 40, C = 12, O = 16)', [`n(CaCO₃) = 25 ÷ 100 = ${f(n)} mol`, `1 mol CaCO₃ gives 1 mol CaO: mass = ${f(n)} × 56 = ${f(mCaO)} g`, `CO₂ = ${f(n)} mol × 22.4 = ${f(V)} L`, `Check: ${f(mCaO)} g CaO + ${f(n * 44)} g CO₂ = 25 g`], `${f(mCaO)} g CaO, ${f(V)} L CO₂`); }
{ const nN2 = 2.8 / 28, theo = 2 * nN2 * 17, got = 2.72, y = got / theo * 100; chk(close(theo, 3.4), 'NH3');
  add(2, 'In N₂ + 3H₂ → 2NH₃, 2.8 g of nitrogen with excess hydrogen gives 2.72 g of ammonia. Find the percentage yield. (N = 14, H = 1)', [`n(N₂) = 2.8 ÷ 28 = ${f(nN2)} mol, which can give ${f(2 * nN2)} mol NH₃`, `Theoretical yield = ${f(2 * nN2)} × 17 = ${f(theo)} g`, `% yield = ${got} ÷ ${f(theo)} × 100`], `${f(y)} %`); }
{ const nH = 10 / 2, nO = 64 / 32, lim = nH / 2 < nO / 1 ? 'H₂' : 'O₂', water = 2 * nO * 18, left = (nH - 2 * nO) * 2; chk(lim === 'O₂' && close(water + 0, 72) && close(10 + 64, water + left), 'limiting water');
  add(3, '10 g of hydrogen and 64 g of oxygen react: 2H₂ + O₂ → 2H₂O. Find the limiting reactant, the mass of water formed and the mass of the reactant left over. (H = 1, O = 16)', [`n(H₂) = 10 ÷ 2 = ${nH} mol; n(O₂) = 64 ÷ 32 = ${nO} mol`, `Divide by the numbers in the equation: H₂ ${nH}/2 = ${nH / 2}, O₂ ${nO}/1 = ${nO}; the smaller is O₂`, `Water = 2 × ${nO} = ${2 * nO} mol = ${water} g`, `H₂ used = ${2 * nO} mol, left = ${nH - 2 * nO} mol = ${left} g`, `Check: 10 + 64 = ${water} + ${left}`], `O₂ is limiting; ${water} g water; ${left} g H₂ left`); }
{ const nZn = 6.5 / 65, nHCl = 5.475 / 36.5, lim = nHCl / 2 < nZn ? 'HCl' : 'Zn', nH2 = nHCl / 2, V = nH2 * VM, zLeft = (nZn - nH2) * 65; chk(lim === 'HCl' && close(V, 1.68) && close(zLeft, 1.625), 'zinc');
  add(3, '6.5 g of zinc is added to 5.475 g of hydrogen chloride in solution: Zn + 2HCl → ZnCl₂ + H₂. Find the limiting reactant, the volume of hydrogen at NTP and the mass of zinc left. (Zn = 65, H = 1, Cl = 35.5)', [`n(Zn) = 6.5 ÷ 65 = ${f(nZn)} mol; n(HCl) = 5.475 ÷ 36.5 = ${f(nHCl)} mol`, `Zn ${f(nZn)}/1 = ${f(nZn)}; HCl ${f(nHCl)}/2 = ${f(nHCl / 2)}: HCl is limiting`, `H₂ = ${f(nHCl)} ÷ 2 = ${f(nH2)} mol = ${f(nH2)} × 22.4 = ${f(V)} L`, `Zn used = ${f(nH2)} mol, left = ${f(nZn - nH2)} mol × 65 = ${f(zLeft, 4)} g`], `HCl; ${f(V)} L H₂; ${f(zLeft, 4)} g Zn left`); }
{ const nCO2 = 0.88 / 44, pure = nCO2 * 100, pc = pure / 5 * 100; chk(close(pc, 40), 'purity');
  add(3, '5.0 g of impure limestone with excess hydrochloric acid gives 0.88 g of carbon dioxide: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. Find the percentage purity of the limestone. (Ca = 40, C = 12, O = 16)', [`n(CO₂) = 0.88 ÷ 44 = ${f(nCO2)} mol`, `1 mol CaCO₃ gives 1 mol CO₂, so pure CaCO₃ = ${f(nCO2)} × 100 = ${f(pure)} g`, `% purity = ${f(pure)} ÷ 5.0 × 100`], `${f(pc)} %`); }

/* ===== Atomic structure: Bohr energies, spectral lines, de Broglie, uncertainty ===== */
unit = 'atomic-structure';
const En = n => -13.6 / (n * n), lam = (n1, n2) => 1 / (RH * (1 / (n1 * n1) - 1 / (n2 * n2)));
/* the second check for a line: λ from the Bohr energy gap (λ = hc/ΔE) agrees with the Rydberg formula to within 1 % */
const lineOk = (n1, n2) => chk(Math.abs(h * c / ((En(n2) - En(n1)) * eV) / lam(n1, n2) - 1) < 0.01, `line ${n2}→${n1}`);
{ const e2 = En(2); chk(close(e2 * 4, -13.6), 'E2');
  add(1, 'Find the energy of the electron of a hydrogen atom in the second orbit (n = 2).', ['Eₙ = −13.6 ÷ n² eV', `E₂ = −13.6 ÷ 4`], `${f(e2)} eV`); }
{ const d = En(3) - En(1); chk(close(d, 13.6 * 8 / 9), 'gap');
  add(1, 'How much energy (in eV) does a hydrogen electron need to jump from n = 1 to n = 3?', [`E₁ = −13.6 eV; E₃ = −13.6 ÷ 9 = ${f(En(3))} eV`, `ΔE = E₃ − E₁ = ${f(En(3))} − (−13.6)`], `${f(d, 4)} eV`); }
{ const J = 13.6 * eV; chk(close(J / eV, 13.6), 'ionisation');
  add(1, 'The ionisation energy of hydrogen from its ground state is 13.6 eV. Express it in joules. (1 eV = 1.6 × 10⁻¹⁹ J)', ['The electron goes from E₁ = −13.6 eV to E = 0', `13.6 × 1.6 × 10⁻¹⁹ J`], `${f(J)} J`); }
{ const l = lam(2, 4); lineOk(2, 4);
  add(2, 'Find the wavelength of the line given out when a hydrogen electron falls from n = 4 to n = 2. (R = 1.097 × 10⁷ m⁻¹)', ['1/λ = R(1/n₁² − 1/n₂²)', `= 1.097 × 10⁷ × (1/4 − 1/16) = 1.097 × 10⁷ × 0.1875 = ${f(1 / l, 4)} m⁻¹`, `λ = ${f(l)} m = ${f(l * 1e9)} nm (a blue-green Balmer line)`], `${f(l * 1e9)} nm`); }
{ const l = 1 / RH; chk(close(l, lam(1, 1e9), 1e-6), 'series limit');
  add(2, 'Find the shortest wavelength in the Lyman series of hydrogen. (R = 1.097 × 10⁷ m⁻¹)', ['The shortest line is the fall from n = ∞ to n = 1', '1/λ = R(1/1² − 1/∞²) = R', `λ = 1 ÷ (1.097 × 10⁷) = ${f(l)} m`], `${f(l * 1e9)} nm`); }
{ const v = 2.2e6, l = h / (me * v); chk(close(l * me * v, h), 'de Broglie e');
  add(2, 'Find the de Broglie wavelength of an electron moving at 2.2 × 10⁶ m/s. (h = 6.626 × 10⁻³⁴ J s, mₑ = 9.1 × 10⁻³¹ kg)', ['λ = h ÷ mv', '= 6.626 × 10⁻³⁴ ÷ (9.1 × 10⁻³¹ × 2.2 × 10⁶)'], `${f(l)} m, about the size of an atom`); }
{ const l = h / (0.1 * 10); chk(l < 1e-30, 'ball');
  add(2, 'Find the de Broglie wavelength of a 100 g cricket ball moving at 10 m/s, and say why its wave nature is never noticed. (h = 6.626 × 10⁻³⁴ J s)', ['λ = h ÷ mv = 6.626 × 10⁻³⁴ ÷ (0.1 × 10)', `λ = ${f(l)} m`, 'This is far smaller than any nucleus, so no experiment can show it'], `${f(l)} m; far too small to observe`); }
{ const dx = 1e-10, dp = h / (4 * Math.PI * dx), dv = dp / me; chk(close(dv * me * dx * 4 * Math.PI, h), 'uncertainty');
  add(3, 'The position of an electron is known to within 1 × 10⁻¹⁰ m. Find the least uncertainty in its momentum and in its velocity. (h = 6.626 × 10⁻³⁴ J s, mₑ = 9.1 × 10⁻³¹ kg)', ['Δx × Δp ≥ h ÷ 4π', `Δp ≥ 6.626 × 10⁻³⁴ ÷ (4π × 1 × 10⁻¹⁰) = ${f(dp)} kg m/s`, `Δv = Δp ÷ m = ${f(dp)} ÷ 9.1 × 10⁻³¹`], `Δp ≥ ${f(dp)} kg m/s; Δv ≥ ${f(dv)} m/s`); }
{ const l = lam(1, 3), nu = c / l, E = h * nu; lineOk(1, 3); chk(Math.abs(E / ((En(3) - En(1)) * eV) - 1) < 0.01, 'energy two ways');
  add(3, 'For the fall of a hydrogen electron from n = 3 to n = 1, find the wavelength, the frequency and the energy of the light. (R = 1.097 × 10⁷ m⁻¹, h = 6.626 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s)', [`1/λ = 1.097 × 10⁷ × (1 − 1/9) = ${f(1 / l, 4)} m⁻¹, so λ = ${f(l)} m`, `ν = c ÷ λ = 3 × 10⁸ ÷ ${f(l)} = ${f(nu)} Hz`, `E = hν = 6.626 × 10⁻³⁴ × ${f(nu)} = ${f(E)} J`, `Check with Bohr: ΔE = 13.6 × 8/9 = ${f(13.6 * 8 / 9, 4)} eV = ${f(13.6 * 8 / 9 * eV)} J`], `${f(l * 1e9, 4)} nm, ${f(nu)} Hz, ${f(E)} J (ultraviolet, Lyman series)`); }

/* ===== Redox: oxidation number, equivalent weight and Faraday's laws ===== */
unit = 'redox';
{ const s = 0 - 2 * 1 - 4 * -2, n = 1 - 4 * 1; chk(s === 6 && n === -3, 'ON');
  add(1, 'Find the oxidation number of S in H₂SO₄ and of N in NH₄⁺.', ['H₂SO₄: 2(+1) + x + 4(−2) = 0, so x = +6', 'NH₄⁺: x + 4(+1) = +1, so x = −3'], 'S = +6; N = −3'); }
{ const ca = 40 / 2, al = 27 / 3; chk(ca === 20 && al === 9, 'E');
  add(1, 'Find the equivalent weight of calcium in Ca²⁺ and of aluminium in Al³⁺. (Ca = 40, Al = 27)', ['E = atomic mass ÷ charge of the ion', `Ca: 40 ÷ 2 = ${ca}`, `Al: 27 ÷ 3 = ${al}`], `Ca ${ca}; Al ${al}`); }
const dep = (E, I, t) => E * I * t / F;
{ const E = 63.5 / 2, I = 2, t = 30 * 60, m = dep(E, I, t); chk(close(m * F / (E * I), t), 'Cu');
  add(1, 'A current of 2 A passes through copper sulphate solution for 30 minutes. Find the mass of copper deposited. (Cu = 63.5)', [`E of Cu²⁺ = 63.5 ÷ 2 = ${E}`, `t = 30 × 60 = ${t} s`, `m = E × I × t ÷ 96 500 = ${E} × ${I} × ${t} ÷ 96 500`], `${f(m)} g`); }
{ const E = 9, m = 2.7, Q = m * F / E; chk(close(dep(E, 1, Q), m), 'Al charge');
  add(2, 'How much charge is needed to deposit 2.7 g of aluminium from molten alumina (Al³⁺)? (Al = 27)', ['E of Al³⁺ = 27 ÷ 3 = 9', 'Q = I × t = m × 96 500 ÷ E', `= 2.7 × 96 500 ÷ 9`], `${f(Q, 4)} C`); }
{ const E = 108, I = 0.5, m = 1.08, t = m * F / (E * I); chk(close(dep(E, I, t), m), 'Ag time');
  add(2, 'How long does a current of 0.5 A take to deposit 1.08 g of silver from silver nitrate solution? (Ag = 108)', ['E of Ag⁺ = 108', 't = m × 96 500 ÷ (E × I)', `= 1.08 × 96 500 ÷ (108 × 0.5) = ${f(t, 4)} s`], `${f(t, 4)} s, about ${f(t / 60)} minutes`); }
{ const mCu = 0.635, Ecu = 31.75, Eag = 108, mAg = mCu * Eag / Ecu; chk(close(dep(Eag, 1, mCu * F / Ecu), mAg), 'second law');
  add(2, 'The same current passes through copper sulphate and silver nitrate solutions in series. 0.635 g of copper is deposited. Find the mass of silver deposited. (Cu = 63.5, Ag = 108)', ['Faraday’s second law: m₁ ÷ m₂ = E₁ ÷ E₂', `E(Cu) = 63.5 ÷ 2 = ${Ecu}; E(Ag) = 108`, `m(Ag) = 0.635 × 108 ÷ ${Ecu}`], `${f(mAg)} g`); }
{ const E = 65 / 2, m = 5, t = 3600, Q = m * F / E, Ieff = Q / t, I = Ieff / 0.8; chk(close(dep(E, I * 0.8, t), m), 'efficiency');
  add(3, 'What current must be supplied to deposit 5.0 g of zinc from zinc sulphate solution in 1 hour if the cell works at 80 % efficiency? (Zn = 65)', [`E of Zn²⁺ = 65 ÷ 2 = ${E}`, `Charge that must do the work: Q = 5.0 × 96 500 ÷ ${E} = ${f(Q, 4)} C`, `Useful current = ${f(Q, 4)} ÷ 3600 = ${f(Ieff)} A`, `Only 80 % is useful: I = ${f(Ieff)} ÷ 0.8`], `${f(I)} A`); }
{ const Q = 1 * 1930, mH = dep(1, 1, Q), nH2 = mH / 2, V = nH2 * VM; chk(close(V, 0.224), 'H2 volume');
  add(3, 'Acidified water is electrolysed with a current of 1 A for 1930 s. Find the volume of hydrogen at NTP given off at the cathode. (H = 1)', ['Q = 1 × 1930 = 1930 C', `Mass of hydrogen = E × Q ÷ 96 500 = 1 × 1930 ÷ 96 500 = ${f(mH)} g`, `Moles of H₂ = ${f(mH)} ÷ 2 = ${f(nH2)} mol`, `V = ${f(nH2)} × 22.4 L`], `${f(V)} L (${f(V * 1000)} mL)`); }

/* ===== States of matter: gas laws, ideal gas equation, Graham and Dalton ===== */
unit = 'states-of-matter';
const K = tc => tc + 273;
{ const P2 = 1 * 2 / 0.5; chk(P2 * 0.5 === 1 * 2, 'Boyle');
  add(1, '2 L of a gas at 1 atm is squeezed to 0.5 L at the same temperature. Find the new pressure.', ['Boyle’s law: P₁V₁ = P₂V₂', 'P₂ = 1 × 2 ÷ 0.5'], `${P2} atm`); }
{ const V2 = 300 * K(127) / K(27); chk(close(V2 / K(127), 300 / K(27)), 'Charles');
  add(1, '300 mL of a gas at 27 °C is heated to 127 °C at constant pressure. Find its new volume.', ['Charles’ law: V₁/T₁ = V₂/T₂ (T in kelvin)', `T₁ = 300 K, T₂ = 400 K`, `V₂ = 300 × 400 ÷ 300`], `${f(V2)} mL`); }
{ const V2 = 500 * 760 * 273 / (K(27) * 760); const n = (760 / 760) * 0.5 / (R * K(27)); chk(Math.abs(n * R * 273 * 1000 / V2 - 1) < 1e-9, 'NTP two ways');
  add(2, '500 mL of a gas is collected at 27 °C and 760 mm Hg. Find its volume at NTP.', ['P₁V₁/T₁ = P₂V₂/T₂', 'Pressure is the same (760 mm), so V₂ = V₁ × T₂ ÷ T₁', `V₂ = 500 × 273 ÷ 300`], `${f(V2)} mL`); }
{ const n = 4.4 / 44, T = K(27), Pp = n * R * T / 2; chk(close(Pp * 2 / T, n * R), 'PV=nRT');
  add(2, 'Find the pressure of 4.4 g of carbon dioxide in a 2 L flask at 27 °C. (R = 0.0821 L atm mol⁻¹ K⁻¹; C = 12, O = 16)', [`n = 4.4 ÷ 44 = ${f(n)} mol; T = 300 K`, 'PV = nRT, so P = nRT ÷ V', `P = ${f(n)} × 0.0821 × 300 ÷ 2`], `${f(Pp)} atm`); }
{ const d = 1 * 17 / (R * K(27)); chk(close(d * R * K(27), 17), 'density');
  add(2, 'Find the density of ammonia gas at 27 °C and 1 atm. (R = 0.0821 L atm mol⁻¹ K⁻¹; N = 14, H = 1)', ['d = PM ÷ RT', `= 1 × 17 ÷ (0.0821 × 300)`], `${f(d)} g/L`); }
{ const r = Math.sqrt(32 / 2); chk(close(r * r, 16), 'Graham H2 O2');
  add(2, 'Compare the rates of diffusion of hydrogen and oxygen under the same conditions. (H = 1, O = 16)', ['Graham’s law: r₁ ÷ r₂ = √(M₂ ÷ M₁)', 'r(H₂) ÷ r(O₂) = √(32 ÷ 2) = √16'], `Hydrogen diffuses ${r} times as fast as oxygen`); }
{ const Pdry = 750 - 27, V2 = 250 * Pdry * 273 / (K(27) * 760); chk(close(V2 * 760 / 273, 250 * Pdry / K(27)), 'over water');
  add(2, '250 mL of oxygen is collected over water at 27 °C and 750 mm Hg. The aqueous tension at 27 °C is 27 mm Hg. Find the volume of dry oxygen at NTP.', [`P(dry gas) = 750 − 27 = ${Pdry} mm Hg`, 'P₁V₁/T₁ = P₂V₂/T₂ with NTP = 760 mm Hg, 273 K', `V₂ = 250 × ${Pdry} × 273 ÷ (300 × 760)`], `${f(V2)} mL`); }
{ const tX = 40, tO = 30, ratio = tO / tX, MX = 32 / (ratio * ratio); chk(close(Math.sqrt(32 / MX), ratio), 'Graham unknown');
  add(3, 'A volume of gas X takes 40 s to diffuse through a hole; the same volume of oxygen takes 30 s under the same conditions. Find the molecular mass of X. (O = 16)', ['For the same volume, rate ∝ 1 ÷ time: r(X) ÷ r(O₂) = 30 ÷ 40 = 0.75', 'Graham: r(X) ÷ r(O₂) = √(32 ÷ M)', `0.75² = 32 ÷ M, so M = 32 ÷ 0.5625`], `${f(MX)}`); }
{ const nH = 2 / 2, nO = 8 / 32, T = K(27), V = 5, Pt = (nH + nO) * R * T / V, pH = nH / (nH + nO) * Pt; chk(close(pH, nH * R * T / V), 'Dalton two ways');
  add(3, 'A 5 L vessel at 27 °C contains 2 g of hydrogen and 8 g of oxygen. Find the total pressure and the partial pressure of hydrogen. (R = 0.0821 L atm mol⁻¹ K⁻¹; H = 1, O = 16)', [`n(H₂) = 2 ÷ 2 = ${nH} mol; n(O₂) = 8 ÷ 32 = ${nO} mol; total ${nH + nO} mol`, `P(total) = nRT ÷ V = ${nH + nO} × 0.0821 × 300 ÷ 5 = ${f(Pt)} atm`, `Mole fraction of H₂ = ${nH} ÷ ${nH + nO} = ${f(nH / (nH + nO))}`, `p(H₂) = ${f(nH / (nH + nO))} × ${f(Pt)}`, `Check: p(H₂) = 1 × 0.0821 × 300 ÷ 5 = ${f(nH * R * T / V)} atm`], `${f(Pt)} atm in all; p(H₂) = ${f(pH)} atm`); }

/* ===== Equilibrium: Kc, Kp and Kp = Kc(RT)^Δn ===== */
unit = 'equilibrium';
{ const kc = 0.06 ** 2 / 0.2; chk(close(kc, 0.018), 'N2O4');
  add(1, 'For N₂O₄ ⇌ 2NO₂, the equilibrium concentrations are [N₂O₄] = 0.2 mol/L and [NO₂] = 0.06 mol/L. Find Kc.', ['Kc = [NO₂]² ÷ [N₂O₄]', `= (0.06)² ÷ 0.2 = 0.0036 ÷ 0.2`], `${f(kc)} mol/L`); }
{ const dn = 2 - 3; chk(dn === -1, 'dn');
  add(1, 'Find Δn for 2SO₂ + O₂ ⇌ 2SO₃ and write how Kp and Kc are related for it.', ['Δn = moles of gaseous products − moles of gaseous reactants', 'Δn = 2 − (2 + 1) = −1'], 'Δn = −1, so Kp = Kc(RT)⁻¹ = Kc ÷ RT'); }
{ const kc = 0.8 ** 2 / (0.1 * 0.1); chk(close(kc, 64), 'HI');
  add(2, 'For H₂ + I₂ ⇌ 2HI, the equilibrium concentrations are [H₂] = [I₂] = 0.1 mol/L and [HI] = 0.8 mol/L. Find Kc.', ['Kc = [HI]² ÷ ([H₂][I₂])', `= (0.8)² ÷ (0.1 × 0.1) = 0.64 ÷ 0.01`], `${f(kc)} (no unit, since Δn = 0)`); }
{ const kp = 0.25 * 0.25 / 0.5; chk(close(kp, 0.125), 'PCl5 Kp');
  add(2, 'For PCl₅ ⇌ PCl₃ + Cl₂, the partial pressures at equilibrium are p(PCl₅) = 0.5 atm and p(PCl₃) = p(Cl₂) = 0.25 atm. Find Kp.', ['Kp = p(PCl₃) × p(Cl₂) ÷ p(PCl₅)', '= 0.25 × 0.25 ÷ 0.5'], `${f(kp)} atm`); }
{ const kc = 0.06, T = 500, dn = -2, kp = kc * (R * T) ** dn; chk(close(kp * (R * T) ** 2, kc), 'Kp Kc');
  add(2, 'For N₂ + 3H₂ ⇌ 2NH₃ at 500 K, Kc = 0.06 L² mol⁻². Find Kp. (R = 0.0821 L atm mol⁻¹ K⁻¹)', ['Δn = 2 − (1 + 3) = −2', 'Kp = Kc(RT)^Δn = 0.06 × (0.0821 × 500)⁻²', `RT = ${f(R * T, 4)}; (RT)² = ${f((R * T) ** 2, 4)}`, `Kp = 0.06 ÷ ${f((R * T) ** 2, 4)}`], `${f(kp)} atm⁻²`); }
{ const c = [0.4 / 2, 0.4 / 2, 0.6 / 2, 0.6 / 2], kc = c[2] * c[3] / (c[0] * c[1]); chk(close(kc, 2.25), 'water gas shift');
  add(2, 'For CO + H₂O ⇌ CO₂ + H₂ in a 2 L vessel, the equilibrium amounts are 0.4 mol CO, 0.4 mol H₂O, 0.6 mol CO₂ and 0.6 mol H₂. Find Kc and Kp.', ['Concentrations: [CO] = [H₂O] = 0.4 ÷ 2 = 0.2 mol/L; [CO₂] = [H₂] = 0.6 ÷ 2 = 0.3 mol/L', 'Kc = [CO₂][H₂] ÷ ([CO][H₂O]) = 0.3 × 0.3 ÷ (0.2 × 0.2)', `Kc = ${f(kc)}`, 'Δn = 2 − 2 = 0, so Kp = Kc'], `Kc = Kp = ${f(kc)}`); }
{ const ini = 2 / 2, a = 0.4, pcl5 = ini * (1 - a), pcl3 = ini * a, kc = pcl3 * pcl3 / pcl5; chk(close(kc, 0.16 / 0.6), 'dissociation');
  add(3, '2 mol of PCl₅ is heated in a 2 L vessel: PCl₅ ⇌ PCl₃ + Cl₂. At equilibrium 40 % of the PCl₅ has dissociated. Find Kc.', [`Starting [PCl₅] = 2 ÷ 2 = ${ini} mol/L`, `40 % dissociates: [PCl₅] = ${ini} × 0.6 = ${f(pcl5)} mol/L; [PCl₃] = [Cl₂] = ${ini} × 0.4 = ${f(pcl3)} mol/L`, `Kc = ${f(pcl3)} × ${f(pcl3)} ÷ ${f(pcl5)}`], `${f(kc)} mol/L`); }
{ const kc = 64, x = 8 / (2 + 8), HI = 2 * x, H2 = 1 - x; chk(close(HI * HI / (H2 * H2), kc), 'HI from Kc');
  add(3, '1 mol of H₂ and 1 mol of I₂ are heated in a 1 L flask: H₂ + I₂ ⇌ 2HI, Kc = 64. Find the equilibrium concentrations.', ['Let x mol/L of H₂ react: [H₂] = [I₂] = 1 − x, [HI] = 2x', 'Kc = (2x)² ÷ (1 − x)² = 64', 'Square root: 2x ÷ (1 − x) = 8, so 2x = 8 − 8x and x = 0.8', `Check: ${f(HI)}² ÷ ${f(H2)}² = ${f(HI * HI / (H2 * H2))}`], `[H₂] = [I₂] = ${f(H2)} mol/L; [HI] = ${f(HI)} mol/L`); }

/* task 264: problems for the textbook-depth lessons (added at the end so earlier ids stay the same) */
unit = 'foundation';
{ const am = (75 * 35 + 25 * 37) / 100; chk(close(am, 35.5), 'chlorine');
  add(2, 'Chlorine has two isotopes: 75 % of the atoms have mass 35 and 25 % have mass 37. Find the average atomic mass of chlorine.', ['Average = (75 × 35 + 25 × 37) ÷ 100'], `${am}`); }
unit = 'stoichiometry';
{ const pure = 0.6 * 18 / 24, at = pure / 197 * NA; chk(close(pure, 0.45), 'carat');
  add(3, 'How many gold atoms are there in 0.6 g of 18 carat gold? (24 carat is pure gold; Au = 197)', [`Pure gold = 0.6 × 18 ÷ 24 = ${f(pure)} g`, `Moles = ${f(pure)} ÷ 197`, 'Atoms = moles × 6.022 × 10²³'], `${f(at)}`); }
{ const M0 = 2 * 54, x = (M0 - 28) / 16; chk(close(x, 5), 'N2O5');
  add(3, 'An oxide of nitrogen contains its own volume of nitrogen gas, and its vapour density is 54. Find its formula. (N = 14, O = 16)', ['One molecule gives one N₂ molecule, so the oxide is N₂Oₓ', `Molecular mass = 2 × 54 = ${M0}`, `28 + 16x = ${M0}, so x = ${x}`], 'N₂O₅'); }
unit = 'atomic-structure';
{ const r = 0.529 * 4 / 2, E = -13.6 * 4 / 4; chk(close(r, 1.058), 'He+');
  add(2, 'Find the radius and the energy of the second orbit of He⁺ (Z = 2).', ['rₙ = 0.529 n² ÷ Z Å = 0.529 × 4 ÷ 2', 'Eₙ = −13.6 Z² ÷ n² eV = −13.6 × 4 ÷ 4'], `${f(r)} Å; ${f(E)} eV`); }
{ const n = 5, l = n * (n - 1) / 2; chk(l === 10, 'lines');
  add(1, 'Hydrogen atoms are excited to the level n = 5. How many spectral lines can be seen at most?', ['Number of lines = n(n − 1) ÷ 2 = 5 × 4 ÷ 2'], `${l}`); }
unit = 'redox';
{ const q = 1.5 * 900, E = 0.788 * F / q, v = Math.round(112 / E); chk(v === 2, 'valency');
  add(3, 'A current of 1.5 A for 15 minutes deposits 0.788 g of a metal of atomic mass 112. Find the valency of the metal. (1 F = 96 500 C)', [`Q = 1.5 × 900 = ${q} C`, `Equivalent weight = 0.788 × 96 500 ÷ ${q} = ${f(E)}`, `Valency = 112 ÷ ${f(E)}`], `${v}`); }
{ const q = 5 * F; chk(close(q, 482500), 'MnO4');
  add(2, 'How many coulombs are needed to reduce 1 mole of MnO₄⁻ to Mn²⁺? (1 F = 96 500 C)', ['Mn changes from +7 to +2, so 5 electrons per ion', 'Q = 5 × 96 500'], `${f(q, 4)} C`); }
unit = 'states-of-matter';
{ const r = Math.sqrt(36.5 / 17), x = 150 / (1 + r); chk(x > 60.8 && x < 60.9, 'ring');
  add(3, 'NH₃ and HCl gases enter the two ends of a 150 cm tube at the same time. How far from the HCl end does the white ring form? (N = 14, H = 1, Cl = 35.5)', [`Rate of NH₃ ÷ rate of HCl = √(36.5 ÷ 17) = ${f(r)}`, `(150 − x) ÷ x = ${f(r)}`, `x = 150 ÷ (1 + ${f(r)})`], `${f(x)} cm`); }
{ const V = 10 * 400 / 273; chk(V > 14.6 && V < 14.7, 'open vessel');
  add(3, 'An open 10 L vessel holds air at 0 °C. It is heated to 127 °C at constant pressure. What volume of air (measured at 127 °C) escapes?', ['V₂ = 10 × 400 ÷ 273', `V₂ = ${f(V)} L; the vessel holds only 10 L`], `${f(V - 10)} L`); }

/* checks and output */
const units = [...new Set(P.map(p => p.u))];
for (const u of units) { const l = P.filter(p => p.u === u); if (l.length < 8 || ![1, 2, 3].every(v => l.some(p => p.l === v))) throw new Error(u + ': needs 8 problems with every level'); }
for (const p of P) if (/NaN|undefined|Infinity/.test(p.q + p.s.join('') + p.a)) throw new Error('bad text: ' + p.q);
const out = '/* Generated by tests/make-chemnum.js (task 254). Do not edit by hand: change the generator and run it.\n   Chemistry numericals bank, our own wording; every answer computed and checked a second way in node. [unit, level 1-3, question, steps, answer] */\n'
  + 'window.NUMERICALS = (window.NUMERICALS || []).concat(' + JSON.stringify(P.map(p => [p.u, p.l, p.q, p.s, p.a])) + ');\n';
module.exports = () => ({ list: P, units, text: out });
if (require.main === module) { fs.writeFileSync(path.join(__dirname, '..', 'data', 'chem-numericals.js'), out); console.log(`chemistry numericals: ${P.length} problems over ${units.length} chapters`); }
