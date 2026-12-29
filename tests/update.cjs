const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict')
const worker=fs.readFileSync(path.join(__dirname,'../dist/sw.js'),'utf8')
const landing=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8')
let old=true
const server=http.createServer((req,res)=>{
 res.setHeader('Cache-Control','no-cache')
 res.setHeader('Content-Type',req.url==='/sw.js'?'application/javascript':'text/html')
 if((req.url==='/'||req.url==='/index.html')&&!old)return res.end(landing)
 res.end(req.url==='/sw.js'?(old?worker.replace(',"./jogar.html"','').split("self.addEventListener('message'")[0].replace(/ekumi-[a-f0-9]+/,'ekumi-old').replace('await self.skipWaiting()',''):worker):(old?'previous':'current'))
})
server.listen(0,'127.0.0.1',async()=>{
 let browser
 try{
  browser=await chromium.launch({executablePath:process.env.CHROME_EXE,headless:true})
  const context=await browser.newContext(),a=await context.newPage(),b=await context.newPage()
  const base='http://127.0.0.1:'+server.address().port+'/'
  await a.goto(base)
  await a.evaluate(async()=>{localStorage.setItem('slot','active');await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready})
  await a.reload();await b.goto(base)
  assert.equal(await b.innerText('body'),'previous')
  old=false
  await b.evaluate(async()=>{
   const r=await navigator.serviceWorker.ready
   const changed=new Promise(resolve=>navigator.serviceWorker.addEventListener('controllerchange',()=>resolve(true),{once:true}))
   await r.update()
   await changed
  })
  await b.reload()
  await b.getByRole('link',{name:/Jogar agora/}).first().evaluate(el=>el.click())
  await b.waitForURL(base+'jogar.html')
  await b.getByText('current',{exact:true}).waitFor()
  await context.setOffline(true);await b.reload()
  assert.equal(await a.innerText('body'),'previous')
  assert.equal(await b.innerText('body'),'current')
  assert.equal(await b.evaluate(()=>localStorage.getItem('slot')),'active')
  console.log('PASS: new version offline with two tabs, active game intact')
 }catch(e){console.error(e);process.exitCode=1}finally{if(browser)await browser.close();server.close()}
})