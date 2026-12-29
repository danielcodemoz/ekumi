const VERSION='ekumi-7040ffe0d175',FILES=["./","./album.js","./alto.webp","./banca.webp","./beira.webp","./big.png","./caderno.webp","./capulana.webp","./casa.webp","./cfm.webp","./chapa.webp","./chuva.webp","./costa.css","./costa.js","./diario.css","./dp-site.js","./estacao.webp","./farol.webp","./fotos.html","./game.js","./guardar.js","./guia.js","./icon.png","./ilha.webp","./index.html","./instalar-en.jpg","./instalar-pt.jpg","./jogar.html","./manifest.webmanifest","./maputo.webp","./mercado.webp","./mika.webp","./mota.webp","./nampula.webp","./noite.webp","./pemba.webp","./praca.webp","./rota.svg","./steps.js","./style.css","./THREE-LICENSE.txt","./three.min.js","./travessia.webp","./vela.webp","./viagem.js"];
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
