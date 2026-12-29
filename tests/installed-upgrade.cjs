// Disposable Windows runner only. The two published installers are verified before execution.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')
const { createHash } = require('node:crypto')
const { DatabaseSync } = require('node:sqlite')
const { APPDATA, LOCALAPPDATA, RUNNER_TEMP, RUNNER_ENVIRONMENT } = process.env
assert.equal(RUNNER_ENVIRONMENT, 'github-hosted')
assert.equal(process.platform, 'win32')
const directory = path.join(LOCALAPPDATA,'Programs','EKUMI')
const exe = path.join(directory,'EKUMI.exe')
const db = path.join(APPDATA,'dev.danielpro.ekumi','ekumi.sqlite')
const digest = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex').toUpperCase()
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

function play(stage){
  execFileSync('pwsh',['-NoProfile','-File','tests/installed-ui.ps1',stage],{stdio:'inherit',timeout:155000})
}

async function main() {
  assert(!fs.existsSync(directory) && !fs.existsSync(db),'Expected a fresh runner')
  const source=process.env.UPGRADE_FROM
  assert(['RC2','RC3.1'].includes(source))
  const old=source==='RC3.1'
    ? await installer('v1.0.0-rc3.1','E0FEA46AC850F83804FCB9DF72752DA96F01B05322D46F7A53C5597F3E832BFC')
    : await installer('v1.0.0-rc2-setup','CBBA77B7DE123A320B1429A3FA0C79B80F2968C73D7287AEED6D264F76FBFBE7')
  const current=await installer('v1.0.0','C9475CCD876BDBB38A949341C4DADEAC98D06D5B2833330F135A343BE71E9D31')
  setup(old)
  assert(fs.existsSync(exe))
  play('create')
  const original=stored()
  assert.equal(original.model,1)
  console.log('PASS new game created in Windows',source)
  const first=digest(db)
  setup(current)
  assert(fs.existsSync(exe))
  const product=execFileSync('pwsh',['-NoProfile','-Command',
    "(Get-ItemProperty -LiteralPath 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\dev.danielpro.ekumi_is1').DisplayVersion"
  ],{encoding:'utf8',windowsHide:true}).trim()
  assert.equal(product,'1.0')
  assert.equal(digest(db),first)
  assert.deepEqual(stored(),original)
  console.log('PASS Windows 1.0 upgrade preserved the database byte for byte')
  play('resume')
  const updated=stored()
  assert.notEqual(updated.first,original.first)
  assert.equal(updated.model,original.model)
  assert.equal(updated.area,original.area)
  console.log('PASS continued and changed camera in 1.0')
  const before=digest(db)
  setup(path.join(directory,'unins000.exe'))
  assert(!fs.existsSync(exe))
  assert.equal(digest(db),before)
  setup(current)
  assert.deepEqual(stored(),updated)
  play('reopen')
  assert.equal(stored().first,updated.first)
  console.log('PASS uninstalled, reinstalled and resumed updated game')
}
main().catch(e=>{console.error(e);process.exitCode=1})
