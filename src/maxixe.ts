// Maxixe • the association holds the contact. The player only carries a sealed reply request.
const maxixeStops=[[-7,84],[-10,94],[-4,89],[-4.45,96],[0,60],[0,98]]
const maxixeExtras=[[-12.45,84],[8,94],[5.63,84],[12.28,84]]
const bandBit=262144,iceBit=524288
function maxixeDefaults(){return {sealed:0,reply:0,callAt:0,callPeriod:-1,seats:0,iceRoute:0}}
function validMaxixe(g){
 return [0,1,3,7,15].includes(g.sealed)&&(!g.sealed||g.reports>=16)&&
 [0,1,2].includes(g.reply)&&!!g.reply===(g.sealed===15)&&!!g.reply===(g.reports>=17)&&
 Number.isFinite(g.callAt)&&g.callAt>=0&&[-1,0,1,2,3].includes(g.callPeriod)&&
 (g.sealed===7?g.callAt>0:g.callAt===0&&g.callPeriod===-1)&&
 Number.isInteger(g.seats)&&g.seats>=0&&g.seats<=255&&(!g.seats||g.side===19&&g.progress>0)&&
 !(g.side===19&&g.progress===2&&g.seats!==119)&&[0,1,2,3].includes(g.iceRoute)&&
 !!g.iceRoute===(g.side===20&&g.progress>0)
}
function maxixeLabel(i){
 return ['Dona Luzia',L('Encomendas','Parcels'),L('Balcão','Desk'),L('Telefone','Phone'),L('Ponte-cais','Pier'),L('Viagens','Departures'),'','','Félix','Lena',L('Banca A','Stall A'),L('Banca B','Stall B')][i]
}
function mxPeriod(g){return Math.floor(g.dayMinute/360)}
function callReady(g){
 return g.sealed===7&&(g.callPeriod===-1||g.seconds>=g.callAt||g.dayMinute>=0&&g.callPeriod!==mxPeriod(g))
}
function checkReply(g){
 if(g.sealed===7&&g.callPeriod!==-1&&callReady(g)){
  g.callAt=Math.max(.001,g.seconds);g.callPeriod=-1
  tone(587,.31,.095);tone(784,.31,.07,.34)
  note(L('Dona Luzia · Já podes atender na Maxixe.','Dona Luzia · Your call is ready in Maxixe.'));save()
 }
}
function maxixeMission(g){
 const k=[0,1,3,7].indexOf(g.sealed)
 return [25,19,k,[L('Fala com a Dona Luzia na associação.','Meet Dona Luzia at the association.'),L('Entrega a carta fechada nas Encomendas.','Deliver the sealed letter at Parcels.'),L('Confirma a autorização ao balcão.','Check consent at the desk.'),callReady(g)?L('Atende com o Dário.','Join Dário at the phone.'):L('Espera junto ao telefone ou explora.','Wait at the phone or explore.')][k]]
}
function maxixeHint(g){
 return [L('Atravessa a avenida. A associação fica do lado esquerdo, perto do cais.','Cross the avenue. The association is on the left near the pier.'),L('O armazém fica na rua do terminal. Mantém a carta fechada.','Look for the warehouse on the terminal road. Keep the letter sealed.'),L('O balcão confirma quem pode ouvir. A morada fica com a associação.','The desk confirms who may listen. The address stays at the association.'),L('Podes avançar a espera no telefone ou fazer outra actividade. A chamada fica disponível até voltares.','Wait at the phone or do another activity. The call will be held for you.')][[0,1,3,7].indexOf(g.sealed)]
}
function maxixeSummary(){
 return (game.reply===1?L('Deixei o Dário ouvir a mãe em privado.','I let Dário listen to his mother in private.'):L('O Dário pediu-me que ficasse para ouvir a Elisa.','Dário asked me to stay and listen to Elisa.'))+' '+L('Eles já falavam há meses. O Dário tinha omitido essa parte. Um pacote seguiu para Xai-Xai.','They had been talking for months. Dário had left that out. A parcel went to Xai-Xai.')
}
function maxixeJobs(){return [
 [L('Uma sala para seis','A room for six'),L('Combina o ensaio com o Félix, põe seis cadeiras no pátio e guarda as caixas. Deixa livre a saída e reserva espaço para a timbila.','Book rehearsal with Félix, arrange six chairs in the yard and put away the cases. Leave the exit and space for the timbila clear.')],
 [L('A viagem do gelo','The ice run'),L('Vê onde bate o sol e qual é a fila maior. Entrega gelo às duas bancas, recolhe os dois recibos e volta à Lena.','Check the sun and the queues. Deliver ice to both stalls, get both receipts and return to Lena.')]]}
function maxixePrompt(){
 const g=game
 return g.side===19?[L('Marcar ensaio','Book rehearsal'),L('Arrumar cadeiras','Arrange chairs'),L('Guardar caixas','Stow cases')][g.progress]:
 [L('Escolher percurso','Plan deliveries'),L('Primeira entrega','First delivery'),L('Segunda entrega','Second delivery'),L('Mostrar os recibos','Show receipts')][g.progress]
}
function maxixeReplay(){
 return game.area===19&&game.errands&bandBit?btn('mx-room',L('♫ Sala de música','♫ Music room'),'full'):''
}
const iceFirst=g=>g.dayMinute>=720&&g.dayMinute<1080?2:1
const mxBtn=(a,t,main=false)=>btn('mx-'+a,t,main?'gold full':'full')
const bayTicket=()=>mxBtn('sail',L('Atravessar para ','Sail to ')+region(37-game.area),true)
function maxixeEnter(i,job=false){
 const g=game
 if(job)return show(g.side===19?['bandMeet','bandSeats','bandCase'][g.progress]:['icePlan','iceStop','iceStop','iceEnd'][g.progress])
 if(i===10||i===11)return show(i===10?'stallA':'stallB')
 return show(['luzia','mxBag','mxDesk','mxCall','mxPier','ferry','','','bandLobby','iceLobby'][i])
}
function maxixePage(n){
 const g=game
 if(!g||g.area<18)return ''
 if(n==='passage')return '<div class="pierShow mxDeck"><b id="mxLeg">'+region(g.area)+' → '+region(37-g.area)+'</b>'+mxBtn('land',L('Desembarcar','Disembark'))+'</div>'
 if(g.area!==19)return ''
 const action=mxBtn
 const card=(title,t,items='')=>panel(title,'<p>'+t+'</p>'+items+row(closeCard()))
 const job=i=>g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+i,L('Começar','Start'),'gold full')
 const third=g.invite===1
 const status=g.reports<16?L('A Amélia vai dar-te uma pista na escola de música de Inhambane.','Amélia has a clue at the music school in Inhambane.'):g.reply?maxixeSummary():maxixeMission(g)[3]
 if(n==='mxPier')return card(L('Ponte-cais da Maxixe','Maxixe pier'),L('Daqui vêem-se as velas e a outra margem. A embarcação leva passageiros e carga.','You can see sails and the opposite shore. The boat carries passengers and cargo.'),bayTicket())
 if(n==='luzia'){
  if(g.reports!==16||g.sealed)return card('Dona Luzia',status,action('book',L('Ler o livro de visitas','Read the guest book')))
  return card('M25 · '+L('O nome escolhido','The chosen name'),L('«A Elisa sobreviveu à cheia. Passou anos a reunir pedidos de famílias separadas. Deixou o contacto à nossa guarda.»','“Elisa survived the flood. She spent years collecting requests from families who lost each other. She trusted us with her contact details.”'),'<blockquote>'+ (third?L('O Dário veio contigo. A carta vai directamente para ele.','Dário travelled with you. The letter goes straight to him.'):L('Ainda não avisaste o Dário. A Celina pode encaminhar a carta.','You have not told Dário yet. Celina can forward the letter.'))+'</blockquote>'+action('take',L('Levar a carta fechada','Take sealed letter'),true)+action('book',L('Livro de visitas','Guest book')))
 }
 if(n==='signatures')return card(L('Livro de visitas','Guest book'),L('«Chegámos com as mãos vazias. A vizinhança emprestou-nos os instrumentos. Deixámos a primeira música para quem nos abriu a porta.»','“We arrived empty-handed. The neighbours lent us their instruments. Our first song was for the people who let us in.”'),'<blockquote>Félix · Bia · Telma · Tomé · Rui · Zaida</blockquote>')
 if(n==='mxBag')return card(L('Encomendas','Parcels'),g.sealed===1?L('O nome do destinatário está no sobrescrito. A carta continua fechada.','The recipient’s name is on the envelope. The letter is still sealed.'):status,g.sealed===1?action('send',third?L('Entregar ao Dário','Give to Dário'):L('Encaminhar pela Celina','Forward through Celina'),true)+action('open',L('Abrir o sobrescrito','Open the envelope')):'')
 if(n==='mxDesk')return card('Dona Luzia · '+L('Balcão','Desk'),g.sealed===3?L('«A Elisa aceita falar com o Dário. Podes ficar se ele quiser. O contacto permanece aqui. Que informação levas para o diário?»','“Elisa agrees to speak to Dário. You may stay if he wants. We keep her contact here. What goes in your journal?”'):status,g.sealed===3?action('address',L('Marcar a morada no mapa','Mark her address on the map'))+action('agree',L('Apenas a autorização','Consent only')):'')
 if(n==='mxCall'){
  if(g.sealed!==7)return card(L('Telefone','Phone'),status)
  if(!callReady(g))return card(L('À espera da chamada','Waiting for the call'),L('Podes continuar a explorar ou esperar aqui até ao próximo período. A resposta fica guardada.','Keep exploring or wait here until the next part of the day. The reply will be held for you.'),action('wait',L('Esperar aqui','Wait here'),true))
  return card('Dário',L('«É a minha mãe. Ela disse que posso pôr o telefone em alta-voz. Podes ficar, se quiseres.»','“It’s my mother. She says I can put her on speaker. You can stay if you like.”'),action('alone',L('Dar privacidade ao Dário','Give Dário privacy'))+action('together',L('Ouvir com ele','Listen together')))
 }
 if(n==='mxEnd')return card('M25 ✓ · Maxixe',g.reply===1?L('Dário pousa o telefone. «Eu devia ter-te contado. A minha mãe e eu já falávamos há meses. Ela acaba de enviar um pacote para Xai-Xai.»','Dário hangs up. “I should have told you. My mother and I have been speaking for months. She just sent a parcel to Xai-Xai.”'):L('Elisa sorri ao telefone. «Filho, há meses que te falo daquela caixa. Hoje seguiu para Xai-Xai.» Dário baixa os olhos. «Essa parte nunca te contei.»','Elisa smiles over the phone. “Son, I’ve been telling you about that box for months. I sent it to Xai-Xai today.” Dário looks down. “I never told you that part.”'),btn('book',L('Diário','Journal'),'full gold'))
 if(n==='bandLobby'||n==='bandMeet'){
  if(g.errands&bandBit)return card('Félix',L('A sala é vossa. Queres ensaiar outra vez?','The room is yours. Another rehearsal?'),action('room',L('Sala de música','Music room'),true)+action('book',L('Assinaturas','Signatures')))
  return card('S39 · '+maxixeJobs()[0][0],maxixeJobs()[0][1],n==='bandMeet'?action('reserve',L('Reservar o pátio','Book the yard'),true):job(18))
 }
 if(n==='bandSeats'){
  const count=g.seats.toString(2).split('1').length-1
  let grid=''
  for(let i=0;i<8;i++)grid+=btn('mx-seat'+i,(g.seats&(1<<i)?'✓ ':'')+(i===3?L('Saída','Exit'):i===7?'Timbila':String(i+1)),g.seats&(1<<i)?'gold':'')
  return card('Félix · '+count+'/6',L('Marca seis lugares. A timbila fica ao lado do sexto músico. Deixa livres as duas casas com nome.','Choose six seats. The timbila goes beside the last musician. Leave both labelled spaces clear.'),'<div class="mxSeats">'+grid+'</div>'+action('seated',L('Confirmar lugares','Confirm seats'),true))
 }
 if(n==='bandCase')return card('Félix',L('Onde ficam as caixas dos instrumentos durante o ensaio?','Where do we put the cases during rehearsal?'),action('door',L('Junto à saída','By the exit'))+action('shelf',L('Na estante coberta','On the covered shelf')))
 if(n==='sixShow')return '<div class="pierShow mxBand"><b id="mxBars">'+L('Ensaio privado','Private rehearsal')+'</b>'+action('end',L('Terminar','Finish'))+'</div>'
 if(n==='mxRoom')return card('S39 ✓ · '+L('Sala de música','Music room'),L('Toca nas lâminas para criares uma melodia ou ouve os seis músicos no pátio.','Tap the bars to make your own tune or listen to all six musicians in the yard.'),'<div class="mxKeys">'+[0,1,2,3,4,5,6].map(i=>btn('mx-key'+i,String(i+1))).join('')+'</div>'+action('again',L('Ensaio no pátio','Yard rehearsal'),true)+action('book',L('Ver assinaturas','See signatures')))
 if(n==='iceLobby')return card('S40 · Lena',g.errands&iceBit?L('«Obrigada! A caixa térmica vai contigo. As refeições agora recuperam até 60 pontos.»','“Thank you! Keep the cool box. Meals now restore up to 60 points.”'):maxixeJobs()[1][1],g.errands&iceBit?'':job(19))
 if(n==='icePlan'){
  const first=iceFirst(g)===1
  const busy=L('Ao sol · 6 clientes','In the sun · 6 customers'),quiet=L('À sombra · 2 clientes','In shade · 2 customers')
  return card('S40 · Lena',L('«A banca com mais gente e mais sol precisa do gelo primeiro. O mercado também empresta uma carroça.»','“The hotter, busier stall needs ice first. You can also borrow a market cart.”'),line(maxixeLabel(10),first?busy:quiet)+line(maxixeLabel(11),first?quiet:busy)+row(action('a','A → B'),action('b','B → A'))+action('cart',L('Carroça · duas caixas isoladas','Cart · two insulated boxes')))
 }
 if(n==='iceStop'){
  const i=sideGoal()
  return card('S40 · '+maxixeLabel(i),g.iceRoute===3?L('A carroça trouxe as duas caixas ao mercado. Verifica o selo desta caixa e pede o recibo.','The cart brought both boxes to market. Check this seal and ask for a receipt.'):L('Confere a caixa com a vendedora antes de saíres.','Check the box with the vendor before leaving.'),action('receipt',L('Entregar e recolher recibo','Deliver and collect receipt'),true))
 }
 if(n==='iceEnd')return card('Lena',L('As duas bancas receberam gelo. Trazes os dois recibos?','Both stalls have ice. Do you have both receipts?'),line(maxixeLabel(10),'✓')+line(maxixeLabel(11),'✓')+action('paid',L('Mostrar recibos','Show receipts'),true))
 if(n==='stallA'||n==='stallB')return card(maxixeLabel(n==='stallA'?10:11),L('As caixas de peixe ficam à sombra da cobertura. Procura a Lena na fábrica de gelo, do outro lado da rua.','The fish boxes sit under the awning. Look for Lena at the ice plant across the street.'))
 return ''
}
const mxNotes=[262,294,330,392,440,523,587]
function maxixeAct(a){
 const g=game
 if(a==='sail'&&g.area>=18&&g.area<=19&&['ferry','mxPier','pierPlate'].includes(mode))return startPassage()
 if(a==='land'&&mode==='passage')return finishPassage()
 if(g.area!==19)return
 const near=i=>dist(i)<2.65
 if(a==='book')return show('signatures')
 if(g.reports===16){
  const advanceLetter=n=>{g.sealed=n;return followStory()}
  if(mode==='luzia'&&near(0)&&!g.sealed&&a==='take')return advanceLetter(1)
  if(mode==='mxBag'&&near(1)&&g.sealed===1){
   if(a==='open')return note(L('O destinatário é quem abre a carta.','Only the recipient opens the letter.'))
   if(a==='send')return advanceLetter(3)
  }
  if(mode==='mxDesk'&&near(2)&&g.sealed===3){
   if(a==='address')return note(L('A Elisa autorizou uma conversa. A morada continua reservada.','Elisa agreed to a conversation. Her address stays private.'))
   if(a==='agree'){
    g.callPeriod=g.dayMinute<0?1:mxPeriod(g)
    g.callAt=g.seconds+(g.dayMinute<0?45:360-g.dayMinute%360)
    return advanceLetter(7)
   }
  }
  if(mode==='mxCall'&&near(3)&&g.sealed===7){
   if(a==='wait'&&!callReady(g)){
    if(g.dayMinute>=0)g.dayMinute=((mxPeriod(g)+1)*360)%1440
    g.callAt=Math.max(.001,g.seconds);g.callPeriod=-1;setDistrictLight();return keep('mxCall')
   }
   if(callReady(g)&&(a==='alone'||a==='together')){
    g.reply=a==='alone'?1:2;g.sealed=15;g.callAt=0;g.callPeriod=-1;g.reports=17
    chime(true);return keep('mxEnd')
   }
  }
 }
 if(g.errands&bandBit){
  if(a==='room')return show('mxRoom')
  if(a==='end'&&mode==='sixShow')return show('mxRoom')
  if(mode==='mxRoom'&&a==='again')return startSix()
  if(mode==='mxRoom'&&/^key[0-6]$/.test(a))return tone(mxNotes[+a[3]],.56,.12)
 }
 if(!sideNear())return
 function complete(){
  g.errands|=1<<(g.side-1);g.coins+=fees[g.side-1];g.side=g.progress=g.seats=g.iceRoute=0;g.tracking=false;waypoint=-1;save()
 }
 if(g.side===19){
  if(mode==='bandMeet'&&a==='reserve'){g.progress=1;return keep('bandSeats')}
  if(mode==='bandSeats'){
   if(/^seat[0-7]$/.test(a)){g.seats^=1<<Number(a[4]);return keep('bandSeats')}
   if(a==='seated'){
    if(g.seats!==119)return note(L('Seis cadeiras. Deixa livres a saída e o espaço da timbila.','Six chairs. Keep the exit and instrument space clear.'))
    g.progress=2;return keep('bandCase')
   }
  }
  if(mode==='bandCase'&&g.progress===2){
   if(a==='door')return note(L('Deixa a passagem livre.','Keep the way clear.'))
   if(a==='shelf'){complete();return startSix()}
  }
 }
 if(g.side===20){
  if(mode==='icePlan'&&!g.progress&&['a','b','cart'].includes(a)){
   const route=['','a','b','cart'].indexOf(a)
   if(route!==3&&route!==iceFirst(g))return note(L('Começa pela fila ao sol ou pede a carroça.','Start with the queue in the sun or ask for the cart.'))
   g.iceRoute=route;g.progress=1;return keep('play',sideText())
  }
  if(mode==='iceStop'&&[1,2].includes(g.progress)&&a==='receipt'){g.progress++;chime(true);return keep('play',sideText())}
  if(mode==='iceEnd'&&g.progress===3&&a==='paid'){complete();chime(true);return keep('iceLobby',L('+105 MT · Caixa térmica','+105 MT · Cool box'))}
 }
}
