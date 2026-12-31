/* =========================================================================
   Study Hub Service Worker — Offline-First PWA Support (Vercel & GitHub Pages)
   BY Kerolos Tadros
   -------------------------------------------------------------------------
   When adding a new subject later:
     1. Add its files (e.g. "./cv/index.html", "./cv/styles.css", ...) below
     2. Bump CACHE_NAME (e.g. "study-hub-v1" -> "study-hub-v2")
   ========================================================================= */

const CACHE_NAME = "study-hub-v42";

const PRECACHE_FILES = [
  "./index.html",
  "./manifest.json",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./robotics/index.html",
  "./robotics/styles.css",
  "./robotics/app.js",
  "./robotics/data.js",
  "./robotics/assets/dh-cheatsheet.jpg",
  "./automata/index.html",
  "./automata/styles.css",
  "./automata/app.js",
  "./automata/data.js"
];

const OPTIONAL_ROUTES = [
  "./",
  "./robotics/",
  "./automata/"
];

// Install: pre-cache every core file so the whole portal + Robotics work offline immediately
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(PRECACHE_FILES);
      await Promise.allSettled(OPTIONAL_ROUTES.map((url) => cache.add(url)));
    }).then(() => self.skipWaiting())
  );
});

// Activate: remove old cache versions and take control of open tabs immediately
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Helper: resolve cached HTML fallback cleanly for directory URLs (Vercel & GitHub Pages)
async function matchNavigationFallback(cache, request) {
  const direct = await cache.match(request, { ignoreSearch: true });
  if (direct) return direct;

  const url = new URL(request.url);
  const p = url.pathname;

  if (p.endsWith("/")) {
    const withIndex = await cache.match(new URL(p + "index.html", url.origin).href, { ignoreSearch: true });
    if (withIndex) return withIndex;
  } else if (!p.split("/").pop().includes(".")) {
    const withSlashIndex = await cache.match(new URL(p + "/index.html", url.origin).href, { ignoreSearch: true });
    if (withSlashIndex) return withSlashIndex;
  }

  return cache.match("./index.html");
}

// Fetch: Network-First for HTML (always fresh online, instant fallback offline),
// Stale-While-Revalidate for local JS/CSS/icons, Cache-First for Google Fonts.
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  // Never intercept or cache Vercel Web Analytics / Speed Insights endpoints
  if (url.pathname.startsWith("/_vercel/")) return;

  const isSameOrigin = url.origin === self.location.origin;
  const isGoogleFont =
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com";

  if (isSameOrigin) {
    const isHtmlNav =
      req.mode === "navigate" ||
      url.pathname.endsWith(".html") ||
      url.pathname.endsWith("/");

    if (isHtmlNav) {
      event.respondWith(
        caches.open(CACHE_NAME).then(async (cache) => {
          try {
            const networkRes = await fetch(req);
            if (networkRes && networkRes.ok) {
              cache.put(req, networkRes.clone());
            }
            return networkRes;
          } catch (err) {
            const cached = await matchNavigationFallback(cache, req);
            if (cached) return cached;
            throw err;
          }
        })
      );
      return;
    }

    // Static assets (CSS, JS, PNG, SVG, JSON): Stale-While-Revalidate
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req, { ignoreSearch: true });
        const networkPromise = fetch(req)
          .then((res) => {
            if (res && res.ok) cache.put(req, res.clone());
            return res;
          })
          .catch(() => cached);

        return cached || networkPromise;
      })
    );
    return;
  }

  // Optional runtime cache for Google Fonts so typography stays crisp offline too
  if (isGoogleFont) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const res = await fetch(req);
          if (res && (res.ok || res.type === "opaque")) {
            cache.put(req, res.clone());
          }
          return res;
        } catch (err) {
          return new Response("", { status: 504 });
        }
      })
    );
  }
});
