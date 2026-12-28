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
 return {profile,oval,block,finish,panel,coach,streetGeometry,joint:i=>bone=i}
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
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2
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
 const ax=Math.abs(pos.x)
 const walk52=ax>=3.21&&ax<4.74&&(pos.z>84.98&&pos.z<102||pos.z>67.33&&pos.z<81.19)||pos.x>=4.74&&pos.x<12.94&&pos.z>=89&&pos.z<91.34
 if(close&&(ax<3.21||walk52)&&pos.z>65&&pos.z<102&&pos.y<.1){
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
let active50=false,foliage51=null
function macuti50(reset=false){
 const on=!reset&&quality>0&&game?.area===16&&!building&&!submerged&&mode!=='create'
 if(active50&&!on&&game?.area===16&&beiraWeather)setDistrictLight()
 tideLight53(on)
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
