const fs=require('fs')
const head=fs.readFileSync('tests/fluidez.cjs','utf8').split('async function scenarios')[0].replace("const assert=require('node:assert/strict'),fs=require('fs'),","const assert=require('node:assert/strict'),")
async function scenarios(){
 sound=false;localFallback=true;act('new');act('begin');act('play');await saveQueue
 let n=0,bad=0,rests=0,resetFail=0,stuck=0
 for(const a of [23,16,6,22,2,3,4,5,7,8,9,10,11,12,13,14,15,17,18,19,20,21,0,1]){
 travel(a);layoutFleet();show('play');await saveQueue
 const spot=traffic.find(t=>free(t.x,t.z))
 if(spot){
  const {x,z}=spot
  slots[1]={...game,x,z}
  assert(valid(slots[1]))
  show('title');start(1);layoutFleet()
  if(pedestrianHit101(game.x,game.z)){
    bad++;if(![0,1,2,3,4,5,6,7].some(i=>stepAllowed(game.x+.1*sin(i*pi/4),game.z+.1*cos(i*pi/4))))stuck++
  }
  n++
 }
 const q=parked101(3)
 if(!q)continue
 riding=true;motor=3;roadside[3].visible=false
 game.x=q.x;game.z=q.z;game.yaw=q.angle
 show('pause');act('reset');fleetTick(0)
 rests++
 if(!parked101(3)||!free(game.x,game.z)||pedestrianHit101(game.x,game.z))resetFail++
 await saveQueue
 }
 console.log({n,bad,stuck,rests,resetFail})
 assert.equal(n,24);assert.equal(rests,24);assert.equal(bad,0);assert.equal(resetFail,0)
}
eval(head+"\n;eval(code+'\\n;('+scenarios.toString()+')()')").catch(e=>{console.error(e);process.exitCode=1})