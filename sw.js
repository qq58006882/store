// 手機通知：收到就顯示；點了先記下來，入口頁一打開就直接進入系統
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {} } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.t || '超吉門市回報', { body: d.b || '有新的任務或公告，請打開系統查看', icon: 'icon-192.png', tag: d.id || 'new', renotify: true }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    try { await (await caches.open('push')).put('click', new Response(String(Date.now()))) } catch (x) {}
    for (const c of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) {
      if (!new URL(c.url).pathname.endsWith('/push-test/')) try { c.postMessage('go'); await c.focus(); return } catch (x) {}
    }
    return self.clients.openWindow(self.registration.scope + '?go=1');
  })());
});
