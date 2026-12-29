const assert=require('node:assert/strict'),fs=require('fs'),path=require('path')
const THREE=require('../dist/three.min.js')
const noop=()=>{}
const canvas=new Proxy({measureText:x=>({width:x.length*11})},{get:(o,k)=>o[k]||noop})
const element=()=>({getContext:()=>canvas,classList:{remove:noop,toggle:noop},style:{},dataset:{},addEventListener:noop})
const elements={ui:element(),importer:element(),note:element()}
const document={createElement:element,body:{prepend:noop},getElementById:id=>elements[id],documentElement:{},querySelector:()=>null,addEventListener:noop}
const requestAnimationFrame=noop,events={},window={},innerWidth=1140,innerHeight=680,matchMedia=()=>({matches:true}),addEventListener=(k,f)=>events[k]=f,location={protocol:'file:'},localStorage={
 getItem:k=>{if(k===badRead)throw Error('read');return memory.get(k)??null},
 setItem:(k,v)=>{if(k===badWrite)throw Error('quota');memory.set(k,v)}
}
const memory=new Map()
let badRead='',badWrite='',yes=true
const confirm=()=>yes
THREE.WebGLRenderer=class{constructor(){this.shadowMap={};this.domElement=element();this.render=this.setPixelRatio=this.setSize=noop}}
// Keep the game's autosave running without holding Node open after the assertions.
const setInterval=(fn,ms,...args)=>globalThis.setInterval(fn,ms,...args).unref()
const code=fs.readFileSync(path.join(__dirname,'../dist/game.js'),'utf8').split("load().then(")[0]
async function scenarios(){
 sound=false;localFallback=true;act('new');act('begin');act('play')
 const tab=i=>act('firm-view'+i), doIt=(...steps)=>steps.forEach(a=>act('firm-'+a))
 const run=sec=>{for(let n=0;n<sec*20;n++)shifts65(.05)}
 act('shop-open');tab(0);doIt('buy','confirm','hire','start');run(45);doIt('take');run(8)
 await saveQueue
 const old=structuredClone(game)
 for(const shop of old.stalls65)delete shop.route
 const restored=parse44(JSON.stringify(old))
 assert.deepEqual(restored.stalls65,game.stalls65);assert.equal(restored.coins,402)
 const [f,g]=game.stalls65
 doIt('market','supply1','extend','cancel','build')
 assert.equal(game.coins,402);assert(!f.route.built)
 doIt('extend','build','build')
 assert.equal(game.coins,327);assert(f.route.built&&!f.route.wide)
 assert.equal(totals65(f,0,true).net,44)
 assert.equal(totals65(preview70(f,0),0,true).net,9)
 tab(1);doIt('buy','confirm','market','extend','build')
 assert(!g.route.built);assert.equal(game.coins,87)
 doIt('cancel','market','start')
 assert.equal(totals65(preview70(f,0),0,true).net,18)
 run(37)
 assert.equal(till65(game,0),44)
 assert.equal(totals65(f,0,true).net,18)
 assert.equal(plan70(f,0).clients,4)
 assert.equal(plan70(f,0).lost,0)
 tab(0);doIt('market','supply0','market','walk')
 arcadeFrame(.016);assert(streetRoom.stand.visible)
 assert.equal(streetRoom.tickets.reduce((s,t)=>s+t.price,0),totals65(f,0,true).sales)
 act('play');travel(23);layoutFleet();show('play');streetCycle(.016);footTraffic(.016)
 const neighbour=cityPeople.find(p=>p.root.visible&&p.day&&!p.corner40)
 assert(neighbour)
 game.x=neighbour.root.position.x;game.z=neighbour.root.position.z
 speaker=neighbour;show('streetChat');assert(!invitations70(neighbour))
 act('rua-hello48');assert(neighbour.day.met48)
 speaker=neighbour;show('streetChat')
 assert(invitations70(neighbour).includes('firm-invite0'))
 const id=streetNames18.indexOf(neighbour.day.name)
 doIt('invite0');assert.equal(mode,'play');assert.equal(f.route.invite,id)
 speaker=neighbour;show('streetChat');doIt('invite1');assert.equal(g.route.invite,-1)
 show('play');assert(valid(game))
 run(45)
 assert.equal(till65(game,0),62)
 assert.equal(f.route.guest,id);assert.equal(f.route.invite,-1)
 assert(!f.route.local&&f.route.link)
 act('shop-open');tab(0)
 for(let n=0;n<900;n++){
  if(n%10===0)arcadeFrame(.05)
  if(!n){
   const r=streetRoom
   assert.equal(r.queue[r.tickets[0].index].id70,id)
   assert.equal(r.queue[r.tickets[0].index].style50.shirt,neighbour.style50.shirt)
   assert.equal(r.tickets.filter(t=>r.queue[t.index].id70===id).length,1)
   assert.equal(r.tickets.reduce((s,t)=>s+t.price,0),totals65(f,0,true).sales)
  }
  shifts65(.05)
 }
 assert.equal(f.route.visits,1);assert.equal(f.route.links,2)
 assert.equal(till65(game,0),62+22+27)
 doIt('take','take')
 assert.equal(game.coins,87+111);assert(valid(game))
 await saveQueue
 const copy=parse44(memory.get('ekumi.'+slot))
 assert.deepEqual(copy.stalls65,game.stalls65)
 for(const patch of [{guest:24},{links:10},{built:false},{localTurns:[0,0,3]},{wideTurns:-1},{visits:6},{next:0},{invite:-2}]){
  const bad=structuredClone(copy)
  Object.assign(bad.stalls65[0].route,patch);assert(!valid(bad),JSON.stringify(patch))
 }
 // Compare next-shift forecast with actual net growth through mixed contracts.
 for(let n=0;n<24;n++){
  doIt('market','supply'+(n%2),'market')
  if(n%3===0)doIt('hire')
  const earlier=till65(game,0),expected=totals65(f,0,true).net,forecast=totals65(preview70(f,0),0,true)
  run(45)
  assert.equal(till65(game,0)-earlier,expected)
  assert.deepEqual(totals65(f,0,true),forecast)
  arcadeFrame(.016)
  assert.equal(streetRoom.tickets.reduce((s,t)=>s+t.price,0),forecast.sales)
  assert(valid(game))
 }
 console.log('PASS 0.65 migration, expansion, cancellation, cash limits, referral, invitations, competitor, customer tickets, stock, 24 forecasts, tamper checks and reload')
}
eval(code+'\n;('+scenarios.toString()+')()').catch(e=>{console.error(e.stack);process.exitCode=1})
