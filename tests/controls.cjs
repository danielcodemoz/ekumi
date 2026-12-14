const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),assert=require('assert'),path=require('path')
const root=path.resolve(__dirname,'../dist')
const server=http.createServer((req,res)=>{
 let n=path.basename(req.url)||'index.html',p=path.join(root,n)
 if(!fs.existsSync(p)){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':({'js':'text/javascript','webmanifest':'application/manifest+json','css':'text/css','html':'text/html','png':'image/png','webp':'image/webp'})[n.split('.').pop()]||'text/plain'})
 fs.createReadStream(p).pipe(res)
})
server.listen(0,'127.0.0.1',async()=>{
 let b
 try{
 b=await chromium.launch({executablePath:process.env.CHROME_EXE,headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-crash-reporter','--disable-crashpad-for-testing']})
 const ctx=await b.newContext({viewport:{width:1056,height:624},hasTouch:true,acceptDownloads:true})
 const p=await ctx.newPage(),errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,260))})
 p.setDefaultTimeout(90000)
 const click=a=>p.locator('[data-act="'+a+'"]').click(),snap=async n=>{if(process.env.SNAPS){await p.waitForTimeout(390);await p.screenshot({path:'../work/'+n+'.jpg',quality:82})}}
 const state=()=>p.evaluate(()=>({mode,game,stats:renderer.info.render.calls}))
 const key=k=>p.keyboard.press(k)
 await p.goto('http://127.0.0.1:'+server.address().port+'/')
 await p.waitForSelector('[data-act=new]');
 await click('new');await click('begin');await click('play')
 const check=async f=>assert(await p.evaluate(f),f.toString())
 
 await check(()=>mode==='play'&&by('board').textContent.includes('Garagem'))
 await key('f');await check(()=>mode==='garage');await key('f')
 await key('q');await check(()=>mode==='quick');await snap('Menu21')
 await click('guidebook');await check(()=>mode==='guidebook');await key('Escape')
 await key('q');await click('z-pack');await check(()=>mode==='pack');await key('Escape')
 await p.evaluate(()=>{travel(0);const [x,z]=mailSpots[0];Object.assign(game,{x,z});advance(.01)})
 await check(()=>nearbyActions().some(c=>c.id==='l-pick'))
 const first=await p.evaluate(()=>nearbyActions()[0].id)
 if(first==='l-pick')await key('e')
 else{await key('q');await click('near-l-pick')}
 await check(()=>mode==='paperView'&&found(0))
 await key('e');await check(()=>mode==='play'&&!nearbyActions().some(c=>c.id==='l-pick'))
 await p.evaluate(()=>{travel(3);const [,x,z]=toolsAt[0];Object.assign(game,{x,z});advance(.01)})
 await check(()=>by('prompt').textContent.includes('Machado'))
 await key('e');await check(()=>!!(game.kit&1))
 await p.evaluate(()=>{const [,,x,z]=resources[0];Object.assign(game,{x,z});advance(.01)})
 await click('interact');await check(()=>!!(game.harvested&1))
 const vehicle=async i=>p.evaluate(i=>{travel(2);advance(.01);const {x,z}=roadside[i].position;Object.assign(game,{x,z});advance(.01)},i)
 await vehicle(2)
 const coins=(await state()).game.coins
 await key('f');await check(()=>mode==='roadside')
 assert.equal((await state()).game.coins,coins)
 await click('car-rent');await check(()=>riding&&motor===2)
 await key('f');await check(()=>!riding&&game.parked.length===1)
 const paid=(await state()).game.coins
 await click('vehicle');await check(()=>riding&&motor===2)
 assert.equal((await state()).game.coins,paid)
 await click('vehicle');await check(()=>!riding)
 await vehicle(1);await key('f');await check(()=>riding&&!motor);await key('f')
 await p.evaluate(()=>{travel(0);Object.assign(game,{x:-4,z:13,blocks:[[-4,0,14,9,0],[-4,2,11,12,FITTED]]});rebuildBlocks();show('play');advance(.01);by('note').className=''})
 await check(()=>!by('moreActions').hidden&&by('prompt').textContent.includes('Abrir porta'))
 await snap('Door21');await key('e');await check(()=>game.openDoors.length===1)
 await p.locator('#moreActions').tap();await snap('Choices21');await click('near-light-switch')
 await check(()=>!!(houseLight()[4]&SWITCHED_OFF)&&game.openDoors.length===1)
 await p.evaluate(()=>{game.x=-4.5;game.z=9;advance(.01)})
 await check(()=>by('prompt').textContent.includes('Acender'))
 await key('e');await check(()=>!(houseLight()[4]&SWITCHED_OFF))
 await p.setViewportSize({width:390,height:844})
 await p.evaluate(()=>{en=true;show('play');advance(.01)})
 await check(()=>by('prompt').textContent.includes('Switch off'))
 await snap('Phone21')
 await p.locator('#prompt').tap();await check(()=>!!(houseLight()[4]&SWITCHED_OFF))
 await check(()=>by('note').getBoundingClientRect().bottom<=by('prompt').getBoundingClientRect().top)
 await p.locator('.district button').tap()
 await check(()=>mode==='quick'&&document.body.innerText.includes('Actions')&&document.documentElement.scrollWidth<=innerWidth)
 await snap('QuickPhone21')
 await key('q');await key('g');await key('f');await check(()=>mode==='play'&&building&&!riding)
 await key('q');await check(()=>mode!=='quick'&&mode!=='play')
 assert.deepEqual(errors,[]);console.log('PASS contextual keys, touch, quick actions, garage, rental, bike, doors, lights, tools, letter, English and building')
 }catch(e){console.error(e.stack);process.exitCode=1}
 finally{if(b)await b.close();server.close()}
})

