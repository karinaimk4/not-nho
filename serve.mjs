// Chạy thử web: node serve.mjs rồi mở http://localhost:4879
import http from 'http'; import fs from 'fs';
const T = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
http.createServer((q, r) => {
  const f = q.url.split('?')[0].slice(1) || 'index.html';
  if (!/^(js\/)?[a-z]+\.(html|js|css)$/.test(f)) { r.statusCode = 404; return r.end(); }
  fs.readFile(new URL(f, import.meta.url), (e, d) => {
    if (e) { r.statusCode = 404; return r.end(); }
    r.writeHead(200, { 'content-type': T[f.split('.').pop()] + ';charset=utf-8', 'cache-control': 'no-store' }); r.end(d);
  });
}).listen(4879, '127.0.0.1');
