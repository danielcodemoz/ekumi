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
 for(const k in defaults60())delete old[k]
 assert(valid(old)&&old.boards60===-1&&old.boats60===0)
 const start=[game.x,game.z,game.area,game.yaw],click=a=>act('dock-'+a)
 const walk=i=>{
  click('walk'+i)
  for(let k=0;k<100&&streetRoom.seek>=0;k++)arcadeFrame(.05)
  assert.equal(streetRoom.seek,-1)
  arcadeFrame(.016)
  assert(streetRoom.cam.projectionMatrix.elements.every(Number.isFinite))
  assert.deepEqual([game.x,game.z,game.area,game.yaw],start)
 }
 const open=()=>{
  act('shop-open');assert(ui.innerHTML.includes('dock-enter'))
  click('enter');assert.equal(shopId,13);assert.equal(mode,'arcade')
 }
 const press=code=>arcadeKey({code,preventDefault:noop})
 const fit=(x,y)=>{
  assert.equal(streetRoom.page,'fit')
  const old=game.boards60
  click('fix');assert.equal(game.boards60,old)
  for(let n=0;n<Math.abs(x);n++)press(x>0?'ArrowRight':'KeyA')
  if(y!==1)click(y>1?'shift1':'shift2')
  arcadeFrame(.016)
  assert(align60(streetRoom)&&streetRoom.moving.visible)
  press('KeyE');assert.equal(game.boards60,old+1);assert(valid(game))
 }
 open()
 click('walk1');arcadeFrame(.05);click('use');assert.equal(streetRoom.seek,-1)
 walk(1);click('sell');click('buy');assert.equal(game.boards60,-1)
 walk(0);click('stock');assert.equal(game.boards60,-1)
 click('saw');click('cut');assert.equal(game.boards60,-1)
 for(let n=0;n<17;n++)arcadeFrame(.05)
 press('KeyE');assert.equal(game.boards60,0)
 walk(1);fit(-3,1);press('Escape');press('Escape')
 assert.equal(mode,'play');await saveQueue
 const copy=JSON.parse(memory.get('ekumi.'+slot))
 assert(valid(copy));assert.equal(copy.boards60,1)
 game=copy;open();walk(1);fit(2,0);fit(0,2)
 walk(2);assert.equal(shopId,14);walk(2);click('back');walk(0)
 assert.equal(game.coins,500);click('sell');click('sell')
 assert.equal(game.coins,560);assert.equal(fishPrice60(game),65);assert.equal(service60(game),45)
 assert(valid(game));assert.equal(game.clients60,1)
 act('play');elements.float=element();elements.reelMsg=element()
 startCast();landed=true;reeling=1.64;castFrame(.03)
 assert.equal(game.coins,625);assert.equal(game.bonus60,5);assert(valid(game))
 quality=0;en=true;open();walk(0);click('buy');click('buy');assert.equal(game.coins,605)
 walk(1);fit(3,2);fit(-2,0);fit(1,1)
 walk(2);walk(2);click('sell')
 assert.equal(game.coins,700);assert.equal(service60(game),40);assert(valid(game))
 act('play');game.condition=51;openStreet(6);show('retail');shopAct('repair')
 assert.equal(game.condition,100);assert.equal(game.coins,660);assert(valid(game))
 act('play');quality=1;game.wood=2;open();walk(0);click('stock');assert.equal(game.wood,0)
 walk(1);fit(-1,0);fit(3,1);fit(-3,2)
 walk(2);walk(0);click('sell');click('return');walk(1)
 assert.equal(streetRoom.page,'ledger');click('sell')
 assert.equal(game.coins,720);assert.equal(fishPrice60(game),70);assert.equal(game.boats60,3)
 assert(valid(game));await saveQueue
 assert(valid(JSON.parse(memory.get('ekumi.'+slot))))
 for(const patch of [{boats60:4},{boats60:1,clients60:5},{clients60:10},{boards60:1},{coins:721},{bonus60:11,coins:726}])assert(!valid({...game,...patch}))
 console.log('PASS three hulls, keyboard and buttons, old save, reload, both routes, single payout, fishing, servicing, price history and invalid records')
}
eval(code+'\n;('+scenarios.toString()+')()').catch(e=>{console.error(e.stack);process.exitCode=1})
