// Cambie la versión cada vez que suba un index.html nuevo
const CACHE='picudos-v14';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./mapa_finca.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(e.request.url.includes('/tilemap/'))return;
  const url=new URL(e.request.url);
  const net=url.origin===location.origin?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request);
  e.respondWith(net.then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
