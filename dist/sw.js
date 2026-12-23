const VERSION='ekumi-4c0c51a229f7',FILES=["./","./big.png","./fotos.html","./game.js","./icon.png","./ilha.webp","./index.html","./jogar.html","./manifest.webmanifest","./steps.js","./style.css","./THREE-LICENSE.txt","./three.min.js"];
// Finish the full offline download first. Never navigate an active game.
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(VERSION)
 await cache.addAll(FILES.map(path=>new Request(new URL(path,self.location.href),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(names=>Promise.all(names.filter(n=>n.startsWith('ekumi-')&&n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)
 e.respondWith(caches.open(VERSION).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))
})

self.addEventListener('message',e=>{if(e.data==='EKUMI_READY')e.source?.postMessage({ready:'EKUMI',version:VERSION})})
