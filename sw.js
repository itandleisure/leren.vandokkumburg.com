// Offline-cache voor Leren: eerst internet (dan altijd de nieuwste versie), anders de bewaarde versie,
// zodat Leren ook in vliegtuigmodus werkt. Verhoog VERSIE na een update.
const VERSIE = 'leren-v10';
// Opgenomen stemmen (geluid/…mp3) in een eigen cache die bij een update blijft staan:
// de bestandsnamen veranderen als de opname verandert, dus een bewaard bestand is nooit verouderd.
const GELUID = 'leren-geluid';
const BESTANDEN = ['./', 'index.html', 'css/stijl.css', 'geluid/lijst.json',
  'js/app.js', 'js/catalogus.js', 'js/cijferen.js', 'js/es-woorden.js', 'js/hakken.js', 'js/iconen.js', 'js/infantil.js',
  'js/instellingen.js', 'js/klok.js', 'js/klanken.js', 'js/lectura.js', 'js/leerstof-beheer.js', 'js/leesroute.js', 'js/lof.js',
  'js/opslag.js', 'js/overtrekken.js', 'js/rekenen.js', 'js/rekenmachine.js', 'js/spraak.js', 'js/sync.js',
  'js/telraam.js', 'js/woorden.js'];
// Gedeeld met de familiepagina (inlog, speeltijd): ook klaarzetten, maar een fout hier blokkeert niets
const GEDEELD = ['../sessie.js', '../speeltijd.js', 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm'];
// Vaste versies van bibliotheken en lettertypes: eerst uit de cache
const VAST = /^https:\/\/(cdn\.jsdelivr\.net|fonts\.gstatic\.com)\//;

// Alle Nederlandse stemmen (klein, ca. 3 MB) op de achtergrond klaarzetten, alleen wat nog ontbreekt.
// Spaanse stemmen (ruim 50 MB) worden bewaard zodra ze een keer klinken; zonder internet en zonder
// bewaarde opname leest de telefoon zelf voor.
async function stemmenKlaarzetten() {
  try {
    const lijst = await (await fetch('geluid/lijst.json', { cache: 'no-cache' })).json();
    const c = await caches.open(GELUID);
    const urls = Object.values(lijst.nl || {}).map((e) => new URL('geluid/' + e.f, self.location).href);
    const al = new Set((await c.keys()).map((r) => r.url));
    const nodig = urls.filter((u) => !al.has(u));
    for (let i = 0; i < nodig.length; i += 6) {
      await Promise.all(nodig.slice(i, i + 6).map((u) => fetch(u).then((r) => r.ok && r.status === 200 ? c.put(u, r) : null).catch(() => {})));
    }
  } catch {}
}

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(VERSIE).then((c) => Promise.all([
    c.addAll(BESTANDEN.map((u) => new Request(u, { cache: 'no-cache' }))),
    ...GEDEELD.map((u) => c.add(new Request(u, { cache: 'no-cache' })).catch(() => {})),
  ])));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('leren-') && n !== VERSIE && n !== GELUID).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
  stemmenKlaarzetten();
});

// ?v=… (van "Zoek naar updates") hoort niet bij de naam in de cache
const sleutel = (url) => { const u = new URL(url); if (u.origin === self.location.origin) { u.searchParams.delete('v'); u.hash = ''; } return u.href; };
const bewaar = (k, r) => { if (r && (r.status === 200 || r.type === 'opaque')) { const kopie = r.clone(); caches.open(VERSIE).then((c) => c.put(k, kopie)).catch(() => {}); } return r; };

// Een stukje van een bewaard geluid (Safari vraagt geluid in stukjes op met een Range-header)
async function metBereik(req, res) {
  const bereik = req.headers.get('range');
  if (!bereik) return res;
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(bereik) || [];
  const van = m[1] ? Number(m[1]) : 0;
  const tot = m[2] ? Math.min(Number(m[2]), buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(van, tot + 1), { status: 206, headers: {
    'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
    'Content-Range': `bytes ${van}-${tot}/${buf.byteLength}`, 'Content-Length': String(tot - van + 1), 'Accept-Ranges': 'bytes' } });
}
async function geluid(req) {
  const url = sleutel(req.url);
  const c = await caches.open(GELUID);
  let res = await c.match(url);
  if (!res) {
    res = await fetch(url); // helemaal ophalen (zonder Range), dan kan hij bewaard worden
    if (res.status === 200) c.put(url, res.clone()).catch(() => {});
    else return res;
  }
  return metBereik(req, res);
}

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || r.url.includes('supabase.co') || r.url.startsWith('https://esm.sh/')) return;
  if (r.cache === 'no-store') return; // updatecontrole: altijd vers, zonder internet mislukt die gewoon
  const url = new URL(r.url);
  if (url.origin === self.location.origin && /\/geluid\/(nl|es)\/[^/]+\.mp3$/.test(url.pathname)) { e.respondWith(geluid(r)); return; }
  const k = sleutel(r.url), nav = r.mode === 'navigate';
  const uitCache = () => caches.match(k).then((c) => c || (nav ? caches.match(new URL('index.html', self.location).href) : undefined));
  if (VAST.test(r.url)) { e.respondWith(caches.match(k).then((c) => c || fetch(r).then((x) => bewaar(k, x)))); return; }
  const eigen = url.origin === self.location.origin;
  const net = (eigen ? fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(r, { cache: 'no-cache' })).then((x) => bewaar(k, x));
  e.respondWith(new Promise((klaar) => {
    let af = false; const geef = (x) => { if (!af && x) { af = true; klaar(x); } };
    if (nav) setTimeout(() => uitCache().then(geef), 4000); // trage verbinding bij openen: na 4 s de bewaarde versie
    net.then(geef, () => uitCache().then((c) => { if (c) geef(c); else if (!af) { af = true; klaar(Response.error()); } }));
  }));
});
