// The field uses the same light and camera as town, but a separate driving area.
let ckScene=null
const ckBales=[[0,-4.8],[-5.5,1],[5.5,1]]
function ckTractor(parent){
 const truck=group(parent),wheels=[],green=0x19855d,brass=0xffaf26,tyre=0x24282d
 b(0,.53,0,1.19,.37,2.21,tyre)
 b(0,.95,-.66,1.04,.7,1.42,green)
 for(let j=-2;j<=2;j++)b(j*.154,.96,-1.39,.087,.5,.06,tyre)
 for(let k of [-1,1]){
  b(.46*k,1.19,-1.4,.17,.14,.1,0xffecad)
  b(.64*k,1.02,.56,.37,.16,1.37,green)
  b(.49*k,1.72,.77,.086,1.31,.1,tyre)
  b(.49*k,1.72,-.33,.066,1.31,.071,tyre)
 }
 b(.33,1.57,-1.01,.112,.95,.118,tyre);b(.33,2.03,-1.01,.16,.08,.16,0x999898)
 b(0,2.42,.22,1.59,.16,1.68,brass)
 b(0,1.33,.61,.78,.67,.17,tyre)
 b(0,1.37,.35,.57,.6,.43,0xf38432)
 b(0,1.84,.32,.47,.46,.46,0x8f4b32)
 b(0,2.08,.31,.64,.14,.62,0x973222)
 for(let k of [-1,1])b(k*.269,1.43,.04,.161,.145,.58,0x894431,0,0,.1)
 flush(truck)
 for(let k of [-1,1])for(let rear of [false,true]){
  const r=rear?.63:.43,o=group(truck,k*(rear?.79:.66),r,rear?.67:-.87)
  for(let j=0;j<14;j++){
   const a=j*pi/7
   b(0,r*.72*cos(a),r*.72*sin(a),.36,.55*r,.41*r,tyre,0,0,a)
   b(0,r*.97*cos(a),r*.97*sin(a),.41,.11*r,.19*r,0x3d3d43,0,0,a)
  }
  b(0,0,0,.39,r,r,brass);b(0,0,0,.416,r*.5,r*.5,0xb9521b);flush(o)
  wheels.push(o)
 }
 return {truck,wheels}
}
function ckFarm(){
 const field=group(scene,0,30,30),{truck,wheels}=ckTractor(field),bundles=[]
 b(0,-.22,0,94,.39,94,0x8eb04c)
 b(0,-.105,0,16,.2,16,0xb87939)
 for(let j=-9;j<=9;j++)b(j*.84,.013,0,.49,.041,15.8,j%2?0xc38545:0xb4723a)
 for(let k of [-1,1]){
  b(k*9,-.01,0,2,.135,26,0x448e90);b(0,.003,k*9,16,.11,2,0x468990)
  for(let j=-6;j<=6;j++){
   b(j*1.28,.22,k*8,.15,.55,.15,wood);b(k*8,.22,j*1.28,.15,.55,.15,wood)
  }
  for(let j=0;j<120;j++){
   const x=rnd()*34-17,z=k*(10.4+rnd()*6)
   b(x,.29,z,.12,.62,.17,0x569237);b(x,.66,z,.21,.19,.19,0xd5c641)
   b(z,.43,x,.23,.86,.27,0x588439)
  }
 }
 flush(field)
 for(const [x,z] of ckBales){
  const hay=group(field,x,0,z)
  for(let j=0;j<10;j++){
   const a=j*pi*.2
   b(.3*cos(a),.58,.3*sin(a),.22,1.15,.23,0xffc32a,0,.21*cos(a),-.22*sin(a))
  }
  b(0,.52,0,.86,.18,.86,0x9e3417)
  for(let k of [-1,1])b(.22*k,1.71,0,.67,.15,.17,0xfff4c9,0,k*.55)
  flush(hay);bundles.push(hay)
 }
 field.visible=false
 return {field,truck,wheels,bundles,velocity:new T.Vector3()}
}
function ckDriveFrame(s,dt,t){
 const go=held('KeyW','ArrowUp')-held('KeyS','ArrowDown')+joyY
 const turn=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft')+joyX
 const length=Math.hypot(turn,go),u=s.velocity,p=s.truck.position
 const speed=6.8/Math.max(1,length),blend=1-Math.exp(-dt*7.1)
 u.x+=(turn*speed-u.x)*blend;u.z+=(-go*speed-u.z)*blend
 if(braking())u.set(0,0,0)
 const x=p.x,z=p.z
 p.x=clamp(x+u.x*dt,-6.68,6.68);p.z=clamp(z+u.z*dt,-6.68,6.68)
 if(length>.1)s.truck.rotation.y=faceSmooth(s.truck.rotation.y,Math.atan2(-turn,go),1-Math.exp(-dt*10))
 for(const o of s.wheels)o.rotation.x-=Math.hypot(x-p.x,z-p.z)/o.position.y
 s.bundles.forEach((o,i)=>{
  if(!(game.riceLoad&(1<<i))&&p.distanceTo(o.position)<1.28){
   game.riceLoad|=1<<i;save();chime(true)
  }
  o.visible=!(game.riceLoad&(1<<i));o.rotation.y=.33*sin(t)
 })
 const hint=by('ckLoad')
 if(hint)hint.textContent=game.riceLoad===7?L('Saco cheio · 3/3','Full sack · 3/3'):L('Arroz · ','Rice · ')+ckCount(game)+'/3'
 const d=Math.max(1,1.14/camera.aspect)
 camera.position.set(0,30+17.2*d,30+10.35*d);camera.lookAt(0,30,30)
}
function ckFrame(dt,t){
 const s=ckScene,g=game
 if(!g||g.area!==21)return
 s.train.position.x=(g.seconds*3.55%116)-71
 s.field.visible=mode==='ckDrive'
 if(s.field.visible)return ckDriveFrame(s,dt,t)
 if(s.labels)for(let j=0;j<2;j++)s.labels[j].visible=!!(g.errands&ckBrand)&&g.emblem===j+1
 if(mode==='ckFlow'){
  s.clock+=dt
  const i=Math.floor(s.clock/1.65)%6,tag=by('ckClock')
  if(tag)tag.textContent=L('Turno ','Turn ')+(i+1)+'/6 · '+g.turns[i]
  const j='ABC'.indexOf(g.turns[i]),x=(j-1)*8
  if(s.sprays)s.sprays.forEach((o,k)=>{o.visible=j===k;o.rotation.y=t*3.4})
  camera.position.set(x+1.8,5.1,61.68);camera.lookAt(x,.81,55.7)
 }else if(s.sprays)for(const o of s.sprays)o.visible=false
}
function regadio(){
 const cream=0xffedc2,ivory=0xfffbee,brick=0xb43b20,ochre=0xe29331,ink=0x1e3946,green=0x136856,leaf=0x76a334,blue=0x226880
 const sign=(x,y,z,pt,en,w,col='#164d49')=>nameBoard(x,y,z,pt,en,w,col)
 // Raised banks, sluice pipes and green rice beds. Keep the three crossings clear.
 b(0,-.79,89,56,1.56,24.8,0xe6b17a)
 b(0,-.89,50.08,91,1.747,37.04,0x92ad49)
 b(0,-.86,72.6,89,1.07,8.1,0x298a89)
 for(const s of [-1,1]){
  const z=72.6+s*3.81
  b(0,-.26,z,81,.24,.94,0xb7af9b,0,0,-s*.46)
  b(0,-.15,z+s*.27,81,.21,.19,0xd9c8ab)
  for(let i=0;i<149;i++){
   const x=rnd()*65-32.5
   b(x,-.32,69+rnd()*7,.13+rnd()*1.32,.021,.14,pick([0x51b9a7,0x1c7275,0x79b9a4]))
  }
  b(0,.002,s>0?89:64.52,5.31,.023,s>0?24.8:8.14,0xa15d39)
  b(0,.004,s>0?86.68:65.84,32,.02,2.65,0xd39658)
  for(let j=0;j<43;j++){
   b(s*2.47,.022,60.38+j,.097,.02,.98,cream)
   if(j%2&&j>15)b(.09*s,.023,60.38+j,.067,.021,.69,ochre)
   if(j>16&&j!==26&&j!==27)b(s*2.75,.065,60.38+j,.23,.15,.946,j%2?cream:brick)
  }
  for(let i=0;i<8;i++){
   const x=s*(4.25+.6*i)
   if(i<4){
    b(x,.03,69.21,.35,.36,2.51,ivory,0,0,.21)
    b(x,.25,68.05,.42,.46,.44,blue)
    b(x,-.23,70.43,.32,.37,.23,0x7fdcd8)
   }
   for(let j=0;j<3;j++)b(s*(15+j*3)+i*.24,.15,68.62,.11,.78,.14,leaf,0,s*.13*i)
  }
  for(let z of [68.65,76.55]){
   b(2.61*s,.37,z,.36,1.69,.41,cream);b(2.61*s,1.2,z,.41,.14,.46,brick)
   for(let k of [-1,1])b(10*s+k*.951,.29,z,.13,1.56,.16,wood)
  }
  for(let j=0;j<17;j++){
   b(2.66*s,.24,68.63+.49*j,.14,1.19,.16,j%4===0?brick:cream)
   b(10*s,.013,68.79+.476*j,2.04,.12,.45,j%2?0xcf9457:0xb97638)
  }
  for(let y of [.42,.86])b(s*2.66,y,72.58,.19,.13,8.07,cream)
  for(let j of [-1,1])b(10*s+j*.99,.91,72.59,.106,.109,8.02,wood)
 }
 b(0,-.11,72.6,5.5,.26,8.17,0xd4b78e)
 for(let j=0;j<23;j++)b(0,.026,68.72+.35*j,5.12,.016,.025,0xb09d83)
 for(let k=0;k<6;k++)b((k-2.5)*.73,.025,85.2,.41,.016,.97,ivory)
 const eave=(x,z,w,c)=>{
  for(const s of [-1,1]){
   b(x,3.73,z+s*1.47,w,.18,3.24,c,0,0,s*.28)
   for(let j=0;j<30;j++)b(x+(j-14.5)*w/30,3.84,z+s*1.47,.065,.089,3.25,0xd16336,0,0,s*.28)
  }
  b(x,4.25,z,w,.21,.23,brick)
 }
 // Canteen verandah and service window.
 b(-9.17,1.69,79.67,10.7,3.42,4.24,0xffcd77);wall(-9.17,79.84,10.78,5,4)
 b(-9.17,.43,81.82,10.71,.89,.19,brick)
 for(let j=0;j<6;j++){
  const x=-13.67+j*1.79
  b(x,1.79,81.87,1.31,1.71,.11,ink)
  for(let n of [-1,1])b(x+n*.57,1.81,81.96,.106,1.73,.167,green)
  b(x,2.32,81.99,1.24,.086,.14,cream)
  b(x,.93,82.05,1.53,.13,.47,cream)
 }
 for(let j=0;j<5;j++){
  const x=-14.38+2.59*j
  b(x,1.62,82.46,.22,3.31,.24,cream);b(x,.51,82.46,.35,1.05,.37,brick)
  for(let k of [-1,1])b(x+.31*k,2.86,82.46,.12,1.11,.13,cream,0,-.7*k)
 }
 eave(-9.17,79.88,11.35,brick)
 sign(-8.36,3.01,83.05,'CANTINA DA JOANA','JOANA’S CANTEEN',5.72,'#903719')
 b(-12.85,.97,82.22,2.26,.25,.91,wood)
 for(let j=0;j<3;j++){
  const x=-13.6+.718*j
  b(x,1.29,82.39,.57,.38,.56,j===1?brick:ink)
  b(x,1.51,82.39,.63,.068,.63,cream);b(x,1.62,82.39,.18,.15,.19,ink)
 }
 // Railway ticket office with a clock tower, concrete sun fins and deep canopy.
 b(9.2,1.72,79.52,10.93,3.47,4.37,cream);wall(9.2,79.64,10.96,5.13,4)
 b(9.2,.54,81.74,10.97,1.1,.22,green)
 b(9.2,3.48,79.81,11.36,.29,6.34,ivory);b(9.2,3.72,79.74,11.34,.19,6.3,green)
 for(let i=0;i<8;i++){
  let x=4.48+i*1.34
  b(x,1.79,81.8,1.06,2.18,.18,ink)
  for(let j=0;j<4;j++)b(x,1.1+j*.48,81.95,1.05,.064,.16,0x69b4a7)
  b(x+.59,1.69,82.08,.12,3.29,.79,ivory,-.27)
 }
 b(5.09,3.73,79.49,2.44,7.46,2.58,green)
 b(5.09,5.59,80.88,2.19,3.57,.23,cream)
 b(5.09,7.58,79.62,2.81,.3,3.14,ivory)
 for(let j=0;j<12;j++){
  const a=j*pi/6
  b(5.09+.79*sin(a),5.92+.79*cos(a),81.03,.1,.211,.087,ink,0,-a)
 }
 b(5.09,6.21,81.16,.095,.66,.099,brick)
 b(5.32,5.77,81.15,.67,.091,.1,ink,0,-.57)
 for(let j=0;j<12;j++)b(7.08+j*.64,4.27,80.39,.22,1.19,.98,green,.28)
 b(10.63,4.94,80.4,7.97,.18,1.43,ivory)
 for(let j of [4,7.36,10.7,14.34])b(j,1.7,82.5,.18,3.43,.22,green)
 sign(8.88,3.43,83.04,'CHÓKWÈ','CHÓKWÈ',4.83)
 sign(12.86,2.52,82.52,'RÁDIO MARÉ','RADIO MARÉ',2.9,'#81342c')
 for(let i=0;i<5;i++)b(13.11,3.98+i*.72,78.8,.116,.84,.116,ink)
 for(let i=0;i<4;i++)b(13.11,6.7+i*.32,78.8,1.6-i*.31,.073,.08,ink)
 // Grain store, mill silos and market.
 b(-8.95,1.63,89.81,10.58,3.23,4.3,0xcc7541);wall(-8.95,89.85,10.62,4.82,4)
 for(let j=0;j<12;j++)b(-11.13+j*.4,1.43,92,.39,2.8,.14,j%2?ink:0x314e55)
 eave(-8.95,89.92,11.11,brick)
 sign(-8.94,3.01,93.15,'ARMAZÉM','STOREHOUSE',4.07,'#344151')
 for(let i=0;i<2;i++){
  const x=-16.38-i*3.22
  for(let j=0;j<12;j++)b(x,3.51,88.67,2.82,7.03,.76,j%2?0xb8b9b0:0xc5c9b8,j*pi/12)
  for(let j=0;j<6;j++)b(x,7.02+.2*j,88.67,3.09-j*.49,.22,3.09-j*.49,0x758e8d)
 }
 for(let k=0;k<2;k++){
  const x=6.43+5.98*k
  wall(x,90.21,4.82,4.09,3)
  for(let s of [-1,1])for(let t of [-1,1])b(x+2.13*s,1.43,90.3+1.82*t,.13,2.88,.14,wood)
  for(let j=0;j<10;j++){
   const c=j%2?cream:k?brick:green
   b(x+(j-4.5)*.53,2.94,90.28,.53,.16,5.06,c,0,0,.09);b(x+(j-4.5)*.53,2.53,92.75,.53,.48,.13,c)
  }
  b(x,.49,92,4.61,.95,.68,wood);b(x,1.02,92,4.79,.12,.85,cream)
  for(let j=0;j<6;j++){
   const u=x+(j-2.5)*.74
   b(u,1.49,92,.65,.84,.64,0xffdea5);b(u,1.99,92,.41,.24,.43,0xf8e5c2)
   b(u,1.82,92.01,.46,.085,.49,brick)
  }
  sign(x,2.88,92.94,k?'FEIRA':'ARROZ',k?'FAIR':'RICE',2.62,k?'#a5351a':'#135746')
 }
 for(let x of [-14.71,14.87])for(let z of [77.42,86.29,98.8])palm(x,z,4.4+1.36*rnd())
 // The paddy fields are laid out in three blocks with different ripeness.
 for(let i=0;i<3;i++){
  const x=8*i-8
  b(x,.046,55.7,7.56,.13,7.98,0x90572b);b(x,.135,55.7,7.19,.072,7.56,0x469985)
  for(let j=0;j<10;j++)for(let k=0;k<10;k++){
   const u=x-3.15+j*.7,v=52.54+k*.69,h=.46+.22*rnd()
   for(let d of [-1,1])b(u+d*.097,.14+h/2,v,.09,h,.11,i===2?0xb7ad37:leaf,0,d*.32)
   b(u+.2,h+.18,v,.14,.24,.16,[0xcdd340,0x9ab32f,0xf8bc33][i],0,-.43)
  }
  b(x,.67,55.72,.13,1.26,.12,ink);b(x,1.34,55.72,.53,.12,.18,blue)
  for(let k of [-1,1])b(x+k*.77,.79,59.48,.084,1.65,.103,wood)
  sign(x,1.47,59.53,'TALHÃO '+'ABC'[i],'PLOT '+'ABC'[i],2.15)
 }
 for(let k of [-1,1]){
  b(8.12*k,.06,65,10.69,.12,2.41,0xc8964d)
  for(let i=0;i<4;i++){
   const x=k*(14.8+2.73*i)
   b(x,.44,58,2.61,.96,13,0x76a33b)
   b(x,.97,58,1.86,.24,12,0xb0bd40)
  }
  for(let i=0;i<4;i++)palm(k*(15+3.23*i),60+rnd()*4,3.12+2.8*rnd())
 }
 for(const x of [-12.6,-5.48,5.04,12.46]){
  for(const s of [-1,1])b(x+1.08*s,1.27,64,.11,2.54,.12,wood)
  for(let j=0;j<4;j++)b(x,2.5+j*.14,63.93,3.04-j*.48,.17,2.26-j*.46,j%2?0xd19938:0xdba94a)
  b(x,.58,63.98,2.13,.14,.69,wood);wall(x,64,2.21,.83)
 }
 sign(-5.47,2.34,65.05,'REGA','WATER',2.54)
 for(let j=-30;j<=30;j++){
  b(j*1.24,.093,48,1,.19,3.09,wood)
  b(j*1.3,.64,43,1.43,1.35+rnd()*1.47,2.21,pick([0x4d8146,leaf,0x699541]))
 }
 for(let k of [-1,1])b(0,.24,48+1.05*k,79,.15,.12,ink)
 for(let z of [98.82]){
  b(7,2.89,z,4.75,.22,2.46,green)
  for(const k of [-1,1])b(7+k*2.14,1.45,z,.19,2.9,.16,ink)
  sign(7,2.73,z+1.3,'CHAPA · XAI-XAI','MINIBUS · XAI-XAI',4.28)
 }
 refreshStreetSigns();flush()
 const train=group(scene,0,0,48)
 for(let i=0;i<4;i++){
  let x=9*i
  b(x,1.81,0,8.76,2.42,2.95,i?green:brick);b(x,3.17,0,8.86,.31,3.19,ivory)
  b(x,1.47,0,8.79,.27,2.99,ochre)
  for(let n=0;n<6;n++){
   b(x-3.51+1.39*n,2.24,1.49,1.02,.92,.094,ink)
   b(x-3.51+1.39*n,2.26,1.56,1.01,.07,.057,cream)
  }
  for(let s of [-1,1])for(let j=0;j<2;j++)b(x+s*(2.55+j),.58,0,.81,.73,2.54,ink)
 }
 flush(train)
 const labels=[]
 for(let i=0;i<2;i++){
  const o=group()
  for(let j=0;j<6;j++){
   const x=6.43+(j-2.5)*.74
   b(x,1.47,92.34,.57,.45,.04,i?0x273c79:green)
   if(i)b(x,1.476,92.382,.21,.21,.047,cream,0,pi/4)
   else for(let k=0;k<5;k++)b(x,1.36+k*.056,92.38,.32-k*.065,.057,.037,cream)
  }
  flush(o);o.visible=false;labels.push(o)
 }
 const sprays=[]
 for(let j=0;j<3;j++){
  const spray=group(scene,(j-1)*8,1.36,55.72)
  for(let k=0;k<4;k++)for(let n=0;n<16;n++){
   const a=k*pi/2,d=.15+n*.156
   b(d*sin(a),.93*d-.51*d*d,d*cos(a),.08,.112,.11,0x9de5ff,a)
  }
  flush(spray,mat,false);spray.visible=false;sprays.push(spray)
 }
 const parked=ckTractor(scene).truck
 parked.position.set(1.21,0,61.56);parked.rotation.y=-.56
 const farm=ckFarm()
 ckScene={...farm,clock:0,train,labels,sprays}
 resident(-6.12,83.17,2,2,1,1,'visitor',-.33)
 resident(-9.73,93.21,3,0,2,0,'visitor',.52)
 resident(7.31,83.24,3,2,0,0,'visitor',-.33)
 resident(5.46,93.22,2,3,1,0,'visitor',.24)
 resident(13.43,93.18,1,3,2,1,'visitor',-.36)
 for(let j=0;j<4;j++)resident(ckExtras[j][0]-.79,64.92,j,2,j,j%2,'visitor',.27)
 wanderer(3.38,80,1.28,1);wanderer(-3.53,88.44,1.63,2)
 ckFrame(0,0)
}
