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
 await snap('Start16')
 await key('o');await click('shop-enter0');await snap('Store16');await click('shop-counter');await click('shop-counter');await click('shop-wear1')
 await check(()=>game.outfit===2&&game.coins===395&&valid(game))
 console.log('outfit')
 await p.evaluate(()=>{for(let [id,action] of [[0,'wear5'],[10,'deposit'],[10,'take'],[11,'mat0']]){
  act('shop-open');act('shop-enter'+id);act('shop-counter');act('shop-counter');act('shop-'+action);show('play')
 }})
 await key('k');await click('w-make0')
 await check(()=>game.shoes===2&&game.savings===0&&game.stock[0]===1&&valid(game))
 await p.evaluate(()=>{show('play');travel(0);game.x=-3;game.z=14.7;game.yaw=0;advance(.01)})
 await key('g');await key('z');await snap('Build16')
 await p.waitForFunction(()=>building&&sleeves.visible&&aimCell&&aimCell[3]===9)
 await key('e');await check(()=>game.blocks.length===1&&game.stock[0]===0&&valid(game))
 await key('g')
 await p.evaluate(()=>{game.z=game.blocks[0][2]+1.65;advance(.01);act('w-door')})
 await check(()=>game.openDoors.length===1&&valid(game))
 console.log('door')
 await p.evaluate(()=>{travel(2);advance(.01);const v=roadside[2];game.x=v.position.x;game.z=v.position.z;advance(.01)})
 await key('y');await click('car-rent')
 await check(()=>motor===2&&game.rental===2&&valid(game))
 await p.evaluate(()=>{keys.add('KeyW');for(let j=0;j<10;j++)advance(.04);keys.clear()})
 await key('y');await check(()=>game.parked.length===1&&!riding&&game.fuel<100&&valid(game))
 await key('y');await click('car-drive');await key('t')
 console.log('rental')
 await p.evaluate(()=>{travel(5);game.x=2;game.z=72;advance(.01)})
 await key('c');await p.waitForFunction(()=>submerged&&game.air<100&&!by('barair').hidden);await snap('Dive16')
 await check(()=>submerged&&game.air<100&&!by('barair').hidden)
 await p.evaluate(()=>{game.hp=1;game.air=.05;lifeTick(.2,false,0)})
 await check(()=>mode==='fainted'&&game.falls===1&&valid(game))
 await click('z-revive');await check(()=>mode==='arcade'&&shopId===9&&game.hp===100&&game.outfit===2&&game.blocks.length===1&&valid(game))
 console.log('revived')
 await click('play');await p.evaluate(()=>{travel(1);act('fish');castAge=1;cast=0;act('pull');reeling=.76})
 await snap('Reel16');await p.waitForFunction(()=>game.catchCount===1&&mode==='play')
 await check(()=>valid(game))
 for(const id of [0,4,6,13]){
  await p.evaluate(id=>{travel(id);game.yaw=0;const [x,z]=centre(id);game.x=x+(id===4?5:0);game.z=z+(id===0?-36:id===4?1:10);tilt=id===4?-.33:id===0?-.29:.15;game.first=id===4||id===0;advance(.01)},id);await snap('Zone16_'+id)
 }
 await p.setViewportSize({width:390,height:844});await snap('Mobile16')
 await p.evaluate(()=>{en=true;show('play')});await key('o');await check(()=>document.body.innerText.includes('Bank & ATM'))
 assert.deepEqual(errors,[]);console.log('PASS 0.16 daily life, vehicle, shop, diving, respawn, construction, fishing')
 }catch(e){console.error(e.stack);process.exitCode=1}
 finally{if(b)await b.close();server.close()}
})
