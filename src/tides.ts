// Contact with the water, depth and exit are independent, reversible phases.
let shoreMix=0,depthMix=0,wasWet=false,strokeClock=0
const ripplesOut=group(),mist=group()
for(let i=0;i<18;i++){
 const a=i*pi/9
 b(.83*cos(a),0,.83*sin(a),.048,.032,.21,0xc7fff3,-a)
}
flush(ripplesOut,mat,false)
for(let i=0;i<11;i++)b(.26*sin(13*i),i*.14,.18*cos(i),.06,.07,.066,0xa2eeee)
flush(mist,mat,false);mist.visible=ripplesOut.visible=false
const easeWave=v=>v*v*(3-2*v)
function stepAllowed(x,z){
 if(!free(x,z)||pedestrianHit101(x,z))return false
 if(swimming()&&depthMix>.025&&!seaAt(game.area,x,z)){
  if(submerged)setDiving(false)
  return false
 }
 return true
}
function waterPose(dt){
 const g=game,wet=swimming(),t=g.seconds
 if(wet!==wasWet){
  noiseHit(.48,.17,wet?1320:1980)
  if(!wet&&submerged)setDiving(false)
  wasWet=wet;strokeClock=0
 }
 if(!wet&&!shoreMix&&!depthMix){hero.spot.visible=true;return}
 const wasDeep=depthMix
 shoreMix=clamp(shoreMix+dt*(wet?2.05:-1.72),0,1)
 depthMix=clamp(depthMix+dt*(wet&&submerged?1.04:-1.23),0,1)
 const f=easeWave(shoreMix),d=easeWave(depthMix),rise=wet?0:sin(shoreMix*pi),drift=sin(t*3)*.062
 jump=lift=0;hero.spot.visible=!wet&&f<.12
 hero.root.position.y=f*(-1.56-2.76*d+drift)+.19*rise
 const phase=t*(walkMix>.15?4.1:2.6)
 hero.body.rotation.x+=f*(.65+walkMix*.51+(submerged?.37:-.39)*sin(pi*d))+.42*rise
 hero.head.rotation.x-=f*.47
 for(const i of [0,1]){
  const k=i?1:-1,arm=hero.arms[i]
  arm.rotation.x+=( -1.18+sin(phase+i*pi)*.96-arm.rotation.x)*f-.76*rise
  arm.rotation.z+=k*(.81+.21*cos(phase))*f
  hero.legs[i].rotation.x+=(.32+cos(phase*1.6+i*pi)*.55)*f-(i?.91:.25)*rise
 }
 const cx=g.area===2?69:g.area===0?7:0,cz=g.area===2?15:g.area===0?23:71
 const ax=sin(g.yaw),az=-cos(g.yaw),dist=g.first?0:3.85,side=g.first?0:1.72
 const eye=g.first?.36:Math.max(1.1,camera.position.y-.7),under=g.first?-3.07:-2.36
 const dy=(eye+(under-eye)*d-camera.position.y)*f
 camera.position.y+=dy
 if(depthMix>0){
  const to=new T.Vector3(g.x-ax*dist-az*side,under,g.z-az*dist+ax*side)
  camera.position.x+=(to.x-camera.position.x)*d
  camera.position.z+=(to.z-camera.position.z)*d
  const aim=new T.Vector3(g.x+ax*2.7,(g.first?-3.07:-3.75)-sin(tilt)*1.63,g.z+az*2.7)
  const start=camera.quaternion.clone()
  camera.lookAt(aim);camera.quaternion.slerp(start,1-d)
 }
 const below=camera.position.y<-.38
 if(below===ocean.visible&&wasDeep!==depthMix)noiseHit(.25,.081,490)
 ocean.visible=sky.visible=!below
 ceiling.visible=below;ceiling.position.set(cx,-.41,cz);ceiling.material.uniforms.clock.value=t
 reef.visible=g.area<5&&depthMix>0
 reef.position.set(cx,0,cz)
 shoal.visible=depthMix>0
 shoal.position.set(cx+4*sin(t*.57),-2.55+.35*sin(t*1.14),cz+2.9*cos(t*.57));shoal.rotation.y=t*.57
 const blend=clamp((d-.11)*1.56,0,1)
 scene.background.setHex(0xffe3b2).lerp(seaTint,blend)
 scene.fog.color.setHex(dryTint).lerp(seaTint,blend);scene.fog.density=dryMist+(.083-dryMist)*blend
 mist.visible=below;mist.position.set(g.x+.34*cos(g.yaw),-3.46+(t*.91)%1.12,g.z+.34*sin(g.yaw))
 ripplesOut.visible=!below&&f>.01;ripplesOut.position.set(g.x,-.21+.047*sin(3*t),g.z)
 ripplesOut.scale.setScalar(.78+(t*.94%1)*.55+.45*rise)
 strokeClock-=dt
 if(strokeClock<=0&&walkMix>.2&&wet){noiseHit(.31,below?.044:.072,below?360:1300);strokeClock=below?.92:.66}
}
const seaTint=new T.Color(0x086777)
let dryTint=0xffbc91,dryMist=.0145
// Looped crank pulses, tyre wash and a bicycle ratchet. Avoid a new oscillator on every frame.
let rideMix=null
function hushRide(){
 if(!rideMix)return
 const t=ctx.currentTime
 rideMix.bus.gain.setTargetAtTime(0,t,.033)
 for(const src of rideMix.sources)src.stop(t+.18)
 rideMix=null
}
function beginMotor(id){
 const bike=id===1,moto=id===2
 const bus=ctx.createGain();bus.gain.value=.0001;bus.connect(effects)
 const sources=[]
 function track(make,filter,frequency){
  const n=ctx.sampleRate,buf=ctx.createBuffer(1,n,n),p=buf.getChannelData(0)
  for(let j=0;j<n;j++)p[j]=make(j/n,Math.random()*2-1)
  const src=ctx.createBufferSource(),eq=ctx.createBiquadFilter(),level=ctx.createGain()
  src.buffer=buf;src.loop=true;eq.type=filter;eq.frequency.value=frequency;level.gain.value=.001
  src.connect(eq).connect(level).connect(bus);src.start();sources.push(src)
  return {src,eq,level}
 }
 const main=track((t,n)=>{
  if(bike){const u=t*17%1;return Math.exp(-39*u)*(.53*sin(t*2*pi*3196)+.45*n)}
  const phase=2*pi*t*(moto?26:36)+.095*sin(12*pi*t)
  const v=(phase/(2*pi))%1
  return .34*sin(phase)+.24*sin(phase*2)+.16*sin(phase*3)+.14*sin(phase*.5)+Math.exp(-v*9)*(n*.31+.21*sin(phase*7))
 },'lowpass',bike?3600:moto?1060:680)
 const road=track((t,n)=>n*(.85+.15*cos(12*pi*t)),'bandpass',bike?1780:650)
 if(!bike){noiseHit(.29,.13,800);tone(moto?86:52,.38,.061,.04,1.59)}
 else{tone(1574,.19,.033);tone(2390,.21,.019,.065)}
 rideMix={bus,sources,main,road,id,prev:0}
}
function vehicleAudio(dt,speed){
 if(!ctx||!effects||!sound||!riding||document.hidden||motor&&(!game.fuel||!game.condition))return hushRide()
 const id=motor||1
 if(rideMix&&rideMix.id!==id)hushRide()
 if(!rideMix)beginMotor(id)
 const r=rideMix,bike=id===1,moto=id===2,t=ctx.currentTime
 const tune=(p,v,tau=.08)=>p.setTargetAtTime(v,t,tau)
 const v=bike?speed:Math.abs(throttle),load=clamp(v/10,0,1),gear=v<4.7?1:v<8.5?1.46:1.87
 const rate=bike?.46+v*.128:(moto?1.18:.86)+v*(moto?.438:.286)/gear
 tune(r.bus.gain,bike?Math.min(.44,v*.11):.56,.04)
 tune(r.main.src.playbackRate,rate,.094);tune(r.main.level.gain,bike?.28:.25+.25*load)
 tune(r.main.eq.frequency,bike?3950:(moto?960:500)+load*1140)
 tune(r.road.level.gain,load*(bike?.12:.092));tune(r.road.eq.frequency,(bike?1390:390)+v*57)
 if(r.prev>3&&v<.2)noiseHit(.29,.09,1260)
 r.prev=v
}

function setDiving(want){
 submerged=want
 const btn=by('depth')
 if(btn)btn.innerHTML=key('C')+(want?L('Subir','Surface'):L('Mergulhar','Dive'))
 const prompt=by('prompt')
 if(prompt)prompt.dataset.near=''
}
