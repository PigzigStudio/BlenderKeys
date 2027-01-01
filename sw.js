const CACHE_NAME = "keyhub-runtime-20270101-5";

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
  const cacheRequest = new Request(cacheKeyUrl.href, {
    method: "GET",
    headers: request.headers,
    credentials: "same-origin",
  });

  const cachePromise = caches.open(CACHE_NAME);

  if (isDocument) {
    event.respondWith((async () => {
      const cache = await cachePromise;
      try {
        // Revalidate with the server; HTTP 304 keeps repeat visits fast.
        const response = await fetch(request.url, { cache: "no-cache", credentials: "same-origin" });
        if (response.ok) await cache.put(cacheRequest, response.clone());
        return response;
      } catch (error) {
        const cachedResponse = await cache.match(cacheRequest, { ignoreSearch: true });
        if (cachedResponse) return cachedResponse;
        throw error;
      }
    })());
    return;
  }

  // App code/data: return the cached copy immediately for fast mobile loads,
  // then refresh it in the background (conditional request, usually HTTP 304).
  const cachedPromise = cachePromise.then((cache) => cache.match(cacheRequest, { ignoreSearch: true }));
  const refreshPromise = cachePromise.then(async (cache) => {
    try {
      const response = await fetch(request.url, { cache: "no-cache", credentials: "same-origin" });
      if (response.ok) await cache.put(cacheRequest, response.clone());
      return response;
    } catch {
      return null;
    }
  });
  event.respondWith((async () => {
    const cachedResponse = await cachedPromise;
    if (cachedResponse) return cachedResponse;
    const fresh = await refreshPromise;
    if (fresh) return fresh;
    throw new Error("offline and not cached");
  })());
  event.waitUntil((async () => {
    const cachedResponse = await cachedPromise;
    if (cachedResponse) await refreshPromise;
  })());
});
