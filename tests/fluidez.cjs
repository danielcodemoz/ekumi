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
 game=fresh();quality=1;travel(23);layoutFleet();show('play')
 game.x=3;game.z=91;game.first=true
 camera.position.set(3,1.7,91);camera.lookAt(0,1,77)
 camera.updateMatrixWorld();lights43()
 const batch=new T.InstancedMesh(cube,mat,168)
 const transform=new T.Matrix4(),tint=new T.Color()
 for(let i=0;i<168;i++){
  transform.makeRotationY(i*.287).scale(new T.Vector3(.3+i%3,.5+i%5,.3+i%4))
  transform.setPosition((i%21-10)*2,1.3,68+5*Math.floor(i/21))
  batch.setMatrixAt(i,transform);batch.setColorAt(i,tint.setRGB(i/168,0,0))
 }
 batch.castShadow=true;scene.add(batch)
 const original=batch.instanceMatrix.array.slice()
 const masks=scene.children.map(o=>o.layers.mask)
 const normal=renderer.render
 renderer.shadowMap.enabled=true;renderer.shadowMap.needsUpdate=false
 let passes=0
 renderer.render=()=>{
  const proxy=blocks90.get(batch)?.part
  assert(proxy?.visible&&proxy.count>0&&proxy.count<batch.count)
  assert(!batch.layers.mask)
  let last=-1,visible=new Set()
  for(let j=0;j<proxy.count;j++){
   proxy.getColorAt(j,tint)
   const i=Math.round(tint.r*168)
   assert(i>last);last=i;visible.add(i)
   proxy.getMatrixAt(j,transform)
   assert.deepEqual(transform.elements,Array.from(original.slice(16*i,16*i+16)))
  }
  for(let i=0;i<batch.count;i++){
   batch.getMatrixAt(i,transform)
   const box=new T.Box3(new T.Vector3(-.5,-.5,-.5),new T.Vector3(.5,.5,.5)).applyMatrix4(transform).translate(batch.position)
   if(clip65.intersectsBox(box))assert(visible.has(i),'omitted visible instance '+i)
  }
  passes++
 }
 for(let i=0;i<20;i++){
  camera.position.x=3+i*.084
  camera.lookAt(1+i*.067,1,77)
  if(i===11){batch.position.z+=.5;camera.fov=62;camera.updateProjectionMatrix()}
  if(i===12)batch.position.z=0
  drawTown65()
  assert.equal(drawn90.length,0)
  assert(!blocks90.get(batch).part.visible)
  assert.deepEqual(scene.children.map(o=>o.layers.mask),masks)
 }
 assert.equal(passes,20)
 const cache=blocks90.get(batch),proxy=cache.part
 const revision=proxy.instanceMatrix.version
 drawTown65();assert.equal(proxy.instanceMatrix.version,revision)
 renderer.shadowMap.needsUpdate=true
 renderer.render=()=>{assert(!proxy.visible);assert.equal(batch.layers.mask,1)}
 drawTown65();renderer.shadowMap.needsUpdate=false
 renderer.render=()=>{throw Error('test interruption')}
 assert.throws(()=>drawTown65(),/test interruption/)
 assert(!proxy.visible&&!drawn90.length&&!culled85.length&&!hidden65.length)
 assert.deepEqual(scene.children.map(o=>o.layers.mask),masks)
 assert.deepEqual(batch.instanceMatrix.array,original)
 renderer.render=normal
 scene.remove(batch);assert(!blocks90.has(batch)&&!proxy.parent)
 batch.dispose()
 for(let i=0;i<3000;i++){
  const v={small:i%2,yaw:i*.05,x:1,z:3,speed:i%17},extra=i%3*.58
  const dx=sin(i*31)*12,dz=cos(i*37)*12
  const lead=dx*sin(v.yaw)+dz*cos(v.yaw),side=dx*cos(v.yaw)-dz*sin(v.yaw)
  assert.equal(mustYield(v,v.x+dx,v.z+dz,extra),lead>0&&lead<(v.small?1.6:2.36)+extra+v.speed*.67&&Math.abs(side)<(v.small?.84:1.12)+extra*.22)
 }
 renderBudget=1;frameCount=budgetTime=slowWindows=fastWindows=0
 for(let i=0;i<210;i++)paceLight(32)
 assert.equal(renderBudget,.76)
 for(let i=0;i<80;i++)paceLight(40)
 assert.equal(renderBudget,.68)
 for(let i=0;i<3000;i++)paceLight(16)
 assert.equal(renderBudget,1)
 // Heavy rain can miss a 40 fps target without crossing the emergency threshold.
 storm38.value=1;renderBudget=.76;frameCount=budgetTime=slowWindows=fastWindows=0
 for(let i=0;i<35;i++)paceLight(26)
 assert.equal(renderBudget,.76)
 for(let i=0;i<35;i++)paceLight(26)
 assert.equal(renderBudget,.68)
 for(let i=0;i<600;i++)paceLight(32)
 assert.equal(renderBudget,.68)
 for(let i=0;i<3000;i++)paceLight(16)
 assert.equal(renderBudget,1)
 console.log('PASS frustum, projection, stable buffers, layer restoration, shadow pass, disposal, traffic and adaptive recovery')
}
eval(code+'\n;('+scenarios.toString()+')()').catch(e=>{console.error(e.stack);process.exitCode=1})
