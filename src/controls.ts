const keys=new Set<string>()
let speedBlend=0,walkMix=0,jump=0,lift=0,stomp=0,stare=0
function faceSmooth(current,target,k){return current+Math.atan2(sin(target-current),cos(target-current))*k}
let lastTime=0,step=0,drag=null,stickId=null,joyX=0,joyY=0,tilt=.29,zoom=5.15
const v=new T.Vector3(),aim=new T.Vector3()
let viewport44=null
function fit(){
 let w=Math.max(1,innerWidth),h=Math.max(1,innerHeight)
 if(viewport44&&viewport44.w===w&&viewport44.h===h&&viewport44.quality===quality)return
 viewport44={w,h,quality}
 camera.aspect=w/h;camera.fov=w<h?65:54;camera.updateProjectionMatrix()
 const scale=Math.min([.8,1,1.5][quality],Math.sqrt([610000,1190000,2100000][quality]/(w*h)))
 coastFinish(quality);seaQuality();renderer.setPixelRatio(scale*renderBudget);renderer.setSize(w,h,false)
 renderer.shadowMap.enabled=quality>0;renderer.shadowMap.needsUpdate=true
 if(inRoom47())streetRoom.still47=true
 if(hero&&mode==='pause'&&!document.hidden)renderer.render(scene,camera)
}
addEventListener('resize',fit)
addEventListener('keydown',e=>{
 if(album49)return
 if(importing44)return
 if(e.code==='Escape'&&e.repeat){e.preventDefault();return}
 if(building&&mode==='play'&&(e.ctrlKey||e.metaKey)&&['KeyZ','KeyY'].includes(e.code)){
  e.preventDefault();if(!e.repeat)builderAction(e.shiftKey||e.code==='KeyY'?'redo':'undo');return
 }
 if(e.ctrlKey||e.altKey||e.metaKey)return
 const k=e.code
 if((mode==='play'||mode==='ckDrive')&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(k))e.preventDefault()
 if(mode==='mpBus'||mode==='mpStop'){
  if(['KeyF','Escape'].includes(k)&&!e.repeat){e.preventDefault();return mode==='mpStop'&&k==='KeyF'?mpAct('ride'):show('play')}
  return
 }
 if(mode==='ckDrive'){
  if(['KeyF','Escape'].includes(k)&&!e.repeat){e.preventDefault();return ckAct('park')}
  if(['Space','KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)){keys.add(k);e.preventDefault()}
  return
 }
 if(mode==='ckField'&&k==='KeyF'&&!e.repeat){e.preventDefault();return ckAct('drive')}
 if(Object.values(roomModes).includes(mode)&&k==='KeyQ'){
  if(!e.repeat)show('quick')
  return
 }
 if(mode==='quick'&&k==='KeyE'){
  if(!e.repeat&&nearbyActions().length){show('play');useNearby()}
  return
 }
 if((mode==='quick'&&k==='KeyQ')||(mode==='paperView'&&k==='KeyE')||(['garage','roadside'].includes(mode)&&k==='KeyF')){
  if(!e.repeat)show('play')
  return
 }
 if(mode==='fainted'){if(k==='Enter')act('z-revive');return}
 if(mode==='arcade')return arcadeKey(e)
 if(mode==='fishing'&&['KeyE','Space'].includes(k)&&!e.repeat){e.preventDefault();return reelFish()}
 if(mode==='penalties'&&!e.repeat&&['ArrowLeft','ArrowRight','Space'].includes(k)){
  e.preventDefault();return kick(k==='ArrowLeft'?-1:k==='ArrowRight'?1:0)
 }
 if(mode==='passage'&&['Escape','KeyE'].includes(k)&&!e.repeat){e.preventDefault();return finishPassage()}
 if(k==='Escape'){
  if(mode==='previous44')return show('slots')
  if(mode==='fitting'){e.preventDefault();return mirrorAct39('exit')}
  if(mode==='exhibit'||mode==='postcard'||mode==='retail'||mode==='radio47'||mode==='board47')return show('arcade')
  e.preventDefault()
  if(mode==='sailing')return arrive()
  if(mode==='legacy')return act('stay')
  if(mode==='play'&&building)return originCell?builderAction('drop'):toggleBuilding()
  if(mode==='play')act('pause')
  else if(mode==='build')editBuild('exitbuild')
  else if(['settings','bag','map','slots','create','credits'].includes(mode))act('back')
  else if(!['title','boot'].includes(mode))show('play')
  return
 }
 if(mode==='play'){
  keys.add(k)
  if(e.repeat)return
  if(building){
   const tool={KeyQ:'tools',KeyT:'turn',KeyU:'undo',KeyY:'redo',KeyX:'drop',KeyC:'copy'}[k]
   if(tool)return builderAction(tool)
  }
  if(k==='KeyO'&&!building)return shopAct('open')
  if(k==='KeyQ'&&!building)return show('quick')
  if(k==='KeyR'&&!building)return switchLight()
  if(k==='KeyK')return workAct('craft')
  if(k==='KeyY'&&!building)return fleetAct('local')
  if(k==='KeyU'&&!building)return fieldUse()
  if(k==='KeyN'&&!building)return show('conduct')
  if(k==='KeyL'&&!building&&nearPaper())return act('l-pick')
  if(k==='KeyP'&&!building)return act('l-phone')
  if(k==='KeyT'&&!building)return act(riding?'l-ride0':'l-garage')
  if(k==='KeyC'&&swimming())return act('l-depth')
  if(k==='KeyX'&&game.tracking&&!building)return act('l-stop')
  if(k==='KeyF'&&!building)return vehicleAction()
  if(k==='KeyJ')return show('book')
  if(k==='KeyH'&&!building){ui.classList.toggle('scenic');return}
  if(k==='KeyV')return act('view')
  if(k==='KeyG')return toggleBuilding()
  if(building&&/^Digit[1-9]$/.test(k))return act('paint'+(Number(k.slice(-1))-1))
  if(building&&k==='KeyZ')return workAct('belt')
  if(building&&k==='KeyR')return changeBlock(true)
  if(building&&k==='KeyE')return changeBlock(false)
  if(k==='Space'&&submerged)return act('surface')
  if(k==='Space'&&!riding)requestJump()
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
addEventListener('blur',suspend44)
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend44()})
setInterval(()=>{if(!document.hidden&&['play','build'].includes(mode))save()},60000)
addEventListener('wheel',e=>{if(building&&mode==='play'){if(e.deltaY)act('paint'+((materialIndex+Math.sign(e.deltaY)+9)%9));return}if(mode==='play'&&!game.first&&!e.ctrlKey){
 const unit=e.deltaMode===1?24:e.deltaMode===2?300:1
 zoomGoal45=clamp(zoomGoal45+e.deltaY*unit*.004,2.6,7.8)
}})
addEventListener('pointerdown',e=>{
 if(album49)return
 const pedal=e.target.closest('#brake')
 if(pedal){if(pedalId!==null)return;pedalId=e.pointerId;pedal.setPointerCapture(e.pointerId);e.preventDefault();return}
 if(e.target.closest('button,section'))return
 if(mode==='play'&&envelope.visible&&nearPaper()&&e.target===renderer.domElement){
  const ndc=v.copy(envelope.position).project(camera)
  if(ndc.z<1&&Math.hypot(e.clientX-(ndc.x+1)*innerWidth/2,e.clientY-(1-ndc.y)*innerHeight/2)<Math.max(44,innerHeight*.11))return act('l-pick')
 }
 if(building&&mode==='play'&&e.button===1){e.preventDefault();return builderAction('copy')}
 if(building&&mode==='play'&&e.button===2){changeBlock(true);return}
 if(e.target.closest('#stick')){if(stickId!==null)return;stickId=e.pointerId;readStick(e);by('stick').setPointerCapture(e.pointerId);return}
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
 }else if(!drag&&(mode==='play'||mode==='create'))drag={id:e.pointerId,x:e.clientX,y:e.clientY,total:0}
})
addEventListener('pointermove',e=>{
 if(e.pointerId===stickId&&by('stick'))readStick(e)
 if(!drag||drag.id!==e.pointerId)return
 if(mode==='play'){const delta=(e.clientX-drag.x)*.007*lookRate45;if(riding)lookAside=clamp(lookAside+delta,-2.7,2.7);else game.yaw+=delta;tilt=clamp(tilt+(e.clientY-drag.y)*.004*lookRate45,building||game.first?-1.34:-.05,building||game.first?1.46:.9);drag.total+=Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y)}
 if(mode==='create')createRot+=(e.clientX-drag.x)*.015
 drag.x=e.clientX;drag.y=e.clientY
})
renderer.domElement.addEventListener('contextmenu',e=>{if(building)e.preventDefault()})
function release(e){if(e.pointerId===pedalId)pedalId=null;
if(drag?.id===e.pointerId){
 if(e.type==='pointerup'&&building&&drag.total<5&&mode==='play')changeBlock(false)
 drag=null
}
 if(stickId===e.pointerId){stickId=null;joyX=joyY=0;if(by('stick'))by('stick').firstChild.style.transform=''}}
addEventListener('lostpointercapture',release);addEventListener('pointerup',release);addEventListener('pointercancel',release)
// Keep the shortcut, touch prompt and menu on the same ordered list.
// A tracked stop takes precedence. Optional actions remain available through Q.
function nearbyActions(near=nearest()){
 if(building)return []
 const list=[],add=(id,title)=>list.push({id,title})
 const door=riding?null:nearDoor(),light=riding?null:houseLight()
 const shop=streetDoor(near),spot=fieldSpot()
 if(sideNear())add('l-stop',game.side>=13?jobPrompt():L('Registar paragem','Check in'))
 if(lead42&&hostNear42(lead42.k)){
  add('rua-near',event42(lead42.k))
  if(lead42.k===2&&list.length>1)list.unshift(list.pop())
 }
 const items=roomItems()
 // Keep doors in reach, but prefer a closer bed, table or shelf.
 const furnitureFirst=items.length&&(!door||items[0].d+.05<Math.hypot(game.x-door[0],game.z-door[2]))
 if(furnitureFirst)list.push(...items)
 if(door)add('w-door',game.openDoors.includes(door[0]+','+door[2])?L('Fechar porta','Close door'):L('Abrir porta','Open door'))
 if(!furnitureFirst)list.push(...items)
 if(shop>=0)add('street',businessNames()[shop])
 if(near>=0)add('story',actionText(near))
 const paper=!found(game.area)&&nearPaper(),[px,pz]=mailSpots[game.area]
 const read=()=>add('l-pick',L('Ler carta','Read letter'))
 const paperFirst=paper&&(!spot||Math.hypot(game.x-px,game.z-pz)<=spot.distance)
 if(paperFirst)read()
 if(spot){
  const {type,i}=spot
  add('l-use',type?[L('Cortar madeira','Chop wood'),L('Extrair barro','Dig clay'),L('Abrir caixote','Open crate')][resources[i][0]]:L('Recolher ','Collect ')+toolTitle(i))
 }
 if(paper&&!paperFirst)read()
 if(light)add('light-switch',light[4]&SWITCHED_OFF?L('Acender luz','Switch on'):L('Apagar luz','Switch off'))
 const npc=neighbours()
 if(npc)add('l-conduct',npc.corner40?npc.day.name+' · '+event42(npc.corner40==='stall'?0:1):L('Morador','Resident'))
 return list
}
function useNearby(id=''){
 if(mode!=='play'||building)return
 const choices=nearbyActions(),item=id?choices.find(c=>c.id===id):choices[0]
 if(!item)return note(targetText())
 if(item.id==='story')return interactStory()
 if(item.id==='street')return openStreet(streetDoor())
 return act(item.id)
}
function vehicleAction(){
 if(mode!=='play'||building)return
 if(riding)return rideSelect(0)
 if(mpAtStop()>=0)return mpAct('ride')
 if(byTractor())return ckAct("drive")
 if(swimming())return note(L('Regressa a terra.','Return to shore.'))
 if(fleetArea!==game.area)layoutFleet()
 const i=nearestRide()
 if(!i)return show('garage')
 if(!owns(i)&&!hired(i))return fleetAct('local')
 carChoice=i
 return fleetAct('drive')
}
function refreshActions(near){
 const choices=nearbyActions(near),el=by('prompt'),more=by('moreActions')
 const title=choices[0]?.title||''
 if(el.dataset.title!==title){
  el.dataset.title=title;el.innerHTML=title?key('E')+title:'';el.hidden=!title
 }
 if(more){
  const count=choices.length-1
  more.hidden=count<1
  if(count>0){
   const hint=choices.slice(1).map(c=>c.title).join(' · ')
   if(more.title!==hint){more.textContent='+'+count;more.title=hint;more.setAttribute('aria-label',hint)}
  }
 }
 const board=by('board')
 if(board){
  if(fleetArea!==game.area)layoutFleet()
  const i=riding?motor||1:nearestRide()
  const text=riding?L('Sair','Get off'):mpAtStop()>=0?L('Chapa','Minibus'):byTractor()?L('Tractor','Tractor'):!i?L('Garagem','Garage'):(owns(i)||hired(i)?L('Entrar · ','Ride · '):'')+vehicleName(i)
  board.hidden=swimming()
  if(board.dataset.title!==text){board.dataset.title=text;board.innerHTML=key('F')+text}
 }
}
function quickPage(){
 const options=nearbyActions().map(({id,title},i)=>btn('near-'+id,(i?'':key('E'))+title,i?'':'gold')).join('')
 const links=[
  ['guidebook',L('Pista','Hint')],['l-jobs',L('Trabalhos','Jobs')],
  ['book',L('Diário','Journal')],['map',L('Mapa','Map')],
  ['bag',L('Mochila','Bag')],['z-pack',L('Saúde','Health')],
  ['l-phone',L('Celular','Phone')],['shop-open',L('Lojas','Shops')],
  ['l-garage',L('Garagem','Garage')],['l-equipment',L('Utensílios','Tools')],
  ['w-craft',L('Fabricar','Craft')],['freebuild',L('Construir','Build')]
 ]
 return panel(L('Acções','Actions'),(options?'<div class="actionGrid nearbyGrid">'+options+'</div>':'')+
  '<div class="actionGrid">'+links.map(([id,title])=>btn(id,title)).join('')+'</div>'+
  '<p class="mini">'+controlHelp()+'</p>'+btn('play',L('Voltar ao jogo','Back to game'),'full gold'),'center quick')
}
function controlHelp(){
 return L('E interage, lê e usa utensílios. F entra ou sai de veículos e abre a garagem à distância. Q mostra as acções. Espaço trava. S trava e depois faz marcha-atrás. Esc volta ou pausa.','E interacts, reads and uses tools. F gets in or out of vehicles and opens the garage from a distance. Q shows actions. Space brakes. S slows down then reverses. Esc goes back or pauses.')
}
function updateHints(){
 radar()
 const near=nearest(),el=by('prompt'),pin=by('pin'),i=destination(),[x,z]=locations()[i]
 if(!el)return
 if(!building)refreshActions(near)
 const off=!guided44()||near===i||building||!!houseLight()
 if(pin.hidden!==off)pin.hidden=off
 if(!off){
  let u=x,w=z,corner=false
  for(let j=1;j<route.length-1;j++){
   const p=route[j]
   if((p[0]-game.x)**2+(p[1]-game.z)**2>2.4025){u=p[0];w=p[1];corner=true;break}
  }
  v.set(u,corner?1.52:i===1?3.8:2.8,w).project(camera)
  const on=v.z>=-1&&v.z<1&&Math.abs(v.x)<.88&&Math.abs(v.y)<.76
  const kind=on?corner?'bend':'goal':'edge'
  if(pin.dataset.kind!==kind)pin.dataset.kind=kind
  // Screen edges follow the actual view, including looking sideways in a vehicle.
  const right=(u-game.x)*camera.matrixWorld.elements[0]+(w-game.z)*camera.matrixWorld.elements[2]
  const left=on?Math.round((v.x+1)*500)/10:50
  const top=on?Math.round((1-v.y)*500)/10:game.first?12:32
  const text=on?(corner?'◇':'◆'):(right<0?'◀ ':'▶ ')+label(i)
  if(pin.textContent!==text)pin.textContent=text
  if(pin.style.left!==left+'%')pin.style.left=left+'%'
  if(pin.style.top!==top+'%')pin.style.top=top+'%'
 }
 const depth=by('depth')
 if(depth)depth.hidden=!swimming()
 const leap=by('jumpKey')
 if(leap)leap.hidden=swimming()||riding
 if(game.seconds>12)document.querySelector('.help')?.remove()
}
const held=(a,b)=>Number(keys.has(a)||keys.has(b))
// A camera boom against expanded boxes. Each wall is tested once, regardless of zoom.
// The first-person view never casts a ray behind the player.
let zoomGoal45=5.15,eyeDeck45=0,eyeArea45=-1,eyeX45=0,eyeZ45=0
function boom45(x,z,ax,az,y,slope,reach){
 const ix=Math.abs(ax)<1e-8?0:1/ax,iz=Math.abs(az)<1e-8?0:1/az
 function box(cx,cz,w,d,h){
  const dx=cx-x,dz=cz-z
  if(Math.abs(dx)>w+reach||Math.abs(dz)>d+reach)return
  let a=.36,b=reach
  if(ix){
   const near=(dx-(ix>0?w:-w))*ix,far=(dx+(ix>0?w:-w))*ix
   a=Math.max(a,near);b=Math.min(b,far)
  }else if(Math.abs(dx)>w)return
  if(a>b)return
  if(iz){
   const near=(dz-(iz>0?d:-d))*iz,far=(dz+(iz>0?d:-d))*iz
   a=Math.max(a,near);b=Math.min(b,far)
  }else if(Math.abs(dz)>d)return
  if(a>b||y+slope*(slope<0?b:a)>h+.12)return
  if(slope<0&&y+slope*a>h+.12)a=(h+.12-y)/slope
  reach=Math.max(.32,a-.055)
 }
 for(const o of streetWalls)box(o[0],o[1],o[2]*.5+.26,o[3]*.5+.26,Infinity)
 for(const o of blockers)if(!o.walker45)box(o.x,o.z,o.w*.5+.23,o.d*.5+.23,o.h)
 if(game.parts)box(game.hx,game.hz,2.22,2.22,Infinity)
 if(busy.size)for(let n=.36;n<reach;n+=.16){
  if(occupied(x+ax*n,z+az*n)){reach=Math.max(.32,n-.16);break}
 }
 return reach
}
function playerCamera45(g,deck,dt){
 if(!drag)lookAside*=Math.exp(-dt*6)
 const gaze=g.yaw+lookAside,ax=-sin(gaze),az=cos(gaze)
 const snap=eyeArea45!==g.area||dt<=0||Math.abs(eyeX45-g.x)+Math.abs(eyeZ45-g.z)>2.5
 eyeArea45=g.area;eyeX45=g.x;eyeZ45=g.z
 eyeDeck45=snap||building?deck:deck+(eyeDeck45-deck)*Math.exp(-dt*(steady45?9:16))
 const base=eyeDeck45
 zoom+= (zoomGoal45-zoom)*(-Math.expm1(-dt*11))
 if(g.first||building){
  armLength=0;hero.root.visible=false
  const eye=base+(motor===3?1.46:1.78)+jump+(steady45||riding||building?0:.023*walkMix*sin(step*2))
  camera.position.set(g.x,eye,g.z)
  camera.lookAt(g.x-ax*cos(tilt),eye-sin(tilt),g.z-az*cos(tilt))
  return
 }
 const slope=Math.tan(tilt),follow=steady45?0:chase
 let len=(zoom+follow*1.55+(motor===3?.82:0))*cos(tilt)
 if([14,15].includes(g.area)&&isRoom(g.x,g.z))len=Math.min(len,2.85/Math.max(.7,slope))
 len=boom45(g.x,g.z,ax,az,base+1.43,slope,len)
 // A wall must retract the camera immediately. Only soften the return.
 armLength=!snap&&armLength&&armLength<len?len+(armLength-len)*Math.exp(-dt*(steady45?5:9)):len
 len=armLength
 hero.root.visible=len>1.95&&motor!==3
 camera.position.set(g.x+ax*len,base+1.43+len*slope,g.z+az*len)
 camera.lookAt(g.x-ax*(1.9+follow),base+1.16,g.z-az*(1.9+follow))
 if(motor===3&&len<1.9)auto.visible=false
}
function advance(dt){
 const g=game
 const [fy,rx]=riding?vehicleStick(joyY,joyX):[joyY,joyX]
 const f=held('KeyW','ArrowUp')-held('KeyS','ArrowDown')+fy,r=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft')+rx
 const sprint=!riding&&g.energy>5&&!tired&&(Math.hypot(joyX,joyY)>.94||keys.has('ShiftLeft')||keys.has('ShiftRight'))
 const px=g.x,pz=g.z
 if(riding&&[14,15].includes(g.area)&&g.z>=82&&g.z<83.5&&Math.abs(Math.abs(g.x)-7.65)<1.89&&f>.2&&cos(g.yaw)>.3){dismount();show('play');note(L('Entrada a pé','Continue on foot'))}
 if(riding)drive(dt,f,r)
 else footStep(dt,f,r,sprint)
 const dx=g.x-px,dz=g.z-pz
 g.seconds+=dt;shifts65(dt);tickClock(dt);checkReply(g)
 if(lifeTick(dt,sprint,Math.hypot(g.x-px,g.z-pz)))return
 const travel=Math.hypot(g.x-px,g.z-pz)
 walkMix+=(Number(travel>.0001)-walkMix)*(1-Math.exp(-dt*15))
 speedBlend+=((sprint?1:0)-speedBlend)*(1-Math.exp(-dt*8))
 step+=travel*(3.33-.83*speedBlend)
 if(jump>0||lift>0){
  jump+=dt*(lift-5*dt);lift-=10*dt
  if(jump<=0){jump=lift=0;stomp=.155;footTimer=Math.floor(step/pi);if(!swimming())stepSound(g.x,g.z,true)}
 }
 if(jumpBuffer>0){
  if(!jump&&!lift)requestJump()
  jumpBuffer=Math.max(0,jumpBuffer-dt)
 }
 stomp=Math.max(0,stomp-dt)
 if(!swimming()&&shoreMix===0&&!riding&&!jump&&travel>.001&&Math.floor(step/pi)!==footTimer){footTimer=Math.floor(step/pi);stepSound(g.x,g.z)}
 const deck=deckLevel(g.x,g.z)
 hero.root.position.set(g.x,deck,g.z)
 hero.root.rotation.y=faceSmooth(hero.root.rotation.y,riding?pi-g.yaw:travel>.00001?Math.atan2(dx,dz):hero.root.rotation.y,1-Math.exp(-dt*16))
 const air=Math.min(1,jump*3.2)
 const drift=travel>.00001?Math.atan2(dx,dz)-hero.root.rotation.y:0
 const bank=riding?0:clamp(sin(drift)*2,-1,1)
 const land=stomp>0&&!riding?sin(pi*stomp/.155):0
 hero.pose(step,walkMix*(1-air*.68),speedBlend,air,g.seconds,air>.45?3:sprint&&walkMix>.2||riding||swimming()?2:0,false,land,bank)
 if(riding)hero.root.rotation.y=pi-g.yaw
 cyclePose();const speedKmh=vehiclePose(dt,dt?travel/dt:0,r);hero.body.position.y+=jump-.05*land
 hero.spot.scale.setScalar(1-jump*.25)
 playerCamera45(g,deck,dt)
 waterPose(dt);flutter();beiraFrame();fieldFrame(dt);camera.updateMatrixWorld();updateHints();blockAim();workTick(dt);fleetTick(dt,speedKmh);vehicleAudio(dt,dt?travel/dt:0);surround(dt);marketSound(dt)
}
let count44=0,since44=0
function measure44(ms){
 if(!meter44||mode!=='play'){since44=0;return}
 if(!since44){since44=ms;count44=0;return}
 count44++
 if(ms-since44<1200)return
 const el=by('fps44')
 if(el)el.textContent=Math.round(count44*1000/(ms-since44))+' FPS'
 since44=ms;count44=0
}
function suspend44(){
 if(streetRoom&&mode==='arcade')streetRoom.seek=-1
 cancelMotion();since44=0
 if(mode==='play'&&!building)act('pause')
 else if(mode==='build'||mode==='play'||managing65()||atHome75()||onDuty80())save()
}
addEventListener('beforeunload',e=>{
 if(importing44||pending44||records44.some(r=>r.dirty)){e.preventDefault();e.returnValue=''}
})
renderer.domElement.addEventListener('webglcontextlost',e=>{
 e.preventDefault();suspend44()
 note(L('Gráficos interrompidos. A aguardar recuperação.','Graphics interrupted. Waiting for recovery.'))
})
renderer.domElement.addEventListener('webglcontextrestored',()=>{viewport44=null;fit();lastTime=0;note(L('Gráficos recuperados','Graphics restored'))})
let due90=0
function frame(ms){
 requestAnimationFrame(frame)
 if(!hero||['boot','title','settings','slots','previous44','credits','pause'].includes(mode)||document.hidden){lastTime=ms;due90=0;return}
 // Carry fractional display intervals forward instead of dropping every
 // third refresh on fast panels. Never simulate missed frames in a burst.
 const interval=1000/(quality===0?30:60)
 if(ms<due90-1&&ms>lastTime&&ms-lastTime<interval-1)return
 due90=(due90&&Math.abs(ms-due90)<interval*.82?due90:ms)+interval
 paceLight(ms-lastTime);const dt=Math.min(.08,(ms-lastTime)/1000);lastTime=ms
 if(mode!=='play'&&mode!=='phone')bicycle.visible=scooter.visible=auto.visible=false
 if(mode==='round42'){beatFrame42(ms);return}
 if(film41())return riverFrame41(ms*.001)
 if(onAir40())return interview40(ms*.001)
 if(mode==='fitting')return mirrorFrame39(dt,ms*.001)
 if(mode==='create'){
  let portrait=innerWidth/innerHeight<.8
  hero.root.position.set(-.1,0,21.9);hero.root.rotation.y=createRot;hero.pose(0,0,0,0,ms*.001,7)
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
 if(mode==='penalties')pitchFrame(dt)
 if(mode==='concert')choirFrame(dt)
 if(lagoon)lagoonFrame(dt,ms*.001)
 if(estuary)estuaryFrame(dt,ms*.001)
 if(mode==='passage')return passageFrame(dt,ms*.001)
 if(maxixeScene)maxixeFrame(dt,ms*.001)
 if(xaiScene)xaiFrame(dt,ms*.001)
 if(ckScene)ckFrame(dt,ms*.001)
 if(mpScene)mpFrame(dt,ms*.001)
 if(mode==='giantView'){giantFrame(dt);return}
 if(mode==='fishing'){castFrame(dt);return}
 if(inRoom47()){
  if(managing65())shifts65(dt)
  if(mode==='arcade')arcadeFrame(dt)
  else if(streetRoom.still47){arcadeFrame(0);streetRoom.still47=false}
  return
 }
 weatherFrame38(ms*.001,dt);sunShade46()
 sky.position.copy(camera.position)
 coast(ms*.001)
 people.forEach((p,i)=>{
  const delta=v.copy(hero.root.position).sub(p.root.position),dist=delta.length()
  const walking=i===3||i===5||p.route
  if(walking){
   const old=p.root.position.z
   if(mode==='play'&&dist>2.25)p.pace+=dt
   const phase=p.pace*(p.route?.rate||.63)
   const z=p.anchor+clamp(1.21*sin(phase),-1,1)*(p.route?.radius||(i===3?1.94:2.49))
   const x=p.root.position.x
   if(!playerHit101(x,z)&&!pedestrianHit101(x,z,null,null,p)&&!walls101(body101(x,z,0,.31,.31),p))p.wall.z=p.root.position.z=z
   else if(mode==='play'&&dist>2.25)p.pace-=dt
   const dz=p.root.position.z-old
   p.stride+=Math.abs(dz)*3.5
   p.blend+=(Math.min(1,Math.abs(dz)/Math.max(.001,dt*1.42))-p.blend)*(1-Math.exp(-9*dt))
   if(Math.abs(dz)>.0001)p.base=dz>0?0:pi
  }
  // Portrait cameras sit behind the public walkway. Keep spectators off the shooting line.
  if(dist>29||mode==='play'&&coversPlayer(p.root.position.x,p.root.position.z)||mode==='penalties'&&p.root.position.x<3){p.root.visible=false;return}
  p.root.visible=true
  const speaks=mode==='bento'&&p.local==='bento'||mode==='paula'&&p.local==='paula'||mode==='streetChat'&&p===speaker||i===7&&mode==='safina'||i===8&&mode==='guide'||i===0&&['amina','reminder'].includes(mode)||i===1&&['celina','marketTalk'].includes(mode)||i===2&&['shop','builderTalk'].includes(mode)
  const t=ms*.001+i,weight=1-Math.exp(-dt*7)
  const alarm=flinch&&p===rebuff,avoid=dist<3.7&&trustScore()<35
  p.pose(p.stride,p.blend,0,0,t,alarm?3:avoid?4:dist<3.7?1:0,speaks&&!alarm&&!avoid)
  p.root.rotation.y=faceSmooth(p.root.rotation.y,speaks||dist<2.3?Math.atan2(delta.x,delta.z):p.base,weight)
  if(p.blend>.1){p.head.rotation.y+=.17*sin(p.pace*1.78);return}
  p.head.rotation.x=speaks?.066*sin(7*t):.02*cos(2*t)
  p.head.rotation.y=dist<4.4?.04*sin(3*t):.21*sin(.9*t)
  p.greet=(p.greet||0)+(Number(speaks||dist<3.7)-(p.greet||0))*weight
  p.arms[1].rotation.x=-.63*p.greet+.05*sin(2*t)
  p.elbows[1].rotation.x=-.15-p.greet*(speaks?1.08+.25*sin(t*5):1.63)
  p.arms[1].rotation.z=.085+p.greet*(speaks?.29:.74+.18*sin(t*6.2))
  p.arms[0].rotation.z=-.095-.026*sin(1.7*t)
  if(speaks&&!avoid){
   const phrase=.5+.5*sin(t*3.6+.4*sin(t*1.7))
   p.elbows[0].rotation.x-=.84*phrase
   p.arms[0].rotation.z-=.23*phrase
   p.head.rotation.z+=.072*sin(2.6*t)
  }
  p.body.position.y=.011*sin(2*t);p.body.rotation.z=.015*sin(1.2*t)
  if(flinch&&p===rebuff){p.body.rotation.x=-.38*sin(flinch*4);p.head.rotation.y=.5;p.arms[1].rotation.x=-1.27}
  else if(p===rebuff){p.body.rotation.x=0;rebuff=null}
  if(avoid){p.arms[1].rotation.x=.26;p.arms[1].rotation.z=.12;p.head.rotation.y=.8}
 })
 streetFrame(ms*.001,dt);footTraffic(dt);if(mode==='play')streetCycle(dt);streetLife40(dt);bearing42();lights43()
 if(mode==='ckDrive')scene.fog.density=.006
 groundShadow(hero);if(swimming())hero.shade.visible=false;people.forEach(groundShadow)
 drawTown65();measure44(ms)
}
// Render one full-resolution view at a time without starting a game loop.
function photograph49(shot){
 const [a,leg,time,side,front,high,aim,skyTime,wet,target=.58,eye=1.22,focusZ]=shot
 storm38.value=wet38.value=0;look43=0;game.dayMinute=skyTime;climate38=wet?2:1
 travel(a);layoutFleet();show('play');setDistrictLight()
 const van=traffic.find(v=>v.bus40)
 const b=van.bus40,q=b.stops[leg]||b.stops[0]
 b.next=q
 const [x,z]=roadPose(van.path,q.s)
 game.x=x+q.ax*side+q.fx*front;game.z=z+q.az*side+q.fz*front
 game.first=true;hero.root.visible=false;hero.shade.visible=false
 game.seconds=10.2
 camera.position.set(game.x,high,game.z)
 camera.aspect=16/9;camera.fov=aim;camera.near=.07
 camera.lookAt(x+q.ax*target,eye,focusZ??(z+q.az*target))
 camera.updateProjectionMatrix();camera.updateMatrixWorld()
 renderer.setPixelRatio(1);renderer.setSize(1920,1080,false)
 renderer.shadowMap.enabled=true;renderer.shadowMap.needsUpdate=true
 const lane=traffic.filter(o=>o.path===van.path)
 lane.forEach((other,i)=>{if(other!==van)other.s=(q.s+i*van.span/lane.length)%van.span})
 van.s=q.s+Math.min(time,0);van.speed=0;van.pause=0;b.boarding=Math.max(0,time)
 b.unload=!!q.run;b.signalled=false;b.depart=null;b.release=0
 streetCycle(0)
 for(let n=0;n<5;n++)footTraffic(.016)
 if(wet===2){weatherFrame38(10.2,4);climate38=1}
 streetLife40(.016);beiraFrame();streetFrame(10.2,.016);weatherFrame38(10.2,3);sunShade46()
 sky.position.copy(camera.position);coast(10.2);lights43()
 drawTown65()
 mode='boot'
 return renderer.domElement
}
function dockPhoto60(id){
 // Gallery sessions use temporary state and never access the player's slots.
 camera.aspect=16/9;renderer.setPixelRatio(1);renderer.setSize(1920,1080,false)
 openStreet(id)
 if(id>=19){streetRoom.photo=true;frame80(.016)}else if(id>=17){frameFlat75(.016)}else if(id>=15){
  const f=game.stalls65[id-15],copy={...f}
  try{
   f.owned=f.live=f.staff=f.next=true;f.age=18.8;f.turns=1
   f.route={...newRoute70(),wide:true,built:true,local:true,next:true}
   streetRoom.walking=true;shopX=2.65;shopZ=3.05;frameFirm65(.016)
  }finally{Object.assign(f,copy)}
 }else frame60(.016)
 mode='boot'
 return renderer.domElement
}
function gallery49(){
 const status=by('status49')
 const shots=[
  [19],[20],[21],[17],[18],[15],[16],[13],[14],
  [23,0,-1,2.65,7.6,1.53,50,1174,2],
  [23,1,-1.18,1.72,6.82,1.41,53,1085,2,0.48,1.485,86],
  [16,1,-1,-16.47,5.67,4.72,60,1041,0,-21.31,4.12,75.32],
  [16,1,-1.15,2.35,5.15,1.45,55,1030,2,1.08,1.374,90],
  [23,0,-1.36,2.27,6.41,1.24,37,1150,1],
  [4,1,0.86,4.57,4.13,1.43,51,900,0,0.82,1.32],
  [6,1,-0.6,3.17,6.05,1.66,56,1046,0,-0.53,1.26]
 ]
 const first=Math.max(0,['mercado','cais','capulana','baia','farol','sumos','costura','estaleiro','lota','baixa','praca','macuti','beira','maputo','nampula','pemba'].indexOf(location.hash.slice(1)))
 function render(i){
  if(i===shots.length){status.textContent=shots.length+' imagens · 1920 × 1080';return}
  const j=(first+i)%shots.length
  const link=by(['mercado','cais','capulana','baia','farol','sumos','costura','estaleiro','lota','baixa','praca','macuti','beira','maputo','nampula','pemba'][j])
  try{
   const canvas=j<9?dockPhoto60(shots[j][0]):photograph49(shots[j])
   const ready=src=>{
    if(!src){status.textContent='Não foi possível guardar a imagem.';return}
    link.querySelector('img').src=src;link.href=src
    link.querySelector('span').textContent='Guardar PNG ↓'
    status.textContent=(i+1)+' / '+shots.length
    setTimeout(()=>render(i+1),90)
   }
   // Keep a single PNG per view. Avoid duplicating large data URLs in the DOM.
   if(canvas.toBlob&&typeof URL.createObjectURL==='function'){
    canvas.toBlob(blob=>ready(blob&&URL.createObjectURL(blob)),'image/png')
   }else ready(canvas.toDataURL('image/png'))
  }catch(err){status.textContent='Não foi possível renderizar as vistas. Activa o WebGL e volta a abrir a galeria.';mode='boot'}
 }
 localFallback=true;en=false;sound=false;quality=2;act('new');act('begin');act('play')
 render(0)
}
fit()
load().then(()=>{if(album49)return gallery49();show('title');if(errorSave)note(L('Verifica o acesso às gravações.','Check save storage.'));requestAnimationFrame(frame)})
if(!album49&&!native&&location.protocol.startsWith('http')&&'serviceWorker' in navigator){
 const worker=navigator.serviceWorker
 const previous=worker.controller
 let updateReady=false
 function refreshTitle(){
  if(mode==='title'&&updateReady&&!importing44&&!errorSave&&!pending44)location.reload()
 }
 worker.addEventListener('controllerchange',()=>{
  if(!previous||worker.controller===previous)return
  updateReady=true
  if(mode==='title')saveQueue.then(refreshTitle)
  else note(L('Nova versão pronta. Guarda e volta ao menu.','Update ready. Save and return to menu.'))
 })
 worker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
  if(previous)reg.update().catch(()=>{})
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&mode==='title')reg.update().catch(()=>{})})
 }).catch(()=>note(L('Modo offline indisponível','Offline mode unavailable')))
 window.addEventListener('ekumi-title',()=>saveQueue.then(refreshTitle))
}
