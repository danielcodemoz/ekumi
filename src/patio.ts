let mtScene=null
function mtUpdate(){
 if(!mtScene)return
 mtScene.chairs.forEach((o,i)=>o.visible=game.seatStyle===i+1)
 mtScene.courts.forEach((o,i)=>o.visible=game.yard===i)
}
function matolaTown(){
 const ivory=0xfff7db,terra=0xb74829,tealWall=0x086762,glass=0x235367,asphalt=0x514e49,amber=0xf3a225
 const sign=(x,y,z,p,e,w,col='#14534f')=>nameBoard(x,y,z,p,e,w,col)
 b(0,-.6,78.5,63,1.16,46,0xe5a769)
 b(0,-.65,55.6,64,1.14,13.4,0xb4a15a)
 b(0,-.082,57.7,5.96,.066,5.4,asphalt)
 for(let j=-7;j<=7;j++){
  const x=j*3.8
  if(!j)continue
  b(x,1.27,57.91,3.79,2.65,.26,j%2?0xdfa258:0xc5673c)
  b(x,2.64,57.91,3.86,.17,.47,ivory)
  b(x-1.82,1.38,57.91,.26,2.87,.46,ivory)
  if(j%3===0)for(let k=0;k<6;k++)b(x+1.5*sin(k),3.13+sin(j+k),56.9,2.37,1.41,1.74,k%2?0x628940:0x819740,k)
 }
 for(let j=-1;j<=1;j++)b(j*1.18,.62,59.55,.33,1.24,.33,terra)
 b(0,.99,59.55,2.9,.14,.25,ivory)
 b(0,-.04,80.6,5.96,.097,41,asphalt)
 for(let z of [74.5,86])b(0,-.036,z,30,.1,3.3,asphalt)
 for(let i=0;i<40;i++){
  const z=60.6+i
  if(Math.abs(z-74.5)<2.2||Math.abs(z-86)<2.3)continue
  if(i%2)b(0,.024,z,.1,.014,.99,ivory)
  for(let s of [-1,1]){
   b(2.78*s,.016,z,.072,.012,1,ivory)
   b(s*3.02,.063,z,.21,.15,.99,i%2?ivory:terra)
  }
 }
 for(let z of [83.7,88.2,77])for(let i=-3;i<=3;i++)b(.71*i,.024,z,.4,.019,.95,ivory)
 // Workshop with a sawtooth roof, striped aprons and timber racks.
 b(-9,1.68,79.9,10.7,3.37,4.6,terra);wall(-9,79.9,10.7,4.9,4)
 for(let i=0;i<3;i++){
  const x=-12.5+i*3.48
  b(x,3.84,79.97,3.42,1.1,4.68,0xde883d)
  b(x,4.32,79.95,3.72,.17,5.14,0x7a3928,0,.26)
  b(x,3.99,82.34,2.92,.52,.12,glass)
  for(let j=-2;j<=2;j++)b(x+j*.56,4,82.43,.07,.62,.08,ivory)
  b(x,1.31,82.26,2.96,2.63,.1,0x562c20)
  for(const s of [-1,1])b(x+1.46*s,1.28,82.39,.13,2.59,.18,ivory)
  if(i!==2)for(let j=0;j<5;j++)b(x, .32+j*.35,82.5,2.66-j*.12,.24,.34,j%2?amber:0xb2632a)
 }
 b(-9,2.68,82.56,10.94,.18,1.12,tealWall)
 sign(-8.9,3.21,82.65,'OFICINA DA LINA','LINA’S WORKSHOP',5.8,'#88311e')
 // White arts building with a wraparound gallery and a ceramic mural.
 b(9,2.68,79.7,10.62,5.37,4.6,ivory);wall(9,79.7,10.62,4.95,5.45)
 b(9,3.95,82.09,10.26,1.57,.23,glass)
 for(let j=0;j<14;j++)b(4.2+j*.74,4.05,82.18,.12,2.04,.51,ivory)
 for(const y of [2.91,5.33])b(9,y,79.96,11.24,.26,5.59,ivory)
 for(const x of [4,9.1,14])b(x,1.38,82.48,.34,2.8,.45,ivory)
 b(11.64,1.29,82.2,3.16,2.58,.21,glass)
 for(let i=0;i<16;i++)for(let j=0;j<9;j++){
  const a=i-5,d=j-5
  const tone=a*a+d*d<=8?amber:j<2+1.7*sin(i*.53)?tealWall:j<4+1.4*sin(i*.53)?0x2d96ad:(i+j)%6<3?terra:0xe86d39
  b(4.44+.276*i,.21+j*.282,82.19,.273,.278,.15,tone)
 }
 for(let i=0;i<3;i++){
  const x=6.07+i*.78,y=1.29+sin(4*i)*.28
  b(x,y+.52,82.32,.29,.32,.12,0x492a27);b(x,y,82.32,.37,.65,.12,i%2?amber:ivory)
  for(const k of [-1,1])b(x+k*.31,y+.19,82.32,.12,.68,.1,0x492a27,0,k*.79)
 }
 sign(9,3.07,82.83,'MATOLA  •  ARTES','MATOLA  •  ARTS',5.48)
 // House and covered neighbourhood assembly.
 for(let s of [-1,1]){
  const x=s*9
  wall(x,90,10.42,4.47,3.42);b(x,1.46,90,10.42,2.97,4.42,s<0?0xffda77:0x379185)
  for(let i=0;i<3;i++){
   const u=x+(i-1)*3.28
   b(u,i===2?1.14:1.51,92.29,2.16,i===2?2.32:1.28,.17,i===2?tealWall:glass)
   for(let j=-1;j<=1;j++)b(u+j*.89,1.48,92.41,.062,1.37,.08,ivory)
  }
  for(let j=0;j<34;j++)b(x+(j-16.5)*.328,3.05,90.35,.324,.19,5.45,s>0?(j%2?amber:ivory):terra,0,0,.066)
  for(let j=0;j<4;j++)b(x+(j-1.5)*3.46,1.39,92.79,.15,2.79,.17,ivory)
  sign(x,2.62,93.11,s<0?'PÁTIO DA LÍDIA':'CLUBE DO BAIRRO',s<0?'LÍDIA’S YARD':'COMMUNITY CLUB',4.59)
 }
 // Warehouses, conveyor gantries, silos and chimneys beyond the play area.
 for(let j=0;j<9;j++){
  const x=(j-4)*5.8
  b(x,2.24,49,5.75,4.5,9,j%2?0x9da9a1:0xaba092)
  b(x,4.54,49,5.75,.29,9.3,0x4e7172)
  if(j>4){
   for(let k=0;k<9;k++)b(x,5.68,52,4.43,11.48,.91,k%2?0xc3b795:0xdbcaa4,k*pi/9)
   for(let k=0;k<6;k++)b(x,11.4+k*.24,52,4.6-.74*k,.29,4.6-.74*k,0x668484)
  }else if(j<3){
   const h=10+3*j
   b(x,h*.5,50,1.44,h,1.44,terra)
   for(let k=0;k<3;k++)b(x,h-.5-k*1.7,50,1.49,.76,1.49,ivory)
  }
 }
 b(9,13,52,26,.44,.83,glass)
 for(let x=-3;x<23;x+=5)b(x,6.5,52,.32,13,.33,glass)
 for(let s of [-1,1]){
  for(let z of [61.8,70.1,80,93]){
   const x=s*(z<76?13.63:16.37)
   b(x,1.89,z,.45,3.8,.42,wood);wall(x,z,.52,.55)
   for(let j=0;j<7;j++)b(x+sin(j*3)*1.26,3.42+sin(j)*.65,z+cos(j*3)*1.14,2.14,1.39,2.4,[0x497e42,0x849535,0x689644][j%3],j)
  }
  b(s*9,1.38,70.5,3.2,2.8,.23,0xce833b);wall(s*9,70.5,3.2,.23)
  sign(s*9,2.2,70.67,s>0?'PORTÃO':'PÁTIO',s>0?'GATE':'YARD',3.06)
  for(let i=0;i<10;i++)b(s*9+(i-4.5)*.31,1.04,70.71,.23,1.1,.11,i%2?tealWall:ivory)
 }
 refreshStreetSigns();flush()
 const chairs=[],courts=[]
 for(let k=0;k<2;k++){
  const o=group(scene,-11,0,93.17),h=k?.83:.58,col=k?terra:tealWall
  for(let i of [-1,1])for(let j of [-1,1])b(.33*i,h/2,.32*j,.112,h,.11,wood)
  b(0,h,0,.91,.16,.91,col)
  for(let i of [-1,1])b(i*.33,h+.5,-.33,.11,.91,.11,wood)
  for(let j=0;j<3;j++)b(0,h+.48+j*.2,-.33,.88,.14,.12,col)
  flush(o);chairs.push(o)
 }
 for(let v=0;v<4;v++){
  const o=group(scene)
  for(const s of [-1,1]){
   const x=s*8.35
   if(!v){for(let i=0;i<8;i++)b(x-2+.52*i,.15,66,.28,.29,1.42,wood);continue}
   b(x,.017,65.75,9.44,.09,9.22,0x73a454)
   if(v===1||v===3&&s<0){
    for(const k of [-1,1]){
     b(x+4.16*k,.072,65.73,.09,.018,8.39,ivory);b(x,.072,65.73+k*4.14,8.38,.018,.09,ivory)
     for(let a of [-1,1])b(x+1.37*a,.86,65.73+k*3.95,.1,1.68,.1,ivory)
     b(x,1.72,65.73+k*3.95,2.81,.11,.1,ivory)
    }
    b(x,.072,65.73,8.38,.018,.084,ivory)
    for(let i=0;i<16;i++)b(x+1.19*cos(i*pi/8),.073,65.73+1.19*sin(i*pi/8),.11,.02,.49,ivory,-i*pi/8)
   }else{
    b(x,.074,65.73,1.57,.05,9.22,0xe6c898)
    for(const k of [-1,1])for(let j=-1;j<=1;j++){
     b(x+k*2.66,.27,65.73+j*2.61,2.75,.48,1.74,0x477242)
     for(let i=0;i<8;i++)b(x+k*2.66+sin(i*7)*1.08,.56,65.73+j*2.61+cos(i*7)*.57,.25,.17,.25,i%2?amber:ivory)
    }
   }
  }
  flush(o);courts.push(o)
 }
 mtScene={chairs,courts};mtUpdate()
 for(const [j,i] of [0,1,2,3,4,8,9,10,11,12].entries()){
  const [x,z]=i<5?mtStops[i]:mtExtras[i-8]
  resident(x+(x>0?.82:-.82),z-.37,j%4,j%4,(j+1)%4,j%2,'visitor',x<0?.4:-.4)
 }
 wanderer(3.51,80.45,1.18,2);wanderer(-3.48,88.4,1.55,1)
}