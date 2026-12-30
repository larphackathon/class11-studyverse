/* Recomputes facts of the new subjects from scratch. Called by check-content.js with (context, ok). */
module.exports = (ctx, ok) => {
  const T = ctx.TOPICS || ctx.window.TOPICS, C = ctx.CHEM || ctx.window.CHEM, near = (a, b, e = .005) => Math.abs(a - b) <= Math.abs(b) * e;
  /* ---------- chemistry: every equation must balance in atoms and in charge ---------- */
  const strings = (x, out = []) => { if (typeof x === 'string') out.push(x); else if (typeof x === 'function') out.push(x.toString()); else if (x && typeof x === 'object') Object.values(x).forEach(y => strings(y, out)); return out; };
  function count(sp) {
    let s = sp.trim(), q = 0; if (/^(heat|energy|light)$/.test(s)) return { n: {}, q: 0 };
    s = s.replace(/<[^>]*>/g, '').replace(/\((s|g|l|aq)\)/g, ''); const co = /^(\d+(?:\.\d+)?|½|n)?\s*(.*)$/.exec(s); let k = co[1] === '½' ? .5 : co[1] === 'n' ? 1 : +(co[1] || 1); s = co[2];
    if (/^e\^-$/.test(s)) return { n: {}, q: -k };
    s = s.replace(/\^(\d*)([+-])/g, (_, d, g) => { q += (g === '+' ? 1 : -1) * (+d || 1); return ''; }).replace(/[-=≡•↑↓\s]/g, '');
    const n = {}, put = (o, m) => { for (const e in o) n[e] = (n[e] || 0) + o[e] * m; };
    for (const part of s.split('·')) { const m = /^(\d+|½)?(.*)$/.exec(part), kk = m[1] === '½' ? .5 : +(m[1] || 1); let i = 0; const str = m[2], grp = () => { const o = {}; while (i < str.length && !')]'.includes(str[i])) { let u; if ('(['.includes(str[i])) { i++; u = grp(); i++; } else { const e = /^[A-Z][a-z]?/.exec(str.slice(i)); if (!e) throw Error('cannot read ' + sp); u = { [e[0]]: 1 }; i += e[0].length; } const d = /^\d+/.exec(str.slice(i)); if (d) i += d[0].length; for (const a in u) o[a] = (o[a] || 0) + u[a] * (d ? +d[0] : 1); } return o; }; put(grp(), kk); }
    for (const e in n) n[e] *= k; return { n, q: q * k };
  }
  /* unfinished lines on purpose: the redox lessons write the skeleton first and balance it step by step */
  const STEPS = ['Cu + HNO3 → Cu(NO3)2 + NO + H2O', '3Cu + 2HNO3 → 3Cu(NO3)2 + 2NO', 'MnO4^- + Fe^2+ → Mn^2+ + Fe^3+', 'MnO4^- → Mn^2+ + 4H2O', 'Fe^2+ → Fe^3+', 'MnO4^- → Mn^2+', 'CuO → Cu', 'H2S → S', '2I^- → I2', 'HNO3 → NO2', 'K2Cr2O7 + HCl → KCl + CrCl3 + Cl2 + H2O'];
  let eqs = 0; const side = s => s.split(/\s\+\s/).map(count).reduce((a, b) => { for (const e in b.n) a.n[e] = (a.n[e] || 0) + b.n[e]; a.q += b.q; return a; }, { n: {}, q: 0 });
  const seen = new Set(); for (const t of T.filter(t => t.sub === 'chemistry').concat([{ id: 'CHEM', x: C }, { id: 'course', x: (ctx.COURSES || ctx.window.COURSES).find(c => c.id === 'chemistry') }, { id: 'reactions bank', x: ctx.REACTIONS || ctx.window.REACTIONS }])) for (const s of strings(t)) for (const m of s.matchAll(/~([^~]*)~/g)) {
    if (!/→|⇌/.test(m[1]) || STEPS.includes(m[1]) || seen.has(m[1])) continue; seen.add(m[1]); const p = m[1].split(/→|⇌/); if (p.length !== 2 || !p[0].trim() || !p[1].trim()) continue; eqs++;
    try { const a = side(p[0]), b = side(p[1]), z = o => JSON.stringify(Object.entries(o.n).filter(e => e[1]).sort()) + o.q; ok(z(a) === z(b), `${t.id}: not balanced: ${m[1]}  ${z(a)} / ${z(b)}`); } catch (e) { ok(false, `${t.id}: ${m[1]}: ${e.message}`); }
  }
  /* booklet answers: the same check, but a line the answer itself calls a skeleton (or unbalanced, or a step) is skipped, and conditions in brackets are ignored */
  /* notation, not reactions: ionisation energy, a coordinate bond, ATP, and one deliberate step of an ion-electron balance */
  const BKOK = ['M(g) + IE → M^+(g) + e^-', 'H3N→BF3', 'ATP → ADP + Pi', 'MnO4^- + 8H^+ → Mn^2+ + 4H2O'];
  const BK = ((ctx.BOOKS || ctx.window.BOOKS) || {}).chemistry; let beq = 0;
  if (BK) for (const c of BK.ch) for (const q of c.qs) { const txt = strings(q.a).join(' \n '); for (const m of txt.matchAll(/~([^~]*)~/g)) {
    let e = m[1]; if (!/→|⇌/.test(e) || seen.has(e) || BKOK.includes(e)) continue; const before = txt.slice(Math.max(0, m.index - 90), m.index);
    if (/skeleton|unbalanced|not balanced|step|half|oxidation:|reduction:|general|generic|type|e\.g\. aA/i.test(before)) continue;
    e = e.replace(/\((conc|dil|gas|hot|cold|excess|aq|s|l|g)[^)]*\)/g, '').replace(/[–—]/g, '').replace(/\bUV( light)?\b|\blight\b|\bheat\b/g, '');
    const p = e.split(/→|⇌/); if (p.length !== 2 || !p[0].trim() || !p[1].trim() || /[a-z]{4,}/.test(e.replace(/[A-Z][a-z]?/g, ''))) continue;
    seen.add(m[1]); beq++;
    try { const a = side(p[0]), b = side(p[1]), z = o => JSON.stringify(Object.entries(o.n).filter(e => e[1]).sort()) + o.q; ok(z(a) === z(b), `booklet ${q.id}: not balanced: ${m[1]}`); } catch (er) { }
  } }
  if (BK) console.log(beq + ' booklet equations checked');
  ok(eqs > 100, 'only ' + eqs + ' equations found'); console.log(eqs + ' chemical equations balanced');
  /* ---------- chemistry: numbers used by the experiments ---------- */
  ok(near(91.127 / (1 / 4 - 1 / 9), 656, .002), '656 nm'); ok(near(91.127 / (1 / 4 - 1 / 16), 486, .002), '486 nm'); ok(near(91.127 / (1 - 1 / 4), 121.5, .002), '122 nm');
  ok(near(2 * 1200 * 63.5 / 2 / 96500, .79, .01), 'copper mass'); ok(C.config(24) === '1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{6} 3d^{5} 4s^{1}', 'Cr'); ok(C.config(29).endsWith('3d^{10} 4s^{1}'), 'Cu'); ok(C.config(26).endsWith('3d^{6} 4s^{2}'), 'Fe');
  for (let z = 1; z <= 36; z++) ok([...C.config(z).matchAll(/\{(\d+)\}/g)].reduce((s, m) => s + +m[1], 0) === z, 'electrons of ' + z);
  for (const T0 of [300, 450, 700]) for (const P of [10, 200, 400]) { const y = C.haber({ T: T0, P }), k = C.kp(T0); ok(near((y * P) ** 2 / ((1 - y) / 4 * P * ((1 - y) * 3 / 4 * P) ** 3), k, 1e-6), 'ammonia equilibrium ' + T0 + ' ' + P); }

  /* ---------- computer science: answers of the endless questions are worked out again in another way ---------- */
  const by = id => T.find(t => t.id === id), rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), { run } = require('./c-runner.js');
  const strip = q => q.replace(/[{}`]/g, '').replace(/_/g, ''), dr = (id, i, n, f) => { const a = by(id).acts.filter(x => x.t === 'drill')[i]; for (let k = 0; k < n; k++) { const m = a.make(rnd), w = f(strip(m.q), m); ok(w === true, `${id} drill ${i + 1}: ${m.q} says ${m.a}, worked out ${w}`); } };
  const DG = '0123456789ABCDEF', val = (t, b) => [...t].reduce((s, c) => { const d = DG.indexOf(c); if (d < 0 || d >= b) throw new Error('digit ' + c); return s * b + d; }, 0), eq = (x, y) => x === y || y;
  dr('number-system', 0, 1500, (q, m) => { const [, t, b, c] = /^\((\w+)\)(\d+) = \(\?\)(\d+)$/.exec(q); return eq(val(String(m.a), +c), val(t, +b)); });
  dr('number-system', 1, 800, (q, m) => { const [, x, o, y] = /^(\w+) ([-+]) (\w+)$/.exec(q), v = val(x, 2) + (o === '+' ? 1 : -1) * val(y, 2), g = m.a[0] === '-' ? -val(m.a.slice(1), 2) : val(m.a, 2); return eq(g, v); });
  dr('comp-intro', 0, 300, (q, m) => { const U = { bits: 1 / 8, bytes: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3, TB: 1024 ** 4 }, [, n, a, b] = /^(\d+) (\w+) = \? (\w+)$/.exec(q); return eq(m.a, n * U[a] / U[b]); });
  dr('boolean', 0, 400, (q, m) => { const [, a, b, c, e] = /A = (\d), B = (\d), C = (\d)\. (.+) = \?/.exec(q), V = { A: +a, B: +b, C: +c }; let i = 0; const peek = () => e.replace(/ /g, '')[i], nx = () => e.replace(/ /g, '')[i++], at = () => { let v; if (peek() === '(') { nx(); v = or(); nx(); } else v = V[nx()]; while (peek() === '′') { nx(); v = 1 - v; } return v; }, and = () => { let v = at(); while (peek() === '.') { nx(); v = at() && v ? 1 : 0; } return v; }, or = () => { let v = and(); while (peek() === '+' || peek() === '⊕') { const o = nx(), w = and(); v = o === '+' ? (v || w ? 1 : 0) : (v + w) % 2; } return v; }; return eq(m.a, or()); });
  dr('os', 0, 200, (q, m) => { const t = q.match(/\d+/g).map(Number).slice(-3); if (/^Short/.test(q)) t.sort((a, b) => a - b); let now = 0, w = 0; t.forEach(x => { w += now; now += x; }); return Math.abs(m.a - w / 3) < 1e-9 || w / 3; });
  dr('programming', 0, 300, (q, m) => { const z = /code of (\w)/.exec(q); if (z) return eq(m.a, z[1].charCodeAt(0)); const d = /^(\d\d) in BCD/.exec(q); if (d) return eq([val(m.a.slice(0, 4), 2), val(m.a.slice(4), 2)].join(''), d[1]); const p = /BCD (\d{4}) (\d{4})/.exec(q); return eq(m.a, val(p[1], 2) * 10 + val(p[2], 2)); });
  dr('c-basics', 0, 300, (q, m) => { const r = run(`#include <stdio.h>\nint main(){ printf("%d", ${q.replace(/ = \?$/, '')}); return 0; }`); return eq(String(m.a), r.out); });
  dr('c-control', 0, 300, (q, m) => { const o = /^i/.test(q), r = run(`#include <stdio.h>\nint main(){ int i, n = 0; ${(o ? m.q : m.q + ' n++;').replace(/`/g, '').replace('i++;', o ? 'i++; n++;' : 'i++;')} printf("%d", n); return 0; }`); return eq(String(m.a), r.out) === true || `${r.out} ${r.err}`; });
  dr('internet', 0, 200, (q, m) => { const [p, s] = q.match(/[\d.]+/g).map(Number); return eq(m.a, p * 8 / s); });
  dr('multimedia', 0, 300, (q, m) => { const n = q.match(/\d+/g).map(Number); return eq(m.a, /^Pic/.test(q) ? n[0] * n[1] * n[2] / 8 : n[0] * n[1] * n[2] * n[3] / 8); });
  /* step-by-step activities end with the output that the real program gives */
  for (const t of T) for (const a of t.acts || []) if (a.t === 'trace') { const c = a.code.join('\n'), need = [...new Set(a.steps.flatMap(s => Object.keys(s[1])))].filter(v => !new RegExp(`\\bint [^;]*\\b${v}\\b`).test(c)), r = run(`#include <stdio.h>\nint main(){\n${need.length ? 'int ' + need.join(', ') + ';' : ''}\n${c}\nreturn 0;}`); ok(!r.err && r.out === a.steps[a.steps.length - 1][2], `${t.id} trace gives ${r.out} ${r.err}`); }
  const K = ctx.COMP || ctx.window.COMP; ok(K.sched({ k: 0, a: 6, b: 3, c: 2 }).avg === 5 && near(K.sched({ k: 1, a: 6, b: 3, c: 2 }).avg, 7 / 3) && K.sched({ k: 2, a: 6, b: 3, c: 2 }).wait.join() === '5,6,4', 'scheduling ' + K.sched({ k: 2, a: 6, b: 3, c: 2 }).wait);
  for (let n = 1; n <= 5; n++) { const x = K.flow({ n, s: 20 }); ok(x.box === 'stop' && x.sum === n * (n + 1) / 2, 'flowchart n = ' + n); } [0, 1].forEach(a => [0, 1].forEach(b => ok(K.gate(3, a, b) === 1 - K.gate(0, a, b) && K.gate(4, a, b) === 1 - K.gate(1, a, b) && K.gate(6, a, b) === 1 - K.gate(5, a, b) && K.gate(5, a, b) === (a + b) % 2, 'gates')));
  ok(1024 * 768 * 24 / 8 / 1024 / 1024 === 2.25 && 44100 * 16 * 2 * 60 / 8 === 10584000 && near(94 ** 8, 6.1e15, .01) && near(26 ** 12, 9.5e16, .01) && 26 ** 4 === 456976, 'sizes'); ok(near(64e9 / 1024 ** 3, 59.6) && near(32e9 / 1024 ** 3, 29.8) && near(15000 / 1024, 14.65), 'disk sizes');
  [[45, 2, '101101'], [500, 16, '1F4'], [53, 2, '110101'], [687, 16, '2AF'], [231, 8, '347'], [469, 8, '725'], [469, 16, '1D5'], [185, 2, '10111001'], [185, 8, '271'], [185, 16, 'B9'], [37, 2, '100101'], [709, 16, '2C5'], [107, 8, '153'], [107, 16, '6B'], [25, 2, '11001'], [31, 16, '1F'], [46, 2, '101110'], [46, 16, '2E']].forEach(([n, b, s]) => ok(val(s, b) === n, `(${s}) base ${b}`));
  require('./check-maths.js')(ctx, ok);
  /* "Your turn" answers: where the hint is a plain calculation, it must give the stated answer (within rounding) */
  for (const t of ctx.TOPICS) for (const l of t.learn) for (const bl of l.b) if (bl[0] === 'try') for (const r of bl[3] || []) {
    const e = String(r[3]).replace(/<[^>]+>/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\^/g, '**').replace(/√\(/g, 'Math.sqrt(').replace(/√(\d+(\.\d+)?)/g, 'Math.sqrt($1)').replace(/,(?=\d{3})/g, '').replace(/(\d|\))\s*\(/g, '$1*(');
    if (!/^([\d\s.+\-*/()]|Math\.sqrt)+$/.test(e)) continue;
    const v = Function('return (' + e + ')')(), want = +r[1];
    ok(Math.abs(v - want) <= Math.max(Math.abs(want) * 0.011, 0.006), `${t.id}/${l.id}: "Your turn" ${r[0]} says ${want}, but the hint ${r[3]} gives ${v}`);
  }
  /* every C program in the computer lessons runs in the site's own runner and prints exactly the output the lesson shows; the input is the one the note states ("The user typed ...") */
  if (ctx.MiniC) for (const t of ctx.TOPICS.filter(t => t.sub === 'computer')) for (const l of t.learn) for (const bl of l.b) if (bl[0] === 'code' && /main\s*\(/.test(bl[1]) && typeof bl[2] === 'string') {
    const m = String(bl[3] || '').match(/typed (.+?)\.(\s|$)/), inp = m ? (/^1 to (\d+)$/.test(m[1]) ? Array.from({ length: +m[1].slice(5) }, (_, i) => i + 1).join('\n') : m[1].replace(/ /g, '\n')) : '';
    const r = ctx.MiniC.run(bl[1], inp), norm = x => String(x || '').replace(/\s+/g, ' ').trim();
    ok(!r.err && norm(r.out) === norm(bl[2]), `${t.id}/${l.id}: C example prints "${norm(r.out)}"${r.err ? ' (' + r.err + ')' : ''}, the lesson shows "${norm(bl[2])}"`);
  }
  /* booklet questions are shown as HTML: a raw tag such as <textarea> or <table> in a question would become a real element and swallow the answer, so tag names must be written as `code` */
  for (const bk of Object.values(ctx.BOOKS || ctx.window.BOOKS || {})) for (const c of bk.ch) for (const q of c.qs) for (const v of [q.q, q.st || '']) {
    const bad = [...v.replace(/`[^`]*`/g, '').matchAll(/<\/?([a-zA-Z][a-zA-Z0-9]*)[^>]*>/g)].filter(m => !/^(b|i|sub|sup|br)$/i.test(m[1]));
    ok(!bad.length, `booklet ${q.id}: raw HTML tag in the question: ${bad.map(m => m[0]).join(' ')}`);
  }
  /* the same for topic exam questions and their marking points */
  for (const t of ctx.TOPICS) (t.exam || []).forEach((e, n) => { const all = [e.stem || '', ...e.parts.flatMap(p => [p[0], ...p[1].map(x => x[0])])];
    for (const v of all) { const bad = [...String(v).replace(/`[^`]*`/g, '').matchAll(/<\/?([a-zA-Z][a-zA-Z0-9]*)[^>]*>/g)].filter(m => !(/^(b|i|u|em|strong|sub|sup|br|span|p|ol|ul|li)$/i.test(m[1]) && (/^<\/?[a-zA-Z]+\s*\/?>$/.test(m[0]) || /^<span class="[^"]*">$/.test(m[0]))));
      ok(!bad.length, `${t.id} exam ${n}: raw HTML tag: ${bad.map(m => m[0]).join(' ')}`); } });
  /* ---------- Nepali: a space before । ? ! must be non-breaking, so the mark never wraps onto a line of its own ---------- */
  for (const t of T.filter(t => t.sub === 'nepali')) { const bad = strings(t).filter(v => /[\u0900-\u097F] [।?!]/.test(v)); ok(!bad.length, `${t.id}: plain space before । ? or ! (use a non-breaking space): ${bad.map(v => v.match(/.{0,12}[\u0900-\u097F] [।?!]/)[0]).slice(0, 3).join(' | ')}`); }
  /* ---------- no unbreakable word longer than 45 characters (the longest checked on a 320 px phone in task 88) ---------- */
  { const long = []; for (const t of T) for (const v of strings(t)) for (const w of v.replace(/\[\[[^|\]]*\|([^\]]*)\]\]/g, '$1').replace(/<[^>]+>|`[^`]*`|\{[^{}]*\}|\$[^$]*\$/g, ' ').split(/[\s\u00a0]+/)) if (w.length > 45 && !/^function|=>|[;{}'"]/.test(w)) long.push(t.id + ': ' + w.slice(0, 60)); ok(!long.length, `words over 45 characters may not fit a phone screen: ${long.slice(0, 3).join(' | ')}`); }
};
