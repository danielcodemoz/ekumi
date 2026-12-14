// The market, drawing school and canteen share a continuous walkable street.
const manicaStops=[[-6,76.8],[6.5,90],[9,74],[-11,73],[-7,91],[0,98]]
function isRoom(x,z){return z<82.2&&z>69.7&&Math.abs(x)>2.12&&Math.abs(x)<13.12}
function manicaLabel(i){
 return [L('Paula · Cantina','Paula · Canteen'),L('Mercado','Market'),L('Escola de desenho','Art school'),L('Armário','Cupboard'),L('Mural','Mural'),L('Terminal','Terminal')][i]
}
function canteenMission(g){
 const i=[0,1,2,3].find(j=>!(g.chimoio&(1<<j)))||0
 return [19,14,i,[
  g.chimoio===15?L('Volta à Paula e confere as datas.','Compare dates with Paula.'):L('Entra na cantina e fala com a Paula.','Meet Paula inside the canteen.'),
  L('Lê a guia na banca de fruta.','Read the fruit stall delivery slip.'),
  L('Procura o desenho na escola.','Find the drawing at the art school.'),
  L('Abre o armário da cantina.','Open the canteen cupboard.')
 ][i]]
}
function manicaHint(i){
 return [L('A partir do terminal, segue pela avenida. Entra pela porta à esquerda, debaixo do letreiro verde. Desce do veículo com F.','From the terminal, follow the avenue. Walk through the doorway on the left under the green sign. Press F to dismount.'),
 L('A balança está junto das laranjas, debaixo do toldo às riscas.','The scales are by the oranges under the striped awning.'),
 L('Entra na escola à direita. A Lídia guardou o desenho num cavalete.','Walk into the school on the right. Lídia kept the drawing on an easel.'),
 L('Regressa à cantina. Passa pela Paula e olha para o fundo à esquerda.','Back in the canteen, walk past Paula to the far left corner.')][i]
}
function recordSummary(){
 return (game.record===1?L('Li a linha autorizada.','I read the authorised entry.'):L('A Paula gravou uma declaração sem nomes.','Paula recorded a statement without names.'))+' '+
 L('Elisa chegou três dias depois da cheia. Partiu com uma criança rumo ao Dondo.','Elisa arrived three days after the flood. She left for Dondo with a child.')
}
function sketchLink(){
 return game.errands&512?btn('m-sketch',L('Caderno da Lídia','Lídia’s sketchbook'),'full'):''
}
function enterManica(i){
 if(i===4)return show('mural')
 if(!i)return show('paula')
 if(i===3&&!(game.chimoio&4))return note(L('A Paula pediu o desenho da escola antes de abrir o armário.','Paula wants the school drawing before you open the cupboard.'))
 show(['','manifest','easel','drawer'][i])
}
function manicaPage(next){
 if(next==='streetChat')return chatter()
 const g=game
 const backToStreet=()=>row(closeCard(),btn('book',L('Diário','Journal')))
 if(next==='sketch')return panel(L('A pedra que desenha','The rock that draws'),'<div class="ridge"><i></i></div><p>'+L('Lídia desenhou a mesma encosta a duas horas diferentes. Escolhe uma página para mudares a luz em Chimoio.','Lídia drew the same ridge twice. Choose a page to change the light in Chimoio.')+'</p>'+row(btn('m-morning',L('Manhã','Morning'),!g.dusk?'gold':''),btn('m-sunset',L('Poente','Sunset'),g.dusk?'gold':''))+backToStreet())
 if(next==='mural')return panel(manicaLabel(4),'<h2>'+L('Hoje na praça','Today in the square')+'</h2><p>'+L('A cooperativa procura uma caixa de fruta. Na escola, a Lídia quer terminar um desenho antes do pôr do sol.','The co-op is looking for a crate. At school, Lídia needs to finish a drawing before sunset.')+'</p>'+row(closeCard(),btn('l-jobs',L('Trabalhos locais','Local jobs'),'gold'))+sketchLink())
 if(next==='paula'){
  if(g.record)return panel('Paula · Chimoio','<blockquote>'+recordSummary()+'</blockquote><p>'+L('O Bento Júnior guardou uma maquete no Dondo. A Lídia e a cooperativa também precisam de ajuda aqui.','Bento Júnior kept a model in Dondo. Lídia and the co-op could also use help here.')+'</p>'+row(closeCard(),btn('l-jobs',L('Trabalhos','Jobs'))))
  const start=!!(g.chimoio&1),ready=g.chimoio===15&&g.reports===10
  const copy=g.reports<10?L('Ainda guardo as fichas da antiga cantina. Se encontrares um recibo em Tete, traz-mo. Podes investigar a caixa enquanto esperas.','I kept the tokens from the old canteen. Bring me any receipts you find in Tete. You can investigate the box in the meantime.'):
   L('«Lembro-me daquele dia. Paguei ao fornecedor com o dinheiro da Elisa. Mas a caixa voltou cheia. Ela ainda não tinha vindo buscar a comida.»','“I remember that day. I paid the supplier with Elisa’s money. But the box came back full. She hadn’t picked up the food yet.”')
  return panel('Paula · Chimoio','<p>'+copy+'</p>'+
   (ready?'<div class="sheet"><small>'+L('RECIBO · DIA 1','RECEIPT · DAY 1')+'</small><p>'+L('Duas refeições pagas. Uma ficha grande e uma pequena, picadas no dia 3.','Two meals paid for. One large and one small token, punched on day 3.')+'</p></div><h2>'+L('Em que dia foi servida a comida?','When was the food served?')+'</h2>'+row(btn('m-day1',L('Dia 1','Day 1')),btn('m-day3',L('Dia 3','Day 3'))):
    '<p class="mini">'+(g.chimoio===15?L('Provas guardadas. Conclui M18 para comparar o recibo.','Evidence saved. Finish M18 to compare the receipt.'):manicaHint(start?canteenMission(g)[2]:1))+'</p>')+
   row(closeCard(),...(start?[]:[btn('m-start',L('Abrir a caixa','Open the box'),'gold')])))
 }
 const j=['manifest','easel','drawer'].indexOf(next)
 if(j!==-1){
  const body=[
   L('O fornecedor recebeu o pagamento no dia 1. As duas fichas voltaram intactas. As refeições só saem quando a cantina pica as fichas.','The supplier received payment on day 1. Both tokens came back intact. Meals only leave the kitchen when the tokens are punched.'),
   L('Ao lado da porta verde, uma criança desenhou uma tigela azul. Debaixo do desenho há um recado da Paula. «Deixei as fichas na gaveta com este sinal.»','Beside the green door, a child drew a blue bowl. Paula wrote underneath, “I left the tokens in the drawer with this sign.”'),
   L('O carimbo das duas fichas diz DIA 3. A grande dá direito a uma refeição de adulto. A pequena é de criança.','Both tokens are stamped DAY 3. The large one is for an adult meal. The small one is for a child.')
  ][j]
  if(j===2&&!(g.chimoio&8))return panel(manicaLabel(3),'<p>'+L('Qual é a marca da gaveta no desenho?','Which mark matches the drawing?')+'</p>'+row(btn('m-sun',L('Sol','Sun')),btn('m-bowl',L('Tigela azul','Blue bowl')),btn('m-bird',L('Ave','Bird')))+closeCard())
  return panel(manicaLabel(j+1),'<div class="sheet">'+(j===1?'<div class="bowl"></div>':'<small>'+L('CANTINA   /   CHIMOIO','CANTEEN   /   CHIMOIO')+'</small>')+'<p>'+body+'</p></div>'+row(closeCard(),btn('m-save',L('Guardar pista','Save clue'),'gold')))
 }
 if(next==='permission')return panel(L('A folha de presenças','The attendance sheet'),'<p>'+L('Paula abre o registo e cobre as outras linhas. «Podes ler esta. Se preferires, faço uma declaração para a rádio sem dizer nomes.»','Paula opens the register and covers the other entries. “You may read this line. Or I can record a statement for the radio without naming anyone.”')+'</p>'+btn('m-line',L('Ler a linha autorizada','Read the authorised entry'),'full')+btn('m-voice',L('Gravar a declaração','Record the statement'),'full')+closeCard())
 if(next==='dispatch')return panel('M19 ✓ · Chimoio','<blockquote>'+recordSummary()+'</blockquote><p>'+L('Dário olha para a ficha pequena. «Eu já estava em Tete. Quem era a outra criança?»','Dário looks at the small token. “I was already in Tete. Who was the other child?”')+'</p><p class="mini">'+L('M20 · Viaja até ao Dondo e procura Bento Júnior junto da plataforma.','M20 · Travel to Dondo and meet Bento Júnior by the platform.')+'</p>'+backToStreet())
}
function manicaAct(a){
 const g=game
 if(a==='chat')return streetTalk()
 if(g.errands&512){
  if(a==='sketch')return show('sketch')
  if(mode==='sketch'&&(a==='sunset'||a==='morning')){g.dusk=a==='sunset';if(g.dayMinute>=0)g.dayMinute=g.dusk?1080:360;setDistrictLight();return keep()}
 }
 if(g.area!==14)return
 const i=['paula','manifest','easel','drawer'].indexOf(mode)
 if(i>=0&&dist(i)<2.3){
  if(i===3&&a==='bowl'&&g.chimoio&4){g.chimoio|=8;save();return show('drawer')}
  if(i===3&&(a==='bird'||a==='sun'))return note(L('Revê o desenho na escola.','Look at the drawing again.'))
  if(i===0&&a==='start'||i>0&&a==='save'&&(i!==3||g.chimoio&8)){
   g.chimoio|=1<<i;chime(true);return keep('play',L('Pista guardada','Clue saved'))
  }
 }
 if(g.reports!==10||g.chimoio!==15||dist(0)>=2.3)return
 if(mode==='paula'&&a==='day1')return note(L('O recibo prova o pagamento. Verifica o carimbo das fichas.','The receipt proves payment. Check the stamp on the tokens.'))
 if(mode==='paula'&&a==='day3')return show('permission')
 if(mode==='permission'&&(a==='line'||a==='voice')){
  g.record=a==='line'?1:2;g.reports=11;chime(true);return keep('dispatch')
 }
}
