// Run from the project root with playwright-core and Chrome. No audio device is used.
const { chromium } = require('playwright-core')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const assert = require('node:assert/strict')
const gameUrl = pathToFileURL(path.resolve('dist/jogar.html')).href

async function offlineMix(page, context) {
  await context.addInitScript(()=>{
   Object.defineProperty(window,'AudioContext',{value:class extends OfflineAudioContext{constructor(){super(2,24000*16,24000)}}})
   const W=window.Worker
   window.workerOK=false
   Object.defineProperty(window,'Worker',{value:class extends W{constructor(...args){super(...args);this.addEventListener('message',()=>window.workerOK=true)}}})
  })
  await page.goto(gameUrl)
  await page.waitForSelector('[data-act=new]')
  await page.evaluate(()=>{
    if(sound||ctx)throw Error('expected silent profile')
    localFallback=true;act('new');act('begin');act('play')
    travel(16);layoutFleet();show('play')
    sound=true;initSound()
    if(!(ctx instanceof OfflineAudioContext))throw Error('expected offline context')
  })
  await page.waitForFunction(()=>songs47.length===2&&!!recordedFeet&&streetLayers.length===2,null,{timeout:35000})
  const m=await page.evaluate(async()=>{
   if(!streetLayers.every(s=>s.loop&&s.buffer.getChannelData(0).some(v=>Math.abs(v)>.01))||
      streetLayers[0].buffer.duration===streetLayers[1].buffer.duration)throw Error('Invalid street recordings')
   const audio=ctx
   const results=[]
   const setup=[()=>{storm38.value=1;streetMix47();stepSound(game.x,game.z,true);hammer()},
   ()=>{openStreet(3);tuned47=1;setMix()},()=>{tuned47=2;setMix()},
   ()=>{audioFocusRC3(false)},()=>{audioFocusRC3(true);setMix()},
   ()=>{act('play');setMix();storm38.value=0;streetMix47();splashRC3(true)},
   ()=>{sound=false;setMix()},()=>{sound=true;setMix();chime(true)}]
   const stops=setup.slice(1).map((f,i)=>audio.suspend((i+1)*2).then(async()=>{f();results.push([i,!!playing47,sound,Math.round(audio.currentTime)]);await audio.resume()}))
   setup[0]()
   const buffer=await audio.startRendering()
   await Promise.all(stops)
   const channels=[buffer.getChannelData(0),buffer.getChannelData(1)]
   let windows=[],peak=0
   for(let part=0;part<8;part++){
    let energy=0,delta=0
    for(const v of channels)for(let n=part*48000+1000;n<(part+1)*48000-1000;n++){
     const a=v[n];if(!Number.isFinite(a))throw Error('nonfinite')
     energy+=a*a;peak=Math.max(peak,Math.abs(a));delta=Math.max(delta,Math.abs(a-v[n-1]))
    }
    windows.push([Number(Math.sqrt(energy/92000).toFixed(6)),Number(delta.toFixed(5))])
   }
   sound=false;setMix()
   return {results,windows,peak,workerOK}
  })
  console.log('Peak and RMS in two-second windows',m.peak,m.windows.map(w=>w[0]))
  assert(m.workerOK)
  assert(m.peak<1)
  for(let i=0;i<m.windows.length;i++){
   if([3,6].includes(i))assert.equal(m.windows[i][0],0)
   else assert(m.windows[i][0]>.0001)
  }
  console.log('PASS staggered crowd loops, offline mix, worker, radio, loss of focus, silence and resume')
}

async function touchControls(page, context) {
  const c=await context.newCDPSession(page)
  await c.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5})
  const send=(type,...touchPoints)=>c.send('Input.dispatchTouchEvent',{type,touchPoints})
  const touch=async (a)=>{
    const item=page.locator(a)
    await item.scrollIntoViewIfNeeded()
    const r=await item.boundingBox()
    await send('touchStart',{id:1,x:r.x+r.width/2,y:r.y+r.height/2})
    await send('touchEnd')
  }
  for(const [width,height] of [[360,800],[844,390],[390,844],[320,568]]){
   await page.setViewportSize({width,height})
   await page.goto(gameUrl)
   await page.waitForSelector('[data-act=new]')
   assert(await page.evaluate(()=>!sound&&!ctx))
   for(const a of (width===320?['continue']:['new','begin','play']))await touch('[data-act="'+a+'"]')
   await page.waitForSelector('#stick',{state:'visible'})
   const r=await page.locator('#stick').boundingBox()
   const a={x:r.x+r.width*.5,y:r.y+r.height*.5,id:1}
   const b={x:width*.54,y:height*.5,id:2}
   const yaw=await page.evaluate(()=>game.yaw)
   console.log(width,height)
   await send('touchStart',a)
   await send('touchMove',{...a,y:a.y-r.height*.41})
   await send('touchStart',{...a,y:a.y-r.height*.41},b)
   await send('touchMove',{...a,y:a.y-r.height*.41},{...b,x:b.x+66})
   // A software renderer can deliver the first movement after a slow frame.
   await page.waitForFunction(start=>stickId!=null && drag?.id!=null &&
     Math.abs(joyY)>=.3 && game.yaw!==start,yaw,{timeout:6000,polling:32})
   const state=await page.evaluate(()=>[stickId,drag?.id,joyY,game.yaw,valid(game)])
   await send('touchCancel')
   await page.waitForFunction(()=>stickId==null && !drag && joyX===0 && joyY===0,
     null,{timeout:6000,polling:32})
   const clear=await page.evaluate(()=>[stickId,drag?.id??null,joyX,joyY])
   console.log('controls',state,clear)
   assert(state[0]!=null && state[1]!=null && Math.abs(state[2])>=.3 && state[3]!==yaw && state[4], 'controls '+width)
   assert.deepEqual(clear,[null,null,0,0])
   await page.evaluate(async()=>{save();await saveQueue})
  }
  console.log('PASS simultaneous movement and camera, cancellation, resume')
}

async function main() {
  const browser = await chromium.launch({channel:'chrome', args:[
    '--mute-audio', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'
  ]})
  try {
    for (const test of [offlineMix, touchControls]) {
      const context = await browser.newContext({viewport:{width:640,height:360}})
      await context.addInitScript(() => {
        localStorage.setItem('ekumi.options', JSON.stringify({sound:false}))
        Object.defineProperty(window,'speechSynthesis',{value:undefined})
      })
      const page = await context.newPage()
      const errors = []
      page.on('pageerror', e=>errors.push(e.message))
      await test(page, context)
      assert.deepEqual(errors, [])
      await context.close()
    }
  } finally { await browser.close() }
}
main().catch(e=>{console.error(e);process.exitCode=1})
