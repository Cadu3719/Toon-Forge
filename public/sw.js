const CACHE = 'toonforge-cache-v87';
const FONT_CACHE = 'toonforge-fonts-v1';

const CORE = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/icon.svg',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/apple-touch-icon.png',
  '/css/base.css',
  '/css/overrides.css',
  '/css/timeline-theme.css',
  '/css/studio-ext.css',
  '/css/studio-plus.css',
  '/js/helpers.js',
  '/js/data-font.js',
  '/js/storage.js',
  '/js/kf-effects.js',
  '/js/i18n-extra.js',
  '/js/app.js',
  '/js/floating-ui.js',
  '/js/motion-points.js',
  '/js/selection.js',
  '/js/timeline.js',
  '/js/camera.js',
  '/js/bezier-graph.js',
  '/js/brush-engine.js',
  '/js/audio-editor.js',
  '/js/kf-studio.js',
  '/js/anim-bg.js',
  '/js/png-characters.js',
  '/js/vendor/lamejs.iife.js',
  '/js/vis-catalog.js',
  '/js/vis-engine.js',
  '/js/vis-export.js',
  '/js/visualizer.js',
  '/js/gamepad.js',
  '/assets/aistudio/metal-door-closing_b700638e.mp3',
  '/assets/aistudio/metal-door-unlatches_b8b7e505.mp3',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(CORE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== FONT_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
    e.respondWith(
      caches.open(FONT_CACHE).then(async c => {
        const hit = await c.match(req);
        if (hit) return hit;
        try {
          const res = await fetch(req);
          if (res && res.ok) c.put(req, res.clone());
          return res;
        } catch (_) {
          return hit || Response.error();
        }
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Navigation: network-first with offline index.html fallback
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put('/index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('/index.html').then(r => r || caches.match('/')))
    );
    return;
  }

  // Same-origin app shell assets: network-first so updates apply immediately, cache fallback offline
  e.respondWith(
    fetch(req)
      .then(res => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
