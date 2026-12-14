const keys=new Set<string>()
let speedBlend=0,walkMix=0,jump=0,lift=0,stomp=0,stare=0
function faceSmooth(current,target,k){return current+Math.atan2(sin(target-current),cos(target-current))*k}
let lastTime=0,step=0,drag=null,stickId=null,joyX=0,joyY=0,tilt=.29,zoom=5.15
const v=new T.Vector3(),aim=new T.Vector3()
function fit(){
 let w=innerWidth,h=innerHeight
 camera.aspect=w/h;camera.fov=w<h?65:54;camera.updateProjectionMatrix()
 const scale=Math.min([.8,1,1.5][quality],Math.sqrt([610000,1190000,2100000][quality]/(w*h)))
 seaQuality();renderer.setPixelRatio(scale);renderer.setSize(w,h,false)
 renderer.shadowMap.enabled=quality>0;renderer.shadowMap.needsUpdate=true
}
addEventListener('resize',fit)
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return
 const k=e.code
 if(k==='Escape'){
  e.preventDefault()
  if(mode==='sailing')return arrive()
  if(mode==='legacy')return act('stay')
  if(mode==='play'&&building)return toggleBuilding()
  if(mode==='play')act('pause')
  else if(mode==='build')editBuild('exitbuild')
  else if(['settings','bag','map','slots','create','credits'].includes(mode))act('back')
  else if(!['title','boot'].includes(mode))show('play')
  return
 }
 if(mode==='play'){
  keys.add(k)
  if(e.repeat)return
  if(k==='KeyF')return show('guidebook')
  if(k==='KeyJ')return show('book')
  if(k==='KeyH'&&!building){ui.classList.toggle('scenic');return}
  if(k==='KeyV')return act('view')
  if(k==='KeyG')return toggleBuilding()
  if(building&&/^Digit[1-6]$/.test(k))return act('paint'+(Number(k.slice(-1))-1))
  if(building&&k==='KeyR')return changeBlock(true)
  if(building&&k==='KeyE')return changeBlock(false)
  if(k==='Space'&&submerged)return act('surface')
  if(k==='Space'&&!swimming()&&jump===0){e.preventDefault();lift=4.35;noiseHit(.16,.065,880)}
  if(k==='KeyE')act('interact')
  if(k==='KeyM')show('map')
  if(k==='KeyI')show('bag')
  if(k==='KeyB')nearest()===3&&!building?interact():toggleBuilding()
 }else if((mode==='book'&&k==='KeyJ'||mode==='map'&&k==='KeyM'||mode==='bag'&&k==='KeyI')&&!e.repeat)show('play')
 else if(mode==='build'&&!e.repeat){
  if(k==='KeyR')editBuild('turn')
  if(k==='KeyZ')editBuild('undo')
  if(k==='KeyB')editBuild('exitbuild')
 }
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',()=>{keys.clear();drag=null;stickId=null;joyX=joyY=0;if(['play','build'].includes(mode))save()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&['play','build'].includes(mode))save()})
setInterval(()=>{if(['play','build'].includes(mode))save()},60000)
addEventListener('wheel',e=>{if(mode==='play')zoom=clamp(zoom+e.deltaY*.004,2.6,7.8)})
addEventListener('pointerdown',e=>{
 if(e.target.closest('button,section'))return
 if(building&&mode==='play'&&e.button===2){changeBlock(true);return}
 if(e.target.closest('#stick')){stickId=e.pointerId;return}
 if(mode==='build'&&e.target===renderer.domElement&&e.button===0){
  if(!game.parts){
   const ray=new T.Raycaster()
   ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},camera)
   let p=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3())
   if(p&&Math.abs(p.x)<4&&Math.abs(p.z+23)<4){
    game.hx=clamp(Math.round(p.x),-1,1);game.hz=-23+clamp(Math.round(p.z+23),-1,1)
   }else return
  }
  editBuild('put')
 }else if(mode==='play'||mode==='create')drag={id:e.pointerId,x:e.clientX,y:e.clientY,total:0}
})
addEventListener('pointermove',e=>{
 if(e.pointerId===stickId&&by('stick')){
  const rect=by('stick').getBoundingClientRect(),x=e.clientX-rect.left-60,y=e.clientY-rect.top-60,d=Math.max(40,Math.hypot(x,y))
  joyX=x/d;joyY=-y/d;by('stick').firstChild.style.transform='translate('+joyX*35+'px,'+(-joyY*35)+'px)'
 }
 if(!drag||drag.id!==e.pointerId)return
 if(mode==='play'){game.yaw+=(e.clientX-drag.x)*.007;tilt=clamp(tilt+(e.clientY-drag.y)*.004,building||game.first?-1.34:-.05,building||game.first?1.46:.9);drag.total+=Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y)}
 if(mode==='create')createRot+=(e.clientX-drag.x)*.015
 drag.x=e.clientX;drag.y=e.clientY
})
renderer.domElement.addEventListener('contextmenu',e=>{if(building)e.preventDefault()})
function release(e){if(drag?.id===e.pointerId){
 if(e.type==='pointerup'&&building&&drag.total<5&&mode==='play')changeBlock(false)
 drag=null
}
 if(stickId===e.pointerId){stickId=null;joyX=joyY=0;if(by('stick'))by('stick').firstChild.style.transform=''}}
addEventListener('pointerup',release);addEventListener('pointercancel',release)
function updateHints(){
 radar()
 const near=nearest(),el=by('prompt'),pin=by('pin'),i=destination(),[x,z]=locations()[i]
 if(!el)return
 if(el.dataset.near!==String(near)){el.dataset.near=String(near);el.innerHTML=near>=0?key('E')+actionText(near):''}
 v.set(x,i===1?3.8:2.8,z).project(camera)
 let on=v.z<1&&Math.abs(v.x)<.92&&Math.abs(v.y)<.83
 if(on){
  pin.style.left=(v.x+1)*50+'%';pin.style.top=(1-v.y)*50+'%';pin.style.fontSize='1.82em'
  pin.textContent='◆'
 }else{
  pin.style.left='46%';pin.style.top='24%';pin.style.fontSize='1em'
  pin.textContent=(Math.sin(Math.atan2(x-game.x,game.z-z)-game.yaw)<0?'◀ ':'▶ ')+label(i)
 }
 pin.hidden=game.reports===8&&waypoint<0||near===i||building||game.roam&&waypoint<0
 el.hidden=building
 if(game.seconds>12)document.querySelector('.help')?.remove()
}
const held=(a,b)=>Number(keys.has(a)||keys.has(b))
function advance(dt){
 const g=game
 let f=held('KeyW','ArrowUp')-held('KeyS','ArrowDown')+joyY,r=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft')+joyX
 let d=Math.hypot(f,r)
 const sprint=Math.hypot(joyX,joyY)>.94||keys.has('ShiftLeft')||keys.has('ShiftRight')
 let speed=(swimming()?2.85:riding?8:sprint?6:3.7)*dt/Math.max(1,d)
 let px=g.x,pz=g.z
 const dx=(f*sin(g.yaw)+r*cos(g.yaw))*speed,dz=(-f*cos(g.yaw)+r*sin(g.yaw))*speed
 if(free(g.x+dx,g.z))g.x+=dx
 if(free(g.x,g.z+dz))g.z+=dz
 g.seconds+=dt
 const travel=Math.hypot(g.x-px,g.z-pz)
 walkMix+=(Number(travel>.0001)-walkMix)*(1-Math.exp(-dt*15))
 speedBlend+=((sprint?1:0)-speedBlend)*(1-Math.exp(-dt*8))
 step+=travel*(3.33-.83*speedBlend)
 if(jump>0||lift>0){
  lift-=10*dt;jump+=lift*dt
  if(jump<=0){jump=lift=0;stomp=.155;footTimer=Math.floor(step/pi);if(!swimming())stepSound(g.x,g.z,true)}
 }
 stomp=Math.max(0,stomp-dt)
 if(!swimming()&&!riding&&!jump&&travel>.001&&Math.floor(step/pi)!==footTimer){footTimer=Math.floor(step/pi);stepSound(g.x,g.z)}
 hero.root.position.set(g.x,0,g.z)
 hero.root.rotation.y=faceSmooth(hero.root.rotation.y,d>.08?Math.atan2(dx,dz):hero.root.rotation.y,1-Math.exp(-dt*16))
 const air=Math.min(1,jump*3.2)
 hero.pose(step,walkMix*(1-air*.68),speedBlend,air,g.seconds)
 cyclePose();hero.body.position.y+=jump-stomp*.4
 hero.spot.scale.setScalar(1-jump*.25)
 let len=zoom*cos(tilt),ax=-sin(g.yaw),az=cos(g.yaw)
 // Pull the camera forward rather than passing through a house.
 for(let n=.65;n<len;n+=.19){
  let x=g.x+ax*n,z=g.z+az*n
  if(blockers.some(o=>o.h>1.5+n*Math.tan(tilt)&&Math.abs(x-o.x)<o.w*.5+.2&&Math.abs(z-o.z)<o.d*.5+.21)||
     occupied(x,z)||(g.parts&&Math.abs(x-g.hx)<2.22&&Math.abs(z-g.hz)<2.22)){len=Math.max(.53,n-.22);break}
 }
 hero.root.visible=len>1.28
 camera.position.set(g.x+ax*len,1.43+len*Math.tan(tilt),g.z+az*len)
 camera.lookAt(g.x-ax*1.9,1.16,g.z-az*1.9)
 if(g.first||building){
  hero.root.visible=false
  const eye=1.78+jump+.023*walkMix*sin(step*2)
  camera.position.set(g.x,eye,g.z)
  camera.lookAt(g.x+sin(g.yaw)*cos(tilt),eye-sin(tilt),g.z-cos(g.yaw)*cos(tilt))
 }
 waterPose();camera.updateMatrixWorld();updateHints();blockAim();marketSound(dt)
}
function frame(ms){
 requestAnimationFrame(frame)
 if(!hero||['boot','title','settings','slots','credits'].includes(mode)||document.hidden){lastTime=ms;return}
 if(ms-lastTime<(quality===0?31:15))return
 const dt=Math.min(.08,(ms-lastTime)/1000);lastTime=ms
 if(mode!=='play')bicycle.visible=false
 if(mode==='create'){
  let portrait=innerWidth/innerHeight<.8
  hero.root.position.set(-.1,0,21.9);hero.root.rotation.y=createRot;hero.pose(0,0)
  camera.position.set(-.1,1.4,portrait?26.6:25.55);camera.lookAt(-.1,portrait?-.35:1.21,21.9)
  if(!portrait)camera.rotateY(-Math.atan(.225*camera.aspect))
 }else if(mode==='play')advance(dt)
 else if(mode==='build'){
  let k=Math.max(1,1.15/camera.aspect)
  camera.position.set(-3.6*k,8.12*k,-23+8.5*k);camera.lookAt(0,1.27,-22.3)
 }
 if(mode==='sailing')sailing(dt,ms*.001)
 else{
  taxi.position.y=-.32+.075*sin(ms*.00165);taxi.rotation.z=.04*sin(ms*.0018)
  taxi.rotation.y=inland()?0:pi/2
 }
 if(mode==='fishing'){cast+=dt*2.8;by('float').style.left=(50+49*sin(cast))+'%'}
 sky.position.copy(camera.position)
 coast(ms*.001)
 people.forEach((p,i)=>{
  const delta=v.copy(hero.root.position).sub(p.root.position),dist=delta.length()
  const walking=i===3||i===5
  if(walking){
   const old=p.root.position.z
   if(mode==='play'&&dist>2.25)p.pace+=dt
   const phase=p.pace*.63
   const z=p.anchor+clamp(1.21*sin(phase),-1,1)*(i===3?1.94:2.49)
   if(Math.hypot(hero.root.position.x-p.root.position.x,hero.root.position.z-z)>.84)p.wall.z=p.root.position.z=z
   const dz=p.root.position.z-old
   p.stride+=Math.abs(dz)*3.5
   p.blend+=(Math.min(1,Math.abs(dz)/Math.max(.001,dt*1.42))-p.blend)*(1-Math.exp(-9*dt))
   if(Math.abs(dz)>.0001)p.base=dz>0?0:pi
  }
  if(dist>29){p.root.visible=false;return}
  p.root.visible=true
  p.pose(p.stride,p.blend,0,0,ms*.001+i)
  const speaks=i===7&&mode==='safina'||i===8&&mode==='guide'||i===0&&['amina','reminder'].includes(mode)||i===1&&['celina','marketTalk'].includes(mode)||i===2&&['shop','builderTalk'].includes(mode)
  const t=ms*.001+i,weight=1-Math.exp(-dt*7)
  p.root.rotation.y=faceSmooth(p.root.rotation.y,speaks||dist<2.3?Math.atan2(delta.x,delta.z):p.base,weight)
  if(p.blend>.1)return
  p.head.rotation.x=speaks?.066*sin(7*t):.02*cos(2*t)
  p.head.rotation.y=dist<4.4?.04*sin(3*t):.21*sin(.9*t)
  p.greet=(p.greet||0)+(Number(speaks||dist<3.7)-(p.greet||0))*weight
  p.arms[1].rotation.x=-.63*p.greet+.05*sin(2*t)
  p.elbows[1].rotation.x=-.15-p.greet*(speaks?1.08+.25*sin(t*5):1.63)
  p.arms[1].rotation.z=.085+p.greet*(speaks?.29:.74+.18*sin(t*6.2))
  p.arms[0].rotation.z=-.095-.026*sin(1.7*t)
  p.body.position.y=.011*sin(2*t);p.body.rotation.z=.015*sin(1.2*t)
 })
 groundShadow(hero);if(swimming())hero.shade.visible=false;people.forEach(groundShadow)
 renderer.render(scene,camera)
}
fit()
load().then(()=>{show('title');if(errorSave)note(L('Verifica o acesso às gravações.','Check save storage.'));requestAnimationFrame(frame)})
if(!native&&location.protocol.startsWith('http')&&'serviceWorker' in navigator){
 const worker=navigator.serviceWorker
 const previous=worker.controller
 let updateReady=false
 function refreshTitle(){
  if(mode==='title'&&updateReady)location.reload()
 }
 worker.addEventListener('controllerchange',()=>{
  if(!previous||worker.controller===previous)return
  updateReady=true
  if(mode==='title')refreshTitle()
  else note(L('Nova versão pronta. Guarda e volta ao menu.','Update ready. Save and return to menu.'))
 })
 worker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
  if(previous)reg.update().catch(()=>{})
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&mode==='title')reg.update().catch(()=>{})})
 }).catch(()=>note(L('Modo offline indisponível','Offline mode unavailable')))
 window.addEventListener('ekumi-title',()=>saveQueue.then(refreshTitle))
}
