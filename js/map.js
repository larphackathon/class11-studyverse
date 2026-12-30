/* A branching mind map. Tap a bubble to open its branches and read what it means. Drag to move, use the buttons to zoom. */
(function () {
  'use strict';
  window.MindMap = (box, root, o = {}) => {
    let n = 0; const all = [], prep = (x, d, up, side) => { const q = { id: n++, x, d, up, side, open: d < (o.open || 1), kids: [] }; all.push(q); q.kids = (x.c || []).map((k, i) => prep(k, d + 1, q, d === 0 ? i % 5 : side)); return q; }, R = prep(root, 0, null, 0), math = o.math;
    box.innerHTML = `<div class="mm"><div class="mm-view" tabindex="-1"><div class="mm-in"><svg aria-hidden="true"></svg></div></div><div class="mm-tools"><button type="button" data-m="in" aria-label="Zoom in">+</button><button type="button" data-m="out" aria-label="Zoom out">−</button><button type="button" data-m="fit">Fit</button><button type="button" data-m="all">Open all</button></div><aside class="mm-info" aria-live="polite"></aside></div>`;
    const view = box.querySelector('.mm-view'), inn = box.querySelector('.mm-in'), svg = box.querySelector('svg'), info = box.querySelector('.mm-info'), small = box.clientWidth < 640;
    const GX = small ? 34 : 64, GY = small ? 10 : 12, WD = small ? [128, 180, 170, 170] : [180, 210, 220, 220]; let k = 1, px = 20, py = 0, sel = R, size = [0, 0];
    all.forEach(q => { const b = document.createElement('button'); b.type = 'button'; b.className = `mn d${Math.min(q.d, 3)} s${q.side}${q.x.y ? ' y-' + q.x.y : ''}`; b.dataset.n = q.id; b.style.maxWidth = WD[Math.min(q.d, 3)] + 'px'; b.innerHTML = `<span>${math(q.x.t)}</span>${q.kids.length ? `<i aria-hidden="true"></i>` : ''}`; inn.append(b); q.el = b; });
    const place = () => { inn.style.transform = `translate(${px}px,${py}px) scale(${k})`; };
    function layout() {
      const vis = new Set(); (function w(q) { vis.add(q); if (q.open) q.kids.forEach(w); })(R);
      all.forEach(q => { const on = vis.has(q); q.el.hidden = !on; if (q.kids.length) q.el.setAttribute('aria-expanded', q.open); q.el.classList.toggle('sel', q === sel); const c = q.el.querySelector('i'); if (c) c.textContent = q.open ? '−' : q.kids.length; });
      const cw = []; vis.forEach(q => { q.w = q.el.offsetWidth; q.h = q.el.offsetHeight; cw[q.d] = Math.max(cw[q.d] || 0, q.w); }); const X = [0]; cw.forEach((w, i) => { X[i + 1] = X[i] + w + GX; });
      let y = 0; (function pos(q) { q.px = X[q.d]; if (q.open && q.kids.length) { const a = y; q.kids.forEach(pos); const f = q.kids[0], l = q.kids[q.kids.length - 1]; q.py = (f.py + f.h / 2 + l.py + l.h / 2) / 2 - q.h / 2; y = Math.max(y, q.py + q.h + GY); if (q.py < a) { const s = a - q.py; (function mv(z) { z.py += s; if (z.open) z.kids.forEach(mv); })(q); y += s; } } else { q.py = y; y += q.h + GY; } })(R);
      size = [X[cw.length] - GX, y]; let p = ''; vis.forEach(q => { q.el.style.transform = `translate(${q.px}px,${q.py}px)`; if (q.up) { const u = q.up, a = u.px + u.w, b = u.py + u.h / 2, c = q.px, d = q.py + q.h / 2, m = (a + c) / 2; p += `<path class="s${q.side}" d="M${a} ${b}C${m} ${b} ${m} ${d} ${c} ${d}"/>`; } }); svg.setAttribute('width', size[0] + 10); svg.setAttribute('height', size[1] + 10); svg.innerHTML = p;
    }
    function fitAll() { /* task 204: keep a band at the top for the zoom buttons, so no bubble sits under them */ const tb = box.querySelector('.mm-tools'), top = 14, w = view.clientWidth, h = view.clientHeight, hh = h - top; k = Math.max(small ? .62 : .55, Math.min(1.15, (w - 40) / size[0], (hh - 20) / size[1])); px = size[0] * k < w ? (w - size[0] * k) / 2 : 20; py = size[1] * k < hh ? top + (hh - size[1] * k) / 2 : Math.min(top, h / 2 - (R.py + R.h / 2) * k); place(); }
    const zoom = f => { const w = view.clientWidth / 2, h = view.clientHeight / 2, z = Math.max(.35, Math.min(2, k * f)); px = w - (w - px) * z / k; py = h - (h - py) * z / k; k = z; place(); };
    function show(q) { const x = q.x; info.innerHTML = `${q.x.y ? `<p class="mm-y">${{ formula: 'Formula', key: 'Key idea', mistake: 'Mistake to avoid', tip: 'Tip', example: 'Example' }[q.x.y]}</p>` : ''}<h3>${math(x.t)}</h3><p>${o.term(x.d || '')}</p>${x.go ? `<a class="btn" href="${x.go}">${o.word || 'Learn this'}</a>` : q.up && q.up.x.go ? `<a class="btn quiet" href="${q.up.x.go}">Learn it in “${math(q.up.x.t)}”</a>` : ''}`; }
    function see(q) { const last = q.open && q.kids.length ? q.kids : [q], x1 = Math.max(...last.map(z => z.px + z.w)) * k + px, w = view.clientWidth, h = view.clientHeight; if (x1 > w - 16) px -= x1 - w + 16; if (q.px * k + px < 8) px = 8 - q.px * k; const y0 = q.py * k + py; if (y0 < 12) py += 12 - y0; else if (y0 + q.h * k > h - 60) py -= y0 + q.h * k - h + 60; place(); }
    let pan = null, moved = false;
    view.addEventListener('pointerdown', e => { pan = { x: e.clientX, y: e.clientY, px, py }; moved = false; });
    view.addEventListener('pointermove', e => { if (!pan) return; const dx = e.clientX - pan.x, dy = e.clientY - pan.y; if (!moved && Math.hypot(dx, dy) < 6) return; if (!moved) { moved = true; view.setPointerCapture(e.pointerId); view.classList.add('drag'); } px = pan.px + dx; py = pan.py + dy; place(); });
    ['pointerup', 'pointercancel'].forEach(t => view.addEventListener(t, () => { pan = null; view.classList.remove('drag'); }));
    view.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); zoom(e.deltaY < 0 ? 1.12 : .89); }, { passive: false });
    inn.addEventListener('click', e => { const b = e.target.closest('.mn'); if (!b || moved) return; const q = all[+b.dataset.n]; if (q.kids.length) q.open = q === sel || !q.open ? !q.open : q.open; sel = q; show(q); layout(); see(q); });
    view.addEventListener('scroll', () => { view.scrollLeft = view.scrollTop = 0; });
    inn.addEventListener('focusin', e => { const b = e.target.closest('.mn'); if (b && b.matches(':focus-visible')) see(all[+b.dataset.n]); });
    box.querySelector('.mm-tools').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; const a = b.dataset.m; if (a === 'in') zoom(1.2); else if (a === 'out') zoom(1 / 1.2); else if (a === 'fit') fitAll(); else { const op = all.some(q => q.kids.length && !q.open); all.forEach(q => { q.open = op || q.d === 0; }); b.textContent = op ? 'Close all' : 'Open all'; layout(); fitAll(); } });
    show(R); layout(); fitAll(); document.fonts.ready.then(() => { if (box.isConnected) { layout(); fitAll(); } });
  };
})();
