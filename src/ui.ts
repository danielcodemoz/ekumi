const logo='<svg class="emblem" viewBox="0 -16 241 74" aria-label="EKUMI"><path fill="#ffefcc" d="M0 4H4V0H43V13H16V21H38V34H16V42H43V55H4V51H0Z M49 0H65V19H69V14H74V9H79V4H84V0H99V6H94V12H89V18H84V23H79V30H84V35H89V41H94V46H99V55H82V50H77V45H72V40H67V36H65V55H49Z M104 0H120V38H124V42H134V38H138V0H154V43H150V49H144V55H114V50H108V44H104Z M161 55V0H176V5H181V11H186V17H191V11H196V5H201V0H216V55H200V26H196V32H191V39H186V32H181V26H177V55Z M223 0H239V55H223Z"/><path fill="#ffbf2d" d="M226 -16H236V-13H239V-6H236V-3H226V-6H223V-13H226Z"/></svg>'
const btn=(id,t,c='')=>'<button data-act="'+id+'" class="'+c+'">'+t+'</button>'
const weave='<div class="weave"></div>',back=()=>btn('back','‹ '+L('Voltar','Back')),money=()=>'<span class="coin">● '+game.coins+' MT</span>'
const panel=(title,body,cls='center')=>'<section class="panel '+cls+'">'+weave+'<h1>'+title+'</h1>'+body+'</section>'
const row=(...items)=>'<div class="row">'+items.join('')+'</div>'
const line=(name,v)=>'<div class="line"><strong>'+name+'</strong><div class="choices">'+v+'</div></div>'
const key=k=>'<kbd>'+k+'</kbd> '
const playLabel=()=>L('Começar a aventura','Start adventure')
const lang=()=>btn('lang',en?'PT · <u>EN</u>':'<u>PT</u> · EN','language')
// Title art uses original-image coordinates. All animated nodes leave the DOM on play.
const signs101={
 continue:'M7 3h10q3 0 3 4v9q0 2-2 2H6q-2 0-2-2V7q0-4 3-4ZM4 11h16M7 14h1m8 0h1M8 18l-4 4m12-4 4 4M9 6h6',
 new:'M2 6h20v4a2 2 0 0 0 0 4v4H2v-4a2 2 0 0 0 0-4ZM15 6v2m0 3v2m0 3v2M7 12h4m-2-2v4',
 slots:'M3 7h18v13H3ZM8 7V4h8v3M7 7v13m10-13v13',
 settings:'M9 3l1-1h4l1 3 2 1 3-1 2 4-2 2v2l2 2-2 4-3-1-2 1-1 3h-4l-1-3-2-1-3 1-2-4 2-2v-2L2 9l2-4 3 1 2-1ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 credits:'M12 2l3.1 6.4L22 9.5l-5 5 1.2 7-6.2-3.4-6.2 3.4L7 14.5l-5-5 6.9-1.1Z'
}
function departure101(action,name,first=false){
 const icon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="'+signs101[action]+'"/></svg>'
 return btn(action,icon+'<span>'+name+'</span>',first?'lit':'')
}
const station101='<div aria-hidden="true" class="platform101"><div class="vista101">'+
 '<div class="dial101"><i></i><i></i><i></i></div><div class="mist101"></div>'+
 '<div class="express101"><svg viewBox="0 0 260 134" fill="none">'+
 '<path fill="#2f313c" d="M10 27L56 17 256 82V104L55 130 4 120Z"/><path fill="#14504e" d="M9 22L55 18 256 82V100L55 120 4 111Z"/>'+
 '<path fill="#ecb976" d="M8 31L54 26 256 84V97L54 102 7 94Z"/><path fill="#312239" d="M12 39L51 36 50 60H11Z"/>'+
 '<path fill="#fa923b" d="M61 39L250 84V91L60 68Z"/><path stroke="#302839" stroke-width="5" d="M81 39V77M105 46V80M125 51V80M143 56V84M159 58V86M173 68V89M186 68V91M198 68V96M209 72V96M220 76V96M230 78V95"/>'+
 '<path fill="#0f4647" d="M6 74H53V99H6Z"/><path stroke="#fdbc52" stroke-width="3" d="M4 103L53 112 248 99"/><g fill="#fff0a2"><circle cx="15" cy="86" r="5"/><circle cx="44" cy="86" r="5"/><circle cx="32" cy="27" r="5"/></g></svg></div>'+
 '<i class="lamp101"></i><i class="dust101"></i></div></div>'
function menu(){
 const recent=lastSlot44()
 const station=recent?region(slots[recent].area):'Entreáguas'
 return station101+'<main class="board101"><div class="name101">'+logo+weave+
 '<div>'+L('A Carruagem Zero','Carriage Zero')+'</div></div><div class="flaps101">'+
 (recent?departure101('continue',L('Continuar','Continue'),true):'')+
 departure101('new',L('Novo jogo','New game'),!recent)+
 departure101('slots',L('Partidas','Saved games'))+departure101('settings',L('Definições','Settings'))+
 departure101('credits',L('Créditos','Credits'))+'</div><div class="stop101">'+station+' &nbsp;·&nbsp; 05h17</div></main>'+
 lang()+'<div class="where version101">v1.0.1</div>'
}
function album101(){
 return '<div class="prints101" aria-hidden="true">'+['Beira','Maputo · CFM','Inhambane'].map(name=>'<figure><div></div>'+name+'</figure>').join('')+'</div>'
}
const tuner101='<div aria-hidden="true" class="tuner101"><i></i><div><b>RÁDIO MARÉ</b><span>88 · 92 · 96 · 100 · 104 · 108</span></div><i></i></div>'
const island101='<div class="island101" aria-hidden="true"><span>EKUMI &nbsp; · &nbsp; 05h17</span><i></i></div>'
// A single distant horn, only within the title screen after a user gesture.
let platformSound101=null
function hush101(){
 if(!platformSound101)return
 for(const source of platformSound101){source.stop();source.disconnect()}
 platformSound101=null
}
function arrive101(){
 if(mode!=='title'||!ctx||!ambience47||!ambientVol||!audible47()||platformSound101)return
 platformSound101=[]
 const now=ctx.currentTime
 for(const hz of [291,368,437]){
  const source=ctx.createOscillator(),g=ctx.createGain()
  source.frequency.setValueAtTime(hz,now)
  source.frequency.linearRampToValueAtTime(hz*.983,now+1.8)
  g.gain.setValueAtTime(0,now)
  g.gain.linearRampToValueAtTime(.016,now+.18)
  g.gain.exponentialRampToValueAtTime(.0001,now+1.8)
  source.connect(g).connect(ambience47);source.start(now);source.stop(now+1.82)
  platformSound101.push(source)
 }
}
addEventListener('blur',hush101)
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush101()})
addEventListener('keydown',e=>{
 if(mode!=='title'||album49||e.altKey||e.ctrlKey||e.metaKey)return
 if(!['ArrowDown','ArrowUp'].includes(e.key))return
 e.preventDefault()
 const rows=Array.from(ui.querySelectorAll('.board101 button'))
 const pos=rows.indexOf(document.activeElement)
 if(rows.length)rows[pos<0?0:(pos+(e.key==='ArrowDown'?1:-1)+rows.length)%rows.length].focus()
 arrive101()
})

function choices(k,a){return a.map((v,i)=>btn(k+i,v,game[k]===i?'on':'')).join('')}
function colors(k,a){return a.map((v,i)=>'<button aria-label="'+(k==='shirt'?L('Camisola','Shirt'):L('Tom de pele','Skin tone'))+' '+(i+1)+'" class="check '+(game[k]===i?'chosen':'')+'" style="background:#'+v.toString(16).padStart(6,'0')+'" data-act="'+k+i+'"></button>').join('')}
let createRot=.35
let writing=0
function speech(txt){return '<p class="speech" role="status"><span>'+txt+'</span></p>'}
function startLine(){
 mouth57=0
 let el=document.querySelector('.speech span')
 if(!el)return
 const full=el.textContent
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 let pos=0,hold=0;el.textContent=''
 function finish(){clearInterval(writing);mouth57=0;el.textContent=full}
 el.parentElement.onclick=finish
 writing=setInterval(()=>{
  if(hold>0){hold--;return}
  const start=pos
  pos+=2
  if(mode==='streetChat'){
   if(/[.!?…,:;]/.test(full[start]))pos--
   const fragment=full.slice(start,pos)
   if(/[.!?…,:;]/.test(fragment))hold=/[,:;]/.test(fragment)?3:5
   mouth57=viseme57(fragment)
  }
  el.textContent=full.slice(0,pos)
  if(pos>=full.length)finish()
 },38)
}
function volumeRow(title,id,v){
 return '<label class="line">'+title+'<input aria-label="'+title+'" type="range" min="0" max="100" value="'+Math.round(v*100)+'" data-volume="'+id+'"></label>'
}
ui.oninput=e=>{
 let el=e.target
 if(!el.dataset.volume)return
 let v=Number(el.value)/100
 if(el.dataset.volume==='music')musicVol=v
 if(el.dataset.volume==='sea')ambientVol=v
 if(el.dataset.volume==='fx')effectsVol=v
 setMix()
 try{localStorage.setItem('ekumi.levels',JSON.stringify([musicVol,ambientVol,effectsVol]))}catch{}
}
function options45(){
 const toggle=(id,value)=>btn(id,value?L('Sim','Yes'):L('Não','No'),value?'on':'')
 return line(L('Texto maior nos menus','Larger menu text'),toggle('read45',read45))+
 line(L('Câmara estável','Steady camera'),toggle('steady45',steady45))+
 line(L('Sensibilidade da câmara','Look sensitivity'),[L('Baixa','Low'),L('Normal','Normal'),L('Alta','High')].map((v,i)=>btn('rate45'+i,v,[.6,1,1.45][i]===lookRate45?'on':'')).join(''))
}
function show(next){
 if(next!=='title')hush101()
 const sameMenu=mode==='settings'&&next==='settings'
 const oldScroll=sameMenu?document.querySelector('.panel')?.scrollTop:0
 const focusId=sameMenu?document.activeElement?.dataset?.act:''
 ui.classList.toggle('steady45',steady45)
 ui.classList.toggle('read45',read45)
 since44=0
 if(next!=='round42')round42=null
 if(next==='title'||next==='create'){lead42=null;reset48()}
 if(river41&&next!=='end41'){clearGroup(river41.root);river41=null}
 hideLife40()
 if(mode==='mpArchive')stopArchive()
 if(mode==='mpBus'&&next!=='mpBus')mpFinishBus()
 if(next.startsWith('mp'))by('note').className=''
 if(mode==='fishing'&&next!=='fishing')endCast()
 if(mode==='play'&&next!=='play')chip=null
 if(next==='play'&&game.hp<=0)next='fainted'
 if(['voyage','scope','race'].includes(mode)&&mode!==next)closeLagoon()
 if(['voyage','scope','race','guideSea','shoreJob','rings','net','glassEnd','reefQuiz'].includes(next))by('note').className=''
 if(mode==='ckDrive'&&next!=='ckDrive'){keys.clear();stickId=null;joyX=joyY=0}
 if(next.startsWith('ck'))by('note').className=''
 if(mode==='sixShow'&&next!=='sixShow')stopSix()
 if(['xxDemo','xxElisa','xxSeed','xxFair','xxPlot','xxPack','xxPaper','xxDriver','xxRead','passage','sixShow','bandSeats','bandCase','icePlan','luzia','mxDesk','mxCall','mxBag'].includes(next))by('note').className=''
 if(mode==='recital'&&next!=='recital')finishRecital()
 if(['recital','giantView','musicRoom','pierPlate','pierScore','restOrder','whaleChoice','giantQuiz','seaPrivacy','verseDesk'].includes(next))by('note').className=''
 const leavingConcert=mode==='concert'&&next!=='concert'
 if(mode==='play'&&['macuti','project','celia','choir','studioVan','radio','station'].includes(next))by('note').className=''
 if(mode==='penalties'&&next!=='penalties')leavePitch()
 sleeves.visible=cockpit.visible=anchorGlow.visible=blueGhost.visible=false
 if(next==='create'||next==='title'||next==='sailing')for(const o of [...kits,...props])o.visible=false
 ui.classList.remove('scenic');outline.visible=false;previousAim=''
 clearInterval(writing);if(next==='map'&&mode!=='map')chosen=destination();lastRadar=-1
 if(['create','title','sailing'].includes(next))envelope.visible=false
 if(mirror39&&next!=='fitting')closeMirror39()
 cancelMotion();mode=next
 if(inRoom47()&&mode!=='arcade'){streetRoom.seek=-1;streetRoom.still47=true}
 if(!inRoom47())tuned47=0
 if(leavingConcert)curtain()
 let html='',s=game
 document.documentElement.lang=en?'en':'pt-MZ'
 if(next==='title'){html=menu();if(!native&&location.protocol.startsWith('http'))window.dispatchEvent(new Event('ekumi-title'))}
 else if(next==='fitting')html=mirrorPage39()
 else if(next==='create'){
  rebuildHero(s)
  html=panel(L('Cria a tua personagem','Create your character'),
   island101+line(L('Nome','Name'),choices('nickname',['Mika','Nélia','Isac','Yasmin']))+
   line(L('Modelo','Model'),choices('model',[L('Rapaz','Male'),L('Rapariga','Female')]))+
   line(L('Tom de pele','Skin tone'),colors('skin',skins))+
   line(L('Penteado','Hair'),choices('hair',[L('Curto','Short'),L('Puff','Puff'),L('Tranças','Braids'),L('Dois puffs','Twin puffs')]))+
   line(L('Camisola','Shirt'),colors('shirt',shirts))+
   row(btn('rotate','↻ '+L('Rodar','Rotate')),back())+btn('begin',playLabel()+' →','gold full'),'right')
 }else if(next==='play'){
  let title=waypoint>=0?region()+' · '+spotName(waypoint):s.tracking?localCode(s.side-1)+' · '+localStories()[s.side-1][0]:chapter()
  html='<button class="hud task trail" data-act="'+(s.tracking?'l-jobs':'guidebook')+'">'+title+'<small>'+targetText()+'</small><span>'+L('Pista','Hint')+' ›</span></button><button class="hud cash" data-act="l-phone" title="'+(s.phone?L('Celular','Phone'):L('Loja','Shop'))+'">'+money()+(meter44?'<span id="fps44">… FPS</span>':'')+'<small>'+key('P')+(s.dayMinute>=0?'<span id="dayClock">'+clockText()+'</span>':s.phone?L('Celular','Phone'):L('Loja','Shop'))+'</small></button><div class="marker" id="pin" aria-hidden="true">◆</div>'+
  '<button class="navDial" data-act="map" aria-label="'+L('Mapa','Map')+'"><canvas id="radar" width="320" height="320"></canvas><span id="range"></span></button><div class="keys">'+btn('book',key('J')+L('Diário','Journal'))+btn('bag',key('I')+L('Mochila','Bag')+(s.cargo?' · 2':''))+'<button data-act="pause" aria-label="'+L('Pausa','Pause')+'">Ⅱ</button>'+'</div><div class="modes">'+(building?'':'<button id="board" data-act="vehicle"></button>')+btn('view',key('V')+(s.first?'3P':'1P'))+(building?'':btn('freebuild',key('G')+L('Blocos','Blocks')))+'</div><div class="contextDock"><button hidden class="gold" id="prompt" data-act="interact"></button><button hidden id="moreActions" data-act="more" aria-label="'+L('Mais acções','More actions')+'"></button></div><div class="touch" id="stick"><i></i></div>'+(riding?brakeControl():building?'':'<button id="jumpKey" data-act="jump">'+L('Saltar','Jump')+'</button>')
  if(!building)html+='<button hidden id="depth" class="rise gold" data-act="l-depth">'+key('C')+(submerged?L('Subir','Surface'):L('Mergulhar','Dive'))+'</button><output id="speedo" hidden></output>'
  if(!building)html+='<button data-act="l-conduct" class="reputation">'+L('Respeito','Respect')+' '+trustScore()+'<i><b style="width:'+trustScore()+'%"></b></i></button>'
  html+=vitalHUD()
  if(lead42&&!building)html+='<button id="street42" data-act="rua-guide" style="position:fixed;z-index:2;top:24%;left:50%;transform:translateX(-50%);padding:7px 12px;background:#133f40ee;border:1px solid #ffcd68;color:white;font-size:13px"><b style="display:inline-block;color:#ffcd68;font-size:19px;margin-right:9px">↑</b><span></span></button>'
  if(building)html+=buildBar()
  if(s.seconds<12&&!building&&s.area!==2)html+='<div class="help">W A S D · '+L('Andar · E Interagir · F Veículos · Q Acções','Move · E Interact · F Vehicles · Q Actions')+'</div>'
 }else if(next==='build'){
  const pieces=[L('Piso','Floor'),L('Parede','Wall'),L('Fachada','Front'),L('Telhado','Roof')]
  html='<div class="hud task">'+L('Construir','Build')+' · '+s.parts+'/6<small>'+pieces[[0,1,1,1,2,3][s.parts]]+'</small></div><div class="hud cash">'+money()+'</div><div class="bottom panel">'+(s.parts===0?'<small>'+L('Clica na grelha para escolher o centro.','Click the grid to choose the centre.')+'</small>':'')+row(btn('put',L('Colocar','Place'),'gold'),btn('turn',key('R')+L('Rodar','Rotate')),btn('undo',key('Z')+L('Desfazer','Undo')),btn('exitbuild',L('Sair','Exit')))+'</div>'
 }else{
  html=['slots','previous44','credits'].includes(next)||next==='settings'&&returnMode==='title'?'<div class="back"></div>':''
  html+=(['sailing','penalties','fishing','arcade','concert','voyage','scope','race','recital','giantView','passage','sixShow','xxDemo','ckDrive','ckFlow','mpBus'].includes(next)?'':'<div class="dim"></div>')+(next==='quick'?quickPage():roomPage(next)||toolPanel(next)||parcelPanel(next)||visitPage(next)||dailyPage(next)||shopPage(next)||workPage(next)||fleetPage(next)||activityPage(next))
  if(next==='credits')html+=album101()+panel(L('Créditos','Credits'),'<h2>EKUMI · 1.0.1 · '+L('Actos I a V','Acts I to V')+'</h2><p>Daniel Marcos · DanielPro</p><p>♫ &nbsp; Maré da Ilha &nbsp; · &nbsp; EKUMI</p><p>'+L('Uma aventura inspirada na Ilha de Moçambique. O mapa é uma interpretação livre.','An adventure inspired by Ilha de Moçambique. The map is an artistic interpretation.')+'</p><p class="mini">Fantozzi · Footsteps · CC0<br>Three.js r160 · MIT · © 2010–2023 Three.js Authors</p>'+back())
  if(next==='slots')html+=listSlots44()
  if(next==='previous44')html+=previousPage44()
  if(next==='settings')html+=panel(L('Definições','Settings'),tuner101+line(L('Idioma','Language'),btn('pt','Português',!en?'on':'')+btn('en','English',en?'on':''))+line(L('Gráficos','Graphics'),[L('Leves','Low'),L('Médios','Medium'),L('Altos','High')].map((t,i)=>btn('quality'+i,t,i===quality?'on':'')).join(''))+weatherMenu38()+lightMenu43()+options45()+line(L('Fauna','Wildlife'),btn('peace44',peace44?L('Pacífica','Peaceful'):L('Normal','Normal'),peace44?'on':''))+line(L('Mostrar FPS','Show FPS'),btn('meter44',meter44?L('Sim','Yes'):L('Não','No'),meter44?'on':''))+line(L('Som','Sound'),btn('sound',sound?L('Ligado','On'):L('Desligado','Off')))+volumeRow(L('Música','Music'),'music',musicVol)+volumeRow(L('Ambiente','Ambience'),'sea',ambientVol)+volumeRow(L('Efeitos','Effects'),'fx',effectsVol)+'<p class="mini">'+controlHelp()+' '+L('WASD ou setas para andar. Shift corre e Espaço salta. Arrasta para olhar. C mergulha ou sobe. V muda a vista e H oculta o painel. G abre a construção, onde Q mostra as ferramentas.','WASD or arrows to move. Shift runs and Space jumps. Drag to look. C dives or surfaces. V switches views and H hides the HUD. G opens build mode, where Q shows tools.')+'</p>'+back())
  if(next==='pause')html+=panel(L('Pausa','Paused'),'<p>'+money()+' · '+Math.floor(s.seconds/60)+' min</p>'+btn('play',L('Continuar','Continue'),'full gold')+row(btn('save',L('Guardar','Save')),btn('export'+slot,L('Exportar','Export')))+row(btn('settings',L('Definições','Settings')),btn('reset',L('Voltar ao cais','Return to pier')))+btn('leave',L('Guardar e ir ao menu','Save and quit to menu'),'full'))
  if(next==='map')html+=panel(region(),mapView(),'center mapbox')
  if(next==='bag')html+=panel(L('Mochila','Bag'),row(btn('z-pack',L('Provisões','Supplies')),btn('w-craft',L('Fabricar','Craft')),btn('shop-closet',L('Roupa','Clothing')))+btn('l-equipment',L('Utensílios','Tools'),'full')+line(L('Saldo','Balance'),money())+(s.stalls65.some(f=>f.owned)?line(L('Caixas das lojas','Shop tills'),(till65(s,0)+till65(s,1))+' MT'):'')+line(L('Cestos de manga','Mango baskets'),s.cargo?'2':s.harvest===2?'1':'0')+(s.boats60||s.boards60>=0?line(L('Maré Viva','Maré Viva'),s.boats60+'/3 · '+prices60())+'<p class="mini">'+goal60()+'</p>':'')+line(L('Peixes vendidos','Fish sold'),s.catchCount)+line(L('Madeira recolhida','Timber collected'),s.beach)+line(L('Entregas concluídas','Deliveries completed'),s.jobs)+line(L('Peças disponíveis','Building pieces'),s.bought?6-s.parts:0)+(s.blue?'<p>'+L('Cor · Azul do Índico','Colour · Indian Ocean blue')+'</p>':'')+'<p>'+targetText()+'</p>'+btn('roam',s.roam?L('Mostrar missão','Track quest'):L('Explorar sem missão','Explore freely'),'full')+row(back(),btn('map',L('Ver no mapa','View map'),'gold')))
  if(next==='amina')html+=panel('Amina · '+L('Cais','Pier'),speech(L('O vento atrasou a entrega da Celina. Podes ir de barco ao continente? A Safina guardou dois cestos de manga no pomar. Traz os dois para o mercado da Ilha.','The wind delayed Celina’s delivery. Can you take the boat to the mainland? Safina has two baskets of mangoes at the orchard. Bring both to the island market.'))+row(btn('play',L('Agora não','Not now')),btn('accept',L('Aceitar · 150 MT','Accept · 150 MT'),'gold')),'dialog')
  if(next==='celina')html+=panel('Celina · '+label(1),speech(s.jobs>1?L('Vieram mesmo a tempo! Aqui tens mais 150 MT.','Just in time! Here’s another 150 MT.'):L('Que mangas bonitas! Aqui tens os teus 150 MT. Vais construir casa? A Lina tem os materiais na oficina, ao fundo da rua.','Beautiful mangoes! Here’s your 150 MT. Building a house? Lina has supplies at the workshop down the street.'))+row(money(),btn('play',L('Continuar','Continue'),'gold')),'dialog')
  if(next==='marketTalk')html+=panel('Celina · '+label(1),speech(s.jobs?L('Já viste a luz na fortaleza? Vai até lá antes de escolheres a cor da porta.','Have you seen the light at the fortress? Go there before choosing a colour for your door.'):L('Estás à procura de trabalho? A Amina está no cais, perto dos cestos de manga.','Looking for work? Amina is on the pier by the mango baskets.'))+btn('play',L('Até já','See you'),'gold full'),'dialog')
  if(next==='reminder')html+=panel('Amina · '+label(0),speech(L('Segue a rua junto ao mar. A banca da Celina é a do toldo amarelo.','Follow the street along the sea. Look for Celina’s yellow canopy.'))+btn('play',L('Até já','See you'),'gold full'),'dialog')
  if(next==='shop'||next==='builderTalk')html+=panel('Lina · '+label(2),'<h2>'+L('A primeira casa','Your first home')+'</h2><p>'+L('Piso, três paredes, fachada e telhado.','Floor, three walls, front and roof.')+'</p>'+line(L('Saldo','Balance'),money())+(s.bought?line(L('Peças disponíveis','Parts available'),6-s.parts):line(L('Materiais','Materials'),'600 MT')+line(L('Saldo final','Final balance'),(s.coins-600)+' MT'))+(s.bought?'':row(btn('supply',L('Fabricar','Craft')),btn('buy',L('Comprar','Buy'),'gold')))+row(closeCard(),s.modelStep<3?btn('model',L('Maquete grátis','Free model')):btn('mark',L('Ver símbolo','View symbol'))))
  if(next==='home')html+=panel(L('Já tens casa na Ilha!','You have a home on the island!'),'<p>'+L('Este é o teu novo ponto de regresso. Podes continuar a explorar e consultar o diário.','This is your new home base. Keep exploring and check the journal.')+'</p>'+row(btn('play',L('Explorar','Explore'),'gold'),btn('leave',L('Guardar e sair','Save and exit'))))
 }
 if(next==='play'&&arrival46&&!building)html+=arrival46
 arrival46=''
 ui.classList.toggle('exchange57',!!conversation57())
 ui.dataset.screen=next
 ui.innerHTML=html
 if(next==='title')arrive101()
 if(sameMenu){
  const panel45=document.querySelector('.panel')
  if(panel45){
   panel45.scrollTop=oldScroll||0
   const active=Array.from(panel45.querySelectorAll('button')).find(b=>b.dataset.act===focusId)
   if(active){active.focus({preventScroll:true});active.scrollIntoView({block:'nearest'})}
  }
 }
 startLine();setMix();if(next==='map')displayAtlas()
 if(hero&&next!=='phone')hero.root.visible=next==='sailing'||next!=='build'&&(!building&&!game.first||next==='create')
 homePreview.visible=next==='build'
 if(next==='create')relight()
 if(next==='quick')document.querySelector('.quick button')?.focus({preventScroll:true})
 orchardGifts.forEach((gift,j)=>gift.visible=!!s&&s.area===1&&s.aid36===j+1&&next!=='create')
 assemblySeats.visible=!!s&&s.area===2&&s.leg32>=3&&next!=='create'
 if(next==='play'){luggage.visible=!s.bagFound;refreshWorld();delivery.visible=s.jobs>0;updateHints()}
 fit()
}
function start(i){
 // The portrait preview uses the island regardless of the saved district.
 if(mode==='create')mode='boot'
 resetTransient();eyeArea45=-1;zoom=zoomGoal45=5.15
 park();surfaceNow()
 waypoint=-1;stomp=speedBlend=step=footTimer=0; slot=i;game=structuredClone(slots[i]);building=false;tilt=game.first?.1:.29;rebuildBlocks();rebuildHero(game);hero.root.rotation.y=pi-game.yaw;jump=lift=walkMix=0;drawHome(game);riding=false;relight();recover();align46();show('play');if(game.legacy){advance(0);show('legacy')}
}
function interact(){
 const shop=streetDoor();if(shop>=0)return openStreet(shop)
 if(nearDoor()&&!riding)return workAct('door')
 return interactStory()
}
function interactStory(){
 const s=game,i=nearest();if(waypoint===i)waypoint=-1
 if(i<0)return note(targetText())
 if(endHere41()){dismount();return show('end41')}
 if(routeHere40()){dismount();return show(s.reports===28?'route37':'studio38')}
 if(s.reports===27&&s.area===1&&i===0){dismount();return show('mail36')}
 if(s.reports===26&&s.area===0&&pier35Here()){dismount();return show('pier35')}
 if(i===hallIndex()){dismount();return openStreet(12)}
 if(i===8&&!town())return localAction(6)
 if(town()&&i===6){dismount();return show('business')}
 if(town())return townAction(i)
 if(i>=5||inland())return localAction(i)
 if(i<3)hero.root.rotation.y=Math.atan2(people[i].root.position.x-game.x,people[i].root.position.z-game.z)
 if(i===0)return aminaTalk()
 if(i===1){
  if(!s.cargo){
   if(s.jobs&&!s.answer)return show('receipt')
   if(!s.stall)return show('stall')
   return show('marketTalk')
  }
  return finishDelivery()
 }
 if(i===2){
  if(s.bought)return show('builderTalk')
  show('shop')
 }
 if(i===3){
  if(!s.bought)return note(L('Compra os materiais na oficina.','Buy supplies at the workshop.'))
  if(s.parts===6){s.entered=true;save();chime(true);return show('home')}
  s.x=0;s.z=-18.52;s.yaw=0;drawHome(s,true);show('build')
 }
 if(i===4){
  s.blue=true;drawHome(s);save();chime(true);if(!s.blueMark)return show('fortCode');show('play');note(L('Porta desbloqueada · Azul do Índico','Door unlocked · Indian Ocean blue'))
 }
}
function editBuild(action){
 if(mode!=='build')return
 let s=game
 if(action==='put'){s.parts++;hammer()}
 if(action==='turn')s.turn=(s.turn+1)%4
 if(action==='undo')s.parts=Math.max(0,s.parts-1)
 drawHome(s,true);save()
 if(s.parts===6||action==='exitbuild'){
  if(s.parts===6){[s.x,s.z]=door(s);s.yaw=-s.turn*pi/2;chime(true);note(L('Casa pronta! Usa E junto à porta.','House complete! Press E at the door.'))}
  recover();show('play')
 }else show('build')
}
function act(a){
 if(importing44)return
 if(a==='play'&&managing65())save()
 if(mode==='settings'&&(a==='read45'||a==='steady45'||/^rate45[012]$/.test(a))){
  if(a==='read45')read45=!read45
  else if(a==='steady45')steady45=!steady45
  else lookRate45=[.6,1,1.45][Number(a.slice(-1))]
  prefs();return show('settings')
 }
 if(mode==='settings'&&(a==='peace44'||a==='meter44')){
  if(a==='peace44')peace44=!peace44
  else meter44=!meter44
  prefs();return show('settings')
 }
 if(mode==='fainted'&&a!=='z-revive')return
 if(mode==='quick'&&a.startsWith('near-')){
  show('play');return useNearby(a.slice(5))
 }
 if(a.startsWith('rua-'))return act42(a.slice(4))
 if(a.startsWith('room-'))return roomAct(a.slice(5))
 if(a.startsWith('b-'))return builderAction(a.slice(2))
 if(a.startsWith('hall-'))return visitAct(a.slice(5))
 if(a.startsWith('z-'))return dailyAct(a.slice(2))
 if(a.startsWith('job-'))return act80(a.slice(4))
 if(a.startsWith('flat-'))return act75(a.slice(5))
 if(a.startsWith('firm-'))return firmAct65(a.slice(5))
 if(a.startsWith('dock-'))return act60(a.slice(5))
 if(a.startsWith('shop-'))return shopAct(a.slice(5))
 if(a==='light-switch')return switchLight()
 if(a.startsWith('w-'))return workAct(a.slice(2))
 if(a.startsWith('car-'))return fleetAct(a.slice(4))
 chime()
 if(a.startsWith('end-'))return endAction41(a.slice(4))
 if(a.startsWith('rota-'))return routeAct40(a.slice(5))
 if(a.startsWith('mail36-'))return mail36Action(a.slice(7))
 if(a.startsWith('pier35-'))return pier35Action(a.slice(7))
 if(a.startsWith('radio34-'))return radio34Action(a.slice(8))
 if(a.startsWith('hall33-'))return hall33Action(a.slice(7))
 if(a.startsWith('home32-'))return returnAction32(a.slice(7))
 if(a.startsWith('mp-'))return mpAct(a.slice(3))
 if(a.startsWith('mt-'))return mtAct(a.slice(3))
 if(a.startsWith('ck-'))return ckAct(a.slice(3))
 if(a.startsWith('xx-'))return xaiAct(a.slice(3))
 if(a.startsWith('mx-'))return maxixeAct(a.slice(3))
 if(a.startsWith('ih-'))return pierAct(a.slice(3))
 if(a.startsWith('sea-'))return lagoonAct(a.slice(4))
 if(a.startsWith('bay-'))return bayAct(a.slice(4))
 if(a.startsWith('br-'))return beiraAct(a.slice(3))
 if(a.startsWith('d-'))return dondoAct(a.slice(2))
 if(a.startsWith('m-'))return manicaAct(a.slice(2))
 if(a.startsWith('l-'))return lifeAct(a.slice(2))
 if(['openCase','collect','surface','dive','photoHelp'].includes(a)||a.startsWith('solve'))return northAct(a)
 if(a.startsWith('q-'))return questAction(a.slice(2))
 let s=game,k=parseInt(a.slice(-1)),cmd=a.slice(0,-1)
 if(cmd==='paint'){materialIndex=game.belt*9+k;return show('play')}
 if(/^mark[0-9]+$/.test(a)){chosen=Number(a.slice(4));return show('map')}
 if(['model','hair','shirt','skin','nickname'].includes(cmd)){
  s[cmd]=k;if(cmd==='model'){s.hair=k;s.shirt=k}
  return show('create')
 }
 if(mode==='settings'&&cmd==='sky'&&[0,1,2].includes(k)){
  look43=k
  try{localStorage.setItem('ekumi.light',String(k))}catch{}
  setDistrictLight();return show('settings')
 }
 if(cmd==='climate'&&[0,1,2].includes(k)){climate38=k;try{localStorage.setItem('ekumi.climate',String(k))}catch{}return show('settings')}
 if(cmd==='quality'){quality=k;prefs();return show('settings')}
 if(['prior','backup','restore','raw','retry'].includes(cmd))return slotAction44(cmd,k)
 if(cmd==='export')return exportSlot(k)
 if(cmd==='import'){if(mode!=='slots'||records44[k].dirty||records44[k].reason==='read')return;importSlot=k;return by('importer').click()}
 if(cmd==='resume')return slots[k]&&!records44[k].locked?start(k):show('slots')
 if(cmd==='replace'){if(!confirm(L('Começar outra partida neste espaço? Ao iniciar, perdes a anterior.','Start over in this slot? Starting will replace your old save.')))return;return act('fresh'+k)}
 if(cmd==='fresh'||a==='new'){
  const target=cmd==='fresh'?k:[1,2,3].find(j=>!slots[j]&&!records44[j].locked&&!records44[j].dirty)
  if(!target||records44[target]?.locked||records44[target]?.dirty){show('slots');return note(L('Escolhe um espaço. Exporta uma cópia antes de recomeçar.','Select a slot. Export a copy before starting over.'))}
  slot=target;park();surfaceNow();game=fresh();building=false;rebuildBlocks();createRot=.35;drawHome(game);return show('create')
 }
 switch(a){
 case 'continue':{const recent=lastSlot44();return recent?start(recent):show('slots')}
 case 'lang':en=!en;refreshStreetSigns();refreshWords();cityPlaques.forEach(update=>update());prefs();return show('title')
 case 'en':case 'pt':en=a==='en';refreshStreetSigns();refreshWords();cityPlaques.forEach(update=>update());prefs();return show('settings')
 case 'sound':sound=!sound;initSound();prefs();return show('settings')
 case 'settings':returnMode=mode;return show(a)
 case 'back':return show(mode==='settings'?returnMode:['bag','map'].includes(mode)?'play':'title')
 case 'rotate':createRot+=pi/2;return
 case 'begin':signal();save();chime(true);start(slot);advance(0);return show('arrival')
 case 'interact':return useNearby()
 case 'jump':return requestJump()
 case 'vehicle':return vehicleAction()
 case 'more':return show('quick')
 case 'track':return followStory()
 case 'stay':s.legacy=false;return keep()
 case 'prologue':s.legacy=false;s.roam=false;return s.area===2?keep():travel(2)
 case 'recap':if(!s.trust&&s.jobs){Object.assign(s,{legacy:false,roam:false,clock:true,bagFound:true,trust:1,met:true,stall:true});return keep(s.answer?'guidebook':'receipt')}return show('book')
 case 'accept':if(s.jobs||s.request||s.cargo||!s.trust||!s.stall||!s.met)return aminaTalk();s.request=true;s.met=true;s.roam=false;waypoint=-1;save();return show('play')
 case 'fish':return startCast()
 case 'pull':return reelFish()
 case 'sail':return embark()
 case 'skip':return arrive()
 case 'harvest':if(s.jobs||!s.request||s.cargo||s.harvest)return show('guidebook');s.harvest=1;waypoint=-1;save();return show('play')
 case 'view':building=false;s.first=!s.first;tilt=s.first?.08:.29;save();return show('play')
 case 'roam':s.tracking=false;s.roam=!s.roam;waypoint=-1;save();return show('play')
 case 'freebuild':return toggleBuilding()
 case 'addCube':return changeBlock(false)
 case 'delCube':return changeBlock(true)
 case 'buy':if(s.coins<600)return note(L('Faltam meticais. Podes fabricar ou usar a maquete.','Not enough cash. Try crafting or the model.'));if(!s.bought&&s.coins>=600){s.bought=true;s.coins-=600;save();chime(true)}return show('play')
 case 'streetRoute':chosen=6;return act('orient')
 case 'orient':{
  if(!s.tracking&&chosen===locationIndex()&&mission()[0]<=40)return followStory()
  waypoint=chosen;lastRadar=-1
  const path=findRoute(chosen),[x,z]=path[1]||locations()[chosen]
  s.yaw=Math.atan2(x-s.x,s.z-z);return show('play')
 }
 case 'reset':returnToPier();clearEntry();align46();return keep()
 case 'save':return save(true)
 case 'leave':save();return show('title')
 case 'put':case 'turn':case 'undo':case 'exitbuild':return editBuild(a)
 case 'pause':save();return show('pause')
 default:return show(a)
 }
}
ui.onclick=e=>{let b=e.target.closest('[data-act]');if(b)act(b.dataset.act)}

