var CACHE='alintilar-v2';
var FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(FILES.map(function(u){
      return fetch(u,{cache:'reload'}).then(function(r){if(r.ok)return c.put(u,r)}).catch(function(){});
    }));
  }));
  self.skipWaiting();
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}));
  }));
  self.clients.claim();
});
/* önce ağ: güncel dosya her zaman gelir, internet yoksa kayıtlı kopya açılır */
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(
    fetch(e.request.url,{cache:'no-cache'}).then(function(r){
      if(r.ok){var cp=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,cp)})}
      return r;
    }).catch(function(){return caches.match(e.request)})
  );
});
