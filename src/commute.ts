// A vehicle has an arc-length coordinate on a closed left-hand circuit.
// The lanes run parallel and the two ends have turning circles.
const traffic=[],cityFleet=[]
function minibus(i){
 const root=group(),paint=[0x017879,0xbe422d,0x284582,0xe79a23][i%4],ink=0x1b303e
 rollingStock38(root,4)
 b(0,.66,0,1.49,.86,3.34,white);b(0,1.48,-.16,1.46,1.16,2.91,white)
 b(0,1.45,1.463,1.34,.79,.08,ink,0,0,-.21);b(0,1.52,-1.635,1.27,.62,.06,ink)
 b(0,2.11,-.13,1.54,.15,3.14,paint)
 // Visor, split windscreen, recessed grille and pressed metal number plates.
 b(0,1.95,1.42,1.54,.085,.34,paint)
 b(0,1.46,1.519,.034,.71,.043,ink,0,0,-.21)
 b(0,1.81,1.497,1.02,.172,.055,gold)
 // The destination strip uses the same geometry batch as the roof and grille.
 const glyphs=['0111010000100001000001110','1000110001111111000110001','0111010001111111000110001','1111010001111101000010000','0111010001111111000110001']
 for(let k=0;k<5;k++)for(let j=0;j<25;j++)if(glyphs[k][j]==='1')
  b((k*6+j%5-14)*.024,1.81+(2-Math.floor(j/5))*.023,1.532,.026,.025,.009,ink)
 for(const j of [-1,1]){
  b(j*.343,1.479,1.502,.598,.52,.022,0x225569,0,0,-.21)
  b(j*.34,1.638,1.486,.586,.055,.023,0x41748a,0,0,-.21)
  b(j*.31,1.211,1.595,.504,.028,.025,ink,0,.12)
 }
 b(-.34,1.384,1.553,.26,.27,.034,0x80462e,0,0,-.21)
 b(-.34,1.525,1.53,.307,.087,.043,ink,0,0,-.21)
 b(-.34,1.401,1.572,.244,.045,.012,ink)
 b(-.34,1.238,1.598,.382,.087,.02,paint)
 b(0,.76,1.69,.84,.25,.08,ink)
 for(const h of [.69,.76,.83])b(0,h,1.742,.78,.02,.036,0x97adb5)
 b(0,.76,1.768,.114,.118,.046,white)
 for(const j of [-1,1]){
  b(0,.47,j*1.782,.484,.135,.034,j>0?white:gold)
  b(0,.47,j*1.804,.34,.044,.018,ink)
  b(j*.331,1.13,1.614,.435,.032,.031,ink,0,.18)
  b(j*.74,1.8,1.175,.23,.05,.095,ink)
  b(j*.866,1.57,1.175,.072,.46,.082,ink)
  b(j*.84,1.42,1.065,.13,.17,.035,0x7eaaba)
  b(j*.59,1.056,-1.69,.16,.11,.043,0xf89c2b)
  b(j*.76,.65,0,.024,.048,3.16,paint)
  b(j*.73,2.081,-.14,.08,.09,3.06,ink)
 }
 b(0,1.85,-1.69,.62,.081,.054,red)
 b(0,1.02,-1.69,1.12,.122,.044,paint)
 b(0,1.54,-1.69,.055,.64,.056,ink)
 b(0,.4,1.69,1.47,.16,.16,ink);b(0,.4,-1.7,1.47,.16,.16,ink)
 for(let j of [-1,1]){
  b(j*.567,.79,1.69,.29,.22,.09,0xffffbd)
  b(j*.74,.92,0,.055,.19,3.34,paint)
  b(j*.84,1.42,1.18,.18,.23,.18,ink)
  b(j*.55,.79,-1.7,.2,.32,.09,red)
  for(let k=-1;k<=1;k++){
   if(j===1&&k===0)continue
   b(j*.75,1.51,-.12+k*.96,.05,.73,.84,0x21516a)
   b(j*.78,1.8,-.12+k*.96,.031,.066,.79,0x528298)
   b(j*.786,1.22,-.06+k*.96,.054,.143,.54,[0xf6a52a,0x49aa8d,0xc54832][k+1])
   b(j*.785,1.41,-.06+k*.96,.045,.37,.3,0x734331)
   b(j*.795,1.62,-.06+k*.96,.045,.14,.35,ink)
  }
 }
 soften38(root,body38);contactPatch38(root,2.67,5.1)
 root.visible=false
 return {model:root,...busKit40(root,paint)}
}
function roadPose(r,s){
 const {x,z,dx,dz,len,radius}=r,half=len+pi*radius,dir=s<half?1:-1,d=s%half
 const angle=Math.max(0,(d-len)/radius)
 const u=(dir>0?0:len)+dir*(Math.min(d,len)+radius*sin(angle)),v=dir*radius*cos(angle)
 return [x+u*dx+v*dz,z+u*dz-v*dx,Math.atan2(dx,dz)-angle+(dir<0?pi:0)]
}
function planTraffic(a){
 for(const v of cityFleet){v.model.visible=v.compact.visible=false;if(v.passenger){
  v.passenger.root.visible=v.passenger.shade.visible=v.exit49.root.visible=v.exit49.shade.visible=false
  for(const pole of v.signs49)pole.visible=false
 }}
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
    trim42(van.model);trim42(compact)
    cityFleet.push(van)
   }
   const v=cityFleet[k],model=small||k%2?v.compact:v.model
   v.model.visible=v.compact.visible=false
   model.scale.setScalar(small?.58:model===v.compact?.84:.94)
   const s=(.29+i/count)*span%span,[px,pz,yaw]=roadPose(path,s)
   model.position.set(px,.064,pz);model.rotation.set(0,yaw,0,'YXZ')
   traffic.push({model,van43:model===v.model,brake43:false,blink43:0,pitch49:0,roll49:0,path,span,s,speed:0,cruise:small?2.14:3.1+.23*(k%3),x:px,z:pz,yaw,pause:0,stops:0,small})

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
 const reach=(v.small?1.6:2.36)+extra+v.speed*.67,width=(v.small?.84:1.12)+extra*.22
 // The entire oriented stopping rectangle fits in this circle.
 if(dx*dx+dz*dz>reach*reach+width*width+.00001)return false
 const a=sin(v.yaw),b=cos(v.yaw),lead=dx*a+dz*b
 return lead>0&&lead<reach&&Math.abs(dx*b-dz*a)<width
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
function muteStreet(){if(roadAudio&&ctx)gain47(roadAudio.bus,0,.065)}
function passingSound(v,range){
 if(!sound||!ambientVol||!ctx||!ambience47||!v||submerged||document.hidden||mode!=='play'||range>17)return muteStreet()
 if(!roadAudio){
  const bus=ctx.createGain(),src=ctx.createBufferSource(),pan=ctx.createStereoPanner?.()||ctx.createGain(),buf=ctx.createBuffer(1,24000,24000)
  bus.gain.value=0
  const data=buf.getChannelData(0)
  let hiss=0
  for(let i=0;i<data.length;i++){
   const t=i*2*pi/24000
   hiss=.88*hiss+(Math.random()-.5)*.22
   data[i]=.24*sin(73*t+.19*sin(5*t))+.115*sin(146*t)+.068*sin(219*t)+.72*hiss
  }
  src.loop=true;src.buffer=buf;src.connect(pan).connect(bus).connect(ambience47);src.start()
  roadAudio={src,bus,pan}
 }
 const {src,bus,pan}=roadAudio,t=ctx.currentTime
 if(roadAudio.at47!==undefined&&t-roadAudio.at47<.065&&roadAudio.bus.mix47>0)return
 roadAudio.at47=t
 src.playbackRate.setTargetAtTime(.71+.145*v.speed,t,.11)
 pan.pan?.setTargetAtTime(clamp(((v.x-game.x)*camera.matrixWorld.elements[0]+(v.z-game.z)*camera.matrixWorld.elements[2])/7,-.94,.94),t,.11)
 gain47(bus,(1-range/17)**2*(.057+.019*v.speed),.1)
}
function streetCycle(dt){
 let nearestCar,range=Infinity
 for(let v of traffic){
  const {path,span}=v,half=span*.5,phase=v.s%half
  const bend=path.len-phase
  const bus=v.bus40
  const left=bus?((bus.next.s-v.s+span)%span||span):Infinity
  const desired=speed43(v,phase,left),previousSpeed=v.speed
  v.pause=Math.max(0,v.pause-dt)
  const rain=storm38.value
  v.speed+=clamp(desired-v.speed,-dt*7.8,dt*(2.48-.55*rain))
  // Bound the step by the real free space, including when a queue forms on a bend.
  for(const other of traffic){
   if(other.path!==path||other===v)continue
   const room=(other.s-v.s+span)%span-(v.small?2.42:3.93)
   if(dt>0&&v.speed*dt>room)v.speed=Math.max(0,room/dt)
  }
  const prev=v.s
  if(bus&&!bus.boarding&&dt>0&&left<=dt*v.speed+.002){
   v.s=bus.next.s;v.speed=0;bus.boarding=.001
  }else v.s=(v.s+dt*v.speed)%span
  if(prev<half&&v.s>=half||prev>v.s){v.stops++;v.pause=1.4+(v.stops%3)*.45}
  ;[v.x,v.z,v.yaw]=roadPose(path,v.s)
  const ease=-Math.expm1(-dt*7)
  const decel=dt>0?(previousSpeed-v.speed)/dt:0
  v.pitch49+=(clamp(decel*.005,-.014,.029)-v.pitch49)*ease
  v.roll49+=((bend<.28?-.018*v.speed:0)-v.roll49)*ease
  v.model.position.set(v.x,.07+.008*sin(v.s*6)*Math.min(1,v.speed),v.z)
  v.model.rotation.set(v.pitch49,v.yaw,v.roll49,'YXZ')
  v.brake43=desired===0||v.speed<previousSpeed-.003
  const blink=game.seconds%1<.49
  v.blink43=blink?(bus?.boarding||left<2.8?2:bend<2.45?-1:0):0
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
 if(w.friend80===undefined)w.friend80=streetNames18.indexOf(w.name)
 const working=job===shift
 // Familiar neighbours wait briefly at the end of a route, away from traffic.
 if(w.schedule80!==shift){
  w.schedule80=shift
  w.parcel80=shift===1&&job%2===1||shift===0&&job===0
  w.home80=shift===3&&job!==3
 }
 const pace=([1.02,1.31,.81,1.12][shift]+.05*(i%4))*(1+.26*Math.max(0,storm38.value-.37))
 if(mode==='play'&&dt){
  if(yield42(w,len,dt))return w
  const [x,z,dx,dz]=w.lane
  if(queue49(x+dx*w.d/len,z+dz*w.d/len,w.dir*dx,w.dir*dz)){
   w.rest=Math.max(w.rest,.28);return w
  }
  w.rest=Math.max(0,w.rest-dt)
  if(!w.rest){
   w.d=clamp(w.d+dt*w.dir*pace,0,len)
   if(w.d===0||w.d===len){
    w.dir*=-1
    w.rest=storm38.value>.37?.55+.12*(i%4):working?1.12:shift===2?6+i%6:shift===3&&w.d===0?9+i%5:2.14+.34*(i%5)
    if(storm38.value<=.37){
     if(w.parcel80&&w.d===len)w.rest+=1.6
     if(w.home80&&w.d===0)w.rest+=3
     if(w.friend80>=0&&bond80(w.friend80)>=2)w.rest+=1.5
    }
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
 return panel(w.name+' · '+shiftText(),speech((w.met48?L('Que bom ver-te outra vez! ','Good to see you again! '):'')+(storm38.value>.37?L('Vou apressar o passo antes que a chuva aperte.','I’ll hurry before the rain gets heavier.'):words[shiftNow()]))+
 colleague80(p)+invitations70(p)+(w.met48?'':btn('rua-hello48',L('Cumprimentar','Say hello'),'full'))+'<p class="mini">'+(hasPrint()?L('Já tens o nosso postal!','You have our postcard!'):hallName()+' · '+quarters[a][2])+'</p>'+row(closeCard(),btn('hall-local',L('Mostrar no mapa','Show on map'),'gold')),'dialog')
}
