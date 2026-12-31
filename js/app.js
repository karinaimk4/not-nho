const $ = s => document.querySelector(s), app = $('#app');
const today = (o = 0) => { const d = new Date(); d.setDate(d.getDate() + o); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const INIT = { done: {}, free: false, miss: {}, best: {}, streak: 0, last: '', bags: 1, full: 60, at: Date.now(), love: 10, name: 'Đầu Đất', tray: [], kg: 4, born: 0, sick: '', med: 0 };
let S;
try { S = { ...INIT, ...JSON.parse(localStorage.getItem('notnho') || '{}') }; } catch (e) { S = { ...INIT }; }
if (!S.gift) { S.gift = 1; S.bags++; } // tặng 1 bịch để thử kéo thả
// S.act: lần cuối thật sự chơi với mèo (không tính lúc nó tự đói), để biết máy nào có bản mới hơn
if (!S.act) S.act = S.last || S.love !== INIT.love ? S.at : 0; // data có từ trước khi có đồng bộ
const keyOf = () => [[S.bags, S.love, S.tray, S.name, S.streak, S.last, S.med], S.miss, [S.done, S.best]].map(x => JSON.stringify(x));
let keys = keyOf();
const saveLocal = () => { keys = keyOf(); try { localStorage.setItem('notnho', JSON.stringify(S)); } catch (e) { /* chế độ ẩn danh */ } };
const save = () => {
  const [pet, miss, done] = keyOf().map((k, i) => k !== keys[i]);
  if (pet) S.act = Math.max(Date.now(), S.act + 1);
  if (miss) S.missAt = Math.max(Date.now(), (S.missAt || 0) + 1);
  saveLocal(); if (pet || miss || done) markDirty();
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// ---- Sức khỏe: cân nặng đổi theo số giờ no hoặc đói ----
function tick() {
  const h = Math.max(0, (Date.now() - S.at) / 36e5), okH = Math.min(h, Math.max(0, (S.full - 25) / 2)), hungry = h - okH;
  S.kg += Math.sign(4.2 - S.kg) * Math.min(Math.abs(4.2 - S.kg), okH * 0.004); // ăn vừa đủ thì cân về mức chuẩn
  S.kg = Math.max(Math.min(S.kg, 2.2), S.kg - hungry * 0.012); // đói thì sụt khoảng 0,3 kg mỗi ngày
  S.full = Math.max(0, S.full - h * 2); S.at = Date.now();
  if (!S.born) S.born = Date.now();
  if (S.kg > 6.2) S.sick = 'beo'; else if (S.kg < 2.8) S.sick = 'doi';
  else if ((S.sick === 'beo' && S.kg <= 5.6) || (S.sick === 'doi' && S.kg >= 3.2)) S.sick = ''; // về cân ổn là hết bệnh
  FAT = S.kg > 5 ? Math.min(1, (S.kg - 5) / 2.5 + 0.2) : S.kg > 4.4 ? (S.kg - 4.4) / 3 : S.kg < 3.8 ? Math.max(-1, (S.kg - 3.8) / 1.4) : 0;
  save();
}
const medOn = () => Date.now() < S.med;
function health() {
  const k = S.kg, days = Math.floor((Date.now() - S.born) / 864e5), sick = S.sick && !medOn();
  const bpm = Math.round((k < 3.5 ? 150 - (3.5 - k) * 45 : k > 5 ? 150 + (k - 5) * 20 : 150) - (fullNow() < 10 ? 12 : 0)) + (V.ex === 'choi' ? 35 : 0);
  const temp = sick ? (S.sick === 'beo' ? 39.8 : 37.2) : k < 3.2 ? 37.9 : 38.6;
  const [st, tip, c] = k < 2.8 ? ['Suy dinh dưỡng', 'Nguy rồi. Cho ăn đều mỗi ngày, giữ no bụng trên 25 để lên cân lại.', 'no'] : k < 3.5 ? ['Hơi ốm', 'Cho ăn thêm chút, đừng để bụng dưới 25.', 'mid']
    : k <= 5 ? ['Khỏe mạnh', 'Giữ vậy nha: cho ăn khi bụng dưới 85.', 'ok'] : k <= 6.2 ? ['Mập', 'Bớt cho ăn lúc đang no, rủ nó chơi nhiều hơn.', 'mid'] : ['Béo phì', 'Ngưng cho ăn khi còn no, chơi với nó mỗi ngày. Dưới 5,6 kg là khỏi bệnh.', 'no'];
  return { bpm, temp, st, tip, c, days, cm: Math.min(26, 22 + days * 0.1), waist: 28 + (k - 4) * 5.5, disease: S.sick === 'beo' ? 'Tim mệt do béo phì' : S.sick === 'doi' ? 'Kiệt sức do đói' : 'Không có' };
}
const vn = (n, d = 1) => n.toFixed(d).replace('.', ',');
const fullNow = () => Math.max(0, Math.round(S.full - (Date.now() - S.at) / 36e5 * 2)); // đói dần 2 điểm mỗi giờ
const streakNow = () => S.last === today() || S.last === today(-1) ? S.streak : 0;
const btn = (act, txt, cls = '', attr = '') => `<button class="btn ${cls}" data-act="${act}" ${attr}>${txt}</button>`;

// Thứ tự bài: mỗi chương có thêm một bài test chương ở cuối
const ORDER = COURSE.flatMap((c, i) => [...c.l.map((_, j) => `${i}-${j}`), `${i}-T`]);
const nextId = () => ORDER.find(id => !S.done[id]) || null;
const isOpen = id => S.free || S.done[id] || id === nextId();
const lesson = id => { const [c, l] = id.split('-'), ch = COURSE[c]; return l === 'T' ? { t: 'Test chương ' + (+c + 1), s: [], q: ch.l.flatMap(x => x.q), test: true } : ch.l[l]; };

let V = {}, timers = [], view = '';
const later = (f, ms) => timers.push(setTimeout(f, ms));
function go(h) { if (location.hash === h) route(); else location.hash = h; }
function route() {
  tick();
  timers.forEach(clearTimeout); timers = []; clearInterval(V.iv);
  const [r, a] = (location.hash.slice(1) || 'home').split('/');
  view = r; V = {};
  if (r === 'lesson' && ORDER.includes(a) && isOpen(a)) { const l = lesson(a); V = { id: a, l, i: 0 }; if (l.test) startQuiz(); else view = 'lesson'; }
  else if (r === 'practice') V = { lv: S.lv ?? 0, clef: S.clef || 't', timed: false, names: S.names !== false };
  else if (r === 'account' && VIEWS.account) V = {};
  else if (r === 'pet') V = { ex: idleEx(), say: '' };
  else { view = 'home'; const n = nextId(); V = { ch: a && COURSE[a] ? +a : n ? +n.split('-')[0] : 0 }; }
  if (view === 'practice') newPassage(true);
  render(); scrollTo(0, 0);
}

const VIEWS = {
  home() {
    const nx = nextId(), ch = COURSE[V.ch], ids = [...ch.l.map((_, j) => `${V.ch}-${j}`), `${V.ch}-T`], dn = ids.filter(i => S.done[i]).length, checked = S.last === today();
    return `<section class="hero"><div class="hero-t"><h1>Mù nhạc lý<br><span>cũng đọc được nốt</span></h1><p>Mỗi bài vài phút, học một ý rồi test luôn. Đi hết 10 chương là đọc được bản hai tay có hợp âm dày.</p>${nx ? `<a class="btn" href="#lesson/${nx}">Học tiếp: ${lesson(nx).t}</a>` : '<a class="btn" href="#practice">Xong hết rồi, luyện đọc nốt</a>'}</div>
<div class="hero-p">${drawPet(checked ? idleEx() : 'doi', 300)}${checked ? `<p class="bubble">${S.sick ? SAY.sick[0] : fullNow() < 25 ? SAY.hungry[0] : 'Hôm nay điểm danh rồi đó.'}</p><a class="btn blue" href="#pet">Chơi với ${esc(S.name)}</a>` : `<p class="bubble">Điểm danh đi, tui đói rồi!</p>${btn('checkin', 'Điểm danh nhận đồ ăn', 'blue')}`}</div></section>
<section><div class="row"><h2>Chương ${V.ch + 1}: ${ch.t}</h2><strong class="green">${dn} trên ${ids.length} bài</strong></div>
<div class="scroll"><div class="path" style="min-width:${ids.length * 128}px">${[0, 1, 2, 3, 4].map(i => `<i style="top:${39 + 32 * i}px"></i>`).join('')}<ol style="grid-template-columns:repeat(${ids.length},minmax(0,1fr))">${ids.map((id, i) => {
      const y = 172 - i * 16, d = S.done[id], o = isOpen(id), cur = id === nx, T = i === ids.length - 1;
      const inner = d ? ic('check', 24) : cur ? `<b>${T ? '★' : i + 1}</b>` : T ? ic('star', 28) : o ? `<b class="ink">${i + 1}</b>` : ic('lock', 22);
      return `<li><div class="spot">${i === 0 ? '<u></u>' : ''}${o ? `<a href="#lesson/${id}" class="node ${d ? 'done' : cur ? 'cur' : ''}" style="top:${y}px" aria-label="${lesson(id).t}">${inner}</a>` : `<div class="node" style="top:${y}px">${inner}</div>`}${cur ? `<div class="here" style="top:${y - 56}px">${frog(62)}</div>` : ''}</div><strong>${lesson(id).t}</strong><small>${d ? 'Xong, đúng ' + d + '%' : cur ? 'Học bài này' : o ? 'Đã mở' : 'Chưa mở'}</small></li>`;
    }).join('')}</ol></div></div></section>
<section class="two"><div><h2 class="h3">10 chương</h2>${COURSE.map((c, i) => { const all = c.l.length + 1, k = ORDER.filter(x => x.startsWith(i + '-') && S.done[x]).length; return `<button class="chap ${i === V.ch ? 'on' : ''}" data-act="chap" data-i="${i}"><em>${i + 1}</em><span><strong>${c.t}</strong><small>${c.d}</small></span><small>${k}/${all}</small></button>`; }).join('')}
<label class="free"><input type="checkbox" data-act="free" ${S.free ? 'checked' : ''}> Mở khóa hết các bài</label></div>
<div class="card-blue"><h2>Luyện đọc nốt</h2><p>4 mức, từ từng nốt một tới hai tay với hợp âm dày. Bấm đúng phím đàn, web tự nhớ nốt nào bạn hay sai.</p><div class="lvls">${LEVELS.map((l, i) => `<button data-act="golv" data-i="${i}">${l.t}</button>`).join('')}</div></div></section>`;
  },
  lesson() {
    const { l, i, id } = V, [h, p, o] = l.s[i], last = i === l.s.length - 1;
    return bar((i + 1) / (l.s.length + 1) * 100, `Bước ${i + 1} / ${l.s.length}`) + `<div class="stack"><small class="crumb">Bài: ${l.t}</small><h1>${h}</h1><p class="lead">${p}</p><div class="panel">${staff(o)}</div>${o.kb ? pianoFor(o) : ''}
<div class="row foot">${btn('listen', 'Nghe thử', 'soft')}<div class="row">${i ? btn('prev', 'Quay lại', 'soft') : ''}${btn('step', last ? 'Hiểu rồi, test thử' : 'Tiếp')}</div></div></div>`;
  },
  quiz() {
    const { qs, q, picked, id, l } = V;
    if (q >= qs.length) {
      const pc = Math.round(V.ok / qs.length * 100), pass = pc >= 80, i = ORDER.indexOf(id), nx = ORDER[i + 1];
      return bar(100, 'Xong') + `<div class="result ${pass ? '' : 'bad'}">${drawPet(pass ? 'vui' : 'gian', 260)}<h1>Đúng ${V.ok} / ${qs.length}</h1><p>${pass ? (V.gift ? 'Qua bài! Bạn được thêm 1 bịch đồ ăn cho pet.' : 'Qua bài!') : 'Cần đúng 80% để qua. Xem lại rồi thử tiếp nha.'}</p><div class="row c">${btn('again', 'Làm lại', 'white')}${pass ? (nx ? `<a class="btn" href="#lesson/${nx}">Bài tiếp theo</a>` : '<a class="btn" href="#practice">Luyện đọc nốt</a>') : l.test ? '<a class="btn" href="#home">Về lộ trình</a>' : btn('relearn', 'Xem lại bài')}</div></div>`;
    }
    const Q = qs[q], ans = picked !== null, ok = picked === Q.right;
    const lo = Q.press ? Math.min(48, Math.floor(Q.press / 12) * 12) : 0, hi = Q.press ? Math.max(71, Math.floor(Q.press / 12) * 12 + 11) : 0;
    return bar((q + (ans ? 1 : 0)) / qs.length * 100, `Câu ${q + 1} / ${qs.length}`) + `<div class="stack mid"><h1 class="c">${Q.q}</h1>${Q.st ? `<div class="panel">${staff({ ...Q.st, z: 2 })}</div>` : ''}
${Q.press ? piano(lo, hi, { names: ans, h: 170, hl: ans ? { [V.pk]: '#FFC4A6', [Q.press]: '#7FE0A8' } : {} }) : `<div class="choices">${Q.choices.map((c, i) => `<button data-act="pick" data-i="${i}" class="${ans ? c === Q.right ? 'ok' : c === picked ? 'no' : '' : ''}">${ans && c === Q.right ? '✓ ' : ans && c === picked ? '✕ ' : ''}${esc(c)}</button>`).join('')}</div>`}
<div class="fb ${ans ? ok ? 'ok' : 'no' : ''}" aria-live="polite">${drawPet(!ans ? 'doi' : ok ? 'vui' : 'gian', 120)}<div><strong>${!ans ? 'Nghĩ kỹ rồi chọn nha.' : ok ? V.line : `${V.line} Đáp án: ${esc(Q.right)}.`}</strong><p>${ans ? Q.why : ''}</p></div>${ans ? btn('nextq', 'Tiếp') : ''}</div></div>`;
  },
  practice() {
    const seg = (k, opts) => `<div class="seg" role="group">${opts.map(([v, t]) => `<button data-act="set" data-k="${k}" data-v="${v}" aria-pressed="${String(V[k]) === String(v)}">${t}</button>`).join('')}</div>`;
    const P = V.P, req = P.reqs[V.cur] || [], end = V.cur >= P.reqs.length || V.over, hl = {};
    V.hit.forEach(m => hl[m] = '#7FE0A8'); if (V.tries >= 2) req.forEach(m => hl[m] = hl[m] || '#A9D4FF'); if (V.bad) hl[V.bad] = '#FFB08A';
    const weak = Object.entries(S.miss).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([n, c]) => `${n} (${c})`).join(', ');
    const pc = V.tot ? Math.round(V.good / V.tot * 100) : 0;
    const need = req.length - V.hit.length;
    return `<div class="row"><h1>Luyện đọc nốt</h1><div class="row">${V.lv < 2 ? seg('clef', [['t', 'Khóa Son'], ['b', 'Khóa Fa'], ['g', 'Cả hai']]) : ''}${seg('timed', [['false', 'Thong thả'], ['true', '60 giây']])}${seg('names', [['true', 'Hiện tên'], ['false', 'Ẩn tên']])}</div></div>
<div class="levels">${LEVELS.map((l, i) => `<button data-act="lv" data-i="${i}" aria-pressed="${i === V.lv}"><b>${l.t}</b><small>${l.d}</small></button>`).join('')}</div>
<div class="panel">${staff({ ...P.o, cols: P.cols, cur: end ? -1 : V.cur, done: V.cur, tight: V.lv > 1, z: V.lv > 1 ? 1.6 : 2 })}</div>
<div class="fb ${V.bad ? 'no' : end ? 'ok' : ''}" aria-live="polite">${drawPet(V.ex, 120)}<div><strong>${V.over ? `Hết giờ! Đọc đúng ${V.good} trên ${V.tot} cột nốt.` : end ? `Xong đoạn này, đúng ngay lần đầu ${pc}%.` : V.msg || (P.o.k ? `Hóa biểu ${Math.abs(P.o.k)} ${P.o.k > 0 ? 'thăng' : 'giáng'}, nhớ áp vào nha.` : 'Bấm phím của nốt đang sáng.')}</strong><p>${end ? (pc >= 90 && V.lv < 3 && V.tot >= 8 ? `Trên 90% rồi, thử mức ${LEVELS[V.lv + 1].t} đi.` : '') : req.length > 1 ? `Cột này có ${req.length} nốt, còn ${need} nốt. Bấm từng phím, thứ tự nào cũng được.` : ''}</p></div><div class="stat"><span><b>${V.good}</b>/${V.tot} đúng</span><span>Liền mạch <b>${V.run}</b></span>${V.timed ? `<span>Còn <b id="clock">${V.left}</b> giây</span>` : ''}</div>${end ? `${btn('replay', 'Nghe lại', 'soft')}${btn('fresh', V.over ? 'Chơi lại' : 'Đoạn mới')}` : btn('fresh', 'Đổi đoạn', 'soft')}</div>
${piano(P.lo, P.hi, { names: V.names, hl, h: 200, min: 28 })}
<div class="row"><p><strong>Nốt hay sai:</strong> ${weak || 'chưa có, luyện đi rồi hiện ở đây.'}</p>${weak ? btn('clearmiss', 'Xóa thống kê', 'soft') : ''}</div>`;
  },
  pet() {
    const f = fullNow(), lv = 1 + Math.floor(S.love / 50), meter = (t, v, c) => `<div class="meter"><span>${t}</span><div><i style="width:${v}%;background:${c}"></i></div><b>${v}</b></div>`;
    const ck = S.last === today();
    return `<div class="petpage"><div class="left"><div class="stage"><p class="bubble" aria-live="polite">${V.say || pick(SAY[S.sick && !medOn() ? 'sick' : f < 25 ? 'hungry' : 'idle'])}</p><button class="petbtn" data-act="pat" aria-label="Xoa đầu ${esc(S.name)}">${drawPet(V.ex, 460, V.hand)}</button></div>
<div class="tray"><div class="row"><strong>Khay đồ ăn</strong>${btn('open', `Mở bịch (${S.bags})`, S.tray.length ? 'soft' : '')}</div><div class="foods">${S.tray.length ? S.tray.map((f, i) => `<button class="food" data-food="${i}" aria-label="Cho ăn ${FOODS[f][0]}">${foodSvg(f)}<small>${FOODS[f][0]}</small></button>`).join('') : `<p>${S.bags ? 'Mở bịch rồi kéo món ăn vào miệng mèo.' : 'Hết đồ ăn. Điểm danh hoặc qua bài mới để nhận thêm.'}</p>`}</div></div></div>
<div class="side"><div class="row">${V.edit ? `<input id="petname" aria-label="Tên pet" maxlength="16" value="${esc(S.name)}">` : `<h1>${esc(S.name)}</h1>`}${btn('rename', V.edit ? 'Lưu tên' : 'Đổi tên', 'soft')}</div><p>Thân thiết mức ${lv}, chuỗi ${streakNow()} ngày.</p>
${meter('No bụng', f, '#4CCB84')}${meter('Thân thiết', S.love % 50 * 2, '#2F7FE0')}
<div class="acts">${btn('pat', 'Xoa đầu', 'soft')}${btn('poke', 'Chọc má', 'soft')}${btn('glasses', V.ex === 'mat_kinh' ? 'Trả kính' : 'Giật kính', 'soft')}${btn('sing', 'Đàn cho nghe', 'soft')}${btn('play', 'Chơi ném bóng', 'soft')}${S.sick ? btn('med', 'Cho uống thuốc', 'blue') : ''}</div>
<div class="check"><strong>${ck ? 'Hôm nay điểm danh rồi' : 'Chưa điểm danh hôm nay'}</strong><p>Mỗi ngày điểm danh được 1 bịch đồ ăn, đủ 7 ngày liền được 3 bịch. Qua một bài mới cũng được 1 bịch.</p>${ck ? '' : btn('checkin', 'Điểm danh', 'blue')}</div></div></div>
${healthCard()}
<section><h2 class="h3">Mặt của ${esc(S.name)}</h2><div class="faces">${Object.entries(EXPR).map(([k, t]) => `<button data-act="face" data-e="${k}">${drawPet(k, 130)}<small>${t}</small></button>`).join('')}</div></section>`;
  }
};
const bar = (p, t) => `<div class="bar"><a href="#home" aria-label="Thoát về lộ trình">✕</a><div><i style="width:${p}%"></i></div><strong>${t}</strong></div>`;
function pianoFor(o) {
  const ms = parseSpec(o.s, o.k || 0, o.c || 't').flatMap(c => c.bar ? [] : colMidis(c)), hl = {};
  ms.forEach(m => hl[m] = '#A9D4FF');
  return piano(Math.floor(Math.min(...ms) / 12) * 12, Math.max(Math.floor(Math.max(...ms) / 12) * 12 + 11, Math.floor(Math.min(...ms) / 12) * 12 + 23), { hl, h: 150 });
}
function healthCard() {
  const h = health(), pos = Math.max(0, Math.min(100, (S.kg - 2) / 6 * 100)), cell = (t, v, n) => `<div><small>${t}</small><b>${v}</b><span>${n}</span></div>`;
  const hr = V.ex === 'choi' ? 'Đang chạy nhảy' : h.bpm < 130 ? 'Chậm, yếu' : h.bpm > 175 ? 'Nhanh, tim mệt' : h.bpm > 165 ? 'Hơi nhanh' : 'Bình thường', tp = h.temp < 38 ? 'Hơi lạnh' : h.temp > 39.2 ? 'Sốt' : 'Bình thường';
  return `<section class="health"><div class="row"><h2 class="h3">Sổ sức khỏe</h2><strong class="pill ${h.c}">${h.st}</strong></div>
<div class="scale" role="img" aria-label="Cân nặng ${vn(S.kg)} kg, mức ${h.st}"><i style="left:${pos}%"></i><span style="width:13.3%">Nguy</span><span style="width:11.7%">Ốm</span><span style="width:25%">Khỏe</span><span style="width:20%">Mập</span><span style="width:30%">Béo phì</span></div>
<div class="cells">${cell('Cân nặng', vn(S.kg, 2) + ' kg', 'Chuẩn 3,5 tới 5')}${cell('Chiều cao', vn(h.cm) + ' cm', 'Lớn dần theo ngày')}${cell('Vòng bụng', vn(h.waist, 0) + ' cm', S.kg > 5 ? 'Bụng bự' : S.kg < 3.5 ? 'Tóp lại' : 'Vừa vặn')}
${cell('Nhịp tim', `<em style="animation-duration:${(60 / h.bpm).toFixed(2)}s">♥</em> ${h.bpm}`, hr)}${cell('Nhiệt độ', vn(h.temp) + ' °C', tp)}${cell('Bệnh', h.disease, S.sick ? medOn() ? 'Đã uống thuốc hôm nay' : 'Cần uống thuốc' : `Nuôi được ${h.days + 1} ngày`)}</div><p>${h.tip}</p></section>`;
}
function idleEx() { const h = new Date().getHours(); return S.sick && !medOn() ? 'benh' : fullNow() < 25 ? 'doi_bung' : h >= 23 || h < 6 ? 'buon_ngu' : S.love > 40 ? 'vui' : 'doi'; }

function render() {
  // giữ vị trí cuộn ngang của khuông và đàn khi vẽ lại
  const keep = [...app.querySelectorAll('.staffbox,.kbwrap')].map(e => e.scrollLeft);
  app.innerHTML = VIEWS[view]();
  if (V.keep) app.querySelectorAll('.staffbox,.kbwrap').forEach((e, i) => { e.scrollLeft = keep[i] || 0; });
  $('#streak').textContent = streakNow() ? streakNow() + ' ngày liền' : 'Chưa có chuỗi';
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.v === view));
  if (view === 'home') { const n = app.querySelector('.node.cur'); if (n) { const sc = n.closest('.scroll'); sc.scrollLeft = n.closest('li').offsetLeft - sc.clientWidth / 2 + 60; } }
}

function startQuiz() { view = 'quiz'; Object.assign(V, { qs: makeTest(V.l.q, V.l.test ? 12 : 6), q: 0, ok: 0, picked: null, gift: false, keep: false }); }
function answer(v) {
  const Q = V.qs[V.q]; if (V.picked !== null) return;
  V.picked = v; const ok = v === Q.right; if (ok) V.ok++;
  V.line = pick(SAY[ok ? 'cheer' : 'gian']); V.keep = true;
  if (Q.st && !Q.press && !/r\/1/.test(Q.st.s)) playCols(parseSpec(Q.st.s, Q.st.k || 0, Q.st.c || 't'));
  render();
}
function finishQuiz() {
  const pc = Math.round(V.ok / V.qs.length * 100);
  if (pc >= 80) { if (!S.done[V.id]) { V.gift = true; S.bags++; } S.done[V.id] = Math.max(S.done[V.id] || 0, pc); save(); }
}

function newPassage(reset) {
  const o = makePassage(V.lv, V.clef), cols = parseSpec(o.s, o.k, o.c), reqs = cols.filter(c => !c.bar).map(colMidis), all = reqs.flat();
  let lo = Math.floor(Math.min(...all) / 12) * 12, hi = Math.floor(Math.max(...all) / 12) * 12 + 11;
  if (hi - lo < 23) { if (o.c === 'b') lo -= 12; else hi += 12; }
  if (reset) { clearInterval(V.iv); Object.assign(V, { iv: null, good: 0, tot: 0, run: 0, left: 60, over: false }); }
  Object.assign(V, { P: { o, cols, reqs, lo, hi }, cur: 0, hit: [], tries: 0, bad: 0, msg: '', ex: 'doi', keep: false });
  later(() => { // đưa đàn tới vùng nốt cần bấm trên màn hình nhỏ
    const w = app.querySelector('.kbwrap'), k = w && w.querySelector(`[data-m="${Math.min(...reqs[0])}"]`); if (k && w.scrollWidth > w.clientWidth) w.scrollLeft = k.offsetLeft - 40;
  }, 30);
}
const nameM = m => { const i = SEMI.indexOf(m % 12); return i >= 0 ? DO[i] : DO[SEMI.indexOf(m % 12 - 1)] + '♯'; };
function pressPractice(m) {
  tone(m);
  if (V.over || V.cur >= V.P.reqs.length) return;
  if (V.timed && !V.iv) V.iv = setInterval(() => {
    V.left--; const c = $('#clock'); if (c) c.textContent = V.left;
    if (V.left <= 0) { clearInterval(V.iv); V.over = true; V.bad = 0; V.ex = V.good / Math.max(1, V.tot) >= 0.8 ? 'vui' : 'gian'; render(); }
  }, 1000);
  const req = V.P.reqs[V.cur]; V.keep = true; V.bad = 0;
  if (V.hit.includes(m)) return;
  if (!req.includes(m)) {
    if (!V.tries) { const t = req.find(x => !V.hit.includes(x)); S.miss[nameM(t)] = (S.miss[nameM(t)] || 0) + 1; save(); }
    V.tries++; V.bad = m; V.run = 0; V.ex = 'gian';
    V.msg = req.some(x => x % 12 === m % 12) ? 'Đúng tên nhưng lệch quãng tám.' : V.tries >= 2 ? 'Phím đúng đang sáng xanh dương đó.' : pick(SAY.gian);
  } else {
    V.hit.push(m);
    if (V.hit.length === req.length) {
      V.tot++; if (!V.tries) { V.good++; V.run++; V.ex = V.run >= 8 ? 'me' : 'vui'; V.msg = V.run >= 8 ? V.run + ' lần liền không sai!' : pick(SAY.cheer); } else { V.ex = 'doi'; V.msg = 'Rồi, tiếp nè.'; }
      V.cur++; V.hit = []; V.tries = 0;
      if (V.cur >= V.P.reqs.length && V.timed) { const { ex, msg } = V; newPassage(false); V.ex = ex; V.msg = msg; }
    }
  }
  render();
  const c = app.querySelector('.staffbox'), r = c && c.querySelector('rect[fill="#BFE0FF"]');
  if (r && c.scrollWidth > c.clientWidth) { const b = r.getBoundingClientRect(), p = c.getBoundingClientRect(); if (b.right > p.right - 40 || b.left < p.left) c.scrollLeft += b.left - p.left - 60; }
}

function mood(ex, say, ms = 2400, hand = false) {
  timers.forEach(clearTimeout); timers = [];
  Object.assign(V, { ex, say, hand }); render();
  if (ms) later(() => { Object.assign(V, { ex: idleEx(), say: '', hand: false }); render(); }, ms);
}
const love = n => { S.love = Math.max(0, S.love + n); save(); };

const ACT = {
  chap(e) { V.ch = +e.dataset.i; render(); app.querySelector('.path').closest('section').scrollIntoView({ block: 'start' }); },
  golv(e) { S.lv = +e.dataset.i; save(); go('#practice'); },
  free(e) { S.free = e.checked; save(); render(); },
  checkin() {
    if (S.last === today()) return;
    S.streak = streakNow() + 1; S.last = today(); const n = S.streak % 7 === 0 ? 3 : 1; S.bags += n; love(5);
    if (view === 'pet') mood('me', `Được ${n} bịch đồ ăn! ${SAY.love[0]}`, 3000); else go('#pet');
  },
  step() { if (V.i < V.l.s.length - 1) V.i++; else startQuiz(); render(); scrollTo(0, 0); },
  prev() { V.i--; render(); },
  listen() { const o = V.l.s[V.i][2]; playCols(parseSpec(o.s, o.k || 0, o.c || 't')); },
  pick(e) { answer(V.qs[V.q].choices[+e.dataset.i]); },
  nextq() { V.q++; V.picked = null; V.keep = false; if (V.q >= V.qs.length) finishQuiz(); render(); scrollTo(0, 0); },
  again() { startQuiz(); render(); scrollTo(0, 0); },
  relearn() { view = 'lesson'; V.i = 0; render(); scrollTo(0, 0); },
  key(e) {
    const m = +e.dataset.m;
    if (view === 'practice') return pressPractice(m);
    tone(m);
    if (view === 'quiz' && V.qs[V.q].press && V.picked === null) { V.pk = m; answer(m === V.qs[V.q].press ? V.qs[V.q].right : 'sai'); }
  },
  set(e) { const { k, v } = e.dataset; V[k] = v === 'true' ? true : v === 'false' ? false : v; if (k === 'names') { S.names = V.names; } else { if (k === 'clef') S.clef = v; newPassage(true); } save(); render(); },
  lv(e) { V.lv = S.lv = +e.dataset.i; save(); newPassage(true); render(); },
  fresh() { newPassage(V.over || !V.timed ? true : false); render(); },
  replay() { playCols(V.P.cols, 0.7); },
  clearmiss() { S.miss = {}; save(); render(); },
  open() {
    if (!S.bags) return mood('doi', SAY.none[0]);
    if (S.tray.length > 5) return mood('doi', 'Khay đầy rồi, cho ăn bớt đi.');
    S.bags--; for (let i = 0; i < 3; i++) S.tray.push(Math.random() < 0.1 ? FOODS.length - 1 : R(FOODS.length - 1));
    save(); mood('me', pick(SAY.open), 4000);
  },
  pat() { if (V.ex === 'mat_kinh') return; love(1); mood(S.love > 25 ? 'me' : 'vui', pick(SAY.pat)); },
  poke() { mood('gian', pick(SAY.poke), 2600, true); },
  glasses() { if (V.ex === 'mat_kinh') mood('doi', SAY.back[0]); else mood('mat_kinh', pick(SAY.glasses), 6000); },
  play() {
    tick(); if (fullNow() < 10) return mood('doi_bung', SAY.weak[0]);
    S.full -= 6; if (S.kg > 3.8) S.kg = Math.max(3.8, S.kg - 0.05); love(2); tick();
    mood('choi', pick(SAY.play), 3500);
  },
  med() {
    if (!S.sick) return mood('doi', SAY.medNo[0]); if (medOn()) return mood('doi', SAY.medWait[0]);
    S.med = Date.now() + 864e5; save(); mood('gian', SAY.med[0], 2600);
  },
  sing() { love(2); playCols(parseSpec('E4/4 E4/4 F4/4 G4/4 G4/4 F4/4 E4/4 D4/4 C4/4 C4/4 D4/4 E4/4 E4/4. D4/8 D4/2'), 0.4); mood('hat', pick(SAY.sing), 6400); },
  face(e) { mood(e.dataset.e, EXPR[e.dataset.e], 3000); scrollTo(0, 0); },
  rename() { V.edit = !V.edit; if (!V.edit) { const n = $('#petname').value.trim().slice(0, 16); if (n) S.name = n; save(); } render(); if (V.edit) $('#petname').select(); }
};
// ---- Kéo thả đồ ăn vào miệng ----
const foodSvg = i => `<svg viewBox="-12 -16 104 96" width="72" height="66" aria-hidden="true">${FOODS[i][3]}</svg>`;
function setFace(ex, say) { // đổi mặt mà không vẽ lại cả trang, để không ngắt lúc đang kéo
  if (V.ex !== ex) { V.ex = ex; $('.petbtn').innerHTML = drawPet(ex, 460); }
  if (say) { V.say = say; $('.bubble').textContent = say; }
}
function mouthAt() { const r = $('.petbtn svg').getBoundingClientRect(); return { x: r.left + r.width * MOUTH_AT[0], y: r.top + r.height * MOUTH_AT[1], near: r.width * 0.3 }; }
function look(x, y) { // con ngươi nhìn theo tay
  const r = $('.petbtn svg'); if (!r) return;
  const b = r.getBoundingClientRect(), dx = x - b.left - b.width * EYE_AT[0], dy = y - b.top - b.height * EYE_AT[1], d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 120) * 9;
  r.querySelectorAll('.pu').forEach(p => p.setAttribute('transform', `translate(${(dx / d * k).toFixed(1)} ${(dy / d * k).toFixed(1)})`));
}
function eat(i) {
  const f = S.tray[i]; if (f === undefined) return;
  tick();
  const [, v, ok] = FOODS[f], full = fullNow(), over = ok && full >= 85; // ăn lúc đang no thì thành mỡ, trừ cà rốt
  S.kg = Math.min(9, S.kg + (over ? v * 0.008 : ok ? 0.01 : 0));
  S.tray.splice(i, 1); S.full = Math.min(100, full + Math.round(v * 0.6)); S.at = Date.now(); love(ok ? 3 : 1); tick();
  if (ok) { mood('an', over ? pick(S.kg > 5 ? SAY.fat : SAY.full) : pick(SAY.yum), 2600); [0, 0.25, 0.5].forEach(t => tone(50, t, 0.08, 0.12)); }
  else mood('gian', SAY.yuck[0], 2800);
}
let drag = null;
function endDrag() { if (!drag) return; drag.g.remove(); drag = null; app.querySelectorAll('.food').forEach(e => e.classList.remove('held')); }
document.addEventListener('pointerdown', ev => {
  const e = ev.target.closest('[data-food]'); if (!e || drag || ev.button) return;
  ev.preventDefault(); timers.forEach(clearTimeout); timers = [];
  const g = document.createElement('div'); g.className = 'ghost'; g.innerHTML = foodSvg(S.tray[+e.dataset.food]);
  document.body.append(g); e.classList.add('held');
  drag = { i: +e.dataset.food, id: ev.pointerId, x: ev.clientX, y: ev.clientY, g, moved: false };
  g.style.transform = `translate(${ev.clientX}px,${ev.clientY}px)`;
});
document.addEventListener('pointermove', ev => {
  if (view !== 'pet') return;
  look(ev.clientX, ev.clientY);
  if (!drag || ev.pointerId !== drag.id) return;
  if (Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) > 6) drag.moved = true;
  drag.g.style.transform = `translate(${ev.clientX}px,${ev.clientY}px)`;
  if (!drag.moved) return;
  const m = mouthAt(), near = Math.hypot(ev.clientX - m.x, ev.clientY - m.y) < m.near;
  if (near && V.ex !== 'ha') setFace('ha', SAY.want[0]); else if (!near && V.ex !== 'bat_ngo') setFace('bat_ngo', SAY.want[1]);
});
document.addEventListener('pointerup', ev => {
  if (!drag || ev.pointerId !== drag.id) return;
  const { i, moved, g } = drag, m = mouthAt(), hit = !moved || Math.hypot(ev.clientX - m.x, ev.clientY - m.y) < m.near;
  if (!hit) { endDrag(); return mood('doi', pick(SAY.miss)); }
  drag.id = null; g.classList.add('in'); g.style.transform = `translate(${m.x}px,${m.y}px) scale(.15)`;
  if (!moved) setFace('ha');
  const from = view; setTimeout(() => { endDrag(); if (view === from) eat(i); }, 240);
});
document.addEventListener('pointercancel', () => { if (drag && drag.id !== null) { endDrag(); if (view === 'pet') mood(idleEx(), '', 0); } });
addEventListener('hashchange', endDrag);
document.addEventListener('keydown', ev => { if (ev.target.id === 'petname' && ev.key === 'Enter') ACT.rename(); });
document.addEventListener('click', ev => { const e = ev.target.closest('[data-food]'); if (e && ev.detail === 0) eat(+e.dataset.food); }); // bàn phím
document.addEventListener('click', ev => { const e = ev.target.closest('[data-act]'); if (e && e.dataset.act !== 'free') ACT[e.dataset.act](e); });
document.addEventListener('change', ev => { if (ev.target.dataset.act === 'free') ACT.free(ev.target); });
addEventListener('hashchange', route);
$('#logo').innerHTML = frog(38) + 'Nốt Nhỏ';
$('#nav').innerHTML = [['book', 'Lộ trình', 'home'], ['note', 'Luyện đọc nốt', 'practice'], ['heart', 'Pet', 'pet']].map(([i, t, v]) => `<a href="#${v}" data-v="${v}">${ic(i)}${t}</a>`).join('');
$('#fire').innerHTML = ic('fire', 24);
route();

// Dùng được khi mất mạng (bản trên web; app Android đã có sẵn file bên trong)
if ('serviceWorker' in navigator && location.protocol === 'https:' && !window.Capacitor) navigator.serviceWorker.register('sw.js').catch(() => {});
