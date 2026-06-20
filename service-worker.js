/* ==========================================================================
   service-worker.js
   --------------------------------------------------------------------------
   This file lets the tribute site:
     1. Be installed as an app icon on a phone's home screen (PWA).
     2. Keep working even with no internet connection, once it has been
        opened at least once, by caching the core files locally.
   You should NOT need to edit this file. If you add new image, video, or
   audio files, you don't need to list them here — they'll load normally
   when there's an internet connection, and the core app shell (this list
   below) is what keeps working offline.
   ========================================================================== */

const CACHE_NAME = "for-dad-tribute-v1";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/images/hero.jpg",
];

// Install: cache the core "app shell" so the site can open offline.
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {
      // If a listed file is missing (e.g. you haven't added hero.jpg yet),
      // installation still proceeds — it just won't be pre-cached.
    })
  );
  self.skipWaiting();
});

// Activate: clear out any old cache versions.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: try the network first (so you always get your latest edits while
// online), and fall back to the cache if there's no connection.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
