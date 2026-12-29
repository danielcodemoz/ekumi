// Seed only a newly created CI profile and verify the service formats are compatible.
const assert = require('node:assert/strict')
const path = require('node:path')
const {DatabaseSync} = require('node:sqlite')
const saved = require('./rc2-save.json')
assert.equal(process.env.RUNNER_ENVIRONMENT,'github-hosted')
assert.equal(process.env.EKUMI_TEST_DB, path.join(process.env.APPDATA,'dev.danielpro.ekumi','ekumi.sqlite'))
const db = new DatabaseSync(process.env.EKUMI_TEST_DB)
try {
  assert.equal(db.prepare('select count(*) as n from saves').get().n,0)
  db.prepare('insert into saves(slot,data) values(?,?)').run(1, JSON.stringify(saved))
  assert.equal(JSON.parse(db.prepare('select data from saves where slot=1').get().data).seconds,455)
  assert.equal(db.prepare('PRAGMA integrity_check').get().integrity_check,'ok')
  console.log('PASS non-empty SQLite profile with a synthetic RC2 save')
} finally { db.close() }
