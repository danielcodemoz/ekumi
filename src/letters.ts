// One bitmask collection per save. Keep only IDs so a language change also translates old finds.
const postOrder=[2,0,1,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23]
const mailSpots=[[1.48,20.45],[-41,19],[60.35,13.55],[64,-67],[-57,-72],[-2,79],[3,78],[3,90],[-3,77],[3,87],[-3,91],[1.8,83],[3,93],[-1.7,76],[2.5,95],[-3.4,95],[4,95],[4,94],[4.2,86.6],[4.1,96.8],[-4.5,96.8],[4.1,96.8],[-4.3,96.8],[-4.8,97.9]]
const letterCache=[]
function papers(){return letterCache[+en]??=[
 ['Amina',L('Um fio de linha','A loose thread'),L('Celina, deixei a ponta da linha de fora. Se alguém descoser a etiqueta, guarda os dois pedaços. Um sem o outro parece lixo.','Celina, I left the thread sticking out. If someone unpicks the label, keep both pieces. One without the other looks like rubbish.')],
 ['Safina',L('Verso de uma factura','Back of an invoice'),L('Dois cestos. Dois pesos iguais. Dois preços diferentes. A Celina diz que no segundo preço está incluída uma viagem. Mas as mangas vão no mesmo barco!','Two baskets. Same weight. Different prices. Celina says the second price includes a fare. But the mangoes are on the same boat!')],
 ['Sara',L('Primeira reportagem','First assignment'),L('Grava dez segundos antes de fazeres a primeira pergunta. Às vezes é aí que está a resposta. Se ouvires um apito, compara a hora com a da torre.','Record ten seconds before your first question. Sometimes that’s where the answer is. If you hear a whistle, check the time against the tower clock.')],
 ['Salimo',L('Recibo da oficina','Workshop receipt'),L('Uma campainha nova, paga. A antiga, rachada, voltou para a dona. Pediu-me que não endireitasse o metal. Disse que a reconheceria de olhos fechados.','One new bell, paid for. The cracked one went back to its owner. She asked me not to straighten the metal. Said she’d know it with her eyes closed.')],
 ['Sara',L('Silêncio no estúdio','Quiet in the studio'),L('Quando cortares a fita, escuta o fundo. Se a mesma ave cantar duas vezes, com a mesma tosse no meio, encontraste a emenda.','When you cut the tape, listen to the background. If the same bird sings twice with the same cough halfway through, you’ve found the splice.')],
 ['Yara',L('Lápis de cera','Wax pencil'),L('O sal apaga a tinta. Gravei o número na chapa, por baixo da bóia. Se não quiseres mergulhar, chama-me. Tenho uma fotografia.','Salt eats paint. I carved the number on the plate below the buoy. Call me if you prefer to stay up here. I have a photograph.')],
 ['Nuru',L('Atrás da fotografia','Behind the photograph'),L('Prometi não mostrar os rostos. Repara nas sombras. A miúda no canto esquerdo levantou os dois braços para parecer uma vela. Funcionou.','I promised to hide their faces. Look at the shadows. The girl on the left raised both arms to look like a sail. It worked.')],
 ['Ivo',L('Um pote vazio','An empty jar'),L('O meu irmão punha o ouvido no pote e jurava que ouvia o mar. Hoje voltei a experimentar. Era o zumbido das colmeias do outro lado da parede.','My brother would put his ear to the jar and swear he heard the sea. I tried it again today. It was the hives on the other side of the wall.')],
 ['Ernesto',L('Turno da madrugada','Dawn shift'),L('Se dois relógios dizem a verdade e mesmo assim discordam, pergunta primeiro o que é que cada um marca. Uma chegada também pode ser uma partida.','If two clocks tell the truth yet disagree, ask what each is timing. One arrival can be another departure.')],
 ['Teresa',L('Lado B','Side B'),L('Quase apaguei o ruído entre as canções. Depois ouvi a minha avó a pedir que tirássemos os sapatos antes de entrar. É a única gravação que tenho da voz dela.','I nearly erased the noise between the songs. Then I heard my grandmother asking us to take our shoes off. It’s the only recording I have of her voice.')],
 ['Rosa Bela',L('Papel de embrulho','Wrapping paper'),L('Ao rapaz da rádio, devolvo-te o papel. A data estampada é a do embrulho. O chá esteve guardado muito antes disso.','To the boy from the radio station, here’s your paper back. The stamp dates the wrapping. The tea was in storage long before that.')],
 ['Ana',L('Duas margens','Two banks'),L('O meu pai escrevia as direcções como se toda a gente viesse de casa dele. Vira o papel ao contrário se chegaste pela outra margem.','My father wrote directions as if everyone started at his house. Turn the paper round if you arrived from the other bank.')],
 ['Bento',L('Bilhete de bicicleta','Bicycle ticket'),L('O passageiro do banco de trás pagou duas viagens. Uma para ele e outra para o silêncio. Fiz o caminho inteiro sem tocar a campainha.','The passenger on the back seat paid for two rides. One for himself and one for silence. I went the whole way without ringing the bell.')],
 ['Dalila',L('À luz da janela','Against the light'),L('Encosta a página à janela. A tinta desapareceu, mas quem escreveu fez tanta força que o nome ficou marcado na folha seguinte.','Hold the page to the light. The ink is gone, but whoever wrote that name pressed hard enough to leave it on the next sheet.')],
 ['Lídia',L('O giz azul','The blue chalk'),L('Paula, a miúda acabou o desenho. Pôs uma tigela na porta da cantina. Diz que, se voltar a perder-se, já sabe que desenho mostrar a quem a ajudar.','Paula, the little girl finished her drawing. She put a bowl on the canteen door. She says if she gets lost again, she knows which picture to show anyone helping her.')],
 ['Bento Júnior',L('A chamada das cinco','The five o’clock call'),L('Lurdes, a menina da tigela azul aprendeu a imitar o apito. Cantou duas notas baixas e uma alta. A Elisa bateu três vezes na mesa e a rádio da Beira respondeu. Guardei o desenho na escola.','Lurdes, the little girl with the blue bowl learnt to imitate the whistle. She sang two low notes and a high one. Elisa tapped the table three times and the Beira radio station answered. I left the drawing at the school.')],
 ['Lurdes',L('O telhado','The roof'),L('Quando o meu pai mudou a chapa do estúdio, pedi-lhe que deixasse um pedaço da antiga. Ainda hoje, se chove, sei de olhos fechados em que canto ficou.','When my father replaced the studio roof, I asked him to leave one old sheet. When it rains, I still know with my eyes shut which corner it is in.')],
 ['Noémia',L('O avesso da vela','The other side of the sail'),L('Pai, desmanchei a bainha para coser o remendo. Encontrei os meus primeiros pontos, todos tortos. Deixei-os onde estavam. Assim ainda navegamos juntos.','Dad, I unpicked the hem to sew on a patch. I found my first stitches, all crooked. I left them there. That way we still sail together.')],
 ['Amélia',L('A primeira pausa','The first rest'),L('A turma reclamava que o barco abafava o ensaio. Abri as janelas. Cantámos até ao apito e deixámos um compasso para o cais. Nunca mais precisei de contar a entrada.','The class complained that the ferry drowned out rehearsal. I opened the windows. We sang until the horn and left a bar for the pier. I never had to count them in again.')],
 ['Lena',L('À hora do barco','When the ferry comes'),L('A minha filha adivinhava se eu tinha vendido tudo pelo barulho da caixa. Se o gelo batia lá dentro, a banca estava vazia. Hoje é ela quem chega no último barco, com a caixa a bater.','My daughter could tell when I had sold everything by the sound of the box. If the ice rattled, the stall was empty. Today she comes home on the last boat, her box rattling.')],
 ['Marisa',L('A página dobrada','The folded page'),L('No primeiro dia, um livro voltou com a página do rio dobrada. «Foi para a minha avó saber onde parei», disse o menino. Agora levo dois marcadores em cada livro.','On the first day, a book came back with a corner folded on the river page. “So my grandmother would know where I stopped,” said the boy. Now I put two bookmarks in every book.')],
 ['Joana',L('O céu no livro','Sky in the ledger'),L('A minha mãe dizia que a melhor maneira de guardar uma data era desenhar o céu. Naquela terça-feira, desenhei duas nuvens e uma colher. O fotógrafo chegou à hora do almoço.','My mother said the best way to remember a date was to draw the sky. That Tuesday I drew two clouds and a spoon. The photographer arrived at lunchtime.')],
 ['Lina',L('A primeira marca','The first mark'),L('A Lídia pediu-me uma cadeira para a sala. Medi a porta duas vezes. Só me lembrei da mesa quando tentei passar com a cadeira. Foi nesse dia que comecei a levar uma fita métrica no bolso.','Lídia wanted a chair for her living room. I measured the door twice. I only remembered the table when I tried to get past it. That was the day I started carrying a tape measure.')],
 ['Íris',L('Antes da primeira partida','Before the first departure'),L('Quando cheguei à estação, a luz ainda era azul. A revisora pediu uma fotografia das mãos da mãe. Foi ela que lhe ensinou a contar os bilhetes de dois em dois.','When I got to the station the light was still blue. The ticket inspector asked for a picture of her mother’s hands. She had taught her to count the tickets in pairs.')]
]}
const envelope=group()
b(0,0,0,.76,.48,.07,0xffedba)
for(const j of [-1,1])for(const k of [-1,1])b(.18*j,.108,.046*k,.43,.034,.02,0xad7548,0,j*.53)
b(0,0,0,.135,.14,.14,0xbb422a)
b(0,.53,0,.16,.16,.16,gold,0,.78)
flush(envelope);envelope.visible=false
let openedLetter=0
const found=i=>!!(game.letters&(1<<i))
const seal=id=>id===23?'◉':id===22?'◆':id===21?'☁':id===20?'☀':id===19?'✉':id===18?'♬':id===17?'◈':id===16?'☂':id===15?'♫':id===14?'✦':L('OUVEACAMPAINHA','HEARTHEOLDBELL')[postOrder.indexOf(id)]
function nearPaper(){
 const [x,z]=mailSpots[game.area]
 return !building&&!swimming()&&Math.hypot(game.x-x,game.z-z)<2.95
}
function flutter(){
 const [x,z]=mailSpots[game.area],t=game.seconds
 envelope.visible=!found(game.area)&&!building
 envelope.position.set(x,1.37+sin(t*2.25)*.11,z)
 envelope.rotation.y=pi-game.yaw;envelope.rotation.z=.07*sin(t)

}
function sealRow(){
 return '<div class="stamps">'+postOrder.map(j=>'<span>'+(found(j)?seal(j):'·')+'</span>').join('')+'</div>'
}
function correspondence(next){
 if(next==='letters')return panel(L('Papéis encontrados','Found papers'),'<p class="mini">'+L('Procura um envelope por zona. Os 14 selos com letras escondem uma frase. Os dez símbolos são extras.','Look for one envelope per area. The 14 letter stamps hide a message. The ten symbols are bonuses.')+'</p>'+sealRow()+
 ((game.letters&16383)===16383?btn('l-bell',L('Ouvir a gravação escondida','Play hidden recording'),'gold full'):'')+
 postOrder.map(j=>found(j)?btn('l-read'+j,region(j)+' · '+papers()[j][1],'full'):line(region(j),'—')).join('')+row(btn('book',L('Diário','Journal')),closeCard()))
 if(next==='paperView'){
  const i=openedLetter,[author,title,body]=papers()[i]
  return panel(title,'<div class="sheet"><b>'+seal(i)+'</b><small>'+region(i)+'</small><p>'+body+'</p><em>'+author+'</em></div>'+sealRow()+row(btn('l-letters',L('Colecção','Collection')),closeCard()),'center stationery')
 }
}
function readPaper(a){
 if(a==='letters')return show('letters')
 if(a==='bell'&&(game.letters&16383)===16383){sampleTape(2);return note(L('Na fita, a Bina sussurra «Já podes entrar, Rosa.»','On the tape, Bina whispers “You can come in now, Rosa.”'))}
 const i=a==='pick'?game.area:Number(a.slice(4))
 if(!Number.isInteger(i)||i<0||i>23)return
 if(!found(i)){
  if(i!==game.area||!nearPaper())return
  game.letters|=1<<i;chime(true);save()
 }
 openedLetter=i;show('paperView')
}
