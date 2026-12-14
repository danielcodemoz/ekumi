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
try{const a=JSON.parse(localStorage.getItem('ekumi.levels')||'null');if(a&&a.length===3&&a.every(n=>n>=0&&n<=1))[musicVol,ambientVol,effectsVol]=a}catch{}
function setMix(){
 if(mode!=='play'||!sound||document.hidden)muteStreet()
 if(mode!=='play'||!sound||document.hidden)hushRide()
 if(!ctx)return
 if(voices)voices.gain.setTargetAtTime(0,ctx.currentTime,.32)
 const level=sound&&!document.hidden?1:0,now=ctx.currentTime
 for(let [out,vol] of [[score,musicVol*(mode==='title'||mode==='create'?.69:['amina','celina','shop','reminder','builderTalk','marketTalk','safina','guide'].includes(mode)?.22:.39)],[water,ambientVol*([3,4,7,8,9,10,14].includes(game.area)?.035:.30)],[effects,effectsVol]])out.gain.setTargetAtTime(level*vol,now,.09)
}
function initSound(){
 if(ctx){if(ctx.state==='suspended')ctx.resume().catch(()=>{});return}
 if(!sound)return
 try{
  ctx=new AudioContext();loadFootsteps()
  const gain=()=>{let g=ctx.createGain();g.gain.value=0;g.connect(ctx.destination);return g}
  score=gain();water=gain();effects=gain()
  const loop=(b,out)=>{let src=ctx.createBufferSource();src.buffer=b;src.loop=true;src.connect(out);src.start()}
  const sr=24000,len=sr*18,sea=ctx.createBuffer(2,len,sr)
  for(let side=0;side<2;side++){
   let a=sea.getChannelData(side),l=0,r=0
   for(let i=0;i<len;i++){
    let t=i/len*2*Math.PI,w=Math.pow(.5+.5*Math.sin(t*3+side*.4+.56*Math.sin(t*2)),3)
    let n=Math.random()*2-1;l+=.075*(n-l);r+=.008*(l-r)
    a[i]=((l-r)*(.059+.164*w)+r*.36+n*.01*w)*Math.min(1,i/6000,(len-i)/6000)
   }
  }
  loop(sea,water);setMix()
  setTimeout(()=>{const track=renderMusic(),buf=ctx.createBuffer(2,track.L.length,sr)
   buf.copyToChannel(track.L,0);buf.copyToChannel(track.R,1);loop(buf,score);setMix();setTimeout(makeCrowd,650)},180)
 }catch{ctx=null}
}
function noiseHit(dur,level,hz){
 if(!ctx||!effects||!sound)return
 const data=ctx.createBuffer(1,Math.floor(ctx.sampleRate*dur),ctx.sampleRate),p=data.getChannelData(0)
 for(let j=0;j<p.length;j++)p[j]=(Math.random()-.5)*2*Math.pow(1-j/p.length,3)*Math.min(1,j/72)
 let s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain()
 f.type='lowpass';f.frequency.value=hz;g.gain.value=level;s.buffer=data;s.connect(f).connect(g).connect(effects);s.start()
}
function tone(hz,duration,vol,delay=0,bend=1){
 if(!ctx||!effects||!sound)return
 let osc=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime+delay
 osc.frequency.setValueAtTime(hz,now);osc.frequency.exponentialRampToValueAtTime(hz*bend,now+duration)
 g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(vol,now+.006);g.gain.exponentialRampToValueAtTime(.0001,now+duration)
 osc.connect(g).connect(effects);osc.start(now);osc.stop(now+duration+.02)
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
function stepSound(x,z,landing=false){
 if(!ctx||!sound||!effects||mode!=='play'||riding)return
 const floor=surface(x,z),side=footSide
 const take=(previousTake[side]+1+Math.floor(Math.random()*2))%3
 previousTake[side]=take;footSide=1-side
 const src=ctx.createBufferSource(),gain=ctx.createGain()
 src.buffer=footClip(floor,take+side*3)
 src.playbackRate.value=(floor==='wood'?.79:floor==='stone'?.91:.95)+Math.random()*.048+.055*speedBlend
 gain.gain.value=(landing?.40:.21+.063*speedBlend)*(.93+Math.random()*.12)*(floor==='sand'?1.14:.92)
 if(ctx.createStereoPanner){
  const pan=ctx.createStereoPanner();pan.pan.value=side?.08:-.08
  src.connect(gain).connect(pan).connect(effects)
 }else src.connect(gain).connect(effects)
 src.start()
}
function hammer(){noiseHit(.145,.21,1800);tone(183,.2,.158,0,.65);tone(470,.135,.05,.042,.73)}
document.addEventListener('visibilitychange',setMix)
addEventListener('pointerdown',initSound)
addEventListener('keydown',initSound)


// Distant, nonverbal crowd bed. Short overlapping vowel formants, no speech recordings.
let voices,lastAmbience=0
function makeCrowd(){
 const rate=16000,len=rate*15,buf=ctx.createBuffer(2,len,rate)
 for(let j=0;j<9;j++){
  const tone=95+Math.random()*132,side=Math.random()*.68+.16
  let start=Math.random()
  while(start<14.6){
   const dur=.094+Math.random()*.23,base=tone*(.82+.32*Math.random())
   const f1=[350,520,690,420,600][Math.floor(Math.random()*5)],f2=900+Math.random()*830
   const slope=Math.random()*.26-.13
   for(let n=1;n<=13;n++){
    let f=base*n,a=.021*(.55/n+Math.exp(-(((f-f1)/115)**2))+.41*Math.exp(-(((f-f2)/210)**2)))/Math.sqrt(n)
    if(a<.0008)continue
    let l=buf.getChannelData(0),r=buf.getChannelData(1)
    for(let k=0;k<dur*rate;k++){
     const t=k/rate,u=t/dur,i=Math.floor(start*rate)+k
     const v=a*sin(2*pi*f*t*(1+slope*u))*sin(pi*u)
     l[i]+=v*side;r[i]+=v*(1-side)
    }
   }
   start+=dur+.01+(Math.random()<.24?Math.random()*1.24:0)
  }
 }
 const src=ctx.createBufferSource()
 voices=ctx.createGain();voices.gain.value=0;src.buffer=buf;src.loop=true
 src.connect(voices).connect(ctx.destination);src.start()
}
function marketSound(dt){
 if(!voices)return
 lastAmbience+=dt
 if(lastAmbience<.21)return
 lastAmbience=0
 let d=game.area===14?Math.hypot(game.x-5.4,game.z-90):town()?Math.hypot(game.x-centre(game.area)[0],game.z-centre(game.area)[1]):Math.min(Math.hypot(game.x-3,game.z-5),Math.hypot(game.x+57,game.z-23))
 if(town()){const [x,z]=districtCentre();d=Math.min(d,Math.hypot(game.x-x,game.z-z)*.64)}
 voices.gain.setTargetAtTime(sound&&!submerged&&!document.hidden&&mode==='play'?ambientVol*.66*clamp(1-d/13,0,1):0,ctx.currentTime,.4)
}
