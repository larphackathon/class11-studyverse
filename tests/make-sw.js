/* Run: node tests/make-sw.js        writes sw.js (the offline copy list) from the files in the site
        node tests/make-sw.js check  exits with an error if sw.js is out of date
   Run it after every change to the site, before uploading. The version is a hash of every file, so any
   change gives a new version, and phones that installed the site fetch the new files on their next visit. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..'), skip = new Set(['tests', 'docs', 'node_modules', 'sw.js', 'package.json', 'package-lock.json', 'firestore.rules']);
const walk = d => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap(e => { const r = d ? d + '/' + e.name : e.name; if (!d && skip.has(e.name)) return []; if (/\.(mp4|md)$/.test(e.name)) return []; /* the video guide plays online only, so the offline copy stays small */ if (e.name.startsWith('_') || e.name.startsWith('.') || /\.(pre|v)\d|\.partial/.test(e.name)) return []; /* backups are never uploaded, so listing one would make the whole offline copy fail */ return e.isDirectory() ? walk(r) : [r]; });
const build = () => { const files = walk('').sort(), h = crypto.createHash('sha256'); files.forEach(f => { h.update(f + '\0'); h.update(fs.readFileSync(path.join(root, f))); });
  const v = 'neb11-' + h.digest('hex').slice(0, 12);
  return { files, v, text: `/* Made by tests/make-sw.js: do not edit by hand. Once the site has been opened online, this keeps a copy of every file,
   so it keeps working with no internet. A new version replaces the old copy on the next visit. */
const V = '${v}';
const FILES = ${JSON.stringify(['./', ...files], null, 0).replace(/","/g, '",\n  "').replace('[', '[\n  ').replace(/]$/, '\n]')};
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('neb11-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.url.endsWith('.mp4')) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).catch(() => e.request.mode === 'navigate' ? c.match('./') : Response.error())))); });
` }; };
module.exports = build;
if (require.main === module) { const b = build(), p = path.join(root, 'sw.js');
  if (process.argv[2] === 'check') { const cur = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : ''; if (cur !== b.text) { console.log('sw.js is out of date: run node tests/make-sw.js'); process.exit(1); } console.log('sw.js is up to date: ' + b.files.length + ' files, ' + b.v); }
  else { fs.writeFileSync(p, b.text); console.log('wrote sw.js: ' + b.files.length + ' files, ' + b.v); } }
