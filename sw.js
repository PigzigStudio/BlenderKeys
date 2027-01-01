const CACHE_NAME = "keyhub-runtime-20270101-4";

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter((name) => name.startsWith("keyhub-runtime-") && name !== CACHE_NAME)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  const isDocument = request.mode === "navigate";
  const isAppCodeOrData = /\/assets\/(css|scripts|json)\//.test(url.pathname);
  if (!isDocument && !isAppCodeOrData) return;

  // Tracking parameters must not create separate offline cache entries.
  const cacheKeyUrl = new URL(request.url);
  cacheKeyUrl.search = "";
  cacheKeyUrl.hash = "";

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const freshUrl = new URL(request.url);
    freshUrl.searchParams.set("__keyhub_fresh", String(Date.now()));
    try {
      const response = await fetch(freshUrl.href, { cache: "no-store", credentials: "same-origin" });
      if (response.ok) {
        const cacheRequest = new Request(cacheKeyUrl.href, {
          method: "GET",
          headers: request.headers,
          credentials: "same-origin",
        });
        await cache.put(cacheRequest, response.clone());
      }
      return response;
    } catch (error) {
      const cachedResponse = await cache.match(request, { ignoreSearch: true });
      if (cachedResponse) return cachedResponse;
      throw error;
    }
  })());
});
