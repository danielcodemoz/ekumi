// A fresh extraction only. Startup reads the slots through Tauri and creates the portable database.
const assert = require('node:assert/strict')
const path = require('node:path')
const fs = require('node:fs')
const {spawn} = require('node:child_process')
const {DatabaseSync} = require('node:sqlite')
const sleep = ms => new Promise(resolve => setTimeout(resolve,ms))

async function smoke(dir) {
  const db = path.join(dir,'Partidas','ekumi.sqlite')
  assert(fs.existsSync(path.join(dir,'portatil.txt')))
  assert(!fs.existsSync(path.join(dir,'Partidas')))
  const profile = fs.mkdtempSync(path.join(require('node:os').tmpdir(),'ekumi-boot-'))
  const app = spawn(path.join(dir,'EKUMI.exe'),[],{
    cwd:dir, windowsHide:true,
    env:{...process.env, WEBVIEW2_USER_DATA_FOLDER:profile,
      WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS:'--mute-audio --enable-unsafe-swiftshader --use-angle=swiftshader --disable-background-networking'}
  })
  try {
    for(let i=0;i<120 && !fs.existsSync(db);i++){
      assert.equal(app.exitCode,null,'Unexpected exit at startup')
      await sleep(500)
    }
    assert(fs.existsSync(db),'Portable SQLite was never opened by the game')
    await sleep(4500)
    assert.equal(app.exitCode,null)
    const conn=new DatabaseSync(db,{readOnly:true})
    try {
      assert.equal(conn.prepare('PRAGMA integrity_check').get().integrity_check,'ok')
      assert.equal(conn.prepare('SELECT COUNT(*) AS n FROM saves').get().n,0)
      assert.deepEqual(conn.prepare('PRAGMA table_info(saves)').all().map(col=>col.name),['slot','data'])
    } finally {conn.close()}
    console.log('PASS Windows executable started, Tauri and portable SQLite initialized')
  } finally {
    if(app.exitCode===null)app.kill()
  }
}
smoke(path.resolve(process.argv[2])).catch(error=>{console.error(error.message);process.exitCode=1})
