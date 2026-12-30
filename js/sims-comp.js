/* Moving experiments for Computer Science. Same rules as sims.js: a stage of 480 x 320, text on the canvas has no markup. */
(function () {
  'use strict';
  const TAU = 2 * Math.PI, sin = Math.sin, C = window.SIMC, SIM = window.SIM;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, ease = k => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
  const range = n => [...Array(n).keys()], DARK = '#141846', BLUE = '#74b9ff', PCOL = ['#74b9ff', '#66e2a5', '#ff9fb8'];
  const head = (g, s) => g.text(s, 12, 24, C.sun, 18, 'start', 800), many = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const box = (g, x, y, w, h, label, col, on) => { g.rect(x, y, w, h, on ? col : DARK, col, 8, on ? 3 : 2); if (label) g.text(label, x + w / 2, y + h / 2 + 5, on ? DARK : col, 14, 'center', 800); };
  /* a small packet that runs along a path of points, k from 0 to 1 */
  const along = (p, k) => { k = clamp(k, 0, 1); const L = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), T = L.reduce((a, b) => a + b, 0); let d = k * T; for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const f = L[i] ? clamp(d / L[i], 0, 1) : 0; return [lerp(p[i][0], p[i + 1][0], f), lerp(p[i][1], p[i + 1][1], f)]; } d -= L[i]; } return p[0]; };
  const chip = (g, s, x, y, col) => { const w = Math.max(24, String(s).length * 8.6 + 14); g.rect(x - w / 2, y - 12, w, 24, col, '#fff', 12, 1.5); g.text(s, x, y + 5, DARK, 13, 'center', 800); };

  /* ---------- data and rules, used by the lessons as well ---------- */
  const UNITS = [['byte', 'bits', 8], ['KB', 'bytes', 1024], ['MB', 'KB', 1024], ['GB', 'MB', 1024], ['TB', 'GB', 1024], ['PB', 'TB', 1024]];
  const FIT = [k => many(k, 'letter'), k => `about ${k === 1 ? 'half a page' : k / 2 + ' pages'} of text`, k => `about ${many(k, 'minute')} of MP3 music`, k => `about ${many(k, 'short film')}`, k => `about ${(k * 262144).toLocaleString('en-US')} photos of 4 MB`, k => `the disks of about ${k * 1024} computers`];
  const GATES = ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'], EXPR = ['A.B', 'A + B', 'A′', '(A.B)′', '(A + B)′', 'A ⊕ B', '(A ⊕ B)′'];
  const WHY = ['AND gives 1 only when both inputs are 1.', 'OR gives 1 when at least one input is 1.', 'NOT turns A around. It does not use B.', 'NAND is the opposite of AND: 0 only when both are 1.', 'NOR is the opposite of OR: 1 only when both are 0.', 'XOR gives 1 when the inputs are different.', 'XNOR gives 1 when the inputs are the same.'];
  const gate = (g, a, b) => [a & b, a | b, 1 - a, 1 - (a & b), 1 - (a | b), a ^ b, 1 - (a ^ b)][g];
  const NAMES = ['Asha', 'Bikash', 'Maya', 'Deepa', 'Esha'], ARR = [12, 7, 45, 3, 20];
  const inN = (x, y) => { const t = .15; return x < t || x > 1 - t || Math.abs(x - (t / 2 + y * (1 - t))) < t * .8; };
  const wave = x => .5 + .33 * sin(TAU * x * 1.5) + .14 * sin(TAU * x * 4 + .6);
  const hashOf = s => { let h = 4660; for (const c of s) h = (h * 33 + c.charCodeAt(0)) % 65521; return h.toString(16).toUpperCase().padStart(4, '0'); };
  const sci = n => { const e = Math.floor(Math.log10(n)); return e < 6 ? Math.round(n).toLocaleString('en-US') : `${(n / 10 ** e).toFixed(1)} × 10^{${e}}`; };
  const COMP = window.COMP = {
    GATES, EXPR, gate, gateSay: v => `${WHY[v.g]} Here ${v.g === 2 ? `A = ${v.a}` : `A = ${v.a} and B = ${v.b}`}, so the output is ${gate(v.g, v.a, v.b)}.`,
    unit(v) { const [name, low, n] = UNITS[v.u], d = v.k * n; return { name: v.u ? name : v.k === 1 ? 'byte' : 'bytes', down: `${v.k} × ${n} = ${d.toLocaleString('en-US')} ${low}`, fits: FIT[v.u](v.k), say: v.u ? `One ${name} is 1024 ${low}. Each small square in the picture is one ${low.replace(/s$/, '')}.` : 'One byte is 8 bits. Each square is one bit, 0 or 1.' }; },
    cpu(v) {
      const { s, a, b } = v, I = ['LOAD A', 'ADD B', 'STORE C'], n = Math.ceil(s / 2);
      return { pc: n + 1, ir: I[n - 1], acc: s < 2 ? 'empty' : s < 4 ? a : a + b, c: s === 6 ? a + b : '?', say: ['Fetch: the program counter sends address 1. The instruction LOAD A comes back on the data bus.', `Execute: the address of A goes out, and its value ${a} comes into the accumulator.`, 'Fetch: address 2 goes out, and ADD B comes back.', `Execute: ${b} comes from memory, and the ALU finds ${a} + ${b} = ${a + b}.`, 'Fetch: address 3 goes out, and STORE C comes back.', `Execute: ${a + b} goes to memory at C. The control bus carries a write signal.`][s - 1] };
    },
    raster(d) { const w = Math.max(5, Math.round(d * .7)), r = []; for (let y = 0; y < d; y++) for (let x = 0; x < w; x++) if (inN((x + .5) / w, (y + .5) / d)) r.push([x, y]); return { w, r }; },
    print(v) { const n = COMP.raster(v.d).r.length; return { name: ['dot matrix', 'inkjet', 'laser'][v.k], kind: v.k ? 'non-impact' : 'impact', dots: n, say: `${['Pins hit an inked ribbon. You hear the noise, and a carbon copy is possible.', 'Very small drops of ink are shot at the paper. Nothing touches it.', 'A laser draws on a charged drum, toner powder sticks to it, and heat melts the powder on the paper.'][v.k]} ${v.d < 16 ? 'With so few dots you can count them, and the sloping line looks like stairs.' : v.d < 36 ? 'The edges are better now.' : 'The dots are so small that the edge looks smooth.'}` }; },
    sched(v) {
      const B = [v.a, v.b, v.c], G = []; let t = 0;
      if (v.k < 2) { const o = [0, 1, 2]; if (v.k) o.sort((x, y) => B[x] - B[y] || x - y); o.forEach(p => { G.push([p, t, t + B[p]]); t += B[p]; }); }
      else { const left = [...B], q = [0, 1, 2]; while (q.length) { const p = q.shift(), r = Math.min(2, left[p]); G.push([p, t, t + r]); t += r; left[p] -= r; if (left[p]) q.push(p); } }
      const end = p => Math.max(...G.filter(x => x[0] === p).map(x => x[2])), wait = [0, 1, 2].map(p => end(p) - B[p]), avg = wait.reduce((a, b) => a + b) / 3;
      return { G, wait, avg, end: t, last: [0, 1, 2].sort((x, y) => end(y) - end(x))[0], say: ['The jobs run in the order in which they came. One long job at the front makes everybody wait.', 'The shortest job goes first. No other order gives a smaller average waiting time.', 'Each job gets a turn of 2 ms and then goes to the end of the queue. Nobody waits long for the first turn.'][v.k] };
    },
    marks: v => [55, 72, v.m, 48, 90],
    sheet(v) {
      const a = Math.min(v.a, v.b), b = Math.max(v.a, v.b), x = COMP.marks(v).slice(a - 1, b), R = `B${a + 1}:B${b + 1}`, s = x.reduce((p, q) => p + q, 0), lo = Math.min(...x);
      return { a, b, text: v.f === 5 ? `=IF(MIN(${R})>=35,"Pass","Fail")` : `=${['SUM', 'AVERAGE', 'MAX', 'MIN', 'COUNT'][v.f]}(${R})`, val: [s, s / x.length, Math.max(...x), lo, x.length, lo >= 35 ? 'Pass' : 'Fail'][v.f], say: [`The sum is ${x.join(' + ')} = ${s}.`, `The sum ${s} is divided by ${x.length}.`, 'The largest value in the range.', 'The smallest value in the range.', 'How many cells of the range hold a number.', `The smallest mark is ${lo}. The test ${lo} >= 35 is ${lo >= 35 ? 'true' : 'false'}.`][v.f] + ' Change the mark of Maya, and the answer changes at once.' };
    },
    flow(v) {
      const L = [['start', null, null, 'The program begins.'], ['read', 1, 0, `n is ${v.n}. The first values are i = 1 and sum = 0.`]]; let i = 1, s = 0;
      while (i <= v.n) { L.push(['test', i, s, `Is ${i} ≤ ${v.n}? Yes. Go into the loop.`]); s += i; L.push(['sum', i, s, `Add i to the sum: ${s - i} + ${i} = ${s}.`]); i++; L.push(['next', i, s, `i becomes ${i}. Go back to the question.`]); }
      L.push(['test', i, s, `Is ${i} ≤ ${v.n}? No. Leave the loop. The question was asked ${v.n + 1} times.`], ['print', i, s, `The answer ${s} is printed.`], ['stop', i, s, 'The program ends.']); const x = L[Math.min(v.s, L.length) - 1];
      return { box: x[0], i: x[1], sum: x[2], say: x[3], no: x[0] === 'test' && x[1] > v.n, name: { start: 'Start', read: 'input and start values', test: 'decision', sum: 'process: add', next: 'process: next i', print: 'output', stop: 'Stop' }[x[0]] };
    },
    stars(v) { const c = i => [i, v.n, v.n - i + 1, i][v.k], total = range(v.n).reduce((s, i) => s + c(i + 1), 0); return { c, total, inner: ['for (j = 1; j <= i; j++)', 'for (j = 1; j <= n; j++)', 'for (j = i; j <= n; j++)', 'for (j = 1; j <= i; j++)'][v.k], say: [`Row i has i stars. The outer loop runs ${many(v.n, 'time')}.`, `Every row has ${many(v.n, 'star')}, because the inner loop always goes to n.`, `The inner loop starts from i, so each row is one shorter. Row 1 has ${many(v.n, 'star')}.`, 'The loops are the same as for the triangle. Only printf has changed: it prints j.'][v.k] }; },
    scan(v) {
      const i = v.s <= 5 ? v.s - 1 : null, seen = ARR.slice(0, Math.min(v.s, 5)), was = seen.slice(0, -1), val = v.k ? seen.reduce((a, b) => a + b, 0) : Math.max(...seen);
      return { i, val, say: v.s === 6 ? `The loop has ended. The ${v.k ? 'sum' : 'largest'} is ${val}.` : v.k ? (i ? `sum = ${val - ARR[i]} + ${ARR[i]} = ${val}.` : 'Start: sum = 0, then add a[0] = 12.') : i ? (ARR[i] > Math.max(...was) ? `a[${i}] = ${ARR[i]} is larger than ${Math.max(...was)}, so max changes to ${ARR[i]}.` : `a[${i}] = ${ARR[i]} is not larger than ${val}, so max stays.`) : 'Start: max = a[0] = 12.' };
    },
    page(v) { const time = v.p * 8 / v.m; return { time, now: ['you press Enter', 'DNS finds the address', 'the request goes out', 'the page comes back', 'the browser draws'][v.s - 1], say: ['You type sunrise.example. The browser needs the number of the server.', 'DNS answers: the number (IP address) is 203.0.113.7.', 'The browser asks the server for the page.', `The page comes in small packets. ${v.p} MB = ${v.p * 8} Mb, and ${v.p * 8} ÷ ${v.m} = ${+time.toFixed(2)} s.`, 'The packets are put together, and the page appears.'][v.s - 1] }; },
    hold(v, x) { const n = 2 ** v.b, i = Math.min(v.r - 1, Math.floor(x * v.r)); return Math.round(wave((i + .5) / v.r) * (n - 1)) / (n - 1); },
    sound(v) { let e = 0; for (let i = 0; i < 480; i++) { const x = (i + .5) / 480; e += Math.abs(COMP.hold(v, x) - wave(x)); } e = e / 480 * 100; return { levels: 2 ** v.b, bits: v.r * v.b, err: e, say: `${v.r} samples × ${v.b} bits = ${v.r * v.b} bits. ${e > 12 ? 'The copy is very rough.' : e > 5 ? 'You can see the shape, but the steps are large.' : 'The steps are close to the real wave.'} ${v.b <= 2 ? 'Give more bits: there are too few levels.' : v.r < 20 ? 'Take more samples: the fast parts of the wave are lost.' : ''}` }; },
    pass(v) {
      const K = [26, 52, 62, 94][v.c], n = K ** v.l, s = n / 1e10, Y = 31557600, U = [[1, 'less than 1 second'], [60, x => `${x.toFixed(0)} s`], [3600, x => `${(x / 60).toFixed(0)} minutes`], [86400, x => `${(x / 3600).toFixed(0)} hours`], [Y, x => `${(x / 86400).toFixed(0)} days`]], u = U.find(q => s < q[0]);
      return { kinds: K, n, sec: s, count: sci(n), time: u ? (typeof u[1] === 'string' ? u[1] : u[1](s)) : `${sci(s / Y)} years`, say: `${K}^{${v.l}} possible passwords, at ten thousand million tries in one second. ${s < 86400 ? 'This is too weak.' : s < 100 * Y ? 'This is fair, but not for a bank.' : 'This is strong, if it is not a common word or name.'}` };
    },
    sign(v) {
      const msg = 'Pay Rs 500', got = v.m ? 'Pay Rs 900' : msg, h1 = hashOf(msg), h2 = v.k ? h1 : hashOf('x' + h1), h3 = hashOf(got), ok = h2 === h3;
      return { msg, got, h1, h2, h3, ok, say: ['The computer makes a short code, the hash, from the whole message.', v.k ? 'The hash is locked with the private key. This locked hash is the signature.' : 'A thief has no private key, so a false key is used to lock the hash.', v.m ? 'On the way someone changes 500 to 900. The signature stays as it was.' : 'Message and signature travel together.', ok ? 'The two hashes are the same. The message is from the owner of the key, and nobody changed it.' : `The two hashes are different. ${v.m ? 'The message was changed' : ''}${v.m && !v.k ? ', and ' : ''}${v.k ? '' : `${v.m ? 't' : 'T'}he key was not the sender’s`}. Do not trust it.`][v.s - 1] };
    }
  };

  /* ---------- storage ladder ---------- */
  SIM['comp-intro'] = {
    tip: 'Move up the ladder: each square is the whole step below.', still: 3,
    draw(g, v, t) {
      const x = COMP.unit(v), n = v.u ? 32 : 0; head(g, `${v.k} ${x.name}`);
      UNITS.forEach((u, i) => { const y = 270 - i * 42, on = i === v.u; g.rect(14, y - 15, 86, 32, on ? C.sun : DARK, on ? '#fff' : C.vio, 8, 2); g.text(i ? u[0] : 'byte', 57, y + 6, on ? DARK : C.soft, 16, 'center', 800); if (i < 5) g.text('× 1024', 104, y - 12, C.soft, 12, 'start'); });
      const S = 208, X = 176, Y = 46, k = ease(t / 2.2);
      if (!v.u) { range(8).forEach(i => { const on = (Math.floor(t * 1.5) * 37 + 89) >> i & 1, a = k * 8 > i; g.rect(X + 2 + i * 34, 120, 30, 46, a ? (on ? C.sun : DARK) : DARK, C.vio, 6, 2); if (a) g.text(String(on), X + 17 + i * 34, 150, on ? DARK : C.soft, 20, 'center', 800); }); g.text('8 bits make one byte', 312, 200, C.ink, 16, 'center', 700); }
      else { g.rect(X, Y, S, S, DARK, C.vio, 4, 2); const full = Math.floor(k * 1024), z = S / n; for (let r = 0; r < Math.floor(full / 32); r++) g.rect(X, Y + S - (r + 1) * z, S, z - .8, r % 2 ? '#5b8fe0' : BLUE); const m = full % 32; if (m) g.rect(X, Y + S - (Math.floor(full / 32) + 1) * z, m * z, z - .8, C.sun); range(31).forEach(i => g.line(X + (i + 1) * z, Y, X + (i + 1) * z, Y + S, DARK, .8)); g.text(`${full} of 1024 ${UNITS[v.u][1]}`, X + S / 2, Y + S + 20, C.ink, 15, 'center', 700); }
      range(Math.min(v.k, 16)).forEach(i => g.rect(402 + (i % 4) * 17, 60 + Math.floor(i / 4) * 17, 14, 14, C.ex, null, 3)); if (v.u) { g.text(`${v.k} of them`, 434, 148, C.ex, 13, 'center', 700); }
      g.text(x.fits[0].toUpperCase() + x.fits.slice(1), 290, 300, C.sun, 16, 'center', 800);
    },
    goals: [['Show exactly 2048 MB.', v => v.u === 3 && v.k === 2], ['Show 128 bits.', v => v.u === 0 && v.k === 16], ['Reach the top of the ladder.', v => v.u === 5]]
  };

  /* ---------- fetch and execute ---------- */
  SIM['comp-arch'] = {
    tip: 'Use the Step slider, and watch which bus lights up.', still: 1.1,
    draw(g, v, t) {
      const x = COMP.cpu(v), k = (t * .45) % 1, f = v.s % 2 === 1, n = Math.ceil(v.s / 2), done = k > .86; head(g, `Step ${v.s}: ${f ? 'fetch' : 'execute'} ${x.ir}`);
      g.rect(12, 44, 176, 262, DARK, C.ink, 10, 2); g.text('CPU', 100, 62, C.ink, 14, 'center', 800);
      box(g, 24, 72, 152, 34, 'Control unit', C.bad, f || k < .5); const add = v.s === 4 && k > .62; box(g, 24, 114, 152, 34, add ? `${v.a} + ${v.b} = ${v.a + v.b}` : 'ALU', C.ex, add);
      const prev = v.s > 1 ? COMP.cpu({ ...v, s: v.s - 1 }) : { pc: 1, ir: 'empty', acc: 'empty' }, reg = (y, nm, val, old) => { const ch = val !== old; g.text(nm, 26, y + 18, C.soft, 13, 'start'); g.rect(92, y, 84, 26, ch && done ? C.sun : '#232a6b', C.vio, 6, 1.5); g.text(String(done ? val : old), 134, y + 18, ch && done ? DARK : C.ink, 13, 'center', 800); };
      reg(162, 'PC', x.pc, f ? n : x.pc); reg(196, 'IR', x.ir, f ? (n > 1 ? COMP.cpu({ ...v, s: v.s - 1 }).ir : 'empty') : x.ir); reg(230, 'ACC', x.acc, prev.acc); g.text('registers', 100, 280, C.soft, 13, 'center');
      const R = [['1', 'LOAD A'], ['2', 'ADD B'], ['3', 'STORE C'], ['A', v.a], ['B', v.b], ['C', v.s === 6 && done ? x.c : '?']], hit = f ? n - 1 : n + 2; g.text('Memory', 398, 46, C.ink, 14, 'center', 800);
      R.forEach((r, i) => { const y = 54 + i * 42, on = i === hit; g.rect(330, y, 136, 34, on ? '#2f3a94' : DARK, on ? C.sun : C.vio, 6, on ? 3 : 1.5); g.text(r[0], 346, y + 22, C.soft, 14, 'center'); g.text(String(r[1]), 408, y + 22, on ? C.sun : C.ink, 15, 'center', 800); });
      const ym = 54 + hit * 42 + 17, write = v.s === 6, lane = [[92, 'address bus', C.key], [160, 'data bus', C.ex], [228, 'control bus', C.bad]], ph = k < .36 ? 0 : 1;
      lane.forEach(([y, nm, col], i) => { const on = i === 0 ? ph === 0 : i === 1 ? ph === 1 : true; g.line(190, y, 258, y, col, on ? 6 : 2.5); g.line(258, y, 258, ym, col, on ? 3 : 1); g.line(258, ym + (i - 1) * 4, 328, ym + (i - 1) * 4, col, on ? 4 : 1.5); g.text(nm, 224, y - 9, col, 12, 'center', 700); });
      const pth = y => [[190, y], [258, y], [258, ym], [328, ym]]; if (ph === 0) { const p = along(pth(92), k / .34); chip(g, R[hit][0], p[0], p[1], C.key); } else if (!done) { const q = (k - .36) / .5, p = along(pth(160), write ? q : 1 - q); chip(g, write ? v.a + v.b : R[hit][1], p[0], p[1], C.ex); }
      const c = along(pth(228), k / .3); if (k < .34) chip(g, write ? 'write' : 'read', c[0], c[1], C.bad);
    },
    goals: [['Make the ALU add.', v => v.s === 4], ['Store 15 in memory.', v => v.s === 6 && v.a + v.b === 15], ['Put 9 in the accumulator before the addition.', v => v.a === 9 && (v.s === 2 || v.s === 3)]]
  };

  /* ---------- printers ---------- */
  SIM['comp-devices'] = {
    tip: 'Add more dots and watch the edges.', still: 3.4,
    draw(g, v, t) {
      const R = COMP.raster(v.d), T = 4.2, k = (t % (T + 2.2)) / T, H = 216, z = H / v.d, W = R.w * z, X = 285 - W / 2, Y = 62, row = clamp(k, 0, 1) * v.d, done = k >= 1; head(g, `${['Dot matrix', 'Inkjet', 'Laser'][v.k]} printer`);
      g.rect(X - 28, Y - 14, W + 56, H + 28, '#f6f4ea', null, 4);
      const ink = ['#33383f', '#1857b8', '#0d0f14'][v.k], laser = v.k === 2; R.r.forEach(([x, y]) => { if (y < Math.floor(row) || (Math.floor(row) === y && !laser && (x + 1) / R.w < row % 1)) { if (laser && !done) { g.rect(X + x * z, Y + y * z, z, z, row - y > v.d * .16 ? ink : '#8b8f99'); return; } v.d > 40 ? g.rect(X + x * z, Y + y * z, z + .3, z + .3, ink) : g.circ(X + (x + .5) * z, Y + (y + .5) * z, z * (laser ? .56 : v.k ? .52 : .46), ink); } });
      if (!done) {
        const yy = Y + row * z, xx = X + (row % 1) * W;
        if (v.k === 0) { const hit = sin(t * 40) > 0; g.rect(xx - 10, yy - 22, 20, 18, '#6d75c9', '#fff', 4, 1.5); range(3).forEach(i => g.line(xx - 5 + i * 5, yy - 4, xx - 5 + i * 5, yy + (hit ? 2 : -2), '#fff', 2)); g.line(X - 24, yy - 1, X + W + 24, yy - 1, '#4a2530', 3); }
        else if (v.k === 1) { g.rect(xx - 14, yy - 30, 28, 20, BLUE, '#fff', 5, 1.5); range(4).forEach(i => { const q = (t * 6 + i / 4) % 1; g.circ(xx - 6 + i * 4, yy - 9 + q * 9, 1.8, '#1857b8'); }); }
        else { g.line(X - 28, yy, X + W + 28, yy, '#ff5a5a', 2.5); g.circ(X + W / 2 + Math.sin(t * 22) * W / 2, yy, 5, '#ffb3b3'); const h = Y + Math.max(0, row - v.d * .16) * z; g.rect(X - 28, h - 4, W + 56, 8, 'rgba(255,140,60,.55)'); g.text('laser', X + W + 36, yy + 1, '#ff8a8a', 14, 'start', 700); g.text('+ toner', X + W + 36, yy + 17, '#ff8a8a', 14, 'start', 700); if (Math.abs(h - yy) > 22) g.text('heat', X + W + 36, h + 5, '#ffb066', 14, 'start', 700); }
      }
      const L = [['Pins hit', 'a ribbon', 'noisy', 'carbon copy'], ['Drops of ink', 'are sprayed', 'quiet', 'good colour'], ['Powder is', 'melted on', 'quiet, fast', 'very clear']][v.k]; L.forEach((s, i) => g.text(s, 14, 82 + i * 26 + (i > 1 ? 14 : 0), i > 1 ? C.ex : C.ink, 15, 'start', i > 1 ? 700 : 500)); g.text(`${v.d} rows`, 14, 244, C.sun, 16, 'start', 800); g.text(`${R.r.length} dots`, 14, 266, C.sun, 16, 'start', 800); g.text(done ? 'Finished' : `row ${Math.min(v.d, Math.floor(row) + 1)}`, 14, 290, C.dim, 14, 'start');
    },
    goals: [['Print with melted powder.', v => v.k === 2], ['Use more than 1000 dots.', v => COMP.raster(v.d).r.length > 1000], ['Spray the letter with 30 rows.', v => v.k === 1 && v.d === 30]]
  };

  /* ---------- binary bulbs ---------- */
  SIM['number-system'] = {
    tip: 'Tap a bulb to switch it on or off.', still: 2,
    draw(g, v, t, dt, st) {
      st.n = st.n == null ? v.n : st.n + (v.n - st.n) * Math.min(1, dt * 9); head(g, 'Eight switches'); const on = [];
      range(8).forEach(i => { const w = 2 ** (7 - i), x = 36 + i * 58, b = v.n & w ? 1 : 0; if (b) { on.push(w); g.glow(x, 92, 40, 'rgba(255,196,61,.55)'); } g.circ(x, 92, 21, b ? C.sun : DARK, b ? '#fff' : C.vio, 2.5); g.rect(x - 8, 113, 16, 10, '#8d95d8', null, 2); g.text(String(b), x, 152, b ? C.sun : C.soft, 24, 'center', 800); g.text(String(w), x, 56, b ? C.ink : C.dim, 15, 'center', 700);
        if (b) { const k = (t * .6 + i * .07) % 1; g.fade(1 - k, () => g.circ(x, 160 + k * 30, 3.5, C.sun)); } });
      [[0, 'upper 4 bits'], [4, 'lower 4 bits']].forEach(([s, n], q) => { const x = 12 + s * 58, h = (q ? v.n & 15 : v.n >> 4); g.line(x + 6, 166, x + 216, 166, q ? C.ex : C.key, 3); g.text(`${n} = ${h} = ${h.toString(16).toUpperCase()} in hex`, x + 111, 184, q ? C.ex : C.key, 14, 'center', 700); });
      g.text(on.length ? on.join(' + ') : '0', 240, 222, C.ink, on.length > 6 ? 17 : 20, 'center', 700); g.text(`= ${Math.round(st.n)}`, 240, 264, C.sun, 38, 'center', 800); g.text(`octal ${v.n.toString(8)}`, 70, 300, C.soft, 16, 'center'); g.text(`hexadecimal ${v.n.toString(16).toUpperCase()}`, 400, 300, C.soft, 16, 'center');
    },
    tap: (v, x, y) => { const i = Math.round((x - 36) / 58); return y > 40 && y < 165 && i >= 0 && i < 8 ? { n: v.n ^ 2 ** (7 - i) } : null; },
    goals: [['Make 100.', v => v.n === 100], ['Light only one bulb, and make more than 50.', v => v.n === 64 || v.n === 128], ['Make AA in hexadecimal.', v => v.n === 170]]
  };

  /* ---------- logic gates ---------- */
  function shape(g, n, x, y, s, col, fill) {
    const inv = [3, 4, 6, 2].includes(n), and = n === 0 || n === 3, not = n === 2, p = []; const q = (a, b, c, m = 14) => range(m + 1).forEach(i => { const u = i / m; p.push([(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1]]); });
    let end; if (not) { p.push([x - s, y - s * .9], [x + s * .8, y], [x - s, y + s * .9]); end = x + s * .8; }
    else if (and) { p.push([x - s, y - s]); range(21).forEach(i => { const a = -TAU / 4 + i / 20 * TAU / 2; p.push([x + .2 * s + s * Math.cos(a), y + s * Math.sin(a)]); }); p.push([x - s, y + s]); end = x + 1.2 * s; }
    else { q([x - 1.1 * s, y - s], [x + .7 * s, y - s], [x + 1.3 * s, y]); q([x + 1.3 * s, y], [x + .7 * s, y + s], [x - 1.1 * s, y + s]); q([x - 1.1 * s, y + s], [x - .5 * s, y], [x - 1.1 * s, y - s]); end = x + 1.3 * s; if (n > 4) { const c = range(15).map(i => { const u = i / 14; return [(1 - u) ** 2 * (x - 1.35 * s) + 2 * u * (1 - u) * (x - .75 * s) + u * u * (x - 1.35 * s), y - s + 2 * s * u]; }); g.poly(c, col, 3.5); } }
    g.poly(p, col, 3.5, fill, null, true); if (inv) { g.circ(end + 8, y, 8, fill, col, 3.5); end += 16; } return end;
  }
  SIM.boolean = {
    tip: 'Tap A or B to change it.', still: 1,
    draw(g, v, t) {
      const not = v.g === 2, o = gate(v.g, v.a, v.b), Y = 132, ya = not ? Y : 96, yb = 168, hot = on => on ? C.sun : '#59609f'; head(g, `${GATES[v.g]} gate`); g.text(`F = ${EXPR[v.g]}`, 150, 24, C.ink, 17, 'start', 700);
      const ent = not ? 158 : v.g === 0 || v.g === 3 ? 158 : v.g > 4 ? 155 : 160, wire = (x1, x2, y, on) => { g.line(x1, y, x2, y, hot(on), on ? 5 : 3); range(Math.max(1, Math.round((x2 - x1) / 45))).forEach((i, _, a) => g.circ(x1 + ((t * (on ? .9 : .35) + i / a.length) % 1) * (x2 - x1), y, on ? 4 : 2.5, on ? '#fff' : '#8d95d8')); };
      wire(64, ent, ya, v.a); if (!not) wire(64, ent, yb, v.b); const end = shape(g, v.g, 200, Y, 42, C.key, '#232a6b'); wire(end, 306, Y, o);
      [['A', ya, v.a], not ? null : ['B', yb, v.b]].filter(Boolean).forEach(([n, y, x]) => { g.rect(24, y - 19, 42, 38, x ? C.sun : DARK, '#fff', 8, 2.5); g.text(String(x), 45, y + 8, x ? DARK : C.ink, 22, 'center', 800); g.text(n, 13, y + 6, C.soft, 16, 'center', 800); });
      if (o) g.glow(330, Y, 62, 'rgba(255,196,61,.6)'); g.circ(330, Y, 25, o ? C.sun : DARK, '#fff', 2.5); g.text(String(o), 330, Y + 8, o ? DARK : C.soft, 22, 'center', 800);
      const rows = not ? [[0, 0], [1, 0]] : [[0, 0], [0, 1], [1, 0], [1, 1]], X = 382; g.text(not ? 'A   F' : 'A  B  F', X + 43, 60, C.ink, 16, 'center', 800); rows.forEach(([a, b], i) => { const y = 68 + i * 34, on = a === v.a && (not || b === v.b); g.rect(X, y, 86, 30, on ? C.sun : DARK, C.vio, 6, 1.5); g.text(not ? `${a}     ${gate(v.g, a, 0)}` : `${a}   ${b}   ${gate(v.g, a, b)}`, X + 43, y + 21, on ? DARK : C.ink, 17, 'center', 800); });
      GATES.forEach((n, i) => { const x = 36 + i * 68, on = i === v.g; g.rect(x - 31, 262, 62, 34, on ? C.sun : DARK, C.vio, 8, 2); g.text(n, x, 284, on ? DARK : C.soft, 15, 'center', 800); });
    },
    tap: (v, x, y) => y > 255 ? { g: clamp(Math.round((x - 36) / 68), 0, 6) } : x < 80 && y > 40 && y < 200 ? (v.g === 2 || y < 132 ? { a: 1 - v.a } : { b: 1 - v.b }) : null,
    goals: [['Light the lamp with XOR.', v => v.g === 5 && gate(5, v.a, v.b) === 1], ['Light the lamp while both switches are off.', v => !v.a && !v.b && gate(v.g, 0, 0) === 1], ['Find the gate that is off only for 1 and 1.', v => v.g === 3 && v.a === 1 && v.b === 1]]
  };

  /* ---------- CPU scheduling ---------- */
  SIM.os = {
    tip: 'Change the length of a job with the sliders.', still: 4.4,
    draw(g, v, t) {
      const x = COMP.sched(v), now = Math.min(x.end, (t * 3.2) % (x.end + 5)), cur = x.G.find(q => now >= q[1] && now < q[2]), X = 60, W = 396, u = W / Math.max(12, x.end); head(g, ['First come, first served', 'Shortest job first', 'Round robin, 2 ms a turn'][v.k]);
      const B = [v.a, v.b, v.c], did = p => x.G.filter(q => q[0] === p).reduce((s, q) => s + clamp(now - q[1], 0, q[2] - q[1]), 0);
      range(3).forEach(p => { const y = 50 + p * 34, d = did(p), on = cur && cur[0] === p; g.text(`P${p + 1}`, 34, y + 19, PCOL[p], 17, 'center', 800); g.rect(60, y, B[p] * 22, 26, DARK, PCOL[p], 6, 2); if (d > 0) g.rect(60, y, d * 22, 26, PCOL[p], null, 6); g.text(`${B[p]} ms`, 68 + B[p] * 22, y + 19, C.soft, 14, 'start'); g.text(d >= B[p] ? 'finished' : on ? 'working' : 'waiting', 300, y + 19, d >= B[p] ? C.ex : on ? C.sun : C.soft, 15, 'start', 700); });
      g.rect(388, 52, 78, 88, '#232a6b', cur ? PCOL[cur[0]] : C.vio, 10, 3); g.text('CPU', 427, 76, C.ink, 15, 'center', 800); g.text(cur ? `P${cur[0] + 1}` : 'free', 427, 114, cur ? PCOL[cur[0]] : C.dim, 24, 'center', 800); if (cur) range(4).forEach(i => { const a = t * 4 + i * TAU / 4; g.circ(427 + 38 * Math.cos(a) * .8, 128 + 4 * Math.sin(a), 2.5, C.sun); });
      g.text('Order on the CPU', X, 178, C.ink, 15, 'start', 700); let end = -99; x.G.forEach(([p, a, b]) => { if (now <= a) return; const z = Math.min(b, now); g.rect(X + a * u, 188, (z - a) * u - 1, 40, PCOL[p], null, 4); if ((z - a) * u > 24) g.text(`P${p + 1}`, X + (a + z) / 2 * u, 213, DARK, 15, 'center', 800); if (now >= b && b * u - end > 17) { g.text(String(b), X + b * u, 246, C.soft, 13, 'center'); end = b * u; } }); g.text('0', X, 246, C.soft, 13, 'center'); g.line(X, 228, X + W, 228, C.soft, 1.5); g.line(X + now * u, 182, X + now * u, 234, '#fff', 2);
      const fin = now >= x.end; g.text(`Waiting: ${x.wait.map((w, i) => `P${i + 1} ${w}`).join(', ')} ms`, 240, 276, C.ink, 16, 'center', 700); g.text(`Average ${+x.avg.toFixed(2)} ms`, 240, 304, fin ? C.sun : C.soft, 20, 'center', 800);
    },
    goals: [['Keep P1 at 6 ms and bring the average waiting below 2.5 ms.', v => v.a === 6 && COMP.sched(v).avg < 2.5], ['Make first-come, first-served as good as shortest first.', v => v.k === 0 && Math.abs(COMP.sched(v).avg - COMP.sched({ ...v, k: 1 }).avg) < 1e-9], ['In round robin, let P1 finish last.', v => v.k === 2 && COMP.sched(v).last === 0]]
  };

  /* ---------- spreadsheet ---------- */
  SIM.office = {
    tip: 'Tap a student to change the last row of the range.', still: 2,
    draw(g, v, t) {
      const x = COMP.sheet(v), M = COMP.marks(v), X = 52, Y = 92, H = 28, WA = 120, WB = 84, k = ease((t % 4) / 1.6), B = X + WA; g.rect(12, 12, 456, 34, '#f6f4ea', null, 6); g.text('fx', 30, 35, '#77705a', 16, 'center', 700); g.text(x.text, 52, 35, '#1d2350', 17, 'start', 700);
      ['A', 'B', 'C'].forEach((c, i) => { const x0 = [X, B, B + WB][i], w = [WA, WB, 104][i]; g.rect(x0, Y - 30, w - 1, 28, '#232a6b'); g.text(c, x0 + w / 2, Y - 11, C.soft, 14, 'center', 700); });
      range(7).forEach(r => { const y = Y + r * H; g.rect(14, y, 37, H - 1, '#232a6b'); g.text(String(r + 1), 32, y + 19, C.soft, 13, 'center'); [[X, WA], [B, WB], [B + WB, 104]].forEach(([a, w]) => g.rect(a, y, w - 1, H - 1, '#f6f4ea')); if (!r) { g.text('Name', X + 8, y + 19, '#1d2350', 15, 'start', 800); g.text('Marks', B + WB - 10, y + 19, '#1d2350', 15, 'end', 800); g.text('Answer', B + WB + 10, y + 19, '#1d2350', 15, 'start', 800); } else if (r < 6) { const low = M[r - 1] < 35; g.text(NAMES[r - 1], X + 8, y + 19, '#1d2350', 15, 'start'); g.text(String(M[r - 1]), B + WB - 10, y + 19, low ? '#c2382b' : '#1d2350', 15, 'end', 700); } });
      const y1 = Y + x.a * H, y2 = Y + (x.b + 1) * H; g.rect(B, y1, WB - 1, y2 - y1 - 1, 'rgba(47,116,224,.18)', '#2f74e0', 2, 3);
      for (let i = x.a; i <= x.b; i++) if (k < 1) { const p = [lerp(B + WB / 2, B + WB + 52, k), lerp(Y + i * H + 14, Y + H + 14, k)]; chip(g, M[i - 1], p[0], p[1], C.sun); }
      if (k > .8) { g.rect(B + WB, Y + H, 103, H - 1, '#ffe08a', '#1d2350', 2, 2); g.text(typeof x.val === 'number' ? String(+x.val.toFixed(2)) : x.val, B + WB + 52, Y + H + 20, x.val === 'Fail' ? '#c2382b' : '#1d2350', 17, 'center', 800); }
      M.forEach((m, i) => { const h = Math.max(1, m * 1.9), x0 = 370 + i * 20, on = i + 1 >= x.a && i + 1 <= x.b; g.rect(x0, 287 - h, 16, h, on ? BLUE : '#59609f', null, 3); g.text(NAMES[i][0], x0 + 8, 305, C.soft, 13, 'center'); });
    },
    tap: (v, x, y) => { const r = Math.floor((y - 92) / 28); return x < 260 && r >= 1 && r <= 5 ? { b: r } : null; },
    goals: [['Get an average of 70 or more for all five students.', v => v.f === 1 && COMP.sheet(v).a === 1 && COMP.sheet(v).b === 5 && COMP.sheet(v).val >= 70], ['Make COUNT give 3.', v => v.f === 4 && COMP.sheet(v).val === 3], ['Make IF say Fail.', v => v.f === 5 && COMP.sheet(v).val === 'Fail']]
  };

  /* ---------- flowchart ---------- */
  const FLOW = { start: [150, 30], read: [150, 78], test: [150, 146], sum: [150, 218], next: [150, 270], print: [330, 218], stop: [330, 270] };
  SIM.programming = {
    tip: 'Use the Step slider to walk through the chart.', still: 1,
    draw(g, v, t) {
      const x = COMP.flow(v), P = FLOW, col = { start: C.ink, read: C.key, test: C.bad, sum: C.ex, next: C.ex, print: C.key, stop: C.ink }, ar = (...p) => { for (let i = 0; i < p.length - 2; i++) g.line(p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], C.soft, 2); const a = p[p.length - 2], b = p[p.length - 1]; g.arrow(a[0], a[1], b[0], b[1], C.soft, 2); };
      ar([150, 42], [150, 62]); ar([150, 94], [150, 110]); ar([150, 182], [150, 202]); ar([150, 234], [150, 254]); ar([88, 270], [34, 270], [34, 146], [72, 146]); ar([228, 146], [330, 146], [330, 202]); ar([330, 234], [330, 256]); g.text('Yes', 168, 198, C.ex, 14, 'start', 700); g.text('No', 256, 138, C.bad, 14, 'center', 700);
      const par = (cx, cy, w, h, c, f) => g.poly([[cx - w / 2 + 10, cy - h / 2], [cx + w / 2 + 10, cy - h / 2], [cx + w / 2 - 10, cy + h / 2], [cx - w / 2 - 10, cy + h / 2]], c, 2.5, f, null, true);
      for (const k in P) { const [a, b] = P[k], on = x.box === k, c = col[k], f = on ? c : DARK, ink = on ? DARK : c; if (on) g.glow(a, b, 78, 'rgba(255,196,61,.35)'); if (k === 'start' || k === 'stop') g.rect(a - 42, b - 13, 84, 26, f, c, 13, 2.5); else if (k === 'read') par(a, b, 168, 32, c, f); else if (k === 'print') par(a, b, 108, 32, c, f); else if (k === 'test') g.poly([[a, b - 36], [a + 78, b], [a, b + 36], [a - 78, b]], c, 2.5, f, null, true); else g.rect(a - 62, b - 16, 124, 32, f, c, 4, 2.5); g.text({ start: 'Start', stop: 'Stop', read: 'Read n; i = 1, sum = 0', test: `Is i ≤ n ?`, sum: 'sum = sum + i', next: 'i = i + 1', print: 'Print sum' }[k], a, b + 5, ink, 14, 'center', 800); }
      const [a, b] = P[x.box], q = 1 + .2 * sin(t * 5); g.circ(a - (x.box === 'test' ? 90 : x.box === 'read' ? 104 : 74), b, 6 * q, C.sun, '#fff', 2); g.text('You are here', 464, 22, C.sun, 13, 'end', 700); g.circ(372, 17, 5, C.sun, '#fff', 1.5);
      [['n', v.s > 1 ? v.n : '?'], ['i', x.i == null ? '?' : x.i], ['sum', x.sum == null ? '?' : x.sum]].forEach(([n, z], i) => { const X = 416, Y = 46 + i * 52; g.text(n, X - 34, Y + 24, C.soft, 16, 'end', 700); g.rect(X - 26, Y, 74, 36, '#232a6b', C.vio, 8, 2); g.text(String(z), X + 11, Y + 25, C.sun, 20, 'center', 800); });
    },
    goals: [['Reach a moment when the diamond says No.', v => COMP.flow(v).no], ['Print the sum for n = 5.', v => v.n === 5 && COMP.flow(v).box === 'print'], ['Stop where the sum is 6.', v => COMP.flow(v).sum === 6]]
  };

  /* ---------- nested loops ---------- */
  SIM['c-control'] = {
    tip: 'Watch i and j while the pattern grows.', still: 5.3,
    draw(g, v, t) {
      const x = COMP.stars(v), rate = Math.max(3, x.total / 5), m = Math.min(x.total, Math.floor((t * rate) % (x.total + rate * 2.5))); let i = 1, j = m; while (i < v.n && j >= x.c(i)) { j -= x.c(i); i++; } const end = m >= x.total, ci = end ? v.n : i, cj = v.k === 2 ? ci + j : j + 1; head(g, ['Triangle', 'Square', 'Falling triangle', 'Rows of numbers'][v.k]);
      const L = ['for (i = 1; i <= n; i++)', '{', '  ' + x.inner, v.k === 3 ? '    printf("%d ", j);' : '    printf("* ");', '  printf("\\n");', '}'], on = end ? -1 : 3; L.forEach((s, q) => { const y = 64 + q * 26; if (q === on) g.rect(8, y - 17, 236, 24, 'rgba(255,196,61,.25)', null, 5); g.text(s.replace(/ {2}/g, '\u00a0\u00a0\u00a0'), 14, y, q === 0 ? C.key : q === 2 ? C.ex : C.ink, 14.5, 'start', 600); });
      [['n', v.n, C.ink], ['i (row)', ci, C.key], ['j', end ? '–' : cj, C.ex]].forEach(([n, z, c], q) => { const X = 14 + q * 78; g.text(n, X + 34, 240, C.soft, 14, 'center'); g.rect(X, 248, 68, 38, DARK, c, 8, 2.5); g.text(String(z), X + 34, 274, c, 21, 'center', 800); });
      g.rect(262, 44, 206, 244, '#0d1033', C.vio, 10, 2); g.text('Output', 274, 62, C.sun, 13, 'start', 700); let left = m; const z = 26; for (let r = 1; r <= v.n; r++) for (let c = 0; c < x.c(r); c++) { if (left-- <= 0) break; const new_ = left < 0 ? 0 : left === 0 && !end; g.text(v.k === 3 ? String(c + 1) : '★', 284 + c * z, 92 + (r - 1) * 28, new_ ? C.sun : r === ci && !end ? C.ex : C.ink, v.k === 3 ? 20 : 19, 'center', 800); }
      g.text(end ? `Finished: ${x.total} printed` : `${m} of ${x.total}`, 365, 308, end ? C.sun : C.soft, 14, 'center', 700);
    },
    goals: [['Draw a falling triangle with 5 rows.', v => v.k === 2 && v.n === 5], ['Print exactly 49 stars.', v => COMP.stars(v).total === 49], ['Print 21 numbers.', v => v.k === 3 && v.n === 6]]
  };

  /* ---------- array ---------- */
  SIM['c-arrays'] = {
    tip: 'Move the Step slider along the boxes.', still: 1.4,
    draw(g, v, t) {
      const x = COMP.scan(v), k = ease(t / .9), best = v.k ? -1 : ARR.indexOf(x.val); head(g, v.k ? 'Sum of an array' : 'Largest in an array');
      ARR.forEach((a, i) => { const X = 30 + i * 86, on = i === x.i, past = v.s === 6 || i < x.i; g.rect(X, 92, 80, 62, on ? C.sun : past ? '#2f3a94' : DARK, i === best && v.s > 1 ? C.ex : on ? '#fff' : C.vio, 8, i === best ? 4 : 2); g.text(String(a), X + 40, 132, on ? DARK : C.ink, 26, 'center', 800); g.text(`a[${i}]`, X + 40, 174, C.soft, 15, 'center'); g.text(String(1000 + 4 * i), X + 40, 84, C.soft, 13, 'center'); });
      g.text('addresses in memory', 30, 60, C.soft, 13, 'start'); if (x.i != null) { const X = 70 + x.i * 86, y = 190 + 3 * sin(t * 4); g.arrow(X, y + 24, X, y, C.sun, 3); g.text(`i = ${x.i}`, X, y + 42, C.sun, 16, 'center', 800); } else g.text('i = 5, so i < 5 is false: the loop ends', 240, 214, C.sun, 16, 'center', 700);
      const was = v.s > 1 ? COMP.scan({ ...v, s: v.s - 1 }).val : 0; g.rect(170, 254, 140, 48, DARK, v.k ? C.key : C.ex, 10, 3); g.text(v.k ? 'sum' : 'max', 158, 284, C.soft, 18, 'end', 800); g.text(String(k < 1 && v.s > 1 ? was : x.val), 240, 287, v.k ? C.key : C.ex, 27, 'center', 800);
      if (x.i != null && k < 1 && (v.k || x.val !== was)) { const p = [lerp(70 + x.i * 86, 240, k), lerp(124, 278, k)]; chip(g, ARR[x.i], p[0], p[1], C.sun); } else if (x.i != null && !v.k && v.s > 1 && x.val === was) g.text(`${ARR[x.i]} > ${was} ? No`, 392, 284, C.bad, 16, 'center', 700); else if (x.i != null && !v.k && v.s > 1) g.text(`${ARR[x.i]} > ${was} ? Yes`, 392, 284, C.ex, 16, 'center', 700);
    },
    goals: [['Stop at the step where max changes to 45.', v => v.k === 0 && v.s === 3], ['Find the sum of all five.', v => v.k === 1 && v.s === 6], ['Stop when the sum is 67.', v => v.k === 1 && v.s === 4]]
  };

  /* ---------- a page travels ---------- */
  const screen = (g, x, y, w, h) => { g.rect(x, y, w, h, '#f6f4ea', '#8d95d8', 8, 4); g.rect(x + w / 2 - 8, y + h, 16, 12, '#8d95d8'); g.rect(x + w / 2 - 26, y + h + 11, 52, 6, '#8d95d8', null, 3); };
  SIM.internet = {
    tip: 'Move the Step slider from 1 to 5.', still: 1.6,
    draw(g, v, t) {
      const x = COMP.page(v), s = v.s, k = (t * .5) % 1; head(g, `${s}. ${x.now[0].toUpperCase()}${x.now.slice(1)}`);
      const cloud = (cx, cy) => [[-58, 4, 24], [-26, -12, 32], [14, -16, 34], [50, 0, 27], [0, 14, 34], [-34, 14, 24], [36, 16, 24]].forEach(([a, b, r]) => g.circ(cx + a, cy + b, r, '#2b3380')); cloud(246, 176); g.text('internet', 246, 180, C.soft, 15, 'center', 700);
      g.line(134, 150, 196, 168, C.vio, 3); g.line(296, 168, 366, 150, C.vio, 3); g.line(246, 136, 246, 98, C.vio, 3);
      screen(g, 14, 108, 120, 84); g.rect(22, 116, 104, 16, '#fff', '#9aa', 4, 1); g.text('sunrise.example', 27, 129, '#1d2350', 11.5, 'start', 600); const show = s === 5 ? ease(t / 2) : 0; if (show > .1) g.rect(24, 138, 100 * Math.min(1, show * 1.5), 12, '#2f74e0'); if (show > .4) range(3).forEach(i => g.rect(24, 156 + i * 9, [60, 52, 40][i], 4, '#556')); if (show > .7) g.rect(92, 155, 32, 26, '#ffb347', null, 3); if (s === 4) g.rect(24, 178, 100 * k, 6, '#2f74e0', null, 3);
      box(g, 196, 58, 100, 40, 'DNS', C.key, s === 2); g.text('phone book of names', 246, 50, C.soft, 13, 'center');
      range(3).forEach(i => { g.rect(368, 92 + i * 34, 88, 30, '#232a6b', s >= 3 ? C.ex : C.vio, 5, 2.5); g.circ(382, 107 + i * 34, 4, (Math.floor(t * 4) + i) % 3 && s > 2 ? C.ex : '#59609f'); range(3).forEach(j => g.line(398 + j * 16, 100 + i * 34, 398 + j * 16, 114 + i * 34, '#59609f', 2)); }); g.text('web server', 412, 212, C.ink, 14, 'center', 700);
      const A = [134, 150], M1 = [196, 168], N = [246, 98], M2 = [296, 168], Z = [366, 150]; if (s === 1) { const q = 1 + .3 * sin(t * 5); g.circ(124, 124, 5 * q, C.sun); }
      if (s === 2) { const up = k < .5, p = along([A, M1, N], up ? k * 2 : 2 - k * 2); chip(g, up ? 'name?' : '203.0.113.7', clamp(p[0], 70, 400), p[1], up ? C.key : C.sun); } if (s === 3) { const p = along([A, M1, M2, Z], k); chip(g, 'please send the page', clamp(p[0], 96, 380), p[1], C.key); }
      if (s === 4) range(6).forEach(i => { const q = (k + i / 6) % 1, p = along([Z, M2, M1, A], q); g.rect(p[0] - 8, p[1] - 8 + 7 * sin(q * 9 + i), 16, 14, C.ex, '#fff', 3, 1.5); g.text(String(i + 1), p[0], p[1] + 3 + 7 * sin(q * 9 + i), DARK, 11, 'center', 800); });
      g.text(`${v.p} MB × 8 = ${v.p * 8} Mb`, 120, 262, C.ink, 16, 'center', 700); g.text(`${v.p * 8} ÷ ${v.m} Mbps = ${+x.time.toFixed(2)} s`, 350, 262, C.sun, 17, 'center', 800); g.rect(30, 280, 420, 16, DARK, C.vio, 8, 2); g.rect(30, 280, 420 * clamp((s < 4 ? 0 : s === 5 ? 1 : k), .01, 1), 16, C.ex, null, 8);
    },
    goals: [['See the page on the screen.', v => v.s === 5], ['Bring the download time below 1 second.', v => v.p * 8 / v.m < 1], ['Make the download take exactly 4 seconds.', v => v.p * 8 / v.m === 4]]
  };

  /* ---------- sound as numbers ---------- */
  SIM.multimedia = {
    tip: 'First change the samples, then the bits.', still: 5,
    draw(g, v, t) {
      const x = COMP.sound(v), X = 44, W = 416, Y = 46, H = 204, at = y => Y + H - y * H, k = clamp((t % 7) / 4, 0, 1); head(g, 'From wave to numbers'); g.rect(X, Y, W, H, '#0d1033', C.vio, 4, 1.5);
      if (v.b <= 5) range(2 ** v.b).forEach(i => g.line(X, at(i / (2 ** v.b - 1)), X + W, at(i / (2 ** v.b - 1)), '#2b3380', 1));
      range(v.r).forEach(i => { const q = (i + .5) / v.r; if (q > k) return; const h = COMP.hold(v, q), x0 = X + i / v.r * W, w = W / v.r; g.rect(x0, at(h), w - .6, Y + H - at(h), 'rgba(102,226,165,.28)'); g.line(x0, at(h), x0 + w, at(h), C.ex, 3); if (i) { const b = COMP.hold(v, (i - .5) / v.r); g.line(x0, at(b), x0, at(h), C.ex, 1.5); } g.circ(X + q * W, at(wave(q)), v.r > 30 ? 2.2 : 3.4, C.sun); });
      g.poly(range(201).map(i => [X + i / 200 * W, at(wave(i / 200))]), '#fff', 2.2); if (k < 1) g.line(X + k * W, Y, X + k * W, Y + H, C.sun, 1.5);
      g.text('1', 34, Y + 8, C.dim, 13, 'end'); g.text('0', 34, Y + H, C.dim, 13, 'end'); g.text('white: real sound', 60, 270, '#fff', 14, 'start', 700); g.text('green: what the computer keeps', 200, 270, C.ex, 14, 'start', 700);
      if (v.b <= 4 && v.r <= 16) range(v.r).forEach(i => { if ((i + .5) / v.r > k) return; g.text(Math.round(COMP.hold(v, (i + .5) / v.r) * (2 ** v.b - 1)).toString(2).padStart(v.b, '0'), X + (i + .5) / v.r * W, 298, C.sun, Math.min(15, W / v.r / Math.max(2, v.b) * 1.5), 'center', 700); }); else g.text(`${v.r} × ${v.b} = ${x.bits} bits. Mean error ${x.err.toFixed(1)}%`, 252, 298, C.sun, 16, 'center', 800);
    },
    goals: [['Bring the mean error below 3%.', v => COMP.sound(v).err < 3], ['Use exactly 96 bits.', v => v.r * v.b === 96], ['Use 256 levels.', v => v.b === 8]]
  };

  /* ---------- password ---------- */
  SIM.security = {
    tip: 'Add one letter at a time and watch the years.', still: 2,
    draw(g, v, t) {
      const x = COMP.pass(v), S = ['abcdefghijklmnopqrstuvwxyz', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', '0123456789', '!@#$%&*?+='], lg = Math.log10(x.sec), strong = clamp((lg + 2) / 22, 0, 1), col = lg < 5 ? C.bad : lg < 9.5 ? C.sun : C.ex; head(g, lg < 5 ? 'Weak' : lg < 9.5 ? 'Fair' : 'Strong');
      const w = Math.min(52, 440 / v.l), X = 240 - w * v.l / 2; range(v.l).forEach(i => { const a = i % (v.c + 1), set = S[a], roll = set[(Math.floor(t * 9) * (i + 3) + i * 7) % set.length]; g.rect(X + i * w + 1.5, 46, w - 3, 48, '#232a6b', [C.key, C.ex, C.sun, C.bad][a], 6, 2); g.text(roll, X + i * w + w / 2, 78, C.ink, Math.min(24, w * .7), 'center', 800); });
      g.text('A machine tries passwords, ten thousand million in one second', 240, 118, C.soft, 14, 'center');
      const cx = 92, cy = 218, shake = lg < 5 ? 3 * sin(t * 30) * (sin(t * 3) > 0 ? 1 : 0) : 0, open = lg < 1 ? ease((t % 4) - 1) : 0; g.arc(cx + shake, cy - 34 - open * 12, 26, Math.PI, TAU, col, 10); g.line(cx - 26 + shake, cy - 36 - open * 12, cx - 26 + shake, cy - 10 - open * 20, col, 10); g.line(cx + 26 + shake, cy - 36 - open * 12, cx + 26 + shake, cy - 10, col, 10); g.rect(cx - 44 + shake, cy - 14, 88, 66, col, '#fff', 10, 2); g.circ(cx + shake, cy + 14, 8, DARK); g.line(cx + shake, cy + 14, cx + shake, cy + 32, DARK, 6);
      const P = [[0, 'second'], [3.56, 'hour'], [7.5, 'year'], [10.5, '1000 years'], [17.6, 'age of universe']], L = 176, R = 462, at = q => L + clamp((q + 2) / 22, 0, 1) * (R - L); g.rect(L, 196, R - L, 22, DARK, C.vio, 11, 2); g.rect(L, 196, Math.max(14, strong * (R - L) * ease(t / 1.2)), 22, col, null, 11); P.forEach(([q, n], i) => { const px = at(q), up = i % 2; g.line(px, up ? 186 : 218, px, up ? 196 : 230, C.soft, 1.5); g.text(n, i === 4 ? Math.min(px, 466) : px, up ? 180 : 244, lg >= q ? C.ink : C.soft, 12.5, i === 4 ? 'end' : 'center', 700); });
      const y = x.sec / 31557600, big = y >= 1e6 ? `${(y / 10 ** Math.floor(Math.log10(y))).toFixed(1)} × 10` : null; if (big) { g.text(big, 340, 290, col, 24, 'end', 800); g.text(String(Math.floor(Math.log10(y))), 343, 278, col, 15, 'start', 800); g.text('years', 372, 290, col, 20, 'start', 800); } else g.text(x.time, 320, 290, col, 24, 'center', 800);
    },
    goals: [['Make a password that lasts more than 1000 years.', v => COMP.pass(v).sec > 31557600e3], ['Do it for 100 years with small letters only.', v => v.c === 0 && COMP.pass(v).sec > 31557600e2], ['Use all signs, and find the shortest length that lasts more than one year.', v => v.c === 3 && v.l === 9]]
  };

  /* ---------- digital signature ---------- */
  const paper = (g, x, y, s, bad) => { g.rect(x, y, 112, 62, '#f6f4ea', bad ? '#e0503c' : '#8d95d8', 4, 3); g.text('To: bank', x + 10, y + 22, '#77705a', 12, 'start'); g.text(s, x + 10, y + 46, bad ? '#c2382b' : '#1d2350', 17, 'start', 800); };
  const key = (g, x, y, col) => { g.circ(x, y, 9, null, col, 5); g.line(x + 9, y, x + 34, y, col, 5); g.line(x + 26, y, x + 26, y + 9, col, 5); g.line(x + 33, y, x + 33, y + 9, col, 5); };
  SIM['cyber-law'] = {
    tip: 'Go to step 4, then try to cheat.', still: 2.6,
    draw(g, v, t) {
      const x = COMP.sign(v), s = v.s, k = ease((t % 5) / 1.8), kc = v.k ? C.sun : C.bad; head(g, ['1. Make the hash', '2. Lock it with the private key', '3. Send both', '4. Check with the public key'][s - 1]);
      const hash = (X, Y, h, c, lab) => { g.rect(X, Y, 90, 36, DARK, c, 8, 2.5); g.text(h, X + 45, Y + 25, c, 19, 'center', 800); if (lab) g.text(lab, X + 45, Y - 8, C.soft, 13, 'center'); };
      const seal = (X, Y) => { g.rect(X, Y, 90, 36, kc, '#fff', 8, 2); g.text('signature', X + 45, Y + 23, DARK, 14, 'center', 800); };
      if (s === 1) { paper(g, 50, 100, x.msg); g.arrow(172, 131, 172 + 106 * k, 131, C.sun, 4); g.text('hash rule', 226, 118, C.soft, 14, 'center'); range(5).forEach(i => { const q = (t * .7 + i / 5) % 1; g.fade(1 - q, () => g.text('Pay Rs 500'[i * 2 % 10] || 'P', 172 + q * 106, 152 + 8 * sin(q * 8 + i), C.key, 15, 'center', 700)); }); if (k > .9) hash(300, 112, x.h1, C.key, 'short code'); g.text('Change one letter, and the whole code changes.', 240, 230, C.ink, 16, 'center', 700); g.text(`“Pay Rs 900” would give ${hashOf('Pay Rs 900')}`, 240, 258, C.soft, 15, 'center'); }
      else if (s === 2) { paper(g, 40, 72, x.msg); hash(40, 180, x.h1, C.key, 'hash'); g.arrow(140, 198, 300, 198, C.vio, 3); key(g, lerp(150, 214, k), 174, kc); g.text(v.k ? 'private key of the sender' : 'false key of a thief', 236, 150, kc, 15, 'center', 700); if (k > .9) seal(314, 180); else hash(314, 180, '....', C.dim); g.text(v.k ? 'Only the owner can make this signature.' : 'The thief does not have the real key.', 240, 270, C.ink, 16, 'center', 700); }
      else if (s === 3) { const X = lerp(30, 330, k); g.line(40, 226, 440, 226, C.vio, 3, [6, 6]); g.text('sender', 60, 250, C.soft, 14, 'center'); g.text('receiver', 420, 250, C.soft, 14, 'center'); const ch = v.m && k > .5; paper(g, X, 92, ch ? x.got : x.msg, ch); seal(X + 11, 164); if (v.m) { g.circ(240, 64, 14, '#e0503c', '#fff', 2); g.text('!', 240, 70, '#fff', 17, 'center', 800); g.text('someone changes the amount here', 240, 290, C.bad, 15, 'center', 700); } else g.text('Nobody changes the message.', 240, 290, C.ex, 15, 'center', 700); }
      else { paper(g, 20, 60, x.got, !!v.m); g.arrow(140, 91, 226, 91, C.vio, 3); g.text('new hash', 182, 82, C.soft, 13, 'center'); seal(31, 170); g.arrow(128, 188, 226, 188, C.vio, 3); key(g, 158, 166, C.ex); g.text('public key', 176, 214, C.ex, 13, 'center', 700); if (k > .4) { hash(240, 73, x.h3, C.key, 'from the message'); hash(240, 170, x.h2, kc, 'from the signature'); } if (k > .9) { const c = x.ok ? C.ex : C.bad, z = 1 + .05 * sin(t * 5); g.line(338, 92, 362, 130, c, 3); g.line(338, 188, 362, 150, c, 3); g.circ(400, 140, 34 * z, c, '#fff', 3); if (x.ok) g.poly([[386, 141], [396, 152], [416, 127]], DARK, 6); else { g.line(388, 128, 412, 152, DARK, 6); g.line(412, 128, 388, 152, DARK, 6); } g.text(x.ok ? 'Same. The signature is true.' : 'Different. Do not trust it.', 240, 272, c, 19, 'center', 800); } }
    },
    goals: [['Get a true signature.', v => v.s === 4 && COMP.sign(v).ok], ['Change the message and get caught.', v => v.s === 4 && v.m === 1 && v.k === 1], ['Try to sign with a false key.', v => v.s === 4 && v.k === 0 && v.m === 0]]
  };
  /* ---------- task 143: four more labs (software layers, C data types, HTML page, CSS cascade) ---------- */
  const SOFT = [
    ['Windows 11', 0, 'operating system: runs the computer', 'proprietary'], ['Ubuntu Linux', 0, 'operating system: runs the computer', 'open source'],
    ['Printer driver', 0, 'device driver: lets the OS use the printer', 'proprietary'], ['MS Word', 2, 'word processor: general purpose', 'proprietary'],
    ['LibreOffice', 2, 'office package: general purpose', 'open source'], ['Tally', 2, 'accounting: made for one special job', 'proprietary'],
    ['Antivirus', 1, 'finds and removes malware', 'proprietary'], ['Disk Cleanup', 1, 'frees space on the disk', 'proprietary'],
    ['7-Zip', 1, 'compresses files', 'open source'], ['GCC (C compiler)', 0, 'language translator: C to machine code', 'open source']];
  const LAYER = ['System software', 'Utility software', 'Application software'], LCOL = ['#ff9fb8', '#66e2a5', '#74b9ff'];
  const CT = [['char', '%c', 1], ['int', '%d', 4], ['float', '%f', 4], ['double', '%lf', 8]];
  const SUBJ = ['Physics', 'Chemistry', 'Biology', 'Computer', 'Maths'];
  const CSSC = [['blue', '#74b9ff', 'external file', 'color: blue'], ['green', '#66e2a5', 'embedded style', 'color: green'], ['red', '#ff9fb8', 'inline style', 'color: red']];
  Object.assign(COMP, {
    softw(v) { const [name, l, job, lic] = SOFT[v.k]; return { name, l, job, lic, kind: LAYER[l].toLowerCase(), say: `${name} is ${LAYER[l].toLowerCase()}: ${job}. ${l === 0 ? 'System software works close to the hardware; without it nothing else can run.' : l === 1 ? 'A utility keeps the computer healthy: it checks, cleans, protects or compresses.' : 'Application software does the user’s own work.'} It is ${lic}${lic === 'open source' ? ': anyone may see, change and share its code' : ': its code is kept secret by its owner'}.` }; },
    ctype(v) {
      const [ty, sp, bytes] = CT[v.k], decl = `${ty} x = ${v.k >= 2 ? v.n + '.0' : v.n};`;
      if (!v.k) { const ch = v.n >= 32 ? String.fromCharCode(v.n) : 'not printable'; return { decl, print: 'printf("%c", x);', out: ch, bytes, say: `A char keeps a small whole number, the character code. Printed with %c, ${v.n} shows ${v.n >= 32 ? 'the character ' + ch : 'no visible character (codes below 32 are control codes)'}. It takes 1 byte.` }; }
      const q = v.n / v.d, out = v.k === 1 ? String(Math.trunc(q)) : q.toFixed(6);
      return { decl, print: `printf("${sp}", x / ${v.d});`, out, bytes, say: v.k === 1 ? `int ÷ int gives an int: ${v.n} / ${v.d} = ${out}${v.n % v.d ? `, and the remainder ${v.n % v.d} is dropped` : ''}. An int takes 4 bytes.` : `${ty} keeps the decimals: ${v.n} / ${v.d} = ${out}. %f prints six decimal places. A ${ty} takes ${bytes} bytes${v.k === 3 ? ', so it is more precise than float' : ''}.` };
    },
    markup(v) { const t = v.l ? 'ol' : 'ul', code = [`<h${v.h}>My subjects</h${v.h}>`, `<${t}>`, ...SUBJ.slice(0, v.n).map(s => `  <li>${s}</li>`), `</${t}>`]; return { code, list: v.l ? 'ordered list `<ol>`: numbers' : 'unordered list `<ul>`: bullets', say: `\`<h${v.h}>\` is a level ${v.h} heading: ${v.h === 1 ? 'the biggest' : v.h === 6 ? 'the smallest' : 'h1 is biggest and h6 smallest'}. \`<${t}>\` makes ${v.l ? 'a numbered' : 'a bulleted'} list, and each \`<li>\` is one item. Every tag that opens is closed, in the opposite order.` }; },
    css(v) {
      const w = v.i ? 2 : v.m ? 1 : v.e ? 0 : -1, c = w < 0 ? null : CSSC[w], size = v.e ? v.f + ' px (from style.css)' : '16 px (browser default)';
      return { w, from: c ? c[2] : 'nothing: the browser default', col: c ? c[0] : 'black (default)', size, rule: c ? '`' + c[3] + '`' : 'none', say: c ? `The ${c[2]} decides the colour: ${c[0]}. ${w === 2 ? 'Inline style is nearest to the tag, so it beats embedded and external.' : w === 1 ? 'Embedded style in the head beats the external file linked before it.' : 'Only the external file is there, so it decides.'}${v.e ? ` The font size ${v.f} px still comes from style.css, because nothing else sets it.` : ''}` : 'No style sets a colour, so the browser uses its default: black text at 16 px.' };
    }
  });

  SIM.software = {
    tip: 'Move the slider and watch where each program sits.', still: 2,
    draw(g, v, t) {
      const x = COMP.softw(v); head(g, x.name); g.text(x.lic, 468, 24, x.lic === 'open source' ? C.ex : C.soft, 14, 'end', 700);
      const Y = [214, 162, 110]; g.rect(20, 46, 284, 40, DARK, C.ink, 10, 2); g.text('You, the user', 162, 72, C.ink, 15, 'center', 800);
      Y.forEach((y, i) => { const on = i === x.l; g.rect(20, y - 4, 284, 44, on ? LCOL[i] : DARK, LCOL[i], 10, on ? 3 : 2); g.text(LAYER[i], 30, y + 23, on ? DARK : LCOL[i], 15, 'start', 800); if (on) chip(g, x.name.length > 14 ? x.name.slice(0, 13) + '…' : x.name, 244, y + 18, '#fff'); });
      g.rect(20, 262, 284, 44, '#3a3f7a', C.vio, 10, 2); g.text('Hardware: CPU, memory, disk, printer', 162, 289, C.ink, 14, 'center', 800);
      const top = x.l === 2 ? 108 : x.l === 1 ? 160 : 212, k = (t * .5) % 1, path = [[318, 66], [318, 284]], p = along(path, k < .5 ? k * 2 : 2 - k * 2);
      g.line(318, 66, 318, 284, '#59609f', 2, [4, 6]); if (p[1] >= top - 8 || x.l === 2) { g.glow(p[0], p[1], 16, k < .5 ? 'rgba(255,196,61,.7)' : 'rgba(102,226,165,.7)'); g.circ(p[0], p[1], 6, k < .5 ? C.sun : C.ex, '#fff', 1.5); }
      SOFT.forEach((s, i) => { const yy = 52 + i * 25, on = i === v.k; g.rect(334, yy - 14, 134, 22, on ? LCOL[s[1]] : DARK, LCOL[s[1]], 6, on ? 2.5 : 1); g.text(s[0].length > 17 ? s[0].slice(0, 16) + '…' : s[0], 400, yy + 2, on ? DARK : C.soft, 12, 'center', 700); });
    },
    goals: [['Find an open-source operating system.', v => v.k === 1], ['Find a utility that frees disk space.', v => v.k === 7], ['Find application software made for one special job.', v => v.k === 5]]
  };

  SIM['c-basics'] = {
    tip: 'Change the type and watch the memory boxes.', still: 2,
    draw(g, v, t) {
      const x = COMP.ctype(v), [ty, , bytes] = CT[v.k]; head(g, `${ty}: ${bytes} ${bytes === 1 ? 'byte' : 'bytes'}`);
      g.rect(14, 40, 452, 64, DARK, C.vio, 8, 2); g.text(x.decl, 28, 64, C.key, 16, 'start', 700); g.text(x.print, 28, 92, C.sun, 16, 'start', 700);
      const W = bytes <= 4 ? 70 : 52, X0 = 240 - bytes * W / 2, grow = ease(t / 1.2);
      g.text('Memory', 240, 128, C.ink, 14, 'center', 800);
      range(bytes).forEach(i => { const on = grow * bytes > i, xx = X0 + i * W; g.rect(xx + 2, 138, W - 4, 52, on ? '#2f3a94' : DARK, LCOL[v.k % 3], 6, 2);
        if (on && v.k <= 1) { const bits = v.k ? ((v.n >>> ((bytes - 1 - i) * 8)) & 255) : v.n; g.text(bits.toString(2).padStart(8, '0'), xx + W / 2, 168, C.ink, 11, 'center', 700); }
        else if (on) g.text('8 bits', xx + W / 2, 168, C.soft, 11, 'center', 600);
        g.text(`byte ${i + 1}`, xx + W / 2, 206, C.soft, 11, 'center'); });
      g.rect(90, 228, 300, 64, '#0b0e2e', C.ink, 8, 2); g.text('Output', 104, 248, C.soft, 13, 'start', 700);
      const blink = Math.floor(t * 2) % 2 === 0; g.text(x.out + (blink ? '_' : ''), 104, 278, C.ex, 22, 'start', 800);
    },
    goals: [['Make the program print the letter A.', v => v.k === 0 && v.n === 65], ['Show that int division drops the decimals: print 7 / 2 as 3.', v => v.k === 1 && v.n === 7 && v.d === 2], ['Choose the type that takes 8 bytes.', v => v.k === 3]]
  };

  SIM.html = {
    tip: 'Change the tags on the left; the browser on the right draws them.', still: 3,
    draw(g, v, t) {
      const x = COMP.markup(v), typed = Math.min(x.code.length, Math.floor(t * 3) + 1); head(g, 'index.html');
      g.rect(10, 38, 226, 270, DARK, C.vio, 8, 2); x.code.slice(0, typed).forEach((s, i) => g.text(s, 20, 66 + i * 28, /^<h/.test(s) ? C.sun : /li/.test(s) ? C.ex : C.key, 14, 'start', 700));
      if (Math.floor(t * 2) % 2 === 0) g.rect(20 + (x.code[typed - 1] || '').length * 7.4, 54 + (typed - 1) * 28, 8, 16, C.ink, null, 1);
      g.rect(248, 38, 222, 270, '#f4f6ff', C.vio, 8, 2); g.rect(248, 38, 222, 24, '#c9cff2', null, 8); [262, 276, 290].forEach((cx, i) => g.circ(cx, 50, 5, ['#ff7b7b', '#ffc43d', '#66e2a5'][i]));
      if (typed >= 1) { const fs = [30, 25, 21, 18, 15, 13][v.h - 1]; g.text('My subjects', 260, 74 + fs + 4, '#141846', fs, 'start', 800); }
      const show = Math.max(0, typed - 2); SUBJ.slice(0, Math.min(v.n, show)).forEach((s, i) => { const y = 150 + i * 28; if (v.l) g.text(`${i + 1}.`, 272, y, '#141846', 15, 'end', 700); else g.circ(266, y - 5, 4, '#141846'); g.text(s, 280, y, '#141846', 15, 'start', 600); });
    },
    goals: [['Make the biggest heading.', v => v.h === 1], ['Make a numbered list of three subjects.', v => v.l === 1 && v.n === 3], ['Put the smallest heading above a bulleted list of five.', v => v.h === 6 && v.l === 0 && v.n === 5]]
  };

  SIM.css = {
    tip: 'Switch each kind of CSS on and off.', still: 2,
    draw(g, v, t) {
      const x = COMP.css(v), on = [v.e, v.m, v.i], name = ['style.css (external)', '<style> in head (embedded)', 'style="…" in tag (inline)'];
      head(g, x.w < 0 ? 'No style: browser default' : `${['External', 'Embedded', 'Inline'][x.w]} style wins`);
      range(3).forEach(i => { const y = 52 + i * 84, c = CSSC[i], win = i === x.w; g.rect(12, y, 206, 66, on[i] ? (win ? c[1] : DARK) : '#10133a', on[i] ? c[1] : '#3b4080', 8, win ? 3 : 2);
        g.text(name[i], 22, y + 24, on[i] ? (win ? DARK : c[1]) : C.dim, 13, 'start', 800); g.text(on[i] ? `p { ${c[3]};${i === 0 ? ` font-size: ${v.f}px;` : ''} }` : 'not used', 22, y + 50, on[i] ? (win ? DARK : C.ink) : C.dim, 12, 'start', 600);
        if (on[i]) { const yy = y + 33; if (win) { g.line(218, yy, 300, 170, c[1], 4); g.run([[218, yy], [300, 170]], t, 60, 30, 4, '#fff'); } else { g.line(218, yy, 300, 170, '#59609f', 2, [5, 6]); g.text('overruled', 258, yy + (yy < 170 ? -6 : 14), C.dim, 11, 'center', 600); } } });
      g.rect(300, 96, 168, 148, '#0b0e2e', C.ink, 8, 2); g.text('<p> in the browser', 384, 118, C.soft, 12, 'center', 700);
      const col = x.w < 0 ? C.ink : CSSC[x.w][1], fs = v.e ? v.f : 16, pulse = 1 + .04 * sin(t * 3);
      g.text('Hello, Class 11', 384, 178 + fs * .35, col, Math.round(fs * pulse), 'center', 800);
      g.text(x.size, 384, 232, C.soft, 12, 'center', 600);
    },
    goals: [['Make the text green while the external file still says blue.', v => v.e === 1 && v.m === 1 && v.i === 0], ['Let the inline style win over both others.', v => v.e === 1 && v.m === 1 && v.i === 1], ['Make the text 32 px and keep it blue.', v => v.e === 1 && v.m === 0 && v.i === 0 && v.f === 32]]
  };
})();
