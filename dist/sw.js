const VERSION='ekumi-3a31c8949718',FILES=["./","./banca.webp","./beira.webp","./big.png","./capulana.webp","./chapa.webp","./costa.css","./costa.js","./fotos.html","./game.js","./guardar.js","./icon.png","./ilha.webp","./index.html","./jogar.html","./manifest.webmanifest","./maputo.webp","./mika.webp","./nampula.webp","./pemba.webp","./steps.js","./style.css","./THREE-LICENSE.txt","./three.min.js","./travessia.webp"];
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
