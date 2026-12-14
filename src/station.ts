// Station museum, public workshop and five-shot football court share the regional stage.
let lastScore=0,pitch=null,freight=null,shootout=null
function stationYard(){
 const blue=0x215d80,green=0x11605b,cream=0xffdf9b,iron=0x2a3b41
 b(0,-.8,83,94,1.6,107,0xcb8152)
 b(0,.007,83,4,.021,39,0xe9b56e)
 for(let i=0;i<28;i++){
  const x=i*3-42
  b(x,3,51-rnd()*6,4,6+rnd()*8,6,pick([0x669053,0x80a85b,0x4b8162]))
  for(const z of [60,83.6])b(x*.55,.022,z,.44,.03,2.45,wood)
 }
 for(let j of [-1,1]){
  for(const z of [60,83.6])b(0,.052,z+j*.78,65,.067,.134,iron)
  for(let k=0;k<6;k++)fruitTree(j*((j>0&&k>=3?23:16)+rnd()*3),70+k*5,1)
 }
 // Clock tower and platform arch.
 for(const j of [-1,1]){
  const x=j*2.85
  b(x,2.97,81,.49,5.94,.49,iron);b(x,.58,81,.76,1.16,.76,red);wall(x,81,.75,.75,6)
  b(x-j*.61,4.87,81,.23,2.17,.27,iron,0,-j*.73)
  b(x,3.7,81.42,.38,.72,.32,cream)
 }
 b(0,5.78,81,7.09,1.51,.48,green);b(0,6.6,81,7.48,.24,.86,gold)
 nameBoard(0,5.8,81.26,'DONDO','DONDO',6.32,'#124946')
 b(0,7.8,81,2.36,2.36,.47,iron);b(0,7.8,81.26,2.04,2.04,.07,white)
 for(let j=0;j<12;j++)b(.84*sin(j*pi/6),7.8+.84*cos(j*pi/6),81.31,.07,.15,.03,iron,0,-j*pi/6)
 b(.326,7.73,81.37,.7,.085,.08,iron,0,-.21);b(.12,7.59,81.34,.09,.54,.05,red,0,.52)
 for(let j=0;j<4;j++)b(0,9+j*.2,81,3.4-j*.79,.24,1.8-j*.29,red)
 for(let j of [-1,1])for(let k of [-1,1])b(-14+j*1.68,4,66+k*1.68,.35,8,.35,iron)
 b(-14,8,66,5,1,5,wood);b(-14,10,66,4.6,4,4.6,blue)
 for(const y of [8.7,11.5])b(-14,y,66,4.68,.18,4.68,cream)
 nameBoard(-14,10,68.32,'D • 08','D • 08',4.3,'#215d80')
 // Railway school. Desk with a drawing and a vise, pegboard and model wheels.
 roomShell(7.65,blue,true)
 tableAt(7.65,72.62,4.57,1.43)
 b(7.65,1.06,72.72,2.12,.04,.97,white)
 for(let k=0;k<3;k++)b(7.25+k*.36,1.1,72.72,.14,.045,.24+k*.15,blue)
 b(9.53,1.27,72.8,.6,.46,.77,blue)
 b(7.65,2.62,70.25,5.8,2.67,.26,green)
 for(let j=0;j<3;j++){
  const x=6.38+j*1.12
  b(x,2.45+j*.19,70.42,.44,.31,.09,white)
  b(x+.22,2.9+j*.19,70.42,.08,1,.09,white)
 }
 for(let i=0;i<3;i++){tableAt(4.43,74+i*2.86,2.7,1.15);b(4.4,1.27,74+i*2.86,1.57,.42,.55,blue);b(4.4,1.56,74+i*2.86,1.7,.19,.63,red)}
 // Museum carriage. Four benches on one side, three on the other.
 const cx=-7.65
 b(cx,.012,76,8.6,.046,12,wood)
 b(cx,2.35,70,8.6,4.7,.27,cream);wall(cx,70,8.6,.28,4.7)
 for(const j of [-1,1]){
  const edge=cx+4.19*j
  wall(edge,76,.24,12,4.7)
  b(edge,.73,76,.29,1.5,12,green);b(edge,4,76,.29,1.4,12,green)
  for(let k=0;k<=6;k++)b(edge,2.4,70+k*2,.34,2.1,.36,cream)
  for(let k=0;k<(j===1?3:4);k++){
   const z=72.75+2.38*k,x=cx+j*2.8
   b(x,.45,z,2.37,.87,.82,0xad3e2d);b(x,1.15,z-.34,2.37,1.12,.17,0x802820);b(x,1.73,z-.34,2.39,.09,.18,cream)
   for(let u of [-1,1]){b(x+u*1.07,1.18,z,.09,.13,.87,gold);b(x+u*1.07,.89,z+.36,.096,.5,.093,iron)}
   wall(x,z,2.34,.85,1.71)
  }
  const x=cx+j*2.99
  wall(x,82,2.62,.37,4.55)
  b(x,1,82,2.66,2,.39,green);b(x,3.38,82,2.66,2.53,.39,cream)
  b(x,2.8,82.23,1.84,1.43,.15,0x344e55)
  b(x,1.9,82.24,2.69,.21,.14,gold)
  b(x,1.31,82.27,.48,.44,.24,red);b(x,.42,82.28,1.1,.48,.27,iron)
  b(cx+j*1.74,1.78,82.35,.1,2.84,.11,cream)
 }
 b(cx,4.13,82,3.5,1.11,.42,cream)
 for(let k=0;k<4;k++)b(cx,4.63+.19*k,76,9.22-k*.66,.27,12.81-k*.11,iron)
 nameBoard(cx,4.08,82.27,'CARRUAGEM  07','CARRIAGE  07',4.5,'#134743')
 for(let j=0;j<5;j++){b(cx,4.52,71+j*2.5,7.98,.13,.22,wood);b(cx,4.41,71+j*2.5,1.68,.13,.52,white)}
 for(let j of [-1,1]){b(cx+j*2.47,2.49,70.19,1.85,2.81,.12,green);b(cx+j*2.47,2.49,70.28,1.62,2.54,.1,cream)
  for(let i=0;i<6;i++)b(cx+j*2.47,1.53+i*.36,70.37,1.37-.12*i,.17,.07,i%2?green:red)}
 tableAt(cx,71.39,2.71,1.1)
 nameBoard(cx,2.77,70.16,'08','08',2.33,'#144a47')
 b(cx,1.43,71.37,.14,.88,.19,iron);b(cx,1.9,71.37,.34,.37,.31,iron)
 // Miniature on the platform.
 tableAt(-4,84.67,3.14,1.08)
 for(let j=0;j<7;j++)b(-5.14+j*.38,1.22,84.63,.28,.32,.38,green)
 b(-4,1.77,84.18,3.23,.84,.1,iron)
 nameBoard(-4,1.76,84.25,'MAQUETE','MODEL',2.89,'#193540')
 for(let i=0;i<3;i++){
  const z=89+3*i
  b(-11,.53,z,4.4,.19,1,wood);wall(-11,z,4.46,1.04,.8)
  for(let j of [-1,1])b(-11+1.73*j,.22,z,.19,.52,.82,iron)
 }
 nameBoard(-6.9,3.88,89.3,'PLATAFORMA  1','PLATFORM  1',4.86,'#194d51')
 b(-6.9,3.89,89.17,5,.99,.22,green);b(-8.81,1.9,89.17,.18,3.88,.23,iron);wall(-8.81,89.17,.22,.26)
 flush()
 const relief=group(scene,-4,1.07,85.06)
 for(const i of [-1,0,1]){b(i*.77,.035,0,i<0?.13:.57,.07,.1,gold);if(i>0)b(.77,.035,-.2,.57,.07,.1,gold)}
 flush(relief);relief.visible=!!(game.errands&1024)
 freight=group(scene,0,0,60)
 for(let i=0;i<4;i++){
  const x=-i*8.25
  b(x,.74,0,8,.6,3,iron);b(x,2.27,0,7.64,2.82,2.96,[red,blue,green,ochre][i])
  b(x,3.77,0,7.96,.32,3.22,white)
  for(let j=-2;j<=2;j++)b(x+1.45*j,2.72,1.51,1.13,1.14,.13,iron)
  for(let j of [-1,1])b(x+j*2.88,.46,1.48,.97,.97,.34,dark)
 }
 flush(freight,mat,false)
 makePitch(relief)
 resident(-5,90,1,0,2,0,'visitor',.69).local='bento'
 resident(10.45,74.4,3,2,3,1,'visitor',-.87)
 resident(11.7,98.65,2,3,1,0,'visitor',-1.6)
 wanderer(-2.83,90.4,1.48,1);wanderer(-12.73,86.2,2.29,2)
 refreshStreetSigns()
}

function makePitch(relief){
 // Rotate the pitch towards the east stand to keep the school entrance clear.
 const field=group(scene,8,0,92);field.rotation.y=-pi/2
 const local=group(field,-8,0,-92)
 const netWall=(x,z,w,d,h)=>wall(100-z,x+84,d,w,h)

 for(let j=0;j<12;j++)b(8,.016,85.5+j*1.17,10.88,.037,1.18,j%2?0x489551:0x519d58)
 for(const j of [-1,1]){
  b(8+j*5,.05,92,.075,.03,12.34,white)
  b(8+j*3.01,1.47,86,.15,2.91,.15,white)
  netWall(8+j*3.01,86,.15,.15,3)
  b(8+j*4,.05,87.6,.08,.03,3.28,white)
  b(8,.05,92+j*6,10,.03,.08,white)
 }
 b(8,.05,89.22,8,.03,.08,white)
 b(8,2.94,86,6.23,.17,.16,white)
 for(let j=0;j<19;j++)b(5+j/3,1.49,85.39,.031,2.88,.031,white)
 for(let j=0;j<9;j++)b(8,.34+j*.32,85.39,6,.03,.03,white)
 netWall(8,85.39,6,.08,3)
 b(8,.056,94,.32,.027,.31,white)
 flush(local)
 // The far stand, sun shades and team pennants.
 for(let j=0;j<3;j++){
  b(8,.27+j*.37,83.44-j*1.4,12,.51+j*.74,1.53,0xd39361)
  for(let n=0;n<11;n++){
   if((n+j*3)%4===0)continue
   const x=2.8+n*1.04,z=83.55-j*1.4,y=1+j*.74,c=pick([0x1955ac,0xffbb19,0xe45b24,0x156252,white]),face=pick(skins)
   b(x,y,z,.54,.84,.4,c);b(x,y+.66,z,.48,.53,.43,face);b(x,y+.92,z,.51,.18,.45,0x29262b)
   for(let sign of [-1,1]){b(x+sign*.35,y+.17,z,.17,.72,.18,face,0,sign*.22);b(x+sign*.13,y-.28,z+.35,.21,.24,.55,0x133954)}
  }
 }
 for(const x of [2,8,14])b(x,2.72,80.24,.18,5.44,.21,teal)
 for(let i=0;i<14;i++)b(1.82+i*.95,5.41,82,.95,.24,4.53,i%2?white:0x175ac3,0,0,.08)
 flush(local,mat,false)
 const ball=group(local,8,.346,94)
 for(let i=0;i<3;i++)b(0,0,0,i===0?.54:.41,i===1?.54:.41,i===2?.54:.41,white)
 for(const j of [-1,1]){b(0,0,.27*j,.18,.18,.04,0x113644);b(.27*j,0,0,.04,.18,.18,0x113644);b(0,.27*j,0,.18,.04,.18,0x113644)}
 flush(ball,mat,false)
 const keeper=avatar({skin:1,shirt:0,hair:0,model:0},'visitor')
 local.add(keeper.root);keeper.root.position.set(8,.05,86.67);keeper.shade.visible=false
 pitch={keeper,ball,relief}
}
function pitchHUD(){
 return '<div class="cup"><span id="points" aria-live="polite">DONDO · 0 / 5</span>'+btn('play',L('Sair','Exit'))+'</div><div class="shoot">'+btn('d-shot0','← '+L('Esquerda','Left'))+btn('d-shot1',L('Centro','Centre'),'gold')+btn('d-shot2',L('Direita','Right')+' →')+'</div>'
}
function startPitch(){
 park();shootout={attempt:0,score:0,time:0,flight:0,target:0,stopped:false,frozen:0}
 show('penalties');pitchFrame(0)
}
function leavePitch(){
 shootout=null
 if(!pitch)return
 pitch.ball.position.set(8,.346,94)
 const k=pitch.keeper;k.root.position.set(8,.05,86.67);k.root.rotation.z=0;k.pose(0,0,0,0,0)
 hero.root.visible=!game.first
}
function kick(lane){
 const s=shootout
 if(!s||s.flight||mode!=='penalties')return
 s.frozen=pitch.keeper.root.position.x-8
 s.target=lane*2.34;s.stopped=Math.abs(s.target-s.frozen)<1.27
 s.flight=.001;tone(96,.09,.09)
}
function pitchFrame(dt){
 const s=shootout,k=pitch.keeper,ball=pitch.ball
 hero.root.visible=false;hero.shade.visible=false;envelope.visible=false
 const zoom=Math.max(1,1.16/camera.aspect)
 camera.position.set(4.6-zoom*4.18,2.38+zoom*.34,92);camera.lookAt(10.75,1.12,92)
 s.time+=dt
 const pos=s.flight?s.frozen:2.32*sin(s.time*2.51+s.attempt*1.7)
 k.root.position.y=.05;k.root.position.x=8+pos;k.pose(s.time*10,s.flight?0:.41,0,0,s.time)
 k.arms[0].rotation.z=-1.22;k.arms[1].rotation.z=1.22
 if(!s.flight)return
 s.flight+=dt
 const t=clamp(s.flight/.49,0,1),dive=Math.sign(s.target-pos)
 k.root.rotation.z=-dive*.5*t;k.root.position.x=8+pos+dive*.37*t
 k.root.position.y+=.32*sin(t*pi)
 ball.position.set(8+s.target*t,.346+1.14*t+3.2*t*(1-t),94-t*(s.stopped?6.95:8.29))
 ball.rotation.x=-16*t;ball.rotation.y=6*t
 if(s.flight>=.49&&s.flight-dt<.49){
  s.attempt++
  if(!s.stopped){s.score++;chime(true)}else tone(158,.12,.06)
  const score=by('points')
  if(score)score.textContent=(s.stopped?L('Defesa','Saved'):L('Golo!','Goal!'))+' · '+s.score+' / '+s.attempt
 }
 if(s.flight>.49){
  const t2=clamp((s.flight-.49)/.53,0,1)
  ball.position.y-=1.15*t2*t2
  if(s.stopped)ball.position.z+=t2*3.14
 }
 if(s.flight>=1.09){
  if(s.attempt>=5){lastScore=s.score;game.best=Math.max(game.best,s.score);return keep('finalGoal')}
  s.flight=0;k.root.rotation.z=0;ball.position.set(8,.346,94)
 }
}
