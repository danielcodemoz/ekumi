const fs=require('fs')
const head=fs.readFileSync('tests/fluidez.cjs','utf8').split('async function scenarios')[0].replace("const assert=require('node:assert/strict'),fs=require('fs'),","const assert=require('node:assert/strict'),")
async function scenarios(){
 sound=false;localFallback=true
 let touched=0
 streetWords.push(()=>{touched++})
 act('lang');assert(en&&touched>0);act('lang');assert(!en&&touched>1)
 act('new');act('begin');act('play')
 travel(23);layoutFleet();show('play')
 let writes=0,label=''
 elements.speedo={hidden:true,set textContent(v){writes++;label=v},get textContent(){return label}}
 riding=true;motor=3;roadside[3].visible=false
 for(let i=0;i<60;i++){const speed=vehiclePose(.016,0,0);fleetTick(.016,speed)}
 assert.equal(writes,1);assert(label.includes('km/h')&&label.includes('100%'))
 game.fuel=0;fleetTick(.016,vehiclePose(.016,0,0))
 assert.equal(writes,2);assert(label.includes('Oficina'))
 console.log('PASS language refresh and stationary speedometer',writes)
 // Closed side doors leave a single way out behind the car.
 const oldFree=free,oldHit=pedestrianHit101,oldSea=seaAt
 const g=game;g.x=0;g.z=94;g.yaw=0
 free=(x,z)=>Math.abs(x)<1&&z>=94;pedestrianHit101=()=>false;seaAt=()=>false
 dismount();assert(!riding);assert(g.z>96.09)
 free=oldFree;pedestrianHit101=oldHit;seaAt=oldSea
 console.log('PASS rear exit clearance')
 await saveQueue
}
eval(head+"\n;eval(code+'\\n;('+scenarios.toString()+')()')").catch(e=>{console.error(e);process.exitCode=1})