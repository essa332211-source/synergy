// Mirror retired: unregister, clear caches, send open pages to the main site.
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try { var ks = await caches.keys(); await Promise.all(ks.map(function (k) { return caches.delete(k); })); } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try {
      var cs = await self.clients.matchAll({ type: 'window' });
      cs.forEach(function (c) { try { c.navigate('https://synergy-syria.github.io/synergy/'); } catch (err) {} });
    } catch (err) {}
  })());
});
self.addEventListener('fetch', function (e) { e.respondWith(fetch(e.request)); });
