const assert=require('node:assert/strict'),fs=require('fs'),path=require('path')
const THREE=require('../dist/three.min.js')
const noop=()=>{}
const canvas=new Proxy({measureText:x=>({width:x.length*11})},{get:(o,k)=>o[k]||noop})
const element=()=>({getContext:()=>canvas,classList:{remove:noop,toggle:noop},style:{},dataset:{},addEventListener:noop})
const elements={ui:element(),importer:element(),note:element()}
const document={createElement:element,body:{prepend:noop},getElementById:id=>elements[id],documentElement:{},querySelector:()=>null,addEventListener:noop}
const events={},window={},innerWidth=1140,innerHeight=680,matchMedia=()=>({matches:true}),addEventListener=(k,f)=>events[k]=f,location={protocol:'file:'},localStorage={
 getItem:k=>{if(k===badRead)throw Error('read');return memory.get(k)??null},
 setItem:(k,v)=>{if(k===badWrite)throw Error('quota');memory.set(k,v)}
}
const memory=new Map()
let badRead='',badWrite='',yes=true
const confirm=()=>yes
THREE.WebGLRenderer=class{constructor(){this.shadowMap={};this.domElement=element();this.render=this.setPixelRatio=this.setSize=noop}}
// Keep the game's autosave running without holding Node open after the assertions.
const setInterval=(fn,ms,...args)=>globalThis.setInterval(fn,ms,...args).unref()
const code=fs.readFileSync(path.join(__dirname,'../dist/game.js'),'utf8').split("load().then(")[0]
const scenarios=async()=>{
 sound=false;localFallback=true
 const old=fresh()
 memory.set('ekumi.1','{broken')
 memory.set('ekumi.2',JSON.stringify(old))
 memory.set('ekumi.previous.1',JSON.stringify(old))
 badRead='ekumi.3'
 await load()
 assert(records44[1].locked&&records44[3].locked&&errorSave)
 assert.equal(lastSlot44(),2)
 show('slots');assert(!ui.innerHTML.includes('data-act="fresh1"'))
 act('new');assert.equal(mode,'slots')
 assert.equal(memory.get('ekumi.1'),'{broken')
 badRead='';await act('retry3');assert(!records44[3].locked)
 act('new');assert.equal(slot,3);act('begin');act('play');await saveQueue
 assert.equal(JSON.parse(memory.get('ekumi.3')).coins,500)
 console.log('PASS protected slots, zero timestamp, retry and free-slot allocation')
 show('slots');await act('prior1');assert.equal(mode,'previous44')
 yes=false;await act('restore1');assert(records44[1].locked)
 yes=true;await act('restore1');assert.equal(mode,'slots')
 assert(!errorSave&&slots[1].coins===500)
 act('resume1');game.seconds=21;await save();await save()
 assert.equal(records44[1].previous.seconds,0)
 game.seconds=42;await save()
 await readRecord44(1);assert.equal(records44[1].previous.seconds,21)
 show('slots');await act('prior1');await act('restore1')
 assert.equal(slots[1].seconds,21);assert.equal(records44[1].previous.seconds,42)
 console.log('PASS cancel, restore, retain distinct backup and undo restore')
 const original=memory.get('ekumi.1')
 const attempt=async data=>{
  importSlot=1
  await by('importer').onchange({target:{files:[{size:data.length,text:async()=>data}]}})
 }
 for(const s of ['[1]','{','x'.repeat(65537),JSON.stringify({...old,coins:999}),JSON.stringify({...old,blocks:[[2,0,-3,0],[2,0,-3,1]]})]){
  await attempt(s);assert.equal(memory.get('ekumi.1'),original)
 }
 badWrite='ekumi.1';await attempt(JSON.stringify(old));assert.equal(slots[1].seconds,21)
 badWrite='';await attempt('\uFEFF'+JSON.stringify({...old,seconds:65,unknown:'discard'}))
 assert.equal(slots[1].seconds,65);assert(!('unknown' in slots[1]))
 console.log('PASS invalid and oversized imports, rollback, BOM, removal of extra properties')
 act('resume1');badWrite='ekumi.1';game.seconds=72;await save()
 assert(records44[1].dirty);assert.equal(JSON.parse(memory.get('ekumi.1')).seconds,65)
 badWrite='';await save();assert(!records44[1].dirty)
 const other=JSON.stringify({...old,seconds:116})
 memory.set('ekumi.1',other);game.seconds=97;await save()
 assert.equal(records44[1].reason,'conflict');assert.equal(memory.get('ekumi.1'),other)
 assert.equal(slots[1].seconds,97);assert.equal(pending44,0)
 console.log('PASS quota errors, retry, tab conflict and pending exports')
 const store44=new Map([[2,JSON.stringify(old)]])
 db={transaction:()=>{
  const writes=[],tx={objectStore:()=>({
   get:key=>{
    const req={result:store44.get(key)}
    Promise.resolve().then(()=>{req.onsuccess();if(!tx.aborted){for(const [k,v] of writes)store44.set(k,v);tx.oncomplete()}})
    return req
   },put:(value,key)=>writes.push([key,value])
  }),abort:()=>{tx.aborted=true;tx.onabort()}}
  return tx
 }}
 localFallback=false
 const first={...old,seconds:201}
 await write(2,first)
 assert.equal(JSON.parse(store44.get('previous.2')).seconds,0)
 store44.set(2,other)
 let aborted=false
 try{await write(2,{...old,seconds:205})}catch(e){aborted=e.stale44}
 assert(aborted);assert.equal(store44.get(2),other)
 assert.equal(JSON.parse(store44.get('previous.2')).seconds,0)
 console.log('PASS simulated IndexedDB transaction, previous version and stale abort')
 localFallback=true;slot=3;game=fresh();show('play');park()
 let resizes=0;renderer.setSize=()=>resizes++
 act('settings');act('quality0');act('quality2');act('quality1')
 assert.equal(resizes,3)
 act('peace44');act('meter44')
 assert.equal(resizes,3);assert(peace44&&meter44);assert(JSON.parse(memory.get('ekumi.options')).meter44)
 show('play');assert(ui.innerHTML.includes('fps44'))
 elements.fps44=element();for(let t=0;t<=60;t++)measure44(100+t*20)
 assert.equal(elements.fps44.textContent,'50 FPS');suspend44();assert.equal(mode,'pause')
 show('play');travel(3);const [ax,az]=centre(3)
 game.x=ax+8.8;game.z=az+5;const health=game.hp;wildTick(.04)
 assert(bushPig.o.visible);assert.equal(game.hp,health)
 console.log('PASS settings, synthetic FPS counter, background pause and peaceful wildlife')
 travel(23);layoutFleet();const q=corners40.find(q=>q.seller)
 game.x=q.x-.4;game.z=q.z+1.15;hero.root.visible=false
 for(const p of cityPeople)p.root.visible=false
 streetLife40(.02);assert.equal(neighbours(),q.p);act('more');footTraffic(.02);streetLife40(.02)
 assert.equal(mode,'quick');assert(q.p.root.visible&&neighbours()===q.p)
 console.log('PASS quick actions keep the vendor available')
 game=fresh();show('play');park();travel(0)
const freeOld=free;let probes=0;free=(x,z)=>{probes++;return freeOld(x,z)}
fieldKey='';findRoute(0);const full=probes;probes=0;people[3].wall.z+=.7;const path=findRoute(0);const part=probes
const expected=field.slice();fieldKey='';lastPath='';assert.deepEqual(findRoute(0),path);assert(expected.every((n,i)=>n===field[i]))
assert(part<full/4)
 for(let j=0;j<12;j++){
  people[3].wall.z+=Math.sin(j)*.83;people[5].wall.z+=Math.cos(j)*.42
  const r=findRoute(j%5),check=field.slice()
  fieldKey='';lastPath=''
  assert.deepEqual(findRoute(j%5),r);assert(check.every((v,i)=>v===field[i]))
 }
 game.reports=32;game.order41=0;game.tracking=false;waypoint=-1;assert(!guided44());waypoint=3;assert(guided44())
 await saveQueue
 console.log('PASS incremental navigation, full route equivalence and free exploration',full,part)
 game=fresh();waypoint=-1;slot=3;show('play');park()
 const keyPress=(code,repeat=false)=>events.keydown({code,repeat,preventDefault:noop})
 keyPress('Escape');assert.equal(mode,'pause');keyPress('Escape',true);assert.equal(mode,'pause');keyPress('Escape');assert.equal(mode,'play')
 keyPress('KeyM');assert.equal(mode,'map');keyPress('Escape');assert.equal(mode,'play')
 keyPress('KeyI');assert.equal(mode,'bag');keyPress('Escape');assert.equal(mode,'play')
 keyPress('KeyQ');assert.equal(mode,'quick');keyPress('KeyQ');assert.equal(mode,'play')
 keyPress('KeyF');assert.equal(mode,'garage');keyPress('KeyF');assert.equal(mode,'play')
 keyPress('KeyW');assert(keys.has('KeyW'));events.blur();assert.equal(keys.size,0)
 show('slots');records44[1].previous=fresh();act('prior1');keyPress('Escape');assert.equal(mode,'slots')
 console.log("PASS keyboard and pause")
 await saveQueue
}
eval(code+'\n;('+scenarios.toString()+')()').catch(e=>{console.error(e);process.exitCode=1})
