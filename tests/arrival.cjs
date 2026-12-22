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
 sound=false;localFallback=true
 act('new');act('begin');act('play');await saveQueue
 const aligned=()=>{
  assert.equal(mode,'play');assert.equal(game.area,loadedCity);assert(valid(game))
  assert.equal(hero.root.position.x,game.x);assert.equal(hero.root.position.z,game.z)
  assert(camera.matrixWorld.elements.every(Number.isFinite))
  const [x,z]=centre(game.area)
  assert.equal(sun.target.position.x,x);assert.equal(sun.target.position.z,z-5)
 }
 aligned();assert.equal(game.area,2)
 console.log('PASS the creation portrait no longer selects the wrong first district')
 for(const lang of [false,true]){
  en=lang
  for(let i=0;i<24;i++){
   if(i===game.area)continue
   const old=game.area
   travel(i);aligned()
   assert(ui.innerHTML.includes('class="land46"'));assert(ui.innerHTML.includes(region(old)+' &nbsp;'))
   assert(ui.innerHTML.includes('<strong>'+region(i)+'</strong>'))
   assert(ui.innerHTML.includes(link46(old,i)))
   assert.equal(waypoint,-1)
   show('map');assert(!ui.innerHTML.includes('land46'));act('back');aligned()
   await saveQueue;assert(!records44[slot].dirty)
   assert.equal(slots[slot].area,i);assert.equal(slots[slot].x,game.x)
  }
 }
 assert.equal(link46(18,19),'Bus');assert.equal(link46(19,18,true),'Ferry')
 assert.equal(link46(23,22),'Minibus');assert.equal(link46(4,5),'Train')
 console.log('PASS arrivals, immediate map controls and slot consistency in all 24 areas in PT and EN')
 travel(0);act('sail');assert.equal(mode,'sailing');act('skip');aligned()
 assert.equal(game.area,1);assert.equal(game.x,-36)
 act('skip');assert.equal(game.area,1)
 act('sail');sailing(6,6);aligned();assert.equal(game.area,0)
 travel(18);await saveQueue
 let writes=0;const commit=commit44
 commit44=(...args)=>{writes++;return commit(...args)}
 startPassage();assert.equal(mode,'passage')
 finishPassage();finishPassage();await saveQueue
 assert.equal(writes,1);assert.equal(game.area,19);aligned()
 assert.equal(game.z,59.66);assert.equal(slots[slot].z,59.66)
 assert.equal(records44[slot].previous.area,18)
 assert(ui.innerHTML.includes('Ferry'));assert(ui.innerHTML.includes('Maxixe'))
 startPassage();passageFrame(12,13);await saveQueue;aligned();assert.equal(game.area,18)
 assert.equal(writes,2)
 console.log('PASS boat, skip, single ferry commit in each direction and previous slot')
 const geometry=flock.geometry,position=geometry.attributes.position
 look43=0;game.dayMinute=720;setDistrictLight();climate38=1;weatherFrame38(0,1)
 for(let q=0;q<3;q++){
  quality=q;coast(3);assert(flock.visible)
  assert.equal(geometry.drawRange.count,[108,216,270][q])
  const before=Array.from(position.array);coast(3.8)
  assert.notDeepEqual(before,Array.from(position.array))
  assert(position.array.every(Number.isFinite));assert.equal(flock.geometry,geometry)
 }
 sunShade46();groundShadow(hero);assert(shadeMat.opacity>.27)
 assert((hero.shade.position.x-game.x)*(sun.position.x-sun.target.position.x)<=0)
 const daylight=shadeMat.opacity;climate38=2;weatherFrame38(5,2);coast(5);sunShade46()
 assert(!flock.visible);assert(shadeMat.opacity<daylight)
 act('more');weatherFrame38(6,.02);assert(wet38.value>.65)
 show('play');climate38=1;weatherFrame38(7,4);look43=2;setDistrictLight();coast(8);sunShade46()
 assert(!flock.visible);assert(shadeMat.opacity<daylight)
 console.log('PASS flock movement, fixed buffers, night, weather and directional shadows')
 look43=0;travel(23);layoutFleet()
 const q=corners40.find(q=>q.seller)
 game.x=q.x-.4;game.z=q.z+1.15;hero.root.visible=false
 for(const p of cityPeople)p.root.visible=false
 streetLife40(.02);act('l-conduct');streetLife40(.02);act('m-chat');streetLife40(.02)
 assert.equal(mode,'streetChat');assert.equal(speaker,q.p)
 speaker.root.updateMatrixWorld(true)
 speaker.root.traverse(m=>assert(m.matrixWorld.elements.every(Number.isFinite)))
 show('play');footTraffic(1/60)
 for(let i=0;i<ways.length&&i<cityPeople.length;i++){
  const p=cityPeople[i]
  if(!p.day||p.day.lane!==ways[i])continue
  const old=p.day.d,step=p.day.step46
  footTraffic(.016)
  assert(Math.abs(p.day.step46-step-3.72*Math.abs(p.day.d-old))<1e-7)
 }
 const walker=cityPeople[0],state=walker.day
 state.rest=.5;const prior=state.step46
 footTraffic(.02);assert.equal(state.step46,prior)
 await saveQueue;assert(!errorSave)
 console.log('PASS live dialogue, distance-driven steps and stationary feet')
}
eval(code+'\n;('+scenarios.toString()+')()').catch(e=>{console.error(e);process.exitCode=1})
