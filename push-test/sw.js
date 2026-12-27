// 推播測試：收到推播就顯示固定文字；點通知時打開測試頁並進入系統
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => e.waitUntil(self.registration.showNotification('超吉門市回報（測試）', { body: '推播成功！點這裡打開系統', icon: 'icon-192.png', tag: 'test', data: './?go=1' })));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL(e.notification.data || './?go=1', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async l => {
    for (const c of l) { try { await c.focus(); c.postMessage('go'); return } catch (x) {} }
    return self.clients.openWindow(url);
  }));
});
