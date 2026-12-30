/* Moving experiments for Chemistry. Same rules as sims.js: a stage of 480 x 320, text on the canvas has no markup. */
(function () {
  'use strict';
  const PI = Math.PI, TAU = 2 * PI, rad = d => d * PI / 180, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, C = window.SIMC, SIM = window.SIM, f = Motion.fmt;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, ease = k => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
  const hash = i => { const x = sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  const ATOM = { H: '#f1f3ff', C: '#8d97d6', N: '#74b9ff', O: '#ff8f80', S: '#ffc43d', F: '#9df0c8', Cl: '#66e2a5', Br: '#e0905a', P: '#cda6ff', B: '#f3b6d8' };
  const DARK = '#141846';

  /* ---------- Data used by the lessons as well ---------- */
  const names = 'Hydrogen,Helium,Lithium,Beryllium,Boron,Carbon,Nitrogen,Oxygen,Fluorine,Neon,Sodium,Magnesium,Aluminium,Silicon,Phosphorus,Sulphur,Chlorine,Argon,Potassium,Calcium,Scandium,Titanium,Vanadium,Chromium,Manganese,Iron,Cobalt,Nickel,Copper,Zinc,Gallium,Germanium,Arsenic,Selenium,Bromine,Krypton'.split(',');
  const syms = 'H,He,Li,Be,B,C,N,O,F,Ne,Na,Mg,Al,Si,P,S,Cl,Ar,K,Ca,Sc,Ti,V,Cr,Mn,Fe,Co,Ni,Cu,Zn,Ga,Ge,As,Se,Br,Kr'.split(',');
  const radii = [53, 31, 167, 112, 87, 67, 56, 48, 42, 38, 190, 145, 118, 111, 98, 88, 79, 71, 243, 194, 184, 176, 171, 166, 161, 156, 152, 149, 145, 142, 136, 125, 114, 103, 94, 88];
  const ion = [1312, 2372, 520, 899.5, 800.6, 1086.5, 1402, 1314, 1681, 2081, 496, 738, 578, 786.5, 1012, 1000, 1251, 1520.6, 419, 590, 633, 659, 651, 653, 717, 762.5, 760, 737, 745.5, 906, 579, 762, 947, 941, 1140, 1351];
  const neg = [2.20, null, .98, 1.57, 2.04, 2.55, 3.04, 3.44, 3.98, null, .93, 1.31, 1.61, 1.90, 2.19, 2.58, 3.16, null, .82, 1.00, 1.36, 1.54, 1.63, 1.66, 1.55, 1.83, 1.88, 1.91, 1.90, 1.65, 1.81, 2.01, 2.18, 2.55, 2.96, 3.00];
  const CHEM = window.CHEM = {
    A: { H: 1, C: 12, N: 14, O: 16, S: 32, Cl: 35.5 },
    mol: [['Water', 'H₂O', [['H', 2], ['O', 1]], '~H2O~'], ['Carbon dioxide', 'CO₂', [['C', 1], ['O', 2]], '~CO2~'], ['Ammonia', 'NH₃', [['N', 1], ['H', 3]], '~NH3~'], ['Methane', 'CH₄', [['C', 1], ['H', 4]], '~CH4~'], ['Glucose', 'C₆H₁₂O₆', [['C', 6], ['H', 12], ['O', 6]], '~CH2O~'], ['Hydrogen peroxide', 'H₂O₂', [['H', 2], ['O', 2]], 'HO'], ['Benzene', 'C₆H₆', [['C', 6], ['H', 6]], 'CH']],
    el: syms.map((s, i) => [s, names[i], radii[i], ion[i], neg[i]]),
    config(z) {
      const order = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2], ['3d', 10], ['4p', 6]], got = {}; let n = z;
      for (const [o, m] of order) { got[o] = Math.min(m, n); n -= got[o]; }
      if (z === 24 || z === 29) { got['4s']--; got['3d']++; }
      return ['1s', '2s', '2p', '3s', '3p', '3d', '4s', '4p'].filter(o => got[o]).map(o => `${o}^{${got[o]}}`).join(' ');
    },
    shape(v) {
      const k = v.b + ',' + v.l, S = { '2,0': ['linear', '180°', '~BeF2~'], '3,0': ['trigonal planar', '120°', '~BF3~'], '4,0': ['tetrahedral', '109.5°', '~CH4~'], '5,0': ['trigonal bipyramidal', '120° and 90°', '~PCl5~'], '6,0': ['octahedral', '90°', '~SF6~'], '2,1': ['bent', 'about 119°', '~SO2~'], '3,1': ['trigonal pyramidal', '107°', '~NH3~'], '2,2': ['bent (V shape)', '104.5°', '~H2O~'] };
      return S[k] || (v.b === 1 && v.l < 3 ? ['linear', 'no angle: only two atoms', 'any two-atom molecule'] : ['not in your course', 'none', 'none']);
    },
    plate: [['Copper', 63.5, 2, '~Cu^2+ + 2e^- → Cu~'], ['Silver', 108, 1, '~Ag^+ + e^- → Ag~'], ['Aluminium', 27, 3, '~Al^3+ + 3e^- → Al~ (from molten salt, not from water)']],
    gas: M => ({ 2: '~H2~', 4: 'He', 16: '~CH4~', 17: '~NH3~', 20: 'Ne', 28: '~N2~ or CO', 30: 'NO', 32: '~O2~', 34: '~H2S~', 36.5: 'HCl', 40: 'Ar', 44: '~CO2~ or ~N2O~', 46: '~NO2~', 48: '~O3~', 64: '~SO2~', 71: '~Cl2~' })[M] || 'no common gas',
    /* Equilibrium constant of N2 + 3H2 = 2NH3 (Gillespie and Beattie equation), ideal gases mixed 1 : 3 */
    k1(T) { const K = T + 273.15; return 10 ** (-2.691122 * Math.log10(K) - 5.519265e-5 * K + 1.848863e-7 * K * K + 2001.6 / K + 2.6899); },
    kp: T => CHEM.k1(T) ** 2,
    haber(v) { const q = CHEM.k1(v.T) * v.P * Math.sqrt(27) / 16; return (2 * q + 1 - Math.sqrt(4 * q + 1)) / (2 * q); },
    speed: T => Math.exp(-100000 / 8.314 * (1 / (T + 273.15) - 1 / 723.15)),
    /* gas, look and smell, burning splint, moist litmus, special test, [litmus before, after], flame, cloud colour, special drawing */
    tests: [
      ['~H2~', 'no colour, no smell', 'burns with a pop', 'no change', 'the flame gives only water, which turns blue cobalt chloride paper pink', ['#74b9ff', '#74b9ff'], 'pop', '#a9b1e4', ['#74b9ff', '#ff9fb8', 'cobalt chloride paper: blue to pink']],
      ['~O2~', 'no colour, no smell', 'burns more brightly', 'no change', 'a glowing splint bursts into flame again', ['#74b9ff', '#74b9ff'], 'big', '#a9b1e4', ['#ff8f80', '#ffc43d', 'glowing splint: lights again']],
      ['~CO2~', 'no colour, faint smell', 'goes out', 'blue turns pale red', 'lime water turns milky', ['#74b9ff', '#ff9fb8'], 'out', '#a9b1e4', ['#39508f', '#f1f3ff', 'lime water: clear to milky']],
      ['~SO2~', 'no colour, smell of burning sulphur', 'goes out', 'blue turns red, then fades', 'orange acidified ~K2Cr2O7~ paper turns green', ['#74b9ff', '#ff8f80'], 'out', '#a9b1e4', ['#ff9a3d', '#3fbf7a', 'dichromate paper: orange to green']],
      ['~NH3~', 'no colour, sharp smell', 'goes out', 'red turns blue', 'a glass rod wet with conc. HCl gives dense white fumes of ~NH4Cl~', ['#ff8f80', '#74b9ff'], 'out', '#a9b1e4', ['#3a4286', '#ffffff', 'rod with conc. HCl: white fumes']],
      ['~Cl2~', 'greenish yellow, choking smell', 'goes out', 'turns red, then loses its colour', 'starch iodide paper turns blue', ['#74b9ff', '#ffffff'], 'out', '#c6e86a', ['#f1f3ff', '#3d4fd6', 'starch iodide paper: white to blue']],
      ['~H2S~', 'no colour, smell of rotten eggs', 'the gas burns with a blue flame', 'blue turns pale red', 'lead acetate paper turns black', ['#74b9ff', '#ff9fb8'], 'blue', '#a9b1e4', ['#f1f3ff', '#0b0e2c', 'lead acetate paper: white to black']],
      ['~O3~', 'pale blue, fishy smell', 'burns more brightly', 'loses its colour', 'mercury loses its shine and sticks to glass; starch iodide paper turns blue', ['#74b9ff', '#ffffff'], 'big', '#9ccfff', ['#f1f3ff', '#3d4fd6', 'starch iodide paper: white to blue']]],
    g2: [['Be', 45, 100, 125], ['Mg', 72, 540, 450], ['Ca', 100, 900, 575], ['Sr', 118, 1290, 635], ['Ba', 135, 1360, 675]],
    series: [[['methane', '~CH4~', -162], ['ethane', '~C2H6~', -89], ['propane', '~C3H8~', -42], ['butane', '~C4H10~', -.5], ['pentane', '~C5H12~', 36], ['hexane', '~C6H14~', 69]], [['methanol', '~CH3OH~', 65], ['ethanol', '~C2H5OH~', 78], ['propan-1-ol', '~C3H7OH~', 97], ['butan-1-ol', '~C4H9OH~', 118], ['pentan-1-ol', '~C5H11OH~', 138], ['hexan-1-ol', '~C6H13OH~', 157]]],
    iso: [
      { type: 'chain isomers', f: '~C4H10~', name: ['butane', '2-methylpropane'], bp: [-.5, -12], say: 'The branched molecule is rounder and touches its neighbours less, so it boils at a lower temperature.' },
      { type: 'position isomers', f: '~C3H8O~', name: ['propan-1-ol', 'propan-2-ol'], bp: [97, 82], say: 'The chain is the same. Only the place of the -OH group is different.' },
      { type: 'functional isomers', f: '~C2H6O~', name: ['ethanol', 'methoxymethane'], bp: [78, -24], say: 'Ethanol has -OH and forms hydrogen bonds. Methoxymethane cannot, so it is a gas.' },
      { type: 'geometrical isomers', f: '~C4H8~', name: ['cis-but-2-ene', 'trans-but-2-ene'], bp: [4, 1], say: 'The double bond cannot rotate, so one form cannot simply turn into the other.' }],
    add: [
      { name: 'propene', out: [['2-bromopropane', 'Markovnikov', 'H goes to the ~CH2~ end, because that gives the more stable 2° carbocation. ~Br^-~ then joins the middle carbon.'], ['1-bromopropane', 'peroxide effect', 'A Br• atom adds first, to the end carbon, because that gives the more stable radical. H comes after.'], ['ethanal and methanal', 'ozonolysis', 'The double bond is cut and each carbon takes one oxygen atom.'], ['propan-2-ol', 'Markovnikov', 'H goes to the end carbon and OH to the middle carbon.']] },
      { name: 'but-2-ene', out: [['2-bromobutane', 'both ways are the same', 'The alkene is symmetrical, so Markovnikov’s rule is not needed.'], ['2-bromobutane', 'both ways are the same', 'Peroxide makes no difference, because the alkene is symmetrical.'], ['two molecules of ethanal', 'ozonolysis', 'A symmetrical alkene gives only one kind of product.'], ['butan-2-ol', 'both ways are the same', 'OH can join either carbon and the product is the same.']] },
      { name: '2-methylpropene', out: [['2-bromo-2-methylpropane', 'Markovnikov', 'The 3° carbocation is very stable, so Br goes to the middle carbon.'], ['1-bromo-2-methylpropane', 'peroxide effect', 'Br joins the end carbon.'], ['propanone and methanal', 'ozonolysis', 'The carbon with two ~CH3~ groups becomes a ketone.'], ['2-methylpropan-2-ol', 'Markovnikov', 'OH joins the carbon that carries two ~CH3~ groups and makes a 3° alcohol.']] }],
    ring: [
      ['none (benzene)', 'any of 6 equal places', 'the same', ['nitrobenzene', 'chlorobenzene'], 'All six carbon atoms are equal, so it does not matter which one is attacked.'],
      ['~-CH3~', 'ortho and para', 'faster', ['o- and p-nitrotoluene', 'o- and p-chlorotoluene'], 'The ~CH3~ group pushes electrons into the ring (+I), mostly felt at ortho and para.'],
      ['-OH', 'ortho and para', 'much faster', ['o- and p-nitrophenol', 'o- and p-chlorophenol'], 'A lone pair of oxygen enters the ring by resonance (+R).'],
      ['-Cl', 'ortho and para', 'slower', ['o- and p-nitrochlorobenzene', 'o- and p-dichlorobenzene'], 'Cl pulls electrons (-I), so the ring is slower, but its lone pair (+R) favours ortho and para.'],
      ['~-NO2~', 'meta', 'much slower', ['m-dinitrobenzene', 'm-nitrochlorobenzene'], 'The ~NO2~ group pulls electrons out of ortho and para (-R), so meta is the least poor place.'],
      ['-COOH', 'meta', 'slower', ['m-nitrobenzoic acid', 'm-chlorobenzoic acid'], 'C=O pulls electrons out of ortho and para (-R), so the new group goes to meta.']],
    cash(q) { const c = [0, -40, -80, -240, -400]; for (let i = 5; i <= 15; i++) c.push(c[i - 1] + 1.5 * q - 30); return c; },
    plant: [
      { name: 'Haber', makes: '~NH3~', cat: 'Fe, with Mo as promoter', cond: '450 to 500°C, 200 to 900 atm', inn: 'N₂ + 3H₂', eq: 'N₂ + 3H₂ ⇌ 2NH₃', hot: 3, back: 'unreacted N₂ and H₂', steps: [['purify', 'N₂, H₂', '~N2~ from air and ~H2~ from natural gas are cleaned, because impurities poison the catalyst.'], ['compress', '200+ atm', 'High pressure favours the side with fewer molecules, which is ammonia.'], ['catalyst', 'Fe, 450°C', 'Hot iron with molybdenum: ~N2 + 3H2 ⇌ 2NH3~. Only a part of the gases reacts each time.'], ['cool', 'liquid NH₃', 'Ammonia becomes liquid and is taken out. The other gases go back and try again.']] },
      { name: 'Ostwald', makes: '~HNO3~', cat: 'platinum gauze', cond: 'about 800°C, then cooled to 50°C', inn: 'NH₃ + air', eq: '4NH₃ + 5O₂ → 4NO + 6H₂O', hot: 2, back: 'NO is used again', steps: [['mix', 'NH₃, air', 'One part of ammonia is mixed with about eight to ten parts of clean air.'], ['catalyst', 'Pt, 800°C', 'On hot platinum: ~4NH3 + 5O2 → 4NO + 6H2O~.'], ['oxidize', 'NO₂, 50°C', 'The gas is cooled and takes more oxygen: ~2NO + O2 → 2NO2~.'], ['absorb', 'HNO₃', 'Water and air change ~NO2~ to nitric acid: ~4NO2 + 2H2O + O2 → 4HNO3~.']] },
      { name: 'Contact', makes: '~H2SO4~', cat: '~V2O5~', cond: '400 to 450°C, 1 to 2 atm', inn: 'S or FeS₂', eq: '2SO₂ + O₂ ⇌ 2SO₃', hot: 3, back: '', steps: [['burn', 'SO₂', 'Sulphur or iron pyrites burns in air and gives ~SO2~.'], ['purify', 'no dust', 'Dust and arsenic oxide are removed, because they poison the catalyst.'], ['catalyst', 'V₂O₅, 450°C', '~2SO2 + O2 ⇌ 2SO3~ on vanadium pentoxide. About 98% changes.'], ['absorb', 'oleum', '~SO3~ dissolves in 98% ~H2SO4~ and makes oleum, which is then diluted with water.']] },
      { name: 'Diaphragm cell', makes: 'NaOH', cat: 'none, it uses electricity', cond: 'about 80 to 90°C, brine solution', inn: 'brine', eq: '2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂', hot: 2, back: 'NaCl is used again', steps: [['purify', 'NaCl, water', '~Ca^2+~ and ~Mg^2+~ are removed from the brine, because they block the diaphragm.'], ['electrolysis', 'Cl₂ and H₂', 'Chlorine comes at the anode, hydrogen at the cathode, and NaOH stays in the solution.'], ['evaporate', '50% NaOH', 'Water is boiled off. Extra NaCl crystallizes and is sent back.'], ['melt, cast', 'NaOH', 'Solid NaOH is made into flakes or pellets.']] },
      { name: 'Solvay', makes: '~Na2CO3~', cat: 'none', cond: 'about 15 to 30°C in the tower', inn: 'brine, NH₃', eq: 'NH₄HCO₃ + NaCl → NaHCO₃ + NH₄Cl', hot: 3, back: 'NH₃ and CO₂ are used again', steps: [['ammonia', 'brine + NH₃', 'Cold, clean brine is filled with ammonia gas.'], ['limestone', 'CO₂', 'Limestone is heated: ~CaCO3 → CaO + CO2~.'], ['tower', 'NaHCO₃ falls', 'Rising ~CO2~ meets falling brine. ~NaHCO3~ is only slightly soluble, so it falls out as a solid.'], ['heat', 'Na₂CO₃', '~2NaHCO3 → Na2CO3 + CO2 + H2O~. This is called calcination.']] },
      { name: 'Urea', makes: '~NH2CONH2~', cat: 'none', cond: '170 to 200°C, 150 to 250 atm', inn: 'NH₃ + CO₂', eq: '2NH₃ + CO₂ → NH₂COONH₄ → urea + H₂O', hot: 2, back: 'unreacted NH₃ and CO₂', steps: [['compress', '200 atm', 'Liquid ammonia and ~CO2~ gas are pressed together.'], ['reactor', 'carbamate', '~2NH3 + CO2 → NH2COONH4~, ammonium carbamate. This gives out heat.'], ['break up', 'urea + H₂O', '~NH2COONH4 → NH2CONH2 + H2O~. Unchanged gases go back.'], ['dry', 'white grains', 'Water is evaporated and the melted urea is sprayed into grains (prills).']] }]
  };

  const ball = (g, x, y, s, r = 13) => { g.circ(x, y, r, ATOM[s] || C.soft, DARK, 1.5); if (r > 8) g.text(s, x, y + r * .36, DARK, Math.round(r * 1.05), 'center', 800); };
  const bond = (g, a, b, n = 1, col = C.soft) => { const L = hyp(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L * 3.5, ny = (b[0] - a[0]) / L * 3.5; for (const k of n === 1 ? [0] : n === 2 ? [-1, 1] : [-1.6, 0, 1.6]) g.line(a[0] + nx * k, a[1] + ny * k, b[0] + nx * k, b[1] + ny * k, col, 2.5); };
  /* Writes a formula with ~ ~ markup as plain text for the canvas */
  const plain = s => s.replace(/~([^~]*)~/g, (_, x) => x.replace(/([A-Za-z)\]])(\d+)/g, (m, a, d) => a + d.replace(/\d/g, n => '₀₁₂₃₄₅₆₇₈₉'[n])).replace(/\^(\d?)([+-])/g, (m, n, q) => (n ? '⁰¹²³⁴⁵⁶⁷⁸⁹'[n] : '') + (q === '+' ? '⁺' : '⁻')));
  const wet = (g, x, y, w, h, t, col) => { const p = [[x, y + h], [x, y]]; for (let i = 0; i <= 20; i++) p.push([x + w * i / 20, y + 2 * sin(i * .9 + t * 3)]); p.push([x + w, y + h]); g.poly(p, null, 0, col); };

  /* ---------- 1. Foundation: molecules come apart into atoms ---------- */
  const hex = (r, a0 = -90) => Array.from({ length: 6 }, (_, i) => [r * cos(rad(a0 + i * 60)), r * sin(rad(a0 + i * 60))]);
  const MOL = [
    { a: [['O', 0, -8], ['H', -26, 12], ['H', 26, 12]], b: [[0, 1], [0, 2]] },
    { a: [['C', 0, 0], ['O', -38, 0], ['O', 38, 0]], b: [[0, 1, 2], [0, 2, 2]] },
    { a: [['N', 0, -10], ['H', -30, 10], ['H', 0, 26], ['H', 30, 10]], b: [[0, 1], [0, 2], [0, 3]] },
    { a: [['C', 0, 0], ['H', 0, -34], ['H', -34, 0], ['H', 34, 0], ['H', 0, 34]], b: [[0, 1], [0, 2], [0, 3], [0, 4]] },
    (() => { const a = [], b = []; for (let i = 0; i < 6; i++) { const x = -90 + i * 36, k = a.length; a.push(['C', x, 6]); if (i) b.push([a.length - 1, a.findIndex(q => q[0] === 'C' && q[1] === x - 36)]); a.push(['O', x, -24]); b.push([k, k + 1, i ? 1 : 2]); a.push(['H', x, 36]); b.push([k, k + 2]); if (i) { a.push(['H', x, -50]); b.push([k + 1, k + 3]); } if (i === 5) { a.push(['H', x + 30, 6]); b.push([k, k + 4]); } } return { a, b }; })(),
    { a: [['O', -17, 0], ['O', 17, 0], ['H', -36, -22], ['H', 36, 22]], b: [[0, 1], [0, 2], [1, 3]] },
    { a: [...hex(30).map(p => ['C', ...p]), ...hex(56).map(p => ['H', ...p])], b: [0, 1, 2, 3, 4, 5].flatMap(i => [[i, (i + 1) % 6, i % 2 ? 1 : 2], [i, i + 6]]) }];
  const mass = m => CHEM.mol[m][2].reduce((s, e) => s + e[1] * CHEM.A[e[0]], 0);
  SIM.foundation = {
    tip: 'Tap the stage for the next substance.', still: 1, tap: v => ({ m: (v.m + 1) % 7 }),
    draw(g, v, t) {
      const M = MOL[v.m], X = CHEM.mol[v.m], els = X[2], T = t % 9, k = T < 1.8 ? 0 : T < 3 ? ease((T - 1.8) / 1.2) : T < 7.6 ? 1 : 1 - ease((T - 7.6) / 1.2), s = v.n === 1 ? 1.3 : v.n === 2 ? (v.m === 4 ? .95 : 1.1) : (v.m === 4 ? .66 : .9), cnt = {};
      const bw = 460 / els.length; els.forEach((e, i) => { const x = 10 + i * bw; g.rect(x + 4, 196, bw - 8, 92, C.wall, null, 8); const p = 100 * e[1] * CHEM.A[e[0]] / mass(v.m); g.rect(x + 4, 292, bw - 8, 8, C.dim, null, 4); g.rect(x + 4, 292, (bw - 8) * p / 100, 8, ATOM[e[0]], null, 4); g.text(`${e[0]}: ${v.n * e[1]} atom${v.n * e[1] > 1 ? 's' : ''}, ${f(p, 1)}%${els.length > 2 ? '' : ' of the mass'}`, x + bw / 2, 316, C.ink, els.length > 2 ? 13 : 14); });
      for (let n = 0; n < v.n; n++) {
        const cx = 480 * (n + .5) / v.n, cy = 108, pos = M.a.map(([e, x, y]) => { const i = cnt[e] = (cnt[e] || 0) + 1, col = els.findIndex(q => q[0] === e), tot = v.n * els[col][1], per = Math.min(tot, Math.ceil(Math.sqrt(tot * 2.4))), rows = Math.ceil(tot / per), gap = Math.min(28, (bw - 24) / per, 80 / rows), bx = 10 + col * bw + bw / 2 + ((i - 1) % per - (per - 1) / 2) * gap, by = 242 + (Math.floor((i - 1) / per) - (rows - 1) / 2) * gap, r0 = (v.m === 4 ? 12 : 15) * s * (e === 'H' ? .8 : 1); return [lerp(cx + x * s, bx, k), lerp(cy + y * s + 2 * sin(t * 2 + n), by, k), lerp(r0, Math.min(12, gap * .45), k), e]; });
        if (k < .3) g.fade(1 - k / .3, () => M.b.forEach(b => bond(g, pos[b[0]], pos[b[1]], b[2] || 1))); pos.forEach(p => ball(g, p[0], p[1], p[3], p[2]));
      }
      g.text(`${v.n > 1 ? v.n + ' molecules of ' : ''}${X[0].toLowerCase()}, ${X[1]}`, 12, 24, C.sun, 18, 'start', 800); g.text('mass ' + mass(v.m), 468, 24, C.soft, 15, 'end');
    },
    goals: [['Find the substance that is 94.1% oxygen', v => v.m === 5], ['Make a group of exactly 10 atoms', v => v.n * CHEM.mol[v.m][2].reduce((s, e) => s + e[1], 0) === 10], ['Find the substance with the simplest formula CH', v => v.m === 6]]
  };

  /* ---------- 2. Limiting reagent ---------- */
  const water = (g, x, y, r = 8) => { g.circ(x - 9, y + 6, r * .72, ATOM.H, DARK, 1.2); g.circ(x + 9, y + 6, r * .72, ATOM.H, DARK, 1.2); g.circ(x, y, r, ATOM.O, DARK, 1.2); }, h2 = (g, x, y) => { g.circ(x - 5.5, y, 6.5, ATOM.H, DARK, 1.2); g.circ(x + 5.5, y, 6.5, ATOM.H, DARK, 1.2); }, o2 = (g, x, y) => { g.circ(x - 7, y, 8.5, ATOM.O, DARK, 1.2); g.circ(x + 7, y, 8.5, ATOM.O, DARK, 1.2); };
  SIM.stoichiometry = {
    tip: 'Tap a box to add one molecule. Tap the number under it to take one away.', still: 6,
    tap: (v, x, y) => x < 130 ? { a: v.a + (y > 262 ? -1 : 1) } : x < 250 ? { b: v.b + (y > 262 ? -1 : 1) } : null,
    draw(g, v, t) {
      const n = Math.min(Math.floor(v.a / 2), v.b), T = t % (n * .8 + 5), P = [[10, 108, 'H₂', v.a], [132, 108, 'O₂', v.b], [318, 152, 'H₂O', 2 * n]];
      P.forEach(([x, w, s, q], i) => { g.rect(x, 52, w, 204, C.wall, i === 2 ? C.ex : C.dim, 10); g.text(s, x + w / 2, 42, i === 2 ? C.ex : C.key, 18, 'center', 800); g.text(q, x + w / 2, 284, C.ink, 22, 'center', 800); });
      const ha = i => [38 + (i % 2) * 52, 76 + Math.floor(i / 2) * 40], ob = i => [160 + (i % 2) * 52, 84 + Math.floor(i / 2) * 62], wa = i => [350 + (i % 2) * 88, 76 + Math.floor(i / 2) * 40], mid = [279, 154], k = i => clamp((T - .6 - i * .8) / .8, 0, 1);
      const burst = [...Array(n).keys()].some(i => Math.abs(k(i) - .5) < .16); if (burst) g.glow(...mid, 44, C.sun, .9); g.arrow(252, 154, 308, 154, C.sun, 4);
      for (let i = 0; i < v.a; i++) { const q = i < 2 * n ? k(Math.floor(i / 2)) : 0, p = ha(i), z = ease(q * 2); if (q < .5) h2(g, lerp(p[0], mid[0], z), lerp(p[1], mid[1], z) + 1.5 * sin(t * 3 + i)); }
      for (let i = 0; i < v.b; i++) { const q = i < n ? k(i) : 0, p = ob(i), z = ease(q * 2); if (q < .5) o2(g, lerp(p[0], mid[0], z), lerp(p[1], mid[1], z) + 1.5 * sin(t * 3 + i + 2)); }
      for (let i = 0; i < 2 * n; i++) { const q = k(Math.floor(i / 2)), p = wa(i), z = ease(q * 2 - 1); if (q >= .5) water(g, lerp(mid[0], p[0], z), lerp(mid[1], p[1], z) + 1.5 * sin(t * 3 + i)); }
      const la = v.a - 2 * n, lb = v.b - n; g.text(!n ? 'Nothing can react yet' : la === 0 && lb === 0 ? 'Nothing is left over' : `Left over: ${[la && la + ' H₂', lb && lb + ' O₂'].filter(Boolean).join(' and ')}`, 240, 310, C.sun, 18, 'center', 800); g.text('2H₂ + O₂ → 2H₂O', 240, 18, C.soft, 15);
    },
    goals: [['Use up everything, with nothing left over', v => v.b > 0 && v.a === 2 * v.b], ['Make 10 molecules of water', v => Math.min(Math.floor(v.a / 2), v.b) === 5], ['Leave exactly 3 molecules of oxygen', v => v.b - Math.min(Math.floor(v.a / 2), v.b) === 3 && v.a > 1]]
  };

  /* ---------- 3. Hydrogen spectrum ---------- */
  const orb = n => 22 + (n - 1) * 25, AC = [156, 166], En = n => 13.6 / (n * n), lamb = v => 91.127 / Math.abs(1 / v.f ** 2 - 1 / v.i ** 2);
  const hue = L => L < 380 || L > 750 ? null : L < 440 ? '#9a6bff' : L < 490 ? '#4fb3ff' : L < 570 ? '#55e07a' : L < 590 ? '#ffe04d' : L < 620 ? '#ffa03d' : '#ff5b4d';
  SIM['atomic-structure'] = {
    tip: 'Drag the two rings: one is where the electron starts, the other is where it lands.', still: 1.6,
    h: v => [[AC[0] + orb(v.i) * cos(-.7), AC[1] + orb(v.i) * sin(-.7), 'i'], [AC[0] + orb(v.f) * cos(2.6), AC[1] + orb(v.f) * sin(2.6), 'f']], drag: (v, x, y, k) => ({ [k]: (hyp(x - AC[0], y - AC[1]) - 22) / 25 + 1 }),
    draw(g, v, t) {
      const up = v.i < v.f, same = v.i === v.f, L = same ? 0 : lamb(v), col = same ? C.soft : hue(L) || (L < 380 ? C.vio : C.bad), T = t % 4.4, a0 = -.7, a = T < 1.2 ? a0 + T * 1.6 : a0 + 1.92 + (T - 1.2) * 2.2, r = lerp(orb(v.i), orb(v.f), ease((T - 1.2) / .5));
      for (let n = 6; n > 0; n--) { g.circ(...AC, orb(n), null, n === v.i || n === v.f ? C.key : C.dim, n === v.i || n === v.f ? 2.2 : 1.3); g.text(n, AC[0], AC[1] - orb(n) + 5, n === v.i || n === v.f ? C.key : C.soft, 12); }
      g.glow(...AC, 20, C.bad, .7); g.circ(...AC, 8, C.bad); const ex = AC[0] + r * cos(a), ey = AC[1] + r * sin(a);
      if (!same && T > .3 && (up ? T < 1.3 : T > 1.4)) { const q = up ? clamp((T - .3) / .9, 0, 1) : (T - 1.4) / 1.6, sx = AC[0] + orb(Math.min(v.i, v.f)) * .7, sy = AC[1] - 20, at = up ? lerp(330, sx, q) : sx + q * 220, p = []; for (let i = 0; i <= 40; i++) p.push([at + i * 1.5 - 30, sy + 9 * sin(i * TAU / (L < 380 ? 6 : L < 750 ? 10 : 18)) * sin(i / 40 * PI)]); g.poly(p, col, 3); }
      g.circ(ex, ey, 7, C.sun, '#fff');
      const Y = n => 290 - (13.6 - En(n)) / 13.6 * 226, x0 = 352, x1 = 462; for (let n = 1; n <= 6; n++) g.line(x0, Y(n), x1, Y(n), n === v.i || n === v.f ? C.key : C.dim, n === v.i || n === v.f ? 3 : 1.6); g.line(x0, 64, x1, 64, C.soft, 1.2, [4, 4]);
      [1, 2, 3].forEach(n => g.text('n = ' + n, x0 - 6, Y(n) + 5, C.soft, 12, 'end')); g.text('0 eV', x1, 58, C.soft, 12, 'end'); g.text('−13.6 eV', x1, 308, C.soft, 12, 'end');
      if (!same) g.arrow(407, Y(v.i), 407, Y(v.f), col, 4); g.text('energy levels, to scale', 407, 40, C.soft, 12);
      g.text(same ? 'Choose two different orbits' : `${f(L, 0)} nm, ${L < 380 ? 'ultraviolet' : L > 750 ? 'infrared' : 'visible light'}`, 12, 22, same ? C.soft : col, 18, 'start', 800); if (!same) g.text(up ? 'The electron absorbs light and goes up' : 'The electron falls and gives out light', 12, 314, C.ink, 14, 'start');
    },
    goals: [['Make red light of 656 nm', v => v.i === 3 && v.f === 2], ['Make infrared light with the electron falling', v => v.i > v.f && v.f >= 3], ['Make the shortest wavelength that these orbits can give', v => v.i === 6 && v.f === 1]]
  };

  /* ---------- 4. Periodic table ---------- */
  const cell = z => { if (z === 1) return [0, 0]; if (z === 2) return [17, 0]; if (z <= 18) { const k = z <= 10 ? z - 3 : z - 11; return [k < 2 ? k : k + 10, z <= 10 ? 1 : 2]; } return [z - 19, 3]; };
  const PV = [2, 3, 4], PMAX = [260, 2500, 4], PNAME = ['atomic radius, pm', 'ionization energy, kJ/mol', 'electronegativity'], gx = z => 44 + (z - 1) * 12.1, gy = (v, q) => 296 - q / PMAX[v.p] * 144;
  SIM['periodic-table'] = {
    tip: 'Tap an element, or drag the dot along the graph.', still: 1.3,
    h: v => [[gx(v.z), gy(v, CHEM.el[v.z - 1][PV[v.p]] || 0), 'z']], drag: (v, x) => ({ z: (x - 44) / 12.1 + 1 }),
    tap: (v, x, y) => { for (let z = 1; z <= 36; z++) { const c = cell(z); if (x >= 6 + c[0] * 26 && x < 32 + c[0] * 26 && y >= 8 + c[1] * 27 && y < 35 + c[1] * 27) return { z }; } return null; },
    draw(g, v, t) {
      const all = CHEM.el.map(e => e[PV[v.p]]), mx = Math.max(...all.filter(Boolean)), mn = Math.min(...all.filter(x => x != null));
      CHEM.el.forEach((e, i) => { const [c, r] = cell(i + 1), q = all[i], k = q == null ? 0 : (q - mn) / (mx - mn), on = v.z === i + 1; g.rect(7 + c * 26, 9 + r * 27, 24, 25, q == null ? C.wall : `rgb(${Math.round(lerp(47, 255, k))},${Math.round(lerp(60, 196, k))},${Math.round(lerp(140, 61, k))})`, on ? '#fff' : null, 4, 2.5 + (on ? Math.abs(sin(t * 4)) : 0)); g.text(e[0], 19 + c * 26, 27 + r * 27, k > .55 ? DARK : C.ink, 13, 'center', 700); });
      const e = CHEM.el[v.z - 1]; g.rect(84, 4, 228, 46, C.wall, C.dim, 8); g.text(`${e[1]}, ${v.z}`, 94, 24, C.sun, 17, 'start', 800); g.text(`${PNAME[v.p].split(',')[0]}: ${e[PV[v.p]] == null ? 'none' : f(e[PV[v.p]]) + ['', ' ', ''][v.p] + [' pm', 'kJ/mol', ''][v.p]}`, 94, 43, C.ink, 14, 'start');
      [3, 11, 19].forEach(z => g.line(gx(z), 152, gx(z), 296, C.dim, 1.2, [3, 4])); g.line(38, 296, 472, 296, C.soft, 1.5); g.line(38, 150, 38, 296, C.soft, 1.5); g.text(PNAME[v.p], 46, 144, C.soft, 12, 'start'); g.text(f(PMAX[v.p]), 34, 158, C.soft, 12, 'end'); g.text('0', 34, 298, C.soft, 12, 'end'); [1, 10, 18, 36].forEach(z => g.text(z, gx(z), 313, C.soft, 12)); g.text('atomic number', 345, 313, C.soft, 12);
      let p = []; const shown = Math.min(36, t * 30), flush = () => { g.poly(p, C.key, 2.2); p = []; }; all.forEach((q, i) => { if (i > shown) return; if (q == null) return flush(); p.push([gx(i + 1), gy(v, q)]); }); flush(); all.forEach((q, i) => i <= shown && q != null && g.circ(gx(i + 1), gy(v, q), 2.6, C.key)); if (e[PV[v.p]] != null) { g.circ(gx(v.z), gy(v, e[PV[v.p]]), 6, C.sun); g.circ(gx(v.z), gy(v, e[PV[v.p]]), 8 + 5 * Math.abs(sin(t * 2)), null, C.sun, 1.5); }
    },
    goals: [['Find the largest of these 36 atoms', v => v.z === 19 && v.p === 0], ['Find the element that is hardest to ionize', v => v.z === 2 && v.p === 1], ['Find the most electronegative element', v => v.z === 9 && v.p === 2]]
  };

  /* ---------- 5. Shapes of molecules ---------- */
  function pairs(v) {
    const n = v.b + v.l, S = (th, ph) => [sin(rad(th)) * cos(rad(ph)), -cos(rad(th)), sin(rad(th)) * sin(rad(ph))], k = v.b + ',' + v.l;
    if (k === '2,1') return [S(120.25, 0), S(120.25, 180), S(0, 0)];
    if (k === '3,1') { const a = Math.asin(sin(rad(53.5)) * 2 / Math.sqrt(3)) * 180 / PI, p = 180 - a; return [S(p, 0), S(p, 120), S(p, 240), S(0, 0)]; }
    if (k === '2,2') return [S(127.75, 0), S(127.75, 180), S(57, 90), S(57, 270)];
    return [[[1, 0, 0]], [[1, 0, 0], [-1, 0, 0]], [S(0, 0), S(120, 0), S(120, 180)], [S(0, 0), S(109.47, 0), S(109.47, 120), S(109.47, 240)], [S(0, 0), S(180, 0), S(90, 0), S(90, 120), S(90, 240)], [S(0, 0), S(180, 0), S(90, 0), S(90, 90), S(90, 180), S(90, 270)]][Math.min(6, n) - 1];
  }
  SIM.bonding = {
    tip: 'Tap the stage to change one bond pair into a lone pair.', still: .7,
    tap: v => v.b + v.l === 4 && v.l < 2 ? { b: v.b - 1, l: v.l + 1 } : { b: 4, l: 0 },
    draw(g, v, t) {
      const D = pairs(v), a = t * .6 + .5, grow = ease(t * 2 + .25), flat = v.b + v.l === 2 || v.b + ',' + v.l === '2,1' ? .35 * sin(t * .8) : a, cx = 190, cy = 168, tilt = .32;
      const P = D.map(([x, y, z], i) => { const X = x * cos(flat) + z * sin(flat), Z = -x * sin(flat) + z * cos(flat), Y = y * cos(tilt) - Z * sin(tilt), z2 = y * sin(tilt) + Z * cos(tilt); return { X, Y, z: z2, lone: i >= Math.min(v.b, 6) }; });
      [...P.map((p, i) => ({ ...p, i })), { z: 0, core: 1 }].sort((p, q) => p.z - q.z).forEach(p => {
        if (p.core) { g.circ(cx, cy, 25, C.vio, DARK, 2); g.circ(cx - 8, cy - 8, 6, 'rgba(255,255,255,.35)'); return; }
        const s = (1 + p.z * .22) * grow, ang = Math.atan2(p.Y, p.X), len = hyp(p.X, p.Y);
        if (p.lone) { g.at(cx + p.X * 52 * s, cy + p.Y * 52 * s, ang, () => { g.c.save(); g.c.scale(.45 + .75 * len, 1); g.circ(0, 0, 33 * s, 'rgba(255,196,61,.55)', C.sun, 2); g.c.restore(); }); g.circ(cx + p.X * 62 * s - 6, cy + p.Y * 62 * s, 4, '#fff'); g.circ(cx + p.X * 62 * s + 6, cy + p.Y * 62 * s, 4, '#fff'); }
        else { const x = cx + p.X * 108 * s, y = cy + p.Y * 108 * s; g.line(cx, cy, x, y, C.key, 9 * s); g.circ(x, y, 18 * s, C.ex, DARK, 2); g.circ(x - 5, y - 5, 4 * s, 'rgba(255,255,255,.4)'); }
      });
      const s = CHEM.shape(v); g.text(s[0], 466, 34, C.sun, 20, 'end', 800); if (s[1] !== 'none') g.text(s[1], 466, 60, C.ink, 17, 'end', 700); if (s[2] !== 'none') g.text(plain(s[2]), 466, 84, C.ex, 17, 'end', 700);
      g.circ(330, 272, 7, C.ex); g.text('atom on a bond pair', 344, 277, C.soft, 13, 'start'); g.circ(330, 296, 7, C.sun); g.text('lone pair', 344, 301, C.soft, 13, 'start');
    },
    goals: [['Build the shape of a water molecule', v => v.b === 2 && v.l === 2], ['Build a flat triangle', v => v.b === 3 && v.l === 0], ['Build a shape with every angle 90°', v => v.b === 6 && v.l === 0]]
  };

  /* ---------- 6. Electrolysis ---------- */
  const MET = [['Cu²⁺', 'CuSO₄ solution', '#e0905a', 'rgba(80,150,255,.35)'], ['Ag⁺', 'AgNO₃ solution', '#dfe5f5', 'rgba(170,180,220,.28)'], ['Al³⁺', 'molten Al₂O₃', '#b9c2dd', 'rgba(255,140,90,.35)']], rx = I => 170 + (I - .5) / 4.5 * 150, grams = v => v.I * v.t * 60 * CHEM.plate[v.m][1] / CHEM.plate[v.m][2] / 96500;
  SIM.redox = {
    tip: 'Drag the knob at the top to change the current.', still: 3, h: v => [[rx(v.I), 34, 'I']], drag: (v, x) => ({ I: .5 + (x - 170) / 150 * 4.5 }),
    draw(g, v, t) {
      const M = MET[v.m], n = CHEM.plate[v.m][2], k = ease(t / 3), th = 2 + k * Math.min(26, grams(v) * 1.5);
      g.rect(90, 120, 300, 180, 'rgba(255,255,255,.04)', C.soft, 10, 3); wet(g, 93, 146, 294, 151, t, M[3]);
      const path = [[150, 120], [150, 34], [330, 34], [330, 120]]; g.poly(path, C.soft, 3); g.run(path, t, 14 + v.I * 16, 24, 3.5, C.sun); g.line(170, 34, 320, 34, C.dim, 8);
      g.rect(140, 108, 20, 160, M[2], DARK, 4); g.rect(322, 108, 16, 160, '#7a84c4', DARK, 4); g.rect(322 - th, 152, th * 2 + 16, 118, M[2], null, 7); g.rect(322, 108, 16, 46, '#7a84c4', DARK, 4);
      for (let i = 0; i < 9; i++) { const q = (t * (.06 + v.I * .05) + hash(i)) % 1, x = lerp(164, 318 - th, q), y = 170 + hash(i + 30) * 90 + 5 * sin(t * 2 + i); g.circ(x, y, 12, M[2], DARK, 1.2); g.text(M[0], x, y + 4, DARK, 10, 'center', 800); }
      g.text('anode +', 78, 112, C.bad, 15, 'center', 800); g.text('cathode −', 396, 112, C.key, 15, 'center', 800); g.text(v.I + ' A', 244, 64, C.sun, 18, 'center', 800); g.text('electrons', 244, 84, C.soft, 13);
      g.text(`${f(grams(v) * k, 2)} g`, 440, 200, C.sun, 22, 'center', 800); g.text(`in ${v.t} min`, 440, 222, C.soft, 14); g.text(`${n} electron${n > 1 ? 's' : ''}`, 44, 196, C.ink, 15); g.text('for each ion', 44, 216, C.soft, 13); g.text(M[1], 240, 316, C.ink, 14);
    },
    goals: [['Deposit more than 2 g of copper', v => v.m === 0 && grams(v) > 2], ['Pass exactly 9000 C of charge', v => Math.abs(v.I * v.t * 60 - 9000) < 1e-6], ['Deposit about 10 g of silver (9.9 to 10.2 g)', v => v.m === 1 && grams(v) >= 9.9 && grams(v) <= 10.2]]
  };

  /* ---------- 7. Diffusion of gases ---------- */
  const bx = (k, x0) => x0 + (k - 2) / 69 * 170;
  SIM['states-of-matter'] = {
    tip: 'Drag the two knobs at the bottom to change the gases.', still: 4.4, h: v => [[bx(v.M, 40), 268, 'M'], [bx(v.N, 270), 268, 'N']], drag: (v, x, y, k) => k === 'M' ? { M: 2 + (x - 40) / 170 * 69 } : { N: 2 + (x - 270) / 170 * 69 },
    draw(g, v, t) {
      const r = Math.sqrt(v.N / v.M), q = r / (1 + r), T = t % 7, k = clamp(T / 4, 0, 1), x0 = 50, W = 380, meet = x0 + W * q; g.rect(x0 - 6, 90, W + 12, 66, 'rgba(255,255,255,.05)', C.soft, 14, 3); g.rect(x0 - 22, 98, 22, 50, C.key, null, 6); g.rect(x0 + W, 98, 22, 50, C.bad, null, 6);
      for (let i = 0; i < 46; i++) { const d = Math.sqrt(hash(i)), y = 102 + hash(i + 70) * 42 + 3 * sin(t * 4 + i); g.circ(x0 + (meet - x0) * d * k, y, 4, C.key); g.circ(x0 + W - (x0 + W - meet) * Math.sqrt(hash(i + 140)) * k, 102 + hash(i + 210) * 42 + 3 * cos(t * 4 + i), 4, C.bad); }
      if (k >= 1) { const a = ease((T - 4) * 2); g.fade(Math.max(a, .02), () => { g.rect(meet - 7, 92, 14, 62, '#fff', null, 6); g.glow(meet, 123, 46, '#ffffff', .5); }); g.text('they meet here', clamp(meet, 70, 410), 80, C.ink, 14); }
      for (let i = 0; i <= 10; i++) { g.line(x0 + W * i / 10, 160, x0 + W * i / 10, i % 5 ? 165 : 170, C.soft, 1.5); if (i % 5 === 0) g.text(i * 10 + '%', x0 + W * i / 10, 186, C.soft, 12); }
      g.text(`${f(100 * q, 1)}% from the left`, 240, 30, C.sun, 20, 'center', 800); g.text(`rate left ÷ rate right = √(${v.N} ÷ ${v.M}) = ${f(r)}`, 240, 54, C.ink, 15);
      [['M', 40, C.key, v.M], ['N', 270, C.bad, v.N]].forEach(([, x, c, m]) => { g.line(x, 268, x + 170, 268, C.dim, 6); g.text(`${plain(CHEM.gas(m))}, mass ${m}`, x + 85, 236, c, 16, 'center', 800); g.text('light', x, 298, C.soft, 12, 'start'); g.text('heavy', x + 170, 298, C.soft, 12, 'end'); });
    },
    goals: [['Make them meet exactly in the middle', v => v.M === v.N], ['Make the left gas exactly 4 times faster', v => v.N === 16 * v.M], ['Make them meet at exactly 75%', v => v.N === 9 * v.M]]
  };

  /* ---------- 8. Ammonia reactor ---------- */
  const HX = P => 268 + (P - 10) / 390 * 196, HY = y => 282 - y * 230;
  SIM.equilibrium = {
    tip: 'Drag the yellow point on the graph.', still: 1, h: v => [[HX(v.P), HY(CHEM.haber(v)), 'P']],
    drag: (v, x, y) => { const P = clamp(10 + (x - 268) / 196 * 390, 10, 400), want = (282 - y) / 230; let T = 300, b = 9; for (let q = 300; q <= 700; q += 25) { const d = Math.abs(CHEM.haber({ T: q, P }) - want); if (d < b) { b = d; T = q; } } return { P, T }; },
    draw(g, v, t) {
      const y = CHEM.haber(v), top = 60 + (400 - v.P) * 0 + 70 * (v.P / 400), fast = .5 + (v.T - 300) / 400; g.rect(20, 40, 206, 246, C.wall, C.soft, 10, 3); g.rect(22, 42, 202, top - 44, '#39428f', null, 8); g.rect(22, top - 8, 202, 10, C.soft, null, 3); g.arrow(124, 8, 124, top - 12, C.sun, 5);
      const n = 24, am = Math.round(n * y), slot = i => [40 + ((hash(i) * 170 + t * 26 * fast * (i % 2 ? 1 : -1)) % 170 + 170) % 170, top + 18 + (hash(i + 50) * (250 - top) + 9 * sin(t * 2 * fast + i))];
      for (let i = 0; i < n; i++) { const [x, q] = slot(i); if (i < am) { g.circ(x - 7, q + 5, 4, ATOM.H, DARK, 1); g.circ(x + 7, q + 5, 4, ATOM.H, DARK, 1); g.circ(x, q + 9, 4, ATOM.H, DARK, 1); g.circ(x, q, 7, C.sun, DARK, 1); } else if (i % 4 === 0) { g.circ(x - 5, q, 6, ATOM.N, DARK, 1); g.circ(x + 5, q, 6, ATOM.N, DARK, 1); } else { g.circ(x - 3.5, q, 4, ATOM.H, DARK, 1); g.circ(x + 3.5, q, 4, ATOM.H, DARK, 1); } }
      g.glow(124, 300, 30 + (v.T - 300) / 8, C.bad, .55); g.text(`${v.T}°C, ${v.P} atm`, 124, 308, C.ink, 16, 'center', 800);
      g.line(268, 52, 268, 282, C.soft, 1.5); g.line(268, 282, 466, 282, C.soft, 1.5); [0, .5, 1].forEach(q => { g.text(q * 100 + '%', 262, HY(q) + 4, C.soft, 12, 'end'); g.line(268, HY(q), 466, HY(q), C.dim, 1, [3, 4]); }); g.text('10', 268, 298, C.soft, 12); g.text('400 atm', 466, 298, C.soft, 12, 'end'); g.text('pressure', 360, 298, C.soft, 12);
      const curve = (T, col, w) => g.poly(Array.from({ length: 40 }, (_, i) => { const P = 10 + i * 10; return [HX(P), HY(CHEM.haber({ T, P }))]; }), col, w); [300, 400, 500, 600, 700].forEach(T => { curve(T, '#5561b5', 1.6); g.text(T + '°', 474, HY(CHEM.haber({ T, P: 400 })) - 4, C.soft, 11, 'end'); }); curve(v.T, C.sun, 3.5);
      g.circ(HX(v.P), HY(y), 7 + 2 * Math.abs(sin(t * 3)), C.sun, '#fff'); g.text(f(y * 100, 1) + '% ammonia', 366, 30, C.sun, 20, 'center', 800);
    },
    goals: [['Get more than 60% ammonia', v => CHEM.haber(v) > .6], ['Get at least 30% without going below 450°C', v => v.T >= 450 && CHEM.haber(v) >= .3], ['At 200 atm, bring the yield below 10%', v => v.P === 200 && CHEM.haber(v) < .1]]
  };

  /* ---------- 9. Tests for gases ---------- */
  const mix = (a, b, k) => { const h = (s, i) => parseInt(s.slice(i, i + 2), 16), c = i => Math.round(lerp(h(a, i), h(b, i), clamp(k, 0, 1))); return `rgb(${c(1)},${c(3)},${c(5)})`; };
  SIM['non-metals'] = {
    tip: 'Tap the stage for the next test.', still: 2.6, tap: v => ({ p: (v.p + 1) % 3 }),
    draw(g, v, t) {
      const G = CHEM.tests[v.g], T = t % 6, inn = ease(T / 1.1), k = ease((T - 1.2) / 1.2), cx = 170, ty = lerp(-60, 96, inn), tint = v.g === 5 || v.g === 7;
      g.rect(cx - 66, 90, 132, 196, tint ? G[7] + '38' : 'rgba(255,255,255,.05)', C.soft, 16, 3); g.line(cx - 78, 90, cx + 78, 90, C.soft, 5);
      for (let i = 0; i < 26; i++) { const x = cx - 52 + hash(i) * 104 + 4 * sin(t * 2 + i), y = 110 + ((hash(i + 40) * 166 - t * 12 * (hash(i + 9) + .4)) % 166 + 166) % 166; g.circ(x, y, 3.6, G[7]); }
      if (v.p === 0) { const on = G[6], lit = on === 'out' ? 1 - k : 1; g.line(cx, ty - 90, cx, ty + 40, '#d9a066', 7); const fl = (w, h, c1) => g.poly([[cx - w, ty + 44], [cx - w * .5, ty + 44 - h * .6], [cx + sin(t * 14) * 4, ty + 44 - h], [cx + w * .5, ty + 44 - h * .6], [cx + w, ty + 44], [cx, ty + 54]], null, 0, c1); if (lit > .05) g.fade(lit, () => { const b = on === 'big' ? 1 + k * 1.3 : 1; fl(11 * b, 38 * b, '#ffb13d'); fl(6 * b, 22 * b, '#fff2b0'); }); else { g.circ(cx, ty + 42, 4, '#ff7a3d'); for (let i = 0; i < 4; i++) g.circ(cx + 6 * sin(t * 2 + i), ty + 30 - ((t * 20 + i * 14) % 56), 5 + i, 'rgba(200,205,235,.25)'); }
        if ((on === 'blue' || on === 'pop') && k > 0) { const w = 30 + 8 * sin(t * 12); g.fade(k, () => { g.poly([[cx - 50, 88], [cx - 20, 88 - w], [cx - 30, 52 - w * .3], [cx, 66 - w], [cx + 30, 52 - w * .3], [cx + 20, 88 - w], [cx + 50, 88]], null, 0, on === 'blue' ? 'rgba(80,130,255,.75)' : 'rgba(150,200,255,.6)'); }); if (on === 'pop' && k > .2 && k < .95) { g.glow(cx, 80, 90, '#ffffff', .8); g.text('POP!', cx + 110, 70, C.sun, 30, 'center', 800); } } }
      else { const L = v.p === 1 ? G[5] : G[8], bleach = v.p === 1 && (v.g === 5 || v.g === 3); let col = mix(L[0], L[1], k); if (v.p === 1 && v.g === 5) col = k < .5 ? mix('#74b9ff', '#ff8f80', k * 2) : mix('#ff8f80', '#ffffff', k * 2 - 1);
        if (v.p === 2 && v.g === 2) { g.rect(cx - 34, 206, 68, 72, mix('#2d3d86', '#f1f3ff', k), C.soft, 8); g.text('lime water', cx, 248, k > .5 ? DARK : C.ink, 12); } else if (v.p === 2 && v.g === 4) { g.line(cx, ty - 90, cx, ty + 50, '#cfe3ff', 8); for (let i = 0; i < 16; i++) g.circ(cx + (hash(i) - .5) * 110 * k, ty + 46 - hash(i + 20) * 60 * k + 4 * sin(t * 2 + i), 4 + 14 * k * hash(i + 60), `rgba(255,255,255,${.28 * k})`); } else if (v.p === 2 && v.g === 1) { g.line(cx, ty - 90, cx, ty + 40, '#d9a066', 7); g.circ(cx, ty + 42, 6, '#ff7a3d'); if (k > .2) g.poly([[cx - 12 * k, ty + 44], [cx + sin(t * 14) * 4, ty + 44 - 58 * k], [cx + 12 * k, ty + 44], [cx, ty + 54]], null, 0, '#ffc43d'); } else { g.rect(cx - 17, ty - 60, 34, 128, col, DARK, 4); if (bleach && v.g === 3 && T > 4) g.rect(cx - 17, ty + 10, 34, 58, 'rgba(255,255,255,.45)', null, 4); } }
      g.text(plain(G[0]), 268, 44, C.sun, 30, 'start', 800); const say = v.p === 0 ? ['Burning splint', G[2]] : v.p === 1 ? ['Moist litmus', G[3]] : ['Special test', G[8][2]]; g.text(say[0], 268, 122, C.key, 18, 'start', 800);
      const lines = [['Look and smell:', G[1]], ['Result:', k > .6 ? say[1] : 'watch…']]; const wrap = (s, x, y, col) => { let l = '', n = 0; s.split(' ').forEach(w => { if ((l + w).length > 25) { g.text(l.trim(), x, y + n++ * 20, col, 15, 'start'); l = ''; } l += w + ' '; }); g.text(l.trim(), x, y + n * 20, col, 15, 'start'); }; wrap(lines[0][1], 268, 70, C.soft); wrap(lines[1][1], 268, 148, C.ink);
    },
    goals: [['Find the gas that takes the colour out of litmus and is greenish yellow', v => v.g === 5 && v.p === 1], ['Find the only gas here that turns red litmus blue', v => v.g === 4 && v.p === 1], ['Turn lead acetate paper black', v => v.g === 6 && v.p === 2]]
  };

  /* ---------- 10. Heating Group 2 salts ---------- */
  const TY = T => 280 - (T - 100) / 1300 * 230;
  SIM.metals = {
    tip: 'Drag the thermometer to heat the furnace.', still: 2.4, h: v => [[60, TY(v.t), 't']], drag: (v, x, y) => ({ t: 100 + (280 - y) / 230 * 1300 }),
    draw(g, v, t) {
      const m = CHEM.g2[v.g], need = v.n ? m[3] : m[2], on = v.t >= need, k = on ? ease(t / 5) : 0, hot = (v.t - 100) / 1300; g.rect(52, 42, 16, 246, C.wall, C.soft, 8); g.rect(55, TY(v.t), 10, 284 - TY(v.t), C.bad, null, 5); g.circ(60, 292, 13, C.bad, C.soft, 2); for (let T = 200; T <= 1400; T += 400) { g.line(70, TY(T), 77, TY(T), C.soft, 1.5); g.text(T, 81, TY(T) + 4, C.soft, 12, 'start'); } g.line(44, TY(need), 76, TY(need), C.sun, 3); g.text(v.t + '°C', 60, 26, C.bad, 17, 'center', 800);
      g.rect(150, 90, 210, 190, '#1f2560', C.soft, 14, 3); g.glow(255, 250, 60 + hot * 90, `rgb(255,${Math.round(150 - hot * 60)},70)`, .25 + hot * .6); for (let i = 0; i < 7; i++) g.poly([[176 + i * 24, 278], [184 + i * 24 + 3 * sin(t * 9 + i), 278 - (14 + hot * 46) * (.8 + .2 * sin(t * 11 + i * 2))], [194 + i * 24, 278]], null, 0, i % 2 ? '#ff8f3d' : '#ffc43d');
      const lump = (x, r, col) => g.poly(Array.from({ length: 9 }, (_, i) => [x + r * (1 + .12 * sin(i * 2.4)) * cos(i * TAU / 9), 206 + r * .72 * (1 + .1 * cos(i * 3)) * sin(i * TAU / 9)]), DARK, 2, col); g.rect(196, 228, 118, 8, C.soft, null, 3); lump(255, 40 - 9 * k, on ? mix('#e8ebff', '#ffe9c2', k) : '#e8ebff');
      const X = m[0], name = v.n ? `${X}(NO₃)₂` : `${X}CO₃`; g.text(k > .9 ? X + 'O' : name, 255, 212, DARK, 14, 'center', 800);
      if (on) for (let i = 0; i < 14; i++) { const q = (t * .35 + hash(i)) % 1, x = 255 + (hash(i + 7) - .5) * 100 + 14 * sin(t * 2 + i) * q, y = 176 - q * 150; g.fade(1 - q * .8, () => { if (v.n) g.circ(x, y, 7, i % 4 ? '#c56a3a' : ATOM.O); else { g.circ(x - 6, y, 4, ATOM.O); g.circ(x + 6, y, 4, ATOM.O); g.circ(x, y, 4.5, ATOM.C); } }); }
      g.text('ion size', 420, 118, C.soft, 13); g.circ(420, 166, m[1] * .28, C.key, '#fff', 2); g.text(X + '²⁺', 420, 226, C.key, 16, 'center', 800); g.text(m[1] + ' pm', 420, 244, C.soft, 13); g.text(on ? (v.n ? `2${name} → 2${X}O + 4NO₂ + O₂` : `${name} → ${X}O + CO₂`) : `${name} is still solid`, 270, on ? 26 : 60, on ? C.ex : C.sun, 18, 'center', 800); g.text(`breaks up at about ${need}°C`, 255, 306, C.sun, 14);
    },
    goals: [['Break up calcium carbonate', v => v.g === 2 && !v.n && v.t >= 900], ['Break up the most stable carbonate here', v => v.g === 4 && !v.n && v.t >= 1360], ['Find a salt that gives brown gas at 500°C', v => v.n === 1 && v.t === 500 && CHEM.g2[v.g][3] <= 500]]
  };

  /* ---------- 11. Ion pumps ---------- */
  SIM['bio-inorganic'] = {
    tip: 'Tap the blue pump to give it one more ATP.', still: 1.4, tap: (v, x, y) => x < 280 && y > 90 && y < 250 ? { a: v.a === 12 ? 0 : v.a + 1 } : x >= 280 && y > 90 && y < 250 ? { g: (v.g + 1) % 5 } : null,
    draw(g, v, t) {
      const glu = Math.min(v.g, Math.floor(3 * v.a / 2)), na = (x, y, s = 8) => { g.circ(x, y, s, C.sun, DARK, 1); if (s > 7) g.text('Na', x, y + 4, DARK, 10, 'center', 800); }, po = (x, y) => { g.circ(x, y, 9, C.vio, DARK, 1); g.text('K', x, y + 4, DARK, 11, 'center', 800); };
      g.c.fillStyle = 'rgba(116,185,255,.10)'; g.c.fillRect(0, 196, 480, 124); for (let x = 8; x < 480; x += 13) { if ((x > 118 && x < 212) || (x > 332 && x < 408)) continue; [146, 194].forEach((y, i) => { g.circ(x, y, 5.5, '#ff9fb8'); g.line(x - 2, y + (i ? -6 : 6), x - 2, 170, '#8a6a9a', 1.5); g.line(x + 2, y + (i ? -6 : 6), x + 2, 170, '#8a6a9a', 1.5); }); }
      g.text('outside the cell', 12, 22, C.soft, 14, 'start'); g.text('inside the cell', 12, 310, C.soft, 14, 'start');
      const out = clamp(4 + 3 * v.a - 2 * glu, 0, 40), ins = clamp(4 + 2 * v.a, 0, 28); for (let i = 0; i < out; i++) na(30 + (i % 20) * 22 + 3 * sin(t * 2 + i), 48 + Math.floor(i / 20) * 24 + 3 * cos(t * 1.7 + i)); for (let i = 0; i < ins; i++) po(30 + (i % 20) * 22 + 3 * sin(t * 1.6 + i), 262 + Math.floor(i / 20) * 22 + 3 * cos(t * 2 + i));
      const T = v.a ? t % 3.2 : 0, up = clamp((T - .3) / 1.1, 0, 1), dn = clamp((T - 1.8) / 1.1, 0, 1), open = T < 1.6 ? 1 : -1; g.poly(open > 0 && up < .5 || open < 0 && dn > .5 ? [[124, 140], [206, 140], [196, 170], [212, 202], [118, 202], [134, 170]] : [[118, 138], [212, 138], [196, 170], [206, 200], [124, 200], [134, 170]], '#fff', 2, C.key);
      if (v.a) { if (up < 1) for (let i = 0; i < 3; i++) na(149 + i * 16, lerp(232, 104, up)); if (T > 1.6 && dn < 1) for (let i = 0; i < 2; i++) po(156 + i * 18, lerp(104, 232, dn)); if (T < .9) { g.rect(60, 206, 46, 22, C.ex, null, 11); g.text('ATP', 83, 222, DARK, 13, 'center', 800); g.line(106, 212, 124, 200, C.ex, 2); } }
      g.text('3 Na⁺ out, 2 K⁺ in', 165, 126, C.key, 13, 'center', 800); g.rect(338, 138, 64, 64, v.g ? C.ex : C.dim, '#fff', 10); g.text(v.g ? (glu ? '' : 'waiting') : 'closed', 370, 175, v.g ? DARK : C.soft, 13, 'center', 800);
      if (glu) { const q = (t * .45) % 1; na(356, lerp(104, 236, q)); na(384, lerp(104, 236, q)); g.poly(hex(11).map(p => [370 + p[0], lerp(100, 232, q) - 18 + p[1]]), DARK, 1.5, '#fff', null, true); } g.text('2 Na⁺ and glucose in', 370, 126, C.ex, 13, 'center', 800);
      g.text(`ATP used: ${v.a}`, 468, 22, C.sun, 18, 'end', 800); g.text(`glucose carried in: ${glu}`, 468, 310, C.ex, 15, 'end', 800);
    },
    goals: [['Pump out exactly 30 sodium ions', v => v.a === 10], ['Carry in 4 glucose molecules with the fewest ATP', v => v.g === 4 && v.a === 3], ['Move 6 more positive charges out than in', v => v.a === 6]]
  };

  /* ---------- 12. Homologous series ---------- */
  const sx = n => 300 + (n - 1) * 30, sy = T => 272 - (T + 170) / 340 * 200;
  SIM['organic-basics'] = {
    tip: 'Drag the yellow dot to make the chain longer.', still: 1.2, h: v => [[sx(v.n), sy(CHEM.series[v.g][v.n - 1][2]), 'n']], drag: (v, x, y) => ({ n: (x - 300) / 30 + 1 }), tap: (v, x) => x < 250 ? { g: 1 - v.g } : null,
    draw(g, v, t) {
      const n = v.n, gap = Math.min(40, 190 / Math.max(1, n + (v.g ? .6 : 0))), cx = 128 - (n - 1 + (v.g ? 1 : 0)) * gap / 2, P = Array.from({ length: n }, (_, i) => [cx + i * gap, 160 + (i % 2 ? -11 : 11) + 2 * sin(t * 2 + i)]), r = Math.min(12, gap * .4), hr = r * .66, pop = i => ease((t - i * .12) * 3 + .4);
      P.forEach((p, i) => { if (i) bond(g, P[i - 1], p); const s = i % 2 ? -1 : 1; [[0, s * 42], [0, -s * 40]].forEach(([dx, dy], j) => { const x = p[0] + (j ? 0 : 0) + dx, y = p[1] + dy * (j ? .95 : .9); g.line(...p, x, y, C.soft, 2); ball(g, x, y, 'H', hr * pop(i)); }); });
      const a = P[0], z = P[n - 1]; if (n) { g.line(...a, a[0] - gap * .8, a[1], C.soft, 2); ball(g, a[0] - gap * .8, a[1], 'H', hr); } if (v.g) { const o = [z[0] + gap, z[1] + (n % 2 ? -14 : 14)]; bond(g, z, o); g.line(...o, o[0] + gap * .7, o[1] + 10, C.soft, 2); ball(g, o[0] + gap * .7, o[1] + 10, 'H', hr); g.glow(o[0], o[1], 30, C.bad, .4); ball(g, ...o, 'O', r); } else { g.line(...z, z[0] + gap * .8, z[1], C.soft, 2); ball(g, z[0] + gap * .8, z[1], 'H', hr); } P.forEach(p => ball(g, ...p, 'C', r));
      const S = CHEM.series[v.g][n - 1]; g.text(S[0], 128, 46, C.sun, 24, 'center', 800); g.text(plain(S[1]), 128, 74, C.ink, 18, 'center', 700); g.text(`mass ${14 * n + 2 + (v.g ? 16 : 0)}`, 128, 254, C.ink, 16); g.text('each step: + CH₂ = + 14', 128, 278, C.ex, 15); g.text('tap the molecule to change the family', 128, 304, C.soft, 12);
      g.line(284, 72, 284, 272, C.soft, 1.5); g.line(284, sy(25), 466, sy(25), C.dim, 1.5, [4, 4]); g.text('room', 466, sy(25) - 4, C.soft, 12, 'end'); [-100, 0, 100].forEach(q => g.text(q + '°C', 280, sy(q) + 4, C.soft, 12, 'end')); g.text('boiling point', 372, 46, C.soft, 14); for (let i = 1; i <= 6; i++) g.text(i, sx(i), 292, C.soft, 13); g.text('carbon atoms', 372, 310, C.soft, 12);
      CHEM.series.forEach((s, i) => { const c = i ? C.bad : C.key; g.poly(s.map((q, j) => [sx(j + 1), sy(q[2])]), c, i === v.g ? 3 : 1.5); s.forEach((q, j) => g.circ(sx(j + 1), sy(q[2]), 4, c)); }); g.text('alcohols', 306, sy(65) - 30, C.bad, 13, 'start'); g.text('alkanes', 352, sy(-89) + 22, C.key, 13, 'start'); g.circ(sx(n), sy(S[2]), 8 + 2 * sin(t * 3), C.sun, '#fff');
    },
    goals: [['Find the fourth alcohol, of mass 74', v => v.g === 1 && v.n === 4], ['Find the first alkane that is liquid at 25°C', v => v.g === 0 && v.n === 5], ['Find the largest alcohol that boils below 100°C', v => v.g === 1 && v.n === 3]]
  };

  /* ---------- 13. Isomers ---------- */
  const ISO = [
    { a: [['CH₃', 120, 190], ['CH₂', 200, 140], ['CH₂', 280, 190], ['CH₃', 360, 140]], b: [['CH₃', 140, 200], ['CH', 240, 170], ['CH₃', 340, 200], ['CH₃', 240, 80]], ab: [[0, 1], [1, 2], [2, 3]], bb: [[0, 1], [1, 2], [1, 3]] },
    { a: [['CH₃', 120, 190], ['CH₂', 200, 140], ['CH₂', 280, 190], ['OH', 360, 140]], b: [['CH₃', 140, 200], ['CH', 240, 170], ['CH₃', 340, 200], ['OH', 240, 80]], ab: [[0, 1], [1, 2], [2, 3]], bb: [[0, 1], [1, 2], [1, 3]] },
    { a: [['CH₃', 150, 180], ['CH₂', 240, 140], ['OH', 330, 180]], b: [['CH₃', 150, 180], ['CH₃', 330, 180], ['O', 240, 130]], ab: [[0, 1], [1, 2]], bb: [[0, 2], [2, 1]] },
    { a: [['CH₃', 130, 90], ['C', 200, 150], ['C', 280, 150], ['CH₃', 350, 90], ['H', 130, 210], ['H', 350, 210]], b: [['CH₃', 130, 90], ['C', 200, 150], ['C', 280, 150], ['CH₃', 350, 210], ['H', 130, 210], ['H', 350, 90]], ab: [[0, 1], [1, 2, 2], [2, 3], [1, 4], [2, 5]], bb: [[0, 1], [1, 2, 2], [2, 3], [1, 4], [2, 5]] }];
  SIM['organic-principles'] = {
    tip: 'Tap the stage to switch between the two isomers.', still: 2, tap: v => ({ x: 1 - v.x }),
    draw(g, v, t) {
      const I = ISO[v.c], D = CHEM.iso[v.c], A = v.x ? I.a : I.b, B = v.x ? I.b : I.a, k = ease(t * 1.1), P = B.map((q, i) => [lerp(A[i][1], q[1], k), lerp(A[i][2], q[2], k) + 3 * sin(t * 2 + i), q[0]]);
      g.fade(clamp(k * 2 - 1, .02, 1), () => (v.x ? I.bb : I.ab).forEach(b => bond(g, P[b[0]], P[b[1]], b[2] || 1, C.ink)));
      if (v.c === 3) { g.line(90, 150, 390, 150, C.dim, 1.5, [5, 6]); }
      P.forEach(([x, y, s]) => { const o = /O/.test(s), h = s === 'H'; if (o || (v.c === 3 && s === 'CH₃') || (v.c === 0 && s === 'CH')) g.glow(x, y, 46, o ? C.bad : C.sun, .35 + .15 * sin(t * 3)); g.circ(x, y, h ? 16 : 27, o ? ATOM.O : h ? ATOM.H : ATOM.C, DARK, 2); g.text(s, x, y + 6, DARK, h ? 15 : 17, 'center', 800); });
      g.text(D.name[v.x], 240, 34, C.sun, 24, 'center', 800); g.text(plain(D.f) + ' in both', 14, 30, C.soft, 14, 'start'); const T = q => 110 + (q + 40) / 150 * 260; g.line(T(-40), 284, T(110), 284, C.dim, 5); [0, 1].forEach(i => { g.circ(T(D.bp[i]), 284, i === v.x ? 9 : 6, i === v.x ? C.sun : C.soft); }); g.text('boils at ' + f(D.bp[v.x]) + '°C', clamp(T(D.bp[v.x]), 110, 390), 266, C.ink, 15, 'center', 800); g.text('cold', 98, 289, C.soft, 12, 'end'); g.text('hot', 382, 289, C.soft, 12, 'start'); g.text(D.type, 240, 312, C.key, 15);
    },
    goals: [['Put the -OH group on the middle carbon', v => v.c === 1 && v.x === 1], ['Find the isomer that is a gas although its twin is a liquid', v => v.c === 2 && v.x === 1], ['Put the two methyl groups on opposite sides of a double bond', v => v.c === 3 && v.x === 1]]
  };

  /* ---------- 14. Addition to alkenes ---------- */
  const ALK = [{ L: ['CH₃'], R: [], a: 'CH', b: 'CH₂', plus: ['CH₂', 'CH₃'] }, { L: ['CH₃'], R: ['CH₃'], a: 'CH', b: 'CH', plus: ['CH₂', 'CH₂'] }, { L: ['CH₃', 'CH₃'], R: [], a: 'C', b: 'CH₂', plus: ['CH', 'CH₃'] }];
  SIM.hydrocarbons = {
    tip: 'Tap the stage for the next reagent.', still: 4.6, tap: v => ({ r: (v.r + 1) % 4 }),
    draw(g, v, t) {
      const K = ALK[v.s], T = t % 7, R = v.r, cut = R === 2, go = ease((T - 1) / 1), two = ease((T - 2.4) / 1), gap = cut ? two * 46 : 0, A = [190 - gap, 160], B = [290 + gap, 160], node = (x, y, s, col = ATOM.C, r = 26) => { g.circ(x, y, r, col, DARK, 2); g.text(s, x, y + 6, DARK, s.length > 2 ? 16 : 18, 'center', 800); };
      const first = R === 1 ? 'Br' : 'H', second = R === 1 ? 'H' : R === 3 ? 'OH' : 'Br', lab = { a: K.a, b: K.b }; if (!cut) { if (R === 1) { if (two > .9) lab.a = K.plus[0]; } else if (go > .9) lab.b = K.plus[1]; }
      g.fade(cut ? 1 - two : 1, () => bond(g, A, B, go > .9 && !cut ? 1 : 2, C.ink)); const Lp = K.L.length > 1 ? [[96 - gap, 108], [96 - gap, 212]] : [[96 - gap, 160]]; Lp.forEach((p, i) => { bond(g, p, A); node(...p, K.L[i]); }); K.R.forEach(s => { bond(g, B, [384 + gap, 160]); node(384 + gap, 160, s); });
      if (cut) { const y = lerp(40, 112, go), xa = lerp(220, A[0] + 34 * two + 0, two), xb = lerp(260, B[0] - 34 * two, two); if (two > .1) { bond(g, A, [A[0] + 46, 118], 2, C.bad); bond(g, B, [B[0] - 46, 118], 2, C.bad); node(A[0] + 46, 118, 'O', ATOM.O, 17); node(B[0] - 46, 118, 'O', ATOM.O, 17); } else [[-28, 0], [0, -8], [28, 0]].forEach(q => node(240 + q[0], y + q[1], 'O', ATOM.O, 17)); }
      else { /* the first piece joins the end carbon, the second piece joins the carbon that carries the charge */ const p1 = [lerp(330, 290, go), lerp(40, 98, go)], p2 = [lerp(420, 190, two), lerp(40, 98, two)]; if (go > .9 && two < .9) { g.glow(A[0], 160, 48, C.sun, .7); g.text(R === 1 ? '•' : '+', A[0] + 30, 136, C.sun, 26, 'center', 800); } if (R === 1) { if (go > .9) bond(g, p1, B); node(...p1, 'Br', ATOM.Br, 18); if (two <= .9) node(...p2, 'H', ATOM.H, 15); } else { if (go <= .9) node(...p1, 'H', ATOM.H, 15); if (two > .9) bond(g, p2, A); node(...p2, second, second === 'Br' ? ATOM.Br : ATOM.O, 18); } }
      node(...A, lab.a); node(...B, lab.b); const O = CHEM.add[v.s], o = O.out[R], done = two > .95; g.text(done ? o[0] : O.name, 240, 258, done ? C.ex : C.sun, 22, 'center', 800); g.text(done ? o[1] : ['+ HBr', '+ HBr, with peroxide', '+ O₃, then Zn and H₂O', '+ H₂O, with dilute acid'][R], 240, 284, C.soft, 16); g.text(cut ? (T < 2.4 ? 'ozone attacks the double bond' : 'the double bond is cut') : T < 1 ? 'the double bond is rich in electrons' : T < 2.4 ? (R === 1 ? 'a Br atom adds first' : 'H⁺ adds first and a carbocation forms') : R === 1 ? 'then H joins' : R === 3 ? 'then water joins and loses H⁺' : 'then Br⁻ joins', 240, 310, C.ink, 14);
    },
    goals: [['Put Br on the end carbon', v => v.s !== 1 && v.r === 1], ['Cut an alkene into two identical pieces', v => v.s === 1 && v.r === 2], ['Make a tertiary (3°) alcohol', v => v.s === 2 && v.r === 3]]
  };

  /* ---------- 15. Directing groups ---------- */
  const RC = [190, 176], RR = 72, GRP = ['H', 'CH₃', 'OH', 'Cl', 'NO₂', 'COOH'], spots = g => g === 0 ? [0] : g < 4 ? [3, 1] : [2];
  SIM.aromatic = {
    tip: 'Tap the stage to change the first group.', still: 3, tap: v => ({ g: (v.g + 1) % 6 }),
    draw(g, v, t) {
      const P = hex(RR).map(p => [RC[0] + p[0], RC[1] + p[1]]), Q = hex(RR + 40).map(p => [RC[0] + p[0], RC[1] + p[1]]), pull = v.g > 2, meta = v.g > 3, rich = v.g === 0 ? [] : meta ? [2, 4] : [1, 3, 5];
      rich.forEach(i => g.glow(...P[i], 40 + 5 * sin(t * 3), meta ? C.vio : C.sun, .65)); g.poly(P, C.ink, 3, 'rgba(116,185,255,.10)', null, true); g.circ(...RC, 46, null, C.key, 2.5); for (let i = 0; i < 6; i++) { const a = t * 1.5 + i * TAU / 6; g.circ(RC[0] + 46 * cos(a), RC[1] + 46 * sin(a), 5, C.key, '#fff', 1); } g.text('6 π', RC[0], RC[1] + 1, C.key, 16, 'center', 800); g.text('electrons', RC[0], RC[1] + 18, C.soft, 12);
      if (v.g) { g.line(...P[0], Q[0][0], Q[0][1] + 8, C.ink, 3); g.rect(Q[0][0] - 28, Q[0][1] - 18, 56, 28, pull ? C.bad : C.ex, null, 8); g.text(GRP[v.g], Q[0][0], Q[0][1] + 2, DARK, 16, 'center', 800); const q = (t * .8) % 1, y0 = P[0][1] - 4, y1 = Q[0][1] + 14; g.circ(RC[0] + 12, pull ? lerp(y0, y1, q) : lerp(y1, y0, q), 4, '#fff'); g.text(pull ? 'pulls electrons' : 'pushes electrons', Q[0][0] + 36, Q[0][1] + 2, pull ? C.bad : C.ex, 14, 'start'); }
      const name = ['', 'ortho', 'meta', 'para', 'meta', 'ortho']; if (v.g) for (let i = 1; i < 6; i++) g.text(name[i], Q[i][0] + (i < 3 ? 4 : i > 3 ? -4 : -50), Q[i][1] + 5, rich.includes(i) ? C.sun : C.soft, 14, 'center', rich.includes(i) ? 800 : 600);
      const S = spots(v.g), n = Math.floor(t / 4) % S.length, i = S[n], T = (t % 4) / 1.6, k = ease(T), x = lerp(430, Q[i][0], k), y = lerp(40, Q[i][1], k); if (k > .95) g.line(...P[i], ...Q[i], C.ink, 3); g.rect(x - 24, y - 15, 48, 28, v.e ? ATOM.Cl : C.bad, '#fff', 8); g.text(v.e ? 'Cl' : 'NO₂', x, y + 5, DARK, 16, 'center', 800);
      const r = CHEM.ring[v.g]; g.text('New group goes to', 466, 222, C.soft, 13, 'end'); g.text(v.g === 0 ? 'any carbon' : r[1], 466, 246, C.sun, 18, 'end', 800); g.text('Speed: ' + r[2], 466, 270, C.ink, 15, 'end'); g.text(r[3][v.e], 466, 300, C.ex, 16, 'end', 800);
    },
    goals: [['Send the new group to the meta position', v => v.g > 3], ['Find a group that slows the reaction but still sends to ortho and para', v => v.g === 3], ['Make p-chlorotoluene', v => v.g === 1 && v.e === 1]]
  };

  /* ---------- 16. Cash flow ---------- */
  const cx = y => 60 + y * 26.6, cy = (q, M) => 150 - q / M * 112, paid = q => CHEM.cash(q).findIndex((x, i) => i > 3 && x >= 0);
  SIM['applied-basics'] = {
    tip: 'Drag the dot through the years.', still: 1, h: v => { const c = CHEM.cash(v.q), M = Math.max(400, ...c); return [[cx(v.y), cy(c[v.y], M), 'y']]; }, drag: (v, x) => ({ y: (x - 60) / 26.6 }),
    draw(g, v, t) {
      const c = CHEM.cash(v.q), M = Math.max(400, ...c), y0 = cy(0, M); [[0, 2, 'research', C.vio], [2, 4, 'building', C.bad], [4, 15, 'making and selling', C.ex]].forEach(([a, b, s, col]) => { g.c.globalAlpha = .13; g.c.fillStyle = col; g.c.fillRect(cx(a), 30, cx(b) - cx(a), 236); g.c.globalAlpha = 1; g.text(s, (cx(a) + cx(b)) / 2, 22, col, 13); });
      g.line(60, 30, 60, 266, C.soft, 1.5); g.line(60, y0, 462, y0, C.ink, 2); g.text('0', 46, y0 + 5, C.ink, 13, 'end'); g.text('-400', 54, cy(-400, M) + 5, C.soft, 13, 'end'); g.text('+' + f(M), 54, cy(M, M) + 5, C.soft, 13, 'end'); for (let i = 0; i <= 15; i += 3) g.text(i, cx(i), 284, C.soft, 13); g.text('year', 462, 304, C.soft, 13, 'end'); g.text('million rupees', 14, 304, C.soft, 13, 'start');
      const line = c.map((q, i) => [cx(i), cy(q, M)]); g.poly(line, '#5561b5', 2, null, [5, 5]); const s = line.slice(0, v.y + 1); for (let i = 1; i < s.length; i++) g.poly([s[i - 1], s[i]], c[i] < 0 ? C.bad : C.ex, 4.5); const p = paid(v.q); if (p > 0) { const x = p - c[p] / (c[p] - c[p - 1]); g.line(cx(x), y0 - 26, cx(x), y0 + 8, C.sun, 2); g.text('pays back', cx(x), y0 - 32, C.sun, 14, 'center', 800); }
      const x = cx(v.y), y = cy(c[v.y], M); g.circ(x, y, 8, C.sun, '#fff'); for (let i = 0; i < 3; i++) { const q = (t * .7 + i / 3) % 1, up = v.y > 4; if (v.y) g.fade(1 - q, () => { g.circ(x + (i - 1) * 16, y + (up ? -16 - q * 24 : 16 + q * 24), 8, up ? C.ex : C.bad); g.text('Rs', x + (i - 1) * 16, y + (up ? -12 - q * 24 : 20 + q * 24), DARK, 10, 'center', 800); }); }
      g.text(`Year ${v.y}: ${c[v.y] > 0 ? '+' : ''}${f(c[v.y])} million`, 462, 258, C.sun, 18, 'end', 800);
    },
    goals: [['Stop at the first year in which the plant has paid back everything', v => v.y > 3 && v.y === paid(v.q)], ['Make it pay back by year 9', v => paid(v.q) > 0 && paid(v.q) <= 9], ['Find sales so low that it does not pay back in 15 years', v => paid(v.q) < 0]]
  };

  /* ---------- 17. Chemical plants ---------- */
  SIM.manufactures = {
    tip: 'Tap a box to walk to that step.', still: 2, tap: (v, x, y) => y > 70 && y < 220 ? { s: Math.floor(x / 120) + 1 } : { p: (v.p + 1) % 6 },
    draw(g, v, t) {
      const p = CHEM.plant[v.p], X = i => 12 + i * 118; g.text(p.name, 12, 28, C.sun, 22, 'start', 800); g.text('makes ' + plain(p.makes), 468, 28, C.ex, 18, 'end', 800); g.text(p.inn, 14, 62, C.key, 15, 'start', 700); g.arrow(44, 68, 44, 92, C.key, 3);
      p.steps.forEach((s, i) => { const on = v.s === i + 1, hot = p.hot === i + 1, x = X(i); if (on) g.glow(x + 51, 144, 90, C.sun, .3 + .1 * sin(t * 4)); g.rect(x, 96, 102, 96, on ? '#39428f' : C.wall, on ? C.sun : hot ? C.bad : C.dim, 10, on ? 3.5 : 2); g.text(i + 1, x + 14, 116, on ? C.sun : C.soft, 14, 'center', 800); g.text(s[0], x + 51, 136, C.ink, 16, 'center', 800); g.text(s[1], x + 51, 180, on ? C.sun : C.soft, 13, 'center', 700); if (hot) for (let j = 0; j < 5; j++) g.circ(x + 19 + j * 16, 154 + 3 * sin(t * 3 + j), 5, C.bad); if (i < 3) g.arrow(x + 102, 144, x + 117, 144, C.soft, 3); });
      const path = [[44, 92], [44, 154], [468, 154]]; for (let i = 0; i < 12; i++) { const q = ((t * 46 + i * 36) % 424), x = 44 + q, st = Math.min(3, Math.floor((x - 12) / 118)); if (st < v.s) g.circ(x, 158 + 4 * sin(t * 4 + i), 4.5, st + 1 > p.hot || (st + 1 === p.hot && (x - 12) % 118 > 60) ? C.ex : C.key); }
      if (p.back) { const b = [[X(3) + 51, 196], [X(3) + 51, 232], [X(0) + 70, 232], [X(0) + 70, 198]]; g.poly(b, C.vio, 2.5, null, [7, 6]); g.run(b, t, 40, 60, 4, C.vio); g.text(p.back, 240, 222, C.vio, 14); } g.text(p.eq, 240, 264, C.ink, 18, 'center', 800); g.text(plain(p.cond), 240, 290, C.soft, 15); g.text('catalyst: ' + plain(p.cat), 240, 312, C.bad, 14);
    },
    goals: [['Walk to the catalyst step of the contact process', v => v.p === 2 && v.s === 3], ['Find the process that uses electricity', v => v.p === 3], ['Find the step in which solid sodium bicarbonate falls out', v => v.p === 4 && v.s === 3]]
  };
})();
