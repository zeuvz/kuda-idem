/* страница и афиши всегда из сети; копия нужна, если связи нет или она молчит дольше четырёх секунд. Карты меняются редко: сначала копия, свежая качается следом */
const C='kuda-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kuda-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 const key=u.origin+u.pathname.replace(/index\.html$/,''),net=fetch(e.request).then(async r=>{if(r.ok){const c=r.clone();const s=await caches.open(C);await s.put(key,c)}return r});
 e.waitUntil(net.catch(()=>{}));
 const old=()=>caches.open(C).then(c=>c.match(key));
 if(/\/(geo|geo2|euro)\.json$/.test(u.pathname))return e.respondWith(old().then(r=>r||net));
 e.respondWith(new Promise((ok,no)=>{const t=setTimeout(()=>old().then(r=>r&&ok(r)),4000);net.then(r=>{clearTimeout(t);ok(r)},x=>{clearTimeout(t);old().then(r=>r?ok(r):no(x))})}))});
