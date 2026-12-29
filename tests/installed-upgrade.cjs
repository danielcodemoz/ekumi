// Disposable Windows runner only. The two published installers are verified before execution.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { spawn, execFileSync } = require('node:child_process')
const { createHash } = require('node:crypto')
const { DatabaseSync } = require('node:sqlite')
const { chromium } = require('playwright-core')
const { APPDATA, LOCALAPPDATA, RUNNER_TEMP, RUNNER_ENVIRONMENT } = process.env
assert.equal(RUNNER_ENVIRONMENT, 'github-hosted')
assert.equal(process.platform, 'win32')
const directory = path.join(LOCALAPPDATA,'Programs','EKUMI')
const exe = path.join(directory,'EKUMI.exe')
const db = path.join(APPDATA,'dev.danielpro.ekumi','ekumi.sqlite')
const digest = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex').toUpperCase()
const sleep = ms => new Promise(resolve => setTimeout(resolve,ms))
const click = (page,action) => page.locator('[data-act="'+action+'"]').click()
const args = ['/VERYSILENT','/SUPPRESSMSGBOXES','/NORESTART','/LANG=pt']
const setup = file => execFileSync(file,args,{windowsHide:true,timeout:120000})

async function installer(tag,expected) {
  const root = 'https://github.com/danielcodemoz/ekumi/releases/download/'
  const response = await fetch(root+tag+'/EKUMI-Setup.exe',{signal:AbortSignal.timeout(120000)})
  assert.equal(response.status,200)
  const file = path.join(RUNNER_TEMP,tag+'.exe')
  fs.writeFileSync(file,Buffer.from(await response.arrayBuffer()),{flag:'wx'})
  assert.equal(digest(file),expected)
  console.log('PASS verified public installer',tag)
  return file
}

function stored() {
  const conn = new DatabaseSync(db,{readOnly:true})
  try {
    assert.equal(conn.prepare('PRAGMA integrity_check').get().integrity_check,'ok')
    const record = conn.prepare('SELECT data FROM saves WHERE slot=1').get()
    assert(record)
    return JSON.parse(record.data)
  } finally { conn.close() }
}

let runNumber=0
async function play(run) {
  const profile = fs.mkdtempSync(path.join(RUNNER_TEMP,'ekumi-webview-'))
  const port=19260+(++runNumber)
  const child = spawn(exe,[],{cwd:directory,windowsHide:true,env:{
    ...process.env,
    WEBVIEW2_USER_DATA_FOLDER:profile,
    WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS:'--mute-audio --disable-background-networking --enable-unsafe-swiftshader --use-angle=swiftshader --remote-debugging-port='+port
  }})
  let browser
  try {
    const endpoint='http://127.0.0.1:'+port
    for(let i=0;i<150;i++){
      assert.equal(child.exitCode,null,'Game closed during startup')
      const ready=await fetch(endpoint+'/json/version').then(r=>r.ok).catch(()=>false)
      if(ready)break
      await sleep(200)
    }
    console.log('Game started',fs.existsSync(db),'WebView profile created',fs.existsSync(path.join(profile,'EBWebView')))
    browser=await chromium.connectOverCDP(endpoint,{timeout:30000})
    const context=browser.contexts()[0]
    const page=context.pages()[0] || await context.waitForEvent('page')
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.setDefaultTimeout(40000)
    await page.locator('[data-act=new]').waitFor()
    await context.setOffline(true)
    await page.evaluate(()=>{sound=false;setMix()})
    assert(await page.evaluate(()=>!!native && !sound))
    await run(page)
    await page.evaluate(()=>saveQueue)
    assert(await page.evaluate(()=>!errorSave && !records44[1].dirty))
    assert.deepEqual(errors,[])
    await page.close().catch(()=>{})
  } finally {
    if(browser)await browser.close().catch(()=>{})
    for(let n=0;n<40 && child.exitCode===null;n++)await sleep(100)
    if(child.exitCode===null){
      const closed=new Promise(resolve=>child.once('exit',resolve))
      child.kill()
      await closed
    }
  }
}

async function main() {
  assert(!fs.existsSync(directory) && !fs.existsSync(db),'Expected a fresh runner')
  const old=await installer('v1.0.0-rc2-setup','CBBA77B7DE123A320B1429A3FA0C79B80F2968C73D7287AEED6D264F76FBFBE7')
  const current=await installer('v1.0.0-rc3','218E1AEAC25B034E86D2ED3FFA483BDE6852A11FD18F81A09EDDE69C88A149B1')
  setup(old)
  const previousBinary=digest(exe)
  await play(async page=>{
    for(const action of ['new','model1','begin','play'])await click(page,action)
    await page.keyboard.press('v')
    await page.keyboard.press('Escape')
    await click(page,'save')
    await click(page,'leave')
  })
  const original=stored()
  assert.equal(original.model,1)
  assert(original.first)
  console.log('PASS new offline RC2 game saved through the installed user interface')
  const first=digest(db)
  setup(current)
  assert.notEqual(digest(exe),previousBinary)
  assert.equal(digest(db),first)
  assert.deepEqual(stored(),original)
  console.log('PASS RC3 upgrade replaced the application and preserved the database byte for byte')
  await play(async page=>{
    assert(await page.evaluate(()=>typeof splashRC3==='function'))
    await click(page,'continue')
    await page.waitForFunction(()=>mode==='play')
    const state=await page.evaluate(()=>[valid(game),game.model,game.first,game.area,game.coins,slot])
    assert.deepEqual(state,[true,original.model,true,original.area,original.coins,1])
    await page.keyboard.press('v')
    await page.keyboard.press('Escape')
    await click(page,'save')
    await click(page,'leave')
  })
  const updated=stored()
  assert.equal(updated.first,false)
  assert.equal(updated.model,1)
  console.log('PASS continued the original save and changed camera in RC3')
  const before=digest(db)
  setup(path.join(directory,'unins000.exe'))
  assert(!fs.existsSync(exe))
  assert.equal(digest(db),before)
  setup(current)
  assert.deepEqual(stored(),updated)
  await play(async page=>{
    await click(page,'continue')
    await page.waitForFunction(()=>mode==='play')
    assert(await page.evaluate(()=>valid(game) && slot===1 && game.model===1 && !game.first))
  })
  console.log('PASS uninstalled, reinstalled and resumed updated game offline')
}
main().catch(e=>{console.error(e);process.exitCode=1})
