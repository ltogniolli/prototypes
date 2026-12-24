// Keeps the home page available offline. It always asks the network first, so a page edit needs no change here.
// Each game folder handles its own files.
const cacheId='oficina-home:'+self.registration.scope,old='oficina:'+self.registration.scope;
self.addEventListener('install',event=>event.waitUntil(
 caches.open(cacheId).then(cache=>cache.add(new Request('./',{cache:'reload'})))));
// Remove the old root caches, but not the ones that belong to game folders.
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(names=>Promise.all(
 names.filter(name=>name.startsWith(old)&&!name.slice(old.length).includes('/')).map(name=>caches.delete(name))))));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url),home=self.registration.scope;
 if(event.request.mode!=='navigate'||![home,home+'index.html'].includes(url.origin+url.pathname))return;
 // GitHub Pages lets browsers reuse a page for 10 minutes. no-cache checks for a new one every time.
 event.respondWith(fetch(event.request,{cache:'no-cache'}).then(response=>{
  if(response.ok){const copy=response.clone();event.waitUntil(caches.open(cacheId).then(cache=>cache.put('./',copy)))}
  return response;
 }).catch(async()=>(await caches.match('./',{cacheName:cacheId}))||Response.error()));
});
