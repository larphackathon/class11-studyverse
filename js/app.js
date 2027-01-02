(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = window.Motion, main = $('#main'), AREA = {}, UNIT = {}, SUBOF = {}, CO = window.COURSES;
  CO.forEach(c => { c.order = []; c.areas.forEach(([a, us], i) => us.forEach(u => { AREA[u[2]] = i; UNIT[u[2]] = u; SUBOF[u[2]] = c; c.order.push(u[2]); })); if (c.chapters) { const w = c.chapters.flatMap(x => x[1]); c.order.sort((x, y) => w.indexOf(x) - w.indexOf(y)); } }); /* task 267: units stand in the order of the textbook's contents; the areas only decide the marks */
  const all = CO.flatMap(c => c.order), TS = window.TOPICS.filter(t => UNIT[t.unit]).sort((a, b) => all.indexOf(a.unit) - all.indexOf(b.unit));
  CO.forEach(c => { c.ts = TS.filter(t => SUBOF[t.unit] === c); });
  const base = t => `#/${SUBOF[t.unit].id}/${t.unit}/${t.id}/`;
  /* task 267: the groups shown on every list page: the textbook's chapters if the course names them, else the areas that share marks. m = marks line */
  const chName = (c, i) => c.plainChapters ? c.chapters[i][0] : `Chapter ${i + 1}. ${c.chapters[i][0]}`;
  const areaMark = (c, i) => c.grid ? (c.grid[i] ? c.grid[i] + ' marks' : 'practice for all areas') : '';
  const groupsOf = c => c.chapters ? c.chapters.map(([, us], i) => { const as = [...new Set(us.map(u => AREA[u]))]; return { t: chName(c, i), us: us.map(u => UNIT[u]), m: c.grid && as.length === 1 && c.grid[as[0]] ? `in ${c.areas[as[0]][0]}, ${c.grid[as[0]]} marks` : '' }; }) : c.areas.map(([a, us], i) => ({ t: a, us, m: areaMark(c, i) }));
  let T = TS[0], BASE = base(T), SUB = CO[0];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* Short maths markup used in the data files: {a//b} fraction, x^2, v_0, √{x}, and - for minus */
  const chem = s => s.replace(/([A-Za-z)\]])(\d+)/g, '$1_{$2}').replace(/\^(\d*)([+\-\u2212])/g, (m, n, k) => `^{${n}${k === '+' ? '+' : '\u2212'}}`);
  const grid = (k, x) => { const r = x.split(';').map(q => q.trim().split(/\s+/)); return `<span class="mx mx-${k}" style="--n:${r[0].length}">${r.flat().map(e => `<span>${e.replace(/^-/, '\u2212')}</span>`).join('')}</span>`; };
  /* `code` stays as typed, ~H2SO4~ is a chemical formula, [M 1 2; 3 4] a matrix and [D 1 2; 3 4] a determinant */
  /* a number and its unit stay on one line (20 °C, 0.08 mol, 16 GB): the space between them becomes a non-breaking space, in text only, never inside tags or code */
  const UNITS = /(\d) (m|s|kg|g|N|J|W|V|A|K|Pa|Hz|C|F|T|Ω|mol|L|mL|cm|mm|km|nm|μm|µm|eV|MeV|keV|kJ|kW|kV|mA|μA|µF|μF|pF|nF|mH|atm|bar|min|h|ms|°C|°|%|rad|dm|ohm|days?|years?|Mb|MB|KB|GB|kb|bits?|bytes?)(?![A-Za-z0-9])/g;
  const nbu = h => h.replace(/(^|>)([^<]+)/g, (m, a, t) => a + t.replace(UNITS, '$1\u00a0$2'));
  const math = s => String(s).split('`').map((x, i) => i % 2 ? `<code>${esc(x)}</code>` : nbu(math1(x))).join('');
  const math1 = s => {
    s = s.replace(/~([^~]+)~/g, (_, x) => chem(x)).replace(/\[([MD]) ([^\]]+)\]/g, (_, k, x) => grid(k, x));
    s = s.replace(/ - /g, ' \u2212 ').replace(/(^|[\s(=×{,≈^>±/])-(?=[\dA-Za-zα-ωΔ(√{½⅓⅔¼∫])/g, '$1\u2212');
    for (let p = ''; p !== s;) { p = s; s = s.replace(/([_^√]?)\{([^{}]*)\}/g, (m, k, x) => k === '_' ? `<sub>${x}</sub>` : k === '^' ? `<sup>${x}</sup>` : k === '√' ? `<span class="rt">√<span>${x.includes('//') ? `<span class="fr"><span>${x.split('//')[0]}</span><span>${x.split('//')[1]}</span></span>` : x}</span></span>` : x.includes('//') ? `<span class="fr"><span>${x.split('//')[0]}</span><span>${x.split('//')[1]}</span></span>` : x); }
    return s.replace(/_([A-Za-z0-9α-ω])/g, '<sub>$1</sub>').replace(/\^(\u2212?\d+|[A-Za-zα-ω+])/g, '<sup>$1</sup>').replace(/(\d) (m|s|N|J|W|K|V|A|C|kg|cm|mm|km|Hz|Pa|MeV|eV|g)(?![A-Za-z])/g, '$1\u00a0$2').replace(/⦃/g, '{').replace(/⦄/g, '}');
  };
  const term = s => math(s).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, k, t) => `<button type="button" class="term" data-term="${k}">${t || k}</button>`);
  const Q = Object.fromEntries(TS.flatMap(t => t.quiz).map(q => [q.id, q])), C = Object.fromEntries(TS.flatMap(t => t.cards).map(c => [c[0], c])), E = Object.fromEntries(TS.flatMap(t => t.exam).map(e => [e.id, e]));

  /* ---------- homework booklet: questions in booklet order, each with a written answer ---------- */
  const BK = window.BOOKS || {}, BQ = [], BQID = {};
  /* booklet files load just after the first screen (see the end of this file); bkWait is true until they arrive */
  let bkWait = !!document.querySelector('script[data-later]');
  const ingest = () => Object.values(BK).forEach(b => { if (b.done) return; b.done = 1; b.ch.forEach(ch => { ch.b = b; ch.qs.forEach(q => { q.ch = ch; q.b = b; q.u = q.u || ch.u; if (!q.t) q.t = (TS.find(t => t.unit === q.u) || {}).id; q.i = BQ.length; BQ.push(q); BQID[q.id] = q; }); }); }); ingest();
  const bqOf = t => BQ.filter(q => q.t === t.id);
  /* the lesson part of the question's own topic that best matches it: question words (with its group stem), then answer words at a third of the weight, each weighted by how rare it is across all lessons. Only a clear winner (score 8 or more, 1.35 times the next part) is named (hand check of 40 random matches: 39 right, the miss an e-long essay prompt); otherwise the link opens the topic's lessons. */
  let BQW = null;
  /* English words of 4+ letters (plural endings dropped), and Devanagari words with their common endings (हरू, को, ले, मा, लाई …) dropped, so नाटकको and नाटक count as one word */
  const NE_END = /(हरूलाई|हरूको|हरूका|हरूले|हरूमा|हरूबाट|हरू|लाई|बाट|देखि|सम्म|भन्दा|मा|को|का|की|ले|ा|ी)$/, NE_STOP = new Set('के हो छ छन् र वा पनि यो त्यो यस त्यस कुन कुनै कति कसरी किन कहाँ कसको गर्नुहोस् लेख्नुहोस् दिनुहोस् भन्नुहोस् भनेको भने हुन्छ हुन्छन् गर्छ गर्छन् थियो थिए एक दुई तल माथि दिइएको उत्तर प्रश्न अनुसार सही गलत छान्नुहोस्'.split(' '));
  const bqWords = s => { const t = String(s || '').toLowerCase().replace(/\[\[[^|\]]*\|([^\]]*)\]\]/g, '$1').replace(/<[^>]+>/g, ' ');
    return [...(t.match(/[a-z]{4,}/g) || []).map(w => w.replace(/ies$/, 'y').replace(/(es|s)$/, '')), ...(t.match(/[\u0900-\u0963\u0966-\u097f]+/g) || []).filter(w => !NE_STOP.has(w)).map(w => w.length > 4 ? w.replace(NE_END, '') : w).filter(w => w.length >= 3 && !NE_STOP.has(w))]; };
  const bqInit = () => { if (!BQW) { const stop = new Set('what which with that this from have does write explain define state give their they them your about following short note find show reason when where there these those also than then into more most such each other used using difference between differentiate mean meant term terms example examples briefly discuss describe name list very only some many will would could should answer question'.split(' ').map(w => w.replace(/(es|s)$/, ''))), ls = TS.flatMap(t => t.learn.map(l => { const n = {}; bqWords(JSON.stringify([l.h, l.d, l.k, l.b])).forEach(w => { n[w] = (n[w] || 0) + 1; }); return { t, l, n, w: new Set(Object.keys(n)), hw: new Set(bqWords(JSON.stringify([l.h, l.d]))), kw: new Set(bqWords(JSON.stringify(l.k.map(k => k[0])))) }; })), df = {}; ls.forEach(x => x.w.forEach(w => { df[w] = (df[w] || 0) + 1; })); BQW = { stop, ls, idf: w => df[w] ? Math.log(ls.length / df[w]) : 0 }; } };
  const bqLesson = q => { if (q.L !== undefined) return q.L; if (q.t === 'e-long') return (q.L = null); /* free essay prompts: no one lesson part teaches the answer, so they keep the topic link */
    bqInit(); return (q.L = partFor(q.t, q.q + ' ' + (q.st || ''), JSON.stringify(q.a || ''))); };
  const partFor = (tid, qt, at) => { bqInit();
    const { stop, ls, idf } = BQW, qw = [...new Set(bqWords(qt))].filter(w => !stop.has(w)), aw = [...new Set(bqWords(at))].filter(w => !stop.has(w) && !qw.includes(w));
    /* task 266: a word in the part's heading or word list, or used often in it, counts more, so long chapters still give a clear winner */
    const val = (x, w) => x.w.has(w) ? idf(w) * (1 + (x.hw.has(w) ? 1 : 0) + (x.kw.has(w) ? 1 : 0) + .5 * Math.min(3, Math.log(x.n[w]))) : 0;
    const c = ls.filter(x => x.t.id === tid).map(x => ({ l: x.l, sc: qw.reduce((s, w) => s + val(x, w), 0) + .3 * aw.reduce((s, w) => s + val(x, w), 0) })).sort((a, b) => b.sc - a.sc);
    return c[0] && c[0].sc >= 8 && (!c[1] || c[0].sc >= 1.35 * c[1].sc) ? c[0].l : null; };
  /* the lesson part for a quiz question or card (mistake notebook): the part whose check block asks it, the part whose words-to-know list gave the card, or else the best-matching part as for booklet questions */
  const QL = {}, qLesson = id => { if (id in QL) return QL[id]; const t = QT[id]; let L = (t && (window.QLINK || {})[id] && t.learn.find(l => l.id === QLINK[id])) || null; if (t && !L) { const k = /-k(\d+)$/.exec(id), x = /-x([a-z][a-z0-9]*)-\d+$/i.exec(id); if (k) { const n = +k[1]; L = t.learn.find(l => l.k0 != null && n >= l.k0 && n < l.k0 + l.k.length) || null; } else if (x && C[id]) L = t.learn.find(l => l.id === x[1]) || null;
    if (!L) L = t.learn.find(l => l.b.some(b => b[0] === 'check' && b[1] === id)) || null; if (!L) { const q = Q[id]; L = q ? partFor(t.id, q.q, q.o[q.a].join(' ')) : C[id] ? partFor(t.id, C[id][1], C[id][2]) : null; } } return (QL[id] = L); };

  /* ---------- saved progress (stays on this device) ---------- */
  const KEY = 'neb11.v1', blank = () => ({ pts: 0, days: [], q: {}, read: {}, exam: {}, saved: [], fixed: 0, week: {}, mock: 0, mocks: {}, goals: {}, at: {}, exam_on: '', plan: null, mk: {}, tc: {}, tca: {}, ssh: [], al: {}, labs: {}, bkAt: 0, ta: {}, tad: {}, fs: { days: [], f: {}, subs: null }, sp: { todo: [], notes: [], check: {}, week: {} }, nm: {}, co: {}, df: {}, pq: {}, xf: {}, foc: {}, cp: {}, tk: {}, tko: {} });
  let S = blank(), canSave = true;
  /* task 251: a damaged save is kept (neb11.v1.broken) and the last good copy (neb11.v1.good, refreshed about once a day) is used instead, so progress is never silently lost */
  const GOOD = KEY + '.good', readObj = t => { const o = JSON.parse(t); if (!o || typeof o !== 'object' || Array.isArray(o)) throw Error('not saved progress'); return o; };
  let RECOVERED = '';
  { let raw = null; try { raw = localStorage.getItem(KEY); } catch (e) { }
    if (raw) { try { S = Object.assign(blank(), readObj(raw)); try { if (Date.now() - (+localStorage.getItem(GOOD + 'At') || 0) > 20 * 36e5) { localStorage.setItem(GOOD, raw); localStorage.setItem(GOOD + 'At', String(Date.now())); } } catch (e) { } }
      catch (e) { try { localStorage.setItem(KEY + '.broken', raw); } catch (er) { }
        try { S = Object.assign(blank(), readObj(localStorage.getItem(GOOD))); RECOVERED = 'copy'; } catch (er) { S = blank(); RECOVERED = 'blank'; } } } }
  /* parts added in later versions (notebook, formula streak, sessions, answer log, teacher answers, practicals) may be missing or broken in old data or a saved copy:
     each is replaced by an empty one, and the machine-made lists are trimmed so the saved data cannot grow without end (task 186) */
  const fixState = S => { const obj = x => x && typeof x === 'object' && !Array.isArray(x);
    ['mk', 'tc', 'tca', 'al', 'labs', 'q', 'read', 'exam', 'week', 'mocks', 'goals', 'at', 'nm', 'xf', 'co', 'df', 'pq', 'foc', 'cp', 'tk', 'tko'].forEach(k => { if (!obj(S[k])) S[k] = {}; });
    if (!Array.isArray(S.days)) S.days = []; if (!Array.isArray(S.saved)) S.saved = [];
    if (!obj(S.sp) || !Array.isArray(S.sp.todo) || !Array.isArray(S.sp.notes)) S.sp = { todo: [], notes: [], check: {}, week: {} };
    if (!obj(S.sp.check)) S.sp.check = {}; if (!obj(S.sp.week)) S.sp.week = {};
    if (!obj(S.fs) || !Array.isArray(S.fs.days) || !obj(S.fs.f)) S.fs = { days: [], f: {}, subs: null };
    /* a saved study plan in an unusable shape (e.g. from an older version) is dropped, so it cannot stop the site loading */
    if (S.plan !== null && !(obj(S.plan) && obj(S.plan.cfg) && Array.isArray(S.plan.days) && Array.isArray(S.plan.cfg.tops))) S.plan = null;
    S.ssh = Array.isArray(S.ssh) ? S.ssh.filter(x => obj(x) && Number.isFinite(x.d) && Number.isFinite(x.min)).slice(-30) : [];
    Object.keys(S.al).forEach(k => { const v = S.al[k]; if (!(Array.isArray(v) && Number.isFinite(v[0]) && Number.isFinite(v[1]))) delete S.al[k]; });
    const al = Object.keys(S.al).map(Number).sort((a, b) => b - a); al.slice(61).forEach(k => delete S.al[k]);
    Object.keys(S.tca).forEach(k => { if (typeof S.tca[k] !== 'string') delete S.tca[k]; else S.tca[k] = S.tca[k].slice(0, 2000); });
    Object.keys(S.cp).forEach(k => { const v = S.cp[k]; if (!(Array.isArray(v) && Number.isFinite(v[0]) && Number.isFinite(v[1]))) delete S.cp[k]; });
    Object.keys(S.tko).forEach(k => { if (typeof S.tko[k] !== 'string') delete S.tko[k]; else S.tko[k] = S.tko[k].slice(0, 400); });
    Object.keys(S.foc).forEach(k => { if (!/^\d+$/.test(k) || !Number.isFinite(S.foc[k])) delete S.foc[k]; });
    Object.keys(S.q).forEach(k => { if (!obj(S.q[k]) || !Number.isFinite(S.q[k].due)) delete S.q[k]; });
    if (S.ss != null && !(obj(S.ss) && Array.isArray(S.ss.steps))) S.ss = null;
    /* task 212: a saved session with a broken step, or a non-text exam date, used to crash pages on load */
    if (S.ss) { const ks = ['rev', 'weak', 'mist', 'exam', 'fs', 'les']; if (!S.ss.steps.every(x => obj(x) && ks.includes(x.k)) || !Number.isFinite(S.ss.d)) S.ss = null; else { if (!Number.isInteger(S.ss.cur) || S.ss.cur < -1 || S.ss.cur >= S.ss.steps.length) S.ss.cur = -1; ['a', 'ok', 'at'].forEach(k => { if (!Number.isFinite(S.ss[k])) S.ss[k] = 0; }); } }
    if (typeof S.exam_on !== 'string' || !/^(\d{4}-\d\d-\d\d)?$/.test(S.exam_on)) S.exam_on = '';
    if (![15, 30, 45].includes(S.ssLen)) delete S.ssLen; if (!Number.isFinite(S.bkAt)) S.bkAt = 0;
    /* task 205: answers per topic [answered, right]: whole numbers, right never more than answered */
    if (!obj(S.ta)) S.ta = {}; const pair = v => Array.isArray(v) && v.length === 2 && v.every(n => Number.isInteger(n) && n >= 0) && v[1] <= v[0]; for (const k of Object.keys(S.ta)) if (!pair(S.ta[k])) delete S.ta[k];
    /* task 211: the same tally per day, kept for 14 days, for My week */
    if (!obj(S.tad)) S.tad = {}; const nowD = (x => Math.floor((x.getTime() - x.getTimezoneOffset() * 6e4) / 864e5))(new Date()); /* same as today(), which is defined further down */ for (const k of Object.keys(S.tad)) { const dd = S.tad[k]; if (!/^\d+$/.test(k) || +k < nowD - 13 || +k > nowD || !obj(dd)) { delete S.tad[k]; continue; } for (const t of Object.keys(dd)) if (!pair(dd[t])) delete dd[t]; }
    return S; };
  fixState(S);
  const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); };
  let warned = false;
  const SYNC = window.Sync({ key: KEY, damaged: RECOVERED, blank, fix: fixState, get: () => S, esc: x => esc(x), set: (n, quiet) => { S = n; if (S.last && !TS.some(t => t.id === S.last)) delete S.last; if (quiet) return; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } head(); }, redraw: () => { if (/^(#\/?|#\/(progress|plan|week|streak|mistakes))?$/.test(location.hash)) route(); } });
  /* if the browser refuses to save (storage full or blocked), say so once, plainly; the copy saved before stays safe, and saving starts again by itself when space is free */
  const save = () => { const txt = JSON.stringify(S); try { try { localStorage.setItem(KEY, txt); } catch (e) { /* full: the spare copies go first, then try once more */ [GOOD, GOOD + 'At', KEY + '.broken'].forEach(k => { try { localStorage.removeItem(k); } catch (er) { } }); localStorage.setItem(KEY, txt); } canSave = true; warned = false; } catch (e) { canSave = false; if (!warned && $('#toast')) { warned = true; setTimeout(() => toast('<b>Progress could not be saved.</b> This browser\'s storage is full or blocked. Your earlier progress is safe. Open <a href="#/progress">Me</a> and save a copy now.'), 1600); } } head(); SYNC.touch(); };
  const studied = () => { const t = today(); if (!S.days.includes(t)) S.days.push(t); };
  const streak = () => { // one missed day does not break it
    const d = [...S.days].sort((a, b) => b - a); if (!d.length || today() - d[0] > 2) return 0;
    let n = 1; while (n < d.length && d[n - 1] - d[n] <= 2) n++; return n;
  };
  const GAPS = [1, 3, 7, 16, 35, 80];
  function record(id, ok, scored, pick) {
    const t = today(), old = S.q[id], e = old || { step: 0, due: t }; let gain = 0;
    if (ssOn() && S.ss.cur >= 0) { const x = S.ss.steps[S.ss.cur]; if (x && 'got' in x) x.got++; S.ss.a++; if (ok) S.ss.ok++; S.ss.last = Date.now(); } /* Study now counts the answers given during its steps */
    alLog(ok);
    { const tp = QT[id]; if (tp) { const a = S.ta[tp.id] || [0, 0]; a[0]++; if (ok) a[1]++; S.ta[tp.id] = a; const dd = S.tad[t] = S.tad[t] || {}, b = dd[tp.id] || [0, 0]; b[0]++; if (ok) b[1]++; dd[tp.id] = b; for (const k of Object.keys(S.tad)) if (+k < t - 13) delete S.tad[k]; } } /* task 205: share of right answers per topic */
    /* notebook entry: [times wrong, last day wrong, option picked last time (-1 if not known), day it was fixed (0 = not yet)] */
    const m = S.mk[id]; if (!ok) S.mk[id] = [(m ? m[0] : 0) + 1, t, pick == null ? -1 : pick, 0]; else if (m && !m[3]) m[3] = t;
    if (ok) {
      if (!old) gain = 10; else if (e.wrong || e.due <= t) gain = 5;
      if (!old || e.wrong || e.due <= t) { e.step = Math.min(e.step + 1, GAPS.length); e.due = t + GAPS[e.step - 1]; }
      if (e.wrong) { e.wrong = false; S.fixed++; }
    } else { e.wrong = true; e.step = 0; e.due = t + 1; } delete e.guess;
    S.q[id] = e; if (!scored) gain = 0; addPoints(gain); studied(); save(); return gain;
  }
  function addPoints(n) { S.pts += n; const wk = Math.floor((today() + 3) / 7); S.week[wk] = (S.week[wk] || 0) + n; }
  const exists = id => Q[id] || C[id] || (id.startsWith('bk:') && BQID[id.slice(3)]); /* task 183: booklet questions marked "Review again" join the review */
  const mistakes = () => Object.keys(S.q).filter(id => exists(id) && S.q[id].wrong);
  const due = () => Object.keys(S.q).filter(id => exists(id) && (S.q[id].wrong || S.q[id].due <= today()));
  const level = () => Math.floor(S.pts / 100) + 1;
  const head = () => { $('#pts').innerHTML = `<b>${S.pts}</b> points`; };
  const rk = (t, s) => t.id === 'motion-graphs' ? s : t.id + '/' + s;
  const progress = (t = T) => Math.round(100 * (t.learn.filter(s => S.read[rk(t, s.id)]).length + t.quiz.filter(q => S.q[q.id] && !S.q[q.id].wrong).length) / (t.learn.length + t.quiz.length));
  const kept = id => S.q[id] && !S.q[id].wrong && S.q[id].step >= 2;
  const recallOf = ts => { const ids = ts.flatMap(t => t.quiz.map(q => q.id)); return ids.length ? Math.round(100 * ids.filter(kept).length / ids.length) : 0; };
  const unitProgress = u => { const ts = TS.filter(t => t.unit === u); return ts.length ? Math.round(ts.reduce((s, t) => s + progress(t), 0) / ts.length) : 0; };
  const courseProgress = c => Math.round(c.ts.reduce((s, t) => s + progress(t), 0) / c.ts.length);

  /* ---------- doubt search: forgives spelling and Romanized Nepali ---------- */
  const STOP = new Set('the a an is are of in on to and or do does i it its be this that what why how when my me for with if from can you ko ma ho ke ki kina ra cha chha hunchha huncha garne le lai yo tyo kasto hola pani vane bhane between difference differences which there about meaning means mean kasari bujhena bujhina farak hunxa garnu garera bhanne bhaneko k ta ni please tell me explain के हो कति किन कसरी भनेको भन्नाले भन्ने र को का की मा ले लाई छ छन् हुन्छ हुन्छन् गर्ने कुन यो त्यो पनि फरक'.split(' '));
  const SAME = { bal: 'force', taap: 'heat', tap: 'heat', tapakram: 'temperature', tapkram: 'temperature', bidyut: 'electric', bidhyut: 'electric', dabab: 'pressure', ghanatwa: 'density', ghanatva: 'density', shakti: 'power', pinda: 'mass', prakash: 'light', parabartan: 'reflection', paravartan: 'reflection', apabartan: 'refraction', apavartan: 'refraction', tatwa: 'element', tatva: 'element', yaugik: 'compound', yougik: 'compound', mishran: 'mixture', amla: 'acid', kshar: 'alkali', chhar: 'alkali', sutra: 'formula', dhara: 'current', lavan: 'salt', anu: 'molecule', paramanu: 'atom', paramaanu: 'atom', utak: 'tissue', birua: 'plant', sanbeg: 'momentum', sambeg: 'momentum', gharshan: 'friction', gharsan: 'friction', aina: 'mirror', kosh: 'cell', kosha: 'cell', bibhajan: 'division', vibhajan: 'division', gurutwakarshan: 'gravitation', gurutvakarshan: 'gravitation', urja: 'energy', sanrakshan: 'conservation', niyam: 'law', 'संधि': 'सन्धि', dincha: 'give', dinchha: 'give', slop: 'slope', gradiant: 'gradient', dhalan: 'slope', dhalaan: 'slope', beg: 'velocity', bega: 'velocity', prabeg: 'acceleration', pravega: 'acceleration', bisthapan: 'displacement', visthapan: 'displacement', duri: 'distance', doori: 'distance', samaya: 'time', vt: 'v-t', st: 's-t', minus: 'negative', decelerate: 'deceleration', flat: 'horizontal', h2so4: 'sulphuric', hno3: 'nitric', hcl: 'hydrochloric', nh3: 'ammonia', h2o: 'water', sulfuric: 'sulphuric', sulfur: 'sulphur', sulfate: 'sulphate', aluminum: 'aluminium', fiber: 'fibre', vapor: 'vapour', color: 'colour' };
  /* symbols students type or the notes use: H₂SO₄ = H2SO4, mc² = mc2, ΔH = delta H, α = alpha, Ω = ohm */
  const GREEK = { α: 'alpha', β: 'beta', γ: 'gamma', δ: 'delta', ε: 'epsilon', θ: 'theta', λ: 'lambda', μ: 'mu', µ: 'mu', π: 'pi', ρ: 'rho', σ: 'sigma', τ: 'tau', φ: 'phi', ω: 'omega', η: 'eta', χ: 'chi', ψ: 'psi', ν: 'nu' }, SUBS = '₀₁₂₃₄₅₆₇₈₉', SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const symbols = s => String(s).replace(/Ω/g, ' ohm omega ').replace(/\+\+/g, ' increment ').replace(/\$/g, ' dollar ').replace(/[₀-₉]/g, d => SUBS.indexOf(d)).replace(/[⁰¹²³⁴-⁹]/g, d => SUPS.indexOf(d)).replace(/[⁺⁻]/g, '').toLowerCase().replace(/[α-ωµ]/g, g => GREEK[g] ? ' ' + GREEK[g] + ' ' : ' ');
  const words = s => symbols(s).normalize('NFC').replace(/[a-z]['’]s\b/g, m => m[0]).replace(/s['’](?=\s|$)/g, 's').replace(/[^a-z0-9\u0900-\u097F/\-. ]+/g, ' ').replace(/[\u0964\u0965]/g, ' ').split(/\s+/).map(w => w.replace(/^[-.]+|[-.]+$/g, '')).filter(w => w && !STOP.has(w)).map(w => SAME[w] || w.replace(/isation(s?)$/, 'ization$1').replace(/our$/, 'or'));
  const TRI = new Map(), tri = w => { let o = TRI.get(w); if (o) return o; const p = `^${w}$`; o = new Set(); for (let i = 0; i < p.length - 1; i++) o.add(p.slice(i, i + 2)); TRI.set(w, o); return o; };
  const near = (a, b) => {
    if (a === b) return 1; if (a.length > 3 && b.length > 3 && ((b.startsWith(a) && (a.length >= 5 || b.length <= a.length + 2)) || (a.startsWith(b) && b.length >= .6 * a.length))) return .85;
    if (a.length < 4 || b.length < 4) return 0;
    const x = tri(a), y = tri(b); let n = 0; x.forEach(g => y.has(g) && n++); const s = 2 * n / (x.size + y.size); return s > .5 ? s * .9 : 0;
  };
  /* the doubt word index is built the first time someone searches, not at start-up: it took about 0.3 s of the first load on a slow phone (task 171) */
  const DB = TS.flatMap(t => t.doubts.map(d => ({ ...d, t }))); let bag = null; const rarity = {};
  const bagInit = () => { if (bag) return; bag = DB.map(d => [...new Set(words(d.q + ' ' + d.k))]); bag.forEach(b => b.forEach(w => rarity[w] = (rarity[w] || 0) + 1)); };
  const here = r => (topicOpen && DB[r.i].t === T ? .6 : 0) + (inSub && SUBOF[DB[r.i].t.unit] === SUB ? .5 : 0); // prefers the chapter and subject that are open
  let topicOpen = false, inSub = false;
  /* a formula typed in a question also searches for its name: "v² = u² + 2as" adds "equations of motion" */
  const FORMULAS = [
    [/^v2=u2\+2as$|^v=u\+at$|^s=ut\+(1\/2|½)at2$|^s=\(u\+v\)t\/2$/, 'equations of motion'], [/^f=ma$/, 'newton second law force acceleration'], [/^p=mv$/, 'momentum'],
    [/^(ke|k|e)=(1\/2|½)mv2$/, 'kinetic energy'], [/^(pe|u|e)=mgh$/, 'potential energy'], [/^w=fs(cos(theta)?)?$|^w=f\.s$/, 'work done'], [/^p=w\/t$|^p=fv$/, 'power'],
    [/^f=gm1m2\/r2$|^f=gmm\/r2$/, 'newton law of gravitation'], [/^g=gm\/r2$/, 'acceleration due to gravity'], [/^ve=(√|sqrt)?\(?2gr\)?$|^v=(√|sqrt)?\(?2gr\)?$/, 'escape velocity'],
    [/^f=kx$|^f=-kx$/, 'hooke law spring'], [/^y=fl\/ax$|^y=stress\/strain$/, 'young modulus'], [/^pv=nrt$|^pv=rt$/, 'ideal gas equation'], [/^pv=k$|^p1v1=p2v2$/, 'boyle law'],
    [/^q=mc(deltatheta|deltat|dt|dθ)$|^q=mc\(?t2-t1\)?$/, 'specific heat capacity'], [/^q=ml$/, 'latent heat'], [/^v=ir$|^i=v\/r$|^r=v\/i$/, 'ohm law'], [/^r=(rho|ρ)l\/a$/, 'resistivity'],
    [/^p=vi$|^p=i2r$|^p=v2\/r$/, 'electric power'], [/^c=q\/v$|^q=cv$/, 'capacitance'], [/^f=kq1q2\/r2$|^f=q1q2\/4(pi|π)(epsilon|ε)0?r2$/, 'coulomb law'],
    [/^e=f\/q$/, 'electric field intensity'], [/^n=c\/v$|^n=sini\/sinr$|^n1sin(theta)?1=n2sin(theta)?2$/, 'refractive index snell law'], [/^1\/f=1\/u\+1\/v$|^1\/f=1\/v-1\/u$|^1\/f=1\/v\+1\/u$/, 'lens mirror formula'],
    [/^p=1\/f$/, 'power of lens'], [/^e=h(f|nu)$|^e=hc\/lambda$/, 'photon energy planck'], [/^e=mc2$/, 'mass energy equivalence'], [/^ph=-log\[?h\+?\]?$/, 'ph'],
    [/^n=m\/m$|^moles=mass\/molarmass$/, 'number of moles'], [/^m=n\/v$|^molarity=moles\/volume$/, 'molarity'], [/^a2\+b2=c2$/, 'pythagoras'], [/^x=\(-b(±|\+-)(√|sqrt)\(?b2-4ac\)?\)\/2a$/, 'quadratic formula roots']
  ];
  const formulaWords = t => { const f = symbols(t).replace(/[−–]/g, '-').replace(/\s+/g, '').replace(/×|\*/g, ''); for (const [rx, w] of FORMULAS) if (rx.test(f)) return ' ' + w; return ''; };
  let NEP = null;
  const nepWords = (t, used) => {
    if (!/[\u0900-\u097F]/.test(t)) return '';
    if (!NEP) { /* a glossary term that is also a word in the Nepali course (प्रत्यय, अक्ष, लम्ब …) is left alone, so Nepali grammar questions stay in Nepali */
      const nw = DB.filter(d => d.t.sub === 'nepali').flatMap(d => (d.q + ' ' + d.k).split(/[\s\u0964?,.!]+/));
      NEP = Object.keys(window.GLOSSARY || {}).flatMap(k => String(GLOSSARY[k][0]).split(/[()\/,;]/).map(x => x.trim()).filter(x => /[\u0900-\u097F]/.test(x) && !nw.some(w => w.startsWith(x) && w.length <= x.length + 4)).map(x => [x, k.split(':').pop()])).sort((a, b) => b[0].length - a[0].length); }
    const ws = t.split(/[\s\u0964?,.!]+/), tn = ws.join(' '); let out = ''; /* phrases are matched on the text with punctuation and extra spaces taken out */
    const took = new Set(); /* longest terms first, and each word of the question is claimed once: गतिरोध is deadlock, not also गति (motion) */
    for (const [v, e] of NEP) { const hit = v.includes(' ') ? (tn.includes(v) ? v : null) : ws.find(w => !took.has(w) && w.startsWith(v) && w.length <= v.length + 4); if (hit) { out += ' ' + e; if (used) used.push(hit); if (!v.includes(' ')) took.add(hit); } }
    return out;
  };
  /* a Nepali science word with a glossary meaning (समस्थानिक) is searched as its English key (isotopes); the Nepali word itself is taken out, since no English doubt or lesson contains it and it would count as a word that matched nothing */
  const nepSwap = text => { const used = [], en = nepWords(text, used); if (!used.length) return text + formulaWords(text) + en; let t = text.split(/[\s\u0964?,.!]+/).join(' '); /* the same clean-up nepWords uses, so a phrase is removed from messy text too */ used.sort((a, b) => b.length - a.length).forEach(u => { t = t.split(u).join(' '); }); return t + formulaWords(text) + en; };
  function findDoubts(text) {
    text = nepSwap(text);
    const q = [...new Set(words(text))]; if (!q.length) return []; bagInit();
    /* "difference" and "farak" are stop words, so "difference between G and g" ties with any doubt about g: prefer the doubts that are themselves about a difference */
    const askVs = /\b(differen\w*|farak|vs|versus|compare)\b|फरक/i.test(text), vs = r => askVs && /\b(differen\w*|farak)\b|फरक/i.test(DB[r.i].q + ' ' + DB[r.i].k) ? .4 : 0;
    return bag.map((b, i) => {
      let got = 0, all = 0, hits = 0;
      q.forEach(w => { let best = 0, r = 1; b.forEach(x => { const n = near(w, x); if (n > best) { best = n; r = rarity[x]; } }); const wt = Math.log(1 + DB.length / r); all += best ? wt : 2; got += best * wt; if (best > .6) hits++; });
      return { i, score: got / all * Math.min(1, .55 + .15 * q.length), got, hits };
    }).filter(r => r.score > .28 && r.hits >= Math.min(2, q.length)) /* a doubt that shares only one word with a longer question is noise ("sky blue" is not about blue-green algae) */.sort((a, b) => b.score * 3 + b.got + here(b) + vs(b) - a.score * 3 - a.got - here(a) - vs(a)).slice(0, 5);
  }

  /* word index of the booklet, so a search compares each different word once instead of every question's words */
  const bqLen = [], VOC = new Map();
  const vocFrom = from => { for (let i = from; i < BQ.length; i++) { const q = BQ[i], w = [...new Set(words(q.q + ' ' + (q.st || '') + ' ' + (q.k || '') + ' ' + q.ch.name))]; bqLen[i] = w.length; w.forEach(x => { if (!VOC.has(x)) VOC.set(x, []); VOC.get(x).push(i); }); } }; vocFrom(0);
  const BOOKSTOP = /^(booklet|question|questions|answer|chapter|unit|ch|no|number|physics|chemistry|biology|computer|english|nepali|maths|math|explain|write|define|state|q|qn)$/;
  function findBook(text) {
    text = nepSwap(text);
    const q = [...new Set(words(text))].filter(w => !BOOKSTOP.test(w)); if (!q.length) return [];
    const got = new Float64Array(BQ.length), seen = new Uint8Array(BQ.length); let all = 0;
    q.forEach(w => {
      const best = new Map();
      let topW = 0, topN = 1;
      VOC.forEach((list, x) => { const n = near(w, x); if (n) { const wt = n * Math.log(1 + BQ.length / list.length); if (wt > topW) { topW = wt; topN = n; } list.forEach(i => { if (!(best.get(i) >= wt)) best.set(i, wt); }); } });
      /* measure against what an exact match would have scored: a word that only looks like something ("osmosis" ~ "basis") must not count as a full hit */
      const ideal = VOC.has(w) ? Math.log(1 + BQ.length / VOC.get(w).length) : topW / topN; all += topW ? ideal : 2;
      best.forEach((v, i) => { got[i] += Math.min(v, ideal); seen[i] = 1; });
    });
    const out = []; for (let i = 0; i < BQ.length; i++) if (seen[i]) { const base = got[i] / all * Math.min(1, .55 + .15 * q.length), sc = base + (inSub ? (BQ[i].b.s === SUB.id ? .12 : -.08) : 0) /* inside a subject, its own booklet comes first; a stray shared word in another subject's booklet ("couple of paragraphs") should not win */ + (topicOpen && BQ[i].t === T.id ? .04 : 0); if (sc > .5) out.push({ i, score: sc, base }); }
    return out.sort((a, b) => b.score - a.score || bqLen[a.i] - bqLen[b.i]).slice(0, 4);
  }
  /* when no doubt or booklet answer matches, point to the lessons that mention every word asked (index built on first use) */
  let LIDX = null;
  /* about 0.3 s on a slow phone: built while the Ask sheet sits idle, so the first empty result does not stall */
  const lessonIndex = () => { if (!LIDX) LIDX = TS.flatMap(t => t.learn.map(L => { const ws = words(JSON.stringify([L.h, L.d, L.k, L.b]).replace(/\[\[[^|\]]*\|([^\]]*)\]\]/g, '$1').replace(/<[^>]+>/g, ' ').replace(/\\[nt]/g, ' ')); return { t, L, w: new Set(ws), p: ' ' + ws.join(' ') + ' ' }; })); return LIDX; };
  function findLessons(text) {
    text = nepSwap(text);
    const q = [...new Set(words(text))].filter(w => w.length > 3 && !BOOKSTOP.test(w)); if (!q.length) return [];
    lessonIndex();
    /* a word may carry a Nepali ending (प्रत्ययको, प्रकारका) or an English plural (cells): also try its shorter forms */
    const forms = q.map(w => /[\u0900-\u097F]/.test(w) ? [0, 1, 2, 3, 4].map(n => n ? [...w].slice(0, -n).join('') : w).filter(f => [...f].length >= 3) : [w, w.replace(/ies$/, 'y'), w.replace(/es$/, ''), w.replace(/s$/, ''), ...(/^[a-z]{6,}ing$/.test(w) ? [w.slice(0, -3), w.slice(0, -3) + 'e'] : [])]);
    /* the rarest word asked must be there (it carries the meaning: "osmosis" in "how does osmosis happen"); lessons with more and rarer words come first */
    const df = forms.map(f => LIDX.reduce((n, x) => n + (f.some(v => x.w.has(v)) ? 1 : 0), 0)), live = df.map((d, i) => i).filter(i => df[i] > 0);
    if (!live.length || q.some((w, i) => !df[i] && /^[a-z]{7,}$/.test(w))) return []; /* a long specific word no lesson uses ("transpiration") means the topic is not taught here: show nothing rather than mislead */
    const key = live.reduce((a, i) => df[i] < df[a] ? i : a, live[0]), idf = df.map(d => d ? Math.log(LIDX.length / d) : 0);
    const phrase = words(text).join(' '), multi = phrase.includes(' ');
    return LIDX.map(x => { const has = forms.map(f => f.some(v => x.w.has(v))); return { x, ok: has[key], sc: has.reduce((t, h, i) => t + (h ? idf[i] : 0), 0) + (multi && x.p.includes(' ' + phrase + ' ') ? 50 : 0) }; }).filter(r => r.ok).sort((a, b) => b.sc - a.sc).slice(0, 4).map(r => r.x);
  }
  /* "hardness of water project", "rusting project work": the CDC project works on the practicals pages (data/projects.js). Only when the word project is asked. */
  function findProjects(text) {
    const w = words(text); if (!w.some(a => /^project/.test(a))) return [];
    const q = w.filter(a => !/^(project|work)/.test(a) && a.length > 2 && !BOOKSTOP.test(a)); if (!q.length) return [];
    const all = CO.flatMap(c => ((window.PROJECTS || {})[c.id] || []).map((p, i) => ({ c, p, i, w: words(p.t + ' ' + p.kind) })));
    return all.map(x => ({ ...x, sc: q.filter(a => x.w.some(b => near(a, b) > .6)).length / q.length })).filter(x => x.sc >= .5).sort((a, b) => b.sc - a.sc).slice(0, 3);
  }
  /* "physics chapter 19", "booklet unit 4", "ch 3 chemistry": points to that booklet chapter */
  function bookChapter(text) {
    const m = text.toLowerCase().match(/\b(?:ch(?:apter)?|unit|lesson|lekh|path)\.?\s*(?:no\.?|number)?\s*(\d{1,2})\b/); if (!m) return null;
    const c = CO.find(c => BK[c.id] && new RegExp('\\b' + c.name.toLowerCase().slice(0, 4)).test(text.toLowerCase())) || (BK[SUB.id] ? SUB : null); if (!c) return null;
    const ch = BK[c.id].ch.find(x => String(x.n) === m[1]); if (!ch) return null;
    const qm = text.toLowerCase().match(/\b(?:q|qn|qno|question|prashna|number|no)\.?\s*(\d{1,2})\s*([a-z]{1,4}\b)?/); let qs = [];
    if (qm) qs = ch.qs.filter(q => { const k = q.n.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' '); return k[0] === qm[1] && (!qm[2] || k[1] === qm[2] || !k[1]); });
    return [c, ch, qs];
  }
  /* task 270: an answer opens with room to read. Long paragraphs break after a full sentence (the words never change), a line such as "Useful roles:" becomes a small heading,
     "Given: ..." and "Diagram: ..." get their own box. A break is made only where every tag, bracket and formula is closed. */
  const okCut = t => ['b', 'i', 'sub', 'sup', 'u', 'em'].every(g => (t.match(new RegExp('<' + g + '>', 'g')) || []).length === (t.match(new RegExp('</' + g + '>', 'g')) || []).length) && [['{', '}'], ['(', ')'], ['[', ']']].every(([a, b]) => t.split(a).length === t.split(b).length) && t.split('~').length % 2 === 1 && t.split('`').length % 2 === 1 && (t.match(/“/g) || []).length === (t.match(/”/g) || []).length;
  const ansSplit = t => { if (t.length < 230) return [t]; const out = []; let cur = ''; t.split(/(?<=[^\s.]{3}[.?!।](?:<\/b>|<\/i>)?)\s+(?=[A-Z<\u0900-\u097f])/).forEach(p => { if (cur && cur.length >= 90 && okCut(cur) && !/\b(Fig|No|Eq|vs|Dr|Mr|Mrs|Prof|approx)\.$/.test(cur)) { out.push(cur); cur = p; } else cur = cur ? cur + ' ' + p : p; }); if (cur) { if (out.length && cur.length < 60) out[out.length - 1] += ' ' + cur; else out.push(cur); } return out; };
  const ansP = x => { const m = /^(?:<b>)?(Given|Diagram|दिइएको|चित्र)\s*:\s*(?:<\/b>)?\s*([\s\S]+)$/.exec(x); if (m && okCut(m[2])) return `<div class="an-box an-${/^(G|दि)/.test(m[1]) ? 'g' : 'd'}"><b>${m[1]}</b><p>${term(m[2])}</p></div>`; if (/^<b>[^<]{2,60}:?<\/b>:?$/.test(x)) return `<h4 class="an-h">${term(x.replace(/<\/?b>/g, '').replace(/:$/, ''))}</h4>`; return ansSplit(x).map(p => `<p>${term(p)}</p>`).join(''); };
  const ansHtml = a => `<div class="an">${[].concat(a).map(x => Array.isArray(x) ? block(x) : ansP(x)).join('')}</div>`;
  /* tap-for-Nepali under each booklet answer: the glossary words of that subject that the answer uses (at most 8) */
  const GW = {}, flatA = a => typeof a === 'string' ? a : Array.isArray(a) ? a.map(flatA).join(' ') : '';
  const gwords = q => { const s = q.b.s; if (!GW[s]) GW[s] = Object.keys(GLOSSARY).filter(k => k.startsWith(s + ':') || (s === 'physics' && !k.includes(':'))).map(k => { const w = k.split(':').pop(); return [k, new RegExp('(^|[^a-z])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(s|es)?($|[^a-z])', 'i')]; });
    const t = flatA(q.a).replace(/<[^>]+>/g, ' ').replace(/~[^~]*~/g, ' '); return GW[s].filter(x => x[1].test(t)).slice(0, 8).map(x => x[0]); };
  /* a sub-question found by search (7 d) often leans on the part before it (7 c), so show that part above it */
  const prevPart = q => { const l = q.ch && q.ch.qs, i = l ? l.indexOf(q) : -1, root = n => String(n).split(/\s/)[0]; if (i < 1 || !/\s/.test(q.n) || root(l[i - 1].n) !== root(q.n)) return null; for (let j = i - 1; j >= 0 && root(l[j].n) === root(q.n) && /\s/.test(l[j].n); j--) if (l[j].st) return { n: root(q.n), q: l[j].st }; return l[i - 1]; }; /* the group's own stem if it has one, else the part before */
  function bq(q, open, where) {
    return `<details class="doubt bq" id="bq-${q.id}"${open ? ' open' : ''}><summary>${q.st ? `<span class="stem">${term(q.st)}</span>` : where ? (pv => pv ? `<span class="stem">${pv.st === undefined && !pv.ch ? `Question ${esc(pv.n)}` : `After ${esc(pv.n)}`}: ${term(pv.q)}</span>` : '')(prevPart(q)) : ''}<b class="bn">${esc(q.n)}</b> ${term(q.q)}${where ? ` <small class="soft">${q.b.short || q.b.name}, ${q.ch.lab || q.b.lab || 'Chapter'} ${q.ch.n}</small>` : ''}${XFM().bk.has(q.id) ? ' <em class="often">Asked often</em>' : ''}</summary><div class="ans"><p class="kind"><span aria-hidden="true">✎</span> Answer to write</p>${ansHtml(q.a)}${q.b.s === 'physics' ? easyBox(TS.find(t => t.id === q.t), bqLesson(q), (q.st || '') + ' ' + q.q, ezNum(q.q), flatA(q.a)) : ''}${q.p ? `<p class="soft">Answer printed in the booklet: ${math(q.p)}</p>` : ''}${(w => w.length ? `<p class="nwords soft"><span>Nepali meaning, tap a word:</span> ${w.map(k => `<button type="button" class="term" data-term="${esc(k)}">${esc(k.split(':').pop())}</button>`).join(' ')}</p>` : '')(gwords(q))}<div class="btns"><button type="button" class="btn quiet" data-act="copyAns">Copy this answer</button>${q.t && TS.find(t => t.id === q.t) ? (L => L ? `<a class="more" data-lesson="${L.id}" href="${base(TS.find(t => t.id === q.t))}learn/${L.id}">Read the lesson: ${math(L.h)}</a>` : `<a class="more" href="${base(TS.find(t => t.id === q.t))}learn">Read the lesson</a>`)(bqLesson(q)) : ''}<p class="bk-rv">${bkRvInner(q.id)}</p></div></div></details>`;
  }

  /* ---------- small building blocks ---------- */
  const KIND = { key: ['Key idea', '◆'], formula: ['Formula', '='], example: ['Example', '✎'], mistake: ['Common mistake', '✕'], tip: ['Exam tip', '★'] };
  const note = (k, h, body) => `<aside class="note n-${k}"><p class="kind"><span aria-hidden="true">${KIND[k][1]}</span> ${KIND[k][0]}</p>${h && h !== KIND[k][0] ? `<h3>${math(h)}</h3>` : ''}<div>${term(body)}</div></aside>`;
  const draw = o => o.svg || P.plot(o);
  const fig = (o, cap) => `<figure>${draw(o)}${cap ? `<figcaption>${math(cap)}</figcaption>` : ''}</figure>`;
  const bar = (n, label) => `<div class="bar" role="img" aria-label="${label}"><i style="width:${n}%"></i></div>`;

  function question(id) {
    const q = Q[id];
    return `<section class="q" data-q="${id}"><h3>${math(q.q)}</h3>${q.fig ? fig(q.fig) : ''}<div class="opts${q.figs ? ' pics' : ''}">${order(id).map((i, k) => `<button type="button" data-act="pick" data-i="${i}"><b>${'ABCD'[k]}</b>${q.figs ? P.plot(q.figs[i]) : `<span>${math(q.o[i][0])}</span>`}</button>`).join('')}</div><div class="fb" aria-live="polite"></div><p class="kb-hint">Keys: 1 to 4 to answer, Enter for the next question, ? for all shortcuts.</p></section>`;
  }
  /* task 183: spaced review for booklet answers. S.q['bk:<id>'] uses the same gaps as quiz questions but never enters the mistake notebook */
  const bkRvInner = id => { const e = S.q['bk:' + id]; return `${e ? `<span class="soft">In your review${e.due > today() ? `, next on ${dayName(e.due)}` : ', due now'}.</span> ` : ''}<button type="button" class="btn quiet" data-act="bkKnew" data-id="${esc(id)}">I knew this</button> <button type="button" class="btn quiet" data-act="bkAgain" data-id="${esc(id)}">Review again</button>`; };
  const bkRec = (id, ok) => { const t = today(), e = S.q[id] || { step: 0, due: t }; if (ok) { e.step = Math.min(e.step + 1, GAPS.length); e.due = t + GAPS[e.step - 1]; } else { e.step = 0; e.due = t + 1; } e.wrong = false; S.q[id] = e;
    if (ssOn() && S.ss.cur >= 0) { const x = S.ss.steps[S.ss.cur]; if (x && 'got' in x) x.got++; S.ss.a++; if (ok) S.ss.ok++; S.ss.last = Date.now(); } alLog(ok); studied(); save(); };
  function card(id) {
    if (id.startsWith('bk:')) { const q = BQID[id.slice(3)]; return `<section class="q card" data-card="${id}"><p class="soft">From the booklet: ${esc(q.b ? q.b.name || '' : '')}${q.ch ? ' · ' + math(q.ch.name) : ''}</p><h3>${q.st ? term(q.st) + ' ' : ''}${term(q.q)}</h3><p class="soft">Answer it in your head or on paper before you look.</p><div class="back" aria-live="polite"><button type="button" class="btn" data-act="flip">Show answer</button></div></section>`; }
    return `<section class="q card" data-card="${id}"><h3>${math(C[id][1])}</h3><p class="soft">Say the answer aloud before you look.</p><div class="back" aria-live="polite"><button type="button" class="btn" data-act="flip">Show answer</button></div></section>`;
  }
  function doubt(i, open) {
    const d = DB[i];
    return `<details class="doubt" data-d="${i}"${open ? ' open' : ''}><summary>${math(d.q)}${topicOpen && d.t === T ? '' : ` <small class="soft">${SUBOF[d.t.unit].name}</small>`}</summary><div class="layers"><p><b>Hint.</b> ${term(d.h)}</p><div class="more"></div><button type="button" class="btn quiet" data-act="layer" data-n="0">Show the steps</button></div></details>`;
  }
  const LAYERS = [
    d => `<ol class="steps">${d.s.map(x => `<li>${term(x)}</li>`).join('')}</ol>`,
    d => `<p class="full"><b>Answer.</b> ${term(d.f)}</p>${d.d ? `<p><b>Go deeper.</b> ${term(d.d)}</p>` : ''}`,
    d => `<p><b>Check yourself.</b> ${term(d.c[0])}</p>`,
    d => `<p class="full">${term(d.c[1])}</p><p><a href="${base(d.t)}learn/${d.go}" data-act="close">Read this part of the notes</a></p>`
  ];
  const NEXT = ['Show the steps', 'Show the full answer', 'Check yourself', 'Show the check answer'];
  function doubtBox(prefix, text) {
    return `<label for="${prefix}-s">Type your doubt in English or Romanized Nepali</label><input id="${prefix}-s" type="search" class="search" data-search="${prefix}" autocomplete="off" placeholder="${esc(`Example: ${SUB.ask || CO[0].ask}`)}" value="${esc(text || '')}"><div id="${prefix}-r" aria-live="polite"></div>`;
  }
  /* task 180: "Did you mean …?" for a misspelt word, from glossary words, topic titles, lesson headings and doubt questions */
  let DYM = null;
  const DYMC = new Map();
  const dymVocab = () => { if (DYM) return DYM; const V = new Map(), one = w => { if (/^[a-z]{4,}$/.test(w)) V.set(w, (V.get(w) || 0) + 1); }, add = s => words(String(s)).forEach(one);
    Object.keys(window.GLOSSARY || {}).forEach(k => add(k.split(':').pop())); TS.forEach(t => add(t.title)); DB.forEach(d => add(d.q)); lessonIndex().forEach(x => x.w.forEach(one));
    DYM = { V, by: [] }; V.forEach((n, w) => { (DYM.by[w.length] = DYM.by[w.length] || []).push([w, n]); }); return DYM; };
  const edits = (a, b, max) => { if (Math.abs(a.length - b.length) > max) return max + 1; let prev = [...Array(b.length + 1).keys()], pp = null; for (let i = 1; i <= a.length; i++) { const cur = [i]; let low = i; for (let j = 1; j <= b.length; j++) { let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (pp && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, pp[j - 2] + 1); cur[j] = v; if (v < low) low = v; } if (low > max) return max + 1; pp = prev; prev = cur; } return prev[b.length]; };
  const didYouMean = text => { const { V, by } = dymVocab(), raw = String(text).toLowerCase().match(/[a-z]{4,}/g) || [], out = [];
    raw.forEach(w => { const n0 = words(w)[0]; if (!n0 || V.has(w) || V.has(n0)) return; /* stop words and known words are never "misspelt" */ if (DYMC.has(w)) { DYMC.get(w).forEach(v => out.push([w, v])); return; } const max = w.length <= 5 ? 1 : 2; let best = [];
      for (let L = w.length - max; L <= w.length + max; L++) (by[L] || []).forEach(([v, n]) => { if (v[0] !== w[0] && v[1] !== w[1]) return; /* a typo seldom changes both of the first two letters */ const d = edits(w, v, max); if (d <= max) best.push([v, d, n]); }); best.sort((a, b) => a[1] - b[1] || b[2] - a[2]); const top = best.filter(x => x[1] === (best[0] || [])[1]).slice(0, 2).map(x => x[0]); DYMC.set(w, top); top.forEach(v => out.push([w, v])); }); /* only the closest words */
    return out.slice(0, 3); };
  function showDoubts(prefix, text) {
    const box = $(`#${prefix}-r`); if (!box) return;
    if (!words(text).length) { box.innerHTML = topicOpen ? `<h3>Common doubts in this unit</h3>${DB.map((d, i) => d.t === T ? doubt(i) : '').join('')}` : `<p>${DB.length} common doubts are answered here. Type a few words to find yours.</p>`; return; }
    const r = findDoubts(text), b = findBook(text), chap = bookChapter(text);
    const pj = findProjects(text), pgo = pj.map(x => `<p class="bk-go"><a class="btn" href="#/${x.c.id}/practicals/project-${x.i + 1}">${x.c.name} project work: ${math(x.p.t)}</a></p>`).join('');
    const go = pgo + (chap ? `<p class="bk-go"><a class="btn" href="#/${chap[0].id}/booklet/${chap[1].n}">${chap[0].name} ${BK[chap[0].id].name.toLowerCase()}, ${chap[1].lab || BK[chap[0].id].lab || 'Chapter'} ${chap[1].n}: ${math(chap[1].name)}. Open all ${chap[1].qs.length} answers</a></p>` : '');
    const bkFirst = b.length && b[0].score > .7 && (!r.length || b[0].base > r[0].score + .05) /* a tie goes to the doubt: doubts are written to explain, booklet answers are exam answers */, bks = b.length ? `<h3>From the ${b.some(x => BQ[x.i].b.s !== 'biology') ? 'homework booklet' : 'chapter questions'}</h3>${b.map((x, j) => bq(BQ[x.i], bkFirst && !j, 1)).join('')}` : '';
    const ds = r.length ? `<h3>Closest doubts</h3>${r.map(x => doubt(x.i)).join('')}` : '';
    if (chap && chap[2].length) { box.innerHTML = go + `<h3>${chap[0].name}, ${chap[1].lab || BK[chap[0].id].lab || 'Chapter'} ${chap[1].n}, question ${esc(chap[2][0].n.split(/\s/)[0])}</h3>${chap[2].map(q => bq(q, 1)).join('')}`; box.dataset.text = text; return; }
    const dym = (m => m.length ? `<p class="dym">Did you mean: ${m.map(([w, v]) => `<button type="button" class="btn quiet" data-act="dym" data-p="${prefix}" data-q="${esc(String(text).replace(new RegExp(w, 'i'), v))}">${esc(v)}</button>`).join(' ')}</p>` : '')(didYouMean(text));
    box.innerHTML = dym + go + (bkFirst ? bks + ds : ds + bks) + (r.length || b.length ? '<p class="soft">Not what you meant?</p>' : go ? '' : (les => (les.length ? `<h3>Mentioned in these lessons</h3><ul class="les-hit">${les.map(x => `<li><a href="${base(x.t)}learn/${x.L.id}">${math(x.L.h)}</a> <small class="soft">${(CO.find(c => c.id === x.t.sub) || {}).name || ''}, ${math(x.t.title)}</small></li>`).join('')}</ul><p>No common doubt or booklet answer matches yet. Read the lesson, or save this doubt to ask your teacher.</p>` : '<p>No close match yet. Try one main word, such as “area”, or save this doubt to ask your teacher.</p>'))(findLessons(text))) + `<button type="button" class="btn quiet" data-act="keep">Save my doubt</button>`;
    box.dataset.text = text;
  }

  const paintCode = s => esc(s).replace(/(\/\*[\s\S]*?\*\/|\/\/[^\n]*|&lt;!--[\s\S]*?--&gt;)|(&quot;(?:(?!&quot;)[^\n])*&quot;)|\b(int|float|char|double|void|long|short|return|if|else|for|while|do|switch|case|break|continue|default|include|const|struct)\b|(&lt;\/?[a-z][a-z0-9]*|&gt;)/g, (m, c, q, k) => `<span class="${c ? 'cc' : q ? 'cq' : k ? 'ck' : 'ct'}">${m}</span>`);
  /* ---------- lesson blocks ---------- */
  const block = b => {
    const [k, x, y, z, w] = b;
    if (KIND[k]) return note(k, x, y);
    return ({
      p: () => `<p>${term(x)}</p>`, h: () => `<h3>${math(x)}</h3>`, fig: () => fig(x, y),
      list: () => `<ul>${x.map(t => `<li>${term(t)}</li>`).join('')}</ul>`, steps: () => `<ol class="steps">${x.map(t => `<li>${term(t)}</li>`).join('')}</ol>`,
      check: () => question(x),
      table: () => `<table${x.length > 3 ? ' class="wide"' : ''}><thead><tr>${x.map(t => `<th scope="col">${math(t)}</th>`).join('')}</tr></thead><tbody>${y.map(r => `<tr>${r.map((t, i) => i ? `<td>${term(t)}</td>` : `<th scope="row">${math(t)}</th>`).join('')}</tr>`).join('')}</tbody></table>`,
      match: () => `<div class="match">${x.map(r => `<div><h4>${r[0]}</h4>${P.plot(r[1])}${P.plot(r[2])}</div>`).join('')}</div>`,
      defs: () => `<dl class="defs">${x.map(d => `<div><dt>${math(d[0])}</dt><dd>${term(d[1])}</dd></div>`).join('')}</dl>`,
      ans: () => ansHtml(x), code: () => `<figure class="code"><pre><code>${paintCode(x)}</code></pre>${y != null ? `<pre class="out"><b>Output</b>\n${esc(y)}</pre>` : ''}${z ? `<figcaption>${math(z)}</figcaption>` : ''}${/int main|<html|<style|<body/.test(x) ? `<button type="button" class="try" data-act="tryCode" data-in="${esc(w || '')}">Change it and run it</button>` : ''}</figure>`,
      say: () => `<blockquote class="say-q"${/[\u0900-\u097f]/.test(x) ? ' lang="ne"' : ''}>${term(x)}${y ? `<footer>${math(y)}</footer>` : ''}</blockquote>`,
      derive: () => `<details class="derive"><summary>${math(x)}</summary><ol class="steps">${y.map(t => `<li>${term(t)}</li>`).join('')}</ol></details>`,
      worked: () => note('example', x, `<p>${y}</p><ol class="work">${z.map((s, i) => `<li${i ? ' hidden' : ''}><div>${s[0]}</div><p class="why">Why: ${s[1]}</p></li>`).join('')}</ol><button type="button" class="btn quiet" data-act="step">Show next step</button>`),
      try: () => Array.isArray(x) ? `<section class="note n-example qa-try"><h3>Try it yourself</h3><ol>${x.map(q => `<li>${term(q[0])}<details><summary>Show the answer</summary><p>${term(q[1])}</p></details></li>`).join('')}</ol></section>` /* task 267: short questions, each with its answer */ : note('example', x, `<p>${y}</p>${z.map((s, i) => `<div class="fill"><label for="try${i}">${s[0]}</label><span><input id="try${i}" inputmode="decimal" autocomplete="off" data-ans="${s[1]}" data-tip="${esc(s[3])}"> ${s[2]}</span><p class="fb" aria-live="polite"></p></div>`).join('')}<button type="button" class="btn" data-act="try">Check my working</button>`)
    })[k]();
  };

  /* ---------- pictures, rings and small moments ---------- */
  const ICON = { booklet: 'M5 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H5zM19 4h-6M19 4v14h-6M8 8h2M8 11h2', home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', course: 'M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z', map: 'M3 12h5M8 12c4 0 3-6 7-6h5M8 12c4 0 3 6 7 6h5M8 12h12', review: 'M5 12a7 7 0 1 1 2 5M5 12l-2-3M5 12l3-2', ask: 'M5 5h14v10h-8l-4 4v-4H5z', mock: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h3', formulas: 'M18 5H7l6 7-6 7h11', code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14', practicals: 'M9 3h6M10 3v6l-5 10h14l-5-10V3M7.5 15h9', plan: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M8 14h3', me: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-5 4-7 8-7s7 2 8 7' };
  const ico = k => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
  const NAV = () => { const b = `#/${SUB.id}`; return [['home', 'Home', '#/'], ['review', 'Today’s review', '#/review'], ['plan', 'My exam plan', '#/plan'], ['ask', 'Ask a doubt'], ['me', 'Me and account', '#/progress'], ['course', 'All ' + (SUB.unitWord || 'units'), b, 1], ['map', 'Course map', b + '/map', 1], ['mock', 'Mock test', b + '/mock', 1], SUB.sheet && ['formulas', SUB.sheet, b + '/formulas', 1], BK[SUB.id] && ['booklet', BK[SUB.id].name, b + '/booklet', 1], SUB.lab && ['practicals', SUB.labName || 'Practicals', b + '/practicals', 1], SUB.codes && ['code', 'Code lab', b + '/code', 1]].filter(Boolean); };
  const navLink = ([k, t, h], short) => h ? `<a href="${h}" data-nav="${k}">${ico(k)}<span>${short || t}</span></a>` : `<button type="button" data-act="ask">${ico(k)}<span>${short || t}</span></button>`;
  function nav() {
    const n = NAV(); $('#nav').innerHTML = n.filter(x => !x[3]).map(x => navLink(x)).join('') + `<a class="nav-s" href="#/subjects" aria-label="Change subject"><b>${SUB.name}</b><small>Change</small></a>` + n.filter(x => x[3]).map(x => navLink(x)).join('');
    $('#dock').innerHTML = [['home'], ['course', SUB.short || SUB.name], ['plan', 'Plan'], ['ask', 'Ask'], ['review', 'Review'], ['me', 'Me']].map(([k, s]) => navLink(k === 'me' ? ['me', 'Me', '#/progress'] : n.find(x => x[0] === k), s)).join('');
  }
  const ring = (p, inside = p + '%') => `<span class="ring" style="--p:${p}" role="img" aria-label="${p} percent complete"><b>${inside}</b></span>`;
  const art = t => `<span class="pic art a${AREA[t.unit] % 5}" aria-hidden="true"><b${/[\u0900-\u097f]/.test(t.art) ? ' lang="ne"' : ''} style="--w:${Math.max(3, [...String(t.art).replace(/[~^_{}`]/g, '')].length)}">${math(t.art)}</b></span>`;
  const pic = (id, set) => !SIM[id] ? art(TS.find(t => t.id === id)) : `<canvas class="pic" data-pic="${id}" data-set="${esc(JSON.stringify(set || {}))}" aria-hidden="true"></canvas>`;
  let picsIO = null;
  const pics = () => { if (picsIO) picsIO.disconnect(); picsIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { picsIO.unobserve(e.target); Stage.still(e.target, e.target.dataset.pic, JSON.parse(e.target.dataset.set)); } }), { rootMargin: '300px' }); document.fonts.ready.then(() => $$('canvas[data-pic]').forEach(c => picsIO.observe(c))); };
  const toast = s => { const t = $('#toast'); t.innerHTML = s; t.className = ''; void t.offsetWidth; t.className = 'on'; };
  const lessonsDone = t => t.learn.filter(s => S.read[rk(t, s.id)]).length;
  const nextLesson = t => t.learn.find(s => !S.read[rk(t, s.id)]);

  /* ---------- home ---------- */
  const coming = (t, n) => { const l = SUBOF[t.unit].ts; return l.slice(Math.max(0, Math.min(l.indexOf(t) + 1, l.length - n))).slice(0, n); };
  const subjects = () => `<div class="subs">${CO.map(c => `<a class="sub" href="#/${c.id}" style="--c:${c.color}"><span class="sym" aria-hidden="true">${c.sym}</span><span><b>${c.name}</b><small>${c.order.length} ${c.unitWord || 'units'}, ${c.ts.reduce((s, t) => s + t.learn.length, 0)} lessons</small></span>${ring(courseProgress(c))}</a>`).join('')}</div>`;
  const daysLeft = () => { if (!S.exam_on) return null; const [y, m, d] = S.exam_on.split('-').map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 864e5) - today(); };
  /* task 190: which subjects have their exam today: from the plan (a subject's own date, else the plan's exam date), else the saved exam date (subject unknown: []); null when today is not an exam day */
  const examToday = () => { const d = today(), P = S.plan; if (P && P.cfg) { const c = P.cfg, ex = c.ex || {}, subs = (c.subs || []).filter(x => (ex[x] != null ? ex[x] : c.exam) === d).map(x => CO.find(y => y.id === x)).filter(Boolean); if (subs.length) return subs; } return daysLeft() === 0 ? [] : null; };
  const xdayPanel = xd => `<section class="hero xday" data-xday="1"><div class="hero-t"><h1>Exam today${xd.length ? ': ' + xd.map(c => c.name).join(' and ') : ''}</h1><p>No new topics today. A calm look at the one-page summaries and a 5-minute review are enough. You have prepared for this.</p>
    <ul class="xday-l"><li>Admit card, and a photo ID if your centre asks for one</li><li>Two pens that work, a pencil, a ruler and an eraser${xd.some(c => c.id === 'maths') ? ', and your geometry box' : ''}</li><li>A watch to keep time: phones are not allowed in the exam hall</li><li>Water, and a light meal before you go</li><li>Reach the centre at least 30 minutes early</li><li>In the hall: read the whole paper first, start with the questions you know best, and keep 10 minutes to check</li></ul>
    <div class="btns">${(xd.length ? xd : []).map(c => `<a class="btn" href="#/plan/kit/${c.id}">One-page summaries: ${c.name}</a>`).join('')}${xd.length ? '' : '<a class="btn" href="#/plan/kit">One-page summaries</a>'}<a class="btn quiet" href="#/session">Light review (5 min)</a></div></div></section>`;
  const lessonsLeft = () => TS.reduce((n, t) => n + t.learn.length - lessonsDone(t), 0);
  const plan = () => { const n = daysLeft(); if (n == null) return ''; if (n < 0) return 'Your exam date has passed. Set a new one when you know it.'; if (!n) return '<b>Your exam is today.</b> Read the one-page summaries and stay calm.'; const l = lessonsLeft(), use = Math.max(1, n - Math.min(14, Math.floor(n / 4))); return `<b>${n} ${n === 1 ? 'day' : 'days'} to your exam.</b> ${l ? `${l} lessons left in all subjects: about ${Math.ceil(l / use)} a day finishes them${n > use ? `, with ${n - use} days for mock tests` : ''}.` : 'All lessons are finished. Use the time for mock tests.'}`; };
  /* the video guide: on Home until the student hides it (S.gv), always on the Me page. The words stand below it, so it also helps with no internet. */
  const guideCard = hide => `<section class="guide" aria-labelledby="gd-h"><div class="gd-v"><button type="button" data-act="gdPlay" aria-label="Play the video guide, 1 minute 50 seconds"><img src="media/guide.jpg" alt="" width="360" height="480"><i aria-hidden="true"></i></button></div><div class="gd-t"><h2 id="gd-h">New here? Watch the guide</h2><p>What this site has, and the best way to use it, in under 2 minutes.</p><div class="btns"><button type="button" class="btn" data-act="gdPlay">Watch the video</button>${hide ? '<button type="button" class="btn quiet" data-act="gdHide">Hide this</button>' : ''}</div><details><summary>Read it instead</summary><ol><li><b>Open today’s plan.</b> The exam plan tells you what to do each day.</li><li><b>Learn one part.</b> Lessons are short. Try it lets you change things yourself.</li><li><b>Test yourself without looking.</b> Practise sends wrong answers to your mistake notebook. Priority shows which exam questions to do first.</li><li><b>Finish your review.</b> Old questions come back before you forget them.</li></ol><p>To revise, open Notes, the Mind map or One page. Stuck? Tap Ask.</p></details></div></section>`;
  function home() {
    T = TS.find(t => t.id === S.last) || TS[0]; SUB = SUBOF[T.unit]; const l = SUB.ts; if (!nextLesson(T)) T = l.slice(l.indexOf(T)).find(nextLesson) || l.find(nextLesson) || T; BASE = base(T);
    const fresh = !S.pts && !Object.keys(S.read).length && !Object.keys(S.at).length, s = nextLesson(T), i = s ? T.learn.indexOf(s) : 0, n = due().length, d = today();
    main.innerHTML = `${ST.installCard()}<section class="hero"><div class="hero-t"><h1>${fresh ? 'Class 11 you can move' : s ? math(s.h) : math(T.title)}</h1><p>${fresh ? `Short lessons, live experiments and exam practice for ${CO.length} subjects, all from the CDC syllabus. Try it: aim the launcher and hit the flag.</p><p>How to start: choose a subject, open any topic, start lesson 1, then test yourself in its Practise tab.` : s ? `${SUB.name}: ${math(T.title)}, lesson ${i + 1} of ${T.learn.length}. ${math(s.d || '')}` : `You have finished every ${SUB.name} lesson. Keep your memory fresh with review and mock tests.`}</p><div class="btns">${fresh ? '<a class="btn" href="#/subjects">Choose a subject</a>' : (ss => { const go = `<a class="btn${ss ? ' quiet' : ''}" href="${s ? `${BASE}learn/${s.id}` : `#/${SUB.id}/mock`}">${s ? 'Continue learning' : 'Take a mock test'}</a>`, st = `<a class="btn${ss ? '' : ' quiet'}" href="#/session">Study now (about ${ssLen()} min)</a>`; return (ss ? st + go : go + st) + `<a class="btn quiet btn-i" href="${BASE}learn">${ic('grid')} See the whole unit</a>`; })(n > 0 || nbOpen().length > 0) /* Study now leads when reviews or mistakes are waiting */}</div></div><div id="hero-s"></div></section>
    ${S.gv ? '' : guideCard(1)}${bkRem()}<div class="finder"><label for="home-s">Stuck on something?</label><input id="home-s" type="search" class="search" autocomplete="off" placeholder="Type a word or doubt: negative velocity"><div id="home-r" aria-live="polite"></div></div>
    <h2>Your subjects</h2>${subjects()}
    <h2>Today</h2>${ST.focCard()}<div class="hub">
      ${hub('#/session', 'orange w', 'flame', streak(), streak() ? `${streak() === 1 ? 'Day' : 'Days'} in a row` : 'Start a streak today', streak() ? 'Study a little today to keep it going.' : 'Study a little every day: the dots fill up.', 'Study now', `<ol class="week">${[6, 5, 4, 3, 2, 1, 0].map(k => `<li class="${S.days.includes(d - k) ? 'on' : ''}${k ? '' : ' today'}"><i></i>${'SMTWTFS'[(d - k + 4) % 7]}<span class="sr">${S.days.includes(d - k) ? ' studied' : ' no study'}</span></li>`).join('')}</ol>`)}
      ${hub('#/review', 'amber', 'review', n, `${n === 1 ? 'Question' : 'Questions'} to review`, n ? 'You are about to forget these. A few minutes fixes that.' : !Object.keys(S.q).length ? 'Answer questions in any Practise tab: each comes back after 1, 3, 7, 16, 35 and 80 days.' : 'Nothing due now. Answers come back after 1, 3, 7, 16, 35 and 80 days.', n ? 'Review now' : 'Open review')}
      ${hub('#/progress', 'violet', 'star', level(), 'Level', `${100 - S.pts % 100} points to level ${level() + 1}.${S.pts ? '' : ' Right answers, activities and lab goals earn points.'}`, 'See my progress', `<span class="hc-bar"><i style="width:${S.pts % 100}%"></i></span>`)}
      ${hub('#/streak', 'teal', 'sigma', fsStreak(), `Formula streak${fsDone() ? ': done today' : ''}`, fsDone() ? 'Come back tomorrow to keep it going.' : 'Five minutes on the formulas you are about to forget.', fsDone() ? 'See formulas' : 'Practise formulas')}
      ${hub('#/mistakes', 'red', 'mistake', Object.values(notebook()).filter(m => !m[3]).length, 'Mistake notebook', 'Every wrong answer, with the right one and why. Revise it before the exam.', 'Fix my mistakes')}
      ${hub('#/space', 'pink w', 'heart', spDue() || S.sp.todo.filter(x => !x.done).length, `My space${spDue() ? `: ${spDue()} due` : ''}`, spDue() ? 'To-dos due today or late. Tick them off.' : 'Your to-dos, notes and a daily check-in, only on this phone.', 'Open my space')}
    </div>
    <div class="plan-card"><span class="hc-i">${ic('cal')}</span><span class="ac-x"><strong>${S.plan ? 'My exam plan' : 'Make an exam plan'}</strong><span class="plan">${String(PLAN.today() || plan() || 'How many days until your exam? Tell the site where you are, and it plans every day with times that fit your own pace.').replace(/<a\b[^>]*>|<\/a>/g, '')}</span></span><a class="btn btn-i" href="#/plan">${ic('cal')} ${S.plan ? 'Open today’s plan' : 'Make my plan'}</a></div>
    ${fresh ? '' : `<h2>Coming up next in ${SUB.name}</h2><div class="tiles">${coming(T, 4).map(tile).join('')}</div>`}`;
    const xd = examToday(); if (xd) $('.hero').outerHTML = xdayPanel(xd); else showcase($('#hero-s'), fresh ? TS.find(t => t.id === 'equations') : T); pics();
  }
  /* the experiment is mounted just after the page appears, so the page can be read and tapped sooner on slow phones */
  const showcase = (box, t) => { if (t.lab) { box.innerHTML = t.art ? art(t) : ''; setTimeout(() => { if (box.isConnected) Stage.mount(box, t, { mini: true, math }); }, 30); } else { const a = (t.acts || [])[0]; if (a && box.id === 'mini') Play.mount(box, [a], { math, term, done: S.goals['act:' + t.id] || [], onDone: () => actDone(t, 0) }); else box.innerHTML = art(t); } };
  const tile = t => `<a class="tile" href="${base(t)}learn">${pic(t.id, (((POSTERS[t.id] || [])[2] || [])[0] || [])[0])}<span class="tile-t"><b>${math(t.title)}</b><small>${t.learn.length} lessons</small></span>${progress(t) ? ring(progress(t)) : ''}</a>`;

  /* ---------- course ---------- */
  const oneUnit = () => (SUB.unitWord || 'units').replace(/s$/, ''), cap = s => s[0].toUpperCase() + s.slice(1);
  function subjectsPage() { main.innerHTML = `<header class="head"><h1>Choose a subject</h1><p class="lead">Every subject follows the CDC Grade 11 curriculum.</p></header>${subjects()}`; }
  function course() {
    const b = `#/${SUB.id}`; main.innerHTML = `<header class="head"><h1>${SUB.name}</h1><p class="lead">${SUB.intro || `All ${SUB.order.length} ${SUB.unitWord || 'units'} in CDC order. The marks show how much each area is worth in the ${SUB.full}-mark paper.`}</p><div class="btns"><a class="btn quiet" href="${b}/map">Course map</a><a class="btn quiet" href="${b}/mock">Mock test</a>${BK[SUB.id] ? `<a class="btn quiet" href="${b}/booklet">${BK[SUB.id].name}</a>` : ''}${SUB.sheet ? `<a class="btn quiet" href="${b}/formulas">${SUB.sheet}</a>` : ''}${numUnits().length ? `<a class="btn quiet" href="${b}/numericals">${numName()}</a>` : ''}${rxUnits().length ? `<a class="btn quiet" href="${b}/reactions">Reactions</a>` : ''}${xfList().length ? `<a class="btn quiet" href="${b}/important">Important questions</a>` : ''}${SUB.id === 'computer' && COUT.length ? `<a class="btn quiet" href="${b}/output">Predict the output</a>` : ''}<a class="btn quiet" href="${b}/priority">Questions by priority</a>${(window.PYQ ? !pyHas() : !bkWait) ? '' : `<a class="btn quiet" href="${b}/past">Past questions</a>`}${SUB.ts.some(t => VID[t.unit + '#one'] || VID[t.unit + '#full']) ? `<a class="btn quiet" href="${b}/videos">Videos</a>` : ''}${dfOf().length >= 2 ? `<a class="btn quiet" href="${b}/differences">Differences</a>` : ''}${tkOf().length ? `<a class="btn quiet" href="${b}/tricks">Memory tricks</a>` : ''}<a class="btn quiet" href="${b}/coverage">Syllabus coverage</a>${SUB.lab ? `<a class="btn quiet" href="${b}/practicals">${SUB.labName || 'Practicals'}</a>` : ''}${SUB.codes ? `<a class="btn quiet" href="${b}/code">Code lab</a>` : ''}</div></header>${SUB.flatChapters ? `<section class="area a0"><h2>Chapters in book order</h2><p class="soft">${SUB.areas.map((a, i) => `${a[0]} ${SUB.grid[i]}`).join(', ')} marks.</p><div class="tiles">${SUB.chapters.flatMap(([, us], i) => us.flatMap(x => SUB.ts.filter(t => t.unit === x)).map(t => xfTile(tile(t).replace('<small>', `<small>Chapter ${i + 1}, ${SUB.areas[AREA[t.unit]][0]}. `), t))).join('')}</div></section>` : SUB.chapters ? groupsOf(SUB).map((g, i) => `<section class="area a${i % 5}"><h2>${g.t}</h2><div class="tiles">${g.us.flatMap(x => SUB.ts.filter(t => t.unit === x[2])).map(t => xfTile(tile(t), t)).join('')}</div></section>`).join('') : SUB.areas.map(([a, u], i) => `<section class="area a${i % 5}"><h2>${a}${SUB.grid ? `<span>${SUB.grid[i] ? SUB.grid[i] + ' marks' : 'practice for all areas'}</span>` : ''}</h2><div class="tiles">${u.flatMap(x => SUB.ts.filter(t => t.unit === x[2])).map(t => xfTile(tile(t).replace('<small>', `<small>${cap(oneUnit())} ${SUB.order.indexOf(t.unit) + 1}, `), t)).join('')}</div></section>`).join('')}`; pics();
  }
  /* task 267: a subtopic opens into its words, formulas, key ideas and mistakes. The big course map stays light: there only a subtopic without words gets the other kinds. */
  const treeOf = (u, rich) => {
    const more = s => { const pick = (k, n) => s.b.filter(b => b[0] === k && b[1] && b[2]).slice(0, n).map(b => ({ t: b[1], d: b[2], y: k })), first = s.b.find(b => b[0] === 'p'); if (!rich && s.k.length) return []; const l = [...pick('formula', rich ? 4 : 2), ...pick('key', 2), ...pick('mistake', rich ? 2 : 1), ...(rich ? pick('tip', 1) : [])]; return l.length || s.k.length ? l : [...s.b.filter(b => b[0] === 'worked' || b[0] === 'derive').slice(0, 2).map(b => ({ t: b[1], d: 'Worked out step by step in the lesson.', y: 'example' })), ...s.b.filter(b => b[0] === 'h').slice(0, 4).map(b => ({ t: b[1], d: 'Explained in the lesson.' }))]; };
    const kids = t => t.learn.filter(s => s.d).map(s => ({ t: s.h, d: s.d, go: base(t) + 'learn/' + s.id, c: [...s.k.map(k => ({ t: k[0], d: k[1] })), ...more(s)] })), ts = TS.filter(t => t.unit === u);
    return { t: UNIT[u][0], d: UNIT[u][3], go: `#/${SUBOF[u].id}/${u}`, c: u === 'kinematics' ? [...kids(ts.find(t => t.id !== 'motion-graphs')), GRAPHTREE] : ts.flatMap(kids) };
  };
  function courseMap() {
    main.innerHTML = `<header class="head"><h1>Course map</h1><p class="lead">All of Class 11 ${SUB.name} on one tree. Tap a bubble to open its branches, down to single definitions.</p></header><div id="mm"></div>`;
    MindMap($('#mm'), { t: SUB.name, d: `${SUB.chapters ? `${SUB.chapters.length} ${SUB.plainChapters ? 'parts' : 'chapters in book order'}` : `${SUB.areas.length} areas`}, ${SUB.order.length} ${SUB.unitWord || 'units'}, ${SUB.full} marks in the written paper.`, c: groupsOf(SUB).map(g => { const one = g.us.length === 1 && SUB.chapters, k = g.us.map(u => treeOf(u[2])); return { t: g.t, d: one ? k[0].d : g.m ? cap(g.m) + ' of the ' + SUB.full + '-mark paper.' : g.us.map(u => u[0]).join(', ') + '.', go: one ? k[0].go : undefined, c: one ? k[0].c : k }; }) }, { math, term, open: 1 });
  }
  function unitPage(u) {
    const ts = TS.filter(t => t.unit === u); if (ts.length === 1) { T = ts[0]; BASE = base(T); return topic('learn'); }
    main.innerHTML = `<header class="head"><h1>${UNIT[u][0]}</h1><p class="lead">${UNIT[u][3]} This unit has two parts. Start with the first.</p></header><div class="tiles big">${ts.map(tile).join('')}</div>`; pics();
  }
  function formulas() {
    const us = groupsOf(SUB).flatMap(g => g.us).filter(u => TS.some(t => t.unit === u[2] && t.learn.some(s => s.b.some(b => b[0] === 'formula'))));
    const cards = u => TS.filter(t => t.unit === u[2]).flatMap(t => t.learn.flatMap(s => s.b.filter(b => b[0] === 'formula').map(b => `<div class="fcard" data-act="peek"><h4>${math(b[1])}</h4><button type="button" class="peek">Show</button><div>${term(b[2])}</div></div>`))).join('');
    main.innerHTML = `<header class="head"><h1>${SUB.sheet}</h1><p class="lead">Hide them, say each one aloud, then tap to check yourself. Or let the quiz pick them at random until you know every one.</p><div class="btns"><button type="button" class="btn" data-act="fquiz">Quiz me</button><button type="button" class="btn quiet" data-act="cover" aria-pressed="false">Hide all</button></div></header><div id="fq" class="fq" hidden></div><label for="fs-s">Find a formula</label><input id="fs-s" type="search" class="search" autocomplete="off" placeholder="Example: ${esc(({ physics: 'momentum', chemistry: 'mole', maths: 'Simpson', biology: 'energy', computer: 'byte', english: 'letter', nepali: 'पत्र' })[SUB.id] || 'name')}"><nav class="fchips" aria-label="Jump to a chapter">${us.map(u => `<a href="#f-${u[2]}" data-act="fjump">${u[0]}</a>`).join('')}</nav><div id="fs">${groupsOf(SUB).map((g, i) => { const h = g.us.filter(u => us.includes(u)); return h.length ? `<section class="area a${i % 5}"><h2>${g.t}</h2>${h.map(u => `<h3 id="f-${u[2]}"><a href="#/${SUB.id}/${u[2]}">${u[0]}</a></h3><div class="fgrid">${cards(u)}</div>`).join('')}</section>` : ''; }).join('')}</div><p id="fs-none" hidden>No formula matches. Try one word.</p>`;
  }
  /* task 245: numericals bank (data/numericals.js, built by tests/make-numericals.js). One chapter per page, working shown a step at a time */
  const NUMS = window.NUMERICALS || [], LV = ['Warm-up', 'Standard', 'Board level'];
  const numUnits = () => SUB.order.filter(u => NUMS.some(n => n[0] === u));
  const numsOf = u => NUMS.filter(n => n[0] === u).map((n, j) => ({ id: u + '-' + (j + 1), l: n[1], q: n[2], s: n[3], a: n[4] }));
  const unitTitle = u => (SUB.areas.flatMap(a => a[1]).find(x => x[2] === u) || [u])[0];
  const numName = () => SUB.id === 'maths' ? 'Practice problems' : 'Numericals';
  const numSum = u => { const l = numsOf(u); return [l.filter(n => S.nm[n.id]).length, l.length]; };
  /* task 270: every numerical is worked as numbered steps, each with what to do. The working itself is the bank's own line; a chain such as v = u + at = 10 + 2 × 5 = 20 m/s
     is set out line by line. The bank writes ~ for "not" and may hold powers as ^{-5}, so it goes through nmT and never straight to the page. */
  const nmT = s => math(esc(s).replace(/~/g, '∼').replace(/\^(⅓|½|¼|Δn)/g, '^{$1}'));
  const nmChain = x => { if (/[;:→⇒]|\b(so|and|or|if|since|because|gives|then)\b|, [A-Za-z]/.test(x)) return null; const out = []; let d = 0, cur = ''; for (let i = 0; i < x.length; i++) { const c = x[i]; if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--; if (!d && x.startsWith(' = ', i)) { out.push(cur); cur = ''; i += 2; } else cur += c; } out.push(cur); return out.length > 2 ? out : null; };
  const nmDo = x => { if (/^(([TF] )+[TF]|[a-z] = [TF](, [a-z] = [TF])*):/.test(x)) return 'Fill in this row'; if (/→|⇌/.test(x) && SUB.id === 'chemistry') return 'Use the equation'; const p = x.split(' = '); if (p.length < 2) return 'Think it through'; if (!nmChain(x) && /\b(so|gives|no|let|where|since|because|is|are)\b/i.test(x)) return 'Work it out'; const num = /\d/, op = /[×÷+−/√()]/, bare = p[1].replace(/[₀-₉²³¹⁰⁴-⁹½⅓¼]/g, '').replace(/\{?[\^_]\{?-?\d*\}?/g, ''); const let1 = p[1].match(/[A-Za-zΑ-Ωα-ω]/); if (p.length > 2 && let1 && !/\d{2}/.test(bare)) return 'Write the formula and put in the values'; if (p.length === 2 && let1 && !num.test(bare)) return 'Write the formula'; if (op.test(p[1]) && num.test(p[1])) return 'Put in the values and work it out'; return 'Work it out'; };
  const NMG = /(?:[A-Za-zα-ωΑ-Ω][₀-₉]? = )?[−-]?\d[\d ]*(?:[.,]\d+)?(?: ?× ?10(?:[⁰¹²³⁴-⁹⁻]+|\^\{?-?\d+\}?))?(?:°C|°| ?%| (?:[kcmμnMG]?(?:m|g|s|N|J|W|K|Pa|V|A|C|F|Hz|eV|L|T|Ω|mol)\b(?:[²³⁻¹]|\^\{?-?\d\}?)*(?:[/ ](?:[kcmμn]?(?:m|g|s|K|N|C|V|kg|mol|min|h)\b(?:[²³⁻¹]|\^\{?-?\d\}?)*))*|minutes?\b|hours?\b|days?\b|litres?\b|atm\b|cm³))|(?<![A-Za-z_])[A-Za-zα-ωΑ-Ω][₀-₉ₐ-ₜ]? = [−-]?\d+(?:\.\d+)?(?: ?× ?10(?:[⁰¹²³⁴-⁹⁻]+|\^\{?-?\d+\}?))?(?: ?\/K| u\b)?/g;
  const nmGiven = q => [...new Set((q.match(NMG) || []).map(x => x.trim()))].slice(0, 7);
  const nmSteps = (n, hide) => { const g = SUB.id === 'physics' || SUB.id === 'chemistry' ? nmGiven(n.q) : [], h = hide ? ' hidden' : '', rows = g.length > 1 ? [['Write what is given', `<span class="nm-g">${g.map(x => `<i>${nmT(x)}</i>`).join('')}</span>`]] : [];
    n.s.forEach(x => { const c = nmChain(x); rows.push([nmDo(x), c ? `<span class="nm-c${c[0].length > 12 ? ' lg' : ''}"><span>${nmT(c[0])}</span>${c.slice(1).map(y => `<span>= ${nmT(y)}</span>`).join('')}</span>` : `<span class="nm-w">${nmT(x)}</span>`]); });
    return `<ol class="nm-s">${rows.map(r => `<li${h}><b class="nm-d">${r[0]}</b>${r[1]}</li>`).join('')}</ol><p class="nm-a"${h}><b>${/\d\s*[a-zA-Z%°Ω]/.test(n.a) ? 'Answer, with its unit' : 'Answer'}</b><span>${nmT(n.a)}</span></p>`; };
  const nmHow = () => `<details class="cardbox a-blue nm-how"><summary><span class="hc-i">${ic('steps')}</span><span class="ac-x"><strong>How to solve any of these</strong><small>The same five steps every time</small></span></summary><ol class="nm-s"><li><b class="nm-d">Read it twice</b><span class="nm-w">Underline every value and what you must find.</span></li><li><b class="nm-d">Write what is given</b><span class="nm-w">Give each value its symbol and change it to the right unit (cm to m, g to kg, °C to K where the formula needs it).</span></li><li><b class="nm-d">Write the formula first</b><span class="nm-w">The formula itself usually earns a mark, even if the sum goes wrong.</span></li><li><b class="nm-d">Put in the values, one line at a time</b><span class="nm-w">Do not jump: each line can earn a mark.</span></li><li><b class="nm-d">Answer with its unit</b><span class="nm-w">Then ask yourself: is this size possible?</span></li></ol></details>`;
  function numericals(u) {
    const us = numUnits(); if (!us.length) { main.innerHTML = '<h1>This page does not exist</h1><p><a href="#/">Go to home</a></p>'; return; }
    if (!us.includes(u)) u = us.find(x => { const [d, t] = numSum(x); return d < t; }) || us[0];
    const list = numsOf(u), [d, t] = numSum(u), nx = us[us.indexOf(u) + 1];
    const per = Math.min(...us.map(x => numsOf(x).length));
    main.innerHTML = `<header class="head"><h1>${numName()}</h1><p class="lead">At least ${per} in ${us.length < SUB.order.length ? `each of the ${us.length} chapters with calculations` : 'every chapter'}, from warm-up to board level, all with full working. Solve each on paper first, then open the working one step at a time. Tick the ones you solved on your own.</p></header>
      <nav class="nm-ch" aria-label="Chapters">${us.map(x => { const [a, b] = numSum(x); return `<a href="#/${SUB.id}/numericals/${x}"${x === u ? ' aria-current="page"' : ''}>${esc(unitTitle(x))} <small>${a}/${b}</small></a>`; }).join('')}</nav>
      <h2>${esc(unitTitle(u))}</h2><p class="soft" id="nm-sum">${d} of ${t} solved in this chapter.</p>
      ${nmHow()}${list.map((n, j) => `<article class="nm${S.nm[n.id] ? ' done' : ''}" data-id="${n.id}"><p class="nm-l l${n.l}">${LV[n.l - 1]}</p><p class="nm-q"><b>${j + 1}.</b> ${nmT(n.q)}</p>${SUB.id === 'physics' ? (t => easyBox(t, partFor(t.id, n.q, n.s.join(' ')), n.q, 1, n.s.join(' ')))(TS.find(t => t.unit === u)) : ''}${nmSteps(n, 1)}<div class="btns"><button type="button" class="btn quiet" data-act="nmStep">Show step 1</button><button type="button" class="btn quiet" data-act="nmAll">Show all the working</button><button type="button" class="btn quiet nm-tick" data-act="nmDone" aria-pressed="${!!S.nm[n.id]}">${S.nm[n.id] ? 'Solved ✓' : 'I solved it'}</button></div></article>`).join('')}
      ${nx ? `<p><a class="btn" href="#/${SUB.id}/numericals/${nx}">Next chapter: ${esc(unitTitle(nx))}</a></p>` : ''}`;
  }
  /* task 246: reactions bank (data/reactions.js): chapter chips, search, flashcards that hide the products, and a "what forms?" quiz */
  const RXS = (window.REACTIONS || []).map((r, i) => { const m = r[2].replace(/^~|~$/g, '').split(/\s*([→⇌])\s*/); return { i, u: r[0], n: r[1], l: m[0], ar: m[1], r: m[2], c: r[3], note: r[4] }; });
  const rxUnits = () => SUB.order.filter(u => RXS.some(x => x.u === u));
  let RQ = null;
  const rxCard = x => `<article class="rx" data-i="${x.i}" data-act="rxPeek"><h3>${math(x.n)}</h3><p class="rx-eq">${math('~' + x.l + '~')} <span class="rx-ar">${x.ar}</span> <span class="rx-p">${math('~' + x.r + '~')}</span></p><p class="rx-c"><b>Conditions:</b> ${math(x.c)}</p><p class="rx-n">${math(x.note)}</p></article>`;
  function reactions(u) {
    const us = rxUnits(); if (!us.length) { main.innerHTML = '<h1>This page does not exist</h1><p><a href="#/">Go to home</a></p>'; return; }
    if (u && !us.includes(u)) u = ''; RQ = null;
    const list = RXS.filter(x => (!u || x.u === u) && us.includes(x.u));
    main.innerHTML = `<header class="head"><h1>Reactions</h1><p class="lead">Every reaction in the Class 11 course, balanced, with its conditions. Use flashcards to hide the products and say them before you tap, or let the quiz test you.</p>
      <div class="btns"><button type="button" class="btn quiet" data-act="rxHide" aria-pressed="false">Flashcards: hide products</button><button type="button" class="btn" data-act="rxQuiz">Quiz me: 10 reactions</button></div></header>
      <nav class="nm-ch" aria-label="Chapters"><a href="#/${SUB.id}/reactions"${!u ? ' aria-current="page"' : ''}>All <small>${RXS.filter(x => us.includes(x.u)).length}</small></a>${us.map(x => `<a href="#/${SUB.id}/reactions/${x}"${x === u ? ' aria-current="page"' : ''}>${esc(unitTitle(x))} <small>${RXS.filter(y => y.u === x).length}</small></a>`).join('')}</nav>
      <div id="rxq" hidden></div>
      <label class="rx-search">Search reactions <input type="search" id="rx-s" placeholder="e.g. chlorine, Haber, ethene, test for"></label><p class="soft" id="rx-cn">${list.length} reactions.</p>
      <div id="rx-list">${list.map(rxCard).join('')}</div>`;
  }
  const rxPlain = x => (x.n + ' ' + x.l + ' ' + x.r + ' ' + x.c + ' ' + x.note).toLowerCase();
  function rxFilter(v) { const w = v.toLowerCase().trim().split(/\s+/).filter(Boolean); let n = 0; $$('#rx-list .rx').forEach(el => { const on = w.every(t => rxPlain(RXS[+el.dataset.i]).includes(t)); el.hidden = !on; if (on) n++; }); $('#rx-cn').textContent = n ? `${n} reactions.` : 'No reaction matches. Try a shorter word.'; }
  function rqShow() { const box = $('#rxq'), q = RQ.l[RQ.k]; if (!q) { box.innerHTML = `<h2>Quiz finished</h2><p class="lead">You got ${RQ.ok} of ${RQ.l.length}.</p><div class="btns"><button type="button" class="btn" data-act="rxQuiz">Another 10</button><button type="button" class="btn quiet" data-act="rxQuit">Close the quiz</button></div>`; return; }
    box.innerHTML = `<p class="soft">Question ${RQ.k + 1} of ${RQ.l.length} · ${math(q.x.n)}</p><p class="rx-eq">${math('~' + q.x.l + '~')} <span class="rx-ar">${q.x.ar}</span> ?</p><p class="rx-c"><b>Conditions:</b> ${math(q.x.c)}</p><div class="rx-opts">${q.o.map((o, j) => `<button type="button" class="btn quiet" data-act="rxAns" data-j="${j}">${math('~' + o + '~')}</button>`).join('')}</div><div id="rxf" aria-live="polite"></div>`; }
  /* task 247: exam favourites from data/exam-focus.js. Each point is matched to our own exam question and booklet question on it by shared words;
     strong matches on points that come up almost every year (band 3) get an "Asked often" label */
  const XF = window.EXAMFOCUS || {}, XFT = { def: 'Definition or statement', why: 'Reason', der: 'Derivation', num: 'Numerical', diag: 'Diagram', rxn: 'Reactions', long: 'Long answer' };
  const XFB = ['', 'Sometimes asked', 'Asked often', 'Asked almost every year'];
  const XSTOP = new Set('the a an is are of in on to and or its be this that what why how when for with from by as at into than then their them they which who using use used show write explain define state give find two one between about each your our any short note notes example examples र को का की मा ले लाई गर्नुहोस् लेख्नुहोस्'.split(' '));
  const xw = s => new Set(String(s).toLowerCase().normalize('NFC').replace(/<[^>]+>|~|`/g, ' ').replace(/[^\p{L}\p{M}\p{N} ]+/gu, ' ').split(/\s+/).filter(w => w.length > 2 && !XSTOP.has(w)).map(w => w.replace(/ies$/, 'y').replace(/(?<!s)s$/, '')));
  const xsc = (a, b) => { let n = 0; for (const w of a) if (b.has(w)) n++; return n; }, xgood = (n, a) => n >= 3 || (n >= 2 && n >= a.size * .5);
  let XFC = null;
  const XFM = () => {
    if (XFC && XFC.books === !bkWait) return XFC;
    const ex = new Set(), bk = new Set(), m = {}, ew = {};
    for (const [sub, list] of Object.entries(XF)) list.forEach((e, i) => {
      const w = xw(e[1]); let be = null, bs = 0, bb = null, bbs = 0;
      for (const t of TS.filter(t => t.unit === e[0])) for (const x of t.exam) { const n = xsc(w, ew[x.id] || (ew[x.id] = xw((x.stem || '') + ' ' + x.parts.map(p => p[0]).join(' ')))); if (n > bs) { bs = n; be = [t, x]; } }
      const b = BK[sub]; if (b && !bkWait) for (const c of b.ch.filter(c => c.u === e[0])) for (const q of c.qs) { const n = xsc(w, xw((q.st || '') + ' ' + q.q)); if (n > bbs) { bbs = n; bb = [c, q]; } }
      const r = { e: xgood(bs, w) ? be : null, b: xgood(bbs, w) ? bb : null }; m[sub + ':' + i] = r;
      if (e[3] === 3) { if (r.e) ex.add(r.e[1].id); if (r.b) bk.add(r.b[1].id); }
    });
    return XFC = { books: !bkWait, ex, bk, m };
  };
  const xfList = () => (XF[SUB.id] || []).map((e, i) => ({ u: e[0], t: e[1], k: e[2], b: e[3], id: SUB.id + ':' + i })).filter(x => SUB.order.includes(x.u));
  const xfKey = x => x.u + '|' + x.t;
  const xfTile = (h, t) => (XF[SUB.id] || []).some(e => e[0] === t.unit && e[3] === 3) ? h.replace('</b>', '</b><em class="often">Asked often</em>') : h;
  const xfSum = () => { const l = xfList(); return [l.filter(x => S.xf[xfKey(x)]).length, l.length]; };
  function important() {
    const l = xfList(); if (!l.length) { main.innerHTML = '<h1>This page does not exist</h1><p><a href="#/">Go to home</a></p>'; return; }
    const M = XFM().m, [d, n] = xfSum(), ord = x => SUB.order.indexOf(x.u);
    const go = x => { const r = M[x.id] || {}, ts = TS.filter(t => t.unit === x.u), out = [];
      if (r.e) out.push(`<a href="${base(r.e[0])}exam">Our exam question on it</a>`); else if (ts[0]) out.push(`<a href="${base(ts[0])}exam">Exam questions for this ${oneUnit()}</a>`);
      if (r.b) out.push(`<a href="#/${SUB.id}/booklet/${r.b[0].n}">Booklet ${esc(r.b[0].lab || BK[SUB.id].lab || 'chapter')} ${esc(r.b[0].n)}, question ${esc(r.b[1].n)}</a>`);
      if (x.k === 'num' && numUnits().includes(x.u)) out.push(`<a href="#/${SUB.id}/numericals/${x.u}">${numName()}</a>`);
      if (x.k === 'rxn' && rxUnits().includes(x.u)) out.push(`<a href="#/${SUB.id}/reactions/${x.u}">Reactions</a>`);
      return out.join(''); };
    const item = x => `<li class="xf${S.xf[xfKey(x)] ? ' done' : ''}" data-k="${esc(xfKey(x))}"><p class="xf-t">${math(x.t)}</p><p class="xf-m">${XFT[x.k]}, <a href="#/${SUB.id}/${x.u}">${esc(UNIT[x.u][0])}</a></p><p class="xf-go">${go(x)}</p><button type="button" class="btn quiet xf-tick" data-act="xfTick" aria-pressed="${!!S.xf[xfKey(x)]}">${S.xf[xfKey(x)] ? 'I can answer this ✓' : 'I can answer this'}</button></li>`;
    main.innerHTML = `<header class="head"><h1>Important questions</h1><p class="lead">What Grade 11 ${esc(SUB.name)} papers ask again and again, most asked first. NEB publishes no official list, so this comes from past papers, teachers' lists and the CDC marks grid: a guide, not a promise. Each point links to our own practice question on it.</p><p class="soft" id="xf-sum">${d} of ${n} ready.</p></header>
      ${[3, 2, 1].map(b => { const g = l.filter(x => x.b === b).sort((p, q) => ord(p) - ord(q)); return g.length ? `<section class="xf-g"><h2>${XFB[b]} <small>${g.length}</small></h2><ol class="xf-l">${g.map(item).join('')}</ol></section>` : ''; }).join('')}`;
  }
  /* task 252: syllabus coverage. Every CDC unit and its parts (topics), with what the site holds for each, as filled bars.
     A part meets the minimum with at least 1 lesson, 5 quiz questions and 2 exam questions (CV_MIN). */
  const CV_MIN = { learn: 1, quiz: 5, exam: 2 }, CV_FULL = { learn: 4, quiz: 20, exam: 6, cards: 20, bk: 10, nm: 10, rx: 10 };
  const cvBk = t => { const b = BK[SUBOF[t.unit].id]; return b && !bkWait ? b.ch.reduce((n, c) => n + c.qs.filter(q => q.t === t.id).length, 0) : null; };
  const cvOf = t => ({ learn: t.learn.length, quiz: t.quiz.length, exam: t.exam.length, cards: t.cards.length, bk: cvBk(t) });
  const cvOk = c => c.learn >= CV_MIN.learn && c.quiz >= CV_MIN.quiz && c.exam >= CV_MIN.exam;
  const cvSum = (sub = SUB) => { const ts = sub.ts || TS.filter(t => SUBOF[t.unit] === sub); return { n: ts.length, ok: ts.filter(t => cvOk(cvOf(t))).length }; };
  const cvBar = (label, n, full, min) => n == null ? '' : `<span class="cv-i${min != null && n < min ? ' low' : ''}"><span class="cv-l">${label}</span><span class="cv-b" aria-hidden="true"><i style="width:${Math.min(100, Math.round(100 * n / full))}%"></i></span><b>${n}</b></span>`;
  function coverage() {
    const all = cvSum(), word = SUB.unitWord || 'units', hasBk = !!(BK[SUB.id] && !bkWait);
    main.innerHTML = `<header class="head"><h1>Syllabus coverage</h1><p class="lead">Every CDC ${oneUnit()} of ${SUB.name} and its parts, with what this site has for each. A part meets the minimum with at least ${CV_MIN.learn} lesson, ${CV_MIN.quiz} quiz questions and ${CV_MIN.exam} exam questions.</p>
      ${bar(Math.round(100 * all.ok / all.n), 'Parts that meet the minimum')}<p class="soft"><b>${all.ok} of ${all.n} parts</b> meet the minimum${all.ok === all.n ? '.' : `; the ones below it are marked “Below the minimum”.`} Bars are full at ${CV_FULL.learn} lessons, ${CV_FULL.quiz} quiz questions and ${CV_FULL.exam} exam questions.${BK[SUB.id] && !hasBk ? ' Homework booklet counts appear once the booklet has loaded.' : ''}</p></header>
      ${groupsOf(SUB).map((g, i) => `<section class="area a${i % 5} cv-area"><h2>${g.t}${g.m ? `<span>${g.m}</span>` : ''}</h2>${g.us.map(u => { const ts = SUB.ts.filter(t => t.unit === u[2]), nm = NUMS.filter(n => n[0] === u[2]).length, rx = RXS.filter(x => x.u === u[2]).length, co = COUT.filter(x => x[0] === u[2]).length;
        return `<div class="cv-u"><h3>${cap(oneUnit())} ${SUB.order.indexOf(u[2]) + 1}. ${math(u[0])}</h3>${co ? `<p class="cv-extra"><a href="#/computer/output/${u[2]}">${co} predict-the-output programs</a></p>` : ''}${nm || rx ? `<p class="cv-extra">${nm ? `<a href="#/${SUB.id}/numericals/${u[2]}">${nm} ${SUB.id === 'maths' ? 'practice problems' : 'numericals'}</a>` : ''}${nm && rx ? ' · ' : ''}${rx ? `<a href="#/${SUB.id}/reactions/${u[2]}">${rx} reactions</a>` : ''}</p>` : ''}
          <ul class="cv-ts">${ts.map(t => { const c = cvOf(t), ok = cvOk(c); return `<li class="cv-t${ok ? '' : ' cv-low'}" data-cv="${t.id}"><a href="${base(t)}learn">${math(t.title)}</a> <small>${ok ? 'Meets the minimum' : 'Below the minimum'}</small><div class="cv-bars">${cvBar('Lessons', c.learn, CV_FULL.learn, CV_MIN.learn)}${cvBar('Quiz', c.quiz, CV_FULL.quiz, CV_MIN.quiz)}${cvBar('Exam', c.exam, CV_FULL.exam, CV_MIN.exam)}${cvBar('Cards', c.cards, CV_FULL.cards)}${cvBar('Booklet', c.bk, CV_FULL.bk)}</div></li>`; }).join('')}</ul></div>`; }).join('')}</section>`).join('')}`;
  }
  /* task 255: "Predict the output" for C. Programs and outputs come from data/c-output.js (made by tests/make-coutput.js with the site's C runner).
     Spaces at the end of a line and blank lines at the end do not count when an answer is checked. */
  const COUT = window.COUT || [], CO_U = ['c-basics', 'c-control', 'c-arrays'];
  const coOf = u => COUT.filter(x => x[0] === u).map((x, j) => ({ id: u + '-o' + (j + 1), u, l: x[1], t: x[2], code: x[3], out: x[4], why: x[5] }));
  const coFind = id => coOf(id.replace(/-o\d+$/, '')).find(p => p.id === id);
  const coNorm = s => s.replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
  const coSame = (a, b) => coNorm(a) === coNorm(b);
  function cOutput(u) {
    if (SUB.id !== 'computer' || !COUT.length) { main.innerHTML = '<h1>This page does not exist</h1><p><a href="#/">Go to home</a></p>'; return; }
    if (!CO_U.includes(u)) u = CO_U.find(x => coOf(x).some(p => !S.co[p.id])) || CO_U[0];
    const list = coOf(u), done = l => l.filter(p => S.co[p.id]).length, nx = CO_U[CO_U.indexOf(u) + 1];
    main.innerHTML = `<header class="head"><h1>Predict the output</h1><p class="lead">${COUT.length} short C programs from the Class 11 chapters. Work out on paper exactly what each one prints, type it in the box and check. Board papers often ask you to write the output of a program. Spaces at the end of a line do not count.</p></header>
      <nav class="nm-ch" aria-label="Chapters">${CO_U.map(x => { const l = coOf(x); return `<a href="#/computer/output/${x}"${x === u ? ' aria-current="page"' : ''}>${esc(unitTitle(x))} <small>${done(l)}/${l.length}</small></a>`; }).join('')}</nav>
      ${list.map((p, j) => `<section class="co${S.co[p.id] ? ' done' : ''}" data-id="${p.id}"><p class="nm-l">${LV[p.l - 1]}</p><h2>${j + 1}. ${esc(p.t)}</h2><figure class="code"><pre><code>${paintCode(p.code)}</code></pre></figure>
        <label class="co-lab" for="co-${p.id}">What does it print?</label><textarea id="co-${p.id}" class="co-in" rows="3" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off"></textarea>
        <div class="btns"><button type="button" class="btn" data-act="coCheck">Check my answer</button><button type="button" class="btn quiet" data-act="coShow">Show the output</button></div><p class="co-fb" aria-live="polite">${S.co[p.id] ? 'Solved ✓' : ''}</p>
        <div class="co-ans" hidden><pre class="out"><b>Output</b>\n${esc(p.out)}</pre><p>${esc(p.why)}</p></div></section>`).join('')}
      ${nx ? `<p><a class="btn quiet" href="#/computer/output/${nx}">Next chapter: ${esc(unitTitle(nx))}</a></p>` : ''}`;
  }
  /* task 258: "Differentiate between A and B" drill, built from the comparison tables already in our lessons (no new facts).
     A comparison table has 3 columns and a first heading that is empty or names the basis (point, basis, feature, property).
     DF_SKIP lists the 3-column tables that are not comparisons (a trend table, example tables, method steps). */
  const DF_SKIP = new Set(['periodic-table/trends#3', 'states-of-matter/solids#1', 'number-system/complements#2', 'programming/codes#1', 'programming/codes#2', 'm-curves/explog#2']);
  const DF = TS.flatMap(t => t.learn.flatMap(l => l.b.map((b, k) => [b, k]).filter(([b, k]) => b[0] === 'table' && Array.isArray(b[1]) && b[1].length === 3 && b[2].length >= 2 && !/^(weak|what each says|she offers)/i.test(b[1][1]) /* tables that are not a pair of terms */ && /^(|point|basis|feature|property)$/i.test(String(b[1][0]).trim()) && !DF_SKIP.has(`${t.id}/${l.id}#${k}`))
    .map(([b, k]) => ({ id: `${t.id}/${l.id}#${k}`, t, l, h: b[1], rows: b[2] }))));
  const dfOf = (sub = SUB) => DF.filter(d => SUBOF[d.t.unit] === sub);
  const dfName = s => String(s).replace(/\s*\([^)]*\)\s*$/, '');
  function differences() {
    const list = dfOf(); if (list.length < 2) { main.innerHTML = '<h1>This page does not exist</h1><p><a href="#/">Go to home</a></p>'; return; }
    const known = list.filter(d => S.df[d.id]).length;
    main.innerHTML = `<header class="head"><h1>Differences</h1><p class="lead">“Differentiate between …” is one of the most common board questions. Each card is a comparison from our ${SUB.name} lessons. For every point, say or write both sides first, then show the row to check.</p>
      ${bar(Math.round(100 * known / list.length), 'Comparisons you know')}<p class="soft" id="df-n">${known} of ${list.length} comparisons ticked as known.</p></header>
      ${list.map(d => `<section class="df${S.df[d.id] ? ' done' : ''}" data-id="${esc(d.id)}"><h2>Differentiate between ${math(dfName(d.h[1]))} and ${math(dfName(d.h[2]))}</h2><p class="soft">From <a href="${base(d.t)}learn/${d.l.id}">${math(d.t.title)}: ${math(d.l.h)}</a></p>
        <table><thead><tr><th scope="col">${d.h[0] ? math(d.h[0]) : 'Point'}</th><th scope="col">${math(d.h[1])}</th><th scope="col">${math(d.h[2])}</th></tr></thead><tbody>${d.rows.map(r => `<tr><th scope="row">${math(r[0])}<br><button type="button" class="link df-s" data-act="dfRow">Show</button></th>${r.slice(1, 3).map(c => `<td><span class="df-c" hidden>${term(c)}</span></td>`).join('')}</tr>`).join('')}</tbody></table>
        <div class="btns"><button type="button" class="btn quiet" data-act="dfAll">Show all</button><button type="button" class="btn quiet" data-act="dfKnow" aria-pressed="${!!S.df[d.id]}">${S.df[d.id] ? 'Known ✓' : 'I knew it'}</button></div></section>`).join('')}`;
  }
  /* physics help above every exam-style answer: the idea in easy words (data/physics-easy.js), the words and units of the question decoded, and the lesson's own diagram that fits the question best, on white paper for copying */
  const EZF = {}, EZX = new Set('left right shows show both same line point with from that this each find'.split(' '));
  const ezFigs = t => EZF[t.id] || (EZF[t.id] = t.learn.flatMap(l => l.b.filter(b => b[0] === 'fig').map(b => ({ l, b, w: xw((b[2] || '') + ' ' + (b[1].alt || '') + ' ' + l.h.replace(/[,;:]/g, ' ')) }))));
  const ezFig = (t, L, txt) => { const w = new Set([...xw(txt.replace(/[{}~^_]|\/\//g, ' '))].filter(x => !EZX.has(x) && !/^\d+$/.test(x)));
    const l = ezFigs(t).filter(f => !L || f.l === L).map(f => [f, xsc(w, f.w)]).sort((a, b) => b[1] - a[1] || /\d/.test(a[0].b[2] || '') - /\d/.test(b[0].b[2] || ''))[0]; return l && (L || l[1] >= 3) ? l[0].b : null; };
  /* a question that fits no single lesson part for certain still gets the closest one of its chapter; the box names that part */
  const EZL = {}, ezPool = u => EZL[u] || (EZL[u] = (() => { const l = TS.filter(t => t.unit === u).flatMap(t => t.learn.map(l => ({ t, l, h: xw(l.h), e: xw(((PHYEASY[t.id] || {})[l.id] || []).join(' ')), b: xw(JSON.stringify(l.b.map(b => b[0] === 'fig' ? b[2] : b)).replace(/\\[nu"]/g, ' ')) })));
    const df = {}; l.forEach(x => new Set([...x.h, ...x.e, ...x.b]).forEach(w => { df[w] = (df[w] || 0) + 1; })); return { l, avg: l.reduce((a, x) => a + x.b.size, 0) / l.length, idf: w => df[w] ? Math.log((l.length + 1) / df[w]) : 0 }; })());
  const ezNear = (t, txt, ans) => { const { l, avg, idf } = ezPool(t.unit), sc = (ws, k) => l.map(x => [...ws].reduce((a, w) => a + k * idf(w) * ((x.h.has(w) ? 3 : 0) + (x.e.has(w) ? 1.5 : 0) + (x.b.has(w) ? 1 / Math.sqrt(x.b.size / avg) : 0)), 0));
    const c = s => xw(String(s || '').replace(/[{}~^_√]|\/\//g, ' ')), a = sc(c(txt), 1), b = sc(c(ans), .3), r = l.map((x, i) => [x, a[i] + b[i]]).sort((p, q) => q[1] - p[1])[0]; return r && r[1] > 1 ? r[0] : null; };
  const EZU = [[/([\d.]+) ?km\/h\b/g, v => `${v} km/h = ${v} ÷ 3.6 = ${P.fmt(v / 3.6, 2)} m/s`], [/([\d.]+) ?cm\b(?![²³^\/])/g, v => `${v} cm = ${v} ÷ 100 = ${P.fmt(v / 100, 5)} m`], [/([\d.]+) ?mm\b(?![²³^\/])/g, v => `${v} mm = ${v} ÷ 1000 = ${P.fmt(v / 1000, 6)} m`], [/([\d.]+) ?g\b(?![\/ ]?(cm|mol))/g, v => `${v} g = ${v} ÷ 1000 = ${P.fmt(v / 1000, 6)} kg`], [/([\d.]+) ?(?:minutes?|min)\b/g, v => `${v} min = ${v} × 60 = ${P.fmt(v * 60, 2)} s`]];
  const ezRead = (t, txt) => { const q = txt.replace(/<[^>]+>/g, ''), o = [];
    (window.PHYCLUE || []).forEach(([re, m, ts]) => { const k = (!ts || ts.split(' ').includes(t.id)) && re.exec(q); if (k) o.push(`“${esc(k[0])}” means ${term(m)}.`); });
    if (!/^(mirrors|lenses|refraction|prisms|vectors|dispersion)$/.test(t.id)) EZU.forEach(([re, f]) => { [...new Set([...q.matchAll(re)].map(m => m[1]))].filter(v => /\d$/.test(v)).slice(0, 2).forEach(v => o.push(`Change the unit if the formula needs SI: ${f(+v)}.`)); });
    if (/^(ideal-gas|heat-flow)$/.test(t.id)) { const m = /([−-]?\d+(?:\.\d+)?) ?°C/.exec(q); if (m && t.id === 'ideal-gas') { const v = +m[1].replace('−', '-'); o.push(`Use kelvin for a gas: ${m[1]} °C = ${m[1]} + 273 = ${P.fmt(v + 273, 2)} K.`); } }
    return o.slice(0, 6); };
  const easyBox = (t, L, txt, num, ans) => { if (!window.PHYEASY || !t || !PHYEASY[t.id]) return ''; if (!L) { const n = ezNear(t, txt, ans); if (n) { t = n.t; L = n.l; } } const D = PHYEASY[t.id], e = L && D[L.id], f = ezFig(t, L, txt), r = num ? ezRead(t, txt) : []; if (!e && !f && !r.length) return '';
    return `<details class="ez"><summary>Make it easy${f ? ' + diagram to copy' : ''}</summary>${e ? `<h4>In easy words: ${math(L.h)}</h4><p>${term(e[0])}</p>${e[1] ? `<h4>${num ? 'Formulas for this part' : 'Formula in words'}</h4><ul class="ez-f">${(i => i < 0 || !e[1].slice(0, i).includes('=') ? e[1].split('; ') : [e[1].slice(0, i), ...e[1].slice(i + 2).split(/, (?=[^,]*=)/)])(e[1].indexOf(': ')).map(x => `<li>${term(x)}</li>`).join('')}</ul>` : ''}` : ''}${r.length ? `<h4>What the words tell you</h4><ul>${r.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${f ? `<h4>Diagram to copy</h4><div class="ez-d">${fig(f[1], f[2])}</div>${/\d ?(°|cm|m\b|kg|N\b|V\b|s\b|g\b|A\b)/.test((f[2] || '') + ' ' + (f[1].alt || '')) ? '<p><b>Note:</b> the numbers in this picture are an example. Write the numbers of your own question.</p>' : ''}<p class="soft">Use a sharp pencil and a ruler. Draw the main shape first, then the arrows, then write every label.</p>` : ''}</details>`; };
  const ezNum = s => /=/.test(s) || /\d/.test(s) && /\b(calculate|find|how (much|many|far|long|fast)|what is the)\b/i.test(s);
  const numBody = (n, t) => `<details class="doubt"><summary>${nmT(n.q)}</summary>${easyBox(t, partFor(t.id, n.q, n.s.join(' ')), n.q, 1, n.s.join(' '))}${nmSteps(n)}</details>`;
  /* task 259: every exam-style question we hold for a chapter (exam set, homework booklet, numericals or practice problems), ranked for the exam.
     Score: a match with a point from exam-focus.js (band x 4), how many other questions in the chapter ask nearly the same thing (up to 4 x 1.5),
     marks or level (up to 3), and where it comes from (booklet 1.5: the college sets it; exam set 1). Tiers are cut inside each chapter:
     the top 30 % and every match with a band-3 point are "Top priority", the next 40 % "Next priority", the rest "Extra practice". */
  const PQT = ['Top priority', 'Score booster', 'Do it later', 'Additional'], PQC = ['pq-1', 'pq-2', 'pq-3', 'pq-4'], PQD = ['Do these first: they come up most.', 'Strong mark earners once the top ones are done.', 'Worth doing, but they can wait until the end.', 'Extra practice if you have time.'];
  const PQC_ = {};
  const pqOf = u => {
    const key = u + (bkWait ? ':w' : ''); if (PQC_[key]) return PQC_[key];
    const sub = SUBOF[u], ts = TS.filter(t => t.unit === u), out = [];
    ts.forEach(t => t.exam.forEach(e => out.push({ id: 'e:' + e.id, k: 'exam', t, e, txt: (e.stem || '') + ' ' + e.parts.map(p => p[0]).join(' '), mk: e.marks, ans: JSON.stringify(e.parts.map(p => p[1].map(m => m[0]))) })));
    if (!bkWait) BQ.filter(q => q.u === u && !/viva/i.test((q.sec || '') + ' ' + q.n)).forEach(q => { const t = ts.find(x => x.id === q.t) || ts[0]; const al = JSON.stringify(q.a || '').length; out.push({ id: 'b:' + q.id, k: 'book', t, q, txt: (q.st || '') + ' ' + q.q, mk: al > 900 ? 8 : al > 350 ? 5 : 2, ans: JSON.stringify(q.a || '') }); });
    NUMS.filter(n => n[0] === u).forEach((n, j) => out.push({ id: 'n:' + u + '-' + (j + 1), k: 'num', t: ts[0], n: { id: u + '-' + (j + 1), l: n[1], q: n[2], s: n[3], a: n[4] }, txt: n[2], mk: n[1] === 3 ? 5 : n[1] === 2 ? 3 : 2, ans: n[3].join(' ') }));
    pyOf(u).forEach(y => out.push({ id: y.id, k: 'past', t: y.t, y, txt: y.q, mk: y.mk, ans: '' }));
    const focus = (XF[sub.id] || []).filter(f => f[0] === u).map(f => [xw(f[1]), f[3]]);
    out.forEach(x => { x.w = xw(x.txt.replace(/[{}~^_√]|\/\//g, ' ')); x.band = focus.reduce((b, [w, band]) => xgood(xsc(w, x.w), w) ? Math.max(b, band) : b, 0); });
    out.forEach(x => { x.L = x.k === 'past' ? x.y.L : x.k === 'book' ? bqLesson(x.q) : partFor(x.t.id, x.txt, x.ans); });
    /* our own question carries a board tag only when it belongs to the same lesson and shares most of the key words; words that every question uses do not count */
    const kwOf = x => x.kw || (x.kw = new Set([...x.w].filter(w => !PYG.has(w) && !/^\d+$/.test(w)))), pb = out.filter(x => x.k === 'past' && x.y.bd.length);
    out.forEach(x => { if (x.k === 'past') { x.bd = x.y.bd; return; } let m = 0, y = null; const a = kwOf(x); for (const q of pb) if (x.L && q.L === x.L) { const b = kwOf(q), n = xsc(a, b), sm = Math.min(a.size, b.size); if (n >= 2 && n >= sm * .75 && n > m) { m = n; y = q; } } x.bd = y ? y.y.bd : []; });
    out.forEach(x => { x.rep = out.filter(y => y !== x && xgood(xsc(x.w, y.w), x.w.size <= y.w.size ? x.w : y.w)).length;
      x.sc = x.band * 4 + Math.min(4, x.rep) * 1.5 + (x.mk >= 8 ? 3 : x.mk >= 5 ? 2 : 1) + (x.k === 'book' ? 1.5 : x.k === 'exam' ? 1 : x.k === 'past' ? Math.min(3, x.y.at.length) : 0) + (x.bd.length ? 3 + 1.5 * Math.min(3, x.bd.length - 1) : 0); });
    const sorted = out.slice().sort((a, b) => b.sc - a.sc || a.id.localeCompare(b.id)), n = sorted.length;
    sorted.forEach((x, i) => { x.tier = x.band === 3 || x.bd.length > 1 || i < Math.ceil(.25 * n) ? 0 : i < Math.ceil(.55 * n) ? 1 : i < Math.ceil(.8 * n) ? 2 : 3; x.rank = i; }); /* task 262: four ranks, 25 / 30 / 25 / 20 % */
    return (PQC_[key] = sorted);
  };
  const pqWhy = x => [x.bd.length > 1 ? `asked in ${x.bd.length} board papers` : x.bd.length ? 'asked in a board exam' : '', x.k === 'past' && !x.bd.length && x.y.at.length > 1 ? `asked in ${x.y.at.length} college papers` : '', x.band ? XFB[x.band] : '', x.rep >= 2 ? `asked in ${x.rep + 1} similar ways` : '', x.k === 'book' ? 'in your college booklet' : '', x.mk >= 8 ? 'long answer' : ''].filter(Boolean).join(' · ');
  const pqSrc = x => x.k === 'past' ? `${x.y.bd.length ? 'Board question' : 'College paper question'}, ${x.mk} mark${x.mk === 1 ? '' : 's'}` : x.k === 'exam' ? `${x.e.gl || gName(x.e.g)}, ${x.e.marks} marks` : x.k === 'book' ? `Booklet ${esc(x.q.ch.lab || x.q.b.lab || 'chapter')} ${esc(x.q.ch.n)}, question ${esc(x.q.n)}` : `${numName()}: ${LV[x.n.l - 1]}`;
  const pqMin = x => Math.max(3, Math.round(x.mk * 1.8)); /* writing pace in the board paper: 75 marks in 180 minutes, less reading time */
  const pqCard = x => `<article class="pqc ${PQC[x.tier]}${S.pq[x.id] ? ' done' : ''}" data-id="${esc(x.id)}"><p class="pq-h"><span class="rk ${PQC[x.tier]}">${PQT[x.tier]}</span> <small>${pqSrc(x)}</small>${x.L ? `<small class="ex-sub">${math(x.L.h)}</small>` : ''}</p>${x.k === 'past' ? `<p class="pp-at">${x.y.at.map(pyTag).join('')}</p>` : x.bd.length ? `<p class="pp-at"><span class="soft">A question like this was asked in</span> ${x.bd.map(pyTag).join('')}</p>` : ''}
    ${x.k === 'past' ? pyBody(x.y) : x.k === 'exam' ? examQ(x.e.id) : x.k === 'book' ? bq(x.q) : numBody(x.n, x.t)}
    ${pqWhy(x) ? `<p class="soft pq-why">Why this rank: ${pqWhy(x)}.</p>` : ''}<div class="btns"><button type="button" class="btn quiet" data-act="pqTime" data-m="${pqMin(x)}">Time me: ${pqMin(x)} min</button><button type="button" class="btn quiet" data-act="pqDone" aria-pressed="${!!S.pq[x.id]}">${S.pq[x.id] ? 'Done ✓' : 'Mark as done'}</button></div></article>`;
  const pqBar = (l, tier) => { const a = l.filter(x => x.tier === tier), d = a.filter(x => S.pq[x.id]).length; return a.length ? `<span class="pq-n ${PQC[tier]}">${PQT[tier]}: <b>${d}</b> of ${a.length}</span>` : ''; };
  const pqSecs = list => [0, 1, 2, 3].map(tier => { const l = list.filter(x => x.tier === tier); return l.length ? `<section class="pq-sec"><h2><span class="rk ${PQC[tier]}">${PQT[tier]}</span> <small>${l.length} question${l.length === 1 ? '' : 's'}</small></h2><p class="soft">${PQD[tier]}</p>${l.map(pqCard).join('')}</section>` : ''; }).join('') || '<p>No questions for this subtopic yet.</p>';
  /* task 262: the Priority tab of a topic: the same ranked list, only this topic's questions, with subtopic chips */
  function topicPriority(part) {
    const all = pqOf(T.unit).filter(x => x.t === T), parts = T.learn.map(l => ({ l, n: all.filter(x => x.L === l).length })), sel = parts.find(p => p.l.id === part), list = sel ? all.filter(x => x.L === sel.l) : all;
    $('#tab').innerHTML = `<h2>Exam questions by priority</h2><p>Every exam-style question we have for ${math(T.title)}: the exam set${bqOf(T).length ? ', your booklet' : ''}${NUMS.some(n => n[0] === T.unit) ? ' and the ' + numName().toLowerCase() : ''}${pyOf(T.unit).some(x => x.t === T) ? ', and past papers' : ''}, ranked for the exam. A red tag shows the board exam and the question number.</p>
      <div class="rk-key">${[0, 1, 2, 3].map(t => `<span class="rk ${PQC[t]}">${PQT[t]}</span>`).join('')}</div>
      <nav class="chips pq-scope" aria-label="Whole topic or one subtopic"><a href="${BASE}priority"${sel ? '' : ' aria-current="page"'}>Whole ${oneUnit()} <small>${all.length}</small></a>${parts.filter(p => p.n).map(p => `<a href="${BASE}priority/${p.l.id}"${sel === p ? ' aria-current="page"' : ''}>${math(p.l.h)} <small>${p.n}</small></a>`).join('')}</nav>
      <p class="pq-sum">${[0, 1, 2, 3].map(t => pqBar(list, t)).join(' ')}</p>${bkWait ? '<p class="soft">Booklet questions are still loading.</p>' : ''}${pqSecs(list)}`;
  }
  function priority(u, part) {
    const units = SUB.order.filter(x => pqOf(x).length);
    if (u === 'top') {
      const all = units.map(x => [x, pqOf(x).filter(q => q.tier === 0)]);
      main.innerHTML = `<header class="head"><h1>Top-priority list: ${SUB.name}</h1><p class="lead">Every top-priority question in every chapter, on one page. Use it in the last days: try each one on paper, then tick it. Print it if you like paper.</p><div class="btns"><button type="button" class="btn" data-act="print">Print this list</button><a class="btn quiet" href="#/${SUB.id}/priority">Back to chapters</a></div></header>
        ${all.map(([x, l]) => `<section class="pq-top"><h2>${esc(unitTitle(x))} <small>${l.filter(q => S.pq[q.id]).length} of ${l.length} done</small></h2><ol>${l.map(q => `<li class="${S.pq[q.id] ? 'done' : ''}">${term(q.k === 'num' ? esc(q.txt) : q.txt.trim())} <small class="soft">(${q.bd.length ? q.bd.map(o => `${esc(o.l)}, Q ${esc(pyNo(o.n))}`).join('; ') : pqSrc(q)})</small></li>`).join('')}</ol></section>`).join('')}`;
      return;
    }
    if (!units.includes(u)) {
      const tot = units.flatMap(pqOf), top = tot.filter(x => x.tier === 0), td = top.filter(x => S.pq[x.id]).length;
      main.innerHTML = `<header class="head"><h1>Questions by priority</h1><p class="lead">Every exam-style question we have for ${SUB.name}: the exam set${BK[SUB.id] ? ', your homework booklet' : ''}${NUMS.some(n => SUBOF[n[0]] === SUB) ? ` and the ${numName().toLowerCase()}` : ''}${pyHas() ? ', and past papers' : ''}, ranked for the exam inside each chapter. Do the top priority first. A red tag shows the board exam and question number it came in. Open a chapter to see it by subtopic too.</p>
        ${bar(top.length ? Math.round(100 * td / top.length) : 0, 'Top priority done')}<p class="soft">${td} of ${top.length} top-priority questions done in ${SUB.name}.${bkWait ? ' Booklet questions are still loading.' : ''}</p>
        <div class="btns"><a class="btn" href="#/${SUB.id}/priority/top">Top-priority list (printable)</a></div>
        <details class="goal"><summary>How the ranking works</summary><p>Each question gets points for: coming in a board exam (more if it came again), matching a point that comes up again and again in NEB papers (from our exam-focus list), being asked in several similar ways across the exam set, booklet and numericals, carrying more marks, and coming from your college booklet. Inside each chapter, the top 25 % (and anything matching an “asked almost every year” point or asked in two board papers) is <b>top priority</b>, the next 30 % <b>score booster</b>, the next 25 % <b>do it later</b>, and the last 20 % <b>additional</b>. NEB publishes no official question weightage, so this is a guide.</p></details></header>
        <ol class="pq-list">${units.map(x => { const l = pqOf(x); return `<li><a href="#/${SUB.id}/priority/${x}"><b>${esc(unitTitle(x))}</b></a> <span class="soft">${l.length} questions</span><br>${[0, 1, 2, 3].map(t => pqBar(l, t)).join(' ')}</li>`; }).join('')}</ol>`;
      return;
    }
    const all = pqOf(u), ts = TS.filter(t => t.unit === u), parts = ts.flatMap(t => t.learn.map(l => ({ t, l, n: all.filter(x => x.L === l).length })));
    const sel = parts.find(p => p.l.id === part), list = sel ? all.filter(x => x.L === sel.l) : all, mixed = all.filter(x => !x.L).length;
    main.innerHTML = `<header class="head"><h1>${esc(unitTitle(u))}: questions by priority</h1><p class="lead">${sel ? `Subtopic: <b>${math(sel.l.h)}</b>. ` : 'The whole chapter. '}Try each question on paper first, then open the answer. Work down the list: top priority first.</p>
      <nav class="chips pq-scope" aria-label="Chapter or subtopic"><a href="#/${SUB.id}/priority/${u}"${sel ? '' : ' aria-current="page"'}>Whole chapter <small>${all.length}</small></a>${parts.filter(p => p.n).map(p => `<a href="#/${SUB.id}/priority/${u}/${p.l.id}"${sel === p ? ' aria-current="page"' : ''}>${math(p.l.h)} <small>${p.n}</small></a>`).join('')}</nav>
      <p class="pq-sum">${[0, 1, 2, 3].map(t => pqBar(list, t)).join(' ')}</p>${sel ? '' : mixed ? `<p class="soft">${mixed} question${mixed === 1 ? '' : 's'} draw on more than one subtopic, so they are shown only here, in the whole chapter.</p>` : ''}${bkWait ? '<p class="soft">Booklet questions are still loading.</p>' : ''}
      <p class="soft"><a href="${base(ts[0])}learn">Open the lessons</a> · <a href="#/${SUB.id}/priority">All chapters</a></p></header>
      ${pqSecs(list)}`;
  }
  /* task 267: past questions (data/pyq/*.js, loaded with the booklets). Each item is [topic/part, marks, question, answer lines, 'CODE:Qno CODE:Qno']. Board papers give tags and extra weight in the priority ranking */
  const PYU = {}, PYG = new Set('describe draw labelled diagram structure function functions type types kind difference differences derive expression formula calculate prove following given value called mean name whose body form important importance example law equation number different possible take over new line point same graph show meaning help sentence word correct choose reason answer relation principle condition from'.split(' '));
  const pyOf = u => {
    const k = u + (bkWait ? ':w' : ''); if (PYU[k]) return PYU[k];
    const sub = SUBOF[u], P = window.PYQ, pp = P && P.papers && P.papers[sub.id] || {};
    return (PYU[k] = ((P && P[sub.id]) || []).map(q => { const [tid, pid] = q[0].split('/'), t = TS.find(x => x.id === tid && x.unit === u); if (!t) return null;
      let h = 5381; for (const c of q[0] + q[2]) h = (h * 33 ^ c.codePointAt(0)) >>> 0;
      const at = q[4].split(' ').map(o => { const [c, n] = o.split(':'); return { c, n, y: pp[c][0], board: pp[c][1] === 'board', l: pp[c][2] }; }).sort((a, b) => b.board - a.board || b.y - a.y);
      return { id: 'p:' + h.toString(36), t, L: t.learn.find(l => l.id === pid), mk: q[1], q: q[2], a: q[3], at, bd: at.filter(o => o.board) }; }).filter(Boolean));
  };
  const pyNo = n => /^[BZ]\d/.test(n) ? (n[0] === 'B' ? 'Botany ' : 'Zoology ') + n.slice(1) : n;
  const pyTag = o => `<span class="yr${o.board ? ' bd' : ''}">${o.board ? '<b>Board</b> ' : ''}${esc(o.l)}, Q ${esc(pyNo(o.n))}</span>`;
  const pyBody = x => `<div class="pp-q">${term(x.q)}</div><details class="doubt pp-a"><summary>Show the answer</summary>${easyBox(x.t, x.L, x.q, ezNum(x.q), x.a.join(' '))}<ul>${x.a.map(l => `<li>${term(l)}</li>`).join('')}</ul></details>`;
  const pyCard = (x, no) => `<article class="pqc ppc${x.bd.length ? ' bd' : ''}${S.pq[x.id] ? ' done' : ''}" data-id="${x.id}"><p class="pq-h">${no ? `<b class="pp-no">Q ${esc(pyNo(no))}</b>` : ''}${x.at.map(pyTag).join('')}<small>${x.mk} mark${x.mk === 1 ? '' : 's'}</small></p>${pyBody(x)}<div class="btns"><button type="button" class="btn quiet" data-act="pqDone" aria-pressed="${!!S.pq[x.id]}">${S.pq[x.id] ? 'Done ✓' : 'Mark as done'}</button>${x.L ? `<a class="btn quiet" href="${base(x.t)}learn/${x.L.id}" aria-label="Open the lesson: ${esc(x.L.h.replace(/<[^>]+>/g, ''))}">Open the lesson</a>` : ''}</div></article>`;
  const pySort = n => n.replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d)).replace(/^([BZ]?)(\d+)/, (m, a, b) => a + b.padStart(3, '0'));
  const pyHas = () => !!(window.PYQ && window.PYQ[SUB.id] && window.PYQ[SUB.id].length);
  function past(u, code) {
    const b = `#/${SUB.id}/past`; if (!pyHas()) { main.innerHTML = `<h1>Past questions</h1><p>${bkWait ? 'Loading…' : `No past papers for ${esc(SUB.name)} yet.`}</p>`; return; }
    const us = SUB.order.filter(x => pyOf(x).length), all = us.flatMap(pyOf), pp = window.PYQ.papers[SUB.id], dn = l => l.filter(x => S.pq[x.id]).length;
    if (u === 'paper' && pp[code]) {
      const m = pp[code], l = all.flatMap(x => x.at.filter(o => o.c === code).map(o => [o.n, x])).sort((p, q) => pySort(p[0]).localeCompare(pySort(q[0])));
      main.innerHTML = `<header class="head"><h1>${esc(SUB.name)}: ${esc(m[2])}</h1><p class="lead">${m[1] === 'board' ? 'Board examination. It was set on the older course, so questions that are no longer in the Class 11 syllabus are left out.' : 'College paper.'}${m[3] ? ' ' + esc(m[3]) : ''} Question numbers are the ones on the paper; the wording and the answers are ours.</p><p class="soft">${dn(l.map(x => x[1]))} of ${l.length} done.</p><div class="btns"><button type="button" class="btn" data-act="print">Print these questions</button><a class="btn quiet" href="${b}">All past questions</a></div></header>${l.map(([n, x]) => pyCard(x, n)).join('')}`; return;
    }
    if (!us.includes(u)) {
      const bd = all.filter(x => x.bd.length), rp = all.filter(x => x.at.length > 1);
      main.innerHTML = `<header class="head"><h1>Past questions: ${esc(SUB.name)}</h1><p class="lead">${all.length} questions that were really asked, sorted into your chapters and lessons, each with a worked answer. ${bd.length} came in board exams, and ${rp.length} came more than once.</p>${bar(Math.round(100 * dn(all) / all.length), 'Past questions done')}</header>
        <h2>By chapter</h2><div class="hub pp-hub">${us.map(x => { const l = pyOf(x), n = l.filter(y => y.bd.length).length; return hub(`${b}/${x}`, n ? 'red' : 'blue', 'paper', l.length, esc(unitTitle(x)), n ? `${n} from board exams` : 'From college papers', 'Open', `<span class="hc-bar"><i style="width:${Math.round(100 * dn(l) / l.length)}%"></i></span>`); }).join('')}</div>
        <h2>By paper</h2><div class="acs pp-papers">${Object.entries(pp).sort((p, q) => (q[1][1] === 'board') - (p[1][1] === 'board') || q[1][0] - p[1][0]).map(([c, m]) => { const n = all.filter(x => x.at.some(o => o.c === c)).length; return act(`${b}/paper/${c}`, m[1] === 'board' ? 'red' : 'teal', m[1] === 'board' ? 'star' : 'doc', esc(m[2]), `${m[1] === 'board' ? 'Board exam' : 'College paper'}, ${n} questions`); }).join('')}</div>
        <details class="goal"><summary>Where these come from</summary><p>Board papers (NEB, earlier HSEB) of 2072 to 2076 and college papers of 2080 to 2083. Class 11 is now examined at school level, and we found no public NEB Class 11 papers for the newer course, so the board questions here are the older ones that still fit today’s syllabus. We reworded the questions and wrote the answers ourselves.</p></details>`; return;
    }
    const l = pyOf(u), ts = TS.filter(t => t.unit === u), i = us.indexOf(u);
    main.innerHTML = `<header class="head"><h1>${esc(unitTitle(u))}: past questions</h1><p class="lead">In the order of the lessons. Write each answer first, then compare.</p><p class="soft">${dn(l)} of ${l.length} done. ${l.filter(x => x.bd.length).length} came in board exams.</p><div class="btns">${l.some(x => x.bd.length) && l.some(x => !x.bd.length) ? '<button type="button" class="btn quiet" data-act="ppBoard" aria-pressed="false">Board questions only</button>' : ''}<button type="button" class="btn quiet" data-act="print">Print</button><a class="btn quiet" href="${b}">All chapters</a></div></header>
      ${ts.flatMap(t => t.learn.map(p => { const g = l.filter(x => x.t === t && x.L === p).sort((a, c) => c.bd.length - a.bd.length || c.at.length - a.at.length || a.mk - c.mk); return g.length ? `<section class="pq-sec pp-sec"><h2>${math(p.h)} <small>${g.length}</small></h2>${g.map(x => pyCard(x)).join('')}</section>` : ''; })).join('')}
      <div class="btns">${i > 0 ? `<a class="btn quiet" href="${b}/${us[i - 1]}">Before: ${esc(unitTitle(us[i - 1]))}</a>` : ''}${us[i + 1] ? `<a class="btn" href="${b}/${us[i + 1]}">Next: ${esc(unitTitle(us[i + 1]))}</a>` : ''}</div>`;
  }
  let pqClock = null;
  /* task 262: line icons (24 x 24, drawn with the text colour) and two card styles: hub cards (home) and action cards (topic pages) */
  const ICP = { grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z', review: 'M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3', flame: 'M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5 1-1 1-3 0-9z',
    star: 'M12 2l3 6.5 7 .9-5.2 4.8 1.4 7L12 17.8 5.8 21.2l1.4-7L2 9.4l7-.9z', sigma: 'M18 4H6l6 8-6 8h12', mistake: 'M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3zM4 17a3 3 0 0 1 3-3h11M9 7l4 4M13 7l-4 4', heart: 'M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z',
    cal: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M8 14h3v3H8z', doc: 'M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h8M9 9h3', play: 'M8 5v14l11-7z', target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    quiz: 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9', rank: 'M10 6h11M10 12h11M10 18h11M3 5l1.5 1.5L7 4M3 11l1.5 1.5L7 10M3 17h4', steps: 'M4 20h4v-4h4v-4h4V8h4', go: 'M9 6l6 6-6 6', flask: 'M9 2h6M10 2v6l-6 11a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3L14 8V2M7 15h10',
    clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2', book: 'M4 4h6a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h7z', paper: 'M7 3h10v18H7zM10 7h4M10 11h4M10 15h2',
    timer: 'M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 10v4l2.5 1.5M9 2h6M12 2v4', app: 'M12 3v11M7.5 10L12 14.5 16.5 10M4 16v4h16v-4', sound: 'M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11', cap: 'M2 9l10-5 10 5-10 5zM6 11.5V17c2 2 10 2 12 0v-5.5M22 9v6', mic: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6',
    prev: 'M18 6l-8 6 8 6zM7 6v12', next: 'M6 6l8 6-8 6zM17 6v12', pause: 'M8 5v14M16 5v14', again: 'M4 12a8 8 0 1 0 3-6.2M7 2v4h4', bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.300 1 2.100h5c0-.8.4-1.600 1-2.100A6 6 0 0 0 12 3z' };
  const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${ICP[n]}"${n === 'play' ? ' fill="currentColor" stroke="none"' : ''}/></svg>`;
  /* hub card: icon tile, big number or word, title, one line, and a clear button; a = accent name */
  const hub = (href, a, icon, num, title, text, cta, extra = '') => `<a class="hc a-${a}" href="${href}"><span class="hc-top"><span class="hc-i">${ic(icon)}</span>${num !== '' ? `<b class="hc-n">${num}</b>` : ''}</span><strong class="hc-t">${title}</strong><span class="hc-s">${text}</span>${extra}<span class="hc-go">${cta} ${ic('go')}</span></a>`;
  /* action card: a wide row with icon tile, title and line, and an arrow */
  const act = (href, a, icon, title, text, attrs = '') => `<a class="ac a-${a}" href="${href}"${attrs}><span class="hc-i">${ic(icon)}</span><span class="ac-x"><strong>${title}</strong>${text ? `<small>${text}</small>` : ''}</span><span class="ac-go">${ic('go')}</span></a>`;
  const ytThumb = id => `<img class="vt" src="https://i.ytimg.com/vi/${encodeURIComponent(id)}/mqdefault.jpg" alt="" loading="lazy" width="160" height="90" onerror="this.remove()">`;

  /* task 260: chosen YouTube videos (data/videos.js): a one-shot and a full-coverage video for each chapter, and one video for each subtopic.
     Slots: '<unit>#one', '<unit>#full', '<topic>/<part>'; each is [id, title, channel, lang, length]. They open on YouTube and need the internet. */
  const VID = window.VIDEOS || {}, VLANG = { en: 'English', hi: 'Hindi', ne: 'Nepali' };
  const vLink = (v, label) => v ? `<a class="vid" href="https://www.youtube.com/watch?v=${encodeURIComponent(v[0])}" target="_blank" rel="noopener"><span class="vid-th">${ytThumb(v[0])}<span class="vid-p" aria-hidden="true">${ic('play')}</span></span><span>${label ? `<b>${label}</b> ` : ''}${esc(v[1])}<small>${esc(v[2])}${v[4] ? ' · ' + esc(v[4]) : ''} · ${VLANG[v[3]] || 'English'}</small></span></a>` : '';
  const vOf = t => ({ one: VID[t.unit + '#one'], full: VID[t.unit + '#full'], parts: t.learn.map(l => [l, VID[t.id + '/' + l.id]]).filter(x => x[1]) });
  /* task 267: every subtopic, chosen video or not, has a ready YouTube search in each of the three languages */
  const vFind = t => { const plain = x => { const d = document.createElement('div'); d.innerHTML = math(x); return d.textContent.replace(/\s+/g, ' ').trim(); }, sub = SUBOF[t.unit].name, T1 = plain(t.title), q = (h, l) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent([h, h.toLowerCase().includes(T1.toLowerCase()) ? '' : T1, 'class 11', sub, { en: 'English', hi: 'Hindi', ne: 'NEB Nepali' }[l]].filter(Boolean).join(' '));
    return `<details class="vfind"><summary>Find a video on any subtopic in English, Hindi or Nepali</summary><p class="soft">These buttons open a ready YouTube search. We have not checked what it finds.</p><ul>${t.learn.map(l => { const h = plain(l.h); return `<li><span>${math(l.h)}</span><span class="vf-b">${['en', 'hi', 'ne'].map(g => `<a href="${q(h, g)}" target="_blank" rel="noopener" aria-label="${esc(h)}: search in ${VLANG[g]}">${VLANG[g]}</a>`).join('')}</span></li>`; }).join('')}</ul></details>`; };
  const vBox = t => { const v = vOf(t); return `<details class="cardbox vbox a-red"><summary><span class="hc-i">${ic('play')}</span><span class="ac-x"><strong>Videos for this chapter</strong><small>${[v.one, v.full].filter(Boolean).length + v.parts.length} chosen videos, and a search in 3 languages for every subtopic</small></span></summary>${vLink(v.one, 'One shot:')}${vLink(v.full, 'Full chapter:')}${v.parts.length ? `<p class="soft">By subtopic</p>${v.parts.map(([l, x]) => vLink(x, math(l.h) + ':')).join('')}` : ''}${vFind(t)}<p class="soft">Opens YouTube (needs the internet).</p></details>`; };
  function videos() {
    const ts = SUB.ts;
    if (!ts.length) { main.innerHTML = '<h1>This page does not exist</h1><p><a href="#/">Go to home</a></p>'; return; }
    const n = ts.reduce((a, t) => { const v = vOf(t); return a + !!v.one + !!v.full + v.parts.length; }, 0);
    main.innerHTML = `<header class="head"><h1>Videos: ${SUB.name}</h1><p class="lead">${n} chosen YouTube videos in English, Nepali or Hindi: for each chapter a quick one-shot revision and a full-coverage lecture, and videos for single subtopics. Under every chapter you can also search any subtopic in the language you like. Watch after you read the lesson, or when a part is not clear.</p><details class="goal"><summary>How these were chosen</summary><p>For every chapter and subtopic we searched YouTube in all three languages and compared the results by how exactly the title matches the subtopic, the Class 11 level, the teacher's channel, views and length. Every link was checked to open. Nobody watched every minute of every video, so if one does not help, tell your teacher or skip it.</p></details></header>
      ${ts.map(t => `<section class="vsec"><h2><a href="${base(t)}learn">${math(t.title)}</a></h2>${(v => vLink(v.one, 'One shot:') + vLink(v.full, 'Full chapter:') + v.parts.map(([l, x]) => vLink(x, math(l.h) + ':')).join(''))(vOf(t))}${vFind(t)}</section>`).join('')}`;
  }

  let FQ = null;
  function fqNext() {
    const box = $(FQ.box || '#fq');
    if (!FQ.l.length) { box.innerHTML = `<h2>All ${FQ.n} done</h2><p>You knew ${FQ.ok} of ${FQ.n} on the first try. ${FQ.ok === FQ.n ? 'Every one. Come back in a few days to keep them.' : 'The ones you missed came back until you knew them.'}</p><button type="button" class="btn" data-act="${FQ.box ? 'vivaQuiz' : 'fquiz'}">Quiz me again</button>`; addPoints(Math.min(20, FQ.ok)); studied(); save(); return; }
    const c = FQ.l[0];
    box.innerHTML = `<p class="soft">${FQ.done} of ${FQ.n} known${FQ.miss.size ? `, ${FQ.miss.size} to repeat` : ''}</p><h2>${c.h}</h2><p>${FQ.box ? 'Answer aloud as you would to the examiner. Then check.' : (SUB.id === 'physics' || SUB.id === 'maths' ? 'Say or write the formula and what each symbol means. Then check.' : SUB.id === 'chemistry' ? 'Say or write the formula or equation from memory. Then check.' : 'Say or write it from memory. Then check.')}</p><div class="fans" hidden>${c.b}</div><div class="btns"><button type="button" class="btn" data-act="fqCheck">Check</button></div>`;
  }
  function formulaFilter(text) {
    /* capitals, extra spaces and ? ! , । do not change what is found */
    const clean = s => s.normalize('NFC').toLowerCase().replace(/[?!,;:\u0964\u0965"“”]+/g, ' ').replace(/\s+/g, ' ').trim(), w = clean(text); let any = 0;
    $$('#fs .fcard').forEach(c => { const on = !w || clean(c.textContent).includes(w); c.hidden = !on; if (on) any++; });
    $$('#fs h3').forEach(h => { const g = h.nextElementSibling; h.hidden = g && !$$('.fcard', g).some(c => !c.hidden); });
    $$('#fs section').forEach(sc => { sc.hidden = !$$('.fcard', sc).some(c => !c.hidden); });
    $('#fs-none').hidden = !!any;
  }

  function code() {
    main.innerHTML = '<header class="head"><h1>Code lab</h1><p class="lead">Write a C program or a web page and see it work here, even without the internet.</p></header><div id="cl"></div>'; CodeLab.mount($('#cl'), SUB.codes);
  }
  /* A practical: [title, formula, graph or what you see, precautions, viva, extra]. The optional extra holds aim, app, steps, table, calc, result, err and viva. */
  /* CDC sample project works (data/projects.js), shown under the practicals of Physics, Chemistry and Biology */
  const projText = (L, i) => `${SUB.name} project work: ${L[i].t}`.slice(0, 200), projHas = (L, i) => S.sp.todo.some(x => !x.done && x.t === projText(L, i));
  function projects() {
    const P = window.PROJECTS, L = P && P[SUB.id]; if (!L) return '';
    return `<section class="proj" id="projects"><h2>Project works</h2><p>The CDC curriculum asks every student to do at least one project work under a teacher’s guidance: ${P.kinds}. These are the ${L.length} sample projects it lists for Grade 11. You may also choose your own topic with your teacher.</p><p><b>Steps for any project</b></p><ol class="steps">${P.steps.map(x => `<li>${x}</li>`).join('')}</ol>${L.map((p, i) => `<details class="goal prac" id="project-${i + 1}" data-sub="${SUB.name} project work"><summary><h3 class="prac-h">${i + 1}. ${math(p.t)}</h3></summary><p class="soft">${p.kind}</p><p><b>Aim.</b> ${term(p.aim)}</p><p><b>What to do</b></p><ol class="steps">${p.do.map(x => `<li>${term(x)}</li>`).join('')}</ol><p><b>What to hand in</b></p><ul>${p.hand.map(x => `<li>${term(x)}</li>`).join('')}</ul>${p.tip ? `<p><b>Tip.</b> ${term(p.tip)}</p>` : ''}<div class="proj-act">${projHas(L, i) ? `<p class="soft">This project is in <a href="#/space">your to-dos</a>.</p>` : `<p><button type="button" class="btn quiet" data-act="projTodo" data-i="${i}">Add to my to-dos</button></p>`}<p><button type="button" class="btn quiet" data-act="projPrint">Print this guide</button></p></div></details>`).join('')}</section>`;
  }
  function practicals(open) {
    const H = SUB.labHead || [], done = S.labs = S.labs || {}, n = SUB.lab.filter((p, i) => done[SUB.id + i]).length, ex = SUB.lab.some(p => p[5]);
    const viva = p => [...p[4], ...((p[5] || {}).viva || [])];
    main.innerHTML = `<header class="head"><h1>${SUB.labName || 'Practicals'}</h1><p class="lead">${SUB.labNote}</p><p>${n} of ${SUB.lab.length} marked as done.</p>${bar(Math.round(100 * n / SUB.lab.length), 'Practicals done')}<div class="btns"><button type="button" class="btn" data-act="vivaQuiz">Viva practice</button>${window.PROJECTS && PROJECTS[SUB.id] ? `<button type="button" class="btn quiet" data-act="toProj">Project works (${PROJECTS[SUB.id].length})</button>` : ''}</div></header><div id="vq" class="fq" hidden></div>${SUB.lab.map((p, i) => { const x = p[5] || {}; return `<details class="goal prac"><summary><h2 class="prac-h">${i + 1}. ${math(p[0])}${done[SUB.id + i] ? ' <span class="tick" aria-label="done">✓</span>' : ''}</h2></summary>${x.aim ? `<p><b>Aim.</b> ${term(x.aim)}</p>` : ''}${x.app ? `<p><b>${SUB.id === 'computer' || SUB.id === 'english' || SUB.id === 'nepali' ? 'You need' : 'Apparatus'}</b></p><ul>${x.app.map(a => `<li>${term(a)}</li>`).join('')}</ul>` : ''}${note('formula', H[0] || 'Working formula', p[1])}${x.steps ? `<p><b>Procedure</b></p><ol class="steps">${x.steps.map(a => `<li>${term(a)}</li>`).join('')}</ol>` : ''}${x.table ? `<p><b>Observation table</b> <span class="soft">(sample readings)</span></p>${block(['table', x.table[0], x.table[1]])}` : ''}${x.calc ? `<p><b>Calculation</b></p>${ansHtml(x.calc)}` : ''}<p><b>${H[1] || 'Graph'}.</b> ${term(p[2])}</p>${x.result ? `<p><b>Result.</b> ${term(x.result)}</p>` : ''}<p><b>${H[2] || 'Precautions'}</b></p><ul>${p[3].map(a => `<li>${term(a)}</li>`).join('')}</ul>${x.err ? `<p><b>Sources of error</b></p><ul>${x.err.map(a => `<li>${term(a)}</li>`).join('')}</ul>` : ''}<p><b>${H[3] || 'Viva questions'}</b></p>${viva(p).map(v => `<details class="doubt"><summary>${math(v[0])}</summary><p>${term(v[1])}</p></details>`).join('')}<label class="labdone"><input type="checkbox" data-lab="${i}"${done[SUB.id + i] ? ' checked' : ''}> I have done this practical</label></details>`; }).join('')}${projects()}`;
    const want = /^project-\d+$/.test(open || '') && document.getElementById(open); if (want) { want.open = true; setTimeout(() => { want.scrollIntoView({ block: 'start' }); const m = want.querySelector('summary'); if (m) m.focus({ preventScroll: true }); }, 60); }
  }


  /* ---------- homework booklet pages ---------- */
  const chLab = ch => `${ch.lab || ch.b.lab || 'Chapter'} ${ch.n}`;
  function booklet(n) {
    if (!BK[SUB.id]) { main.innerHTML = `<header class="head"><h1>${SUB.name}</h1><p class="lead">Loading the booklet…</p></header>`; return; }
    const b = BK[SUB.id], home = `#/${SUB.id}/booklet`, ch = n && b.ch.find(c => String(c.n) === n);
    if (!ch) {
      main.innerHTML = `<header class="head"><h1>${b.name}</h1><p class="lead">${b.note}</p></header><label for="bk-s">Find a booklet question</label><input id="bk-s" type="search" class="search" data-search="bk" autocomplete="off" placeholder="Example: ${esc(b.ask || 'define')}"><div id="bk-r" aria-live="polite"></div><ol class="bk-list">${b.ch.map(c => `<li><a href="${home}/${c.n}"><b>${chLab(c)}</b><span>${math(c.name)}</span><small>${c.qs.length} ${c.qs.length === 1 ? 'question' : 'questions'}</small></a></li>`).join('')}</ol>`;
      return;
    }
    const i = b.ch.indexOf(ch), pv = b.ch[i - 1], nx = b.ch[i + 1], u = ch.u && UNIT[ch.u];
    let sec = '';
    main.innerHTML = `<header class="head"><p class="crumb"><a href="${home}">${b.name}</a></p><h1>${chLab(ch)}: ${math(ch.name)}</h1><p class="lead">${ch.qs.length} questions, each with an answer written the way the exam wants it. Try each one on paper first, then open the answer.</p><div class="btns"><button type="button" class="btn quiet" data-act="openAll" aria-pressed="false">Open every answer</button>${ST.listenBtn()}${u ? `<a class="btn quiet" href="#/${SUB.id}/${ch.u}">Lessons for this chapter</a>` : ''}</div></header><div class="bk">${ch.qs.map(q => { const h = q.sec && q.sec !== sec ? `<h2>${math(q.sec)}</h2>` : ''; sec = q.sec || sec; return h + bq(q); }).join('')}</div><nav class="pn">${pv ? `<a href="${home}/${pv.n}">Previous: ${math(pv.name)}</a>` : '<span></span>'}${nx ? `<a href="${home}/${nx.n}">Next: ${math(nx.name)}</a>` : ''}</nav>`;
  }
  function topicBook() {
    const l = bqOf(T), chs = [...new Set(l.map(q => q.ch))];
    const secOf = q => { let sc = ''; for (const x of (q.ch && q.ch.qs) || [q]) { if (x.sec) sc = x.sec; if (x.id === q.id) break; } return sc; }; /* the section as the booklet prints it, even when earlier questions of the chapter belong to other topics */
    const groups = []; l.forEach(q => { const k = secOf(q) || 'Questions'; const g = groups[groups.length - 1]; if (g && g.k === k && g.ch === q.ch) g.qs.push(q); else groups.push({ k, ch: q.ch, qs: [q] }); });
    $('#tab').innerHTML = `<header class="bk-head"><span class="hc-i">${ic('book')}</span><div><h2>Booklet questions on ${math(T.title)}</h2><p>${l.length} questions from your homework booklet, in the booklet’s own order. Write your answer on paper first, then open the answer and compare.</p></div></header>${groups.map(g => `<section class="bk-sec"><h3>${/additional/i.test(g.k) ? '<b class="add-tag">Additional</b> ' : ''}${esc(/additional/i.test(g.k) ? (g.k.replace(/^additional( questions| problems)?:?\s*/i, '') || g.k).replace(/^./, c => c.toUpperCase()) : g.k)} <small>${g.qs.length}</small></h3>${g.qs.map(q => bq(q)).join('')}</section>`).join('')}<p>${chs.map(c => `<a class="btn quiet" href="#/${c.b.s}/booklet/${c.n}">The whole of ${chLab(c)} in the booklet</a>`).join(' ')}</p>`;
  }

  /* ---------- mock test: number of questions from each area follows the CDC model question grid ---------- */
  const gName = g => (SUB.names || {})[g] || 'Group ' + g, marksOf = g => (SUB.worth || { B: 5, C: 8 })[g], written = () => Object.keys(SUB.plan).filter(g => g !== 'A'), best = () => SUB.id === 'physics' ? Math.max(S.mock || 0, S.mocks.physics || 0) : S.mocks[SUB.id] || 0;
  let test = null, clock = 0;
  function pick(list, n, rnd) { // spreads the choice over different units
    const seen = {}, r = shuffle(list, rnd).map(x => [seen[x.u] = (seen[x.u] || 0) + 1, x]); return r.sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1].id);
  }
  function mock() {
    main.innerHTML = `<header class="head"><h1>Mock test</h1></header><div id="mk">${resumeBox()}<p class="lead">${SUB.mockNote || `The number of questions from each area follows the CDC model question. Marks: ${SUB.areas.map((x, i) => `${x[0]} ${SUB.grid[i]}`).join(', ')}.`}</p><div class="two"><button type="button" class="go" data-act="paper" data-full="1"><h2>New random paper</h2><p>${SUB.full} marks, ${SUB.hours || 3} hours. Write the long answers on paper.</p></button><button type="button" class="go" data-act="paper"><h2>Quick test</h2><p>10 questions from all chapters, about 10 minutes.</p></button>${BK[SUB.id] ? `<button type="button" class="go" data-act="bookPaper"><h2>Booklet paper</h2><p>8 questions from your homework booklet, 1 hour, then the answers.</p></button>` : ''}</div>${cpCards()}<h2>Numbered papers${'</h2>'}<p class="soft">Each numbered paper stays the same, so you can retake it and see whether you improved. Do one every few days in the last month.</p><div class="papers">${Array.from({ length: PAPERS }, (_, i) => { const b = S.mocks[SUB.id + '#' + (i + 1)]; return `<button type="button" class="pbtn${b != null ? ' done' : ''}" data-act="paper" data-full="1" data-n="${i + 1}"><b>Paper ${i + 1}</b><small>${b != null ? `Best ${b} of ${SUB.full}` : 'Not taken'}</small></button>`; }).join('')}</div><p class="soft">${best() ? `Your best full paper: ${best()} of ${SUB.full}.` : 'These questions are written for this site. They are not past papers.'}</p></div>`;
  }
  const PAPERS = 15, seededFor = (sid, n) => { let x = [...(sid + '#' + n)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; };
  /* task 270 A: memory tricks (data/tricks.js): a sentence whose letters carry the facts, a "test me" mode, and room for the student's own trick */
  const TKS = (window.TRICKS || []).map(x => { let h = 5381; for (const c of x.t + x.h) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return { ...x, id: 'k' + h.toString(36), T: TS.find(t => t.id === x.t) }; }).filter(x => x.T);
  const tkOf = (sub = SUB) => TKS.filter(x => SUBOF[x.T.unit] === sub), tkIn = t => TKS.filter(x => x.T === t);
  const TKL = { en: 'English', hi: 'Hindi', ne: 'Nepali' };
  const tkCues = x => { const c = [...x.p.matchAll(/<([^>]+)>/g)].map(m => m[1]), o = []; let j = ''; x.a.forEach((a, i) => { if (a === '+') { j += c[i]; return; } o.push([j + c[i], a]); j = ''; }); return o; };
  const tkCard = x => '<article class="tkc' + (S.tk[x.id] ? ' done' : '') + '" data-id="' + x.id + '"' + (x.l === 'ne' && /[\u0900-\u097f]/.test(x.p) ? ' lang="ne"' : '') + '><p class="tkc-h"><b>' + math(x.h) + '</b><small>' + TKL[x.l] + ' · ' + (x.k ? 'used by many students' : 'made for this site') + '</small></p><p class="tkc-p">' + x.p.replace(/<([^>]+)>/g, '\u0001$1\u0002').replace(/&/g, '&amp;').replace(/\u0001/g, '<mark>').replace(/\u0002/g, '</mark>') + '</p><ol class="tkc-l">' + tkCues(x).map(([c, a]) => '<li><i>' + esc(c) + '</i><button type="button" class="tkc-a" data-act="tkShow" disabled><span>' + math(a) + '</span></button></li>').join('') + '</ol><p class="tkc-m">' + ic('bulb') + '<span>' + math(x.m) + '</span></p>' + (x.n ? '<p class="tkc-n">' + math(x.n) + '</p>' : '') + '<div class="btns"><button type="button" class="btn" data-act="tkTest">Test me</button><button type="button" class="btn quiet" data-act="tkDone" aria-pressed="' + !!S.tk[x.id] + '">' + (S.tk[x.id] ? 'I know it ✓' : 'I know it') + '</button></div></article>';
  const tkMine = t => '<section class="tk-own"><h3>' + ic('bulb') + ' My own trick</h3><p class="soft">A silly sentence that you make yourself is easy to remember. Use the first letters, a friend’s name, a song.</p><textarea data-tko="' + t.id + '" rows="2" maxlength="400" aria-label="My own trick for ' + esc(t.title) + '" placeholder="Write it here. It is kept for you.">' + esc(S.tko[t.id] || '') + '</textarea></section>';
  function tricks(tid) {
    const l = tkOf(); if (!l.length) { main.innerHTML = '<h1>This page does not exist</h1><p><a href="#/">Go to home</a></p>'; return; }
    const ts = SUB.order.flatMap(u => SUB.ts.filter(t => t.unit === u)).filter(t => tkIn(t).length), one = SUB.ts.find(t => t.id === tid), sel = one ? [one] : ts, known = l.filter(x => S.tk[x.id]).length;
    main.innerHTML = '<header class="head"><h1>Memory tricks</h1><p class="lead">Short sentences that hold a list for you. Read one twice, see the picture in your mind, then press Test me.</p>' + bar(Math.round(100 * known / l.length), 'Tricks you know') + '<p class="soft" id="tk-n">' + known + ' of ' + l.length + ' tricks known.</p><nav class="chips pq-scope" aria-label="Topic"><a href="#/' + SUB.id + '/tricks"' + (one ? '' : ' aria-current="page"') + '>All <small>' + l.length + '</small></a>' + ts.map(t => '<a href="#/' + SUB.id + '/tricks/' + t.id + '"' + (t === one ? ' aria-current="page"' : '') + '>' + math(t.title) + ' <small>' + tkIn(t).length + '</small></a>').join('') + '</nav><div class="btns">' + ST.listenBtn('Listen to these') + '</div></header>' + sel.map(t => '<section class="tk-s"><h2><a href="' + base(t) + 'learn">' + math(t.title) + '</a></h2><div class="tk-g">' + tkIn(t).map(tkCard).join('') + '</div>' + tkMine(t) + '</section>').join('') + '<details class="goal"><summary>Do memory tricks really work?</summary><p>They work well for lists, orders and names, which is what these are. They do not teach you why something happens, so read the lesson too. A trick stays only if you use it: test yourself today, tomorrow and next week.</p></details>';
  }
  const tkParts = l => l.map(x => ({ h: x.h, id: x.id, lines: () => [[0, x.h, 500], [0, x.p.replace(/[<>]/g, ''), 1200], ...tkCues(x).map(([c, a]) => [1, a, 500]), [0, x.m, 600], [0, x.p.replace(/[<>]/g, ''), 900]] }));
  /* task 270: papers from the chapters the student chooses, and papers of one kind only (numericals, reactions, coding, diagrams and differences, grammar).
     15 papers for every choice. Paper n is dealt like cards: the pool is shuffled once for that choice (seeded, so paper n stays the same), and the papers take turns, so nothing comes twice before everything has come once.
     Questions that are not in the exam lists (numericals, reactions, past questions, programs) get an exam entry made from their id by ensureE, so the marking, the saved paper and the printout work the same for all. */
  const CPK = { chapters: ['Chapters I choose', 'A real question paper from any mix of chapters', 'red', 'paper'], num: [SUB => SUB.id === 'maths' ? 'Sums only' : 'Numericals only', 'Every question is a calculation, from warm-up to board level', 'orange', 'sigma'], rx: ['Reactions only', 'Complete, balance, and write equations with conditions', 'green', 'flask'], code: ['Coding only', 'Predict the output, then write programs and web pages', 'violet', 'steps'], dia: ['Diagrams and differences', 'Draw and label, and “differentiate between”: the marks that are easiest to secure', 'teal', 'target'], gram: ['Grammar only', 'One topic, a few topics, or all the grammar at once', 'violet', 'doc'] };
  const cpWant = { physics: ['num'], maths: ['num'], chemistry: ['rx', 'num'], computer: ['code'], biology: ['dia'], english: ['gram'], nepali: ['gram'] };
  const GRAMU = { nepali: ['n-varna', 'n-spell', 'n-padvarga', 'n-shabda', 'n-affix', 'n-samas', 'n-sandhi', 'n-rupayan', 'n-vakya'], english: ['e-adj', 'e-concord', 'e-prep', 'e-modals', 'e-tense', 'e-gerund', 'e-conj', 'e-relative', 'e-voice', 'e-reported'] };
  const cpName = k => typeof CPK[k][0] === 'function' ? CPK[k][0](SUB) : CPK[k][0];
  const DRAWQ = /\b(draw|diagram|sketch|label|figure of)/i, DIFFQ = /\b(differen|distinguish|compare)/i, eTxt = e => (e.stem || '') + ' ' + e.parts.map(p => p[0]).join(' ');
  const cpUnits = k => k === 'chapters' ? SUB.order.filter(u => TS.some(t => t.unit === u)) : k === 'num' ? numUnits() : k === 'rx' ? rxUnits() : k === 'code' ? ['c-basics', 'c-control', 'c-arrays', 'html', 'css'].filter(u => SUB.order.includes(u)) : k === 'gram' ? (GRAMU[SUB.id] || []).filter(u => SUB.order.includes(u)) : SUB.order.filter(u => cpPool('dia', [u], 'x').length);
  /* marks shared over the points of an answer: fewer points than marks give the first ones more; more points than marks are joined */
  const spread = (l, m) => { if (l.length > m) { const o = Array.from({ length: m }, () => []); l.forEach((x, i) => o[Math.min(m - 1, Math.floor(i * m / l.length))].push(x)); return o.map(x => [x.join('; '), 1]); } const b = Math.floor(m / l.length); let r = m % l.length; return l.map(x => [x, b + (r-- > 0 ? 1 : 0)]); };
  const nmX = x => esc(x).replace(/~/g, '∼').replace(/\^(⅓|½|¼|Δn)/g, '^{$1}');
  const NMK = [2, 3, 5];
  /* grammar: quiz items that make sense without their options become written ones, "write the answer and the rule". Every second one is set aside for this, so it never also appears in the objective part */
  const oddId = id => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) >>> 3 & 1;
  const gwOk = q => { const a = q.o[q.a]; return a && a[1] && a[1].length > 8 && String(a[0]).length < 90 && (/…/.test(q.q) || (/“[^”]+”/.test(q.q) && /^(passive|the (comparative|superlative|plural|past)|change|correct|join|report|active)|(पदवर्ग|समास|सन्धि|विग्रह|विच्छेद|उपसर्ग|प्रत्यय|स्रोत)[^?]*(हो|हुन्छ|बन्छ|छ|के)/i.test(q.q))) && !/which of|following|which (sentence|one|pair)|which is|तलका|मध्ये|कुनमा|मा कुन वाक्य|कुन चाहिँ/i.test(q.q) && !/^(both|all|none|neither|no change|दुवै|सबै|कुनै)/i.test(a[0]) && oddId(q.id) === 1; };
  const gwPool = us => us.flatMap(u => { const l = TS.filter(t => t.unit === u).flatMap(t => t.quiz.filter(gwOk)), o = []; for (let i = 0; i + 1 < l.length; i += 2) o.push({ id: 'gw:' + l[i].id + '+' + l[i + 1].id, u, m: 4 }); return o; });
  function ensureE(id) {
    if (E[id]) return E[id]; const [k, ...r] = String(id).split(':'), v = r.join(':'); let e = null;
    if (k === 'nm') { const u = v.replace(/-\d+$/, ''), n = numsOf(u).find(x => x.id === v); if (n) { const m = NMK[n.l - 1]; e = { gl: LV[n.l - 1], marks: m, parts: [[nmX(n.q), spread([...n.s.map(nmX), 'Answer: ' + nmX(n.a)], m), n.s.length > 1 ? ['steps', [...n.s.map(nmX), '<b>' + nmX(n.a) + '</b>']] : null]] }; } }
    else if (k === 'py') { const p = v.split('+').map(x => { const i = x.indexOf('/'); return pyOf(x.slice(0, i)).find(y => y.id === x.slice(i + 1)); }); if (p.every(Boolean)) e = { gl: p.some(x => x.bd.length) ? 'Asked in a board exam' : 'Asked in a college paper', marks: p.reduce((a, x) => a + x.mk, 0), parts: p.map(x => [x.q, spread(x.a, x.mk)]) }; }
    else if (k === 'rx2' || k === 'rx3') { const l = v.split('.').map(i => RXS[+i]); if (l.length && l.every(Boolean)) e = k === 'rx2' ? { gl: 'Complete and balance', marks: 2 * l.length, parts: l.map(x => ['~' + x.l + '~ ' + x.ar + ' ?', [['Correct products', 1], ['Balanced', 1]], ['p', '~' + x.l + '~ ' + x.ar + ' ~' + x.r + '~ (' + x.c + ')']]) } : { gl: 'Write the equation', marks: 3 * l.length, parts: l.map(x => [x.n + '. Write the balanced equation with the conditions.', [['Correct reactants and products', 1], ['Balanced', 1], ['Conditions: ' + x.c, 1]], ['p', '~' + x.l + '~ ' + x.ar + ' ~' + x.r + '~<br>' + x.note]]) }; }
    else if (k === 'co') { const p = coFind(v); if (p) e = { gl: 'Predict the output', marks: 2, parts: [['Write exactly what this program prints: ' + p.t + '.<pre class="ex-code"><code>' + paintCode(p.code).replace(/[{}~_^`]/g, c => '&#' + c.charCodeAt(0) + ';') + '</code></pre>', [['The right values', 1], ['The right lines and spaces', 1]], ['code', p.code, p.out, p.why]]] }; }
    else if (k === 'nq') { const p = v.split('+').map(x => ensureE('nm:' + x)); if (p.every(Boolean)) e = { gl: 'Two-part problem', marks: p.reduce((a, x) => a + x.marks, 0), parts: p.flatMap(x => x.parts) }; }
    else if (k === 'gw') { const p = v.split('+').map(x => Q[x]); if (p.every(Boolean)) { const ne = /[\u0900-\u097f]/.test(p[0].q); e = { gl: ne ? 'उत्तर र कारण' : 'Answer and rule', marks: 2 * p.length, stem: ne ? 'उत्तर लेख्नुहोस् र कारण पनि दिनुहोस्।' : 'Write the answer, and give the rule or reason.', parts: p.map(q => [q.q, [[(ne ? 'उत्तर: ' : 'Answer: ') + q.o[q.a][0], 1], [(ne ? 'कारण: ' : 'Rule: ') + q.o[q.a][1], 1]]]) }; } }
    else if (k === 'df') { const d = DF.find(x => x.id === v); if (d) { const n = Math.min(5, Math.max(2, d.rows.length)); e = { gl: 'Differentiate', marks: n, parts: [['Differentiate between ' + dfName(d.h[1]) + ' and ' + dfName(d.h[2]) + '. Give ' + (n === 1 ? 'one point' : n + ' points') + '.', spread(d.rows.slice(0, Math.max(n, d.rows.length)).map(x => (x[0] ? x[0] + ': ' : '') + x[1] + ' / ' + x[2]), n), ['table', d.h, d.rows]]] }; } }
    else if (k === 'bk') { const q = BQID[v]; if (q) e = { gl: 'From the booklet', marks: 5, stem: q.st || '', parts: [[String(q.q).replace(/\s*\[[\d+×x\s.]+\]\s*$/, ''), [['The main points are right', 3], ['Complete, with its example, diagram or labels', 2]], ['ans', q.a]]] }; }
    if (!e) return null; e.id = id; e.g = 'S'; return (E[id] = e);
  }
  /* the pool of one section, each {id, u, m} */
  const cpPool = (k, us, sec) => { const ts = us.flatMap(u => TS.filter(t => t.unit === u)), un = t => t.unit, ex = f => ts.flatMap(t => t.exam.filter(f).map(e => ({ id: e.id, u: un(t), m: e.marks }))), py = f => us.flatMap(u => pyOf(u).filter(f).map(x => ({ id: 'py:' + u + '/' + x.id, u, m: x.mk }))), nm = l => us.flatMap(u => numsOf(u).filter(n => n.l === l).map(n => ({ id: 'nm:' + n.id, u, m: NMK[l - 1] })));
    if (sec === 'A') return ts.flatMap(t => t.quiz.filter(q => !q.basic && !(k === 'gram' && gwOk(q))).map(q => ({ id: q.id, u: un(t), m: 1 })));
    if (k === 'num') return sec === '1' ? nm(1) : sec === '2' ? nm(2) : nm(3);
    if (k === 'code') return sec === '1' ? us.flatMap(u => coOf(u).map(p => ({ id: 'co:' + p.id, u, m: 2 }))) : ex(e => sec === '3' ? e.g === 'C' : e.g === 'B' && /program|code|write|output/i.test(eTxt(e))).concat(sec === '2' ? py(x => x.mk === 5 && /program|code|html|css|tag/i.test(x.q)) : []);
    if (k === 'dia') { const bk = f => us.flatMap(u => TS.filter(t => t.unit === u).flatMap(t => bqOf(t)).filter(q => f(q.q)).map(q => ({ id: 'bk:' + q.id, u, m: 5 }))); const d = () => [...ex(e => DRAWQ.test(eTxt(e)) && e.marks <= 8), ...py(x => DRAWQ.test(x.q) && x.mk >= 3), ...bk(q => DRAWQ.test(q))], f = () => [...dfOf().filter(x => us.includes(x.t.unit)).map(x => ({ id: 'df:' + x.id, u: x.t.unit, m: Math.min(5, Math.max(2, x.rows.length)) })), ...py(x => DIFFQ.test(x.q) && !DRAWQ.test(x.q) && x.mk >= 2 && x.mk <= 5), ...bk(q => DIFFQ.test(q) && !DRAWQ.test(q))]; return sec === '1' ? d() : sec === '2' ? f() : [...d(), ...f()]; }
    if (k === 'gram') return sec === 'W' ? gwPool(us) : ex(e => e.g === sec);
    /* chapters: a written group also takes past questions of the same marks, and pairs of short ones (2 + 3) from one chapter, as board papers do */
    const w = marksOf(sec), own = ex(e => e.g === sec); if (!/^[BC]$/.test(sec) || !['physics', 'chemistry', 'maths', 'biology', 'computer'].includes(SUB.id)) return own;
    const pair = sec === 'B' ? us.flatMap(u => { const l = pyOf(u), a = l.filter(x => x.mk === 2), b = l.filter(x => x.mk === 3); return a.slice(0, b.length).map((x, i) => ({ id: 'py:' + u + '/' + x.id + '+' + u + '/' + b[i].id, u, m: 5 })); }) : [];
    const two = sec === 'C' && w === 8 ? us.flatMap(u => { const n = numsOf(u), a = n.filter(x => x.l === 2), b = n.filter(x => x.l === 3); return a.slice(0, b.length).map((x, i) => ({ id: 'nq:' + x.id + '+' + b[i].id, u, m: 8 })); }) : [];
    return [...own, ...py(x => x.mk === w), ...pair, ...two, ...(sec === 'B' && w === 5 ? nm(3) : [])]; };
  const hash = t => { let h = 5381; for (const c of t) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
  /* paper no (from 1) of k questions out of the pool: endless shuffled rounds; in a round the chapters take turns */
  const deal = (pool, k, no, key) => { const n = pool.length; k = Math.min(k, n); if (!k) return []; const out = [], rounds = {}, round = r => rounds[r] || (rounds[r] = pick(pool, n, seededFor(key, r + 1))); for (let i = (no - 1) * k; i < no * k; i++) { let r = Math.floor(i / n), c = round(r)[i % n]; if (out.includes(c)) c = round(r).find(x => !out.includes(x) && round(r).indexOf(x) > i % n) || pool.map(x => x.id).find(x => !out.includes(x)); out.push(c); } return out; };
  const CPS = [['s', 'Short', .34], ['m', 'Half', .55], ['l', 'Full', 1]];
  /* the sections of a paper: [group, title, how many at full length] */
  const cpPlan = (k, size) => { const sum = a => a.reduce((x, y) => x + y, 0); if (k === 'num') return [['1', 'Warm-up numericals', 6], ['2', 'Standard numericals', 6], ['3', 'Board level numericals', 4]]; if (k === 'rx') return [['1', 'Complete and balance', 10], ['2', 'Write the equation', 7], ['3', 'Reactions in exam questions', 3]]; if (k === 'code') return [['A', 'Choose the best answer', 7], ['1', 'Predict the output', 6], ['2', 'Write the program', 5], ['3', 'Long question', 1]]; if (k === 'dia') return [['1', 'Draw and label', 6], ['2', 'Differentiate between', 6]];
    if (k === 'gram') return SUB.id === 'nepali' ? [['A', 'सही उत्तर छान्नुहोस्', 16], ['H', gName('H'), 4], ['G', gName('G'), 2], ['J', gName('J'), 4], ['W', 'उत्तर र कारण लेख्नुहोस्', 3]] : [['A', 'Choose the best answer', 25], ['B', 'Written grammar', 4], ['W', 'Write the answer and the rule', 6]];
    const wr = written().map(g => [g, gName(g), sum(SUB.plan[g])]); if (!SUB.plan.A && size === 'l') return wr;
    return [['A', SUB.plan.A && sum(SUB.plan.A) ? gName('A') : 'Objective questions', sum(SUB.plan.A || []) || 11], ...wr]; };
  const cpDraw = (k, us, size, no) => { const f = (CPS.find(x => x[0] === size) || CPS[2])[2], key = [SUB.id, k, us.join(','), size].join('|'), P = { a: [], b: [], names: {}, marks: 0, used: {} };
    for (const [g, name, n] of cpPlan(k, size)) { let c = Math.max(1, Math.round(n * f)), ids = [], pool = [];
      if (k === 'rx' && g !== '3') { pool = RXS.filter(x => us.includes(x.u) && (g !== '2' || !/^test/i.test(x.n))).map(x => ({ id: String(x.i), u: x.u, m: g === '1' ? 2 : 3 })); const l = deal(pool, c, no, key + (g === '2' ? '|x' : '')); if (l.length) ids = [(g === '1' ? 'rx2:' : 'rx3:') + l.join('.')]; }
      else { pool = k === 'rx' ? us.flatMap(u => [...TS.filter(t => t.unit === u).flatMap(t => t.exam.filter(e => e.g === 'B' && /→|equation|reaction|happens when/i.test(JSON.stringify(e.parts))).map(e => ({ id: e.id, u, m: e.marks }))), ...pyOf(u).filter(x => x.mk === 5 && /equation|reaction|happens when|convert/i.test(x.q)).map(x => ({ id: 'py:' + u + '/' + x.id, u, m: 5 }))]) : cpPool(k, us, g); ids = deal(pool, c, no, key + '|' + g); }
      P.used[g] = pool.length; if (!ids.length) continue; if (g === 'A') { P.a = ids; P.marks += ids.length; P.names.A = name; } else { const ok = ids.filter(ensureE); if (!ok.length) continue; P.b.push([g, ok]); P.names[g] = name; P.marks += ok.reduce((m, id) => m + E[id].marks, 0); } }
    const hours = SUB.hours || 3, rate = k === 'chapters' ? hours * 60 / SUB.full : k === 'gram' ? 1.4 : 1.9; P.mins = Math.max(10, Math.round(P.marks * rate / 5) * 5); return P; };
  const cpSel = k => { let o = {}; try { o = JSON.parse(localStorage.getItem('neb11.cps') || '{}') || {}; } catch (e) { } const all = cpUnits(k), v = o[SUB.id + '|' + k] || {}; return { us: all.filter(u => (Array.isArray(v.us) ? v.us : k === 'chapters' ? [] : all).includes(u)), size: CPS.some(x => x[0] === v.size) ? v.size : '' }; };
  const cpKeep = (k, sel) => { try { const o = JSON.parse(localStorage.getItem('neb11.cps') || '{}') || {}; o[SUB.id + '|' + k] = sel; localStorage.setItem('neb11.cps', JSON.stringify(o)); } catch (e) { } };
  const cpAuto = n => n <= 1 ? 's' : n <= 4 ? 'm' : 'l', cpSize = sel => sel.size || cpAuto(sel.us.length);
  const cpKey = (k, us, size) => [SUB.id, k, hash(us.join(',')), size].join('|');
  const cpGrid = k => { const sel = cpSel(k), size = cpSize(sel); if (!sel.us.length) return '<p class="cp-e">Tick at least one chapter, and your 15 papers appear here.</p>'; const d = cpDraw(k, sel.us, size, 1), n = Object.values(d.used).reduce((a, b) => a + b, 0), key = cpKey(k, sel.us, size), secs = cpPlan(k, size).filter(x => d.names[x[0]]);
    return '<div class="cp-sum"><b>' + d.marks + ' marks, ' + (d.mins >= 60 ? Math.floor(d.mins / 60) + ' h' + (d.mins % 60 ? ' ' + d.mins % 60 + ' min' : '') : d.mins + ' min') + '</b><span>' + secs.map(x => esc(d.names[x[0]]) + (x[0] === 'A' ? ' ' + d.a.length : ' ' + (k === 'rx' && x[0] !== '3' ? E[(d.b.find(y => y[0] === x[0]) || [0, [0]])[1][0]].parts.length : (d.b.find(y => y[0] === x[0]) || [0, []])[1].length))).join(' · ') + '</span><small>Made from ' + n + ' different questions on ' + (sel.us.length === 1 ? 'this ' + (k === 'gram' ? 'topic' : 'chapter') : 'these ' + sel.us.length + (k === 'gram' ? ' topics' : ' chapters')) + '. Questions come again only after all of them have been used.</small></div><div class="papers">' + Array.from({ length: PAPERS }, (_, i) => { const b = S.cp[key + '|' + (i + 1)]; return '<button type="button" class="pbtn' + (b ? ' done' : '') + '" data-act="cpGo" data-k="' + k + '" data-n="' + (i + 1) + '"><b>Paper ' + (i + 1) + '</b><small>' + (b ? 'Best ' + b[0] + ' of ' + b[1] : 'Not taken') + '</small></button>'; }).join('') + '</div>'; };
  function cpPage(k) {
    if (!CPK[k] || (k !== 'chapters' && !(cpWant[SUB.id] || []).includes(k))) return mock(); if (bkWait) { main.innerHTML = '<header class="head"><h1>' + esc(cpName(k)) + '</h1><p class="lead">Loading the questions…</p></header>'; return; }
    const all = cpUnits(k), sel = cpSel(k), on = new Set(sel.us), word = k === 'gram' ? 'topics' : SUB.unitWord && SUB.id !== 'english' ? SUB.unitWord : 'chapters', gr = k === 'chapters' ? groupsOf(SUB).map(g => [g.t, g.us.map(x => x[2]).filter(u => all.includes(u))]).filter(g => g[1].length) : [['', all]], one = gr.length > 12;
    main.innerHTML = '<header class="head"><p class="crumb"><a href="#/' + SUB.id + '/mock">Mock tests</a></p><h1>' + esc(cpName(k)) + '</h1><p class="lead">' + CPK[k][1] + '. Choose, then take any of the 15 papers.</p></header><div id="mk">' + paperBox() + '<section class="cp-pick"><h2><i>1</i> Which ' + word + '?</h2><p class="soft">Tap the boxes, or press one and slide down to tick many.</p><div class="btns"><button type="button" class="btn quiet" data-act="cpAll" data-k="' + k + '" data-v="1">All</button><button type="button" class="btn quiet" data-act="cpAll" data-k="' + k + '" data-v="">None</button></div>' + (one ? [['', gr.flatMap(g => g[1])]] : gr).map(g => (g[0] ? '<h3>' + math(g[0]) + '</h3>' : '') + '<ul class="cp-l">' + g[1].map(u => '<li><label class="tk cp-t" data-g="cp"><input type="checkbox" data-cp="' + u + '" data-k="' + k + '"' + (on.has(u) ? ' checked' : '') + '><span>' + esc(unitTitle(u)) + '</span></label></li>').join('') + '</ul>').join('') + '</section><section class="cp-pick"><h2><i>2</i> How long a paper?</h2><div class="fo-cs">' + CPS.map(x => '<button type="button" class="fo-c" data-act="cpSize" data-k="' + k + '" data-v="' + x[0] + '" aria-pressed="' + (cpSize(sel) === x[0]) + '"><b>' + x[1] + '</b></button>').join('') + '</div></section><section class="cp-pick"><h2><i>3</i> Take a paper</h2><div id="cp-g" aria-live="polite">' + cpGrid(k) + '</div></section></div>';
  }
  const cpCards = () => '<h2>Choose your own</h2><div class="hub cp-hub">' + ['chapters', ...(cpWant[SUB.id] || [])].map(k => hub('#/' + SUB.id + '/mock/' + k, CPK[k][2], CPK[k][3], 15, esc(cpName(k)), CPK[k][1] + '.', 'Choose')).join('') + '</div>';
  const cpRefresh = k => { const g = $('#cp-g'); if (g) g.innerHTML = cpGrid(k); const sz = cpSize(cpSel(k)); $$('[data-act=cpSize]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === sz)); };
  /* the paper in progress is kept on the device, so a reload or a phone closing the tab does not lose it */
  const PKEY = 'neb11.paper', savedPaper = () => { try { const p = JSON.parse(localStorage.getItem(PKEY) || 'null'); if (!p || p.sub !== SUB.id || (p.set && bkWait)) return null; if (Array.isArray(p.a) && p.a.every(id => Q[id]) && Array.isArray(p.b) && p.b.every(x => Array.isArray(x) && Array.isArray(x[1]) && x[1].every(id => ensureE(id))) && typeof p.end === 'number') { if (!p.or || typeof p.or !== 'object' || !Object.entries(p.or).every(([k, v]) => E[k] && E[v])) p.or = {}; return p; } localStorage.removeItem(PKEY); return null; } catch (e) { return null; } };
  const savePaper = () => { if (!test || test.done) return; const picks = {}; $$('#mk [data-mq]').forEach(f => { const c = $('input:checked', f); if (c) picks[f.dataset.mq] = +c.value; }); try { localStorage.setItem(PKEY, JSON.stringify({ sub: SUB.id, full: test.full, no: test.no, a: test.a, b: test.b, or: test.or, end: test.end, set: test.set, picks })); } catch (e) { /* storage full: the paper still works in this page */ } };
  const BKEY = 'neb11.bkpaper', savedBook = () => { try { if (bkWait) return null; const p = JSON.parse(localStorage.getItem(BKEY) || 'null'); if (!p || p.sub !== SUB.id) return null; if (!(Array.isArray(p.ids) && p.ids.length && p.ids.every(id => BQID[id]) && typeof p.end === 'number')) { localStorage.removeItem(BKEY); return null; } return p; } catch (e) { return null; } };
  const bookBox = () => { const p = savedBook(); if (!p) return ''; const m = Math.max(0, Math.round((p.end - Date.now()) / 6e4)); return `<div class="note n-key resume-bk"><p><b>You have a booklet paper in progress</b>: ${p.ids.length} questions, ${m ? `${m} min left` : 'time is up'}.</p><div class="btns"><button type="button" class="btn" data-act="bookResume">Continue my booklet paper</button></div></div>`; };
  const resumeBox = () => bookBox() + paperBox();
  const paperBox = () => { const p = savedPaper(); if (!p) return ''; const m = Math.max(0, Math.round((p.end - Date.now()) / 6e4)), n = Object.keys(p.picks || {}).length; return `<div class="note n-key resume"><p><b>You have a paper in progress</b>${p.no ? ` (paper ${p.no})` : ''}: ${n} of ${p.a.length} answers chosen, ${m ? `${m} min left` : 'time is up'}.</p><div class="btns"><button type="button" class="btn" data-act="resume">Continue my paper</button></div></div>`; };
  /* the questions of a paper. A numbered paper (no = 1 to 15) is seeded and draws only from the frozen pool in data/paper-pool.js, so it stays the same paper when questions are added; random papers and quick tests use every question. */
  function drawPaper(c, full, no) {
    const rnd = no ? seededFor(c.id, no) : Math.random, PP = no && window.PAPER_POOL, inPool = (t, id) => { if (!PP) return true; const f = PP[t.id]; if (!f) return false; if ((f.x || []).includes(id)) return true; const m = id.startsWith(t.id + '-') && /^([a-z])(\d+)$/.exec(id.slice(t.id.length + 1)); return !!m && +m[2] < (f[m[1]] || 0); };
    /* task 267: units in the order of the areas, not of the chapters, so numbered papers stay the same */
    const inArea = c.areas.map(x => x[1].flatMap(u => c.ts.filter(t => t.unit === u[2])));
    const pool = (g, i) => inArea[i].flatMap(t => g === 'A' ? t.quiz.filter(q => !q.basic && inPool(t, q.id)).map(q => ({ id: q.id, u: t.unit })) : t.exam.filter(e => e.g === g && inPool(t, e.id)).map(e => ({ id: e.id, u: t.unit })));
    const take = (g, p) => p.flatMap((n, i) => pick(pool(g, i), n, rnd));
    const b = full ? Object.keys(c.plan).filter(g => g !== 'A').map(g => [g, take(g, c.plan[g])]) : [];
    /* task 250: like the board paper, the last question of Group B and of Group C has an OR choice from the same area, so the grid and the total stay the same */
    const a = full ? take('A', c.plan.A) : shuffle(take('A', c.quick)); /* drawn before the OR choices, so the numbered papers keep the questions they always had */
    const or = {}; if (full) { const used = new Set(b.flatMap(x => x[1])), unitOf = id => (TS.find(t => t.exam.some(e => e.id === id)) || {}).unit;
      for (const [g, ids] of b) { if (!['B', 'C'].includes(g)) continue; for (const q of ids.slice().reverse()) { const alt = pick(pool(g, AREA[unitOf(q)]).filter(x => !used.has(x.id)), 1, rnd)[0]; if (alt) { or[q] = alt; used.add(alt); break; } } } }
    return { a, b, or };
  }
  function paper(full, no, saved, set) {
    if (saved) set = saved.set; const D = saved ? null : set ? cpDraw(set.k, set.us, set.size, no) : drawPaper(SUB, full, no), B = saved ? saved.b : D.b;
    test = saved ? { full: saved.full, no: saved.no, a: saved.a, b: B, or: saved.or || {}, ans: {}, end: saved.end } : { full, no, a: D.a, b: B, or: D.or || {}, ans: {}, end: Date.now() + (full ? (SUB.hours || 3) * 60 : 10) * 6e4 };
    if (set) { if (D) { set = { k: set.k, us: set.us, size: set.size, key: set.key, title: set.title, names: D.names, marks: D.marks, mins: D.mins }; test.end = Date.now() + D.mins * 6e4; } test.set = set; }
    full = test.full; no = test.no; const nm = g => set ? set.names[g] || gName(g) : gName(g);
    const orq = id => test.or && test.or[id] ? `<div class="orp">${examQ(id)}<p class="or-w"><b>OR</b> <span class="soft">Answer only one of these two questions.</span></p>${examQ(test.or[id]).replace('<section class="paper"', `<section class="paper alt" data-or="${id}"`)}</div>` : examQ(id);
    const long = (ids, g) => ids.length ? `<h2>${set ? esc(nm(g)) : gName(g)}</h2><p class="soft">${set ? `${ids.reduce((m, id) => m + E[id].marks, 0)} marks` : `${ids.length} × ${marksOf(g)} marks`}${ids.some(id => test.or && test.or[id]) ? ', with one OR choice' : ''}. Write your answers on paper.</p>${ids.map(orq).join('')}` : '';
    $('#mk').classList.toggle('setp', !!set); $('#mk').innerHTML = `${set ? `<header class="pp-top"><p>${SUB.name}, Class 11</p><h2 class="pno">${esc(set.title)}: Paper ${no}</h2><p class="pp-m"><span>Time: ${set.mins >= 60 ? `${Math.floor(set.mins / 60)} h${set.mins % 60 ? ` ${set.mins % 60} min` : ''}` : `${set.mins} min`}</span><span>Full marks: ${set.marks}</span></p><small>${set.us.length > 6 ? `${set.us.length} chapters` : esc(set.us.map(unitTitle).join(', '))}</small></header>` : no ? `<h2 class="pno">Paper ${no}</h2>` : ''}<p class="clock" role="timer" id="clock"></p>${test.a.length ? `<h2>${set ? esc(nm('A')) : full ? gName('A') : 'Quick test'}</h2><p class="soft">${test.a.length} × 1 mark. Answers are shown after you finish.</p>` : ''}<div class="mk-type"${test.a.length ? '' : ' hidden'}><label for="mk-in">Sat this part on paper? Type in your answers</label><input id="mk-in" class="search" autocomplete="off" spellcheck="false" placeholder="1A 2C 3B … or ACB…"><button type="button" class="btn quiet" data-act="mkType">Fill in my answers</button><p class="soft" id="mk-msg" aria-live="polite"></p></div>${test.a.map((id, i) => `<fieldset class="q" data-mq="${id}"><legend>${i + 1}. ${math(Q[id].q)}</legend>${Q[id].fig ? fig(Q[id].fig) : ''}<div class="opts${Q[id].figs ? ' pics' : ''}">${order(id).map((j, k) => `<label><input type="radio" name="${id}" value="${j}"><b>${'ABCD'[k]}</b>${Q[id].figs ? P.plot(Q[id].figs[j]) : `<span>${math(Q[id].o[j][0])}</span>`}</label>`).join('')}</div><div class="fb"></div></fieldset>`).join('')}${test.b.map(([g, ids]) => long(ids, g)).join('')}<section class="mk-sheet" aria-hidden="true"${test.a.length ? '' : ' hidden'}><h2>Answer sheet: ${full ? gName('A') : 'Quick test'}</h2><p class="soft">Tick one box for each question. Later, open the same paper on the site and choose the same answers.</p><table><thead><tr><th>Q</th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody>${test.a.map((id, i) => `<tr><th>${i + 1}</th>${'ABCD'.split('').map(() => '<td><span class="mk-box"></span></td>').join('')}</tr>`).join('')}</tbody></table></section><div id="mk-end"><button type="button" class="btn" data-act="finish">Finish and check</button></div>`;
    $$('#mk .paper [data-act=marks]').forEach(b => { b.hidden = true; }); scrollTo(0, 0);
    const tick = () => { const c = $('#clock'); if (!c || !test) return clearInterval(clock); const s = Math.max(0, Math.round((test.end - Date.now()) / 1000)); c.textContent = s ? `Time left: ${s >= 3600 ? Math.floor(s / 3600) + ' h ' : ''}${Math.floor(s % 3600 / 60)} min ${String(s % 60).padStart(2, '0')} s` : 'Time is up. Finish the line you are writing.'; };
    clearInterval(clock); clock = setInterval(tick, 1000); tick();
    if (saved) Object.entries(saved.picks || {}).forEach(([id, i]) => { const r = $(`#mk [data-mq="${id}"] input[value="${i}"]`); if (r) r.checked = true; });
    savePaper();
  }
  const secMarks = p => $$('input:checked', p).reduce((s, c) => s + +c.dataset.m, 0);
  const longMarks = () => $$('#mk .paper:not(.alt)').reduce((t, p) => { const a = $(`#mk .paper.alt[data-or="${p.dataset.e}"]`); return t + Math.max(secMarks(p), a ? secMarks(a) : 0); }, 0);
  const mockScore = () => { if (!test || !test.done) return; const n = test.right + longMarks();
    if (!test.full && ssOn() && S.ss.cur >= 0) { const x = S.ss.steps[S.ss.cur]; if (x && x.k === 'exam' && x.s === SUB.id && !x.done) { x.done = 1; x.score = `${n} of ${test.a.length}`; save(); } } /* Study now: the exam step is done when its quick test is marked */ $('#mk-score').textContent = `${n} of ${test.set ? test.set.marks : test.full ? SUB.full : test.a.length}`; if (test.set) { const k = test.set.key + '|' + test.no; if (!S.cp[k] || n > S.cp[k][0]) S.cp[k] = [n, test.set.marks]; save(); return; } if (test.full && n > best()) S.mocks[SUB.id] = n; if (test.no && n > (S.mocks[SUB.id + '#' + test.no] ?? -1)) S.mocks[SUB.id + '#' + test.no] = n; if (test.full) save(); };

  const TABS = [['learn', 'Lessons'], ['notes', 'Notes'], ['explore', 'Try it'], ['map', 'Mind map'], ['poster', 'One page'], ['practice', 'Practise'], ['exam', 'Exam'], ['booklet', 'Booklet'], ['priority', 'Priority'], ['doubts', 'Doubts']];
  function topic(tab, sec) {
    if (tab === 'quick') tab = 'poster'; if (!TABS.some(t => t[0] === tab)) tab = 'learn'; topicOpen = true; S.last = T.id; save();
    if (tab === 'learn' && T.learn.some(s => s.id === sec)) return player(sec);
    const n = SUB.order.indexOf(T.unit) + 1, chi = SUB.chapters ? SUB.chapters.findIndex(c => c[1].includes(T.unit)) : -1, tabs = TABS.filter(t => (t[0] !== 'exam' || T.exam.length) && (t[0] !== 'booklet' || bqOf(T).length));
    main.innerHTML = `<header class="head unit"><div><h1>${math(T.title)}</h1><p class="lead">${SUB.name}, ${chi >= 0 ? (SUB.plainChapters ? SUB.chapters[chi][0] : `chapter ${chi + 1}: ${SUB.chapters[chi][0]}`) : `${oneUnit()} ${n} of ${SUB.order.length}`}. ${UNIT[T.unit][3]}</p></div>${ring(progress())}<div class="btns hd-b">${ST.listenBtn('Listen to this topic', 'btn btn-i')}</div></header><nav class="tabs" aria-label="Parts of this unit">${tabs.map(([id, t]) => `<a href="${BASE}${id}"${id === tab ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav><div id="tab" class="t-${tab}"></div>`;
    const on = $('.tabs [aria-current]'); if (on && on.parentNode.scrollWidth > on.parentNode.clientWidth) on.parentNode.scrollLeft = on.offsetLeft - 60;
    ({ learn: sec === 'all' ? notes : lessons, notes, explore, map: unitMap, poster, practice, exam, booklet: topicBook, priority: () => topicPriority(sec), doubts: () => { $('#tab').innerHTML = `<h2>Doubts about ${T.title}</h2><p>Start with the hint. Open the next step only if you still need it.</p>${doubtBox('tab')}`; showDoubts('tab', ''); } })[tab]();
  }

  /* ---------- lessons: a path, then one idea at a time ---------- */
  function lessons() {
    const nx = nextLesson(T), next = SUB.ts[SUB.ts.indexOf(T) + 1];
    $('#tab').innerHTML = `<div class="lay"><ol class="path">${T.learn.map((s, j) => { const done = S.read[rk(T, s.id)], now = s === nx; return `<li class="${done ? 'done' : now ? 'now' : ''}"><a href="${BASE}learn/${s.id}"><i aria-hidden="true">${done ? '✓' : j + 1}</i><span><b>${math(s.h)}</b>${s.d ? `<small>${math(s.d)}</small>` : ''}</span><em>${done ? 'Read again' : now ? (S.at[rk(T, s.id)] ? 'Continue' : 'Start') : 'Open'}</em></a><span class="path-m">${ic('clock')} about ${Math.round(PLAN.partMin(s))} min${VID[T.id + '/' + s.id] ? ` <a class="chip-v" href="https://www.youtube.com/watch?v=${encodeURIComponent(VID[T.id + '/' + s.id][0])}" target="_blank" rel="noopener">${ic('play')} Video</a>` : ''}</span></li>`; }).join('')}<li class="path-test${T.quiz.every(q => S.q[q.id] && !S.q[q.id].wrong) ? ' done' : ''}"><a href="${BASE}practice"><i aria-hidden="true">${ic('quiz')}</i><span><b>Test yourself</b><small>MCQs and flashcards for this unit</small></span><em>Open</em></a></li></ol>
    <div class="lay-r"><div id="mini"></div>${vBox(T)}<a class="btn btn-i" href="${BASE}explore">${ic('flask')} ${T.lab ? 'Open the full experiment' : 'Open the activities'}</a><div class="acs">${act(BASE + 'notes', 'blue', 'doc', 'Read the notes on one page', 'The whole unit to skim and revise, with cover mode to test yourself')}${tkIn(T).length ? act(`#/${SUB.id}/tricks/${T.id}`, 'violet', 'bulb', 'Memory tricks', `${tkIn(T).length} short sentence${tkIn(T).length === 1 ? '' : 's'} that hold${tkIn(T).length === 1 ? 's' : ''} a list for you`) : ''}${(l => l.length ? act(BASE + 'priority', 'red', 'rank', 'Exam questions by priority', `${l.filter(x => x.tier === 0).length} top priority of ${l.length}, by subtopic`) : '')(pqOf(T.unit).filter(x => x.t === T))}${(l => l.length ? act(`#/${SUB.id}/past/${T.unit}`, 'orange', 'star', 'Past questions', `${l.length} asked before${l.some(x => x.bd.length) ? `, ${l.filter(x => x.bd.length).length} in board exams` : ''}, with answers`) : '')(pyOf(T.unit).filter(x => x.t === T))}${act(BASE + 'exam', 'violet', 'paper', 'Exam practice', 'Written questions in the board pattern, with marking points')}</div><details class="cardbox a-green"><summary><span class="hc-i">${ic('target')}</span><span class="ac-x"><strong>What you must be able to do</strong><small>The CDC learning outcome for this unit</small></span></summary><p>${math(T.outcome)}</p>${T.code ? `<p>${T.code}.</p>` : ''}${T.why ? `<p><b>In the exam.</b> ${math(T.why)}</p>` : ''}</details>${!nx && next ? `<p><a class="btn quiet" href="${base(next)}learn">Next unit: ${next.title}</a></p>` : ''}</div></div>`;
    showcase($('#mini'), T);
  }
  /* Notes: everything in the lessons on one page for skimming and revision. Worked examples fold away; quiz checks become a test button. */
  const noteBlock = b => b[0] === 'worked' ? `<details class="nt-w"><summary>Worked example: ${math(b[1])}</summary>${note('example', b[1], `<p>${b[2]}</p><ol class="work">${b[3].map(s => `<li><div>${s[0]}</div><p class="why">Why: ${s[1]}</p></li>`).join('')}</ol>`)}</details>` : b[0] === 'check' ? '' : block(b);
  /* task 267: the same notes as neat handwriting on plain paper. Nothing is typed twice: both versions come from the lesson.
     Marker colours keep the meanings used on the whole site: blue = key idea, violet = formula, green = example, red = mistake, yellow = word or tip to remember. */
  const hwPick = w => `<div class="hw-pick" role="group" aria-label="Choose how it looks"><button type="button" data-act="hw" data-v="0" aria-pressed="${!S.hand}"><span class="hp-i hp-t" aria-hidden="true"><i></i><i></i><i></i></span><span><b>Study version</b><small>${w ? 'Clean summary for the screen' : 'Cover the meanings and test yourself'}</small></span></button><button type="button" data-act="hw" data-v="1" aria-pressed="${!!S.hand}"><span class="hp-i hp-h" aria-hidden="true">Aa</span><span><b>Handwritten version</b><small>Pen, markers and diagrams on plain paper, ready to print</small></span></button></div>`;
  const hwKey = `<ul class="hw-key" aria-label="What the marker colours mean"><li class="k-w">Word to learn</li><li class="k-k">Key idea</li><li class="k-f">Formula</li><li class="k-e">Example</li><li class="k-m">Mistake to avoid</li></ul>`;
  const hwBlock = b => b[0] === 'check' || (b[0] === 'try' && !Array.isArray(b[1])) ? '' : b[0] === 'try' ? `<section class="note n-example"><h3>Try it yourself</h3><ol>${b[1].map(q => `<li>${term(q[0])}<br><b>Answer:</b> ${term(q[1])}</li>`).join('')}</ol></section>` : b[0] === 'worked' ? note('example', b[1], `<p>${b[2]}</p><ol class="work">${b[3].map(s => `<li><div>${s[0]}</div><p class="why">${s[1]}</p></li>`).join('')}</ol>`) : b[0] === 'derive' ? `<section class="note n-formula"><h3>${math(b[1])}</h3><ol class="work">${(b[2] || []).map(t => `<li>${term(t)}</li>`).join('')}</ol></section>` : b[0] === 'code' ? `<figure class="code"><pre><code>${esc(b[1])}</code></pre>${b[2] != null ? `<pre class="out"><b>Output</b>\n${esc(b[2])}</pre>` : ''}${b[3] ? `<figcaption>${math(b[3])}</figcaption>` : ''}</figure>` : block(b);
  const hwHead = (t, small) => `<header class="hw-head"><p>${SUB.name}, Class 11</p><h2>${t}</h2>${small ? `<p class="hw-one">${small}</p>` : ''}${hwKey}</header>`;
  function handNotes() {
    const p = POSTERS[T.id] || [T.title, ''];
    $('#tab').innerHTML = `${hwPick()}<div class="btns"><button type="button" class="btn" data-act="print">Print the handwritten notes</button></div><article class="hw hw-notes"${SUB.id === 'nepali' ? ' lang="ne"' : ''}>${hwHead(math(T.title), `${math(p[0])} ${math(p[1])}`)}${T.learn.map((s, i) => `<section class="hw-s"><h2><i>${i + 1}</i><span>${math(s.h)}</span></h2>${s.k.length ? `<dl class="hw-w">${s.k.map(k => `<div><dt>${math(k[0])}</dt><dd>${term(k[1])}</dd></div>`).join('')}</dl>` : ''}${s.b.filter(b => !(b[0] === 'defs' && b[1].length === s.k.length && b[1].every((d, j) => d[0] === s.k[j][0]))).map(hwBlock).join('')}</section>`).join('')}</article><div class="btns"><a class="btn" href="${BASE}practice">Test yourself now</a></div>`; pics();
  }
  /* one sheet: the most useful pieces of the unit, cut to what fits on an A4 page */
  function handPoster() {
    const p = POSTERS[T.id], all = T.learn.flatMap(s => s.b), len = x => String(x).replace(/<[^>]*>/g, '').length, short = (k, max, n) => { let u = 0; const out = []; all.filter(b => b[0] === k).forEach(b => { const l = len(b[1]) + len(b[2]); if (out.length < n && u + l <= max) { out.push(b); u += l; } }); return out; };
    const fo = short('formula', 600, 5), ke = short('key', fo.length ? 440 : 900, 4), mi = short('mistake', 380, 3), ti = short('tip', 200, 1); let u = 0; const wo = T.learn.flatMap(s => s.k).filter(k => { const l = len(k[0]) + len(k[1]); if (u + l > (fo.length ? 420 : 1000)) return false; u += l; return true; });
    const fg = all.filter(b => b[0] === 'fig').slice(0, fo.length > 2 ? 1 : 2), box = (c, h, l) => l.length ? `<section class="hw-b ${c}"><h3>${h}</h3>${l.map(b => `<div><h4>${math(b[1])}</h4><div>${term(b[2])}</div></div>`).join('')}</section>` : '';
    /* what is left of the sheet holds the chapter's parts, one line each */
    const L = l => l.reduce((a, b) => a + len(b[1]) + len(b[2]) + 60, 0); let room = (SUB.id === 'maths' ? 2900 : 3800) - u - wo.length * 15 - L(ke) - L(mi) - L(ti) - L(fo) * 1.9 - fg.length * 420; const gl = T.learn.map(s => { const k = s.k.find(k => !wo.includes(k) && len(k[1]) < 130); return [s.h, k ? `<em>${math(k[0])}:</em> ${math(k[1])}` : s.d ? math(s.d) : '', k ? 0 : 1]; }).sort((a, b) => a[2] - b[2]).filter(g => { const l = len(g[0]) + len(g[1]) + 40; if (!g[1] || l > room) return false; room -= l; return true; });
    $('#tab').innerHTML = `${hwPick(1)}<div class="btns"><button type="button" class="btn" data-act="print">Print this handwritten page</button></div><article class="hw hw-one-page"${SUB.id === 'nepali' ? ' lang="ne"' : ''}>${hwHead(math(T.title), `${math(p[0])} ${math(p[1])}`)}<div class="hw-cols">${wo.length ? `<section class="hw-b b-w"><h3>Words to know</h3><dl class="hw-w">${wo.map(k => `<div><dt>${math(k[0])}</dt><dd>${math(k[1])}</dd></div>`).join('')}</dl></section>` : ''}${fg.length ? block(fg[0]) : ''}${box('b-f', SUB.sheet || 'Patterns', fo)}${box('b-k', 'Key ideas', ke)}${fg[1] ? block(fg[1]) : ''}${box('b-m', 'Mistakes to avoid', mi)}${box('b-t', 'Exam tip', ti)}${gl.length > 2 ? `<section class="hw-b b-g"><h3>${'Part by part'}</h3><ul>${gl.map(g => `<li><b>${math(g[0])}.</b> ${g[1]}</li>`).join('')}</ul></section>` : ''}</div></article><div class="btns"><a class="btn" href="${BASE}practice">Test yourself now</a><a class="btn quiet" href="${BASE}notes">Open the full notes</a></div>`; pics();
  }
  function notes() {
    if (S.hand) return handNotes();
    const p = POSTERS[T.id] || [T.title, ''], kq = s => s.b.filter(x => x[0] === 'check').map(x => x[1]).filter(q => Q[q]);
    $('#tab').innerHTML = `<article id="notes" class="notes${S.cover ? ' covered' : ''}"><header class="nt-head"><p class="nt-one"><b>${math(p[0])}</b> ${math(p[1])}</p>${T.why ? `<p><b>In the exam.</b> ${math(T.why)}</p>` : ''}${hwPick()}<div class="btns"><button type="button" class="btn quiet" data-act="ncover" aria-pressed="${!!S.cover}">${S.cover ? 'Show meanings' : 'Cover meanings'}</button><button type="button" class="btn quiet" data-act="print">Print these notes</button></div><p class="soft">Read one part, cover it and say it from memory, then press “Test me”. Recalling makes it stick; reading it again does much less.</p><nav class="nt-toc" aria-label="Parts of these notes">${T.learn.map((s, i) => `<button type="button" class="toc-c${S.read[rk(T, s.id)] ? ' done' : ''}" data-act="goto" data-id="${s.id}"><i>${S.read[rk(T, s.id)] ? '✓' : i + 1}</i><span>${math(s.h)}</span></button>`).join('')}</nav></header>${T.learn.map((s, i) => `<section class="lesson nt" id="n-${s.id}"><h2>${i + 1}. ${math(s.h)}</h2>${s.d && !s.x ? `<p class="soft">${math(s.d)}</p>` : ''}${s.k.length ? `<div class="recall nt-k">${s.k.map(k => `<button type="button" data-act="recall" aria-expanded="${!S.cover}" class="${S.cover ? '' : 'open'}"><b>${math(k[0])}</b><span>${term(k[1])}</span></button>`).join('')}</div>` : ''}${s.b.filter(b => !(b[0] === 'defs' && b[1].length === s.k.length && b[1].every((d, i) => d[0] === s.k[i][0]))).map(noteBlock).join('')}<div class="btns nt-end">${kq(s).length ? `<button type="button" class="btn btn-i" data-act="ntest" data-s="${s.id}">${ic('quiz')} Test me on this part (${kq(s).length})</button>` : ''}<a class="btn quiet btn-i" href="${BASE}learn/${s.id}">${ic('steps')} Step-by-step lesson</a>${VID[T.id + '/' + s.id] ? `<a class="btn quiet btn-i" href="https://www.youtube.com/watch?v=${encodeURIComponent(VID[T.id + '/' + s.id][0])}" target="_blank" rel="noopener">${ic('play')} Watch a video</a>` : ''}</div><div id="nr-${s.id}" class="nt-run"></div></section>`).join('')}<a class="big-cta" href="${BASE}practice"><span class="hc-i">${ic('quiz')}</span><span class="ac-x"><strong>Test yourself on the whole ${oneUnit()}</strong><small>${T.quiz.length} MCQs and ${T.cards.length} flashcards. Recalling is what makes it stick.</small></span><span class="btn">Start</span></a></article>`;
  }
  /* Cuts a lesson into screens that each hold about one idea. Short lead-in text stays with what follows it. */
  const LOAD = { p: 1, h: .5, defs: 2.4, fig: 2, formula: 1.8, key: 1.6, tip: 1, mistake: 1.6, example: 1.5, list: 1.6, steps: 2, worked: 4, derive: 4, table: 3, match: 4, code: 3, say: 1.6 };
  const lead = b => b[0] === 'p' || b[0] === 'h';
  const screens = s => {
    const out = []; let cur = [], w = 0;
    const flush = () => { const tail = []; while (cur.length && lead(cur[cur.length - 1])) tail.unshift(cur.pop()); if (cur.length) out.push(cur); cur = tail; w = tail.reduce((a, b) => a + LOAD[b[0]], 0); };
    s.b.forEach(b => {
      if (b[0] === 'check' || b[0] === 'try') { flush(); if (cur.length) { out.push(cur); cur = []; w = 0; } out.push([b]); return; }
      const l = LOAD[b[0]]; if (w + l > 4.6 && cur.some(x => !lead(x))) flush(); cur.push(b); w += l;
    });
    if (cur.length) out.push(cur); return out;
  };
  const lineBlock = b => b[0] === 'derive' ? `<section class="note n-formula"><h3>${math(b[1])}</h3><ol class="work steps">${b[2] ? b[2].map((t, i) => `<li${i ? ' hidden' : ''}>${term(t)}</li>`).join('') : ''}</ol></section>` : block(b);
  let PL = null;
  /* task 213: printing a lesson screen prints the whole screen, every step and every line of a derivation, without the player controls */
  const plPrintFill = () => { const box = $('.player'); if (!PL || !box) return; const old = $('.pl-print', box); if (old) old.remove();
    const body = PL.s.b.filter(b => b[0] !== 'check' && b[0] !== 'try').map(b => b[0] === 'derive' ? `<section class="note n-formula"><h3>${math(b[1])}</h3><ol class="work steps">${(b[2] || []).map(t => `<li>${term(t)}</li>`).join('')}</ol></section>` : block(b)).join('');
    box.insertAdjacentHTML('beforeend', `<section class="pl-print" aria-hidden="true"><p class="soft">${math(T.title)}</p><h1>${math(PL.s.h)}</h1>${body}</section>`); };
  /* task 215: closed answer boxes do not render on paper, so open them for printing and shut them again afterwards */
  addEventListener('beforeprint', () => $$('main details.bq:not([open])').forEach(d => { d.open = true; d.dataset.pr = '1'; }));
  addEventListener('afterprint', () => $$('main details[data-pr]').forEach(d => { d.open = false; d.removeAttribute('data-pr'); }));
  /* task 227: a saved PDF gets a clear name: subject, topic and what was printed */
  const PRWHAT = { notes: 'Notes', poster: 'One page summary', learn: 'Lesson', formulas: 'Formula sheet', mistakes: 'My mistakes', week: 'My week', plan: 'Exam plan', kit: 'Exam kit', booklet: 'Booklet', mock: 'Mock paper', practicals: 'Practicals', teacher: 'Teacher list', map: 'Mind map', practice: 'Practice', explore: 'Try it', exam: 'Exam questions', code: 'C programs', progress: 'My progress', session: 'Study now', review: 'Review', past: 'Past questions' };
  let prOld = '';
  const printTitle = () => { const h = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/').filter(Boolean), co = (window.StudyApp && StudyApp.CO) || [], sub = co.find(c => c.id === h[0]), top = sub && h[2] && typeof TOPICS !== 'undefined' ? TOPICS.find(t => t.id === h[2] && t.sub === sub.id) : null, w = [...h].reverse().find(x => PRWHAT[x]), h1 = (($('main h1') || {}).textContent || '').trim();
    const no = ($('#mk .pno') || {}).textContent || '';
    const bits = top ? [sub.name, top.title, w === 'learn' && h1 && h1 !== top.title ? h1 : '', PRWHAT[w] || ''] : sub ? [sub.name, w === 'booklet' && h1 ? h1 : '', w ? PRWHAT[w] : h1, w === 'mock' ? no.trim() : ''] : w === 'kit' ? [h1 || PRWHAT.kit] : w ? [PRWHAT[w]] : [];
    bits.splice(0, bits.length, ...bits.filter((x, k, a) => x && a.indexOf(x) === k));
    return (bits.length ? bits.join(' - ') : 'Class 11 Study') + ' | Class 11'; };
  addEventListener('beforeprint', () => { if (!prOld) prOld = document.title; document.title = printTitle(); });
  addEventListener('afterprint', () => { if (prOld) { document.title = prOld; prOld = ''; } });
  /* task 235: a printed practical is a lab sheet: under the sample readings, an empty copy of the observation table to fill in by hand */
  const labSheetFill = () => $$('main details.prac').forEach(d => { if (d.querySelector('.lab-blank')) return; const h = [...d.querySelectorAll('p > b')].find(b => /^Observation/.test(b.textContent)); if (!h) return;
    let t = h.parentElement.nextElementSibling; while (t && t.tagName !== 'TABLE' && !(t.matches('p') && t.querySelector(':scope > b'))) t = t.nextElementSibling; if (!t || t.tagName !== 'TABLE') return;
    const c = t.cloneNode(true); c.classList.add('lab-blank'); c.removeAttribute('id'); c.setAttribute('aria-hidden', 'true'); c.querySelectorAll('tbody td').forEach(td => { td.textContent = ''; });
    t.insertAdjacentHTML('afterend', '<p class="lab-blank lab-bt" aria-hidden="true"><b>Your readings</b></p>'); t.nextElementSibling.insertAdjacentElement('afterend', c); });
  /* task 237: printing the code lab gives the program with line numbers (wrapped, never cut off), what the user types, and the output; the editor controls do not print */
  const codePrintFill = () => { const box = $('#cl'); if (!box) return; const old = $('.cl-print', box); if (old) old.remove(); const ed = $('textarea', box); if (!ed) return;
    const isC = !!$('[data-inp]', box), inp = isC ? $('[data-inp]', box).value.trim() : '', out = $('.out', box), outT = out ? out.textContent.replace(/^Output\s*/, '').trim() : '';
    box.insertAdjacentHTML('beforeend', `<section class="cl-print" aria-hidden="true"><h2>${isC ? 'My C program' : 'My web page code'}</h2><ol class="cl-code">${ed.value.replace(/\s+$/, '').split('\n').map(l => `<li>${esc(l) || ' '}</li>`).join('')}</ol>${isC ? `<p><b>Input:</b> ${inp ? esc(inp) : 'none'}</p><p><b>Output</b></p><pre class="cl-out">${esc(outT && outT !== 'Press Run.' ? outT : 'Not run yet: press Run before printing to include the output.')}</pre>` : ''}</section>`); };
  /* task 243: when the site is opened from a web address, keep an offline copy (sw.js) so it works with no internet later and can be installed on a phone; opened as plain files it already works offline */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) { addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
    /* task 265: the saved copy opens first, so after an update the page still shows the old lessons; say so and offer the new version (never reload by itself: a test may be open) */
    if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => { if (document.getElementById('upd')) return;
      document.body.insertAdjacentHTML('beforeend', '<div id="upd" role="status"><span>New lessons are ready.</span><button type="button" class="btn">Show them</button></div>'); document.querySelector('#upd button').onclick = () => location.reload(); }); }
  addEventListener('beforeprint', codePrintFill); try { matchMedia('print').addEventListener('change', e => { if (e.matches) codePrintFill(); }); } catch (e) { }
  addEventListener('beforeprint', labSheetFill); try { matchMedia('print').addEventListener('change', e => { if (e.matches) labSheetFill(); }); } catch (e) { }
  addEventListener('beforeprint', plPrintFill); try { matchMedia('print').addEventListener('change', e => { if (e.matches) plPrintFill(); }); } catch (e) { }
  function player(sec) {
    const s = T.learn.find(x => x.id === sec), key = rk(T, sec), sc = screens(s); if (T.learn[0] === s) sc.unshift([['intro']]);
    PL = { s, sc, key, at: S.read[key] ? 0 : Math.min(S.at[key] || 0, sc.length - 1), right: 0, asked: 0, got: 0 }; document.body.classList.add('focus');
    main.innerHTML = `<section class="player"><header><a class="icon" href="${BASE}learn" aria-label="Close this lesson">✕</a><div class="steps-bar" aria-hidden="true">${sc.map(() => '<i></i>').join('')}</div><button type="button" class="icon" data-act="liAsk" aria-label="Listen to this part">${ic('sound')}</button><span id="pl-n"></span></header><h1 class="sr">${math(s.h)}</h1><div id="scr" tabindex="-1"></div><footer><button type="button" class="btn quiet" data-act="prev">Back</button><button type="button" class="btn" data-act="fwd" id="fwd">Continue</button></footer></section>`; screen();
  }
  const pending = () => $('#scr .work li[hidden]');
  const fwdLabel = () => { const q = $('#scr .q[data-q]'), skip = q && !q.dataset.done; $('#fwd').textContent = pending() ? 'Show next line' : skip ? 'Skip' : PL.at === PL.sc.length - 1 ? 'Finish lesson' : 'Continue'; $('#fwd').classList.toggle('quiet', !!skip); };
  function screen() {
    const { sc, at, s } = PL, bs = sc[at], has = k => bs.some(b => b[0] === k); S.at[PL.key] = at; save();
    $$('.steps-bar i').forEach((x, i) => { x.className = i < at ? 'on' : i === at ? 'on cur' : ''; }); $('#pl-n').innerHTML = `<span class="sr">Step </span>${at + 1} of ${sc.length}`; $('[data-act=prev]').disabled = at === 0;
    const box = $('#scr'); box.className = has('fig') && bs.length > 1 || has('intro') ? 'split' : has('match') || has('table') || has('code') ? 'wide' : ''; void box.offsetWidth; box.classList.add('in');
    if (has('intro')) { box.innerHTML = `<div class="figs" id="in-s"></div><div class="col"><h2 class="big">${math(POSTERS[T.id][0])}</h2><p>${math(T.outcome)}</p>${T.why ? `<p class="soft">${math(T.why)}</p>` : ''}</div>`; showcase($('#in-s'), T); }
    else { const f = bs.filter(b => b[0] === 'fig'), r = bs.filter(b => b[0] !== 'fig'), head = `<h2>${math(s.h)}</h2>`; box.innerHTML = box.classList.contains('split') ? `<div class="figs">${f.map(block).join('')}</div><div class="col">${head}${r.map(lineBlock).join('')}</div>` : `<div class="col">${has('check') ? '' : head}${bs.map(lineBlock).join('')}</div>`; $$('[data-act=step]', box).forEach(b => b.remove()); }
    fwdLabel(); scrollTo(0, 0); box.focus({ preventScroll: true });
  }
  function lessonEnd() {
    const s = PL.s, nx = T.learn[T.learn.indexOf(s) + 1]; S.read[PL.key] = 1; delete S.at[PL.key]; if (ssOn() && S.ss.cur >= 0) { const x = S.ss.steps[S.ss.cur]; if (x && x.k === 'weak' && x.r === PL.key) x.done = 1; } /* Study now: the re-read step is done when that part is finished */ studied(); save();
    $('.player').classList.add('over'); $('#scr').className = 'in'; $('#scr').innerHTML = `<div class="col done-s">${ring(progress())}<h2>${math(s.h)}: finished</h2>${ST.kindPart()}<p>${PL.asked ? `You answered ${PL.right} of ${PL.asked} ${PL.asked === 1 ? 'question' : 'questions'} correctly${PL.got ? ` and earned ${PL.got} points` : ''}.` : 'The ring shows how much of this unit you have done.'}</p>${s.k.length ? `<p><b>Say each meaning aloud, then tap to check.</b></p><div class="recall">${s.k.map(k => `<button type="button" data-act="recall" aria-expanded="false"><b>${math(k[0])}</b><span>${math(k[1])}</span></button>`).join('')}</div>` : ''}<div class="btns">${nx ? `<a class="btn" href="${BASE}learn/${nx.id}">Next: ${math(nx.h)}</a>` : `<a class="btn" href="${BASE}practice">Test yourself on ${T.title}</a>`}<a class="btn quiet" href="${BASE}explore">${T.lab ? 'Try the experiment' : 'Try an activity'}</a><a class="btn quiet" href="${BASE}learn">Back to the unit</a><button type="button" class="btn quiet" data-act="print">Print this lesson</button></div><div class="end-more">${(v => v ? `<div class="vcard"><p class="vcard-h">${ic('play')} Still not clear? Watch this subtopic explained</p>${vLink(v)}</div>` : '')(VID[T.id + '/' + s.id])}${(l => l.length ? act(`${BASE}priority/${s.id}`, 'red', 'rank', 'Exam questions on this subtopic', `${l.length} ranked by priority: ${l.filter(x => x.tier === 0).length} top priority. Do these next.`) : '')(pqOf(T.unit).filter(x => x.L === s))}</div></div>`;
    $$('.steps-bar i').forEach(x => { x.className = 'on'; }); $('#pl-n').textContent = 'Done'; scrollTo(0, 0); $('#scr').focus({ preventScroll: true });
    if (T.learn.every(x => S.read[rk(T, x.id)])) ST.topicDone(T);
  }

  /* ---------- experiment, mind map and one-page summary ---------- */
  const actDone = (t, i) => { const k = 'act:' + t.id, d = [...(S.goals[k] || [])]; studied(); if (!d[i]) { d[i] = 1; for (let j = 0; j < i; j++) d[j] = d[j] || 0; S.goals[k] = d; addPoints(5); toast('<b>Finished.</b> +5 points'); } save(); };
  function explore() {
    const L = T.lab, A = T.acts || []; window.StudyApp.stage = null;
    $('#tab').innerHTML = `${L ? `<h2>${math(L.h)}</h2><p class="lead"><b>Predict first.</b> ${term(L.p)}</p><div id="lab"></div>` : ''}${A.length ? '<div id="acts"></div>' : ''}${T.id === 'motion-graphs' ? `<h2>Read a graph part by part</h2><p>Choose a graph, then a part. Work out the slope and area yourself before you open the working.</p><div class="chips">${READER.map((r, i) => `<button type="button" data-act="rg" data-i="${i}">${r.name}</button>`).join('')}</div><div id="reader"></div>` : ''}`;
    if (L) window.StudyApp.stage = Stage.mount($('#lab'), T, { math, done: (S.goals[T.id] || []).slice(), onGoal: (i, d) => { S.goals[T.id] = [0, 1, 2].map(k => d[k] ? 1 : 0); addPoints(5); studied(); save(); toast('<b>You did it.</b> +5 points'); } });
    if (A.length) { const t = T; Play.mount($('#acts'), A, { math, term, done: S.goals['act:' + T.id] || [], onDone: i => actDone(t, i) }); }
    if (T.id === 'motion-graphs') reader();
  }
  function unitMap() { $('#tab').innerHTML = '<ul class="mm-key"><li class="y-word">Word</li><li class="y-formula">Formula</li><li class="y-key">Key idea</li><li class="y-mistake">Mistake to avoid</li></ul><div id="mm"></div>'; MindMap($('#mm'), treeOf(T.unit, 1), { math, term, open: 1 }); }
  function poster() {
    if (S.hand) return handPoster();
    const p = POSTERS[T.id], all = T.learn.flatMap(s => s.b), of = k => all.filter(b => b[0] === k), part = (b, c) => `<div${c ? ` class="${c}"` : ''}><h4>${math(b[1])}</h4><p>${term(b[2])}</p></div>`;
    $('#tab').innerHTML = `${hwPick(1)}<article class="poster"><header><h2>${math(p[0])}</h2><p>${math(p[1])}</p></header>${(p[2] || []).length ? `<div class="frames">${p[2].map(f => `<figure>${pic(T.id, f[0])}<figcaption>${math(f[1])}</figcaption></figure>`).join('')}</div>` : ''}${of('formula').length ? `<section class="p-f"><h3>${SUB.sheet || 'Patterns'}</h3><div class="fgrid">${of('formula').map(b => `<div class="fcard"><h4>${math(b[1])}</h4><div>${term(b[2])}</div></div>`).join('')}</div></section>` : `<section class="p-f"><h3>Words to know</h3><dl class="defs">${T.learn.flatMap(s => s.k).map(k => `<div><dt>${math(k[0])}</dt><dd>${math(k[1])}</dd></div>`).join('')}</dl></section>`}${of('key').length ? `<section class="p-k"><h3>Key ideas</h3>${of('key').map(b => part(b)).join('')}</section>` : ''}${of('mistake').length + of('tip').length ? `<section class="p-m"><h3>Where marks are lost</h3>${of('mistake').map(b => part(b)).join('')}${of('tip').map(b => part(b, 'tip')).join('')}</section>` : ''}${of('table').length ? `<section class="p-t"><h3>Compare</h3>${of('table').map(block).join('')}</section>` : ''}</article><div class="btns"><a class="btn" href="${BASE}practice">Test yourself now</a><button type="button" class="btn quiet" data-act="print">Print this summary</button></div>`; pics();
  }

  /* ---------- reading a graph part by part ---------- */
  let rd = { g: 0, p: 0 };
  function reader() {
    const g = READER[rd.g], ps = P.parts(g.pts), p = ps[rd.p] || ps[rd.p = 0], f = P.fmt, par = n => n < 0 ? `(${f(n)})` : f(n);
    $$('[data-act=rg]').forEach((b, i) => b.setAttribute('aria-pressed', i === rd.g));
    const shape = Math.abs(p.slope) < 1e-9 ? `${f(p.dt)} × ${par(p.a[1])}` : p.a[1] === 0 || p.b[1] === 0 ? `½ × ${f(p.dt)} × ${par(p.a[1] || p.b[1])}` : `½ × (${f(p.a[1])} + ${f(p.b[1])}) × ${f(p.dt)}`;
    $('#reader').innerHTML = fig({ x: g.x, y: g.y, yl: 'Velocity v (m/s)', fills: [{ p: [p.a, p.b], c: p.area < 0 ? 'mistake' : 'key' }], lines: [{ p: g.pts }, { p: [p.a, p.b], c: 'formula' }], dots: g.pts.map(q => [q[0], q[1]]) }) + `<div class="chips">${ps.map((_, i) => `<button type="button" data-act="rp" data-i="${i}" aria-pressed="${i === rd.p}">Part ${i + 1}</button>`).join('')}</div><details class="goal"><summary>Show the working for part ${rd.p + 1}</summary><p>From (${f(p.a[0])} s, ${f(p.a[1])} m/s) to (${f(p.b[0])} s, ${f(p.b[1])} m/s)</p><p><b>Acceleration</b> = (${f(p.b[1])} ${'\u2212'} ${par(p.a[1])}) ÷ ${f(p.dt)} = <b>${f(p.slope)} m/s²</b></p><p><b>Displacement</b> = ${shape} = <b>${f(p.area)} m</b></p><p><b>Whole graph:</b> displacement ${f(P.displacement(g.pts))} m, distance ${f(P.distance(g.pts))} m</p></details>`;
  }

  /* ---------- practice, cards and review share one runner ---------- */
  let run = null;
  /* a round of at most 10: open mistakes first, then questions never answered, then the ones answered longest ago */
  function quizRound(t) {
    const all = t.quiz.filter(q => !q.basic); if (all.length <= 10) return lessonOrder(all.map(q => q.id));
    const rank = q => { const r = S.q[q.id]; return !r ? 1 : r.wrong ? 0 : 2 + (r.due || 0) / 1e6; };
    return lessonOrder(shuffle(all.slice()).sort((a, b) => rank(a) - rank(b)).slice(0, 10).map(q => q.id));
  }
  /* task 262: a round runs in the order of the lesson parts (then the quiz order), so it follows the chapter */
  const lessonOrder = ids => ids.map(id => { const t = QT[id], L = qLesson(id); return [id, L && t ? t.learn.indexOf(L) : 99, t ? t.quiz.findIndex(q => q.id === id) : 0]; }).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(x => x[0]);
  function start(ids, box, after) { run = { ids, i: 0, right: 0, done: false, box, after }; show(); }
  function show() {
    const b = $(run.box); if (!b) return;
    if (run.i >= run.ids.length) { b.innerHTML = `<div class="end"><h2>${run.right} of ${run.ids.length} correct</h2><p>${run.right === run.ids.length ? 'Every answer was correct. These will come back for review so you keep them.' : 'The ones you missed are saved in your review. Fixing a mistake also earns points.'}</p>${run.after || ''}</div>`; b.scrollIntoView({ block: 'nearest' }); hold($('.end h2', b)); return; }
    const id = run.ids[run.i];
    b.innerHTML = `${run.box === '#run' ? `<h2 class="sr">${Q[id] ? 'Quiz' : 'Flashcards'}</h2>` : ''}<p class="q-top"><span class="soft">${Q[id] ? 'MCQ ' : ''}${run.i + 1} of ${run.ids.length}</span>${run.box === '#run' && Q[id] && qLesson(id) ? `<small class="ex-sub">${math(qLesson(id).h)}</small>` : ''}</p>${bar(100 * run.i / run.ids.length, 'Progress')}${Q[id] ? question(id) : card(id)}`;
    hold($('.q', b));
  }
  /* after a question or the score is drawn, keyboard and screen-reader users start there, not at the top of the page */
  function hold(el) { if (!el) return; el.tabIndex = -1; el.focus({ preventScroll: true }); }
  const hashRng = t => { let h = 2166136261; for (const c of String(t)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507) ^ Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
  /* some topics leaned on one letter (cell division: 11 of 18 answers were D). Show options in a fixed order per question: the k-th question of a topic puts its answer
     at position (k + a start chosen by the topic) mod n, and the wrong options fill the other places in a mixed order. Same on every visit, so saved papers line up. */
  const QPOS = {}; TS.forEach(t => { const off = Math.floor(hashRng(t.id)() * 4); t.quiz.forEach((q, k) => { if (!(q.id in QPOS)) QPOS[q.id] = k + off; }); });
  const order = id => { const q = Q[id], n = q.o.length, rest = shuffle(q.o.map((_, i) => i).filter(i => i !== q.a), hashRng(id)); rest.splice((QPOS[id] || 0) % n, 0, q.a); return rest; };
  const shuffle = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function practice() {
    const n = mistakes().length, nq = T.quiz.filter(q => !q.basic).length;
    $('#tab').innerHTML = `<div id="run"><h2>Practise without looking at the notes</h2><p>You earn 10 points for a first correct answer and 5 for fixing a mistake or remembering later. Opening pages earns nothing.</p><div class="two"><button type="button" class="go" data-act="quiz"><h2>${ic('quiz')} MCQ practice</h2><p>${nq > 10 ? `${nq} questions, 10 per round, 1 mark each, like Group A. Mistakes and new ones come first.` : `${nq} questions, 1 mark each, like Group A.`}</p></button><button type="button" class="go" data-act="cards"><h2>${ic('book')} Flashcards</h2><p>${T.cards.length} quick facts to recall.</p></button></div>${n ? `<button type="button" class="btn" data-act="fix">Fix ${n} ${n === 1 ? 'mistake' : 'mistakes'}</button>` : ''}</div>`;
  }

  /* ---------- mistake notebook: every wrong answer, kept for revision before the exam ---------- */
  const QT = {}; TS.forEach(t => { t.quiz.forEach(q => { QT[q.id] = t; }); t.cards.forEach(c => { QT[c[0]] = t; }); });
  const dayName = d => new Date(d * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  /* entries from before the notebook existed come from the review data: wrong, option not known */
  const notebook = () => { const out = {}; Object.keys(S.mk).forEach(id => { if (exists(id)) out[id] = S.mk[id]; }); mistakes().forEach(id => { if (!out[id]) out[id] = [1, S.q[id].due - 1, -1, 0]; }); return out; };
  /* task 170: "Study now" — one guided session of about 30 minutes from what is due: review, open mistakes, today's formula streak, the next lesson part. S.ss = { d: day, at: start time, cur: step being done, steps, snap: counts at the start, a: answers, ok: right answers } */
  let SSAUTO = '';
  const ssOn = () => !!(S.ss && S.ss.d === today());
  const ssLen = () => [15, 30, 45].includes(S.ssLen) ? S.ssLen : 30;
  const nbOpen = () => { const all = notebook(); return Object.keys(all).filter(id => !all[id][3] && Q[id]); };
  const ssDone = x => x.k === 'fs' ? fsDone() : x.k === 'les' ? !!S.read[x.r] : x.k === 'weak' || x.k === 'exam' ? !!x.done : x.k === 'mist' ? x.got >= x.n || !nbOpen().length : x.got >= x.n;
  const lesMin = x => { const t = TS.find(y => y.id === x.t), l = t && t.learn.find(y => y.id === x.l), f = (S.plan && S.plan.cfg && S.plan.cfg.pace && S.plan.cfg.pace.r) || 1; return l ? Math.round(PLAN.partMin(l) * f) : 10; }; /* task 261: the lesson part's real study time, at the student's own pace */
  const ssMin = x => x.k === 'fs' ? 5 : x.k === 'les' ? lesMin(x) : x.k === 'weak' ? 5 : x.k === 'exam' ? 10 : x.n;
  /* task 192: a session from an earlier day that was started but not finished goes into the history as unfinished, with what was done */
  const ssRoll = () => { const z = S.ss; if (!z || typeof z !== 'object' || !Array.isArray(z.steps) || z.d === today() || z.kept) return false;
    const done = z.steps.filter(x => x.k === 'fs' ? (S.fs.days || []).includes(z.d) : ssDone(x)).length; z.kept = 1;
    if (z.a || done || z.cur >= 0) { if (!Array.isArray(S.ssh)) S.ssh = []; S.ssh.push({ d: z.d, min: Math.max(1, Math.round(((z.last || z.at) - z.at) / 60000)), a: z.a || 0, ok: z.ok || 0, n: z.steps.length, done, u: done < z.steps.length ? 1 : 0 }); S.ssh = S.ssh.slice(-30); z.rolled = { done, n: z.steps.length }; }
    return true; };
  const ssBuild = () => {
    const old = S.ss; ssRoll(); const prev = old && old.rolled && old.d !== today() && old.rolled.done < old.rolled.n ? { d: old.d, done: old.rolled.done, n: old.rolled.n } : null;
    /* task 195: a rest day in the plan gets due reviews only (they keep memory alive), no new work */
    const rd = S.plan && Array.isArray(S.plan.days) && S.plan.days.find(x => x.d === today() && x.kind === 'rest');
    if (rd && !examToday()) { const nd = due().length; S.ss = { d: today(), at: Date.now(), cur: -1, len: 10, rest: 1, prev, steps: nd ? [{ k: 'rev', n: Math.min(10, nd), got: 0 }] : [], snap: { pts: S.pts, fixed: S.fixed, read: Object.keys(S.read).length }, a: 0, ok: 0 }; save(); return; }
    const xd = examToday(); if (xd) { const nd = due().length; S.ss = { d: today(), at: Date.now(), cur: -1, len: 5, xd: 1, prev, steps: nd ? [{ k: 'rev', n: Math.min(5, nd), got: 0 }] : [], snap: { pts: S.pts, fixed: S.fixed, read: Object.keys(S.read).length }, a: 0, ok: 0 }; save(); return; } /* task 190: on exam day, only a light review */
    let t = TS.find(x => x.id === S.last) || TS[0]; const l = SUBOF[t.unit].ts; if (!nextLesson(t)) t = l.slice(l.indexOf(t)).find(nextLesson) || l.find(nextLesson) || t; let s = nextLesson(t), planSays = '';
    /* task 182: when there is an exam plan, today's planned reading replaces "the next unread part" */
    const pd = S.plan && Array.isArray(S.plan.days) && S.plan.days.find(x => x.d === today()), pit = pd && pd.items.find(x => x.k === 'read' && !x.done && !x.skip && TS.some(y => y.id === x.t));
    if (pit) { const pt = TS.find(y => y.id === pit.t), range = pt.learn.slice(pit.a || 0, (pit.b == null ? pit.a || 0 : pit.b) + 1); const ps = range.find(x => !S.read[rk(pt, x.id)]) || range[0]; if (ps) { t = pt; s = ps; try { planSays = PLAN.say(pit)[0]; } catch (e) { planSays = 'Today’s plan'; } } }
    const nd = due().length, open = nbOpen().length, steps = [], len = ssLen(), [nR, nM] = { 15: [5, 3], 30: [10, 5], 45: [15, 8] }[len]; /* task 181: the chosen length scales the steps */
    if (nd) steps.push({ k: 'rev', n: Math.min(nR, nd), got: 0 });
    /* task 173: when 2 or more open mistakes come from the same lesson part, re-read that part before practising them */
    const parts = {}; nbOpen().forEach(id => { const L = qLesson(id), t2 = QT[id]; if (L && t2) { const r = rk(t2, L.id); (parts[r] = parts[r] || { t: t2.id, l: L.id, r, n: 0 }).n++; } });
    const weak = Object.values(parts).filter(x => x.n >= 2).sort((a, b) => b.n - a.n)[0];
    if (len >= 30 && weak && !(s && rk(t, s.id) === weak.r)) steps.push({ k: 'weak', t: weak.t, l: weak.l, r: weak.r, n: weak.n });
    /* task 206: no open mistakes, so use the answer tally: re-read the topic with the lowest share right (5+ answers, below 60%) */
    else if (len >= 30 && !open) { const lw = TS.filter(x => S.ta[x.id] && S.ta[x.id][0] >= 5 && S.ta[x.id][1] / S.ta[x.id][0] < .6).sort((a, b) => S.ta[a.id][1] / S.ta[a.id][0] - S.ta[b.id][1] / S.ta[b.id][0] || S.ta[b.id][0] - S.ta[a.id][0])[0];
      if (lw) { const ls = lw.learn.find(x => !S.read[rk(lw, x.id)]) || lw.learn[0]; if (ls && !(s && rk(t, s.id) === rk(lw, ls.id))) steps.push({ k: 'weak', t: lw.id, l: ls.id, r: rk(lw, ls.id), n: 0, sh: S.ta[lw.id].slice() }); } }
    if (open) steps.push({ k: 'mist', n: Math.min(nM, open), got: 0 });
    /* task 179: in the last 14 days before the exam, a timed quick test (the mock's own 10-question test, marked the same way) in the studied subject with the lowest recall */
    const dl = daysLeft(); if (len >= 30 && dl != null && dl >= 0 && dl <= 14) { const mine = CO.filter(c => c.areas && c.ts.some(t2 => t2.learn.some(x => S.read[rk(t2, x.id)]) || t2.quiz.some(q => S.q[q.id]))), pool = mine.length ? mine : [SUBOF[t.unit]].filter(c => c.areas), w = pool.slice().sort((a, b) => recallOf(a.ts) - recallOf(b.ts))[0]; if (w) steps.push({ k: 'exam', s: w.id, dl }); }
    if (fsSubs().length && !fsDone()) steps.push({ k: 'fs' });
    const used = () => steps.reduce((m, x) => m + ssMin(x), 0); /* a lesson part only when the time allows (5 minutes of slack) */
    if (s && used() + Math.min(10, lesMin({ t: t.id, l: s.id })) <= len + 5) { /* a long part still starts when 10 minutes are left; its real time is shown, so the session total is honest */ steps.push({ k: 'les', t: t.id, l: s.id, r: rk(t, s.id), plan: planSays || undefined }); const s2 = t.learn.slice(t.learn.indexOf(s) + 1).find(x => !S.read[rk(t, x.id)]); if (len >= 45 && s2 && used() + Math.min(10, lesMin({ t: t.id, l: s2.id })) <= len + 5) steps.push({ k: 'les', t: t.id, l: s2.id, r: rk(t, s2.id) }); }
    S.ss = { d: today(), at: Date.now(), cur: -1, len, prev, steps, snap: { pts: S.pts, fixed: S.fixed, read: Object.keys(S.read).length }, a: 0, ok: 0 }; save();
  };
  const ssName = x => x.k === 'exam' ? `Exam practice: 10-minute quick test in ${CO.find(c => c.id === x.s).name}` : x.k === 'weak' ? (t => `Re-read: ${math(t.learn.find(y => y.id === x.l).h)}`)(TS.find(y => y.id === x.t)) : x.k === 'rev' ? `Review ${x.n} ${x.n === 1 ? 'question' : 'questions'} you are about to forget` : x.k === 'mist' ? `Practise ${x.n} ${x.n === 1 ? 'mistake' : 'mistakes'} from your notebook` : x.k === 'fs' ? 'Today’s formula streak' : (t => `Read: ${math(t.learn.find(y => y.id === x.l).h)}`)(TS.find(y => y.id === x.t));
  const ssNote = x => x.k === 'exam' ? (x.score ? `Scored ${x.score}` : `${x.dl === 0 ? 'Your exam is today' : x.dl === 1 ? 'Your exam is tomorrow' : `${x.dl} days to your exam`}; your weakest subject so far`) : x.k === 'weak' ? (t => x.sh ? `You got ${x.sh[1]} of ${x.sh[0]} right in ${math(t.title)}, your lowest share` : `${x.n} of your open mistakes come from this part of ${math(t.title)}`)(TS.find(y => y.id === x.t)) : x.k === 'rev' || x.k === 'mist' ? `${Math.min(x.got, x.n)} of ${x.n} answered` : x.k === 'fs' ? 'Say each formula from memory, then check' : (t => x.plan ? `From your exam plan: ${x.plan}` : `${SUBOF[t.unit].name}: ${math(t.title)}`)(TS.find(y => y.id === x.t));
  const ssHist = () => { const h = Array.isArray(S.ssh) ? S.ssh : []; if (!h.length) return `<p>No study session finished yet. <a href="#/session">Start one</a>: about 30 minutes from what is due today.</p>`;
    const wk = h.filter(x => x.d > today() - 7), a = wk.reduce((n, x) => n + x.a, 0), ok = wk.reduce((n, x) => n + x.ok, 0);
    return `<p class="ssh-t">${wk.length} ${wk.length === 1 ? 'session' : 'sessions'} in the last 7 days${a ? `, ${Math.round(100 * ok / a)}% right` : ''}.</p><ol class="ssh">${h.slice(-7).reverse().map(x => `<li><b>${dayName(x.d)}</b> ${x.min} min · ${x.a} ${x.a === 1 ? 'answer' : 'answers'}${x.a ? `, ${x.ok} right` : ''} · ${x.u ? `unfinished, ${x.done} of ${x.n} steps` : `${x.n} ${x.n === 1 ? 'step' : 'steps'}`}</li>`).join('')}</ol><p><a href="#/session">Start a study session</a></p>`; };
  /* task 184: answers per day, S.al[day] = [answered, right], kept for 60 days, for the weekly report */
  const alLog = ok => { if (!S.al || typeof S.al !== 'object' || Array.isArray(S.al)) S.al = {}; const d = today(), e = S.al[d] || (S.al[d] = [0, 0]); e[0]++; if (ok) e[1]++; Object.keys(S.al).forEach(k => { if (+k < d - 60) delete S.al[k]; }); };
  const weekData = (d = today()) => { const from = d - 6, inW = x => x >= from && x <= d, al = S.al && typeof S.al === 'object' ? S.al : {};
    const ans = Object.keys(al).filter(k => inW(+k)).reduce((m, k) => [m[0] + al[k][0], m[1] + al[k][1]], [0, 0]), logFrom = Object.keys(al).map(Number).sort((a, b) => a - b)[0];
    const ssh = (Array.isArray(S.ssh) ? S.ssh : []).filter(x => inW(x.d)), mk = notebook(), fixed = Object.values(mk).filter(m => m[3] && inW(m[3])).length;
    const studiedSub = CO.filter(c => c.ts.some(t => t.learn.some(x => S.read[rk(t, x.id)]) || t.quiz.some(q => S.q[q.id])));
    const open = {}; Object.keys(mk).filter(id => !mk[id][3] && QT[id]).forEach(id => { open[QT[id].id] = (open[QT[id].id] || 0) + 1; });
    const tsStudied = TS.filter(t => t.learn.some(x => S.read[rk(t, x.id)]) || t.quiz.some(q => S.q[q.id]));
    const top = tsStudied.map(t => ({ t, open: open[t.id] || 0, rec: recallOf([t]) })).sort((a, b) => b.open - a.open || a.rec - b.rec).slice(0, 3);
    const tw = {}; Object.keys(S.tad || {}).filter(k => inW(+k)).forEach(k => Object.entries(S.tad[k]).forEach(([id, v]) => { const x = tw[id] = tw[id] || [0, 0]; x[0] += v[0]; x[1] += v[1]; }));
    const lowT = TS.filter(t => tw[t.id] && tw[t.id][0] >= 5).sort((a, b) => tw[a.id][1] / tw[a.id][0] - tw[b.id][1] / tw[b.id][0] || tw[b.id][0] - tw[a.id][0])[0], low = lowT ? [lowT, tw[lowT.id]] : null;
    return { d, from, low, tw, days: S.days.filter(inW).length, ss: ssh.length, min: ssh.reduce((m, x) => m + x.min, 0), ans, logFrom, fixed, subs: (studiedSub.length ? studiedSub : CO).map(c => [c, recallOf(c.ts)]), top }; };
  /* task 193: each number of the week, compared in plain words with the 7 days before */
  const wkCmp = (now, before, unit) => { const d = now - before; return d === 0 ? 'same as last week' : `${Math.abs(d)} ${d > 0 ? 'more' : 'fewer'} than last week`; };
  function weekPage() {
    const w = weekData(), pct = w.ans[0] ? Math.round(100 * w.ans[1] / w.ans[0]) : null, b = weekData(w.d - 7), bp = b.ans[0] ? Math.round(100 * b.ans[1] / b.ans[0]) : null, logged = w.logFrom != null && w.logFrom <= b.from;
    const c = (k, t) => `<small class="wk-c" data-wk-c="${k}">${t}</small>`;
    const cPct = pct == null ? '' : !logged ? 'not counted last week' : bp == null ? 'no answers last week' : pct === bp ? 'same as last week' : `${pct > bp ? 'up' : 'down'} ${Math.abs(pct - bp)} points from ${bp}%`;
    main.innerHTML = `<header class="head"><h1>My week</h1><p class="lead">${dayName(w.from)} to ${dayName(w.d)}. A one-page summary to print or show a parent or teacher.</p><div class="btns"><button type="button" class="btn" data-act="print">Print my week</button></div></header>
      <dl class="stats wk"><div><dt>Days studied</dt><dd data-wk="days">${w.days} of 7</dd>${c('days', wkCmp(w.days, b.days))}</div><div><dt>Study now sessions</dt><dd data-wk="ss">${w.ss}${w.ss ? ` (${w.min} min)` : ''}</dd>${c('ss', wkCmp(w.ss, b.ss))}</div><div><dt>Questions answered</dt><dd data-wk="ans">${w.ans[0]}</dd>${c('ans', logged ? wkCmp(w.ans[0], b.ans[0]) : 'not counted last week')}</div><div><dt>Right</dt><dd data-wk="pct">${pct == null ? '–' : pct + '%'}</dd>${cPct ? c('pct', cPct) : ''}</div><div><dt>Mistakes fixed</dt><dd data-wk="fixed">${w.fixed}</dd>${c('fixed', wkCmp(w.fixed, b.fixed))}</div></dl>
      ${w.logFrom == null || w.logFrom > w.from ? `<p class="soft">Answers are counted from ${w.logFrom == null ? 'today' : dayName(w.logFrom)}, when this report began.</p>` : ''}
      ${w.low ? `<p class="wk-low" data-wk-low="${w.low[0].id}">Lowest share right this week: <a href="${base(w.low[0])}practice">${SUBOF[w.low[0].unit].name}: ${math(w.low[0].title)}</a>, ${w.low[1][1]} of ${w.low[1][0]} right (${Math.round(100 * w.low[1][1] / w.low[1][0])}%).${(lb => { /* task 220: the same topic last week, when it had 5 or more answers */ if (!lb || lb[0] < 5) return ''; const a = Math.round(100 * w.low[1][1] / w.low[1][0]), z = Math.round(100 * lb[1] / lb[0]); return ` <span class="wk-lowc">${a === z ? `Same as last week (${z}%).` : `${a > z ? 'Up' : 'Down'} ${Math.abs(a - z)} points from ${z}% last week.`}</span>`; })(b.tw[w.low[0].id])}</p>` : ''}
      <h2>How ready each subject is</h2><p class="soft">The share of quiz questions remembered after a gap.</p><ul class="wk-r">${w.subs.map(([c, r]) => `<li data-wk-sub="${c.id}"><span>${c.name}</span><b>${r}%</b>${bar(r, c.name + ' readiness')}</li>`).join('')}</ul>
      <h2>Chapters to work on next</h2>${w.top.length ? `<ol class="wk-t">${w.top.map(x => `<li data-wk-top="${x.t.id}"><a href="${base(x.t)}">${SUBOF[x.t.unit].name}: ${math(x.t.title)}</a><small class="soft">${x.open ? `${x.open} open ${x.open === 1 ? 'mistake' : 'mistakes'}, ` : ''}${x.rec}% remembered</small>${x.open ? `<a class="wk-p" href="#/mistakes/${x.t.id}">Practise its ${x.open === 1 ? 'mistake' : x.open + ' mistakes'}</a>` : ''}</li>`).join('')}</ol>` : '<p>Start a chapter to see which ones need work.</p>'}`;
  }
  function sessionPage() {
    if (!ssOn()) ssBuild();
    const z = S.ss, st = z.steps, done = st.map(ssDone), nx = done.indexOf(false), left = st.filter((x, i) => !done[i]).reduce((m, x) => m + ssMin(x), 0);
    if (!st.length && z.rest) { main.innerHTML = `<header class="head"><h1>Study now</h1><p class="lead">Today is a rest day in your exam plan, and no reviews are due. Rest well: it helps your memory.</p></header><p><a class="btn" href="#/plan">Open my plan</a> <a class="more" href="#/">Back to home</a></p>`; return; }
    if (!st.length && z.xd) { main.innerHTML = `<header class="head"><h1>Study now</h1><p class="lead">Exam day, and nothing needs review. Read the one-page summaries, then rest.</p></header><p><a class="btn" href="#/plan/kit">One-page summaries</a> <a class="more" href="#/">Back to home</a></p>`; return; }
    if (!st.length) { main.innerHTML = `<header class="head"><h1>Study now</h1><p class="lead">Nothing is due right now: no reviews, no open mistakes, and today’s formula streak is done. Open a subject and start a new topic.</p></header><p><a class="btn" href="#/subjects">Choose a subject</a></p>`; return; }
    const mins = Math.max(1, Math.round((Date.now() - z.at) / 60000)), read = Object.keys(S.read).length - z.snap.read;
    if (nx < 0 && !z.kept) { /* task 178: a short record of each finished session, for the Me page */ if (!Array.isArray(S.ssh)) S.ssh = []; S.ssh.push({ d: z.d, min: mins, a: z.a, ok: z.ok, n: st.length }); S.ssh = S.ssh.slice(-30); z.kept = 1; save(); }
    const fresh = z.cur < 0 && !z.a, lenBox = fresh && !z.xd && !z.rest ? `<div class="chips ss-len" role="group" aria-label="How long can you study now?">${[15, 30, 45].map(m => `<button type="button" data-act="ssLen" data-m="${m}" aria-pressed="${(z.len || 30) === m}">${m} min</button>`).join('')}</div>` : '';
    main.innerHTML = `<header class="head"><h1>Study now</h1><p class="lead">${z.prev && fresh ? `Your session on ${dayName(z.prev.d)} stopped after ${z.prev.done} of ${z.prev.n} steps. What you did then is saved, and anything still due is in today’s steps. ` : ''}${z.xd && nx >= 0 ? 'Exam day: just a light review, nothing new. ' : ''}${z.rest && nx >= 0 ? 'Rest day in your exam plan: only the reviews that are due, nothing new. ' : ''}${nx < 0 ? 'Session finished. Well done.' : `Step ${nx + 1} of ${st.length}. About ${left} ${left === 1 ? 'minute' : 'minutes'} left.`}</p>${lenBox}</header>
      <ol class="ss-steps">${st.map((x, i) => `<li class="${done[i] ? 'done' : i === nx ? 'now' : ''}" data-k="${x.k}"><i aria-hidden="true">${done[i] ? '✓' : i + 1}</i><div><b>${ssName(x)}</b><small>${ssNote(x)}${done[i] ? ' · done' : ` · about ${ssMin(x)} min`}</small></div>${done[i] ? '' : `<button type="button" class="btn${i === nx ? '' : ' quiet'}" data-act="ssGo" data-i="${i}">${x.got || (x.k === 'les' && S.at[x.r]) ? 'Continue' : 'Start'}</button>`}</li>`).join('')}</ol>
      ${nx < 0 ? `<section class="ss-sum"><h2>What you did</h2><dl class="stats"><div><dt>Questions answered</dt><dd>${z.a}</dd></div><div><dt>Right</dt><dd>${z.ok}</dd></div><div><dt>Mistakes fixed</dt><dd>${S.fixed - z.snap.fixed}</dd></div><div><dt>Lesson parts read</dt><dd>${read}</dd></div><div><dt>Points earned</dt><dd>${S.pts - z.snap.pts}</dd></div><div><dt>Time</dt><dd>${mins} min</dd></div></dl><div class="btns"><button type="button" class="btn" data-act="ssNew">Start another session</button><a class="more" href="#/">Back to home</a></div></section>` : '<p class="soft">Each step opens the page you already know. When you finish it, come back here with “Back to my study session” at the top of the page.</p>'}`;
  }
  /* task 172: the teacher-check pack (#/teacher). Items come from TEACHER-CHECK.md (data/teacher.js, made by tests/make-teacher.js, loaded only when this page opens). For each place it links to, it quotes the site's own sentences, so a teacher reads the exact wording */
  const tcStrings = o => typeof o === 'string' ? [o] : Array.isArray(o) ? o.flatMap(tcStrings) : o && typeof o === 'object' ? Object.values(o).flatMap(tcStrings) : [];
  const tcPlace = h => { const p = h.replace(/^#\//, '').split('/');
    if (p[1] === 'booklet') { const c = CO.find(x => x.id === p[0]), b = c && BK[p[0]], ch = b && b.ch.find(x => String(x.n) === p[2]); if (!c || (b && p[2] && !ch)) return null; /* a booklet not loaded yet is still a good link */
      return { name: `${c.name}: booklet${ch ? ' › ' + chLab(ch) + ' ' + ch.name : ''}`, sents: ch ? ch.qs.flatMap(q => [q.q, q.st || ''].map(x => String(x).replace(/<[^>]*>/g, ' ').trim())).filter(Boolean) : [] }; }
    const T2 = TS.find(t => t.id === p[2] && t.unit === p[1]); if (!T2) return null; const L = p[3] === 'learn' && p[4] ? T2.learn.find(x => x.id === p[4]) : null; if (p[3] === 'learn' && p[4] && !L) return null;
    const name = `${SUBOF[T2.unit].name}: ${T2.title}${L ? ' › ' + L.h : p[3] === 'doubts' ? ' › doubts' : ''}`, src = p[3] === 'doubts' ? T2.doubts.flatMap(d => [d.q, d.k]) : (L ? [L] : T2.learn).flatMap(x => tcStrings([x.h, x.d, x.k, x.b]));
    const text = src.filter(s => typeof s === 'string' && / /.test(s)).map(s => s.replace(/\[\[[^|\]]*\|([^\]]*)\]\]/g, '$1').replace(/<[^>]*>/g, ' ')).join('\n'); return { T: T2, L, name, sents: text.split(/(?<=[.?!।])\s+|\n+/).map(s => s.trim()).filter(s => s.length > 3) }; };
  const tcWant = it => { const all = [it.t, ...it.sub].join(' ').replace(/`[^`]*`/g, ' ').replace(/\*\([^)]*\)\*/g, ' '), q = [...all.matchAll(/“([^”]+)”/g)].map(m => m[1].replace(/…/g, '').trim()).filter(x => x.length > 1);
    const ne = [...new Set(all.match(/[\u0900-\u097F]{2,}/g) || [])], en = [...new Set((all.match(/\b[A-Za-z][a-z]{5,}\b/g) || []).map(w => w.toLowerCase()))].filter(w => !/^(lesson|lessons|textbook|teacher|please|should|correct|students|exact|words|summary|quotes|right|notes|which|their|there|other|cards|check|glance|added)$/.test(w)); return { q, ne, en }; };
  const tcQuote = (pl, w) => pl.sents.map(s => { const lo = s.toLowerCase(); return [s, w.q.filter(x => s.includes(x)).length * 5 + w.ne.filter(x => s.includes(x)).length * 2 + w.en.filter(x => lo.includes(x)).length]; }).filter(x => x[1] >= 2).sort((a, b) => b[1] - a[1]).slice(0, 2).map(x => x[0].length > 320 ? x[0].slice(0, 317) + '…' : x[0]);
  const tcGloss = it => { const ne = (it.t.match(/^[\u0900-\u097F][\u0900-\u097F\s\/]*/) || [''])[0].split('/').map(x => x.trim()).filter(Boolean); if (!ne.length || !window.GLOSSARY) return []; return Object.keys(GLOSSARY).filter(k => ne.some(n => String(GLOSSARY[k][0]).includes(n))).slice(0, 3).map(k => `<b>${esc(k.split(':').pop())}</b> → <span lang="ne">${esc(GLOSSARY[k][0])}</span>`); };
  const tcInline = s => esc(s).replace(/\*\(([^)]*)\)\*/g, '').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*]+)\*/g, '<i>$1</i>').replace(/`(#\/[^`]+)`/g, '').replace(/`([^`]+)`/g, '<code>$1</code>');
  let tcWait = false;
  const tcAnswered = () => (window.TEACHER || []).filter(x => !x.note && S.tca && String(S.tca[x.id] || '').trim());
  const tcText = () => { const plain = s => s.replace(/\*\(([^)]*)\)\*/g, '').replace(/[*`]/g, '').replace(/\s+/g, ' ').trim(); return ['Teacher check answers (' + new Date().toISOString().slice(0, 10) + ')', ...tcAnswered().map((x, i) => `${i + 1}. [${x.s}${x.h ? ' / ' + x.h : ''}] ${plain(x.t)}${x.sub.length ? '\n   ' + x.sub.map(plain).join('\n   ') : ''}\n   Teacher said: ${String(S.tca[x.id]).trim()}`)].join('\n\n'); };
  function teacherPage() {
    if (!window.TEACHER) { main.innerHTML = '<h1>Teacher check</h1><p>Loading…</p>'; if (!tcWait) { tcWait = true; const x = document.createElement('script'); x.src = 'data/teacher.js'; x.onload = () => { if (location.hash.startsWith('#/teacher')) teacherPage(); }; x.onerror = () => { main.innerHTML = '<h1>Teacher check</h1><p>The list (data/teacher.js) could not be loaded. Check that the file is in the site folder.</p>'; }; document.body.appendChild(x); } return; }
    if (!S.tc || typeof S.tc !== 'object') S.tc = {};
    const L = TEACHER, real = L.filter(x => !x.note), n = real.filter(x => S.tc[x.id]).length; let last = '';
    main.innerHTML = `<header class="head"><h1>Teacher check</h1><p class="lead">Points the site is not sure of, for a teacher to settle in one sitting. Each item shows the site’s own wording and a link to where it is. Tick an item when a teacher has answered, and write the answer beside it on the printout.</p><p class="tc-n" aria-live="polite">${n} of ${real.length} checked</p><div class="btns"><button type="button" class="btn" data-act="tcPrint">Print this list</button></div></header>
      <div class="tc">${L.map(it => { const head = it.s !== last ? `<h2>${esc(it.s)}</h2>` : ''; last = it.s;
        if (it.note) return head + `<p class="tc-note">${tcInline(it.t)}</p>`;
        const w = tcWant(it), places = it.links.map(h => [h, tcPlace(h)]), gl = it.links.length ? [] : tcGloss(it);
        return head + `<div class="tc-i" data-id="${esc(it.id)}"><label class="tc-c"><input type="checkbox" data-act="tcTick" data-id="${esc(it.id)}"${S.tc[it.id] ? ' checked' : ''}><span>${it.h ? `<small>${esc(it.h)}</small>` : ''}${tcInline(it.t)}</span></label>${it.sub.length ? `<ul>${it.sub.map(x => `<li>${tcInline(x)}</li>`).join('')}</ul>` : ''}
          ${places.map(([h, pl]) => pl ? `<div class="tc-p"><a href="${esc(h)}" data-tc-link>${math(pl.name)}</a>${(q => q.length ? `<blockquote>${q.map(s => `<p>${math(s)}</p>`).join('')}</blockquote>` : '')(tcQuote(pl, w))}</div>` : `<div class="tc-p tc-bad">This place is no longer on the site: <code>${esc(h)}</code></div>`).join('')}
          ${gl.length ? `<div class="tc-p"><span class="soft">On the site (tap-for-Nepali):</span> ${gl.join('; ')}</div>` : ''}
          <label class="tc-a"><span>What the teacher said</span><textarea rows="2" maxlength="2000" data-tca="${esc(it.id)}" placeholder="Type the answer here, or write it on the printout">${esc(S.tca[it.id] || '')}</textarea></label></div>`; }).join('')}</div>
      <section class="tc-out"><h2>Send the answers to Claude</h2><p>Copy every answered item as plain text, then paste it to Claude in one message. Claude will fix the lesson, quiz and cards together.</p><div class="btns"><button type="button" class="btn" data-act="tcCopy">Copy all answers</button></div><p class="soft" id="tc-cn" aria-live="polite">${tcAnswered().length} ${tcAnswered().length === 1 ? 'item has' : 'items have'} an answer.</p></section>`;
  }
  let NB = { sub: '', fixed: false, n: 30, f: '' };
  /* task 196: notebook search matches every typed word in the question, its options, the answer and the explanation */
  const nbText = id => { const q = Q[id]; return (q ? [q.q, ...q.o.flat()] : C[id] ? [C[id][1], C[id][2]] : []).join(' ').replace(/<[^>]*>/g, ' ').replace(/[{}^_~`\[\]|]/g, ' ').toLowerCase(); };
  const nbHit = id => { const w = NB.f.toLowerCase().split(/\s+/).filter(Boolean); if (!w.length) return true; const t = nbText(id); return w.every(x => t.includes(x)); }; /* task 189: a big notebook shows its newest 30, then 30 more at a time, so it opens fast on a slow phone */
  /* task 187: open mistakes grouped by chapter, most first, each with its own practice */
  const nbByCh = (all, open) => { const by = {}; open.filter(id => Q[id] || C[id]).forEach(id => { const t = QT[id]; (by[t.id] = by[t.id] || { t, ids: [] }).ids.push(id); }); return Object.values(by).sort((a, b) => b.ids.length - a.ids.length || a.t.title.localeCompare(b.t.title)); };
  const nbChapters = (all, open) => { if (NB.fixed) return ''; const g = nbByCh(all, open).filter(x => !NB.sub || SUBOF[x.t.unit].id === NB.sub); if (g.length < 2) return '';
    const row = x => `<li data-ch="${x.t.id}"><span><b>${SUBOF[x.t.unit].name}:</b> ${math(x.t.title)} <small class="soft">${x.ids.length} to fix</small></span><button type="button" class="btn quiet" data-act="nbCh" data-t="${x.t.id}">Practise this chapter</button></li>`;
    /* task 189: a big notebook can touch 100+ chapters; the 6 with most mistakes show, the rest fold away */
    return `<section class="nb-chs"><h2>Practise one chapter</h2><ul class="nb-ch">${g.slice(0, 6).map(row).join('')}</ul>${g.length > 6 ? `<details class="nb-chall"><summary>Show all ${g.length} chapters</summary><ul class="nb-ch">${g.slice(6).map(row).join('')}</ul></details>` : ''}</section>`; };

  function mistakePage() {
    const all = notebook(), ids = Object.keys(all), open = ids.filter(id => !all[id][3]), done = ids.filter(id => all[id][3]);
    const subs = CO.filter(c => ids.some(id => SUBOF[QT[id].unit] === c));
    const list = (NB.fixed ? done : open).filter(id => (!NB.sub || SUBOF[QT[id].unit].id === NB.sub) && nbHit(id)).sort((a, b) => all[b][1] - all[a][1] || all[b][0] - all[a][0]);
    const item = id => {
      const t = QT[id], m = all[id], sub = SUBOF[t.unit], q = Q[id];
      const body = q ? `<p>${m[2] >= 0 && m[2] !== q.a ? `<span class="nb-bad">You chose: ${math(q.o[m[2]][0])}</span>` : ''}<span class="nb-good">Right answer: ${math(q.o[q.a][0])}</span></p><p class="soft">${math(q.o[q.a][1])}</p>` : `<p><span class="nb-good">Answer: ${math(C[id][2])}</span></p>`;
      return `<li class="nb-i" data-id="${id}"><p class="nb-w">${sub.name} · ${math(t.title)} · wrong ${m[0] === 1 ? 'once' : m[0] + ' times'}, last on ${dayName(m[1])}${m[3] ? `, fixed on ${dayName(m[3])}` : ''}</p><h3>${math(q ? q.q : C[id][1])}</h3>${body}<p class="nb-a">${(L => L ? `<a data-lesson="${L.id}" href="${base(t)}learn/${L.id}">Read the lesson: ${math(L.h)}</a>` : `<a href="${base(t)}learn">Open the lessons</a>`)(qLesson(id))} <button type="button" class="link" data-act="nbDrop" data-id="${id}">Remove from notebook</button></p></li>`;
    };
    main.innerHTML = `<header class="head"><h1>My mistake notebook</h1><p class="lead">${ids.length ? `Every question you got wrong is kept here, with the right answer and why. ${open.length} still to fix, ${done.length} fixed. Read it the week before your exam.` : 'Questions you get wrong in practice, review and mock tests are kept here with the right answer, so you can revise them before your exam.'}</p>${open.length ? `<div class="btns"><button type="button" class="btn" data-act="nbRun">Practise the ${open.length > 20 ? '20 newest' : open.length} I still get wrong</button><button type="button" class="btn quiet" data-act="print">Print my notebook</button></div>` : ''}</header><div id="nb-run"></div>${nbChapters(all, open)}`
      + (ids.length ? `<div class="finder nb-find"><label for="nb-s">Search my notebook</label><input id="nb-s" type="search" class="search" autocomplete="off" placeholder="A word from the question or answer: friction" value="${esc(NB.f)}"></div><div class="chips" role="group" aria-label="Show"><button type="button" data-act="nbShow" data-f="" aria-pressed="${!NB.fixed}">To fix (${open.length})</button><button type="button" data-act="nbShow" data-f="1" aria-pressed="${NB.fixed}">Fixed (${done.length})</button></div>${subs.length > 1 ? `<div class="chips" role="group" aria-label="Subject"><button type="button" data-act="nbSub" data-s="" aria-pressed="${!NB.sub}">All subjects</button>${subs.map(c => `<button type="button" data-act="nbSub" data-s="${c.id}" aria-pressed="${NB.sub === c.id}">${c.name}</button>`).join('')}</div>` : ''}<ol class="nb">${list.slice(0, NB.n).map(item).join('')}</ol>${list.length > NB.n ? `<p class="nb-more"><button type="button" class="btn quiet" data-act="nbMore">Show ${Math.min(30, list.length - NB.n)} more</button> <span class="soft">Showing ${NB.n} of ${list.length}</span></p>` : ''}${list.length ? '' : NB.f ? `<p>No entry here has “${esc(NB.f)}”. Try another word, or clear the search.</p>` : `<p>${NB.fixed ? 'Nothing fixed yet. Answer a notebook question right and it moves here.' : 'Nothing left to fix here. Well done.'}</p>`}`
        : `<p><a class="btn" href="#/subjects">Go to a subject and practise</a></p>`)
      + '<div id="nb-print-slot"></div>'; nbPrintSoon();
  }
  /* task 175: the printed notebook. Every mistake still to fix, whatever the filter on screen, grouped by subject and chapter in course order, with the wrong pick, the right answer, why, and the lesson part to reread. It is shown only on paper (CSS) */
  /* task 189: the whole-notebook printout is built when the phone is idle or about to print, not while the page opens */
  const nbPrintFill = () => { const s = document.getElementById('nb-print-slot'); if (!s || s.dataset.done) return; const all = notebook(), every = Object.keys(all).filter(id => !all[id][3]);
    /* task 202: the printout follows the subject chip and the search words, and says so */
    const open = every.filter(id => (!NB.sub || SUBOF[QT[id].unit].id === NB.sub) && nbHit(id)), sc = NB.sub && CO.find(c => c.id === NB.sub), f = NB.f.trim();
    const label = [sc ? sc.name : '', f ? `matching “${esc(f)}”` : ''].filter(Boolean).join(', ');
    s.innerHTML = open.length ? nbPrint(all, open, label) : every.length && label ? `<section class="nb-print" aria-hidden="true"><h2>My mistakes to fix: none for ${label}</h2><p>Clear the filter to print all ${every.length}.</p></section>` : ''; s.dataset.done = '1'; };
  const nbPrintSoon = () => (window.requestIdleCallback || (f => setTimeout(f, 200)))(nbPrintFill, { timeout: 1500 });
  addEventListener('beforeprint', nbPrintFill); try { matchMedia('print').addEventListener('change', e => { if (e.matches) nbPrintFill(); }); } catch (e) { }
  function nbPrint(all, open, label) {
    const order = new Map(TS.map((t, i) => [t, i])), by = new Map();
    open.slice().sort((a, b) => order.get(QT[a]) - order.get(QT[b]) || a.localeCompare(b, undefined, { numeric: true })).forEach(id => { const t = QT[id], sub = SUBOF[t.unit]; if (!by.has(sub)) by.set(sub, new Map()); const m = by.get(sub); if (!m.has(t)) m.set(t, []); m.get(t).push(id); });
    const one = id => { const q = Q[id], m = all[id], L = qLesson(id);
      return `<li class="nbp-i" data-id="${id}"><p class="nbp-q">${math(q ? q.q : C[id][1])}</p>${q ? `${m[2] >= 0 && m[2] !== q.a ? `<p class="nbp-bad">I chose: ${math(q.o[m[2]][0])}</p>` : ''}<p class="nbp-good">Right answer: ${math(q.o[q.a][0])}</p><p class="nbp-why">${math(q.o[q.a][1])}</p>` : `<p class="nbp-good">Answer: ${math(C[id][2])}</p>`}<p class="nbp-w">Wrong ${m[0] === 1 ? 'once' : m[0] + ' times'}${L ? ` · reread: ${math(L.h)}` : ''}</p></li>`; };
    return `<section class="nb-print" aria-hidden="true"><h2>My mistakes to fix (${open.length})${label ? ': ' + label : ''}, ${dayName(today())}</h2>${[...by].map(([sub, m]) => `<h3>${sub.name}</h3>${[...m].map(([t, ids]) => `<h4>${math(t.title)}</h4><ol>${ids.map(one).join('')}</ol>`).join('')}`).join('')}</section>`;
  }

  /* ---------- formula streak: about five minutes a day, the formulas you are about to forget first ---------- */
  const FPOOL = TS.flatMap(t => t.learn.flatMap(l => l.b.map((b, k) => b[0] === 'formula' ? { id: `${t.id}:${l.id}:${k}`, t, h: b[1], b: b[2] } : null).filter(Boolean)));
  const FSUBS = CO.filter(c => FPOOL.some(f => SUBOF[f.t.unit] === c)).map(c => c.id);
  const fsSubs = () => (S.fs.subs || ['physics', 'chemistry', 'maths']).filter(id => FSUBS.includes(id));
  const fsDone = () => S.fs.days.includes(today());
  const fsStreak = () => { const d = [...S.fs.days].sort((a, b) => b - a); if (!d.length || today() - d[0] > 2) return 0; let n = 1; while (n < d.length && d[n - 1] - d[n] <= 2) n++; return n; };
  /* today's set: formulas that are due first, then new ones from topics already studied, then new ones in syllabus order */
  function fsPick(n = 6) {
    const t = today(), mine = FPOOL.filter(f => fsSubs().includes(SUBOF[f.t.unit].id)), seen = f => S.fs.f[f.id];
    const due = mine.filter(f => seen(f) && seen(f).due <= t).sort((a, b) => seen(a).due - seen(b).due);
    const studiedT = t2 => t2.learn.some(l => S.read[rk(t2, l.id)]);
    const fresh = mine.filter(f => !seen(f)).sort((a, b) => (studiedT(b.t) - studiedT(a.t)));
    return [...due, ...fresh].slice(0, n);
  }
  let FS = null;
  function streakPage() {
    const n = fsStreak(), d = today();
    main.innerHTML = `<header class="head"><h1>Formula streak</h1><p class="lead">About five minutes a day. Say each formula from memory, then check. The ones you miss come back tomorrow, the ones you know come back later, a little before you would forget them.</p></header>
      <div class="fs-top"><p class="fs-n"><b class="num">${n}</b> ${n === 1 ? 'day' : 'days'} in a row${fsDone() ? '. Today is done.' : ''}</p><ol class="week">${[6, 5, 4, 3, 2, 1, 0].map(k => `<li class="${S.fs.days.includes(d - k) ? 'on' : ''}${k ? '' : ' today'}"><i></i>${'SMTWTFS'[(d - k + 4) % 7]}<span class="sr">${S.fs.days.includes(d - k) ? ' done' : ' not done'}</span></li>`).join('')}</ol><p class="soft">Missing one day does not break your streak.</p></div>
      <div class="chips" role="group" aria-label="Subjects in my streak">${FSUBS.map(id => `<button type="button" data-act="fsSub" data-s="${id}" aria-pressed="${fsSubs().includes(id)}">${CO.find(c => c.id === id).name}</button>`).join('')}</div>
      <div id="fs-box">${fsSubs().length ? `<button type="button" class="btn" data-act="fsGo">${fsDone() ? 'Do a few more' : 'Start today’s five minutes'}</button>` : '<p>Choose at least one subject.</p>'}</div>`;
  }
  function fsNext() {
    const box = $('#fs-box'); if (!box) return;
    if (!FS.l.length) {
      const first = !fsDone(); if (first) { S.fs.days.push(today()); addPoints(10); } studied(); save();
      box.innerHTML = `<h2>${first ? 'Done for today' : 'Done'}</h2><p>You knew ${FS.ok} of ${FS.n} on the first try. ${first ? `Your streak is now ${fsStreak()} ${fsStreak() === 1 ? 'day' : 'days'}.` : ''} Come back tomorrow.</p><a class="btn" href="#/">Back to home</a> <button type="button" class="btn quiet" data-act="fsGo">A few more</button>`; return;
    }
    const f = FS.l[0], left = Math.max(0, 300 - Math.round((Date.now() - FS.at) / 1000));
    box.innerHTML = `<p class="soft">${FS.done} of ${FS.n} · ${SUBOF[f.t.unit].name}, ${math(f.t.title)}${left ? ` · about ${Math.ceil(left / 60)} min left` : ''}</p><h2>${math(f.h)}</h2><p>Say or write it from memory, with what each symbol means. Then check.</p><div class="fans" hidden>${term(f.b)}</div><div class="btns"><button type="button" class="btn" data-act="fsCheck">Check</button></div>`;
  }

  /* ---------- My space: to-dos, notes, a daily check-in and a weekly look-back. Kept only on this phone, never sent anywhere. ---------- */
  const MOODS = ['Great', 'Good', 'Okay', 'Low', 'Very low'];
  /* words that may mean a student is in danger: then the page shows people to call, at once */
  const RISK = /suicid|kill myself|killing myself|end my life|want to die|don.?t want to live|hurt myself|self.?harm|marna man|marna mann|marna chah|aatmahatya|atmahatya|आत्महत्या|मर्न मन|मर्न चाह|बाँच्न मन छैन/i;
  const dayOf = v => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); return m ? Math.floor(Date.UTC(+m[1], m[2] - 1, +m[3]) / 864e5) : 0; };
  const weekOf = d => d - (d + 4) % 7; /* the Sunday that starts the week, as on the home page */
  const dueText = d => { const n = d - today(); return n < 0 ? `${-n === 1 ? '1 day' : -n + ' days'} late` : n === 0 ? 'due today' : n === 1 ? 'due tomorrow' : `due ${dayName(d)}`; };
  const spDue = () => S.sp.todo.filter(x => !x.done && x.due && x.due <= today()).length;
  const TALK = `<section class="sp-talk" id="sp-talk" aria-labelledby="sp-talk-h"><h2 id="sp-talk-h">Talk to a person</h2><p>Studying is hard, and so is life sometimes. Talking helps. Start with someone you trust: a parent, an older brother or sister, a friend, your class teacher or the college counsellor.</p><ul class="sp-lines">
    <li><a href="tel:1166">1166</a> <span>National Suicide Prevention Helpline, run from the Mental Hospital, Lagankhel. For anyone who feels hopeless or thinks of ending their life. Hours and call charges can differ by network, so save the number now.</span></li>
    <li><a href="tel:1098">1098</a> <span>Child Helpline Nepal, free, day and night, for anyone under 18 who is unsafe, abused or in trouble.</span></li>
    <li><a href="tel:100">100</a> <span>Police, in an emergency.</span></li>
    <li><a href="tel:102">102</a> <span>Ambulance.</span></li></ul><p class="soft">This site cannot read or answer what you write here. If you are in danger now, call one of these numbers or tell an adult near you.</p></section>`;
  const riskBox = () => `<div class="sp-help" role="alert"><p><b>It sounds like things are very hard right now.</b> You do not have to face this alone. Please talk to someone today: a person you trust, or call <a href="tel:1166">1166</a> (suicide prevention) or <a href="tel:1098">1098</a> (child helpline, free, day and night).</p></div>`;
  let SPF = { done: false };
  function spacePage() {
    const d = today(), sp = S.sp, w = weekOf(d), c = sp.check[d] || [-1, ''], wk = sp.week[w] || ['', ''], lastW = sp.week[w - 7];
    const open = sp.todo.filter(x => !x.done).sort((a, b) => (a.due || 1e9) - (b.due || 1e9) || a.id - b.id), done = sp.todo.filter(x => x.done).sort((a, b) => b.done - a.done);
    const todo = x => `<li class="sp-todo${x.done ? ' done' : ''}${!x.done && x.due && x.due < d ? ' late' : ''}"><label><input type="checkbox" data-act="spTick" data-id="${x.id}"${x.done ? ' checked' : ''}> <span>${esc(x.t)}</span></label>${x.due ? ` <small>${x.done ? dayName(x.due) : dueText(x.due)}</small>` : ''} <button type="button" class="link" data-act="spDel" data-id="${x.id}" aria-label="Delete: ${esc(x.t)}">Delete</button></li>`;
    const recent = Object.keys(sp.check).map(Number).filter(k => k > d - 7 && k <= d).sort((a, b) => b - a);
    const risky = c[1] && RISK.test(c[1]) || c[0] === 4;
    main.innerHTML = `<header class="head"><h1>My space</h1><p class="lead">Your to-dos, notes and how your days are going. It stays only on this phone: nothing here is sent anywhere, and no one else can see it.</p><p><a class="sp-talk-l" href="#sp-talk">Need to talk to someone?</a></p></header>
      <section aria-labelledby="sp-todo-h"><h2 id="sp-todo-h">To do</h2>
        <div class="sp-add"><label for="sp-t">What do you need to finish?</label><input id="sp-t" class="search" autocomplete="off" maxlength="200" placeholder="Example: Physics practical copy"><label for="sp-d">Finish by (optional)</label><input id="sp-d" type="date" class="search"><button type="button" class="btn" data-act="spAdd">Add</button></div>
        ${open.length ? `<ul class="sp-list">${open.map(todo).join('')}</ul>` : `<p class="soft">${sp.todo.length ? 'Everything is done. Well done.' : 'Nothing yet. Add homework, practicals, forms to submit, or things to buy.'}</p>`}
        ${done.length ? `<details class="sp-done"${SPF.done ? ' open' : ''}><summary>Done (${done.length})</summary><ul class="sp-list">${done.slice(0, 30).map(todo).join('')}</ul><button type="button" class="link" data-act="spClear">Remove all done</button></details>` : ''}</section>
      <section aria-labelledby="sp-check-h"><h2 id="sp-check-h">Today’s check-in</h2><p>How are you today?</p>
        <div class="chips" role="group" aria-label="How are you today">${MOODS.map((m, i) => `<button type="button" data-act="spMood" data-i="${i}" aria-pressed="${c[0] === i}">${m}</button>`).join('')}</div>
        <label for="sp-c">How did studying go? What got in the way? (optional)</label><textarea id="sp-c" class="sp-text" rows="3" maxlength="1000">${esc(c[1])}</textarea><button type="button" class="btn quiet" data-act="spCheck">Save today</button>
        ${risky ? riskBox() : ''}
        ${recent.length ? `<ol class="sp-days">${recent.map(k => `<li><b>${k === d ? 'Today' : dayName(k)}</b> ${sp.check[k][0] >= 0 ? MOODS[sp.check[k][0]] : ''}${sp.check[k][1] ? `: ${esc(sp.check[k][1])}` : ''}</li>`).join('')}</ol>` : ''}</section>
      <section aria-labelledby="sp-week-h"><h2 id="sp-week-h">This week, looking back</h2>
        <label for="sp-w1">What went well this week?</label><textarea id="sp-w1" class="sp-text" rows="2" maxlength="1000">${esc(wk[0])}</textarea>
        <label for="sp-w2">What will I do differently next week?</label><textarea id="sp-w2" class="sp-text" rows="2" maxlength="1000">${esc(wk[1])}</textarea><button type="button" class="btn quiet" data-act="spWeek">Save this week</button>
        ${lastW && (lastW[0] || lastW[1]) ? `<p class="soft"><b>Last week you wrote.</b> Went well: ${esc(lastW[0] || '—')}. Change: ${esc(lastW[1] || '—')}.</p>` : ''}</section>
      <section aria-labelledby="sp-note-h"><h2 id="sp-note-h">Notes</h2><label for="sp-n">Anything to remember: an idea, a teacher’s tip, a date</label><textarea id="sp-n" class="sp-text" rows="3" maxlength="2000"></textarea><button type="button" class="btn quiet" data-act="spNote">Save note</button>
        ${sp.notes.length ? `<ul class="sp-notes">${[...sp.notes].sort((a, b) => b.id - a.id).map(n => `<li><small>${dayName(n.at)}</small><p>${esc(n.t)}</p><button type="button" class="link" data-act="spNoteDel" data-id="${n.id}">Delete</button></li>`).join('')}</ul>` : ''}</section>
      ${TALK}`;
  }
  const spId = () => Date.now() * 10 + Math.floor(Math.random() * 10);
  function review() {
    const ids = due(), mine = CO.filter(c => c.ts.some(t => t.learn.some(x => S.read[rk(t, x.id)]) || t.quiz.some(q => S.q[q.id])));
    main.innerHTML = `<h1>Today’s review</h1><p class="lead" id="mix-h">${ids.length ? `${ids.length} ${ids.length === 1 ? 'question is' : 'questions are'} due. Answer from memory first.` : ''}</p><div id="run"></div><section class="mix"><h2>Mixed practice</h2><p>Questions from different units, shuffled, the way the exam asks them. Mixing makes you choose the method yourself, which is what builds exam skill.</p><div class="btns">${mine.length ? mine.map(c => `<button type="button" class="btn quiet" data-act="mixed" data-s="${c.id}">${c.name}</button>`).join('') + (mine.length > 1 ? '<button type="button" class="btn quiet" data-act="mixed" data-s="">All subjects</button>' : '') : '<span class="soft">Begin any lesson, and its questions join the mix.</span>'}</div></section>`;
    if (ids.length) start(shuffle(ids), '#run', '<a class="btn" href="#/">Back to home</a>');
    else $('#run').innerHTML = `<p>Nothing is due today. Answer the quiz and each question returns after 1, 3, 7, 16, 35 and 80 days, a little before you would forget it.</p><a class="btn" href="${BASE}practice">Go to the quiz</a>`;
  }
  /* model answer for one part, from data/answers: a full-mark answer as it could be written on paper */
  const answer = (id, i) => { const a = (window.ANSWERS || {})[id], l = a && a[i]; return l ? `<div class="model"><p class="kind"><span aria-hidden="true">✎</span> Model answer</p>${[].concat(l).map(x => `<p>${term(x)}</p>`).join('')}</div>` : ''; };
  const ezExam = e => { const t = TS.find(x => x.exam.includes(e)); if (!t || !window.PHYEASY || !PHYEASY[t.id]) return ''; const q = (e.stem || '') + ' ' + e.parts.map(p => p[0]).join(' '); return easyBox(t, partFor(t.id, q, JSON.stringify(e.parts.map(p => p[1].map(m => m[0])))), q, ezNum(q), e.parts.map(p => p[1].map(m => m[0]).join(' ')).join(' ')); };
  const examQ = (id, tag) => { const e = E[id]; return `<section class="paper" data-e="${e.id}"><h3>${e.gl || gName(e.g)} <span>${e.marks} marks</span>${tag ? `<small class="ex-sub">${tag}</small>` : ''}${XFM().ex.has(e.id) ? ' <em class="often">Asked often</em>' : ''}</h3>${e.stem ? `<p>${term(e.stem)}</p>` : ''}${e.fig ? fig(e.fig) : ''}<ol type="a"${e.parts.length === 1 ? ' class="one"' : ''}>${e.parts.map((p, i) => `<li>${term(p[0])} <b class="mk">[${p[1].reduce((s, m) => s + m[1], 0)}]</b><div class="marks" hidden>${p[2] ? Array.isArray(p[2]) ? block(p[2]) : fig(p[2]) : ''}${p[1].map(m => `<label><input type="checkbox" data-m="${m[1]}"> <span>${math(m[0])}</span> <b>(${m[1]})</b></label>`).join('')}${answer(e.id, i)}</div></li>`).join('')}</ol>${ezExam(e)}${e.note ? `<p class="soft">${e.note}</p>` : ''}<button type="button" class="btn" data-act="marks">${(window.ANSWERS || {})[e.id] || e.parts.some(p => p[2]) ? 'Show marking points and model answer' : 'Show marking points'}</button><p class="score" aria-live="polite">${S.exam[e.id] != null ? `Your best so far: ${S.exam[e.id]} of ${e.marks}` : ''}</p>${e.compare ? `<div class="cmp" hidden>${note('mistake', 'A weak answer to part (b)', `<p>“${e.compare[0]}”</p><p>${e.compare[1]}</p>`)}</div>` : ''}</section>`; };
  /* task 262: how this chapter sits in the board paper, from the CDC grid (marks of each area and how many questions each group draws from it) */
  function exPaperBox() {
    const i = AREA[T.unit], ar = SUB.areas && SUB.areas[i]; if (!ar || !SUB.plan) return '';
    const wA = (SUB.worth || {}).A || 1, gs = Object.keys(SUB.plan), rows = gs.map(g => [g, SUB.plan[g][i] || 0, g === 'A' ? wA : marksOf(g)]).filter(r => r[1]);
    const tot = rows.reduce((a, r) => a + r[1] * r[2], 0), hrs = ar[1].reduce((a, u) => a + (+u[1] || 0), 0), mine = +UNIT[T.unit][1] || 0, share = hrs ? Math.round(tot * mine / hrs) : 0;
    return `<section class="exbox"><h3>${ic('paper')} This ${oneUnit()} in the board paper</h3><p>${math(T.title)} is one of ${ar[1].length} ${ar[1].length === 1 ? oneUnit() : oneUnit() + 's'} in <b>${esc(ar[0])}</b>. In the CDC pattern this area gets:</p>
      <table class="extab"><thead><tr><th scope="col">Group</th><th scope="col">Questions</th><th scope="col">Marks each</th><th scope="col">Up to</th></tr></thead><tbody>${rows.map(([g, n, w]) => `<tr><th scope="row">${esc(gName(g))}${g === 'A' ? ' <small>(MCQ, practise in the Practise tab)</small>' : ''}</th><td>${n}</td><td>${w}</td><td><b>${n * w}</b></td></tr>`).join('')}<tr class="extot"><th scope="row">Whole area</th><td>${rows.reduce((a, r) => a + r[1], 0)}</td><td></td><td><b>${tot}</b></td></tr></tbody></table>
      ${share && ar[1].length > 1 ? `<p class="soft">Shared by teaching hours, about <b>${share} marks</b> usually come from this ${oneUnit()} (${mine} of the area’s ${hrs} hours). Any one question of the area can come from it, and Group B and C questions may have an OR choice.</p>` : ''}</section>`;
  }
  /* task 262: written questions grouped by Group, and inside each group in the order of the lesson parts, each with its subtopic */
  function exGroups() {
    const pos = e => { const x = pqOf(T.unit).find(q => q.id === 'e:' + e.id), L = x && x.L; return [L ? T.learn.indexOf(L) : 99, L]; };
    const gs = [...new Set(T.exam.map(e => e.g))].sort();
    return gs.map(g => { const l = T.exam.filter(e => e.g === g).map((e, k) => [e, k, ...pos(e)]).sort((a, b) => a[2] - b[2] || a[1] - b[1]); const lab = [...new Set(l.map(x => x[0].gl).filter(Boolean))][0] || gName(g);
      return `<section class="exg"><h3 class="exg-h"><span>${esc(lab)}</span> <small>${l.length} question${l.length === 1 ? '' : 's'}${marksOf(g) ? `, ${marksOf(g)} marks each` : ''}</small></h3>${l.map(x => examQ(x[0].id, x[3] ? math(x[3].h) : 'Across the ' + oneUnit())).join('')}</section>`; }).join('');
  }
  function exam() {
    $('#tab').innerHTML = `<h2>Exam practice</h2><p>Solve each question on paper first. Then open the marking points and tick only what you wrote.</p><details class="goal"><summary>How the written paper is arranged</summary>${SUB.paper || '<p>75 marks in 3 hours. Group A: 11 questions of 1 mark. Group B: 8 questions of 5 marks. Group C: 3 questions of 8 marks. Another 25 marks are internal.</p><p>The 75 + 25 split is from the CDC curriculum. The group pattern is from the CDC model question. Your college may adjust its own paper.</p>'}</details><p class="soft">These are practice questions written for this site in that pattern. They are not past questions. Marks for each step are our suggestion.</p>${exPaperBox()}${exGroups()}`;
  }
  /* task 205: the 5 topics with the lowest share of right answers, counting only topics with 5 or more answers */
  const lowShare = () => { const w = TS.filter(t => S.ta[t.id] && S.ta[t.id][0] >= 5).map(t => [t, S.ta[t.id]]).sort((a, b) => a[1][1] / a[1][0] - b[1][1] / b[1][0] || b[1][0] - a[1][0]).slice(0, 5);
    return `<h2>Lowest share of right answers</h2>${w.length ? `<ul class="low-share">${w.map(([t, [n, r]]) => `<li><a href="${base(t)}practice">${math(t.title)}</a> <span class="soft">${SUBOF[t.unit].name}, ${r} of ${n} right (${Math.round(100 * r / n)}%)</span></li>`).join('')}</ul>` : '<p>After you answer 5 questions in a topic, the topics where you get the fewest right will be listed here.</p>'}`; };
  const weak = () => { const w = TS.map(t => [t, t.quiz.filter(q => S.q[q.id] && S.q[q.id].wrong).length + t.cards.filter(c => S.q[c[0]] && S.q[c[0]].wrong).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 5); return `<h2>Where you slip most</h2>${w.length ? `<ul>${w.map(([t, n]) => `<li><a href="${base(t)}practice">${math(t.title)}</a> <span class="soft">${SUBOF[t.unit].name}, ${n} to fix</span></li>`).join('')}</ul>` : '<p>No open mistakes. Units where you get answers wrong will be listed here.</p>'}`; };
  /* task 194: a phone can lose its saved data (cleared browser, new phone). With real progress and no copy for 14 days, Home and Me remind once, with the button */
  const bkRem = () => { const real = S.pts >= 50 || Object.keys(S.q).length >= 20 || Object.keys(S.read).length >= 10; if (!real || (S.bkAt && today() - S.bkAt < 14)) return '';
    return `<div class="bk-rem" role="note"><p><b>Save a copy of your progress.</b> ${S.bkAt ? `Your last copy is from ${dayName(S.bkAt)}.` : 'You have not saved a copy yet.'} If this browser’s data is cleared or you change phones, the copy brings everything back.</p><button type="button" class="btn" data-act="backup">Save a copy now</button></div>`; };
  function progressPage() {
    main.innerHTML = `<h1>My progress</h1>${SYNC.box()}${SYNC.signedIn() ? '' : bkRem()}<dl class="stats"><div><dt>Points</dt><dd>${S.pts}</dd></div><div><dt>Level</dt><dd>${level()}</dd></div><div><dt>Study streak</dt><dd>${streak()} ${streak() === 1 ? 'day' : 'days'}</dd></div><div><dt>Mistakes fixed</dt><dd>${S.fixed}</dd></div></dl><p>Next level at ${level() * 100} points.</p>${bar(S.pts % 100, 'Progress to next level')}<p class="soft">Missing one day does not break your streak.</p><h2>Exam date</h2><p><label for="exam-on">When does your exam start?</label> <input id="exam-on" type="date" value="${S.exam_on}"></p><p id="plan" aria-live="polite">${plan()}</p><p><a class="btn quiet" href="#/plan">${S.plan ? 'Open my exam plan' : 'Make a day-by-day exam plan'}</a></p><h2>How ready you are</h2><ul class="ready">${CO.map(c => { const q = recallOf(c.ts), ids = c.ts.flatMap(t => t.quiz.map(x => x.id)), k = ids.filter(kept).length; return `<li data-ready="${c.id}" data-kept="${k}" data-of="${ids.length}"><span><a href="#/${c.id}">${c.name}</a><small>${k} of ${ids.length} questions</small></span><div class="bar"><i style="width:${q}%"></i></div><b>${q}%</b></li>`; }).join('')}</ul><p class="soft">Only quiz questions you answered correctly again on a later day count here. Reading a lesson or answering once on the same day does not, because that memory fades fast. The rings on each unit show what you have covered.</p>${weak()}${lowShare()}<h2>This week and last week</h2><p>${S.week[Math.floor((today() + 3) / 7)] || 0} points this week. ${S.week[Math.floor((today() + 3) / 7) - 1] || 0} points last week.</p><h2>My space</h2><p><a href="#/space">To-dos, notes and check-in</a>: ${S.sp.todo.filter(x => !x.done).length} to do${spDue() ? `, ${spDue()} due or late` : ''}. Kept only on this phone.</p><h2>Study sessions</h2>${ssHist()}<p><a class="btn quiet" href="#/week">My week: a one-page report to print</a></p><h2>For your teachers</h2><p><a href="#/teacher">Teacher check list</a>: the points the site is not sure of, with its own wording, to print and show a teacher.</p><h2>Revise</h2><p><a href="#/mistakes">My mistake notebook</a>: ${Object.values(notebook()).filter(m => !m[3]).length} to fix. <a href="#/streak">Formula streak</a>: ${fsStreak()} ${fsStreak() === 1 ? 'day' : 'days'}.</p><h2>Doubts to ask a teacher</h2>${S.saved.length ? `<ul>${S.saved.map((d, i) => `<li>${esc(d)} <button type="button" class="link" data-act="drop" data-i="${i}">Remove</button></li>`).join('')}</ul>` : '<p>No saved doubts. When the library has no answer, you can save your question here.</p>'}${guideCard(0)}<h2>Your data</h2><p>${canSave ? SYNC.signedIn() ? 'Your progress is stored on this device and in your account. My space and your code lab programs stay on this device.' : 'Your progress is stored only in this browser on this device. No account is needed, and nothing is sent anywhere.' : 'This browser could not save your latest progress: its storage is full or blocked. What was saved before is kept, but new progress will be lost when you close the page. Save a copy now.'}</p><div class="btns"><button type="button" class="btn quiet" data-act="backup">Save a copy of my progress</button><label class="btn quiet file">Load a saved copy<input id="restore" type="file" accept=".json,application/json"></label><button type="button" class="btn quiet" data-act="reset">Delete my progress</button></div><p id="restored" class="soft" aria-live="polite">Use a saved copy to move your progress to another phone or computer.</p>`;
  }

  /* ---------- home search ---------- */
  const PLACES = [...TS.flatMap(t => [[t.title, base(t) + 'learn', SUBOF[t.unit].name], ...t.learn.map(s => [s.h, base(t) + 'learn/' + s.id, `${SUBOF[t.unit].name}, ${t.title}`, s.k.map(k => k[0]).join(' ')])]), ...CO.flatMap(c => [[`${c.name} mock test`, `#/${c.id}/mock`], [`${c.name} memory tricks, mnemonics, short forms`, `#/${c.id}/tricks`], c.sheet && [`${c.name} ${c.sheet}`, `#/${c.id}/formulas`], c.lab && [`${c.name} practicals and viva`, `#/${c.id}/practicals`], c.codes && ['Code lab: run C programs and web pages', `#/${c.id}/code`], ...((window.PROJECTS || {})[c.id] || []).map((p, i) => [`Project work: ${p.t}`, `#/${c.id}/practicals/project-${i + 1}`, `${c.name} project works`, `project ${p.kind} ${p.aim}`])].filter(Boolean))];
  function bookSearch(text) {
    const box = $('#bk-r'); if (!box) return; const f = findBook(text).filter(x => BQ[x.i].b.s === SUB.id);
    box.innerHTML = !words(text).length ? '' : f.length ? f.map((x, j) => bq(BQ[x.i], !j, 1)).join('') : '<p>No booklet question matches. Try one main word.</p>';
  }
  function homeSearch(text) {
    const box = $('#home-r'), w = words(text); if (!w.length) { box.innerHTML = ''; return; }
    const pl = PLACES.map(p => { const pw = words(p[0]), pk = words(p[3] || ''); return [p, w.reduce((s, a) => s + (pw.some(b => near(a, b) > .6) ? 1 : pk.some(b => near(a, b) > .6) ? .7 : 0), 0) / w.length]; }).filter(x => x[1] >= .5).sort((a, b) => b[1] - a[1]).slice(0, 6).map(x => x[0]), d = findDoubts(text), bk = findBook(text);
    box.innerHTML = `<div class="found">${pl.length ? `<h2>In the notes</h2><ul>${pl.map(p => `<li><a href="${p[1]}">${math(p[0])}</a>${p[2] ? ` <span class="soft">${math(p[2])}</span>` : ''}</li>`).join('')}</ul>` : ''}${bk.length ? `<h2>From the homework booklet</h2>${bk.slice(0, 3).map(x => bq(BQ[x.i], 0, 1)).join('')}` : ''}${d.length ? `<h2>Answered doubts</h2>${d.slice(0, 4).map(x => doubt(x.i)).join('')}` : ''}${!pl.length && !d.length && !bk.length ? '<p>Nothing found. Try one main word, such as “friction”, “mole” or “cell”.</p>' : ''}</div>`;
  }

  function restore(s) {
    let d = null; try { d = JSON.parse(s); } catch (e) { d = null; }
    const obj = x => x && typeof x === 'object' && !Array.isArray(x), num = Number.isFinite;
    if (!obj(d) || !num(d.pts) || !Array.isArray(d.days) || !d.days.every(num) || !obj(d.q) || !obj(d.read) || ['exam', 'week', 'mocks', 'goals', 'at'].some(k => k in d && !obj(d[k])) || ('saved' in d && !(Array.isArray(d.saved) && d.saved.every(x => typeof x === 'string'))) || ['mock', 'fixed'].some(k => k in d && !num(d[k])) || !/^(\d{4}-\d\d-\d\d)?$/.test(d.exam_on || '') || ('plan' in d && d.plan !== null && !(obj(d.plan) && obj(d.plan.cfg) && Array.isArray(d.plan.days) && Array.isArray(d.plan.cfg.tops)))) { $('#restored').textContent = 'That file is not a saved copy from this site. Nothing was changed.'; return; }
    /* task 207: show what the file holds next to what is on this phone, and replace only after a clear yes */
    const sum = x => { const mk = obj(x.mk) ? x.mk : {}; return { tops: obj(x.ta) ? Object.keys(x.ta).length : 0, pts: Math.round(x.pts) || 0, read: obj(x.read) ? Object.keys(x.read).length : 0, mist: Object.values(mk).filter(m => Array.isArray(m) && !m[3]).length, days: Array.isArray(x.days) ? x.days.length : 0 }; };
    const a = sum(d), b = sum(S), when = num(d._at) ? new Date(d._at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : 'date not recorded';
    const row = (h, k) => `<tr><th scope="row">${h}</th><td>${a[k]}</td><td>${b[k]}</td></tr>`;
    rsPending = { d }; const old = $('#rs-box'); if (old) old.remove();
    $('#restored').textContent = ''; $('#restored').insertAdjacentHTML('afterend', `<div id="rs-box" class="rs-box" role="group" aria-labelledby="rs-h"><h3 id="rs-h">Replace your progress with this saved copy?</h3><p class="soft">Saved copy: ${when}. Replacing cannot be undone, so save a copy of this phone first if you may want it back.</p><table class="rs-t"><thead><tr><th scope="col"></th><th scope="col">Saved copy</th><th scope="col">This phone now</th></tr></thead><tbody>${row('Points', 'pts')}${row('Lesson parts read', 'read')}${row('Open mistakes', 'mist')}${row('Topics answered', 'tops')}${row('Days studied', 'days')}</tbody></table><p><button type="button" class="btn" data-act="rsYes">Replace my progress</button> <button type="button" class="btn quiet" data-act="rsNo">Cancel</button></p></div>`);
    $('#rs-box [data-act=rsNo]').focus();
  }
  let rsPending = null;
  function restoreApply(d) {
    const obj = x => x && typeof x === 'object' && !Array.isArray(x);
    S = fixState(Object.assign(blank(), Object.fromEntries([...Object.keys(blank()), 'cover', 'ssLen', 'ss', 'gv'].filter(k => k in d).map(k => [k, d[k]])))); if (TS.some(t => t.id === d.last)) S.last = d.last; SYNC.reset();
    try { if (obj(d._code)) localStorage.setItem('neb11.code', JSON.stringify(d._code)); if (d._theme === 'dark' || d._theme === 'light') { localStorage.setItem('neb11.theme', d._theme); ACT.skSet({ dataset: { v: /^[a-z]{0,8}$/.test(d._skin || '') ? d._skin || '' : '', th: d._theme } }); ST.close(); } } catch (e) { }
    save(); progressPage(); $('#restored').textContent = 'Your saved progress is loaded.';
  }

  const PLAN = window.Planner({ st: () => S, save, today, TS, CO, SUBOF, UNIT, base, math, esc, examQ, question, block, E, POSTERS, progress, pastOf: t => pyOf(t.unit).filter(x => x.t === t).sort((a, b) => b.bd.length - a.bd.length || b.at.length - a.at.length), toast, bar, pics, studied, main, $, $$ });

  /* task 270: colours, install, focus timer, Listen (js/study.js) */
  const ST = window.Study({ $, $$, esc, math, term, ic, toast, save, today, studied, S: () => S, Q, baseOf: t => base(t), listenParts });
  /* what the Listen button reads on this page */
  function listenParts() { const h = location.hash.replace(/^#\/?/, '').split('/'); if (h[1] === 'tricks') { const l = tkOf().filter(x => !h[2] || x.t === h[2]); return l.length ? [`${SUB.name}: memory tricks`, tkParts(l), 0] : null; } if (h[1] === 'booklet' && BK[SUB.id]) { const c = BK[SUB.id].ch.find(c => String(c.n) === h[2]); return c ? [`${SUB.name}: ${c.name}`, ST.qaParts(c.qs), 0] : null; }
    if (!T) return null; if (h[3] === 'booklet') return [`Booklet questions: ${T.title}`, ST.qaParts(bqOf(T)), 0]; const i = h[3] === 'learn' ? T.learn.findIndex(s => s.id === h[4]) : -1, n = nextLesson(T); return [`${SUB.name}: ${T.title}`, ST.topicParts(T), i >= 0 ? i : h[3] === 'learn' && n ? T.learn.indexOf(n) : 0]; }

  /* ---------- actions ---------- */
  const ACT = {
    dym(b) { const i = $(`#${b.dataset.p}-s`); if (i) { i.value = b.dataset.q; i.focus(); } showDoubts(b.dataset.p, b.dataset.q); },
    tcTick(b) { if (!S.tc || typeof S.tc !== 'object') S.tc = {}; if (b.checked) S.tc[b.dataset.id] = today(); else delete S.tc[b.dataset.id]; save(); const real = TEACHER.filter(x => !x.note); $('.tc-n').textContent = `${real.filter(x => S.tc[x.id]).length} of ${real.length} checked`; },
    tcPrint() { print(); },
    tcCopy(b) { const n = tcAnswered().length; if (!n) { toast('Type at least one teacher answer first.'); return; } const t = tcText(), ok = () => { b.textContent = 'Copied ' + n + (n === 1 ? ' answer' : ' answers'); setTimeout(() => { b.textContent = 'Copy all answers'; }, 1800); }; if (navigator.clipboard && isSecureContext) navigator.clipboard.writeText(t).then(ok, () => toast('Copying is blocked here: select the answers and copy them by hand.')); else { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); try { document.execCommand('copy'); ok(); } catch (e) { toast('Copying is blocked here: select the answers and copy them by hand.'); } a.remove(); } },
    ssGo(b) { const i = +b.dataset.i, x = S.ss.steps[i]; S.ss.cur = i; S.ss.last = Date.now(); save();
      if (x.k === 'rev') location.hash = '#/review';
      else if (x.k === 'mist') { if (!nbOpen().length) { x.got = x.n; save(); sessionPage(); return; } SSAUTO = 'mist'; location.hash = '#/mistakes'; }
      else if (x.k === 'fs') { SSAUTO = 'fs'; location.hash = '#/streak'; }
      else if (x.k === 'exam') { SSAUTO = 'exam'; location.hash = '#/' + x.s + '/mock'; }
      else { const t = TS.find(y => y.id === x.t); if (x.k === 'weak') { delete S.at[x.r]; save(); } location.hash = base(t) + 'learn/' + x.l; } },
    ssNew() { S.ss = null; sessionPage(); },
    ssLen(b) { S.ssLen = +b.dataset.m; if (S.ss && S.ss.cur < 0 && !S.ss.a) S.ss = null; save(); sessionPage(); },
    copyAns(b) { const d = b.closest('.ans'), c = d.cloneNode(true); $$('.btns, .kind, .nwords', c).forEach(x => x.remove()); const t = c.innerText.replace(/\n{3,}/g, '\n\n').trim(); const ok = () => { b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy this answer'; }, 1600); }; if (navigator.clipboard && isSecureContext) navigator.clipboard.writeText(t).then(ok, () => toast('Select the answer and copy it by hand.')); else { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); try { document.execCommand('copy'); ok(); } catch (e) { toast('Select the answer and copy it by hand.'); } a.remove(); } },
    openAll(b) { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Close every answer' : 'Open every answer'; $$('.bk details.bq').forEach(d => { d.open = on; }); },
    pick(b) {
      const box = b.closest('.q'), id = box.dataset.q, q = Q[id], i = +b.dataset.i, ok = i === q.a, gain = record(id, ok, true, i);
      $$('.opts button', box).forEach(x => { const j = +x.dataset.i; x.disabled = true; if (j === q.a) x.classList.add('right'); else if (j === i) x.classList.add('wrong'); });
      const inRun = run && box.closest(run.box), inPl = PL && box.closest('#scr'); box.dataset.done = 1; box.classList.add(ok ? 'yes' : 'no'); if (gain) toast(`<b>Correct.</b> +${gain} points`);
      $('.fb', box).innerHTML = `<p><b>${ok ? 'Correct.' : 'Not quite.'}</b> ${/^(No\.|होइन।)$/.test(q.o[i][1]) ? '' : math(q.o[i][1])}${ok ? '' : ` <b>Right answer: ${'ABCD'[order(id).indexOf(q.a)]}.</b> ${math(q.o[q.a][1])}`}</p>${ok ? '<button type="button" class="link" data-act="guess">I only guessed this</button>' : ''}${inRun ? '<button type="button" class="btn" data-act="next">Next</button>' : ''}`;
      if (inRun) { if (ok) run.right++; $('.fb .btn', box).focus(); }
      if (inPl) { PL.asked++; if (ok) PL.right++; PL.got += gain; fwdLabel(); $('#fwd').focus({ preventScroll: true }); $('.fb', box).scrollIntoView({ block: 'nearest' }); }
    },
    next() { run.i++; show(); },
    guess(b) { const id = b.closest('.q').dataset.q, e = S.q[id]; if (e) { e.step = 0; e.due = today() + 1; e.guess = 1; save(); } b.outerHTML = '<p class="soft">Noted. It comes back tomorrow, so a lucky guess is not counted as known.</p>'; },
    mixed(b) { const sub = b.dataset.s, ts = TS.filter(t => (!sub || SUBOF[t.unit].id === sub) && (t.learn.some(x => S.read[rk(t, x.id)]) || t.quiz.some(q => S.q[q.id]))), ids = shuffle(ts.flatMap(t => t.quiz.filter(q => !q.basic).map(q => q.id))).slice(0, 12); if (!ids.length) { toast('Start a lesson first. Mixed practice uses units you have begun.'); return; } $('#mix-h').textContent = `Mixed practice: ${ids.length} questions from ${ts.length} ${ts.length === 1 ? 'unit' : 'units'}`; start(ids, '#run', '<button type="button" class="btn" data-act="mixed" data-s="' + (sub || '') + '">Another mixed set</button> <a class="btn quiet" href="#/">Back to home</a>'); },
    hw(b) { S.hand = b.dataset.v === '1' ? 1 : 0; save(); topic(location.hash.split('/')[4] || 'notes'); const x = $(`[data-act=hw][data-v="${S.hand}"]`); if (x) x.focus({ preventScroll: true }); },
    ncover(b) { S.cover = !S.cover; save(); b.setAttribute('aria-pressed', S.cover); b.textContent = S.cover ? 'Show meanings' : 'Cover meanings'; $('#notes').classList.toggle('covered', S.cover); $$('#notes .recall .open').forEach(x => { x.classList.remove('open'); x.setAttribute('aria-expanded', 'false'); }); },
    ntest(b) { const id = b.dataset.s, s = T.learn.find(x => x.id === id), ids = s.b.filter(x => x[0] === 'check').map(x => x[1]).filter(q => Q[q]); start(ids, '#nr-' + id, `<p class="soft">Back to the notes when you are ready.</p>`); $('#nr-' + id).scrollIntoView({ block: 'nearest' }); },
    goto(b) { const x = $('#n-' + b.dataset.id); if (x) x.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); },
    flip(b) { const id = b.closest('.q').dataset.card; b.parentNode.innerHTML = `${id.startsWith('bk:') ? bq(BQID[id.slice(3)], true) : `<p class="ans">${term(C[id][2])}</p>`}<button type="button" class="btn" data-act="knew">I knew it</button> <button type="button" class="btn quiet" data-act="forgot">Not yet</button>`; },
    knew(b) { const id = b.closest('.q').dataset.card; if (id.startsWith('bk:')) bkRec(id, true); else record(id, true, false); run.right++; run.i++; show(); },
    forgot(b) { const id = b.closest('.q').dataset.card; if (id.startsWith('bk:')) bkRec(id, false); else record(id, false, false); run.i++; show(); },
    bkKnew(b) { const id = 'bk:' + b.dataset.id; if (!S.q[id]) { toast('Good. Press “Review again” on any answer you want to come back.'); return; } bkRec(id, true); b.closest('.bk-rv').innerHTML = bkRvInner(b.dataset.id); toast(`Moved on: next on ${dayName(S.q[id].due)}.`); },
    bkAgain(b) { const id = 'bk:' + b.dataset.id; S.q[id] = { step: 0, due: today() + 1, wrong: false }; save(); b.closest('.bk-rv').innerHTML = bkRvInner(b.dataset.id); toast('It will come back in your review tomorrow.'); },
    quiz() { start(quizRound(T), '#run', `<button type="button" class="btn" data-act="quiz">Next 10 questions</button> <a class="btn quiet" href="${BASE}exam">Try the exam questions</a>`); },
    tryCode(b) { CodeLab.open($('code', b.closest('figure')).textContent, b.dataset.in); location.hash = '#/computer/code'; },
    cards() { start(shuffle(T.cards.map(c => c[0])), '#run', '<button type="button" class="btn" data-act="back">Back to practice</button>'); },
    fix() { start(mistakes(), '#run', '<button type="button" class="btn" data-act="back">Back to practice</button>'); },
    back() { practice(); },
    layer(b) { const d = DB[+b.closest('.doubt').dataset.d], n = +b.dataset.n; b.previousElementSibling.insertAdjacentHTML('beforeend', LAYERS[n](d)); if (n + 1 < LAYERS.length) { b.dataset.n = n + 1; b.textContent = NEXT[n + 1]; } else b.remove(); },
    keep(b) { const box = b.parentNode, t = box.dataset.text.trim().slice(0, 300); if (t && !S.saved.includes(t)) { S.saved.push(t); save(); } b.outerHTML = '<p><b>Saved.</b> Find it under My progress.</p>'; },
    drop(b) { S.saved.splice(+b.dataset.i, 1); save(); progressPage(); },
    reset() { if (confirm(`Delete all points, answers and saved doubts on this device${SYNC.signedIn() ? ' and in your account' : ''}? This cannot be undone.`)) { S = blank(); SYNC.reset(); save(); progressPage(); } },
    step(b) { const n = $('.work li[hidden]', b.parentNode); if (n) n.hidden = false; if (!$('.work li[hidden]', b.parentNode)) b.remove(); },
    try(b) {
      /* accepts 1.5, .5, 17/12, 10,240 and the unit shown beside the box (10240 MB) */
      const num = s => { const t = s.replace(/\s*[A-Za-zµΩ°%][A-Za-zµΩ°%/ ²³⁻¹·]*$/, '').replace(/^(-?\d{1,3}(?:,\d{3})+)(\.\d+)?$/, (m, a, d) => a.replace(/,/g, '') + (d || '')), f = /^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/.exec(t); return f ? +f[1] / +f[2] : t === '' ? NaN : Number(t); };
      $$('.fill', b.parentNode).forEach(r => { const x = $('input', r), raw = x.value.trim().replace(/\u2212/g, '-'), v = num(raw), a = +x.dataset.ans, ok = raw !== '' && Math.abs(v - a) < .005, near = !ok && Math.abs(v - a) <= Math.max(.01, Math.abs(a) * .01); $('.fb', r).textContent = raw === '' ? 'Write your answer first.' : ok ? '✓ Correct' : `${near ? 'Close, but not exact. ' : ''}Check again. ${x.dataset.tip}`; r.classList.toggle('ok', ok); x.setAttribute('aria-invalid', String(raw !== '' && !ok)); });
    },
    marks(b) { const p = b.closest('.paper'); $$('[hidden]', p).forEach(x => { x.hidden = false; }); b.remove(); $('.score', p).textContent = 'Tick the points you wrote.'; },
    paper(b) { paper(!!b.dataset.full, +b.dataset.n || 0); },
    tkTest(b) { const c = b.closest('.tkc'), on = !c.classList.contains('test'); c.classList.toggle('test', on); $$('.tkc-a', c).forEach(x => { x.disabled = !on; x.classList.remove('on'); x.setAttribute('aria-label', on ? 'Show the answer' : ''); if (!on) x.removeAttribute('aria-label'); }); b.textContent = on ? 'Show all' : 'Test me'; if (on) toast('Say each one first, then tap it to check.'); },
    tkShow(b) { b.classList.add('on'); b.removeAttribute('aria-label'); const c = b.closest('.tkc'); if ($$('.tkc-a', c).every(x => x.classList.contains('on'))) { studied(); $('[data-act=tkTest]', c).textContent = 'Close the test'; } },
    tkDone(b) { const c = b.closest('.tkc'), id = c.dataset.id, on = !S.tk[id]; if (on) S.tk[id] = 1; else delete S.tk[id]; save(); c.classList.toggle('done', on); b.setAttribute('aria-pressed', on); b.textContent = on ? 'I know it ✓' : 'I know it'; const l = tkOf(); $('#tk-n').textContent = l.filter(x => S.tk[x.id]).length + ' of ' + l.length + ' tricks known.'; },
    cpGo(b) { const k = b.dataset.k, sel = cpSel(k), size = cpSize(sel); if (!sel.us.length) return; const h = $('.head'); if (h) h.hidden = true; paper(true, +b.dataset.n, null, { k, us: sel.us, size, key: cpKey(k, sel.us, size), title: cpName(k) }); },
    cpAll(b) { const k = b.dataset.k; $$('[data-cp]').forEach(x => { x.checked = !!b.dataset.v; }); ACT.cpTick(k); }, cpSize(b) { const k = b.dataset.k, sel = cpSel(k); sel.size = b.dataset.v; cpKeep(k, sel); cpRefresh(k); }, cpTick(k) { const g = 0; cpKeep(k, { us: $$('[data-cp]').filter(x => x.checked).map(x => x.dataset.cp), size: '' }); cpRefresh(k); }, cpBack(b) { if (location.hash === `#/${SUB.id}/mock/${b.dataset.k}`) cpPage(b.dataset.k); },
    resume() { const p = savedPaper(); if (p && p.set) { const h = $('.head'); if (h) h.hidden = true; } if (p) paper(p.full, p.no, p); else mock(); },
    bookPaper(b, saved) { const l = saved ? saved.ids.map(id => BQID[id]) : pick(BQ.filter(q => q.b.s === SUB.id && q.sec && !/viva/i.test(q.sec + q.n)).map(q => ({ id: q.id, u: q.u })), 8).map(id => BQID[id]); test = null; clearInterval(clock); const end = saved ? saved.end : Date.now() + 36e5;
      if (!saved) try { localStorage.setItem(BKEY, JSON.stringify({ sub: SUB.id, ids: l.map(q => q.id), end })); } catch (e) { /* storage full: the paper still works in this page */ }
      $('#mk').innerHTML = `<h2>Booklet paper</h2><p class="clock" role="timer" id="clock"></p><p>Write all 8 answers on paper. When you finish, open each answer and give yourself marks honestly.</p><ol class="bkp">${l.map(q => `<li>${q.st ? `<p class="soft">${term(q.st)}</p>` : ''}<p>${term(q.q)} <small class="soft">${q.b.lab} ${q.ch.n}, ${math(q.ch.name)}</small></p></li>`).join('')}</ol><div id="mk-end"><button type="button" class="btn" data-act="bookDone">I have finished: show the answers</button></div>`;
      $('#mk').dataset.ids = l.map(q => q.id).join(' '); const tick = () => { const c = $('#clock'); if (!c) return clearInterval(clock); const s = Math.max(0, Math.round((end - Date.now()) / 1000)); c.textContent = s ? `Time left: ${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s` : 'Time is up.'; }; clock = setInterval(tick, 1000); tick(); scrollTo(0, 0); },
    bookResume() { const p = savedBook(); if (p) ACT.bookPaper(null, p); else mock(); },
    bookDone() { clearInterval(clock); try { localStorage.removeItem(BKEY); } catch (e) { } const ids = $('#mk').dataset.ids.split(' '); $('#mk').innerHTML = `<h2>Booklet paper: answers</h2><p>Compare each answer with yours. Note the points you missed and read those lessons again.</p><div class="bk">${ids.map(id => bq(BQID[id], 1, 1)).join('')}</div><div class="btns"><button type="button" class="btn" data-act="bookPaper">Another booklet paper</button><a class="btn quiet" href="#/${SUB.id}/booklet">Open the booklet</a></div>`; studied(); addPoints(10); save(); scrollTo(0, 0); },
    finish() { $$('.mk-sheet, .mk-type').forEach(e => e.remove()); /* task 219: the answer sheet is for an unfinished paper only */
      clearInterval(clock); test.done = true; test.right = 0; try { localStorage.removeItem(PKEY); } catch (e) { }
      $$('[data-mq]').forEach(f => { const id = f.dataset.mq, q = Q[id], c = $('input:checked', f), i = c ? +c.value : -1, ok = i === q.a; if (ok) test.right++; if (c) record(id, ok, true, i); $$('label', f).forEach((l, j) => { $('input', l).disabled = true; if (j === q.a) l.classList.add('right'); else if (j === i) l.classList.add('wrong'); }); $('.fb', f).innerHTML = `<p><b>${ok ? 'Correct.' : c ? 'Not quite.' : 'Not answered.'}</b> ${c && !ok && !/^(No\.|होइन।)$/.test(q.o[i][1]) ? math(q.o[i][1]) + ' ' : ''}${math(q.o[q.a][1])}</p>`; });
      $$('#mk .paper [data-act=marks]').forEach(b => ACT.marks(b)); $('#clock').remove();
      $('#mk-end').innerHTML = '<a class="btn" href="#/review">Review my mistakes</a>' + (test.set ? ` <a class="btn quiet" href="#/${SUB.id}/mock/${test.set.k}" data-act="cpBack" data-k="${test.set.k}">More papers like this</a>` : ''); $('#mk').insertAdjacentHTML('afterbegin', `<div class="end"><h2 id="mk-score"></h2><p>${test.full ? test.set ? `${test.a.length ? 'The first part is marked for you. ' : ''}Now open the marking points, compare them with your paper, and tick only what you wrote.` : 'Group A is marked for you. Now compare your paper with the marking points in Groups B and C, and tick only what you wrote.' : 'Questions you missed are saved in your review.'}</p></div>`); mockScore(); scrollTo(0, 0);
    },
    fwd() { const n = pending(); if (n) { n.hidden = false; n.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return fwdLabel(); } if (PL.at === PL.sc.length - 1) return lessonEnd(); PL.at++; screen(); },
    prev() { if (PL.at) { PL.at--; screen(); } },
    recall(b) { b.setAttribute('aria-expanded', b.classList.toggle('open')); },
    cover(b) { const on = $('#fs').classList.toggle('covered'); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Show all' : 'Hide all'; $$('.fcard.open').forEach(x => x.classList.remove('open')); },
    nmStep(b) { const a = b.closest('.nm'), h = $$('.nm-s li[hidden]', a); if (h[0]) h[0].hidden = false; if (h.length <= 1) { $('.nm-a', a).hidden = false; b.hidden = true; $('[data-act=nmAll]', a).hidden = true; } else { b.textContent = `Show step ${$$('.nm-s li:not([hidden])', a).length + 1}`; } },
    nmAll(b) { const a = b.closest('.nm'); $$('.nm-s li', a).forEach(x => { x.hidden = false; }); $('.nm-a', a).hidden = false; $('[data-act=nmStep]', a).hidden = true; b.hidden = true; },
    nmDone(b) { const a = b.closest('.nm'), id = a.dataset.id, on = !S.nm[id]; if (on) S.nm[id] = 1; else delete S.nm[id]; save(); a.classList.toggle('done', on); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Solved ✓' : 'I solved it';
      const u = id.replace(/-\d+$/, ''), [d, t] = numSum(u), sm = $('#nm-sum'); if (sm) sm.textContent = `${d} of ${t} solved in this chapter.`; const ch = $(`.nm-ch a[aria-current] small`); if (ch) ch.textContent = `${d}/${t}`; },
    rxPeek(b) { if ($('#rx-list.hide-p')) b.classList.toggle('open'); },
    rxHide(b) { const l = $('#rx-list'), on = l.classList.toggle('hide-p'); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Show all products' : 'Flashcards: hide products'; $$('.rx.open').forEach(x => x.classList.remove('open')); },
    rxQuiz() { const pool = $$('#rx-list .rx:not([hidden])').map(el => RXS[+el.dataset.i]), src = pool.length >= 4 ? pool : RXS.filter(x => rxUnits().includes(x.u));
      const l = shuffle(src.slice()).slice(0, 10).map(x => { const same = shuffle(RXS.filter(y => y.r !== x.r && y.u === x.u).map(y => y.r).filter((r, i, a) => a.indexOf(r) === i)); const other = shuffle(RXS.filter(y => y.r !== x.r && !same.includes(y.r)).map(y => y.r)); const o = shuffle([x.r, ...same.slice(0, 3), ...other].filter((r, i, a) => a.indexOf(r) === i).slice(0, 4)); if (!o.includes(x.r)) o[0] = x.r; return { x, o, a: o.indexOf(x.r) }; });
      RQ = { l, k: 0, ok: 0 }; const box = $('#rxq'); box.hidden = false; rqShow(); box.scrollIntoView({ block: 'start' }); },
    rxAns(b) { if (!RQ || $('#rxq .rx-opts[data-done]')) return; const q = RQ.l[RQ.k], j = +b.dataset.j, good = j === q.a, ops = $('#rxq .rx-opts'); ops.dataset.done = 1; if (good) RQ.ok++;
      $$('button', ops).forEach((x, i) => { x.disabled = true; if (i === q.a) x.classList.add('right'); else if (i === j) x.classList.add('wrong'); });
      $('#rxf').innerHTML = `<p>${good ? 'Right.' : 'Not quite: the products are ' + math('~' + q.x.r + '~') + '.'} ${math(q.x.note)}</p><p class="btns"><button type="button" class="btn" data-act="rxNext">${RQ.k + 1 < RQ.l.length ? 'Next' : 'See my score'}</button>`; $('#rxf button').focus(); },
    rxNext() { if (!RQ) return; RQ.k++; rqShow(); },
    rxQuit() { RQ = null; const box = $('#rxq'); box.hidden = true; box.innerHTML = ''; },
    xfTick(b) { const li = b.closest('.xf'), k = li.dataset.k, on = !S.xf[k]; if (on) S.xf[k] = 1; else delete S.xf[k]; save(); li.classList.toggle('done', on); b.setAttribute('aria-pressed', on); b.textContent = on ? 'I can answer this ✓' : 'I can answer this'; const [d, n] = xfSum(); $('#xf-sum').textContent = `${d} of ${n} ready.`; },
    coCheck(b) { const s = b.closest('.co'), p = coFind(s.dataset.id), v = $('.co-in', s).value, fb = $('.co-fb', s);
      if (!v.trim()) { fb.textContent = 'Type what you think it prints first.'; $('.co-in', s).focus(); return; }
      const ok = coSame(v, p.out); fb.innerHTML = ok ? '<b>Right.</b> That is exactly what it prints.' : '<b>Not quite.</b> Compare your answer with the output below, line by line.';
      s.classList.toggle('right', ok); s.classList.toggle('wrong', !ok); $('.co-ans', s).hidden = false;
      if (ok && !S.co[p.id]) { S.co[p.id] = 1; studied(); save(); s.classList.add('done'); const a = $(`.nm-ch a[href="#/computer/output/${p.u}"] small`); if (a) a.textContent = `${coOf(p.u).filter(x => S.co[x.id]).length}/${coOf(p.u).length}`; } },
    coShow(b) { const s = b.closest('.co'); $('.co-ans', s).hidden = false; },
    dfRow(b) { const tr = b.closest('tr'); $$('.df-c', tr).forEach(c => { c.hidden = false; }); b.remove(); },
    dfAll(b) { const sc = b.closest('.df'); $$('.df-c', sc).forEach(c => { c.hidden = false; }); $$('.df-s', sc).forEach(x => x.remove()); },
    dfKnow(b) { const sc = b.closest('.df'), id = sc.dataset.id, on = !S.df[id]; if (on) S.df[id] = 1; else delete S.df[id]; studied(); save(); sc.classList.toggle('done', on); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Known ✓' : 'I knew it';
      const list = dfOf(), k = list.filter(d => S.df[d.id]).length; $('#df-n').textContent = `${k} of ${list.length} comparisons ticked as known.`; const br = $('.head .bar i'); if (br) br.style.width = Math.round(100 * k / list.length) + '%'; },
    ppBoard(b) { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Show all questions' : 'Board questions only'; $$('.ppc:not(.bd)').forEach(c => c.hidden = on); $$('.pp-sec').forEach(x => x.hidden = on && !$('.ppc.bd', x)); },
    pqDone(b) { const c = b.closest('.pqc'), id = c.dataset.id, on = !S.pq[id]; if (on) S.pq[id] = 1; else delete S.pq[id]; studied(); save(); c.classList.toggle('done', on); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Done ✓' : 'Mark as done'; },
    pqTime(b) { clearInterval(pqClock); const run = b.dataset.run; $$('[data-act=pqTime][data-run]').forEach(x => { x.textContent = `Time me: ${x.dataset.m} min`; delete x.dataset.run; });
      if (run) { const used = Math.round((Date.now() - +run) / 1000), m = +b.dataset.m; b.textContent = `You took ${Math.floor(used / 60)} min ${used % 60} s (board pace ${m} min)`; return; }
      const t0 = Date.now(), m = +b.dataset.m; b.dataset.run = t0; const tick = () => { if (!b.isConnected) return clearInterval(pqClock); const left = m * 60 - Math.round((Date.now() - t0) / 1000); b.textContent = left >= 0 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')} left · tap to stop` : `${Math.floor(-left / 60)}:${String(-left % 60).padStart(2, '0')} over · tap to stop`; }; tick(); pqClock = setInterval(tick, 1000); },
    peek(b) { if ($('#fs.covered')) b.classList.toggle('open'); },
    toProj() { const p = $('#projects'); if (p) { p.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); const d = p.querySelector('summary'); if (d) d.focus({ preventScroll: true }); } },
    vivaQuiz() { const l = shuffle(SUB.lab.flatMap((p, i) => [...p[4], ...((p[5] || {}).viva || [])].map(v => [v[0], v[1], p[0]]))).slice(0, 10); FQ = { l: l.map(v => ({ h: math(v[0]), b: `<p>${term(v[1])}</p><p class="soft">From: ${v[2]}</p>` })), n: l.length, ok: 0, done: 0, miss: new Set(), box: '#vq' }; const box = $('#vq'); box.hidden = false; fqNext(); box.scrollIntoView({ block: 'start' }); },
    fjump(b) { const h = $(b.getAttribute('href')); if (h) h.scrollIntoView({ block: 'start' }); },
    fquiz() { const l = shuffle($$('#fs .fcard').map(c => ({ h: $('h4', c).innerHTML, b: $('div', c).innerHTML }))); FQ = { l, n: l.length, ok: 0, done: 0, miss: new Set(), box: '' }; const box = $('#fq'); box.hidden = false; fqNext(); box.scrollIntoView({ block: 'start' }); },
    fqCheck() { const q = FQ.box || '#fq'; $(q + ' .fans').hidden = false; $(q + ' .btns').innerHTML = '<button type="button" class="btn" data-act="fqAns" data-ok="1">I knew it</button><button type="button" class="btn quiet" data-act="fqAns">I missed it</button>'; },
    fqAns(b) { const c = FQ.l.shift(); if (b.dataset.ok) { if (!FQ.miss.has(c.h)) FQ.ok++; FQ.done++; } else { FQ.miss.add(c.h); FQ.l.splice(Math.min(3, FQ.l.length), 0, c); } fqNext(); },
    nbShow(b) { NB.fixed = !!b.dataset.f; NB.n = 30; mistakePage(); },
    nbSub(b) { NB.sub = b.dataset.s; NB.n = 30; mistakePage(); },
    nbMore() { const at = NB.n; NB.n += 30; const y = scrollY; mistakePage(); scrollTo(0, y); const li = document.querySelectorAll('.nb .nb-i')[at]; if (li) { li.tabIndex = -1; li.focus({ preventScroll: true }); } },
    nbDrop(b) { delete S.mk[b.dataset.id]; const e = S.q[b.dataset.id]; if (e && e.wrong) { e.wrong = false; e.due = today() + 1; } save(); mistakePage(); },
    nbCh(b) { const all = notebook(), g = nbByCh(all, Object.keys(all).filter(id => !all[id][3])).find(x => x.t.id === b.dataset.t), box = $('#nb-run'); if (!box) return;
      if (!g) { box.innerHTML = '<p>No mistakes left to fix in that chapter. Well done.</p>'; return; }
      start(shuffle(g.ids.sort((x, y) => all[y][1] - all[x][1]).slice(0, 20)), '#nb-run', `<a class="btn" href="#/mistakes">Back to my notebook</a> <a class="btn quiet" href="${base(g.t)}learn">Read ${esc(g.t.title)}</a>`); box.scrollIntoView({ block: 'start' }); },
    nbRun() { const all = notebook(), ids = Object.keys(all).filter(id => !all[id][3] && Q[id]).sort((a, b) => all[b][1] - all[a][1]).slice(0, 20); start(shuffle(ids), '#nb-run', '<a class="btn" href="#/mistakes">Back to my notebook</a>'); $('#nb-run').scrollIntoView({ block: 'start' }); },
    fsSub(b) { const l = fsSubs(), id = b.dataset.s; S.fs.subs = l.includes(id) ? l.filter(x => x !== id) : [...l, id]; save(); streakPage(); },
    fsGo() { const l = fsPick(); FS = { l, n: l.length, ok: 0, done: 0, miss: new Set(), at: Date.now() }; if (!l.length) { $('#fs-box').innerHTML = '<p>No formulas found for these subjects.</p>'; return; } fsNext(); },
    fsCheck() { $('#fs-box .fans').hidden = false; $('#fs-box .btns').innerHTML = '<button type="button" class="btn" data-act="fsAns" data-ok="1">I knew it</button><button type="button" class="btn quiet" data-act="fsAns">Not yet</button>'; },
    fsAns(b) {
      const f = FS.l.shift(), t = today(), e = S.fs.f[f.id] || { step: 0, due: t };
      if (b.dataset.ok) { if (!FS.miss.has(f.id)) { FS.ok++; e.step = Math.min(e.step + 1, GAPS.length); e.due = t + GAPS[e.step - 1]; } FS.done++; }
      else { if (!FS.miss.has(f.id)) { e.step = 0; e.due = t + 1; } FS.miss.add(f.id); FS.l.splice(Math.min(2, FS.l.length), 0, f); }
      S.fs.f[f.id] = e; save(); fsNext();
    },
    projPrint(b) { const d = b.closest('details'); if (!d) return; d.open = true; document.body.classList.add('print-one'); d.classList.add('print-me'); const done = () => { document.body.classList.remove('print-one'); d.classList.remove('print-me'); removeEventListener('afterprint', done); }; addEventListener('afterprint', done); window.print(); },
    projTodo(b) { const L = (window.PROJECTS || {})[SUB.id], i = +b.dataset.i; if (!L || !L[i]) return; if (!projHas(L, i)) { S.sp.todo.push({ id: spId(), t: projText(L, i), due: 0, done: 0 }); save(); } const q = b.parentElement; q.className = 'soft'; q.innerHTML = 'Added to <a href="#/space">your to-dos</a>. Set a due date there if your teacher gave one.'; toast('Added to My space'); },
    spAdd() { const t = $('#sp-t').value.trim(); if (!t) { $('#sp-t').focus(); return; } S.sp.todo.push({ id: spId(), t: t.slice(0, 200), due: dayOf($('#sp-d').value), done: 0 }); save(); spacePage(); $('#sp-t').focus(); toast('Added'); },
    spTick(b) { const dt = $('.sp-done'); SPF.done = !!(dt && dt.open) || !!b.closest('.sp-done'); const x = S.sp.todo.find(y => String(y.id) === b.dataset.id); if (x) { x.done = x.done ? 0 : today(); save(); } spacePage(); },
    spDel(b) { S.sp.todo = S.sp.todo.filter(y => String(y.id) !== b.dataset.id); save(); spacePage(); },
    spClear() { SPF.done = false; S.sp.todo = S.sp.todo.filter(y => !y.done); save(); spacePage(); },
    spMood(b) { const d = today(), c = S.sp.check[d] || [-1, '']; S.sp.check[d] = [+b.dataset.i, $('#sp-c').value.trim().slice(0, 1000) || c[1]]; save(); spacePage(); },
    spCheck() { const d = today(), c = S.sp.check[d] || [-1, '']; S.sp.check[d] = [c[0], $('#sp-c').value.trim().slice(0, 1000)]; save(); spacePage(); toast('Saved'); },
    spWeek() { S.sp.week[weekOf(today())] = [$('#sp-w1').value.trim().slice(0, 1000), $('#sp-w2').value.trim().slice(0, 1000)]; save(); spacePage(); toast('Saved'); },
    spNote() { const t = $('#sp-n').value.trim(); if (!t) { $('#sp-n').focus(); return; } S.sp.notes.push({ id: spId(), t: t.slice(0, 2000), at: today() }); save(); spacePage(); toast('Saved'); },
    spNoteDel(b) { S.sp.notes = S.sp.notes.filter(y => String(y.id) !== b.dataset.id); save(); spacePage(); },
    print() { print(); },
    gdPlay(b) { const g = b.closest('.guide'), v = document.createElement('video'); Object.assign(v, { src: 'media/guide.mp4', poster: 'media/guide.jpg', controls: true, autoplay: true, playsInline: true }); v.setAttribute('aria-label', 'Video guide to this site');
      v.onerror = () => { $('.gd-v', g).innerHTML = '<p>The video needs internet. The same guide is written here.</p>'; $('details', g).open = true; }; $('.gd-v', g).replaceChildren(v); g.classList.add('on'); const w = $('.btns [data-act=gdPlay]', g); if (w) w.remove(); v.focus(); },
    gdHide(b) { S.gv = 1; save(); b.closest('.guide').remove(); toast('Hidden. You can watch it any time on the <a href="#/progress">Me</a> page.'); },
    acctIn() { SYNC.click(0); }, acctOut() { SYNC.click(1); },
    backup() { let code = null, theme = null; try { code = JSON.parse(localStorage.getItem('neb11.code') || 'null'); theme = localStorage.getItem('neb11.theme'); } catch (e) { } /* the C programs typed in the code lab and the theme go in the copy too */
      const u = URL.createObjectURL(new Blob([JSON.stringify(Object.assign({}, S, { _code: code, _theme: theme, _skin: document.documentElement.dataset.skin || '', _at: Date.now() }))], { type: 'application/json' })), l = document.createElement('a'); l.href = u; l.download = 'class-11-progress.json'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
      S.bkAt = today(); save(); $$('.bk-rem').forEach(e => e.remove()); toast('Copy saved. Keep the file somewhere safe, such as Google Drive or another phone.'); },
    ask() { const t = asked || String(getSelection()).trim().slice(0, 120); asked = ''; $('#sheet-b').innerHTML = doubtBox('ask', t); showDoubts('ask', t); sheet.showModal(); const s = $('#ask-s'); if (s) s.focus(); if (!DYM) (window.requestIdleCallback || (f => setTimeout(f, 300)))(dymVocab, { timeout: 3000 }); /* builds the lesson index too */ },
    rg(b) { rd = { g: +b.dataset.i, p: 0 }; reader(); }, rp(b) { rd.p = +b.dataset.i; reader(); $$('[data-act=rp]')[rd.p].focus(); },
    close() { if ($('#sheet').open) $('#sheet').close(); }
  };
  Object.assign(ACT, PLAN.act, ST.act);
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-term]'), pop = $('#pop');
    if (t) { e.preventDefault(); const g = GLOSSARY[t.dataset.term]; pop.innerHTML = `<b>${t.dataset.term.split(':').pop()}</b> <b lang="ne">${g[0]}</b><p>${g[1]}</p>`; pop.classList.remove('up'); pop.hidden = false;
      /* never hide the word that was tapped: if the box covers it, show the box at the top instead */
      const a = pop.getBoundingClientRect(), w = t.getBoundingClientRect(); if (!(w.bottom <= a.top || w.top >= a.bottom)) pop.classList.add('up'); return; }
    pop.hidden = true; const b = e.target.closest('[data-act]'); if (b) { if (b.dataset.act === 'fjump') e.preventDefault(); ACT[b.dataset.act](b); }
  });
  document.addEventListener('input', e => {
    if (e.target.dataset.tko) { const v = e.target.value.trim(); if (v) S.tko[e.target.dataset.tko] = v.slice(0, 400); else delete S.tko[e.target.dataset.tko]; save(); return; }
    const x = e.target;
    if (x.dataset.cp) { ACT.cpTick(x.dataset.k); return; }
    if (x.id === 'rx-s') { rxFilter(x.value); return; }
    if (x.id === 'nb-s') { NB.f = x.value; NB.n = 30; mistakePage(); const i = $('#nb-s'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } return; }
    if (x.dataset.pld || x.dataset.pls || x.dataset.plt || x.id === 'pl-date' || x.id === 'pl-days') { PLAN.input(x); return; }
    if (x.dataset.tca) { if (!S.tca || typeof S.tca !== 'object') S.tca = {}; const v = x.value.slice(0, 2000); if (v.trim()) S.tca[x.dataset.tca] = v; else delete S.tca[x.dataset.tca]; save(); const n = tcAnswered().length, c = $('#tc-cn'); if (c) c.textContent = `${n} ${n === 1 ? 'item has' : 'items have'} an answer.`; return; }
    if (x.id === 'exam-on') { S.exam_on = /^\d{4}-\d\d-\d\d$/.test(x.value) ? x.value : ''; save(); $('#plan').innerHTML = plan(); return; }
    if (x.id === 'restore') { const f = x.files[0]; if (f) f.text().then(restore); return; }
    if (x.closest && x.closest('#mk [data-mq]')) { savePaper(); return; }
    if (x.dataset.lab != null) { S.labs = S.labs || {}; if (x.checked) S.labs[SUB.id + x.dataset.lab] = 1; else delete S.labs[SUB.id + x.dataset.lab]; save(); toast(x.checked ? 'Marked as done.' : 'Unmarked.'); return; } if (x.id === 'fs-s') formulaFilter(x.value); else if (x.dataset.search === 'bk') bookSearch(x.value); else if (x.dataset.search) showDoubts(x.dataset.search, x.value); else if (x.id === 'home-s') homeSearch(x.value);
    else if (x.dataset.m) { const p = x.closest('.paper'), id = p.dataset.e, e1 = E[id], n = $$('input:checked', p).reduce((s, c) => s + +c.dataset.m, 0); S.exam[id] = Math.max(S.exam[id] || 0, n); studied(); save(); $('.score', p).textContent = `You earned ${n} of ${e1.marks}. Best: ${S.exam[id]}.`; mockScore(); }
  });
  /* task 198: on a laptop, 1 to 4 or A to D choose an option of the question in use, and Enter goes to the next one; never while typing in a box */
  let keysBack = null;
  const keysClose = () => { const d = $('#keys'); if (d) d.remove(); if (keysBack && keysBack.isConnected) keysBack.focus(); keysBack = null; };
  const keysOpen = () => { if ($('#keys')) return; keysBack = document.activeElement; const d = document.createElement('div'); d.id = 'keys'; d.className = 'keys';
    d.innerHTML = `<div class="keys-in" role="dialog" aria-modal="true" aria-labelledby="keys-h"><h2 id="keys-h">Keyboard shortcuts</h2><dl><dt>1 2 3 4 or A B C D</dt><dd>Choose an answer in a quiz</dd><dt>Enter</dt><dd>Go to the next question</dd><dt>→ or Space</dt><dd>Next step in a lesson</dd><dt>←</dt><dd>Previous step in a lesson</dd><dt>/</dt><dd>Jump to the search box on this page</dd><dt>Esc</dt><dd>Close a pop-up, this list or the Ask sheet</dd><dt>?</dt><dd>Show this list</dd></dl><button type="button" class="btn" data-act="keysX">Close</button></div>`;
    d.addEventListener('click', e => { if (e.target === d) keysClose(); }); document.body.appendChild(d); $('.keys-in .btn', d).focus(); };
  ACT.keysX = () => keysClose();
  /* task 221: answers written on paper go back in one go: "1A 2C 3B" (any order, any separators) or "ACB-D" (in order, - leaves one blank) */
  ACT.mkType = () => { const inp = $('#mk-in'), msg = $('#mk-msg'), fs = $$('#mk fieldset.q[data-mq]').filter(f => !f.closest('[hidden]')), n = fs.length; if (!inp || !msg || !n) return;
    const raw = inp.value.trim().toUpperCase(), say = t => { msg.textContent = t; };
    if (!raw) return say('Type your answers first, like 1A 2C 3B.');
    let pairs = [];
    if (/\d/.test(raw)) { const bits = raw.replace(/[^0-9A-D]+/g, ' ').trim().replace(/(\d)\s+([A-D])/g, '$1$2').split(/\s+|(?<=[A-D])(?=\d)/).filter(Boolean);
      for (const b of bits) { const m = b.match(/^(\d+)([A-D])$/); if (!m) return say(`Could not read “${b}”. Write each answer as a number and a letter, like 1A 2C 3B.`); pairs.push([+m[1], m[2]]); } }
    else { const seq = raw.replace(/[\s,;.]+/g, ''); if (!/^[A-D-]+$/.test(seq)) return say('Use only the letters A, B, C and D (and - for a blank), or write 1A 2C 3B.'); pairs = [...seq].map((c, i) => [i + 1, c]).filter(x => x[1] !== '-'); }
    const bad = pairs.find(x => x[0] < 1 || x[0] > n); if (bad) return say(`There is no question ${bad[0]}: this part has ${n} questions.`);
    const seen = {}; for (const [q, c] of pairs) { if (seen[q] && seen[q] !== c) return say(`Question ${q} has two different answers (${seen[q]} and ${c}).`); seen[q] = c; }
    for (const [q, c] of pairs) { const r = $$('input[type=radio]', fs[q - 1])['ABCD'.indexOf(c)]; if (r) { r.checked = true; r.dispatchEvent(new Event('input', { bubbles: true })); } }
    const k = Object.keys(seen).length; say(`Filled ${k} of ${n} answers.${k < n ? ' The rest are still blank.' : ''} Check them, then press “Finish and check”.`); };
  ACT.rsYes = () => { const p = rsPending; rsPending = null; if (p) restoreApply(p.d); };
  ACT.rsNo = () => { rsPending = null; const b = $('#rs-box'); if (b) b.remove(); const r = $('#restored'); if (r) r.textContent = 'Nothing was changed.'; const i = $('#restore'); if (i) i.value = ''; };
  const quizBox = () => { const f = document.activeElement, a = f && f.closest && f.closest('.q:not([data-done])'); if (a && a.querySelector('.opts button')) return a;
    const vis = $$('main .q:not([data-done])').filter(q => q.querySelector('.opts button:not([disabled])') && q.offsetParent); return vis.find(q => { const r = q.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }) || null; };
  document.addEventListener('keydown', e => {
    if (!e.ctrlKey && !e.metaKey && !e.altKey && !(e.target.closest && e.target.closest('input, textarea, select, [contenteditable="true"]'))) {
      if (e.key === '?') { e.preventDefault(); keysOpen(); return; }
      if (e.key === '/') { const f = $$('main input[type=search], main .finder input').find(x => x.offsetParent); if (f) { e.preventDefault(); f.focus(); f.select(); return; } }
      const k = e.key.length === 1 ? e.key.toLowerCase() : '', n = k ? ('1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k)) : -1;
      if (n >= 0) { const box = quizBox(), b = box && $$('.opts button', box)[n]; if (b && !b.disabled) { e.preventDefault(); b.click(); return; } }
      if (e.key === 'Enter' && !(e.target.closest && e.target.closest('button, a, summary'))) { const nx = $('main .q[data-done] .fb [data-act=next]'); if (nx) { e.preventDefault(); nx.click(); return; } }
    }
    if (e.key === 'Escape') { $('#pop').hidden = true; if ($('#keys')) { keysClose(); return; } if ($('#rs-box')) { ACT.rsNo(); const r = $('#restore'); if (r) r.focus(); return; } }
    if (e.key === 'Enter' && e.target.matches('#sp-t, #sp-d')) { e.preventDefault(); ACT.spAdd(); return; }
    /* in a search box the first Escape would only wipe the text: close the Ask sheet at once instead */
    if (e.key === 'Escape' && sheet.open && e.target.matches('input[type=search]')) { e.preventDefault(); sheet.close(); return; } if (PL && !sheet.open && !$('#keys') && !$('.player.over') && !e.target.matches('input, textarea, select, [contenteditable]') && !e.altKey && !e.ctrlKey && !e.metaKey) { /* task 240: Space moves on too, unless a button or link has focus (then Space presses it) */ if (e.key === 'ArrowRight' || (e.key === ' ' && !e.target.closest('button, a, summary'))) { e.preventDefault(); ACT.fwd(); } else if (e.key === 'ArrowLeft') { e.preventDefault(); ACT.prev(); } } });
  const sheet = $('#sheet'); let asked = '';
  document.addEventListener('pointerdown', e => { if (e.target.closest('[data-act=ask]')) asked = String(getSelection()).trim().slice(0, 120); }); // keeps highlighted text
  $('#sheet-x').addEventListener('click', () => sheet.close());
  sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });
  $('.skip').addEventListener('click', e => { e.preventDefault(); main.focus(); });
  $('#theme').addEventListener('click', () => ACT.skSheet());

  function route(ev) {
    run = null; test = null; PL = null; topicOpen = false; clearInterval(clock); document.body.classList.remove('focus'); $('#pop').hidden = true; if (sheet.open) sheet.close(); ST.close();
    const h = location.hash.replace(/^#\/?/, '').split('/'), TOOL = { mock: () => h[2] ? cpPage(h[2]) : mock(), formulas, numericals: () => numericals(h[2]), reactions: () => reactions(h[2]), important: () => important(), coverage: () => coverage(), output: () => cOutput(h[2]), differences: () => differences(), tricks: () => tricks(h[2]), priority: () => priority(h[2], h[3]), past: () => past(h[2], h[3]), videos: () => videos(), practicals: () => practicals(h[2]), code, map: courseMap, booklet: () => booklet(h[2]) }, c = CO.find(x => x.id === h[0]); if (c) SUB = c; inSub = !!c;
    if (!h[0]) home(); else if (h[0] === 'subjects') subjectsPage(); else if (h[0] === 'review') review(); else if (h[0] === 'progress') progressPage(); else if (h[0] === 'mistakes') { NB.n = 30; NB.f = ''; mistakePage(); if (h[1]) ACT.nbCh({ dataset: { t: h[1] } }); } else if (h[0] === 'streak') streakPage(); else if (h[0] === 'space') spacePage(); else if (h[0] === 'session') sessionPage(); else if (h[0] === 'teacher') teacherPage(); else if (h[0] === 'week') weekPage(); else if (h[0] === 'plan') PLAN.route(h.slice(1));
    else if (c && c.ts.some(t => t.unit === h[1] && t.id === h[2])) { T = TS.find(t => t.id === h[2]); BASE = base(T); topic(h[3], h[4]); }
    else if (c && c.order.includes(h[1])) unitPage(h[1]); else if (c && Object.hasOwn(TOOL, h[1] || '') && !(h[1] === 'practicals' && !c.lab) && !(h[1] === 'formulas' && !c.sheet) && !(h[1] === 'code' && !c.codes) && !(h[1] === 'booklet' && !BK[c.id] && !bkWait)) TOOL[h[1]](); else if (c && !h[1]) course();
    else main.innerHTML = '<h1>This page does not exist</h1><p><a href="#/">Go to home</a></p>';
    if (h[0] !== 'session' && ssOn() && S.ss.cur >= 0) { const st = S.ss.steps, nd = st.filter(ssDone).length; if (nd < st.length || st[S.ss.cur] && ssDone(st[S.ss.cur])) main.insertAdjacentHTML('afterbegin', `<p class="ss-bar"><a href="#/session">Back to my study session</a> <span>${nd} of ${st.length} steps done</span></p>`); }
    if (SSAUTO === 'mist' && h[0] === 'mistakes') { SSAUTO = ''; ACT.nbRun(); } else if (SSAUTO === 'fs' && h[0] === 'streak') { SSAUTO = ''; if ($('[data-act=fsGo]')) ACT.fsGo(); } else if (SSAUTO === 'exam' && h[1] === 'mock') { SSAUTO = ''; paper(false); }
    nav();
    const here = !h[0] ? 'home' : h[0] === 'review' ? 'review' : h[0] === 'plan' ? 'plan' : h[0] === 'progress' || h[0] === 'week' ? 'me' : h[0] === 'subjects' || h[0] === 'mistakes' || h[0] === 'streak' || h[0] === 'space' || h[0] === 'session' || h[0] === 'teacher' ? '' : Object.hasOwn(TOOL, h[1] || '') ? h[1] : 'course';
    $$('[data-nav]').forEach(a => a.dataset.nav === here ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const t = $('h1', main); document.title = (h[0] && t ? t.textContent + ' | ' : '') + 'Class 11 Study'; scrollTo(0, 0); if (ev && !PL) main.focus({ preventScroll: true });
  }
  addEventListener('hashchange', route); if (ssRoll()) save(); /* task 192 */
  if (RECOVERED) save(); /* the restored copy replaces the damaged one at once (the damaged text stays in neb11.v1.broken) */
  if (RECOVERED) setTimeout(() => toast(RECOVERED === 'copy' ? `<b>Your saved progress was damaged.</b> It was put back from the copy this device keeps. Progress from the last day may be missing.` : '<b>Your saved progress could not be read,</b> so the site started fresh. The damaged copy is kept on this device. If you have a backup file, restore it from <a href="#/progress">Me</a>.'), 1200);
window.StudyApp = { ansHtml, cpDraw, cpUnits, cpPlan, cpPool, ensureE, E, setSub: id => { SUB = CO.find(c => c.id === id); },  nmSteps, nmGiven, longMarks, findDoubts, findBook, findLessons, findProjects, bqLesson, qLesson, quizRound, due, TS, drawPaper, CO, bookChapter, BQ, DB, math, PLAN }; head(); route();
  setTimeout(() => { const ric = window.requestIdleCallback || (f => f()); ric(bagInit, { timeout: 4000 }); ric(bqInit, { timeout: 6000 }); }, 1500); /* built when the phone is idle, so the first Ask search is not slowed either; bqInit (task 189) finds the lesson part for each notebook entry */
  /* load the booklets after the first screen is painted, then index them and redraw pages that show them */
  if (bkWait) requestAnimationFrame(() => setTimeout(() => { const l = [...document.querySelectorAll('script[data-later]')].map(x => x.dataset.later); let left = l.length;
    l.forEach(src => { const x = document.createElement('script'); x.src = src; x.onload = x.onerror = () => { if (--left) return; const n = BQ.length; ingest(); vocFrom(n); bkWait = false; window.StudyApp.booksReady = true;
      if (!/\/learn\/|practice|mock$|review|exam|plan|progress|lab/.test(location.hash)) route();
      else if (/\/mock$/.test(location.hash) && $('#mk') && !$('#clock') && !$('.resume-bk')) $('#mk').insertAdjacentHTML('afterbegin', bookBox()); }; document.body.append(x); }); }, 0));
  else window.StudyApp.booksReady = true;
})();
