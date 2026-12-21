const assert=require('node:assert/strict'),fs=require('fs'),path=require('path')
const THREE=require('../dist/three.min.js')
const noop=()=>{}
const canvas=new Proxy({measureText:x=>({width:x.length*11})},{get:(o,k)=>o[k]||noop})
const element=()=>({getContext:()=>canvas,classList:{remove:noop,toggle:noop},style:{},dataset:{},addEventListener:noop})
const elements={ui:element(),importer:element(),note:element()}
const document={createElement:element,body:{prepend:noop},getElementById:id=>elements[id],documentElement:{},querySelector:()=>null,addEventListener:noop}
const window={},innerWidth=1140,innerHeight=680,matchMedia=()=>({matches:true}),addEventListener=noop,location={protocol:'file:'},localStorage={getItem:()=>null,setItem:noop}
THREE.WebGLRenderer=class{constructor(){this.shadowMap={};this.domElement=element();this.render=this.setPixelRatio=this.setSize=noop}}
const code=fs.readFileSync(path.join(__dirname,'../dist/game.js'),'utf8').split("load().then(")[0]
const scenarios=()=>{
sound=false;localFallback=true;act('new');act('begin');click('play')
function click(name){assert(ui.innerHTML.includes('data-act="'+name+'"'),mode+' lacks '+name);act(name);assert(valid(game),JSON.stringify(game))}

game=fresh();show('play');park()
travel(23);layoutFleet()
const q=corners40.find(q=>q.seller)
game.x=q.x-.4;game.z=q.z+1.15
game.wood=4
hero.root.visible=false
for(const p of cityPeople)p.root.visible=false
streetLife40(.02)
assert(q.p.root.visible&&neighbours()===q.p)
act('l-conduct');streetLife40(.02);assert.equal(mode,'conduct');assert(neighbours()===q.p)
act('m-chat');assert.equal(mode,'streetChat');streetLife40(.02)
assert(ui.innerHTML.includes(q.p.day.name))
show('play');hero.root.visible=false;streetLife40(.02)
act('l-conduct');streetLife40(.02);act('l-give')
assert.equal(game.wood,2);assert.equal(notice40.kind,1)
assert.equal(mode,'play')
act('l-conduct');streetLife40(.02);act('l-shove')
assert.equal(notice40.kind,2);streetLife40(.02)
notice40=null;game.seconds+=12;game.z+=1.23;hero.root.visible=false;riding=true;throttle=6;game.yaw=0;streetLife40(.02)
assert.equal(notice40.kind,0)
console.log('PASS street vendor, dialogue, donation, warning, driver reaction')
const actor=q.p,mesh=actor.body.children.find(o=>o.isInstancedMesh&&o.instanceMatrix.usage===T.DynamicDrawUsage)
assert(mesh)
const old=new T.Matrix4(),now=new T.Matrix4(),a=new T.Color(),bcol=new T.Color()
for(let i=0;i<16;i++){
 actor.root.visible=true;actor.root.rotation.y=i*.3
 actor.pose(i*.8,.92,i%2,0,i*.5)
 actor.root.updateMatrixWorld(true)
 let k=0
 for(const group of [...actor.arms,...actor.legs])group.traverse(o=>{
  if(!o.isInstancedMesh)return
  assert(!o.visible)
  for(let j=0;j<o.count;j++){
   o.getMatrixAt(j,old);old.premultiply(o.matrixWorld)
   mesh.getMatrixAt(k,now);now.premultiply(mesh.matrixWorld)
   assert(old.elements.every((x,t)=>Math.abs(x-now.elements[t])<.00001))
   o.getColorAt(j,a);mesh.getColorAt(k,bcol);assert(a.equals(bcol));k++
  }
 })
 assert.equal(k,mesh.count)
}
console.log('PASS batched limb colours and transforms, 16 poses')
game=fresh();show('play');park()
const legacy42=structuredClone(game)
delete legacy42.baskets42;delete legacy42.beats42
assert(valid(legacy42)&&legacy42.baskets42===0&&legacy42.beats42===0)
assert(!valid({...game,beats42:1<<24})&&!valid({...game,baskets42:-1}))
assert(!valid({...game,baskets42:1}))
let visits=0
const tap=a=>click('rua-'+a)
function go(k){
 click('book');tap('guide');tap('find'+k)
 const q=lead42.q
 hero.root.visible=false
 let found=false
 for(let i=0;i<24;i++){
  game.x=q.x+1.32*sin(i*pi/12);game.z=q.z+1.32*cos(i*pi/12)
  if(!free(game.x,game.z)||swimming())continue
  streetLife40(.02)
  if(nearbyActions().some(v=>v.id==='rua-near')){found=true;break}
 }
 assert(found,'missing host '+game.area+' '+k)
 act('interact');assert.equal(mode,'round42','interact '+game.area+' '+k)
 return round42
}
function solve(r){
 if(!r.k){
  tap('pack');assert(!r.cash)
  r.want.forEach((n,i)=>{for(let j=0;j<n;j++)tap('fruit'+i)})
  tap('pack');assert(r.cash)
  tap('cash1');assert(!r.done);tap('cash0')
 }else{
  tap('listen')
  for(let i=0;i<=r.song.length+1;i++)beatFrame42(100+i*700)
  assert.equal(r.listen,-1)
  tap('beat'+(r.song[0]+1)%3);assert(!r.played.length)
  for(const i of r.song)tap('beat'+i)
 }
 assert(r.done&&known42(r.k))
}
for(let a=0;a<24;a++){
 en=a%2===1
 travel(a);layoutFleet()
 for(const k of [0,1]){
  const amount=game.coins
  const r=go(k)
  solve(r);assert.equal(game.coins,amount+prize42(k))
  tap('again');solve(round42);assert.equal(game.coins,amount+prize42(k))
  click('play');assert.equal(round42,null)
  act('rua-cash0');assert.equal(game.coins,amount+prize42(k))
  const copy=JSON.parse(JSON.stringify(game))
  assert(valid(copy)&&known42(k,copy));visits++
 }
}
assert.equal(visits,48);assert.equal(game.coins,500+24*45);assert.equal(game.reports,0)
console.log('PASS 48 host challenges, navigation, retry, rewards, validation and PT/EN')
const w={d:5,lane:[-5,0,10,0],rest:0,dir:1}
game.x=-.5;game.z=4;game.yaw=0;riding=true;throttle=7
assert(yield42(w,10,.05)&&w.rest>0&&w.d>5)
game.z=-5;assert(!yield42(w,10,.05))
console.log('PASS retreat on approach only')
process.exit(0)
}
eval(code+'\n;('+scenarios.toString()+')()')

