// One compact bay, modelled in local stage coordinates. Moving parts own their batches.
const reefSites=[[-8,70],[-2,70],[4,70],[10,69.6]]
function vilankuloBeach(){
 const sand=0xffdc96,whitewash=0xfff3cc,sea=0x008480,umber=0x763e26,brick=0xb73f25,skyBlue=0x498bac
 b(0,-.97,89,31,1.93,24.86,sand)
 b(0,-.31,76.47,31,.56,.48,0xf7c579)
 for(let j=0;j<65;j++)b(j*.48-15.3,-.18,76.39+rnd()*.19,.54,.18,.22+rnd()*.48,whitewash)
 for(let j=0;j<160;j++)b(rnd()*29-14.5,.002,77+rnd()*23,.11+rnd()*.42,.018,.074,pick([0xf4c87e,0xffe9b5,0xe9b972]))
 b(0,.012,90,4.7,.038,21,0xd8ae78)
 for(const k of [-1,1]){
  b(k*1.47,.038,90,.25,.018,20,0xc69c6a)
  for(let j=0;j<11;j++)b(k*2.4,.064,80+j*1.88,.18,.14,1.82,j%2?whitewash:sea)
 }
 for(let j=0;j<12;j++)b(0,.08,76.78+j*.34,2.65,.16,.328,j%2?0xa7643d:0xb97446)
 for(const k of [-1,1])for(let j=0;j<3;j++)b(k*1.28,.31,76.92+j*1.64,.19,.86,.19,umber)
 // The island silhouettes and tidal sandbars are scenery outside the swimming area.
 for(const [x,z,w] of [[-25,42,39],[23,34,47],[4,54,17],[-25,56,13],[26,58,17]]){
  for(let j=0;j<17;j++){
   const d=1-(j/8-1)**2
   b(x+(j-8)*w/17,-.38+d*.38,z+2*sin(j*.24),w/16,.6,1+6*d,sand)
   if(z<45&&d>.28)for(let h=0;h<3;h++)b(x+(j-8)*w/17,.45+h*.49,z-1-h,w/16,.55+2*d*rnd(),2.5,pick([0x56954d,0x97ac5c,0x407657]))
  }
 }
 // Low dunes close the seaward horizon without changing the playable beach.
 for(let j=-41;j<=41;j++){
  const x=j*2,z=35+3*sin(.25*j),h=3.8+2.1*sin(.33*j)+1.16*cos(.51*j)
  b(x,h*.5-.58,z,2.1,h+1.33,8,sand)
  b(x,h+.08,z-1,2.12,1.13,3.74,j%4?0x85ae61:0x5a9a5b)
  b(x,.16,z+4.1,2.1,.92,2.8,sand)
 }
 function palhota(x,z,c,sign,eng){
  wall(x,z,5,3.34,4.75)
  b(x,1.15,z,4.94,2.3,3.24,c)
  for(let j=0;j<31;j++)b(x-2.4+j*.16,1.4,z+1.64,.057,2.04,.08,j%3?0xc18348:0xe8b66b)
  for(const k of [-1,1]){
   b(x+k*2.48,1.44,z+2.03,.18,2.95,.18,umber)
   b(x+k*1.7,1.45,z+1.72,1.14,1.29,.16,whitewash)
   for(let j=0;j<6;j++)b(x+k*1.7,1.01+j*.18,z+1.84,.94,.13,.16,sea,0,0,.27)
  }
  b(x,1.03,z+1.72,1.4,2.06,.16,0x233337)
  b(x,.25,z+1.73,4.96,.5,.1,c)
  for(let j=0;j<31;j++)b(x-2.4+j*.16,1.28,z-1.64,.12,2.32,.06,j%3?0xcf8f57:0xddae77)
  for(const k of [-1,1]){
   b(x+k*1.27,1.39,z-1.75,1.45,1.16,.18,whitewash)
   b(x+k*1.27,1.39,z-1.87,1.15,.91,.13,0x173846)
   for(let j=-2;j<=2;j++)b(x+k*1.27+j*.21,1.39,z-1.98,.093,.94,.11,sea)
   b(x+k*2.46,1.21,z-1.72,.18,2.33,.19,umber)
  }
  for(let j=0;j<11;j++)b(x,2.57+j*.21,z,6.35-j*.45,.26,5.39-j*.45,j%3?0xaa622f:0xd98938)
  for(let j=0;j<35;j++)b(x-3+j*.175,2.48+rnd()*.08,z+2.56,.153,.29+rnd()*.24,.18,j%3?0xbd7837:0xe59e47)
  nameBoard(x,2.18,z+2.68,sign,eng,3.84,'#095357')
 }
 palhota(-7.5,84.1,brick,'PANO & VELA','SAIL LOFT')
 palhota(7.6,88.9,sea,'CLUBE DO RECIFE','REEF CLUB')
 palhota(-9.3,93.6,skyBlue,'PEIXE DO DIA','FRESH CATCH')
 palhota(9.4,97.1,brick,'VILANKULO','VILANKULO')
 for(const [x,z,h] of [[-14,78,6.1],[-4,85,5.8],[3.8,83,5.3],[-13,92,7],[13,87,6.5],[4,96,6.1],[-5,97,6.2],[12.9,96,5.3]])palm(x,z,h)
 for(const [x,z,pt,eng] of [[-5,78.8,'NOÉMIA','NOÉMIA'],[7,84.7,'RECIFE','REEF'],[-11,83.4,'REGATA','REGATTA'],[-6,89.7,'PESCADO','CATCH'],[12,78.7,'PESCA','FISHING'],[1.8,77.8,'PASSEIOS','BOAT TRIPS']]){
  b(x,1.04,z,.12,2.08,.12,umber);nameBoard(x,2.04,z,pt,eng,2.23,'#184b59')
 }
 // A fish market. Indigo net drying between two poles, fish on slatted tables.
 for(const x of [-11.8,-8.2])b(x,1.12,89.2,.105,2.24,.105,umber)
 for(let j=0;j<13;j++)b(-11.8+j*.3,1.23,89.2,.035,1.27,.045,0x376671)
 for(let j=0;j<6;j++)b(-10,.61+j*.245,89.2,3.62,.04,.05,0x376671)
 for(let j=0;j<7;j++)b(-7,.92,89.2+.16*j,3.1,.15,.146,umber)
 for(const x of [-8.33,-5.72])b(x,.45,89.67,.17,.9,.71,wood)
 wall(-7,89.67,3.1,1.08,1.01)
 for(let i=0;i<6;i++){
  const x=-8.19+i*.46
  b(x,1.06,89.55,.24,.16,.58,0x80bace);b(x,1.07,89.94,.32,.11,.13,skyBlue)
  b(x+.068,1.15,89.39,.055,.044,.055,dark)
 }
 basket(-4.8,89.5);basket(6.1,84.7)
 for(let k=0;k<2;k++){
  const x=k? -4.1:4.3
  b(x,1.5,99.6,.22,3,.22,wood)
  b(x,3.15,99.6,1.24,.2,.35,brick)
 }
 nameBoard(.1,3,99.36,'VILANKULO','VILANKULO',7.77,'#006562')
 nameBoard(.1,3,99.84,'VILANKULO','VILANKULO',7.77,'#006562')
 // Distinct sites for the camera and real dives.
 b(0,-5.63,71,44,1.25,25,0xdfc38c)
 for(let i=0;i<148;i++)b(rnd()*31-15,-4.994,64+rnd()*12,rnd()*.75+.16,.036,.115,0xc49663)
 for(const x of [-8,10]){
  for(let j=0;j<9;j++){
   const u=x+sin(2.39*j)*1.77,z=(x===10?67.32:69)+cos(2.39*j),c=[0xf54b39,0xfc802b,0xffaf67][j%3]
   b(u,-4.84,z,.9,.45,.77,0x4b797a)
   b(u,-4.14,z,.15,1.35,.18,c)
   for(const k of [-1,1]){
    b(u+k*.22,-4.14+j%3*.17,z,.53,.14,.15,c)
    b(u+k*.46,-3.99+j%3*.18,z,.13,.6,.14,c)
    b(u+k*.46,-3.66+j%3*.18,z,.15,.1,.16,0xffdea3)
   }
  }
 }
 for(let j=0;j<72;j++)b(-3.8+rnd()*3.7,-4.42,68.6+rnd()*2.3,.1,.34+rnd()*1.33,.12,j%2?0x39c588:0x91c844,0,sin(j)*.4)
 for(let i=0;i<11;i++)for(let j=0;j<6;j++)b(2.2+j*.72,-4.96,67.3+i*.46+.15*sin(j),.78,.14,.18,0xffdfaa,cos(j)*.18)
 // Glass casket, corner braces, label and trailing net.
 for(const k of [-1,1]){
  b(10,-3.57+.39*k,69.6,1.64,.11,1.14,0xffc15a)
  for(const l of [-1,1])b(10+k*.76,-3.57,69.6+l*.5,.1,.77,.1,0xe7ffff)
 }
 b(10,-3.57,69.6,1.41,.69,.93,0x37b9c1)
 b(10,-3.55,70.1,.87,.38,.05,whitewash)
 for(let j=0;j<3;j++)b(10,-3.45-.086*j,70.14,.57-j*.07,.044,.02,0x315370)
 for(let i=0;i<12;i++)b(9.22+i*.14,-3.53,70.071,.029,.67,.021,0xa3e8e2,0,-.32)
 b(10,-1.94,69.6,.042,2.65,.042,whitewash)
 for(let i=0;i<9;i++){
  b(11+i*.24,-3.9+.09*i,69.45,.03,2.35,.03,0x1d7168,0,.35)
  b(12,-4.64+i*.26,69.45,2.18,.039,.05,0x1d7168,0,.36)
 }
 flush()
 function dhow(x,z,c,r,scale){
  const root=group()
  for(let i=-9;i<=9;i++){
   const d=1-(i/10)**2,h=(i/10)**4
   b(i*.37,.21+h*.49,0,.4,.63,1.68*d,umber)
   b(i*.37,.43+h*.49,0,.4,.21,1.79*d,c)
   b(i*.37,.56+h*.49,0,.4,.094,1.8*d,whitewash)
   b(i*.37,.61+h*.49,0,.37,.071,1.46*d,0xbb743f)
  }
  b(-.73,3.4,0,.123,5.95,.13,umber)
  b(-.04,4.05,0,6.34,.106,.13,wood,0,.83)
  for(let j=0;j<26;j++){
   const t=j/26,w=4.12*(1-t)
   b(.05+t*1.96,1.73+j*.174,.23*sin(pi*t)+.09,w,.19,.1,j===1||j===22?c:j%6===0?0xffdc97:0xfff2ce,0,0,.05)
  }
  b(1.22,5.48,-.073,.99,.34,.08,c)
  b(-.52,1.62,0,4.8,.068,.086,umber)
  for(const k of [-1,1]){
   b(-.75+k*1.21,1.05,0,2.42,.036,.042,0xe5bf84,0,k*-.39)
   for(let i=0;i<7;i++)b(-2.85+i*.94,.395,k*(.84-.077*(i-3)**2),.18,.105,.07,whitewash)
  }
  for(let j=0;j<2;j++){
   const a=-2.18+j*3.47
   b(a,.74,.32,.56,.26,.48,0x233951)
   b(a,1.12,.32,.48,.58,.43,j?sea:brick)
   for(const k of [-1,1]){
    b(a+.22*k,.69,.7,.19,.24,.59,0x293856)
    b(a+.22*k,.47,.95,.16,.42,.16,0x693423)
    b(a+.312*k,1.07,.41,.14,.45,.19,0x692c1e,0,0,-.33)
    b(a+.312*k,1.279,.37,.168,.19,.24,j?sea:brick)
    b(a+.09*k,1.62,.54,.072,.063,.031,0xfff1ce)
    b(a+.09*k,1.61,.56,.034,.044,.015,0x392321)
   }
   b(a,1.59,.32,.4,.4,.4,0x743f2b)
   b(a,1.81,.32,.58,.103,.61,whitewash);b(a,1.93,.32,.42,.15,.41,j?brick:0xffcf75)
  }
  flush(root);root.scale.setScalar(scale);return {root,x,z,r}
 }
 const fleet=[dhow(-5.5,73.5,brick,.18,1),dhow(5,66.2,sea,-.37,.84),dhow(-12,61,skyBlue,.47,.63),dhow(15.2,63,0xe28e12,-.42,.7)]
 const buoys=[[-10,69.6],[0,69],[10,74.5]].map(([x,z],i)=>{
  const root=group()
  b(0,.43,0,.7,.82,.68,0xf26626);b(0,1.12,0,.27,.93,.26,0x144c56)
  for(const v of [[0,.17,.73],[0,.36,.73],[0,.56,.73]][i])b(0,1.53-v,0,.4,.09,.38,whitewash)
  b(0,1.74,0,.29,.29,.27,0xffba15);flush(root);return {root,x,z}
 })
 const litter=tideLine.map(([x,z],j)=>{
  const root=group(scene,x,0,z)
  if(j===4)b(0,.055,0,.94,.1,.67,brick,.17)
  else{
   b(0,.16,0,.32,.32,j%2?.41:.65,j%2?0xe4a739:0x31a5af,.2)
   b(0,.16,0,.33,.33,.16,whitewash,.2)
   if(!(j%2))b(.08,.16,.38,.17,.17,.21,brick,.2)
  }
  b(0,.78,0,.25,.25,.25,gold,0,.785);flush(root);return root
 })
 const flag=group(scene,-12,0,84.26)
 b(0,2,0,.09,4,.09,wood);b(.91,3.49,0,1.82,.91,.084,brick)
 for(let k=0;k<4;k++)b(.26+k*.42,3.46,.074,.29,.29,.078,k%2?whitewash:gold,0,.785)
 flush(flag)
 lagoon={fleet,buoys,litter,flag,drift:game.glass>=3?1:0}
 resident(-5.9,79.4,4,2,2,1,'visitor',.56)
 resident(-12.1,85.3,3,1,1,0,'visitor',.94)
 resident(-6.9,90.5,2,3,1,0,'visitor',.29)
 resident(7.97,85.6,4,3,1,1,'visitor',-.78)
 wanderer(-3.22,91,2,0);wanderer(11.6,92,2.1,1)
 refreshStreetSigns()
 lagoonFrame(0,game.seconds)
}
function closeLagoon(){
 if(mode==='scope'){
  hero.root.visible=!game.first;sky.visible=ocean.visible=depthMix<.5
  ceiling.visible=depthMix>=.5
  scene.background.setHex(0xffe3b2);scene.fog.color.setHex(dryTint);scene.fog.density=dryMist
 }
}
function lagoonFrame(dt,t){
 const {fleet,buoys,litter,flag}=lagoon,g=game
 const voyage=mode==='voyage',race=mode==='race',cinema=voyage||race
 if(cinema)tripTime+=dt
 const u=clamp(tripTime/(race?10:8),0,1)
 if(g.glass>=3)lagoon.drift=Math.min(1,lagoon.drift+dt*.285)
 else lagoon.drift=0
 const sweep=easeWave(lagoon.drift)
 buoys.forEach(({root,x,z},i)=>{
  root.position.set(x+(i?0:20*sweep),-.37+.09*sin(t*2+i)-(i?0:2.35*sin(pi*sweep)),z)
  root.rotation.z=.081*sin(t*1.9+i)
 })
 flag.visible=!!(g.errands&32768)
 flag.rotation.y=.21*sin(3*t)
 litter.forEach((o,i)=>o.visible=g.side===16&&g.progress<=i)
 fleet.forEach(({root,x,z,r},i)=>{
  const run=race?(-13-i*1.4+u*(26+i*1.7)+.47*sin(i+u*10)):voyage&&!i?-6+u*13:x
  const v=race?73-i*3.25:voyage&&!i?73.5-1.2*sin(u*pi):z
  root.position.set(run,floatHeight(run,v,t),v)
  root.rotation.set(.048*cos(t+i),cinema&&(race||!i)?-.14+.085*sin(6*u):r,.056*sin(t*1.35+i))
 })
 if(cinema){
  const a=fleet[0].root.position,scale=Math.max(1,1.21/camera.aspect)
  camera.position.set(a.x+3.2*cos(u*4),race?10.5:6.25+sin(pi*u)*1.54,a.z+8.4*scale)
  if(race)camera.position.set(a.x+10.5,11.8,a.z-12*scale-4)
  else if(camera.aspect<1.08)camera.position.set(a.x+2.4*cos(u*4),7,a.z-9.5*scale)
  camera.lookAt(a.x,2.84,a.z-(race?3:0))
  const status=by('wakeText')
  if(status)status.textContent=race?L('Regata · ','Regatta · ')+Math.floor(u*100)+'%':u<.45?L('Bancos de areia','Sandbanks'):L('Canal das três bóias','Three buoys channel')
  if(u>=1)lagoonAct('land')
 }
 if(mode==='scope'){
  hero.root.visible=sky.visible=ocean.visible=false;ceiling.visible=true
  ceiling.position.set(0,-.41,71);ceiling.material.uniforms.clock.value=t
  scene.background.copy(seaTint);scene.fog.color.copy(seaTint);scene.fog.density=.068
  const [x,z]=reefSites[viewSite],range=(viewSite===3?2.85:4.4)*Math.max(1,(viewSite===3?.84:.96)/camera.aspect)
  camera.position.set(x+.48*sin(t*.43),viewSite===2?-1.12:-2.73,z+(range>5.9?-range:range))
  camera.lookAt(x,viewSite===3?-3.52:-4.12,z-.24)
 }
}
