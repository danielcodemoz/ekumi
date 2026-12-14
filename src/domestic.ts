// Domestic furniture belongs to the existing construction grid. Reserve counts
// belong to the save slot so editing or copying a shelf never moves its contents.
const cupboardKeys=['meals','meds','wood','clay','fibre']
const bagLimits=[20,20,12,6,6]
const reserveCount=bag=>bag.reduce((a,b)=>a+b,0)
function roomItems(){
 if(building||riding||swimming())return []
 const list=[],seen=new Map()
 for(const [x,y,z,type] of game.blocks){
  if(y!==0&&!(y===1&&deckCells.get(x*256+z)>>6===8&&deckLevel(game.x,game.z)>.85)||![11,13,14,17].includes(type))continue
  const dx=x-game.x,dz=z-game.z,d=Math.hypot(dx,dz)
  if(d>1.85||d>=(seen.get(type)??Infinity))continue
  // Sample the grid up to, but not including, the target piece.
  let clear=true
  for(let j=1;j<=16;j++){
   const u=Math.round(game.x+dx*j/16),v=Math.round(game.z+dz*j/16)
   if(u===x&&v===z)break
   if(busy.has(u*256+v)){clear=false;break}
  }
  if(clear)seen.set(type,d)
 }
 for(const [type,d] of seen){
  const title=type===17?L('Dormir','Sleep'):type===14?L('Abrir estante','Open shelf'):type===13?L('Descansar','Rest'):L('Comer à mesa','Eat at table')
  list.push({id:'room-'+type,title,d})
 }
 return list.sort((a,b)=>a.d-b.d)
}
function clockText(m=game.dayMinute){
 const digits=n=>String(Math.floor(n)).padStart(2,'0')
 return digits(m/60)+':'+digits(m%60)
}
function tickClock(dt){
 const g=game
 if(g.dayMinute<0)return
 const last=Math.floor(g.dayMinute)
 g.dayMinute=(g.dayMinute+dt)%1440
 if(last!==Math.floor(g.dayMinute)){
  const face=by('dayClock')
  if(face)face.textContent=clockText()
  setDistrictLight()
 }
}
function houseStatus(){
 const g=game
 return '<div class="homeStats">'+[L('Saúde','Health'),L('Energia','Energy'),L('Alimento','Food')].map((s,i)=>{
  const amount=Math.ceil([g.hp,g.energy,g.food][i])
  return '<div>'+s+' <b>'+amount+'%</b><i><em style="width:'+amount+'%"></em></i></div>'
 }).join('')+'</div>'
}
const cupboardLabels=()=>[L('Refeições','Meals'),L('Pensos','Dressings'),...supplyNames()]
const roomModes={17:'bedtime',11:'dining',13:'resting',14:'cupboard'}
function roomPage(n){
 const g=game
 if(!Object.values(roomModes).includes(n))return ''
 const heading='<div class="homeKicker">'+region()+(g.dayMinute>=0?' · '+clockText():'')+'</div>'
 const sheet=(title,content)=>panel(title,heading+content+btn('play',L('Voltar ao jogo','Back to game'),'full'),'center homeLife')
 if(n==='bedtime'){
  const names=[L('Amanhecer','Dawn'),L('Meio-dia','Noon'),L('Entardecer','Dusk'),L('Meia-noite','Midnight')]
  const choices=[360,720,1080,0].map((m,i)=>btn('room-wake'+i,'<span class="horizon sky'+i+'"><i></i></span><strong>'+clockText(m)+'</strong><small>'+names[i]+'</small>')).join('')
  return sheet(L('A que horas queres acordar?','When do you want to wake up?'),houseStatus()+
   '<div class="wakeGrid">'+choices+'</div><p class="mini">'+L('Dormir repõe a energia, recupera até 15 pontos de saúde e gasta 8 de alimento. Depois de acordares, cada segundo de exploração vale um minuto no jogo.','Sleep restores energy and up to 15 health for 8 food. After waking, every second of exploration advances the clock by one minute.')+'</p>'+
   (g.dayMinute<0?'':btn('room-regional',L('Voltar à luz habitual de cada zona','Restore local lighting'),'full')))
 }
 if(n==='cupboard'){
  const total=reserveCount(g.reserve)
  const item=(id,label,enabled)=>'<button data-act="room-'+id+'"'+(enabled?'':' disabled')+'>'+label+'</button>'
  const rows=cupboardKeys.map((key,i)=>'<div class="storageRow"><span>'+cupboardLabels()[i]+'</span><b>'+g[key]+'</b><b>'+g.reserve[i]+'</b>'+
   item('put'+i,L('Guardar','Store'),total<30&&g[key]>0)+item('take'+i,L('Retirar','Take'),g.reserve[i]>0&&g[key]<bagLimits[i])+'</div>').join('')
  return sheet(L('Estante','Shelf')+' · '+total+'/30','<div class="storageRow storageHead"><span>'+L('Artigo','Item')+'</span><span>'+L('Saco','Bag')+'</span><span>'+L('Casa','Home')+'</span></div>'+rows+
   '<p class="mini">'+L('Cada toque transfere uma unidade. Todas as tuas estantes partilham a mesma reserva. Se desmontares a última, basta colocar outra para recuperar o acesso.','Each tap moves one item. All shelves share this reserve. If you remove the last shelf, place another to regain access.')+'</p>')
 }
 if(n==='dining')return sheet(L('À mesa','At the table'),houseStatus()+
  '<p>'+L('Uma refeição à mesa repõe a energia e recupera até 60 pontos de alimento e 10 de saúde.','A sit-down meal restores energy, up to 60 food and 10 health.')+'</p>'+
  btn('room-eat',L('Comer da mochila','Eat from bag')+' · '+g.meals,'gold full')+
  (g.reserve[0]?btn('room-serve',L('Servir da reserva','Serve from storage')+' · '+g.reserve[0],'full'):''))
 return sheet(L('Pausa na cadeira','Take a seat'),houseStatus()+'<p>'+L('Recupera a energia sem gastar provisões nem mudar a hora.','Recover your energy without using supplies or changing the time.')+'</p>'+btn('room-rest',L('Descansar','Rest'),'gold full'))
}
function roomAct(a){
 const g=game
 if(mode==='play'&&roomModes[a]&&roomItems().some(c=>c.id==='room-'+a))return show(roomModes[a])
 const type=Object.keys(roomModes).find(k=>roomModes[k]===mode)
 if(!type||!roomItems().some(c=>c.id==='room-'+type))return
 function finish(msg){
  save();show('play');note(msg);chime(true)
 }
 if(mode==='cupboard'&&/^(put|take)[0-4]$/.test(a)){
  const i=Number(a.slice(-1)),key=cupboardKeys[i],put=a.startsWith('put')
  if(put?(g[key]<1||reserveCount(g.reserve)>=30):(!g.reserve[i]||g[key]>=bagLimits[i]))return
  const delta=put?1:-1
  g[key]-=delta;g.reserve[i]+=delta
  const scroll=document.querySelector('.homeLife')?.scrollTop||0
  save();show('cupboard')
  const el=document.querySelector('.homeLife')
  if(el)el.scrollTop=scroll
  tone(put?380:520,.07,.04)
  return
 }
 if(mode==='bedtime'){
  if(a==='regional'){
   g.dayMinute=-1;setDistrictLight()
   return finish(L('Luz regional reposta','Local lighting restored'))
  }
  if(!/^wake[0-3]$/.test(a))return
  if(g.food<=8)return note(L('Come antes de dormir.','Eat before sleeping.'))
  g.dayMinute=[360,720,1080,0][Number(a.slice(-1))]
  g.energy=100;tired=false;g.hp=Math.min(100,g.hp+15);g.food-=8
  setDistrictLight()
  return finish(L('Acordaste às ','You woke up at ')+clockText())
 }
 if(mode==='resting'&&a==='rest'){
  g.energy=100;tired=false
  return finish(L('Energia recuperada','Energy restored'))
 }
 if(mode==='dining'&&(a==='eat'||a==='serve')){
  if(g.food>=99&&g.hp>=100&&g.energy>=99)return note(L('Já estás bem. Guarda a refeição.','You are full. Save the meal.'))
  if(a==='serve'?!g.reserve[0]:!g.meals)return note(L('Sem refeições. Podes comprá-las nas lojas.','No meals. Buy some at the shops.'))
  if(a==='serve')g.reserve[0]--;else g.meals--
  g.food=Math.min(100,g.food+60);g.energy=100;g.hp=Math.min(100,g.hp+10);tired=false
  return finish(L('Refeição servida','Meal served'))
 }
}

