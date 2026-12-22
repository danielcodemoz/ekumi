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
   // Keep the whole conversation clear of parked cars, including the second speaker.
   if(fleetArea===a&&roadside.some(v=>v?.visible&&Math.hypot(q.x-v.position.x,q.z-v.position.z)<(seller?2.06:2.88)))continue
   for(const side of seller?[0]:[-1,1]){
    const px=q.x+side*.81*q.dx/q.length,pz=q.z+side*.81*q.dz/q.length
    const index=corners40.length,p=townActor40(index)
    if(seller&&!p.tray40)p.tray40=tray42(p.body)
    if(p.tray40)p.tray40.visible=seller
    p.day={name:streetNames18[(a*5+index+13)%24]}
    p.corner40=seller?'stall':'talk'
    const yaw=seller?Math.atan2(x-px,z-pz):Math.atan2(-side*q.dx,-side*q.dz)
    p.root.position.set(px,0,pz);p.root.rotation.y=yaw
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
   p.head.rotation.x=.06*sin(clock*5.1)
   p.arms[0].rotation.x=-.38;p.elbows[0].rotation.x=-.88
   p.arms[1].rotation.z=.39+.14*sin(clock*4.1);p.elbows[1].rotation.x=-1.22-.37*sin(clock*5.3)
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
  p.root.visible=p.shade.visible=d<(quality?12:9)&&d>(riding?1.55:.7)&&!coversPlayer(x,z)&&!roadside.some(v=>v?.visible&&Math.hypot(x-v.position.x,z-v.position.z)<1.44)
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
   p.arms[1].rotation.x=-.87;p.elbows[1].rotation.x=-1.38;p.arms[1].rotation.z=.78+.21*sin(t*7)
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
 for(const v of traffic)if(v.bus40?.boarding&&v.bus40.p.root.visible)offer(v.bus40.p,L('Dá licença, vou subir!','Excuse me, getting on!'),5)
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
function busRoute40(v,van,id,a){
 const {path,span}=v
 const {door,opening}=van
 door.position.z=-.15;opening.visible=false
 if(!van.passenger){
  van.passenger=avatar({skin:(id+3)%6,hair:id%4,shirt:id%4,model:0,outfit:id%4+1},'visitor')
  van.passenger.root.scale.setScalar(.8)
 }
 const p=van.passenger
 p.shade.visible=p.root.visible=false
 const stops=[]
 for(const leg of [0,1]){
  for(const portion of [.64,.5,.3,.8]){
   const s=span*.5*leg+path.len*portion,[x,z,yaw]=roadPose(path,s)
   const px=x+cos(yaw)*1.83-sin(yaw)*.14,pz=z-sin(yaw)*1.83-cos(yaw)*.14
   if(!free(px,pz)||seaAt(a,px,pz)||corners40.some(q=>Math.hypot(q.x-px,q.z-pz)<.87))continue
   stops.push({s,x:px,z:pz,yaw});break
  }
 }
 if(!stops.length)return
 v.bus40={door,opening,p,stops,boarding:0,next:stops.find(q=>q.s>v.s)||stops[0],count:0}
}
function service40(v,dt){
 const b=v.bus40
 if(!b)return
 const {p,door,opening,next}=b
 p.shade.visible=p.root.visible=false
 const dist=(next.s-v.s+v.span)%v.span
 const d=Math.hypot(game.x-next.x,game.z-next.z)
 let x=next.x,z=next.z,y=0,walk=0
 if(b.boarding){
  const t=b.boarding
  const progress=clamp((t-.51)/1.54,0,1)
  const slide=clamp(Math.min(t,2.96-t)/.47,0,1)
  door.position.z=-.15-slide*1.01;opening.visible=slide>0
  x-=cos(next.yaw)*1.19*progress;z+=sin(next.yaw)*1.19*progress
  y=.44*clamp((t-1.19)/.63,0,1)
  walk=sin(progress*pi)
  b.boarding+=dt
  if(b.boarding>=2.96){
   door.position.z=-.15;opening.visible=false;b.boarding=0;b.count++
   b.next=b.stops[(b.stops.indexOf(next)+1)%b.stops.length]
   return
  }
  if(progress>=1)return
 }else if(dist>11.5||dist<.03)return
 if(d>(quality?17:11)||d<.82||coversPlayer(x,z)||submerged)return
 p.root.position.set(x,y,z);p.root.rotation.y=next.yaw-pi/2
 p.root.visible=true
 p.pose(game.seconds*8,walk,0,0,game.seconds,b.boarding?7:0)
 if(b.boarding){p.body.rotation.x+=walk*.25;p.arms[1].rotation.x=-1.04*walk}
 else if(dist<6){p.arms[1].rotation.x=-1.2;p.elbows[1].rotation.x=-1.22;p.arms[1].rotation.z=.68+.18*sin(game.seconds*6)}
 groundShadow(p)
 if(y>.22)p.shade.visible=p.spot.visible=false
 else p.spot.visible=true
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
  if(!this.parent?.visible||!this.visible||this.userData.hold46)return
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
