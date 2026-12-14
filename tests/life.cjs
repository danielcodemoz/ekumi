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

 await click('new');await click('nickname1');await click('begin');await snap('opening7')
 await click('play');await key('v');await snap('hands7');await key('v');await key('l');await snap('paper7')
 assert((await state()).game.letters===4)
 await click('l-letters');await click('book');await snap('journal7')
 await key('Escape');await p.evaluate(()=>travel(4));await key('p');await click('l-buy');await click('l-bank')
 await click('l-loan');await click('l-phone');await snap('phoneapp7')
 const [photo]=await Promise.all([p.waitForEvent('download'),click('l-shoot')])
 const png=fs.readFileSync(await photo.path())
 assert.equal(png.subarray(1,4).toString(),'PNG');assert(png.length>40000)
 await key('Escape');await key('t');await click('l-ride3');await snap('car7')
 await p.waitForFunction(()=>motor===3&&auto.visible)
 await key('t');await p.evaluate(()=>travel(13));await snap('tete7')
 await p.evaluate(()=>travel(5));await snap('nacala7')
 await p.evaluate(()=>{game.x=2;game.z=72;advance(.01)});await key('c');await snap('sea7')
 await p.waitForFunction(()=>submerged&&shoal.visible)
 await key('Space');await p.waitForFunction(()=>!submerged);await p.evaluate(()=>travel(6));await snap('pemba7')
 await p.evaluate(()=>saveQueue);await p.reload();await click('continue')
 assert(await p.evaluate(()=>game.nickname===1&&game.phone&&game.letters===4&&game.debt===300&&game.garage===2))
 assert.deepEqual(errors,[]);console.log('PASS browser / letters / PNG',png.length,'/ vehicle / sea / persistence')
 }catch(e){console.error(e.message);process.exitCode=1}
 finally{if(b)await b.close();server.close()}
})
