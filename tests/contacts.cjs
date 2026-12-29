const fs=require('fs')
const head=fs.readFileSync('tests/fluidez.cjs','utf8').split('async function scenarios')[0].replace("const assert=require('node:assert/strict'),fs=require('fs'),","const assert=require('node:assert/strict'),")
async function scenarios(){
 sound=false;localFallback=true;act('new');act('begin');act('play')
 game=fresh();quality=1;park()
 let checked=0,carCount=0,walkCount=0,doorCount=0,blocked=0,passengers=0
 for(let a=0;a<24;a++){
  if(a!==game.area)travel(a)
  layoutFleet();show('play')
  for(const [x,z] of entrances){assert(free(x,z));doorCount++}
  for(let id=1;id<=3;id++){
   const parked=parked101(id)
   if(!parked)continue
   carCount++
   assert(!stepAllowed(parked.x,parked.z),'parked '+[a,id])
   assert(!walls101(parked))
   for(let j=1;j<id;j++)if(parked101(j))assert(!boxes101(parked,parked101(j)))
  }
  for(const q of corners40)assert(!stepAllowed(q.x,q.z))
  for(const t of traffic){
   t.model.visible=false
   assert(!stepAllowed(t.x,t.z),'culled traffic')
   for(let s=0;s<t.span;s+=.15){
    const body=trafficBody101(t,...roadPose(t.path,s))
    assert(!walls101(body),'road crosses wall '+[a,s])
    for(const q of corners40)assert(!point101(body,q.x,q.z,q.seller?.49:.39))
   }
  }
  for(let frame=0;frame<380;frame++){
   const dt=frame%3===0?.08:1/30
   game.seconds+=dt;footTraffic(dt);streetCycle(dt)
   for(let i=0;i<traffic.length;i++){
    const t=traffic[i],b=carShape101(t)
    for(let j=0;j<i;j++)assert(!boxes101(b,carShape101(traffic[j])),'vehicles '+[a,i,j,frame])
    if(t.bus40?.p.contact101)passengers++
    assert(!point101(b,game.x,game.z),'spawn '+[a,i,frame])
    checked++
   }
   for(let i=0;i<cityPeople.length;i++)if(walkActive101(i)){
    const p=cityPeople[i],x=p.walkX43,z=p.walkZ43
    if(frame===4){p.root.visible=false;assert(!stepAllowed(x,z))}
    assert(!playerHit101(x,z))
    for(let j=0;j<i;j++)if(walkActive101(j))assert(Math.hypot(x-cityPeople[j].walkX43,z-cityPeople[j].walkZ43)>=.78)
    assert(traffic.every(t=>!point101(carShape101(t),x,z)),'walker in traffic '+[a,i,frame])
    if(pedestrianHit101(x,z,p))blocked++
    walkCount++
   }
  }
 }
 console.log({checked,carCount,walkCount,doorCount,blocked,passengers})
 assert.equal(blocked,0)
 // A narrow post between the old nine probes. Check both straight and rotated contact.
 const b=rideBody101(0,0,Math.PI/4,3)
 assert(wallHit101(b,.51,-.42,.01,.01)&&!wallHit101(b,1.9,1.9,.01,.01))
 assert(boxes101(b,body101(.8,0,0,.42,1.1)))
 assert(!boxes101(b,body101(5,0,0,.42,1.1)))
 show('play');travel(22);layoutFleet();game.x=0;game.z=94;game.yaw=0
 for(const hz of [12.5,30,60,120]){
  for(const id of [0,1,2,3]){
   park();cancelMotion();game.x=0;game.z=94;game.yaw=0
   const post={x:0,z:91,w:.08,d:.08}
   blockers.push(post)
   if(id){riding=true;motor=id===1?0:id;throttle=12}
   for(let i=0;i<2*hz;i++)if(id)drive(1/hz,1,0);else footStep(1/hz,1,0,true)
   assert(game.z>=91+(id===3?1.7:id?1:.29)&&game.z<94,'post '+[id,hz,game.z])
   blockers.pop()
  }
 }
 park()
 console.log('PASS contacts in 24 areas, poles, corners, parked and moving vehicles, speed and steering')
}
eval(head+"\n;eval(code+'\\n;('+scenarios.toString()+')()')")
