// "Maré da Ilha" • original EKUMI score in D, 96 bpm.
// A 32-bar arrangement in two choruses. 16 pulses per bar, slightly laid back.
function renderMusic(){
 const sr=24000,beat=60/96,length=32*4*beat*sr,L=new Float32Array(length),R=new Float32Array(length),wave=Math.sin,pi2=2*Math.PI
 let rng=805
 const noise=()=>{rng=(rng*16807)%2147483647;return rng/1073741824-1}
 const cache=new Map()
 function sample(kind,m){
  const id=kind+':'+m
  if(cache.has(id))return cache.get(id)
  const freq=440*2**((m-69)/12),len={wood:1.18,bass:.72,string:1.42,bell:2.12,shaker:.104,bongo:.35,kick:.4,stick:.102}[kind]
  let a=new Float32Array(Math.ceil(len*sr)),prev=0,brown=0
  for(let j=0;j<a.length;j++){
   let t=j/sr,x=pi2*freq*t,q=noise(),brite=q-prev,att=1-Math.exp(-t*520),d=k=>Math.exp(-k*t),y=0
   prev=q;brown+=.31*(q-brown)
   if(kind==='wood')y=att*(wave(x+.09*d(90))*d(5.6)+.32*wave(3.91*x)*d(19)+.155*wave(8.14*x)*d(37)+.27*brown*d(210))
   if(kind==='string')y=(1-d(290))*((.69*wave(x+.03*wave(28*t))+.26*wave(1.0017*x))*d(4)+.4*wave(2.001*x)*d(7)+.24*wave(3.004*x)*d(10)+.13*wave(5*x)*d(18)+.36*brown*d(152))
   if(kind==='bell')y=(1-d(90))*(wave(x+.041*wave(26*t))*d(2.54)+.26*wave(2.007*x)*d(4)+.12*wave(4.13*x)*d(7))
   if(kind==='bass')y=(1-d(130))*(wave(x)*d(3.7)+.47*wave(2*x)*d(5.8)+.21*wave(3*x)*d(8)+.22*brown*d(60))
   if(kind==='bongo')y=att*(wave(x+1.5*(1-d(42)))+.28*wave(x*1.6)+brown*d(108))*d(18)
   if(kind==='shaker')y=brite*(1-d(330))*d(53)*(.79+.21*wave(532*t))
   if(kind==='stick')y=(wave(x)*.73+.54*wave(2.12*x)+.31*q)*d(74)
   if(kind==='kick')y=att*(wave(326*t+8*(1-d(38)))+.46*brown*d(144))*d(13)
   a[j]=y*Math.min(1,(a.length-j)/380)
  }
  cache.set(id,a);return a
 }
 function hit(bar,n,kind,m,vol,pan=.5){
  let a=sample(kind,m),offset=Math.floor((bar*beat*4+n*beat/4+(n%2?.012:0)+.005*noise())*sr)+length
  let g=vol*(1+.06*noise()),left=g*Math.sqrt(1-pan),right=g*Math.sqrt(pan)
  for(let j=0;j<a.length;j++){let k=(offset+j)%length;L[k]+=a[j]*left;R[k]+=a[j]*right}
 }
 const chords=[
 [38,57,61,64,66],[33,57,59,61,64],[35,54,57,62,66],[31,55,59,62,66],
 [38,54,57,62,64],[40,55,59,62,64],[31,55,59,62,66],[33,55,59,61,64],
 [35,54,57,62,66],[42,54,57,61,64],[31,55,59,62,66],[38,54,57,62,64],
 [40,55,59,62,66],[31,55,59,62,66],[33,52,57,61,64],[38,54,57,62,66]]
 // Interlocking replies between two registers, with rests for dialogue.
 const lead=[
 [[0,74],[3,78],[6,81],[10,78],[14,76]],[[2,73],[6,71],[10,69]],
 [[0,71],[4,74],[7,78],[10,76],[12,74]],[[3,71],[6,69],[9,67]],
 [[0,69],[3,74],[6,76],[8,78],[14,74]],[[2,71],[4,69],[7,67],[12,71]],
 [[0,67],[6,71],[10,74],[12,78]],[[2,76],[7,73],[11,69],[15,73]],
 [[0,74],[6,78],[9,81],[11,83]],[[4,81],[7,76],[10,73]],
 [[0,71],[3,74],[6,79],[10,78],[14,76]],[[2,74],[6,69]],
 [[1,67],[4,71],[8,74],[12,76]],[[3,79],[7,78],[10,74]],
 [[0,76],[3,73],[6,69],[9,71],[12,73]],[[0,74],[7,69],[10,66]]]
 for(let bar=0;bar<32;bar++){
  const k=bar%16,c=chords[k],second=bar>=16,quiet=(bar>=16&&bar<20)||bar===31
  for(let [t,idx] of [[0,1],[3,3],[6,2],[9,4],[12,3],[14,2]])hit(bar,t,'string',c[idx],t===0?.104:.079,.22)
  if(bar%4!==3)for(let j=0;j<3;j++)hit(bar,10+j*.14,'string',c[2+j],.039,.79)
  if(!quiet&&bar>1){
   hit(bar,0,'bass',c[0],.229,.5);hit(bar,6,'bass',c[0]+7,.138)
   hit(bar,10,'bass',c[0]+12,.14);if(k%2===1)hit(bar,14,'bass',chords[(k+1)%16][0]+7,.105)
   for(let n of [0,10])hit(bar,n,'kick',0,.17)
   for(let n of [3,6,12,15])if(n!==15||bar%2)hit(bar,n,'bongo',n===6?50:57,n===12?.098:.064,.69)
   for(let n of [4,12])hit(bar,n,'stick',82,.063,.36)
   if(k%4===3)for(let n of [13,14,15])hit(bar,n,'bongo',n===15?48:54,.076,.4)
  }else {hit(bar,0,'bass',c[0],.146)}
  if(bar>0&&!quiet)for(let n=0;n<16;n++)hit(bar,n,'shaker',0,[.032,.011,.054,.017][n%4],n%4===2?.67:.37)
  for(let [pos,n] of lead[k])if(!second||k<12||pos!==3){
   hit(bar,pos,second?'string':'wood',n,.152,.55)
   if(second&&pos%3===0)hit(bar,pos+.12,'bell',n+12,.043,.35)
  }
  if(bar%2&&bar<31)for(let [t,j] of [[9,3],[12,2],[14,1]])hit(bar,t,'wood',c[j]+(second?12:0),.078,.77)
 }
 for(let [sec,g] of [[.083,.106],[.147,.075],[beat*.75,.108],[beat*1.5,.044]]){
  const off=Math.round(sec*sr)
  for(let j=0;j<length;j++){let k=(j+off)%length;R[k]+=g*L[j];L[k]+=g*.88*R[j]}
 }
 for(let j=0;j<length;j++){L[j]=Math.tanh(L[j]*1.32);R[j]=Math.tanh(R[j]*1.32)}
 return {L,R,sr}
}
let ctx,score,water,effects,musicVol=.56,ambientVol=.66,effectsVol=.77,footTimer=0
try{const a=JSON.parse(localStorage.getItem('ekumi.levels')||'null');if(Array.isArray(a)&&a.length===3&&a.every(n=>Number.isFinite(n)&&n>=0&&n<=1))[musicVol,ambientVol,effectsVol]=a}catch{}
// Build the score and all long buffers off the animation thread when possible.
// Only float arrays cross the worker boundary. No external audio is fetched.
function renderLayers47(){
 const sr=24000,sea=[new Float32Array(sr*18),new Float32Array(sr*18)]
 const rain=[new Float32Array(sr*5),new Float32Array(sr*5)]
 let seed=473
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 for(let side=0;side<2;side++){
  const a=sea[side],len=a.length
  let low=0,deep=0
  for(let i=0;i<len;i++){
   const t=i/len*2*Math.PI,w=Math.pow(.5+.5*Math.sin(t*3+side*.4+.56*Math.sin(t*2)),3),n=rnd()*2-1
   low+=.075*(n-low);deep+=.008*(low-deep)
   a[i]=((low-deep)*(.059+.164*w)+deep*.36+n*.01*w)*Math.min(1,i/6000,(len-i)/6000)
  }
  const r=rain[side]
  let air=0,rumble=0,roof=0
  for(let i=0;i<r.length;i++){
   const n=rnd()*2-1
   air+=.37*(n-air);rumble+=.026*(air-rumble);roof+=.091*(air-roof)
   const swell=.97+.066*Math.sin(2*Math.PI*i/r.length*2+side*.48)
   r[i]=(.095*air+.082*rumble+.009*n+.057*roof)*swell
  }
  // Scattered drops on sheet metal.
  for(let j=0;j<146;j++){
   const start=Math.floor(rnd()*(r.length-1320)),pitch=.109+rnd()*.48,amp=.022+rnd()*.04
   for(let k=0;k<1280;k++)r[start+k]+=amp*Math.sin(k*pitch*(1+k*.0001))*Math.exp(-k/148)*Math.min(k/21,1)
  }
  // Overlap the tail into the start, avoiding a rhythmic dip every five seconds.
  for(let k=0;k<600;k++){
   const u=k/600
   r[k]=r[k]*Math.sqrt(u)+r[r.length-600+k]*Math.sqrt(1-u)
  }
  rain[side]=r.slice(0,-600)
 }
 return {sr,sea,rain}
}
function tune47(which){
 const sr=16000,beat=which===1?.5:.4,buf=new Float32Array(sr*beat*16)
 const pattern=which===1?[62,69,73,76,74,69,66,64,62,66,69,71,69,66,64,61]:[57,64,69,72,71,67,64,62,60,67,72,76,74,71,67,64]
 function strike(start,note,level,kind){
  const hz=440*2**((note-69)/12),off=Math.round(sr*start*beat)
  for(let i=0;i<sr*.7;i++){
   const t=i/sr,a=t*hz*2*Math.PI,ring=Math.sin(a)+.29*Math.sin(a*(kind?3.94:2.01))*Math.exp(-t*16)
   buf[(off+i)%buf.length]+=level*ring*Math.min(1,i/95)*Math.exp(-t*(kind?10:6))*Math.min(1,(sr*.7-i)/500)
  }
 }
 for(let i=0;i<16;i++){
  strike(i,pattern[i],.17,which===1)
  if(i%4!==3)strike(i+.55,pattern[(i+3)%16]+(which===1?12:0),.069,true)
  if(i%2===0)strike(i,pattern[i<8?0:8]-12,.13,false)
  strike(i+.5,38,.065,true)
 }
 return buf
}
function prepareAudio47(){
 const install=({sr,sea,rain,track,tunes})=>{
  const buffer=(rows,rate)=>{
   const b=ctx.createBuffer(rows.length,rows[0].length,rate)
   rows.forEach((v,j)=>b.copyToChannel(v,j));return b
  }
  const loop=(data,out)=>{const src=ctx.createBufferSource();src.buffer=data;src.loop=true;src.connect(out);src.start()}
  loop(buffer(sea,sr),water);loop(buffer(rain,sr),rainEQ47)
  loop(buffer([track.L,track.R],track.sr),score)
  songs47=tunes.map(v=>buffer([v],16000))
  setMix()
 }
 function render47(){
  return {...renderLayers47(),track:renderMusic(),tunes:[tune47(1),tune47(2)]}
 }
 let url,job,done=false
 const finish=()=>{job?.terminate();if(url)URL.revokeObjectURL(url)}
 const fallback=()=>{
  if(done)return
  done=true;finish()
  setTimeout(()=>{if(ctx)install(render47())},180)
 }
 if(typeof Worker!=='function')return fallback()
 try{
  const program=[renderLayers47,renderMusic,tune47,render47].map(f=>f.toString()).join('\n')+
   '\nconst a=render47();postMessage(a,[...a.sea,...a.rain,a.track.L,a.track.R,...a.tunes].map(v=>v.buffer))'
  url=URL.createObjectURL(new Blob([program],{type:'text/javascript'}))
  job=new Worker(url)
  job.onerror=fallback
  job.onmessage=e=>{if(done)return;done=true;finish();install(e.data)}
 }catch{fallback()}
}
let ambience47,rainGain47,rainEQ47,radio47,songs47=[],tuned47=0,playing47=null
function inRoom47(){
 return !!streetRoom&&['arcade','retail','exhibit','postcard','radio47','board47'].includes(mode)
}
let focusedRC3=true
function audible47(){return sound&&focusedRC3&&!document.hidden}
function audioFocusRC3(focus){
 focusedRC3=focus
 setMix()
}
function gain47(node,value,fade=.18){
 if(!node||node.mix47===value)return
 node.mix47=value;node.gain.setTargetAtTime(value,ctx.currentTime,fade)
}
function selectSong47(which){
 if(playing47&&playing47.id===which)return
 if(playing47){
  const old=playing47;playing47=null
  gain47(old.amp,0,.024);old.src.stop(ctx.currentTime+.14)
 }
 if(!which||!songs47[which-1])return
 const src=ctx.createBufferSource(),amp=ctx.createGain()
 amp.gain.value=0;src.buffer=songs47[which-1];src.loop=true
 src.connect(amp).connect(radio47)
 src.onended=()=>{src.disconnect();amp.disconnect()}
 src.start();gain47(amp,1,.055);playing47={src,amp,id:which}
}
function shore47(){
 const a=game.area
 if(mode==='sailing'||mode==='passage'||swimming())return .76
 if(a===0||a===1)return .16+.44*clamp((game.z-9)/14,0,1)
 if(a===2)return .09+.37*clamp((game.x-59)/10,0,1)
 if([5,6,16,17,18,19].includes(a))return .07+.56*clamp((88-game.z)/19,0,1)
 return [12,13,20,23].includes(a)?.076:0
}
function streetMix47(){
 if(!ctx||!ambience47)return
 const room=inRoom47(),street=mode==='play',outside=street||mode==='sailing'||mode==='passage'||mode==='ckDrive'
 const night=sky.material.uniforms.night.value,wet=storm38.value
 const enabled=audible47()
 const crowd=room?(shopId===12?.07:[3,4,5].includes(shopId)?.37:.14):street&&!submerged?crowdDistance47():0
 const tune=room&&shopId!==12&&enabled&&musicVol>0?tuned47:0
 selectSong47(tune)
 gain47(water,outside?shore47()*(submerged?.26:1):0,.34)
 gain47(voices,crowd*(1-.65*night)*(1-.35*wet),.38)
 // Soften consonants with distance and behind walls. Only automate at the mix tick.
 const clarity=room?1180:Math.round((1050+crowd*2950)*(1-wet*.16)/80)*80
 if(streetEQ&&streetEQ.cut!==clarity){
  streetEQ.cut=clarity
  streetEQ.frequency.setTargetAtTime(clarity,ctx.currentTime,.24)
 }
 gain47(rainGain47,(outside||room)&&!submerged?wet*(room?.29:.73):0,.22)
 const cutoff=room?1250:8800
 if(rainEQ47.cut47!==cutoff){rainEQ47.cut47=cutoff;rainEQ47.frequency.setTargetAtTime(cutoff,ctx.currentTime,.1)}
 gain47(radio47,tune?musicVol*(.36+.46*clamp(1-Math.hypot(shopX+3.7,shopZ-2.5)/7,0,1)):0,.1)
}
function crowdDistance47(){
 const g=game
 let d=g.area===14?Math.hypot(g.x-5.4,g.z-90):town()?Math.hypot(g.x-centre(g.area)[0],g.z-centre(g.area)[1]):Math.min(Math.hypot(g.x-3,g.z-5),Math.hypot(g.x+57,g.z-23))
 if(town()){const [x,z]=districtCentre();d=Math.min(d,Math.hypot(g.x-x,g.z-z)*.64)}
 for(const p of corners40)if(p.p.root.visible)d=Math.min(d,Math.hypot(g.x-p.x,g.z-p.z)+2.5)
 return .68*clamp(1-d/13,0,1)
}
function setMix(){
 const audible=audible47()
 if(mode!=='play'||!audible){muteStreet();hushRide()}
 if(!audible){stopVoice40();if(typeof stopArchive==='function')stopArchive()}
 if(!ctx)return
 if(!audible){
  // A hidden window must be silent immediately, including a radio fade in progress.
  for(const node of [score,effects,ambience47,radio47]){
   if(!node)continue
   node.gain.cancelScheduledValues?.(ctx.currentTime)
   node.gain.setValueAtTime(0,ctx.currentTime)
   node.mix47=0
  }
  selectSong47(0)
  return
 }
 const room=inRoom47(),music=mode==='title'||mode==='create'?.69:room?(shopId!==12&&tuned47?0:.14):mode==='pause'?.09:mode==='play'?.39:.21
 gain47(score,audible?musicVol*music:0,.1)
 gain47(effects,audible?effectsVol:0,.05)
 gain47(ambience47,audible?ambientVol:0,.08)
 streetMix47()
}
function initSound(){
 if(ctx){if(audible47()&&ctx.state==='suspended')ctx.resume().catch(()=>{});return}
 if(!audible47())return
 try{
  ctx=new AudioContext();loadFootsteps()
  const gain=(parent=ctx.destination)=>{const g=ctx.createGain();g.gain.value=0;g.connect(parent);return g}
  score=gain();effects=gain();ambience47=gain();radio47=gain()
  voices=gain(ambience47);water=gain(ambience47);rainGain47=gain(ambience47)
  rainEQ47=ctx.createBiquadFilter();rainEQ47.type='lowpass';rainEQ47.connect(rainGain47)
  streetEQ=ctx.createBiquadFilter();streetEQ.type='lowpass';streetEQ.Q.value=.48
  streetEQ.connect(voices)
  setMix();prepareAudio47();loadStreetVoices()
 }catch{ctx?.close?.();ctx=null}
}
function noiseHit(dur,level,hz){
 if(!ctx||!effects||!audible47())return
 const data=ctx.createBuffer(1,Math.floor(ctx.sampleRate*dur),ctx.sampleRate),p=data.getChannelData(0)
 for(let j=0;j<p.length;j++)p[j]=(Math.random()-.5)*2*Math.pow(1-j/p.length,3)*Math.min(1,j/72)
 let s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain()
 f.type='lowpass';f.frequency.value=hz;g.gain.value=level;s.buffer=data;s.connect(f).connect(g).connect(effects);s.start()
}
function tone(hz,duration,vol,delay=0,bend=1,out=effects){
 if(!ctx||!effects||!audible47())return
 let osc=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime+delay
 osc.frequency.setValueAtTime(hz,now);osc.frequency.exponentialRampToValueAtTime(hz*bend,now+duration)
 g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(vol,now+.006);g.gain.exponentialRampToValueAtTime(.0001,now+duration)
 osc.connect(g).connect(out);osc.start(now);osc.stop(now+duration+.02)
}
function chime(success=false){
 initSound()
 if(success)[293.66,440,587.33,739.99].forEach((h,i)=>tone(h,.57,.112,.086*i))
 else {noiseHit(.044,.065,2400);tone(385,.069,.068,0,.6)}
}
// Build short, reusable heel/toe contacts with surface-specific transients.
const footBank=new Map()
function softStep(floor,take){
 const key=floor+take
 if(footBank.has(key))return footBank.get(key)
 const timber=floor==='wood',grit=floor==='sand'
 const sr=24000,clip=ctx.createBuffer(1,sr*.34,sr),data=clip.getChannelData(0)
 const random=()=>Math.random()*2-1
 let low=0,mid=0,bass=0,grain=0,vel=0
 const shift=1+random()*.085,heel=timber?116:grit?82:146,toe=.061+random()*.015
 for(let i=0;i<data.length;i++){
  const t=i/sr,n=random()
  mid+=.48*(n-mid);low+=.12*(mid-low);bass+=.055*(low-bass)
  const u=Math.max(0,t-toe),hit=(1-Math.exp(-840*t))*Math.exp(-(grit?34:55)*t)
  const pad=(1-Math.exp(-200*u))*Math.exp(-(grit?20:38)*u)
  const f=2*pi*heel*shift*(t+.0022*(1-Math.exp(-72*t)))
  const tap=(timber?.36*sin(f)+.185*sin(2.41*f)+.13*sin(f*4.37):.18*sin(f))*(hit+pad*.36)
  if(Math.random()<(grit?.083:.012))vel+=random()
  vel=vel*.64-grain*.34;grain+=vel
  const rub=(grit?.62:.21)*grain*(t/.065)*Math.exp(-17*t)
  const body=(bass*2.35+(low-bass)*1.55)*(hit+pad*.82)
  const scuff=(mid-low)*(grit?.38:timber?.19:.49)*(hit+.62*pad)
  data[i]=Math.tanh(body+scuff+tap+rub)*.66*Math.min(1,(data.length-i)/550)
 }
 footBank.set(key,clip);return clip
}
// Field recordings alternate left and right. Each half-second slot is an isolated footfall.
let recordedFeet=null
async function loadFootsteps(){
 if(!window.ekumiSteps||!ctx)return
 try{
  const bytes=Uint8Array.from(atob(window.ekumiSteps),c=>c.charCodeAt(0))
  const samples=await ctx.decodeAudioData(bytes.buffer)
  if(samples.duration>=5.96){recordedFeet=samples;footBank.clear()}
 }catch{} // Audio can be unavailable on first gesture. Keep the quiet procedural fallback.
}
function footClip(floor,take){
 if(!recordedFeet)return softStep(floor,take)
 const key=floor+take
 if(footBank.has(key))return footBank.get(key)
 const wood=floor==='wood',sand=floor==='sand',sr=recordedFeet.sampleRate
 const half=Math.round(sr*.5),slot=(sand?0:6)+take%6
 const src=recordedFeet.getChannelData(0),offset=slot*half
 const clip=ctx.createBuffer(1,Math.floor(sr*.455),sr),y=clip.getChannelData(0)
 let low=0,body=0
 const k=1-Math.exp(-2*pi*(wood?1350:sand?3900:2950)/sr),lag=Math.round(.011*sr)
 for(let i=0;i<y.length;i++){
  low+=k*((src[offset+i]||0)-low)
  body+=(1-Math.exp(-2*pi*330/sr))*(low-body)
  const echo=wood&&i>=lag?y[i-lag]*.26:0
  y[i]=(low*(wood?.66:.81)+body*(wood?1.14:.41)+echo)*Math.min(1,i/(sr*.005),(y.length-1-i)/(sr*.045))
 }
 footBank.set(key,clip);return clip
}
const previousTake=[-1,-1]
let footSide=0
function stepSound(x,z,landing=false,inside=false){
 if(!ctx||!audible47()||!effects||!effectsVol||(inside?mode!=='arcade':mode!=='play')||riding)return
 const floor=inside?(shopId===12?'stone':'wood'):surface(x,z),side=footSide
 const take=(previousTake[side]+1+Math.floor(Math.random()*2))%3
 previousTake[side]=take;footSide=1-side
 const src=ctx.createBufferSource(),gain=ctx.createGain()
 src.buffer=footClip(floor,take+side*3)
 src.playbackRate.value=(floor==='wood'?.79:floor==='stone'?.91:.95)+Math.random()*.048+.055*speedBlend
 gain.gain.value=(inside?.15:landing?.40:.21+.063*speedBlend)*(.93+Math.random()*.12)*(floor==='sand'?1.14:.92)
 if(ctx.createStereoPanner){
  const pan=ctx.createStereoPanner();pan.pan.value=side?.08:-.08
  src.connect(gain).connect(pan).connect(effects)
 }else src.connect(gain).connect(effects)
 src.start()
}
// Short mono effects are cached per variant. No per-frame synthesis or network calls.
const contactBankRC3=new Map()
function contactClipRC3(kind,take){
 const key=kind+take
 if(contactBankRC3.has(key))return contactBankRC3.get(key)
 const sr=24000,hit=kind==='hammer',enter=kind==='in'
 const b=ctx.createBuffer(1,Math.floor(sr*(hit?.39:enter?.74:.53)),sr),y=b.getChannelData(0)
 let seed=1031+take*417+(hit?1:enter?2:3)
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const pitch=1+(take-1)*.038
 if(hit){
  // A hard contact followed by the body of the wood, the head and a light rebound.
  const modes=[[142,.104,26],[303,.076,35],[513,.068,43],[913,.039,37],[2371,.035,15],[3427,.017,19]]
  for(const [hz,amp,damping] of modes){
   const step=2*Math.PI*hz*pitch/sr
   for(let i=0;i<y.length;i++)y[i]+=amp*Math.sin(i*step)*Math.exp(-damping*i/sr)
  }
  let wood=0
  for(let i=0;i<2200;i++){
   const n=rnd()*2-1
   wood+=.39*(n-wood)
   const strike=.31*wood*Math.exp(-i/269)+.112*(n-wood)*Math.exp(-i/78)
   y[i]+=strike;y[i+661]+=.105*strike;y[i+1267]+=.13*strike
  }
 }else{
  // The water is displaced first. Smaller impacts and bubbles follow at different depths.
  let body=0,mid=0,foam=0
  for(let i=0;i<y.length;i++){
   const t=i/sr,n=rnd()*2-1
   mid+=.45*(n-mid);body+=.106*(mid-body);foam+=.034*(body-foam)
   const swell=(1-Math.exp(-114*t))*Math.exp(-(enter?8:12)*t)
   const spray=Math.max(0,t-.07)
   y[i]=(.68*body+.31*foam)*swell+.19*(mid-body)*spray*20*Math.exp(-10*spray)
  }
  for(let j=0;j<(enter?43:26);j++){
   const delay=rnd()**2*(enter?.58:.39),k=Math.floor(delay*sr)
   const hz=(165+rnd()**2*1730)*pitch*(enter?1:1.32),amp=(.016+.046*rnd())*(1-delay)
   const decay=38+hz*.043
   for(let i=0;i<Math.min(2800,y.length-k);i++){
    const t=i/sr
    y[i+k]+=amp*(1-Math.exp(-1250*t))*Math.exp(-t*decay)*Math.sin(2*Math.PI*hz*t*(1+t*4.7))
   }
  }
 }
 for(let i=0;i<y.length;i++)y[i]*=(hit?1:.72)*Math.min(1,i/15,(y.length-1-i)/480)
 contactBankRC3.set(key,b)
 return b
}
let contactTakeRC3=0
function contactRC3(kind){
 if(!ctx||!effects||!audible47()||!effectsVol)return
 const s=ctx.createBufferSource()
 s.buffer=contactClipRC3(kind,contactTakeRC3++%3)
 s.playbackRate.value=.977+.046*Math.random()
 s.connect(effects);s.onended=()=>s.disconnect();s.start()
}
function hammer(){contactRC3('hammer')}
function splashRC3(enter){contactRC3(enter?'in':'out')}
document.addEventListener('visibilitychange',setMix)
addEventListener('blur',()=>audioFocusRC3(false))
addEventListener('focus',()=>audioFocusRC3(true))
addEventListener('pointerdown',initSound)
addEventListener('keydown',initSound)


// Two groups from different parts of a CC0 outdoor market recording (see steps.js).
// Decode once. Keep both clocks running quietly while out of range to avoid restarts.
let voices,lastAmbience=0,streetEQ=null,streetLayers=[]
function conversationLoop(pcm,rate,start,duration){
 const from=Math.round(start*rate),len=Math.round(duration*rate),fade=Math.round(.65*rate)
 const data=ctx.createBuffer(1,len,rate),out=data.getChannelData(0)
 out.set(pcm.subarray(from+fade,from+len+fade))
 // Finish the tail under the first 650 ms. Equal power preserves diffuse chatter.
 for(let i=0;i<fade;i++){
  const t=i/(fade-1)*Math.PI*.5
  out[len-fade+i]=out[len-fade+i]*Math.cos(t)+pcm[from+i]*Math.sin(t)
 }
 return data
}
async function loadStreetVoices(){
 if(!window.ekumiStreet||!ctx)return
 const owner=ctx
 try{
  const decoder=typeof OfflineAudioContext==='function'?new OfflineAudioContext(1,1,16000):owner
  const bytes=Uint8Array.from(atob(window.ekumiStreet),ch=>ch.charCodeAt(0))
  const sample=await decoder.decodeAudioData(bytes.buffer)
  if(owner!==ctx||sample.duration<32.85||!Number.isFinite(sample.duration))return
  const data=sample.getChannelData(0),rate=sample.sampleRate
  const bank=[conversationLoop(data,rate,.16,13.7),conversationLoop(data,rate,14.7,17.3)]
  const sources=[]
  for(let i=0;i<2;i++){
   const src=ctx.createBufferSource(),level=ctx.createGain()
   src.buffer=bank[i];src.loop=true
   const pan=ctx.createStereoPanner?.()
   if(pan){
    pan.pan.value=i?.31:-.32
    src.connect(pan).connect(level)
   }else src.connect(level)
   level.connect(streetEQ)
   level.gain.value=0
   const at=ctx.currentTime
   level.gain.setTargetAtTime(i?.59:.76,at,.2)
   src.start(at,Math.random()*bank[i].duration)
   sources.push(src)
  }
  streetLayers=sources
 }catch{} // Other effects remain available if the browser cannot decode MP3.
}
function streetCue47(){
 if(!ctx||!ambience47||!audible47()||!ambientVol||mode!=='play'||submerged||storm38.value>.7)return
 const a=game.area,night=sky.material.uniforms.night.value>.53
 const call=(freq,sec,amp,delay,bend)=>tone(freq,sec,amp,delay,bend,ambience47)
 if(night){
  for(let i=0;i<4;i++)call(2930+i*43,.073,.008,i*.126,1.04)
 }else if([8,15,4,23].includes(a)){
  call(289,.92,.018,0,.975);call(361,.85,.012,.04,.97)
 }else if([0,2,5,6,16,17,18,19].includes(a)){
  call(1050,.37,.013,.02,.62);call(960,.27,.008,.43,.73)
 }else{
  const n=1130+350*Math.random()
  for(let i=0;i<3;i++)call(n+i*112,.14,.01,.15*i,1.29)
 }
}
function marketSound(dt){
 if(!ctx)return
 lastAmbience+=dt
 if(lastAmbience<.2)return
 lastAmbience=0;streetMix47()
}
