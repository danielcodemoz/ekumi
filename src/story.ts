// One source of truth for HUD, route, journal and the next interaction.
// Facts survive out-of-order exploration, including deliveries made on 0.4.
function headlines(){return en?['A whistle without tracks','Who runs the pier?','The order','Two weighings','A house with a memory','The blue that stays','Salimo’s bicycle','Yesterday’s voice']:['Um apito sem carris','Quem manda no cais?','A encomenda','Duas pesagens','Uma casa com memória','O azul que não sai','A bicicleta de Salimo','A voz de ontem']}
function mission(g=game){
 if(!g.bagFound)return [1,2,0,L('Investiga a mala no pontão.','Inspect the suitcase on the pier.')]
 if(!g.clock)return [1,2,1,L('Confere a hora na torre.','Read the clock on the tower.')]
 if(!g.trust)return [1,2,2,L('Mostra o bilhete à Bina.','Show Bina the ticket.')]
 if(!g.met)return [2,0,0,L('Pergunta à Amina pela mala.','Ask Amina about the case.')]
 if(!g.stall)return [2,0,1,L('Procura o toldo amarelo da Celina.','Find Celina’s yellow awning.')]
 if(!g.request&&!g.cargo&&!g.jobs)return [2,0,0,L('Volta à Amina para aceitar a entrega.','Return to Amina to take the job.')]
 if(!g.cargo&&!g.jobs)return [3,1,0,g.harvest?L('Cestos nas mangueiras','Baskets under the trees')+' · '+(g.harvest-1)+'/2':L('Fala com Safina no pomar.','Meet Safina at the orchard.')]
 if(!g.answer)return [4,0,1,g.jobs?L('Compara o recibo com a fotografia.','Compare receipt and photo.'):L('Entrega os cestos à Celina.','Bring the baskets to Celina.')]
 if(g.parts<6&&g.modelStep<3)return [5,0,g.bought?3:2,g.bought?L('Monta a casa ou usa a maquete da Lina.','Build your home or try Lina’s model.'):L('Oficina da Lina · Casa ou maquete grátis.','Lina’s workshop · House or free model.')]
 if(!g.blueMark)return [6,0,4,L('Compara o símbolo na fortaleza.','Check the symbol at the fort.')]
 const stop=g.startedRide?[1,2,3].find(i=>!(g.stamps&(1<<(i-1))))||0:0
 if(!g.bike)return [7,3,stop,!g.startedRide?L('Encontra Salimo na oficina.','Meet Salimo at the workshop.'):g.stamps===7?L('Volta a falar com Salimo.','Go back to Salimo.'):L('Confere as três paragens da encomenda.','Check the three stops on the parcel route.')]
 if(!g.broadcast)return [8,4,g.tracks===3?3:g.heard?1:0,g.tracks===3?L('Compara o mapa das linhas.','Compare the rail lines.'):g.heard?L('Ordena os sons no estúdio.','Sequence the sounds in the studio.'):L('Encontra Sara na rádio.','Meet Sara at the radio.')]
 return [9,g.area,5,L('Acto I concluído · Explora livremente.','Act I complete · Explore freely.')]
}
function goalIndex(){const [m,a,i]=mission();return game.area===a?i:5}
function taskText(){
 const [m,a,i,desc]=mission()
 if(game.roam)return region()+' · '+L('Exploração livre','Free roam')
 return game.area===a?desc:L('No terminal, segue para ','At the terminal, head to ')+region(a)+'.'
}
function chapterName(){
 const [m]=mission()
 return game.roam||m>8?region():'M0'+m+' · '+headlines()[m-1]
}
function signal(){
 for(const i of [0,.52]){tone(394,.97,.092,i,1.035);tone(521,1,.058,i,1.02);tone(790,.8,.015,i,1.05)}
}
function sampleTape(i){
 if(i===0)signal()
 if(i===1){tone(1046,.31,.052,0,.66);tone(830,.38,.033,.24,1.2)}
 if(i===2){tone(1468,.47,.085);tone(2172,.3,.018,.02);tone(1468,.43,.062,.19)}
}
const closeCard=()=>btn('play',L('Voltar','Back'))
const storyBtn=(id,pt,eng,gold=true)=>btn('q-'+id,L(pt,eng),gold?'gold':'')
function talk(title,pt,eng,...opts){return panel(title,speech(L(pt,eng))+row(closeCard(),...opts),'dialog')}
function keep(page='play',msg=''){
 waypoint=-1;save();show(page);if(msg)note(msg)
}
function respect(){return (game.beds===2?8:0)+(game.rattle?8:0)+(game.jobs?5:0)}
function book(){
 const g=game,[m,a,i]=mission()
 const done=[
  g.trust===1?L('Bina guardou a mala. O bilhete tem a letra A.','Bina kept the case. The ticket bears an A.'):L('Ficaste com a mala. Bina guardou a fotografia.','You kept the case. Bina has the photo.'),
  L('A mala era da locutora Rosa. Safina conhece estes furos.','The case belonged to Rosa. Safina knows these punch marks.'),
  L('As duas etiquetas encaixam no bilhete.','Both labels fit the ticket.'),
  g.answer===1?L('Celina confidenciou que o rapaz é Dário, seu irmão.','Celina confided the boy is her brother Dário.'):L('O livro da banca identifica Dário, irmão de Celina.','The register identifies Celina’s brother Dário.'),
  L('O rodapé da estação tem um quadrado azul.','The station skirting has a blue square.'),
  L('O relógio de Mossuril anda para trás.','The clock in Mossuril runs backwards.'),
  L('A campainha foi gravada na rádio de Nampula.','The bell was recorded at Nampula radio.'),
  L('Montagem confirmada. Um recado aponta para Nacala.','Edited tape confirmed. A message points to Nacala.')
 ]
 return panel(L('Diário de viagem','Travel journal'),'<div class="folio"><b>'+region()+'</b><span>'+L('Respeito','Respect')+' +'+respect()+'</span></div><ol class="chapters">'+headlines().map((t,j)=>'<li class="'+(j+1===m?'now':'')+'"><b>'+(j+1<m?'✓ ':'')+'M0'+(j+1)+' · '+t+'</b>'+(j+1<=m?'<small>'+(j+1<m?done[j]:taskText())+'</small>':'')+'</li>').join('')+'</ol>'+
 (g.area!==a&&m<9?'<p class="mini">'+region(a)+' · '+mission()[3]+'</p>':'')+
 (m===6&&g.blue?btn('oldBlue',L('Consultar desenho da fortaleza','Check fort sketch'),'gold full'):'')+
 (m===4&&g.jobs?btn('q-report',L('Consultar recibo da Celina','Review Celina’s receipt'),'gold full'):'')+
 (g.broadcast?btn('q-end',L('Rever o final','Replay ending'),'gold full'):'')+
 '<h2>Entreáguas</h2><p class="mini">'+(g.beds===2?'✓ ':'')+L('S01 · Uma cama a mais — ','S01 · One more bed — ')+(g.beds===1?'Lia':'Bina')+'<br>'+(g.rattle?'✓ ':'')+L('S02 · A mala que canta — Músico','S02 · The singing case — Musician')+'</p>'+
 (g.bike?'<p class="mini">'+L('Bicicleta disponível em Mossuril e Nampula.','Bicycle available in Mossuril and Nampula.')+'</p>':'')+
 row(closeCard(),btn('roam',g.roam?L('Mostrar missão','Track story'):L('Explorar livremente','Free roam')),btn('map',L('Mapa','Map'),'gold')),'center journal')
}
function departures(){
 const [m,a]=mission()
 return panel(region(),'<p>'+L('Ligações gratuitas · Podes regressar a qualquer hora.','Free connections · Come back any time.')+'</p>'+
 [2,0,1,3,4].filter(j=>j!==game.area).map(j=>{
 const route=(game.area===1&&j===0||game.area===0&&j===1)?'sail':'q-go'+j
 const vehicle=j<3&&game.area<3?L('Barco','Boat'):L('Chapa','Minibus')
 return btn(route,'<span>'+region(j)+'</span><small>'+vehicle+(j===a&&m<9&&!game.roam?'  ◆':'')+'</small>','ticket full '+(j===a&&m<9&&!game.roam?'gold':''))
 }).join('')+row(closeCard(),...(game.area<=2?[btn('fish',L('Pescar','Fish'))]:[])))
}
function travel(area){
 if(area===game.area||!Number.isInteger(area)||area<0||area>4)return
 game.area=area;game.yaw=0;building=false;riding=false;jump=lift=walkMix=0;tilt=game.first?.08:.25
 if(town())townSpawn()
 else if(area===1){game.x=-36;game.z=20;game.yaw=-pi/2}
 else{game.x=0;game.z=24}
 hero.root.rotation.y=pi-game.yaw
 relight();recover();keep('play',region())
}
function storyPage(next){
 const g=game
 if(next==='book')return book()
 if(next==='ferry')return departures()
 if(next==='case')return talk('Entreáguas   /   05h17','Um apito de comboio? Aqui nunca houve carris. A rede trouxe uma mala com um bilhete sem destino, uma fotografia e uma cassete com a data de hoje.','A train whistle? There have never been tracks here. A net caught a case with a ticket to nowhere, a photo and a cassette dated today.',storyBtn('case','Recolher a mala','Retrieve suitcase'))
 if(next==='tower')return talk('05h17','Os ponteiros pararam. No verso do bilhete, alguém desenhou este relógio com duas datas. Uma é de há doze anos. A outra é hoje.','The hands have stopped. On the ticket someone drew this clock twice. One date is twelve years ago. The other is today.',storyBtn('clock','Copiar o desenho','Copy sketch'))
 if(next==='bina'){
 const offer=!g.beds?storyBtn('bed','Ajudar na pensão','Help at the inn',false):null
 if(g.bagFound&&g.clock&&!g.trust)return talk('Bina   /   Pensão','O meu relógio também parou às 05h17. A fita diz «Não deixem a carruagem zero chegar vazia». Este A é da Amina. Vive na Ilha. Queres que guarde a mala?','My clock stopped at 05:17 too. The tape says “Don’t let carriage zero arrive empty.” A stands for Amina on the island. Shall I keep the case?',storyBtn('trust1','Guardar com Bina','Leave with Bina'),storyBtn('trust2','Levar a mala','Take the case',false),...(offer?[offer]:[]))
 return talk('Bina',g.beds===1?'A Lia espera junto à torre, do lado esquerdo. Leva-lhe a chave.':g.beds===2?'Há sempre uma cama para ti. Viste o músico na banca amarela?':'Se a mala for tua, confere as horas na torre. E se tiveres um minuto, perdi uma reserva e preciso de ajuda.',g.beds===1?'Lia is to the left of the tower. Give her the key.':g.beds===2?'You always have a bed here. Seen the musician by the yellow stall?':'If that case is yours, check the tower clock. I lost a reservation, could you lend a hand?',...(offer?[offer]:[]))
 }
 if(next==='bed')return talk('S01 · Bina','No quarto 3 só há um hóspede. No 4, uma família de cinco. Como abrimos mais um lugar?','One guest in room 3, five in room 4. How can we make space?',storyBtn('room','Trocar os quartos','Swap rooms'),storyBtn('screen','Montar um biombo','Set up a screen',false))
 if(next==='lia')return talk('Lia',g.beds===1?'A Bina encontrou um quarto? A minha irmã já adormeceu aqui no banco.':'Gosto de passar a manhã a desenhar a torre. A Bina trabalha na pensão.',g.beds===1?'Did Bina find us a room? My sister has fallen asleep on this bench.':'I spend mornings sketching this tower. Bina runs the inn.',...(g.beds===1?[storyBtn('lia','Dar a chave · 45 MT','Hand over key · 45 MT')]:[]))
 if(next==='music')return talk('S02 · '+L('A mala que canta','The singing case'),g.rattle?'O chocalho já é teu. Toca comigo?':'Trocaram as malas. A minha soa assim, duas pancadas curtas e uma longa. Escolhe pelo desenho ou pelo som.',g.rattle?'The shaker is yours. Play along?':'The bags got mixed up. Mine has two short beats and a long one. Use the pattern or listen.',storyBtn('listen','Ouvir','Listen',false),...(g.rattle?[]:[storyBtn('wrong','— • •','— • •'),storyBtn('right','• • —','• • —'),storyBtn('wrong2','• — •','• — •')]))
 if(next==='arrival')return panel('Entreáguas   /   05h17','<p>'+L('Ouve-se um apito. A Bina chama da pensão.','A whistle sounds. Bina calls from the inn.')+'</p><blockquote>'+L('«Olha a rede! Veio lá uma mala. Vais abri-la ou tens um barco para apanhar?»','“Look at the net! A case just washed up. Will you open it or do you have a boat to catch?”')+'</blockquote>'+row(btn('roam',L('Explorar primeiro','Explore first')),btn('play',L('Investigar','Investigate'),'gold')),'dialog')
 if(next==='letter')return talk('Amina','Reconheço o fecho. Esta mala era da Rosa, a locutora que desapareceu há doze anos. Não quero falar aqui. Reconheces a banca da Celina pelo toldo amarelo?','I recognise that clasp. Rosa, the radio host who disappeared twelve years ago, owned this case. Not here. Can you find Celina’s yellow awning?',storyBtn('met',g.stall?'Já conheço a banca':'Vou procurá-la',g.stall?'I know the stall':'I’ll look for her'))
 if(next==='stall')return talk('Celina','Viste os cestos vazios? A Safina usa etiquetas furadas como esse bilhete. Mostra este talão à Amina.','See the empty baskets? Safina punches her labels just like that ticket. Show this slip to Amina.',storyBtn('stall','Guardar o talão','Save the slip'))
 if(next==='receipt')return talk('Celina   /   '+L('Duas pesagens','Two weighings'),'A caixa vazia pesa o mesmo nas duas balanças. Mas esta linha do recibo é para um passageiro. Na foto há um rapaz sentado no chão do barco.','The empty box weighs the same on both scales. But this line on the receipt is for a passenger. The photo shows a boy sitting on the boat floor.',storyBtn('private','Perguntar em privado','Ask privately'),storyBtn('ledger','Ver o livro da banca','Read the ledger',false))
 if(next==='photo')return talk('Celina',g.answer===1?'É o Dário, meu irmão. Pediu-me para te dizer que guardou o outro bilhete. A varanda atrás dele é da Lina.':'O registo identifica o Dário, irmão da Celina. No verso, a morada da oficina da Lina.',g.answer===1?'That’s Dário, my brother. He says he kept the other ticket. Behind him is Lina’s balcony.':'The register identifies Celina’s brother Dário. Lina’s address is on the back.')
 if(next==='model'){
 const order=[L('Piso','Floor'),L('Paredes e fachada','Walls and front'),L('Telhado','Roof')]
 return panel('Lina   /   '+L('Maquete','Scale model'),'<p>'+L('Esta madeira veio de uma estação desmontada. Alinha as peças de baixo para cima para leres a marca. A maquete não gasta materiais.','This wood came from a dismantled station. Fit the pieces from bottom to top to see its mark. The model costs nothing.')+'</p><div class="model step'+g.modelStep+'"><i></i><i></i><i></i></div>'+[2,0,1].map(j=>j>=g.modelStep?btn('q-model'+j,order[j],'full'):'').join('')+closeCard())
 }
 if(next==='mark')return talk('Lina','Um quadrado azul no rodapé. A guia Zena tem uma cópia deste símbolo no miradouro da fortaleza.','A blue square on the skirting. Zena has a copy at the fort lookout.')
 if(next==='fortCode')return talk('Zena   /   '+L('Fortaleza','Fort'),'A marca do rodapé encaixa no desenho desta varanda. Vês a ponte? Na margem do papel lê-se «O relógio de Mossuril anda para trás». Procura o Salimo.','The mark fits this sketch of a balcony. See the bridge? The margin reads “The clock in Mossuril runs backwards.” Look for Salimo.',storyBtn('blue','Guardar o desenho','Keep sketch'))
 if(next==='salimo')return talk('Salimo',g.stamps===7?'Os horários não batem. Admito, gravei a campainha de uma emissão de ontem na rádio de Nampula. Podes ficar com a bicicleta.':'A bicicleta desceu a rua sozinha com uma encomenda da Rosa! Confere o carimbo, a tábua das marés e a fita da caixa. Podes usar a minha bicicleta ou caminhar.',g.stamps===7?'The times do not match. I recorded the bell off yesterday’s Nampula broadcast. You can borrow the bike.':'A bicycle rolled down the road with Rosa’s parcel! Check the stamp, tide gauge and ribbon. Ride my bicycle or walk.',...(g.stamps===7?[storyBtn('bike','Guardar a frequência','Save frequency')]:[storyBtn('ride','Pedalar','Cycle'),storyBtn('walk','Seguir a pé','Walk',false)]))
 if(next==='sara')return talk('Sara   /   Rádio 91.7','Esta é a voz da Rosa. Ela anuncia um comboio de Nacala a Maputo sem mudar de linha. Reconstitui os três cortes no estúdio. Repara no segundo som.','This is Rosa’s voice. She announces a direct train from Nacala to Maputo. Rebuild the three cuts in the studio. Listen for the second sound.',storyBtn('hear','Ver a fita','Inspect tape'))
 if(next==='tape'){
 const names=[L('Apito','Whistle'),L('Gaivota','Gull'),L('Campainha','Bell')]
 return panel(L('Mesa de montagem','Mixing desk'),'<p>'+L('Ordena os cortes do mais antigo ao mais recente. Cada botão toca o som e tenta encaixá-lo.','Order the cuts from earliest to latest. Each button plays a sound and tries to splice it in.')+'</p><div class="spools">'+[0,1,2].map(i=>'<b>'+(i<g.tracks?'✓':'0'+(i+1))+'</b>').join('')+'</div>'+[1,2,0].map(i=>btn('q-clip'+i,'▶　00:0'+(i*3+1)+'　'+names[i],i<g.tracks?'full gold':'full')).join('')+closeCard())
 }
 if(next==='rail')return panel('Sara   /   05h17','<div class="raillist"><span>Nacala ━ Nampula ━ Cuamba</span><span>Beira ━ Dondo ━ Chimoio</span><span>Maputo ━ Chókwè</span></div><p>'+L('Uma gaivota numa estação de montanha. Três redes diferentes. O que ouves nesta cassete?','A gull at a mountain station. Three different networks. What are you hearing?')+'</p>'+btn('q-direct',L('Um comboio directo','One direct train'),'full')+btn('q-edit',L('Várias gravações coladas','Several recordings spliced together'),'full')+closeCard())
 if(next==='decision')return talk('Sara','Alguém montou a voz da Rosa. Posso anunciar que procuramos testemunhas ou deixar um contacto reservado. Tu decides.','Someone edited Rosa’s voice. I can ask for witnesses on air or leave a private contact. You decide.',storyBtn('public','Anunciar na rádio','Go on air'),storyBtn('quiet','Contacto reservado','Private contact',false))
 if(next==='finale')return panel(L('Fim do Acto I','End of Act I'),'<h2>05h17   /   '+L('A voz de ontem','Yesterday’s voice')+'</h2><p>'+(g.broadcast===1?L('O telefone toca onze vezes. Dez pessoas reconhecem a voz. A última só diz…','Eleven calls. Ten recognise the voice. The last one simply says…'):L('À porta do estúdio, alguém deixa um envelope sem nome. Lá dentro há uma única frase.','Someone leaves an unsigned envelope outside the studio. It contains a single sentence.'))+'</p><blockquote>'+L('«Em Nacala, a plataforma flutua. Não procures carris.»','“In Nacala the platform floats. Don’t look for tracks.”')+'</blockquote><p class="mini">'+L('A viagem a Nacala fica para o Acto II. As cinco zonas continuam abertas.','Nacala awaits in Act II. All five areas remain open.')+'</p>'+row(btn('book',L('Diário','Journal')),btn('play',L('Continuar a explorar','Keep exploring'),'gold')))
 if(next==='oldBlue')return talk('Zena', 'Já encontraste o Azul do Índico. Na cópia do teu desenho vejo uma frase sobre o relógio de Mossuril. Procura Salimo por lá.', 'You already found Indian Ocean blue. Your sketch mentions a clock in Mossuril. Look for Salimo there.',storyBtn('blue','Guardar a pista','Keep clue'))
 if(next==='supply')return panel('Lina   /   '+L('Oficina','Workshop'),'<p>'+L('Recolhe madeira caída na mata de Mossuril. No estaleiro da Baía do Pomar há argila e fibra. As ferramentas são emprestadas.','Gather fallen timber in the Mossuril grove. Get clay and fibre at the Orchard Bay yard. Tools are provided.')+'</p>'+line(L('Madeira','Timber'),g.wood+' / 12')+line(L('Argila','Clay'),g.clay+' / 6')+line(L('Fibra','Fibre'),g.fibre+' / 4')+row(closeCard(),storyBtn('craft','Fabricar as seis peças','Make six parts')))
 if(next==='yard')return panel(L('Estaleiro','Boat yard'),row(closeCard(),storyBtn('gather','Recolher argila e fibra','Collect clay and fibre'),btn('freebuild',L('Blocos','Blocks'))))
 return ''
}
function townAction(i){
 if(i===5)return show('ferry')
 if(game.area===2){
  if(i===0&&game.bagFound)return show('book')
  if(i===0)signal()
  return show(['case','tower','bina','music','lia'][i])
 }
 if(game.area===3){
  if(i===0)return show('salimo')
  if(i===4){game.wood=Math.min(12,game.wood+4);hammer();return keep('play',L('Madeira · ','Timber · ')+game.wood+'/12')}
  game.stamps|=1<<(i-1);sampleTape(i-1)
  return keep('play',[L('Carimbo · ontem, 17h05','Stamp · yesterday, 17:05'),L('Maré alta · 05h17','High tide · 05:17'),L('Fita · Rádio 91.7','Ribbon · Radio 91.7')][i-1])
 }
 if(i===0)return show(game.broadcast?'finale':'sara')
 if(i===1)return show(game.tracks===3?'rail':'tape')
 if(i===2){signal();return note(L('91.7 · Repete-se um apito.','91.7 · A whistle repeats.'))}
 if(i===3)return game.broadcast?show('finale'):game.tracks===3?show('rail'):note(L('Três linhas separadas. Ouve a fita no estúdio.','Three separate lines. Check the studio tape.'))
 return note(L('Nampula · A linha para Nacala abre no Acto II.','Nampula · The line to Nacala opens in Act II.'))
}
let riding=false
function questAction(a){
 const g=game,k=Number(a.slice(-1))
 if(a.startsWith('go'))return travel(k)
 if(a.startsWith('model')){
  if(k!==g.modelStep)return note(L('Começa pela base.','Start from the base.'))
  g.modelStep++;hammer();return keep(g.modelStep===3?'mark':'model')
 }
 if(a.startsWith('clip')){
  sampleTape(k)
  if(k<g.tracks)return
  if(k!==g.tracks)return note(L('Há um corte anterior. Confere os segundos.','An earlier cut is missing. Check the times.'))
  g.tracks++;return keep(g.tracks===3?'rail':'tape')
 }
 switch(a){
 case 'case':g.bagFound=true;signal();break
 case 'clock':g.clock=true;break
 case 'trust1':case 'trust2':g.trust=k;break
 case 'bed':return show('bed')
 case 'room':case 'screen':g.beds=1;return keep('play',L('Entrega a chave à Lia junto à torre.','Give Lia the key by the tower.'))
 case 'lia':if(g.beds===1){g.beds=2;g.coins+=45;chime(true)}return keep('play','S01  ·  +45 MT')
 case 'listen':tone(410,.12,.1);tone(410,.12,.1,.22);tone(410,.65,.09,.44);return
 case 'wrong':case 'wrong2':return note(L('O som longo é o último.','The long note comes last.'))
 case 'right':g.rattle=true;return keep('play',L('S02 · Chocalho recebido','S02 · Shaker received'))
 case 'met':g.met=true;if(g.cargo||g.jobs||g.request)g.stall=true;break
 case 'stall':g.stall=true;break
 case 'private':case 'ledger':g.answer=a==='private'?1:2;return keep('photo')
 case 'blue':g.blueMark=true;g.blue=true;drawHome(g);break
 case 'ride':case 'walk':g.startedRide=true;riding=a==='ride';break
 case 'bike':g.bike=true;g.startedRide=true;break
 case 'mount':riding=!riding;return show('play')
 case 'hear':g.heard=true;break
 case 'direct':return note(L('As três redes não se tocam.','The three networks do not meet.'))
 case 'edit':return show('decision')
 case 'public':case 'quiet':
  if(mission()[0]!==8)return note(L('Resolve as pistas anteriores no diário.','Finish the earlier clues in the journal first.'))
  g.broadcast=a==='public'?1:2;signal();return keep('finale')
 case 'report':return show('receipt')
 case 'end':return show('finale')
 case 'gather':g.clay=Math.min(6,g.clay+2);g.fibre=Math.min(6,g.fibre+2);return keep('play',L('Argila ','Clay ')+g.clay+'/6 · '+L('Fibra ','Fibre ')+g.fibre+'/4')
 case 'craft':
  if(g.bought||g.wood<12||g.clay<6||g.fibre<4)return note(L('Ainda faltam materiais.','Materials still needed.'))
  g.wood-=12;g.clay-=6;g.fibre-=4;g.bought=g.crafted=true;hammer();break
 }
 keep()
}
