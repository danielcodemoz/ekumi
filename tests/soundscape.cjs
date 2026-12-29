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
// Offline Web Audio graph. The same worker program is executed in an isolated function.
const param47=()=>({value:0,setValueAtTime(v){this.value=v},setTargetAtTime(v){this.value=v},exponentialRampToValueAtTime(v){this.value=v},linearRampToValueAtTime(v){this.value=v}})
const node47=()=>({connect(o){this.output=o;return o},disconnect(){this.output=null},gain:param47(),frequency:param47(),Q:param47(),playbackRate:param47(),pan:param47(),start(){this.active=true},stop(){this.active=false;this.onended?.()}})
class AudioContext{
 constructor(){this.sampleRate=24000;this.destination=node47();this.currentTime=1}
 createGain(){return node47()}createBufferSource(){return node47()}createBiquadFilter(){return node47()}createOscillator(){return node47()}
 createBuffer(n,len,sampleRate){
  const a=Array.from({length:n},()=>new Float32Array(len))
  return {sampleRate,duration:len/sampleRate,getChannelData:j=>a[j],copyToChannel:(v,j)=>a[j].set(v)}
 }
}
let workerSource='',workerJobs=0
const URL={createObjectURL:b=>b.code,revokeObjectURL:noop}
class Blob{constructor(rows){this.code=rows.join('')}}
class Worker{
 constructor(s){workerSource=s}
 set onmessage(fn){
  new Function('postMessage',workerSource)((data,arrays)=>{
   assert.equal(arrays.length,8);assert.equal(new Set(arrays).size,8)
   for(const buffer of arrays){
    let peak=0,total=0
    for(const a of new Float32Array(buffer)){peak=Math.max(peak,Math.abs(a));total+=a*a}
    assert(peak<1&&peak>0&&total>0)
   }
   workerJobs++;fn({data})
  })
 }
 terminate(){}
}
const scenarios=async()=>{
 sound=false;localFallback=true;act('new');act('begin');act('play')
 await saveQueue
 sound=true;initSound()
 assert(ctx&&ambience47&&rainGain47);assert.equal(workerJobs,1)
 assert.equal(songs47.length,2);assert.notDeepEqual(Array.from(songs47[0].getChannelData(0).slice(0,500)),Array.from(songs47[1].getChannelData(0).slice(0,500)))
 console.log('PASS worker, eight finite worker channels, two original tunes')
 // Check the actual sound functions against offline Web Audio and TTS doubles.
 for(const kind of ['hammer','in','out']){
  for(let take=0;take<3;take++){
   const clip=contactClipRC3(kind,take),y=clip.getChannelData(0)
   assert.equal(contactClipRC3(kind,take),clip)
   assert(y[0]===0);assert(Math.abs(y.at(-1))<1e-5)
   let peak=0,energy=0
   for(const value of y){assert(Number.isFinite(value));peak=Math.max(peak,Math.abs(value));energy+=value**2}
   assert(peak<.7&&energy>0)
  }
 }
 hammer();splashRC3(true);splashRC3(false)
 assert.equal(contactBankRC3.size,9)
 const savedMode=mode,savedGame=game,originalNearest=nearest,oldVolume=effectsVol
 const spoken=[]
 window.speechSynthesis={getVoices:()=>[{lang:'pt-PT',localService:true}],speak:item=>spoken.push(item),cancel:noop}
 window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}}
 mode='mpArchive';game={...savedGame,reports:22,reel:1};nearest=()=>2
 effectsVol=0;archiveAction('listen');assert.equal(spoken.length,0)
 effectsVol=.24;archiveAction('listen');archiveAction('listen')
 assert.equal(spoken.length,2);assert.equal(spoken[1].volume,.24)
 spoken[0].onend();assert.equal(archiveReading,spoken[1])
 audioFocusRC3(false)
 for(const node of [score,ambience47,radio47,effects])assert.equal(node.gain.value,0)
 assert(!archiveReading)
 archiveAction('listen');assert.equal(spoken.length,2)
 const serial=contactTakeRC3
 hammer();splashRC3(true);assert.equal(contactTakeRC3,serial)
 mode=savedMode;game=savedGame;nearest=originalNearest;effectsVol=oldVolume
 delete window.speechSynthesis;delete window.SpeechSynthesisUtterance
 audioFocusRC3(true);assert.equal(effects.gain.value,effectsVol)
 console.log('PASS RC3 contact buffers, narration volume, delayed callbacks, focus and mute')
 travel(0);setMix();assert(water.gain.value>0)
 travel(4);setMix();assert.equal(water.gain.value,0)
 passingSound({x:game.x+3,z:game.z,speed:2},3)
 assert.equal(roadAudio.bus.output,ambience47)
 assert.equal(streetEQ.output,voices);assert.equal(streetEQ.type,'lowpass')
 const rate=16000,pcm=Float32Array.from({length:rate*2},(_,i)=>Math.sin(i*.01)*.1)
 const loop=conversationLoop(pcm,rate,0,1).getChannelData(0)
 assert.equal(loop.length,rate)
 assert.equal(loop[0],pcm[10400])
 assert.equal(loop.at(-1),pcm[10399])
 assert(loop.every(Number.isFinite))
 assert.equal(voices.output,ambience47);assert.equal(roadAudio.bus.gain.value>0,true)
 ambientVol=0;setMix();assert.equal(ambience47.gain.value,0);assert(effects.gain.value>0)
 ambientVol=.66;setMix()
 storm38.value=1;streetMix47();const rain=rainGain47.gain.value
 assert(rain>.5);openStreet(2);assert.equal(water.gain.value,0);assert(rainGain47.gain.value>0&&rainGain47.gain.value<rain);assert.equal(rainEQ47.frequency.value,1250);assert.equal(streetEQ.frequency.value,1180)
 assert.equal(roadAudio.bus.gain.value,0)
 console.log('PASS independent volume controls, rain behind windows, coastal and inland sound, mono fallback')
 const press=code=>events.keydown({code,preventDefault:noop,repeat:false})
 const reach=(actName,next)=>{
  act(actName)
  for(let j=0;j<180&&mode==='arcade';j++)arcadeFrame(1/60)
  assert.equal(mode,next,actName+' / '+mode)
 }
 const initial=JSON.stringify(game)
 for(let j=0;j<12;j++){
  en=!!(j%2);openStreet(j)
  assert(ui.innerHTML.includes('id="stick"'));assert(ui.innerHTML.includes('shop-spot0'))
  const x=shopX,z=shopZ
  keys.add('KeyW');keys.add('KeyD');arcadeFrame(.05);keys.clear()
  assert(Math.abs(Math.hypot(shopX-x,shopZ-z)-.18)<1e-6)
  act('shop-spot2');arcadeFrame(.016);press('KeyE');assert.equal(streetRoom.seek,-1)
  reach('shop-spot0','radio47');act('shop-song1')
  assert(streetRoom.still47);frame(500+j*100);assert(!streetRoom.still47);assert.equal(playing47.id,1);assert.equal(score.gain.value,0);assert(radio47.gain.value>0)
  const first=playing47.src;act('shop-song2');assert.equal(playing47.id,2);assert(!first.active)
  document.hidden=true;setMix();assert(!playing47);assert.equal(effects.gain.value,0);assert.equal(radio47.gain.value,0)
  document.hidden=false;setMix();assert.equal(playing47.id,2)
  musicVol=0;setMix();assert(!playing47);musicVol=.56;setMix()
  press('Escape');assert.equal(mode,'arcade')
  press('KeyE');assert.equal(mode,'radio47');press('Escape')
  reach('shop-spot1','retail');press('Escape');assert.equal(mode,'arcade')
  reach('shop-spot2','board47');assert(ui.innerHTML.includes(hallName()))
  act('shop-guide');assert.equal(mode,'play');assert.equal(waypoint,hallIndex());assert(!playing47);assert.equal(tuned47,0)
  assert.equal(JSON.stringify(game),initial)
 }
 assert.equal(workerJobs,1)
 openStreet(3);act('shop-spot0');arcadeFrame(.05);events.blur();assert.equal(streetRoom.seek,-1)
 act('play');sound=false;setMix();assert.equal(ambience47.gain.value,0);assert.equal(score.gain.value,0)
 sound=true;setMix()
 console.log('PASS all twelve stores, cancel, interact, exit, silence and unchanged outdoor state')
 for(let i=0;i<24;i++){
  travel(i);openStreet(i%12);reach('shop-spot2','board47')
  act('shop-guide');assert.equal(waypoint,hallIndex());assert(locations()[waypoint])
  openStreet(12);assert(ui.innerHTML.includes('id="stick"'))
  const z=shopZ;joyY=1;hallFrame(.04);joyY=0
  assert(shopZ<z);act('play')
 }
 await saveQueue;assert(!errorSave)
 console.log('PASS local guides and touch movement at 24 venues')
}
eval(code+'\n;('+scenarios.toString()+')()').catch(e=>{console.error(e);process.exitCode=1})
