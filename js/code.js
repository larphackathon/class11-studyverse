/* Activities in which the student types: a C program that really runs, a web page that is shown at once, and endless practice questions.
   run   { code, sol, cases: [[input, output], ...], must: [[pattern, message]] }      web { code, sol, tests: [[text, (document, source, css) => true or false]] }
   drill { make: r => ({ q, a, w }), need }   r(a, b) is a random whole number from a to b. q = question, a = answer, w = the working */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tidy = s => String(s).replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
  const area = (label, code, rows) => `<label class="p-l">${label}<textarea class="p-ed" rows="${rows}" wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off">${esc(code)}</textarea></label>`;
  const lines = s => Math.max(7, Math.min(22, s.split('\n').length + 1));
  /* a new line starts under the last one, as in a real editor */
  const indent = ed => ed.addEventListener('keydown', e => { if (e.key !== 'Enter' || e.isComposing) return; e.preventDefault(); const s = ed.value.slice(0, ed.selectionStart), l = /[^\n]*$/.exec(s)[0], d = /^\s*/.exec(l)[0] + (/\{\s*$/.test(l) ? '  ' : ''); ed.setRangeText('\n' + d, ed.selectionStart, ed.selectionEnd, 'end'); ed.dispatchEvent(new Event('input', { bubbles: true })); });
  const show = (pre, r) => { pre.hidden = false; pre.innerHTML = `<b>Output</b>\n${esc(r.out)}${r.err ? `\n<i>${r.line ? `Line ${r.line}: ` : ''}${esc(r.err)}</i>` : ''}${!r.err && r.note ? `\n<i>${esc(r.note)}</i>` : ''}`; };
  /* Which case does a program fail? Used by the page and by the tests. */
  const judge = (a, code) => {
    for (const [re, msg] of a.must || []) if (!re.test(code.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, ''))) return msg;
    for (const [inp, want] of a.cases) { const r = MiniC.run(code, inp); if (r.err) return `${inp ? `With the input ${inp.replace(/\n/g, ' ')}: ` : ''}${r.line ? `line ${r.line}. ` : ''}${r.err}`; if (tidy(r.out) !== tidy(want)) return `${inp ? `With the input “${inp.replace(/\n/g, ' ')}” it` : 'It'} should print “${tidy(want).replace(/\n/g, ' / ')}”, but it prints “${tidy(r.out).replace(/\n/g, ' / ').slice(0, 80)}”.`; }
    return '';
  };
  const css = src => (sel, prop) => { try { const s = new CSSStyleSheet(), t = [...src.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(m => m[1]).join('\n'); s.replaceSync(t); return [...s.cssRules].filter(r => r.selectorText && r.selectorText.split(',').some(x => x.trim() === sel)).map(r => r.style.getPropertyValue(prop)).filter(Boolean).pop() || ''; } catch (e) { return ''; } };
  const parse = s => new DOMParser().parseFromString(s, 'text/html');
  const frame = (f, s) => { f.srcdoc = `<base target="_blank"><style>body{font:16px/1.5 sans-serif;margin:12px;background:#fff;color:#111}</style>${s}`; };

  const K = window.Play.kit;
  K.run = (box, a, o, done) => {
    const first = a.cases[0][0]; let won = false;
    box.innerHTML = `${area('Your program', a.code, lines(a.code))}${first || /scanf|gets|getchar/.test(a.sol) ? `<label class="p-l">What the user types<input class="p-in" value="${esc(first)}" autocomplete="off"></label>` : ''}<div class="btns"><button type="button" class="btn" data-r>Run and check</button><button type="button" class="btn quiet" data-s>Show an answer</button><button type="button" class="btn quiet" data-z>Reset</button></div><pre class="out" hidden></pre><p class="p-say" aria-live="polite"></p>`;
    const ed = box.querySelector('textarea'), inp = box.querySelector('.p-in'), out = box.querySelector('.out'), say = box.querySelector('.p-say'); indent(ed);
    box.onclick = e => {
      if (e.target.closest('[data-z]')) { ed.value = a.code; out.hidden = true; say.textContent = ''; return; } if (e.target.closest('[data-s]')) { ed.value = a.sol; say.className = 'p-say'; say.innerHTML = 'One good answer is now in the box. Read each line, run it, then press Reset and write it yourself.'; return; }
      if (!e.target.closest('[data-r]')) return; show(out, MiniC.run(ed.value, inp ? inp.value : '')); const bad = judge(a, ed.value); say.className = 'p-say ' + (bad ? 'bad' : 'ok');
      say.innerHTML = bad ? `<b>Not yet.</b> ${esc(bad)}` : `<b>It works.</b> ${a.why ? o.math(a.why) : a.cases.length > 1 ? `It gave the right output for ${a.cases.length} different inputs.` : ''}`; if (!bad && !won) { won = true; done(); }
    };
  };
  K.web = (box, a, o, done) => {
    let won = false, wait; box.innerHTML = `${area('Your HTML', a.code, lines(a.code))}<iframe class="p-web" sandbox="" title="Your page"></iframe><ol class="p-goals">${a.tests.map(t => `<li><i aria-hidden="true"></i><span>${o.math(t[0])}</span></li>`).join('')}</ol><div class="btns"><button type="button" class="btn quiet" data-s>Show an answer</button><button type="button" class="btn quiet" data-z>Reset</button></div><p class="p-say" aria-live="polite">The page changes as you type.</p>`;
    const ed = box.querySelector('textarea'), f = box.querySelector('iframe'), say = box.querySelector('.p-say'); indent(ed);
    const look = () => { const s = ed.value, d = parse(s), c = css(s); frame(f, s); let n = 0; box.querySelectorAll('.p-goals li').forEach((li, i) => { let ok = false; try { ok = !!a.tests[i][1](d, s, c); } catch (e) { ok = false; } li.classList.toggle('ok', ok); if (ok) n++; }); if (n === a.tests.length && !won) { won = true; say.className = 'p-say ok'; say.innerHTML = `<b>All ${n} done.</b> ${a.why ? o.math(a.why) : ''}`; done(); } };
    ed.oninput = () => { clearTimeout(wait); wait = setTimeout(look, 250); }; box.onclick = e => { const z = e.target.closest('[data-z]'); if (z) ed.value = a.code; else if (e.target.closest('[data-s]')) ed.value = a.sol; else return; look(); }; look();
  };
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const clean = s => String(s).trim().toLowerCase().replace(/\s+/g, '').replace(/−/g, '-').replace(/[’‘]/g, "'").replace(/^\+/, '').replace(/π/g, 'pi');
  const value = s => { const m = /^(-?\d*\.?\d+)(?:\/(-?\d*\.?\d+))?$/.exec(clean(s)); return m ? +m[1] / (m[2] ? +m[2] : 1) : NaN; };
  /* numbers may be typed as 0.5, .5 or 1/2. Number strings such as 1010 in base 2 may have zeros in front. */
  const same = (x, a, tol) => { if (clean(x) === '') return false; if (typeof a === 'number') return Math.abs(value(x) - a) <= (tol == null ? 1e-6 * Math.max(1, Math.abs(a)) : tol) + 1e-12; return [].concat(a).some(y => clean(x) === clean(y) || (/^[\da-f.]+$/.test(clean(y)) && clean(x).replace(/^0+(?=.)/, '') === clean(y).replace(/^0+(?=.)/, ''))); };
  const NOW = new WeakMap();
  K.drill = (box, a, o, done) => {
    const need = a.need || 5; let n = 0, won = false, cur, open = true;
    box.innerHTML = `<div class="p-now"><strong></strong><small></small></div><form class="p-form"><label class="p-l">Your answer<input class="p-in" autocomplete="off" autocapitalize="off" spellcheck="false"${a.text ? '' : ' inputmode="text"'}></label><button class="btn">Check</button></form><p class="p-say" aria-live="polite"></p>`;
    const q = box.querySelector('.p-now strong'), c = box.querySelector('.p-now small'), inp = box.querySelector('.p-in'), b = box.querySelector('form button'), say = box.querySelector('.p-say');
    const next = () => { let m; do m = a.make(rnd); while (cur && m.q === cur.q); cur = m; NOW.set(box, m); open = true; q.innerHTML = o.math(m.q); c.textContent = n >= need ? `${n} correct. Keep going as long as you like.` : `${n} of ${need} correct`; inp.value = ''; b.textContent = 'Check'; };
    box.querySelector('form').onsubmit = e => {
      e.preventDefault(); if (!open) { next(); say.textContent = ''; inp.focus({ preventScroll: true }); return; } if (!inp.value.trim()) { say.className = 'p-say'; say.textContent = 'Type an answer first.'; return; }
      /* the shown answer may end in a unit (4.67 ms): typing that unit is fine */
      const unit = (/\s([A-Za-zµΩ°%]+)$/.exec(String(cur.s || '')) || [])[1], typed = unit ? inp.value.trim().replace(new RegExp('\\s*' + unit + '$', 'i'), '') : inp.value;
      const ok = same(typed, cur.a, cur.tol), near = !ok && typeof cur.a === 'number' && Math.abs(value(typed) - cur.a) <= Math.max(.01, Math.abs(cur.a) * .01); open = false; if (ok) n++; say.className = 'p-say ' + (ok ? 'ok' : 'bad'); say.innerHTML = `<b>${ok ? 'Correct.' : `${near ? 'Close, but not exact. ' : ''}The answer is ${o.math(String(cur.s || [].concat(cur.a)[0]))}.`}</b> ${o.math(cur.w)}`; b.textContent = 'Next question'; c.textContent = `${n}${n < need ? ` of ${need}` : ''} correct`; if (n >= need && !won) { won = true; done(); }
    }; next();
  };
  Object.assign(window.Play.names, { run: 'Write C', web: 'Write a web page', drill: 'Practise without end' });

  /* ---------- the code lab: a place for the student's own programs. Work is kept on this device. ---------- */
  function lab(box, ex) {
    const KEY = 'neb11.code'; let st = {}; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { st = {}; } if (typeof st !== 'object' || Array.isArray(st)) st = {};
    const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* private window */ } }; let kind = st.kind === 'web' ? 'web' : 'c', wait;
    const draw = () => {
      const list = ex[kind], code = typeof st[kind] === 'string' ? st[kind] : list[0][1];
      box.innerHTML = `<div class="chips">${[['c', 'C program'], ['web', 'Web page']].map(([k, n]) => `<button type="button" data-kind="${k}" aria-pressed="${k === kind}">${n}</button>`).join('')}</div><label class="p-l">Start from an example<select class="p-in" data-ex><option value="">Choose one</option>${list.map((x, i) => `<option value="${i}">${esc(x[0])}</option>`).join('')}</select></label><div class="p-two"><div>${area(kind === 'c' ? 'Your program' : 'Your HTML and CSS', code, 18)}${kind === 'c' ? `<label class="p-l">What the user types, with spaces between<input class="p-in" data-inp value="${esc(typeof st.inp === 'string' ? st.inp : '')}" autocomplete="off"></label><div class="btns"><button type="button" class="btn" data-run>Run</button></div>` : ''}</div><div>${kind === 'c' ? '<pre class="out"><b>Output</b>\nPress Run.</pre>' : '<iframe class="p-web tall" sandbox="" title="Your page"></iframe>'}</div></div><p class="soft">${kind === 'c' ? 'This small runner covers the C of your course, from printf to 2D arrays and strings. It works without the internet. For practical exams also practise in a real compiler.' : 'Scripts and links to other sites do not run here.'} Your work stays on this device.</p>`;
      const ed = box.querySelector('textarea'), f = box.querySelector('iframe'); indent(ed); if (f) frame(f, ed.value); ed.oninput = () => { st[kind] = ed.value; clearTimeout(wait); wait = setTimeout(() => { keep(); if (f) frame(f, ed.value); }, 300); };
    };
    box.onclick = e => { const k = e.target.closest('[data-kind]'); if (k) { kind = st.kind = k.dataset.kind; keep(); draw(); } if (e.target.closest('[data-run]')) { st.c = box.querySelector('textarea').value; st.inp = box.querySelector('[data-inp]').value; keep(); show(box.querySelector('.out'), MiniC.run(st.c, st.inp)); } };
    box.onchange = e => { if (e.target.matches('[data-ex]') && e.target.value !== '') { const x = ex[kind][+e.target.value]; st[kind] = x[1]; if (kind === 'c') st.inp = x[2] || ''; keep(); draw(); } }; draw();
  }
  window.CodeLab = { mount: lab, judge, same, parse, css, now: b => NOW.get(b), open: (code, inp = '') => { let st = {}; try { st = JSON.parse(localStorage.getItem('neb11.code')) || {}; } catch (e) { st = {}; } const c = /<[a-z!]/i.test(code) && !/#include/.test(code) ? 'web' : 'c'; st.kind = c; st[c] = code; if (c === 'c') st.inp = inp; try { localStorage.setItem('neb11.code', JSON.stringify(st)); } catch (e) { /* private window */ } } };
})();
