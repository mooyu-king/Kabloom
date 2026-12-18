/* 版本与文件名单由静态构建生成。 */
const cacheName = "kabloom-static-1ea94a2b30f0c3-footer-746e12ffbc-marvel-ca2d75178b85-footer-a5ad80a3d2-footer-d4e449fedd14-arcade-4f97ddf6e4-footer-ed99d7d0ee7d-arcade-2bb704820d";
const precache = ["/footer-games-scroll-ed99d7d0ee7d.css","/footer-games-scroll-ed99d7d0ee7d.js","/arcade/arcade.js","/arcade/arcade.css","/footer-games-scroll-d4e449fedd14.css","/footer-games-scroll-d4e449fedd14.js","/footer-games-scroll-a5ad80a3d2.css","/footer-games-scroll-a5ad80a3d2.js","/footer-games-scroll-746e12ffbc.css","/footer-games-scroll-746e12ffbc.js","/about/","/contact/","/football-art/football-krillion-cover.webp","/football-art/football-krillion-guide-illustration.webp","/football-art/football-krillion-pass.webp","/football-art/football-krillion-question.webp","/football-art/football-krillion-setup.webp","/football-krillion/","/fortillion-art/kabloom-fortillion-compass.webp","/fortillion-art/kabloom-fortillion-cover.webp","/fortillion-art/kabloom-fortillion-review.webp","/fortillion/","/gd-art/gd-krillion-cover.webp","/gd-art/gd-krillion-feedback.webp","/gd-art/gd-krillion-guide-illustration.webp","/gd-art/gd-krillion-question.webp","/gd-art/gd-krillion-setup.webp","/gd-art/style.css","/gd-krillion/","/images/kabloom-guide-ladder.webp","/images/kabloom-guide-prompt.webp","/images/kabloom-guide-results.webp","/images/kabloom-guide-spent.webp","/images/kabloom-icon-192.png","/images/kabloom-icon-512.png","/images/kabloom-logo.svg","/images/kabloom-logo.webp","/images/kabloom-sky-climb-cover.webp","/","/manifest.webmanifest","/medical-art/medical-krillion-cover.webp","/medical-art/medical-krillion-feedback.webp","/medical-art/medical-krillion-guide-illustration.webp","/medical-art/medical-krillion-routine.webp","/medical-art/medical-krillion-strategy.webp","/medical-guide.css","/medical-krillion/","/offline.html","/privacy/","/scores.mjs","/site.css","/site.mjs","/terms/","/xmasillion-media/kabloom-xmasillion-arrival.webp","/xmasillion-media/kabloom-xmasillion-cover.webp","/xmasillion-media/kabloom-xmasillion-favicon.webp","/xmasillion-media/kabloom-xmasillion-holiday-cracker.webp","/xmasillion-media/kabloom-xmasillion-space-bells.webp","/xmasillion-media/kabloom-xmasillion-station.webp","/xmasillion-media/kabloom-xmasillion-winter-tree.webp","/xmasillion-media/page.css","/xmasillion-media/updates.css","/xmasillion/","/site.css?v=8ad3ec94f622","/site.mjs?v=8ad3ec94f622","/medical-guide.css?v=0673bd8649d3","/medical-guide.js?v=0673bd8649d3","/gd-art/style.css?v=ec70c0bc536c","/gd-art/player.js?v=ec70c0bc536c","/marvel-krillion/","/marvelillion-media/announcement.css","/marvelillion-media/marvelillion-answer-corrections.webp","/marvelillion-media/marvelillion-answer-sources.webp","/marvelillion-media/marvelillion-character-identities.webp","/marvelillion-media/marvelillion-city-night.webp","/marvelillion-media/marvelillion-clue-scope.webp","/marvelillion-media/marvelillion-favicon.png","/marvelillion-media/page.css","/marvelillion-media/player.mjs","/marvelillion-media/announcement.css?v=2","/marvelillion-media/page.css?v=2","/marvelillion-media/player.mjs?v=2"];
const allowed = new Set(precache);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(precache.map(url => new Request(url, { cache: 'reload' })))));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(key => key.startsWith('kabloom-static-') && key !== cacheName).map(key => caches.delete(key)))
  ));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(cacheName);
      return await cache.match(url.pathname) ?? cache.match('/offline.html');
    }));
  } else if (allowed.has(url.pathname + url.search)) {
    event.respondWith(caches.open(cacheName).then(async cache =>
      await cache.match(request) ?? fetch(request)
    ));
  }
});
