const name='shijie-study-v1'
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=e.request.url
 if(e.request.method!=='GET'||!u.startsWith(self.registration.scope)||!/^((cpp|linear|calc)\/(book\.bin|index\.html)?|open\.js)$/.test(u.slice(self.registration.scope.length)))return
 e.respondWith((async()=>{
 const store=await caches.open(name)
 try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)await store.put(e.request,r.clone()).catch(()=>{});return r}
 catch(err){let hit=await store.match(e.request);if(hit)return hit;throw err}
 })())
})
