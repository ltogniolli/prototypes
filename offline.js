// Keeps the home page and the game covers available offline. Screenshots and videos need a connection.
// The page always asks the network first, so an edit needs no change here. Each game folder handles its own files.
const cacheId='oficina-home:'+self.registration.scope,old='oficina:'+self.registration.scope;
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheId).then(async cache=>{
 await cache.add(new Request('./',{cache:'reload'}));
 const page=await(await cache.match('./')).text(),covers=[...page.matchAll(/"cover":"([^"]+)"/g)].map(match=>match[1]);
 await Promise.allSettled(covers.map(cover=>cache.add(cover)));
})));
// Remove the old root caches, but not the ones that belong to game folders.
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(names=>Promise.all(
 names.filter(name=>name.startsWith(old)&&!name.slice(old.length).includes('/')).map(name=>caches.delete(name)))).then(()=>self.clients.claim())));
// The answer comes from the network, and a copy is kept. The copy is used only when the network fails.
const freshOr=(event,request,key)=>event.respondWith(fetch(request,{cache:'no-cache'}).then(response=>{
 if(response.ok){const copy=response.clone();event.waitUntil(caches.open(cacheId).then(cache=>cache.put(key,copy)))}
 return response;
}).catch(async()=>(await caches.match(key,{cacheName:cacheId}))||Response.error()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url),home=self.registration.scope,address=url.origin+url.pathname;
 if(event.request.method!=='GET'||!address.startsWith(home))return;
 if(event.request.mode==='navigate'){if([home,home+'index.html'].includes(address))freshOr(event,event.request,'./')}
 else if(/^[^/]+\/media\/cover\.\w+$/.test(address.slice(home.length)))freshOr(event,event.request,address);
});
