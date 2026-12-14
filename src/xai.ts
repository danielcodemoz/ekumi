// Xai-Xai. The ledger holds only the number of checked slips, never passenger details.
const xaiStops=[[-6.6,84],[6.3,84],[-8.85,94],[0,78.4],[12.6,84],[0,98]]
const xaiExtras=[[-12.4,84],[6.37,94],[12.49,94],[8.7,64.4],[-8.4,64.4]]
const plotBit=1<<20,libraryBit=1<<21
function xaiDefaults(){return {audit:0,sortedSlips:0,paired:0,review:0,seeds:'',harvestShow:0,plotPhase:0,books:0,shelfWeek:-1,mural:false}}
const shelfNumber=g=>Math.floor(g.seconds/10080)
function validXai(g){
 const range=(v,n)=>Number.isInteger(v)&&v>=0&&v<=n
 const done=!!(g.errands&plotBit),s=g.seeds
 return [0,1,3,7,15].includes(g.audit)&&(!g.audit||g.reports>=17)&&
 range(g.sortedSlips,4)&&range(g.paired,4)&&range(g.review,2)&&
 (!g.sortedSlips||g.audit>=1)&&(!g.paired||g.audit>=3)&&
 (g.sortedSlips===4)===(g.audit>=3)&&(g.paired===4)===(g.audit>=7)&&
 !!g.review===(g.audit===15)&&!!g.review===(g.reports===18)&&
 typeof s==='string'&&/^[0-3]{0,3}$/.test(s)&&new Set(s).size===s.length&&
 (!s||done||g.side===21)&&(!(done||g.side===21&&g.progress>0)||rotationOK(s))&&
 range(g.harvestShow,2)&&!!g.harvestShow===done&&range(g.plotPhase,3)&&(done||!g.plotPhase)&&
 range(g.books,2)&&!!g.books===(g.side===22&&g.progress>0)&&typeof g.mural==='boolean'&&
 Number.isInteger(g.shelfWeek)&&g.shelfWeek>=-1&&g.shelfWeek<=shelfNumber(g)&&(g.shelfWeek<0||!!(g.errands&libraryBit))
}
function xaiLabel(i){
 return ['Elisa',L('Recibos','Receipts'),L('Condutor','Driver'),L('Ponte','Bridge'),L('Mural','Mural'),L('Viagens','Departures'),'','','Rita','Marisa',L('Escola da Baixa','Lower School'),L('Escola do Vale','Valley School'),L('Talhão','Plot')][i]
}
function xaiMission(g){
 const k=[0,1,3,7].indexOf(g.audit)
 return [26,20,[0,1,2,0][k],[L('Abre o pacote com a Elisa.','Open the parcel with Elisa.'),L('Separa os quatro recibos.','Sort the four receipts.'),L('Confere os códigos com o condutor.','Check the codes with the driver.'),L('Volta à Elisa para rever os totais.','Review the totals with Elisa.')][k]]
}
function xaiHint(g){
 return [L('A Elisa espera-te na cooperativa, à esquerda da ponte.','Meet Elisa at the co-op on the left of the bridge.'),L('Na biblioteca, procura sinais de uma oferta, uma devolução combinada ou um serviço liquidado.','Look for a gift, an agreement to repay or a settled bill at the library.'),L('No posto, combina a hora e o valor. O mesmo código pode servir para dois recibos.','At the booth match time and amount. Two slips can have the same code.'),L('Regressa à cooperativa. Escolhe quem confere as somas sem divulgar nomes.','Return to the co-op. Choose who will check the sums without sharing names.')][[0,1,3,7].indexOf(g.audit)]
}
function xaiSummary(){
 return (game.review===1?L('A associação conferiu o livro.','The association checked the ledger.'):L('A professora Marisa refez as contas.','Marisa checked the sums.'))+' '+L('Dois pagamentos de 30 MT, um único embarque. O carimbo é da cantina de Chókwè.','Two payments of 30 MT, one boarding. The stamp is from a canteen in Chókwè.')
}
function xaiJobs(){return [
 [L('O concurso de sementes','The seed contest'),L('Com a Rita, monta um calendário de três culturas. Leva a turma ao talhão ou mostra uma simulação.','Plan three crops with Rita. Take the class to the plot or show a simulation.')],
 [L('A biblioteca anda','Books on wheels'),L('Leva livros às duas escolas. Pede uma bicicleta à Marisa ou divide a carga com dois colegas. Regressa com os cartões.','Bring books to both schools. Borrow a bike from Marisa or share the load with two friends. Return with the cards.')]]}
function xaiPrompt(){
 return (game.side===21?[L('Escolher sementes','Choose seeds'),L('Semear','Sow'),L('Mostrar à turma','Present to class')]:
 [L('Preparar livros','Pack books'),L('Entregar na Baixa','Deliver in town'),L('Entregar no Vale','Deliver in the valley'),L('Devolver cartões','Return cards')])[game.progress]
}
const xButton=(code,title,main=false)=>btn('xx-'+code,title,main?'gold full':'full')
function xaiReplay(){
 if(game.area!==20)return ''
 return (game.review?xButton('ledger',L('Contas da travessia','Crossing totals')):'')+(game.errands&libraryBit?xButton('read',L('Biblioteca ambulante','Mobile library')):'')
}
function xaiEnter(i,local=false){
 if(local)return show(game.side===21?['xxSeed','xxPlant','xxFair'][game.progress]:['xxPack','xxDrop','xxDrop','xxBack'][game.progress])
 return show(['xxElisa','xxPaper','xxDriver','xxView','xxWall','ferry','','','xxRita','xxMarisa','xxSchool','xxValley','xxPlot'][i])
}
const cropLabels=()=>[L('Milho','Maize'),L('Feijão-nhemba','Cowpea'),L('Abóbora','Pumpkin'),L('Mapira','Sorghum')]
const rotationOK=s=>s.length===3&&s[1]==='1'&&s.includes('2')&&/[03]/.test(s)
const slipList=()=>[
 [2,'07h40',30,L('Serviço liquidado na cantina.','Service paid at the canteen.')],
 [0,'06h15',50,L('Oferta da vizinhança. Sem devolução.','Gift from the neighbourhood. No repayment.')],
 [1,'08h10',20,L('Adiantamento voluntário. A devolver no sábado.','Voluntary advance. To be returned on Saturday.')],
 [2,'07h40',30,L('Cantina · transporte pago na totalidade.','Canteen · transport paid in full.')]]
const stampOrder=[1,0,2,1]
function xaiPage(n){
 const g=game
 if(!g||g.area!==20||!n.startsWith('xx'))return ''
 const act=xButton,card=(title,t,items='')=>panel(title,'<p>'+t+'</p>'+items+row(closeCard()))
 const slip=(head,t)=>'<div class="xx-slip"><b>'+head+'</b>'+t+'</div>'
 const grid=(keys,values)=>'<div class="xx-grid">'+keys.map((v,j)=>'<div><small>'+v+'</small>'+values[j]+'</div>').join('')+'</div>'
 const job=i=>g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+i,L('Começar','Start'),'gold full')
 const kinds=[L('Doação','Gift'),L('Empréstimo','Loan'),L('Já pago','Paid')]
 const ledger=grid(kinds, kinds.map((_,i)=>slipList().slice(0,g.sortedSlips).reduce((v,r)=>v+(r[0]===i?r[2]:0),0)+' MT'))
 const hint=g.reports<17?L('Ainda há uma chamada por atender na Maxixe.','There is still a call to take in Maxixe.'):g.review?xaiSummary():xaiMission(g)[3]
 if(n==='xxDemo')return '<div class="pierShow"><b id="xxCaption">'+L('Talhão','Plot')+'</b>'+act('end',L('Terminar','Finish'))+'</div>'
 if(n==='xxView')return card('Limpopo · Xai-Xai',L('Daqui vês a Escola do Vale à direita e o talhão à esquerda. Atravessa a ponte a pé ou de bicicleta.','From here you can see the Valley School on the right and the plot on the left. Walk or cycle across.'))
 if(n==='xxElisa'&&!g.audit&&g.reports===17)return card('M26 · '+headlines()[25],L('Elisa abre a caixa. «A Horizonte quer cobrar estes lugares às famílias. Mas eu estava no cais e vi a vizinhança pagar viagens inteiras.»','Elisa opens the box. “Horizonte wants to charge families for these seats. I was at the pier. I saw neighbours paying entire fares.”'),act('take',L('Levar o livro para a biblioteca','Take the ledger to the library'),true))
 if(n==='xxElisa'&&g.audit===7)return card('Elisa',L('«Dois recibos têm o mesmo código. Quem pode conferir os totais antes da emissão?»','“Two receipts have the same code. Who can check the totals before we go on air?”'),ledger+act('group',L('Convidar a associação','Invite the association'),true)+act('teacher',L('Pedir à professora Marisa','Ask Marisa')))
 if(n==='xxEnd'||g.review&&['xxElisa','xxPaper','xxDriver'].includes(n))return card('M26 ✓ · Xai-Xai',xaiSummary(),ledger+slip(L('Rádio Maré · Sem nomes','Radio Maré · No names'),L('Apenas 20 MT foram emprestados. Os 60 MT já pagos correspondem a um só embarque no registo B.','Only 20 MT was lent. The 60 MT paid matches just one boarding on log B.'))+btn('book',L('Diário','Journal'),'full'))
 if((n==='xxPaper'&&g.audit===1)||(n==='xxDriver'&&g.audit===3)){
  const sort=n==='xxPaper',j=sort?g.sortedSlips:g.paired,r=slipList()[j]
  const codes=[1,0,2].map((k,i)=>String.fromCharCode(65+i)+' · '+slipList()[k][1]+' · '+slipList()[k][2]+' MT')
  return card((sort?L('Biblioteca','Library'):L('Condutor','Driver'))+' · '+(j+1)+'/4',sort?L('Em que coluna fica este recibo?','Which column fits this receipt?'):L('Qual é o registo do condutor? Confere a hora e o valor.','Which driver entry matches? Check the time and fare.'),
   slip(r[1]+' · '+r[2]+' MT',r[3])+(sort?ledger:'')+(sort?kinds:codes).map((t,i)=>act((sort?'sort':'pair')+i,t)).join(''))
 }
 if(['xxElisa','xxPaper','xxDriver'].includes(n))return card('Xai-Xai',hint)
 if(n==='xxWall')return card(L('O muro da biblioteca','The library wall'),g.mural?L('10/10 · A flor escondida ganhou cor com a chuva.','10/10 · Rain brought the hidden flower into colour.'):L('Nove desenhos, da semente ao botão. A última placa parece vazia.','Nine pictures from seed to bud. The last tile seems blank.'),act('rain',L('Esperar pelo aguaceiro','Wait for a shower'),true))
 if(n==='xxRita'&&!(g.errands&plotBit))return card('S41 · Rita',xaiJobs()[0][1],job(20))
 const calendar=grid(['I','II','III'],[0,1,2].map(i=>cropLabels()[g.seeds[i]]||'—'))
 if(n==='xxSeed')return card('Rita · '+L('Calendário','Calendar'),L('Para o concurso, escolhe um cereal, feijão-nhemba e abóbora. O feijão fica no meio. Milho e mapira são cereais.','For the contest, pick one cereal, cowpea and pumpkin. Cowpea goes in the middle. Maize and sorghum are cereals.'),
  calendar+(g.seeds.length===3?act('plan',L('Confirmar rotação','Confirm rotation'),true):cropLabels().map((t,i)=>g.seeds.includes(String(i))?'':act('seed'+i,t)).join(''))+(g.seeds?act('undo',L('Retirar a última','Remove last')):''))
 if(n==='xxPlant')return card(L('Talhão do Vale','Valley plot'),L('A turma preparou três canteiros junto à escola.','The class prepared three beds beside the school.'),calendar+act('plant',L('Semear os canteiros','Sow the beds'),true))
 if(n==='xxFair')return card('Rita · '+L('Dia da feira','Fair day'),L('«Como queres apresentar a rotação à turma?»','“How will you show the class your rotation?”'),calendar+act('field',L('Visitar os canteiros','Visit the beds'),true)+act('model',L('Apresentar a simulação','Show the simulation')))
 if(n==='xxPlot'||n==='xxRita'){
  if(!(g.errands&plotBit))return card(L('Talhão','Plot'),L('A Rita organiza o concurso na cooperativa.','Rita runs the contest at the co-op.'))
  return card(L('O teu talhão','Your plot'),(g.harvestShow===1?L('A turma visitou os canteiros.','The class visited the beds.'):L('A turma viu a simulação.','The class saw the simulation.'))+' '+L('Recebeste sementes. Altera a fase para ver o talhão mudar.','You earned seeds. Change the stage to see the plot grow.'),calendar+line(L('Fase','Stage'),[L('Semente','Seed'),L('Rebento','Shoot'),L('Folha','Leaf'),L('Colheita','Harvest')][g.plotPhase])+act('grow',L('Avançar uma fase','Advance one stage'),true))
 }
 if(n==='xxMarisa')return card('S42 · Marisa',g.errands&libraryBit?L('«Um cartão para a Baixa e um para o Vale. Escolhe a leitura desta semana.»','“One card for each school. Pick up this week’s reading.”'):xaiJobs()[1][1],g.errands&libraryBit?act('read',L('Biblioteca ambulante','Mobile library'),true):job(21))
 if(n==='xxPack')return card('Marisa',L('«A escola da Baixa fecha primeiro. Depois atravessa a ponte até ao Vale.»','“The lower school closes first. Then cross the bridge to the valley.”'),act('bike',L('Montar caixa na bicicleta grátis','Fit a crate to the free bike'),true)+act('friends',L('Dividir a carga com dois colegas','Share with two friends')))
 if(n==='xxDrop'){
  const bike=g.books===1&&(!riding||motor)
  return card(xaiLabel(sideGoal()),g.progress===1?L('A turma pediu contos. No Vale esperam os atlas.','The class asked for stories. The valley needs atlases.'):L('«É aqui que o rio muda de direcção?» A turma abre o atlas.','“Is this where the river turns?” The class opens the atlas.'),bike?act('remount',L('Voltar à bicicleta com a caixa','Get back on the delivery bike'),true):act('card',L('Entregar e recolher cartão','Deliver and collect card'),true))
 }
 if(n==='xxBack')return card('Marisa · 2/2',L('«Já tenho os dois cartões. Na próxima semana, os atlas ficam na Baixa e os contos atravessam a ponte.»','“Both cards are back. Next week the atlases stay here and the stories cross the bridge.”'),act('finish',L('Devolver cartões · 115 MT','Return cards · 115 MT'),true))
 if(n==='xxSchool'||n==='xxValley')return card(xaiLabel(n==='xxSchool'?10:11),L('A biblioteca ambulante parte da Marisa.','The travelling library starts with Marisa.'))
 if(n==='xxRead'){
  const j=shelfNumber(g),titles=[L('A margem do caderno','A page by the river'),L('O regresso do atlas','An atlas returns'),L('A sombra da capulana','The shade of a capulana')]
  const texts=[L('No mapa da avó, o rio era uma linha. Na primeira viagem, o neto precisou de duas páginas para desenhar a curva.','On grandmother’s map the river was a line. On his first trip the boy needed two pages to draw its bend.'),L('O atlas voltou mais pesado. Entre duas ilhas, alguém guardara o desenho de uma terceira.','The atlas came back heavier. Between two islands someone had tucked a drawing of a third.'),L('Na feira, a mãe estendeu a capulana. Quando terminou a história, toda a sombra estava cheia de leitores.','At the fair, mother spread out her capulana. By the end of the story every inch of shade was full of readers.')]
  return card(L('Biblioteca · Semana ','Library · Week ')+(j+1),titles[j%3],g.shelfWeek===j?slip('Marisa',texts[j%3]):act('borrow',L('Requisitar esta leitura','Borrow this story'),true))
 }
 return ''
}
function xaiAct(a){
 const g=game
 if(g.area!==20)return
 const near=i=>dist(i)<2.65
 if(a==='end'&&mode==='xxDemo')return show('xxPlot')
 if(a==='ledger'&&g.review)return show('xxEnd')
 if(mode==='xxWall'&&near(4)&&a==='rain'){
  g.mural=true
  if(xaiScene)xaiScene.rainTime=4
  return keep('play',L('Chuva no mural · 10/10','Rain on the wall · 10/10'))
 }
 if(g.reports===17){
  if(a==='take'&&mode==='xxElisa'&&near(0)&&!g.audit){g.audit=1;return followStory()}
  if(mode==='xxPaper'&&g.audit===1&&near(1)&&/^sort[012]$/.test(a)){
   if(+a[4]!==slipList()[g.sortedSlips][0])return note(L('Lê a última frase do recibo.','Read the last line of the slip.'))
   if(++g.sortedSlips===4){g.audit=3;return followStory()}
   return keep(mode)
  }
  if(mode==='xxDriver'&&g.audit===3&&near(2)&&/^pair[012]$/.test(a)){
   if(+a[4]!==stampOrder[g.paired])return note(L('Compara a hora e o valor.','Match both time and fare.'))
   if(++g.paired===4){g.audit=7;return followStory()}
   return keep(mode)
  }
  if(mode==='xxElisa'&&g.audit===7&&near(0)&&['group','teacher'].includes(a)){
   g.review=a==='group'?1:2;g.audit=15;g.reports=18;chime(true);return keep('xxEnd')
  }
 }
 if(g.errands&libraryBit){
  if(a==='read')return show('xxRead')
  if(a==='borrow'&&mode==='xxRead'){g.shelfWeek=shelfNumber(g);return keep(mode)}
 }
 if((g.errands&plotBit)&&['xxRita','xxPlot'].includes(mode)&&a==='grow'){
  g.plotPhase=(g.plotPhase+1)%4
  return keep('play',L('Talhão · Fase ','Plot · Stage ')+(g.plotPhase+1)+'/4')
 }
 if(!sideNear())return
 function finish(){
  g.errands|=1<<(g.side-1);g.coins+=fees[g.side-1];g.books=g.progress=g.side=0;g.tracking=false;chime(true)
 }
 if(g.side===21){
  if(mode==='xxSeed'&&!g.progress){
   if(/^seed[0-3]$/.test(a)&&!g.seeds.includes(a[4])&&g.seeds.length<3){g.seeds+=a[4];return keep(mode)}
   if(a==='undo'){g.seeds=g.seeds.slice(0,-1);return keep(mode)}
   if(a==='plan'){
    if(!rotationOK(g.seeds))return note(L('Um cereal, uma abóbora e o feijão no meio.','One cereal, one pumpkin, cowpea in the middle.'))
    g.progress=1;return keep('play',sideText())
   }
  }
  if(mode==='xxPlant'&&a==='plant'&&g.progress===1){g.progress=2;return keep('play',sideText())}
  if(mode==='xxFair'&&g.progress===2&&['field','model'].includes(a)){
   g.harvestShow=a==='field'?1:2;g.plotPhase=3;finish();xaiScene.demo=0;return keep('xxDemo')
  }
 }
 if(g.side===22){
  if(mode==='xxPack'&&!g.progress&&['bike','friends'].includes(a)){
   g.books=a==='bike'?1:2;g.progress=1
   if(g.books===1)return rideSelect(1)
   park();return keep('play',sideText())
  }
  if(mode==='xxDrop'&&[1,2].includes(g.progress)){
   if(g.books===1&&(!riding||motor)){if(a==='remount')return rideSelect(1);return}
   if(a==='card'){g.progress++;return keep('play',sideText())}
  }
  if(mode==='xxBack'&&g.progress===3&&a==='finish'){finish();return keep('xxMarisa',L('+115 MT · Biblioteca ambulante','+115 MT · Mobile library'))}
 }
}
