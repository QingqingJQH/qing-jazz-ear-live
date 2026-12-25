
const name='jazz-shell-'+"9e634aaa5bb13d"
const root=new URL(self.registration.scope).pathname
const urls=["/","/index.html","/icon-192.png","/icon-512.png","/manifest.webmanifest","/assets/index-BEeDMstm.js","/assets/index-CJ_0kUWF.css"].map(path=>root+path.slice(1))
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(urls))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('jazz-shell-')&&k!==name)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const path=new URL(e.request.url)
 if(e.request.method!=='GET'||path.origin!==self.location.origin||!urls.includes(path.pathname))return
 e.respondWith((async()=>{
   const cache=await caches.open(name)
   if(e.request.mode==='navigate'){
     try{return await fetch(e.request)}catch{return cache.match(root)}
   }
   return await cache.match(path.pathname)||fetch(e.request)
 })())
})