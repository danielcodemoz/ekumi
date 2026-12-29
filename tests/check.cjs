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
 b=await chromium.launch({executablePath:process.env.CHROME_EXE,headless:true,args:['--mute-audio','--enable-unsafe-swiftshader','--use-angle=swiftshader']})
 const ctx=await b.newContext({viewport:{width:1056,height:624},acceptDownloads:true})
 const p=await ctx.newPage(),errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,260))})
 p.setDefaultTimeout(40000)
 const click=a=>p.locator('[data-act="'+a+'"]').click(),snap=async n=>{if(process.env.SNAPS){await p.waitForTimeout(390);await p.screenshot({path:'../work/'+n+'.jpg',quality:82})}}
 const state=()=>p.evaluate(()=>({mode,game,stats:renderer.info.render.calls}))
 const key=k=>p.keyboard.press(k)
 const go=async z=>{await p.evaluate(z=>{for(let i=0;i<450&&Math.abs(game.z-z)>.17;i++){keys.add(game.z>z?'KeyW':'KeyS');advance(.05);keys.clear()}},z);let x=await state();console.log('walk',x.game.z,x.mode);assert(Math.abs(x.game.z-z)<.21)}
 await p.goto('http://127.0.0.1:'+server.address().port+'/jogar.html')
 await p.waitForSelector('[data-act=new]');await snap('title')
 const follow=async (id,stopZ=null)=>p.evaluate(([id,stopZ])=>{
   // Refresh the route when a pedestrian or a vehicle crosses it.
   for(let attempt=0;attempt<6;attempt++){
   const path=findRoute(id)
   for(let [x,z] of path){
    let idle=0
    for(let j=0;j<650;j++){
     const d=Math.hypot(x-game.x,z-game.z)
     if(stopZ!==null && game.z<=stopZ)return [nearest(),game.x,game.z]
     if(d<.03)break
     game.yaw=Math.atan2(x-game.x,game.z-z)
     keys.add('KeyW');advance(Math.min(.05,d/3.7));keys.clear()
     if(Math.hypot(x-game.x,z-game.z)>=d-.0001)idle++;else idle=0
     if(idle>=12)break
    }
    if(idle>=12)break
   }
   if(nearest()===id&&(stopZ===null||game.z<=stopZ))break
   }
   return [nearest(),game.x,game.z]
 },[id,stopZ])
 const reach=async id=>{let a=await follow(id);console.log('route',id,a);assert.equal(a[0],id);await key('e')}
 await click('lang');await click('new');await click('model1');await snap('avatar');await click('model0');await click('begin');await click('play');await snap('pier')
 assert.equal((await state()).game.area,2)
 await key('j');await snap('journal');await key('Escape')
 await reach(0);await click('q-case');await reach(1);await click('q-clock');await reach(2);await click('q-trust2')
 await reach(5);await click('q-go0')
 assert(await p.isVisible('#radar'))
 const tick=await p.evaluate(()=>tide.value)
 await click('map');await click('mark4');await click('orient')
 assert.deepEqual(await p.evaluate(()=>[destination(),locationIndex()]),[4,0])
 await key('m');await click('mark0');await click('orient')
 assert(await p.evaluate(()=>tide.value>0 && waypoint===-1))
 assert.notEqual(await p.evaluate(()=>tide.value),tick)
 assert.deepEqual(await p.evaluate(()=>[[0,22.8],[0,13],[-4,13]].map(([x,z])=>surface(x,z))),['wood','stone','sand'])
 assert(await p.evaluate(()=>['wood','stone','sand'].every(f=>footClip(f,1).getChannelData(0).some(x=>Math.abs(x)>.05))))
 await p.evaluate(()=>{game.yaw=0})
 await go(16.5);await key('e');await click('q-met')
 await reach(1);await click('q-stall');await reach(0);await click('accept');await p.evaluate(()=>{game.yaw=0})
 await key('i');await click('map');await snap('map');await key('Escape')
 assert.equal((await state()).game.request,true)
 await reach(5);await click('sail');await snap('crossing');await click('skip')
 assert(await p.evaluate(()=>inland()))
 await key('m');await snap('bay');await key('Escape')
 await reach(0);await click('harvest');await reach(0);await reach(0)
 assert((await state()).game.cargo)
 await reach(5);await click('sail');await click('skip')
 await key('v');await p.waitForTimeout(450);assert(await p.evaluate(()=>game.first&&!hero.root.visible))
 await snap('eyes');await key('v')
 await go(6.4);await snap('mkt');await key('e');assert.equal((await state()).game.coins,650);await click('play')
 await reach(0);await click('q-report');await click('q-ledger');await click('play')
 await reach(0);await snap('amina-fixed');assert.equal(await p.locator('[data-act=accept]').count(),0)
 await click('track');assert.equal(await p.evaluate(()=>destination()),2)
 await p.evaluate(()=>{game.yaw=0;game.x=0;game.z=6.4})
 await reach(2);await click('buy');assert.equal((await state()).game.coins,50)
 assert.equal((await follow(3,-18.4))[0],3);await key('b');await click('put');await key('z');await key('r')
 for(let i=0;i<5;i++)await click('put')
 await snap('construction');await click('put');await key('e');await click('play')
 await key('Escape');await click('save');await p.evaluate(()=>saveQueue)
 const dl=p.waitForEvent('download');await click('export1');let file=await dl
 let output=JSON.parse(fs.readFileSync(await file.path(),'utf8'));assert(output.entered);assert.equal(output.turn,1)
 const progress=()=>p.evaluate(()=>[mission()[0],game.area,game.coins,game.kit,game.wood,game.clay,game.parts,game.wardrobe,game.entered,game.turn])
 const previous=await progress()
 await click('leave');await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));await ctx.setOffline(true)
 await p.reload();await click('continue');assert((await state()).game.entered)
 await key('Escape');await click('settings');await click('pt');await click('back');await click('leave');await click('slots')
 const upload=p.waitForEvent('filechooser');await click('import2');await (await upload).setFiles({name:'test.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(output))});await click('resume2')
 assert.equal((await state()).game.parts,6);
 assert.deepEqual(await progress(),previous)
 const stored=await p.evaluate(()=>JSON.parse(JSON.stringify(slots[2])))
 delete stored.updated;delete output.updated
 assert.deepEqual(stored,output)
 console.log('PASS: same mission, area, wallet and inventory after offline export/import')
 assert(await p.evaluate(()=>{
  const path=findRoute(4)
  return path.length>=2 && path.every(([x,z],i)=>!i||Array.from({length:100},(_,n)=>free(x+(path[i-1][0]-x)*n/100,z+(path[i-1][1]-z)*n/100)).every(Boolean))
 }))
 await key('Escape');await click('reset');await reach(4);assert((await state()).game.blue)
 await click('q-blue');await snap('fort')
 await reach(5);await click('q-go3');await snap('mossuril')
 await reach(0);await click('q-walk')
 for(let i=1;i<=3;i++)await reach(i)
 await reach(0);await click('q-bike');await reach(5);await click('q-go4')
 await snap('nampula');await reach(0);await click('q-hear');await reach(1)
 await click('q-clip2');assert.equal((await state()).game.tracks,0)
 for(let i=0;i<3;i++)await click('q-clip'+i)
 await click('q-edit');await click('q-quiet');await snap('end')
 assert.equal((await state()).game.broadcast,2);await click('play')
 await p.evaluate(()=>saveQueue);await p.reload();await click('continue')
 assert.deepEqual(await p.evaluate(()=>[game.area,mission()[0],game.coins]),[4,9,50])
 console.log('PASS: Act I')
 await p.waitForFunction(()=>!!recordedFeet,{},{timeout:8000})
 await reach(5);await click('q-go5');await snap('nacala')
 await reach(0);await click('openCase');await reach(1);await click('dive');await snap('dive')
 await key('e');await click('collect')
 for(let i of [2,3]){await reach(i);await click('collect')}
 await reach(0);await click('solve1');await click('play')
 await p.evaluate(()=>saveQueue)
 assert.equal((await state()).game.reports,1)
 await p.reload();await click('continue');assert.equal(await p.evaluate(()=>mission()[0]),10)
 await reach(5);await click('q-go12');await key('m');await snap('quelimane');await key('Escape')
 console.log('PASS: recorded footsteps, offline Nacala dive and onward route')
 assert.deepEqual(errors,[])
 console.log('PASS: radar, routing, ocean, steps, offline reload, PT/EN, cargo, house, wallet, save, export/import, fort')
 }catch(e){console.error(e.message);process.exitCode=1}
 finally{if(b)await b.close();server.close()}
})
