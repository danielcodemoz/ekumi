// Act I. Compact walkable neighbourhoods, linked by the public transport desks.
function storyState(){
 return {startedRide:false,heard:false,area:2,bagFound:false,clock:false,trust:0,stall:false,met:false,answer:0,
  modelStep:0,blueMark:false,stamps:0,bike:false,tracks:0,broadcast:0,
  beds:0,rattle:false,wood:0,clay:0,fibre:0,crafted:false}
}
function storyValid(g){
 const int=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max
 for(const [k,m] of Object.entries({area:23,trust:2,answer:2,modelStep:3,stamps:7,tracks:3,broadcast:2,beds:2,wood:12,clay:6,fibre:6}))if(!int(g[k],m))return false
 if(g.crafted&&!g.bought||g.trust&&(!g.clock||!g.bagFound)||g.bike&&(!g.startedRide||g.stamps!==7)||g.broadcast&&g.tracks!==3)return false
 const [x,z]=centre(g.area)
 return g.area>=2?(Math.abs(g.x-x)<19&&Math.abs(g.z-z)<23||g.area>=18&&g.area<20&&onPier(g.x,g.z)||inQuarter(g.area,g.x,g.z)):g.area===1?g.x>=-74&&g.x<=-32:Math.abs(g.x)<=13
}
function centre(id){if(id>=5)return [0,82];return [[0,0],[-55,10],[62,0],[62,-79],[-55,-85]][id]}
const town=()=>game.area>=2
function region(id=game.area){if(id>=5)return northCities[id-5];return ['Ilha de Moçambique',L('Baía do Pomar','Orchard Bay'),'Entreáguas','Mossuril','Nampula'][id]}
function stops(){
 if(game.area>=5)return northStops()
 const [x,z]=centre(game.area)
 return [
  [[1.6,11],[0,-7],[-5,2],[6,-1],[-7,-8],[0,18]],
  [[-5,6],[6,4],[-6,-7],[6,-8],[10,11],[0,16]],
  [[-5,3],[0,-7],[7,-6],[6,5],[-7,-9],[0,16]]
 ][game.area-2].map(([a,b])=>[a+x,b+z])
}
function stopName(i){
 if(i===6)return districtName()
 if(game.area>=5)return northLabel(i)
 return [
 [L('Mala','Suitcase'),L('Relógio','Clock'),'Bina',L('Músico','Musician'),'Lia',L('Cais','Pier')],
 ['Salimo',L('Carimbo','Stamp'),L('Maré','Tide'),L('Fita','Ribbon'),L('Mata','Grove'),L('Chapa','Minibus')],
 ['Sara',L('Estúdio','Studio'),L('Antena','Aerial'),L('Linhas','Rail map'),L('Estação','Station'),L('Chapa','Minibus')]
 ][game.area-2][i]
}
function townFree(x,z){
 const [a,c]=centre(game.area),u=x-a,v=z-c
 if((game.area===22||game.area===23)&&z<76.6)return z>60&&Math.abs(x)<14.8&&!occupied(x,z)&&!blockers.some(r=>Math.abs(x-r.x)<r.w/2+.29&&Math.abs(z-r.z)<r.d/2+.29)
 if(game.area===21&&z<76.6)return ((z>59.7&&z<68.6&&Math.abs(x)<14.8)||z>=68.6&&(Math.abs(x)<2.47||!riding&&Math.abs(Math.abs(x)-10)<.92))&&!occupied(x,z)&&!blockers.some(r=>Math.abs(x-r.x)<r.w/2+.29&&Math.abs(z-r.z)<r.d/2+.29)
 if(game.area===20&&z<76.6)return (z>59.7&&z<66.5&&Math.abs(x)<14.8||z>=66.5&&Math.abs(x)<2.46)&&!occupied(x,z)&&!blockers.some(r=>Math.abs(x-r.x)<r.w/2+.29&&Math.abs(z-r.z)<r.d/2+.29)
 if(game.area>=18&&z<76.6)return !riding&&onPier(x,z)
 if([14,15].includes(game.area)&&riding&&isRoom(x,z))return false
 if([11,13].includes(game.area)&&v> -6&&v<0&&Math.abs(u)>2.28)return false
 if([5,6,17].includes(game.area)&&v< -5.4&&Math.abs(u)>=13.95)return false
 return (inQuarter(game.area,x,z)||Math.abs(u)<14.8&&v> -15&&v<(game.area===2?10:18.5)||game.area===2&&Math.abs(u)<2.42&&v>=10&&v<20)&&
  !occupied(x,z)&&!blockers.some(r=>Math.abs(x-r.x)<r.w/2+.29&&Math.abs(z-r.z)<r.d/2+.29)
}
function townSpawn(){
 const [a,c]=centre(game.area)
 game.x=a;game.z=c+(game.area===2?15.6:16);game.yaw=0
}
const cityPlaques=[]
function enamel(x,y,z,word,w,ink='#fff5d4',bg='#085251'){
 const cv=document.createElement('canvas');cv.width=512;cv.height=96
 const ct=cv.getContext('2d')
 ct.fillStyle=bg;ct.fillRect(0,0,512,96);ct.fillStyle=ink;ct.font='900 62px Segoe UI, sans-serif'
 ct.textAlign='center';ct.fillText(word,256,70,484)
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace
 const plaque=new T.Mesh(new T.PlaneGeometry(w,w*96/512),new T.MeshBasicMaterial({map}))
 plaque.position.set(x,y,z);scene.add(plaque)
 const english={'CENTRO COMUNITÁRIO':'COMMUNITY CENTRE','RÁDIO  •  91.7':'RADIO  •  91.7'}[word]
 if(english)cityPlaques.push(()=>{
  ct.fillStyle=bg;ct.fillRect(0,0,512,96);ct.fillStyle=ink;ct.fillText(L(word,english),256,70,484);map.needsUpdate=true
 })
}
function kiosk(x,z,accent){
 wall(x,z,3,1.46,2.6)
 b(x,.5,z,3,1,1.32,wood)
 for(let j of [-1,1])b(x+j*1.38,1.58,z,.11,2.5,.11,dark)
 for(let j=0;j<9;j++)b(x+(j-4)*.37,2.81,z,.37,.23,2.24,j%2?white:accent,0,0,.12)
 for(let j=0;j<3;j++){basket(x-.92+j*.92,1,z);b(x-.92+j*.92,.64,z+.68,.78,.5,.06,[teal,gold,red][j])}
}
function tower(x,z,radio){
 wall(x,z,5,4,8)
 b(x,3.41,z,4.7,6.88,4,0xffdb99)
 for(const y of [.34,3.24,6.9])b(x,y,z,5.2,.32,4.3,white)
 for(const i of [-1,1])b(x+i*2.06,3.46,z+2,.4,6.5,.25,white)
 b(x,1.31,z+2,1.84,2.57,.17,teal)
 for(let j=0;j<7;j++)b(x,7.15+.22*j,z,5.35-.69*j,.25,4.8-.6*j,red)
 if(radio){
  for(let j=0;j<11;j++)b(x,8.62+j*.54,z,.2,.55,.2,j%2?red:white)
  for(let j=0;j<4;j++)b(x,10+j,z,2.6-j*.39,.13,.12,white)
  b(x,5.05,z+2,3.5,2.45,.18,0x123745)
  for(let j=-5;j<=5;j++)b(x+.28*j,5.05,z+2.12,.14,.3+1.37*Math.abs(sin(j*1.2+.62)),.08,gold)
 }else{
  for(let i=0;i<2;i++)b(x,5.13,z+2.08+i*.06,3.24-i*.25,3.24-i*.25,.14,i?white:teal)
  for(let i=0;i<12;i++)b(x+sin(i*pi/6)*1.24,5.13+cos(i*pi/6)*1.24,z+2.23,.14,.23,.08,dark,0,-i*pi/6)
  for(let [ang,r] of [[17*pi/30,1.14],[5.28*pi/6,.73]])b(x+sin(ang)*r*.5,5.13+cos(ang)*r*.5,z+2.32,.12,r,.13,dark,0,-ang)
 }
}
const luggage=group()
b(0,.41,0,1.25,.78,.52,0xb24a22)
for(let j of [-1,1]){b(j*.39,.41,0,.13,.8,.55,0x59271c);b(j*.39,.57,.29,.15,.17,.06,gold);b(j*.17,.88,0,.08,.18,.1,dark)}
b(0,.97,0,.4,.08,.1,dark);b(.13,.47,.29,.27,.33,.03,white,0,.26);flush(luggage)
luggage.position.set(63.6,.025,11);wall(63.6,11,1.24,.5,.8)
function neighbourhood(id){
 const [x,z]=centre(id),dock=id===2,city=id===4
 b(x,-.74,z-3,32,1.48,dock?26:46,city?0xd7a769:0xf3c580)
 b(x,.004,z+(dock?0:3),4,.017,dock?20:33,city?0x87858a:0xffda96)
 for(let j=0;j<160;j++)b(x-15+rnd()*30,.017,z-14+rnd()*(dock?23:31),.14+rnd()*.5,.012,.2,pick(paving))
 for(let side of [-1,1]){
  for(let j=0;j<3;j++)house(x+side*12.45,z-12+j*7.1,5.25,5.7,city?6+j:3.5+(j%2)*1.5,[teal,0x175594,red][j],j===1)
  for(let j=0;j<3;j++)palm(x+side*[8.7,8.2,4.9][j],z-12+9*j,4.4+rnd()*1.8)
  for(let j=-1;j<=1;j++)flowers(x+side*8.8,z+j*3.6)
  if(!dock){
   for(let k=0;k<8;k++)b(x+side*(13+rnd()*16),1.2,z-19-rnd()*9,8,4+rnd()*8,8,pick([0x879554,0x587958,0x9b985e]))
   for(let k=0;k<6;k++)b(x+side*1.4,.031,z+1+k*3,.11,.019,1.45,white)
  }
 }
 for(let i=-9;i<=9;i++){
  b(x+i*.9,4.6+i*i*.005,z+4,.91,.054,.051,dark)
  b(x+i*.9,4.33+i*i*.005,z+4,.48,.48,.06,[red,gold,teal,white][(i+9)%4],0,.785)
 }
 if(dock){
  for(let j=0;j<30;j++)b(x,-.18,z+10.17+j*.35,5.35,.36,.34,j%3?wood:0xbe7542)
  for(let j of [-1,1])for(let k=0;k<4;k++)b(x+j*2.57,.04,z+10.3+k*3.2,.26,1.25,.28,dark)
  tower(x,z-10,false);enamel(x,3.28,z-7.75,'ENTREÁGUAS',5.7)
  kiosk(x+6,z-2.45,gold);kiosk(x-5,z+.54,teal);enamel(x-5,2.51,z+1.76,'CENTRO COMUNITÁRIO',3.9)
  for(let j=0;j<4;j++)b(x-6+j*.41,.022,z-5.5,.4,.024,4.1,0x8fa946)
  for(let j=0;j<4;j++)b(x-5.6,.022,z-4.6+j,5,.026,.55,0x97b65c)
  flush();boat(x-5,z+15,.27);boat(x+9,z+14,-.4)
 }else{
  // Local minibus, wheels, painted stripe and roof rack.
  wall(x-4,z+15,2.7,5.4,2.6)
  b(x-4,1.39,z+15,2.63,2.09,5.32,white)
  b(x-4,1.03,z+15,2.69,.29,5.36,teal)
  b(x-4,1.86,z+17.69,2.32,.87,.08,0x184555)
  for(let j of [-1,1]){
   for(let k of [-1,1])b(x-4+1.28*j,.5,z+15+1.72*k,.31,.94,.91,0x302a29)
   for(let k=-1;k<3;k++)b(x-4+j*1.33,1.84,z+14.4+k*1.23,.05,.87,1.08,0x254655)
   b(x-4+j*.82,.78,z+17.73,.52,.24,.09,gold)
  }
  enamel(x-4,2.55,z+17.77,region(id).toUpperCase(),2.8)
  kiosk(x+6,z+2.46,red)
  if(city){
   tower(x,z-10,true);enamel(x,3.28,z-7.75,'RÁDIO  •  91.7',5.3)
   for(let j=0;j<18;j++)b(x+7,.45+j*.64,z-6,.28,.66,.28,j%2?white:red)
   wall(x+7,z-6,.4,.4)
   for(let j=-15;j<=15;j++)b(x+j,.04,z-14,.45,.1,2.6,wood)
   for(let j of [-1,1])b(x,.15,z-14+j*.89,31,.13,.14,0x383839)
   enamel(x-6,2.57,z-10,'NAMPULA',4)
   b(x-6,1.23,z-10,.14,2.5,.2,wood)
  }else{
   house(x,z-12,9,5,3.7,teal);enamel(x,3.45,z-9.37,'MOSSURIL',5.6)
   kiosk(x+6,z-9.7,teal)
   for(let j=0;j<7;j++)b(x-6,.23+.37*j,z-7.8,.42,.37,.32,j%2?red:white)
   wall(x-6,z-7.8,.4,.4)
   for(let j of [0,1,2])b(x+10, .21+j*.22,z+11,2,.22,.32,wood)
   for(let j of [-1,1])for(let k=0;k<12;k++)b(x-5+j*.85+cos(k*pi/6)*.56,.61+sin(k*pi/6)*.56,z+4.96,.12,.32,.12,dark,0,k*pi/6)
   b(x-5,.94,z+4.96,1.8,.13,.12,red);b(x-5.7,1.21,z+4.96,.14,1.25,.1,teal,0,.18);b(x-4.48,1.28,z+4.96,.52,.12,.28,dark)
  }
 }
 flush()
}
for(let id=2;id<=4;id++)neighbourhood(id)
resident(57,2,1,1,2,1,'bina',.64);resident(68,-1,2,0,3,0,'music',-.7);resident(55,-8,3,3,1,1,'lia',.47)
resident(57,-73,2,0,1,0,'salimo',.65);resident(-60,-82,3,2,3,1,'sara',.6)
resident(68,-75,1,3,0,1,'post',-.5);resident(-49,-80,1,0,1,0,'clerk',-.8)
function relight(){
 cityPlaques.forEach(update=>update())
 loadRegion();heritageStage();dressStreets()
 const [x,z]=centre(mode==='create'?0:game.area)
 sun.position.set(x-19,26,z-39);sun.target.position.set(x,0,z-5)
 setDistrictLight();dryTint=scene.fog.color.getHex();dryMist=scene.fog.density
 renderer.shadowMap.needsUpdate=true
}
const bicycle=group()
for(const j of [-1,1]){
 for(let k=0;k<12;k++)b(0,.375+.336*cos(k*pi/6),j*.58+.336*sin(k*pi/6),.097,.104,.186,0x232237,0,0,-k*pi/6)
 b(0,.546,j*.351,.12,.12,.72,red,0,0,j*.55)
 b(0,.74,j*.56,.077,.8,.08,teal)
}
b(0,.76,0,.127,.13,1.15,teal);b(0,1.18,.56,.83,.095,.091,dark);b(0,1,-.17,.23,.115,.42,wood)
flush(bicycle);bicycle.visible=false
function cyclePose(){
 bicycle.visible=riding&&!motor&&!building
 if(!bicycle.visible)return
 bicycle.position.copy(hero.root.position);bicycle.rotation.y=hero.root.rotation.y
 hero.body.position.y+=.125
 hero.body.rotation.x=.14
 for(let j=0;j<2;j++){
  hero.legs[j].rotation.x=-.84+cos(step*.6+j*pi)*.36
  hero.arms[j].rotation.x=-.86
 }
}
