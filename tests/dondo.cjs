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
 b=await chromium.launch({executablePath:process.env.CHROME_EXE,headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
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
 await p.waitForSelector('[data-act=new]');await snap('title')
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

 await click('new');await click('begin');await click('play');await click('interact');await click('q-go15')
 await p.waitForFunction(()=>game.area===15&&loadedCity===15)
 await p.evaluate(()=>{game.seconds=24;tilt=.14;advance(.01)})
 await snap('Dondo9')
 await reach(0);await click('d-save');await reach(1);await click('d-save')
 await p.evaluate(()=>{game.x=-7.65;game.z=80.83;game.yaw=.06;tilt=.21;advance(.01)})
 await snap('Carriage9')
 await key('v');await snap('Museum9');await key('v')
 await reach(2);await click('d-save');await reach(3);await click('d-listen');await click('d-save')
 assert.equal((await state()).game.dondo,15)
 await p.evaluate(()=>saveQueue);await p.reload();await click('continue')
 assert(await p.evaluate(()=>game.area===15&&game.dondo===15&&mission()[0]===1&&game.invite===0))
 await reach(4);await click('d-start');await snap('Pitch9')
 const checkBall=()=>p.evaluate(()=>{
  camera.updateMatrixWorld()
  const ground=pitch.ball.localToWorld(new THREE.Vector3(0,-.32,0)).project(camera)
  return [(1-ground.y)*innerHeight/2,document.querySelector('.shoot').getBoundingClientRect().top]
 })
 const [bottom,bar]=await checkBall();console.log('Ball clearance',bar-bottom);assert(bottom<bar)
 for(let n=0;n<5;n++){
  await p.waitForFunction(()=>!!shootout&&!shootout.flight)
  if(n%2)await key('ArrowLeft')
  else await click('d-shot2')
 }
 await p.waitForFunction(()=>mode==='finalGoal');await click('d-start');await key('Escape')
 assert(await p.evaluate(()=>mode==='play'&&!shootout&&game.best===lastScore))
 await key('j');await click('l-jobs');await click('l-job11');await click('l-follow')
 for(const id of [4,0,4]){
  await follow(id);await key('x')
  if(await p.evaluate(()=>game.progress<3))await click('l-follow')
 }
 await click('l-opt0');await key('j');await click('d-shirt')
 assert(await p.evaluate(()=>game.jersey&&game.errands===2048&&game.coins===500))
 await p.evaluate(()=>{game.x=0;game.z=95.8;game.yaw=0;tilt=.08;advance(.01)})
 await snap('Jersey9')
 await p.setViewportSize({width:390,height:844})
 await reach(4);await click('d-start');await p.waitForFunction(()=>people.slice(northCast).every(p=>p.root.position.x>=3||!p.root.visible));await snap('Mobile9');const [foot,touch]=await checkBall();assert(foot<touch)
 await click('d-shot1');await click('play')
 assert.deepEqual(errors,[])
 console.log('PASS Dondo, early clues, save, penalties, new shirt, portrait layout')
 }catch(e){console.error(e.stack);process.exitCode=1}
 finally{if(b)await b.close();server.close()}
})
