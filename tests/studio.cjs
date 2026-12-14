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
 
 await p.evaluate(()=>{travel(13);by('note').className='';game.roam=true;tilt=.14;advance(.02)})
 await snap('Traffic18')
 await p.evaluate(()=>{game.x=0;game.z=53;game.yaw=0;tilt=.12;advance(.02)})
 await snap('Street18')
 await key('m');await click('mark7');await snap('Map18');await click('orient')
 await reach(7);await check(()=>mode==='arcade'&&shopId===12)
 await snap('Hall18')
 for(const j of [0,1,2]){
  await click('hall-walk'+j)
  await p.waitForFunction(()=>mode==='exhibit'||mode==='postcard')
  if(j===2)await snap('Card18')
  await click('arcade')
 }
 await key('Escape')
 await p.evaluate(()=>{save();return saveQueue})
 await p.reload();await click('continue')
 await check(()=>hasPrint(13)&&valid(game))
 await p.evaluate(()=>{travel(0);game.x=-3;game.z=14.7;game.yaw=0;advance(.02)})
 await key('g');await key('q');await click('b-brush3');await click('b-dye4')
 await snap('Kit18');await click('play')
 await p.waitForFunction(()=>aimCell&&building&&brush===3)
 await key('e');await check(()=>!!originCell)
 await p.evaluate(()=>{game.x=-5;advance(.01)})
 await snap('Ghost18')
 await key('e');await check(()=>game.blocks.length===9&&valid(game))
 await snap('Wall18')
 await key('u');await check(()=>!game.blocks.length)
 await key('y');await check(()=>game.blocks.length===9)
 await key('q');await click('b-brush4');await click('b-dye10');await click('play')
 await key('e');await check(()=>game.blocks.some(p=>p[4]===40))
 await key('c');await check(()=>brush===0&&glaze===10)
 await key('t');await check(()=>quarterTurn===1)
 await p.setViewportSize({width:390,height:844})
 await snap('BuildPhone18')
 await key('q');await snap('KitPhone18');await click('b-land');await click('b-jump1')
 await check(()=>game.area===1&&building&&valid(game))
 await p.evaluate(()=>{game.yaw=0;game.x=-57;game.z=19.65;tilt=.56;advance(.03)})
 await key('q');await click('b-shape7');await click('b-brush2');await click('b-dye4');await click('play')
 await key('e');await check(()=>!!originCell&&!!document.querySelector('[data-act="b-drop"]'))
 await p.evaluate(()=>{game.x=-60;game.z=18.4;advance(.03)})
 await check(()=>profile===7&&blueprint.length>=8&&!editError(blueprint))
 await key('e');await check(()=>game.blocks.some(p=>p[4]>>6===7))
 await p.evaluate(()=>{let p=game.blocks.find(p=>p[4]>>6===7);game.x=p[0];game.z=p[2];advance(.03)})
 await check(()=>hero.root.position.y===.088&&!occupied(game.x,game.z))
 await p.evaluate(()=>{en=true;show('play')});await key('q');await check(()=>document.body.innerText.includes('Builder'))
 await p.evaluate(()=>{act('play');save();return saveQueue})
 await p.reload();await click('continue');await check(()=>game.blocks.some(p=>p[4]===40)&&hasPrint(13)&&valid(game))
 assert.deepEqual(errors,[]);console.log('PASS gallery, album, preview, 9 parts, undo, redo, paint, sample, turn, PT/EN, save and recall')
 }catch(e){console.error(e.stack);process.exitCode=1}
 finally{if(b)await b.close();server.close()}
})
