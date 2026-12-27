const CACHE='townhouses-v36-local',CORE=['./','index.html','style.css?v=36','app.js?v=36','rooms.js?v=36','locales.js?v=36','flight.js?v=36','viewer.js?v=36'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return;
 if(CORE.includes(u.pathname.slice(1)+u.search)||r.mode==='navigate')
  e.respondWith(fetch(r).catch(()=>caches.match(r.mode==='navigate'?'index.html':r)));
});
