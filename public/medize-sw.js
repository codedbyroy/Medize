const CACHE = 'medize-public-v1';
const pages = new Set(['/', '/catalogue', '/health-guide']);
const bundle = /^\/assets\/[\w-]+\.(?:js|css)$/;

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys
    .filter((key) => key.startsWith('medize-public-') && key !== CACHE)
    .map((key) => caches.delete(key)))));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  // Only immutable build assets and the public HTML shell are cached.
  // Workspace navigation, report files, AI calls and all APIs bypass the cache.
  if (bundle.test(url.pathname) && !url.search) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const existing = await cache.match(request);
      if (existing) return existing;
      const response = await fetch(request);
      if (response.ok && /javascript|text\/css/i.test(response.headers.get('content-type') ?? '')) {
        await cache.put(request, response.clone()).catch(() => {});
      }
      return response;
    })());
  } else if (request.mode === 'navigate' && pages.has(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request);
        if (response.ok && !response.redirected
          && response.headers.get('content-type')?.includes('text/html')) {
          await cache.put('/', response.clone()).catch(() => {});
        }
        return response;
      } catch {
        return await cache.match('/') ?? Response.error();
      }
    })());
  }
});
