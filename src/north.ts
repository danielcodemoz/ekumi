// The second leg keeps separate evidence for each stop, even on an early visit.
// [city, contact, title, introduction, three field notes, question, options, solution, discovery]
const localizedTrips=[]
function itinerary(){return localizedTrips[+en]??= [
 ['Nacala-Porto','Yara',L('A plataforma que flutua','A floating platform'),
 L('Há um número debaixo da barca. Segue a bóia no mar e fotografa a chapa, ou pede-me a fotografia.','There’s a number under that boat. Swim to the buoy to photograph the plate or ask me for a picture.'),
 [[L('Bóia','Buoy'),L('A chapa tem o número 17 e a assinatura de Nuru.','The plate reads 17 and bears Nuru’s name.')],[L('Barca','Launch'),L('Na proa da barca está pintado o número 17.','Number 17 is painted on the bow.')],[L('Bilhete','Ticket'),L('O bilhete 17 foi usado por doze pessoas no mesmo dia.','Twelve people used ticket 17 on the same day.')]],
 L('O que identifica o número 17?','What does number 17 identify?'),[L('Um assento','A seat'),L('Uma equipa de transporte','A transport crew'),L('Uma hora de partida','A departure time')],1,
 L('A plataforma era uma barca de serviço. Nuru expõe a fotografia da equipa em Pemba.','The platform was a service boat. Nuru has a photo of the crew in Pemba.')],
 ['Pemba','Nuru',L('Os rostos tapados','The covered faces'),
 L('Dário ofereceu dinheiro pela fotografia sem os panos. As pessoas autorizaram apenas os objectos. Ajuda-me a ordenar as legendas.','Dário offered money for the uncovered photo. The people authorised only their objects. Help sort the captions.'),
 [[L('Galeria','Gallery'),L('Um barco de madeira ocupa a primeira posição.','A wooden boat is first.')],[L('Autorização','Consent'),L('A segunda pessoa permite que se mostre apenas a chave.','The second person agreed to show only a key.')],[L('Retrato','Portrait'),L('A última autorização menciona uma árvore em miniatura.','The last release mentions a miniature tree.')]],
 L('Como expões os objectos sem revelar os rostos?','How do you display the objects while keeping faces private?'),[L('Barco, chave, árvore','Boat, key, tree'),L('Chave, árvore, barco','Key, tree, boat'),L('Árvore, barco, chave','Tree, boat, key')],0,
 L('A árvore foi esculpida pelo Ivo, de Montepuez. Ele guardou o correio da noite da cheia.','Ivo in Montepuez carved the tree. He kept the mail from the night of the flood.')],
 ['Montepuez','Ivo',L('O caminho das abelhas','The bee trail'),
 L('A chuva apagou o trilho do apicultor. Procura a árvore marcada e compara as caixas do abrigo.','Rain washed away the beekeeper’s trail. Find the marked tree and compare the shelter boxes.'),
 [[L('Trilho','Trail'),L('O guia desenhou uma folha sobre duas linhas.','The guide drew a leaf over two lines.')],[L('Árvore','Tree'),L('Fotografaste uma folha, duas linhas e uma estrela azul na casca.','Your picture shows a leaf, two lines and a blue star on the bark.')],[L('Abrigo','Shelter'),L('Há três caixas. A da estrela azul tem um selo que resistiu à chuva.','There are three boxes. The blue star seal survived the rain.')]],
 L('Que caixa devolves ao apicultor?','Which box belongs to the beekeeper?'),[L('A das duas folhas','Two leaves'),L('A do sol','The sun'),L('A da estrela azul','The blue star')],2,
 L('A caixa tem um carimbo de Cuamba num dia sem comboios. Ernesto guardou o livro de turnos.','The Cuamba postmark dates from a day with no trains. Ernesto saved the duty log.')],
 ['Cuamba','Ernesto',L('Duas horas certas','Two right times'),
 L('Aqui o relógio da rua adianta sete minutos. Compara os bilhetes com o quadro de turnos da estação.','The street clock runs seven minutes fast. Match the tickets to the station duty board.'),
 [[L('Cais','Pier'),L('No talão da travessia, o cais abriu às 05h10.','The crossing slip says the pier opened at 05:10.')],[L('Posto','Office'),L('No registo do posto, a troca de turno foi às 05h17.','The duty log records the shift change at 05:17.')],[L('Plataforma','Platform'),L('Na maquete, o comboio das 05h24 ficou na estação. Só os turnos mudaram.','On the model the 05:24 train stayed at the station. Only the shifts changed.')]],
 L('Que ordem respeita os três talões?','Which order matches the three slips?'),[L('Posto, cais, comboio','Office, pier, train'),L('Cais, posto, comboio','Pier, office, train'),L('Comboio, posto, cais','Train, office, pier')],1,
 L('As horas marcavam turnos. Um envelope destinado à Teresa, em Lichinga, traz a palavra «neve».','The times marked shifts. An envelope for Teresa in Lichinga says “snow”.')],
 ['Lichinga','Teresa',L('O lado B da neve','Side B of the static'),
 L('Neve é o nome que dávamos ao ruído da rádio. A capa da cassete rasgou-se. Junta as duas metades e ouve as pausas.','We called radio static snow. The cassette cover tore in half. Put it together and listen for the pauses.'),
 [[L('Estante','Shelf'),L('A metade esquerda da capa tem duas marcas curtas.','The left half has two short marks.')],[L('Arquivo','Archive'),L('A metade direita termina com uma linha longa.','The right half ends in a long line.')],[L('Leitor','Player'),L('Lado B • curto, curto, longo. É o ritmo ouvido no cais.','Side B • short, short, long. The same rhythm as the pier.')]],
 L('Que faixa coincide com a capa?','Which track matches the cover?'),['B   • • —','A   — • •','A   • — •'],0,
 L('Teresa reconheceu a voz do Dário. Uma folha de chá prensada no envelope aponta para Gurué.','Teresa recognised Dário. A pressed tea leaf inside points to Gurué.')],
 ['Gurué','Rosa Bela',L('A colheita fora de época','An early harvest'),
 L('Assinaram uma factura em meu nome. A data está errada. Ajuda-me a descobrir o que saiu do armazém.','Someone signed an invoice in my name. The date is wrong. Help me find what left the warehouse.'),
 [[L('Parcelas','Plots'),L('A parcela A não tinha folhas. B e C estavam em repouso.','Plot A had no leaves. B and C were resting.')],[L('Chuva','Rain log'),L('A chuva parou a colheita durante três dias, incluindo o dia da factura.','Rain halted picking for three days, including the invoice date.')],[L('Balança','Scales'),L('A caixa pesava 18 kg. O lote de chá pesa 6 kg e o fardo de cobertores pesa 18 kg.','The crate weighed 18 kg. Tea weighs 6 kg and the bundle of blankets 18 kg.')]],
 L('O que ia no lugar do chá?','What travelled instead of tea?'),[L('Chá da parcela A','Tea from A'),L('Caixas vazias','Empty boxes'),L('Cobertores','Blankets')],2,
 L('Escondiam ajuda entre mercadorias. A factura tem o desenho de uma ponte de Mocuba.','Relief supplies travelled among goods. The invoice shows a bridge in Mocuba.')],
 ['Mocuba','Ana',L('Uma ponte para dois lados','A bridge both ways'),
 L('Alguém fugiu com uma mala igual à tua. Atravessa a ponte e confere as marcas antes de acusar alguém.','Someone ran away carrying a case like yours. Cross the bridge and check the marks before blaming anyone.'),
 [[L('Forro','Lining'),L('As duas malas têm o mesmo forro de algodão.','The two cases have matching cotton linings.')],[L('Oficina','Workshop'),L('Há quarenta talões com o mesmo desenho de furos.','Forty slips have the same pattern of holes.')],[L('Costura','Seam'),L('Os remendos têm a mesma data e números de série diferentes.','The patches have the same date but different serial numbers.')]],
 L('Que explicação dás à portadora?','What do you tell the owner?'),[L('É a minha mala.','It’s my case.'),L('Foram feitas em conjunto.','They were made together.'),L('O forro é diferente.','The lining is different.')],1,
 L('Ana confirma que costuraram dezenas de malas nessa noite. Os talões vieram da gráfica do Bento em Quelimane.','Ana confirms dozens of cases were made that night. Bento printed the slips in Quelimane.')],
 ['Quelimane','Bento',L('O comboio que nunca partiu','The train that never left'),
 L('A Sara enviou-me a gravação. Se a Rosa tinha um comboio de Nacala a Maputo, como passou de uma linha para outra?','Sara sent the tape. If Rosa had a train from Nacala to Maputo, how did it change networks?'),
 [[L('Gráfica','Print shop'),L('05h10 · A primeira ligação atravessava água, sem ponte.','05:10 · The first link crossed water with no bridge.')],[L('Terminal','Terminal'),L('05h17 · A segunda levava quinze passageiros pela estrada.','05:17 · The second carried fifteen passengers by road.')],[L('Oficina','Workshop'),L('05h24 · O último mensageiro pedalou até à estação.','05:24 · The last courier pedalled to the station.')]],
 L('Completa as correspondências por ordem.','Fill in the connections in order.'),[L('Barco, chapa, bicicleta','Boat, minibus, bicycle'),L('Chapa, barco, comboio','Minibus, boat, train'),L('Bicicleta, comboio, chapa','Bicycle, train, minibus')],0,
 L('A Carruagem Zero era uma rede de pessoas. Cada uma guardava um lugar para quem não podia pagar. Em Tete ficou um bilhete por usar.','Carriage Zero was a network of people. Each saved a seat for someone unable to pay. In Tete one ticket went unused.')],
 ['Tete','Dalila',L('A margem riscada','The erased bank'),
 L('Doze anos à espera deste bilhete. Atravessa a ponte. Vê até onde a água subiu no mural e pergunta à família quem ficou no cais.','I waited twelve years for this ticket. Cross the bridge. Check the flood line on the mural and ask the family who was left behind.'),
 [[L('Mural','Mural'),L('A água cobriu o cais novo às 05h10. A seta aponta para o antigo.','Water covered the new pier at 05:10. An arrow points to the old one.')],[L('Cais antigo','Old pier'),L('O registo salta das 05h10 para as 05h24. Alguém raspou uma linha na margem oeste.','The log jumps from 05:10 to 05:24. Someone scraped off a line on the west bank.')],[L('Família','Family'),L('A mãe segurava duas passagens das 05h17. Só uma foi picada.','The mother held two tickets for 05:17. Only one was punched.')]],
 L('Qual é a viagem que falta no livro?','Which crossing is missing?'),['05h10','05h24','05h17'],2,
 L('Dalila encaixa o bilhete na página rasgada. «Foi o filho que atravessou. Veio hoje de Moatize, à tua procura.» Encontra Dário no terminal, junto à ponte.','Dalila fits the ticket to the torn page. “The son crossed. He came from Moatize today looking for you.” Meet Dário at the terminal near the bridge.')],
 ['Tete · Moatize','Dário',L('O lugar de Dário','Dário’s seat'),
 L('«A Horizonte diz que a Rosa escolheu quem ia no barco. Tens a fita? Há uma voz que não ouvi em doze anos.» Compara a gravação e a fotografia da Celina.','“Horizonte says Rosa picked the passengers. Do you have the tape? I haven’t heard that voice in twelve years.” Compare the recording and Celina’s photo.'),
 [[L('Fotografia','Photograph'),L('Celina reconheceu o irmão no barco. Na mão dele há um bilhete picado.','Celina recognised her brother aboard. He is holding a punched ticket.')],[L('Gravação','Recording'),L('Na fita uma mulher chama «Dá, agarra bem a mala!». Só a mãe o tratava assim.','On the tape a woman calls “Dá, hold on to that bag!” Only his mother used that name.')],[L('Passagem','Pass'),L('No verso do bilhete inteiro há a assinatura da mãe. O papel nunca passou pelo alicate do cais.','The intact ticket bears the mother’s signature. It was never punched at the pier.')]],
 L('De quem era o lugar vazio?','Whose seat was empty?'),[L('Da mãe de Dário','Dário’s mother’s'),L('Da Rosa','Rosa’s'),L('Do Dário','Dário’s')],0,
 L('Dário baixa a pasta da Horizonte. «Passei a vida a pensar que ela me tinha deixado ir sozinho.» Da dobra cai um recibo. A mãe pagou duas refeições em Chimoio no dia seguinte. Para quem era a segunda?','Dário lowers his Horizonte folder. “I thought she sent me away alone.” A receipt falls out. His mother paid for two meals in Chimoio the next day. Who was the other one for?')]
]}
const northCities=['Nacala-Porto','Pemba','Montepuez','Cuamba','Lichinga','Gurué','Mocuba','Quelimane','Tete','Chimoio','Dondo','Beira','Vilankulo','Inhambane','Maxixe','Xai-Xai','Chókwè','Matola','Maputo']
function northDefaults(){return {...windowDefaults(),...lagoonDefaults(),...pierDefaults(),...maxixeDefaults(),...xaiDefaults(),...ckDefaults(),...mtDefaults(),...mpDefaults(),...homeDefaults(),...hall33Defaults(),...radio34Defaults(),...pier35Defaults(),...mail36Defaults(),...last40Defaults(),...endDefaults41(),reports:0,notes:0,tete:0,chimoio:0,record:0,dusk:false,beira:0,disc:0,supply:0,session:0,dondo:0,invite:0,jersey:false,best:0,legacy:false}}
function caseNumber(g){return g.area===23?20:g.area===22?19:g.area===21?18:g.area===20?17:g.area===19?16:g.area===18?15:g.area===17?14:g.area===16?12:g.area===15?11:g.area===14?10:g.area===13&&g.reports>=9?9:g.area-5}
function marks(g,id=caseNumber(g)+5){return id===36?(g.memory40?15:0):id===35?(g.vote39?15:0):id===34?(g.answer38?15:0):id===33?(g.free37?15:0):id===32?(g.aid36?15:0):id===31?(g.stance35?15:0):id===30?(g.phase34===4?15:0):id===29?(g.heard33===3?15:0):id===28?(g.leg32===4?15:0):id===27?g.archive:id===26?g.budget:id===25?g.funder:id===24?g.stamp:id===23?g.dishes:id===22?g.audit:id===21?g.sealed:id===20?g.scoreCard:id===19?g.glass:id===18?g.proof:id===17?g.beira:id===16?g.dondo:id===15?g.chimoio:id>=13?(g.tete>>>((id-13)*4))&15:(g.notes>>>((id-5)*4))&15}
function northMission(g){
 if(g.reports>=30)return endGoal41(g)
 if(g.reports>=28)return routeGoal40(g)
 if(g.reports===27)return mail36Goal(g)
 if(g.reports===26)return pier35Goal(g)
 if(g.reports===25)return radio34Goal(g)
 if(g.reports===24)return [33,2,2,g.order33.length<3?L('Distribui as cadeiras no centro comunitário ou em J.','Arrange chairs at the community centre or in J.'):g.voices33.includes('0')?L('Reúne três depoimentos em J.','Collect three accounts in J.'):L('Dá a palavra na assembleia junto da Bina.','Give the floor at the meeting near Bina.')]
 if(g.reports===23)return homeGoal(g)
 if(g.reports===22)return [31,23,2,archiveGoal(g)]
 if(g.reports>=20)return mpMission(g)
 if(g.reports===19)return mtMission(g)
 if(g.reports===18)return ckMission(g)
 if(g.reports===17)return xaiMission(g)
 if(g.reports===16)return maxixeMission(g)
 if(g.reports===15)return pierMission(g)
 if(g.reports===14)return glassMission(g)
 if(g.reports===13)return saraMission(g)
 if(g.reports===12)return beiraMission(g)
 if(g.reports===11)return dondoMission(g)
 if(g.reports===10)return canteenMission(g)
 const id=Math.min(13,g.reports+5),r=itinerary()[g.reports],bits=marks(g,g.reports+5)
 const i=[0,1,2,3].find(i=>!(bits&(1<<i)))||0
 return [9+g.reports,id,i,i?L('Investiga','Inspect')+' · '+r[4][i-1][0]+'  ('+[1,2,3].filter(n=>bits&(1<<n)).length+'/3)':(bits===15?L('Resolver com ','Solve with '):L('Fala com ','Meet '))+r[1]+'.']
}
function northHint(){
 const [m,id,i]=mission()
 if(m===9&&i===1)return L('Nada em direcção à bóia e escolhe Mergulhar. Também podes pedir a fotografia à Yara na praia.','Swim to the buoy and choose Dive. You can also ask Yara on the beach for a picture.')
 return i?L('Segue a linha amarela. Usa E em cada ponto para guardar a prova.','Follow the yellow route. Press E at each point to save the evidence.'):L('Fala com a pessoa marcada. Podes reler todas as provas antes de responder.','Talk to the marked person. You can reread every clue before answering.')
}
function northStops(){
 if(game.area===14)return manicaStops
 if(game.area===15)return dondoStops
 if(game.area===16)return beiraStops
 if(game.area===17)return lagoonStops
 if(game.area===18)return pierStops
 if(game.area===19)return maxixeStops
 if(game.area===20)return xaiStops
 if(game.area===21)return ckStops
 if(game.area===22)return mtStops
 if(game.area===23)return mpStops
 const p=[[-5,6],[6,3],[-7,-9],[7,-9],[0,-4],[0,16]]
 if(game.area===5){p[1]=[0,-11];p[2]=[-9,-2];p[3]=[8,-3];p[4]=[9,11]}
 if(game.area===11||game.area===13)p[4]=[3.81,5]
 if(game.area===13&&game.reports>=9){p[0]=[5,12];p[1]=[-6,4];p[2]=[7,-9];p[3]=[-7,-9]}
 if(game.area===6){p[2]=[-8,-3];p[3]=[7,-3]}
 return p.map(([x,z])=>[x,z+82])
}
function northLabel(i){
 if(game.area===14)return manicaLabel(i)
 if(game.area===15)return dondoLabel(i)
 if(game.area===16)return beiraLabel(i)
 if(game.area===17)return lagoonLabel(i)
 if(game.area===18)return pierLabel(i)
 if(game.area===19)return maxixeLabel(i)
 if(game.area===20)return xaiLabel(i)
 if(game.area===21)return ckLabel(i)
 if(game.area===22)return mtLabel(i)
 if(game.area===23)return mpLabel(i)
 const data=itinerary()[caseNumber(game)]
 if(i===0)return data[1]
 if(i<4)return data[4][i-1][0]
 if(i===5)return [5,8,9].includes(game.area)?L('Estação','Station'):L('Viagens','Departures')
 return [5,6,11,12].includes(game.area)?L('Pesca','Fishing'):L('Viveiro','Nursery')
}
let evidence=0
function northInteract(i){
 const g=game
 if(i===5)return show('ferry')
 if(g.area===14)return enterManica(i)
 if(g.area===15)return enterDondo(i)
 if(g.area===16)return show(beiraModes[i])
 if(g.area===17)return lagoonEnter(i)
 if(g.area===18)return pierEnter(i)
 if(g.area===19)return maxixeEnter(i)
 if(g.area===20)return xaiEnter(i)
 if(g.area===21)return ckEnter(i)
 if(g.area===22)return mtEnter(i)
 if(g.area===23)return mpEnter(i)
 if(i===4){
  if([5,6,11,12].includes(g.area))return act('fish')
  if(g.wood>=12)return note(L('Madeira suficiente para a casa.','Enough timber for a house.'))
  g.wood=Math.min(12,g.wood+4);return keep('play',L('Madeira','Timber')+' · '+g.wood+'/12')
 }
 if(!i)return show('contact')
 evidence=i
 if(g.area===5&&i===1&&!submerged)return show('buoy')
 if(g.area===9&&i===3)questAction('listen')
 show('evidence')
}
function northPage(next){
 const g=game,a=g.area,idx=caseNumber(g)
 if(next==='reveal'){
  const n=g.reports-1,entry=itinerary()[n]
  return panel((n===7?L('Fim do Acto II','End of Act II'):missionCode(n+9)+'  ✓')+' · '+entry[0],'<h2>'+entry[2]+'</h2><blockquote>'+entry[8]+'</blockquote><p>'+ (n===7?L('Acto III · Vai de chapa a Tete e mostra o bilhete à Dalila.','Act III · Take a minibus to Tete and show Dalila the ticket.'):taskText())+'</p>'+row(btn('book',L('Diário','Journal')),btn('play',L('Continuar','Continue'),'gold')))
 }
 if(idx<0||idx>=itinerary().length)return ''
 const r=itinerary()[idx],mask=marks(g),start=!!(mask&1)
 if(next==='buoy')return talk('Yara','A chapa está mesmo por baixo da bóia. Queres mergulhar ou preferes que eu fotografe?','The plate is right under the buoy. Dive in or shall I take the photo?',btn('dive',L('Mergulhar','Dive'),'gold'),btn('photoHelp',L('Pedir fotografia','Ask for photo')))
 if(next==='contact'){
  if(idx<g.reports)return panel(r[1],'<p>'+r[8]+'</p>'+row(closeCard(),btn('guidebook',L('Próxima pista','Next clue'),'gold')))
  const canSolve=mask===15&&g.broadcast&&idx===g.reports
  return panel(r[1]+' · '+r[0],'<p>'+r[3]+'</p>'+r[4].map(([tag,desc],i)=>'<p class="mini">'+(mask&(2<<i)?'✓ '+desc:'◇ '+tag)+'</p>').join('')+
   (canSolve?'<h2>'+r[5]+'</h2>'+r[6].map((name,j)=>btn('solve'+j,name,'full')).join(''):mask===15?'<p>'+L('Pistas guardadas. Retoma este caso quando chegares aqui na história.','Evidence saved. Return when the story reaches this case.')+'</p>':'')+
   row(closeCard(),...(!start?[btn('openCase',L('Investigar','Investigate'),'gold')]:[]),...(a===5&&!(mask&2)?[btn('photoHelp',L('Pedir fotografia','Ask for photo'))]:[])))
 }
 if(next==='evidence')return panel(r[4][evidence-1][0],'<blockquote>'+r[4][evidence-1][1]+'</blockquote>'+row(closeCard(),btn('collect',L('Guardar pista','Save clue'),'gold')),'dialog')
 return ''
}
function northAct(a){
 const g=game,idx=caseNumber(g)
 if((idx<0||idx>=itinerary().length)&&a!=='surface')return
 if(a==='dive'){g.yaw=Math.atan2(-g.x,g.z-68);park();submerged=true;return show('play')}
 if(a==='surface')return setDiving(false)
 if(a==='photoHelp'){evidence=1;return show('evidence')}
 if(a==='collect'||a==='openCase'){
  const i=a==='openCase'?0:evidence
  if(idx>=8)g.tete|=1<<((idx-8)*4+i)
  else g.notes=(g.notes|(1<<(idx*4+i)))>>>0
  submerged=false;chime(true)
  const later=!g.broadcast||idx!==g.reports
  return keep('play',later?L('Pista guardada para M','Clue saved for M')+String(9+idx).padStart(2,'0')+' · '+region():marks(g)===15?L('Provas reunidas · Volta a ','Evidence ready · Return to ')+itinerary()[idx][1]:taskText())
 }
 if(a.startsWith('solve')&&g.broadcast&&g.reports===idx&&marks(g)===15){
  if(Number(a.slice(-1))!==itinerary()[idx][7])return note(L('Revê as três provas acima e tenta de novo.','Review the three clues above and try again.'))
  g.reports++
  if(g.reports===9){relight();recover()}
  waypoint=-1;chime(true);return keep('reveal')
 }
}
function link46(from,to,pier=false){
 const a=Math.min(from,to),b=Math.max(from,to),pair=a+'-'+b
 if(pair==='18-19')return pier?L('Travessia','Ferry'):L('Autocarro','Bus')
 if(pair==='22-23'||pair==='20-21')return L('Chapa','Minibus')
 if(pair==='16-18'||b<3||pair==='5-6')return L('Barco','Boat')
 if(['14-15','15-16','4-5','4-8','5-8','8-9'].includes(pair))return L('Comboio','Train')
 return b>=17||a===14||b===14?L('Autocarro','Bus'):L('Chapa','Minibus')
}
function travelDesk(){
 const [m,mainArea]=mission(),a=game.tracking?sideArea(game.side-1):mainArea,dest=[2,0,1,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23].filter(n=>n!==game.area)
 const active=!game.roam&&(game.tracking||m<=40||game.order41)
 if(active)dest.sort((x,y)=>Number(y===a)-Number(x===a))
 return panel(region(),serviceLink41()+homeLink()+'<p class="mini">'+L('Viagens gratuitas de ida e volta. ◆ Destino da missão.','Free return trips. ◆ Tracked destination.')+'</p><div class="routes">'+dest.map(j=>{
 const pair=[j,game.area].sort((a,b)=>a-b).join('-')
 const ride=pair==='0-1'?'sail':'q-go'+j
 const kind=link46(game.area,j,pair==='18-19')
 return (pair==='18-19'?btn('mx-sail','<span>'+(active&&j===a?'◆ ':'')+region(j)+'</span><small>'+kind+'</small>','ticket '+(active&&j===a?'gold':'')):'')+btn(ride,'<span>'+(active&&j===a?'◆ ':'')+region(j)+'</span><small>'+(pair==='18-19'?L('Autocarro','Bus'):kind)+'</small>','ticket '+(active&&j===a&&pair!=='18-19'?'gold':''))
 }).join('')+'</div>'+row(closeCard(),...(game.area<=2?[btn('fish',L('Pescar','Fish'))]:[])))
}
