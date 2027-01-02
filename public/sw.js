// Service worker: permite instalar la web como app y recibir los avisos de auroras.
// Siempre pide la versión nueva a la red y solo usa la copia guardada si no hay conexión.
// Los datos (/api/) no se guardan aquí.
const C = 'auroras-v7';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
// aviso de auroras
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { title: 'Auroras', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Auroras', {
    body: d.body || '', icon: '/icon-192.png', badge: '/icon-192.png', tag: d.tag || 'aurora', renotify: true,
    ...(d.image ? { image: d.image } : {}), ...(d.requireInteraction ? { requireInteraction: true } : {}), ...(d.vibrate ? { vibrate: d.vibrate } : {}), ...(d.actions ? { actions: d.actions } : {}),
    data: { url: d.url || '/', web: d.web || null },
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const D = e.notification.data || {}, url = new URL((e.action === 'web' && D.web) || D.url || '/', self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const w of list) if (w.url === url && 'focus' in w) return w.focus();
    return self.clients.openWindow(url);
  }));
});
