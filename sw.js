// Offline-cache voor Leren: eerst internet, anders de bewaarde versie. Verhoog VERSIE na een update.
const VERSIE = 'leren-v6';
const BESTANDEN = ['./', 'index.html', 'css/stijl.css', 'js/app.js', 'js/cijferen.js', 'js/iconen.js', 'js/es-woorden.js', 'js/hakken.js', 'js/klanken.js', 'js/lof.js', 'js/opslag.js', 'js/rekenen.js', 'js/rekenmachine.js', 'js/spraak.js', 'js/woorden.js'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSIE).then((c) => c.addAll(BESTANDEN))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('leren-') && n !== VERSIE).map((n) => caches.delete(n))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.url.includes('supabase.co')) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.ok || r.type === 'opaque') { const kopie = r.clone(); caches.open(VERSIE).then((c) => c.put(e.request, kopie)).catch(() => {}); } return r; })
    .catch(() => caches.match(e.request).then((r) => r || caches.match('index.html'))));
});
