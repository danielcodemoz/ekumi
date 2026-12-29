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
  return file.path()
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
    assert.equal(await page.locator('#win64').getAttribute('href'), 'https://github.com/danielcodemoz/ekumi/releases/download/v1.0.0-rc2-setup/EKUMI-Setup.exe')
    const hash = 'CBBA77B7DE123A320B1429A3FA0C79B80F2968C73D7287AEED6D264F76FBFBE7'
    assert.equal(await page.locator('#setupHash').textContent(), hash)
    const path = await download(page, '#win64', 'EKUMI-Setup.exe', hash, 24298786)
    const guide = page.locator('#downloadGuide')
    await guide.waitFor()
    await page.waitForFunction(() => Number(document.querySelector('#downloadGuide input').value)>0)
    await guide.locator('.guidePlay').click()
    await guide.locator('input[type=range]').fill('17')
    assert.match(await guide.locator('.guideCaption p').innerText(),/Iniciar/)
    await guide.locator('summary').click()
    await guide.locator('input[type=file]').setInputFiles(path)
    await guide.locator('output').filter({hasText:'coincide com o desta edição'}).waitFor()
    await guide.locator('.close').click()
    await guide.waitFor({state:'detached'})
    console.log('PASS installer guide, SHA-256 verified in browser')
    await download(page, '#offline49', 'EKUMI-1.0.html', 'EAAEFD58EA516EE24FF9225F920EB191998A5508AD9F7D35B02C828E7F52B1E3')
    await guide.waitFor()
    assert.match(await guide.locator('.guideCaption p').innerText(), /EKUMI-1.0.html/)
    await page.keyboard.press('Escape')
    await guide.waitFor({state:'detached'})
    await page.keyboard.press('Escape')
    await page.setViewportSize({width:375,height:812})
    await page.click('#language')
    await page.click('#download')
    await page.click('#showGuide')
    await guide.waitFor()
    assert.match(await guide.innerText(), /How to open the game/)
    assert(await guide.evaluate(d => d.scrollWidth <= d.clientWidth))
    await guide.locator('.close').click()
    await page.click('#offline summary')
    assert.match(await page.locator('#offline').innerText(), /Save HTML/)
    assert(await page.locator('#offline').evaluate(d => d.scrollWidth <= d.clientWidth))
    await page.click('#offline .close')
    console.log('PASS public PT/EN download menu')
    await page.getByRole('link',{name:'Play now',exact:true}).first().click()
    await page.waitForURL(root+'jogar.html')
    for(const act of ['new','begin','play']) await page.click('[data-act="'+act+'"]')
    await page.waitForFunction(() => mode === 'play')
    await page.goto(root+'fotos.html')
    await download(page, '#offline49', 'EKUMI-1.0.html', 'EAAEFD58EA516EE24FF9225F920EB191998A5508AD9F7D35B02C828E7F52B1E3')
    await guide.waitFor()
    await guide.locator('.close').click()
    assert.deepEqual(errors, [])
    console.log('PASS public new game')
  } finally { await browser.close() }
}
main().catch(error => {console.error(error.message);process.exitCode=1})
