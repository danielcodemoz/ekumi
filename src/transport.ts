// Shared tyre geometry, separate body and sloped cabin.
let motor=0,throttle=0,banking=0,chase=0
const tire38=new T.CylinderGeometry(.5,.5,1,16).rotateZ(pi/2)
function rollingStock38(root,kind){
 const bike=kind===2,van=kind===4
 for(const side of bike?[0]:[-1,1])for(const dir of [-1,1]){
  const x=side*(van?.68:.72),z=dir*(bike?.71:van?1.12:1.05),y=van?.36:.35
  b(x,y,z,.235,y*2,y*2,0x15232c)
  b(x,y,z,.253,.415,.415,0x777f81)
  b(x,y,z,.27,.312,.312,0xc5ceca)
  b(x,y,z,.28,.136,.136,0x303c46)
 }
 const wheels=flush(root,mat,false);wheels.geometry=tire38
}

function buildRide(car){
 const root=group(),ink=0x15232c,glass=0x1f5264,body=car?0xf8ba46:0xcf4633
 rollingStock38(root,car?3:2)
 for(const j of [-1,1]){
  b(car?.56*j:.12*j,car?.74:.85,car?1.62:.94,car?.35:.12,.17,.09,0xfff8cf)
  b(car?.56*j:.12*j,.76,car?-1.62:-.92,car?.38:.14,.18,.11,0xd43627)
 }
 if(car){
  b(0,.67,0,1.56,.51,3.22,body);b(0,.96,-.15,1.5,.22,2.7,body)
  soften38(root,body38,true)
  b(0,1.31,-.19,1.43,.61,2.18,glass);soften38(root,cab38,true)
  b(0,1.65,-.28,1.25,.12,1.72,white)
  b(0,1.005,1.25,1.43,.13,.68,body,0,0,.135)
  for(const j of [-1,1]){
   b(.65*j,1.32,.69,.064,.72,.092,body,0,0,-.47)
   b(.65*j,1.32,-1.15,.07,.68,.11,body,0,0,.22)
   b(.652*j,1.33,-.23,.055,.58,.077,body,0,0,.04)
  }
  for(const j of [-1,1]){
   b(j*.748,1.02,.32,.044,.045,.25,ink)
   b(.79*j,.82,0,.055,.08,2.85,white);b(j*.83,1.21,.69,.23,.15,.18,ink)
   b(0,.45,j*1.61,1.52,.15,.1,ink)
  }
  b(0,.64,-1.64,.55,.19,.06,white);b(0,.645,-1.677,.376,.06,.01,ink);b(0,1.02,-1.42,1.36,.12,.29,body);b(0,1.695,-1.1,1.18,.056,.21,white);b(0,.8,1.62,.61,.18,.11,ink)
 }else{
  b(0,.59,0,.38,.45,1.18,ink);b(0,.81,-.04,.45,.22,1.48,body)
  b(0,.91,-.27,.44,.12,.91,ink);b(0,.91,.71,.43,.51,.34,body)
  b(0,1.18,.57,1.02,.09,.09,ink);b(.25,.5,-.64,.14,.17,.72,0x919384)
 }
 soften38(root,body38,true);contactPatch38(root,car?2.72:1.2,car?5.1:2.6);root.visible=false;return root
}
const scooter=buildRide(false),auto=buildRide(true)
function park(){
 hushRide()
 travelPace=lookAside=reverseDelay=turnInput=0;riding=false;motor=throttle=banking=chase=0
 bicycle.visible=scooter.visible=auto.visible=false;cockpit.visible=false
}
function clearRide(x,z,yaw,id,live=false){
 const shape=rideBody101(x,z,yaw,id)
 if(walls101(shape)||live&&actors101(shape,id))return false
 if(!free(x,z)||seaAt(game.area,x,z))return false
 for(let u of [-1,0,1])for(let v of [-1,0,1]){
  const a=u*(id===3?.61:id===2?.22:.15),b=v*(id===3?1.43:id===2?.8:.73)
  const px=x+a*cos(yaw)+b*sin(yaw),pz=z+a*sin(yaw)-b*cos(yaw)
  if(!free(px,pz)||seaAt(game.area,px,pz))return false
 }
 return true
}
function rideSelect(i){
 if(!i){dismount();if(riding)return;return keep('play')}
 if(building||swimming()||(i===1?!mount101():!clearRide(game.x,game.z,game.yaw,i,true)))return note(L('Procura um espaço livre em terra.','Find a clear space on land.'))
 if(!owns(i)&&!hired(i)){
  if(game.coins<price[i])return note(L('Saldo insuficiente.','Not enough money.'))
  game.garage|=1<<(i-2);game.coins-=price[i]
 }
 park();roadside[i].visible=false;routeEpoch101++;game.usedRide=i;game.parked=game.parked.filter(p=>p[0]!==i);riding=true;motor=i===1?0:i;jump=lift=0;hero.root.rotation.y=pi-game.yaw
 return keep('play',vehicleName(i))
}
// Motion is transient, never restored with a save. Speeds are in world units/s.
let jumpBuffer=0
function requestJump(){
 if(mode!=='play'||swimming()||riding)return
 if(jump>0||lift>0){jumpBuffer=.135;return}
 jumpBuffer=0;lift=4.35;noiseHit(.16,.065,880)
}
let pedalId=null,travelPace=0,turnInput=0,reverseDelay=0,lookAside=0,armLength=0
function cancelMotion(){
 keys.clear();drag=null;pedalId=stickId=null;joyX=joyY=0
 jumpBuffer=travelPace=turnInput=reverseDelay=lookAside=armLength=throttle=banking=0
 if(ckScene?.velocity)ckScene.velocity.set(0,0,0)
 const pad=by('stick')?.firstChild
 if(pad)pad.style.transform=''
}
function readStick(e){
 const node=by('stick'),box=node.getBoundingClientRect()
 if(!box.width||!box.height){joyX=joyY=0;return}
 const x=e.clientX-box.left-box.width/2,y=box.top+box.height/2-e.clientY
 const len=Math.hypot(x,y),scale=clamp((len/box.width-.055)/.31,0,1)/Math.max(.01,len)
 joyX=x*scale;joyY=y*scale
 node.firstChild.style.transform='translate('+joyX*box.width*.29+'px,'+(-joyY*box.height*.29)+'px)'
}
function footStep(dt,f,r,sprint){
 const g=game,d=Math.hypot(f,r)
 const limit=swimming()?2.85:shoreMix>0?1.15:sprint?6.6:3.95
 const goal=limit*Math.min(1,d)
 if(d<.01){travelPace=0;return}
 // Integrate acceleration over the frame so tapping and running cover the same
 // distance at 30 and 120 Hz. Releasing the stick still stops immediately.
 const rate=jump?9:18,dv=(goal-travelPace)*(-Math.expm1(-dt*rate))
 travelPace+=dv
 const length=goal*dt-dv/rate,n=Math.max(1,Math.ceil(length/.125))
 const dx=(f*sin(g.yaw)+r*cos(g.yaw))*length/(n*d)
 const dz=(-f*cos(g.yaw)+r*sin(g.yaw))*length/(n*d)
 for(let i=0;i<n;i++){
  if(stepAllowed(g.x+dx,g.z))g.x+=dx
  if(stepAllowed(g.x,g.z+dz))g.z+=dz
 }
}
const braking=()=>keys.has('Space')||pedalId!==null
// Separate dead zones keep a near-vertical drag straight. A horizontal
// drag can steer while coasting, without accidentally engaging reverse.
function vehicleStick(f,r){
 const axis=(x,dead)=>Math.sign(x)*Math.max(0,Math.abs(x)-dead)/(1-dead)
 const turn=axis(r,.105)
 return [axis(f,.14),turn*(.68+.32*Math.abs(turn))]
}
function drive(dt,f,r){
 const g=game,id=motor||1,car=id===3,bike=id===1
 const max=bike?8:car?12:10
 const steps=Math.max(1,Math.ceil(dt/.012)),h=dt/steps
 if(!bike&&(!g.fuel||!g.condition))throttle=f=0
 for(let i=0;i<steps;i++){
  const opposing=f*throttle<0,speed=Math.abs(throttle)
  const stop=braking()||opposing
  if(opposing)reverseDelay=.13
  else reverseDelay=Math.max(0,reverseDelay-h)
  const target=stop||reverseDelay>0?0:clamp(f,-1,1)*(f<0?(bike?2.6:4):max)
  const accel=stop?(braking()?26:18):!target?(bike?9:6):bike?10:car?7.8:9
  throttle+=clamp(target-throttle,-accel*h,accel*h)
  turnInput+=(clamp(r,-1,1)-turnInput)*(1-Math.exp(-h*(r?12:20)))
  const rate=(car?2.3:bike?3.55:2.95)*Math.min(1,speed/(car?1.65:2.1))/(1+.68*(speed/max)**2)
  const angle=g.yaw+Math.sign(throttle)*turnInput*rate*h
  if(angle!==g.yaw&&clearRide(g.x,g.z,angle,id,true))g.yaw=angle
  const x=g.x+h*throttle*sin(g.yaw),z=g.z-h*throttle*cos(g.yaw)
  if(!clearRide(x,z,g.yaw,id,true)){throttle=0;break}
  g.x=x;g.z=z
 }
 banking+=(-turnInput*throttle*(car?.006:.025)-banking)*(1-Math.exp(-dt*8))
}
const brakeControl=()=>'<button id="brake">'+L('Travar','Brake')+'</button>'

function vehiclePose(dt,speed,r){
 const g=game
 chase+=((riding?Math.min(1,speed/10):0)-chase)*(1-Math.exp(-dt*4))
 scooter.visible=motor===2&&!g.first
 auto.visible=motor===3&&!g.first
 if(motor){
  const obj=motor===3?auto:scooter
  obj.position.copy(hero.root.position);obj.rotation.y=hero.root.rotation.y=pi-g.yaw
  obj.rotation.z=banking
  hero.body.position.y+=.18;hero.body.rotation.x=.24;hero.body.rotation.z=banking
  for(let j=0;j<2;j++){hero.legs[j].rotation.x=-.87;hero.arms[j].rotation.x=-1.16}
 }else if(riding){
  banking+=(-r*chase*.22-banking)*(1-Math.exp(-dt*7))
  hero.body.rotation.z=bicycle.rotation.z=banking
 }
 const out=by('speedo')
 if(out){
  if(out.hidden===riding)out.hidden=!riding
  if(riding){
   const value=(braking()?L('Travão · ','Brake · '):throttle<-.01?'R · ':'')+Math.round(speed*3.6)+' km/h'
   if(motor)return value
   if(out.textContent!==value)out.textContent=value
  }
 }
}
