// Service worker zonder cache: eigen bestanden worden altijd nagevraagd bij de server
// (cache: 'no-cache', dus een snelle 304 als er niets veranderd is). Zo komt een nieuwe
// versie meteen door, in plaats van pas na 10 minuten (GitHub Pages max-age=600).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== "GET" || url.origin !== self.location.origin) return; // Supabase enz.: gewoon laten
  e.respondWith(fetch(r.url, { cache: "no-cache", credentials: "same-origin" }).catch(() => fetch(r)));
});
