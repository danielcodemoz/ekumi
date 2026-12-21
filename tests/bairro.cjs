const assert=require('node:assert/strict'),fs=require('fs'),path=require('path')
const THREE=require('../dist/three.min.js')
const noop=()=>{}
const canvas=new Proxy({measureText:x=>({width:x.length*11})},{get:(o,k)=>o[k]||noop})
const element=()=>({getContext:()=>canvas,classList:{remove:noop,toggle:noop},style:{},dataset:{},addEventListener:noop})
const elements={ui:element(),importer:element(),note:element()}
const document={createElement:element,body:{prepend:noop},getElementById:id=>elements[id],documentElement:{},querySelector:()=>null,addEventListener:noop}
const window={},innerWidth=1140,innerHeight=680,matchMedia=()=>({matches:true}),addEventListener=noop,location={protocol:'file:'},localStorage={getItem:()=>null,setItem:noop}
THREE.WebGLRenderer=class{constructor(){this.shadowMap={};this.domElement=element();this.render=this.setPixelRatio=this.setSize=noop}}
const code=fs.readFileSync(path.join(__dirname,'../dist/game.js'),'utf8').split("load().then(")[0]
const scenarios=()=>{
sound=false;localFallback=true;act('new');act('begin');click('play')
function hit(i,action,local=false){
 let path=findRoute(i)
 for(let [x,z] of path){
  for(let j=0;j<650;j++){
   const d=Math.hypot(x-game.x,z-game.z)
   if(d<.03)break
   game.yaw=Math.atan2(x-game.x,game.z-z)
   keys.add('KeyW');advance(Math.min(.05,d/(riding?8:3.7)));keys.clear()
  }
 }
 assert.equal(nearest(),i,JSON.stringify([game.area,i,game.x,game.z,nearest(),path]))
 if(local){assert(sideNear());return click('l-stop')}
 act('interact')
 if(action)click(action)
}
function click(name){assert(ui.innerHTML.includes('data-act="'+name+'"'),mode+' lacks '+name);act(name);assert(valid(game),JSON.stringify(game))}

game=fresh();show('play');park()
for(let a=0;a<24;a++){
 if(game.area!==a)travel(a)
 const [x,z]=hallPoint(a)
 const path=findRoute(hallIndex()),last=path.at(-1)
 assert(Math.hypot(last[0]-x,last[1]-z)<1.9,[a,x,z,last])
 assert(free(x,z),[a,'door',x,z])
 layoutFleet()
 const unsafes=[]
 for(const v of traffic){
  for(let step=0;step<120;step++){
   const [x,z]=roadPose(v.path,v.span*step/120)
   if(!free(x,z)||seaAt(a,x,z))unsafes.push([a,x,z])
  }
 }
 assert.equal(unsafes.length,0,String(unsafes[0]))
 for(let k=0;k<200;k++){game.seconds+=.05;footTraffic(.05);streetCycle(.05)}
 assert(corners40.some(q=>q.seller)&&corners40.filter(q=>!q.seller).length>=2)
 if(a>=2){
   const buses=traffic.filter(v=>v.bus40)
   assert(buses.length>0)
   const v=buses[0],b=v.bus40,q=b.next
   assert(b.stops.length>=1)
   const before=b.count
   v.s=q.s-.001;v.speed=.27;v.pause=0;b.boarding=0
   game.x=q.x+3;game.z=q.z+2
   let peak=0,lifted=false
   for(let j=0;j<63;j++){
    game.seconds+=.05;streetCycle(.05)
    if(b.boarding){
     assert.equal(v.speed,0);assert.equal(v.s,q.s)
     peak=Math.max(peak,Math.abs(b.door.position.z+.15))
     if(b.p.root.visible&&b.p.root.position.y>.14)lifted=true
    }
   }
   assert(peak>.94&&lifted&&b.count===before+1,'boarding in '+a)
   assert(!b.boarding&&!b.opening.visible&&!b.p.root.visible)
   assert(Math.abs(b.door.position.z+.15)<.0001)
 }
 console.log('area',a,'traffic',traffic.length,'speeds',traffic.map(v=>v.speed.toFixed(1)).join('/'))
 en=a%2===1
 game.x=last[0];game.z=last[1];assert.equal(nearest(),hallIndex(),[a,'near',nearest()])
 interact();assert(mode==='arcade'&&shopId===12,'entry '+a)
 for(let j of [0,1,2]){
  act('hall-walk'+j)
  for(let k=0;k<60&&mode==='arcade';k++)hallFrame(.05)
  assert.equal(mode,j===2?'postcard':'exhibit')
  assert(valid(structuredClone(game)))
  act('arcade')
 }
 act('play')
}
assert.equal(collectionCount(),24)
let old=structuredClone(game);delete old.postcards;delete old.exhibitA;delete old.exhibitB;assert(valid(old));assert.equal(old.postcards,0)
assert(!valid({...old,postcards:1}))
console.log('PASS 24 venues, collection, old save')
travel(0);game.x=-3;game.z=14.7;toggleBuilding();advance(.01)
for(const [style,h] of [[64,.5],[128,.75],[448,.088]]){
 commitEdit([],[[-4,0,11,1,style]])
 assert(!occupied(-4,11));assert.equal(deckLevel(-4,11),h)
 game.x=-4;game.z=11;advance(.05)
 assert.equal(hero.root.position.y,h)
 assert(Math.abs(camera.position.y-h-1.78)<.03)
 game.x=-3;game.z=14.7;replayEdit(false);assert(!deckCells.size)
}
for(let rot=0;rot<4;rot++){
 commitEdit([],[[-4,0,11,0,128+rot]])
 const x=Math.sin(rot*Math.PI/2)*.4,z=Math.cos(rot*Math.PI/2)*.4
 assert.equal(deckLevel(-4+x,11+z),.25);assert.equal(deckLevel(-4-x,11-z),1)
 replayEdit(false)
}
console.log('PASS walkable slabs, mosaic and four stair directions')
for(let t=0;t<18;t++)for(let shape=0;shape<(t<9?8:1);shape++)for(let rot=0;rot<4;rot++){
 const n=(shape<<6)+11*4+rot
 assert(goodBlock([-4,0,11,t,n]));furnish(-4,0,11,t,n,true)
}
batch=[]
assert(!goodBlock([-4,0,11,9,64]))
assert(!goodBlock([-4,0,11,1,88888]))
assert(goodBlock([-4,0,11,0]))
materialIndex=0;brush=2;originCell=[-5,0,9]
let cells=planPieces([-2,0,12,0])
assert.equal(cells.length,16);assert(!editError(cells))
commitEdit([],cells);assert.equal(game.blocks.length,16);assert(valid(game))
replayEdit(false);assert.equal(game.blocks.length,0);replayEdit(true);assert.equal(game.blocks.length,16);replayEdit(false)
brush=3;bandHeight=8;originCell=[-5,0,9];cells=planPieces([-2,0,12,0])
assert.equal(cells.length,32);assert(!editError(cells));originCell=[-5,9,9]
assert(editError(planPieces([-2,0,12,0])))
brush=1;originCell=[-5,0,9];materialIndex=13;quarterTurn=3;glaze=6;game.stock[4]=3
cells=planPieces([-2,0,9,13]);assert.equal(cells.length,4);assert(editError(cells))
assert(!applyEdit([],cells));assert.equal(game.stock[4],3)
game.stock[4]=4;commitEdit([],cells);assert.equal(game.stock[4],0)
assert(valid(structuredClone(game)));replayEdit(false);assert.equal(game.stock[4],4)
replayEdit(true);assert.equal(game.stock[4],0);assert.equal(game.blocks[0][4],27)
commitEdit([game.blocks[0]],[]);assert.equal(game.stock[4],1)
replayEdit(false);assert.equal(game.stock[4],0);replayEdit(true);assert.equal(game.stock[4],1)
assert.equal(game.blocks.length,3);assert(valid(game))
console.log('PASS shapes, colours, rotations, atomic placement and furniture refunds')
// The same road and boarding tests run for every location above. Check
// the hidden walkers, fixed kerb groups, new lighting modes and pooled lenses.
{
 game=fresh();show('play');park();travel(23);layoutFleet()
 const oldMinute=game.dayMinute,oldCash=game.coins
 show('pause');click('settings');click('sky1')
 assert(sky.material.uniforms.night.value>0&&sky.material.uniforms.night.value<1)
 click('sky2');assert.equal(sky.material.uniforms.night.value,1)
 click('sky0');assert.equal(sky.material.uniforms.night.value,0)
 assert.equal(game.dayMinute,oldMinute);assert.equal(game.coins,oldCash)
 show('play')
 // Isolate the driver from fixed residents near the island origin.
 const r={x:120,z:0,dx:0,dz:1,len:15,radius:1.06}
 const test={x:121.06,z:3,yaw:0,path:r,speed:3,small:false}
 assert(stopFor43(test,121.06,6))
 assert(!stopFor43(test,123.1,6))
 const v=traffic[0],leader=traffic[1]
 v.speed=3;leader.s=(v.s+4.5)%v.span;leader.speed=1
 assert(follow43(v)<v.cruise)
 leader.s=(v.s+3.9)%v.span;assert.equal(follow43(v),0)
 const p=cityPeople[0];p.root.visible=false
 p.walkX43=126;p.walkZ43=6;assert(!obstacle43(test))
 p.walkX43=121.06;p.walkZ43=6
 assert(obstacle43(test))
 const filters=[glass43,pools43]
 for(let area=0;area<24;area++){
  travel(area);layoutFleet()
  game.x+=6;game.z-=1
  assert(corners40.every(q=>traffic.every(car=>routeGap43(car.path,q.x,q.z)>=(car.small?.94:1.16))))
  const distances=traffic.map(()=>0)
  for(let tick=0;tick<840;tick++){
   game.seconds+=.08;footTraffic(.08);streetCycle(.08)
   if(tick>535)traffic.forEach((vehicle,i)=>{distances[i]+=vehicle.speed*.08})
  }
  assert(distances.every(d=>d>4),'blocked traffic in area '+area)
  const [x,z]=posts43[0]
  game.x=x;game.z=z;camera.position.set(x,1.8,z+5);camera.lookAt(x,3,z);camera.updateMatrixWorld();footTraffic(0)
  for(const level of [0,1,2]){
   quality=level
   game.dayMinute=720;setDistrictLight();lights43()
   assert.equal(pools43.count,0)
   game.dayMinute=1320;setDistrictLight();lights43()
   assert(glass43.visible&&pools43.visible)
   for(const m of filters){
    assert(m.count>0&&m.count<m.instanceMatrix.count)
    assert(m.instanceMatrix.array.every(Number.isFinite))
   }
  }
 }
 assert.equal(scene.children.filter(m=>m===filters[0]||m===filters[1]).length,2)
 const wet=wet38.value;wet38.value=1
 glass43.count=pools43.count=0
 vehicleLights43(0,0,0,1,false,false,true,2,1)
 assert.equal(glass43.count,8);assert.equal(pools43.count,2)
 wet38.value=wet
 assert(fan38.index.count/3<=480)
 assert(fan38.attributes.position.array.every(Number.isFinite))
 console.log('PASS daylight, dusk, night, road clearance, wet brakes, hidden walkers and 24 continuous routes')
}process.exit(0)
}
eval(code+'\n;('+scenarios.toString()+')()')
