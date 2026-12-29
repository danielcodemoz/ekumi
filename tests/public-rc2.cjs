const assert = require('node:assert/strict')
const fs = require('node:fs')
const {createHash} = require('node:crypto')
const {chromium} = require('playwright-core')

const root = 'https://ekumi.danielpro.dev/'
async function download(page, selector, name, expectedHash, bytes) {
  const [file] = await Promise.all([
    page.waitForEvent('download', {timeout: 90000}),
    page.locator(selector).click()
  ])
  assert.equal(file.suggestedFilename(), name)
  assert.equal(await file.failure(), null)
  const data = fs.readFileSync(await file.path())
  if (bytes) assert.equal(data.length, bytes)
  const digest = createHash('sha256').update(data).digest('hex').toUpperCase()
  assert.equal(digest, expectedHash)
  console.log('PASS download', name, data.length, digest)
}

async function main() {
  const browser = await chromium.launch({channel:'chrome', args:[
    '--mute-audio','--enable-unsafe-swiftshader','--use-angle=swiftshader'
  ]})
  try {
    const page = await browser.newPage({acceptDownloads:true})
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.addInitScript(() => {
      localStorage.setItem('ekumi.options', JSON.stringify({sound:false}))
      addEventListener('play', e => { if(e.target instanceof HTMLMediaElement) e.target.muted = true }, true)
    })
    assert.equal((await page.goto(root)).status(), 200)
    await page.click('#download')
    assert.equal(await page.locator('#win64').getAttribute('href'), 'https://github.com/danielcodemoz/ekumi/releases/download/v1.0.0-rc2/EKUMI-1.0-RC2-Windows-x64.zip')
    const hash = 'CD03C18F7D20CFD4849DD1C9EF21B57620BC379D2F24EB3B71D5D0050B2B2DAC'
    assert.equal(await page.locator('#zipHash').textContent(), hash)
    await download(page, '#win64', 'EKUMI-1.0-RC2-Windows-x64.zip', hash, 21753129)
    await download(page, '#offline49', 'EKUMI-1.0.html', 'EAAEFD58EA516EE24FF9225F920EB191998A5508AD9F7D35B02C828E7F52B1E3')
    await page.keyboard.press('Escape')
    await page.setViewportSize({width:375,height:812})
    await page.click('#language')
    await page.click('#download')
    await page.click('#offline summary')
    assert.match(await page.locator('#offline').innerText(), /Browser/)
    assert(await page.locator('#offline').evaluate(d => d.scrollWidth <= d.clientWidth))
    await page.click('#offline .close')
    console.log('PASS public PT/EN download menu')
    await page.getByRole('link',{name:'Play now',exact:true}).first().click()
    await page.waitForURL(root+'jogar.html')
    for(const act of ['new','begin','play']) await page.click('[data-act="'+act+'"]')
    await page.waitForFunction(() => mode === 'play')
    assert.deepEqual(errors, [])
    console.log('PASS public new game')
  } finally { await browser.close() }
}
main().catch(error => {console.error(error.message);process.exitCode=1})
