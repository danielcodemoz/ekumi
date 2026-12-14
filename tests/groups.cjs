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
 
 await p.evaluate(()=>{travel(1);game.roam=true;game.x=-58;game.z=19.6;game.yaw=0;by('note').className='';advance(.02)})
 await key('g')
 const aim=async(x,y,z)=>p.evaluate(([x,y,z])=>{
  game.yaw=Math.atan2(x-game.x,game.z-z)
  tilt=Math.atan2(1.78-y,Math.hypot(x-game.x,z-game.z))
  advance(.03);blockAim()
 },[x,y,z])
 const look=async x=>p.evaluate(x=>{game.x=x;game.yaw=0;tilt=.15;advance(.02)},x)
 const inspect=()=>p.evaluate(()=>[mode,brush,game.blocks.length,hitIndex,by('aimText')?.textContent,originCell,pattern.length])
 const choose=async i=>{await key('q');await click('b-brush'+i)}
 await choose(9);await click('b-model2');await click('b-dye4');await snap('ModelMenu19');await click('play')
 await aim(-58,0,16);console.log('gate',await inspect())
 await check(()=>blueprint.length===9&&!editError(blueprint))
 await key('e');await check(()=>game.blocks.length===9&&valid(game))
 await choose(6);await click('play')
 await aim(-59,.5,16);await key('e')
 await aim(-57,3.5,16);console.log('selection',await inspect());await snap('Box19')
 await check(()=>blueprint.length===9&&!!originCell)
 await key('e');await check(()=>pattern.length===9&&brush===8)
 await look(-54);await aim(-54,0,16);await key('t')
 console.log('paste',await inspect())
 await check(()=>quarterTurn===1&&blueprint.length===9&&!editError(blueprint))
 await key('e');await check(()=>game.blocks.length===18&&valid(game)&&game.blocks.slice(-9).every(p=>(p[4]&3)===1))
 await key('u');await check(()=>game.blocks.length===9)
 await key('y');await check(()=>game.blocks.length===18)
 await look(-58);await choose(7);await click('b-dye2');await click('play')
 await aim(-59,.5,16);await key('e');await aim(-57,3.5,16);await key('e')
 await check(()=>game.blocks.filter(p=>((p[4]>>2)&15)===2).length===9)
 await key('u');await check(()=>!game.blocks.some(p=>((p[4]>>2)&15)===2))
 await key('y')
 await aim(-59,.5,16);await key('e');await key('x');await check(()=>!originCell)
 await check(()=>{
  const left=game.stock[2];game.stock[2]=1
  const no=editError([[-61,0,14,11],[-62,0,14,11]])
  game.stock[2]=left
  return !!no&&!!editError([[-59,0,16,0]])&&!!editError([[-68,0,15,0]])&&!!editError([[-63,0,14,0],[-63,0,14,0]])
 })
 await choose(9);await click('b-model0');await click('b-dye4');await click('play')
 await look(-62);await aim(-62,0,15);await snap('Preview19')
 console.log('veranda',await inspect());await check(()=>!editError(blueprint))
 await key('e');await look(-62);await snap('Varanda19')
 await check(()=>game.blocks.length===42&&valid(game))
 await p.setViewportSize({width:390,height:844})
 await choose(9);await click('b-model1');await snap('Phone19')
 await check(()=>document.querySelector('.tools18').scrollWidth<=document.querySelector('.tools18').clientWidth+1)
 await click('play');await look(-62);await aim(-62,0,17)
 console.log('stall',await inspect())
 await check(()=>blueprint.length===18&&new Set(blueprint.map(p=>p.slice(0,3).join())).size===18)
 await p.evaluate(()=>{en=true;show('play')});await key('q');await check(()=>document.body.innerText.includes('Copy area'))
 await p.evaluate(()=>{act('play');save();return saveQueue});await p.reload();await click('continue')
 await check(()=>valid(game)&&game.blocks.length===42&&!pattern.length)
 assert.deepEqual(errors,[]);console.log('PASS area, material counts, validation, rotation, redo, models, mobile, EN, save')

 }catch(e){console.error(e.stack);process.exitCode=1}
 finally{if(b)await b.close();server.close()}
})
