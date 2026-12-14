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
 const ctx=await b.newContext({viewport:{width:1056,height:624},acceptDownloads:true})
 const p=await ctx.newPage(),errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,260))})
 p.setDefaultTimeout(90000)
 const click=a=>p.locator('[data-act="'+a+'"]').click(),snap=async n=>{if(process.env.SNAPS){await p.waitForTimeout(390);await p.screenshot({path:'../work/'+n+'.jpg',quality:82})}}
 const state=()=>p.evaluate(()=>({mode,game,stats:renderer.info.render.calls}))
 const key=k=>p.keyboard.press(k)
 const go=async z=>{await p.evaluate(z=>{for(let i=0;i<450&&Math.abs(game.z-z)>.17;i++){keys.add(game.z>z?'KeyW':'KeyS');advance(.05);keys.clear()}},z);let x=await state();console.log('walk',x.game.z,x.mode);assert(Math.abs(x.game.z-z)<.21)}
 await p.goto('http://127.0.0.1:'+server.address().port+'/')
 await p.waitForSelector('[data-act=new]');
 const follow=async id=>p.evaluate(id=>{
   const path=findRoute(id)
   for(let [x,z] of path){
    for(let j=0;j<650;j++){
     const d=Math.hypot(x-game.x,z-game.z)
     if(d<.03)break
     game.yaw=Math.atan2(x-game.x,game.z-z)
     keys.add('KeyW');advance(Math.min(.05,d/3.7));keys.clear()
    }
   }
   return [nearest(),game.x,game.z]
 },id)
 const reach=async id=>{let a=await follow(id);console.log('route',id,a);assert.equal(a[0],id);await key('e')}

 await click('new');await click('begin');await click('play')
 const check=async f=>assert(await p.evaluate(f),f.toString())
 
 await key('g');await key('q');await click('b-house')
 await check(()=>mode==='houseplan'&&housePanel().includes('Pomar'))
 await click('b-h-wall1');await click('b-h-tiles4')
 await snap('Planta20')
 await p.setViewportSize({width:390,height:844})
 await click('b-h-layout0');await click('b-h-roof1');await click('b-h-light2')
 await check(()=>document.querySelector('.housePanel').scrollWidth<=document.querySelector('.housePanel').clientWidth+2)
 await snap('Mobile20')
 await p.setViewportSize({width:1152,height:680})
 await click('b-h-layout1');await click('b-h-roof0');await click('b-h-light1')
 await click('b-orchard')
 await p.waitForFunction(()=>game.area===1&&building&&brush===10&&blueprint.length===homePieces().length&&blueGhost.visible)
 const info=()=>p.evaluate(()=>[mode,game.x,game.z,game.area,game.yaw,tilt,game.blocks.length,brush,blueprint.length,by('aimText')?.textContent,game.openDoors,by('note').textContent])
 console.log('site',await info())
 await check(()=>!editError(blueprint)&&blueGhost.visible)
 await snap('HousePreview20')
 await key('e')
 const total=await p.evaluate(()=>homePieces().length)
 await check(()=>valid(game)&&game.blocks.length===homePieces().length&&game.stock.every(n=>!n))
 await key('u');await check(()=>!game.blocks.length&&game.stock.every(n=>!n))
 await key('y');await check(()=>game.blocks.length===homePieces().length)
 await key('g')
 await p.evaluate(()=>{if(!game.first)act('view');tilt=-.18;by('note').className='';advance(.02)})
 await p.evaluate(()=>{ui.classList.add('scenic');game.roam=true})
 await snap('Exterior20')
 await p.evaluate(()=>ui.classList.remove('scenic'))
 const door=await p.evaluate(()=>game.blocks.find(p=>p[3]===9&&(p[4]&3)===0))
 const walk=async(x,z)=>{const res=await p.evaluate(([x,z])=>{
  for(let i=0;i<160;i++){
   let d=Math.hypot(game.x-x,game.z-z);if(d<.045)break
   game.yaw=Math.atan2(x-game.x,game.z-z)
   keys.add('KeyW');advance(Math.min(.03,d/4));keys.clear()
  }return [game.x,game.z,Math.hypot(game.x-x,game.z-z)]
 },[x,z]);console.log('walk',x,z,res);assert(res[2]<.12)}
 const [x,,z]=door
 await walk(x,z+1.5);await check(()=>!free(nearDoor()[0],nearDoor()[2]))
 await key('e');await check(()=>game.openDoors.length===1)
 await walk(x,z-2)
 await p.evaluate(()=>{game.yaw=-.38;tilt=.46;by('note').className='';advance(.016)})
 await snap('Sala20')
 await check(()=>lamp.intensity>0&&houseLight()&&nearDoor()[0]===Math.round(game.x)+1)
 await key('r');await check(()=>!!(houseLight()[4]&SWITCHED_OFF))
 await key('e');await check(()=>game.openDoors.length===2)
 await walk(x+2,z-2)
 await p.evaluate(()=>{game.yaw=.25;tilt=.57;by('note').className='';advance(.016)})
 await snap('Quarto20')
 await key('q');await click('near-light-switch');await check(()=>lamp.intensity===0||game.blocks.filter(p=>p[3]===12&&!(p[4]&SWITCHED_OFF)).length===0)
 await p.evaluate(()=>save());await p.reload();await click('continue')
 await check(()=>valid(game)&&game.openDoors.length===2&&game.blocks.filter(p=>p[3]===12&&(p[4]&SWITCHED_OFF)).length===2)
 await key('r');await check(()=>!(houseLight()[4]&SWITCHED_OFF))
 await walk(x,z-2);await walk(x,z+2)
 await key('g');await key('q');await click('b-house')
 await click('b-h-layout0');await click('b-h-roof1');await click('b-h-furniture0');await click('b-h-light2')
 await click('b-orchard');console.log('arrival',await info());await p.waitForFunction(()=>blueprint.length===homePieces().length&&blueGhost.visible)
 console.log('second site',await info());await key('e')
 await check(()=>valid(game)&&game.blocks.filter(p=>p[3]===9).length===3&&game.stock.every(n=>!n))
 await key('u');assert.equal((await state()).game.blocks.length,total)
 await p.evaluate(()=>{en=true;show('play')});await key('q');await click('b-house')
 await check(()=>document.body.innerText.includes('Living room')&&document.body.innerText.includes('Orchard'))
 await check(()=>{
  for(const layout of [0,1])for(const roof of [0,1,2])for(const light of [0,1,2])for(const furniture of [0,1])for(const rot of [0,1,2,3]){
   homePlan={...homePlan,layout,roof,light,furniture};quarterTurn=rot
   const v=stampPieces([-58,0,14])
   if(v.some(p=>!validFinish(p[3],p[4]))||new Set(v.map(p=>p.slice(0,3).join())).size!==v.length)return false
  }
  return !validFinish(9,1536)&&!validFinish(0,512)&&!validFinish(12,1024)
 })
 assert.deepEqual(errors,[]);console.log('PASS house plans, 144 combinations, auto site, inventory, undo, collisions, doors, lights, save, re-entry, two houses, mobile and EN')

 }catch(e){console.error(e.stack);process.exitCode=1}
 finally{if(b)await b.close();server.close()}
})

