// Farma Razem – service worker (tylko do instalacji jako aplikacja, niczego nie zapisuje)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
