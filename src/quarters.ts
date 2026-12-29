// Local coordinates: v follows the road away from the terminal, u is its cross street.
// The road, building footprints, walking limits and the map share the same transform.
const streetShell=group(),streetWalls=[],streetMap=[],entrances=[],streetWords=[]
const riverPlace=a=>a===11||a===13
function districtName(){
 return [null,null,L('Rua do cais','Pier Lane'),L('Feira','Fair'),L('Baixa','Downtown'),L('Alfândega','Customs'),L('Marginal','Waterfront'),L('Feira','Fair'),L('Rua da gare','Station Row'),L('Jardim','Gardens'),L('Casa do chá','Tea House'),L('Mercado','Market'),L('Avenida','Avenue'),L('Centro','Centre'),L('Praça','Square'),L('Largo','Square'),L('Baixa','Downtown'),L('Bairro da Praia','Beach Quarter'),L('Rua das Arcadas','Arcade Street'),L('Bairro do Cais','Pier Quarter'),L('Zona Alta','Upper Town'),L('Bairro da Estação','Station Quarter'),L('Pátio das Oficinas','Workshop Yard'),L('Baixa de Maputo','Downtown Maputo')][game.area]
}
function inQuarter(a,x,z){
 if(a<2)return false
 const [cx,cz]=centre(a)
 if(riverPlace(a))return Math.abs(x)<21.3&&z>=36&&z<=66.9||Math.abs(x)<14.8&&z>66.8&&z<=67.2
 const edge=a===2?9.8:17.9
 return x-cx>=14.53&&x-cx<35.5&&z-cz>=((a===5||a===6||a>=17)?-5:-14.45)&&z-cz<=edge
}
function districtCentre(){
 const [x,z]=centre(game.area)
 return riverPlace(game.area)?[0,51]:[x+25,z+streetAxis(game.area)]
}
function streetAxis(a){return a===2?1:a===15?2:a===14?3:a===5||a===6||a>=17?6:5}
function streetBlocked(x,z){
 return streetWalls.some(o=>Math.abs(x-o[0])<o[2]*.5+.26&&Math.abs(z-o[1])<o[3]*.5+.26)
}
function streetDoor(near=nearest()){
 if(riding||building||swimming())return -1
 if(near===hallIndex()||near>=0&&near<6)return -1
 for(const [x,z,id] of entrances)if(Math.hypot(game.x-x,game.z-z)<1.76)return id
 return -1
}
function refreshWords(){for(const f of streetWords)f()}
function streetLabel(x,y,z,w,words,yaw=0,tint='#124951'){
 const c=document.createElement('canvas');c.width=512;c.height=112
 const pen=c.getContext('2d'),map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 const m=new T.Mesh(new T.PlaneGeometry(w,w*112/512),new T.MeshBasicMaterial({map}))
 streetWords.push(()=>{
  pen.fillStyle=tint;pen.fillRect(0,0,512,112);pen.fillStyle='#ffc656';pen.fillRect(0,100,512,12)
  pen.fillStyle='#fff4d1';pen.font='bold 63px Segoe UI, sans-serif';pen.textAlign='center'
  pen.fillText(words(),256,73,479);map.needsUpdate=true
 })
 m.position.set(x,y,z);m.rotation.y=yaw;streetShell.add(m)
}
function dressStreets(){
 fronts43.length=posts43.length=0
 const a=mode==='create'?0:game.area,[cx,cz]=centre(a),north=riverPlace(a),axis=streetAxis(a)
 for(const m of islandShell)m.visible=a<5
 streetShell.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh)m.material.map?.dispose()})
 clearGroup(streetShell);streetMap.length=streetWalls.length=entrances.length=streetWords.length=0
 atlasKey=fieldKey=lastPath=''
 const sand=0xf4c98d,slate=0x666a71,cream=0xffebc6,green=0x066760,ink=0x143846
 const tiles=[0xe99147,0x117579,0xc74631,0x345582,0x9f3159,0x378364]
 const local=(u,v)=>north?[u,82-v]:[cx+v,cz+axis+u]
 function ground(x,z,w,d,y,col,hex){
  b(x,y-.018,z,w,.036,d,col)
  if(hex)streetMap.push([x,z,w,d,hex])
 }
 function tile(u,v,w,d,y,col,hex){const [x,z]=local(u,v);ground(x,z,north?w:d,north?d:w,y,col,hex)}
 function solid(x,z,w,d){streetWalls.push([x,z,w,d]);streetMap.push([x,z,w,d,'#ba6545'])}
 function shop(u,v,w,d,i,levels,face){
  const start80=batch.length
  const [x,z]=local(u,v)
  const front=face,rx=cos(front),rz=-sin(front),tone=tiles[(a+i)%6]
  function part(xx,y,zz,ww,h,dd,c){b(x+xx*rx-zz*rz,y,z+zz*rx+xx*rz,ww,h,dd,c,front)}
  const h=3.75+levels*2.55
  const base=[0xffdb98,0xffedd5,0xd7e5cd,0xfdb781][(a*2+i)%4]
  solid(x,z,Math.abs(rx)>.5?w:d,Math.abs(rx)>.5?d:w)
  part(0,h*.5,0,w,h,d,base);part(0,.34,0,w+.06,.68,d+.06,tone)
  for(let j=0;j<=levels;j++){
   const y=j*2.55
   part(0,3.64+y,0,w+.25,.2,d+.35,cream)
   for(let q of [-1,0,1]){
    const xx=q*w*.31
    part(xx,1.52+y,d/2+.02,w*.205,1.48,.14,ink)
    part(xx,.81+y,d/2+.14,w*.235,.14,.26,cream)
    if(j>0||q!==0)for(let l=0;l<4;l++)part(xx,1.05+y+.31*l,d/2+.102,w*.192,.13,.067,tone)
   }
   if(j>0){
    part(0,y+.66,d/2+.32,w*.91,.17,.86,cream)
    part(0,y+1.42,d/2+.68,w*.9,.11,.09,tone)
    for(let k=-5;k<=5;k++)part(k*w*.086,y+1.04,d/2+.68,.075,.78,.08,tone)
   }
  }
  if([2,3,6,7,10,11,15].includes(a)){
   roof43(x,h+.04,z,w,d,front,0xb9502c)
  }else{
   part(0,h+.21,0,w+.08,.38,d+.12,tone)
   part(w*.22,h+.87,0,1.36,1.21,1.71,ink)
  }
  part(0,1.15,d/2+.18,1.35,2.3,.13,0x704334)
  part(.45,1.17,d/2+.28,.1,.22,.09,gold)
  // Vary the street profile without adding new material passes.
  const style=(i+a)%3
  if(style===0){
   part(0,h+.46,.04,w*.78,.26,d*.78,cream)
   part(0,h+.87,d*.37,w*.42,.71,.48,tone)
   part(0,h+1.27,d*.37,w*.47,.12,.61,cream)
   for(let k=-1;k<2;k++)part(k*w*.114,h+.87,d*.37+.255,w*.061,.47,.045,ink)
  }else if(style===1){
   for(let k of [-1,1])part(k*w*.43,h*.5,d*.5+.11,.29,h+.34,.35,tone)
   part(0,h+.55,0,w*1.05,.14,d*1.12,cream)
   for(let k=-2;k<=2;k++)part(k*w*.2,h+.42,d*.47,.097,.23,.26,ink)
  }else{
   for(let k of [-1,1])for(let j=0;j<4;j++)part(k*w*(.23+.056*j),1.71,d*.5+.38,.082,1.49,.088,cream)
  }
  for(let k=-4;k<=4;k++){
   const shade=style===1?ink:k%2?tone:cream
   part(k*w*.103,2.55,d/2+.62,w*.104,.13,1.32,shade)
   part(k*w*.103,2.43,d/2+1.2,w*.104,style===2&&k%2?.38:.22,.09,style===1?gold:shade)
  }
  dressFront(part,a,w,h,d,tone)
  facade43(part,a,w,d,h,levels,i,tone)
  register43(x,z,front,w,d,levels,i)
  if(a>=5){
   // Give each frontage a tight frustum bound instead of drawing the whole district.
   const groundBatch=batch
   batch=groundBatch.splice(start80)
   const mesh=flush(streetShell)
   mesh.computeBoundingSphere()
   batch=groundBatch
  }
  const wsign=Math.min(4.36,w*.84)
  streetLabel(x-rz*(d/2+.17),3.11,z+rx*(d/2+.17),wsign,()=>businessNames()[i],front)
  entrances.push([x-rz*(d/2+1.1),z+rx*(d/2+1.1),i])
 }
 function lampPost(x,z){
  posts43.push([x,z])
  b(x,1.96,z,.145,3.92,.145,ink);b(x,.32,z,.37,.64,.37,green)
  b(x,4.02,z,.49,.64,.49,0xffdb7c);b(x,4.38,z,.74,.17,.74,ink);b(x,4.55,z,.4,.19,.4,ink)
 }
 if(north){
  b(0,-1,50.91,45,1.96,32.9,a===13?0xcd8148:0xe7b969)
  streetMap.push([0,51,44,33,'#e3ad73'])
  // The former dead end on the north bank is now the start of the main avenue.
  tile(0,26,8,40,.039,cream,'#fff0cb')
  tile(0,26,5.1,40,.055,slate,'#7e8084')
  ground(0,92,4.7,20,.035,slate,'#828285')
  for(let z of [65,51,38]){
   ground(0,z,42,4.38,.068,sand,'#ffe6b6')
   ground(0,z,42,3.38,.078,slate,'#85817e')
  }
  for(let z=39;z<100;z+=3)if(z<75||z>82)b(0,.088,z,.113,.016,1.41,cream)
  for(let z of [69,62,54,48,41])for(let j=-3;j<=3;j++)b(j*.68,.094,z,.34,.013,1.33,cream)
  for(let j of [-1,1]){
   tile(j*11.7,31,3.15,25,.049,cream,'#fff3c7')
   tile(j*19.65,31,2.53,25,.05,sand,'#f8d491')
   for(let z of [68,62,54,48,41])lampPost(j*3.31,z)
   for(let row=0;row<2;row++){
    const v=row?37.5:23.5
    shop(j*7.26,v,6.87,5.76,(row*2+(j>0?1:0)),a===13?row+1:row,-j*pi/2)
    shop(j*15.85,v,5.13,6.73,4+row*2+(j>0?1:0),row?2:1,0)
    tile(j*11.9,v-4.84,15,1.88,.045,cream,'#fae7ba')
   }
   for(let i=0;i<6;i++){
    const u=j*(4+i*3.45)
    b(u,3.36,31.4,3.46,6.77+(i%3)*1.55,7,a===13?0x93472e:0x557e38)
    b(u,6.98+.42*(i%3),31.45,3.53,1.1,7.3,a===13?0xb86037:0x70973e)
   }
  }
  shop(0,48.1,9.8,4.12,10,2,0)
  for(let j of [-1,1]){
   b(j*21.63,.44,51,.44,.88,31,0xac5e36);b(j*3.76,2.11,71,.18,4.22,.18,ink)
  }
  b(0,4.43,71,8.49,1.51,.22,green)
  streetLabel(0,4.45,71.13,6.99,()=>a===13?L('↑  CENTRO DE TETE','↑  TETE CENTRE'):L('↑  MERCADO DE MOCUBA','↑  MOCUBA MARKET'))
  streetLabel(0,4.45,70.87,6.99,()=>L('↑  PONTE  ·  VIAGENS','↑  BRIDGE  ·  DEPARTURES'),pi)
  // Retaining banks, trees and foothills follow the water instead of floating above it.
  for(let j of [-1,1])for(let n=0;n<10;n++){
   const x=j*(24+n*3.6),h=4+sin(n*.7)*3.4
   b(x,1,55,4.72,4+2*h,19,0x9f5a37)
   b(x,h+2.99,55,4.84,.81,19.4,0x93934b)
  }
 }else if(a>=2){
  const low=(a===5||a===6||a>=17)?-5.37:-14.8,high=a===2?10:18.4,c=(low+high)*.5
  b(cx+25.1,-.87,cz+c,21.96,1.7,high-low,sand)
  streetMap.push([cx+25.1,cz+c,22,high-low,'#e6bc7d'])
  const rustic=[2,3,7,10,17].includes(a)
  ground(cx+25,.0+cz+c,4.5,high-low-.42,.042,cream,'#ffedbe')
  for(let v of [16.45,33.9])ground(cx+v,cz+c,2.3,high-low-.39,.046,0xfad695,'#fee6b4')
  for(let z of [low+1.48,high-1.63])ground(cx+25,cz+z,18,2.63,.055,cream,'#ffe8bc')
  const doorZ=a===2?6:a===15?2:a===14?3:a===5||a>=17?15:13.25
  ground(cx+9.3,cz+doorZ,18.6,3.32,.058,cream,'#ffebbb')
  ground(cx+16.38,cz+(doorZ+axis)/2,3.08,Math.abs(doorZ-axis)+3.3,.064,cream,'#ffebbb')
  tile(0,25,4.46,20,.079,rustic?0xd9884d:slate,'#a28a78')
  for(let k=0;k<6;k++)tile(0,17+k*3,.125,1.3,.095,white,null)
  for(const j of [-1,1]){
   const available=j<0?axis-low:high-axis
   const rows=available>14?2:1
   const d=(available-5.61-(rows-1)*1.94)/rows
   for(let k=0;k<rows;k++){
    const u=j*(2.67+d/2+k*(d+1.94))
    if(k)tile(u-j*(d*.5+.92),25,1.76,16,.068,cream,'#fff0c8')
    for(const v of [20.41,29.48]){
     const i=(a+(j>0?2:0)+(v>25?1:0)+k*4)%12
     shop(u,v,5.41,d,i,rustic?k:(i+a)%3,j<0?0:pi)
    }
   }
   lampPost(cx+25,cz+axis+j*2.28)
   if(j>0)b(cx+36.08,.46,cz+c,.45,.92,high-low,0xb66032)
  }
  const qx=cx+14.74,qz=cz+doorZ
  b(qx,1.82,qz-.99,.165,3.65,.17,wood)
  streetLabel(qx-.09,3.37,qz-.95,4.95,()=>districtName().toUpperCase()+'  ↑',-pi/2)
  for(let j=0;j<10;j++){
   const x=cx+39+j%2*2,z=cz+low+j*(high-low)/10
   b(x,1.51,z,4.9,6.5+4*sin(j*.58),4.9,rustic?0x497540:0xda965a)
  }
 }else if(a===0){
  ground(0,-9.9,3.22,57,.023,0xffdc9b,'#ffe2a2')
  for(let z of [10,-2,-15,-29])ground(-.57,z,13.25,2.25,.027,0xffe5b0,'#fff0ca')
  for(let z of [8,-4,-16,-27])lampPost(-7.52,z)
  entrances.push([5.13,15,0],[5.2,-1.56,4],[5.17,-18.21,10])
 }else{
  ground(-55,20,31,2.79,.036,0xffdb95,'#ffe9a8')
  ground(-55,10.48,2.21,36,.035,0xffdb95,'#ffe9a8')
  for(const z of [12,21.5])lampPost(-69.9,z)
 }
 hallExterior(a);flush(streetShell);refreshWords();fleetArea=-1;planTraffic(a);layWalks(a)
 traffic.forEach((v,i)=>{if(v.van43)busRoute40(v,cityFleet[i],i,a)})
}

// Keep a small pool of rigs and pick clear pavement runs only when changing region.
const ways=[],cityPeople=[]
function layWalks(a){
 const [cx,cz]=centre(a)
 ways.length=0;placeCorners40(a)
 for(const p of cityPeople){p.wait101=false;p.root.visible=p.shade.visible=false}
 if(mode==='create')return
 const prior=riding;riding=false
 const clear=(x,z)=>free(x,z)&&!seaAt(a,x,z)&&!([14,15].includes(a)&&isRoom(x,z))&&!entrances.some(p=>Math.hypot(x-p[0],z-p[1])<1.08)
 function lane(x,z,dx,dz,k){
  let start=-1,best=0,from=0
  const n=Math.ceil(Math.hypot(dx,dz)*4)
  for(let i=0;i<=n;i++){
   if(clear(x+dx*i/n,z+dz*i/n)){
    if(start<0)start=i
    if(i-start>best){best=i-start;from=start}
   }else start=-1
  }
  if(best<8)return
  ways.push([x+dx*from/n,z+dz*from/n,dx*best/n,dz*best/n,k])
 }
 if(a<2){
  if(!a)for(let k=0;k<8;k++)lane(k%2?1.94:-2.37,16-k*6,0,-5.4,k)
  else for(let k=0;k<5;k++)lane(-69,[6,8,9,18.26,21.74][k],23,0,k)
 }else{
  for(let j of [-1,1]){
   for(let k=0;k<4;k++)lane(cx+j*(2.38+k%2*1.08),cz-13+k*8,0,6.6,k+j)
   lane(cx+j*7.33,cz-12,0,14,3*j)
   lane(cx+j*8.23,cz+4,0,a===2?5:12,5*j)
   if(riverPlace(a)){
    for(let k=0;k<3;k++)lane(j*3.39,40+k*9,0,7.87,k*3+j)
    for(let k=0;k<2;k++)lane(j*11.64,41+k*12,0,10,k*2+j)
    lane(j*19.7,42,0,20,5*j)
   }else{
    lane(cx+16.5,cz+(j<0?-5:2),0,6,3*j)
    lane(cx+17.5,cz+streetAxis(a)+j*2.31,14,0,4*j)
    lane(cx+25+j*.8,cz-4,0,13,2*j)
   }
  }
 }
 riding=prior
 while(cityPeople.length<Math.min(24,ways.length)){
  const n=cityPeople.length
  const p=avatar({skin:(n*5+2)%6,hair:(n*3+1)%4,shirt:(n+2)%4,model:n%2,outfit:n%3?0:n%4+1},'visitor')
  p.root.scale.setScalar(.89+.038*(n%5));p.root.visible=p.shade.visible=false
  const parcel=group(p.root,0,1.04,.49)
  b(0,0,0,.65,.42,.51,wood);b(0,.08,0,.69,.08,.54,gold);b(0,.23,0,.22,.12,.25,teal)
  flush(parcel,mat,false);p.package=parcel;parcel.visible=false
  cityPeople.push(p)
 }
 placeCorners40(a);footTraffic(0)
}
// Keep the view clear in third person, especially when backing into a crowd.
function coversPlayer(x,z){
 if((!hero.root.visible&&motor!==3)||game.first||building)return false
 const dx=camera.position.x-game.x,dz=camera.position.z-game.z
 const len=Math.hypot(dx,dz)
 if(len<.1)return false
 const t=((x-game.x)*dx+(z-game.z)*dz)/len
 return t>.25&&t<len+.36&&Math.abs((x-game.x)*dz-(z-game.z)*dx)<.62*len
}
function footTraffic(dt){
 if(mode==='play')visible42.setFromProjectionMatrix(projection42.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 const g=game,active=['play','phone','quick','conduct','streetChat','ferry','map','book'].includes(mode)
 for(let i=0;i<cityPeople.length;i++){
  const p=cityPeople[i],w=ways[i]
  if(mode==="quick"&&!p.root.visible)continue
  p.root.visible=p.shade.visible=false
  if(!active||!w||submerged||quality===0&&i%3===1)continue
  const [x,z,dx,dz,k]=w,len=Math.hypot(dx,dz)
  const oldDay=p.day,oldD=oldDay?.d
  const routine=localRoutine(p,i,len,dt)
  if(!lane101(p,routine,len,routine===oldDay?oldD:null,dt))continue
  const {d,dir,rest,job}=routine,t=g.seconds+i
  if(routine!==oldDay){routine.step46=i*1.73;routine.mix46=0;routine.at46=-1}
  if(mode==='play'&&dt>0){
   const delta=routine===oldDay?Math.abs(d-oldD):0
   routine.step46+=delta*3.72
   routine.mix46+=(Math.min(1,delta/(dt*1.12))-routine.mix46)*(-Math.expm1(-dt*13))
  }
  const px=x+d*dx/len,pz=z+d*dz/len,dist=Math.hypot(g.x-px,g.z-pz)
  p.walkX43=px;p.walkZ43=pz
  if(dist>(quality===0?14:26)||dist<.52||mode==='play'&&dist>5&&!inView42(px,pz)||coversPlayer(px,pz))continue
  if(queue49(px,pz)||corners40.some(q=>Math.abs(q.x-px)<.63&&Math.abs(q.z-pz)<.64))continue
  p.root.visible=true;p.root.position.set(px,0,pz)
  if(routine.met48)returnHello48(p,routine,dist,g.seconds)
  const talking=p===speaker&&mode==='streetChat'
  const near=dist<2.5&&(rest>0||d===len||d===0),face=near||talking?Math.atan2(g.x-px,g.z-pz):Math.atan2(dx*dir,dz*dir)
  p.root.rotation.y=dt?faceSmooth(p.root.rotation.y,face,1-Math.exp(-dt*9)):face
  // Distant walkers still move continuously. Reuse their last local limb matrices between poses.
  const hold=mode==='play'&&dist>(quality===0?7:12)&&!routine.caution&&p!==rebuff&&routine.at46>=0&&g.seconds>=routine.at46&&g.seconds-routine.at46<(quality===0?.078:.052)
  p.body.userData.hold46=hold
  if(hold){groundShadow(p);continue}
  routine.at46=g.seconds
  const clock=performance.now()*.001+i
  p.pose(routine.step46,routine.mix46,0,0,clock,flinch&&p===rebuff?3:near?1:0,talking)
  p.package.visible=!!routine.parcel80&&!(rest&&d===len)
  if(p.package.visible){
   for(let n=0;n<2;n++){p.arms[n].rotation.x=-.56;p.elbows[n].rotation.x=-.98;p.arms[n].rotation.z=n?.13:-.13}
  }else if(storm38.value>.37&&!talking&&dist<9&&!routine.caution){
   const wet=clamp((storm38.value-.37)*2,0,1)
   p.head.rotation.x+=.24*wet;p.body.rotation.x+=.08*wet
   p.arms[0].rotation.x-=1.18*wet;p.elbows[0].rotation.x-=1.27*wet
   p.arms[0].rotation.z-=.3*wet
  }else if(near||talking||dist<4.2&&routine.friend80>=0&&bond80(routine.friend80)>=2&&!riding){
   p.arms[1].rotation.z=.46+.14*sin(clock*5)
   p.elbows[1].rotation.x=-1.19-.16*cos(clock*3.4)
  }else if(rest&&shiftNow()===2){p.arms[0].rotation.x=-1.26;p.head.rotation.x=.19+.12*sin(t*2)}
  if(talking)p.head.rotation.x+=.052*sin(clock*5.3)
  if(p.day.caution>0){
   p.root.rotation.y=faceSmooth(p.root.rotation.y,Math.atan2(g.x-px,g.z-pz),1-Math.exp(-dt*12))
   p.arms[1].rotation.x=-1.23;p.elbows[1].rotation.x=-.91;p.body.rotation.x=-.13
   p.express(t,4,false)
  }
  if(flinch&&p===rebuff)p.body.rotation.x=-.45*sin(flinch*4)
  groundShadow(p)
 }
}
