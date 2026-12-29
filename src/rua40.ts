// Street scenes use the same clock and the same passable lanes as the pedestrians.
// A small cast is reused when changing towns. None of this transient state is saved.
const cast40=[],corners40=[],bubblePoint40=new T.Vector3()
let bubble40,spoken40,speech40,cool40=0,notice40=null
function townActor40(i){
 if(!cast40[i]){
  const p=avatar({skin:(i*3+2)%5,hair:(i+1)%4,shirt:(i+2)%4,model:i%3===1?0:1,outfit:(i%4)+1},'visitor')
  p.root.visible=p.shade.visible=false
  p.root.scale.setScalar(.86+.045*(i%3))
  cast40[i]=p
 }
 return cast40[i]
}
function placeCorners40(a){
 reset48();corners40.length=0;lead42=null;notice40=null;cool40=0
 for(const p of cast40)p.root.visible=p.shade.visible=false
 if(mode==='create'||!ways.length)return
 const [cx,cz]=centre(a)
 const targets=a===0?[[0,13]]:a===1?[[-46,11]]:[[cx,cz+(a===2?10:13)],districtCentre()]
 for(const [x,z] of targets){
  const lanes=ways.map(([u,v,dx,dz])=>({x:u+dx*.5,z:v+dz*.5,dx,dz,length:Math.hypot(dx,dz)}))
  const score=q=>Math.hypot(q.x-x,q.z-z)
  lanes.sort((a,b)=>score(a)-score(b))
  const used=[]
  for(const q of lanes){
   if(score(q)>15||used.some(p=>Math.hypot(p.x-q.x,p.z-q.z)<3.4)||corners40.some(p=>Math.hypot(p.x-q.x,p.z-q.z)<2.7))continue
   const seller=used.length===1
   if(cornerOnRoad43(q,seller))continue
   if((seller?[0]:[-1,1]).some(side=>{
    const px=q.x+side*.81*q.dx/q.length,pz=q.z+side*.81*q.dz/q.length
    return sweep101(px,pz,seller?.5:.4)||playerHit101(px,pz,.5)||!free(px,pz)||people.some(p=>Math.hypot(p.root.position.x-px,p.root.position.z-pz)<.81)
   }))continue
   // Keep the whole conversation clear of parked cars, including the second speaker.
   if(fleetArea===a&&roadside.some(v=>v?.visible&&Math.hypot(q.x-v.position.x,q.z-v.position.z)<(seller?2.06:2.88)))continue
   for(const side of seller?[0]:[-1,1]){
    // Keep the fruit stand on the pavement, clear of the boarding lane.
    const macuti=a===16&&seller&&q.x>2&&q.x<3&&q.z>87&&q.z<89
    const px=macuti?3.53:q.x+side*.81*q.dx/q.length,pz=macuti?90.14:q.z+side*.81*q.dz/q.length
    const index=corners40.length,p=townActor40(index)
    if(seller&&!p.tray40)p.tray40=tray42(p.body)
    if(p.tray40)p.tray40.visible=seller
    p.day={name:seller?['Amélia','Berta','Chiedza','Lúcia','Rosa'][a%5]:streetNames18[(a*5+index+13)%24]}
    p.corner40=seller?'stall':'talk'
    const yaw=seller?Math.atan2(x-px,z-pz):Math.atan2(-side*q.dx,-side*q.dz)
    p.root.position.set(px,0,pz);p.root.rotation.y=macuti?.08:yaw
    corners40.push({x:px,z:pz,p,side,yaw,seller,offset:index-index%3})
   }
   used.push(q)
   if(used.length===2)break
  }
 }
}
function exchange40(turn,offset=0){
 const g=game
 if(storm38.value>.37)return turn?L('Debaixo do toldo. Anda!','Under the awning. Come on!'):L('Onde é que nos abrigamos?','Where can we shelter?')
 if(g.free37&&Math.floor(g.seconds/14)%3===1)return turn?L('Sim, guardaram um lugar.','Yes, they saved a seat.'):L('Ainda há regresso gratuito?','Is there still a free trip back?')
 const j=(g.area+shiftNow()+Math.floor((g.seconds+offset)/14))%5
 return [
  [L('Já passou o chapa?','Has the minibus gone?'),L('Ainda não. Vamos juntos?','Not yet. Shall we go together?')],
  [L('Essa capulana é nova?','Is that a new capulana?'),L('É da minha mãe. Gostas?','It was my mother’s. Like it?')],
  [L('Ouviste a Rádio Maré?','Did you hear Radio Maré?'),L('Ouvi! Até a Bina falou.','Yes! Even Bina spoke.')],
  [L('Há matapa hoje?','Is there matapa today?'),L('Há. Deixei-te um prato.','Yes. I saved you a plate.')],
  [L('Vais ao mercado?','Going to the market?'),L('Vou buscar coco para o caril.','I need coconut for the curry.')]
 ][j][+turn]
}
function pitch40(){
 return [L('Manga doce! Vem provar!','Sweet mangoes! Try one!'),L('Banana madura, mana!','Ripe bananas, right here!'),L('Olha a laranja fresquinha!','Fresh oranges!'),L('Últimas mangas do dia!','Last mangoes of the day!')][shiftNow()]
}
function chat40(p){
 const message=message48(p)
 if(message)return message
 const selling=p.corner40==='stall'
 const words=known42(selling?0:1)?localLine42(selling,true,0,1):selling?pitch40()+' '+L('Dás-me uma mão com esta encomenda?','Could you help with this order?'):exchange40(false)+' '+exchange40(true)
  return panel(p.day.name+' · '+region(),speech(words)+invite42(selling?0:1)+row(closeCard(),btn('shop-open',L('Lojas','Shops'))),'dialog')
}
// Only an installed, offline voice in the selected language may read a line.
function say40(text,volume=.56,street=false){
 volume*=street?ambientVol:effectsVol
 if(!volume)return false
 const synth=window.speechSynthesis
 if(!synth||!sound||document.hidden||!window.SpeechSynthesisUtterance)return false
 const voice=synth.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith(en?'en':'pt'))
 if(!voice)return false
 stopVoice40()
 const u=new window.SpeechSynthesisUtterance(text)
 u.voice=voice;u.lang=voice.lang;u.volume=volume;u.rate=.98
 u.onend=u.onerror=()=>{if(speech40===u)speech40=null}
 speech40=u;synth.speak(u);return true
}
function stopVoice40(){
 if(speech40){speech40=null;window.speechSynthesis?.cancel()}
}
function hideLife40(){
 if(bubble40)bubble40.hidden=true
 stopVoice40();spoken40=null
}
function react40(p,kind){
 if(!p)return
 const {x,z}=p.root.position
 notice40={p,kind,x,z,end:game.seconds+3.4}
 cool40=game.seconds+8
}
function feeling40(kind){
 if(kind===6)return storm38.value>.37?L('Olá! Cuidado com as poças!','Hello! Mind the puddles!'):shiftNow()===3?L('Boa noite! Até já!','Good evening! See you soon!'):L('Olá! Tudo bem?','Hello! How are you?')
 if(kind===7)return L('Já voltaste! Como correu?','Back already! How did it go?')
 return [L('Devagar, há gente aqui!','Slow down! People are walking!'),L('Obrigado pela ajuda!','Thanks for helping!'),L('Afasta-te, por favor!','Please step back!'),L('Tens um minuto?','Got a minute?'),L('Bom dia, vizinho!','Hello, neighbour!'),L('Hoje prefiro ficar aqui.','I’d rather stay here today.')][kind]
}
function gesture40(p,t,kind,dt){
 const dx=game.x-p.root.position.x,dz=game.z-p.root.position.z
 p.root.rotation.y=faceSmooth(p.root.rotation.y,Math.atan2(dx,dz),1-Math.exp(-9*dt))
 const wary=kind===0||kind===2||kind===5
 p.express(t,wary?4:1,true)
 if(kind===6||kind===7){
  answer95(p,wave95(true))
  return
 }
 p.head.rotation.x=.08*sin(t*5)
 if(wary){
  p.body.rotation.x=-.19
  p.arms[1].rotation.x=-1.36;p.elbows[1].rotation.x=-.36
 }else{
  p.arms[1].rotation.x=-.87;p.elbows[1].rotation.x=-1.56
  p.arms[1].rotation.z=.77+.26*sin(t*8)
 }
}
function streetLife40(dt){
 const g=game,t=g.seconds
 // Keep the resident available until the player has finished the conversation.
 if(mode==='quick'||mode==='conduct'||mode==='streetChat'||mode==='round42'){
  if(mode==='streetChat'&&speaker?.corner40){
   const p=speaker,clock=performance.now()*.001
   const dx=g.x-p.root.position.x,dz=g.z-p.root.position.z
   p.root.rotation.y=faceSmooth(p.root.rotation.y,Math.atan2(dx,dz),-Math.expm1(-dt*6))
   p.pose(0,0,0,0,clock,7,true)
   // Listen between phrases. Short nods, a single open palm, then rest.
   const phase=(clock+.53*Math.abs(p.root.position.x))%4.8
   const nod=ease95(phase/.32)*ease95((.82-phase)/.5)
   const phrase=ease95((phase-.4)/.55)*ease95((2.75-phase)/.85)
   p.head.rotation.x+=.099*nod+.019*sin(clock*2.8)
   p.head.rotation.y*=.35
   p.head.rotation.z+=.045*phrase
   p.body.rotation.y+=.068*phrase
   p.arms[0].rotation.x=-.38;p.elbows[0].rotation.x=-.88
   p.arms[1].rotation.z=.17+.37*phrase
   p.arms[1].rotation.x=-.25-.34*phrase
   p.elbows[1].rotation.x=-.45-phrase*(.91+.12*sin(clock*4.3))
  }
  return
 }
 const playing=mode==='play'&&!building&&!submerged&&!swimming()
 if(encore48&&(t<encore48.start||t-encore48.start>5.12))encore48=null
 if(!playing){
  for(const q of corners40)q.p.root.visible=q.p.shade.visible=false
  if(bubble40)bubble40.hidden=true
  return
 }
 let best=null,weight=-1
 function offer(p,words,priority,voice=false){
  const v=p.root.position
  bubblePoint40.set(v.x,v.y+2.54,v.z).project(camera)
  const {x,y,z}=bubblePoint40
  if(z<0||z>1||Math.abs(x)>.98||y>.94||y<-.63)return
  const score=priority-.1*Math.hypot(g.x-v.x,g.z-v.z)
  if(score>weight){best={p,words,x,y,voice};weight=score}
 }
 const score=trustScore()
 for(const q of corners40){
  const {x,z,p,side,seller,yaw,offset}=q,d=Math.hypot(g.x-x,g.z-z)
  p.root.visible=p.shade.visible=d<(quality?12:9)&&d>.52&&!coversPlayer(x,z)&&!roadside.some(v=>v?.visible&&Math.hypot(x-v.position.x,z-v.position.z)<1.44)
  if(!p.root.visible)continue
  const phase=(t+offset)%14
  const talking=seller?phase>=7&&phase<10.5:side<0?phase<3.2:phase>=3.45&&phase<6.65
  const start=seller?7:side<0?0:3.45,end=seller?10.5:side<0?3.2:6.65
  const accent=clamp(Math.min(phase-start,end-phase)*4,0,1)
  const familiar=known42(seller?0:1)&&d<4.4
  const look=seller||d<1.8||familiar
  p.root.rotation.y=faceSmooth(p.root.rotation.y,look?Math.atan2(g.x-x,g.z-z):yaw,1-Math.exp(-dt*6))
  p.pose(0,0,0,0,t+offset+side,score<35?4:talking?1:7,talking)
  if(seller){
   for(let j=0;j<2;j++){p.arms[j].rotation.x=-.35;p.elbows[j].rotation.x=-.89}
   p.arms[1].rotation.x-=.61*accent;p.elbows[1].rotation.x-=.73*accent
   p.arms[1].rotation.z+=accent*(.6+.15*sin(t*7))
  }else{
   const listen=side<0?phase-3.45:phase
   const nod=listen>0&&listen<3.2?Math.max(0,sin(listen*3.1))**4:0
   p.head.rotation.x=.044*sin(4*t)*accent+.13*nod+.024*sin(2*t)
   p.elbows[0].rotation.x=-.15-accent*(.83+.31*sin(5*t))
   p.arms[0].rotation.z=-.12-.25*accent
   p.head.rotation.z+=side*.058*nod
  }
  if(familiar&&!seller&&phase>10.7&&phase<12.8){
   const lift=ease95((phase-10.7)/.41)*ease95((12.8-phase)/.53)
   p.arms[1].rotation.x+=(-.87-p.arms[1].rotation.x)*lift
   p.elbows[1].rotation.x+=(-1.38-p.elbows[1].rotation.x)*lift
   p.arms[1].rotation.z+=(.78+.21*sin(t*7)-p.arms[1].rotation.z)*lift
  }
  if(encore48?.q===q)perform48(q,t,d,offer)
  else if(talking&&d<10)offer(p,localLine42(seller,side>0,offset,d),seller?3:2,seller&&d<7)
  groundShadow(p)
 }
 if(notice40&&notice40.end<t)notice40=null
 if(!notice40&&t>cool40){
  let close,dist=4.7
  for(const list of [cast40,cityPeople,people])for(const p of list){
   if(!p.root.visible)continue
   const {x,z}=p.root.position,dx=x-g.x,dz=z-g.z,d=Math.hypot(dx,dz)
   const danger=riding&&Math.abs(throttle)>3.1&&(dx*sin(g.yaw)-dz*cos(g.yaw))*throttle>0
   if(d<dist&&(danger||!riding&&d<2.5&&walkMix<.38&&score!==50)){close=p;dist=d}
  }
  if(close)react40(close,riding?0:score>=70?4:score<35?5:3)
 }
 if(notice40){
  const {p,kind}=notice40
  if(p.root.visible&&Math.hypot(p.root.position.x-g.x,p.root.position.z-g.z)<7){
   if(kind>=6&&p.package?.visible)p.head.rotation.x=.17*sin(t*5)
   else gesture40(p,t,kind,dt)
   offer(p,feeling40(kind),9)
  }
 }
 for(const v of traffic){
  const b=v.bus40
  if(!b)continue
  if(b.out.root.visible&&b.depart?.time<1.15)offer(b.out,L('Fico aqui, obrigado!','Here is fine, thanks!'),6)
  else if(b.p.root.visible&&b.boarding>.8)offer(b.p,L('Dá licença, vou subir!','Excuse me, getting on!'),5)
  else if(b.p.root.visible&&!b.boarding&&(b.next.s-v.s+v.span)%v.span<6&&v.speed>.25)
   offer(b.p,L('Chapa! Aqui!','Minibus! Over here!'),4)
 }
 if(!best||!document.body.appendChild){if(bubble40)bubble40.hidden=true;return}
 if(!bubble40){
  bubble40=document.createElement('div')
  bubble40.style.cssText='position:fixed;z-index:1;pointer-events:none;transform:translate(-50%,-100%);border-radius:12px 12px 12px 3px;box-shadow:0 3px 10px #001b3280;max-width:min(230px,58vw);width:max-content;text-align:center;line-height:1.28;font-size:clamp(12px,1vw,16px);font-weight:700;padding:.53em .82em;color:#123638'
  document.body.appendChild(bubble40)
 }
 const pad=Math.min(122,innerWidth*.31)
 bubble40.hidden=false
 bubble40.style.left=clamp((best.x+1)*.5*innerWidth,pad,innerWidth-pad)+'px'
 bubble40.style.top=Math.max(72,(1-best.y)*.5*innerHeight)+'px'
 if(bubble40.textContent!==best.words)bubble40.textContent=best.words
 bubble40.style.background=best.p.corner40==='stall'?'#ffce63':'#fff7db'
 if(best.voice&&t>(spoken40?.until??-1)){
  spoken40={until:t+17};say40(best.words,.36,true)
 }
}

// Boarding is staged on a straight section, on the kerb side of the left-hand lane.
function busKit40(root,paint){
 const opening=group(root,.825,0,-.15)
 b(0,1.194,0,.046,1.68,.87,0x132630)
 b(.094,.328,0,.28,.095,.92,0x37383d)
 b(.226,.351,0,.045,.065,.91,gold)
 b(.036,1.1,.403,.064,1.52,.06,gold)
 flush(opening,mat,false);opening.visible=false
 const door=group(root,.868,0,-.15)
 b(0,1.19,0,.074,1.68,.954,white)
 b(.047,1.525,0,.045,.688,.81,0x21516a)
 b(.05,.921,0,.042,.192,.95,paint)
 b(.08,1.104,.32,.046,.08,.151,0x182337)
 flush(door,mat,false)
 return {opening,door}
}
// The pole and both actors are pooled by fleet slot. The sign faces the road.
function stop49(){
 const pole=group(),navy=0x11334b,blue=0x04798b
 b(0,1.16,0,.066,2.32,.066,navy)
 b(0,.15,0,.19,.3,.19,0x566764)
 b(0,1.65,0,.079,.26,.079,gold)
 b(0,2.45,0,.82,.94,.104,white)
 b(0,2.45,0,.76,.88,.115,blue)
 for(const side of [-1,1]){
  b(0,2.49,side*.062,.51,.5,.026,white)
  b(0,2.55,side*.081,.42,.21,.022,navy)
  b(0,2.716,side*.08,.24,.039,.024,gold)
  for(const j of [-1,1]){
   b(j*.16,2.335,side*.08,.09,.068,.02,blue)
   b(j*.164,2.211,side*.074,.09,.088,.021,white)
  }
 }
 soften38(pole,soft38);pole.visible=false
 return pole
}
function busRoute40(v,van,id,a){
 const {path,span}=v,{door,opening}=van
 door.position.z=-.15;opening.visible=false
 if(!van.passenger){
  van.passenger=avatar({skin:(id+3)%6,hair:id%4,shirt:id%4,model:0,outfit:id%4+1},'visitor')
  van.passenger.root.scale.setScalar(.86)
  van.exit49=avatar({skin:id%5,hair:2,shirt:3,model:1,outfit:3},'visitor')
  van.exit49.root.scale.setScalar(.89)
  van.signs49=[stop49(),stop49()]
 }
 const p=van.passenger,out=van.exit49
 p.shade.visible=p.root.visible=out.shade.visible=out.root.visible=false
 p.contact101=out.contact101=null
 const stops=[]
 const shared=traffic.find(u=>u!==v&&u.path===path&&u.bus40)?.bus40
 for(const leg of [0,1]){
  let best=null
  for(const portion of [.64,.5,.3,.8,.42,.22]){
   const s=span*.5*leg+path.len*portion,[x,z,yaw]=roadPose(path,s)
   const ax=cos(yaw),az=-sin(yaw),fx=-az,fz=ax
   const px=x+ax*1.88-fx*.14,pz=z+az*1.88-fz*.14
   const clear=(u,w)=>free(u,w)&&!seaAt(a,u,w)&&!corners40.some(q=>Math.hypot(q.x-u,q.z-w)<.93)&&!people.some(p=>Math.hypot(p.root.position.x-u,p.root.position.z-w)<.9)
   if(!clear(px,pz))continue
   const side=clear(px-fx*.92,pz-fz*.92)?1:clear(px+fx*.92,pz+fz*.92)?-1:0
   let run=0
   if(side)for(let j=1;j<=12;j++){
    if(!clear(px+fx*side*j*.35,pz+fz*side*j*.35))break
    run=j*.35
   }
   const length=run>=1.4?run:0
   const space=length+(clear(px+ax*.37-fx*1.37*(side||1),pz+az*.37-fz*1.37*(side||1))?1:0)
   if(best&&best.space>=space)continue
   best={s,x:px,z:pz,yaw,ax,az,fx,fz,side,run:length,leg,space}
   if(space>4.8)break
  }
  if(!best)continue
  const q=best
  if(!shared){
   const pole=van.signs49[leg],k=q.side||1
   const dx=q.ax*.37-q.fx*1.37*k,dz=q.az*.37-q.fz*1.37*k
   pole.position.set(q.x+dx,0,q.z+dz);pole.rotation.y=q.yaw-pi/2
   if(free(q.x+dx,q.z+dz)&&!seaAt(a,q.x+dx,q.z+dz))q.pole=pole
  }
  stops.push(q)
 }
 if(!stops.length)return
 v.bus40={door,opening,p,out,stops,boarding:0,next:stops.find(q=>q.s>v.s)||stops[0],count:0,
  depart:null,signalled:false,release:0}
}
// A walker pauses before the step. If already on the kerb, let them walk away.
function queue49(x,z,dx=0,dz=0){
 for(const v of traffic){
  const bus=v.bus40
  if(!bus)continue
  for(let i=0;i<2;i++){
   const p=i?bus.out:bus.p
   if(!p.root.visible)continue
   const rx=p.root.position.x-x,rz=p.root.position.z-z
   if(dx||dz){
    if(rx*dx+rz*dz>0&&rx*rx+rz*rz<1.12)return true
   }else if(rx*rx+rz*rz<.49)return true
  }
 }
 return false
}
function person49(p,x,y,z,yaw,step,mix,pose){
 if(playerHit101(x,z))return false
 p.contact101={x,z}
 if(submerged||coversPlayer(x,z))return false
 const dx=game.x-x,dz=game.z-z,d=dx*dx+dz*dz
 if(d<.63||d>(quality?361:144))return false
 p.root.position.set(x,y,z);p.root.rotation.y=yaw;p.root.visible=true
 p.pose(step,mix,0,0,game.seconds,pose)
 groundShadow(p)
 if(y>.19)p.shade.visible=false
 p.spot.visible=y<=.19
 return true
}
function leave49(b,dt){
 const r=b.depart
 if(!r)return
 const q=r.q,t=r.time
 r.time+=dt
 const u=clamp(t/.78,0,1),lateral=(1-u)*1.18
 const along=Math.max(0,t-.67)*1.43
 if(along>=q.run){b.depart=null;return}
 const x=q.x-q.ax*lateral+q.fx*q.side*along,z=q.z-q.az*lateral+q.fz*q.side*along
 const y=.46*(1-T.MathUtils.smoothstep(t,.06,.62))
 const turn=T.MathUtils.smoothstep(t,.48,.96)
 const p=b.out
 if(person49(p,x,y,z,q.yaw+pi/2-turn*q.side*pi/2,(u*1.18+along)*3.9,1,1)){
  p.body.rotation.x+=.18*(1-u)
  p.arms[0].rotation.x-=.85*(1-u)
 }
}
function service40(v,dt){
 const b=v.bus40
 if(!b)return
 const {p,out,door,opening,next:q}=b
 p.shade.visible=p.root.visible=out.shade.visible=out.root.visible=false
 p.contact101=out.contact101=null
 for(const stop of b.stops)if(stop.pole){
  const pos=stop.pole.position
  stop.pole.visible=!submerged&&(game.x-pos.x)**2+(game.z-pos.z)**2<(quality?1225:441)&&!coversPlayer(pos.x,pos.z)
 }
 const dist=(q.s-v.s+v.span)%v.span
 const t=b.boarding,unload=q.run>0&&quality!==0
 if(t&&t<.42){b.unload=unload;b.signalled=false}
 if(t>=.42&&!b.signalled){
  b.signalled=true
  if(b.unload)b.depart={q,time:t-.42}
 }
 if(b.depart)leave49(b,dt)
 // Wait behind the doorway until the alighting passenger is clear.
 let progress=0
 if(t){
  const slide=T.MathUtils.smoothstep(Math.min(t,2.96-t),0,.45)
  door.position.z=-.15-slide*1.01;opening.visible=slide>0
  progress=T.MathUtils.smoothstep(t,b.unload?1.09:.54,2.46)
  b.boarding+=dt
  if(b.boarding>=2.96){
   door.position.z=-.15;opening.visible=false;b.boarding=0;b.count++
   b.release=1.2
   b.next=b.stops[(b.stops.indexOf(q)+1)%b.stops.length]
   return
  }
  if(progress>=1)return
 }else{
  b.release=Math.max(0,b.release-dt)
  if(b.release>0||dist>Math.min(v.span*.78,quality?25:14)||dist<.03)return
  // When two buses use the same stop only the leading bus owns the queue.
  for(const u of traffic){
   if(u===v||u.path!==v.path||!u.bus40||u.bus40.next.s!==q.s)continue
   if(u.bus40.boarding||(q.s-u.s+v.span)%v.span<dist)return
  }
 }
 const offset=.89*q.side*(1-T.MathUtils.smoothstep(progress,0,.55))
 const slideIn=1.22*T.MathUtils.smoothstep(progress,.19,1)
 const x=q.x-q.fx*offset-q.ax*slideIn,z=q.z-q.fz*offset-q.az*slideIn
 const y=.45*T.MathUtils.smoothstep(progress,.38,.85)
 const walk=Math.min(1,sin(progress*pi)*2)
 const yaw=q.yaw-pi/2+(q.side>0?.7:q.side<0?-.7:0)*(1-progress)
 if(!person49(p,x,y,z,yaw,progress*7,walk,t?7:0))return
 if(t){p.body.rotation.x+=walk*.21;p.arms[1].rotation.x=-1.04*walk}
 else if(dist<8){p.arms[1].rotation.x=-1.2;p.elbows[1].rotation.x=-1.22;p.arms[1].rotation.z=.68+.18*sin(game.seconds*6)}
 else{p.head.rotation.y=.27*sin(game.seconds*1.2);p.elbows[0].rotation.x=-.62}
}
// Street actors share the same bevelled limb profile. Pack the animated
// joints into one draw per actor while leaving the face and fabric intact.
function batchLimbs40(body,arms,legs){
 const sources=[]
 let count=0
 for(const limb of [arms[0],arms[1],legs[0],legs[1]])limb.traverse(o=>{
  if(o.isInstancedMesh&&o.geometry===soft38&&o.material===mat){
   sources.push(o);count+=o.count;o.visible=false
  }
 })
 if(!count)return
 const batch=new T.InstancedMesh(soft38,mat,count)
 batch.receiveShadow=true
 batch.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),1.72)
 batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const inverse=new T.Matrix4(),joint=new T.Matrix4(),part=new T.Matrix4()
 let k=0
 for(const o of sources)for(let j=0;j<o.count;j++){
  o.getColorAt(j,color);batch.setColorAt(k++,color)
 }
 body.add(batch)
 const update=body.updateMatrixWorld
 body.updateMatrixWorld=function(force){
  update.call(this,force)
  if(this.userData.styled50||!this.parent?.visible||!this.visible||this.userData.hold46)return
  inverse.copy(this.matrixWorld).invert()
  let index=0
  for(const o of sources){
   joint.multiplyMatrices(inverse,o.matrixWorld)
   for(let j=0;j<o.count;j++){
    o.getMatrixAt(j,part);part.premultiply(joint)
    batch.setMatrixAt(index++,part)
   }
  }
  batch.instanceMatrix.needsUpdate=true
 }
}
