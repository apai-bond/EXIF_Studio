const CACHE='exif-studio-v021-1:'+new URL('./',self.location.href).pathname;
// Old cache namespace retained only to clean up V0.2 during upgrade.
const LEGACY_PREFIX='jaman-exif-draft-';
const ROOT=new URL('./',self.location.href).href;
const PATHS=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
const URLS=PATHS.map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(URLS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const k of await caches.keys()){if(k===CACHE||!(k.startsWith(LEGACY_PREFIX)||k.startsWith('exif-studio-')))continue;const cache=await caches.open(k);const requests=await cache.keys();for(const request of requests){if(URLS.includes(request.url))await cache.delete(request);}if(!(await cache.keys()).length)await caches.delete(k);}await self.clients.claim();})());});
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;const url=new URL(event.request.url);if(event.request.mode==='navigate'&&(url.href===ROOT||url.href===new URL('./index.html',ROOT).href)){event.respondWith(fetch(event.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(URLS[1],copy));}return r;}).catch(()=>caches.match(URLS[1])));return;}if(URLS.includes(url.href)){event.respondWith(caches.match(event.request).then(r=>r||fetch(event.request)));}});
