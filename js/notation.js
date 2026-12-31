// Vẽ khuông nhạc bằng SVG + âm thanh.
// Cú pháp: "C4/4 D4/8 E4/8_ | C4+E4+G4/2 r/4"  (nốt/trường độ, _ nối móc với nốt trước, . chấm dôi, ~ nối sang nốt sau)
// Hai tay: "E5/4&C3+G3/4". Ký hiệu thêm: !st !ac !tn !fm !ar !s !e !t:chữ_trên !b:chữ_dưới
const DO = ['Đồ', 'Rê', 'Mi', 'Pha', 'Son', 'La', 'Si'], AB = 'CDEFGAB', SEMI = [0, 2, 4, 5, 7, 9, 11];
const SH = [3, 0, 4, 1, 5, 2, 6], FL = [6, 2, 5, 1, 4, 0, 3];
const SHPOS = [38, 35, 39, 36, 33, 37, 34], FLPOS = [34, 37, 33, 36, 32, 35, 31];
const ACC = { '#': 1, b: -1, n: 0, '##': 2, bb: -2 };
const keyAlt = (k, i) => k > 0 && SH.slice(0, k).includes(i) ? 1 : k < 0 && FL.slice(0, -k).includes(i) ? -1 : 0;
const dName = d => AB[d % 7] + Math.floor(d / 7);

function parseNote(s) {
  const m = /^([A-G])(##|bb|#|b|n)?(\d)$/.exec(s);
  if (!m) throw new Error('Nốt sai: ' + s);
  return { d: m[3] * 7 + AB.indexOf(m[1]), acc: m[2] || '' };
}
const midiOf = (d, alt) => 12 * (Math.floor(d / 7) + 1) + SEMI[d % 7] + alt;

function parseSpec(spec, key = 0, clef = 't') {
  let mem = {};
  return spec.trim().split(/\s+/).map(tok => {
    if (/^[|:]+$/.test(tok)) { mem = {}; return { bar: tok }; }
    const [body, ...mods] = tok.split('!'), hands = body.split('&');
    const part = (p, h) => {
      const m = /^([^/]+)\/(\d+)(\.?)(_?)(~?)$/.exec(p);
      if (!m) throw new Error('Token sai: ' + tok);
      const notes = m[1] === 'r' ? [] : m[1].split('+').map(s => {
        const n = parseNote(s), mk = h + n.d;
        if (n.acc) mem[mk] = ACC[n.acc];
        n.midi = midiOf(n.d, mk in mem ? mem[mk] : keyAlt(key, n.d % 7));
        return n;
      }).sort((a, b) => a.d - b.d);
      return { notes, rest: m[1] === 'r', v: +m[2], dot: !!m[3], join: !!m[4], tie: !!m[5] };
    };
    const c = { mods };
    if (hands.length > 1) { if (hands[0]) c.t = part(hands[0], 't'); if (hands[1]) c.b = part(hands[1], 'b'); }
    else c[clef === 'b' ? 'b' : 't'] = part(hands[0], clef);
    return c;
  });
}
const colMidis = c => [...new Set([...(c.t ? c.t.notes : []), ...(c.b ? c.b.notes : [])].map(n => n.midi))];

function accSvg(a, x, y) {
  const st = (d, w) => `<path d="${d}" stroke="currentColor" stroke-width="${w}" fill="none"/>`;
  if (a === '#') return st(`M${x - 2} ${y - 9}v19M${x + 2} ${y - 10}v19`, 1.3) + st(`M${x - 5} ${y - 2}l10-3M${x - 5} ${y + 5}l10-3`, 2.6);
  if (a === 'b') return st(`M${x - 3} ${y - 15}v20c5-3 9-7 7-10c-2-3-6-1-7 2`, 1.7);
  if (a === 'n') return st(`M${x - 3} ${y - 11}v16M${x + 3} ${y - 5}v16`, 1.3) + st(`M${x - 3} ${y - 3}l6-2M${x - 3} ${y + 5}l6-2`, 2.6);
  if (a === '##') return st(`M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8`, 2.2);
  return accSvg('b', x - 4, y) + accSvg('b', x + 4, y);
}
function restSvg(v, x, m) { // m = y dòng giữa
  if (v === 1) return `<rect x="${x - 7}" y="${m - 12}" width="14" height="6" fill="currentColor"/>`;
  if (v === 2) return `<rect x="${x - 7}" y="${m - 6}" width="14" height="6" fill="currentColor"/>`;
  if (v === 4) return `<path d="M${x - 3} ${m - 17}l7 10c-5 4-5 7 1 13c-7-3-10 2-3 9" stroke="currentColor" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  const one = (dx, dy) => `<circle cx="${x - 4 + dx}" cy="${m - 7 + dy}" r="3" fill="currentColor"/><path d="M${x - 4 + dx} ${m - 6 + dy}c4 3 8 0 9-4" stroke="currentColor" stroke-width="1.8" fill="none"/>`;
  return one(0, 0) + (v >= 16 ? one(-3, 12) : '') + `<path d="M${x + 5} ${m - 10}L${x - (v >= 16 ? 4 : 1)} ${m + (v >= 16 ? 22 : 12)}" stroke="currentColor" stroke-width="1.8"/>`;
}

function staff(o) {
  const key = o.k || 0, clef = o.c || 't', grand = clef === 'g', cols = o.cols || parseSpec(o.s || '', key, clef);
  const BOT = { t: 88, b: grand ? 194 : 88 }, REF = { t: 30, b: 18 }, hands = grand ? ['t', 'b'] : [clef];
  const Y = (h, d) => BOT[h] - (d - REF[h]) * 6;
  let lo = 16, hi = (grand ? 194 : 88) + 22, out = '', bg = '', x = 14;
  const see = y => { lo = Math.min(lo, y - 8); hi = Math.max(hi, y + 8); };
  const line = (x1, y1, x2, y2, w = 1.4) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="currentColor" stroke-width="${w}"/>`;
  hands.forEach(h => out += `<text x="16" y="${BOT[h] - 48 + CLEFDY}" font-family="'Noto Music'" font-size="48" fill="currentColor">${h === 't' ? '𝄞' : '𝄢'}</text>`);
  x = 54;
  const kp = key > 0 ? SHPOS.slice(0, key) : FLPOS.slice(0, -key);
  kp.forEach((d, i) => hands.forEach(h => out += accSvg(key > 0 ? '#' : 'b', x + 4 + i * 9, Y(h, h === 'b' ? d - 14 : d))));
  x += kp.length * 9 + (kp.length ? 8 : 0);
  if (o.m) { const [a, b] = o.m.split('/'); hands.forEach(h => out += `<text x="${x + 8}" y="${BOT[h] - 26}" class="ts">${a}</text><text x="${x + 8}" y="${BOT[h] - 2}" class="ts">${b}</text>`); x += 26; }
  x += 6;
  const top0 = 40, botAll = grand ? 194 : 88;
  const groups = { t: [], b: [] }, ties = { t: null, b: null };
  let ci = -1, slur = null;
  cols.forEach(c => {
    if (c.bar) {
      const dots = dx => hands.map(h => `<circle cx="${x + dx}" cy="${BOT[h] - 30}" r="2.4" fill="currentColor"/><circle cx="${x + dx}" cy="${BOT[h] - 18}" r="2.4" fill="currentColor"/>`).join('');
      if (c.bar === ':|') out += dots(-8) + line(x - 2, top0, x - 2, botAll) + line(x + 3, top0, x + 3, botAll, 4);
      else if (c.bar === '|:') out += line(x - 3, top0, x - 3, botAll, 4) + line(x + 2, top0, x + 2, botAll) + dots(8);
      else if (c.bar === '||') out += line(x - 3, top0, x - 3, botAll) + line(x + 1, top0, x + 1, botAll);
      else out += line(x, top0, x, botAll);
      x += 16; return;
    }
    ci++;
    const maxAcc = Math.max(0, ...hands.map(h => c[h] ? Math.min(3, c[h].notes.filter(n => n.acc).length) : 0));
    const vmin = Math.max(...hands.map(h => c[h] ? c[h].v : 1));
    x += 10 + maxAcc * 10;
    const cx = x + 4, color = o.done > ci ? '#17744A' : o.cur === ci ? '#1B5FB8' : null;
    if (o.cur === ci) bg = `<rect x="${cx - 16 - maxAcc * 10}" y="@LO" width="${36 + maxAcc * 10}" height="@H" rx="8" fill="#BFE0FF"/>`;
    let cs = '', topY = 999, tip = 40, lowY = BOT[hands[hands.length - 1]];
    hands.forEach(h => {
      const p = c[h]; if (!p) return;
      const mid = BOT[h] - 24;
      if (p.rest) { cs += restSvg(p.v, cx, mid); if (p.dot) cs += `<circle cx="${cx + 13}" cy="${mid - 6}" r="2" fill="currentColor"/>`; return; }
      const ys = p.notes.map(n => Y(h, n.d)), yT = Math.min(...ys), yB = Math.max(...ys);
      ys.forEach(see); topY = Math.min(topY, yT); lowY = Math.max(lowY, yB);
      const up = (yT + yB) / 2 > mid;
      if (h === hands[0]) tip = Math.min(40, up && p.v > 1 ? yT - 36 : yT - 8);
      let prev = null, shifted = false, ai = 0;
      p.notes.forEach((n, i) => {
        const y = ys[i], sh = prev !== null && n.d - prev === 1 && !shifted; shifted = sh; prev = n.d;
        const nx = cx + (sh ? 12 : 0);
        for (let l = BOT[h] + 12; l <= y; l += 12) cs += line(nx - 11, l, nx + 11, l);
        for (let l = BOT[h] - 60; l >= y; l -= 12) cs += line(nx - 11, l, nx + 11, l);
        const hollow = p.v <= 2;
        cs += `<ellipse cx="${nx}" cy="${y}" rx="${p.v === 1 ? 8 : 7}" ry="5" transform="rotate(${p.v === 1 ? 0 : -18} ${nx} ${y})" fill="${hollow ? '#fff' : 'currentColor'}" stroke="currentColor" stroke-width="${hollow ? 2.2 : 0.6}"/>`;
        if (n.acc) cs += accSvg(n.acc, cx - 16 - (ai++ % 3) * 10, y);
        if (p.dot) cs += `<circle cx="${nx + 13}" cy="${y - (((n.d - REF[h]) % 2) === 0 ? 5 : 0)}" r="2" fill="currentColor"/>`;
      });
      if (ties[h]) { const t = ties[h]; t.ys.forEach(y => out += `<path d="M${t.x + 6} ${y + 8}Q${(t.x + cx) / 2} ${y + 17} ${cx - 6} ${y + 8}" stroke="currentColor" stroke-width="1.8" fill="none"/>`); ties[h] = null; }
      if (p.tie) ties[h] = { x: cx, ys };
      if (p.v > 1) {
        const it = { cx, yT, yB, up, v: p.v, color };
        if (p.join && groups[h].length) groups[h][groups[h].length - 1].push(it); else groups[h].push([it]);
      }
    });
    c.mods.forEach(m => {
      const ay = Math.max(lowY, 0) + 14, ty = tip - 12; // phía trên cả đuôi nốt
      if (m === 'st') { const p = c.t || c.b, h = c.t ? 't' : 'b', u = (Math.min(...p.notes.map(n => Y(h, n.d))) > BOT[h] - 24), yy = u ? Y(h, p.notes[0].d) + 11 : Y(h, p.notes[p.notes.length - 1].d) - 11; cs += `<circle cx="${cx}" cy="${yy}" r="2.3" fill="currentColor"/>`; }
      if (m === 'tn') cs += line(cx - 6, ay, cx + 6, ay, 2.4), see(ay);
      if (m === 'ac') cs += `<path d="M${cx - 7} ${ay - 4}l14 4l-14 4" stroke="currentColor" stroke-width="1.8" fill="none"/>`, see(ay);
      if (m === 'fm') cs += `<path d="M${cx - 9} ${ty}a9 9 0 0 1 18 0" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="${cx}" cy="${ty - 2}" r="2" fill="currentColor"/>`, see(ty - 10);
      if (m === 'ar') { let d = `M${cx - 14} ${topY - 6}`; for (let y = topY - 6; y < lowY + 4; y += 8) d += 'q4 2 0 4q-4 2 0 4'; cs += `<path d="${d}" stroke="currentColor" stroke-width="1.8" fill="none"/>`; }
      if (m.startsWith('t:')) cs += `<text x="${cx}" y="${ty}" class="tx">${m.slice(2).replace(/_/g, ' ')}</text>`, see(ty - 10);
      if (m.startsWith('b:')) cs += `<text x="${cx}" y="${Math.max(lowY, BOT[hands[0]]) + 24}" class="tx dy">${m.slice(2).replace(/_/g, ' ')}</text>`, see(Math.max(lowY, BOT[hands[0]]) + 26);
      if (m === 's') slur = { cx, y: ty };
      if (m === 'e' && slur) { const y = Math.min(slur.y, ty); out += `<path d="M${slur.cx} ${y + 10}Q${(slur.cx + cx) / 2} ${y - 10} ${cx} ${y + 10}" stroke="currentColor" stroke-width="2" fill="none"/>`; see(y - 4); slur = null; }
    });
    out += color ? `<g style="color:${color}">${cs}</g>` : cs;
    const w = vmin === 1 ? 52 : vmin === 2 ? 44 : vmin === 4 ? 32 : 25;
    x = cx + w - (o.tight ? 4 : 0);
  });
  // đuôi nốt, móc, xà ngang
  hands.forEach(h => groups[h].forEach(g => {
    const mid = BOT[h] - 24, avg = g.reduce((s, i) => s + (i.yT + i.yB) / 2, 0) / g.length, up = g.length > 1 ? avg > mid : g[0].up;
    const end = up ? Math.min(...g.map(i => i.yT)) - 34 : Math.max(...g.map(i => i.yB)) + 34;
    see(end);
    g.forEach(i => {
      const sx = i.cx + (up ? 6.4 : -6.4);
      let s = line(sx, up ? i.yB - 2 : i.yT + 2, sx, end, 1.7);
      if (g.length === 1 && i.v >= 8) for (let f = 0; f < (i.v >= 16 ? 2 : 1); f++) {
        const fy = end + (up ? 1 : -1) * f * 8, q = up ? 1 : -1;
        s += `<path d="M${sx} ${fy}c1 ${8 * q} 12 ${9 * q} 7 ${21 * q}c1 ${-8 * q}-4 ${-11 * q}-7 ${-12 * q}z" fill="currentColor"/>`;
      }
      out += i.color ? `<g style="color:${i.color}">${s}</g>` : s;
    });
    if (g.length > 1) {
      const X = i => i.cx + (up ? 6.4 : -6.4), q = up ? 1 : -1;
      out += line(X(g[0]) - 0.8, end + 2 * q, X(g[g.length - 1]) + 0.8, end + 2 * q, 5);
      g.forEach((i, n) => { if (i.v < 16) return; const nb = g[n + 1] && g[n + 1].v >= 16 ? g[n + 1] : null; if (nb) out += line(X(i) - 0.8, end + 10 * q, X(nb) + 0.8, end + 10 * q, 5); else if (!(g[n - 1] && g[n - 1].v >= 16)) out += line(X(i), end + 10 * q, X(i) - 8, end + 10 * q, 5); });
    }
  }));
  const W = Math.max(x + 6, o.w || 210);
  let lines = '';
  hands.forEach(h => { for (let i = 0; i < 5; i++) lines += line(10, BOT[h] - i * 12, W - 6, BOT[h] - i * 12, 1.2); });
  if (grand) lines += line(10, 40, 10, 194, 2) + `<path d="M7 40C-2 70 9 100 0 117C9 134 -2 164 7 194" stroke="currentColor" stroke-width="2.6" fill="none"/>`;
  const H = hi - lo, z = o.z || 1.9;
  bg = bg.replace('@LO', lo + 2).replace('@H', H - 4);
  return `<div class="staffbox"><svg class="staff" role="img" aria-label="${o.alt || 'Khuông nhạc'}" viewBox="-4 ${lo} ${W + 4} ${H}" style="width:${Math.round(W * z)}px;min-width:${Math.round(Math.min(W * z, W * 1.15))}px">${bg}${lines}${out}</svg></div>`;
}
let CLEFDY = 48;

function piano(loM, hiM, o = {}) {
  const isB = m => [1, 3, 6, 8, 10].includes(m % 12), ws = [], bs = [];
  for (let m = loM; m <= hiM; m++) if (!isB(m)) ws.push(m);
  for (let m = loM; m <= hiM; m++) if (isB(m)) bs.push(m);
  const n = ws.length, hl = o.hl || {}, wi = m => SEMI.indexOf(m % 12);
  const nm = m => DO[wi(m)];
  return `<div class="kbwrap"><div class="kb" style="min-width:${n * (o.min || 30)}px;height:${o.h || 170}px">${ws.map(m => `<button class="wk" data-act="key" data-m="${m}" aria-label="Phím ${nm(m)} ${Math.floor(m / 12) - 1}" style="${hl[m] ? 'background:' + hl[m] : ''}">${o.names !== false ? `<span>${nm(m)}${m === 60 ? '<b>giữa</b>' : ''}</span>` : ''}</button>`).join('')}${bs.map(m => `<button class="bk" data-act="key" data-m="${m}" aria-label="Phím đen ${nm(m - 1)} thăng" style="left:${ws.filter(w => w < m).length / n * 100}%;width:${62 / n}%;${hl[m] ? 'background:' + hl[m] : ''}"></button>`).join('')}</div></div>`;
}

let actx;
function tone(m, when = 0, len = 1.1, vol = 0.28) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    const t = actx.currentTime + when, f = 440 * 2 ** ((m - 69) / 12);
    [[1, 1, 'triangle'], [2, 0.18, 'sine']].forEach(([k, a, ty]) => {
      const os = actx.createOscillator(), g = actx.createGain();
      os.type = ty; os.frequency.value = f * k;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol * a, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      os.connect(g); g.connect(actx.destination); os.start(t); os.stop(t + len + 0.05);
    });
  } catch (e) { /* không có âm thanh thì vẫn học được */ }
}
function playCols(cols, beat = 0.55) {
  let t = 0.05; const held = {};
  cols.forEach(c => {
    if (c.bar) return;
    const durs = [];
    ['t', 'b'].forEach(h => {
      const p = c[h]; if (!p) return;
      const d = 4 / p.v * (p.dot ? 1.5 : 1) * (c.mods.includes('t:3') || c.mods.includes('x3') ? 2 / 3 : 1) * beat; durs.push(d);
      p.notes.forEach(n => { if (!held[h + n.midi]) tone(n.midi, t, Math.max(0.35, d * (c.mods.includes('st') ? 0.5 : 1.3)), p.notes.length > 2 ? 0.14 : 0.22); held[h + n.midi] = p.tie; });
    });
    t += Math.min(...durs);
  });
}
