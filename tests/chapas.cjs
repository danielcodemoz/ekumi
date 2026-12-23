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
let count=0,withExit=0,poles=0
for(let a=2;a<24;a++){
 travel(a);layoutFleet();game.first=true
 const origin=[game.x,game.z],cash=game.coins
 const buses=traffic.filter(v=>v.bus40)
 assert(buses.length)
 for(const v of buses){
  const b=v.bus40
  for(const stop of b.stops){
   count++
   if(stop.pole){poles++;assert(!seaAt(a,stop.pole.position.x,stop.pole.position.z))}
   if(stop.run)withExit++
   for(const tier of [0,2]){
    quality=tier;game.x=stop.x+stop.ax*3;game.z=stop.z+stop.az*3
    b.next=stop;b.depart=null;b.signalled=false;b.boarding=.001
    v.s=stop.s;v.speed=0
    let step=false,exit=false,closed=false
    for(let j=0;j<94;j++){
     service40(v,.033)
     if(b.boarding&&b.p.root.visible&&b.p.root.position.y>.2)step=true
     if(b.out.root.visible){
      assert(tier===2&&stop.run>0)
      exit=true
      if(b.boarding&&b.boarding<1.05)assert(b.p.root.position.y===0)
     }
     if(!b.boarding){closed=true;break}
    }
    assert.equal(exit,!!tier&&stop.run>0)
    assert(step&&closed&&!b.p.root.visible&&!b.opening.visible)
    assert(Math.abs(b.door.position.z+.15)<1e-6)
   }
  }
 }
 game.x=origin[0];game.z=origin[1];assert.equal(game.coins,cash)
}
assert(poles>=22&&withExit>=22)
console.log('PASS bus visits',count,'including',withExit,'clear exit lanes and',poles,'signed stops')
travel(0);for(const van of cityFleet)if(van.passenger){
 assert(!van.exit49.root.visible&&!van.exit49.shade.visible&&!van.passenger.root.visible)
 assert(van.signs49.every(s=>!s.visible))
}
console.log('PASS passenger and pole cleanup after travelling')
travel(23);layoutFleet();quality=2
const v=traffic[0],leader=traffic[1]
game.x=200;game.z=200
v.speed=3.1;v.s=.1;leader.s=4.06;leader.speed=0;leader.pause=1
streetCycle(.08)
assert((leader.s-v.s+v.span)%v.span>=3.929999)
assert(v.brake43&&v.pitch49>0)
const road={x:180,z:140,dx:0,dz:1,len:23,radius:1.06}
const car={path:road,x:181.06,z:147,yaw:0,cruise:3.5,speed:3,small:false}
storm38.value=0;const dry=speed43(car,7,10)
storm38.value=1;assert(speed43(car,7,10)<dry)
console.log('PASS following distance, pitch under braking and rain speed')
await saveQueue
}
eval(code+'\n;('+scenarios.toString()+')()').catch(e=>{console.error(e);process.exitCode=1})
