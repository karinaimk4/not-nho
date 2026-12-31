// Gom web vào thư mục www, kèm font để chạy được khi không có mạng
import fs from 'node:fs'; import path from 'node:path';
const OUT = 'www', FONTS = [['be-vietnam-pro', [400, 600, 700]], ['handjet', [700]], ['noto-music', [400]]];
for (const d of ['js', 'icons', 'fonts']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
for (const f of ['style.css', 'manifest.webmanifest']) fs.copyFileSync(f, path.join(OUT, f));
for (const d of ['js', 'icons']) for (const f of fs.readdirSync(d)) fs.copyFileSync(path.join(d, f), path.join(OUT, d, f));
let css = ''; const files = new Set();
for (const [name, ws] of FONTS) for (const w of ws) {
  const base = `node_modules/@fontsource/${name}`;
  css += fs.readFileSync(`${base}/${w}.css`, 'utf8')
    .replace(/,\s*url\([^)]*\.woff\)\s*format\(['"]woff['"]\)/g, '')
    .replace(/url\(\.\/files\/([^)]+)\)/g, (_, f) => { fs.copyFileSync(`${base}/files/${f}`, path.join(OUT, 'fonts', f)); files.add(f); return `url(./${f})`; });
}
fs.writeFileSync(path.join(OUT, 'fonts/fonts.css'), css);
const html = fs.readFileSync('index.html', 'utf8'), out = html.replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis[^>]*>/, '<link rel="stylesheet" href="fonts/fonts.css">');
if (out === html) throw new Error('Không thấy link Google Fonts trong index.html');
fs.writeFileSync(path.join(OUT, 'index.html'), out);
const keep = [...files].filter(f => /vietnamese|latin|music/.test(f) && !/latin-ext/.test(f)).map(f => 'fonts/' + f);
const list = ['./', 'index.html', 'style.css', 'manifest.webmanifest', 'fonts/fonts.css', ...fs.readdirSync('js').map(f => 'js/' + f), ...fs.readdirSync('icons').map(f => 'icons/' + f), ...keep];
fs.writeFileSync(path.join(OUT, 'sw.js'), fs.readFileSync('sw.js', 'utf8').replace('/*FILES*/', list.map(f => JSON.stringify(f)).join(', ')));
console.log(`www xong: ${files.size} file font, ${list.length} file lưu sẵn`);
