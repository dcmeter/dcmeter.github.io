const C='pool-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add('./'))));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put('./',k))}return r}).catch(()=>caches.match('./')))});
