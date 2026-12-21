// A vehicle has an arc-length coordinate on a closed left-hand circuit.
// The lanes run parallel and the two ends have turning circles.
const traffic=[],cityFleet=[]
function minibus(i){
 const root=group(),paint=[0x017879,0xbe422d,0x284582,0xe79a23][i%4],ink=0x1b303e
 rollingStock38(root,4)
 b(0,.66,0,1.49,.86,3.34,white);b(0,1.48,-.16,1.46,1.16,2.91,white)
 b(0,1.45,1.463,1.34,.79,.08,ink,0,0,-.21);b(0,1.52,-1.635,1.27,.62,.06,ink)
 b(0,2.11,-.13,1.54,.15,3.14,paint)
 b(0,1.8,1.47,.93,.18,.045,gold);b(0,.76,1.69,.84,.25,.08,ink)
 b(0,.4,1.69,1.47,.16,.16,ink);b(0,.4,-1.7,1.47,.16,.16,ink)
 for(let j of [-1,1]){
  b(j*.567,.79,1.69,.29,.22,.09,0xffffbd)
  b(j*.74,.92,0,.055,.19,3.34,paint)
  b(j*.84,1.42,1.18,.18,.23,.18,ink)
  b(j*.55,.79,-1.7,.2,.32,.09,red)
  for(let k=-1;k<=1;k++){
   b(j*.75,1.51,-.12+k*.96,.05,.73,.84,0x21516a)
   b(j*.785,1.41,-.06+k*.96,.045,.37,.3,0x734331)
   b(j*.795,1.62,-.06+k*.96,.045,.14,.35,ink)
  }
 }
 soften38(root,body38);contactPatch38(root,2.67,5.1)
 for(let j of [-1,1])b(j*.55,.79,-1.76,.21,.33,.08,0xff6c22)
 const stop=flush(root,mat,false);stop.visible=false
 root.visible=false
 return {model:root,stop,...busKit40(root,paint)}
}
function roadPose(r,s){
 const {x,z,dx,dz,len,radius}=r,half=len+pi*radius,dir=s<half?1:-1,d=s%half
 const angle=Math.max(0,(d-len)/radius)
 const u=(dir>0?0:len)+dir*(Math.min(d,len)+radius*sin(angle)),v=dir*radius*cos(angle)
 return [x+u*dx+v*dz,z+u*dz-v*dx,Math.atan2(dx,dz)-angle+(dir<0?pi:0)]
}
function planTraffic(a){
 for(const v of cityFleet){v.model.visible=v.compact.visible=false;if(v.passenger)v.passenger.root.visible=v.passenger.shade.visible=false}
 traffic.length=0;muteStreet()
 if(mode==='create'||a!==game.area)return
 const [cx,cz]=centre(a)
 function road(x,z,dx,dz,n,count,small=false){
  const radius=small?.73:1.06
  let best=0,first=0,start=0
  for(let i=0;i<=n*2;i++){
   const u=i*.5
   const clear=[-1,0,1].every(j=>{
    const v=j*(small?1.02:1.83),px=x+dx*u+dz*v,pz=z+dz*u-dx*v
    return free(px,pz)&&!seaAt(a,px,pz)
   })
   if(!clear)start=i+1
   else if(i-start>best){best=i-start;first=start*.5}
  }
  const margin=small?1.6:2.97,len=best*.5-2*margin
  if(len<3.4)return
  const path={x:x+(first+margin)*dx,z:z+(first+margin)*dz,len,dx,dz,radius}
  const span=2*(len+pi*radius)
  for(let i=0;i<count;i++){
   const k=traffic.length
   if(!cityFleet[k]){
    const van=minibus(k)
    const compact=auto.clone();scene.add(compact);compact.visible=false
    van.compact=compact
    cityFleet.push(van)
   }
   const v=cityFleet[k],model=small||k%2?v.compact:v.model
   v.model.visible=v.compact.visible=false
   model.scale.setScalar(small?.58:model===v.compact?.84:.94)
   const s=(.29+i/count)*span%span,[px,pz,yaw]=roadPose(path,s)
   model.position.set(px,.064,pz);model.rotation.y=yaw
   traffic.push({model,stop:v.stop,path,span,s,speed:0,cruise:small?2.14:3.1+.23*(k%3),x:px,z:pz,yaw,pause:0,stops:0,small})
   if(model===v.model)busRoute40(traffic[k],v,k,a)
  }
 }
 if(a<2){
  if(!a)road(0,17,0,-1,33,1,true)
  else road(-65,20,1,0,23,1,true)
 }else{
  road(cx,cz+(a===2?8:17),0,-1,riverPlace(a)?62:a===2?19:a===23?38:a===5||a===6||a>=17?21:30,a===23?4:riverPlace(a)?3:1)
  if(!riverPlace(a))road(cx+15.45,cz+streetAxis(a),1,0,19.4,2)
 }
}
// Keep vehicles clear of the active player, crossings, parked cars and queues.
function mustYield(v,x,z,extra=0){
 const dx=x-v.x,dz=z-v.z
 const lead=dx*sin(v.yaw)+dz*cos(v.yaw),side=dx*cos(v.yaw)-dz*sin(v.yaw)
 return lead>0&&lead<(v.small?1.6:2.36)+extra+v.speed*.67&&Math.abs(side)<(v.small?.84:1.12)+extra*.22
}
function trafficBlocked(v){
 if(mustYield(v,game.x,game.z,riding?1.36:.27))return true
 for(let p of roadside)if(p?.visible&&mustYield(v,p.position.x,p.position.z,1.3))return true
 for(const list of [people,cityPeople])for(let p of list)if(p.root.visible&&mustYield(v,p.root.position.x,p.root.position.z))return true
 return traffic.some(q=>q!==v&&q.path===v.path&&(q.s-v.s+v.span)%v.span<4.01+v.speed*.52)
}
function roadOccupied(x,z){
 for(const v of traffic){
  const dx=x-v.x,dz=z-v.z
  if(!v.model.visible||Math.hypot(dx,dz)>=Math.hypot(game.x-v.x,game.z-v.z))continue
  if(Math.abs(dx*sin(v.yaw)+dz*cos(v.yaw))<(v.small?1.1:1.7)+(motor===3?1.15:.56)&&Math.abs(dx*cos(v.yaw)-dz*sin(v.yaw))<(v.small?.5:.84)+(motor===3?.7:.31))return true
 }
 return false
}
let roadAudio=null
function muteStreet(){if(roadAudio)roadAudio.bus.gain.setTargetAtTime(0,ctx.currentTime,.065)}
function passingSound(v,range){
 if(!sound||!ctx||!effects||!v||submerged||document.hidden||range>17)return muteStreet()
 if(!roadAudio){
  const bus=ctx.createGain(),src=ctx.createBufferSource(),pan=ctx.createStereoPanner(),buf=ctx.createBuffer(1,24000,24000)
  bus.gain.value=0
  const data=buf.getChannelData(0)
  let hiss=0
  for(let i=0;i<data.length;i++){
   const t=i*2*pi/24000
   hiss=.88*hiss+(Math.random()-.5)*.22
   data[i]=.24*sin(73*t+.19*sin(5*t))+.115*sin(146*t)+.068*sin(219*t)+.72*hiss
  }
  src.loop=true;src.buffer=buf;src.connect(pan).connect(bus).connect(effects);src.start()
  roadAudio={src,bus,pan}
 }
 const {src,bus,pan}=roadAudio,t=ctx.currentTime
 src.playbackRate.setTargetAtTime(.71+.145*v.speed,t,.11)
 pan.pan.setTargetAtTime(clamp(((v.x-game.x)*cos(game.yaw)+(v.z-game.z)*sin(game.yaw))/7,-.94,.94),t,.11)
 bus.gain.setTargetAtTime((1-range/17)**2*(.057+.019*v.speed),t,.1)
}
function streetCycle(dt){
 let nearestCar,range=Infinity
 for(let v of traffic){
  const {path,span}=v,half=span*.5,phase=v.s%half
  const turn=phase>path.len-.75
  const bus=v.bus40
  const left=bus?((bus.next.s-v.s+span)%span||span):Infinity
  const braking=left<1.42?Math.sqrt(10*left):v.cruise
  const desired=bus?.boarding||v.pause>0||trafficBlocked(v)?0:turn?1.21:Math.min(v.cruise,braking)
  v.pause=Math.max(0,v.pause-dt)
  v.speed+=clamp(desired-v.speed,-dt*7.8,dt*2.7)
  const prev=v.s
  if(bus&&!bus.boarding&&dt>0&&left<=dt*v.speed+.002){
   v.s=bus.next.s;v.speed=0;bus.boarding=.001
  }else v.s=(v.s+dt*v.speed)%span
  if(prev<half&&v.s>=half||prev>v.s){v.stops++;v.pause=1.4+(v.stops%3)*.45}
  ;[v.x,v.z,v.yaw]=roadPose(path,v.s)
  v.model.position.set(v.x,.07+.011*sin(v.s*6),v.z);v.model.rotation.y=v.yaw
  v.stop.visible=desired===0
  const d=Math.hypot(game.x-v.x,game.z-v.z)
  v.model.visible=d<(quality===0?25:45)&&!coversPlayer(v.x,v.z)&&!submerged&&d>.89
  if(bus)service40(v,dt)
  if(d<range){range=d;nearestCar=v}
 }
 passingSound(nearestCar,range)
}

// Four neighbourhood shifts run on saved play time. A paused game keeps everyone in place.
function shiftNow(){
 const m=game.dayMinute
 if(m<0)return Math.floor(game.seconds/65)%4
 return m<360||m>=1020?3:m<540?0:m<720?1:2
}
function shiftText(){
 return [L('Abertura das bancas','Opening stalls'),L('Hora das entregas','Delivery round'),L('Pausa no bairro','Lunch break'),L('Regresso a casa','Heading home')][shiftNow()]
}
const streetNames18=['Lina','Juma','Ancha','Carlos','Rute','Ismael','Júlia','Nádia','Célio','Hawa','Tomé','Ivone','Adelino','Dina','Eusébio','Salma','Miro','Ernesto','Fina','Tânia','António','Sara','Ilda','Dário']
function localRoutine(p,i,len,dt){
 const shift=shiftNow(),job=i%4
 let w=p.day
 if(!w||w.lane!==ways[i]){
  w=p.day={lane:ways[i],d:(i*3.63+.4)%len,dir:i%2?1:-1,rest:0,job,name:streetNames18[(i+game.area*5)%24]}
 }
 const working=job===shift
 const pace=[1.02,1.31,.81,1.12][shift]+.05*(i%4)
 if(mode==='play'&&dt){
  if(yield42(w,len,dt))return w
  w.rest=Math.max(0,w.rest-dt)
  if(!w.rest){
   w.d=clamp(w.d+dt*w.dir*pace,0,len)
   if(w.d===0||w.d===len){
    w.dir*=-1
    w.rest=working?1.12:shift===2?6+i%6:shift===3&&w.d===0?9+i%5:2.14+.34*(i%5)
   }
  }
 }
 return w
}
function neighbourCard(p){
 const w=p.day,a=game.area
 const words=[
  L('Estou a montar a banca. Chega cedo e ainda me apanhas a escolher a fruta.','I am setting up the stall. Come early and you will catch me sorting the fruit.'),
  L('Hoje faço as entregas. Já deixei uma caixa à porta de ','On delivery duty today. I just dropped a crate off at ')+hallName()+'.',
  L('Parei para comer. Se tiveres uns minutos, vai conversar com ','I stopped for lunch. If you have a few minutes, go and chat with ')+quarters[a][2]+'.',
  L('Vou a caminho de casa. Ainda quero passar por ','On my way home. I still want to stop by ')+hallName()+'.'
 ]
 return panel(w.name+' · '+shiftText(),speech(words[shiftNow()])+'<p class="mini">'+(hasPrint()?L('Já tens o nosso postal!','You have our postcard!'):hallName()+' · '+quarters[a][2])+'</p>'+row(closeCard(),btn('hall-local',L('Mostrar no mapa','Show on map'),'gold')),'dialog')
}
