type Style={model:number,skin:number,hair:number,shirt:number}
type Game=Style & ReturnType<typeof dailyDefaults> & ReturnType<typeof lifeDefaults> & ReturnType<typeof northDefaults> & ReturnType<typeof storyState> & ReturnType<typeof extraState> & {version:number,coins:number,cargo:boolean,jobs:number,bought:boolean,blue:boolean,parts:number,turn:number,hx:number,hz:number,entered:boolean,x:number,z:number,yaw:number,seconds:number,updated:number}
const fresh=():Game=>({...extraState(),...storyState(),...northDefaults(),...lifeDefaults(),...dailyDefaults(),version:1,model:0,skin:2,hair:0,shirt:0,coins:500,cargo:false,jobs:0,bought:false,blue:false,parts:0,turn:0,hx:0,hz:-23,entered:false,x:62,z:15.6,yaw:0,seconds:0,updated:0})
function valid(g:Game){
 // Old saves can be in transit with both baskets already loaded.
 if(!g||typeof g!=='object')return false
 for(const [k,v] of Object.entries(extraState()))if(g[k]===undefined)g[k]=v
 if(![g.postcards,g.exhibitA,g.exhibitB].every(n=>Number.isInteger(n)&&n>=0&&n<=16777215)||(g.postcards&~(g.exhibitA&g.exhibitB)))return false
 const fromIsland=g.area===undefined
 for(const [k,v] of Object.entries(northDefaults()))if(g[k]===undefined)g[k]=k==='legacy'?fromIsland||(!g.trust&&g.area!==2):v
 for(const [k,v] of Object.entries(lifeDefaults()))if(g[k]===undefined)g[k]=v
 for(const [k,v] of Object.entries(dailyDefaults()))if(g[k]===undefined)g[k]=v
 if(!dailyValid(g)||!lifeValid(g)||!Number.isInteger(g.tete)||g.tete<0||g.tete>255)return false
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
 if(![g.request,g.first,g.roam].every(v=>typeof v==='boolean'))return false
 if(!Number.isInteger(g.harvest)||g.harvest<0||g.harvest>2)return false
 for(const v of [g.catchCount,g.beach])if(!Number.isSafeInteger(v)||v<0||v>1000000)return false
 if(!g||typeof g!=='object')return false
 for(const [k,v] of Object.entries(fresh()))if(typeof g[k]!==typeof v||typeof v==='number'&&!Number.isFinite(g[k]))return false
 let inside=(v,n)=>Number.isInteger(v)&&v>=0&&v<n
 return Number.isInteger(g.hx)&&Number.isInteger(g.hz)&&g.version===1&&inside(g.skin,6)&&inside(g.hair,4)&&inside(g.shirt,4)&&inside(g.model,2)&&inside(g.turn,4)&&inside(g.parts,7)&&inside(g.jobs,1000000)&&g.coins===500+lifeMoney(g)-g.spent+g.jobs*150+g.catchCount*60+g.beach*25-Number(g.bought&&!g.crafted)*600+Number(g.beds===2)*45&&g.coins>=0&&(g.bought||!g.parts)&&(!g.entered||g.parts===6)&&Math.abs(g.hx)<=1&&Math.abs(g.hz+23)<=1&&storyValid(g)&&g.z<=(g.area>=5?105:30)&&g.z>=-106&&g.seconds>=0&&g.updated>=0&&g.updated<9e13
}
let game=fresh(),slot=1,slots=[null,null,null,null],mode='boot',returnMode='title',db,localFallback=false,saveQueue=Promise.resolve(),errorSave=false
const native=window.__TAURI__?.core?.invoke
let en=false,quality=1,sound=true
try{let prefs=JSON.parse(localStorage.getItem('ekumi.options')||'{}');en=!!prefs.en;sound=prefs.sound!==false;quality=[0,1,2].includes(prefs.quality)?prefs.quality:1}catch{}
const L=(pt:string,english:string)=>en?english:pt
function prefs(){try{localStorage.setItem('ekumi.options',JSON.stringify({en,quality,sound}))}catch{}document.documentElement.lang=en?'en':'pt-MZ'}
function requestValue(request){return new Promise((res,rej)=>{request.onsuccess=()=>res(request.result);request.onerror=()=>rej(request.error)})}
async function load(){
 if(!native)try{
  let req=indexedDB.open('ekumi',1);req.onupgradeneeded=()=>req.result.createObjectStore('saves')
  db=await requestValue(req)
 }catch{localFallback=true}
 for(let i=1;i<=3;i++){
  try{
   const data=native?await native('read_slot',{slot:i}):localFallback?localStorage.getItem('ekumi.'+i):await requestValue(db.transaction('saves').objectStore('saves').get(i))
   if(data){const s=JSON.parse(data);if(valid(s))slots[i]=s;else throw Error('invalid')}
  }catch{errorSave=true}
 }
}
function write(i,s){
 const data=JSON.stringify(s)
 if(native)return native('write_slot',{slot:i,data})
 if(localFallback)return localStorage.setItem('ekumi.'+i,data)
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('saves','readwrite')
  tx.oncomplete=()=>resolve(true);tx.onabort=()=>reject(tx.error);tx.onerror=()=>reject(tx.error)
  tx.objectStore('saves').put(data,i)
 })
}
function save(manual=false){
 game.updated=Date.now()
 const s=structuredClone(game),i=slot;slots[i]=s
 saveQueue=saveQueue.then(()=>write(i,s)).then(()=>{errorSave=false;if(manual)note(L('Partida guardada','Game saved'))}).catch(()=>{errorSave=true;note(L('Gravação indisponível. Exporta a partida.','Save failed. Export your game.'))})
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
function recover(){if(!free(game.x,game.z)){if(town())return townSpawn();game.x=inland()?-36:0;game.z=inland()?20:22;game.yaw=inland()?-pi/2:0}}
function targetText(){return waypoint>=0?L('Segue a linha amarela. Toca para rever a missão.','Follow the yellow line. Tap to review your mission.'):game.tracking?sideText():taskText()}
function actionText(i){
 if(endHere41())return game.reports===30?'M39 · '+title39():game.reports===31?'M40 · '+title40():endGoal41(game)[3]
 if((game.reports===28||game.reports===29)&&routeHere40())return game.reports===28?'M37 · '+title37():'M38 · '+title38();if(game.reports===27&&game.area===1&&i===0)return L('Safina · Cartas','Safina · Letters');if(game.area===5&&i===1&&submerged)return L("Fotografar","Take photo");if(town())return label(i);if(i===6)return hallName();if(i===8)return L('Recolher madeira','Collect timber');if(i===5||inland())return label(i);return [game.cargo?L('Amina · Encomenda','Amina · Delivery'):'Amina',game.cargo?L('Entregar à Celina','Deliver to Celina'):'Celina',label(2),game.parts===6?L('Entrar em casa','Enter home'):L('Construir','Build'),L('Miradouro','Lookout')][i]}
function exportSlot(i){
 const data=JSON.stringify(slots[i])
 if(native)return native('export_save',{data}).then(name=>note('Downloads / '+name)).catch(()=>note(L('Falha ao exportar','Export failed')))
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type:'application/json'}))
 a.href=url;a.download='EKUMI-'+i+'-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
}
let importSlot=0
by('importer').onchange=async e=>{
 let file=e.target.files[0],i=importSlot;e.target.value=''
 if(!file||!i||mode!=='slots')return
 try{
  if(file.size>65536)throw Error()
  let raw=JSON.parse(await file.text())
  if(!valid(raw))throw Error()
  let copy=fresh();for(let k of Object.keys(copy))copy[k]=raw[k]
  if(mode!=='slots'||slots[i]&&!confirm(L('Substituir esta partida?','Replace this save?')))return
  await saveQueue;await write(i,copy);slots[i]=copy;show('slots');note(L('Partida importada','Game imported'))
 }catch{note(L('Não foi possível importar esta partida.','Could not import this save.'))}
}

