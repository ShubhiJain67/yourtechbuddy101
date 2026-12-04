/* YourTechBuddy service worker: shows a pop-up when a new video goes live.
   The push itself carries no data; this worker asks the site's API for the latest notification and shows it.
   Registered by assets/ytb.js as /sw.js?api=<API base>. */
const API = new URL(self.location.href).searchParams.get('api') || '';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  e.waitUntil((async () => {
    let n = null;
    try { const r = await fetch(API + '/api/notifications/latest', { cache: 'no-store' }); n = (await r.json()).item; } catch {}
    const title = n ? n.title : 'New video on YourTechBuddy';
    return self.registration.showNotification(title, {
      body: n ? n.body : 'A new lesson is live. Tap to watch.',
      icon: '/assets/apple-touch-icon.png',
      badge: '/assets/favicon.png',
      image: n && n.image ? n.image : undefined,
      tag: n ? 'ytb-' + n.id : 'ytb-new',
      data: { url: n ? n.url : '/' },
    });
  })());
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '/', self.location.origin).href;
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const same = all.find((c) => c.url === url);
    if (same) return same.focus();
    return self.clients.openWindow(url);
  })());
});
