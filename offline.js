const files=["index.html","studio.html","expedition.html","fabrica-de-tonicos.html","published/expedition.js","published/fabrica-de-tonicos.js","published/index.js","published/locale.js","published/random.js","published/save.js","published/save2.js","published/stage.js","published/studio.js"];
const prefix='oficina:'+self.registration.scope;
const cacheId=prefix+'6e1913e10cb5e4ce';
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(cacheId).then(cache=>cache.addAll(files.map(file=>new Request(file,{cache:'reload'})))));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(names=>Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==cacheId).map(n=>caches.delete(n)))));
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);url.search='';url.hash='';
 if(!url.href.startsWith(self.registration.scope))return;
 const path=url.href.slice(self.registration.scope.length)||'index.html';
 if(files.includes(path))event.respondWith(caches.open(cacheId).then(async cache=>(await cache.match(path))||fetch(event.request)));
});
