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

 await click('new');await click('begin');await click('play');await click('interact');await click('q-go14')
 await p.waitForFunction(()=>game.area===14&&loadedCity===14)
 await p.evaluate(()=>{game.seconds=24;tilt=.18;advance(.01)})
 await snap('Chimoio8')
 await p.evaluate(()=>{game.x=-7.7;game.z=85.6;game.yaw=0;advance(.01)})
 await snap('Cantina8')
 await p.evaluate(()=>{game.z=79.9;tilt=.14;advance(.01)})
 await snap('Sala8')
 await reach(0);await click('m-start');await reach(1);await click('m-save')
 await p.evaluate(()=>{game.x=7.7;game.z=80.5;game.yaw=0;tilt=.15;advance(.01)})
 await snap('Escola8')
 await reach(2);await click('m-save')
 await reach(3);await click('m-bowl');await click('m-save')
 assert.equal((await state()).game.chimoio,15)
 await p.evaluate(()=>saveQueue);await p.reload();await click('continue')
 assert(await p.evaluate(()=>game.area===14&&game.chimoio===15&&mission()[0]===1&&game.record===0))
 await p.evaluate(()=>{game.x=0;game.z=98;game.yaw=0;game.dusk=true;setDistrictLight();tilt=.18;advance(.01)})
 await snap('Poente8')
 await key('j');await click('l-jobs');await click('l-job9');await click('l-follow')
 assert(await p.evaluate(()=>game.side===10&&destination()===2))
 await follow(2);await key('x');await click('l-follow')
 await follow(4);await key('x');await click('l-follow')
 await follow(2);await key('x');await click('l-opt0')
 await key('j');await click('m-sketch');await click('m-morning')
 assert(await p.evaluate(()=>game.errands===512&&!game.dusk&&game.coins===500))
 console.log('PASS market, school, canteen, early clues, lighting, side quest and save')
 assert.deepEqual(errors,[])
 }catch(e){console.error(e.message);process.exitCode=1}
 finally{if(b)await b.close();server.close()}
})
