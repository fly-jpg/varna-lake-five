const CACHE='townhouses-v33-local',CORE=['./','index.html','style.css?v=33','app.js?v=33','locales.js?v=33','flight.js?v=33','viewer.js?v=33'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return;
 if(CORE.includes(u.pathname.slice(1)+u.search)||r.mode==='navigate')
  e.respondWith(fetch(r).catch(()=>caches.match(r.mode==='navigate'?'index.html':r)));
});
