/* APM Stage 4 — controlled public-shell caching.
 * LOCAL TEST CANDIDATE. No Firebase or other private responses are cached.
 * Full offline login / listing data is NOT supported.
 */
'use strict';
const APM_CACHE = 'apm-public-shell-v6-video-audio-20261205';
const APM_SCOPE = new URL(self.registration.scope);
const APM_INDEX = new URL('index.html', APM_SCOPE).href;
const APM_PUBLIC_ASSETS = [
  APM_INDEX,
  new URL('manifest.json', APM_SCOPE).href,
  new URL('market-logo.png', APM_SCOPE).href
];
const APM_ALLOWED_PATHS = new Set(APM_PUBLIC_ASSETS.map(href => new URL(href).pathname));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(APM_CACHE);
    // Allow partial precaching if one optional asset is temporarily unavailable.
    await Promise.allSettled(APM_PUBLIC_ASSETS.map(async href => {
      const response = await fetch(href, {cache: 'no-store'});
      if (response.ok && response.type === 'basic') await cache.put(href, response);
    }));
    // Do not skipWaiting here: updating while a seller edits a form is disruptive.
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('apm-') && key !== APM_CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'APM_ACTIVATE_UPDATE') {
    event.waitUntil(self.skipWaiting());
  }
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('authorization')) return;
  const url = new URL(request.url);
  if (url.origin !== APM_SCOPE.origin || !url.pathname.startsWith(APM_SCOPE.pathname)) return;
  const isNavigation = request.mode === 'navigate';
  const isPublicFile = APM_ALLOWED_PATHS.has(url.pathname) && !url.search;
  if (!isNavigation && !isPublicFile) return;

  event.respondWith((async () => {
    const cache = await caches.open(APM_CACHE);
    const fallbackHref = isNavigation ? APM_INDEX : new URL(url.pathname, url.origin).href;
    try {
      const response = await fetch(request, {cache: isNavigation ? 'no-store' : 'no-cache'});
      if (response.ok && response.type === 'basic') {
        // Only cache known, public shell assets; never cache per-user/query responses.
        if (isNavigation && !url.search && (url.pathname === APM_SCOPE.pathname || url.pathname === new URL(APM_INDEX).pathname)) {
          await cache.put(APM_INDEX, response.clone());
        } else if (isPublicFile) {
          await cache.put(new URL(url.pathname, url.origin).href, response.clone());
        }
      }
      return response;
    } catch (_) {
      return (await cache.match(fallbackHref)) || Response.error();
    }
  })());
});
