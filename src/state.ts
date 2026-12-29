type Style={model:number,skin:number,hair:number,shirt:number}
type Game=Style & ReturnType<typeof dailyDefaults> & ReturnType<typeof lifeDefaults> & ReturnType<typeof northDefaults> & ReturnType<typeof storyState> & ReturnType<typeof extraState> & {version:number,coins:number,cargo:boolean,jobs:number,bought:boolean,blue:boolean,parts:number,turn:number,hx:number,hz:number,entered:boolean,x:number,z:number,yaw:number,seconds:number,updated:number}
const fresh=():Game=>({...extraState(),...storyState(),...northDefaults(),...lifeDefaults(),...dailyDefaults(),version:1,model:0,skin:2,hair:0,shirt:0,coins:500,cargo:false,jobs:0,bought:false,blue:false,parts:0,turn:0,hx:0,hz:-23,entered:false,x:62,z:15.6,yaw:0,seconds:0,updated:0})
function valid(g:Game){
 // Old saves can be in transit with both baskets already loaded.
 if(!g||typeof g!=='object'||Array.isArray(g))return false
 for(const [k,v] of Object.entries(extraState()))if(g[k]===undefined)g[k]=v
 if(![g.postcards,g.exhibitA,g.exhibitB].every(n=>Number.isInteger(n)&&n>=0&&n<=16777215)||(g.postcards&~(g.exhibitA&g.exhibitB)))return false
 const fromIsland=g.area===undefined
 for(const [k,v] of Object.entries(northDefaults()))if(g[k]===undefined)g[k]=k==='legacy'?fromIsland||(!g.trust&&g.area!==2):v
 for(const [k,v] of Object.entries(lifeDefaults()))if(g[k]===undefined)g[k]=v
 for(const [k,v] of Object.entries(dailyDefaults()))if(g[k]===undefined)g[k]=v
 if(!valid60(g)||!booksValid65(g)||!validKeys75(g)||!valid80(g)||!dailyValid(g)||!lifeValid(g)||!Number.isInteger(g.tete)||g.tete<0||g.tete>255)return false
 if(!Number.isInteger(g.notes)||g.notes<0||g.notes>4294967295||!Number.isInteger(g.reports)||g.reports<0||g.reports>32||g.reports&&!g.broadcast)return false
 if(!Number.isInteger(g.chimoio)||g.chimoio<0||g.chimoio>15||![0,1,2].includes(g.record)||(g.reports>=11)!==!!g.record||typeof g.dusk!=='boolean')return false
 if(!Number.isInteger(g.dondo)||g.dondo<0||g.dondo>15||![0,1,2].includes(g.invite)||(g.reports>=12)!==!!g.invite||!validBeira(g)||!validWindows(g)||!validLagoon(g)||!validPier(g)||!validMaxixe(g)||!validXai(g)||!validCk(g)||!validMt(g)||!validMp(g)||!homeValid(g)||!hall33Valid(g)||!radio34Valid(g)||!pier35Valid(g)||!mail36Valid(g)||!last40Valid(g)||!endValid41(g))return false
 if(typeof g.jersey!=='boolean'||(g.jersey&&!(g.errands&2048))||!Number.isInteger(g.best)||g.best<0||g.best>5)return false
 for(let j=0;j<g.reports;j++)if(marks(g,j+5)!==(j===19?31:15))return false
 if(fromIsland)Object.assign(g,storyState(),{area:g.x< -25?1:0,stall:!!g.jobs,met:!!(g.jobs||g.cargo||g.request)})
 // Retire accidental duplicate jobs without touching earned balances, houses or blocks.
 if(g.jobs>0){g.request=false;g.cargo=false;g.harvest=0;g.met=g.stall=true}
 if(g.cargo){g.request=false;g.harvest=0}
 if(!g.request&&g.harvest!==0||g.answer&&!g.jobs)return false
 if(!Array.isArray(g.blocks)||g.blocks.length>1000||!g.blocks.every(goodBlock))return false
 if(new Set(g.blocks.map(p=>p[0]+','+p[1]+','+p[2])).size!==g.blocks.length)return false
 if(![g.request,g.first,g.roam].every(v=>typeof v==='boolean'))return false
 if(!Number.isInteger(g.harvest)||g.harvest<0||g.harvest>2)return false
 for(const v of [g.catchCount,g.beach])if(!Number.isSafeInteger(v)||v<0||v>1000000)return false
 if(!g||typeof g!=='object')return false
 for(const [k,v] of Object.entries(fresh()))if(typeof g[k]!==typeof v||typeof v==='number'&&!Number.isFinite(g[k]))return false
 let inside=(v,n)=>Number.isInteger(v)&&v>=0&&v<n
 return Number.isInteger(g.hx)&&Number.isInteger(g.hz)&&g.version===1&&inside(g.skin,6)&&inside(g.hair,4)&&inside(g.shirt,4)&&inside(g.model,2)&&inside(g.turn,4)&&inside(g.parts,7)&&inside(g.jobs,1000000)&&g.coins===500+earned80(g)+withdrawn65(g)+revenue60(g)+lifeMoney(g)-g.spent+g.jobs*150+g.catchCount*60+g.beach*25-Number(g.bought&&!g.crafted)*600+Number(g.beds===2)*45&&g.coins>=0&&(g.bought||!g.parts)&&(!g.entered||g.parts===6)&&Math.abs(g.hx)<=1&&Math.abs(g.hz+23)<=1&&storyValid(g)&&g.z<=(g.area>=5?105:30)&&g.z>=-106&&g.seconds>=0&&g.updated>=0&&g.updated<9e13
}
let game=fresh(),slot=1,slots=[null,null,null,null],mode='boot',returnMode='title',db,localFallback=false,saveQueue=Promise.resolve(),errorSave=false
const native=window.__TAURI__?.core?.invoke
let en=false,quality=1,sound=true,peace44=false,meter44=false,steady45=false,read45=false,lookRate45=1
try{let prefs=JSON.parse(localStorage.getItem('ekumi.options')||'{}');en=!!prefs.en;steady45=!!prefs.steady45;read45=!!prefs.read45;lookRate45=[.6,1,1.45].includes(prefs.lookRate45)?prefs.lookRate45:1;peace44=!!prefs.peace44;meter44=!!prefs.meter44;sound=prefs.sound!==false;quality=[0,1,2].includes(prefs.quality)?prefs.quality:1}catch{}
const L=(pt:string,english:string)=>en?english:pt
function prefs(){if(album49)return;try{localStorage.setItem('ekumi.options',JSON.stringify({en,quality,sound,peace44,meter44,steady45,read45,lookRate45}))}catch{}document.documentElement.lang=en?'en':'pt-MZ'}
function requestValue(request){return new Promise((res,rej)=>{request.onsuccess=()=>res(request.result);request.onerror=()=>rej(request.error)})}
// One recovery copy per browser slot. A read error is not an empty save.
// IndexedDB commits both versions together and detects stale tabs.
const records44=Array.from({length:4},()=>({raw:null,previous:null,locked:false,dirty:false,reason:''}))
let importing44=false,pending44=0
function parse44(data){
 if(typeof data!=='string'||data.length>65536||new TextEncoder().encode(data).length>65536)return null
 try{
  const raw=JSON.parse(data.replace(/^\uFEFF/,''))
  if(!valid(raw))return null
  const copy=fresh()
  for(const key of Object.keys(copy))copy[key]=raw[key]
  return copy
 }catch{return null}
}
function updateErrors44(){
 errorSave=records44.some(r=>r.locked||r.dirty)
}
function slotKey44(i){return 'previous.'+i}
function read44(i,previous=false){
 const key=previous?slotKey44(i):i
 if(native)return native('read_slot',{slot:i,previous})
 if(localFallback)return localStorage.getItem('ekumi.'+key)
 return requestValue(db.transaction('saves').objectStore('saves').get(key))
}
async function readRecord44(i){
 const r=records44[i]
 try{
  r.raw=(await read44(i))??null
  slots[i]=parse44(r.raw)
  r.locked=r.raw!==null&&!slots[i]
  r.reason=r.locked?'invalid':''
 }catch{r.locked=true;r.reason='read'}
 try{
  const data=await read44(i,true)
  r.previous=parse44(data)
  // A temporary IndexedDB outage may have left an earlier local save.
  if(!native&&!localFallback&&r.raw===null&&!r.previous){
   r.previous=parse44(localStorage.getItem('ekumi.'+i))
  }
  if(!slots[i]&&r.previous){r.locked=true;if(!r.reason)r.reason='backup'}
 }catch{}
}
const album49=typeof location!=='undefined'&&location.pathname?.endsWith('/fotos.html')&&document.getElementById('status49')?.id==='status49'
async function load(){
 if(album49)return
 if(!native)try{
  const req=indexedDB.open('ekumi',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('saves')
  db=await requestValue(req)
  db.onversionchange=()=>db.close()
 }catch{localFallback=true}
 await Promise.all([1,2,3].map(readRecord44))
 updateErrors44()
}
function stale44(){
 const e=new Error('save changed');e.stale44=true;return e
}
function commit44(i,data,old,backup){
 if(native)return native('write_slot',{slot:i,data,expected:old,backup}).catch(e=>{throw e==='stale44'?stale44():e})
 if(localFallback){
  if(localStorage.getItem('ekumi.'+i)!==old)throw stale44()
  if(backup)localStorage.setItem('ekumi.'+slotKey44(i),old)
  return localStorage.setItem('ekumi.'+i,data)
 }
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('saves','readwrite'),store=tx.objectStore('saves')
  let failure
  tx.oncomplete=()=>resolve(true)
  tx.onabort=()=>reject(failure||tx.error)
  tx.onerror=()=>reject(failure||tx.error)
  const read=store.get(i)
  read.onsuccess=()=>{
   try{
    if((read.result??null)!==old)throw stale44()
    if(backup)store.put(old,slotKey44(i))
    store.put(data,i)
   }catch(e){failure=e;tx.abort()}
  }
 })
}
async function write(i,s,replace=false){
 const r=records44[i]
 if(r.reason==='read'||r.locked&&!replace)throw Error('locked')
 const data=JSON.stringify(s)
 if(data.length>65536||new TextEncoder().encode(data).length>65536)throw Error('size')
 const prior=r.raw===null?null:parse44(r.raw)
 // Pausing and losing focus in the same instant should not evict the backup.
 const backup=!!prior&&JSON.stringify({...prior,updated:s.updated})!==data
 await commit44(i,data,r.raw,backup)
 if(backup)r.previous=prior
 r.raw=data;r.locked=false;r.reason='';r.dirty=false
 updateErrors44()
}
function failed44(i,e){
 const r=records44[i]
 r.dirty=true;r.reason=e?.stale44?'conflict':'write'
 updateErrors44()
 note(r.reason==='conflict'?L('Outra janela alterou esta partida. Exporta o teu progresso antes de recarregar.','Another tab changed this slot. Export your progress before reloading.'):L('Não foi possível guardar. Exporta a partida antes de sair.','Save failed. Export before leaving.'))
}
function save(manual=false){
 if(album49){slots[slot]=structuredClone(game);return saveQueue}
 const i=slot,r=records44[i]
 if(!r||r.locked||importing44)return saveQueue
 const s=structuredClone(game)
 s.updated=Date.now()
 if(!valid(s)){
  r.dirty=true;r.reason='invalidState';updateErrors44()
  note(L('Estado inconsistente. A última gravação foi preservada.','Inconsistent state. Your last save was preserved.'))
  return saveQueue
 }
 game.updated=s.updated;slots[i]=s
 pending44++
 saveQueue=saveQueue.then(()=>write(i,s)).then(()=>{
  if(manual)note(L('Partida guardada','Game saved'))
 }).catch(e=>failed44(i,e)).finally(()=>{pending44--})
 return saveQueue
}
const by=id=>document.getElementById(id),ui=by('ui')
let noteTimer
function note(msg){by('note').textContent=msg;by('note').className='show';clearTimeout(noteTimer);noteTimer=setTimeout(()=>by('note').className='',2800)}
const inland=()=>game.area===1
function locationIndex(){return game.tracking?sideGoal():goalIndex()}
function door(s=game){return [s.hx+sin(s.turn*pi/2)*2.59,s.hz+cos(s.turn*pi/2)*2.59]}
function orchard(){return !game.request||game.harvest===0?[-48,1]:game.harvest===1?[-60,-4]:[-68,7]}
function locations(){return stopsAndShops().concat([hallPoint(game.area)],game.area===23?mpExtras:game.area===22?mtExtras:game.area===21?ckExtras:game.area===20?xaiExtras:game.area===19?maxixeExtras:game.area===18?[[8,84],[-9,94]]:game.area===17?lagoonExtras():game.area===16?[[9,77.3],[13.55,91.6]]:[])}
function stopsAndShops(){if(town())return stops().concat([districtCentre()]);return inland()?[orchard(),[-68,22],[-57,23],[-49,14],[-43,-5],[-35,20]]:[[-2.51,16.55],[2.15,5.33],[2.1,-8.21],game.parts===6?door():[0,-23],[1,-43],[0,25]]}
function label(i){if(i===hallIndex())return hallName();if(town())return stopName(i);return (inland()?[game.request&&game.harvest?L('Mangueira','Mango tree'):L('Pomar','Orchard'),L('Lagoa','Lagoon'),L('Banca','Stall'),L('Estaleiro','Yard'),L('Miradouro','Viewpoint'),L('Barco','Boat')]:['Amina',L('Mercado','Market'),L('Oficina','Workshop'),L('Talhão','Plot'),L('Fortaleza','Fortress'),L('Barco','Boat')])[i]}
function dist(i){let [x,z]=locations()[i];return Math.hypot(game.x-x,game.z-z)}
function nearest(){
 if(town())return locations().findIndex((_,i)=>dist(i)<(i===5?3.1:2.3))
 if(salvageNear())return 8
 if(dist(6)<1.95)return 6
 return locations().findIndex((_,i)=>dist(i)<(inland()?[3,3,3,3,3,3.5]:[3.4,3.5,3.5,game.parts===6?2:6.3,3.7,3.6])[i])
}
function free(x,z){
 if(streetBlocked(x,z))return false
 if(seaAt(game.area,x,z))return !riding&&!building
 if(town())return townFree(x,z)
 if(!(x>=-71&&x<=-39.45&&z>=-8.4&&z<=28.4||x>=-39.6&&x<=-33.5&&z>=18&&z<=22||z<=18.92&&z>=-38.9&&x>=-7.27&&x<=13||z>18.9&&z<26.42&&Math.abs(x)<2.08||z<=-38.4&&z>=-50.1&&x>=-6.09&&x<=10))return false
 if(game.parts&&Math.abs(x-game.hx)<2.28&&Math.abs(z-game.hz)<2.28)return false
 if(occupied(x,z))return false
 return !blockers.some(r=>Math.abs(x-r.x)<r.w/2+.29&&Math.abs(z-r.z)<r.d/2+.29)
}
// Traffic restarts at different positions after loading. Move only a blocked player,
// and only at entry time. Never run the search in the per-frame movement path.
function clearEntry(){
 const g=game
 if(riding||!pedestrianHit101(g.x,g.z))return
 const wet=swimming()
 for(let ring=1;ring<=16;ring++){
  const d=ring*.25
  for(let i=0;i<24;i++){
   const a=i*pi/12,x=g.x+d*cos(a),z=g.z+d*sin(a)
   if(seaAt(g.area,x,z)!==wet||!free(x,z)||pedestrianHit101(x,z))continue
   let clear=true
   for(let j=1;j<ring;j++)if(!free(g.x+(x-g.x)*j/ring,g.z+(z-g.z)*j/ring)){clear=false;break}
   if(clear){g.x=x;g.z=z;return}
  }
 }
 returnToPier()
}
function returnToPier(){
 surfaceNow();park();building=false;fleetArea=-1
 if(town())townSpawn()
 else {game.x=inland()?-36:0;game.z=inland()?20:22;game.yaw=inland()?-pi/2:0}
}
function recover(){
 if(!free(game.x,game.z))returnToPier()
 clearEntry()
}
function targetText(){return waypoint>=0?L('Segue a linha amarela. Toca para rever a missão.','Follow the yellow line. Tap to review your mission.'):game.tracking?sideText():taskText()}
function actionText(i){
 if(endHere41())return game.reports===30?'M39 · '+title39():game.reports===31?'M40 · '+title40():endGoal41(game)[3]
 if((game.reports===28||game.reports===29)&&routeHere40())return game.reports===28?'M37 · '+title37():'M38 · '+title38();if(game.reports===27&&game.area===1&&i===0)return L('Safina · Cartas','Safina · Letters');if(game.area===5&&i===1&&submerged)return L("Fotografar","Take photo");if(town())return label(i);if(i===6)return hallName();if(i===8)return L('Recolher madeira','Collect timber');if(i===5||inland())return label(i);return [game.cargo?L('Amina · Encomenda','Amina · Delivery'):'Amina',game.cargo?L('Entregar à Celina','Deliver to Celina'):'Celina',label(2),game.parts===6?L('Entrar em casa','Enter home'):L('Construir','Build'),L('Miradouro','Lookout')][i]}
function exportSlot(i,data=JSON.stringify(slots[i])){
 if(native)return native('export_save',{data}).then(name=>note('Downloads / '+name)).catch(()=>note(L('Falha ao exportar','Export failed')))
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type:'application/json'}))
 a.href=url;a.download='EKUMI-'+i+'-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
}
function lastSlot44(){
 return [1,2,3].filter(i=>slots[i]&&!records44[i].locked).sort((a,b)=>slots[b].updated-slots[a].updated)[0]
}
function slotDetail44(v){
 return region(v.area)+' · '+v.coins+' MT <small>'+Math.floor(v.seconds/60)+' min · '+new Date(v.updated).toLocaleString(en?'en-GB':'pt-PT')+'</small>'
}
function listSlots44(){
 return panel(L('Partidas','Saved games'),[1,2,3].map(i=>{
  const v=slots[i],r=records44[i]
  const warning=r.reason==='read'?L('Leitura indisponível. Espaço protegido.','Read failed. Slot protected.'):
   r.reason==='conflict'?L('Alterada noutra janela. Exporta antes de recarregar.','Changed in another tab. Export before reloading.'):
   r.locked?L('Espaço protegido','Protected slot'):r.dirty?L('Gravação por confirmar','Save not confirmed'):''
  const info=v?slotDetail44(v):r.locked?'':L('Livre','Empty')
  return '<div class="slot"><div>0'+i+' · '+info+(warning?'<small style="color:#ffd071">'+warning+'</small>':'')+'</div><div class="bar" style="flex-wrap:wrap">'+
   (v?btn('resume'+i,L('Jogar','Play'),'gold')+btn('export'+i,L('Exportar','Export')):'')+
   (r.locked||r.dirty?'':btn((v?'replace':'fresh')+i,L('Novo','New'),v?'':'gold'))+
   (r.reason==='invalid'?btn('raw'+i,L('Exportar original','Export original')):'')+
   (r.reason==='read'?btn('retry'+i,L('Tentar de novo','Retry')):r.dirty?'':btn('import'+i,L('Importar','Import')))+
   (r.previous&&r.reason!=='read'&&!r.dirty?btn('prior'+i,L('Cópia anterior','Previous save')):'')+
   '</div></div>'
 }).join('')+'<p class="mini">'+L('As partidas ficam neste dispositivo. Exporta uma cópia antes de mudares de dispositivo ou limpares os dados.','Saves are local. Export a copy before switching devices or clearing data.')+'</p>'+back())
}
let restoreSlot44=0
function previousPage44(){
 const i=restoreSlot44,v=records44[i]?.previous
 if(!v)return listSlots44()
 return panel(L('Cópia anterior','Previous save')+' · 0'+i,'<p>'+slotDetail44(v)+'</p><p>'+
  L('Podes exportar esta cópia ou repô-la neste espaço. A reposição substitui a partida actual.','Export this copy or restore it to this slot. Restoring replaces the current save.')+
  '</p>'+btn('backup'+i,L('Exportar cópia','Export backup'),'full')+
  btn('restore'+i,L('Repor cópia','Restore backup'),'full gold')+btn('slots',L('Voltar','Back'),'full'))
}
async function replace44(i,copy,restore=false){
 const r=records44[i]
 if(!r||!copy||!valid(copy)||r.reason==='read'||r.dirty)return false
 if((restore||slots[i]||r.locked)&&!confirm(L('Substituir a partida do espaço ','Replace the save in slot ')+i+'?'))return false
 copy.updated=Date.now()
 try{
  await saveQueue
  if(r.dirty||!(restore?mode==='previous44':mode==='slots'))return false
  await write(i,copy,true)
 }catch(e){
  note(e?.stale44?L('O espaço mudou noutra janela. Recarrega antes de continuar.','Slot changed in another tab. Reload before continuing.'):L('Falha ao gravar. A partida actual foi mantida.','Write failed. The current save was kept.'))
  return false
 }
 slots[i]=copy;show('slots')
 note(restore?L('Cópia reposta','Backup restored'):L('Partida importada','Game imported'))
 return true
}
async function slotAction44(cmd,i){
 if(importing44||!records44[i]||!i)return
 const r=records44[i]
 if(mode==='previous44'&&i===restoreSlot44&&r.previous){
  if(cmd==='backup')return exportSlot(i,JSON.stringify(r.previous))
  if(cmd==='restore'){
   importing44=true
   try{await replace44(i,structuredClone(r.previous),true)}finally{importing44=false}
  }
  return
 }
 if(mode!=='slots')return
 if(cmd==='prior'&&r.previous){restoreSlot44=i;return show('previous44')}
 if(cmd==='raw'&&r.reason==='invalid')return exportSlot(i,r.raw)
 if(cmd==='retry'&&r.reason==='read'){
  importing44=true
  try{await readRecord44(i);updateErrors44();show('slots')}finally{importing44=false}
 }
}
let importSlot=0
by('importer').onchange=async e=>{
 const file=e.target.files[0],i=importSlot;e.target.value='';importSlot=0
 if(!file||!i||mode!=='slots'||importing44)return
 importing44=true
 try{
  if(file.size>65536)throw Error()
  const copy=parse44(await file.text())
  if(!copy)throw Error()
  if(mode==='slots')await replace44(i,copy)
 }catch{note(L('Ficheiro inválido. A partida actual foi mantida.','Invalid file. Your existing save was kept.'))}
 finally{importing44=false}
}
