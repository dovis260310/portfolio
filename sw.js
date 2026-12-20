const prefix = 'dovis-portfolio-' + self.registration.scope + '-';
const cacheName = prefix + 'ember-uhd-2';
const files = ['index.html','about.html','contact.html','style.css','app.js','avatar-4k.webp','ember-4k.webp','ember.js','heat.js',
  'dm.woff','title.woff','manifest.webmanifest','mark.svg','icon-192.png','icon-512.png'];
const urls = new Set(files.map(file => new URL(file,self.registration.scope).href));

self.addEventListener('install',event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll([...urls].map(url=>new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith(prefix) && k!==cacheName).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event => {
  if (event.request.method!=='GET') return;
  const url = new URL(event.request.url);
  url.hash = url.search = '';
  if (url.href===self.registration.scope) url.pathname += 'index.html';
  if (!urls.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(url.href);
    return cached || fetch(event.request);
  })());
});
