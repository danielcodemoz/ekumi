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
const scenarios=async()=>{
 sound=false;localFallback=true;act('new');act('begin');act('play');await saveQueue
 let draws=0
 renderer.render=()=>draws++
 frame(20);assert.equal(draws,1)
 events.blur();await saveQueue
 assert.equal(mode,'pause')
 const paused=game.seconds
 for(let i=2;i<=601;i++)frame(20*i)
 assert.equal(draws,1);assert.equal(game.seconds,paused)
 act('play');frame(12040);assert.equal(draws,2);assert(game.seconds-paused<.025)
 console.log('PASS 600 paused ticks, no redraw, normal resume')
 act('pause');act('settings');act('read45');act('steady45');act('rate450');act('en')
 assert(steady45&&read45&&lookRate45===.6)
 assert(ui.innerHTML.includes('Steady camera')&&ui.innerHTML.includes('Larger menu text'))
 const saved=JSON.parse(memory.get('ekumi.options'))
 assert(saved.steady45&&saved.read45&&saved.lookRate45===.6)
 act('pt');assert(ui.innerHTML.includes('Câmara estável'))
 act('back');assert.equal(mode,'pause');act('play')
 const target={closest:s=>null}
 const down=(id,x,t=target)=>events.pointerdown({target:t,pointerId:id,button:0,clientX:x,clientY:10})
 const move=(id,x)=>events.pointermove({pointerId:id,clientX:x,clientY:10})
 const base=game.yaw
 down(1,10);down(2,10);move(2,85);assert.equal(game.yaw,base)
 move(1,110);assert(Math.abs(game.yaw-base-.42)<1e-6)
 events.pointercancel({pointerId:1,type:'pointercancel'});assert.equal(drag,null)
 const stick=elements.stick={closest:s=>s==='#stick',getBoundingClientRect:()=>({left:0,top:0,width:100,height:100}),firstChild:{style:{}},setPointerCapture:noop}
 down(3,50,stick);assert(joyY>.9);down(4,100,stick);assert.equal(stickId,3)
 down(5,85);move(5,95);assert(joyY>.9)
 events.lostpointercapture({pointerId:3});assert.equal(joyY,0);assert.equal(joyX,0);assert.equal(drag.id,5)
 events.pointerup({pointerId:5,type:'pointerup'});delete elements.stick
 console.log('PASS PT/EN, persistence, two independent touches and cancelled drag')
 const old=blockers.splice(0),walls=streetWalls.splice(0)
 const check=(a,b)=>boom45(0,0,a,b,1.43,0,6)
 wall(0,3,2,.5,4);assert(check(0,1)>2.4&&check(0,1)<2.55)
 assert.equal(check(0,-1),6);assert.equal(check(1,0),6)
 assert.equal(boom45(0,0,0,1,1.43,1.2,6),6)
 blockers[0].walker45=true;assert.equal(check(0,1),6)
 streetWalls.push([3,0,1,2]);assert(check(1,0)<2.26&&check(1,0)>2.1)
 streetWalls.pop();blockers.pop();blockers.push(...old);streetWalls.push(...walls)
 const probe={...game,first:true,x:0,z:0,yaw:0}
 let casts=0;const boom=boom45;boom45=(...args)=>{casts++;return boom(...args)}
 playerCamera45(probe,0,0);playerCamera45(probe,1,.016)
 assert(camera.position.y>1.78&&camera.position.y<2.1)
 assert.equal(casts,0);probe.first=false;playerCamera45(probe,0,0);assert.equal(casts,1)
 boom45=boom;events.wheel({deltaY:1,deltaMode:1})
 const startZoom=zoom;playerCamera45(probe,0,.02);assert(zoom>startZoom&&zoom<zoomGoal45)
 const goal=zoomGoal45;events.wheel({deltaY:4,ctrlKey:true});assert.equal(zoomGoal45,goal)
 console.log('PASS obstacle limits, parallel and reversed views, height, zoom and first-person bypass')
 // Populate reusable actors before comparing two full circuits.
 const baseline=[]
 for(let lap=0;lap<3;lap++){
  for(let area=23;area>=0;area--){
   travel(area);await saveQueue
   assert.equal(game.area,area);assert(valid(game));assert(!records44[slot].dirty)
   for(let i=0;i<12;i++){
    game.yaw=i*pi/6;game.first=i%3===0;advance(.016)
    assert(camera.matrixWorld.elements.every(Number.isFinite))
   }
   game.first=false
   let nodes=0,meshes=0,lights=0
   scene.traverse(o=>{nodes++;if(o.isMesh)meshes++;if(o.isLight)lights++})
   const state=[nodes,meshes,lights,scene.children.length,blockers.length,streetWalls.length,people.length,streetSigns.length,streamers.length,fans.length,cityPlaques.length]
   if(lap===2)assert.deepEqual(state,baseline[area])
   baseline[area]=state
  }
 }
 await saveQueue;assert.equal(pending44,0);assert(!errorSave)
 console.log('PASS three 24-zone circuits, 864 camera samples, stable post-warmup scene counts and saves')
}
eval(code+'\n;('+scenarios.toString()+')()').catch(e=>{console.error(e);process.exitCode=1})
