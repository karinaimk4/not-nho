// Vẽ icon từ con mèo trong js/pet.js. Có thư mục android thì chép luôn icon vào app.
import fs from 'node:fs'; import vm from 'node:vm'; import sharp from 'sharp';
const svg = vm.runInNewContext(fs.readFileSync('js/pet.js', 'utf8') + ';drawPet("doi", 620)', { Math });
const defs = fs.readFileSync('index.html', 'utf8').match(/<defs>[\s\S]*?<\/defs>/)[0], inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const art = (size, k, bg) => { // k = tỉ lệ con mèo so với icon
  const w = 620 / k, s = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${270 - w / 2} ${255 - w / 2} ${w} ${w}">${defs}${bg ? '<rect x="-2000" y="-2000" width="5000" height="5000" fill="#DDF7E6"/>' : ''}${inner}</svg>`;
  return sharp(Buffer.from(s)).png();
};
await art(192, 0.98, true).toFile('icons/icon-192.png'); await art(512, 0.98, true).toFile('icons/icon-512.png'); await art(512, 0.75, true).toFile('icons/maskable-512.png');
const res = 'android/app/src/main/res';
if (fs.existsSync(res)) {
  for (const [d, k] of [['mdpi', 1], ['hdpi', 1.5], ['xhdpi', 2], ['xxhdpi', 3], ['xxxhdpi', 4]]) {
    for (const n of ['ic_launcher', 'ic_launcher_round']) await art(48 * k, 0.85, true).toFile(`${res}/mipmap-${d}/${n}.png`);
    await art(108 * k, 0.62, false).toFile(`${res}/mipmap-${d}/ic_launcher_foreground.png`);
  }
  fs.writeFileSync(`${res}/values/ic_launcher_background.xml`, '<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">#DDF7E6</color></resources>\n');
}
console.log('icon xong');
