/* Hands-on activities for topics that are about sorting, ordering, matching, choosing words or following code.
   sort  { bins: [..], items: [[text, bin number, why]] }       order { items: [first, second, ...] }
   match { pairs: [[left, right]] }                              gap   { text: 'An {right|wrong|wrong} word', why }
   trace { code: [lines], steps: [[line number, {variables}, output so far, what happened]] } */
(function () {
  'use strict';
  const shuffle = a => { a = a.map((x, i) => [x, i]); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const NAME = { sort: 'Sort', order: 'Put in order', match: 'Match', gap: 'Fill the gaps', trace: 'Follow the program' };
  const KIT = {
    sort(box, a, o, done) {
      const q = shuffle(a.items).map(x => x[0]); let right = 0, slips = 0;
      box.innerHTML = `<div class="p-now" aria-live="polite"></div><p class="p-say" aria-live="polite">Tap the group it belongs to.</p><div class="p-bins" style="--n:${a.bins.length}">${a.bins.map((b, i) => `<button type="button" data-b="${i}"><b>${o.math(b)}</b><span></span></button>`).join('')}</div>`;
      const now = box.querySelector('.p-now'), say = box.querySelector('.p-say');
      const show = () => { now.innerHTML = q.length ? `<strong>${o.math(q[0][0])}</strong><small>${right} of ${a.items.length} placed</small>` : `<strong>All placed</strong><small>${slips ? `${slips} ${slips === 1 ? 'slip' : 'slips'} on the way` : 'No slips at all'}</small>`; };
      box.onclick = e => {
        const b = e.target.closest('[data-b]'); if (!b || !q.length) return; const x = q.shift(), ok = +b.dataset.b === x[1];
        b.classList.remove('yes', 'no'); void b.offsetWidth; b.classList.add(ok ? 'yes' : 'no');
        if (ok) { right++; b.querySelector('span').insertAdjacentHTML('beforeend', `<em>${o.math(x[0])}</em>`); } else { slips++; q.push(x); }
        say.innerHTML = `<b>${ok ? 'Yes.' : 'No.'}</b> ${ok ? o.math(x[2] || '') : `“${o.math(x[0])}” belongs to <b>${o.math(a.bins[x[1]])}</b>. ${o.math(x[2] || '')} It will come back.`}`; say.className = 'p-say ' + (ok ? 'ok' : 'bad'); show(); if (!q.length) done();
      }; show();
    },
    order(box, a, o, done) {
      let next = 0; box.innerHTML = `<ol class="p-line"></ol><p class="p-say" aria-live="polite">Tap what comes first.</p><div class="p-pool">${shuffle(a.items).map(([x, i]) => `<button type="button" data-i="${i}">${o.math(x)}</button>`).join('')}</div>`;
      const say = box.querySelector('.p-say');
      box.onclick = e => {
        const b = e.target.closest('[data-i]'); if (!b) return; const same = a.items[+b.dataset.i] === a.items[next];
        if (same) { box.querySelector('.p-line').insertAdjacentHTML('beforeend', `<li>${o.math(a.items[next])}</li>`); b.remove(); next++; const end = next === a.items.length; say.className = 'p-say ok'; say.innerHTML = end ? `<b>Complete.</b> ${o.math(a.why || '')}` : '<b>Yes.</b> What comes next?'; if (end) done(); else box.querySelector('.p-pool button').focus({ preventScroll: true }); }
        else { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); say.className = 'p-say bad'; say.innerHTML = '<b>Not yet.</b> Something else comes before this.'; }
      };
    },
    match(box, a, o, done) {
      let sel = null, left = a.pairs.length; const col = k => shuffle(a.pairs.map(p => p[k])).map(([x, i]) => `<button type="button" data-k="${k}" data-i="${i}" aria-pressed="false">${o.math(x)}</button>`).join('');
      box.innerHTML = `<p class="p-say" aria-live="polite">Tap one on the left, then its partner on the right.</p><div class="p-match"><div>${col(0)}</div><div>${col(1)}</div></div>`;
      const say = box.querySelector('.p-say');
      box.onclick = e => {
        const b = e.target.closest('[data-k]'); if (!b || b.disabled) return;
        if (!sel || sel.dataset.k === b.dataset.k) { if (sel) sel.setAttribute('aria-pressed', 'false'); sel = b; b.setAttribute('aria-pressed', 'true'); return; }
        const p = a.pairs, l = sel.dataset.k === '0' ? sel : b, r = l === sel ? b : sel, ok = p[+l.dataset.i][1] === p[+r.dataset.i][1]; sel.setAttribute('aria-pressed', 'false'); sel = null;
        if (ok) { const n = a.pairs.length - left + 1; [l, r].forEach(x => { x.disabled = true; x.classList.add('got'); x.dataset.n = n; }); left--; say.className = 'p-say ok'; say.innerHTML = left ? '<b>Yes.</b> Find the next pair.' : `<b>All matched.</b> ${o.math(a.why || '')}`; if (!left) done(); }
        else { [l, r].forEach(x => { x.classList.remove('no'); void x.offsetWidth; x.classList.add('no'); }); say.className = 'p-say bad'; say.innerHTML = '<b>These two do not match.</b> Try again.'; }
      };
    },
    gap(box, a, o, done) {
      let n = 0; const key = [], html = a.text.replace(/\{([^{}]*\|[^{}]*)\}/g, (_, s) => { const w = s.split('|'); key.push(w[0]); return `<select data-g="${n++}" aria-label="Gap ${n}"><option value="">choose</option>${shuffle(w).map(([x]) => `<option>${esc(x)}</option>`).join('')}</select>`; });
      box.innerHTML = `<div class="p-text"${/[\u0900-\u097f]/.test(a.text) ? ' lang="ne"' : ''}>${html}</div><button type="button" class="btn" data-c>Check</button><p class="p-say" aria-live="polite"></p>`;
      const say = box.querySelector('.p-say'); let won = false;
      box.onclick = e => {
        if (!e.target.closest('[data-c]')) return; const s = [...box.querySelectorAll('select')]; let ok = 0, empty = 0;
        s.forEach((x, i) => { const y = x.value === key[i]; x.className = !x.value ? '' : y ? 'yes' : 'no'; if (y) ok++; if (!x.value) empty++; });
        say.className = 'p-say ' + (ok === key.length ? 'ok' : 'bad'); say.innerHTML = ok === key.length ? `<b>All ${key.length} correct.</b> ${o.math(a.why || '')}` : `<b>${ok} of ${key.length} correct.</b> ${empty ? `${empty} still empty.` : 'Change the red ones and check again.'}`;
        if (ok === key.length && !won) { won = true; done(); }
      };
      box.onchange = e => { if (e.target.matches('select')) e.target.className = ''; };
    },
    trace(box, a, o, done) {
      let k = 0, won = false; const names = [...new Set(a.steps.flatMap(s => Object.keys(s[1])))];
      box.innerHTML = `<div class="p-trace"><ol class="p-code">${a.code.map(l => `<li><code>${esc(l) || ' '}</code></li>`).join('')}</ol><div><table><thead><tr>${names.map(x => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody><tr></tr></tbody></table><pre class="out"></pre><p class="p-say" aria-live="polite"></p></div></div><div class="btns"><button type="button" class="btn" data-m="1">Run next line</button><button type="button" class="btn quiet" data-m="-1">Go back</button></div>`;
      const draw = () => {
        const s = a.steps[k], prev = k ? a.steps[k - 1][1] : {}; box.querySelectorAll('.p-code li').forEach((l, i) => l.classList.toggle('on', i + 1 === s[0]));
        box.querySelector('tbody tr').innerHTML = names.map(x => `<td class="${x in s[1] && s[1][x] !== prev[x] ? 'new' : ''}">${x in s[1] ? esc(s[1][x]) : '–'}</td>`).join(''); box.querySelector('.out').innerHTML = `<b>Output</b>\n${esc(s[2])}`;
        box.querySelector('.p-say').innerHTML = `<b>Step ${k + 1} of ${a.steps.length}.</b> ${o.math(s[3])}`; box.querySelector('[data-m="-1"]').disabled = !k; const end = k === a.steps.length - 1, f = box.querySelector('[data-m="1"]'); f.disabled = end; f.textContent = end ? 'Program finished' : 'Run next line'; if (end && !won) { won = true; done(); }
      };
      box.onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; k = Math.max(0, Math.min(a.steps.length - 1, k + +b.dataset.m)); draw(); }; draw();
    }
  };
  function mount(box, acts, o) {
    box.innerHTML = acts.map((a, i) => `<section class="play" data-a="${i}"><header><h3>${o.math(a.h)}</h3><span class="p-kind">${NAME[a.t]}</span></header>${a.p ? `<p>${o.term(a.p)}</p>` : ''}<div class="p-box"></div><button type="button" class="btn quiet" data-again hidden>Play again</button></section>`).join('');
    acts.forEach((a, i) => {
      const s = box.querySelector(`[data-a="${i}"]`), b = s.querySelector('.p-box'), again = s.querySelector('[data-again]');
      const go = () => { again.hidden = true; KIT[a.t](b, a, o, () => { s.classList.add('won'); again.hidden = false; if (o.onDone) o.onDone(i); }); };
      if ((o.done || [])[i]) s.classList.add('won'); again.onclick = go; go();
    });
  }
  window.Play = { mount, kit: KIT, names: NAME };
})();
