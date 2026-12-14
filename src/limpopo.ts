// Xai-Xai. The road crosses the river to a second playable bank.
let xaiScene=null
function limpopoTown(){
 const cream=0xfff1d1,amber=0xffad2d,clay=0xc34828,turq=0x087d75,ink=0x183e4b,steel=0x78bfb0,leaf=0x579940
 const sign=(x,y,z,title,en,w,c='#174454')=>nameBoard(x,y,z,title,en,w,c)
 b(-3,-.91,89,37,1.8,24.8,0xe8b579)
 b(0,-.92,53.48,76,1.82,26.08,0x9eb858)
 b(0,-.6,71.55,95,.39,10.25,0x318d8a)
 for(let i=0;i<153;i++){
  let x=rnd()*65-32.5,z=66.8+rnd()*9.5
  b(x,-.39,z,.51+rnd()*2.6,.032,.06+rnd()*.25,pick([0x77c6a4,0x58aaa0,0x3d9792,0x267e84]))
 }
 for(let k of [-1,1]){
  b(k*18,-.18,76.6,32,.31,.53,0x996544)
  for(let i=0;i<60;i++){
   let x=k*(3.6+rnd()*25),z=rnd()<.5?66.56:76.61
   for(let j=0;j<4;j++)b(x+.12*j,.03,z+.13*sin(i*j),.09,.38+rnd(),.096,pick([leaf,0xafa32a,0x709441]),0,.31*cos(j*2))
  }
 }
 for(let i=0;i<46;i++){
  const x=i*1.41-32,z=47+3*sin(i*.57)
  b(x,.18,z,2.38,.42+rnd()*3,6,0x859f48)
  b(x,1.13,z,1.91,.74+rnd()*2.4,3.45,pick([0x50824b,0x506e37,0x517847]))
 }
 for(let i=0;i<28;i++){
  const x=(i%2?-1:1)*(14.8+1.31*(i>>1)),z=51+rnd()*10
  b(x,.93,z,3.5,1.93,2.61,pick([cream,0xffce7f,0xf9ab81]))
  b(x,2,z,3.78,.27,2.94,pick([clay,turq,0x758a8d]),0,0,.08)
  b(x,.85,z+1.34,.81,1.7,.05,ink)
 }
 // Steel deck and paired towers. Short straight sections trace the sag of each cable.
 b(0,-.26,71.53,5.65,.51,10.29,ink)
 b(0,.003,82.18,5.4,.023,38.71,0x686666)
 b(0,.005,86.6,31,.021,2.82,0xb58260)
 b(0,.003,64.81,30,.019,2.44,0xcd9957)
 for(let k of [-1,1]){
  for(let j=0;j<39;j++){
   const z=63.1+j
   if(j%2)b(k*.092,.023,z,.081,.016,.61,amber)
   b(k*2.33,.022,z,.094,.013,1,cream)
   if(z>76.6&&Math.abs(z-86.6)>1.44)b(k*2.76,.08,z,.24,.16,.972,j%2?ink:cream)
  }
  for(let j=0;j<23;j++){
   const z=66.55+j*.455
   b(2.64*k,.44,z,.09,1.12,.091,steel)
   if(j<22)b(2.64*k,.94,z+.23,.13,.13,.49,cream)
  }
  let height=z=>3.55+.114*(z-71.55)**2
  for(let j=0;j<22;j++){
   const z=67.55+j*8/22,h=height(z),h2=height(z+8/22)
   b(k*2.61,(h+h2)*.5,z+.182,.105,.111,Math.hypot(h-h2,8/22)+.028,ink,0,0,-Math.atan2(h2-h,8/22))
   if(j%2===0)b(k*2.61,.5*h+.45,z,.058,h-.9,.058,steel)
  }
  for(let s of [-1,1]){
   let z=71.55+s*4
   b(k*2.61,2.7,z,.34,5.71,.44,steel)
   b(k*2.61,.23,z,.56,1.71,.69,ink)
   b(k*2.61,5.61,z,.38,.17,.5,amber)
   b(k*2.61,3.14,z+s*1.58,.108,.12,5.55,ink,0,0,s*.961)
  }
 }
 for(let z of [67.55,75.55]){
  for(let y of [4.23,5.34])b(0,y,z,5.43,.21,.38,steel)
  for(let j=0;j<6;j++)b((j-2.5)*.842,4.79,z,.16,1.41,.21,steel,0,j%2?.68:-.68)
 }
 b(0,4.76,75.82,3.24,.81,.17,turq)
 sign(0,4.76,75.92,'RIO LIMPOPO','LIMPOPO RIVER',3.26,'#075c52')
 sign(0,4.76,67.28,'XAI-XAI','XAI-XAI',3.32)
 scene.children[scene.children.length-1].rotation.y=pi
 for(let j=-4;j<=4;j++)b(.5*j,.021,85.3,.31,.018,1.09,cream)
 // The co-op has a shaded gallery, ceramic screen and a stepped corner tower.
 const house=(x,z,w,c,roof,pt,en,bg,levels)=>{
  const y=levels*2.55+.55
  b(x,y/2,z,w,y,3.81,c);wall(x,z+.2,w,4.23,y)
  b(x,.34,z+1.96,w,.69,.19,roof)
  for(let j=0;j<levels;j++){
   for(let i=-3;i<=3;i++){
    const px=x+i*w/7.36,py=j*2.56+1.67
    b(px,py,z+1.965,1.04,1.49,.14,ink)
    b(px,py,z+2.046,.085,1.44,.064,cream)
    b(px,py+.24,z+2.04,1.04,.068,.073,cream)
    b(px,py-.76,z+2.066,1.18,.11,.33,cream)
   }
   b(x,2.97+j*2.56,z+.37,w+.45,.2,4.95,cream)
  }
  b(x,y+.09,z,w+.28,.23,4.19,roof)
  for(let k of [-1,1])for(let j=0;j<3;j++)b(x+k*w*.5,y*.52,z-1.15+j*1.2,.09,1.48,.91,ink)
  for(let j of [-1,0,1])b(x+j*(w/2-.27),1.49,z+2.57,.21,2.98,.21,cream)
  b(x,2.89,z+2.92,4.95,1.04,.19,roof)
  sign(x,2.89,z+3.03,pt,en,4.9,bg)
 }
 house(-9.16,79.64,10.79,0xffc369,clay,'COOPERATIVA','CO-OP','#9e3a23',2)
 for(let j=0;j<16;j++)b(-14.14+j*.66,4.44,82.14,.18,1.82,.59,cream,-.47)
 b(-5.04,3.32,79.82,2.19,6.63,3.64,0xffe3a6)
 b(-5.04,6.74,79.82,2.42,.23,3.82,clay)
 for(let j=0;j<3;j++)b(-5.04,5.83+j*.24,81.7,1.54,.14,.12,turq)
 for(let j=0;j<4;j++){
  const x=-12.88+j*1.08
  b(x,.58,82.23,1.03,.85,.84,wood)
  b(x,.93,82.23,1.08,.14,.94,cream)
  for(let i=0;i<9;i++)b(x+(i%3-1)*.28,1.08+sin(i)*.04,82.23+(Math.floor(i/3)-1)*.25,.24,.23,.24,[amber,leaf,clay,0xf0c964][j],i)
 }
 house(9.1,79.61,10.83,cream,turq,'BIBLIOTECA','LIBRARY','#09645e',1)
 for(let i=0;i<10;i++){
  const x=4.13+i*1.10
  b(x,1.21,82.36,1.074,2.32,.18,i%2?0xffda77:0xffe4af)
  b(x,.62,82.47,.96,.1,.13,clay)
  if(i<9){
   b(x,.79,82.47,.24,.17,.18,wood,0,.33)
   if(i>0)b(x,.74+i*.059,82.479,.08,i*.121,.1,turq)
   for(let j=0;j<Math.floor(i*.64);j++)b(x+(j%2?.155:-.155),.95+j*.134,82.51,.36,.13,.1,leaf,0,j%2?.58:-.58)
   if(i>=7)b(x,1.76,82.5,.24,.28,.14,amber,0,.62)
  }
 }
 house(-8.67,89.78,9.65,0xa1d6c5,0x137276,'XAI-XAI  ·  EN1','XAI-XAI  ·  EN1','#105359',1)
 house(9.03,89.78,10.84,0xffcb85,clay,'ESCOLA DA BAIXA','LOWER SCHOOL','#903a22',1)
 house(8.75,60.04,9.8,cream,turq,'ESCOLA DO VALE','VALLEY SCHOOL','#116658',1)
 for(const x of [-13.74,-7.26,7.38,13.78])palm(x,x<0?77.63:77.54,4.1+rnd()*1.71)
 for(let j=0;j<14;j++)palm(-18.5+j*2.72,53+rnd()*2,3.8+rnd()*2.4)
 for(let x of [-14.6,14.67]){
  palm(x,88.49,4.52);palm(x,97.98,5)
 }
 for(let j=0;j<3;j++){
  const x=-12.51+j*3.89
  b(x,.12,61.42,3.54,.26,3.4,0x934626);wall(x,61.42,3.54,3.41)
  for(let k=0;k<4;k++)b(x,.27,60.16+.83*k,3.46,.14,.6,0xb96935)
  b(x,.57,63,.06,.95,.06,wood);b(x,.87,63,.57,.38,.06,cream)
  for(let i=0;i<=j;i++)b(x+.116*(i-j*.5),.88,63.04,.05,.21,.03,ink)
 }
 for(let j=0;j<8;j++)for(let k=0;k<7;k++){
  const x=-13.8+j*1.31,z=51+k*1.09
  b(x,.69,z,.086,1.29,.086,leaf)
  b(x,1.36,z,.15,.42,.15,amber)
  for(let n of [-1,1])b(x+.21*n,.92,z,.6,.13,.19,0x70ac35,0,n*.64)
 }
 for(let j=0;j<3;j++){
  b(5.04+j*.64,.64,92.63,.59,1.22,.61,wood)
  for(let n=0;n<5;n++)b(4.87+j*.64+n*.09,1.34,92.63,.08,.27+rnd()*.22,.39,[clay,amber,cream,turq,ink][n])
 }
 b(-9,.57,92.62,2.79,1.12,.6,turq);b(-9,1.16,92.62,2.88,.12,.72,cream)
 b(6,3.04,98.74,4.13,.23,2.69,turq)
 for(let k of [-1,1])b(6+k*1.82,1.47,98.99,.19,2.94,.15,ink)
 sign(6,2.97,100.13,'XAI-XAI','XAI-XAI',3.7)
 refreshStreetSigns();flush()
 // The tenth panel and the rain use separate geometry, so returning players see the discovery.
 const flower=group(scene,14.03,1.09,82.54)
 b(0,.12,0,.087,1.11,.095,turq)
 for(let j=0;j<6;j++)b(.246*sin(j*pi/3),.69+.246*cos(j*pi/3),0,.203,.284,.085,clay,0,-j*pi/3)
 b(0,.69,.081,.28,.28,.105,amber,0,.73);b(.19,.09,0,.39,.16,.11,leaf,0,.54);flush(flower)
 const rain=group()
 for(let j=0;j<370;j++)b(3.7+rnd()*13,rnd()*9,82+rnd()*6,.018,.36,.02,0xbce7f3,0,.16)
 flush(rain,mat,false);rain.visible=false
 const crate=group()
 b(0,1.15,-.68,.74,.28,.44,clay)
 for(let i=0;i<6;i++)b(-.25+.1*i,1.34,-.68,.086,.27+.077*sin(i),.3,[amber,turq,cream,ink,red,leaf][i])
 flush(crate);crate.visible=false
 const plants=[]
 for(let j=0;j<3;j++){
  const bed=[]
  for(let type=0;type<4;type++){
   const crop=group(scene,-12.51+j*3.89,.32,61.4)
   for(let i=0;i<9;i++){
    const x=(i%3-1)*1.09,z=(Math.floor(i/3)-1)*.95,h=[1.21,.72,.35,1.48][type]
    b(x,h/2,z,.059,h,.071,leaf)
    for(let k of [-1,1]){
     b(x+k*.19,.54*h,z,.54,.12,type===2?.57:.22,leaf,type===2?.49:0,k*.51)
     b(x+k*.15,.81*h,z,.45,.1,.19,0x72a139,0,k*.7)
    }
    if(type===2)b(x,.19,z+.18,.46,.39,.41,0xf98c17,i)
    else b(x,h,z,.16,type===1?.21:.42,.17,[amber,0xb95224,amber,0xa3411f][type],0,.12)
   }
   flush(crop);crop.visible=false;bed.push(crop)
  }
  plants.push(bed)
 }
 resident(-6.05,83.14,3,1,3,1,'visitor',-.33);resident(-13.06,83.14,2,2,1,1,'visitor',.49)
 resident(-9.61,93.26,1,3,2,0,'visitor',.29);resident(5.44,93.37,2,1,3,1,'visitor',.55)
 resident(13.36,93.42,2,0,1,0,'visitor',-.5);resident(7.9,63.64,3,1,0,1,'visitor',.2)
 resident(5.44,83.17,2,2,0,0,'visitor',.59)
 wanderer(3.47,88.1,1.91,1);wanderer(-3.4,80.14,1.83,2)
 const visitors=[]
 for(let j=0;j<4;j++){
  const guest=avatar({skin:[2,4,1,3][j],shirt:j,hair:j,model:j%2},'visitor')
  guest.root.visible=false
  guest.root.position.set(-13.12+j*2.95,0,63.87)
  guest.root.rotation.y=pi-.23+.13*j
  visitors.push(guest)
 }
 xaiScene={flower,rain,plants,crate,visitors,demo:0,rainTime:0};xaiFrame(0,0)
}
function xaiFrame(dt,t){
 const g=game,s=xaiScene
 if(!g||g.area!==20)return
 s.flower.visible=g.mural
 s.rainTime=Math.max(0,s.rainTime-dt);s.rain.visible=s.rainTime>0
 if(s.rain.visible){s.rain.position.y=-((t*6)%3);s.rain.position.x=-s.rain.position.y*.16}
 s.crate.visible=g.books===1&&riding&&!motor&&g.progress<3
 if(s.crate.visible){s.crate.position.copy(bicycle.position);s.crate.rotation.y=bicycle.rotation.y}
 let phase=g.harvestShow?g.plotPhase:g.side===21&&g.progress===2?2:0
 const preview=mode==='xxDemo'
 s.visitors.forEach((p,j)=>{
  p.root.visible=preview&&g.harvestShow===1
  if(p.root.visible)p.head.rotation.y=.35*sin(t*1.5+j)
 })
 if(preview){
  s.demo+=dt
  const portrait=camera.aspect<1.1,pan=sin(s.demo*.75)
  if(g.harvestShow===2)phase=Math.floor(s.demo/1.6)%4
  const tag=by('xxCaption')
  if(tag)tag.textContent=g.harvestShow===1?L('Visita da turma','Class visit'):L('Simulação · ','Simulation · ')+[L('Semente','Seed'),L('Rebento','Shoot'),L('Folha','Leaf'),L('Colheita','Harvest')][phase]
  const x=-8.65+(portrait?3.92:1.33)*pan
  camera.position.set(x+.47,portrait?6.85:5.24,portrait?67.25:68.87)
  camera.lookAt(x,.76,61.71)
 }
 for(let j=0;j<3;j++)for(let i=0;i<4;i++){
  const o=s.plants[j][i]
  o.visible=phase>0&&+g.seeds[j]===i
  if(o.visible)o.scale.y=[0,.23,.64,1][phase]
 }
}
