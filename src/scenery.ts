// A single region is built on this stage. Release its geometry on departure.
let loadedCity=0,northBase=0,northCast=0,castStart=0,submerged=false
function seaAt(id,x,z){
 if(id===5||id===6)return z<76.6&&z>67&&Math.abs(x)<13.95
 if(id===2)return x>=64.4&&x<=74&&z>=10&&z<=19.8
 return id===0&&x>=2.07&&x<=12&&z>18.9&&z<=26.4
}
const swimming=()=>seaAt(game.area,game.x,game.z)
const shoal=group(),reef=group()
for(let j=0;j<10;j++){
 const x=sin(4*j)*2.5,y=cos(j*5)*.58,z=sin(j*7)*1.3
 b(x,y,z,.4,.16,.11,j%2?gold:0x76d6d2);b(x-.24,y,z,.11,.22,.06,0xf37546)
 b(x+.12,y+.03,z,.04,.04,.133,dark)
}
flush(shoal);shoal.visible=false
b(0,-5.54,0,38,.82,30,0xcab385)
for(let i=0;i<86;i++){
 const x=sin(i*4)*i*.097,z=cos(i*4)*i*.075
 b(x,-4.96,z,.39,.46+(i%6)*.14,.44,[0x198067,0xf18470,0xe9aa42][i%3])
}
flush(reef);reef.visible=false
// Underside of the water, rendered only during a dive.
const ceiling=new T.Mesh(new T.PlaneGeometry(68,68),new T.ShaderMaterial({
 side:T.DoubleSide,uniforms:{clock:{value:0}},
 vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 p;uniform float clock;
 void main(){
  vec2 q=floor(p*vec2(3.,8.))*.25;
  float ripple=sin(q.x*2.+clock+sin(q.y*4.))+cos(q.y*2.+clock*.68+q.x);
  vec3 light=mix(vec3(.05,.58,.62),vec3(.55,.92,.81),smoothstep(.4,1.94,ripple));
  gl_FragColor=vec4(mix(light,vec3(.031,.404,.467),smoothstep(2.,17.,distance(cameraPosition.xz,vec2(p.x,71.-p.y)))),1.);
 }`
}))
ceiling.rotation.x=-pi/2;ceiling.position.set(0,-.45,71);ceiling.visible=false;scene.add(ceiling)
function surfaceNow(){
 reef.visible=shoal.visible=ceiling.visible=false;sky.visible=true;scene.background.setHex(0xffe3b2)
 submerged=false;ocean.visible=true;scene.fog.color.setHex(0xffbc91);scene.fog.density=.0145
}
function waterPose(){
 hero.spot.visible=!swimming()
 if(!swimming()){if(submerged){surfaceNow();if(mode==='play')show('play')}return}
 riding=false;jump=lift=0
 hero.root.position.y=(submerged?-4.32:-1.64)+sin(game.seconds*3)*.065
 hero.body.rotation.x=.73+walkMix*.4
 for(let i of [0,1]){
  hero.arms[i].rotation.x=-1.18+sin(game.seconds*3+i*pi)*.85
  hero.arms[i].rotation.z=(i?1:-1)*.88
  hero.legs[i].rotation.x=.26+cos(game.seconds*5+i*pi)*.43
 }
 if(submerged){
  const cx=game.area===2?69:game.area===0?7:0,cz=game.area===2?15:game.area===0?23:71
  reef.visible=game.area<5;reef.position.set(cx,0,cz);ceiling.position.set(cx,-.45,cz)
  shoal.visible=true
  const a=game.seconds*.57
  shoal.position.set(cx+4*sin(a),-2.55+.35*sin(2*a),cz+2.9*cos(a));shoal.rotation.y=a
  sky.visible=false;ceiling.visible=true;ceiling.material.uniforms.clock.value=game.seconds;scene.background.setHex(0x086777)
  scene.fog.color.setHex(0x086777);scene.fog.density=.082;ocean.visible=false
  const ax=sin(game.yaw),az=-cos(game.yaw),d=game.first?0:3.9,side=game.first?0:1.85
  camera.position.set(game.x-ax*d-az*side,game.first?-3.07:-2.3,game.z-az*d+ax*side)
  camera.lookAt(game.x+ax*2.7,(game.first?-3.07:-3.75)-Math.sin(tilt)*1.63,game.z+az*2.7)
 }else if(game.first)camera.position.y=.32
 else camera.position.y=Math.max(.7,camera.position.y-.7)
}
function loadRegion(){
 surfaceNow()
 const id=mode==='create'?0:game.area
 if(loadedCity===id){if(pitch)pitch.relief.visible=!!(game.errands&1024);return}
 pitch=null;freight=null;streetSigns.length=0;streamers.length=0;fans.length=0;speaker=null
 if(loadedCity>=5){
  blockers.length=northBase
  people.length=northCast
  for(const obj of scene.children.slice()){
   // The hero and user-created parts can be rebuilt while visiting.
   if(!obj.userData.north)continue
   obj.traverse(m=>{
    if(m.isInstancedMesh)m.dispose()
    else if(m.isMesh){m.geometry.dispose();if(m.material!==shadeMat){m.material.map?.dispose();m.material.dispose()}}
   })
   scene.remove(obj)
  }
 }
 loadedCity=id
 if(id<5)return
 northBase=blockers.length;northCast=people.length;castStart=scene.children.length
 const oldSeed=seed;seed=id*1571
 if(id>=14){
  if(id===15)stationYard();else chimoioStreet()
  for(const obj of scene.children.slice(castStart))obj.userData.north=true
  seed=oldSeed;return
 }
 const bay=id===5||id===6,rail=id===8,river=id===11||id===13,forest=id===7||id===10
 const accents=[teal,0x175799,0x5d783d,red,0x23758e,0x9a5130,teal,0xba4351,0xb73d29],accent=accents[id-5]
 const base=[0xd9a97a,0xf6d998,0xb6aa65,0xc18a69,0x91aa6a,0xa8bf60,0xe7b977,0xcfaf84,0xc87745][id-5]
 if(river){
  b(0,-.74,69,36,1.48,14,base);b(0,-.74,92,36,1.48,20,base)
  for(let n=0;n<22;n++)b(0,-.16,76+n*.29,5.4,.32,.27,wood)
  for(let s of [-1,1]){b(2.6*s,.81,79,.17,.17,6.32,red);for(let n=0;n<=4;n++)b(2.6*s,.37,76+n*1.5,.16,1,.16,white)}
 }else b(0,-.75,bay?89:82,36,1.5,bay?26:42,base)
 if(!bay&&!river)b(0,.009,83,4.8,.022,35,forest?0xd7945a:0xf6ce95)
 for(let j=0;j<136;j++){
  const x=-14+rnd()*28,z=bay?77+rnd()*22:68+rnd()*30
  if(!river||z<76||z>82)b(x,.022,z,.16+rnd()*.44,.015,.19,forest?pick([0x8da844,0xb9bd60]):pick(paving))
 }
 for(const side of [-1,1]){
  if(!forest&&![5,8,13].includes(id))house(side*13,90,5,6,id===12?6:id===9?4.6:3.4,accent,true)
  if(!bay&&!river&&!forest&&id!==8)house(side*13,75,5,5,3.77,side<0?accent:teal)
  for(let j=0;j<4;j++){
   const x=side*(j===3?6:10.4+rnd()),z=[69,81,87,95][j]
   if(!bay||z>76) {
    if(forest){
     wall(x,z,.54,.54);b(x,2,z,.51,4,.51,wood)
     for(let k=0;k<13;k++)b(x+cos(k)*1.45,3+rnd()*2.4,z+sin(k)*1.45,2.35,1.79,2.3,pick([0x44844c,0x8aab40,0x347057]))
    }else if(![8,9,13].includes(id))palm(x,z,4.1+rnd()*2)
   }
  }
  if(!bay)for(let j=0;j<7;j++)b(side*(6+rnd()*20),-.41,56-rnd()*7,9,7+rnd()*10,8,forest?0x547a44:0xa7896d)
 }
 kiosk(-5,86.3,accent)
 districtDetail(id,accent)
 for(const [i,[x,z]] of northStops().entries()){
  if(i===0||i===5||id===5&&i===1)continue
  wall(x,z,1.32,.78,1.32)
  b(x,.55,z,1.32,1.1,.74,wood);b(x,1.13,z,1.53,.19,.97,white)
  b(x,1.48,z,.82,.61,.38,accent);b(x,1.48,z+.21,.49,.28,.05,gold)
  if(id===6||id===12){
   b(x,2.54,z,2.32,1.4,.09,dark);b(x,2.54,z+.07,2.16,1.26,.08,white)
   for(let k=-2;k<=2;k++)b(x+k*.36,2.53,z+.14,.25,.8,.05,[red,teal,gold][(k+2+i)%3],0,k*.2)
  }
 }
 if(rail){
  for(let j=-15;j<16;j++)b(j,.056,69,.32,.11,2.82,wood)
  for(let j of [-1,1])b(0,.17,69+j*.84,32,.17,.14,dark)
  for(let i of [-1,0,1]){
   const x=i*8.8
   b(x,1.96,69,8.4,2.96,2.6,0x236769);b(x,3.52,69,8.62,.27,2.86,white)
   b(x,1.31,70.31,8.44,.23,.1,gold);wall(x,69,8.51,2.72)
   for(let j=-2;j<=2;j++)b(x+j*1.52,2.48,70.32,1.2,1.06,.12,0x143746)
   for(let j of [-1,1])b(x+j*2.76,.51,70,.83,.86,.59,0x302627)
  }
 }else if(bay){
  b(0,-5.55,67,40,.8,24,0xb69d6b)
  for(let j=0;j<95;j++){
   const x=rnd()*28-14,z=rnd()*11+64
   if(Math.abs(x)>2)b(x,-5.02,z,.54,rnd()*1.72,.61,pick([0x079783,0xf09469,0xedba64,0x439a5b]))
  }
  if(id===5){b(0,-3.74,68,3.2,1.87,.4,teal);enamel(0,-3.62,68.24,'17  /  NURU',3)
  b(0,-.22,71,.66,1.13,.66,red);b(0,.38,71,.5,.21,.5,white)
  b(0,.92,71,.08,1.22,.08,dark);b(.36,1.31,71,.69,.52,.07,gold)}
  flush();boat(-8,71,-.34);boat(8,67,.69)
 }else if(id===10){
  for(let j=0;j<9;j++)for(let x=-14;x<=14;x+=2)b(x,.48+j*.4,66-j*1.1,1.95,1.6+j*.5,1,pick([0x638a34,0x86b13f,0x487a45]))
 }else if(id===7){
  for(let j of [-1,1])for(let k=0;k<3;k++)b(5*j,.39+k*.64,70,1.56,.53,1.36,k===1?wood:ochre)
 }else if(id===6||id===12){
  for(let j=0;j<8;j++){
   b(-10+3*j,2.32,68,2.65,4.54,1.22,[red,white,teal,ochre][j%4]);b(-10+3*j,4.7,68,2.96,.36,1.64,red)
  }
 }
 flush()
 resident(-5,88,id%5,id%4,id%4,id%2,'visitor',.7)
 resident(id===13?5:4,94,(id+2)%5,(id+1)%4,2,0,'visitor',-.54)
 wanderer(2.72,91.6,2.05,id)
 wanderer(-2.85,95.2,1.78,id+1)
 for(const obj of scene.children.slice(castStart))obj.userData.north=true
 seed=oldSeed
}
