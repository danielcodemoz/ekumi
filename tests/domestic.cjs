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
 
 const diagnostics=[]
 p.on('console',m=>{if(/shader error|INVALID_OPERATION/i.test(m.text()))diagnostics.push(m.text().slice(0,180))})
 await check(()=>{
  const old=structuredClone(game)
  delete old.reserve;delete old.dayMinute
  return valid(old)&&old.dayMinute===-1&&old.reserve.length===5&&
   !valid({...game,reserve:[20,11,0,0,0]})&&!valid({...game,reserve:[0,-1,0,0,0]})&&
   !valid({...game,reserve:[1]})&&!valid({...game,dayMinute:1440})&&!valid({...game,dayMinute:-.1})
 })
 await key('g');await key('q');await click('b-house');await click('b-orchard')
 await p.waitForFunction(()=>blueprint.length===homePieces().length&&blueGhost.visible)
 await key('e');await key('g')
 await p.evaluate(()=>{if(!game.first)act('view');game.roam=true;game.food=68;game.hp=56;game.wood=4;game.energy=60;advance(.01)})
 const door=await p.evaluate(()=>game.blocks.find(p=>p[3]===9&&(p[4]&3)===0))
 const walk=async(x,z)=>{const res=await p.evaluate(([x,z])=>{
  for(let i=0;i<160;i++){
   let d=Math.hypot(game.x-x,game.z-z);if(d<.045)break
   game.yaw=Math.atan2(x-game.x,game.z-z)
   keys.add('KeyW');advance(Math.min(.03,d/4));keys.clear()
  }return [game.x,game.z,Math.hypot(game.x-x,game.z-z)]
 },[x,z]);console.log('walk',x,z,res);assert(res[2]<.12)}
 const [x,,z]=door

 await walk(x,z+1.5);await key('e');await walk(x,z-2);await key('e')
 await walk(x+2,z-2);await walk(x+2,z-3)
 await p.evaluate(()=>{by('note').className='';game.yaw=.28;tilt=.68;advance(.01)})
 await check(()=>nearbyActions()[0].id==='room-17'&&by('prompt').textContent.includes('Dormir'))
 await snap('Bed22')
 await key('e');await check(()=>mode==='bedtime');await snap('Wake22')
 await click('room-wake3')
 await check(()=>mode==='play'&&game.dayMinute>=0&&game.dayMinute<2&&game.hp===71&&game.energy===100&&game.food<61&&game.food>58&&shiftNow()===3&&valid(game))
 await p.evaluate(()=>{by('note').className='';advance(.01)})
 await check(()=>by('dayClock').getBoundingClientRect().bottom<by('radar').getBoundingClientRect().top)
 await snap('Room22')
 await walk(x+3,z-3);await key('e');await check(()=>mode==='cupboard')
 await click('room-put0');await click('room-put2');await click('room-put2');await click('room-take2')
 await check(()=>game.wood===3&&game.reserve.join()==='1,0,1,0,0'&&game.meals===1&&valid(game))
 await snap('Shelf22')
 await p.evaluate(()=>saveQueue);await p.reload();await click('continue')
 await check(()=>game.reserve[2]===1&&game.reserve[0]===1&&game.dayMinute>=0&&game.dayMinute<10&&sky.material.uniforms.night.value>.9&&valid(game))
 await walk(x+3,z-2);await walk(x,z-2);await walk(x,z-4)
 await key('e');await check(()=>mode==='dining')
 await click('room-serve');await check(()=>game.reserve[0]===0&&game.meals===1&&game.hp===81&&game.food>98&&valid(game))
 await walk(x,z-3);await key('q');await click('near-room-13');await check(()=>mode==='resting')
 await click('room-rest');await check(()=>game.energy===100)
 await walk(x,z+3)
 await p.evaluate(()=>{game.first=false;game.yaw=.08;tilt=.04;zoom=7.6;by('note').className='';advance(.01)})
 await check(()=>!roomItems().length)
 await p.evaluate(()=>ui.classList.add('scenic'))
 await snap('Night22')
 await p.evaluate(()=>{ui.classList.remove('scenic');game.yaw=0;game.first=true})
 await walk(x,z-2);await walk(x+2,z-2);await walk(x+2,z-3)
 await p.setViewportSize({width:390,height:844})
 await p.evaluate(()=>{en=true;show('play')})
 await p.locator('#prompt').tap()
 await check(()=>mode==='bedtime'&&document.body.innerText.includes('Midnight')&&by('ui').scrollWidth<=innerWidth)
 await snap('WakeMobile22')
 await p.locator('[data-act=room-wake0]').tap()
 await check(()=>game.dayMinute>=360&&game.dayMinute<363&&shiftNow()===0&&sky.material.uniforms.night.value<.1)
 await key('q');await click('near-room-14')
 await check(()=>mode==='cupboard'&&document.querySelector('.homeLife').scrollWidth<=document.querySelector('.homeLife').clientWidth+1)
 await snap('ShelfMobile22')
 await p.evaluate(()=>{
  game.reserve=[20,10,0,0,0];game.meals=20
  act('room-put2');act('room-take0')
 })
 await check(()=>game.wood===3&&game.meals===20&&reserveCount(game.reserve)===30&&valid(game))
 await key('Escape');await key('e');await click('room-regional')
 await check(()=>game.dayMinute===-1&&!by('dayClock')&&valid(game))
 await p.evaluate(()=>{game.food=5;act('interact');act('room-wake1')})
 await check(()=>mode==='bedtime'&&game.dayMinute===-1)
 await p.evaluate(()=>{game.food=50;act('room-wake1')})
 await check(()=>shiftNow()===2&&sky.material.uniforms.dawn.value>.95)
 await check(()=>{
  const t=game.seconds
  game.dayMinute=1439.99;tickClock(.02)
  if(game.dayMinute>=.02||game.seconds!==t)return false
  game.dayMinute=560
  return shiftNow()===1
 })
 await key('e');await click('room-wake2')
 await check(()=>shiftNow()===3&&game.dayMinute>=1080&&game.dayMinute<1083)
 await check(()=>{
  game.blocks=[[-61,0,13,17],[-61,0,14,7]];game.x=-61;game.z=14.8;rebuildBlocks()
  if(roomItems().length)return false
  game.blocks.pop();rebuildBlocks()
  return roomItems().length===1&&game.reserve[0]===20
 })
 assert.deepEqual(diagnostics,[]);assert.deepEqual(errors,[])
 console.log('PASS walkable home, 4 wake times, night, shelf, meals, rest, mobile EN, validation, reload, blocked access')
 }catch(e){console.error(e.stack);process.exitCode=1}
 finally{if(b)await b.close();server.close()}
})

