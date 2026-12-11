/* Offline cache for the Leonida map: the page, and every detail tile. */
const CACHE = 'leonida-map-v2';
const ASSETS = ['./', './index.html', './manifest.webmanifest',
                './icon-192.png', './icon-512.png', './icon.svg'];

/* Tiles are cached in batches so one missing file cannot fail the install. */
async function precacheTiles() {
  let list = [];
  try {
    const response = await fetch('./tiles/manifest.json');
    if (response.ok) list = await response.json();
  } catch (e) { return; }
  const cache = await caches.open(CACHE);
  const BATCH = 40;
  for (let i = 0; i < list.length; i += BATCH) {
    await Promise.allSettled(
      list.slice(i, i + BATCH).map(url => cache.add(url))
    );
  }
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS);
    await precacheTiles();
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(hit => hit || fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE).then(c => c.put(event.request, copy)).catch(() => {});
      return response;
    }).catch(() => caches.match('./index.html')))
  );
});
