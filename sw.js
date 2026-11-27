const CACHE='ficha-v3-5';
const SHELL=['./','index.html','app.js?v=3.4','config.js?v=3.2','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','img/qua-1.webp','img/qua-2.webp','img/qua-3.webp','img/qua-4.webp','img/qua-5.webp','img/qua-6.webp','img/qui-1.webp','img/qui-2.webp','img/qui-3.webp','img/qui-4.webp','img/qui-5.webp','img/qui-6.webp','img/sab-1.webp','img/sab-2.webp','img/sab-3.webp','img/sab-4.webp','img/sab-5.webp','img/sab-6.webp','img/seg-1.webp','img/seg-2.webp','img/seg-3.webp','img/seg-4.webp','img/seg-5.webp','img/seg-6.webp','img/ter-1.webp','img/ter-2.webp','img/ter-3.webp','img/ter-4.webp','img/ter-5.webp','img/ter-6.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.hostname.endsWith('supabase.co')||u.pathname.includes('/auth/'))return;
const sameImg=u.origin===location.origin&&(u.pathname.includes('/img/')||u.pathname.includes('/icons/'));
const cdn=/jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.hostname);
if(sameImg||cdn){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})));return}
if(u.origin===location.origin){e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))}});
