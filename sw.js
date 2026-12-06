// Mude Sistemas · service worker mínimo (necessário para instalar o app).
// Não guarda dados de clientes em cache: sempre busca na rede.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => { e.respondWith(fetch(e.request)); });
