/* «Сторона Б» без сети: картон лежит в кармане, страница и афиша берутся из сети, если она отвечает */
const C = 'side-731252f1', A = ["./", "../data.json", "app.js?v=731252f1", "world.bin?v=731252f1", "disk.webp?v=731252f1", "diskb.webp?v=731252f1", "cut.webp?v=731252f1", "cover.webp?v=731252f1", "coverw.webp?v=731252f1"];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(A)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('side-') && n != C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method != 'GET' || u.origin != location.origin) return;
  const old = k => caches.open(C).then(c => c.match(k)), put = (k, r) => { if (r.ok) { const q = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(k, q))); } return r; };
  if (u.searchParams.has('v')) return e.respondWith(old(u.href).then(r => r || fetch(e.request).then(r => put(u.href, r))));
  const k = u.origin + u.pathname.replace(/index\.html$/, ''), net = fetch(e.request).then(r => put(k, r));
  e.respondWith(new Promise((ok, no) => { const t = setTimeout(() => old(k).then(r => r && ok(r)), 3500); net.then(r => { clearTimeout(t); ok(r); }, x => { clearTimeout(t); old(k).then(r => r ? ok(r) : no(x)); }); }));
});
