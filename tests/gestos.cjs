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
for(let city=0;city<24;city++){
 travel(city);layoutFleet();show('play');game.first=true
 for(const level of [2,1,0,1]){
  quality=level;game.tool=0;showHands();assert(sleeves.visible)
  assert.equal(sleeves.children.length,2)
  for(const arm of sleeves.children){
   const hand=arm.userData.hand95
   if(!level){assert(!hand);continue}
   assert.equal(hand.morphTargetInfluences.length,2)
   for(const attr of [...hand.geometry.morphAttributes.normal,...hand.geometry.morphAttributes.position])assert(attr.array.every(Number.isFinite))
  }
 }
}
const p=cityPeople[0],w=localRoutine(p,0,Math.hypot(ways[0][2],ways[0][3]),0)
p.root.visible=true;p.root.position.set(game.x+1,0,game.z+1)
speaker=p;show('streetChat');click('rua-hello48');assert(w.met48)
assert.equal(wave95(),0);game.seconds+=.22;assert(wave95()>0&&wave95(true)===0)
const right=()=>sleeves.children[1]
game.seconds+=.68;showHands();assert.equal(right().userData.hand95.morphTargetInfluences[1],1)
assert.equal(wave95(true),1)
const same=right()
showHands();assert.equal(right(),same)
for(let tool=1;tool<=3;tool++){
 game.tool=tool;showHands();assert(right().position.y<-.16)
 assert(Number.isFinite(right().rotation.x))
}
game.tool=0;game.seconds+=1;showHands();assert.equal(wave95(),0)
assert.equal(right().userData.hand95.morphTargetInfluences[1],0)
react40(p,7);game.seconds+=.2;assert(wave95(true)>0&&wave95()===0)
game.seconds+=.35;assert(wave95()>0)
building=true;assert.equal(wave95(),0);building=false
p.root.visible=false;assert.equal(wave95(),0);p.root.visible=true
p.root.position.x+=10;assert.equal(wave95(),0)
walkMix=1;step=1;showHands();const amplitude=Math.abs(right().position.z+.318)
steady45=true;showHands();assert(Math.abs(right().position.z+.318)<amplitude)
game.first=false;showHands();assert(!sleeves.visible)
assert(valid(game))
console.log('OK · 24 areas, 3 quality levels, greetings, tools, reduced motion and camera')
}
eval(code+'\n;('+scenarios.toString()+')()').catch(e=>{console.error(e.stack);process.exitCode=1})
