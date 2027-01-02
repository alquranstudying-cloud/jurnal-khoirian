// Jurnal Khoirian: hanya menyimpan tampilan aplikasi. Isi jurnal selalu langsung dari server.
const AWAL = "jurnal-khoirian-", CACHE = AWAL + "v14";
const SHELL = ["./", "manifest.webmanifest", "server.js", "icons/icon-192.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
// Alamatnya satu rumah dengan Libraryan, jadi hanya simpanan jurnal yang boleh dibersihkan.
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith(AWAL) || k.startsWith("jurnal-amaliyah-")) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || !(u.origin === location.origin || u.hostname.startsWith("fonts."))) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const s = r.clone(); caches.open(CACHE).then(c => c.put(e.request, s)); }
    return r;
  }).catch(async () => (await caches.match(e.request)) || (e.request.mode === "navigate" ? caches.match("./") : Response.error())));
});
