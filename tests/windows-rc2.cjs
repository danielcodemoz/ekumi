const path=require('node:path'), fs=require('node:fs'), assert=require('node:assert/strict'), http=require('node:http'), {pathToFileURL}=require('node:url')

const errors=[]
function monitor(p){
 p.setDefaultTimeout(25000)
 p.on('pageerror',e=>errors.push(e.message))
 p.on('dialog',d=>d.dismiss())
}
const click=(p,a)=>p.locator('[data-act="'+a+'"]').click()
const version=async(p,v)=>{await p.locator('[data-act=new]').waitFor();assert((await p.locator('body').innerText()).includes('v'+v));console.log('version',v)}
async function snapshot(p){
 return p.evaluate(async()=>{await saveQueue;return {area:game.area,mission:mission()[0],coins:game.coins,kit:game.kit,parts:game.parts,wood:game.wood,clay:game.clay,model:game.model,wardrobe:game.wardrobe,first:game.first,ok:valid(game),slot}})
}
async function create(p){
 await click(p,'lang');assert(await p.evaluate(()=>en))
 await click(p,'new');await click(p,'model1');await click(p,'begin');await click(p,'play')
 await p.keyboard.press('v');await p.keyboard.press('Escape');await click(p,'save')
 const data=await snapshot(p)
 assert(data.ok&&data.first&&data.model===1)
 await click(p,'leave');await p.evaluate(()=>saveQueue)
 console.log('saved',JSON.stringify(data));return data
}
const loadGame=async(p,data)=>{await click(p,'continue');await p.waitForFunction(()=>mode==='play');assert.deepEqual(await snapshot(p),data)}

const {spawn}=require('node:child_process'),{chromium}=require('playwright-core')
const dir=path.resolve(process.argv[2]),exe=path.join(dir,'EKUMI.exe')
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
async function launch(id,run){
 const profile=path.resolve(process.env.RUNNER_TEMP||require('os').tmpdir(),'tauri-test-'+id+Date.now())
 const port=await new Promise((resolve,reject)=>{
   const server=require('node:net').createServer()
   server.once('error',reject)
   server.listen(0,'127.0.0.1',()=>{const value=server.address().port;server.close(()=>resolve(value))})
 })
 const child=spawn(exe,[],{windowsHide:true,cwd:dir,env:{...process.env,WEBVIEW2_USER_DATA_FOLDER:profile,WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS:'--mute-audio --enable-unsafe-swiftshader --use-angle=swiftshader --disable-background-networking --remote-debugging-port='+port}})
 let b
 try{
 const endpoint='http://127.0.0.1:'+port
 for(let i=0;i<180;i++){
   if(child.exitCode!==null)throw Error('Native app exited: '+child.exitCode)
   try{
     const r=await fetch(endpoint+'/json/version',{signal:AbortSignal.timeout(1000)})
     if(r.ok)break
   }catch{}
   await sleep(170)
 }
 b=await chromium.connectOverCDP(endpoint,{timeout:20000})
 const c=b.contexts()[0]
 for(let i=0;i<80&&!c.pages().length;i++)await sleep(180)
 const p=c.pages()[0];monitor(p)
 await c.setOffline(true);await version(p,'1.0');assert(await p.evaluate(()=>!!native && typeof clearEntry==='function'))
 await p.evaluate(()=>{sound=false});assert(await p.evaluate(()=>!sound&&!ctx));await run(p)
 await p.close().catch(()=>{})
 }finally{
 if(b)await b.close().catch(()=>{})
 for(let i=0;i<25&&child.exitCode===null;i++)await sleep(120)
 if(child.exitCode===null)child.kill()
 }
}
;(async()=>{
 assert(fs.existsSync(path.join(dir,'portatil.txt')))
 assert(!fs.existsSync(path.join(dir,'Partidas')))
 let data
 await launch(1,async p=>{data=await create(p);assert(await p.evaluate(()=>!errorSave&&!records44[1].dirty))})
 const db=path.join(dir,'Partidas','ekumi.sqlite')
 assert(fs.statSync(db).size>0)
 console.log('Windows x64 / SQLite',fs.statSync(db).size)
 await launch(2,async p=>{
 await loadGame(p,data)
 await p.keyboard.press('Escape');await click(p,'settings');await click(p,'pt');await click(p,'back');await click(p,'leave')
 await p.evaluate(()=>saveQueue);assert(await p.evaluate(()=>!errorSave&&!en))
 })
 assert.deepEqual(errors,[]);console.log('PASS Tauri x64 portable, fresh app process, offline, PT and EN, SQLite restore')
})().catch(e=>{console.error(e.stack,errors);process.exitCode=1})
