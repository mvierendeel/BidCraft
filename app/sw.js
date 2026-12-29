// BidCraft Free: offline cache. Bump VERSION when the app changes.
const VERSION = 'bidcraft-free-v001-2';
const SHELL = ['./', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    // the app page: try the network for updates, fall back to the saved copy when offline
    e.respondWith(Promise.race([fetch(r).then(res => { const cp = res.clone(); caches.open(VERSION).then(c => c.put('./', cp)); return res; }), new Promise((_, rej) => setTimeout(rej, 4000))]).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r)));
});
