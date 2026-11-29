// Glideology service worker: it keeps the site installable as an app.
// It does not save (cache) anything, so you always get the newest version of the site.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
