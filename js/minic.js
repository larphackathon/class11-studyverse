/* A small C runner for beginners' programs, written for this site. It works without the internet.
   MiniC.run(code, input) gives { out, err, line }. It covers what the Grade 11 course uses: int, long, short, char, float, double,
   1D and 2D arrays, strings, if, switch, while, do-while, for, functions, printf, scanf, and the usual string and maths functions. */
(function () {
  'use strict';
  class CErr extends Error { constructor(m, line) { super(m); this.line = line; } }
  const TYPES = ['int', 'float', 'char', 'double', 'long', 'short', 'unsigned', 'signed', 'void', 'const', 'static', 'register'], KEY = new Set([...TYPES, 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'default', 'return', 'sizeof', 'struct', 'goto']);
  const ESC = { n: '\n', t: '\t', '0': '\0', '\\': '\\', "'": "'", '"': '"', a: '', r: '', b: '\b' };
  const OPS = ['<<=', '>>=', '==', '!=', '<=', '>=', '&&', '||', '++', '--', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<', '>>', '+', '-', '*', '/', '%', '<', '>', '=', '!', '&', '|', '^', '~', '?', ':', ';', ',', '(', ')', '{', '}', '[', ']'];

  function lex(src) {
    const T = [], defs = {}, inc = []; let i = 0, line = 1;
    while (i < src.length) {
      const c = src[i];
      if (c === '\n') { line++; i++; continue; } if (/\s/.test(c)) { i++; continue; }
      if (src.startsWith('//', i)) { while (i < src.length && src[i] !== '\n') i++; continue; }
      if (src.startsWith('/*', i)) { const e = src.indexOf('*/', i + 2); if (e < 0) throw new CErr('This comment is opened with /* but never closed with */.', line); for (; i < e + 2; i++) if (src[i] === '\n') line++; continue; }
      if (c === '#') { let e = src.indexOf('\n', i); if (e < 0) e = src.length; const s = src.slice(i, e).replace(/\/\/.*|\/\*.*?\*\//g, '').trim(); let m; if ((m = /^#\s*include\s*[<"]\s*([\w.]+)\s*[>"]$/.exec(s))) inc.push(m[1]); else if ((m = /^#\s*define\s+(\w+)\s+(.+)$/.exec(s))) defs[m[1]] = lex(m[2]).T.filter(t => t.k !== 'end').map(t => ({ ...t, line })); else throw new CErr(/include/.test(s) ? 'Write it as #include <stdio.h>, with the angle brackets.' : `This line is not understood: ${s}`, line); i = e; continue; }
      if (/[A-Za-z_]/.test(c)) { let j = i; while (/\w/.test(src[j] || '')) j++; const w = src.slice(i, j); if (defs[w]) T.push(...defs[w].map(t => ({ ...t, line }))); else T.push({ k: KEY.has(w) ? 'key' : 'id', v: w, line }); i = j; continue; }
      if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1] || ''))) { const m = /^(0[xX][0-9a-fA-F]+|\d*\.?\d*(?:[eE][+-]?\d+)?)([uUlLfF]*)/.exec(src.slice(i)); const s = m[1]; if (/[A-Za-z_]/.test(src[i + m[0].length] || '')) throw new CErr('A name cannot begin with a digit.', line); const oct = /^0[0-7]+$/.test(s); T.push({ k: 'num', v: oct ? parseInt(s, 8) : Number(s), t: /[.eE]/.test(s) && !/^0x/i.test(s) ? 'double' : 'int', line }); i += m[0].length; continue; }
      if (c === '"') { let s = '', j = i + 1; for (; src[j] !== '"'; j++) { if (j >= src.length || src[j] === '\n') throw new CErr('A closing double quote " is missing.', line); if (src[j] === '\\') { j++; s += ESC[src[j]] ?? src[j]; } else s += src[j]; } const p = T[T.length - 1]; if (p && p.k === 'str') p.v += s; else T.push({ k: 'str', v: s, line }); i = j + 1; continue; }
      if (c === "'") { let j = i + 1, s; if (src[j] === '\\') { s = ESC[src[j + 1]] ?? src[j + 1]; j += 2; } else s = src[j++]; if (src[j] !== "'") throw new CErr("Single quotes hold one character only, such as 'A'. Use double quotes for a word.", line); T.push({ k: 'num', v: s.charCodeAt(0), t: 'int', ch: 1, line }); i = j + 1; continue; }
      if (/[“”‘’]/.test(c)) throw new CErr('Use straight quotes " and \' in a program, not curly ones.', line);
      const o = OPS.find(q => src.startsWith(q, i)); if (!o) throw new CErr(`The character ${c} has no meaning here.`, line); T.push({ k: 'op', v: o, line }); i += o.length;
    }
    T.push({ k: 'end', v: 'the end of the program', line }); return { T, inc };
  }

  function parse(src) {
    const { T, inc } = lex(src); let p = 0; const funcs = {}, globals = [];
    const peek = (n = 0) => T[Math.min(p + n, T.length - 1)], is = (v, n = 0) => peek(n).v === v && (peek(n).k === 'op' || peek(n).k === 'key'), isT = (n = 0) => peek(n).k === 'key' && TYPES.includes(peek(n).v);
    const next = () => T[p++], eat = v => is(v) ? next() : null, show = t => t.k === 'str' ? `"${t.v.slice(0, 12).replace(/\n/g, '\\n')}"` : t.v;
    const need = (v, why) => { if (is(v)) return next(); const t = peek(), b = T[Math.max(0, p - 1)]; if (v === ';') throw new CErr(`A semicolon ; is missing${t.line > b.line || t.k === 'end' ? ' at the end of this line' : ` before ${show(t)}`}.`, b.line); throw new CErr(`Expected ${v} ${why || ''} but found ${show(t)}.`.replace('  ', ' '), v === ')' || v === '}' ? b.line : t.line); };
    const type = () => { const w = []; const ln = peek().line; while (isT()) w.push(next().v); const s = w.filter(x => !['const', 'static', 'register', 'signed', 'unsigned'].includes(x)); if (!w.length) throw new CErr(`Expected a type such as int, but found ${show(peek())}.`, ln); return { t: s.includes('void') ? 'void' : s.includes('double') ? 'double' : s.includes('float') ? 'float' : s.includes('char') ? 'char' : 'int', c: w.includes('const'), u: w.includes('unsigned') }; };
    const name = () => { const t = next(); if (t.k === 'key') throw new CErr(`${t.v} is a keyword, so it cannot be used as a name.`, t.line); if (t.k !== 'id') throw new CErr(`Expected a name but found ${show(t)}.`, t.line); return t; };
    /* ---- expressions ---- */
    const BIN = [['||'], ['&&'], ['|'], ['^'], ['&'], ['==', '!='], ['<', '>', '<=', '>='], ['<<', '>>'], ['+', '-'], ['*', '/', '%']];
    const bin = l => { if (l === BIN.length) return unary(); let a = bin(l + 1); while (peek().k === 'op' && BIN[l].includes(peek().v)) { const o = next(); a = { k: 'bin', o: o.v, a, b: bin(l + 1), line: o.line }; } return a; };
    const cond = () => { const a = bin(0); if (!is('?')) return a; const q = next(), b = assign(); need(':', 'of the conditional operator'); return { k: 'cond', a, b, c: cond(), line: q.line }; };
    const assign = () => { const a = cond(); if (peek().k === 'op' && /^(=|[-+*/%&|^]=|<<=|>>=)$/.test(peek().v)) { const o = next(); if (!['var', 'idx'].includes(a.k)) throw new CErr('The left side of = must be a variable.', o.line); return { k: 'set', o: o.v, a, b: assign(), line: o.line }; } return a; };
    const expr = () => { let a = assign(); while (is(',')) { const o = next(); a = { k: 'seq', a, b: assign(), line: o.line }; } return a; };
    const unary = () => {
      const t = peek();
      if (t.k === 'op' && ['-', '+', '!', '~'].includes(t.v)) { next(); return { k: 'un', o: t.v, a: unary(), line: t.line }; }
      if (is('++') || is('--')) { next(); const a = unary(); if (!['var', 'idx'].includes(a.k)) throw new CErr(`${t.v} needs a variable.`, t.line); return { k: 'pre', o: t.v[0], a, line: t.line }; }
      if (is('&')) { next(); return { k: 'addr', a: unary(), line: t.line }; }
      if (is('*')) throw new CErr('Pointers are not part of this runner. They come in Grade 12.', t.line);
      if (is('sizeof')) { next(); need('('); let r; if (isT()) r = { k: 'size', t: type().t }; else r = { k: 'size', a: expr() }; need(')'); return { ...r, line: t.line }; }
      if (is('(') && isT(1)) { next(); const ty = type(); need(')'); return { k: 'cast', t: ty.t, a: unary(), line: t.line }; }
      return post();
    };
    const post = () => { let a = prim(); for (;;) { const t = peek(); if (is('[')) { next(); const i = expr(); need(']'); if (a.k === 'var') a = { k: 'idx', n: a.n, i: [i], line: t.line }; else if (a.k === 'idx') a = { ...a, i: [...a.i, i] }; else throw new CErr('Only an array can have [ ] after it.', t.line); } else if (is('++') || is('--')) { next(); if (!['var', 'idx'].includes(a.k)) throw new CErr(`${t.v} needs a variable.`, t.line); a = { k: 'post', o: t.v[0], a, line: t.line }; } else return a; } };
    const prim = () => {
      const t = next();
      if (t.k === 'num') return { k: 'num', v: t.v, t: t.t, line: t.line }; if (t.k === 'str') return { k: 'str', v: t.v, line: t.line };
      if (t.k === 'id') { if (!is('(')) return { k: 'var', n: t.v, line: t.line }; next(); const a = []; if (!is(')')) do a.push(assign()); while (eat(',')); need(')', `to close ${t.v}(`); return { k: 'call', n: t.v, a, line: t.line }; }
      if (t.v === '(' && t.k === 'op') { const e = expr(); need(')'); return e; }
      throw new CErr(t.k === 'end' ? 'The program ends too early.' : `${show(t)} cannot be used here.`, t.line);
    };
    /* ---- declarations and statements ---- */
    const init = () => { if (!is('{')) return assign(); next(); const a = []; while (!is('}')) { a.push(init()); if (!eat(',')) break; } need('}'); return { k: 'list', a }; };
    const decl = () => { const ty = type(), out = []; do { if (is('*')) throw new CErr('Pointers are not part of this runner. They come in Grade 12.', peek().line); const n = name(), d = []; while (eat('[')) { d.push(is(']') ? null : expr()); need(']'); } let e = null; if (eat('=')) e = init(); out.push({ n: n.v, ...ty, d, e, line: n.line }); } while (eat(',')); need(';'); return { k: 'decl', a: out, line: out[0].line }; };
    const paren = w => { need('(', `after ${w}`); const e = expr(); need(')', `to close the condition of ${w}`); return e; };
    const stat = () => {
      const t = peek();
      if (isT()) return decl(); if (is('{')) return block(); if (eat(';')) return { k: 'nop', line: t.line };
      if (eat('if')) { const c = paren('if'); const a = stat(); if (is('else')) { next(); return { k: 'if', c, a, b: stat(), line: t.line }; } return { k: 'if', c, a, line: t.line }; }
      if (is('else')) throw new CErr('else has no if before it. Check for a semicolon after if ( ) or a missing { }.', t.line);
      if (eat('while')) { const c = paren('while'); return { k: 'while', c, a: stat(), line: t.line }; }
      if (eat('do')) { const a = stat(); if (!is('while')) throw new CErr('do { } must be followed by while (condition);', peek().line); next(); const c = paren('while'); need(';'); return { k: 'do', c, a, line: t.line }; }
      if (eat('for')) { need('(', 'after for'); const a = is(';') ? (next(), null) : isT() ? decl() : (() => { const e = expr(); need(';'); return { k: 'ex', e, line: t.line }; })(); const c = is(';') ? null : expr(); need(';'); const s = is(')') ? null : expr(); need(')', 'to close for ('); return { k: 'for', a, c, s, b: stat(), line: t.line }; }
      if (eat('switch')) { const c = paren('switch'); need('{', 'after switch ( )'); const a = []; while (!is('}')) { const q = peek(); if (eat('case')) { const v = cond(); need(':', 'after case'); a.push({ k: 'case', v }); } else if (eat('default')) { need(':', 'after default'); a.push({ k: 'case', v: null }); } else if (q.k === 'end') throw new CErr('A closing brace } of switch is missing.', t.line); else a.push(stat()); } next(); return { k: 'switch', c, a, line: t.line }; }
      if (eat('break')) { need(';'); return { k: 'break', line: t.line }; } if (eat('continue')) { need(';'); return { k: 'continue', line: t.line }; }
      if (eat('return')) { const e = is(';') ? null : expr(); need(';'); return { k: 'return', e, line: t.line }; }
      if (is('goto') || is('struct')) throw new CErr(`${t.v} is not part of this runner.`, t.line);
      const e = expr(); need(';'); return { k: 'ex', e, line: t.line };
    };
    const block = () => { const b = need('{'), a = []; while (!is('}')) { if (peek().k === 'end') throw new CErr('A closing brace } is missing for this opening brace {.', b.line); a.push(stat()); } next(); return { k: 'block', a, line: b.line }; };
    while (peek().k !== 'end') {
      const s = p, ln = peek().line; if (!isT()) { if (peek().k === 'id' && is('(', 1)) { if (peek().v !== 'main') throw new CErr(`${peek().v}( ) is written outside main( ). Put it between the braces.`, ln); } else throw new CErr(is('}') ? 'There is one closing brace } too many.' : `${show(peek())} cannot stand outside a function.`, ln); }
      const ty = isT() ? type() : { t: 'int' };
      if (peek().k === 'id' && is('(', 1)) {
        const n = next(); next(); const ps = []; if (!is(')')) { if (is('void') && is(')', 1)) next(); else do { const t = type(); if (is(',') || is(')')) { ps.push({ ...t, n: '', d: [] }); continue; } const q = name(), d = []; while (eat('[')) { d.push(is(']') ? null : expr()); need(']'); } ps.push({ ...t, n: q.v, d }); } while (eat(',')); } need(')');
        if (eat(';')) { funcs[n.v] = funcs[n.v] || { proto: 1 }; continue; } if (!is('{')) throw new CErr(`The body of ${n.v}( ) must begin with {.`, peek().line); funcs[n.v] = { t: ty.t, ps, b: block(), line: n.line };
      } else { p = s; globals.push(decl()); }
    }
    if (!funcs.main || funcs.main.proto) throw new CErr('There is no main( ). Every C program starts there.', 1);
    return { funcs, globals, inc };
  }

  const isF = t => t === 'float' || t === 'double', SIZE = { int: 4, float: 4, char: 1, double: 8, void: 1 };
  const conv = (t, v) => t === 'int' ? Math.trunc(v) | 0 : t === 'char' ? (Math.trunc(v) << 24) >> 24 : t === 'float' ? Math.fround(v) : v;
  const str = (a, o = 0) => { let s = ''; for (let i = o; i < a.v.length && a.v[i]; i++) s += String.fromCharCode(a.v[i] & 255); return s; };
  const HEAD = { printf: 'stdio.h', scanf: 'stdio.h', puts: 'stdio.h', gets: 'stdio.h', getchar: 'stdio.h', putchar: 'stdio.h', strlen: 'string.h', strcpy: 'string.h', strcat: 'string.h', strcmp: 'string.h', strrev: 'string.h', strlwr: 'string.h', strupr: 'string.h', sqrt: 'math.h', cbrt: 'math.h', pow: 'math.h', fabs: 'math.h', ceil: 'math.h', floor: 'math.h', sin: 'math.h', cos: 'math.h', toupper: 'ctype.h', tolower: 'ctype.h' };

  function run(src, input = '', limit = 400000) {
    let out = '', inp = String(input), steps = 0, line = 1, notes = [];
    const BRK = { b: 1 }, CNT = { c: 1 }; const err = (m, l) => { throw new CErr(m, l || line); };
    try {
      const prog = parse(src), G = new Map(); let depth = 0;
      const tick = () => { if (++steps > limit) err('The program does not stop. Check that the loop condition becomes false.'); if (out.length > 20000) err('The program prints without end. Check the loop condition.'); };
      const find = (sc, n) => { for (let s = sc; s; s = s.up) if (s.m.has(n)) return s.m.get(n); if (G.has(n)) return G.get(n); err(n in HEAD || prog.funcs[n] ? `${n} is a function. Write ( ) after it.` : `${n} is not declared. Write its type first, such as int ${n};`); };
      const num = (sc, e) => { const r = ev(sc, e); if (r.t === 'str' || r.t === 'arr') err('A whole array or string cannot be used in a calculation. Use string functions, or one element.'); if (r.t === 'void') err('This function gives back no value.'); return r; };
      const place = (sc, e) => {
        const x = find(sc, e.n); if (e.k === 'var') { if (x.d) err(`${e.n} is an array. Choose one element, such as ${e.n}[0]${x.t === 'char' ? ', or use strcpy for a string' : ''}.`); return { x, g: () => x.v, s: v => { x.v = v; }, t: x.t }; }
        if (!x.d) err(`${e.n} is not an array, so it cannot have [ ].`); if (e.i.length !== x.d.length) err(`${e.n} needs ${x.d.length} index ${x.d.length === 1 ? 'number' : 'numbers'}.`);
        let o = 0; e.i.forEach((q, k) => { const i = num(sc, q).v; if (i < 0 || i >= x.d[k] || i % 1) err(`Index ${i} is outside the array ${e.n}. It goes from 0 to ${x.d[k] - 1}.`); o = o * x.d[k] + i; }); return { x, g: () => x.v[o], s: v => { x.v[o] = v; }, t: x.t };
      };
      const load = (q, n) => { const v = q.g(); if (v === undefined) err(`${n} is used before it has a value.`); return { t: q.t === 'char' ? 'int' : q.t, v, ch: q.t === 'char' }; };
      const store = (q, v, n) => { if (q.x.c) err(`${n} is a constant and cannot change.`); const w = conv(q.t, v); q.s(w); return { t: q.t, v: w }; };
      const arith = (o, a, b) => {
        if (['&&', '||'].includes(o)) return 0; const fl = isF(a.t) || isF(b.t), T = fl ? 'double' : 'int', x = a.v, y = b.v; let r;
        switch (o) {
          case '+': r = x + y; break; case '-': r = x - y; break; case '*': r = fl ? x * y : Math.imul(x, y); break;
          case '/': if (!y && !fl) err('A whole number is divided by zero.'); r = fl ? x / y : Math.trunc(x / y); break;
          case '%': if (fl) err('% works only with whole numbers.'); if (!y) err('A whole number is divided by zero.'); r = x % y; break;
          case '==': return { t: 'int', v: +(x === y) }; case '!=': return { t: 'int', v: +(x !== y) }; case '<': return { t: 'int', v: +(x < y) }; case '>': return { t: 'int', v: +(x > y) }; case '<=': return { t: 'int', v: +(x <= y) }; case '>=': return { t: 'int', v: +(x >= y) };
          case '&': r = x & y; break; case '|': r = x | y; break; case '^': r = x ^ y; break; case '<<': r = x << y; break; case '>>': r = x >> y; break;
        }
        return { t: T, v: T === 'int' ? r | 0 : r + 0 };
      };
      const pad = (s, w, fl) => { w = +w || 0; if (s.length >= w) return s; return fl.includes('-') ? s.padEnd(w) : fl.includes('0') && /^[-+]?[\d.]/.test(s) ? (/^[-+]/.test(s) ? s[0] + s.slice(1).padStart(w - 1, '0') : s.padStart(w, '0')) : s.padStart(w); };
      const exp = (v, p) => v.toExponential(p).replace(/e([+-])(\d)$/, 'e$10$2');
      const format = (s, args) => { let i = 0; const r = s.replace(/%([-+0 #]*)(\d+|\*)?(?:\.(\d+))?(hh|h|ll|l|L)?([a-zA-Z%])/g, (m, fl, w, pr, ln, c) => {
        if (c === '%') return '%'; if (w === '*') w = args[i++].v; if (i >= args.length) err(`printf has the specifier ${m}, but no value for it.`); const a = args[i++]; let o;
        if (c === 's') { if (a.t !== 'str') err('%s needs a string.'); o = pr === undefined ? a.v : a.v.slice(0, +pr); return pad(o, w, fl.replace('0', '')); } if (a.t === 'str') err(`${m} needs a number, but a string is given. Use %s.`);
        if ('diuxXoc'.includes(c)) { if (isF(a.t)) err(`${m} is for whole numbers, but the value is a decimal (${a.t}). Use %f.`); const v = a.v; o = c === 'c' ? String.fromCharCode(v & 255) : c === 'x' ? (v >>> 0).toString(16) : c === 'X' ? (v >>> 0).toString(16).toUpperCase() : c === 'o' ? (v >>> 0).toString(8) : c === 'u' ? String(v >>> 0) : String(v); if (c === 'c') return pad(o, w, fl.replace('0', '')); if (fl.includes('+') && v >= 0 && 'di'.includes(c)) o = '+' + o; return pad(o, w, fl); }
        if ('feEgG'.includes(c)) { if (!isF(a.t)) err(`${m} is for decimals, but the value is a whole number. Use %d, or a cast such as (float).`); const p = pr === undefined ? 6 : +pr; o = !Number.isFinite(a.v) ? (a.v !== a.v ? 'nan' : a.v < 0 ? '-inf' : 'inf') : c === 'f' ? a.v.toFixed(p) : c.toLowerCase() === 'e' ? exp(a.v, p) : String(+a.v.toPrecision(p || 1)); if (fl.includes('+') && a.v >= 0) o = '+' + o; return pad(o, w, fl); } err(`${m} is not a known specifier.`); }); return r; };
      const arr = (sc, e, fn) => { if (e && e.k === 'str') return null;
        /* one row of a 2D char array, such as name[i] in char name[5][20], is itself a string */
        if (e && e.k === 'idx' && e.i.length === 1) { const x = find(sc, e.n); if (x.d && x.t === 'char' && x.d.length === 2) { const r = num(sc, e.i[0]).v; if (r < 0 || r >= x.d[0]) err(`${e.n}[${r}] is outside the array. It has rows 0 to ${x.d[0] - 1}.`); const off = r * x.d[1]; return { t: 'char', c: x.c, d: [x.d[1]], v: new Proxy(x.v, { get: (o, k) => typeof k === 'string' && /^\d+$/.test(k) ? o[off + +k] : o[k], set: (o, k, val) => { o[off + +k] = val; return true; } }) }; } }
        if (!e || e.k !== 'var') err(`${fn} needs the name of a string.`); const x = find(sc, e.n); if (!x.d || x.t !== 'char') err(`${fn} needs a string, and ${e.n} is not one.`); return x; };
      const text = (sc, e, fn) => { const r = ev(sc, e); if (r.t !== 'str') err(`${fn} needs a string.`); return r.v; };
      const write = (x, s, n) => { if (x.c) err('A constant cannot change.'); const size = x.d[x.d.length - 1]; if (s.length >= size) err(`The string does not fit. It needs ${s.length + 1} places with the end mark \\0, but there are ${size}.`); for (let i = 0; i < s.length; i++) x.v[i] = s.charCodeAt(i); x.v[s.length] = 0; return { t: 'str', v: s }; };
      const LIB = {
        printf: (sc, a) => { const s = text(sc, a[0], 'printf'), r = format(s, a.slice(1).map(q => ev(sc, q))); out += r; return { t: 'int', v: r.length }; },
        puts: (sc, a) => { out += text(sc, a[0], 'puts') + '\n'; return { t: 'int', v: 0 }; }, putchar: (sc, a) => { const v = num(sc, a[0]).v; out += String.fromCharCode(v); return { t: 'int', v }; },
        getchar: () => { const v = inp.length ? inp.charCodeAt(0) : -1; inp = inp.slice(1); return { t: 'int', v }; }, getch: () => ({ t: 'int', v: 0 }), clrscr: () => { out = ''; return { t: 'void' }; },
        gets: (sc, a) => { const x = arr(sc, a[0], 'gets'); if (!inp.length) err('The program asks for input. Type it in the input box.'); const i = inp.indexOf('\n'), s = i < 0 ? inp : inp.slice(0, i); inp = i < 0 ? '' : inp.slice(i + 1); return write(x, s); },
        scanf: (sc, a) => { const s = text(sc, a[0], 'scanf'); let k = 1, n = 0; for (const m of s.matchAll(/%(\d*)(l|h)?([a-zA-Z])|\[\^/g)) { const e = a[k++], c = m[3]; if (!e) err(`scanf has ${m[0]}, but no variable for it.`); if (c === 's') { const x = e.k === 'addr' ? arr(sc, e.a, 'scanf') : arr(sc, e, 'scanf'); inp = inp.replace(/^\s+/, ''); const w = /^\S+/.exec(inp); if (!w) err('The program asks for input. Type it in the input box.'); inp = inp.slice(w[0].length); write(x, w[0]); n++; continue; } if (e.k !== 'addr') err(`Write & before the variable in scanf, such as &${e.n || 'x'}.`); const q = place(sc, e.a); if (c === 'c') { if (/\s%$|\s%\d*c$/.test(s.slice(0, m.index) + '%') || /\s$/.test(s.slice(0, m.index))) inp = inp.replace(/^\s+/, ''); if (!inp.length) err('The program asks for input. Type it in the input box.'); store(q, inp.charCodeAt(0), e.a.n); inp = inp.slice(1); n++; continue; } if (('di'.includes(c) && isF(q.t)) || ('f'.includes(c) && !isF(q.t))) err(`${m[0]} does not fit the type of ${e.a.n}, which is ${q.t}.`); if (c === 'f' && q.t === 'double' && m[2] !== 'l') err(`Use %lf in scanf for the double ${e.a.n}.`); inp = inp.replace(/^\s+/, ''); const w = ('di'.includes(c) ? /^[-+]?\d+/ : /^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?/).exec(inp); if (!w) err(inp ? `The input “${inp.split(/\s/)[0]}” is not a number.` : 'The program asks for more input. Type it in the input box.'); inp = inp.slice(w[0].length); store(q, Number(w[0]), e.a.n); n++; } return { t: 'int', v: n }; },
        strlen: (sc, a) => ({ t: 'int', v: text(sc, a[0], 'strlen').length }), strcmp: (sc, a) => { const x = text(sc, a[0], 'strcmp'), y = text(sc, a[1], 'strcmp'); let i = 0; while (i < x.length && x[i] === y[i]) i++; return { t: 'int', v: (x.charCodeAt(i) || 0) - (y.charCodeAt(i) || 0) }; },
        strcpy: (sc, a) => write(arr(sc, a[0], 'strcpy') || err('strcpy needs the name of an array first.'), text(sc, a[1], 'strcpy')), strcat: (sc, a) => { const x = arr(sc, a[0], 'strcat') || err('strcat needs the name of an array first.'); return write(x, str(x) + text(sc, a[1], 'strcat')); },
        strrev: (sc, a) => { const x = arr(sc, a[0], 'strrev') || err('strrev needs the name of an array.'); return write(x, [...str(x)].reverse().join('')); }, strlwr: (sc, a) => { const x = arr(sc, a[0], 'strlwr') || err('strlwr needs the name of an array.'); return write(x, str(x).toLowerCase()); }, strupr: (sc, a) => { const x = arr(sc, a[0], 'strupr') || err('strupr needs the name of an array.'); return write(x, str(x).toUpperCase()); },
        pow: (sc, a) => ({ t: 'double', v: num(sc, a[0]).v ** num(sc, a[1]).v }), abs: (sc, a) => ({ t: 'int', v: Math.abs(num(sc, a[0]).v) | 0 }), toupper: (sc, a) => ({ t: 'int', v: String.fromCharCode(num(sc, a[0]).v).toUpperCase().charCodeAt(0) }), tolower: (sc, a) => ({ t: 'int', v: String.fromCharCode(num(sc, a[0]).v).toLowerCase().charCodeAt(0) })
      };
      ['sqrt', 'cbrt', 'ceil', 'floor', 'sin', 'cos', 'tan', 'log', 'log10', 'exp'].forEach(n => { LIB[n] = (sc, a) => ({ t: 'double', v: Math[n](num(sc, a[0]).v) }); }); LIB.fabs = (sc, a) => ({ t: 'double', v: Math.abs(num(sc, a[0]).v) });
      const NEEDS = { printf: 1, scanf: 1, puts: 1, gets: 1, putchar: 1, strlen: 1, strcmp: 2, strcpy: 2, strcat: 2, strrev: 1, strlwr: 1, strupr: 1, pow: 2, sqrt: 1, cbrt: 1, abs: 1, fabs: 1, ceil: 1, floor: 1, toupper: 1, tolower: 1 };
      function ev(sc, e) {
        tick(); if (e.line) line = e.line;
        switch (e.k) {
          case 'num': return { t: e.t, v: e.v }; case 'str': return { t: 'str', v: e.v };
          case 'var': { const x = find(sc, e.n); if (x.d) { if (x.t !== 'char') return { t: 'arr', x }; if (x.v.every(q => q === undefined)) err(`The string ${e.n} has no text yet.`); return { t: 'str', v: str(x), x }; } return load(place(sc, e), e.n); }
          case 'idx': { const x = find(sc, e.n); if (x.d && x.t === 'char' && x.d.length === 2 && e.i.length === 1) { const r = num(sc, e.i[0]).v; return { t: 'str', v: str(x, r * x.d[1]).slice(0, x.d[1]) }; } return load(place(sc, e), e.n + '[ ]'); }
          case 'un': { const a = num(sc, e.a); return e.o === '!' ? { t: 'int', v: +!a.v } : e.o === '~' ? { t: 'int', v: ~a.v } : e.o === '-' ? { t: a.t, v: a.t === 'int' ? -a.v | 0 : -a.v } : a; }
          case 'bin': { if (e.o === '&&') return { t: 'int', v: num(sc, e.a).v && num(sc, e.b).v ? 1 : 0 }; if (e.o === '||') return { t: 'int', v: num(sc, e.a).v || num(sc, e.b).v ? 1 : 0 }; const a = ev(sc, e.a), b = ev(sc, e.b); if ((a.t === 'str' || b.t === 'str') && ['==', '!='].includes(e.o)) err('Strings cannot be compared with ==. Use strcmp.', e.line); if ([a.t, b.t].some(t => t === 'str' || t === 'arr')) err('A whole array or string cannot be used in a calculation.', e.line); line = e.line; return arith(e.o, a, b); }
          case 'cond': return num(sc, e.a).v ? ev(sc, e.b) : ev(sc, e.c); case 'seq': ev(sc, e.a); return ev(sc, e.b);
          case 'set': { const q = place(sc, e.a), b = ev(sc, e.b); if (b.t === 'str') err(q.t === 'char' ? 'One char cannot hold a string. Use an array and strcpy.' : 'A string cannot be stored in a number.', e.line); if (b.t === 'void' || b.t === 'arr') err('This value cannot be stored.', e.line); line = e.line; const v = e.o === '=' ? b : arith(e.o.slice(0, -1), load(q, e.a.n), b); return store(q, v.v, e.a.n); }
          case 'pre': { const q = place(sc, e.a), v = load(q, e.a.n); return store(q, v.v + (e.o === '+' ? 1 : -1), e.a.n); } case 'post': { const q = place(sc, e.a), v = load(q, e.a.n); store(q, v.v + (e.o === '+' ? 1 : -1), e.a.n); return v; }
          case 'cast': { const a = num(sc, e.a); return { t: e.t === 'char' ? 'int' : e.t, v: conv(e.t, a.v) }; }
          case 'size': { if (e.t) return { t: 'int', v: SIZE[e.t] }; if (e.a.k === 'var') { const x = find(sc, e.a.n); return { t: 'int', v: SIZE[x.t] * (x.d || []).reduce((a, b) => a * b, 1) }; } return { t: 'int', v: SIZE[ev(sc, e.a).t] || 4 }; }
          case 'addr': err('& gives an address. Here it is needed only inside scanf.'); break;
          case 'call': {
            const F = prog.funcs[e.n]; if (F && !F.proto) { if (e.a.length !== F.ps.length) err(`${e.n} needs ${F.ps.length} value${F.ps.length === 1 ? '' : 's'}, but ${e.a.length} ${e.a.length === 1 ? 'is' : 'are'} given.`); const m = new Map(); F.ps.forEach((q, i) => { if (q.d.length) { const x = e.a[i].k === 'var' && find(sc, e.a[i].n); if (!x || !x.d) err(`${e.n} needs an array here.`); m.set(q.n, x); } else m.set(q.n, { t: q.t, v: conv(q.t, num(sc, e.a[i]).v) }); }); if (++depth > 400) err(`${e.n} calls itself without end.`); const r = ex({ m, up: null }, F.b); depth--; return r && r.r ? (F.t === 'void' ? { t: 'void' } : { t: F.t === 'char' ? 'int' : F.t, v: conv(F.t, r.r.v) }) : { t: F.t === 'void' ? 'void' : 'int', v: 0 }; }
            const L = Object.hasOwn(LIB, e.n) && LIB[e.n]; if (!L) err(/^print$/i.test(e.n) || e.n === 'Printf' ? 'The function is printf, in small letters with f at the end.' : `There is no function called ${e.n}. C sees a difference between capital and small letters.`); if (e.a.length < (NEEDS[e.n] || 0)) err(`${e.n}( ) needs ${NEEDS[e.n]} value${NEEDS[e.n] > 1 ? 's' : ''} in the brackets.`);
            const h = HEAD[e.n]; if (h && !prog.inc.includes(h) && !notes.includes(h)) notes.push(h); const r = L(sc, e.a); line = e.line; return r;
          }
        }
      }
      const declare = (sc, d) => d.a.forEach(q => {
        line = q.line; if (sc.m.has(q.n)) err(`${q.n} is declared twice.`); if (q.t === 'void') err('A variable cannot have the type void.'); if (!q.d.length) { let v; if (q.e) { if (q.e.k === 'list') err('One variable cannot hold a list. Use an array.'); const r = ev(sc, q.e); if (r.t === 'str') err(q.t === 'char' ? `A string needs an array, such as char ${q.n}[20].` : 'A string cannot be stored in a number.'); if (r.t === 'void' || r.t === 'arr') err('This value cannot be stored.'); v = conv(q.t, r.v); } sc.m.set(q.n, { t: q.t, v, c: q.c }); return; }
        const dims = q.d.map(x => x ? num(sc, x).v : null); let flat = []; if (q.e) { if (q.e.k === 'str') flat = [...q.e.v].map(c => c.charCodeAt(0)).concat(0); else if (q.e.k === 'list') { const inner = dims[dims.length - 1]; q.e.a.forEach(x => { if (x.k === 'list') { const r = x.a.map(y => conv(q.t, num(sc, y).v)); if (r.length > inner) err('A row has too many values.'); while (r.length < inner) r.push(0); flat.push(...r); } else if (x.k === 'str' && dims.length === 2) { const r = [...x.v].map(c => c.charCodeAt(0)); while (r.length < inner) r.push(0); flat.push(...r); } else flat.push(conv(q.t, num(sc, x).v)); }); } else err('An array needs its values in { }.'); }
        if (dims[0] == null) { if (!q.e) err(`Write the size of the array ${q.n}.`); dims[0] = dims.length === 1 ? flat.length : Math.ceil(flat.length / dims[1]); } if (dims.some(n => !(n > 0) || n % 1)) err('The size of an array must be a whole number above 0.'); const n = dims.reduce((a, b) => a * b, 1); if (n > 1e5) err('This array is too large for the runner.'); if (flat.length > n && !(q.e.k === 'str' && flat.length === n + 1)) err(`Too many values: the array ${q.n} has ${n} places.`); const v = Array(n).fill(q.e ? 0 : undefined); flat.slice(0, n).forEach((x, i) => { v[i] = x; }); sc.m.set(q.n, { t: q.t, d: dims, v, c: q.c });
      });
      function ex(sc, s) {
        tick(); line = s.line || line;
        switch (s.k) {
          case 'nop': return; case 'ex': ev(sc, s.e); return; case 'decl': declare(sc, s); return;
          case 'block': { const q = { m: new Map(), up: sc }; for (const x of s.a) { const r = ex(q, x); if (r) return r; } return; }
          case 'if': return num(sc, s.c).v ? ex(sc, s.a) : s.b ? ex(sc, s.b) : undefined;
          case 'while': while (num(sc, s.c).v) { const r = ex(sc, s.a); if (r === BRK) break; if (r && r.r) return r; line = s.line; } return;
          case 'do': do { const r = ex(sc, s.a); if (r === BRK) break; if (r && r.r) return r; } while (num(sc, s.c).v); return;
          case 'for': { const q = { m: new Map(), up: sc }; if (s.a) ex(q, s.a); while (!s.c || num(q, s.c).v) { tick(); const r = ex(q, s.b); if (r === BRK) break; if (r && r.r) return r; if (s.s) ev(q, s.s); } return; }
          case 'switch': { const v = num(sc, s.c), q = { m: new Map(), up: sc }; if (isF(v.t)) err('switch works with int and char, not with decimals.'); let i = s.a.findIndex(x => x.k === 'case' && x.v && num(sc, x.v).v === v.v); if (i < 0) i = s.a.findIndex(x => x.k === 'case' && !x.v); if (i >= 0) for (; i < s.a.length; i++) if (s.a[i].k !== 'case') { const r = ex(q, s.a[i]); if (r === BRK) break; if (r) return r; } return; }
          case 'break': return BRK; case 'continue': return CNT; case 'return': return { r: s.e ? ev(sc, s.e) : { t: 'void', v: 0 } };
        }
      }
      prog.globals.forEach(d => declare({ m: G, up: null }, d)); ex({ m: new Map(), up: null }, prog.funcs.main.b);
      return { out, err: '', line: 0, note: notes.length ? `Add #include <${notes.join('> and #include <')}> at the top. A real compiler needs it.` : '' };
    } catch (e) { if (e instanceof CErr) return { out, err: e.message, line: e.line }; if (e instanceof RangeError) return { out, err: 'The program is too deep for this runner.', line }; throw e; }
  }
  window.MiniC = { run, parse };
})();
