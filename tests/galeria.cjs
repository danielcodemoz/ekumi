const assert=require('node:assert/strict'),fs=require('fs'),path=require('path')
const THREE=require('../dist/three.min.js')
const noop=()=>{}
const canvas=new Proxy({measureText:x=>({width:x.length*11})},{get:(o,k)=>o[k]||noop})
const element=()=>({getContext:()=>canvas,classList:{remove:noop,toggle:noop},style:{},dataset:{},addEventListener:noop})
const elements={ui:element(),importer:element(),note:element()}
elements.status49={id:'status49'}
const cities=['mercado','cais','capulana','baia','farol','sumos','costura','estaleiro','lota','baixa','praca','macuti','beira','maputo','nampula','pemba']
for(const id of cities)elements[id]={img:{},span:{},querySelector(k){return this[k]}}
const document={createElement:element,body:{prepend:noop},getElementById:id=>elements[id],documentElement:{},querySelector:()=>null,addEventListener:noop}
const memory=new Map()
const window={},innerWidth=1140,innerHeight=680,matchMedia=()=>({matches:true}),addEventListener=noop,location={protocol:'https:',pathname:'/fotos.html',hash:'#maputo'},localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)}
THREE.WebGLRenderer=class{constructor(){this.shadowMap={};this.domElement=element();this.domElement.toDataURL=()=>'data:image/png;base64,dGVzdA==';this.render=this.setPixelRatio=this.setSize=noop}}
const code=fs.readFileSync(path.join(__dirname,'../dist/game.js'),'utf8').split("load().then(")[0]
const setInterval=(fn,ms,...args)=>globalThis.setInterval(fn,ms,...args).unref()
const scheduled=[]
const setTimeout=(f,ms)=>{if(ms===90)scheduled.push(f);return 0}
const scenarios=async()=>{
 assert(album49);await load();assert(!db)
 const later=scheduled

 const paint=[]
 const oldRender=renderer.render
 renderer.render=()=>{paint.push(mode==='arcade'?shopId:region());assert.equal(camera.aspect,16/9)}
 try{

  gallery49()
  while(later.length)later.shift()()
 }finally{renderer.render=oldRender}
 for(const id of cities){
  assert(elements[id].href.startsWith('data:image/png'))
  assert.equal(elements[id].img.src,elements[id].href)
 }
 assert.equal(mode,'boot');assert.equal(elements.status49.textContent,'16 imagens · 1920 × 1080')
 assert.deepEqual(paint.slice(-16),['Maputo','Nampula','Pemba',19,20,21,17,18,15,16,13,14,'Maputo','Maputo','Beira','Beira'])
 await saveQueue
 assert.equal(memory.size,0)
 console.log('PASS sixteen gallery views, selected city first, PNG links and unchanged save storage')
}
eval(code+'\n;('+scenarios.toString()+')()').catch(e=>{console.error(e.stack);process.exitCode=1})