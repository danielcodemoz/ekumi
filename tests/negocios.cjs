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
 delete old.stalls65
 assert(valid(old));assert.deepEqual(old.stalls65,newBooks65())
 const doIt=a=>act('firm-'+a)
 const run=sec=>{for(let n=0;n<sec*20;n++)shifts65(.05)}
 assert(charge(400))
 act('shop-open');doIt('view0');doIt('buy');doIt('confirm')
 assert(!game.stalls65[0].owned);assert.equal(game.coins,100)
 act('play');await saveQueue;game=fresh()
 act('shop-open');doIt('view0');doIt('buy');doIt('back');doIt('confirm')
 assert.equal(game.coins,500)
 doIt('buy');doIt('confirm');doIt('confirm')
 assert.equal(game.coins,380);assert(valid(game))
 doIt('hire');doIt('start');run(13)
 document.hidden=true;run(50);document.hidden=false
 assert.equal(game.stalls65[0].turns,0)
 doIt('hire');assert(game.stalls65[0].staff&&!game.stalls65[0].next)
 doIt('view1');doIt('buy');doIt('confirm');doIt('hire');doIt('start')
 assert.equal(game.coins,140);assert(valid(game))
 doIt('walk');arcadeFrame(.016);run(32)
 assert(streetRoom.walking);assert.equal(till65(game,0),22);assert.equal(till65(game,1),0)
 arcadeKey({code:'KeyE',preventDefault:noop})
 assert(!streetRoom.walking);run(13);doIt('log')
 assert.equal(till65(game,1),40);doIt('take');doIt('take')
 assert.equal(game.coins,180);assert.equal(till65(game,1),0)
 act('play');show('pause');run(70);show('play');run(90)
 assert.equal(till65(game,0),22+30+11);assert.equal(till65(game,1),77+8)
 assert.deepEqual(totals65(game.stalls65[1],1),{sales:299,stock:96,wages:54,rent:24,net:125})
 await saveQueue
 const copy=parse44(memory.get('ekumi.'+slot))
 assert(copy);assert.deepEqual(copy.stalls65,game.stalls65)
 game=copy;act('shop-open');doIt('view0');doIt('take');doIt('take');act('play')
 assert.equal(game.coins,243);assert(valid(game))
 for(const patch of [{taken:64},{turns:-1},{crew:[2,0,0]},{staff:1},{age:45},{age:-1},{owned:false},{live:false}]){
  const bad=structuredClone(game)
  Object.assign(bad.stalls65[0],patch);assert(!valid(bad),JSON.stringify(patch))
 }
 assert(!valid({...game,coins:244}));assert(!valid({...game,stalls65:[]}))
 game=fresh();quality=2;travel(23);layoutFleet();show('play');lights43()
 const sea=ocean.geometry, masks=scene.children.map(o=>o.layers.mask),prior=renderer.render
 renderer.render=()=>{assert(ocean.geometry===harbour65);assert(hidden65.length>0)}
 drawTown65();renderer.render=prior;assert.equal(ocean.geometry,sea)
 assert.deepEqual(scene.children.map(o=>o.layers.mask),masks)
 renderBudget=1;slowWindows=fastWindows=budgetTime=frameCount=0
 for(let i=0;i<120;i++)paceLight(32)
 assert.equal(renderBudget,.84)
 for(let i=0;i<1700;i++)paceLight(15)
 assert.equal(renderBudget,1)
 console.log('PASS migration, insufficient funds, cancellation, two tills, contracts, hidden/pause, walks, costs, reload, single withdrawal, invalid records, city layers and adaptive resolution')
}
eval(code+'\n;('+scenarios.toString()+')()').catch(e=>{console.error(e.stack);process.exitCode=1})
