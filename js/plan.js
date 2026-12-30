/* My exam plan. A student describes their situation in their own words. The page matches those words to its own subjects and
   chapters with fixed rules (there is no AI and nothing leaves the device), asks only for what is still missing, and then builds
   a day-by-day plan with clock times from the notes, quizzes, exam questions and mock tests already on this site.
   The rules follow learning research: retrieval practice, reviews spaced at growing gaps, mixed subjects, worked examples on paper,
   free recall at the end of the day, timed mock papers near the end, and sleep before the exam. */
window.Planner = X => {
  const { $, $$, esc, math } = X, S = () => X.st(), TS = X.TS, CO = X.CO, byId = Object.fromEntries(TS.map(t => [t.id, t]));
  const subOf = t => X.SUBOF[t.unit], subById = id => CO.find(c => c.id === id);
  const DAY = d => new Date(d * 864e5).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
  const ISO = d => new Date(d * 864e5).toISOString().slice(0, 10), fromISO = s => { const [y, m, d] = s.split('-').map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 864e5); };
  const wd = d => (d + 4) % 7, WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, hm = m => m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ' ' + m % 60 + ' min' : ''}` : `${m} min`;
  const clock = m => { m = ((m % 1440) + 1440) % 1440; const h = Math.floor(m / 60), x = m % 60, ap = h < 12 ? 'am' : 'pm'; return `${h % 12 || 12}:${String(x).padStart(2, '0')} ${ap}`; };

  /* ---------- how long each piece of work takes ---------- */
  const unitTopics = {}; TS.forEach(t => (unitTopics[t.unit] = unitTopics[t.unit] || []).push(t));
  const hoursOf = t => (+(X.UNIT[t.unit] || [])[1] || 4) / unitTopics[t.unit].length; // teaching hours stand for marks
  const txt = x => typeof x === 'string' ? x : Array.isArray(x) ? x.map(txt).join(' ') : x && typeof x === 'object' ? Object.values(x).map(txt).join(' ') : '';
  const count = s => s.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length;
  const reading = s => [s.h, s.d, s.k, s.b.filter(b => b[0] !== 'check' && b[0] !== 'fig')];
  /* task 261: realistic study time. Careful study reading runs at about 140-200 words a minute for college readers (Carver 1997);
     Class 11 readers in a second language, with formulas, go slower, so text counts at 70 a minute. Each worked example or derivation adds 5 minutes
     (done on paper), each quick check 1.5, each figure or table 1, plus 3 to settle in. No part counts under 8 minutes. */
  const SEC = {}, partMin = s => Math.max(8, 3 + count(txt(reading(s))) / 70 + 5 * s.b.filter(b => b[0] === 'worked' || b[0] === 'derive').length + 1.5 * s.b.filter(b => b[0] === 'check').length + s.b.filter(b => b[0] === 'fig' || b[0] === 'table').length);
  const secMin = t => SEC[t.id] || (SEC[t.id] = t.learn.map(partMin));
  /* task 261: the student's own pace. People underestimate their own task times (Buehler, Griffin and Ross 1994: predicted 34 days, took 55);
     the fix that worked was to base estimates on past experience. So after a task is ticked, the plan asks how long it really took, and the
     median of the last answers (two kinds: reading work and question work) scales the plan once the student agrees. */
  let PACE = { r: 1, q: 1 };
  const paceKind = k => ['read', 'poster', 'round', 'rev', 'weakrev'].includes(k) ? 'r' : 'q';
  const scaleIt = it => { const f = PACE[paceKind(it.k)] || 1; return f === 1 ? it : { ...it, m: Math.max(it.k === 'read' ? 10 : 5, Math.round(it.m * f / 5) * 5) }; };
  const median = a => { const b = a.slice().sort((x, y) => x - y); return b.length ? (b[(b.length - 1) >> 1] + b[b.length >> 1]) / 2 : 1; };
  const paceOf = (P, kind) => { const all = (P && P.pace) || [], own = all.filter(x => x[0] === kind), a = (own.length >= 3 ? own : all.length >= 3 ? all : []).slice(-15).map(x => x[1]); return a.length >= 3 ? Math.min(2.5, Math.max(.6, median(a))) : null; }; /* too few answers of one kind: all answers stand in */
  const readMin = t => Math.round(secMin(t).reduce((a, b) => a + b, 0));
  const quizMin = t => t.quiz.length ? Math.max(5, Math.round(t.quiz.length * 1.2)) : 0;
  /* a quiz longer than one sitting becomes rounds of 10 questions, which is how the practice page serves them */
  const tests = t => { const n = t.quiz.length; if (!n) return []; if (quizMin(t) <= SIT) return [{ k: 'test', t: t.id, m: quizMin(t) }]; const R = Math.ceil(n / 10); return Array.from({ length: R }, (_, i) => ({ k: 'test', t: t.id, m: Math.max(5, Math.round(Math.min(10, n - 10 * i) * 1.2)), r: i + 1, of: R })); };
  const marksOf = e => e.marks || e.m || 5, qMin = e => Math.max(6, Math.round(marksOf(e) * 1.6));
  let SIT = 40, GRD = null; /* GRD: the grade wanted in each subject; a lower one needs fewer questions per chapter */
  const chunks = (t, f) => { // sittings of about 40 minutes (less on short days), cut between parts of the notes
    const m = secMin(t).map(x => x * f), out = []; let cur = null;
    t.learn.forEach((s, i) => { if (!cur || (cur.m + m[i] > SIT && cur.m >= Math.min(15, SIT / 2))) out.push(cur = { a: i, b: i, m: 0 }); cur.b = i; cur.m += m[i]; });
    return out.flatMap(c => { const n = GRD && c.m > 1.5 * SIT ? Math.ceil(c.m / SIT) : 1; return Array.from({ length: n }, (_, i) => ({ a: c.a, b: c.b, m: Math.max(5, Math.round(c.m / n / 5) * 5), ...(n > 1 ? { h: i + 1, hn: n } : {}) })); });
  };
  const bookCount = t => ((window.StudyApp || {}).BQ || []).filter(q => q.t === t.id && !/viva/i.test((q.sec || '') + q.n)).length;
  /* task 267: real past questions belong in the plan too: board questions first */
  const pastItem = (t, max) => { const l = X.pastOf ? X.pastOf(t) : []; if (!l.length) return null; const a = l.slice(0, max); return { k: 'past', t: t.id, q: a.length, b: a.filter(x => x.bd.length).length, m: Math.max(10, Math.min(40, Math.round(a.reduce((n, x) => n + x.mk, 0) * 1.6 / 5) * 5)) }; };
  let tasksOf = function (t, mode) {
    const ex = t.exam.slice().sort((a, b) => marksOf(b) - marksOf(a)), out = [];
    if (mode === 'glance') return [{ k: 'poster', t: t.id, m: 10, g: 1, e: ex[0] ? [ex[ex.length - 1].id] : [] }]; /* task 267: when time is very short, every chapter still gets one quick look */
    if (mode === 'fast') { out.push({ k: 'poster', t: t.id, m: 15 }); const q1 = tests(t)[0]; if (q1) out.push(q1); if (ex[0]) out.push({ k: 'exam', t: t.id, e: [ex[0].id], m: qMin(ex[0]) }); const p = pastItem(t, 2); if (p) out.push(p); return out; }
    if (mode !== 'strong') chunks(t, mode === 'seen' ? .45 : mode === 'weak' ? 1.25 : 1).forEach(c => out.push({ k: 'read', t: t.id, a: c.a, b: c.b, m: c.m, f: mode, ...(c.h ? { h: c.h, hn: c.hn } : {}) }));
    out.push(...tests(t));
    const gl = GRD ? gradeRow(GRD[subOf(t).id])[3] : 1, n = mode === 'strong' ? 1 : mode === 'seen' ? 2 + (gl > 1 ? 1 : 0) : gl < 1 ? Math.min(2, ex.length) : ex.length; let g = null;
    ex.slice(0, n).forEach(e => { if (!g || g.m + qMin(e) > 30) out.push(g = { k: 'exam', t: t.id, e: [], m: 0 }); g.e.push(e.id); g.m += qMin(e); });
    const pq = pastItem(t, mode === 'strong' ? 4 : (mode === 'seen' ? 6 : 8) + 2 * (gl - 1)); if (pq) out.push(pq);
    const bk = bookCount(t); if (bk) { const q = mode === 'strong' ? Math.min(4, bk) : mode === 'seen' ? Math.min(6, bk) : Math.min(10, bk); out.push({ k: 'book', t: t.id, q, all: bk, m: Math.max(15, Math.min(45, q * 4)) }); }
    return out;
  }
  const tasksOf0 = tasksOf; tasksOf = (t, mode) => tasksOf0(t, mode).map(scaleIt);
  let WK = {}; const workOf = (t, mode) => WK[t.id + mode] ?? (WK[t.id + mode] = tasksOf(t, mode).reduce((a, x) => a + x.m, 0)); // cleared for each plan: it depends on pace and session length

  /* ---------- the plan ---------- */
  const modeOf = (c, t) => (c.done || []).includes(t.id) ? 'done' : (c.part || {})[t.id] || (c.weak.includes(t.id) ? 'weak' : c.read ? (!c.read.includes(t.id) ? 'new' : X.progress(t) >= 80 ? 'strong' : 'seen') : ['new', 'seen', 'strong'][c.lv[subOf(t).id] || 0]);
  const pri = (c, t) => hoursOf(t) * (c.weak.includes(t.id) ? 1.5 : 1) * [1.2, 1, .7][c.lv[subOf(t).id] || 0] * (c.grade ? .5 + gradeRow(c.grade[subOf(t).id])[1] / 130 : [.7, 1, 1.3][(c.goal || {})[subOf(t).id] ?? 1]); // a higher target keeps a subject off the fast route longest
  const toMin = s => +s.slice(0, 2) * 60 + +s.slice(3);
  const isCol = (c, d) => !!(c.col && c.col.days.includes(wd(d)) && !(c.offd || []).includes(d) && !Object.values(c.ex || {}).includes(d));
  const startOf = (c, d) => toMin(!isCol(c, d) && c.atF ? c.atF : c.at);
  /* task 270: a routine with real sessions (morning, afternoon, evening), one set for college days and maybe another for free days */
  const sesLen = r => { if (!r || !r[1] || !r[2]) return 0; const m = (toMin(r[2]) - toMin(r[1]) + 1440) % 1440; return m <= 480 ? m : 0; };
  const sesList = r => r ? ['m', 'a', 'e'].filter(k => r[k] && r[k][0] && sesLen(r[k])).map(k => [{ m: 'Morning', a: 'Afternoon', e: 'Evening' }[k], toMin(r[k][1]), sesLen(r[k]), r[k][1]]).sort((a, b) => a[1] - b[1]) : [];
  const realMin = l => Math.floor(l.reduce((a, x) => a + x[2] * 5 / 6 * .92, 0) / 5) * 5; // breaks out, and about a twelfth kept spare
  const sesOf = (c, d) => { if (!c.rt) return null; const free = c.rt.f && (!(c.colDays || []).includes(wd(d)) || (c.offd || []).includes(d)); return sesList(free ? c.rt.f : c.rt.n); };
  const colBlock = (c, d) => isCol(c, d) ? [toMin(c.col.from) - (c.col.tr || 0), toMin(c.col.to) + (c.col.tr || 0)] : null; // college with travel both ways
  /* the study a day can hold: the student's hours for that kind of day, never more than fits between the start time and bedtime once college, travel and breaks are taken out */
  function dayCap(c, d) {
    if (c.rt) return realMin(sesOf(c, d));
    let m = Math.round((!isCol(c, d) && c.hrsF ? c.hrsF : c.hrs) * 60);
    if (c.sleep) { const a = startOf(c, d), b = colBlock(c, d); let win = ((toMin(c.sleep) - a) % 1440 + 1440) % 1440 || 1440; if (b) win -= Math.max(0, Math.min(b[1], a + win) - Math.max(b[0], a)); m = Math.min(m, Math.floor(win * 5 / 6 / 5) * 5); }
    return Math.max(0, m);
  }
  function build(c) {
    const t0 = X.today(), ex = c.ex || {}, end = Math.max(c.exam, ...Object.values(ex).filter(d => d > t0)), N = end - t0, cap = Math.max(30, Math.round(c.hrs * 60)), P = { cfg: c, made: t0, days: [], fast: [], glance: [], left: [], over: 0, feel: {} };
    if (N < 1) return P;
    PACE = { r: (c.pace && c.pace.r) || 1, q: (c.pace && c.pace.q) || 1 };
    GRD = c.grade || null; const long = c.rt ? Math.max(0, ...sesList(c.rt.n).concat(sesList(c.rt.f)).map(x => x[2])) : 1440, short = c.rt ? Math.min(1440, ...sesList(c.rt.n).map(x => x[2])) : 1440;
    WK = {}; SIT = Math.max(10, Math.min(c.sit || 40, cap - 25, Math.round(short * .8))); if (c.rt) SIT = Math.max(10, Math.round(SIT / Math.max(1, PACE.r))); const W5 = cap < 60 ? 5 : 10; // warm-up and recall shrink on very short days
    const own = c.rt || c.col || c.sleep || c.hrsF; // days differ only when the student said how
    for (let d = t0; d < end; d++) P.days.push({ d, kind: 'learn', cap: own ? Math.max(15, dayCap(c, d)) : cap, items: [] });
    const D = P.days; if (c.rt) D.forEach(x => { if (!sesOf(c, x.d).length) x.kind = 'rest'; }); /* no session that day: a free day */ D.forEach(x => { if (c.capd && c.capd[x.d] != null) { x.cap = Math.max(15, c.capd[x.d]); x.fixed = 1; } }); /* a day the student changed by hand */ if (c.used) D[0].cap = Math.max(0, D[0].cap - c.used);
    const tops = c.tops.map(id => byId[id]).filter(Boolean), subs = [...new Set(tops.map(t => subOf(t).id))];
    /* each subject's own exam day (the routine); without one, every subject sits on the first exam date */
    const E = Object.fromEntries(subs.map(s => [s, ex[s] > t0 && ex[s] <= end ? ex[s] - t0 : c.exam - t0])), alive = (s, i) => i < E[s];
    subs.forEach(s => { if (E[s] < N) { const x = D[E[s]]; x.kind = 'exam'; x.cap = 0; x.items.push({ k: 'sit', s, m: 0 }); } });
    subs.forEach(s => { const j = E[s] - 1; if (E[s] >= 3 && D[j].kind !== 'exam') D[j].kind = 'last'; });
    if (c.off >= 0 && N >= 7) D.forEach((x, i) => { if (x.kind === 'learn' && wd(x.d) === c.off && i < N - 3 && i > 0) x.kind = 'rest'; });
    (c.offd || []).forEach(d => { const x = D[d - t0]; if (x && x.kind === 'learn') x.kind = 'rest'; }); // festivals and other days off
    const pre = {}; Object.entries(c.pr || {}).forEach(([s, d]) => { const j = d - t0; if (j < 0 || j >= N || !subs.includes(s)) return; D[j].prac = s; D[j].cap = Math.max(0, D[j].cap - 180); if (j > 0) (pre[j - 1] = pre[j - 1] || []).push({ k: 'pracrev', s, m: 30 }); });
    if (N >= 14 && !c.nobuf) { let k = 0; D.forEach((x, i) => { if (x.kind !== 'learn' || i === 0) return; if (++k % 7 === 0 && subs.some(s => i < E[s] - 3)) x.kind = 'buffer'; }); } // one catch-up day after every six study days
    const nextLearn = i => { for (let j = i; j < D.length; j++) if (D[j].kind === 'learn') return j; return null; };
    const later = {}, push = (i, it) => { const j = nextLearn(i); if (j != null) (later[j] = later[j] || []).push(it); };

    /* mock papers near the end: whole subjects get the full CDC-pattern paper, single chapters a shorter mixed test */
    const whole = s => tops.filter(t => subOf(t).id === s).length >= .6 * subById(s).ts.length;
    const shrink = p => cap - W5 >= p.m ? p : cap - W5 >= 40 ? { k: 'mock', s: p.s, m: 40 } : { k: 'mock', s: p.s, one: 1, m: Math.max(15, Math.min(25, cap - W5)) }; // a test never runs past the student's own day
    const paper = s => shrink(whole(s) ? (cap >= 180 && long >= 200 ? { k: 'mock', s, full: 1, m: 60 * (subById(s).hours || 3) + 30 } : { k: 'mock', s, half: 1, m: 75 }) : { k: 'mock', s, m: 40 });
    [...new Set(subs.map(s => E[s]))].sort((a, b) => a - b).forEach(N => { // each exam date gets its own rounds, counted back from that date
    const gs = subs.filter(s => E[s] === N);
    let papers = gs.map(paper); const packs = () => { let n = 0, room = 0; papers.forEach(p => { if (room < p.m) { n++; room = Math.max(cap, p.m); } room -= p.m; }); return n; };
    let perRound = packs();
    const learnable = D.filter((x, j) => j < N && x.kind === 'learn').length;
    const fits = () => { let R = N >= 21 ? 3 : N >= 10 ? 2 : N >= 5 ? 1 : 0; while (R && R * perRound > .3 * learnable) R--; return R; };
    let R = fits(); if (!R && N >= 7 && cap >= 75 && papers.some(p => p.full)) { papers = papers.map(p => p.full ? { k: 'mock', s: p.s, half: 1, m: 75 } : p); perRound = packs(); R = fits(); } // no room for full papers: shorter ones
    const ends = { 1: [N - 2], 2: [Math.round(.62 * N), N - 2], 3: [Math.round(.45 * N), Math.round(.72 * N), N - 2] }[R] || [];
    ends.forEach(e => {
      const slots = []; for (let j = Math.min(e, D.length - 1); j > 0 && slots.length < perRound; j--) if (D[j].kind === 'learn') slots.unshift(j);
      let k = 0, room = slots.length ? Math.max(D[slots[0]].cap, 0) : 0;
      papers.forEach(p => { if (!slots.length) return; if (room < p.m && k < slots.length - 1) { k++; room = D[slots[k]].cap; } D[slots[k]].kind = 'mock'; D[slots[k]].items.push({ ...p }); room -= p.m; });
      slots.forEach(j => { if (D[j].items[0] && D[j].items[0].k !== 'warm') D[j].items.unshift({ k: 'warm', m: W5 }); });
      slots.forEach(j => D[j].items.filter(x => x.k === 'mock').forEach(x => push(j + 1, { k: 'fix', s: x.s, m: 25 })));
    });
    if (!R && N >= 3) { const per = Math.max(1, Math.floor((cap - W5) / 15)), j = nextLearn(Math.max(0, Math.min(N - 3, N - 1 - Math.ceil(gs.length / per)))); if (j != null && j < N) { const roomQ = Math.floor(.3 * D.filter((x, q) => q < N && x.kind === 'learn').reduce((a, x) => a + x.cap, 0) / 15), cnt = {}; gs.slice(0, Math.max(1, roomQ)).forEach((s, i) => { const jj = i < per ? j : nextLearn(Math.min(D.length - 1, j + Math.floor(i / per))) ?? j; if ((cnt[jj] = (cnt[jj] || 0) + 1) > per) return; (later[jj] = later[jj] || []).push({ k: 'quick', s, m: 15 }); }); } } /* as many quick tests a day as fit */
    });

    /* too much for the time? the chapters that carry the least weight go on the fast route first, then out of the plan */
    /* with an exam routine this is checked at each exam date: all work due by that date must fit in the study days before it */
    const capTo = n => D.filter((x, j) => j < n && x.kind === 'learn').reduce((a, x) => a + x.cap - 2 * W5 - 5, 0);
    const workT = t => P.left.includes(t.id) ? 0 : modeOf(c, t) === 'done' ? 10 : P.glance.includes(t.id) ? workOf(t, 'glance') : workOf(t, P.fast.includes(t.id) ? 'fast' : modeOf(c, t)) + (P.fast.includes(t.id) ? 10 : P.glance.includes(t.id) ? 0 : 32);
    [...new Set(subs.map(s => E[s]))].sort((a, b) => a - b).forEach(n => {
      const mine = tops.filter(t => E[subOf(t).id] <= n), learnCap = capTo(n >= 3 ? n - 1 : n);
      const low = mine.filter(t => modeOf(c, t) !== 'done').sort((a, b) => pri(c, a) - pri(c, b));
      let need = mine.reduce((a, t) => a + workT(t), 0); const step = (t, f) => { need -= workT(t); f(); need += workT(t); };
      for (const t of low) { if (need <= learnCap) break; if (!P.fast.includes(t.id) && !P.glance.includes(t.id)) step(t, () => P.fast.push(t.id)); }
      for (const t of low) { if (need <= learnCap) break; if (P.fast.includes(t.id)) step(t, () => { P.fast.splice(P.fast.indexOf(t.id), 1); P.glance.push(t.id); }); }
      for (const t of low) { if (need <= learnCap) break; if (!P.left.includes(t.id)) step(t, () => P.left.push(t.id)); }
    });

    /* learning: each day works on the one, two or three subjects that are furthest behind, so all of them finish together */
    const Qs = {}, total = {}; subs.forEach(s => { Qs[s] = []; });
    tops.forEach(t => { if (P.left.includes(t.id)) return; const m = P.glance.includes(t.id) ? 'glance' : P.fast.includes(t.id) ? 'fast' : modeOf(c, t); if (m === 'done') return; const ts = tasksOf(t, m); ts[ts.length - 1].end = 1; Qs[subOf(t).id].push(...ts); });
    if (c.rt) subs.forEach(s => { const g = Qs[s].filter(x => x.g), rest = Qs[s].filter(x => !x.g), R = []; for (let i = 0; i < g.length; i += 3) { const a = g.slice(i, i + 3); R.push({ k: 'round', s, ts: a.map(x => x.t), m: Math.max(10, Math.round(10 * a.length * PACE.r / 5) * 5) }); }
      const heads = rest.filter(x => x.end).length + 1, out = []; let n = 0, seen = 0; const due = () => { while (n < R.length && n < Math.ceil(R.length * seen / heads)) out.push(R[n++]); }; rest.forEach(x => { out.push(x); if (x.end) { seen++; due(); } }); seen = heads; due(); Qs[s] = out; });
    subs.forEach(s => { total[s] = Qs[s].reduce((a, x) => a + x.m, 0) || 1; });
    const doneT = tops.filter(t => modeOf(c, t) === 'done'); doneT.forEach((t, i) => push(Math.min(1 + i % 7, Math.max(0, N - 2)), { k: 'rev', t: t.id, n: 2, m: 15 }));
    const redo = tops.filter(t => t.exam.length && !P.left.includes(t.id)).sort((a, b) => pri(c, b) - pri(c, a)).map(t => ({ k: 'redo', t: t.id, e: [t.exam.slice().sort((a, b) => marksOf(b) - marksOf(a))[0].id], m: qMin(t.exam.slice().sort((a, b) => marksOf(b) - marksOf(a))[0]) }));
    const left = s => Qs[s].reduce((a, x) => a + x.m, 0) / total[s];
    const learnDays = (s, i) => D.filter((x, j) => j >= i && j < E[s] && x.kind === 'learn').length || .5;
    const need1 = (s, i) => Qs[s].reduce((a, x) => a + x.m, 0) / learnDays(s, i); // minutes a day this subject still needs before its exam
    const ofIt = it => it.s || (it.t && subOf(byId[it.t]).id);
    D.forEach((day, i) => {
      if (day.kind === 'rest') { day.items.push({ k: 'warm', m: W5 }, { k: 'rest', m: 0 }); return; }
      if (day.kind === 'buffer') { day.items.push({ k: 'warm', m: W5 }, { k: 'catch', m: Math.max(0, day.cap - W5) }); return; }
      if (day.kind !== 'learn') return;
      let room = day.cap; const add = it => { day.items.push(it); room -= it.m; }, seen = new Set();
      add(i ? { k: 'warm', m: W5 } : { k: 'start', m: W5 });
      (pre[i] || []).forEach(add); delete pre[i];
      let rv = 0; (later[i] || []).filter(it => !ofIt(it) || alive(ofIt(it), i)).forEach(it => { if (it.k === 'rev' && (rv + it.m > .4 * day.cap || it.m > room)) { const j = nextLearn(i + 1); if (j != null) (later[j] = later[j] || []).push(it); return; } if (it.k !== 'rev' && it.m > room && day.items.length > 1) { const j = nextLearn(i + 1); if (j != null) (later[j] = later[j] || []).push(it); return; } if (it.k === 'rev') rv += it.m; add(it); }); // reviews take at most 40% of a day
      const live = subs.filter(s => Qs[s].length && alive(s, i) && (i < E[s] - 1 || E[s] < 3)).sort(Object.keys(ex).length ? (a, b) => need1(b, i) - need1(a, i) : (a, b) => left(b) - left(a)), pool = live.splice(c.hrs <= 2 ? 1 : c.hrs <= 4.5 ? 2 : 3);
      if (Object.keys(ex).length && live.length > 1 && need1(live[0], i) >= room - 20) live.splice(1); // the nearest exam needs the whole day: it gets it
      let k = 0, run = 0, guard = 0;
      while (live.length && room > 20 && guard++ < 300) {
        const s = live[k % live.length], q = Qs[s]; if (!q.length) { live.splice(k % live.length, 1); if (pool.length) live.push(pool.shift()); continue; } /* a subject finished for today leaves its place to the next */
        if (q[0].m > room && !(q[0].m > day.cap - 20 && !seen.size && !day.fixed)) { if (live.length === 1 && !pool.length) break; live.splice(k % live.length, 1); if (pool.length) live.push(pool.shift()); continue; }
        const it = q.shift(); add(it); (it.ts || [it.t]).forEach(z => seen.add(z)); run += it.m;
        if (it.end && !P.glance.includes(it.t)) (P.fast.includes(it.t) ? [[3, 2]] : [[1, 1], [3, 2], [7, 3]]).forEach(([g, n]) => { const j = nextLearn(i + g); if (j != null) (later[j] = later[j] || []).push({ k: 'rev', t: it.t, n, m: [0, 12, 10, 10][n] }); });
        if (it.end || run >= 45) { k++; run = 0; }
      }
      if (day.fixed && !seen.size && room >= 10) { const s = subs.find(s => i < E[s]); if (s) add({ k: 'mixed', s, m: Math.min(20, room) }); }
      if (seen.size) add({ k: 'recall', ts: [...seen], m: W5 });
      const on = subs.filter(s => i < E[s] - 1); let extra = 0; while (on.length && room >= 25 && extra < 3 && !on.some(s => Qs[s].length)) { const r = redo.findIndex(x => on.includes(ofIt(x))); add(extra % 2 || r < 0 ? { k: 'mixed', s: on[(i + extra) % on.length], m: 20 } : redo.splice(r, 1)[0]); extra++; }
    });
    /* anything still waiting goes where a day has room; what cannot fit is named, never hidden */
    const room = d => d.cap - d.items.reduce((a, x) => a + x.m, 0);
    subs.flatMap(s => Qs[s]).forEach(it => { const d = D.filter((x, j) => x.kind === 'learn' && j < E[ofIt(it)] - 1 && room(x) >= it.m).sort((a, b) => room(b) - room(a))[0]; if (d) { const r = d.items.findIndex(x => x.k === 'recall'); d.items.splice(r < 0 ? d.items.length : r, 0, it); } else { P.over += it.m; (it.ts || [it.t]).forEach(z => { if (z && !P.left.includes(z)) P.left.push(z); }); } });
    /* a chapter left out at first goes back in, on the fast route, when the days before its exam still have room (never one that is half placed) */
    P.left.slice().forEach(id => { if (D.some(d => d.items.some(x => x.t === id))) return; const s = subOf(byId[id]).id, r = D.map(room), spots = []; let from = 0;
      for (const it of tasksOf(byId[id], 'glance')) { const j = D.findIndex((x, j) => j >= from && x.kind === 'learn' && j < E[s] - 1 && r[j] >= it.m); if (j < 0) return; r[j] -= it.m; spots.push([j, it]); from = j; }
      spots.forEach(([j, it]) => { const d = D[j], q = d.items.findIndex(x => x.k === 'recall'); d.items.splice(q < 0 ? d.items.length : q, 0, it); });
      P.left.splice(P.left.indexOf(id), 1); P.fast = P.fast.filter(x => x !== id); if (!P.glance.includes(id)) P.glance.push(id); });
    P.glance = P.glance.filter(x => !P.left.includes(x)); P.fast = P.fast.filter(x => !P.left.includes(x)); // each chapter stands in one list only
    [...new Set(subs.map(s => E[s]))].forEach(N => { if (N < 3) return; const gs = subs.filter(s => E[s] === N), L = D[N - 1], cap = L.kind === 'exam' ? 60 : L.cap; { const subs = gs, share = Math.max(5, Math.floor((cap - W5) / subs.length)); /* many subjects on a short day: a quick look at each, not 15 minutes each */ L.items.push({ k: 'warm', m: W5 }); subs.forEach(s => { const sh = subById(s).sheet && share >= 15 ? Math.min(15, Math.round(share / 3)) : 0; if (sh) L.items.push({ k: 'sheet', s, m: sh }); L.items.push({ k: 'posters', s, m: Math.max(Math.min(10, share), Math.min(4 * tops.filter(t => subOf(t).id === s && !P.left.includes(t.id)).length, share - sh)) }); }); L.items.push({ k: 'sleep', m: 0 }); } });
    Object.keys(pre).forEach(j => { const x = D[j]; if (x.kind === 'exam') return; x.items.splice(x.items[0] && ['warm', 'start'].includes(x.items[0].k) ? 1 : 0, 0, ...pre[j]); });
    D.forEach(x => { if (x.prac) x.items.unshift({ k: 'prac', s: x.prac, m: 0 }); delete x.prac; delete x.fixed; });
    D.forEach(x => x.items.forEach(it => { delete it.end; }));
    return P;
  }

  /* ---------- reading what the student typed ---------- */
  const NUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, ninety: 90, ek: 1, dui: 2, tin: 3, char: 4, paanch: 5, panch: 5, chha: 6, saat: 7, sat: 7, aath: 8, nau: 9, das: 10, bis: 20, tis: 30, half: .5, couple: 2, few: 3 };
  const ALIAS = { physics: 'physics|phy|phys|physic|bhautik|भौतिक', chemistry: 'chemistry|chem|chemi|chemestry|rasayan|रसायन', biology: 'biology|bio|zoology|zoo|botany|jiv|jeev|जीव', computer: 'computer|comp|computers|cs|computing|कम्प्युटर', maths: 'maths|math|mathematics|mathematic|ganit|गणित', english: 'english|eng|angreji|अंग्रेजी', nepali: 'nepali|nep|नेपाली' };
  const NICK = { electrostatics: ['electric-charges', 'electric-field', 'electric-potential', 'capacitor'], kinematics: ['motion-graphs', 'equations'], projectile: ['equations'], electricity: ['electric-charges', 'electric-field', 'electric-potential', 'capacitor', 'dc-circuits'], current: ['dc-circuits'], optics: ['mirrors', 'refraction', 'prisms', 'lenses', 'dispersion'], light: ['mirrors', 'refraction', 'prisms', 'lenses', 'dispersion'], thermodynamics: ['heat-temperature', 'thermal-expansion', 'quantity-of-heat', 'heat-flow', 'ideal-gas'], modern: ['nuclear-physics', 'solids', 'recent-trends'], nuclear: ['nuclear-physics'], semiconductor: ['solids'], organic: ['organic-basics', 'organic-principles', 'hydrocarbons', 'aromatic'], inorganic: ['non-metals', 'metals', 'bio-inorganic'], mole: ['stoichiometry'], gas: ['states-of-matter', 'ideal-gas'], c: ['c-basics', 'c-control', 'c-arrays'], programming: ['programming', 'c-basics', 'c-control', 'c-arrays'], web: ['internet', 'html', 'css'], html: ['html'], css: ['css'], trigonometry: ['m-inverse', 'm-trig-eq'], trig: ['m-inverse', 'm-trig-eq'], calculus: ['m-limits', 'm-derivative', 'm-apply', 'm-integral', 'm-area'], integration: ['m-integral', 'm-area'], differentiation: ['m-derivative', 'm-apply'], statistics: ['m-dispersion'], coordinate: ['m-lines', 'm-pair', 'm-space'], plants: [], animals: [] };
  const STOP = new Set(('the a an of and in on to for with its their from into at by how what why chapter chapters unit units topic topics basic basics concept concepts introduction general fundamental fundamentals principles principle part science study i am im my me is are be have has it this that left days day weeks week month months exam exams hours hour weak good bad hard only can will need want finish complete before about more less every per until till start starting pm morning evening also very really some much dont not time plan help please prepare preparation revise revision read learn studying subject subjects syllabus course all whole remaining baki chha cha xa lagchha lagcha ko ma ra ni garo din ghanta ' + Object.values(ALIAS).join(' ').replace(/\|/g, ' ')).split(' '));
  const stem = w => w.replace(/(ies)$/, 'y').replace(/(?<=[a-z]{4})s$/, '');
  const toks = s => s.toLowerCase().replace(/[^a-z0-9\u0900-\u097f ]+/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w) && !STOP.has(stem(w)) && !/^\d+$/.test(w)).map(stem);
  const NICKS = Object.fromEntries(Object.entries(NICK).map(([k, v]) => [stem(k), v]));
  const same = (a, b) => a === b || (a.length >= 5 && b.length >= 5 && (a.startsWith(b) || b.startsWith(a)));
  const NAMES = (() => { const out = []; CO.forEach(c => { (c.areas || []).forEach(([name, units]) => out.push({ w: toks(name), ids: units.flatMap(u => (unitTopics[u[2]] || []).map(t => t.id)) })); }); TS.forEach(t => { out.push({ w: toks(t.title.replace(/[{}^_~`\\]/g, ' ')), ids: [t.id] }); const u = X.UNIT[t.unit]; if (u && unitTopics[t.unit].length > 1) out.push({ w: toks(u[0]), ids: unitTopics[t.unit].map(x => x.id) }); }); return out.filter(x => x.w.length); })();
  function chaptersIn(s) {
    const w = toks(s), ids = new Set();
    NAMES.forEach(n => { const hit = n.w.filter(a => w.some(b => same(a, b))).length; if (hit && hit >= Math.ceil(n.w.length * .6) && n.w.some(a => a.length >= 4 && w.some(b => same(a, b)))) n.ids.forEach(i => ids.add(i)); });
    s.toLowerCase().split(/[^a-z]+/).forEach(b => (NICKS[stem(b)] || []).forEach(i => byId[i] && ids.add(i)));
    return [...ids];
  }
  function read(text) {
    let s = ' ' + text.toLowerCase().replace(/[०-९]/g, c => '०१२३४५६७८९'.indexOf(c)) + ' ';
    s = s.replace(/\b(a|an|one|ek)\s+(week|month|hapta|mahina)/g, '1 $2').replace(/\b([a-z]+)\b/g, w => NUM[w] != null && !/^(sat|char|das|nau|tin|few)$/.test(w) ? String(NUM[w]) : w);
    s = s.replace(/\b(\d+)\s*(and a half|and half)\b/g, (_, n) => String(+n + .5));
    const r = { said: [] }, t0 = X.today();
    let m = s.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) { r.exam = fromISO(`${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`); }
    else if ((m = s.match(/(\d+(?:\.\d+)?)\s*(?:more\s+|remaining\s+)?(days?|din|dina|d\b|weeks?|wks?|hapta|months?|mahina)/))) { const u = /^(w|h)/.test(m[2]) ? 7 : /^m/.test(m[2]) ? 30 : 1; r.exam = t0 + Math.round(+m[1] * u); }
    else if (/\b(tomorrow|bholi)\b/.test(s)) r.exam = t0 + 1;
    if ((m = s.match(/(\d+(?:\.\d+)?)\s*(?:-\s*\d+\s*)?(?:hours?|hrs?|hr|ghanta|ghante|h\b)/))) r.hrs = Math.min(16, Math.max(.5, +m[1]));
    else if ((m = s.match(/(\d+)\s*(?:minutes|mins?)\s*(?:a|per|every)\s*day/))) r.hrs = Math.max(.5, +m[1] / 60);
    if ((m = s.match(/\b(\d{1,2})(?::(\d\d))?\s*(am|pm|baje)\b/))) { let h = +m[1] % 12; if (m[3] === 'pm' || (m[3] === 'baje' && h && h < 5)) h += 12; if (h < 24) r.at = `${String(h).padStart(2, '0')}:${m[2] || '00'}`; }
    else if (/\bmorning|bihana\b/.test(s)) r.at = '06:00'; else if (/\bevening|night|beluka|raati\b/.test(s)) r.at = '17:00';
    const subs = CO.filter(c => new RegExp(`(^|[^a-z\u0900-\u097f])(${ALIAS[c.id] || c.id})([^a-z\u0900-\u097f]|$)`).test(s)).map(c => c.id);
    const all = /\b(all|whole|every|entire|sabai|full|complete)\b[^.,]*\b(subjects?|syllabus|course|everything|books?)\b|\beverything\b|\bsabai\b|\ball of (it|them)\b/.test(s);
    const WEAK = /weak|bad at|poor|hard|difficult|struggl|confus|kamjor|garo|scared|afraid|fear|don'?t (understand|get)|not good|bujhdina|weakest/;
    const scope = new Set(), weak = new Set();
    s.split(/[.;,!?\n]|\bbut\b|\balso\b|\bexcept\b/).forEach(cl => { const ch = chaptersIn(cl); if (!ch.length) return; (WEAK.test(cl) ? weak : scope).add(ch); });
    r.weak = [...new Set([...weak].flat())];
    const only = [...new Set([...scope].flat())];
    if (all) r.subs = CO.map(c => c.id); else if (subs.length) r.subs = subs;
    if (only.length) { r.tops = [...only]; (r.subs || []).forEach(sid => { if (!only.some(i => subOf(byId[i]).id === sid)) r.tops.push(...subById(sid).ts.map(t => t.id)); }); }
    else if (r.subs) r.tops = r.subs.flatMap(sid => subById(sid).ts.map(t => t.id));
    if (r.tops && r.weak.length) r.weak.forEach(i => { if (!r.tops.includes(i) && r.subs && r.subs.includes(subOf(byId[i]).id)) r.tops.push(i); });
    if (!r.tops && r.weak.length) { r.weakOnly = 1; }
    if (/not started|haven'?t (started|studied|read)|from (the )?(scratch|zero|beginning)|nothing yet|suru gareko chaina|kei padheko chaina|new to/.test(s)) r.lv = 0;
    else if (/revised|finished (the )?(course|syllabus)|completed (the )?(course|syllabus)|done with (the )?(course|syllabus)|studied (it |everything )?once|read (it |everything )?once|course (is )?(finished|complete)/.test(s)) r.lv = 1;
    const off = WD.findIndex(d => new RegExp(`${d.toLowerCase()}s? (off|free|holiday|rest)|no study on ${d.toLowerCase()}|(rest|off|free) on ${d.toLowerCase()}`).test(s)); if (off >= 0) r.off = off;
    if (r.exam != null) r.said.push(`${plural(r.exam - t0, 'day')} until the exam (${DAY(r.exam)})`);
    if (r.subs) r.said.push(r.subs.length === CO.length ? 'All subjects' : r.subs.map(i => subById(i).name).join(', '));
    if (only.length) r.said.push(`Chapters: ${only.slice(0, 6).map(i => byId[i].title).join(', ')}${only.length > 6 ? ` and ${only.length - 6} more` : ''}`);
    if (r.weak.length) r.said.push(`Hard for you: ${r.weak.slice(0, 6).map(i => byId[i].title).join(', ')}${r.weak.length > 6 ? ` and ${r.weak.length - 6} more` : ''}`);
    if (r.hrs) r.said.push(`${hm(Math.round(r.hrs * 60))} of study a day`);
    if (r.at) r.said.push(`Starting at ${clock(+r.at.slice(0, 2) * 60 + +r.at.slice(3))}`);
    if (r.lv != null) r.said.push(['You are starting from the beginning', 'You have studied the course once'][r.lv]);
    if (r.off != null) r.said.push(`${WD[r.off]} off`);
    return r;
  }

  /* ---------- task 267: a prepared strategy for every situation: time left x where you are x what you want ---------- */
  const BANDS = [1, 4, 9, 20, 45, 100, 999], band = n => BANDS.findIndex(b => n <= b);
  const STRAT = [
    [['One day: collect the sure marks', 'Read only one-page summaries, starting with the chapters that carry the most marks. Do not open full notes.', 'Learn definitions, laws, formulas and labelled diagrams: they give marks even when a long answer does not come.', 'Stop by 9 pm and sleep. A tired brain loses more marks than one more chapter gains.'],
     ['One day: wake up what you know', 'Say each key term aloud from the one-page summaries. Open a note only where you go blank.', 'Write two board questions in each big chapter in short points, not full answers.', 'Read the formula sheet last, then sleep early.'],
     ['One day: stay sharp', 'Do one quick test in each subject and fix only what went wrong.', 'Write one long answer with a clock, to set your speed.', 'Nothing new today. Pack your things and sleep early.']],
    [['A few days: half the chapters, done well', 'The chapters with the most marks come first, on the fast route: summary, quiz, one exam question.', 'Skip the hardest derivations. Take short questions, reactions, diagrams and simple numericals.', 'Keep the last evening only for looking back.'],
     ['A few days: turn reading into writing', 'Skim the notes with Cover on, then write answers at once.', 'Board questions with a red tag come before everything else.', 'Mark your mistakes each night and look at that list on the last day.'],
     ['A few days: practise like the exam', 'Write timed answers every day and check them with the marking points.', 'Give the first hour to your weakest chapter, while your mind is fresh.', 'Read one-page summaries on the last day only.']],
    [['One week from zero: the fast route', 'You cannot read everything, so the plan picks the chapters with the most marks and drops the lightest.', 'Study two subjects a day at most, and test yourself on the same day you read.', 'Take one short test per subject before the last day to see what still leaks.'],
     ['One week: revise, write, repair', 'Each chapter gets one quick pass and then questions.', 'Yesterday’s chapters come back for ten minutes every morning.', 'Sit one paper two days before the exam, and use the next day only to fix it.'],
     ['One week: polish', 'Spend most of the time on papers and past questions.', 'Rewrite any answer that lost marks until it is complete.', 'Keep your hours steady. Do not add a late night.']],
    [['Two weeks from zero: big chapters in full, small ones fast', 'High-mark chapters get full notes. The rest go on the fast route.', 'Write at least one exam answer every day from day one.', 'Keep the last three days free of new chapters.'],
     ['Two weeks: every chapter twice', 'First pass: notes and quiz. Second pass: exam questions a few days later.', 'Two mock rounds: the first shows the gaps, the second shows they are closed.', 'Hard chapters come early, so there is time to return to them.'],
     ['Two weeks: aim for full marks', 'Do all the top-priority questions of each subject, then the score boosters.', 'Practise complete answers: definition, diagram, steps, unit.', 'Take two full papers with a clock.']],
    [['A month from zero: enough for the whole course', 'Read every chapter properly, two or three subjects a day.', 'Reviews after 1, 3 and 7 days keep the first chapters alive while you learn the last ones.', 'Keep the last week for papers and mistakes.'],
     ['A month: build a strong grade', 'Revise all chapters in about two thirds of the time, then practise.', 'Do the booklet and past questions while the chapter is fresh.', 'Mock papers near the end, each one followed by fixing.'],
     ['A month: reach the top', 'Work through the whole priority list: every red tag and every long answer.', 'Swap answers with a friend or teacher, and copy how good answers are set out.', 'Three full papers per subject would be ideal. Start with your weakest.']],
    [['Two to three months: learn it deeply', 'One chapter at a time, with experiments and worked examples on paper.', 'One catch-up day a week keeps a bad day from breaking the plan.', 'Start past questions as soon as a chapter ends. Do not wait for the last month.'],
     ['Two to three months: no weak chapters left', 'Use the first month for the chapters you avoid.', 'Then mix subjects every day, as questions from different chapters come mixed in the exam.', 'Sit a paper about every three weeks and watch the mark grow.'],
     ['Two to three months: go beyond', 'Do every booklet and past question, then the additional ones.', 'Teach a chapter aloud: the place where you stop is the place to study.', 'Keep Saturdays light. A long race needs rest.']],
    [['Plenty of time: go with your class', 'Study each chapter in the week your college teaches it, and do its quiz the same day.', 'Short days are enough if you never skip the morning review.', 'Write one exam answer a week in each subject to keep your hand ready.'],
     ['Plenty of time: finish early', 'Fill the gaps from earlier chapters first, then stay one chapter ahead of the class.', 'Collect your mistakes in the notebook and clear it every week.', 'Take a paper after every few chapters.'],
     ['Plenty of time: aim for a scholarship', 'Go deeper: hard numericals, all reasons and derivations.', 'Keep a monthly full paper in each subject.', 'Help others with their doubts. It shows you what you do not know yet.']]];
  const AIM = ['To pass safely: get every short question and definition right before you try long derivations.', 'For a good grade: finish the top-priority and score-booster questions of every chapter.', 'For the top grade: leave no chapter out, write full answers with diagrams, and check every unit and sign.'];
  const HRS = h => h <= 2 ? 'With short days, never use the time for reading alone: read for half of it and answer questions for the other half.' : h >= 8 ? 'Long days work only in blocks. Take the breaks, change the subject after two sessions, and keep your sleep.' : '';
  const avg = (o, ids, d) => Math.round(ids.reduce((a, s) => a + ((o || {})[s] ?? d), 0) / Math.max(1, ids.length));
  function strategy(c, n, P) { const T = P && c.tops.length ? P.glance.length + P.left.length : 0;
    if (P && T > .4 * c.tops.length) { const L = P.days.filter(d => d.kind === 'learn').length || 1, need = Math.ceil((c.tops.reduce((a, i) => a + workOf(byId[i], 'fast') + 10, 0) / L + 25) / 60);
      return { h: 'Much to cover, few hours: marks first', l: ['The chapters that carry the most marks get the most time. The others get a ten-minute look, so fewer questions come as a surprise.', 'Read one-page summaries, not full notes, and answer a question on every chapter you open.', need <= 14 ? `To practise every chapter properly you would need about ${need} hours a day, or fewer subjects.` : 'No number of hours covers all of this well. Tap only the subjects whose exams come first, and plan the others after them.', AIM[avg(c.goal, [...new Set(c.tops.map(i => subOf(byId[i]).id))], 1)], HRS(c.hrs)].filter(Boolean) }; }
    const ids = [...new Set(c.tops.map(i => subOf(byId[i]).id))], g = avg(c.goal, ids, 1), [h, ...l] = STRAT[Math.max(0, band(Math.max(1, n)))][Math.min(2, avg(c.lv, ids, 1))]; return { h, l: [...l, AIM[g], HRS(c.hrs)].filter(Boolean) }; }
  const stratCard = (x, tag) => `<section class="pl-st"><p class="pl-st-t">${tag}</p><h2>${x.h}</h2><ul>${x.l.map(y => `<li>${y}</li>`).join('')}</ul></section>`;
  /* chapters whose answers so far are often wrong: at least 5 answered, 40 % or more wrong now */
  const shakyIn = ids => ids.map(i => byId[i]).filter(Boolean).map(t => { const a = t.quiz.map(q => S().q[q.id]).filter(Boolean), w = a.filter(x => x.wrong).length; return [t.id, a.length, w]; }).filter(x => x[1] >= 5 && x[2] / x[1] >= .4).sort((a, b) => b[2] / b[1] - a[2] / a[1]).map(x => x[0]);
  const tally = (P, from) => { const it = P.days.filter(d => d.d >= from).flatMap(d => d.items), t = P.cfg.tops.length; return { full: t - P.fast.length - (P.glance || []).length - P.left.length, fast: P.fast.length, glance: (P.glance || []).length, left: P.left.length, mocks: it.filter(x => x.k === 'mock').length, past: it.filter(x => x.k === 'past').reduce((a, x) => a + x.q, 0), exam: it.filter(x => x.k === 'exam' || x.k === 'redo').reduce((a, x) => a + x.e.length, 0) }; };
  const tallyBox = (m, was) => { const d = k => { const x = was ? m[k] - was[k] : 0; return x ? ` <small>(${x > 0 ? '+' : '−'}${Math.abs(x)})</small>` : ''; }; return `<ul class="pl-ty"><li><b>${m.full}</b>${d('full')} chapters in full</li><li><b>${m.fast}</b>${d('fast')} on the fast route</li><li><b>${m.glance}</b>${d('glance')} as a quick look</li><li><b>${m.left}</b>${d('left')} do not fit</li><li><b>${m.mocks}</b>${d('mocks')} test papers</li><li><b>${m.past}</b>${d('past')} past questions</li></ul>`; };
  /* ---------- task 270: one road of five short steps. The same five screens are used to make a plan and to change it ---------- */
  let W = null, LASTP = null, wT = 0;
  const STEPS = [['exam', 'Exam'], ['subs', 'Subjects'], ['chaps', 'Chapters'], ['day', 'My day'], ['grade', 'My grade']], stepNo = () => STEPS.findIndex(x => x[0] === W.step);
  /* NEB letter grades (Letter Grading Directive 2078): letter, lowest per cent, grade point, how much work the plan gives */
  const GRADES = [['A+', 90, 4, 2], ['A', 80, 3.6, 2], ['B+', 70, 3.2, 1], ['B', 60, 2.8, 1], ['C+', 50, 2.4, 1], ['C', 40, 2, 0], ['D', 35, 1.6, 0]], gradeRow = g => GRADES.find(x => x[0] === g) || GRADES[3];
  const RT0 = () => ({ m: [1, '05:30', '07:30'], a: [0, '13:00', '15:00'], e: [1, '18:00', '20:30'] });
  const PRE = [['me', 'Morning and evening', 'College in between', { m: [1, '05:30', '07:30'], a: [0, '13:00', '15:00'], e: [1, '18:00', '20:30'] }], ['m', 'Only morning', 'You wake up early', { m: [1, '05:00', '08:00'], a: [0, '13:00', '15:00'], e: [0, '18:00', '20:30'] }], ['e', 'Only evening', 'After college or tuition', { m: [0, '05:30', '07:30'], a: [0, '13:00', '15:00'], e: [1, '18:00', '21:00'] }], ['all', 'I am free all day', 'Holiday or exam leave', { m: [1, '07:00', '10:00'], a: [1, '13:00', '15:30'], e: [1, '18:00', '20:30'] }]];
  const SPEED = [[1.5, 'Slow and careful', 'More time for every task'], [1.25, 'Normal', 'What most students need'], [1, 'Fast', 'Only if you read quickly']];
  const fresh = () => ({ step: 'exam', c: { lv: {}, weak: [], tops: [], read: null, off: -1, ex: {}, pr: {}, goal: {}, grade: {}, offd: [], colDays: [0, 1, 2, 3, 4, 5], rt: { n: RT0(), f: null }, pace: { r: 1.25, q: 1.25 }, spd: 1.25, sit: 40 }, said: [], seen: 0 });
  const subsIn = () => CO.map(s => s.id).filter(s => W.c.tops.some(i => subOf(byId[i]).id === s));
  const copyC = c => JSON.parse(JSON.stringify(c));
  /* an older plan (one start time and hours) opened for a change gets its sessions worked out from those numbers */
  function rtFrom(c) {
    const z = m => { m = Math.max(0, Math.min(1439, Math.round(m / 5) * 5)); return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; }, r = { m: [0, '05:30', '07:30'], a: [0, '13:00', '15:00'], e: [0, '18:00', '20:30'] }, need = Math.round(c.hrs * 78), a = toMin(c.at || '06:00');
    const put = (from, len) => { const k = from < 720 ? 'm' : from < 1020 ? 'a' : 'e'; r[k] = [1, z(from), z(from + len)]; };
    if (c.col) { const f = toMin(c.col.from) - (c.col.tr || 0), g = Math.max(0, Math.min(need, f - a)); if (g >= 30) put(a, g); if (need - Math.max(0, g) >= 30) put(toMin(c.col.to) + (c.col.tr || 0) + 30, Math.min(300, need - Math.max(0, g))); }
    else if (need <= 240) put(a, need); else { const h = Math.min(240, Math.round(need / 2)); put(a, h); if (a < 720) { r.e = [1, z(Math.max(a + h + 120, 1020)), z(Math.min(1410, Math.max(a + h + 120, 1020) + need - h))]; } }
    if (!r.m[0] && !r.a[0] && !r.e[0]) r.e[0] = 1; return r;
  }
  const nowRead = tops => tops.filter(i => X.progress(byId[i]) >= 50);
  function tidy(c) { // turns the answers into the settings build() reads
    c.tops = TS.filter(t => c.tops.includes(t.id)).map(t => t.id); const ss = CO.map(s => s.id).filter(s => c.tops.some(i => subOf(byId[i]).id === s)), has = o => Object.fromEntries(Object.entries(o || {}).filter(([k]) => ss.includes(k)));
    c.read = (c.read || nowRead(c.tops)).filter(i => c.tops.includes(i)); c.weak = c.weak.filter(i => c.tops.includes(i)); c.ex = has(c.ex); c.pr = has(c.pr); c.grade = has(c.grade);
    ss.forEach(s => { c.grade[s] = c.grade[s] || 'B+'; c.goal[s] = gradeRow(c.grade[s])[3]; const t = c.tops.filter(i => subOf(byId[i]).id === s), k = t.filter(i => c.read.includes(i)).length / t.length; c.lv[s] = k >= .6 ? (t.reduce((a, i) => a + X.progress(byId[i]), 0) / t.length >= 80 ? 2 : 1) : 0; });
    const l = sesList(c.rt.n), m = realMin(l) || realMin(sesList(c.rt.f)); c.hrs = Math.max(.5, Math.round(m / 6) / 10); c.at = l[0] ? l[0][3] : '06:00'; c.pace = { r: 1, q: 1, ...(c.pace || {}) };
    ['col', 'hrsF', 'atF', 'sleep', 'done', 'used', 'part'].forEach(k => delete c[k]); const t0 = X.today(), e = Object.values(c.ex).filter(d => d > t0); if (e.length) c.exam = Math.min(...e); return c;
  }
  const ready = () => W.c.exam > X.today() && W.c.tops.length && sesList(W.c.rt.n).concat(sesList(W.c.rt.f)).length;
  const effect = () => { // one line that answers at once: what this choice does to the plan
    const c = W.c; if (!(c.exam > X.today())) return 'Choose your exam date to begin.'; if (!c.tops.length) return 'Tap the subjects you want to plan.'; if (!sesList(c.rt.n).concat(sesList(c.rt.f)).length) return 'Turn on at least one study session.';
    const P = build({ ...tidy(copyC(c)), ...(W.edit ? doneNow() : {}) }), m = tally(P, 0), was = W.was, d = was ? m.full - was.full : 0; W.m = m;
    const L = [[m.full, 'in full'], [m.fast, 'fast route'], [m.glance, 'quick look'], [m.left, 'do not fit']].filter(x => x[0]).map(([a, b]) => `<b>${a}</b> ${b}`).join(', ');
    return `Chapters: ${L}${d ? ` <span class="pw-d">(${d > 0 ? '+' : '−'}${Math.abs(d)} in full)</span>` : ''}`; };
  const doneNow = () => { const c = cfgNow(); return { done: c.done, part: c.part, used: c.used }; };
  const showEffect = () => { clearTimeout(wT); wT = setTimeout(() => { const e = $('#pw-eff'); if (e && W) e.innerHTML = effect(); }, 90); };
  const press = (act, k, v, l, on, sub = '') => `<button type="button" data-act="${act}" data-k="${k}" data-v="${v}" aria-pressed="${!!on}">${sub ? `<b>${l}</b><small>${sub}</small>` : l}</button>`;
  const tick = (attr, on, name, g) => `<label class="tk" data-g="${g}"><input type="checkbox" ${attr}${on ? ' checked' : ''}><span class="sr">${name}</span></label>`;
  const SN = { m: 'Morning', a: 'Afternoon', e: 'Evening' };
  const rtRows = (w, r) => `<div class="pw-rt">${['m', 'a', 'e'].map(k => `<div class="pw-rr${r[k][0] ? ' on' : ''}"><label class="pl-chk"><input type="checkbox" data-pw="rt" data-w="${w}" data-k="${k}" data-i="0"${r[k][0] ? ' checked' : ''}> ${SN[k]}</label><span class="pw-tm"><input type="time" aria-label="${SN[k]} from" data-pw="rt" data-w="${w}" data-k="${k}" data-i="1" value="${r[k][1]}"> to <input type="time" aria-label="${SN[k]} to" data-pw="rt" data-w="${w}" data-k="${k}" data-i="2" value="${r[k][2]}"></span></div>`).join('')}</div><p class="soft" id="pw-sum-${w}">${rtSum(r)}</p>`;
  const rtSum = r => { const bad = ['m', 'a', 'e'].filter(k => r[k][0] && !sesLen(r[k])); if (bad.length) return `<span class="pl-err">Check the ${bad.map(k => SN[k].toLowerCase()).join(' and ')} times: a session must end after it starts and be 8 hours at most.</span>`; const l = sesList(r), t = l.reduce((a, x) => a + x[2], 0); return l.length ? `${hm(t)} at your table. With breaks and some spare time, that is about <b>${hm(realMin(l))} of real study</b>.${t > 540 ? ' This is a very long day. Most students cannot keep it up, so choose a time you can repeat every day.' : ''}` : 'No study on these days.'; };
  const chapRow = (t, c) => { const w = c.tops.includes(t.id), T0 = math(t.title); return `<li class="${w ? 'on' : ''}" data-t="${t.id}">${tick(`data-pw="want" data-t="${t.id}"`, w, `Study ${T0}`, 'want')}${tick(`data-pw="read" data-t="${t.id}"`, w && c.read.includes(t.id), `I have read ${T0}`, 'read')}${tick(`data-pw="hard" data-t="${t.id}"`, c.weak.includes(t.id), `${T0} is hard for me`, 'hard')}<span>${T0}</span></li>`; };
  function wizard() {
    const c = W.c, t0 = X.today(), n = stepNo(), st = W.step, left = c.exam > t0 ? c.exam - t0 : 0; let q = '', p = '', h = '';
    if (st === 'exam') {
      q = 'When does your exam start?'; p = 'A rough guess is fine. You can change it at any time.';
      h = `<div class="pw-big">${[[3, '3 days'], [7, '1 week'], [14, '2 weeks'], [30, '1 month'], [60, '2 months'], [90, '3 months']].map(([v, l]) => press('pwdays', 'n', v, l, left === v)).join('')}</div>
        <div class="pl-row"><label>Or pick the date <input id="pw-date" data-pw="date" type="date" min="${ISO(t0 + 1)}" max="${ISO(t0 + 366)}" value="${left ? ISO(c.exam) : ''}"></label></div>
        <p class="soft" id="pw-left">${left ? `${DAY(c.exam)}: ${plural(left, 'day')} from today.` : ''}</p>
        ${W.edit ? '' : `<details class="pw-more"><summary>I would rather type it in my own words</summary><label class="sr" for="pl-say">Your situation</label><textarea id="pl-say" class="pl-say" rows="3" placeholder="Example: 20 days left, only physics and chemistry. Optics is hard for me.">${esc(W.text || '')}</textarea><button type="button" class="btn quiet" data-act="pwsay">Fill in the steps for me</button><p class="soft">English or Nepali words both work. Nothing you type leaves this device.</p></details>`}`;
    } else if (st === 'subs') {
      const on = subsIn(), opt = on.includes('biology') && on.includes('computer') ? 'both' : on.includes('biology') ? 'biology' : on.includes('computer') ? 'computer' : '';
      const card = s => { const k = on.includes(s.id); return `<div class="pw-sub${k ? ' on' : ''}">${press('pwsub', 's', s.id, s.name, k)}${k ? `<label>Exam date, if you know it <input type="date" data-pw="ex" data-s="${s.id}" min="${ISO(t0 + 1)}" max="${ISO(t0 + 366)}" value="${c.ex[s.id] ? ISO(c.ex[s.id]) : ''}"></label>` : ''}</div>`; };
      q = 'Which subjects do you want to plan?'; p = 'Tap each one. A subject with its own exam date gets its own days before that date.';
      h = `<div class="pw-subs">${CO.filter(s => !['biology', 'computer'].includes(s.id)).map(card).join('')}</div>
        <h3>Biology or Computer Science?</h3><p class="soft">Choose the one you study. The other one will not appear in your plan.</p>
        <div class="pw-big two">${press('pwopt', 'o', 'biology', 'Biology', opt === 'biology')}${press('pwopt', 'o', 'computer', 'Computer Science', opt === 'computer')}</div>
        ${opt === 'both' ? '<p class="soft">Your plan has both now. Tap one to keep only that one.</p>' : ''}
        ${opt ? `<div class="pw-subs">${CO.filter(s => on.includes(s.id) && ['biology', 'computer'].includes(s.id)).map(card).join('')}</div>` : ''}
        <div class="btns"><button type="button" class="btn quiet" data-act="pwall">Choose all my subjects</button></div>`;
    } else if (st === 'chaps') {
      const ss = subsIn(), all = CO.filter(s => ss.includes(s.id) || (W.keep || []).includes(s.id)); c.read = c.read || nowRead(c.tops); if (!all.some(s => s.id === W.sub)) W.sub = (all[0] || {}).id; const s = subById(W.sub);
      q = 'Which chapters?'; p = 'Tick what you want to study, what you have read before, and what you find hard. To tick many at once, press a box and slide down.';
      h = all.length ? `<div class="chips pw-tabs" role="group" aria-label="Subject">${all.map(x => `<button type="button" data-act="pwtab" data-v="${x.id}" aria-pressed="${x === s}">${x.name} <small>${x.ts.filter(t => c.tops.includes(t.id)).length}/${x.ts.length}</small></button>`).join('')}</div>
        <div class="pw-ch"><div class="pw-hd"><button type="button" data-act="pwcol" data-v="want">Study</button><button type="button" data-act="pwcol" data-v="read">Read</button><button type="button" data-act="pwcol" data-v="hard">Hard</button><span class="soft">Tap a heading to tick or clear its column</span></div><ul>${s.ts.map(t => chapRow(t, c)).join('')}</ul></div>` : '<p>Go back and choose a subject first.</p>';
    } else if (st === 'day') {
      const f = c.rt.f, free = 7 - c.colDays.length;
      q = 'What does your normal day look like?'; p = 'Think of the routine you follow now, or one you used to follow when you studied well. A real routine works better than an ideal one.';
      h = `<div class="pw-big">${PRE.map(([k, l, s, r]) => press('pwpre', 'p', k, l, JSON.stringify(r) === JSON.stringify(c.rt.n), s)).join('')}</div><h3>My study times</h3>${rtRows('n', c.rt.n)}
        <h3>Which days do you have college?</h3><div class="chips pw-wd">${WD.map((d, i) => `<button type="button" data-act="pwcol2" data-v="${i}" aria-pressed="${c.colDays.includes(i)}" aria-label="${d}">${d.slice(0, 3)}</button>`).join('')}</div>
        ${free && c.colDays.length ? `<label class="pl-chk"><input type="checkbox" data-pw="fre"${f ? ' checked' : ''}> I study at other times on days without college</label>${f ? rtRows('f', f) : ''}` : ''}
        <h3>How do you like to study?</h3><div class="pw-big three">${SPEED.map(([v, l, s]) => press('pwspd', 's', v, l, (c.spd || 1) === v, s)).join('')}</div>
        <details class="pw-more"><summary>Days off, practical exams and session length</summary>
          <label class="pl-q" for="pw-off">A free day every week</label><select id="pw-off" data-pw="off"><option value="-1">No free day</option>${WD.map((d, i) => `<option value="${i}"${c.off === i ? ' selected' : ''}>${d}</option>`).join('')}</select>
          <label class="pl-q" for="pl-hd">Festivals and other days off</label><div class="pl-row"><input type="date" id="pl-hd" min="${ISO(t0)}"><button type="button" class="btn quiet" data-act="plhd">Add this day</button></div><ul class="pl-hds" id="pl-hds">${hdList()}</ul>
          ${subsIn().some(s => subById(s).lab) ? `<p class="pl-q">Practical exam dates</p><div class="pl-grid">${subsIn().filter(s => subById(s).lab).map(s => `<label>${subById(s).name} <input type="date" data-pw="pr" data-s="${s}" min="${ISO(t0)}" value="${c.pr[s] ? ISO(c.pr[s]) : ''}"></label>`).join('')}</div>` : ''}
          <label class="pl-q" for="pw-sit">One sitting before a break</label><select id="pw-sit" data-pw="sit">${[25, 40, 50].map(v => `<option value="${v}"${(c.sit || 40) === v ? ' selected' : ''}>${v} minutes</option>`).join('')}</select>
          <label class="pl-chk"><input type="checkbox" data-pw="buf"${c.nobuf ? '' : ' checked'}> Keep a catch-up day after every six study days</label></details><p class="pl-err" id="pl-err" role="alert"></p>`;
    } else {
      const ss = subsIn(); ss.forEach(s => { c.grade[s] = c.grade[s] || 'B+'; });
      q = 'Which grade do you want?'; p = 'A higher grade gives a subject more questions and keeps its chapters in full when time is short.';
      h = `<div class="pw-gr all"><b>All subjects</b><div class="chips">${GRADES.map(g => press('pwgr', '*', g[0], g[0], ss.every(s => c.grade[s] === g[0]))).join('')}</div></div>${ss.map(s => `<div class="pw-gr"><b>${subById(s).name}</b><div class="chips" role="group" aria-label="${subById(s).name}">${GRADES.map(g => press('pwgr', s, g[0], g[0], c.grade[s] === g[0])).join('')}</div></div>`).join('')}<p class="soft" id="pw-gpa">${gpa()}</p>`;
    }
    X.main.innerHTML = `<div class="pl pw" data-pl="1"><header class="head"><h1>${W.edit ? 'Change my plan' : 'My exam plan'}</h1></header>
      <nav class="pw-steps" aria-label="Steps">${STEPS.map(([k, l], i) => `<button type="button" data-act="pwgo" data-v="${k}"${k === st ? ' aria-current="step"' : ''}${!W.edit && i > W.seen ? ' disabled' : ''}><i>${i + 1}</i>${l}</button>`).join('')}</nav>
      ${W.said.length ? `<div class="pl-said"><p><b>What I understood</b></p><ul>${W.said.map(x => `<li>${math(x)}</li>`).join('')}</ul><p class="soft">Check each step and change what is wrong.</p></div>` : ''}
      <h2 class="pw-q">${q}</h2><p class="soft">${p}</p>${h}${!W.edit && n >= 1 && n < 4 ? '<p class="pw-skip"><button type="button" class="link" data-act="pwfast">Skip the rest and make my plan now</button></p>' : ''}
      <div class="pw-bar"><p id="pw-eff" aria-live="polite">${effect()}</p><div class="btns">${W.edit ? '<button type="button" class="btn quiet" data-act="pwcancel">Cancel</button><button type="button" class="btn" data-act="pwsave">Save changes</button>' : `${n ? '<button type="button" class="btn quiet" data-act="pwback">Back</button>' : ''}<button type="button" class="btn" data-act="pwnext">${n === 4 ? 'Make my plan' : 'Next'}</button>`}</div></div></div>`;
  }
  const gpa = () => { const ss = subsIn(); if (!ss.length) return ''; const g = ss.reduce((a, s) => a + gradeRow(W.c.grade[s])[2], 0) / ss.length; return `Average grade point of these targets: <b>${g.toFixed(2)}</b>. ${GRADES.map(x => `${x[0]} from ${x[1]} %`).join(', ')}. The exact limits come from NEB, so ask your college if one mark matters.`; };
  const err = s => { const e = $('#pl-err') || $('#pw-eff'); if (e) e.textContent = s; return false; };
  const hdList = () => (W.c.offd || []).slice().sort((a, b) => a - b).map(d => `<li>${DAY(d)} <button type="button" class="link" data-act="plhdx" data-d="${d}">Remove</button></li>`).join('');
  const stepOK = () => { const c = W.c, s = W.step; if (s === 'exam' && !(c.exam > X.today())) return err('Tap how long you have, or pick a date after today.'); if ((s === 'subs' || s === 'chaps') && !c.tops.length) return err(s === 'subs' ? 'Tap at least one subject.' : 'Tick at least one chapter in the Study column.'); if (s === 'day' && !sesList(c.rt.n).concat(sesList(c.rt.f)).length) return err('Turn on at least one study session.'); return true; };
  function make() {
    const P = build(tidy(copyC(W.c))); P.text = W.text || ''; S().plan = P; S().exam_on = ISO(P.cfg.exam); X.save(); W = null; if (location.hash === '#/plan') { page(); scrollTo(0, 0); } else location.hash = '#/plan';
    X.toast('<b>Your plan is ready.</b> Start with the first task.');
  }
  /* changing a plan keeps every tick: only the days from today on are built again */
  function openEdit(step) {
    const o = S().plan, c = copyC(cfgNow()), t0 = X.today(); W = fresh(); if (!c.rt) { c.rt = { n: rtFrom(c), f: null }; c.colDays = c.col ? c.col.days.slice() : [0, 1, 2, 3, 4, 5]; if (c.hrsF && c.col) c.rt.f = rtFrom({ hrs: c.hrsF, at: c.atF || c.at }); }
    if (!c.grade) c.grade = Object.fromEntries(CO.map(s => [s.id, ['C', 'B', 'A'][(c.goal || {})[s.id] ?? 1]])); if (!c.read) c.read = c.tops.filter(i => (c.lv || {})[subOf(byId[i]).id] > 0 || X.progress(byId[i]) >= 50);
    W.c = { ...W.c, ...c, ex: Object.fromEntries(Object.entries(c.ex || {}).filter(([, d]) => d > t0)), pr: c.pr || {}, offd: c.offd || [], goal: c.goal || {}, spd: c.spd || 1 };
    if (!c.pace) W.c.pace = { r: 1, q: 1 }; W.edit = 1; W.step = step || 'chaps'; W.text = o.text; W.was = c.exam > t0 ? tally({ ...o, cfg: c }, t0) : null; W.keep = subsIn(); wizard(); scrollTo(0, 0);
  }
  function saveEdit() { const c = tidy(copyC(W.c)); LASTP = JSON.stringify([S().plan, S().exam_on]); W = null; replan(false, c, 1); scrollTo(0, 0); undoToast('Your plan is updated. Everything you ticked is still there.'); }
  const undoToast = t => X.toast(`<b>${t}</b>`);
  /* tick boxes answer at once; no Save is needed to see what a choice does */
  document.addEventListener('input', e => {
    const x = e.target; if (!W || !x.dataset || !x.dataset.pw) return; const c = W.c, k = x.dataset.pw, id = x.dataset.t, set = (l, i, on) => { const a = c[l] || (c[l] = []), j = a.indexOf(i); if (on && j < 0) a.push(i); if (!on && j >= 0) a.splice(j, 1); };
    if (k === 'date') { if (x.value) { c.exam = fromISO(x.value); $$('[data-act=pwdays]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === c.exam - X.today())); $('#pw-left').textContent = c.exam > X.today() ? `${DAY(c.exam)}: ${plural(c.exam - X.today(), 'day')} from today.` : 'Pick a date after today.'; } }
    if (k === 'ex' || k === 'pr') { if (x.value && fromISO(x.value) >= X.today() + (k === 'ex' ? 1 : 0)) c[k][x.dataset.s] = fromISO(x.value); else delete c[k][x.dataset.s]; }
    if (k === 'want' || k === 'read' || k === 'hard') { const on = x.checked; if (k === 'want') { set('tops', id, on); if (!on) { set('read', id, 0); set('weak', id, 0); } } else { set(k === 'read' ? 'read' : 'weak', id, on); if (on) set('tops', id, 1); }
      const li = x.closest('li'); li.classList.toggle('on', c.tops.includes(id)); ['want', 'read', 'hard'].forEach(z => { $(`[data-pw=${z}]`, li).checked = c[z === 'want' ? 'tops' : z === 'read' ? 'read' : 'weak'].includes(id); }); const s = subOf(byId[id]), b = $(`[data-act=pwtab][data-v=${s.id}] small`); if (b) b.textContent = `${s.ts.filter(t => c.tops.includes(t.id)).length}/${s.ts.length}`; }
    if (k === 'rt') { const r = c.rt[x.dataset.w], i = +x.dataset.i; r[x.dataset.k][i] = i ? x.value || r[x.dataset.k][i] : +x.checked; if (!i) x.closest('.pw-rr').classList.toggle('on', x.checked); $(`#pw-sum-${x.dataset.w}`).innerHTML = rtSum(r); $$('[data-act=pwpre]').forEach(b => b.setAttribute('aria-pressed', JSON.stringify(PRE.find(y => y[0] === b.dataset.v)[3]) === JSON.stringify(c.rt.n))); }
    if (k === 'fre') { c.rt.f = x.checked ? { m: [1, '06:00', '09:00'], a: [1, '13:00', '15:00'], e: [1, '18:00', '20:00'] } : null; const y = scrollY; wizard(); scrollTo(0, y); return; }
    if (k === 'off') c.off = +x.value; if (k === 'sit') c.sit = +x.value; if (k === 'buf') c.nobuf = x.checked ? 0 : 1;
    showEffect();
  });
  /* press a tick box and slide: every box on the way gets the same tick, as when files are selected by dragging */
  let DR = null;
  document.addEventListener('pointerdown', e => { const l = e.target.closest && e.target.closest('.tk'); if (!l || (e.button && e.pointerType === 'mouse')) return; const all = [...document.querySelectorAll(`.tk[data-g="${l.dataset.g}"]`)].filter(x => x.offsetParent), i = all.indexOf(l); DR = { all, i, last: i, was: all.map(x => x.querySelector('input').checked), to: !l.querySelector('input').checked, go: 0, y: e.clientY, id: e.pointerId }; }, true);
  const dragTo = y => { let j = DR.i, best = 1e9; DR.all.forEach((x, k) => { const r = x.getBoundingClientRect(), d = Math.abs((r.top + r.bottom) / 2 - y); if (d < best) { best = d; j = k; } }); if (j === DR.last && DR.go) return; DR.go = 1; DR.last = j; const a = Math.min(DR.i, j), b = Math.max(DR.i, j); MANY = 1;
    DR.all.forEach((x, k) => { const n = x.querySelector('input'), v = k >= a && k <= b ? DR.to : DR.was[k]; x.classList.toggle('drag', k >= a && k <= b); if (n.checked !== v) { n.checked = v; n.dispatchEvent(new Event('input', { bubbles: true })); } }); MANY = 0; };
  let MANY = 0;
  document.addEventListener('pointermove', e => { if (!DR || e.pointerId !== DR.id) return; if (!DR.go && Math.abs(e.clientY - DR.y) < 12) return; e.preventDefault(); if (e.clientY > innerHeight - 130) scrollBy(0, 14); else if (e.clientY < 70) scrollBy(0, -14); dragTo(e.clientY); }, { passive: false });
  const dragEnd = () => { if (!DR) return; const d = DR; DR = null; d.all.forEach(x => x.classList.remove('drag')); if (!d.go) return; const stop = e => { if (e.target.closest && e.target.closest('.tk')) { e.preventDefault(); e.stopPropagation(); } }; document.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => document.removeEventListener('click', stop, true), 60); };
  document.addEventListener('pointerup', dragEnd, true); document.addEventListener('pointercancel', dragEnd, true);

  /* ---------- what each task says ---------- */
  const T = id => byId[id], B = id => X.base(T(id)), tt = id => math(T(id).title);
  const qLine = id => { const e = X.E[id], t = e.parts && e.parts[0] ? txt(e.parts[0][0]).replace(/<[^>]*>/g, '').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, k, l) => l || k).trim() : ''; return `the ${marksOf(e)}-mark question${t ? ` (“${math(t)}”${e.parts.length > 1 ? ` and its ${plural(e.parts.length - 1, 'other part')}` : ''})` : ''}`; };
  function say(it) {
    const t = it.t && T(it.t), s = it.s && subById(it.s);
    switch (it.k) {
      case 'start': return ['Look through your exam kit', 'See what your plan covers: the chapters, what to learn by heart and the questions that are worth practising. Do not start studying yet.', '#/plan/kit'];
      case 'warm': return ['Today’s review', 'Answer the questions that are due today. These are the ones you are about to forget, so they come first.', '#/review'];
      case 'read': { const L = t.learn, part = L.length > 1 ? (it.a === it.b ? `, part ${it.a + 1} of ${L.length}` : `, parts ${it.a + 1} to ${it.b + 1} of ${L.length}`) : '', names = L.slice(it.a, it.b + 1).map(x => math(x.h)).join('; ');
        return [`${it.f === 'seen' ? 'Revise' : 'Learn'}: ${tt(it.t)}${part}${it.h ? ` (sitting ${it.h} of ${it.hn})` : ''}`, it.f === 'seen' ? `Skim the notes (${names}). Turn on Cover and say each key term before you tap it. Read closely only what you have forgotten.` : `Read the notes (${names}). Do each worked example on paper before you open it. Then turn on Cover and say each key term before you tap it.${it.f === 'weak' ? ' This is a chapter you find hard: go slowly, and use the step-by-step lessons for any part that does not make sense.' : ''}`, B(it.t) + 'notes']; }
      case 'test': return it.r ? [`Practise: ${tt(it.t)}, round ${it.r} of ${it.of}`, `Answer the next round of 10 questions without notes (the practice page gives them 10 at a time). Read the explanation for every one you miss.`, B(it.t) + 'practice'] : [`Practise: ${tt(it.t)}`, `Answer all ${plural(t.quiz.length, 'question')} without notes. Aim for at least ${Math.ceil(.8 * t.quiz.length)} right, and read the explanation for every one you miss.`, B(it.t) + 'practice'];
      case 'exam': case 'redo': return [`${it.k === 'redo' ? 'Write it again' : 'Exam questions'}: ${tt(it.t)}`, `${it.k === 'redo' ? 'From memory, without looking, write' : 'On paper, without notes, with a timer, write'} ${it.e.map(qLine).join(', then ')}. Then open the marking points and the model answer, and tick only what you really wrote.`, B(it.t) + 'exam'];
      case 'book': return [`Booklet questions: ${tt(it.t)}`, `From your homework booklet, write answers to ${it.q === it.all ? `all ${it.q}` : `${it.q} of the ${it.all}`} questions on this chapter on paper${it.q < it.all ? ', starting with the long ones' : ''}. Then open each answer and compare. Mark the ones you got wrong and do them again tomorrow.`, B(it.t) + 'booklet'];
      case 'past': return [`Past questions: ${tt(it.t)}`, `Write ${plural(it.q, 'question')} that really came in past papers${it.b ? `, ${it.b === it.q ? (it.q === 1 ? 'from a board exam' : 'all from board exams') : it.b + ' of them from board exams (red tag)'}` : ''}. Answer on paper first, then compare.`, `#/${subOf(t).id}/past/${t.unit}`];
      case 'rev': return [[`Extra help: ${tt(it.t)}`, `Review: ${tt(it.t)}`, `Review: ${tt(it.t)}`, `Review: ${tt(it.t)}`][it.n], ['You felt shaky about this chapter. Read its doubts, then redo the part of the notes that confused you, using the lessons if needed.', 'Open the notes with Cover on. Say each key term, then press “Test me” on any part where you got stuck.', 'Close the book and write the main points of the chapter on one page. Then compare with the one-page summary and add what you missed.', 'Do the practice questions again. What you get right now is likely to stay until the exam.'][it.n], B(it.t) + ['doubts', 'notes', 'poster', 'practice'][it.n]];
      case 'recall': return ['Close everything and recall', `On a blank page, write everything you remember from today: ${it.ts.map(tt).join(', ')}. Then check with the one-page summaries and mark what you missed. These 10 minutes do more than another hour of reading.`, ''];
      case 'mock': return it.full ? [`Mock test: ${s.name}`, `Full paper: ${s.full} marks in ${s.hours || 3} hours, on paper, at a table, with a clock, as in the exam hall. Then mark it with the marking points (about 30 minutes).`, `#/${s.id}/mock`] : it.half ? [`Short test: ${s.name}`, 'Take the quick test (10 questions), then write two long questions from different chapters in 40 minutes and mark them.', `#/${s.id}/mock`] : it.one ? [`Quick test and one long question: ${s.name}`, 'Take the quick test (10 questions, about 10 minutes), then write one long question in the time left and mark it with the marking points.', `#/${s.id}/mock`] : [`Mixed test: ${s.name}`, 'Mixed practice on your chapters, then two exam questions from different chapters in 25 minutes, marked with the marking points.', '#/review'];
      case 'quick': return [`Quick test: ${s.name}`, 'Ten questions from all chapters, about 10 minutes. Note which chapters you got wrong.', `#/${s.id}/mock`];
      case 'fix': return [`Fix your mock test: ${s.name}`, 'Go through every mark you lost. For each one, find that part of the notes and write the right answer once more.', '#/review'];
      case 'mixed': return [`Mixed practice: ${s.name}`, 'Questions from different chapters, shuffled. It feels harder than practising one chapter, and that is why it works.', '#/review'];
      case 'poster': if (it.g) return [`Quick look: ${tt(it.t)}`, `Read the one-page summary, cover it and say the main points aloud.${it.e.length ? ` Then answer in your head: ${qLine(it.e[0])}.` : ''}`, B(it.t) + 'poster']; return [`Fast route: ${tt(it.t)}`, 'There is not time for the full notes. Read the one-page summary carefully, then do the questions in the next tasks.', B(it.t) + 'poster'];
      case 'round': return [`Quick round: ${s.name}, ${plural(it.ts.length, 'chapter')}`, `Read the one-page summary of each chapter, cover it and say the main points aloud: ${it.ts.map(i => `<a href="${B(i)}poster">${tt(i)}</a>`).join(', ')}.`, B(it.ts[0]) + 'poster'];
      case 'posters': return [`One-page summaries: ${s.name}`, 'Read the one-page summary of each chapter in your exam kit. Do not start anything new today.', `#/plan/kit/${s.id}`];
      case 'sheet': return [`${s.sheet}: ${s.name}`, 'Read the whole sheet once, slowly, and say each item aloud.', `#/${s.id}/formulas`];
      case 'sleep': return ['Get ready, then sleep early', 'Pack your admit card, pens, pencil, ruler and calculator if allowed. Sleep by 10 pm: sleep is when the day’s learning is stored.', ''];
      case 'rest': return ['Rest', 'No new study today. A walk and a good sleep help your memory more than one more hour.', ''];
      case 'sit': return [`Exam: ${s.name} (fixed)`, 'Eat, take your admit card, pens and calculator if allowed, and reach the hall early. Read the whole paper first and start with the questions you know best.', ''];
      case 'prac': return [`Practical exam: ${s.name} (fixed)`, 'Take your practical copy, lab coat if needed and pens. About three hours of today are kept free for it.', ''];
      case 'pracrev': return [`Get ready for the practical: ${s.name}`, 'Read the aim, the table and the result of each experiment in your practical list, and answer its viva questions aloud.', `#/${s.id}/practicals`];
      case 'catch': return ['Catch-up day', 'Finish any task from the past week that is not ticked. If nothing is left, do mixed practice in this week’s subjects, then rest. A day like this keeps one bad day from breaking the plan.', '#/plan'];
    }
    return [it.k, '', ''];
  }
  const KIND = { learn: 'Study day', mock: 'Mock test day', rest: 'Rest day', last: 'Last day: revise only', exam: 'Exam day', buffer: 'Catch-up day' };
  /* where each task falls in the day */
  function lay(day) {
    const c = S().plan.cfg, R = day.kind === 'exam' ? [] : sesOf(c, day.d) || [], brk = Math.max(30, (c.sit || 40) + 10);
    if (R.length) { // sessions the student really has: a task goes into the first session with room, never before an earlier task of the same chapter
      const Z = R.map(([n, a, m]) => ({ n, a, m, at: a, end: a + m, run: 0, out: [{ ses: n, a, m }] })), low = {}; let last = 0;
      day.items.forEach((it, i) => { const need = z => (z.run >= brk && it.m ? 10 : 0) + it.m, from = it.t ? low[it.t] || 0 : 0; let k = ['recall', 'sleep'].includes(it.k) ? Z.length - 1 : !it.m ? last : Z.findIndex((z, j) => j >= from && z.at + need(z) <= z.end); if (k < 0) k = Z.map((z, j) => [j < from ? -1e9 : z.end - z.at, j]).sort((a, b) => b[0] - a[0])[0][1];
        const z = Z[k]; last = k; if (it.t) low[it.t] = k; if (z.run >= brk && it.m) { z.out.push({ brk: 1, a: z.at, m: 10 }); z.at += 10; z.run = 0; } z.out.push({ it, i, a: z.at }); z.at += it.m; z.run += it.m; });
      return { out: Z.flatMap(z => z.out.length > 1 ? z.out : []), end: Math.max(...Z.map(z => z.at)), over: Z.reduce((a, z) => a + Math.max(0, z.at - z.end), 0) };
    }
    const b = day.kind === 'exam' ? null : colBlock(c, day.d), out = []; let at = startOf(c, day.d), run = 0, shown = !b;
    day.items.forEach((it, i) => {
      let br = 0; if (run >= brk && it.m) { out.push({ brk: 1, a: at, m: 10 }); at += 10; run = 0; br = 1; }
      if (!shown && it.m && at + it.m > b[0]) { if (br) { out.pop(); at -= 10; } out.push({ fix: 1, a: b[0], m: b[1] - b[0] }); shown = true; at = Math.max(at, b[1]); run = 0; } // no break just before college
      out.push({ it, i, a: at }); at += it.m; run += it.m;
    });
    if (!shown) out.push({ fix: 1, a: b[0], m: b[1] - b[0] });
    return { out, end: at };
  }
  /* task 270: a day is shown by session, and a task shows how long it needs, not the minute it must start: nobody can follow a day cut into minutes */
  function timeline(day) {
    const c = S().plan.cfg, rows = [], L = lay(day), now = day.d === X.today();
    L.out.forEach(r => {
      if (r.ses) { rows.push(`<li class="pl-ses"><span class="pl-t">${r.ses}</span><span>${clock(r.a)} to ${clock(r.a + r.m)}</span></li>`); return; }
      if (r.fix) { rows.push(`<li class="pl-brk pl-fix"><span class="pl-t">${clock(r.a)}</span><span><b>College${c.col.tr ? ' and travel' : ''} (fixed)</b>: ${clock(toMin(c.col.from))} to ${clock(toMin(c.col.to))}${c.col.tr ? `, with ${hm(c.col.tr)} of travel each way` : ''}. No study is planned here.</span></li>`); return; }
      if (r.brk) { rows.push('<li class="pl-brk"><span class="pl-t">Break</span><span>10 minutes, or a little more. Stand up and drink water.</span></li>'); return; }
      const it = r.it, i = r.i, [h, p, href] = say(it), gone = it.moved || it.skip;
      rows.push(`<li class="pl-it${it.done ? ' ok' : ''}${gone ? ' gone' : ''}"><label class="pl-box tk" data-g="d${day.d}"><input type="checkbox" data-pld="${day.d}" data-i="${i}"${it.done ? ' checked' : ''}><span class="sr">Done: ${h}</span></label><div><b>${h}</b><span class="pl-t">${it.m ? `<small>about ${hm(it.m)}</small>` : ''}</span>${it.moved ? '<small class="soft">Moved to a later day</small>' : it.skip ? '<small class="soft">Left out</small>' : ''}<details class="pl-how"><summary>How to do it</summary><p>${p}</p></details><span class="pl-go">${href ? `<a href="${href}">Open</a>` : ''}${now && it.m && !it.done && !gone && !['warm', 'recall', 'start'].includes(it.k) ? `<button type="button" class="link" data-act="pllater" data-i="${i}">Not today</button>` : ''}</span></div></li>`);
    });
    if (c.sleep && !c.rt && day.items.some(x => x.m)) { const st = startOf(c, day.d), bed = toMin(c.sleep) + (toMin(c.sleep) <= st ? 1440 : 0); if (L.end > bed) rows.push(`<li class="pl-brk pl-late"><span class="pl-t">Late</span><span>This day runs past your bedtime (${clock(bed)}). Move one task to a lighter day, or lower the hours.</span></li>`); }
    return `<ol class="pl-day">${rows.join('')}</ol>`;
  }
  const dayStudy = day => day.items.reduce((a, x) => a + x.m, 0);
  const subsOfDay = day => [...new Set(day.items.map(x => x.s || (x.t && subOf(T(x.t)).id)).filter(Boolean))].map(i => subById(i).name);

  /* ---------- the plan page ---------- */
  /* task 218: a long plan draws the timelines of the first 14 days at once; the others are drawn when a day is opened or the plan is printed */
  const fillDay = el => { const P = S().plan, d = P && P.days.find(x => x.d === +el.dataset.lz); el.removeAttribute('data-lz'); if (d) el.insertAdjacentHTML('beforeend', timeline(d)); };
  document.addEventListener('toggle', e => { const el = e.target; if (el && el.matches && el.matches('details[data-lz]') && el.open) fillDay(el); }, true);
  const fillAll = () => document.querySelectorAll('details[data-lz]').forEach(fillDay);
  addEventListener('beforeprint', fillAll); try { matchMedia('print').addEventListener('change', e => { if (e.matches) fillAll(); }); } catch (e) { }
  /* task 250: best full mock paper per subject of the plan, so board practice is part of the plan */
  const mockBox = subs => { const M = S().mocks || {}; return `<section class="pl-mk"><h2>Board practice</h2><ul>${subs.map(id => { const c = subById(id), b = M[id], k = Object.keys(M).filter(x => x.startsWith(id + '#')).length; return `<li><a href="#/${id}/mock">${c.name}</a>: ${b != null ? `best full paper <b>${b} of ${c.full}</b> (${Math.round(100 * b / c.full)} %)` : 'no full paper yet'}${k ? `, ${k} numbered ${k === 1 ? 'paper' : 'papers'} done` : ''}</li>`; }).join('')}</ul><p class="soft">Sit at least one full timed paper in each subject before the exam, then mark it with the marking points.</p></section>`; };
  /* task 270: the page opens with one thing to do now; the rest of the day, the week and the tools follow in that order */
  const why = it => { const c = S().plan.cfg, t = it.t && T(it.t); if (it.k === 'warm') return 'You are about to forget these, so they come first.'; if (it.k === 'recall') return 'Remembering without looking is what makes it stay.'; if (it.k === 'round') return 'These chapters carry fewer marks, so a short look at each is enough for now.'; if (!t) return ''; const n = (X.pastOf ? X.pastOf(t) : []).filter(x => x.bd.length).length; if (it.k === 'rev' || it.k === 'redo') return 'You studied this some days ago. Looking back now keeps it.'; if (c.weak.includes(it.t)) return 'You marked this chapter as hard, so it gets more time.'; const s = shakyIn([it.t]); if (s.length) return 'Your answers here were often wrong, so this is worth your time.'; if (n) return `${plural(n, 'question')} from this chapter came in board exams.`; const g = (c.grade || {})[subOf(t).id]; return g ? `This helps you reach ${g} in ${subOf(t).name}.` : ''; };
  const openItems = d => d.items.filter(x => x.m && !x.done && !x.skip && !x.moved);
  const nowCard = td => { if (!td) return ''; const L = lay(td).out.filter(r => r.it && r.it.m), k = L.filter(r => !r.it.skip && !r.it.moved), f = k.find(r => !r.it.done), n = k.filter(r => r.it.done).length;
    if (!k.length) return `<section class="pl-now"><p class="pl-now-t">Today</p><h2>${KIND[td.kind]}</h2><p>${say(td.items[0] || { k: 'rest' })[1]}</p></section>`;
    if (!f) return `<section class="pl-now done"><p class="pl-now-t">Today is complete</p><h2>Well done. Rest now.</h2><p>You finished all ${plural(k.length, 'task')} of today.</p></section>`;
    const [h, p, href] = say(f.it), y = why(f.it); return `<section class="pl-now"><p class="pl-now-t">${n ? `Next: task ${n + 1} of ${k.length}` : `Do this now: task 1 of ${k.length}`}</p><h2>${h}</h2><p>${p}</p>${y ? `<p class="pl-why1">Why: ${y}</p>` : ''}<div class="btns">${href ? `<a class="btn" href="${href}">Open it</a>` : ''}<button type="button" class="btn quiet" data-act="pldone" data-i="${f.i}">I have done it</button><span>about ${hm(f.it.m)}</span></div></section>`; };
  const weekStrip = (D, t0) => `<div class="pl-wk" role="group" aria-label="Choose a day">${D.filter(d => d.d >= t0).slice(0, 7).map((d, i) => { const w = new Date(d.d * 864e5).toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' }), k = d.items.filter(x => x.m && !x.skip && !x.moved), dn = k.length && k.every(x => x.done); return `<button type="button" class="k-${d.kind}" data-act="plday" data-d="${d.d}" aria-pressed="${!i}"><small>${i ? w : 'Today'}</small><b>${new Date(d.d * 864e5).getUTCDate()}</b><small>${dn ? 'done' : { exam: 'exam', rest: 'rest', mock: 'test' }[d.kind] || hm(dayStudy(d)).replace(/ min$/, 'm').replace(/ h/, 'h')}</small></button>`; }).join('')}</div>`;
  const dayView = d => `<h2>${d.d === X.today() ? 'Today' : DAY(d.d)}${d.kind === 'learn' ? '' : ': ' + KIND[d.kind].toLowerCase()}</h2><p class="soft">${dayStudy(d) ? `${hm(dayStudy(d))} of study` : 'No study'}${subsOfDay(d).length ? ': ' + subsOfDay(d).join(', ') : ''}.${d.d === X.today() ? ' Tick each task when it is done. To tick many, press a box and slide down.' : ''}</p>${timeline(d)}`;
  const progOf = D => { const all = D.flatMap(d => d.items.filter(x => x.m && !x.skip && !x.moved)), done = all.filter(x => x.done).length; return `${X.bar(all.length ? Math.round(100 * done / all.length) : 0, 'Plan done')}<p class="soft">${done} of ${all.length} tasks done.</p>`; };
  const topAgain = () => { const P = S().plan, td = P.days.find(d => d.d === X.today()), a = $('#pl-nw'), b = $('#pl-pg'); if (a) a.innerHTML = nowCard(td); if (b) b.innerHTML = progOf(P.days); };
  const box = (h, body, cls = '') => body ? `<details class="pl-mo ${cls}"><summary>${h}</summary>${body}</details>` : '';
  function page() {
    const P = S().plan, t0 = X.today(), c = P.cfg, D = P.days, upc = [c.exam, ...Object.values(c.ex || {})].filter(d => d >= t0).sort((a, b) => a - b), left = upc.length ? upc[0] - t0 : c.exam - t0, more = upc.length > 1;
    if (left < 0 || !D.length || (!left && !more)) { X.main.innerHTML = `<header class="head"><h1>My exam plan</h1></header><p>${left <= 0 ? (left === 0 ? '<b>Your exam is today.</b> Read the one-page summaries for 20 minutes at most, eat, and go early. You have prepared: trust it.' : 'Your exam date has passed. I hope it went well.') : 'There are no study days before your exam.'}</p><div class="btns"><button type="button" class="btn" data-act="plnew">Make a new plan</button><a class="btn quiet" href="#/plan/kit">Open the exam kit</a></div>`; return; }
    const td = D.find(d => d.d === t0), missed = D.filter(d => d.d < t0).flatMap(d => d.items.filter(x => !x.done && !x.skip && !x.moved && x.m && !['warm', 'recall', 'rest', 'start', 'sleep', 'catch'].includes(x.k)));
    const subs = [...new Set(c.tops.map(i => subOf(T(i)).id))], G = c.grade ? subs.map(s => `${subById(s).short || subById(s).name} ${c.grade[s] || ''}`).join(', ') : '', st = left > 0 ? strategy(c, left, { days: D, glance: P.glance || [], left: P.left }) : null;
    X.main.innerHTML = `<div class="pl" data-pl="1"><header class="head"><h1>My exam plan</h1><p class="lead"><b>${!left ? 'Your next exam is today.' : left === 1 ? `Your ${more ? 'next ' : ''}exam is tomorrow.` : `${left} days to your ${more ? 'next ' : ''}exam`}</b> (${DAY(t0 + left)}).${G ? ` Your targets: ${G}.` : ''}</p></header>
      <div id="pl-nw">${nowCard(td)}</div><div id="pl-pg">${progOf(D)}</div>
      ${missed.length ? `<div class="pl-warn" role="status"><p><b>${plural(missed.length, 'task')} from earlier days ${missed.length === 1 ? 'is' : 'are'} not ticked.</b> This happens to everyone. I can spread the work over the days you have left.</p><div class="btns"><button type="button" class="btn" data-act="plre">Fit them into the coming days</button><button type="button" class="btn quiet" data-act="pldrop">Leave them out</button></div></div>` : ''}
      ${paceBox()}${weekStrip(D, t0)}<div id="pl-dv">${td ? dayView(td) : ''}</div>${td ? feelBox(td) : ''}
      <h2>Change my plan</h2><p class="soft">Your ticks always stay.${LASTP ? ' <button type="button" class="link" data-act="plundo">Undo my last change</button>' : ''}</p><div class="pl-ed">${[['exam', 'Exam date', left > 0 ? DAY(c.exam) : 'Set a new date'], ['subs', 'Subjects', plural(subs.length, 'subject')], ['chaps', 'Chapters', `${c.tops.length} chosen, ${c.weak.length} hard`], ['day', 'My day', c.rt ? sesList(c.rt.n).map(x => x[0]).join(' and ') || 'Set your times' : `${hm(Math.round(c.hrs * 60))} a day`], ['grade', 'My grade', c.grade ? [...new Set(subs.map(s => c.grade[s]))].join(', ') : 'Choose A+ to D']].map(([k, h, p]) => `<button type="button" data-act="pledit" data-v="${k}"><b>${h}</b><small>${p}</small></button>`).join('')}</div>
      ${changeBox(left)}
      <h2>More</h2><div class="pl-ms">
      <a class="pl-mo ln" href="#/plan/kit">Exam kit: what to know by heart</a>
      ${box('All coming days', `<div class="pl-days">${D.filter(d => d.d > t0).map((d, i, _, sd = subsOfDay(d)) => `<details class="pl-d pl-${d.kind}"${i < 14 ? '' : ` data-lz="${d.d}"`}><summary><b>${DAY(d.d)}</b> <span>${KIND[d.kind]}${sd.length ? ': ' + sd.join(', ') : ''}</span> <span class="soft">${hm(dayStudy(d))}</span></summary>${i < 14 ? timeline(d) : ''}</details>`).join('')}</div>`)}
      ${D.some(d => d.d < t0) ? box('Past days', `<div class="pl-days">${D.filter(d => d.d < t0).reverse().map((d, i) => { const k = d.items.filter(x => x.m && !x.skip && !x.moved), n = k.filter(x => x.done).length; return `<details class="pl-d"${i < 14 ? '' : ` data-lz="${d.d}"`}><summary><b>${DAY(d.d)}</b> <span>${n} of ${k.length} done</span></summary>${i < 14 ? timeline(d) : ''}</details>`; }).join('')}</div>`) : ''}
      ${P.fast.length || (P.glance || []).length || P.left.length || P.over ? box('Chapters that do not get full time', `${P.fast.length ? `<p>Fast route (one-page summary, ten quiz questions, one exam question): ${P.fast.map(tt).join(', ')}.</p>` : ''}${(P.glance || []).length ? `<p>A quick look, in rounds of up to three chapters: ${P.glance.map(tt).join(', ')}.</p>` : ''}${P.left.length ? `<p>Not in the plan, because they carry the least weight: ${P.left.map(tt).join(', ')}. If you find spare time, read their one-page summaries.</p>` : ''}${P.over ? `<p>The last study day is ${hm(P.over)} over. Add study time, or choose fewer chapters, to fix it.</p>` : ''}`, 'pl-warn') : ''}
      ${st ? box(`Your strategy: ${st.h}`, stratCard(st, `${plural(left, 'day')} left`), 'pl-stb') : ''}
      ${box('How ready you are', readyBox(subs, c))}${box('Board practice papers', mockBox(subs))}
      ${box('Print, or save to my calendar', '<div class="btns"><button type="button" class="btn quiet" data-act="plprint">Print my plan (every day)</button><button type="button" class="btn quiet" data-act="plics">Save to my calendar</button></div><p class="soft" id="pl-cal" aria-live="polite">The calendar file (.ics) opens in Google Calendar, Outlook or the phone’s calendar. It stays on this device until you open it.</p>')}
      ${box('Why the plan looks like this', '<ul class="pl-why"><li>Every day starts with review: memories that are about to fade come back first.</li><li>Each chapter comes back after about 1, 3 and 7 days. Spaced reviews keep things far longer than one long session.</li><li>Questions and written answers come straight after reading. Recalling builds memory; rereading only feels good.</li><li>Your study time is never filled to the last minute. Everyone guesses too little time for their own work, so some is kept spare.</li><li>Tasks show how long they need, not the minute they start. If one runs late, just go on with the next.</li><li>Mock tests come near the end, and each is followed by fixing the mistakes. The last day has no new work.</li></ul><p class="soft">This plan is built by fixed rules from this site’s own notes and questions, not by AI.</p>')}</div>
      <p><button type="button" class="link" data-act="plreset">Delete this plan</button></p></div>`;
  }
  /* task 267: bad days are part of every plan, so each one has a button that really rebuilds the plan */
  const CHG = [['lost', 'I lost today', 'Today becomes free, and its work moves on'], ['short', 'Only 30 minutes today', 'The most useful half hour, the rest moves on'], ['more', 'One extra hour today', 'Fill it with the next tasks'], ['off3', 'Sick or away for 3 days', 'Three days off, then a new spread'], ['date', 'My exam date changed', 'Set the new date'], ['bad', 'A test went badly', 'Mark the hard chapters and get more of them']];
  const changeBox = left => left < 1 ? '' : `<details class="pl-chg"><summary>Did something change?</summary><div class="pl-cg">${CHG.filter(([k]) => left >= 2 || !['lost', 'off3'].includes(k)).filter(([k]) => left >= 5 || k !== 'off3').map(([k, h, p]) => `<button type="button" data-act="plchg" data-k="${k}"><b>${h}</b><small>${p}</small></button>`).join('')}</div></details>
      <details class="pl-bk" data-plbk><summary>Backup plans, ready if you need them</summary><div id="pl-bk"></div></details>`;
  const more = (c, m) => { if (!c.rt) return {}; const rt = JSON.parse(JSON.stringify(c.rt)), f = r => { if (!r) return; const k = ['e', 'a', 'm'].find(x => r[x][0] && sesLen(r[x]) + m >= 30 && sesLen(r[x]) + m <= 480); if (!k) return; const x = (toMin(r[k][2]) + m + 1440) % 1440; r[k][2] = `${String(Math.floor(x / 60)).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`; }; f(rt.n); f(rt.f); return { rt }; };
  const VAR = [['h-', 'If I can study only 1 hour less a day', c => c.hrs > 1 && { hrs: c.hrs - 1, hrsF: c.hrsF > 1.5 ? c.hrsF - 1 : c.hrsF, ...more(c, -75) }], ['h+', 'If I add 1 hour a day', c => c.hrs <= 12 && { hrs: c.hrs + 1, hrsF: c.hrsF ? Math.min(16, c.hrsF + 1) : 0, ...more(c, 75) }], ['m3', 'If I miss the next 3 days', (c, t0) => c.exam - t0 >= 6 && { offd: [...(c.offd || []), t0 + 1, t0 + 2, t0 + 3] }],
    ['w-', 'If the exam comes a week earlier', (c, t0) => { const all = [c.exam, ...Object.values(c.ex || {})]; return Math.min(...all.filter(d => d > t0)) - t0 >= 10 && { exam: c.exam - 7, ex: Object.fromEntries(Object.entries(c.ex || {}).map(([k, d]) => [k, d > t0 ? d - 7 : d])) }; }], ['w+', 'If the exam is moved a week later', (c, t0) => ({ exam: c.exam + 7, ex: Object.fromEntries(Object.entries(c.ex || {}).map(([k, d]) => [k, d > t0 ? d + 7 : d])) })]];
  function backups() { const t0 = X.today(), c = cfgNow(), now = tally(build({ ...c }), t0);
    return `<p class="soft">Worked out from your own plan, from today. The numbers in brackets show what would change.</p><div class="pl-bks">${VAR.map(([k, h, f]) => { const v = f(c, t0); if (!v) return ''; return `<section><h3>${h}</h3>${tallyBox(tally(build({ ...c, ...v }), t0), now)}<button type="button" class="btn quiet" data-act="plvar" data-k="${k}">Switch to this plan</button></section>`; }).join('')}</div>`; }
  document.addEventListener('toggle', e => { const d = e.target; if (d.matches && d.matches('details[data-plbk]') && d.open && !d.dataset.filled) { d.dataset.filled = 1; $('#pl-bk').innerHTML = backups(); } }, true);
  /* how ready each subject is, from the student's own lessons and answers */
  const readyBox = (subs, c) => { const hard = shakyIn(c.tops).filter(i => !c.weak.includes(i)).slice(0, 5);
    return `<section class="pl-rd"><h2>How ready you are</h2><ul>${subs.map(s => { const ts = c.tops.map(i => byId[i]).filter(t => t && subOf(t).id === s), p = Math.round(ts.reduce((a, t) => a + X.progress(t), 0) / ts.length), a = ts.flatMap(t => t.quiz.map(q => S().q[q.id]).filter(Boolean)), ok = a.filter(x => !x.wrong).length; return `<li><span>${subById(s).name}</span><span class="pl-rb"><i style="width:${p}%"></i></span><small>${p} % done${a.length ? `, ${Math.round(100 * ok / a.length)} % of answers right` : ''}</small></li>`; }).join('')}</ul>${hard.length ? `<p>Your answers show trouble in <b>${hard.map(tt).join(', ')}</b>.</p><div class="btns"><button type="button" class="btn quiet" data-act="plweak">Give these chapters more time</button></div>` : ''}</section>`; };
  function feelBox(day) {
    const ts = [...new Set(day.items.filter(x => x.t && ['read', 'test', 'exam', 'poster', 'book', 'past'].includes(x.k)).map(x => x.t))]; if (!ts.length) return '';
    const f = S().plan.feel || {};
    return `<div class="pl-feel"><h3>How sure do you feel about today’s chapters?</h3><p class="soft">Answer when you finish. “Shaky” adds an extra review session in the next study day.</p>${ts.map(id => `<div class="pl-f"><span>${tt(id)}</span><span class="chips">${['Shaky', 'Okay', 'Sure'].map((l, i) => `<button type="button" data-act="plfeel" data-t="${id}" data-n="${i}"${f[id] === i ? ' aria-pressed="true"' : ''}>${l}</button>`).join('')}</span></div>`).join('')}</div>`;
  }
  /* task 261: when the student's own answers show a different pace (3+ answers, 15 % or more away from the plan's), offer to rebuild at that pace */
  function paceBox() {
    const P = S().plan, c = P.cfg, now = c.pace || { r: 1, q: 1 }, r = paceOf(P, 'r'), q = paceOf(P, 'q'), n = (P.pace || []).length;
    const off = (a, b) => a != null && Math.abs(a - (b || 1)) / (b || 1) >= .15, say = f => f >= 1.05 ? `about ${f.toFixed(1)} times my estimate` : f <= .95 ? `about ${Math.round(f * 100)} % of my estimate` : 'about my estimate';
    if (!off(r, now.r) && !off(q, now.q)) return n ? `<p class="soft pl-pace-n">Plan times are fitted to your own pace (${n} answer${n === 1 ? '' : 's'} so far: reading ${say(now.r || 1)}, questions ${say(now.q || 1)}).</p>` : `<p class="soft pl-pace-n">Task times are first estimates. Tick a task and say how long it really took: after three answers the plan fits itself to your pace.</p>`;
    return `<div class="pl-warn pl-pace-go" role="status"><p><b>Your real times differ from the plan.</b> ${r != null ? `Reading takes you ${say(r)}. ` : ''}${q != null ? `Questions take you ${say(q)}. ` : ''}A plan that fits your pace is one you can actually finish.</p><div class="btns"><button type="button" class="btn" data-act="plpaceGo">Rebuild the plan at my pace</button></div></div>`;
  }
  function cfgNow() { // today's settings, with chapters already done getting reviews only
    const o = S().plan, t0 = X.today(), c = { ...o.cfg, part: {} }, by = {}, fin = x => x.done || x.skip;
    o.days.flatMap(d => d.items).forEach(it => { if (it.t && ['read', 'test', 'exam', 'poster', 'book', 'past'].includes(it.k)) (by[it.t] = by[it.t] || []).push(it); if (it.k === 'round') it.ts.forEach(i => (by[i] = by[i] || []).push(it)); });
    c.done = Object.keys(by).filter(id => by[id].every(fin));
    Object.keys(by).forEach(id => { if (!c.done.includes(id) && by[id].some(x => x.k === 'read') && by[id].filter(x => x.k === 'read').every(fin)) c.part[id] = 'strong'; });
    c.weak = [...new Set(c.weak.concat(Object.keys(o.feel || {}).filter(id => o.feel[id] === 0)))];
    const td = o.days.find(d => d.d === t0), kept = td ? td.items.filter(x => x.done) : []; c.used = kept.reduce((a, x) => a + x.m, 0);
    return c;
  }
  function replan(drop, ch, all) { // keeps the past, rebuilds from today; ch = settings that changed
    const o = S().plan, t0 = X.today();
    o.days.forEach(d => { if (d.d < t0) d.items.forEach(x => { if (!x.done && x.m && !x.skip && !x.moved) x[drop ? 'skip' : 'moved'] = 1; }); }); // moved work is planned again
    const td = o.days.find(d => d.d === t0), kept = td ? td.items.filter(x => x.done) : [], now = cfgNow(), P = build(all ? { ...ch, done: now.done.filter(i => ch.tops.includes(i)), part: now.part, used: now.used } : { ...now, ...ch }); delete P.cfg.used;
    if (ch && ch.exam) S().exam_on = ISO(ch.exam);
    if (P.days[0] && kept.length) P.days[0].items = kept.concat(P.days[0].items.filter(x => !((x.k === 'warm' || x.k === 'start') && kept.some(y => y.k === 'warm' || y.k === 'start'))));
    P.days = o.days.filter(d => d.d < t0).concat(P.days); P.feel = o.feel || {}; P.pace = o.pace || []; P.made = o.made; P.text = o.text; S().plan = P; X.save(); if (location.hash === '#/plan') page(); else location.hash = '#/plan';
  }

  /* ---------- a calendar file (.ics): one event per study sitting, all-day events for exams and practicals ---------- */
  function ics() {
    const P = S().plan, t0 = X.today(), pad = n => String(n).padStart(2, '0'), at = (d, m) => `${ISO(d + Math.floor(m / 1440)).replace(/-/g, '')}T${pad(Math.floor(m % 1440 / 60))}${pad(m % 60)}00`;
    const clean = x => x.replace(/<[^>]*>/g, '').replace(/[{}^_~`\\]/g, '').replace(/[;,]/g, y => '\\' + y).replace(/\n/g, ' ');
    const enc = new TextEncoder(), fold = l => { const out = []; let cur = '', n = 0; for (const ch of l) { const b = enc.encode(ch).length; if (n + b > 73) { out.push(cur); cur = ' '; n = 1; } cur += ch; n += b; } out.push(cur); return out.join('\r\n'); };
    const now = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', ev = [];
    const add = (uid, a, b, sum, desc) => ev.push(['BEGIN:VEVENT', `UID:${uid}@neb11-exam-plan`, `DTSTAMP:${now}`, ...a, ...b, `SUMMARY:${clean(sum)}`, desc ? `DESCRIPTION:${clean(desc)}` : '', 'END:VEVENT'].filter(Boolean));
    P.days.filter(d => d.d >= t0).forEach(d => {
      d.items.filter(x => x.k === 'sit' || x.k === 'prac').forEach(x => add(`${x.k}-${x.s}-${d.d}`, [`DTSTART;VALUE=DATE:${ISO(d.d).replace(/-/g, '')}`], [`DTEND;VALUE=DATE:${ISO(d.d + 1).replace(/-/g, '')}`], `${x.k === 'sit' ? 'Exam' : 'Practical exam'}: ${subById(x.s).name}`, ''));
      const segs = [[]]; lay(d).out.forEach(r => { if (r.fix || r.ses) segs.push([]); else if (r.it && r.it.m) segs[segs.length - 1].push(r); });
      segs.filter(g => g.length).forEach((g, k) => { const a = g[0].a, b = g[g.length - 1].a + g[g.length - 1].it.m; add(`study-${d.d}-${k}`, [`DTSTART:${at(d.d, a)}`], [`DTEND:${at(d.d, b)}`], `${KIND[d.kind]}${subsOfDay(d).length ? ': ' + subsOfDay(d).join(', ') : ''}`, g.map(r => say(r.it)[0]).join(' / ')); });
    });
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//NEB 11 study site//Exam plan//EN', 'CALSCALE:GREGORIAN', ...ev.flat()].concat(['END:VCALENDAR']).map(fold).join('\r\n') + '\r\n';
  }

  /* ---------- the exam kit: a small version of the site for the plan's chapters ---------- */
  function kit(sid) {
    const P = S().plan, scope = P ? P.cfg.tops : TS.map(t => t.id), subs = CO.filter(c => scope.some(i => subOf(T(i)) === c)), s = subs.find(c => c.id === sid) || subs[0];
    const ts = s.ts.filter(t => scope.includes(t.id)), rank = ts.slice().sort((a, b) => hoursOf(b) - hoursOf(a)), lab = t => { const r = rank.indexOf(t) / Math.max(1, rank.length); return r < 1 / 3 ? ['hi', 'High weight'] : r < 2 / 3 ? ['mid', 'Medium weight'] : ['lo', 'Lower weight']; };
    const weak = P ? P.cfg.weak : [], fast = P ? P.fast : [], left = P ? P.cfg.exam - X.today() : null;
    X.main.innerHTML = `<div class="pl" data-pl="1"><header class="head"><h1>Exam kit: ${s.name}</h1><p class="lead">${P && left > 0 ? `${plural(left, 'day')} to go. ` : ''}Only what you need for the exam, chapter by chapter: what to know by heart, where marks are lost, and questions in the exam pattern with marking points and model answers.</p></header>
      ${subs.length > 1 ? `<nav class="tabs" aria-label="Subjects">${subs.map(c => `<a href="#/plan/kit/${c.id}"${c === s ? ' aria-current="page"' : ''}>${c.name}</a>`).join('')}</nav>` : ''}
      <div class="btns">${s.sheet ? `<a class="btn quiet" href="#/${s.id}/formulas">${s.sheet}</a>` : ''}<a class="btn quiet" href="#/${s.id}/mock">Mock test</a>${P ? '<a class="btn quiet" href="#/plan">Back to my plan</a>' : '<a class="btn quiet" href="#/plan">Make a plan</a>'}</div>
      <p class="soft kt-pr">To print a chapter in full, open it first. Closed chapters print as a one-line list, so you can print the whole subject on about 3 pages, or just the chapters you need.</p>
      <h2>Start with these</h2><p class="soft">Chapters with the most teaching hours in the CDC curriculum. They usually carry the most marks.</p><ol class="pl-top">${rank.slice(0, 5).map(t => `<li><a href="#kt-${t.id}" data-act="plopen" data-t="${t.id}">${tt(t.id)}</a>${weak.includes(t.id) ? ' <span class="pl-tag hard">hard for you</span>' : ''}</li>`).join('')}</ol>
      <h2>All chapters</h2>${ts.map(t => { const [k, l] = lab(t); return `<details class="kt" id="kt-${t.id}" data-kt="${t.id}"><summary><b>${tt(t.id)}</b> <span class="pl-tag ${k}">${l}</span>${weak.includes(t.id) ? ' <span class="pl-tag hard">hard for you</span>' : ''}${fast.includes(t.id) ? ' <span class="pl-tag">fast route</span>' : ''}</summary><div class="kt-b"></div></details>`; }).join('')}
      <p class="soft">The questions are written for this site in the CDC model-question pattern. They are not past papers, and no one can promise which questions will come.</p></div>`;
  }
  function kitBody(t) {
    const all = t.learn.flatMap(s => s.b), of = k => all.filter(b => b[0] === k), p = X.POSTERS[t.id], quiz = t.quiz.filter(q => !q.basic).slice(0, 5);
    const keys = t.learn.flatMap(s => s.k || []);
    return `${p ? `<p class="kt-one">${math(p[1])}</p>` : ''}
      ${keys.length ? `<h3>Know by heart</h3><dl class="defs">${keys.slice(0, 10).map(k => `<div><dt>${math(k[0])}</dt><dd>${math(k[1])}</dd></div>`).join('')}</dl>` : ''}
      ${of('formula').length ? `<h3>${subOf(t).sheet || 'Patterns'}</h3>${of('formula').map(X.block).join('')}` : ''}
      ${of('key').length ? `<h3>Key ideas</h3>${of('key').map(X.block).join('')}` : ''}
      ${of('mistake').length ? `<h3>Where marks are lost</h3>${of('mistake').map(X.block).join('')}` : ''}
      ${t.exam.length ? `<h3>Questions in the exam pattern</h3><p class="soft">Write on paper first. Then open the marking points and the model answer.</p>${t.exam.map(e => X.examQ(e.id)).join('')}` : ''}
      ${quiz.length ? `<h3>Quick check</h3>${quiz.map(q => X.question(q.id)).join('')}` : ''}
      <div class="btns"><a class="btn quiet" href="${B(t.id)}notes">Full notes</a><a class="btn quiet" href="${B(t.id)}learn">Lessons</a><a class="btn quiet" href="${B(t.id)}poster">One page</a></div>`;
  }
  document.addEventListener('toggle', e => { const d = e.target; if (d.matches && d.matches('details[data-kt]') && d.open && !d.dataset.filled) { d.dataset.filled = 1; $('.kt-b', d).innerHTML = kitBody(T(d.dataset.kt)); X.pics(); } }, true);

  /* ---------- actions ---------- */
  const sw = (id, on) => { const c = W.c, ids = subById(id).ts.map(t => t.id); c.tops = c.tops.filter(i => !ids.includes(i)); ['weak', 'read'].forEach(k => { if (c[k]) c[k] = c[k].filter(i => on || !ids.includes(i)); }); if (on) { c.tops.push(...ids); if (c.read) c.read.push(...nowRead(ids).filter(i => !c.read.includes(i))); shakyIn(ids).slice(0, 5).forEach(i => { if (!c.weak.includes(i)) c.weak.push(i); }); } else { delete c.ex[id]; delete c.pr[id]; } W.keep = subsIn(); };
  const again = f => { const y = scrollY; wizard(); scrollTo(0, y); const e = $(f); if (e) e.focus({ preventScroll: true }); };
  const act = {
    pwgo(b) { W.step = b.dataset.v; W.said = []; wizard(); scrollTo(0, 0); },
    pwnext() { if (!stepOK()) return; const n = stepNo(); if (n === 4) return make(); W.step = STEPS[n + 1][0]; W.seen = Math.max(W.seen, n + 1); if (n > 0) W.said = []; wizard(); scrollTo(0, 0); },
    pwback() { W.step = STEPS[Math.max(0, stepNo() - 1)][0]; wizard(); scrollTo(0, 0); },
    pwfast() { if (stepOK()) make(); },
    pwsave() { if (!ready()) return err('Something is missing: check the exam date, the chapters and your study times.'); saveEdit(); },
    pwcancel() { W = null; page(); scrollTo(0, 0); },
    pwdays(b) { W.c.exam = X.today() + +b.dataset.v; W.c.ex = {}; $('#pw-date').value = ISO(W.c.exam); $('#pw-left').textContent = `${DAY(W.c.exam)}: ${plural(+b.dataset.v, 'day')} from today.`; $$('[data-act=pwdays]').forEach(x => x.setAttribute('aria-pressed', x === b)); showEffect(); },
    pwsub(b) { sw(b.dataset.v, !subsIn().includes(b.dataset.v)); again('[data-act=pwsub][data-v=' + b.dataset.v + ']'); },
    pwopt(b) { const v = b.dataset.v, o = v === 'biology' ? 'computer' : 'biology', on = subsIn(); if (on.includes(v) && !on.includes(o)) sw(v, 0); else { sw(o, 0); if (!on.includes(v)) sw(v, 1); } again('[data-act=pwopt][data-v=' + v + ']'); },
    pwall() { const on = subsIn(); CO.forEach(s => { if (!['biology', 'computer'].includes(s.id) && !on.includes(s.id)) sw(s.id, 1); }); again('[data-act=pwall]'); if (!on.includes('biology') && !on.includes('computer')) X.toast('Now tap Biology or Computer Science.'); },
    pwtab(b) { W.sub = b.dataset.v; again('[data-act=pwtab][data-v=' + b.dataset.v + ']'); },
    pwcol(b) { const all = $$('[data-pw=' + b.dataset.v + ']'), to = !all.every(x => x.checked); all.forEach(x => { if (x.checked !== to) { x.checked = to; x.dispatchEvent(new Event('input', { bubbles: true })); } }); },
    pwpre(b) { W.c.rt.n = JSON.parse(JSON.stringify(PRE.find(x => x[0] === b.dataset.v)[3])); again('[data-act=pwpre][data-v=' + b.dataset.v + ']'); },
    pwcol2(b) { const v = +b.dataset.v, a = W.c.colDays, j = a.indexOf(v); if (j < 0) a.push(v); else a.splice(j, 1); if (a.length === 7 || !a.length) W.c.rt.f = null; again('[data-act=pwcol2][data-v="' + v + '"]'); },
    pwspd(b) { W.c.spd = +b.dataset.v; W.c.pace = { r: W.c.spd, q: W.c.spd }; again('[data-act=pwspd][data-v="' + b.dataset.v + '"]'); },
    pwgr(b) { const k = b.dataset.k; (k === '*' ? subsIn() : [k]).forEach(s => { W.c.grade[s] = b.dataset.v; }); again('[data-act=pwgr][data-k="' + k + '"][data-v="' + b.dataset.v + '"]'); },
    pwsay() { W.text = $('#pl-say').value.trim(); if (!W.text) return err('Type a few words first.'); const r = read(W.text), c = W.c; W.said = r.said.filter(x => !/of study a day|Starting at|starting from the beginning|studied the course/.test(x)); if (r.exam > X.today()) c.exam = r.exam; if (r.tops || r.weakOnly) c.tops = (r.tops || r.weak).slice(); if (c.tops.some(i => subOf(byId[i]).id === 'biology') && c.tops.some(i => subOf(byId[i]).id === 'computer')) { c.tops = c.tops.filter(i => !['biology', 'computer'].includes(subOf(byId[i]).id)); W.said.push('Choose Biology or Computer Science below.'); }
      c.weak = r.weak.filter(i => c.tops.includes(i)); c.read = r.lv === 1 ? c.tops.slice() : null; if (r.off != null) c.off = r.off;
      if (r.hrs) { const n = rtFrom({ hrs: r.hrs, at: r.at || '06:00' }); c.rt.n = n; } else if (r.at) c.rt.n = JSON.parse(JSON.stringify(PRE.find(x => x[0] === (toMin(r.at) < 720 ? 'm' : 'e'))[3])); if (r.hrs || r.at) W.said.push('Study times: ' + sesList(c.rt.n).map(x => `${x[0].toLowerCase()} ${clock(x[1])} to ${clock(x[1] + x[2])}`).join(', '));
      if (!W.said.length) return err('I could not find a date, a subject or a chapter in that. Try the buttons instead.'); if (c.exam > X.today()) { W.step = 'subs'; W.seen = 1; } wizard(); scrollTo(0, 0); },
    plundo() { if (!LASTP) return; const [p, e] = JSON.parse(LASTP); LASTP = null; S().plan = p; S().exam_on = e; X.save(); page(); X.toast('Your earlier plan is back.'); },
    plday(b) { const d = S().plan.days.find(x => x.d === +b.dataset.d); if (!d) return; $$('[data-act=plday]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#pl-dv').innerHTML = dayView(d); },
    pldone(b) { const x = $(`#pl-dv input[data-pld="${X.today()}"][data-i="${b.dataset.i}"]`); if (x) { x.checked = true; x.dispatchEvent(new Event('input', { bubbles: true })); } else { const d = S().plan.days.find(y => y.d === X.today()); d.items[+b.dataset.i].done = 1; X.studied(); X.save(); topAgain(); } const n = $('#pl-nw'); if (n) n.scrollIntoView({ block: 'nearest' }); },
    pllater(b) { const P = S().plan, t0 = X.today(), d = P.days.find(y => y.d === t0), it = d.items[+b.dataset.i], n = P.days.filter(y => y.d > t0 && ['learn', 'buffer'].includes(y.kind)).slice(0, 5).sort((a, z) => (dayStudy(a) - a.cap) - (dayStudy(z) - z.cap))[0]; if (!n) return X.toast('There is no later study day before your exam. Do a small part of it today.'); LASTP = JSON.stringify([P, S().exam_on]); const w = n.items.findIndex(x => x.k !== 'warm' && x.k !== 'start'); n.items.splice(w < 0 ? n.items.length : w, 0, { ...it }); it.moved = 1; X.save(); const y = scrollY; page(); scrollTo(0, y); undoToast(`Moved to ${DAY(n.d)}.`); },
    plnew() { W = fresh(); wizard(); },
    pledit(b) { openEdit(b && b.dataset && b.dataset.v); },
    plpace(b) { const P = S().plan, d = P.days.find(y => y.d === +b.dataset.d), it = d && d.items[+b.dataset.i]; if (!it) return; const kd = paceKind(it.k); (P.pace = P.pace || []).push([kd, Math.round(100 * +b.dataset.r * ((P.cfg.pace || {})[kd] || 1)) / 100]); P.pace = P.pace.slice(-40); it.took = +b.dataset.r; X.save(); const box = b.closest('.pl-pace'); box.innerHTML = '<span class="soft">Noted. Thank you.</span>'; const old = $('.pl-pace-n, .pl-pace-go'); if (old) old.outerHTML = paceBox(); },
    plpaceGo() { const P = S().plan; P.cfg.pace = { r: paceOf(P, 'r') || (P.cfg.pace || {}).r || 1, q: paceOf(P, 'q') || (P.cfg.pace || {}).q || 1 }; replan(false); X.toast('<b>Plan rebuilt at your pace.</b> Task times now match how long things really take you.'); },
    plre() { replan(false); X.toast('<b>Plan updated.</b> The missed work is spread over the coming days.'); },
    pldrop() { replan(true); X.toast('Missed tasks left out. The rest of the plan is rebuilt.'); },
    plchg(b) { const k = b.dataset.k, c = S().plan.cfg, t0 = X.today(), td = S().plan.days.find(d => d.d === t0), done = td ? td.items.filter(x => x.done).reduce((a, x) => a + x.m, 0) : 0, base = td ? td.cap || Math.round(c.hrs * 60) : Math.round(c.hrs * 60);
      if (k === 'lost') { LASTP = JSON.stringify([S().plan, S().exam_on]); replan(false, { offd: [...(c.offd || []), t0] }); X.toast('<b>Today is free.</b> Its work is spread over the coming days. One lost day does not decide an exam.'); }
      if (k === 'short') { LASTP = JSON.stringify([S().plan, S().exam_on]); replan(false, { capd: { ...(c.capd || {}), [t0]: done + 30 } }); X.toast('<b>Today is now 30 minutes.</b> The rest has moved to later days.'); }
      if (k === 'more') { LASTP = JSON.stringify([S().plan, S().exam_on]); replan(false, { capd: { ...(c.capd || {}), [t0]: Math.min(960, base + 60) } }); X.toast('<b>One more hour today.</b> The coming days are a little lighter.'); }
      if (k === 'off3') { LASTP = JSON.stringify([S().plan, S().exam_on]); replan(false, { offd: [...(c.offd || []), t0, t0 + 1, t0 + 2] }); X.toast('<b>Three days off.</b> Rest first. The plan starts again after that.'); }
      if (k === 'date' || k === 'bad') openEdit(k === 'date' ? (Object.keys(c.ex || {}).length ? 'subs' : 'exam') : 'chaps');
      scrollTo(0, 0); },
    plvar(b) { const v = VAR.find(x => x[0] === b.dataset.k)[2](S().plan.cfg, X.today()); if (v) { replan(false, v); X.toast('<b>Plan switched.</b> You can change it again at any time.'); scrollTo(0, 0); } },
    plweak() { const c = S().plan.cfg; replan(false, { weak: [...new Set(c.weak.concat(shakyIn(c.tops).slice(0, 5)))] }); X.toast('<b>Done.</b> These chapters now get slower reading, all their questions and an extra review.'); },
    plreset() { LASTP = JSON.stringify([S().plan, S().exam_on]); S().plan = null; X.save(); W = fresh(); wizard(); scrollTo(0, 0); undoToast('Plan deleted. Your lesson progress stays.'); },
    plfeel(b) {
      const P = S().plan, id = b.dataset.t, n = +b.dataset.n, was = (P.feel || {})[id]; P.feel = P.feel || {}; P.feel[id] = n;
      if (n === 0 && was !== 0) { const t0 = X.today(), j = P.days.find(d => d.d > t0 && d.kind === 'learn'); if (j) { const w = j.items.findIndex(x => x.k !== 'warm' && x.k !== 'start'); j.items.splice(w < 0 ? j.items.length : w, 0, { k: 'rev', t: id, n: 0, m: 15 }); } X.toast(`An extra review of ${T(id).title} is in your next study day.`); }
      X.save(); $$(`[data-act=plfeel][data-t="${id}"]`).forEach(x => x.setAttribute('aria-pressed', x === b));
    },
    plhd() { const x = $('#pl-hd'); if (!x.value) return err('Pick a date first.'); const d = fromISO(x.value); W.c.offd = W.c.offd || []; if (!W.c.offd.includes(d)) W.c.offd.push(d); x.value = ''; $('#pl-hds').innerHTML = hdList(); err(''); showEffect(); },
    plhdx(b) { W.c.offd = (W.c.offd || []).filter(d => d !== +b.dataset.d); $('#pl-hds').innerHTML = hdList(); showEffect(); },
    plprint() { const shut = $$('.pl details:not([open])'); shut.forEach(d => { d.open = true; }); addEventListener('afterprint', () => shut.forEach(d => { d.open = false; }), { once: true }); print(); },
    plics() { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([ics()], { type: 'text/calendar' })); a.href = u; a.download = 'my-exam-plan.ics'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); $('#pl-cal').textContent = 'Saved as my-exam-plan.ics in your downloads. Open it to add the plan to your calendar.'; },
    plopen(b) { const d = $(`#kt-${b.dataset.t}`); if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }
  };
  function input(x) {
    if (x.dataset.pld) { const d = S().plan.days.find(y => y.d === +x.dataset.pld), it = d && d.items[+x.dataset.i]; if (!it) return; it.done = x.checked ? 1 : 0; x.closest('li').classList.toggle('ok', x.checked); const li = x.closest('li'), pc = li.querySelector('.pl-pace'); if (pc) pc.remove(); if (x.checked && !MANY && it.m >= 10 && it.took == null) li.querySelector('div').insertAdjacentHTML('beforeend', `<div class="pl-pace chips" role="group" aria-label="How long did it really take?"><span class="soft">How long did it really take?</span>${[['Less time', .75], ['About right', 1], ['Longer', 1.4], ['Much longer', 2]].map(([l, r]) => `<button type="button" data-act="plpace" data-d="${d.d}" data-i="${x.dataset.i}" data-r="${r}">${l}</button>`).join('')}</div>`); if (x.checked) { X.studied(); const k = d.items.filter(y => y.m), n = k.filter(y => y.done).length; if (n === k.length) X.toast('<b>Day complete.</b> Well done. Rest now.'); } X.save(); topAgain(); return; }
  }
  function route(h) {
    if (h[0] === 'kit') return kit(h[1]);
    if (!S().plan || h[0] === 'new') { if (!W || h[0] === 'new') W = fresh(); return wizard(); }
    if (h[0] === 'edit') return openEdit(h[1]);
    W = null; page();
  }
  const today = () => { const P = S().plan; if (!P) return ''; const d = P.days.find(x => x.d === X.today()); if (!d) return ''; const k = d.items.filter(x => x.m), n = k.filter(x => x.done).length; return `<b>Today in your plan:</b> ${n} of ${k.length} tasks done. <a href="#/plan">Open my plan</a>`; };
  return { strategy, tally, route, act, input, today, read, build, ics, lay, say, partMin, wizard: () => W };
};
