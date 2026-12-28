// Uygulamayı cihazda saklar: önce saklanan açılır (internet gerekmez), yenisi arkadan inip bir sonraki açılışta gelir.
const CACHE = 'sinif-takip'
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', 'manifest.webmanifest', 'simge-180.png', 'simge-192.png'])).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return
  const key = e.request.mode === 'navigate' ? self.registration.scope : e.request
  const fresh = caches.open(CACHE).then(async (c) => {
    const r = await fetch(key, { cache: 'no-cache' })
    if (r.ok) await c.put(key, r.clone())
    return r
  })
  e.waitUntil(fresh.catch(() => {}))
  e.respondWith(caches.match(key).then((hit) => hit || fresh))
})
