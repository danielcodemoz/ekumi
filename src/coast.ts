// One draw call for the Indian Ocean. Projected ripples stay anchored in world space.
const tide={value:0},fidelity={value:1}
const oceanMat=new T.ShaderMaterial({
 uniforms:{clock:tide,detail:fidelity,lagoonTint:{value:0}},
 vertexShader:`
 uniform float clock;
 varying vec3 pos;
 void main(){
  vec3 p=position;
  p.y+=.084*sin(p.x*.91+p.z*.31+clock*1.58)
      +.052*sin(p.z*1.31-p.x*.58+clock*1.93)
      +.023*cos(p.x*2.83+p.z*1.82-clock*1.56);
  pos=p;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,
 fragmentShader:`
 varying vec3 pos;
 uniform float clock,detail,lagoonTint;
 float boxD(vec2 p,vec2 size){vec2 d=abs(p)-size;return length(max(d,vec2(0.)))+min(max(d.x,d.y),0.);}
 void main(){
  vec2 p=pos.xz;
  float d=length(cameraPosition-pos);
  float edge=min(boxD(p-vec2(2.35,-10.),vec2(12.05,29.)),boxD(p-vec2(2.5,-46.),vec2(10.,7.5)));
  edge=min(edge,boxD(p-vec2(-55.5,10.),vec2(16.5,19.)));
  if(lagoonTint>.5){
   edge=min(76.57-p.y,boxD(p-vec2(4.,54.),vec2(8.,2.5)));
   edge=min(edge,boxD(p-vec2(25.,58.),vec2(8.,2.)));
  }
  float pier=boxD(p-vec2(0.,22.8),vec2(2.5,3.98));
  pier=min(pier,boxD(p-vec2(-36.,20.),vec2(3.,2.4)));
  vec2 q=floor(p*vec2(4.,9.))/vec2(4.,9.);
  float t=clock;
  float crest=sin(2.7*q.x+1.3*q.y+t*2.2)+cos(4.4*q.y-1.2*q.x+t*1.4);
  float grain=sin(q.y*11.+sin(q.x*2.4+t)*1.7+t*2.)+sin(1.2*q.x+q.y*7.3-t);
  float v=crest*.34+grain*.26+pos.y*2.;
  vec3 deep=vec3(.025,.38,.53),reef=vec3(.01,.71,.69),shallows=vec3(.36,.9,.79);
  vec3 col=mix(reef,deep,smoothstep(5.,38.,edge+v*1.2));
  col=mix(col,shallows,1.-smoothstep(-.3,4.4,edge+v*.59));
  if(lagoonTint>.5)col=mix(col,vec3(.028,.67,.72),.23*(1.-smoothstep(12.,36.,edge)));
  col+=vec3(.025,.061,.052)*floor((v+.72)*2.)*.62;
  float close=1.-smoothstep(13.,34.,d);
  float lip=min(edge,pier);
  float foam=1.-smoothstep(.05,.29,abs(lip-.34-.24*sin(t*1.9+q.x+q.y*.51)-.15*grain));
  float wash=sin(lip*3.7+t*2.7+crest*.54);
  float strand=smoothstep(.83,1.,wash)*smoothstep(.0,1.4,grain+.45)*(1.-smoothstep(.7,3.2,lip));
  float sparkle=smoothstep(1.54,1.98,grain)*smoothstep(.07,1.36,crest);
  if(detail>.5){
   float sun=sin(q.y*6.3+q.x*1.5+t*2.2)+cos(q.x*2.1-q.y*5.+t*.98);
   col+=vec3(.98,.72,.42)*smoothstep(1.62,2.,sun)*smoothstep(.0,1.8,grain)*.95*close;
  }
  col=mix(col,vec3(.91,1.,.91),clamp(foam*.88+strand*.75+sparkle*close,0.,1.));
  col*=.76+.24*smoothstep(-.2,1.3,pier);
  vec2 sight=normalize(pos.xz-cameraPosition.xz);
  float shaft=smoothstep(.955,1.,dot(sight,vec2(-.464,-.886))+.013*crest);
  col=mix(col,vec3(1.,.73,.46),smoothstep(27.,99.,d));
  col=mix(col,vec3(1.,.76,.24),shaft*(.28+.72*smoothstep(.0,1.3,grain))*smoothstep(2.,11.,d));
  gl_FragColor=vec4(col,1.);
 }`
})
function seaGrid(size){
 let geo=new T.PlaneGeometry(270,270,size,size)
 // Put most vertices near the playable shore, and stretch the horizon.
 const p=geo.attributes.position
 const focus=v=>v*(.52+.48*(v/135)**2)
 for(let i=0;i<p.count;i++)p.setXY(i,focus(p.getX(i)),focus(p.getY(i)))
 geo.rotateX(-pi/2);geo.translate(0,-.34,-10)
 return geo
}
const seaLow=seaGrid(64),seaMedium=seaGrid(108),seaFine=seaGrid(150),ocean=new T.Mesh(seaFine,oceanMat)
scene.add(ocean)
function seaQuality(){
 fidelity.value=quality
 ocean.geometry=quality===0?seaLow:quality===1?seaMedium:seaFine
}
function floatHeight(x,z,t){
 return -.34+.084*sin(x*.91+z*.31+t*1.58)+.052*sin(z*1.31-x*.58+t*1.93)+.023*cos(x*2.83+z*1.82-t*1.56)
}
const skiffs=boats.map(g=>[g.position.x,g.position.z,g.rotation.y])
// A single reusable vertex buffer. Wing roots, wrists and tips have different arcs.
function makeFlock46(){
 const geom=new T.BufferGeometry(),positions=new T.BufferAttribute(new Float32Array(5*18*9),3)
 positions.setUsage(T.DynamicDrawUsage)
 geom.setAttribute('position',positions)
 const colors=new T.BufferAttribute(new Float32Array(positions.array.length),3)
 for(let i=0;i<colors.count;i++){
  const face=Math.floor(i/3)%18,wing=face>=6?(face-6)%6:-1
  const tint=face===4?0xf8a245:face===5||wing===5?0x283541:face===2||face===3||wing===1||wing===4?0xa0b2bc:0xf8eed4
  const c=new T.Color(tint)
  colors.setXYZ(i,c.r,c.g,c.b)
 }
 geom.setAttribute('color',colors)
 geom.boundingSphere=new T.Sphere(new T.Vector3(),13)
 const mesh=new T.Mesh(geom,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true}))
 mesh.visible=false;scene.add(mesh)
 return mesh
}
const flock=makeFlock46()
let flightAt46=-1,flightArea46=-1,flightCount46=0
function flock46(t){
 const area=game.area,overSea=mode==='sailing'||area<=2||area===5||area===6||area===16||area>=17&&area<=19||area===23
 const count=quality===0?2:quality===1?4:5
 flock.visible=(mode==='play'||mode==='sailing'||mode==='phone')&&!submerged&&!building&&sky.material.uniforms.night.value<.63&&storm38.value<.64
 if(!flock.visible)return
 const path=t*(overSea?.155:.21)+area*2.3
 const [cx,cz]=centre(area)
 const rx=overSea?19:15,rz=overSea?12:10
 const x=mode==='sailing'?-19:cx,z=mode==='sailing'?22:cz-(area===0?6:area>=5?4:0)
 flock.position.set(x+rx*cos(path),(overSea?10.3:13.6)+1.08*sin(path*2.6),z+rz*sin(path))
 flock.rotation.set(-.04*cos(path*2.6),Math.atan2(-rx*sin(path),rz*cos(path)),.16+.055*sin(path*2),'YXZ')
 flock.scale.setScalar(overSea?1:.72)
 if(flightArea46===area&&flightCount46===count&&t>=flightAt46&&t-flightAt46<(quality===0?.075:.032))return
 flightAt46=t;flightArea46=area;flightCount46=count
 const geometry=flock.geometry,attr=geometry.attributes.position
 let n=0,dx=0,dy=0,dz=0
 function point(x,y,z){attr.setXYZ(n++,dx+x,dy+y,dz+z)}
 for(let i=0;i<count;i++){
  const a=t*(overSea?8.6:12)+i*1.84
  const beat=clamp((sin(t*.97+i*1.73)+.31)*1.72,0,1)
  const side=i%2?1:-1,pair=Math.ceil(i/2)
  dx=side*pair*2.08+.21*sin(a*.19);dy=i*.28+.18*sin(a*.38)+.04*beat*cos(a)
  dz=-pair*1.78+.32*cos(a*.24)-i*.27
  // Keel, back, beak and fan tail.
  point(0,.09,.29);point(-.11,0,0);point(0,.05,-.33)
  point(0,.09,.29);point(0,.05,-.33);point(.11,0,0)
  point(0,.09,.29);point(0,-.11,0);point(-.11,0,0)
  point(0,.09,.29);point(.11,0,0);point(0,-.11,0)
  point(0,.09,.26);point(0,.06,.43);point(0,.015,.21)
  point(0,.02,-.16);point(-.16,.06,-.5);point(.16,.06,-.5)
  const lift=.16+.24*beat*sin(a),tip=.06+.53*beat*sin(a-.53),span=1-.18*Math.abs(tip)
  for(let k=-1;k<=1;k+=2){
   const u=k*.43,v=k*span
   point(0,.04,.15);point(u,lift,.15);point(u,lift-.045,-.12)
   point(0,.04,.15);point(u,lift-.045,-.12);point(0,.018,-.18)
   point(u,lift,.15);point(v*.84,tip,-.03);point(u,lift-.045,-.12)
   point(v*.84,tip,-.03);point(v*.84,tip-.02,-.18);point(u,lift-.045,-.12)
   point(u,lift-.045,-.12);point(v*.84,tip-.02,-.18);point(u,lift-.085,-.19)
   point(v*.84,tip,-.03);point(v,tip-.04,-.25);point(v*.84,tip-.02,-.18)
  }
 }
 geometry.setDrawRange(0,n);attr.needsUpdate=true
}
function coast(t){
 tide.value=t
 boats.forEach((g,i)=>{
  const [x,z,angle]=skiffs[i],a=t*.46+i*3.4
  g.position.set(x+.28*sin(a),floatHeight(x,z,t)-.035,z+.35*cos(a))
  g.rotation.set(.047*cos(a*3.1),angle+.082*sin(a),.054*sin(t*1.5+i))
 })
 flock46(t)
}
// Coral paving with staggered, hand-cut edges.
const paving=[0xeac291,0xf3d09e,0xffdbad,0xf4c992,0xefd0a4]
for(let i=0;i<92;i++){
 const z=18.66-i*.626
 for(let j=-2;j<=2;j++){
  const x=j*.65+(i%2?.16:-.16)
  if(Math.abs(z+23)<4.4)continue
  b(x,.001,z,.636,.022,.613,pick(paving))
 }
}
for(let z of [10,-2,-15,-29])for(let i=0;i<4;i++)for(let j=-10;j<9;j++){
 let x=j*.71+i%2*.3
 if(Math.abs(x)<1.83)continue
 b(x,.001,z-.9+i*.6,.693,.022,.586,pick(paving))
}
// Hand-set mooring lines, posts and brass nail heads.
for(let sign of [-1,1]){
 for(let j=0;j<4;j++){
  let z=19+2.4*j
  b(2.35*sign,.696,z,.32,.095,.32,0xd39859)
  for(let k=0;k<3;k++)b(2.35*sign,.37+k*.061,z,.311,.043,.316,0xf4ce89)
  if(j===3)continue
  for(let k=0;k<12;k++){
   let f=(k+.5)/12
   b(2.35*sign,.43-.26*sin(pi*f),z+2.4*f,.06,.06,.222,0xd69349,0,0,.34*cos(pi*f))
  }
 }
 for(let i=0;i<26;i++)b(1.92*sign,.007,19.12+i*.3,.065,.014,.065,0x694229)
}
// Fine façade details: carved timber doors, limestone surrounds and balconies.
for(let j=0;j<7;j++){
 const z=15-j*8.3
 for(let k of [-1,1]){
  b(6.39,1.2,z+k*.66,.24,2.45,.12,white)
  b(6.375,1.16,z+k*.31,.08,2.12,.045,0x113e43)
  for(let m of [.47,1.43,2])b(6.355,m,z+k*.31,.078,.056,.5,ochre)
  b(6.32,2.9,z+k*2.53,.23,.125,1.91,white)
 }
 if(j%3===1){
  b(5.99,3.87,z,1.19,.22,6.68,white)
  b(5.43,4.72,z,.12,.123,6.62,wood)
  for(let n=-10;n<=10;n++)b(5.43,4.26,z+n*.316,.076,.92,.085,0x266568)
  for(let k of [-1,1])b(5.92,4.72,z+k*3.28,1.08,.133,.13,wood)
 }
 for(let n=0;n<24;n++)b(6.425,.42+rnd()*.33,z+(rnd()-.5)*7.6,.055,.084+rnd()*.106,.14+rnd()*.25,pick(paving))
}
// Woven pennants across the market street.
for(const z of [10.9,-13.1,-29.5]){
 for(let i=0;i<41;i++){
  let f=i/40,x=6.3-12.6*f,y=5.04-1.1*sin(f*pi)
  b(x,y,z,.33,.047,.042,wood,0,.27*cos(f*pi))
  if(i%3===1){
   let shade=[0xe8402a,0x078f89,0xffaf17,white,0x1876a0][i%5]
   for(let k=0;k<3;k++)b(x,y-.102-k*.18,z,.59-.19*k,.183,.049,shade)
  }
 }
 for(let x of [-6.32,6.32]){b(x,2.54,z,.095,5.08,.1,wood);wall(x,z,.11,.11,1.2)}
}
// Distant coral islets and rock shelves along the sea wall.
for(let j=0;j<56;j++){
 let z=19-j
 for(let i=0;i<3;i++)b(-9.47-rnd()*.59,-.34+rnd()*.124,z+rnd()*.67,.47+rnd()*.59,.28,.59,pick([0xd69b67,0xf5c88e,0xbb8251]),rnd())
}
for(let j=0;j<32;j++){
 const a=j*2.4
 b(-92+cos(a)*8,.05,-25+sin(a)*16,6,1.1+rnd()*2,5,0x79967c)
}
flush()

// Chapel on the distant headland.
for(let j=0;j<32;j++){
 const a=j*2.4
 b(-14.8+cos(a)*4,-.22+rnd()*.34,-41+sin(a)*4,2.36,1.3,2.3,pick([0xbc825d,0xe9b677,0xca8d55]))
}
b(-14.7,.42,-41,8,.91,7,0xf4c486)
b(-15.4,2.15,-41,4.3,2.68,5.3,0xfff4d9)
for(let j=0;j<6;j++){
 b(-15.4,3.59+j*.196,-41,4.7-.72*j,.216,5.7,j%2?0xd65438:0xc74a2a)
 b(-15.4,3.57+j*.196,-38.28,4.36-.72*j,.212,.3,white)
}
b(-15.4,1.88,-38.28,1.16,2.02,.17,0x92442b)
b(-15.4,3.41,-38.081,.45,.58,.12,0x326569)
b(-13.4,3.4,-39,1.37,5.17,1.6,white)
for(let j=0;j<4;j++)b(-13.4,6.09+j*.18,-39,1.57-.38*j,.211,1.79-.42*j,ochre)
b(-13.4,5.35,-38.14,.58,.88,.12,0x493a32)
b(-13.4,6.99,-39,.095,.81,.09,wood);b(-13.4,7.13,-39,.53,.096,.09,wood)
flush(scene,mat,false)

