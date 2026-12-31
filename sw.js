// Có mạng thì lấy bản mới và lưu lại, mất mạng thì dùng bản đã lưu
const KHO = 'notnho', FILES = [/*FILES*/];
self.addEventListener('install', e => e.waitUntil(caches.open(KHO).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(KHO).then(k => k.put(e.request, c))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
