const CACHE='townhouses-v37-local',CORE=['./','index.html','style.css?v=37','app.js?v=37','rooms.js?v=37','locales.js?v=37','flight.js?v=37','viewer.js?v=37'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(path=>new Request(path,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(/^townhouses-v[0-9]+-local$/.test(key)&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return;
 if(CORE.includes(u.pathname.slice(new URL(self.registration.scope).pathname.length)+u.search)||r.mode==='navigate')
  e.respondWith(fetch(r,{cache:'no-cache'}).catch(async()=> (await caches.open(CACHE)).match(r.mode==='navigate'?'index.html':r)));
});
