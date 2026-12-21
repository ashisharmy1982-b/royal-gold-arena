const SW_VERSION = "rga-pwa-v27";
const APP_CACHE = SW_VERSION + "-app";
const RUNTIME_CACHE = SW_VERSION + "-runtime";
const baseUrl = new URL("./", self.location.href);
const appShell = [
  new URL("./", baseUrl).href,
  new URL("./index.html", baseUrl).href,
  new URL("./ff-hill-climb-racing.html", baseUrl).href,
  new URL("./manifest.webmanifest", baseUrl).href,
  new URL("./icons/royal-arena.svg", baseUrl).href
];
const optionalLibraries = [
  "https://cdn.tailwindcss.com",
  "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(APP_CACHE);
    await Promise.allSettled(appShell.map(async url => {
      const response = await fetch(url, { cache: "no-store" });
      if (response.ok) await cache.put(url, response);
    }));
    await Promise.allSettled(optionalLibraries.map(async url => {
      const response = await fetch(url, { mode: "cors" });
      if (response.ok && (response.type === "cors" || response.type === "basic")) {
        await cache.put(url, response);
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("rga-pwa-") && ![APP_CACHE, RUNTIME_CACHE].includes(key)).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  // Never cache Supabase/API/auth data or realtime traffic.
  if (url.hostname.endsWith("supabase.co") || url.hostname.includes("googleapis.com") || url.hostname.includes("gstatic.com")) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const freshRequest = new Request(request, { cache: "no-store" });
        const response = await fetch(freshRequest);
        if (response.ok && url.origin === self.location.origin) {
          const cache = await caches.open(APP_CACHE);
          await cache.put(new URL("./index.html", baseUrl).href, response.clone());
        }
        return response;
      } catch (_) {
        const cache = await caches.open(APP_CACHE);
        return (await cache.match(request)) || (await cache.match(new URL("./index.html", baseUrl).href)) || Response.error();
      }
    })());
    return;
  }

  if (url.origin === self.location.origin || optionalLibraries.includes(request.url)) {
    event.respondWith((async () => {
      const cache = await caches.open(APP_CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response.ok && (response.type === "basic" || response.type === "cors")) {
          const runtime = await caches.open(RUNTIME_CACHE);
          runtime.put(request, response.clone());
        }
        return response;
      } catch (_) {
        return (await (await caches.open(RUNTIME_CACHE)).match(request)) || Response.error();
      }
    })());
  }
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || new URL("./", self.location.href).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if (client.url.startsWith(self.location.origin) && "focus" in client) {
        await client.focus();
        return;
      }
    }
    if (self.clients.openWindow) await self.clients.openWindow(targetUrl);
  })());
});
