const CACHE = 'hasabtha-036d7942bf';
const ASSETS = [
  './index.html',
  './app.js',
  './app.css',
  './style.css',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './fonts/GT-America-Standard-Bold.woff2',
  './fonts/GT-America-Standard-Medium.woff2',
  './fonts/GT-America-Standard-Regular.woff2',
  './fonts/SeasonMix-Medium.woff2',
  './fonts/SeasonMix-Regular.woff2',
  './fonts/aime-300.woff2',
  './fonts/aime-400.woff2',
  './fonts/aime-700.woff2',
  './fonts/aime-800.woff2',
  './fonts/melange-grotesk-350.woff2',
  './fonts/melange-grotesk-400.woff2',
  './fonts/melange-grotesk-500.woff2',
  './fonts/melange-grotesk-600.woff2',
];
self.addEventListener('install', (e) => {
    e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
    e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
    const req = e.request;
    if (req.method !== 'GET') return;
    if (req.mode === 'navigate') {
        e.respondWith(fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put('./index.html', copy)); return r; }).catch(() => caches.match('./index.html')));
        return;
    }
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return r; })));
});
