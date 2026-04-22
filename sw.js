const CACHE='myplanner-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.url.startsWith(self.location.origin))e.respondWith(fetch(e.request).then(r=>{const c=clone(r);c&&cache.put(e.request,c);return r.clone()}).catch(()=>caches.match(e.request)));
});
function clone(r){if(!r||r.status!==200)return;return caches.open(CACHE).then(c=>c.put(e.request,r.clone()).then(()=>r.clone()))}