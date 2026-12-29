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
 return {profile,oval,block,finish,sweep56,panel,coach,streetGeometry,joint:i=>bone=i,mark95:()=>positions.length/3}
}
// White first row for unprinted surfaces. The other rows are a repeating
// zigzag, a floral border print and the minibus route sign.
let fabric50,letter85,routeName85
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
 // Redraw only on a route change. The atlas is shared by the entire fleet.
 letter85=name=>{
  c.save();c.setTransform(2,0,0,1.6,0,0)
  c.fillStyle='#ffc144';c.fillRect(0,0,512,256)
  c.fillStyle='#281b22';c.font='900 174px Arial';c.textAlign='center'
  c.fillText(name,256,190,464);c.restore()
  if(fabric50)fabric50.map.needsUpdate=true
 }
 letter85(routeName85||'BAIXA')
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
function chapa50(line=0){
 const {oval,profile,block,finish,coach}=surface50()
 const enamel=0xffecd0,petrol=[0x037777,0x264d90,0xa13424][line%3],rubber=0x192336,chrome=0xb0b9ae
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
 if(guest57&&guest57!==p&&!active50&&!locals57&&!avenue85)pedestrian50(guest57,false)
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
 const range=quality===2?7.6:5.9
 const close=!!(on&&p.root.visible&&(mode==='streetChat'&&speaker===p||distance<(range+(p.body.userData.styled50?1:0))**2))
 contacts55(p,on&&(active50||avenue85))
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
 }else if(avenue85&&close&&game.area===23&&pos.y<.1&&ax<4.22&&pos.z>64&&pos.z<102){
  const y=ax<2.93?.042:ax<3.12?.132:.055
  p.shade.position.y=y+.006;p.spot.position.y=(y+.004)/p.root.scale.y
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
 const was85=avenue85
 avenue85=!!(!reset&&!on&&quality>0&&game?.area>=4&&!building&&!submerged&&mode!=='create')
 if(was85&&!avenue85&&!on&&game&&mode!=='create'&&!reset)setDistrictLight()
 cityLight85(avenue85)
 if(foliage51)foliage51.visible=on||avenue85&&game.area===23
 const street=on||avenue85
 if(street){
  const name=on?'BAIXA':game.area===23?'CFM':game.area===6?'PRAIA':'CENTRO'
  if(name!==routeName85){routeName85=name;letter85?.(name)}
 }
 const town=!reset&&!on&&!!conversation57()
 if(!street&&!was85&&!active50&&!locals57&&!town)return
 locals57=town
 for(const p of grounded55){
  p.spot.layers.enable(0);p.shade.layers.enable(0)
 }
 grounded55.length=0
 if(!street&&contactBatch55)contactBatch55.visible=false
 if(active50!==on)horizon50(on)
 active50=on
 if(on)ocean.geometry=shelfMesh55??(shelfMesh55=shelf55())
 for(const p of cast40)pedestrian50(p,street||town)
 for(const p of cityPeople)pedestrian50(p,street||town)
 pedestrian50(hero,street)
 for(const p of people)if(p.skin50||p.far55||p.root.position.z>60||avenue85)pedestrian50(p,street)
 for(const v of cityFleet){
  pedestrian50(v.passenger,street);pedestrian50(v.exit49,street)
  const high=street&&v.model.visible&&v.model.position.distanceToSquared(camera.position)<(v.skin50?.visible?289:225)
  if(high&&!v.skin50){
   v.skin50=chapa50(cityFleet.indexOf(v));v.model.add(v.skin50)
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
 const {profile,block,finish,sweep56,mark95}=surface50(),starts=[]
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
  starts.push(mark95())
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
 starts.push(mark95())
 if(grip){
  sweep56([[-.015,0,-.141,.022],[-.038,.009,-.17,.021],[-.039,.024,-.198,.018],
    [-.03,.035,-.22,.016],[-.013,.038,-.235,.014],[-.002,.039,-.24,0]],skin,10,true)
 }else{
  sweep56([[-i*.02,-.005,-.135,.018],[-i*.038,-.006,-.158,.022],
   [-i*.052,-.011,-.181,.017],[-i*.06,-.019,-.202,.015],[-i*.059,-.028,-.215,.012],[-i*.057,-.034,-.223,0]],skin,10,true)
 }
 starts.push(mark95())
 const geometry=finish()
 if(!grip)flex95(geometry,starts,i)
 const mesh=new T.Mesh(geometry,new T.MeshLambertMaterial({vertexColors:true}))
 arm.userData.hand95=mesh
 mesh.userData.grip56=grip
 arm.add(mesh)
}

// Hand-painted leaf clusters. One atlas and one draw for the whole bank.
// Geometry is part of the region and is released with the other north meshes.
function canopy51(trees,capital=false){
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
 if(capital){
  for(const side of [-1,1]){
   for(let j=0;j<25;j++){
    const z=77.94+j*.168
    spray(3.34*side,3.21+.17*sin(j*.49),z,.96,.82,-1.31+.61*random(),random()*6,j%4?1:0,.93)
   }
   for(let k=0;k<18;k++){
    const z=88.07+.221*k
    spray(3.68*side,2.63+.22*sin(k*.53),z,.714,.717,-1.1-random(),random()*5,k%3?0:1,.98)
   }
  }
 }else{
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
  if(!active50&&!avenue85){batch.visible=false;return}
  const len=Math.hypot(castX46,castZ46)||1,dx=castX46/len,dz=castZ46/len
  for(const p of grounded55){
   if(!p.root.visible)continue
   const {x,z}=p.root.position,scale=p.root.scale.y
   const base=p.skin50?.visible?p.skin50.userData.raise||0:0
   const y=base?base+.006:avenue85&&game.area===23?.062:.042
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
const culled85=[],bounds85=new T.Sphere(new T.Vector3(),2.16)
function cullWalkers85(group){
 for(const p of group){
  const o=p.root
  if(!o.visible||o.parent!==scene)continue
  bounds85.center.copy(o.position);bounds85.center.y+=1
  if(!clip65.intersectsSphere(bounds85)){
   o.visible=false;culled85.push(o)
  }
 }
}
let harbour65
function drawTown65(){
 if(mode!=='play'||game.area<5||game.z<57||building||submerged||swimming())return renderStreet57()
 const sea=ocean.geometry
 if(!active50&&quality>0)ocean.geometry=harbour65??(harbour65=shelf55(0))
 camera.updateMatrixWorld()
 clip65.setFromProjectionMatrix(projection65.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 try{
  const shadow=renderer.shadowMap.enabled&&(renderer.shadowMap.needsUpdate||renderer.shadowMap.autoUpdate)
  for(const m of scene.children){
   if(!m.visible||!m.isInstancedMesh||m.layers.mask!==1||
    (m.material!==mat&&m.material!==leaf38)||m.instanceMatrix.usage!==T.StaticDrawUsage||
    m.count<6||!m.frustumCulled)continue
   if(m.matrixAutoUpdate)m.updateMatrix()
   if(!m.boundingBox||m.userData.revision65!==m.instanceMatrix.version){
    m.computeBoundingBox();m.userData.revision65=m.instanceMatrix.version
   }
   box65.copy(m.boundingBox).applyMatrix4(m.matrix)
   const outside=!m.userData.north&&(box65.max.z<30||box65.max.x< -41||box65.min.x>43)
   // Keep nearby shadow casters even when just behind the camera.
   if(outside||((!m.castShadow||!shadow)&&!clip65.intersectsBox(box65))){
    hidden65.push(m);m.layers.disable(0)
   }else if(!shadow)narrow90(m)
  }
  if(!shadow){
   cullWalkers85(cast40);cullWalkers85(cityPeople);cullWalkers85(people)
  }
  renderStreet57()
 }finally{
  for(const o of drawn90)o.visible=false
  drawn90.length=0
  for(const o of culled85)o.visible=true
  culled85.length=0
  ocean.geometry=sea
  for(const m of hidden65)m.layers.enable(0)
  hidden65.length=0
 }
}
