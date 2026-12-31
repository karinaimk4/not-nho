// Vẽ pet: mèo con xù lông đeo kính nửa gọng. drawPet('gian') trả về SVG.
// Lông được rải bằng code dọc theo viền; mỗi biểu cảm chỉ đổi mắt, miệng và phụ kiện.
const OUT = '#43364D', RED = '#E0555C', MOU = '#9A5068', PINK = '#F4A0A5';
const st = (d, w = 6, c = OUT) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ---- Viền xù ----
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function spline(pts) { // đường cong khép kín đi qua các điểm
  const out = [], n = pts.length;
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [-1, 0, 1, 2].map(k => pts[(i + k + n) % n]);
    for (let t = 0; t < 1; t += 0.1) out.push([0, 1].map(k => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)));
  }
  return out;
}
function fluffy(pts, dense = 0.6, len = 9) { // viền có chỏm lông nhọn, thêm vài sợi rời rủ xuống
  const s = spline(pts), path = []; let hair = '', run = 0;
  s.forEach(([x, y], i) => {
    path.push([x, y]);
    const [x2, y2] = s[(i + 1) % s.length], l = Math.hypot(x2 - x, y2 - y) || 1; run += l;
    if (run < 17) return; run = 0;
    const k = rnd(); if (k > dense) return;
    const nx = (y2 - y) / l, ny = -(x2 - x) / l + 0.55, o = len * (0.8 + rnd() * 0.7), tip = [x + nx * o, y + ny * o];
    if (k < dense * 0.6) path.push(tip, [x + (x2 - x) * 0.6, y + (y2 - y) * 0.6]); // chỏm nhọn
    else { const w = 0.35 + rnd() * 0.4; hair += `M${(x - nx * len * w - 2).toFixed(1)} ${(y - ny * len * w).toFixed(1)}L${tip[0].toFixed(1)} ${tip[1].toFixed(1)}`; }
  });
  return { d: 'M' + path.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z', hair };
}
const back = f => `<path d="${f.d}${f.hair}" fill="#fff" stroke="#fff" stroke-width="30" stroke-linejoin="round" stroke-linecap="round"/>`;
const front = f => `<path d="${f.d}" fill="url(#long)" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/>` + st(f.hair, 7);
const oval = (x, y, a, b) => [...Array(8)].map((_, i) => [x + a * Math.cos(i * Math.PI / 4), y + b * Math.sin(i * Math.PI / 4)]);

const HEAD = fluffy([[58, 74], [90, 58], [132, 80], [182, 100], [250, 92], [318, 100], [368, 80], [410, 58], [442, 74], [448, 118], [444, 166], [464, 220], [454, 276], [408, 322], [330, 344], [250, 350], [170, 344], [92, 322], [46, 276], [36, 220], [56, 166], [52, 118]]);
const BODY = fluffy([[130, 320], [112, 372], [116, 424], [160, 448], [250, 452], [340, 448], [386, 424], [392, 372], [372, 320]], 0.7);
const TAILF = fluffy([[380, 402], [430, 376], [452, 330], [458, 286], [482, 258], [512, 272], [526, 314], [508, 366], [468, 408], [410, 428]], 0.85, 12);
const FEET = [[150, 446], [218, 456], [300, 456], [364, 444]].map(([x, y]) => fluffy(oval(x, y, 35, 24), 0.35, 6));
const TUFT = 'M214 98L230 66L246 88L262 58L274 92L288 80L292 100';

// ---- Mặt: vẽ mắt trái rồi lật sang phải ----
const both = l => l + `<g transform="translate(500 0) scale(-1 1)">${l}</g>`;
const spark = (x, y, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -11Q1.5 -1.5 11 0Q1.5 1.5 0 11Q-1.5 1.5 -11 0Q-1.5 -1.5 0 -11Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`;
const bigEye = (shape, moon, sy, lid = '') => `<g class="blink"><path d="${shape}" fill="#54475F" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/><path d="${moon}" fill="#DDE3A2"/><g class="pu"><ellipse cx="174" cy="250" rx="21" ry="9" fill="#85719A"/>${spark(174, sy)}</g>${lid}</g>`;
const MOON = 'M112 204C115 226 124 241 142 249C132 234 129 220 131 205Z';
const eyeAngry = both(bigEye('M104 190L228 215C224 276 122 288 104 190Z', MOON, 226, st('M98 189L232 216', 9)));
const eyeHalf = both(bigEye('M104 206L228 208C222 272 116 272 104 206Z', 'M113 212C116 230 125 243 141 249C132 236 129 224 131 212Z', 228, st('M98 206L232 208', 9)));
const eyeFull = both(bigEye('M106 218C106 156 224 156 226 218C226 284 106 284 106 218Z', 'M113 214C112 246 130 262 152 266C134 244 132 206 146 178C124 184 113 198 113 214Z', 208) + spark(200, 238, 0.45));
const eyeShut = both(st('M118 232Q166 190 214 232', 9));
const eyeCalm = both(st('M118 218Q166 250 214 218', 8));
const w3 = st('M226 288q12 15 24 0q12 15 24 0', 6);
const lips = d => `<path d="${d}" fill="${PINK}" stroke="${MOU}" stroke-width="6" stroke-linejoin="round"/>`;
const smile = lips('M236 296C236 326 264 326 264 296Z') + w3;
const heartP = (x, y, k, c) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 10C-22 -6 -14 -24 0 -12C14 -24 22 -6 0 10Z" fill="${c}"/>`;
const noteP = (x, y) => `<g fill="#2F7FE0"><ellipse cx="${x}" cy="${y}" rx="11" ry="8"/><path d="M${x + 6} ${y}v-40l20 9v10l-14 -6v27z"/></g>`;
const cloud = (x, y, a, k = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-6 16C-30 22 -38 -4 -20 -12C-22 -36 8 -40 14 -22C34 -28 42 -2 24 8L22 14" fill="#EDF5FF" stroke="#9FC6F8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>${st('M0 14L4 36M14 16L24 34', 8, '#9FC6F8')}</g>`;
const puffs = `<g class="puff">${cloud(8, 40, -30)}${cloud(516, 180, 60, 0.8)}${cloud(20, 400, 200, 0.9)}</g>`;
const FACE = {
  gian: () => puffs + eyeAngry + lips('M236 278Q250 264 264 278L280 330Q250 342 220 330Z') + '<path d="M236 281l6 14l8 -20zM264 281l-6 14l-8 -20z" fill="#fff"/>',
  doi: () => eyeHalf + st('M234 306q16 -20 32 0', 6),
  vui: () => eyeShut + smile,
  me: () => both(heartP(166, 226, 2.4, '#F2737F') + spark(154, 208, 0.5)) + smile + `<g class="puff">${heartP(6, 120, 1.5, '#F2939C')}${heartP(500, 110, 2, '#F2939C')}</g>`,
  an: () => eyeCalm + `<g class="chew"><ellipse cx="176" cy="292" rx="32" ry="22" fill="#A596AD"/><ellipse cx="324" cy="292" rx="32" ry="22" fill="#A596AD"/>${w3}</g>`,
  doi_bung: () => eyeFull + both(st('M128 160L172 142', 6)) + '<path d="M118 262q-13 24 0 32q13 -8 0 -32Z" fill="#A9D0FF" stroke="#7FB2F0" stroke-width="3"/>' + st('M226 304q9 -14 18 -4q9 10 17 0q7 -9 13 4', 6),
  buon_ngu: () => both(st('M118 226Q166 238 214 226', 9)) + lips('M239 300a11 12 0 1 0 22 0a11 12 0 1 0 -22 0Z') + '<g class="puff" fill="#2F7FE0" font-family="Handjet" font-weight="700"><text x="466" y="120" font-size="54">z</text><text x="496" y="80" font-size="78">Z</text></g>',
  bat_ngo: () => both(`<circle cx="166" cy="218" r="46" fill="#fff" stroke="${OUT}" stroke-width="7"/><circle class="pu" cx="166" cy="218" r="13" fill="${OUT}"/>`) + lips('M234 304a16 20 0 1 0 32 0a16 20 0 1 0 -32 0Z') + st('M504 60v52M504 136v2', 14, RED),
  hat: () => eyeShut + lips('M224 302a26 23 0 1 0 52 0a26 23 0 1 0 -52 0Z') + `<g class="puff">${noteP(-6, 130)}${noteP(490, 120)}</g>`,
  ha: () => eyeFull + lips('M200 284Q250 268 300 284C306 346 194 346 200 284Z') + '<path d="M212 282l10 20l12 -24zM266 278l12 24l10 -20z" fill="#fff"/><ellipse cx="250" cy="322" rx="28" ry="9" fill="#FBD0D2"/>',
  benh: () => both(st('M118 212Q166 236 214 222', 9)) + st('M224 304q9 -10 18 0q9 10 17 0', 6) + `<g transform="rotate(24 262 304)"><rect x="256" y="296" width="86" height="15" rx="7" fill="#fff" stroke="${OUT}" stroke-width="5"/><path d="M264 303h48" stroke="${RED}" stroke-width="5" stroke-linecap="round"/></g>` + '<path d="M190 128q60 -22 120 0l-4 38q-56 -18 -112 0z" fill="#CFE5FF" stroke="#7FB2F0" stroke-width="6" stroke-linejoin="round"/><path d="M420 150q-14 24 0 32q14 -8 0 -32Z" fill="#A9D0FF" stroke="#7FB2F0" stroke-width="3"/>',
  choi: () => eyeFull + smile + `<g class="ball"><circle cx="30" cy="430" r="36" fill="#5AA2F0" stroke="${OUT}" stroke-width="6"/>${st('M4 416q28 -18 50 -8M-2 434q30 -14 64 -4M8 452q26 -10 48 -2', 5, '#CFE5FF')}</g>`,
  mat_kinh: () => puffs + both(st('M126 200L204 222L126 246', 9)) + st('M218 304q8 -13 16 0q8 13 16 0q8 -13 16 0q8 13 16 0', 6)
};
const EXPR = { gian: 'Tức ák', doi: 'Dỗi', vui: 'Vui', me: 'Mê', an: 'Đang ăn', doi_bung: 'Đói', buon_ngu: 'Buồn ngủ', bat_ngo: 'Hết hồn', hat: 'Hát theo', ha: 'Há miệng', mat_kinh: 'Mất kính', choi: 'Ham chơi', benh: 'Bị bệnh' };
const EYE_AT = [0.468, 0.47], MOUTH_AT = [0.468, 0.62]; // vị trí mắt, miệng theo tỉ lệ khung hình
const HAND = `<g class="hand"><path d="M596 96L470 176C452 190 464 208 484 200L540 172C532 196 552 214 596 210Z" fill="#FFE6CF" stroke="#C98F62" stroke-width="7" stroke-linejoin="round"/>${st('M540 172Q556 164 560 148M566 208q-8 -18 6 -30', 5, '#C98F62')}</g>`;

let FAT = 0; // -1 là ốm nhom, 0 là vừa, 1 là béo phì; app.js đặt theo cân nặng
function drawPet(ex = 'vui', w = 260, hand = false) {
  const tilt = `transform="rotate(-6 250 340) translate(250 0) scale(${1 + Math.max(0, FAT) * 0.05} 1) translate(-250 0)"`;
  const wide = (k, inner) => `<g transform="translate(250 0) scale(${(1 + FAT * k).toFixed(3)} 1) translate(-250 0)">${inner}</g>`, bw = FAT > 0 ? 0.56 : 0.3, fw = FAT > 0 ? 0.3 : 0.2;
  const tail = inner => `<g transform="translate(${(FAT > 0 ? 38 : 22) * FAT} 0)">${inner}</g>`, belly = FAT > 0.25 ? `<ellipse cx="250" cy="398" rx="${84 + 40 * FAT}" ry="40" fill="#A596AD" opacity=".55"/>` : FAT < -0.4 ? st('M176 384l20 5M174 400l20 3M324 384l-20 5M326 400l-20 3', 5, '#5A4D65') : '';
  return `<svg class="pet pet-${ex}" role="img" aria-label="Pet: ${EXPR[ex]}" viewBox="-40 -10 620 500" width="${w}" style="max-width:100%">
<ellipse cx="260" cy="470" rx="170" ry="13" fill="#F3C6DA" opacity=".7"/>
${tail(`<g class="tail">${back(TAILF)}</g>`)}<g>${wide(bw, back(BODY))}${wide(fw, FEET.map(back).join(''))}</g><g class="head"><g ${tilt}>${back(HEAD)}<path d="${TUFT}" fill="#fff" stroke="#fff" stroke-width="28" stroke-linejoin="round"/></g></g>
${tail(`<g class="tail" filter="url(#sap)">${front(TAILF)}${st('M478 300l10 -14M492 326l12 -12M470 350l12 -12', 6, '#A596AD')}</g>`)}
<g class="trunk" filter="url(#sap)">${wide(bw, front(BODY))}${belly}${wide(fw, FEET.map(front).join('') + st('M140 462v-14M158 464v-14M208 472v-14M228 472v-14M292 472v-14M310 472v-14M356 460v-14M374 458v-14', 6))}${st('M200 392l6 14M226 402l4 14M286 400l-4 14M312 390l-6 14', 6, '#A596AD')}</g>
<g class="head"><g ${tilt}><g filter="url(#sap)">${front(HEAD)}<path d="${TUFT}L292 112H214Z" fill="#8E8297"/>${st(TUFT, 7)}
${both(st('M80 92l22 44M98 86l22 42M118 92l16 30', 8, '#A596AD') + st('M176 118l6 14M196 114l4 14', 6))}</g>
${both('<ellipse cx="98" cy="288" rx="26" ry="14" fill="#F29BAA" opacity=".5"/>' + st('M66 262l17 5M66 278l15 3', 5, '#fff'))}
${FACE[ex]()}
${ex === 'mat_kinh' ? '' : st('M90 210C94 306 232 304 238 244Q250 228 262 244C268 304 406 306 410 210', 6, '#fff')}</g></g>
${hand ? HAND : ''}</svg>`;
}

// Đồ ăn: [tên, no thêm, thích?, hình]
const FOODS = [
  ['Cá nướng', 30, 1, '<path d="M-6 36C14 6 50 8 66 32L88 14V58L66 42C50 64 14 66 -6 36Z" fill="#FFB47E" stroke="#4A3B54" stroke-width="4" stroke-linejoin="round"/><circle cx="14" cy="32" r="4" fill="#4A3B54"/>'],
  ['Pate', 35, 1, '<path d="M0 24v32q32 16 64 0v-32z" fill="#D2494B" stroke="#4A3B54" stroke-width="4"/><ellipse cx="32" cy="24" rx="32" ry="12" fill="#E9B48C" stroke="#4A3B54" stroke-width="4"/>'],
  ['Sữa', 20, 1, '<path d="M10 22L18 4h28l8 18v46H10z" fill="#fff" stroke="#4A3B54" stroke-width="4" stroke-linejoin="round"/><path d="M12 34h40v18h-40z" fill="#2F7FE0"/>'],
  ['Bánh sao', 25, 1, '<path d="M32 -4Q40 -8 46 12Q70 8 72 20Q72 30 56 40Q66 62 56 66Q46 70 32 54Q16 72 8 64Q2 56 12 40Q-6 30 -4 20Q0 8 20 12Q24 -6 32 -4Z" fill="#FFF3A3" stroke="#4A3B54" stroke-width="4" stroke-linejoin="round"/><path d="M33 34l-8 -6M33 34l3 -10M33 34l10 2M33 34l-4 10" stroke="#4A3B54" stroke-width="3" stroke-linecap="round"/>'],
  ['Cà rốt', 15, 0, '<path d="M30 72L10 22h40z" fill="#F08C3A" stroke="#4A3B54" stroke-width="4" stroke-linejoin="round"/><path d="M30 20L18 -4M30 20V-8M30 20L44 -4" stroke="#35A96B" stroke-width="7" stroke-linecap="round"/>']];
const SAY = {
  gian: ['Đồ đầu đất!', 'Tứk ák!', 'Nhìn kỹ lại coi!'], cheer: ['Cũng được á.', 'Đúng rồi. Hên thôi.', 'Hứ, giỏi đó.'],
  pat: ['Rối lông hết rồi!', 'Ừ thì... xoa tiếp đi.', 'Grừ grừ... thích á.'], poke: ['Khè!', 'Ê! Đau!', 'Chọc nữa cắn á!', 'Đồ đầu đất!'],
  glasses: ['Trả kính đây!', 'Không thấy gì hết trơn!'], back: ['Lần sau đừng có giật.'], sing: ['Meo meo meo...', 'Bài này tủ của tui!'],
  yum: ['Ngon! Meo!', 'Còn nữa không?', 'Nhoàm nhoàm.'], yuck: ['Ai ăn cà rốt trời!'], full: ['Căng bụng rồi mà vẫn ngon.'], none: ['Hết đồ ăn rồi. Đi học đi!'], open: ['Kéo vô miệng tui nè!', 'Thơm quá, đưa đây!'], want: ['Aaaa...', 'Đưa đây đưa đây!'], fat: ['No muốn xỉu mà ngon quá...', 'Bụng tui căng như trống rồi!'], play: ['Bắt được nè!', 'Ném nữa đi!'], weak: ['Đói xỉu, chơi gì nổi.'], sick: ['Tui mệt quá...', 'Người tui nóng ran.'], med: ['Đắng nghét!'], medWait: ['Mới uống rồi, mai uống tiếp.'], medNo: ['Tui có bệnh đâu mà uống!'], miss: ['Ê, miệng tui ở đây mà!', 'Đừng có nhử!'],
  hungry: ['Đói... học bài kiếm đồ ăn cho tui.'], sleep: ['Khuya rồi, mai học tiếp.'], idle: ['Hôm nay học chưa?', 'Nhìn gì?'], love: ['Có đồ ăn hả? Mê!']
};
