/* Google sign-in and progress sync (Firebase Auth + Firestore, one record per user: users/<uid>).
   Progress is split into small entries, each with the time it last changed, so two devices merge entry by entry and the newest wins.
   Running totals keep the larger number. My space, code lab programs and the open study session stay on the device. */
window.Sync = X => {
  const C = window.FIREBASE || {}, on = !!(C.apiKey && C.projectId) && /^https?:$/.test(location.protocol), V = '13.5.1', MKEY = 'neb11.sync', LOCAL = ['sp', 'bkAt', 'ss'];
  const SETS = ['days', 'saved', 'ssh', 'fs.days'], MAX = ['pts', 'fixed', 'mock', 'week'], PAIR = ['al', 'ta'];
  const obj = x => x && typeof x === 'object' && !Array.isArray(x), top = p => p.split('|')[0];
  const none = { touch() { }, reset() { }, box: () => '', click() { }, signedIn: () => false }; if (!on) return none;
  let fb = null, user = null, busy = false, again = false, timer = 0, state = '', dirty = false, authed = false;

  const readM = () => { let m = null; try { m = JSON.parse(localStorage.getItem(MKEY)); } catch (e) { } return obj(m) && obj(m.t) ? m : null; };
  const writeM = m => { try { localStorage.setItem(MKEY, JSON.stringify(m)); } catch (e) { /* storage full: the times are made again next visit */ } };
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) | 0; return h.toString(36) + s.length.toString(36); };
  /* S <-> { 'q|id': value, 'days|20813': 1, pts: 5 } */
  const flat = S => { const o = {}, put = (k, v) => {
    if (SETS.includes(k)) (Array.isArray(v) ? v : []).forEach(x => { o[k + '|' + JSON.stringify(x)] = 1; });
    else if (k === 'fs') { if (obj(v)) Object.keys(v).forEach(j => put('fs.' + j, v[j])); }
    else if (k !== 'plan' && obj(v)) Object.keys(v).forEach(j => { if (v[j] !== undefined) o[k + '|' + j] = v[j]; });
    else if (v) o[k] = v; };
    Object.keys(S).forEach(k => { if (!LOCAL.includes(k)) put(k, S[k]); }); return o; };
  const build = (E, S) => { const n = X.blank(); LOCAL.forEach(k => { if (k in S) n[k] = S[k]; });
    Object.keys(E).forEach(p => { if (E[p].length < 2) return; const k = top(p), r = p.slice(k.length + 1), v = E[p][1], at = k.startsWith('fs.') ? n.fs : n, j = k.replace('fs.', '');
      if (j === '__proto__' || r === '__proto__') return;
      if (p === k) at[j] = v; else if (SETS.includes(k)) { try { (at[j] = at[j] || []).push(JSON.parse(r)); } catch (e) { } } else (at[j] = at[j] || {})[r] = v; });
    n.days.sort((a, b) => a - b); n.fs.days.sort((a, b) => a - b); n.ssh.sort((a, b) => (a.at || a.d) - (b.at || b.d)); return X.fix(n); };

  /* finds what changed since last time and gives it the time now; returns every entry as [time, value], or [time] when deleted */
  const stamp = () => { const S = X.get(), f = flat(S), old = readM(), m = old || { t: {}, rs: 0, owner: '' }, now = Date.now(), base = old && !X.damaged ? now : Math.min(now, Math.max(1, ...S.days) * 864e5), E = {}, t = {};
    if (X.damaged) { m.t = {}; X.damaged = ''; }
    Object.keys(f).forEach(p => { const h = hash(JSON.stringify(f[p])), o = m.t[p]; t[p] = o && o[1] === h ? o : [base, h]; E[p] = [t[p][0], f[p]]; });
    Object.keys(m.t).forEach(p => { if (p in f) return; const o = m.t[p]; t[p] = o.length > 1 ? [now] : o; if (now - t[p][0] > 180 * 864e5) delete t[p]; else E[p] = t[p]; });
    m.t = t; writeM(m); return { E, m }; };
  const win = (p, a, b) => { if (!a) return b; if (!b) return a; const k = top(p), n = a[0] > b[0] ? a : b;
    if (a.length > 1 && b.length > 1) { const v = MAX.includes(k) ? x => +x[1] || 0 : PAIR.includes(k) ? x => (Array.isArray(x[1]) && x[1][0]) || 0 : null; if (v && v(a) !== v(b)) return [n[0], (v(a) > v(b) ? a : b)[1]]; }
    return n; };
  const merge = (L, lrs, R, rrs) => { const rs = Math.max(lrs, rrs), M = {}; let up = lrs > rrs, down = rrs > lrs; const same = (a, b) => !!a && !!b && a.length === b.length && JSON.stringify(a[1]) === JSON.stringify(b[1]);
    new Set([...Object.keys(L), ...Object.keys(R)]).forEach(p => { const a = L[p] && L[p][0] >= rs ? L[p] : null, b = R[p] && R[p][0] >= rs ? R[p] : null, w = win(p, a, b);
      if (w) M[p] = w; if (!w || !same(w, R[p]) || w[0] !== R[p][0]) up = true; if (!w ? L[p] && L[p].length > 1 : w.length > 1 ? !same(w, L[p]) : L[p] && L[p].length > 1) down = true; });
    return { M, rs, up, down }; };

  const pipe = async (b, S) => new Response(new Blob([b]).stream().pipeThrough(S)).arrayBuffer();
  const pack = async o => { const s = JSON.stringify(o); if (!window.CompressionStream) return { z: '', d: s }; const u = new Uint8Array(await pipe(s, new CompressionStream('gzip'))); let t = ''; for (let i = 0; i < u.length; i += 8192) t += String.fromCharCode(...u.subarray(i, i + 8192)); return { z: 'gzip', d: btoa(t) }; };
  const unpack = async r => { const s = r.z ? new TextDecoder().decode(await pipe(Uint8Array.from(atob(r.d), c => c.charCodeAt(0)), new DecompressionStream('gzip'))) : r.d, o = JSON.parse(s); if (!obj(o) || !obj(o.e)) throw Error('unreadable'); return o; };

  const load = () => fb || (fb = (async () => { const u = `https://www.gstatic.com/firebasejs/${V}/firebase-`, [a, au, fs] = await Promise.all(['app', 'auth', 'firestore-lite'].map(n => import(u + n + '.js')));
    const app = a.initializeApp(C), auth = au.getAuth(app), db = fs.getFirestore(app); auth.useDeviceLanguage(); au.onAuthStateChanged(auth, x => { authed = true; user = x; const m = readM(); if (m && !!m.in !== !!x) { m.in = !!x; writeM(m); } if (x) sync(); draw(); }); return { au, auth, fs, db }; })().catch(e => { fb = null; throw e; }));
  /* progress of another account on this device is put aside, never mixed in */
  const own = uid => { const m = readM(); if (!m || !m.owner || m.owner === uid) return; stamp();
    try { localStorage.setItem(MKEY + '.' + m.owner, JSON.stringify({ S: X.get(), m: readM() })); } catch (e) { throw Error('full'); }
    let p = null; try { p = JSON.parse(localStorage.getItem(MKEY + '.' + uid)); } catch (e) { }
    X.set(p && obj(p.S) ? X.fix(Object.assign(X.blank(), p.S)) : X.blank()); writeM(p && p.m ? p.m : { t: {}, rs: 0, owner: uid }); try { localStorage.removeItem(MKEY + '.' + uid); } catch (e) { } X.redraw(); };
  async function sync() {
    if (!user) return; if (busy) { again = true; return; } busy = true; clearTimeout(timer); const uid = user.uid;
    try { state = 'Saving…'; draw(); own(uid); const { fs, db } = await load(), ref = fs.doc(db, 'users', uid); dirty = false;
      /* first time this device meets the account: a "delete my progress" from before does not reach across */
      const local = r => { const { E, m } = stamp(); if (m.owner === uid) return [E, m.rs || 0]; Object.keys(E).forEach(p => { if (E[p].length < 2) delete E[p]; else if (E[p][0] < r.rs) E[p] = [r.rs, E[p][1]]; }); return [E, 0]; };
      const R = await fs.runTransaction(db, async t => { const s = await t.get(ref), r = s.exists() ? await unpack(s.data()) : { e: {}, rs: 0 }, [E, rs] = local(r), g = merge(E, rs, r.e, r.rs || 0);
        if (g.up || !s.exists()) { const b = await pack({ e: g.M, rs: g.rs }); if (b.d.length > 1e6) throw Error('big'); t.set(ref, { ...b, at: fs.serverTimestamp() }); } return { e: g.M, rs: g.rs }; });
      if (!user || user.uid !== uid) return;
      /* answers given while the network was busy are merged in once more before anything is replaced */
      const [E, rs] = local(R), g = merge(E, rs, R.e, R.rs), m = readM() || { t: {} }; if (g.up) again = true;
      if (g.down) { X.set(build(g.M, X.get())); }
      m.t = {}; Object.keys(g.M).forEach(p => { const e = g.M[p]; m.t[p] = e.length > 1 ? [e[0], hash(JSON.stringify(e[1]))] : [e[0]]; }); m.rs = g.rs; m.owner = uid; m.in = true; writeM(m);
      if (g.down) X.redraw(); state = 'Saved to your account at ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + '.';
    } catch (e) { dirty = true; console.warn('sync', e); state = e.message === 'big' ? 'Your progress is too large to save online.' : e.message === 'full' ? 'This device’s storage is full, so accounts could not be switched.' : navigator.onLine === false ? 'You are offline. It will be saved online when you are connected again.' : 'It could not be saved online just now. It is safe on this device and will be tried again.'; clearTimeout(timer); timer = setTimeout(sync, 60000); }
    finally { busy = false; draw(); if (again) { again = false; timer = setTimeout(sync, 1500); } }
  }
  const signedIn = () => !!user || (!authed && !!(readM() || {}).in);
  const inner = () => user ? `<p>Signed in as <b>${X.esc(user.email || user.displayName || 'your Google account')}</b>.</p><p class="soft">${state || 'Your progress is saved to your account.'}</p><div class="btns"><button type="button" class="btn quiet" data-act="acctOut">Sign out</button></div>`
    : `<p>Sign in with Google to keep the same progress on your phone and computer.</p>${state ? `<p class="soft">${state}</p>` : ''}<div class="btns"><button type="button" class="btn" data-act="acctIn">Sign in with Google</button></div>`;
  function draw() { const b = document.getElementById('acct-in'); if (b) b.innerHTML = inner(); }

  const flush = () => { if (dirty) { if (user) sync(); else { dirty = false; stamp(); } } };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); else if (user) sync(); });
  addEventListener('pagehide', flush); addEventListener('online', () => { if (user) sync(); });
  /* another tab saved: a hidden tab takes the new progress, so it cannot write old progress back */
  addEventListener('storage', e => { if (e.key === X.key && e.newValue && document.hidden) try { X.set(X.fix(Object.assign(X.blank(), JSON.parse(e.newValue))), 1); } catch (er) { } });
  if ((readM() || {}).in) setTimeout(() => load().catch(() => { state = 'You are offline.'; addEventListener('online', () => load().catch(() => { }), { once: true }); }), 1200);

  return { signedIn,
    touch() { dirty = true; if (busy) { again = true; return; } clearTimeout(timer); timer = setTimeout(flush, 1500); },
    reset() { const m = readM() || {}; writeM(signedIn() ? { t: {}, rs: Date.now(), owner: m.owner || '', in: true } : { t: {}, rs: 0, owner: '' }); },
    box() { load().catch(() => { }); return `<section class="cardbox acct" aria-live="polite"><h2>Your account</h2><div id="acct-in">${inner()}</div></section>`; },
    async click(out) {
      try { if (!out) { state = ''; const { au, auth } = await load(); await au.signInWithPopup(auth, new au.GoogleAuthProvider()); return; }
        state = 'Signing out…'; draw(); if (dirty || busy) await Promise.race([sync(), new Promise(r => setTimeout(r, 5000))]); const { au, auth } = await load(); await au.signOut(auth); clearTimeout(timer); state = 'Signed out. Your progress is still on this device.'; draw();
      } catch (e) { const c = e.code || ''; state = /popup-closed|cancelled/.test(c) ? '' : /popup-blocked/.test(c) ? 'The browser blocked the Google window. Allow pop-ups for this site and try again.' : 'Google could not be reached. Check your internet and try again.'; if (state) console.warn('sign-in', e); draw(); } } };
};
