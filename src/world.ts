// EKUMI • Island scenery. One instanced batch per area, shared unit cube.
const T=THREE, scene=new T.Scene(), camera=new T.PerspectiveCamera(55,1,.06,155)
const pi=Math.PI, sin=Math.sin, cos=Math.cos, clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const renderer=new T.WebGLRenderer({antialias:false,alpha:false,powerPreference:'low-power'})
document.body.prepend(renderer.domElement)
scene.background=new T.Color(0xffe3b2)
scene.fog=new T.FogExp2(0xffbc91,.0145)
const sky=new T.Mesh(new T.SphereGeometry(125,24,16),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{night:{value:0},dawn:{value:0},breeze:{value:0}},
 vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`
 varying vec3 ray;
 uniform float night,dawn,breeze;
 void main(){
  vec3 n=normalize(ray);
  float h=n.y;
  vec3 warm=mix(vec3(1.,.77,.46),vec3(.99,.48,.39),smoothstep(-.055,.21,h));
  vec3 col=mix(warm,vec3(.48,.33,.65),smoothstep(.15,.52,h));
  col=mix(col,mix(vec3(1.,.86,.65),vec3(.19,.56,.78),smoothstep(.01,.65,h)),dawn);
  vec2 q=floor(vec2(48.,86.)*n.xz/max(.10,h)+vec2(.35*breeze,0.))*.102;
  float haze=sin(q.x+cos(q.y))*.51+cos(q.y*.77)+.35*cos(q.x*2.+q.y*1.9);
  col=mix(col,vec3(1.,.91,.78),smoothstep(.89,1.69,haze)*smoothstep(.05,.23,h)*.44);
  vec2 p=vec2(dot(n,vec3(.886,0.,mix(-.464,.464,dawn))),n.y-.14-.085*dawn);
  float d=length(p);
  if(n.z<0.){
    col+=vec3(.19,.29,.02)*exp(-5.2*d);
    col+=vec3(.19,.15,.1)*exp(-17.*d);
    col=mix(col,vec3(1.,1.,.77),1.-smoothstep(.041,.043,max(abs(p.x),abs(p.y))));
  }
  if(night>0.){
   vec3 evening=mix(vec3(.38,.32,.54),vec3(.038,.093,.225),smoothstep(-.05,.39,h));
   vec2 grid=vec2(atan(n.x,n.z),asin(clamp(n.y,-1.,1.)))*64.;
   float star=fract(sin(dot(floor(grid),vec2(71.13,23.7)))*41319.75);
   vec2 cell=abs(fract(grid)-.5);
   evening+=vec3(.93,.91,.74)*step(.97,star)*(1.-smoothstep(.04,.14,max(cell.x,cell.y)))*smoothstep(.02,.25,h);
   vec2 moon=abs(n.xy-vec2(.32,.38));
   if(n.z<0.){
    evening+=vec3(.20,.24,.27)*exp(-10.*length(moon));
    evening=mix(evening,vec3(.95,.94,.8),1.-smoothstep(.038,.042,max(moon.x,moon.y)));
   }
   col=mix(col,evening,night);
  }
  gl_FragColor=vec4(col,1.);
 }`
}))
scene.add(sky)
const skylight=new T.HemisphereLight(0xffeee8,0xffbcba,1.61);scene.add(skylight)
const sun=new T.DirectionalLight(0xffcf83,2.48)
sun.position.set(-19,26,-39);sun.target.position.set(0,0,-10)
Object.assign(sun.shadow.camera,{left:-36,right:36,top:48,bottom:-48,near:.1,far:100})
sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.025;sun.shadow.bias=-.0003
sun.castShadow=true;scene.add(sun,sun.target)
const rim=new T.DirectionalLight(0xffb859,.84)
rim.position.set(-9,2,2);scene.add(rim)
renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
const cube=new T.BoxGeometry(),mat=new T.MeshLambertMaterial(),ghost=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.47,depthWrite:false})
let seed=38271
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const pick=a=>a[Math.floor(rnd()*a.length)]
let batch=[],tmp=new T.Object3D(),color=new T.Color()
function b(x,y,z,w,h,d,c,ry=0,rz=0,rx=0){batch.push([x,y,z,w,h,d,c,ry,rz,rx])}
function flush(parent=scene,material=mat,shadow=true){
 sendPalms38(parent)
 if(!batch.length)return
 let m=new T.InstancedMesh(cube,material,batch.length)
 batch.forEach(([x,y,z,w,h,d,c,ry,rz,rx],i)=>{
  tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(rx,ry,rz,'YXZ');tmp.updateMatrix()
  m.setMatrixAt(i,tmp.matrix);m.setColorAt(i,color.set(c))
 })
 m.receiveShadow=true;m.castShadow=shadow;parent.add(m);batch=[];return m
}
function group(p=scene,x=0,y=0,z=0){let a=new T.Group();a.position.set(x,y,z);p.add(a);return a}
function clearGroup(g){g.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.isSkinnedMesh){o.skeleton.dispose();o.geometry.dispose()}else if(o.isMesh){o.geometry.dispose();if(o.material!==contact38&&o.material!==print39)o.material.dispose()}});g.clear()}
const wood=0x935330,dark=0x552c29,teal=0x008b87,ochre=0xe59840,white=0xffefd0,red=0xc84229,gold=0xffb811
const blockers=[]
function wall(x,z,w,d,h=3){blockers.push({x,z,w,d,h})}
function basket(x,y,z){
 b(x,y+.21,z,.64,.42,.55,0xcd8636)
 for(let i=0;i<3;i++)b(x,y+.1+i*.16,z,.68,.045,.59,0xffbd51)
 for(let i=0;i<8;i++)b(x+(i%3-1)*.19,y+.49+(i>5?.13:0),z+(i<3?-.11:.1),.18,.18,.17,[gold,0xff611b,0x8da320][i%3],i)
}
// Reusable chamfered profiles, from sill to roof. Built once for each silhouette.
function contour38(cut,top=1,lean=0){
 const positions=[],normals=[],tex=[],idx=[]
 function quad(a,b,c,d){
  const start=positions.length/3
  const n=new T.Vector3().subVectors(b,a).cross(new T.Vector3().subVectors(c,a)).normalize()
  for(const v of [a,b,c,d]){positions.push(v.x,v.y,v.z);normals.push(n.x,n.y,n.z)}
  tex.push(0,0,1,0,1,1,0,1);idx.push(start,start+1,start+2,start,start+2,start+3)
 }
 const u=.5-cut
 const ring=y=>[[-u,.5],[u,.5],[.5,u],[.5,-u],[u,-.5],[-u,-.5],[-.5,-u],[-.5,u]].map(([x,z])=>new T.Vector3(x*(y>0?top:1),y,z*(y>0?top:1)+(y>0?lean:0)))
 const lo=ring(-.5),hi=ring(.5)
 for(let i=0;i<8;i++){const j=(i+1)%8;quad(lo[i],lo[j],hi[j],hi[i])}
 for(let i of [1,3,5]){quad(hi[0],hi[i],hi[i+1],hi[i+2]);quad(lo[0],lo[i+2],lo[i+1],lo[i])}
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(tex,2));g.setIndex(idx)
 return g
}
const foliage38=new T.IcosahedronGeometry(.61,0)
const soft38=contour38(.17),body38=contour38(.094,.96),cab38=contour38(.065,.79,-.044)
function soften38(parent,form=soft38,shadow=false){
 const m=flush(parent,mat,shadow);if(m)m.geometry=form;return m
}
const palmBatch38=[],wind38={value:0},gust38={value:0}
const leaf38=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
leaf38.onBeforeCompile=s=>{
 s.uniforms.wind38=wind38;s.uniforms.gust38=gust38
 s.vertexShader='uniform float wind38,gust38;\n'+s.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 float sway=sin(wind38*1.85+instanceMatrix[3].x*.45+position.z*1.2);
 float tip=dot(position.xz,position.xz)*.14;
 transformed.x+=tip*(.14+gust38*.36)*sway;
 transformed.y+=tip*(.08+gust38*.16)*sin(wind38*2.2+position.x*1.5+sway);
 `)
}
const fan38=palmFan43()
function sendPalms38(parent){
 if(!palmBatch38.length)return
 const leaves=new T.InstancedMesh(fan38,leaf38,palmBatch38.length)
 palmBatch38.forEach(([x,y,z,a],i)=>{
  const scale=clamp(y/5,.68,1.18)
  leaves.setColorAt(i,color.setHex([0xffffff,0xdef39b,0xb9ecd7,0xffecb8][Math.abs(Math.floor(x+z))%4]))
  tmp.position.set(x,y,z);tmp.scale.set(scale,scale*(.87+.19*cos(a)),scale);tmp.rotation.set(0,a,0);tmp.updateMatrix();leaves.setMatrixAt(i,tmp.matrix)
 })
 leaves.castShadow=true;parent.add(leaves);palmBatch38.length=0
}
function softSpot38(){
 const bytes=new Uint8Array(64*64*4)
 for(let i=0;i<4096;i++){
  const d=Math.hypot((i%64-31.5)/32,((i>>6)-31.5)/32)
  bytes.set([255,255,255,Math.round(255*Math.max(0,1-d*d)**2)],i*4)
 }
 const t=new T.DataTexture(bytes,64,64);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t
}
const contact38=new T.MeshBasicMaterial({map:softSpot38(),transparent:true,depthWrite:false,color:0x231936,opacity:.58})
function contactPatch38(root,w,d){
 const m=new T.Mesh(new T.PlaneGeometry(w,d),contact38);m.rotation.x=-pi/2;m.position.y=.048;root.add(m);return m
}

function palm(x,z,h){
 wall(x,z,.45,.45,1)
 const dir=rnd()*6
 const count=Math.ceil(h*1.73)
 for(let i=0;i<count;i++){
  const u=(i+.5)/count,t=h*u,r=.48-.19*u
  b(x+sin(dir)*t*.156,t,z+cos(dir)*t*.156,r,h/count+.049,r,i%3?0x9c6540:0x795336,dir,0,.155)
 }
 x+=sin(dir)*h*.156;z+=cos(dir)*h*.156
 palmBatch38.push([x,h+.28,z,dir])
 for(let i=0;i<3;i++)b(x+sin(i*2)*.33,h-.11,z+cos(i*2)*.33,.35,.43,.37,0xbca029)
}
function flowers(x,z){
 b(x,.28,z,.73,.55,.71,0xcd552b);b(x,.53,z,.79,.1,.77,0xef7941)
 for(let i=0;i<9;i++)b(x+rnd()*.75-.38,.7+rnd()*.47,z+rnd()*.76-.38,.33,.32,.33,i<5?0x4c9038:0xe7336c)
}
function house(x,z,w,d,h,accent,front=false){
 wall(x,z,w,d,h+.7)
 const sign=x>0?-1:1,ix=x+sign*w/2
 b(x,h/2-.07,z,w,h+.14,d,pick([0xffefcb,0xf5dab5,0xfff7dd,0xffd29b]))
 b(x,.26,z,w+.1,.52,d+.1,0xd88b42)
 b(x,h,z,w+.34,.24,d+.36,white)
 roof43(x,h+.08,z,w,d,0,0xbd4829)
 for(let j of [-1,0,1]){
  const door=j===0,u=z+j*d*.323
  b(ix,door?1.13:1.62,u,.19,door?2.26:1.44,1.23,accent)
  b(ix,2.42,u,.42,.19,1.6,ochre)
  b(ix,door?.08:.93,u,.36,.17,1.5,white)
  if(door)b(ix+sign*.12,1.16,u-.41,.16,.14,.14,gold)
  else for(let k=-3;k<=3;k++)b(ix+sign*.13,1.62+k*.166,u,.1,.075,1.06,0x104854)
  if(h>5){b(ix,h-1.42,u,.15,1.54,1.26,accent);b(ix,h-2.2,u,.45,.16,1.52,white)}
 }
 for(let j of [-1,1]){
  let zz=z+j*d*.5
  for(let u of [-1,1]){b(x+u*w*.24,1.75,zz,1.28,1.44,.17,accent);b(x+u*w*.24,2.52,zz,1.54,.16,.32,white)}
 }
 if(front){
  b(ix+sign*.19,2.26,z+1.23,.07,2,1.18,0xb92824)
  for(let i=0;i<5;i++)for(let j=0;j<8;j++)if((j+i)%2===0)b(ix+sign*.24,1.4+j*.24,z+.79+i*.22,.07,.17,.17,(i+j)%4?gold:teal,0,0,.78)
  for(let j=0;j<19;j++)b(ix+sign*rnd()*.4,h-j*.08,z-d*.47+rnd()*1.3,.54,.56,.48,pick([0xb31c63,0x477932,0xe43782,0xff6194]))
 }
 flowers(ix+sign*.61,z-d*.38)
}
function boat(x,z,a){
 let g=group(scene,x,-.43,z);g.rotation.y=a
 for(let i=-4;i<=4;i++){
  b(i*.57,.04+Math.abs(i)*.047,0,.61,.46,1.57-Math.abs(i)*.31,wood)
  b(i*.57,.25+Math.abs(i)*.047,0,.61,.12,1.64-Math.abs(i)*.31,teal)
 }
 b(0,2.29,0,.095,4.22,.11,wood)
 for(let j=0;j<15;j++)b(.9-j*.073,1.02+.223*j,.07,2.5-j*.158,.24,.045,white)
 b(1,2.61,0,.08,4.6,.08,wood,0,.625)
 for(let i=-3;i<=3;i++)b(i*.57,.105+Math.abs(i)*.047,0,.59,.082,1.61-Math.abs(i)*.31,i%2?red:white)
 b(.36,4.33,.02,.76,.22,.048,red);b(.68,4.24,.02,.22,.14,.048,gold)
 flush(g,mat,false);return g
}
// Sea, beaches, coral streets and the wooden jetty
// Keep the town layout independent from the animated ocean.
for(let i=0;i<460*5;i++)rnd()
for(let i=0;i<38;i++)b(rnd()*125-62,9+rnd()*11,rnd()*161-95,4+rnd()*9,.29+rnd()*.36,2+rnd()*3,0xffbc89)
const coralClouds=flush(scene,mat,false)
const islandFrom=scene.children.length
b(3,-.77,-10,23,1.54,58,0xf2c585)
b(0,-.77,22.89,5,1.44,7.85,wood)
for(let i=0;i<26;i++)b(0,-.05,19.12+i*.3,5,.1,.274,i%3?0xb27340:0xd3914f)
for(let i of [-1,1])for(let j=0;j<4;j++)b(2.35*i,.02,19+j*2.4,.28,1.32,.28,wood)
for(let i=0;i<55;i++){
 let z=18.5-i
 b(-8.9,-.56,z,1.5+rnd(),.62,1.01,0xffdf9c)
 if(i%7!==2)b(-8,.17,z,.64,.4,.996,pick([0xe3af79,0xffcd88,0xefc389]))
}
for(let i=0;i<530;i++)b(rnd()*21-7.6,.002,rnd()*56-38,.09+rnd()*.57,.006,.14+rnd()*.23,pick([0xe7b877,0xf9d495,0xf7cf93]))
flush(scene,mat,false)
for(let j=0;j<7;j++){
 house(10,15-j*8.3,7,7.9,j%3===1?6.1:3.7,[teal,0x216c9a,0xb9372f,0x27916c][j%4],j%2===0)
}
for(let x of [-4.4,4.4])house(x,-34,5.3,6,3.55,teal,true)
house(-6,-7.5,3.2,5,3.7,0x177e88,true)
for(let [x,z,h] of [[-6,15,5.5],[-7,4,5],[-6.3,-13,6],[5.9,11,6.7],[6,-17,5.2],[-7,-29,6.2],[5.9,-30,5]])palm(x,z,h)
for(let z of [17,13,9,7,1,-5,-8,-17,-22])flowers(-7.3,z)
for(let i=0;i<3;i++)basket(-4.4+i*.83,.01,17.4)
// Mercado
for(let x of [2.8,5.6])for(let z of [2.8,5.2])b(x,1.44,z,.15,2.88,.15,wood)
for(let j=0;j<9;j++)b(4.2,2.84+Math.min(j,8-j)*.13,2.4+j*.39,3.8,.2,.432,j%2?0xffbd09:0xffd12c)
for(let j=0;j<12;j++)b(2.44+j*.32,2.66,5.57,.312,j%2?.29:.42,.15,gold)
b(4.2,.58,4.56,3.01,1.17,.73,wood);b(4.2,1.17,4.56,3.32,.12,.89,0xc7864d)
wall(4.23,4.1,3.17,2.55)
for(let i=0;i<3;i++){b(3.1+i,.27,5.3,.95,.54,.72,0xad6730);for(let j=0;j<6;j++)b(2.81+i+j%3*.3,.64+Math.floor(j/3)*.16,5.32,.28,.26,.29,[0x9cab18,gold,0xe84016][i])}
// Oficina
b(4.35,.5,-9,3,.99,1.38,wood);wall(4.35,-9,3,1.38)
for(let i=0;i<5;i++)b(4.72,1.1+.19*i,-9,1.92,.174,1.07,i%2?0xd69955:0xaf5d30)
for(let i of [-1,1])b(4.1+i*1.6,1.6,-9,.2,3.2,.2,wood)
for(let i=0;i<10;i++)b(2.3+i*.4,3.22,-9,.407,.14,3.2,i%2?teal:white)
for(let j of [-1,1])for(let k of [-1,1])b(j*4,.35,-23+4*k,.19,.7,.19,wood)
for(let i=-4;i<=4;i++){
 b(i,.013,-23,.027,.022,8,white);b(0,.013,-23+i,8,.022,.027,white)
}
flush()
// Fortaleza, adarve and gate
b(2.5,-.75,-46,20,1.5,15,0xe2ae74)
for(let [x,z,w,d] of [[-3.98,-39.4,6.84,1.38],[7.39,-39.4,10.22,1.38],[11,-46,1,13],[2,-51,18,1],[-7,-46,1,13]]){
 wall(x,z,w,d,4.5)
 for(let i=0;i<8;i++)b(x,.28+i*.55,z,w+(8-i)*.045,.56,d+(8-i)*.047,i%3?0xc88651:0xd99a5f)
 b(x,4.48,z,w+.22,.2,d+.22,white)
 for(let j=0;j<Math.max(w,d)-.4;j+=1.3)b(x+(w>d?j-w/2+.45:0),4.85,z+(d>w?j-d/2+.45:0),.72,.64,.71,0xd6935b)
}
b(.86,3.77,-39.4,2.92,1.6,1.45,0xc88651)
b(-6,5.49,-39.6,1.57,2,1.62,white);b(-6,5.5,-38.76,.35,.64,.14,dark)
for(let j=0;j<4;j++)b(-6,6.61+j*.2,-39.6,1.91-j*.44,.21,1.91-j*.44,ochre)
palm(-4,-47,6)
flush()
const boats=[boat(-13,9,.83),boat(-19,-18,-.34),boat(6,24,1),boat(-27,-39,1)]
const islandShell=scene.children.slice(islandFrom)
const delivery=group();basket(3.28,1.23,4.54);basket(4.14,1.23,4.54);flush(delivery)
const skins=[0x49281f,0x6d3725,0x8c4326,0xa55831,0xbe754a,0xda9762],shirts=[0xffb408,0x009578,0xffedc9,0xf05237]
const mask=document.createElement('canvas');mask.width=mask.height=128
const pencil=mask.getContext('2d')
pencil.filter='blur(2px)';pencil.fillStyle='#fff'
pencil.translate(64,64)
pencil.fillRect(-12,-22,24,33);pencil.fillRect(-13,10,9,35);pencil.fillRect(4,10,9,35);pencil.fillRect(-15,-42,30,23)
for(let i of [-1,1])pencil.fillRect(i*14-3,-17,7,31)
const shadeMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(mask),transparent:true,opacity:.31,depthWrite:false,color:0x492944})
let castX46=.27,castZ46=.47,stretch46=1,angle46=0
function sunShade46(){
 const dx=sun.target.position.x-sun.position.x,dz=sun.target.position.z-sun.position.z
 const distance=Math.hypot(dx,dz)||1
 const night=sky.material.uniforms.night.value,cloud=storm38.value
 stretch46=clamp(.68*distance/Math.max(sun.position.y,1),.58,1.29)*(1-.48*night)
 castX46=dx/distance*stretch46*.79;castZ46=dz/distance*stretch46*.79
 angle46=Math.atan2(-dx,-dz)
 shadeMat.opacity=.29*(1-.56*night)*(1-.62*cloud)
}
function groundShadow(p){
 p.shade.visible=p.root.visible&&!(p===hero&&mode==='sailing')
 if(!p.shade.visible)return
 p.shade.scale.y=stretch46
 p.shade.rotation.z=angle46
 p.shade.position.set(p.root.position.x+castX46,.031,p.root.position.z+castZ46)
}
function avatar(style,role=''){
 const {skin,hair,shirt,model}=style, root=group(), body=group(root),face=skins[skin],fabric=style.mtShirt?0xc54320:style.outfit?fabricFor(style):style.jersey?0x175ac3:shirts[shirt],hairC=0x23171a
 const legs=[],arms=[],knees=[],elbows=[],feet=[],denim=model?0xd9964c:0x115969
 for(let i of [-1,1]){
  const leg=group(body,i*.119,.84,0),arm=group(body,i*.31,1.36,0)
  const knee=group(leg,0,-.37,0),foot=group(knee,0,-.37,0),elbow=group(arm,0,-.355,0)
  b(0,-.18,0,.197,.43,.228,denim);b(i*.101,-.21,.01,.043,.16,.176,denim);b(i*.109,-.147,.01,.044,.058,.185,0x197274);soften38(leg)
  b(0,-.089,0,.205,.26,.229,denim);b(0,-.202,0,.221,.067,.246,denim);b(0,-.274,0,.16,.16,.164,face)
  soften38(knee)
  b(0,-.012,.055,.21,.114,.33,style.shoes?laces[style.shoes]:white);b(0,.036,-.14,.217,.113,.064,white);b(0,.01,-.177,.15,.036,.02,0xd78e56);b(0,.022,-.047,.22,.15,.218,white);for(let j=0;j<3;j++)b(0,.045,.088+j*.041,.147,.021,.026,0xeabfa4)
  b(0,-.078,.058,.229,.044,.37,style.shoes?laces[style.shoes]:0xf5d9c3);soften38(foot)
  b(0,-.234,0,.132,.31,.154,face);b(0,-.09,0,.184,.31,.215,fabric);b(0,-.21,0,.21,.066,.25,0x881e1c);for(let j=-2;j<=2;j++)b(i*.1,-.207,j*.049,.022,.042,.036,j%2?gold:dark,0,0,.62)
  soften38(arm)
  b(0,-.116,0,.134,.3,.145,face);b(0,-.319,.01,.152,.154,.15,face);b(-i*.068,-.32,.086,.066,.096,.075,face);for(let j=-1;j<=1;j++)b(i*.026,-.39,j*.05,.097,.06,.041,face)
  b(0,-.237,0,.175,.044,.18,i===1?gold:fabric);soften38(elbow)
  legs.push(leg);arms.push(arm);knees.push(knee);feet.push(foot);elbows.push(elbow)
 }
 const head=group(body,0,1.525,0);head.scale.set(.765,.835,.79)
 const express=face39(head,skin*3+hair+shirt*5)
 const outfitMesh=clothes39(body,style,role)
 b(0,1.14,0,.445,.58,.302,fabric);b(0,1.36,0,.504,.156,.303,fabric)
 b(0,1.485,0,.24,.189,.23,face);b(0,1.448,-.11,.386,.06,.135,fabric)
 for(let i of [-1,1]){
  b(i*.092,1.428,.119,.192,.047,.08,style.jersey?white:fabric,0,i*.22)
 }
 soften38(body)
 b(0,1.77,0,.553,.447,.508,face);b(0,1.568,.021,.473,.124,.449,face)
 b(0,1.704,.263,.069,.051,.054,face)
 for(let i of [-1,1]){
  b(i*.295,1.73,0,.067,.143,.1,face);if(model)b(i*.295,1.64,.01,.071,.075,.11,gold)
 }
 const hc=role==='amina'?0x254f9f:hairC
 b(0,2.014,-.02,.563,.21,.532,hc);b(0,1.86,-.209,.523,.23,.135,hc)
 if(!hair&&role!=='amina'){
  for(let a=-3;a<=3;a++)for(let j=-3;j<=3;j++){
   const r=a*a+j*j,n=sin(a*49+j*11)
   if(r>12)continue
   const y=2.19-r*.012+.032*n,xx=a*.104,zz=j*.112-.032
   b(xx,y,zz,.117,.124,.121,n>.6?0x4b302c:n<-.55?0x26181e:0x38232a,n*.42,n*.22)
   if(j< -1||Math.abs(a)>1&&j<1){
    b(xx,1.963+.043*n,zz-.013,.123,.136,.126,n<0?0x28191e:0x432926,n*.6,n*.36)
    if(j< -1)b(xx*.94,1.83+.058*n,zz+.02,.113,.128,.12,n>.25?0x3c2625:0x28191b,n*.41,n*.27)
   }
  }
 }else for(let i=-2;i<=2;i++)for(let k=-2;k<=2;k++)if(i*i+k*k<8)b(i*.133,2.11+(i*k%3)*.02,k*.125,.145,.16,.15,hc)
 if(hair===1||role==='amina'){b(0,2.19,-.09,.37,.12,.4,gold);b(0,2.35,-.12,.53,.35,.55,hc);b(0,2.38,-.12,.39,.44,.49,hc)}
 if(hair===2)for(let j=-2;j<=2;j++){b(j*.156,1.73,-.342,.12,.78,.13,hc);b(j*.156,1.41,-.31,.125,.082,.14,gold)}
 if(hair===3)for(let i of [-1,1])b(i*.31,2.153,-.1,.33,.33,.36,hc)
 for(let item of batch)item[1]-=1.48
 if(!role||role==="amina")soften38(head);else flush(head,mat,false)
 let pack
 if(!role){
  for(let i of [-1,1]){
   b(i*.188,1.18,0,.054,.56,.389,red)
   b(i*.188,1.133,.197,.063,.056,.019,gold)
   b(i*.188,1.133,.209,.037,.027,.012,wood)
  }
  soften38(body);pack=group(body);flap39(pack)
  for(let i of [-1,1]){
   b(.137*i,1.16,-.454,.042,.29,.034,0x962e1b)
   b(.153*i,1.416,-.241,.061,.088,.136,0xaa311f)
   b(.216*i,1.126,-.324,.073,.205,.147,0xa32919)
  }
  b(0,1.14,-.276,.436,.54,.212,red);b(0,1.41,-.235,.18,.14,.08,wood);b(0,1.25,-.397,.485,.2,.07,0xe5562e);b(0,1.002,-.388,.351,.175,.078,0xbb3221);b(0,1.15,-.447,.086,.116,.057,gold);b(0,1.175,-.48,.051,.031,.018,wood);b(0,.952,-.433,.32,.018,.023,0xf17038)
  soften38(pack)
 }else if(role==='shop'){
  b(0,1,.2,.433,.74,.077,red);b(0,.846,.261,.35,.16,.03,wood);soften38(body)
 }
 function pose(phase,mix,run=0,air=0,clock=0,mood=0,talk=false,land=0,turn=0){
  const idle=1-mix,breath=sin(clock*2.7)*idle,torque=turn*mix
  express(clock,mood,talk)
  head.userData.speak51?.(clock,talk)
  if(outfitMesh.morphTargetInfluences)outfitMesh.morphTargetInfluences[0]=mix*(.79+.21*cos(2*phase))
  if(pack){
   pack.position.y=.023*mix*sin(phase*2-1.3)+.012*breath+.031*air-.028*land
   pack.position.z=-.01-.017*mix*(1+cos(phase*2))-.033*air
   pack.rotation.z=.025*sin(phase-.68)*mix
  }
  const close=body.userData.styled50
  if(close){
   body.userData.swing56=mix*(.12+.075*run)*sin(phase-.38)+.028*idle*sin(clock*2.13+hair)
   body.userData.run56=run*mix
  }
  const sway=close?idle*(1-air)*sin(clock*1.17+shirt*2+skin):0
  let rise=sin(phase)**2
  body.position.y=(rise-.68)*(.064+.055*run)*mix+.006*cos(clock*2.8)*(1-mix)
  body.position.x=.029*sin(phase)*mix
  body.rotation.z=.027*sin(phase)*mix+.008*cos(clock*1.76)*(1-mix)
  body.rotation.y=.095*cos(phase)*mix
  body.rotation.x=(.055+.093*run)*mix+.08*air+.135*land
  body.rotation.z-=.105*torque
  if(close){
   body.position.x+=.024*sway
   body.rotation.z+=.019*sway
   body.rotation.y+=.036*sway+.028*sin(phase-.4)*mix
  }
  head.rotation.z=-.46*body.rotation.z+.018*breath
  head.position.y=1.525+.005*breath
  head.rotation.y=-body.rotation.y*.81+.21*torque+.07*sin(clock*1.6)*(1-mix)
  head.rotation.x=-body.rotation.x*.8+.016*cos(clock*2.8)-.026*rise*mix-.04*land
  if(close){
   head.rotation.y+=.092*sin(clock*.81+hair*1.7)*idle
   head.rotation.x+=(talk?.033*sin(clock*6.1):.012*sway)-.012*mix*cos(phase*2-.7)
  }
  for(let i=0;i<2;i++){
   let side=i?1:-1,cycle=phase+i*pi,swing=Math.max(0,-sin(cycle)),drive=cos(cycle)
   const bend=(.09+.13*Math.max(0,sin(cycle))+swing*(.77+.63*run))*mix+air*(i?.38:.86)+land*.73
   // Match the stance to the distance covered by the step clock. Ease
   // the ends of the arc at heel strike and toe off.
   const support=close?Math.asin(.95*drive)/1.25324:drive
   const stride=close?(.68+.22*run)*support:(.54+.23*run)*drive
   const hip=-stride*mix-bend*.52+side*.46*air
   legs[i].rotation.z=side*.034-.026*sin(phase)*mix;feet[i].rotation.y=side*.075;legs[i].rotation.x=hip;knees[i].rotation.x=bend
   feet[i].rotation.x=-(hip+bend)*(.92-.49*swing)+.23*swing*mix
   const extension=.37*(cos(hip)+cos(hip+bend))
   legs[i].position.y=.1+extension-body.position.y+(swing*(.103+.126*run)*mix+air*.18)
   if(close){
    // Counter the body's tilt so the planted sole stays flat.
    const lean=body.rotation.x,roll=body.rotation.z
    legs[i].rotation.z-=roll
    legs[i].rotation.x-=lean
    legs[i].position.y-=side*.119*roll
    legs[i].position.z=-legs[i].position.y*sin(lean)
    legs[i].position.x=side*.119-.012*sway
    feet[i].rotation.z=-side*.034+.026*sin(phase)*mix
   }else{
    legs[i].position.z=0
    legs[i].position.x=side*.119
    feet[i].rotation.z=0
   }
   arms[i].position.y=1.36+.008*breath+.012*side*mix*cos(phase)
   arms[i].rotation.x=-.34*land+cos(cycle-.18)*mix*(.39+.34*run)+.13*mix+.08*side*sin(clock*2.1)*(1-mix)
   arms[i].rotation.z=side*(.08+.035*mix+.44*air+.21*land+.025*breath)
   elbows[i].rotation.x=-.17-mix*(.24+.55*run+.14*(1-drive))-.26*air-.22*land
   if(close){
    const lag=sin(cycle-.32)
    arms[i].rotation.x+=.047*mix*lag-.05*mix*run
    arms[i].rotation.z+=side*(.026*mix*(1-drive)+.025*idle+.018*mix*lag)
    elbows[i].rotation.x+=.11*mix*lag-.046*idle*(1+sin(clock*1.83+side))
   }
  }
 }
 if(role){batchLimbs40(body,arms,legs);trim42(root)}
 root.scale.set(.885,1.055,.94)
 const spot=contactPatch38(root,1.24,1.04)
 const shade=new T.Mesh(new T.PlaneGeometry(2.4,2.4),shadeMat)
 shade.rotation.x=-pi/2;shade.position.y=.021;scene.add(shade)
 return {style50:{model,hair,skin,shirt,fabric,shoe:style.shoes?laces[style.shoes]:white},knees,feet,pack50:pack,root,body,pose,express,arms,elbows,head,legs,spot,shade,role,base:0}
}
let people=[]
function resident(x,z,skin,hair,shirt,model,role,yaw=0){
 let p=avatar({skin,hair,shirt,model},role);p.root.position.set(x,0,z);p.root.rotation.y=yaw;p.base=yaw
 people.push(p);wall(x,z,.55,.51,1.85)
 p.wall=blockers[blockers.length-1];p.wall.walker45=true;p.anchor=z;p.pace=0;p.stride=0;p.blend=0
 return p
}
resident(-2.51,16.55,1,1,2,1,'amina',.48)
resident(2.15,5.33,3,0,3,1,'celina',-.62)
resident(2.1,-8.21,2,1,1,1,'shop',-.55)
resident(5.23,13,2,2,2,0,'villager',-1.7)
resident(-5.14,2.57,1,3,2,1,'villager',-.43)
resident(4,-15,3,0,0,0,'villager',.47)
resident(-4.7,-28,2,2,0,1,'villager',1.03)
for(let i=0;i<14;i++){
 const a=i*2.4
 b(-1+sin(a)*12,0,-57+cos(a)*3,6,1.1,4,0xe4b76c)
}
flush()
let hero, home=group(), homePreview=group()
function rebuildHero(style){if(hero){scene.remove(hero.shade);hero.shade.geometry.dispose();clearGroup(hero.root);scene.remove(hero.root)}hero=avatar(style)}
function drawHome(s,preview=false){
 clearGroup(home);clearGroup(homePreview)
 const n=s.parts,angle=s.turn*pi/2
 for(let g of [home,homePreview]){g.position.set(s.hx,0,s.hz);g.rotation.y=angle}
 function part(i){
  if(i===0)b(0,.089,0,4,.166,4,0xcd8a49)
  if(i>=1&&i<=3){
   let a=(i-2)*pi/2
   b(sin(a)*1.88,1.63,-cos(a)*1.88,4,2.98,.22,white,-a)
   b(sin(a)*2.01,1.8,-cos(a)*2.01,1.23,1.12,.12,teal,-a)
   for(let k=0;k<6;k++)b(sin(a)*2.085,1.42+k*.15,-cos(a)*2.085,1.04,.067,.07,0x044d4c,-a)
   for(let k of [1.2,2.43])b(sin(a)*2.02,k,-cos(a)*2.02,1.48,.14,.21,ochre,-a)
  }
  if(i===4){
   for(let d of [-1,1])b(d*1.29,1.62,1.9,1.4,2.97,.2,white)
   b(0,2.82,1.9,4,.57,.22,white);b(0,1.32,1.89,1.19,2.4,.13,s.blue?0x206abf:teal);b(.39,1.2,2,.16,.16,.14,gold);b(0,2.625,2,1.56,.2,.25,ochre)
  }
  if(i===5)for(let j=0;j<8;j++)b(0,3.17+j*.155,0,4.54-j*.55,.19,4.5,j%2?red:0xdd6134)
 }
 for(let i=0;i<n;i++)part(i);flush(home)
 if(n<6){part(n);batch.forEach(p=>p[6]=0x5cffe1);flush(homePreview,ghost,false)}
 homePreview.visible=preview;renderer.shadowMap.needsUpdate=true
}


