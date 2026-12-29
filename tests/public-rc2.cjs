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

async function checkSetup(page, guide, lang) {
  await guide.locator('input[type=range]').fill('15')
  await page.waitForFunction(() => {
    const ctx = document.querySelector('#downloadGuide canvas').getContext('2d')
    const [r, g, b] = ctx.getImageData(42, 244, 1, 1).data
    const [red, green, blue] = ctx.getImageData(175, 339, 1, 1).data
    return r === 7 && g === 51 && b === 55 && red > 230 && green > 160 && blue < 100
  })
  const image = 'instalar-' + lang + '.jpg'
  assert(await page.evaluate(name => performance.getEntriesByType('resource').some(item => item.name.endsWith('/' + name)), image))
  assert.match(await guide.locator('.guideCaption p').innerText(), lang === 'pt' ? /atalho/ : /shortcut/)
}

// A click during an existing frame can have a later timestamp than the next callback.
async function verifyFirstFrame(page) {
  for (const kind of ['windows','html']) {
    const result = await page.evaluate(type => {
      const original = window.requestAnimationFrame
      const early = performance.now() - 8
      let frame
      window.requestAnimationFrame = fn => { frame = fn; return 0 }
      try {
        if (type === 'windows') document.querySelector('#showGuide').click()
        else document.dispatchEvent(new Event('ekumi:html-download'))
        const caption = () => document.querySelector('#downloadGuide .guideCaption').innerText
        const first = caption()
        frame(early)
        return [first,caption()]
      } finally { window.requestAnimationFrame = original }
    }, kind)
    assert.match(result[0], /^01 .*EKUMI/s)
    assert.equal(result[1], result[0])
    await page.locator('#downloadGuide .close').click()
    await page.locator('#downloadGuide').waitFor({state:'detached'})
  }
  console.log('PASS first animation frame for the Windows and HTML guides')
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
    await verifyFirstFrame(page)
    assert.equal(await page.locator('#win64').getAttribute('href'), 'https://github.com/danielcodemoz/ekumi/releases/download/v1.0.0-rc3/EKUMI-Setup.exe')
    const hash = '218E1AEAC25B034E86D2ED3FFA483BDE6852A11FD18F81A09EDDE69C88A149B1'
    assert.equal(await page.locator('#setupHash').textContent(), hash)
    const path = await download(page, '#win64', 'EKUMI-Setup.exe', hash, 25410146)
    const guide = page.locator('#downloadGuide')
    await guide.waitFor()
    await page.waitForFunction(() => Number(document.querySelector('#downloadGuide input').value)>0)
    await guide.locator('.guidePlay').click()
    await checkSetup(page, guide, 'pt')
    await guide.locator('input[type=range]').fill('17')
    assert.match(await guide.locator('.guideCaption p').innerText(),/Iniciar/)
    await guide.locator('summary').click()
    await guide.locator('input[type=file]').setInputFiles(path)
    await guide.locator('output').filter({hasText:'coincide com o desta edição'}).waitFor()
    await guide.locator('.close').click()
    await guide.waitFor({state:'detached'})
    console.log('PASS installer guide, SHA-256 verified in browser')
    await download(page, '#offline49', 'EKUMI-1.0.html', '8650E87707C5415E3C6AE642345F99449AFFE39D70012A47F54EAE4D568228F3')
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
    await checkSetup(page, guide, 'en')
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
    await page.click('#pause')
    await page.locator('#all button').last().click()
    assert.match(await page.locator('#label').innerText(), /^16/)
    await page.click('#pause')
    await page.waitForFunction(() => document.querySelector('#label').innerText.startsWith('01'), null, {timeout:10000})
    await page.click('#pause')
    console.log('PASS gallery wraparound')
    await download(page, '#offline49', 'EKUMI-1.0.html', '8650E87707C5415E3C6AE642345F99449AFFE39D70012A47F54EAE4D568228F3')
    await guide.waitFor()
    await guide.locator('.close').click()
    assert.deepEqual(errors, [])
    console.log('PASS public new game')
  } finally { await browser.close() }
}
main().catch(error => {console.error(error.message);process.exitCode=1})
