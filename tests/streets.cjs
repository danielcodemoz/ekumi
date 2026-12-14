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
 p.setDefaultTimeout(40000)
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
 
 await p.evaluate(()=>{travel(13);by('note').className='';game.roam=true;game.yaw=0;tilt=.14;advance(.02)})
 await snap('Tete17')
 await key('m');await click('mark6');await snap('Map17');await click('orient')
 await p.evaluate(()=>{game.x=0;game.z=79;game.yaw=0;tilt=.145;advance(.03)})
 await snap('Bridge17')
 await p.evaluate(()=>{game.x=0;game.z=61;game.yaw=0;tilt=.14;advance(.02)})
 await snap('Centro17')
 await reach(6);await check(()=>mode==='business'&&valid(game));await click('streetRoute');await check(()=>waypoint===6);await key('e')
 await key('Escape')
 await p.evaluate(()=>{show('play');const [x,z]=entrances[0];game.x=x;game.z=z;advance(.016)})
 await key('e');await check(()=>mode==='arcade'&&shopId===0)
 await click('play')
 await p.evaluate(()=>{initSound();game.coins=740;game.catchCount=4;game.garage=0;game.x=0;game.z=65;game.yaw=0;advance(.016)})
 for(let id of [1,2,3]){
  await p.evaluate(id=>{
   game.x=0;game.z=65;game.yaw=0;rideSelect(id);keys.add('KeyW');advance(.04)
   if(!rideMix)throw Error('No vehicle sound')
   window.meter=ctx.createAnalyser();meter.fftSize=2048;rideMix.bus.connect(meter)
  },id)
  await p.waitForTimeout(430)
  const [type,level]=await p.evaluate(()=>{
   const buf=new Float32Array(2048);meter.getFloatTimeDomainData(buf);keys.clear()
   return [rideMix.id,Math.max(...buf.map(Math.abs))]
  })
  assert.equal(type,id);assert(level>.001,'silent '+id);console.log('vehicle sound',id,level)
  await key('t');await check(()=>!riding&&!rideMix)
 }
 await p.evaluate(()=>{travel(6);game.x=0;game.z=75;game.yaw=0;tilt=.11;for(let j=0;j<20;j++)advance(.05);by('note').className=''})
 await snap('Surface17')
 const dive=await p.evaluate(()=>{
  act('l-depth');const samples=[]
  for(let j=0;j<22;j++){advance(.05);samples.push([depthMix,hero.root.position.y,camera.position.y])}
  return samples
 })
 assert(dive[0][0]<.1&&dive.at(-1)[0]===1)
 for(let i=1;i<dive.length;i++)assert(Math.abs(dive[i][1]-dive[i-1][1])<.26)
 await snap('Under17')
 await p.evaluate(()=>{keys.add('KeyS');for(let j=0;j<65;j++)advance(.05);keys.clear()})
 await check(()=>!swimming()&&!submerged&&!shoreMix&&hero.root.position.y===0&&ocean.visible&&sky.visible)
 await snap('Shore17')
 for(let id of [2,4,5,6,8,11,14,15]){
  await p.evaluate(id=>{travel(id);let [x,z]=districtCentre();game.x=x-(riverPlace(id)?0:7);game.z=z+(riverPlace(id)?9:0);game.yaw=riverPlace(id)?0:Math.PI/2;hero.root.rotation.y=Math.PI-game.yaw;tilt=.13;by('note').className='';advance(.02)},id)
  if([4,6,11,15].includes(id))await snap('Street17_'+id)
 }
 await p.setViewportSize({width:390,height:844});await key('m');await snap('MapPortrait17')
 await click('mark6');await click('orient');await check(()=>waypoint===6)
 assert.deepEqual(errors,[]);console.log('PASS physical shop entrance, Tete, motor audio, cycling, surfacing and climb, mobile map')
 }catch(e){console.error(e.stack);process.exitCode=1}
 finally{if(b)await b.close();server.close()}
})
