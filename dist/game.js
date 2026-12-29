'use strict';
// Shared 8 × 8 atlas. Clothing and expressions use the same material.
// Only UVs change when a character blinks, talks or looks to the side.
let print39
function makePrint39(){
 const sheet=document.createElement('canvas')
 sheet.width=sheet.height=1024
 const c=sheet.getContext('2d')
 function tile(i,paint){
  c.save();c.translate(i%8*128,Math.floor(i/8)*128)
  c.beginPath();c.rect(0,0,128,128);c.clip();paint();c.restore()
 }
 function oval(x,y,w,h,ink,angle=0){
  c.fillStyle=ink;c.beginPath();c.ellipse(x,y,w,h,angle,0,2*pi);c.fill()
 }
 function stroke(ink,w,...points){
  c.lineWidth=w;c.strokeStyle=ink;c.beginPath();c.moveTo(points[0],points[1])
  for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  c.stroke()
 }
 function curve(ink,w,x,y,m,n,a,b){
  c.lineWidth=w;c.strokeStyle=ink;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(m,n,a,b);c.stroke()
 }
 const ink='#231522',cream='#fff1c8',amber='#ffb428'
 // Calm, greeting, focused, startled, wary, two syllables and a listening smile.
 for(let i=0;i<48;i++)tile(i,()=>{
  const mood=i%8,blink=Math.floor(i/8)%3,look=i>=24?4:0
  c.lineCap='round'
  for(let side of [-1,1]){
   const x=64+side*32,y=52+(mood===7?side:0)
   const slope=mood===2?5:mood===4?-5:mood===7?side*3:0
   const brow=y-(mood===3?28:mood===1||mood===5?24:20)
   oval(x,y-3,21,15,'rgba(64,24,30,.115)')
   curve(ink,5.5,x-side*14,brow+slope,x,brow-7,x+side*16,brow-slope+1)
   curve('#613426',1.8,x-side*12,brow-2+slope,x,brow-9,x+side*14,brow-slope)
   const h=blink===1?5:mood===3?16:mood===2?9:mood===1?10:12
   if(blink===2)curve(ink,5,x-14,y,x,y+6,x+14,y)
   else{
    oval(x,y,16,h+2,ink);oval(x,y+1,15,h,'#fff5e0')
    const iris=x-side*1.6+look
    oval(iris,y,10,h+1,'#351c22');oval(iris,y+1,8.8,h*.92,'#78412c')
    oval(iris,y-1,6.6,h*.78,'#160f1b')
    oval(iris+3,y+h*.57,1.7,1.4,'#d89960')
    oval(iris-3,y-h*.45,3,2.6,'#fff')
    curve(ink,3.6,x-15,y-h*.37,x,y-h*1.85,x+15,y-h*.37)
   }
   if(mood===1||mood===7)oval(x+side*5,75,13,4,'rgba(238,103,73,.48)')
  }
  if(mood===3)oval(64,102,8,10,ink)
  else if(mood===2||mood===4)curve(ink,5,50,104,63,mood===4?94:102,78,103)
  else if(mood===1){
   c.fillStyle=ink;c.beginPath();c.moveTo(38,94)
   c.quadraticCurveTo(64,101,90,94);c.quadraticCurveTo(64,130,38,94);c.fill()
   curve('#fff6df',5,46,99,64,105,82,99)
  }else if(mood===5||mood===6){
   const w=mood===5?15:11,h=mood===5?14:7
   oval(64,101,w,h,ink)
   oval(64,101+h*.55,w*.55,h*.29,'#c95752')
   if(mood!==6)curve('#fff6df',6,65-w*.76,96,64,100,63+w*.76,96)
  }else curve(ink,5,46,99,62,mood===7?117:111,83,98)
 })
 const palettes=[
  ['#f8ac18','#bf3621','#174451'],['#068b70','#173c44',amber],
  ['#ffeabc','#156563','#b53324'],['#d94b30','#522339',amber],
  ['#14777c','#052f49','#7bdab4'],['#962f67','#4b173c','#fa8663'],
  ['#f27726','#a32720','#ffd569'],['#1e5294','#10234a','#75b7e1'],
  ['#1258ad','#183562',cream],['#c64125','#76281c',cream],
  ['#124b97','#14244c',amber],['#007c76','#15333d',amber],
  ['#be3929','#7e211d',cream],['#dc4c23','#9f2c1c',amber],
  ['#9d2e21','#6b2325','#efb966'],['#183c4c','#072a36','#559088']]
 palettes.forEach(([base,line,pop],i)=>tile(48+i,()=>{
  const rect=(a,x,y,w,h)=>{c.fillStyle=a;c.fillRect(x,y,w,h)}
  rect(base,0,0,128,128)
  const diamond=(x,y,w,col)=>{c.save();c.translate(x,y);c.rotate(pi/4);rect(col,-w,-w,w*2,w*2);c.restore()}
  function flower(x,y,r){
   oval(x,y,r,r,line)
   for(let j=0;j<8;j++){
    const a=j*pi/4
    oval(x+cos(a)*r*.61,y+sin(a)*r*.61,r*.3,r*.13,j%2?cream:pop,a)
   }
   oval(x,y,r*.25,r*.25,pop)
  }
  if(i<4){
   // Plain cotton with contrast trim and an embroidered chest badge.
   rect(line,0,103,128,16);rect(pop,0,108,128,5)
   for(let j=0;j<10;j++)diamond(j*14,111,3,cream)
   rect(line,77,42,23,19);rect(pop,76,39,25,5);diamond(89,51,4,cream)
   for(let y of [31,43,55])oval(64,y,1.7,1.7,line)
  }else if(i===8||i===9){
   for(let j=0;j<3;j++)rect(cream,12+j*44,0,16,128)
   rect(line,0,8,128,10);flower(85,42,11)
  }else if(i<12){
   // Capulana-inspired repeats, with a separate selvedge.
   for(let row=-1;row<5;row++)for(let j=-1;j<5;j++){
    const x=j*42+20+(row%2)*21,y=row*31+12
    if(i===4||i===10){diamond(x,y,15,line);diamond(x,y,11,pop);diamond(x,y,8,base);diamond(x,y,4,cream)}
    else if(i===5||i===11){flower(x,y,18);oval(x+21,y,2,2,cream)}
    else if(i===6){
     stroke(line,9,x-21,y,x,y-15,x+21,y)
     stroke(cream,3,x-21,y+7,x,y-8,x+21,y+7);diamond(x,y+5,4,line)
    }else{
     oval(x,y,19,16,line);oval(x,y,15,13,pop);oval(x,y,11,10,base);flower(x,y,9)
    }
   }
   rect(line,0,103,128,25);rect(cream,0,106,128,2);rect(pop,0,119,128,4)
   for(let j=0;j<9;j++)diamond(j*16,113,3,pop)
  }else{
   rect(line,0,0,128,10);rect(line,0,117,128,11)
   for(let k=0;k<17;k++)for(let j of [9,118]){
    rect(pop,j,k*8,2,5);rect(pop,k*8,j,5,2)
   }
   if(i===13){rect(line,0,54,128,30);for(let j=0;j<8;j++){diamond(j*18,69,8,pop);diamond(j*18,69,4,cream)}}
   if(i===12)flower(64,40,22)
  }
  if(i<10){
   oval(64,0,33,24,line);oval(64,0,27,20,pop);oval(64,0,23,16,line)
  }
  // Subtle warp, weft and folds. Rasterised once, filtered with mipmaps.
  for(let v=0;v<128;v+=3){rect('rgba(255,244,205,.095)',0,v,128,1);rect('rgba(21,8,37,.09)',v,0,1,128)}
  for(let x=0;x<128;x++)rect('rgba(20,6,32,'+(.055+.042*sin(.21*x)+.02*sin(.45*x))+')',x,0,1,128)
 }))
 const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace
 return new T.MeshLambertMaterial({map,alphaTest:.28})
}

function printed39(parent,geometry){
 if(!print39)print39=makePrint39()
 const mesh=new T.Mesh(geometry,print39);parent.add(mesh)
 return mesh
}
function face39(head,seed){
 const geometry=new T.PlaneGeometry(.357,.334)
 const mesh=printed39(head,geometry);mesh.position.set(0,.25,.256)
 const uv=geometry.attributes.uv
 let last=-1
 function express(clock,mood=0,talk=false){
  const t=clock+seed*.39
  const period=3.17+.13*(seed%9)
  const beat=(t+.105*sin(t*.79+seed))%period
  const blink=beat<.045||beat>=.145&&beat<.19?1:beat<.145?2:0
  if(talk){
   const voice=sin(t*17+.65*sin(t*3.2))+.46*sin(t*29)
   const pause=sin(t*3.9)+.37*cos(t*6.2)<-.79
   mood=pause?7:voice>.42?5:voice>-.61?6:7
  }
  const index=mood+8*blink+((mood===0||mood===7)&&sin(t*1.6+.23*cos(t*2.34))>.81?24:0)
  if(last===index)return
  last=index
  const x=index%8,y=Math.floor(index/8)
  for(let i=0;i<4;i++)uv.setXY(i,(x+(i%2?.98:.02))/8,1-(y+(i>1?.98:.02))/8)
  uv.needsUpdate=true
 }
 express(1)
 return express
}
// A fitted, bevelled garment. Front, sides and back share one draw call.
function clothes39(body,style,role){
 const pos=[],uv=[],faces=[]
 function quad(a,b,c,d,tile,u=0,v=0,s=1,t=1){
  const k=pos.length/3
  pos.push(...a,...b,...c,...d)
  for(const [x,y] of [[u,t],[s,t],[s,v],[u,v]])
   uv.push((tile%8+.045+x*.91)/8,1-(6+Math.floor(tile/8)+.045+y*.91)/8)
  faces.push(k,k+1,k+2,k,k+2,k+3)
 }
 function cut(tile,rings){
  let prev,prevV
  for(const [y,w,d,v] of rings){
   const a=w*.77,b=d*.72
   const next=[[-a,y,d],[a,y,d],[w,y,b],[w,y,-b],[a,y,-d],[-a,y,-d],[-w,y,-b],[-w,y,b]]
   if(prev)for(let i=0;i<8;i++){
    const j=(i+1)%8
    quad(prev[i],prev[j],next[j],next[i],tile,0,v,i%2?.19:1,prevV)
   }
   prev=next;prevV=v
  }
 }
 const fabric=style.mtShirt?9:style.jersey?8:style.outfit?3+style.outfit:style.shirt
 cut(fabric,[[.83,.251,.174,1],[.995,.233,.162,.74],[1.3,.255,.173,.23],[1.435,.26,.165,0]])
 if(role==='shop')quad([-.21,.64,.244],[.21,.64,.244],[.21,1.36,.244],[-.21,1.36,.244],12)
 else if(role&&style.model)cut(role==='amina'?10:11,[[.315,.337,.278,1],[.47,.322,.256,.8],[.82,.282,.206,.22],[.965,.248,.18,0]])
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(faces);geo.computeVertexNormals()
 if(role&&role!=='shop'&&style.model){
  // A little extra clearance at the moving knee and a flaring hem.
  const stride=pos.slice()
  for(let k=0;k<stride.length;k+=3){
   const y=pos[k+1]
   if(y>=.83)continue
   stride[k+2]*=1+.78*clamp((.82-y)/.43,0,1)
   stride[k+1]+=.065*clamp((.71-y)/.4,0,1)
  }
  geo.morphAttributes.position=[new T.Float32BufferAttribute(stride,3)]
 }
 return printed39(body,geo)
}
function flap39(pack){
 const geo=new T.PlaneGeometry(.417,.177)
 const uv=geo.attributes.uv
 for(let i=0;i<4;i++)uv.setXY(i,(5+(i%2?.95:.05))/8,(i>1?.05:.95)/8)
 const flap=printed39(pack,geo);flap.rotation.y=pi;flap.position.set(0,1.25,-.435)
}

// Preview uses a separate character and never calls the shop's purchase path.
let mirror39=null
function enterMirror39(){
 const {root,cam}=smallStage(0x81b5ab)
 const stage=group(root)
 b(0,-.081,0,34,.15,18,0xe9ac6e)
 b(0,3,-2,34,6,.1,0x116365)
 for(const side of [-1,1]){
  const x=side*1.57
  for(let j=0;j<12;j++)b(x+side*(j*.18),2,-1.89,.139,4,.09,j%2?0x135651:0x155055)
  for(let j=0;j<9;j++){
   b(x, .37+j*.38,-1.82,.19,.19,.042,0xe48536,0,pi/4)
   b(x, .37+j*.38,-1.79,.109,.109,.039,0xffc553,0,pi/4)
  }
 }
 b(0,.126,-1.8,34,.25,.12,0x084342)
 b(0,.26,-1.8,34,.036,.16,gold)
 flush(stage,mat,false)
 const disc=new T.Mesh(new T.CircleGeometry(1.37,48),new T.MeshBasicMaterial({color:0x197579}))
 disc.position.set(0,1.49,-1.92);stage.add(disc)
 const matting=new T.Mesh(new T.CircleGeometry(1.25,48),new T.MeshBasicMaterial({color:0xfbd899}))
 matting.rotation.x=-pi/2;matting.position.y=.001;stage.add(matting)
 mirror39={root,cam,from:mode,piece:game.mtShirt||game.jersey?5:game.outfit||0,total:game.mtShirt||game.jersey?6:5,angle:.12,goal:.12,detail:false,run:false,blend:0,step:0,model:null}
 changeMirror39(0);show('fitting')
}
function closeMirror39(){
 clearGroup(mirror39.root);mirror39=null
}
function changeMirror39(n){
 const m=mirror39
 if(m.model){
  clearGroup(m.model.root);m.root.remove(m.model.root)
 }
 m.piece=(m.piece+n+m.total)%m.total
 const p=avatar(m.piece===5?game:{...game,outfit:m.piece,jersey:false,mtShirt:false})
 scene.remove(p.shade);p.shade.geometry.dispose()
 m.root.add(p.root);m.model=p
}
function mirrorPage39(){
 const m=mirror39
 const names=[L('Inicial','Original'),...clothingNames().slice(0,4),L('Equipa','Team')]
 const item=names[m.piece]
 const button=(cmd,label)=>btn('shop-mirror'+cmd,label)
 return '<section class="fit39"><style>.fit39{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:2.6dvh 2vw;font-size:clamp(12px,2.25dvh,18px)}.fit39 div{display:flex;align-items:center;gap:.38em}.fit39 strong{min-width:8em;text-align:center;font-weight:800;color:#ffedb5;line-height:1.08}.fit39 small{display:block;font-size:.7em;color:#b3dfd0;letter-spacing:.18em;margin-bottom:.4em}.fit39 button{padding:.63em .9em;min-height:38px}.fit39 .pick39{padding:.3em;background:#073f41;border-radius:.5em}.fit39 .pick39 button{font-size:1.35em;line-height:1;padding:.44em .8em;background:#ffbe47;color:#12383b}@media(max-width:410px){.fit39 button{padding:.6em .57em}}</style>'+
 '<div class="pick39">'+button('prev','‹')+'<strong aria-live="polite"><small>'+L('PROVADOR','FITTING ROOM')+'</small>'+item+'</strong>'+button('next','›')+'</div><div>'+
 button('exit',L('‹ Voltar','‹ Back'))+button('spin',L('Rodar','Turn'))+button('run',m.run?L('Parar','Stop'):L('Correr','Run'))+
 button('zoom',m.detail?L('Corpo','Full body'):L('Rosto','Face'))+'</div></section>'
}
function mirrorAct39(a){
 const m=mirror39
 if(a==='exit')return show(m.from)
 if(a==='prev'||a==='next')changeMirror39(a==='prev'?-1:1)
 if(a==='spin')m.goal+=pi/2
 if(a==='run')m.run=!m.run
 if(a==='zoom'){m.detail=!m.detail;m.goal=.12}
 ui.innerHTML=mirrorPage39()
}
function mirrorFrame39(dt,t){
 const m=mirror39,p=m.model,cam=m.cam
 m.angle=faceSmooth(m.angle,m.goal,1-Math.exp(-dt*9))
 m.blend+=(Number(m.run)-m.blend)*(1-Math.exp(-dt*8))
 m.step+=dt*m.blend*13
 p.root.rotation.y=m.angle
 p.pose(m.step,m.blend,m.blend,0,t,m.run?2:sin(t*1.4)>.35?1:7)
 cam.aspect=camera.aspect
 const y=m.detail?1.79:1.17
 cam.position.set(0,y+.075,m.detail?Math.max(1.23,.72/cam.aspect):Math.max(innerHeight<480?3.82:3.21,1.43/cam.aspect))
 cam.lookAt(0,y,0);cam.updateProjectionMatrix()
 renderer.render(m.root,cam)
}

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



// Street architecture. Keep details in the existing static instanced batch.
// Two continuous roof slopes and a ridge replace the stack of flat slabs.
function roof43(x,y,z,w,d,face,tile){
 const half=w*.5+.29,rise=Math.min(1.12,half*.39),angle=Math.atan2(rise,half)
 const ax=cos(face),az=-sin(face)
 for(const j of [-1,1]){
  b(x+j*half*.5*ax,y+.1+rise*.5,z+j*half*.5*az,Math.hypot(half,rise)+.04,.16,d+.59,tile,face,-j*angle)
  b(x+j*half*ax,y+.045,z+j*half*az,.12,.18,d+.64,0x88412d,face)
 }
 b(x,y+rise+.14,z,.23,.21,d+.71,0xc8673d,face)
 // Roof void, inset from the eaves. Both end walls share these pieces.
 for(let k=0;k<4;k++)b(x,y+rise*(k+.5)/4,z,w*(1-k*.24),rise*.26,d+.02,0xbb633c,face)
}
function facade43(part,a,w,d,h,levels,id,tone){
 const modern=[4,5,12,13,16,19,22,23].includes(a)
 const coast=[2,3,6,17,18].includes(a)
 const z=d*.5,sand=0xffedcc,trim=coast?0x247878:0x795034
 // Wrap the corner, especially on the blank walls facing the side streets.
 for(const j of [-1,1]){
  const x=j*(w*.5-.086)
  part(x,h*.5,z+.046,.17,h,.11,modern?tone:sand)
  const width=Math.min(1.34,d*.49)
  for(let floor=0;floor<=levels;floor++){
   const y=1.67+floor*2.55
   part(j*w*.5,y,0,.08,1.35,width,0x17394a)
   part(j*(w*.5+.088),y,0,.094,1.35,.09,trim)
   part(j*(w*.5+.145),y+.74,0,.4,.104,width+.29,sand)
   if(modern)part(j*(w*.5+.09),y+.37,0,.22,.09,width+.15,sand)
  }
 }
 // Paired shutters on coastal streets, vertical sun screens in denser districts.
 if(coast||modern)for(const j of [-1,1]){
  const x=j*w*.31
  if(coast)for(const dir of [-1,1])part(x+dir*w*.13,1.54,z+.088,w*.052,1.5,.12,trim)
  else for(const dir of [-1,1])part(x+dir*w*.108,1.54,z+.18,.072,1.52,.34,sand)
 }
 if(levels&&id%2===0){
  const x=(a%2?1:-1)*w*.26,shade=[0xd13d69,0xc54321,0xcf4788][id%3]
  part(x,3.41,z+.84,1.22,.27,.29,0xa7512a)
  for(let i=-2;i<=2;i++){
   part(x+i*.23,3.56+.08*cos(i*3),z+.86,.27,.22,.3,i%2?0x286444:0x588539)
   part(x+i*.225,3.5+.18*sin(i*4),z+1.02,.17,.18,.16,shade)
  }
 }
 if(modern&&levels>0){
  part(-w*.24,h+.54,0,w*.28,.08,1.15,0x294356)
  for(const j of [-1,1])part(-w*.24+j*w*.097,h+.37,0,.065,.3,.81,0x5e635f)
 }
}
// A folded central rib with independent paired leaflets. Alternating gaps and
// lengths preserve the feathered silhouette without alpha textures.
function palmFan43(){
 const pos=[],cols=[],index=[]
 const shades=[0x528e3d,0x72a93b,0x2b8150,0x206440,0x59943a]
 for(let j=0;j<13;j++){
  const layer=j%5,a=2.4*j,reach=1.28+layer*.35,high=1.47-layer*.5
  const tint=new T.Color(shades[layer])
  function pt(r,w,dark,drop=0){
   const angle=a+.126*r,along=r*reach,y=high*r+.73*sin(r*pi)-.38*r*r-drop
   pos.push(sin(angle)*along+cos(angle)*w,y,cos(angle)*along-sin(angle)*w)
   const light=dark*(.55+.5*r)
   cols.push(tint.r*light,tint.g*light,tint.b*light)
   return pos.length/3-1
  }
  for(let k=0;k<8;k++){
   const u=k/8,v=(k+1)/8,spread=.035+.3*sin(pi*(u+.075))
   const mid=pt(u,0,1.34),end=pt(v,0,1.17)
   for(const side of [-1,1]){
    const width=spread*side*(1+.13*sin(5*j+side*k))
    const base=pt(u+.031,width*.56,.86,.06)
    const tip=pt(Math.min(1.035,v+.023),width,side<0?.72:.91,.1+.115*u)
    if(side>0)index.push(mid,end,base,base,end,tip)
    else index.push(mid,base,end,base,tip,end)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(cols,3))
 g.setIndex(index);g.computeVertexNormals()
 return g
}
// Separate the traffic simulation from the camera. A pedestrian on a valid
// lane stays in the driver's sight even outside the rendered frustum.
function routeGap43(r,x,z){
 const u=clamp((x-r.x)*r.dx+(z-r.z)*r.dz,0,r.len)
 return Math.abs(Math.hypot(x-r.x-u*r.dx,z-r.z-u*r.dz)-r.radius)
}
function cornerOnRoad43(q,seller){
 // Check both ends of a conversation, including the turning circle.
 for(const side of seller?[0]:[-1,1]){
  const x=q.x+side*.81*q.dx/q.length,z=q.z+side*.81*q.dz/q.length
  if(traffic.some(v=>routeGap43(v.path,x,z)<(v.small?.94:1.16)))return true
 }
 return false
}
function stopFor43(v,x,z,extra=0){
 if(!mustYield(v,x,z,extra))return false
 // A straight ray at the bend hits the pavement even when the car turns.
 return routeGap43(v.path,x,z)<(v.small?.8:1.1)+extra*.62
}
function obstacle43(v){
 const g=game
 if(mustYield(v,g.x,g.z,riding?1.36:.27))return true
 for(const p of roadside)if(p?.visible&&stopFor43(v,p.position.x,p.position.z,1.3))return true
 for(const p of people)if(stopFor43(v,p.root.position.x,p.root.position.z))return true
 for(let i=0;i<cityPeople.length;i++){
  const p=cityPeople[i]
  if(!ways[i]||p.day?.lane!==ways[i]||quality===0&&i%3===1)continue
  if(stopFor43(v,p.walkX43,p.walkZ43))return true
 }
 // Fixed groups have already been placed outside each swept path.
 return false
}
function follow43(v){
 let safe=v.cruise
 for(const q of traffic){
  if(q===v||q.path!==v.path)continue
  const gap=(q.s-v.s+v.span)%v.span
  const room=gap-(v.small?2.45:3.98)
  if(room<=0)return 0
  // Match the leader before reaching the minimum separation.
  safe=Math.min(safe,room*.94+q.speed*.52,Math.sqrt(q.speed*q.speed+7*room))
 }
 return safe
}
function speed43(v,phase,left){
 if(v.bus40?.boarding||v.pause>0||obstacle43(v))return 0
 const bend=Math.max(0,v.path.len-phase)
 const wet=storm38.value
 return Math.min(v.cruise*(1-.18*wet),follow43(v),Math.sqrt(1.21*1.21+(5.8-wet)*bend),Math.sqrt((4.85-1.1*wet)*left))
}
// All windows, lanterns, vehicle lenses and their soft ground reflections
// use two persistent batches. They never add shadow maps or point lights.
const fronts43=[],posts43=[]
let look43=0
try{const i=Number(localStorage.getItem('ekumi.light'));if([0,1,2].includes(i))look43=i}catch{}
function lightMenu43(){
 return line(L('Luz exterior','Outdoor light'),[L('Auto','Auto'),L('Entardecer','Dusk'),L('Noite','Night')].map((v,i)=>btn('sky'+i,v,look43===i?'on':'')).join(''))
}
function poolTexture43(){
 const pixels=new Uint8Array(64*64*4)
 for(let y=0;y<64;y++)for(let x=0;x<64;x++){
  const k=4*(x+64*y),r=((x-31.5)**2+(y-31.5)**2)/992.25
  pixels[k]=pixels[k+1]=pixels[k+2]=255
  pixels[k+3]=Math.round(255*Math.max(0,1-r)**3)
 }
 const t=new T.DataTexture(pixels,64,64,T.RGBAFormat)
 t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t
}
function batch43(flare){
 const m=new T.InstancedMesh(flare?new T.PlaneGeometry(1,1).rotateX(-pi/2):new T.BoxGeometry(),
  new T.MeshBasicMaterial(flare?{map:poolTexture43(),transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.46}:{}),flare?56:192)
 m.instanceMatrix.setUsage(T.DynamicDrawUsage)
 m.setColorAt(0,color.set(0xffffff));m.instanceColor.setUsage(T.DynamicDrawUsage)
 m.count=0;m.visible=false;m.frustumCulled=false
 scene.add(m);return m
}
const glass43=batch43(false),pools43=batch43(true)
function lit43(m,x,y,z,yaw,w,h,d,tint,power){
 if(m.count>=m.instanceMatrix.count||power<.01)return
 tmp.position.set(x,y,z);tmp.rotation.set(0,yaw,0);tmp.scale.set(w,h,d);tmp.updateMatrix()
 m.setMatrixAt(m.count,tmp.matrix);m.setColorAt(m.count++,color.setHex(tint).multiplyScalar(power))
}
function register43(x,z,yaw,w,d,levels,id){
 const rx=cos(yaw),rz=-sin(yaw)
 for(let j=0;j<=levels;j++)for(const side of [-1,0,1]){
  if(!j&&!side)continue
  const seed=id*11+side+3+j*5+Math.abs(Math.floor(x*13+z))
  const xx=side*w*.31,depth=d*.5+.096
  fronts43.push({x:x+rx*xx-rz*depth,z:z+rx*depth+rz*xx,y:1.52+j*2.55,
   w:w*.186,yaw,seed,shop:!j,tint:[0xffc16c,0xffdd9f,0xffb25b,0xffd888,0xb6dfdf][seed%5]})
 }
}
function publicLight43(night,far){
 const g=game
 const minute=look43?look43===1?1116:1290:g.dayMinute
 const late=minute<290
 for(const f of fronts43){
  if((f.x-g.x)**2+(f.z-g.z)**2>far)continue
  if(mode==='play'){
   bound42.center.set(f.x,f.y,f.z)
   if(!visible42.intersectsSphere(bound42))continue
  }
  const occupied=f.shop?minute<1275&&minute>300:f.seed%5!==0&&(!late||f.seed%3===0)
  const level=occupied?1:.14
  lit43(glass43,f.x,f.y,f.z,f.yaw,f.w,1.29,.008,f.tint,night*level)
 }
 for(const [x,z] of posts43){
  if((x-g.x)**2+(z-g.z)**2>far)continue
  lit43(glass43,x,4.02,z,0,.502,.65,.502,0xffdc87,night)
  const wide=quality===0?4.6:6.22
  lit43(pools43,x,.117,z,0,wide,1,wide,0xffae49,night*.77)
  if(quality&&wet38.value>.07)lit43(pools43,x,.12,z,0,.61,1,4.21,0xffdf9a,night*wet38.value)
 }
}
function vehicleLights43(x,z,yaw,scale,van,bike,brake,blink,night,body=true){
 const ax=cos(yaw),az=-sin(yaw),front=(bike?1:van?1.75:1.69)*scale
 const y=.075+(bike?.85:van?.79:.75)*scale
 const half=(bike?.116:.55)*scale
 if(body)for(const j of [-1,1]){
  const cx=x+j*half*ax,cz=z+j*half*az
  if(night>.04)lit43(glass43,cx-az*front,y,cz+ax*front,yaw,(bike?.14:.284)*scale,.147*scale,.045,0xfff6ce,night)
  if(brake||night>.04)lit43(glass43,cx+az*front,y,cz-ax*front,yaw,(bike?.13:.22)*scale,.173*scale,.06,brake?0xff2612:0xd41b0b,brake?1:night*.45)
  if(blink===2||blink===j)for(const sign of [-1,1])
   lit43(glass43,cx+ax*j*.146*scale-az*front*sign,y+.066,cz+az*j*.146*scale+ax*front*sign,yaw,.126*scale,.186*scale,.09,0xffa211,1)
 }
 if(night<.045)return
 const beam=front+(bike?1.4:2.16)
 lit43(pools43,x-az*beam,.131,z+ax*beam,yaw,bike?1.54:2.8,1,bike?3.8:5.68,0xffedb0,night*.91)
 if(quality&&brake&&wet38.value>.08)
  lit43(pools43,x+az*(front+.4),.129,z-ax*(front+.4),yaw,1.84,1,1.93,0xff2816,night*wet38.value*.82)
}
function lights43(){
 macuti50()
 glass43.count=pools43.count=0
 glass43.visible=pools43.visible=false
 if(!['play','phone','map','quick','settings','pause','streetChat','conduct','book'].includes(mode)||submerged||building)return
 const g=game,night=sky.material.uniforms.night.value,far=quality===0?625:2025
 if(night>.04)publicLight43(night,far)
 if(active50)chiveve51(night)
 for(const v of traffic){
  if(!v.model.visible||(v.x-g.x)**2+(v.z-g.z)**2>far)continue
  if(night<.04&&!v.brake43&&!v.blink43)continue
  vehicleLights43(v.x,v.z,v.yaw,v.model.scale.x,v.van43,false,v.brake43,v.blink43,night)
 }
 if(riding&&motor>=2)vehicleLights43(g.x,g.z,pi-g.yaw,1,false,motor===2,braking(),0,night,!g.first)
 for(const m of [glass43,pools43])if(m.count){
  m.visible=true;m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true
 }
}

// Existing batches supply the lit panes and soft reflections. Anchors
// follow the minibus so the reflections move with the lamps.
function chiveve51(night){
 const dusk=(1-sunriseLight.value)*(.32+.68*night)
 const wet=wet38.value
 for(let j=0;j<3;j++){
  const z=85.67+j*1.33
  if(j!==1)for(const side of [-1,1]){
   lit43(glass43,4.402,1.49,z+.235*side,pi/2,.424,1.12,.011,0xffbb62,dusk*.76)
   lit43(glass43,4.403,2.427,z+.235*side,pi/2,.424,.46,.012,0xffdc91,dusk*.95)
  }
  lit43(pools43,3.85,.053,z,0,2.38,1,2.19,0xff9127,dusk*.83)
 }
 for(let j=0;j<5;j++){
  const x=5.7+1.45*j
  if(j!==2)lit43(glass43,x,1.77,89.174,0,1.07,1.95,.014,0xffc06b,dusk*(j%2?.68:.44))
  lit43(pools43,x,.119,89.91,0,2.65,1,3.45,0xff9a3c,dusk)
  if(wet>.03)lit43(pools43,x,.121,91.28,0,.79,1,4.8,0xffb354,dusk*wet*.62)
 }
 for(const van of traffic){
  if(!van.bus40||!van.model.visible)continue
  const ax=cos(van.yaw),az=-sin(van.yaw)
  const s=van.model.scale.x
  for(const side of [-1,1]){
   const x=van.x+s*(side*.529*ax-1.779*az),z=van.z+s*(side*.529*az+1.779*ax)
   if(night<.1)lit43(glass43,x,.07+.806*s,z,van.yaw,.204,.105,.01,0xffdb84,dusk*3.75)
   if(wet>.035){
    lit43(pools43,x-az*.72,.091,z+ax*.72,van.yaw,.58,1,3.47,0xff932c,dusk*wet*2.46)
    lit43(pools43,x-az*.67,.092,z+ax*.67,van.yaw,.194,1,2.46,0xffdc85,dusk*wet*2.1)
   }
  }
 }
}

// Street scenes use the same clock and the same passable lanes as the pedestrians.
// A small cast is reused when changing towns. None of this transient state is saved.
const cast40=[],corners40=[],bubblePoint40=new T.Vector3()
let bubble40,spoken40,speech40,cool40=0,notice40=null
function townActor40(i){
 if(!cast40[i]){
  const p=avatar({skin:(i*3+2)%5,hair:(i+1)%4,shirt:(i+2)%4,model:i%3===1?0:1,outfit:(i%4)+1},'visitor')
  p.root.visible=p.shade.visible=false
  p.root.scale.setScalar(.86+.045*(i%3))
  cast40[i]=p
 }
 return cast40[i]
}
function placeCorners40(a){
 reset48();corners40.length=0;lead42=null;notice40=null;cool40=0
 for(const p of cast40)p.root.visible=p.shade.visible=false
 if(mode==='create'||!ways.length)return
 const [cx,cz]=centre(a)
 const targets=a===0?[[0,13]]:a===1?[[-46,11]]:[[cx,cz+(a===2?10:13)],districtCentre()]
 for(const [x,z] of targets){
  const lanes=ways.map(([u,v,dx,dz])=>({x:u+dx*.5,z:v+dz*.5,dx,dz,length:Math.hypot(dx,dz)}))
  const score=q=>Math.hypot(q.x-x,q.z-z)
  lanes.sort((a,b)=>score(a)-score(b))
  const used=[]
  for(const q of lanes){
   if(score(q)>15||used.some(p=>Math.hypot(p.x-q.x,p.z-q.z)<3.4)||corners40.some(p=>Math.hypot(p.x-q.x,p.z-q.z)<2.7))continue
   const seller=used.length===1
   if(cornerOnRoad43(q,seller))continue
   // Keep the whole conversation clear of parked cars, including the second speaker.
   if(fleetArea===a&&roadside.some(v=>v?.visible&&Math.hypot(q.x-v.position.x,q.z-v.position.z)<(seller?2.06:2.88)))continue
   for(const side of seller?[0]:[-1,1]){
    // Keep the fruit stand on the pavement, clear of the boarding lane.
    const macuti=a===16&&seller&&q.x>2&&q.x<3&&q.z>87&&q.z<89
    const px=macuti?3.53:q.x+side*.81*q.dx/q.length,pz=macuti?90.14:q.z+side*.81*q.dz/q.length
    const index=corners40.length,p=townActor40(index)
    if(seller&&!p.tray40)p.tray40=tray42(p.body)
    if(p.tray40)p.tray40.visible=seller
    p.day={name:seller?['Amélia','Berta','Chiedza','Lúcia','Rosa'][a%5]:streetNames18[(a*5+index+13)%24]}
    p.corner40=seller?'stall':'talk'
    const yaw=seller?Math.atan2(x-px,z-pz):Math.atan2(-side*q.dx,-side*q.dz)
    p.root.position.set(px,0,pz);p.root.rotation.y=macuti?.08:yaw
    corners40.push({x:px,z:pz,p,side,yaw,seller,offset:index-index%3})
   }
   used.push(q)
   if(used.length===2)break
  }
 }
}
function exchange40(turn,offset=0){
 const g=game
 if(storm38.value>.37)return turn?L('Debaixo do toldo. Anda!','Under the awning. Come on!'):L('Onde é que nos abrigamos?','Where can we shelter?')
 if(g.free37&&Math.floor(g.seconds/14)%3===1)return turn?L('Sim, guardaram um lugar.','Yes, they saved a seat.'):L('Ainda há regresso gratuito?','Is there still a free trip back?')
 const j=(g.area+shiftNow()+Math.floor((g.seconds+offset)/14))%5
 return [
  [L('Já passou o chapa?','Has the minibus gone?'),L('Ainda não. Vamos juntos?','Not yet. Shall we go together?')],
  [L('Essa capulana é nova?','Is that a new capulana?'),L('É da minha mãe. Gostas?','It was my mother’s. Like it?')],
  [L('Ouviste a Rádio Maré?','Did you hear Radio Maré?'),L('Ouvi! Até a Bina falou.','Yes! Even Bina spoke.')],
  [L('Há matapa hoje?','Is there matapa today?'),L('Há. Deixei-te um prato.','Yes. I saved you a plate.')],
  [L('Vais ao mercado?','Going to the market?'),L('Vou buscar coco para o caril.','I need coconut for the curry.')]
 ][j][+turn]
}
function pitch40(){
 return [L('Manga doce! Vem provar!','Sweet mangoes! Try one!'),L('Banana madura, mana!','Ripe bananas, right here!'),L('Olha a laranja fresquinha!','Fresh oranges!'),L('Últimas mangas do dia!','Last mangoes of the day!')][shiftNow()]
}
function chat40(p){
 const message=message48(p)
 if(message)return message
 const selling=p.corner40==='stall'
 const words=known42(selling?0:1)?localLine42(selling,true,0,1):selling?pitch40()+' '+L('Dás-me uma mão com esta encomenda?','Could you help with this order?'):exchange40(false)+' '+exchange40(true)
  return panel(p.day.name+' · '+region(),speech(words)+invite42(selling?0:1)+row(closeCard(),btn('shop-open',L('Lojas','Shops'))),'dialog')
}
// Only an installed, offline voice in the selected language may read a line.
function say40(text,volume=.56,street=false){
 volume*=street?ambientVol:effectsVol
 if(!volume)return false
 const synth=window.speechSynthesis
 if(!synth||!sound||document.hidden||!window.SpeechSynthesisUtterance)return false
 const voice=synth.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith(en?'en':'pt'))
 if(!voice)return false
 stopVoice40()
 const u=new window.SpeechSynthesisUtterance(text)
 u.voice=voice;u.lang=voice.lang;u.volume=volume;u.rate=.98
 u.onend=u.onerror=()=>{if(speech40===u)speech40=null}
 speech40=u;synth.speak(u);return true
}
function stopVoice40(){
 if(speech40){speech40=null;window.speechSynthesis?.cancel()}
}
function hideLife40(){
 if(bubble40)bubble40.hidden=true
 stopVoice40();spoken40=null
}
function react40(p,kind){
 if(!p)return
 const {x,z}=p.root.position
 notice40={p,kind,x,z,end:game.seconds+3.4}
 cool40=game.seconds+8
}
function feeling40(kind){
 if(kind===6)return storm38.value>.37?L('Olá! Cuidado com as poças!','Hello! Mind the puddles!'):shiftNow()===3?L('Boa noite! Até já!','Good evening! See you soon!'):L('Olá! Tudo bem?','Hello! How are you?')
 if(kind===7)return L('Já voltaste! Como correu?','Back already! How did it go?')
 return [L('Devagar, há gente aqui!','Slow down! People are walking!'),L('Obrigado pela ajuda!','Thanks for helping!'),L('Afasta-te, por favor!','Please step back!'),L('Tens um minuto?','Got a minute?'),L('Bom dia, vizinho!','Hello, neighbour!'),L('Hoje prefiro ficar aqui.','I’d rather stay here today.')][kind]
}
function gesture40(p,t,kind,dt){
 const dx=game.x-p.root.position.x,dz=game.z-p.root.position.z
 p.root.rotation.y=faceSmooth(p.root.rotation.y,Math.atan2(dx,dz),1-Math.exp(-9*dt))
 const wary=kind===0||kind===2||kind===5
 p.express(t,wary?4:1,true)
 p.head.rotation.x=.08*sin(t*5)
 if(wary){
  p.body.rotation.x=-.19
  p.arms[1].rotation.x=-1.36;p.elbows[1].rotation.x=-.36
 }else{
  p.arms[1].rotation.x=-.87;p.elbows[1].rotation.x=-1.56
  p.arms[1].rotation.z=.77+.26*sin(t*8)
 }
}
function streetLife40(dt){
 const g=game,t=g.seconds
 // Keep the resident available until the player has finished the conversation.
 if(mode==='quick'||mode==='conduct'||mode==='streetChat'||mode==='round42'){
  if(mode==='streetChat'&&speaker?.corner40){
   const p=speaker,clock=performance.now()*.001
   const dx=g.x-p.root.position.x,dz=g.z-p.root.position.z
   p.root.rotation.y=faceSmooth(p.root.rotation.y,Math.atan2(dx,dz),-Math.expm1(-dt*6))
   p.pose(0,0,0,0,clock,7,true)
   p.head.rotation.x=.06*sin(clock*5.1)
   p.arms[0].rotation.x=-.38;p.elbows[0].rotation.x=-.88
   p.arms[1].rotation.z=.39+.14*sin(clock*4.1);p.elbows[1].rotation.x=-1.22-.37*sin(clock*5.3)
  }
  return
 }
 const playing=mode==='play'&&!building&&!submerged&&!swimming()
 if(encore48&&(t<encore48.start||t-encore48.start>5.12))encore48=null
 if(!playing){
  for(const q of corners40)q.p.root.visible=q.p.shade.visible=false
  if(bubble40)bubble40.hidden=true
  return
 }
 let best=null,weight=-1
 function offer(p,words,priority,voice=false){
  const v=p.root.position
  bubblePoint40.set(v.x,v.y+2.54,v.z).project(camera)
  const {x,y,z}=bubblePoint40
  if(z<0||z>1||Math.abs(x)>.98||y>.94||y<-.63)return
  const score=priority-.1*Math.hypot(g.x-v.x,g.z-v.z)
  if(score>weight){best={p,words,x,y,voice};weight=score}
 }
 const score=trustScore()
 for(const q of corners40){
  const {x,z,p,side,seller,yaw,offset}=q,d=Math.hypot(g.x-x,g.z-z)
  p.root.visible=p.shade.visible=d<(quality?12:9)&&d>(riding?1.55:.7)&&!coversPlayer(x,z)&&!roadside.some(v=>v?.visible&&Math.hypot(x-v.position.x,z-v.position.z)<1.44)
  if(!p.root.visible)continue
  const phase=(t+offset)%14
  const talking=seller?phase>=7&&phase<10.5:side<0?phase<3.2:phase>=3.45&&phase<6.65
  const start=seller?7:side<0?0:3.45,end=seller?10.5:side<0?3.2:6.65
  const accent=clamp(Math.min(phase-start,end-phase)*4,0,1)
  const familiar=known42(seller?0:1)&&d<4.4
  const look=seller||d<1.8||familiar
  p.root.rotation.y=faceSmooth(p.root.rotation.y,look?Math.atan2(g.x-x,g.z-z):yaw,1-Math.exp(-dt*6))
  p.pose(0,0,0,0,t+offset+side,score<35?4:talking?1:7,talking)
  if(seller){
   for(let j=0;j<2;j++){p.arms[j].rotation.x=-.35;p.elbows[j].rotation.x=-.89}
   p.arms[1].rotation.x-=.61*accent;p.elbows[1].rotation.x-=.73*accent
   p.arms[1].rotation.z+=accent*(.6+.15*sin(t*7))
  }else{
   const listen=side<0?phase-3.45:phase
   const nod=listen>0&&listen<3.2?Math.max(0,sin(listen*3.1))**4:0
   p.head.rotation.x=.044*sin(4*t)*accent+.13*nod+.024*sin(2*t)
   p.elbows[0].rotation.x=-.15-accent*(.83+.31*sin(5*t))
   p.arms[0].rotation.z=-.12-.25*accent
   p.head.rotation.z+=side*.058*nod
  }
  if(familiar&&!seller&&phase>10.7&&phase<12.8){
   p.arms[1].rotation.x=-.87;p.elbows[1].rotation.x=-1.38;p.arms[1].rotation.z=.78+.21*sin(t*7)
  }
  if(encore48?.q===q)perform48(q,t,d,offer)
  else if(talking&&d<10)offer(p,localLine42(seller,side>0,offset,d),seller?3:2,seller&&d<7)
  groundShadow(p)
 }
 if(notice40&&notice40.end<t)notice40=null
 if(!notice40&&t>cool40){
  let close,dist=4.7
  for(const list of [cast40,cityPeople,people])for(const p of list){
   if(!p.root.visible)continue
   const {x,z}=p.root.position,dx=x-g.x,dz=z-g.z,d=Math.hypot(dx,dz)
   const danger=riding&&Math.abs(throttle)>3.1&&(dx*sin(g.yaw)-dz*cos(g.yaw))*throttle>0
   if(d<dist&&(danger||!riding&&d<2.5&&walkMix<.38&&score!==50)){close=p;dist=d}
  }
  if(close)react40(close,riding?0:score>=70?4:score<35?5:3)
 }
 if(notice40){
  const {p,kind}=notice40
  if(p.root.visible&&Math.hypot(p.root.position.x-g.x,p.root.position.z-g.z)<7){
   if(kind>=6&&p.package?.visible)p.head.rotation.x=.17*sin(t*5)
   else gesture40(p,t,kind,dt)
   offer(p,feeling40(kind),9)
  }
 }
 for(const v of traffic){
  const b=v.bus40
  if(!b)continue
  if(b.out.root.visible&&b.depart?.time<1.15)offer(b.out,L('Fico aqui, obrigado!','Here is fine, thanks!'),6)
  else if(b.p.root.visible&&b.boarding>.8)offer(b.p,L('Dá licença, vou subir!','Excuse me, getting on!'),5)
  else if(b.p.root.visible&&!b.boarding&&(b.next.s-v.s+v.span)%v.span<6&&v.speed>.25)
   offer(b.p,L('Chapa! Aqui!','Minibus! Over here!'),4)
 }
 if(!best||!document.body.appendChild){if(bubble40)bubble40.hidden=true;return}
 if(!bubble40){
  bubble40=document.createElement('div')
  bubble40.style.cssText='position:fixed;z-index:1;pointer-events:none;transform:translate(-50%,-100%);border-radius:12px 12px 12px 3px;box-shadow:0 3px 10px #001b3280;max-width:min(230px,58vw);width:max-content;text-align:center;line-height:1.28;font-size:clamp(12px,1vw,16px);font-weight:700;padding:.53em .82em;color:#123638'
  document.body.appendChild(bubble40)
 }
 const pad=Math.min(122,innerWidth*.31)
 bubble40.hidden=false
 bubble40.style.left=clamp((best.x+1)*.5*innerWidth,pad,innerWidth-pad)+'px'
 bubble40.style.top=Math.max(72,(1-best.y)*.5*innerHeight)+'px'
 if(bubble40.textContent!==best.words)bubble40.textContent=best.words
 bubble40.style.background=best.p.corner40==='stall'?'#ffce63':'#fff7db'
 if(best.voice&&t>(spoken40?.until??-1)){
  spoken40={until:t+17};say40(best.words,.36,true)
 }
}

// Boarding is staged on a straight section, on the kerb side of the left-hand lane.
function busKit40(root,paint){
 const opening=group(root,.825,0,-.15)
 b(0,1.194,0,.046,1.68,.87,0x132630)
 b(.094,.328,0,.28,.095,.92,0x37383d)
 b(.226,.351,0,.045,.065,.91,gold)
 b(.036,1.1,.403,.064,1.52,.06,gold)
 flush(opening,mat,false);opening.visible=false
 const door=group(root,.868,0,-.15)
 b(0,1.19,0,.074,1.68,.954,white)
 b(.047,1.525,0,.045,.688,.81,0x21516a)
 b(.05,.921,0,.042,.192,.95,paint)
 b(.08,1.104,.32,.046,.08,.151,0x182337)
 flush(door,mat,false)
 return {opening,door}
}
// The pole and both actors are pooled by fleet slot. The sign faces the road.
function stop49(){
 const pole=group(),navy=0x11334b,blue=0x04798b
 b(0,1.16,0,.066,2.32,.066,navy)
 b(0,.15,0,.19,.3,.19,0x566764)
 b(0,1.65,0,.079,.26,.079,gold)
 b(0,2.45,0,.82,.94,.104,white)
 b(0,2.45,0,.76,.88,.115,blue)
 for(const side of [-1,1]){
  b(0,2.49,side*.062,.51,.5,.026,white)
  b(0,2.55,side*.081,.42,.21,.022,navy)
  b(0,2.716,side*.08,.24,.039,.024,gold)
  for(const j of [-1,1]){
   b(j*.16,2.335,side*.08,.09,.068,.02,blue)
   b(j*.164,2.211,side*.074,.09,.088,.021,white)
  }
 }
 soften38(pole,soft38);pole.visible=false
 return pole
}
function busRoute40(v,van,id,a){
 const {path,span}=v,{door,opening}=van
 door.position.z=-.15;opening.visible=false
 if(!van.passenger){
  van.passenger=avatar({skin:(id+3)%6,hair:id%4,shirt:id%4,model:0,outfit:id%4+1},'visitor')
  van.passenger.root.scale.setScalar(.86)
  van.exit49=avatar({skin:id%5,hair:2,shirt:3,model:1,outfit:3},'visitor')
  van.exit49.root.scale.setScalar(.89)
  van.signs49=[stop49(),stop49()]
 }
 const p=van.passenger,out=van.exit49
 p.shade.visible=p.root.visible=out.shade.visible=out.root.visible=false
 const stops=[]
 const shared=traffic.find(u=>u!==v&&u.path===path&&u.bus40)?.bus40
 for(const leg of [0,1]){
  let best=null
  for(const portion of [.64,.5,.3,.8,.42,.22]){
   const s=span*.5*leg+path.len*portion,[x,z,yaw]=roadPose(path,s)
   const ax=cos(yaw),az=-sin(yaw),fx=-az,fz=ax
   const px=x+ax*1.88-fx*.14,pz=z+az*1.88-fz*.14
   const clear=(u,w)=>free(u,w)&&!seaAt(a,u,w)&&!corners40.some(q=>Math.hypot(q.x-u,q.z-w)<.93)&&!people.some(p=>Math.hypot(p.root.position.x-u,p.root.position.z-w)<.9)
   if(!clear(px,pz))continue
   const side=clear(px-fx*.92,pz-fz*.92)?1:clear(px+fx*.92,pz+fz*.92)?-1:0
   let run=0
   if(side)for(let j=1;j<=12;j++){
    if(!clear(px+fx*side*j*.35,pz+fz*side*j*.35))break
    run=j*.35
   }
   const length=run>=1.4?run:0
   const space=length+(clear(px+ax*.37-fx*1.37*(side||1),pz+az*.37-fz*1.37*(side||1))?1:0)
   if(best&&best.space>=space)continue
   best={s,x:px,z:pz,yaw,ax,az,fx,fz,side,run:length,leg,space}
   if(space>4.8)break
  }
  if(!best)continue
  const q=best
  if(!shared){
   const pole=van.signs49[leg],k=q.side||1
   const dx=q.ax*.37-q.fx*1.37*k,dz=q.az*.37-q.fz*1.37*k
   pole.position.set(q.x+dx,0,q.z+dz);pole.rotation.y=q.yaw-pi/2
   if(free(q.x+dx,q.z+dz)&&!seaAt(a,q.x+dx,q.z+dz))q.pole=pole
  }
  stops.push(q)
 }
 if(!stops.length)return
 v.bus40={door,opening,p,out,stops,boarding:0,next:stops.find(q=>q.s>v.s)||stops[0],count:0,
  depart:null,signalled:false,release:0}
}
// A walker pauses before the step. If already on the kerb, let them walk away.
function queue49(x,z,dx=0,dz=0){
 for(const v of traffic){
  const bus=v.bus40
  if(!bus)continue
  for(let i=0;i<2;i++){
   const p=i?bus.out:bus.p
   if(!p.root.visible)continue
   const rx=p.root.position.x-x,rz=p.root.position.z-z
   if(dx||dz){
    if(rx*dx+rz*dz>0&&rx*rx+rz*rz<1.12)return true
   }else if(rx*rx+rz*rz<.49)return true
  }
 }
 return false
}
function person49(p,x,y,z,yaw,step,mix,pose){
 if(submerged||coversPlayer(x,z))return false
 const dx=game.x-x,dz=game.z-z,d=dx*dx+dz*dz
 if(d<.63||d>(quality?361:144))return false
 for(const walker of cityPeople){
  if(!walker.root.visible)continue
  const a=walker.root.position.x-x,b=walker.root.position.z-z
  if(a*a+b*b<.49)walker.root.visible=walker.shade.visible=false
 }
 p.root.position.set(x,y,z);p.root.rotation.y=yaw;p.root.visible=true
 p.pose(step,mix,0,0,game.seconds,pose)
 groundShadow(p)
 if(y>.19)p.shade.visible=false
 p.spot.visible=y<=.19
 return true
}
function leave49(b,dt){
 const r=b.depart
 if(!r)return
 const q=r.q,t=r.time
 r.time+=dt
 const u=clamp(t/.78,0,1),lateral=(1-u)*1.18
 const along=Math.max(0,t-.67)*1.43
 if(along>=q.run){b.depart=null;return}
 const x=q.x-q.ax*lateral+q.fx*q.side*along,z=q.z-q.az*lateral+q.fz*q.side*along
 const y=.46*(1-T.MathUtils.smoothstep(t,.06,.62))
 const turn=T.MathUtils.smoothstep(t,.48,.96)
 const p=b.out
 if(person49(p,x,y,z,q.yaw+pi/2-turn*q.side*pi/2,(u*1.18+along)*3.9,1,1)){
  p.body.rotation.x+=.18*(1-u)
  p.arms[0].rotation.x-=.85*(1-u)
 }
}
function service40(v,dt){
 const b=v.bus40
 if(!b)return
 const {p,out,door,opening,next:q}=b
 p.shade.visible=p.root.visible=out.shade.visible=out.root.visible=false
 for(const stop of b.stops)if(stop.pole){
  const pos=stop.pole.position
  stop.pole.visible=!submerged&&(game.x-pos.x)**2+(game.z-pos.z)**2<(quality?1225:441)&&!coversPlayer(pos.x,pos.z)
 }
 const dist=(q.s-v.s+v.span)%v.span
 const t=b.boarding,unload=q.run>0&&quality!==0
 if(t&&t<.42){b.unload=unload;b.signalled=false}
 if(t>=.42&&!b.signalled){
  b.signalled=true
  if(b.unload)b.depart={q,time:t-.42}
 }
 if(b.depart)leave49(b,dt)
 // Wait behind the doorway until the alighting passenger is clear.
 let progress=0
 if(t){
  const slide=T.MathUtils.smoothstep(Math.min(t,2.96-t),0,.45)
  door.position.z=-.15-slide*1.01;opening.visible=slide>0
  progress=T.MathUtils.smoothstep(t,b.unload?1.09:.54,2.46)
  b.boarding+=dt
  if(b.boarding>=2.96){
   door.position.z=-.15;opening.visible=false;b.boarding=0;b.count++
   b.release=1.2
   b.next=b.stops[(b.stops.indexOf(q)+1)%b.stops.length]
   return
  }
  if(progress>=1)return
 }else{
  b.release=Math.max(0,b.release-dt)
  if(b.release>0||dist>Math.min(v.span*.78,quality?25:14)||dist<.03)return
  // When two buses use the same stop only the leading bus owns the queue.
  for(const u of traffic){
   if(u===v||u.path!==v.path||!u.bus40||u.bus40.next.s!==q.s)continue
   if(u.bus40.boarding||(q.s-u.s+v.span)%v.span<dist)return
  }
 }
 const offset=.89*q.side*(1-T.MathUtils.smoothstep(progress,0,.55))
 const slideIn=1.22*T.MathUtils.smoothstep(progress,.19,1)
 const x=q.x-q.fx*offset-q.ax*slideIn,z=q.z-q.fz*offset-q.az*slideIn
 const y=.45*T.MathUtils.smoothstep(progress,.38,.85)
 const walk=Math.min(1,sin(progress*pi)*2)
 const yaw=q.yaw-pi/2+(q.side>0?.7:q.side<0?-.7:0)*(1-progress)
 if(!person49(p,x,y,z,yaw,progress*7,walk,t?7:0))return
 if(t){p.body.rotation.x+=walk*.21;p.arms[1].rotation.x=-1.04*walk}
 else if(dist<8){p.arms[1].rotation.x=-1.2;p.elbows[1].rotation.x=-1.22;p.arms[1].rotation.z=.68+.18*sin(game.seconds*6)}
 else{p.head.rotation.y=.27*sin(game.seconds*1.2);p.elbows[0].rotation.x=-.62}
}
// Street actors share the same bevelled limb profile. Pack the animated
// joints into one draw per actor while leaving the face and fabric intact.
function batchLimbs40(body,arms,legs){
 const sources=[]
 let count=0
 for(const limb of [arms[0],arms[1],legs[0],legs[1]])limb.traverse(o=>{
  if(o.isInstancedMesh&&o.geometry===soft38&&o.material===mat){
   sources.push(o);count+=o.count;o.visible=false
  }
 })
 if(!count)return
 const batch=new T.InstancedMesh(soft38,mat,count)
 batch.receiveShadow=true
 batch.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),1.72)
 batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const inverse=new T.Matrix4(),joint=new T.Matrix4(),part=new T.Matrix4()
 let k=0
 for(const o of sources)for(let j=0;j<o.count;j++){
  o.getColorAt(j,color);batch.setColorAt(k++,color)
 }
 body.add(batch)
 const update=body.updateMatrixWorld
 body.updateMatrixWorld=function(force){
  update.call(this,force)
  if(this.userData.styled50||!this.parent?.visible||!this.visible||this.userData.hold46)return
  inverse.copy(this.matrixWorld).invert()
  let index=0
  for(const o of sources){
   joint.multiplyMatrices(inverse,o.matrixWorld)
   for(let j=0;j<o.count;j++){
    o.getMatrixAt(j,part);part.premultiply(joint)
    batch.setMatrixAt(index++,part)
   }
  }
  batch.instanceMatrix.needsUpdate=true
 }
}

// Short street activities. The two masks also serve as the reward ledger.
// A round lives only while the player is in conversation with its host.
let round42=null,lead42=null
const prize42=k=>k===0?20:25
const stamps42=(g,k)=>k===0?g.baskets42:g.beats42
const known42=(k,g=game)=>!!(stamps42(g,k)&(1<<g.area))
const count42=n=>n.toString(2).split('1').length-1
const income42=g=>count42(g.baskets42)*prize42(0)+count42(g.beats42)*prize42(1)
const event42=k=>k===2&&errand48?step48(errand48):k===0?L('Cabaz da feira','Market basket'):L('Roda de batuque','Drum circle')
const link42=()=>btn('rua-guide',L('Vida no bairro','Neighbourhood life')+' · '+(count42(game.baskets42)+count42(game.beats42))+'/48','full')
const invite42=k=>btn('rua-play'+k,event42(k)+(known42(k)?L(' · Praticar',' · Practise'):' · +'+prize42(k)+' MT'),'full gold')
function board42(){
 const g=game
 return panel(L('Vida no bairro','Neighbourhood life'),'<div class="folio"><b>'+region()+'</b><span>'+shiftText()+'</span></div>'+
 '<p>'+L('Segue a seta até à pessoa e usa E a pé. Cada desafio paga uma vez por localidade. Podes repetir para treinar.','Follow the arrow on foot and press E by your host. Each game pays once per town. Replay for practice.')+'</p>'+
 board48()+[0,1].map(k=>'<h2>'+event42(k)+' · '+count42(stamps42(g,k))+'/24</h2><p>'+
 (k?L('Repete a sequência de três tambores com os vizinhos.','Echo your neighbours on three drums.'):L('Prepara a encomenda e dá o troco na banca.','Pack an order and count the change.'))+'</p>'+
 btn('rua-find'+k,(known42(k)?'✓ ':'' )+(k?L('Procurar a roda','Find the circle'):L('Procurar a banca','Find the stall'))+(known42(k)?'':' · +'+prize42(k)+' MT'),'full gold')).join('')+
 (lead42?btn('rua-stop',L('Retirar seta','Stop guiding'),'full'):'')+row(closeCard(),btn('book',L('Diário','Journal'))))
}
function host42(k){
 let best=null,d=Infinity
 for(const q of corners40){
  if(q.seller!==(k===0))continue
  const r=(game.x-q.x)**2+(game.z-q.z)**2
  if(r<d){best=q;d=r}
 }
 return best
}
function bearing42(){
 if(!lead42||mode!=='play')return
 const q=lead42.q
 if(!corners40.includes(q)){lead42=null;return}
 const dx=q.x-game.x,dz=q.z-game.z,d=Math.hypot(dx,dz)
 const el=by('street42')
 if(!el)return
 const a=Math.atan2(dx,-dz)-game.yaw
 const text=riding&&d<4?L('F · Sair','F · Exit'):d<.78?L('Um passo atrás','Step back'):d<=2.17?(hostNear42(lead42.k)?'E · '+event42(lead42.k):L('Vira-te para mim','Face me')):Math.round(d)+' m · '+q.p.day.name
 if(el.lastElementChild.textContent!==text)el.lastElementChild.textContent=text
 el.firstElementChild.style.transform='rotate('+a+'rad)'
}
function hostNear42(k){
 if(building||riding||swimming())return
 const q=k===2?lead42?.q:host42(k)
 if(q?.p.root.visible&&(k!==2||corners40.includes(q))&&Math.hypot(q.x-game.x,q.z-game.z)<=2.18)return q
}
function meet42(q,k){
 if(!q||!corners40.includes(q)||q.seller!==(k===0)||building||riding||swimming()||
  !q.p.root.visible||Math.hypot(q.x-game.x,q.z-game.z)>2.18)return
 const g=game
 if(trustScore()<35){speaker=q.p;return show('streetChat')}
 lead42=null;speaker=q.p
 const seed=g.area+shiftNow()*7+Math.floor(g.seconds/60)
 const want=[1+seed%3,1+Math.floor(seed/3)%2,(seed+1)%3],prices=[10,15,5]
 const cost=want.reduce((s,v,i)=>s+prices[i]*v,0),paid=cost<50?50:100
 const song=Array.from({length:4+g.area%3},(_,i)=>(seed+i+(i%2)*((seed>>2)%2)+Math.floor(i/3))%3)
 round42={area:g.area,q,k,want,prices,cost,paid,bag:[0,0,0],song,played:[],listen:-1,start:0,done:false,feedback:'',cash:false}
 show('round42')
}
function drum42(i){
 tone([132,194,285][i],.19,.095,0,.53)
 tone([274,392,580][i],.077,.032,0,.72)
}
function beatFrame42(ms){
 const r=round42
 if(!r||r.listen<0||document.hidden)return
 if(!r.start){r.start=ms;return}
 if(ms-r.start<680){
  if(ms-r.start>=440&&r.listen>0&&!r.gap){
   r.gap=true
   by('drum42-'+r.song[r.listen-1])?.classList.toggle('hit42',false)
  }
  return
 }
 r.gap=false
 r.start=ms
 if(r.listen>=r.song.length){r.listen=-1;show('round42');return}
 const key=r.song[r.listen++]
 drum42(key)
 for(let i=0;i<3;i++)by('drum42-'+i)?.classList.toggle('hit42',i===key)
 const caption=by('beat42')
 if(caption)caption.textContent=r.listen+' / '+r.song.length+' · '+drums42()[key]
}
const drums42=()=>[L('Grave','Low'),L('Médio','Mid'),L('Agudo','High')]
const produce42=()=>[L('Manga','Mango'),L('Laranja','Orange'),L('Banana','Banana')]
function icon42(i,k){
 const fill=['#f89638','#59b49b','#f4cf56'][i]
 const drum='<path fill="'+fill+'" d="M14 21h44l-6 35Q36 64 20 56Z"/><path fill="none" stroke="#7a3429" stroke-width="2.4" d="M16 24l9 31 11-28 11 28 9-31M19 49q17 7 34 0"/><ellipse fill="#804229" cx="36" cy="22" rx="23" ry="11"/><ellipse fill="#ffe1a6" cx="36" cy="19" rx="23" ry="10"/><path stroke="#b96931" stroke-width="2" fill="none" d="M21 19q15-12 30 0"/>'
 const fruit=['<path fill="#e77934" d="M37 13C9 10 6 57 26 59s37-15 31-30Q52 15 37 13"/><path fill="#ffb42f" d="M38 15C16 13 9 52 25 54Q56 41 38 15"/>','<circle cx="36" cy="37" r="23" fill="#f48722"/><path d="M20 36q2-13 15-15" stroke="#ffc747" stroke-width="6" fill="none"/>','<path fill="#e3a21d" d="M13 25Q29 62 55 12l6 3Q52 80 9 31Z"/><path fill="#ffdb52" d="M14 19Q38 54 52 10l5 2Q41 65 10 23Z"/>'][i]
 return '<svg aria-hidden="true" viewBox="0 0 72 68" style="width:100%;height:clamp(39px,8vh,79px)">'+(k?drum:fruit+(i===2?'':'<path fill="#3a8757" d="M37 16Q39 0 57 7Q51 18 37 16"/>'))+'</svg>'
}
const style42='<style>.pads42{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:10px 0}.pads42 button{background:#ffefcb;color:#14393c;display:block;min-width:0;font-size:clamp(11px,1.7vw,15px);padding:7px 2px;line-height:1.4}.pads42 button.hit42{background:#ffc044;outline:3px solid #fff}.pads42 b{display:block;font-size:1.18em}.score42{display:flex;gap:5px;justify-content:center;margin:12px auto}.score42 span{padding:6px 9px;font-weight:bold;border-radius:5px;background:#ffffff17}.score42 .hit42{background:#ffc044;color:#14393c}</style>'
function playPage42(){
 const r=round42,{k,q,want,prices,bag,cash,paid,cost,song,played}=r
 const head='<div class="folio"><b>'+q.p.day.name+'</b><span>'+region()+'</span></div>'
 const say=r.feedback?'<p role="status">'+r.feedback+'</p>':''
 let body
 if(r.done)body='<h2>✓ '+L('Concluído','Completed')+'</h2>'+say+btn('rua-again',L('Praticar','Practise'),'full')+link42()
 else if(!k&&cash){
  const change=paid-cost
  const opts=[change,change+5,change>10?change-10:change+10],j=(want[0]+want[1])%3
  body='<p>'+L('Recebeste ','You received ')+paid+' MT. '+L('Quanto devolves?','How much change?')+'</p>'+
  logCard40(L('Conta','Bill'),want.map((n,i)=>n+' × '+produce42()[i]+' · '+prices[i]+' MT').join('<br>'))+say+
  '<div class="pads42">'+opts.map((_,i)=>btn('rua-cash'+((i+j)%3),opts[(i+j)%3]+' MT')).join('')+'</div>'
 }else if(!k)body='<p>'+L('Toca na fruta até completar cada quantidade. Mais um toque volta a zero.','Tap the fruit to match each quantity. One more tap resets it.')+'</p>'+
  '<div class="pads42">'+produce42().map((name,i)=>btn('rua-fruit'+i,icon42(i,0)+name+'<b>'+(bag[i]===want[i]?'✓ ':'')+bag[i]+' / '+want[i]+'</b>'+prices[i]+' MT')).join('')+'</div>'+
  say+btn('rua-pack',L('Fechar o cabaz','Pack basket'),'gold full')
 else{
  const listening=r.listen>=0
  body='<p id="beat42" role="status">'+(listening?L('Observa os tambores…','Watch the drums…'):L('Vê e ouve a sequência. Depois toca pela mesma ordem.','Watch and listen. Then play the same sequence.'))+'</p>'+
   '<div class="score42">'+song.map((_,i)=>'<span class="'+(played.length>i?'hit42':'')+'">'+(played.length>i?played[i]+1:'·')+'</span>').join('')+'</div>'+
   '<div class="pads42">'+drums42().map((name,i)=>'<button id="drum42-'+i+'" data-act="rua-beat'+i+'" '+(listening?'disabled':'')+'>'+icon42(i,1)+'<b>'+(i+1)+' · '+name+'</b></button>').join('')+'</div>'+say+
   (listening?'':btn('rua-listen',r.heard?L('Repetir sequência','Play again'):L('Ouvir sequência','Play pattern'),'gold full'))
 }
 return style42+panel(event42(k),head+body+closeCard())
}
function win42(r){
 const g=game,first=!known42(r.k)
 if(r.done)return
 r.done=true
 if(first){
  g[r.k?'beats42':'baskets42']|=1<<g.area
  g.coins+=prize42(r.k)
  save()
 }
 r.feedback=(r.k?L('Já podes tocar connosco!','You can join our circle!'):L('Certinho! Já posso atender o próximo cliente.','Exactly right! Now I can serve the next customer.'))+
  (first?'　+'+prize42(r.k)+' MT':' · '+L('Treino','Practice'))
 chime(true);show('round42')
}
function act42(a){
 if(a.endsWith('48')||/^tune48[01]$/.test(a))return action48(a)
 if(a==='near'&&mode==='play'&&lead42?.k===2){
  const q=hostNear42(2)
  if(q&&errand48){speaker=q.p;return show('streetChat')}
  return
 }
 if(a==='guide')return show('district42')
 if(mode==='district42'){
  if(a==='stop'){lead42=null;return show('play')}
  if(!/^find[01]$/.test(a))return
  const k=+a[4],q=host42(k)
  if(!q)return note(L('Volta à rua para encontrar os vizinhos.','Go outside to find your neighbours.'))
  lead42={q,k};return show('play')
 }
 if(a==='near'&&mode==='play'&&lead42)return meet42(hostNear42(lead42.k),lead42.k)
 if(/^play[01]$/.test(a)&&(mode==='streetChat'||mode==='conduct')){
  const k=+a[4],host=mode==='conduct'?neighbours():speaker
  const q=corners40.find(q=>q.p===host)
  if(q)return meet42(q,k)
  return
 }
 const r=round42
 if(mode!=='round42'||!r||game.area!==r.area||r.q.p!==speaker||!corners40.includes(r.q))return
 if(r.done){if(a==='again')return meet42(r.q,r.k);return}
 r.feedback=''
 if(r.k){
  if(r.listen>=0)return
  if(a==='listen'){r.listen=0;r.start=0;r.heard=true;r.played=[];return show('round42')}
  if(!/^beat[012]$/.test(a))return
  const i=+a[4]
  drum42(i)
  if(!r.heard)return
  if(i!==r.song[r.played.length]){
   r.feedback=L('Vamos do início. Podes ouvir outra vez.','Start again. You can replay the pattern.');r.played=[]
  }else if(r.played.push(i)===r.song.length)return win42(r)
 }else if(!r.cash){
  if(/^fruit[012]$/.test(a)){
   const i=+a[5]
   r.bag[i]=(r.bag[i]+1)%(r.want[i]+1)
   tone(360+80*i,.06,.03)
  }else if(a==='pack'){
   if(r.bag.every((n,i)=>n===r.want[i]))r.cash=true
   else r.feedback=L('Ainda falta fruta. Confere os números.','Some fruit is missing. Check the numbers.')
  }else return
 }else if(/^cash[012]$/.test(a)){
  if(a==='cash0')return win42(r)
  r.feedback=L('O cabaz custa ','The basket costs ')+r.cost+L(' MT. Tenta de novo.',' MT. Try again.')
 }else return
 show('round42')
}

// Keep simulated positions current, but skip skeletal transforms for hidden actors.
// A returning actor always receives a complete world-matrix update.
function trim42(root){
 const update=root.updateMatrixWorld
 let slept=false
 root.traverse(o=>{
  if(o.isInstancedMesh){o.updateMatrix();o.matrixAutoUpdate=false}
 })
 root.updateMatrixWorld=function(force){
  if(!this.visible){slept=true;return}
  update.call(this,force||slept);slept=false
 }
}
// Predict the player's path in the pedestrian's own lane. Retreat up to a
// metre along that lane, pause and then resume the original destination.
function yield42(w,len,dt){
 const [x,z,dx,dz]=w.lane,g=game,nx=dx/len,nz=dz/len
 const rx=x+nx*w.d-g.x,rz=z+nz*w.d-g.z,d2=rx*rx+rz*rz
 w.caution=Math.max(0,(w.caution||0)-dt)
 if(d2>64||building||swimming())return false
 const speed=riding?throttle:0
 const along=(rx*sin(g.yaw)-rz*cos(g.yaw))*Math.sign(speed)
 const cross=Math.abs(rx*cos(g.yaw)+rz*sin(g.yaw))
 const risk=Math.abs(speed)>2.6&&along>0&&along<Math.min(8,1.9+Math.abs(speed)*.78)&&cross<1.65
 const blocked=!riding&&d2<2.65&&w.dir*(rx*nx+rz*nz)<0
 if(!risk&&!blocked)return false
 if(risk){
  const dot=rx*nx+rz*nz
  const step=dot>=0?1:-1
  w.d=clamp(w.d+step*dt*2.7,0,len)
  w.caution=.95;w.rest=Math.max(w.rest,.92)
 }else w.rest=Math.max(w.rest,.26)
 return true
}
function localLine42(seller,turn,offset,d){
 if(storm38.value>.37)return seller?L('Vamos proteger a fruta da chuva!','Keep the fruit out of the rain!'):exchange40(turn,offset)
 if(d<6&&known42(seller?0:1)){
  if(seller)return L('Olha quem me ajudou na banca!','Look who helped at my stall!')
  return turn?L('Sim! Hoje toca connosco.','Yes! Our new drummer is back.'):L('Lembras-te de quem acertou o ritmo?','Remember who got the beat right?')
 }
 if(!seller&&game.vote39&&Math.floor((game.seconds+offset)/14)%3===2)
  return turn?plans41()[game.vote39-1][2]+L(' em ponto.',' sharp.'):L('A que horas sai a nova carreira?','When does the new service leave?')
 return seller?pitch40():exchange40(turn,offset)
}
// One vertex-coloured mesh for the woven tray, fruit, stems and leaves.
// Shared across vendors. No textures, lights or extra passes per item.
let basketMesh42
function tray42(parent){
 if(!basketMesh42){
  const pos=[],colors=[],c=new T.Color()
  function tri(a,b,d,col){
   pos.push(...a,...b,...d);c.setHex(col)
   for(let n=0;n<3;n++)colors.push(c.r,c.g,c.b)
  }
  function bands(x,z,n,rings,hues){
   const pt=(i,j)=>[x+cos(i*2*pi/n)*rings[j][0],rings[j][1],z+sin(i*2*pi/n)*rings[j][2]]
   for(let j=0;j<rings.length-1;j++)for(let i=0;i<n;i++){
    const h=hues[j%hues.length],col=h[i%h.length]
    const a=pt(i,j),b=pt(i+1,j),d=pt(i,j+1),e=pt(i+1,j+1)
    tri(a,d,b,col);tri(b,d,e,col)
   }
  }
  bands(0,0,24,[[0,-.052,0],[.341,-.052,.185],[.391,.019,.22],[.407,.054,.247],[.417,.09,.25],[.432,.119,.266],[.398,.12,.236],[0,.066,0]],[[0x743418],[0xaf5926,0x893d24],[0xffaf46,0xefe2a0],[0x196a67,0x99311a,0x196a67],[0xf39237,0xc36a28],[0xffbf58],[0x80391f]])
  for(let j=0;j<8;j++){
   const x=(j%4-1.5)*.165,z=j<4?-.091:.091,y=.16+.029*sin(j*4)
   const h=[0xffb219,0xe96519,0x9abb2e][j%3]
   bands(x,z,8,[[0,y-.08,0],[.074,y-.032,.077],[.08,y+.024,.079],[.057,y+.072,.045],[0,y+.084,0]],[[0xb04418],[h],[h],[0xffcb3e,h]])
   tri([x,y+.079,z],[x-.05,y+.137,z],[x+.025,y+.095,z+.019],0x316729)
   tri([x,y+.081,z],[x+.033,y+.123,z+.034],[x+.073,y+.119,z],0x528126)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
  basketMesh42=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 }
 const m=basketMesh42.clone();m.position.set(0,.94,.49);m.receiveShadow=true;parent.add(m)
 return m
}

// Extra margin for shadows and for actors who may step into the shot.
// Routing stays active even when the pose and draw can be skipped.
const visible42=new T.Frustum(),projection42=new T.Matrix4(),bound42=new T.Sphere(new T.Vector3(),2.25)
function inView42(x,z){
 bound42.center.set(x,1,z)
 return visible42.intersectsSphere(bound42)
}

// A neighbourhood errand belongs to one visit. Keep references to the actual
// hosts, never to the nearest person of the same type in another street.
let errand48=null,encore48=null
const title48=()=>L('Recado da banca','A message from the stall')
const beatName48=i=>i?L('Passo ligeiro','Quick step'):L('Maré mansa','Gentle tide')
const patterns48=[[0,-1,1,0,-1,2,1,-1],[0,2,1,2,-1,1,0,2]]
function reset48(){errand48=encore48=null}
function guide48(){
 const r=errand48
 if(!r||r.area!==game.area||!corners40.includes(r.from)||!corners40.includes(r.to))return
 lead42={q:r.stage===1?r.to:r.from,k:2}
 return show('play')
}
function board48(){
 const r=errand48
 if(!r)return btn('rua-start48',title48()+' · '+L('Procurar a banca','Find the stall'),'full')
 const who=r.stage===1?r.to:r.from
 return '<h2>'+title48()+'</h2><p>'+step48(r)+' · '+who.p.day.name+'</p>'+
 row(btn('rua-resume48',L('Seguir','Follow'),'gold'),btn('rua-cancel48',L('Deixar o recado','Cancel errand')))
}
function step48(r){
 return [L('Ouvir o pedido','Hear the request'),L('Escolher o ritmo','Pick a rhythm'),L('Levar a resposta','Bring the reply')][r.stage]
}
function request48(){
 if(storm38.value>.37)return L('A chuva bate na lona e a roda responde. Que ritmo vai tocar a seguir?','The rain taps the awning and the circle answers. What will they play next?')
 return [
 L('Estamos a abrir as bancas. Que ritmo vai acordar o mercado?','We are opening the stalls. What tune will wake the market?'),
 L('Cada caixa que pousamos faz um som diferente. Que ritmo nos manda a roda?','Every crate we put down makes a different sound. What beat will the circle send us?'),
 L('Guardámos um prato para quem está a tocar. Que ritmo vamos ouvir ao almoço?','We saved a plate for the musicians. What will they play over lunch?'),
 L('Antes de fechar a banca, queria dançar uma última vez. Que ritmo vai tocar a roda?','I want one last dance before I close. What will the circle play?')
 ][shiftNow()]
}
function message48(p){
 const r=errand48
 if(!r||r.area!==game.area||(r.stage===1?r.to:r.from).p!==p)return ''
 const title=p.day.name+' · '+title48()
 const body=r.stage===0?speech(request48())+'<p class="mini">'+L('Leva o pedido a ','Take the request to ')+r.to.p.day.name+L(' e volta com a resposta antes de saíres da zona.',' and return before leaving the area.')+'</p>'+btn('rua-take48',L('Levar o recado','Take the message'),'gold full'):
 r.stage===1?speech(r.from.p.day.name+L(' quer música na banca? Escolhe tu. Nós tocamos e tu levas a resposta!',' wants music at the stall? You choose. We will play it and you can take the answer back!'))+
 [0,1].map(i=>btn('rua-tune48'+i,'♫ '+beatName48(i)+' · '+(i?L('rápido','fast'):L('lento','slow')),'full gold')).join(''):
 speech(beatName48(r.tune)+L('! É mesmo o que faltava aqui na banca. Vamos lá!','! Just what this stall needed. Let’s go!'))+
 btn('rua-finish48',L('Bater palmas em conjunto','Clap along'),'gold full')
 return panel(title,body+row(closeCard(),btn('rua-guide',L('Vida no bairro','Neighbourhood life'))),'dialog')
}
function action48(a){
 if(mode==='district42'){
  if(a==='cancel48'){errand48=null;if(lead42?.k===2)lead42=null;return show('district42')}
  if(a==='resume48')return guide48()
  if(a!=='start48'||errand48)return
  const from=host42(0)
  let to=null,dist=Infinity
  if(from)for(const q of corners40){
   if(q.seller)continue
   const d=(q.x-from.x)**2+(q.z-from.z)**2
   if(d<dist){to=q;dist=d}
  }
  if(!to)return note(L('Procura uma rua com banca e roda de batuque.','Find a street with a stall and a drum circle.'))
  errand48={area:game.area,from,to,stage:0,tune:0}
  return guide48()
 }
 if(mode!=='streetChat'||trustScore()<35||!speaker?.day||riding||building||swimming())return
 const p=speaker,v=p.root.position
 if(!p.root.visible||Math.hypot(game.x-v.x,game.z-v.z)>2.18)return
 if(a==='hello48'&&cityPeople.includes(p)&&!p.day.met48){
  const friend=streetNames18.indexOf(p.day.name)
  if(friend>=0&&!(game.friends75&(1<<friend))){game.friends75|=1<<friend;save()}
  p.day.met48=true;p.day.rest=Math.max(p.day.rest,1.65)
  p.day.next48=game.seconds+10
  show('play');react40(p,6);return
 }
 const r=errand48
 if(!r||r.area!==game.area||(r.stage===1?r.to:r.from).p!==p||!corners40.includes(r.from)||!corners40.includes(r.to))return
 if(!r.stage&&a==='take48'){r.stage=1;return guide48()}
 if(r.stage===1&&/^tune48[01]$/.test(a)){
  r.tune=Number(a.slice(-1));r.stage=2
  encore48={q:r.to,tune:r.tune,start:game.seconds,last:-1}
  return guide48()
 }
 if(r.stage===2&&a==='finish48'){
  encore48={q:r.from,tune:r.tune,start:game.seconds,last:-1}
  errand48=null;lead42=null;show('play')
  note('✓ '+title48()+' · '+beatName48(r.tune))
 }
}
// Use the game clock for both the sound and the pose. No queued timeouts
// or extra meshes. Late frames skip beats instead of playing a burst.
function perform48(q,t,d,offer){
 const e=encore48
 if(!e||q!==e.q)return
 const phase=(t-e.start)/(e.tune?.216:.32),beat=Math.floor(phase)
 if(beat<0||beat>=16){encore48=null;return}
 const key=patterns48[e.tune][beat%8],p=q.p
 const lift=key<0?0:Math.max(0,1-(phase-beat)*1.65)
 if(beat!==e.last){
  e.last=beat
  if(key>=0&&d<8&&!document.hidden&&sound&&effectsVol>0){
   drum42(key)
   if(q.seller)noiseHit(.083,.16,2900)
  }
 }
 p.head.rotation.x=.14*lift
 p.body.rotation.z=.06*sin(phase*pi*.5)
 clap48(p,lift)
 if(q.seller&&d<3&&!riding&&walkMix<.12&&hero.root.visible)clap48(hero,lift)
 offer(p,'♫ '+beatName48(e.tune),7)
}
function clap48(p,lift){
 for(let i=0;i<2;i++){
  const side=i?1:-1
  p.arms[i].rotation.x=-.64;p.elbows[i].rotation.x=-1.16
  p.arms[i].rotation.z=side*(.22-.72*lift)
 }
}
function returnHello48(p,w,dist,t){
 if(!w.met48||mode!=='play'||riding||building||w.caution>0||trustScore()<35)return
 if(dist>4.5)w.away48=true
 else if(w.away48&&dist<2.7&&dist>1&&t>=w.next48&&t>cool40&&!notice40){
  w.away48=false;w.next48=t+22;w.rest=Math.max(w.rest,1.45);react40(p,7)
 }
}

// M37 and M38. The manifest and interview are prefixes of completed actions.
// The save stores decisions only, never animation or speech engine state.
function last40Defaults(){
 return {route37:'',pack37:0,queue37:'',shift37:0,free37:false,clock38:false,heard38:0,reading38:false,answer38:0}
}
function last40Valid(g){
 const {reports:r,route37:u,pack37:p,queue37:q,shift37:s,free37:f,clock38:c,heard38:h,reading38:l,answer38:a}=g
 return ['','b','bc','bcf'].includes(u)&&(!u||r>=28)&&[0,1,2].includes(p)&&(!p||u==='bcf')&&(p!==2||!!(g.errands&32))&&
 typeof q==='string'&&['','1','12','13','123','132'].includes(q)&&(!q||!!p)&&
 [0,1,2].includes(s)&&(!s||q.length>=2)&&(s!==2||!!g.errands)&&
 (q.length<3||!!s)&&typeof f==='boolean'&&(!f||q.length===3)&&(r>=29)===f&&
 typeof c==='boolean'&&(!c||f)&&Number.isInteger(h)&&h>=0&&h<=7&&(!h||c)&&
 typeof l==='boolean'&&(!l||h===7)&&[0,1,2,3].includes(a)&&(!a||l)&&(r>=30)===!!a
}
const title37=()=>L('Uma rota antes do voto','A route before the vote')
const title38=()=>L('A voz sem cortes','The uncut voice')
function routeGoal40(g){
 if(g.reports===30)return [39,2,2,L('A seguir · A estação de todos.','Next · A station for everyone.')]
 if(g.reports===29)return g.clock38?[38,2,2,g.heard38!==7?L('Entrevista Rosa na cabine dois, junto da Bina.','Interview Rosa in booth two by Bina.'):L('Confere a gravação e combina a resposta.','Check the tape and agree a response.')]:[38,2,1,L('Leva uma cópia do desenho da torre de Entreáguas.','Get the clock drawing at the Entreáguas tower.')]
 if(g.route37!=='bcf')return [37,1,5,L('Encontra Salimo no embarque da Baía do Pomar.','Meet Salimo at the Orchard Bay landing.')]
 if(!g.pack37)return [37,0,1,L('Roda partida. Procura a Celina no mercado da Ilha.','Broken wheel. Find Celina at the island market.')]
 if(g.queue37.length!==3)return [37,0,0,L('Organiza os embarques com Amina no cais da Ilha.','Assign departures with Amina at the island pier.')]
 return [37,2,5,L('Confirma o regresso gratuito no cais de Entreáguas.','Confirm free return at the Entreáguas pier.')]
}
function routeHere40(){
 if(game.reports!==28&&game.reports!==29)return false
 const [,a,i]=routeGoal40(game)
 return game.area===a&&nearest()===i
}
function result37(){
 return (game.shift37===1?L('Abrimos um segundo turno.','We opened a second shift.'):L('Os parceiros emprestaram um barco.','Our partners lent a boat.'))+' '+L('Os três grupos embarcaram. O regresso ficou gratuito.','All three groups boarded. We kept the return trip free.')
}
function result38(){
 return [ '',L('Rosa vai à assembleia.','Rosa will attend the assembly.'),L('Rosa gravou o pedido de desculpas.','Rosa recorded an apology.'),L('Rosa falará em privado com a família.','Rosa will speak to the family in private.')][game.answer38]+' '+L('Recebi a chave do arquivo. O bilhete dá direito a voto.','I received the archive key. The ticket counts as a vote.')
}
const routeBtn40=(a,t,hot=false)=>btn('rota-'+a,t,hot?'full gold':'full')
function routeLink40(){
 return (game.reports>=29?routeBtn40('open38','M38 · '+title38(),game.reports===29):'')+(game.reports>=28?routeBtn40('open37','M37 · '+title37(),game.reports===28):'')
}
function logCard40(header,text){
 return '<div style="margin:.75em 0;background:#fff1ce;color:#153b39;border-radius:.5em;border-left:5px solid #e29032;padding:.85em;line-height:1.4"><strong>'+header+'</strong><br>'+text+'</div>'
}
function passengers37(){
 return [L('Consultas','Clinic'),L('Turma','Class'),L('Feirantes','Traders')]
}
function board37(){
 const q=game.queue37,groups=passengers37()
 return logCard40(L('LISTA DE EMBARQUE','BOARDING LIST'),['05h30','06h15',game.shift37===2?'06h35':'07h00'].map((t,j)=>t+'　'+(q[j]?'✓ '+groups[+q[j]-1]:j===2&&!game.shift37?L('Sem ligação','No service'):L('Disponível','Available'))).join('<br>')+'<br>↩　'+L('Reserva de regresso','Return seat')+' · 0 MT')
}
function routePanel40(){
 const g=game,n=g.route37.length,q=g.queue37
 if(g.free37)return board37()+logCard40('Salimo',result37())
 if(n<3){
  const steps=[L('Bicicleta de carga','Cargo bike'),L('Chapa','Minibus'),L('Barco de reserva','Standby boat')]
  const needs=[L('A chuva cortou a estrada. Leva as cartas pela vereda estreita até à paragem.','The rain cut off the road. Take the letters down the narrow trail to the stop.'),L('Três grupos aguardam na paragem. A estrada até ao cais alternativo já reabriu.','Three groups are waiting. The road to the alternate pier has reopened.'),L('O cais habitual está fechado. É preciso atravessar a baía.','The usual pier is closed. Cross the bay.') ]
  return logCard40('Salimo · '+(n+1)+'/3',needs[n])+'<p>'+steps.slice(0,n).map(x=>'✓ '+x).join(' → ')+'</p>'+[2,0,1].map(i=>i<n?'':routeBtn40('leg'+i,steps[i])).join('')+routeBtn40('assist',L('Simular a próxima etapa','Simulate next leg'))
 }
 if(!g.pack37)return logCard40('Celina',L('A roda da bicicleta partiu-se. As cartas estão num banco do chapa e ainda há gente de pé. Como levamos os envelopes?','The bike wheel broke. The mail takes up a minibus seat while people stand. How do we carry it?'))+
 (g.errands&32?routeBtn40('basket',L('Usar o cesto de Salimo · S08','Use Salimo’s basket · S08'),true):'')+routeBtn40('loan',L('Pedir um cesto ao mercado · 0 MT','Borrow a basket at the market · 0 MT'))
 if(q.length===3)return board37()+logCard40('Bina',L('O último lugar é para o regresso. A família não pode pagar outra passagem.','That last seat is for the return trip. The family cannot pay twice.'))+routeBtn40('reserve',L('Validar o regresso · 0 MT','Validate the return · 0 MT'),true)+routeBtn40('sell',L('Vender a vaga','Sell the seat'))
 if(q.length===2&&!g.shift37)return board37()+'<p>'+L('Amina — «Falta um grupo. Se dermos o lugar reservado, quem os traz de volta?»','Amina — “One group remains. If we use the reserved seat, who will bring them back?”')+'</p>'+routeBtn40('extra',L('Abrir outro turno · 07h00','Add a shift · 07:00'),true)+(g.errands?routeBtn40('call',L('Pedir um barco aos parceiros · 06h35','Ask our partners for a boat · 06:35')):'')
 return board37()+'<p>'+L('A primeira consulta é às 06h00. Os outros dois grupos podem aguardar. Escolhe quem embarca a seguir.','The first appointment is at 06:00. The other groups can wait. Pick who boards next.')+'</p>'+passengers37().map((s,i)=>q.includes(String(i+1))?'':routeBtn40('seat'+(i+1),s)).join('')+routeBtn40('assist',L('Simular a próxima reserva','Simulate next reservation'))
}
function recording38(){
 return L('«Aqui fala Rosa. Às cinco e vinte e um houve uma desistência. Fui eu que autorizei a saída às cinco e vinte e quatro. Depois, na rádio, ouvi a minha voz dizer que toda a gente tinha embarcado. Essa frase era de outro dia. Gravei uma segunda mensagem e guardei a fita. Deixei a rádio. Durante anos respondi às cartas com outras barqueiras. Assinávamos Zero. Era o número de pessoas que prometemos deixar para trás. Àquela família ainda devo uma resposta.»','“Rosa speaking. At five twenty-one someone cancelled. I authorised departure at five twenty-four. Later I heard my voice on the radio saying everyone had boarded. Those words came from another day. I recorded a second message and kept the tape. I left radio. For years, other boatwomen and I answered letters together. We signed Zero. That was the number of people we promised to leave behind. I still owe that family a reply.”')
}
function answers38(){
 return [
  L('A primeira data é minha. A Bina escreveu a segunda quando ouviu a campainha na fita.','The first date is mine. Bina added the second when she heard the bell on the tape.'),
  game.family36===1?L('O rapaz do cais tinha razão. Dissemos que íamos ligar e a chamada nunca chegou.','The boy at the pier was right. We promised to call and the call never came.'):L('A senhora da lagoa andou duas horas. A nossa resposta ficou por enviar.','The woman from the lagoon walked two hours. We never sent our reply.'),
  L('O R é meu. A Amina avisou-me da desistência. Eu mandei partir com o banco vazio.','The R is mine. Amina told me about the cancellation. I sent the boat out with an empty seat.')]
}
function studioPage40(){
 const g=game
 if(g.answer38)return logCard40('Rosa',result38())+logCard40('Elisa',[ '',L('«Vou ouvir da última fila. Hoje não quero falar.»','“I’ll listen from the back. I don’t want to speak today.”'),L('«Quero ouvir a gravação com a minha mãe antes de responder.»','“I want to hear the tape with my mother before I answer.”'),L('«Aceito a conversa. A minha família escolhe a hora.»','“I’ll meet her. My family will choose the time.”')][g.answer38])+routeBtn40('read',L('Rever a gravação','Revisit the recording'))
 if(!g.clock38)return logCard40('05h17 · '+L('Torre de Entreáguas','Entreáguas tower'),L('Duas datas, duas letras. Na cópia que guardaste no início da viagem há um R junto à primeira data. Bina espera por ti na cabine dois.','Two dates, two hands. Your copy from the start of the journey shows an R beside the first date. Bina is waiting in booth two.'))+routeBtn40('clock',L('Levar o desenho à rádio','Take the drawing to the studio'),true)
 const questions=[L('De quem é a letra no relógio?','Whose writing is on the clock?'),L('Quem devia responder à carta?','Who should have answered the letter?'),L('Quem assinou o registo de Amina?','Who signed Amina’s log?')]
 if(g.heard38!==7)return '<p>'+L('Cabine dois · A voz que ouvias na fita está do outro lado da mesa.','Booth two · The voice on the tape is sitting across from you.')+'</p>'+questions.map((s,i)=>routeBtn40('q'+i,(g.heard38&(1<<i)?'✓ ':'')+s)).join('')
 if(!g.reading38)return logCard40('Rosa',L('«Ouve o que ficou depois do corte. Podes ler tudo aqui.»','“Hear what was left after the cut. You can read it all here.”'))+routeBtn40('read',L('Ler a transcrição integral','Read full transcript'),true)+routeBtn40('hear',L('Ouvir com voz local','Listen with local voice'))
 return logCard40('Rosa',L('«Aqui tens a chave do arquivo. O bilhete que ficou por cumprir vale um voto. Como devo responder?»','“Take the archive key. That unused ticket is worth a vote. How should I reply?”'))+routeBtn40('present',L('Pedir que venha à assembleia','Ask her to attend the assembly'))+routeBtn40('sorry',L('Gravar um pedido de desculpas','Record an apology'))+routeBtn40('family',L('Falar só com a família','Speak only with the family'))+routeBtn40('read',L('Voltar à fita','Return to tape'))
}

let question40=0
function last40Page(next){
 const g=game
 if(next==='reply38')return airStyle40()+panel('Rosa',speech(answers38()[question40])+routeBtn40('back',L('Continuar a entrevista','Continue interview'),true),'interview40')
 if(next==='tape38')return panel('Rádio Maré · 05h24',logCard40(L('Transcrição integral','Full transcript'),recording38())+routeBtn40('hear',L('Ouvir com voz local','Listen with local voice'))+routeBtn40('finish',L('Voltar à cabine','Back to the booth'),true))
 if(next!=='route37'&&next!=='studio38')return ''
 const radio=next==='studio38',done=radio?g.answer38:g.free37
 const [,area,i,hint]=routeGoal40(g)
 const local=g.area===area
 const body=done||routeHere40()?(radio?studioPage40():routePanel40()):'<p>'+hint+'</p>'+routeBtn40('go',local?L('Marcar no mapa','Mark on map'):L('Viajar para ','Travel to ')+region(area),true)
 return (radio?airStyle40():'')+panel(radio?'M38 · '+title38():'M37 · '+title37(),body+row(closeCard(),!done&&routeHere40()&&i===5?routeBtn40('travel',L('Transportes','Transport')):'')+(done&&radio?endLink41():'')+(done&&!radio?routeBtn40('open38','M38 · '+title38(),true):''),radio&&g.clock38&&!done&&routeHere40()?'interview40':'center')
}
function routeAct40(a){
 const g=game
 if(a==='open37'&&g.reports>=28)return show('route37')
 if(a==='open38'&&g.reports>=29)return show('studio38')
 if(mode==='reply38'&&a==='back')return show('studio38')
 if(mode==='tape38'&&a==='finish'){
  if(!g.reading38&&g.heard38===7&&routeHere40()){g.reading38=true;return keep('studio38')}
  return show('studio38')
 }
 if((a==='read'||a==='hear')&&['studio38','tape38'].includes(mode)&&g.heard38===7&&(g.answer38||routeHere40())){
  show('tape38')
  if(a==='hear'&&!say40(recording38(),.92))note(L('Activa o som e uma voz local em português. Podes ler aqui.','Enable sound and a local English voice. You can also read here.'))
  return
 }
 const radio=mode==='studio38'
 if(!(radio&&g.reports===29||mode==='route37'&&g.reports===28))return
 const [,area,i]=routeGoal40(g)
 if(a==='travel'&&routeHere40()&&i===5)return show('ferry')
 if(a==='go'){
  g.tracking=g.roam=false
  if(g.area!==area)return travel(area)
  waypoint=i;return show('play')
 }
 if(!routeHere40())return
 if(radio){
  if(!g.clock38&&a==='clock'){g.clock38=true;return keep('studio38')}
  if(!g.clock38)return
  if(/^q[012]$/.test(a)&&g.heard38!==7){
   question40=+a[1];g.heard38|=1<<question40
   return keep('reply38')
  }
  if(!g.reading38||!['present','sorry','family'].includes(a))return
  g.answer38=['','present','sorry','family'].indexOf(a);g.reports=30;chime(true)
  return keep('studio38')
 }
 const n=g.route37.length,q=g.queue37
 if(n<3){
  if(a!=='assist'&&a!=='leg'+n)return note(L('Confere o terreno e tenta outro transporte.','Check the terrain and try another vehicle.'))
  g.route37+='bcf'[n]
 }else if(!g.pack37){
  if(a==='basket'&&(g.errands&32))g.pack37=2
  else if(a==='loan')g.pack37=1
  else return
 }else if(q.length===2&&!g.shift37){
  if(a==='extra')g.shift37=1
  else if(a==='call'&&g.errands)g.shift37=2
  else return
 }else if(q.length<3){
  const id=a==='assist'?['1','2','3'].find(x=>!q.includes(x)):/^seat[123]$/.test(a)?a.slice(-1):''
  if(!id||q.includes(id))return
  if(!q&&id!=='1')return note(L('A consulta é às seis. Que grupo precisa da primeira saída?','The appointment is at six. Who needs to leave first?'))
  g.queue37+=id
 }else{
  if(a!=='reserve')return note(L('Há uma família à espera do regresso. Guarda o lugar.','A family needs to return. Hold that seat.'))
  g.free37=true;g.reports=29;chime(true)
  return keep('route37',L('Chamada da rádio · Traz o desenho do relógio.','Radio call · Bring the clock drawing.'))
 }
 chime(true);keep('route37')
}

// A dedicated camera keeps the interview in view without moving the player's character.
let booth40=null
function onAir40(){
 return mode==='reply38'||mode==='studio38'&&game.clock38&&!game.answer38&&routeHere40()
}
function airStyle40(){
 return '<style>.panel.interview40{position:absolute;top:50%;right:4vw;transform:translateY(-50%);width:min(43vw,32em);max-height:91dvh}.dim:has(~.interview40){background:linear-gradient(90deg,transparent 0%,#07263122 42%,#072631a6)}@media(max-aspect-ratio:1/1){.panel.interview40{top:auto;right:3vw;bottom:2dvh;transform:none;width:94vw;max-height:54dvh}}</style>'
}
function radioScene40(){
 const {root,cam}=smallStage(0x143a43)
 const guest=avatar({skin:2,hair:3,shirt:2,model:1,outfit:4},'visitor')
 root.add(guest.root);scene.remove(guest.shade);guest.shade.geometry.dispose()
 guest.root.position.y=-.16
 const amber=0xffb44c,coal=0x132736
 b(0,2,-1.55,12,6,.18,0x0e525b)
 for(let i=-22;i<=22;i++){
  const w=i*.21
  b(w,1.71,-1.4,.158,2.98,.102,i%2?0x73392b:0x974931)
  if(Math.abs(i)%9<4)b(w,1.81,-1.29,.18,1.31+.6*cos(i*.72),.145,0x0f464e)
 }
 for(const h of [.8,2.91])b(0,h,-1.19,9,.041,.076,amber)
 b(0,.881,.97,7,.135,1.24,0xad572b)
 b(0,.38,1.53,7,.894,.071,0x583223)
 for(let i=-16;i<=16;i++)b(i*.204,.38,1.58,.17,.79,.035,i%2?0x7e3f2d:0x8e5138)
 b(.46,1.005,.81,.89,.086,.37,coal)
 for(let i=0;i<8;i++){
  b(.12+i*.096,1.06,.82,.018,.03,.264,0x7b989c)
  b(.12+i*.096,1.096,.82+.08*sin(i*5),.064,.036,.06,i%3?white:red)
 }
 b(-.31,.978,.59,.28,.055,.17,coal)
 b(-.31,1.18,.59,.034,.4,.034,coal)
 b(-.31,1.427,.59,.178,.25,.138,coal)
 for(let i=0;i<5;i++)b(-.31,1.375+i*.034,.66,.154,.012,.012,0x9cb7ba)
 b(-.31,1.335,.67,.043,.02,.012,0xff4d23)
 b(-.83,1.59,.39,.71,1.24,.5,0x223542)
 for(const x of [-.97,-.69]){
  for(let j=0;j<3;j++)b(x,1.86,.662,.25,.225,.035,white,0,pi*j/3)
  b(x,1.86,.69,.048,.048,.043,coal)
 }
 for(let j=0;j<6;j++)b(-1.068+j*.1,1.53,.65,.068,.105,.05,j===0?red:0xd1ad7c)
 b(-.83,1.21,.65,.55,.19,.05,coal)
 flush(root,mat,false)
 const lamp=group(root,-.83,1.21,.69)
 for(let j=0;j<8;j++)b(-.21+j*.06,0,0,.04,.102,.014,j>5?0xff623e:0x76d894)
 flush(lamp,mat,false)
 return {root,cam,guest,lamp}
}
function interview40(t){
 if(!booth40)booth40=radioScene40()
 const {root,cam,guest,lamp}=booth40
 const speaking=mode==='reply38'
 guest.pose(0,0,0,0,t,7,speaking)
 guest.head.rotation.x+=.036*sin(5*t)
 guest.arms[0].rotation.x=-.74;guest.elbows[0].rotation.x=speaking?-1.42+.22*sin(4*t):-.73
 guest.arms[1].rotation.x=-.8;guest.elbows[1].rotation.x=-.64
 lamp.scale.y=.52+(speaking?.41*sin(14*t):.12*cos(4*t))
 cam.aspect=camera.aspect
 const narrow=cam.aspect<=1
 cam.position.set(.04,1.65,narrow?3.45:1.99)
 cam.lookAt(0,1.51,0)
 if(narrow)cam.rotateX(-.223)
 else cam.rotateY(-Math.atan(.237*cam.aspect))
 cam.updateProjectionMatrix()
 renderer.render(root,cam)
}

// Act V. The proposal is editable until ratification. Only a delivered
// contract pays. Replay, travel and the passenger's seat never charge the player.
function endDefaults41(){
 return {stage39:0,seen39:0,draft39:0,terms39:0,vote39:0,trip40:0,leg40:0,arrival40:false,
  case40:false,memory40:0,home40:-1,order41:0,loads41:0,passes41:0,used41:-1}
}
const path41=t=>t===2?[2,4,8,13]:[2,13]
const fare41=v=>v===1?65:v===2?80:75
function pay41(g){
 return g.loads41*(fare41(g.vote39)-(g.vote39>1?5:0))+g.passes41*5
}
function endValid41(g){
 const {stage39:s,seen39:n,draft39:d,terms39:p,vote39:v,trip40:t,leg40:k,arrival40:a,
  case40:b,memory40:m,home40:h,reports:r,order41:o,loads41:j,passes41:f,used41:u}=g
 const int=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max
 return int(s,3)&&(!s||r>=30)&&int(n,7)&&(!n||s===3)&&int(d,3)&&(!d||n===7)&&
  int(p,7)&&(!p||d>0)&&int(v,3)&&(!v||v===d&&p===7)&&(r>=31)===!!v&&
  int(t,2)&&int(k,path41(t).length-1)&&(t?!!v&&k>0:k===0)&&
  typeof a==='boolean'&&(!a||t>0&&k===path41(t).length-1)&&typeof b==='boolean'&&(!b||a)&&
  int(m,3)&&(!m||b)&&(r===32)===!!m&&(h===-1||m>0&&int(h,23))&&
  int(o,v===3?2:1)&&int(j,100000)&&(!(o||j)||m>0)&&int(f,j)&&
  (v===3&&j>0?f>0&&int(u,Math.floor(g.seconds/1440))&&f<=u+1:f===0&&u===-1)
}
const title39=()=>L('A estação de todos','A station for everyone')
const title40=()=>L('Às 05h18','At 05:18')
function plans41(){
 return [
  [L('Rede comunitária','Community network'),'Amina','05h45','C05',4,
   L('Equipas locais. A carga segue sem taxa. A última viagem precisa de voluntários.','Local crews. No cargo fee. The late trip needs volunteers.'),
   L('05h45 · Cestos para o mercado|12h00 · Amina organiza os turnos|17h30 · Regresso com voluntários','05:45 · Market baskets|12:00 · Amina plans shifts|17:30 · Volunteer return'),
   L('Levar fruta ao mercado de Nampula','Take fruit to Nampula market')],
  [L('Concessão fiscalizada','Audited concession'),'Irene','23h00','C06',13,
   L('A Horizonte paga salários. Irene publica as contas. A carga comum custa mais 5 MT por lote.','Horizonte pays wages. Irene publishes the accounts. Standard freight costs an extra 5 MT per load.'),
   L('06h00 · Abertura do terminal|16h00 · Irene publica os custos|23h00 · Carreira nocturna garantida','06:00 · Terminal opens|16:00 · Irene publishes costs|23:00 · Guaranteed night service'),
   L('Levar material escolar a Tete','Deliver school supplies to Tete')],
  [L('Consórcio das margens','Riverbank partnership'),'Elisa','07h15','C10',23,
   L('Gestão local no cais e viagens longas da empresa. Muda em Cuamba. A primeira transferência de carga do dia é gratuita.','Local piers and company coaches. Change in Cuamba. The first freight transfer of the day is free.'),
   L('07h15 · Partida no cais|11h40 · Mudança em Cuamba|18h00 · Elisa prepara a emissão semanal','07:15 · Depart the pier|11:40 · Change in Cuamba|18:00 · Elisa prepares her weekly show'),
   L('Entregar as fitas de Elisa em Maputo, via Cuamba','Deliver Elisa’s tapes to Maputo via Cuamba')]
 ]
}
function result39(){
 return L('Votação concluída. ','Vote ratified. ')+plans41()[game.vote39-1][0]+L(' assumiu a ligação com três garantias.',' now runs the service with three safeguards.')
}
function result40(){
 return L('05h18 · Mala devolvida em Tete. ','05:18 · Case returned in Tete. ')+
 ['',L('Entrei na fotografia.','I joined the photo.'),L('Fiquei atrás da câmara.','I took the photo.'),L('Guardámos o momento sem fotografia.','We kept the moment private.')][game.memory40]
}
function endGoal41(g){
 if(g.reports===30)return [39,2,2,L('Apresenta as provas e vota na praça junto da Bina.','Present the evidence and vote by Bina in the square.')]
 if(g.reports===31){
  const route=path41(g.trip40),area=route[g.leg40]
  if(g.leg40===route.length-1)return [40,13,0,!g.arrival40?L('Valida a chegada na margem de Tete.','Validate arrival on the Tete riverbank.'):!g.case40?L('Devolve a mala à passageira.','Return the passenger’s case.'):L('Escolhe a recordação da viagem.','Choose a keepsake.')]
  return [40,area,5,g.trip40?L('Confirma a correspondência no terminal.','Check in at the connecting terminal.'):L('Encontra a passageira no cais de Entreáguas.','Meet the passenger at Entreáguas pier.')]
 }
 if(g.order41){
  const dest=g.vote39===3&&g.order41===1?8:[0,4,13,23][g.vote39]
  return [41,dest,5,dest===8?L('Muda de veículo em Cuamba.','Change in Cuamba.'):L('Entrega o lote no terminal.','Deliver the cargo at the terminal.')]
 }
 return [41,g.area,5,L('Campanha concluída · J para serviços e recordações.','Campaign complete · J for services and memories.')]
}
function endHere41(){
 if(game.reports<30||game.reports===32&&!game.order41)return false
 const [,a,i]=endGoal41(game)
 return game.area===a&&nearest()===i
}
const endBtn41=(id,text,primary=false)=>btn('end-'+id,text,primary?'full gold':'full')
function endLink41(){
 const g=game
 return g.reports<30?'':endBtn41('open',g.reports===30?'M39 · '+title39():g.reports===31?'M40 · '+title40():L('05h18 · Serviços e recordações','05:18 · Services and memories'),true)
}
function serviceLink41(){
 return game.vote39?endBtn41('service',plans41()[game.vote39-1][0]+' · '+plans41()[game.vote39-1][2],true):''
}
function pledges41(){
 return [L('Anular as cobranças indevidas','Cancel wrongful charges'),L('Guardar uma vaga gratuita por ligação','Reserve one free seat per connection'),L('Publicar vagas sem nomes e permitir recurso','Publish vacancies anonymously and allow appeals')]
}
function hearing41(){
 const g=game,button=endBtn41,card=logCard40
 if(g.stage39===0)return card('Elisa',L('«Às 05h24 o barco partiu com um lugar livre. O que nos prova que a vaga já existia?»','“The boat left at 05:24 with an empty seat. What proves it was available?”'))+
  button('broadcast',L('A emissão que dizia que todos embarcaram','The broadcast claiming everyone had boarded'))+
  button('ledger',L('05h21 · A desistência no registo de Amina','05:21 · The cancellation in Amina’s log'))
 if(g.stage39===1)return card('Dário',L('«A Horizonte registou as viagens antigas como dívida das famílias. Posso cobrir a correcção.»','“Horizonte recorded the old trips as family debts. I can cover the correction.”'))+
  button('bill',L('Descontar nas viagens futuras das famílias','Charge families on future journeys'))+
  button('clear',L('Anular a dívida indevida · Dário assume o custo','Clear the debt · Dário covers the cost'))
 if(g.stage39===2)return card('Irene',L('«O orçamento conta cinco lugares pagos. Uma vaga fica reservada. Como é que fizeste na tempestade?»','“The budget covers five paid seats. One remains reserved. What did you do in the storm?”'))+board37()+
  button('lost',L('Vender o lugar de regresso','Sell the return seat'))+
  button('prove',game.shift37===1?L('Demonstrar o segundo turno de Salimo','Demonstrate Salimo’s extra shift'):L('Mostrar o barco dos parceiros','Show the partners’ boat'))
 const plans=plans41()
 if(!g.draft39)return '<p>'+L('Experimenta um dia de cada serviço antes de escolher. A simulação não gasta dinheiro nem altera o relógio.','Try a day of each service before choosing. Simulations leave your money and time intact.')+'</p>'+
  plans.map((p,i)=>button('try'+i,(g.seen39&(1<<i)?'✓ ':'')+p[0]+' · '+p[2])).join('')+
  (g.seen39===7?'<h2>'+L('Proposta','Proposal')+'</h2>'+plans.map((p,i)=>button('pick'+i,p[0],true)).join(''):'')
 return card(plans[g.draft39-1][0],plans[g.draft39-1][5])+
  pledges41().map((s,i)=>button('term'+i,(g.terms39&(1<<i)?'✓　':'○　')+s)).join('')+
  (g.terms39===7?button('check',L('Rever o voto','Review vote'),true):'<p class="mini">'+L('Confirma as três garantias.','Confirm all three safeguards.')+'</p>')+
  button('change',L('Comparar de novo','Compare again'))+button('save',L('Guardar e sair da praça','Save and leave the square'))
}
let trial41=0,hour41=0
function trialPage41(){
 const p=plans41()[trial41],times=p[6].split('|')
 return panel('M39 · '+p[0],logCard40(p[1],p[5])+
  '<div style="display:flex;gap:4px;margin:12px 0">'+times.map((_,i)=>'<span style="height:5px;flex:1;background:'+(i<=hour41?'#ffbf49':'#477371')+'"></span>').join('')+'</div>'+
  '<h2>'+times[hour41]+'</h2><p>'+p[3]+' · '+p[7]+' · '+fare41(trial41+1)+' MT</p>'+
  endBtn41('tick',hour41===2?L('Registar simulação','Record simulation'):L('Avançar no dia','Advance time'),true)+endBtn41('open',L('Voltar à praça','Return to the square')))
}
function travelPage41(){
 const g=game,route=path41(g.trip40),k=g.leg40
 const ticket=logCard40(L('Bilhete Zero · 1 vaga · 0 MT','Ticket Zero · 1 seat · 0 MT'),plans41()[g.vote39-1][0]+'<br>'+route.map((a,j)=>(j<k?'✓ ':'')+region(a)).join(' → '))
 if(!k)return logCard40('05h17 · '+L('Cais de Entreáguas','Entreáguas pier'),L('«Eu era a menina da fotografia. A mala ainda tem a fita azul. Hoje quero chegar à outra margem. Podemos ir directamente ou parar em Nampula e Cuamba.»','“I was the girl in the photograph. The case still has its blue ribbon. Today I want to reach the other bank. We can go straight there or stop in Nampula and Cuamba.”'))+
  endBtn41('direct',L('Confirmar o expresso · 0 MT','Confirm express · 0 MT'),true)+endBtn41('stages',L('Acompanhar por correspondências · 0 MT','Accompany her via connections · 0 MT'))
 if(k<route.length-1)return ticket+endBtn41('next',L('Embarcar para ','Board for ')+region(route[k+1]),true)
 if(!g.arrival40)return ticket+endBtn41('stamp',L('Validar a chegada em Tete','Validate arrival in Tete'),true)
 if(!g.case40)return '<h2>05h17</h2><p>'+L('«Passei doze anos a ouvir o apito. Hoje quero ouvir é a chegada.»','“I spent twelve years hearing the whistle. Today I want to hear the arrival.”')+'</p>'+endBtn41('return',L('Devolver a mala','Return the case'),true)
 return '<h2>05h18</h2><p>'+L('O ponteiro avançou. Como queres recordar esta viagem?','The clock moved on. How will you remember this trip?')+'</p>'+
  endBtn41('together',L('Entrar na fotografia','Join the photograph'))+endBtn41('behind',L('Ficar atrás da câmara','Take the photograph'))+endBtn41('private',L('Guardar sem fotografia','Keep it private'))
}
function epilogue41(){
 const g=game
 return logCard40('Tete · 05h18',result40())+serviceLink41()+
 endBtn41('home',g.home40<0?L('Escolher onde viver','Choose where to live'):L('Residência · ','Home · ')+region(g.home40))+
 endBtn41('credits',L('Ver créditos','View credits'))+btn('play',L('Continuar a explorar','Keep exploring'),'full gold')
}
function servicePage41(){
 const g=game,v=g.vote39,p=plans41()[v-1],fee=v===1||v===3&&g.used41!==Math.floor(g.seconds/1440)?0:5
 return panel(p[0],logCard40(p[1]+' · '+p[2],p[5])+
 '<h2>'+p[3]+' · '+p[7]+'</h2><p>'+L('Por lote','Per load')+' · '+fare41(v)+' MT − '+fee+' MT = <b>'+(fare41(v)-fee)+' MT</b><br>'+
 L('Entregas concluídas','Completed deliveries')+' · '+g.loads41+'</p>'+
 (g.reports<32?'<p>'+L('Disponível depois da última viagem.','Available after the final journey.')+'</p>':
 g.order41?endBtn41('open',L('Retomar entrega','Resume delivery'),true):
 endBtn41('work',L('Partir às ','Depart at ')+p[2]+' → '+region(v===3?8:p[4]),true))+closeCard())
}
function endPage41(next){
 const g=game,B=endBtn41
 if(g.reports<30)return ''
 if(next==='trial41')return trialPage41()
 if(next==='check41')return panel(title39(),logCard40(plans41()[g.draft39-1][0],pledges41().join('<br>'))+
 '<p>'+L('O voto fica definitivo nesta partida.','This vote is final for this save.')+'</p>'+
 B('ratify',L('Ratificar o acordo','Ratify agreement'),true)+B('open',L('Voltar à proposta','Review proposal')))
 if(next==='ratified41')return panel(title39(),'<p>'+result39()+'</p>'+endLink41()+serviceLink41()+closeCard())
 if(next==='service41')return servicePage41()
 if(next==='home41')return panel(L('Onde queres viver?','Where will you live?'),'<p>'+L('Viaja para a tua nova base. Podes mudar de novo no diário.','Travel to your new base. Change it again from your journal.')+'</p><div class="routes">'+
 Array.from({length:24},(_,i)=>btn('end-home'+i,(i===g.home40?'◆ ':'')+region(i))).join('')+'</div>'+closeCard())
 if(next==='credits41')return panel('EKUMI · '+title40(),'<h2>Daniel Marcos · DanielPro</h2><p>'+L('Criação e desenvolvimento','Design and development')+'</p><p>♫ Maré da Ilha · EKUMI<br>Three.js · MIT<br>Fantozzi · CC0</p><p>'+L('Obrigado por guardares o último lugar.','Thank you for keeping the last seat free.')+'</p>'+B('open',L('Continuar','Continue'),true))
 if(next!=='end41')return ''
 if(g.memory40&&!g.order41)return (g.memory40===3?'':riverStyle41())+panel('EKUMI · '+L('Fim','The end'),epilogue41(),g.memory40===3?'center':'interview40')
 const [m,a,i,desc]=endGoal41(g),here=endHere41(),film=here&&m===40&&a===13
 const title=m===39?'M39 · '+title39():m===40?'M40 · '+title40():plans41()[g.vote39-1][7]
 const body=!here?'<p>'+desc+'</p>'+B('go',g.area===a?L('Marcar no mapa','Mark on map'):L('Viajar para ','Travel to ')+region(a),true):
 m===39?hearing41():m===40?travelPage41():B('deliver',desc,true)
 return (film?riverStyle41():'')+panel(title,body+(g.order41?serviceLink41():'')+
 row(closeCard(),here&&i===5?B('ferry',L('Transportes','Transport')):''),film?'interview40':'center')
}
function endAction41(a){
 const g=game,v=g.vote39
 if(g.reports<30)return
 const [m,area,i]=endGoal41(g)
 if(a==='open')return show('end41')
 if(a==='service'&&v)return show('service41')
 if(m===41){
  if(a==='credits')return show('credits41')
  if(a==='home')return show('home41')
  if(mode==='home41'&&/^home([0-9]|1[0-9]|2[0-3])$/.test(a)){
   g.home40=Number(a.slice(4))
   return g.area===g.home40?keep():travel(g.home40)
  }
  if(mode==='service41'&&a==='work'&&!g.order41&&g.loads41<100000){
   g.order41=1;g.tracking=g.roam=false;g.dayMinute=[0,345,1380,435][v]
   setDistrictLight()
   const dest=endGoal41(g)[1]
   return dest===g.area?keep():travel(dest)
  }
 }
 if(a==='go'&&mode==='end41'&&(m<41||g.order41)){
  g.tracking=g.roam=false
  if(area!==g.area)return travel(area)
  waypoint=i;show('play');return
 }
 if(!endHere41())return
 if(a==='ferry'&&i===5)return show('ferry')
 if(m===39&&mode==='trial41'&&a==='tick'){
  if(hour41<2){hour41++;return show('trial41')}
  g.seen39|=1<<trial41;return keep('end41')
 }
 if(m===39&&mode==='check41'&&a==='ratify'&&g.draft39&&g.terms39===7){
  g.vote39=g.draft39;g.reports=31;return keep('ratified41')
 }
 if(mode!=='end41')return
 if(m===39){
  if(g.stage39<3){
   if(a!==['ledger','clear','prove'][g.stage39])return note([
    L('Confere a hora da desistência.','Check the cancellation time.'),
    L('As famílias não devem essa viagem.','The families do not owe that fare.'),
    L('O regresso tem de continuar gratuito.','The return seat must remain free.')][g.stage39])
   g.stage39++;return keep('end41')
  }
  if(!g.draft39){
   if(/^try[012]$/.test(a)){trial41=Number(a[3]);hour41=0;return show('trial41')}
   if(g.seen39===7&&/^pick[012]$/.test(a)){g.draft39=1+Number(a[4]);return keep('end41')}
   return
  }
  if(/^term[012]$/.test(a)){g.terms39^=1<<Number(a[4]);return keep('end41')}
  if(a==='change'){g.draft39=g.terms39=0;return keep('end41')}
  if(a==='save')return keep()
  if(a==='check'&&g.terms39===7)return show('check41')
  return
 }
 if(m===40){
  if(i===5){
   if(!g.trip40&&['direct','stages'].includes(a))g.trip40=a==='direct'?1:2
   else if(!g.trip40||a!=='next')return
   return travel(path41(g.trip40)[++g.leg40])
  }
  if(!g.arrival40){
   if(a!=='stamp')return
   g.arrival40=true;g.dayMinute=317;setDistrictLight();return keep('end41')
  }
  if(!g.case40){
   if(a!=='return')return
   g.case40=true;g.dayMinute=318;setDistrictLight();handover41=performance.now()*.001
   tone(394,.46,.07);tone(592,.52,.06,.38);tone(790,1,.05,.76)
   return keep('end41')
  }
  const choice=['together','behind','private'].indexOf(a)
  if(choice<0)return
  g.memory40=choice+1;g.reports=32;g.tracking=g.roam=false
  return keep('end41')
 }
 if(a!=='deliver'||!g.order41)return
 if(v===3&&g.order41===1){g.order41=2;return travel(23)}
 const before=pay41(g),day=Math.floor(g.seconds/1440)
 if(v===3&&g.used41!==day){g.used41=day;g.passes41++}
 g.order41=0;g.loads41++
 const net=pay41(g)-before
 g.coins+=net;return keep('service41','+'+net+' MT')
}

// Tete, first light. Reuse the two rigs while the shot is on screen.
let river41=null,handover41=-10
function riverStyle41(){
 return airStyle40()+'<style>@media(max-aspect-ratio:1/1){.dim:has(~.interview40){background:linear-gradient(0deg,#072631aa,transparent 54%)}.panel.interview40{max-height:50dvh}}</style>'
}
function film41(){
 return mode==='end41'&&(game.reports===31&&game.area===13&&endHere41()||
  game.reports===32&&!game.order41&&game.memory40!==3)
}
function bank41(){
 const {root,cam}=smallStage(0xffbf91),ink=0x332938,copper=0xa34c29,blue=0x1172d4
 const guest=avatar({skin:3,hair:3,shirt:1,model:1,outfit:4},'visitor'),player=avatar(game,'visitor')
 for(const p of [player,guest]){root.add(p.root);scene.remove(p.shade);p.shade.geometry.dispose()}
 const sun=new T.Mesh(new T.SphereGeometry(1.22,24,16),new T.MeshBasicMaterial({color:0xfff1c4}))
 sun.position.set(-3.32,3.17,-10);root.add(sun)
 for(let j=-10;j<11;j++)b(j*2,-.85,-14,4,4+1.3*cos(j*1.4),3,0xab6962,0,.46*sin(j))
 b(0,-.38,-6,38,.2,16,0x277e8e)
 for(let j=0;j<68;j++)b(9*cos(27*j),-.272,-1-j*.14,.36+.24*sin(j),.01,.065,j%3?0x70b1ac:0xffb456)
 for(let j=0;j<22;j++)b(-1.6-.12*j+.54*sin(j*4),-.26,-1-.35*j,.81+.36*sin(j),.01,.13,0xffcb70)
 b(0,1.11,-6,34,.13,.64,ink)
 for(let j=-3;j<=3;j++){
  const x=j*5
  b(x,.33,-6,.39,1.51,.6,0x6c4841)
  for(const s of [-1,1]){
   b(x+s*.29,1.94,-6,.11,1.9,.1,copper,0,s*.27)
   for(let n=1;n<5;n++){
    const dx=.55*n
    b(x+s*dx/2,2,-6,.034,Math.hypot(dx,1.61),.05,ink,0,s*Math.atan2(dx,1.61))
   }
  }
 }
 for(let j=-9;j<10;j++)b(j*.38,-.076,.6,.369,.15,3.45,j%2?0x8e4427:0x793a27)
 for(const x of [-1.48,1.48])b(x,.39,-.68,.17,1.05,.19,ink)
 b(0,.69,-.68,6,.075,.08,ink)
 b(0,.33,-.68,6,.036,.045,ink)
 flush(root,mat,false)
 const bag=group(root)
 b(0,0,0,.52,.365,.21,0x863914)
 for(const x of [-.18,.18])b(x,0,0,.04,.38,.22,0xe99239)
 for(const x of [-.07,.07])b(x,.23,0,.03,.11,.031,ink)
 b(0,.29,0,.171,.036,.035,ink)
 b(.105,.213,.085,.043,.23,.04,blue,0,.38)
 b(.163,.196,.069,.043,.21,.04,blue,0,.77)
 flush(bag,mat,false)
 return {root,cam,guest,player,bag}
}
function riverFrame41(t){
 if(!river41)river41=bank41()
 const {root,cam,guest,player,bag}=river41,photo=!!game.memory40,solo=game.memory40===2
 const k=photo?1:game.case40?Math.min(1,Math.max(0,(t-handover41)*.87)):0
 player.root.visible=!solo
 const time=photo?1:t
 for(const p of [guest,player]){
  const side=p===guest?1:-1
  p.root.position.x=solo&&side===1?0:side*(photo?.434:.64)
  p.root.rotation.y=-side*(photo?.11:.86)
  p.pose(0,0,0,0,time,7,!photo&&!game.case40&&side===1)
  const arm=side===1?0:1
  p.arms[arm].rotation.x=photo?-.18:-.42-.28*sin(k*pi)
  p.elbows[arm].rotation.x=photo?-.07:-.39
 }
 bag.position.set(photo?(solo?-.32:.12):-.19+.38*k,photo?.37:.54+.08*sin(k*pi),photo?.31:.52)
 cam.aspect=camera.aspect
 const narrow=cam.aspect<=1
 cam.position.set(0,1.31,narrow?6.28:Math.max(3.45,5/cam.aspect,1.75*cam.aspect))
 cam.lookAt(0,1.14,0)
 if(narrow)cam.rotateX(-.212)
 else cam.rotateY(-Math.atan(.237*cam.aspect))
 cam.updateProjectionMatrix()
 renderer.render(root,cam)
}

                                                              
                                                                                                                                                                                                                                                                                                                                                                                                     
const fresh=()     =>({...extraState(),...storyState(),...northDefaults(),...lifeDefaults(),...dailyDefaults(),version:1,model:0,skin:2,hair:0,shirt:0,coins:500,cargo:false,jobs:0,bought:false,blue:false,parts:0,turn:0,hx:0,hz:-23,entered:false,x:62,z:15.6,yaw:0,seconds:0,updated:0})
function valid(g     ){
 // Old saves can be in transit with both baskets already loaded.
 if(!g||typeof g!=='object'||Array.isArray(g))return false
 for(const [k,v] of Object.entries(extraState()))if(g[k]===undefined)g[k]=v
 if(![g.postcards,g.exhibitA,g.exhibitB].every(n=>Number.isInteger(n)&&n>=0&&n<=16777215)||(g.postcards&~(g.exhibitA&g.exhibitB)))return false
 const fromIsland=g.area===undefined
 for(const [k,v] of Object.entries(northDefaults()))if(g[k]===undefined)g[k]=k==='legacy'?fromIsland||(!g.trust&&g.area!==2):v
 for(const [k,v] of Object.entries(lifeDefaults()))if(g[k]===undefined)g[k]=v
 for(const [k,v] of Object.entries(dailyDefaults()))if(g[k]===undefined)g[k]=v
 if(!valid60(g)||!booksValid65(g)||!validKeys75(g)||!dailyValid(g)||!lifeValid(g)||!Number.isInteger(g.tete)||g.tete<0||g.tete>255)return false
 if(!Number.isInteger(g.notes)||g.notes<0||g.notes>4294967295||!Number.isInteger(g.reports)||g.reports<0||g.reports>32||g.reports&&!g.broadcast)return false
 if(!Number.isInteger(g.chimoio)||g.chimoio<0||g.chimoio>15||![0,1,2].includes(g.record)||(g.reports>=11)!==!!g.record||typeof g.dusk!=='boolean')return false
 if(!Number.isInteger(g.dondo)||g.dondo<0||g.dondo>15||![0,1,2].includes(g.invite)||(g.reports>=12)!==!!g.invite||!validBeira(g)||!validWindows(g)||!validLagoon(g)||!validPier(g)||!validMaxixe(g)||!validXai(g)||!validCk(g)||!validMt(g)||!validMp(g)||!homeValid(g)||!hall33Valid(g)||!radio34Valid(g)||!pier35Valid(g)||!mail36Valid(g)||!last40Valid(g)||!endValid41(g))return false
 if(typeof g.jersey!=='boolean'||(g.jersey&&!(g.errands&2048))||!Number.isInteger(g.best)||g.best<0||g.best>5)return false
 for(let j=0;j<g.reports;j++)if(marks(g,j+5)!==(j===19?31:15))return false
 if(fromIsland)Object.assign(g,storyState(),{area:g.x< -25?1:0,stall:!!g.jobs,met:!!(g.jobs||g.cargo||g.request)})
 // Retire accidental duplicate jobs without touching earned balances, houses or blocks.
 if(g.jobs>0){g.request=false;g.cargo=false;g.harvest=0;g.met=g.stall=true}
 if(g.cargo){g.request=false;g.harvest=0}
 if(!g.request&&g.harvest!==0||g.answer&&!g.jobs)return false
 if(!Array.isArray(g.blocks)||g.blocks.length>1000||!g.blocks.every(goodBlock))return false
 if(new Set(g.blocks.map(p=>p[0]+','+p[1]+','+p[2])).size!==g.blocks.length)return false
 if(![g.request,g.first,g.roam].every(v=>typeof v==='boolean'))return false
 if(!Number.isInteger(g.harvest)||g.harvest<0||g.harvest>2)return false
 for(const v of [g.catchCount,g.beach])if(!Number.isSafeInteger(v)||v<0||v>1000000)return false
 if(!g||typeof g!=='object')return false
 for(const [k,v] of Object.entries(fresh()))if(typeof g[k]!==typeof v||typeof v==='number'&&!Number.isFinite(g[k]))return false
 let inside=(v,n)=>Number.isInteger(v)&&v>=0&&v<n
 return Number.isInteger(g.hx)&&Number.isInteger(g.hz)&&g.version===1&&inside(g.skin,6)&&inside(g.hair,4)&&inside(g.shirt,4)&&inside(g.model,2)&&inside(g.turn,4)&&inside(g.parts,7)&&inside(g.jobs,1000000)&&g.coins===500+withdrawn65(g)+revenue60(g)+lifeMoney(g)-g.spent+g.jobs*150+g.catchCount*60+g.beach*25-Number(g.bought&&!g.crafted)*600+Number(g.beds===2)*45&&g.coins>=0&&(g.bought||!g.parts)&&(!g.entered||g.parts===6)&&Math.abs(g.hx)<=1&&Math.abs(g.hz+23)<=1&&storyValid(g)&&g.z<=(g.area>=5?105:30)&&g.z>=-106&&g.seconds>=0&&g.updated>=0&&g.updated<9e13
}
let game=fresh(),slot=1,slots=[null,null,null,null],mode='boot',returnMode='title',db,localFallback=false,saveQueue=Promise.resolve(),errorSave=false
const native=window.__TAURI__?.core?.invoke
let en=false,quality=1,sound=true,peace44=false,meter44=false,steady45=false,read45=false,lookRate45=1
try{let prefs=JSON.parse(localStorage.getItem('ekumi.options')||'{}');en=!!prefs.en;steady45=!!prefs.steady45;read45=!!prefs.read45;lookRate45=[.6,1,1.45].includes(prefs.lookRate45)?prefs.lookRate45:1;peace44=!!prefs.peace44;meter44=!!prefs.meter44;sound=prefs.sound!==false;quality=[0,1,2].includes(prefs.quality)?prefs.quality:1}catch{}
const L=(pt       ,english       )=>en?english:pt
function prefs(){if(album49)return;try{localStorage.setItem('ekumi.options',JSON.stringify({en,quality,sound,peace44,meter44,steady45,read45,lookRate45}))}catch{}document.documentElement.lang=en?'en':'pt-MZ'}
function requestValue(request){return new Promise((res,rej)=>{request.onsuccess=()=>res(request.result);request.onerror=()=>rej(request.error)})}
// One recovery copy per browser slot. A read error is not an empty save.
// IndexedDB commits both versions together and detects stale tabs.
const records44=Array.from({length:4},()=>({raw:null,previous:null,locked:false,dirty:false,reason:''}))
let importing44=false,pending44=0
function parse44(data){
 if(typeof data!=='string'||data.length>65536)return null
 try{
  const raw=JSON.parse(data.replace(/^\uFEFF/,''))
  if(!valid(raw))return null
  const copy=fresh()
  for(const key of Object.keys(copy))copy[key]=raw[key]
  return copy
 }catch{return null}
}
function updateErrors44(){
 errorSave=records44.some(r=>r.locked||r.dirty)
}
function slotKey44(i){return 'previous.'+i}
function read44(i,previous=false){
 const key=previous?slotKey44(i):i
 if(native)return previous?null:native('read_slot',{slot:i})
 if(localFallback)return localStorage.getItem('ekumi.'+key)
 return requestValue(db.transaction('saves').objectStore('saves').get(key))
}
async function readRecord44(i){
 const r=records44[i]
 try{
  r.raw=(await read44(i))??null
  slots[i]=parse44(r.raw)
  r.locked=r.raw!==null&&!slots[i]
  r.reason=r.locked?'invalid':''
 }catch{r.locked=true;r.reason='read'}
 if(!native)try{
  const data=await read44(i,true)
  r.previous=parse44(data)
  // A temporary IndexedDB outage may have left an earlier local save.
  if(!localFallback&&r.raw===null&&!r.previous){
   r.previous=parse44(localStorage.getItem('ekumi.'+i))
  }
  if(!slots[i]&&r.previous){r.locked=true;if(!r.reason)r.reason='backup'}
 }catch{}
}
const album49=typeof location!=='undefined'&&location.pathname?.endsWith('/fotos.html')&&document.getElementById('status49')?.id==='status49'
async function load(){
 if(album49)return
 if(!native)try{
  const req=indexedDB.open('ekumi',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('saves')
  db=await requestValue(req)
  db.onversionchange=()=>db.close()
 }catch{localFallback=true}
 await Promise.all([1,2,3].map(readRecord44))
 updateErrors44()
}
function stale44(){
 const e=new Error('save changed');e.stale44=true;return e
}
function commit44(i,data,old,backup){
 if(native)return native('write_slot',{slot:i,data})
 if(localFallback){
  if(localStorage.getItem('ekumi.'+i)!==old)throw stale44()
  if(backup)localStorage.setItem('ekumi.'+slotKey44(i),old)
  return localStorage.setItem('ekumi.'+i,data)
 }
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('saves','readwrite'),store=tx.objectStore('saves')
  let failure
  tx.oncomplete=()=>resolve(true)
  tx.onabort=()=>reject(failure||tx.error)
  tx.onerror=()=>reject(failure||tx.error)
  const read=store.get(i)
  read.onsuccess=()=>{
   try{
    if((read.result??null)!==old)throw stale44()
    if(backup)store.put(old,slotKey44(i))
    store.put(data,i)
   }catch(e){failure=e;tx.abort()}
  }
 })
}
async function write(i,s,replace=false){
 const r=records44[i]
 if(r.reason==='read'||r.locked&&!replace)throw Error('locked')
 const data=JSON.stringify(s)
 if(data.length>65536)throw Error('size')
 const prior=r.raw===null?null:parse44(r.raw)
 // Pausing and losing focus in the same instant should not evict the backup.
 const backup=!!prior&&JSON.stringify({...prior,updated:s.updated})!==data
 await commit44(i,data,r.raw,backup)
 if(backup)r.previous=prior
 r.raw=data;r.locked=false;r.reason='';r.dirty=false
 updateErrors44()
}
function failed44(i,e){
 const r=records44[i]
 r.dirty=true;r.reason=e?.stale44?'conflict':'write'
 updateErrors44()
 note(r.reason==='conflict'?L('Outra janela alterou esta partida. Exporta o teu progresso antes de recarregar.','Another tab changed this slot. Export your progress before reloading.'):L('Não foi possível guardar. Exporta a partida antes de sair.','Save failed. Export before leaving.'))
}
function save(manual=false){
 if(album49){slots[slot]=structuredClone(game);return saveQueue}
 const i=slot,r=records44[i]
 if(!r||r.locked||importing44)return saveQueue
 const s=structuredClone(game)
 s.updated=Date.now()
 if(!valid(s)){
  r.dirty=true;r.reason='invalidState';updateErrors44()
  note(L('Estado inconsistente. A última gravação foi preservada.','Inconsistent state. Your last save was preserved.'))
  return saveQueue
 }
 game.updated=s.updated;slots[i]=s
 pending44++
 saveQueue=saveQueue.then(()=>write(i,s)).then(()=>{
  if(manual)note(L('Partida guardada','Game saved'))
 }).catch(e=>failed44(i,e)).finally(()=>{pending44--})
 return saveQueue
}
const by=id=>document.getElementById(id),ui=by('ui')
let noteTimer
function note(msg){by('note').textContent=msg;by('note').className='show';clearTimeout(noteTimer);noteTimer=setTimeout(()=>by('note').className='',2800)}
const inland=()=>game.area===1
function locationIndex(){return game.tracking?sideGoal():goalIndex()}
function door(s=game){return [s.hx+sin(s.turn*pi/2)*2.59,s.hz+cos(s.turn*pi/2)*2.59]}
function orchard(){return !game.request||game.harvest===0?[-48,1]:game.harvest===1?[-60,-4]:[-68,7]}
function locations(){return stopsAndShops().concat([hallPoint(game.area)],game.area===23?mpExtras:game.area===22?mtExtras:game.area===21?ckExtras:game.area===20?xaiExtras:game.area===19?maxixeExtras:game.area===18?[[8,84],[-9,94]]:game.area===17?lagoonExtras():game.area===16?[[9,77.3],[13.55,91.6]]:[])}
function stopsAndShops(){if(town())return stops().concat([districtCentre()]);return inland()?[orchard(),[-68,22],[-57,23],[-49,14],[-43,-5],[-35,20]]:[[-2.51,16.55],[2.15,5.33],[2.1,-8.21],game.parts===6?door():[0,-23],[1,-43],[0,25]]}
function label(i){if(i===hallIndex())return hallName();if(town())return stopName(i);return (inland()?[game.request&&game.harvest?L('Mangueira','Mango tree'):L('Pomar','Orchard'),L('Lagoa','Lagoon'),L('Banca','Stall'),L('Estaleiro','Yard'),L('Miradouro','Viewpoint'),L('Barco','Boat')]:['Amina',L('Mercado','Market'),L('Oficina','Workshop'),L('Talhão','Plot'),L('Fortaleza','Fortress'),L('Barco','Boat')])[i]}
function dist(i){let [x,z]=locations()[i];return Math.hypot(game.x-x,game.z-z)}
function nearest(){
 if(town())return locations().findIndex((_,i)=>dist(i)<(i===5?3.1:2.3))
 if(salvageNear())return 8
 if(dist(6)<1.95)return 6
 return locations().findIndex((_,i)=>dist(i)<(inland()?[3,3,3,3,3,3.5]:[3.4,3.5,3.5,game.parts===6?2:6.3,3.7,3.6])[i])
}
function free(x,z){
 if(streetBlocked(x,z))return false
 if(seaAt(game.area,x,z))return !riding&&!building
 if(town())return townFree(x,z)
 if(!(x>=-71&&x<=-39.45&&z>=-8.4&&z<=28.4||x>=-39.6&&x<=-33.5&&z>=18&&z<=22||z<=18.92&&z>=-38.9&&x>=-7.27&&x<=13||z>18.9&&z<26.42&&Math.abs(x)<2.08||z<=-38.4&&z>=-50.1&&x>=-6.09&&x<=10))return false
 if(game.parts&&Math.abs(x-game.hx)<2.28&&Math.abs(z-game.hz)<2.28)return false
 if(occupied(x,z))return false
 return !blockers.some(r=>Math.abs(x-r.x)<r.w/2+.29&&Math.abs(z-r.z)<r.d/2+.29)
}
function recover(){if(!free(game.x,game.z)){if(town())return townSpawn();game.x=inland()?-36:0;game.z=inland()?20:22;game.yaw=inland()?-pi/2:0}}
function targetText(){return waypoint>=0?L('Segue a linha amarela. Toca para rever a missão.','Follow the yellow line. Tap to review your mission.'):game.tracking?sideText():taskText()}
function actionText(i){
 if(endHere41())return game.reports===30?'M39 · '+title39():game.reports===31?'M40 · '+title40():endGoal41(game)[3]
 if((game.reports===28||game.reports===29)&&routeHere40())return game.reports===28?'M37 · '+title37():'M38 · '+title38();if(game.reports===27&&game.area===1&&i===0)return L('Safina · Cartas','Safina · Letters');if(game.area===5&&i===1&&submerged)return L("Fotografar","Take photo");if(town())return label(i);if(i===6)return hallName();if(i===8)return L('Recolher madeira','Collect timber');if(i===5||inland())return label(i);return [game.cargo?L('Amina · Encomenda','Amina · Delivery'):'Amina',game.cargo?L('Entregar à Celina','Deliver to Celina'):'Celina',label(2),game.parts===6?L('Entrar em casa','Enter home'):L('Construir','Build'),L('Miradouro','Lookout')][i]}
function exportSlot(i,data=JSON.stringify(slots[i])){
 if(native)return native('export_save',{data}).then(name=>note('Downloads / '+name)).catch(()=>note(L('Falha ao exportar','Export failed')))
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type:'application/json'}))
 a.href=url;a.download='EKUMI-'+i+'-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
}
function lastSlot44(){
 return [1,2,3].filter(i=>slots[i]&&!records44[i].locked).sort((a,b)=>slots[b].updated-slots[a].updated)[0]
}
function slotDetail44(v){
 return region(v.area)+' · '+v.coins+' MT <small>'+Math.floor(v.seconds/60)+' min · '+new Date(v.updated).toLocaleString(en?'en-GB':'pt-PT')+'</small>'
}
function listSlots44(){
 return panel(L('Partidas','Saved games'),[1,2,3].map(i=>{
  const v=slots[i],r=records44[i]
  const warning=r.reason==='read'?L('Leitura indisponível. Espaço protegido.','Read failed. Slot protected.'):
   r.reason==='conflict'?L('Alterada noutra janela. Exporta antes de recarregar.','Changed in another tab. Export before reloading.'):
   r.locked?L('Espaço protegido','Protected slot'):r.dirty?L('Gravação por confirmar','Save not confirmed'):''
  const info=v?slotDetail44(v):r.locked?'':L('Livre','Empty')
  return '<div class="slot"><div>0'+i+' · '+info+(warning?'<small style="color:#ffd071">'+warning+'</small>':'')+'</div><div class="bar" style="flex-wrap:wrap">'+
   (v?btn('resume'+i,L('Jogar','Play'),'gold')+btn('export'+i,L('Exportar','Export')):'')+
   (r.locked||r.dirty?'':btn((v?'replace':'fresh')+i,L('Novo','New'),v?'':'gold'))+
   (r.reason==='invalid'?btn('raw'+i,L('Exportar original','Export original')):'')+
   (r.reason==='read'?btn('retry'+i,L('Tentar de novo','Retry')):r.dirty?'':btn('import'+i,L('Importar','Import')))+
   (r.previous&&r.reason!=='read'&&!r.dirty?btn('prior'+i,L('Cópia anterior','Previous save')):'')+
   '</div></div>'
 }).join('')+'<p class="mini">'+L('As partidas ficam neste dispositivo. Exporta uma cópia antes de mudares de dispositivo ou limpares os dados.','Saves are local. Export a copy before switching devices or clearing data.')+'</p>'+back())
}
let restoreSlot44=0
function previousPage44(){
 const i=restoreSlot44,v=records44[i]?.previous
 if(!v)return listSlots44()
 return panel(L('Cópia anterior','Previous save')+' · 0'+i,'<p>'+slotDetail44(v)+'</p><p>'+
  L('Podes exportar esta cópia ou repô-la neste espaço. A reposição substitui a partida actual.','Export this copy or restore it to this slot. Restoring replaces the current save.')+
  '</p>'+btn('backup'+i,L('Exportar cópia','Export backup'),'full')+
  btn('restore'+i,L('Repor cópia','Restore backup'),'full gold')+btn('slots',L('Voltar','Back'),'full'))
}
async function replace44(i,copy,restore=false){
 const r=records44[i]
 if(!r||!copy||!valid(copy)||r.reason==='read'||r.dirty)return false
 if((restore||slots[i]||r.locked)&&!confirm(L('Substituir a partida do espaço ','Replace the save in slot ')+i+'?'))return false
 copy.updated=Date.now()
 try{
  await saveQueue
  if(r.dirty||!(restore?mode==='previous44':mode==='slots'))return false
  await write(i,copy,true)
 }catch(e){
  note(e?.stale44?L('O espaço mudou noutra janela. Recarrega antes de continuar.','Slot changed in another tab. Reload before continuing.'):L('Falha ao gravar. A partida actual foi mantida.','Write failed. The current save was kept.'))
  return false
 }
 slots[i]=copy;show('slots')
 note(restore?L('Cópia reposta','Backup restored'):L('Partida importada','Game imported'))
 return true
}
async function slotAction44(cmd,i){
 if(importing44||!records44[i]||!i)return
 const r=records44[i]
 if(mode==='previous44'&&i===restoreSlot44&&r.previous){
  if(cmd==='backup')return exportSlot(i,JSON.stringify(r.previous))
  if(cmd==='restore'){
   importing44=true
   try{await replace44(i,structuredClone(r.previous),true)}finally{importing44=false}
  }
  return
 }
 if(mode!=='slots')return
 if(cmd==='prior'&&r.previous){restoreSlot44=i;return show('previous44')}
 if(cmd==='raw'&&r.reason==='invalid')return exportSlot(i,r.raw)
 if(cmd==='retry'&&r.reason==='read'){
  importing44=true
  try{await readRecord44(i);updateErrors44();show('slots')}finally{importing44=false}
 }
}
let importSlot=0
by('importer').onchange=async e=>{
 const file=e.target.files[0],i=importSlot;e.target.value='';importSlot=0
 if(!file||!i||mode!=='slots'||importing44)return
 importing44=true
 try{
  if(file.size>65536)throw Error()
  const copy=parse44(await file.text())
  if(!copy)throw Error()
  if(mode==='slots')await replace44(i,copy)
 }catch{note(L('Ficheiro inválido. A partida actual foi mantida.','Invalid file. Your existing save was kept.'))}
 finally{importing44=false}
}

// "Maré da Ilha" • original EKUMI score in D, 96 bpm.
// A 32-bar arrangement in two choruses. 16 pulses per bar, slightly laid back.
function renderMusic(){
 const sr=24000,beat=60/96,length=32*4*beat*sr,L=new Float32Array(length),R=new Float32Array(length),wave=Math.sin,pi2=2*Math.PI
 let rng=805
 const noise=()=>{rng=(rng*16807)%2147483647;return rng/1073741824-1}
 const cache=new Map()
 function sample(kind,m){
  const id=kind+':'+m
  if(cache.has(id))return cache.get(id)
  const freq=440*2**((m-69)/12),len={wood:1.18,bass:.72,string:1.42,bell:2.12,shaker:.104,bongo:.35,kick:.4,stick:.102}[kind]
  let a=new Float32Array(Math.ceil(len*sr)),prev=0,brown=0
  for(let j=0;j<a.length;j++){
   let t=j/sr,x=pi2*freq*t,q=noise(),brite=q-prev,att=1-Math.exp(-t*520),d=k=>Math.exp(-k*t),y=0
   prev=q;brown+=.31*(q-brown)
   if(kind==='wood')y=att*(wave(x+.09*d(90))*d(5.6)+.32*wave(3.91*x)*d(19)+.155*wave(8.14*x)*d(37)+.27*brown*d(210))
   if(kind==='string')y=(1-d(290))*((.69*wave(x+.03*wave(28*t))+.26*wave(1.0017*x))*d(4)+.4*wave(2.001*x)*d(7)+.24*wave(3.004*x)*d(10)+.13*wave(5*x)*d(18)+.36*brown*d(152))
   if(kind==='bell')y=(1-d(90))*(wave(x+.041*wave(26*t))*d(2.54)+.26*wave(2.007*x)*d(4)+.12*wave(4.13*x)*d(7))
   if(kind==='bass')y=(1-d(130))*(wave(x)*d(3.7)+.47*wave(2*x)*d(5.8)+.21*wave(3*x)*d(8)+.22*brown*d(60))
   if(kind==='bongo')y=att*(wave(x+1.5*(1-d(42)))+.28*wave(x*1.6)+brown*d(108))*d(18)
   if(kind==='shaker')y=brite*(1-d(330))*d(53)*(.79+.21*wave(532*t))
   if(kind==='stick')y=(wave(x)*.73+.54*wave(2.12*x)+.31*q)*d(74)
   if(kind==='kick')y=att*(wave(326*t+8*(1-d(38)))+.46*brown*d(144))*d(13)
   a[j]=y*Math.min(1,(a.length-j)/380)
  }
  cache.set(id,a);return a
 }
 function hit(bar,n,kind,m,vol,pan=.5){
  let a=sample(kind,m),offset=Math.floor((bar*beat*4+n*beat/4+(n%2?.012:0)+.005*noise())*sr)+length
  let g=vol*(1+.06*noise()),left=g*Math.sqrt(1-pan),right=g*Math.sqrt(pan)
  for(let j=0;j<a.length;j++){let k=(offset+j)%length;L[k]+=a[j]*left;R[k]+=a[j]*right}
 }
 const chords=[
 [38,57,61,64,66],[33,57,59,61,64],[35,54,57,62,66],[31,55,59,62,66],
 [38,54,57,62,64],[40,55,59,62,64],[31,55,59,62,66],[33,55,59,61,64],
 [35,54,57,62,66],[42,54,57,61,64],[31,55,59,62,66],[38,54,57,62,64],
 [40,55,59,62,66],[31,55,59,62,66],[33,52,57,61,64],[38,54,57,62,66]]
 // Interlocking replies between two registers, with rests for dialogue.
 const lead=[
 [[0,74],[3,78],[6,81],[10,78],[14,76]],[[2,73],[6,71],[10,69]],
 [[0,71],[4,74],[7,78],[10,76],[12,74]],[[3,71],[6,69],[9,67]],
 [[0,69],[3,74],[6,76],[8,78],[14,74]],[[2,71],[4,69],[7,67],[12,71]],
 [[0,67],[6,71],[10,74],[12,78]],[[2,76],[7,73],[11,69],[15,73]],
 [[0,74],[6,78],[9,81],[11,83]],[[4,81],[7,76],[10,73]],
 [[0,71],[3,74],[6,79],[10,78],[14,76]],[[2,74],[6,69]],
 [[1,67],[4,71],[8,74],[12,76]],[[3,79],[7,78],[10,74]],
 [[0,76],[3,73],[6,69],[9,71],[12,73]],[[0,74],[7,69],[10,66]]]
 for(let bar=0;bar<32;bar++){
  const k=bar%16,c=chords[k],second=bar>=16,quiet=(bar>=16&&bar<20)||bar===31
  for(let [t,idx] of [[0,1],[3,3],[6,2],[9,4],[12,3],[14,2]])hit(bar,t,'string',c[idx],t===0?.104:.079,.22)
  if(bar%4!==3)for(let j=0;j<3;j++)hit(bar,10+j*.14,'string',c[2+j],.039,.79)
  if(!quiet&&bar>1){
   hit(bar,0,'bass',c[0],.229,.5);hit(bar,6,'bass',c[0]+7,.138)
   hit(bar,10,'bass',c[0]+12,.14);if(k%2===1)hit(bar,14,'bass',chords[(k+1)%16][0]+7,.105)
   for(let n of [0,10])hit(bar,n,'kick',0,.17)
   for(let n of [3,6,12,15])if(n!==15||bar%2)hit(bar,n,'bongo',n===6?50:57,n===12?.098:.064,.69)
   for(let n of [4,12])hit(bar,n,'stick',82,.063,.36)
   if(k%4===3)for(let n of [13,14,15])hit(bar,n,'bongo',n===15?48:54,.076,.4)
  }else {hit(bar,0,'bass',c[0],.146)}
  if(bar>0&&!quiet)for(let n=0;n<16;n++)hit(bar,n,'shaker',0,[.032,.011,.054,.017][n%4],n%4===2?.67:.37)
  for(let [pos,n] of lead[k])if(!second||k<12||pos!==3){
   hit(bar,pos,second?'string':'wood',n,.152,.55)
   if(second&&pos%3===0)hit(bar,pos+.12,'bell',n+12,.043,.35)
  }
  if(bar%2&&bar<31)for(let [t,j] of [[9,3],[12,2],[14,1]])hit(bar,t,'wood',c[j]+(second?12:0),.078,.77)
 }
 for(let [sec,g] of [[.083,.106],[.147,.075],[beat*.75,.108],[beat*1.5,.044]]){
  const off=Math.round(sec*sr)
  for(let j=0;j<length;j++){let k=(j+off)%length;R[k]+=g*L[j];L[k]+=g*.88*R[j]}
 }
 for(let j=0;j<length;j++){L[j]=Math.tanh(L[j]*1.32);R[j]=Math.tanh(R[j]*1.32)}
 return {L,R,sr}
}
let ctx,score,water,effects,musicVol=.56,ambientVol=.66,effectsVol=.77,footTimer=0
try{const a=JSON.parse(localStorage.getItem('ekumi.levels')||'null');if(a&&a.length===3&&a.every(n=>n>=0&&n<=1))[musicVol,ambientVol,effectsVol]=a}catch{}
// Build the score and all long buffers off the animation thread when possible.
// Only float arrays cross the worker boundary. No external audio is fetched.
function renderLayers47(){
 const sr=24000,sea=[new Float32Array(sr*18),new Float32Array(sr*18)]
 const rain=[new Float32Array(sr*5),new Float32Array(sr*5)]
 let seed=473
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 for(let side=0;side<2;side++){
  const a=sea[side],len=a.length
  let low=0,deep=0
  for(let i=0;i<len;i++){
   const t=i/len*2*Math.PI,w=Math.pow(.5+.5*Math.sin(t*3+side*.4+.56*Math.sin(t*2)),3),n=rnd()*2-1
   low+=.075*(n-low);deep+=.008*(low-deep)
   a[i]=((low-deep)*(.059+.164*w)+deep*.36+n*.01*w)*Math.min(1,i/6000,(len-i)/6000)
  }
  const r=rain[side]
  let air=0,rumble=0
  for(let i=0;i<r.length;i++){
   const n=rnd()*2-1
   air+=.49*(n-air);rumble+=.026*(air-rumble)
   r[i]=(.102*air+.062*rumble+.019*n)*Math.min(1,i/320,(r.length-i)/320)
  }
  // Scattered drops on sheet metal.
  for(let j=0;j<117;j++){
   const start=Math.floor(rnd()*(r.length-1320)),pitch=.19+rnd()*.41,amp=.034+rnd()*.043
   for(let k=0;k<1280;k++)r[start+k]+=amp*Math.sin(k*pitch)*Math.exp(-k/176)*Math.min(k/18,1)
  }
 }
 return {sr,sea,rain}
}
function tune47(which){
 const sr=16000,beat=which===1?.5:.4,buf=new Float32Array(sr*beat*16)
 const pattern=which===1?[62,69,73,76,74,69,66,64,62,66,69,71,69,66,64,61]:[57,64,69,72,71,67,64,62,60,67,72,76,74,71,67,64]
 function strike(start,note,level,kind){
  const hz=440*2**((note-69)/12),off=Math.round(sr*start*beat)
  for(let i=0;i<sr*.7;i++){
   const t=i/sr,a=t*hz*2*Math.PI,ring=Math.sin(a)+.29*Math.sin(a*(kind?3.94:2.01))*Math.exp(-t*16)
   buf[(off+i)%buf.length]+=level*ring*Math.min(1,i/95)*Math.exp(-t*(kind?10:6))*Math.min(1,(sr*.7-i)/500)
  }
 }
 for(let i=0;i<16;i++){
  strike(i,pattern[i],.17,which===1)
  if(i%4!==3)strike(i+.55,pattern[(i+3)%16]+(which===1?12:0),.069,true)
  if(i%2===0)strike(i,pattern[i<8?0:8]-12,.13,false)
  strike(i+.5,38,.065,true)
 }
 return buf
}
function prepareAudio47(){
 const install=({sr,sea,rain,crowd,track,tunes})=>{
  const buffer=(rows,rate)=>{
   const b=ctx.createBuffer(rows.length,rows[0].length,rate)
   rows.forEach((v,j)=>b.copyToChannel(v,j));return b
  }
  const loop=(data,out)=>{const src=ctx.createBufferSource();src.buffer=data;src.loop=true;src.connect(out);src.start()}
  loop(buffer(sea,sr),water);loop(buffer(rain,sr),rainEQ47)
  loop(buffer(crowd,16000),voices);loop(buffer([track.L,track.R],track.sr),score)
  songs47=tunes.map(v=>buffer([v],16000))
  setMix()
 }
 function render47(){
  return {...renderLayers47(),crowd:crowd47(),track:renderMusic(),tunes:[tune47(1),tune47(2)]}
 }
 let url,job,done=false
 const finish=()=>{job?.terminate();if(url)URL.revokeObjectURL(url)}
 const fallback=()=>{
  if(done)return
  done=true;finish()
  setTimeout(()=>{if(ctx)install(render47())},180)
 }
 if(typeof Worker!=='function')return fallback()
 try{
  const program=[renderLayers47,crowd47,renderMusic,tune47,render47].map(f=>f.toString()).join('\n')+
   '\nconst a=render47();postMessage(a,[...a.sea,...a.rain,...a.crowd,a.track.L,a.track.R,...a.tunes].map(v=>v.buffer))'
  url=URL.createObjectURL(new Blob([program],{type:'text/javascript'}))
  job=new Worker(url)
  job.onerror=fallback
  job.onmessage=e=>{if(done)return;done=true;finish();install(e.data)}
 }catch{fallback()}
}
let ambience47,rainGain47,rainEQ47,radio47,songs47=[],tuned47=0,playing47=null
function inRoom47(){
 return !!streetRoom&&['arcade','retail','exhibit','postcard','radio47','board47'].includes(mode)
}
function gain47(node,value,fade=.18){
 if(!node||node.mix47===value)return
 node.mix47=value;node.gain.setTargetAtTime(value,ctx.currentTime,fade)
}
function selectSong47(which){
 if(playing47&&playing47.id===which)return
 if(playing47){
  const old=playing47;playing47=null
  gain47(old.amp,0,.024);old.src.stop(ctx.currentTime+.14)
 }
 if(!which||!songs47[which-1])return
 const src=ctx.createBufferSource(),amp=ctx.createGain()
 amp.gain.value=0;src.buffer=songs47[which-1];src.loop=true
 src.connect(amp).connect(radio47)
 src.onended=()=>{src.disconnect();amp.disconnect()}
 src.start();gain47(amp,1,.055);playing47={src,amp,id:which}
}
function shore47(){
 const a=game.area
 if(mode==='sailing'||mode==='passage'||swimming())return .76
 if(a===0||a===1)return .16+.44*clamp((game.z-9)/14,0,1)
 if(a===2)return .09+.37*clamp((game.x-59)/10,0,1)
 if([5,6,16,17,18,19].includes(a))return .07+.56*clamp((88-game.z)/19,0,1)
 return [12,13,20,23].includes(a)?.076:0
}
function streetMix47(){
 if(!ctx||!ambience47)return
 const room=inRoom47(),street=mode==='play',outside=street||mode==='sailing'||mode==='passage'||mode==='ckDrive'
 const night=sky.material.uniforms.night.value,wet=storm38.value
 const enabled=sound&&!document.hidden
 const crowd=room?(shopId===12?.07:[3,4,5].includes(shopId)?.37:.14):street&&!submerged?crowdDistance47():0
 const tune=room&&shopId!==12&&enabled&&musicVol>0?tuned47:0
 selectSong47(tune)
 gain47(water,outside?shore47()*(submerged?.26:1):0,.34)
 gain47(voices,crowd*(1-.65*night)*(1-.35*wet),.28)
 gain47(rainGain47,(outside||room)&&!submerged?wet*(room?.29:.73):0,.22)
 const cutoff=room?1250:8800
 if(rainEQ47.cut47!==cutoff){rainEQ47.cut47=cutoff;rainEQ47.frequency.setTargetAtTime(cutoff,ctx.currentTime,.1)}
 gain47(radio47,tune?musicVol*(.36+.46*clamp(1-Math.hypot(shopX+3.7,shopZ-2.5)/7,0,1)):0,.1)
}
function crowdDistance47(){
 const g=game
 let d=g.area===14?Math.hypot(g.x-5.4,g.z-90):town()?Math.hypot(g.x-centre(g.area)[0],g.z-centre(g.area)[1]):Math.min(Math.hypot(g.x-3,g.z-5),Math.hypot(g.x+57,g.z-23))
 if(town()){const [x,z]=districtCentre();d=Math.min(d,Math.hypot(g.x-x,g.z-z)*.64)}
 for(const p of corners40)if(p.p.root.visible)d=Math.min(d,Math.hypot(g.x-p.x,g.z-p.z)+2.5)
 return .68*clamp(1-d/13,0,1)
}
function setMix(){
 const audible=sound&&!document.hidden
 if(mode!=='play'||!audible){muteStreet();hushRide()}
 if(!audible){stopVoice40();if(typeof stopArchive==='function')stopArchive()}
 if(!ctx)return
 const room=inRoom47(),music=mode==='title'||mode==='create'?.69:room?(shopId!==12&&tuned47?0:.14):mode==='pause'?.09:mode==='play'?.39:.21
 gain47(score,audible?musicVol*music:0,.1)
 gain47(effects,audible?effectsVol:0,.05)
 gain47(ambience47,audible?ambientVol:0,.08)
 streetMix47()
}
function initSound(){
 if(ctx){if(sound&&!document.hidden&&ctx.state==='suspended')ctx.resume().catch(()=>{});return}
 if(!sound)return
 try{
  ctx=new AudioContext();loadFootsteps()
  const gain=(parent=ctx.destination)=>{const g=ctx.createGain();g.gain.value=0;g.connect(parent);return g}
  score=gain();effects=gain();ambience47=gain();radio47=gain()
  voices=gain(ambience47);water=gain(ambience47);rainGain47=gain(ambience47)
  rainEQ47=ctx.createBiquadFilter();rainEQ47.type='lowpass';rainEQ47.connect(rainGain47)
  setMix();prepareAudio47()
 }catch{ctx?.close?.();ctx=null}
}
function noiseHit(dur,level,hz){
 if(!ctx||!effects||!sound)return
 const data=ctx.createBuffer(1,Math.floor(ctx.sampleRate*dur),ctx.sampleRate),p=data.getChannelData(0)
 for(let j=0;j<p.length;j++)p[j]=(Math.random()-.5)*2*Math.pow(1-j/p.length,3)*Math.min(1,j/72)
 let s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain()
 f.type='lowpass';f.frequency.value=hz;g.gain.value=level;s.buffer=data;s.connect(f).connect(g).connect(effects);s.start()
}
function tone(hz,duration,vol,delay=0,bend=1,out=effects){
 if(!ctx||!effects||!sound)return
 let osc=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime+delay
 osc.frequency.setValueAtTime(hz,now);osc.frequency.exponentialRampToValueAtTime(hz*bend,now+duration)
 g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(vol,now+.006);g.gain.exponentialRampToValueAtTime(.0001,now+duration)
 osc.connect(g).connect(out);osc.start(now);osc.stop(now+duration+.02)
}
function chime(success=false){
 initSound()
 if(success)[293.66,440,587.33,739.99].forEach((h,i)=>tone(h,.57,.112,.086*i))
 else {noiseHit(.044,.065,2400);tone(385,.069,.068,0,.6)}
}
// Build short, reusable heel/toe contacts with surface-specific transients.
const footBank=new Map()
function softStep(floor,take){
 const key=floor+take
 if(footBank.has(key))return footBank.get(key)
 const timber=floor==='wood',grit=floor==='sand'
 const sr=24000,clip=ctx.createBuffer(1,sr*.34,sr),data=clip.getChannelData(0)
 const random=()=>Math.random()*2-1
 let low=0,mid=0,bass=0,grain=0,vel=0
 const shift=1+random()*.085,heel=timber?116:grit?82:146,toe=.061+random()*.015
 for(let i=0;i<data.length;i++){
  const t=i/sr,n=random()
  mid+=.48*(n-mid);low+=.12*(mid-low);bass+=.055*(low-bass)
  const u=Math.max(0,t-toe),hit=(1-Math.exp(-840*t))*Math.exp(-(grit?34:55)*t)
  const pad=(1-Math.exp(-200*u))*Math.exp(-(grit?20:38)*u)
  const f=2*pi*heel*shift*(t+.0022*(1-Math.exp(-72*t)))
  const tap=(timber?.36*sin(f)+.185*sin(2.41*f)+.13*sin(f*4.37):.18*sin(f))*(hit+pad*.36)
  if(Math.random()<(grit?.083:.012))vel+=random()
  vel=vel*.64-grain*.34;grain+=vel
  const rub=(grit?.62:.21)*grain*(t/.065)*Math.exp(-17*t)
  const body=(bass*2.35+(low-bass)*1.55)*(hit+pad*.82)
  const scuff=(mid-low)*(grit?.38:timber?.19:.49)*(hit+.62*pad)
  data[i]=Math.tanh(body+scuff+tap+rub)*.66*Math.min(1,(data.length-i)/550)
 }
 footBank.set(key,clip);return clip
}
// Field recordings alternate left and right. Each half-second slot is an isolated footfall.
let recordedFeet=null
async function loadFootsteps(){
 if(!window.ekumiSteps||!ctx)return
 try{
  const bytes=Uint8Array.from(atob(window.ekumiSteps),c=>c.charCodeAt(0))
  const samples=await ctx.decodeAudioData(bytes.buffer)
  if(samples.duration>=5.96){recordedFeet=samples;footBank.clear()}
 }catch{} // Audio can be unavailable on first gesture. Keep the quiet procedural fallback.
}
function footClip(floor,take){
 if(!recordedFeet)return softStep(floor,take)
 const key=floor+take
 if(footBank.has(key))return footBank.get(key)
 const wood=floor==='wood',sand=floor==='sand',sr=recordedFeet.sampleRate
 const half=Math.round(sr*.5),slot=(sand?0:6)+take%6
 const src=recordedFeet.getChannelData(0),offset=slot*half
 const clip=ctx.createBuffer(1,Math.floor(sr*.455),sr),y=clip.getChannelData(0)
 let low=0,body=0
 const k=1-Math.exp(-2*pi*(wood?1350:sand?3900:2950)/sr),lag=Math.round(.011*sr)
 for(let i=0;i<y.length;i++){
  low+=k*((src[offset+i]||0)-low)
  body+=(1-Math.exp(-2*pi*330/sr))*(low-body)
  const echo=wood&&i>=lag?y[i-lag]*.26:0
  y[i]=(low*(wood?.66:.81)+body*(wood?1.14:.41)+echo)*Math.min(1,i/(sr*.005),(y.length-1-i)/(sr*.045))
 }
 footBank.set(key,clip);return clip
}
const previousTake=[-1,-1]
let footSide=0
function stepSound(x,z,landing=false,inside=false){
 if(!ctx||!sound||!effects||document.hidden||!effectsVol||(inside?mode!=='arcade':mode!=='play')||riding)return
 const floor=inside?(shopId===12?'stone':'wood'):surface(x,z),side=footSide
 const take=(previousTake[side]+1+Math.floor(Math.random()*2))%3
 previousTake[side]=take;footSide=1-side
 const src=ctx.createBufferSource(),gain=ctx.createGain()
 src.buffer=footClip(floor,take+side*3)
 src.playbackRate.value=(floor==='wood'?.79:floor==='stone'?.91:.95)+Math.random()*.048+.055*speedBlend
 gain.gain.value=(inside?.15:landing?.40:.21+.063*speedBlend)*(.93+Math.random()*.12)*(floor==='sand'?1.14:.92)
 if(ctx.createStereoPanner){
  const pan=ctx.createStereoPanner();pan.pan.value=side?.08:-.08
  src.connect(gain).connect(pan).connect(effects)
 }else src.connect(gain).connect(effects)
 src.start()
}
function hammer(){noiseHit(.145,.21,1800);tone(183,.2,.158,0,.65);tone(470,.135,.05,.042,.73)}
document.addEventListener('visibilitychange',setMix)
addEventListener('pointerdown',initSound)
addEventListener('keydown',initSound)


// Distant, nonverbal crowd bed. Short overlapping vowel formants, no speech recordings.
let voices,lastAmbience=0
function crowd47(){
 const rate=16000,len=rate*15,l=new Float32Array(len),r=new Float32Array(len)
 for(let j=0;j<9;j++){
  const tone=95+Math.random()*132,side=Math.random()*.68+.16
  let start=Math.random()
  while(start<14.6){
   const dur=.094+Math.random()*.23,base=tone*(.82+.32*Math.random())
   const f1=[350,520,690,420,600][Math.floor(Math.random()*5)],f2=900+Math.random()*830
   const slope=Math.random()*.26-.13
   for(let n=1;n<=13;n++){
    let f=base*n,a=.021*(.55/n+Math.exp(-(((f-f1)/115)**2))+.41*Math.exp(-(((f-f2)/210)**2)))/Math.sqrt(n)
    if(a<.0008)continue
    for(let k=0;k<dur*rate;k++){
     const t=k/rate,u=t/dur,i=Math.floor(start*rate)+k
     const v=a*Math.sin(2*Math.PI*f*t*(1+slope*u))*Math.sin(Math.PI*u)
     l[i]+=v*side;r[i]+=v*(1-side)
    }
   }
   start+=dur+.01+(Math.random()<.24?Math.random()*1.24:0)
  }
 }
 return [l,r]
}
function streetCue47(){
 if(!ctx||!ambience47||!sound||document.hidden||!ambientVol||mode!=='play'||submerged||storm38.value>.7)return
 const a=game.area,night=sky.material.uniforms.night.value>.53
 const call=(freq,sec,amp,delay,bend)=>tone(freq,sec,amp,delay,bend,ambience47)
 if(night){
  for(let i=0;i<4;i++)call(2930+i*43,.073,.008,i*.126,1.04)
 }else if([8,15,4,23].includes(a)){
  call(289,.92,.018,0,.975);call(361,.85,.012,.04,.97)
 }else if([0,2,5,6,16,17,18,19].includes(a)){
  call(1050,.37,.013,.02,.62);call(960,.27,.008,.43,.73)
 }else{
  const n=1130+350*Math.random()
  for(let i=0;i<3;i++)call(n+i*112,.14,.01,.15*i,1.29)
 }
}
function marketSound(dt){
 if(!ctx)return
 lastAmbience+=dt
 if(lastAmbience<.2)return
 lastAmbience=0;streetMix47()
}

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


// A continuous crossing, two neighbourhoods and optional local work.
function extraState(){return {...defaults60(),stalls65:newBooks65(),flats75:keys75(),friends75:0,postcards:0,exhibitA:0,exhibitB:0,request:false,harvest:0,first:false,roam:false,catchCount:0,beach:0,blocks:[]}}
b(-55.5,-.74,10,33,1.48,38,0xedc789)
b(-56,.003,1,26,.019,16,0xadc056)
b(-36,-.32,20,6,.56,4.85,wood)
for(let j=0;j<20;j++)b(-38.85+j*.3,-.052,20,.279,.104,4.82,j%3?wood:0xcd8442)
for(let i=0;i<4;i++)for(let k of [-1,1])b(-39+i*1.89,.04,20+k*2.28,.29,1.2,.29,wood)
for(let [x,z] of [[-68,15],[-49,26],[-52,26],[-63,24],[-40,24],[-69,-6],[-41,5],[-46,17],[-69,2]])palm(x,z,4.5+rnd()*2)
const mango38=[]
for(let [x,z] of [[-61,4],[-60,-4],[-68,7],[-52,-4],[-55,4],[-64,-5],[-66,0]]){
 wall(x,z,.58,.58,2)
 b(x,1.7,z,.48,3.4,.48,wood)
 for(const a of [-1,1])b(x+a*.54,2.84,z,.22,1.75,.24,wood,0,-a*.84)
 for(let j=0;j<22;j++){
  const a=j*2.4,len=1.9*rnd()
  mango38.push([x+cos(a)*len,3.2+rnd()*1.35,z+sin(a)*len,1.95,1.64,1.75,pick([0x428449,0x79a336,0x46833e]),a,0,0])
  if(j%2)b(x+cos(a)*1.8,2.62+rnd()*.4,z+sin(a)*1.8,.24,.35,.24,pick([gold,0xef6923]))
 }
}
flush();batch=mango38;flush().geometry=foliage38
house(-69,11,4,4,3.3,teal,true);house(-60,25,4,5,3.4,red,true)
house(-44,11,5,5,3.5,0x2465ae,true)
house(-48,-6,4,4,3.35,teal)
for(let j=0;j<75;j++){
 const x=-70+rnd()*29,z=-8+rnd()*15
 for(let i=0;i<3;i++)b(x+i*.14,.13,z,.114,.19+rnd()*.25,.103,i===0?0x97ad29:0x56813b)
}
for(let i=0;i<9;i++)b(-49+i*.14,.1+.136*i,14,1.74,.14,.66,wood)
wall(-48.5,14,2.55,.66,1)
for(let i=0;i<5;i++)b(-44,.2+.2*i,-5,1.4,.25,1.4,i%2?white:red)
wall(-44,-5,1.4,1.4,1.3)
for(let i=0;i<4;i++)basket(-56+i*.7,0,24)
for(let j=0;j<400;j++)b(-71+31*rnd(),.002,-8+35*rnd(),.1+.5*rnd(),.006,.24,pick(paving))
flush()
const farmer=resident(-48,1,2,3,1,1,'farmer',1.3),trader=resident(-57,23,1,0,0,0,'trader',2.6)
const fruitBoxes=[group(),group()]
basket(-59.28,0,-3.48);flush(fruitBoxes[0]);basket(-67.31,0,7.55);flush(fruitBoxes[1])
const taxi=boat(0,27.95,0),timber=group()
for(let i=0;i<4;i++)b(0,.064+i*.104,0,1.19,.1,.43,i%2?wood:0xe79f59,.18*i)
for(let i of [-1,1])b(.31*i,.239,0,.066,.47,.77,white)
flush(timber,mat,false)
const beaches=[[-6,10],[-6.1,-17],[-5,-44],[-65,20],[-42,2],[-53,26]]
function salvageNear(){let [x,z]=beaches[game.beach%beaches.length];return Math.hypot(game.x-x,game.z-z)<1.64}
function refreshWorld(){
 const [x,z]=beaches[game.beach%beaches.length]
 timber.position.set(x,.01,z)
 fruitBoxes.forEach((o,i)=>o.visible=game.request&&game.harvest===i+1)
 if(mode!=='sailing')taxi.position.set(inland()?-36.3:-3.65,-.34,inland()?23.76:24.8)
}
let trip=0,returning=false,cast=0
function embark(){
 park();surfaceNow();returning=inland();trip=0;waypoint=-1;building=false;save();show('sailing')
}
function arrive(){
 if(mode!=='sailing'||game.area!==(returning?1:0))return
 travel(returning?0:1)
}
function sailing(dt,t){
 trip=Math.min(1,trip+dt/6)
 const p=returning?1-trip:trip,u=p*p*(3-2*p),x=-3.65-32.65*u,z=24.8-1.04*u+4.5*sin(u*pi)
 const yaw=Math.atan2(1.04-4.5*pi*cos(u*pi),-32.65)
 taxi.position.set(x,floatHeight(x,z,t),z);taxi.rotation.y=yaw
 hero.root.position.set(x-.78*cos(yaw),taxi.position.y+.32,z+.78*sin(yaw))
 hero.root.rotation.y=yaw+(returning?-1:1)*pi/2;hero.pose(0,0)
 camera.position.set(x+3,4.6,z+8);camera.lookAt(x,1,z)
 if(trip>=1)arrive()
}
function chapter(){return chapterName()}
function activityPage(next){
 const part=storyPage(next);if(part)return part
 const tripText=inland()?L('Regressar à Ilha','Return to the island'):L('Ir ao continente','Go to the mainland')
 if(next==='sailing')return '<div class="hud task">'+tripText+'</div>'+btn('skip',L('Saltar viagem','Skip trip'),'hint gold')
 if(next==='fishing')return fishHud()
 if(next==='safina')return panel('Safina · '+label(0),speech(game.request?L('A Amina mandou-te? Deixei um cesto debaixo de cada mangueira marcada. Começa pela que fica junto à casa azul.','Amina sent you? There’s a basket under each marked tree. Start by the blue house.'):L('Estas mangas vão para o mercado da Ilha. A Amina trata das encomendas no cais.','The mangoes go to the island market. Amina takes orders at the pier.'))+btn(game.request?'harvest':'play',L('Entendi','Got it'),'full gold'),'dialog')
 if(next==='guide')return panel('Mussa',speech(L('Os molhos de madeira com fitas claras valem 25 MT. Vai à praia, apanha um e a oficina paga-te logo. Se preferes pescar, procura a lagoa.','Bundles of timber with white straps fetch 25 MT each. The workshop pays on collection. Try the lagoon if you prefer fishing.'))+btn('play',L('Obrigado','Thanks'),'full gold'),'dialog')
 return ''
}
function localAction(i){
 if(i===6){game.beach++;game.coins+=25;chime(true);save();show('play');note(L('Madeira recuperada · +25 MT','Salvaged wood · +25 MT'));return}
 if(i===5)return show('ferry')
 if(i===1)return act('fish')
 if(i===2)return show('guide')
 if(i===3){game.yaw=-pi/2;return show('yard')}
 if(i===4){game.yaw=1.82;note(L('Miradouro · Ilha de Moçambique','Lookout · Ilha de Moçambique'));return}
 if(!game.harvest)return show('safina')
 game.harvest++
 if(game.harvest===3){game.cargo=true;game.request=false;game.harvest=0}
 chime(true);save();show('play');note(game.cargo?L('Dois cestos. Regressa à Ilha.','Two baskets. Return to the island.'):L('Um cesto. Falta mais um.','One basket. One more to go.'))
}


// Player blocks stay separate from scenery. Only player blocks can be removed.
const palette=[0xc17b45,0xf5d59b,0x0b9a95,0xcd4530,0xffad1f,0x477d42,0xcd7257,0xffead6,0x204b56,0x98552c,0x7ac9d2,0x774127,0xffda55,0x138878,0xd38242,0x9f3462,0x6d993b,0x2663a5]
const materialName=i=>[L('Madeira','Wood'),L('Pedra','Stone'),L('Turquesa','Turquoise'),L('Barro','Clay'),L('Ocre','Ochre'),L('Folha','Leaf'),L('Tijolo','Brick'),L('Cal','Lime'),L('Basalto','Basalt'),L('Porta','Door'),L('Janela','Window'),L('Mesa','Table'),L('Lanterna','Lantern'),L('Cadeira','Chair'),L('Estante','Shelf'),L('Tapete','Rug'),L('Vaso','Planter'),L('Cama','Bed')][i]
let building=false,materialIndex=0,placed,blockVersion=0,aimCell=null,hitIndex=-1,previousAim=''
const builds=group(),busy=new Set(),castRay=new T.Raycaster(),floorPlane=new T.Plane(new T.Vector3(0,1,0),0)
const outline=new T.LineSegments(new T.EdgesGeometry(cube),new T.LineBasicMaterial({color:0xffffff,depthTest:false,transparent:true,opacity:.9}))
outline.renderOrder=9;outline.visible=false;scene.add(outline)
function goodBlock(p){
 return Array.isArray(p)&&(p.length===4||p.length===5&&validFinish(p[3],p[4]))&&p.every(Number.isInteger)&&p[3]>=0&&p[3]<palette.length&&p[1]>=0&&p[1]<15&&parcel(p[0],p[2])
}
function parcel(x,z){
 return x>=55&&x<=59&&z>=-6&&z<=-4||x>=-65&&x<=-51&&z>=10&&z<=18||
 x>=-6&&x<=-2&&z>=-3&&z<=1||
 x>=2&&x<=5&&z>=-6&&z<=-2||
 x>=-5&&x<=-2&&z>=8&&z<=13||
 x>=-5&&x<=-2&&z>=-16&&z<=-12
}
// A ground-level slab, stair or mosaic supports the avatar. A low ceiling
// above it still blocks entry. The address uses the same grid as busy.
const deckCells=new Map()
function deckLevel(x,z){
 if(!deckCells.size)return 0
 const u=Math.round(x),v=Math.round(z),n=deckCells.get(u*256+v)
 if(!n)return 0
 if(n>>6===1)return .5
 if(n>>6===8)return 1
 if(n>>6===7)return .088
 const theta=(n&3)*pi/2,along=(u-x)*sin(theta)+(v-z)*cos(theta)
 if(n>>6===9)return clamp(along+.5,0,1)
 return clamp(Math.floor((along+.5)*4)+1,1,4)*.25
}
function occupied(x,z){
 if(!busy.size)return false
 for(let u=Math.ceil(x-.77);u<=x+.77;u++)for(let v=Math.ceil(z-.77);v<=z+.77;v++)
  if(busy.has(u*256+v))return true
 return false
}
function rebuildBlocks(){
 clearGroup(builds);busy.clear();deckCells.clear();blockVersion++
 for(const [x,y,z,t] of game.blocks)b(x,y+.5,z,.997,.997,.997,palette[t])
 placed=flush(builds);if(placed)placed.visible=false
 for(const [x,y,z,t,style] of game.blocks)furnish(x,y,z,t,style)
 for(const [x,y,z] of game.blocks)if(y===2&&deckCells.has(x*256+z))busy.add(x*256+z)
 flush(builds);renderer.shadowMap.needsUpdate=true
}
function blockAim(){
 if(!building||mode!=='play')return
 castRay.setFromCamera({x:0,y:0},camera);castRay.far=6
 const hit=placed?castRay.intersectObject(placed,false)[0]:null
 hitIndex=hit?hit.instanceId:-1
 const point=hit?hit.point.clone().addScaledVector(hit.face.normal,.5):castRay.ray.intersectPlane(floorPlane,new T.Vector3())
 aimCell=null;outline.visible=false
 let cell=null
 if(point&&point.distanceTo(camera.position)<6.6){
  const x=Math.round(point.x),y=Math.max(0,Math.floor(point.y)),z=Math.round(point.z)
  cell=[x,y,z,materialIndex]
  const valid=goodBlock([x,y,z,materialIndex])&&!(y<3&&Math.abs(game.x-x)<.82&&Math.abs(game.z-z)<.82)
    &&!game.blocks.some(p=>p[0]===x&&p[1]===y&&p[2]===z)
    &&!blockers.some(o=>Math.abs(x-o.x)<o.w/2+.49&&Math.abs(z-o.z)<o.d/2+.49)
  if(valid&&(!tallDoor(materialIndex)||y===0&&doorFits(x,z)))aimCell=[x,y,z,materialIndex]
  outline.position.set(x,y+.5,z);outline.visible=true
  outline.material.color.set(aimCell?0x72ffbe:0xff603e)
 }
 previewBuild(cell,hit)
}
function toggleBuilding(){
 if(swimming())return note(L('Volta à terra para construir.','Return to land to build.'))
 by('note').className='';dismount();building=!building;startTools();materialIndex=game.belt*9;chip=null;tilt=building?.55:.29;previousAim='';show('play')
}



// Both views use the same world coordinates. North is -Z.
let waypoint=-1,chosen=0,route=[],lastPath='',lastRadar=-1,atlas,atlasKey='',pins=[]
const destination=()=>waypoint<0?locationIndex():waypoint
const spotName=i=>game.area===0&&i===3&&game.parts===6?L('Casa','Home'):label(i)
const islandKey=()=>[game.area,game.reports,riding,building,game.harvest,blockVersion,game.parts,game.hx,game.hz,game.turn].join('/')
const road=(x,z)=>z<=19&&Math.abs(z+23)>4.4&&(z< -38.5||Math.abs(x)<1.64||Math.abs(z-10)<1.22||Math.abs(z+2)<1.2||Math.abs(z+15)<1.3||Math.abs(z+29)<1.15)
const surface=(x,z)=>inQuarter(game.area,x,z)?'stone':game.area===23?(z<77&&x< -4?'grass':'stone'):game.area===22?(z<74&&Math.abs(x)>3?'grass':'stone'):game.area===21?(z<68.6?'grass':z<76.6&&Math.abs(x)>3?'wood':'stone'):game.area===20?(z<66.5?'grass':'stone'):game.area>=18?(z<76.6?'wood':'stone'):game.area===16?(x< -9?'sand':z>81.4&&z<84.6?'wood':'stone'):game.area===15?(isRoom(x,z)?'wood':x>3&&z>85?'sand':'stone'):game.area===14?(isRoom(x,z)?'wood':Math.abs(x)<2.2?'stone':'sand'):game.area>=5?([6,8,9,12].includes(game.area)?'stone':[11,13].includes(game.area)&&z>=76&&z<=82?'wood':'sand'):town()?([11,13].includes(game.area)&&z>=76&&z<=82?'wood':[6,8,9,12].includes(game.area)?'stone':game.area===2&&z>=10?'wood':game.area===4?'stone':'sand'):x< -25?(x> -39?'wood':'sand'):z>18.95?'wood':road(x,z)?'stone':'sand'
// A half-metre walkability field, rebuilt only when a building changes.
let field,fieldKey='',gridBase44='',prev44,queue44
const wallZ44=[]
const guided44=()=>waypoint>=0||!game.roam&&!!(game.tracking||game.reports<32||game.order41)
function findRoute(id){
 const {x,z}=game,[tx,tz]=locations()[id]
 const [cx,cz]=centre(game.area),w=town()?125:inland()?79:44,h=town()?152:inland()?78:156,n=w*h,x0=town()?cx-24:inland()?-72:-7.5,z0=town()?cz-50:inland()?-9:-50.5
 const X=k=>k%w*.5+x0,Z=k=>Math.floor(k/w)*.5+z0
 const base=islandKey(),walkers=game.area===0?[people[3].wall,people[5].wall]:[]
 const fullGrid=!fieldKey||base!==gridBase44||field.length!==n
 if(fullGrid){
  gridBase44=base
  field=Uint8Array.from({length:n},(_,i)=>Number(free(X(i),Z(i))))
  if(prev44?.length!==n){prev44=new Int16Array(n);queue44=new Int16Array(n)}
  fieldKey=base;lastPath=''
 }
 // Only the two walkers change the island grid without changing islandKey.
 // Recheck their old and new footprints against every obstacle, including overlaps.
 for(let j=0;j<walkers.length;j++){
  const r=walkers[j],zWas=wallZ44[j]
  wallZ44[j]=r.z
  if(fullGrid||r.z===zWas)continue
  const dx=r.w/2+.3,dz=r.d/2+.3
  const left=Math.max(0,Math.floor((r.x-dx-x0)*2)),right=Math.min(w-1,Math.ceil((r.x+dx-x0)*2))
  const top=Math.max(0,Math.floor((Math.min(zWas,r.z)-dz-z0)*2)),bottom=Math.min(h-1,Math.ceil((Math.max(zWas,r.z)+dz-z0)*2))
  for(let row=top;row<=bottom;row++)for(let col=left;col<=right;col++){
   const k=row*w+col,v=Number(free(X(k),Z(k)))
   if(field[k]!==v){field[k]=v;lastPath=''}
  }
 }
 const start=Math.round((z-z0)*2)*w+Math.round((x-x0)*2)
 let first=start
 if(!field[first]){
  let d=Infinity
  for(let i=0;i<n;i++)if(field[i]){
   let m=(X(i)-x)**2+(Z(i)-z)**2
   if(m<d){d=m;first=i}
  }
 }
 const key=fieldKey+'|'+first+'|'+id+'|'+tx+'|'+tz
 if(lastPath===key)return route
 lastPath=key
 const prev=prev44.fill(-1),queue=queue44
 let a=0,b=1,best=first,min=Infinity
 queue[0]=first;prev[first]=first
 while(a<b){
  const cur=queue[a++],dd=(X(cur)-tx)**2+(Z(cur)-tz)**2
  if(dd<min){min=dd;best=cur}
  if(dd<.5)break
  for(const j of [cur-w,cur+w,cur+1,cur-1]){
   if(!field[j]||prev[j]!==-1||Math.abs(X(j)-X(cur))>1)continue
   prev[j]=cur;queue[b++]=j
  }
 }
 let path=[]
 for(let k=best;k!==first;k=prev[k])path.push([X(k),Z(k)])
 path.push([X(first),Z(first)]);path.reverse()
 // Remove corners only when the segment remains walkable.
 route=[path[0]]
 for(let i=0;i<path.length-1;){
  let j=path.length-1
  for(;j>i+1;j--){
   let [u,v]=path[i],dx=path[j][0]-u,dz=path[j][1]-v,steps=Math.ceil(Math.hypot(dx,dz)*7),ok=true
   for(let t=1;t<steps;t++)if(!free(u+dx*t/steps,v+dz*t/steps)){ok=false;break}
   if(ok)break
  }
  route.push(path[j]);i=j
 }
 return route
}
function makeAtlas(){
 if(atlasKey===islandKey())return
 atlasKey=islandKey()
 atlas=document.createElement('canvas');atlas.width=1430;atlas.height=1080
 const c=atlas.getContext('2d')
 const [ax,az]=centre(game.area);c.setTransform(10,0,0,10,town()?710-ax*10:1010,town()?540-az*10:670)
 const rect=(x,z,w,h,ink)=>{c.fillStyle=ink;c.fillRect(x-w/2,z-h/2,w,h)}
 const path=(pts,col,w)=>{c.beginPath();pts.forEach(([x,z])=>c.lineTo(x,z));c.lineWidth=w;c.strokeStyle=col;c.stroke()}
 const shore=[[-8.6,19],[-9.8,16],[-9.4,4],[-10,-7],[-9.4,-24],[-9.6,-36],[-8.5,-37],[-8.5,-39],[-7.5,-39],[-7.5,-53.5],[12.5,-53.5],[12.5,-39],[14.5,-39],[14.5,19],[-8.6,19]]
 c.lineJoin='round'
 for(let [width,col] of [[11,'#159aa1'],[6,'#29b8b4'],[3,'#69d6c7'],[1,'#ecffd8']])path(shore,col,width)
 c.fillStyle='#ffdf9d';c.fill()
 for(let j=0;j<240;j++){
  let x=sin(j*366)*35,z=cos(j*33)*47-12
  if(x< -11||x>16||z< -55||z>28)rect(x,z,.5+(j%4)*.29,.12,'#70dbd080')
 }
 rect(3,-10,23,58,'#edbc77')
 for(let z of [10,-2,-15,-29])rect(3,z,22,2.4,'#ffedbf')
 rect(0,-10,3.35,58,'#ffedbf');rect(-5.1,-23,2,12,'#fbd290')
 rect(0,22.9,5,8,'#985536')
 for(let z=19;z<27;z+=.65)rect(0,z,4.95,.53,'#cd874f')
 for(let [x,z] of [[-12,9],[-19,-18],[6,24],[-27,-39]]){
  path([[x-1.7,z],[x+1.6,z]],'#743c27',.55)
  path([[x-1,z-.35],[x,z-2],[x+.8,z-.35]],'#fff8d7',.65)
 }
 for(let i=0;i<4;i++)rect(-55.5,10,39-i*2,44-i*2,['#159aa1','#29b8b4','#89dfca','#f1c382'][i])
 rect(-56,1,26,16,'#b7cb69');rect(-36,20,6,4.9,'#a16342')
 for(let j=0;j<6;j++)rect(-38.5+j,20,.16,4.9,'#e6a354')
 for(let x=-72;x<=6;x++)for(let z=-18;z<=18;z++)if(parcel(x,z))rect(x,z,1.01,1.01,'#7fbc73')
 for(let [x,y,z] of game.blocks)rect(x,z,1,1,'#137568')
 if(town()){
  c.clearRect(ax-71,az-54,143,108)
  const dock=game.area===2
  for(let i=0;i<=3;i++)rect(ax,az+(dock?-3:0),38-i*2,(dock?32:52)-i*2,['#199197','#29b8b4','#89dfca','#f1c382'][i])
  rect(ax,az,4,dock?20:39,'#ffe5aa')
  if([5,6,17].includes(game.area))rect(ax,az-12.7,33,14.5,'#159aa1')
  if([11,13].includes(game.area)){rect(ax,az-3,33,6,'#159aa1');rect(ax,az-3,5,6,'#945334')}
  if(game.area===23){
   rect(0,80,30,41,'#e2bd96');rect(0,81,6,39,'#546265')
   for(const z of [69,86])rect(0,z,30,3,'#546265')
   rect(0,61.3,29,3.2,'#238170');rect(-9,74,10,5,'#75a45b')
   rect(-9,80,10.6,4.6,'#d38434');rect(9,80,10.6,4.6,'#347782')
   for(const x of [-9,9])rect(x,90,10.4,4.2,'#b04732')
  }
  if(game.area===22){
   rect(0,80,30,41,'#e0b082');rect(0,80,5.8,41,'#546265')
   rect(0,86,30,3,'#546265');rect(0,74,30,3,'#546265')
   for(const x of [-9,9]){
    rect(x,80,10.6,4.6,x<0?'#b94d24':'#247f7f');rect(x,90,10.4,4.2,'#df8342')
    rect(x,66,10.4,8,game.yard?'#639455':'#be905f')
   }
  }
  if(game.area===21){
   rect(0,64,34,9.5,'#97b356');rect(0,72.6,36,8,'#268886')
   rect(0,82,5.5,37,'#776558');rect(0,72.6,5.3,8,'#efd39f')
   for(const x of [-10,10])rect(x,72.6,2.1,8,'#c67e42')
   rect(-9,80,11,4.8,'#ca5c2c');rect(9,80,11,4.8,'#237673')
   rect(-9,90,10.3,4,'#915946');rect(9,90,10.3,4,'#e4912c')
  }
  if(game.area===20){
   rect(0,64,34,8,'#adc472');rect(0,71.5,36,10.1,'#328b89')
   rect(0,82,5.5,37,'#67656a');rect(0,71.5,4.83,10.1,'#e6bc70')
   rect(-8.8,80.1,10.98,4.48,'#b45932');rect(8.9,80.1,11.16,4.48,'#227e73')
   rect(9.1,90.1,10.6,3.7,'#ec9c32');rect(-9.1,90,8.6,4,'#94574c')
   rect(-8.65,61.2,9.6,3.6,'#4b8e47');rect(8.8,61.2,9.4,3.6,'#df9156')
  }
  if(game.area===19){
   rect(0,66,38,21.4,'#2094a3');rect(0,88.6,30,24,'#eabb82')
   rect(0,67,4,21,'#fff7d8');rect(0,88,5,24,'#736563')
   rect(-9,79.7,11,6,'#258c90');rect(9,79.8,11,5,'#cc4833')
   rect(8.5,90.1,9,4,'#228794');rect(-9,90,6,4,'#8d5344')
  }
  if(game.area===18){
   rect(0,66,38,21.4,'#178e9e');rect(0,88.6,30,24,'#f2d69c')
   rect(0,67,4,21,'#f9ecce');rect(0,88,5,23,'#b09979')
   rect(-9,79,8,5,'#edbd56');rect(9,79,10,5,'#cc7652')
   rect(8.5,89.7,9,4,'#139189');rect(-9,90,6,4,'#1d6480')
  }
  if(game.area===17){
   rect(0,88.6,30,24,'#ffdf93');rect(0,90,4.6,21,'#cfac7f')
   rect(0,78.5,3,4,'#976043');rect(-7,83.5,5,3,'#c97336')
   rect(8,89,5,3,'#15927b');rect(-9,93,7,3,'#ac6331')
  }
  if(game.area===16){
   rect(0,83,35,41,'#d8c592');rect(0,83,5,38,'#aaa799')
   rect(-2.5,83,26,3.2,'#13787b');rect(0,83,5,3.5,'#9c5b3a')
   rect(-13,75,4,4,'#c44838');rect(8,87,9,4,'#14817b')
   rect(9,72,6.5,4.9,'#198278');rect(3,67,17,4,'#f5efcd');rect(-8,90,4,2,'#c26436')
  }
  if(game.area===15){
   rect(0,84,36,43,'#96ac69');rect(0,84,30,36,'#eca965');rect(0,85,5,36,'#ffda98')
   rect(-7.65,75,9,14,'#267473');rect(7.65,76,11,12,'#cb5434')
   rect(8,92,14,11,'#418963');rect(8,92,.32,10,'#ffedce')
   for(const z of [67,68,84,85])rect(0,z,31,.23,'#5b4642')
  }
  if(game.area===14){
   rect(0,84,36,43,'#b3b962');rect(0,84,29.8,36,'#dd9860')
   rect(0,84,4.4,42,'#f5c48d');rect(0,85,28,4,'#fbda9a')
   for(const j of [-1,1]){rect(j*7.65,76,10.8,12,j<0?'#fae4b5':'#ffe5c7');rect(j*7.65,82,3.5,3.2,'#fff2d7')}
  }
  if(dock){rect(ax,az+15,5.3,10,'#a96a38');rect(ax-5,az-5,5,3,'#7fbc73')}
  for(let [x,y,z] of game.blocks)rect(x,z,1,1,'#137568')
 }
 if(town()){
  for(const [x,z,w,d,ink] of streetMap)rect(x,z,w,d,ink)
  for(const [x,z] of entrances)rect(x,z,.91,.91,'#08766e')
 }
 for(const o of blockers){
  const {x,z,w,d,h}=o
  if(town()&&(Math.abs(x-ax)>25||Math.abs(z-az)>24))continue
  if(h===1||h===2){
   for(let a=0;a<3;a++)path([[x-sin(a)*1.35,z-cos(a)*1.35],[x+sin(a)*1.35,z+cos(a)*1.35]],a===1?'#86ad38':'#438650',.85)
  }else if(w>=1||d>=1){
   const col=z< -38?'#b77743':z===4.1?'#ffa51b':z===-9?'#00797a':'#d9663d'
   rect(x+.32,z+.38,w+.3,d+.3,'#b57449');rect(x,z,w+.25,d+.25,'#fff2c7')
   rect(x,z,w,d,col);rect(x-w*.22,z,w*.45,d,'#ffffff35')
   if(w>3&&d>3)rect(x,z,.24,d,'#a84a2e')
  }
 }
 rect(0,-23,8,8,'#f8de94')
 if(game.parts){rect(game.hx,game.hz,4.5,4.5,'#fff6cd');rect(game.hx,game.hz,4,4,game.parts===6?'#bd4f29':'#b68650')}
}
// Keep the street and marker legible even on narrow phone screens.
const numberedMap=()=>game.area>=18
function paintMap(el,full,id){
 makeAtlas()
 const c=el.getContext('2d'),w=el.width,h=el.height,wide=w>h
 const theta=full?(town()||inland()?0:wide?1.27:0):-game.yaw
 const cx=full?(town()?centre(game.area)[0]+(riverPlace(game.area)?0:10):inland()?-52:2):game.x,cz=full?(town()?centre(game.area)[1]+(riverPlace(game.area)?-12:game.area>=18?-4:1):inland()?10:-13):game.z,k=full?town()?Math.min(w/61,h/(riverPlace(game.area)?74:game.area>=18?54:49)):inland()?Math.min(w/52,h/49):(wide?Math.min(w/94,h/55):Math.min(w/40,h/92)):w/28
 const point=(x,z)=>[w/2+k*((x-cx)*cos(theta)-(z-cz)*sin(theta)),h/2+k*((x-cx)*sin(theta)+(z-cz)*cos(theta))]
 const ink='#063a3e',sand='#fff2cd',yellow='#ffc036'
 const dot=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,pi*2);c.fillStyle=col;c.fill()}
 const txt=(t,x,y,size,col)=>{c.font='bold '+size+'px Segoe UI, sans-serif';c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y)}
 c.fillStyle='#097e91';c.fillRect(0,0,w,h);c.save()
 c.translate(w/2,h/2);c.rotate(theta);c.scale(k,k);c.translate(-cx,-cz)
 c.drawImage(atlas,town()?centre(game.area)[0]-71:-101,town()?centre(game.area)[1]-54:-67,143,108);c.restore()
 const path=!full&&!guided44()?[]:findRoute(id)
 c.lineJoin=c.lineCap='round';c.beginPath();c.moveTo(...point(game.x,game.z))
 for(const p of path)c.lineTo(...point(p[0],p[1]))
 c.strokeStyle=ink;c.lineWidth=full?12:9;c.stroke();c.strokeStyle=yellow;c.lineWidth=full?7:5;c.stroke()
 if(!full)for(const car of traffic)if(car.model.visible){const [px,pz]=point(car.x,car.z);dot(px,pz,7,ink);dot(px,pz,4,'#ff9464')}
 const places=locations()
 if(full)pins=[]
 const [bx,bz]=beaches[game.beach%beaches.length]
 if(!town()&&(bx< -25)===inland()){
  const [x,y]=point(bx,bz)
  c.fillStyle=ink;c.fillRect(x-10,y-8,20,16);c.fillStyle='#f7b67e';c.fillRect(x-7,y-5,14,10);c.fillStyle=sand;c.fillRect(x-2,y-6,4,12)
 }
 for(let j=0;j<places.length;j++){
  let [u,v]=point(places[j][0],places[j][1]),active=j===id&&(full||guided44())
  if(full&&numberedMap()){
   const [px,py]=point(game.x,game.z)
   const gap=wide?51:55
   let X=u,Y=v,score=Infinity
   for(let ring=0;ring<7;ring++){
    for(let m=0;m<(ring?24:1);m++){
     const a=m*pi/12,x=u+ring*gap*.55*cos(a),y=v+ring*gap*.55*sin(a)
     if(x<29||x>w-29||y<30||y>h-35||x>w-102&&y<102||y>h-78&&x<70+k*10)continue
     if(Math.hypot(x-px,y-py)<gap||pins.some(([i,k])=>Math.hypot(x-i,y-k)<gap))continue
     const cost=ring*100+places.reduce((z,[i,k],n)=>{
      if(n===j)return z
      const [a,b]=point(i,k)
      return z+Math.max(0,gap-Math.hypot(x-a,y-b))
     },0)
     if(cost<score){score=cost;X=x;Y=y}
    }
    if(score<=(ring+1)*100)break
   }
   pins.push([X,Y,gap/2])
   c.beginPath();c.moveTo(u,v);c.lineTo(X,Y);c.strokeStyle=ink;c.lineWidth=4;c.stroke()
   dot(u,v,6,ink);dot(u,v,4,active?yellow:sand)
  }else if(full){
   const offX=j===hallIndex()?(riverPlace(game.area)?58:-60):town()?(u>w/2?45:-42):inland()?[0,15,0,-12,-28,12][j]:wide?[-36,12,-8,14,-9,0][j]:(j%2?110:-110)
   const offY=j===hallIndex()?(riverPlace(game.area)?-39:72):town()?[48,-58,45,-48,-56,45,-36,0,54,76][j]:inland()?[-65,65,68,-65,-55,-67][j]:wide?[-78,82,-79,82,-80,75][j]:-42
   const pad=Math.min(w/2,c.measureText(spotName(j)).width*.52+36)
   const X=clamp(u+offX,Math.max(100,pad),w-Math.max(100,pad)),Y=clamp(v+offY,28,h-28)
   c.beginPath();c.moveTo(u,v);c.lineTo(X,Y);c.strokeStyle=ink;c.lineWidth=4;c.stroke()
   dot(u,v,11,ink);dot(u,v,7,active?yellow:sand)
   c.font='bold 23px Segoe UI,sans-serif'
   const ww=c.measureText(spotName(j)).width+35
   c.beginPath();c.roundRect(X-ww/2,Y-21,ww,42,10);c.fillStyle=active?yellow:ink;c.fill()
   c.lineWidth=2;c.strokeStyle=active?ink:sand;c.stroke()
   txt(spotName(j),X,Y,23,active?ink:sand);pins.push([X,Y,ww/2])
  }else{
   let dx=u-w/2,dy=v-h/2,d=Math.hypot(dx,dy),limit=w*.414
   if(d>limit&&!active)continue
   if(d>limit){u=w/2+dx*limit/d;v=h/2+dy*limit/d}
   if(active){
    c.save();c.translate(u,v);c.rotate(pi/4);c.fillStyle=ink;c.fillRect(-15,-15,30,30);c.fillStyle=yellow;c.fillRect(-10,-10,20,20);c.restore()
   }else{dot(u,v,9,ink);dot(u,v,5,sand)}
  }
 }
 if(full&&numberedMap())pins.forEach(([x,y,r],j)=>{
  dot(x,y,r-1,j===id?ink:sand)
  dot(x,y,r-4,j===id?yellow:ink)
  txt(String(j+1),x,y+1,wide?24:26,j===id?ink:sand)
 })
 let [ux,uy]=point(game.x,game.z)
 c.save();c.translate(ux,uy);c.rotate(game.yaw+theta)
 c.beginPath();c.moveTo(0,-21);c.lineTo(16,16);c.lineTo(0,10);c.lineTo(-16,16);c.closePath()
 c.lineWidth=7;c.strokeStyle=ink;c.stroke();c.fillStyle=full?'#ff6641':'#fffdf1';c.fill();c.restore()
 let nx=full?w-47:w/2+sin(theta)*w*.445,ny=full?48:h/2-cos(theta)*w*.445
 dot(nx,ny,full?32:18,ink);txt('N',nx,ny,full?22:23,sand)
 if(full){
  c.save();c.translate(nx,ny);c.rotate(theta);c.fillStyle=yellow;c.beginPath();c.moveTo(0,-41);c.lineTo(-7,-22);c.lineTo(7,-22);c.fill();c.restore()
  c.fillStyle=sand;c.fillRect(30,h-32,10*k,4);txt('10 m',30+5*k,h-50,20,sand)
 }
}
function radar(){
 const el=by('radar')
 if(!el||game.seconds-lastRadar<.09&&lastRadar<=game.seconds)return
 lastRadar=game.seconds
 const i=destination()
 paintMap(el,false,i)
 const len=route.reduce((sum,[x,z],j)=>j?sum+Math.hypot(x-route[j-1][0],z-route[j-1][1]):0,0)
 const range=by('range'),text=!guided44()?L('Mapa','Map'):spotName(i)+' · '+Math.round(len)+' m'
 if(range.textContent!==text){range.textContent=text;range.title=text;el.parentElement?.setAttribute('aria-label',L('Mapa','Map')+' · '+text)}
}
function mapView(){
 return '<div class="chart"><canvas id="atlas" aria-label="'+L('Mapa do bairro','Neighbourhood map')+'"></canvas><div class="places">'+locations().map((_,j)=>btn('mark'+j,(numberedMap()?String(j+1)+' · ':'')+spotName(j)+(j===locationIndex()?' ◆':''),chosen===j?'gold':'')).join('')+'</div></div>'+
 '<div class="legend"><span>'+L('▲ Tu　 ◆ Missão　 🟩 Construir','▲ You　 ◆ Quest　 🟩 Build')+'</span><b>'+spotName(chosen)+'</b></div>'+
 row(back(),btn('orient',chosen===locationIndex()?L('Seguir missão','Track quest'):L('Marcar rota','Set route'),'gold'))
}
function displayAtlas(){
 const el=by('atlas')
 if(!el)return
 const vertical=innerHeight>innerWidth*1.12
 el.width=vertical?490:1120;el.height=vertical?1040:620
 paintMap(el,true,chosen)
 el.onclick=e=>{
  const r=el.getBoundingClientRect(),x=(e.clientX-r.left)*el.width/r.width,y=(e.clientY-r.top)*el.height/r.height
  const idx=pins.findIndex(([a,b,t])=>numberedMap()?Math.hypot(a-x,b-y)<=t:Math.abs(a-x)<t&&Math.abs(b-y)<28)
  if(idx!==-1)act('mark'+idx)
 }
}
addEventListener('resize',()=>{if(mode==='map')displayAtlas()})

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

// One source of truth for HUD, route, journal and the next interaction.
// Facts survive out-of-order exploration, including deliveries made on 0.4.
function headlines(){return (en?['A whistle without tracks','Who runs the pier?','The order','Two weighings','A house with a memory','The blue that stays','Salimo’s bicycle','Yesterday’s voice']:['Um apito sem carris','Quem manda no cais?','A encomenda','Duas pesagens','Uma casa com memória','O azul que não sai','A bicicleta de Salimo','A voz de ontem']).concat(itinerary().map(r=>r[2]),L('A caixa que voltou cheia','The box that came back full'),L('O banco número oito','Bench number eight'),L('O estúdio debaixo da chuva','The studio in the rain'),L('Quem pôs a mala na água?','Who put the case in the water?'),L('A bóia de vidro','The glass buoy'),L('O que a maré devolveu','What the tide returned'),L('O nome escolhido','The chosen name'),L('Uma dívida antiga','An old debt'),L('O segundo prato','The second plate'),L('A marca por baixo da cadeira','The mark under the chair'),L('O homem que pagou a busca','The man who paid for the search'),L('A conta que não fecha','The figures do not add up'),L('A noite em que faltou lugar','The night there was no room'),L('O regresso pelo avesso','The journey back'),L('A assembleia sem palco','A meeting without a stage'),L('Sete minutos emprestados','Seven borrowed minutes'),L('O preço da verdade','The price of truth'),L('O pomar das cartas','The orchard of letters'),title37(),title38(),title39(),title40())}
function mission(g=game){
 if(!g.bagFound)return [1,2,0,L('Investiga a mala no pontão.','Inspect the suitcase on the pier.')]
 if(!g.clock)return [1,2,1,L('Confere a hora na torre.','Read the clock on the tower.')]
 if(!g.trust)return [1,2,2,L('Mostra o bilhete à Bina.','Show Bina the ticket.')]
 if(!g.met)return [2,0,0,L('Pergunta à Amina pela mala.','Ask Amina about the case.')]
 if(!g.stall&&!g.request&&!g.cargo&&!g.jobs)return [2,0,1,L('Procura o toldo amarelo da Celina.','Find Celina’s yellow awning.')]
 if(!g.request&&!g.cargo&&!g.jobs)return [2,0,0,L('Volta à Amina para aceitar a entrega.','Return to Amina to take the job.')]
 if(!g.cargo&&!g.jobs)return [3,1,0,g.harvest?L('Cestos nas mangueiras','Baskets under the trees')+' · '+(g.harvest-1)+'/2':L('Fala com Safina no pomar.','Meet Safina at the orchard.')]
 if(!g.answer)return [4,0,1,g.jobs?L('Compara o recibo com a fotografia.','Compare receipt and photo.'):L('Entrega os cestos à Celina.','Bring the baskets to Celina.')]
 if(g.parts<6&&g.modelStep<3)return [5,0,g.bought?3:2,g.bought?L('Monta a casa ou usa a maquete da Lina.','Build your home or try Lina’s model.'):L('Oficina da Lina · Casa ou maquete grátis.','Lina’s workshop · House or free model.')]
 if(!g.blueMark)return [6,0,4,L('Compara o símbolo na fortaleza.','Check the symbol at the fort.')]
 const stop=g.startedRide?[1,2,3].find(i=>!(g.stamps&(1<<(i-1))))||0:0
 if(!g.bike)return [7,3,stop,!g.startedRide?L('Encontra Salimo na oficina.','Meet Salimo at the workshop.'):g.stamps===7?L('Volta a falar com Salimo.','Go back to Salimo.'):L('Confere as três paragens da encomenda.','Check the three stops on the parcel route.')]
 if(!g.broadcast)return [8,4,g.tracks===3?3:g.heard?1:0,g.tracks===3?L('Compara o mapa das linhas.','Compare the rail lines.'):g.heard?L('Ordena os sons no estúdio.','Sequence the sounds in the studio.'):L('Encontra Sara na rádio.','Meet Sara at the radio.')]
 return northMission(g)
}
function goalIndex(){const [m,a,i]=mission();return game.area===a?i:5}
function taskText(){
 const [m,a,i,desc]=mission()
 if(m>40&&!game.order41)return desc
 if(game.roam)return L('Toca aqui para retomar a missão.','Tap to resume the story.')
 return game.area===a?desc:label(5)+' → '+region(a)+' · '+desc
}
function chapterName(){
 const [m]=mission()
 return game.roam||m>40?region():missionCode(m)+' · '+headlines()[m-1]
}
function signal(){
 for(const i of [0,.52]){tone(394,.97,.092,i,1.035);tone(521,1,.058,i,1.02);tone(790,.8,.015,i,1.05)}
}
function sampleTape(i){
 if(i===0)signal()
 if(i===1){tone(1046,.31,.052,0,.66);tone(830,.38,.033,.24,1.2)}
 if(i===2){tone(1468,.47,.085);tone(2172,.3,.018,.02);tone(1468,.43,.062,.19)}
}
const closeCard=()=>btn('play',L('Voltar','Back'))
const storyBtn=(id,pt,eng,gold=true)=>btn('q-'+id,L(pt,eng),gold?'gold':'')
function talk(title,pt,eng,...opts){return panel(title,speech(L(pt,eng))+row(closeCard(),...opts),'dialog')}
function keep(page='play',msg=''){
 waypoint=-1;save();show(page);if(msg)note(msg)
}
function respect(){return 3*[...game.errands.toString(2)].filter(x=>x==='1').length+(game.beds===2?8:0)+(game.rattle?8:0)+(game.jobs?5:0)}
function book(){
 const g=game,[m,a,i]=mission()
 const done=[
  g.trust===1?L('Bina guardou a mala. O bilhete tem a letra A.','Bina kept the case. The ticket bears an A.'):L('Ficaste com a mala. Bina guardou a fotografia.','You kept the case. Bina has the photo.'),
  L('A mala era da locutora Rosa. Safina conhece estes furos.','The case belonged to Rosa. Safina knows these punch marks.'),
  L('As duas etiquetas encaixam no bilhete.','Both labels fit the ticket.'),
  g.answer===1?L('Celina confidenciou que o rapaz é Dário, seu irmão.','Celina confided the boy is her brother Dário.'):L('O livro da banca identifica Dário, irmão de Celina.','The register identifies Celina’s brother Dário.'),
  L('O rodapé da estação tem um quadrado azul.','The station skirting has a blue square.'),
  L('O relógio de Mossuril anda para trás.','The clock in Mossuril runs backwards.'),
  L('A campainha foi gravada na rádio de Nampula.','The bell was recorded at Nampula radio.'),
  L('Montagem confirmada. Um recado aponta para Nacala.','Edited tape confirmed. A message points to Nacala.')
 ].concat(itinerary().map(r=>r[8]),game.record?recordSummary():'',game.invite?dondoSummary():'',game.session?beiraSummary():'',game.correction?saraSummary():'',game.glass===15?glassSummary():'',game.recital?pierSummary():'',game.reply?maxixeSummary():'',game.review?xaiSummary():'',game.dishes===15?ckSummary():'',game.credit?mtSummary():'',game.verdict?mpSummary():'',game.funding?mpBudgetSummary():'',game.voiceChoice?archiveSummary():'',game.leg32===4?homeSummary():'',game.heard33===3?hall33Summary():'',game.phase34===4?radio34Summary():'',game.stance35?pier35Summary():'',game.aid36?mail36Summary():'',game.free37?result37():'',game.answer38?result38():'',game.vote39?result39():'',game.memory40?result40():'')
 return panel(L('Diário de viagem','Travel journal'),'<div class="folio"><b>'+region()+'</b><span>'+L('Respeito','Respect')+' '+trustScore()+'/100</span></div>'+endLink41()+link42()+routeLink40()+mail36Link()+pier35Link()+radio34Link()+hall33Link()+homeLink()+dispatch()+btn('hall-album',L('Postais do bairro','Neighbourhood postcards')+' · '+collectionCount()+'/24','full')+(game.area===16&&game.errands&8192?btn('bay-replay',L('♫ Janelas do Chiveve','♫ Chiveve windows'),'full'):'')+mpReplay()+mtReplay()+ckReplay()+xaiReplay()+maxixeReplay()+pierReplay()+lagoonReplay()+shirtLink()+sketchLink()+currentCard()+'<ol class="chapters">'+headlines().map((t,j)=>'<li class="'+(j+1===m?'now':'')+'"><b>'+(j+1<m?'✓ ':'') +missionCode(j+1)+' · '+t+'</b>'+(j+1<=m?'<small>'+(j+1<m?done[j]:taskText())+'</small>':'')+'</li>').join('')+'</ol>'+
 (g.broadcast?btn('q-end',L('Rever o final do Acto I','Replay the Act I ending'),'gold full'):'')+
 '<h2>Entreáguas</h2><p class="mini">'+(g.beds===2?'✓ ':'')+L('S01 · O mapa da Lia — ','S01 · Lia’s map — ')+(g.beds===1?'Lia':'Bina')+'<br>'+(g.rattle?'✓ ':'')+L('S02 · A mala que canta — Músico','S02 · The singing case — Musician')+'</p>'+
 (g.bike?'<p class="mini">'+L('Bicicleta gratuita em Transportes.','Free bicycle in Transport.')+'</p>':'')+
 row(closeCard(),btn('roam',g.roam?L('Mostrar missão','Track story'):L('Explorar livremente','Free roam')),btn('map',L('Mapa','Map'),'gold')),'center journal')
}
function departures(){return travelDesk()}
// Commit the destination only after disembarking. No timers or lock on input.
let arrival46=''
function align46(){
 const g=game,deck=deckLevel(g.x,g.z)
 step=walkMix=speedBlend=jump=lift=stomp=footTimer=0
 cancelMotion()
 hero.root.position.set(g.x,deck,g.z)
 hero.root.rotation.y=pi-g.yaw
 hero.pose(0,0,0,0,g.seconds);hero.spot.scale.setScalar(1)
 playerCamera45(g,deck,0);camera.updateMatrixWorld()
}
function arrivalCard46(from,to,pier){
 const line=link46(from,to,pier)
 const time=game.dayMinute<0?'':' · '+clockText()
 return '<aside class="land46" role="status"><div><small>'+region(from)+' &nbsp;→&nbsp; '+line+time+'</small><strong>'+region(to)+'</strong></div></aside>'
}
function travel(area,via=''){
 if(area===game.area||!Number.isInteger(area)||area<0||area>23)return
 const from=game.area,pier=via==='pier'&&from+area===37&&(from===18||from===19)
 resetLocal();park();game.area=area;game.yaw=0;building=false;tilt=game.first?.08:.25
 if(pier){game.x=0;game.z=59.66;game.yaw=pi}
 else if(town())townSpawn()
 else if(area===1){game.x=-36;game.z=20;game.yaw=-pi/2}
 else{game.x=0;game.z=24}
 relight()
 if(!pier)recover()
 align46()
 arrival46=arrivalCard46(from,area,pier)
 keep('play',pier?L('Segue pelo cais até à avenida.','Follow the pier to the avenue.'):'')
}
function storyPage(next){
 const g=game
 if(next==='district42')return board42()
 if(next==='round42'&&round42)return playPage42()
 const detail=endPage41(next)||last40Page(next)||mail36Page(next)||pier35Page(next)||radio34Page(next)||hall33Page(next)||homePage(next)||mpPage(next)||mtPage(next)||ckPage(next)||xaiPage(next)||maxixePage(next)||pierPage(next)||lagoonPage(next)||casePage(next)||beiraPage(next)||dondoPage(next)||manicaPage(next)||lifePage(next)||helpPage(next)||northPage(next);if(detail)return detail
 if(next==='book')return book()
 if(next==='ferry')return departures()
 if(next==='case')return talk('Entreáguas   /   05h17','Há um rapaz na fotografia. Dentro da cassete encontras um bilhete sem destino. No verso, alguém desenhou o relógio da torre. Será uma pista?','A train whistle? There have never been tracks here. A net caught a case with a ticket to nowhere, a photo and a cassette dated today.',storyBtn('case','Recolher a mala','Retrieve suitcase'))
 if(next==='tower')return talk('05h17','Os ponteiros pararam. No verso do bilhete, alguém desenhou este relógio com duas datas. Uma é de há doze anos. A outra é hoje.','The hands have stopped. On the ticket someone drew this clock twice. One date is twelve years ago. The other is today.',storyBtn('clock','Copiar o desenho','Copy sketch'))
 if(next==='bina'){
 const offer=!g.beds?storyBtn('bed','Ajudar no centro','Help at the centre',false):null
 if(g.bagFound&&g.clock&&!g.trust)return talk(L('Bina · Centro Comunitário','Bina · Community Centre'),'O meu relógio também parou às 05h17. A fita diz «Não deixem a carruagem zero chegar vazia». Este A é da Amina. Vive na Ilha. Queres que guarde a mala?','My clock stopped at 05:17 too. The tape says “Don’t let carriage zero arrive empty.” A stands for Amina on the island. Shall I keep the case?',storyBtn('trust1','Guardar com Bina','Leave with Bina'),storyBtn('trust2','Levar a mala','Take the case',false),...(offer?[offer]:[]))
 return talk('Bina',g.beds===1?'Leva a caixa de lápis à Lia. Está à esquerda da torre.':g.beds===2?'A Lia já desenhou metade do cais! Viste o músico na banca amarela?':g.trust?'A Amina conhece o fecho da mala. Apanha o barco para a Ilha no pontão. Também podes ajudar a Lia.':'Investiga a mala no pontão e compara o bilhete com o relógio da torre. Depois volta aqui.',g.beds===1?'Bring the pencils to Lia, left of the tower.':g.beds===2?'Lia has drawn half the pier! Seen the musician at the yellow stall?':g.trust?'Amina knows that clasp. Take the boat to the island. You can also help Lia.':'Check the case on the pier and compare the ticket with the clock. Then come back.',...(offer?[offer]:[]),btn('guidebook',L('Ver pista','See hint')))
 }
 if(next==='bed')return talk('S01 · Bina','A chuva estragou o mapa do cais. A Lia vai redesenhá-lo para os passageiros. Podes preparar os materiais?','Rain ruined our pier map. Lia will redraw it for the passengers. Can you prepare her supplies?',storyBtn('room','Separar lápis','Sort pencils'),storyBtn('screen','Juntar papel e lápis','Pack paper and pencils',false))
 if(next==='lia')return talk('Lia',g.beds===1?'Trouxeste os lápis? Vou começar pela torre. Sabias que daqui se vê uma segunda data no relógio?':'Vou desenhar um mapa para os passageiros. A Bina coordena a oficina de desenho no Centro Comunitário.',g.beds===1?'Got the pencils? I’ll start with the tower. Did you spot the second date on its clock?':'I’m drawing a map for travellers. Bina runs the art class at the community centre.',...(g.beds===1?[storyBtn('lia','Entregar materiais · 45 MT','Hand over supplies · 45 MT')]:[]))
 if(next==='music')return talk('S02 · '+L('A mala que canta','The singing case'),g.rattle?'O chocalho já é teu. Toca comigo?':'Trocaram as malas. A minha soa assim, duas pancadas curtas e uma longa. Escolhe pelo desenho ou pelo som.',g.rattle?'The shaker is yours. Play along?':'The bags got mixed up. Mine has two short beats and a long one. Use the pattern or listen.',storyBtn('listen','Ouvir','Listen',false),...(g.rattle?[]:[storyBtn('wrong','— • •','— • •'),storyBtn('right','• • —','• • —'),storyBtn('wrong2','• — •','• — •')]))
 if(next==='arrival')return panel('Entreáguas   /   05h17','<h2>'+identity()+'</h2><p>'+L('É o teu primeiro dia de reportagem a solo. A Sara pediu-te o som da vila a acordar.','It’s your first solo assignment. Sara wants the sound of the village waking up.')+'</p><p>'+L('Um comboio apita em Entreáguas. Aqui nunca houve carris. A Bina corre do Centro Comunitário até ao cais.','A train whistles in Entreáguas. There have never been tracks here. Bina runs down from the community centre.')+'</p><blockquote>'+L('«A rede trouxe uma mala! Reconheço a letra da Rosa. Ela desapareceu há doze anos… porque é que a etiqueta tem a data de hoje?»','“A suitcase in the net! I know Rosa’s handwriting. She disappeared twelve years ago… why is the tag dated today?”')+'</blockquote>'+row(btn('roam',L('Explorar primeiro','Explore first')),btn('play',L('Investigar','Investigate'),'gold')),'dialog')
 if(next==='letter')return talk('Amina','Reconheço o fecho. Esta mala era da Rosa, a locutora que desapareceu há doze anos. Não quero falar aqui. Reconheces a banca da Celina pelo toldo amarelo?','I recognise that clasp. Rosa, the radio host who disappeared twelve years ago, owned this case. Not here. Can you find Celina’s yellow awning?',storyBtn('met',g.stall?'Já conheço a banca':'Vou procurá-la',g.stall?'I know the stall':'I’ll look for her'))
 if(next==='stall')return talk('Celina','Viste os cestos vazios? A Safina usa etiquetas furadas como esse bilhete. Mostra este talão à Amina.','See the empty baskets? Safina punches her labels just like that ticket. Show this slip to Amina.',storyBtn('stall','Guardar o talão','Save the slip'))
 if(next==='receipt')return talk('Celina   /   '+L('Duas pesagens','Two weighings'),'A caixa vazia pesa o mesmo nas duas balanças. Mas esta linha do recibo é para um passageiro. Na foto há um rapaz sentado no chão do barco.','The empty box weighs the same on both scales. But this line on the receipt is for a passenger. The photo shows a boy sitting on the boat floor.',storyBtn('private','Perguntar em privado','Ask privately'),storyBtn('ledger','Ver o livro da banca','Read the ledger',false))
 if(next==='photo')return talk('Celina',g.answer===1?'É o Dário, meu irmão. Pediu-me para te dizer que guardou o outro bilhete. A varanda atrás dele é da Lina.':'O registo identifica o Dário, irmão da Celina. No verso, a morada da oficina da Lina.',g.answer===1?'That’s Dário, my brother. He says he kept the other ticket. Behind him is Lina’s balcony.':'The register identifies Celina’s brother Dário. Lina’s address is on the back.')
 if(next==='model'){
 const order=[L('Piso','Floor'),L('Paredes e fachada','Walls and front'),L('Telhado','Roof')]
 return panel('Lina   /   '+L('Maquete','Scale model'),'<p>'+L('Esta madeira veio de uma estação desmontada. Alinha as peças de baixo para cima para leres a marca. A maquete não gasta materiais.','This wood came from a dismantled station. Fit the pieces from bottom to top to see its mark. The model costs nothing.')+'</p><div class="model step'+g.modelStep+'"><i></i><i></i><i></i></div>'+[2,0,1].map(j=>j>=g.modelStep?btn('q-model'+j,order[j],'full'):'').join('')+closeCard())
 }
 if(next==='mark')return talk('Lina','Um quadrado azul no rodapé. A guia Zena tem uma cópia deste símbolo no miradouro da fortaleza.','A blue square on the skirting. Zena has a copy at the fort lookout.')
 if(next==='fortCode')return talk('Zena   /   '+L('Fortaleza','Fort'),'A marca do rodapé encaixa no desenho desta varanda. Vês a ponte? Na margem do papel lê-se «O relógio de Mossuril anda para trás». Procura o Salimo.','The mark fits this sketch of a balcony. See the bridge? The margin reads “The clock in Mossuril runs backwards.” Look for Salimo.',storyBtn('blue','Guardar o desenho','Keep sketch'))
 if(next==='salimo')return talk('Salimo',g.stamps===7?'Os horários não batem. Admito, gravei a campainha de uma emissão de ontem na rádio de Nampula. Podes ficar com a bicicleta.':'A bicicleta desceu a rua sozinha com uma encomenda da Rosa! Confere o carimbo, a tábua das marés e a fita da caixa. Podes usar a minha bicicleta ou caminhar.',g.stamps===7?'The times do not match. I recorded the bell off yesterday’s Nampula broadcast. You can borrow the bike.':'A bicycle rolled down the road with Rosa’s parcel! Check the stamp, tide gauge and ribbon. Ride my bicycle or walk.',...(g.stamps===7?[storyBtn('bike','Guardar a frequência','Save frequency')]:[storyBtn('ride','Pedalar','Cycle'),storyBtn('walk','Seguir a pé','Walk',false)]))
 if(next==='sara')return talk('Sara   /   Rádio 91.7','Esta é a voz da Rosa. Ela anuncia um comboio de Nacala a Maputo sem mudar de linha. Reconstitui os três cortes no estúdio. Repara no segundo som.','This is Rosa’s voice. She announces a direct train from Nacala to Maputo. Rebuild the three cuts in the studio. Listen for the second sound.',storyBtn('hear','Ver a fita','Inspect tape'))
 if(next==='tape'){
 const names=[L('Apito','Whistle'),L('Gaivota','Gull'),L('Campainha','Bell')]
 return panel(L('Mesa de montagem','Mixing desk'),'<p>'+L('Ordena os cortes do mais antigo ao mais recente. Cada botão toca o som e tenta encaixá-lo.','Order the cuts from earliest to latest. Each button plays a sound and tries to splice it in.')+'</p><div class="spools">'+[0,1,2].map(i=>'<b>'+(i<g.tracks?'✓':'0'+(i+1))+'</b>').join('')+'</div>'+[1,2,0].map(i=>btn('q-clip'+i,'▶　00:0'+(i*3+1)+'　'+names[i],i<g.tracks?'full gold':'full')).join('')+closeCard())
 }
 if(next==='rail')return panel('Sara   /   05h17','<div class="raillist"><span>Nacala ━ Nampula ━ Cuamba</span><span>Beira ━ Dondo ━ Chimoio</span><span>Maputo ━ Chókwè</span></div><p>'+L('Uma gaivota numa estação de montanha. Três redes diferentes. O que ouves nesta cassete?','A gull at a mountain station. Three different networks. What are you hearing?')+'</p>'+btn('q-direct',L('Um comboio directo','One direct train'),'full')+btn('q-edit',L('Várias gravações coladas','Several recordings spliced together'),'full')+closeCard())
 if(next==='decision')return talk('Sara','Alguém montou a voz da Rosa. Posso anunciar que procuramos testemunhas ou deixar um contacto reservado. Tu decides.','Someone edited Rosa’s voice. I can ask for witnesses on air or leave a private contact. You decide.',storyBtn('public','Anunciar na rádio','Go on air'),storyBtn('quiet','Contacto reservado','Private contact',false))
 if(next==='finale')return panel(L('Fim do Acto I','End of Act I'),'<h2>05h17   /   '+L('A voz de ontem','Yesterday’s voice')+'</h2><p>'+(g.broadcast===1?L('O telefone toca onze vezes. Dez pessoas reconhecem a voz. A última só diz…','Eleven calls. Ten recognise the voice. The last one simply says…'):L('À porta do estúdio, alguém deixa um envelope sem nome. Lá dentro há uma única frase.','Someone leaves an unsigned envelope outside the studio. It contains a single sentence.'))+'</p><blockquote>'+L('«Em Nacala, a plataforma flutua. Não procures carris.»','“In Nacala the platform floats. Don’t look for tracks.”')+'</blockquote><p class="mini">'+L('Acto II disponível. Apanha o comboio para Nacala-Porto no terminal de Nampula.','Act II is open. Take the train to Nacala-Porto from the Nampula terminal.')+'</p>'+row(btn('book',L('Diário','Journal')),btn('play',L('Continuar a explorar','Keep exploring'),'gold')))
 if(next==='oldBlue')return talk('Zena', 'Já encontraste o Azul do Índico. Na cópia do teu desenho vejo uma frase sobre o relógio de Mossuril. Procura Salimo por lá.', 'You already found Indian Ocean blue. Your sketch mentions a clock in Mossuril. Look for Salimo there.',storyBtn('blue','Guardar a pista','Keep clue'))
 if(next==='supply')return panel('Lina   /   '+L('Oficina','Workshop'),'<p>'+L('Recolhe madeira caída na mata de Mossuril. No estaleiro da Baía do Pomar há argila e fibra. As ferramentas são emprestadas.','Gather fallen timber in the Mossuril grove. Get clay and fibre at the Orchard Bay yard. Tools are provided.')+'</p>'+line(L('Madeira','Timber'),g.wood+' / 12')+line(L('Argila','Clay'),g.clay+' / 6')+line(L('Fibra','Fibre'),g.fibre+' / 4')+row(closeCard(),storyBtn('craft','Fabricar as seis peças','Make six parts')))
 if(next==='yard')return panel(L('Estaleiro','Boat yard'),row(closeCard(),storyBtn('gather','Recolher argila e fibra','Collect clay and fibre'),btn('freebuild',L('Blocos','Blocks'))))
 return ''
}
function townAction(i){
 if(game.reports===25&&game.area===2&&i===2)return show('radio34')
 if(game.reports===24&&game.area===2&&i===2)return show('hall33')
 if(game.reports===23&&game.leg32>0&&game.area===homeAreas[game.leg32]&&i===homePoint[game.leg32])return show('home32')
 if(game.area>=5)return northInteract(i)
 if(i===5)return show('ferry')
 if(game.area===2){
  if(i===0&&game.bagFound)return show('book')
  if(i===0)signal()
  return show(['case','tower','bina','music','lia'][i])
 }
 if(game.area===3){
  if(i===0)return show('salimo')
  if(i===4){game.wood=Math.min(12,game.wood+4);hammer();return keep('play',L('Madeira · ','Timber · ')+game.wood+'/12')}
  game.stamps|=1<<(i-1);sampleTape(i-1)
  return keep('play',[L('Carimbo · ontem, 17h05','Stamp · yesterday, 17:05'),L('Maré alta · 05h17','High tide · 05:17'),L('Fita · Rádio 91.7','Ribbon · Radio 91.7')][i-1])
 }
 if(i===0)return show(game.broadcast?'finale':'sara')
 if(i===1)return show(game.broadcast?'finale':game.tracks===3?'rail':'tape')
 if(i===2){signal();return note(L('91.7 · Repete-se um apito.','91.7 · A whistle repeats.'))}
 if(i===3)return game.broadcast?show('finale'):game.tracks===3?show('rail'):note(L('Três linhas separadas. Ouve a fita no estúdio.','Three separate lines. Check the studio tape.'))
 return show('ferry')
}
let riding=false
function questAction(a){
 const g=game,k=Number(a.slice(-1))
 if(a.startsWith('go'))return travel(Number(a.slice(2)))
 if(a.startsWith('model')){
  if(k!==g.modelStep)return note(L('Começa pela base.','Start from the base.'))
  g.modelStep++;hammer();return keep(g.modelStep===3?'mark':'model')
 }
 if(a.startsWith('clip')){
  sampleTape(k)
  if(k<g.tracks)return
  if(k!==g.tracks)return note(L('Há um corte anterior. Confere os segundos.','An earlier cut is missing. Check the times.'))
  g.tracks++;return keep(g.tracks===3?'rail':'tape')
 }
 switch(a){
 case 'case':g.bagFound=true;signal();break
 case 'clock':g.clock=true;break
 case 'trust1':case 'trust2':g.trust=k;break
 case 'bed':return show('bed')
 case 'room':case 'screen':g.beds=1;return keep('play',L('Leva os lápis à Lia, à esquerda da torre.','Give Lia the pencils left of the tower.'))
 case 'lia':if(g.beds===1){g.beds=2;g.coins+=45;chime(true)}return keep('play','S01  ·  +45 MT')
 case 'listen':tone(410,.12,.1);tone(410,.12,.1,.22);tone(410,.65,.09,.44);return
 case 'wrong':case 'wrong2':return note(L('O som longo é o último.','The long note comes last.'))
 case 'right':g.rattle=true;return keep('play',L('S02 · Chocalho recebido','S02 · Shaker received'))
 case 'met':g.met=true;if(g.cargo||g.jobs||g.request)g.stall=true;break
 case 'stall':g.stall=true;break
 case 'private':case 'ledger':g.answer=a==='private'?1:2;return keep('photo')
 case 'blue':g.blueMark=true;g.blue=true;drawHome(g);break
 case 'ride':case 'walk':g.startedRide=true;park();riding=a==='ride';break
 case 'bike':g.bike=true;g.startedRide=true;break
 case 'mount':return rideSelect(riding?0:1)
 case 'hear':g.heard=true;break
 case 'direct':return note(L('As três redes não se tocam.','The three networks do not meet.'))
 case 'edit':return show('decision')
 case 'public':case 'quiet':
  if(mission()[0]!==8)return note(L('Resolve as pistas anteriores no diário.','Finish the earlier clues in the journal first.'))
  g.broadcast=a==='public'?1:2;signal();return keep('finale')
 case 'report':return show('receipt')
 case 'end':return show('finale')
 case 'gather':g.clay=Math.min(6,g.clay+2);g.fibre=Math.min(6,g.fibre+2);return keep('play',L('Argila ','Clay ')+g.clay+'/6 · '+L('Fibra ','Fibre ')+g.fibre+'/4')
 case 'craft':
  if(g.bought||g.wood<12||g.clay<6||g.fibre<4)return note(L('Ainda faltam materiais.','Materials still needed.'))
  g.wood-=12;g.clay-=6;g.fibre-=4;g.bought=g.crafted=true;hammer();break
 }
 keep()
}

// Contextual help uses the same objective as the map. It never grants rewards.
function missionCode(m){return 'M'+String(m).padStart(2,'0')}
function trailHint(){
 const g=game,[m,a,i]=mission()
 if(m>40)return L('No diário podes voltar à rede de transportes e escolher onde viver.','Open your journal for transport jobs and a choice of home.')
 if(m===40)return L('A vaga é gratuita. Usa E em cada paragem.','The seat is free. Use E at each stop.')
 if(m===39)return L('Testa os três serviços e confirma as garantias na praça.','Test the three services and confirm the safeguards at the square.')
 if(m===38)return L('Leva o desenho da torre à cabine dois. Faz as três perguntas e lê ou ouve a fita integral.','Bring the drawing to booth two. Ask all three questions and read or listen to the tape.')
 if(m===37)return L('Abre J e escolhe M37. Segue as etapas com E. Garante o regresso gratuito.','Open J and choose M37. Use E at each stop. Keep the free trip back.')
 if(m===36)return L('Abre J para viajar à Baía do Pomar. Usa E junto da Safina e procura as cartas sem resposta.','Open J to reach Orchard Bay. Use E near Safina to find unanswered letters.')
 if(m===35)return L('Usa J para chegar à Ilha. O registo da oficina corresponde à segunda campainha. Devolve-o no cais.','Use J to reach the island. Find the workshop record for the second bell. Return it at the pier.')
 if(m===34)return L('Abre a rádio em J. O relógio da rua adianta sete minutos. Podes ler todas as pistas sem som.','Open the radio in J. The street clock runs seven minutes fast. All clues are available without sound.')
 if(m===33)return L('Abre J para preparar a assembleia. Para ouvir os três participantes, usa E junto da Bina em Entreáguas.','Open J to prepare. Use E near Bina in Entreáguas for the three speeches.')
 if(m===32)return L('Abre J e escolhe o bilhete de regresso. Na Beira, confere o código B · 17.','Open J and choose the return ticket. In Beira, check code B · 17.')
 if(m===1&&g.jobs&&!g.trust)return L('A entrega já foi paga. Lê o recado da Bina aqui ou vai ao cais de Entreáguas. O saldo e a casa ficam contigo.','Already paid. Read Bina’s message here or visit Entreáguas pier. Your wallet and house are safe.')
 if(g.area!==a)return L('Podes explorar à vontade. Para continuar, segue a linha até ao ponto ','Explore freely. To continue, follow the line to ')+label(5)+L('. Usa E e escolhe ','. Use E and choose ')+region(a)+'.'
 if(m===31)return L('Na cabine à direita da estação, cruza as três provas. A lista distingue a espera da chegada.','At the booth to the right of the station, compare three sources. The log distinguishes waiting from arrival.')
 if(m>=29)return mpHint(g)
 if(m===28)return mtHint(g)
 if(m===27)return ckHint(g)
 if(m===26)return xaiHint(g)
 if(m===25)return maxixeHint(g)
 if(m===24)return pierHint(i)
 if(m===23)return glassHint(i)
 if(m===22)return saraHint(i)
 if(m===21)return beiraHint(i)
 if(m===20)return dondoHint(i)
 if(m===19)return manicaHint(i)
 if((m===17||m===18)&&!(marks(g)&1))return L('Fala com ','Meet ')+label(0)+L(' antes de comparar as três provas.',' before comparing the three clues.')
 if(m===17||m===18)return i?L('Segue o marcador, usa E e guarda a pista. A ponte liga as duas margens.','Follow the marker, press E and save the clue. The bridge joins the banks.'):L('Volta a falar com ','Talk again to ')+label(0)+L(' para comparar as provas.',' to compare your clues.')
 if(m===1)return [L('Procura a mala castanha à direita do pontão. Aproxima-te e usa E ou o botão amarelo.','Look to the right of the pier for a brown case. Get close and press E or tap the yellow button.'),L('Atravessa a praça até à torre. Confere os ponteiros e copia o desenho.','Cross the square to the tower. Check the hands and copy the sketch.'),L('Bina trabalha debaixo do toldo verde do Centro Comunitário. Escolhe quem guarda a mala.','Bina is under the green awning of the community centre. Decide who keeps the case.')][i]
 if(m===2)return i===1?L('A banca amarela fica à direita da rua. Pede o talão à Celina e volta à Amina.','The yellow stall is on the right. Get Celina’s slip, then return to Amina.'):L('Procura o lenço azul da Amina à esquerda da saída do pontão. Fala com ela.','Look for Amina’s blue headwrap to the left of the pier exit. Talk to her.')
 if(m===3)return !g.harvest?L('Fala primeiro com Safina. As mangueiras serão marcadas uma de cada vez.','Speak to Safina first. The mango trees will be marked one by one.'):L('Recolhe o cesto junto ao tronco marcado. Depois do segundo cesto regressa à Ilha.','Pick up the basket by the marked trunk. Return to the island after the second basket.')
 if(m===4)return g.jobs?L('Os 150 MT já estão no saldo. Escolhe como investigar o recibo. A fotografia aponta para a oficina da Lina.','You already received 150 MT. Choose how to investigate the receipt. The photo points to Lina’s workshop.'):L('Entrega os dois cestos à Celina, na banca amarela do mercado. Depois compara a fotografia e o recibo.','Deliver the baskets to Celina under the yellow market awning. Then compare the photo with the receipt.')
 if(m===5)return g.bought?L('No talhão, coloca as seis peças. Se preferires, usa a maquete da oficina.','Place all six parts at the plot, or use the model in the workshop.'):L('A Lina fica depois do mercado. Na oficina, escolhe Maquete grátis e monta de baixo para cima. Também podes comprar ou fabricar a casa.','Go past the market to Lina. Pick Free model and work from the ground up. You can also buy or craft the house.')
 if(m===6)return L('Vai até ao fim da rua, para lá do talhão. Compara o desenho junto à fortaleza.','Follow the road past the plot. Compare the sketch at the fort.')
 if(m===7)return i?L('Confere o ponto indicado. Podes percorrer as três paragens em qualquer ordem.','Check the marked stop. Visit all three in any order.'):L('Fala com Salimo ao pé da bicicleta. Podes fazer o percurso a pé.','Talk to Salimo by the bicycle. You can also walk the route.')
 if(m===8)return i===1?L('Ordena os cortes pelos segundos, do menor para o maior.','Sort the clips by time, earliest first.'):i===3?L('Observa onde os carris terminam antes de escolher a resposta.','Check where the tracks end before answering.'):L('A Sara está à esquerda da torre da rádio.','Sara stands left of the radio tower.')
 return northHint()
}
function currentCard(){
 const g=game,[m,a,i,goal]=mission(),finished=m>40
 return '<div class="current"><strong>'+ (finished?L('Campanha concluída','Campaign complete'):missionCode(m)+' · '+headlines()[m-1])+'</strong>'+threadCard(m)+'<p>'+region(a)+' · '+goal+'</p><small>'+trailHint()+'</small>'+
 (!g.trust&&g.jobs?btn('brief',L('Ler o recado da Bina','Read Bina’s message'),'full'):'')+
 (m===4&&g.jobs?btn('q-report',L('Investigar o recibo','Examine receipt'),'gold full'):'')+
 (m===6&&g.blue?btn('oldBlue',L('Consultar o desenho','Check sketch'),'gold full'):'')+
 row(...(finished?[]:[btn('track',L('Seguir missão','Track quest'),'gold')]),btn('map',L('Ver mapa','View map')) )+'</div>'
}
function helpPage(next){
 const g=game
 if(next==='guidebook'||next==='followup'){
  const t=next==='guidebook'?L('Próximo passo','Next step'):L('Amina · Entrega concluída','Amina · Delivery complete')
  return panel(t,(next==='followup'?'<p>'+L('A Celina já recebeu as mangas e pagou os 150 MT. Vê a pista que tens agora.','Celina has the mangoes and paid you 150 MT. Check your next clue.')+'</p>':'')+currentCard()+row(closeCard(),btn('book',L('Abrir diário','Open journal'))))
 }
 if(next==='brief')return talk('Bina · Entreáguas','Às 05h17 veio uma mala na rede. Conferi a hora na torre. A Amina reconheceu a mala da Rosa e os furos do bilhete nas etiquetas da fruta que entregaste. Guardei o original. A Celina tem a fotografia.','At 05:17 a case washed up in the net. I checked the tower. Amina recognised Rosa’s bag and the ticket holes in the fruit labels you delivered. I kept the original. Celina has the photo.',btn('recap',L('Juntar as pistas','Connect clues'),'gold'))
 if(next==='legacy')return panel(L('A tua partida continua','Your save continues'),'<p>'+L('Esta partida começou na Ilha, antes do prólogo de Entreáguas. Mantivemos o saldo, a casa e as entregas.','This save started on the island before the Entreáguas prologue. We kept your balance, house and deliveries.')+'</p>'+line(region(),money())+(g.jobs?btn('brief',L('Receber as pistas da Bina','Get Bina’s clues'),'full gold'):'')+btn('prologue',L('Ir a Entreáguas','Travel to Entreáguas'),'full')+btn('stay',L('Ficar aqui','Stay here'),'full'))
 return ''
}
function followStory(){
 game.tracking=game.roam=false;waypoint=-1;building=false
 if(game.area===18&&[1,2,3].includes(goalIndex()))park()
 if(game.area===15&&[2,3].includes(goalIndex()))park()
 if(game.area===14&&[0,2,3].includes(goalIndex()))park()
 const [u,w]=findRoute(goalIndex())[1]||locations()[goalIndex()]
 if(Math.hypot(u-game.x,w-game.z)>.1)game.yaw=Math.atan2(u-game.x,game.z-w)
 keep('play',taskText())
}
function aminaTalk(){
 const s=game
 if(s.jobs)return show('followup')
 if(s.cargo)return show('reminder')
 if(s.request)return show('guidebook')
 if(!s.trust)return show('guidebook')
 if(!s.met)return show('letter')
 if(!s.stall)return show('guidebook')
 return show('amina')
}
function finishDelivery(){
 const s=game
 if(!s.cargo||s.jobs)return
 Object.assign(s,{stall:true,met:true,cargo:false,request:false,harvest:0,jobs:1,coins:s.coins+150})
 delivery.visible=true
 chime(true);keep('receipt',L('Entrega concluída · +150 MT','Delivery complete · +150 MT'))
}

// The second leg keeps separate evidence for each stop, even on an early visit.
// [city, contact, title, introduction, three field notes, question, options, solution, discovery]
const localizedTrips=[]
function itinerary(){return localizedTrips[+en]??= [
 ['Nacala-Porto','Yara',L('A plataforma que flutua','A floating platform'),
 L('Há um número debaixo da barca. Segue a bóia no mar e fotografa a chapa, ou pede-me a fotografia.','There’s a number under that boat. Swim to the buoy to photograph the plate or ask me for a picture.'),
 [[L('Bóia','Buoy'),L('A chapa tem o número 17 e a assinatura de Nuru.','The plate reads 17 and bears Nuru’s name.')],[L('Barca','Launch'),L('Na proa da barca está pintado o número 17.','Number 17 is painted on the bow.')],[L('Bilhete','Ticket'),L('O bilhete 17 foi usado por doze pessoas no mesmo dia.','Twelve people used ticket 17 on the same day.')]],
 L('O que identifica o número 17?','What does number 17 identify?'),[L('Um assento','A seat'),L('Uma equipa de transporte','A transport crew'),L('Uma hora de partida','A departure time')],1,
 L('A plataforma era uma barca de serviço. Nuru expõe a fotografia da equipa em Pemba.','The platform was a service boat. Nuru has a photo of the crew in Pemba.')],
 ['Pemba','Nuru',L('Os rostos tapados','The covered faces'),
 L('Dário ofereceu dinheiro pela fotografia sem os panos. As pessoas autorizaram apenas os objectos. Ajuda-me a ordenar as legendas.','Dário offered money for the uncovered photo. The people authorised only their objects. Help sort the captions.'),
 [[L('Galeria','Gallery'),L('Um barco de madeira ocupa a primeira posição.','A wooden boat is first.')],[L('Autorização','Consent'),L('A segunda pessoa permite que se mostre apenas a chave.','The second person agreed to show only a key.')],[L('Retrato','Portrait'),L('A última autorização menciona uma árvore em miniatura.','The last release mentions a miniature tree.')]],
 L('Como expões os objectos sem revelar os rostos?','How do you display the objects while keeping faces private?'),[L('Barco, chave, árvore','Boat, key, tree'),L('Chave, árvore, barco','Key, tree, boat'),L('Árvore, barco, chave','Tree, boat, key')],0,
 L('A árvore foi esculpida pelo Ivo, de Montepuez. Ele guardou o correio da noite da cheia.','Ivo in Montepuez carved the tree. He kept the mail from the night of the flood.')],
 ['Montepuez','Ivo',L('O caminho das abelhas','The bee trail'),
 L('A chuva apagou o trilho do apicultor. Procura a árvore marcada e compara as caixas do abrigo.','Rain washed away the beekeeper’s trail. Find the marked tree and compare the shelter boxes.'),
 [[L('Trilho','Trail'),L('O guia desenhou uma folha sobre duas linhas.','The guide drew a leaf over two lines.')],[L('Árvore','Tree'),L('Fotografaste uma folha, duas linhas e uma estrela azul na casca.','Your picture shows a leaf, two lines and a blue star on the bark.')],[L('Abrigo','Shelter'),L('Há três caixas. A da estrela azul tem um selo que resistiu à chuva.','There are three boxes. The blue star seal survived the rain.')]],
 L('Que caixa devolves ao apicultor?','Which box belongs to the beekeeper?'),[L('A das duas folhas','Two leaves'),L('A do sol','The sun'),L('A da estrela azul','The blue star')],2,
 L('A caixa tem um carimbo de Cuamba num dia sem comboios. Ernesto guardou o livro de turnos.','The Cuamba postmark dates from a day with no trains. Ernesto saved the duty log.')],
 ['Cuamba','Ernesto',L('Duas horas certas','Two right times'),
 L('Aqui o relógio da rua adianta sete minutos. Compara os bilhetes com o quadro de turnos da estação.','The street clock runs seven minutes fast. Match the tickets to the station duty board.'),
 [[L('Cais','Pier'),L('No talão da travessia, o cais abriu às 05h10.','The crossing slip says the pier opened at 05:10.')],[L('Posto','Office'),L('No registo do posto, a troca de turno foi às 05h17.','The duty log records the shift change at 05:17.')],[L('Plataforma','Platform'),L('Na maquete, o comboio das 05h24 ficou na estação. Só os turnos mudaram.','On the model the 05:24 train stayed at the station. Only the shifts changed.')]],
 L('Que ordem respeita os três talões?','Which order matches the three slips?'),[L('Posto, cais, comboio','Office, pier, train'),L('Cais, posto, comboio','Pier, office, train'),L('Comboio, posto, cais','Train, office, pier')],1,
 L('As horas marcavam turnos. Um envelope destinado à Teresa, em Lichinga, traz a palavra «neve».','The times marked shifts. An envelope for Teresa in Lichinga says “snow”.')],
 ['Lichinga','Teresa',L('O lado B da neve','Side B of the static'),
 L('Neve é o nome que dávamos ao ruído da rádio. A capa da cassete rasgou-se. Junta as duas metades e ouve as pausas.','We called radio static snow. The cassette cover tore in half. Put it together and listen for the pauses.'),
 [[L('Estante','Shelf'),L('A metade esquerda da capa tem duas marcas curtas.','The left half has two short marks.')],[L('Arquivo','Archive'),L('A metade direita termina com uma linha longa.','The right half ends in a long line.')],[L('Leitor','Player'),L('Lado B • curto, curto, longo. É o ritmo ouvido no cais.','Side B • short, short, long. The same rhythm as the pier.')]],
 L('Que faixa coincide com a capa?','Which track matches the cover?'),['B   • • —','A   — • •','A   • — •'],0,
 L('Teresa reconheceu a voz do Dário. Uma folha de chá prensada no envelope aponta para Gurué.','Teresa recognised Dário. A pressed tea leaf inside points to Gurué.')],
 ['Gurué','Rosa Bela',L('A colheita fora de época','An early harvest'),
 L('Assinaram uma factura em meu nome. A data está errada. Ajuda-me a descobrir o que saiu do armazém.','Someone signed an invoice in my name. The date is wrong. Help me find what left the warehouse.'),
 [[L('Parcelas','Plots'),L('A parcela A não tinha folhas. B e C estavam em repouso.','Plot A had no leaves. B and C were resting.')],[L('Chuva','Rain log'),L('A chuva parou a colheita durante três dias, incluindo o dia da factura.','Rain halted picking for three days, including the invoice date.')],[L('Balança','Scales'),L('A caixa pesava 18 kg. O lote de chá pesa 6 kg e o fardo de cobertores pesa 18 kg.','The crate weighed 18 kg. Tea weighs 6 kg and the bundle of blankets 18 kg.')]],
 L('O que ia no lugar do chá?','What travelled instead of tea?'),[L('Chá da parcela A','Tea from A'),L('Caixas vazias','Empty boxes'),L('Cobertores','Blankets')],2,
 L('Escondiam ajuda entre mercadorias. A factura tem o desenho de uma ponte de Mocuba.','Relief supplies travelled among goods. The invoice shows a bridge in Mocuba.')],
 ['Mocuba','Ana',L('Uma ponte para dois lados','A bridge both ways'),
 L('Alguém fugiu com uma mala igual à tua. Atravessa a ponte e confere as marcas antes de acusar alguém.','Someone ran away carrying a case like yours. Cross the bridge and check the marks before blaming anyone.'),
 [[L('Forro','Lining'),L('As duas malas têm o mesmo forro de algodão.','The two cases have matching cotton linings.')],[L('Oficina','Workshop'),L('Há quarenta talões com o mesmo desenho de furos.','Forty slips have the same pattern of holes.')],[L('Costura','Seam'),L('Os remendos têm a mesma data e números de série diferentes.','The patches have the same date but different serial numbers.')]],
 L('Que explicação dás à portadora?','What do you tell the owner?'),[L('É a minha mala.','It’s my case.'),L('Foram feitas em conjunto.','They were made together.'),L('O forro é diferente.','The lining is different.')],1,
 L('Ana confirma que costuraram dezenas de malas nessa noite. Os talões vieram da gráfica do Bento em Quelimane.','Ana confirms dozens of cases were made that night. Bento printed the slips in Quelimane.')],
 ['Quelimane','Bento',L('O comboio que nunca partiu','The train that never left'),
 L('A Sara enviou-me a gravação. Se a Rosa tinha um comboio de Nacala a Maputo, como passou de uma linha para outra?','Sara sent the tape. If Rosa had a train from Nacala to Maputo, how did it change networks?'),
 [[L('Gráfica','Print shop'),L('05h10 · A primeira ligação atravessava água, sem ponte.','05:10 · The first link crossed water with no bridge.')],[L('Terminal','Terminal'),L('05h17 · A segunda levava quinze passageiros pela estrada.','05:17 · The second carried fifteen passengers by road.')],[L('Oficina','Workshop'),L('05h24 · O último mensageiro pedalou até à estação.','05:24 · The last courier pedalled to the station.')]],
 L('Completa as correspondências por ordem.','Fill in the connections in order.'),[L('Barco, chapa, bicicleta','Boat, minibus, bicycle'),L('Chapa, barco, comboio','Minibus, boat, train'),L('Bicicleta, comboio, chapa','Bicycle, train, minibus')],0,
 L('A Carruagem Zero era uma rede de pessoas. Cada uma guardava um lugar para quem não podia pagar. Em Tete ficou um bilhete por usar.','Carriage Zero was a network of people. Each saved a seat for someone unable to pay. In Tete one ticket went unused.')],
 ['Tete','Dalila',L('A margem riscada','The erased bank'),
 L('Doze anos à espera deste bilhete. Atravessa a ponte. Vê até onde a água subiu no mural e pergunta à família quem ficou no cais.','I waited twelve years for this ticket. Cross the bridge. Check the flood line on the mural and ask the family who was left behind.'),
 [[L('Mural','Mural'),L('A água cobriu o cais novo às 05h10. A seta aponta para o antigo.','Water covered the new pier at 05:10. An arrow points to the old one.')],[L('Cais antigo','Old pier'),L('O registo salta das 05h10 para as 05h24. Alguém raspou uma linha na margem oeste.','The log jumps from 05:10 to 05:24. Someone scraped off a line on the west bank.')],[L('Família','Family'),L('A mãe segurava duas passagens das 05h17. Só uma foi picada.','The mother held two tickets for 05:17. Only one was punched.')]],
 L('Qual é a viagem que falta no livro?','Which crossing is missing?'),['05h10','05h24','05h17'],2,
 L('Dalila encaixa o bilhete na página rasgada. «Foi o filho que atravessou. Veio hoje de Moatize, à tua procura.» Encontra Dário no terminal, junto à ponte.','Dalila fits the ticket to the torn page. “The son crossed. He came from Moatize today looking for you.” Meet Dário at the terminal near the bridge.')],
 ['Tete · Moatize','Dário',L('O lugar de Dário','Dário’s seat'),
 L('«A Horizonte diz que a Rosa escolheu quem ia no barco. Tens a fita? Há uma voz que não ouvi em doze anos.» Compara a gravação e a fotografia da Celina.','“Horizonte says Rosa picked the passengers. Do you have the tape? I haven’t heard that voice in twelve years.” Compare the recording and Celina’s photo.'),
 [[L('Fotografia','Photograph'),L('Celina reconheceu o irmão no barco. Na mão dele há um bilhete picado.','Celina recognised her brother aboard. He is holding a punched ticket.')],[L('Gravação','Recording'),L('Na fita uma mulher chama «Dá, agarra bem a mala!». Só a mãe o tratava assim.','On the tape a woman calls “Dá, hold on to that bag!” Only his mother used that name.')],[L('Passagem','Pass'),L('No verso do bilhete inteiro há a assinatura da mãe. O papel nunca passou pelo alicate do cais.','The intact ticket bears the mother’s signature. It was never punched at the pier.')]],
 L('De quem era o lugar vazio?','Whose seat was empty?'),[L('Da mãe de Dário','Dário’s mother’s'),L('Da Rosa','Rosa’s'),L('Do Dário','Dário’s')],0,
 L('Dário baixa a pasta da Horizonte. «Passei a vida a pensar que ela me tinha deixado ir sozinho.» Da dobra cai um recibo. A mãe pagou duas refeições em Chimoio no dia seguinte. Para quem era a segunda?','Dário lowers his Horizonte folder. “I thought she sent me away alone.” A receipt falls out. His mother paid for two meals in Chimoio the next day. Who was the other one for?')]
]}
const northCities=['Nacala-Porto','Pemba','Montepuez','Cuamba','Lichinga','Gurué','Mocuba','Quelimane','Tete','Chimoio','Dondo','Beira','Vilankulo','Inhambane','Maxixe','Xai-Xai','Chókwè','Matola','Maputo']
function northDefaults(){return {...windowDefaults(),...lagoonDefaults(),...pierDefaults(),...maxixeDefaults(),...xaiDefaults(),...ckDefaults(),...mtDefaults(),...mpDefaults(),...homeDefaults(),...hall33Defaults(),...radio34Defaults(),...pier35Defaults(),...mail36Defaults(),...last40Defaults(),...endDefaults41(),reports:0,notes:0,tete:0,chimoio:0,record:0,dusk:false,beira:0,disc:0,supply:0,session:0,dondo:0,invite:0,jersey:false,best:0,legacy:false}}
function caseNumber(g){return g.area===23?20:g.area===22?19:g.area===21?18:g.area===20?17:g.area===19?16:g.area===18?15:g.area===17?14:g.area===16?12:g.area===15?11:g.area===14?10:g.area===13&&g.reports>=9?9:g.area-5}
function marks(g,id=caseNumber(g)+5){return id===36?(g.memory40?15:0):id===35?(g.vote39?15:0):id===34?(g.answer38?15:0):id===33?(g.free37?15:0):id===32?(g.aid36?15:0):id===31?(g.stance35?15:0):id===30?(g.phase34===4?15:0):id===29?(g.heard33===3?15:0):id===28?(g.leg32===4?15:0):id===27?g.archive:id===26?g.budget:id===25?g.funder:id===24?g.stamp:id===23?g.dishes:id===22?g.audit:id===21?g.sealed:id===20?g.scoreCard:id===19?g.glass:id===18?g.proof:id===17?g.beira:id===16?g.dondo:id===15?g.chimoio:id>=13?(g.tete>>>((id-13)*4))&15:(g.notes>>>((id-5)*4))&15}
function northMission(g){
 if(g.reports>=30)return endGoal41(g)
 if(g.reports>=28)return routeGoal40(g)
 if(g.reports===27)return mail36Goal(g)
 if(g.reports===26)return pier35Goal(g)
 if(g.reports===25)return radio34Goal(g)
 if(g.reports===24)return [33,2,2,g.order33.length<3?L('Distribui as cadeiras no centro comunitário ou em J.','Arrange chairs at the community centre or in J.'):g.voices33.includes('0')?L('Reúne três depoimentos em J.','Collect three accounts in J.'):L('Dá a palavra na assembleia junto da Bina.','Give the floor at the meeting near Bina.')]
 if(g.reports===23)return homeGoal(g)
 if(g.reports===22)return [31,23,2,archiveGoal(g)]
 if(g.reports>=20)return mpMission(g)
 if(g.reports===19)return mtMission(g)
 if(g.reports===18)return ckMission(g)
 if(g.reports===17)return xaiMission(g)
 if(g.reports===16)return maxixeMission(g)
 if(g.reports===15)return pierMission(g)
 if(g.reports===14)return glassMission(g)
 if(g.reports===13)return saraMission(g)
 if(g.reports===12)return beiraMission(g)
 if(g.reports===11)return dondoMission(g)
 if(g.reports===10)return canteenMission(g)
 const id=Math.min(13,g.reports+5),r=itinerary()[g.reports],bits=marks(g,g.reports+5)
 const i=[0,1,2,3].find(i=>!(bits&(1<<i)))||0
 return [9+g.reports,id,i,i?L('Investiga','Inspect')+' · '+r[4][i-1][0]+'  ('+[1,2,3].filter(n=>bits&(1<<n)).length+'/3)':(bits===15?L('Resolver com ','Solve with '):L('Fala com ','Meet '))+r[1]+'.']
}
function northHint(){
 const [m,id,i]=mission()
 if(m===9&&i===1)return L('Nada em direcção à bóia e escolhe Mergulhar. Também podes pedir a fotografia à Yara na praia.','Swim to the buoy and choose Dive. You can also ask Yara on the beach for a picture.')
 return i?L('Segue a linha amarela. Usa E em cada ponto para guardar a prova.','Follow the yellow route. Press E at each point to save the evidence.'):L('Fala com a pessoa marcada. Podes reler todas as provas antes de responder.','Talk to the marked person. You can reread every clue before answering.')
}
function northStops(){
 if(game.area===14)return manicaStops
 if(game.area===15)return dondoStops
 if(game.area===16)return beiraStops
 if(game.area===17)return lagoonStops
 if(game.area===18)return pierStops
 if(game.area===19)return maxixeStops
 if(game.area===20)return xaiStops
 if(game.area===21)return ckStops
 if(game.area===22)return mtStops
 if(game.area===23)return mpStops
 const p=[[-5,6],[6,3],[-7,-9],[7,-9],[0,-4],[0,16]]
 if(game.area===5){p[1]=[0,-11];p[2]=[-9,-2];p[3]=[8,-3];p[4]=[9,11]}
 if(game.area===11||game.area===13)p[4]=[3.81,5]
 if(game.area===13&&game.reports>=9){p[0]=[5,12];p[1]=[-6,4];p[2]=[7,-9];p[3]=[-7,-9]}
 if(game.area===6){p[2]=[-8,-3];p[3]=[7,-3]}
 return p.map(([x,z])=>[x,z+82])
}
function northLabel(i){
 if(game.area===14)return manicaLabel(i)
 if(game.area===15)return dondoLabel(i)
 if(game.area===16)return beiraLabel(i)
 if(game.area===17)return lagoonLabel(i)
 if(game.area===18)return pierLabel(i)
 if(game.area===19)return maxixeLabel(i)
 if(game.area===20)return xaiLabel(i)
 if(game.area===21)return ckLabel(i)
 if(game.area===22)return mtLabel(i)
 if(game.area===23)return mpLabel(i)
 const data=itinerary()[caseNumber(game)]
 if(i===0)return data[1]
 if(i<4)return data[4][i-1][0]
 if(i===5)return [5,8,9].includes(game.area)?L('Estação','Station'):L('Viagens','Departures')
 return [5,6,11,12].includes(game.area)?L('Pesca','Fishing'):L('Viveiro','Nursery')
}
let evidence=0
function northInteract(i){
 const g=game
 if(i===5)return show('ferry')
 if(g.area===14)return enterManica(i)
 if(g.area===15)return enterDondo(i)
 if(g.area===16)return show(beiraModes[i])
 if(g.area===17)return lagoonEnter(i)
 if(g.area===18)return pierEnter(i)
 if(g.area===19)return maxixeEnter(i)
 if(g.area===20)return xaiEnter(i)
 if(g.area===21)return ckEnter(i)
 if(g.area===22)return mtEnter(i)
 if(g.area===23)return mpEnter(i)
 if(i===4){
  if([5,6,11,12].includes(g.area))return act('fish')
  if(g.wood>=12)return note(L('Madeira suficiente para a casa.','Enough timber for a house.'))
  g.wood=Math.min(12,g.wood+4);return keep('play',L('Madeira','Timber')+' · '+g.wood+'/12')
 }
 if(!i)return show('contact')
 evidence=i
 if(g.area===5&&i===1&&!submerged)return show('buoy')
 if(g.area===9&&i===3)questAction('listen')
 show('evidence')
}
function northPage(next){
 const g=game,a=g.area,idx=caseNumber(g)
 if(next==='reveal'){
  const n=g.reports-1,entry=itinerary()[n]
  return panel((n===7?L('Fim do Acto II','End of Act II'):missionCode(n+9)+'  ✓')+' · '+entry[0],'<h2>'+entry[2]+'</h2><blockquote>'+entry[8]+'</blockquote><p>'+ (n===7?L('Acto III · Vai de chapa a Tete e mostra o bilhete à Dalila.','Act III · Take a minibus to Tete and show Dalila the ticket.'):taskText())+'</p>'+row(btn('book',L('Diário','Journal')),btn('play',L('Continuar','Continue'),'gold')))
 }
 if(idx<0||idx>=itinerary().length)return ''
 const r=itinerary()[idx],mask=marks(g),start=!!(mask&1)
 if(next==='buoy')return talk('Yara','A chapa está mesmo por baixo da bóia. Queres mergulhar ou preferes que eu fotografe?','The plate is right under the buoy. Dive in or shall I take the photo?',btn('dive',L('Mergulhar','Dive'),'gold'),btn('photoHelp',L('Pedir fotografia','Ask for photo')))
 if(next==='contact'){
  if(idx<g.reports)return panel(r[1],'<p>'+r[8]+'</p>'+row(closeCard(),btn('guidebook',L('Próxima pista','Next clue'),'gold')))
  const canSolve=mask===15&&g.broadcast&&idx===g.reports
  return panel(r[1]+' · '+r[0],'<p>'+r[3]+'</p>'+r[4].map(([tag,desc],i)=>'<p class="mini">'+(mask&(2<<i)?'✓ '+desc:'◇ '+tag)+'</p>').join('')+
   (canSolve?'<h2>'+r[5]+'</h2>'+r[6].map((name,j)=>btn('solve'+j,name,'full')).join(''):mask===15?'<p>'+L('Pistas guardadas. Retoma este caso quando chegares aqui na história.','Evidence saved. Return when the story reaches this case.')+'</p>':'')+
   row(closeCard(),...(!start?[btn('openCase',L('Investigar','Investigate'),'gold')]:[]),...(a===5&&!(mask&2)?[btn('photoHelp',L('Pedir fotografia','Ask for photo'))]:[])))
 }
 if(next==='evidence')return panel(r[4][evidence-1][0],'<blockquote>'+r[4][evidence-1][1]+'</blockquote>'+row(closeCard(),btn('collect',L('Guardar pista','Save clue'),'gold')),'dialog')
 return ''
}
function northAct(a){
 const g=game,idx=caseNumber(g)
 if((idx<0||idx>=itinerary().length)&&a!=='surface')return
 if(a==='dive'){g.yaw=Math.atan2(-g.x,g.z-68);park();submerged=true;return show('play')}
 if(a==='surface')return setDiving(false)
 if(a==='photoHelp'){evidence=1;return show('evidence')}
 if(a==='collect'||a==='openCase'){
  const i=a==='openCase'?0:evidence
  if(idx>=8)g.tete|=1<<((idx-8)*4+i)
  else g.notes=(g.notes|(1<<(idx*4+i)))>>>0
  submerged=false;chime(true)
  const later=!g.broadcast||idx!==g.reports
  return keep('play',later?L('Pista guardada para M','Clue saved for M')+String(9+idx).padStart(2,'0')+' · '+region():marks(g)===15?L('Provas reunidas · Volta a ','Evidence ready · Return to ')+itinerary()[idx][1]:taskText())
 }
 if(a.startsWith('solve')&&g.broadcast&&g.reports===idx&&marks(g)===15){
  if(Number(a.slice(-1))!==itinerary()[idx][7])return note(L('Revê as três provas acima e tenta de novo.','Review the three clues above and try again.'))
  g.reports++
  if(g.reports===9){relight();recover()}
  waypoint=-1;chime(true);return keep('reveal')
 }
}
function link46(from,to,pier=false){
 const a=Math.min(from,to),b=Math.max(from,to),pair=a+'-'+b
 if(pair==='18-19')return pier?L('Travessia','Ferry'):L('Autocarro','Bus')
 if(pair==='22-23'||pair==='20-21')return L('Chapa','Minibus')
 if(pair==='16-18'||b<3||pair==='5-6')return L('Barco','Boat')
 if(['14-15','15-16','4-5','4-8','5-8','8-9'].includes(pair))return L('Comboio','Train')
 return b>=17||a===14||b===14?L('Autocarro','Bus'):L('Chapa','Minibus')
}
function travelDesk(){
 const [m,mainArea]=mission(),a=game.tracking?sideArea(game.side-1):mainArea,dest=[2,0,1,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23].filter(n=>n!==game.area)
 const active=!game.roam&&(game.tracking||m<=40||game.order41)
 if(active)dest.sort((x,y)=>Number(y===a)-Number(x===a))
 return panel(region(),serviceLink41()+homeLink()+'<p class="mini">'+L('Viagens gratuitas de ida e volta. ◆ Destino da missão.','Free return trips. ◆ Tracked destination.')+'</p><div class="routes">'+dest.map(j=>{
 const pair=[j,game.area].sort((a,b)=>a-b).join('-')
 const ride=pair==='0-1'?'sail':'q-go'+j
 const kind=link46(game.area,j,pair==='18-19')
 return (pair==='18-19'?btn('mx-sail','<span>'+(active&&j===a?'◆ ':'')+region(j)+'</span><small>'+kind+'</small>','ticket '+(active&&j===a?'gold':'')):'')+btn(ride,'<span>'+(active&&j===a?'◆ ':'')+region(j)+'</span><small>'+(pair==='18-19'?L('Autocarro','Bus'):kind)+'</small>','ticket '+(active&&j===a&&pair!=='18-19'?'gold':''))
 }).join('')+'</div>'+row(closeCard(),...(game.area<=2?[btn('fish',L('Pescar','Fish'))]:[])))
}

// A single region is built on this stage. Release its geometry on departure.
let loadedChapter=false,loadedCity=0,northBase=0,northCast=0,castStart=0,submerged=false
function seaAt(id,x,z){
 if(id===5||id===6||id===17)return z<76.6&&z>67&&Math.abs(x)<13.95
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
 shoreMix=depthMix=0;wasWet=false;ripplesOut.visible=false;mist.visible=false
 reef.visible=shoal.visible=ceiling.visible=false;sky.visible=true;scene.background.setHex(0xffe3b2)
 submerged=false;ocean.visible=true;scene.fog.color.setHex(0xffbc91);scene.fog.density=.0145
}
function loadRegion(){
 surfaceNow()
 const id=mode==='create'?0:game.area
 oceanMat.uniforms.lagoonTint.value=Number(id===17)
 const nextChapter=id===13&&game.reports>=9||id===16&&game.invite===1
 if(loadedCity===id&&loadedChapter===nextChapter){if(pitch)pitch.relief.visible=!!(game.errands&1024);return}
 mpScene=null;mtScene=null;ckScene=null;xaiScene=null;maxixeScene=null;estuary=null;lagoon=null;beiraWeather=null;pitch=null;freight=null;streetSigns.length=0;streamers.length=0;fans.length=0;speaker=null
 if(loadedCity>=5){
  blockers.length=northBase
  people.length=northCast
  for(const obj of scene.children.slice()){
   // The hero and user-created parts can be rebuilt while visiting.
   if(!obj.userData.north)continue
   obj.traverse(m=>{
    if(m.isInstancedMesh)m.dispose()
    else if(m.isSkinnedMesh){m.skeleton.dispose();m.geometry.dispose()}
    else if(m.isMesh){m.geometry.dispose();if(m.material!==shadeMat&&m.material!==print39){m.material.map?.dispose();m.material.dispose()}}
   })
   scene.remove(obj)
  }
 }
 if(loadedCity===16)macuti50(true)
 loadedCity=id;loadedChapter=nextChapter
 if(id<5)return
 northBase=blockers.length;northCast=people.length;castStart=scene.children.length
 const oldSeed=seed;seed=id*1571
 if(id>=14){
  if(id===23)baixaTown();else if(id===22)matolaTown();else if(id===21)regadio();else if(id===20)limpopoTown();else if(id===19)maxixeTown();else if(id===18)inhambaneBay();else if(id===17)vilankuloBeach();else if(id===16)beiraStreet();else if(id===15)stationYard();else chimoioStreet()
  for(const obj of scene.children.slice(castStart))obj.userData.north=true
  seed=oldSeed;return
 }
 const bay=id===5||id===6,rail=id===8,river=id===11||id===13,forest=id===7||id===10
 const accents=[teal,0x175799,0x5d783d,red,0x23758e,0x9a5130,teal,0xba4351,0xb73d29],accent=accents[id-5]
 const base=[0xd9a97a,0xf6d998,0xb6aa65,0xc18a69,0x91aa6a,0xa8bf60,0xe7b977,0xcfaf84,0xc87745][id-5]
 if(river){
  b(0,-.74,69,36,1.48,14,base);b(0,-.74,92,36,1.48,20,base)
  for(let n=0;n<22;n++)b(0,-.16,76+n*.29,5.4,.32,.3,wood)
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
  if(!bay&&!river)for(let j=0;j<7;j++)b(side*(6+rnd()*20),-.41,56-rnd()*7,9,7+rnd()*10,8,forest?0x547a44:0xa7896d)
 }
 kiosk(-5,86.3,accent)
 districtDetail(id,accent)
 for(const [i,[x,z]] of northStops().entries()){
  if(i===0||i===5||id===5&&i===1)continue
  wall(x,z,1.32,.78,id===6||id===12?3.24:1.8)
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

// All balances are fictional and stored with this character.
function lifeDefaults(){return {baskets42:0,beats42:0,conduct:0,kit:0,harvested:0,letters:0,nickname:0,phone:false,garage:0,debt:0,errands:0,side:0,progress:0,tracking:false}}
const fees=[85,60,65,70,75,95,110,80,105,0,120,0,140,0,125,0,100,0,0,105,0,115,140,0,130,0,150,0]
function lifeMoney(g){
 return income42(g)+pay41(g)+g.fairs*65+fees.reduce((a,v,i)=>a+((g.errands>>i)&1)*v,0)+g.debt-(g.phone?120:0)-(g.garage&1?220:0)-(g.garage&2?480:0)
}
function lifeValid(g){
 const ok=(v,n)=>Number.isInteger(v)&&v>=0&&v<=n
 return ok(g.baskets42,16777215)&&ok(g.beats42,16777215)&&ok(g.kit,15)&&ok(g.harvested,1023)&&ok(g.conduct+110,160)&&ok(g.letters,16777215)&&ok(g.nickname,3)&&ok(g.garage,3)&&ok(g.debt,300)&&(!g.debt||g.phone)&&typeof g.phone==='boolean'&&
 ok(g.errands,268435455)&&ok(g.side,28)&&ok(g.progress,g.side===27||g.side===28||g.side===23?4:g.side===22||g.side===20?3:g.side===17?3:g.side===16?6:g.side>=13?2:3)&&typeof g.tracking==='boolean'&&(!g.side?!g.progress&&!g.tracking:!(g.errands&(1<<(g.side-1))))
}
function who(){return ['Mika','Nélia','Isac','Yasmin'][game.nickname]}
function identity(){return who()+L(' · Aprendiz da Rádio Maré',' · Radio Maré trainee')}
const localNames=['Rachida','Eva','Safina','Mussa','Saída','Salimo','Sara','Ismael','Paula','Lídia','Amélia','Tomás','Célia','Simão','Noémia','Zito','Amélia','Olívia','Félix','Lena','Rita','Marisa','Amélia','Bento','Lídia','Celso','Íris','Tomás']
const circuits=[[1,2,1],[0,3,0],[0,4,0],[2,3,1],[0,2,0],[1,2,3],[0,1,0],[4,2,4],[1,4,0],[2,4,2],[3,2,1],[4,0,4],[8,8,8],[9,9,9],[8,8,8],[9,9,9],[1,2,3,0],[9,9,9],[8,8,8],[9,10,11,9],[8,12,8],[9,10,11,9],[8,9,10,11,8],[12,2,12],[8,9,8],[10,11,12],[8,9,10,11,8],[12,13,13,13,14]]
const localCode=i=>'S'+String(i<8?i+3:i+21).padStart(2,'0')
let localCache=[]
function localStories(){return localCache[+en]??=(en?[
 ['The reverse print','Rachida needs to mend a capulana. Match the pattern from the inside.','The repeat starts with a blue shell and a yellow sun.','The fabric offcut shows a blue shell again.','Which motif follows the second shell?','A sun','A leaf','Rachida stitches the sun. The join disappears.'],
 ['After the rain','Eva wants a dry route for the children who cross the lane after rain.','The drain is full of leaves.','The wall on the uphill side has no puddles.','What should the neighbours tackle first?','Paint the wall','Clear the drain','Eva marks the dry route for the school run.'],
 ['Who ate the mangoes?','Safina suspects a neighbour. Find out what visits after dark.','There are tooth marks on fruit still high on the tree.','At dusk fruit bats return to the same branch.','What do you suggest?','Leave one tree for the bats','Blame the neighbour','Safina apologises and ties a ribbon around the shared tree.'],
 ['Mussa’s canoe','Rain washed the design off Mussa’s canoe. He wants the old colours back.','The drawing shows the sea beneath a red sun.','The pigment jars are labelled ocean blue and sunset red.','Which colour goes at the top?','Blue','Red','Mussa paddles away under a red sun.'],
 ['Grandma’s map','Saída wants to put a forgotten place back on the map.','Her notebook says “We met where the tide turned.”','The post by the water used to mark high tide.','Which place did she mean?','The grove','The tide post','Saída traces her childhood path on the map.'],
 ['No rush','Borrow a bicycle and deliver three trays of eggs. Ride to every stop.','The first shop hands you an empty tray.','The second shop leaves another empty tray.','How many full trays are left for the last stop?','One','Two','The last customer checks the eggs. All intact!'],
 ['Thirty seconds on air','Two vendors let Sara record their morning calls. Help cut a short radio spot.','The first voice lasts twelve seconds.','The market sounds take another eight seconds.','How much time is left for the closing line?','Twenty seconds','Ten seconds','Sara signals through the glass. Your first spot is on air.'],
 ['The empty bench','Ismael can only pay half the rent. Find a way to share the bench.','The weaver only works in the morning.','The repairer needs the bench after lunch.','What works for both?','Different shifts','Two mornings','Ismael pins up the new timetable.'],
 ['Four crates, three families','Four fruit crates arrived for three families. Compare the market scale with the notice at the mural. Finish at the canteen.','Three crates weigh 5 kg each. The fourth is marked with a blue bowl and weighs 8 kg.','Each household signed for 5 kg. The school kitchen ordered 8 kg.','Who should take the crate marked with a bowl?','The first family','The school kitchen','Paula signs your receipt and sends a crate of oranges to the school.'],
 ['The rock that draws','Lídia wants a drawing of the ridge. Start at the school, visit the mural and come back.','The drawing shows the sun rising on the right of the stone.','The shadow of the stone points away from the sun.','Where should the morning shadow be drawn?','On the left','On the right','Lídia gives you a sketchbook. Open it in the journal to change the light in Chimoio.'],
 ['Tickets you can feel','Amélia wants raised symbols on the station map. Visit the workshop, the carriage and the model.','At the workshop, a line means a platform. A dot marks the entrance.','Passengers touch two parallel lines to find the carriage.','Which route leads from the entrance to the carriage via the platform?','Two lines, one line, dot','Dot, one line, two lines','Amélia puts the raised map on display.'] ,
 ['Saturday football','Two teams booked the same pitch. Start on the pitch, check the times with Bento and come back.','The home team has the pitch from 15:00 to 16:00.','The visitors arrive at 15:20. Each match takes 20 minutes.','How many full matches can both teams play together?','Two','Three','Tomás gives you a team jersey. Wear it from your journal.']
 ]:[
 ['O pano do avesso','A Rachida quer remendar uma capulana. Reconstrói a sequência do desenho pelo avesso.','O desenho começa com uma concha azul e um sol amarelo.','O retalho da oficina mostra outra concha azul.','O que vem depois da segunda concha?','Um sol','Uma folha','A Rachida borda o sol. Já nem se vê a costura.'],
 ['A rua que a chuva leva','A Eva precisa de um caminho seco para as crianças passarem depois da chuva.','A saída de água está cheia de folhas.','Do lado mais alto da rua, o muro está seco.','Por onde devem começar os vizinhos?','Pintar o muro','Desobstruir a saída de água','A Eva marca o caminho para a escola.'],
 ['Quem comeu as mangas?','A Safina desconfia do vizinho. Procura sinais de quem visita o pomar à noite.','Há marcas de dentes na fruta que ainda está no alto da árvore.','Ao anoitecer, os morcegos voltam ao mesmo ramo.','Que sugeres à Safina?','Deixar uma árvore para os morcegos','Acusar o vizinho','A Safina pede desculpa ao vizinho e marca a árvore com uma fita.'],
 ['A canoa do Mussa','A chuva apagou a pintura da canoa. O Mussa quer recuperar as cores originais.','O desenho mostra o mar debaixo de um sol vermelho.','Nos frascos lê-se azul do mar e vermelho do poente.','Qual é a cor da parte de cima?','Azul','Vermelho','O Mussa dá a primeira volta com o sol vermelho na proa.'],
 ['O mapa da avó','A avó Saída quer voltar a pôr um lugar esquecido no mapa.','Na caderneta lê-se «Encontrávamo-nos onde a maré virava».','O poste à beira da água marcava a maré alta.','Que lugar procurava a avó?','A mata','O marco da maré','A Saída traça com o dedo o caminho da infância.'],
 ['Corrida sem pressa','Usa a bicicleta gratuita e leva três tabuleiros de ovos às bancas. Vai a pedalar a cada paragem.','Recebes um tabuleiro vazio na primeira banca.','Na segunda banca, recebes mais um tabuleiro vazio.','Quantos tabuleiros cheios faltam entregar?','Um','Dois','A última cliente abre a caixa. Todos os ovos chegaram inteiros!'],
 ['Trinta segundos de antena','Dois vendedores autorizaram a gravação das suas chamadas. Ajuda a Sara a preparar um anúncio.','A primeira voz ocupa doze segundos.','O som do mercado ocupa mais oito segundos.','Quanto tempo resta para a despedida?','Vinte segundos','Dez segundos','A Sara faz sinal pelo vidro. O teu primeiro anúncio está no ar.'],
 ['A bancada vazia','O Ismael só consegue pagar metade da renda da banca. Procura uma forma de partilhar o espaço.','A tecelã só trabalha de manhã.','O reparador precisa do espaço depois do almoço.','Como organizar a bancada?','Em turnos diferentes','Duas manhãs','O Ismael afixa o novo horário.'],
 ['Quatro caixas, três famílias','Chegaram quatro caixas de fruta para três famílias. Compara a balança do mercado com o aviso no mural. Termina na cantina.','Três caixas pesam 5 kg cada. A quarta tem uma tigela azul e pesa 8 kg.','Cada família assinou por 5 kg. A cozinha da escola encomendou 8 kg.','Quem recebe a caixa com uma tigela?','A primeira família','A cozinha da escola','Paula assina a guia e envia as laranjas para a escola.'],
 ['A pedra que desenha','Lídia quer um desenho da encosta. Começa na escola, passa pelo mural e regressa.','O esboço mostra o sol a nascer à direita da pedra.','A sombra da pedra aponta para o lado oposto ao sol.','Onde desenhas a sombra da manhã?','À esquerda','À direita','A Lídia oferece-te um caderno. Abre-o no diário para mudar a luz de Chimoio.'],
 ['Bilhetes que se lêem com as mãos','A Amélia quer marcar a maquete com sinais em relevo. Passa pela oficina, pela carruagem e pela maquete.','Na oficina, uma linha marca a plataforma. Um ponto assinala a entrada.','Os passageiros reconhecem a carruagem por duas linhas paralelas.','Que sequência leva da entrada à carruagem pela plataforma?','Duas linhas, uma linha, ponto','Ponto, uma linha, duas linhas','A Amélia expõe a maquete com as marcas em relevo.'],
 ['O campo de sábado','Duas equipas reservaram o mesmo campo. Começa no campo, confirma as horas com Bento e regressa.','A equipa da casa dispõe do campo das 15h às 16h.','Os visitantes chegam às 15h20. Cada jogo dura 20 minutos.','Quantos jogos completos podem disputar juntos?','Dois','Três','O Tomás oferece-te uma camisola. Podes vesti-la pelo diário.']
 ]).concat(beiraJobs(),lagoonJobs(),pierJobs(),maxixeJobs(),xaiJobs(),ckJobs(),mtJobs(),mpJobs())}
const sideArea=i=>[0,0,1,1,3,3,4,4,14,14,15,15,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23][i]
function sideGoal(){
 const g=game,i=g.side-1,a=sideArea(i)
 if(a===g.area&&g.side===20&&(g.progress===1||g.progress===2))return g.iceRoute===2?12-g.progress:9+g.progress
 return a===g.area?circuits[i][Math.min(g.progress,circuits[i].length-1)]:5
}
function sideText(){
 const g=game,i=g.side-1,a=sideArea(i)
 if(g.area!==a)return label(5)+' → '+region(a)
 if(i>=12)return label(sideGoal())+' · '+jobPrompt()+' · E'
 return g.progress===3?L('Abre o trabalho e responde.','Open job and answer.'):label(sideGoal())+' · '+(g.progress+1)+'/3 · '+(i===5?L('Bicicleta · E','Bike · E'):'E')
}
function sideNear(){return game.side&&game.tracking&&game.area===sideArea(game.side-1)&&(game.side>=16||game.progress<3)&&dist(sideGoal())<2.65}
const feeText=i=>i===27?L('Jantar mensal','Monthly dinner'):i===26?L('Exposição e 150 MT','Exhibition and 150 MT'):i===25?L('Camisola e voto','Jersey and vote'):i===24?L('Planta e 130 MT','Plan and 130 MT'):i===23?L('Marca e três feiras','Brand and three fairs'):i===22?L('Peça do regador + 140 MT','Sprinkler part + 140 MT'):i===21?L('Biblioteca + 115 MT','Library + 115 MT'):i===20?L('Sementes e talhão','Seeds and plot'):i===19?L('Caixa térmica + 105 MT','Cool box + 105 MT'):i===18?L('Sala de música','Music room'):i===17?L('Álbum e passeio','Album and tour'):i===16?L('Canção + 100 MT','Song + 100 MT'):i===15?L('Bandeira e regata','Flag and regatta'):i===14?L('Lente + 125 MT','Lens + 125 MT'):i===13?L('Faixa','Track'):i===12?L('Planta + 140 MT','Plan + 140 MT'):i===11?L('Camisola','Jersey'):i===9?L('Caderno','Sketchbook'):fees[i]+' MT'
function sidePage(){
 const g=game,i=g.side-1
 if(!g.side)return panel(L('Trabalhos locais','Local jobs'),'<p class="mini">'+L('Escolhe um percurso opcional. E regista cada paragem. Seguir a história guarda o trabalho.','Pick an optional route. E records a stop. Tracking the story keeps this job.')+'</p>'+localStories().map((r,j)=>g.errands&(1<<j)?line('✓ '+r[0],feeText(j)):btn('l-job'+j,localCode(j)+' · '+r[0]+'<small>'+region(sideArea(j))+' · '+feeText(j)+'</small>','full job')).join('')+row(btn('book',L('Diário','Journal')),closeCard()))
 const r=localStories()[i]
 if(i>=12)return panel(localCode(i)+' · '+r[0],'<h2>'+localNames[i]+' · '+region(sideArea(i))+' · '+feeText(i)+'</h2><p>'+r[1]+'</p><p>'+sideText()+'</p>'+btn('l-follow',L('Seguir trabalho','Track job'),'gold full')+row(closeCard(),btn('l-cancel',L('Desistir','Give up')),btn('track',L('Seguir história','Track story'))))
 return panel(localCode(i)+' · '+r[0],'<h2>'+localNames[i]+' · '+region(sideArea(i))+' · '+feeText(i)+'</h2><p>'+r[1]+'</p>'+[0,1].map(j=>g.progress>j?'<blockquote>'+r[j+2]+'</blockquote>':'').join('')+
 (g.progress===3?'<p>'+r[4]+'</p>'+row(btn('l-opt0',r[5]),btn('l-opt1',r[6])):'<p>'+sideText()+'</p>'+btn('l-follow',L('Seguir trabalho','Track job'),'gold full'))+
 row(closeCard(),btn('l-cancel',L('Desistir','Give up')),btn('track',L('Seguir história','Track story'))))
}
function sideAct(a){
 const g=game,i=g.side-1
 if(a==='jobs')return show('jobs')
 if(/^job(?:[0-9]|1[0-9]|2[0-7])$/.test(a)&&!g.side&&!(g.errands&(1<<Number(a.slice(3))))){g.side=Number(a.slice(3))+1;return keep('jobs')}
 if(i<0)return
 if(a==='cancel'){if(g.side===13)g.bedroom=0;g.seats=g.iceRoute=0;if(g.side===21)g.seeds='';if(g.side===22)g.books=0;if(g.side===23)g.turns='';if(g.side===24)g.emblem=0;if(g.side===25)g.fitWidth=0;if(g.side===27)g.frames='';if(g.side===28)g.guests='';g.side=g.progress=0;g.tracking=false;return keep('jobs')}
 if(a==='follow'){if(g.side===17)park();if(g.area===15&&[2,3].includes(sideGoal()))park();if(g.area===14&&[0,2,3].includes(sideGoal()))park();g.tracking=true;g.roam=false;return keep('play',sideText())}
 if(a==='stop'){
  if(i>=26)return sideNear()?mpEnter(sideGoal(),true):note(sideText())
  if(i>=24)return sideNear()?mtEnter(sideGoal(),true):note(sideText())
  if(i>=22)return sideNear()?ckEnter(sideGoal(),true):note(sideText())
  if(i>=20)return sideNear()?xaiEnter(sideGoal(),true):note(sideText())
  if(i>=18)return sideNear()?maxixeEnter(sideGoal(),true):note(sideText())
  if(i>=16)return sideNear()?pierEnter(sideGoal(),true):note(sideText())
  if(i>=14)return sideNear()?lagoonEnter(sideGoal()):note(sideText())
  if(g.progress===3)return show('jobs')
  if(!sideNear())return note(sideText())
  if(i>=12)return show('project')
  if(i===5&&(!riding||motor))return note(L('Escolhe a bicicleta em Transportes.','Choose the bicycle in Transport.'))
  g.progress++;chime(true);return keep('jobs')
 }
 if(a.startsWith('opt')&&g.progress===3){
  if(Number(a[3])!==[0,1,0,1,1,0,1,0,1,0,1,0][i])return note(L('Revê as duas pistas.','Read both clues again.'))
  g.errands|=1<<i;if(i===10&&pitch)pitch.relief.visible=true;g.coins+=fees[i];g.side=g.progress=0;g.tracking=false;chime(true)
  return keep('play',localStories()[i][7]+(fees[i]===0?'':'  +'+feeText(i)))
 }
}

function dispatch(){
 const [m]=mission(),g=game
 const reason=m===1?L('Aprendi a gravar os sons da vila com as velhas cassetes da Rosa. Hoje ouvi um comboio onde nunca houve carris. Será ela a chamar-me?','I learnt to record village sounds from Rosa’s old tapes. Today I heard a train where there are no tracks. Is she calling me?'):
 m<5?L('A letra A levou-me à Amina. Se os furos forem um código, o mercado pode dizer-me a quem pertencia o bilhete.','The letter A led me to Amina. If the holes are a code, the market may tell me who owned the ticket.'):
 m<9?L('Quem ouviu o apito junto do Dário? Vou comparar o que se vê na fotografia com o que se ouve na cassete.','Who heard the whistle near Dário? I will compare the photo with the sounds on the tape.'):
 m<19?L('Para reconstruir a última emissão da Rosa, preciso de separar os sons verdadeiros dos cortes.','To piece together Rosa’s last broadcast, I must tell the original sounds from the edits.')+' '+itinerary()[m-9][3]:
 m===19?L('Em Tete, Dário encontrou um recibo para duas refeições. A Paula ainda guarda as fichas na cantina de Chimoio. Será que a data do pagamento é a data da visita?','In Tete, Dário found a receipt for two meals. Paula still keeps the tokens at the Chimoio canteen. Was the payment date also the day of the visit?'):m===20?recordSummary()+' '+L('Porque é que a Elisa escreveu «banco 8»?','Why did Elisa write “bench 8”?'):m===21?dondoSummary():m===22?beiraSummary():m===23?saraSummary():m===24?glassSummary():m===25?pierSummary():m===26?maxixeSummary():m===27?xaiSummary():m===28?ckSummary():m===29?mtSummary():m===30?mpSummary():m===31?mpBudgetSummary():m===32?archiveSummary():m===33?homeSummary():m===34?hall33Summary():m===35?radio34Summary():m===36?pier35Summary():m===37?mail36Summary():m===38?result37():m===39?result38():m===40?result39():result40()
 return '<h2>'+identity()+'</h2><p class="mini">'+reason+'</p>'+row(btn('track',L('História principal','Main story'),'gold'),btn('l-jobs',L('Secundárias','Side jobs')+' · '+[...g.errands.toString(2)].filter(x=>x==='1').length+'/28'),btn('l-letters',L('Cartas','Letters')+' · '+[...g.letters.toString(2)].filter(x=>x==='1').length+'/24')) 
}
const stores=[4,5,12,13]
const price=[0,0,220,480]
const vehicleName=i=>[L('A pé','Walk'),L('Bicicleta','Bicycle'),L('Mota','Motorbike'),L('Carro','Car')][i]
const owns=i=>i<2||!!(game.garage&(1<<(i-2)))
function lifePage(next){
 if(next==='conduct'||next==='equipment')return fieldPage(next)
 if(next==='paperView'||next==='letters')return correspondence(next)
 const g=game
 if(next==='jobs')return sidePage()
 if(next==='garage')return panel(L('Transportes','Transport')+' · '+money(),'<p class="mini">'+L('Usa W e S para acelerar e recuar. A e D viram. F para descer. As viagens entre cidades fazem-se no terminal.','W and S accelerate and reverse. A and D steer. F to get off. Use the terminal for intercity travel.')+'</p>'+
 [1,2,3].map(i=>btn('l-ride'+i,vehicleName(i)+' · '+(owns(i)||hired(i)?i===1?L('Grátis','Free'):L('Conduzir','Drive'):L('Comprar','Buy')+' '+price[i]+' MT'),'full')).join('')+closeCard())
 if(next==='phone'){
  if(!g.phone)return panel(L('Loja de celulares','Phone shop')+' · '+money(),'<p>'+L('Banco, câmara e diário no bolso. Disponível em Nampula, Nacala, Quelimane e Tete.','Bank, camera and journal in your pocket. Available in Nampula, Nacala, Quelimane and Tete.')+'</p>'+row(closeCard(),stores.includes(g.area)?btn('l-buy',L('Comprar · 120 MT','Buy · 120 MT'),'gold'):btn('l-route',L('Marcar terminal','Mark terminal'),'gold')))
  return panel(who()+'   /   '+region(),'<div class="phone"><strong>'+L('Saldo','Balance')+' · '+money()+'</strong><small>'+L('Dívida','Debt')+' · '+g.debt+' MT</small></div><div class="apps">'+btn('l-shoot',L('Tirar foto','Take photo')+' ↓ PNG')+btn('l-bank',L('Banco','Bank'))+btn('map',L('Mapa','Map'))+btn('book',L('Diário','Journal'))+btn('l-jobs',L('Trabalhos','Jobs'))+btn('l-garage',L('Transportes','Transport'))+'</div><p class="mini">'+L('Enquadra a cena antes de abrir o celular. A foto fica nas transferências do dispositivo.','Frame your shot before opening the phone. Photos go to device downloads.')+'</p>'+closeCard())
 }
 if(next==='bank'&&g.phone)return panel(L('Banco · Simulação','Bank · Simulation'),line(L('Saldo','Balance'),money())+line(L('Em dívida','Debt'),g.debt+' MT')+'<p>'+L('Apenas no jogo. Um empréstimo de cada vez, sem juros nem prazo.','In-game only. One loan at a time, no interest or deadline.')+'</p>'+
 (g.debt?row(btn('l-pay',L('Amortizar até 50 MT','Pay up to 50 MT')),btn('l-full',L('Liquidar','Repay in full'))):btn('l-loan',L('Pedir empréstimo · 300 MT','Borrow 300 MT'),'gold full'))+row(btn('l-phone',L('Celular','Phone')),closeCard()))
}
async function takePhoto(){
 try{
  renderer.render(scene,camera)
  const url=renderer.domElement.toDataURL('image/png')
  if(!url.startsWith('data:image/png;base64,'))throw Error()
  if(native)await native('export_photo',{data:Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0))})
  else{
   const a=document.createElement('a');a.href=url;a.download='EKUMI-'+region()+'-'+Date.now()+'.png';a.click()
  }
  note(L('Foto PNG · Ver transferências','PNG photo · Check downloads'))
 }catch{note(L('Não foi possível guardar a foto.','Could not save photo.'))}
}
function lifeAct(a){
 if(a==='equipment'||a==='conduct')return show(a)
 if(a==='give'||a==='shove')return social(a)
 if(a==='use')return fieldUse()
 if(['letters','pick','bell'].includes(a)||a.startsWith('read'))return readPaper(a)
 const g=game,poor=()=>note(L('Saldo insuficiente. Podes pescar ou aceitar trabalhos.','Insufficient funds. Try fishing or local jobs.'))
 if(a==='phone'||a==='garage')return show(a)
 if(a==='route'){g.roam=g.tracking=false;save();waypoint=5;return show('play')}
 if(a==='depth'&&swimming())return setDiving(!submerged)
 if(a==='buy'&&!g.phone&&stores.includes(g.area)){
  if(g.coins<120)return poor()
  g.coins-=120;g.phone=true;return keep('phone')
 }
 if(/^ride[0-3]$/.test(a))return rideSelect(Number(a[4]))
 if(g.phone){
  if(a==='bank')return show('bank')
  if(a==='shoot')return takePhoto()
  if(a==='loan'&&!g.debt){g.coins+=300;g.debt=300;return keep('bank')}
  if((a==='pay'||a==='full')&&g.debt){
   const amount=a==='full'?g.debt:Math.min(50,g.coins,g.debt)
   if(!amount||g.coins<amount)return poor()
   g.coins-=amount;g.debt-=amount;return keep('bank')
  }
 }
 return sideAct(a)
}

// One bitmask collection per save. Keep only IDs so a language change also translates old finds.
const postOrder=[2,0,1,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23]
const mailSpots=[[1.48,20.45],[-41,19],[60.35,13.55],[64,-67],[-57,-72],[-2,79],[3,78],[3,90],[-3,77],[3,87],[-3,91],[1.8,83],[3,93],[-1.7,76],[2.5,95],[-3.4,95],[4,95],[4,94],[4.2,86.6],[4.1,96.8],[-4.5,96.8],[4.1,96.8],[-4.3,96.8],[-4.8,97.9]]
const letterCache=[]
function papers(){return letterCache[+en]??=[
 ['Amina',L('Um fio de linha','A loose thread'),L('Celina, deixei a ponta da linha de fora. Se alguém descoser a etiqueta, guarda os dois pedaços. Um sem o outro parece lixo.','Celina, I left the thread sticking out. If someone unpicks the label, keep both pieces. One without the other looks like rubbish.')],
 ['Safina',L('Verso de uma factura','Back of an invoice'),L('Dois cestos. Dois pesos iguais. Dois preços diferentes. A Celina diz que no segundo preço está incluída uma viagem. Mas as mangas vão no mesmo barco!','Two baskets. Same weight. Different prices. Celina says the second price includes a fare. But the mangoes are on the same boat!')],
 ['Sara',L('Primeira reportagem','First assignment'),L('Grava dez segundos antes de fazeres a primeira pergunta. Às vezes é aí que está a resposta. Se ouvires um apito, compara a hora com a da torre.','Record ten seconds before your first question. Sometimes that’s where the answer is. If you hear a whistle, check the time against the tower clock.')],
 ['Salimo',L('Recibo da oficina','Workshop receipt'),L('Uma campainha nova, paga. A antiga, rachada, voltou para a dona. Pediu-me que não endireitasse o metal. Disse que a reconheceria de olhos fechados.','One new bell, paid for. The cracked one went back to its owner. She asked me not to straighten the metal. Said she’d know it with her eyes closed.')],
 ['Sara',L('Silêncio no estúdio','Quiet in the studio'),L('Quando cortares a fita, escuta o fundo. Se a mesma ave cantar duas vezes, com a mesma tosse no meio, encontraste a emenda.','When you cut the tape, listen to the background. If the same bird sings twice with the same cough halfway through, you’ve found the splice.')],
 ['Yara',L('Lápis de cera','Wax pencil'),L('O sal apaga a tinta. Gravei o número na chapa, por baixo da bóia. Se não quiseres mergulhar, chama-me. Tenho uma fotografia.','Salt eats paint. I carved the number on the plate below the buoy. Call me if you prefer to stay up here. I have a photograph.')],
 ['Nuru',L('Atrás da fotografia','Behind the photograph'),L('Prometi não mostrar os rostos. Repara nas sombras. A miúda no canto esquerdo levantou os dois braços para parecer uma vela. Funcionou.','I promised to hide their faces. Look at the shadows. The girl on the left raised both arms to look like a sail. It worked.')],
 ['Ivo',L('Um pote vazio','An empty jar'),L('O meu irmão punha o ouvido no pote e jurava que ouvia o mar. Hoje voltei a experimentar. Era o zumbido das colmeias do outro lado da parede.','My brother would put his ear to the jar and swear he heard the sea. I tried it again today. It was the hives on the other side of the wall.')],
 ['Ernesto',L('Turno da madrugada','Dawn shift'),L('Se dois relógios dizem a verdade e mesmo assim discordam, pergunta primeiro o que é que cada um marca. Uma chegada também pode ser uma partida.','If two clocks tell the truth yet disagree, ask what each is timing. One arrival can be another departure.')],
 ['Teresa',L('Lado B','Side B'),L('Quase apaguei o ruído entre as canções. Depois ouvi a minha avó a pedir que tirássemos os sapatos antes de entrar. É a única gravação que tenho da voz dela.','I nearly erased the noise between the songs. Then I heard my grandmother asking us to take our shoes off. It’s the only recording I have of her voice.')],
 ['Rosa Bela',L('Papel de embrulho','Wrapping paper'),L('Ao rapaz da rádio, devolvo-te o papel. A data estampada é a do embrulho. O chá esteve guardado muito antes disso.','To the boy from the radio station, here’s your paper back. The stamp dates the wrapping. The tea was in storage long before that.')],
 ['Ana',L('Duas margens','Two banks'),L('O meu pai escrevia as direcções como se toda a gente viesse de casa dele. Vira o papel ao contrário se chegaste pela outra margem.','My father wrote directions as if everyone started at his house. Turn the paper round if you arrived from the other bank.')],
 ['Bento',L('Bilhete de bicicleta','Bicycle ticket'),L('O passageiro do banco de trás pagou duas viagens. Uma para ele e outra para o silêncio. Fiz o caminho inteiro sem tocar a campainha.','The passenger on the back seat paid for two rides. One for himself and one for silence. I went the whole way without ringing the bell.')],
 ['Dalila',L('À luz da janela','Against the light'),L('Encosta a página à janela. A tinta desapareceu, mas quem escreveu fez tanta força que o nome ficou marcado na folha seguinte.','Hold the page to the light. The ink is gone, but whoever wrote that name pressed hard enough to leave it on the next sheet.')],
 ['Lídia',L('O giz azul','The blue chalk'),L('Paula, a miúda acabou o desenho. Pôs uma tigela na porta da cantina. Diz que, se voltar a perder-se, já sabe que desenho mostrar a quem a ajudar.','Paula, the little girl finished her drawing. She put a bowl on the canteen door. She says if she gets lost again, she knows which picture to show anyone helping her.')],
 ['Bento Júnior',L('A chamada das cinco','The five o’clock call'),L('Lurdes, a menina da tigela azul aprendeu a imitar o apito. Cantou duas notas baixas e uma alta. A Elisa bateu três vezes na mesa e a rádio da Beira respondeu. Guardei o desenho na escola.','Lurdes, the little girl with the blue bowl learnt to imitate the whistle. She sang two low notes and a high one. Elisa tapped the table three times and the Beira radio station answered. I left the drawing at the school.')],
 ['Lurdes',L('O telhado','The roof'),L('Quando o meu pai mudou a chapa do estúdio, pedi-lhe que deixasse um pedaço da antiga. Ainda hoje, se chove, sei de olhos fechados em que canto ficou.','When my father replaced the studio roof, I asked him to leave one old sheet. When it rains, I still know with my eyes shut which corner it is in.')],
 ['Noémia',L('O avesso da vela','The other side of the sail'),L('Pai, desmanchei a bainha para coser o remendo. Encontrei os meus primeiros pontos, todos tortos. Deixei-os onde estavam. Assim ainda navegamos juntos.','Dad, I unpicked the hem to sew on a patch. I found my first stitches, all crooked. I left them there. That way we still sail together.')],
 ['Amélia',L('A primeira pausa','The first rest'),L('A turma reclamava que o barco abafava o ensaio. Abri as janelas. Cantámos até ao apito e deixámos um compasso para o cais. Nunca mais precisei de contar a entrada.','The class complained that the ferry drowned out rehearsal. I opened the windows. We sang until the horn and left a bar for the pier. I never had to count them in again.')],
 ['Lena',L('À hora do barco','When the ferry comes'),L('A minha filha adivinhava se eu tinha vendido tudo pelo barulho da caixa. Se o gelo batia lá dentro, a banca estava vazia. Hoje é ela quem chega no último barco, com a caixa a bater.','My daughter could tell when I had sold everything by the sound of the box. If the ice rattled, the stall was empty. Today she comes home on the last boat, her box rattling.')],
 ['Marisa',L('A página dobrada','The folded page'),L('No primeiro dia, um livro voltou com a página do rio dobrada. «Foi para a minha avó saber onde parei», disse o menino. Agora levo dois marcadores em cada livro.','On the first day, a book came back with a corner folded on the river page. “So my grandmother would know where I stopped,” said the boy. Now I put two bookmarks in every book.')],
 ['Joana',L('O céu no livro','Sky in the ledger'),L('A minha mãe dizia que a melhor maneira de guardar uma data era desenhar o céu. Naquela terça-feira, desenhei duas nuvens e uma colher. O fotógrafo chegou à hora do almoço.','My mother said the best way to remember a date was to draw the sky. That Tuesday I drew two clouds and a spoon. The photographer arrived at lunchtime.')],
 ['Lina',L('A primeira marca','The first mark'),L('A Lídia pediu-me uma cadeira para a sala. Medi a porta duas vezes. Só me lembrei da mesa quando tentei passar com a cadeira. Foi nesse dia que comecei a levar uma fita métrica no bolso.','Lídia wanted a chair for her living room. I measured the door twice. I only remembered the table when I tried to get past it. That was the day I started carrying a tape measure.')],
 ['Íris',L('Antes da primeira partida','Before the first departure'),L('Quando cheguei à estação, a luz ainda era azul. A revisora pediu uma fotografia das mãos da mãe. Foi ela que lhe ensinou a contar os bilhetes de dois em dois.','When I got to the station the light was still blue. The ticket inspector asked for a picture of her mother’s hands. She had taught her to count the tickets in pairs.')]
]}
const envelope=group()
b(0,0,0,.76,.48,.07,0xffedba)
for(const j of [-1,1])for(const k of [-1,1])b(.18*j,.108,.046*k,.43,.034,.02,0xad7548,0,j*.53)
b(0,0,0,.135,.14,.14,0xbb422a)
b(0,.53,0,.16,.16,.16,gold,0,.78)
flush(envelope);envelope.visible=false
let openedLetter=0
const found=i=>!!(game.letters&(1<<i))
const seal=id=>id===23?'◉':id===22?'◆':id===21?'☁':id===20?'☀':id===19?'✉':id===18?'♬':id===17?'◈':id===16?'☂':id===15?'♫':id===14?'✦':L('OUVEACAMPAINHA','HEARTHEOLDBELL')[postOrder.indexOf(id)]
function nearPaper(){
 const [x,z]=mailSpots[game.area]
 return !building&&!swimming()&&Math.hypot(game.x-x,game.z-z)<2.95
}
function flutter(){
 const [x,z]=mailSpots[game.area],t=game.seconds
 envelope.visible=!found(game.area)&&!building
 envelope.position.set(x,1.37+sin(t*2.25)*.11,z)
 envelope.rotation.y=pi-game.yaw;envelope.rotation.z=.07*sin(t)

}
function sealRow(){
 return '<div class="stamps">'+postOrder.map(j=>'<span>'+(found(j)?seal(j):'·')+'</span>').join('')+'</div>'
}
function correspondence(next){
 if(next==='letters')return panel(L('Papéis encontrados','Found papers'),'<p class="mini">'+L('Procura um envelope por zona. Os 14 selos com letras escondem uma frase. Os dez símbolos são extras.','Look for one envelope per area. The 14 letter stamps hide a message. The ten symbols are bonuses.')+'</p>'+sealRow()+
 ((game.letters&16383)===16383?btn('l-bell',L('Ouvir a gravação escondida','Play hidden recording'),'gold full'):'')+
 postOrder.map(j=>found(j)?btn('l-read'+j,region(j)+' · '+papers()[j][1],'full'):line(region(j),'—')).join('')+row(btn('book',L('Diário','Journal')),closeCard()))
 if(next==='paperView'){
  const i=openedLetter,[author,title,body]=papers()[i]
  return panel(title,'<div class="sheet"><b>'+seal(i)+'</b><small>'+region(i)+'</small><p>'+body+'</p><em>'+author+'</em></div>'+sealRow()+row(btn('l-letters',L('Colecção','Collection')),closeCard()),'center stationery')
 }
}
function readPaper(a){
 if(a==='letters')return show('letters')
 if(a==='bell'&&(game.letters&16383)===16383){sampleTape(2);return note(L('Na fita, a Bina sussurra «Já podes entrar, Rosa.»','On the tape, Bina whispers “You can come in now, Rosa.”'))}
 const i=a==='pick'?game.area:Number(a.slice(4))
 if(!Number.isInteger(i)||i<0||i>23)return
 if(!found(i)){
  if(i!==game.area||!nearPaper())return
  game.letters|=1<<i;chime(true);save()
 }
 openedLetter=i;show('paperView')
}

// Tools and harvestable props use fixed IDs, independent of quest and scenery batches.
const toolsAt=[[3,65,-68],[1,-44,21],[0,-1.55,-7],[7,-3,94]]
const resources=[[0,3,57,-70],[0,7,6,91],[0,10,-6,89],[1,1,-47,18],[1,3,61,-68],[1,13,4,89],[2,2,64,6],[2,0,-2,10],[2,5,4,93],[2,12,-4,90]]
function toolTitle(i){return [L('Machado','Axe'),L('Pá','Spade'),L('Martelo','Hammer'),L('Catana · Colecção','Machete · Collectible')][i]}
function propName(i){return [L('Árvore marcada','Marked tree'),L('Barro','Clay'),L('Caixote','Crate')][i]}
function makeKit(i){
 const obj=group()
 b(0,.24,0,.85,.48,.56,0x186667);b(0,.5,0,.91,.1,.61,gold)
 b(0,.61,0,.27,.18,.14,wood);b(0,.4,.31,.18,.18,.06,white)
 b(0,1.16,0,.27,.27,.27,[0x4cd48b,0xffbd40,0x61cbed,0xef7b66][i],0,.78)
 flush(obj);obj.visible=false;return obj
}
const kits=toolsAt.map((_,i)=>makeKit(i))
const props=resources.map(([type,id,x,z])=>{
 const obj=group()
 obj.position.set(x,0,z)
 if(type===0){
  b(0,1.48,0,.43,2.96,.43,wood);b(0,1.24,0,.46,.18,.46,gold)
  for(let j=0;j<3;j++)b(0,2.7+j*.68,0,2.2-j*.62,.98,2.1-.57*j,[0x326249,0x6a9c3d,0xa9c549][j])
 }else if(type===1){
  for(let j=-1;j<=1;j++)b(.4*j,.18,0,.46,j?.36:.61,.9,0xc46b3a)
  b(0,.67,0,.2,.2,.2,gold,0,.75)
 }else{
  b(0,.49,0,1,.98,.95,0xa35b34)
  for(let j of [-1,1]){
   b(.35*j,.5,0,.11,1.05,1.02,0xe2aa64)
   b(0,.51,.485*j,1.15,.1,.07,0xe2aa64,0,.79)
  }
  b(0,.91,0,.22,.26,1.03,gold)
 }
 flush(obj);obj.visible=false;return obj
})
function fieldSpot(){
 if(riding||building||swimming())return null
 let best=null,d=2.3
 function add(id,x,z,i,type){
  const dst=Math.hypot(game.x-x,game.z-z)
  if(id===game.area&&dst<d){best={i,type,distance:dst};d=dst}
 }
 toolsAt.forEach(([id,x,z],i)=>{if(!(game.kit&(1<<i)))add(id,x,z,i,0)})
 resources.forEach(([,id,x,z],i)=>{if(!(game.harvested&(1<<i)))add(id,x,z,i,1)})
 return best
}
let swing=0,rebuff=null,flinch=0
function fieldUse(){
 const spot=fieldSpot(),g=game
 if(!spot)return show('equipment')
 const {i,type}=spot
 if(!type){g.kit|=1<<i;if(i<3)g.tool=i+1;chime(true);return keep('play',toolTitle(i)+' ✓')}
 const t=resources[i][0]
 if(!(g.kit&(1<<t)))return show('equipment')
 g.tool=t+1
 const reward=[[4,0,0],[0,3,0],[1,0,2]][t]
 if(!reward.some((v,j)=>v&&g[['wood','clay','fibre'][j]]<[12,6,6][j]))return note(L('Mochila cheia','Bag full'))
 if(!g.wear[t])return show('equipment')
 g.wear[t]=Math.max(0,g.wear[t]-5)
 g.harvested|=1<<i;g.timers[i]=g.seconds+100;g.loot.push([i,...reward])
 swing=.43;toolNoise(t);dustAt(resources[i][2],.94,resources[i][3],t===1?red:wood)
 save();note(L('Aproxima-te para recolher','Move closer to collect'))
}
function neighbours(){
 if(riding||building||swimming())return
 let best,d=2.18
 for(const p of people.concat(cityPeople,cast40)){
  if(!p.root.visible&&(cityPeople.includes(p)||cast40.includes(p)))continue
  const {x,z}=p.root.position,dist=Math.hypot(x-game.x,z-game.z)
  if(dist<d){best=p;d=dist}
 }
 return best
}
const trustScore=()=>clamp(50+respect()+game.conduct,0,100)
function fieldPage(next){
 const g=game
 if(next==='equipment')return panel(L('Utensílios','Tools'),'<p>'+L('Abre as malas verdes com E. Usa a mesma tecla junto de uma árvore com faixa amarela, de um monte de barro ou de um caixote marcado.','Press E to open green cases. Use the same key by a yellow-banded tree, a clay mound or a marked crate.')+'</p>'+
 toolsAt.map(([id,x,z],i)=>line((g.kit&(1<<i)?'✓ ':'')+toolTitle(i)+(i<3&&g.kit&(1<<i)?' · '+g.wear[i]+'%':''),region(id)+' · '+[L('Junto ao terminal','Near departures'),L('A seguir ao cais','Past the pier'),L('Frente à oficina','Opposite the workshop'),L('A norte do terminal','North of departures')][i])).join('')+
 '<p>'+L('Madeira','Wood')+' '+g.wood+'/12 · '+L('Argila','Clay')+' '+g.clay+'/6 · '+L('Fibra','Fibre')+' '+g.fibre+'/6</p>'+btn('w-service',L('Manutenção gratuita dos utensílios','Free tool maintenance'),'full')+row(closeCard(),btn('bag',L('Mochila','Bag'))))
 if(next==='conduct'){
  const score=trustScore(),person=neighbours()
  return panel(L('Respeito','Respect')+' · '+score+'/100','<p>'+(score<35?L('Os moradores estão de pé atrás.','People are wary of you.'):score>=70?L('A comunidade confia em ti.','The community trusts you.'):L('Os vizinhos ainda te estão a conhecer.','The neighbours are getting to know you.'))+' '+L('Concluir trabalhos ajuda. Junto de um morador podes oferecer madeira para as reparações do bairro.','Finish jobs to earn trust. Near a resident you can donate timber for neighbourhood repairs.')+'</p>'+
  (person?.corner40&&score>=35?invite42(person.corner40==='stall'?0:1):'')+
  (person?btn('m-chat',L('Conversar','Talk'),'full')+row(btn('l-give',L('Dar 2 de madeira · +5','Give 2 timber · +5'),'gold'),btn('l-shove',L('Bater · −12','Hit · −12'))):'')+row(closeCard(),btn('l-jobs',L('Trabalhos','Jobs'))))
 }
}
function social(a){
 const p=neighbours(),g=game
 if(!p||mode!=='conduct')return
 const score=trustScore()
 if(a==='give'){
  if(g.wood<2)return note(L('Precisas de 2 de madeira.','You need 2 timber.'))
  if(score===100)return note(L('O bairro já tem tudo.','The neighbourhood has enough.'))
  g.wood-=2;chime(true)
 }else{
  rebuff=p;flinch=.78;swing=.37;noiseHit(.12,.07,620)
 }
 react40(p,a==='give'?1:2)
 g.conduct=clamp(score+(a==='give'?5:-12),0,100)-50-respect()
 return keep('play',a==='give'?L('Obrigado! Vamos reparar o banco da praça.','Thank you! We can mend the bench in the square.'):L('Ei! Afasta-te de mim.','Hey! Stay away from me.'))
}
const sleeves=group(camera)
scene.add(camera)
let shadeKey=-1
function showHands(){
 sleeves.visible=(game.first||building)&&mode==='play'&&motor!==3
 if(!sleeves.visible)return
 const heldTool=building?3:riding||swimming()?0:game.tool
 const detail=game.area===16&&quality>0
 const code=(detail?1000000:0)+(building?(1+brush+glaze*6)*4096:0)+game.skin*4+game.shirt+(game.mtShirt?16:game.jersey?32:0)+heldTool*64+game.outfit*256
 if(code!==shadeKey){
  shadeKey=code;clearGroup(sleeves)
  for(let i of [-1,1]){
   const arm=group(sleeves)
   if(detail)hands51(arm,i,i>0&&!!heldTool)
   else{
   b(0,0,.11,.109,.109,.215,fabricFor(game));b(0,0,.002,.11,.11,.025,0xa43423)
   b(0,0,-.073,.085,.087,.146,skins[game.skin]);b(0,0,-.185,.098,.094,.107,skins[game.skin])
   b(-i*.046,.022,-.168,.037,.047,.06,skins[game.skin])
   if(i<0)b(0,0,-.113,.095,.1,.025,teal)
   }
   if(i===1&&heldTool){
    b(0,.065,-.205,.027,.29,.03,wood,0,0,-.23)
    const metal=0xa7c3bf
    if(heldTool===1){b(-.034,.186,-.239,.115,.056,.049,metal);b(-.095,.181,-.239,.032,.096,.056,0xd3e4da)}
    if(heldTool===2){b(0,.206,-.244,.127,.12,.025,metal);b(0,.267,-.244,.075,.043,.026,metal)}
    if(building&&brush===4){b(0,.192,-.237,.093,.047,.046,metal);b(0,.231,-.237,.094,.055,.043,glazes[glaze]||white)}
    else if(building&&brush===5){b(0,.2,-.237,.08,.08,.08,gold);b(0,.2,-.186,.051,.05,.026,teal)}
    else if(heldTool===3){b(0,.194,-.238,.16,.062,.067,0x344452);b(-.087,.194,-.238,.042,.076,.08,metal)}
   }
   flush(arm,mat,false)
  }
 }
 sleeves.children.forEach((arm,j)=>{
  const i=j?1:-1,t=sin(step*.93)*i*walkMix,motion=j?sin(pi*swing/.43):0
  arm.position.set(i*Math.min(.227,.214*camera.aspect),(heldTool&&j?-.184:-.218)+.013*t+.058*motion+.004*sin(game.seconds*2),-.315-.017*t-.11*motion)
  arm.rotation.set(.34+(heldTool?[.11,-.89,-.51,-1.12][heldTool]:.11)*motion,i*.24,i*.1)
  if(detail){
   const lag=i*cos(step*.93)*walkMix
   arm.position.z-=lag*.012
   if(!j||!heldTool){
    arm.position.y-=.016
    arm.rotation.x-=.085
    arm.rotation.y+=i*.072
    arm.rotation.z+=i*.22
   }
   arm.rotation.x+=.039*lag+.011*sin(game.seconds*2.2+i)
   arm.rotation.z+=i*(.073*t+.024*lag)
  }
 })
}
function fieldFrame(dt){
 swing=Math.max(0,swing-dt);flinch=Math.max(0,flinch-dt)
 if(swing&&!game.first&&!building)hero.arms[1].rotation.x=-1.7*sin(pi*swing/.43)
 showHands()
 kits.forEach((o,i)=>{const [id,x,z]=toolsAt[i];o.visible=id===game.area&&!(game.kit&(1<<i));o.position.set(x,0,z)})
 props.forEach((o,i)=>{
  const age=game.seconds-game.timers[i]+100,fall=age>=0&&age<.48&&game.timers[i]>0
  o.visible=resources[i][1]===game.area&&(!(game.harvested&(1<<i))||fall)
  if(!o.visible)return
  const t=fall?age/.48:0
  o.rotation.z=resources[i][0]===0?t*t*1.5:0
  o.scale.setScalar(1-t*t*.78)
 })

}

// Shared tyre geometry, separate body and sloped cabin.
let motor=0,throttle=0,banking=0,chase=0
const tire38=new T.CylinderGeometry(.5,.5,1,16).rotateZ(pi/2)
function rollingStock38(root,kind){
 const bike=kind===2,van=kind===4
 for(const side of bike?[0]:[-1,1])for(const dir of [-1,1]){
  const x=side*(van?.68:.72),z=dir*(bike?.71:van?1.12:1.05),y=van?.36:.35
  b(x,y,z,.235,y*2,y*2,0x15232c)
  b(x,y,z,.253,.415,.415,0x777f81)
  b(x,y,z,.27,.312,.312,0xc5ceca)
  b(x,y,z,.28,.136,.136,0x303c46)
 }
 const wheels=flush(root,mat,false);wheels.geometry=tire38
}

function buildRide(car){
 const root=group(),ink=0x15232c,glass=0x1f5264,body=car?0xf8ba46:0xcf4633
 rollingStock38(root,car?3:2)
 for(const j of [-1,1]){
  b(car?.56*j:.12*j,car?.74:.85,car?1.62:.94,car?.35:.12,.17,.09,0xfff8cf)
  b(car?.56*j:.12*j,.76,car?-1.62:-.92,car?.38:.14,.18,.11,0xd43627)
 }
 if(car){
  b(0,.67,0,1.56,.51,3.22,body);b(0,.96,-.15,1.5,.22,2.7,body)
  soften38(root,body38,true)
  b(0,1.31,-.19,1.43,.61,2.18,glass);soften38(root,cab38,true)
  b(0,1.65,-.28,1.25,.12,1.72,white)
  b(0,1.005,1.25,1.43,.13,.68,body,0,0,.135)
  for(const j of [-1,1]){
   b(.65*j,1.32,.69,.064,.72,.092,body,0,0,-.47)
   b(.65*j,1.32,-1.15,.07,.68,.11,body,0,0,.22)
   b(.652*j,1.33,-.23,.055,.58,.077,body,0,0,.04)
  }
  for(const j of [-1,1]){
   b(j*.748,1.02,.32,.044,.045,.25,ink)
   b(.79*j,.82,0,.055,.08,2.85,white);b(j*.83,1.21,.69,.23,.15,.18,ink)
   b(0,.45,j*1.61,1.52,.15,.1,ink)
  }
  b(0,.64,-1.64,.55,.19,.06,white);b(0,.645,-1.677,.376,.06,.01,ink);b(0,1.02,-1.42,1.36,.12,.29,body);b(0,1.695,-1.1,1.18,.056,.21,white);b(0,.8,1.62,.61,.18,.11,ink)
 }else{
  b(0,.59,0,.38,.45,1.18,ink);b(0,.81,-.04,.45,.22,1.48,body)
  b(0,.91,-.27,.44,.12,.91,ink);b(0,.91,.71,.43,.51,.34,body)
  b(0,1.18,.57,1.02,.09,.09,ink);b(.25,.5,-.64,.14,.17,.72,0x919384)
 }
 soften38(root,body38,true);contactPatch38(root,car?2.72:1.2,car?5.1:2.6);root.visible=false;return root
}
const scooter=buildRide(false),auto=buildRide(true)
function park(){
 hushRide()
 travelPace=lookAside=reverseDelay=turnInput=0;riding=false;motor=throttle=banking=chase=0
 bicycle.visible=scooter.visible=auto.visible=false;cockpit.visible=false
}
function clearRide(x,z,yaw,id){
 if(!free(x,z)||seaAt(game.area,x,z))return false
 for(let u of [-1,0,1])for(let v of [-1,0,1]){
  const a=u*(id===3?.62:.18),b=v*(id===3?1.32:.6)
  const px=x+a*cos(yaw)+b*sin(yaw),pz=z+a*sin(yaw)-b*cos(yaw)
  if(!free(px,pz)||seaAt(game.area,px,pz))return false
 }
 return true
}
function rideSelect(i){
 if(!i){dismount();if(riding)return;return keep('play')}
 if(building||swimming()||i!==1&&!clearRide(game.x,game.z,game.yaw,i))return note(L('Procura um espaço livre em terra.','Find a clear space on land.'))
 if(!owns(i)&&!hired(i)){
  if(game.coins<price[i])return note(L('Saldo insuficiente.','Not enough money.'))
  game.garage|=1<<(i-2);game.coins-=price[i]
 }
 park();fleetArea=-1;game.usedRide=i;game.parked=game.parked.filter(p=>p[0]!==i);riding=true;motor=i===1?0:i;jump=lift=0;hero.root.rotation.y=pi-game.yaw
 return keep('play',vehicleName(i))
}
// Motion is transient, never restored with a save. Speeds are in world units/s.
let jumpBuffer=0
function requestJump(){
 if(mode!=='play'||swimming()||riding)return
 if(jump>0||lift>0){jumpBuffer=.135;return}
 jumpBuffer=0;lift=4.35;noiseHit(.16,.065,880)
}
let pedalId=null,travelPace=0,turnInput=0,reverseDelay=0,lookAside=0,armLength=0
function cancelMotion(){
 keys.clear();drag=null;pedalId=stickId=null;joyX=joyY=0
 jumpBuffer=travelPace=turnInput=reverseDelay=lookAside=armLength=throttle=banking=0
 if(ckScene?.velocity)ckScene.velocity.set(0,0,0)
 const pad=by('stick')?.firstChild
 if(pad)pad.style.transform=''
}
function readStick(e){
 const node=by('stick'),box=node.getBoundingClientRect()
 if(!box.width||!box.height){joyX=joyY=0;return}
 const x=e.clientX-box.left-box.width/2,y=box.top+box.height/2-e.clientY
 const len=Math.hypot(x,y),scale=clamp((len/box.width-.055)/.31,0,1)/Math.max(.01,len)
 joyX=x*scale;joyY=y*scale
 node.firstChild.style.transform='translate('+joyX*box.width*.29+'px,'+(-joyY*box.height*.29)+'px)'
}
function footStep(dt,f,r,sprint){
 const g=game,d=Math.hypot(f,r)
 const limit=swimming()?2.85:shoreMix>0?1.15:sprint?6.6:3.95
 const goal=limit*Math.min(1,d)
 if(d<.01){travelPace=0;return}
 // Integrate acceleration over the frame so tapping and running cover the same
 // distance at 30 and 120 Hz. Releasing the stick still stops immediately.
 const rate=jump?9:18,dv=(goal-travelPace)*(-Math.expm1(-dt*rate))
 travelPace+=dv
 const length=goal*dt-dv/rate,n=Math.max(1,Math.ceil(length/.125))
 const dx=(f*sin(g.yaw)+r*cos(g.yaw))*length/(n*d)
 const dz=(-f*cos(g.yaw)+r*sin(g.yaw))*length/(n*d)
 for(let i=0;i<n;i++){
  if(stepAllowed(g.x+dx,g.z))g.x+=dx
  if(stepAllowed(g.x,g.z+dz))g.z+=dz
 }
}
const braking=()=>keys.has('Space')||pedalId!==null
// Separate dead zones keep a near-vertical drag straight. A horizontal
// drag can steer while coasting, without accidentally engaging reverse.
function vehicleStick(f,r){
 const axis=(x,dead)=>Math.sign(x)*Math.max(0,Math.abs(x)-dead)/(1-dead)
 const turn=axis(r,.105)
 return [axis(f,.14),turn*(.68+.32*Math.abs(turn))]
}
function drive(dt,f,r){
 const g=game,id=motor||1,car=id===3,bike=id===1
 const max=bike?8:car?12:10
 const steps=Math.max(1,Math.ceil(dt/.012)),h=dt/steps
 if(!bike&&(!g.fuel||!g.condition))throttle=f=0
 for(let i=0;i<steps;i++){
  const opposing=f*throttle<0,speed=Math.abs(throttle)
  const stop=braking()||opposing
  if(opposing)reverseDelay=.13
  else reverseDelay=Math.max(0,reverseDelay-h)
  const target=stop||reverseDelay>0?0:clamp(f,-1,1)*(f<0?(bike?2.6:4):max)
  const accel=stop?(braking()?26:18):!target?(bike?9:6):bike?10:car?7.8:9
  throttle+=clamp(target-throttle,-accel*h,accel*h)
  turnInput+=(clamp(r,-1,1)-turnInput)*(1-Math.exp(-h*(r?12:20)))
  const rate=(car?2.3:bike?3.55:2.95)*Math.min(1,speed/(car?1.65:2.1))/(1+.68*(speed/max)**2)
  const angle=g.yaw+Math.sign(throttle)*turnInput*rate*h
  if(bike||clearRide(g.x,g.z,angle,id))g.yaw=angle
  const x=g.x+h*throttle*sin(g.yaw),z=g.z-h*throttle*cos(g.yaw)
  if(roadOccupied(x,z)||!(bike?stepAllowed(x,z):clearRide(x,z,g.yaw,id))){throttle=0;break}
  g.x=x;g.z=z
 }
 banking+=(-turnInput*throttle*(car?.006:.025)-banking)*(1-Math.exp(-dt*8))
}
const brakeControl=()=>'<button id="brake">'+L('Travar','Brake')+'</button>'

function vehiclePose(dt,speed,r){
 const g=game
 chase+=((riding?Math.min(1,speed/10):0)-chase)*(1-Math.exp(-dt*4))
 scooter.visible=motor===2&&!g.first
 auto.visible=motor===3&&!g.first
 if(motor){
  const obj=motor===3?auto:scooter
  obj.position.copy(hero.root.position);obj.rotation.y=hero.root.rotation.y=pi-g.yaw
  obj.rotation.z=banking
  hero.body.position.y+=.18;hero.body.rotation.x=.24;hero.body.rotation.z=banking
  for(let j=0;j<2;j++){hero.legs[j].rotation.x=-.87;hero.arms[j].rotation.x=-1.16}
 }else if(riding){
  banking+=(-r*chase*.22-banking)*(1-Math.exp(-dt*7))
  hero.body.rotation.z=bicycle.rotation.z=banking
 }
 const out=by('speedo')
 if(out){
  if(out.hidden===riding)out.hidden=!riding
  if(riding){
   const value=(braking()?L('Travão · ','Brake · '):throttle<-.01?'R · ':'')+Math.round(speed*3.6)+' km/h'
   if(out.textContent!==value)out.textContent=value
  }
 }
}

// The borrowed stage is rebuilt with a distinct skyline and street furniture.
function districtDetail(id,accent){
 const pine=(x,z,h)=>{
  b(x,h/3,z,.44,h*.7,.44,wood)
  for(let n=0;n<5;n++)b(x,h*(.44+n*.125),z,3.7-n*.65,h*.22,3.7-n*.65,n%2?0x397554:0x205445)
 }
 const pole=(x,z,h,c)=>b(x,h/2,z,.35,h,.35,c)
 const sign=(x,y,z,w)=>{b(x,y,z,w,1.18,.24,accent);enamel(x,y,z+.14,region(id).toUpperCase(),w*.92)}
 if(id===5){
  for(let j of [-1,1]){
   for(let i=0;i<4;i++){
    const x=j*(13+i%2*3),z=88+Math.floor(i/2)*5
    wall(x,z,2.78,4.8)
    for(let k=0;k<1+i%3;k++){
     b(x,1.2+2.41*k,z,2.78,2.4,4.8,[teal,red,0x234e76,gold][(i+k)%4])
     for(let l=-2;l<=2;l++)b(x+.52*l,1.2+2.41*k,z+2.43,.07,2.39,.07,white)
    }
   }
   const x=16*j
   b(x,6,76,1.3,12,1.3,ochre);b(x-6*j,12,76,16,.56,.64,gold)
   b(x-5*j,13.4,76,12,.18,.14,wood,0,j*.24)
   b(x,13,76,.47,4,.47,ochre);b(x-11*j,9.2,76,.1,5.6,.13,dark)
   b(x-11*j,6.6,76,1.4,.37,.8,red)
  }
  sign(-13,3.6,90.65,5)
 }else if(id===6){
  for(let j=-3;j<=3;j++){
   const x=j*5.6,z=59+Math.abs(j)*1.8,h=4+(j+3)%3
   b(x,-.32,z,4.75,.74,1.35,wood);pole(x,z,h,wood)
   for(let i=0;i<9;i++)b(x+1.48-i*.16,.54+i*h/10,z,3.03-i*.32,h/10,.14,j%2?white:0xffcf73)
  }
  for(let i=0;i<4;i++)b(0,.23+i*.4,104+i*1.2,27,1+i*.7,1.24,white)
  for(let i=-4;i<=4;i++)b(i*2.25,4.36-Math.abs(i)*.28,84,2.31,.12,.16,wood,0,i>0?-.12:.12)
  for(let j of [-1,1])pole(j*10,84,3.2,wood)
  for(let i=-9;i<=9;i++)b(i,4.03-Math.abs(i)*.12,84,.68,.53,.09,[gold,red,teal][(i+9)%3])
  sign(-6,3.6,86,4)
 }else if(id===7){
  for(let j of [-1,1]){
   for(let k=0;k<8;k++){
    const z=74+3.6*k,x=j*16
    pole(x,z,4,wood);b(x,4,z,6,.23,3.7,k%2?0xab6645:0xa25d31,0,-j*.16)
    for(let i=0;i<4;i++)b(x-j,.25+.53*i,z,2.54,.5,2.33,i%2?0xf1ac44:wood)
   }
  }
  sign(-13.6,3.35,89,6)
 }else if(id===8){
  for(let j of [-1,1])for(let k=0;k<5;k++){
   const x=10*j,z=76+5*k
   pole(x,z,4,0x475361);b(x,4,z,6.7,.24,5.12,0x275461,0,j*.13)
   b(x-3*j,3.58,z,.16,.32,5.16,white)
   b(x,1,z,3,.25,.71,wood)
  }
  b(0,5,74,26,.5,2.4,red)
  for(let j=-12;j<=12;j++)b(j,5.6,75,.08,1,.08,white)
  b(0,6.15,75,25,.14,.13,white);sign(0,5,75.29,6)
  b(0,7.53,74,2.9,2.9,1,0x223a48);enamel(0,7.5,74.55,'05:17',2.8)
 }else if(id===9){
  for(let i=-8;i<=8;i++){pine(i*3,63+sin(i)*2,6+cos(i)*3);if(i%2)pine(i*2,103,7)}
  for(let j of [-1,1]){
   for(let k=0;k<6;k++)pine(j*16,73+k*5,5+sin(6*k)*3)
   b(j*2.52,5,65,6,.32,6,0x245866,0,-j*.54)
  }
  b(0,2,65,9,4,5,0xf1d6a3);sign(0,3.34,67.6,6)
 }else if(id===10){
  for(let j of [-1,1])for(let k=0;k<6;k++){
   for(let i=0;i<14;i++)b(j*(13+k),.21+.45*k,70+2.2*i,1,1.5+.33*k,2.19,[0x53823a,0x81b342,0x326434][(k+i%2)%3])
  }
  for(let j of [-1,1])pole(j*3,84,4,wood)
  sign(0,4,84,6.7)
 }else if(id===11){
  for(let j of [-1,1])for(let i=0;i<5;i++){
   const x=j*4.65,z=84+4*i
   pole(x,z,3.5,wood);b(x+j*1.84,3.3,z,4,.11,3.96,[teal,red,ochre][i%3],0,-j*.15)
   for(let k=0;k<6;k++)b(x+j*(.46+.55*k),2.67,z,.53,1.32,.12,[gold,0x304a67,red][k%3])
  }
  sign(0,3.8,84,9.5)
 }else if(id===12){
  for(let j of [-1,1])for(let n=0;n<5;n++){
   const x=10*j,z=75+n*5
   b(x,2.3,z,.53,4.6,.53,white);b(x,4.7,z,4.22,.45,5.15,red)
   for(let dz of [-.74,.74])for(let k=0;k<4;k++)b(x-j*1.15,.48,z+dz,.18,.93,.43,dark,0,0,k*pi/4)
   b(x-j*1.15,.7,z,.17,.18,1.6,gold);b(x-j*1.15,1,z+.62,.12,.82,.13,teal)
  }
  sign(0,4,68.9,7)
 }else if(id===13){
  for(let j of [-1,1]){
   for(let z of [75,83]){
    b(2.86*j,4.6,z,.58,9.2,.6,0xa73927);b(0,8.4,z,6.1,.52,.44,0x9f3422)
   }
   for(let k=-10;k<=10;k++){
    const t=k*.4,h=5.4+.195*t*t
    b(2.73*j,h,79+t,.15,.14,.76,dark,0,0,-Math.atan(.39*t))
    b(2.73*j,h/2,79+t,.06,h,.09,0x75392c)
   }
   for(let n=0;n<4;n++){
    const x=16*j,z=69+n*9
    b(x,2.4,z,2.12,5,2.1,0x824425)
    for(let i=-2;i<=2;i++){b(x+i,5.1,z,.6,3.3,.64,wood,0,-i*.36);b(x+1.5*i,6+cos(i),z,2.9,1.3,3.3,0x718239)}
   }
  }
  sign(0,7.4,83.3,5.3)
 }
}

// The market, drawing school and canteen share a continuous walkable street.
const manicaStops=[[-6,76.8],[6.5,90],[9,74],[-11,73],[-7,91],[0,98]]
function isRoom(x,z){return z<82.2&&z>69.7&&Math.abs(x)>2.12&&Math.abs(x)<13.12}
function manicaLabel(i){
 return [L('Paula · Cantina','Paula · Canteen'),L('Mercado','Market'),L('Escola de desenho','Art school'),L('Armário','Cupboard'),L('Mural','Mural'),L('Terminal','Terminal')][i]
}
function canteenMission(g){
 const i=[0,1,2,3].find(j=>!(g.chimoio&(1<<j)))||0
 return [19,14,i,[
  g.chimoio===15?L('Volta à Paula e confere as datas.','Compare dates with Paula.'):L('Entra na cantina e fala com a Paula.','Meet Paula inside the canteen.'),
  L('Lê a guia na banca de fruta.','Read the fruit stall delivery slip.'),
  L('Procura o desenho na escola.','Find the drawing at the art school.'),
  L('Abre o armário da cantina.','Open the canteen cupboard.')
 ][i]]
}
function manicaHint(i){
 return [L('A partir do terminal, segue pela avenida. Entra pela porta à esquerda, debaixo do letreiro verde. Desce do veículo com F.','From the terminal, follow the avenue. Walk through the doorway on the left under the green sign. Press F to dismount.'),
 L('A balança está junto das laranjas, debaixo do toldo às riscas.','The scales are by the oranges under the striped awning.'),
 L('Entra na escola à direita. A Lídia guardou o desenho num cavalete.','Walk into the school on the right. Lídia kept the drawing on an easel.'),
 L('Regressa à cantina. Passa pela Paula e olha para o fundo à esquerda.','Back in the canteen, walk past Paula to the far left corner.')][i]
}
function recordSummary(){
 return (game.record===1?L('Li a linha autorizada.','I read the authorised entry.'):L('A Paula gravou uma declaração sem nomes.','Paula recorded a statement without names.'))+' '+
 L('Elisa chegou três dias depois da cheia. Partiu com uma criança rumo ao Dondo.','Elisa arrived three days after the flood. She left for Dondo with a child.')
}
function sketchLink(){
 return game.errands&512?btn('m-sketch',L('Caderno da Lídia','Lídia’s sketchbook'),'full'):''
}
function enterManica(i){
 if(i===4)return show('mural')
 if(!i)return show('paula')
 if(i===3&&!(game.chimoio&4))return note(L('A Paula pediu o desenho da escola antes de abrir o armário.','Paula wants the school drawing before you open the cupboard.'))
 show(['','manifest','easel','drawer'][i])
}
function manicaPage(next){
 if(next==='streetChat')return chatter()
 const g=game
 const backToStreet=()=>row(closeCard(),btn('book',L('Diário','Journal')))
 if(next==='sketch')return panel(L('A pedra que desenha','The rock that draws'),'<div class="ridge"><i></i></div><p>'+L('Lídia desenhou a mesma encosta a duas horas diferentes. Escolhe uma página para mudares a luz em Chimoio.','Lídia drew the same ridge twice. Choose a page to change the light in Chimoio.')+'</p>'+row(btn('m-morning',L('Manhã','Morning'),!g.dusk?'gold':''),btn('m-sunset',L('Poente','Sunset'),g.dusk?'gold':''))+backToStreet())
 if(next==='mural')return panel(manicaLabel(4),'<h2>'+L('Hoje na praça','Today in the square')+'</h2><p>'+L('A cooperativa procura uma caixa de fruta. Na escola, a Lídia quer terminar um desenho antes do pôr do sol.','The co-op is looking for a crate. At school, Lídia needs to finish a drawing before sunset.')+'</p>'+row(closeCard(),btn('l-jobs',L('Trabalhos locais','Local jobs'),'gold'))+sketchLink())
 if(next==='paula'){
  if(g.record)return panel('Paula · Chimoio','<blockquote>'+recordSummary()+'</blockquote><p>'+L('O Bento Júnior guardou uma maquete no Dondo. A Lídia e a cooperativa também precisam de ajuda aqui.','Bento Júnior kept a model in Dondo. Lídia and the co-op could also use help here.')+'</p>'+row(closeCard(),btn('l-jobs',L('Trabalhos','Jobs'))))
  const start=!!(g.chimoio&1),ready=g.chimoio===15&&g.reports===10
  const copy=g.reports<10?L('Ainda guardo as fichas da antiga cantina. Se encontrares um recibo em Tete, traz-mo. Podes investigar a caixa enquanto esperas.','I kept the tokens from the old canteen. Bring me any receipts you find in Tete. You can investigate the box in the meantime.'):
   L('«Lembro-me daquele dia. Paguei ao fornecedor com o dinheiro da Elisa. Mas a caixa voltou cheia. Ela ainda não tinha vindo buscar a comida.»','“I remember that day. I paid the supplier with Elisa’s money. But the box came back full. She hadn’t picked up the food yet.”')
  return panel('Paula · Chimoio','<p>'+copy+'</p>'+
   (ready?'<div class="sheet"><small>'+L('RECIBO · DIA 1','RECEIPT · DAY 1')+'</small><p>'+L('Duas refeições pagas. Uma ficha grande e uma pequena, picadas no dia 3.','Two meals paid for. One large and one small token, punched on day 3.')+'</p></div><h2>'+L('Em que dia foi servida a comida?','When was the food served?')+'</h2>'+row(btn('m-day1',L('Dia 1','Day 1')),btn('m-day3',L('Dia 3','Day 3'))):
    '<p class="mini">'+(g.chimoio===15?L('Provas guardadas. Conclui M18 para comparar o recibo.','Evidence saved. Finish M18 to compare the receipt.'):manicaHint(start?canteenMission(g)[2]:1))+'</p>')+
   row(closeCard(),...(start?[]:[btn('m-start',L('Abrir a caixa','Open the box'),'gold')])))
 }
 const j=['manifest','easel','drawer'].indexOf(next)
 if(j!==-1){
  const body=[
   L('O fornecedor recebeu o pagamento no dia 1. As duas fichas voltaram intactas. As refeições só saem quando a cantina pica as fichas.','The supplier received payment on day 1. Both tokens came back intact. Meals only leave the kitchen when the tokens are punched.'),
   L('Ao lado da porta verde, uma criança desenhou uma tigela azul. Debaixo do desenho há um recado da Paula. «Deixei as fichas na gaveta com este sinal.»','Beside the green door, a child drew a blue bowl. Paula wrote underneath, “I left the tokens in the drawer with this sign.”'),
   L('O carimbo das duas fichas diz DIA 3. A grande dá direito a uma refeição de adulto. A pequena é de criança.','Both tokens are stamped DAY 3. The large one is for an adult meal. The small one is for a child.')
  ][j]
  if(j===2&&!(g.chimoio&8))return panel(manicaLabel(3),'<p>'+L('Qual é a marca da gaveta no desenho?','Which mark matches the drawing?')+'</p>'+row(btn('m-sun',L('Sol','Sun')),btn('m-bowl',L('Tigela azul','Blue bowl')),btn('m-bird',L('Ave','Bird')))+closeCard())
  return panel(manicaLabel(j+1),'<div class="sheet">'+(j===1?'<div class="bowl"></div>':'<small>'+L('CANTINA   /   CHIMOIO','CANTEEN   /   CHIMOIO')+'</small>')+'<p>'+body+'</p></div>'+row(closeCard(),btn('m-save',L('Guardar pista','Save clue'),'gold')))
 }
 if(next==='permission')return panel(L('A folha de presenças','The attendance sheet'),'<p>'+L('Paula abre o registo e cobre as outras linhas. «Podes ler esta. Se preferires, faço uma declaração para a rádio sem dizer nomes.»','Paula opens the register and covers the other entries. “You may read this line. Or I can record a statement for the radio without naming anyone.”')+'</p>'+btn('m-line',L('Ler a linha autorizada','Read the authorised entry'),'full')+btn('m-voice',L('Gravar a declaração','Record the statement'),'full')+closeCard())
 if(next==='dispatch')return panel('M19 ✓ · Chimoio','<blockquote>'+recordSummary()+'</blockquote><p>'+L('Dário olha para a ficha pequena. «Eu já estava em Tete. Quem era a outra criança?»','Dário looks at the small token. “I was already in Tete. Who was the other child?”')+'</p><p class="mini">'+L('M20 · Viaja até ao Dondo e procura Bento Júnior junto da plataforma.','M20 · Travel to Dondo and meet Bento Júnior by the platform.')+'</p>'+backToStreet())
}
function manicaAct(a){
 const g=game
 if(a==='chat')return streetTalk()
 if(g.errands&512){
  if(a==='sketch')return show('sketch')
  if(mode==='sketch'&&(a==='sunset'||a==='morning')){g.dusk=a==='sunset';if(g.dayMinute>=0)g.dayMinute=g.dusk?1080:360;setDistrictLight();return keep()}
 }
 if(g.area!==14)return
 const i=['paula','manifest','easel','drawer'].indexOf(mode)
 if(i>=0&&dist(i)<2.3){
  if(i===3&&a==='bowl'&&g.chimoio&4){g.chimoio|=8;save();return show('drawer')}
  if(i===3&&(a==='bird'||a==='sun'))return note(L('Revê o desenho na escola.','Look at the drawing again.'))
  if(i===0&&a==='start'||i>0&&a==='save'&&(i!==3||g.chimoio&8)){
   g.chimoio|=1<<i;chime(true);return keep('play',L('Pista guardada','Clue saved'))
  }
 }
 if(g.reports!==10||g.chimoio!==15||dist(0)>=2.3)return
 if(mode==='paula'&&a==='day1')return note(L('O recibo prova o pagamento. Verifica o carimbo das fichas.','The receipt proves payment. Check the stamp on the tokens.'))
 if(mode==='paula'&&a==='day3')return show('permission')
 if(mode==='permission'&&(a==='line'||a==='voice')){
  g.record=a==='line'?1:2;g.reports=11;chime(true);return keep('dispatch')
 }
}

// Shared street life. Dynamic geometry is discarded when the northern stage changes.
const streetSigns=[],streamers=[],fans=[]
let speaker=null
function setDistrictLight(){
 const a=mode==='create'?0:game.area,morning=a===14?!game.dusk:[6,9,10,17].includes(a)
 const [x,z]=centre(a)
 const forced=mode!=='create'&&look43>0
 const timed=mode==='concert'||forced||mode!=='create'&&game.dayMinute>=0
 const hour=mode==='concert'?21:forced?(look43===1?18.6:21.5):game.dayMinute/60
 const night=timed?1-T.MathUtils.smoothstep(cos((hour-12)*pi/12),-.39,.04):0
 const day=timed?T.MathUtils.smoothstep(cos((hour-11)*pi/12),-.14,.43):Number(morning)
 sky.material.uniforms.dawn.value=day
 sky.material.uniforms.night.value=night
 sun.intensity=2.48-night*1.91
 rim.intensity=.84-.44*night
 sun.position.set(x+(morning?20:-19),morning?32:a===14?20:26,z-39)
 sun.color.setHex(morning?0xffe5b9:0xffcf83)
 skylight.color.setHex(morning?0xfff8ed:0xffeee8);skylight.groundColor.setHex(morning?0xf3d9c0:0xffbcba)
 skylight.intensity=morning?1.86:1.61
 rim.color.setHex(morning?0xffdea7:0xffb859)
 scene.fog.color.setHex(morning?0xffe6c8:0xffbc91)
 scene.fog.density=morning?.019:.0145
 if(timed){
  const tint=(dark,bright)=>new T.Color(dark).lerp(new T.Color(bright),day)
  sun.position.set(x-19+day*39,23+day*11,z-39)
  sun.color.copy(tint(0xffbf72,0xffebc7)).lerp(new T.Color(0xa1c4ff),night)
  skylight.color.copy(tint(0xffddd0,0xdcecff)).lerp(new T.Color(0xb8ccff),night)
  skylight.groundColor.copy(tint(0xedaaa2,0xd2bb9c)).lerp(new T.Color(0x736a9e),night)
  skylight.intensity=1.58+.19*day-.56*night
  rim.color.copy(tint(0xffb859,0xffdea7)).lerp(new T.Color(0x8299ff),night)
  scene.fog.color.copy(tint(0xffb590,0xc5deeb)).lerp(new T.Color(0x394262),night)
  scene.fog.density=.0145+.0045*day
 }
 if(a>=18)scene.fog.density=.024
 dryTint=scene.fog.color.getHex();dryMist=scene.fog.density
 // Colour and intensity do not change the light-space depth of static geometry.
 const at=sun.position
 if(sun.userData.area65!==a||sun.userData.x65!==at.x||sun.userData.y65!==at.y||sun.userData.z65!==at.z){
  renderer.shadowMap.needsUpdate=true
  Object.assign(sun.userData,{area65:a,x65:at.x,y65:at.y,z65:at.z})
 }
}
function wanderer(x,z,radius,i){
 const p=resident(x,z,i%5,(i+1)%4,i%4,i%2,'visitor',0)
 p.route={radius,rate:.5+i%4*.076};p.pace=i*.5
 return p
}
function streetTalk(){
 const p=neighbours()
 if(!p||mode!=='conduct')return
 speaker=p;show('streetChat')
}
function chatter(){
 const g=game,score=trustScore(),p=speaker
 if(p?.corner40&&score>=35)return chat40(p)
 if(p?.day&&score>=35)return neighbourCard(p)
 const text=score<35?L('Ainda há gente magoada aqui. Se queres ajudar, precisamos de madeira para os bancos da praça.','People are still hurt. If you want to help, we need timber for the benches in the square.'):
  p?.local==='bento'?(g.invite?L('Há anos que não ouço aquele indicativo. Se chegares à Beira, grava-o para mim.','I haven’t heard that call sign in years. Record it for me if you reach Beira.'):L('Sete bancos para os passageiros. Mas ninguém comprava bilhete para o oitavo.','Seven benches for passengers. But no one ever bought a ticket for the eighth.')):
  g.area===23?L('O chapa da faixa azul vai da baixa à estação. A Íris já estava lá às cinco.','The blue-striped minibus runs from downtown to the station. Íris was already there at five.'):
 g.area===22?L('A Lina ainda guarda o desenho do primeiro banco que fez na oficina.','Lina still has the sketch of the first bench she made at the workshop.'):
 g.area===21?L('A Joana desenha as nuvens no livro da cozinha. Foi assim que datou uma fotografia.','Joana draws clouds in her kitchen ledger. That is how she dated a photograph.'):
 g.area===20?L('Na biblioteca há nove desenhos à vista. Volta ao muro depois de um aguaceiro e conta outra vez.','The library has nine pictures. Count them again after a shower.'):
 g.area===19?L('O Félix encontrou seis assinaturas no livro da associação. Os músicos tiveram de pedir os instrumentos emprestados.','Félix found six signatures in the association book. The musicians had to borrow their instruments.'):
 g.area===18?L('Lê os nomes dos três barcos, do primeiro ao último. É o refrão que a professora procura.','Read the names of the boats from first to last. That is the chorus the teacher is looking for.'):
 g.area===17?L('O Zito prometeu uma regata. Só falta acabar a bandeira.','Zito promised us a regatta. All we need is the flag.'):
 g.area===16?L('Quando o som da rádio falha, a Lurdes encosta o ouvido à chapa. Diz que até a chuva tem um indicativo.','When the radio cuts out, Lurdes listens to the roof. She says even the rain has a call sign.'):
  g.area===15?(g.errands&2048?L('Já viste a tua camisola no diário? Leva-a para o próximo jogo!','Seen your jersey in the journal? Wear it to the next match!'):L('O guarda-redes não pára quieto. Espera que ele se afaste e escolhe o canto.','The keeper never stands still. Wait for him to move, then pick your corner.')):
  p?.local==='paula'?(g.record?L('Ainda ouço o barulho da ficha pequena no fundo da lata. Espero que o Dário encontre a resposta.','I can still hear the little token rattling in the tin. I hope Dário finds his answer.'):L('Para guardar comida até amanhã, deixa a ficha comigo. No dia em que vieres comer, faço um furo.','Leave your token with me to keep a meal for tomorrow. I punch it on the day you eat.')):
  p?.local==='lidia'?(g.errands&512?L('Vira a página do caderno no diário. Vês como muda a encosta?','Turn a page in your sketchbook. See how the ridge changes?'):L('Olha para a sombra da pedra. Se a copiares bem, empresto-te o meu caderno. Vê o mural da praça.','Look at the shadow on the rock. Sketch it for me and I’ll lend you my notebook. Check the mural.')):
  score>=70?who()+L('! O pessoal da praça falou bem de ti. Há sempre lugar à nossa mesa.','! The people in the square speak highly of you. There’s always a seat at our table.'):
  g.area===14?(g.errands&256?L('As laranjas já chegaram à escola. Ainda bem que viste o desenho na caixa.','The oranges reached the school. Good thing you noticed the mark on the crate.'):L('Vês o toldo às riscas? A senhora da cooperativa anda à procura de uma caixa com uma tigela azul.','See that striped awning? The co-op is looking for a crate marked with a blue bowl.')):
  g.area===2?L('Se a Bina estiver ocupada, procura a Lia à esquerda da torre. Ela desenha os nossos mapas.','If Bina is busy, try Lia to the left of the tower. She draws our maps.'):
  g.area===0?L('A Lina tem uma maquete na oficina. Foi com ela que aprendi a levantar a minha primeira casa.','Lina has a model in the workshop. That’s how I learnt to build my first house.'):
  g.area===5?L('A Yara guarda uma fotografia da chapa. Podes pedir-lha ou ir até à bóia.','Yara has a photo of the plate. Ask her or go to the buoy.'):
  found(g.area)?L('Já reparaste nas letras dos selos? Lê-as pela ordem no diário.','Have you noticed the letters on the stamps? Read them in journal order.'):L('Passou aqui alguém com um envelope. Procura o selo vermelho perto da rua principal.','Someone came by with an envelope. Look for a red seal near the main road.')
 return panel(p?.local==='paula'?'Paula':p?.local==='lidia'?'Lídia':region(),'<blockquote>'+text+'</blockquote>'+row(closeCard(),btn('l-jobs',L('Trabalhos locais','Local jobs'))),'dialog')
}
function streetFrame(t,dt){
 if(freight)freight.position.x=((game.seconds*4.8+28)%104)-52
 sky.material.uniforms.breeze.value=t
 for(let j=0;j<streamers.length;j++)streamers[j].rotation.x=.12+(.14+.27*gust38.value)*sin(t*1.64+j)+.08*sin(t*3.3)
 for(const fan of fans)fan.rotation.y=t*2.25
}
function refreshStreetSigns(){for(const cb of streetSigns)cb()}
function nameBoard(x,y,z,pt,eng,w,bg){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=96
 const c=canvas.getContext('2d'),map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const face=new T.Mesh(new T.PlaneGeometry(w,w*96/512),new T.MeshBasicMaterial({map}))
 face.position.set(x,y,z);scene.add(face)
 streetSigns.push(()=>{c.fillStyle=bg;c.fillRect(0,0,512,96);c.fillStyle='#fff4cd';c.font='900 64px Segoe UI, sans-serif';c.textAlign='center';c.fillText(L(pt,eng),256,70,474);map.needsUpdate=true})
}
function roomShell(x,accent,school){
 const lime=school?0xffd38c:0xffefd1,base=school?0xa45034:0x158479
 // Painted masonry, a wide opening and two louvred windows.
 b(x,.002,76,11,.044,12,0xbe824e)
 for(let i=0;i<23;i++)b(x,.025,70.42+i*.5,10.78,.014,.475,i%3?0xe7ac6f:0xdea36b)
 wall(x,70,11,.26,5);b(x,2.48,70,11,5,.26,lime)
 for(let j of [-1,1]){
  const edge=x+j*5.46,w=x+j*3.6
  b(edge,2.49,76,.25,5,12,lime);wall(edge,76,.25,12,5)
  b(edge-j*.12,.45,76,.08,.9,12,base)
  wall(w,82,3.8,.31,5)
  for(let [y,h] of [[.61,1.22],[4.07,1.86]])b(w,y,82,3.8,h,.32,lime)
  for(let k of [-1,1])b(w+.0+k*1.55,2.22,82,.72,2.22,.32,lime)
  b(w,.42,82.22,3.8,.83,.19,base)
  for(let k=-1;k<=1;k++)b(w+k*.97,2.18,82,.1,2.05,.3,accent)
  for(let k=0;k<3;k++)b(w,1.22+k*.94,82,2.6,.12,.51,accent)
  b(x+j*1.71,1.87,82.12,.22,3.74,.42,accent)
  for(let n=0;n<5;n++)b(x+j*1.71,.3+n*.7,82.36,.155,.13,.07,gold)
  b(w,3.45,82.44,3.1,.14,1.35,accent,0,0,.24)
 }
 b(x,4.35,82,3.4,1.3,.3,lime)
 b(x,4.08,82.25,5.3,1.05,.22,accent)
 if(game.area===15)nameBoard(x,4.09,82.38,'ESCOLA DE OFÍCIOS','TRADE SCHOOL',5.14,'#134b70')
 else nameBoard(x,4.09,82.38,school?'ESCOLA DE DESENHO':'CANTINA DA PAULA',school?'ART SCHOOL':'PAULA’S CANTEEN',5.14,school?'#a43529':'#075b55')
 b(x,.5,70.14,10.9,1,.1,base)
 for(let k=0;k<8;k++)b(x,4.84,70.7+1.54*k,11.12,.33,.18,wood)
 for(let k=0;k<8;k++)b(x,5.07+k*.22,76,11.99-k*1.37,.29,13.24-k*1.55,k%2?0xc75330:0xda6538)
 b(x,5.02,76,12.23,.21,13.45,0xffdeac)
 for(let j of [-1,1]){
  b(x+j*3.65,4.27,76,.05,.88,.05,dark);b(x+j*3.65,3.85,76,.76,.28,.76,accent);b(x+j*3.65,3.64,76,.36,.21,.36,0xffdb72)
 }
 flush()
 const fan=group(scene,x,4.11,76);fans.push(fan)
 b(0,.31,0,.11,.77,.11,dark)
 for(let j=0;j<3;j++){const a=j*pi*2/3;b(.71*sin(a),0,.71*cos(a),.32,.08,1.44,wood,a)}
 flush(fan,mat,false)
}
function tableAt(x,z,w,d){
 b(x,.97,z,w,.14,d,0xa14e29);wall(x,z,w,d,1.15)
 for(const i of [-1,1])for(const j of [-1,1])b(x+i*(w/2-.12),.49,z+j*(d/2-.13),.12,1,.12,wood)
}
function fruitTree(x,z,r){
 wall(x,z,.48,.48,3.8)
 b(x,1.7,z,.43,3.44,.46,wood)
 for(let n=0;n<10;n++){
  const u=x+sin(n*2.3)*1.23,v=z+cos(n*2.3)*1.22
  b(u,3.55+.47*sin(n),v,1.65,1.75,1.47,[0x488037,0x779c3e,0xa2af31][n%3])
  b(u,2.57+.49*sin(n),v,.24,.24,.24,n%2?gold:0xff7122)
 }
 b(x,4.55,z,2.11,1.63,2.2,0x94af41)
}
function chimoioStreet(){
 b(0,-1,83,78,2,93,0xc77c49)
 b(0,.006,83,4.45,.016,42,0xeeb67b)
 b(0,.006,85,29,.017,3.66,0xe8a86b)
 for(let i=0;i<194;i++){
  const x=28*rnd()-14,z=68+31*rnd()
  if(!isRoom(x,z))b(x,.016,z,.14+.45*rnd(),.018,.12,pick([0xf5bd75,0xab5d39,0xda9252]))
 }
 // A terraced ridge with the profile drawn by the students.
 for(let k=-11;k<=11;k++){
  const h=5+14*Math.exp(-((k-1)**2)/17)+3*cos(.9*k)
  for(let j=0;j<4;j++)b(k*3.17,(h+j)*.5,49-j*2.7,3.6,h+j,3.64,[0x768449,0x967355,0xaf8266,0xd9a87e][j])
  b(k*3.17,h+.15,49,3.75,.68,3.62,0x839643)
 }
 for(let side of [-1,1]){
  for(let j=0;j<4;j++)house(side>0?39:-18,71+j*8,4.4,5.9,3.29+j%2,side<0?red:teal,true)
  for(let j=0;j<3;j++)fruitTree(side*12.9,85+j*6+(side>0?2:0),j)
  for(let j=0;j<4;j++)fruitTree(side*(3+j*3.8),65+cos(j),j)
  for(let k=0;k<38;k++){
   const x=side*(10.5+rnd()*4),z=83+rnd()*16
   b(x,.14,z,.24,.44,.22,0x648538);b(x,.4,z,.29,.18,.29,pick([gold,red,white,0xe96286]))
  }
 }
 roomShell(-7.65,teal,false);roomShell(7.65,red,true)
 // Kitchen tiles, pigeonholes, cups and a blue bowl.
 tableAt(-5.45,75.22,4.25,1)
 for(let j=0;j<4;j++){b(-6.5+j*.79,1.17,75.19,.5,.24,.53,white);b(-6.5+j*.79,1.32,75.2,.41,.07,.41,ochre)}
 b(-10.93,1.45,71.03,3.22,2.9,.98,wood);wall(-10.93,71.03,3.22,.98,3)
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const x=-11.94+i,z=71.55,y=.55+j*.86
  b(x,y,z,.93,.77,.1,0xdb9553);b(x,y,z+.09,.23,.13,.08,dark)
 }
 b(-10.93,1.43,71.7,.56,.26,.07,0x076bba);b(-10.93,1.59,71.7,.74,.07,.07,0x147ec9)
 for(let j=0;j<4;j++){
  b(-6+j*.83,1.44,70.23,.78,2.7,.26,0xa56432)
  for(let k=0;k<8;k++)b(-6+j*.83,1.31+.18*k,70.38,.46,.144,.14,k%2?teal:gold)
 }
 tableAt(-10.85,78,2.7,1.2)
 for(let j of [-1,1]){b(-10.85,.35,78+j,2.5,.72,.4,wood);wall(-10.85,78+j,2.5,.44,.75)}
 // Classroom and drawing stand.
 b(6.95,2.21,70.28,6.35,2.55,.32,wood);b(6.95,2.23,70.46,6.12,2.32,.09,0x1e5143)
 for(let k=0;k<18;k++)b(4.44+k*.3,2.4+.46*sin(k*.45),70.55,.33,.074,.02,white,0,.5*cos(k*.45))
 for(let j of [-1,1])b(9+j*.58,1.27,72.24,.13,2.64,.17,wood,0,j*.23)
 wall(9,72.24,1.81,.57,2.5)
 b(9,1.93,72.5,2,1.61,.1,white);b(8.66,1.78,72.59,.72,1.24,.04,teal);b(9.46,1.56,72.58,.53,.24,.04,0x076bba)
 b(9.46,1.73,72.58,.71,.07,.05,0x147ec9)
 for(let j of [0,1,2]){tableAt(4.54,73+j*3,2.56,1.05);b(4.6,1.07,73+j*3,.86,.04,.62,white);b(4.34,1.11,73+j*3,.43,.06,.05,red,.24)}
 kiosk(6.55,88.7,0xf27326);kiosk(9.96,88.7,teal)
 b(6.55,1.6,89.31,.58,.12,.5,0x275271);b(6.55,1.75,89.31,.22,.34,.15,dark);b(6.55,1.95,89.31,.7,.1,.55,white)
 for(let j=0;j<15;j++)b(5.65+.2*(j%3),1.44+.22*Math.floor(j/6),89+.17*(j%2),.22,.22,.22,0xff7722)
 b(-7,1.85,89.8,4.3,2.8,.27,teal);wall(-7,89.8,4.3,.27)
 for(let i=0;i<10;i++)b(-8.7+i*.38,1.85+.13*cos(i),89.99,.34,1.35+.74*sin(i),.13,[gold,white,red][i%3])
 nameBoard(-7,2.93,90,'CHIMOIO','CHIMOIO',3.4,'#125448')
 for(const z of [84,92.7]){
  for(let j of [-1,1]){b(j*10,2.39,z,.13,4.78,.13,wood);wall(j*10,z,.14,.14)}
  flush()
  const string=group(scene,0,4.88,z);streamers.push(string)
  for(let j=-12;j<=12;j++){
   const y=.0064*j*j-.85
   b(j*.8,y,0,.85,.052,.055,wood,0,j*.015)
   b(j*.8,y-.26,0,.45,.48,.08,[red,teal,gold,white][(j+12)%4])
   b(j*.8,y-.56,0,.24,.16,.08,[red,teal,gold,white][(j+12)%4])
  }
  flush(string,mat,false)
 }
 nameBoard(5,2.62,98.6,'TERMINAL','TERMINAL',3.72,'#1c5464')
 b(5,1.49,98.38,3.75,2.99,.31,teal);wall(5,98.38,3.75,.31)
 flush();refreshStreetSigns()
 resident(-5.96,76.8,2,3,2,1,'visitor',.24).local='paula'
 resident(10.85,75.2,3,1,0,1,'visitor',-.9).local='lidia'
 resident(8.53,90.33,1,3,3,1,'visitor',-.7)
 wanderer(-3.34,90,3.8,3);wanderer(3.5,88,3.2,2);wanderer(-8.9,95,1.91,1)
}

// Dondo can be explored at any time. Only the interview closes M20.
const dondoStops=[[-5,90],[-4,85],[-7.65,74],[7.65,74],[6,92],[0,98]]
const dondoRooms=['bento','modelRail','carriage','workshop','fieldDay']
function dondoLabel(i){
 return ['Bento Júnior',L('Maquete','Model'),L('Carruagem','Carriage'),L('Oficina da escola','School workshop'),L('Campo de futebol','Football pitch'),L('Estação','Station')][i]
}
function dondoMission(g){
 const i=[0,1,2,3].find(j=>!(g.dondo&(1<<j)))||0
 return [20,15,i,[g.dondo===15?L('Volta ao Bento e explica o banco 8.','Explain bench 8 to Bento.'):L('Mostra ao Bento a pista da Paula.','Share Paula’s lead with Bento.'),L('Examina a maquete da estação.','Inspect the station model.'),L('Entra na carruagem e procura a placa 8.','Board the carriage and find plate 8.'),L('Pede à Amélia o desenho da escola.','Ask Amélia for the drawing.')][i]]
}
function dondoHint(i){return [
 L('Da estação, segue pela avenida. O antigo chefe está à esquerda, perto da maquete.','Walk along the avenue from the station. The former stationmaster stands on the left by the model.'),
 L('A mesa da maquete fica entre o Bento e a porta da carruagem verde.','The model is between Bento and the door of the green carriage.'),
 L('Entra a pé pela porta da esquerda. Olha para o fundo, entre os bancos.','Walk through the left doorway. Look between the benches at the far end.'),
 L('Atravessa a linha até à oficina azul, à direita. Procura a mesa da Amélia.','Cross the line to the blue workshop on the right. Find Amélia’s desk.')
][i]}
function dondoSummary(){
 return (game.invite===1?L('Convidei o Dário a vir comigo.','I invited Dário along.'):L('Decidi confirmar a identidade antes de contar ao Dário.','I decided to confirm the identity before telling Dário.'))+' '+L('O banco 8 era uma mesa de rádio. O indicativo vem da Beira.','Bench 8 was a radio desk. The call sign comes from Beira.')
}
function enterDondo(i){show(dondoRooms[i])}
function shirtLink(){return game.errands&2048?btn('d-shirt',game.jersey?L('Voltar à camisola inicial','Wear original shirt'):L('Vestir a camisola do Dondo','Wear Dondo jersey'),'full'):''}
function dondoPage(next){
 if(next==='dChoice')return panel('Bento Júnior','<blockquote>'+L('«A mesa era o nosso estúdio. Quando a linha ficou cortada, a criança cantou para a rádio. Na Beira, a Lurdes ainda usa aquelas três notas para abrir a emissão.»','“The desk was our studio. When the line went down, the child sang on air. Lurdes still opens her show in Beira with those three notes.”')+'</blockquote><p>'+L('Queres que o Dário ouça a gravação contigo?','Should Dário hear the recording with you?')+'</p>'+btn('d-invite',L('Convidar o Dário','Invite Dário'),'gold full')+btn('d-wait',L('Confirmar primeiro quem cantou','Identify the singer first'),'full')+closeCard())
 if(next==='penalties')return pitchHUD()
 if(next==='finalGoal')return panel('Dondo · '+L('Fim da série','Full time'),'<h2>'+lastScore+' / 5 · '+L('Recorde','Best')+' '+game.best+'/5</h2><p>'+L('Podes voltar ao campo sempre que quiseres.','Come back to the pitch any time.')+'</p>'+row(closeCard(),btn('d-start',L('Jogar de novo','Play again'),'gold')))
 if(next==='dossier')return panel('M20 ✓ · Dondo','<blockquote>'+dondoSummary()+'</blockquote><p>'+L('Duas notas baixas. Uma alta. Do outro lado da linha, uma mulher canta o apito das 05h17. «Sara, eles já sabem que aquilo não era um comboio?»','Two low notes. One high. At the other end of the line, a woman sings the 05:17 whistle. “Sara, do they know that wasn’t a train?”')+'</p><p class="mini">'+L('Apanha o comboio para a Beira e procura a Lurdes.','Take the train to Beira and find Lurdes.')+'</p>'+row(closeCard(),btn('book',L('Diário','Journal'))))
 const i=dondoRooms.indexOf(next),g=game
 if(i<0||g.area!==15)return ''
 const foot=row(closeCard(),btn('l-jobs',L('Trabalhos locais','Local jobs')))
 if(i===4)return panel(dondoLabel(i),'<h2>'+L('Cinco penáltis','Five penalties')+'</h2><p>'+L('Observa o guarda-redes e escolhe onde rematar. Usa ←, espaço ou →, ou toca nos botões.','Watch the keeper and pick your shot. Press ←, space or →, or tap the buttons.')+'</p><p class="mini">'+L('Recorde pessoal','Personal best')+' · '+g.best+'/5</p>'+btn('d-start',L('Jogar grátis','Play for free'),'gold full')+foot)
 if(!i){
  if(g.invite)return panel(dondoLabel(0),'<p>'+dondoSummary()+'</p>'+btn('d-replay',L('Ouvir o indicativo','Play call sign'),'full')+foot)
  const clue=g.record===1?L('Mostras a linha autorizada da folha da Paula.','You show the authorised entry from Paula’s register.'):g.record===2?L('Pões a tocar a declaração da Paula, sem nomes.','You play Paula’s anonymous statement.'):L('Podes recolher provas já. A entrevista final requer a pista da Paula em Chimoio.','Collect evidence now. Finish Paula’s case in Chimoio before the final interview.')
  const question=g.dondo===15&&g.reports===11
  return panel(dondoLabel(0),'<p class="mini">'+clue+'</p><blockquote>'+L('«A Elisa deixou-me este recado. Se a menina se perder, procurem no banco oito. Eu próprio montei esta carruagem. Só tinha sete bancos.»','“Elisa left this note. If the little girl gets lost, look at bench eight. I fitted out this carriage myself. It only had seven benches.”')+'</blockquote>'+
   (question?'<h2>'+L('Para que servia a mesa com o número 8?','What was the table marked 8 for?')+'</h2>'+row(btn('d-sales',L('Vender bilhetes','Selling tickets')),btn('d-radio',L('Transmitir pela rádio','Broadcasting'),'gold')):
    (g.dondo&1?'<p>'+ (g.dondo===15?L('Provas guardadas. Conclui M19.','Evidence saved. Finish M19.'):dondoMission(g)[3])+'</p>':btn('d-save',L('Guardar recado','Keep the note'),'gold full')))+foot)
 }
 const tactile=i===1&&(g.errands&1024)?'<p class="relief">● ─ ═ &nbsp; '+L('Entrada · Plataforma · Carruagem','Entrance · Platform · Carriage')+'</p>':''
 const body=i===1?L('A maquete tem quatro bancos de um lado e três do outro. No fundo, o número 8 está pintado sobre uma pequena dobradiça.','The model has four benches on one side and three on the other. At the back, the number 8 is painted above a tiny hinge.'):
 i===2?L('Na placa 8, baixas uma mesa rebatível. A madeira tem dois furos redondos e uma marca de cabo. Debaixo da mesa lê-se «Escola de Ofícios».','Below plate 8, you lower a folding table. Two round holes and a cable mark scar the wood. The words “Trade School” are scratched underneath.'):
 L('«Podes consultar este desenho», diz a Amélia. A folha mostra um microfone e auscultadores fixos à mesa pelos dois furos. No canto há uma pauta com três notas.','“You may look at this drawing,” says Amélia. It shows a microphone and headphones fitted through the two holes. Three notes are written in the corner.')
 return panel(dondoLabel(i),'<div class="sheet"><small>DONDO   /   0'+i+'</small><p>'+body+'</p>'+tactile+'</div>'+
  (i===3?btn('d-listen',L('Ouvir as notas','Play the notes'),'full'):'')+row(closeCard(),g.dondo&(1<<i)?btn('book',L('Diário','Journal')):btn('d-save',L('Guardar pista','Save clue'),'gold')))
}
function callSign(){tone(392,.18,.065);tone(392,.18,.065,.25);tone(587.33,.58,.07,.5)}
function dondoAct(a){
 const g=game
 if(mode==='book'&&a==='shirt'&&g.errands&2048){
  g.mtShirt=false;g.jersey=!g.jersey;const yaw=hero.root.rotation.y;rebuildHero(g);hero.root.rotation.y=yaw;return keep()
 }
 if(g.area!==15)return
 if(mode==='penalties'&&/^shot[012]$/.test(a))return kick(Number(a[4])-1)
 if((mode==='fieldDay'||mode==='finalGoal')&&a==='start'&&dist(4)<2.3)return startPitch()
 const i=dondoRooms.indexOf(mode)
 if(i>=0&&i<4&&dist(i)<2.3){
  if(a==='listen'&&i===3||a==='replay'&&!i&&g.invite)return callSign()
  if(a==='save'&&!(g.dondo&(1<<i))){g.dondo|=1<<i;chime(true);return keep('play',L('Pista guardada','Clue saved'))}
 }
 if(g.reports!==11||g.dondo!==15||dist(0)>=2.3)return
 if(mode==='bento'){
  if(a==='sales')return note(L('Que objectos aparecem no desenho?','What did you see in the drawing?'))
  if(a==='radio'){
   callSign();show('dChoice')
  }
 }
 if(mode==='dChoice'&&['invite','wait'].includes(a)){g.invite=a==='invite'?1:2;g.reports=12;return keep('dossier')}
}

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
  for(let k=0;k<6;k++)fruitTree(j*((j>0?39:16)+rnd()*3),70+k*5,1)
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

// Survival advances only during live play. Stored decimal values keep short frames accurate.
function dailyDefaults(){return {dayMinute:-1,reserve:[0,0,0,0,0],hp:100,air:100,energy:100,food:100,meals:2,meds:1,spent:0,falls:0,
 fuel:100,condition:100,wardrobe:0,outfit:0,shoes:0,usedRide:0,parked:[],rental:0,leaseArea:0,
 savings:0,wear:[100,100,100],stock:[0,0,0,0,0,0,0,0,0],timers:Array(10).fill(0),loot:[],openDoors:[],belt:0,tool:0}}
function dailyValid(g){
 const int=(x,n)=>Number.isInteger(x)&&x>=0&&x<=n,bar=x=>Number.isFinite(x)&&x>=0&&x<=100
 const list=(a,n,ok)=>Array.isArray(a)&&a.length<=n&&a.every(ok)
 if(!(g.dayMinute===-1||Number.isFinite(g.dayMinute)&&g.dayMinute>=0&&g.dayMinute<1440))return false
 if(!list(g.reserve,5,v=>int(v,30))||g.reserve.length!==5||reserveCount(g.reserve)>30)return false
 return [g.hp,g.air,g.energy,g.food,g.fuel,g.condition].every(bar)&&[g.spent,g.falls,g.savings].every(n=>int(n,1e8))&&g.savings<=g.spent&&
 int(g.meals,20)&&int(g.meds,20)&&int(g.wardrobe,255)&&int(g.outfit,4)&&int(g.shoes,3)&&(!g.outfit||!!(g.wardrobe&(1<<(g.outfit-1))))&&(!g.shoes||!!(g.wardrobe&(1<<(g.shoes+3))))&&
 int(g.rental,3)&&int(g.leaseArea,23)&&int(g.usedRide,3)&&int(g.tool,3)&&(!g.tool||!!(g.kit&(1<<(g.tool-1))))&&int(g.belt,1)&&
 list(g.parked,3,p=>Array.isArray(p)&&p.length===5&&int(p[0],3)&&p[0]>0&&int(p[1],23)&&p.slice(2).every(Number.isFinite)&&Math.abs(p[2])<100&&Math.abs(p[3])<108)&&
 list(g.wear,3,bar)&&g.wear.length===3&&list(g.stock,9,x=>int(x,999))&&g.stock.length===9&&list(g.timers,10,x=>Number.isFinite(x)&&x>=0)&&g.timers.length===10&&
 list(g.loot,10,p=>Array.isArray(p)&&p.length===4&&int(p[0],9)&&p.slice(1).every(x=>int(x,5)))&&list(g.openDoors,1000,p=>typeof p==='string'&&p.length<=18)
}
let tired=false,bruise=0,lastHurt='',lastAir=0
function resetLocal(){chip=null;fleetArea=-1;hazardArea=-1;clearDust();if(game.rental)game.rental=0;dropDelay=0}
function resetTransient(){
 tired=false;bruise=0;lastHurt='';lastAir=0;dropDelay=0;chip=null;fleetArea=hazardArea=-1;clearDust();swing=0
}
function charge(cost){
 if(game.coins<cost){note(L('Saldo insuficiente.','Insufficient balance.'));return false}
 game.coins-=cost;game.spent+=cost;return true
}
function vitalHUD(){
 const bars=['hp','food','energy','air'].map((n,i)=>'<span id="bar'+n+'" class="metric '+n+'"><b>'+['♥','◆','ϟ','O₂'][i]+'</b><i><em id="val'+n+'"></em></i><small id="num'+n+'"></small></span>').join('')
 return '<button class="healthBox" data-act="z-pack" aria-label="'+L('Saúde, fome, energia e oxigénio','Health, hunger, energy and oxygen')+'">'+bars+'</button><div id="hurt"></div><output id="danger" hidden></output>'+
 (building?'':'<div class="district">'+btn('quick',key('Q')+L('Acções','Actions'))+'</div>')
}
function dailyPage(n){
 const g=game
 if(n==='fainted')return panel(L('Perdeste a vida','You died'),'<p>'+lastHurt+'</p><p>'+L('A equipa de socorro levou-te ao posto local. Manténs as pistas, os bens e o dinheiro.','The rescue team brought you to the local clinic. Your clues, belongings and money are safe.')+'</p>'+btn('z-revive',L('Renascer no posto','Respawn at clinic'),'gold full'))
 if(n==='pack')return panel(L('Saúde e provisões','Health and supplies'),['hp','food','energy','air'].map((k,i)=>line([L('Saúde','Health'),L('Alimentação','Food'),L('Energia','Energy'),L('Oxigénio','Oxygen')][i],Math.ceil(g[k])+'/100')).join('')+
 '<p class="mini">'+L('Q → Saúde abre as provisões. Corre com Shift. Recupera energia a pé. Usa C ou espaço para subir à superfície.','Q → Health opens supplies. Hold Shift to run. Walk to recover stamina. Press C or space to surface.')+'</p>'+
 (g.errands&524288?'<p class="mini">'+L('Caixa térmica da Lena · +60 por refeição','Lena’s cool box · +60 per meal')+'</p>':'')+
 row(btn('z-meal',L('Comer','Eat')+' × '+g.meals),btn('z-med',L('Usar penso','Use dressing')+' × '+g.meds))+
 row(closeCard(),btn('shop-open',L('Lojas e hospital','Shops and hospital')),btn('w-craft',L('Fabricar','Craft'))))
 return ''
}
function dailyAct(a){
 const g=game
 if(a==='revive'&&mode==='fainted'){
  park();surfaceNow();building=false;jump=lift=bruise=0;resetLocal()
  if(town())townSpawn();else Object.assign(g,inland()?{x:-36,z:20,yaw:-pi/2}:{x:0,z:24,yaw:0})
  g.hp=g.air=g.energy=100;g.food=Math.max(g.food,65)
  save();return openStreet(9)
 }
 if(a==='pack')return show('pack')
 if(mode!=='pack')return
 if(a==='meal'&&g.meals&&g.food<100){g.meals--;g.food=Math.min(100,g.food+((g.errands&524288)?60:45));g.energy=100;return keep('pack')}
 if(a==='med'&&g.meds&&g.hp<100){g.meds--;g.hp=Math.min(100,g.hp+48);return keep('pack')}
 note(L('Verifica o nível e as reservas.','Check the meter and your stock.'))
}
function hurtPlayer(amount,why){
 if(game.hp<=0)return
 game.hp=Math.max(0,game.hp-amount);lastHurt=why
 if(bruise<=0){bruise=.48;noiseHit(.14,.08,260)}
}
function lifeTick(dt,sprint,moving){
 const g=game,wet=swimming(),deep=wet&&submerged
 bruise=Math.max(0,bruise-dt)
 g.food=clamp(g.food-dt*(moving&&!riding?(sprint?.17:.096):.04),0,100)
 if(g.food===0)hurtPlayer(dt*1.25,L('Ficaste sem alimento.','You ran out of food.'))
 g.energy=clamp(g.energy+dt*(moving&&sprint&&!tired?-8.5:wet&&moving?-1.8:6.4),0,100)
 if(g.energy<5)tired=true
 if(g.energy>=30)tired=false
 g.air=clamp(g.air+dt*(deep?-4:22),0,100)
 if(deep&&g.air<=0&&g.area===17&&g.glass===3){setDiving(false);g.guideRescue=true;save();note(L('A Noémia assumiu a câmara. Volta ao posto ou usa E na bóia.','Noémia took over the camera. Return to the post or press E at the buoy.'))}
 else if(deep&&g.air<=0)hurtPlayer(14*dt,L('Ficaste sem oxigénio.','You ran out of oxygen.'))
 if(wet&&moving&&!g.energy)hurtPlayer(2.5*dt,L('Ficaste sem forças na água.','Exhaustion in the water.'))
 const risk=wildTick(dt)
 if(g.hp<=0){
  g.falls++;park();building=false;save();show('fainted');return true
 }
 const alert=deep&&g.air<30?L('Pouco oxigénio · C para subir','Low oxygen · C to surface'):risk|| (g.food<18?L('Fome · Q → Saúde','Hungry · Q → Health'):g.energy<8?L('Descansa um pouco','Rest for a moment'):'')
 if(deep&&g.air<30&&g.seconds-lastAir>1.45){tone(187,.17,.07);lastAir=g.seconds}
 if(by('danger')){
  const warning=by('danger')
  if(warning.textContent!==alert){warning.hidden=!alert;warning.textContent=alert}
  by('hurt').style.opacity=String(bruise)
  by('barair').hidden=!wet&&g.air>=100
  for(const n of ['hp','food','energy','air']){
   const el=by('num'+n),v=Math.ceil(g[n])
   if(el.textContent!==String(v)){el.textContent=String(v);by('val'+n).style.width=v+'%'}
  }
 }
}

// Each slot in the second belt represents an actual object in storage.
const recipes=[[2,0,0],[1,1,0],[2,0,0],[0,1,1],[1,0,0],[2,0,0],[0,0,2],[0,2,0],[2,0,2]]
const supplyNames=()=>[L('Madeira','Wood'),L('Argila','Clay'),L('Fibra','Fibre')]
const mats=['wood','clay','fibre']
const tallDoor=t=>t===9
const doorFits=(x,z)=>!game.blocks.some(p=>p[0]===x&&p[2]===z&&p[1]===1)
function nearDoor(){
 let nearestDoor=null,best=2.2
 for(const p of game.blocks)if(p[3]===9){
  const d=Math.hypot(game.x-p[0],game.z-p[2])
  if(d<best){nearestDoor=p;best=d}
 }
 return nearestDoor
}
function furnish(x,y,z,t,style=0,preview=false){
 const shape=t<9?style>>6:0,theta=(style&3)*pi/2,paint=glazes[(style>>2)&15]
 const c=paint||palette[t],open=t===9&&game.openDoors.includes(x+','+z)
 if(!preview&&y<2&&!open&&t!==15){
  const id=x*256+z
  if(y===0&&(shape===1||shape===2||shape===7||shape===8||shape===9))deckCells.set(id,style)
  else busy.add(id)
 }
 function box(u,v,a,w,h,d,col=c){b(x+u*cos(theta)+a*sin(theta),y+v,z+a*cos(theta)-u*sin(theta),w,h,d,col,theta)}
 if(shape){
  if(shape===1)box(0,.25,0,.999,.5,.999)
  if(shape===2)for(let i=0;i<4;i++)box(0,.125*(i+1),.375-i*.25,.998,.25*(i+1),.249)
  if(shape===3){box(0,.5,0,.54,.95,.54);for(let j of [.08,.92])box(0,j,0,.81,.16,.81)}
  if(shape===4){box(0,.5,0,.23,1,.23);for(let j of [.29,.73])box(0,j,0,1,.14,.13)}
  if(shape===5)for(let i=0;i<6;i++)box(0,.088+.16*i,.418-i*.166,1.002,.177,.209)
  if(shape===8){
   box(0,.43,0,.23,.86,.23,wood);box(0,.1,0,.42,.2,.42,0x827460)
   box(0,.92,0,.999,.16,.999)
  }
  if(shape===9)for(let i=0;i<12;i++)box(0,(i+.5)/12,.45833-i/12,.998,.107,.087)
  if(shape===7){
   const trim=paint&&paint!==palette[t]?palette[t]:0x352238
   box(0,.032,0,.998,.064,.998,trim)
   box(0,.07,0,.9,.013,.9)
   for(const i of [-1,1]){
    box(i*.23,.08,.22,.29,.015,.29,trim)
    box(0,.08,i*.22,.16,.015,.16,trim)
   }
   box(0,.08,0,.25,.015,.25,trim)
  }
  if(shape===6)for(let j=-2;j<=2;j++){box(j*.224,.5,0,.09,1,.12);box(0,.5+j*.218,.09,1,.084,.09)}
  return
 }
 if(t<9){
  box(0,.5,0,.993,.993,.993)
  if(t===0||t===6)for(let j of [1,2])box(0,j/3,0,.998,.02,.998,t?0xad4936:wood)
  if(t===6)for(let j=0;j<3;j++)box(j%2?.19:-.19,.167+j/3,0,.02,.33,.998,0xad4936)
 }
 if(t===9){
  if(style&FITTED){
   for(const j of [-1,1]){
    box(0,1.99,j*.50,1.29,.15,.25,paint||teal)
    box(0,2.115,j*.51,1.46,.09,.34,0xffedc0)
    for(const side of [-1,1]){
     box(side*.50,1,j*.50,.105,2,.20,paint||teal)
     box(side*.50,.12,j*.52,.17,.24,.24,0xffedc0)
    }
    if(!open)for(let n=0;n<4;n++)box(0,.35+n*.39,j*.066,.71,.28,.046,0x0d635d)
   }
  }
  for(let j of [-1,1])box(j*.46,1,0,.076,2,.27)
  box(0,1.96,0,1,.08,.27)
  box(open?-.43:0,.95,open?.39:0,open?.11:.87,1.92,open?.83:.11,paint||teal)
  box(open?-.34:.32,.94,open?.75:0,.11,.11,.24,gold)
 }
 if(t===10){
  if(style&FITTED){
   for(const side of [-1,1]){
    box(0,-.06,side*.53,1.32,.09,.29,0xffedc0)
    box(0,1.06,side*.55,1.28,.1,.31,paint||teal)
    for(let j of [-1,1]){
     box(j*.65,.5,side*.51,.25,.99,.10,paint||teal)
     for(let k=0;k<6;k++)box(j*.65,.1+k*.156,side*.57,.19,.075,.049,0x6bc4b0)
    }
    box(0,.02,side*.42,1.03,.09,.32,paint||teal)
    box(0,.97,side*.42,1.03,.09,.32,paint||teal)
    for(const j of [-1,1])box(j*.464,.5,side*.42,.084,.95,.26,paint||teal)
   }
  }
  for(const j of [-1,0,1]){box(j*.453,.5,0,.08,1,.18,paint||white);box(0,.5+j*.45,0,1,.08,.18,paint||white)}
 }
 if(t===11||t===13||t===17){
  const h=t===11?.87:.43
  for(const i of [-1,1])for(const j of [-1,1])box(i*.36,h/2,j*.36,.09,h,.09,wood)
  box(0,h,0,.98,.14,.92)
  if(t===13)box(0,.74,-.4,.92,.57,.1)
  if(t===17&&style&FITTED){
   box(0,.57,-.45,.96,.68,.09,wood)
   box(0,.535,.29,.97,.078,.22,gold)
   for(const j of [-1,0,1])box(j*.28,.58,.29,.14,.022,.18,0xb94a2c)
  }
  if(t===17)box(0,.56,-.26,.73,.16,.34,white)
 }
 if(t===12){
  if(style&FITTED)box(0,.942,0,.11,.2,.11,wood)
  box(0,.48,0,.46,.59,.43,style&SWITCHED_OFF?0x54514c:paint===glazes[11]?0xf0ffff:0xffee78)
  for(const j of [-1,1])box(0,.48+j*.32,0,.59,.09,.52,paint||teal)
  box(0,.9,0,.25,.16,.09,wood)
 }
 if(t===14){box(0,.5,-.28,.98,1,.19);for(const j of [0,1,2])box(0,.08+j*.43,0,1,.12,.7)
  for(let j=0;j<5;j++)box(-.34+j*.17,.3,.04,.12,.32,.35,[red,gold,teal,white,wood][j])}
 if(t===15&&(style&FITTED)&&paint===glazes[1]){
  for(let j=-1;j<=1;j++)box(0,.023,j/3,.996,.046,.33,j?0xbc8854:0xd4a270)
  return
 }
 if(t===15){box(0,.045,0,1,.08,1);for(let j of [-1,0,1])box(j*.33,.091,0,.13,.018,.92,gold)}
 if(t===16){box(0,.24,0,.55,.48,.55,paint||red);box(0,.69,0,.51,.49,.46);box(0,.94,0,.19,.19,.19,0xf64e73)}
}
const lamp=new T.PointLight(0xffaf46,0,5.8,1.5)
const roomLamp=new T.PointLight(0xffaf46,0,3.6,1.5)
scene.add(lamp);scene.add(roomLamp)
let chip=null,dropDelay=0
const splinters=Array.from({length:12},()=>{const part=group();b(0,0,0,.095,.114,.093,white);const mesh=flush(part,mat,false);part.visible=false;return {part,mesh,time:0}})
const looseItems=resources.map(([t,a,x,z])=>{const part=group(scene,x,.33,z);b(0,0,0,.47,.32,.39,t===1?red:wood);b(0,0,0,.12,.36,.43,gold);flush(part);part.visible=false;return part})
function clearDust(){for(const s of splinters){s.time=0;s.part.visible=false}dropDelay=0}
function dustAt(x,y,z,col){
 dropDelay=.48
 splinters.forEach(({part,mesh},j)=>{
  part.visible=true;part.position.set(x,y,z);splinters[j].time=.66
  mesh.setColorAt(0,new T.Color(j%3?col:white));mesh.instanceColor.needsUpdate=true
 })
}
function toolNoise(t){if(t===2)return hammer();noiseHit(.18,.13,t===1?2500:980);tone(t===1?92:151,.16,.1,0,.48)}
function workTick(dt){
 dropDelay=Math.max(0,dropDelay-dt)
 splinters.forEach((v,j)=>{
  if(!v.time)return
  const p=v.part;v.time=Math.max(0,v.time-dt);p.visible=v.time>0
  p.position.x+=cos(7*j)*dt*1.4;p.position.z+=sin(7*j)*dt*1.4;p.position.y+=dt*(v.time*11-5+j%3*.33)
  p.rotation.z+=dt*10;p.scale.setScalar(v.time*1.45)
 })
 const g=game
 for(const [j,[t,a,x,z]] of resources.entries()){
  const drop=g.loot.find(d=>d[0]===j),o=looseItems[j]
  o.visible=!!drop&&g.area===a
  if(!drop&&g.timers[j]&&g.seconds>=g.timers[j]){g.timers[j]=0;g.harvested&=~(1<<j)}
  if(!o.visible)continue
  o.rotation.y=g.seconds*1.8;o.position.y=.39+.08*sin(g.seconds*4)
  if(!dropDelay&&Math.hypot(g.x-x,g.z-z)<1.74){
   const news=[]
   for(let k=0;k<3;k++){
    const key=mats[k],amount=Math.min(drop[k+1],[12,6,6][k]-g[key])
    if(amount>0){news.push('+'+amount+' '+supplyNames()[k]);g[key]+=amount;drop[k+1]-=amount}
   }
   if(!drop.slice(1).some(Boolean))g.loot=g.loot.filter(d=>d!==drop)
   if(news.length){save();note(news.join(' · '));tone(578,.12,.065)}
  }
 }
 let first=null,second=null,d1=7,d2=7
 for(const p of g.blocks)if(p[3]===12&&!(p[4]&SWITCHED_OFF)){
  const d=Math.hypot(g.x-p[0],g.z-p[2])
  if(d<d1){second=first;d2=d1;first=p;d1=d}
  else if(d<d2){second=p;d2=d}
 }
 function lightAt(source,p){
  if(!p){source.intensity=0;return}
  const [x,y,z,t,s=0]=p
  source.position.set(x,y+((s&FITTED)?.12:1.16),z)
  source.color.set(s&FITTED&&((s>>2)&15)===11?0xe0f4ff:0xffaf46)
  source.distance=s&FITTED?3.25:5.8
  source.intensity=s&FITTED?6.2:5.2
 }
 lightAt(lamp,first);lightAt(roomLamp,second)
 const meter=by('chip')
 if(meter)meter.style.width=(chip&&chip.id===hitIndex?100*chip.hits/chip.need:0)+'%'
}
function workPage(n){
 if(n!=='craft')return ''
 const g=game
 return panel(L('Bancada de trabalho','Workbench'),'<p>'+mats.map((k,i)=>supplyNames()[i]+' '+g[k]).join(' · ')+'</p><p class="mini">'+L('Usa E nas marcas, aproxima-te do material e fabrica aqui. G abre a construção. Z troca de barra. O martelo acelera a remoção.','Press E at marked resources, approach the drop and craft here. G builds, Z switches bars. A hammer speeds removal.')+'</p>'+
 recipes.map((recipe,i)=>btn('w-make'+i,materialName(i+9)+' × '+g.stock[i]+'<small>'+recipe.map((n,j)=>n?n+' '+supplyNames()[j]:'').filter(Boolean).join(' · ')+'</small>','full job')).join('')+
 row(closeCard(),btn('l-equipment',L('Utensílios','Tools'))))
}
function workAct(a){
 const g=game
 if(a==='service'&&mode==='equipment'){g.wear.fill(100);hammer();return keep('equipment',L('Utensílios prontos','Tools ready'))}
 if(a==='craft')return show('craft')
 if(a==='door'){
  const d=nearDoor();if(!d)return
  const key=d[0]+','+d[2]
  if(g.openDoors.includes(key)){
   if(Math.abs(g.x-d[0])<.8&&Math.abs(g.z-d[2])<.8)return note(L('Afasta-te da porta.','Step away from the door.'))
   g.openDoors=g.openDoors.filter(k=>k!==key)
  }else g.openDoors.push(key)
  rebuildBlocks();tone(145,.21,.07,0,1.7);return keep()
 }
 if(a==='belt'&&building){g.belt=1-g.belt;materialIndex=g.belt*9;return show('play')}
 if(/^make[0-8]$/.test(a)&&mode==='craft'){
  const i=Number(a[4]),r=recipes[i]
  if(g.stock[i]>=999||r.some((n,j)=>g[mats[j]]<n))return note(L('Verifica os materiais e o espaço.','Check supplies and storage.'))
  r.forEach((n,j)=>g[mats[j]]-=n);g.stock[i]++;hammer();return keep('craft',materialName(i+9)+' +1')
 }
}
function changeBlock(remove=false){
 if(!building)return
 blockAim()
 if(remove&&hitIndex!==-1){
  const [x,y,z,t]=game.blocks[hitIndex]
  if(handcrafted(game.blocks[hitIndex])&&game.stock[t-9]>=999)return note(L('Sem espaço na mochila.','Inventory full.'))
  const need=Math.max(1,(t>=9?2:[3,5,3,3,3,1,4,3,6][t])-((game.kit&4)&&game.wear[2]?2:0))
  if(!chip||chip.id!==hitIndex)chip={id:hitIndex,hits:0,need}
  chip.hits++;swing=.43;dustAt(x,y+.6,z,palette[t]);hammer()
  if(chip.hits<need)return
  if(game.kit&4)game.wear[2]=Math.max(0,game.wear[2]-2)
  return commitEdit([game.blocks[hitIndex]],[])
 }
 if(remove)return note(L('Aponta para uma peça tua.','Aim at one of your pieces.'))
 return placeBrush()
}
function buildBar(){
 return '<div class="cross">+</div><div class="blockbar"><strong id="aimText"></strong><div class="wear"><i id="chip"></i></div><div>'+
 palette.slice(game.belt*9,game.belt*9+9).map((c,i)=>'<button aria-label="'+materialName(i+game.belt*9)+'" data-act="paint'+i+'" class="swatch '+(materialIndex===i+game.belt*9?'selected':'')+'" style="background:#'+c.toString(16).padStart(6,'0')+'">'+(i+1)+(game.belt?'·'+game.stock[i]:'')+'</button>').join('')+'</div><div>'+
 btn('b-tools','Q '+L('Ferramentas','Tools'))+btn('b-turn','↻ T')+btn('b-copy',L('Copiar','Sample'))+btn('b-undo','↶ U')+btn('b-redo','↷ Y')+(originCell?btn('b-drop','× X'):'')+'</div><div>'+
 btn('addCube','+ E','gold')+btn('delCube','− R')+btn('w-belt','Z ⇄')+btn('w-craft','K '+L('Fabricar','Craft'))+btn('freebuild',L('Sair','Exit'))+'</div></div>'
}

// Walkable interiors share a small off-street scene. Outdoor coordinates never change here.
const fabrics=[0x17767b,0x973770,0xf07a2b,0x235299],laces=[0xfcebd4,0x173b41,0xec5638,0x3b65c2]
function fabricFor(s){return s.mtShirt?0xc54320:s.jersey?0x175ac3:s.outfit?fabrics[s.outfit-1]:shirts[s.shirt]}
function redress(){const yaw=hero.root.rotation.y;rebuildHero(game);hero.root.rotation.y=yaw;shadeKey=-1}
function businessNames(){return en?['Clothing & shoes','Barber','Hair salon','Grocer','Restaurant','Food stall','Mechanic','Petrol station','Electronics','Hospital','Bank & ATM','Building supplies']:
 ['Roupa e calçado','Barbearia','Salão','Supermercado','Restaurante','Barraca','Oficina mecânica','Bomba de combustível','Electrónica','Hospital','Banco e ATM','Materiais de construção']}
function clothingNames(){return en?['Lagoon','Hibiscus','Tangerine','Indigo','Dark trainers','Coral trainers','Blue trainers']:['Lagoa','Hibisco','Tangerina','Índigo','Ténis escuros','Ténis coral','Ténis azuis']}
const retail=[85,105,90,115,60,65,70]
let streetRoom=null,shopId=0,shopX=0,shopZ=4,shopWalk=0
function shopPage(n){
 const g=game
 if(n==='arcade'&&shopId>=17)return hud75()
 if(n==='arcade'&&shopId>=15)return desk65()
 if(n==='arcade'&&shopId>=13)return dockHud60()
 if(n==='arcade'&&shopId===12)return hallHud()
 if(n==='arcade')return shopHud47()
 if(n==='board47')return boardPage47()
 if(n==='radio47')return radioPage47()
 if(n==='business')return panel(region()+'  ·  '+money(),'<p class="mini">'+shiftText()+' · '+L('Escolhe uma porta ou vai a pé.','Choose a door or walk there.')+'</p>'+btn('flat-view0',L('Habitação · Maputo e Beira','Homes · Maputo and Beira'),'full gold')+deskEntry65()+entry60()+btn('hall-go',hallName()+' · '+L('Visitar','Visit'),'full')+(town()?btn('streetRoute',L('Ir a pé · ','Walk to ')+districtName(),'full gold'):'')+'<div class="routes">'+businessNames().map((t,i)=>btn('shop-enter'+i,t,'ticket')).join('')+'</div>'+row(closeCard(),btn('shop-closet',L('Guarda-roupa','Wardrobe'))))
 if(n!=='retail'&&n!=='closet')return ''
 const closet=n==='closet',id=closet?0:shopId
 let body=''
 const option=(a,t,price=0)=>btn('shop-'+a,t+(price?' · '+price+' MT':''),'full')
 if(!id){
  body=btn('shop-mirror',L('Provador · experimentar','Fitting room · try on'),'full gold')+'<div class="routes">'+clothingNames().map((t,j)=>{
   const have=!!(g.wardrobe&(1<<j)),wear=j<4?g.outfit===j+1&&!g.jersey&&!g.mtShirt:g.shoes===j-3
   if(closet&&!have)return ''
   return btn('shop-wear'+j,'<i class="sample" style="background:#'+(j<4?fabrics[j]:laces[j-3]).toString(16).padStart(6,'0')+'"></i>'+t+'<small>'+(wear?'✓':have?L('Vestir','Wear'):retail[j]+' MT')+'</small>','ticket')
  }).join('')+'</div>'+option('original',L('Roupa inicial','Original outfit'))+(g.errands&2048?option('team',L('Camisola do Dondo','Dondo shirt')):'')
 }else if(id===1||id===2){
  body=(en?['Short curls','High bun','Braids','Side puffs']:['Caracóis curtos','Coque alto','Tranças','Dois puxos']).map((t,i)=>option('hair'+i,t+(i===g.hair?' ✓':''),i===g.hair?0:35)).join('')
 }else if(id===3)body=option('food',L('Manga · mochila','Mango · backpack'),15)+option('med',L('Penso · mochila','Dressing · backpack'),25)
 else if(id===4)body=option('eat',L('Matapa e arroz · refeição completa','Matapa and rice · full meal'),35)
 else if(id===5)body=option('snack',L('Badjia · +30 alimentação','Badjia · +30 food'),10)+option('water',L('Água · recuperar energia','Water · recover energy'))
 else if(id===6)body=line(L('Estado do motor','Engine condition'),Math.ceil(g.condition)+'%')+option('repair',L('Revisão da frota','Service vehicles'),service60(g))+btn('l-garage',L('Comprar transporte','Buy transport'),'full')
 else if(id===7)body=line(L('Combustível','Fuel'),Math.ceil(g.fuel)+'%')+option('fuel',L('Encher o depósito','Fill the tank'),30)
 else if(id===8)body=g.phone?btn('l-phone',L('Abrir celular','Open phone'),'full'):stores.includes(g.area)?btn('l-buy',L('Comprar celular','Buy phone')+' · 120 MT','gold full'):'<p>'+L('O celular vende-se em Nampula, Nacala, Quelimane e Tete.','Buy a phone in Nampula, Nacala, Quelimane or Tete.')+'</p>'
 else if(id===9)body=line(L('Saúde','Health'),Math.ceil(g.hp)+'/100')+option('rest',L('Consulta e recuperação gratuita','Free check-up and recovery'))+option('med',L('Penso · mochila','Dressing · backpack'),25)
 else if(id===10)body=line(L('Poupança','Savings'),g.savings+' MT')+row(btn('shop-deposit',L('Depositar','Deposit')+' 50'),btn('shop-take',L('Levantar','Withdraw')+' 50'))+(g.phone?btn('l-bank',L('Crédito','Loans'),'full'):'')
 else body=supplyNames().map((t,i)=>option('mat'+i,t+' +2',20)).join('')+btn('w-craft',L('Fabricar','Craft'),'full')
 return panel((closet?L('Guarda-roupa','Wardrobe'):businessNames()[id])+' · '+money(),body+row(closet?closeCard():btn('arcade',L('Voltar à loja','Back to shop')),btn('shop-open',L('Outras lojas','More shops'))))
}
function shopAct(a){
 const g=game
 if(a==='open'){
  if(swimming())return note(L('Regressa a terra.','Return to shore.'))
  dismount();building=false;return show('business')
 }
 if(mode==='fitting'&&a.startsWith('mirror'))return mirrorAct39(a.slice(6))
 if(a==='mirror'&&(mode==='closet'||mode==='retail'&&!shopId))return enterMirror39()
 if(a==='closet')return show('closet')
 if(mode==='business'&&/^enter([0-9]|1[01])$/.test(a))return openStreet(Number(a.slice(5)))
 if(mode==='board47'&&a==='guide'&&streetRoom&&shopId!==12){
  waypoint=hallIndex();lastRadar=-1;show('play')
  return note(hallName()+' · '+L('Segue a linha amarela.','Follow the yellow line.'))
 }
 if(mode==='radio47'&&/^song[012]$/.test(a)){
  tuned47=Number(a.slice(-1));initSound();return show('radio47')
 }
 if(mode==='arcade'){
  if(!streetRoom||shopId>=12)return
  if(a==='step')shopZ=Math.max(-1.3,shopZ-1.4)
  if(a==='counter')return target47(1)
  if(/^spot[012]$/.test(a))return target47(Number(a.slice(-1)))
  if(a==='use'){
   if(streetRoom.seek>=0){streetRoom.seek=-1;return}
   const i=point47()
   return target47(i<0?1:i)
  }
  return
 }
 if(!['retail','closet'].includes(mode))return
 const id=mode==='closet'?0:shopId,j=Number(a.slice(-1))
 if(id===0&&/^wear[0-6]$/.test(a)){
  if(!(g.wardrobe&(1<<j))){if(mode==='closet'||!charge(retail[j]))return;g.wardrobe|=1<<j}
  if(j<4){g.outfit=j+1;g.mtShirt=g.jersey=false}else g.shoes=j-3
  redress()
 }else if(id===0&&a==='original'){g.outfit=g.shoes=0;g.mtShirt=g.jersey=false;redress()}
 else if(id===0&&a==='team'&&g.errands&2048){g.mtShirt=false;g.jersey=true;redress()}
 else if([1,2].includes(id)&&/^hair[0-3]$/.test(a)&&g.hair!==j&&charge(35)){g.hair=j;redress()}
 else if(id===3&&a==='food'&&g.meals<20&&charge(15))g.meals++
 else if([3,9].includes(id)&&a==='med'&&g.meds<20&&charge(25))g.meds++
 else if(id===4&&a==='eat'&&g.food<100&&charge(35))g.food=g.energy=100
 else if(id===5&&a==='snack'&&g.food<100&&charge(10))g.food=Math.min(100,g.food+30)
 else if(id===5&&a==='water')g.energy=100
 else if(id===6&&a==='repair'&&g.condition<100&&charge(service60(g)))g.condition=100
 else if(id===7&&a==='fuel'&&g.fuel<100&&charge(30))g.fuel=100
 else if(id===9&&a==='rest')g.hp=g.energy=g.air=100
 else if(id===10&&a==='deposit'&&charge(50))g.savings+=50
 else if(id===10&&a==='take'&&g.savings>=50){g.savings-=50;g.spent-=50;g.coins+=50}
 else if(id===11&&/^mat[0-2]$/.test(a)&&g[mats[j]]+2<=[12,6,6][j]&&charge(20))g[mats[j]]+=2
 else return note(L('Verifica o saldo, a capacidade ou o nível actual.','Check your balance, capacity or current level.'))
 chime(true)
 if(id===0||id===1||id===2)return keep('play',L('Visual actualizado','Look updated'))
 keep(mode)
}
// Keep the hand-built radio, noticeboard, floor and shutters in the shop batch.
function fittings47(c){
 const brass=0xf2b94e,ink=0x192e37,ivory=0xffedc5,mahogany=0x733a2a
 const night=sky.material.uniforms.night.value>.55
 for(let sign of [-1,1]){
  for(let j=0;j<3;j++){
   const z=3.86-j*3.57
   b(sign*6.36,3.2,z,.15,2.86,2.88,mahogany)
   b(sign*6.27,3.2,z,.06,2.59,2.55,night?0x214457:0x95d6d6)
   b(sign*6.19,3.2,z,.08,2.59,.083,ivory)
   for(let n=-2;n<=2;n++)b(sign*6.18,3.2+n*.49,z,.19,.085,2.69,ivory,0,.27*sign)
  }
  b(sign*2.99,.015,.91,.09,.018,5.19,c)
  for(let j=0;j<12;j++)b(sign*2.78,.019,-1.43+j*.43,.21,.021,.21,j%2?brass:c,.785)
  b(sign*3.74,4.93,-5.33,1.05,.15,.67,ink)
  b(sign*3.74,4.81,-5.33,.84,.12,.45,night?0xffbd5e:ivory)
 }
 // Table radio with a brass scale, grille, two knobs and a telescopic aerial.
 b(-4.74,1.77,2.46,.79,1.1,1.62,mahogany)
 b(-4.32,1.77,2.46,.08,.94,1.45,ink)
 for(let j=0;j<8;j++)b(-4.25,1.72,2.08+j*.104,.073,.59,.043,0xb78453)
 b(-4.25,2.12,2.47,.08,.095,1.18,0x9fe7ce)
 for(let j=0;j<2;j++)b(-4.22,1.58+j*.28,2.87,.15,.17,.17,brass,0,0,.29)
 b(-4.93,2.79,2.05,.032,1.18,.032,ink,0,0,-.18)
 // Local guide with coloured pins, a route and postcard illustrations.
 b(4.76,1.93,2.59,.27,1.46,1.88,mahogany)
 b(4.58,1.93,2.59,.13,1.27,1.67,ivory)
 b(4.5,2.39,2.59,.05,.16,1.52,c)
 for(let i=0;i<3;i++){
  const z=2.08+i*.48
  b(4.48,1.91,z,.05,.54,.39,[teal,brass,0xbb5541][i])
  b(4.44,2.2,z,.06,.08,.08,ink)
  b(4.44,1.5,z,.05,.045,.33,c)
 }
}
function openStreet(id){
 if(!Number.isInteger(id)||id<0||id>18)return
 tuned47=0
 if(sound&&effectsVol){tone(659,.35,.034);tone(988,.48,.025,.06)}
 if(streetRoom){
  for(const map of streetRoom.tags||[])map.dispose()
  streetRoom.root.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.isSkinnedMesh){o.skeleton.dispose();o.geometry.dispose()}else if(o.isMesh){o.geometry.dispose();if(o.material!==shadeMat&&o.material!==contact38&&o.material!==print39)o.material.dispose()}})
 }
 shopId=id;shopZ=4;shopX=shopWalk=0
 if(id>=17)return enterFlat75(id-17)
 if(id>=15)return enter65(id-15)
 if(id>=13)return enter60(id===14)
 if(id===12)return enterHall()
 const {root,cam}=smallStage(0xffdeac),c=[0x006867,0x21557b,0x934b61,0x46814e,0xb84224,0xcf7620,0x355160,0xa13621,0x234f83,0x399e9a,0x165d45,0x9f542e][id]
 shopGlow38(root);fittings47(c)
 const tile=0xffe4bd
 for(let j=0;j<13;j++)b(0,-.09,j-6,14,.18,.99,j%2?tile:0xf8d8a4)
 b(0,3,-6,14,6,.32,c);b(0,5.6,-5.72,14,.26,.38,gold)
 for(const j of [-1,1]){
  b(6.68*j,2.7,0,.44,5.4,12,tile);b(6.37*j,.7,0,.24,1.4,12,c)
  b(j*4.6,2.53,-5.8,2.7,3.91,.33,wood)
  for(let n=0;n<4;n++){
   b(j*4.6,.96+n*.88,-5.47,2.97,.14,.79,tile)
   for(let i=-1;i<=1;i++)b(j*4.6+i*.79,1.34+n*.88,-5.43,.54,.61,.45,[red,white,gold,teal][(i+n+id+1)%4])
  }
  b(j*5,.57,1,1.5,1.14,6,wood);b(j*5,1.13,1,1.65,.16,6.21,c)
  for(let i=-1;i<1;i++){
   const x=j*5,z=1+i*1.8
   if(id===0){b(x,1.91,z,.53,1.39,.55,fabrics[i+1]);b(x,2.3,z,.69,.4,1.07,fabrics[i+1]);b(x,2.72,z,.36,.47,.36,wood)}
   else if(id===1||id===2){b(x,2.34,z,.15,2.4,1.57,c);b(x-j*.11,2.34,z,.1,2.15,1.38,0x90cdd0);b(x-j*.4,1.41,z,.28,.49,.29,gold)}
   else if(id===8||id===10||id===7){b(x,1.99,z,.69,1.74,1.26,c);b(x-j*.36,2.19,z,.08,.82,1.01,0x132944);b(x-j*.42,1.61,z,.06,.11,.74,white)}
   else if(id===6){for(let l=0;l<5;l++)b(x,1.96,z,.45,.42,1.37,0x273539,0,0,l*pi/5);b(x,1.96,z,.54,.61,.61,white)}
   else if(id===9){b(x,1.44,z,.97,.44,.96,white);b(x,1.69,z,.62,.08,.18,c);b(x,1.69,z,.18,.08,.62,c)}
   else for(let l=-1;l<=1;l++)b(x+.36*l,1.43,z,.34,.37,.85,id===11?wood:[gold,red,teal][l+1])
  }
 }
 b(0,.57,-2.44,6,1.14,.93,c);b(0,1.23,-2.44,6.29,.18,1.16,wood)
 for(let j=-3;j<=3;j++)b(j*.8,.62,-1.94,.33,.33,.05,j%2?white:gold,0,.785)
 b(2.14,1.56,-2.47,.75,.69,.46,0x20313c);b(2.14,1.61,-2.19,.64,.36,.1,0x83d5bd)
 if(id===9){b(0,3.46,-5.69,2,.57,.22,white);b(0,3.46,-5.69,.57,2,.22,white)}
 else for(let l=-2;l<=2;l++)b(l*.86,3.73,-5.78,.49,1.55-.25*Math.abs(l),.14,l%2?gold:white,0,.36)
 flush(root,mat,false)
 const walk=avatar(game),vendor=avatar({skin:id%5,shirt:id%4,hair:(id+2)%4,model:id%2},'visitor')
 for(const p of [walk,vendor]){root.add(p.root);root.add(p.shade);p.shade.visible=false}
 vendor.root.position.set(-.8,0,-3.71)
 walk.root.rotation.y=pi;streetRoom={root,cam,walk,vendor,seek:-1,pan:0}
 show('arcade')
}
// Interior positions are local to the shop. The exterior save never moves.
const stops47=[[-2.94,2.45],[0,-.72],[2.94,2.45]]
function point47(){
 if(shopZ<.18&&Math.abs(shopX)<2.92)return 1
 if(Math.abs(shopZ-2.45)<1.26&&Math.abs(shopX)>2.08)return shopX<0?0:2
 return -1
}
function interiorStick47(){
 return '<div class="touch walk47" id="stick" aria-label="'+L('Andar','Walk')+'"><i></i></div>'
}
function shopHud47(){
 const names=[L('Rádio','Radio'),L('Balcão','Counter'),L('Roteiro','Local guide')]
 return '<div class="cup roomTitle47"><span>'+businessNames()[shopId]+'</span>'+btn('play',L('Sair','Exit'))+'</div>'+
 interiorStick47()+'<div class="shopMove floor47">'+names.map((name,i)=>btn('shop-spot'+i,name,i===1?'gold':'')).join('')+
 '<button id="use47" data-act="shop-use">'+key('E')+L('Interagir','Interact')+'</button></div>'
}
function radioPage47(){
 const tracks=[L('Desligar','Switch off'),L('Marimba do cais','Pier marimba'),L('Cordas da tarde','Afternoon strings')]
 const desc=!sound||!musicVol?L('O som ou a música estão desligados nas Definições.','Sound or music is muted in Settings.'):!ctx?L('Áudio indisponível.','Audio unavailable.'):L('Escolhe o que toca na loja.','Choose what plays in the shop.')
 return panel(L('Rádio da loja','Shop radio'),'<p class="mini">'+desc+'</p><div class="songs47">'+[1,2,0].map(i=>btn('shop-song'+i,(i===tuned47?'✓ ':'')+tracks[i],i===tuned47?'full gold':'full')).join('')+'</div>'+btn('arcade',L('Voltar à loja','Back to shop'),'full'))
}
function boardPage47(){
 const a=game.area,q=quarters[a]
 const progress=hasPrint()?L('Postal na colecção','Postcard collected'):L('Peças observadas','Objects seen')+' · '+(Number(examined(0))+Number(examined(1)))+'/2'
 return panel(region()+' · '+L('Roteiro do bairro','Neighbourhood guide'),
 '<div class="bill47"><small>'+progress+'</small><h2>'+hallName()+'</h2><p>'+
 L('Procura ','Look for ')+q[2]+L(' e descobre o que a peça e o painel contam sobre este lugar.',' and see how the object and the panel tell the story of this place.')+
 '</p></div><p class="mini">'+L('Sai da loja e segue a linha amarela. A missão fica no diário.','Leave the shop and follow the yellow line. Your quest stays in the journal.')+'</p>'+
 btn('shop-guide',L('Sair e marcar percurso','Exit and set route'),'gold full')+btn('arcade',L('Voltar à loja','Back to shop'),'full'))
}
function target47(i){
 if(mode!=='arcade'||!streetRoom||shopId===12||!Number.isInteger(i)||i<0||i>2)return
 if(point47()!==i){streetRoom.seek=i;return}
 streetRoom.seek=-1
 const next=['radio47','retail','board47'][i]
 if(i===0)initSound()
 show(next)
}
function roomInput47(){
 const f=held('KeyW','ArrowUp')-held('KeyS','ArrowDown')+joyY
 const r=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft')+joyX
 const m=Math.max(1,Math.hypot(f,r))
 return [f/m,r/m]
}
function shopStride47(x,z){
 const dist=Math.hypot(shopX-x,shopZ-z),old=shopWalk
 shopWalk+=dist*3.46
 if(Math.floor(old/pi)!==Math.floor(shopWalk/pi))stepSound(shopX,shopZ,false,true)
 return dist
}
function arcadeKey(e){
 if(shopId>=17)return key75(e)
 if(shopId>=15)return firmKey65(e)
 if(shopId>=13)return dockKey60(e)
 if(['Escape','KeyE','Enter'].includes(e.code)){
  e.preventDefault()
  if(e.repeat)return
  if(e.code==='Escape')return show('play')
  if(e.code==='Enter'&&document.activeElement?.tagName==='BUTTON')return document.activeElement.click()
  return shopId===12?visitAct('look'):shopAct('use')
 }
 if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)){
  keys.add(e.code);e.preventDefault()
 }
}
function arcadeFrame(dt){
 if(!streetRoom)return
 if(shopId>=17)return frameFlat75(dt)
 if(shopId>=15)return frameFirm65(dt)
 if(shopId>=13)return frame60(dt)
 if(shopId===12)return hallFrame(dt)
 const room=streetRoom,{root,cam,walk,vendor}=room
 let [f,r]=roomInput47(),stride=dt*3.6,arrive=-1
 if(dt&&(f||r))room.seek=-1
 if(dt&&room.seek>=0){
  const [x,z]=stops47[room.seek],d=Math.hypot(x-shopX,z-shopZ)
  if(d<=stride+.001)arrive=room.seek
  f=(shopZ-z)/Math.max(d,.0001);r=(x-shopX)/Math.max(d,.0001)
  stride=Math.min(d,stride)
 }
 const px=shopX,pz=shopZ
 shopX=clamp(shopX+stride*r,-3.46,3.46);shopZ=clamp(shopZ-stride*f,-1.3,5.4)
 if(shopZ>5.26)return show('play')
 const dist=shopStride47(px,pz),near=point47(),t=performance.now()*.001
 const side=near===0?-1:near===2?1:0
 const face=dist>.00001?Math.atan2(shopX-px,shopZ-pz):side?side*pi/2:pi
 walk.root.position.set(shopX,0,shopZ)
 walk.root.rotation.y=faceSmooth(walk.root.rotation.y,face,-Math.expm1(-dt*13))
 walk.pose(shopWalk,dt?Math.min(1,dist/(dt*3.6)):0,0,0,t)
 vendor.pose(0,0,0,0,t,shopZ<2?1:7,mode==='retail')
 vendor.head.rotation.y=clamp((shopX+.8)*.12,-.48,.48)
 if(shopZ<1.5){vendor.arms[1].rotation.z=.39+.12*sin(t*3.3);vendor.elbows[1].rotation.x=-.92}
 room.pan+=(side-room.pan)*(-Math.expm1(-dt*7))
 cam.aspect=camera.aspect
 cam.position.set(shopX*.54,3.12,shopZ+(cam.aspect<.84?7.12:5.26))
 cam.lookAt(shopX*.82+room.pan*1.33,1.39,shopZ-1.85+Math.abs(room.pan)*.99)
 cam.updateProjectionMatrix();renderer.render(root,cam)
 if(!dt)return
 const hint=by('use47'),action=room.seek>=0?3:near+1
 if(hint&&hint.dataset.at!==String(action)+'/'+room.seek){
  hint.dataset.at=String(action)+'/'+room.seek
  hint.innerHTML=key('E')+(room.seek>=0?L('Parar','Stop'):[L('Ir ao balcão','Go to counter'),L('Sintonizar','Tune'),L('Atendimento','Service'),L('Ler','Read')][action])
 }
 marketSound(dt)
 if(arrive>=0)target47(arrive)
}

// Maré Viva. Only completed deliveries, acquired timber and fitted boards
// are saved. A walk, offer or tool position can always be cancelled.
function defaults60(){return {boats60:0,clients60:0,boards60:-1,bonus60:0}}
function coops60(g){return (g.clients60&1)+((g.clients60>>1)&1)+((g.clients60>>2)&1)}
function fishPrice60(g){return 60+5*coops60(g)}
function service60(g){return 45-5*(g.boats60-coops60(g))}
function revenue60(g){return 95*g.boats60-35*coops60(g)+g.bonus60}
function valid60(g){
 const ok=(v,lo,hi)=>Number.isSafeInteger(v)&&v>=lo&&v<=hi
 return ok(g.boats60,0,3)&&ok(g.clients60,0,(1<<g.boats60)-1)&&
  ok(g.boards60,-1,g.boats60===3?-1:3)&&ok(g.bonus60,0,5*g.catchCount*coops60(g))&&g.bonus60%5===0
}
function boatName60(){return ['Andorinha','Lua Nova','Bons Ventos','Maré Viva'][game.boats60]}
function goal60(){
 const g=game
 if(g.boats60===3)return L('Os três barcos já navegam.','All three boats are sailing.')
 if(g.boards60<0&&mode==='arcade'&&shopId===14)return L('Volta ao estaleiro para reparar o próximo barco.','Return to the boatyard for the next boat.')
 if(g.boards60<0)return L('Vai à bancada buscar madeira.','Get timber at the bench.')
 if(g.boards60<3)return L('Repara o casco','Mend the hull')+' · '+g.boards60+'/3'
 return shopId===14&&mode==='arcade'?L('Escolhe a quem entregar o barco.','Choose who gets the boat.'):L('Leva o barco à lota.','Take the boat to the fish market.')
}
function prices60(){
 return L('Peixe','Fish')+' '+fishPrice60(game)+' MT   ·   '+L('Revisão','Service')+' '+service60(game)+' MT'
}
function record60(){
 const g=game
 return '<div class="ledger60">'+[0,1,2].map((i)=>'<span>'+['Andorinha','Lua Nova','Bons Ventos'][i]+'<b>'+(i<g.boats60?(g.clients60&(1<<i)?L('Pesca','Fishery'):L('Carga','Freight')):i===g.boats60?L('Em curso','In progress'):'—')+'</b></span>').join('')+'</div>'
}
function entry60(){
 return btn('dock-enter','⚓  '+L('Estaleiro · Maré Viva','Maré Viva · Boatyard')+'  ·  '+game.boats60+'/3','full gold')
}
const dockStops60=[[-4.45,.67],[0,.67],[4.45,.67]]
function near60(){
 return dockStops60.findIndex(([x,z])=>Math.hypot(shopX-x,shopZ-z)<1.18)
}
function align60(r){
 const [x,y]=mark60(game.boats60,game.boards60)
 return r.x===x&&r.y===y
}
function mark60(job,n){
 return [[[-3,1],[2,0],[0,2]],[[3,2],[-2,0],[1,1]],[[-1,0],[3,1],[-3,2]]][job][n]
}
function dockHud60(){
 const r=streetRoom,g=game,market=shopId===14
 const back=btn('dock-back',L('Voltar','Back'))
 const card=(title,body)=>'<div class="dim"></div>'+panel(title,body+back)
 if(r.page==='timber')return card('Ana  ·  '+boatName60(),'<p>'+[
  L('A maré arrancou três tábuas à Andorinha. Podes aproveitar madeira velha ou trazer um par de tábuas novas.','The tide tore three planks off Andorinha. Salvage wood or bring a pair of fresh boards.'),
  L('A Lua Nova encalhou no banco de areia. As três aberturas estão noutros pontos do casco.','Lua Nova ran aground on a sandbank. This hull has three different gaps.'),
  L('É o último barco antes da monção. Quem ficar com ele vai poder abrir uma nova rota.','The last boat before the monsoon. Its crew will be able to open another route.')
 ][g.boats60]+'</p><p class="mini">'+money()+' · '+L('Madeira','Timber')+' × '+g.wood+'</p>'+
 btn('dock-saw',L('Cortar sobras · Grátis','Cut offcuts · Free'),'full gold')+
 btn('dock-stock',L('Usar 2 madeiras da mochila','Use 2 timber from bag'),'full')+
 btn('dock-buy',L('Comprar tábuas · 20 MT','Buy planks · 20 MT'),'full'))
 if(r.page==='saw')return '<div class="task60"><b>'+L('Corta quando o cursor entrar na zona verde.','Cut when the pointer enters the green zone.')+'</b><div class="saw60"><i id="blade60"></i></div>'+btn('dock-cut',key('E')+L('Cortar','Cut'),'gold')+back+'</div>'
 if(r.page==='fit'){
  const [x,y]=mark60(g.boats60,g.boards60),dx=x-r.x,dy=y-r.y
  const aligned=align60(r)
  const hint=aligned?L('Encaixe certo','Aligned'):[dx?(dx>0?'→ ':'← ')+Math.abs(dx):'',dy?(dy>0?'↑ ':'↓ ')+Math.abs(dy):''].join('  ')
  return '<div class="guide60"><b>'+boatName60()+'  ·  '+(g.boards60+1)+'/3</b> '+L('Leva a tábua até ao contorno dourado.','Move the board into the gold outline.')+'</div><div class="task60"><div aria-live="polite">'+hint+'</div><div class="tools60">'+
    ['←','↑','↓','→'].map((d,i)=>btn('dock-shift'+i,d)).join('')+btn('dock-fix',key('E')+L('Fixar','Fit'),aligned?'gold':'')+back+'</div></div>'
 }
 if(r.page==='offer'){
  const fish=r.other===0
  const reply=fish?[
   L('Com a Andorinha, voltamos a lançar as redes antes do nascer do sol.','With Andorinha we can cast our nets before dawn again.'),
   L('A Lua Nova chega às águas rasas onde os nossos barcos maiores encalham.','Lua Nova can reach shallows where our larger boats run aground.'),
   L('Com o Bons Ventos, as aprendizes da cooperativa vão ter barco próprio.','With Bons Ventos, our apprentices will have a boat of their own.')
  ]:[
   L('A Andorinha pode levar os primeiros caixotes de fruta antes que o calor aperte.','Andorinha can carry the first fruit crates before the heat sets in.'),
   L('Com a Lua Nova, entregamos as peças da oficina mesmo na maré baixa.','With Lua Nova we can deliver spare parts even at low tide.'),
   L('O Bons Ventos vai levar os livros da escola até à outra margem.','Bons Ventos will carry schoolbooks across the bay.')
  ]
  const offer=fish?L('Cada peixe que venderes daqui em diante vale mais 5 MT.','Every fish you sell from now on earns 5 MT more.'):L('As próximas revisões da tua frota ficam 5 MT mais baratas.','Future vehicle servicing costs 5 MT less.')
  return card(fish?L('Zita · Cooperativa de pesca','Zita · Fishing co-op'):L('Ivo · Transporte de carga','Ivo · Freight'),'<h2>'+boatName60()+' · +'+(fish?60:95)+' MT</h2><p>'+reply[g.boats60]+'</p><p>'+offer+'</p><p>'+prices60()+' → '+(fish?L('Peixe','Fish')+' '+(fishPrice60(g)+5):L('Revisão','Service')+' '+(service60(g)-5))+' MT</p><p class="mini">'+L('A entrega é definitiva. Podes voltar para comparar as duas propostas.','Delivery is final. Go back to compare both offers.')+'</p>'+btn('dock-sell',L('Confirmar entrega','Confirm delivery'),'gold full'))
 }
 if(r.page==='receipt'||r.page==='ledger'){
  const paid=r.page==='receipt'
  return card(paid?L('Entrega concluída','Boat delivered')+' · +'+(r.other===0?60:95)+' MT':L('Livro da lota','Market log'),'<p>'+money()+' · '+prices60()+'</p>'+record60()+'<p>'+ (g.boats60===3?L('A frota está completa. Os novos preços mantêm-se na pesca e na oficina.','The fleet is complete. New fishing and servicing prices remain in effect.'):goal60())+'</p>'+btn('dock-return',L('Ir ao estaleiro','Go to boatyard'),'full gold')+btn('play',L('Voltar à rua','Return to street'),'full'))
 }
 const names=market?[L('Pesca','Fishery'),L('Estaleiro','Boatyard'),L('Carga','Freight')]:[L('Bancada','Bench'),L('Casco','Hull'),L('Lota','Market')]
 const next=market?(g.boards60===3?-1:1):g.boats60===3?2:g.boards60<0?0:g.boards60<3?1:2
 return '<div class="top60"><section><small>'+ (market?L('LOTA','FISH MARKET'):L('ESTALEIRO','BOATYARD'))+'   /   '+boatName60()+'   ·   '+money()+'</small><b>'+goal60()+'</b></section>'+btn('play',L('Sair','Exit'))+'</div>'+
 interiorStick47()+'<div class="shopMove floor47 dock60">'+names.map((s,i)=>btn('dock-walk'+i,s,next===i?'gold':'')).join('')+btn('dock-use',key('E')+L('Usar','Use'))+'</div>'
}
function dockPanel60(page){
 streetRoom.page=page;streetRoom.seek=-1
 show('arcade')
}
function visit60(i){
 const r=streetRoom,g=game
 if(near60()!==i){r.seek=i;return}
 r.seek=-1
 if(shopId===14){
  if(i===1)return openStreet(13)
  if(g.boards60!==3)return dockPanel60('ledger')
  r.other=i;return dockPanel60('offer')
 }
 if(i===2)return openStreet(14)
 if(g.boats60===3)return dockPanel60('ledger')
 if(i===0&&g.boards60===-1)return dockPanel60('timber')
 if(i===1&&g.boards60>=0&&g.boards60<3){
  r.x=0;r.y=1;return dockPanel60('fit')
 }
 note(goal60())
}
function act60(a){
 if(a==='enter'&&mode==='business')return openStreet(13)
 const r=streetRoom,g=game
 if(!r||mode!=='arcade'||shopId<13)return
 const page=r.page,i=near60()
 if(a==='back'&&page)return dockPanel60('')
 if(!page){
  if(/^walk[012]$/.test(a))return visit60(Number(a.slice(-1)))
  if(a==='use'){
   if(r.seek>=0){r.seek=-1;return}
   if(i>=0)return visit60(i)
   return visit60(shopId===14?0:g.boats60===3||g.boards60===3?2:g.boards60<0?0:1)
  }
  return
 }
 if(a==='return'&&(page==='receipt'||page==='ledger'))return openStreet(13)
 if(shopId===14&&page==='offer'&&i===r.other&&(i===0||i===2)&&a==='sell'&&g.boards60===3&&g.boats60<3){
  if(i===0)g.clients60|=1<<g.boats60
  g.boats60++;g.coins+=i===0?60:95;g.boards60=-1
  chime(true);save();return dockPanel60('receipt')
 }
 if(shopId!==13||g.boats60>=3)return
 if(i===0&&g.boards60===-1){
  if(page==='timber'){
   if(a==='saw'){r.time=0;return dockPanel60('saw')}
   if(a==='stock'){
    if(g.wood<2)return note(L('Falta madeira. Podes cortar as sobras.','Not enough timber. Try cutting offcuts.'))
    g.wood-=2
   }else if(a!=='buy'||!charge(20))return
  }else if(page==='saw'&&a==='cut'){
   if(Math.abs(cos(r.time))>.27)return note(L('Fora da marca. Tenta na próxima passagem.','Off the mark. Try the next pass.'))
  }else return
  g.boards60=0;chime(true);save();return dockPanel60('')
 }
 if(i!==1||page!=='fit'||g.boards60<0||g.boards60>2)return
 if(/^shift[0123]$/.test(a)){
  const k=Number(a.slice(-1))
  r.x=clamp(r.x+[-1,0,0,1][k],-3,3);r.y=clamp(r.y+[0,1,-1,0][k],0,2)
  return show('arcade')
 }
 if(a!=='fix')return
 if(!align60(r))return note(L('Alinha primeiro a tábua.','Align the board first.'))
 g.boards60++;chime(true);save()
 if(g.boards60===3)return dockPanel60('')
 r.x=0;r.y=1;show('arcade')
}
function dockKey60(e){
 const p=streetRoom.page,k=e.code
 if(!p&&['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)){
  keys.add(k);e.preventDefault();return
 }
 if(k==='Enter'&&document.activeElement?.tagName==='BUTTON')return
 if(p==='fit'){
  const i=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight','KeyA','KeyW','KeyS','KeyD'].indexOf(k)
  if(i>=0){e.preventDefault();return act60('shift'+i%4)}
 }
 if(k==='Escape'){e.preventDefault();if(!e.repeat)return p?act60('back'):show('play')}
 if(k==='KeyE'||k==='Enter'){e.preventDefault();if(!e.repeat)act60(!p?'use':p==='fit'?'fix':p==='saw'?'cut':'')}
}
// Each stationary set is batched once. Only the guide, the movable board,
// the glints in the bay and the characters change between frames.
function enter60(market){
 const {root,cam}=smallStage(0x95dfee)
 const g=game,ink=0x113f48,sea=0x007f86,coral=0xe45132,cream=0xffe7af,pine=0xb66331,oak=0x713925,amber=0xffb824
 const paint=[sea,0x335ca4,coral,sea][g.boats60]
 const r=streetRoom={root,cam,seek:-1,pan:0,page:'',other:-1,tags:[],actors:[],patches:[],time:0,x:0,y:1}
 shopX=-1.42;shopZ=3.48
 root.fog=new T.Fog(0xffebcb,13,56)
 root.children[0].intensity=1.47;root.children[1].intensity=1.6
 // Signboards on the rafters.
 function tag(x,y,z,w,label,c='#123e42'){
  const sheet=document.createElement('canvas');sheet.width=512;sheet.height=104
  const ctx=sheet.getContext('2d')
  ctx.fillStyle=c;ctx.fillRect(0,0,512,104);ctx.fillStyle='#ffcb61';ctx.fillRect(4,5,504,5)
  ctx.fillStyle='#fff3ce';ctx.font='bold 56px Segoe UI, sans-serif';ctx.textAlign='center';ctx.fillText(label,256,76,480)
  const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace
  const sign=new T.Mesh(new T.PlaneGeometry(w,w*104/512),new T.MeshBasicMaterial({map}))
  sign.position.set(x,y,z);root.add(sign);r.tags.push(map)
 }
 function crate(x,y,z,w,shade){
  b(x,y+.27,z,w,.52,.72,oak)
  for(let j=0;j<3;j++)b(x,y+.1+j*.17,z+.37,w,.124,.06,shade)
  for(let s of [-1,1])b(x+s*(w*.5-.082),y+.29,z+.41,.105,.58,.065,pine)
 }
 function fish(x,y,z,col){
  b(x,y,z,.42,.105,.165,col,0,.14)
  b(x-.238,y-.03,z,.129,.117,.136,0x349299,0,.78)
  b(x+.161,y+.033,z+.088,.039,.04,.02,ink)
 }
 // Bay, fishing pier and a striped harbour light beyond the slipway.
 b(0,-.56,-26,120,.16,52,0x1ba6b3)
 for(let n=0;n<48;n++){
  const x=n*1.06-24,h=1.4+1.4*sin(n*3.66)
  b(x,h/2-.2,-31+3*cos(n),1.18,h,4,[0xc79c77,cream,0x93c9bc][n%3])
  b(x,h-.2,-31+3*cos(n),1.4,.23,4.2,coral)
 }
 for(let n=0;n<6;n++)for(let j=0;j<6;j++)b(n*10+j*1.34-28,4+sin(n*1.3)+.7*sin(j*.59),-29-n*1.2,2.9,1+sin(j*.6),2,0xfff9dd)
 for(let i=0;i<7;i++)b(6.48,.38+i*.86,-16,1.46-i*.078,.87,1.46-i*.078,i%2?coral:cream)
 b(6.48,6.09,-16,1.69,.2,1.69,ink);b(6.48,6.62,-16,.85,.9,.86,amber);b(6.48,7.14,-16,1.42,.2,1.42,coral)
 for(let i=0;i<12;i++){
  b(-6.45,-.03,-4.5-i*.79,3,.25,.75,pine)
  if(i%3===0)for(const d of [-1,1])b(-6.45+1.36*d,.18,-4.5-i*.79,.19,1.38,.19,oak)
 }
 flush(root,mat,false)
 r.fleet=[]
 for(let n=0;n<3;n++){
  const x=-3+n*3.42,z=-9.9-n*1.63
  const skiff=group(root)
  b(x,.03,z,2.82,.51,1.27,sea)
  b(x,.32,z,3.22,.15,1.28,cream);b(x,1.61,z,.072,2.7,.072,oak)
  for(let k=1;k<12;k++)b(x+k*.056,2.81-k*.18,z,.11*k,.19,.03,k===8?amber:cream)
  r.fleet.push(flush(skiff,mat,false))
 }
 // Oak flooring, diagonal braces and painted trusses.
 b(0,-.195,2.54,16.84,.34,14.6,oak)
 for(let j=0;j<30;j++){
  const x=-8.12+j*.56
  b(x,-.137,2.54,.552,.26,14.6,[0xc57c48,0xd68e58,0xc9814a,0xe39a5c][j%4])
  for(let k=0;k<3;k++)b(x,.001,-3.6+k*4.2+(j%3)*.47,.54,.006,.018,oak)
 }
 for(let d of [-1,1]){
  b(d*7.81,1,1,.24,2.02,13,sea)
  for(let z of [-4.31,1.6,6.7]){
   b(d*7.58,3.1,z,.35,6.2,.39,oak);b(d*7.58,.59,z,.44,1.18,.49,cream)
   b(d*6.74,5.04,z,2.65,.22,.3,pine,0,-d*.78)
   b(d*3.85,6.84,z,8.2,.31,.41,oak,0,-d*.236)
   b(0,5.88,z,15.85,.34,.41,oak)
  }
  for(let j=0;j<12;j++)b(d*(.31+.67*j),7.76-j*.158,1.44,.715,.12,13.39,j%2?0xc98d54:0xb67943,0,-d*.236)
  for(let j=0;j<8;j++)b(d*7.57,2.2+j*.35,1,.17,.115,12.4,pine)
  b(d*3.73,.009,2.72,.088,.02,5.35,cream)
  for(let j=0;j<12;j++)b(d*3.53,.014,.12+j*.46,.19,.02,.19,j%2?ink:cream,.78)
 }
 for(let i=-12;i<=12;i++){
  const x=i*.56,y=4.62+.006*i*i
  b(x,y,-3.96,.583,.033,.03,oak,0,.021*i)
  for(let j=0;j<4;j++)b(x,y-.06-.123*j,-3.96,.42-.099*j,.132,.046,[coral,amber,sea,cream][(i+12)%4])
 }
 for(let side of [-1,1]){
  const x=side*5.05,c=side<0?sea:coral
  contactPatch38(root,5.96,3.95).position.set(x,.03,-1.07)
  b(x,.15,-2.54,3,.3,1.12,pine)
  for(let j=0;j<3;j++)crate(side*(6.83-j*.18),.54*j,-1.75,1,0xeaab5b)
  b(x,.62,-1.08,2.96,1.26,1.5,oak);b(x,1.29,-1.08,3.18,.14,1.65,cream)
  for(let k=-5;k<=5;k++)b(x+.26*k,.69,-.31,.247,.99,.09,k%2?c:ink)
  b(x,.74,-.22,.62,.62,.055,amber,.0,.785)
  b(x,.74,-.18,.36,.36,.055,c,.0,.785)
  for(let j of [-1,1])b(x+1.38*j,1.89,-2.1,.14,3.83,.14,oak)
  if(market){
   for(let j=-4;j<=4;j++){
    const col=j%2?cream:c
    b(x+.387*j,3.51,-1.95,.39,.106,3.17,col,0,0,.22)
    b(x+.387*j,3.04,-.42,.39,.3,.11,col)
   }
   if(side<0){
    for(let j=0;j<3;j++){
     const a=x+(j-1)*.94-.17
     crate(a,1.29,-1.11,.93,0x2f8880)
     for(let k=0;k<7;k++)fish(a-.19+.4*(k%2),1.9+.07*(k%3),-1.44+.115*k,k%2?0xa4cace:cream)
    }
   }else{
    for(let j=0;j<3;j++)crate(x+(.87*j-.89),1.34,-1,.83,0xe6a34e)
    crate(x+.44,1.9,-1,.91,0xd78639)
   }
  }else if(side<0){
   b(x,2.35,-3.52,3.31,2.71,.24,ink)
   for(let j=0;j<6;j++){
    b(x-1.24+j*.49,2.73,-3.34,.072,.78,.1,amber,0,.17)
    b(x-1.31+j*.49,3.06,-3.33,.32,.18,.16,cream,0,.17)
   }
   for(let j=0;j<3;j++)b(x-.1,1.42+j*.119,-.79,2.28,.117,.31,j%2?0xe9a259:pine,.05*j)
  }else{
   for(let j=0;j<3;j++)crate(x-1+j*.88,1.35,-.94,.84,0xcc773b)
   b(x,2.32,-2.42,2.6,1.29,.16,cream);b(x,2.32,-2.31,2.41,1.06,.14,sea)
   b(x,2.32,-2.2,1.4,.113,.11,cream)
   for(const d of [-1,1])b(x+.61,2.32+.18*d,-2.2,.64,.12,.148,cream,0,-.69*d)
  }
  tag(x,market?3.53:3.8,-.31,3.31,market?(side<0?L('PESCA','FISHERY'):L('CARGA','FREIGHT')):(side<0?L('BANCADA','BENCH'):L('LOTA','MARKET')),side<0?'#005157':'#963a26')
 }
 if(!market){
  // Chine, tapered bow and stern, keel, painted strakes and brass rubbing rail.
  for(let d of [-1,1]){
   b(1.84*d,.32,-2.31,.29,.68,2.46,oak)
   b(1.84*d,.66,-2.31,.46,.19,2.64,pine)
  }
  hull60(root,paint)
  for(let j=-2;j<=2;j++)b(j*1.02,2.204,-2.44,.23,.11,1.88,pine)
  b(.48,3.53,-2.46,.11,2.75,.12,oak)
  for(let d of [-1,1])b(.48+d*.93,3.59,-2.48,.029,3.18,.028,oak,0,d*.62)
  tag(1.68,2.58,-1.73,1.92,boatName60().toUpperCase())
 }else{
  for(let j=0;j<8;j++)b(0,.03,-.62-j*.51,4.55,.06,.494,0x9b5b3b)
  for(let j of [-1,1]){b(j*2,1.69,-3,.22,3.38,.22,oak);b(j*2,2.82,-3,.31,.55,.31,amber)}
  tag(0,3.24,-2.96,4.5,L('ESTALEIRO','BOATYARD'))
 }
 flush(root,mat,false)
 const glints=group(root)
 for(let i=0;i<83;i++)b(24*sin(i*37),-.46,-6-(i*13%24),.33+(i%5)*.46,.05,.033+.062*(i%4),[0x91d9ca,0xffdf9a,0x36bbbd][i%3])
 flush(glints,mat,false);r.glints=glints
 if(!market&&g.boats60<3){
  function board(unit,frame){
   if(frame){
    for(let d of [-1,1]){
     b(0,.164*d,0,.99,.04,.04,amber)
     b(.478*d,0,0,.04,.29,.041,amber)
    }
    b(0,0,-.061,.95,.3,.07,ink)
   }else{
    b(0,0,0,.836,.235,.06,unit)
    for(let d of [-1,1])b(d*.329,0,.039,.048,.049,.022,ink,0,.785)
   }
   return flush(root,mat,false)
  }
  for(let n=0;n<3;n++){
   const [x,y]=mark60(g.boats60,n)
   const patch=board(0xe6a451,false)
   patch.position.set(x*.555,1.24+.34*y,-1.235)
   r.patches.push(patch)
  }
  r.target=board(0,true);r.moving=board(cream,false)
 }
 for(let i=0;i<(market?3:2);i++){
  const actor=i===0?avatar(g):avatar({skin:i===1?3:1,shirt:market?i===1?3:0:2,hair:i===1?1:0,model:i===1?1:0},'visitor')
  root.add(actor.root,actor.shade);actor.shade.visible=false
  if(quality){
   actor.body.traverse(o=>{if(o.isMesh)o.visible=false})
   actor.skin50=figure50(actor);actor.body.userData.styled50=true
  }
  if(i)actor.root.position.set(i===1?-4.36:4.44,.31,-2.49)
  else actor.root.rotation.y=pi
  r.actors.push(actor)
 }
 show('arcade')
}
function frame60(dt){
 const r=streetRoom,g=game,{root,cam}=r
 const time=performance.now()*.001
 const close=r.page==='fit',market=shopId===14
 let arrive=-1,dist=0
 if(!r.page&&dt){
  let [f,h]=roomInput47(),stride=dt*4.25
  if(f||h)r.seek=-1
  if(r.seek>=0){
   const [x,z]=dockStops60[r.seek],d=Math.hypot(x-shopX,z-shopZ)
   if(d<=stride+.001)arrive=r.seek
   f=(shopZ-z)/Math.max(.0001,d);h=(x-shopX)/Math.max(.0001,d)
   stride=Math.min(d,stride)
  }
  const x=shopX,z=shopZ
  shopX=clamp(x+h*stride,-5.6,5.6);shopZ=clamp(z-f*stride,.24,5.49)
  dist=shopStride47(x,z)
  const p=r.actors[0].root
  p.rotation.y=faceSmooth(p.rotation.y,dist>.00001?Math.atan2(shopX-x,shopZ-z):pi,-Math.expm1(-dt*12))
 }
 r.actors[0].root.position.set(shopX,0,shopZ)
 for(const [i,p] of r.actors.entries()){
  p.root.visible=!close
  if(close)continue
  p.pose(i?0:shopWalk,i||!dt?0:Math.min(1,dist/(dt*4.25)),0,0,time+i,i?1:0,!!i&&r.page==='offer'&&i===(r.other?2:1))
  if(i)p.head.rotation.y=clamp((shopX-p.root.position.x)*.1,-.51,.51)
  if(p.skin50)gesture56(p,false)
 }
 if(r.target){
  for(let i=0;i<3;i++)r.patches[i].visible=g.boards60>i
  r.target.visible=g.boards60>=0&&g.boards60<3
  r.moving.visible=close
  if(r.target.visible){
   const [x,y]=mark60(g.boats60,g.boards60)
   r.target.position.set(x*.555,1.24+.34*y,-1.16)
   r.moving.position.set(r.x*.555,1.24+.34*r.y,-1.06)
  }
 }
 if(r.page==='saw'){
  r.time+=dt*(steady45?1.12:1.82)
  const cursor=by('blade60')
  if(cursor)cursor.style.left=(50-48*cos(r.time))+'%'
 }
 for(let i=0;i<3;i++){
  const boat=r.fleet[i]
  if(boat.visible!==(i<g.boats60)||boat.userData.client60===undefined){
   boat.visible=i<g.boats60
   boat.userData.client60=!!(g.clients60&(1<<i))
   boat.setColorAt(0,new T.Color(boat.userData.client60?0x007f86:0xe45132));boat.instanceColor.needsUpdate=true
  }
  if(boat.visible&&!steady45)boat.position.y=.052*sin(time*1.4+i)
 }
 r.glints.position.x=steady45?0:.46*sin(time*.69)
 cam.aspect=camera.aspect
 if(close){
  cam.position.set(0,1.98,-1.06+Math.max(3.71,5.22/cam.aspect))
  cam.lookAt(0,1.46,-1.2)
 }else{
  const far=clamp(1/cam.aspect-.62,0,1.6)
  cam.position.set(shopX*.7,3.16+shopZ*.22+far,shopZ*.68+6.75+far*2.18)
  cam.lookAt(shopX*.82,1.39,-1.73)
 }
 cam.updateProjectionMatrix();renderer.render(root,cam)
 if(arrive>=0)visit60(arrive)
}
// A single vertex-coloured mesh joins the curved strakes and the lateen sail.
function hull60(root,paint){
 const vertices=[],colors=[],tint=new T.Color()
 function quad(a,b,c,d,col){
  tint.set(col)
  for(const p of [a,b,c,a,c,d]){vertices.push(...p);colors.push(tint.r,tint.g,tint.b)}
 }
 const rows=[[.64,.46,0x193535],[.79,.71,0x672e22],[.95,.92,0xa44528],[1.05,1.04,0x092f39],[1.23,1.13,paint],[1.25,1.132,0x153e42],[1.57,1.157,paint],[1.59,1.158,0x123a3a],[1.94,1.17,paint],[2.07,1.2,0xffefb1],[2.25,1.21,paint],[2.32,1.235,0xffb622],[2.32,1.107,0xffd769],[2.12,1.01,0x6b3023],[2.12,0,0xaf633b]]
 const point=(u,row,d)=>{
  const [y,w]=row,t=Math.abs(u)**4
  return [u*(3.02+.23*(y-.64)),y+.49*t,-2.44+d*w*(1-t)]
 }
 for(const d of [-1,1])for(let n=-24;n<24;n++){
  const a=n/24,b=(n+1)/24
  for(let j=1;j<rows.length;j++){
   const hi=rows[j],lo=rows[j-1]
   quad(point(a,lo,d),point(b,lo,d),point(b,hi,d),point(a,hi,d),hi[2])
  }
 }
 const sail=(u,v)=>[.418-u*v*2.33,4.83-2.14*v+.094*u*v,-2.46+.48*sin(pi*u)*v*(1.34-v)]
 for(let j=0;j<17;j++)for(let i=0;i<15;i++){
  const l=i/15,h=(i+1)/15,a=j/17,b=(j+1)/17
  quad(sail(l,a),sail(h,a),sail(h,b),sail(l,b),j<2||j===15?0xe14c2d:i%5===0?0xe7bb83:0xffecb7)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.computeVertexNormals()
 root.add(new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})))
 contactPatch38(root,10,4.7).position.set(0,.034,-2.47)
}

// Two independent businesses. Only a transfer moves money into the
// player's wallet. Completed shifts determine revenue and operating costs.
function newBooks65(){
 return [0,1].map(()=>({owned:false,live:false,staff:false,next:false,age:0,turns:0,crew:[0,0,0],taken:0,route:newRoute70()}))
}
function trade65(i){
 return i===0?{name:'Manga & Lima',worker:'Celeste',price:120,rent:4,wage:12,
  sales:[36,48,29],extra:[22,32,12],stock:14,more:6}:
  {name:'Fio de Ouro',worker:'Tomás',price:240,rent:8,wage:18,
   sales:[60,82,46],extra:[38,53,20],stock:22,more:10}
}
function totals65(f,i,forecast=false){
 const b=trade65(i)
 let sales=0,stock=0,wages=0,rent=0
 for(let k=0;k<3;k++){
  const shifts=forecast?Number(k===f.turns%3):Math.floor((f.turns+2-k)/3)
  const staffed=forecast?shifts*Number(f.live?f.staff:f.next):f.crew[k]
  sales+=b.sales[k]*shifts+b.extra[k]*staffed
  stock+=b.stock*shifts+b.more*staffed
  wages+=b.wage*staffed;rent+=b.rent*shifts
 }
 const extra=routeExtras70(f,i,forecast)
 sales+=extra.sales;stock+=extra.stock
 return {sales,stock,wages,rent,net:sales-stock-wages-rent}
}
function booksValid65(g){
 const list=g.stalls65,ok=(v,n)=>Number.isSafeInteger(v)&&v>=0&&v<=n
 if(!Array.isArray(list)||list.length!==2||list[0]===list[1])return false
 let cost=0
 for(let i=0;i<2;i++){
  const f=list[i]
  if(!f||typeof f!=='object'||Array.isArray(f)||!validRoute70(f,list[1-i])||Object.keys(f).length!==9||
   ![f.owned,f.staff,f.next,f.live].every(v=>typeof v==='boolean')||
   !Number.isFinite(f.age)||f.age<0||f.age>=45||!ok(f.turns,1000000)||
   !Array.isArray(f.crew)||f.crew.length!==3)return false
  for(let k=0;k<3;k++)if(!ok(f.crew[k],Math.floor((f.turns+2-k)/3)))return false
  if(!f.owned&&(f.live||f.staff||f.next||f.age||f.turns||f.taken))return false
  if(!f.live&&(f.age||f.turns||f.staff)||!ok(f.taken,totals65(f,i).net))return false
  if(f.owned)cost+=routeCost70(f,i)
 }
 return g.spent>=cost+g.savings
}
function withdrawn65(g){return g.stalls65[0].taken+g.stalls65[1].taken}
function till65(g,i){return totals65(g.stalls65[i],i).net-g.stalls65[i].taken}
function managing65(){return mode==='arcade'&&shopId>=15&&shopId<=16&&!!streetRoom}
function shifts65(dt){
 if(album49||document.hidden||dt<=0||!Number.isFinite(dt)||mode!=='play'&&!managing65())return
 const list=game.stalls65
 let changed=false,served=0,missed=0
 for(let i=0;i<2;i++){
  const f=list[i]
  if(!f.live||f.turns>=1000000)continue
  f.age+=dt
  if(f.age+1e-8<45)continue
  f.age=Math.max(0,f.age-45)
  if(f.staff)f.crew[f.turns%3]++
  const plan=plan70(f,i)
  served+=plan.clients;missed+=plan.lost
  closeRoute70(f);f.turns++;f.staff=f.next;lockRoute70(f,i);changed=true
 }
 if(changed){
  save()
  if(managing65()){if(!streetRoom.walking)show('arcade')}
  else note(served+L(' clientes · ',' customers · ')+missed+L(' na concorrência · Caixa',' at competitors · Till')+' '+(till65(game,0)+till65(game,1))+' MT')
 }
}
function deskEntry65(){
 const total=till65(game,0)+till65(game,1)
 return btn('firm-view0',L('Meus negócios','My businesses')+' · '+(total?total+' MT':L('Sumos e costura','Juice & tailoring')),'full gold')
}
function desk65(){
 const r=streetRoom,i=shopId-15,f=game.stalls65[i],b=trade65(i)
 const money=n=>n+' MT'
 if(r.walking)return liveBar70(f)+'<div class="top60"><b>'+b.name+'</b>'+btn('firm-desk',L('Gerir','Manage'),'gold')+btn('play',L('Sair','Exit'))+'</div>'+interiorStick47()+'<div class="shopMove">'+btn('firm-desk',key('E')+L('Balcão','Counter'),'gold')+'</div>'
 const tab=(n,t)=>btn('firm-view'+n,t,n===i?'active65':'')
 const title=i?L('Casa de costura','Tailor shop'):L('Banca de sumos','Juice bar')
 const all=r.ledger,now=totals65(f,i,!all),cash=till65(game,i)
 const phase=[L('Normal','Regular'),L('Alta','High'),L('Baixa','Low')]
 const row65=(label,v)=>'<div class="bill65"><span>'+label+'</span><b>'+money(v)+'</b></div>'
 const preview=row65(L('Vendas','Sales'),now.sales)+row65(i?L('Tecidos','Fabric'):L('Fruta','Fruit'),-now.stock)+row65(L('Renda','Rent'),-now.rent)+row65(L('Salários','Wages'),-now.wages)+row65(L('Lucro','Profit'),now.net)
 const begin=!f.owned?r.confirm?
  '<p>'+L('Confirmas a compra com o saldo da partida?','Confirm purchase with game funds?')+'</p>'+btn('firm-confirm',L('Confirmar','Confirm')+' · '+money(b.price),'gold')+btn('firm-back',L('Cancelar','Cancel')):
  btn('firm-buy',L('Comprar negócio','Buy business')+' · '+money(b.price),'gold full'):
  !f.live?btn('firm-start',L('Iniciar turnos','Start shifts'),'gold full'):''
 const contract=f.owned?'<div class="crew65"><div><b>'+b.worker+' · '+money(b.wage)+'</b><small>'+L('Por turno','Per shift')+' · '+(f.live?L('Próximo','Next'):L('Equipa','Team'))+' '+(f.next?L('com apoio','staffed'):L('a solo','solo'))+'</small></div>'+btn('firm-hire',f.next?L('Dispensar','Release'):L('Contratar','Hire'))+'</div>':''
 const cashbox='<div class="crew65"><div><small>'+L('Em caixa','In till')+'</small><b>'+money(cash)+'</b></div>'+btn('firm-take',L('Recolher','Collect'),cash?'gold':'')+'</div>'
 const summary='<div class="billHead65"><strong>'+ (all?L('Acumulado','To date'):L('Turno','Shift')+' '+(f.turns+1))+'</strong><span>'+(all?f.turns+' '+L('turnos','shifts'):L('Procura','Demand')+' · '+phase[f.turns%3])+'</span></div>'
 const forecast=f.live&&!all?'<div class="period65"><progress id="period65" max="45" value="'+f.age+'"></progress><small id="clock65">'+Math.ceil(45-f.age)+' s</small></div>':''
 const invested=routeCost70(f,i)
 const details=all?row65(L('Já recolhido','Collected'),f.taken)+row65(L('Investimento','Investment'),-invested)+'<p>'+L('Resultado após a compra','After investment')+' <b>'+money(now.net-invested)+'</b></p>':
  (f.live?'':'<p>'+L('Turnos de 45 s durante a exploração ou gestão. Custos descontados nas vendas.','45 s shifts while exploring or managing. Costs come out of sales.')+'</p>')+contract+begin
 const head='<div class="firm65 '+(i?'sew65':'')+'"><header>'+tab(0,'Manga & Lima')+tab(1,'Fio de Ouro')+'</header><div class="line65"><small>'+title+'</small><b>'+money(game.coins)+'</b></div><h2>'+b.name+'</h2>'
 if(r.market)return head+marketPanel70(i,f)+'</div>'
 const route=f.owned?btn('firm-market',L('Mercado','Market')):''
 return liveBar70(f)+head+'<section>'+summary+preview+forecast+'</section>'+details+(f.live?cashbox:'')+
  '<footer>'+btn('firm-walk',L('Explorar','Explore'))+route+(f.live?btn('firm-log',all?L('Gestão','Manage'):L('Contas','Accounts')):'')+btn('play',L('Sair','Exit'))+'</footer></div>'
}
function firmAct65(a){
 if(/^invite[01]$/.test(a))return accept70(Number(a.slice(-1)))
 if(/^view[01]$/.test(a)&&(mode==='business'||managing65())){
  const id=15+Number(a.slice(-1))
  if(managing65()&&shopId===id)return
  return openStreet(id)
 }
 if(!managing65())return
 const i=shopId-15,f=game.stalls65[i],r=streetRoom
 if(a==='desk'||a==='walk'){
  by('note').className=''
  r.confirm=r.market=r.expand=false;r.ledger=false;r.walking=a==='walk'
  return show('arcade')
 }
 if(r.walking)return
 if(f.owned&&shopAction70(a,r,f,i))return
 if(a==='log'&&f.live){r.ledger=!r.ledger;return show('arcade')}
 if(a==='take'&&f.live){
  const sum=till65(game,i)
  if(!sum)return note(L('A caixa está vazia.','The till is empty.'))
  f.taken+=sum;game.coins+=sum
  chime(true);note('+'+sum+' MT')
 }else if(r.ledger)return
 else if(a==='buy'&&!f.owned){r.confirm=true;return show('arcade')}
 else if(a==='back'){r.confirm=false;return show('arcade')}
 else if(a==='confirm'&&!f.owned&&r.confirm){
  if(!charge(trade65(i).price))return
  f.owned=true;r.confirm=false;chime(true)
 }else if(a==='hire'&&f.owned)f.next=!f.next
 else if(a==='start'&&f.owned&&!f.live){f.staff=f.next;f.live=true;lockRoute70(f,i)}
 else return
 save();show('arcade')
}
function firmKey65(e){
 const k=e.code,r=streetRoom
 if(r.walking&&['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)){
  keys.add(k);e.preventDefault();return
 }
 if(k==='Escape'||k==='KeyE'&&r.walking){
  e.preventDefault();if(e.repeat)return
  if(r.walking)return firmAct65('desk')
  if(r.expand)return firmAct65('cancel')
  if(r.market)return firmAct65('market')
  if(r.confirm)return firmAct65('back')
  if(r.ledger)return firmAct65('log')
  save();show('play')
 }
}
// The shop floor is a separate scene. Batch the structure and curved stock
// once per visit. The customer pool stays inside this scene.
function enter65(i){
 const {root,cam}=smallStage(0xffd499),sew=i===1
 const r=streetRoom={root,cam,seek:-1,walking:false,ledger:false,confirm:false,tags:[],actors:[],last:-1}
 const wall=sew?0x204454:0x056866,trim=sew?0xea735b:0xffb323,ivory=0xffedc6
 const deep=sew?0x112f45:0x064043,cedar=0x753a29,honey=0xdf8541,coal=0x242b31
 const palette=sew?[0xe8a337,0x189990,0x88315b,0xe85337,0x264c84,0xeed2ad]:[0xffad0b,0xc4c42b,0xef6421,0x74a33b,0xe32f20,0xf2ca52]
 shopX=2.03;shopZ=3.72;root.children[0].intensity=1.55;root.children[1].intensity=1.73
 root.children[1].position.set(6,8,4)
 const pos=[],rgb=[],tint=new T.Color()
 function shape(x,y,z,rx,ry,rz,c,round=true,n=10){
  const rows=round?6:3
  function ring(k,j){
   const a=k*2*pi/n,v=j/rows
   const d=round?sin(v*pi):j===0||j===3?0:1
   return [x+rx*d*cos(a),y+ry*(round?-cos(pi*v):j<2?-1:1),z+rz*d*sin(a)]
  }
  tint.set(c)
  for(let j=0;j<rows;j++)for(let k=0;k<n;k++){
   const a=ring(k,j),b=ring(k+1,j),l=ring(k,j+1),h=ring(k+1,j+1)
   for(const p of [a,l,b,l,h,b]){pos.push(...p);rgb.push(tint.r,tint.g,tint.b)}
  }
 }
 function board(x,y,z,w,h,title,sub,price=false){
  const el=document.createElement('canvas');el.width=1024;el.height=320
  const c=el.getContext('2d')
  c.fillStyle=price?'#152f33':sew?'#132f46':'#074d48';c.fillRect(0,0,1024,320)
  c.strokeStyle=sew?'#f99572':'#ffc053';c.lineWidth=7;c.strokeRect(12,12,1000,296)
  c.textAlign='center';c.fillStyle='#fff0c5';c.font='bold 112px Georgia, serif';c.fillText(title,512,156,932)
  c.font='bold 44px Segoe UI, sans-serif';c.fillStyle=c.strokeStyle;c.fillText(sub,512,244,926)
  const tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;r.tags.push(tex)
  const sign=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}))
  sign.position.set(x,y,z);root.add(sign)
 }
 // Glazed floor, rafters, brass trim and a sunlit view onto the arcade.
 b(0,-.18,.3,16,.28,14,cedar)
 for(let x=-8;x<=8;x++)for(let z=-6;z<=7;z++){
  b(x,-.054,z,.988,.098,.988,(x+z)%2?0xe7a768:0xffd498)
  if(Math.abs(x)<4&&z>=0&&z%2===0)b(x,.001,z,.216,.012,.216,(x+z)%2?wall:trim,.785)
 }
 b(0,3,-4.33,14,6.1,.3,wall)
 for(const s of [-1,1]){
  b(s*6.81,3,.9,.32,6,11,ivory);b(s*6.61,.74,.9,.22,1.48,11,deep)
  for(let k=0;k<3;k++){
   const z=-2.64+3.3*k
   b(s*6.61,3.24,z,.15,3,2.8,cedar)
   b(s*6.51,3.24,z,.09,2.74,2.55,0x93d9de)
   for(let h=-2;h<=2;h++)b(s*6.38,3.04+.49*h,z,.23,.067,2.73,ivory,0,.39*s)
   b(s*6.41,3.24,z,.14,2.89,.088,honey)
  }
  b(s*6.3,2.84,-3.7,.27,5.7,.37,cedar)
  b(s*6.26,4.76,-3.72,2.11,.18,.22,cedar,0,s*.75)
  for(let z of [-3.5,.2,4.2])b(0,5.6,z,14,.37,.28,cedar)
 }
 for(let k=-9;k<=9;k++)b(k*.76,5.94,.6,.751,.26,11,k%2?0xb76437:0x9d4c2b)
 for(let j=-13;j<=13;j++){
  const x=j*.47
  b(x,5.1,-4.08,.28,.28,.08,j%2?trim:ivory,0,pi/4)
  b(x,5.1,-4.01,.114,.114,.08,wall,0,pi/4)
 }
 board(0,3.76,-4.02,5.6,1.52,trade65(i).name,sew?L('CAPULANA   •   CORTE   •   COSTURA','FABRIC   •   CUT   •   STITCH'):L('FRUTA FRESCA   •   SUMOS NATURAIS','FRESH FRUIT   •   NATURAL JUICE'))
 for(const s of [-1,1]){
  const a=4.38*s
  b(a,2.19,-3.98,2.84,4.18,.27,deep)
  for(let k=0;k<5;k++){
   b(a,.54+k*.845,-3.63,2.98,.107,.89,honey)
   for(let j=-2;j<=2;j++){
    const x=a+j*.51,y=.96+k*.845,c=palette[(j+8+k+(s>0?2:0))%6]
    if(sew){
     for(let l=0;l<3;l++)b(x,y-.25+.18*l,-3.63,.475,.16,.63,l===1?ivory:c)
     b(x,y-.069,-3.3,.104,.51,.042,trim)
    }else{
     shape(x,y-.04,-3.56,.172,.31,.17,c,false)
     shape(x,y+.23,-3.56,.087,.113,.083,ivory,false)
     b(x,y-.04,-3.39,.196,.18,.036,ivory)
    }
   }
  }
  // Brass pendants with curved shades.
  const x=3.16*s
  b(x,4.74,-1.49,.041,1.86,.041,coal)
  shape(x,3.93,-1.49,.169,.139,.169,trim,false)
  shape(x,3.73,-1.49,.43,.21,.43,deep)
  shape(x,3.65,-1.49,.44,.051,.44,trim,false)
  shape(x,3.54,-1.49,.18,.153,.18,0xffef9a)
  b(s*3.26,.04,2.76,.073,.014,5.46,wall)
 }
 for(let k=-5;k<=5;k++)b(k*.39,1.14,-4.06,.315,2.29,.11,k%2?deep:cedar)
 // Counter with an inlaid front and a brass kickplate.
 b(0,.57,-.77,9.7,1.17,1.34,deep);b(0,1.19,-.77,9.91,.155,1.59,cedar)
 b(0,1.282,-.77,9.97,.048,1.61,honey);b(0,.112,-.063,9.61,.063,.061,trim)
 for(let j=-10;j<=10;j++){
  const x=j*.45
  b(x,.63,-.076,.413,.88,.083,j%2?deep:wall)
  b(x,.63,-.021,.228,.228,.05,j%2?trim:ivory,0,pi/4)
  b(x,.63,.014,.114,.114,.033,j%2?wall:cedar,0,pi/4)
 }
 contactPatch38(root,12.3,3.8).position.set(0,.022,-.59)
 if(!sew){
  for(let j=0;j<4;j++){
   const x=j<2?-3.89+j*1.21:1.16+(j-2)*1.21
   for(let k=0;k<3;k++)b(x,1.38+k*.104,-.168,1.148,.088,.06,cedar)
   for(let k of [-1,1])b(x+k*.534,1.51,-.671,.083,.395,1.09,honey)
   for(let k=0;k<3;k++)for(let a=-1;a<=1;a++){
    const px=x+a*.324,pz=-.98+.32*k
    shape(px,1.616+.025*cos(a*8+j),pz,.165,.184,.162,palette[j])
    if(k===2)b(px,1.8,pz,.137,.046,.074,0x246733,0,.5)
   }
   for(let a=0;a<2;a++)shape(x-.14+a*.31,1.874,-.79,.173,.18,.168,palette[j])
  }
  for(let n=0;n<3;n++){
   const x=3.37+n*.45
   shape(x,1.77,-.7,.205,.44,.205,palette[n+1],false)
   shape(x,2.22,-.7,.21,.045,.21,ivory,false)
   b(x+.033,2.36,-.7,.035,.29,.042,0xe54a27,0,-.21)
  }
 }else{
  for(let j=0;j<7;j++){
   const x=-4.22+j*.44,y=1.81+.16*sin(j*4.2)
   shape(x,y,-.86,.206,y-1.3,.206,palette[j%6],false,14)
   shape(x,y*2-1.28,-.86,.09,.04,.09,cedar,false)
   for(let k=0;k<3;k++)b(x,1.49+k*.26,-.65,.118,.118,.04,ivory,0,pi/4)
  }
  // Treadle head, flywheel, needle and a striped cloth draped over the table.
  b(1.68,1.389,-.72,1.82,.126,.77,coal)
  b(2.26,1.73,-.83,.33,.69,.39,coal)
  b(1.713,2.069,-.83,1.41,.29,.35,coal);b(1.13,1.941,-.83,.28,.49,.34,coal)
  b(1.13,1.61,-.83,.032,.29,.032,ivory);b(1.663,2.072,-.644,.74,.044,.033,trim)
  shape(2.28,1.905,-.6,.245,.245,.09,honey)
  shape(2.28,1.905,-.55,.165,.165,.09,coal)
  for(let k=0;k<11;k++){
   const x=3.04+.123*k,c=[trim,deep,0x167e91,ivory][k%4]
   b(x,1.33,-.52,.127,.043,1.15,c);b(x,.91,.07,.127,.879,.05,c)
  }
 }
 for(let side of [-1,1]){
  const x=5.36*side
  shape(x,.46,-.79,.418,.454,.42,0xa94622,false)
  shape(x,.88,-.79,.466,.069,.46,honey,false)
  for(let k=-3;k<=3;k++){
   const y=1.79-.106*Math.abs(k)
   b(x+.16*k,y,-.78+.07*k,.093,1.78,.093,0x43843b,0,-k*.196)
   b(x+.286*k,y+.449,-.78+.07*k,.244,1.18,.099,k%2?0x468c3d:0x70b94f,0,-k*.28)
  }
 }
 flush(root,mat,false)
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geometry.computeVertexNormals()
 root.add(new T.Mesh(geometry,new T.MeshLambertMaterial({vertexColors:true})))
 for(let j=0;j<2;j++){
  const p=j?avatar({skin:i?2:3,shirt:i?1:3,hair:i?0:1,model:i?0:1},'visitor'):avatar(game)
  root.add(p.root,p.shade);p.shade.visible=false
  if(quality){
   p.body.traverse(o=>{if(o.isMesh)o.visible=false})
   p.skin50=figure50(p);p.body.userData.styled50=true
  }
  if(!j)p.root.rotation.y=pi
  r.actors.push(p)
 }
 fitMarket70(r,i)
 show('arcade')
}
function frameFirm65(dt){
 const r=streetRoom,f=game.stalls65[shopId-15],cam=r.cam,aspect=camera.aspect
 const staffed=f.live?f.staff:f.next,walk=r.walking,t=performance.now()*.001
 const vertical=aspect<1.16
 const cycle=customers70(r,f,shopId-15,dt)
 if(walk){
  const [a,h]=roomInput47(),px=shopX,pz=shopZ
  shopX=clamp(shopX+h*dt*3.9,-5.75,5.75);shopZ=clamp(shopZ-a*dt*3.9,.53,5.32)
  if(f.route.built&&shopX>3.74&&shopZ<3.07){if(px<=3.74)shopX=3.74;else shopZ=3.07}
  const d=shopStride47(px,pz),p=r.actors[0]
  p.root.position.set(shopX,0,shopZ)
  p.root.rotation.y=faceSmooth(p.root.rotation.y,d>.0001?Math.atan2(shopX-px,shopZ-pz):pi,-Math.expm1(-dt*15))
  p.pose(shopWalk,dt?Math.min(1,d/(3.9*dt)):0,0,0,t)
  if(p.skin50)gesture56(p,false)
 }
 for(let j=0;j<2;j++){
  const p=r.actors[j]
  p.root.visible=j?staffed:walk||!staffed
  if(!p.root.visible||!j&&walk)continue
  p.root.position.set(-.38+cycle.x,.19,-1.84);p.root.rotation.y=cycle.yaw+.09*sin(t*.85)
  p.pose(cycle.step,cycle.move,0,0,t,7,false)
  p.head.rotation.y=.155*sin(t*.92);p.elbows[0].rotation.x=-.89+.14*sin(t*1.81)
  p.arms[1].rotation.x=-.38;p.elbows[1].rotation.x=-.93-.13*cos(t*1.65)
  p.arms[0].rotation.x=-.26-.96*cycle.reach;p.head.rotation.y+=.26*cycle.reach
  if(p.skin50)gesture56(p,false)
 }
 cam.aspect=aspect
 if(walk){
  cam.clearViewOffset();cam.aspect=aspect
  cam.position.set(shopX*.64,3.22+.19*shopZ,6.64+.65*shopZ+Math.max(0,1/aspect-1)*2)
  cam.lookAt(shopX*(vertical?.42:.77),1.46,-1.03)
 }else{
  cam.position.set(f.live?1.05:1.29,f.live?3.31:2.54,vertical?Math.max(6.5,(f.live?6.34:5.2)/aspect):Math.max(f.live?6.55:5.53,9.08/aspect))
  cam.lookAt(-.26,f.live?1.77:2.06,-1.49)
  cam.setViewOffset(aspect,1,vertical?0:.208*aspect,vertical?(f.live?.222:.274):0,aspect,1)
 }
 cam.updateProjectionMatrix()
 renderer.render(r.root,cam)
 if(!walk&&f.live&&r.last!==Math.floor(f.age)){
  r.last=Math.floor(f.age)
  const bar=by('period65'),clock=by('clock65')
  if(bar)bar.value=f.age
  if(clock)clock.textContent=Math.ceil(45-f.age)+' s'
 }
}

// Route decisions are locked for 45 s. Old saves use the open market.
// Keep bounded counts by demand phase instead of appending receipts to a save.
function newRoute70(){
 return {local:false,next:false,built:false,wide:false,link:false,guest:-1,invite:-1,look:-1,reserved:-1,localTurns:[0,0,0],wideTurns:0,links:0,visits:0}
}
function validRoute70(f,other){
 if(f.route===undefined)f.route=newRoute70()
 const m=f.route,ok=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max
 if(!m||typeof m!=='object'||Array.isArray(m)||Object.keys(m).length!==13||
   ![m.local,m.next,m.built,m.wide,m.link].every(x=>typeof x==='boolean')||
   typeof m.guest!=='number'||typeof m.invite!=='number'||!ok(m.guest+1,24)||!ok(m.invite+1,24)||
   !Number.isInteger(m.look)||!Number.isInteger(m.reserved)||!ok(m.look+1,24)||!ok(m.reserved+1,24)||
   (m.guest<0)!==(m.look<0)||(m.invite<0)!==(m.reserved<0)||m.guest>=0&&m.guest===other?.route?.guest||
   !Array.isArray(m.localTurns)||m.localTurns.length!==3||
   !ok(m.wideTurns,f.turns)||!ok(m.links,m.wideTurns)||!ok(m.visits,f.turns))return false
 for(let k=0;k<3;k++)if(!ok(m.localTurns[k],Math.floor((f.turns+2-k)/3)))return false
 if(!f.owned&&(m.next||m.built)||!f.live&&(m.wide||m.local||m.link||m.guest>=0||m.invite>=0))return false
 return !((m.wide&&!m.built)||(m.wideTurns&&!m.wide)||(m.link||m.links)&&(!m.wide||!other?.live)||
   (m.invite>=0&&(m.invite===other?.route?.invite||m.invite===m.guest||m.invite===other?.route?.guest)))
}
function market70(i){
 return i?{local:'Tecelãs de Nampula',rival:'Ponto Certo',price:110,unit:21,cost:8,premium:7}:
 {local:'Pomar da Beira',rival:'Brisa Tropical',price:75,unit:14,cost:5,premium:5}
}
function routeCost70(f,i){
 return trade65(i).price+(f.route.built?market70(i).price:0)
}
function lockRoute70(f,i){
 const m=f.route
 m.local=m.next;m.wide=m.built;m.link=m.wide&&game.stalls65[1-i].live
 m.guest=m.invite;m.look=m.reserved;m.reserved=m.invite=-1
}
function closeRoute70(f){
 const m=f.route
 if(m.local)m.localTurns[f.turns%3]++
 if(m.wide)m.wideTurns++
 if(m.link)m.links++
 if(m.guest>=0)m.visits++
}
function routeExtras70(f,i,forecast){
 const m=f.route,b=market70(i),k=f.turns%3
 const contracts=forecast?Number(f.live?m.local:m.next):m.localTurns[0]+m.localTurns[1]+m.localTurns[2]
 const extra=forecast?contracts*Number(k!==2)+Number(f.live?m.wide:m.built)+Number(f.live?m.link:m.built&&game.stalls65[1-i].live)+Number(m.guest>=0):
  m.localTurns[0]+m.localTurns[1]+m.wideTurns+m.links+m.visits
 return {sales:b.unit*extra,stock:b.cost*extra+b.premium*contracts}
}
function plan70(f,i,ahead=false){
 const m=f.route,k=f.turns%3,other=game.stalls65[1-i],next=ahead||!f.live
 const wide=next?m.built:m.wide,link=next?wide&&other.live:m.link
 const local=next?m.next:m.local,guest=next?m.invite:m.guest
 const base=[2,3,1][k]+Number(next?f.next:f.staff)
 const won=Number(wide)+Number(k!==2&&local)
 const lost=1+Number(k!==2)-won,clients=base+won+Number(link)+Number(guest>=0)
 return {clients,lost,link,local,guest,base,wide,k}
}
function preview70(f,i){
 const m=f.route
 return {...f,turns:f.turns+Number(f.live),staff:f.next,live:true,
  route:{...m,wide:m.built,local:m.next,link:m.built&&game.stalls65[1-i].live,guest:m.invite}}
}
function inviteSlot70(p){
 if(!p?.day?.met48||!cityPeople.includes(p)||p.corner40||trustScore()<35)return -1
 const id=streetNames18.indexOf(p.day.name)
 if(id<0||game.stalls65.some(f=>f.route.guest===id||f.route.invite===id))return -1
 return id
}
function invitations70(p){
 if(inviteSlot70(p)<0)return ''
 return game.stalls65.map((f,i)=>f.live&&f.route.invite<0?
  btn('firm-invite'+i,L('Convidar para ','Invite to ')+trade65(i).name,'full'):'').join('')
}
function accept70(i){
 if(mode!=='streetChat')return
 const id=inviteSlot70(speaker),f=game.stalls65[i]
 if(id<0||!f.live||f.route.invite!==-1)return
 f.route.invite=id;f.route.reserved=cityPeople.indexOf(speaker);save();show('play')
 note(streetNames18[id]+L(' vai ao próximo turno · ',' will visit next shift · ')+trade65(i).name)
}
function shopAction70(a,r,f,i){
 const m=f.route
 if(a==='market'){
  r.market=!r.market;r.expand=r.ledger=r.confirm=false
 }else if(!r.market)return false
 else if(a==='supply0'||a==='supply1'){
  m.next=a==='supply1';r.expand=false;save()
 }else if(a==='extend'&&!m.built)r.expand=true
 else if(a==='cancel')r.expand=false
 else if(a==='build'&&!m.built&&r.expand){
  if(!charge(market70(i).price))return true
  m.built=true;r.expand=false;chime(true);save()
 }else return true
 show('arcade')
 return true
}
function marketPanel70(i,f){
 const m=f.route,r=streetRoom,b=market70(i),pf=preview70(f,i)
 const plan=plan70(pf,i),proj=totals65(pf,i,true),profit=proj.net
 const label=(txt,v)=>'<div class="bill65"><span>'+txt+'</span><b>'+v+'</b></div>'
 const cost=b.price+' MT'
 const growth=m.built?'<div class="ready70">'+L('Expositor instalado','Display installed')+' · '+(plan.link?L('Parceria activa','Partner linked'):L('Abre a outra loja para trocar clientes.','Open the other shop for referrals.'))+'</div>':
  r.expand?'<div class="pair70">'+btn('firm-build',L('Confirmar','Confirm')+' · '+cost,'gold')+btn('firm-cancel',L('Cancelar','Cancel'))+'</div>':
   btn('firm-extend',L('Instalar expositor','Install display')+' · '+cost,'full gold')
 return '<div class="route70"><div class="line65"><small>'+L('Fornecedor','Supplier')+'</small><b>'+L('Turno ','Shift ')+(pf.turns+1)+'</b></div>'+
  '<div class="pair70">'+btn('firm-supply0',L('Mercado','Market'),!m.next?'active65':'')+btn('firm-supply1',b.local,m.next?'active65':'')+'</div>'+
  '<p>'+L('O fornecedor local cobra mais ','Local supply adds ')+b.premium+L(' MT por turno e atrai um cliente extra com procura normal ou alta.',' MT per shift and wins one customer in regular or high demand.')+'</p>'+
  '<section><div class="billHead65"><strong>'+L('Previsão','Forecast')+'</strong><span>'+[L('Normal','Regular'),L('Alta','High'),L('Baixa','Low')][plan.k]+'</span></div>'+
  label(L('Clientes na loja','Customers here'),plan.clients)+label(L('Concorrente · ','Rival · ')+b.rival,plan.lost)+
  label(L('Convite','Invitation'),plan.guest>=0?streetNames18[plan.guest]:'—')+
  label(L('Da outra loja','From partner'),plan.link?'1':'0')+label(L('Lucro','Profit'),profit+' MT')+'</section>'+
  '<p>'+(m.built?L('Cumprimenta um morador e volta a falar com ele para o convidar.','Greet a resident and speak again to invite them.'):L('O expositor atrai um cliente por turno e outro quando a segunda loja está em actividade.','A display wins one customer per shift and a further referral when both shops are running.'))+'</p>'+
  growth+'<footer>'+btn('firm-market',L('Voltar à gestão','Back to desk'))+btn('play',L('Sair','Exit'))+'</footer></div>'
}

// Three reusable customer rigs. No shop object is inserted into the town scene.
function fitMarket70(r,i){
 const stand=r.stand=group(r.root,4.93,0,1.75),trim=i?0xff8364:0xfdb534,deep=i?0x173d51:0x00685f
 for(let s of [-1,1]){
  b(.82*s,1.28,0,.081,2.58,.09,0x71372e)
  b(.79*s,.46,0,.12,.92,.9,0xa1502d)
 }
 b(0,.46,0,1.64,.91,.85,deep);b(0,.94,0,1.99,.12,1.04,0xe99447)
 for(let k=-3;k<=3;k++){
  const c=k%2?0xffebbb:trim
  b(k*.3,2.66,0,.301,.095,1.57,c,0,0,.18);b(k*.3,2.4,.74,.301,.32,.09,c)
  b(k*.235,.47,.433,.13,.13,.026,c,0,pi/4)
  for(let n=0;n<2;n++){
   const y=1.12+(i?n*.21:0),z=i?0:n*.4-.23,col=[trim,0xe14346,0x00a0a3,0xffd88c][(k+4+n)%4]
   b(k*.227,y,z,.192,i?.198:.31,i?.72:.22,col)
   b(k*.227,y+.035,z,.202,.067,i?.73:.23,0xffe1a1)
   if(!i)b(k*.227,y+.19,z,.096,.097,.105,deep)
  }
 }
 flush(stand,mat,false);contactPatch38(stand,2.92,1.94)
 stand.visible=false
 r.queue=[];r.round=-1
 r.tender=group(r.root,-.37,1.48,-.27)
 if(i){
  for(let j=0;j<3;j++)b(0,-.13+.082*j,0,.47,.078,.33,[deep,trim,0xffdc9e][j])
  b(0,-.045,0,.067,.265,.35,0xffe5bc)
 }else{
  b(0,0,0,.19,.32,.19,0xff9323);b(0,0,0,.2,.105,.2,0xffecc7)
  b(0,.16,0,.212,.036,.212,deep);b(.035,.23,0,.025,.19,.025,0xff5451,0,.23)
 }
 flush(r.tender,mat,false);r.tender.visible=false
}
function buyer70(r,id,shirt,look){
 const model=roster57[id]
 const p=avatar({skin:(id*5+1)%6,hair:model?1+id%3:0,shirt,model},'visitor')
 p.day={name:streetNames18[id]};p.market70=look<0;p.look70=look
 if(look>=0)p.root.scale.setScalar(.89+.038*(look%5))
 r.root.add(p.root,p.shade);p.shade.visible=false
 if(quality){
  p.body.traverse(o=>{if(o.isMesh)o.visible=false})
  p.skin50=figure50(p);p.body.userData.styled50=true
 }
 p.contact=contactPatch38(r.root,1.19,.78)
 p.id70=id
 return p
}
function liveBar70(f){
 if(!f.live)return ''
 return '<aside class="trade70'+(streetRoom.walking?' walking70':'')+'"><span class="dot70"></span><div><strong id="who70"></strong><small id="sale70"></small></div><b id="count70"></b></aside>'
}
function schedule70(r,f,i){
 const plan=plan70(f,i),n=plan.clients,step=39/n
 const slots=Math.min(3,n-Number(plan.guest>=0))
 // A named invitation always leads the next service. Hold on to three locals.
 const ids=i?[7,12,1]:[4,5,9]
 if(plan.guest>=0){
  const old=ids.indexOf(plan.guest)
  if(old>=0)ids[old]=15
  ids[slots]=plan.guest
 }
 for(let h=0;h<slots+Number(plan.guest>=0);h++){
  const old=r.queue[h]
  const look=h===slots?f.route.look:-1
  if(old?.id70===ids[h]&&old.look70===look)continue
  if(old){
   // Never dispose the shared shadow or fabric material of a street character.
   old.root.traverse(o=>{
    if(o.isInstancedMesh)o.dispose()
    if(o.isSkinnedMesh){o.skeleton.dispose();o.geometry.dispose()}
   })
   old.root.removeFromParent();old.shade.removeFromParent()
   old.contact.removeFromParent();old.contact.geometry.dispose()
  }
  r.queue[h]=buyer70(r,ids[h],look>=0?(look+2)%4:[1,0,3,2][h],look)
 }
 const gross=totals65(f,i,true).sales,unit=market70(i).unit
 const normal=gross-(n-plan.base)*unit,first=Number(plan.guest>=0)
 const tickets=[]
 for(let j=0;j<n;j++){
  const k=j-first
  const price=k<0||k>=plan.base?unit:Math.floor((k+1)*normal/plan.base)-Math.floor(k*normal/plan.base)
  const start=3.4+Math.max(0,step-5)*.47+j*step,end=start+Math.min(4.6,step*.58)
  tickets.push({start,end,price,index:k<0?slots:k%slots})
 }
 r.round=f.turns;r.tickets=tickets;r.forecast=plan;r.receipt=''
}
function customers70(r,f,i,dt){
 r.stand.visible=f.route.built
 if(!f.live)return {x:0,move:0,yaw:0,step:0,reach:0}
 if(r.round!==f.turns)schedule70(r,f,i)
 const age=f.age,ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}
 const n=r.tickets.length
 let done=0,sum=0,at=null,reach=0
 for(const p of r.queue)p.root.visible=p.contact.visible=false
 r.tender.visible=false
 for(let j=0;j<n;j++){
  const ticket=r.tickets[j],{start,end,index,price}=ticket
  const p=r.queue[index],a=age-start,d=age-end
  if(d>=0){done++;sum+=price}
  if(a< -(j===0?3.4:7.5)||d>3.6)continue
  const waiting=j>0&&a< -2.35
  const approach=clamp(1+a/(j===0?3.4:2.35),0,1),exit=clamp(d/3.6,0,1)
  const line=clamp((a+7.5)/3.3,0,1)
  const off=j===0?0:1-approach
  const x=-.52-(j===0?1.77:1.25)*(1-approach)+2.28*ease(exit*1.98)
  const z=.75+(j===0?5.97*(1-approach):1.45*off+4.65*(1-line))+6.08*exit*exit
  const walk=waiting?line<1?1:0:a<0||d>0?1:0
  const angle=d>0?1.55*(1-ease(exit*1.52)):waiting?pi-ease(line)*.91:a<0?(j===0?2.85:2.23)+ease(approach)*.72:pi-.14
  p.root.visible=p.contact.visible=true
  p.root.position.set(x,.01,z);p.root.rotation.y=angle;p.contact.position.set(x,.016,z)
  p.pose((age+j)*8.25,walk,0,0,age,7,a>=0&&d<-.6)
  if(!walk)p.head.rotation.y=.15*sin(2*age)
  if(a>=0&&d<0){
   at=ticket;reach=ease(a*1.8)*ease(-d*1.7)
   p.arms[1].rotation.x=-.89*reach;p.elbows[1].rotation.x=-1.18*reach
   r.tender.visible=reach>.38;r.tender.position.z=-.58+.54*ease(1+d/1.46)
  }
  if(p.skin50)gesture56(p,false)
 }
 const who=by('who70'),sale=by('sale70'),count=by('count70')
 const stamp=done*2+Number(!!at)
 if(who&&sale&&count&&(r.receipt!==stamp||r.who!==who)){
  r.who=who;r.receipt=stamp
  const plan=r.forecast
  const next=r.tickets[done],name=next?streetNames18[r.queue[next.index].id70]:''
  const caption=done===0&&plan.guest>=0?L('Convite','Guest'):done===n-1&&plan.link?trade65(1-i).name:i?L('Capulana','Fabric'):L('Sumo fresco','Fresh juice')
  who.textContent=at?name+' · '+caption:next?L('A seguir · ','Next · ')+name:L('Balcão livre','Counter clear')
  sale.textContent=at?L('Pedido de ','Order for ')+at.price+' MT':(plan.local?market70(i).local:L('Mercado','Market'))+' · '+sum+' MT'
  count.textContent=done+' / '+n
 }
 // Walk to the shelf between orders, face the till and pass over the goods.
 const prev=done?r.tickets[done-1].end:0,next=done<n?r.tickets[done].start:45
 const u=at?0:clamp((age-prev)/Math.max(.01,next-prev),0,1)
 const amp=Math.min(1,(next-prev)/4.6),turn=sin(pi*u)**2
 return {x:-1.53*turn*amp,move:Math.abs(sin(2*pi*u))*amp,yaw:-1.45*sin(2*pi*u)*amp,
  step:turn*amp*8,reach}
}

// A lease counts only time spent exploring outdoors, never wall clock time.
// Keep each interior independent of the player's construction grid.
function addresses75(){
 return [{name:L('Varanda da Baía','Bay Terrace'),city:'Maputo',price:360,rent:45},
 {name:L('Casa do Farol','Lighthouse House'),city:'Beira',price:280,rent:35}]
}
function layout75(){
 return [[0,-4,0],[0,0,0],[9,2,0],[-8,2,1],[-5,-4,0],[5,-4,0]]
}
function keys75(){
 return [0,1].map(i=>({owned:false,until:0,leases:0,theme:i,plan:layout75(),light:true,fan:true,stock:0,guest:-1,shared:false}))
}
function dims75(j,t){
 const [w,d]=[[1.52,.61],[1,.53],[1.1,1.55],[.63,.65],[.48,.48],[.42,.42]][j]
 return t%2?[d,w]:[w,d]
}
function place75(plan,j,p){
 const [x,z,t]=p,[a,b]=dims75(j,t)
 if(Math.abs(x*.5)+a>6.04||z*.5-b< -2.92||z*.5+b>3.39)return false
 return plan.every(([u,v,r],k)=>{
  if(k===j)return true
  const [c,d]=dims75(k,r)
  return Math.abs(u-x)*.5>=a+c+.05||Math.abs(v-z)*.5>=b+d+.05
 })
}
function validKeys75(g){
 const n=(x,end)=>Number.isInteger(x)&&x>=0&&x<=end
 if(!n(g.friends75,16777215)||!Array.isArray(g.flats75)||g.flats75.length!==2||g.flats75[0]===g.flats75[1])return false
 let spent=g.savings
 for(let i=0;i<2;i++){
  const h=g.flats75[i],b=addresses75()[i]
  if(!h||typeof h!=='object'||Array.isArray(h)||Object.keys(h).length!==10||
    ![h.owned,h.light,h.fan,h.shared].every(v=>typeof v==='boolean')||
    !n(h.leases,1e6)||!n(h.theme,2)||!n(h.stock,6)||!Number.isFinite(h.until)||h.until<0||h.until>g.seconds+600.01||
    (h.owned||!h.leases?h.until!==0:h.until<=0)||!Number.isInteger(h.guest)||h.guest< -1||h.guest>23||
    h.guest>=0&&!(g.friends75&(1<<h.guest))||h.shared&&h.guest<0||
    !h.owned&&!h.leases&&(h.stock||h.guest>=0))return false
  if(!Array.isArray(h.plan)||h.plan.length!==6||!h.plan.every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isInteger)&&n(p[2],3))||
    !h.plan.every((p,j)=>place75(h.plan,j,p)))return false
  spent+=Number(h.owned)*b.price+h.leases*b.rent
  if(g.stalls65[i].owned)spent+=routeCost70(g.stalls65[i],i)
 }
 return g.spent>=spent&&!(g.flats75[0].guest>=0&&g.flats75[0].guest===g.flats75[1].guest)
}
function atHome75(){return mode==='arcade'&&(shopId===17||shopId===18)&&!!streetRoom}
function access75(h){return h.owned||game.seconds<h.until}
function remaining75(h){
 if(h.owned)return L('Casa própria','Owned')
 if(!access75(h))return h.leases?L('Contrato terminado','Lease ended'):L('Disponível','Available')
 const s=Math.ceil(h.until-game.seconds)
 return L('Arrendada · ','Rented · ')+Math.floor(s/60)+'m '+(s%60)+'s'
}
function act75(a){
 const g=game
 if(/^view[01]$/.test(a)&&(mode==='business'||atHome75()))return openStreet(17+Number(a.slice(-1)))
 if(!atHome75())return
 const i=shopId-17,h=g.flats75[i],r=streetRoom,b=addresses75()[i]
 const ok=access75(h),edit=r.page==='edit'
 const page=k=>{r.page=k;r.ask='';keys.clear();joyX=joyY=0;show('arcade')}
 const keep=(text='')=>{save();show('arcade');if(text)note(text)}
 if(a==='leave'){save();return show('play')}
 if(a==='back')return page('home')
 if(a==='rent'&&!ok||a==='buy'&&!h.owned){r.ask=a;return show('arcade')}
 if(a==='yes'&&r.ask){
  const rent=r.ask==='rent'
  if(h.owned||rent&&ok||!charge(rent?b.rent:b.price))return
  if(rent){h.leases++;h.until=g.seconds+600}
  else{h.owned=true;h.until=0}
  r.ask='';chime(true);return keep()
 }
 if(!ok)return
 if(a==='walk'||a==='life'||a==='social')return page(a)
 if(a==='edit'){
  r.draft=h.plan.map(p=>p.slice());r.tint=h.theme;r.item=0
  return page('edit')
 }
 if(edit){
  const j=r.item,p=r.draft[j]
  if(a==='apply'){
   if(!r.draft.every((v,k)=>place75(r.draft,k,v)))return
   h.plan=r.draft.map(v=>v.slice());h.theme=r.tint
   r.page='home';resetFeet75(r,h);return keep(L('Decoração guardada','Layout saved'))
  }
  if(a==='reset')r.draft=layout75()
  else if(a==='prev'||a==='next')r.item=(j+(a==='prev'?5:1))%6
  else if(/^tone[012]$/.test(a))r.tint=Number(a.slice(-1))
  else if(['left','right','up','down','rotate'].includes(a)){
   // Permit crossing other furniture while editing. Only valid plans can be saved.
   p[0]=clamp(p[0]+Number(a==='right')-Number(a==='left'),-11,11)
   p[1]=clamp(p[1]+Number(a==='down')-Number(a==='up'),-5,6)
   if(a==='rotate')p[2]=(p[2]+1)%4
  }else return
  return show('arcade')
 }
 if(r.page==='social'){
  if(/^call([0-9]|1[0-9]|2[0-3])$/.test(a)){
   const id=Number(a.slice(4))
   if(!(g.friends75&(1<<id))||h.guest>=0||g.flats75[1-i].guest===id)return
   h.guest=id;h.shared=false;r.arrival=0
  }else if(a==='bye'&&h.guest>=0){h.guest=-1;h.shared=false}
  else if(a==='share'&&h.guest>=0&&!h.shared){
   if(!h.stock)return note(L('Abastece primeiro a geleira.','Stock the fridge first.'))
   h.stock--;h.shared=true;g.energy=100;tired=false;g.food=Math.min(100,g.food+35)
   return keep(streetNames18[h.guest]+L(' agradeceu a merenda.',' enjoyed the snack.'))
  }else return
  return keep()
 }
 if(r.page!=='life')return
 if(a==='lit')h.light=!h.light
 else if(a==='fan')h.fan=!h.fan
 else if(a==='stock'&&h.stock<6){
  if(!charge(10))return
  h.stock++
 }else if(a==='put'&&g.meals&&h.stock<6){g.meals--;h.stock++}
 else if(a==='take'&&g.meals<20&&h.stock){h.stock--;g.meals++}
 else if(a==='cook'){
  if(!h.stock)return note(L('A geleira está vazia.','The fridge is empty.'))
  if(g.energy>=100&&g.food>=100&&g.hp>=100)return note(L('Já estás bem.','You are already full.'))
  h.stock--;g.food=Math.min(100,g.food+60);g.energy=100;g.hp=Math.min(100,g.hp+10);tired=false;r.steam=5
 }else if(a==='sleep'){
  if(g.food<=8)return note(L('Come antes de dormir.','Eat before sleeping.'))
  g.dayMinute=360;g.food-=8;g.energy=100;g.hp=Math.min(100,g.hp+15);tired=false;setDistrictLight()
  return keep(L('Acordaste às 06h00.','You woke up at 06:00.'))
 }else return
 keep()
}
function key75(e){
 const r=streetRoom,k=e.code,arrows={ArrowLeft:'left',ArrowRight:'right',ArrowDown:'down',ArrowUp:'up',KeyR:'rotate'}
 if(k==='Escape'){e.preventDefault();if(!e.repeat)act75(r.ask||r.page!=='home'?'back':'leave');return}
 if(r.page==='edit'&&arrows[k]){e.preventDefault();return act75(arrows[k])}
 if(r.page==='walk'){
  if(k==='KeyE'){e.preventDefault();if(!e.repeat)act75('back')}
  else if(['KeyW','KeyA','KeyS','KeyD'].includes(k)||k.startsWith('Arrow')){e.preventDefault();keys.add(k)}
 }
}

function hud75(){
 const i=shopId-17,r=streetRoom,g=game,h=g.flats75[i],b=addresses75()[i],active=access75(h)
 const key75=(a,label,c='')=>btn('flat-'+a,label,c)
 const pair=(...x)=>'<div class="pair75">'+x.join('')+'</div>'
 const back=key75('back',L('Voltar','Back')),exit=key75('leave',L('Sair','Exit'))
 const walk=key75('walk',L('Explorar','Explore'),'prime')
 if(r.page==='walk')return '<div class="top60"><strong>'+b.city+'</strong>'+key75('back',L('E · Casa','E · Home'),'gold')+exit+'</div>'+interiorStick47()
 const edit=r.page==='edit',page=r.page
 const title=page==='life'?L('Vida em casa','Home life'):page==='social'?L('Visitas','Guests'):edit?L('Decorar','Decorate'):b.name
 let body=''
 if(edit){
  const j=r.item,valid=r.draft.every((p,k)=>place75(r.draft,k,p))
  const item=[L('Sofá','Sofa'),L('Mesa','Table'),L('Cama','Bed'),L('Poltrona','Chair'),L('Planta','Plant'),L('Candeeiro','Lamp')][j]
  body=pair(key75('prev','‹'),'<b>'+item+'</b>',key75('next','›'))+
  '<div class="move75">'+key75('rotate',L('Rodar','Turn'))+key75('up','↑')+key75('reset',L('Repor','Reset'))+key75('left','←')+key75('down','↓')+key75('right','→')+'</div>'+
  pair(...[L('Maré','Tide'),L('Barro','Clay'),L('Índigo','Indigo')].map((n,k)=>key75('tone'+k,n,r.tint===k?'prime':'')))+
  '<p class="'+(valid?'':'bad75')+'">'+(valid?L('Move com as setas. R para rodar.','Arrow keys to move. R to turn.'):L('Deixa espaço entre as peças e as paredes.','Leave space between items and walls.'))+'</p>'+
  pair(back,valid?key75('apply',L('Guardar','Save'),'prime'):'')
 }else if(page==='life'){
  body=houseStatus()+'<p>'+L('Geleira','Fridge')+' <b>'+h.stock+'/6</b> · '+L('Refeições na mochila','Meals in bag')+' <b>'+g.meals+'</b></p>'+
  pair(h.stock<6?key75('stock',L('Abastecer · 10 MT','Restock · 10 MT')):'',key75('cook',L('Cozinhar','Cook'),'prime'))+
  (g.meals&&h.stock<6||h.stock&&g.meals<20?pair(g.meals&&h.stock<6?key75('put',L('Guardar refeição','Store meal')):'',h.stock&&g.meals<20?key75('take',L('Levar refeição','Take meal')):''):'')+
  pair(key75('lit',h.light?L('Apagar luz','Lights off'):L('Acender luz','Lights on')),key75('fan',h.fan?L('Parar ventoinha','Stop fan'):L('Ligar ventoinha','Start fan')))+
  pair(key75('sleep',L('Dormir até às 06h00','Sleep until 06:00')))+pair(back,walk)
 }else if(page==='social'){
  if(h.guest>=0)body='<h3>'+streetNames18[h.guest]+'</h3><p>'+ (h.shared?L('Obrigado pela merenda. Que vista bonita!','Thanks for the snack. What a view!'):L('Partilha uma refeição da geleira.','Share a meal from the fridge.'))+'</p>'+
   pair(!h.shared?key75('share',L('Partilhar','Share'),'prime'):'',key75('bye',L('Despedir-se','Say goodbye')))
  else{
   const ids=streetNames18.map((_,k)=>k).filter(k=>(g.friends75&(1<<k))&&g.flats75[1-i].guest!==k)
   body='<p>'+(ids.length?L('Escolhe quem queres convidar.','Choose whom to invite.'):L('Cumprimenta um morador na rua. Depois volta aqui para o convidar.','Greet a resident on the street, then return to invite them.'))+'</p><div class="list75">'+ids.map(k=>key75('call'+k,streetNames18[k])).join('')+'</div>'
  }
  body+=pair(back,walk)
 }else if(r.ask){
  const rent=r.ask==='rent'
  body='<p>'+ (rent?L('Arrendar por 10 minutos de exploração no exterior? Sem renovação automática.','Rent for 10 minutes of outdoor exploration? No automatic renewal.'):L('Comprar em definitivo com o saldo do jogo? A renda já paga não é deduzida.','Buy permanently with game funds? Rent paid is not deducted.'))+'</p>'+
  pair(key75('back',L('Cancelar','Cancel')),key75('yes',L('Confirmar','Confirm')+' · '+(rent?b.rent:b.price)+' MT','prime'))
 }else{
  body='<div class="state75">'+remaining75(h)+'</div>'+(active?
   pair(walk,key75('edit',L('Decorar','Decorate')))+pair(key75('life',L('Vida em casa','Home life')),key75('social',L('Visitas','Guests'))):
   '<p>'+L('Casa mobilada · A renda cobre 10 minutos de exploração no exterior.','Furnished home · Rent covers 10 minutes of outdoor exploration.')+'</p>'+
   pair(key75('rent',L('Arrendar','Rent')+' · '+b.rent+' MT','prime')))+
   (!h.owned?pair(key75('buy',L('Comprar','Buy')+' · '+b.price+' MT')):'')+pair(exit)
 }
 return '<div class="flat75 '+(i?'beira75 ':'')+(edit?'edit75':'')+'">'+
  (page==='home'?pair(key75('view0','Maputo',i?'':'prime'),key75('view1','Beira',i?'prime':'')):'')+
  '<div class="sub75"><span>'+b.city+'</span><b>'+money()+'</b></div><h2>'+title+'</h2>'+body+'</div>'
}


// All geometry below belongs to this interior, never to the street scene.
function enterFlat75(i){
 // An expired lease must not keep a friend unavailable at the other house.
 for(const flat of game.flats75){
  if(!access75(flat)){flat.guest=-1;flat.shared=false}
 }
 const {root,cam}=smallStage(i?0xffb187:0xffde9f)
 const r=streetRoom={root,cam,seek:-1,tags:[],page:'home',ask:'',steam:0,arrival:5,visitor:null,clock:0,items:[],tints:[]}
 const h=game.flats75[i],ink=0x142f3b,oak=0x8b4329,cedar=0x562b26,lightwood=0xe1934c,cream=0xffe1ad,leaf=0x287a4f
 const paint=i?0xc65534:0x046468,accent=i?0xf49344:0x05938a,ivory=0xfff4d6
 function oval(parent,x,y,z,w,h,d,c,glow=false){
  const m=new T.Mesh(new T.SphereGeometry(1,16,10),glow?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c}))
  m.scale.set(w,h,d);m.position.set(x,y,z);parent.add(m);return m
 }
 function pot(x,y,z,size){
  b(x,y+.21*size,z,.48*size,.42*size,.48*size,0xca5932)
  b(x,y+.38*size,z,.57*size,.083*size,.57*size,cream)
  for(let k=0;k<11;k++){
   const angle=k*2.4,tx=sin(angle),tz=cos(angle),spread=.11+.05*(k%5),height=1.28-.13*(k%5)
   b(x+tx*size*spread,y+size*(.32+height*.45),z+tz*spread*size,.218*size,height*size,.089*size,[0x155738,leaf,0x78a337][k%3],angle,0,spread*2.27)
  }
 }
 const brass=0xffaf39
 root.children[1].position.set(-4,6,2);root.children[1].intensity=1.36
 // Timber floor, reflected window colour, and geometric woven carpet.
 for(let z=-4;z<=6;z++)for(let j=-9;j<=9;j++)
  b(j*.72,-.087,z,.715,.154,.99,[0xba693a,0xc97b45,0xdb9050,0xd58a4b][(j+z*3+32)%4])
 b(0,.005,-.48,6.5,.018,4.75,ivory)
 b(0,.019,-.48,6.32,.015,4.57,paint)
 for(const side of [-1,1]){
  for(let j=-8;j<=8;j++){
   b(j*.366,.034,-.48+side*1.94,.238,.015,.238,j%2?ivory:brass,.785)
   b(j*.366,.045,-.48+side*1.94,.104,.01,.104,paint,.785)
  }
  for(let k=-18;k<=18;k++)b(k*.172,.01,-.48+side*2.44,.058,.03,.19,cream)
 }
 for(let x=-2;x<=2;x++)for(let z=-1;z<=1;z++){
  const cx=x*1.12,cz=-.48+1.07*z
  b(cx,.032,cz,.699,.016,.699,accent,.785)
  b(cx,.044,cz,.538,.012,.538,(x+z)%2?0xf47c45:ivory,.785)
  b(cx,.054,cz,.355,.011,.355,paint,.785);b(cx,.063,cz,.14,.008,.14,brass,.785)
 }
 for(const s of [-1,1]){
  b(6.4*s,2.76,.5,.26,5.64,10.1,i?0xffc488:0xffdfad)
  b(6.23*s,.51,.5,.15,1,10,paint)
  b(s*4.73,2.76,-4.19,3.6,5.61,.22,i?0x943c2d:0x094448)
  for(let k=0;k<16;k++)b(s*(3.13+.207*k),2.76,-4.04,.08,5.6,.096,i?0x9c4830:0x0a5551)
  b(s*2.94,2.72,-3.98,.16,5.42,.23,cedar)
  b(s*2.8,2.84,-3.83,.11,4.85,.12,cream)
  for(let k=0;k<5;k++){
   const x=s*(2.6+k*.145)
   b(x,2.68,-3.6+(k%2)*.09,.15,4.68,.2,k%2?0xdc702f:0xffab43)
   b(x,1.69,-3.437,.158,.14,.085,brass)
  }
  b(s*6.21,2.67,.24,.11,2.63,2.32,cedar)
  b(s*6.13,2.67,.24,.1,2.47,2.16,cream)
  b(s*6.065,2.67,.24,.06,2.16,1.88,paint)
  for(let k=-2;k<=2;k++)b(s*6.014,2.67+.29*k,.24,.061,.173,1.53-.38*Math.abs(k),k%2?brass:ivory,0,0,.32)
 }
 b(0,.46,-4.13,6.06,.93,.23,paint);b(0,.965,-3.97,6.18,.12,.52,oak)
 b(0,5.15,-4.15,6.4,.72,.28,cedar)
 for(let j=-2;j<=2;j++)b(0,5.35,j*2,13,.23,.19,oak)
 b(0,5.63,.7,13,.2,11,0xefa051)
 // The bay is built in depth behind the windows. Two different skylines.
 b(0,.49,-14,55,.13,20,0x2299a2)
 for(let j=0;j<72;j++)b(8*sin(j*5.87),.578,-5-(j*47%67)*.19,.3+.4*(j%4),.018,.073,j%4?0x84d9c5:0xffd580)
 b(0,.85,-17,37,.8,1,0x436e71)
 for(let k=-13;k<=13;k++){
  const tall=.7+(i?.55:1.91)*Math.abs(cos(k*12.08))
  b(k*1.1,.69+tall*.5,-16,.98,tall,.89,k%2?0x747979:0x52727d)
  for(let z=1;z<tall*2;z++)b(k*1.1,.59+z*.47,-15.52,.7,.09,.032,cream)
 }
 if(i){
  for(let j=0;j<7;j++)b(1.56,.83+.53*j,-9,1.05-.054*j,.55,.88,j%2?ivory:0xcd3722)
  b(1.56,4.32,-9,1.03,.17,1.07,ink);b(1.56,4.65,-9,.57,.55,.58,brass);b(1.56,4.97,-9,.89,.15,.92,cedar)
 }else{
  b(0,2.12,-9.6,20,.21,.48,0x763b31)
  for(const s of [-1,1])b(s*2.24,3.02,-9.65,.212,5.02,.45,0x93452f)
  for(let j=-24;j<=24;j++){
   const x=j*.24,v=Math.abs(Math.abs(x)-2.24),a=2.81+2.4*(1-Math.min(1,v/2.25))**2
   b(x,1.06+a/2,-9.57,.039,a-2.1,.043,cedar)
   b(x,a,-9.57,.268,.087,.07,0x8a4a38)
  }
 }
 oval(root,i?-2.35:1.14,4.09,-12,1.08,1.08,.5,0xfff1a6,true)
 // Kitchen at the left, reading nook and books at the right.
 for(let k=0;k<3;k++){
  const x=-5.12+k*.61
  b(x,.584,-3.57,.599,1.17,.912,accent);b(x,.968,-3.09,.32,.067,.065,brass)
 }
 b(-4.49,1.197,-3.55,2,.12,1.04,cream)
 b(-4.82,1.299,-3.51,1.12,.05,.8,ink)
 b(-4.85,1.493,-3.49,.64,.34,.59,0xd74b23);b(-4.85,1.688,-3.49,.7,.061,.63,ivory)
 b(-4.85,1.78,-3.49,.16,.09,.16,ink)
 b(-5.76,1.19,-3.56,.93,2.39,1.17,ivory);b(-5.76,1.66,-2.96,.935,.043,.045,cedar)
 b(-5.46,1.29,-2.92,.066,.48,.079,oak);b(-5.46,1.98,-2.92,.066,.39,.079,oak)
 pot(-3.92,1.26,-3.56,.47)
 for(let k=0;k<3;k++){
  const y=1.54+k*.86
  b(4.67,y,-3.69,2.94,.096,.65,lightwood)
  for(let j=0;j<9;j++){
   const x=3.45+j*.171,hh=.427+.21*Math.abs(sin(k*3+j))
   b(x,y+.05+hh*.5,-3.72,.156,hh,.344,[0x0e9086,0xff902b,0xcc4024,ivory][(k+j)%4])
   b(x,y+.166,-3.539,.159,.05,.04,brass)
  }
  pot(5.56,y+.061,-3.71,.51)
 }
 b(4.64,.65,-3.66,2.95,1.29,.88,oak)
 for(let j=0;j<12;j++)b(3.37+j*.229,.69,-3.19,.147,1.09,.05,lightwood)
 b(-4.57,2.74,-3.67,2.08,.096,.65,lightwood)
 for(let j=0;j<6;j++){
  b(-5.37+j*.309,3,-3.68,.221,.46,.26,j%2?cream:accent)
  b(-5.37+j*.309,3.26,-3.68,.233,.068,.27,brass)
 }
 for(const s of [-1,1]){
  const x=s*3.52;b(x,4.71,-1.81,.046,1.39,.046,ink)
  for(let k=0;k<5;k++)b(x,4.32-.09*k,-1.81,.39+.143*k,.093,.38+.143*k,k%2?lightwood:brass)
  b(x,3.86,-1.81,.78,.092,.77,ivory)
 }
 flush(root,mat,false)
 r.blades=group(root,0,4.61,-.35)
 for(let k=0;k<4;k++){
  const a=k*pi/2
  b(sin(a)*.89,0,cos(a)*.89,.28,.066,1.58,cedar,a)
 }
 b(0,.35,0,.079,.73,.079,ink);b(0,0,0,.43,.24,.43,brass)
 flush(r.blades,mat,false)
 r.puffs=[]
 for(let j=0;j<4;j++)r.puffs.push(oval(root,-4.8,2,-3.45,.08,.16,.08,ivory,true))
 for(let j=0;j<6;j++){
  const item=group(root);r.items.push(item)
  if(j===0||j===3){
   const w=j?1.16:2.95
   b(0,.192,0,w,.27,1.12,cedar)
   b(0,.44,0,w,.32,1.13,0x067573)
   b(0,.835,-.486,w,.85,.25,0x067573)
   for(const s of [-1,1]){
    b(s*(w*.5-.106),.619,0,.25,.59,1.13,0x067573)
    if(!j){
     b(s*.88,.864,-.16,.555,.552,.234,s===1?0xff9927:ivory,0,s*.168,-.19)
     b(s*.88,.867,-.031,.247,.247,.08,paint,0,.785)
     b(s*.88,.869,.017,.113,.113,.052,brass,0,.785)
    }
   }
  }else if(j===1){
   b(0,.591,0,1.98,.135,1.01,lightwood)
   for(const s of [-1,1])b(s*.75,.304,0,.113,.59,.83,cedar)
   b(-.29,.69,0,.852,.071,.525,oak)
   for(let a=0;a<3;a++)b(-.54+.25*a,.816,.05,.151,.205,.159,a===0?brass:ivory)
   pot(.627,.66,0,.354)
  }else if(j===2){
   b(0,.239,0,2.16,.45,3,oak);b(0,.534,0,2.13,.286,2.95,ivory)
   b(0,.814,-1.46,2.17,1.42,.164,cedar)
   b(0,.69,.41,2.18,.138,2.12,0x067573)
   for(let s of [-1,1])b(.502*s,.746,-.936,.865,.185,.589,ivory)
   for(let n=-4;n<=4;n++){
    b(.229*n,.781,.984,.154,.037,.154,n%2?brass:ivory,.785)
    b(.229*n,.776,1.267,.204,.015,.063,cream)
   }
  }else if(j===4)pot(0,0,0,1.46)
  else{
   b(0,.066,0,.565,.124,.57,cedar);b(0,1.136,0,.063,2.21,.063,brass)
   b(0,2.07,0,.75,.56,.75,cream);b(0,1.79,0,.768,.057,.758,brass)
   r.bulb=oval(item,0,1.76,0,.213,.14,.21,0xffdc74,true)
  }
  const indices=[]
  batch.forEach((v,k)=>{if(v[6]===0x067573)indices.push(k)})
  const mesh=soften38(item)
  if(indices.length)r.tints.push([mesh,indices])
  const [w,d]=dims75(j,0)
  contactPatch38(item,w*3.02,d*3.26).position.y=.083
 }
 r.marker=new T.Mesh(new T.BoxGeometry(1,.04,1),new T.MeshBasicMaterial({color:brass,transparent:true,opacity:.69}))
 root.add(r.marker)
 r.owner=avatar(game);root.add(r.owner.root,r.owner.shade);r.owner.shade.visible=false
 if(quality){
  r.owner.body.traverse(o=>{if(o.isMesh)o.visible=false})
  r.owner.skin50=figure50(r.owner);r.owner.body.userData.styled50=true
 }
 r.owner.contact=contactPatch38(root,1.22,.78)
 resetFeet75(r,h)
 show('arcade')
}

function resetFeet75(r,h){
 shopX=.05;shopZ=4.21;shopWalk=0;r.owner.root.rotation.y=pi
}
function frameFlat75(dt){
 const r=streetRoom,cam=r.cam,i=shopId-17,h=game.flats75[i],edit=r.page==='edit',walk=r.page==='walk'
 const plan=edit?r.draft:h.plan,tint=edit?r.tint:h.theme,aspect=camera.aspect,portrait=aspect<1.16
 r.clock+=dt;r.steam=Math.max(0,r.steam-dt)
 if(h.fan)r.blades.rotation.y+=dt*4
 r.blades.visible=!edit
 r.bulb.visible=h.light;r.root.children[0].intensity=h.light?1.72:.79
 r.puffs.forEach((p,k)=>{
  p.visible=r.steam>0
  const t=(r.clock*.66+k/4)%1
  p.position.set(-4.85+.124*sin(t*8+k),1.84+.81*t,-3.47)
  p.scale.setScalar(.125*(1-t))
 })
 if(r.lastTint!==tint){
  r.lastTint=tint
  for(const [mesh,ids] of r.tints){
   for(const k of ids)mesh.setColorAt(k,color.set([0x067573,0xc34a25,0x314391][tint]))
   mesh.instanceColor.needsUpdate=true
  }
 }
 for(let j=0;j<6;j++){
  const [x,z,t]=plan[j],p=r.items[j]
  p.position.set(x*.5,edit&&j===r.item?.12:0,z*.5);p.rotation.y=t*pi*.5
 }
 r.marker.visible=edit
 if(edit){
  const [x,z,t]=plan[r.item],[w,d]=dims75(r.item,t)
  r.marker.scale.set(w*2+.26,1,d*2+.26);r.marker.position.set(x*.5,.127,z*.5)
  r.marker.material.color.set(place75(plan,r.item,plan[r.item])?0xffd655:0xff3333)
 }
 const p=r.owner
 p.root.visible=p.contact.visible=walk
 if(walk){
  const [v,u]=roomInput47(),x=shopX,z=shopZ
  const free=(a,b)=>Math.abs(a)<5.89&&b> -2.76&&b<4.77&&plan.every(([cx,cz,t],j)=>{
   const [w,d]=dims75(j,t)
   return Math.abs(a-.5*cx)>w+.235||Math.abs(b-.5*cz)>d+.235
  })&&(h.guest<0||Math.hypot(a+1.73,b-3.84)>.71)
  if(free(x+u*dt*3.7,z))shopX=x+u*dt*3.7
  if(free(shopX,z-v*dt*3.7))shopZ=z-v*dt*3.7
  const dist=shopStride47(x,z)
  p.root.position.set(shopX,0,shopZ);p.contact.position.set(shopX,.091,shopZ)
  if(dist>.0001)p.root.rotation.y=faceSmooth(p.root.rotation.y,Math.atan2(shopX-x,shopZ-z),-Math.expm1(-12*dt))
  p.pose(shopWalk,dt?Math.min(1,dist/(3.7*dt)):0,0,0,r.clock)
  if(p.skin50)gesture56(p,false)
 }
 const guest=access75(h)&&h.guest>=0&&!edit
 if(guest&&r.visitor?.id70!==h.guest){
  if(r.visitor){
   const q=r.visitor
   q.root.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.isSkinnedMesh){o.skeleton.dispose();o.geometry.dispose()}})
   q.root.removeFromParent();q.shade.removeFromParent();q.contact.removeFromParent();q.contact.geometry.dispose()
  }
  const look=(h.guest-game.area*5+120)%24
  r.visitor=buyer70(r,h.guest,(look+2)%4,look)
 }
 if(r.visitor)r.visitor.root.visible=r.visitor.contact.visible=guest
 if(guest){
  const q=r.visitor,t=r.arrival=Math.min(3,r.arrival+dt),x=-1.73,z=3.84+Math.max(0,1.77-t)*1.47
  q.root.position.set(x,0,z);q.contact.position.set(x,.089,z)
  const target=walk?Math.atan2(shopX-x,shopZ-z):.37
  q.root.rotation.y=faceSmooth(pi,target,clamp((t-1.59)*1.53,0,1))
  q.pose(t*7.65,t<1.77?1:0,0,0,r.clock,7,h.shared)
  if(t>1.77){q.arms[1].rotation.z=.75;q.arms[1].rotation.x=-1.08;q.elbows[1].rotation.x=-1.47+.25*sin(5*r.clock)}
  if(q.skin50)gesture56(q,false)
 }
 cam.clearViewOffset();cam.aspect=aspect;cam.fov=54;cam.near=.05
 if(edit){
  const alt=Math.max(12.6,portrait?14.7/aspect:20/aspect)
  cam.position.set(0,alt,.45);cam.lookAt(0,0,.43);cam.near=alt-3.61
 }else if(walk){
  cam.position.set(shopX*.69,3.91,Math.max(6.2,5.84+shopZ*.708)+(portrait?2.45:0))
  cam.lookAt(shopX*.71,1.42,shopZ-3.74)
 }else{
  cam.position.set(1.06,3.25,portrait?Math.max(9.2,7.34/aspect):Math.max(7.25,13.4/aspect))
  cam.lookAt(0,1.86,-.85)
 }
 if(!walk)cam.setViewOffset(aspect,1,portrait?0:.165*aspect,portrait?(edit?.248:.211):0,aspect,1)
 cam.updateProjectionMatrix()
 renderer.render(r.root,cam)
}

// A local hire expires when crossing a region boundary. Private vehicles can be recalled from the garage.
let fleetArea=-1,carChoice=0
const hireFees=[0,0,24,45],roadside=[null,bicycle.clone(),scooter.clone(),auto.clone()]
for(const o of roadside.slice(1)){scene.add(o);o.visible=false}
function hired(i){return game.rental===i&&game.leaseArea===game.area}
function dismount(){
 if(!riding)return
 const g=game,id=motor||1
 // Search both doors, then the rear and front. Never drop a rider in traffic.
 let exit=null
 const c=cos(g.yaw),s=sin(g.yaw)
 for(const [u,v] of [[1.3,0],[-1.3,0],[1.2,.8],[-1.2,.8],[1.2,-.8],[-1.2,-.8],[0,-1.98],[0,1.98]]){
  const x=g.x+u*c+v*s,z=g.z+u*s-v*c
  if(!free(x,z)||seaAt(g.area,x,z)||traffic.some(t=>t.model.visible&&Math.hypot(x-t.x,z-t.z)<1.95))continue
  if([.25,.5,.75].some(f=>!free(g.x+(x-g.x)*f,g.z+(z-g.z)*f)))continue
  exit=[x,z];break
 }
 if(!exit)return note(L('Não há espaço para sair. Desloca o veículo.','No room to exit. Move the vehicle.'))
 g.parked=g.parked.filter(p=>p[0]!==id);g.parked.push([id,g.area,g.x,g.z,g.yaw])
 park();fleetArea=-1;g.x=exit[0];g.z=exit[1]
 noiseHit(.18,.07,500)
}
function layoutFleet(){
 const g=game,[tx,tz]=locations()[5],spots=[]
 fleetArea=g.area
 for(const i of [3,2,1]){
  const obj=roadside[i],p=g.parked.find(p=>p[0]===i&&p[1]===g.area)
  obj.visible=false
  function place(x,z,yaw){
   if(!clearRide(x,z,yaw,i)||spots.some(q=>Math.hypot(x-q[0],z-q[1])<2.23))return false
   obj.position.set(x,0,z);obj.rotation.y=pi-yaw;obj.visible=true;spots.push([x,z]);return true
  }
  if(p&&place(...p.slice(2)))continue
  outer:for(let d=0;d<14;d++)for(const side of [-3.4,3.4,6,-6,8.6,-8.6]){
   const inlandBay=g.area===1
   if(place(tx+(inlandBay?-7-d:side),tz+(inlandBay?side:-(g.area===0?9:3)-d),inlandBay?-pi/2:0))break outer
  }
 }
 if(corners40.some(q=>spots.some(([x,z])=>Math.hypot(q.x-x,q.z-z)<1.85)))placeCorners40(g.area)
}
function nearestRide(){
 let best=2.85,found=0
 for(const [i,obj] of roadside.entries())if(obj?.visible){
  const d=Math.hypot(obj.position.x-game.x,obj.position.z-game.z)
  if(d<best){found=i;best=d}
 }
 return found
}
function fleetPage(n){
 if(n!=='roadside')return ''
 const i=carChoice
 return panel(vehicleName(i)+' · '+money(),'<p class="mini">'+L('F para sair. A renda termina quando sais da zona ou alugas outro veículo.','F to get out. A rental ends when leaving the area or hiring another vehicle.')+'</p>'+
 (owns(i)||hired(i)?btn('car-drive',L('Entrar','Get in'),'gold full'):btn('car-rent',L('Alugar','Hire')+' · '+hireFees[i]+' MT','gold full')+btn('car-buy',L('Comprar','Buy')+' · '+price[i]+' MT','full'))+closeCard())
}
function fleetAct(a){
 if(a==='local'){
  if(riding)return rideSelect(0)
  carChoice=nearestRide()
  if(!carChoice)return note(L('Procura os veículos junto ao terminal.','Look for vehicles near departures.'))
  return show('roadside')
 }
 const g=game,i=carChoice
 const direct=mode==='play'&&a==='drive'&&!riding&&!building&&!swimming()
 if((mode!=='roadside'&&!direct)||!i||i!==nearestRide())return
 if(a==='drive'&&!owns(i)&&!hired(i))return
 const {position:p,rotation:r}=roadside[i],y=pi-r.y
 if(!clearRide(p.x,p.z,y,i))return
 if(a==='rent'&&!owns(i)&&!hired(i)){if(!charge(hireFees[i]))return;g.rental=i;g.leaseArea=g.area}
 if(!owns(i)&&!hired(i)&&g.coins<price[i])return note(L('Saldo insuficiente.','Not enough money.'))
 g.x=p.x;g.z=p.z;g.yaw=y;rideSelect(i)
}
const cockpit=group(camera),steering=group(cockpit,0,-.175,-.344)
b(0,-.26,-.51,1.74,.18,.21,0x1a3439)
b(0,-.23,-.715,1.85,.14,.16,gold)
for(const j of [-1,1])b(.47*j,.02,-.55,.037,.9,.06,0x163238,0,-.17*j)
flush(cockpit,mat,false)
for(let i=0;i<12;i++)b(.118*cos(i*pi/6),.118*sin(i*pi/6),0,.023,.072,.023,0x362823,0,i*pi/6)
b(0,0,0,.211,.029,.025,0x473332);b(0,0,.012,.06,.046,.022,gold)
flush(steering,mat,false);cockpit.visible=false
function fleetTick(dt){
 cockpit.visible=motor===3&&game.first
 steering.rotation.z=-turnInput*.7
 const g=game
 if(fleetArea!==g.area)layoutFleet()
 if(riding)roadside[motor||1].visible=false
 if(!motor)return
 const speed=Math.abs(throttle)
 g.fuel=Math.max(0,g.fuel-speed*dt*(motor===3?.048:.028))
 g.condition=Math.max(0,g.condition-speed*dt*.012)
 const s=by('speedo')
 if(s)s.textContent+=' · '+(g.fuel&&g.condition?L('Comb. ','Fuel ')+Math.ceil(g.fuel)+'% · '+L('Motor ','Engine ')+Math.ceil(g.condition)+'%':L('F → O · Oficina / combustível','F → O · Service / fuel'))
}

// Two low-poly roaming species. Danger requires close contact and stops at the shoreline.
let hazardArea=-1,animalTime=0,animalStrike=0
function wildModel(sea){
 const o=group(),hide=sea?0x537d8b:0x826242
 b(0,0,0,.86,.74,1.64,hide);b(0,-.22,.2,.73,.38,1.91,sea?0xcbdad1:0x6c4b35)
 b(0,.02,.95,.64,.55,.65,hide);b(0,-.04,1.36,.49,.27,.36,sea?0x70949a:dark)
 for(const j of [-1,1]){
  b(j*.316,.12,1.12,.085,.09,.09,0x131e27)
  if(sea)b(j*.58,-.07,.16,.78,.11,.46,hide,j*.42)
  else {b(j*.25,.34,.92,.18,.38,.25,dark,0,-j*.34);b(j*.229,-.06,1.47,.09,.21,.09,creamWild)}
 }
 if(sea){b(0,.51,-.16,.12,.6,.55,hide,0,0,-.41);b(0,0,-1,.53,.47,.64,hide)}
 flush(o,mat,false)
 const tail=group(o,0,0,sea?-1.29:-.82)
 b(0,0,-.26,.25,.24,.59,hide)
 if(sea)for(const j of [-1,1])b(0,j*.22,-.56,.13,.64,.23,hide,0,0,-j*.52)
 flush(tail,mat,false)
 const legs=[]
 if(!sea)for(const j of [-1,1])for(const a of [-1,1]){
  const leg=group(o,.29*j,-.19,.54*a);b(0,-.25,0,.18,.52,.22,dark);flush(leg,mat,false);legs.push(leg)
 }
 o.visible=false;return {o,tail,legs}
}
const creamWild=0xffebbf,shark=wildModel(true),bushPig=wildModel(false)
function wildTick(dt){
 const g=game,a=g.area,sea=[0,2,5,6,17,18,19].includes(a),jungle=[3,7,10,11].includes(a)
 shark.o.visible=bushPig.o.visible=false
 if(!sea&&!jungle)return ''
 const {o,tail,legs}=sea?shark:bushPig
 const [x,z]=sea?(a===0?[8,24]:a===2?[70,17]:[5,70]):[centre(a)[0]+7,centre(a)[1]+5]
 if(hazardArea!==a){hazardArea=a;animalStrike=0;animalTime=.2}
 animalTime+=dt;animalStrike-=dt
 const t=animalTime*(sea?.49:.41),xx=x+cos(t)*(sea?2.4:1.8),zz=z+sin(t)*1.32
 o.position.set(xx,sea?(submerged?-3.66:-.82)+.17*sin(t*4):.72,zz)
 o.rotation.y=Math.atan2(-sin(t)*(sea?2.4:1.8),cos(t)*1.32);o.visible=true
 tail.rotation.y=sin(7*t)*.5
 legs.forEach((l,i)=>l.rotation.x=.39*sin(t*10+(i===1||i===2?pi:0)))
 const d=Math.hypot(g.x-xx,g.z-zz)
 if(peace44||riding||sea&&!swimming()||d>4.1)return ''
 if(d<1.48&&animalStrike<=0){
  animalStrike=2.25;hurtPlayer(sea?26:17,sea?L('Um tubarão apanhou-te.','A shark caught you.'):L('Foste atingido por um porco-bravo.','A bushpig knocked you down.'))
 }
 return sea?L('Tubarão · Afasta-te da barbatana','Shark · Swim away from the fin'):L('Porco-bravo · Mantém a distância','Bushpig · Keep your distance')
}
function smallStage(bg){
 const root=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.04,90)
 root.background=new T.Color(bg)
 root.add(new T.HemisphereLight(0xfff1cf,0xffbfa0,1.94))
 const keyLight=new T.DirectionalLight(0xffe2af,2.1)
 keyLight.position.set(-6,10,4);root.add(keyLight)
 return {root,cam}
}
let fishSet=null,castAge=0,reeling=0,landed=false
function startCast(){
 if(!fishSet){
  const {root,cam}=smallStage(0xffbe88)
  b(0,-.2,0,80,.4,68,0x16858f)
  for(let n=0;n<110;n++)b(sin(n*31)*11,.018,-3+cos(n*3.46)*11,.3+n%4*.31,.03,.058,n%3?0x3eb9b4:0xfac891)
  for(let n=0;n<10;n++)b(0,.19,3.05+n*.39,7,.45,.368,n%2?0xad6533:0xc87c46)
  for(let j of [-1,1])b(j*2.92,.54,3.27,.33,1.5,.33,wood)
  for(let i=0;i<15;i++)b(-22+i*3,0,-19,4,2+4*Math.abs(cos(i*.75)),6,0x44886f)
  b(-6,5,-18,2.35,2.35,.4,0xfff49c)
  flush(root)
  const rod=group(root,1.33,.91,3.91)
  for(let j=0;j<9;j++)b(0,.21+j*.392,0,.116-j*.009,.4,.116-j*.009,j<2?wood:j%2?0x28343f:gold)
  b(0,.37,0,.33,.29,.22,ironFish);flush(rod)
  const bob=group(root);b(0,.08,0,.22,.23,.22,white);b(0,.24,0,.22,.12,.22,red);b(0,.42,0,.046,.3,.046,red)
  b(0,-.17,0,.028,.36,.028,ironFish);b(.048,-.35,0,.12,.03,.03,ironFish);b(.104,-.312,0,.027,.1,.027,ironFish);flush(bob)
  const cord=group(root);b(0,0,0,.019,1,.019,white);flush(cord)
  const fish=group(root)
  b(0,0,0,.97,.45,.34,0xef873c);b(.04,-.17,0,.84,.19,.34,creamWild)
  b(0,.24,0,.39,.18,.12,red);b(.35,.05,.18,.08,.08,.04,ironFish)
  b(-.61,0,0,.35,.39,.12,gold,0,.73);flush(fish)
  const ripples=new T.Mesh(new T.RingGeometry(.88,1,20),new T.MeshBasicMaterial({color:0x94ebdc,side:T.DoubleSide}))
  ripples.rotation.x=-pi/2;root.add(ripples)
  fishSet={root,cam,bob,rod,cord,fish,ripples}
 }
 by('note').className='';castAge=reeling=0;landed=false;cast=-pi/2;show('fishing')
}
const ironFish=0x293c48
function endCast(){reeling=0}
function reelFish(){
 if(mode!=='fishing'||reeling||castAge<.85)return
 reeling=.001;landed=Math.abs(sin(cast))<.26
 noiseHit(.26,.09,930);const e=by('reelMsg');if(e)e.textContent=landed?L('Apanhaste um peixe!','You caught one!'):L('Escapou…','It got away…')
}
function fishHud(){return '<div class="cup"><span>'+L('Pesca à linha','Handline fishing')+' · '+fishPrice60(game)+' MT</span>'+closeCard()+'</div><div class="reel"><b id="reelMsg">'+L('Puxa na faixa verde','Pull in the green zone')+'</b><div class="waterline"><i id="float"></i></div>'+btn('pull',key('E')+L('Puxar','Pull'),'gold')+'</div>'}
function castFrame(dt){
 const {root,cam,bob,rod,cord,fish,ripples}=fishSet
 castAge+=dt
 const u=clamp(castAge/.85,0,1),r=clamp(reeling/1.12,0,1)
 if(u===1&&!reeling)cast+=dt*2.8
 by('float').style.left=(50+49*sin(cast))+'%'
 rod.rotation.z=.25;rod.rotation.x=-.32-.8*u+.72*r
 const lineTop=rod.localToWorld(new T.Vector3(0,3.53,0))
 bob.position.set(.48*(1-u)+.14*cos(cast),.03+2.55*(1-u)+sin(pi*u)*1.37+.056*sin(2*cast)+r*2.44,2.76-4.7*u+4.01*r)
 const vector=lineTop.clone().sub(bob.position)
 cord.position.copy(lineTop).lerp(bob.position,.5);cord.scale.y=vector.length();cord.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),vector.normalize())
 fish.visible=landed&&r>.06;fish.position.copy(bob.position);fish.position.y-=.68;fish.rotation.z=1.21+.26*sin(reeling*19);fish.rotation.y=.43*cos(reeling*18)
 ripples.position.set(bob.position.x,.04,bob.position.z);ripples.scale.setScalar(.24+.88*((castAge*.97)%1));ripples.visible=u===1&&r<.22
 cam.aspect=camera.aspect;cam.position.set(.4,3.51,6.9+Math.max(0,1/cam.aspect-1)*1.87);cam.lookAt(0,.93,.1);cam.updateProjectionMatrix();renderer.render(root,cam)
 if(reeling&&(reeling+=dt)>1.65){
  if(landed){game.catchCount++;game.coins+=fishPrice60(game);game.bonus60+=fishPrice60(game)-60;chime(true)}
  keep('play',landed?L('Peixe vendido · +','Fish sold · +')+fishPrice60(game)+' MT':L('Escapou!','It got away!'))
 }
}

// Original voxel interpretations. Geometry is rebuilt only on changing districts.
const monuments=group()
let localSky=-1,ambientWait=3
function crest(x,y,z,s){
 b(x,y,z,.16*s,1.4*s,.15*s,wood);b(x,y+.18*s,z,.88*s,.15*s,.15*s,wood)
}
function archFace(x,y,z,w,h,c){
 b(x,y+h*.38,z,w,h*.76,.13,c)
 for(let j=0;j<5;j++)b(x,y+h*(.78+j*.05),z,w*Math.sqrt(1-((j+.5)/5)**2),h*.057,.13,c)
}
function heritageStage(){
 const a=mode==='create'?0:game.area
 if(localSky===a)return
 localSky=a
 monuments.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh)m.material.map?.dispose()})
 clearGroup(monuments)
 const ivory=0xfff1d1,stone=0xe8bb81,ink=0x264653,clay=0xa74631
 function sign(x,y,z,w,t){
  const c=document.createElement('canvas');c.width=512;c.height=76
  const p=c.getContext('2d');p.fillStyle='#0b5358';p.fillRect(0,0,512,76);p.fillStyle='#ffecbc';p.font='bold 48px Segoe UI';p.textAlign='center';p.fillText(t,256,56,486)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  const o=new T.Mesh(new T.PlaneGeometry(w,w*76/512),new T.MeshBasicMaterial({map}));o.position.set(x,y,z);monuments.add(o)
 }
 function hall(x,z,w,h,c,roof,n){
  b(x,h/2,z,w,h,5,c);b(x,.32,z,w+.09,.64,5.13,stone)
  for(let j=0;j<6;j++)b(x,h+.12+j*.24,z,w+.66-j*.36,.25,5.6-j*.85,roof)
  for(let j=0;j<n;j++){
   const u=x+(j+.5-n/2)*w/n
   b(u,1.55,z+2.52,w/n*.66,2.13,.1,ink);b(u,2.72,z+2.63,w/n*.74,.2,.32,ivory)
   for(let i=0;i<6;i++)b(u,.7+i*.33,z+2.62,w/n*.65,.073,.12,teal)
  }
 }
 if(a===0){
  // Baluarte on its stone spur, the vaulted gateway and a double arcade along the palace.
  b(-4.1,1.04,-54.8,9,4.6,8.3,stone)
  for(let i=0;i<4;i++)b(-4.1,3.4+i*.23,-54.5,7.6-i*.42,.25,7.8-i*.34,ivory)
  b(-4.1,6.56,-54.5,5.84,4.54,5.86,ivory)
  for(let j of [-1,1]){
   b(-4.1+j*2.64,6.55,-51.42,.5,4.76,.66,white)
   b(-4.1+j*2.64,9.02,-51.44,.68,.36,.76,stone)
   b(-4.1+j*2.64,9.56,-51.44,.33,.82,.33,ivory)
  }
  for(let i=0;i<11;i++)b(-4.1,8.9+i*.156,-54.5,6.1-i*.54,.17,6.21,i%2?ivory:white)
  archFace(-4.1,4.24,-51.41,2.18,3.41,stone);archFace(-4.1,4.24,-51.32,1.61,3.04,wood)
  crest(-4.1,10.94,-51.49,1.07);b(-4.1,8.42,-51.32,.56,.63,.13,ink)
  for(let j of [-1,1]){
   b(.86+j*1.35,1.67,-38.53,.36,3.34,.4,stone)
   for(let i=0;i<5;i++)b(.86+j*(1.23-i*.24),2.61+.74*Math.sqrt(i/4),-38.49,.39,.43,.46,ivory,0,j*.21)
  }
  sign(.86,4.09,-38.47,4.2,'SÃO SEBASTIÃO')
  const z=6.7
  for(let y of [0,3.08]){
   b(6.12,y+3.01,z,.94,.25,7.98,ivory)
   for(let j=-2;j<=2;j++){
    b(5.94,y+1.43,z+j*1.89,.37,2.84,.31,ivory)
    b(5.94,y+2.35,z+j*1.89,.48,.22,.62,stone)
    b(5.94,y+2.66,z+j*1.89,.43,.41,.97,ivory)
   }
  }
  for(let i=-12;i<=12;i++)b(5.76,3.51,z+i*.31,.14,.78,.11,white)
  b(5.76,3.92,z,.2,.17,7.81,ivory)
  sign(10,3.32,10.83,5.03,'PALÁCIO DE S. PAULO')
 }else if(a===4){
  const x=-49,z=-104
  b(-55,-.55,z,36,1,10,stone)
  // Twin belfries, inset nave, clock, stepped capitals.
  b(x,4.58,z,11.52,9.16,5.2,ivory)
  for(let j=-3;j<=3;j++)archFace(x+j*.93,3.4,z+2.64,.56,4.05-Math.abs(j)*.48,0x296673)
  for(let j of [-1,0,1])archFace(x+j*2.13,0,z+2.64,1.74,2.91,wood)
  for(let i=0;i<9;i++)b(x,9.19+i*.21,z,8.1-i*.88,.24,5.31,white)
  crest(x,11.51,z+2.3,1.34)
  for(let j of [-1,1]){
   const u=x+j*4.78
   b(u,5.56,z+1.16,2.79,11.12,3.72,white)
   for(let h of [3.26,8.17,10.99])b(u,h,z+1.16,3.08,.27,3.95,stone)
   for(let m of [-1,1])archFace(u+m*.45,8.64,z+3.04,.6,1.88,ink)
   for(let i=0;i<6;i++)b(u,11.29+i*.28,z+1.16,2.76-i*i*.086,.3,2.76-i*i*.086,ivory)
   crest(u,13.46,z+1.16,.96)
   for(let i=0;i<4;i++)b(u,4.03+i*.9,z+3.03,.34,.56,.16,teal)
  }
  for(let j=0;j<6;j++)b(x,8.38,z+2.66,1.33,.47,.2,ink,0,j*pi/6)
  b(x,8.38,z+2.79,1.06,1.06,.1,white);b(x,8.55,z+2.87,.07,.4,.08,dark);b(x+.15,8.38,z+2.88,.36,.08,.08,dark)
  hall(-63,z,13.1,4.73,clay,red,7)
  b(-63,3.2,z+2.64,4.77,6.4,1.13,stone);archFace(-63,0,z+3.23,2.58,4.2,ink)
  sign(-63,5.14,z+3.25,4.56,'MUSEU')
  for(let i=0;i<4;i++)b(-63,.14+i*.19,z+4.45-i*.33,4.45,.26,.53,ivory)
 }else if(a===5){
  b(1,.34,58,21,2.4,4.6,0x18485c);b(1,1.44,58,21,.32,4.74,red)
  b(-7,3.36,58,4,3.52,4.2,ivory);b(-7,4.61,58,4.14,.59,4.31,ink)
  for(let i=0;i<5;i++)for(let j=0;j<2+i%2;j++){
   b(-3.45+i*3.1,2.27+j*1.28,58,3.01,1.22,3.7,[teal,red,ochre][(i+j)%3])
   for(let k=-2;k<=2;k++)b(-3.45+i*3.1+.49*k,2.27+j*1.28,59.88,.09,1.15,.1,ivory)
  }
  sign(-7,2.94,60.13,3.9,'NACALA')
 }else if(a===6){
  b(0,-.51,54,40,1.01,7.81,0xffde94)
  for(let i=-2;i<=2;i++){
   const u=i*6.5
   for(let j of [-1,1])b(u+1.31*j,1.44,55,.22,2.88,.22,wood)
   for(let h=0;h<8;h++)b(u,2.92+h*.23,55,5.2-h*.61,.26,4.96-h*.57,h%2?stone:ochre)
  }
  sign(0,2.32,55.25,3.8,'WIMBE')
 }else if(a===13){
  for(let j of [-1,1])for(let k of [-1,1])for(let i=0;i<11;i++){
   const t=i*.73,h=8.68-.84*t
   b(j*2.84,h,79+k*(4+t),.126,.14,.99,ink,0,k*.70)
   if(i%3===2)b(j*2.84,h/2,79+k*(4+t),.074,h,.07,clay)
  }
  sign(0,8.53,83.36,5.9,'SAMORA MACHEL')
 }else if(a!==11&&a!==16&&a!==17&&a!==18&&a!==19&&a!==20&&a!==21&&a!==22&&a!==23){
  const [cx,cz]=centre(a),z=cz-(a===1?22:a===2?18:20)
  const c=[0,0xf8ba44,0x5e9f98,0xf7dbc2,0,0,0,0xc07d5d,0xf8dca2,0x729499,0xc8d381,0xffc160,0x85c6c8,0,0xb27048,0xd5955e][a]
  const rail=[8,14,15].includes(a)
  if(a===10){
   hall(-11,61,7.8,5.44,c,teal,4);b(-14,6.7,61,1,13.4,1,clay)
  }else if(rail){
   hall(-8,z,13,4,c,clay,6);b(-8,3.36,z+3.26,14,.34,3.4,ink)
   for(let j=-2;j<=2;j++)b(-8+j*3,1.57,z+4.57,.17,3.14,.17,wood)
   if(a===8)sign(-8,3.81,z+4.81,4.87,'CUAMBA')
  }else if(a===12){
   for(let i=-2;i<=2;i++){const h=4+1.12*(i+2);hall(i*6.21,z,6.08,h,i%2?ivory:c,red,3)
    for(let j=0;j<3;j++)b(i*6.21+(j-1)*1.5,h-1.33,z+2.6,.97,1.77,.23,teal)}
  }else {
   for(let j of [-1,1])hall(cx+j*(a===2?10:8),z,a===1?8:9.7,a===9?6.45:3.7,c,a===9?ink:clay,a===7?3:5)
  }
  b(cx,-.58,z,38,1.1,10,stone)
 }
 flush(monuments)
}
const skyKites=group()
for(let j=0;j<4;j++)for(let k of [-1,1])b(j*2.34+k*.37,j%2*.81,j*1.56,.88,.115,.24,0x553d42,0,k*.43)
flush(skyKites,mat,false)
function surround(dt){
 const g=game,[x,z]=centre(g.area),t=g.seconds
 skyKites.position.set(x+22*sin(t*.097),12+1.1*cos(t*.2),z-12+17*cos(t*.097))
 skyKites.rotation.y=t*.097;skyKites.rotation.z=.13*sin(4*t)
 ambientWait-=dt
 if(ambientWait>0||submerged||motor)return
 ambientWait=7+Math.random()*8
 streetCue47()
}

// Local coordinates: v follows the road away from the terminal, u is its cross street.
// The road, building footprints, walking limits and the map share the same transform.
const streetShell=group(),streetWalls=[],streetMap=[],entrances=[],streetWords=[]
const riverPlace=a=>a===11||a===13
function districtName(){
 return [null,null,L('Rua do cais','Pier Lane'),L('Feira','Fair'),L('Baixa','Downtown'),L('Alfândega','Customs'),L('Marginal','Waterfront'),L('Feira','Fair'),L('Rua da gare','Station Row'),L('Jardim','Gardens'),L('Casa do chá','Tea House'),L('Mercado','Market'),L('Avenida','Avenue'),L('Centro','Centre'),L('Praça','Square'),L('Largo','Square'),L('Baixa','Downtown'),L('Bairro da Praia','Beach Quarter'),L('Rua das Arcadas','Arcade Street'),L('Bairro do Cais','Pier Quarter'),L('Zona Alta','Upper Town'),L('Bairro da Estação','Station Quarter'),L('Pátio das Oficinas','Workshop Yard'),L('Baixa de Maputo','Downtown Maputo')][game.area]
}
function inQuarter(a,x,z){
 if(a<2)return false
 const [cx,cz]=centre(a)
 if(riverPlace(a))return Math.abs(x)<21.3&&z>=36&&z<=66.9||Math.abs(x)<14.8&&z>66.8&&z<=67.2
 const edge=a===2?9.8:17.9
 return x-cx>=14.53&&x-cx<35.5&&z-cz>=((a===5||a===6||a>=17)?-5:-14.45)&&z-cz<=edge
}
function districtCentre(){
 const [x,z]=centre(game.area)
 return riverPlace(game.area)?[0,51]:[x+25,z+streetAxis(game.area)]
}
function streetAxis(a){return a===2?1:a===15?2:a===14?3:a===5||a===6||a>=17?6:5}
function streetBlocked(x,z){
 return streetWalls.some(o=>Math.abs(x-o[0])<o[2]*.5+.26&&Math.abs(z-o[1])<o[3]*.5+.26)
}
function streetDoor(near=nearest()){
 if(riding||building||swimming())return -1
 if(near===hallIndex()||near>=0&&near<6)return -1
 for(const [x,z,id] of entrances)if(Math.hypot(game.x-x,game.z-z)<1.76)return id
 return -1
}
function refreshWords(){for(const f of streetWords)f()}
function streetLabel(x,y,z,w,words,yaw=0,tint='#124951'){
 const c=document.createElement('canvas');c.width=512;c.height=112
 const pen=c.getContext('2d'),map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 const m=new T.Mesh(new T.PlaneGeometry(w,w*112/512),new T.MeshBasicMaterial({map}))
 streetWords.push(()=>{
  pen.fillStyle=tint;pen.fillRect(0,0,512,112);pen.fillStyle='#ffc656';pen.fillRect(0,100,512,12)
  pen.fillStyle='#fff4d1';pen.font='bold 63px Segoe UI, sans-serif';pen.textAlign='center'
  pen.fillText(words(),256,73,479);map.needsUpdate=true
 })
 m.position.set(x,y,z);m.rotation.y=yaw;streetShell.add(m)
}
function dressStreets(){
 fronts43.length=posts43.length=0
 const a=mode==='create'?0:game.area,[cx,cz]=centre(a),north=riverPlace(a),axis=streetAxis(a)
 for(const m of islandShell)m.visible=a<5
 streetShell.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh)m.material.map?.dispose()})
 clearGroup(streetShell);streetMap.length=streetWalls.length=entrances.length=streetWords.length=0
 atlasKey=fieldKey=lastPath=''
 const sand=0xf4c98d,slate=0x666a71,cream=0xffebc6,green=0x066760,ink=0x143846
 const tiles=[0xe99147,0x117579,0xc74631,0x345582,0x9f3159,0x378364]
 const local=(u,v)=>north?[u,82-v]:[cx+v,cz+axis+u]
 function ground(x,z,w,d,y,col,hex){
  b(x,y-.018,z,w,.036,d,col)
  if(hex)streetMap.push([x,z,w,d,hex])
 }
 function tile(u,v,w,d,y,col,hex){const [x,z]=local(u,v);ground(x,z,north?w:d,north?d:w,y,col,hex)}
 function solid(x,z,w,d){streetWalls.push([x,z,w,d]);streetMap.push([x,z,w,d,'#ba6545'])}
 function shop(u,v,w,d,i,levels,face){
  const [x,z]=local(u,v)
  const front=face,rx=cos(front),rz=-sin(front),tone=tiles[(a+i)%6]
  function part(xx,y,zz,ww,h,dd,c){b(x+xx*rx-zz*rz,y,z+zz*rx+xx*rz,ww,h,dd,c,front)}
  const h=3.75+levels*2.55
  const base=[0xffdb98,0xffedd5,0xd7e5cd,0xfdb781][(a*2+i)%4]
  solid(x,z,Math.abs(rx)>.5?w:d,Math.abs(rx)>.5?d:w)
  part(0,h*.5,0,w,h,d,base);part(0,.34,0,w+.06,.68,d+.06,tone)
  for(let j=0;j<=levels;j++){
   const y=j*2.55
   part(0,3.64+y,0,w+.25,.2,d+.35,cream)
   for(let q of [-1,0,1]){
    const xx=q*w*.31
    part(xx,1.52+y,d/2+.02,w*.205,1.48,.14,ink)
    part(xx,.81+y,d/2+.14,w*.235,.14,.26,cream)
    if(j>0||q!==0)for(let l=0;l<4;l++)part(xx,1.05+y+.31*l,d/2+.102,w*.192,.13,.067,tone)
   }
   if(j>0){
    part(0,y+.66,d/2+.32,w*.91,.17,.86,cream)
    part(0,y+1.42,d/2+.68,w*.9,.11,.09,tone)
    for(let k=-5;k<=5;k++)part(k*w*.086,y+1.04,d/2+.68,.075,.78,.08,tone)
   }
  }
  if([2,3,6,7,10,11,15].includes(a)){
   roof43(x,h+.04,z,w,d,front,0xb9502c)
  }else{
   part(0,h+.21,0,w+.08,.38,d+.12,tone)
   part(w*.22,h+.87,0,1.36,1.21,1.71,ink)
  }
  part(0,1.15,d/2+.18,1.35,2.3,.13,0x704334)
  part(.45,1.17,d/2+.28,.1,.22,.09,gold)
  for(let k=-4;k<=4;k++){
   part(k*w*.103,2.55,d/2+.62,w*.104,.13,1.32,k%2?tone:cream)
   part(k*w*.103,2.44,d/2+1.2,w*.104,.22,.09,k%2?tone:cream)
  }
  dressFront(part,a,w,h,d,tone)
  facade43(part,a,w,d,h,levels,i,tone)
  register43(x,z,front,w,d,levels,i)
  const wsign=Math.min(4.36,w*.84)
  streetLabel(x-rz*(d/2+.17),3.11,z+rx*(d/2+.17),wsign,()=>businessNames()[i],front)
  entrances.push([x-rz*(d/2+1.1),z+rx*(d/2+1.1),i])
 }
 function lampPost(x,z){
  posts43.push([x,z])
  b(x,1.96,z,.145,3.92,.145,ink);b(x,.32,z,.37,.64,.37,green)
  b(x,4.02,z,.49,.64,.49,0xffdb7c);b(x,4.38,z,.74,.17,.74,ink);b(x,4.55,z,.4,.19,.4,ink)
 }
 if(north){
  b(0,-1,50.91,45,1.96,32.9,a===13?0xcd8148:0xe7b969)
  streetMap.push([0,51,44,33,'#e3ad73'])
  // The former dead end on the north bank is now the start of the main avenue.
  tile(0,26,8,40,.039,cream,'#fff0cb')
  tile(0,26,5.1,40,.055,slate,'#7e8084')
  ground(0,92,4.7,20,.035,slate,'#828285')
  for(let z of [65,51,38]){
   ground(0,z,42,4.38,.068,sand,'#ffe6b6')
   ground(0,z,42,3.38,.078,slate,'#85817e')
  }
  for(let z=39;z<100;z+=3)if(z<75||z>82)b(0,.088,z,.113,.016,1.41,cream)
  for(let z of [69,62,54,48,41])for(let j=-3;j<=3;j++)b(j*.68,.094,z,.34,.013,1.33,cream)
  for(let j of [-1,1]){
   tile(j*11.7,31,3.15,25,.049,cream,'#fff3c7')
   tile(j*19.65,31,2.53,25,.05,sand,'#f8d491')
   for(let z of [68,62,54,48,41])lampPost(j*3.31,z)
   for(let row=0;row<2;row++){
    const v=row?37.5:23.5
    shop(j*7.26,v,6.87,5.76,(row*2+(j>0?1:0)),a===13?row+1:row,-j*pi/2)
    shop(j*15.85,v,5.13,6.73,4+row*2+(j>0?1:0),row?2:1,0)
    tile(j*11.9,v-4.84,15,1.88,.045,cream,'#fae7ba')
   }
   for(let i=0;i<6;i++){
    const u=j*(4+i*3.45)
    b(u,3.36,31.4,3.46,6.77+(i%3)*1.55,7,a===13?0x93472e:0x557e38)
    b(u,6.98+.42*(i%3),31.45,3.53,1.1,7.3,a===13?0xb86037:0x70973e)
   }
  }
  shop(0,48.1,9.8,4.12,10,2,0)
  for(let j of [-1,1]){
   b(j*21.63,.44,51,.44,.88,31,0xac5e36);b(j*3.76,2.11,71,.18,4.22,.18,ink)
  }
  b(0,4.43,71,8.49,1.51,.22,green)
  streetLabel(0,4.45,71.13,6.99,()=>a===13?L('↑  CENTRO DE TETE','↑  TETE CENTRE'):L('↑  MERCADO DE MOCUBA','↑  MOCUBA MARKET'))
  streetLabel(0,4.45,70.87,6.99,()=>L('↑  PONTE  ·  VIAGENS','↑  BRIDGE  ·  DEPARTURES'),pi)
  // Retaining banks, trees and foothills follow the water instead of floating above it.
  for(let j of [-1,1])for(let n=0;n<10;n++){
   const x=j*(24+n*3.6),h=4+sin(n*.7)*3.4
   b(x,1,55,4.72,4+2*h,19,0x9f5a37)
   b(x,h+2.99,55,4.84,.81,19.4,0x93934b)
  }
 }else if(a>=2){
  const low=(a===5||a===6||a>=17)?-5.37:-14.8,high=a===2?10:18.4,c=(low+high)*.5
  b(cx+25.1,-.87,cz+c,21.96,1.7,high-low,sand)
  streetMap.push([cx+25.1,cz+c,22,high-low,'#e6bc7d'])
  const rustic=[2,3,7,10,17].includes(a)
  ground(cx+25,.0+cz+c,4.5,high-low-.42,.042,cream,'#ffedbe')
  for(let v of [16.45,33.9])ground(cx+v,cz+c,2.3,high-low-.39,.046,0xfad695,'#fee6b4')
  for(let z of [low+1.48,high-1.63])ground(cx+25,cz+z,18,2.63,.055,cream,'#ffe8bc')
  const doorZ=a===2?6:a===15?2:a===14?3:a===5||a>=17?15:13.25
  ground(cx+9.3,cz+doorZ,18.6,3.32,.058,cream,'#ffebbb')
  ground(cx+16.38,cz+(doorZ+axis)/2,3.08,Math.abs(doorZ-axis)+3.3,.064,cream,'#ffebbb')
  tile(0,25,4.46,20,.079,rustic?0xd9884d:slate,'#a28a78')
  for(let k=0;k<6;k++)tile(0,17+k*3,.125,1.3,.095,white,null)
  for(const j of [-1,1]){
   const available=j<0?axis-low:high-axis
   const rows=available>14?2:1
   const d=(available-5.61-(rows-1)*1.94)/rows
   for(let k=0;k<rows;k++){
    const u=j*(2.67+d/2+k*(d+1.94))
    if(k)tile(u-j*(d*.5+.92),25,1.76,16,.068,cream,'#fff0c8')
    for(const v of [20.41,29.48]){
     const i=(a+(j>0?2:0)+(v>25?1:0)+k*4)%12
     shop(u,v,5.41,d,i,rustic?k:(i+a)%3,j<0?0:pi)
    }
   }
   lampPost(cx+25,cz+axis+j*2.28)
   if(j>0)b(cx+36.08,.46,cz+c,.45,.92,high-low,0xb66032)
  }
  const qx=cx+14.74,qz=cz+doorZ
  b(qx,1.82,qz-.99,.165,3.65,.17,wood)
  streetLabel(qx-.09,3.37,qz-.95,4.95,()=>districtName().toUpperCase()+'  ↑',-pi/2)
  for(let j=0;j<10;j++){
   const x=cx+39+j%2*2,z=cz+low+j*(high-low)/10
   b(x,1.51,z,4.9,6.5+4*sin(j*.58),4.9,rustic?0x497540:0xda965a)
  }
 }else if(a===0){
  ground(0,-9.9,3.22,57,.023,0xffdc9b,'#ffe2a2')
  for(let z of [10,-2,-15,-29])ground(-.57,z,13.25,2.25,.027,0xffe5b0,'#fff0ca')
  for(let z of [8,-4,-16,-27])lampPost(-7.52,z)
  entrances.push([5.13,15,0],[5.2,-1.56,4],[5.17,-18.21,10])
 }else{
  ground(-55,20,31,2.79,.036,0xffdb95,'#ffe9a8')
  ground(-55,10.48,2.21,36,.035,0xffdb95,'#ffe9a8')
  for(const z of [12,21.5])lampPost(-69.9,z)
 }
 hallExterior(a);flush(streetShell);refreshWords();fleetArea=-1;planTraffic(a);layWalks(a)
 traffic.forEach((v,i)=>{if(v.van43)busRoute40(v,cityFleet[i],i,a)})
}

// Keep a small pool of rigs and pick clear pavement runs only when changing region.
const ways=[],cityPeople=[]
function layWalks(a){
 const [cx,cz]=centre(a)
 ways.length=0;placeCorners40(a)
 for(const p of cityPeople)p.root.visible=p.shade.visible=false
 if(mode==='create')return
 const prior=riding;riding=false
 const clear=(x,z)=>free(x,z)&&!seaAt(a,x,z)&&!([14,15].includes(a)&&isRoom(x,z))&&!entrances.some(p=>Math.hypot(x-p[0],z-p[1])<1.08)
 function lane(x,z,dx,dz,k){
  let start=-1,best=0,from=0
  const n=Math.ceil(Math.hypot(dx,dz)*4)
  for(let i=0;i<=n;i++){
   if(clear(x+dx*i/n,z+dz*i/n)){
    if(start<0)start=i
    if(i-start>best){best=i-start;from=start}
   }else start=-1
  }
  if(best<8)return
  ways.push([x+dx*from/n,z+dz*from/n,dx*best/n,dz*best/n,k])
 }
 if(a<2){
  if(!a)for(let k=0;k<8;k++)lane(k%2?1.94:-2.37,16-k*6,0,-5.4,k)
  else for(let k=0;k<5;k++)lane(-69,[6,8,9,18.26,21.74][k],23,0,k)
 }else{
  for(let j of [-1,1]){
   for(let k=0;k<4;k++)lane(cx+j*(2.38+k%2*1.08),cz-13+k*8,0,6.6,k+j)
   lane(cx+j*7.33,cz-12,0,14,3*j)
   lane(cx+j*8.23,cz+4,0,a===2?5:12,5*j)
   if(riverPlace(a)){
    for(let k=0;k<3;k++)lane(j*3.39,40+k*9,0,7.87,k*3+j)
    for(let k=0;k<2;k++)lane(j*11.64,41+k*12,0,10,k*2+j)
    lane(j*19.7,42,0,20,5*j)
   }else{
    lane(cx+16.5,cz+(j<0?-5:2),0,6,3*j)
    lane(cx+17.5,cz+streetAxis(a)+j*2.31,14,0,4*j)
    lane(cx+25+j*.8,cz-4,0,13,2*j)
   }
  }
 }
 riding=prior
 while(cityPeople.length<Math.min(24,ways.length)){
  const n=cityPeople.length
  const p=avatar({skin:(n*5+2)%6,hair:(n*3+1)%4,shirt:(n+2)%4,model:n%2,outfit:n%3?0:n%4+1},'visitor')
  p.root.scale.setScalar(.89+.038*(n%5));p.root.visible=p.shade.visible=false
  const parcel=group(p.root,0,1.04,.49)
  b(0,0,0,.65,.42,.51,wood);b(0,.08,0,.69,.08,.54,gold);b(0,.23,0,.22,.12,.25,teal)
  flush(parcel,mat,false);p.package=parcel;parcel.visible=false
  cityPeople.push(p)
 }
 placeCorners40(a);footTraffic(0)
}
// Keep the view clear in third person, especially when backing into a crowd.
function coversPlayer(x,z){
 if((!hero.root.visible&&motor!==3)||game.first||building)return false
 const dx=camera.position.x-game.x,dz=camera.position.z-game.z
 const len=Math.hypot(dx,dz)
 if(len<.1)return false
 const t=((x-game.x)*dx+(z-game.z)*dz)/len
 return t>.25&&t<len+.36&&Math.abs((x-game.x)*dz-(z-game.z)*dx)<.62*len
}
function footTraffic(dt){
 if(mode==='play')visible42.setFromProjectionMatrix(projection42.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 const g=game,active=['play','phone','quick','conduct','streetChat','ferry','map','book'].includes(mode)
 for(let i=0;i<cityPeople.length;i++){
  const p=cityPeople[i],w=ways[i]
  p.root.visible=p.shade.visible=false
  if(!active||!w||submerged||quality===0&&i%3===1)continue
  const [x,z,dx,dz,k]=w,len=Math.hypot(dx,dz)
  const oldDay=p.day,oldD=oldDay?.d
  const routine=localRoutine(p,i,len,dt),{d,dir,rest,job}=routine,t=g.seconds+i
  if(routine!==oldDay){routine.step46=i*1.73;routine.mix46=0;routine.at46=-1}
  if(mode==='play'&&dt>0){
   const delta=routine===oldDay?Math.abs(d-oldD):0
   routine.step46+=delta*3.72
   routine.mix46+=(Math.min(1,delta/(dt*1.12))-routine.mix46)*(-Math.expm1(-dt*13))
  }
  const px=x+d*dx/len,pz=z+d*dz/len,dist=Math.hypot(g.x-px,g.z-pz)
  p.walkX43=px;p.walkZ43=pz
  if(dist>(quality===0?14:26)||dist<.86||mode==='play'&&dist>5&&!inView42(px,pz)||coversPlayer(px,pz)||riding&&dist<2||roadside.some(o=>o?.visible&&Math.hypot(o.position.x-px,o.position.z-pz)<1.32))continue
  if(queue49(px,pz)||corners40.some(q=>Math.abs(q.x-px)<.63&&Math.abs(q.z-pz)<.64))continue
  p.root.visible=true;p.root.position.set(px,0,pz)
  if(routine.met48)returnHello48(p,routine,dist,g.seconds)
  const talking=p===speaker&&mode==='streetChat'
  const near=dist<2.5&&(rest>0||d===len||d===0),face=near||talking?Math.atan2(g.x-px,g.z-pz):Math.atan2(dx*dir,dz*dir)
  p.root.rotation.y=dt?faceSmooth(p.root.rotation.y,face,1-Math.exp(-dt*9)):face
  // Distant walkers still move continuously. Reuse their last local limb matrices between poses.
  const hold=mode==='play'&&dist>(quality===0?7:12)&&!routine.caution&&p!==rebuff&&routine.at46>=0&&g.seconds>=routine.at46&&g.seconds-routine.at46<(quality===0?.078:.052)
  p.body.userData.hold46=hold
  if(hold){groundShadow(p);continue}
  routine.at46=g.seconds
  const clock=performance.now()*.001+i
  p.pose(routine.step46,routine.mix46,0,0,clock,flinch&&p===rebuff?3:near?1:0,talking)
  p.package.visible=shiftNow()===1&&job%2===1||shiftNow()===0&&job===0
  if(p.package.visible){
   for(let n=0;n<2;n++){p.arms[n].rotation.x=-.56;p.elbows[n].rotation.x=-.98;p.arms[n].rotation.z=n?.13:-.13}
  }else if(storm38.value>.37&&!talking&&dist<9&&!routine.caution){
   const wet=clamp((storm38.value-.37)*2,0,1)
   p.head.rotation.x+=.24*wet;p.body.rotation.x+=.08*wet
   p.arms[0].rotation.x-=1.18*wet;p.elbows[0].rotation.x-=1.27*wet
   p.arms[0].rotation.z-=.3*wet
  }else if(near||talking){
   p.arms[1].rotation.z=.46+.14*sin(clock*5)
   p.elbows[1].rotation.x=-1.19-.16*cos(clock*3.4)
  }else if(rest&&shiftNow()===2){p.arms[0].rotation.x=-1.26;p.head.rotation.x=.19+.12*sin(t*2)}
  if(talking)p.head.rotation.x+=.052*sin(clock*5.3)
  if(p.day.caution>0){
   p.root.rotation.y=faceSmooth(p.root.rotation.y,Math.atan2(g.x-px,g.z-pz),1-Math.exp(-dt*12))
   p.arms[1].rotation.x=-1.23;p.elbows[1].rotation.x=-.91;p.body.rotation.x=-.13
   p.express(t,4,false)
  }
  if(flinch&&p===rebuff)p.body.rotation.x=-.45*sin(flinch*4)
  groundShadow(p)
 }
}

// Contact with the water, depth and exit are independent, reversible phases.
let shoreMix=0,depthMix=0,wasWet=false,strokeClock=0
const ripplesOut=group(),mist=group()
for(let i=0;i<18;i++){
 const a=i*pi/9
 b(.83*cos(a),0,.83*sin(a),.048,.032,.21,0xc7fff3,-a)
}
flush(ripplesOut,mat,false)
for(let i=0;i<11;i++)b(.26*sin(13*i),i*.14,.18*cos(i),.06,.07,.066,0xa2eeee)
flush(mist,mat,false);mist.visible=ripplesOut.visible=false
const easeWave=v=>v*v*(3-2*v)
function stepAllowed(x,z){
 if(!free(x,z))return false
 if(swimming()&&depthMix>.025&&!seaAt(game.area,x,z)){
  if(submerged)setDiving(false)
  return false
 }
 return true
}
function waterPose(dt){
 const g=game,wet=swimming(),t=g.seconds
 if(wet!==wasWet){
  noiseHit(.48,.17,wet?1320:1980)
  if(!wet&&submerged)setDiving(false)
  wasWet=wet;strokeClock=0
 }
 if(!wet&&!shoreMix&&!depthMix){hero.spot.visible=true;return}
 const wasDeep=depthMix
 shoreMix=clamp(shoreMix+dt*(wet?2.05:-1.72),0,1)
 depthMix=clamp(depthMix+dt*(wet&&submerged?1.04:-1.23),0,1)
 const f=easeWave(shoreMix),d=easeWave(depthMix),rise=wet?0:sin(shoreMix*pi),drift=sin(t*3)*.062
 jump=lift=0;hero.spot.visible=!wet&&f<.12
 hero.root.position.y=f*(-1.56-2.76*d+drift)+.19*rise
 const phase=t*(walkMix>.15?4.1:2.6)
 hero.body.rotation.x+=f*(.65+walkMix*.51+(submerged?.37:-.39)*sin(pi*d))+.42*rise
 hero.head.rotation.x-=f*.47
 for(const i of [0,1]){
  const k=i?1:-1,arm=hero.arms[i]
  arm.rotation.x+=( -1.18+sin(phase+i*pi)*.96-arm.rotation.x)*f-.76*rise
  arm.rotation.z+=k*(.81+.21*cos(phase))*f
  hero.legs[i].rotation.x+=(.32+cos(phase*1.6+i*pi)*.55)*f-(i?.91:.25)*rise
 }
 const cx=g.area===2?69:g.area===0?7:0,cz=g.area===2?15:g.area===0?23:71
 const ax=sin(g.yaw),az=-cos(g.yaw),dist=g.first?0:3.85,side=g.first?0:1.72
 const eye=g.first?.36:Math.max(1.1,camera.position.y-.7),under=g.first?-3.07:-2.36
 const dy=(eye+(under-eye)*d-camera.position.y)*f
 camera.position.y+=dy
 if(depthMix>0){
  const to=new T.Vector3(g.x-ax*dist-az*side,under,g.z-az*dist+ax*side)
  camera.position.x+=(to.x-camera.position.x)*d
  camera.position.z+=(to.z-camera.position.z)*d
  const aim=new T.Vector3(g.x+ax*2.7,(g.first?-3.07:-3.75)-sin(tilt)*1.63,g.z+az*2.7)
  const start=camera.quaternion.clone()
  camera.lookAt(aim);camera.quaternion.slerp(start,1-d)
 }
 const below=camera.position.y<-.38
 if(below===ocean.visible&&wasDeep!==depthMix)noiseHit(.25,.081,490)
 ocean.visible=sky.visible=!below
 ceiling.visible=below;ceiling.position.set(cx,-.41,cz);ceiling.material.uniforms.clock.value=t
 reef.visible=g.area<5&&depthMix>0
 reef.position.set(cx,0,cz)
 shoal.visible=depthMix>0
 shoal.position.set(cx+4*sin(t*.57),-2.55+.35*sin(t*1.14),cz+2.9*cos(t*.57));shoal.rotation.y=t*.57
 const blend=clamp((d-.11)*1.56,0,1)
 scene.background.setHex(0xffe3b2).lerp(seaTint,blend)
 scene.fog.color.setHex(dryTint).lerp(seaTint,blend);scene.fog.density=dryMist+(.083-dryMist)*blend
 mist.visible=below;mist.position.set(g.x+.34*cos(g.yaw),-3.46+(t*.91)%1.12,g.z+.34*sin(g.yaw))
 ripplesOut.visible=!below&&f>.01;ripplesOut.position.set(g.x,-.21+.047*sin(3*t),g.z)
 ripplesOut.scale.setScalar(.78+(t*.94%1)*.55+.45*rise)
 strokeClock-=dt
 if(strokeClock<=0&&walkMix>.2&&wet){noiseHit(.31,below?.044:.072,below?360:1300);strokeClock=below?.92:.66}
}
const seaTint=new T.Color(0x086777)
let dryTint=0xffbc91,dryMist=.0145
// Looped crank pulses, tyre wash and a bicycle ratchet. Avoid a new oscillator on every frame.
let rideMix=null
function hushRide(){
 if(!rideMix)return
 const t=ctx.currentTime
 rideMix.bus.gain.setTargetAtTime(0,t,.033)
 for(const src of rideMix.sources)src.stop(t+.18)
 rideMix=null
}
function beginMotor(id){
 const bike=id===1,moto=id===2
 const bus=ctx.createGain();bus.gain.value=.0001;bus.connect(effects)
 const sources=[]
 function track(make,filter,frequency){
  const n=ctx.sampleRate,buf=ctx.createBuffer(1,n,n),p=buf.getChannelData(0)
  for(let j=0;j<n;j++)p[j]=make(j/n,Math.random()*2-1)
  const src=ctx.createBufferSource(),eq=ctx.createBiquadFilter(),level=ctx.createGain()
  src.buffer=buf;src.loop=true;eq.type=filter;eq.frequency.value=frequency;level.gain.value=.001
  src.connect(eq).connect(level).connect(bus);src.start();sources.push(src)
  return {src,eq,level}
 }
 const main=track((t,n)=>{
  if(bike){const u=t*17%1;return Math.exp(-39*u)*(.53*sin(t*2*pi*3196)+.45*n)}
  const phase=2*pi*t*(moto?26:36)+.095*sin(12*pi*t)
  const v=(phase/(2*pi))%1
  return .34*sin(phase)+.24*sin(phase*2)+.16*sin(phase*3)+.14*sin(phase*.5)+Math.exp(-v*9)*(n*.31+.21*sin(phase*7))
 },'lowpass',bike?3600:moto?1060:680)
 const road=track((t,n)=>n*(.85+.15*cos(12*pi*t)),'bandpass',bike?1780:650)
 if(!bike){noiseHit(.29,.13,800);tone(moto?86:52,.38,.061,.04,1.59)}
 else{tone(1574,.19,.033);tone(2390,.21,.019,.065)}
 rideMix={bus,sources,main,road,id,prev:0}
}
function vehicleAudio(dt,speed){
 if(!ctx||!effects||!sound||!riding||document.hidden||motor&&(!game.fuel||!game.condition))return hushRide()
 const id=motor||1
 if(rideMix&&rideMix.id!==id)hushRide()
 if(!rideMix)beginMotor(id)
 const r=rideMix,bike=id===1,moto=id===2,t=ctx.currentTime
 const tune=(p,v,tau=.08)=>p.setTargetAtTime(v,t,tau)
 const v=bike?speed:Math.abs(throttle),load=clamp(v/10,0,1),gear=v<4.7?1:v<8.5?1.46:1.87
 const rate=bike?.46+v*.128:(moto?1.18:.86)+v*(moto?.438:.286)/gear
 tune(r.bus.gain,bike?Math.min(.44,v*.11):.56,.04)
 tune(r.main.src.playbackRate,rate,.094);tune(r.main.level.gain,bike?.28:.25+.25*load)
 tune(r.main.eq.frequency,bike?3950:(moto?960:500)+load*1140)
 tune(r.road.level.gain,load*(bike?.12:.092));tune(r.road.eq.frequency,(bike?1390:390)+v*57)
 if(r.prev>3&&v<.2)noiseHit(.29,.09,1260)
 r.prev=v
}

function setDiving(want){
 submerged=want
 const btn=by('depth')
 if(btn)btn.innerHTML=key('C')+(want?L('Subir','Surface'):L('Mergulhar','Dive'))
 const prompt=by('prompt')
 if(prompt)prompt.dataset.near=''
}

// Keep clues tied to events the player has already witnessed, including free exploration.
function leadIn(m,g=game){
 switch(m){
 case 1:return g.clock?L('Duas datas, a mesma hora. Quem no cais se lembra do que aconteceu há doze anos?','Two dates, the same time. Who at the pier remembers what happened twelve years ago?'):g.bagFound?L('No verso do bilhete há um relógio desenhado. Compara-o com a torre.','Someone drew a clock on the back of the ticket. Compare it with the tower.'):L('Um apito numa terra sem carris. A rede da Bina trouxe uma mala até ao pontão.','A whistle in a place with no tracks. Bina’s net brought a suitcase to the pier.')
 case 2:return g.stall?L('Safina fura as etiquetas como alguém furou o bilhete. A entrega da Amina leva-te até ela.','Safina punches labels just like the ticket. Amina’s delivery will take you to her.'):g.met?L('Amina reconheceu a mala da Rosa, mas teve medo de falar no cais. Procura a banca que ela indicou.','Amina recognised Rosa’s case but was afraid to talk on the pier. Find the stall she pointed out.'):L('O bilhete tem um A. Amina trabalha no cais da Ilha e pode reconhecer a mala.','The ticket bears an A. Amina works on the island pier and might recognise the case.')
 case 3:return L('Os cestos vão para a Celina. Guarda as duas etiquetas para comparar os furos com os do bilhete.','The baskets are for Celina. Keep both labels to compare the holes with those on the ticket.')
 case 4:return g.jobs?L('A entrega está paga. Porque aparece um passageiro num recibo de fruta?','The delivery is paid. Why is a passenger listed on a fruit receipt?'):L('As etiquetas encaixam no bilhete. Só falta ver o que a Celina registou na banca.','The labels fit the ticket. What did Celina record at the stall?')
 case 5:return (g.answer===1?L('Celina reconheceu o irmão na foto. A varanda é da Lina.','Celina recognised her brother in the photo. That is Lina’s balcony.'):L('O registo liga Dário à oficina da Lina.','The register links Dário to Lina’s workshop.'))+' '+L('Monta as peças da estação para revelar a marca.','Fit the station pieces together to reveal the mark.')
 case 6:return L('O quadrado azul na madeira também aparece num desenho que a Zena guarda na fortaleza.','The blue square on the wood also appears in a sketch Zena keeps at the fort.')
 case 7:return L('O desenho aponta para o relógio de Mossuril. Segue o percurso da encomenda para descobrir de onde veio o som.','The drawing points to the Mossuril clock. Retrace the parcel route to find where the sound came from.')
 case 8:return L('A campainha foi gravada na rádio. Será que alguém trocou a ordem dos sons?','The bell was recorded at the radio station. Did someone rearrange the sounds?')
 case 9:return (g.broadcast===1?L('A gravação foi para o ar.','The recording aired.'):L('Protegeste a fonte.','You protected the source.'))+' '+L('O recado menciona uma plataforma em Nacala. A Yara conhece o porto.','The message mentions a platform in Nacala. Yara knows the port.')
 case 20:return recordSummary()
 case 21:return dondoSummary()
 case 22:return beiraSummary()
 case 23:return saraSummary()
 case 24:return glassSummary()
 case 25:return pierSummary()
 case 26:return maxixeSummary()
 case 27:return xaiSummary()
 case 28:return ckSummary()
 case 29:return mtSummary()
 case 30:return mpSummary()
 case 31:return mpBudgetSummary()
 case 32:return archiveSummary()
 case 33:return homeSummary()
 case 34:return hall33Summary()
 case 35:return radio34Summary()
 case 36:return pier35Summary()
 case 37:return mail36Summary()
 case 38:return result37()
 case 39:return result38()
 case 40:return result39()
 case 41:return result40()
 default:return itinerary()[m-10][8]
 }
}
function threadCard(m){
 const label=L('O fio da história','The story so far')
 return '<p class="mini"><b>'+label+'</b> · '+leadIn(m)+'</p>'
}

// Family-run venues, each with a different object and a short story of its own.
const quarters=[
 // colour, silhouette, host, Portuguese and English names, first and second objects, postcard
 [0x01828a,0,'Naíta','Casa das Velas','Sail House','A vela tem dois remendos de capulana.','There are two capulana patches on the sail.','No molde da costureira falta um triângulo.','A triangle is missing from the seamstress’s pattern.','A minha avó reconhecia a nossa embarcação pelos remendos. Eu reconhecia-a pelo riso que chegava antes dela.','My grandmother knew our boat by its patches. I knew it by the laughter that arrived before it.'],
 [0x648329,1,'Mateus','Casa da Fruta','Fruit House','Uma das caixas tem a palavra «escola» escrita a giz.','One crate has “school” written in chalk.','O quadro marca a primeira colheita de cada turma.','The board lists each class’s first harvest.','Foram os alunos que plantaram as mangueiras. Agora voltam com os filhos na época da manga.','The pupils planted those mango trees. Now they return with their children in mango season.'],
 [0xb95339,2,'Isaura','Oficina do Tempo','Clock Workshop','Um pequeno relógio ficou sem ponteiros.','A small clock is missing its hands.','Um desenho mostra dois remos cruzados a marcar as horas.','A sketch shows two crossed oars telling the time.','Na primeira noite sem luz, fizemos um relógio para o cais. Os remos eram os ponteiros e o sino da minha bicicleta dava as horas.','During our first blackout we made a clock for the pier. The oars were its hands and my bicycle bell chimed the hours.'],
 [0x95583c,3,'Mussa','Casa do Barro','Clay House','A taça ainda tem a impressão de um polegar.','The bowl still bears a thumbprint.','Na parede há um desenho de cinco taças e cinco mãos.','The wall shows five bowls and five hands.','Cada irmão fez uma taça. A minha saiu torta. A mãe escolheu essa para servir o primeiro molho.','We each made a bowl. Mine came out crooked. That was the one Mother chose for the first helping of sauce.'],
 [0x355589,4,'Ema','Estúdio do Norte','Northern Studio','A fita tem uma etiqueta com a hora de saída da escola.','The tape label shows when school finishes.','A grelha de emissão reserva um minuto para as crianças.','The schedule gives children one minute on air.','A voz mais nova da rádio perguntou por que é que as nuvens tapam o monte. Ficámos uma semana a receber respostas.','Our youngest broadcaster asked why clouds cover the mountain. Replies came in all week.'],
 [0x225e80,0,'Ibraimo','Sala do Porto','Harbour Hall','No casco há três riscos brancos.','The hull carries three white marks.','O mapa da baía mostra três viagens no mesmo dia.','The bay chart marks three trips in a single day.','A última viagem trouxe de volta um caderno que caiu ao mar. As páginas ficaram onduladas como a baía.','On our last trip we recovered a notebook from the sea. Its pages still ripple like the bay.'],
 [0x028f9b,0,'Lúcia','Clube da Baía','Bay Club','A vela azul tem um sol amarelo.','A yellow sun decorates the blue sail.','Na prova de domingo há uma equipa sem tempo de chegada.','One crew has no finish time in the Sunday race.','Voltámos atrás para rebocar outra canoa. Quando chegámos, as duas equipas dividiram o prémio, um cesto de badjias.','We turned back to tow another canoe. At the finish both teams shared the prize, a basket of badjias.'],
 [0x9a4734,3,'Anselmo','Ateliê de Madeira','Wood Studio','A peça mais pequena é feita de sobras.','The smallest piece is made of offcuts.','Uma árvore desenhada na parede tem pássaros no lugar de folhas.','A tree on the wall has birds instead of leaves.','Cada aprendiz esculpe um pássaro com o que sobra da primeira peça. Já vamos na terceira árvore.','Each apprentice carves a bird from the scraps of their first piece. We are on our third tree.'],
 [0x346563,5,'Alzira','Sala dos Carris','Rail Hall','Há um vagão com uma janela pintada de amarelo.','One carriage has a yellow window.','O horário antigo tem um ramo de flores na última linha.','The last line of the timetable shows a bunch of flowers.','Quando a minha irmã voltava de férias, pintávamos uma flor no horário. Era o nosso calendário.','When my sister came home for the holidays, we painted a flower on the timetable. That was our calendar.'],
 [0x3c6947,1,'Teresa','Estufa do Planalto','Highland Nursery','Ao lado dos vasos há um pequeno termómetro.','There is a small thermometer beside the pots.','As datas de plantio estão bordadas num pano.','Planting dates are embroidered on a cloth.','A minha tia bordava um ponto azul por cada manhã fria. A manta acabou por ser o melhor registo da horta.','My aunt embroidered a blue stitch for each cold morning. The blanket became our garden’s best record.'],
 [0x397831,1,'Amélia','Casa do Chá','Tea House','As folhas mais novas estão separadas num cesto.','The youngest leaves are in a separate basket.','O desenho da encosta repete-se na chávena.','The hillside pattern appears again on a cup.','Desenhei o monte na chávena para o meu pai. Mesmo longe, ele toma o chá a olhar para casa.','I painted the hill on Father’s cup. Even far away, he has tea looking homeward.'],
 [0x997132,6,'Faizal','Casa do Rio','River House','A maquete da ponte tem uma linha azul.','There is a blue line on the model bridge.','A linha coincide com uma marca no caderno do barqueiro.','It lines up with a mark in the boatman’s log.','O meu avô media a altura do rio com um fio. Com esse fio, a turma dele desenhou a primeira ponte da escola.','Grandfather tracked the river height with string. His class used it to draw the school’s first bridge.'],
 [0x15806b,5,'Zita','Clube do Pedal','Cycle Club','Uma roda antiga ocupa o lugar do relógio.','An old wheel hangs where the clock used to be.','O mapa assinala os quintais onde se pode encher um pneu.','The map marks yards where riders can pump up a tyre.','No primeiro passeio levámos todos uma bomba. Hoje basta uma, porque já conhecemos os vizinhos.','We each brought a pump on our first ride. Now one is enough because we know the neighbours.'],
 [0xb33826,6,'Manuel','Galeria da Ponte','Bridge Gallery','Uma torre da maquete tem uma faixa branca.','One tower in the model has a white stripe.','O desenho do Zambeze marca o mesmo ponto nas duas margens.','The drawing of the Zambezi marks the same spot on both banks.','Do outro lado do rio, o meu irmão pintava a mesma ponte. Só juntámos os desenhos quando nos encontrámos a meio.','My brother was painting the same bridge across the river. We joined the drawings when we met in the middle.'],
 [0xc96928,3,'Marta','Galeria da Serra','Ridge Gallery','A escultura muda de perfil quando andas de lado.','The sculpture changes profile as you walk around it.','O esboço mostra uma montanha desenhada de olhos fechados.','The sketch shows a mountain drawn with closed eyes.','O meu primeiro professor pedia que desenhássemos a serra de memória. Bastava uma curva para sabermos de onde cada um a via.','Our teacher asked us to draw the ridge from memory. One curve told us where each person had seen it from.'],
 [0x1c7665,4,'Júlio','Rádio do Campo','Pitch Radio','O microfone tem uma fita com o número oito.','There is a strip of tape marked eight on the microphone.','Na pauta, o relato começa com oito palmas.','The script opens with eight claps.','A equipa não tinha hino. As oito palmas que gravámos no recreio ainda abrem a transmissão de cada jogo.','The team had no anthem. The eight claps we recorded in the schoolyard still open every match.'],
 [0x177f83,0,'Celeste','Casa da Maré','Tide House','A vela tem três remendos de capulana.','Three patches of capulana mend the sail.','O desenho do Chiveve mostra o mangal entre duas pontes.','The drawing of the Chiveve shows mangroves between two bridges.','Quando o barco deixou de sair, a minha irmã fez da vela um toldo. Ainda hoje almoçamos debaixo dela.','When the boat stopped sailing, my sister turned its sail into an awning. We still eat lunch under it.'],
 [0x198379,0,'Rui','Casa das Velas','Sail House','O pano triangular tem uma bainha dupla.','The triangular cloth has a double hem.','Três linhas no mapa seguem os canais entre os bancos de areia.','Three lines on the chart follow channels between sandbanks.','A minha filha já remendava velas quando mal chegava à mesa. Ficou com a agulha e comigo ficou este dedal.','My daughter was mending sails when she could barely reach the table. She kept the needle and I kept this thimble.'],
 [0xb66235,4,'Ilda','Arquivo Sonoro','Sound Archive','O microfone tem uma fita vermelha junto ao interruptor.','There is red tape beside the microphone switch.','O desenho marca a primeira fila de janelas viradas à baía.','The sketch marks the first row of windows facing the bay.','Gravei a rua durante trinta anos. Conheço a chegada do barco pelas cadeiras que arrastam na varanda.','I recorded the street for thirty years. I recognise the ferry by the chairs scraping on the veranda.'],
 [0x19757d,4,'Nélia','Casa da Travessia','Ferry House','O microfone anunciava o último barco.','The microphone used to announce the last boat.','O painel tem duas cores. Cada cor representa uma margem.','The panel has two colours, one for each shore.','Quando era pequena, a minha mãe esperava que eu acenasse do cais. Um dia acenei a uma desconhecida. Ela acenou de volta. Desde então, aceno a toda a gente.','As a child, my mother waited for me to wave from the pier. One day I waved to a stranger. She waved back. Now I wave to everyone.'],
 [0x268375,6,'Jaime','Casa do Vale','Valley House','A maquete mostra as duas margens do Limpopo.','The model shows both banks of the Limpopo.','Uma linha azul liga a biblioteca às escolas.','A blue line links the library to the schools.','Aprendi a ler nos letreiros dos autocarros. A minha irmã tapava o destino com a mão e eu adivinhava pela primeira letra.','I learned to read from bus signs. My sister covered the destination and I guessed it from the first letter.'],
 [0x176957,1,'Júlio','Casa do Regadio','Irrigation House','O modelo mostra três canteiros da cooperativa.','The model shows three co-op beds.','Cada cor representa uma família e cada quadrado vale um turno.','Each colour represents a family. Each square is one turn.','O meu avô marcava a nossa vez com uma pedra no parapeito. Eu mudava a pedra de sítio para ele achar que já era hora de almoçar.','Grandfather put a stone on the windowsill to mark our turn. I used to move it so he would think it was lunchtime.'],
 [0xce532b,1,'Rosa','Casa das Artes','House of Arts','Um banco liga a bancada à sala de leitura.','A bench links the workshop and reading room.','A assinatura aparece debaixo do assento.','The signature is under the seat.','A minha primeira bancada era uma porta sobre dois caixotes. A Lina ainda lá desenha.','My first workbench was a door on two crates. Lina still sketches there.'],
 [0x16756b,5,'Íris','Sala da Baixa','Downtown Gallery','As colunas da estação emolduram a primeira partida.','Station columns frame the first departure.','A luz muda de janela em janela.','The light shifts from window to window.','A primeira fotografia que vendi foi a de um banco vazio. O dono da banca reconheceu a sombra do pai.','The first picture I sold was of an empty bench. A stallholder recognised his father’s shadow.']
]
const hallIndex=()=>town()?7:6
const hallName=(a=game.area)=>quarters[a][en?4:3]
function hallPoint(a){
 if(a===0)return [5.24,-26.5]
 if(a===1)return [-65.8,11]
 if(riverPlace(a))return [7.6,37.55]
 const [x,z]=centre(a)
 return [x+34.35,z+streetAxis(a)]
}
// Recessed timber screens, piers, masonry and clerestories follow the local street.
function dressFront(p,a,w,h,d,tone){
 const [ink,kind]=quarters[a],z=d*.5
 if(kind===0){
  for(let j=-3;j<=3;j++)p(w*j/8,h+.35,z-.34,.3,.74,.38,white)
  for(let j of [-1,1])p(j*w*.445,1.28,z+.92,.18,2.54,.2,ink)
 }else if(kind===1){
  for(let k=0;k<5;k++)p(0,h+.32+.26*k,0,w+.46-.12*k,.29,d+.62-k*d*.19,k%2?ink:0x55703c)
  for(let j=-2;j<=2;j++){p(j*.58,.93,z+.28,.51,.29,.32,wood);p(j*.58,1.15,z+.29,.49,.28,.33,0x789e37)}
 }else if(kind===4){
  for(let j of [-1,1])for(let i=0;i<3;i++)p(j*(w*.47-.106*i),h*.5+.4,z+.17,.089,h+.8-i*.32,.24,i===1?gold:ink)
  for(let k=0;k<3;k++)p(0,h+.3+k*.29,z-.3,w*(.76-.2*k),.32,.73,k%2?ink:white)
 }else if(kind===6){
  for(let j of [-1,1]){
   p(j*w*.447,1.32,z+.96,.35,2.64,.33,ink)
   for(let k=0;k<4;k++)p(j*(w*.447-.16*k),1.95+k*.16,z+.95,.41,.17,.3,ink)
  }
 }else{
  for(let k=-6;k<=6;k++)p(k*w/14,2.34,z+.6,.128,.34,.81,k%2?wood:ink)
  if(kind===5)for(let j of [-1,1])p(j*w*.4,1.22,z+1.02,.12,2.45,.15,wood)
  if(kind===3)for(let k=-2;k<=2;k++)p(k*.85,3.06,z+.18,.68,.73,.08,k%2?gold:ink)
 }
}
function hallExterior(a){
 const [tx,tz]=hallPoint(a),[paint,kind]=quarters[a],yaw=a===1?pi/2:riverPlace(a)?0:-pi/2
 const x=tx-sin(yaw)*1.45,z=tz-cos(yaw)*1.45
 const part=(u,y,v,w,h,d,c)=>b(x+u*cos(yaw)+v*sin(yaw),y,z-u*sin(yaw)+v*cos(yaw),w,h,d,c,yaw)
 if(a>=2){
  const w=riverPlace(a)?8.5:10.3
  part(0,2.64,-2.63,w,5.34,5.2,0xffd698)
  part(0,.53,-2.44,w+.07,1.06,5,paint)
  part(0,5.25,-2.44,w+.31,.29,5.4,white)
  for(let i=0;i<4;i++)part(0,5.55+.28*i,-2.4,w+.72-i*.66,.3,5.64-i*1.25,i%2?paint:0x733b33)
  for(let s of [-1,1]){
   for(let k=0;k<3;k++)part(s*(1.59+.86*k),2.33,.08,.71,2.49,.21,0x183946)
   for(let k=0;k<5;k++)part(s*2.46,1.48+k*.41,.23,2.72,.09,.19,paint)
   part(s*1.21,1.93,.41,.32,3.88,.45,white)
  }
  if(kind===4)for(let i=0;i<6;i++){part(0,7+i*.68,-2,.13,.68,.13,paint);part(0,7+i*.68,-2,1.65-i*.23,.1,.13,white)}
  if(kind===6)for(let j of [-1,1])for(let n=0;n<9;n++)part(j*n*.44,7.1-n*.23,.22,.47,.24,.22,paint)
  if(kind===0){part(0,7.2,-2,.15,3.96,.15,wood);for(let j=1;j<9;j++)part(j*.14,9-j*.31,-2,j*.28,.32,.09,white)}
  if(kind===5||kind===2){part(0,5.95,.1,1.93,1.93,.37,wood);part(0,5.95,.3,1.6,1.6,.13,white);part(.21,6,.41,.45,.09,.1,paint);part(0,6.22,.41,.09,.55,.1,paint)}
 }
 part(0,1.28,.15,1.87,2.59,.31,paint)
 for(let i=-3;i<=3;i++)part(i*.22,1.21,.36,.15,2.38,.08,wood)
 part(.6,1.26,.45,.13,.21,.15,gold)
 part(0,2.73,.67,3.58,.16,1.54,paint)
 part(0,3.31,.19,4.46,1.05,.22,paint)
 streetLabel(x+.32*sin(yaw),3.31,z+.32*cos(yaw),4.4,()=>hallName(a),yaw,'#82372c')
}

// Two viewable objects and a local voice. The album has no dependency on the main story.
const collectionCount=()=>game.postcards.toString(2).split('1').length-1
const hasPrint=(id=game.area)=>!!(game.postcards&(1<<id))
const panelName=j=>[L('Peça','Object'),L('Painel','Panel'),quarters[game.area][2]][j]
function visitPage(n){
 const a=game.area,q=quarters[a]
 if(n==='album'){
  return panel(L('Postais do bairro','Neighbourhood postcards')+' · '+collectionCount()+'/24',
   '<p class="mini">'+L('Entra no espaço marcado no mapa. Observa a peça e o painel, depois fala com quem te recebeu.','Enter the venue on your map. Study the object and panel, then speak to your host.')+'</p><div class="albumGrid">'+quarters.map((v,j)=>btn('hall-card'+j,(hasPrint(j)?'✓ ':'')+region(j)+'<small>'+hallName(j)+'</small>',hasPrint(j)?'stamp':'')).join('')+'</div>'+row(btn('book',L('Diário','Journal')),closeCard()))
 }
 if(n==='exhibit'){
  const j=streetRoom.inspect
  return panel(panelName(j)+' · '+hallName(),'<blockquote>'+q[5+2*j+Number(en)]+'</blockquote>'+row(btn('arcade',L('Continuar a visita','Keep exploring'),'gold')))
 }
 if(n==='postcard'||n==='recall'){
  const id=n==='recall'?cardRead:a,r=quarters[id]
  return panel(region(id)+' · '+hallName(id),'<div class="postcard"><b>'+r[2]+' · '+String(id+1).padStart(2,'0')+'/24</b>«'+r[en?10:9]+'»</div>'+row(btn('hall-album',L('Álbum','Album')),n==='recall'?closeCard():btn('arcade',L('Voltar à sala','Back to room'),'gold')))
 }
 if(n==='address')return panel(hallName(cardRead),'<p>'+region(cardRead)+' · '+quarters[cardRead][2]+'</p><p>'+L('Visita este espaço para recolher o postal. A rota termina no terminal se estiveres noutra zona.','Visit this venue to collect its postcard. In another area the route ends at the terminal.')+'</p>'+row(btn('hall-album',L('Álbum','Album')),btn('hall-route',L('Marcar rota','Set route'),'gold')))
 return ''
}
let cardRead=0
const examined=j=>!!(game[j?'exhibitB':'exhibitA']&(1<<game.area))
function hallHud(){
 const next=!examined(0)?0:!examined(1)?1:2
 return interiorStick47()+'<div class="cup visit"><span>'+hallName()+' · '+(hasPrint()?'✓':Number(examined(0))+Number(examined(1))+'/2')+'</span>'+btn('play',L('Sair','Exit'))+'</div><div class="shopMove visit">'+[0,1,2].map(i=>btn('hall-walk'+i,(i<2&&examined(i)?'✓ ':'')+panelName(i),next===i?'gold':'')).join('')+btn('hall-look',key('E')+L('Ver','Look'))+'</div>'
}
const gallerySpots=[[-2.54,1.34],[2.54,1.34],[0,-.97]]
function visitAct(a){
 const g=game,mask=1<<g.area
 if(a==='go'&&mode==='business'){waypoint=-1;return openStreet(12)}
 if(a==='album')return show('album')
 if(a==='local'&&mode==='streetChat'){chosen=hallIndex();show('map');chosen=hallIndex();return show('map')}
 if(mode==='album'&&/^card\d+$/.test(a)){
  cardRead=Number(a.slice(4))
  if(cardRead<24)return show(hasPrint(cardRead)?'recall':'address')
 }
 if(mode==='address'&&a==='route'){chosen=cardRead===g.area?hallIndex():5;waypoint=chosen;lastRadar=-1;return show('play')}
 if(mode!=='arcade'||shopId!==12)return
 if(/^walk[012]$/.test(a)){streetRoom.seek=Number(a.slice(-1));return}
 if(a!=='look')return
 const i=gallerySpots.findIndex(([x,z])=>Math.hypot(x-shopX,z-shopZ)<1.47)
 if(i<0)return note(L('Aproxima-te ou escolhe um dos três botões.','Walk closer or pick one of the three buttons.'))
 streetRoom.seek=-1
 if(i<2){
  streetRoom.inspect=i
  if(i===0)g.exhibitA|=mask;else g.exhibitB|=mask
  if(quarters[g.area][1]===4)signal()
  save();return show('exhibit')
 }
 if(!examined(0)||!examined(1))return note(L('Antes de falarmos, vê a peça e o painel.','Take a look at the object and panel first.'))
 if(!hasPrint()){g.postcards|=mask;chime(true);save()}
 show('postcard')
}
function modelObject(kind,a,c){
 const ink=0x193340
 if(kind===0){
  b(0,.16,0,.67,.36,2.14,wood);b(0,.36,0,.78,.13,2.5,c);b(0,1.42,0,.08,2.22,.08,wood)
  for(let k=0;k<9;k++)b(0,2.4-k*.213,k*.069,.08,.218,.15+k*.14,k===6?gold:a===6?c:white)
 }else if(kind===1){
  for(let j of [-1,0,1]){
   b(0,.17,j*.81,.59,.38,.56,0xb45132)
   for(let i=0;i<4;i++)b(0,.4+i*.2,j*.81,.54-i*.08,.28,.68-i*.095,i%2?0x72a041:c)
   if(a===1)b(.19,.78,j*.81,.22,.32,.23,gold)
  }
 }else if(kind===2||a===12){
  for(let k=0;k<16;k++){const t=k*pi/8;b(0,1+sin(t)*.92,cos(t)*.92,.18,.195,.41,k%4?wood:gold,t*0,0,t)
   if(a===12)b(0,1,0,.045,.028,1.8,ink,0,0,t)}
  if(kind===2)b(0,1,0,.16,1.5,1.5,white)
  b(.13,1,0,.19,.21,.21,c)
 }else if(kind===3){
  for(let k=0;k<9;k++){
   const r=a===3?.67+.41*sin(k*.59):.86-.051*k
   b(.17*sin(k*.87),k*.22+.12,.23*cos(k*.3),r,.235,r*1.32,k===3||k===6?gold:a===14?0x94624a:wood,k*.2)
  }
 }else if(kind===4){
  b(0,.25,0,.8,.5,1.82,wood);b(.42,.26,0,.08,.31,1.6,ink)
  for(let j=-2;j<=2;j++)b(.46,.26,j*.25,.08,.11,.11,j===1?red:gold)
  b(0,1,0,.08,1,.08,ink);b(0,1.65,0,.51,.76,.45,ink)
  for(let j=-2;j<=2;j++)b(.26,1.67+j*.11,0,.04,.047,.36,white)
 }else if(kind===5){
  b(0,.61,0,.88,.92,2.4,c);b(0,1.11,0,.96,.12,2.52,white)
  for(let j=-2;j<=2;j++){b(.46,.78,j*.44,.09,.34,.32,j===1?gold:ink);b(.39,.17,j*.44,.13,.31,.33,ink)}
 }else{
  if(a===20){
   b(0,.07,0,1.03,.15,2.94,0x238f9d)
   for(let k of [-1,1])b(0,.16,k*1.28,1.03,.17,.36,0x83ae54)
  }
  b(0,.28,0,.86,.16,2.84,ink)
  for(const j of [-1,1]){
   for(const k of [-1,1])b(k*.35,.9,j*.95,.12,1.82,.15,c)
   b(0,1.64,j*.95,.87,.13,.16,white)
   for(let k=0;k<7;k++)b(.35,1.53-k*.14,j*(.95-.14*k),.06,.08,.25,c,0,0,-j*.78)
  }
 }
}
function enterHall(){
 const a=game.area,[c,kind]=quarters[a],{root,cam}=smallStage(0xffdb95),sand=0xffe2b0,ink=0x183744
 for(let j=-7;j<=7;j++)for(let k=-6;k<=6;k++)b(k,-.077,j,.996,.15,.996,(j+k)%2?sand:0xe5b380)
 b(0,3.57,-6.28,14,7.2,.42,c)
 for(let i=-6;i<=6;i++)b(i,6.24,0,.23,.32,13,wood)
 for(let j of [-1,1]){
  b(j*6.54,3,0,.42,6.4,13,sand);b(j*6.31,.56,0,.11,1.16,13,c)
  for(let z=-4;z<=4;z+=4){
   b(j*6.24,3.2,z,.22,3.7,2.81,wood);b(j*6.07,3.15,z,.18,3.19,2.55,0x65bbb8)
   for(let i=-2;i<=2;i++)b(j*5.95,3.1+i*.54,z,.16,.13,2.57,c)
  }
  b(j*4,.57,1.2,1.57,1.18,3.16,c);b(j*4,1.18,1.2,1.65,.18,3.25,white)
  for(let i=0;i<3;i++)b(j*(4+i*.32),2.94,-5.79,.23,5.82,.37,i===1?gold:wood)
  b(j*2.46,4.94,1,.06,2.03,.06,ink);b(j*2.46,3.99,1,.86,.49,.86,gold);b(j*2.46,3.75,1,.97,.14,.97,white)
 }
 // A stepped mural behind the host. Its silhouette and palette mirror the exhibit.
 b(0,3.52,-5.93,7.57,4.09,.24,wood);b(0,3.5,-5.76,7.29,3.83,.12,kind===0?0x88cbd3:0xffb663)
 b(1.93,4.49,-5.63,1.09,1.09,.17,white)
 for(let i=-12;i<=12;i++){
  const h=.96+.62*cos(i*.47+a)+.3*sin(i*.36+kind)
  b(i*.288,1.68+h/2,-5.55,.296,h+.16,.19,c)
  b(i*.288,1.93,-5.44,.296,.54+.24*cos(i*.85),.13,kind===0?teal:0x406043)
 }
 b(0,.62,-2.68,5.75,1.25,.89,wood);b(0,1.29,-2.68,5.99,.12,1.08,sand)
 for(let j=-6;j<=6;j++)b(j*.418,.63,-2.18,.31,.31,.08,j%2?c:gold,0,.785)
 b(4,2.55,1.2,.22,2.54,2.89,wood);b(3.86,2.55,1.2,.09,2.34,2.69,sand)
 for(let j=-5;j<=5;j++)b(3.76,2.53+.47*sin(j*.67+a),1.2+j*.195,.1,.24,.22,c)
 for(let i=-2;i<3;i++)b(3.76,1.67,1.2+i*.41,.11,.13,.32,wood)
 for(let j=-1;j<=1;j++)for(let k=0;k<4;k++)b(j*.48,.014,k*1.3+.2,.446,.023,1.28,j?c:gold)
 flush(root,mat,false)
 const piece=group(root,-4,1.28,1.2);modelObject(kind,a,c);flush(piece,mat,false)
 const walk=avatar(game),vendor=avatar({skin:a%5,shirt:(a+1)%4,hair:(a+2)%4,model:a%2},'visitor')
 for(const p of [walk,vendor]){root.add(p.root);root.add(p.shade);p.shade.visible=false}
 vendor.root.position.set(0,0,-3.61)
 streetRoom={root,cam,walk,vendor,piece,seek:-1,inspect:0}
 show('arcade')
}
function hallFrame(dt){
 const room=streetRoom,{root,cam,walk,vendor,piece}=room,t=performance.now()*.001
 let [f,r]=roomInput47()
 const oldX=shopX,oldZ=shopZ
 if(f||r)room.seek=-1
 let step=dt*4.1
 if(room.seek>=0){
  const [x,z]=gallerySpots[room.seek],d=Math.hypot(x-shopX,z-shopZ)
  if(d<.035){room.seek=-1;return visitAct('look')}
  f=(shopZ-z)/d;r=(x-shopX)/d;step=Math.min(step,d)
 }
 shopX=clamp(shopX+step*r,-2.99,2.99);shopZ=clamp(shopZ-step*f,-1.46,5.4)
 if(shopZ>5.26)return show('play')
 const travel47=shopStride47(oldX,oldZ)
 walk.root.position.set(shopX,0,shopZ)
 const yaw=f||r?Math.atan2(r,-f):Math.abs(shopX)>2?Math.sign(shopX)*pi/2:pi
 walk.root.rotation.y=faceSmooth(walk.root.rotation.y,yaw,1-Math.exp(-dt*10))
 walk.pose(shopWalk,dt?Math.min(1,travel47/(dt*4.1)):0,0,0,t)
 vendor.pose(0,0,0,0,t);vendor.head.rotation.y=shopX*.09;vendor.arms[1].rotation.z=.4+.14*sin(t*2)
 piece.rotation.y=sin(t*.49)*.61
 cam.aspect=camera.aspect;cam.position.set(shopX*.32,3.63,shopZ+(cam.aspect<.9?7:5.4))
 cam.lookAt(shopX*1.13,1.49,shopZ-1.86);cam.updateProjectionMatrix();renderer.render(root,cam)
}

// A vehicle has an arc-length coordinate on a closed left-hand circuit.
// The lanes run parallel and the two ends have turning circles.
const traffic=[],cityFleet=[]
function minibus(i){
 const root=group(),paint=[0x017879,0xbe422d,0x284582,0xe79a23][i%4],ink=0x1b303e
 rollingStock38(root,4)
 b(0,.66,0,1.49,.86,3.34,white);b(0,1.48,-.16,1.46,1.16,2.91,white)
 b(0,1.45,1.463,1.34,.79,.08,ink,0,0,-.21);b(0,1.52,-1.635,1.27,.62,.06,ink)
 b(0,2.11,-.13,1.54,.15,3.14,paint)
 // Visor, split windscreen, recessed grille and pressed metal number plates.
 b(0,1.95,1.42,1.54,.085,.34,paint)
 b(0,1.46,1.519,.034,.71,.043,ink,0,0,-.21)
 b(0,1.81,1.497,1.02,.172,.055,gold)
 // The destination strip uses the same geometry batch as the roof and grille.
 const glyphs=['0111010000100001000001110','1000110001111111000110001','0111010001111111000110001','1111010001111101000010000','0111010001111111000110001']
 for(let k=0;k<5;k++)for(let j=0;j<25;j++)if(glyphs[k][j]==='1')
  b((k*6+j%5-14)*.024,1.81+(2-Math.floor(j/5))*.023,1.532,.026,.025,.009,ink)
 for(const j of [-1,1]){
  b(j*.343,1.479,1.502,.598,.52,.022,0x225569,0,0,-.21)
  b(j*.34,1.638,1.486,.586,.055,.023,0x41748a,0,0,-.21)
  b(j*.31,1.211,1.595,.504,.028,.025,ink,0,.12)
 }
 b(-.34,1.384,1.553,.26,.27,.034,0x80462e,0,0,-.21)
 b(-.34,1.525,1.53,.307,.087,.043,ink,0,0,-.21)
 b(-.34,1.401,1.572,.244,.045,.012,ink)
 b(-.34,1.238,1.598,.382,.087,.02,paint)
 b(0,.76,1.69,.84,.25,.08,ink)
 for(const h of [.69,.76,.83])b(0,h,1.742,.78,.02,.036,0x97adb5)
 b(0,.76,1.768,.114,.118,.046,white)
 for(const j of [-1,1]){
  b(0,.47,j*1.782,.484,.135,.034,j>0?white:gold)
  b(0,.47,j*1.804,.34,.044,.018,ink)
  b(j*.331,1.13,1.614,.435,.032,.031,ink,0,.18)
  b(j*.74,1.8,1.175,.23,.05,.095,ink)
  b(j*.866,1.57,1.175,.072,.46,.082,ink)
  b(j*.84,1.42,1.065,.13,.17,.035,0x7eaaba)
  b(j*.59,1.056,-1.69,.16,.11,.043,0xf89c2b)
  b(j*.76,.65,0,.024,.048,3.16,paint)
  b(j*.73,2.081,-.14,.08,.09,3.06,ink)
 }
 b(0,1.85,-1.69,.62,.081,.054,red)
 b(0,1.02,-1.69,1.12,.122,.044,paint)
 b(0,1.54,-1.69,.055,.64,.056,ink)
 b(0,.4,1.69,1.47,.16,.16,ink);b(0,.4,-1.7,1.47,.16,.16,ink)
 for(let j of [-1,1]){
  b(j*.567,.79,1.69,.29,.22,.09,0xffffbd)
  b(j*.74,.92,0,.055,.19,3.34,paint)
  b(j*.84,1.42,1.18,.18,.23,.18,ink)
  b(j*.55,.79,-1.7,.2,.32,.09,red)
  for(let k=-1;k<=1;k++){
   if(j===1&&k===0)continue
   b(j*.75,1.51,-.12+k*.96,.05,.73,.84,0x21516a)
   b(j*.78,1.8,-.12+k*.96,.031,.066,.79,0x528298)
   b(j*.786,1.22,-.06+k*.96,.054,.143,.54,[0xf6a52a,0x49aa8d,0xc54832][k+1])
   b(j*.785,1.41,-.06+k*.96,.045,.37,.3,0x734331)
   b(j*.795,1.62,-.06+k*.96,.045,.14,.35,ink)
  }
 }
 soften38(root,body38);contactPatch38(root,2.67,5.1)
 root.visible=false
 return {model:root,...busKit40(root,paint)}
}
function roadPose(r,s){
 const {x,z,dx,dz,len,radius}=r,half=len+pi*radius,dir=s<half?1:-1,d=s%half
 const angle=Math.max(0,(d-len)/radius)
 const u=(dir>0?0:len)+dir*(Math.min(d,len)+radius*sin(angle)),v=dir*radius*cos(angle)
 return [x+u*dx+v*dz,z+u*dz-v*dx,Math.atan2(dx,dz)-angle+(dir<0?pi:0)]
}
function planTraffic(a){
 for(const v of cityFleet){v.model.visible=v.compact.visible=false;if(v.passenger){
  v.passenger.root.visible=v.passenger.shade.visible=v.exit49.root.visible=v.exit49.shade.visible=false
  for(const pole of v.signs49)pole.visible=false
 }}
 traffic.length=0;muteStreet()
 if(mode==='create'||a!==game.area)return
 const [cx,cz]=centre(a)
 function road(x,z,dx,dz,n,count,small=false){
  const radius=small?.73:1.06
  let best=0,first=0,start=0
  for(let i=0;i<=n*2;i++){
   const u=i*.5
   const clear=[-1,0,1].every(j=>{
    const v=j*(small?1.02:1.83),px=x+dx*u+dz*v,pz=z+dz*u-dx*v
    return free(px,pz)&&!seaAt(a,px,pz)
   })
   if(!clear)start=i+1
   else if(i-start>best){best=i-start;first=start*.5}
  }
  const margin=small?1.6:2.97,len=best*.5-2*margin
  if(len<3.4)return
  const path={x:x+(first+margin)*dx,z:z+(first+margin)*dz,len,dx,dz,radius}
  const span=2*(len+pi*radius)
  for(let i=0;i<count;i++){
   const k=traffic.length
   if(!cityFleet[k]){
    const van=minibus(k)
    const compact=auto.clone();scene.add(compact);compact.visible=false
    van.compact=compact
    trim42(van.model);trim42(compact)
    cityFleet.push(van)
   }
   const v=cityFleet[k],model=small||k%2?v.compact:v.model
   v.model.visible=v.compact.visible=false
   model.scale.setScalar(small?.58:model===v.compact?.84:.94)
   const s=(.29+i/count)*span%span,[px,pz,yaw]=roadPose(path,s)
   model.position.set(px,.064,pz);model.rotation.set(0,yaw,0,'YXZ')
   traffic.push({model,van43:model===v.model,brake43:false,blink43:0,pitch49:0,roll49:0,path,span,s,speed:0,cruise:small?2.14:3.1+.23*(k%3),x:px,z:pz,yaw,pause:0,stops:0,small})

  }
 }
 if(a<2){
  if(!a)road(0,17,0,-1,33,1,true)
  else road(-65,20,1,0,23,1,true)
 }else{
  road(cx,cz+(a===2?8:17),0,-1,riverPlace(a)?62:a===2?19:a===23?38:a===5||a===6||a>=17?21:30,a===23?4:riverPlace(a)?3:1)
  if(!riverPlace(a))road(cx+15.45,cz+streetAxis(a),1,0,19.4,2)
 }
}
// Keep vehicles clear of the active player, crossings, parked cars and queues.
function mustYield(v,x,z,extra=0){
 const dx=x-v.x,dz=z-v.z
 const lead=dx*sin(v.yaw)+dz*cos(v.yaw),side=dx*cos(v.yaw)-dz*sin(v.yaw)
 return lead>0&&lead<(v.small?1.6:2.36)+extra+v.speed*.67&&Math.abs(side)<(v.small?.84:1.12)+extra*.22
}
function roadOccupied(x,z){
 for(const v of traffic){
  const dx=x-v.x,dz=z-v.z
  if(!v.model.visible||Math.hypot(dx,dz)>=Math.hypot(game.x-v.x,game.z-v.z))continue
  if(Math.abs(dx*sin(v.yaw)+dz*cos(v.yaw))<(v.small?1.1:1.7)+(motor===3?1.15:.56)&&Math.abs(dx*cos(v.yaw)-dz*sin(v.yaw))<(v.small?.5:.84)+(motor===3?.7:.31))return true
 }
 return false
}
let roadAudio=null
function muteStreet(){if(roadAudio&&ctx)gain47(roadAudio.bus,0,.065)}
function passingSound(v,range){
 if(!sound||!ambientVol||!ctx||!ambience47||!v||submerged||document.hidden||mode!=='play'||range>17)return muteStreet()
 if(!roadAudio){
  const bus=ctx.createGain(),src=ctx.createBufferSource(),pan=ctx.createStereoPanner?.()||ctx.createGain(),buf=ctx.createBuffer(1,24000,24000)
  bus.gain.value=0
  const data=buf.getChannelData(0)
  let hiss=0
  for(let i=0;i<data.length;i++){
   const t=i*2*pi/24000
   hiss=.88*hiss+(Math.random()-.5)*.22
   data[i]=.24*sin(73*t+.19*sin(5*t))+.115*sin(146*t)+.068*sin(219*t)+.72*hiss
  }
  src.loop=true;src.buffer=buf;src.connect(pan).connect(bus).connect(ambience47);src.start()
  roadAudio={src,bus,pan}
 }
 const {src,bus,pan}=roadAudio,t=ctx.currentTime
 if(roadAudio.at47!==undefined&&t-roadAudio.at47<.065&&roadAudio.bus.mix47>0)return
 roadAudio.at47=t
 src.playbackRate.setTargetAtTime(.71+.145*v.speed,t,.11)
 pan.pan?.setTargetAtTime(clamp(((v.x-game.x)*camera.matrixWorld.elements[0]+(v.z-game.z)*camera.matrixWorld.elements[2])/7,-.94,.94),t,.11)
 gain47(bus,(1-range/17)**2*(.057+.019*v.speed),.1)
}
function streetCycle(dt){
 let nearestCar,range=Infinity
 for(let v of traffic){
  const {path,span}=v,half=span*.5,phase=v.s%half
  const bend=path.len-phase
  const bus=v.bus40
  const left=bus?((bus.next.s-v.s+span)%span||span):Infinity
  const desired=speed43(v,phase,left),previousSpeed=v.speed
  v.pause=Math.max(0,v.pause-dt)
  const rain=storm38.value
  v.speed+=clamp(desired-v.speed,-dt*7.8,dt*(2.48-.55*rain))
  // Bound the step by the real free space, including when a queue forms on a bend.
  for(const other of traffic){
   if(other.path!==path||other===v)continue
   const room=(other.s-v.s+span)%span-(v.small?2.42:3.93)
   if(dt>0&&v.speed*dt>room)v.speed=Math.max(0,room/dt)
  }
  const prev=v.s
  if(bus&&!bus.boarding&&dt>0&&left<=dt*v.speed+.002){
   v.s=bus.next.s;v.speed=0;bus.boarding=.001
  }else v.s=(v.s+dt*v.speed)%span
  if(prev<half&&v.s>=half||prev>v.s){v.stops++;v.pause=1.4+(v.stops%3)*.45}
  ;[v.x,v.z,v.yaw]=roadPose(path,v.s)
  const ease=-Math.expm1(-dt*7)
  const decel=dt>0?(previousSpeed-v.speed)/dt:0
  v.pitch49+=(clamp(decel*.005,-.014,.029)-v.pitch49)*ease
  v.roll49+=((bend<.28?-.018*v.speed:0)-v.roll49)*ease
  v.model.position.set(v.x,.07+.008*sin(v.s*6)*Math.min(1,v.speed),v.z)
  v.model.rotation.set(v.pitch49,v.yaw,v.roll49,'YXZ')
  v.brake43=desired===0||v.speed<previousSpeed-.003
  const blink=game.seconds%1<.49
  v.blink43=blink?(bus?.boarding||left<2.8?2:bend<2.45?-1:0):0
  const d=Math.hypot(game.x-v.x,game.z-v.z)
  v.model.visible=d<(quality===0?25:45)&&!coversPlayer(v.x,v.z)&&!submerged&&d>.89
  if(bus)service40(v,dt)
  if(d<range){range=d;nearestCar=v}
 }
 passingSound(nearestCar,range)
}

// Four neighbourhood shifts run on saved play time. A paused game keeps everyone in place.
function shiftNow(){
 const m=game.dayMinute
 if(m<0)return Math.floor(game.seconds/65)%4
 return m<360||m>=1020?3:m<540?0:m<720?1:2
}
function shiftText(){
 return [L('Abertura das bancas','Opening stalls'),L('Hora das entregas','Delivery round'),L('Pausa no bairro','Lunch break'),L('Regresso a casa','Heading home')][shiftNow()]
}
const streetNames18=['Lina','Juma','Ancha','Carlos','Rute','Ismael','Júlia','Nádia','Célio','Hawa','Tomé','Ivone','Adelino','Dina','Eusébio','Salma','Miro','Ernesto','Fina','Tânia','António','Sara','Ilda','Dário']
function localRoutine(p,i,len,dt){
 const shift=shiftNow(),job=i%4
 let w=p.day
 if(!w||w.lane!==ways[i]){
  w=p.day={lane:ways[i],d:(i*3.63+.4)%len,dir:i%2?1:-1,rest:0,job,name:streetNames18[(i+game.area*5)%24]}
 }
 const working=job===shift
 const pace=([1.02,1.31,.81,1.12][shift]+.05*(i%4))*(1+.26*Math.max(0,storm38.value-.37))
 if(mode==='play'&&dt){
  if(yield42(w,len,dt))return w
  const [x,z,dx,dz]=w.lane
  if(queue49(x+dx*w.d/len,z+dz*w.d/len,w.dir*dx,w.dir*dz)){
   w.rest=Math.max(w.rest,.28);return w
  }
  w.rest=Math.max(0,w.rest-dt)
  if(!w.rest){
   w.d=clamp(w.d+dt*w.dir*pace,0,len)
   if(w.d===0||w.d===len){
    w.dir*=-1
    w.rest=storm38.value>.37?.55+.12*(i%4):working?1.12:shift===2?6+i%6:shift===3&&w.d===0?9+i%5:2.14+.34*(i%5)
   }
  }
 }
 return w
}
function neighbourCard(p){
 const w=p.day,a=game.area
 const words=[
  L('Estou a montar a banca. Chega cedo e ainda me apanhas a escolher a fruta.','I am setting up the stall. Come early and you will catch me sorting the fruit.'),
  L('Hoje faço as entregas. Já deixei uma caixa à porta de ','On delivery duty today. I just dropped a crate off at ')+hallName()+'.',
  L('Parei para comer. Se tiveres uns minutos, vai conversar com ','I stopped for lunch. If you have a few minutes, go and chat with ')+quarters[a][2]+'.',
  L('Vou a caminho de casa. Ainda quero passar por ','On my way home. I still want to stop by ')+hallName()+'.'
 ]
 return panel(w.name+' · '+shiftText(),speech((w.met48?L('Que bom ver-te outra vez! ','Good to see you again! '):'')+(storm38.value>.37?L('Vou apressar o passo antes que a chuva aperte.','I’ll hurry before the rain gets heavier.'):words[shiftNow()]))+
 invitations70(p)+(w.met48?'':btn('rua-hello48',L('Cumprimentar','Say hello'),'full'))+'<p class="mini">'+(hasPrint()?L('Já tens o nosso postal!','You have our postcard!'):hallName()+' · '+quarters[a][2])+'</p>'+row(closeCard(),btn('hall-local',L('Mostrar no mapa','Show on map'),'gold')),'dialog')
}

// Fittings supplied with a house can be copied as part of a room. They never
// consume or refund the player's crafted stock. Low bits still hold finish and yaw.
const FITTED=512,SWITCHED_OFF=1024
const fitted=p=>p[3]>=9&&!!(p[4]&FITTED)
const handcrafted=p=>p[3]>=9&&!fitted(p)
const houseDefaults=()=>({layout:1,roof:0,wall:11,tiles:2,furniture:1,light:1})
let homePlan=houseDefaults()
function homeName(){return homePlan.layout===2?L('Casa sobre pés','House on stilts'):homePlan.layout?L('Casa do Pomar','Orchard house'):L('Estúdio','Studio')}
function homePieces(){
 const {layout,roof,wall,tiles,furniture,light}=homePlan
 const r=layout?3:2,d=layout?5:4,entry=layout?-1:0,out=[]
 const add=(x,y,z,t,dye=0,shape=0,turn=0)=>{
  out.push([x,y,z,t,(t>=9?FITTED:shape*64)+dye*4+turn])
 }
 for(let z=-d;z<=0;z++)for(let x=-r;x<=r;x++){
  const edge=Math.abs(x)===r,front=z===0,end=z===-d,divide=layout&&x===0&&!front&&!end
  const door=front&&x===entry||divide&&z===-2
  const windowCell=edge&&z===-2||end&&Math.abs(x)===1||front&&x===(layout?2:1)
  if(edge||front||end||divide){
   const turn=edge||divide?1:0
   if(door)add(x,0,z,9,4,0,turn)
   else{
    add(x,0,z,7,wall)
    if(windowCell)add(x,1,z,10,4,0,turn)
    else add(x,1,z,7,wall)
   }
   add(x,2,z,7,wall)
  }else{
   let t=15,dye=1,turn=0
   if(furniture){
    if(x===1&&z===1-d){t=17;dye=4}
    if(x===-r+1&&z===1-d){t=11;dye=7}
    if(x===-r+1&&z===2-d){t=13;dye=2;turn=2}
    if(layout&&x===2&&z===1-d){t=14;dye=7}
    if(layout&&x===2&&z===-1){t=16;dye=3}
    if(x===entry&&z===-1)dye=4
   }
   add(x,0,z,t,dye,0,turn)
   if(light&&z===-2&&(layout?Math.abs(x)===1:x===0))add(x,2,z,12,light===1?10:11)
  }
  if(roof===0){
   const h=r-Math.abs(x)
   for(let j=0;j<h;j++)add(x,3+j,z,7,front||end?wall:tiles)
   add(x,3+h,z,6,tiles,x?5:1,x<0?3:1)
  }else if(roof===1){
   add(x,3,z,7,tiles,1)
   if(edge||front||end)add(x,4,z,7,wall,4,edge?1:0)
  }
 }
 if(layout===2){
  // A one-unit deck, an open doorway and ramp. Reflect the room plan chosen for Célia.
  const sign=game.bedroom===2?-1:1
  const lifted=out.filter(p=>p[3]!==9).map(([x,y,z,t,s])=>[sign*x,y+1,z,t,s])
  for(let z=-d;z<=0;z++)for(let x=-r;x<=r;x++)lifted.push([x,0,z,0,8*64+28])
  lifted.push([sign*entry,0,1,0,9*64+28])
  return lifted
 }
 return out
}
function homeSketch(pieces){
 const col=i=>'#'+glazes[i].toString(16).padStart(6,'0')
 const {layout,wall,tiles}=homePlan
 const r=layout?3:2,d=layout?5:4,ox=114,oy=158
 let cells='',lights=''
 for(const [x,h,z,t,s] of pieces){
  const y=h-(layout===2?1:0)
  const u=ox+x*25,v=oy+z*25
  const rect=(a,b,w,h,c)=>'<rect x="'+(u+a)+'" y="'+(v+b)+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
  if(y===2&&t===12)lights+='<circle cx="'+u+'" cy="'+v+'" r="6" fill="'+col((s>>2)&15)+'" stroke="#804220" stroke-width="2"/>'
  if(y===1&&t===10)cells+=s&1?rect(-3,-11,6,22,'#1daaa8'):rect(-11,-3,22,6,'#1daaa8')
  if(y!==0)continue
  cells+=rect(-12,-12,24,24,t===7?col(wall):t===9?'#195353':'#bb976c')
  if(t===9)cells+=(s&1)?rect(-2,-12,4,24,'#ffc238'):rect(-12,-2,24,4,'#ffc238')
  if(t===15&&((s>>2)&15)===4)cells+=rect(-8,-9,16,18,col(4))
  if(t>=11&&t!==15)cells+=rect(-9,-9,18,18,col((s>>2)&15))+(t===17?rect(-6,-7,12,5,'white'):'')
 }
 const door=ox+(layout===2&&game.bedroom===2?25:layout?-25:0)
 return '<svg viewBox="0 0 228 198" role="img" aria-label="'+L('Planta vista de cima','Floor plan')+'"><rect x="'+(ox-r*25-15)+'" y="'+(oy-d*25-15)+'" width="'+(r*50+30)+'" height="'+(d*25+30)+'" fill="'+col(tiles)+'"/>'+cells+lights+'<path d="M'+door+' 176l7 8h-4v8h-6v-8h-4Z" fill="#ffc238"/></svg>'
}
function housePanel(){
 const items=homePieces(),cfg=homePlan
 const option=(name,label,values)=>'<div class="hOption"><strong>'+label+'</strong><div>'+values.map((v,i)=>btn('b-h-'+name+i,v,cfg[name]===i?'gold':'')).join('')+'</div></div>'
 const colours=(name,title)=>'<div class="hOption"><strong>'+title+' · '+glazeNames()[cfg[name]]+'</strong><div>'+[11,1,3,2,4,5,6,8].map(i=>'<button data-act="b-h-'+name+i+'" aria-label="'+title+' · '+glazeNames()[i]+'" style="background:#'+glazes[i].toString(16).padStart(6,'0')+'" class="homeColour '+(cfg[name]===i?'chosen':'')+'">'+(cfg[name]===i?'✓':'')+'</button>').join('')+'</div></div>'
 const left=1000-game.blocks.length
 return panel(L('Planta da casa','House plan'),'<div class="homeGrid"><div class="sketch">'+homeSketch(items)+'<b>'+homeName()+' · '+(cfg.layout===2?'7 × 7':cfg.layout?'7 × 6':'5 × 5')+'</b><small>'+items.length+' '+L('peças','pieces')+' · '+left+' '+L('disponíveis','available')+'</small><small>'+L('A seta indica a entrada.','The arrow marks the entrance.')+'</small></div><div>'+
 option('layout',L('Divisões','Rooms'),[L('Estúdio','Studio'),L('Sala e quarto','Living room & bedroom'),...(game.errands&4096?[L('Sobre pés','On stilts')]:[])])+
 option('roof',L('Cobertura','Roof'),[L('Duas águas','Gable'),L('Plana','Flat'),L('Sem tecto','Open')])+
 colours('wall',L('Paredes','Walls'))+(cfg.roof===2?'':colours('tiles',L('Telhado','Roof colour')))+
 option('furniture',L('Mobiliário','Furniture'),[L('Vazia','Empty'),L('Mobilada','Furnished')])+
 option('light',L('Iluminação','Lighting'),[L('Sem luz','None'),L('Quente','Warm'),L('Branca','White')])+
 '</div></div><p class="homeHelp">'+L('Escolhe «Ir ao Pomar» para procurar espaço livre. Confirma com E no terreno. Sai com G. Junto da mobília, usa E ou Q para dormir, comer e guardar provisões.','Orchard finds a free site. Confirm on site with E. Exit with G. Near furniture use E or Q to sleep, eat and store supplies.')+'</p>'+
 row(btn('b-tools',L('Voltar','Back')),btn('b-manual',L('Posicionar','Aim manually')),btn('b-orchard',L('Ir ao Pomar','Go to Orchard'),'gold')),'center housePanel')
}
function homeAction(a){
 if(a==='house'){originCell=null;return show('houseplan')}
 if(mode!=='houseplan')return
 const change=/^h-(layout|roof|wall|tiles|furniture|light)(\d+)$/.exec(a)
 if(change){
  const name=change[1],value=Number(change[2])
  if(['wall','tiles'].includes(name)?[11,1,3,2,4,5,6,8].includes(value):value<=(['light','roof'].includes(name)||name==='layout'&&(game.errands&4096)?2:1))homePlan[name]=value
  return show('houseplan')
 }
 if(!['manual','orchard'].includes(a))return
 const prev=brush,rot=quarterTurn
 brush=10;quarterTurn=0;originCell=null;previewKey=''
 if(a==='manual')return show('play')
 // Search without moving the player or saving a trip until we have a valid site.
 const offsets=[-4,4,-3,3,-2,2,-1,1,0,-5,5]
 let site=null
 for(const z of [16,17,15,18,14]){
  for(const offset of offsets){
   if(homePlan.layout===2&&z>17)continue
   const x=-58+offset,eyeZ=z+5.6
   if(occupied(x,eyeZ)||blockers.some(o=>Math.abs(x-o.x)<o.w/2+.30&&Math.abs(eyeZ-o.z)<o.d/2+.30))continue
   const cells=stampPieces([x,0,z])
   if(!editError(cells,1,x,eyeZ)&&!game.blocks.some(p=>p[0]===x&&p[2]>z&&p[2]<eyeZ&&p[1]<3)){
    site=[x,eyeZ];break
   }
  }
  if(site)break
 }
 if(!site){
  brush=prev;quarterTurn=rot
  return note(homePieces().length+game.blocks.length>1000?L('Limite de 1 000 peças.','1,000 piece limit.'):L('Sem espaço livre no Pomar. Experimenta o estúdio.','No clear site in the Orchard. Try the studio.'))
 }
 if(game.area!==1)travel(1)
 building=true;waypoint=-1;game.x=site[0];game.z=site[1];game.yaw=0;tilt=Math.atan2(1.78,5.6)
 save();show('play');note(L('E confirma a casa · T roda · Q altera','E confirms · T rotates · Q edits'))
}
function houseLight(){
 let closest=3.6,bulb=null
 for(const p of game.blocks)if(p[3]===12&&fitted(p)){
  const d=Math.hypot(game.x-p[0],game.z-p[2])
  if(d<closest){closest=d;bulb=p}
 }
 return bulb
}
function switchLight(){
 if(building||riding||mode!=='play')return
 const p=houseLight();if(!p)return
 p[4]^=SWITCHED_OFF
 rebuildBlocks();tone(320,.06,.05);keep('play',p[4]&SWITCHED_OFF?L('Luz apagada','Light off'):L('Luz acesa','Light on'))
}

// Domestic furniture belongs to the existing construction grid. Reserve counts
// belong to the save slot so editing or copying a shelf never moves its contents.
const cupboardKeys=['meals','meds','wood','clay','fibre']
const bagLimits=[20,20,12,6,6]
const reserveCount=bag=>bag.reduce((a,b)=>a+b,0)
function roomItems(){
 if(building||riding||swimming())return []
 const list=[],seen=new Map()
 for(const [x,y,z,type] of game.blocks){
  if(y!==0&&!(y===1&&deckCells.get(x*256+z)>>6===8&&deckLevel(game.x,game.z)>.85)||![11,13,14,17].includes(type))continue
  const dx=x-game.x,dz=z-game.z,d=Math.hypot(dx,dz)
  if(d>1.85||d>=(seen.get(type)??Infinity))continue
  // Sample the grid up to, but not including, the target piece.
  let clear=true
  for(let j=1;j<=16;j++){
   const u=Math.round(game.x+dx*j/16),v=Math.round(game.z+dz*j/16)
   if(u===x&&v===z)break
   if(busy.has(u*256+v)){clear=false;break}
  }
  if(clear)seen.set(type,d)
 }
 for(const [type,d] of seen){
  const title=type===17?L('Dormir','Sleep'):type===14?L('Abrir estante','Open shelf'):type===13?L('Descansar','Rest'):L('Comer à mesa','Eat at table')
  list.push({id:'room-'+type,title,d})
 }
 return list.sort((a,b)=>a.d-b.d)
}
function clockText(m=game.dayMinute){
 const digits=n=>String(Math.floor(n)).padStart(2,'0')
 return digits(m/60)+':'+digits(m%60)
}
function tickClock(dt){
 const g=game
 if(g.dayMinute<0)return
 const last=Math.floor(g.dayMinute)
 g.dayMinute=(g.dayMinute+dt)%1440
 if(last!==Math.floor(g.dayMinute)){
  const face=by('dayClock')
  if(face)face.textContent=clockText()
  setDistrictLight()
 }
}
function houseStatus(){
 const g=game
 return '<div class="homeStats">'+[L('Saúde','Health'),L('Energia','Energy'),L('Alimento','Food')].map((s,i)=>{
  const amount=Math.ceil([g.hp,g.energy,g.food][i])
  return '<div>'+s+' <b>'+amount+'%</b><i><em style="width:'+amount+'%"></em></i></div>'
 }).join('')+'</div>'
}
const cupboardLabels=()=>[L('Refeições','Meals'),L('Pensos','Dressings'),...supplyNames()]
const roomModes={17:'bedtime',11:'dining',13:'resting',14:'cupboard'}
function roomPage(n){
 const g=game
 if(!Object.values(roomModes).includes(n))return ''
 const heading='<div class="homeKicker">'+region()+(g.dayMinute>=0?' · '+clockText():'')+'</div>'
 const sheet=(title,content)=>panel(title,heading+content+btn('play',L('Voltar ao jogo','Back to game'),'full'),'center homeLife')
 if(n==='bedtime'){
  const names=[L('Amanhecer','Dawn'),L('Meio-dia','Noon'),L('Entardecer','Dusk'),L('Meia-noite','Midnight')]
  const choices=[360,720,1080,0].map((m,i)=>btn('room-wake'+i,'<span class="horizon sky'+i+'"><i></i></span><strong>'+clockText(m)+'</strong><small>'+names[i]+'</small>')).join('')
  return sheet(L('A que horas queres acordar?','When do you want to wake up?'),houseStatus()+
   '<div class="wakeGrid">'+choices+'</div><p class="mini">'+L('Dormir repõe a energia, recupera até 15 pontos de saúde e gasta 8 de alimento. Depois de acordares, cada segundo de exploração vale um minuto no jogo.','Sleep restores energy and up to 15 health for 8 food. After waking, every second of exploration advances the clock by one minute.')+'</p>'+
   (g.dayMinute<0?'':btn('room-regional',L('Voltar à luz habitual de cada zona','Restore local lighting'),'full')))
 }
 if(n==='cupboard'){
  const total=reserveCount(g.reserve)
  const item=(id,label,enabled)=>'<button data-act="room-'+id+'"'+(enabled?'':' disabled')+'>'+label+'</button>'
  const rows=cupboardKeys.map((key,i)=>'<div class="storageRow"><span>'+cupboardLabels()[i]+'</span><b>'+g[key]+'</b><b>'+g.reserve[i]+'</b>'+
   item('put'+i,L('Guardar','Store'),total<30&&g[key]>0)+item('take'+i,L('Retirar','Take'),g.reserve[i]>0&&g[key]<bagLimits[i])+'</div>').join('')
  return sheet(L('Estante','Shelf')+' · '+total+'/30','<div class="storageRow storageHead"><span>'+L('Artigo','Item')+'</span><span>'+L('Saco','Bag')+'</span><span>'+L('Casa','Home')+'</span></div>'+rows+
   '<p class="mini">'+L('Cada toque transfere uma unidade. Todas as tuas estantes partilham a mesma reserva. Se desmontares a última, basta colocar outra para recuperar o acesso.','Each tap moves one item. All shelves share this reserve. If you remove the last shelf, place another to regain access.')+'</p>')
 }
 if(n==='dining')return sheet(L('À mesa','At the table'),houseStatus()+
  '<p>'+L('Uma refeição à mesa repõe a energia e recupera até 60 pontos de alimento e 10 de saúde.','A sit-down meal restores energy, up to 60 food and 10 health.')+'</p>'+
  btn('room-eat',L('Comer da mochila','Eat from bag')+' · '+g.meals,'gold full')+
  (g.reserve[0]?btn('room-serve',L('Servir da reserva','Serve from storage')+' · '+g.reserve[0],'full'):''))
 return sheet(L('Pausa na cadeira','Take a seat'),houseStatus()+'<p>'+L('Recupera a energia sem gastar provisões nem mudar a hora.','Recover your energy without using supplies or changing the time.')+'</p>'+btn('room-rest',L('Descansar','Rest'),'gold full'))
}
function roomAct(a){
 const g=game
 if(mode==='play'&&roomModes[a]&&roomItems().some(c=>c.id==='room-'+a))return show(roomModes[a])
 const type=Object.keys(roomModes).find(k=>roomModes[k]===mode)
 if(!type||!roomItems().some(c=>c.id==='room-'+type))return
 function finish(msg){
  save();show('play');note(msg);chime(true)
 }
 if(mode==='cupboard'&&/^(put|take)[0-4]$/.test(a)){
  const i=Number(a.slice(-1)),key=cupboardKeys[i],put=a.startsWith('put')
  if(put?(g[key]<1||reserveCount(g.reserve)>=30):(!g.reserve[i]||g[key]>=bagLimits[i]))return
  const delta=put?1:-1
  g[key]-=delta;g.reserve[i]+=delta
  const scroll=document.querySelector('.homeLife')?.scrollTop||0
  save();show('cupboard')
  const el=document.querySelector('.homeLife')
  if(el)el.scrollTop=scroll
  tone(put?380:520,.07,.04)
  return
 }
 if(mode==='bedtime'){
  if(a==='regional'){
   g.dayMinute=-1;setDistrictLight()
   return finish(L('Luz regional reposta','Local lighting restored'))
  }
  if(!/^wake[0-3]$/.test(a))return
  if(g.food<=8)return note(L('Come antes de dormir.','Eat before sleeping.'))
  g.dayMinute=[360,720,1080,0][Number(a.slice(-1))]
  g.energy=100;tired=false;g.hp=Math.min(100,g.hp+15);g.food-=8
  setDistrictLight()
  return finish(L('Acordaste às ','You woke up at ')+clockText())
 }
 if(mode==='resting'&&a==='rest'){
  g.energy=100;tired=false
  return finish(L('Energia recuperada','Energy restored'))
 }
 if(mode==='dining'&&(a==='eat'||a==='serve')){
  if(g.food>=99&&g.hp>=100&&g.energy>=99)return note(L('Já estás bem. Guarda a refeição.','You are full. Save the meal.'))
  if(a==='serve'?!g.reserve[0]:!g.meals)return note(L('Sem refeições. Podes comprá-las nas lojas.','No meals. Buy some at the shops.'))
  if(a==='serve')g.reserve[0]--;else g.meals--
  g.food=Math.min(100,g.food+60);g.energy=100;g.hp=Math.min(100,g.hp+10);tired=false
  return finish(L('Refeição servida','Meal served'))
 }
}


// A missing fifth field is the original cube or furniture, facing forward.
// Two low bits are quarter turns, next four the finish, high bits the profile.
const glazes=[0,0xf4deb2,0xb3402c,0xdf842e,0x0b8277,0x205597,0x5e8537,0x784331,0x293148,0xdb6282,0xfaca3d,0xfffaf2]
const glazeNames=()=>en?['Natural','Sand','Hibiscus','Clay','Lagoon','Indigo','Leaf','Coffee','Night','Coral','Sun','Pearl']:['Natural','Areia','Hibisco','Argila','Lagoa','Índigo','Folha','Café','Noite','Coral','Sol','Pérola']
const profileNames=()=>en?['Cube','Slab','Steps','Column','Fence','Roof','Lattice','Mosaic','Stilts','Ramp']:['Cubo','Laje','Degraus','Coluna','Cerca','Telhado','Treliça','Mosaico','Pilares','Rampa']
const brushNames=()=>en?['Single','Line','Floor','Wall','Paint','Sample','Copy area','Paint area','Paste','Designs']:['Peça','Linha','Piso','Parede','Pintar','Copiar','Copiar área','Pintar área','Colar','Modelos']
let brush=0,profile=0,glaze=0,quarterTurn=0,bandHeight=3,originCell=null,blueprint=[],previewKey='',editSession=null
const undoStack=[],redoStack=[],blueGhost=group(),glassPreview=new T.MeshBasicMaterial({transparent:true,opacity:.53,depthWrite:false})
const anchorGlow=new T.LineSegments(new T.EdgesGeometry(cube),new T.LineBasicMaterial({color:0xffb718,depthTest:false}))
anchorGlow.visible=blueGhost.visible=false;scene.add(anchorGlow)
const validFinish=(t,n)=>Number.isInteger(n)&&n>=0&&n<2048&&((n>>2)&15)<glazes.length&&
 (t<9?n<640:n<64||(n&~63)===FITTED||t===12&&(n&~63)===(FITTED|SWITCHED_OFF))
function blockStyle(t){return quarterTurn+glaze*4+(t<9?profile*64:0)}
function startTools(){
 if(editSession!==game){
  homePlan=houseDefaults();editSession=game;pattern=[];modelId=0;undoStack.length=redoStack.length=0;glaze=quarterTurn=profile=0;bandHeight=3
 }
 originCell=null;brush=0;previewKey='';anchorGlow.visible=blueGhost.visible=false
}
function toolPanel(n){
 if(n==='houseplan'&&building)return housePanel()
 if(n!=='design'||!building)return ''
 const choices=(names,prefix,value)=>'<div class="builderChoices">'+names.map((item,j)=>btn('b-'+prefix+j,item,j===value?'gold':'')).join('')+'</div>'
 return panel(L('Caixa de ferramentas','Builder’s kit'),
 '<div class="tools18"><b>'+materialName(materialIndex)+' · '+(quarterTurn*90)+'°</b>'+
 btn('b-house',L('Casas · Escolher planta','Houses · Choose a plan'),'homeOpen')+
 choices(brushNames(),'brush',brush)+
 (brush===9?choices(modelNames(),'model',modelId):'')+
 '<p>'+[L('Coloca uma peça com E. R remove.','Place with E. R removes.'),L('Com E marca o início e o fim da linha.','Press E at the first and last points.'),L('Escolhe dois cantos opostos com E.','Pick opposite corners with E.'),L('Marca as duas pontas da base. A parede sobe automaticamente.','Set both ends of the base. The wall grows upwards.'),L('Aponta para uma peça tua e aplica a cor com E.','Aim at your own piece and apply a colour with E.'),L('Aponta e usa E para copiar material, forma, cor e orientação.','Press E to copy material, shape, colour and orientation.'),
 L('Usa E em duas peças nos cantos opostos. Inclui a altura que queres copiar.','Use E on two pieces at opposite corners, including the height to copy.'),
 L('Escolhe a cor e marca duas peças opostas com E. A caixa mostra a área.','Pick a colour and mark opposite pieces with E. The box shows the area.'),
 L('T roda o conjunto. E coloca uma cópia. Podes repetir.','T rotates the group. E places a copy. Repeat to place more.'),
 L('Escolhe o modelo, a cor e o material da primeira barra. T roda. E coloca.','Pick a design, finish and first-belt material. T rotates. E places it.'),L('E coloca a casa. T roda. Abre Casas para mudar a planta.','E places the house. T rotates. Open Houses to edit the layout.')][brush]+'</p>'+
 (brush===3?row(btn('b-less','−'),'<b>'+L('Altura','Height')+' '+bandHeight+'</b>',btn('b-more','+')):'')+
 (brush>=4?'':game.belt?'<p>'+L('As peças da bancada mantêm a sua forma.','Crafted furniture keeps its shape.')+'</p>':choices(profileNames(),'shape',profile))+
 ([5,6,8,10].includes(brush)?(brush===8?'<p>'+L('Peças copiadas','Copied pieces')+' · '+pattern.length+'</p>':''):'<p>'+L('Acabamento','Finish')+' · '+glazeNames()[glaze]+'</p><div class="dyes">'+glazes.map((c,i)=>'<button aria-label="'+glazeNames()[i]+'" style="background:#'+(c||palette[materialIndex]).toString(16).padStart(6,'0')+'" data-act="b-dye'+i+'" class="'+(glaze===i?'picked':'')+'">'+(i===0?'∅':glaze===i?'✓':'')+'</button>').join('')+'</div>')+
 '<small>'+L('T roda · U desfaz · Y refaz · X cancela a marca. Lotes na Ilha, no Pomar e em Entreáguas.','T rotates · U undoes · Y redoes · X clears the anchor. Plots on the Island, at the Orchard and in Entreáguas.')+'</small></div>'+
 row(btn('b-turn','↻ 90°'),btn('b-land',L('Terrenos','Plots')),btn('play',L('Construir','Build'),'gold')))
}
function builderAction(a){
 if(!building)return
 if(a==='tools'){originCell=null;return show('design')}
 if(a==='house'||mode==='houseplan')return homeAction(a)
 if(a==='undo'||a==='redo')return replayEdit(a==='redo')
 if(a==='drop'){originCell=null;return show('play')}
 if(a==='copy'&&mode==='play'){blockAim();return samplePiece()}
 if(a==='land')return show('parcels')
 if(mode==='parcels'&&/^jump[012]$/.test(a)){
  const id=Number(a[4])
  const target=[[0,14.8],[-57,19.65],[57,-2.93]][id]
  if(game.area!==id)travel(id)
  const [x,z]=target
  if(free(x,z)){game.x=x;game.z=z;game.yaw=id===0?-.8:0}
  else if(id===2)townSpawn()
  building=true;originCell=null;waypoint=-1;tilt=.56;save();return show('play')
 }
 if(a==='turn')quarterTurn=(quarterTurn+1)%4
 else if(mode==='design'){
  if(a==='brush8'&&!pattern.length)return note(L('Usa Copiar área primeiro.','Use Copy area first.'))
  if(/^brush[0-9]$/.test(a)){
   brush=Number(a.slice(5))
   if(brush===9&&game.belt){game.belt=0;materialIndex=0}
  }
  if(/^model[0-2]$/.test(a))modelId=Number(a.slice(5))
  if(/^shape[0-9]$/.test(a))profile=Number(a.slice(5))
  if(/^dye([0-9]|1[01])$/.test(a))glaze=Number(a.slice(3))
  if(a==='more'||a==='less')bandHeight=clamp(bandHeight+(a==='more'?1:-1),1,8)
 }
 shadeKey=-1;return show(mode==='design'?'design':'play')
}
function parcelPanel(n){
 if(n!=='parcels'||!building)return ''
 return panel(L('Ir para um terreno','Visit a plot'),'<p>'+L('Deslocação directa e gratuita. Manténs a missão e as tuas obras. No Pomar tens o maior espaço.','Free direct travel. Your mission and builds are kept. The Orchard has the largest site.')+'</p>'+[0,1,2].map(i=>btn('b-jump'+i,region(i),'full')).join('')+btn('b-tools',L('Voltar','Back')))
}
function samplePiece(){
 const p=game.blocks[hitIndex]
 if(!p)return note(L('Aponta para uma peça tua.','Aim at one of your pieces.'))
 const n=p[4]||0
 materialIndex=p[3];game.belt=Number(materialIndex>=9);quarterTurn=n&3;glaze=(n>>2)&15;profile=materialIndex<9?n>>6:0
 brush=0;originCell=null;shadeKey=-1;show('play');note(materialName(materialIndex)+' · '+glazeNames()[glaze])
}
function planPieces(cell){
 if(!cell)return []
 const [x,y,z,t]=cell,s=blockStyle(t)
 const piece=(x,y,z)=>s?[x,y,z,t,s]:[x,y,z,t]
 if(!originCell||brush===0)return [piece(x,y,z)]
 const [u,v,w]=originCell,dx=x-u,dz=z-w
 const nx=Math.abs(dx),nz=Math.abs(dz),out=[]
 if(nx>16||nz>16)return []
 if(brush===2){
  for(let j=0;j<=nx;j++)for(let k=0;k<=nz;k++)out.push(piece(u+j*Math.sign(dx),v,w+k*Math.sign(dz)))
 }else{
  for(let j=0;j<=Math.max(nx,nz);j++)for(let k=0;k<(brush===3?bandHeight:1);k++){
   out.push(piece(u+(nx>=nz?j*Math.sign(dx):0),v+k,w+(nz>nx?j*Math.sign(dz):0)))
  }
 }
 return out
}
function editError(cells,area=game.area,px=game.x,pz=game.z){
 if(area>2)return L('Q → Terrenos · escolhe onde construir','Q → Plots · choose a building site')
 if(brush===9&&game.belt)return L('Z · Usa a primeira barra.','Z · Use the first belt.')
 if(!cells.length)return L('Aponta para um terreno verde.','Aim at a green plot.')
 if(cells.length+game.blocks.length>1000)return L('Limite de 1000 peças.','1,000 piece limit.')
 const supplies=game.stock.slice(),filled=new Set()
 const key=(x,y,z)=>(x*256+z)*16+y
 for(const [x,y,z,t] of game.blocks){
  filled.add(key(x,y,z))
  if(t===9)filled.add(key(x,1,z))
 }
 for(const p of cells){
  const [x,y,z,t]=p
  if(handcrafted(p)&&--supplies[t-9]<0)return L('Falta uma peça','Missing item')+' · '+materialName(t)+' · K'
  if(!goodBlock(p)||blockers.some(o=>Math.abs(x-o.x)<o.w*.5+.49&&Math.abs(z-o.z)<o.d*.5+.49))return L('Fora do terreno ou sobre um obstáculo.','Off plot or blocked.')
  if(y<3&&Math.abs(px-x)<.82&&Math.abs(pz-z)<.82)return L('Dá um passo atrás.','Step back.')
  if(t===9&&(y!==0||filled.has(key(x,1,z))))return L('Reserva dois espaços para a porta.','Leave two cells for a door.')
  if(filled.has(key(x,y,z)))return L('Espaço ocupado.','Space occupied.')
  filled.add(key(x,y,z))
  if(t===9)filled.add(key(x,1,z))
 }
 return ''
}
// Groups use the original pieces, so saves stay readable by 0.18.
let pattern=[],modelId=0
const modelNames=()=>en?['Veranda','Market stall','Gateway']:['Varanda','Banca','Pórtico']
function designPieces(){
 const list=[],body=materialIndex<9?materialIndex:0
 const add=(x,y,z,shape,dye=glaze,angle=0,t=body)=>list.push([x,y,z,t,shape*64+dye*4+angle])
 // The centre of the front edge is the pivot. The player faces -Z at yaw zero.
 if(modelId===2){
  for(const side of [-1,1])for(let h=0;h<3;h++)add(side,h,0,3)
  for(let i=-1;i<=1;i++)add(i,3,0,6,i?glaze:10)
  return list
 }
 const back=modelId===0?-2:-1
 for(const side of [-1,1]){
  for(let h=0;h<3;h++)add(side,h,back,3)
  if(modelId===0){
   for(let h=0;h<3;h++)add(side,h,0,3)
   add(side,0,-1,4,glaze,1)
  }else add(side,0,0,0)
 }
 for(let x=-1;x<=1;x++){
  for(let z=back;z<=0;z++)add(x,3,z,1,modelId===1&&x===0?11:glaze)
  if(modelId===0){if(!x)add(x,0,-1,7,glaze,0,7)}
  else add(x,2,0,6,x===0?11:glaze)
 }
 if(modelId===0)return list
 add(0,0,0,0,1)
 return list
}
function stampPieces(cell){
 if(!cell)return []
 const [u,v,w]=cell,turn=quarterTurn
 return (brush===10?homePieces():brush===8?pattern:designPieces()).map(([x,y,z,t,s=0])=>{
  const [a,b]=[[x,z],[z,-x],[-x,-z],[-z,x]][turn]
  return [u+a,v+y,w+b,t,(s&~3)|((s+turn)&3)]
 })
}
function selectedPieces(end){
 if(!end)return []
 if(!originCell)return [end]
 return game.blocks.filter(p=>originCell.every((a,i)=>(p[i]-a)*(p[i]-end[i])<=0))
}
function boxPreview(end){
 const start=originCell||end
 anchorGlow.visible=!!start
 if(!start)return
 const [x,y,z]=start,[a,b,c]=end||start
 anchorGlow.scale.set(Math.abs(a-x)+1.02,Math.abs(b-y)+1.02,Math.abs(c-z)+1.02)
 anchorGlow.position.set((a+x)/2,(b+y+1)/2,(c+z)/2)
 anchorGlow.renderOrder=10
}
function groupAction(){
 if(brush>=8){
  const error=editError(blueprint)
  if(error)return note(error)
  if(brush===10){
   commitEdit([],blueprint)
   if(homePlan.layout===2)return note(L('G sai da construção · Sobe pela rampa','G exits build mode · Walk up the ramp'))
    return note(L('G sai da construção · E abre a porta · R muda a luz','G exits build mode · E opens the door · R toggles the light'))
  }
  return commitEdit([],blueprint)
 }
 const end=game.blocks[hitIndex]
 if(!end)return note(L('Aponta para uma peça tua.','Aim at one of your pieces.'))
 if(!originCell){originCell=end.slice(0,3);show('play');return blockAim()}
 const items=selectedPieces(end)
 if(brush===7){
  const changed=items.filter(p=>(((p[4]||0)>>2)&15)!==glaze)
  if(!changed.length)return note(L('Essa cor já está aplicada. X cancela.','Already painted. X cancels.'))
  return commitEdit(changed,changed.map(([x,y,z,t,s=0])=>[x,y,z,t,(s&~60)|glaze*4]))
 }
 const [u,v,w]=originCell
 const floor=Math.min(v,end[1])
 pattern=items.map(([x,y,z,t,s=0])=>[x-u,y-floor,z-w,t,s])
 originCell=null;quarterTurn=0;brush=8;previewKey='';show('play');blockAim()
 note(L('Conjunto copiado. T roda e E coloca.','Group copied. T rotates and E places.'))
}
function previewGroup(point){
 const old=game.blocks[hitIndex],select=brush<8
 if(brush===10&&point&&point[1]!==0)point=null
 blueprint=select?selectedPieces(old):stampPieces(point)
 const error=select?(old?'':L('Aponta para uma peça tua.','Aim at your own piece.')):editError(blueprint)
 const key=[blockVersion,brush,modelId,materialIndex,glaze,quarterTurn,originCell,point,hitIndex,error].join('|')
 if(key!==previewKey){
  previewKey=key;clearGroup(blueGhost)
  if(select){
   const tint=brush===7?glazes[glaze]:0x42efcb
   for(const [x,y,z,t] of blueprint)b(x,y+.5,z,1.014,1.014,1.014,tint||palette[t])
  }else if(!error)for(const [x,y,z,t,s] of blueprint)furnish(x,y,z,t,s,true)
  flush(blueGhost,glassPreview,false)
 }
 glassPreview.color.set(0xffffff)
 glassPreview.opacity=select?.38:.62
 blueGhost.visible=!error&&!!blueprint.length
 if(select){outline.visible=false;boxPreview(old)}
 else {anchorGlow.visible=false;outline.material.color.set(error?0xff6547:0x8effcc)}
 const label=brush===10?homeName():brush===9?modelNames()[modelId]:brushNames()[brush]
 const hint=select?(originCell?L('E · 2.º canto','E · 2nd corner'):L('E · 1.º canto','E · 1st corner')):quarterTurn*90+'° · '+L('E coloca','E places')
 const status=label+(brush===7?' · '+glazeNames()[glaze]:'')+' · '+(error||hint+' · ×'+blueprint.length)
 const el=by('aimText')
 if(el&&el.textContent!==status)el.textContent=status
}

function previewBuild(point,hit){
 if(brush>=6)return previewGroup(point)
 anchorGlow.scale.setScalar(1)
 glassPreview.color.set(0xffffff);glassPreview.opacity=.53
 const old=game.blocks[hitIndex],sample=brush>=4
 let msg=''
 if(sample){
  blueprint=[]
  if(!old)msg=L('Aponta para uma peça tua.','Aim at one of your pieces.')
  else{
   const p=old.slice(),n=p[4]||0
   if(brush===4)p[4]=(n&~60)+glaze*4
   blueprint=[p];outline.position.set(p[0],p[1]+.5,p[2]);outline.visible=true
  }
 }else{
  blueprint=planPieces(point)
  msg=editError(blueprint)
 }
 const t=sample&&old?old[3]:materialIndex
 const stamp=[blockVersion,brush,glaze,profile,quarterTurn,t,bandHeight,originCell,point,hitIndex,msg].join('|')
 if(previewKey!==stamp){
  previewKey=stamp;clearGroup(blueGhost)
  if(!msg){
   for(const [x,y,z,k,style] of blueprint)furnish(x,y,z,k,style,true)
   flush(blueGhost,glassPreview,false)
  }
 }
 blueGhost.visible=!msg&&brush!==5
 anchorGlow.visible=!!originCell
 if(originCell)anchorGlow.position.set(originCell[0],originCell[1]+.5,originCell[2])
 outline.material.color.set(msg?0xff6547:0x8effcc)
 const info=by('aimText')
 const status=brushNames()[brush]+' · '+(msg||(materialName(t)+(t<9&&!sample?' · '+profileNames()[profile]:'')+' · '+(quarterTurn*90)+'° · ×'+blueprint.length+(brush>0&&brush<4&&!originCell?' · '+L('Início','Start'):'')))
 if(info&&info.textContent!==status)info.textContent=status
 return msg
}
function finishEdit(){
 chip=null;originCell=null;previewKey='';rebuildBlocks();if(game.area<=2)layWalks(game.area);save();show('play');previousAim='';blockAim()
}
function applyEdit(before,after){
 // Commit a whole selection at once. Inventory changes by the net count of each recipe.
 const remove=new Set(before),rest=game.blocks.filter(p=>!remove.has(p))
 if(rest.length+before.length!==game.blocks.length||rest.length+after.length>1000)return false
 const stock=game.stock.slice()
 for(const p of before)if(handcrafted(p))stock[p[3]-9]++
 for(const p of after)if(handcrafted(p))stock[p[3]-9]--
 if(stock.some(n=>n<0||n>999))return false
 for(const p of after)if(p[1]<3&&Math.abs(p[0]-game.x)<.82&&Math.abs(p[2]-game.z)<.82&&p[3]!==15)return false
 game.stock=stock;game.blocks=rest.concat(after)
 game.openDoors=game.openDoors.filter(k=>game.blocks.some(p=>p[3]===9&&k===p[0]+','+p[2]))
 return true
}
function commitEdit(before,after){
 if(!applyEdit(before,after))return note(L('Verifica o espaço e as peças disponíveis.','Check space and available pieces.'))
 undoStack.push({before,after});if(undoStack.length>40)undoStack.shift()
 redoStack.length=0;swing=.36;hammer();finishEdit()
}
function replayEdit(redo){
 const from=redo?redoStack:undoStack,to=redo?undoStack:redoStack
 const item=from.at(-1)
 if(!item||editSession!==game)return note(L('Sem alterações nesta sessão.','No changes this session.'))
 const {before,after}=item
 if(!applyEdit(redo?before:after,redo?after:before))return note(L('Afasta-te e verifica os materiais.','Step away and check supplies.'))
 to.push(from.pop());hammer();finishEdit()
}
function placeBrush(){
 if(brush>=6)return groupAction()
 if(brush===5)return samplePiece()
 if(brush===4){
  const old=game.blocks[hitIndex]
  if(!old||!blueprint.length)return note(L('Aponta para uma peça tua.','Aim at one of your pieces.'))
  return commitEdit([old],blueprint)
 }
 const error=editError(blueprint)
 if(error){
  if(materialIndex>=9&&blueprint.length>game.stock[materialIndex-9])return show('craft')
  return note(error)
 }
 if(brush>0&&!originCell){originCell=blueprint[0].slice(0,3);show('play');return blockAim()}
 commitEdit([],blueprint)
}

// Beira • the four bits correspond to briefing, edit, tape comparison and power.
// The stop chosen for backup power and the interview survive separate save cycles.
const beiraStops=[[6,91],[3,71],[-10,76],[-8,91],[9,91],[0,98]]
const beiraModes=['lurdes','pressings','macuti','relayVan','relayDesk','','','','celia','choir']
function beiraLabel(i){
 if(i===8)return L('Casa da Célia','Célia’s house')
 if(i===9)return L('Coro','Choir')
 if(i===2&&game.reports>=13)return 'Sara · Macúti'
 return ['Lurdes',L('Arquivo da estação','Station archive'),L('Farol do Macúti','Macúti lighthouse'),L('Estúdio móvel','Mobile studio'),L('Mesa de reserva','Backup desk'),L('Viagens','Departures')][i]
}
function validBeira(g){
 return [0,1,3,7,15].includes(g.beira)&&[0,1,2,3].includes(g.disc)&&[0,1,2].includes(g.supply)&&[0,1,2].includes(g.session)&&
 (!g.beira||g.reports>=12)&&(!g.disc||g.beira>0)&&(g.beira<3||g.disc===3)&&
 (g.beira===15)===!!g.supply&&!!g.session===(g.reports>=13)
}
function beiraMission(g){
 const i=g.beira===1?1:g.beira===3?2:g.beira===7?4:0
 return [21,16,i,[g.beira?L('Volta à Lurdes e corta o directo.','Return to Lurdes and cut the live feed.'):L('Fala com a Lurdes na rádio.','Meet Lurdes at the radio station.'),L('Ordena os discos na estação.','Sort the discs at the station.'),L('Confere a fita no Macúti.','Check the tape at Macúti.'),'',L('Usa a mesa de reserva ou o estúdio móvel.','Use the backup desk or mobile studio.')][i]]
}
function beiraHint(i){
 return [game.beira?L('A ouvinte está à porta da cabine. Fala com a Lurdes.','The listener is at the door. Speak to Lurdes.'):L('Procura o toldo da rádio à direita da avenida.','Look for the radio awning on the right.'),
 L('Atravessa a ponte do Chiveve. No arquivo, segue os segundos da gravação.','Cross the Chiveve bridge. Follow the timestamps at the archive.'),
 L('Segue para o farol às riscas. A Teresa marcou duas pausas curtas e uma longa.','Head for the striped lighthouse. Teresa marked two short pauses, then a long one.'),'',
 L('A mesa fica ao lado da Lurdes. A carrinha laranja está do outro lado da avenida. Ambas mantêm o microfone fechado.','The desk is next to Lurdes. The orange van is across the avenue. Both keep the mic muted.')][i]
}
function beiraSummary(){
 return (game.supply===1?L('Liguei a mesa de reserva.','I switched on the backup desk.'):L('Usei o estúdio móvel.','I used the mobile studio.'))+' '+
 (game.session===1?L('Entrevistei a Lurdes.','I interviewed Lurdes.'):L('Ouvi a sessão comentada.','I listened to the commentary.'))+' '+
 L('Protegi a ouvinte. A emissão de ontem foi montada na Beira e traz as iniciais da Sara.','I protected the listener. Yesterday’s broadcast was edited in Beira and bears Sara’s initials.')
}
function beiraPage(n){
 const g=game,i=beiraModes.indexOf(n)
 if(n==='offAir'&&g.area===16&&g.beira===15)return panel(L('Fora do ar','Off air'),'<p>'+L('O sinal foi cortado. A ouvinte agradece. A Lurdes abre o livro de registos. Como queres reconstituir a sessão de ontem?','The signal is off. The listener thanks you. Lurdes opens the logbook. How will you reconstruct yesterday’s session?')+'</p>'+btn('br-interview',L('Entrevistar a Lurdes','Interview Lurdes'),'gold full')+btn('br-commentary',L('Ouvir a sessão comentada','Listen to the commentary'),'full')+row(closeCard()))
 if(n==='rainEnd'&&g.session)return panel('M21 ✓ · Beira','<blockquote>'+beiraSummary()+'</blockquote><p>'+(
 g.session===1?L('Lurdes tira a chave da cabine. «A Sara pediu-me a sala por dez minutos. Devolveu a chave molhada.»','Lurdes takes out the booth key. “Sara asked for ten minutes in the booth. The key came back wet.”'):L('Na pista isolada ouves a Sara respirar fundo. Depois, um fecho de mala e um mergulho.','On the isolated track you hear Sara take a breath. Then a suitcase zip and a splash.'))+'</p><p>'+L('M22 · Quem pôs a mala na água?','M22 · Who put the case in the water?')+'</p>'+row(closeCard(),btn('book',L('Diário','Journal'),'gold')))
 if(i<0||g.area!==16)return ''
 const action=(a,t,accent=true)=>btn('br-'+a,t,accent?'gold full':'full')
 const card=(body,buttons='')=>panel(beiraLabel(i),'<p>'+body+'</p>'+buttons+row(closeCard()))
 const active=g.reports===12
 if(!i){
  if(g.session)return beiraPage('rainEnd')
  if(!active)return card(L('Estamos a preparar a sessão pública. Podes ouvir o sinal no farol enquanto esperas pelo recado do Dondo.','We are setting up the public session. Try the signal at the lighthouse while you wait for word from Dondo.'))
  if(!g.beira)return card(L('A chuva bate na chapa. Na cassete, Rosa começa a cantar. Uma voz interrompe-a. «Por favor, não digam quem sou.» A luz vai abaixo. As bobinas rodam ao contrário. Três pancadas na porta.','Rain drums on the roof. On tape, Rosa starts singing. A voice interrupts. “Please don’t say who I am.” The power fails. The reels spin backwards. Three knocks at the door.')+'<br><br>'+(
   g.invite===1?L('Dário encosta-se à mesa. «A minha mãe cantava isso quando eu era miúdo.»','Dário leans on the desk. “My mother sang that when I was little.”'):L('Guardas a pergunta para o Dário. A Lurdes entrega-te a chave do arquivo da estação.','You save your question for Dário. Lurdes hands you the station archive key.')),action('start',L('Ir investigar os discos','Investigate the discs')))
  if(g.beira<15)return card(beiraHint(beiraMission(g)[2]))
  return card(L('A mulher à porta aponta para o microfone. «A voz que ouviste é minha. Corta o directo, por favor.»','The woman at the door points to the microphone. “That was my voice. Cut the live feed, please.”'),action('cut',L('Cortar o directo','Cut the live feed')))
 }
 if(i===1&&active&&g.beira===1){
  if(g.disc===3)return card(L('A versão integral inclui a voz e o nome da ouvinte. Que cópia vais levar ao farol?','The full mix contains the listener’s voice and name. Which copy will you take to the lighthouse?'),action('full',L('Mistura integral','Full mix'),false)+action('bed',L('Só o fundo sonoro','Background sound only')))
  const discs=[L('Chuva','Rain'),L('Pancadas','Knocks'),L('Cantiga','Song')]
  return card(L('Ordena pelo tempo de gravação.','Sort by recording time.')+' · '+g.disc+'/3',
   [0,1,2].filter(k=>[1,2,0][k]>=g.disc).map(k=>action('disc'+k,'◉ 0'+(k+1)+'　00:'+['12','19','04'][k]+'　'+discs[k],false)).join(''))
 }
 if(i===2){
  const compare=active&&g.beira===3
  return card(L('Macúti · O sinal atravessa a chuva. Duas notas curtas e uma longa.','Macúti · The signal cuts through the rain. Two short notes and a long one.')+
   (compare?L(' Qual é a pista de Lichinga com o mesmo ritmo?',' Which Lichinga track has the same rhythm?'):''),
   action('hear',L('Ouvir o sinal','Play signal'),false)+(compare?row(btn('br-a','A　━ • •'),btn('br-b','B　• • ━')):''))
 }
 if(i>=3&&active&&g.beira===7)return card(L('Alimenta apenas os auscultadores. O microfone continua desligado.','Route power to the headphones only. The microphone stays muted.'),action('power',i===3?L('Ligar a carrinha','Connect the van'):L('Ligar a mesa','Connect the desk')))
 return card(i===1?L('Na sala dos discos, cada gravação começa com o som da estação.','Every disc in this room starts with the sound of the station.'):L('A rádio guarda aqui uma segunda fonte de energia.','The station keeps a second power supply here.'),action('hear',L('Ouvir o indicativo','Play the call sign'),false))
}
function beiraAct(a){
 const g=game,i=beiraModes.indexOf(mode)
 if(g.area!==16)return
 if(mode==='offAir'&&g.reports===12&&g.beira===15&&dist(0)<2.3&&['interview','commentary'].includes(a)){
  g.session=a==='interview'?1:2;g.reports=13;chime(true);return keep('rainEnd')
 }
 if(i<0||dist(i)>=2.3)return
 if(a==='hear'){for(const j of [0,1,2])tone(j===2?554:370,j===2?.82:.14,.08,j*.31,1);return}
 if(g.reports!==12)return
 if(i===0&&!g.beira&&a==='start'){g.beira=1;return keep('play',beiraMission(g)[3])}
 if(i===1&&g.beira===1){
  if(g.disc<3&&a.startsWith('disc')){
   if(a!=='disc'+[2,0,1][g.disc])return note(L('Procura o tempo mais baixo.','Find the earliest timestamp.'))
   g.disc++;chime(true);return keep('pressings')
  }
  if(g.disc===3&&a==='full')return note(L('O nome e a voz identificariam a ouvinte.','Her name and voice would identify her.'))
  if(g.disc===3&&a==='bed'){g.beira=3;return keep('play',beiraMission(g)[3])}
 }
 if(i===2&&g.beira===3){
  if(a==='a')return note(L('A nota longa vem no fim.','The long note comes last.'))
  if(a==='b'){g.beira=7;chime(true);return keep('play',beiraMission(g)[3])}
 }
 if((i===3||i===4)&&g.beira===7&&a==='power'){g.supply=i===4?1:2;g.beira=15;return keep('play',beiraMission(g)[3])}
 if(!i&&g.beira===15&&a==='cut')return show('offAir')
}

// Original voxel study. A compressed walk links the railway, the coast and the Chiveve.
let beiraWeather=null
function beiraStreet(){
 const lime=0xfff1d8,blue=0x287182,ink=0x1b3944,coral=0xd53b26,steel=0x557780
 b(9,-.89,82,49,1.78,58,0xe6bc84)
 const base53=batch.length
 b(0,.015,83,5.6,.04,38,0x625a5a)
 const flat53=batch.splice(base53)
 for(let k=-1;k<2;k+=2){
  b(k*3,.044,83,.42,.09,38,lime)
  for(let i=0;i<19;i++)b(k*3,.099,66+i*2,.43,.04,1,ink)
 }
 const roadStart53=batch.length
 for(let i=0;i<16;i++)b(0,.045,67+i*2.1,.13,.025,.97,lime)
 for(const z of [72,92])for(let j=-4;j<=4;j++)b(j*.55,.06,z,.3,.035,1.62,lime)
 flat53.push(...batch.splice(roadStart53))
 // Offices: pilotis, eight storeys and a varied screen of pivoting fins.
 for(let j=-5;j<=5;j++)b(8+2.1*j,2,57,.45,4,.63,lime)
 b(8,9,57,22,11.4,4,blue)
 for(let j=0;j<8;j++){
  b(8,3.44+j*1.4,57,22.53,.21,5,lime)
  for(let i=0;i<32;i++)b(-2.78+i*.69,4.12+j*1.4,59.26,.14,1.24,.77,i%7?lime:0xeec682,.65*sin(i*.6+j))
 }
 b(8,14.73,57,22.82,.31,5.19,lime);b(14,8.4,59.37,2.28,13.7,1.3,0xd48445)
 // Seven transverse parabolic ribs under one continuous vaulted canopy.
 for(let j=0;j<28;j++){
  const u=(j-13.5)/14,x=3+u*9,y=7.55-u*u*7.4,r=Math.atan(-14.8*u/9)
  b(x,y,63,.72/cos(r),.27,7.2,0xd3d3bf,0,r)
  for(let k=0;k<7;k++)b(x,y-.14,59.6+1.18*k,.74/cos(r),.36,.22,lime,0,r)
  b(x,y/2,63.47,.68,y,.28,j%2?ink:blue)
  b(x,y/2,63.71,.071,y,.12,lime)
 }
 b(3,2.86,65,16.9,.24,4.5,lime);b(3,3.3,66.81,6,.93,.2,ink)
 nameBoard(3,3.34,66.94,'B E I R A','B E I R A',5.25,'#183b45')
 for(let j=-2;j<=2;j++)b(3+j*2.95,1.4,66,.18,2.8,.19,lime)
 for(let j=0;j<10;j++){
  const x=13+j*2
  b(x,1.78,64,2,3.6,4,j%2?blue:steel)
  for(let k=-3;k<=3;k++)b(x+k*.29,4-.05*k*k,64,.37,.22,5,lime,0,-k*.29)
 }
 // Macúti: keeper's house, striped tower, lantern and rusted ship beyond the beach.
 const X=-13,Z=75
 b(-14,1.3,72,6,2.6,4,lime);b(-14,2.7,72,6.6,.31,4.6,coral);wall(-14,72,6,4)
 for(let k=0;k<2;k++)b(-10.98,1.36,71.12+k*1.73,.09,1.24,1.12,blue)
 wall(X,Z,2.98,2.94,11)
 const trees50=[]
 const seaStart53=batch.length
 b(-38,-.43,82,45,.38,70,0x23898e)
 for(let i=0;i<95;i++)b(-16-rnd()*22,-.22,62+rnd()*44,.12,.06,.5+rnd()*2,0x89d7c9)
 for(let j=-6;j<=6;j++){
  const x=-23+j*.71,z=82+j*.47
  b(x,.2+j*.085,z,.9,1.6,3.4-Math.abs(j)*.32,j%3?0x963c23:0xb0542c,-.57)
  if(j%3)b(x,.95+j*.085,z,.09,1.34,.09,ink)
 }
 b(-25,1.46,80.5,2.7,1.5,2.15,0xd4864d,-.54,-.13);b(-25,2.46,80.5,.14,3.7,.14,ink,0,-.13)
 flat53.push(...batch.splice(seaStart53))
 // Boardwalk, mangrove roots and water on either side of the bridge.
 for(const s of [-1,1]){
  const w=s===1?7.65:13,x=s*(2.5+w/2)
  wall(x,83,w,3.25,3.1);b(x,.071,83,w,.08,3.27,0x207a79)
  for(let j=0;j<23;j++){
   const u=x+(rnd()-.5)*(w-.9),z=82+rnd()*2
   b(u,.13,z,.78,.04,.092,0x8bc5a8)
   if(j%4)continue
   for(const k of [-1,1])b(u+.22*k,.58,z,.1,1,.14,wood,0,k*.51)
   b(u,1.21,z,.18,1.23,.16,wood)
   for(let t=0;t<5;t++)trees50.push([u+sin(t)*.54,1.72+rnd()*.67,z+cos(t)*.58,pick([0x1e7953,0x6b9f44,0x3f8039])])
  }
  for(let j=-2;j<=2;j++)b(s*2.6,.59,83+j*.77,.12,1.12,.13,lime)
  b(s*2.6,1.1,83,.18,.16,3.5,teal)
 }
 for(let j=0;j<14;j++)b(0,.104,81.44+j*.24,5.3,.11,.23,wood)
 // Radio studio and mobile relay.
 wall(8.6,87,8,4,4.6)
 for(let j=0;j<3;j++){
  b(4.57,1.81,85.67+j*1.33,.12,2.28,1.17,lime)
  b(4.47,1.81,85.67+j*1.33,.12,2.01,.98,ink)
 }
 b(8.6,2.2,87,8,4.4,4,0x0a7b78);b(8.6,4.48,87,8.53,.22,4.49,lime)
 for(let j=0;j<5;j++){b(5.7+1.45*j,1.77,89.03,1.35,2.29,.13,lime);b(5.7+1.45*j,1.77,89.12,1.1,2.04,.09,ink)}
 for(let i=0;i<16;i++)b(4.85+i*.5,3.2,90,.5,.19,2.43,i%2?lime:0xf19431,0,0,.16)
 nameBoard(8.6,3.94,89.03,'RÁDIO • CHIVEVE','CHIVEVE • RADIO',4.65,'#144750')
 for(let j=0;j<9;j++){
  b(11,4.8+j*.67,87,.18,.68,.18,j%2?coral:lime)
  if(j%2)b(11,4.8+j*.67,87,2.3-j*.22,.1,.1,lime)
 }
 wall(-8,89.5,4.6,2.2,2.7)
 b(-8,1.16,89.5,4.6,1.42,2.2,0xf97128);b(-8,2.11,89.5,4.54,1.04,2.13,lime)
 for(let j=-1;j<=1;j++)b(-8+j*1.43,2.07,90.59,1.25,.72,.08,ink)
 for(const j of [-1,1]){
  for(const side of [-1,1]){
   const z=89.5+side*.96
   b(-8+1.37*j,.52,z,.91,.92,.58,ink);b(-8+1.37*j,.52,z+side*.3,.5,.5,.09,steel)
   b(-8+j*2.33,1.28,89.5+side*.77,.08,.32,.37,j===1?gold:coral)
  }
  b(-8+j*2.29,2.07,89.5,.08,.78,1.87,ink)
  b(-8+j*2.34,.88,89.5,.12,.25,2.28,steel)
  b(-8,1.54,89.5+j*1.12,4.59,.13,.09,lime)
 }
 nameBoard(-8,1.22,90.65,'FM','FM',1.1,'#144750')
 b(-8,3.3,89.5,.14,1.4,.14,ink);b(-8,3.64,89.5,1.84,.21,1.2,lime,0,-.48)
 for(const [x,z] of [beiraStops[1],beiraStops[4]]){
  wall(x,z,1.82,.82,1.42);b(x,.56,z,1.82,1.1,.82,wood);b(x,1.16,z,1.93,.15,.91,ink)
  for(let j=-1;j<=1;j++){b(x+j*.56,1.38,z,.44,.36,.45,steel);b(x+j*.56,1.41,z+.24,.25,.13,.04,gold)}
 }
 for(const [x,z] of [[-6,72],[13,74],[-13,87],[-12,96],[11,99],[-6,100]])palm(x,z,4.5+rnd()*2)
 const marks53=batch.length
 for(let j=0;j<56;j++)b(rnd()*24-12,.06,68+rnd()*32,.36+rnd(),.016,.23,0x97aa9d)
 flat53.push(...batch.splice(marks53))
 const stage=bayStage()
 shore50(trees50)
 refreshStreetSigns();flush()
 const lamp=group(scene,X,11.83,Z)
 b(0,0,1.02,.5,.51,.41,0xfff3ba);flush(lamp,mat,false)
 const rain=group();rain.visible=false
 for(let j=0;j<390;j++)b(rnd()*31-15,rnd()*11,69+rnd()*32,.017,.36,.017,0xc4e0e6,0,.16)
 flush(rain,mat,false)
 batch.push(...flat53)
 const legacy=flush(scene,mat,false),street=pavement53(),hull=wreck53()
 beiraWeather={rain,lamp,legacy,street,hull,...stage}
 resident(6,91,2,3,1,1,'visitor',-.6)
 if(game.invite===1)resident(7.52,89.87,3,1,3,0,'visitor',-.6)
 resident(-9,75,3,2,3,0,'visitor',.41)
 wanderer(-4.5,95.7,1.7,3);wanderer(5.4,76,1.6,7)
}
function beiraFrame(){
 if(!beiraWeather)return
 const {rain,lamp}=beiraWeather
 lamp.rotation.y=game.seconds*1.75
 beiraWeather.ramp.visible=!!(game.errands&4096)
 rain.visible=game.reports===12&&game.beira!==15
 rain.position.y=-((game.seconds*9)%3)
 rain.position.x=-rain.position.y*.16
}

// Marés do Macúti · shared switches follow the existing region lifecycle.
// Keep collision, weather and all random draws identical across tiers.
const bay53={value:0}
function tideLight53(active){
 bay53.value=active?1:0
 if(!beiraWeather)return
 const {legacy,street,hull}=beiraWeather
 legacy.visible=!active;street.visible=hull.visible=active
 if(!active)return
 const rain=storm38.value,night=eveningLight.value,day=sunriseLight.value
 const dusk=(1-day)*(1-night)
 sun.intensity=(2.79-.27*day-2.24*night)*(1-.52*rain)
 rim.intensity=.83+.41*dusk-.44*night-.23*rain
 skylight.intensity=1.46+.27*day-.48*night+.24*rain
 scene.fog.density=.017+.003*day+.010*rain
 scene.fog.color.setHex(dryTint).lerp(haze53,.46*rain*(1-.68*night))
 shadeMat.opacity=.43*(1-.62*night)*(1-.6*rain)
 // A single contact silhouette in the street shader, independent of wheels
 // and door motion. Choose the closest active minibus to the current view.
 let best=900,chosen=null
 for(const v of traffic){
  if(!v.bus40||!v.model.visible)continue
  const d=(camera.position.x-v.x)**2+(camera.position.z-v.z)**2
  if(d<best){chosen=v;best=d}
 }
 if(chosen){
  const v=chosen
  street.userData.coach.value.set(v.x,v.z,cos(v.yaw),sin(v.yaw))
 }else street.userData.coach.value.set(0,-300,1,0)
}
const haze53=new T.Color(0x8797b1)

// Paint the fixed markings at load, including worn paths through the stripes.
// No canvas work is done on movement or changes in the weather.
function pavement53(){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=2048
 const c=canvas.getContext('2d')
 let state=854
 const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 c.scale(512/5.6,2048/38);c.translate(2.8,-64)
 function rect(x,z,w,d,col){c.fillStyle=col;c.fillRect(x-w*.5,z-d*.5,w,d)}
 function circle(x,z,r,col){c.beginPath();c.arc(x,z,r,0,pi*2);c.fillStyle=col;c.fill()}
 rect(0,83,5.6,38,'#51515b')
 for(let i=0;i<450;i++){
  const x=rand()*5.6-2.8,z=64+rand()*38
  rect(x,z,rand()*1.03,rand()*1.2,rand()>.5?'#b49c8009':'#2520320d')
 }
 for(let j=0;j<64;j++){
  let x=rand()*5.6-2.8,z=64+rand()*38
  const a=rand()*pi*2
  c.beginPath();c.moveTo(x,z)
  for(let k=0;k<9;k++){
   x+=.099*cos(a)+.155*(rand()-.5);z+=.099*sin(a)+.155*(rand()-.5)
   c.lineTo(x,z)
  }
  c.lineWidth=.024;c.strokeStyle='#201f2a45';c.stroke()
  c.lineWidth=.009;c.strokeStyle='#aca18b63';c.stroke()
 }
 for(let j=0;j<16;j++){
  const z=67+j*2.1
  if(Math.abs(z-72)>1.38&&Math.abs(z-92)>1.38)rect(0,z,.108,.951,'#d6cbbb')
 }
 for(const z of [72,92])for(let j=-4;j<=4;j++)rect(j*.55,z,.318,1.56,'#eddfc5')
 for(const side of [-1,1]){
  rect(side*2.62,83,.054,38,'#d8b372')
  for(let i=0;i<5;i++)rect(side*(2.8-.027*i),83,.067,38,'#17152a37')
  for(let k=0;k<7;k++){
   const z=67.7+5.32*k
   rect(side*2.585,z,.34,.554,'#242430')
   rect(side*2.585,z,.295,.502,'#5a5050')
   for(let j=-4;j<=4;j++)rect(side*2.585,z+j*.052,.245,.03,'#171822')
  }
  for(const wheel of [-1,1])for(let i=0;i<118;i++){
   rect(side*1.24+wheel*.65+.19*(rand()-.5),64+rand()*38,.054+rand()*.147,rand()*4,'#2721300a')
  }
 }
 for(const z of [69.1,78.9,89.8,96.1]){
  const x=z<89?-1.04:1.37
  circle(x,z,.327,'#222433');circle(x,z,.304,'#8d7f74')
  circle(x,z,.288,'#332e37');circle(x,z,.262,'#514a4a')
  for(let k=-4;k<=4;k++)rect(x,z+k*.049,.4-.012*k*k,.018,'#292631')
 }
 for(let j=0;j<15600;j++){
  const x=rand()*5.6-2.8,z=64+rand()*38
  rect(x,z,.009+rand()*.029,.015+rand()*.034,rand()>.39?'#1b24333d':'#ffebba28')
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=2
 const material=new T.MeshLambertMaterial({map})
 const coach={value:new T.Vector4(0,-300,1,0)}
 material.onBeforeCompile=s=>{
  shadowFilter55(s)
  Object.assign(s.uniforms,{noise53:coastalTile,dark53:eveningLight,bright53:sunriseLight,rain53:storm38,wet53:wet38,clock53:wind38,coach53:coach})
  s.fragmentShader='uniform sampler2D noise53; uniform float dark53,bright53,rain53,wet53,clock53; uniform vec4 coach53;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 p53=vec2((vMapUv.x-.5)*5.6,102.-38.*vMapUv.y);
   vec3 stone=texture2D(noise53,p53*vec2(.67,.97)).rgb-.5;
   vec3 wear=texture2D(noise53,p53*vec2(.158,.122)).rgb-.5;
   float stripe=smoothstep(.27,.54,diffuseColor.r);
   float grit=dot(stone,vec3(.64,.52,.47))+wear.r*.5;
   diffuseColor.rgb*=max(.22,1.+grit*.83);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.093,.088,.104),stripe*smoothstep(.245,.56,grit));
   vec2 rel=p53-coach53.xy;
   vec2 local=vec2(dot(rel,vec2(coach53.z,-coach53.w)),dot(rel,coach53.wz));
   vec2 gap=max(abs(local)-vec2(.72,1.53),vec2(0.));
   float under=1.-smoothstep(.0,.67,length(gap));
   vec2 dir=vec2(.8-1.61*bright53,1.6);
   vec2 offset53=abs(local-vec2(dot(dir,vec2(coach53.z,-coach53.w)),dot(dir,coach53.wz))*.5);
   float bodyShadow=(1.-smoothstep(.87,1.2,offset53.x))*(1.-smoothstep(2.26,2.68,offset53.y));
   float shadow53=(1.-.67*under)*(1.-.43*bodyShadow*(1.-rain53)*(1.-dark53));
   if(wet53>.005){
    float tyre=1.-smoothstep(.0,.18,abs(abs(abs(p53.x)-1.24)-.65));
    float pool=smoothstep(-.095,.127,wear.r+.17*wear.b+.15*stone.b-.075*tyre+.053)*wet53;
    float ripple=texture2D(noise53,p53*vec2(.62,2.71)+vec2(0.,rain53*clock53*.29)).r-.5;
    vec3 eye=normalize(vec3(p53.x-cameraPosition.x,.035-cameraPosition.y,p53.y-cameraPosition.z));
    vec2 sight=eye.xz/max(.001,length(eye.xz));
    float grazing=1.-abs(eye.y);
    float amber=(1.-bright53)*(1.-dark53);
    float gleam=smoothstep(.921,1.,dot(sight,vec2(mix(-.464,.464,bright53),-.886))+.06*ripple);
    vec3 tint=mix(vec3(.38,.168,.113),vec3(.19,.36,.49),bright53);
    tint=mix(tint,vec3(.057,.088,.183),dark53);
    float fresnel=grazing*grazing;
    diffuseColor.rgb*=1.-wet53*.36-pool*.32;
    vec3 reflected=tint*(.28+.59*fresnel+.55*ripple);
    reflected+=vec3(1.,.46,.13)*gleam*amber*(.56+1.48*ripple);
    reflected+=vec3(.85,.69,.58)*smoothstep(.26,.47,stone.g+.21*ripple)*fresnel*.15;
    totalEmissiveRadiance+=max(reflected,vec3(0.))*pool;
   }
  `).replace('#include <opaque_fragment>',`
    outgoingLight*=shadow53;
    #include <opaque_fragment>`)
 }
 const road=new T.Mesh(new T.PlaneGeometry(5.6,38),material)
 road.rotation.x=-pi/2;road.position.set(0,.035,83)
 road.renderOrder=-.5;road.userData.coach=coach;road.receiveShadow=true;road.visible=false;road.name='Calçada e asfalto'
 scene.add(road)
 return road
}

// A beached hull in a single local frame. The water shader uses the same
// heading and centre for the line of foam and the broken reflection.
function wreck53(){
 const {profile,block,oval,finish}=surface50()
 const rust=0xa04123,deep=0x46232b,iron=0x373c46,salt=0xf0c188,deck=0x69372c
 profile(0,0,0,[[-1.62,0,0],[-1.54,3.68,.79,0,deep],[-.22,4.73,1.24,0,0x613031],[.024,4.93,1.32,0,rust],[.93,5.51,1.49,0,0xc05c32],[.986,5.53,1.502,0,salt],[1.059,5.57,1.51,0,deep],[1.064,5.43,1.4,0,deck],[.87,5.26,1.33,0,deck],[.87,0,0,0,deck]],rust,40,.654)
 for(const sign of [-1,1]){
  for(let j=-7;j<=7;j++){
   const x=j*.63,z=sign*1.501*Math.pow(1-Math.pow(Math.abs(x)/5.52,3.06),.327)
   if(j<4||sign<0){
    block(x,1.302,z,.041,.549,.043,iron,.003,sin(j*4)*.094)
    if(j<7)block(x+.315,1.527,z-sign*.028*j/5,.638,.042,.046,iron,0,0,sign*j*j*j*.0016)
   }
   if(Math.abs(j)<7){
    block(x,.481,z*.925,.092,.96,.148,j%3?0x823726:0xbf5930,0,.056*sin(j*22))
    if(j%2){
     oval(x+.23,.64,z*.956,.149,.148,.073,0x713023,0,12)
     oval(x+.23,.64,z*.956+.045*sign,.113,.116,.062,iron,0,12)
    }
   }
  }
 }
 // Wheelhouse, sun visor, vents and a corroded funnel.
 block(-2.36,1.39,0,2.79,1.07,2.042,0xb96539,.086)
 block(-2.46,2.361,0,2.35,1.034,1.894,0xd5a16b,.103)
 for(const s of [-1,1]){
  for(let i=-1;i<=1;i++){
   block(-2.46+i*.694,2.411,s*.956,.578,.529,.076,0x814132)
   block(-2.46+i*.694,2.411,s*.998,.49,.45,.024,0x213447)
   block(-2.46+i*.694,2.528,s*1.015,.48,.119,.017,0x416065)
  }
  for(let k of [-1,1])block(-2.46+s*1.181,2.409,.412*k,.046,.475,.736,0x263947)
  block(-1.706,1.446,1.018*s,.596,.911,.104,deep)
  block(-1.706,1.446,1.075*s,.486,.839,.042,0x80513c)
 }
 block(-2.46,2.934,0,2.785,.18,2.264,rust,.039)
 block(-2.46,2.842,0,2.75,.067,2.261,salt)
 profile(-3.986,0,0,[[.89,.33],[2.36,.305],[2.4,.313, .313,0,0xf7b258],[2.68,.313,.313,0,0xf7b258],[2.7,.346,.346,0,iron],[2.93,.342,.342,0,iron],[2.94,0,0,0,deep]],rust,14)
 for(let i=0;i<3;i++){
  block(.11+i*1.073,1.005,.05,.981,.207,1.622,iron,.04)
  for(let j=-2;j<=2;j++)block(.11+i*1.073,1.116,.05+.288*j,.916,.035,.239,deck)
 }
 for(const [x,height,lean] of [[-2.35,4.18,.059],[3.33,3.46,-.155]]){
  block(x,(height+.94)/2,0,.082,height-.91,.078,iron,.01,lean)
  block(x-.83*lean,height-.453,0,1.46,.061,.084,iron,.004,lean)
 }
 for(const [x,y,u,v] of [[-2.45,4.18,3.54,3.45],[-2.45,4.18,-4.94,1.09],[3.54,3.45,5.34,1.08]]){
  for(let j=0;j<6;j++){
   const f=j/6,g=(j+1)/6
   const z=y+(v-y)*f-.34*sin(f*pi),next=y+(v-y)*g-.34*sin(g*pi)
   block(x+(u-x)*(f+g)/2,(z+next)/2,0,Math.hypot((u-x)/6,next-z),.023,.024,deep,0,Math.atan2(next-z,(u-x)/6))
  }
 }
 const hull=new T.Mesh(finish(),new T.MeshLambertMaterial({vertexColors:true}))
 hull.rotation.set(.091,-.585,.083,'YXZ');hull.position.set(-23,-.19,82)
 hull.name='Casco do Macúti';hull.visible=false;hull.receiveShadow=hull.castShadow=true
 scene.add(hull)
 return hull
}

// Second Beira report and two optional neighbourhood projects.
// Receipt, reel and register are independent. Asking Sara about the date sets bit 3.
const evidenceSites=[3,0,1]
function windowDefaults(){return {proof:0,correction:0,bedroom:0}}
function validWindows(g){
 return Number.isInteger(g.proof)&&(g.proof>=0&&g.proof<=7||g.proof===15)&&(!g.proof||g.reports>=13)&&
  [0,1,2].includes(g.correction)&&!!g.correction===(g.reports>=14)&&
  [0,1,2].includes(g.bedroom)&&!!g.bedroom===(!!(g.errands&4096)||g.side===13&&g.progress>=2)
}
function proofName(j){
 return [L('Recibo da barqueira','Boatwoman’s receipt'),L('Bobina cortada','Spliced reel'),L('Livro de entradas','Entry log')][j]
}
function proofDetail(j){
 return [
 L('05h17 · Uma mala fechada. No verso, a barqueira anotou «A pedido da Sara, largar junto ao pontão».','05:17 · One sealed suitcase. On the back the boatwoman wrote “At Sara’s request, leave by the pier.”'),
 L('A fita da Rosa termina numa emenda. Depois da voz, a bóia toca três vezes. A última nota atravessa o corte.','Rosa’s tape ends in a splice. After the voice a buoy rings three times. The last note crosses the cut.'),
 L('A hora está escrita a tinta. A data da tua chegada foi colada por cima. O carimbo da cola é de ontem.','The time is in ink. Your arrival date was pasted on top. The adhesive label was stamped yesterday.')
 ][j]
}
function saraMission(g){
 const j=evidenceSites.findIndex((_,k)=>!(g.proof&(1<<k)))
 return [22,16,j<0?2:evidenceSites[j],j<0?g.proof===15?L('Decide com a Sara como corrigir a emissão.','Decide how to correct the broadcast with Sara.'):L('Pergunta à Sara pela data.','Ask Sara about the date.'):proofName(j)+' · '+[L('Estúdio móvel','Mobile studio'),'Lurdes',L('Arquivo da estação','Station archive')][j]]
}
function saraHint(i){
 return [L('A Lurdes guardou a fita debaixo do toldo da rádio.','Lurdes kept the reel under the radio awning.'),L('Atravessa a ponte e consulta o livro na mesa da estação.','Cross the bridge to the logbook at the station desk.'),L('A Sara espera ao pé do farol. Podes reler as três pistas antes de decidir.','Sara is by the lighthouse. Reread the three clues before deciding.'),L('Procura o recibo no estúdio móvel, a carrinha laranja em frente à rádio.','Find the receipt in the orange mobile studio across from the radio.')][i]
}
function saraSummary(){
 return (game.correction===1?L('Exigi uma rectificação pública. A Lurdes assumiu a emissão.','I asked for a public correction. Lurdes took over the broadcast.'):L('Pedi uma gravação só para os participantes. A Sara entregou as cópias.','I asked for a recording just for the participants. Sara delivered the copies.'))+' '+L('Alguém acrescentou a data ontem. A Sara não reconhece a segunda mensagem.','Someone added the date yesterday. Sara does not recognise the second message.')
}
function proofList(){
 return evidenceSites.map((_,j)=>game.proof&(1<<j)?'<p><b>✓ '+proofName(j)+'</b><br>'+proofDetail(j)+'</p>':line(proofName(j),'—')).join('')
}
function casePage(n){
 const g=game,i=beiraModes.indexOf(n),j=evidenceSites.indexOf(i)
 if(n==='secondTape'&&g.correction)return panel('M22 ✓ · Beira','<blockquote>'+saraSummary()+'</blockquote><p>'+L('Sara pousa a mala. «Podia ter sido qualquer viajante. Ouve esta parte. Eu nunca gravei isto.» Ao longe, uma bóia de vidro responde à maré.','Sara puts the case down. “It could have been any traveller. Listen to this. I never recorded it.” A glass buoy answers the tide.')+'</p>'+row(closeCard(),btn('book',L('Diário','Journal'),'gold')))
 if(g.area!==16)return ''
 if(n==='celia'||n==='choir'||n==='project'||n==='built'||n==='encore'||n==='concert')return projectPage(n)
 if(g.reports===13&&j>=0){
  const saved=g.proof&(1<<j)
  const lead=g.session===1?L('A chave molhada levou-te à carrinha.','The wet key led you to the van.'):L('Reconheces o fecho da mala que ouviste na sessão.','You recognise the zip you heard in the session.')
  return panel(proofName(j),'<p class="mini">'+beiraLabel(i)+'</p>'+(j===0?'<p>'+lead+'</p>':'')+'<blockquote>'+proofDetail(j)+'</blockquote>'+row(closeCard(),saved?btn('guidebook',L('Próxima pista','Next clue')):btn('bay-save',L('Guardar prova','Save evidence'),'gold')))
 }
 if(i===2&&g.reports>=13){
  const controls=g.correction?btn('bay-end',L('Rever o desfecho','Replay ending'),'full'):g.proof===15?
  '<blockquote>'+L('«Acrescentei a data ontem. Queria que alguém de fora comparasse os arquivos antes da votação da concessão. A mala podia chegar a qualquer pessoa.»','“I added the date yesterday. I wanted an outsider to compare the records before the concession vote. Anyone could have found the case.”')+'</blockquote>'+
   btn('bay-public',L('Exigir rectificação pública','Demand a public correction'),'gold full')+btn('bay-private',L('Gravar só para os participantes','Record for participants only'),'full'):
   '<blockquote>'+L('«Montei a voz da Rosa e entreguei a mala à barqueira. Trouxeste os três registos?»','“I edited Rosa’s voice and gave the suitcase to the boatwoman. Did you bring the three records?”')+'</blockquote>'+proofList()+(g.proof===7?btn('bay-date',L('Porquê a data da minha chegada?','Why my arrival date?'),'gold full'):btn('guidebook',L('Localizar prova','Locate evidence'),'full'))
  return panel('Sara · Macúti',controls+row(btn('br-hear',L('Ouvir sinal','Play signal')),closeCard()))
 }
 return ''
}
function bayAct(a){
 const g=game,i=beiraModes.indexOf(mode),j=evidenceSites.indexOf(i)
 if(g.area!==16)return
 if(i<0||i>=8)return projectAct(a)
 if(dist(i)>=2.3)return
 if(i===2&&g.correction&&a==='end')return show('secondTape')
 if(g.reports!==13)return
 if(j>=0&&a==='save'&&!(g.proof&(1<<j))){
  g.proof|=1<<j;chime(true);return keep('play',saraMission(g)[3])
 }
 if(i!==2)return
 if(g.proof===7&&a==='date'){g.proof=15;return keep('macuti')}
 if(g.proof!==15||!['private','public'].includes(a))return
 g.correction=a==='public'?1:2;g.reports=14;chime(true);keep('secondTape')
}

// Local jobs use the same tracker and the same save ledger as the earlier districts.
const beiraJobs=()=>[[L('A casa sobre pés','A house on stilts'),L('Célia quer voltar ao bairro. Compara duas maquetes, escolhe o quarto e liga a rampa à entrada.','Célia wants to move back. Compare two models, choose the bedroom and connect the ramp to the door.')],
 [L('O concerto das janelas','The window concert'),L('O coro perdeu a sala de ensaio. Dá a entrada aos três grupos nas varandas da rádio. O maestro fecha a canção.','The choir lost its rehearsal space. Cue the three groups on the radio balconies. The conductor will close the song.')]]
function jobPrompt(){
 if(game.side>=27)return mpPrompt()
 if(game.side>=25)return mtPrompt()
 if(game.side>=23)return ckPrompt()
 if(game.side>=21)return xaiPrompt()
 if(game.side>=19)return maxixePrompt()
 if(game.side>=17)return pierPrompt()
 if(game.side>=15)return lagoonPrompt()
 return (game.side===13?[L('Testar maquetes','Test models'),L('Escolher quarto','Choose bedroom'),L('Instalar rampa','Fit ramp')]:[L('Dar entrada aos baixos','Cue basses'),L('Dar entrada aos contraltos','Cue altos'),L('Dar entrada aos sopranos','Cue sopranos')])[game.progress]
}
function modelDiagram(){
 const side=game.bedroom===2?1:-1
 const a=side===1?36:126
 const text=game.progress?L('Entrada','Door'):L('Água','Water')
 return '<svg viewBox="0 0 220 78" role="img" aria-label="'+text+'" style="display:block;max-height:145px;width:100%"><rect width="220" height="78" fill="#f4e7c4"/>'+
 (game.progress?'<path fill="#147368" d="M22 6h176v52H22z"/><path fill="#fff7dd" d="M26 10h82v44H26z M112 10h82v44H112z"/><rect x="'+a+'" y="19" width="52" height="25" fill="#c98256"/><rect x="'+(a+4)+'" y="22" width="12" height="19" fill="#ffe7ac"/><path fill="#ffb232" d="M'+(side===1?139:49)+' 52h30v9h-30z"/><text text-anchor="middle" x="'+(side===1?154:64)+'" y="73">'+text+'</text>':
 '<path fill="#604232" d="M26 51h6v20h-6z M85 51h6v20h-6z M132 30h6v41h-6z M191 30h6v41h-6z"/><path fill="#e3a05d" d="M20 32h78v24H20z M126 14h78v21h-78z"/><path fill="#963f27" d="M12 32l47-16 47 16z M118 14l47-13 47 13z"/><path fill="#188b93" opacity=".84" d="M0 47h220v31H0z"/><text x="56" y="28">A</text><text x="162" y="12">B</text><text fill="white" x="94" y="68">'+text+'</text>')+'</svg>'
}
function projectPage(n){
 const g=game,h=g.side===13,job=n==='celia'?13:14
 if(n==='built')return panel('S33 ✓ · +140 MT','<p>'+L('Célia abre a janela. «Daqui já vejo a ponte!» A planta está disponível em G → Q → Casas → Sobre pés.','Célia opens the window. “I can see the bridge!” Use G → Q → Houses → On stilts to build your own.')+'</p>'+row(closeCard()))
 if(n==='concert')return '<div class="bayShow"><b id="bayBeat" aria-live="polite">♫　Beira</b>'+btn('play',L('Sair','Exit'))+'</div>'
 if(n==='encore')return panel('S34 ✓ · '+L('Rádio Maré','Radio Maré'),'<p>'+L('O maestro escolheu a última nota. Podes repetir «Janelas do Chiveve» no diário da Beira ou junto do maestro.','The conductor chose the last note. Replay “Chiveve windows” from your journal in Beira or with the conductor.')+'</p>'+row(closeCard(),btn('bay-replay',L('Repetir','Replay'),'gold')))
 if(n!=='project'){
  const done=g.errands&(1<<(job-1))
  return panel(job===13?'Célia':L('Maestro Simão','Conductor Simão'),'<p>'+beiraJobs()[job-13][done?0:1]+'</p>'+
   (done?job===14?btn('bay-replay',L('Ver concerto','Watch concert'),'gold full'):'<blockquote>'+L('Planta disponível em Casas.','Plan available in Houses.')+'</blockquote>':g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+(job-1),L('Começar','Start'),'gold full'))+row(closeCard()))
 }
 if(!g.side||g.side<13)return ''
 const option=(id,s)=>btn('bay-'+id,s)
 let body
 if(h){
  const prompt=[L('Na simulação, a água chega à linha azul. Em que maquete o chão da casa fica seco?','The water reaches the blue line. Which floor stays dry?'),L('De que lado queres o quarto? A entrada ficará no lado oposto.','Which side for the bedroom? The entrance will be opposite.'),g.bedroom===1?L('O quarto fica à direita. Alinha a rampa com a porta à esquerda.','Bedroom on the right. Align the ramp with the left door.'):L('O quarto fica à esquerda. Alinha a rampa com a porta à direita.','Bedroom on the left. Align the ramp with the right door.')][g.progress]
  body=modelDiagram()+'<p>'+prompt+'</p>'+row(option('left',g.progress?L('Esquerda','Left'):'A'),option('right',g.progress?L('Direita','Right'):'B'))
 }else{
  body='<div class="bayScore">'+[1,0,2].map((v,j)=>'<span class="'+(j===g.progress?'now':j<g.progress?'done':'')+'">'+(v+1)+' '+['●','◆','▲'][j]+'</span>').join('')+'</div><p>'+L('Segue a pauta da esquerda para a direita. Escolhe a varanda com o mesmo número.','Read left to right. Choose the balcony with the matching number.')+'</p>'+row(option('cue0','1 ◆'),option('cue1','2 ●'),option('cue2','3 ▲'))+btn('bay-demo',L('Ouvir as três entradas','Hear all three cues'),'full')
 }
 return panel(localCode(g.side-1)+' · '+jobPrompt(),body+row(closeCard()))
}
function projectAct(a){
 const g=game
 if(a==='replay'&&(g.errands&8192)&&['encore','choir','book'].includes(mode))return startShow()
 if(mode!=='project'||g.side<13||!sideNear())return
 const house=g.side===13,k=g.progress
 if(house){
  if(!['left','right'].includes(a))return
  if(!k&&a==='left')return note(L('A água entrou no modelo A. Tenta a outra altura.','Water reached floor A. Try the other height.'))
  if(k===1)g.bedroom=a==='right'?1:2
  if(k===2&&(a==='left')!==(g.bedroom===1))return note(L('Segue a porta amarela.','Follow the yellow doorway.'))
 }else{
  if(a==='demo'){for(let j=0;j<3;j++)tone([196,294,392][j],.58,.12,.55*j);return}
  if(a!=='cue'+[1,0,2][k])return note(L('Repete a entrada destacada.','Repeat the highlighted cue.'))
  tone([196,294,392][k],.6,.1)
 }
 if(k<2){g.progress++;return keep('project')}
 const i=g.side-1
 g.errands|=1<<i;g.coins+=fees[i];g.side=g.progress=0;g.tracking=false;waypoint=-1
 if(house){if(beiraWeather)beiraWeather.ramp.visible=true;chime(true);return keep('built')}
 save();startShow()
}

// Célia's demonstration house and three performing balconies, batched with the city.
const bayLamp=new T.MeshBasicMaterial()
function bayStage(){
 const cream=0xffebc2,mahogany=0x81462e,sea=0x146663
 wall(9,72,6.5,4.9,5);wall(9,75.52,1.54,2.38,1.4)
 for(const x of [6.2,8.1,9.9,11.8])for(const z of [70,72,74]){
  b(x,.81,z,.26,1.62,.26,mahogany)
  b(x,.21,z,.54,.42,.54,0x786d61)
 }
 b(9,1.59,72,6.6,.29,5,mahogany)
 b(9,3.07,71.4,6.1,2.7,3.4,sea)
 for(let i=0;i<24;i++)b(6.14+i*.25,3.14,73.12,.055,2.65,.075,0x268676)
 for(const x of [7.7,10.3]){
  b(x,3.27,73.21,1.3,1.21,.13,cream);b(x,3.27,73.32,1.13,1.04,.13,0x183341)
  b(x,2.56,73.5,1.56,.17,.47,0xe19b43)
  for(let j=-2;j<=2;j++)b(x+j*.24,2.81,73.48,.18,.43,.18,j%2?0x81ae43:0xe67450,0,-.17*j)
 }
 for(const k of [-1,1]){
  for(let j=1;j<=7;j++)b(9+k*(.53+j*.36),2.2,74.34,.073,.92,.08,cream)
  b(9+k*1.98,2.69,74.34,2.61,.11,.16,cream)
  b(9+k*3,3.05,74.34,.14,2.75,.14,mahogany)
  b(9+k*1.74,5.02,72,3.77,.23,5.88,0xbf492a,0,-k*.36)
  for(let j=0;j<11;j++)b(9+k*1.74,5.15,69.3+j*.54,3.77,.07,.09,0xee9357,0,-k*.36)
 }
 for(let j=0;j<7;j++)b(9,4.42+.17*j,72,6-.82*j,.18,4.95,cream)
 b(9,2.8,73.27,1.11,2.16,.21,0xffbe41)
 flush()
 const ramp=group()
 b(9,.87,75.51,1.31,.17,2.89,mahogany,0,0,.62)
 for(const s of [-1,1])b(9+s*.63,1.6,75.51,.09,.12,2.89,cream,0,0,.62)
 // The ramp only appears after Célia accepts the plan. The model is an exhibit.
 flush(ramp)
 ramp.visible=!!(game.errands&4096)
 resident(10.7,76.6,4,3,2,1,'visitor',-.72)
 resident(13.6,90.7,1,2,1,0,'visitor',-.7)
 const singers=[],lights=[]
 for(let j=0;j<3;j++){
  const x=5.9+j*2.69,col=[0xe57637,0x147974,0xbb4040][j]
  b(x,6.03,87.94,2.66,3.13,2,col)
  b(x,5.99,89,1.93,2.53,.17,0x173744)
  b(x,7.71,88.53,2.73,.25,3.48,cream)
  b(x,4.61,89.63,2.7,.2,1.68,cream)
  for(let k=-4;k<=4;k++)b(x+.29*k,5.06,90.38,.058,.94,.07,mahogany)
  b(x,5.49,90.38,2.67,.11,.14,cream)
  for(const k of [-1,1])b(x+k*1.25,6,90.22,.12,3,.12,cream)
  nameBoard(x,7.28,90.31,['1 ◆','2 ●','3 ▲'][j],['1 ◆','2 ●','3 ▲'][j],2.24,'#154948')
  flush()
  const glow=group()
  b(x,5.99,89.13,1.82,2.47,.055,0xffc357)
  for(let k=-3;k<=3;k++)b(x+k*.34,7.89,90.21,.18,.18,.15,0xffea91)
  flush(glow,bayLamp,false);glow.visible=false;lights.push(glow)
  for(const k of [-1,1]){
   const p=avatar({skin:(j+(k+1)*2)%5,hair:(j+k+2)%4,shirt:(j+(k+1))%4,model:k===1?1:0},'visitor')
   p.root.position.set(x+k*.48,4.71,89.81);singers.push(p)
  }
 }
 return {ramp,lights,singers}
}
let musicTime=0,musicStep=-1
function startShow(){
 musicTime=0;musicStep=-1;show('concert');setDistrictLight()
 skylight.intensity=1.36;rim.intensity=1.1
}
function curtain(){
 if(beiraWeather){
  for(const light of beiraWeather.lights)light.visible=false
  for(const p of beiraWeather.singers){p.body.rotation.z=0;p.body.position.y=0;p.arms[1].rotation.z=0}
 }
 setDistrictLight()
}
function choirFrame(dt){
 const t=musicTime+=dt,n=Math.floor(t/.36)
 if(n>=32)return show('encore')
 const voice=[1,1,0,1,2,2,1,0,1,0,2,0,1,2,0,2,1,1,0,2,2,1,0,2,0,1,2,1,2,0,1,2][n]
 const {singers,lights}=beiraWeather
 const scale=Math.max(1,(camera.aspect<1?1.24:1.49)/camera.aspect)
 camera.position.set(8.55+sin(t*.53)*.91,6.24+cos(t*.41)*.6+Math.min(5,(scale-1)*3.25),90.25+scale*(6.45+.81*cos(t*.5)))
 camera.lookAt(8.55,6.04,89.72)
 if(musicStep!==n){
  musicStep=n
  const base=[293.66,196,392][voice]*[1,1.125,1.25,1.5,1.125,1,1.25,1][n%8]
  tone(base,n===31?1.22:.58,.089,0,1.007);tone(base*1.5,.45,.031,.04)
  if(n%2===0)tone([98,130.81,110,98][Math.floor(n/4)%4],.71,.079)
  if(n===31)tone(587.33,1.21,.073)
  const caption=by('bayBeat')
  if(caption)caption.textContent=n===31?L('Simão · Nota final','Simão · Final note'):L('Varanda ','Balcony ')+(voice+1)+'　'+['◆','●','▲'][voice]+'　'+(n+1)+'/32'
 }
 for(let i=0;i<6;i++){
  const j=i>>1,p=singers[i],on=j===voice||n===31
  lights[j].visible=on
  p.body.rotation.z=.095*sin(t*4+i);p.body.position.y=(on?.135:.039)*Math.abs(sin(t*4.36))
  p.arms[1].rotation.z=on?1.07+.38*sin(t*8):.16
 }
}


// Vilankulo. The trip, identification, photograph and handover survive a change of region.
function lagoonDefaults(){return {glass:0,photographer:0,guideRescue:false}}
function validLagoon(g){
 return [0,1,3,7,15].includes(g.glass)&&[0,1,2].includes(g.photographer)&&typeof g.guideRescue==='boolean'&&
 (!g.glass||g.reports>=14)&&(g.glass===15)===(g.reports>=15)&&!!g.photographer===(g.glass>=7)&&
 (!g.guideRescue||g.glass>=3&&g.photographer!==1)
}
const lagoonStops=[[-5,80],[10,69.6],[1,80],[-6,91],[12,80],[0,98]]
const tideLine=[[-12,79],[-8,81],[4,78.1],[8,80],[12,84]]
function lagoonExtras(){return [[7,86],game.side===16&&game.tracking&&game.progress<5?tideLine[game.progress]:[-11,85]]}
function lagoonLabel(i){
 return ['Noémia',L('Bóia A','Buoy A'),L('Passeios','Boat trips'),L('Banca do peixe','Fish stall'),L('Pesca','Fishing'),L('Viagens','Departures'),'','',L('Posto do recife','Reef post'),game.side===16&&game.tracking&&game.progress<5?lagoonPrompt():'Zito'][i]
}
function glassMission(g){
 const i=g.glass===1?2:g.glass===3&&!g.guideRescue?1:0
 return [23,17,i,g.glass===0?L('Leva a segunda gravação à Noémia.','Take the second recording to Noémia.'):g.glass===1?L('Identifica a bóia no cais.','Identify the buoy at the pier.'):g.glass===3&&!g.guideRescue?L('Mergulha junto da bóia A ou pede ajuda à Noémia.','Dive by buoy A or ask Noémia for help.'):L('Volta à Noémia na praia.','Go back to Noémia on the beach.')]
}
function glassHint(i){
 return i===1?L('Nada até à marca. C para mergulhar, E junto à bóia para fotografar. Podes dirigir a câmara da Noémia a partir da praia.','Swim to the marker. C dives, E by the buoy lets you take a photo. You can also direct Noémia from the beach.'):i===2?L('Dois anéis juntos. O terceiro fica afastado. Compara os intervalos no cais.','Two close rings, then a gap to the third. Compare the intervals at the pier.'):L('A guia espera junto ao barco, à esquerda do cais.','The guide is by the boat, left of the pier.')
}
function glassSummary(){
 return (game.photographer===1?L('Fotografei a caixa debaixo da bóia.','I photographed the box under the buoy.'):L('Orientei a Noémia para fotografar a caixa.','I directed Noémia to photograph the box.'))+' '+L('Estava vazia. A etiqueta remete para o laboratório de conservação em Inhambane.','It was empty. The label points to the conservation lab in Inhambane.')
}
const lagoonJobs=()=>[
 [L('O álbum do recife','Reef album'),L('Identifica três habitats nas imagens do posto. A Noémia empresta-te a lente para rever o fundo do mar.','Identify three habitats at the post. Noémia will lend you a lens to revisit the seabed.')],
 [L('A praia depois da festa','The beach after the party'),L('Ajuda o Zito a recolher cinco resíduos, separar materiais e coser a bandeira da regata. Deixa as conchas na areia.','Help Zito collect five pieces of litter, sort materials and sew a regatta flag. Leave the shells on the sand.')]]
function lagoonPrompt(){
 const k=game.progress
 return game.side===15?L('Identificar habitat ','Identify habitat ')+(k+1)+'/3':k<5?L('Recolher ','Collect ')+(k+1)+'/5':k===5?L('Separar materiais','Sort materials'):L('Coser bandeira','Sew flag')
}
function lagoonReplay(){
 if(game.area!==17)return ''
 return (game.errands&16384?btn('sea-album',L('Lente do recife','Reef lens'),'full'):'')+(game.errands&32768?btn('sea-race',L('Regata da praia','Beach regatta'),'full'):'')
}
let tripTime=0,viewSite=0,coastalJob=0,lagoon=null
function lagoonEnter(i){
 const g=game
 if(i===4)return act('fish')
 if(i===3)return show('fishStand')
 if(i===8||i===9){
  coastalJob=i===8?15:16
  if(g.side!==coastalJob||!sideNear())return show('shoreJob')
  if(i===8){viewSite=g.progress;return show('scope')}
  if(g.progress>=5)return show('net')
  g.progress++;lastPath='';return keep('play',g.progress===5?L('5/5 · Volta ao Zito','5/5 · Back to Zito'):L('Recolhido · ','Collected · ')+g.progress+'/5')
 }
 if(i===1)return show('atBuoy')
 if(i===2&&g.glass===1)return show('rings')
 if(i===2)return show('pierTour')
 return show('guideSea')
}
const seaBtn=(id,title,primary=false)=>btn('sea-'+id,title,primary?'gold full':'full')
function lagoonPage(n){
 const g=game
 if(!g||g.area!==17)return ''
 const card=(name,body,actions='')=>panel(name,'<p>'+body+'</p>'+actions+row(closeCard()))
 const tour=seaBtn('tour',L('Fazer passeio','Take a boat trip'),true)
 const direct=seaBtn('direct',L('Orientar a Noémia','Direct Noémia'),true)
 const diary=btn('book',L('Diário','Journal'),'gold full')
 if(n==='voyage'||n==='race')return '<div class="bayShow"><b id="wakeText">'+(n==='race'?L('Regata da praia','Beach regatta'):'Vilankulo')+'</b>'+btn('sea-land',L('Terminar','Finish'))+'</div>'
 if(n==='fishStand')return card(L('Banca do peixe','Fish stall'),L('«Ao amanhecer estendemos as redes para ver onde cederam. Esta manhã faltava uma ponta. Viste alguma coisa presa às bóias?»','“At dawn we lay out the nets to look for tears. Today one corner was missing. Anything caught on the buoys?”'))
 if(n==='pierTour')return card('Vilankulo',L('O barco faz uma volta pelos bancos de areia e regressa ao cais.','The boat sails past the sandbanks and returns to the pier.'),tour)
 if(n==='glassEnd'||n==='guideSea'&&g.glass===15)return card('M23 ✓ · Vilankulo',glassSummary()+' '+L('«Leva a fotografia à Amélia. É ela quem guarda os papéis que chegam do mar.»','“Take the photo to Amélia. She looks after papers recovered at sea.”'),diary)
 if(n==='guideSea'){
  if(g.reports<14)return card('Noémia',L('«Há três bóias musicais no canal. O meu professor fez as três. Vens dar uma volta?»','“There are three musical buoys in the channel. My teacher made all three. Fancy a trip?”'),tour)
  if(!g.glass)return card('M23 · Noémia',L('«Volta atrás na fita da Sara. Ouves? Dois toques juntos, uma pausa e um último toque. O meu professor pintava nas bóias os intervalos da cantiga. Vamos procurá-las.»','“Rewind Sara’s tape. Hear it? Two quick notes, a pause and a last note. My teacher painted the rhythm on the buoys. Let’s find them.”'),tour)
  if(g.glass===1)return card('Noémia',glassHint(2),seaBtn('chart',L('Ver mapa marítimo','View sea chart'),true))
  if(g.glass===3)return card('Noémia',L('«A rede arrastou a bóia vinte metros. A tripulação marcou a posição. Posso baixar a câmara se me disseres quando fotografar.»','“The net pulled the buoy twenty metres. The crew marked it. I can lower the camera if you tell me when to shoot.”'),direct)
  return card('Noémia',L('«Aproxima a fotografia. Vês as letras por baixo do vidro? Conheço este carimbo.»','“Zoom in. See the letters under the glass? I know that stamp.”'),seaBtn('label',L('Ler a etiqueta','Read the label'),true))
 }
 if(n==='rings')return card(L('Mapa marítimo','Sea chart'),L('O intervalo entre os anéis repete o som. Dois toques juntos, uma pausa e outro toque. Qual é a bóia da gravação?','Ring spacing matches the sound. Two quick notes, a pause, one last note. Which buoy is on the tape?'),'<div class="ringMap">'+['●●　　●','●　●　●','●　　●●'].map((s,i)=>row(btn('sea-choose'+i,'ABC'[i]+'　'+s),btn('sea-hear'+i,'♫ '+L('Ouvir','Listen')))).join('')+'</div>')
 if(n==='trace')return card(L('Uma rede à deriva','Drifting net'),L('A bóia A desapareceu e voltou a emergir vinte metros à direita. A tripulação marcou o trajecto. Há uma caixa debaixo dela.','Buoy A vanished and resurfaced twenty metres to the right. The crew marked the track. There is a box below it.'),btn('sea-swim',L('Nadar até à marca','Swim to marker'),'full')+direct)
 if(n==='atBuoy')return card(lagoonLabel(1),g.reports<14?L('Há um reflexo entre os corais.','There is a glint between the corals.'):g.glass===3?glassHint(1):g.glass===15?glassSummary():glassMission(g)[3],g.glass!==3?'':(submerged&&!g.guideRescue?seaBtn('diveCam',L('Enquadrar a caixa','Frame the box'),true):!g.guideRescue?seaBtn('down',L('Mergulhar · C','Dive · C')):'')+direct)
 if(n==='scope'){
  const lens=viewSite===3,album=!!(g.errands&16384)
  const controls=lens?btn('sea-snap',L('Fotografar','Take photo'),'gold'):album?btn('sea-next',L('Seguinte','Next'),'gold'):btn('sea-quiz',L('Identificar','Identify'),'gold')
  return '<div class="viewfinder"></div><div class="bayShow seaShot"><b>'+(lens?L('Caixa de vidro','Glass box'):L('Recife ','Reef ')+(viewSite+1)+'/3')+'</b>'+controls+btn('play',L('Sair','Exit'))+'</div>'
 }
 if(n==='shoreJob'){
  const i=coastalJob-1,r=lagoonJobs()[i-14]
  return card(localCode(i)+' · '+localNames[i],r[1],g.errands&(1<<i)?lagoonReplay():g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+i,L('Começar','Start'),'gold full'))
 }
 if(n==='reefQuiz')return card('S35 · Noémia',L('Que legenda descreve o que viste?','Which caption describes what you saw?'),[L('Areia com ondulações','Rippled sand'),L('Pradaria de ervas marinhas','Seagrass meadow'),L('Coral ramificado','Branching coral')].map((v,i)=>seaBtn('reef'+i,v)).join('')+seaBtn('again',L('Voltar a ver','Look again')))
 if(n==='net')return card('S36 · Zito',g.progress===5?L('Duas garrafas de plástico, duas latas e um pano limpo. O que juntamos no saco do metal?','Two plastic bottles, two cans and clean cloth. What goes in the metal bag?'):L('«Já separámos as latas e as garrafas. Que tal uma bandeira para a regata?»','“Cans and bottles sorted. How about a flag for the regatta?”'),g.progress===5?seaBtn('bottles',L('As garrafas','Bottles'))+seaBtn('cans',L('As latas','Cans')):seaBtn('sew',L('Coser o pano e iniciar a regata','Sew the flag and start the race'),true))
 if(n==='lens')return card('S35 ✓ · 125 MT',L('A Noémia ofereceu-te a lente. Na praia de Vilankulo, abre o diário para rever os três habitats.','Noémia gave you the lens. Open your journal in Vilankulo to see all three habitats again.'),diary)
 return ''
}
let directShot=false,storySail=false
function lagoonAct(a){
 const g=game
 if(g.area!==17)return
 const start=n=>{tripTime=0;show(n)}
 if(a==='tour'&&['guideSea','pierTour'].includes(mode)){
  if(riding)park()
  storySail=mode==='guideSea'&&g.reports===14&&!g.glass
  return start('voyage')
 }
 if(a==='land'&&(mode==='race'||mode==='voyage')){
  if(mode==='voyage'&&storySail){g.glass=1;return keep('rings')}
  return show('play')
 }
 if(a==='chart'&&mode==='guideSea'&&g.glass===1)return show('rings')
 if(mode==='rings'&&g.glass===1){
  if(/^hear[012]$/.test(a)){for(const t of [[0,.2,.94],[0,.47,.94],[0,.74,.94]][+a.slice(-1)])tone(587,.21,.1,t);return}
  if(a==='choose0'){g.glass=3;chime(true);return keep('trace')}
  return note(L('Procura os dois primeiros anéis juntos.','Look for the first two rings together.'))
 }
 if(g.glass===3){
  if(a==='swim'&&mode==='trace'){park();return followStory()}
  if(a==='down'&&mode==='atBuoy'&&swimming()){setDiving(true);return show('play')}
  if(a==='direct'&&['trace','guideSea','atBuoy'].includes(mode)||a==='diveCam'&&mode==='atBuoy'&&submerged&&!g.guideRescue&&dist(1)<2.3){
   directShot=a==='direct';viewSite=3;return show('scope')
  }
  if(a==='snap'&&mode==='scope'&&viewSite===3){
   g.photographer=directShot?2:1;g.glass=7;chime(true)
   if(swimming())setDiving(false)
   return keep('play',L('Fotografia guardada · Regressa à Noémia','Photo saved · Return to Noémia'))
  }
 }
 if(a==='label'&&mode==='guideSea'&&g.glass===7&&dist(0)<2.3){g.glass=15;g.reports=15;chime(true);return keep('glassEnd')}
 if(a==='race'&&g.errands&32768)return start('race')
 if(a==='album'&&g.errands&16384){viewSite=0;return show('scope')}
 if(a==='next'&&mode==='scope'&&viewSite<3&&g.errands&16384){viewSite=(viewSite+1)%3;return show('scope')}
 if(!sideNear())return
 function award(){
  g.errands|=1<<(g.side-1);g.coins+=fees[g.side-1];g.tracking=false;g.progress=g.side=0;waypoint=-1;chime(true);save()
 }
 if(g.side===15&&viewSite===g.progress){
  if(a==='quiz'&&mode==='scope')return show('reefQuiz')
  if(mode!=='reefQuiz')return
  if(a==='again')return show('scope')
  if(a!=='reef'+[2,1,0][viewSite])return note(L('Revê a imagem com a Noémia.','Look again with Noémia.'))
  if(viewSite===2){award();return show('lens')}
  viewSite=++g.progress;return keep('scope')
 }
 if(g.side===16&&mode==='net'){
  if(a==='cans'&&g.progress===5){g.progress=6;return keep('net')}
  if(a==='sew'&&g.progress===6){award();return start('race')}
  return note(L('Procura os dois recipientes de metal.','Find the two metal containers.'))
 }
}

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

// M24 and the two optional stories share the waterfront, but keep separate progress.
const pierStops=[[8,94],[0,73],[0,66],[0,59],[-8,84],[0,98]]
const onPier=(x,z)=>Math.abs(x)<1.94&&z>=56.7&&z<76.6
function pierDefaults(){return {scoreCard:0,restOrder:0,recital:0,sharkPose:0}}
function validPier(g){
 return Number.isFinite(g.sharkPose)&&g.sharkPose>=0&&g.sharkPose<=1e7&&Number.isInteger(g.scoreCard)&&g.scoreCard>=0&&g.scoreCard<=15&&
 (!g.scoreCard||g.reports>=15&&(g.scoreCard&1)===1)&&
 [0,1,2,3].includes(g.restOrder)&&(!g.restOrder||g.scoreCard===15)&&
 [0,1,2].includes(g.recital)&&!!g.recital===(g.reports>=16)&&(!g.recital||g.restOrder===3)
}
function pierLabel(i){
 return ['Amélia',L('A · Volta','A · Return'),L('B · Pela','B · With'),L('C · Maré','C · Tide'),L('Igreja Velha','Old Church'),L('Viagens','Departures'),'','',L('Arcadas','Arcades'),'Olívia'][i]
}
function pierMission(g){
 const k=g.scoreCard?[1,2,3].find(i=>!(g.scoreCard&(1<<i)))||0:0
 return [24,18,k,!g.scoreCard?L('Mostra a fotografia à Amélia.','Show the photo to Amélia.'):k?L('Lê a placa ','Read plaque ')+pierLabel(k):g.restOrder<3?L('Leva os versos à escola de música.','Bring the verses to the music school.'):L('Escolhe quem toca na escola.','Choose a performer at school.')]
}
function pierHint(i){
 return i?L('Vai a pé pela ponte-cais. Cada placa guarda uma frase e uma pausa. Podes recolhê-las em qualquer ordem.','Walk down the pier. Each plaque holds a line and a rest. Collect them in any order.'):game.scoreCard?L('Na escola, alinha a pausa de cada verso com o furo do bilhete, da esquerda para a direita.','At school match each rest to a hole in the ticket, left to right.'):L('A Amélia espera no pátio da escola, à direita de quem chega do terminal.','Amélia waits in the schoolyard, on the right as you arrive from the terminal.')
}
function pierSummary(){
 return (game.recital===1?L('Escolhi o coro da escola.','I chose the school choir.'):L('A Amélia tocou a sós.','Amélia played solo.'))+' '+L('Os furos assinalam pedidos de regresso. O da Elisa teve resposta. Quem assinou foi a coordenadora da associação cultural da Maxixe.','The holes marked requests to return. Elisa got an answer signed by the head of the cultural association in Maxixe.')
}
const pierJobs=()=>[
 [L('A última estrofe','The last verse'),L('Recolhe as versões de Ilda, Abel e Rosa nas placas dos três barcos. Leva os nomes e as melodias à Amélia para compor um refrão.','Collect Ilda, Abel and Rosa’s versions on the three boat plaques. Bring the melodies and names to Amélia for a new refrain.')],
 [L('A visita do gigante','The visiting giant'),L('Acompanha a Olívia até à costa do Tofo. Observa um tubarão-baleia, identifica o padrão e guarda a fotografia sem coordenadas.','Join Olívia off Tofo. Observe a whale shark, identify its markings and save the picture without coordinates.')]]
const pierNames=['Ilda','Abel','Rosa'],pierRests=[2,3,1]
function pierLine(i){
 return [L('Do outro lado, uma cadeira espera.','A chair waits on the other side.'),L('Guarda o meu lugar até voltar.','Keep my place until I return.'),L('Parti com a maré da manhã.','I left with the morning tide.')][i]
}
function pierPrompt(){
 const k=game.progress
 return game.side===17?(k<3?L('Recolher versão de ','Collect version by ')+pierNames[k]:L('Juntar as três versões','Combine all three versions')):[L('Escolher posição','Choose position'),L('Fotografar','Take photo'),L('Identificar padrão','Identify pattern')][k]
}
function pierReplay(){
 const g=game
 if(g.area!==18)return ''
 return (g.recital?btn('ih-replay',L('♫ Ensaio da escola','♫ School rehearsal'),'full'):'')+
 (g.errands&65536?btn('ih-song',L('♫ Volta pela maré','♫ Return with the tide'),'full'):'')+
 (g.errands&131072?btn('ih-album',L('Álbum marinho','Marine album'),'full'):'')
}
let plate=0,stageTime=0,stageBeat=-1,variation=0,estuary=null
function pierEnter(i,job=false){
 if(job&&game.side===17)return show('verseDesk')
 if(i===9){
  if(game.side===18&&sideNear())return show(['whaleChoice','giantView','giantQuiz'][game.progress])
  return show(game.errands&131072?'marineAlbum':'meetOlivia')
 }
 if(i===0)return show('musicRoom')
 if(i===4)return show('oldChurch')
 if(i===8)return show('arcades')
 if(i>=1&&i<=3){plate=i;return show('pierPlate')}
}
function playPhrase(i){
 const gap=pierRests[i]
 for(let j=1;j<=3;j++){
  tone(148,.12,.05,(j-1)*.47)
  if(j!==gap)tone([392,440,523.25][i]*[1,1.125,1.25][j-1],.31,.09,(j-1)*.47)
 }
}
function restBars(gap,ticket=false){
 return '<span class="restBars">'+[1,2,3].map(n=>'<i class="'+(n===gap?'space':'')+'">'+(n===gap?ticket?'○':'–':ticket?'·':'♪')+'</i>').join('')+'</span>'
}
function pierPage(n){
 const g=game
 if(!g||g.area!==18)return ''
 const action=(id,t,main=false)=>btn('ih-'+id,t,main?'gold full':'full')
 const card=(title,content,more='')=>panel(title,'<p>'+content+'</p>'+more+row(closeCard()))
 const job=i=>g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+i,L('Começar','Start'),'gold full')
 const credits=L('Ilda · melodia　/　Abel · ritmo　/　Rosa · resposta','Ilda · melody　/　Abel · rhythm　/　Rosa · reply')
 if(n==='oldChurch')return card(pierLabel(4),L('A torre fica ao lado do frontão curvo. Na praça, os alunos contam as badaladas antes de entrar no ensaio.','The tower stands beside the curved gable. In the square the students count the chimes before rehearsal.'),action('chime',L('Ouvir o sino','Hear the bell')))
 if(n==='arcades')return card(pierLabel(8),L('As arcadas fazem sombra nos dois pisos. A rua prolonga-se até à ponte-cais. No Arquivo Sonoro, a Ilda guardou o som desta varanda.','The arches shade both floors. The road runs to the pier. Ilda kept the sound of this veranda in the Sound Archive.'))
 if(n==='musicRoom'){
  const extra=g.errands&65536?action('song',L('Ouvir «Volta pela maré»','Listen to “Return with the tide”')):btn('l-'+(g.side?'jobs':'job16'),'S37 · '+pierJobs()[0][0],'full')
  if(g.reports<15)return card('Amélia',L('«Os três barcos têm nomes que, lidos em voz alta, dão o início de uma canção. Queres ajudar a terminá-la?»','“Read the three boat names aloud and you have the start of a song. Will you help finish it?”'),extra)
  if(g.recital)return card('M24 ✓ · Amélia',pierSummary(),action('replay',L('Rever o ensaio','Replay rehearsal'),true)+extra)
  if(!g.scoreCard)return card('M24 · Amélia',(g.photographer===1?L('«Foste tu que fotografaste a caixa?','“You photographed the box yourself?'):L('«Reconheço a fotografia da Noémia.','“I recognise Noémia’s photo.'))+L(' O laboratório guardou uma pauta e uma cópia do bilhete zero. A canção conta a viagem da Elisa sem dizer o nome dela. Os versos estão no cais.»',' The lab saved a score and a copy of ticket zero. The song tells Elisa’s story without naming her. Find its lines on the pier.”'),action('ticket',L('Levar o bilhete','Take the ticket'),true)+extra)
  if(g.scoreCard!==15)return card('Amélia',pierHint(1),[1,2,3].map(i=>line(pierLabel(i),g.scoreCard&(1<<i)?'✓':'…')).join('')+extra)
  if(g.restOrder===3)return card('Amélia',L('«A pauta está completa. Ouve-a aqui na escola. Para a divulgar, precisamos de autorização à parte.»','“The score is complete. Listen here at school. Sharing it would require separate permission.”'),action('choir',L('Pedir ao coro','Ask the choir'),true)+action('solo',L('Amélia a solo','Amélia solo'))+extra)
  const k=g.restOrder
  return card(L('Bilhete zero','Ticket zero')+' · '+(k+1)+'/3',L('O círculo marca o silêncio. Escolhe a frase cuja pausa coincide com o furo. Cada batida grave marca um tempo.','The circle marks silence. Choose the line whose rest matches the hole. The low beat counts time.'),'<div class="stub">'+[1,2,3].map(j=>'<div class="'+(j===k+1?'focus':'')+'">'+restBars(j,true)+'</div>').join('')+'</div>'+[0,1,2].map(i=>pierRests[i]<=k?line(pierLabel(i+1),'✓'):row(btn('ih-rest'+i,'ABC'[i]+' '+restBars(pierRests[i])),btn('ih-hear'+i,L('Ouvir','Listen')+' ♫'))).join('')+extra)
 }
 if(n==='pierPlate'){
  const i=plate-1
  return card(pierLabel(plate),pierLine(i),'<blockquote>'+pierNames[i]+'　'+restBars(pierRests[i])+'</blockquote>'+action('hear'+i,L('Ouvir a frase','Hear the phrase'))+(g.reports===15&&g.scoreCard&&!(g.scoreCard&(1<<plate))?action('copy',L('Copiar verso e pausa','Copy line and rest'),true):g.scoreCard&(1<<plate)?line('M24','✓'):'')+(plate===3?bayTicket():'')+(g.errands&65536?action('song',L('Volta pela maré','Return with the tide')):''))
 }
 if(n==='verseDesk'){
  const k=g.progress
  return k<3?card('S37 · '+pierNames[k],pierLine(k),'<blockquote>'+restBars(pierRests[k])+'</blockquote>'+action('hear'+k,L('Ouvir','Listen'))+action('collect',L('Anotar com o nome','Credit this version'),true)):card('S37 · Amélia',L('«Três barcos, três vozes. Quem assina o refrão?»','“Three boats, three voices. Who gets the credit?”'),action('credit',credits)+action('alone',L('Só a Amélia','Only Amélia')))
 }
 if(n==='recital')return '<div class="pierShow"><b id="pierLyric">'+L('Ensaio','Rehearsal')+'</b>'+btn('ih-finish',L('Terminar','Finish'))+'</div>'
 if(n==='pierEnd')return card('M24 ✓ · Inhambane',pierSummary(),btn('book',L('Diário','Journal'),'full gold'))
 if(n==='chorusEnd')return card('S37 ✓ · 100 MT',credits+'<br>'+L('O refrão ficou no diário e podes ouvi-lo nos barcos do cais.','The refrain is in your journal and on the boats at the pier.'),action('song',L('Repetir','Replay')))
 if(n==='meetOlivia')return card('S38 · Olívia',pierJobs()[1][1],job(17))
 if(n==='whaleChoice')return card('S38 · Olívia',L('«O barco pode ficar de lado, fora do percurso do peixe. De onde vamos observar as pintas?»','“The boat can stay to the side, away from the animal’s path. Where should we observe the spots from?”'),action('across',L('À frente do peixe','Ahead of the fish'))+action('side',L('De lado, à distância','From the side, at a distance')))
 if(n==='giantView')return '<div class="viewfinder"></div><div class="pierShow seaShot"><b id="giantText">'+L('Costa do Tofo','Tofo coast')+'</b>'+(g.errands&131072?'':btn('ih-capture',L('Fotografar','Take photo'),'gold'))+btn('play',L('Sair','Exit'))+'</div>'
 if(n==='giantQuiz')return card('S38 · '+L('Fotografia','Photograph'),L('Observa a pele atrás das guelras. Que padrão reconheces?','Look behind the gills. Which pattern do you recognise?'),'<div class="marinePrint">'+giantPhoto()+'</div>'+action('stripes',L('Riscas escuras','Dark stripes'))+action('spots',L('Filas de pintas claras','Rows of pale spots'))+action('inspect',L('Voltar a observar','Observe again')))
 if(n==='seaPrivacy')return card('Olívia',L('«A equipa só precisa do padrão para comparar as fotografias. Que dados ficam na ficha?»','“The team needs only the pattern to compare pictures. What should we keep on the record?”'),action('anon',L('Padrão e região','Pattern and region'))+action('precise',L('Incluir posição exacta','Include exact position')))
 if(n==='marineAlbum')return card('S38 ✓ · '+L('Álbum marinho','Marine album'),L('Tubarão-baleia · Costa de Inhambane. Filas de pintas claras atrás das guelras. A equipa recebeu a ficha sem coordenadas.','Whale shark · Inhambane coast. Rows of pale spots behind the gills. The team received the record without coordinates.'),'<div class="marinePrint">'+giantPhoto()+'</div>'+action('tour',L('Passeio guiado','Guided tour'),true))
 return ''
}
function pierAct(a){
 const g=game
 if(g.area!==18)return
 const near=i=>dist(i)<2.65
 const play=n=>{variation=n;stageBeat=-1;stageTime=0;show('recital')}
 const view=()=>{swimTime=0;show('giantView')}
 if(a==='chime'&&mode==='oldChurch'){for(const d of [0,.67,1.34]){tone(392,1.2,.11,d);tone(786,.81,.036,d)}return}
 if(a==='ticket'&&mode==='musicRoom'&&near(0)&&g.reports===15&&!g.scoreCard){g.scoreCard=1;park();return followStory()}
 if(/^hear[012]$/.test(a)&&['musicRoom','pierPlate','verseDesk'].includes(mode))return playPhrase(+a.slice(-1))
 if(a==='copy'&&mode==='pierPlate'&&near(plate)&&g.reports===15&&g.scoreCard){
  g.scoreCard|=1<<plate;chime(true);return keep('play',pierMission(g)[3])
 }
 if(mode==='musicRoom'&&g.reports===15&&near(0)&&g.scoreCard===15){
  if(/^rest[012]$/.test(a)&&g.restOrder<3){
   const i=+a.slice(-1)
   if(pierRests[i]!==g.restOrder+1)return note(L('Compara a posição do traço com o círculo.','Match the dash to the circle.'))
   g.restOrder++;playPhrase(i);return keep('musicRoom')
  }
  if((a==='choir'||a==='solo')&&g.restOrder===3){
   g.recital=a==='choir'?1:2;g.reports=16;waypoint=-1;save();return play(g.recital)
  }
 }
 if(a==='finish'&&mode==='recital')return show(variation===3?'chorusEnd':'pierEnd')
 if(a==='replay'&&g.recital)return play(g.recital)
 if(a==='song'&&g.errands&65536)return play(3)
 if(a==='album'&&g.errands&131072)return show('marineAlbum')
 if(a==='tour'&&g.errands&131072&&mode==='marineAlbum')return view()
 if(!sideNear())return
 function reward(){
  g.errands|=1<<(g.side-1);g.coins+=fees[g.side-1];g.side=g.progress=0;g.tracking=false;waypoint=-1;save()
 }
 if(mode==='verseDesk'&&g.side===17){
  if(a==='collect'&&g.progress<3){g.progress++;return keep('play',sideText())}
  if(g.progress===3&&a==='credit'){reward();return play(3)}
  if(a==='alone')return note(L('Lembra-te das três contribuições.','Remember all three contributors.'))
 }
 if(g.side!==18)return
 if(mode==='whaleChoice'&&g.progress===0){
  if(a==='across')return note(L('Deixa o caminho livre.','Leave its path clear.'))
  if(a==='side'){g.progress=1;save();return view()}
 }
 if(mode==='giantView'&&a==='capture'&&g.progress>=1){g.sharkPose=swimTime;g.progress=2;chime(true);return keep('giantQuiz')}
 if(g.progress!==2)return
 if(mode==='giantQuiz'){
  if(a==='inspect')return view()
  if(a==='spots')return show('seaPrivacy')
  if(a==='stripes')return note(L('Repara nos pontos claros.','Look for pale spots.'))
 }
 if(mode==='seaPrivacy'){
  if(a==='precise')return note(L('Retira a posição exacta da ficha.','Remove the exact location.'))
  if(a==='anon'){reward();return show('marineAlbum')}
 }
}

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

// The encounter is staged in an isolated scene. Store only pose and framing, never GPS or a blob in a save.
let swimTime=0,diveStage=null
function makeGiant(){
 flush()
 const water=new T.Scene(),lens=new T.PerspectiveCamera(46,1,.05,96),fish=group(water),joints=[],shoal=[]
 water.background=new T.Color(0x087995);water.fog=new T.FogExp2(0x087995,.036)
 water.add(new T.HemisphereLight(0xd6fcff,0x78bacc,2.09))
 const sun=new T.DirectionalLight(0xfffee6,2.25);sun.position.set(-6,12,4);water.add(sun)
 const blue=0x27516a,belly=0xc3dfd3,fleck=0xfff3be,mid=0x426d7b
 const sections=[[-4.86,.28,.87],[-4.6,.51,1.24],[-4.12,.7,1.51],[-3,.94,1.58],[-1.47,1.11,1.46],[0,1.04,1.18],[1.64,.71,.77],[3.38,.33,.33],[4.38,.235,.175]]
 // Interpolate the body cross sections. Spot positions follow each slice of skin.
 for(let i=0;i<46;i++){
  const x=-4.8+i*.2,j=sections.findIndex(k=>k[0]>x),a=sections[j-1],c=sections[j],r=(x-a[0])/(c[0]-a[0])
  const h=a[1]+r*(c[1]-a[1]),w=a[2]+r*(c[2]-a[2]),node=group(fish,x,0,0)
  joints.push(node)
  for(let k=-7;k<=7;k++){
   const y=h*k/7.5,d=w*Math.sqrt(1-(k/7.55)**2)
   b(0,y,0,.215,.145*h,d*2,k< -3?belly:k===-3?0x83a9a8:k<0?mid:k===4?0x375f78:blue)
   if(k>=-2&&i%2===0&&(k+2)%2===0){
    const sz=(.074+.02*sin(i*7+k))*Math.min(1,h*1.8)
    for(let side of [-1,1])b(.035*sin(k*2+i),y,d*side,sz,sz,.038,fleck)
   }
  }
  if(i%2===0)for(let k=-2;k<=2;k++)b(0,h*.992,k*w*.13,.079,.052,.075,fleck)
  for(let side of [-1,1]){
   if(i===3){
    b(0,.01,w*side,.245,.229,.12,0x112531);b(-.049,.061,(w+.071)*side,.066,.072,.03,white)
   }
   if(i>=7&&i<=11){
    for(let k=-3;k<=2;k++)b(-.026*k,h*k/7.5,side*(w*Math.sqrt(1-(k/7.55)**2)+.016),.071,.154*h,.054,0x102d45)
   }
   if(i===13||i===27)for(let k=0;k<13;k++){
    const size=i===13?1:.48
    b(size*k*.127,-h*.53-size*k*.04,side*(w*.78+k*.14*size),size*(1.51-.105*k),size*.17,size*.18,mid)
   }
  }
  if(i===20||i===35){
   const size=i===20?1:.51
   for(let k=0;k<12;k++)b(k*.068*size,h*.85+k*.124*size,0,(1.55-.119*k)*size,.14*size,(.46-.03*k)*size,blue)
  }
  if(i===0){
   b(-.113,-.07,0,.08,.119,1.7,0x102836);b(-.119,-.18,0,.07,.074,1.73,belly)
  }
  if(i===45)for(let side of [-1,1]){
   for(let k=0;k<(side>0?18:11);k++){
    b(.073*k+.0021*k*k,side*k*.126,0,.85-.043*k,.146,.22-k*.008,k%4?blue:mid)
    if(k%3===1)b(.088*k,side*k*.126,.11-k*.004,.069,.069,.032,fleck)
   }
  }
  flush(node,mat,false)
 }
 for(let i=0;i<19;i++){
  const p=group(water)
  b(0,0,0,.47,.148,.093,i%3?0x8ad6d0:gold);b(-.14,.017,0,.061,.061,.104,0x183c56)
  b(.26,0,0,.157,.2,.056,i%3?0x48a8ba:ochre,0,.7);flush(p,mat,false);shoal.push(p)
 }
 b(0,-5.98,-4,85,.32,52,0x4b9a9c)
 for(let j=0;j<116;j++){
  const x=17*sin(42*j),z=-6+10*cos(j*4.7),h=.25+.66*(1+sin(j*12.71))
  b(x,-5.8+h*.5,z,1.63,h,1.91,j%3?0x246475:0x308682)
  for(let k=-1;k<=1;k++)b(x+k*.26,-5.7+h,z,.173,.91+.46*sin(j+k),.16,j%4?0x54a887:0xd87653,0,-k*.36)
 }
 flush(water,mat,false)
 const veil=new T.MeshBasicMaterial({color:0x9cfff6,opacity:.047,transparent:true,depthWrite:false})
 for(let i=0;i<11;i++)b(-17+i*3.8,4,-7-i%4,1+(i%3),24,.19,white,0,-.38)
 flush(water,veil,false)
 return {water,lens,fish,joints,shoal}
}
function renderGiant(t,guide){
 const {water,lens,fish,joints,shoal}=diveStage||(diveStage=makeGiant())
 const s=Math.max(1,1.88/camera.aspect),close=guide?(1-cos(t*.52))*.5:0
 lens.aspect=camera.aspect;lens.updateProjectionMatrix()
 water.fog.density=.036/s
 fish.position.set(-.29*sin(t*.65),.12*sin(t),0)
 fish.rotation.y=-.14+.12*sin(t*.43)
 joints.forEach((p,i)=>{
  const u=i/45
  p.position.z=1.03*u**3*sin(2.36*t-u*5)
  p.rotation.y= -.32*u*u*sin(2.36*t-u*5)+.56*u**3*cos(2.36*t-u*5)
 })
 shoal.forEach((p,i)=>{
  p.position.set(i<4?-2+i*.92+.16*sin(t+i):14-(t*(.83+i*.029)+3.19*i)%28,i<4?-1.38+.18*sin(t*2+i):1.15+2.26*sin(i*3)+.17*cos(t+i),i<4?1.23:-4-i%4)
  p.rotation.y=.21*cos(6*t+i)
 })
 lens.position.set(-3.7+2.1*sin(t*.42),1.58+.76*cos(t*.72),(9.39-4.92*close)*s)
 lens.lookAt(-.13-2.52*close,.04,0)
 renderer.render(water,lens)
}
function giantFrame(dt){
 swimTime+=dt
 const tour=!!(game.errands&131072),label=by('giantText')
 renderGiant(swimTime,tour)
 if(label)label.textContent=tour?[L('Tubarão-baleia · Tofo','Whale shark · Tofo'),L('Repara nas cinco fendas das guelras.','Look for the five gill slits.'),L('As pintas ajudam a distinguir cada indivíduo.','The spots help identify individuals.')][Math.floor(swimTime/4)%3]:L('Enquadra as pintas atrás das guelras.','Frame the spots behind the gills.')
}
function giantPhoto(){
 if(!renderer.domElement.toDataURL)return ''
 renderGiant(game.sharkPose||0,false)
 return '<img alt="'+L('Tubarão-baleia','Whale shark')+'" src="'+renderer.domElement.toDataURL('image/jpeg',.87)+'">'
}

// Maxixe • the association holds the contact. The player only carries a sealed reply request.
const maxixeStops=[[-7,84],[-10,94],[-4,89],[-4.45,96],[0,60],[0,98]]
const maxixeExtras=[[-12.45,84],[8,94],[5.63,84],[12.28,84]]
const bandBit=262144,iceBit=524288
function maxixeDefaults(){return {sealed:0,reply:0,callAt:0,callPeriod:-1,seats:0,iceRoute:0}}
function validMaxixe(g){
 return [0,1,3,7,15].includes(g.sealed)&&(!g.sealed||g.reports>=16)&&
 [0,1,2].includes(g.reply)&&!!g.reply===(g.sealed===15)&&!!g.reply===(g.reports>=17)&&
 Number.isFinite(g.callAt)&&g.callAt>=0&&[-1,0,1,2,3].includes(g.callPeriod)&&
 (g.sealed===7?g.callAt>0:g.callAt===0&&g.callPeriod===-1)&&
 Number.isInteger(g.seats)&&g.seats>=0&&g.seats<=255&&(!g.seats||g.side===19&&g.progress>0)&&
 !(g.side===19&&g.progress===2&&g.seats!==119)&&[0,1,2,3].includes(g.iceRoute)&&
 !!g.iceRoute===(g.side===20&&g.progress>0)
}
function maxixeLabel(i){
 return ['Dona Luzia',L('Encomendas','Parcels'),L('Balcão','Desk'),L('Telefone','Phone'),L('Ponte-cais','Pier'),L('Viagens','Departures'),'','','Félix','Lena',L('Banca A','Stall A'),L('Banca B','Stall B')][i]
}
function mxPeriod(g){return Math.floor(g.dayMinute/360)}
function callReady(g){
 return g.sealed===7&&(g.callPeriod===-1||g.seconds>=g.callAt||g.dayMinute>=0&&g.callPeriod!==mxPeriod(g))
}
function checkReply(g){
 if(g.sealed===7&&g.callPeriod!==-1&&callReady(g)){
  g.callAt=Math.max(.001,g.seconds);g.callPeriod=-1
  tone(587,.31,.095);tone(784,.31,.07,.34)
  note(L('Dona Luzia · Já podes atender na Maxixe.','Dona Luzia · Your call is ready in Maxixe.'));save()
 }
}
function maxixeMission(g){
 const k=[0,1,3,7].indexOf(g.sealed)
 return [25,19,k,[L('Fala com a Dona Luzia na associação.','Meet Dona Luzia at the association.'),L('Entrega a carta fechada nas Encomendas.','Deliver the sealed letter at Parcels.'),L('Confirma a autorização ao balcão.','Check consent at the desk.'),callReady(g)?L('Atende com o Dário.','Join Dário at the phone.'):L('Espera junto ao telefone ou explora.','Wait at the phone or explore.')][k]]
}
function maxixeHint(g){
 return [L('Atravessa a avenida. A associação fica do lado esquerdo, perto do cais.','Cross the avenue. The association is on the left near the pier.'),L('O armazém fica na rua do terminal. Mantém a carta fechada.','Look for the warehouse on the terminal road. Keep the letter sealed.'),L('O balcão confirma quem pode ouvir. A morada fica com a associação.','The desk confirms who may listen. The address stays at the association.'),L('Podes avançar a espera no telefone ou fazer outra actividade. A chamada fica disponível até voltares.','Wait at the phone or do another activity. The call will be held for you.')][[0,1,3,7].indexOf(g.sealed)]
}
function maxixeSummary(){
 return (game.reply===1?L('Deixei o Dário ouvir a mãe em privado.','I let Dário listen to his mother in private.'):L('O Dário pediu-me que ficasse para ouvir a Elisa.','Dário asked me to stay and listen to Elisa.'))+' '+L('Eles já falavam há meses. O Dário tinha omitido essa parte. Um pacote seguiu para Xai-Xai.','They had been talking for months. Dário had left that out. A parcel went to Xai-Xai.')
}
function maxixeJobs(){return [
 [L('Uma sala para seis','A room for six'),L('Combina o ensaio com o Félix, põe seis cadeiras no pátio e guarda as caixas. Deixa livre a saída e reserva espaço para a timbila.','Book rehearsal with Félix, arrange six chairs in the yard and put away the cases. Leave the exit and space for the timbila clear.')],
 [L('A viagem do gelo','The ice run'),L('Vê onde bate o sol e qual é a fila maior. Entrega gelo às duas bancas, recolhe os dois recibos e volta à Lena.','Check the sun and the queues. Deliver ice to both stalls, get both receipts and return to Lena.')]]}
function maxixePrompt(){
 const g=game
 return g.side===19?[L('Marcar ensaio','Book rehearsal'),L('Arrumar cadeiras','Arrange chairs'),L('Guardar caixas','Stow cases')][g.progress]:
 [L('Escolher percurso','Plan deliveries'),L('Primeira entrega','First delivery'),L('Segunda entrega','Second delivery'),L('Mostrar os recibos','Show receipts')][g.progress]
}
function maxixeReplay(){
 return game.area===19&&game.errands&bandBit?btn('mx-room',L('♫ Sala de música','♫ Music room'),'full'):''
}
const iceFirst=g=>g.dayMinute>=720&&g.dayMinute<1080?2:1
const mxBtn=(a,t,main=false)=>btn('mx-'+a,t,main?'gold full':'full')
const bayTicket=()=>mxBtn('sail',L('Atravessar para ','Sail to ')+region(37-game.area),true)
function maxixeEnter(i,job=false){
 const g=game
 if(job)return show(g.side===19?['bandMeet','bandSeats','bandCase'][g.progress]:['icePlan','iceStop','iceStop','iceEnd'][g.progress])
 if(i===10||i===11)return show(i===10?'stallA':'stallB')
 return show(['luzia','mxBag','mxDesk','mxCall','mxPier','ferry','','','bandLobby','iceLobby'][i])
}
function maxixePage(n){
 const g=game
 if(!g||g.area<18)return ''
 if(n==='passage')return '<div class="pierShow mxDeck"><b id="mxLeg">'+region(g.area)+' → '+region(37-g.area)+'</b>'+mxBtn('land',L('Desembarcar','Disembark'))+'</div>'
 if(g.area!==19)return ''
 const action=mxBtn
 const card=(title,t,items='')=>panel(title,'<p>'+t+'</p>'+items+row(closeCard()))
 const job=i=>g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+i,L('Começar','Start'),'gold full')
 const third=g.invite===1
 const status=g.reports<16?L('A Amélia vai dar-te uma pista na escola de música de Inhambane.','Amélia has a clue at the music school in Inhambane.'):g.reply?maxixeSummary():maxixeMission(g)[3]
 if(n==='mxPier')return card(L('Ponte-cais da Maxixe','Maxixe pier'),L('Daqui vêem-se as velas e a outra margem. A embarcação leva passageiros e carga.','You can see sails and the opposite shore. The boat carries passengers and cargo.'),bayTicket())
 if(n==='luzia'){
  if(g.reports!==16||g.sealed)return card('Dona Luzia',status,action('book',L('Ler o livro de visitas','Read the guest book')))
  return card('M25 · '+L('O nome escolhido','The chosen name'),L('«A Elisa sobreviveu à cheia. Passou anos a reunir pedidos de famílias separadas. Deixou o contacto à nossa guarda.»','“Elisa survived the flood. She spent years collecting requests from families who lost each other. She trusted us with her contact details.”'),'<blockquote>'+ (third?L('O Dário veio contigo. A carta vai directamente para ele.','Dário travelled with you. The letter goes straight to him.'):L('Ainda não avisaste o Dário. A Celina pode encaminhar a carta.','You have not told Dário yet. Celina can forward the letter.'))+'</blockquote>'+action('take',L('Levar a carta fechada','Take sealed letter'),true)+action('book',L('Livro de visitas','Guest book')))
 }
 if(n==='signatures')return card(L('Livro de visitas','Guest book'),L('«Chegámos com as mãos vazias. A vizinhança emprestou-nos os instrumentos. Deixámos a primeira música para quem nos abriu a porta.»','“We arrived empty-handed. The neighbours lent us their instruments. Our first song was for the people who let us in.”'),'<blockquote>Félix · Bia · Telma · Tomé · Rui · Zaida</blockquote>')
 if(n==='mxBag')return card(L('Encomendas','Parcels'),g.sealed===1?L('O nome do destinatário está no sobrescrito. A carta continua fechada.','The recipient’s name is on the envelope. The letter is still sealed.'):status,g.sealed===1?action('send',third?L('Entregar ao Dário','Give to Dário'):L('Encaminhar pela Celina','Forward through Celina'),true)+action('open',L('Abrir o sobrescrito','Open the envelope')):'')
 if(n==='mxDesk')return card('Dona Luzia · '+L('Balcão','Desk'),g.sealed===3?L('«A Elisa aceita falar com o Dário. Podes ficar se ele quiser. O contacto permanece aqui. Que informação levas para o diário?»','“Elisa agrees to speak to Dário. You may stay if he wants. We keep her contact here. What goes in your journal?”'):status,g.sealed===3?action('address',L('Marcar a morada no mapa','Mark her address on the map'))+action('agree',L('Apenas a autorização','Consent only')):'')
 if(n==='mxCall'){
  if(g.sealed!==7)return card(L('Telefone','Phone'),status)
  if(!callReady(g))return card(L('À espera da chamada','Waiting for the call'),L('Podes continuar a explorar ou esperar aqui até ao próximo período. A resposta fica guardada.','Keep exploring or wait here until the next part of the day. The reply will be held for you.'),action('wait',L('Esperar aqui','Wait here'),true))
  return card('Dário',L('«É a minha mãe. Ela disse que posso pôr o telefone em alta-voz. Podes ficar, se quiseres.»','“It’s my mother. She says I can put her on speaker. You can stay if you like.”'),action('alone',L('Dar privacidade ao Dário','Give Dário privacy'))+action('together',L('Ouvir com ele','Listen together')))
 }
 if(n==='mxEnd')return card('M25 ✓ · Maxixe',g.reply===1?L('Dário pousa o telefone. «Eu devia ter-te contado. A minha mãe e eu já falávamos há meses. Ela acaba de enviar um pacote para Xai-Xai.»','Dário hangs up. “I should have told you. My mother and I have been speaking for months. She just sent a parcel to Xai-Xai.”'):L('Elisa sorri ao telefone. «Filho, há meses que te falo daquela caixa. Hoje seguiu para Xai-Xai.» Dário baixa os olhos. «Essa parte nunca te contei.»','Elisa smiles over the phone. “Son, I’ve been telling you about that box for months. I sent it to Xai-Xai today.” Dário looks down. “I never told you that part.”'),btn('book',L('Diário','Journal'),'full gold'))
 if(n==='bandLobby'||n==='bandMeet'){
  if(g.errands&bandBit)return card('Félix',L('A sala é vossa. Queres ensaiar outra vez?','The room is yours. Another rehearsal?'),action('room',L('Sala de música','Music room'),true)+action('book',L('Assinaturas','Signatures')))
  return card('S39 · '+maxixeJobs()[0][0],maxixeJobs()[0][1],n==='bandMeet'?action('reserve',L('Reservar o pátio','Book the yard'),true):job(18))
 }
 if(n==='bandSeats'){
  const count=g.seats.toString(2).split('1').length-1
  let grid=''
  for(let i=0;i<8;i++)grid+=btn('mx-seat'+i,(g.seats&(1<<i)?'✓ ':'')+(i===3?L('Saída','Exit'):i===7?'Timbila':String(i+1)),g.seats&(1<<i)?'gold':'')
  return card('Félix · '+count+'/6',L('Marca seis lugares. A timbila fica ao lado do sexto músico. Deixa livres as duas casas com nome.','Choose six seats. The timbila goes beside the last musician. Leave both labelled spaces clear.'),'<div class="mxSeats">'+grid+'</div>'+action('seated',L('Confirmar lugares','Confirm seats'),true))
 }
 if(n==='bandCase')return card('Félix',L('Onde ficam as caixas dos instrumentos durante o ensaio?','Where do we put the cases during rehearsal?'),action('door',L('Junto à saída','By the exit'))+action('shelf',L('Na estante coberta','On the covered shelf')))
 if(n==='sixShow')return '<div class="pierShow mxBand"><b id="mxBars">'+L('Ensaio privado','Private rehearsal')+'</b>'+action('end',L('Terminar','Finish'))+'</div>'
 if(n==='mxRoom')return card('S39 ✓ · '+L('Sala de música','Music room'),L('Toca nas lâminas para criares uma melodia ou ouve os seis músicos no pátio.','Tap the bars to make your own tune or listen to all six musicians in the yard.'),'<div class="mxKeys">'+[0,1,2,3,4,5,6].map(i=>btn('mx-key'+i,String(i+1))).join('')+'</div>'+action('again',L('Ensaio no pátio','Yard rehearsal'),true)+action('book',L('Ver assinaturas','See signatures')))
 if(n==='iceLobby')return card('S40 · Lena',g.errands&iceBit?L('«Obrigada! A caixa térmica vai contigo. As refeições agora recuperam até 60 pontos.»','“Thank you! Keep the cool box. Meals now restore up to 60 points.”'):maxixeJobs()[1][1],g.errands&iceBit?'':job(19))
 if(n==='icePlan'){
  const first=iceFirst(g)===1
  const busy=L('Ao sol · 6 clientes','In the sun · 6 customers'),quiet=L('À sombra · 2 clientes','In shade · 2 customers')
  return card('S40 · Lena',L('«A banca com mais gente e mais sol precisa do gelo primeiro. O mercado também empresta uma carroça.»','“The hotter, busier stall needs ice first. You can also borrow a market cart.”'),line(maxixeLabel(10),first?busy:quiet)+line(maxixeLabel(11),first?quiet:busy)+row(action('a','A → B'),action('b','B → A'))+action('cart',L('Carroça · duas caixas isoladas','Cart · two insulated boxes')))
 }
 if(n==='iceStop'){
  const i=sideGoal()
  return card('S40 · '+maxixeLabel(i),g.iceRoute===3?L('A carroça trouxe as duas caixas ao mercado. Verifica o selo desta caixa e pede o recibo.','The cart brought both boxes to market. Check this seal and ask for a receipt.'):L('Confere a caixa com a vendedora antes de saíres.','Check the box with the vendor before leaving.'),action('receipt',L('Entregar e recolher recibo','Deliver and collect receipt'),true))
 }
 if(n==='iceEnd')return card('Lena',L('As duas bancas receberam gelo. Trazes os dois recibos?','Both stalls have ice. Do you have both receipts?'),line(maxixeLabel(10),'✓')+line(maxixeLabel(11),'✓')+action('paid',L('Mostrar recibos','Show receipts'),true))
 if(n==='stallA'||n==='stallB')return card(maxixeLabel(n==='stallA'?10:11),L('As caixas de peixe ficam à sombra da cobertura. Procura a Lena na fábrica de gelo, do outro lado da rua.','The fish boxes sit under the awning. Look for Lena at the ice plant across the street.'))
 return ''
}
const mxNotes=[262,294,330,392,440,523,587]
function maxixeAct(a){
 const g=game
 if(a==='sail'&&g.area>=18&&g.area<=19&&['ferry','mxPier','pierPlate'].includes(mode))return startPassage()
 if(a==='land'&&mode==='passage')return finishPassage()
 if(g.area!==19)return
 const near=i=>dist(i)<2.65
 if(a==='book')return show('signatures')
 if(g.reports===16){
  const advanceLetter=n=>{g.sealed=n;return followStory()}
  if(mode==='luzia'&&near(0)&&!g.sealed&&a==='take')return advanceLetter(1)
  if(mode==='mxBag'&&near(1)&&g.sealed===1){
   if(a==='open')return note(L('O destinatário é quem abre a carta.','Only the recipient opens the letter.'))
   if(a==='send')return advanceLetter(3)
  }
  if(mode==='mxDesk'&&near(2)&&g.sealed===3){
   if(a==='address')return note(L('A Elisa autorizou uma conversa. A morada continua reservada.','Elisa agreed to a conversation. Her address stays private.'))
   if(a==='agree'){
    g.callPeriod=g.dayMinute<0?1:mxPeriod(g)
    g.callAt=g.seconds+(g.dayMinute<0?45:360-g.dayMinute%360)
    return advanceLetter(7)
   }
  }
  if(mode==='mxCall'&&near(3)&&g.sealed===7){
   if(a==='wait'&&!callReady(g)){
    if(g.dayMinute>=0)g.dayMinute=((mxPeriod(g)+1)*360)%1440
    g.callAt=Math.max(.001,g.seconds);g.callPeriod=-1;setDistrictLight();return keep('mxCall')
   }
   if(callReady(g)&&(a==='alone'||a==='together')){
    g.reply=a==='alone'?1:2;g.sealed=15;g.callAt=0;g.callPeriod=-1;g.reports=17
    chime(true);return keep('mxEnd')
   }
  }
 }
 if(g.errands&bandBit){
  if(a==='room')return show('mxRoom')
  if(a==='end'&&mode==='sixShow')return show('mxRoom')
  if(mode==='mxRoom'&&a==='again')return startSix()
  if(mode==='mxRoom'&&/^key[0-6]$/.test(a))return tone(mxNotes[+a[3]],.56,.12)
 }
 if(!sideNear())return
 function complete(){
  g.errands|=1<<(g.side-1);g.coins+=fees[g.side-1];g.side=g.progress=g.seats=g.iceRoute=0;g.tracking=false;waypoint=-1;save()
 }
 if(g.side===19){
  if(mode==='bandMeet'&&a==='reserve'){g.progress=1;return keep('bandSeats')}
  if(mode==='bandSeats'){
   if(/^seat[0-7]$/.test(a)){g.seats^=1<<Number(a[4]);return keep('bandSeats')}
   if(a==='seated'){
    if(g.seats!==119)return note(L('Seis cadeiras. Deixa livres a saída e o espaço da timbila.','Six chairs. Keep the exit and instrument space clear.'))
    g.progress=2;return keep('bandCase')
   }
  }
  if(mode==='bandCase'&&g.progress===2){
   if(a==='door')return note(L('Deixa a passagem livre.','Keep the way clear.'))
   if(a==='shelf'){complete();return startSix()}
  }
 }
 if(g.side===20){
  if(mode==='icePlan'&&!g.progress&&['a','b','cart'].includes(a)){
   const route=['','a','b','cart'].indexOf(a)
   if(route!==3&&route!==iceFirst(g))return note(L('Começa pela fila ao sol ou pede a carroça.','Start with the queue in the sun or ask for the cart.'))
   g.iceRoute=route;g.progress=1;return keep('play',sideText())
  }
  if(mode==='iceStop'&&[1,2].includes(g.progress)&&a==='receipt'){g.progress++;chime(true);return keep('play',sideText())}
  if(mode==='iceEnd'&&g.progress===3&&a==='paid'){complete();chime(true);return keep('iceLobby',L('+105 MT · Caixa térmica','+105 MT · Cool box'))}
 }
}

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

// Compact stage for the two shores. A crossing is committed only at disembarkation.
let crossing=null,crossTime=0
function bayLaunch(parent){
 const blue=0x166098,deck=0xfff6dc,glass=0x103d55,rail=0xe8eef2,rust=0xbc3323
 const boat=group(parent)
 for(let j=-10;j<=10;j++){
  const r=Math.max(0,j-5),w=3.27-.094*r*r-.033*Math.max(0,-8-j)**2
  b(j*.48,.04,0,.49,.71,w-.21,blue)
  b(j*.48,.39,0,.49,.16,w,rust)
  b(j*.48,.69,0,.49,.5,w,blue)
  b(j*.48,.98,0,.49,.11,w+.09,deck)
  for(const s of [-1,1]){
   b(j*.48,.79,w*.5*s,.49,.078,.035,white)
   if(j%2===0||j>5)b(j*.48,1.39,w*.49*s,.058,.81,.057,rail)
   for(const y of [1.45,1.78])b(j*.48,y,w*.49*s,.51+r*.096,.052,.059,rail,s*Math.atan(.19*r))
  }
 }
 b(-.64,2.96,0,8.77,.18,3.48,deck);b(-.64,3.08,0,8.83,.16,3.52,blue)
 for(let j=-4;j<=3;j++){
  for(let k of [-1,1]){
   b(j*1.07,2,k*1.49,.088,2.01,.09,deck)
   b(j*1.07,3.51,k*1.56,.073,.72,.073,deck)
  }
  if(j<=1){
   b(j*1.1,1.33,0,.54,.17,2.46,wood)
   b(j*1.1-.25,1.61,0,.14,.66,2.46,wood)
   for(let s of [-1,1])if((j+s)%4!==0){
    const x=j*1.11,z=s*(.82-.15*cos(j)),c=[teal,ochre,0xbe4324,0x1a5685][(7+j+s)%4]
    b(x,1.73,z,.42,.63,.44,c);b(x,2.24,z,.45,.46,.44,j%2?0x814227:0x603422)
    b(x-.05,2.45,z,.48,.19,.48,0x302429);b(x+.22,2.26,z+s*.16,.04,.066,.072,0x2c1d18)
    b(x+.18,1.8,z,.33,.42,.49,0xf58224);b(x+.18,1.78,z,.36,.065,.51,white)
   }
  }
 }
 for(let s of [-1,1]){
  for(let y of [3.48,3.86])b(-.51,y,s*1.56,7.63,.061,.071,deck)
  for(let x of [-3.46,.7,2.58]){
   for(let j=0;j<12;j++){
    let a=j*pi/6
    b(x+.33*cos(a),2.11+.33*sin(a),1.62*s,.145,.197,.113,j%3?0xff5722:deck,0,a)
   }
  }
  for(let j=-3;j<=3;j+=2){
   for(let i=0;i<8;i++)b(j+.25*cos(i*pi/4),.8+.25*sin(i*pi/4),1.71*s,.139,.21,.133,0x142734,0,i*pi/4)
  }
 }
 b(1.39,3.98,0,3.34,1.64,2.43,deck)
 for(let j=0;j<4;j++)b(.17+j*.81,4.29,0,.68,.67,2.47,glass)
 for(let s of [-1,1])b(3.083,4.29,.56*s,.08,.68,1.02,glass)
 b(1.39,4.88,0,3.69,.16,2.74,blue);b(1.4,5.56,0,.083,1.38,.088,rail)
 b(1.37,5.68,0,.087,.07,1.19,rail);b(.91,6.01,0,.87,.44,.075,0xe95132)
 for(let j=0;j<3;j++)b(-3+j*.86,3.51,.37*j-.5,.86,.7,.8,j%2?ochre:teal)
 b(-4.99,.62,0,.61,1.1,.82,glass)
 flush(boat,mat,false);return boat
}
function makePassage(){
 flush()
 const view=new T.Scene(),eye=new T.PerspectiveCamera(49,1,.05,180)
 view.fog=new T.FogExp2(0xf8e5b6,.015);view.background=new T.Color(0x9eddec)
 view.add(new T.HemisphereLight(0xfff8ea,0x91c1db,1.93))
 const light=new T.DirectionalLight(0xffdfac,2.1);light.position.set(-9,17,9);view.add(light)
 const water=new T.Mesh(new T.PlaneGeometry(262,183),new T.ShaderMaterial({
  uniforms:{tick:{value:0}},
  vertexShader:'varying vec2 sea;void main(){vec4 p=modelMatrix*vec4(position,1.);sea=p.xz;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader:'varying vec2 sea;uniform float tick;void main(){vec2 p=floor(sea*9.)/9.;float f=sin(p.y*5.+tick+1.6*sin(p.x*1.42+tick))+sin(p.y*13.2-tick*1.7+sin(p.x*3.2));vec3 c=mix(vec3(.01,.38,.50),vec3(.026,.61,.64),.52+.29*f);if(f>1.7)c=vec3(.69,.89,.82);if(f>1.27&&abs(p.x+9.+8.*sin(p.y*.43))<7.)c=vec3(1.,.88,.55);gl_FragColor=vec4(mix(c,vec3(.88,.92,.83),smoothstep(19.,91.,distance(cameraPosition.xz,sea))),1.);}'
 }))
 water.rotation.x=-pi/2;view.add(water)
 const vessel=bayLaunch(view),trail=group(view)
 for(let i=0;i<76;i++)b(12*sin(i*8.41),.067,cos(1.82*i)*(.68+2.1*(i%5)/4),.43+.24*cos(i),.054,.12,i%4?0x9cdedb:0xfffcdb)
 flush(trail,mat,false)
 for(let s of [-1,1]){
  for(let j=-28;j<29;j++){
   const x=s*(28+1.55*sin(j))
   b(x,-.34,j*2,7,1.4,2.24,0xf1bf74);b(x+s*2,1.67,j*2,3.41,1.71+1.4*sin(j*1.6),2.44,j%3?0x608b44:0x28785e)
   if(j%4===0){
    b(x-s*1.12,1.32,j*2,2.97,2.49,4.76,j%3?white:0xf3af65);b(x-s*1.12,2.71,j*2,3.2,.41,5,red)
    for(let k=-1;k<=1;k++)b(x-s*2.63,1.66,j*2+k*1.46,.13,1.09,.88,teal)
   }
  }
  b(s*21,.73,-2.81,13,.33,2.38,0xdcb789)
  for(let j=0;j<10;j++){
   for(let k of [-1,1])b(s*(14.61+j*1.12),.65,-2.81+k, .17,1.96,.17,white)
  }
  b(s*21,1.64,-3.83,13,.12,.12,0x12608b)
  for(let j=0;j<16;j++){
   const x=sin(j*5.81)*29,z=s*(32+cos(j)*2.91)
   b(x,6+sin(j*8.5)*3,z,2.7+(j%5),.44,2.06,0xfff7db)
  }
  // Small triangular sails across the channel.
  for(let j=0;j<4;j++){
   const x=12*sin(j*4.6+s),z=s*(11+j*4)
   b(x,.43,z,4.8,.66,1.64,wood);b(x,.73,z,4.85,.14,1.69,j%2?teal:white);b(x+1.67,3,z,.07,5.2,.09,wood)
   for(let k=0;k<16;k++)b(x+k*.106,1.06+k*.27,z,3.2-.195*k,.278,.1,k===1?ochre:white)
  }
 }
 b(-25,3.53,6,3.54,7,2.87,0xf8c466)
 for(let j=0;j<9;j++)b(-25,7+.27*j,6,3.71-j*.4,.28,3.41-j*.37,white)
 b(25,2.69,-7,3.84,5.21,5.38,0xffcd79);b(25,5.37,-7,4.24,.43,6.08,red)
 flush(view,mat,false)
 return {view,eye,water,vessel,trail}
}
function startPassage(){
 park();crossTime=0;show('passage')
 tone(196,1,.09);tone(294,.81,.048,.21)
}
function finishPassage(){
 if(mode!=='passage'||(game.area!==18&&game.area!==19))return
 travel(37-game.area,'pier')
}
function passageFrame(dt,t){
 crossTime+=dt
 if(crossTime>=12)return finishPassage()
 const {view,eye,water,vessel,trail}=crossing||(crossing=makePassage())
 const u=crossTime/12,d=game.area===18?1:-1,x=-17*d*cos(u*pi),s=Math.max(1,1.55/camera.aspect)
 const z=1.8*sin(pi*u)
 vessel.position.set(x,.13+.055*sin(t*2.14),z)
 vessel.rotation.set(.042*sin(1.72*t),d===1?0:pi,.021*sin(t*1.29))
 trail.position.set(x-d*(17+1.22*sin(13*t)),.06,z);trail.scale.z=.65+.38*sin(u*pi);trail.visible=u>.11&&u<.9
 water.material.uniforms.tick.value=t
 eye.aspect=camera.aspect;eye.updateProjectionMatrix()
 const angle=d*(.78-1.63*u)
 eye.position.set(x+12.5*s*sin(angle),5.9+2.14*sin(pi*u),z+12.5*s*cos(angle))
 eye.lookAt(x,2.43,z);renderer.render(view,eye)
 const title=by('mxLeg')
 if(title)title.textContent=region(game.area)+' → '+region(37-game.area)+'  ·  '+Math.round(100*u)+'%'
}

// Xai-Xai. The ledger holds only the number of checked slips, never passenger details.
const xaiStops=[[-6.6,84],[6.3,84],[-8.85,94],[0,78.4],[12.6,84],[0,98]]
const xaiExtras=[[-12.4,84],[6.37,94],[12.49,94],[8.7,64.4],[-8.4,64.4]]
const plotBit=1<<20,libraryBit=1<<21
function xaiDefaults(){return {audit:0,sortedSlips:0,paired:0,review:0,seeds:'',harvestShow:0,plotPhase:0,books:0,shelfWeek:-1,mural:false}}
const shelfNumber=g=>Math.floor(g.seconds/10080)
function validXai(g){
 const range=(v,n)=>Number.isInteger(v)&&v>=0&&v<=n
 const done=!!(g.errands&plotBit),s=g.seeds
 return [0,1,3,7,15].includes(g.audit)&&(!g.audit||g.reports>=17)&&
 range(g.sortedSlips,4)&&range(g.paired,4)&&range(g.review,2)&&
 (!g.sortedSlips||g.audit>=1)&&(!g.paired||g.audit>=3)&&
 (g.sortedSlips===4)===(g.audit>=3)&&(g.paired===4)===(g.audit>=7)&&
 !!g.review===(g.audit===15)&&!!g.review===(g.reports>=18)&&
 typeof s==='string'&&/^[0-3]{0,3}$/.test(s)&&new Set(s).size===s.length&&
 (!s||done||g.side===21)&&(!(done||g.side===21&&g.progress>0)||rotationOK(s))&&
 range(g.harvestShow,2)&&!!g.harvestShow===done&&range(g.plotPhase,3)&&(done||!g.plotPhase)&&
 range(g.books,2)&&!!g.books===(g.side===22&&g.progress>0)&&typeof g.mural==='boolean'&&
 Number.isInteger(g.shelfWeek)&&g.shelfWeek>=-1&&g.shelfWeek<=shelfNumber(g)&&(g.shelfWeek<0||!!(g.errands&libraryBit))
}
function xaiLabel(i){
 return ['Elisa',L('Recibos','Receipts'),L('Condutor','Driver'),L('Ponte','Bridge'),L('Mural','Mural'),L('Viagens','Departures'),'','','Rita','Marisa',L('Escola da Baixa','Lower School'),L('Escola do Vale','Valley School'),L('Talhão','Plot')][i]
}
function xaiMission(g){
 const k=[0,1,3,7].indexOf(g.audit)
 return [26,20,[0,1,2,0][k],[L('Abre o pacote com a Elisa.','Open the parcel with Elisa.'),L('Separa os quatro recibos.','Sort the four receipts.'),L('Confere os códigos com o condutor.','Check the codes with the driver.'),L('Volta à Elisa para rever os totais.','Review the totals with Elisa.')][k]]
}
function xaiHint(g){
 return [L('A Elisa espera-te na cooperativa, à esquerda da ponte.','Meet Elisa at the co-op on the left of the bridge.'),L('Na biblioteca, procura sinais de uma oferta, uma devolução combinada ou um serviço liquidado.','Look for a gift, an agreement to repay or a settled bill at the library.'),L('No posto, combina a hora e o valor. O mesmo código pode servir para dois recibos.','At the booth match time and amount. Two slips can have the same code.'),L('Regressa à cooperativa. Escolhe quem confere as somas sem divulgar nomes.','Return to the co-op. Choose who will check the sums without sharing names.')][[0,1,3,7].indexOf(g.audit)]
}
function xaiSummary(){
 return (game.review===1?L('A associação conferiu o livro.','The association checked the ledger.'):L('A professora Marisa refez as contas.','Marisa checked the sums.'))+' '+L('Dois pagamentos de 30 MT, um único embarque. O carimbo é da cantina de Chókwè.','Two payments of 30 MT, one boarding. The stamp is from a canteen in Chókwè.')
}
function xaiJobs(){return [
 [L('O concurso de sementes','The seed contest'),L('Com a Rita, monta um calendário de três culturas. Leva a turma ao talhão ou mostra uma simulação.','Plan three crops with Rita. Take the class to the plot or show a simulation.')],
 [L('A biblioteca anda','Books on wheels'),L('Leva livros às duas escolas. Pede uma bicicleta à Marisa ou divide a carga com dois colegas. Regressa com os cartões.','Bring books to both schools. Borrow a bike from Marisa or share the load with two friends. Return with the cards.')]]}
function xaiPrompt(){
 return (game.side===21?[L('Escolher sementes','Choose seeds'),L('Semear','Sow'),L('Mostrar à turma','Present to class')]:
 [L('Preparar livros','Pack books'),L('Entregar na Baixa','Deliver in town'),L('Entregar no Vale','Deliver in the valley'),L('Devolver cartões','Return cards')])[game.progress]
}
const xButton=(code,title,main=false)=>btn('xx-'+code,title,main?'gold full':'full')
function xaiReplay(){
 if(game.area!==20)return ''
 return (game.review?xButton('ledger',L('Contas da travessia','Crossing totals')):'')+(game.errands&libraryBit?xButton('read',L('Biblioteca ambulante','Mobile library')):'')
}
function xaiEnter(i,local=false){
 if(local)return show(game.side===21?['xxSeed','xxPlant','xxFair'][game.progress]:['xxPack','xxDrop','xxDrop','xxBack'][game.progress])
 return show(['xxElisa','xxPaper','xxDriver','xxView','xxWall','ferry','','','xxRita','xxMarisa','xxSchool','xxValley','xxPlot'][i])
}
const cropLabels=()=>[L('Milho','Maize'),L('Feijão-nhemba','Cowpea'),L('Abóbora','Pumpkin'),L('Mapira','Sorghum')]
const rotationOK=s=>s.length===3&&s[1]==='1'&&s.includes('2')&&/[03]/.test(s)
const slipList=()=>[
 [2,'07h40',30,L('Serviço liquidado na cantina.','Service paid at the canteen.')],
 [0,'06h15',50,L('Oferta da vizinhança. Sem devolução.','Gift from the neighbourhood. No repayment.')],
 [1,'08h10',20,L('Adiantamento voluntário. A devolver no sábado.','Voluntary advance. To be returned on Saturday.')],
 [2,'07h40',30,L('Cantina · transporte pago na totalidade.','Canteen · transport paid in full.')]]
const stampOrder=[1,0,2,1]
function xaiPage(n){
 const g=game
 if(!g||g.area!==20||!n.startsWith('xx'))return ''
 const act=xButton,card=(title,t,items='')=>panel(title,'<p>'+t+'</p>'+items+row(closeCard()))
 const slip=(head,t)=>'<div class="xx-slip"><b>'+head+'</b>'+t+'</div>'
 const grid=(keys,values)=>'<div class="xx-grid">'+keys.map((v,j)=>'<div><small>'+v+'</small>'+values[j]+'</div>').join('')+'</div>'
 const job=i=>g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+i,L('Começar','Start'),'gold full')
 const kinds=[L('Doação','Gift'),L('Empréstimo','Loan'),L('Já pago','Paid')]
 const ledger=grid(kinds, kinds.map((_,i)=>slipList().slice(0,g.sortedSlips).reduce((v,r)=>v+(r[0]===i?r[2]:0),0)+' MT'))
 const hint=g.reports<17?L('Ainda há uma chamada por atender na Maxixe.','There is still a call to take in Maxixe.'):g.review?xaiSummary():xaiMission(g)[3]
 if(n==='xxDemo')return '<div class="pierShow"><b id="xxCaption">'+L('Talhão','Plot')+'</b>'+act('end',L('Terminar','Finish'))+'</div>'
 if(n==='xxView')return card('Limpopo · Xai-Xai',L('Daqui vês a Escola do Vale à direita e o talhão à esquerda. Atravessa a ponte a pé ou de bicicleta.','From here you can see the Valley School on the right and the plot on the left. Walk or cycle across.'))
 if(n==='xxElisa'&&!g.audit&&g.reports===17)return card('M26 · '+headlines()[25],L('Elisa abre a caixa. «A Horizonte quer cobrar estes lugares às famílias. Mas eu estava no cais e vi a vizinhança pagar viagens inteiras.»','Elisa opens the box. “Horizonte wants to charge families for these seats. I was at the pier. I saw neighbours paying entire fares.”'),act('take',L('Levar o livro para a biblioteca','Take the ledger to the library'),true))
 if(n==='xxElisa'&&g.audit===7)return card('Elisa',L('«Dois recibos têm o mesmo código. Quem pode conferir os totais antes da emissão?»','“Two receipts have the same code. Who can check the totals before we go on air?”'),ledger+act('group',L('Convidar a associação','Invite the association'),true)+act('teacher',L('Pedir à professora Marisa','Ask Marisa')))
 if(n==='xxEnd'||g.review&&['xxElisa','xxPaper','xxDriver'].includes(n))return card('M26 ✓ · Xai-Xai',xaiSummary(),ledger+slip(L('Rádio Maré · Sem nomes','Radio Maré · No names'),L('Apenas 20 MT foram emprestados. Os 60 MT já pagos correspondem a um só embarque no registo B.','Only 20 MT was lent. The 60 MT paid matches just one boarding on log B.'))+btn('book',L('Diário','Journal'),'full'))
 if((n==='xxPaper'&&g.audit===1)||(n==='xxDriver'&&g.audit===3)){
  const sort=n==='xxPaper',j=sort?g.sortedSlips:g.paired,r=slipList()[j]
  const codes=[1,0,2].map((k,i)=>String.fromCharCode(65+i)+' · '+slipList()[k][1]+' · '+slipList()[k][2]+' MT')
  return card((sort?L('Biblioteca','Library'):L('Condutor','Driver'))+' · '+(j+1)+'/4',sort?L('Em que coluna fica este recibo?','Which column fits this receipt?'):L('Qual é o registo do condutor? Confere a hora e o valor.','Which driver entry matches? Check the time and fare.'),
   slip(r[1]+' · '+r[2]+' MT',r[3])+(sort?ledger:'')+(sort?kinds:codes).map((t,i)=>act((sort?'sort':'pair')+i,t)).join(''))
 }
 if(['xxElisa','xxPaper','xxDriver'].includes(n))return card('Xai-Xai',hint)
 if(n==='xxWall')return card(L('O muro da biblioteca','The library wall'),g.mural?L('10/10 · A flor escondida ganhou cor com a chuva.','10/10 · Rain brought the hidden flower into colour.'):L('Nove desenhos, da semente ao botão. A última placa parece vazia.','Nine pictures from seed to bud. The last tile seems blank.'),act('rain',L('Esperar pelo aguaceiro','Wait for a shower'),true))
 if(n==='xxRita'&&!(g.errands&plotBit))return card('S41 · Rita',xaiJobs()[0][1],job(20))
 const calendar=grid(['I','II','III'],[0,1,2].map(i=>cropLabels()[g.seeds[i]]||'—'))
 if(n==='xxSeed')return card('Rita · '+L('Calendário','Calendar'),L('Para o concurso, escolhe um cereal, feijão-nhemba e abóbora. O feijão fica no meio. Milho e mapira são cereais.','For the contest, pick one cereal, cowpea and pumpkin. Cowpea goes in the middle. Maize and sorghum are cereals.'),
  calendar+(g.seeds.length===3?act('plan',L('Confirmar rotação','Confirm rotation'),true):cropLabels().map((t,i)=>g.seeds.includes(String(i))?'':act('seed'+i,t)).join(''))+(g.seeds?act('undo',L('Retirar a última','Remove last')):''))
 if(n==='xxPlant')return card(L('Talhão do Vale','Valley plot'),L('A turma preparou três canteiros junto à escola.','The class prepared three beds beside the school.'),calendar+act('plant',L('Semear os canteiros','Sow the beds'),true))
 if(n==='xxFair')return card('Rita · '+L('Dia da feira','Fair day'),L('«Como queres apresentar a rotação à turma?»','“How will you show the class your rotation?”'),calendar+act('field',L('Visitar os canteiros','Visit the beds'),true)+act('model',L('Apresentar a simulação','Show the simulation')))
 if(n==='xxPlot'||n==='xxRita'){
  if(!(g.errands&plotBit))return card(L('Talhão','Plot'),L('A Rita organiza o concurso na cooperativa.','Rita runs the contest at the co-op.'))
  return card(L('O teu talhão','Your plot'),(g.harvestShow===1?L('A turma visitou os canteiros.','The class visited the beds.'):L('A turma viu a simulação.','The class saw the simulation.'))+' '+L('Recebeste sementes. Altera a fase para ver o talhão mudar.','You earned seeds. Change the stage to see the plot grow.'),calendar+line(L('Fase','Stage'),[L('Semente','Seed'),L('Rebento','Shoot'),L('Folha','Leaf'),L('Colheita','Harvest')][g.plotPhase])+act('grow',L('Avançar uma fase','Advance one stage'),true))
 }
 if(n==='xxMarisa')return card('S42 · Marisa',g.errands&libraryBit?L('«Um cartão para a Baixa e um para o Vale. Escolhe a leitura desta semana.»','“One card for each school. Pick up this week’s reading.”'):xaiJobs()[1][1],g.errands&libraryBit?act('read',L('Biblioteca ambulante','Mobile library'),true):job(21))
 if(n==='xxPack')return card('Marisa',L('«A escola da Baixa fecha primeiro. Depois atravessa a ponte até ao Vale.»','“The lower school closes first. Then cross the bridge to the valley.”'),act('bike',L('Montar caixa na bicicleta grátis','Fit a crate to the free bike'),true)+act('friends',L('Dividir a carga com dois colegas','Share with two friends')))
 if(n==='xxDrop'){
  const bike=g.books===1&&(!riding||motor)
  return card(xaiLabel(sideGoal()),g.progress===1?L('A turma pediu contos. No Vale esperam os atlas.','The class asked for stories. The valley needs atlases.'):L('«É aqui que o rio muda de direcção?» A turma abre o atlas.','“Is this where the river turns?” The class opens the atlas.'),bike?act('remount',L('Voltar à bicicleta com a caixa','Get back on the delivery bike'),true):act('card',L('Entregar e recolher cartão','Deliver and collect card'),true))
 }
 if(n==='xxBack')return card('Marisa · 2/2',L('«Já tenho os dois cartões. Na próxima semana, os atlas ficam na Baixa e os contos atravessam a ponte.»','“Both cards are back. Next week the atlases stay here and the stories cross the bridge.”'),act('finish',L('Devolver cartões · 115 MT','Return cards · 115 MT'),true))
 if(n==='xxSchool'||n==='xxValley')return card(xaiLabel(n==='xxSchool'?10:11),L('A biblioteca ambulante parte da Marisa.','The travelling library starts with Marisa.'))
 if(n==='xxRead'){
  const j=shelfNumber(g),titles=[L('A margem do caderno','A page by the river'),L('O regresso do atlas','An atlas returns'),L('A sombra da capulana','The shade of a capulana')]
  const texts=[L('No mapa da avó, o rio era uma linha. Na primeira viagem, o neto precisou de duas páginas para desenhar a curva.','On grandmother’s map the river was a line. On his first trip the boy needed two pages to draw its bend.'),L('O atlas voltou mais pesado. Entre duas ilhas, alguém guardara o desenho de uma terceira.','The atlas came back heavier. Between two islands someone had tucked a drawing of a third.'),L('Na feira, a mãe estendeu a capulana. Quando terminou a história, toda a sombra estava cheia de leitores.','At the fair, mother spread out her capulana. By the end of the story every inch of shade was full of readers.')]
  return card(L('Biblioteca · Semana ','Library · Week ')+(j+1),titles[j%3],g.shelfWeek===j?slip('Marisa',texts[j%3]):act('borrow',L('Requisitar esta leitura','Borrow this story'),true))
 }
 return ''
}
function xaiAct(a){
 const g=game
 if(g.area!==20)return
 const near=i=>dist(i)<2.65
 if(a==='end'&&mode==='xxDemo')return show('xxPlot')
 if(a==='ledger'&&g.review)return show('xxEnd')
 if(mode==='xxWall'&&near(4)&&a==='rain'){
  g.mural=true
  if(xaiScene)xaiScene.rainTime=4
  return keep('play',L('Chuva no mural · 10/10','Rain on the wall · 10/10'))
 }
 if(g.reports===17){
  if(a==='take'&&mode==='xxElisa'&&near(0)&&!g.audit){g.audit=1;return followStory()}
  if(mode==='xxPaper'&&g.audit===1&&near(1)&&/^sort[012]$/.test(a)){
   if(+a[4]!==slipList()[g.sortedSlips][0])return note(L('Lê a última frase do recibo.','Read the last line of the slip.'))
   if(++g.sortedSlips===4){g.audit=3;return followStory()}
   return keep(mode)
  }
  if(mode==='xxDriver'&&g.audit===3&&near(2)&&/^pair[012]$/.test(a)){
   if(+a[4]!==stampOrder[g.paired])return note(L('Compara a hora e o valor.','Match both time and fare.'))
   if(++g.paired===4){g.audit=7;return followStory()}
   return keep(mode)
  }
  if(mode==='xxElisa'&&g.audit===7&&near(0)&&['group','teacher'].includes(a)){
   g.review=a==='group'?1:2;g.audit=15;g.reports=18;chime(true);return keep('xxEnd')
  }
 }
 if(g.errands&libraryBit){
  if(a==='read')return show('xxRead')
  if(a==='borrow'&&mode==='xxRead'){g.shelfWeek=shelfNumber(g);return keep(mode)}
 }
 if((g.errands&plotBit)&&['xxRita','xxPlot'].includes(mode)&&a==='grow'){
  g.plotPhase=(g.plotPhase+1)%4
  return keep('play',L('Talhão · Fase ','Plot · Stage ')+(g.plotPhase+1)+'/4')
 }
 if(!sideNear())return
 function finish(){
  g.errands|=1<<(g.side-1);g.coins+=fees[g.side-1];g.books=g.progress=g.side=0;g.tracking=false;chime(true)
 }
 if(g.side===21){
  if(mode==='xxSeed'&&!g.progress){
   if(/^seed[0-3]$/.test(a)&&!g.seeds.includes(a[4])&&g.seeds.length<3){g.seeds+=a[4];return keep(mode)}
   if(a==='undo'){g.seeds=g.seeds.slice(0,-1);return keep(mode)}
   if(a==='plan'){
    if(!rotationOK(g.seeds))return note(L('Um cereal, uma abóbora e o feijão no meio.','One cereal, one pumpkin, cowpea in the middle.'))
    g.progress=1;return keep('play',sideText())
   }
  }
  if(mode==='xxPlant'&&a==='plant'&&g.progress===1){g.progress=2;return keep('play',sideText())}
  if(mode==='xxFair'&&g.progress===2&&['field','model'].includes(a)){
   g.harvestShow=a==='field'?1:2;g.plotPhase=3;finish();xaiScene.demo=0;return keep('xxDemo')
  }
 }
 if(g.side===22){
  if(mode==='xxPack'&&!g.progress&&['bike','friends'].includes(a)){
   g.books=a==='bike'?1:2;g.progress=1
   if(g.books===1)return rideSelect(1)
   park();return keep('play',sideText())
  }
  if(mode==='xxDrop'&&[1,2].includes(g.progress)){
   if(g.books===1&&(!riding||motor)){if(a==='remount')return rideSelect(1);return}
   if(a==='card'){g.progress++;return keep('play',sideText())}
  }
  if(mode==='xxBack'&&g.progress===3&&a==='finish'){finish();return keep('xxMarisa',L('+115 MT · Biblioteca ambulante','+115 MT · Mobile library'))}
 }
}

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

// Chókwè. The duplicate at 07h40 is the lead brought from Xai-Xai.
const ckStops=[[-6.84,84],[-12.72,84],[-8.9,93.93],[6.48,84],[12.58,84],[0,98]]
const ckExtras=[[-5.17,65.63],[-12.53,65.63],[5.17,65.63],[12.53,65.63],[6.37,94],[0,62.5],[12.59,94]]
const ckWater=1<<22,ckBrand=1<<23
function ckDefaults(){return {dishes:0,bulletin:0,teams:0,cloudPhoto:false,turns:'',emblem:0,fairs:0,riceLoad:0}}
const ckDry=s=>s.length===6&&new Set(s.slice(0,3)).size===3&&new Set(s.slice(3)).size===3&&s[0]==='A'&&s[2]==='C'&&s[3]!=='C'
function validCk(g){
 const whole=(x,n)=>Number.isInteger(x)&&x>=0&&x<=n
 const water=!!(g.errands&ckWater),brand=!!(g.errands&ckBrand)
 return [0,1,3,7,15].includes(g.dishes)&&(!g.dishes||g.reports>=18)&&
 (g.dishes===15)===(g.reports>=19)&&whole(g.bulletin,2)&&!!g.bulletin===!!g.dishes&&
 whole(g.teams,3)&&(!g.teams||g.dishes>=7)&&(g.dishes!==15||g.teams===3)&&
 typeof g.cloudPhoto==='boolean'&&typeof g.turns==='string'&&/^[ABC]{0,6}$/.test(g.turns)&&
 (water?ckDry(g.turns):!g.turns||g.side===23&&g.progress===4)&&
 whole(g.emblem,2)&&(!brand||g.emblem>0)&&(!g.emblem||brand||g.side===24&&g.progress===2)&&
 whole(g.fairs,3)&&(!g.fairs||brand)&&whole(g.riceLoad,7)
}
const byTractor=()=>game.area===21&&dist(13)<2.48
function ckLabel(i){
 return ['Joana',L('Cozinha','Kitchen'),L('Armazém','Storehouse'),L('Estação','Station'),L('Rádio','Radio'),L('Chapa','Minibus'),'','',L('Comissão','Committee'),L('Talhão A','Plot A'),L('Talhão B','Plot B'),L('Talhão C','Plot C'),'Bento',L('Tractor','Tractor'),L('Feira','Fair')][i]
}
function ckMission(g){
 const i=g.dishes===7&&g.teams===3?4:[0,1,3,7].indexOf(g.dishes)
 return [27,21,i,[L('Encontra a Joana na cantina.','Meet Joana in the canteen.'),L('Segue o talão B até à cozinha.','Trace slip B to the kitchen.'),L('Compara os símbolos no armazém.','Compare the signs at the storehouse.'),L('Confere as três equipas na estação.','Check all three crews at the station.'),g.bulletin===1?L('Corrige a notícia na rádio.','Correct the news on air.'):L('Grava a explicação da Joana.','Record Joana’s explanation.')][i]]
}
function ckHint(g){
 return [L('A cantina fica à esquerda da avenida, antes do canal.','The canteen is on the left before the canal.'),L('Na mesma fachada, procura o talão da segunda refeição.','Look for the second meal slip along the same front.'),L('Segue o carimbo das 07h40. A cozinha desenhou um círculo entre dois talheres.','Follow the 07:40 stamp. The kitchen drew a circle between two utensils.'),L('Cada equipa tem uma refeição contada como viagem. Retira um assento e acrescenta um prato.','Each crew has one meal counted as a trip. Remove a seat and add a plate.'),L('O microfone fica no extremo da estação.','The microphone is at the far end of the station.')][ckMission(g)[2]]
}
function ckSummary(){
 return (game.bulletin===1?L('Corrigi a minha acusação na Rádio Maré.','I corrected my accusation on Radio Maré.'):L('Gravei a explicação da Joana para a reunião.','I recorded Joana’s account for the meeting.'))+' '+L('Um prato entrou na coluna dos assentos. Só o lote recente tem um carimbo da Matola.','A meal was counted as a seat. Only the latest batch has a Matola stamp.')
}
function ckJobs(){return [
 [L('A vez da água','A turn for water'),L('Ouve as três famílias, distribui seis turnos de rega e testa o calendário numa semana seca.','Meet three families, plan six watering turns and test the rota in a dry week.')],
 [L('O saco sem marca','The unmarked sack'),L('Ajuda o Bento a identificar um lote de arroz e a imprimir um rótulo que se leia à distância.','Help Bento trace a batch of rice and print a label people can read from a distance.')]]}
function ckPrompt(){
 return (game.side===23?[L('Ouvir a comissão','Meet the committee'),L('Ouvir a Ana','Talk to Ana'),L('Ouvir o Juma','Talk to Juma'),L('Ouvir a Rosa','Talk to Rosa'),L('Testar a rega','Test the schedule')]:[L('Examinar o saco','Check the sack'),L('Consultar fichas','Read batch cards'),L('Imprimir rótulo','Print label')])[game.progress]
}
const ckBtn=(a,title,main=false)=>btn('ck-'+a,title,main?'gold full':'full')
const ckLogo=g=>g.emblem===1?L('▲  VALE 02','▲  VALLEY 02'):L('◆  VALE 02','◆  VALLEY 02')
const ckCount=g=>[1,2,4].filter(bit=>g.riceLoad&bit).length
function ckReplay(){
 if(game.area!==21)return ''
 return (game.dishes===15?ckBtn('report',L('O segundo prato','The second plate')):'')+(game.errands&ckWater?ckBtn('flow',L('Ver a rega','Watch irrigation')):'')+(game.errands&ckBrand?ckBtn('label',ckLogo(game)):'')
}
function ckEnter(i,side=false){
 if(side)return show(game.side===23?['ckMeet','ckTalk','ckTalk','ckTalk','ckPlan'][game.progress]:['ckSack','ckOrigin','ckPrint'][game.progress])
 return show(['ckJoana','ckPan','ckStore','ckRail','ckMic','ferry','','','ckOffice','ckA','ckB','ckC','ckBento','ckField','ckSale'][i])
}
const ckNotes=()=>[
 L('Ana · A tem de começar. O meu turno termina antes de abrir a banca.','Ana · A goes first. I finish before opening my stall.'),
 L('Juma · Cada família precisa de uma vez em cada ronda de três turnos.','Juma · Each family needs one turn in each round of three.'),
 L('Rosa · C fecha a primeira ronda. Ninguém deve regar duas vezes seguidas.','Rosa · C ends round one. Nobody should water twice in a row.')]
const ckCrews=[[4,1,2],[6,2,1],[3,1,0]]
const ckChoice=(j,i)=>{const [s,p,beds]=ckCrews[j];return [[s-1,p,beds+1],[s-1,p+1,beds],[s,p-1,beds+1]][(i+j)%3]}
function ckPage(n){
 const g=game
 if(!g||g.area!==21||!n.startsWith('ck'))return ''
 const act=ckBtn,card=(h,t,items='')=>panel(h,'<p>'+t+'</p>'+items+row(closeCard()))
 const slip=(h,t)=>'<div class="xx-slip"><b>'+h+'</b>'+t+'</div>'
 const job=i=>g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+i,L('Começar','Start'),'gold full')
 const status=g.reports<18?L('A Elisa tem os recibos em Xai-Xai.','Elisa has the slips in Xai-Xai.'):g.dishes===15?ckSummary():ckMission(g)[3]
 const clouds=act('album',L('O livro das nuvens','The cloud ledger'))
 if(n==='ckJoana'&&g.reports===18&&!g.dishes){
  const source=g.review===1?L('A associação','The association'):L('A Marisa','Marisa')
  return card('M27 · '+headlines()[26],source+L(' confirmou dois pagamentos às 07h40. A rádio pede uma notícia. Joana põe uma colher na mesa. «Antes de falares, vê o que o condutor comeu.»',' confirmed two payments at 07:40. The radio wants a story. Joana lays down a spoon. “Before you speak, check what the driver ate.”'),act('check',L('Verificar primeiro','Check first'),true)+act('rush',L('Anunciar já uma cobrança dupla','Report a double charge now'))+clouds)
 }
 if(n==='ckPan'&&g.dishes===1)return card('Joana · 07h40',L('«A panela era para todos. O mesmo fundo pagava o transporte e o almoço de quem conduzia.»','“One pot fed us all. The same fund paid for the ride and the driver’s lunch.”'),slip('B · 30 MT',L('Um círculo entre dois talheres. A segunda via ficou no armazém.','A circle between two utensils. The copy is in the storehouse.'))+act('trace',L('Seguir o carimbo','Follow the stamp'),true))
 if(n==='ckStore'&&g.dishes===3)return card(L('Armazém · Talão B','Storehouse · Slip B'),L('O livro registou mais uma viagem. O que representa o desenho da cozinha?','The ledger shows another trip. What does the kitchen sketch stand for?'),slip('07h40 · 30 MT','│ ◯ │')+act('seat',L('Assento','Seat'))+act('plate',L('Prato','Plate'))+act('bed',L('Cama','Bed')))
 if(n==='ckRail'&&g.dishes===7&&g.teams<3){
  const j=g.teams,title=L('Assentos · Pratos · Camas','Seats · Meals · Beds')
  return card(L('Equipa ','Crew ')+(j+1)+'/3',L('Um prato foi contado como assento. Qual é a distribuição correcta?','One meal was counted as a seat. Which corrected totals fit?'),slip(title,ckCrews[j].join('   /   '))+[0,1,2].map(k=>act('sum'+k,ckChoice(j,k).join('   /   '))).join(''))
 }
 if(n==='ckMic'&&g.dishes===7&&g.teams===3){
  const rushed=g.bulletin===1
  return card('Rádio Maré',rushed?L('«Anunciei que cobraram duas viagens. Errei. O segundo talão era do almoço do condutor.»','“I said two fares were charged. I was wrong. The second slip paid for the driver’s lunch.”'):L('Joana aproxima-se do microfone. «Quando somarem os bilhetes, tirem primeiro os nossos pratos.»','Joana leans in. “Before you count those tickets, take out our meals.”'),act('air',rushed?L('Emitir a correcção','Broadcast correction'):L('Gravar para a reunião','Record for the meeting'),true))
 }
 if(n==='ckDone')return card('M27 ✓ · Chókwè',ckSummary(),slip(L('Três equipas','Three crews'),L('10 assentos · 7 pratos · 3 camas','10 seats · 7 meals · 3 beds'))+btn('book',L('Diário','Journal'),'gold full'))
 if(['ckJoana','ckPan','ckStore','ckRail','ckMic'].includes(n))return card(ckLabel(['ckJoana','ckPan','ckStore','ckRail','ckMic'].indexOf(n)),status,n==='ckJoana'||n==='ckPan'?clouds:'')
 if(n==='ckCloud')return card('Joana',g.cloudPhoto?L('Terça-feira · A fotografia da primeira colheita já tem data.','Tuesday · The harvest photo now has a date.'):L('A fotografia da colheita mostra duas nuvens. Encontra o dia no livro da cozinha.','Two clouds appear in the harvest picture. Find the date in the kitchen ledger.'),g.cloudPhoto?slip('☁   ☁',L('«O fotógrafo almoçou aqui.»','“The photographer had lunch here.”')):act('one',L('Segunda · ☁','Monday · ☁'))+act('two',L('Terça · ☁ ☁','Tuesday · ☁ ☁'))+act('three',L('Quarta · ☁ ☁ ☁','Wednesday · ☁ ☁ ☁')))
 if(n==='ckOffice')return card('S43 · Amélia',g.errands&ckWater?L('A nova ponteira do regador distribui água pelos três talhões.','The new sprinkler head waters all three plots.'):ckJobs()[0][1],g.errands&ckWater?act('flow',L('Ver a rega','Watch irrigation'),true):job(22))
 if(n==='ckMeet')return card('Amélia',L('«Se o canal secar a meio, quem fica sem água? Vai conversar com os vizinhos.»','“If the canal dries up halfway, who misses out? Ask the neighbours.”'),act('listen',L('Visitar os três talhões','Visit the three plots'),true))
 if(n==='ckTalk'||['ckA','ckB','ckC'].includes(n)){
  const j=n==='ckTalk'?g.progress-1:'ABC'.indexOf(n[2])
  return card(ckLabel(9+j),ckNotes()[j],n==='ckTalk'?act('listen',L('Anotar no calendário','Add to calendar'),true):'')
 }
 if(n==='ckPlan'){
  const schedule='<div class="ckSlots">'+Array.from({length:6},(_,i)=>'<b>'+ (g.turns[i]||'·')+'</b>').join('')+'</div>'
  return card('Amélia · '+g.turns.length+'/6',L('A começa e C fecha a primeira ronda. Em cada ronda usa A, B e C uma vez. Evita turnos seguidos da mesma família.','A starts and C ends round one. Use A, B and C once per round. Never give a family consecutive turns.'),schedule+(g.turns.length===6?act('dry',L('Testar uma semana seca','Test a dry week'),true):row(...['A','B','C'].map(c=>btn('ck-add'+c,c,'gold'))))+(g.turns?row(btn('ck-undo',L('Desfazer','Undo')),btn('ck-clear',L('Limpar','Clear'))):''))
 }
 if(n==='ckFlow')return '<div class="pierShow"><b id="ckClock">'+g.turns.split('').join(' · ')+'</b>'+act('stop',L('Terminar','Finish'))+'</div>'
 if(n==='ckBento')return card('S44 · Bento',g.errands&ckBrand?L('O preço fica em 65 MT por saco durante três feiras.','The price stays at 65 MT a sack for three fairs.'):ckJobs()[1][1],g.errands&ckBrand?act('label',ckLogo(g),true):job(23))
 if(n==='ckSack')return card('Bento',L('«Devolveram o arroz. A tinta escorreu e só se lê o número do canal e o dia.»','“The rice was returned. The ink ran. Only the canal and day are legible.”'),slip(L('Arroz · 5 kg','Rice · 5 kg'),L('Canal 2 · Terça-feira','Canal 2 · Tuesday'))+act('cards',L('Ir ao armazém','Go to the storehouse'),true))
 if(n==='ckOrigin')return card(L('Fichas de origem','Batch cards'),L('Procura o canal 2 e a colheita de terça.','Look for canal 2 and a Tuesday harvest.'),act('lot1',L('Sul · 2 · Quinta','South · 2 · Thursday'))+act('lot2',L('Vale · 2 · Terça','Valley · 2 · Tuesday'))+act('lot3',L('Norte · 1 · Terça','North · 1 · Tuesday')))
 if(n==='ckPrint'||n==='ckLabel'){
  const pack=g.emblem?'<div class="ckBag '+(g.emblem===2?'indigo':'')+'"><strong>'+ckLogo(g)+'</strong>'+L('ARROZ · CHÓKWÈ','RICE · CHÓKWÈ')+'<small>5 kg</small></div>':''
  return card(n==='ckPrint'?L('Oficina de impressão','Print shop'):ckLogo(g),n==='ckPrint'?L('Escolhe com os produtores um símbolo grande para o saco.','Pick a large symbol with the growers.'):L('Leva um saco de cada vez à feira. Usa F no tractor para recolher arroz.','Take one sack to each fair. Use F at the tractor to collect rice.'),pack+(n==='ckPrint'?row(btn('ck-tri',L('▲ Triângulo','▲ Triangle')),btn('ck-gem',L('◆ Losango','◆ Diamond')))+(g.emblem?act('print',L('Imprimir','Print'),true):''):line(L('Feiras com preço garantido','Fixed-price fairs'),(3-g.fairs)+'/3')))
 }
 if(n==='ckField')return card('Tractor · '+ckCount(g)+'/3',L('Recolhe os três molhos dourados com WASD, as setas ou o comando táctil. Usa F para regressar.','Collect three golden bundles using WASD, arrows or the touch stick. Press F to return.'),act('drive',L('F · Entrar no tractor','F · Drive tractor'),true))
 if(n==='ckDrive')return '<div class="touch" id="stick"><i></i></div>'+brakeControl()+'<div class="pierShow ckDash"><b id="ckLoad">'+L('Arroz','Rice')+' · '+ckCount(g)+'/3</b>'+act('park',L('F · Sair','F · Leave'))+'</div>'
 if(n==='ckSale'){
  const ready=(g.errands&ckBrand)&&g.fairs<3&&g.riceLoad===7
  return card(L('Feira de Chókwè','Chókwè fair'),!(g.errands&ckBrand)?L('O Bento precisa de um rótulo legível.','Bento needs a readable label.'):g.fairs===3?L('As três feiras terminaram. A marca fica no diário.','All three fairs are over. The label stays in your journal.'):L('Preço por saco · 65 MT. Recolhe três molhos no campo com o tractor.','Price per sack · 65 MT. Collect three bundles in the field by tractor.'),line(L('Feiras','Fairs'),g.fairs+'/3')+line(L('Molhos','Bundles'),ckCount(g)+'/3')+(ready?act('sell',L('Vender um saco','Sell a sack'),true):''))
 }
 return ''
}
function ckAct(a){
 const g=game
 if(g.area!==21)return
 const near=i=>dist(i)<2.65
 if(a==='drive'&&['play','ckField'].includes(mode)&&byTractor()&&!building){
  park();keys.clear();joyX=joyY=0;stickId=null
  ckScene.truck.position.set(0,0,5.7);ckScene.velocity.set(0,0,0);ckScene.truck.rotation.y=0
  return show('ckDrive')
 }
 if(mode==='ckDrive'&&a==='park')return keep('play',L('Molhos de arroz · ','Bundles · ')+ckCount(g)+'/3')
 if(mode==='ckSale'&&a==='sell'&&near(14)&&(g.errands&ckBrand)&&g.riceLoad===7&&g.fairs<3){
  g.fairs++;g.riceLoad=0;g.coins+=65;chime(true);return keep('ckSale','+65 MT')
 }
 if(a==='label'&&(g.errands&ckBrand))return show('ckLabel')
 if(a==='flow'&&(g.errands&ckWater)){ckScene.clock=0;return show('ckFlow')}
 if(a==='stop'&&mode==='ckFlow')return show('ckOffice')
 if(a==='report'&&g.dishes===15)return show('ckDone')
 if(a==='album'&&['ckJoana','ckPan'].includes(mode))return show('ckCloud')
 if(mode==='ckCloud'&&!g.cloudPhoto){
  if(a!=='two')return note(L('Conta as nuvens da fotografia.','Count the clouds in the photo.'))
  g.cloudPhoto=true;return keep(mode)
 }
 if(g.reports===18&&near(ckMission(g)[2])){
  const step=n=>{g.dishes=n;return followStory()}
  if(mode==='ckJoana'&&!g.dishes&&['rush','check'].includes(a)){g.bulletin=a==='rush'?1:2;return step(1)}
  if(mode==='ckPan'&&g.dishes===1&&a==='trace')return step(3)
  if(mode==='ckStore'&&g.dishes===3){
   if(a!=='plate')return note(L('O círculo fica entre dois talheres.','The circle is between two utensils.'))
   return step(7)
  }
  if(mode==='ckRail'&&g.teams<3&&g.dishes===7&&/^sum[0-2]$/.test(a)){
   const [s,p,b]=ckCrews[g.teams],[x,y,z]=ckChoice(g.teams,+a[3])
   if(x!==s-1||y!==p+1||z!==b)return note(L('Mantém as camas e transfere um assento para os pratos.','Keep the beds. Move one seat to meals.'))
   if(++g.teams===3)return followStory()
   return keep(mode)
  }
  if(mode==='ckMic'&&g.teams===3&&a==='air'){g.dishes=15;g.reports=19;chime(true);return keep('ckDone')}
 }
 if(!sideNear())return
 function complete(){
  g.errands|=1<<(g.side-1);g.coins+=fees[g.side-1];g.side=g.progress=0;g.tracking=false;chime(true)
 }
 if(g.side===23){
  if(a==='listen'&&g.progress<4&&mode===(g.progress?'ckTalk':'ckMeet')){g.progress++;return keep('play',sideText())}
  if(g.progress===4&&mode==='ckPlan'){
   if(/^add[ABC]$/.test(a)&&g.turns.length<6)g.turns+=a[3]
   else if(a==='undo')g.turns=g.turns.slice(0,-1)
   else if(a==='clear')g.turns=''
   else if(a==='dry'){
    if(new Set(g.turns.slice(0,3)).size!==3)return note(L('A água acabou no terceiro turno. Faltou uma família.','Water ran out at turn three. One family missed out.'))
    if(!ckDry(g.turns))return note(L('Revê a ordem A, B, C e evita dois C seguidos.','Check the order A, B, C and avoid consecutive Cs.'))
    complete();ckScene.clock=0;return keep('ckFlow',L('+140 MT · Ponteira do regador','+140 MT · Sprinkler head'))
   }
   return keep(mode)
  }
 }
 if(g.side===24){
  if(mode==='ckSack'&&a==='cards'&&!g.progress){g.progress=1;return keep('play',sideText())}
  if(mode==='ckOrigin'&&g.progress===1){
   if(a!=='lot2')return note(L('Confere o canal e o dia.','Check the canal and day.'))
   g.progress=2;return keep('play',sideText())
  }
  if(mode==='ckPrint'&&g.progress===2){
   if(a==='tri'||a==='gem'){g.emblem=a==='tri'?1:2;return keep(mode)}
   if(a==='print'&&g.emblem){complete();return keep('ckLabel')}
  }
 }
}

// The field uses the same light and camera as town, but a separate driving area.
let ckScene=null
const ckBales=[[0,-4.8],[-5.5,1],[5.5,1]]
function ckTractor(parent){
 const truck=group(parent),wheels=[],green=0x19855d,brass=0xffaf26,tyre=0x24282d
 b(0,.53,0,1.19,.37,2.21,tyre)
 b(0,.95,-.66,1.04,.7,1.42,green)
 for(let j=-2;j<=2;j++)b(j*.154,.96,-1.39,.087,.5,.06,tyre)
 for(let k of [-1,1]){
  b(.46*k,1.19,-1.4,.17,.14,.1,0xffecad)
  b(.64*k,1.02,.56,.37,.16,1.37,green)
  b(.49*k,1.72,.77,.086,1.31,.1,tyre)
  b(.49*k,1.72,-.33,.066,1.31,.071,tyre)
 }
 b(.33,1.57,-1.01,.112,.95,.118,tyre);b(.33,2.03,-1.01,.16,.08,.16,0x999898)
 b(0,2.42,.22,1.59,.16,1.68,brass)
 b(0,1.33,.61,.78,.67,.17,tyre)
 b(0,1.37,.35,.57,.6,.43,0xf38432)
 b(0,1.84,.32,.47,.46,.46,0x8f4b32)
 b(0,2.08,.31,.64,.14,.62,0x973222)
 for(let k of [-1,1])b(k*.269,1.43,.04,.161,.145,.58,0x894431,0,0,.1)
 flush(truck)
 for(let k of [-1,1])for(let rear of [false,true]){
  const r=rear?.63:.43,o=group(truck,k*(rear?.79:.66),r,rear?.67:-.87)
  for(let j=0;j<14;j++){
   const a=j*pi/7
   b(0,r*.72*cos(a),r*.72*sin(a),.36,.55*r,.41*r,tyre,0,0,a)
   b(0,r*.97*cos(a),r*.97*sin(a),.41,.11*r,.19*r,0x3d3d43,0,0,a)
  }
  b(0,0,0,.39,r,r,brass);b(0,0,0,.416,r*.5,r*.5,0xb9521b);flush(o)
  wheels.push(o)
 }
 return {truck,wheels}
}
function ckFarm(){
 const field=group(scene,0,30,30),{truck,wheels}=ckTractor(field),bundles=[]
 b(0,-.22,0,94,.39,94,0x8eb04c)
 b(0,-.105,0,16,.2,16,0xb87939)
 for(let j=-9;j<=9;j++)b(j*.84,.013,0,.49,.041,15.8,j%2?0xc38545:0xb4723a)
 for(let k of [-1,1]){
  b(k*9,-.01,0,2,.135,26,0x448e90);b(0,.003,k*9,16,.11,2,0x468990)
  for(let j=-6;j<=6;j++){
   b(j*1.28,.22,k*8,.15,.55,.15,wood);b(k*8,.22,j*1.28,.15,.55,.15,wood)
  }
  for(let j=0;j<120;j++){
   const x=rnd()*34-17,z=k*(10.4+rnd()*6)
   b(x,.29,z,.12,.62,.17,0x569237);b(x,.66,z,.21,.19,.19,0xd5c641)
   b(z,.43,x,.23,.86,.27,0x588439)
  }
 }
 flush(field)
 for(const [x,z] of ckBales){
  const hay=group(field,x,0,z)
  for(let j=0;j<10;j++){
   const a=j*pi*.2
   b(.3*cos(a),.58,.3*sin(a),.22,1.15,.23,0xffc32a,0,.21*cos(a),-.22*sin(a))
  }
  b(0,.52,0,.86,.18,.86,0x9e3417)
  for(let k of [-1,1])b(.22*k,1.71,0,.67,.15,.17,0xfff4c9,0,k*.55)
  flush(hay);bundles.push(hay)
 }
 field.visible=false
 return {field,truck,wheels,bundles,velocity:new T.Vector3()}
}
function ckDriveFrame(s,dt,t){
 const go=held('KeyW','ArrowUp')-held('KeyS','ArrowDown')+joyY
 const turn=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft')+joyX
 const length=Math.hypot(turn,go),u=s.velocity,p=s.truck.position
 const speed=6.8/Math.max(1,length),blend=1-Math.exp(-dt*7.1)
 u.x+=(turn*speed-u.x)*blend;u.z+=(-go*speed-u.z)*blend
 if(braking())u.set(0,0,0)
 const x=p.x,z=p.z
 p.x=clamp(x+u.x*dt,-6.68,6.68);p.z=clamp(z+u.z*dt,-6.68,6.68)
 if(length>.1)s.truck.rotation.y=faceSmooth(s.truck.rotation.y,Math.atan2(-turn,go),1-Math.exp(-dt*10))
 for(const o of s.wheels)o.rotation.x-=Math.hypot(x-p.x,z-p.z)/o.position.y
 s.bundles.forEach((o,i)=>{
  if(!(game.riceLoad&(1<<i))&&p.distanceTo(o.position)<1.28){
   game.riceLoad|=1<<i;save();chime(true)
  }
  o.visible=!(game.riceLoad&(1<<i));o.rotation.y=.33*sin(t)
 })
 const hint=by('ckLoad')
 if(hint)hint.textContent=game.riceLoad===7?L('Saco cheio · 3/3','Full sack · 3/3'):L('Arroz · ','Rice · ')+ckCount(game)+'/3'
 const d=Math.max(1,1.14/camera.aspect)
 camera.position.set(0,30+17.2*d,30+10.35*d);camera.lookAt(0,30,30)
}
function ckFrame(dt,t){
 const s=ckScene,g=game
 if(!g||g.area!==21)return
 s.train.position.x=(g.seconds*3.55%116)-71
 s.field.visible=mode==='ckDrive'
 if(s.field.visible)return ckDriveFrame(s,dt,t)
 if(s.labels)for(let j=0;j<2;j++)s.labels[j].visible=!!(g.errands&ckBrand)&&g.emblem===j+1
 if(mode==='ckFlow'){
  s.clock+=dt
  const i=Math.floor(s.clock/1.65)%6,tag=by('ckClock')
  if(tag)tag.textContent=L('Turno ','Turn ')+(i+1)+'/6 · '+g.turns[i]
  const j='ABC'.indexOf(g.turns[i]),x=(j-1)*8
  if(s.sprays)s.sprays.forEach((o,k)=>{o.visible=j===k;o.rotation.y=t*3.4})
  camera.position.set(x+1.8,5.1,61.68);camera.lookAt(x,.81,55.7)
 }else if(s.sprays)for(const o of s.sprays)o.visible=false
}
function regadio(){
 const cream=0xffedc2,ivory=0xfffbee,brick=0xb43b20,ochre=0xe29331,ink=0x1e3946,green=0x136856,leaf=0x76a334,blue=0x226880
 const sign=(x,y,z,pt,en,w,col='#164d49')=>nameBoard(x,y,z,pt,en,w,col)
 // Raised banks, sluice pipes and green rice beds. Keep the three crossings clear.
 b(0,-.79,89,56,1.56,24.8,0xe6b17a)
 b(0,-.89,50.08,91,1.747,37.04,0x92ad49)
 b(0,-.86,72.6,89,1.07,8.1,0x298a89)
 for(const s of [-1,1]){
  const z=72.6+s*3.81
  b(0,-.26,z,81,.24,.94,0xb7af9b,0,0,-s*.46)
  b(0,-.15,z+s*.27,81,.21,.19,0xd9c8ab)
  for(let i=0;i<149;i++){
   const x=rnd()*65-32.5
   b(x,-.32,69+rnd()*7,.13+rnd()*1.32,.021,.14,pick([0x51b9a7,0x1c7275,0x79b9a4]))
  }
  b(0,.002,s>0?89:64.52,5.31,.023,s>0?24.8:8.14,0xa15d39)
  b(0,.004,s>0?86.68:65.84,32,.02,2.65,0xd39658)
  for(let j=0;j<43;j++){
   b(s*2.47,.022,60.38+j,.097,.02,.98,cream)
   if(j%2&&j>15)b(.09*s,.023,60.38+j,.067,.021,.69,ochre)
   if(j>16&&j!==26&&j!==27)b(s*2.75,.065,60.38+j,.23,.15,.946,j%2?cream:brick)
  }
  for(let i=0;i<8;i++){
   const x=s*(4.25+.6*i)
   if(i<4){
    b(x,.03,69.21,.35,.36,2.51,ivory,0,0,.21)
    b(x,.25,68.05,.42,.46,.44,blue)
    b(x,-.23,70.43,.32,.37,.23,0x7fdcd8)
   }
   for(let j=0;j<3;j++)b(s*(15+j*3)+i*.24,.15,68.62,.11,.78,.14,leaf,0,s*.13*i)
  }
  for(let z of [68.65,76.55]){
   b(2.61*s,.37,z,.36,1.69,.41,cream);b(2.61*s,1.2,z,.41,.14,.46,brick)
   for(let k of [-1,1])b(10*s+k*.951,.29,z,.13,1.56,.16,wood)
  }
  for(let j=0;j<17;j++){
   b(2.66*s,.24,68.63+.49*j,.14,1.19,.16,j%4===0?brick:cream)
   b(10*s,.013,68.79+.476*j,2.04,.12,.45,j%2?0xcf9457:0xb97638)
  }
  for(let y of [.42,.86])b(s*2.66,y,72.58,.19,.13,8.07,cream)
  for(let j of [-1,1])b(10*s+j*.99,.91,72.59,.106,.109,8.02,wood)
 }
 b(0,-.11,72.6,5.5,.26,8.17,0xd4b78e)
 for(let j=0;j<23;j++)b(0,.026,68.72+.35*j,5.12,.016,.025,0xb09d83)
 for(let k=0;k<6;k++)b((k-2.5)*.73,.025,85.2,.41,.016,.97,ivory)
 const eave=(x,z,w,c)=>{
  for(const s of [-1,1]){
   b(x,3.73,z+s*1.47,w,.18,3.24,c,0,0,s*.28)
   for(let j=0;j<30;j++)b(x+(j-14.5)*w/30,3.84,z+s*1.47,.065,.089,3.25,0xd16336,0,0,s*.28)
  }
  b(x,4.25,z,w,.21,.23,brick)
 }
 // Canteen verandah and service window.
 b(-9.17,1.69,79.67,10.7,3.42,4.24,0xffcd77);wall(-9.17,79.84,10.78,5,4)
 b(-9.17,.43,81.82,10.71,.89,.19,brick)
 for(let j=0;j<6;j++){
  const x=-13.67+j*1.79
  b(x,1.79,81.87,1.31,1.71,.11,ink)
  for(let n of [-1,1])b(x+n*.57,1.81,81.96,.106,1.73,.167,green)
  b(x,2.32,81.99,1.24,.086,.14,cream)
  b(x,.93,82.05,1.53,.13,.47,cream)
 }
 for(let j=0;j<5;j++){
  const x=-14.38+2.59*j
  b(x,1.62,82.46,.22,3.31,.24,cream);b(x,.51,82.46,.35,1.05,.37,brick)
  for(let k of [-1,1])b(x+.31*k,2.86,82.46,.12,1.11,.13,cream,0,-.7*k)
 }
 eave(-9.17,79.88,11.35,brick)
 sign(-8.36,3.01,83.05,'CANTINA DA JOANA','JOANA’S CANTEEN',5.72,'#903719')
 b(-12.85,.97,82.22,2.26,.25,.91,wood)
 for(let j=0;j<3;j++){
  const x=-13.6+.718*j
  b(x,1.29,82.39,.57,.38,.56,j===1?brick:ink)
  b(x,1.51,82.39,.63,.068,.63,cream);b(x,1.62,82.39,.18,.15,.19,ink)
 }
 // Railway ticket office with a clock tower, concrete sun fins and deep canopy.
 b(9.2,1.72,79.52,10.93,3.47,4.37,cream);wall(9.2,79.64,10.96,5.13,4)
 b(9.2,.54,81.74,10.97,1.1,.22,green)
 b(9.2,3.48,79.81,11.36,.29,6.34,ivory);b(9.2,3.72,79.74,11.34,.19,6.3,green)
 for(let i=0;i<8;i++){
  let x=4.48+i*1.34
  b(x,1.79,81.8,1.06,2.18,.18,ink)
  for(let j=0;j<4;j++)b(x,1.1+j*.48,81.95,1.05,.064,.16,0x69b4a7)
  b(x+.59,1.69,82.08,.12,3.29,.79,ivory,-.27)
 }
 b(5.09,3.73,79.49,2.44,7.46,2.58,green)
 b(5.09,5.59,80.88,2.19,3.57,.23,cream)
 b(5.09,7.58,79.62,2.81,.3,3.14,ivory)
 for(let j=0;j<12;j++){
  const a=j*pi/6
  b(5.09+.79*sin(a),5.92+.79*cos(a),81.03,.1,.211,.087,ink,0,-a)
 }
 b(5.09,6.21,81.16,.095,.66,.099,brick)
 b(5.32,5.77,81.15,.67,.091,.1,ink,0,-.57)
 for(let j=0;j<12;j++)b(7.08+j*.64,4.27,80.39,.22,1.19,.98,green,.28)
 b(10.63,4.94,80.4,7.97,.18,1.43,ivory)
 for(let j of [4,7.36,10.7,14.34])b(j,1.7,82.5,.18,3.43,.22,green)
 sign(8.88,3.43,83.04,'CHÓKWÈ','CHÓKWÈ',4.83)
 sign(12.86,2.52,82.52,'RÁDIO MARÉ','RADIO MARÉ',2.9,'#81342c')
 for(let i=0;i<5;i++)b(13.11,3.98+i*.72,78.8,.116,.84,.116,ink)
 for(let i=0;i<4;i++)b(13.11,6.7+i*.32,78.8,1.6-i*.31,.073,.08,ink)
 // Grain store, mill silos and market.
 b(-8.95,1.63,89.81,10.58,3.23,4.3,0xcc7541);wall(-8.95,89.85,10.62,4.82,4)
 for(let j=0;j<12;j++)b(-11.13+j*.4,1.43,92,.39,2.8,.14,j%2?ink:0x314e55)
 eave(-8.95,89.92,11.11,brick)
 sign(-8.94,3.01,93.15,'ARMAZÉM','STOREHOUSE',4.07,'#344151')
 for(let i=0;i<2;i++){
  const x=-16.38-i*3.22
  for(let j=0;j<12;j++)b(x,3.51,88.67,2.82,7.03,.76,j%2?0xb8b9b0:0xc5c9b8,j*pi/12)
  for(let j=0;j<6;j++)b(x,7.02+.2*j,88.67,3.09-j*.49,.22,3.09-j*.49,0x758e8d)
 }
 for(let k=0;k<2;k++){
  const x=6.43+5.98*k
  wall(x,90.21,4.82,4.09,3)
  for(let s of [-1,1])for(let t of [-1,1])b(x+2.13*s,1.43,90.3+1.82*t,.13,2.88,.14,wood)
  for(let j=0;j<10;j++){
   const c=j%2?cream:k?brick:green
   b(x+(j-4.5)*.53,2.94,90.28,.53,.16,5.06,c,0,0,.09);b(x+(j-4.5)*.53,2.53,92.75,.53,.48,.13,c)
  }
  b(x,.49,92,4.61,.95,.68,wood);b(x,1.02,92,4.79,.12,.85,cream)
  for(let j=0;j<6;j++){
   const u=x+(j-2.5)*.74
   b(u,1.49,92,.65,.84,.64,0xffdea5);b(u,1.99,92,.41,.24,.43,0xf8e5c2)
   b(u,1.82,92.01,.46,.085,.49,brick)
  }
  sign(x,2.88,92.94,k?'FEIRA':'ARROZ',k?'FAIR':'RICE',2.62,k?'#a5351a':'#135746')
 }
 for(let x of [-14.71,14.87])for(let z of [77.42,86.29,98.8])palm(x,z,4.4+1.36*rnd())
 // The paddy fields are laid out in three blocks with different ripeness.
 for(let i=0;i<3;i++){
  const x=8*i-8
  b(x,.046,55.7,7.56,.13,7.98,0x90572b);b(x,.135,55.7,7.19,.072,7.56,0x469985)
  for(let j=0;j<10;j++)for(let k=0;k<10;k++){
   const u=x-3.15+j*.7,v=52.54+k*.69,h=.46+.22*rnd()
   for(let d of [-1,1])b(u+d*.097,.14+h/2,v,.09,h,.11,i===2?0xb7ad37:leaf,0,d*.32)
   b(u+.2,h+.18,v,.14,.24,.16,[0xcdd340,0x9ab32f,0xf8bc33][i],0,-.43)
  }
  b(x,.67,55.72,.13,1.26,.12,ink);b(x,1.34,55.72,.53,.12,.18,blue)
  for(let k of [-1,1])b(x+k*.77,.79,59.48,.084,1.65,.103,wood)
  sign(x,1.47,59.53,'TALHÃO '+'ABC'[i],'PLOT '+'ABC'[i],2.15)
 }
 for(let k of [-1,1]){
  b(8.12*k,.06,65,10.69,.12,2.41,0xc8964d)
  for(let i=0;i<4;i++){
   const x=k*(14.8+2.73*i)
   b(x,.44,58,2.61,.96,13,0x76a33b)
   b(x,.97,58,1.86,.24,12,0xb0bd40)
  }
  for(let i=0;i<4;i++)palm(k*(15+3.23*i),60+rnd()*4,3.12+2.8*rnd())
 }
 for(const x of [-12.6,-5.48,5.04,12.46]){
  for(const s of [-1,1])b(x+1.08*s,1.27,64,.11,2.54,.12,wood)
  for(let j=0;j<4;j++)b(x,2.5+j*.14,63.93,3.04-j*.48,.17,2.26-j*.46,j%2?0xd19938:0xdba94a)
  b(x,.58,63.98,2.13,.14,.69,wood);wall(x,64,2.21,.83)
 }
 sign(-5.47,2.34,65.05,'REGA','WATER',2.54)
 for(let j=-30;j<=30;j++){
  b(j*1.24,.093,48,1,.19,3.09,wood)
  b(j*1.3,.64,43,1.43,1.35+rnd()*1.47,2.21,pick([0x4d8146,leaf,0x699541]))
 }
 for(let k of [-1,1])b(0,.24,48+1.05*k,79,.15,.12,ink)
 for(let z of [98.82]){
  b(7,2.89,z,4.75,.22,2.46,green)
  for(const k of [-1,1])b(7+k*2.14,1.45,z,.19,2.9,.16,ink)
  sign(7,2.73,z+1.3,'CHAPA · XAI-XAI','MINIBUS · XAI-XAI',4.28)
 }
 refreshStreetSigns();flush()
 const train=group(scene,0,0,48)
 for(let i=0;i<4;i++){
  let x=9*i
  b(x,1.81,0,8.76,2.42,2.95,i?green:brick);b(x,3.17,0,8.86,.31,3.19,ivory)
  b(x,1.47,0,8.79,.27,2.99,ochre)
  for(let n=0;n<6;n++){
   b(x-3.51+1.39*n,2.24,1.49,1.02,.92,.094,ink)
   b(x-3.51+1.39*n,2.26,1.56,1.01,.07,.057,cream)
  }
  for(let s of [-1,1])for(let j=0;j<2;j++)b(x+s*(2.55+j),.58,0,.81,.73,2.54,ink)
 }
 flush(train)
 const labels=[]
 for(let i=0;i<2;i++){
  const o=group()
  for(let j=0;j<6;j++){
   const x=6.43+(j-2.5)*.74
   b(x,1.47,92.34,.57,.45,.04,i?0x273c79:green)
   if(i)b(x,1.476,92.382,.21,.21,.047,cream,0,pi/4)
   else for(let k=0;k<5;k++)b(x,1.36+k*.056,92.38,.32-k*.065,.057,.037,cream)
  }
  flush(o);o.visible=false;labels.push(o)
 }
 const sprays=[]
 for(let j=0;j<3;j++){
  const spray=group(scene,(j-1)*8,1.36,55.72)
  for(let k=0;k<4;k++)for(let n=0;n<16;n++){
   const a=k*pi/2,d=.15+n*.156
   b(d*sin(a),.93*d-.51*d*d,d*cos(a),.08,.112,.11,0x9de5ff,a)
  }
  flush(spray,mat,false);spray.visible=false;sprays.push(spray)
 }
 const parked=ckTractor(scene).truck
 parked.position.set(1.21,0,61.56);parked.rotation.y=-.56
 const farm=ckFarm()
 ckScene={...farm,clock:0,train,labels,sprays}
 resident(-6.12,83.17,2,2,1,1,'visitor',-.33)
 resident(-9.73,93.21,3,0,2,0,'visitor',.52)
 resident(7.31,83.24,3,2,0,0,'visitor',-.33)
 resident(5.46,93.22,2,3,1,0,'visitor',.24)
 resident(13.43,93.18,1,3,2,1,'visitor',-.36)
 for(let j=0;j<4;j++)resident(ckExtras[j][0]-.79,64.92,j,2,j,j%2,'visitor',.27)
 wanderer(3.38,80,1.28,1);wanderer(-3.53,88.44,1.63,2)
 ckFrame(0,0)
}

// Matola • the maker's mark
const mtStops=[[-6.1,84],[-12.4,84],[6.2,84],[12.4,84],[6.3,94],[0,98]]
const mtExtras=[[-6.3,94],[-12.4,94],[12.4,94],[7.6,72],[-7.7,72]]
const mtChair=1<<24,mtCourt=1<<25
function mtDefaults(){return {stamp:0,credit:0,fitWidth:0,seatStyle:0,yard:0,yardWeek:-1,mtShirt:false}}
function validMt(g){
 const ok=(i,m)=>Number.isInteger(i)&&i>=0&&i<=m
 return [0,1,3,7,15,31].includes(g.stamp)&&(!g.stamp||g.reports>=19)&&(g.stamp===31)===(g.reports>=20)&&
 ok(g.credit,2)&&!!g.credit===(g.stamp===31)&&ok(g.fitWidth,3)&&(!g.fitWidth||g.side===25&&g.progress===1)&&
 ok(g.seatStyle,2)&&!!g.seatStyle===!!(g.errands&mtChair)&&ok(g.yard,3)&&!!g.yard===!!(g.errands&mtCourt)&&
 Number.isInteger(g.yardWeek)&&g.yardWeek>=-1&&(g.yardWeek===-1||!!g.yard&&g.yardWeek<=Math.floor(g.seconds/10080))&&
 typeof g.mtShirt==='boolean'&&(!g.mtShirt||!!g.yard&&!g.jersey)
}
function mtLabel(i){
 return [L('Oficina','Workshop'),L('Amostras','Samples'),'Lina',L('Arquivo','Archive'),L('Assembleia','Assembly'),L('Chapa','Minibus'),'','','Lídia',L('Bancada','Workbench'),'Celso',L('Portão','Gate'),L('Pátio','Courtyard')][i]
}
function mtMission(g){
 const i=[0,1,3,7,15].indexOf(g.stamp)
 return [28,22,i===1&&g.seatStyle?2:i,[
 L('Pede autorização na oficina.','Ask permission in the workshop.'),
 g.seatStyle?L('Leva a amostra da Lídia à Lina.','Bring Lídia’s sample to Lina.'):L('Examina a parte de baixo dos bancos autorizados.','Inspect the underside of the approved benches.'),
 L('Pede à Lina o desenho assinado.','Ask Lina for her signed drawing.'),L('Compara as três datas no arquivo.','Compare the three dates in the archive.'),
 L('Apresenta as conclusões na assembleia.','Present the findings at the assembly.')][i]]
}
function mtHint(g){
 return [L('A oficina fica à esquerda da avenida.','The workshop is on the left.'),L('Procura dois sulcos e um ponto. A Lina guarda o desenho assinado.','Find two grooves and a dot. Lina has the signed drawing.'),L('A Lina está em frente à oficina.','Lina is opposite the workshop.'),L('A encomenda é anterior à descoberta da mala?','Was the order placed before the suitcase was found?'),L('A assembleia recebe todos os moradores.','All residents may attend the assembly.')][[0,1,3,7,15].indexOf(g.stamp)]
}
function mtSummary(){
 return (game.credit===1?L('Dei crédito à equipa da oficina.','I credited the workshop team.'):L('Li a declaração colectiva.','I read the joint statement.'))+' '+L('A encomenda dos bancos é anterior à descoberta da mala. A acta está em Maputo.','The benches were ordered before the suitcase was found. The minutes are in Maputo.')
}
function mtJobs(){return [
 [L('A cadeira da vizinha','A chair for a neighbour'),L('Mede a passagem, ajusta a largura e deixa a Lídia escolher o acabamento.','Measure the passage, adjust the width and let Lídia choose the finish.')],
 [L('Campo de todo o bairro','A pitch for everyone'),L('Ouve o clube e a vizinhança, abre uma entrada acessível e vota no futuro do pátio.','Consult the club and residents, provide step-free access and vote on the yard.')]]}
function mtPrompt(){return (game.side===25?[L('Medir a sala','Measure room'),L('Montar cadeira','Build chair'),L('Entregar protótipo','Deliver prototype')]:[L('Ouvir propostas','Hear proposals'),L('Ver entrada','Inspect gate'),L('Votar','Vote')])[game.progress]}
function mtEnter(i,side=false){
 if(side)return show((game.side===25?['mtRoom','mtBuild','mtSeat']:['mtClub','mtGate','mtVote'])[game.progress])
 return show(['mtShop','mtSample','mtLina','mtFile','mtVoice','ferry','','','mtHome','mtBench','mtClubhouse','mtEntry','mtYard'][i])
}
const mtButton=(a,t,main=false)=>btn('mt-'+a,t,main?'gold full':'full')
const mtYardTitle=()=>[L('Pátio','Courtyard'),L('Campo','Pitch'),L('Jardim','Garden'),L('Campo e jardim','Pitch and garden')][game.yard]
const mtJersey=()=>mtButton('shirt',game.mtShirt?L('Tirar camisola da Matola','Take off Matola jersey'):L('Vestir camisola da Matola','Wear Matola jersey'))
function mtReplay(){
 return (game.yard?mtJersey():'')+(game.area===22&&game.seatStyle?mtButton('design',L('Planta da cadeira','Chair plan')):'')
}
function mtPage(n){
 const g=game
 if(g?.area!==22||!n.startsWith('mt'))return ''
 const card=(name,t,items='')=>panel(name,'<p>'+t+'</p>'+items+row(closeCard())),go=mtButton
 const start=i=>g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+i,L('Começar','Start'),'gold full')
 const active=g.reports===19,lead=g.reports<19?L('A Joana espera por ti em Chókwè.','Meet Joana in Chókwè.'):active?mtMission(g)[3]:mtSummary()
 const drawing='<div class="mtSketch"><span>╱ ╱ ●</span><b>06 JUN · Lina</b></div>'
 const pick=()=>go('short',L('Baixa · Verde','Low · Green'))+go('high',L('Alta · Coral','High · Coral'))
 if(n==='mtShop')return card('M28 · '+mtLabel(0),active&&!g.stamp?L('«Leva o cartão azul. Só os três bancos com fita azul estão autorizados para a reportagem.»','“Take the blue pass. You can inspect the three benches marked with blue tape.”'):lead,active&&!g.stamp?go('pass',L('Receber autorização','Collect pass'),true):'')
 if(n==='mtSample')return card(mtLabel(1),active&&g.stamp===1?L('Há dois sulcos e um ponto debaixo dos bancos da Beira, de Chókwè e da Matola. Qual é a marca comum?','Two grooves and a dot appear under the benches from Beira, Chókwè and Matola. Which mark matches?'):lead,active&&g.stamp===1?go('circle','● ╱ ●')+go('mark','╱ ╱ ●')+go('cross','╱ ╱ ╱'):'')
 if(n==='mtLina')return card('Lina',active&&(g.stamp===3||g.stamp===1&&g.seatStyle)?L('«Este é o meu primeiro desenho assinado. Guardei-o depois da aprendizagem.»','“My first signed drawing. I kept it after my apprenticeship.”'):lead,active&&(g.stamp===3||g.stamp===1&&g.seatStyle)?drawing+go('signed',L('Recolher o desenho','Collect drawing'),true):'')
 if(n==='mtFile')return card(mtLabel(3),active&&g.stamp===7?L('6 de Junho · Desenho assinado<br>12 de Junho · Encomenda<br>19 de Junho · Descoberta da mala<br><br>Quando foi feita a encomenda?','6 June · Signed drawing<br>12 June · Order<br>19 June · Suitcase found<br><br>When was the order placed?'):lead,active&&g.stamp===7&&!g.credit?go('before',L('Uma semana antes da descoberta','One week before the discovery'))+go('after',L('Depois da descoberta','After the discovery')):'')
 if(n==='mtVoice')return card(mtLabel(4),active&&g.stamp===15?L('A equipa autoriza duas formas de apresentar a descoberta. Como vais fechar a reportagem?','The team approved two ways to report the discovery. How will you close the story?'):lead,active&&g.stamp===15?go('team',L('Dar crédito à equipa','Credit the team'))+go('joint',L('Ler a declaração colectiva','Read the joint statement')):'')
 if(n==='mtDone')return card('M28 ✓ · Matola',mtSummary(),btn('book',L('Diário','Journal'),'gold full'))
 if(n==='mtHome'||n==='mtBench')return card('S45 · Lídia',g.seatStyle?L('«A cadeira já passa entre a mesa e a parede. Vê como ficou lá fora.»','“The chair fits between the table and the wall. See it outside.”'):mtJobs()[0][1],g.seatStyle?go('design',L('Ajustar planta','Edit plan')):start(24))
 if(n==='mtRoom')return card('Lídia',L('«Entre a mesa e a parede tenho 60 cm. Deixa 5 cm livres de cada lado e aproveita toda a largura restante.»','“There are 60 cm between table and wall. Leave 5 cm on each side and use all the remaining space.”'),go('measure',L('Anotar medidas','Record measurements'),true))
 if(n==='mtBuild'){
  const w=[0,45,50,55][g.fitWidth]
  return card(mtLabel(9),L('Passagem de 60 cm · Deixa exactamente 5 cm de cada lado.','60 cm passage · Leave exactly 5 cm on each side.'),'<div class="mtMeasure"><b style="width:'+(w*100/60)+'%">'+(w?w+' cm':'')+'</b></div>'+row(...[45,50,55].map((x,i)=>btn('mt-size'+(i+1),x+' cm',w===x?'gold':'')))+(w?go('fit',L('Testar a passagem','Test fit'),true):''))
 }
 if(n==='mtSeat')return card('Lídia',L('«A mais baixa, por favor. E verde, da cor da porta da minha casa.»','“The lower one, please. And green, like my front door.”'),go('deliver',L('Entregar a cadeira verde','Deliver green chair'),true))
 if(n==='mtDesign')return card('50 cm · Lídia',L('Altera a cadeira de demonstração junto à bancada.','Adjust the display chair beside the workbench.'),pick())
 if(n==='mtClubhouse'||n==='mtYard'||n==='mtEntry')return card('S46 · '+mtYardTitle(),g.yard?L('Todos os sábados, ao fim da tarde, o bairro junta-se aqui.','Every Saturday afternoon, the neighbourhood gathers here.'):mtJobs()[1][1],g.yard?mtJersey()+(g.yardWeek!==Math.floor(g.seconds/10080)?go('meet',L('Participar no encontro semanal','Join weekly meeting'),true):L('Já participaste esta semana.','Already attended this week.')):start(25))
 if(n==='mtClub')return card('Celso',L('«O clube pediu um campo. As famílias querem sombra para ler e um lugar para conversar. A entrada tem de servir a todos.»','“The club wants a pitch. Families want shade to read and a place to talk. Everyone needs access.”'),go('hear',L('Levar as propostas ao portão','Take proposals to the gate'),true))
 if(n==='mtGate')return card(mtLabel(11),L('Qual entrada permite passar sem subir degraus?','Which entrance provides step-free access?'),go('stairs',L('Escada curta','Short staircase'))+go('ramp',L('Caminho largo e nivelado','Wide level path')))
 if(n==='mtVote')return card(mtLabel(12),L('As três propostas têm acesso nivelado. A tua escolha fica visível no pátio.','All three options have level access. Your choice will be visible in the yard.'),go('vote1',L('Campo','Pitch'))+go('vote2',L('Jardim','Garden'))+go('vote3',L('Espaço misto','Mixed space')))
 if(n==='mtMeet')return card(mtYardTitle(),[ '',L('O Celso marcou o primeiro golo. A bancada encheu-se de vizinhos.','Celso scored first. The stands filled with neighbours.'),L('A Lídia trouxe mudas de manjericão para a troca do bairro.','Lídia brought basil seedlings for the swap.'),L('Depois do jogo, juntámo-nos à sombra para ouvir a Lina.','After the match we gathered in the shade to hear Lina.')][g.yard])
 return ''
}

function mtAct(a){
 const g=game,near=i=>dist(i)<2.65
 if(a==='shirt'&&g.yard){
  g.mtShirt=!g.mtShirt;g.jersey=false
  const yaw=hero.root.rotation.y;rebuildHero(g);hero.root.rotation.y=yaw;return keep()
 }
 if(g.area!==22)return
 if(g.reports===19&&near(mtMission(g)[2])&&mode===['mtShop','mtSample','mtLina','mtFile','mtVoice'][mtMission(g)[2]]){
  if(mode==='mtShop'&&a==='pass'){g.stamp=1;return keep()}
  if(mode==='mtSample'){
   if(a!=='mark')return note(L('Dois sulcos, depois um ponto.','Two grooves, then a dot.'))
   g.stamp=3;return keep()
  }
  if(mode==='mtLina'&&a==='signed'){g.stamp=7;return keep()}
  if(mode==='mtFile'){
   if(a!=='before')return note(L('Compara os dias 12 e 19.','Compare the 12th and 19th.'))
   g.stamp=15;return keep()
  }
  if(mode==='mtVoice'&&['team','joint'].includes(a)){
   g.credit=a==='team'?1:2;g.stamp=31;g.reports=20;chime(true);return keep('mtDone')
  }
 }
 if(g.seatStyle&&a==='design')return show('mtDesign')
 if(mode==='mtDesign'&&g.seatStyle&&['high','short'].includes(a)){
  g.seatStyle=a==='high'?2:1;mtUpdate();return keep()
 }
 if(g.yard&&a==='meet'&&['mtYard','mtClubhouse','mtEntry'].includes(mode)&&g.yardWeek!==Math.floor(g.seconds/10080)){
  g.yardWeek=Math.floor(g.seconds/10080);return keep('mtMeet')
 }
 if(!sideNear())return
 const done=msg=>{
  g.errands|=1<<(g.side-1);g.coins+=fees[g.side-1];g.side=g.progress=0;g.tracking=false
  mtUpdate();chime(true);return keep('play',msg)
 }
 if(g.side===25){
  if(mode==='mtRoom'&&a==='measure'&&!g.progress){g.progress=1;return keep()}
  if(mode==='mtBuild'&&g.progress===1){
   if(/^size[123]$/.test(a)){g.fitWidth=+a[4];return keep('mtBuild')}
   if(a==='fit'){
    if(g.fitWidth!==2)return note(L('Subtrai as duas folgas aos 60 cm.','Subtract both gaps from 60 cm.'))
    g.fitWidth=0;g.progress=2;return keep()
   }
  }
  if(mode==='mtSeat'&&a==='deliver'&&g.progress===2){g.seatStyle=1;return done(L('+130 MT · Planta da cadeira','+130 MT · Chair plan'))}
 }
 if(g.side===26){
  if(mode==='mtClub'&&a==='hear'&&!g.progress){g.progress=1;return keep()}
  if(mode==='mtGate'&&g.progress===1){
   if(a!=='ramp')return note(L('Ainda há degraus.','There are still steps.'))
   g.progress=2;return keep()
  }
  if(mode==='mtVote'&&g.progress===2&&/^vote[123]$/.test(a)){
   g.yard=+a[4];return done(L('Camisola da Matola · ','Matola jersey · ')+mtYardTitle())
  }
 }
}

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
// Maputo · Act IV. Only decisions and catalogue IDs are saved.
const mpStops=[[-6.7,65],[-12.3,65],[6.7,65],[12.3,65],[6.8,84],[0,98]]
const mpExtras=[[-6.4,94],[-12.4,94],[-7.1,74.3],[-12.6,74.3],[6.2,94],[12.4,94],[12.5,84],[4.9,98],[-4.9,69.5]]
const mpPhotos=1<<26,mpDinner=1<<27
const mpMonth=g=>Math.floor(g.seconds/43200)
function mpDefaults(){return {funder:0,verdict:0,budget:0,funding:0,frames:'',guests:'',lastMeal:-1,archive:0,reel:0,voiceChoice:0}}
function validMp(g){
 const steps=[0,1,3,7,15],done=(mask,choice,n)=>steps.includes(mask)&&(!mask||g.reports>=n-1)&&[0,1,2].includes(choice)&&!!choice===(mask===15)&&!!choice===(g.reports>=n)
 const count=(i,bit)=>g.errands&bit?3:g.side===i?Math.max(0,g.progress-1):0
 return archiveValid(g)&&done(g.funder,g.verdict,21)&&done(g.budget,g.funding,22)&&
 typeof g.frames==='string'&&/^[PE]{0,3}$/.test(g.frames)&&g.frames.length===count(27,mpPhotos)&&g.frames[1]!=='P'&&
 typeof g.guests==='string'&&/^[AB]{0,3}$/.test(g.guests)&&g.guests.length===count(28,mpDinner)&&
 Number.isInteger(g.lastMeal)&&(g.errands&mpDinner?g.lastMeal>=0&&g.lastMeal<=mpMonth(g):g.lastMeal===-1)
}
function mpLabel(i){
 if(i===2&&game.reports>=22)return L('Arquivo · Elisa','Archive · Elisa')
 return ['Dário',L('Acta','Minutes'),L('Cabine','Booth'),L('Reunião','Meeting'),'Irene Vale',L('Terminal','Terminal'),'','','Íris',L('Padaria','Bakery'),L('Jardim','Garden'),L('Revisora','Inspector'),'Tomás',L('Mercado','Market'),L('Mesa','Table'),L('Chapa · Baixa','Bus · Downtown'),L('Chapa · Estação','Bus · Station')][i]
}
const mpStage=mask=>[0,1,3,7].indexOf(mask)
function mpMission(g){
 if(g.reports===20){
  const i=mpStage(g.funder)
  return [29,23,i,[L('Encontra o Dário na estação.','Meet Dário at the station.'),L('Cruza a acta com o recibo da Beira.','Compare the minutes and the Beira receipt.'),L('Lê a proposta na cabine.','Read the proposal in the booth.'),L('Diz ao Dário o que vais defender.','Tell Dário where you stand.')][i]]
 }
 const i=mpStage(g.budget)
 return [30,23,4,i<3?L('Irene · Equilibra a rota ','Irene · Balance route ')+(i+1)+'/3':L('Apresenta uma alternativa à Irene.','Offer Irene an alternative.')]
}
function mpHint(g){
 if(g.reports===21)return g.budget===7?L('Escolhe como apoiar a rota e se as contas serão públicas.','Choose how to support the route and whether the accounts will be public.'):L('Reserva um lugar gratuito. Divide o custo pelos restantes lugares.','Keep one seat free. Divide the cost by the remaining seats.')
 return [L('Segue a avenida até à cúpula verde ou usa F na paragem da Baixa.','Follow the avenue to the green dome or use F at the downtown stop.'),L('Do lado esquerdo da estação, procura a hora comum aos dois registos.','On the left of the station, find the time both records share.'),L('Que frase transforma as viagens passadas em dívida?','Which sentence turns past journeys into debt?'),L('Segue para a ala direita da estação.','Go to the right wing of the station.')][mpStage(g.funder)]
}
function mpSummary(){return (game.verdict===1?L('Pedi a retirada da cláusula. Dário vai propor a emenda.','I requested removal. Dário will propose a change.'):L('Contestei a cobrança. Dário vai defender a proposta na assembleia.','I challenged the charge. Dário will defend the proposal at the assembly.'))+' '+L('Foi ele quem financiou a reportagem da Sara.','He funded Sara’s report.')}
function mpBudgetSummary(){return (game.funding===1?L('Propus que as bancas apoiassem a rota.','I proposed support from market stalls.'):L('Propus horários cooperativos.','I proposed shared timetables.'))+' '+L('A Irene aceitou negociar com contas públicas. A Elisa vai abrir o arquivo sonoro.','Irene agreed to negotiate with open accounts. Elisa will open the sound archive.')}
const mpJobs=()=>[
 [L('A cidade às cinco','The city at five'),L('Ajuda a Íris a fotografar a cidade antes da primeira partida. Pede autorização para cada retrato.','Help Íris photograph the city before the first departure. Ask before each portrait.')],
 [L('A mesa mais comprida','The longest table'),L('Troca receitas com três regiões no telefone da banca. Escolhe os convidados para o jantar do Tomás.','Trade recipes with three regions on the stall phone. Choose guests for Tomás’s dinner.')]]
function mpPrompt(){
 return (game.side===27?[L('Falar com a Íris','Meet Íris'),L('Ouvir o padeiro','Ask the baker'),L('Ouvir a jardineira','Ask the gardener'),L('Ouvir a revisora','Ask the inspector'),L('Montar a exposição','Hang the show')]:[L('Ouvir o Tomás','Meet Tomás'),L('Ligar para o Norte','Call the North'),L('Ligar para o Centro','Call the Centre'),L('Ligar para o Sul','Call the South'),L('Pôr a mesa','Set the table')])[game.progress]
}
const mpButton=(a,t,main=false)=>btn('mp-'+a,t,main?'gold full':'full')
const mpSubjects=()=>[
 [L('Padeiro','Baker'),L('«Podes tirar. Deixa aparecer o primeiro pão do dia.»','“Go ahead. Include the first loaf of the day.”'),L('O pão quente','Hot bread')],
 [L('Jardineira','Gardener'),L('«Hoje prefiro ficar fora da fotografia. Podes mostrar o regador.»','“I prefer to stay out of the picture today. You can show the watering can.”'),L('O regador','Watering can')],
 [L('Revisora','Ticket inspector'),L('«Sim. Quero guardar a memória deste uniforme.»','“Yes. I want a memory of this uniform.”'),L('O primeiro bilhete','First ticket')]]
const mpRecipes=()=>[
 ['Norte','North',L('Peixe com coco','Coconut fish'),'Amélia','Mussa',L('Guardávamos a primeira posta para quem chegava do mar.','We saved the first portion for whoever came back from sea.'),L('O coco era ralado à porta, ao fresco.','We grated coconut outside in the cool air.')],
 ['Centro','Centre',L('Frango à zambeziana','Zambezian chicken'),'Marisa','Jaime',L('A minha tia abanava as brasas com uma tampa.','My aunt fanned the coals with a lid.'),L('Os vizinhos sabiam pelo cheiro que a mesa estava pronta.','The neighbours knew by the smell that dinner was ready.')],
 ['Sul','South',L('Matapa com amendoim','Matapa with peanuts'),'Lídia','Bento',L('Na minha casa havia sempre lugar para mais uma cadeira.','There was always room for one more chair at home.'),L('Eu pilava as folhas. A minha irmã escolhia o amendoim.','I pounded the leaves. My sister sorted the peanuts.')]]
const mpFood=()=>mpRecipes().map((r,i)=>'<div class="mpTicket"><b>'+r[2]+' · '+r[game.guests[i]==='A'?3:4]+'</b>'+r[game.guests[i]==='A'?5:6]+'</div>').join('')
function mpAlbum(){
 return mpSubjects().map((r,i)=>'<div class="mpTicket"><b>05h'+['00','08','17'][i]+' · '+(game.frames[i]==='P'?r[0]:r[2])+'</b>'+L(game.frames[i]==='P'?'Retrato autorizado':'Sem pessoas',game.frames[i]==='P'?'Approved portrait':'No people')+'</div>').join('')
}
function mpReplay(){
 return (game.errands&mpPhotos?mpButton('album',mpJobs()[0][0]):'')+(game.errands&mpDinner?mpButton('menu',mpJobs()[1][0]):'')
}
function mpEnter(i,local=false){
 if(local)return show((game.side===27?['mpBrief','mpAsk','mpAsk','mpAsk','mpHang']:['mpChef','mpCall','mpCall','mpCall','mpSet'])[game.progress])
 if(i===2&&game.reports>=22)return show('mpArchive')
 if(i===13)return show('mpBanca')
 if(i>=15)return show('mpStop')
 if(i===4)mpDifference=''
 if(i<=4)return show('mpLead')
 return show(i===8?'mpIris':i===12?'mpTomas':i===14?'mpTable':'mpVisit'+i)
}
// Route capacity includes a free seat. The three figures are fictional game values.
const mpFares=[[11,80,40],[7,90,60],[6,100,80]]
const mpFare=(i)=>{const [seats,pay,fuel]=mpFares[i];return (pay+fuel)/(seats-1)}
let mpDifference=''
function mpPage(n){
 if(!n.startsWith('mp')||!game)return ''
 const g=game,go=mpButton,card=(h,t,actions='')=>panel(h,'<p>'+t+'</p>'+actions+row(closeCard()))
 const job=i=>g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+i,L('Começar','Start'),'gold full')
 if(n==='mpAlbum'&&g.errands&mpPhotos)return card(mpJobs()[0][0],L('Exposição na estação','Station exhibition'),mpAlbum())
 if(n==='mpMenu'&&g.errands&mpDinner)return card(mpJobs()[1][0],L('Receitas à mesa','Recipes at the table'),mpFood())
 if(g.area!==23)return ''
 if(n==='mpArchive'&&g.reports>=22)return archivePage()
 if(n==='mpBanca')return bancaPage()
 if(n==='mpStop')return card(mpLabel(mpAtStop()),L('Linha azul · Baixa ↔ Estação. A viagem é gratuita.','Blue line · Downtown ↔ Station. Free ride.'),go('ride',L('F · Entrar no chapa','F · Get on'),true))
 if(n==='mpBus')return '<div class="pierShow mpBus"><b>'+L('Linha azul','Blue line')+' · '+mpLabel(mpScene.to)+'</b>'+go('skip',L('F · Chegar já','F · Arrive now'))+'</div>'
 if(n==='mpLead'){
  const i=nearest()
  const extra=i===0&&g.errands&mpPhotos?go('album',mpJobs()[0][0]):''
  if(g.reports<20)return card(mpLabel(i),L('A Lina espera por ti na Matola.','Meet Lina in Matola.'),extra)
  if(g.reports>=22)return card(mpLabel(i),i===4?mpBudgetSummary():mpSummary(),extra)
  if(i!==mpMission(g)[2])return card(mpLabel(i),mpMission(g)[3],extra)
  if(i===0)return card('M29 · Dário',L('«Fui eu que paguei a reportagem da Sara. O último chapa saía antes do fim do turno da minha mãe. Achei que uma só empresa podia garantir a ligação.»','“I paid for Sara’s report. The last minibus left before my mother’s shift ended. I thought one company could guarantee the service.”'),go('record',L('Consultar a acta','Check the minutes'),true)+extra)
  if(i===1)return card(mpLabel(i),proofDetail(0),'<div class="mpTicket"><b>'+L('Acta da Horizonte','Horizonte minutes')+'</b>'+L('04h50 · Abrir a sala<br>05h17 · Entrega de uma mala no pontão<br>05h40 · Reunião','04:50 · Open hall<br>05:17 · Suitcase at the jetty<br>05:40 · Meeting')+'</div><p>'+L('Qual é a hora comum?','Which time appears in both?')+'</p>'+row(...['04h50','05h17','05h40'].map((t,j)=>btn('mp-time'+j,t))))
  if(i===2)return card(mpLabel(i),L('Transcrição da proposta · Que cláusula transforma viagens antigas em dívida?','Proposal transcript · Which clause makes past journeys a debt?'),go('route0',L('A · Manter a primeira carreira','A · Keep the first service'))+go('route1',L('B · Publicar os horários','B · Publish timetables'))+go('route2',L('C · Cobrar trajectos já realizados','C · Charge for previous trips')))
  if(i===3)return card(mpLabel(i),L('«Sem a receita das viagens antigas, como pagamos a última carreira?» O Dário estende-te o mapa de custos.','“Without income from past trips, how do we pay for the last service?” Dário hands you the cost sheet.'),go('remove',L('Pedir que retire a cláusula','Request removal'))+go('oppose',L('Contestar na assembleia','Challenge it at the assembly')))
  if(g.budget===7)return card('Irene Vale',L('A última rota precisa de 36 MT por passageiro, mas o bairro só consegue pagar 25. Faltam 55 MT para os cinco lugares pagos. Como cobres a diferença?','The last route needs 36 MT per fare, but the neighbourhood can pay only 25. Five fares leave a 55 MT gap. How will you bridge it?'),go('stalls',L('Apoio das bancas · Contas públicas','Market support · Open books'))+go('hours',L('Horários cooperativos · Contas públicas','Shared timetable · Open books'))+go('closed',L('Manter as contas privadas','Keep accounts private')))
  const j=mpStage(g.budget),[seats,pay,fuel]=mpFares[j],fee=mpFare(j)
  return card('M30 · '+L('Rota ','Route ')+(j+1)+'/3',L('Mantém um lugar gratuito. Qual é a tarifa exacta que cobre os custos sem sobrar dinheiro?','Keep one seat free. Which fare covers costs with nothing left over?'),'<div class="mpTicket"><b>'+seats+L(' lugares · 1 gratuito',' seats · 1 free')+'</b>'+L('Tripulação','Crew')+' · '+pay+' MT<br>'+L('Combustível','Fuel')+' · '+fuel+' MT</div>'+row(...[-1,0,1].map((_,k)=>{const value=fee+5*((k+j)%3-1);return btn('mp-fare'+value,value+' MT')}))+'<p class="mini">'+mpDifference+'</p>')
 }
 if(n==='mp29'||n==='mp30')return card(n==='mp29'?'M29 ✓ · Dário':'M30 ✓ · Irene',n==='mp29'?mpSummary()+' '+L('Leva o mapa de custos à Irene na sede da Horizonte.','Take the costs to Irene at Horizonte.'):mpBudgetSummary(),btn('book',L('Diário','Journal'),'gold full'))
 if(n==='mpIris')return card('S47 · Íris',mpJobs()[0][1],g.errands&mpPhotos?go('album',mpJobs()[0][0]):job(26))
 if(n==='mpBrief')return card('Íris',L('«Mostra-me a cidade às cinco. Se alguém preferir ficar de fora, fotografa o espaço.»','“Show me the city at five. If anyone prefers not to appear, photograph the space.”'),go('begin',L('Levar a máquina','Take the camera'),true))
 if(n==='mpAsk'||n==='mpShot'){
  const j=g.progress-1,r=mpSubjects()[j]
  return n==='mpAsk'?card(r[0],L('Antes de fazeres um retrato, fala com a pessoa.','Talk to the person before taking a portrait.'),go('ask',L('Pedir autorização','Ask permission'),true)):card(r[0],r[1],(j===1?'':go('portrait',L('Fazer retrato','Take portrait'),true))+go('place',L('Fotografar · ','Photograph · ')+r[2]))
 }
 if(n==='mpHang')return card('Íris',L('Revê as três imagens pela ordem em que foram feitas.','Review the three pictures in the order they were taken.'),mpAlbum()+go('hang',L('Expor as três imagens','Exhibit the three pictures'),true))
 if(n==='mpTomas'||n==='mpTable'){
  const meet=g.lastMeal<mpMonth(g)&&n==='mpTable'
  return card('S48 · Tomás',g.errands&mpDinner?L('O próximo jantar realiza-se no início de cada mês do jogo.','A new dinner is held each game month.'):mpJobs()[1][1],g.errands&mpDinner?(meet?go('dine',L('Participar no jantar','Join dinner'),true):go('menu',mpJobs()[1][0])):job(27))
 }
 if(n==='mpChef')return card('Tomás',L('«Na banca tens um telefone. Oferece a receita do nosso pão e pergunta o que trariam para a mesa.»','“There’s a phone at the stall. Share our bread recipe and ask what they’d bring to dinner.”'),go('call',L('Ir ao mercado','Visit market'),true))
 if(n==='mpCall'){
  const r=mpRecipes()[g.progress-1]
  return card(r[en?1:0]+' · '+r[2],L('Quem queres convidar para contar a história do prato?','Who should tell the story of this dish?'),go('A',r[3])+go('B',r[4]))
 }
 if(n==='mpSet')return card(mpLabel(14),L('Cada prato traz uma memória.','Every dish comes with a memory.'),mpFood()+go('serve',L('Pôr a mesa','Set table'),true))
 if(n.startsWith('mpVisit'))return card(mpLabel(+n.slice(7)),+n.slice(7)===13?mpJobs()[1][1]:mpJobs()[0][1],btn('l-jobs',L('Trabalhos locais','Local jobs'),'full'))
 return ''
}
function mpAct(a){
 const g=game
 if(a==='album'&&g.errands&mpPhotos)return show('mpAlbum')
 if(a==='menu'&&g.errands&mpDinner)return show('mpMenu')
 if(g.area!==23)return
 if(mode==='mpArchive')return archiveAction(a)
 if(a==='eat'&&mode==='mpBanca'&&nearest()===13){
  if(g.food>=100)return note(L('Já comeste o suficiente.','Already full.'))
  if(!charge(15))return
  g.food=Math.min(100,g.food+30)
  return keep('play',bancaDish()+' · −15 MT')
 }
 if(a==='ride'&&!riding&&!building&&mpAtStop()>=0&&['play','mpStop'].includes(mode))return mpBoard()
 if(a==='skip'&&mode==='mpBus')return show('play')
 if(mode==='mpLead'&&[20,21].includes(g.reports)&&nearest()===mpMission(g)[2]){
  const i=mpMission(g)[2]
  if(i===0&&a==='record'){g.funder=1;return keep()}
  if(i===1&&/^time[012]$/.test(a)){
   if(a!=='time1')return note(L('Confere a hora no recibo.','Check the receipt time.'))
   g.funder=3;return keep()
  }
  if(i===2&&/^route[012]$/.test(a)){
   if(a!=='route2')return note(L('Procura uma cobrança por viagens passadas.','Look for a charge for past trips.'))
   g.funder=7;return keep()
  }
  if(i===3&&['remove','oppose'].includes(a)){
   g.funder=15;g.verdict=a==='remove'?1:2;g.reports=21;mpDifference='';chime(true);return keep('mp29')
  }
  if(i===4&&g.budget!==7&&/^fare\d{1,2}$/.test(a)){
   const j=mpStage(g.budget),diff=(Number(a.slice(4))-mpFare(j))*(mpFares[j][0]-1)
   mpDifference=diff?(diff<0?L('Faltam ','Short by '):L('Sobram ','Surplus of '))+Math.abs(diff)+' MT':''
   if(!diff){g.budget=(g.budget<<1)|1;chime(true)}
   return keep('mpLead')
  }
  if(i===4&&g.budget===7){
   if(a==='closed')return note(L('A Irene pede contas públicas para negociar.','Irene requires open books to negotiate.'))
   if(!['stalls','hours'].includes(a))return
   g.budget=15;g.funding=a==='stalls'?1:2;g.reports=22;chime(true);return keep('mp30')
  }
 }
 if(mode==='mpTable'&&a==='dine'&&g.errands&mpDinner&&g.lastMeal<mpMonth(g)&&nearest()===14){
  g.lastMeal=mpMonth(g);return keep('mpMenu')
 }
 if(!sideNear())return
 const complete=()=>{
  g.errands|=1<<(g.side-1);g.coins+=fees[g.side-1];g.side=g.progress=0;g.tracking=false
  mpRefresh();chime(true)
 }
 if(g.side===27){
  if(mode==='mpBrief'&&!g.progress&&a==='begin'){g.progress=1;return keep()}
  if(g.progress>0&&g.progress<4){
   if(mode==='mpAsk'&&a==='ask')return show('mpShot')
   if(mode==='mpShot'&&(a==='place'||a==='portrait'&&g.progress!==2)){
    g.frames+=a==='place'?'E':'P';g.progress++;chime(true);return keep()
   }
  }
  if(g.progress===4&&mode==='mpHang'&&a==='hang'){complete();return keep('mpAlbum','+150 MT')}
 }
 if(g.side===28){
  if(!g.progress&&mode==='mpChef'&&a==='call'){g.progress=1;return keep()}
  if(g.progress>0&&g.progress<4&&mode==='mpCall'&&['A','B'].includes(a)){
   g.guests+=a;g.progress++;return keep(g.progress<4?'mpCall':'play')
  }
  if(g.progress===4&&mode==='mpSet'&&a==='serve'){g.lastMeal=mpMonth(g);complete();return keep('mpMenu')}
 }
}

// M31. Physical evidence can be examined in any order. The last bit seals the report.
function archiveValid(g){
 return Number.isInteger(g.archive)&&g.archive>=0&&(g.archive<=7||g.archive===15)&&(!g.archive||g.reports>=22)&&
 Number.isInteger(g.reel)&&g.reel>=0&&g.reel<=4&&(!g.reel||(g.archive&7)===7)&&
 [0,1,2].includes(g.voiceChoice)&&!!g.voiceChoice===(g.reports>=23)&&!!g.voiceChoice===(g.archive===15)&&(!g.voiceChoice||g.reel===4)
}
function archiveSummary(){
 return L('A Rosa cortou o último pedido da emissão. ','Rosa cut the last request from the broadcast. ')+(game.voiceChoice===1?L('A família autorizou um resumo anónimo.','The family approved an anonymous summary.'):L('Convidei a família a falar pela sua própria voz.','I invited the family to tell their own story.'))
}
function archiveClips(){
 return [
 L('Mural de Tete · Na margem de lá, duas mãos seguram uma trouxa. A tinta cobre uma terceira mão.','Tete mural · Two hands hold a bundle on the far bank. Paint covers a third hand.'),
 L('Fita da Rosa · 05h17. Dois toques de sino. A voz diz «já passaram to…». A fita acaba a meio da palavra.','Rosa’s tape · 05:17. Two bells. A voice says “everyone is acro…” The tape stops mid-word.'),
 L('Lista de viagens · 05h14, duas famílias. 05h17, uma família à espera. A coluna da chegada ficou vazia.','Trip log · 05:14, two families. 05:17, one family waiting. The arrival column is blank.')
 ]
}
function archiveLines(){
 return [
 L('Pus a trouxa no chão para a minha filha se sentar. O banco da canoa já estava cheio.','I put the bundle down so my daughter could sit on it. The canoe was already full.'),
 L('Ouvimos dois toques. Do outro lado, disseram que todos tinham passado. Ainda hoje sei o peso daquela trouxa.','We heard two bells. Across the river they said everyone had crossed. I can still feel the weight of that bundle.'),
 L('A Rosa gritou que o combustível tinha acabado. Pedi que dissesse na rádio que ainda estávamos ali.','Rosa shouted that the fuel had run out. I asked her to say on the radio that we were still there.')
 ]
}
function archiveGoal(g){
 return g.reel===4?L('Decide com a Elisa como contar a história.','Decide how to tell the story with Elisa.'):g.reel?L('Retoma o depoimento da segunda margem.','Resume the account from the other bank.'):L('Procura a Elisa na cabine da estação.','Meet Elisa in the station booth.')
}
function archivePage(){
 const g=game,go=mpButton,box=t=>'<div class="mpTicket">'+t+'</div>'
 let body=''
 if(!g.reel){
  body='<p>'+L('Elisa · «Todos os que chegaram foram contados. E os que ficaram?»','Elisa · “Everyone who arrived was counted. What about those left behind?”')+'</p>'
  const names=[L('Mural','Mural'),L('Fita','Tape'),L('Lista','Log')]
  body+=row(...names.map((n,i)=>btn('mp-proof'+i,(g.archive&(1<<i)?'✓ ':'')+n)))
  archiveClips().forEach((t,i)=>{if(g.archive&(1<<i))body+=box(t)})
  if(g.archive===7)body+='<b>'+L('O que falta na emissão?','What is missing from the broadcast?')+'</b>'+go('all',L('A hora da primeira partida','First departure time'))+go('bank',L('O pedido da segunda margem','The request from the other bank'),true)
 }else if(g.reel<4){
  body=box('<b>'+L('Segunda margem','Other bank')+' · '+g.reel+' / 3</b>«'+archiveLines()[g.reel-1]+'»')
  if(sound&&window.speechSynthesis&&window.SpeechSynthesisUtterance)body+=go('listen',L('Ouvir leitura','Listen to narration'))
  body+=go('next',g.reel===3?L('Ouvir a Elisa','Ask Elisa'):L('Continuar','Continue'),true)+go('pause',L('Pausar e guardar','Pause and save'))
 }else if(!g.voiceChoice){
  body=box(L('Elisa · «Foi a Rosa quem cortou o último pedido. Quando o combustível acabou, a rede falhou. A família pediu para escolher as palavras.»','Elisa · “Rosa cut the final request. The network failed when fuel ran out. The family wants to choose the words.”'))
  body+=go('anon',L('Usar o resumo anónimo autorizado','Use the approved anonymous summary'),true)+go('invite',L('Convidar a família a falar','Invite the family to speak'))
 }else{
  body=box(archiveSummary())+box(L('Elisa · «A reunião das antigas barqueiras é em Entreáguas. Guarda esta morada.»','Elisa · “The former boatwomen meet in Entreáguas. Keep this address.”'))
  body+=archiveLines().map(t=>'<p>'+t+'</p>').join('')+btn('book',L('Diário','Journal'),'gold full')
 }
 return panel(L('M31 · Arquivo sonoro','M31 · Sound archive'),body+row(closeCard()))
}
let archiveReading=false
function stopArchive(){
 if(archiveReading){window.speechSynthesis.cancel();archiveReading=false}
}
function archiveAction(a){
 const g=game
 if(mode!=='mpArchive'||nearest()!==2||g.reports!==22)return
 stopArchive()
 if(!g.reel){
  if(/^proof[012]$/.test(a)){
   const i=Number(a.slice(-1));g.archive|=1<<i;if(i===1)sampleTape(1)
  }else if(g.archive===7&&a==='all')return note(L('A lista regista uma espera sem chegada.','The log records a wait without an arrival.'))
  else if(g.archive===7&&a==='bank')g.reel=1
  else return
 }else if(g.reel<4){
  if(a==='pause')return keep()
  if(a==='listen'&&sound&&window.speechSynthesis&&window.SpeechSynthesisUtterance){
   const line=new window.SpeechSynthesisUtterance(archiveLines()[g.reel-1])
   line.lang=en?'en-GB':'pt-PT';line.rate=.93
   const voice=window.speechSynthesis.getVoices().find(v=>v.localService&&v.lang.startsWith(en?'en':'pt'))
   if(!voice)return note(L('A leitura requer uma voz local neste idioma.','Narration requires a local voice in this language.'))
   line.voice=voice;archiveReading=true;line.onend=()=>archiveReading=false;window.speechSynthesis.speak(line);return
  }
  if(a!=='next')return
  g.reel++
 }else if(a==='anon'||a==='invite'){
  g.voiceChoice=a==='anon'?1:2;g.archive=15;g.reports=23;chime(true)
 }else return
 return keep('mpArchive')
}
function bancaDish(){
 const m=game.dayMinute<0?317:game.dayMinute
 return m<660?L('Pão com badjia','Bread and bean fritters'):m<1020?L('Matapa com xima','Matapa with xima'):L('Milho assado','Roasted maize')
}
function bancaPage(){
 return panel(L('Banca 14 · Mercado Central','Stall 14 · Central Market'),'<div class="mpTicket"><b>'+bancaDish()+' · 15 MT</b>'+L('O prato muda às 11h e às 17h. Recuperas até 30 pontos de saciedade.','The dish changes at 11:00 and 17:00. Restore up to 30 food points.')+'</div>'+mpButton('eat',L('Comer','Eat'),true)+btn('l-jobs',L('Trabalhos locais','Local jobs'),'full')+row(closeCard()))
}

// M32. The stage counts regional validations. 4 means Bina has received the ticket.
function homeDefaults(){return {leg32:0,calls32:0,bag32:0,express32:false}}
function homeValid(g){
 const {leg32:k,calls32:c,bag32:b,express32:e}=g
 if(!Number.isInteger(k)||k<0||k>4||!Number.isInteger(c)||c<0||c>=7||c>>Math.min(k,3)||![0,1,2,3].includes(b)||typeof e!=='boolean')return false
 if((k>0&&g.reports<23)||(k===4)!==(g.reports>=24))return false
 if(e)return k>=3&&b===3&&!c
 return k<2?b===0:c&2?b===3:b===1||b===2&&g.rattle
}
const homeAreas=[23,16,4,2]
const homePoint=[5,4,3,2]
function homeGoal(g){
 const k=g.leg32
 return [32,homeAreas[k],homePoint[k],[
  L('Usa o bilhete antigo no terminal de Maputo.','Use the old ticket at the Maputo terminal.'),
  L('Recupera a mala na mesa de reserva da Beira.','Find the case at the Beira backup desk.'),
  L('Valida o Norte na rádio de Nampula.','Check in at the Nampula radio station.'),
  L('Leva o bilhete à Bina no centro comunitário.','Take the ticket to Bina at the community centre.')
 ][k]]
}
function homeSummary(){
 const g=game
 const how=g.express32?L('Voltei de expresso.','I took the express.'):g.calls32?L('Partilhei o regresso com a Bina.','Bina helped with my return.'):L('Fiz todas as etapas.','I completed every leg.')
 return how+' '+[ '',L('O talão identificou a mala.','The receipt identified the case.'),L('Reconheci o chocalho.','I recognised the shaker.'),L('A Bina recuperou a mala.','Bina recovered the case.')][g.bag32]+' '+L('Três cadeiras esperam pela assembleia.','Three chairs await the assembly.')
}
function homeTicket(){
 const g=game,k=g.leg32
 const names=[L('Sul','South'),L('Centro','Centre'),L('Norte','North'),L('Casa','Home')]
 const path='M34 139 L101 90 L156 23 L330 64'
 const line='<svg viewBox="0 0 370 165" width="100%" role="img" aria-label="Maputo · Beira · Nampula · Entreáguas"><path d="'+path+'" stroke="#77bab0" fill="none" stroke-width="4" stroke-dasharray="5 5"/>'+
 [[34,139,52,144],[101,90,118,95],[156,23,175,28],[330,64,278,102]].map(([x,y,u,v],i)=>'<circle cx="'+x+'" cy="'+y+'" r="11" fill="'+(k>i?'#72d7b0':k===i?'#ffc04c':'#fcf0cc')+'"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="#063b3c" font-size="14">'+(k>i?'✓':i+1)+'</text><text x="'+u+'" y="'+v+'" fill="#fff1cb" font-size="14">'+region(homeAreas[i])+'</text>').join('')+'</svg>'
 return '<div style="background:#083e46;border:1px solid #6da69d;padding:.3em">'+line+'</div><div class="mpTicket">'+names.slice(0,3).map((s,i)=>s+' '+(k>i?(g.calls32&(1<<i)?'☎':'✓'):'○')).join('　 ')+'</div>'
}
const hb=(a,s,main=false)=>btn('home32-'+a,s,main?'gold full':'full')
const homeLink=()=>game.reports===23?hb('open',L('M32 · Bilhete de regresso','M32 · Return ticket'),true):game.reports>=24?hb('open',L('M32 · Rever bilhete','M32 · Review ticket')):''
function homePage(next){
 if(next!=='home32'||game.reports<23)return ''
 const g=game,k=g.leg32,here=g.area===homeAreas[k]&&nearest()===homePoint[k]
 let body=homeTicket()
 if(k===4)body+='<p>'+homeSummary()+'</p>'+btn('book',L('Diário','Journal'),'full')
 else{
  if(k&&g.calls32&(1<<(k-1)))body+='<p>☎ '+[
   L('Bina · «Maputo confirmou o bilhete. Leva o talão para a Beira.»','Bina · “Maputo confirmed the ticket. Take the receipt to Beira.”'),
   L('Bina · «A mala foi no outro carro. Já a tenho comigo.»','Bina · “The case went in the other car. I have it now.”'),
   L('Bina · «A rádio confirmou a gravação. Encontra-me no centro comunitário.»','Bina · “The radio confirmed the recording. Meet me at the community centre.”')
  ][k-1]+'</p>'
  if(here&&k===0)body+='<p>'+L('Bina · «O bilhete que encontraste na mala paga o regresso. O teu arquivo já prova a passagem pelas três regiões.»','Bina · “The ticket in the case pays for your return. Your records already prove you visited all three regions.”')+'</p>'+hb('express',L('Expresso · Bina trata da mala','Express · Bina handles the case'),true)+hb('stamp',L('Por etapas · Validar o Sul','By stages · Validate the South'))
  else if(here&&k===1){
   body+='<p>'+L('A mala seguiu noutro carro. O teu talão diz B · 17. Confere a etiqueta antes de a levar.','The case left in another car. Your receipt reads B · 17. Check the tag before collecting it.')+'</p>'
   if(g.rattle)body+=hb('sound',L('S02 · Reconhecer o chocalho','S02 · Recognise the shaker'))
   body+=row(btn('home32-wrong','B · 71'),btn('home32-slip','B · 17'))
  }else if(here&&k===2)body+='<p>'+L('Na rádio ainda tens as duas pistas da M08. A campainha foi gravada aqui. O Norte reconhece a tua passagem.','The radio kept both tracks from M08. The bell was recorded here. Your visit is confirmed.')+'</p>'+hb('stamp',L('Validar o Norte','Validate the North'),true)
  else if(here&&k===3)body+='<p>'+L('Bina · «Uma cadeira para a Rosa. Outra para a família. A terceira é tua.»','Bina · “One chair for Rosa. One for the family. The third is yours.”')+'</p><p>'+(g.voiceChoice===1?L('O resumo fica sem nomes, como a família pediu.','The summary stays anonymous as requested.'):L('A família recebeu o convite para falar.','The family received the invitation to speak.'))+'</p>'+hb('finish',L('Entregar o bilhete à Bina','Give Bina the ticket'),true)
  else body+='<p>'+homeGoal(g)[3]+'</p>'+(g.area!==homeAreas[k]?hb('go',L('Viajar para ','Travel to ')+region(homeAreas[k]),true):hb('way',L('Marcar no mapa','Mark on map'),true))
  if(k<3&&[0,1,2,4].includes(g.calls32))body+=hb('call',L('Delegar à Bina','Ask Bina to handle this leg')+' · '+(g.calls32?1:2))
 }
 return panel('M32 · '+L('O regresso pelo avesso','The journey back'),body+row(closeCard()))
}
function returnAction32(a){
 const g=game,k=g.leg32
 if(a==='open'&&g.reports>=23)return show('home32')
 if(mode!=='home32'||g.reports!==23)return
 const here=g.area===homeAreas[k]&&nearest()===homePoint[k]
 if(a==='way'&&g.area===homeAreas[k]){waypoint=homePoint[k];return show('play')}
 if(a==='go'&&g.area!==homeAreas[k])return travel(homeAreas[k])
 if(a==='call'&&k<3&&[0,1,2,4].includes(g.calls32)){
  g.calls32|=1<<k;if(k===1)g.bag32=3
 }else if(!here)return
 else if(k===0&&a==='express'){
  g.express32=true;g.leg32=3;g.bag32=3
  travel(2);return keep('home32')
 }else if(k===1&&a==='wrong')return note(L('Confere os dois algarismos.','Check both digits.'))
 else if(k===1&&a==='sound'&&g.rattle){sampleTape(2);g.bag32=2}
 else if(k===1&&a==='slip')g.bag32=1
 else if(k===3&&a==='finish')g.reports=24
 else if(a!=='stamp'||(k!==0&&k!==2))return
 g.leg32++;chime(true);return keep('home32')
}
// Built once alongside the original village. The three seats appear on the return.
const assemblySeats=group()
for(let j=0;j<3;j++){
 const x=54.04+j*1.06,z=2.53+(j===1?-.16:0),c=[0x208477,0xba4732,0xe79d32][j]
 for(let a of [-1,1])for(let t of [-1,1])b(x+a*.35,t<0?.62:.26,z+t*.31,.09,t<0?1.24:.52,.09,wood)
 b(x,.55,z,.88,.15,.83,c)
 for(let i=0;i<3;i++)b(x,.81+i*.19,z-.34,.82,.13,.12,c)
 for(let i=-2;i<=2;i++)b(x+i*.145,1.01,z-.265,.085,.09,.035,0xffe4ad,0,.785)
}
flush(assemblySeats);assemblySeats.visible=false

// M33. The speaking order is a prefix of a permutation of the three seats.
function hall33Defaults(){return {order33:'',voices33:'000',heard33:0}}
function hall33Valid(g){
 const {order33:o,voices33:v,heard33:h}=g
 return typeof o==='string'&&/^[123]{0,3}$/.test(o)&&new Set(o).size===o.length&&
 typeof v==='string'&&/^[012]{3}$/.test(v)&&!/0[12]/.test(v)&&Number.isInteger(h)&&h>=0&&h<=3&&
 (!h||o.length===3&&!v.includes('0'))&&(g.reports>=24||(!o&&v==='000'))&&
 (g.reports>=25)===(h===3)
}
function hall33Name(i){
 return ['',L('Rosa · fundadores','Rosa · founders'),game.voiceChoice===1?L('Resumo anónimo','Anonymous account'):L('Família da margem','Riverside family'),L('Tu · passageiros','You · passengers')][i]
}
function hall33Line(i){
 return ['',L('Rosa — «Deram-nos uma lista de quem partiu. Nunca pedimos a de quem ficou no cais.»','Rosa — “They gave us a list of those who left. We never asked who stayed on the quay.”'),
 game.voiceChoice===1?L('Bina lê sem nomes — «Quando a vaga chegou à nossa margem, a canoa já tinha saído.»','Bina reads without names — “By the time word reached our bank, the canoe had left.”'):L('Família — «Eu estava lá. Vi o lugar vazio pela janela e o barco levou-o para o outro lado.»','Family — “I was there. I saw the empty seat through the window and watched it cross the river.”'),
 L('Tu — «O talão viajou comigo. Uma desistência também devia poder viajar.»','You — “My ticket travelled with me. A cancellation should be able to travel too.”')][i]
}
function hall33Summary(){
 return L('Abriu a sessão · ','First to speak · ')+hall33Name(game.order33[0])+'. '+[
 '',L('Rosa pediu uma segunda lista para o cais.','Rosa requested a second list for the quay.'),L('A margem pediu que se avise antes de soltar a canoa.','The riverbank asked for notice before the canoe leaves.'),L('Propus que a rádio anuncie as vagas.','I proposed broadcasting vacancies.')][game.order33[0]]+' '+L('A fita tem sete minutos de silêncio.','The tape has seven minutes of silence.')
}
const hall33Button=(a,t,gold=false)=>btn('hall33-'+a,t,gold?'gold full':'full')
function hall33Link(){return game.reports>=24?hall33Button('open',game.reports===24?L('M33 · Preparar a assembleia','M33 · Set up the meeting'):L('M33 · Ler a acta','M33 · Read minutes'),game.reports===24):''}
function hall33Here(){return game.area===2&&nearest()===2}
function hall33Page(next){
 if(next!=='hall33'||game.reports<24)return ''
 const {order33:o,voices33:v,heard33:h}=game,done=h===3
 let body='<div style="display:flex;gap:6px;text-align:center;margin:.5em 0">'+[0,1,2].map(j=>{
  const n=o[j],color=['','#69d3bc','#ff9076','#ffd057'][n]||'#a9bdba'
  return '<div style="flex:1;background:#103e42;border-radius:8px;padding:6px;color:'+color+'"><svg width="42" height="44" viewBox="0 0 48 48" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="4" d="M10 44V6H38V44M6 30H42M10 15H38M10 23H38"/></svg><br><b>'+(j<h?'✓ ':j+1+' ')+(n?hall33Name(n):'—')+'</b></div>'
 }).join('')+'</div>'
 if(!h&&o.length<3){
  body+='<p>'+L('Bina — «Sem palco. Quem sentas primeiro? A ordem das cadeiras é a ordem da palavra. A primeira proposta abre a acta.»','Bina — “No stage. Who sits first? We speak in seating order. The first proposal opens the minutes.”')+'</p>'
  for(let n of '123')if(!o.includes(n))body+=hall33Button('seat'+n,hall33Name(n))
 }else{
  const lines=[L('Maputo · «O pedido entrou depois de fecharem a pauta.»','Maputo · “The request came after the list closed.”'),L('Beira · «Havia uma vaga na segunda via.»','Beira · “The duplicate showed a vacancy.”'),L('Nampula · «A campainha toca duas vezes. Ouçam o intervalo.»','Nampula · “The bell rings twice. Listen to the gap.”')]
  for(let j=0;j<3;j++){
   if(v[j]==='0'){
    body+='<p>'+[L('Sul','South'),L('Centro','Centre'),L('Norte','North')][j]+'</p>'+row(hall33Button('call'+j,L('Telefonar','Call')),hall33Button('file'+j,L('Ler arquivo','Read file')))
    break
   }
   body+='<p class="mini">'+(v[j]==='1'?'☎ ':'▤ ')+lines[j]+'</p>'
  }
  if(!v.includes('0')){
   if(game.rattle)body+='<p>'+L('O músico da S02 propõe um toque de chocalho por vaga.','The S02 musician suggests a shaker beat for each vacancy.')+'</p>'
   if(game.beds===2)body+='<p>'+L('A hospedaria oferece a lista de quem espera até amanhã.','The inn offers a list of people waiting overnight.')+'</p>'
   if(done)body+='<p><b>'+hall33Summary()+'</b></p>'
   for(let j=0;j<h;j++)body+='<p>'+hall33Line(o[j])+'</p>'
   if(done)body+='<p>'+L('Ernesto · Cuamba — «Sete minutos? É o intervalo que o relógio da plataforma ainda marca. Liga-me amanhã.»','Ernesto · Cuamba — “Seven minutes? The platform clock still marks that gap. Call me tomorrow.”')+'</p>'
   else body+=hall33Here()?hall33Button('listen',L('Dar a palavra · ','Give the floor to · ')+hall33Name(o[h]),true):'<p>'+L('Usa E junto da Bina no centro comunitário de Entreáguas.','Use E near Bina at the Entreáguas community centre.')+'</p>'
  }
 }
 if(o&&!h)body+=hall33Button('undo',L('Retirar a última cadeira','Undo last seat'))
 return panel('M33 · '+L('A assembleia sem palco','A meeting without a stage'),body+row(closeCard()))
}
function hall33Action(a){
 const g=game
 if(a==='open'&&g.reports>=24)return show('hall33')
 if(mode!=='hall33'||g.reports!==24)return
 const o=g.order33,v=g.voices33,j=v.indexOf('0')
 if(!g.heard33&&a==='undo'&&o)g.order33=o.slice(0,-1)
 else if(o.length<3&&/^seat[123]$/.test(a)&&!o.includes(a[4]))g.order33+=a[4]
 else if(o.length===3&&j>=0&&(a==='call'+j||a==='file'+j))g.voices33=v.replace('0',a[0]==='c'?'1':'2')
 else if(o.length===3&&j<0&&a==='listen'&&hall33Here()){
  if(++g.heard33===3){g.reports=25;chime(true)}
 }else return
 keep('hall33')
}


// M34. Only confirmed evidence is saved. The player can retry each comparison.
function radio34Defaults(){return {phase34:0,source34:0}}
function radio34Valid(g){
 const {phase34:p,source34:s}=g
 return Number.isInteger(p)&&p>=0&&p<=4&&[0,1,2].includes(s)&&
 (g.reports>=25||p===0)&&(p>=3)===!!s&&(p===4)===(g.reports>=26)
}
function radio34Summary(){
 return (game.source34===1?L('Ernesto confirmou pela rádio.','Ernesto confirmed by radio.'):L('Consultei o depoimento autorizado de Ernesto.','I checked Ernesto’s authorised statement.'))+' '+L('Às 05h21 havia uma vaga. Rosa deu a ordem de seguir sem voltar. Amina pediu para falar a sós no cais da Ilha.','There was a vacancy at 05:21. Rosa gave the order to continue without turning back. Amina asked to meet privately on the island pier.')
}
function radio34Goal(g){
 return [34,2,2,[
 L('Usa E no centro comunitário ou abre a rádio em J.','Use E in the community centre or open the radio in J.'),
 L('Localiza a chamada entre os dois toques.','Locate the call between the bells.'),
 L('Pede o depoimento a Ernesto ou consulta o arquivo.','Ask Ernesto for a statement or check the archive.'),
 L('Compara a rubrica da ordem com o livro de turnos.','Compare the initials with the duty log.')
 ][g.phase34]]
}
const r34btn=(a,s,main=false)=>btn('radio34-'+a,s,main?'gold full':'full')
function radio34Link(){return game.reports>=25?r34btn('open',game.reports===25?L('M34 · Rádio de Cuamba','M34 · Cuamba radio'):L('M34 · Rever o livro','M34 · Review the log'),game.reports===25):''}
function radio34Dial(x,t,label){
 const hand=(a,h,w)=>'<path d="M0 0V-'+h+'" stroke="#073e40" stroke-linecap="round" stroke-width="'+w+'" transform="rotate('+a+')"/>'
 return '<g transform="translate('+x+' 56)"><circle r="45" fill="#ffe9be" stroke="#e9ad4e" stroke-width="3"/>'+
 Array.from({length:60},(_,i)=>'<path d="M0 -42V-'+(i%5?40:36)+'" stroke="#17605b" stroke-width="'+(i%5?1:2)+'" transform="rotate('+6*i+')"/>').join('')+
 (t?hand(150+t/2,22,5)+hand(t*6,33,3)+'<circle r="4" fill="#ce4e32"/>':'<text y="10" font-size="30" fill="#073e40">?</text>')+
 '<text y="64" fill="#ffce73" font-size="17">'+(t?'05:'+t:'––:––')+'</text><text y="82" fill="#f5ffec" font-size="13">'+label+'</text></g>'
}
function radio34Page(next){
 if(next!=='radio34'||game.reports<25)return ''
 const p=game.phase34
 let body='<svg viewBox="0 0 320 150" style="width:100%;background:#063639;border-radius:12px" text-anchor="middle" role="img" aria-label="'+L('Rua 05h24 · Plataforma ','Street 05:24 · Platform ')+(p?'05:17':'?')+'">'+radio34Dial(80,24,L('Rua','Street'))+radio34Dial(240,p?17:0,L('Plataforma','Platform'))+'</svg>'
 if(p===0){
  body+='<p>'+L('Bina — «Ao primeiro toque, o relógio da rua marcava 05h24. No teu caderno de Cuamba diz que anda sete minutos adiantado. Que horas eram na plataforma?»','Bina — “At the first bell, the street clock read 05:24. Your notes from Cuamba say it runs seven minutes fast. What time was it on the platform?”')+'</p>'
  for(const n of [10,17,31])body+=r34btn('sync'+n,'05:'+n)
 }else{
  body+='<div style="background:#082f36;padding:10px;border-radius:8px"><div style="display:flex;justify-content:space-between;color:#ffd37b"><b>05:17</b><b>'+(p>=2?'05:21':'?')+'</b><b>05:24</b></div><div style="display:flex;align-items:center;height:30px;justify-content:space-between">'+Array.from({length:43},(_,i)=>'<i style="width:1.6%;height:'+(i===0||i===42?28:p>=2&&Math.abs(i-24)<4?23-Math.abs(i-24)*5:3+i%4)+'px;background:'+(i===0||i===42?'#ffd37b':'#81dbbb')+'"></i>').join('')+'</div></div>'
  if(p<4)body+=r34btn('replay',L('♫ Repetir os toques · 7 s','♫ Replay bells · 7 s'))
  if(p===1){
   body+='<p>'+L('Sete minutos em sete segundos. A folha da rádio diz «vaga comunicada quatro minutos depois do primeiro toque». Escolhe a hora da plataforma.','Seven minutes in seven seconds. The radio sheet says “vacancy reported four minutes after the first bell”. Choose the platform time.')+'</p>'
   for(const n of [13,21,28])body+=r34btn('call'+n,'05:'+n)
  }else if(p===2){
   body+='<p>'+L('05h21 · «Uma desistência. Ainda podem voltar?» A linha ficou aberta até ao segundo toque. Ninguém respondeu.','05:21 · “One cancellation. Can you still turn back?” The line stayed open until the second bell. Nobody replied.')+'</p>'+r34btn('live',L('Chamar Ernesto','Call Ernesto'),true)+r34btn('archive',L('Abrir depoimento autorizado','Open authorised statement'))
  }else if(p===3){
   body+='<p>'+ (game.source34===1?L('Ernesto, em directo — «Eu recebi a vaga. Vê quem assinou a ordem, na linha de baixo.»','Ernesto, live — “I took the message. Check who signed the order on the next line.”'):L('Arquivo de Ernesto — «A primeira linha regista a recepção. A segunda autoriza a partida.»','Ernesto’s archive — “The first line records receipt. The second authorises departure.”'))+'</p><div style="padding:12px;background:#ffecc4;color:#133b39;border-radius:6px">'+L('05h21 · Recebido — E.<br>05h24 · Seguir sem voltar — R.<br><b>Turno · E. Ernesto / R. Rosa / A. Amina</b>','05:21 · Received — E.<br>05:24 · Continue without returning — R.<br><b>Shift · E. Ernesto / R. Rosa / A. Amina</b>')+'</div><p>'+L('Quem autorizou a partida?','Who authorised departure?')+'</p>'
   for(const name of ['Ernesto','Amina','Rosa'])body+=r34btn(name,name)
  }else body+='<p>'+radio34Summary()+'</p><p>'+L('Amina — «Vem sem a rádio. Quero contar-te o que vi do barco.»','Amina — “Come without the radio. I want to tell you what I saw from the boat.”')+'</p>'
 }
 return panel('M34 · '+L('Sete minutos emprestados','Seven borrowed minutes'),body+row(closeCard()))
}
let radio34Last=-Infinity
function radio34Action(a){
 const g=game,p=g.phase34
 if(a==='open'&&g.reports>=25)return show('radio34')
 if(mode!=='radio34'||g.reports!==25)return
 if(a==='replay'&&p>0){
  if(sound&&ctx&&effects&&Date.now()-radio34Last>=7000){
   radio34Last=Date.now()
   for(const t of [0,7]){tone(784,.65,.18,t);tone(1174,.4,.08,t)}
   tone(440,.24,.11,4)
  }
  return note(L('Toques aos 0 e 7 segundos. Sinal aos 4.','Bells at 0 and 7 seconds. Signal at 4.'))
 }
 if(p===0&&a!=='sync17')return note(L('Recua sete minutos a partir das 05h24.','Subtract seven minutes from 05:24.'))
 if(p===1&&a!=='call21')return note(L('Soma quatro minutos às 05h17.','Add four minutes to 05:17.'))
 if(p===2){
  if(a!=='live'&&a!=='archive')return
  g.source34=a==='live'?1:2
 }
 if(p===3){
  if(a!=='Rosa')return note(L('Lê a rubrica da segunda linha.','Read the initials on the second line.'))
  g.reports=26;chime(true)
 }
 g.phase34++
 keep('radio34')
}

// The original stays with Amina. Save the consultation and the player's reply.
function pier35Defaults(){return {log35:0,telling35:0,stance35:0}}
function pier35Valid(g){
 const {log35:l,telling35:t,stance35:s}=g
 return [0,1,2,3].includes(l)&&[0,1,2].includes(t)&&[0,1,2,3].includes(s)&&
 (!l||g.reports>=26)&&(!t||l===3)&&(!s||!!t)&&(g.reports>=27)===!!s
}
function pier35Goal(g){
 const k=g.log35
 return [35,0,k===1?2:0,[
  L('Encontra a Amina no cais da Ilha de Moçambique.','Meet Amina on the Island of Mozambique pier.'),
  L('Procura o registo das 05h24 na oficina da Ilha.','Find the 05:24 log at the island workshop.'),
  L('Leva o registo à Amina no cais.','Return the log to Amina on the pier.'),
  g.telling35?L('Responde à Amina em privado.','Answer Amina in private.'):L('Combina com a Amina como recolher o depoimento.','Decide with Amina how to take her statement.')
 ][k]]
}
function pier35Summary(){
 const g=game
 return (g.telling35===1?L('Lemos o depoimento em conjunto.','We read the statement together.'):L('Amina gravou o relato a sós.','Amina recorded her account alone.'))+' '+[
 '',L('Defendi a decisão de proteger a ligação.','I defended protecting the connection.'),L('Critiquei a partida sem resposta.','I challenged leaving without a reply.'),L('Ouvi sem tomar posição.','I listened without taking sides.')][g.stance35]+' '+L('Amina aceitou que as famílias possam recorrer. Safina espera no pomar.','Amina agreed that families should have a right of appeal. Safina is waiting in the orchard.')
}
const p35btn=(a,t,gold=false)=>btn('pier35-'+a,t,gold?'gold full':'full')
function pier35Link(){return game.reports>=26?p35btn('open',game.reports===26?L('M35 · O preço da verdade','M35 · The price of truth'):L('M35 · Rever a conversa','M35 · Review conversation'),game.reports===26):''}
function pier35Here(){return game.area===0&&nearest()===(game.log35===1?2:0)}
function pier35Slip(){
 return '<div style="background:#fff1cc;color:#123f40;padding:12px;border-radius:8px"><b>'+L('ILHA DE MOÇAMBIQUE · REGISTO 17','ISLAND OF MOZAMBIQUE · LOG 17')+'</b><svg viewBox="0 0 320 95" style="display:block;width:100%" aria-hidden="true"><path d="M9 45Q40 5 148 9L299 12Q317 46 299 80L148 83Q40 86 9 45Z" fill="#186d71" stroke="#0a454a" stroke-width="4"/>'+Array.from({length:10},(_,i)=>'<rect x="'+(70+(i%5)*45)+'" y="'+(i<5?20:51)+'" width="26" height="21" rx="4" fill="'+(i===9?'none" stroke="#ffd165" stroke-width="3" stroke-dasharray="4 2':'#ffe0a0')+'"/>').join('')+'<path d="M20 90Q40 82 60 90T100 90T140 90T180 90T220 90T260 90T300 90" stroke="#166775" fill="none"/></svg>'+L('05h21 · Uma desistência<br>05h24 · Saída com um lugar livre<br>Ordem de partida · R.','05:21 · One cancellation<br>05:24 · Departed with one empty seat<br>Departure authorised by R.')+'</div>'
}
function pier35Page(next){
 if(next!=='pier35'||game.reports<26)return ''
 const g=game,k=g.log35
 let b=''
 if(g.stance35){
  b='<p>'+[ '',L('Amina — «Também pensei nos que iam perder a ligação. Mas quem ficou no cais merecia uma resposta.»','Amina — “I thought about the people who would miss their connection too. But the people on the pier deserved an answer.”'),L('Amina — «Tens razão em perguntar por que não voltei. A mão no leme era minha.»','Amina — “You are right to ask why I did not turn back. My hand was on the tiller.”'),L('Amina dobra a folha. «Obrigada por me deixares acabar. Fui eu que afastei o barco do cais.»','Amina folds the page. “Thank you for letting me finish. I was the one who pushed the boat away.”')][g.stance35]+'</p><p>'+L('«Da próxima vez, quero que a família possa contestar a decisão antes da partida. A Safina recebe cartas há doze anos. Vai à Baía do Pomar. Ela aceitou falar.»','“Next time the family must be able to challenge the decision before we leave. Safina has received letters for twelve years. Go to Orchard Bay. She is ready to talk.”')+'</p><p class="mini">'+pier35Summary()+'</p>'
 }else if(!pier35Here()){
  b='<p>'+pier35Goal(g)[3]+'</p>'+(k===2?pier35Slip():'')+p35btn(g.area===0?'mark':'go',g.area===0?L('Marcar no mapa','Mark on map'):L('Viajar para a Ilha','Travel to the island'),true)
 }else if(k===0){
  b='<p>'+ (g.source34===1?L('Amina — «O Ernesto contou-te o que chegou pela rádio. Eu vi o que aconteceu no barco.»','Amina — “Ernesto told you what came over the radio. I saw what happened on the boat.”'):L('Amina — «Já leste o depoimento do Ernesto. Falta a folha que ficou em terra.»','Amina — “You read Ernesto’s account. One page stayed ashore.”'))+'</p><p>'+L('«Na oficina guardam os registos pela hora de saída. Traz o da segunda campainha. Depois falamos aqui, sem a rádio.»','“The workshop keeps records by departure time. Bring the one from the second bell. We will talk here, off air.”')+'</p>'+p35btn('start',L('Ir buscar o registo','Look for the log'),true)
 }else if(k===1){
  b='<p>'+L('Oficina · Qual é a folha da última saída?','Workshop · Which page records the last departure?')+'</p><div class="mpTicket">'+L('Cuamba · 05h17 + 7 minutos','Cuamba · 05:17 + 7 minutes')+'</div>'
  for(const n of [17,21,24])b+=p35btn('sheet'+n,'05:'+n)
 }else if(k===2)b=pier35Slip()+p35btn('return',L('Devolver o original à Amina','Return the original to Amina'),true)
 else if(!g.telling35)b='<p>'+L('Amina segura o registo com as duas mãos. «Há coisas que consigo escrever e que me custa dizer em voz alta.»','Amina holds the log with both hands. “There are things I can write that are hard to say out loud.”')+'</p><p>'+ (g.voiceChoice===1?L('Manténs o anonimato pedido pela família.','The family remains anonymous as requested.'):L('O convite à família mantém-se. Esta conversa fica entre vocês.','The family is still invited. This conversation stays private.'))+'</p>'+p35btn('read',L('Ler com a Amina','Read together'))+p35btn('record',L('Dar-lhe espaço para gravar','Let her record alone'))
 else b='<p class="mini">'+(g.telling35===1?L('No cais · Leitura a duas vozes','Pier · Reading together'):L('Gravação da Amina · Transcrição privada','Amina’s recording · Private transcript'))+'</p><p>'+L('«Eu conduzia o último barco. A Rosa disse que, se voltássemos por uma família, todos perderiam a ligação. Obedeci. Até hoje, quando amarro o barco, vejo aquele banco vazio.»','“I steered the last boat. Rosa said that if we turned back for one family, everyone would miss the connection. I obeyed. To this day, whenever I tie up the boat, I see that empty seat.”')+'</p>'+p35btn('defend',L('«Também tinhas de pensar nos outros.»','“You had to think of the others too.”'))+p35btn('question',L('«Deviam ter voltado.»','“You should have turned back.”'))+p35btn('listen',L('Ficar a ouvir em silêncio','Listen in silence'))
 return panel('M35 · '+L('O preço da verdade','The price of truth'),b+row(closeCard()))
}
function pier35Action(a){
 const g=game,k=g.log35
 if(a==='open'&&g.reports>=26)return show('pier35')
 if(g.reports!==26||mode!=='pier35')return
 if(a==='go'&&g.area!==0)return travel(0)
 if(a==='mark'&&g.area===0){waypoint=pier35Goal(g)[2];return show('play')}
 if(!pier35Here())return
 if(k===0&&a==='start'){g.log35=1;return keep()}
 if(k===1){
  if(a!=='sheet24')return note(L('Procura a partida, sete minutos depois das 05h17.','Look for departure, seven minutes after 05:17.'))
  g.log35=2;return keep('pier35')
 }
 if(k===2&&a==='return')g.log35=3
 else if(k===3&&!g.telling35&&['read','record'].includes(a))g.telling35=a==='read'?1:2
 else if(k===3&&g.telling35&&['defend','question','listen'].includes(a)){
  g.stance35=['','defend','question','listen'].indexOf(a);g.reports=27;chime(true)
 }else return
 keep('pier35')
}

// M36. Each accepted envelope advances one step. No family is identified publicly.
function mail36Defaults(){return {sorted36:0,family36:0,page36:0,aid36:0}}
function mail36Valid(g){
 const {sorted36:n,family36:f,page36:p,aid36:a}=g
 return [0,1,2,3,4].includes(n)&&[0,1,2].includes(f)&&[0,1,2].includes(p)&&[0,1,2,3].includes(a)&&
 (!n||g.reports>=27)&&(!f||n===4)&&(!p||!!f)&&(!a||!!p)&&(g.reports>=28)===!!a
}
const mail36Family=()=>game.family36===1?L('a família do cais','the pier family'):L('a família da lagoa','the lagoon family')
function mail36Result(){
 return ['',L('A passagem ficou reservada. A bandeira azul assinala o embarque.','A ticket was reserved. The blue flag marks boarding.'),L('Há um banco coberto para quem espera.','A shaded bench now shelters waiting passengers.'),L('O aviso público reconhece a falha sem identificar a família.','A public notice acknowledges the failure without naming the family.')][game.aid36]
}
function mail36Summary(){
 return L('Falei com ','I spoke to ')+mail36Family()+'. '+mail36Result()+' '+L('Na gravação ouvi a campainha rachada da Bina.','I heard Bina’s cracked bell on the recording.')
}
function mail36Goal(g){
 return [36,1,0,g.sorted36<4?L('Separa as cartas com a Safina no pomar.','Sort the letters with Safina in the orchard.'):!g.family36?L('Escolhe a família a quem vais ligar.','Choose a family to call.'):!g.page36?L('Lê a carta manchada ou a cópia.','Read the stained letter or its copy.'):L('Combina uma reparação com a família.','Agree on a remedy with the family.')]
}
const m36btn=(a,t,gold=false)=>btn('mail36-'+a,t,gold?'gold full':'full')
function mail36Link(){return game.reports>=27?m36btn('open',game.reports===27?L('M36 · O pomar das cartas','M36 · The orchard of letters'):L('M36 · Rever a carta','M36 · Review the letter'),game.reports===27):''}
function mail36Here(){return game.area===1&&nearest()===0}
function mail36Page(next){
 if(next==='letter36'&&game.aid36)return panel(L('Primeira folha','First sheet'),mail36Letter()+m36btn('open',L('Voltar','Back')))
 if(next!=='mail36'||game.reports<27)return ''
 const g=game,n=g.sorted36
 const paper=(title,body,tea=false)=>'<div style="background:'+(tea?'radial-gradient(circle at 85% 40%,#bc884f55 15%,#b36c3766 16%,transparent 18%),':'')+'#fff0cf;color:#173f3a;border-radius:7px;border-top:5px dashed #c87b48;padding:15px;margin:10px 0;line-height:1.45"><b>'+title+'</b><br>'+body+'</div>'
 let b=''
 if(g.aid36){
  b='<p>'+mail36Summary()+'</p>'+paper(L('Segunda folha · Hoje','Second sheet · Today'),L('«Ainda guardo o outro lado da fita.» Ao fundo, um toque duplo, o segundo rouco. Safina aponta para Entreáguas. «Essa campainha fica mesmo ao lado da rádio.»','“I still have the other side of the tape.” Two bells sound, the second hoarse. Safina points to Entreáguas. “That bell is right beside the radio.”'))+m36btn('bell',L('♫ Ouvir a campainha','♫ Play the bell'))+m36btn('review',L('Reler a primeira folha','Reread the first sheet'))
 }else if(!mail36Here()){
  b='<p>'+mail36Goal(g)[3]+'</p>'+m36btn(g.area===1?'mark':'go',g.area===1?L('Marcar o pomar','Mark the orchard'):L('Viajar para a Baía do Pomar','Travel to Orchard Bay'),true)
 }else if(n<4){
  const letters=[
   L('«Recebemos a segunda via do bilhete. Obrigado por terem escrito de volta.»','“We received the replacement ticket. Thank you for writing back.”'),
   L('«No cais, disseram que ligariam antes da próxima saída. Passaram três marés. Continuamos à espera.»','“At the pier they promised to call before departure. Three tides later, we are still waiting.”'),
   L('«Da lagoa até ao barco são duas horas a pé. Há lugar amanhã?» A folha da resposta está em branco.','“It takes two hours to walk from the lagoon to the boat. Is there room tomorrow?” The reply sheet is blank.'),
   L('«A escola confirmou a chegada dos cadernos.» Em anexo, o recibo assinado.','“The school confirmed delivery of the notebooks.” A signed receipt is attached.')]
  b='<p>'+L('Safina — «Há doze anos que guardo estas cartas. Quais ficaram sem resposta?»','Safina — “I have kept these letters for twelve years. Which ones went unanswered?”')+'</p>'+paper(L('Envelope ','Envelope ')+(n+1)+' / 4',letters[n])+m36btn('answered',L('Respondido','Answered'))+m36btn('waiting',L('Pendente','Pending'))
 }else if(!g.family36){
  b='<p>'+L('Dois pedidos continuam em aberto. Escolhe a primeira chamada. A Safina guarda o outro pedido para acompanhamento.','Two requests are still open. Pick the first call. Safina will keep the other for follow-up.')+'</p>'+m36btn('pier',L('Ligar à família do cais','Call the pier family'))+m36btn('lagoon',L('Ligar à família da lagoa','Call the lagoon family'))
 }else if(!g.page36){
  b=paper(L('A quem encontrar a mala','To whoever finds the suitcase'),L('«Se chegaste até aqui, não deixes que a nossa …» Uma mancha de chá cobre a dobra.','“If you have come this far, do not let our …” A tea stain covers the fold.'),true)+m36btn('original',L('Desdobrar o original','Unfold the original'))+m36btn('copy',L('Pedir a cópia à Safina','Ask Safina for the copy'))
 }else b=mail36Letter()+m36btn('trip',L('Oferecer uma viagem','Offer a trip'))+m36btn('bench',L('Construir um lugar de espera','Build a sheltered seat'))+m36btn('notice',L('Obter uma declaração pública','Obtain a public statement'))
 return panel('M36 · '+L('O pomar das cartas','The orchard of letters'),b+row(closeCard()))
}
function mail36Letter(){
 return '<p class="mini">'+(game.page36===1?L('Original','Original'):L('Cópia de Safina','Safina’s copy'))+'</p><p>'+L('«Se chegaste até aqui, não deixes que a nossa carta seja apenas mais um papel na mala.»','“If you have come this far, do not let our letter become just another sheet in the suitcase.”')+'</p><p>'+ (game.family36===1?L('Do cais — «O meu filho ainda pergunta por que o barco não voltou.»','From the pier — “My son still asks why the boat never came back.”'):L('Da lagoa — «A minha mãe faz o caminho todo sem saber se vai embarcar.»','From the lagoon — “My mother walks all that way without knowing if she can board.”'))+'</p>'
}
function mail36Action(a){
 const g=game,n=g.sorted36
 if(a==='open'&&g.reports>=27)return show('mail36')
 if(mode!=='mail36')return
 if(g.aid36){
  if(a==='bell'){tone(740,.6,.14);tone(530,.33,.11,.45);tone(547,.25,.08,.47)}
  if(a==='review')return show('letter36')
  return
 }
 if(g.reports!==27)return
 if(a==='go'&&g.area!==1)return travel(1)
 if(a==='mark'&&g.area===1){waypoint=0;return show('play')}
 if(!mail36Here())return
 if(n<4){
  if(a!==((n===0||n===3)?'answered':'waiting'))return note(L('Procura uma confirmação de resposta.','Look for confirmation of a reply.'))
  g.sorted36++
 }else if(!g.family36&&['pier','lagoon'].includes(a))g.family36=a==='pier'?1:2
 else if(g.family36&&!g.page36&&['original','copy'].includes(a))g.page36=a==='original'?1:2
 else if(g.page36&&['trip','bench','notice'].includes(a)){
  g.aid36=['','trip','bench','notice'].indexOf(a);g.reports=28;chime(true)
 }else return
 keep('mail36')
}
// A permanent sign of the agreed remedy beside Safina.
const orchardGifts=[1,2,3].map(k=>{
 const gift=group(),x=-46,z=.3
 if(k===1){
  b(x,1.28,z,.085,2.56,.085,wood)
  b(x+.55,2.12,z,1.1,.62,.06,0x1672af)
  b(x+.55,2.12,z,1.1,.1,.07,0xffe8b6)
 }else if(k===2){
  for(const a of [-1,1]){b(x+a*.84,1.05,z-.3,.11,2.1,.11,wood);b(x+a*.84,.24,z+.2,.1,.48,.1,wood)}
  b(x,.5,z,2,.14,.72,0xc2723c);b(x,.91,z-.3,2,.3,.1,0x0c857a)
  b(x,2.13,z,2.4,.14,1.65,0x19756d,0,0,.12)
 }else{
  for(const a of [-1,1])b(x+a*.55,.87,z,.1,1.74,.1,wood)
  b(x,1.44,z,1.58,1.1,.1,0xa34a30);b(x,1.44,z,1.32,.89,.12,0xffe7ae)
  for(let i=0;i<4;i++)b(x,1.67-i*.15,z,.94-i*.06,.05,.135,0x174943)
 }
 flush(gift);gift.visible=false;return gift
})

// The Baixa is a compressed streetscape, with the station closing the view north.
let mpScene=null
const mpAtStop=()=>game?.area===23&&!riding?(dist(15)<2.3?15:dist(16)<2.3?16:-1):-1
function mpRefresh(){
 if(!mpScene)return
 const s=mpScene
 s.supper.visible=!!(game.errands&mpDinner)
 s.frames.forEach((item,i)=>{
  item.panel.visible=!!(game.errands&mpPhotos)
  item.person.visible=game.frames[i]==='P'
 })
}
function mpBoard(){
 const s=mpScene
 if(!s||mpAtStop()<0)return
 s.to=mpAtStop()===15?16:15;s.elapsed=0
 s.bus.visible=true
 for(const v of traffic)if(v.path.dz)v.model.visible=false
 show('mpBus');mpFrame(0,0)
}
function mpFinishBus(){
 const s=mpScene
 if(!s||!s.bus.visible)return
 const [x,z]=locations()[s.to]
 game.x=x;game.z=z;game.yaw=0
 s.bus.visible=false;hero.root.visible=true
 jump=lift=walkMix=0;lastRadar=-1;save()
}
function mpFrame(dt,t){
 const s=mpScene
 if(!s)return
 if(mode==='play'&&game.errands&mpPhotos){
  const index=Math.floor(game.seconds/4)%3
  s.frames.forEach(({panel},i)=>panel.visible=i===index)
 }
 if(mode!=='mpBus')return
 hero.root.visible=false
 s.elapsed+=dt
 const f=clamp(s.elapsed/6,0,1),p=f*f*(3-2*f),out=s.to===16,dir=out?-1:1
 const z=out?96.4-p*26.6:69.8+p*26.6
 s.bus.position.set(1.1*dir,.07,z);s.bus.rotation.y=out?pi:0
 camera.position.set(dir*1.1,4.51,z-dir*5.16)
 camera.lookAt(0,1.58,z+dir*5.19)
 if(f>=1)show('play')
}
function baixaTown(){
 const mint=0x70baa3,shade=0x145a53,ivy=0x348370,ivory=0xfff4d6,ink=0x173e48,skyBlue=0x256d95
 const orange=0xe48931,brick=0xa7402a,slate=0x54555a,leaf=0x628a32
 const sign=(x,y,z,pt,en,w,c='#154b49')=>nameBoard(x,y,z,pt,en,w,c)
 // Corbelled dome and finial. Arches are open above recessed windows.
 function dome(x,y,z,r,col){
  for(let i=0;i<10;i++){
   const w=r*Math.sqrt(1-(i/10)**2)
   for(let j=0;j<6;j++)b(x,y+r*.096*i,z,w*2,r*.112,w*.52,j%2?col:ivy,j*pi/6)
  }
  for(let i=0;i<12;i++){
   const a=i*pi/6
   for(let j=0;j<7;j++){
    const t=(j+.5)*pi/14,w=r*cos(t)
    b(x+sin(a)*w,y+sin(t)*r,z+cos(a)*w,.062,r*.27,.076,shade,a,0,-t)
   }
  }
  b(x,y+r*1.04,z,r*.4,.18,r*.4,shade);b(x,y+1.25*r,z,.26,r*.39,.26,ivory)
  b(x,y+1.53*r,z,.065,r*.35,.065,gold)
 }
 function arch(x,y,z,r,c){
  for(let k=0;k<13;k++){
   const a=k*pi/12
   b(x+r*cos(a),y+r*sin(a),z,.17,.29*r,.21,c,0,a)
  }
  b(x,y+r,z+.035,.18,.25,.24,ivory)
 }
 function windowBay(x,z,w,y,col){
  b(x,y/2,z,w,y,.15,ink)
  for(let j=0;j<9;j++){
   const t=j/9
   b(x,y+t*w*.48,z,w*Math.sqrt(1-t*t),w*.067,.15,ink)
  }
  for(const k of [-1,0,1])b(x+k*w*.45,y*.52,z+.105,.055,y*1.02,.08,col)
  b(x,y,z+.109,w,.08,.09,col);arch(x,y,z+.16,w*.51,ivory)
 }
 function tree(x,z,h){
  wall(x,z,.43,.45)
  b(x,h*.46,z,.39,h*.95,.37,wood)
  for(let j=0;j<7;j++){
   const a=j*2.4
   b(x+1.04*cos(a),h+.58*sin(a*2),z+1.04*sin(a),2.45,1.32,2.48,[leaf,0x447f49,0x82a541][j%3],a)
  }
 }
 // Pavement, zebras, striped kerbs, cross streets.
 b(0,-.82,76,72,1.6,53,0xe4b787)
 b(0,-.04,82.3,6.05,.098,37.6,slate)
 for(const z of [69,86.2])b(0,-.035,z,30,.104,3.03,slate)
 for(let n=0;n<37;n++){
  const z=n+64
  if(Math.abs(z-69)<1.83||Math.abs(z-86.2)<1.83)continue
  if(n%2)b(0,.023,z,.094,.022,.96,ivory)
  for(let s of [-1,1]){
   b(2.82*s,.023,z,.097,.018,.98,ivory)
   b(3.01*s,.047,z,.21,.17,.99,n%2?ivory:0x3c4444)
  }
 }
 for(let z of [71.8,83.62,95.2])for(let j=-3;j<=3;j++)b(j*.72,.038,z,.39,.019,1.12,ivory)
 for(const s of [-1,1]){
  for(let j=0;j<4;j++){
   const x=s*(18+j*5.1),h=6+rnd()*12
   b(x,h/2,58,4.9,h,8,j%2?0xe69572:0xffcf93)
   for(let k=1;k<h-1;k+=1.38){
    b(x,k,62.05,4.28,.84,.15,ink)
    b(x,k-.4,62.27,4.62,.13,.63,ivory)
    for(const u of [-1,0,1])b(x+u*1.24,k,62.22,.13,1.05,.15,ivory)
   }
  }
  for(const z of [70,77,84,91,98]){
   if(s>0&&z>75)continue
   const h=4.8+rnd()*6,x=s*20
   b(x,h*.5,z,6,h,6.96,z%2?ivory:0xd3985c)
   for(let j=1;j<h-.5;j+=1.32){
    b(x-s*3,j,z,.12,.83,5.95,ink)
    b(x-s*3.32,j-.41,z,.82,.15,6.66,ivory)
   }
  }
 }
 // Central station: arcades, clock, cupola and two belvederes.
 b(0,2.59,58.9,30,5.23,5.93,mint);wall(0,60.6,30,4.67,7)
 for(let j=-6;j<=6;j++){
  const x=j*2.25
  windowBay(x,61.95,1.76,2.23,ivy)
  b(x,4.23,62.02,1.33,.84,.19,shade)
  for(let k=-2;k<=2;k++)b(x+.255*k,4.24,62.14,.06,.89,.12,ivory)
 }
 for(let j=-7;j<7;j++){
  const x=(j+.5)*2.25
  b(x,1.58,62.53,.21,3.21,.23,ivy)
  for(let y of [.25,2.85])b(x,y,62.53,.36,.41,.37,shade)
  b(x,4.3,62.07,.21,1.71,.24,ivory)
 }
 for(let y of [3.48,5.05,5.34])b(0,y,62.1,30.4,.15,y<4?1.97:.66,y===3.48?shade:ivory)
 for(const x of [-11.23,11.23]){
  b(x,5.68,59.88,3.94,1.35,4.82,mint)
  b(x,6.38,59.88,4.17,.25,5.12,ivory)
  for(let j=-1;j<=1;j++)b(x+j*.95,5.79,62.31,.62,.83,.12,shade)
  dome(x,6.51,60,1.59,shade)
 }
 b(0,5.56,59.31,6.63,3.61,5.87,mint)
 for(let k of [-1,1]){
  b(k*3.03,4.15,62.35,.45,7.2,.43,ivory)
  b(k*2.05,5.52,62.34,.91,1.74,.28,shade)
  b(k*2.05,5.52,62.5,.08,1.74,.07,ivory)
  b(k*1.62,7.83,62.48,3.56,.29,.38,ivory,0,-k*.33)
 }
 b(0,7.15,59.25,7.12,.28,6.52,ivory)
 dome(0,7.47,59.28,2.98,0x297462)
 // Wide central arch, radial fanlight and symmetrical gallery rails.
 windowBay(0,62.65,4.35,3.69,shade)
 arch(0,3.69,62.88,2.38,ivory)
 for(let i=-4;i<=4;i++){
  const a=i*pi/10
  b(1.04*sin(a),3.69+1.04*cos(a),62.86,.065,2.12,.08,ivory,0,-a)
 }
 for(const k of [-1,1]){
  b(k*2.39,1.88,62.86,.28,3.76,.32,ivory)
  b(k*2.39,3.6,62.86,.48,.28,.44,ivory)
  b(k*9.17,3.99,62.86,11.68,.1,.12,ivory)
  for(let i=0;i<37;i++)b(k*(3.45+i*.316),3.76,62.84,.07,.42,.1,ivory)
 }
 sign(0,6.67,62.98,'CFM   •   MAPUTO','CFM   •   MAPUTO',4.38)
 // Market, the fictional Horizonte office, a street bakery and food stalls.
 for(let s of [-1,1]){
  const x=9.21*s
  b(x,1.79,79.85,10.34,3.58,4.11,s<0?0xffc870:0x69aab0)
  wall(x,79.86,10.47,4.56,5.8)
  for(let j=-2;j<=2;j++)windowBay(x+j*1.98,81.97,1.43,1.91,s<0?ivy:ivory)
  b(x,3.46,79.95,10.86,.29,4.83,ivory)
  if(s<0){
   b(x,3.77,80,3.72,1.85,4.58,0xe3a148)
   b(x,4.72,80,3.99,.22,4.94,ivory);b(x,5.06,80,3.49,.56,4.45,ivory)
   for(const side of [-1,1]){
    b(x+side*1.8,4.34,82.28,.19,2.11,.25,ivory)
    b(x+side*1.8,5.43,82.28,.31,.21,.34,ivy)
   }
   for(let i=-2;i<=2;i++)b(x+i*.45,4.27,82.31,.29,.65,.11,ivy)
   for(let i=0;i<4;i++)b(x,5.41+i*.17,80,3.94-i*.69,.19,4.73-i*.78,ivy)
   sign(x,3.74,82.53,'MERCADO CENTRAL','CENTRAL MARKET',4.76,'#9c3f24')
  }else{
   for(let j=0;j<3;j++){
    b(x,4.24+1.44*j,79.8,10.04,1.39,4,ink)
    b(x,4.93+1.44*j,79.8,10.65,.16,4.73,ivory)
    for(let k=-8;k<=8;k++)b(x+k*.59,4.24+1.44*j,81.94,.14,1.4,.36,0x56a7a7)
   }
   sign(x,3.26,82.5,'HORIZONTE','HORIZONTE',4.53, '#193c59')
  }
  for(let j of [0,1]){
   const u=s*(6.41+j*5.35)
   b(u,1.36,90,5.24,2.75,4.23,j?0xe8a84c:0xc55a3a);wall(u,90.1,5.24,4.34)
   b(u,1.34,92.15,4.5,2.21,.17,ink)
   for(let k=-5;k<=5;k++){
    const col=k%2?ivory:s>0?skyBlue:brick
    b(u+k*.488,2.83,90.31,.49,.13,5.46,col,0,0,.083)
    b(u+k*.488,2.41,92.97,.49,.36,.11,col)
   }
   b(u,.66,92.31,4.53,.91,.86,wood)
   for(let k=-4;k<=4;k++){
    b(u+k*.45,1.27,92.41,.4,.25,.48,s<0?orange:[gold,red,leaf][(k+6)%3])
    b(u+k*.45,1.49,92.41,.28,.23,.31,s<0?0xf5c567:[orange,red,leaf][(k+6)%3])
   }
   const word=s<0?(j?'PADARIA':'FOTO ÍRIS'):(j?'BANCA 14':'TOMÁS')
   sign(u,3.12,92.98,word,s<0&&j?'BAKERY':s>0&&j?'STALL 14':word,3.58)
  }
 }
 for(let s of [-1,1]){
  b(9.32*s,.008,74.24,10.7,.054,5.87,0x87a549)
  for(let x of [5,10,14])tree(x*s,76.45,3.34+x*.066)
  for(let x of [7.8,11.2]){
   b(x*s,.39,72.19,2.31,.27,.62,wood);b(x*s,.79,71.99,2.31,.62,.14,wood);wall(x*s,72.16,2.32,.58,1)
  }
  palm(14.36*s,66.94,4.7)
 }
 // Blue line stopping flags.
 for(const [x,z] of [mpExtras[7],mpExtras[8]]){
  b(x,1.21,z-.84,.12,2.56,.13,shade)
  b(x,2.45,z-.84,2.65,.83,.16,skyBlue)
  sign(x,2.45,z-.735,'01  •  CHAPA','01  •  BUS',2.58,'#145287')
 }
 refreshStreetSigns();flush()
 const supper=group(scene,11.85,0,82.91)
 b(0,.87,0,4.04,.14,.97,wood)
 for(let s of [-1,1])b(1.73*s,.45,0,.16,.86,.73,wood)
 for(let i=0;i<3;i++){
  b((i-1)*1.23,.96,0,.98,.05,.76,[skyBlue,brick,teal][i])
  b((i-1)*1.23,1.04,0,.58,.14,.52,ivory)
  b((i-1)*1.23,1.15,0,.47,.11,.38,[orange,brick,leaf][i])
 }
 flush(supper)
 const frames=[]
 for(let j=0;j<3;j++){
  const panel=group(scene,0,1.68,62.93)
  b(0,0,0,3.51,2.52,.19,wood);b(0,0,.12,3.26,2.29,.13,[0xffbb61,0x86c7bd,0x94cce2][j])
  b(0,-.88,.24,3.21,.44,.12,shade)
  if(j===0)for(let i=0;i<3;i++)b(.6,-.48+i*.28,.23,1.4-i*.36,.21,.09,0xb54e24)
  if(j===1){b(0,-.12,.23,1.36,1.03,.1,ivy);b(-.95,.17,.23,.92,.21,.11,shade,0,-.72);b(.87,.02,.23,.33,.59,.12,ivory)}
  if(j===2){b(.64,-.08,.24,1.19,.78,.1,ivory);for(let k=0;k<6;k++)b(.26+k*.14,-.1,.32,.057,.57,.06,ink)}
  flush(panel)
  const person=group(panel,-.71,-.14,.31)
  b(0,-.22,0,.81,.78,.12,j?skyBlue:ivory);b(0,.42,0,.68,.61,.13,0x874225);b(0,.79,0,.91,.24,.15,j?ink:ivory)
  flush(person);frames.push({person,panel})
 }
 const bus=minibus(2).model
 mpScene={frames,supper,bus,to:16,elapsed:0}
 mpRefresh()
 for(let i of [0,1,2,3,4,8,9,10,11,12,13,14]){
  const [x,z]=i<5?mpStops[i]:mpExtras[i-8]
  resident(x+(x<0?-.78:.78),z-.48,i%5,i%4,i%4,i%2,'visitor',x<0?.33:-.33)
 }
 wanderer(3.71,80,1.24,1);wanderer(-3.6,90.76,1.48,3)
}

// Local showers are cosmetic. They never change routes, braking or quest clocks.
let climate38=0
try{const n=Number(localStorage.getItem('ekumi.climate'));if([0,1,2].includes(n))climate38=n}catch{}
const wet38={value:0},storm38={value:0}
function weatherMenu38(){
 return line(L('Tempo','Weather'),[L('Auto','Auto'),L('Limpo','Clear'),L('Chuva','Rain')].map((s,i)=>btn('climate'+i,s,i===climate38?'on':'')).join(''))
}
function makeRain38(){
 const data=[],indices=[]
 let s=72
 const random=()=>{s=Math.imul(s,1664525)+1013904223|0;return (s>>>0)/4294967296}
 for(let i=0;i<820;i++){
  const x=random()*23,y=random()*13,z=random()*23
  data.push(x,y,z,x,y,z);indices.push(0,.17+.25*random())
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(data,3))
 geo.setAttribute('tail',new T.Float32BufferAttribute(indices,1))
 const material=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{clock:wind38,amount:storm38},
 vertexShader:`uniform float clock;attribute float tail;varying float fade;
 void main(){
 vec3 p=mod(position+vec3(clock*2.15,-clock*13.,clock*.45)-cameraPosition,vec3(23.,13.,23.))+cameraPosition-vec3(11.5,4.,11.5);
 p+=tail*vec3(-.165,1.,-.034);
 fade=smoothstep(.06,.4,p.y)*(1.-smoothstep(6.,11.,distance(p,cameraPosition)))*smoothstep(1.,2.,distance(p,cameraPosition));
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,
 fragmentShader:`uniform float amount;varying float fade;void main(){gl_FragColor=vec4(.82,.93,1.,fade*amount*.72);}`})
 const drops=new T.LineSegments(geo,material);drops.frustumCulled=false;drops.visible=false;scene.add(drops);return drops
}
const rain38=makeRain38()
let rainArea46=-1
function weatherFrame38(t,dt){
 wind38.value=t
 const g=game,phase=(g.seconds+g.area*33)%285
 const outdoors=!submerged&&['play','phone','sailing','ckDrive','quick','map','book','conduct','streetChat','bag'].includes(mode)&&!building&&!houseLight()
 const localRain=(g.area===16&&g.reports===12&&g.beira!==15)||(g.area===20&&xaiScene?.rainTime>0)
 const target=outdoors&&(climate38===2||climate38===0&&(phase>231||localRain))?1:0
 if(rainArea46!==g.area){
  rainArea46=g.area;wet38.value=storm38.value=0
 }
 const value=storm38.value=outdoors?storm38.value+(target-storm38.value)*(1-Math.exp(-dt*1.6)):0
 gust38.value=value
 wet38.value=outdoors?Math.max(value,wet38.value-dt*.036):0
 rain38.visible=value>.04&&!localRain
 rain38.geometry.setDrawRange(0,[380,1040,1640][quality])
}
function shopGlow38(root){
 const night=sky.material.uniforms.night.value>.55
 root.children[0].intensity=night?1.15:1.56
 root.children[1].intensity=night?.69:1.55
 for(const x of [-3.4,3.4]){
  b(x,4.73,-3.9,.05,1.48,.05,dark);b(x,3.99,-3.9,.88,.17,.87,teal)
  b(x,3.85,-3.9,.68,.14,.66,0xffefba)
 }
 if(quality>0){
  const light=new T.PointLight(0xffc37b,night?33:20,10,1.6)
  light.position.set(0,3.86,-2.18);root.add(light)
 }
}

// Four depth samples, continuously blended as the sun moves across a texel.
// Keep the engine's frustum, bias and fallback paths intact.
function shadowFilter55(shader){
 const tag='#include <shadowmap_pars_fragment>'
 if(!shader.fragmentShader.includes(tag))return
 const chunk=T.ShaderChunk.shadowmap_pars_fragment
 const a=chunk.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )')
 const b=chunk.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )',a)
 if(a<0||b<a)return
 shader.fragmentShader=shader.fragmentShader.replace(tag,chunk.slice(0,a)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
  vec2 inv55=1.0/shadowMapSize;
  vec2 pixel55=shadowCoord.xy*shadowMapSize-.5;
  vec2 uv55=(floor(pixel55)+.5)*inv55;
  vec2 f55=fract(pixel55);
  float z55=shadowCoord.z;
  shadow=mix(
    mix(texture2DCompare(shadowMap,uv55,z55),texture2DCompare(shadowMap,uv55+vec2(inv55.x,0.),z55),f55.x),
    mix(texture2DCompare(shadowMap,uv55+vec2(0.,inv55.y),z55),texture2DCompare(shadowMap,uv55+inv55,z55),f55.x),f55.y);
 `+chunk.slice(b))
}

// Optional visual study. Share a single tile between plaster, ground and cloud layers.

function coastalNoise(){
 const size=256, bytes=new Uint8Array(size*size*4)
 let r=197
 const random=()=>{r=Math.imul(1664525,r)+1013904223|0;return (r>>>0)/4294967296}
 const layers=[4,8,16,32,64,128].map(n=>{
  const v=Float32Array.from({length:n*n},random)
  return (x,y)=>{
   x*=n/size;y*=n/size
   const i=x|0,j=y|0,a=(i+1)%n,b=(j+1)%n
   let u=x-i,w=y-j;u=u*u*(3-2*u);w=w*w*(3-2*w)
   return (v[j*n+i]*(1-u)+v[j*n+a]*u)*(1-w)+(v[b*n+i]*(1-u)+v[b*n+a]*u)*w
  }
 })
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const k=(y*size+x)*4
  let sum=0,weight=.49
  for(const f of layers){sum+=weight*f(x,y);weight*=.515}
  bytes[k]=Math.min(255,sum*255)
  bytes[k+1]=random()*255
  bytes[k+2]=layers[3](x,y)*255
  bytes[k+3]=255
 }
 const t=new T.DataTexture(bytes,size,size,T.RGBAFormat)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true
 return t
}
const coastalTile={value:coastalNoise()},eveningLight=sky.material.uniforms.night,sunriseLight=sky.material.uniforms.dawn
const bareSky=sky.material.fragmentShader,bareWater=oceanMat.fragmentShader
const highSky=bareSky
 .replace('varying vec3 ray;', 'uniform float shower; uniform sampler2D coastTile; varying vec3 ray;')
 .replace(/vec2 q=floor[^]*?vec2 p=vec2/, `
  vec2 plane=n.xz/(max(.035,h)+.10);
  vec2 wind=vec2(.0018*breeze,0.);
  vec2 noise=texture2D(coastTile,plane*.19+wind).rb;
  float density=noise.x+.23*noise.y+.23*texture2D(coastTile,plane*.54+wind*1.46).r;
  float shade=smoothstep(.57,.99,density);
  vec3 edgeLight=mix(vec3(1.,.73,.55),vec3(.99,.97,.91),dawn);
  vec3 overcast=mix(vec3(.52,.38,.49),vec3(.63,.74,.82),dawn);
  vec3 cloud=mix(edgeLight,overcast,smoothstep(.78,1.12,density)*.78);
  col=mix(col,cloud,shade*smoothstep(.02,.20,h)*.83);
  col=mix(col,vec3(.33,.415,.48)+.23*noise.x,shower*.85);
  vec2 p=vec2`)
 .replace('max(abs(p.x),abs(p.y))','d').replace('max(moon.x,moon.y)','length(moon)')
 .replace('.041,.043','.029,.032').replace('.038,.042','.025,.029')
 .replace('vec3(.19,.56,.78)','vec3(.105,.46,.73)').replace('vec3(1.,.86,.65)','vec3(.91,.90,.82)')
 .replace('col=mix(col,evening,night);','col=mix(col,evening+vec3(.055,.074,.09)*shade,night); col=mix(col,vec3(.4,.49,.57)*(1.-.72*night)+.09*noise.x,shower*.47);')
const highWater=bareWater
 .replace('varying vec3 pos;', 'uniform float twilight,daylight; varying vec3 pos;')
 .replace('floor(p*vec2(4.,9.))/vec2(4.,9.)','p')
 .replace('floor((v+.72)*2.)*.62','(v+.4)*1.15')
 .replace('vec3(.025,.38,.53)','vec3(.025,.25,.42)').replace('vec3(.01,.71,.69)','vec3(.038,.56,.59)')
 .replace('vec2(-.464,-.886)','vec2(mix(-.464,.464,daylight),-.886)')
 .replace('vec3(1.,.73,.46)','mix(vec3(1.,.73,.46),vec3(.73,.86,.89),daylight)')
 .replace('vec3(1.,.76,.24)','mix(vec3(1.,.76,.37),vec3(.93,.96,.98),daylight)')
 .replace('gl_FragColor=vec4(col,1.);',`
  float grazing=1.-clamp(abs(cameraPosition.y-pos.y)/max(.01,d),0.,1.);
  float reflectance=pow(grazing,4.)*.52;
  vec3 horizon=mix(vec3(1.,.56,.42),vec3(.61,.8,.93),daylight);
  col=mix(col,horizon,reflectance*(.8+.18*grain));
  vec3 nocturne=col*vec3(.17,.26,.41)+vec3(.025,.049,.095);
  float moonGlint=smoothstep(.973,1.,dot(sight,vec2(.346,-.938))+.015*crest);
  nocturne+=moonGlint*smoothstep(.32,1.87,grain)*vec3(.48,.63,.76);
  gl_FragColor=vec4(mix(col,nocturne,twilight),1.);`)
Object.assign(sky.material.uniforms,{coastTile:coastalTile,shower:storm38})
Object.assign(oceanMat.uniforms,{twilight:eveningLight,daylight:sunriseLight})

// The same ocean grid handles the surf. Short waves use two moving samples
// of the coastal noise field, with no mirrored scene or reflection buffer.
const sky53=highSky.replace('varying vec3 ray;', 'uniform float district53; varying vec3 ray;')
 .replace('vec2 p=vec2',`
   if(district53>.5){
    float rim=smoothstep(.54,.82,density)*(1.-smoothstep(.82,1.04,density));
    vec3 sunward=normalize(vec3(mix(-.464,.464,dawn),.14+.085*dawn,-.886));
    float halo=max(0.,dot(n,sunward));
    float belt=exp(-6.*abs(h-.085));
    float peak=pow(halo,11.);
    vec3 warmLight=mix(vec3(1.,.41,.105),vec3(1.,.79,.47),dawn);
    vec3 tint=mix(vec3(.31,.225,.54),vec3(.023,.33,.66),dawn);
    col=mix(col,tint,.36*smoothstep(.18,.67,h)*(1.-.72*shade));
    col+=warmLight*peak*(.34*rim+.167*belt)*(1.-.83*shower);
    col=mix(col,vec3(.95,.71,.61),.34*belt*(1.-dawn)*(1.-peak));
    col=mix(col,vec3(.155,.229,.351),shower*.47*shade);
   }
   vec2 p=vec2`)
 .replace('gl_FragColor=vec4(col,1.);',`
   if(district53>.5){
    float glow=exp(-9.*abs(h));
    col+=vec3(.163,.087,.052)*glow*night;
    col=mix(col,vec3(.085,.115,.205)+noise.x*.115,night*shower*.48);
   }
   gl_FragColor=vec4(col,1.);`)
const water53=highWater.replace('varying vec3 pos;', 'uniform float district53,storm53;uniform sampler2D surface53;varying vec3 pos;')
 .replace('float edge=min',`
  if(district53>.5){
   vec2 diff=p-cameraPosition.xz;
   vec2 look=diff/max(.001,length(diff));
   vec2 wind=vec2(.026,-.011)*clock;
   vec3 a=texture2D(surface53,p*vec2(.094,.247)+wind).rgb-.5;
   vec3 b=texture2D(surface53,p*vec2(.163,.473)-wind*.83).rgb-.5;
   float chop=a.r+.49*b.r+.26*a.b;
   float coast=-15.5-p.x;
   vec2 h=p-vec2(-23.,82.);
   vec2 ship=vec2(dot(h,vec2(.834,.552)),dot(h,vec2(-.552,.834)));
   float hull=length(vec2(ship.x*.262,ship.y))-1.33;
   float surf=min(coast,hull);
   float depth=smoothstep(.0,14.,coast+3.1*chop);
   float fade=smoothstep(14.,70.,d);
   float glancing=1.-clamp(abs(cameraPosition.y-pos.y)/max(d,.01),0.,1.);
   vec3 water=mix(vec3(.064,.644,.611),vec3(.027,.24,.408),depth);
   float evening=(1.-daylight)*(1.-twilight);
   vec3 haze=mix(vec3(1.,.573,.432),vec3(.59,.794,.916),daylight);
   float lobe=max(0.,dot(look,normalize(vec2(mix(-.464,.464,daylight),-.886))));
   float moon=max(0.,dot(look,vec2(.346,-.938)));
   float warm=pow(lobe,8.);
   float horizon=glancing*glancing;
   float stripe=sin(4.6*p.x-1.7*p.y+clock*1.86+9.*chop);
   float sparks=smoothstep(.155,.42,chop+.135*stripe+.24*b.b);
   water+=vec3(.15,.248,.23)*(chop+.34*stripe)*(1.-fade);
   water=mix(water,haze,(.195+.22*warm+.31*fade)*horizon);
   water=mix(water,vec3(.121,.161,.285)+vec3(.08,.168,.166)*chop,twilight);
   water=mix(water,vec3(.16,.276,.367)+chop*.22,storm53*.48);
   water+=vec3(.949,.469,.155)*evening*warm*(.205+.33*chop);
   float path=pow(lobe,36.)*(.096+.76*sparks)*(1.-twilight);
   water+=mix(vec3(1.,.69,.255),vec3(.89,.976,1.),daylight)*path;
   water+=vec3(.47,.64,.89)*pow(moon,37.)*(.21+.82*sparks)*twilight;
   water+=vec3(.67,.91,.91)*sparks*(.143+.17*a.g)*(1.-twilight);
   float reflection=(1.-smoothstep(.32,1.64,abs(ship.y-.32+chop*1.2)))*(1.-smoothstep(4.,6.2,abs(ship.x)));
   water=mix(water,vec3(.136,.143,.195)+vec3(.18,.07,.02)*a.r,reflection*.81);
   float wave=surf*4.1-clock*2.34+chop*3.;
   float lace=1.-smoothstep(.035,.34,abs(surf-.43-.22*sin(clock*1.72+p.y*.82)-.61*chop));
   float foam=smoothstep(.75,1.17,sin(wave)+.34*b.b+.61*a.b)*(1.-smoothstep(.0,3.5,surf));
   vec3 ivory=mix(vec3(.89,.998,.933),vec3(.377,.518,.686),twilight);
   water=mix(water,ivory,clamp(lace*.84+foam*.65+.14*b.b,0.,1.));
   water=mix(water,mix(haze,vec3(.23,.225,.35),twilight),smoothstep(30.,104.,d)*.92);
   gl_FragColor=vec4(water,1.);
   return;
  }
  float edge=min`)
Object.assign(sky.material.uniforms,{district53:bay53})
Object.assign(oceanMat.uniforms,{district53:bay53,storm53:storm38,surface53:coastalTile})

let coastLevel=-1
function coastFinish(level){
 if(level===coastLevel)return
 coastLevel=level;renderBudget=1;frameCount=budgetTime=fastWindows=slowWindows=0
 const on=level>0
 sky.renderOrder=1000;ocean.renderOrder=900
 sky.material.fragmentShader=on?sky53:bareSky
 oceanMat.fragmentShader=on?water53:bareWater
 sky.material.needsUpdate=oceanMat.needsUpdate=true
 if(coralClouds)coralClouds.visible=!on
 mat.customProgramCacheKey=()=> 'luz-'+level
 mat.onBeforeCompile=shader=>{
  if(!on)return
  shadowFilter55(shader)
  shader.uniforms.roughTile=coastalTile;shader.uniforms.puddle=wet38
  shader.uniforms.duskLevel=eveningLight;shader.uniforms.morning50=sunriseLight
  shader.vertexShader='varying vec4 surf;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   surf=vec4(0.);
   #ifdef USE_INSTANCING
    vec3 lengths=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    vec3 face=abs(normal);
    vec3 local=position*lengths+instanceMatrix[3].xyz;
    surf.xy=vec2(face.x>.5?local.z:local.x,face.y>.5?local.z:local.y);
    // Thin, upright door panels and long wooden planks get directional grain.
    bool panel=lengths.y>1.8&&abs(min(lengths.x,lengths.z)-.19)<.014&&max(lengths.x,lengths.z)>1.;
    bool rail=lengths.y<.21&&max(lengths.x,lengths.z)>1.7&&min(lengths.x,lengths.z)<.28;
    if(panel)surf.xy*=vec2(8.,.83);
    if(rail)surf.xy*=vec2(.75,9.);
    surf.z=(1.-face.y)*smoothstep(.2,2.5,lengths.y)*(.5-position.y);
    if(face.y>.9&&normal.y>0.&&abs(local.y)<.13&&lengths.x>1.6&&lengths.z>1.)surf.w=(abs(lengths.x-5.6)<.01&&abs(lengths.z-38.)<.01)?-2.:-1.;else surf.w=step(abs(lengths.y-1.44),.006)*step(abs(max(lengths.x,lengths.z)-1.25),.04)*step(min(lengths.x,lengths.z),.21);
   #endif`)
  shader.fragmentShader='uniform float morning50;uniform float puddle;uniform sampler2D roughTile;uniform float duskLevel;varying vec4 surf;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 grain=texture2D(roughTile,surf.xy*.28).rgb-.5;
   diffuseColor.rgb*=1.+dot(grain,vec3(.27,.19,.12));
   diffuseColor.rgb*=1.-surf.z*surf.z*.33;
   // Reuse the noise tile for sand, pitted limewash and splash marks.
   if(surf.z>.0||surf.w<-.5){
    vec3 grit=texture2D(roughTile,surf.xy*1.42).rgb-.5;
    float tideLine=smoothstep(.76,.99,surf.z+grain.r*.24+grit.b*.035);
    diffuseColor.rgb*=1.+dot(grit,vec3(.32,.16,.14))-tideLine*.21;
    diffuseColor.rgb+=vec3(.038,.027,.014)*tideLine;
   }
   if(surf.w<-.5&&puddle>.01){
    float pool=smoothstep(.085,.145,grain.r+grain.b*.18)*puddle;
    if(surf.w< -1.5){
     float ripple=texture2D(roughTile,surf.xy*vec2(.63,2.11)).r-.5;
     vec3 ray50=normalize(vec3(surf.x-cameraPosition.x, .04-cameraPosition.y, surf.y-cameraPosition.z));
     vec2 sight=ray50.xz/max(.001,length(ray50.xz));
     float streak=pow(max(0.,dot(sight,vec2(-.464,-.886))+.018*ripple),38.);
     pool=smoothstep(-.064,.068,grain.r+.29*grain.b+ripple*.55)*puddle;
     diffuseColor.rgb*=.71-pool*.4;
     float curb=smoothstep(2.1,2.78,abs(surf.x));
     diffuseColor.rgb*=1.-.27*curb;
     float micro=grain.g;
     float sparkle=smoothstep(.47,.86,micro+.63*ripple);
     totalEmissiveRadiance+=vec3(.61,.27,.084)*sparkle*puddle*(.12+.55*streak)*(1.-duskLevel)*(1.-morning50);
     vec3 sunset=mix(vec3(.066,.064,.083),vec3(1.22,.456,.096),streak*(1.-morning50));
     totalEmissiveRadiance+=sunset*pool*(.53+.89*ripple)*(1.-duskLevel);
     pool*=.30;
    }
    float glint=pow(1.-abs(normalize(vViewPosition).y),3.);
    diffuseColor.rgb*=1.-puddle*.18-pool*.52;
    totalEmissiveRadiance+=mix(vec3(.32,.47,.57),vec3(.055,.085,.135),duskLevel)*pool*(.48+glint);
   }
   totalEmissiveRadiance+=vec3(.86,.39,.09)*duskLevel*max(0.,surf.w)*.74;`)
 }
 mat.needsUpdate=true
}

// Only lower pixel count after sustained slow play. Keep the UI and simulation independent.
let renderBudget=1,frameCount=0,budgetTime=0,fastWindows=0,slowWindows=0
function paceLight(ms){
 // Account for repeated stalls without reacting to a tab change or a single outlier.
 const dense=game?.area===23&&!building&&!submerged
 if(mode!=='play'||quality===0||ms>(dense?600:180)||ms<=0){frameCount=budgetTime=fastWindows=slowWindows=0;return}
 budgetTime+=dense?Math.min(ms,88):ms;frameCount++
 const city=game?.area>=2&&!building&&!submerged
 if(budgetTime<(city?880:1800))return
 const average=budgetTime/frameCount
 // React to sustained city load before the next missed 30 Hz deadline.
 // Hysteresis avoids resizing the drawing buffer on occasional long frames.
 const limit=city?(renderBudget>.92?22:renderBudget>.84?27:33):34
 slowWindows=average>limit?slowWindows+1:0
 fastWindows=average<(city?18:21)?fastWindows+1:0
 frameCount=budgetTime=0
 const step=city&&average>36?.16:.08
 const floor=dense&&average>46?.68:.76
 const next=!dense&&renderBudget<.76?.76:slowWindows>=2?Math.max(Math.min(renderBudget,floor),Math.round((renderBudget-step)*100)/100):fastWindows>=(city?7:4)?Math.min(1,Math.round((renderBudget+.04)*100)/100):renderBudget
 if(next!==renderBudget){
  renderBudget=next;fastWindows=slowWindows=0
  renderer.setPixelRatio(renderBudget*Math.min([.8,1,1.5][quality],Math.sqrt([610000,1190000,2100000][quality]/(innerWidth*innerHeight))))
 }
}

// Macúti · a single indexed surface per actor or landmark. Rigid skinning
// uses the original walking, talking and boarding joints without extra draws.
function surface50(actor=false,tone55=-1){
 const positions=[],colors=[],uv=[],finishes=[],joints=[],weights=[],indices=[],seams=[],rebase56=[]
 let bone=0,portrait=null
 const rgb=new T.Color()
 function profile(x,y,z,rings,tint,n=12,power=1,print=0,roll=0,yaw=0){
  if(actor&&bone!==1){
   if(n<=12)n=Math.min(n,Math.max(5,Math.round(n*.63)))
   else if(n===16)n=12
  }
  if(print===-1)portrait={start:positions.length/3,count:rings.length*(n+1)}
  const cr=cos(roll),sr=sin(roll),cy=cos(yaw),sy=sin(yaw)
  const curve=u=>Math.sign(u)*Math.pow(Math.abs(u),power)
  for(let k=0;k<rings.length;k++){
   const [dy,w,d=w,offset=0,c=tint,dx=0,target=bone,shift=0]=rings[k]
   rgb.setHex(c)
   const v=(dy-rings[0][0])/(rings[rings.length-1][0]-rings[0][0])
   const first=positions.length/3
   const split=print===-1&&k&&dy===rings[k-1][0]
   if(split)portrait.split=first
   if(shift)rebase56.push([first,n,shift])
   for(let i=0;i<=n;i++){
    const a=i*2*pi/n-(print<0?pi:0)
    const fold=print>0?1+.033*sin(9*a+.4*v):1
    const lx=curve(sin(a))*w*fold,lz=curve(cos(a))*d*fold+offset
    const u=lx*cr-dy*sr
    positions.push(x+dx+cy*u+sy*lz,y+sr*lx+cr*dy,z+cy*lz-sy*u)
    let ao=.79+.21*v
    const skin=actor&&c===tone55
    const gold=actor&&(c===0xffc453||c===0xffd762||c===0xf99830||c===0xffb544)
    const textile=actor&&!skin&&!gold&&(print>0||bone!==1&&y+dy>.8||bone!==1&&bone!==0&&dy>-.2)
    if(actor){
     finishes.push(skin?255:0,gold?255:0,textile?255:0)
     // Chin, temples, collar seams, turned cuffs and shoe contact.
     if(print===-1)ao*=.79+.24*Math.max(0,cos(a))*Math.min(1,dy*10,(.455-dy)*9)
     else if(bone===0&&skin)ao*=.64+.2*(1-v)
     else if(bone===0&&y===0&&textile)ao*=.93+.07*cos(a*6+v*.31)
     else if(!skin&&y===0&&dy<-.065&&bone>1)ao*=.84+.16*v
     if(skin&&bone>1)ao*=1.-.16*v*v
    }
    colors.push(rgb.r*ao,rgb.g*ao,rgb.b*ao)
    if(print===-2)uv.push(.1875+clamp(a*.0525,-.059,.059),.1+clamp(dy*.327,.005,.095))
    else if(print===-1)uv.push(.125+clamp(a*.105,-.118,.118),clamp(dy*.431,.009,.192))
    else if(!print&&textile)uv.push(.015+.97*i/n,.21+.035*v)
    else uv.push(print?.012+.976*i/n:.5,print?.2+(print+.012+.976*v)/5:.248)
    joints.push(target,0,0,0);weights.push(1,0,0,0)
    if(split)seams.push(first+i-n-1,first+i)
    if(i<n&&k&&!split){
     const j=first+i-n-1
     if(rings[k-1][1]>1e-7)indices.push(j,j+1,j+n+1)
     if(w>1e-7)indices.push(j+1,j+n+2,j+n+1)
    }
   }
   seams.push(first,first+n)
  }
 }
 function oval(x,y,z,w,h,d,c,roll=0,n=8,yaw=0){
  const curl=actor&&(bone===1&&y>.31||bone===0&&z>.28&&y>1)
  // Small hair coils share their silhouette with the cap. Omit the
  // two hidden latitude bands, retaining the full head and fruit profiles.
  const smallCoil=actor&&bone===1&&n<=7&&Math.max(w,h,d)<.112
  const rings=[],steps=smallCoil?3:curl?5:Math.max(w,h,d)<.10?3:actor?4:5
  if(steps===3&&(bone!==1||smallCoil||Math.max(w,h,d)<.047))n=Math.min(n,5)
  for(let i=0;i<=steps;i++){const a=pi*(i/steps-.5);rings.push([h*sin(a),w*cos(a),d*cos(a)])}
  profile(x,y,z,rings,c,n,1,0,roll,yaw)
 }
 function block(x,y,z,w,h,d,c,r=.01,roll=0,yaw=0){
  const a=w*.5,b=h*.5,l=d*.5,t=Math.min(r,a*.8,b*.8,l*.8)
  if(t<=.01){
   const cy=cos(yaw),sy=sin(yaw),sr=sin(roll),cr=cos(roll)
   rgb.setHex(c)
   // Flat faces on thin rails, window frames and trim.
   for(const i of [0,1,2])for(const sign of [-1,1]){
    const k=positions.length/3
    for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
     const axes=[0,0,0]
     axes[i]=sign;axes[(i+1)%3]=u*sign;axes[(i+2)%3]=v
     const dx=axes[0]*a,dy=axes[1]*b,dz=axes[2]*l,rx=dx*cr-dy*sr
     positions.push(x+cy*rx+sy*dz,y+sr*dx+cr*dy,z-sy*rx+cy*dz)
     if(actor)finishes.push(0,c===0xffc453?255:0,0)
     colors.push(rgb.r,rgb.g,rgb.b);uv.push(.5,.248)
     joints.push(bone,0,0,0);weights.push(1,0,0,0)
    }
    indices.push(k,k+1,k+2,k,k+2,k+3)
   }
   return
  }
  profile(x,y,z,[[-b,0,0],[-b,a-t,l-t],[-b+t,a,l],[b-t,a,l],[b,a-t,l-t],[b,0,0]],c,12,.21,0,roll,yaw)
 }
 function finish(skin=false){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  if(skin){
   g.userData.portrait=portrait
   g.setAttribute('finish55',new T.Uint8BufferAttribute(finishes,3,true))
   g.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4))
   g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
  }
  g.setIndex(indices);g.computeVertexNormals()
  const normal=g.attributes.normal,v=new T.Vector3(),w=new T.Vector3()
  for(let j=0;j<seams.length;j+=2){
   const a=seams[j],b=seams[j+1]
   v.fromBufferAttribute(normal,a).add(w.fromBufferAttribute(normal,b)).normalize()
   normal.setXYZ(a,v.x,v.y,v.z);normal.setXYZ(b,v.x,v.y,v.z)
  }
  // Keep shared normals across the joint. Only now express each
  // ring relative to its pivot for the single-matrix skin shader.
  for(const [first,n,dy] of rebase56){
   const a=g.attributes.position
   for(let i=first;i<=first+n;i++)a.setY(i,a.getY(i)+dy)
  }
  return g
 }
 // Quads face the street. Negative X walls use -pi/2. The bottom
 // strip is a neutral swatch for the untextured bevels and rails.
 function panel(id,x,y,z,w,h,a=0,ground=false,tone=0xffffff){
  rgb.setHex(tone)
  const k=positions.length/3
  for(const [s,t] of [[0,0],[1,0],[1,1],[0,1]]){
   const dx=w*(s-.5),dy=h*(t-.5)
   positions.push(x+dx*cos(a)-(ground?dy*sin(a):0),ground?y:y+dy,z-dx*sin(a)-(ground?dy*cos(a):0))
   const ao=ground?1:(1-.23*t)
   colors.push(rgb.r*ao,rgb.g*ao,rgb.b*ao)
   uv.push((id%4+.014+.972*s)*.25,1-(Math.floor(id/4)+.986-.972*t)*.25)
  }
  indices.push(k,k+1,k+2,k,k+2,k+3)
 }
 function coach(id,x,y,z,w,h,a){
  const k=positions.length/3
  for(const [s,t] of [[0,0],[1,0],[1,1],[0,1]]){
   positions.push(x+(s-.5)*w*cos(a),y+(t-.5)*h,z-(s-.5)*w*sin(a))
   colors.push(1,1,1)
   if(id===4)uv.push(.012+.976*s,1-(941-55*t)/1280)
   else uv.push((id+.018+.964*s)*.25,1-(869-88*t)/1280)
  }
  indices.push(k,k+1,k+2,k,k+2,k+3)
 }
 function streetGeometry(){
  for(let i=0;i<uv.length;i+=2)if(uv[i+1]===.248)uv[i+1]=.125
  return finish()
 }
 // Sweep a rounded section down the finger. Parallel transport avoids
 // twisting the knuckle normals where the fingertip turns under the palm.
 function sweep56(path,tint,n=8,vertical=false){
  rgb.setHex(tint)
  const axis=new T.Vector3(vertical?0:1,vertical?1:0,0),v=new T.Vector3(),d=new T.Vector3()
  for(let j=0;j<path.length;j++){
   const [x,y,z,w,h=w,shade=1]=path[j]
   const a=path[Math.max(0,j-1)],b=path[Math.min(j+1,path.length-1)]
   d.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize()
   axis.addScaledVector(d,-axis.dot(d)).normalize()
   v.crossVectors(d,axis)
   const base=positions.length/3
   for(let i=0;i<n;i++){
    const t=2*pi*i/n,u=w*cos(t),r=h*sin(t)
    positions.push(x+axis.x*u+v.x*r,y+axis.y*u+v.y*r,z+axis.z*u+v.z*r)
    colors.push(rgb.r*shade,rgb.g*shade,rgb.b*shade)
    uv.push(.5,.248)
    if(j){
     const m=base+i,k=base+(i+1)%n
     indices.push(m-n,k-n,m)
     if(w)indices.push(k-n,k,m)
    }
   }
  }
 }
 return {profile,oval,block,finish,sweep56,panel,coach,streetGeometry,joint:i=>bone=i}
}
// White first row for unprinted surfaces. The other rows are a repeating
// zigzag, a floral border print and the minibus route sign.
let fabric50
function cloth50(){
 if(fabric50)return fabric50
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=2048
 const c=canvas.getContext('2d');c.scale(2,1.6)
 portraits51(c)
 c.fillStyle='#fff';c.fillRect(0,0,512,1024)
 c.fillStyle='#e45723';c.fillRect(0,512,512,256)
 for(let k=-1;k<7;k++){
  c.beginPath()
  for(let i=0;i<=16;i++)c.lineTo(i*32,521+43*k+(i%2)*24)
  c.strokeStyle='#972b1a';c.lineWidth=21;c.stroke()
  c.strokeStyle='#ffd98a';c.lineWidth=10;c.stroke()
 }
 c.fillStyle='#08686d';c.fillRect(0,256,512,256)
 for(let row=0;row<5;row++)for(let i=-1;i<9;i++){
  const x=(i+.5*(row%2))*64,y=272+row*51
  c.fillStyle=row%2?'#ffc249':'#ffe8a0'
  for(let j=0;j<6;j++){
   const a=j*pi/3+.23
   c.beginPath();c.ellipse(x+cos(a)*14,y+sin(a)*14,10,4,a,0,pi*2);c.fill()
  }
  c.fillStyle='#f37724';c.beginPath();c.arc(x,y,6,0,pi*2);c.fill()
 }
 for(const y of [259,482,499]){c.fillStyle='#ffc249';c.fillRect(0,y,512,7)}
 c.fillStyle='#ffc144';c.fillRect(0,0,512,256)
 c.fillStyle='#281b22';c.font='900 174px Arial';c.textAlign='center'
 c.fillText('BAIXA',256,190,464)
 // Use the free strip above the neutral swatch for the fleet number
 // and coach windows. The existing route board still occupies the top.
 c.fillStyle='#fff5d8';c.fillRect(0,884,512,59)
 c.fillStyle='#173946';c.font='900 48px Arial';c.textAlign='center'
 c.fillText('BR  ·  052',256,931,456)
 for(let j=0;j<4;j++){
  c.save();c.translate(128*j,779)
  c.beginPath();c.rect(0,0,128,92);c.clip()
  c.fillStyle='#1a4356';c.fillRect(0,0,128,92)
  for(let k=0;k<24;k++){
   c.fillStyle='rgba(128,190,196,'+(.49-.019*k)+')';c.fillRect(0,k*4,128,4)
  }
  c.fillStyle='#13293c';c.fillRect(0,69,128,23)
  c.fillStyle='#6ba4af';c.fillRect(0,8,128,3)
  if(j<3){
   const x=[48,67,75][j]
   c.fillStyle=['#9d5337','#126969','#664453'][j]
   c.beginPath();c.ellipse(x,87,28,23,0,0,2*pi);c.fill()
   c.fillStyle='#623336';c.fillRect(x-6,56,13,13)
   c.fillStyle='#884535';c.beginPath();c.ellipse(x,47,16,19,0,0,2*pi);c.fill()
   c.fillStyle='#212232';c.beginPath();c.ellipse(x-2,38,18,13,0,0,2*pi);c.fill()
   if(j===1){c.beginPath();c.arc(x-6,24,10,0,2*pi);c.fill()}
   c.fillStyle='#392430';c.fillRect(x+6,49,5,2)
  }
  for(const x of [23,34,118]){
   c.beginPath();c.moveTo(x,0);c.lineTo(x-36,92)
   c.strokeStyle='#e9fcff26';c.lineWidth=x===23?11:3;c.stroke()
  }
  c.restore()
 }
 // A narrow neutral weave sits between the portrait strip and the signs.
 // Keep the old white swatch at v=.248 clear for metal and wooden trim.
 c.save()
 for(const [start,height] of [[260,245],[517,246],[962,52]]){
  c.beginPath();c.rect(0,start,512,height);c.clip()
  for(let i=-60;i<=570;i+=2){
   c.fillStyle=i%8?'rgba(39,14,29,.057)':'rgba(104,46,23,.115)'
   c.fillRect(i,start,.65,height)
  }
  for(let j=0;j<height;j+=2){
   c.fillStyle=j%6?'rgba(255,235,170,.064)':'rgba(91,45,33,.074)'
   c.fillRect(0,start+j,512,.71)
  }
  c.restore();c.save()
 }
 c.restore()
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=1
 fabric50=new T.MeshLambertMaterial({map:tex,vertexColors:true})
 fabric50.onBeforeCompile=shader=>{
  shadowFilter55(shader)
  // Every vertex has exactly one joint. Skip the other three texture
  // lookups and the weighted blend in the stock four-joint shader.
  // Both rigs bind in identity space, so only the inverse is needed.
  shader.vertexShader=shader.vertexShader
   .replace('#include <skinbase_vertex>', '\n#ifdef USE_SKINNING\nmat4 rigid50=bindMatrixInverse*getBoneMatrix(skinIndex.x);\n#endif\n')
   .replace('#include <skinnormal_vertex>', '\n#ifdef USE_SKINNING\nobjectNormal=mat3(rigid50)*objectNormal;\n#endif\n')
   .replace('#include <skinning_vertex>', '\n#ifdef USE_SKINNING\ntransformed=(rigid50*vec4(transformed,1.)).xyz;\n#endif\n')
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
    if(vMapUv.y<.196){
     diffuseColor.rgb=mix(vColor.rgb,diffuseColor.rgb,diffuseColor.a);
     diffuseColor.a=1.;
    }else diffuseColor.rgb*=vColor.rgb;
   `)
  shader.uniforms.evening50=eveningLight
  shader.uniforms.dawn55=sunriseLight
  shader.uniforms.rain55=storm38
  // The seams, loom and occlusion gradients are prepared at build time for
  // each mesh. A single light response per pixel keeps all the moving parts
  // of the character together in the same draw.
  shader.vertexShader=`
   #ifdef PEOPLE55
    attribute vec3 finish55;
    varying vec3 surface55;
   #endif
  `+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   #ifdef PEOPLE55
    surface55=finish55;
   #endif
  `)
  shader.fragmentShader=`
   uniform float evening50,dawn55,rain55;
   #ifdef PEOPLE55
    varying vec3 surface55;
   #endif
  `+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eye50=normalize(vViewPosition);
   float edge55=1.-clamp(dot(eye50,normal),0.,1.);
   float rim50=edge55*edge55*edge55*smoothstep(-.3,.85,normal.y-.33*normal.x);
   #ifdef PEOPLE55
    float skin55=surface55.r;
    float metal55=surface55.g;
    float fabric55=surface55.b;
    float dusk55=(1.-evening50)*(1.-dawn55);
    // A warm bounce from the pavement and cooler skylight on the shadow side.
    vec3 key55=normalize(vec3(-.61+.94*dawn55,.66,.47));
    float facing55=dot(normal,key55);
    float wrap55=smoothstep(-.61,.93,facing55);
    float lift55=.56+.44*wrap55;
    vec3 fill55=mix(vec3(.17,.235,.35),vec3(.39,.247,.16),dusk55);
    vec3 keyColor55=mix(vec3(1.,.79,.58),vec3(1.,.5,.185),dusk55);
    keyColor55=mix(keyColor55,vec3(.54,.69,.96),max(evening50,rain55*.63));
    float light55=1.-.63*evening50-.20*rain55;
    float gloss55=max(dot(normal,normalize(eye50+key55)),0.);
    float g2=gloss55*gloss55;
    float g8=g2*g2*g2*g2;
    float g16=g8*g8;
    float sheen55=g16*(.052+rain55*.038)*skin55+g16*g16*metal55*.66;
    float fibres55=fabric55*edge55*edge55*wrap55*.066;
    outgoingLight*=.89+.35*wrap55;
    outgoingLight+=diffuseColor.rgb*fill55*(.49+.48*skin55)*lift55;
    outgoingLight+=keyColor55*((.31+.19*dusk55)*rim50+sheen55+fibres55)*light55;
    outgoingLight+=vec3(.078,.024,.011)*skin55*edge55*wrap55*light55;
    // Pool of amber light beneath the arcade after sundown.
    outgoingLight+=evening50*diffuseColor.rgb*vec3(.37,.19,.08)*wrap55;
   #else
    outgoingLight=outgoingLight*1.17+vec3(.62,.264,.081)*rim50*(1.-evening50);
    if(vMapUv.y<.196)outgoingLight+=diffuseColor.rgb*vec3(.17,.13,.12)*(1.-.54*evening50);
   #endif
   #include <opaque_fragment>`)
 }
 return fabric50
}
let garment55
function tailoring55(){
 if(!garment55){
  const material=cloth50()
  garment55=material.clone()
  garment55.defines={...material.defines,PEOPLE55:1}
  garment55.onBeforeCompile=material.onBeforeCompile
 }
 return garment55
}
// Street residents are pooled. Keep the same look when a resident is
// approached twice, and retire the previous geometry on a change of role.
const roster57=[1,0,1,0,1,0,1,1,0,1,0,1,0,1,0,1,0,0,1,1,0,1,1,0]
function look57(p){
 const original=p.style50
 if(p.corner40==='stall'||!p.day?.name)return original
 const index=streetNames18.indexOf(p.day.name)
 if(index<0)return original
 const model=roster57[index]
 return {...original,model,hair:model?1+index%3:0,skin:(index*5+1)%6,variant:index}
}
function retire57(p){
 for(const part of p.old50)part.visible=true
 const m=p.skin50
 m.removeFromParent();m.skeleton.dispose();m.geometry.dispose()
 for(const hand of p.body.userData.hands56){
  hand.bend.removeFromParent();hand.wrist.removeFromParent()
 }
 p.head.userData.speak51=null;p.body.userData.styled50=false
 p.skin50=p.wave54=null
}
function figure50(p){
 const {model,hair,skin,shirt,variant}=look57(p)
 const seller=p.corner40==='stall',dress=seller||!!model
 const skinTone=seller?0xaa5233:[0x653427,0x81402a,0x9d4b2d,0xae5b38,0xc5784b,0xd98d62][skin]
 const top=seller?0xf47025:!p.role?p.style50.fabric:[0xffb330,0x04969a,0xffecc4,0xce375c][shirt%4]
 const fabric=seller?0xffffff:top,pants=[0x213853,0x14485a,0x844937,0x28364c][shirt%4]
 const hairColor=0x231922,trim=0xffc453
 const accent=[0x108b87,0xffbb32,0xc33632,0xffb93c][shirt%4]
 const {profile,oval,block,finish,joint}=surface50(true,skinTone)
 // Tailored shoulders, a separate neckline, a curved belt and wrap.
 const build=seller||!p.role?0:((skin+hair*3+shirt*2)%5-2)*.014
 const waist=(dress?.178:.206)+build
 profile(0,0,0,[[.804,.204,.147],[.847,.243+.44*build,.17],[.942,waist+.021,.145+build*.37],[1.033,waist,.134+.51*build],[1.157,waist+.024,.145+.32*build,.006],[1.262,.242+build*.83,.166,.012],[1.358,.273+.54*build,.143],[1.411,.259,.123],[1.447,.181,.105],[1.468,.103,.085]],fabric,16,1,seller?1:0)
 profile(0,0,0,[[1.385,.125,.109],[1.478,.087,.085],[1.551,.085,.079],[1.602,.108,.092]],skinTone,12)
 profile(0,0,0,[[1.424,.247,.128],[1.449,.193,.116],[1.471,.109,.094],[1.467,.077,.079]],seller?0x006364:accent,16)
 if(seller){
  for(let i=-7;i<=7;i++){
   const h=i/7
   oval(h*.144,1.345+.104*h*h,.168-.076*h*h,.014,.016,.012,i%3?trim:0x10928e,0,5)
  }
  oval(0,1.309,.183,.037,.042,.016,trim)
  oval(0,1.309,.198,.024,.027,.009,0x057575)
  // Rounded fruit and rolled basket rim follow the seller's torso.
  for(let k=0;k<8;k++){
   const x=(k%4-1.5)*.165,z=.412+(k<4?-.091:.091),y=1.058+.029*sin(k*4)
   oval(x,y,z,.087,.087,.088,[0xffb219,0xe96519,0x9abb2e][k%3],.17,10)
   oval(x+.026,y+.088,z,.041,.014,.015,0x54832d,.53,7)
  }
  profile(0,.898,.412,[[.089,.421,.255],[.106,.435,.267],[.119,.432,.269],[.125,.414,.259]],0xffbd48,30)
  for(let k=0;k<4;k++){
   const y=.015+.021*k
   profile(0,.898,.412,[[y,.395+.009*k,.23+.011*k],[y+.008,.397+.009*k,.233+.011*k]],k===2?0x267c73:0xd6893b,28)
  }
  profile(0,0,0,[[.268,.321,.249],[.38,.329,.238],[.66,.298,.209],[.82,.271,.203],[.91,.25,.179],[1.015,.22,.162]],seller?0xffffff:0xffb9bc,24,1,2)
  oval(.211,.972,.09,.057,.074,.08,0x117076)
  oval(.216,.838,.12,.045,.17,.05,0x148085,.16)
 }else if(p.market70&&model){
  // A wrap skirt with room for the knees on a walking stride.
  profile(0,0,0,[[.317,.344,.295],[.46,.332,.267],[.652,.302,.229],[.838,.27,.213],[.968,.216,.179]],0xffffff,20,1,shirt%2+1)
  profile(0,0,0,[[.313,.347,.297],[.36,.342,.291]],trim,20)
  oval(.213,.947,.111,.055,.072,.068,accent)
 }else{
  oval(0,.847,0,.238,.123,.166,pants)
  profile(0,0,0,[[.815,.249+.45*build,.179],[.864,.251+.5*build,.181],[.916,.237+.66*build,.166+.24*build]],0xffffff,16,1,shirt%2+1)
  if(model){
   profile(0,.943,0,[[-.062,.239+build*.68,.169],[.016,.218+build,.159+.4*build],[.036,.215+build,.154+.4*build]],accent,14)
   for(const s of [-1,1]){
    block(s*.074,1.371,.153,.183,.038,.026,accent,.006,s*.66)
    oval(s*.109,1.399,.168,.01,.012,.009,trim,0,5)
   }
  }else{
   for(const j of [-1,1])block(j*.082,1.402,.123,.136,.089,.04,0xffdd91,.008,j*.59)
   for(let i=0;i<4;i++)oval(0,1.07+i*.088,.145+.033*sin(i*.74)+.4*build,.011,.013,.012,trim,0,5)
   block(-.139,1.23,.143,.099,.111,.021,top,.004,0,-.42)
   block(-.139,1.274,.153,.104,.015,.022,accent,.004,0,-.42)
  }
 }
 if(p.pack50){
  for(const s of [-1,1]){
   block(s*.173,1.24,.115,.048,.414,.078,0x9f3821,.007,s*.054)
   block(s*.165,1.176,.154,.052,.048,.017,trim,.005)
  }
  // Stitched flap and handle face the follow camera.
  block(0,1.466,-.249,.147,.032,.041,0x723326,.006)
  for(const s of [-1,1])block(s*.072,1.427,-.249,.034,.089,.044,0x773526,.006,s*.16)
 }
 // Keep the portrait surface continuous over the bridge of the nose.
 joint(1)
 const face=seller?0:!model?(skin%2?1:3):hair%2?2:0
 const jaw=[.174,.207,.161,.194][face],cheek=[.244,.251,.229,.238][face]
 profile(0,0,0,[[-.009,.04,.078,.06],[.023,jaw*.67,.148,.061],[.073,jaw,.182,.048],[.135,cheek*.9,.221,.024],[.135,cheek*.9,.221,.024],[.199,cheek,.236,.009],[.253,cheek,.229,.009],[.32,.239,.232],[.416,.214,.203],[.491,.141,.135],[.518,.001,.001]],skinTone,22,1,-1)
 for(const s of [-1,1]){
  oval(s*cheek,.196,-.003,.044,.069,.039,skinTone,-s*.13)
  oval(s*(cheek+.015),.19,.026,.018,.04,.013,0x873f30)
  if(dress){
   oval(s*.263,.139,.034,.023,.026,.022,trim)
   if(seller){
    for(let k=0;k<14;k++){
     const a=(k+.5)*pi/7
     block(s*.269+.047*cos(a),.075+.065*sin(a),.043,.032,.013,.014,k<6?0xffd762:0xf99830,0,a+pi/2)
    }
    oval(s*.269,.012,.043,.024,.034,.02,0x17aca4)
   }else oval(s*.263,.099,.031,.025,.038,.025,accent)
  }
 }
 profile(0,0,0,[[.142,.012,.012,.233],[.151,.038,.019,.244],[.173,.034,.034,.245],[.208,.021,.021,.237],[.264,.014,.008,.231]],skinTone,10)
 for(const s of [-1,1]){
  oval(s*.028,.161,.249,.018,.016,.017,skinTone)
  oval(s*.022,.151,.263,.009,.005,.004,0x59201a)
 }
 const cacao=0x301c26,lightHair=0x462a2a
 // A swept hairline at the temples, with a compact cap beneath the coils.
 oval(0,.38,-.048,.26,.178,.259,hairColor,0,11)
 oval(0,.268,-.135,.249,.225,.153,hairColor,0,10)
 for(const s of [-1,1])oval(s*.219,.295,.025,.039,.081,.098,cacao,-s*.24)
 if(variant!==undefined&&!model&&variant%3!==1){
  // Sculpted sideburns and a short beard leave the animated lips clear.
  for(const side of [-1,1]){
   oval(side*.207,.15,.081,.027,.092,.037,hairColor,-side*.36,8)
   oval(side*.143,.056,.141,.066,.034,.041,cacao,side*.42,9,-side*.45)
  }
  oval(0,.017,.181,.118,.037,.041,cacao,0,11)
 }
 if(seller){
  // Crossed folds and two loops in the tied lenço.
  profile(0,.4,-.046,[[-.06,.25,.247],[.025,.304,.295],[.175,.308,.297],[.27,.239,.233],[.303,0,0]],0x087576,18)
  for(const s of [-1,1]){
   profile(s*.008,.41,-.032+s*.004,[[-.057,.251,.239],[-.026,.299,.291],[.069,.315,.315],[.085,.309,.303],[.091,.29,.292]],0xffffff,24,1,2,s*.24)
   profile(s*.008,.41,-.031+s*.004,[[.069,.318,.315],[.085,.313,.307],[.09,.307,.304]],0xffb544,20,1,0,s*.24)
  }
  for(const s of [-1,1]){
   const a=-.3-s*.88
   profile(.112,.548,.155,[[-.016,.04,.054],[.072,.086,.107],[.156,.111,.113],[.218,.06,.072],[.23,.002,.002]],0xffffff,14,1,1,a)
  }
  oval(.112,.568,.203,.096,.09,.081,0xffac35,.32,10)
  oval(.119,.566,.27,.063,.06,.026,0xbc4325,.28)
  for(let j=-3;j<=3;j++)oval(.067*j,.365-.006*j*j,.165-.008*j*j,.049,.043,.052,cacao,j*.1,6)
 }else if(hair===2){
  for(let j=-4;j<=4;j++){
   const hx=.058*j,hz=-.243+.012*j*j,hy=-.139+.042*cos(j*3)
   profile(hx,hy,hz,[[0,.012],[.046,.038],[.158,.032],[.26,.043],[.396,.039],[.53,.049],[.595,.018]],j%2?cacao:hairColor,6,1,0,j*.023)
   oval(hx,hy+.04,hz,.036,.022,.038,trim,0,6)
  }
  for(let j=-3;j<=3;j++)oval(.062*j,.449-.009*j*j,.064,.04,.086,.143,j%2?cacao:hairColor,-j*.12,7)
 }else{
  const short=hair===0
  for(let j=0;j<15;j++){
   const a=j*2*pi/15,r=.202+.008*cos(4*a)
   oval(r*sin(a),.347+.074*cos(a)+.016*sin(j*7),-.027+r*cos(a),.074,short?.086:.065,.067,j%3?cacao:hairColor,a*.4,6)
  }
  if(short){
   for(let j=0;j<10;j++)oval(.145*sin(j*2.4),.498+.029*sin(j*7),-.035+.14*cos(j*2.4),.096,.081,.089,j%3?cacao:hairColor,0,6)
  }else for(const side of hair===1?[0]:[-1,1]){
   const x=side*.224,y=side?.507:.592,r=side?.153:.207
   oval(x,y-.042,-.094,r,.047,r,accent,0,10)
   oval(x,y+.078,-.097,r,.176,r,hairColor,0,10)
   for(let i=0;i<(side?8:13);i++){
    const a=i*2.4
    oval(x+r*.74*sin(a),y+.079+.081*cos(3*a),-.097+r*.74*cos(a),.096,.101,.092,i%4?cacao:lightHair,0,6)
   }
  }
 }
 const hands=p.body.userData.hands56=[]
 const bones=[p.body,p.head]
 for(let i=0;i<2;i++){
  const sign=i?1:-1
  const arm=p.arms[i],elbow=p.elbows[i]
  const bend=group(arm,0,elbow.position.y,0)
  const wrist=group(elbow,0,-.258,0)
  const fingers=group(wrist,0,-.079,.003)
  const upper=bones.push(arm)-1,lower=bones.push(elbow)-1,middle=bones.push(bend)-1
  const palm=bones.push(wrist)-1,tips=bones.push(fingers)-1
  hands.push({bend,wrist,fingers})
  const wave=seller&&i===1
  if(wave)p.wave54=wrist
  // Model the entire arm in its straight rest pose. The middle ring
  // follows the bisector of the elbow, even in a raised greeting.
  const e=elbow.position.y
  joint(upper)
  profile(0,0,0,[
   [e-.272,.037,.043,0,skinTone,0,lower,-e],
   [e-.201,.049,.052,.003,skinTone,0,lower,-e],
   [e-.117,.064,.067,.006,skinTone,sign*.004,lower,-e],
   [e-.067,.069,.071,.004,skinTone,sign*.005,lower,-e],
   [e,.061,.062,-.004,skinTone,0,middle,-e],
   [e+.064,.067,.066,.002,skinTone,-sign*.004],
   [-.204,.079,.077,.006,skinTone,-sign*.012],
   [-.119,.088,.09,.001,skinTone,-sign*.021]
  ],skinTone,11)
  profile(-sign*.044,0,0,[[-.164,.092,.092],[-.122,.108,.104],[-.041,.119,.123],[.041,.103,.096],[.072,.064,.064],[.078,.008,.012]],top,11,1,0,sign*.17)
  profile(-sign*.044,0,0,[[-.179,.098,.102],[-.167,.109,.107],[-.126,.113,.111]],0xffffff,10,1,seller?2:shirt%2+1,sign*.17)
  joint(palm)
  // Thenar pad and the broad knuckle line taper into the wrist.
  const h=wave?1.12:1
  profile(0,0,0,[[-.098,.012,.045*h,.004],[-.084,.027,.062*h,.003],
   [-.054,.034,.063*h,.008],[-.027,.035,.052,.007],[.004,.038,.043],[.027,.03,.034]],skinTone,12,.88)
  profile(0,0,0,[[-.119,.001,.001,.091*h,skinTone,-sign*.048],
   [-.106,.016,.015,.088*h,skinTone,-sign*.046],
   [-.081,.018,.019,.075*h,skinTone,-sign*.038],
   [-.059,.024,.024,.052*h,skinTone,-sign*.024],
   [-.025,.014,.019,.025,skinTone,-sign*.014]],skinTone,9)
  joint(tips)
  for(let j=0;j<4;j++){
   // Pinky to index. The fingertips spread in an open palm and
   // roll inwards towards the thumb when the hand is relaxed.
   const len=[.068,.086,.095,.084][j]*h
   const z=(j-1.5)*.029*h,spread=z*(wave?.46:.10)
   const r=[.013,.0145,.015,.015][j]*h
   const curl=sign*(wave?.006:.024-.004*j)
   profile(0,0,z,[[-len,0,0,spread,skinTone,-curl],
    [-len+.011,r*.84,r*.84,spread*.92,skinTone,-curl*.79],
    [-len*.49,r,r,spread*.5,skinTone,-curl*.22],
    [.004,r*1.09,r*1.09,0,skinTone,0]],skinTone,wave?10:8)
  }
  joint(lower)
  if(dress||i===0){
   profile(0,0,0,[[-.257,.056,.058],[-.246,.059,.06],[-.224,.058,.06],[-.219,.052,.054]],dress?trim:0x282634,9)
   if(seller)oval(0,-.206,0,.064,.012,.064,0x098581,0,7)
   if(!dress)oval(-sign*.055,-.236,0,.013,.035,.035,trim)
  }
  joint(bones.push(p.legs[i])-1)
  profile(0,0,0,[[-.424,.074,.085],[-.364,.091,.099],[-.252,.099,.11],[-.119,.113,.126],[.023,.119,.131],[.077,.094,.091]],seller?skinTone:pants,10)
  joint(bones.push(p.knees[i])-1)
  profile(0,0,0,[[-.369,.049,.057],[-.263,.066,.069],[-.158,.085,.093,-.009],[-.085,.087,.092],[.013,.093,.098],[.063,.057,.065]],seller?skinTone:pants,9)
  if(!seller)profile(0,0,0,[[-.317,.068,.076],[-.303,.074,.079],[-.265,.074,.078]],shirt%2?0x28647a:0x43526a,9)
  joint(bones.push(p.feet[i])-1)
  const shoe=seller?0xa74922:!p.role?p.style50.shoe:[0x953724,0xffdea0,0x0e4950,0xa52a41][shirt%4]
  profile(0,0,0,[[-.072,.08,.146,.045],[-.051,.098,.166,.048],[-.016,.094,.151,.041],[.01,.081,.097,-.004],[.048,.072,.077,-.014],[.067,.05,.064,-.022]],shoe,10,.77)
  profile(0,0,0,[[-.099,0,0],[-.098,.091,.161,.048],[-.079,.1,.17,.049],[-.06,.099,.168,.048]],seller?0x59231b:0xffe0ac,10,.73)
  // Flat woven laces need only the upward facing strip.
  for(let k=0;k<3;k++)profile(0,.037-k*.018,.066+k*.031,[[-.008,.046,.01],[.008,.046,.01]],seller?trim:0xffefe1,5,.51)
 }
 if(p.pack50){
  // Keep the backpack on its spring joint, with a woven rear pocket.
  joint(bones.push(p.pack50)-1)
  profile(0,0,-.267,[[.865,0,0],[.88,.182,.103],[.926,.222,.131],[1.234,.234,.142],[1.359,.207,.12],[1.415,.142,.094],[1.429,0,0]],0xc94424,16,.57)
  profile(0,0,-.284,[[1.17,.228,.129],[1.193,.242,.15],[1.317,.234,.144],[1.381,.185,.108],[1.401,.151,.093]],0xf56828,16,.64)
  profile(0,0,-.284,[[1.175,.231,.135],[1.193,.245,.156],[1.21,.245,.155]],0xffbb4e,16,.64)
  profile(0,0,-.38,[[.925,.105,.041],[.94,.159,.065],[1.07,.156,.067],[1.096,.134,.058]],0xffffff,16,.6,2)
  for(const s of [-1,1]){
   block(.117*s,1.207,-.424,.041,.207,.035,0x7b3524,.007)
   block(.117*s,1.183,-.448,.056,.063,.025,0xffc252,.005)
   block(.117*s,1.185,-.464,.032,.035,.014,0x692a1e,.003)
   profile(.203*s,0,-.282,[[.932,.035,.071],[.974,.056,.082],[1.119,.058,.083],[1.138,.048,.08]],0x983223,9,.57)
  }
 }
 const m=new T.SkinnedMesh(finish(true),tailoring55())
 const uv=m.geometry.attributes.uv,{start,count}=m.geometry.userData.portrait
 for(let i=start;i<start+count;i++)uv.setXY(i,uv.getX(i)*.5+(face%2)*.125,uv.getY(i)*.5+(face<2?.1:0))
 m.geometry.userData.face54=face
 m.geometry.userData.build57=build
 expression51(m,p.head,skin*7+shirt+hair)
 m.bind(new T.Skeleton(bones,bones.map(()=>new T.Matrix4())),new T.Matrix4())
 m.renderOrder=-3;m.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),1.58);m.receiveShadow=true
 const update=m.updateMatrixWorld
 m.updateMatrixWorld=function(force){
  update.call(this,force)
  if(this.visible)this.bindMatrixInverse.elements[13]+=(this.userData.raise||0)/this.parent.scale.y
 }
 p.root.add(m)
 return m
}

// A pooled body shell. The original independently animated door, step,
// lights, contact shadow and steering remain in the traffic simulation.
function chapa50(){
 const {oval,profile,block,finish,coach}=surface50()
 const enamel=0xffecd0,petrol=0x037777,rubber=0x192336,chrome=0xb0b9ae
 block(0,.698,0,1.62,.766,3.38,enamel,.084)
 block(0,.612,0,1.635,.166,3.399,petrol,.017)
 block(0,.462,0,1.633,.034,3.386,0x307976)
 block(0,.299,0,1.36,.16,3.13,rubber,.042)
 block(0,1.487,-.125,1.574,.928,3.003,0x152738,.077)
 profile(0,0,0,[[1.91,.79,1.55,-.09],[1.965,.817,1.602,-.083],[2.09,.799,1.55,-.089],[2.15,.73,1.49,-.089],[2.189,.59,1.36,-.089],[2.19,0,0]],petrol,24,.23)
 block(0,1.918,1.44,1.534,.055,.24,rubber,.019)
 block(0,1.813,1.493,1.035,.24,.093,rubber,.026)
 block(0,1.802,1.54,1.005,.188,.027,0xffbe42)
 // Sloped front pillars, recessed glazing, clips, mirrors and wheel arches.
 for(const j of [-1,1]){
  profile(j*.732,0,0,[[1.02,.063,.065,1.586],[1.924,.044,.064,1.374]],enamel,8)
  block(j*.774,1.46,.565,.05,.94,.109,enamel)
  block(j*.791,1.489,-1.495,.035,.883,.16,enamel)
  for(const k of [-1,0,1]){
   if(j===1&&!k)continue
   const z=k*.956-.083
   block(j*.787,1.49,z,.032,.837,.91,enamel)
   block(j*.815,1.5,z,.034,.768,.843,rubber)
   coach(k===1?3:k+1,j*.85,1.525,z,.776,.678,j*pi/2)
  }
  block(j*.796,1.114,0,.046,.128,3.017,petrol)
  block(j*.824,1.412,1.169,.298,.044,.055,rubber)
  block(j*.952,1.537,1.181,.093,.307,.217,rubber,.042)
  block(j*.952,1.541,1.066,.074,.258,.014,chrome)
  block(j*.691,.814,1.671,.113,.224,.126,0xff8616)
  block(j*.529,.801,1.695,.32,.211,.093,rubber)
  block(j*.529,.806,1.739,.268,.172,.035,0xffe09a)
  block(j*.53,.81,1.76,.204,.103,.009,0xfffbe2)
  block(j*.627,.755,-1.679,.185,.404,.063,0xb72b19)
  block(j*.627,.856,-1.713,.175,.106,.012,0xffaf12)
  block(j*.333,1.469,-1.634,.626,.68,.039,0x244052)
  block(j*.329,1.128,1.629,.553,.021,.022,rubber,.005,j*.13)
  block(j*.322,1.126,1.621,.027,.157,.023,rubber,.004,-j*1.06)
  for(const end of [-1,1]){
   const z=end*1.109
   for(const [offset,radius,height,tone] of [[.76,.34,.23,0x16202e],[.871,.238,.024,0x30313e],[.89,.192,.025,chrome],[.913,.109,.025,0x455363],[.928,.065,.019,0xbdc6c4]]){
    profile(j*offset,.325,z,[[-height/2,0],[-height/2,radius*.926],[-height*.35,radius],[height*.34,radius],[height/2,radius*.934],[height/2,0]],tone,18,1,0,-pi/2)
   }
   for(let i=0;i<6;i++)oval(j*.916,.325+.141*sin(i*pi/3),z+.141*cos(i*pi/3),.012,.022,.022,rubber,0,5)
  }
  block(0,.437,j*1.685,1.61,.166,.149,rubber,.045)
  block(0,.443,j*1.762,.415,.112,.019,j===1?enamel:gold)
  coach(4,0,.444,j*1.778,.411,.107,j===1?0:pi)
 }
 block(0,.803,1.693,.799,.29,.116,rubber,.028)
 for(let j=-1;j<=1;j++)block(0,.805+.065*j,1.759,.741,.016,.012,0x939f9f)
 oval(0,.805,1.768,.073,.073,.016,chrome)
 oval(0,.805,1.786,.051,.052,.012,petrol)
 block(0,1.097,1.523,1.504,.081,.247,rubber,.018)
 // Rolled sills, wheel brows, bezels and the luggage rack reuse the body batch.
 for(const side of [-1,1]){
  for(const end of [-1,1]){
   const z=end*1.109
   profile(side*.828,.326,z,[[-.005,.37],[.026,.374],[.036,.344],[.032,.318]],0x202934,20,1,0,-side*pi/2)
   profile(side*.941,.325,z,[[-.004,.067],[.003,.053],[.004,0]],petrol,10,1,0,-pi/2)
  }
  block(side*.826,.396,0,.045,.081,1.448,0x3a4550)
  block(side*.831,.733,0,.024,.029,3.124,0xf6a12d)
  block(side*.836,.929,.788,.035,.048,.22,0x384450)
  block(side*.844,1.461,.475,.023,.742,.038,chrome)
  for(const k of [-1,0,1]){
   if(side===1&&!k)continue
   const z=k*.956-.083
   block(side*.887,1.788,z,.012,.041,.759,0x97bcb4)
   block(side*.88,1.517,z-.321,.01,.64,.02,chrome)
  }
  block(side*.519,.922,1.743,.408,.029,.058,chrome)
  block(side*.526,.689,1.732,.363,.026,.044,chrome)
  block(side*.716,.81,1.749,.078,.186,.044,0xff962d)
  block(side*.534,.802,1.771,.014,.148,.012,chrome)
  block(side*.538,.453,1.755,.227,.076,.044,0x324054,.016)
  block(side*.538,.454,1.786,.148,.046,.023,0xffdb91)
  block(side*.462,1.962,1.585,.179,.056,.047,0xf8b340)
  block(side*.578,2.285,-.255,.037,.046,2.374,0x243942)
  for(const z of [-1.39,-.61,.149,.906]){
   block(side*.573,2.196,z,.053,.196,.052,0x233646)
   block(side*.57,2.275,z,.043,.019,.064,chrome)
  }
 }
 for(let j=0;j<5;j++)block(0,2.218,.873-j*.562,1.208,.041,.058,rubber)
 for(const [x,z,w,h,d,c] of [[-.279,-.63,.539,.302,1.23,0x92472a],[.256,-.572,.513,.376,.98,0x1a5563],[.15,.26,.687,.232,.531,0xe4953f]]){
  block(x,2.227+h/2,z,w,h,d,c,.074)
  for(const side of [-1,1]){
   block(x+side*w*.276,2.242+h/2,z,.045,h+.017,d+.032,0x41312a,.014)
   block(x+side*w*.276,2.224+h*.6,z+d/2+.019,.049,.049,.012,0xe39c47)
  }
 }
 block(0,1.005,1.685,1.338,.033,.055,chrome)
 block(0,.561,1.706,1.48,.022,.031,0xf4ab3a)
 block(0,.345,1.699,1.311,.056,.072,chrome)
 block(0,.271,1.112,1.46,.132,.247,0x202334,.032)
 block(0,.291,1.46,1.434,.119,.322,0x1b2233,.031)
 // Driver inside the recess, with a cap, hands and steering wheel.
 oval(-.328,1.214,1.402,.222,.19,.051,0xf37631)
 profile(-.326,1.305,1.412,[[0,.045,.025],[.037,.105,.063],[.11,.131,.076],[.19,.132,.074],[.257,.116,.06],[.31,.013,.012]],0x985333,16,1,-2)
 oval(-.326,1.414,1.49,.02,.02,.013,0x87432a)
 for(const side of [-1,1]){
  oval(-.326+.128*side,1.426,1.422,.027,.04,.019,0x964e30)
  block(-.326+.082*side,1.309,1.451,.118,.047,.019,0xffdd8a,.004,side*.61)
  oval(-.326+.151*side,1.204,1.472,.042,.045,.065,0x975239)
 }
 oval(-.326,1.592,1.42,.149,.087,.099,0x244560)
 oval(-.326,1.568,1.491,.158,.016,.076,0x356970)
 for(const j of [-1,1]){
  oval(-.326+j*.139,1.241,1.546,.042,.049,.043,0xaa5c3c)
 }
 oval(-.326,1.617,1.51,.024,.019,.009,0xf9aa33)
 oval(-.326,1.206,1.531,.166,.068,.018,rubber)
 const m=new T.Mesh(finish(),cloth50())
 m.renderOrder=-2
 // A slanted, single-pass tinted windscreen, lighter along its top edge.
 const glassGeometry=new T.BufferGeometry()
 glassGeometry.setAttribute('position',new T.Float32BufferAttribute([-.72,1.102,1.634,.72,1.102,1.634,.701,1.938,1.434,-.701,1.938,1.434],3))
 glassGeometry.setAttribute('color',new T.Float32BufferAttribute([.05,.18,.22,.37,.45,.54,.17,.49,.69,1,.59,.27],3))
 glassGeometry.setIndex([0,1,2,0,2,3])
 const glass=new T.Mesh(glassGeometry,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.28,depthWrite:false}))
 glass.material.onBeforeCompile=s=>{
  s.uniforms.skyTile=coastalTile;s.uniforms.night51=eveningLight
  s.vertexShader='varying vec2 skyUv;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 w=(modelMatrix*vec4(position,1.)).xyz;
   vec3 ray=reflect(normalize(w-cameraPosition),normalize(mat3(modelMatrix)*vec3(0.,.24,1.)));
   skyUv=ray.xy*vec2(.52,.77);`)
  s.fragmentShader='varying vec2 skyUv;uniform sampler2D skyTile;uniform float night51;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 u=skyUv;
   float cloud=smoothstep(.42,.8,texture2D(skyTile,u).r);
   outgoingLight+=vec3(.86,.48,.33)*cloud*(1.-night51);
   outgoingLight*=1.-.58*night51;
   #include <opaque_fragment>`)
 }
 m.add(glass)
 // Soft contact occlusion also stays visible over wet, bright asphalt.
 const patch=contactPatch38(m,3.62,5.72)
 patch.position.y=.024
 const stripe=contactPatch38(m,2.85,4.96)
 stripe.position.y=.026
 const g=new T.PlaneGeometry(.973,.182),uv=g.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setY(i,.805+.19*uv.getY(i))
 g.setAttribute('color',new T.Float32BufferAttribute(Array(12).fill(1),3))
 const sign=new T.Mesh(g,new T.MeshBasicMaterial({map:cloth50().map}));sign.position.set(0,1.803,1.556);m.add(sign)
 return m
}
// Restore the original surface outside the district and on low graphics.
// Distant people retain the inexpensive original rig.
// Hands use the same step phase as the shoulder. The wrist trails
// the arm, and the grip closes progressively when running.
function gesture56(p,seller){
 const beat=(mode==='streetChat'?performance.now()*.001:game.seconds)*6.5
 for(let i=0;i<2;i++){
  const {bend,wrist,fingers}=p.body.userData.hands56[i]
  const e=p.elbows[i],sign=i?1:-1
  bend.rotation.x=e.rotation.x*.5
  if(seller&&i===0){
   wrist.rotation.set(-.115,.36,.31)
   fingers.rotation.z=.58
  }else if(seller){
   let lift=clamp((-e.rotation.x-.89)/.72,0,1)
   lift=lift*lift*(3-2*lift)
   wrist.rotation.set(-.12-lift*(.32-.079*cos(beat)),-.29-.75*lift,-.29+lift*(.29+.31*sin(beat-.37)))
   fingers.rotation.z=-.56+lift*(.51+.042*sin(beat-.83))
  }else{
   const angle=e.rotation.x,lag=p.body.userData.swing56||0
   const open=clamp((-angle-.94)*2.2,0,1)
   wrist.rotation.set(.024+sign*lag+.09*angle+.087*open*sin(beat),-sign*(.14+.49*open),-sign*(.068+.15*open*sin(beat-.32)))
   fingers.rotation.z=-sign*(.18+.16*clamp(-angle,0,1)+.31*(p.body.userData.run56||0))*(1-.85*open)
  }
 }
}
// Street chat uses its own lens. Never overwrite the player's camera,
// heading, collision position or field of view to frame a conversation.
let guest57=null
const lens57=new T.PerspectiveCamera(43,1,.34,155)
function conversation57(){
 return mode==='streetChat'&&quality>0&&speaker?.root?.visible&&
  (speaker.corner40||cityPeople.includes(speaker))&&!building&&!submerged?speaker:null
}
function renderStreet57(){
 const p=conversation57()
 if(guest57&&guest57!==p&&!active50&&!locals57)pedestrian50(guest57,false)
 guest57=p
 if(!p){renderer.render(scene,camera);return}
 if(!active50&&!locals57)pedestrian50(p,true)
 const scale=p.root.scale.y
 const eye=p.root.position.y+1.78*scale+(p.skin50?.userData.raise||0)
 const {x,z}=p.root.position
 const angle=p.root.rotation.y+.11
 const aspect=camera.aspect,wide=aspect>=1.16
 const radius=scale*(wide?2.04:Math.max(1.98,1.21/aspect))
 lens57.position.set(x+radius*sin(angle),eye-.03,z+radius*cos(angle))
 lens57.lookAt(x,eye-(wide?.192:.39)*scale,z)
 lens57.setViewOffset(aspect,1,wide?.225*aspect:0,wide?0:.048,aspect,1)
 const player=hero.root.visible,arms=sleeves.visible
 hero.root.visible=false;sleeves.visible=false
 try{renderer.render(scene,lens57)}
 finally{hero.root.visible=player;sleeves.visible=arms}
}
function pedestrian50(p,on){
 if(!p)return
 const pos=p.root.position
 const distance=(pos.x-game.x)**2+(pos.z-game.z)**2
 const range=quality===2?8:6.5
 const close=!!(on&&p.root.visible&&(mode==='streetChat'&&speaker===p||distance<(range+(p.body.userData.styled50?1:0))**2))
 contacts55(p,on&&active50)
 const far=!!(on&&!close&&p.root.visible&&p!==hero&&!p.corner40)
 if((close||far)&&p.identity57!==p.day?.name){
  if(p.skin50)retire57(p)
  if(p.far55){
   p.far55.removeFromParent();p.far55.skeleton.dispose();p.far55.geometry.dispose()
   p.far55=null;p.body.visible=true;p.body.userData.far55=false
  }
  p.identity57=p.day?.name
 }
 if(far&&!p.far55)p.far55=walker55(p)
 if(p.far55&&far!==!!p.body.userData.far55){
  p.body.userData.far55=far
  p.far55.visible=far;p.body.visible=!far
 }
 if(close&&!p.skin50){
  p.skin50=figure50(p)
  p.old50=[]
  p.body.traverse(o=>{if(o.isMesh&&o.visible&&o!==p.tray40)p.old50.push(o)})
 }
 if(!p.skin50)return
 const ax=Math.abs(pos.x)
 const walk52=ax>=3.21&&ax<4.74&&(pos.z>84.98&&pos.z<102||pos.z>67.33&&pos.z<81.19)||pos.x>=4.74&&pos.x<12.94&&pos.z>=89&&pos.z<91.34
 if(active50&&close&&(ax<3.21||walk52)&&pos.z>65&&pos.z<102&&pos.y<.1){
  const y=walk52?.079:ax>2.78?.124:.046
  p.shade.position.y=y+.006
  p.spot.position.y=(y+.004)/p.root.scale.y
  // Leave the root (and all collision coordinates) intact.
  p.skin50.userData.raise=y
 }else{
  p.spot.position.y=.048
  p.skin50.userData.raise=0
 }
 if(close&&p.corner40==='stall'){
  // Keep the left palm under the lip of the basket during the greeting.
  p.arms[0].rotation.z=-.16;p.arms[0].rotation.x=-.39;p.elbows[0].rotation.x=-.97
  p.tray40.position.set(0,.898,.412)
 }else if(p.tray40)p.tray40.position.set(0,.94,.49)
 if(close)gesture56(p,p.corner40==='stall')
 if(p.body.userData.styled50===close)return
 p.body.userData.styled50=close;p.skin50.visible=close
 for(const part of p.old50)part.visible=!close
}
// The south and west city batches use world coordinates and have very
// loose bounding spheres. Omit only static batches entirely outside Beira.
// Layers are restored on exit, including when loading a different save.
const remote50=[]
function horizon50(on){
 if(!on){
  for(const m of remote50)m.layers.enable(0)
  remote50.length=0;seaQuality()
  return
 }
 for(const m of scene.children){
  if(!m.isInstancedMesh||m.userData.north||(m.material!==leaf38&&(m.material!==mat||m.count<100))||m.layers.mask!==1||m.instanceMatrix.usage!==T.StaticDrawUsage)continue
  if(!m.boundingBox)m.computeBoundingBox()
  const {min,max}=m.boundingBox
  if(max.z<30||max.x< -35||min.x>40){m.layers.disable(0);remote50.push(m)}
 }
}
let active50=false,foliage51=null,locals57=false
function macuti50(reset=false){
 const on=!reset&&quality>0&&game?.area===16&&!building&&!submerged&&mode!=='create'
 if(active50&&!on&&game?.area===16&&beiraWeather)setDistrictLight()
 tideLight53(on)
 if(foliage51)foliage51.visible=on
 // Outside Beira, reserve the portrait models for the conversation camera.
 // The walking view pays no additional skeleton or material cost.
 const town=!reset&&!on&&!!conversation57()
 if(!on&&!active50&&!locals57&&!town)return
 locals57=town
 for(const p of grounded55){
  p.spot.layers.enable(0);p.shade.layers.enable(0)
 }
 grounded55.length=0
 if(!on&&contactBatch55)contactBatch55.visible=false
 if(active50!==on)horizon50(on)
 active50=on
 if(on)ocean.geometry=shelfMesh55??(shelfMesh55=shelf55())
 for(const p of cast40)pedestrian50(p,on||town)
 for(const p of cityPeople)pedestrian50(p,on||town)
 pedestrian50(hero,on)
 for(const p of people)if(p.skin50||p.far55||p.root.position.z>60)pedestrian50(p,on)
 for(const v of cityFleet){
  pedestrian50(v.passenger,on);pedestrian50(v.exit49,on)
  const high=on&&v.model.visible&&v.model.position.distanceToSquared(camera.position)<324
  if(high&&!v.skin50){
   v.skin50=chapa50();v.model.add(v.skin50)
   v.old50=v.model.children.filter(o=>o.isInstancedMesh||o.isMesh&&o!==v.skin50&&o.material!==contact38)
  }
  if(v.skin50){
   v.skin50.visible=high
   for(const m of v.old50)m.visible=!high
  }
 }
}

function shore50(trees){
 const {profile,oval,block,finish}=surface50()
 const ivory=0xffefd3,vermilion=0xdd4024,slate=0x16304a
 const x=-13,z=75
 for(let i=0;i<6;i++){
  const a=1.62-i*.114,y=1.75*i
  profile(x,y,z,[[0,a],[1.75,a-.114]],i%2?vermilion:ivory,32)
  for(const angle of [.92,2.39,4.06,5.57]){
   const u=sin(angle),v=cos(angle)
   block(x+u*(a-.052),y+.88,z+v*(a-.052),.353,.66,.105,slate,.014,0,angle)
   block(x+u*a,y+.525,z+v*a,.44,.057,.19,ivory,.009,0,angle)
  }
 }
 for(const [h,r,s,k,c] of [[0,1.84,1.64,.45,ivory],[10.17,.96,1.56,.41,ivory],[10.56,1.59,1.59,.125,vermilion],[10.68,.91,.91,.51,slate],[11.16,.86,.86,.95,0xffbd44],[12.11,1.1,1.1,.11,vermilion],[12.22,1.08,.11,.66,vermilion],[12.88,.056,.044,1.2,slate]]){
  profile(x,h,z,[[0,0],[0,r],[k,s],[k,0]],c,28)
 }
 for(let i=0;i<18;i++){
  const a=i*pi/9,u=sin(a),v=cos(a)
  block(x+1.492*u,11.06,z+1.492*v,.04,.79,.04,vermilion)
  for(const h of [10.93,11.45])block(x+1.468*u,h,z+1.468*v,.543,.046,.047,vermilion,.005,0,a)
  if(!(i%2))block(x+.86*u,11.634,z+.86*v,.064,.99,.063,slate)
 }
 // Radio facade, wooden framing, terracotta planters and flowering vines.
 for(let i=0;i<12;i++){
  const z=85.18+i*.36,c=i%2?0xf18a21:0xffcb55
  block(4.04,3.237,z,1.31,.073,.365,c,.007,.245)
  oval(3.419,3.037,z,.038,.18,.209,c)
 }
 for(let i=0;i<3;i++){
  const z=85.67+i*1.33
  for(const j of [-1,1]){
   block(4.39,1.8,z+j*.495,.104,2.11,.062,0x7b4129)
   block(4.39,1.81+j*.98,z,.106,.079,1.04,0x793b25)
  }
  block(4.374,1.76,z,.081,1.94,.041,0x9d512d)
  block(4.37,2.128,z,.084,.065,1.02,0xa86439)
  block(4.32,.78,z,.38,.083,1.18,ivory)
 }
 for(const [px,pz] of [[4.19,88.66],[4.24,85.15],[-3.93,91.38]]){
  profile(px,0,pz,[[.017,.164],[.38,.262],[.428,.3],[.48,.294],[.48,0]],0xb9532d)
  profile(px,0,pz,[[.32,.255],[.368,.265]],0xffad49)
  for(let j=0;j<11;j++){
   const a=j*2.4
   oval(px+.122*sin(a),.622+.077*sin(3*a),pz+.122*cos(a),.084,.267,.067,[0x207347,0x7fa52a,0x398b45][j%3],.82,6,a)
   if(j%2)oval(px+.134*sin(a),.85+.1*sin(a*5),pz+.129*cos(a),.083,.056,.08,0xf23b59,0,6)
  }
 }
 // The solid core remains visible at distance, behind the foliage.
 for(const [u,h,v,tone] of trees)oval(u,h,v,.701,.602,.65,tone,.21,7)
 canopy51(trees)
 varandas52()
 // Sidewalk paving and the seafront balustrade.
 for(let i=0;i<32;i++){
  const pz=84.8+i*.52
  block(3.923,.013,pz,1.387,.034,.507,i%3?0xc99266:0xd09a6c,.004)
 }
 for(let i=0;i<8;i++){
  const pz=85.55+i*2
  block(-15.28,.65,pz,.25,1.32,.25,ivory)
  block(-15.28,1.32,pz,.33,.12,.33,ivory)
  block(-15.28,1.13,pz-1,.158,.15,2.01,ivory)
 }
 const mesh=new T.Mesh(finish(),new T.MeshLambertMaterial({vertexColors:true}))
 mesh.receiveShadow=mesh.castShadow=true;scene.add(mesh)
}
// Four states are painted once, at double resolution. The transparent
// areas let the underlying skin colour and vertex lighting show through.
function portraits51(c){
 for(let id=0;id<4;id++)for(let pose=0;pose<4;pose++){
  c.save();c.translate(128*pose+64*(id%2)+32,1024+128*(id>>1));c.scale(.5,.5)
  const fill=color=>{c.fillStyle=color;c.fill()}
  const line=(color,width)=>{c.strokeStyle=color;c.lineWidth=width;c.stroke()}
  const dot=(x,y,w,h,color)=>{
   c.beginPath();c.ellipse(x,y,w,h,0,0,pi*2);fill(color)
  }
  const smile=id===0,soft=id===2,open=pose>=2,lip=smile?'#85202e':soft?'#8f3432':'#562028'
  c.lineCap='round';c.lineJoin='round'
  for(const side of [-1,1]){
   c.save();c.scale(side,1)
   for(let k=0;k<5;k++)dot(34,156,21-k*3,19-k*2,'#ff714207')
   if(smile||id===3)for(const [x,y] of [[26,153],[35,154],[40,150],[30,149]])dot(x,y,.96,1.48,'#60201e90')
   c.save()
   c.translate(soft?-1:id===3?2:0,(id===1?5:0)+(pose===1?3:pose===2?-5-side*3:pose===3?-3+side*4:0))
   c.beginPath();c.moveTo(7,95);c.quadraticCurveTo(23,smile?70:84,32,82)
   c.quadraticCurveTo(39,84,44,95);c.quadraticCurveTo(34,86,29,88)
   c.quadraticCurveTo(22,88,11,id===1?104:99);c.quadraticCurveTo(7,101,7,95);fill('#321621')
   c.restore()
   c.translate(0,124);c.scale(soft?.92:1,id===1?.72:id===3?.87:1);c.translate(0,-124)
   c.beginPath();c.moveTo(9,113);c.quadraticCurveTo(24,88,39,110);line('#3a132655',2.7)
   if(pose===1){
    c.beginPath();c.moveTo(8,125);c.quadraticCurveTo(22,145,42,121);line('#2c1121',4)
   }else{
    c.beginPath();c.moveTo(7,130);c.bezierCurveTo(11,99,31,101,39,118)
    c.bezierCurveTo(36,142,18,149,7,130);fill('#ffefda')
    c.save();c.clip()
    const pupil=21+side*((soft?2:smile?-1:0)+(pose===2?-5:pose===3?5:0))
    dot(pupil,122,11,19,'#220f19');dot(pupil,124,9,16,id===3?'#693a23':'#9a5325')
    dot(pupil,120,7.8,14,'#1e1020')
    dot(pupil-side*3.4,114,2.7,4.4,'#fffbe1');dot(pupil+side*4,130,1.4,2.1,'#ffd18b')
    c.restore()
    c.beginPath();c.moveTo(7,131);c.bezierCurveTo(7,108,23,96,38,114)
    c.lineTo(smile||soft?45:40,110);c.lineTo(39,122);c.bezierCurveTo(31,107,17,103,7,131);fill('#240f1a')
    if(smile||soft){c.beginPath();c.moveTo(34,113);c.lineTo(40,105);line('#240f1a',1.6)}
    c.beginPath();c.moveTo(9,133);c.quadraticCurveTo(24,152,39,121);line('#4c192099',1.6)
   }
   c.restore()
  }
  dot(0,176,8,3,'#52121043')
  c.save();c.translate(0,203);c.scale((smile?1.08:soft?.96:.85)*(pose===1?.54:pose===3?1.13:1),pose===3?.69:1)
  const end=pose===1?2:smile?-6:id===1?3:0,depth=pose===1?26:open?29:smile?17:11
  c.beginPath();c.moveTo(-22,end);c.bezierCurveTo(-9,1,-8,-8,0,-3)
  c.bezierCurveTo(8,-8,9,1,22,end);c.bezierCurveTo(12,depth+6,-12,depth+6,-22,end);fill(lip)
  c.beginPath();c.moveTo(-21,end);c.quadraticCurveTo(0,5,21,end)
  c.quadraticCurveTo(0,pose===1?36:open?41:smile?21:7,-21,end);fill('#38131d')
  if(open||smile&&pose!==1){
   c.beginPath();c.moveTo(-17,end+2);c.quadraticCurveTo(0,6,17,end+2)
   c.quadraticCurveTo(0,open?16:14,-17,end+2);fill('#fff5de')
  }
  if(open||pose===1)dot(0,17,7,3,'#c9464d')
  c.beginPath();c.moveTo(-7,depth*.68);c.quadraticCurveTo(0,depth*.68+4,6,depth*.68);line('#ffad8e9c',2.3)
  c.restore();c.restore()
 }
}
// Reuse four atlas columns independently above and below the nose.
// Moving the eyes never resets a vowel or requires another draw.
let mouth57=0
function viseme57(text){
 if(/[.!?…,:;]$/.test(text))return 0
 if(/[ouóòôõú]/i.test(text))return 1
 if(/[aáàãâ]/i.test(text))return 2
 if(/[eiéêí]/i.test(text))return 3
 return /[bmp\s]/i.test(text)?0:3
}
function expression51(mesh,head,seed){
 const uv=mesh.geometry.attributes.uv
 const {start,count,split}=mesh.geometry.userData.portrait
 const base=uv.array.slice(start*2,(start+count)*2)
 uv.setUsage(T.DynamicDrawUsage)
 let eye=0,lip=0
 head.userData.speak51=(time,talk)=>{
  if(!mesh.visible)return
  const phase=(time+seed*.413)%(3.35+.13*(seed%7))
  const blink=phase<.113||seed%3===1&&phase>.27&&phase<.364
  const focus=mode==='streetChat'&&speaker?.head===head
  const scan=(time+seed*.79)%5.17
  const gaze=blink?1:scan>.75&&scan<(focus?1.09:1.64)?2:scan>3.19&&scan<(focus?3.48:3.98)?3:0
  const voice=focus?mouth57:talk?[0,2,3,0,1,3,2,3,0,0,1,2][Math.floor(Math.abs(time)*9)%12]:0
  if(eye===gaze&&lip===voice)return
  const from=lip===voice?split:start,to=eye===gaze?split:start+count
  for(let i=from;i<to;i++)uv.setX(i,base[(i-start)*2]+.25*(i<split?voice:gaze))
  // Preserve changes from an earlier pose if the mesh was outside the frustum.
  const pending=uv.updateRanges.length
  uv.clearUpdateRanges()
  uv.addUpdateRange(pending?start*2:from*2,pending?count*2:(to-from)*2)
  uv.needsUpdate=true
  eye=gaze;lip=voice
 }
}
// Both poses share one mesh with the watch and sleeve. The closed grip
// wraps around the tool's tilted handle in the same local coordinates.
function hands51(arm,i,grip){
 const {oval,profile,block,finish,sweep56}=surface50()
 const skin=skins[game.skin],sleeve=fabricFor(game)
 sweep56([[0,0,.29,.064],[0,0,.069,.064],[0,0,.004,.061],[0,0,-.012,.06],[0,0,-.019,.046]],sleeve,14)
 sweep56([[0,0,-.005,.062],[0,0,-.014,.061],[0,0,-.016,.055]],0xfab545,14)
 sweep56([[0,0,.005,.052],[0,0,-.047,.049,.047],[0,0,-.103,.039,.034],[0,0,-.132,.038,.033],
  [i*.003,0,-.155,.046,.034],[i*.006,.001,-.181,.05,.031],[i*.007,.004,-.2,.045,.024],
  [i*.007,.002,-.211,.032,.012],[i*.007,0,-.214,0]],skin,14)
 if(i<0){
  sweep56([[0,0,-.088,.041,.038],[0,0,-.093,.045,.041],[0,0,-.12,.044,.04],[0,0,-.124,.04,.037]],0x04686b,14)
  profile(0,.038,-.106,[[-.007,.025],[.006,.026],[.01,.023],[.01,0]],0xfcbf59,16)
  profile(0,.048,-.106,[[0,.021],[.001,.021],[.001,0]],0x132f3a,16)
  for(let k=0;k<12;k++){
   const a=pi*k/6
   block(.017*sin(a),.0495,-.106+.017*cos(a),.0013,.001,.003,0xf7cca2,.0003,0,a)
  }
  block(.003,.0505,-.111,.0018,.0015,.014,white,.0002,0,-.55)
  block(-.004,.0505,-.107,.010,.0015,.002,0xffb64a,.0002,0,-.3)
 }
 for(let j=0;j<4;j++){
  const r=[.013,.0132,.012,.0106][j],len=[.075,.082,.076,.058][j]
  if(grip){
   const y=.033-j*.023,x=.23*(y-.065)
   sweep56([[.02,y*.48,-.17,r*1.25],[x+.042,y,-.196,r*1.18],[x+.031,y,-.224,r],
    [x+.009,y,-.234,r],[x-.012,y,-.231,r*.96],[x-.024,y,-.217,r*.78],[x-.027,y,-.209,0]],skin,8,true)
  }else{
   const x=i*((j-1.5)*.024+.006)
   sweep56([[x*.83,.004,-.178,r*1.31],[x,.009,-.201,r*1.08,r*1.2,1.09],
    [x*1.11,.006-j*.002,-.192-len*.54,r,r,.96],
    [x*1.15,-.008-j*.003,-.192-len*.83,r*.94],
    [x*1.13,-.023-j*.003,-.191-len*.96,r*.82],
    [x*1.1,-.032-j*.003,-.19-len,0]],skin)
  }
 }
 if(grip){
  sweep56([[-.015,0,-.141,.022],[-.038,.009,-.17,.021],[-.039,.024,-.198,.018],
    [-.03,.035,-.22,.016],[-.013,.038,-.235,.014],[-.002,.039,-.24,0]],skin,10,true)
 }else{
  sweep56([[-i*.02,-.005,-.135,.018],[-i*.038,-.006,-.158,.022],
   [-i*.052,-.011,-.181,.017],[-i*.06,-.019,-.202,.015],[-i*.059,-.028,-.215,.012],[-i*.057,-.034,-.223,0]],skin,10,true)
 }
 const mesh=new T.Mesh(finish(),new T.MeshLambertMaterial({vertexColors:true}))
 mesh.userData.grip56=grip
 arm.add(mesh)
}

// Hand-painted leaf clusters. One atlas and one draw for the whole bank.
// Geometry is part of the region and is released with the other north meshes.
function canopy51(trees){
 let seed51=34563
 const random=()=>((seed51=Math.imul(seed51,1664525)+1013904223|0)>>>0)/4294967296
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512
 const c=canvas.getContext('2d')
 function leaf(x,y,angle,length,width,colour,glint){
  c.save();c.translate(x,y);c.rotate(angle);c.fillStyle=colour
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-width,-length*.6,0,-length)
  c.quadraticCurveTo(width,-length*.5,0,0);c.fill()
  c.fillStyle=glint;c.beginPath();c.moveTo(0,0)
  c.quadraticCurveTo(-width*.8,-length*.6,0,-length);c.lineTo(0,0);c.fill()
  c.restore()
 }
 for(let t=0;t<2;t++){
  c.save();c.translate(512*t,0)
  const greens=t?['#124542','#1a6657','#3c803f','#72a037']:['#164e36','#29704a','#538e32','#7aa534']
  for(let j=0;j<13;j++){
   const a=(j-6)*.216
   const x=256+sin(a)*191,y=279-cos(a)*203
   c.strokeStyle='#5a4229';c.lineWidth=4
   c.beginPath();c.moveTo(256,452);c.quadraticCurveTo(252+sin(a)*62,255,x,y);c.stroke()
   for(let k=0;k<10;k++){
    const u=.26+.072*k
    const px=256+(x-256)*u*u,py=452+(y-452)*u
    const i=Math.min(3,Math.floor(2*u+random()*1.9))
    leaf(px,py,a+(k%2?1:-1)*(.4+.85*random()),48+random()*38,26+random()*16,greens[i],'#d2ef791f')
   }
  }
  if(t)for(let k=0;k<24;k++){
   const x=100+random()*303,y=102+random()*164
   for(let i=0;i<3;i++)leaf(x,y,2.09*i+k,15+random()*16,15+random()*16,['#c61954','#ff3561','#fd7340'][i],'#ffce7044')
   c.fillStyle='#ffe58c';c.beginPath();c.arc(x,y,4,0,2*pi);c.fill()
  }
  c.restore()
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const positions=[],colors=[],uv=[],indices=[]
 function spray(x,y,z,w,h,yaw,roll,t,light){
  const base=positions.length/3
  for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]]){
   const u=(a-.5)*w,v=(b-.5)*h,dx=u*cos(roll)-v*sin(roll)
   positions.push(x+dx*cos(yaw),y+u*sin(roll)+v*cos(roll),z+dx*sin(yaw))
   uv.push((t+.015+.97*a)*.5,.015+.97*b)
   const s=light*(.58+b*.55)
   colors.push(s*1.08,s,s*.97)
  }
  indices.push(base,base+1,base+2,base,base+2,base+3)
 }
 for(const [x,y,z] of trees){
  for(let j=0;j<6;j++){
   const a=j*2.4+x
   const h=j<3?-.22+random()*.19:.18+random()*.36
   spray(x+.556*sin(a),y+h,z+.561*cos(a),1.07+random()*.47,.99+random()*.38,-a,random()*2.4-1.2,0,.62+h*.91+random()*.21)
  }
 }
 // Bougainvillea tumbles over the ochre awning.
 for(let i=0;i<24;i++){
  const z=85+i*.19
  spray(3.59+.16*sin(i*2),3.34+sin(i*.47)*.19,z,.88,.79,-1.4+random()*.75,random()*6,i%3===0?0:1,1.08)
 }
 for(let i=0;i<12;i++){
  const a=i*2.42
  spray(4.31+.21*sin(a),1.96+.128*i,88.63+.24*cos(a),.72,.68,a,.54*sin(i),i%2,1.1)
 }
 for(let i=0;i<10;i++){
  const a=i*2.4
  spray(4.19+.14*sin(a),.77+random()*.32,88.66+.15*cos(a),.63,.58,a,.81*sin(i),i%2,1.18)
 }
 const g=new T.BufferGeometry()
 for(const [attr,data,n] of [['position',positions,3],['color',colors,3],['uv',uv,2]])g.setAttribute(attr,new T.Float32BufferAttribute(data,n))
 g.setIndex(indices)
 const material=new T.MeshBasicMaterial({vertexColors:true,map,side:T.DoubleSide,alphaTest:.46})
 material.onBeforeCompile=s=>{
  shadowFilter55(s)
  s.uniforms.time51=wind38;s.uniforms.dark51=eveningLight;s.uniforms.rain51=storm38
  s.vertexShader='uniform float time51,rain51;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   transformed.x+=(.015+.021*rain51)*uv.y*sin(time51*1.8+position.z*.84+position.x);
  `)
  s.fragmentShader='uniform float dark51;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   outgoingLight*=mix(vec3(1.12,1.,.88),vec3(.13,.21,.36),dark51);
   #include <opaque_fragment>
  `)
 }
 foliage51=new T.Mesh(g,material)
 foliage51.visible=false;foliage51.renderOrder=1
 foliage51.addEventListener('removed',function(){if(foliage51===this)foliage51=null})
 scene.add(foliage51)
}

// Varandas da Beira. The whole street shares one painted atlas. A local
// generator keeps the city's random stream (and pedestrian routes) intact.
function azulejo52(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1024
 const c=canvas.getContext('2d')
 let seed=527
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 function rect(x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
 function line(x,y,u,v,w,col){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()}
 function tile(i,paint){
  c.save();c.translate(256*(i%4),256*Math.floor(i/4))
  c.beginPath();c.rect(0,0,256,256);c.clip();paint();c.restore()
 }
 for(let i=0;i<4;i++)tile(i,()=>{
  const door=i===2
  rect(0,0,256,256,'#163e48')
  for(let j=0;j<32;j++){
   const d=Math.abs(j-17)
   rect(0,8*j,256,8,'rgb('+(103-4*d)+','+(151-5*d)+','+(154-4*d)+')')
  }
  for(let j=0;j<16;j++){
   const h=15+rand()*52
   rect(j*18,159-h,19,h+97,'#12344577')
   for(let k=0;k<4;k++)if(rand()>.5)rect(j*18+3,166-h+9*k,6,4,'#ffd17a99')
  }
  for(let k=0;k<9;k++)line(0,13+k*6,256,13+k*6,3,'#09223555')
  for(const x of [17,119,149,229])line(x,0,x-94,256,x===149?41:9,'#e0fffc26')
  rect(0,0,256,22,'#00253875')
  if(door){
   rect(0,147,256,109,'#6b3424')
   for(let j=0;j<2;j++){
    const x=128*j+12
    rect(x,158,104,86,'#ac5935');rect(x+6,165,92,71,'#643122')
    rect(x+11,170,83,62,'#97472b')
    rect(x+(j?4:91),109,8,45,'#f3b053')
   }
  }
  if(i!==3)for(let j=0;j<9;j++)rect(19+rand()*212,157+rand()*36,5,3,'#efb059aa')
 })
 for(let i=4;i<=5;i++)tile(i,()=>{
  rect(0,0,256,256,'#74665b')
  for(let j=0;j<16;j++)for(let k=0;k<16;k++){
   const x=k*16+rand(),y=j*16+rand(),d=j-7.5-2.3*sin(k*pi/8)
   const dark=i===4&&Math.abs(d)<1.65
   const tint=dark?['#204858','#235460','#285862']:['#e8c996','#ffebc3','#fce5ba','#eed6ab','#f6dbae']
   rect(x,y,15.2,15.2,tint[Math.floor(rand()*tint.length)])
   rect(x,y,14,1.3,'#fff9d966')
   if(i===4&&Math.abs(d)>1.65&&Math.abs(d)<2.53)rect(x,y,15,15,'#c06831')
  }
 })
 tile(6,()=>{
  rect(0,0,256,256,'#ffe1a7')
  for(let j=0;j<4;j++)for(let k=0;k<4;k++){
   c.save();c.translate(k*64+32,j*64+32)
   rect(-31,-31,62,62,'#087780')
   for(let a=0;a<4;a++){
    c.rotate(pi/2)
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(31,1,29,29);c.quadraticCurveTo(2,30,0,0);c.fillStyle='#ffe2af';c.fill()
    dot(19,19,6,'#e37b2d')
   }
   dot(0,0,7,'#013f53');dot(0,0,4,'#ffb13a');c.restore()
  }
 })
 tile(7,()=>{
  rect(0,0,256,256,'#054955')
  for(let j=0;j<12;j++){
   const y=j*21+3
   rect(1,y,254,13,j%3?'#168780':'#228e87');rect(1,y,254,3,'#71bba2')
  }
 })
 tile(8,()=>{
  rect(0,0,256,256,'#154053')
  dot(128,128,119,'#fda238');dot(128,128,105,'#095662')
  for(let j=-6;j<=6;j++){
   const h=9+59*Math.pow(cos(j*1.45),2)*(1-Math.abs(j)/7)
   line(128+j*13,128-h,128+j*13,128+h,7,'#fff0c2')
  }
 })
 tile(9,()=>{
  rect(0,0,256,256,'#773f27')
  for(let j=0;j<9;j++){
   rect(0,j*29,256,26,j%2?'#b66432':'#a0562b')
   for(let k=0;k<18;k++)rect(rand()*220,j*29+rand()*26,rand()*61,1,'#ffda8b30')
  }
 })
 tile(10,()=>{
  rect(0,0,256,256,'#124652')
  for(let j=0;j<4;j++)for(let k=0;k<4;k++){
   const x=k*64+32,y=j*64+32
   dot(x,y,32,'#e1a664');dot(x,y-2,26,'#ffe0a2')
   dot(x,y-2,19,'#84462a');dot(x,y+2,16,'#28525b')
  }
 })
 for(let k=0;k<45000;k++)rect(rand()*1024,rand()*761,1.6,1.6,rand()>.5?'#fff2c621':'#25212718')
 rect(0,768,1024,256,'#fff')
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=2
 return map
}

// One additional opaque batch, culled with the Macúti foliage on Leve.
function varandas52(){
 const {profile,block,panel,streetGeometry}=surface50()
 const cream=0xffe8bc,brass=0xf6a331,ink=0x133945,teal=0x086e72,wood=0x914527
 // Calçada with a continuous wave parallel to the edge of the street.
 for(const sign of [-1,1]){
  for(let j=0;j<20;j++){
   const z=85.4+.85*j
   panel(4,sign*3.67,.077,z,.85,.92,pi/2,true)
   panel(5,sign*4.44,.077,z,.85,.62,pi/2,true)
  }
  for(let j=0;j<9;j++){
   const z=68.1+1.54*j
   panel(4,sign*3.895,.077,z,1.54,1.37,pi/2,true)
  }
 }
 for(let j=0;j<7;j++)for(let k=0;k<2;k++){
  panel(5,5.34+j*1.17,.078,89.59+k*1.17,1.17,1.17,0,true)
 }
 // Glazed timber shopfront beneath the existing striped canopy.
 for(let j=0;j<5;j++){
  const x=5.7+j*1.45
  panel(j===2?2:j%2,x,j===2?1.462:1.77,89.169,1.11,j===2?2.656:2.045)
  for(const side of [-1,1]){
   block(x+.57*side,1.77,89.216,.072,2.12,.113,wood)
   if(j!==2)block(x+.376*side,1.77,89.208,.026,2.03,.055,brass)
  }
  block(x,2.33,89.202,1.13,.064,.086,wood)
  block(x,1.76,89.206,.051,2.06,.074,wood)
  block(x,2.82,89.18,1.35,.123,.195,cream)
  if(j!==2){
   panel(6,x,.449,89.125,1.46,.616)
   block(x,.769,89.18,1.37,.112,.38,cream)
   block(x,.143,89.118,1.45,.108,.104,ink)
  }else{
   block(x,.125,89.3,1.43,.137,.55,0xbe8651)
   for(const side of [-1,1])block(x+.62*side,1.36,89.2,.126,2.52,.187,wood)
  }
 }
 for(let j=0;j<3;j++){
  const z=85.67+j*1.33
  panel(j%2,4.405,1.81,z,.985,2.016,-pi/2)
  panel(6,4.52,.444,z,1.34,.594,-pi/2)
  block(4.48,.152,z,.15,.145,1.34,ink)
 }
 // A continuous rounded corner, fluted pilasters and gold reveal.
 for(const [x,z] of [[4.606,89.021],[12.57,89.019],[4.601,85.017]]){
  profile(x,0,z,[[.088,.263],[.22,.259],[.31,.206],[2.83,.206],[2.945,.268],[3.24,.269]],cream,14)
  for(const y of [.284,2.845,2.944])profile(x,y,z,[[0,.209],[.034,.227],[.061,.222]],brass,14)
  for(let i=0;i<9;i++){
   const a=i*.32-pi/2
   block(x+.207*sin(a),1.583,z+.207*cos(a),.023,2.34,.014,0xdca569,0,0,a)
  }
 }
 for(let j=0;j<16;j++){
  const x=4.85+.5*j,t=j%2?cream:0xf48b24
  profile(x,0,91.154,[[2.694,.125,.045],[2.733,.196,.05],[2.826,.248,.048],[2.964,.25,.047],[3.075,.249,.045]],t,10,.46)
 }
 block(8.6,3.46,89.032,8.24,.11,.22,brass)
 block(8.6,4.36,89.083,8.21,.073,.25,brass)
 for(const s of [-1,1]){
  for(let j=0;j<3;j++)block(8.6+s*(3.23+j*.054),3.77+j*.14,89.109,.92-.143*j,.048,.105,cream)
  panel(8,4.56,3.877,87+s*1.38,.688,.688,-pi/2)
 }
 // Set-back upper storey with deep green shutters and a curved gallery.
 block(8.67,5.96,86.94,7.81,2.86,3.54,0xdd7741,.135)
 for(const [y,w,d,h,col] of [[4.66,9.19,5.31,.189,cream],[4.805,9.12,5.24,.077,teal],[7.29,8.34,4.18,.16,teal],[7.44,8.77,4.51,.171,cream],[7.588,8.58,4.37,.116,brass]]){
  block(8.6,y,87,w,h,d,col,.06)
 }
 // Keep all three performing balconies and their numbered boards clear.
 for(let j=0;j<3;j++){
  const x=5.9+j*2.69
  for(const side of [-1,1])panel(7,x+side*1.09,6.05,89.113,.249,2.32,.33*side)
  panel(6,x,4.615,90.482,2.688,.192)
  block(x,5.516,90.398,2.68,.052,.17,brass)
  block(x,7.732,90.303,2.682,.095,.187,brass)
 }
 for(let j=0;j<3;j++){
  const z=85.67+j*1.33
  block(4.842,6.08,z,.283,2.12,1.104,cream)
  panel(1,4.69,6.062,z,.962,1.93,-pi/2)
  for(const side of [-1,1])panel(7,4.58,6.08,z+.52*side,.279,1.97,-pi/2+.43*side)
  block(4.63,6.05,z,.18,2.05,.062,cream)
  panel(10,4.023,5.211,z,1.34,.671,-pi/2)
 }
 for(const y of [4.88,5.57]){
  block(4.039,y,87,.17,.11,4.592,cream)
 }
 for(let k=0;k<=6;k++){
  const a=k*pi/12,x=4.688-.646*cos(a),z=89.016+.646*sin(a)
  block(x,5.237,z,.069,.86,.066,cream)
  block(x,5.622,z,.193,.074,.108,brass,0,0,a-pi/2)
 }

 // Tiled fascia and glazing of the station behind the chapa.
 for(let j=-10;j<=10;j++){
  const x=3+j*.68,h=7.21-7.4*((x-3)/9)**2
  panel(j%2?1:3,x,(h+2.94)/2,63.832,.622,h-2.94)
 }
 for(let j=0;j<6;j++){
  const x=-4.35+j*2.94
  panel(j%3===1?2:0,x,1.405,63.891,2.847,2.655)
  block(x,1.418,63.971,.112,2.728,.13,cream)
  block(x,2.158,64.01,2.95,.078,.215,brass)
 }
 for(const side of [-1,1]){
  block(3+side*5.71,3.039,66.988,5.37,.217,.143,teal)
  block(3+side*5.71,2.9,67.032,5.37,.061,.151,brass)
 }
 // A timber soffit and local tile band continue along the studio wall.
 panel(9,4.494,3.943,87,1.876,.78,-pi/2)
 panel(8,4.469,3.94,87,.77,.77,-pi/2)
 relay52(block,profile,panel)
 for(const side of [-1,1]){
  for(let j=0;j<3;j++){
   // Small ventilation panels below the van's sill.
   block(-8+side*(.84+.17*j),1.106,90.64,.074,.31,.023,ink,.006,-.21)
  }
 }
 const map=azulejo52()
 const mat52=new T.MeshLambertMaterial({vertexColors:true,map})
 mat52.onBeforeCompile=s=>{
  shadowFilter55(s)
  s.uniforms.dark52=eveningLight
  s.fragmentShader='uniform float dark52;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    if(vMapUv.y>.75){
     float glass=step(.251,vMapUv.x)*step(vMapUv.x,.745);
     outgoingLight+=vec3(1.,.48,.116)*glass*diffuseColor.g*dark52*1.92;
    }
    #include <opaque_fragment>`)
 }
 const street=new T.Mesh(streetGeometry(),mat52)
 street.receiveShadow=true;street.renderOrder=-1
 street.name='Varandas da Beira'
 foliage51.add(street)
}

function relay52(block,profile,panel){
 const pearl=0xffebc6,orange=0xdd5222,ink=0x172535,trim=0x9eaaa8
 // Broadcast van, including the antenna and the existing FM badge.
 block(-8,2.655,89.5,4.74,.251,2.288,pearl,.1)
 block(-8,2.785,89.5,4.092,.09,1.946,orange,.033)
 block(-8,1.077,89.5,4.681,.963,2.239,orange,.097)
 block(-8,1.539,89.5,4.742,.156,2.259,pearl,.064)
 for(const side of [-1,1]){
  const x=-8+side*2.375
  block(x,2.049,89.5,.12,1.006,2.039,ink,.039)
  for(const j of [-1,1]){
   const z=89.5+j*.495
   panel(3,x+side*.067,2.059,z,.914,.843,side*pi/2)
   block(x+side*.082,1.739,z,.047,.032,.69,ink,0,.09*j,side*pi/2)
   block(x+side*.113,1.171,89.5+j*.788,.12,.323,.513,ink,.051)
   block(x+side*.169,1.174,89.5+j*.743,.067,.225,.331,side>0?0xffdd97:0xdd2c1b,.028)
   block(x+side*.155,1.167,89.5+j*.976,.094,.224,.085,0xf39323)
   block(x+side*.026,2.051,89.5+j*1.149,.138,.309,.109,ink,.042)
   block(x,1.939,89.5+j*1.061,.084,.053,.277,ink)
  }
  block(x+side*.071,1.172,89.5,.103,.318,.984,ink,.04)
  for(let k=-1;k<=1;k++)block(x+side*.141,1.172+k*.079,89.5,.025,.02,.96,trim)
  block(x+side*.087,.836,89.5,.229,.181,2.268,ink,.067)
  block(x+side*.205,.85,89.5,.024,.141,.556,pearl)
  panel(8,x+side*.16,1.176,89.5,.241,.241,side*pi/2)
  for(let j=-1;j<=1;j++){
   panel(3,-8+j*1.43,2.07,89.5+side*1.139,1.22,.713,side>0?0:pi)
   block(-8+j*1.43,1.631,89.5+side*1.144,1.31,.047,.061,ink)
  }
  for(let j of [-1,1]){
   const u=-8+1.37*j
   for(const [d,r,col] of [[1.251,.501,ink],[1.314,.33,trim],[1.355,.21,ink],[1.382,.119,pearl]]){
    profile(u,.52,89.5+side*d,[[-.062,0],[-.062,r],[.02,r],[.02,0]],col,16,1,0,side*pi/2,pi/2)
   }
  }
 }
}

// The long-distance model uses the same walking joints and the same
// portrait atlas. Parcels stay on the root and keep their own visibility.
function walker55(p){
 const {shirt,skin,hair,model}=look57(p)
 const tone=[0x653427,0x81402a,0x9d4b2d,0xae5b38,0xc5784b,0xd98d62][skin]
 const top=[0xffb330,0x04969a,0xffecc4,0xce375c][shirt%4]
 const pants=[0x213853,0x14485a,0x844937,0x28364c][shirt%4]
 const {joint,profile,oval,finish}=surface50(true,tone)
 const bones=[p.body,p.head]
 profile(0,0,0,[[.8,.23,.17],[1,.2,.14],[1.35,.283,.163],[1.454,.14,.097],[1.558,.085,.082,0,tone]],top,9)
 profile(0,0,0,[[.829,.245,.178],[.914,.241,.174]],0xffba42,9)
 joint(1)
 profile(0,0,0,[[0,.092,.135,.04],[.12,.22,.226],[.32,.247,.242],[.466,.166,.17]],tone,10,1,-1)
 oval(0,.38,-.066,.284,.219,.274,0x291822,0,7)
 if(hair===2)profile(0,0,-.185,[[-.113,.21,.116],[.32,.251,.133]],0x291822,6)
 if(hair===1||hair===3)for(const x of hair===1?[0]:[-.21,.21])oval(x,.604,-.1,.175,.179,.174,0x301d22,0,5)
 for(const i of [0,1]){
  joint(bones.push(p.arms[i])-1)
  profile(0,0,0,[[-.38,.068],[-.163,.088,.09,0,tone],[-.156,.105,.11,0,top],[.015,.101,.114,0,top],[.066,.03,.03,0,top]],tone,5)
  joint(bones.push(p.elbows[i])-1)
  profile(0,0,0,[[-.401,0],[-.314,.06],[0,.068]],tone,5)
  joint(bones.push(p.legs[i])-1)
  profile(0,0,0,[[-.417,.09],[.035,.12]],pants,5)
  joint(bones.push(p.knees[i])-1)
  profile(0,0,0,[[-.376,.062],[.035,.099]],pants,5)
  joint(bones.push(p.feet[i])-1)
  profile(0,0,0,[[-.098,.104,.165,.052],[-.055,.103,.167,.052],[.042,.077,.103,0,0x7f3426]],0xffe5bc,6)
 }
 const m=new T.SkinnedMesh(finish(true),tailoring55())
 const {uv}=m.geometry.attributes,{start,count}=m.geometry.userData.portrait
 const face=model?(hair%2?2:0):(skin%2?1:3)
 for(let i=start;i<start+count;i++)uv.setXY(i,uv.getX(i)*.5+(face%2)*.125,uv.getY(i)*.5+(face<2?.1:0))
 m.bind(new T.Skeleton(bones,bones.map(()=>new T.Matrix4())),new T.Matrix4())
 m.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),1.58)
 m.receiveShadow=true;m.renderOrder=-1.5
 p.root.add(m)
 return m
}

// Re-distribute the grid around the actual shoreline. The outer limits
// and the wave function stay identical, including at the seaward horizon.
function shelf55(focusX=-19){
 const nx=58,nz=52,g=new T.PlaneGeometry(270,270,nx,nz),a=g.attributes.position
 function offset(t,centre,min,max){
  const u=Math.abs(t)
  return centre+(t<0?min-centre:max-centre)*u*(.25+.75*u*u)
 }
 for(let i=0;i<a.count;i++){
  const x=i%(nx+1),z=Math.floor(i/(nx+1))
  a.setXYZ(i,offset((x-31)/(x<31?31:27),focusX,-135,135),-.34,offset((z-34)/(z<34?34:18),82,-145,125))
 }
 return g
}
let shelfMesh55
// One transparent pass for the street cast. Read the animated joints
// after matrixWorld is current, before the renderer builds its draw list.
const grounded55=[]
let contactBatch55
function footlights55(){
 const plane=new T.PlaneGeometry(1,1)
 const surface=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:`
   varying vec2 local55;
   varying float density55;
   void main(){
    local55=uv*2.-1.;
    density55=instanceMatrix[2].y;
    vec3 p=instanceMatrix[3].xyz+position.x*instanceMatrix[0].xyz+position.y*instanceMatrix[1].xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   varying vec2 local55;
   varying float density55;
   void main(){
    float falloff=max(0.,1.-dot(local55,local55));
    gl_FragColor=vec4(.113,.066,.103,density55*falloff*falloff);
   }`
 })
 const batch=new T.InstancedMesh(plane,surface,512)
 batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
 batch.frustumCulled=false;batch.visible=false;batch.count=0
 batch.name='Sombras de contacto';batch.renderOrder=-1
 scene.add(batch)
 const data=batch.instanceMatrix.array
 function patch(x,y,z,w,d,s,c,alpha){
  if(alpha<.008||batch.count>=512)return
  const k=batch.count++*16
  data[k]=c*w;data[k+2]=-s*w
  data[k+4]=-s*d;data[k+5]=0;data[k+6]=-c*d
  data[k+9]=alpha;data[k+12]=x;data[k+13]=y;data[k+14]=z
 }
 function update(){
  batch.count=0
  if(!active50){batch.visible=false;return}
  const len=Math.hypot(castX46,castZ46)||1,dx=castX46/len,dz=castZ46/len
  for(const p of grounded55){
   if(!p.root.visible)continue
   const {x,z}=p.root.position,scale=p.root.scale.y
   const base=p.skin50?.visible?p.skin50.userData.raise||0:0
   const y=base?base+.006:.042
   const near=(camera.position.x-x)**2+(camera.position.z-z)**2<144
   const reach=scale*len
   if(p.shade.visible){
    // Soft cast shadow aligned with the sun, tight at the heel.
    patch(x+dx*reach*.83,y,z+dz*reach*.83,.83*scale,2.78*reach,dx,dz,shadeMat.opacity*.92)
    if(near)patch(x+dx*reach*1.68,y,z+dz*reach*1.68,.51*scale,.77*reach,dx,dz,shadeMat.opacity*.55)
   }
   if(!p.spot.visible)continue
   const size=scale*p.spot.scale.x
   patch(x,y,z,1.19*size,.87*size,0,1,near?.29:.5)
   if(!near)continue
   for(const foot of p.feet){
    const m=foot.matrixWorld.elements
    const height=Math.max(0,m[13]-.109*scale)
    const f=Math.max(0,1-height*5.3)
    const l=Math.hypot(m[8],m[10])||1
    patch(m[12]+m[8]*.052,y,m[14]+m[10]*.052,(.38+height)*size,(.61+height)*size,m[8]/l,m[10]/l,.77*f)
   }
  }
  batch.visible=batch.count>0
  if(batch.visible){
   batch.instanceMatrix.clearUpdateRanges()
   batch.instanceMatrix.addUpdateRange(0,batch.count*16)
   batch.instanceMatrix.needsUpdate=true
  }
 }
 batch.userData.refresh=update
 const prev=scene.onBeforeRender
 scene.onBeforeRender=function(...args){prev.apply(this,args);update()}
 return batch
}
function contacts55(p,on){
 if(!on)return
 if(!contactBatch55)contactBatch55=footlights55()
 if(p.root.visible&&p.root.position.y<.1&&p.root.position.y>-.09&&grounded55.length<100){
  p.spot.layers.disable(0);p.shade.layers.disable(0);grounded55.push(p)
 }
}
// The northern towns reuse the same stage. Do not submit distant island
// scenery through a loose bounding sphere while on the northern street grid.
// Keep the original geometry and layers for travel, photos and interiors.
const hidden65=[],box65=new T.Box3(),clip65=new T.Frustum(),projection65=new T.Matrix4()
let harbour65
function drawTown65(){
 if(mode!=='play'||game.area<5||game.z<57||building||submerged||swimming())return renderStreet57()
 const sea=ocean.geometry
 if(!active50&&quality>0)ocean.geometry=harbour65??(harbour65=shelf55(0))
 camera.updateMatrixWorld()
 clip65.setFromProjectionMatrix(projection65.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 try{
  for(const m of scene.children){
   if(!m.visible||!m.isInstancedMesh||m.layers.mask!==1||m.userData.north||
    (m.material!==mat&&m.material!==leaf38)||m.instanceMatrix.usage!==T.StaticDrawUsage||
    m.count<6||!m.frustumCulled)continue
   if(m.matrixAutoUpdate)m.updateMatrix()
   if(!m.boundingBox||m.userData.revision65!==m.instanceMatrix.version){
    m.computeBoundingBox();m.userData.revision65=m.instanceMatrix.version
   }
   box65.copy(m.boundingBox).applyMatrix4(m.matrix)
   const outside=box65.max.z<30||box65.max.x< -41||box65.min.x>43
   // Keep nearby shadow casters even when just behind the camera.
   if(outside||(!m.castShadow&&!clip65.intersectsBox(box65))){
    hidden65.push(m);m.layers.disable(0)
   }
  }
  renderStreet57()
 }finally{
  ocean.geometry=sea
  for(const m of hidden65)m.layers.enable(0)
  hidden65.length=0
 }
}

const logo='<svg class="emblem" viewBox="0 -16 241 74" aria-label="EKUMI"><path fill="#ffefcc" d="M0 4H4V0H43V13H16V21H38V34H16V42H43V55H4V51H0Z M49 0H65V19H69V14H74V9H79V4H84V0H99V6H94V12H89V18H84V23H79V30H84V35H89V41H94V46H99V55H82V50H77V45H72V40H67V36H65V55H49Z M104 0H120V38H124V42H134V38H138V0H154V43H150V49H144V55H114V50H108V44H104Z M161 55V0H176V5H181V11H186V17H191V11H196V5H201V0H216V55H200V26H196V32H191V39H186V32H181V26H177V55Z M223 0H239V55H223Z"/><path fill="#ffbf2d" d="M226 -16H236V-13H239V-6H236V-3H226V-6H223V-13H226Z"/></svg>'
const btn=(id,t,c='')=>'<button data-act="'+id+'" class="'+c+'">'+t+'</button>'
const weave='<div class="weave"></div>',back=()=>btn('back','‹ '+L('Voltar','Back')),money=()=>'<span class="coin">● '+game.coins+' MT</span>'
const panel=(title,body,cls='center')=>'<section class="panel '+cls+'">'+weave+'<h1>'+title+'</h1>'+body+'</section>'
const row=(...items)=>'<div class="row">'+items.join('')+'</div>'
const line=(name,v)=>'<div class="line"><strong>'+name+'</strong><div class="choices">'+v+'</div></div>'
const key=k=>'<kbd>'+k+'</kbd> '
const playLabel=()=>L('Começar a aventura','Start adventure')
const lang=()=>btn('lang',en?'PT · <u>EN</u>':'<u>PT</u> · EN','language')
function menu(){
 const any=slots.some(Boolean)
 return '<div class="back"></div><main class="start">'+logo+weave+'<p class="tag">'+L('Uma terra. Mil histórias. A tua vida.','One land. A thousand stories. Your life.')+'</p>'+
 (any?btn('continue','<b>▶</b>'+L('Continuar','Continue'),'gold'):'')+
 btn('new','<b>'+(any?'+':'▶')+'</b>'+L('Novo jogo','New game'),any?'':'gold')+
 btn('slots','<b>▤</b>'+L('Partidas','Saved games'))+btn('settings','<b>⚙</b>'+L('Definições','Settings'))+btn('credits','<b>★</b>'+L('Créditos','Credits'))+'</main>'+lang()+'<div class="where">v0.75 &nbsp; ◆ &nbsp; Entreáguas · 05h17</div>'
}
function choices(k,a){return a.map((v,i)=>btn(k+i,v,game[k]===i?'on':'')).join('')}
function colors(k,a){return a.map((v,i)=>'<button aria-label="'+(k==='shirt'?L('Camisola','Shirt'):L('Tom de pele','Skin tone'))+' '+(i+1)+'" class="check '+(game[k]===i?'chosen':'')+'" style="background:#'+v.toString(16).padStart(6,'0')+'" data-act="'+k+i+'"></button>').join('')}
let createRot=.35
let writing=0
function speech(txt){return '<p class="speech" role="status"><span>'+txt+'</span></p>'}
function startLine(){
 mouth57=0
 let el=document.querySelector('.speech span')
 if(!el)return
 const full=el.textContent
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 let pos=0,hold=0;el.textContent=''
 function finish(){clearInterval(writing);mouth57=0;el.textContent=full}
 el.parentElement.onclick=finish
 writing=setInterval(()=>{
  if(hold>0){hold--;return}
  const start=pos
  pos+=2
  if(mode==='streetChat'){
   if(/[.!?…,:;]/.test(full[start]))pos--
   const fragment=full.slice(start,pos)
   if(/[.!?…,:;]/.test(fragment))hold=/[,:;]/.test(fragment)?3:5
   mouth57=viseme57(fragment)
  }
  el.textContent=full.slice(0,pos)
  if(pos>=full.length)finish()
 },38)
}
function volumeRow(title,id,v){
 return '<label class="line">'+title+'<input aria-label="'+title+'" type="range" min="0" max="100" value="'+Math.round(v*100)+'" data-volume="'+id+'"></label>'
}
ui.oninput=e=>{
 let el=e.target
 if(!el.dataset.volume)return
 let v=Number(el.value)/100
 if(el.dataset.volume==='music')musicVol=v
 if(el.dataset.volume==='sea')ambientVol=v
 if(el.dataset.volume==='fx')effectsVol=v
 setMix()
 try{localStorage.setItem('ekumi.levels',JSON.stringify([musicVol,ambientVol,effectsVol]))}catch{}
}
function options45(){
 const toggle=(id,value)=>btn(id,value?L('Sim','Yes'):L('Não','No'),value?'on':'')
 return line(L('Texto maior nos menus','Larger menu text'),toggle('read45',read45))+
 line(L('Câmara estável','Steady camera'),toggle('steady45',steady45))+
 line(L('Sensibilidade da câmara','Look sensitivity'),[L('Baixa','Low'),L('Normal','Normal'),L('Alta','High')].map((v,i)=>btn('rate45'+i,v,[.6,1,1.45][i]===lookRate45?'on':'')).join(''))
}
function show(next){
 const sameMenu=mode==='settings'&&next==='settings'
 const oldScroll=sameMenu?document.querySelector('.panel')?.scrollTop:0
 const focusId=sameMenu?document.activeElement?.dataset?.act:''
 ui.classList.toggle('steady45',steady45)
 ui.classList.toggle('read45',read45)
 since44=0
 if(next!=='round42')round42=null
 if(next==='title'||next==='create'){lead42=null;reset48()}
 if(river41&&next!=='end41'){clearGroup(river41.root);river41=null}
 hideLife40()
 if(mode==='mpArchive')stopArchive()
 if(mode==='mpBus'&&next!=='mpBus')mpFinishBus()
 if(next.startsWith('mp'))by('note').className=''
 if(mode==='fishing'&&next!=='fishing')endCast()
 if(mode==='play'&&next!=='play')chip=null
 if(next==='play'&&game.hp<=0)next='fainted'
 if(['voyage','scope','race'].includes(mode)&&mode!==next)closeLagoon()
 if(['voyage','scope','race','guideSea','shoreJob','rings','net','glassEnd','reefQuiz'].includes(next))by('note').className=''
 if(mode==='ckDrive'&&next!=='ckDrive'){keys.clear();stickId=null;joyX=joyY=0}
 if(next.startsWith('ck'))by('note').className=''
 if(mode==='sixShow'&&next!=='sixShow')stopSix()
 if(['xxDemo','xxElisa','xxSeed','xxFair','xxPlot','xxPack','xxPaper','xxDriver','xxRead','passage','sixShow','bandSeats','bandCase','icePlan','luzia','mxDesk','mxCall','mxBag'].includes(next))by('note').className=''
 if(mode==='recital'&&next!=='recital')finishRecital()
 if(['recital','giantView','musicRoom','pierPlate','pierScore','restOrder','whaleChoice','giantQuiz','seaPrivacy','verseDesk'].includes(next))by('note').className=''
 const leavingConcert=mode==='concert'&&next!=='concert'
 if(mode==='play'&&['macuti','project','celia','choir','studioVan','radio','station'].includes(next))by('note').className=''
 if(mode==='penalties'&&next!=='penalties')leavePitch()
 sleeves.visible=cockpit.visible=anchorGlow.visible=blueGhost.visible=false
 if(next==='create'||next==='title'||next==='sailing')for(const o of [...kits,...props])o.visible=false
 ui.classList.remove('scenic');outline.visible=false;previousAim=''
 clearInterval(writing);if(next==='map'&&mode!=='map')chosen=destination();lastRadar=-1
 if(['create','title','sailing'].includes(next))envelope.visible=false
 if(mirror39&&next!=='fitting')closeMirror39()
 cancelMotion();mode=next
 if(inRoom47()&&mode!=='arcade'){streetRoom.seek=-1;streetRoom.still47=true}
 if(!inRoom47())tuned47=0
 if(leavingConcert)curtain()
 let html='',s=game
 document.documentElement.lang=en?'en':'pt-MZ'
 if(next==='title'){html=menu();if(!native&&location.protocol.startsWith('http'))window.dispatchEvent(new Event('ekumi-title'))}
 else if(next==='fitting')html=mirrorPage39()
 else if(next==='create'){
  rebuildHero(s)
  html=panel(L('Cria a tua personagem','Create your character'),
   line(L('Nome','Name'),choices('nickname',['Mika','Nélia','Isac','Yasmin']))+
   line(L('Modelo','Model'),choices('model',[L('Rapaz','Male'),L('Rapariga','Female')]))+
   line(L('Tom de pele','Skin tone'),colors('skin',skins))+
   line(L('Penteado','Hair'),choices('hair',[L('Curto','Short'),L('Puff','Puff'),L('Tranças','Braids'),L('Dois puffs','Twin puffs')]))+
   line(L('Camisola','Shirt'),colors('shirt',shirts))+
   row(btn('rotate','↻ '+L('Rodar','Rotate')),back())+btn('begin',playLabel()+' →','gold full'),'right')
 }else if(next==='play'){
  let title=waypoint>=0?region()+' · '+spotName(waypoint):s.tracking?localCode(s.side-1)+' · '+localStories()[s.side-1][0]:chapter()
  html='<button class="hud task trail" data-act="'+(s.tracking?'l-jobs':'guidebook')+'">'+title+'<small>'+targetText()+'</small><span>'+L('Pista','Hint')+' ›</span></button><button class="hud cash" data-act="l-phone" title="'+(s.phone?L('Celular','Phone'):L('Loja','Shop'))+'">'+money()+(meter44?'<span id="fps44">… FPS</span>':'')+'<small>'+key('P')+(s.dayMinute>=0?'<span id="dayClock">'+clockText()+'</span>':s.phone?L('Celular','Phone'):L('Loja','Shop'))+'</small></button><div class="marker" id="pin" aria-hidden="true">◆</div>'+
  '<button class="navDial" data-act="map" aria-label="'+L('Mapa','Map')+'"><canvas id="radar" width="320" height="320"></canvas><span id="range"></span></button><div class="keys">'+btn('book',key('J')+L('Diário','Journal'))+btn('bag',key('I')+L('Mochila','Bag')+(s.cargo?' · 2':''))+'<button data-act="pause" aria-label="'+L('Pausa','Pause')+'">Ⅱ</button>'+'</div><div class="modes">'+(building?'':'<button id="board" data-act="vehicle"></button>')+btn('view',key('V')+(s.first?'3P':'1P'))+(building?'':btn('freebuild',key('G')+L('Blocos','Blocks')))+'</div><div class="contextDock"><button hidden class="gold" id="prompt" data-act="interact"></button><button hidden id="moreActions" data-act="more" aria-label="'+L('Mais acções','More actions')+'"></button></div><div class="touch" id="stick"><i></i></div>'+(riding?brakeControl():building?'':'<button id="jumpKey" data-act="jump">'+L('Saltar','Jump')+'</button>')
  if(!building)html+='<button hidden id="depth" class="rise gold" data-act="l-depth">'+key('C')+(submerged?L('Subir','Surface'):L('Mergulhar','Dive'))+'</button><output id="speedo" hidden></output>'
  if(!building)html+='<button data-act="l-conduct" class="reputation">'+L('Respeito','Respect')+' '+trustScore()+'<i><b style="width:'+trustScore()+'%"></b></i></button>'
  html+=vitalHUD()
  if(lead42&&!building)html+='<button id="street42" data-act="rua-guide" style="position:fixed;z-index:2;top:24%;left:50%;transform:translateX(-50%);padding:7px 12px;background:#133f40ee;border:1px solid #ffcd68;color:white;font-size:13px"><b style="display:inline-block;color:#ffcd68;font-size:19px;margin-right:9px">↑</b><span></span></button>'
  if(building)html+=buildBar()
  if(s.seconds<12&&!building&&s.area!==2)html+='<div class="help">W A S D · '+L('Andar · E Interagir · F Veículos · Q Acções','Move · E Interact · F Vehicles · Q Actions')+'</div>'
 }else if(next==='build'){
  const pieces=[L('Piso','Floor'),L('Parede','Wall'),L('Fachada','Front'),L('Telhado','Roof')]
  html='<div class="hud task">'+L('Construir','Build')+' · '+s.parts+'/6<small>'+pieces[[0,1,1,1,2,3][s.parts]]+'</small></div><div class="hud cash">'+money()+'</div><div class="bottom panel">'+(s.parts===0?'<small>'+L('Clica na grelha para escolher o centro.','Click the grid to choose the centre.')+'</small>':'')+row(btn('put',L('Colocar','Place'),'gold'),btn('turn',key('R')+L('Rodar','Rotate')),btn('undo',key('Z')+L('Desfazer','Undo')),btn('exitbuild',L('Sair','Exit')))+'</div>'
 }else{
  html=['slots','previous44','credits'].includes(next)||next==='settings'&&returnMode==='title'?'<div class="back"></div>':''
  html+=(['sailing','penalties','fishing','arcade','concert','voyage','scope','race','recital','giantView','passage','sixShow','xxDemo','ckDrive','ckFlow','mpBus'].includes(next)?'':'<div class="dim"></div>')+(next==='quick'?quickPage():roomPage(next)||toolPanel(next)||parcelPanel(next)||visitPage(next)||dailyPage(next)||shopPage(next)||workPage(next)||fleetPage(next)||activityPage(next))
  if(next==='credits')html+=panel(L('Créditos','Credits'),'<h2>EKUMI · 0.75 · '+L('Actos I a V','Acts I to V')+'</h2><p>Daniel Marcos · DanielPro</p><p>♫ &nbsp; Maré da Ilha &nbsp; · &nbsp; EKUMI</p><p>'+L('Uma aventura inspirada na Ilha de Moçambique. O mapa é uma interpretação livre.','An adventure inspired by Ilha de Moçambique. The map is an artistic interpretation.')+'</p><p class="mini">Fantozzi · Footsteps · CC0<br>Three.js r160 · MIT · © 2010–2023 Three.js Authors</p>'+back())
  if(next==='slots')html+=listSlots44()
  if(next==='previous44')html+=previousPage44()
  if(next==='settings')html+=panel(L('Definições','Settings'),line(L('Idioma','Language'),btn('pt','Português',!en?'on':'')+btn('en','English',en?'on':''))+line(L('Gráficos','Graphics'),[L('Leves','Low'),L('Médios','Medium'),L('Altos','High')].map((t,i)=>btn('quality'+i,t,i===quality?'on':'')).join(''))+weatherMenu38()+lightMenu43()+options45()+line(L('Fauna','Wildlife'),btn('peace44',peace44?L('Pacífica','Peaceful'):L('Normal','Normal'),peace44?'on':''))+line(L('Mostrar FPS','Show FPS'),btn('meter44',meter44?L('Sim','Yes'):L('Não','No'),meter44?'on':''))+line(L('Som','Sound'),btn('sound',sound?L('Ligado','On'):L('Desligado','Off')))+volumeRow(L('Música','Music'),'music',musicVol)+volumeRow(L('Ambiente','Ambience'),'sea',ambientVol)+volumeRow(L('Efeitos','Effects'),'fx',effectsVol)+'<p class="mini">'+controlHelp()+' '+L('WASD ou setas para andar. Shift corre e Espaço salta. Arrasta para olhar. C mergulha ou sobe. V muda a vista e H oculta o painel. G abre a construção, onde Q mostra as ferramentas.','WASD or arrows to move. Shift runs and Space jumps. Drag to look. C dives or surfaces. V switches views and H hides the HUD. G opens build mode, where Q shows tools.')+'</p>'+back())
  if(next==='pause')html+=panel(L('Pausa','Paused'),'<p>'+money()+' · '+Math.floor(s.seconds/60)+' min</p>'+btn('play',L('Continuar','Continue'),'full gold')+row(btn('save',L('Guardar','Save')),btn('export'+slot,L('Exportar','Export')))+row(btn('settings',L('Definições','Settings')),btn('reset',L('Voltar ao cais','Return to pier')))+btn('leave',L('Guardar e ir ao menu','Save and quit to menu'),'full'))
  if(next==='map')html+=panel(region(),mapView(),'center mapbox')
  if(next==='bag')html+=panel(L('Mochila','Bag'),row(btn('z-pack',L('Provisões','Supplies')),btn('w-craft',L('Fabricar','Craft')),btn('shop-closet',L('Roupa','Clothing')))+btn('l-equipment',L('Utensílios','Tools'),'full')+line(L('Saldo','Balance'),money())+(s.stalls65.some(f=>f.owned)?line(L('Caixas das lojas','Shop tills'),(till65(s,0)+till65(s,1))+' MT'):'')+line(L('Cestos de manga','Mango baskets'),s.cargo?'2':s.harvest===2?'1':'0')+(s.boats60||s.boards60>=0?line(L('Maré Viva','Maré Viva'),s.boats60+'/3 · '+prices60())+'<p class="mini">'+goal60()+'</p>':'')+line(L('Peixes vendidos','Fish sold'),s.catchCount)+line(L('Madeira recolhida','Timber collected'),s.beach)+line(L('Entregas concluídas','Deliveries completed'),s.jobs)+line(L('Peças disponíveis','Building pieces'),s.bought?6-s.parts:0)+(s.blue?'<p>'+L('Cor · Azul do Índico','Colour · Indian Ocean blue')+'</p>':'')+'<p>'+targetText()+'</p>'+btn('roam',s.roam?L('Mostrar missão','Track quest'):L('Explorar sem missão','Explore freely'),'full')+row(back(),btn('map',L('Ver no mapa','View map'),'gold')))
  if(next==='amina')html+=panel('Amina · '+L('Cais','Pier'),speech(L('O vento atrasou a entrega da Celina. Podes ir de barco ao continente? A Safina guardou dois cestos de manga no pomar. Traz os dois para o mercado da Ilha.','The wind delayed Celina’s delivery. Can you take the boat to the mainland? Safina has two baskets of mangoes at the orchard. Bring both to the island market.'))+row(btn('play',L('Agora não','Not now')),btn('accept',L('Aceitar · 150 MT','Accept · 150 MT'),'gold')),'dialog')
  if(next==='celina')html+=panel('Celina · '+label(1),speech(s.jobs>1?L('Vieram mesmo a tempo! Aqui tens mais 150 MT.','Just in time! Here’s another 150 MT.'):L('Que mangas bonitas! Aqui tens os teus 150 MT. Vais construir casa? A Lina tem os materiais na oficina, ao fundo da rua.','Beautiful mangoes! Here’s your 150 MT. Building a house? Lina has supplies at the workshop down the street.'))+row(money(),btn('play',L('Continuar','Continue'),'gold')),'dialog')
  if(next==='marketTalk')html+=panel('Celina · '+label(1),speech(s.jobs?L('Já viste a luz na fortaleza? Vai até lá antes de escolheres a cor da porta.','Have you seen the light at the fortress? Go there before choosing a colour for your door.'):L('Estás à procura de trabalho? A Amina está no cais, perto dos cestos de manga.','Looking for work? Amina is on the pier by the mango baskets.'))+btn('play',L('Até já','See you'),'gold full'),'dialog')
  if(next==='reminder')html+=panel('Amina · '+label(0),speech(L('Segue a rua junto ao mar. A banca da Celina é a do toldo amarelo.','Follow the street along the sea. Look for Celina’s yellow canopy.'))+btn('play',L('Até já','See you'),'gold full'),'dialog')
  if(next==='shop'||next==='builderTalk')html+=panel('Lina · '+label(2),'<h2>'+L('A primeira casa','Your first home')+'</h2><p>'+L('Piso, três paredes, fachada e telhado.','Floor, three walls, front and roof.')+'</p>'+line(L('Saldo','Balance'),money())+(s.bought?line(L('Peças disponíveis','Parts available'),6-s.parts):line(L('Materiais','Materials'),'600 MT')+line(L('Saldo final','Final balance'),(s.coins-600)+' MT'))+(s.bought?'':row(btn('supply',L('Fabricar','Craft')),btn('buy',L('Comprar','Buy'),'gold')))+row(closeCard(),s.modelStep<3?btn('model',L('Maquete grátis','Free model')):btn('mark',L('Ver símbolo','View symbol'))))
  if(next==='home')html+=panel(L('Já tens casa na Ilha!','You have a home on the island!'),'<p>'+L('Este é o teu novo ponto de regresso. Podes continuar a explorar e consultar o diário.','This is your new home base. Keep exploring and check the journal.')+'</p>'+row(btn('play',L('Explorar','Explore'),'gold'),btn('leave',L('Guardar e sair','Save and exit'))))
 }
 if(next==='play'&&arrival46&&!building)html+=arrival46
 arrival46=''
 ui.classList.toggle('exchange57',!!conversation57())
 ui.innerHTML=html
 if(sameMenu){
  const panel45=document.querySelector('.panel')
  if(panel45){
   panel45.scrollTop=oldScroll||0
   const active=Array.from(panel45.querySelectorAll('button')).find(b=>b.dataset.act===focusId)
   if(active){active.focus({preventScroll:true});active.scrollIntoView({block:'nearest'})}
  }
 }
 startLine();setMix();if(next==='map')displayAtlas()
 if(hero&&next!=='phone')hero.root.visible=next==='sailing'||next!=='build'&&(!building&&!game.first||next==='create')
 homePreview.visible=next==='build'
 if(next==='create')relight()
 if(next==='quick')document.querySelector('.quick button')?.focus({preventScroll:true})
 orchardGifts.forEach((gift,j)=>gift.visible=!!s&&s.area===1&&s.aid36===j+1&&next!=='create')
 assemblySeats.visible=!!s&&s.area===2&&s.leg32>=3&&next!=='create'
 if(next==='play'){luggage.visible=!s.bagFound;refreshWorld();delivery.visible=s.jobs>0;updateHints()}
 fit()
}
function start(i){
 // The portrait preview uses the island regardless of the saved district.
 if(mode==='create')mode='boot'
 resetTransient();eyeArea45=-1;zoom=zoomGoal45=5.15
 park();surfaceNow()
 waypoint=-1;stomp=speedBlend=step=footTimer=0; slot=i;game=structuredClone(slots[i]);building=false;tilt=game.first?.1:.29;rebuildBlocks();rebuildHero(game);hero.root.rotation.y=pi-game.yaw;jump=lift=walkMix=0;drawHome(game);riding=false;relight();recover();align46();show('play');if(game.legacy){advance(0);show('legacy')}
}
function interact(){
 const shop=streetDoor();if(shop>=0)return openStreet(shop)
 if(nearDoor()&&!riding)return workAct('door')
 return interactStory()
}
function interactStory(){
 const s=game,i=nearest();if(waypoint===i)waypoint=-1
 if(i<0)return note(targetText())
 if(endHere41()){dismount();return show('end41')}
 if(routeHere40()){dismount();return show(s.reports===28?'route37':'studio38')}
 if(s.reports===27&&s.area===1&&i===0){dismount();return show('mail36')}
 if(s.reports===26&&s.area===0&&pier35Here()){dismount();return show('pier35')}
 if(i===hallIndex()){dismount();return openStreet(12)}
 if(i===8&&!town())return localAction(6)
 if(town()&&i===6){dismount();return show('business')}
 if(town())return townAction(i)
 if(i>=5||inland())return localAction(i)
 if(i<3)hero.root.rotation.y=Math.atan2(people[i].root.position.x-game.x,people[i].root.position.z-game.z)
 if(i===0)return aminaTalk()
 if(i===1){
  if(!s.cargo){
   if(s.jobs&&!s.answer)return show('receipt')
   if(!s.stall)return show('stall')
   return show('marketTalk')
  }
  return finishDelivery()
 }
 if(i===2){
  if(s.bought)return show('builderTalk')
  show('shop')
 }
 if(i===3){
  if(!s.bought)return note(L('Compra os materiais na oficina.','Buy supplies at the workshop.'))
  if(s.parts===6){s.entered=true;save();chime(true);return show('home')}
  s.x=0;s.z=-18.52;s.yaw=0;drawHome(s,true);show('build')
 }
 if(i===4){
  s.blue=true;drawHome(s);save();chime(true);if(!s.blueMark)return show('fortCode');show('play');note(L('Porta desbloqueada · Azul do Índico','Door unlocked · Indian Ocean blue'))
 }
}
function editBuild(action){
 if(mode!=='build')return
 let s=game
 if(action==='put'){s.parts++;hammer()}
 if(action==='turn')s.turn=(s.turn+1)%4
 if(action==='undo')s.parts=Math.max(0,s.parts-1)
 drawHome(s,true);save()
 if(s.parts===6||action==='exitbuild'){
  if(s.parts===6){[s.x,s.z]=door(s);s.yaw=-s.turn*pi/2;chime(true);note(L('Casa pronta! Usa E junto à porta.','House complete! Press E at the door.'))}
  recover();show('play')
 }else show('build')
}
function act(a){
 if(importing44)return
 if(a==='play'&&managing65())save()
 if(mode==='settings'&&(a==='read45'||a==='steady45'||/^rate45[012]$/.test(a))){
  if(a==='read45')read45=!read45
  else if(a==='steady45')steady45=!steady45
  else lookRate45=[.6,1,1.45][Number(a.slice(-1))]
  prefs();return show('settings')
 }
 if(mode==='settings'&&(a==='peace44'||a==='meter44')){
  if(a==='peace44')peace44=!peace44
  else meter44=!meter44
  prefs();return show('settings')
 }
 if(mode==='fainted'&&a!=='z-revive')return
 if(mode==='quick'&&a.startsWith('near-')){
  show('play');return useNearby(a.slice(5))
 }
 if(a.startsWith('rua-'))return act42(a.slice(4))
 if(a.startsWith('room-'))return roomAct(a.slice(5))
 if(a.startsWith('b-'))return builderAction(a.slice(2))
 if(a.startsWith('hall-'))return visitAct(a.slice(5))
 if(a.startsWith('z-'))return dailyAct(a.slice(2))
 if(a.startsWith('flat-'))return act75(a.slice(5))
 if(a.startsWith('firm-'))return firmAct65(a.slice(5))
 if(a.startsWith('dock-'))return act60(a.slice(5))
 if(a.startsWith('shop-'))return shopAct(a.slice(5))
 if(a==='light-switch')return switchLight()
 if(a.startsWith('w-'))return workAct(a.slice(2))
 if(a.startsWith('car-'))return fleetAct(a.slice(4))
 chime()
 if(a.startsWith('end-'))return endAction41(a.slice(4))
 if(a.startsWith('rota-'))return routeAct40(a.slice(5))
 if(a.startsWith('mail36-'))return mail36Action(a.slice(7))
 if(a.startsWith('pier35-'))return pier35Action(a.slice(7))
 if(a.startsWith('radio34-'))return radio34Action(a.slice(8))
 if(a.startsWith('hall33-'))return hall33Action(a.slice(7))
 if(a.startsWith('home32-'))return returnAction32(a.slice(7))
 if(a.startsWith('mp-'))return mpAct(a.slice(3))
 if(a.startsWith('mt-'))return mtAct(a.slice(3))
 if(a.startsWith('ck-'))return ckAct(a.slice(3))
 if(a.startsWith('xx-'))return xaiAct(a.slice(3))
 if(a.startsWith('mx-'))return maxixeAct(a.slice(3))
 if(a.startsWith('ih-'))return pierAct(a.slice(3))
 if(a.startsWith('sea-'))return lagoonAct(a.slice(4))
 if(a.startsWith('bay-'))return bayAct(a.slice(4))
 if(a.startsWith('br-'))return beiraAct(a.slice(3))
 if(a.startsWith('d-'))return dondoAct(a.slice(2))
 if(a.startsWith('m-'))return manicaAct(a.slice(2))
 if(a.startsWith('l-'))return lifeAct(a.slice(2))
 if(['openCase','collect','surface','dive','photoHelp'].includes(a)||a.startsWith('solve'))return northAct(a)
 if(a.startsWith('q-'))return questAction(a.slice(2))
 let s=game,k=parseInt(a.slice(-1)),cmd=a.slice(0,-1)
 if(cmd==='paint'){materialIndex=game.belt*9+k;return show('play')}
 if(/^mark[0-9]+$/.test(a)){chosen=Number(a.slice(4));return show('map')}
 if(['model','hair','shirt','skin','nickname'].includes(cmd)){
  s[cmd]=k;if(cmd==='model'){s.hair=k;s.shirt=k}
  return show('create')
 }
 if(mode==='settings'&&cmd==='sky'&&[0,1,2].includes(k)){
  look43=k
  try{localStorage.setItem('ekumi.light',String(k))}catch{}
  setDistrictLight();return show('settings')
 }
 if(cmd==='climate'&&[0,1,2].includes(k)){climate38=k;try{localStorage.setItem('ekumi.climate',String(k))}catch{}return show('settings')}
 if(cmd==='quality'){quality=k;prefs();return show('settings')}
 if(['prior','backup','restore','raw','retry'].includes(cmd))return slotAction44(cmd,k)
 if(cmd==='export')return exportSlot(k)
 if(cmd==='import'){if(mode!=='slots'||records44[k].dirty||records44[k].reason==='read')return;importSlot=k;return by('importer').click()}
 if(cmd==='resume')return slots[k]&&!records44[k].locked?start(k):show('slots')
 if(cmd==='replace'){if(!confirm(L('Começar outra partida neste espaço? Ao iniciar, perdes a anterior.','Start over in this slot? Starting will replace your old save.')))return;return act('fresh'+k)}
 if(cmd==='fresh'||a==='new'){
  const target=cmd==='fresh'?k:[1,2,3].find(j=>!slots[j]&&!records44[j].locked&&!records44[j].dirty)
  if(!target||records44[target]?.locked||records44[target]?.dirty){show('slots');return note(L('Escolhe um espaço. Exporta uma cópia antes de recomeçar.','Select a slot. Export a copy before starting over.'))}
  slot=target;park();surfaceNow();game=fresh();building=false;rebuildBlocks();createRot=.35;drawHome(game);return show('create')
 }
 switch(a){
 case 'continue':{const recent=lastSlot44();return recent?start(recent):show('slots')}
 case 'lang':en=!en;prefs();return show('title')
 case 'en':case 'pt':en=a==='en';refreshStreetSigns();refreshWords();cityPlaques.forEach(update=>update());prefs();return show('settings')
 case 'sound':sound=!sound;initSound();prefs();return show('settings')
 case 'settings':returnMode=mode;return show(a)
 case 'back':return show(mode==='settings'?returnMode:['bag','map'].includes(mode)?'play':'title')
 case 'rotate':createRot+=pi/2;return
 case 'begin':signal();save();chime(true);start(slot);advance(0);return show('arrival')
 case 'interact':return useNearby()
 case 'jump':return requestJump()
 case 'vehicle':return vehicleAction()
 case 'more':return show('quick')
 case 'track':return followStory()
 case 'stay':s.legacy=false;return keep()
 case 'prologue':s.legacy=false;s.roam=false;return s.area===2?keep():travel(2)
 case 'recap':if(!s.trust&&s.jobs){Object.assign(s,{legacy:false,roam:false,clock:true,bagFound:true,trust:1,met:true,stall:true});return keep(s.answer?'guidebook':'receipt')}return show('book')
 case 'accept':if(s.jobs||s.request||s.cargo||!s.trust||!s.stall||!s.met)return aminaTalk();s.request=true;s.met=true;s.roam=false;waypoint=-1;save();return show('play')
 case 'fish':return startCast()
 case 'pull':return reelFish()
 case 'sail':return embark()
 case 'skip':return arrive()
 case 'harvest':if(s.jobs||!s.request||s.cargo||s.harvest)return show('guidebook');s.harvest=1;waypoint=-1;save();return show('play')
 case 'view':building=false;s.first=!s.first;tilt=s.first?.08:.29;save();return show('play')
 case 'roam':s.tracking=false;s.roam=!s.roam;waypoint=-1;save();return show('play')
 case 'freebuild':return toggleBuilding()
 case 'addCube':return changeBlock(false)
 case 'delCube':return changeBlock(true)
 case 'buy':if(s.coins<600)return note(L('Faltam meticais. Podes fabricar ou usar a maquete.','Not enough cash. Try crafting or the model.'));if(!s.bought&&s.coins>=600){s.bought=true;s.coins-=600;save();chime(true)}return show('play')
 case 'streetRoute':chosen=6;return act('orient')
 case 'orient':{
  if(!s.tracking&&chosen===locationIndex()&&mission()[0]<=40)return followStory()
  waypoint=chosen;lastRadar=-1
  const path=findRoute(chosen),[x,z]=path[1]||locations()[chosen]
  s.yaw=Math.atan2(x-s.x,s.z-z);return show('play')
 }
 case 'reset':surfaceNow();park();if(town()){townSpawn();building=false;return keep()} {const land=inland();s.x=land?-36:0;s.z=land?20:22;s.yaw=land?-pi/2:0;building=false;}save();return show('play')
 case 'save':return save(true)
 case 'leave':save();return show('title')
 case 'put':case 'turn':case 'undo':case 'exitbuild':return editBuild(a)
 case 'pause':save();return show('pause')
 default:return show(a)
 }
}
ui.onclick=e=>{let b=e.target.closest('[data-act]');if(b)act(b.dataset.act)}


const keys=new Set        ()
let speedBlend=0,walkMix=0,jump=0,lift=0,stomp=0,stare=0
function faceSmooth(current,target,k){return current+Math.atan2(sin(target-current),cos(target-current))*k}
let lastTime=0,step=0,drag=null,stickId=null,joyX=0,joyY=0,tilt=.29,zoom=5.15
const v=new T.Vector3(),aim=new T.Vector3()
let viewport44=null
function fit(){
 let w=Math.max(1,innerWidth),h=Math.max(1,innerHeight)
 if(viewport44&&viewport44.w===w&&viewport44.h===h&&viewport44.quality===quality)return
 viewport44={w,h,quality}
 camera.aspect=w/h;camera.fov=w<h?65:54;camera.updateProjectionMatrix()
 const scale=Math.min([.8,1,1.5][quality],Math.sqrt([610000,1190000,2100000][quality]/(w*h)))
 coastFinish(quality);seaQuality();renderer.setPixelRatio(scale*renderBudget);renderer.setSize(w,h,false)
 renderer.shadowMap.enabled=quality>0;renderer.shadowMap.needsUpdate=true
 if(inRoom47())streetRoom.still47=true
 if(hero&&mode==='pause'&&!document.hidden)renderer.render(scene,camera)
}
addEventListener('resize',fit)
addEventListener('keydown',e=>{
 if(album49)return
 if(importing44)return
 if(e.code==='Escape'&&e.repeat){e.preventDefault();return}
 if(building&&mode==='play'&&(e.ctrlKey||e.metaKey)&&['KeyZ','KeyY'].includes(e.code)){
  e.preventDefault();if(!e.repeat)builderAction(e.shiftKey||e.code==='KeyY'?'redo':'undo');return
 }
 if(e.ctrlKey||e.altKey||e.metaKey)return
 const k=e.code
 if((mode==='play'||mode==='ckDrive')&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(k))e.preventDefault()
 if(mode==='mpBus'||mode==='mpStop'){
  if(['KeyF','Escape'].includes(k)&&!e.repeat){e.preventDefault();return mode==='mpStop'&&k==='KeyF'?mpAct('ride'):show('play')}
  return
 }
 if(mode==='ckDrive'){
  if(['KeyF','Escape'].includes(k)&&!e.repeat){e.preventDefault();return ckAct('park')}
  if(['Space','KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)){keys.add(k);e.preventDefault()}
  return
 }
 if(mode==='ckField'&&k==='KeyF'&&!e.repeat){e.preventDefault();return ckAct('drive')}
 if(Object.values(roomModes).includes(mode)&&k==='KeyQ'){
  if(!e.repeat)show('quick')
  return
 }
 if(mode==='quick'&&k==='KeyE'){
  if(!e.repeat&&nearbyActions().length){show('play');useNearby()}
  return
 }
 if((mode==='quick'&&k==='KeyQ')||(mode==='paperView'&&k==='KeyE')||(['garage','roadside'].includes(mode)&&k==='KeyF')){
  if(!e.repeat)show('play')
  return
 }
 if(mode==='fainted'){if(k==='Enter')act('z-revive');return}
 if(mode==='arcade')return arcadeKey(e)
 if(mode==='fishing'&&['KeyE','Space'].includes(k)&&!e.repeat){e.preventDefault();return reelFish()}
 if(mode==='penalties'&&!e.repeat&&['ArrowLeft','ArrowRight','Space'].includes(k)){
  e.preventDefault();return kick(k==='ArrowLeft'?-1:k==='ArrowRight'?1:0)
 }
 if(mode==='passage'&&['Escape','KeyE'].includes(k)&&!e.repeat){e.preventDefault();return finishPassage()}
 if(k==='Escape'){
  if(mode==='previous44')return show('slots')
  if(mode==='fitting'){e.preventDefault();return mirrorAct39('exit')}
  if(mode==='exhibit'||mode==='postcard'||mode==='retail'||mode==='radio47'||mode==='board47')return show('arcade')
  e.preventDefault()
  if(mode==='sailing')return arrive()
  if(mode==='legacy')return act('stay')
  if(mode==='play'&&building)return originCell?builderAction('drop'):toggleBuilding()
  if(mode==='play')act('pause')
  else if(mode==='build')editBuild('exitbuild')
  else if(['settings','bag','map','slots','create','credits'].includes(mode))act('back')
  else if(!['title','boot'].includes(mode))show('play')
  return
 }
 if(mode==='play'){
  keys.add(k)
  if(e.repeat)return
  if(building){
   const tool={KeyQ:'tools',KeyT:'turn',KeyU:'undo',KeyY:'redo',KeyX:'drop',KeyC:'copy'}[k]
   if(tool)return builderAction(tool)
  }
  if(k==='KeyO'&&!building)return shopAct('open')
  if(k==='KeyQ'&&!building)return show('quick')
  if(k==='KeyR'&&!building)return switchLight()
  if(k==='KeyK')return workAct('craft')
  if(k==='KeyY'&&!building)return fleetAct('local')
  if(k==='KeyU'&&!building)return fieldUse()
  if(k==='KeyN'&&!building)return show('conduct')
  if(k==='KeyL'&&!building&&nearPaper())return act('l-pick')
  if(k==='KeyP'&&!building)return act('l-phone')
  if(k==='KeyT'&&!building)return act(riding?'l-ride0':'l-garage')
  if(k==='KeyC'&&swimming())return act('l-depth')
  if(k==='KeyX'&&game.tracking&&!building)return act('l-stop')
  if(k==='KeyF'&&!building)return vehicleAction()
  if(k==='KeyJ')return show('book')
  if(k==='KeyH'&&!building){ui.classList.toggle('scenic');return}
  if(k==='KeyV')return act('view')
  if(k==='KeyG')return toggleBuilding()
  if(building&&/^Digit[1-9]$/.test(k))return act('paint'+(Number(k.slice(-1))-1))
  if(building&&k==='KeyZ')return workAct('belt')
  if(building&&k==='KeyR')return changeBlock(true)
  if(building&&k==='KeyE')return changeBlock(false)
  if(k==='Space'&&submerged)return act('surface')
  if(k==='Space'&&!riding)requestJump()
  if(k==='KeyE')act('interact')
  if(k==='KeyM')show('map')
  if(k==='KeyI')show('bag')
  if(k==='KeyB')nearest()===3&&!building?interact():toggleBuilding()
 }else if((mode==='book'&&k==='KeyJ'||mode==='map'&&k==='KeyM'||mode==='bag'&&k==='KeyI')&&!e.repeat)show('play')
 else if(mode==='build'&&!e.repeat){
  if(k==='KeyR')editBuild('turn')
  if(k==='KeyZ')editBuild('undo')
  if(k==='KeyB')editBuild('exitbuild')
 }
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',suspend44)
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend44()})
setInterval(()=>{if(!document.hidden&&['play','build'].includes(mode))save()},60000)
addEventListener('wheel',e=>{if(building&&mode==='play'){if(e.deltaY)act('paint'+((materialIndex+Math.sign(e.deltaY)+9)%9));return}if(mode==='play'&&!game.first&&!e.ctrlKey){
 const unit=e.deltaMode===1?24:e.deltaMode===2?300:1
 zoomGoal45=clamp(zoomGoal45+e.deltaY*unit*.004,2.6,7.8)
}})
addEventListener('pointerdown',e=>{
 if(album49)return
 const pedal=e.target.closest('#brake')
 if(pedal){if(pedalId!==null)return;pedalId=e.pointerId;pedal.setPointerCapture(e.pointerId);e.preventDefault();return}
 if(e.target.closest('button,section'))return
 if(mode==='play'&&envelope.visible&&nearPaper()&&e.target===renderer.domElement){
  const ndc=v.copy(envelope.position).project(camera)
  if(ndc.z<1&&Math.hypot(e.clientX-(ndc.x+1)*innerWidth/2,e.clientY-(1-ndc.y)*innerHeight/2)<Math.max(44,innerHeight*.11))return act('l-pick')
 }
 if(building&&mode==='play'&&e.button===1){e.preventDefault();return builderAction('copy')}
 if(building&&mode==='play'&&e.button===2){changeBlock(true);return}
 if(e.target.closest('#stick')){if(stickId!==null)return;stickId=e.pointerId;readStick(e);by('stick').setPointerCapture(e.pointerId);return}
 if(mode==='build'&&e.target===renderer.domElement&&e.button===0){
  if(!game.parts){
   const ray=new T.Raycaster()
   ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},camera)
   let p=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3())
   if(p&&Math.abs(p.x)<4&&Math.abs(p.z+23)<4){
    game.hx=clamp(Math.round(p.x),-1,1);game.hz=-23+clamp(Math.round(p.z+23),-1,1)
   }else return
  }
  editBuild('put')
 }else if(!drag&&(mode==='play'||mode==='create'))drag={id:e.pointerId,x:e.clientX,y:e.clientY,total:0}
})
addEventListener('pointermove',e=>{
 if(e.pointerId===stickId&&by('stick'))readStick(e)
 if(!drag||drag.id!==e.pointerId)return
 if(mode==='play'){const delta=(e.clientX-drag.x)*.007*lookRate45;if(riding)lookAside=clamp(lookAside+delta,-2.7,2.7);else game.yaw+=delta;tilt=clamp(tilt+(e.clientY-drag.y)*.004*lookRate45,building||game.first?-1.34:-.05,building||game.first?1.46:.9);drag.total+=Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y)}
 if(mode==='create')createRot+=(e.clientX-drag.x)*.015
 drag.x=e.clientX;drag.y=e.clientY
})
renderer.domElement.addEventListener('contextmenu',e=>{if(building)e.preventDefault()})
function release(e){if(e.pointerId===pedalId)pedalId=null;
if(drag?.id===e.pointerId){
 if(e.type==='pointerup'&&building&&drag.total<5&&mode==='play')changeBlock(false)
 drag=null
}
 if(stickId===e.pointerId){stickId=null;joyX=joyY=0;if(by('stick'))by('stick').firstChild.style.transform=''}}
addEventListener('lostpointercapture',release);addEventListener('pointerup',release);addEventListener('pointercancel',release)
// Keep the shortcut, touch prompt and menu on the same ordered list.
// A tracked stop takes precedence. Optional actions remain available through Q.
function nearbyActions(near=nearest()){
 if(building)return []
 const list=[],add=(id,title)=>list.push({id,title})
 const door=riding?null:nearDoor(),light=riding?null:houseLight()
 const shop=streetDoor(near),spot=fieldSpot()
 if(sideNear())add('l-stop',game.side>=13?jobPrompt():L('Registar paragem','Check in'))
 if(lead42&&hostNear42(lead42.k)){
  add('rua-near',event42(lead42.k))
  if(lead42.k===2&&list.length>1)list.unshift(list.pop())
 }
 const items=roomItems()
 // Keep doors in reach, but prefer a closer bed, table or shelf.
 const furnitureFirst=items.length&&(!door||items[0].d+.05<Math.hypot(game.x-door[0],game.z-door[2]))
 if(furnitureFirst)list.push(...items)
 if(door)add('w-door',game.openDoors.includes(door[0]+','+door[2])?L('Fechar porta','Close door'):L('Abrir porta','Open door'))
 if(!furnitureFirst)list.push(...items)
 if(shop>=0)add('street',businessNames()[shop])
 if(near>=0)add('story',actionText(near))
 const paper=!found(game.area)&&nearPaper(),[px,pz]=mailSpots[game.area]
 const read=()=>add('l-pick',L('Ler carta','Read letter'))
 const paperFirst=paper&&(!spot||Math.hypot(game.x-px,game.z-pz)<=spot.distance)
 if(paperFirst)read()
 if(spot){
  const {type,i}=spot
  add('l-use',type?[L('Cortar madeira','Chop wood'),L('Extrair barro','Dig clay'),L('Abrir caixote','Open crate')][resources[i][0]]:L('Recolher ','Collect ')+toolTitle(i))
 }
 if(paper&&!paperFirst)read()
 if(light)add('light-switch',light[4]&SWITCHED_OFF?L('Acender luz','Switch on'):L('Apagar luz','Switch off'))
 const npc=neighbours()
 if(npc)add('l-conduct',npc.corner40?npc.day.name+' · '+event42(npc.corner40==='stall'?0:1):L('Morador','Resident'))
 return list
}
function useNearby(id=''){
 if(mode!=='play'||building)return
 const choices=nearbyActions(),item=id?choices.find(c=>c.id===id):choices[0]
 if(!item)return note(targetText())
 if(item.id==='story')return interactStory()
 if(item.id==='street')return openStreet(streetDoor())
 return act(item.id)
}
function vehicleAction(){
 if(mode!=='play'||building)return
 if(riding)return rideSelect(0)
 if(mpAtStop()>=0)return mpAct('ride')
 if(byTractor())return ckAct("drive")
 if(swimming())return note(L('Regressa a terra.','Return to shore.'))
 if(fleetArea!==game.area)layoutFleet()
 const i=nearestRide()
 if(!i)return show('garage')
 if(!owns(i)&&!hired(i))return fleetAct('local')
 carChoice=i
 return fleetAct('drive')
}
function refreshActions(near){
 const choices=nearbyActions(near),el=by('prompt'),more=by('moreActions')
 const title=choices[0]?.title||''
 if(el.dataset.title!==title){
  el.dataset.title=title;el.innerHTML=title?key('E')+title:'';el.hidden=!title
 }
 if(more){
  const count=choices.length-1
  more.hidden=count<1
  if(count>0){
   const hint=choices.slice(1).map(c=>c.title).join(' · ')
   if(more.title!==hint){more.textContent='+'+count;more.title=hint;more.setAttribute('aria-label',hint)}
  }
 }
 const board=by('board')
 if(board){
  if(fleetArea!==game.area)layoutFleet()
  const i=riding?motor||1:nearestRide()
  const text=riding?L('Sair','Get off'):mpAtStop()>=0?L('Chapa','Minibus'):byTractor()?L('Tractor','Tractor'):!i?L('Garagem','Garage'):(owns(i)||hired(i)?L('Entrar · ','Ride · '):'')+vehicleName(i)
  board.hidden=swimming()
  if(board.dataset.title!==text){board.dataset.title=text;board.innerHTML=key('F')+text}
 }
}
function quickPage(){
 const options=nearbyActions().map(({id,title},i)=>btn('near-'+id,(i?'':key('E'))+title,i?'':'gold')).join('')
 const links=[
  ['guidebook',L('Pista','Hint')],['l-jobs',L('Trabalhos','Jobs')],
  ['book',L('Diário','Journal')],['map',L('Mapa','Map')],
  ['bag',L('Mochila','Bag')],['z-pack',L('Saúde','Health')],
  ['l-phone',L('Celular','Phone')],['shop-open',L('Lojas','Shops')],
  ['l-garage',L('Garagem','Garage')],['l-equipment',L('Utensílios','Tools')],
  ['w-craft',L('Fabricar','Craft')],['freebuild',L('Construir','Build')]
 ]
 return panel(L('Acções','Actions'),(options?'<div class="actionGrid nearbyGrid">'+options+'</div>':'')+
  '<div class="actionGrid">'+links.map(([id,title])=>btn(id,title)).join('')+'</div>'+
  '<p class="mini">'+controlHelp()+'</p>'+btn('play',L('Voltar ao jogo','Back to game'),'full gold'),'center quick')
}
function controlHelp(){
 return L('E interage, lê e usa utensílios. F entra ou sai de veículos e abre a garagem à distância. Q mostra as acções. Espaço trava. S trava e depois faz marcha-atrás. Esc volta ou pausa.','E interacts, reads and uses tools. F gets in or out of vehicles and opens the garage from a distance. Q shows actions. Space brakes. S slows down then reverses. Esc goes back or pauses.')
}
function updateHints(){
 radar()
 const near=nearest(),el=by('prompt'),pin=by('pin'),i=destination(),[x,z]=locations()[i]
 if(!el)return
 if(!building)refreshActions(near)
 const off=!guided44()||near===i||building||!!houseLight()
 if(pin.hidden!==off)pin.hidden=off
 if(!off){
  let u=x,w=z,corner=false
  for(let j=1;j<route.length-1;j++){
   const p=route[j]
   if((p[0]-game.x)**2+(p[1]-game.z)**2>2.4025){u=p[0];w=p[1];corner=true;break}
  }
  v.set(u,corner?1.52:i===1?3.8:2.8,w).project(camera)
  const on=v.z>=-1&&v.z<1&&Math.abs(v.x)<.88&&Math.abs(v.y)<.76
  const kind=on?corner?'bend':'goal':'edge'
  if(pin.dataset.kind!==kind)pin.dataset.kind=kind
  // Screen edges follow the actual view, including looking sideways in a vehicle.
  const right=(u-game.x)*camera.matrixWorld.elements[0]+(w-game.z)*camera.matrixWorld.elements[2]
  const left=on?Math.round((v.x+1)*500)/10:50
  const top=on?Math.round((1-v.y)*500)/10:32
  const text=on?(corner?'◇':'◆'):(right<0?'◀ ':'▶ ')+label(i)
  if(pin.textContent!==text)pin.textContent=text
  if(pin.style.left!==left+'%')pin.style.left=left+'%'
  if(pin.style.top!==top+'%')pin.style.top=top+'%'
 }
 const depth=by('depth')
 if(depth)depth.hidden=!swimming()
 const leap=by('jumpKey')
 if(leap)leap.hidden=swimming()||riding
 if(game.seconds>12)document.querySelector('.help')?.remove()
}
const held=(a,b)=>Number(keys.has(a)||keys.has(b))
// A camera boom against expanded boxes. Each wall is tested once, regardless of zoom.
// The first-person view never casts a ray behind the player.
let zoomGoal45=5.15,eyeDeck45=0,eyeArea45=-1,eyeX45=0,eyeZ45=0
function boom45(x,z,ax,az,y,slope,reach){
 const ix=Math.abs(ax)<1e-8?0:1/ax,iz=Math.abs(az)<1e-8?0:1/az
 function box(cx,cz,w,d,h){
  const dx=cx-x,dz=cz-z
  if(Math.abs(dx)>w+reach||Math.abs(dz)>d+reach)return
  let a=.36,b=reach
  if(ix){
   const near=(dx-(ix>0?w:-w))*ix,far=(dx+(ix>0?w:-w))*ix
   a=Math.max(a,near);b=Math.min(b,far)
  }else if(Math.abs(dx)>w)return
  if(a>b)return
  if(iz){
   const near=(dz-(iz>0?d:-d))*iz,far=(dz+(iz>0?d:-d))*iz
   a=Math.max(a,near);b=Math.min(b,far)
  }else if(Math.abs(dz)>d)return
  if(a>b||y+slope*(slope<0?b:a)>h+.12)return
  if(slope<0&&y+slope*a>h+.12)a=(h+.12-y)/slope
  reach=Math.max(.32,a-.055)
 }
 for(const o of streetWalls)box(o[0],o[1],o[2]*.5+.26,o[3]*.5+.26,Infinity)
 for(const o of blockers)if(!o.walker45)box(o.x,o.z,o.w*.5+.23,o.d*.5+.23,o.h)
 if(game.parts)box(game.hx,game.hz,2.22,2.22,Infinity)
 if(busy.size)for(let n=.36;n<reach;n+=.16){
  if(occupied(x+ax*n,z+az*n)){reach=Math.max(.32,n-.16);break}
 }
 return reach
}
function playerCamera45(g,deck,dt){
 if(!drag)lookAside*=Math.exp(-dt*6)
 const gaze=g.yaw+lookAside,ax=-sin(gaze),az=cos(gaze)
 const snap=eyeArea45!==g.area||dt<=0||Math.abs(eyeX45-g.x)+Math.abs(eyeZ45-g.z)>2.5
 eyeArea45=g.area;eyeX45=g.x;eyeZ45=g.z
 eyeDeck45=snap||building?deck:deck+(eyeDeck45-deck)*Math.exp(-dt*(steady45?9:16))
 const base=eyeDeck45
 zoom+= (zoomGoal45-zoom)*(-Math.expm1(-dt*11))
 if(g.first||building){
  armLength=0;hero.root.visible=false
  const eye=base+(motor===3?1.46:1.78)+jump+(steady45||riding||building?0:.023*walkMix*sin(step*2))
  camera.position.set(g.x,eye,g.z)
  camera.lookAt(g.x-ax*cos(tilt),eye-sin(tilt),g.z-az*cos(tilt))
  return
 }
 const slope=Math.tan(tilt),follow=steady45?0:chase
 let len=(zoom+follow*1.55+(motor===3?.82:0))*cos(tilt)
 if([14,15].includes(g.area)&&isRoom(g.x,g.z))len=Math.min(len,2.85/Math.max(.7,slope))
 len=boom45(g.x,g.z,ax,az,base+1.43,slope,len)
 // A wall must retract the camera immediately. Only soften the return.
 armLength=!snap&&armLength&&armLength<len?len+(armLength-len)*Math.exp(-dt*(steady45?5:9)):len
 len=armLength
 hero.root.visible=len>1.95&&motor!==3
 camera.position.set(g.x+ax*len,base+1.43+len*slope,g.z+az*len)
 camera.lookAt(g.x-ax*(1.9+follow),base+1.16,g.z-az*(1.9+follow))
 if(motor===3&&len<1.9)auto.visible=false
}
function advance(dt){
 const g=game
 const [fy,rx]=riding?vehicleStick(joyY,joyX):[joyY,joyX]
 const f=held('KeyW','ArrowUp')-held('KeyS','ArrowDown')+fy,r=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft')+rx
 const sprint=!riding&&g.energy>5&&!tired&&(Math.hypot(joyX,joyY)>.94||keys.has('ShiftLeft')||keys.has('ShiftRight'))
 const px=g.x,pz=g.z
 if(riding&&[14,15].includes(g.area)&&g.z>=82&&g.z<83.5&&Math.abs(Math.abs(g.x)-7.65)<1.89&&f>.2&&cos(g.yaw)>.3){dismount();show('play');note(L('Entrada a pé','Continue on foot'))}
 if(riding)drive(dt,f,r)
 else footStep(dt,f,r,sprint)
 const dx=g.x-px,dz=g.z-pz
 g.seconds+=dt;shifts65(dt);tickClock(dt);checkReply(g)
 if(lifeTick(dt,sprint,Math.hypot(g.x-px,g.z-pz)))return
 const travel=Math.hypot(g.x-px,g.z-pz)
 walkMix+=(Number(travel>.0001)-walkMix)*(1-Math.exp(-dt*15))
 speedBlend+=((sprint?1:0)-speedBlend)*(1-Math.exp(-dt*8))
 step+=travel*(3.33-.83*speedBlend)
 if(jump>0||lift>0){
  jump+=dt*(lift-5*dt);lift-=10*dt
  if(jump<=0){jump=lift=0;stomp=.155;footTimer=Math.floor(step/pi);if(!swimming())stepSound(g.x,g.z,true)}
 }
 if(jumpBuffer>0){
  if(!jump&&!lift)requestJump()
  jumpBuffer=Math.max(0,jumpBuffer-dt)
 }
 stomp=Math.max(0,stomp-dt)
 if(!swimming()&&shoreMix===0&&!riding&&!jump&&travel>.001&&Math.floor(step/pi)!==footTimer){footTimer=Math.floor(step/pi);stepSound(g.x,g.z)}
 const deck=deckLevel(g.x,g.z)
 hero.root.position.set(g.x,deck,g.z)
 hero.root.rotation.y=faceSmooth(hero.root.rotation.y,riding?pi-g.yaw:travel>.00001?Math.atan2(dx,dz):hero.root.rotation.y,1-Math.exp(-dt*16))
 const air=Math.min(1,jump*3.2)
 const drift=travel>.00001?Math.atan2(dx,dz)-hero.root.rotation.y:0
 const bank=riding?0:clamp(sin(drift)*2,-1,1)
 const land=stomp>0&&!riding?sin(pi*stomp/.155):0
 hero.pose(step,walkMix*(1-air*.68),speedBlend,air,g.seconds,air>.45?3:sprint&&walkMix>.2||riding||swimming()?2:0,false,land,bank)
 if(riding)hero.root.rotation.y=pi-g.yaw
 cyclePose();vehiclePose(dt,dt?travel/dt:0,r);hero.body.position.y+=jump-.05*land
 hero.spot.scale.setScalar(1-jump*.25)
 playerCamera45(g,deck,dt)
 waterPose(dt);flutter();beiraFrame();fieldFrame(dt);camera.updateMatrixWorld();updateHints();blockAim();workTick(dt);fleetTick(dt);vehicleAudio(dt,dt?travel/dt:0);surround(dt);marketSound(dt)
}
let count44=0,since44=0
function measure44(ms){
 if(!meter44||mode!=='play'){since44=0;return}
 if(!since44){since44=ms;count44=0;return}
 count44++
 if(ms-since44<1200)return
 const el=by('fps44')
 if(el)el.textContent=Math.round(count44*1000/(ms-since44))+' FPS'
 since44=ms;count44=0
}
function suspend44(){
 if(streetRoom&&mode==='arcade')streetRoom.seek=-1
 cancelMotion();since44=0
 if(mode==='play'&&!building)act('pause')
 else if(mode==='build'||mode==='play'||managing65()||atHome75())save()
}
addEventListener('beforeunload',e=>{
 if(importing44||pending44||records44.some(r=>r.dirty)){e.preventDefault();e.returnValue=''}
})
renderer.domElement.addEventListener('webglcontextlost',e=>{
 e.preventDefault();suspend44()
 note(L('Gráficos interrompidos. A aguardar recuperação.','Graphics interrupted. Waiting for recovery.'))
})
renderer.domElement.addEventListener('webglcontextrestored',()=>{viewport44=null;fit();lastTime=0;note(L('Gráficos recuperados','Graphics restored'))})
function frame(ms){
 requestAnimationFrame(frame)
 if(!hero||['boot','title','settings','slots','previous44','credits','pause'].includes(mode)||document.hidden){lastTime=ms;return}
 if(ms-lastTime<(quality===0?31:15))return
 paceLight(ms-lastTime);const dt=Math.min(.08,(ms-lastTime)/1000);lastTime=ms
 if(mode!=='play'&&mode!=='phone')bicycle.visible=scooter.visible=auto.visible=false
 if(mode==='round42'){beatFrame42(ms);return}
 if(film41())return riverFrame41(ms*.001)
 if(onAir40())return interview40(ms*.001)
 if(mode==='fitting')return mirrorFrame39(dt,ms*.001)
 if(mode==='create'){
  let portrait=innerWidth/innerHeight<.8
  hero.root.position.set(-.1,0,21.9);hero.root.rotation.y=createRot;hero.pose(0,0,0,0,ms*.001,7)
  camera.position.set(-.1,1.4,portrait?26.6:25.55);camera.lookAt(-.1,portrait?-.35:1.21,21.9)
  if(!portrait)camera.rotateY(-Math.atan(.225*camera.aspect))
 }else if(mode==='play')advance(dt)
 else if(mode==='build'){
  let k=Math.max(1,1.15/camera.aspect)
  camera.position.set(-3.6*k,8.12*k,-23+8.5*k);camera.lookAt(0,1.27,-22.3)
 }
 if(mode==='sailing')sailing(dt,ms*.001)
 else{
  taxi.position.y=-.32+.075*sin(ms*.00165);taxi.rotation.z=.04*sin(ms*.0018)
  taxi.rotation.y=inland()?0:pi/2
 }
 if(mode==='penalties')pitchFrame(dt)
 if(mode==='concert')choirFrame(dt)
 if(lagoon)lagoonFrame(dt,ms*.001)
 if(estuary)estuaryFrame(dt,ms*.001)
 if(mode==='passage')return passageFrame(dt,ms*.001)
 if(maxixeScene)maxixeFrame(dt,ms*.001)
 if(xaiScene)xaiFrame(dt,ms*.001)
 if(ckScene)ckFrame(dt,ms*.001)
 if(mpScene)mpFrame(dt,ms*.001)
 if(mode==='giantView'){giantFrame(dt);return}
 if(mode==='fishing'){castFrame(dt);return}
 if(inRoom47()){
  if(managing65())shifts65(dt)
  if(mode==='arcade')arcadeFrame(dt)
  else if(streetRoom.still47){arcadeFrame(0);streetRoom.still47=false}
  return
 }
 weatherFrame38(ms*.001,dt);sunShade46()
 sky.position.copy(camera.position)
 coast(ms*.001)
 people.forEach((p,i)=>{
  const delta=v.copy(hero.root.position).sub(p.root.position),dist=delta.length()
  const walking=i===3||i===5||p.route
  if(walking){
   const old=p.root.position.z
   if(mode==='play'&&dist>2.25)p.pace+=dt
   const phase=p.pace*(p.route?.rate||.63)
   const z=p.anchor+clamp(1.21*sin(phase),-1,1)*(p.route?.radius||(i===3?1.94:2.49))
   if(Math.hypot(hero.root.position.x-p.root.position.x,hero.root.position.z-z)>.84)p.wall.z=p.root.position.z=z
   const dz=p.root.position.z-old
   p.stride+=Math.abs(dz)*3.5
   p.blend+=(Math.min(1,Math.abs(dz)/Math.max(.001,dt*1.42))-p.blend)*(1-Math.exp(-9*dt))
   if(Math.abs(dz)>.0001)p.base=dz>0?0:pi
  }
  // Portrait cameras sit behind the public walkway. Keep spectators off the shooting line.
  if(dist>29||mode==='play'&&coversPlayer(p.root.position.x,p.root.position.z)||mode==='penalties'&&p.root.position.x<3){p.root.visible=false;return}
  p.root.visible=true
  const speaks=mode==='bento'&&p.local==='bento'||mode==='paula'&&p.local==='paula'||mode==='streetChat'&&p===speaker||i===7&&mode==='safina'||i===8&&mode==='guide'||i===0&&['amina','reminder'].includes(mode)||i===1&&['celina','marketTalk'].includes(mode)||i===2&&['shop','builderTalk'].includes(mode)
  const t=ms*.001+i,weight=1-Math.exp(-dt*7)
  const alarm=flinch&&p===rebuff,avoid=dist<3.7&&trustScore()<35
  p.pose(p.stride,p.blend,0,0,t,alarm?3:avoid?4:dist<3.7?1:0,speaks&&!alarm&&!avoid)
  p.root.rotation.y=faceSmooth(p.root.rotation.y,speaks||dist<2.3?Math.atan2(delta.x,delta.z):p.base,weight)
  if(p.blend>.1){p.head.rotation.y+=.17*sin(p.pace*1.78);return}
  p.head.rotation.x=speaks?.066*sin(7*t):.02*cos(2*t)
  p.head.rotation.y=dist<4.4?.04*sin(3*t):.21*sin(.9*t)
  p.greet=(p.greet||0)+(Number(speaks||dist<3.7)-(p.greet||0))*weight
  p.arms[1].rotation.x=-.63*p.greet+.05*sin(2*t)
  p.elbows[1].rotation.x=-.15-p.greet*(speaks?1.08+.25*sin(t*5):1.63)
  p.arms[1].rotation.z=.085+p.greet*(speaks?.29:.74+.18*sin(t*6.2))
  p.arms[0].rotation.z=-.095-.026*sin(1.7*t)
  if(speaks&&!avoid){
   const phrase=.5+.5*sin(t*3.6+.4*sin(t*1.7))
   p.elbows[0].rotation.x-=.84*phrase
   p.arms[0].rotation.z-=.23*phrase
   p.head.rotation.z+=.072*sin(2.6*t)
  }
  p.body.position.y=.011*sin(2*t);p.body.rotation.z=.015*sin(1.2*t)
  if(flinch&&p===rebuff){p.body.rotation.x=-.38*sin(flinch*4);p.head.rotation.y=.5;p.arms[1].rotation.x=-1.27}
  else if(p===rebuff){p.body.rotation.x=0;rebuff=null}
  if(avoid){p.arms[1].rotation.x=.26;p.arms[1].rotation.z=.12;p.head.rotation.y=.8}
 })
 streetFrame(ms*.001,dt);footTraffic(dt);if(mode==='play')streetCycle(dt);streetLife40(dt);bearing42();lights43()
 if(mode==='ckDrive')scene.fog.density=.006
 groundShadow(hero);if(swimming())hero.shade.visible=false;people.forEach(groundShadow)
 drawTown65();measure44(ms)
}
// Render one full-resolution view at a time without starting a game loop.
function photograph49(shot){
 const [a,leg,time,side,front,high,aim,skyTime,wet,target=.58,eye=1.22,focusZ]=shot
 storm38.value=wet38.value=0;look43=0;game.dayMinute=skyTime;climate38=wet?2:1
 travel(a);layoutFleet();show('play');setDistrictLight()
 const van=traffic.find(v=>v.bus40)
 const b=van.bus40,q=b.stops[leg]||b.stops[0]
 b.next=q
 const [x,z]=roadPose(van.path,q.s)
 game.x=x+q.ax*side+q.fx*front;game.z=z+q.az*side+q.fz*front
 game.first=true;hero.root.visible=false;hero.shade.visible=false
 game.seconds=10.2
 camera.position.set(game.x,high,game.z)
 camera.aspect=16/9;camera.fov=aim;camera.near=.07
 camera.lookAt(x+q.ax*target,eye,focusZ??(z+q.az*target))
 camera.updateProjectionMatrix();camera.updateMatrixWorld()
 renderer.setPixelRatio(1);renderer.setSize(1920,1080,false)
 renderer.shadowMap.enabled=true;renderer.shadowMap.needsUpdate=true
 const lane=traffic.filter(o=>o.path===van.path)
 lane.forEach((other,i)=>{if(other!==van)other.s=(q.s+i*van.span/lane.length)%van.span})
 van.s=q.s+Math.min(time,0);van.speed=0;van.pause=0;b.boarding=Math.max(0,time)
 b.unload=!!q.run;b.signalled=false;b.depart=null;b.release=0
 streetCycle(0)
 for(let n=0;n<5;n++)footTraffic(.016)
 if(wet===2){weatherFrame38(10.2,4);climate38=1}
 streetLife40(.016);beiraFrame();streetFrame(10.2,.016);weatherFrame38(10.2,3);sunShade46()
 sky.position.copy(camera.position);coast(10.2);lights43()
 renderer.render(scene,camera)
 mode='boot'
 return renderer.domElement
}
function dockPhoto60(id){
 // Gallery sessions use temporary state and never access the player's slots.
 camera.aspect=16/9;renderer.setPixelRatio(1);renderer.setSize(1920,1080,false)
 openStreet(id)
 if(id>=17){frameFlat75(.016)}else if(id>=15){
  const f=game.stalls65[id-15],copy={...f}
  try{
   f.owned=f.live=f.staff=f.next=true;f.age=18.8;f.turns=1
   f.route={...newRoute70(),wide:true,built:true,local:true,next:true}
   streetRoom.walking=true;shopX=2.65;shopZ=3.05;frameFirm65(.016)
  }finally{Object.assign(f,copy)}
 }else frame60(.016)
 mode='boot'
 return renderer.domElement
}
function gallery49(){
 const status=by('status49')
 const shots=[
  [17],[18],[15],[16],[13],[14],
  [16,1,-1,-16.47,5.67,4.72,60,1041,0,-21.31,4.12,75.32],
  [16,1,-1.15,2.35,5.15,1.45,55,1030,2,1.08,1.374,90],
  [23,0,-1.36,2.27,6.41,1.24,37,1150,1],
  [4,1,1.14,5.87,3.69,2.14,38,600,0],
  [6,1,1.07,2.97,4.61,1.37,46,1066,0]
 ]
 const first=Math.max(0,['baia','farol','sumos','costura','estaleiro','lota','macuti','beira','maputo','nampula','pemba'].indexOf(location.hash.slice(1)))
 function render(i){
  if(i===shots.length){status.textContent=shots.length+' imagens · 1920 × 1080';return}
  const j=(first+i)%shots.length
  const link=by(['baia','farol','sumos','costura','estaleiro','lota','macuti','beira','maputo','nampula','pemba'][j])
  try{
   const canvas=j<6?dockPhoto60(shots[j][0]):photograph49(shots[j])
   const ready=src=>{
    if(!src){status.textContent='Não foi possível guardar a imagem.';return}
    link.querySelector('img').src=src;link.href=src
    link.querySelector('span').textContent='Guardar PNG ↓'
    status.textContent=(i+1)+' / '+shots.length
    setTimeout(()=>render(i+1),90)
   }
   // Keep a single PNG per view. Avoid duplicating large data URLs in the DOM.
   if(canvas.toBlob&&typeof URL.createObjectURL==='function'){
    canvas.toBlob(blob=>ready(blob&&URL.createObjectURL(blob)),'image/png')
   }else ready(canvas.toDataURL('image/png'))
  }catch(err){status.textContent='Não foi possível renderizar as vistas. Activa o WebGL e volta a abrir a galeria.';mode='boot'}
 }
 localFallback=true;en=false;sound=false;quality=2;act('new');act('begin');act('play')
 render(0)
}
fit()
load().then(()=>{if(album49)return gallery49();show('title');if(errorSave)note(L('Verifica o acesso às gravações.','Check save storage.'));requestAnimationFrame(frame)})
if(!album49&&!native&&location.protocol.startsWith('http')&&'serviceWorker' in navigator){
 const worker=navigator.serviceWorker
 const previous=worker.controller
 let updateReady=false
 function refreshTitle(){
  if(mode==='title'&&updateReady&&!importing44&&!errorSave&&!pending44)location.reload()
 }
 worker.addEventListener('controllerchange',()=>{
  if(!previous||worker.controller===previous)return
  updateReady=true
  if(mode==='title')saveQueue.then(refreshTitle)
  else note(L('Nova versão pronta. Guarda e volta ao menu.','Update ready. Save and return to menu.'))
 })
 worker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
  if(previous)reg.update().catch(()=>{})
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&mode==='title')reg.update().catch(()=>{})})
 }).catch(()=>note(L('Modo offline indisponível','Offline mode unavailable')))
 window.addEventListener('ekumi-title',()=>saveQueue.then(refreshTitle))
}
