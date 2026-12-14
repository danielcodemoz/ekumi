// Chókwè. The duplicate at 07h40 is the lead brought from Xai-Xai.
const ckStops=[[-6.84,84],[-12.72,84],[-8.9,93.93],[6.48,84],[12.58,84],[0,98]]
const ckExtras=[[-5.17,65.63],[-12.53,65.63],[5.17,65.63],[12.53,65.63],[6.37,94],[0,62.5],[12.59,94]]
const ckWater=1<<22,ckBrand=1<<23
function ckDefaults(){return {dishes:0,bulletin:0,teams:0,cloudPhoto:false,turns:'',emblem:0,fairs:0,riceLoad:0}}
const ckDry=s=>s.length===6&&new Set(s.slice(0,3)).size===3&&new Set(s.slice(3)).size===3&&s[0]==='A'&&s[2]==='C'&&s[3]!=='C'
function validCk(g){
 const whole=(x,n)=>Number.isInteger(x)&&x>=0&&x<=n
 const water=!!(g.errands&ckWater),brand=!!(g.errands&ckBrand)
 return [0,1,3,7,15].includes(g.dishes)&&(!g.dishes||g.reports>=18)&&
 (g.dishes===15)===(g.reports>=19)&&whole(g.bulletin,2)&&!!g.bulletin===!!g.dishes&&
 whole(g.teams,3)&&(!g.teams||g.dishes>=7)&&(g.dishes!==15||g.teams===3)&&
 typeof g.cloudPhoto==='boolean'&&typeof g.turns==='string'&&/^[ABC]{0,6}$/.test(g.turns)&&
 (water?ckDry(g.turns):!g.turns||g.side===23&&g.progress===4)&&
 whole(g.emblem,2)&&(!brand||g.emblem>0)&&(!g.emblem||brand||g.side===24&&g.progress===2)&&
 whole(g.fairs,3)&&(!g.fairs||brand)&&whole(g.riceLoad,7)
}
const byTractor=()=>game.area===21&&dist(13)<2.48
function ckLabel(i){
 return ['Joana',L('Cozinha','Kitchen'),L('Armazém','Storehouse'),L('Estação','Station'),L('Rádio','Radio'),L('Chapa','Minibus'),'','',L('Comissão','Committee'),L('Talhão A','Plot A'),L('Talhão B','Plot B'),L('Talhão C','Plot C'),'Bento',L('Tractor','Tractor'),L('Feira','Fair')][i]
}
function ckMission(g){
 const i=g.dishes===7&&g.teams===3?4:[0,1,3,7].indexOf(g.dishes)
 return [27,21,i,[L('Encontra a Joana na cantina.','Meet Joana in the canteen.'),L('Segue o talão B até à cozinha.','Trace slip B to the kitchen.'),L('Compara os símbolos no armazém.','Compare the signs at the storehouse.'),L('Confere as três equipas na estação.','Check all three crews at the station.'),g.bulletin===1?L('Corrige a notícia na rádio.','Correct the news on air.'):L('Grava a explicação da Joana.','Record Joana’s explanation.')][i]]
}
function ckHint(g){
 return [L('A cantina fica à esquerda da avenida, antes do canal.','The canteen is on the left before the canal.'),L('Na mesma fachada, procura o talão da segunda refeição.','Look for the second meal slip along the same front.'),L('Segue o carimbo das 07h40. A cozinha desenhou um círculo entre dois talheres.','Follow the 07:40 stamp. The kitchen drew a circle between two utensils.'),L('Cada equipa tem uma refeição contada como viagem. Retira um assento e acrescenta um prato.','Each crew has one meal counted as a trip. Remove a seat and add a plate.'),L('O microfone fica no extremo da estação.','The microphone is at the far end of the station.')][ckMission(g)[2]]
}
function ckSummary(){
 return (game.bulletin===1?L('Corrigi a minha acusação na Rádio Maré.','I corrected my accusation on Radio Maré.'):L('Gravei a explicação da Joana para a reunião.','I recorded Joana’s account for the meeting.'))+' '+L('Um prato entrou na coluna dos assentos. Só o lote recente tem um carimbo da Matola.','A meal was counted as a seat. Only the latest batch has a Matola stamp.')
}
function ckJobs(){return [
 [L('A vez da água','A turn for water'),L('Ouve as três famílias, distribui seis turnos de rega e testa o calendário numa semana seca.','Meet three families, plan six watering turns and test the rota in a dry week.')],
 [L('O saco sem marca','The unmarked sack'),L('Ajuda o Bento a identificar um lote de arroz e a imprimir um rótulo que se leia à distância.','Help Bento trace a batch of rice and print a label people can read from a distance.')]]}
function ckPrompt(){
 return (game.side===23?[L('Ouvir a comissão','Meet the committee'),L('Ouvir a Ana','Talk to Ana'),L('Ouvir o Juma','Talk to Juma'),L('Ouvir a Rosa','Talk to Rosa'),L('Testar a rega','Test the schedule')]:[L('Examinar o saco','Check the sack'),L('Consultar fichas','Read batch cards'),L('Imprimir rótulo','Print label')])[game.progress]
}
const ckBtn=(a,title,main=false)=>btn('ck-'+a,title,main?'gold full':'full')
const ckLogo=g=>g.emblem===1?L('▲  VALE 02','▲  VALLEY 02'):L('◆  VALE 02','◆  VALLEY 02')
const ckCount=g=>[1,2,4].filter(bit=>g.riceLoad&bit).length
function ckReplay(){
 if(game.area!==21)return ''
 return (game.dishes===15?ckBtn('report',L('O segundo prato','The second plate')):'')+(game.errands&ckWater?ckBtn('flow',L('Ver a rega','Watch irrigation')):'')+(game.errands&ckBrand?ckBtn('label',ckLogo(game)):'')
}
function ckEnter(i,side=false){
 if(side)return show(game.side===23?['ckMeet','ckTalk','ckTalk','ckTalk','ckPlan'][game.progress]:['ckSack','ckOrigin','ckPrint'][game.progress])
 return show(['ckJoana','ckPan','ckStore','ckRail','ckMic','ferry','','','ckOffice','ckA','ckB','ckC','ckBento','ckField','ckSale'][i])
}
const ckNotes=()=>[
 L('Ana · A tem de começar. O meu turno termina antes de abrir a banca.','Ana · A goes first. I finish before opening my stall.'),
 L('Juma · Cada família precisa de uma vez em cada ronda de três turnos.','Juma · Each family needs one turn in each round of three.'),
 L('Rosa · C fecha a primeira ronda. Ninguém deve regar duas vezes seguidas.','Rosa · C ends round one. Nobody should water twice in a row.')]
const ckCrews=[[4,1,2],[6,2,1],[3,1,0]]
const ckChoice=(j,i)=>{const [s,p,beds]=ckCrews[j];return [[s-1,p,beds+1],[s-1,p+1,beds],[s,p-1,beds+1]][(i+j)%3]}
function ckPage(n){
 const g=game
 if(!g||g.area!==21||!n.startsWith('ck'))return ''
 const act=ckBtn,card=(h,t,items='')=>panel(h,'<p>'+t+'</p>'+items+row(closeCard()))
 const slip=(h,t)=>'<div class="xx-slip"><b>'+h+'</b>'+t+'</div>'
 const job=i=>g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+i,L('Começar','Start'),'gold full')
 const status=g.reports<18?L('A Elisa tem os recibos em Xai-Xai.','Elisa has the slips in Xai-Xai.'):g.dishes===15?ckSummary():ckMission(g)[3]
 const clouds=act('album',L('O livro das nuvens','The cloud ledger'))
 if(n==='ckJoana'&&g.reports===18&&!g.dishes){
  const source=g.review===1?L('A associação','The association'):L('A Marisa','Marisa')
  return card('M27 · '+headlines()[26],source+L(' confirmou dois pagamentos às 07h40. A rádio pede uma notícia. Joana põe uma colher na mesa. «Antes de falares, vê o que o condutor comeu.»',' confirmed two payments at 07:40. The radio wants a story. Joana lays down a spoon. “Before you speak, check what the driver ate.”'),act('check',L('Verificar primeiro','Check first'),true)+act('rush',L('Anunciar já uma cobrança dupla','Report a double charge now'))+clouds)
 }
 if(n==='ckPan'&&g.dishes===1)return card('Joana · 07h40',L('«A panela era para todos. O mesmo fundo pagava o transporte e o almoço de quem conduzia.»','“One pot fed us all. The same fund paid for the ride and the driver’s lunch.”'),slip('B · 30 MT',L('Um círculo entre dois talheres. A segunda via ficou no armazém.','A circle between two utensils. The copy is in the storehouse.'))+act('trace',L('Seguir o carimbo','Follow the stamp'),true))
 if(n==='ckStore'&&g.dishes===3)return card(L('Armazém · Talão B','Storehouse · Slip B'),L('O livro registou mais uma viagem. O que representa o desenho da cozinha?','The ledger shows another trip. What does the kitchen sketch stand for?'),slip('07h40 · 30 MT','│ ◯ │')+act('seat',L('Assento','Seat'))+act('plate',L('Prato','Plate'))+act('bed',L('Cama','Bed')))
 if(n==='ckRail'&&g.dishes===7&&g.teams<3){
  const j=g.teams,title=L('Assentos · Pratos · Camas','Seats · Meals · Beds')
  return card(L('Equipa ','Crew ')+(j+1)+'/3',L('Um prato foi contado como assento. Qual é a distribuição correcta?','One meal was counted as a seat. Which corrected totals fit?'),slip(title,ckCrews[j].join('   /   '))+[0,1,2].map(k=>act('sum'+k,ckChoice(j,k).join('   /   '))).join(''))
 }
 if(n==='ckMic'&&g.dishes===7&&g.teams===3){
  const rushed=g.bulletin===1
  return card('Rádio Maré',rushed?L('«Anunciei que cobraram duas viagens. Errei. O segundo talão era do almoço do condutor.»','“I said two fares were charged. I was wrong. The second slip paid for the driver’s lunch.”'):L('Joana aproxima-se do microfone. «Quando somarem os bilhetes, tirem primeiro os nossos pratos.»','Joana leans in. “Before you count those tickets, take out our meals.”'),act('air',rushed?L('Emitir a correcção','Broadcast correction'):L('Gravar para a reunião','Record for the meeting'),true))
 }
 if(n==='ckDone')return card('M27 ✓ · Chókwè',ckSummary(),slip(L('Três equipas','Three crews'),L('10 assentos · 7 pratos · 3 camas','10 seats · 7 meals · 3 beds'))+btn('book',L('Diário','Journal'),'gold full'))
 if(['ckJoana','ckPan','ckStore','ckRail','ckMic'].includes(n))return card(ckLabel(['ckJoana','ckPan','ckStore','ckRail','ckMic'].indexOf(n)),status,n==='ckJoana'||n==='ckPan'?clouds:'')
 if(n==='ckCloud')return card('Joana',g.cloudPhoto?L('Terça-feira · A fotografia da primeira colheita já tem data.','Tuesday · The harvest photo now has a date.'):L('A fotografia da colheita mostra duas nuvens. Encontra o dia no livro da cozinha.','Two clouds appear in the harvest picture. Find the date in the kitchen ledger.'),g.cloudPhoto?slip('☁   ☁',L('«O fotógrafo almoçou aqui.»','“The photographer had lunch here.”')):act('one',L('Segunda · ☁','Monday · ☁'))+act('two',L('Terça · ☁ ☁','Tuesday · ☁ ☁'))+act('three',L('Quarta · ☁ ☁ ☁','Wednesday · ☁ ☁ ☁')))
 if(n==='ckOffice')return card('S43 · Amélia',g.errands&ckWater?L('A nova ponteira do regador distribui água pelos três talhões.','The new sprinkler head waters all three plots.'):ckJobs()[0][1],g.errands&ckWater?act('flow',L('Ver a rega','Watch irrigation'),true):job(22))
 if(n==='ckMeet')return card('Amélia',L('«Se o canal secar a meio, quem fica sem água? Vai conversar com os vizinhos.»','“If the canal dries up halfway, who misses out? Ask the neighbours.”'),act('listen',L('Visitar os três talhões','Visit the three plots'),true))
 if(n==='ckTalk'||['ckA','ckB','ckC'].includes(n)){
  const j=n==='ckTalk'?g.progress-1:'ABC'.indexOf(n[2])
  return card(ckLabel(9+j),ckNotes()[j],n==='ckTalk'?act('listen',L('Anotar no calendário','Add to calendar'),true):'')
 }
 if(n==='ckPlan'){
  const schedule='<div class="ckSlots">'+Array.from({length:6},(_,i)=>'<b>'+ (g.turns[i]||'·')+'</b>').join('')+'</div>'
  return card('Amélia · '+g.turns.length+'/6',L('A começa e C fecha a primeira ronda. Em cada ronda usa A, B e C uma vez. Evita turnos seguidos da mesma família.','A starts and C ends round one. Use A, B and C once per round. Never give a family consecutive turns.'),schedule+(g.turns.length===6?act('dry',L('Testar uma semana seca','Test a dry week'),true):row(...['A','B','C'].map(c=>btn('ck-add'+c,c,'gold'))))+(g.turns?row(btn('ck-undo',L('Desfazer','Undo')),btn('ck-clear',L('Limpar','Clear'))):''))
 }
 if(n==='ckFlow')return '<div class="pierShow"><b id="ckClock">'+g.turns.split('').join(' · ')+'</b>'+act('stop',L('Terminar','Finish'))+'</div>'
 if(n==='ckBento')return card('S44 · Bento',g.errands&ckBrand?L('O preço fica em 65 MT por saco durante três feiras.','The price stays at 65 MT a sack for three fairs.'):ckJobs()[1][1],g.errands&ckBrand?act('label',ckLogo(g),true):job(23))
 if(n==='ckSack')return card('Bento',L('«Devolveram o arroz. A tinta escorreu e só se lê o número do canal e o dia.»','“The rice was returned. The ink ran. Only the canal and day are legible.”'),slip(L('Arroz · 5 kg','Rice · 5 kg'),L('Canal 2 · Terça-feira','Canal 2 · Tuesday'))+act('cards',L('Ir ao armazém','Go to the storehouse'),true))
 if(n==='ckOrigin')return card(L('Fichas de origem','Batch cards'),L('Procura o canal 2 e a colheita de terça.','Look for canal 2 and a Tuesday harvest.'),act('lot1',L('Sul · 2 · Quinta','South · 2 · Thursday'))+act('lot2',L('Vale · 2 · Terça','Valley · 2 · Tuesday'))+act('lot3',L('Norte · 1 · Terça','North · 1 · Tuesday')))
 if(n==='ckPrint'||n==='ckLabel'){
  const pack=g.emblem?'<div class="ckBag '+(g.emblem===2?'indigo':'')+'"><strong>'+ckLogo(g)+'</strong>'+L('ARROZ · CHÓKWÈ','RICE · CHÓKWÈ')+'<small>5 kg</small></div>':''
  return card(n==='ckPrint'?L('Oficina de impressão','Print shop'):ckLogo(g),n==='ckPrint'?L('Escolhe com os produtores um símbolo grande para o saco.','Pick a large symbol with the growers.'):L('Leva um saco de cada vez à feira. Usa F no tractor para recolher arroz.','Take one sack to each fair. Use F at the tractor to collect rice.'),pack+(n==='ckPrint'?row(btn('ck-tri',L('▲ Triângulo','▲ Triangle')),btn('ck-gem',L('◆ Losango','◆ Diamond')))+(g.emblem?act('print',L('Imprimir','Print'),true):''):line(L('Feiras com preço garantido','Fixed-price fairs'),(3-g.fairs)+'/3')))
 }
 if(n==='ckField')return card('Tractor · '+ckCount(g)+'/3',L('Recolhe os três molhos dourados com WASD, as setas ou o comando táctil. Usa F para regressar.','Collect three golden bundles using WASD, arrows or the touch stick. Press F to return.'),act('drive',L('F · Entrar no tractor','F · Drive tractor'),true))
 if(n==='ckDrive')return '<div class="touch" id="stick"><i></i></div>'+brakeControl()+'<div class="pierShow ckDash"><b id="ckLoad">'+L('Arroz','Rice')+' · '+ckCount(g)+'/3</b>'+act('park',L('F · Sair','F · Leave'))+'</div>'
 if(n==='ckSale'){
  const ready=(g.errands&ckBrand)&&g.fairs<3&&g.riceLoad===7
  return card(L('Feira de Chókwè','Chókwè fair'),!(g.errands&ckBrand)?L('O Bento precisa de um rótulo legível.','Bento needs a readable label.'):g.fairs===3?L('As três feiras terminaram. A marca fica no diário.','All three fairs are over. The label stays in your journal.'):L('Preço por saco · 65 MT. Recolhe três molhos no campo com o tractor.','Price per sack · 65 MT. Collect three bundles in the field by tractor.'),line(L('Feiras','Fairs'),g.fairs+'/3')+line(L('Molhos','Bundles'),ckCount(g)+'/3')+(ready?act('sell',L('Vender um saco','Sell a sack'),true):''))
 }
 return ''
}
function ckAct(a){
 const g=game
 if(g.area!==21)return
 const near=i=>dist(i)<2.65
 if(a==='drive'&&['play','ckField'].includes(mode)&&byTractor()&&!building){
  park();keys.clear();joyX=joyY=0;stickId=null
  ckScene.truck.position.set(0,0,5.7);ckScene.velocity.set(0,0,0);ckScene.truck.rotation.y=0
  return show('ckDrive')
 }
 if(mode==='ckDrive'&&a==='park')return keep('play',L('Molhos de arroz · ','Bundles · ')+ckCount(g)+'/3')
 if(mode==='ckSale'&&a==='sell'&&near(14)&&(g.errands&ckBrand)&&g.riceLoad===7&&g.fairs<3){
  g.fairs++;g.riceLoad=0;g.coins+=65;chime(true);return keep('ckSale','+65 MT')
 }
 if(a==='label'&&(g.errands&ckBrand))return show('ckLabel')
 if(a==='flow'&&(g.errands&ckWater)){ckScene.clock=0;return show('ckFlow')}
 if(a==='stop'&&mode==='ckFlow')return show('ckOffice')
 if(a==='report'&&g.dishes===15)return show('ckDone')
 if(a==='album'&&['ckJoana','ckPan'].includes(mode))return show('ckCloud')
 if(mode==='ckCloud'&&!g.cloudPhoto){
  if(a!=='two')return note(L('Conta as nuvens da fotografia.','Count the clouds in the photo.'))
  g.cloudPhoto=true;return keep(mode)
 }
 if(g.reports===18&&near(ckMission(g)[2])){
  const step=n=>{g.dishes=n;return followStory()}
  if(mode==='ckJoana'&&!g.dishes&&['rush','check'].includes(a)){g.bulletin=a==='rush'?1:2;return step(1)}
  if(mode==='ckPan'&&g.dishes===1&&a==='trace')return step(3)
  if(mode==='ckStore'&&g.dishes===3){
   if(a!=='plate')return note(L('O círculo fica entre dois talheres.','The circle is between two utensils.'))
   return step(7)
  }
  if(mode==='ckRail'&&g.teams<3&&g.dishes===7&&/^sum[0-2]$/.test(a)){
   const [s,p,b]=ckCrews[g.teams],[x,y,z]=ckChoice(g.teams,+a[3])
   if(x!==s-1||y!==p+1||z!==b)return note(L('Mantém as camas e transfere um assento para os pratos.','Keep the beds. Move one seat to meals.'))
   if(++g.teams===3)return followStory()
   return keep(mode)
  }
  if(mode==='ckMic'&&g.teams===3&&a==='air'){g.dishes=15;g.reports=19;chime(true);return keep('ckDone')}
 }
 if(!sideNear())return
 function complete(){
  g.errands|=1<<(g.side-1);g.coins+=fees[g.side-1];g.side=g.progress=0;g.tracking=false;chime(true)
 }
 if(g.side===23){
  if(a==='listen'&&g.progress<4&&mode===(g.progress?'ckTalk':'ckMeet')){g.progress++;return keep('play',sideText())}
  if(g.progress===4&&mode==='ckPlan'){
   if(/^add[ABC]$/.test(a)&&g.turns.length<6)g.turns+=a[3]
   else if(a==='undo')g.turns=g.turns.slice(0,-1)
   else if(a==='clear')g.turns=''
   else if(a==='dry'){
    if(new Set(g.turns.slice(0,3)).size!==3)return note(L('A água acabou no terceiro turno. Faltou uma família.','Water ran out at turn three. One family missed out.'))
    if(!ckDry(g.turns))return note(L('Revê a ordem A, B, C e evita dois C seguidos.','Check the order A, B, C and avoid consecutive Cs.'))
    complete();ckScene.clock=0;return keep('ckFlow',L('+140 MT · Ponteira do regador','+140 MT · Sprinkler head'))
   }
   return keep(mode)
  }
 }
 if(g.side===24){
  if(mode==='ckSack'&&a==='cards'&&!g.progress){g.progress=1;return keep('play',sideText())}
  if(mode==='ckOrigin'&&g.progress===1){
   if(a!=='lot2')return note(L('Confere o canal e o dia.','Check the canal and day.'))
   g.progress=2;return keep('play',sideText())
  }
  if(mode==='ckPrint'&&g.progress===2){
   if(a==='tri'||a==='gem'){g.emblem=a==='tri'?1:2;return keep(mode)}
   if(a==='print'&&g.emblem){complete();return keep('ckLabel')}
  }
 }
}
