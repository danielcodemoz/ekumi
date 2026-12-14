// Inhambane. The three boat names make the refrain when read from the city.
function inhambaneBay(){
 const lime=0xfff6db,sun=0xffd572,ink=0x184755,rust=0xbd4529,slate=0x506070,blue=0x1f7585
 const fleet=[],players=[]
 b(0,-.85,89,31,1.69,24.8,0xeac690)
 b(0,.004,89,5,.015,24.8,0x856e67);b(0,.013,86.65,31,.014,2.73,0xb58262)
 for(let j=0;j<20;j++){
  if(j%2)b(0,.025,77+j*1.2,.09,.01,.79,lime)
  for(const k of [-1,1])if(j!==7&&j!==8)b(k*2.54,.069,77.2+j*1.2,.23,.15,1.19,j%2?white:ink)
 }
 for(let i=-3;i<=3;i++)b(i*.62,.026,88.75,.34,.017,1.1,white)
 for(let i=0;i<52;i++){
  let x=i*1.6-41,z=39+sin(i*.22)*2
  b(x,-.51,z,1.75,1.12,6,0xd4b26e);b(x,rnd()*.35,z,1.92,.7+rnd()*1.48,2,pick([0x588253,0x32705a,0x77984c]))
  if(i%4===1){b(x,.7,z+1.6,1.54,1.47,1.57,white);b(x,1.49,z+1.6,1.82,.29,1.8,rust)}
 }
 // Covered arcade and church share a stepped semicircular arch vocabulary.
 function arch(x,y,z,r,h,c){
  b(x,y+h/2,z,2*r,h,.1,c)
  for(let j=0;j<6;j++)b(x,y+h+r*(j+.45)/6,z,2*r*Math.sqrt(1-((j+.5)/6)**2),r*.18,.1,c)
  for(let j=-6;j<=6;j++)b(x+(r+.062)*sin(j*pi/12),y+h+(r+.062)*cos(j*pi/12),z+.03,.15,.29*r,.16,lime,0,-j*pi/12)
  for(let k of [-1,1])b(x+(r+.062)*k,y+h/2,z+.03,.16,h,.16,lime)
 }
 function roof(x,y,z,w,d){
  for(let j=0;j<7;j++)b(x,y+j*.14,z,w+.54-j*.24,.19,d+.51-j*d/7,j%2?rust:0xd75b33)
  b(x,y+1,z,w-.89,.18,.23,0xf88b45)
 }
 const cx=-9.8
 b(cx,2.37,79.56,5.55,4.74,4.93,sun);wall(cx,79.56,5.65,5.27,6);roof(cx,4.79,79.56,5.5,4.85)
 for(let k of [-1,1]){
  for(let j=0;j<3;j++)b(cx+k*2.79,2.17,78+j*1.44,.1,1.9,.68,ink)
  for(let d of [1.51,2.61]){
   b(cx+k*d,2.3,82.1,.32,4.6,.29,lime)
   for(let y of [.35,4.24])b(cx+k*d,y,82.13,.49,.44,.39,lime)
  }
  arch(cx+2.04*k,1.7,82.05,.27,.99,blue)
 }
 for(let j=0;j<13;j++){
  const h=2.76-.18*j-.75*Math.tanh((j-7)*.57)
  for(const k of [-1,1]){
   b(cx+.207*j*k,4.51+h*.28,82.07,.219,h*.59,.38,sun)
   b(cx+.207*j*k,4.58+h*.58,82.11,.238,.22,.52,lime)
  }
 }
 for(let y of [.17,4.45])b(cx,y,82.22,5.64,.28,.46,lime)
 arch(cx,.22,82.3,.89,1.76,dark)
 for(let j=-4;j<=4;j++)b(cx+j*.182,1.26,82.37,.164,1.97,.065,wood)
 b(cx,1.23,82.43,.06,2,.064,dark);b(cx,3.59,82.16,.72,.72,.18,lime,0,pi/4);b(cx,3.59,82.27,.5,.5,.12,ink,0,pi/4)
 b(cx,5.36,82.34,.25,1.22,.09,lime);b(cx,5.52,82.35,.82,.22,.12,lime)
 const tx=-5.83
 b(tx,3.73,80.77,2.49,7.46,2.57,sun);wall(tx,80.77,2.6,2.92,9)
 for(let k of [-1,1])for(let l of [-1,1])b(tx+k*1.15,3.81,80.77+l*1.22,.26,7.62,.28,lime)
 for(let y of [.25,4.54,6.83,7.45])b(tx,y,80.77,2.84,.26,2.95,lime)
 arch(tx,4.85,82.18,.55,1.01,ink);b(tx,5.45,82.25,.47,.68,.16,ochre);b(tx,5.11,82.28,.69,.14,.18,gold)
 for(let j=0;j<4;j++)b(tx,3.29,82.17,1.49,1.49,.14,lime,0,j*pi/8)
 b(tx,3.06,82.29,.085,.53,.09,ink);b(tx+.16,3.46,82.29,.11,.56,.09,ink,0,-.78)
 for(let j=0;j<12;j++)b(tx,7.68+j*.147,80.77,2.58-j*.2,.166,2.58-j*.2,j%3?lime:0xe5b561)
 b(tx,9.76,80.77,.13,1.13,.13,dark);b(tx,9.9,80.77,.61,.14,.13,dark)
 b(8.85,2.77,79.47,10.56,5.54,4.99,0xf8aa68);wall(8.85,79.5,10.7,5.43,6)
 roof(8.85,5.65,79.48,10.71,5.1)
 for(let y of [0,2.7]){
  b(8.85,y+2.7,79.53,11.03,.27,5.52,lime)
  for(let j=0;j<5;j++){
   const x=4.74+j*2.05
   arch(x,y+.14,82.01,.86,1.51,ink)
   for(let k of [-1,1]){
    b(x+k*.38,y+1.05,82.09,.56,1.65,.06,blue)
    b(x+k*.38,y+1.05,76.96,.57,1.65,.06,teal)
    for(let l=0;l<6;l++)b(x+k*.38,y+.46+l*.24,82.14,.51,.063,.05,0x50a69a)
   }
   if(y)for(let l=-3;l<=3;l++)b(x+l*.261,y+.56,82.32,.097,.83,.12,lime)
  }
 }
 b(8.85,3.68,82.3,10.69,.15,.19,lime)
 nameBoard(8.85,2.69,82.45,'ARQUIVO SONORO','SOUND ARCHIVE',3.7,'#903a24')
 // Open school stage, field station, kiosks and shaded benches.
 for(const k of [-1,1]){
  const x=8.5*k,col=k>0?rust:blue
  b(x,1.56,89.34,8.4,3.12,2.23,col);b(x,.14,90.48,8.54,.28,3.91,wood);wall(x,90.45,8.57,3.95)
  roof(x,3.34,90.42,8.62,4.01)
  for(let l of [-1,1]){
   b(x+3.94*l,1.77,92.24,.24,3.33,.23,lime)
   b(x+2.47*l,1.76,90.5,1.64,1.95,.09,ink)
   for(let j=-2;j<=2;j++)b(x+2.47*l+.32*j,1.76,90.56,.07,1.95,.06,ochre)
  }
  for(let j=-10;j<=10;j++)b(x+j*.396,3.07,92.24,.387,.47,.31,j%2?col:lime)
  nameBoard(x,3.31,92.79,k>0?'ESCOLA DE MÚSICA':'CLUBE DO MAR',k>0?'MUSIC SCHOOL':'SEA CLUB',4.14,'#154948')
  for(let z of [84,95.86]){
   b(12.52*k,.42,z,1.99,.18,.57,wood);b(12.52*k,.78,z-.27,2,.44,.13,wood);wall(12.52*k,z,2,.64,1)
   for(let l of [-1,1])b(12.52*k+.69*l,.21,z,.17,.45,.47,ink)
  }
  for(let [u,z,h] of [[14.49,78,5],[14.25,84.47,5.5],[3.18,77.36,7.1],[4.4,98.94,5.8],[13.9,92.3,6],[11.2,99,5.3]])palm(k*u,z,h)
  for(let j=0;j<3;j++)basket(k*(5.61+.75*j),0,97)
  wall(k*6.4,97,2.3,.7,1)
  for(let l of [-1,1])b(6.4*k+l*1.34,1.08,97,.1,2.16,.13,dark)
  for(let j=-4;j<=4;j++)b(6.4*k+j*.38,2.24,97,.38,.15,1.65,j%2?col:sun,0,0,.13)
 }
 for(let j=-6;j<=6;j++){
  const x=8.5+j*.14
  b(x,.99,92.02,.123,.093,.52-.027*j,j%2?ochre:sun)
  b(x,.7,92.02,.107,.51-j*.034,.17,wood)
 }
 for(let k of [-1,1])b(8.5+k*.7,.61,92.02,.12,.71,.16,dark)
 for(let j=0;j<3;j++){b(-6-j*.69,.88,91.96,.42,1.12,.42,j%2?ochre:lime);b(-6-j*.69,1.49,91.96,.14,.17,.17,slate)}
 // Pier deck. Rails stay outside the walkable strip.
 b(0,-.194,66.7,4.22,.39,20.02,0xcca987)
 for(let j=0;j<34;j++)b(0,.009,56.99+j*.58,4.04,.02,.556,j%3?0xd5b596:0xe5bd94)
 for(let k of [-1,1]){
  for(let j=0;j<=10;j++){
   const z=56.8+j*1.96
   b(k*2,.03,z,.22,2,.24,j%2?lime:blue)
   b(k*2,1.04,z,.239,.17,.24,ochre)
   if(j%4===2){
    b(k*2,1.91,z,.099,2.14,.099,ink);b(k*2,2.96,z,.36,.48,.36,white);b(k*2,3.24,z,.52,.12,.51,ink)
   }
  }
  for(let y of [.47,.92])b(2*k,y,66.6,.098,.092,19.82,blue)
  b(k*2.08,1.94,76.57,.3,3.92,.31,lime)
 }
 b(0,3.64,76.57,4.88,1.06,.29,ink);nameBoard(0,3.64,76.74,'INHAMBANE','INHAMBANE',4.81,'#154948')
 for(let j=0;j<3;j++){
  const x=j===1?1.73:-1.73,z=73-j*7
  b(x,1.15,z,.12,1.09,.13,wood);b(x,1.55,z,1.71,.44,.12,dark)
  nameBoard(x,1.55,z+.072,['A · VOLTA','B · PELA','C · MARÉ'][j],['A · RETURN','B · WITH','C · TIDE'][j],1.66,'#904023')
 }
 flush()
 for(let j=0;j<7;j++){
  const [x,z,r]=[[-5,73,-.18],[5.55,66,.21],[-5.55,59,.33],[9.5,72,-.41],[-14,67,.85],[15,52,-.73],[-13,48,-.85]][j]
  const root=group(),col=[rust,blue,0x249573,ochre,blue,rust,teal][j]
  for(let k=-8;k<=8;k++){
   const w=1.69-.019*k*k,y=.0029*k*k
   b(k*.32,y,0,.33,.4,w,col);b(k*.32,y+.24,0,.33,.11,w+.06,lime)
   for(let l of [-1,1])b(k*.32,y+.39,l*w*.46,.34,.26,.106,col)
   if(k%3===0)b(k*.32,y+.41,0,.31,.11,w,wood)
  }
  if(j===1||j===4){
   b(0,1,0,3.99,1.18,1.57,lime);b(0,1.66,0,4.28,.19,1.84,col)
   for(let k=-2;k<=2;k++)b(k*.72,1.2,0,.59,.55,1.61,ink)
   b(0,1.86,0,2.3,.32,1.07,white)
  }else{
   b(.61,2.82,0,.104,5.32,.1,dark);b(0,3.15,0,6.59,.086,.088,wood,0,.83)
   for(let k=0;k<23;k++){
    const w=4.22-k*.182
    b(2.02-w/2,.93+k*.2,.093,w,.21,.054,k===2||k>19?col:k===3?gold:k%6?lime:0xffe6b1)
   }
  }
  flush(root);fleet.push({root,x,z,r})
 }
 for(let j=0;j<5;j++){
  const p=avatar({skin:[2,4,1,3,2][j],shirt:[2,1,3,1,0][j],hair:[3,0,2,1,2][j],model:j%2},'visitor')
  p.root.position.set(8.5+[0,-1.48,1.48,-2.71,2.71][j],.28,j?91.06:91.55);p.shade.visible=false;players.push(p)
 }
 resident(-10,93.18,2,3,1,1,'visitor',.38);resident(6.72,83.29,1,2,2,0,'visitor',.1)
 resident(-6.47,84,3,0,3,0,'visitor',-1.25);resident(8.28,97,2,2,1,0,'visitor',-1.24)
 wanderer(3.19,90,1.5,2);wanderer(-3.13,88.4,1.54,3)
 estuary={fleet,players};refreshStreetSigns();flush()
}
function finishRecital(){
 hero.root.visible=!game.first
 if(estuary)for(const p of estuary.players){p.root.visible=true;p.body.rotation.z=0;p.body.position.y=0}
}
function estuaryFrame(dt,t){
 const {fleet,players}=estuary,live=mode==='recital'
 fleet.forEach(({root,x,z,r},i)=>{
  root.position.set(x,floatHeight(x,z,t),z)
  root.rotation.set(.048*cos(t+i),r,.041*sin(t*1.37+i))
 })
 players.forEach((p,i)=>{
  p.root.visible=!live||variation!==2||!i
  p.body.rotation.z=(live?.054:.012)*sin(t*(live?4:1.5)+i)
  p.body.position.y=live?.046*Math.abs(sin(stageTime*7.48+i*.19)):0
  for(let k=0;k<2;k++)p.arms[k].rotation.x=!i?-.94+(live?.34*sin(7.48*stageTime+k*pi):0):live?-.43-.29*sin(3.74*stageTime+i):0
 })
 if(!live)return
 hero.root.visible=false
 stageTime+=dt
 const beat=Math.floor(stageTime/.42),part=Math.floor(beat/8),s=Math.max(1,1.38/camera.aspect)
 if(beat>=24)return pierAct('finish')
 if(variation===3){
  const {x,z}=fleet[part]
  camera.position.set(x+1.35*cos(stageTime*1.05),3.15,z+5.69)
  if(s>1.22)camera.position.set(x+Math.sign(x)*6.4*s,4.4,z+(part===0?-1:1)*2.61*s)
  camera.lookAt(x,1.99,z)
 }else{
  const solo=variation===2
  camera.position.set(8.5+(solo?.85:1.38)*cos(.44*stageTime),s>1.55?5.4:solo?1.99:2.32,91.6+(solo?2.59:5.42)*s)
  camera.lookAt(8.5,1.83,91.41)
 }
 if(stageBeat===beat)return
 stageBeat=beat
 const notes=[0,523,440,392,330,392,440,0,392,0,490,523,587,490,440,0,523,440,0,392,330,294,262,0]
 const f=variation===3?[392,440,523,659,587,523,440,0,294,392,440,392,330,294,262,0,523,587,659,784,659,587,523,0][beat]:notes[beat]
 if(f){
  tone(f,.37,.099)
  if(variation!==2){tone(f/2,.59,.068);tone(f*.75,.42,.047,.03)}
 }
 if(beat%2===0&&variation!==2)tone(variation===3?113:131,.16,.066)
 const caption=by('pierLyric')
 if(caption)caption.textContent=variation===3?pierNames[part]+' · '+pierLabel(part+1).slice(4):pierLine([2,0,1][part])
}
