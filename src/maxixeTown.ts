// The passenger pier is on the axis of the road. Keep the central lane open to traffic.
let maxixeScene=null,sixClock=0,sixStep=-1
function maxixeTown(){
 const lime=0xfff3d8,ink=0x123f50,lagoon=0x078889,sienna=0xb64122,skyBlue=0x387795,saffron=0xffb42a
 const sign=(x,y,z,pt,en,w,c='#174858')=>nameBoard(x,y,z,pt,en,w,c)
 b(0,-.85,89,31,1.69,24.8,0xe3b781)
 b(0,-.46,76.66,31,.86,.36,0xa78061)
 b(0,.004,89,5.28,.018,24.77,0x656267)
 b(0,.002,86.41,30.98,.018,2.84,0x94705c)
 for(let j=0;j<22;j++){
  const z=77.1+j*1.11
  if(j%2)b(0,.023,z,.11,.02,.62,white)
  for(let k of [-1,1]){
   if(j<7||j>9)b(2.74*k,.079,z,.22,.16,1.084,j%2?lime:0x263948)
   b(2.42*k,.023,z,.082,.024,1.1,saffron)
  }
 }
 for(let x=-2;x<=2;x+=.58)b(x,.025,85.3,.32,.02,1.19,lime)
 for(let j=0;j<148;j++){
  let x=rnd()*30-15,z=77+rnd()*23
  if(Math.abs(x)>3)b(x,.009,z,.14+rnd()*.43,.019,.09,pick([0xf9cc91,0xeeb36e,0xc58f5d]))
 }
 // Layered mangrove silhouettes, pale sandbanks and houses on the far shore.
 for(let i=0;i<54;i++){
  const x=i*1.55-41,z=40+3*cos(i*.26)
  b(x,-.37,z,1.68,1.14,4+rnd()*2,0xefcc89)
  b(x,.41,z-1.5,2,.98+rnd()*1.56,3.01,pick([0x4a833d,0x298058,0x668d3c]))
  if(i%4===0){
   b(x,.76,z+.66,1.76,1.36,1.94,lime);b(x,1.56,z+.66,2.12,.26,2.21,red)
  }
 }
 // Covered waiting room with stepped eaves and concrete piles.
 b(0,-.17,66.7,4.22,.35,20.04,0xe2c39b)
 for(let j=0;j<50;j++)b(0,.01,56.94+j*.398,4.06,.024,.386,j%3?0xdab18a:0xe6bd97)
 for(let k of [-1,1]){
  for(let j=0;j<=12;j++){
   const z=56.9+j*1.625
   b(k*2.04,.03,z,.2,1.99,.2,lime)
   b(k*2.04,1.04,z,.25,.15,.25,sienna)
   b(k*2.04,-.42,z,.33,.82,.34,0x686255)
  }
  for(let y of [.45,.86])b(k*2.04,y,66.66,.094,.084,19.62,skyBlue)
  for(let z of [64,66.5,69,76.68]){
   b(k*2.04,1.84,z,.19,3.69,.21,lagoon)
   b(k*1.76,2.93,z,.12,1.11,.16,lime,0,-k*.62)
  }
  b(1.14*k,3.78,66.51,2.51,.15,6.53,skyBlue,0,-k*.26)
  for(let j=0;j<17;j++)b(k*1.14,3.89,63.48+j*.377,2.53,.095,.065,0x86bec2,0,-k*.26)
 }
 b(0,3.42,76.69,4.91,1.1,.26,ink)
 sign(0,3.42,76.84,'MAXIXE','MAXIXE',4.56);sign(0,3.42,76.54,'MAXIXE','MAXIXE',4.56)
 scene.children[scene.children.length-1].rotation.y=pi
 b(0,.72,56.81,4.08,.12,.11,lagoon)
 // Cultural association. A shaded rehearsal patio under the upper gallery.
 const ax=-9.12
 b(ax,2.64,78.56,10.56,5.27,3.31,0xffca75)
 b(ax,.16,79.73,10.89,.33,5.68,0xb7613b);wall(ax,79.7,10.96,5.68,6)
 b(ax,1.83,80.28,9.95,2.98,.18,0x126664)
 b(ax,3.37,79.86,11.33,.34,6.21,lime)
 b(ax,4.36,81.09,10.7,2.18,2.21,0xffd589)
 b(ax,5.66,79.78,11.28,.28,5.97,lime);b(ax,5.89,79.78,11.09,.19,5.83,lagoon)
 for(let j=0;j<13;j++){
  const x=ax+(j-6)*.772
  b(x,4.54,82.23,.68,1.36,.15,ink)
  b(x,4.54,82.42,.14,1.83,.57,lime,-.38)
  for(let n=0;n<3;n++)b(x,4.21+n*.34,82.32,.68,.067,.08,0x6cabaa)
  if(j%2)b(x,3.78,82.56,.69,.35,.13,j%4===1?sienna:lagoon)
 }
 for(const s of [-1,1]){
  b(ax+s*5.04,1.76,82.17,.35,3.2,.37,lime)
  b(ax+s*5.04,.63,82.17,.49,.9,.49,lagoon)
  for(let j=0;j<7;j++)b(ax+s*5.35,4.42,77+j*.75,.13,1.36,.45,ink)
 }
 for(let j=0;j<7;j++)b(ax+(j-3)*1.43,4.28,76.84,1.04,1.29,.14,lagoon)
 for(let j=0;j<21;j++){
  const x=ax+(j-10)*.434
  b(x,2.84,80.46,.36,.44+.37*cos(j*.98),.15,j%3?ochre:lime)
 }
 sign(ax,3.34,83.03,'ASSOCIAÇÃO CULTURAL','CULTURAL CENTRE',5.61,'#863623')
 // Two market stalls under a corrugated butterfly roof.
 b(9.12,.11,79.65,10.76,.22,5.55,0xbc7956)
 b(9.12,1.68,77.1,10.74,3.43,.29,0xf6ca80)
 wall(9.12,79.6,10.87,5.65,4)
 for(let k=0;k<2;k++){
  const x=k?11.84:6.43,c=k?sienna:lagoon
  for(let side of [-1,1]){
   for(let z of [77.14,82.07])b(x+side*2.46,1.96,z,.19,3.76,.22,ink)
   for(let i=0;i<14;i++){
    b(x+side*1.37,3.82,76.85+i*.434,2.97,.16,.445,i%3?0xc74725:0xdb6131,0,-side*.36)
   }
   b(x+side*1.37,3.83,82.78,2.97,.19,.17,lime,0,-side*.36)
  }
  b(x,3.26,82.78,5.48,.24,.29,ink)
  for(let j=-5;j<=5;j++)b(x+j*.463,2.99,82.77,.46,.42,.27,j%2?c:lime)
  sign(x,3.49,82.95,k?'B   PEIXE':'A   PEIXE',k?'B   FISH':'A   FISH',2.31,k?'#973e21':'#155659')
  for(let j=0;j<3;j++){
   const u=x-1.41+j*1.41
   b(u,.64,81.93,1.32,.9,.91,j===1?lime:c);b(u,1.1,81.93,1.27,.1,.85,0xc7e6de)
   for(let m=-1;m<=1;m++){
    const v=u+.366*m
    b(v,1.25,81.91,.24,.16,.59,0x80b6bc,.21);b(v-.082,1.24,81.56,.31,.1,.165,0xf07a35,.21)
    b(v+.069,1.32,82.11,.119,.053,.103,ink)
   }
  }
  for(let j=0;j<3;j++)b(x-1.39+j*1.39,1.51,77.34,.93,2.37,.14,c)
 }
 // Cargo counter and cold store. Each has an open, striped veranda.
 for(let s of [-1,1]){
  const x=s*9.77,c=s<0?sienna:skyBlue
  b(x,1.51,89.92,7.45,3.02,3.37,c);b(x,3.18,90.11,7.97,.32,4.16,lime)
  wall(x,89.9,7.68,3.56)
  for(let j=0;j<5;j++)b(x+(j-2)*1.33,1.37,91.65,1.03,2.25,.16,ink)
  for(let j=-6;j<=6;j++){
   b(x+j*.58,2.69,92.21,.57,.19,1.34,j%2?c:lime,0,0,.25)
   b(x+j*.58,2.41,92.87,.57,.31,.11,j%2?c:lime)
  }
  sign(x,3.33,92.41,s<0?'ENCOMENDAS':'GELO',s<0?'PARCELS':'ICE',3.72,s<0?'#813728':'#185373')
  for(let j=-2;j<=2;j++){
   const u=x+j*1.08
   b(u,.396,92.11,.94,.81,.81,s<0?wood:0xd8edef);b(u,.84,92.11,.98,.12,.84,s<0?ochre:teal)
   b(u,.47,92.53,.29,.21,.04,s<0?white:skyBlue)
  }
  wall(x,92.06,5.42,.91,1)
  for(let [dx,z,h] of [[14.62,78.8,5.82],[14.44,87.2,6.1],[3.17,77.43,6.73],[13.8,97.4,5.6]])palm(s*dx,z,h)
 }
 // Painted information booth and a sheltered telephone with a hanging handset.
 b(-4.48,.59,88.02,2.17,1.17,.88,lagoon);wall(-4.48,88,2.18,.91,1.1)
 for(let x of [-5.48,-3.46])b(x,1.41,88,.12,2.8,.13,ink)
 b(-4.48,2.64,88.21,2.64,.24,1.57,saffron)
 sign(-4.48,2.43,89.06,'BALCÃO','DESK',2.39)
 b(-4.47,1.32,94.47,1.83,2.64,.33,sienna);wall(-4.47,94.47,1.94,.66)
 b(-4.47,2.66,94.86,2.07,.18,1.19,ochre);b(-4.47,1.46,94.72,.78,1.04,.36,ink)
 b(-4.62,1.54,94.94,.1,.56,.08,white)
 for(let k of [-1,1])b(-4.62,1.54+.27*k,94.99,.23,.15,.18,lime)
 for(let k=0;k<9;k++)b(-4.41+k%3*.086,1.64-Math.floor(k/3)*.11,94.934,.06,.075,.08,lime)
 sign(-4.47,2.41,95.48,'TELEFONE','PHONE',1.91,'#8e3c29')
 for(let j=0;j<3;j++)basket(10.84+j*.69,0,96.72)
 wall(11.51,96.72,2.02,.69,1)
 for(let k of [-1,1])b(8.26+k*2.04,1.49,98.92,.18,3,.19,ink)
 b(8.26,3.07,98.92,4.65,.28,2.57,lagoon)
 b(8.26,.54,98.84,3.81,.21,.72,wood);wall(8.26,98.84,4.27,.76)
 sign(8.26,2.88,100.24,'MAXIXE · EN1','MAXIXE · EN1',3.41)
 // The portable box appears on the handcart only during the loan.
 flush()
 const cart=group(scene,9.18,0,83.72)
 for(const k of [-1,1]){
  b(k*.69,.39,0,.17,.74,.72,0x352a2a);b(k*.69,.39,0,.18,.28,.31,ochre)
  b(k*.44,.73,.48,.085,.095,1.96,wood,0,0,-.17)
 }
 b(0,.68,0,1.48,.12,.94,wood)
 for(let j of [-1,1]){b(j*.35,.99,0,.637,.54,.84,lime);b(j*.35,1.28,0,.68,.098,.87,teal)}
 flush(cart);cart.visible=false
 const ferry=bayLaunch(scene)
 const band=group()
 // Cases, drum and wooden keys become visible when the yard is booked.
 for(let j=0;j<11;j++){
  const x=-8.26+.137*j
  b(x,1.11,82.14,.124,.105,.71-.028*j,j%2?0xffb642:0xd88231)
  b(x,.83,82.14,.094,.53-j*.025,.16,wood)
 }
 for(let k of [-1,1])b(-7.59+k*.59,.71,82.14,.12,.77,.12,dark)
 for(let j=0;j<4;j++)b(-10.81, .82,82.11,.73,.83,.73,wood,j*pi/8)
 for(let y of [.53,1.21])b(-10.81,y,82.11,.84,.101,.84,white)
 flush(band)
 const players=[]
 for(let i=0;i<6;i++){
  const p=avatar({skin:[1,4,2,3,1,0][i],shirt:[0,3,1,2,3,1][i],hair:[2,1,3,0,1,2][i],model:i%2},'visitor')
  p.root.position.set(-13.22+i*1.624,.33,81.34+.09*cos(i));p.shade.visible=false;p.root.visible=false;players.push(p)
 }
 band.visible=false
 const host=resident(-6.31,83.17,2,3,1,1,'visitor',-.62)
 const leader=resident(-13.27,83.16,3,1,2,0,'visitor',.46)
 resident(8.99,93.37,1,3,0,1,'visitor',-.51)
 for(let i=0;i<2;i++)resident(7.48+i*3.35,83.26,2+i,1+i,3-i,i,'visitor',i?.72:-.63)
 resident(-8.37,93.23,3,0,1,0,'visitor',-.5)
 wanderer(3.43,89.11,1.7,1);wanderer(-3.45,81.21,2.16,2)
 maxixeScene={players,band,ferry,cart,host,leader}
 refreshStreetSigns();flush()
}
function startSix(){
 sixClock=0;sixStep=-1;show('sixShow')
}
function stopSix(){
 if(!maxixeScene)return
 const {players,band,host,leader}=maxixeScene
 for(let p of players)p.root.visible=false
 band.visible=false;hero.root.visible=!game.first
 host.body.visible=leader.body.visible=true
}
function maxixeFrame(dt,t){
 const {players,band,ferry,cart,host,leader}=maxixeScene
 ferry.position.set(4.47,floatHeight(4.47,63,t)+.06,63);ferry.rotation.set(.022*sin(t),pi/2,.027*cos(1.33*t))
 cart.visible=game.iceRoute===3&&game.progress<3
 if(mode!=='sixShow')return
 hero.root.visible=false;band.visible=true;host.body.visible=leader.body.visible=false
 sixClock+=dt
 const beat=Math.floor(sixClock/.34)
 if(beat>=32)return show('mxRoom')
 const scale=Math.max(1,1.55/camera.aspect)
 camera.position.set(-9.13+1.3*sin(.62*sixClock),scale>1.34?4.67:2.36,81.51+6.39*scale)
 if(scale>1.34)camera.position.set(-9.13+.36*sin(.67*sixClock),2.21,87.41)
 camera.lookAt(-9.14,1.74,81.43)
 if(scale>1.34){
  const x=-11.73+5.23*(.5-.5*cos(sixClock*.57))
  camera.position.x=x;camera.lookAt(x,1.51,81.47)
 }
 players.forEach((p,i)=>{
  p.root.visible=true;p.body.position.y=.06*Math.abs(sin(9.24*sixClock+i*.08));p.body.rotation.z=.053*sin(4.62*sixClock+i*.28)
  for(let j=0;j<2;j++)p.arms[j].rotation.x=i===3||i===1?-.94+.45*sin(9.24*sixClock+pi*j):-.61+.58*sin(4.62*sixClock+j+i)
 })
 if(beat===sixStep)return
 sixStep=beat
 const n=[0,2,3,4,2,1,3,1,0,2,3,5,4,3,2,1,2,3,4,6,5,4,3,2,3,1,0,1,2,1,0,0][beat]
 tone(mxNotes[n],.27,.1);tone(mxNotes[n]*2,.12,.025,.012)
 if(beat%2===0)tone(beat%4?122:86,.18,.081)
 if(beat>=8&&beat%2)tone(mxNotes[(n+2)%7]/2,.39,.059,.084)
 const bars=by('mxBars')
 if(bars)bars.textContent=L('Ensaio · ','Rehearsal · ')+(1+Math.floor(beat/8))+' / 4'
}
