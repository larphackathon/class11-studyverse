/* every trick: known topic, one answer for each cue, the cue really starts the answer (unless x) */
global.window = global; require('../data/tricks.js');
const fs = require('fs'), p = require('path'), all = []; (function go(d) { fs.readdirSync(d, { withFileTypes: true }).forEach(e => { const f = p.join(d, e.name); e.isDirectory() ? go(f) : /\.js$/.test(f) && all.push(fs.readFileSync(f, 'utf8')); }); })(p.join(__dirname, '../data'));
const src = all.join('\n'); let bad = 0; const no = (t, m) => { bad++; console.log('FAIL', t.t, '|', t.h, '|', m); };
TRICKS.forEach(t => { const c = [...t.p.matchAll(/<([^>]+)>/g)].map(m => m[1]); if (c.length !== t.a.length) no(t, c.length + ' cues, ' + t.a.length + ' answers');
  if (!new RegExp(`['"\`]${t.t}['"\`]`).test(src.replace(fs.readFileSync(p.join(__dirname, '../data/tricks.js'), 'utf8'), ''))) no(t, 'no such topic'); if (!t.x) c.forEach((q, i) => { if (t.a[i] === '+') { if (!t.a[i + 1]) no(t, 'joined to nothing'); return; } const a = String(t.a[i]).replace(/^(vitamin |a:|\+ the |[IV]+: |keeps |pairs with |bends |same (current|voltage) |are |at the |[1-5](st|nd|rd|th): )/, ''); if (!a.toLowerCase().startsWith(q[0].toLowerCase()) && !a.startsWith(q)) no(t, q + ' / ' + t.a[i]); });
  if (!['en', 'hi', 'ne'].includes(t.l) || !t.m) no(t, 'language or picture missing'); });
console.log(bad ? bad + ' faults' : TRICKS.length + ' tricks checked');
