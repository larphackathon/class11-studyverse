/* Loads every data file and experiment listed in index.html, so the tests always read what the site reads. */
const fs = require('fs'), path = require('path'), vm = require('vm');
module.exports = () => {
  const c = { console, Math, Object, Array, Number, String, JSON, Set, Date, isFinite, RegExp }; c.window = c; c.globalThis = c; vm.createContext(c);
  const root = path.join(__dirname, '..'), list = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script (?:src|data-later)="([^"]+)"/g)].map(m => m[1]).filter(f => !/js\/(stage|map|play|code|app)\.js$/.test(f));
  list.forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), c, { filename: f }));
  return c;
};
