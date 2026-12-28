// Macúti · a single indexed surface per actor or landmark. Rigid skinning
// uses the original walking, talking and boarding joints without extra draws.
function surface50(actor=false){
 const positions=[],colors=[],uv=[],joints=[],weights=[],indices=[],seams=[]
 let bone=0,portrait=null
 const rgb=new T.Color()
 function profile(x,y,z,rings,tint,n=12,power=1,print=0,roll=0,yaw=0){
  if(actor&&n<=12&&bone!==1)n=Math.min(n,Math.max(5,Math.ceil(n*.7)))
  if(print===-1)portrait={start:positions.length/3,count:rings.length*(n+1)}
  const cr=cos(roll),sr=sin(roll),cy=cos(yaw),sy=sin(yaw)
  const curve=u=>Math.sign(u)*Math.pow(Math.abs(u),power)
  for(let k=0;k<rings.length;k++){
   const [dy,w,d=w,offset=0,c=tint]=rings[k]
   rgb.setHex(c)
   const v=(dy-rings[0][0])/(rings[rings.length-1][0]-rings[0][0])
   const first=positions.length/3
   for(let i=0;i<=n;i++){
    const a=i*2*pi/n-(print<0?pi:0)
    const fold=print>0?1+.033*sin(9*a+.4*v):1
    const lx=curve(sin(a))*w*fold,lz=curve(cos(a))*d*fold+offset
    const u=lx*cr-dy*sr
    positions.push(x+cy*u+sy*lz,y+sr*lx+cr*dy,z+cy*lz-sy*u)
    const ao=.79+.21*v
    colors.push(rgb.r*ao,rgb.g*ao,rgb.b*ao)
    if(print===-1)uv.push(.125+clamp(a*.105,-.118,.118),clamp(dy*.431,.009,.192))
    else uv.push(print?.012+.976*i/n:.5,print?.2+(print+.012+.976*v)/5:.248)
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
  const curl=actor&&(bone===1&&y>.31||bone===0&&z>.28&&y>1)
  const rings=[],steps=curl?5:Math.max(w,h,d)<.10?3:actor?4:5
  if(steps===3&&bone!==1)n=Math.min(n,6)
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
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 fabric50=new T.MeshLambertMaterial({map:tex,vertexColors:true})
 fabric50.onBeforeCompile=shader=>{
  // Every vertex has exactly one joint. Skip the other three texture
  // lookups and the weighted blend in the stock four-joint shader.
  shader.vertexShader=shader.vertexShader
   .replace('#include <skinbase_vertex>', '\n#ifdef USE_SKINNING\nmat4 rigid50=bindMatrixInverse*getBoneMatrix(skinIndex.x)*bindMatrix;\n#endif\n')
   .replace('#include <skinnormal_vertex>', '\n#ifdef USE_SKINNING\nobjectNormal=mat3(rigid50)*objectNormal;\n#endif\n')
   .replace('#include <skinning_vertex>', '\n#ifdef USE_SKINNING\ntransformed=(rigid50*vec4(transformed,1.)).xyz;\n#endif\n')
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
    if(vMapUv.y<.196){
     diffuseColor.rgb=mix(vColor.rgb,diffuseColor.rgb,diffuseColor.a);
     diffuseColor.a=1.;
    }else diffuseColor.rgb*=vColor.rgb;
   `)
  shader.uniforms.evening50=eveningLight
  shader.fragmentShader='uniform float evening50;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eye50=normalize(vViewPosition);
   float rim50=pow(1.-max(0.,dot(eye50,normal)),3.)*smoothstep(-.3,.85,normal.y-.33*normal.x);
   outgoingLight=outgoingLight*1.17+vec3(.62,.264,.081)*rim50*(1.-evening50);
   if(vMapUv.y<.196)outgoingLight+=diffuseColor.rgb*vec3(.17,.13,.12)*(1.-.54*evening50);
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
  for(let i=-4;i<=4;i++)oval(i*.031,1.41+.003*i*i,.146-.002*i*i,.019,.016,.014,trim,0,5)
 }else{
  oval(0,.86,0,.254,.121,.17,pants)
  for(let i=0;i<4;i++)oval(0,1.14+i*.078,.194,.014,.014,.012,trim,0,5)
  for(const j of [-1,1])block(j*.077,1.391,.151,.133,.055,.034,0xffe4a2,.01,j*.55)
 }
 // Head pivot, local to the existing expressive neck rig.
 joint(1)
 profile(0,0,0,[[-.008,.048,.067,.069],[.026,.126,.151,.062],[.096,.192,.204,.035],[.19,.244,.241,.01],[.32,.247,.24],[.438,.217,.19],[.51,.135,.141],[.53,.001,.001]],skinTone,28,1,-1)
 for(const sign of [-1,1]){
  oval(sign*.246,.199,0,.055,.08,.052,skinTone)
  if(dress)block(sign*.262,.124,.031,.058,.059,.04,trim,.009,.55)
  oval(sign*.026,.162,.253,.022,.017,.018,skinTone)
 }
 oval(0,.184,.255,.031,.043,.032,skinTone,0,12)
 oval(0,.413,-.05,.28,.2,.257,hairColor,0,14)
 oval(0,.284,-.127,.259,.23,.167,hairColor)
 const puff=seller||hair===1&&dress
 if(puff)oval(0,.521,-.095,.221,.051,.216,trim,0,12)
 for(let i=0;i<13;i++){
  const a=i*2*pi/13
  oval(.216*sin(a),.368+.08*cos(a)+.019*sin(i*7),-.018+.188*cos(a),.076,.085,.079,i%3?hairColor:0x42252a,0,6)
 }
 if(puff||hair===3&&dress){
  for(const side of puff?[0]:[-1,1]){
   oval(.215*side,.615,-.102,.217,.196,.204,hairColor)
   for(let i=0;i<16;i++){
    const a=i*2.4,r=Math.sqrt(1-(i/8-1)**2)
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
  oval(0,-.303,.012,.051,.073,.071,skinTone)
  oval(-sign*.044,-.309,.058,.025,.054,.027,skinTone,sign*.28)
  for(let j=0;j<4;j++){
   const length=[.043,.057,.062,.056][j]
   oval(-sign*.009,-.344-length*.32,(j-1.5)*.031+.012,.025,length,.018,skinTone,-sign*.16,6)
  }
  oval(0,-.227,0,.076,.021,.074,trim)
  joint(bones.push(p.legs[i])-1)
  oval(0,-.19,0,.116,.261,.124,seller?skinTone:pants)
  joint(bones.push(p.knees[i])-1)
  profile(0,0,0,[[-.369,.061,.062],[-.28,.066,.068],[-.158,.092,.096],[.013,.098,.094],[.058,.06,.065]],seller?skinTone:pants,9)
  joint(bones.push(p.feet[i])-1)
  profile(0,0,0,[[-.069,.095,.154,.056],[-.02,.105,.177,.051],[.025,.098,.16,.046],[.07,.091,.107,-.009],[.081,.061,.078,-.03]],0xfff3d8,14,.74)
  profile(0,0,0,[[-.096,0,0],[-.093,.098,.174,.05],[-.062,.11,.187,.05],[-.052,.103,.181,.05]],0xf5c694,14,.71)
  for(let k=0;k<3;k++)oval(0,.059-k*.01,.06+k*.036,.057,.013,.013,0xfac974,0,6)
 }
 const m=new T.SkinnedMesh(finish(true),cloth50())
 expression51(m,p.head,skin*7+shirt+hair)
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
  p.arms[0].rotation.z=-.16;p.arms[0].rotation.x=-.39;p.elbows[0].rotation.x=-.97
  p.tray40.position.set(0,.898,.412)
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
let active50=false,foliage51=null
function macuti50(reset=false){
 const on=!reset&&quality>0&&game?.area===16&&!building&&!submerged&&mode!=='create'
 if(foliage51)foliage51.visible=on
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
 for(let pose=0;pose<4;pose++){
  c.save();c.translate(128*pose+64,1024)
  const fill=color=>{c.fillStyle=color;c.fill()}
  const line=(color,width)=>{c.strokeStyle=color;c.lineWidth=width;c.stroke()}
  const dot=(x,y,w,h,color)=>{
   c.beginPath();c.ellipse(x,y,w,h,0,0,pi*2);fill(color)
  }
  c.lineCap='round'
  for(const side of [-1,1]){
   c.save();c.scale(side,1)
   dot(33,157,13,10,'rgba(232,76,52,.16)')
   for(const [x,y] of [[27,152],[34,154],[38,149],[31,148]])dot(x,y,.9,1.25,'#722b2080')
   c.beginPath();c.moveTo(7,94);c.bezierCurveTo(17,79,33,75,43,94)
   c.bezierCurveTo(29,84,23,89,12,99);c.quadraticCurveTo(8,101,7,94);fill('#341923')
   if(pose&1){
    c.beginPath();c.moveTo(8,128);c.quadraticCurveTo(22,146,41,124);line('#2c1121',4)
   }else{
    c.beginPath();c.moveTo(7,131);c.bezierCurveTo(9,105,28,95,39,119)
    c.bezierCurveTo(39,145,15,149,7,131);fill('#fff0cf')
    c.save();c.clip()
    dot(21,123,11.5,19,'#301120');dot(21,125,9,15,'#91411d')
    dot(21,121,7.6,14,'#1e1020')
    dot(21-side*3.4,114,2.8,4.7,'#fff8db');dot(21+side*4,129,1.3,2,'#ffdfa5')
    c.restore()
    c.beginPath();c.moveTo(7,132);c.bezierCurveTo(7,104,24,96,37,114)
    c.lineTo(45,109);c.lineTo(39,123);c.bezierCurveTo(31,107,17,102,7,132);fill('#240f1a')
    c.beginPath();c.moveTo(7,131);c.quadraticCurveTo(22,156,39,123);line('#4c192099',1.6)
   }
   c.restore()
  }
  const talking=pose>=2
  c.beginPath();c.moveTo(-21,202);c.quadraticCurveTo(0,209,21,202)
  c.bezierCurveTo(11,talking?235:222,-10,talking?235:222,-21,202);fill('#651b25')
  c.beginPath();c.moveTo(-17,205);c.quadraticCurveTo(0,209,17,205)
  c.quadraticCurveTo(0,219,-17,205);fill('#fff2db')
  if(talking)dot(0,219,8,3,'#d05c56')
  c.beginPath();c.moveTo(-8,talking?226:217);c.quadraticCurveTo(0,talking?232:222,8,talking?226:217);line('#e78d72',2)
  c.restore()
 }
}
function expression51(mesh,head,seed){
 const uv=mesh.geometry.attributes.uv
 const {start,count}=mesh.geometry.userData.portrait
 uv.setUsage(T.DynamicDrawUsage)
 let previous=0
 head.userData.speak51=(time,talk)=>{
  if(!mesh.visible)return
  const blink=(time+seed*.413)%(3.35+.13*(seed%7))<.126
  const state=Number(blink)+(talk&&sin(17*time)>.06?2:0)
  if(state===previous)return
  const offset=.25*(state-previous)
  for(let i=start;i<start+count;i++)uv.setX(i,uv.getX(i)+offset)
  uv.clearUpdateRanges();uv.addUpdateRange(start*2,count*2);uv.needsUpdate=true
  previous=state
 }
}
// The first-person hands keep the existing wrist transform and tool grip.
function hands51(arm,i){
 const {oval,profile,block,finish}=surface50()
 const skin=skins[game.skin],sleeve=fabricFor(game)
 oval(0,0,.15,.065,.066,.208,sleeve,0,12)
 oval(0,0,-.055,.047,.046,.135,skin,0,12)
 oval(0,0,.005,.062,.06,.032,sleeve,0,12)
 oval(0,0,-.013,.059,.057,.009,0xf4aa39,0,12)
 if(i<0){
  oval(0,0,-.117,.051,.05,.021,0x036d71,0,12)
  oval(0,.047,-.117,.024,.006,.022,0xfcbf59)
  oval(0,.052,-.117,.019,.004,.017,0x173e4c)
  block(.004,.056,-.121,.003,.002,.012,white,.001,.02,.4)
 }
 oval(0,-.003,-.176,.053,.039,.065,skin,0,14)
 for(let j=0;j<4;j++){
  const x=(j-1.5)*.022*i,len=[.05,.059,.055,.044][j]
  oval(x,.001,-.209,.014,.024,len*.58,skin,0,9)
  oval(x-i*.002,-.018,-.219-len*.29,.014,.031,.016,skin,0,9)
  oval(x,-.04,-.211,.013,.014,.026,skin)
 }
 oval(-i*.039,.017,-.182,.024,.023,.04,skin,.23,10,-i*.26)
 oval(-i*.034,.022,-.209,.017,.019,.031,skin,0,10,-i*.78)
 const mesh=new T.Mesh(finish(),new T.MeshLambertMaterial({vertexColors:true}))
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
