/* task 267: the past-question files: every lesson part exists, every paper code is known, nothing is half-written, and every balanced equation really balances */
module.exports = (ok, TOPICS) => {
  const W = {}, fs = require('fs'), path = require('path'), dir = path.join(__dirname, '..', 'data', 'pyq');
  for (const f of fs.readdirSync(dir).sort()) new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W);
  const P = W.PYQ, parts = new Set(TOPICS.flatMap(t => (t.learn || []).map(l => t.sub + ' ' + t.id + '/' + l.id)));
  const count = f => { f = f.replace(/\^\{?\d+\}?([A-Z])/g, '$1').replace(/½/g, '0.5').replace(/\[H\]/g, 'H').replace(/[=≡−]/g, '').replace(/\((?:s|g|l|aq)\)/g, '').replace(/\^\d*[+-]/g, '');
    const o = {}; for (let piece of f.split('·')) { const k = piece.match(/^\s*([\d.]+)/), m0 = k ? +k[1] : 1; piece = piece.replace(/^\s*[\d.]+/, '');
      const st = [{}]; for (const m of piece.matchAll(/([A-Z][a-z]?)(\d*)|([([])|([)\]])(\d*)/g)) { if (m[3]) st.push({}); else if (m[4]) { const g = st.pop(), n = +(m[5] || 1); for (const e in g) st[st.length - 1][e] = (st[st.length - 1][e] || 0) + g[e] * n; } else st[st.length - 1][m[1]] = (st[st.length - 1][m[1]] || 0) + +(m[2] || 1); }
      for (const e in st[0]) o[e] = (o[e] || 0) + st[0][e] * m0; } return o; };
  const side = s => { const t = {}; for (let f of s.split(/ \+ /)) { f = f.trim(); const m = f.match(/^(\d+)(?=[A-Z([])/), n = m ? +m[1] : 1; if (/^\d*e\^-$/.test(f)) continue; const c = count(m ? f.slice(m[1].length) : f); for (const e in c) t[e] = (t[e] || 0) + c[e] * n; } return JSON.stringify(Object.entries(t).sort()); };
  let eq = 0;
  for (const [sub, list] of Object.entries(P)) { if (sub === 'papers') continue; const seen = new Set();
    for (const [part, mk, q, a, at] of list) { const id = sub + ': ' + q.slice(0, 60);
      ok(parts.has(sub + ' ' + part), 'pyq: no lesson part ' + part + ' for ' + id); ok(mk > 0 && mk <= 10 && q.length > 8 && Array.isArray(a) && a.length && a.every(x => x.length), 'pyq: incomplete item ' + id); ok(!seen.has(q), 'pyq: repeated question ' + id); seen.add(q);
      for (const o of at.split(' ')) { const [c, n] = o.split(':'); ok(P.papers[sub] && P.papers[sub][c] && n, 'pyq: unknown paper ' + o + ' in ' + id); }
      ok(!/first term|second term|terminal exam/i.test(q + a.join(' ')), 'pyq: names a term exam: ' + id);
      for (const s of [q, ...a]) { ok((s.match(/~/g) || []).length % 2 === 0, 'pyq: odd ~ in ' + id); ok((s.match(/\{/g) || []).length === (s.match(/\}/g) || []).length, 'pyq: brackets in ' + id); }
      if (sub === 'chemistry') for (const s of a) for (const m of s.matchAll(/~([^~]*(?:→|⇌)[^~]*)~/g)) { const e = m[1], [l, r] = e.split(/→|⇌/); if (/gangue|n-heptane|aA/.test(e)) continue; eq++; ok(side(l) === side(r), 'pyq: not balanced: ' + e + '   ' + side(l) + ' / ' + side(r)); }
    } }
  return { eq, n: Object.entries(P).filter(([k]) => k !== 'papers').map(([k, l]) => k + ' ' + l.length).join(', '), P };
};
