// The Baixa is a compressed streetscape, with the station closing the view north.
let mpScene=null
const mpAtStop=()=>game?.area===23&&!riding?(dist(15)<2.3?15:dist(16)<2.3?16:-1):-1
function mpRefresh(){
 if(!mpScene)return
 const s=mpScene
 s.supper.visible=!!(game.errands&mpDinner)
 s.frames.forEach((item,i)=>{
  item.panel.visible=!!(game.errands&mpPhotos)
  item.person.visible=game.frames[i]==='P'
 })
}
function mpBoard(){
 const s=mpScene
 if(!s||mpAtStop()<0)return
 s.to=mpAtStop()===15?16:15;s.elapsed=0
 s.bus.visible=true
 for(const v of traffic)if(v.path.dz)v.model.visible=false
 show('mpBus');mpFrame(0,0)
}
function mpFinishBus(){
 const s=mpScene
 if(!s||!s.bus.visible)return
 const [x,z]=locations()[s.to]
 game.x=x;game.z=z;game.yaw=0
 s.bus.visible=false;hero.root.visible=true
 jump=lift=walkMix=0;lastRadar=-1;save()
}
function mpFrame(dt,t){
 const s=mpScene
 if(!s)return
 if(mode==='play'&&game.errands&mpPhotos){
  const index=Math.floor(game.seconds/4)%3
  s.frames.forEach(({panel},i)=>panel.visible=i===index)
 }
 if(mode!=='mpBus')return
 hero.root.visible=false
 s.elapsed+=dt
 const f=clamp(s.elapsed/6,0,1),p=f*f*(3-2*f),out=s.to===16,dir=out?-1:1
 const z=out?96.4-p*26.6:69.8+p*26.6
 s.bus.position.set(1.1*dir,.07,z);s.bus.rotation.y=out?pi:0
 camera.position.set(dir*1.1,4.51,z-dir*5.16)
 camera.lookAt(0,1.58,z+dir*5.19)
 if(f>=1)show('play')
}
function baixaTown(){
 const mint=0x70baa3,shade=0x145a53,ivy=0x348370,ivory=0xfff4d6,ink=0x173e48,skyBlue=0x256d95
 const orange=0xe48931,brick=0xa7402a,slate=0x54555a,leaf=0x628a32
 const sign=(x,y,z,pt,en,w,c='#154b49')=>nameBoard(x,y,z,pt,en,w,c)
 // Corbelled dome and finial. Arches are open above recessed windows.
 function dome(x,y,z,r,col){
  for(let i=0;i<10;i++){
   const w=r*Math.sqrt(1-(i/10)**2)
   for(let j=0;j<6;j++)b(x,y+r*.096*i,z,w*2,r*.112,w*.52,j%2?col:ivy,j*pi/6)
  }
  for(let i=0;i<12;i++){
   const a=i*pi/6
   for(let j=0;j<7;j++){
    const t=(j+.5)*pi/14,w=r*cos(t)
    b(x+sin(a)*w,y+sin(t)*r,z+cos(a)*w,.062,r*.27,.076,shade,a,0,-t)
   }
  }
  b(x,y+r*1.04,z,r*.4,.18,r*.4,shade);b(x,y+1.25*r,z,.26,r*.39,.26,ivory)
  b(x,y+1.53*r,z,.065,r*.35,.065,gold)
 }
 function arch(x,y,z,r,c){
  for(let k=0;k<13;k++){
   const a=k*pi/12
   b(x+r*cos(a),y+r*sin(a),z,.17,.29*r,.21,c,0,a)
  }
  b(x,y+r,z+.035,.18,.25,.24,ivory)
 }
 function windowBay(x,z,w,y,col){
  b(x,y/2,z,w,y,.15,ink)
  for(let j=0;j<9;j++){
   const t=j/9
   b(x,y+t*w*.48,z,w*Math.sqrt(1-t*t),w*.067,.15,ink)
  }
  for(const k of [-1,0,1])b(x+k*w*.45,y*.52,z+.105,.055,y*1.02,.08,col)
  b(x,y,z+.109,w,.08,.09,col);arch(x,y,z+.16,w*.51,ivory)
 }
 const trees85=[]
 function tree(x,z,h){
  wall(x,z,.43,.45)
  b(x,h*.46,z,.39,h*.95,.37,wood)
  for(let j=0;j<5;j++){
   const a=j*2.4
   b(x+.56*cos(a),h-.62,z+.56*sin(a),.183,1.67,.184,wood,-a,-.79)
   const tx=x+.93*cos(a),ty=h+.29*sin(a*2),tz=z+.93*sin(a)
   b(tx,ty,tz,.99,.72,1.18,[leaf,0x447f49,0x82a541][j%3],a,.29,a*.48)
   trees85.push([tx,ty,tz])
  }
  trees85.push([x,h+.63,z])
  for(let j=0;j<5;j++){
   const a=j*2.4
   b(x+.165*cos(a),.17,z+.165*sin(a),.19,.41,.18,wood,-a,.64)
  }
 }
 // Pavement, zebras, striped kerbs, cross streets.
 b(0,-.82,76,72,1.6,53,0xe4b787)
 b(0,-.04,82.3,6.05,.098,37.6,slate)
 for(const z of [69,86.2])b(0,-.035,z,30,.104,3.03,slate)
 for(let n=0;n<37;n++){
  const z=n+64
  if(Math.abs(z-69)<1.83||Math.abs(z-86.2)<1.83)continue
  if(n%2)b(0,.023,z,.094,.022,.96,ivory)
  for(let s of [-1,1]){
   b(2.82*s,.023,z,.097,.018,.98,ivory)
   b(3.01*s,.047,z,.21,.17,.99,n%2?ivory:0x3c4444)
  }
 }
 for(let z of [71.8,83.62,95.2])for(let j=-3;j<=3;j++)b(j*.72,.038,z,.39,.019,1.12,ivory)
 for(const s of [-1,1]){
  for(let j=0;j<4;j++){
   const x=s*(18+j*5.1),h=6+rnd()*12
   b(x,h/2,58,4.9,h,8,j%2?0xe69572:0xffcf93)
   for(let k=1;k<h-1;k+=1.38){
    b(x,k,62.05,4.28,.84,.15,ink)
    b(x,k-.4,62.27,4.62,.13,.63,ivory)
    for(const u of [-1,0,1])b(x+u*1.24,k,62.22,.13,1.05,.15,ivory)
   }
  }
  for(const z of [70,77,84,91,98]){
   if(s>0&&z>75)continue
   const h=4.8+rnd()*6,x=s*20
   b(x,h*.5,z,6,h,6.96,z%2?ivory:0xd3985c)
   for(let j=1;j<h-.5;j+=1.32){
    b(x-s*3,j,z,.12,.83,5.95,ink)
    b(x-s*3.32,j-.41,z,.82,.15,6.66,ivory)
   }
  }
 }
 // Central station: arcades, clock, cupola and two belvederes.
 b(0,2.59,58.9,30,5.23,5.93,mint);wall(0,60.6,30,4.67,7)
 for(let j=-6;j<=6;j++){
  const x=j*2.25
  windowBay(x,61.95,1.76,2.23,ivy)
  b(x,4.23,62.02,1.33,.84,.19,shade)
  for(let k=-2;k<=2;k++)b(x+.255*k,4.24,62.14,.06,.89,.12,ivory)
 }
 for(let j=-7;j<7;j++){
  const x=(j+.5)*2.25
  b(x,1.58,62.53,.21,3.21,.23,ivy)
  for(let y of [.25,2.85])b(x,y,62.53,.36,.41,.37,shade)
  b(x,4.3,62.07,.21,1.71,.24,ivory)
 }
 for(let y of [3.48,5.05,5.34])b(0,y,62.1,30.4,.15,y<4?1.97:.66,y===3.48?shade:ivory)
 for(const x of [-11.23,11.23]){
  b(x,5.68,59.88,3.94,1.35,4.82,mint)
  b(x,6.38,59.88,4.17,.25,5.12,ivory)
  for(let j=-1;j<=1;j++)b(x+j*.95,5.79,62.31,.62,.83,.12,shade)
  dome(x,6.51,60,1.59,shade)
 }
 b(0,5.56,59.31,6.63,3.61,5.87,mint)
 for(let k of [-1,1]){
  b(k*3.03,4.15,62.35,.45,7.2,.43,ivory)
  b(k*2.05,5.52,62.34,.91,1.74,.28,shade)
  b(k*2.05,5.52,62.5,.08,1.74,.07,ivory)
  b(k*1.62,7.83,62.48,3.56,.29,.38,ivory,0,-k*.33)
 }
 b(0,7.15,59.25,7.12,.28,6.52,ivory)
 dome(0,7.47,59.28,2.98,0x297462)
 // Wide central arch, radial fanlight and symmetrical gallery rails.
 windowBay(0,62.65,4.35,3.69,shade)
 arch(0,3.69,62.88,2.38,ivory)
 for(let i=-4;i<=4;i++){
  const a=i*pi/10
  b(1.04*sin(a),3.69+1.04*cos(a),62.86,.065,2.12,.08,ivory,0,-a)
 }
 for(const k of [-1,1]){
  b(k*2.39,1.88,62.86,.28,3.76,.32,ivory)
  b(k*2.39,3.6,62.86,.48,.28,.44,ivory)
  b(k*9.17,3.99,62.86,11.68,.1,.12,ivory)
  for(let i=0;i<37;i++)b(k*(3.45+i*.316),3.76,62.84,.07,.42,.1,ivory)
 }
 sign(0,6.67,62.98,'CFM   •   MAPUTO','CFM   •   MAPUTO',4.38)
 // Market, the fictional Horizonte office, a street bakery and food stalls.
 for(let s of [-1,1]){
  const x=9.21*s
  b(x,1.79,79.85,10.34,3.58,4.11,s<0?0xffc870:0x69aab0)
  wall(x,79.86,10.47,4.56,5.8)
  for(let j=-2;j<=2;j++)windowBay(x+j*1.98,81.97,1.43,1.91,s<0?ivy:ivory)
  b(x,3.46,79.95,10.86,.29,4.83,ivory)
  if(s<0){
   b(x,3.77,80,3.72,1.85,4.58,0xe3a148)
   b(x,4.72,80,3.99,.22,4.94,ivory);b(x,5.06,80,3.49,.56,4.45,ivory)
   for(const side of [-1,1]){
    b(x+side*1.8,4.34,82.28,.19,2.11,.25,ivory)
    b(x+side*1.8,5.43,82.28,.31,.21,.34,ivy)
   }
   for(let i=-2;i<=2;i++)b(x+i*.45,4.27,82.31,.29,.65,.11,ivy)
   for(let i=0;i<4;i++)b(x,5.41+i*.17,80,3.94-i*.69,.19,4.73-i*.78,ivy)
   sign(x,3.74,82.53,'MERCADO CENTRAL','CENTRAL MARKET',4.76,'#9c3f24')
  }else{
   for(let j=0;j<3;j++){
    b(x,4.24+1.44*j,79.8,10.04,1.39,4,ink)
    b(x,4.93+1.44*j,79.8,10.65,.16,4.73,ivory)
    for(let k=-8;k<=8;k++)b(x+k*.59,4.24+1.44*j,81.94,.14,1.4,.36,0x56a7a7)
   }
   sign(x,3.26,82.5,'HORIZONTE','HORIZONTE',4.53, '#193c59')
  }
  for(let j of [0,1]){
   const u=s*(6.41+j*5.35)
   b(u,1.36,90,5.24,2.75,4.23,j?0xe8a84c:0xc55a3a);wall(u,90.1,5.24,4.34)
   b(u,1.34,92.15,4.5,2.21,.17,ink)
   for(let k=-5;k<=5;k++){
    const col=k%2?ivory:s>0?skyBlue:brick
    b(u+k*.488,2.83,90.31,.49,.13,5.46,col,0,0,.083)
    b(u+k*.488,2.41,92.97,.49,.36,.11,col)
   }
   b(u,.66,92.31,4.53,.91,.86,wood)
   for(let k=-4;k<=4;k++){
    b(u+k*.45,1.27,92.41,.4,.25,.48,s<0?orange:[gold,red,leaf][(k+6)%3])
    b(u+k*.45,1.49,92.41,.28,.23,.31,s<0?0xf5c567:[orange,red,leaf][(k+6)%3])
   }
   const word=s<0?(j?'PADARIA':'FOTO ÍRIS'):(j?'BANCA 14':'TOMÁS')
   sign(u,3.12,92.98,word,s<0&&j?'BAKERY':s>0&&j?'STALL 14':word,3.58)
  }
 }
 for(let s of [-1,1]){
  b(9.32*s,.008,74.24,10.7,.054,5.87,0x87a549)
  for(let x of [5,10,14])tree(x*s,76.45,3.34+x*.066)
  for(let x of [7.8,11.2]){
   b(x*s,.39,72.19,2.31,.27,.62,wood);b(x*s,.79,71.99,2.31,.62,.14,wood);wall(x*s,72.16,2.32,.58,1)
  }
  palm(14.36*s,66.94,4.7)
 }
 // Blue line stopping flags.
 for(const [x,z] of [mpExtras[7],mpExtras[8]]){
  b(x,1.21,z-.84,.12,2.56,.13,shade)
  b(x,2.45,z-.84,2.65,.83,.16,skyBlue)
  sign(x,2.45,z-.735,'01  •  CHAPA','01  •  BUS',2.58,'#145287')
 }
 refreshStreetSigns();flush()
 baixa85(trees85)
 const supper=group(scene,11.85,0,82.91)
 b(0,.87,0,4.04,.14,.97,wood)
 for(let s of [-1,1])b(1.73*s,.45,0,.16,.86,.73,wood)
 for(let i=0;i<3;i++){
  b((i-1)*1.23,.96,0,.98,.05,.76,[skyBlue,brick,teal][i])
  b((i-1)*1.23,1.04,0,.58,.14,.52,ivory)
  b((i-1)*1.23,1.15,0,.47,.11,.38,[orange,brick,leaf][i])
 }
 flush(supper)
 const frames=[]
 for(let j=0;j<3;j++){
  const panel=group(scene,0,1.68,62.93)
  b(0,0,0,3.51,2.52,.19,wood);b(0,0,.12,3.26,2.29,.13,[0xffbb61,0x86c7bd,0x94cce2][j])
  b(0,-.88,.24,3.21,.44,.12,shade)
  if(j===0)for(let i=0;i<3;i++)b(.6,-.48+i*.28,.23,1.4-i*.36,.21,.09,0xb54e24)
  if(j===1){b(0,-.12,.23,1.36,1.03,.1,ivy);b(-.95,.17,.23,.92,.21,.11,shade,0,-.72);b(.87,.02,.23,.33,.59,.12,ivory)}
  if(j===2){b(.64,-.08,.24,1.19,.78,.1,ivory);for(let k=0;k<6;k++)b(.26+k*.14,-.1,.32,.057,.57,.06,ink)}
  flush(panel)
  const person=group(panel,-.71,-.14,.31)
  b(0,-.22,0,.81,.78,.12,j?skyBlue:ivory);b(0,.42,0,.68,.61,.13,0x874225);b(0,.79,0,.91,.24,.15,j?ink:ivory)
  flush(person);frames.push({person,panel})
 }
 const bus=minibus(2).model
 mpScene={frames,supper,bus,to:16,elapsed:0}
 mpRefresh()
 for(let i of [0,1,2,3,4,8,9,10,11,12,13,14]){
  const [x,z]=i<5?mpStops[i]:mpExtras[i-8]
  resident(x+(x<0?-.78:.78),z-.48,i%5,i%4,i%4,i%2,'visitor',x<0?.33:-.33)
 }
 wanderer(3.71,80,1.24,1);wanderer(-3.6,90.76,1.48,3)
}
