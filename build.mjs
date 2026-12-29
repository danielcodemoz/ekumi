import {stripTypeScriptTypes} from 'node:module'
import fs from 'node:fs'
import crypto from 'node:crypto'
const src=['costura','world','entardecer43','rua40','bairro42','rota40','final41','state','audio','coast','frontier','atlas','villages','story','guide','north','scenery','life','letters','field','transport','contacts','districts','manica','streets','dondo','station','vitals','craft','shops','estaleiro60','negocios65','mercado70','casa75','oficios80','fleet','fauna','heritage','quarters','tides','continuity','bairro','visits','commute','homes','domestic','studio','beira','windows','lagoon','vilankulo','inhambane','estuary','giant','maxixe','maxixeTown','passage','xai','limpopo','chokwe','regadio','matola','patio','maputo','arquivo','regresso','assembleia','cuamba','amina35','pomar36','baixa','tempo38','luz','macuti50','avenidas85','fluidez90','gestos95','ui','controls'].map(n=>fs.readFileSync('src/'+n+'.ts','utf8')).join('\n')
fs.copyFileSync('src/index.html','dist/jogar.html')
fs.writeFileSync('dist/game.js',"'use strict';\n"+stripTypeScriptTypes(src))
const cache=['./',...fs.readdirSync('dist').filter(x=>x!=='sw.js'&&!x.startsWith('uhd-')).map(n=>'./'+n)]
const ver=crypto.createHash('sha256')
for(let file of cache.slice(1))ver.update(fs.readFileSync('dist/'+file))
fs.writeFileSync('dist/sw.js',"const VERSION='ekumi-"+ver.digest('hex').slice(0,12)+"',FILES="+JSON.stringify(cache)+";\n"+fs.readFileSync('src/sw.js','utf8'))

