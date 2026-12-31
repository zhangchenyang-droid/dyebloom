// Contract: Tools/GodotBuild/WEB.md
const prefix = 'dyebloom-pages-';
const cacheName = prefix + '22b374df7bec061bcc45';
const assets = ["index.html", "index.js", "index.wasm", "index.pck", "index.audio.worklet.js", "index.audio.position.worklet.js", "index.apple-touch-icon.png", "manifest.webmanifest", "flower-192.png", "flower-512.png"];
const base = self.registration.scope;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(name => new Request(new URL(name, base), {cache:'no-cache'})));
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(base)) return;
  const name = request.url.slice(base.length).split('?')[0] || 'index.html';
  if (!assets.includes(name)) return;
  event.respondWith(caches.open(cacheName).then(cache => cache.match(new URL(name,base)))
    .then(hit => hit || fetch(request)));
});
