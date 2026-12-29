// Ground-plane contacts. Simulation positions remain valid outside the camera.
// Heading points down local +Z. Player yaw uses the opposite Z convention.
const radius101=.39
function body101(x,z,a,w,l){
 return {x,z,s:sin(a),c:cos(a),w,l,r:Math.sqrt(w*w+l*l)}
}
function rideBody101(x,z,yaw,i){
 return body101(x,z,pi-yaw,i===3?.86:i===2?.5:.39,i===3?1.7:i===2?1.07:1)
}
function trafficBody101(v,x=v.x,z=v.z,a=v.yaw){
 return body101(x,z,a,v.small?.5:v.van43?.8:.73,v.small?1:v.van43?1.72:1.43)
}
function point101(b,x,z,r=radius101){
 const dx=x-b.x,dz=z-b.z,limit=b.r+r
 if(dx*dx+dz*dz>=limit*limit)return false
 const u=Math.max(0,Math.abs(dx*b.c-dz*b.s)-b.w),v=Math.max(0,Math.abs(dx*b.s+dz*b.c)-b.l)
 return u*u+v*v<r*r
}
// Separating axes of both oriented footprints, also for very thin walls.
function boxes101(a,b){
 const x=b.x-a.x,z=b.z-a.z
 if(x*x+z*z>=(a.r+b.r)**2)return false
 const m=Math.abs(a.c*b.c+a.s*b.s),n=Math.abs(a.s*b.c-a.c*b.s)
 return Math.abs(x*a.c-z*a.s)<a.w+b.w*m+b.l*n&&Math.abs(x*a.s+z*a.c)<a.l+b.l*m+b.w*n&&
 Math.abs(x*b.c-z*b.s)<b.w+a.w*m+a.l*n&&Math.abs(x*b.s+z*b.c)<b.l+a.l*m+a.w*n
}
function wallHit101(b,x,z,w,d){
 const dx=x-b.x,dz=z-b.z,u=Math.abs(b.c),v=Math.abs(b.s)
 return Math.abs(dx)<w+b.w*u+b.l*v&&Math.abs(dz)<d+b.l*u+b.w*v&&
 Math.abs(dx*b.c-dz*b.s)<b.w+w*u+d*v&&Math.abs(dx*b.s+dz*b.c)<b.l+w*v+d*u
}
function walls101(b,skip=null){
 for(const q of blockers){
  if(q===skip?.wall||Math.abs(q.x-b.x)>b.r+q.w*.5||Math.abs(q.z-b.z)>b.r+q.d*.5)continue
  if(q.walker45?point101(b,q.x,q.z):wallHit101(b,q.x,q.z,q.w*.5,q.d*.5))return true
 }
 for(const w of streetWalls)if(wallHit101(b,w[0],w[1],w[2]*.5,w[3]*.5))return true
 if(game.area===0&&game.parts&&wallHit101(b,game.hx,game.hz,2,2))return true
 if(busy.size)for(let x=Math.ceil(b.x-b.r-.5);x<=b.x+b.r+.5;x++)
  for(let z=Math.ceil(b.z-b.r-.5);z<=b.z+b.r+.5;z++)
   if(busy.has(x*256+z)&&wallHit101(b,x,z,.5,.5))return true
 return false
}
function walkActive101(i){
 const p=cityPeople[i]
 return ways[i]&&p.day?.lane===ways[i]&&!(quality===0&&i%3===1)&&!p.wait101
}
function parked101(i){
 const o=roadside[i]
 if(fleetArea!==game.area||!o.visible||riding&&(motor||1)===i)return null
 const {x,z}=o.position
 if(!o.shape101||o.shape101.x!==x||o.shape101.z!==z||o.shape101.angle!==o.rotation.y){
  o.shape101=rideBody101(x,z,pi-o.rotation.y,i);o.shape101.angle=o.rotation.y
 }
 return o.shape101
}
function carShape101(v){
 const b=v.shape101
 if(b&&v.x===b.x&&v.z===b.z&&v.yaw===b.angle)return b
 v.shape101=trafficBody101(v);v.shape101.angle=v.yaw;return v.shape101
}
function actors101(b,skipRide=0,skipCar=null){
 for(let i=1;i<4;i++){
  const q=i===skipRide?null:parked101(i)
  if(q&&boxes101(b,q))return true
 }
 for(const v of traffic){
  if(v!==skipCar&&boxes101(b,carShape101(v)))return true
  const bus=v.bus40
  if(!bus)continue
  for(const stop of bus.stops)if(stop.pole&&point101(b,stop.pole.position.x,stop.pole.position.z,.105))return true
  if(v!==skipCar)for(const p of [bus.p,bus.out])if(p.contact101&&point101(b,p.contact101.x,p.contact101.z))return true
 }
 for(const q of corners40)if(point101(b,q.x,q.z,q.seller?.49:radius101))return true
 for(let i=0;i<cityPeople.length;i++)if(walkActive101(i)){
  const p=cityPeople[i]
  if(point101(b,p.walkX43,p.walkZ43))return true
 }
 return false
}
function playerHit101(x,z,r=radius101){
 return riding?point101(rideBody101(game.x,game.z,game.yaw,motor||1),x,z,r):
  (x-game.x)**2+(z-game.z)**2<(r+radius101)**2
}
function pedestrianHit101(x,z,self=null,skipCar=null,skipPerson=null){
 for(let i=1;i<4;i++){
  const b=parked101(i)
  if(b&&point101(b,x,z))return true
 }
 for(const v of traffic){
  if(v!==skipCar&&point101(carShape101(v),x,z))return true
  if(!v.bus40)continue
  for(const q of v.bus40.stops)if(q.pole&&(q.pole.position.x-x)**2+(q.pole.position.z-z)**2<.24)return true
  for(let j=0;j<2;j++){
   const p=j?v.bus40.out:v.bus40.p
   if(p!==self&&p.contact101&&(p.contact101.x-x)**2+(p.contact101.z-z)**2<.61)return true
  }
 }
 for(const q of corners40)if((q.x-x)**2+(q.z-z)**2<(q.seller?.78:.61))return true
 for(const p of people)if(p!==skipPerson&&(p.root.position.x-x)**2+(p.root.position.z-z)**2<.61)return true
 for(let i=0;i<cityPeople.length;i++){
  const p=cityPeople[i]
  if(p!==self&&walkActive101(i)&&(p.walkX43-x)**2+(p.walkZ43-z)**2<.61)return true
 }
 return false
}
// A blocked walker waits or turns back. New arrivals find a clear place on
// their own lane before they become collidable, including after a tier switch.
function lane101(p,w,len,old){
 if(p.wait101&&game.seconds<p.retry101)return false
 if(old===w.d&&!p.wait101&&p.checked101===w&&p.tier101===quality&&p.epoch101===routeEpoch101)return true
 p.tier101=quality;p.epoch101=routeEpoch101;p.checked101=w
 const [x,z,dx,dz]=w.lane
 const clear=d=>{
  const u=x+dx*d/len,v=z+dz*d/len
  return !sweep101(u,v,.4)&&!kerb101(u,v)&&!playerHit101(u,v)&&!pedestrianHit101(u,v,p)
 }
 if(!clear(w.d)){
  if(old!=null&&!p.wait101&&clear(old)){
   w.d=old;w.dir*=-1;w.rest=.36
  }else{
   let d=0
   for(;d<=len;d+=.31)if(clear(d))break
   if(d>len){p.wait101=true;p.retry101=game.seconds+.54;return false}
   w.d=d
  }
 }
 p.wait101=false
 return true
}
function movingHit101(v,x,z,a){
 const b=trafficBody101(v,x,z,a)
 if(riding?boxes101(b,rideBody101(game.x,game.z,game.yaw,motor||1)):point101(b,game.x,game.z))return true
 return actors101(b,0,v)||walls101(b)
}

// Keep the static navigation grid intact. Mark only the small, occupied
// footprints on a reusable overlay when a route needs recalculating.
let occupied101=new Uint8Array(),routeEpoch101=0
function overlay101(w,h,x0,z0){
 if(occupied101.length!==w*h)occupied101=new Uint8Array(w*h)
 else occupied101.fill(0)
 function stamp(x,z,r,b=null){
  if(riding&&!motor)r+=.59
  const left=Math.max(0,Math.ceil(2*(x-r-x0))),right=Math.min(w-1,Math.floor(2*(x+r-x0)))
  const top=Math.max(0,Math.ceil(2*(z-r-z0))),bottom=Math.min(h-1,Math.floor(2*(z+r-z0)))
  for(let i=top;i<=bottom;i++)for(let j=left;j<=right;j++){
   const u=x0+.5*j,v=z0+.5*i
   if(b?point101(b,u,v,riding&&!motor?1.1:.47):(x-u)**2+(z-v)**2<r*r)occupied101[i*w+j]=1
  }
 }
 for(let i=1;i<=3;i++){const b=parked101(i);if(b)stamp(b.x,b.z,b.r+.5,b)}
 for(const v of traffic){
  const b=carShape101(v)
  stamp(v.x,v.z,b.r+.5,b)
  if(!v.bus40)continue
  for(const q of v.bus40.stops)if(q.pole)stamp(q.pole.position.x,q.pole.position.z,.55)
  for(const p of [v.bus40.p,v.bus40.out])if(p.contact101)stamp(p.contact101.x,p.contact101.z,.84)
 }
 for(const q of corners40)stamp(q.x,q.z,q.seller?.95:.84)
 for(const p of people)stamp(p.root.position.x,p.root.position.z,.83)
 for(let i=0;i<cityPeople.length;i++)if(walkActive101(i))stamp(cityPeople[i].walkX43,cityPeople[i].walkZ43,.84)
 if(riding&&!motor){
  function inflate(x,z,w,d){
   const left=Math.max(0,Math.ceil((x-w*.5-1.1-x0)*2)),right=Math.min(w0-1,Math.floor((x+w*.5+1.1-x0)*2))
   for(let i=Math.max(0,Math.ceil((z-d*.5-1.1-z0)*2));i<=Math.min(h-1,(z+d*.5+1.1-z0)*2);i++)if(right>=left)occupied101.fill(1,i*w0+left,i*w0+right+1)
  }
  const w0=w
  for(const q of blockers)if(!q.walker45)inflate(q.x,q.z,q.w,q.d)
  for(const q of streetWalls)inflate(...q)
 }
 return occupied101
}
// A turning vehicle sweeps a wider arc than its centre line.
function sweep101(x,z,r){
 for(const v of traffic){
  const p=v.path,along=(x-p.x)*p.dx+(z-p.z)*p.dz
  const side=Math.abs((x-p.x)*p.dz-(z-p.z)*p.dx)
  const lateral=p.radius+(v.small?.5:.8)
  if(side>=lateral+r&&along>1.75&&along<p.len-1.75)continue
  const end=Math.min(Math.abs(along),Math.abs(along-p.len))
  if(end*end+side*side<((v.small?1.59:2.55)+r)**2||along>=0&&along<=p.len&&side<lateral+r)return true
 }
 return false
}

// Keep the wheels clear when collecting a bicycle beside a resident or stall.
function mount101(){
 const g=game
 for(const d of [0,.5,1,1.45,1.8]){
  for(let i=0;i<(d?8:1);i++){
   const dx=d*sin(g.yaw+i*pi/4),dz=-d*cos(g.yaw+i*pi/4)
   if(d&&[.25,.5,.75,1].some(k=>!free(g.x+dx*k,g.z+dz*k)||pedestrianHit101(g.x+dx*k,g.z+dz*k)))continue
   for(const turn of [0,pi/2,pi/4,-pi/4]){
    if((mode==="xxDrop"||mode==="xxPack")&&Math.hypot(g.x+dx-xaiExtras[mode==="xxDrop"?game.progress+1:1][0],g.z+dz-xaiExtras[mode==="xxDrop"?game.progress+1:1][1])>1.93)continue
    if(!clearRide(g.x+dx,g.z+dz,g.yaw+turn,1,true)||people.some(p=>Math.hypot(p.root.position.x-g.x-dx,p.root.position.z-g.z-dz)<1.44))continue
    g.x+=dx;g.z+=dz;g.yaw+=turn
    return true
   }
  }
 }
 return false
}

function kerb101(x,z){
 for(const car of traffic){
  if(!car.bus40)continue
  for(const q of car.bus40.stops){
   const dx=x-q.x,dz=z-q.z
   if(Math.abs(dx*q.ax+dz*q.az)>.8)continue
   const u=(dx*q.fx+dz*q.fz)*(q.side||1)
   if(u>=-1.69&&u<=q.run+.8)return true
  }
 }
 return false
}

