/* Turns the short chapter files in data/ into full topics, and draws simple labelled diagrams. */
(function () {
  'use strict';
  window.TOPIC.unit = 'kinematics'; window.TOPIC.sub = 'physics'; window.TOPIC.code = 'CDC learning outcome 3.3';
  window.TOPIC.why = 'The CDC model question has an 8-mark question built on a velocity-time graph.';
  window.TOPICS = [window.TOPIC];
  window.TOPIC.learn.forEach(s => { s.k = s.k || []; });
  const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 99991; return h; };

  /* In the chapter files the right option is always written first. It is moved to a fixed, mixed position here. */
  const mix = (id, opts) => { const a = opts.map((o, i) => [hash(id + o[0] + i), i]).sort((x, y) => x[0] - y[0] || x[1] - y[1]).map(x => x[1]); return { o: a.map(i => opts[i]), a: a.indexOf(0) }; };

  /* Makes the first use of each difficult word in a topic a tap for its Nepali meaning */
  const SKIP = ['rest', 'scale'], RXS = {}, wordsOf = s => Object.keys(window.GLOSSARY).filter(k => s ? k.startsWith(s + ':') : !k.includes(':') && !SKIP.includes(k)).map(k => k.split(':').pop()).sort((a, b) => b.length - a.length);
  const rx = s => { if (!(s in RXS)) { const w = wordsOf(s); RXS[s] = !w.length ? null : w.some(x => /[^\x00-\x7f]/.test(x)) ? new RegExp(`<[^>]*>|\`[^\`]*\`|~[^~]*~|\\[\\[[^\\]]*\\]\\]|(?<![\\p{L}\\p{M}])(${w.join('|')})(?!\\p{M})`, 'giu') : new RegExp(`<[^>]*>|\`[^\`]*\`|~[^~]*~|\\[\\[[^\\]]*\\]\\]|\\b(${w.join('|')})\\b`, 'gi'); } return RXS[s]; };
  const tapper = (sub = '') => { const seen = new Set(), R = rx(sub); return s => R ? s.replace(R, (m, w) => { const k = w && w.toLowerCase(); if (!k || seen.has(k)) return m; seen.add(k); return `[[${sub ? sub + ':' : ''}${k}|${m}]]`; }) : s; };

  /* one lesson part, from the short form in the data files to the form the pages use */
  const mkPart = (id, s, tap, qid) => {
    let x = 0; const b = s.b.map(x => x[0] === 'check' ? ['check', qid(x[1])] : x);
    if (s.k && s.k.length) b.splice(b[0] && b[0][0] === 'p' ? 1 : 0, 0, ['defs', s.k]);
    /* a section outside the syllabus says so on its first screen, not only in the contents list */
    if (/\bExtra\b/.test(s.d || '') && !/\bExtra\b/.test(JSON.stringify(b.slice(0, 2)))) { b.unshift(['p', s.d]); x = 1; }
    b.forEach((x, i) => { if (x[0] === 'p') b[i] = ['p', tap(x[1])]; else if (x[0] === 'defs') b[i] = ['defs', x[1].map(k => [k[0], tap(k[1])])]; else if (['key', 'tip', 'mistake'].includes(x[0])) b[i] = [x[0], x[1], tap(x[2])]; });
    return { id: s.id, h: s.h, d: s.d, k: s.k || [], b, x };
  };
  const kCard = (sub, k) => [(sub === 'nepali' ? `“${k[0]}” भनेको के हो ?` : `What is meant by “${k[0]}”?`), k[1]];

  window.U = o => {
    const id = o.id, tap = tapper(o.sub); let kn = 0;
    const learn = o.s.map(s => { const l = mkPart(id, s, tap, n => `${id}-q${n}`); l.k0 = kn; kn += l.k.length; return l; });
    window.TOPICS.push({
      id, unit: o.unit || id, title: o.title, outcome: o.out, code: o.code, why: o.why, learn, lab: o.lab, acts: o.acts, art: o.art, sub: o.sub || 'physics',
      quiz: o.quiz.map((q, i) => ({ id: `${id}-q${i}`, q: q[0], ...mix(`${id}-q${i}`, q.slice(1)) })),
      cards: [...o.s.flatMap(s => s.k || []).map((k, i) => [`${id}-k${i}`, (o.sub === 'nepali' ? `“${k[0]}” भनेको के हो ?` : `What is meant by “${k[0]}”?`), k[1]]), ...(o.cards || []).map((c, i) => [`${id}-c${i}`, ...c])],
      exam: (o.exam || []).map((e, i) => ({ id: `${id}-e${i}`, ...e, marks: e.m || (e.g === 'C' ? 8 : 5) })),
      doubts: o.doubts.map(d => ({ q: d[0], k: d[1], h: d[2], s: d[3], f: d[4], c: d[5], go: d[6], d: d[7] }))
    });
    if (o.one) (window.POSTERS = window.POSTERS || {})[id] = [o.one[0], o.one[1], o.frames || []];
  };
  /* task 267: parts added later, from data/more/<subject>.js. Each new part goes in after the part named in `after`. Its cards, quiz and exam
     questions get ids of their own (-x…, -n…, -xe…), so nothing a student has already saved moves to another question. */
  window.MORE = (id, o) => {
    const t = window.TOPICS.find(x => x.id === id); if (!t) throw new Error('MORE: no topic ' + id); const tap = tapper(t.sub), n0 = t.quiz.filter(q => /-n\d+$/.test(q.id)).length;
    (o.s || []).forEach(s => { if (t.learn.some(l => l.id === s.id)) throw new Error('MORE: part exists ' + id + '/' + s.id);
      const at = s.after === '' ? -1 : t.learn.findIndex(l => l.id === s.after); if (at < 0 && s.after !== '') throw new Error('MORE: no part ' + id + '/' + s.after);
      t.learn.splice(at + 1, 0, mkPart(id, s, tap, n => `${id}-n${n0 + n}`)); (s.k || []).forEach((k, i) => t.cards.push([`${id}-x${s.id}-${i}`, ...kCard(t.sub, k)])); });
    (o.quiz || []).forEach((q, i) => { const qid = `${id}-n${n0 + i}`; t.quiz.push({ id: qid, q: q[0], ...mix(qid, q.slice(1)) }); });
    /* the model answer `a` (one list of lines for each part) stands beside its question; the last question of a chapter stays last */
    (o.exam || []).forEach((e, i) => { const { a, ...r } = e, eid = `${id}-xe${t.exam.filter(x => /-xe\d+$/.test(x.id)).length}`; t.exam.splice(Math.max(0, t.exam.length - 1), 0, { id: eid, ...r, marks: e.m || (e.g === 'C' ? 8 : 5) }); (window.ANSWERS = window.ANSWERS || {})[eid] = a; });
  };
  /* task 267: the order of the parts inside a chapter, as in the textbook's list of contents. Every part must be named once. */
  window.ORDER = (id, ids) => { const t = window.TOPICS.find(x => x.id === id), by = t && Object.fromEntries(t.learn.map(l => [l.id, l]));
    if (!t || ids.length !== t.learn.length || new Set(ids).size !== ids.length || !ids.every(i => by[i])) throw new Error('ORDER: ' + id + ' must name every part once: ' + (t ? t.learn.map(l => l.id).filter(i => !ids.includes(i)).concat('?', ids.filter(i => !by[i])).join(' ') : 'no topic')); t.learn = ids.map(i => by[i]); };
  /* Each subject adds its course plan and its own list of Nepali meanings */
  /* Extra multiple-choice questions for a topic, from data/mcq/<subject>.js: same form as a topic's quiz */
  window.MCQ = (id, list) => { const t = window.TOPICS.find(x => x.id === id); if (!t) throw new Error('MCQ: no topic ' + id); list.forEach((q, i) => t.quiz.push({ id: `${id}-m${i}`, q: q[0], ...mix(`${id}-m${i}`, q.slice(1)) })); };
  /* Homework booklet questions with written answers: one BOOK per subject */
  window.BOOKS = window.BOOKS || {};
  window.BOOK = b => { window.BOOKS[b.s] = b; };
  /* full practical write-ups, matched to a course's lab list by title: LABX('chemistry', {'Title': {aim, app, steps, table, calc, result, err, viva}}) */
  window.LABX = (id, m) => { const c = window.COURSES.find(c => c.id === id); if (!c) throw new Error('LABX: no course ' + id); for (const t in m) { const p = (c.lab || []).find(p => p[0] === t); if (!p) throw new Error('LABX: no practical ' + t); p[5] = m[t]; } };
  window.COURSE = c => { window.COURSES.push(c); for (const k in c.words || {}) window.GLOSSARY[`${c.id}:${k}`] = c.words[k]; };

  /* Diagram items: l line, a arrow, c circle, r box, t text, p path */
  window.D = (w, h, alt, items) => {
    const cl = (c, f, d) => `class="ln c-${c || 'ink'}${d ? ' dash' : ''}${f ? ' tint' + (f === 2 ? ' solid' : '') : ''}"`;
    const s = items.map(i => {
      const [k, a, b, c, d, e, f] = i;
      if (k === 'l') return `<path ${cl(e, 0, f)} d="M${a} ${b}L${c} ${d}"/>`;
      if (k === 'a') {
        const n = Math.atan2(d - b, c - a), z = 8, p = q => `${(c - z * Math.cos(n + q)).toFixed(1)} ${(d - z * Math.sin(n + q)).toFixed(1)}`;
        return `<path ${cl(e, 0, f)} d="M${a} ${b}L${c} ${d}"/><path ${cl(e)} d="M${p(.45)}L${c} ${d}L${p(-.45)}"/>`;
      }
      if (k === 'c') return `<circle ${cl(d, e)} cx="${a}" cy="${b}" r="${c}"/>`;
      if (k === 'r') return `<rect ${cl(e, f)} x="${a}" y="${b}" width="${c}" height="${d}"/>`;
      if (k === 't') return `<text class="lb c-${d || 'ink'}" x="${a}" y="${b}" text-anchor="${e || 'middle'}">${c}</text>`;
      return `<path ${cl(b, c, d)} d="${a}"/>`;
    }).join('');
    return { alt, svg: `<svg class="plot dia" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt.replace(/"/g, '&quot;')}">${s}</svg>` };
  };
})();
