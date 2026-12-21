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
function click(name){assert(ui.innerHTML.includes('data-act="'+name+'"'),mode+' lacks '+name);act(name);assert(valid(game),JSON.stringify(game))}

game=fresh();show('play');park()
travel(23);layoutFleet()
const q=corners40.find(q=>q.seller)
game.x=q.x-.4;game.z=q.z+1.15
game.wood=4
hero.root.visible=false
for(const p of cityPeople)p.root.visible=false
streetLife40(.02)
assert(q.p.root.visible&&neighbours()===q.p)
act('l-conduct');streetLife40(.02);assert.equal(mode,'conduct');assert(neighbours()===q.p)
act('m-chat');assert.equal(mode,'streetChat');streetLife40(.02)
assert(ui.innerHTML.includes(q.p.day.name))
show('play');hero.root.visible=false;streetLife40(.02)
act('l-conduct');streetLife40(.02);act('l-give')
assert.equal(game.wood,2);assert.equal(notice40.kind,1)
assert.equal(mode,'play')
act('l-conduct');streetLife40(.02);act('l-shove')
assert.equal(notice40.kind,2);streetLife40(.02)
notice40=null;game.seconds+=12;game.z+=1.23;hero.root.visible=false;riding=true;throttle=6;game.yaw=0;streetLife40(.02)
assert.equal(notice40.kind,0)
console.log('PASS street vendor, dialogue, donation, warning, driver reaction')
const actor=q.p,mesh=actor.body.children.find(o=>o.isInstancedMesh&&o.instanceMatrix.usage===T.DynamicDrawUsage)
assert(mesh)
const old=new T.Matrix4(),now=new T.Matrix4(),a=new T.Color(),bcol=new T.Color()
for(let i=0;i<16;i++){
 actor.root.visible=true;actor.root.rotation.y=i*.3
 actor.pose(i*.8,.92,i%2,0,i*.5)
 actor.root.updateMatrixWorld(true)
 let k=0
 for(const group of [...actor.arms,...actor.legs])group.traverse(o=>{
  if(!o.isInstancedMesh)return
  assert(!o.visible)
  for(let j=0;j<o.count;j++){
   o.getMatrixAt(j,old);old.premultiply(o.matrixWorld)
   mesh.getMatrixAt(k,now);now.premultiply(mesh.matrixWorld)
   assert(old.elements.every((x,t)=>Math.abs(x-now.elements[t])<.00001))
   o.getColorAt(j,a);mesh.getColorAt(k,bcol);assert(a.equals(bcol));k++
  }
 })
 assert.equal(k,mesh.count)
}
console.log('PASS batched limb colours and transforms, 16 poses')
process.exit(0)
}
eval(code+'\n;('+scenarios.toString()+')()')

