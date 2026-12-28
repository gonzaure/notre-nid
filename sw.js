// Service worker minimal : il permet à Chrome de proposer « Installer l'application ».
// Il ne garde rien en cache : Notre Nid est toujours chargé en direct.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
