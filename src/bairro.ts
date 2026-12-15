// Family-run venues, each with a different object and a short story of its own.
const quarters=[
 // colour, silhouette, host, Portuguese and English names, first and second objects, postcard
 [0x01828a,0,'Naíta','Casa das Velas','Sail House','A vela tem dois remendos de capulana.','There are two capulana patches on the sail.','No molde da costureira falta um triângulo.','A triangle is missing from the seamstress’s pattern.','A minha avó reconhecia a nossa embarcação pelos remendos. Eu reconhecia-a pelo riso que chegava antes dela.','My grandmother knew our boat by its patches. I knew it by the laughter that arrived before it.'],
 [0x648329,1,'Mateus','Casa da Fruta','Fruit House','Uma das caixas tem a palavra «escola» escrita a giz.','One crate has “school” written in chalk.','O quadro marca a primeira colheita de cada turma.','The board lists each class’s first harvest.','Foram os alunos que plantaram as mangueiras. Agora voltam com os filhos na época da manga.','The pupils planted those mango trees. Now they return with their children in mango season.'],
 [0xb95339,2,'Isaura','Oficina do Tempo','Clock Workshop','Um pequeno relógio ficou sem ponteiros.','A small clock is missing its hands.','Um desenho mostra dois remos cruzados a marcar as horas.','A sketch shows two crossed oars telling the time.','Na primeira noite sem luz, fizemos um relógio para o cais. Os remos eram os ponteiros e o sino da minha bicicleta dava as horas.','During our first blackout we made a clock for the pier. The oars were its hands and my bicycle bell chimed the hours.'],
 [0x95583c,3,'Mussa','Casa do Barro','Clay House','A taça ainda tem a impressão de um polegar.','The bowl still bears a thumbprint.','Na parede há um desenho de cinco taças e cinco mãos.','The wall shows five bowls and five hands.','Cada irmão fez uma taça. A minha saiu torta. A mãe escolheu essa para servir o primeiro molho.','We each made a bowl. Mine came out crooked. That was the one Mother chose for the first helping of sauce.'],
 [0x355589,4,'Ema','Estúdio do Norte','Northern Studio','A fita tem uma etiqueta com a hora de saída da escola.','The tape label shows when school finishes.','A grelha de emissão reserva um minuto para as crianças.','The schedule gives children one minute on air.','A voz mais nova da rádio perguntou por que é que as nuvens tapam o monte. Ficámos uma semana a receber respostas.','Our youngest broadcaster asked why clouds cover the mountain. Replies came in all week.'],
 [0x225e80,0,'Ibraimo','Sala do Porto','Harbour Hall','No casco há três riscos brancos.','The hull carries three white marks.','O mapa da baía mostra três viagens no mesmo dia.','The bay chart marks three trips in a single day.','A última viagem trouxe de volta um caderno que caiu ao mar. As páginas ficaram onduladas como a baía.','On our last trip we recovered a notebook from the sea. Its pages still ripple like the bay.'],
 [0x028f9b,0,'Lúcia','Clube da Baía','Bay Club','A vela azul tem um sol amarelo.','A yellow sun decorates the blue sail.','Na prova de domingo há uma equipa sem tempo de chegada.','One crew has no finish time in the Sunday race.','Voltámos atrás para rebocar outra canoa. Quando chegámos, as duas equipas dividiram o prémio, um cesto de badjias.','We turned back to tow another canoe. At the finish both teams shared the prize, a basket of badjias.'],
 [0x9a4734,3,'Anselmo','Ateliê de Madeira','Wood Studio','A peça mais pequena é feita de sobras.','The smallest piece is made of offcuts.','Uma árvore desenhada na parede tem pássaros no lugar de folhas.','A tree on the wall has birds instead of leaves.','Cada aprendiz esculpe um pássaro com o que sobra da primeira peça. Já vamos na terceira árvore.','Each apprentice carves a bird from the scraps of their first piece. We are on our third tree.'],
 [0x346563,5,'Alzira','Sala dos Carris','Rail Hall','Há um vagão com uma janela pintada de amarelo.','One carriage has a yellow window.','O horário antigo tem um ramo de flores na última linha.','The last line of the timetable shows a bunch of flowers.','Quando a minha irmã voltava de férias, pintávamos uma flor no horário. Era o nosso calendário.','When my sister came home for the holidays, we painted a flower on the timetable. That was our calendar.'],
 [0x3c6947,1,'Teresa','Estufa do Planalto','Highland Nursery','Ao lado dos vasos há um pequeno termómetro.','There is a small thermometer beside the pots.','As datas de plantio estão bordadas num pano.','Planting dates are embroidered on a cloth.','A minha tia bordava um ponto azul por cada manhã fria. A manta acabou por ser o melhor registo da horta.','My aunt embroidered a blue stitch for each cold morning. The blanket became our garden’s best record.'],
 [0x397831,1,'Amélia','Casa do Chá','Tea House','As folhas mais novas estão separadas num cesto.','The youngest leaves are in a separate basket.','O desenho da encosta repete-se na chávena.','The hillside pattern appears again on a cup.','Desenhei o monte na chávena para o meu pai. Mesmo longe, ele toma o chá a olhar para casa.','I painted the hill on Father’s cup. Even far away, he has tea looking homeward.'],
 [0x997132,6,'Faizal','Casa do Rio','River House','A maquete da ponte tem uma linha azul.','There is a blue line on the model bridge.','A linha coincide com uma marca no caderno do barqueiro.','It lines up with a mark in the boatman’s log.','O meu avô media a altura do rio com um fio. Com esse fio, a turma dele desenhou a primeira ponte da escola.','Grandfather tracked the river height with string. His class used it to draw the school’s first bridge.'],
 [0x15806b,5,'Zita','Clube do Pedal','Cycle Club','Uma roda antiga ocupa o lugar do relógio.','An old wheel hangs where the clock used to be.','O mapa assinala os quintais onde se pode encher um pneu.','The map marks yards where riders can pump up a tyre.','No primeiro passeio levámos todos uma bomba. Hoje basta uma, porque já conhecemos os vizinhos.','We each brought a pump on our first ride. Now one is enough because we know the neighbours.'],
 [0xb33826,6,'Manuel','Galeria da Ponte','Bridge Gallery','Uma torre da maquete tem uma faixa branca.','One tower in the model has a white stripe.','O desenho do Zambeze marca o mesmo ponto nas duas margens.','The drawing of the Zambezi marks the same spot on both banks.','Do outro lado do rio, o meu irmão pintava a mesma ponte. Só juntámos os desenhos quando nos encontrámos a meio.','My brother was painting the same bridge across the river. We joined the drawings when we met in the middle.'],
 [0xc96928,3,'Marta','Galeria da Serra','Ridge Gallery','A escultura muda de perfil quando andas de lado.','The sculpture changes profile as you walk around it.','O esboço mostra uma montanha desenhada de olhos fechados.','The sketch shows a mountain drawn with closed eyes.','O meu primeiro professor pedia que desenhássemos a serra de memória. Bastava uma curva para sabermos de onde cada um a via.','Our teacher asked us to draw the ridge from memory. One curve told us where each person had seen it from.'],
 [0x1c7665,4,'Júlio','Rádio do Campo','Pitch Radio','O microfone tem uma fita com o número oito.','There is a strip of tape marked eight on the microphone.','Na pauta, o relato começa com oito palmas.','The script opens with eight claps.','A equipa não tinha hino. As oito palmas que gravámos no recreio ainda abrem a transmissão de cada jogo.','The team had no anthem. The eight claps we recorded in the schoolyard still open every match.'],
 [0x177f83,0,'Celeste','Casa da Maré','Tide House','A vela tem três remendos de capulana.','Three patches of capulana mend the sail.','O desenho do Chiveve mostra o mangal entre duas pontes.','The drawing of the Chiveve shows mangroves between two bridges.','Quando o barco deixou de sair, a minha irmã fez da vela um toldo. Ainda hoje almoçamos debaixo dela.','When the boat stopped sailing, my sister turned its sail into an awning. We still eat lunch under it.'],
 [0x198379,0,'Rui','Casa das Velas','Sail House','O pano triangular tem uma bainha dupla.','The triangular cloth has a double hem.','Três linhas no mapa seguem os canais entre os bancos de areia.','Three lines on the chart follow channels between sandbanks.','A minha filha já remendava velas quando mal chegava à mesa. Ficou com a agulha e comigo ficou este dedal.','My daughter was mending sails when she could barely reach the table. She kept the needle and I kept this thimble.'],
 [0xb66235,4,'Ilda','Arquivo Sonoro','Sound Archive','O microfone tem uma fita vermelha junto ao interruptor.','There is red tape beside the microphone switch.','O desenho marca a primeira fila de janelas viradas à baía.','The sketch marks the first row of windows facing the bay.','Gravei a rua durante trinta anos. Conheço a chegada do barco pelas cadeiras que arrastam na varanda.','I recorded the street for thirty years. I recognise the ferry by the chairs scraping on the veranda.'],
 [0x19757d,4,'Nélia','Casa da Travessia','Ferry House','O microfone anunciava o último barco.','The microphone used to announce the last boat.','O painel tem duas cores. Cada cor representa uma margem.','The panel has two colours, one for each shore.','Quando era pequena, a minha mãe esperava que eu acenasse do cais. Um dia acenei a uma desconhecida. Ela acenou de volta. Desde então, aceno a toda a gente.','As a child, my mother waited for me to wave from the pier. One day I waved to a stranger. She waved back. Now I wave to everyone.'],
 [0x268375,6,'Jaime','Casa do Vale','Valley House','A maquete mostra as duas margens do Limpopo.','The model shows both banks of the Limpopo.','Uma linha azul liga a biblioteca às escolas.','A blue line links the library to the schools.','Aprendi a ler nos letreiros dos autocarros. A minha irmã tapava o destino com a mão e eu adivinhava pela primeira letra.','I learned to read from bus signs. My sister covered the destination and I guessed it from the first letter.'],
 [0x176957,1,'Júlio','Casa do Regadio','Irrigation House','O modelo mostra três canteiros da cooperativa.','The model shows three co-op beds.','Cada cor representa uma família e cada quadrado vale um turno.','Each colour represents a family. Each square is one turn.','O meu avô marcava a nossa vez com uma pedra no parapeito. Eu mudava a pedra de sítio para ele achar que já era hora de almoçar.','Grandfather put a stone on the windowsill to mark our turn. I used to move it so he would think it was lunchtime.'],
 [0xce532b,1,'Rosa','Casa das Artes','House of Arts','Um banco liga a bancada à sala de leitura.','A bench links the workshop and reading room.','A assinatura aparece debaixo do assento.','The signature is under the seat.','A minha primeira bancada era uma porta sobre dois caixotes. A Lina ainda lá desenha.','My first workbench was a door on two crates. Lina still sketches there.'],
 [0x16756b,5,'Íris','Sala da Baixa','Downtown Gallery','As colunas da estação emolduram a primeira partida.','Station columns frame the first departure.','A luz muda de janela em janela.','The light shifts from window to window.','A primeira fotografia que vendi foi a de um banco vazio. O dono da banca reconheceu a sombra do pai.','The first picture I sold was of an empty bench. A stallholder recognised his father’s shadow.']
]
const hallIndex=()=>town()?7:6
const hallName=(a=game.area)=>quarters[a][en?4:3]
function hallPoint(a){
 if(a===0)return [5.24,-26.5]
 if(a===1)return [-65.8,11]
 if(riverPlace(a))return [7.6,37.55]
 const [x,z]=centre(a)
 return [x+34.35,z+streetAxis(a)]
}
// Recessed timber screens, piers, masonry and clerestories follow the local street.
function dressFront(p,a,w,h,d,tone){
 const [ink,kind]=quarters[a],z=d*.5
 if(kind===0){
  for(let j=-3;j<=3;j++)p(w*j/8,h+.35,z-.34,.3,.74,.38,white)
  for(let j of [-1,1])p(j*w*.445,1.28,z+.92,.18,2.54,.2,ink)
 }else if(kind===1){
  for(let k=0;k<5;k++)p(0,h+.32+.26*k,0,w+.46-.12*k,.29,d+.62-k*d*.19,k%2?ink:0x55703c)
  for(let j=-2;j<=2;j++){p(j*.58,.93,z+.28,.51,.29,.32,wood);p(j*.58,1.15,z+.29,.49,.28,.33,0x789e37)}
 }else if(kind===4){
  for(let j of [-1,1])for(let i=0;i<3;i++)p(j*(w*.47-.106*i),h*.5+.4,z+.17,.089,h+.8-i*.32,.24,i===1?gold:ink)
  for(let k=0;k<3;k++)p(0,h+.3+k*.29,z-.3,w*(.76-.2*k),.32,.73,k%2?ink:white)
 }else if(kind===6){
  for(let j of [-1,1]){
   p(j*w*.447,1.32,z+.96,.35,2.64,.33,ink)
   for(let k=0;k<4;k++)p(j*(w*.447-.16*k),1.95+k*.16,z+.95,.41,.17,.3,ink)
  }
 }else{
  for(let k=-6;k<=6;k++)p(k*w/14,2.34,z+.6,.128,.34,.81,k%2?wood:ink)
  if(kind===5)for(let j of [-1,1])p(j*w*.4,1.22,z+1.02,.12,2.45,.15,wood)
  if(kind===3)for(let k=-2;k<=2;k++)p(k*.85,3.06,z+.18,.68,.73,.08,k%2?gold:ink)
 }
}
function hallExterior(a){
 const [tx,tz]=hallPoint(a),[paint,kind]=quarters[a],yaw=a===1?pi/2:riverPlace(a)?0:-pi/2
 const x=tx-sin(yaw)*1.45,z=tz-cos(yaw)*1.45
 const part=(u,y,v,w,h,d,c)=>b(x+u*cos(yaw)+v*sin(yaw),y,z-u*sin(yaw)+v*cos(yaw),w,h,d,c,yaw)
 if(a>=2){
  const w=riverPlace(a)?8.5:10.3
  part(0,2.64,-2.63,w,5.34,5.2,0xffd698)
  part(0,.53,-2.44,w+.07,1.06,5,paint)
  part(0,5.25,-2.44,w+.31,.29,5.4,white)
  for(let i=0;i<4;i++)part(0,5.55+.28*i,-2.4,w+.72-i*.66,.3,5.64-i*1.25,i%2?paint:0x733b33)
  for(let s of [-1,1]){
   for(let k=0;k<3;k++)part(s*(1.59+.86*k),2.33,.08,.71,2.49,.21,0x183946)
   for(let k=0;k<5;k++)part(s*2.46,1.48+k*.41,.23,2.72,.09,.19,paint)
   part(s*1.21,1.93,.41,.32,3.88,.45,white)
  }
  if(kind===4)for(let i=0;i<6;i++){part(0,7+i*.68,-2,.13,.68,.13,paint);part(0,7+i*.68,-2,1.65-i*.23,.1,.13,white)}
  if(kind===6)for(let j of [-1,1])for(let n=0;n<9;n++)part(j*n*.44,7.1-n*.23,.22,.47,.24,.22,paint)
  if(kind===0){part(0,7.2,-2,.15,3.96,.15,wood);for(let j=1;j<9;j++)part(j*.14,9-j*.31,-2,j*.28,.32,.09,white)}
  if(kind===5||kind===2){part(0,5.95,.1,1.93,1.93,.37,wood);part(0,5.95,.3,1.6,1.6,.13,white);part(.21,6,.41,.45,.09,.1,paint);part(0,6.22,.41,.09,.55,.1,paint)}
 }
 part(0,1.28,.15,1.87,2.59,.31,paint)
 for(let i=-3;i<=3;i++)part(i*.22,1.21,.36,.15,2.38,.08,wood)
 part(.6,1.26,.45,.13,.21,.15,gold)
 part(0,2.73,.67,3.58,.16,1.54,paint)
 part(0,3.31,.19,4.46,1.05,.22,paint)
 streetLabel(x+.32*sin(yaw),3.31,z+.32*cos(yaw),4.4,()=>hallName(a),yaw,'#82372c')
}
