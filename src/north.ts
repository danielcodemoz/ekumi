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
 [[L('Cais','Pier'),L('No talão da travessia, o cais abriu às 05h10.','The crossing slip says the pier opened at 05:10.')],[L('Pensão','Inn'),L('No livro de hóspedes, a troca de turno foi às 05h17.','The guest book records the shift change at 05:17.')],[L('Plataforma','Platform'),L('Na maquete, o comboio das 05h24 ficou na estação. Só os turnos mudaram.','On the model the 05:24 train stayed at the station. Only the shifts changed.')]],
 L('Que ordem respeita os três talões?','Which order matches the three slips?'),[L('Pensão, cais, comboio','Inn, pier, train'),L('Cais, pensão, comboio','Pier, inn, train'),L('Comboio, pensão, cais','Train, inn, pier')],1,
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
 L('A Carruagem Zero era uma rede de pessoas. Cada uma guardava um lugar para quem não podia pagar. Em Tete ficou um bilhete por usar.','Carriage Zero was a network of people. Each saved a seat for someone unable to pay. In Tete one ticket went unused.')]
]}
const northCities=['Nacala-Porto','Pemba','Montepuez','Cuamba','Lichinga','Gurué','Mocuba','Quelimane']
function northDefaults(){return {reports:0,notes:0,legacy:false}}
function marks(g,id=g.area){return (g.notes>>>((id-5)*4))&15}
function northMission(g){
 if(g.reports===8)return [17,g.area,5,L('Acto II concluído. Explora os destinos livres.','Act II complete. Explore freely.')]
 const id=g.reports+5,r=itinerary()[g.reports],bits=marks(g,id)
 const i=[0,1,2,3].find(i=>!(bits&(1<<i)))||0
 return [9+g.reports,id,i,i?L('Investiga','Inspect')+' · '+r[4][i-1][0]+'  ('+[1,2,3].filter(n=>bits&(1<<n)).length+'/3)':(bits===15?L('Resolver com ','Solve with '):L('Fala com ','Meet '))+r[1]+'.']
}
function northHint(){
 const [m,id,i]=mission()
 if(m===9&&i===1)return L('Nada em direcção à bóia e escolhe Mergulhar. Também podes pedir a fotografia à Yara na praia.','Swim to the buoy and choose Dive. You can also ask Yara on the beach for a picture.')
 return i?L('Segue a linha amarela. Usa E em cada ponto para guardar a prova.','Follow the yellow route. Press E at each point to save the evidence.'):L('Fala com a pessoa marcada. Podes reler todas as provas antes de responder.','Talk to the marked person. You can reread every clue before answering.')
}
function northStops(){
 const p=[[-5,6],[6,3],[-7,-9],[7,-9],[0,-4],[0,16]]
 if(game.area===5){p[1]=[0,-11];p[2]=[-9,-2];p[3]=[8,-3];p[4]=[9,11]}
 if(game.area===11)p[4]=[0,5]
 return p.map(([x,z])=>[x,z+82])
}
function northLabel(i){
 const data=itinerary()[game.area-5]
 if(i===0)return data[1]
 if(i<4)return data[4][i-1][0]
 if(i===5)return [5,8,9].includes(game.area)?L('Estação','Station'):L('Viagens','Departures')
 return [5,6,11,12].includes(game.area)?L('Pesca','Fishing'):L('Viveiro','Nursery')
}
let evidence=0
function northInteract(i){
 const g=game
 if(i===5)return show('ferry')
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
 const g=game,a=g.area,idx=a-5
 if(next==='reveal'){
  const n=g.reports-1,entry=itinerary()[n]
  return panel((n===7?L('Fim do Acto II','End of Act II'):missionCode(n+9)+'  ✓')+' · '+entry[0],'<h2>'+entry[2]+'</h2><blockquote>'+entry[8]+'</blockquote><p>'+ (n===7?L('A viagem a Tete fica para o Acto III. As 13 zonas continuam abertas.','Tete awaits in Act III. All 13 areas remain open.'):taskText())+'</p>'+row(btn('book',L('Diário','Journal')),btn('play',L('Continuar','Continue'),'gold')))
 }
 if(idx<0)return ''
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
 const g=game,idx=g.area-5
 if(idx<0)return
 if(a==='dive'){g.yaw=Math.atan2(-g.x,g.z-68);submerged=true;riding=false;return show('play')}
 if(a==='surface'){surfaceNow();return show('play')}
 if(a==='photoHelp'){evidence=1;return show('evidence')}
 if(a==='collect'||a==='openCase'){
  const i=a==='openCase'?0:evidence
  g.notes=(g.notes|(1<<(idx*4+i)))>>>0
  surfaceNow();chime(true);return keep('play',marks(g)===15?L('Provas reunidas','Evidence ready'):taskText())
 }
 if(a.startsWith('solve')&&g.broadcast&&g.reports===idx&&marks(g)===15){
  if(Number(a.slice(-1))!==itinerary()[idx][7])return note(L('Revê as três provas acima e tenta de novo.','Review the three clues above and try again.'))
  g.reports++;chime(true);return keep('reveal')
 }
}
function travelDesk(){
 const [m,a]=mission(),dest=[2,0,1,3,4,5,6,7,8,9,10,11,12].filter(n=>n!==game.area)
 const active=!game.roam&&m<=16
 if(active)dest.sort((x,y)=>Number(y===a)-Number(x===a))
 return panel(region(),'<p class="mini">'+L('Viagens gratuitas de ida e volta. ◆ Destino da missão.','Free return trips. ◆ Story destination.')+'</p><div class="routes">'+dest.map(j=>{
 const pair=[j,game.area].sort((a,b)=>a-b).join('-')
 const ride=pair==='0-1'?'sail':'q-go'+j
 const train=['4-5','4-8','5-8','8-9'].includes(pair)
 const kind=train?L('Comboio','Train'):j<3&&game.area<3||pair==='5-6'?L('Barco','Boat'):L('Chapa','Minibus')
 return btn(ride,'<span>'+(active&&j===a?'◆ ':'')+region(j)+'</span><small>'+kind+'</small>','ticket '+(active&&j===a?'gold':''))
 }).join('')+'</div>'+row(closeCard(),...(game.area<=2?[btn('fish',L('Pescar','Fish'))]:[])))
}
