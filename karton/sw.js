/* «Сторона Б» без сети: картон лежит в кармане, страница и афиша берутся из сети, если она отвечает */
const C = 'side-ccb5eb4e', A = ["./", "../data.json", "app.js?v=ccb5eb4e", "world.bin?v=ccb5eb4e", "disk.webp?v=ccb5eb4e", "diskb.webp?v=ccb5eb4e", "pup.webp?v=ccb5eb4e", "cover.webp?v=ccb5eb4e", "coverw.webp?v=ccb5eb4e", "coal.webp?v=ccb5eb4e", "cut.webp?v=ccb5eb4e", "edge-k.webp?v=ccb5eb4e", "edge-p.webp?v=ccb5eb4e", "edge-r.webp?v=ccb5eb4e", "f.css?v=ccb5eb4e", "paper.webp?v=ccb5eb4e", "rug.webp?v=ccb5eb4e", "torn-k0.webp?v=ccb5eb4e", "torn-k1.webp?v=ccb5eb4e", "torn-p0.webp?v=ccb5eb4e", "torn-p1.webp?v=ccb5eb4e", "torn-r0.webp?v=ccb5eb4e", "torn-r1.webp?v=ccb5eb4e"];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(A)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('side-') && n != C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method != 'GET' || u.origin != location.origin) return;
  const old = k => caches.open(C).then(c => c.match(k)), put = (k, r) => { if (r.ok) { const q = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(k, q))); } return r; };
  if (u.searchParams.has('v')) return e.respondWith(old(u.href).then(r => r || fetch(e.request).then(r => put(u.href, r))));
  const k = u.origin + u.pathname.replace(/index\.html$/, ''), net = fetch(e.request).then(r => put(k, r));
  e.respondWith(new Promise((ok, no) => { const t = setTimeout(() => old(k).then(r => r && ok(r)), 3500); net.then(r => { clearTimeout(t); ok(r); }, x => { clearTimeout(t); old(k).then(r => r ? ok(r) : no(x)); }); }));
});
