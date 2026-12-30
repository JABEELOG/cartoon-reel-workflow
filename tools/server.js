// Small local web server. /studio/ is the studio, /story/ is the story being made.
const http = require('http'), fs = require('fs'), path = require('path'); const ROOT = path.join(__dirname, '..');
const T = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.png': 'image/png' };
const serve = (port, story) => new Promise((ok, no) => { const s = http.createServer((q, a) => {
  const u = decodeURIComponent(q.url.split('?')[0]), [base, rel] = u.startsWith('/story/') && story ? [story, u.slice(7)] : [path.join(ROOT, 'studio'), u.replace(/^\/(studio\/)?/, '') || 'viewer.html'], f = path.join(base, rel);
  if (!f.startsWith(base)) { a.writeHead(403); return a.end(); }
  fs.readFile(f, (e, d) => { a.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); a.end(d || ''); }); }); s.on('error', no); s.listen(port, '127.0.0.1', () => ok(s)); });
module.exports = serve;
if (require.main === module) serve(+process.argv[2] || 8080).then(() => console.log(`Character viewer: http://localhost:${+process.argv[2] || 8080}/`));
