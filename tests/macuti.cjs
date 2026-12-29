const assert=require('node:assert/strict'),fs=require('fs'),path=require('path')
const THREE=require('../dist/three.min.js')
const noop=()=>{}
const canvas=new Proxy({measureText:x=>({width:x.length*11})},{get:(o,k)=>o[k]||noop})
const element=()=>({getContext:()=>canvas,classList:{remove:noop,toggle:noop},style:{},dataset:{},addEventListener:noop})
const elements={ui:element(),importer:element(),note:element()}
const document={createElement:element,body:{prepend:noop},getElementById:id=>elements[id],documentElement:{},querySelector:()=>null,addEventListener:noop}
const memory=new Map()
const window={},innerWidth=1140,innerHeight=680,matchMedia=()=>({matches:true}),addEventListener=noop,location={protocol:'file:'},localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)}
THREE.WebGLRenderer=class{constructor(){this.shadowMap={};this.domElement=element();this.render=this.setPixelRatio=this.setSize=noop}}
const code=fs.readFileSync(path.join(__dirname,'../dist/game.js'),'utf8').split("load().then(")[0]
const setInterval=(fn,ms,...args)=>globalThis.setInterval(fn,ms,...args).unref()
const scenarios=async()=>{
sound=false;localFallback=true;act('new');act('begin');click('play')
function click(name){assert(ui.innerHTML.includes('data-act="'+name+'"'),mode+' lacks '+name);act(name);assert(valid(game),JSON.stringify(game))}

game=fresh();show('play');park()
const route=[16,23,16,0,16,4,6]
let lastScene,activeCount=0
for(let cycle=0;cycle<2;cycle++){
 for(const city of route){
  travel(city);layoutFleet();show('play');game.first=true
  if(city!==16){
   quality=2;fit()
   lights43();assert(!active50);assert.equal(bay53.value,0);assert.equal(remote50.length,0)
   assert(!locals57)
   assert.equal(avenue85,city>=4)
   if(!avenue85)for(const p of [...cast40,...cityPeople])assert(!p.skin50?.visible)
   if(city===23){
    assert.equal(routeName85,'CFM')
    for(const m of [road85,facade85,foliage51]){
     assert(m?.visible)
     assert(m.geometry.attributes.position.array.every(Number.isFinite))
    }
   }else assert(!road85&&!facade85)
   if(city===6){
    assert.equal(routeName85,'PRAIA')
    for(let i=0;i<120;i++)paceLight(55)
    assert.equal(renderBudget,.68)
    for(let i=0;i<3600;i++)paceLight(15)
    assert.equal(renderBudget,1)
   }
   const p=corners40[0]?.p
   if(p){
    game.x=p.root.position.x+.55;game.z=p.root.position.z+1.46
    streetLife40(.016);footTraffic(.016);lights43()
    assert(p.root.visible)
    const pos=camera.position.clone(),visible=hero.root.visible,arm=sleeves.visible
    speaker=p;show('streetChat');lights43();renderStreet57();assert(locals57)
    assert(guest57===p&&p.skin50.visible)
    assert(camera.position.equals(pos)&&hero.root.visible===visible&&sleeves.visible===arm)
    assert(lens57.projectionMatrix.elements.every(Number.isFinite))
    for(const [text,shape] of [['a',2],['ó',1],['ê',3],['m',0],['a!',0]]){
     mouth57=viseme57(text);assert.equal(mouth57,shape)
     p.head.userData.speak51(.23,true)
     const g=p.skin50.geometry
     assert.equal(Math.floor(g.attributes.uv.getX(g.userData.portrait.start)*4),shape)
    }
    show('play');lights43();renderStreet57();assert(!guest57&&!locals57)
    assert.equal(p.skin50.visible,city>=4)
    quality=0;lights43();assert(!avenue85&&!p.skin50.visible);assert.equal(grounded55.length,0)
    if(city===23)assert(!road85.visible&&!facade85.visible&&!foliage51.visible)
    quality=2;lights43()
   }
   continue
  }
  const v=traffic.find(v=>v.bus40),bus=v.bus40,stop=bus.stops[1]
  const seller=corners40.find(c=>c.seller&&c.x>3)
  assert(seller&&free(seller.x,seller.z));assert(stop)
  const [x,z]=roadPose(v.path,stop.s)
  game.x=x+3.06;game.z=z+5.48;game.seconds=10.2
  camera.position.set(game.x,1.48,game.z);camera.lookAt(x+.58,1.21,z)
  camera.updateMatrixWorld()
  v.s=stop.s;v.speed=0;bus.next=stop
  bus.boarding=.8;bus.unload=true;bus.signalled=false
  for(const level of [2,1,0,2]){
   quality=level;fit();streetCycle(.016);footTraffic(.016);streetLife40(.016);lights43()
   scene.updateMatrixWorld(true)
   assert.equal(!!active50,level>0);assert.equal(foliage51.visible,level>0)
   assert.equal(bay53.value,Number(level>0))
   assert.equal(beiraWeather.street.visible,level>0)
   assert.equal(beiraWeather.legacy.visible,!level)
   assert.equal(beiraWeather.hull.visible,level>0)
   assert.equal(sky.material.uniforms.district53,bay53)
   assert.equal(oceanMat.uniforms.district53,bay53)
   assert.equal(oceanMat.fragmentShader.includes('float surf=min(coast,hull)'),level>0)
   assert(beiraWeather.hull.geometry.attributes.position.array.every(Number.isFinite))
   if(level){
    contactBatch55.userData.refresh()
    const batch=contactBatch55
    assert(batch.visible&&batch.count>0&&batch.count<=batch.instanceMatrix.count)
    assert(batch.instanceMatrix.array.slice(0,batch.count*16).every(Number.isFinite))
    assert(grounded55.includes(seller.p)&&!seller.p.spot.layers.isEnabled(0))
    assert.equal(ocean.geometry,shelfMesh55)
    assert(shelfMesh55.index.count<seaMedium.index.count)
    assert(shelfMesh55.attributes.position.array.every(Number.isFinite))
    assert([...cityPeople,...people].some(p=>p.far55?.visible&&!p.body.visible))
    const check={fragmentShader:'#include <shadowmap_pars_fragment>'}
    shadowFilter55(check)
    assert(check.fragmentShader.includes('vec2 pixel55'))
    const centre53=beiraWeather.street.userData.coach.value
    assert(centre53.toArray().every(Number.isFinite))
    assert(centre53.y>0)
    const {material}=beiraWeather.street
    const shader={uniforms:{},fragmentShader:'#include <color_fragment>\n#include <opaque_fragment>'}
    material.onBeforeCompile(shader)
    assert(shader.fragmentShader.includes('outgoingLight*=shadow53'))
    assert.equal(shader.uniforms.wet53,wet38)
   }
   const street=foliage51.getObjectByName('Varandas da Beira')
   assert(street&&street.material.map)
   const attrs=street.geometry.attributes
   assert.equal(attrs.uv.count,attrs.position.count)
   for(const name of ['position','normal','uv'])assert(attrs[name].array.every(Number.isFinite))
   const p=seller.p,m=p.skin50
   const finish=m.geometry.attributes.finish55
   assert(finish.normalized&&finish.count===m.geometry.attributes.position.count)
   if(!level)assert(!contactBatch55.visible&&!grounded55.length&&p.spot.layers.isEnabled(0))
   assert.equal(m.visible,level>0);assert.equal(p.tray40.visible,true)
   assert.equal(cityFleet[0].skin50.visible,level>0)
   assert(p.old50.every(o=>o.visible===(level===0)))
   for(const a of m.geometry.attributes.position.array)assert(Number.isFinite(a))
   m.skeleton.update()
   assert(m.skeleton.boneMatrices.every(Number.isFinite))
   assert(m.skeleton.bones.includes(p.elbows[0]))
   assert(bus.door.parent===v.model&&bus.opening.visible)
   if(!level)assert.equal(remote50.length,0)
   else{
    const {start,count}=m.geometry.userData.portrait,uv=m.geometry.attributes.uv
    assert(m.skeleton.bones.includes(p.wave54))
    assert.equal(p.wave54.parent,p.elbows[1])
    const hands=p.body.userData.hands56
    assert.equal(hands.length,2)
    for(const [i,h] of hands.entries()){
     assert(h.wrist.parent===p.elbows[i]&&h.bend.parent===p.arms[i]&&h.fingers.parent===h.wrist)
     for(const node of [h.wrist,h.fingers,h.bend]){
      const index=m.skeleton.bones.indexOf(node)
      assert(index>0&&m.geometry.attributes.skinIndex.array.includes(index))
     }
    }
    const savedAngle=p.elbows[1].rotation.x
    p.elbows[1].rotation.x=-.89;gesture56(p,true)
    const relaxed=hands[1].fingers.rotation.z
    p.elbows[1].rotation.x=-1.62;gesture56(p,true)
    assert(hands[1].fingers.rotation.z-relaxed>.4)
    assert.equal(hands[1].bend.rotation.x,-.81)
    p.elbows[1].rotation.x=savedAngle;gesture56(p,true)
    for(const name of ['normal','position'])assert(m.geometry.attributes[name].array.every(Number.isFinite))
    assert.equal(m.geometry.userData.face54,0)
    assert(m.geometry.attributes.skinIndex.array.every(i=>i<m.skeleton.bones.length))
    const expr=p.head.userData.speak51
    assert(count>0&&start+count<=uv.count)
    expr(.07,false);const u=uv.getX(start)
    expr(.16,true);assert(Math.abs(uv.getX(start)-u-.5)<.001)
    expr(.07,false);assert(Math.abs(uv.getX(start)-u)<.001)
    const states=new Set()
    for(let j=0;j<150;j++){
     expr(j*.045,false);states.add(Math.floor(uv.getX(m.geometry.userData.portrait.split)*4))
    }
    assert.equal(states.size,4);assert(uv.array.every(Number.isFinite))
   }
   for(const tool of [0,1,2,0]){
    game.tool=tool;showHands()
    assert(sleeves.visible);assert.equal(sleeves.children.length,2)
    assert.equal(sleeves.children[0].children.some(o=>o.isMesh&&!o.isInstancedMesh),level>0)
    if(level)for(const [i,arm] of sleeves.children.entries()){
     const hand=arm.children.find(o=>o.isMesh&&!o.isInstancedMesh)
     assert.equal(hand.userData.grip56,i===1&&!!tool)
     for(const name of ['position','normal'])assert(hand.geometry.attributes[name].array.every(Number.isFinite))
    }
    if(tool)assert(sleeves.children[1].children.some(o=>o.isInstancedMesh))
   }
   game.first=false;showHands();assert(!sleeves.visible);game.first=true
  }
  for(const mesh of remote50)assert.equal(mesh.layers.mask,0)
  renderBudget=1;slowWindows=fastWindows=budgetTime=frameCount=0
  for(let i=0;i<150;i++)paceLight(24)
  assert.equal(renderBudget,.92)
  for(let i=0;i<150;i++)paceLight(24)
  assert.equal(renderBudget,.92)
  for(let i=0;i<960;i++)paceLight(15)
  assert.equal(renderBudget,1)
  // Sustained overload may use the same emergency scale as Maputo.
  for(let i=0;i<116;i++)paceLight(52)
  assert.equal(renderBudget,.68)
  for(let i=0;i<3600;i++)paceLight(15)
  assert.equal(renderBudget,1)
  // Exercise the follow camera rig through a full stride and a quality switch.
  hero.root.visible=true;hero.root.position.copy(camera.position);hero.root.position.y=0
  pedestrian50(hero,true)
  const mesh54=hero.skin50
  assert(mesh54.visible&&mesh54.skeleton.bones.includes(hero.pack50))
  const cuts=new Set()
  for(let h=0;h<4;h++){
   const probe=avatar({skin:h,shirt:h,hair:h,model:h%2},'visitor')
   const rig=figure50(probe)
   cuts.add(rig.geometry.userData.face54)
   const uv=rig.geometry.attributes.uv,{start,count}=rig.geometry.userData.portrait
   for(const t of [0,.07,.31,1.4,3.7]){
    probe.head.userData.speak51(t,true)
    for(let j=start;j<start+count;j++){
     assert(uv.getX(j)>=0&&uv.getX(j)<=1)
     assert(uv.getY(j)>0&&uv.getY(j)<.197)
    }
   }
   scene.remove(probe.root,probe.shade)
  }
  assert(cuts.size>=2)
  for(let k=0;k<48;k++){
   const phase=k*Math.PI/24
   hero.pose(phase,1,0,0,phase)
   gesture56(hero,false)
   for(const [i,h] of hero.body.userData.hands56.entries()){
    assert.equal(h.bend.rotation.x,.5*hero.elbows[i].rotation.x)
    assert(Math.abs(h.wrist.rotation.x)<.35)
   }
   hero.root.updateMatrixWorld(true);mesh54.skeleton.update()
   assert(mesh54.skeleton.boneMatrices.every(Number.isFinite))
   const planted=hero.feet[k<24?0:1].getWorldPosition(new THREE.Vector3())
   assert(Math.abs(planted.y-.1055)<.025,'stance '+planted.y)
  }
  const grip=hero.body.userData.hands56[0].fingers
  const walkGrip=grip.rotation.z
  hero.pose(0,1,1,0,2);gesture56(hero,false)
  assert(grip.rotation.z>walkGrip+.2)
  pedestrian50(hero,false);hero.pose(0,0)
  assert(!mesh54.visible&&hero.old50.every(o=>o.visible))
  assert.equal(hero.legs[0].position.z,0)
  hero.root.visible=false
  const states=remote50.slice()
  assert(states.length>0)
  assert(valid(game))
  for(const p of [...cast40,...cityPeople]){
   let models=0
   p.root.traverse(o=>{if(o.isSkinnedMesh)models++})
   assert(models<=2,'duplicate rigs '+models)
  }
  activeCount++
  macuti50(true)
  assert(!contactBatch55.visible&&!grounded55.length)
  assert(states.every(o=>o.layers.mask===1))
  assert.equal(ocean.geometry,seaFine)
  lights43()
 }
  // New city models are lazy. Compare two full visits after the pool warms up.
  let total=0;scene.traverse(o=>{if(o.isSkinnedMesh)total++})
  if(cycle)assert.equal(total,lastScene)
  lastScene=total
}
assert.equal(activeCount,6)
console.log('PASS dialogue lens, gaze, mouth shapes, articulated arms, fingers and tool grip, Macuti portraits, wrist, backpack, planted feet, rig, seller and boarding, quality fallback, scene reuse and layer restoration')
}
eval(code+'\n;('+scenarios.toString()+')()').catch(e=>{console.error(e.stack);process.exitCode=1})
