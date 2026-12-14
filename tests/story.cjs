const assert=require('node:assert/strict'),fs=require('fs'),path=require('path')
const THREE=require('../dist/three.min.js')
const noop=()=>{}
const canvas=new Proxy({measureText:x=>({width:x.length*11})},{get:(o,k)=>o[k]||noop})
const element=()=>({getContext:()=>canvas,classList:{remove:noop,toggle:noop},style:{},dataset:{},addEventListener:noop})
const elements={ui:element(),importer:element(),note:element()}
const document={createElement:element,body:{prepend:noop},getElementById:id=>elements[id],documentElement:{},querySelector:()=>null,addEventListener:noop}
const window={},innerWidth=1140,innerHeight=680,matchMedia=()=>({matches:true}),addEventListener=noop,location={protocol:'file:'},localStorage={getItem:()=>null,setItem:noop}
THREE.WebGLRenderer=class{constructor(){this.shadowMap={};this.domElement=element();this.setPixelRatio=this.setSize=noop}}
const code=fs.readFileSync(path.join(__dirname,'../dist/game.js'),'utf8').split("load().then(")[0]
const scenarios=()=>{
sound=false;localFallback=true;act('new');act('begin');click('play')
function hit(i,action){
 let path=findRoute(i)
 for(let [x,z] of path){
  for(let j=0;j<650;j++){
   const d=Math.hypot(x-game.x,z-game.z)
   if(d<.03)break
   game.yaw=Math.atan2(x-game.x,game.z-z)
   keys.add('KeyW');advance(Math.min(.05,d/(riding?8:3.7)));keys.clear()
  }
 }
 assert.equal(nearest(),i,JSON.stringify([game.area,i,game.x,game.z,nearest(),path]))
 act('interact')
 if(action)click(action)
}
function click(name){assert(ui.innerHTML.includes('data-act="'+name+'"'),mode+' lacks '+name);act(name);assert(valid(game),JSON.stringify(game))}
function journey(i){hit(5,'q-go'+i)}
function checkpoint(v){console.log(v,game.area,mission()[0],game.coins);assert.equal(mission()[0],v)}
function scout(){
 for(let area=0;area<5;area++){
  if(area!==game.area)travel(area)
  const x=game.x,z=game.z
  for(let i=0;i<6;i++){
   game.x=x;game.z=z
   hit(i);show('play')
  }
 }
}
checkpoint(1);hit(0,'q-case');hit(1,'q-clock');hit(2,'q-trust1');checkpoint(2)
hit(2,'q-bed');click('q-room');hit(4,'q-lia');hit(3,'q-right')
journey(0);hit(0,'q-met');hit(1,'q-stall');hit(0,'accept');checkpoint(3)
hit(5,'sail');click('skip');hit(0,'harvest');hit(0);hit(0);checkpoint(4)
hit(5,'sail');click('skip');hit(1,'q-private');click('play');checkpoint(5)
hit(2,'model');for(let j=0;j<3;j++)click('q-model'+j);click('play');checkpoint(6)
hit(4,'q-blue');checkpoint(7);journey(3);hit(0,'q-ride');hit(1);hit(2);hit(3);hit(0,'q-bike')
checkpoint(8);journey(4);hit(0,'q-hear');hit(1,'q-clip0');click('q-clip1');click('q-clip2');click('q-edit');click('q-public');checkpoint(9);click('play')
console.log('PASS 8 + 2');scout()

const previous=structuredClone(game)
game=fresh()
const original={...game,x:0,z:22.8,coins:50,jobs:1,parts:6,bought:true,entered:true,blue:true}
for (let k in storyState())delete original[k]
assert(valid(original));assert.equal(original.area,0)
assert(!valid({...original,coins:51}));assert(!valid({...original,trust:2}))
game=original;assert.equal(game.coins,50);journey(2)
hit(0,'q-case');hit(1,'q-clock');hit(2,'q-trust2');checkpoint(4)
act('book');click('q-report');click('q-ledger');click('play');checkpoint(6)
act('book');click('oldBlue');click('q-blue');checkpoint(7)
assert.equal(game.coins,50);assert.equal(game.jobs,1);assert(game.entered)
game=fresh();show('play');journey(3)
for(let i=0;i<3;i++)hit(4)
journey(1)
for(let i=0;i<3;i++)hit(3,'q-gather')
hit(5,'sail');click('skip');hit(2,'supply');click('q-craft');assert(game.bought&&game.crafted);assert.equal(game.coins,500)
assert.equal(mission()[0],1)
console.log('PASS: navigation, migration and no-purchase crafting')
process.exit(0)
}
eval(code+'\n;('+scenarios.toString()+')()')
