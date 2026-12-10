<<<<<<< HEAD
const CACHE='ro-diary-v0.6.2-beta';
const ASSETS=[
  './',
  './styles.css?v=0.6.2',
  './pdf-export.js?v=0.6.2',
  './app.js?v=0.6.2',
  './manifest.webmanifest?v=0.6.2',
  './icons/icon-192.png?v=0.6.2',
  './icons/icon-512.png?v=0.6.2'
=======
const CACHE='ro-diary-v0.5.13-beta';
const ASSETS=[
  './',
  './styles.css?v=0.5.13',
  './pdf-export.js?v=0.5.13',
  './app.js?v=0.5.13',
  './manifest.webmanifest?v=0.5.13',
  './icons/icon-192.png?v=0.5.13',
  './icons/icon-512.png?v=0.5.13'
>>>>>>> parent of 531a624 (ro-diary-release-0.5.14)
];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET') return;
  if(event.request.mode==='navigate'){
    event.respondWith(fetch(event.request).then(resp=>{
      if(resp && resp.ok){const copy=resp.clone();caches.open(CACHE).then(c=>c.put('./',copy));}
      return resp;
    }).catch(()=>caches.match('./')));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(resp=>{
    if(resp && resp.status===200 && resp.type==='basic'){const copy=resp.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));}
    return resp;
  })));
});
