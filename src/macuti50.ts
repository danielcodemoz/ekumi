// Macúti · a single indexed surface per actor or landmark. Rigid skinning
// uses the original walking, talking and boarding joints without extra draws.
function surface50(actor=false){
 const positions=[],colors=[],uv=[],joints=[],weights=[],indices=[],seams=[]
 let bone=0
 const rgb=new T.Color()
 function profile(x,y,z,rings,tint,n=12,power=1,print=0,roll=0,yaw=0){
  if(actor&&n<=12)n=Math.min(n,Math.max(5,Math.ceil(n*.7)))
  const cr=cos(roll),sr=sin(roll),cy=cos(yaw),sy=sin(yaw)
  const curve=u=>Math.sign(u)*Math.pow(Math.abs(u),power)
  for(let k=0;k<rings.length;k++){
   const [dy,w,d=w,offset=0,c=tint]=rings[k]
   rgb.setHex(c)
   const v=(dy-rings[0][0])/(rings[rings.length-1][0]-rings[0][0])
   const first=positions.length/3
   for(let i=0;i<=n;i++){
    const a=i*2*pi/n
    const fold=print?1+.033*sin(9*a+.4*v):1
    const lx=curve(sin(a))*w*fold,lz=curve(cos(a))*d*fold+offset
    const u=lx*cr-dy*sr
    positions.push(x+cy*u+sy*lz,y+sr*lx+cr*dy,z+cy*lz-sy*u)
    const ao=.79+.21*v
    colors.push(rgb.r*ao,rgb.g*ao,rgb.b*ao)
    uv.push(print?.012+.976*i/n:.5,print?(print+.012+.976*v)/4:.06)
    joints.push(bone,0,0,0);weights.push(1,0,0,0)
    if(i<n&&k){
     const j=first+i-n-1
     if(rings[k-1][1]>1e-7)indices.push(j,j+1,j+n+1)
     if(w>1e-7)indices.push(j+1,j+n+2,j+n+1)
    }
   }
   seams.push(first,first+n)
  }
 }
 function oval(x,y,z,w,h,d,c,roll=0,n=8,yaw=0){
  const rings=[],steps=Math.max(w,h,d)<.10?3:actor?4:5
  if(steps===3)n=Math.min(n,6)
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
     colors.push(rgb.r,rgb.g,rgb.b);uv.push(.5,.06)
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
  return g
 }
 return {profile,oval,block,finish,joint:i=>bone=i}
}
// White first row for unprinted surfaces. The other rows are a repeating
// zigzag, a floral border print and the minibus route sign.
let fabric50
function cloth50(){
 if(fabric50)return fabric50
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=1024
 const c=canvas.getContext('2d')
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
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace
 fabric50=new T.MeshLambertMaterial({map:tex,vertexColors:true})
 fabric50.onBeforeCompile=shader=>{
  // Every vertex has exactly one joint. Skip the other three texture
  // lookups and the weighted blend in the stock four-joint shader.
  shader.vertexShader=shader.vertexShader
   .replace('#include <skinbase_vertex>', '\n#ifdef USE_SKINNING\nmat4 rigid50=bindMatrixInverse*getBoneMatrix(skinIndex.x)*bindMatrix;\n#endif\n')
   .replace('#include <skinnormal_vertex>', '\n#ifdef USE_SKINNING\nobjectNormal=mat3(rigid50)*objectNormal;\n#endif\n')
   .replace('#include <skinning_vertex>', '\n#ifdef USE_SKINNING\ntransformed=(rigid50*vec4(transformed,1.)).xyz;\n#endif\n')
  shader.uniforms.evening50=eveningLight
  shader.fragmentShader='uniform float evening50;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eye50=normalize(vViewPosition);
   float rim50=pow(1.-max(0.,dot(eye50,normal)),3.)*smoothstep(-.3,.85,normal.y-.33*normal.x);
   outgoingLight=outgoingLight*1.13+vec3(.52,.228,.069)*rim50*(1.-evening50);
   #include <opaque_fragment>`)
 }
 return fabric50
}
function figure50(p){
 const {model,hair,skin,shirt}=p.style50
 const seller=p.corner40==='stall',dress=seller||!!model
 const skinTone=seller?0xaa5233:[0x653427,0x81402a,0x9d4b2d,0xae5b38,0xc5784b,0xd98d62][skin]
 const top=seller?0xf47025:[0xffb330,0x04969a,0xffecc4,0xce375c][shirt%4]
 const fabric=seller?0xffffff:top,pants=shirt%2?0x164860:0xbb7640
 const ink=0x291826,hairColor=0x251621,trim=0xffbf42
 const {profile,oval,block,finish,joint}=surface50(true)
 // Torso, waist and gathered wrap skirt.
 profile(0,0,0,[[.785,.18,.135],[.86,.255,.177],[.99,.209,.14],[1.11,.205,.147],[1.26,.26,.184,.022],[1.38,.284,.145],[1.432,.21,.119],[1.46,.1,.087]],fabric,20,1,seller?1:0)
 oval(0,1.48,0,.108,.166,.105,skinTone)
 if(seller){
  profile(0,0,0,[[.268,.321,.249],[.38,.329,.238],[.66,.298,.209],[.82,.271,.203],[.91,.25,.179],[1.015,.22,.162]],seller?0xffffff:0xffb9bc,24,1,2)
  oval(.211,.972,.09,.057,.074,.08,0x117076)
  oval(.216,.838,.12,.045,.17,.05,0x148085,.16)
  for(let i=-4;i<=4;i++)oval(i*.031,1.41+.003*i*i,.146-.002*i*i,.019,.016,.014,trim,0,5)
 }else{
  oval(0,.86,0,.254,.121,.17,pants)
  for(let i=0;i<4;i++)oval(0,1.14+i*.078,.194,.014,.014,.012,trim,0,5)
  for(const j of [-1,1])block(j*.077,1.391,.151,.133,.055,.034,0xffe4a2,.01,j*.55)
 }
 // Head pivot, local to the existing expressive neck rig.
 joint(1)
 profile(0,0,0,[[-.008,.048,.067,.069],[.026,.126,.151,.062],[.096,.192,.204,.035],[.19,.244,.241,.01],[.32,.247,.24],[.438,.217,.19],[.51,.135,.141],[.53,.001,.001]],skinTone,20)
 for(const sign of [-1,1]){
  oval(sign*.246,.199,0,.055,.08,.052,skinTone)
  if(dress)block(sign*.262,.124,.031,.058,.059,.04,trim,.009,.55)
  const x=sign*.104
  oval(x,.23,.226,.072,.052,.022,0x381523,-sign*.08,12,sign*.34)
  oval(x,.223,.233,.065,.044,.023,0xffeed9,-sign*.08,12,sign*.34)
  oval(x*.93,.225,.254,.036,.044,.014,0x492323,0,10)
  oval(x*.93,.226,.261,.024,.033,.011,0x181321)
  oval(x*.93-.008,.241,.273,.011,.012,.004,0xffffff,0,6)
  oval(x,.308,.225,.083,.016,.019,ink,-sign*.1,10,sign*.39)
  oval(sign*.026,.162,.253,.024,.017,.02,skinTone)
  oval(sign*.056,.087,.225,.037,.009,.009,0x631e25,sign*.35)
 }
 oval(0,.184,.255,.031,.045,.035,skinTone)
 oval(0,.079,.235,.061,.021,.01,0x751c26)
 oval(0,.087,.243,.053,.009,.006,0xffefe3)
 oval(0,.413,-.05,.28,.2,.257,hairColor,0,14)
 oval(0,.284,-.127,.259,.23,.167,hairColor)
 const puff=seller||hair===1&&dress
 for(let i=0;i<13;i++){
  const a=i*2*pi/13
  oval(.216*sin(a),.368+.08*cos(a)+.019*sin(i*7),-.018+.188*cos(a),.076,.085,.079,i%3?hairColor:0x42252a,0,6)
 }
 if(puff||hair===3&&dress){
  for(const side of puff?[0]:[-1,1]){
   oval(.215*side,.615,-.102,.217,.196,.204,hairColor)
   for(let i=0;i<10;i++){
    const a=i*2.4,r=Math.sqrt(1-(i/5-1)**2)
    oval(.215*side+.172*r*cos(a),.624+.164*(i/7-1),-.102+.166*r*sin(a),.098,.104,.101,i%3?0x34202a:0x23171e,0,6)
   }
  }
 }else if(hair===2){
  for(let i=-3;i<=3;i++){
   oval(i*.074,.115,-.239+.012*i*i,.048,.29,.061,hairColor,i*.04)
   oval(i*.085,-.135,-.238+.012*i*i,.043,.028,.052,trim)
  }
 }
 const bones=[p.body,p.head]
 for(let i=0;i<2;i++){
  const sign=i?1:-1
  joint(bones.push(p.arms[i])-1)
  oval(-sign*.025,-.205,0,.074,.222,.083,skinTone)
  oval(-sign*.033,-.057,0,.122,.143,.124,fabric===0xffffff?top:fabric,sign*.12)
  oval(-sign*.015,-.151,0,.104,.027,.11,trim)
  joint(bones.push(p.elbows[i])-1)
  profile(0,0,0,[[-.31,.051,.052],[-.196,.052,.058],[-.072,.078,.076],[.008,.068,.07],[.047,.042,.04]],skinTone,9)
  oval(0,-.315,.019,.063,.099,.074,skinTone)
  oval(-sign*.046,-.307,.071,.029,.062,.031,skinTone)
  oval(0,-.227,0,.076,.021,.074,trim)
  joint(bones.push(p.legs[i])-1)
  oval(0,-.19,0,.116,.261,.124,seller?skinTone:pants)
  joint(bones.push(p.knees[i])-1)
  profile(0,0,0,[[-.369,.061,.062],[-.28,.066,.068],[-.158,.092,.096],[.013,.098,.094],[.058,.06,.065]],seller?skinTone:pants,9)
  joint(bones.push(p.feet[i])-1)
  oval(0,-.014,.047,.105,.096,.184,0xfff7df)
  oval(0,-.069,.05,.11,.035,.192,0xf3c590)
  for(let k=0;k<3;k++)oval(0,.059-k*.01,.06+k*.036,.057,.013,.013,0xfac974,0,6)
 }
 const m=new T.SkinnedMesh(finish(true),cloth50())
 m.bind(new T.Skeleton(bones,bones.map(()=>new T.Matrix4())),new T.Matrix4())
 m.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),1.58);m.receiveShadow=true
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
 const {oval,profile,block,finish}=surface50()
 const enamel=0xffecd0,petrol=0x037777,rubber=0x192336,chrome=0xb0b9ae
 block(0,.698,0,1.62,.766,3.38,enamel,.084)
 block(0,.612,0,1.635,.166,3.399,petrol,.017)
 block(0,.462,0,1.633,.034,3.386,0x307976)
 block(0,.321,0,1.32,.121,3.13,rubber,.042)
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
   block(j*.836,1.524,z,.02,.673,.777,0x295568)
   block(j*.848,1.734,z,.009,.091,.754,0x547984)
   block(j*.85,1.374,z,.015,.282,.448,0x1c3547,.005)
   oval(j*.86,1.508,z,.022,.164,.127,k===1?0x233649:0x814333)
   oval(j*.861,1.625,z,.026,.096,.131,0x20202d)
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
  block(0,.445,j*1.777,.28,.034,.008,0x485061)
 }
 block(0,.803,1.693,.799,.29,.116,rubber,.028)
 for(let j=-1;j<=1;j++)block(0,.805+.065*j,1.759,.741,.016,.012,0x939f9f)
 oval(0,.805,1.768,.073,.073,.016,chrome)
 oval(0,.805,1.786,.051,.052,.012,petrol)
 block(0,1.097,1.523,1.504,.081,.247,rubber,.018)
 // Driver inside the recess, with a cap, hands and steering wheel.
 oval(-.328,1.214,1.402,.222,.19,.051,0xf37631)
 oval(-.326,1.457,1.408,.132,.172,.073,0x975239,0,12)
 oval(-.326,1.592,1.42,.149,.087,.099,0x244560)
 oval(-.326,1.568,1.491,.166,.023,.084,0x356970)
 for(const j of [-1,1]){
  oval(-.326+j*.057,1.473,1.479,.026,.018,.009,0xffe8d5)
  oval(-.326+j*.056,1.474,1.487,.014,.016,.006,0x271623)
  oval(-.326+j*.139,1.241,1.546,.042,.049,.043,0xaa5c3c)
 }
 oval(-.326,1.382,1.476,.042,.011,.008,0xffe1c3)
 oval(-.326,1.206,1.531,.166,.068,.018,rubber)
 const m=new T.Mesh(finish(),cloth50())
 // A slanted, single-pass tinted windscreen, lighter along its top edge.
 const glassGeometry=new T.BufferGeometry()
 glassGeometry.setAttribute('position',new T.Float32BufferAttribute([-.72,1.102,1.634,.72,1.102,1.634,.701,1.938,1.434,-.701,1.938,1.434],3))
 glassGeometry.setAttribute('color',new T.Float32BufferAttribute([.05,.18,.22,.37,.45,.54,.17,.49,.69,1,.59,.27],3))
 glassGeometry.setIndex([0,1,2,0,2,3])
 const glass=new T.Mesh(glassGeometry,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.235,depthWrite:false}))
 m.add(glass)
 // Soft contact occlusion also stays visible over wet, bright asphalt.
 const patch=contactPatch38(m,3.62,5.72)
 patch.position.y=.024
 const stripe=contactPatch38(m,2.85,4.96)
 stripe.position.y=.026
 const g=new T.PlaneGeometry(.973,.182),uv=g.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setY(i,.756+.239*uv.getY(i))
 g.setAttribute('color',new T.Float32BufferAttribute(Array(12).fill(1),3))
 const sign=new T.Mesh(g,new T.MeshBasicMaterial({map:cloth50().map}));sign.position.set(0,1.803,1.556);m.add(sign)
 return m
}
// Restore the original surface outside the district and on low graphics.
// Distant people retain the inexpensive original rig.
function pedestrian50(p,on){
 if(!p)return
 const pos=p.root.position
 const distance=(pos.x-game.x)**2+(pos.z-game.z)**2
 const range=quality===2?10:8
 const close=!!(on&&p.root.visible&&distance<(range+(p.body.userData.styled50?1:0))**2)
 if(close&&!p.skin50){
  p.skin50=figure50(p)
  p.old50=[]
  p.body.traverse(o=>{if(o.isMesh&&o.visible&&o!==p.tray40&&o.parent!==p.pack50)p.old50.push(o)})
 }
 if(!p.skin50)return
 if(close&&Math.abs(pos.x)<3.21&&pos.z>65&&pos.z<102&&pos.y<.1){
  const y=Math.abs(pos.x)>2.78?.124:.046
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
  p.arms[0].rotation.z=-.123;p.arms[0].rotation.x=-.38;p.elbows[0].rotation.x=-.946
  p.tray40.position.set(0,.895,.431)
 }else if(p.tray40)p.tray40.position.set(0,.94,.49)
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
  if(!m.isInstancedMesh||m.material!==mat||m.userData.north||m.count<100||m.layers.mask!==1||m.instanceMatrix.usage!==T.StaticDrawUsage)continue
  if(!m.boundingBox)m.computeBoundingBox()
  const {min,max}=m.boundingBox
  if(max.z<30||max.x< -35||min.x>40){m.layers.disable(0);remote50.push(m)}
 }
}
let active50=false
function macuti50(reset=false){
 const on=!reset&&quality>0&&game?.area===16&&!building&&!submerged&&mode!=='create'
 if(!on&&!active50)return
 if(active50!==on)horizon50(on)
 active50=on
 if(on)ocean.geometry=quality===2?seaMedium:seaLow
 for(const p of cast40)pedestrian50(p,on)
 for(const p of cityPeople)pedestrian50(p,on)
 pedestrian50(hero,on)
 for(const p of people)if(p.skin50||p.root.position.z>60)pedestrian50(p,on)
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
  profile(px,0,pz,[[0,.164],[.38,.262],[.428,.3],[.48,.294],[.48,0]],0xb9532d)
  profile(px,0,pz,[[.32,.255],[.368,.265]],0xffad49)
  for(let j=0;j<11;j++){
   const a=j*2.4
   oval(px+.122*sin(a),.622+.077*sin(3*a),pz+.122*cos(a),.084,.267,.067,[0x207347,0x7fa52a,0x398b45][j%3],.82,6,a)
   if(j%2)oval(px+.134*sin(a),.85+.1*sin(a*5),pz+.129*cos(a),.083,.056,.08,0xf23b59,0,6)
  }
 }
 // Rounded crowns and sunlit tips over the canal.
 for(const [u,h,v,tone] of trees){
  oval(u,h,v,.76,.64,.68,tone,.21,7)
  for(let i=0;i<3;i++)oval(u+.48*sin(i*2),h+.34+.16*sin(i*4+u),v+.41*cos(i*2),.47,.402,.468,i===2?0x94a839:tone,i,5)
 }
 for(let k=0;k<24;k++){
  const pz=88.64+sin(k*.43)*.51,px=4.48-.199*cos(k*.7),h=3.78+.21*cos(k*2)-.42*(1+sin(k*.61))
  oval(px,h,pz,.121,.165,.143,k%3?0x438034:0xdf2350,k,6)
 }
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
