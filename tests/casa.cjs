const assert=require('node:assert/strict'),fs=require('fs'),path=require('path')
const THREE=require('../dist/three.min.js')
const noop=()=>{}
const canvas=new Proxy({measureText:x=>({width:x.length*11})},{get:(o,k)=>o[k]||noop})
const element=()=>({getContext:()=>canvas,classList:{remove:noop,toggle:noop},style:{},dataset:{},addEventListener:noop})
const elements={ui:element(),importer:element(),note:element()}
const document={createElement:element,body:{prepend:noop},getElementById:id=>elements[id],documentElement:{},querySelector:()=>null,addEventListener:noop}
const requestAnimationFrame=noop,events={},window={},innerWidth=1140,innerHeight=680,matchMedia=()=>({matches:true}),addEventListener=(k,f)=>events[k]=f,location={protocol:'file:'},localStorage={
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
async function scenarios(){
 sound=false;localFallback=true;act('new');act('begin');act('play')
 const old=structuredClone(game)
 delete old.flats75;delete old.friends75
 const copy=parse44(JSON.stringify(old));assert.deepEqual(copy.flats75,keys75());assert.equal(copy.friends75,0)
 const step=(...s)=>s.forEach(k=>act('flat-'+k))
 travel(23);layoutFleet();show('play');streetCycle(.016);footTraffic(.016)
 const p=cityPeople.find(q=>q.root.visible&&q.day&&!q.corner40)
 game.x=p.root.position.x;game.z=p.root.position.z;speaker=p;show('streetChat');act('rua-hello48')
 const id=streetNames18.indexOf(p.day.name)
 assert(game.friends75&(1<<id))
 const home=game.flats75[0],beira=game.flats75[1],position=[game.x,game.z,game.area]
 act('shop-open');step('view0','walk','life','yes')
 assert.equal(streetRoom.page,'home');assert.equal(game.coins,500);assert.equal(shopId,17);assert(!managing65())
 step('rent','back','yes');assert(!access75(home));step('rent','yes','yes','rent','yes')
 assert.equal(game.coins,455);assert.equal(home.leases,1)
 step('walk');arcadeKey({code:'KeyW',preventDefault:noop})
 for(let j=0;j<32;j++)arcadeFrame(.05)
 keys.clear();assert(shopZ<4.2&&shopZ>.72)
 step('back','edit','down','down','apply')
 assert.equal(streetRoom.page,'edit');assert.deepEqual(home.plan,layout75())
 step('back','edit','next','right','down','rotate','tone2');arcadeFrame(.016)
 assert(streetRoom.marker.visible)
 step('apply');assert.equal(home.theme,2);assert.equal(home.plan[1][2],1)
 step('life','stock','stock','fan','lit');assert.equal(home.stock,2);assert(!home.fan&&!home.light)
 const meals=game.meals
 if(meals<20){step('take');assert.equal(game.meals,meals+1);step('put');assert.equal(game.meals,meals)}
 game.food=40;step('cook');assert.equal(game.food,100);step('sleep');assert.equal(game.food,92);assert.equal(game.dayMinute,360)
 step('back','social','call24');assert.equal(home.guest,-1)
 step('call'+id,'share','share');assert(home.shared&&home.guest===id&&home.stock===0)
 arcadeFrame(.016);assert.equal(streetRoom.visitor.id70,id)
 step('back','view1','buy','yes','social','call'+id)
 assert.equal(beira.guest,-1);assert.equal(game.coins,155)
 step('back','view0','buy','yes');assert(!home.owned&&game.coins===155)
 step('back','leave');assert.deepEqual([game.x,game.z,game.area],position)
 assert(valid(game));await saveQueue
 const saved=parse44(memory.get('ekumi.'+slot));assert.deepEqual(saved.flats75,game.flats75)
 game.seconds=home.until
 assert(!access75(home)&&access75(beira));act('shop-open');step('view0','edit')
 assert.equal(streetRoom.page,'home');assert.equal(home.guest,-1);assert(!home.shared)
 step('rent','yes');assert(access75(home));assert.equal(home.theme,2);assert.equal(home.leases,2)
 step('leave');assert(valid(game))
 for(const patch of [{theme:5},{stock:7},{until:game.seconds+620},{leases:-1},{guest:24},{owned:true},{plan:[]},{fan:1}]){
  const bad=structuredClone(game);Object.assign(bad.flats75[0],patch);assert(!valid(bad))
 }
 const overlap=structuredClone(game)
 overlap.flats75[0].plan[0]=overlap.flats75[0].plan[1].slice();assert(!valid(overlap))
 quality=2;renderBudget=1;slowWindows=fastWindows=budgetTime=frameCount=0
 for(let j=0;j<110;j++)paceLight(52)
 assert.equal(renderBudget,.68)
 for(let j=0;j<3500;j++)paceLight(15)
 assert.equal(renderBudget,1)
 console.log('PASS old slot, visits, two homes, purchase, renewal, expiry, balance, furniture, walking, meals, save/load, invalid data, Maputo overload and recovery')
}
eval(code+'\n;('+scenarios.toString()+')()').catch(e=>{console.error(e.stack);process.exitCode=1})
