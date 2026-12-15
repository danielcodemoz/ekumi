// Maputo · Act IV. Only decisions and catalogue IDs are saved.
const mpStops=[[-6.7,65],[-12.3,65],[6.7,65],[12.3,65],[6.8,84],[0,98]]
const mpExtras=[[-6.4,94],[-12.4,94],[-7.1,74.3],[-12.6,74.3],[6.2,94],[12.4,94],[12.5,84],[4.9,98],[-4.9,69.5]]
const mpPhotos=1<<26,mpDinner=1<<27
const mpMonth=g=>Math.floor(g.seconds/43200)
function mpDefaults(){return {funder:0,verdict:0,budget:0,funding:0,frames:'',guests:'',lastMeal:-1,archive:0,reel:0,voiceChoice:0}}
function validMp(g){
 const steps=[0,1,3,7,15],done=(mask,choice,n)=>steps.includes(mask)&&(!mask||g.reports>=n-1)&&[0,1,2].includes(choice)&&!!choice===(mask===15)&&!!choice===(g.reports>=n)
 const count=(i,bit)=>g.errands&bit?3:g.side===i?Math.max(0,g.progress-1):0
 return archiveValid(g)&&done(g.funder,g.verdict,21)&&done(g.budget,g.funding,22)&&
 typeof g.frames==='string'&&/^[PE]{0,3}$/.test(g.frames)&&g.frames.length===count(27,mpPhotos)&&g.frames[1]!=='P'&&
 typeof g.guests==='string'&&/^[AB]{0,3}$/.test(g.guests)&&g.guests.length===count(28,mpDinner)&&
 Number.isInteger(g.lastMeal)&&(g.errands&mpDinner?g.lastMeal>=0&&g.lastMeal<=mpMonth(g):g.lastMeal===-1)
}
function mpLabel(i){
 if(i===2&&game.reports>=22)return L('Arquivo · Elisa','Archive · Elisa')
 return ['Dário',L('Acta','Minutes'),L('Cabine','Booth'),L('Reunião','Meeting'),'Irene Vale',L('Terminal','Terminal'),'','','Íris',L('Padaria','Bakery'),L('Jardim','Garden'),L('Revisora','Inspector'),'Tomás',L('Mercado','Market'),L('Mesa','Table'),L('Chapa · Baixa','Bus · Downtown'),L('Chapa · Estação','Bus · Station')][i]
}
const mpStage=mask=>[0,1,3,7].indexOf(mask)
function mpMission(g){
 if(g.reports===20){
  const i=mpStage(g.funder)
  return [29,23,i,[L('Encontra o Dário na estação.','Meet Dário at the station.'),L('Cruza a acta com o recibo da Beira.','Compare the minutes and the Beira receipt.'),L('Lê a proposta na cabine.','Read the proposal in the booth.'),L('Diz ao Dário o que vais defender.','Tell Dário where you stand.')][i]]
 }
 const i=mpStage(g.budget)
 return [30,23,4,i<3?L('Irene · Equilibra a rota ','Irene · Balance route ')+(i+1)+'/3':L('Apresenta uma alternativa à Irene.','Offer Irene an alternative.')]
}
function mpHint(g){
 if(g.reports===21)return g.budget===7?L('Escolhe como apoiar a rota e se as contas serão públicas.','Choose how to support the route and whether the accounts will be public.'):L('Reserva um lugar gratuito. Divide o custo pelos restantes lugares.','Keep one seat free. Divide the cost by the remaining seats.')
 return [L('Segue a avenida até à cúpula verde ou usa F na paragem da Baixa.','Follow the avenue to the green dome or use F at the downtown stop.'),L('Do lado esquerdo da estação, procura a hora comum aos dois registos.','On the left of the station, find the time both records share.'),L('Que frase transforma as viagens passadas em dívida?','Which sentence turns past journeys into debt?'),L('Segue para a ala direita da estação.','Go to the right wing of the station.')][mpStage(g.funder)]
}
function mpSummary(){return (game.verdict===1?L('Pedi a retirada da cláusula. Dário vai propor a emenda.','I requested removal. Dário will propose a change.'):L('Contestei a cobrança. Dário vai defender a proposta na assembleia.','I challenged the charge. Dário will defend the proposal at the assembly.'))+' '+L('Foi ele quem financiou a reportagem da Sara.','He funded Sara’s report.')}
function mpBudgetSummary(){return (game.funding===1?L('Propus que as bancas apoiassem a rota.','I proposed support from market stalls.'):L('Propus horários cooperativos.','I proposed shared timetables.'))+' '+L('A Irene aceitou negociar com contas públicas. A Elisa vai abrir o arquivo sonoro.','Irene agreed to negotiate with open accounts. Elisa will open the sound archive.')}
const mpJobs=()=>[
 [L('A cidade às cinco','The city at five'),L('Ajuda a Íris a fotografar a cidade antes da primeira partida. Pede autorização para cada retrato.','Help Íris photograph the city before the first departure. Ask before each portrait.')],
 [L('A mesa mais comprida','The longest table'),L('Troca receitas com três regiões no telefone da banca. Escolhe os convidados para o jantar do Tomás.','Trade recipes with three regions on the stall phone. Choose guests for Tomás’s dinner.')]]
function mpPrompt(){
 return (game.side===27?[L('Falar com a Íris','Meet Íris'),L('Ouvir o padeiro','Ask the baker'),L('Ouvir a jardineira','Ask the gardener'),L('Ouvir a revisora','Ask the inspector'),L('Montar a exposição','Hang the show')]:[L('Ouvir o Tomás','Meet Tomás'),L('Ligar para o Norte','Call the North'),L('Ligar para o Centro','Call the Centre'),L('Ligar para o Sul','Call the South'),L('Pôr a mesa','Set the table')])[game.progress]
}
const mpButton=(a,t,main=false)=>btn('mp-'+a,t,main?'gold full':'full')
const mpSubjects=()=>[
 [L('Padeiro','Baker'),L('«Podes tirar. Deixa aparecer o primeiro pão do dia.»','“Go ahead. Include the first loaf of the day.”'),L('O pão quente','Hot bread')],
 [L('Jardineira','Gardener'),L('«Hoje prefiro ficar fora da fotografia. Podes mostrar o regador.»','“I prefer to stay out of the picture today. You can show the watering can.”'),L('O regador','Watering can')],
 [L('Revisora','Ticket inspector'),L('«Sim. Quero guardar a memória deste uniforme.»','“Yes. I want a memory of this uniform.”'),L('O primeiro bilhete','First ticket')]]
const mpRecipes=()=>[
 ['Norte','North',L('Peixe com coco','Coconut fish'),'Amélia','Mussa',L('Guardávamos a primeira posta para quem chegava do mar.','We saved the first portion for whoever came back from sea.'),L('O coco era ralado à porta, ao fresco.','We grated coconut outside in the cool air.')],
 ['Centro','Centre',L('Frango à zambeziana','Zambezian chicken'),'Marisa','Jaime',L('A minha tia abanava as brasas com uma tampa.','My aunt fanned the coals with a lid.'),L('Os vizinhos sabiam pelo cheiro que a mesa estava pronta.','The neighbours knew by the smell that dinner was ready.')],
 ['Sul','South',L('Matapa com amendoim','Matapa with peanuts'),'Lídia','Bento',L('Na minha casa havia sempre lugar para mais uma cadeira.','There was always room for one more chair at home.'),L('Eu pilava as folhas. A minha irmã escolhia o amendoim.','I pounded the leaves. My sister sorted the peanuts.')]]
const mpFood=()=>mpRecipes().map((r,i)=>'<div class="mpTicket"><b>'+r[2]+' · '+r[game.guests[i]==='A'?3:4]+'</b>'+r[game.guests[i]==='A'?5:6]+'</div>').join('')
function mpAlbum(){
 return mpSubjects().map((r,i)=>'<div class="mpTicket"><b>05h'+['00','08','17'][i]+' · '+(game.frames[i]==='P'?r[0]:r[2])+'</b>'+L(game.frames[i]==='P'?'Retrato autorizado':'Sem pessoas',game.frames[i]==='P'?'Approved portrait':'No people')+'</div>').join('')
}
function mpReplay(){
 return (game.errands&mpPhotos?mpButton('album',mpJobs()[0][0]):'')+(game.errands&mpDinner?mpButton('menu',mpJobs()[1][0]):'')
}
function mpEnter(i,local=false){
 if(local)return show((game.side===27?['mpBrief','mpAsk','mpAsk','mpAsk','mpHang']:['mpChef','mpCall','mpCall','mpCall','mpSet'])[game.progress])
 if(i===2&&game.reports>=22)return show('mpArchive')
 if(i===13)return show('mpBanca')
 if(i>=15)return show('mpStop')
 if(i===4)mpDifference=''
 if(i<=4)return show('mpLead')
 return show(i===8?'mpIris':i===12?'mpTomas':i===14?'mpTable':'mpVisit'+i)
}
// Route capacity includes a free seat. The three figures are fictional game values.
const mpFares=[[11,80,40],[7,90,60],[6,100,80]]
const mpFare=(i)=>{const [seats,pay,fuel]=mpFares[i];return (pay+fuel)/(seats-1)}
let mpDifference=''
function mpPage(n){
 if(!n.startsWith('mp')||!game)return ''
 const g=game,go=mpButton,card=(h,t,actions='')=>panel(h,'<p>'+t+'</p>'+actions+row(closeCard()))
 const job=i=>g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+i,L('Começar','Start'),'gold full')
 if(n==='mpAlbum'&&g.errands&mpPhotos)return card(mpJobs()[0][0],L('Exposição na estação','Station exhibition'),mpAlbum())
 if(n==='mpMenu'&&g.errands&mpDinner)return card(mpJobs()[1][0],L('Receitas à mesa','Recipes at the table'),mpFood())
 if(g.area!==23)return ''
 if(n==='mpArchive'&&g.reports>=22)return archivePage()
 if(n==='mpBanca')return bancaPage()
 if(n==='mpStop')return card(mpLabel(mpAtStop()),L('Linha azul · Baixa ↔ Estação. A viagem é gratuita.','Blue line · Downtown ↔ Station. Free ride.'),go('ride',L('F · Entrar no chapa','F · Get on'),true))
 if(n==='mpBus')return '<div class="pierShow mpBus"><b>'+L('Linha azul','Blue line')+' · '+mpLabel(mpScene.to)+'</b>'+go('skip',L('F · Chegar já','F · Arrive now'))+'</div>'
 if(n==='mpLead'){
  const i=nearest()
  const extra=i===0&&g.errands&mpPhotos?go('album',mpJobs()[0][0]):''
  if(g.reports<20)return card(mpLabel(i),L('A Lina espera por ti na Matola.','Meet Lina in Matola.'),extra)
  if(g.reports>=22)return card(mpLabel(i),i===4?mpBudgetSummary():mpSummary(),extra)
  if(i!==mpMission(g)[2])return card(mpLabel(i),mpMission(g)[3],extra)
  if(i===0)return card('M29 · Dário',L('«Fui eu que paguei a reportagem da Sara. O último chapa saía antes do fim do turno da minha mãe. Achei que uma só empresa podia garantir a ligação.»','“I paid for Sara’s report. The last minibus left before my mother’s shift ended. I thought one company could guarantee the service.”'),go('record',L('Consultar a acta','Check the minutes'),true)+extra)
  if(i===1)return card(mpLabel(i),proofDetail(0),'<div class="mpTicket"><b>'+L('Acta da Horizonte','Horizonte minutes')+'</b>'+L('04h50 · Abrir a sala<br>05h17 · Entrega de uma mala no pontão<br>05h40 · Reunião','04:50 · Open hall<br>05:17 · Suitcase at the jetty<br>05:40 · Meeting')+'</div><p>'+L('Qual é a hora comum?','Which time appears in both?')+'</p>'+row(...['04h50','05h17','05h40'].map((t,j)=>btn('mp-time'+j,t))))
  if(i===2)return card(mpLabel(i),L('Transcrição da proposta · Que cláusula transforma viagens antigas em dívida?','Proposal transcript · Which clause makes past journeys a debt?'),go('route0',L('A · Manter a primeira carreira','A · Keep the first service'))+go('route1',L('B · Publicar os horários','B · Publish timetables'))+go('route2',L('C · Cobrar trajectos já realizados','C · Charge for previous trips')))
  if(i===3)return card(mpLabel(i),L('«Sem a receita das viagens antigas, como pagamos a última carreira?» O Dário estende-te o mapa de custos.','“Without income from past trips, how do we pay for the last service?” Dário hands you the cost sheet.'),go('remove',L('Pedir que retire a cláusula','Request removal'))+go('oppose',L('Contestar na assembleia','Challenge it at the assembly')))
  if(g.budget===7)return card('Irene Vale',L('A última rota precisa de 36 MT por passageiro, mas o bairro só consegue pagar 25. Faltam 55 MT para os cinco lugares pagos. Como cobres a diferença?','The last route needs 36 MT per fare, but the neighbourhood can pay only 25. Five fares leave a 55 MT gap. How will you bridge it?'),go('stalls',L('Apoio das bancas · Contas públicas','Market support · Open books'))+go('hours',L('Horários cooperativos · Contas públicas','Shared timetable · Open books'))+go('closed',L('Manter as contas privadas','Keep accounts private')))
  const j=mpStage(g.budget),[seats,pay,fuel]=mpFares[j],fee=mpFare(j)
  return card('M30 · '+L('Rota ','Route ')+(j+1)+'/3',L('Mantém um lugar gratuito. Qual é a tarifa exacta que cobre os custos sem sobrar dinheiro?','Keep one seat free. Which fare covers costs with nothing left over?'),'<div class="mpTicket"><b>'+seats+L(' lugares · 1 gratuito',' seats · 1 free')+'</b>'+L('Tripulação','Crew')+' · '+pay+' MT<br>'+L('Combustível','Fuel')+' · '+fuel+' MT</div>'+row(...[-1,0,1].map((_,k)=>{const value=fee+5*((k+j)%3-1);return btn('mp-fare'+value,value+' MT')}))+'<p class="mini">'+mpDifference+'</p>')
 }
 if(n==='mp29'||n==='mp30')return card(n==='mp29'?'M29 ✓ · Dário':'M30 ✓ · Irene',n==='mp29'?mpSummary()+' '+L('Leva o mapa de custos à Irene na sede da Horizonte.','Take the costs to Irene at Horizonte.'):mpBudgetSummary(),btn('book',L('Diário','Journal'),'gold full'))
 if(n==='mpIris')return card('S47 · Íris',mpJobs()[0][1],g.errands&mpPhotos?go('album',mpJobs()[0][0]):job(26))
 if(n==='mpBrief')return card('Íris',L('«Mostra-me a cidade às cinco. Se alguém preferir ficar de fora, fotografa o espaço.»','“Show me the city at five. If anyone prefers not to appear, photograph the space.”'),go('begin',L('Levar a máquina','Take the camera'),true))
 if(n==='mpAsk'||n==='mpShot'){
  const j=g.progress-1,r=mpSubjects()[j]
  return n==='mpAsk'?card(r[0],L('Antes de fazeres um retrato, fala com a pessoa.','Talk to the person before taking a portrait.'),go('ask',L('Pedir autorização','Ask permission'),true)):card(r[0],r[1],(j===1?'':go('portrait',L('Fazer retrato','Take portrait'),true))+go('place',L('Fotografar · ','Photograph · ')+r[2]))
 }
 if(n==='mpHang')return card('Íris',L('Revê as três imagens pela ordem em que foram feitas.','Review the three pictures in the order they were taken.'),mpAlbum()+go('hang',L('Expor as três imagens','Exhibit the three pictures'),true))
 if(n==='mpTomas'||n==='mpTable'){
  const meet=g.lastMeal<mpMonth(g)&&n==='mpTable'
  return card('S48 · Tomás',g.errands&mpDinner?L('O próximo jantar realiza-se no início de cada mês do jogo.','A new dinner is held each game month.'):mpJobs()[1][1],g.errands&mpDinner?(meet?go('dine',L('Participar no jantar','Join dinner'),true):go('menu',mpJobs()[1][0])):job(27))
 }
 if(n==='mpChef')return card('Tomás',L('«Na banca tens um telefone. Oferece a receita do nosso pão e pergunta o que trariam para a mesa.»','“There’s a phone at the stall. Share our bread recipe and ask what they’d bring to dinner.”'),go('call',L('Ir ao mercado','Visit market'),true))
 if(n==='mpCall'){
  const r=mpRecipes()[g.progress-1]
  return card(r[en?1:0]+' · '+r[2],L('Quem queres convidar para contar a história do prato?','Who should tell the story of this dish?'),go('A',r[3])+go('B',r[4]))
 }
 if(n==='mpSet')return card(mpLabel(14),L('Cada prato traz uma memória.','Every dish comes with a memory.'),mpFood()+go('serve',L('Pôr a mesa','Set table'),true))
 if(n.startsWith('mpVisit'))return card(mpLabel(+n.slice(7)),+n.slice(7)===13?mpJobs()[1][1]:mpJobs()[0][1],btn('l-jobs',L('Trabalhos locais','Local jobs'),'full'))
 return ''
}
function mpAct(a){
 const g=game
 if(a==='album'&&g.errands&mpPhotos)return show('mpAlbum')
 if(a==='menu'&&g.errands&mpDinner)return show('mpMenu')
 if(g.area!==23)return
 if(mode==='mpArchive')return archiveAction(a)
 if(a==='eat'&&mode==='mpBanca'&&nearest()===13){
  if(g.food>=100)return note(L('Já comeste o suficiente.','Already full.'))
  if(g.coins<15)return note(L('Saldo insuficiente.','Not enough money.'))
  g.coins-=15;g.food=Math.min(100,g.food+30)
  return keep('play',bancaDish()+' · −15 MT')
 }
 if(a==='ride'&&!riding&&!building&&mpAtStop()>=0&&['play','mpStop'].includes(mode))return mpBoard()
 if(a==='skip'&&mode==='mpBus')return show('play')
 if(mode==='mpLead'&&[20,21].includes(g.reports)&&nearest()===mpMission(g)[2]){
  const i=mpMission(g)[2]
  if(i===0&&a==='record'){g.funder=1;return keep()}
  if(i===1&&/^time[012]$/.test(a)){
   if(a!=='time1')return note(L('Confere a hora no recibo.','Check the receipt time.'))
   g.funder=3;return keep()
  }
  if(i===2&&/^route[012]$/.test(a)){
   if(a!=='route2')return note(L('Procura uma cobrança por viagens passadas.','Look for a charge for past trips.'))
   g.funder=7;return keep()
  }
  if(i===3&&['remove','oppose'].includes(a)){
   g.funder=15;g.verdict=a==='remove'?1:2;g.reports=21;mpDifference='';chime(true);return keep('mp29')
  }
  if(i===4&&g.budget!==7&&/^fare\d{1,2}$/.test(a)){
   const j=mpStage(g.budget),diff=(Number(a.slice(4))-mpFare(j))*(mpFares[j][0]-1)
   mpDifference=diff?(diff<0?L('Faltam ','Short by '):L('Sobram ','Surplus of '))+Math.abs(diff)+' MT':''
   if(!diff){g.budget=(g.budget<<1)|1;chime(true)}
   return keep('mpLead')
  }
  if(i===4&&g.budget===7){
   if(a==='closed')return note(L('A Irene pede contas públicas para negociar.','Irene requires open books to negotiate.'))
   if(!['stalls','hours'].includes(a))return
   g.budget=15;g.funding=a==='stalls'?1:2;g.reports=22;chime(true);return keep('mp30')
  }
 }
 if(mode==='mpTable'&&a==='dine'&&g.errands&mpDinner&&g.lastMeal<mpMonth(g)&&nearest()===14){
  g.lastMeal=mpMonth(g);return keep('mpMenu')
 }
 if(!sideNear())return
 const complete=()=>{
  g.errands|=1<<(g.side-1);g.coins+=fees[g.side-1];g.side=g.progress=0;g.tracking=false
  mpRefresh();chime(true)
 }
 if(g.side===27){
  if(mode==='mpBrief'&&!g.progress&&a==='begin'){g.progress=1;return keep()}
  if(g.progress>0&&g.progress<4){
   if(mode==='mpAsk'&&a==='ask')return show('mpShot')
   if(mode==='mpShot'&&(a==='place'||a==='portrait'&&g.progress!==2)){
    g.frames+=a==='place'?'E':'P';g.progress++;chime(true);return keep()
   }
  }
  if(g.progress===4&&mode==='mpHang'&&a==='hang'){complete();return keep('mpAlbum','+150 MT')}
 }
 if(g.side===28){
  if(!g.progress&&mode==='mpChef'&&a==='call'){g.progress=1;return keep()}
  if(g.progress>0&&g.progress<4&&mode==='mpCall'&&['A','B'].includes(a)){
   g.guests+=a;g.progress++;return keep(g.progress<4?'mpCall':'play')
  }
  if(g.progress===4&&mode==='mpSet'&&a==='serve'){g.lastMeal=mpMonth(g);complete();return keep('mpMenu')}
 }
}
