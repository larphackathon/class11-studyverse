/* Loads the C runner and the judge of the "Write C" activities for the tests. */
const fs = require('fs'), path = require('path'), w = {}, at = f => fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8');
new Function('window', at('minic.js'))(w); const src = at('code.js'), a = src.indexOf('const tidy ='), b = src.indexOf('const area ='), c = src.indexOf('const judge ='), d = src.indexOf('const css =');
const tail = src.slice(src.indexOf('const clean ='), src.indexOf('const NOW ='));
const judge = new Function('MiniC', src.slice(a, b) + src.slice(c, d) + 'return judge;')(w.MiniC), same = new Function(tail + 'return same;')();
module.exports = { run: w.MiniC.run, judge, same };
