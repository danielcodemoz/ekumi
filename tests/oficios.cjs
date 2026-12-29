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
 const old=structuredClone(game)
 delete old.book80
 assert.deepEqual(parse44(JSON.stringify(old)).book80,notebook80())
 const job=(...xs)=>xs.forEach(a=>act('job-'+a))
 const step=(...s)=>s.forEach(k=>act('flat-'+k))
 travel(23);layoutFleet();show('play');streetCycle(.016);footTraffic(.016)
 const p=cityPeople.find(q=>q.root.visible&&q.day&&!q.corner40)
 game.x=p.root.position.x;game.z=p.root.position.z;speaker=p;show('streetChat')
 job('team');assert.equal(mode,'streetChat')
 act('rua-hello48')
 const id=streetNames18.indexOf(p.day.name)
 const n=game.book80
 assert.equal(bond80(id),0)
 show('streetChat');job('team')
 assert.equal(streetRoom.partner,id)
 job('at0','start')
 let r=streetRoom
 job('pick'+((r.need[0]+2)%3));assert(r.error&&!r.list.length)
 job('pick'+r.need[1],'undo');assert(!r.list.length)
 job('pick'+r.need[1],'leave','resume');assert.equal(r.list.length,1)
 job('leave','stop','start');assert.equal(game.coins,500)
 function complete(){
  r=streetRoom
  for(let k=0;k<3;k++){
   const order=r.need.slice()
   if(r.i===0)order.reverse()
   else{job('pick'+((order[0]+1)%3),'send');assert(r.error&&!r.list.length)}
   for(let n of order)job('pick'+n)
   arcadeFrame(.05);assert.equal(r.list.length,order.length)
   job('send','send')
  }
  assert.equal(r.page,'paid');assert(valid(game))
 }
 complete();assert.equal(game.coins,518);assert.equal(bond80(id),1)
 job('leave');step('view0','rent','yes','life','put','back','social','call'+id,'share','share')
 assert.equal(bond80(id),2);assert(!roster80().length)
 step('bye','leave');act('shop-open');job('open','next','at1','start')
 complete();assert.equal(game.coins,501)
 job('again','at2','start');complete();assert.equal(game.coins,534)
 assert.equal(bond80(id),3);assert.equal(earned80(game),79)
 job('again','next','start');assert.equal(streetRoom.partner,-1)
 complete();assert.equal(game.coins,562)
 await saveQueue
 const saved=parse44(memory.get('ekumi.'+slot));assert.deepEqual(saved.book80,n)
 for(const bad of [s=>s.jobs[0]++,s=>s.jobs.push(0),s=>s.team[id][2]++,s=>s.team.pop(),s=>s.team[id][0]=-1,s=>s.team[(id+1)%24][1]=true]){
  const g=structuredClone(game);bad(g.book80);assert(!valid(g))
 }
 job('leave');show('play')
 game.dayMinute=420;footTraffic(.02);assert.equal(p.day.schedule80,0)
 game.dayMinute=1100;footTraffic(.02);assert.equal(p.day.schedule80,3)
 console.log('PASS old slots, 3 tasks, wrong sequence, undo, pause, cancellation, friends, visits, solo, wages, save guards and daily schedules')
}
eval(code+'\n;('+scenarios.toString()+')()').catch(e=>{console.error(e.stack);process.exitCode=1})
