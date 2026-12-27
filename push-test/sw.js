// 推播測試：收到推播就顯示固定文字；點通知時記下「要打開系統」，頁面回到前景就會處理
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const note = async patch => { const c = await caches.open('push-log'), r = await c.match('log'), o = r ? await r.json() : {}; await c.put('log', new Response(JSON.stringify({ ...o, ...patch }))) };
self.addEventListener('push', e => e.waitUntil(Promise.all([
  note({ push: Date.now() }).catch(() => {}),
  self.registration.showNotification('超吉門市回報（測試）', { body: '推播成功！點這裡打開系統', icon: 'icon-192.png', tag: 'test', data: 'push' })])));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    await note({ click: Date.now(), done: 0 }).catch(() => {});
    const l = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of l) { try { c.postMessage('go'); await c.focus(); return } catch (x) {} }
    return self.clients.openWindow(self.registration.scope);
  })());
});
