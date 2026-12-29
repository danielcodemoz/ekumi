const fs=require('fs')
const head=fs.readFileSync('tests/fluidez.cjs','utf8').split('async function scenarios')[0].replace("const assert=require('node:assert/strict'),fs=require('fs'),","const assert=require('node:assert/strict'),")
async function scenarios(){
 sound=false;localFallback=true;act('new');act('begin');act('play')
 game=fresh();quality=1
 for(const a of [23,16,5,22,21]){
 travel(a);layoutFleet();show('play');game.first=true
 const t=[],d=1/60
 for(let i=0;i<2100;i++){
  let start=performance.now()
  game.seconds+=d;footStep(d,1,0,false);footTraffic(d);streetCycle(d)
  if(i%150===0)game.yaw+=pi
  if(i>299)t.push(performance.now()-start)
 }
 t.sort((a,b)=>a-b)
 console.log(a,ways.length,traffic.length,blockers.length,streetWalls.length,'median,p95(ms)',t[900].toFixed(4),t[1710].toFixed(4),'stops',traffic.map(v=>v.stops).join(','))
 }
}
eval(head+"\n;eval(code+'\\n;('+scenarios.toString()+')()')")
