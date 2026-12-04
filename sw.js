const CACHE_NAME = "atlxs-pwa-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./src/ATLXS-[1-1].png",
  "./src/ATLXS1.png",
  "./src/ATLXS2.png",
  "./src/ATLXS3.png",
  "./src/ATLXS4.png",
  "./src/Cash.gif",
  "./src/DEV-GIF.gif",
  "./src/PROXY SCREENSHOT.png",
  "./src/hacked.png",
  "./src/hacker.jpg",
  "./src/matrix.gif",
  "./src/trade.gif",
  "./src/trading.jpg",
  "./src/src.txt"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache the local app shell. A failed optional asset should not block installation.
    await Promise.all(APP_SHELL.map(async (url) => {
      try { await cache.add(url); } catch (error) { console.warn("Could not precache:", url, error); }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put("./index.html", response.clone());
        }
        return response;
      } catch (error) {
        return (await caches.match(request)) || (await caches.match("./index.html")) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      return Response.error();
    }
  })());
});
