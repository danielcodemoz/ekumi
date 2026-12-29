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
 else lamp85(night)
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
