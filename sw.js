const CACHE='townhouses-v42-local',CORE=['v41.js?v=42','v41.css?v=42','./','index.html','style.css?v=42','app.js?v=42','rooms.js?v=42','locales.js?v=42','flight.js?v=42','viewer.js?v=42'];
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
