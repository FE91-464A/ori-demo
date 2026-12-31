const V='ori-0c17938b',F=['./','style.css','app.js','manifest.webmanifest','icon-180.png','icon-192.png']
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F)))})
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ori-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request).then(r=>{const c=r.clone();if(r.ok)e.waitUntil(caches.open(V).then(k=>k.put(e.request,c)));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))})
