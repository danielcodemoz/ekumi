const assert=require('node:assert/strict'),fs=require('fs'),path=require('path')
const THREE=require('../dist/three.min.js')
const noop=()=>{}
const canvas=new Proxy({measureText:x=>({width:x.length*11})},{get:(o,k)=>o[k]||noop})
const element=()=>({getContext:()=>canvas,classList:{remove:noop,toggle:noop},style:{},dataset:{},addEventListener:noop})
const elements={ui:element(),importer:element(),note:element()}
const document={createElement:element,body:{prepend:noop},getElementById:id=>elements[id],documentElement:{},querySelector:()=>null,addEventListener:noop}
const memory=new Map()
const window={},innerWidth=1140,innerHeight=680,matchMedia=()=>({matches:true}),addEventListener=noop,location={protocol:'file:'},localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)}
THREE.WebGLRenderer=class{constructor(){this.shadowMap={};this.domElement=element();this.render=this.setPixelRatio=this.setSize=noop}}
const code=fs.readFileSync(path.join(__dirname,'../dist/game.js'),'utf8').split("load().then(")[0]
const setInterval=(fn,ms,...args)=>globalThis.setInterval(fn,ms,...args).unref()
const scenarios=async()=>{
sound=false;localFallback=true;act('new');act('begin');click('play')
function click(name){assert(ui.innerHTML.includes('data-act="'+name+'"'),mode+' lacks '+name);act(name);assert(valid(game),JSON.stringify(game))}

game=fresh();show('play');park()
function approach(){
 const q=lead42.q
 hero.root.visible=false
 let found=false
 for(let i=0;i<24;i++){
  game.x=q.x+1.32*sin(i*pi/12);game.z=q.z+1.32*cos(i*pi/12)
  if(!free(game.x,game.z)||swimming())continue
  streetLife40(.02)
  if(nearbyActions()[0]?.id==='rua-near'){found=true;break}
 }
 assert(found,'host '+game.area+' '+q.p.day.name)
 act('interact');assert.equal(mode,'streetChat')
 assert.equal(speaker,q.p);assert(ui.innerHTML.includes(q.p.day.name))
}
function start(){click('book');click('rua-guide');click('rua-start48');assert.equal(lead42.k,2)}
for(let a=0;a<24;a++){
 travel(a);layoutFleet()
 const before=game.coins,progress=game.reports
 for(let i=0;i<2;i++){
  en=!!i;game.dayMinute=[405,615,801,1120][a%4];storm38.value=a%3===0?.9:0
  start()
  const r=errand48
  assert(r.from.seller&&!r.to.seller)
  act('rua-finish48');assert.equal(r.stage,0)
  approach();click('rua-take48')
  assert.equal(lead42.q,r.to)
  click('rua-guide');click('rua-stop');assert(!lead42)
  click('book');click('rua-guide');click('rua-resume48')
  approach();act('rua-tune489');assert.equal(r.stage,1)
  click('rua-tune48'+i);assert.equal(lead42.q,r.from);assert.equal(encore48.tune,i)
  const t=game.seconds
  for(let j=0;j<100;j++){game.seconds=t+j*.06;streetLife40(.06)}
  assert.equal(encore48,null)
  approach();click('rua-finish48');assert(!errand48&&!lead42);assert.equal(encore48.q,r.from)
  streetLife40(.04);assert(Number.isFinite(r.from.p.arms[1].rotation.z))
  assert.equal(game.coins,before);assert.equal(game.reports,progress);assert(valid(game))
 }
}
console.log('PASS 48 PT/EN errands in 24 areas, both rhythms, four shifts, rain, pause, navigation, unchanged rewards')
start();click('rua-guide');click('rua-cancel48');assert(!lead42&&!errand48)
click('play');start();travel(1);assert(!errand48&&!lead42&&!encore48)
console.log('PASS cancellation and area change')
travel(23);layoutFleet();hero.root.visible=false
const p=cityPeople[0],w=localRoutine(p,0,Math.hypot(ways[0][2],ways[0][3]),0)
const len=Math.hypot(w.lane[2],w.lane[3]),home=[game.x,game.z]
w.d=len*.5;w.dir=1;w.rest=0;game.x=1000;game.z=1000;storm38.value=0
localRoutine(p,0,len,.05);const dry=w.d-len*.5
storm38.value=1;localRoutine(p,0,len,.05);assert(w.d-len*.5>2*dry)
w.d=len-.01;localRoutine(p,0,len,.05);assert(w.rest<1&&w.dir===-1)
game.x=home[0];game.z=home[1];p.root.visible=true;p.root.position.set(game.x+1,0,game.z+1)
speaker=p;show('streetChat');click('rua-hello48');assert(w.met48);assert.equal(notice40.kind,6)
notice40=null;returnHello48(p,w,6,game.seconds+1)
game.seconds+=12;returnHello48(p,w,2,game.seconds);assert.equal(notice40.kind,7)
notice40=null;returnHello48(p,w,2,game.seconds+25);assert(!notice40)
show('streetChat');assert(!ui.innerHTML.includes('rua-hello48'))
show('play');travel(5);footTraffic(0);assert(!p.day.met48)
await saveQueue;assert(!errorSave)
assert(valid(JSON.parse(memory.get('ekumi.'+slot))))
assert(!/errand48|encore48|met48/.test(memory.get('ekumi.'+slot)))
console.log('PASS rain pace, short stops, recognition, cooldown and reset')
}
eval(code+'\n;('+scenarios.toString()+')()').catch(e=>{console.error(e);process.exitCode=1})
