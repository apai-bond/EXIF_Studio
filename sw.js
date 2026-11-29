const CACHE='jaman-exif-draft-v02-1';
const ROOT=new URL('./',self.location.href).href;
const PATHS=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
const URLS=PATHS.map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(URLS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('jaman-exif-draft-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;const url=new URL(event.request.url);if(event.request.mode==='navigate'&&(url.href===ROOT||url.href===new URL('./index.html',ROOT).href)){event.respondWith(fetch(event.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(URLS[1],copy));}return r;}).catch(()=>caches.match(URLS[1])));return;}if(URLS.includes(url.href)){event.respondWith(caches.match(event.request).then(r=>r||fetch(event.request)));}});
