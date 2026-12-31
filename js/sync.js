// Đăng nhập và đồng bộ qua Firebase (gọi thẳng REST, không cần thư viện).
// Data luôn lưu trên máy trước; có mạng thì gộp với bản online.
const SYNC_ON = !!(FIREBASE.apiKey && FIREBASE.projectId);
let U = null; // { uid, email, refresh, token, exp, dirty, ok, expired }
try { U = JSON.parse(localStorage.getItem('notnho-user') || 'null'); } catch (e) { /* bỏ qua */ }
const saveU = () => { try { localStorage.setItem('notnho-user', JSON.stringify(U)); } catch (e) { /* chế độ ẩn danh */ } };
let syncMsg = '', syncing = null, again = false, syncT = 0;

class SyncErr extends Error { constructor(code, status) { super(code); this.code = code; this.status = status; } }
async function call(url, opt) {
  let r; try { r = await fetch(url, { cache: 'no-store', ...opt }); } catch (e) { throw new SyncErr('OFFLINE', 0); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new SyncErr(String((r.status < 500 && url.includes('firestore') ? j.error?.status : j.error?.message) || j.error?.status || 'LOI').split(' ')[0], r.status);
  return j;
}
const post = (url, body) => call(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
const auth = (act, body) => post(`https://identitytoolkit.googleapis.com/v1/accounts:${act}?key=${FIREBASE.apiKey}`, body);
async function token(u) {
  if (u.token && Date.now() < u.exp - 6e4) return u.token;
  const j = await post(`https://securetoken.googleapis.com/v1/token?key=${FIREBASE.apiKey}`, { grant_type: 'refresh_token', refresh_token: u.refresh });
  Object.assign(u, { token: j.id_token, refresh: j.refresh_token, exp: Date.now() + j.expires_in * 1000 }); if (U === u) saveU();
  return u.token;
}
const docUrl = u => `https://firestore.googleapis.com/v1/projects/${FIREBASE.projectId}/databases/(default)/documents/meo/${u.uid}`;
async function pull(u) {
  try {
    const j = await call(docUrl(u), { headers: { Authorization: 'Bearer ' + await token(u) } });
    return { data: JSON.parse(j.fields.data.stringValue), time: j.updateTime };
  } catch (e) { if (e.status === 404) return { data: null, time: null }; throw e; }
}
async function push(u, json, time) { // chỉ ghi nếu bản online chưa bị máy khác đổi từ lúc đọc
  const q = time ? 'currentDocument.updateTime=' + encodeURIComponent(time) : 'currentDocument.exists=false';
  await call(docUrl(u) + '?' + q, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + await token(u) }, body: JSON.stringify({ fields: { data: { stringValue: json } } }) });
}

// Bài đã học thì gộp (giữ điểm cao hơn); mèo lấy bản chơi gần nhất
const maxMap = (a = {}, b = {}) => { const o = { ...a }; for (const k in b) o[k] = Math.max(o[k] ?? 0, b[k]); return o; };
function merge(local, cloud, cloudFirst = false) {
  if (!cloud) return local;
  const base = cloudFirst || (cloud.act || 0) > (local.act || 0) ? cloud : local, miss = (cloud.missAt || 0) > (local.missAt || 0) ? cloud : local;
  return { ...INIT, ...base, done: maxMap(local.done, cloud.done), best: maxMap(local.best, cloud.best), miss: miss.miss, missAt: miss.missAt };
}
const sorted = o => JSON.stringify(Object.entries(o || {}).sort());
const same = (a, b) => !!b && (a.act || 0) === (b.act || 0) && (a.missAt || 0) === (b.missAt || 0) && sorted(a.done) === sorted(b.done) && sorted(a.best) === sorted(b.best);

async function round(u, cloudFirst) {
  for (let n = 0; ; n++) {
    const c = await pull(u); if (U !== u) return;
    if (c.data) { const old = JSON.stringify(S), m = merge(S, c.data, cloudFirst && n === 0); if (JSON.stringify(m) !== old) { S = m; saveLocal(); redraw(); } }
    if (same(S, c.data)) return;
    try { return await push(u, JSON.stringify(S), c.time); }
    catch (e) { if (n >= 3 || !['FAILED_PRECONDITION', 'ABORTED', 'ALREADY_EXISTS', 'NOT_FOUND'].includes(e.code)) throw e; }
  }
}
function redraw() { // có data mới từ máy kia: vẽ lại, trừ lúc đang kéo đồ ăn hoặc đang gõ
  if (drag || V.edit || !['home', 'pet', 'account'].includes(view) || document.activeElement?.tagName === 'INPUT') return;
  tick(); if (view === 'pet') Object.assign(V, { ex: idleEx(), say: '' });
  render();
}
function sync(cloudFirst = false) {
  if (!SYNC_ON || !U || U.expired) return Promise.resolve(false);
  if (syncing) { again = true; return syncing; }
  const u = U, stamp = u.dirty;
  syncing = round(u, cloudFirst).then(() => { if (U === u) { if (u.dirty === stamp) u.dirty = 0; u.ok = Date.now(); syncMsg = ''; saveU(); } return true; }).catch(e => {
    if (U !== u) return false;
    if (/TOKEN_EXPIRED|INVALID_REFRESH_TOKEN|USER_DISABLED|USER_NOT_FOUND|INVALID_GRANT/.test(e.code)) u.expired = true;
    if (e.status === 401) u.token = '';
    saveU();
    syncMsg = e.code === 'OFFLINE' ? 'Đang mất mạng, có mạng sẽ tự lưu lên.' : `Chưa lưu lên được (${e.code || 'lỗi đọc data'}), lát nữa tự thử lại.`; return false;
  }).finally(() => { syncing = null; if (view === 'account') redraw(); if (again) { again = false; syncSoon(); } });
  return syncing;
}
function syncSoon() { if (U && !U.expired) { clearTimeout(syncT); syncT = setTimeout(sync, 2500); } }
function markDirty() { if (U) { U.dirty = Math.max(Date.now(), (U.dirty || 0) + 1); saveU(); syncSoon(); } }

const AUTH_ERR = { EMAIL_EXISTS: 'Email này có tài khoản rồi, bấm Đăng nhập nha.', INVALID_LOGIN_CREDENTIALS: 'Sai email hoặc mật khẩu.', INVALID_PASSWORD: 'Sai email hoặc mật khẩu.', EMAIL_NOT_FOUND: 'Sai email hoặc mật khẩu.', INVALID_EMAIL: 'Email chưa đúng.', WEAK_PASSWORD: 'Mật khẩu cần ít nhất 6 ký tự.', TOO_MANY_ATTEMPTS_TRY_LATER: 'Thử nhiều quá rồi, đợi vài phút.', OFFLINE: 'Không có mạng.' };
const authErr = e => AUTH_ERR[e.code] || `Không được (${e.code || e.message}).`;
async function login(email, password, isNew) {
  const old = U, j = await auth(isNew ? 'signUp' : 'signInWithPassword', { email, password, returnSecureToken: true });
  if (old && old.uid !== j.localId) throw new SyncErr('KHAC_TAI_KHOAN', 0); // data trên máy là của người khác
  if (syncing) await syncing;
  U = { uid: j.localId, email: j.email, refresh: j.refreshToken, token: j.idToken, exp: Date.now() + j.expiresIn * 1000, dirty: old?.dirty || 0 }; saveU();
  return sync(!old); // máy mới: ưu tiên con mèo đang có trong tài khoản
}
async function logout(force) { // trả true nếu đã thoát; còn data chưa lưu online thì dừng lại
  if (!force) { if (syncing) await syncing; if (!await sync() || U.dirty) return false; }
  clearTimeout(syncT); U = null; saveU(); syncMsg = '';
  S = { ...INIT, done: {}, miss: {}, best: {}, tray: [], at: Date.now(), gift: 1, bags: 2, act: 0 }; saveLocal();
  return true;
}

VIEWS.account = () => {
  const box = (h, b) => `<div class="stack mid acc"><h1>${h}</h1>${b}</div>`, msg = `<p class="accmsg" role="status">${esc(V.msg || '')}</p>`;
  if (!SYNC_ON) return box('Lưu mèo online', '<p class="lead">Phần này chưa bật. Data đang được lưu trên máy này.</p>');
  if (U && !U.expired) return box('Tài khoản', `<p class="lead">Đang đăng nhập: <strong>${esc(U.email)}</strong></p>
<p>${syncMsg || (U.dirty || !U.ok ? 'Đang lưu lên...' : `Đã lưu online lúc ${new Date(U.ok).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}.`)}</p>
<p>Đăng nhập tài khoản này trên máy khác là thấy đúng ${esc(S.name)} và các bài đã học.</p>
<div class="acts">${btn('syncnow', 'Lưu ngay')}${btn('logout', V.sure ? 'Vẫn thoát, bỏ phần chưa lưu' : 'Đăng xuất', 'soft')}</div>${msg}`);
  const back = !!U;
  return box(back ? 'Đăng nhập lại' : 'Lưu mèo online', `<p class="lead">${back ? 'Phiên đăng nhập hết hạn. Data trên máy vẫn còn, nhập mật khẩu để lưu tiếp.' : 'Mỗi người một tài khoản, nuôi một con. Xài lap hay điện thoại cũng ra đúng con đó.'}</p>
<form id="accform" class="stack"><label>Email<input name="email" type="email" autocomplete="email" required value="${esc(back ? U.email : V.email || '')}" ${back ? 'readonly' : ''}></label>
<label>Mật khẩu<input name="password" type="password" autocomplete="current-password" minlength="6" required></label>
<div class="acts"><button class="btn" value="in">Đăng nhập</button>${back ? btn('logout', V.sure ? 'Vẫn thoát, bỏ phần chưa lưu' : 'Thoát tài khoản này', 'soft', 'type="button"') : '<button class="btn blue" value="new">Tạo tài khoản mới</button>'}${btn('forgot', 'Quên mật khẩu', 'soft', 'type="button"')}</div></form>${msg}
${back ? '' : `<p>Tạo mới thì ${esc(S.name)} trên máy này được lưu lên luôn. Đăng nhập vào tài khoản đã có mèo thì máy này đổi sang con mèo đó, bài đã học được gộp lại.</p>`}`);
};
Object.assign(ACT, {
  async syncnow() { await sync(); if (view === 'account') render(); },
  async logout() {
    if (V.sure || (U.expired && !U.dirty)) await logout(true);
    else if (U.expired || !await logout(false)) { V.sure = true; V.msg = 'Còn data chưa lưu lên được. Thoát bây giờ là mất phần đó.'; return render(); }
    route();
  },
  async forgot() {
    const email = $('#accform [name=email]').value.trim(); if (!email) { V.msg = 'Gõ email vào trước đã.'; return render(); }
    V.email = email; V.msg = 'Nếu email này có tài khoản thì thư đặt lại mật khẩu đã được gửi, nhớ xem cả mục Spam.';
    try { await auth('sendOobCode', { requestType: 'PASSWORD_RESET', email }); } catch (e) { if (e.code !== 'EMAIL_NOT_FOUND') V.msg = authErr(e); }
    if (view === 'account') render();
  }
});
document.addEventListener('submit', async ev => {
  if (ev.target.id !== 'accform') return; ev.preventDefault();
  const f = ev.target, email = f.email.value.trim(), pw = f.password.value, isNew = ev.submitter?.value === 'new';
  f.querySelectorAll('button').forEach(b => { b.disabled = true; }); $('.accmsg').textContent = 'Đợi chút...';
  try { await login(email, pw, isNew); V.msg = ''; } catch (e) { V.msg = authErr(e); V.email = email; }
  if (view === 'account') render();
});
if (SYNC_ON) {
  $('#nav').insertAdjacentHTML('beforeend', `<a href="#account" data-v="account">${ic('lock')}Tài khoản</a>`);
  addEventListener('online', () => sync());
  document.addEventListener('visibilitychange', () => sync()); // mở lại app thì lấy bản mới, rời app thì lưu ngay
  setInterval(() => { if (!document.hidden) sync(); }, 60000);
  sync();
}
if (location.hash === '#account') route();
