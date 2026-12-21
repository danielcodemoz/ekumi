// Contextual help uses the same objective as the map. It never grants rewards.
function missionCode(m){return 'M'+String(m).padStart(2,'0')}
function trailHint(){
 const g=game,[m,a,i]=mission()
 if(m>40)return L('No diário podes voltar à rede de transportes e escolher onde viver.','Open your journal for transport jobs and a choice of home.')
 if(m===40)return L('A vaga é gratuita. Usa E em cada paragem.','The seat is free. Use E at each stop.')
 if(m===39)return L('Testa os três serviços e confirma as garantias na praça.','Test the three services and confirm the safeguards at the square.')
 if(m===38)return L('Leva o desenho da torre à cabine dois. Faz as três perguntas e lê ou ouve a fita integral.','Bring the drawing to booth two. Ask all three questions and read or listen to the tape.')
 if(m===37)return L('Abre J e escolhe M37. Segue as etapas com E. Garante o regresso gratuito.','Open J and choose M37. Use E at each stop. Keep the free trip back.')
 if(m===36)return L('Abre J para viajar à Baía do Pomar. Usa E junto da Safina e procura as cartas sem resposta.','Open J to reach Orchard Bay. Use E near Safina to find unanswered letters.')
 if(m===35)return L('Usa J para chegar à Ilha. O registo da oficina corresponde à segunda campainha. Devolve-o no cais.','Use J to reach the island. Find the workshop record for the second bell. Return it at the pier.')
 if(m===34)return L('Abre a rádio em J. O relógio da rua adianta sete minutos. Podes ler todas as pistas sem som.','Open the radio in J. The street clock runs seven minutes fast. All clues are available without sound.')
 if(m===33)return L('Abre J para preparar a assembleia. Para ouvir os três participantes, usa E junto da Bina em Entreáguas.','Open J to prepare. Use E near Bina in Entreáguas for the three speeches.')
 if(m===32)return L('Abre J e escolhe o bilhete de regresso. Na Beira, confere o código B · 17.','Open J and choose the return ticket. In Beira, check code B · 17.')
 if(m===1&&g.jobs&&!g.trust)return L('A entrega já foi paga. Lê o recado da Bina aqui ou vai ao cais de Entreáguas. O saldo e a casa ficam contigo.','Already paid. Read Bina’s message here or visit Entreáguas pier. Your wallet and house are safe.')
 if(g.area!==a)return L('Podes explorar à vontade. Para continuar, segue a linha até ao ponto ','Explore freely. To continue, follow the line to ')+label(5)+L('. Usa E e escolhe ','. Use E and choose ')+region(a)+'.'
 if(m===31)return L('Na cabine à direita da estação, cruza as três provas. A lista distingue a espera da chegada.','At the booth to the right of the station, compare three sources. The log distinguishes waiting from arrival.')
 if(m>=29)return mpHint(g)
 if(m===28)return mtHint(g)
 if(m===27)return ckHint(g)
 if(m===26)return xaiHint(g)
 if(m===25)return maxixeHint(g)
 if(m===24)return pierHint(i)
 if(m===23)return glassHint(i)
 if(m===22)return saraHint(i)
 if(m===21)return beiraHint(i)
 if(m===20)return dondoHint(i)
 if(m===19)return manicaHint(i)
 if((m===17||m===18)&&!(marks(g)&1))return L('Fala com ','Meet ')+label(0)+L(' antes de comparar as três provas.',' before comparing the three clues.')
 if(m===17||m===18)return i?L('Segue o marcador, usa E e guarda a pista. A ponte liga as duas margens.','Follow the marker, press E and save the clue. The bridge joins the banks.'):L('Volta a falar com ','Talk again to ')+label(0)+L(' para comparar as provas.',' to compare your clues.')
 if(m===1)return [L('Procura a mala castanha à direita do pontão. Aproxima-te e usa E ou o botão amarelo.','Look to the right of the pier for a brown case. Get close and press E or tap the yellow button.'),L('Atravessa a praça até à torre. Confere os ponteiros e copia o desenho.','Cross the square to the tower. Check the hands and copy the sketch.'),L('Bina trabalha debaixo do toldo verde do Centro Comunitário. Escolhe quem guarda a mala.','Bina is under the green awning of the community centre. Decide who keeps the case.')][i]
 if(m===2)return i===1?L('A banca amarela fica à direita da rua. Pede o talão à Celina e volta à Amina.','The yellow stall is on the right. Get Celina’s slip, then return to Amina.'):L('Procura o lenço azul da Amina à esquerda da saída do pontão. Fala com ela.','Look for Amina’s blue headwrap to the left of the pier exit. Talk to her.')
 if(m===3)return !g.harvest?L('Fala primeiro com Safina. As mangueiras serão marcadas uma de cada vez.','Speak to Safina first. The mango trees will be marked one by one.'):L('Recolhe o cesto junto ao tronco marcado. Depois do segundo cesto regressa à Ilha.','Pick up the basket by the marked trunk. Return to the island after the second basket.')
 if(m===4)return g.jobs?L('Os 150 MT já estão no saldo. Escolhe como investigar o recibo. A fotografia aponta para a oficina da Lina.','You already received 150 MT. Choose how to investigate the receipt. The photo points to Lina’s workshop.'):L('Entrega os dois cestos à Celina, na banca amarela do mercado. Depois compara a fotografia e o recibo.','Deliver the baskets to Celina under the yellow market awning. Then compare the photo with the receipt.')
 if(m===5)return g.bought?L('No talhão, coloca as seis peças. Se preferires, usa a maquete da oficina.','Place all six parts at the plot, or use the model in the workshop.'):L('A Lina fica depois do mercado. Na oficina, escolhe Maquete grátis e monta de baixo para cima. Também podes comprar ou fabricar a casa.','Go past the market to Lina. Pick Free model and work from the ground up. You can also buy or craft the house.')
 if(m===6)return L('Vai até ao fim da rua, para lá do talhão. Compara o desenho junto à fortaleza.','Follow the road past the plot. Compare the sketch at the fort.')
 if(m===7)return i?L('Confere o ponto indicado. Podes percorrer as três paragens em qualquer ordem.','Check the marked stop. Visit all three in any order.'):L('Fala com Salimo ao pé da bicicleta. Podes fazer o percurso a pé.','Talk to Salimo by the bicycle. You can also walk the route.')
 if(m===8)return i===1?L('Ordena os cortes pelos segundos, do menor para o maior.','Sort the clips by time, earliest first.'):i===3?L('Observa onde os carris terminam antes de escolher a resposta.','Check where the tracks end before answering.'):L('A Sara está à esquerda da torre da rádio.','Sara stands left of the radio tower.')
 return northHint()
}
function currentCard(){
 const g=game,[m,a,i,goal]=mission(),finished=m>40
 return '<div class="current"><strong>'+ (finished?L('Campanha concluída','Campaign complete'):missionCode(m)+' · '+headlines()[m-1])+'</strong>'+threadCard(m)+'<p>'+region(a)+' · '+goal+'</p><small>'+trailHint()+'</small>'+
 (!g.trust&&g.jobs?btn('brief',L('Ler o recado da Bina','Read Bina’s message'),'full'):'')+
 (m===4&&g.jobs?btn('q-report',L('Investigar o recibo','Examine receipt'),'gold full'):'')+
 (m===6&&g.blue?btn('oldBlue',L('Consultar o desenho','Check sketch'),'gold full'):'')+
 row(...(finished?[]:[btn('track',L('Seguir missão','Track quest'),'gold')]),btn('map',L('Ver mapa','View map')) )+'</div>'
}
function helpPage(next){
 const g=game
 if(next==='guidebook'||next==='followup'){
  const t=next==='guidebook'?L('Próximo passo','Next step'):L('Amina · Entrega concluída','Amina · Delivery complete')
  return panel(t,(next==='followup'?'<p>'+L('A Celina já recebeu as mangas e pagou os 150 MT. Vê a pista que tens agora.','Celina has the mangoes and paid you 150 MT. Check your next clue.')+'</p>':'')+currentCard()+row(closeCard(),btn('book',L('Abrir diário','Open journal'))))
 }
 if(next==='brief')return talk('Bina · Entreáguas','Às 05h17 veio uma mala na rede. Conferi a hora na torre. A Amina reconheceu a mala da Rosa e os furos do bilhete nas etiquetas da fruta que entregaste. Guardei o original. A Celina tem a fotografia.','At 05:17 a case washed up in the net. I checked the tower. Amina recognised Rosa’s bag and the ticket holes in the fruit labels you delivered. I kept the original. Celina has the photo.',btn('recap',L('Juntar as pistas','Connect clues'),'gold'))
 if(next==='legacy')return panel(L('A tua partida continua','Your save continues'),'<p>'+L('Esta partida começou na Ilha, antes do prólogo de Entreáguas. Mantivemos o saldo, a casa e as entregas.','This save started on the island before the Entreáguas prologue. We kept your balance, house and deliveries.')+'</p>'+line(region(),money())+(g.jobs?btn('brief',L('Receber as pistas da Bina','Get Bina’s clues'),'full gold'):'')+btn('prologue',L('Ir a Entreáguas','Travel to Entreáguas'),'full')+btn('stay',L('Ficar aqui','Stay here'),'full'))
 return ''
}
function followStory(){
 game.tracking=game.roam=false;waypoint=-1;building=false
 if(game.area===18&&[1,2,3].includes(goalIndex()))park()
 if(game.area===15&&[2,3].includes(goalIndex()))park()
 if(game.area===14&&[0,2,3].includes(goalIndex()))park()
 const [u,w]=findRoute(goalIndex())[1]||locations()[goalIndex()]
 if(Math.hypot(u-game.x,w-game.z)>.1)game.yaw=Math.atan2(u-game.x,game.z-w)
 keep('play',taskText())
}
function aminaTalk(){
 const s=game
 if(s.jobs)return show('followup')
 if(s.cargo)return show('reminder')
 if(s.request)return show('guidebook')
 if(!s.trust)return show('guidebook')
 if(!s.met)return show('letter')
 if(!s.stall)return show('guidebook')
 return show('amina')
}
function finishDelivery(){
 const s=game
 if(!s.cargo||s.jobs)return
 Object.assign(s,{stall:true,met:true,cargo:false,request:false,harvest:0,jobs:1,coins:s.coins+150})
 delivery.visible=true
 chime(true);keep('receipt',L('Entrega concluída · +150 MT','Delivery complete · +150 MT'))
}
