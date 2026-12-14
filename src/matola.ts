// Matola • the maker's mark
const mtStops=[[-6.1,84],[-12.4,84],[6.2,84],[12.4,84],[6.3,94],[0,98]]
const mtExtras=[[-6.3,94],[-12.4,94],[12.4,94],[7.6,72],[-7.7,72]]
const mtChair=1<<24,mtCourt=1<<25
function mtDefaults(){return {stamp:0,credit:0,fitWidth:0,seatStyle:0,yard:0,yardWeek:-1,mtShirt:false}}
function validMt(g){
 const ok=(i,m)=>Number.isInteger(i)&&i>=0&&i<=m
 return [0,1,3,7,15,31].includes(g.stamp)&&(!g.stamp||g.reports>=19)&&(g.stamp===31)===(g.reports===20)&&
 ok(g.credit,2)&&!!g.credit===(g.stamp===31)&&ok(g.fitWidth,3)&&(!g.fitWidth||g.side===25&&g.progress===1)&&
 ok(g.seatStyle,2)&&!!g.seatStyle===!!(g.errands&mtChair)&&ok(g.yard,3)&&!!g.yard===!!(g.errands&mtCourt)&&
 Number.isInteger(g.yardWeek)&&g.yardWeek>=-1&&(g.yardWeek===-1||!!g.yard&&g.yardWeek<=Math.floor(g.seconds/10080))&&
 typeof g.mtShirt==='boolean'&&(!g.mtShirt||!!g.yard&&!g.jersey)
}
function mtLabel(i){
 return [L('Oficina','Workshop'),L('Amostras','Samples'),'Lina',L('Arquivo','Archive'),L('Assembleia','Assembly'),L('Chapa','Minibus'),'','','Lídia',L('Bancada','Workbench'),'Celso',L('Portão','Gate'),L('Pátio','Courtyard')][i]
}
function mtMission(g){
 const i=[0,1,3,7,15].indexOf(g.stamp)
 return [28,22,i===1&&g.seatStyle?2:i,[
 L('Pede autorização na oficina.','Ask permission in the workshop.'),
 g.seatStyle?L('Leva a amostra da Lídia à Lina.','Bring Lídia’s sample to Lina.'):L('Examina a parte de baixo dos bancos autorizados.','Inspect the underside of the approved benches.'),
 L('Pede à Lina o desenho assinado.','Ask Lina for her signed drawing.'),L('Compara as três datas no arquivo.','Compare the three dates in the archive.'),
 L('Apresenta as conclusões na assembleia.','Present the findings at the assembly.')][i]]
}
function mtHint(g){
 return [L('A oficina fica à esquerda da avenida.','The workshop is on the left.'),L('Procura dois sulcos e um ponto. A Lina guarda o desenho assinado.','Find two grooves and a dot. Lina has the signed drawing.'),L('A Lina está em frente à oficina.','Lina is opposite the workshop.'),L('A encomenda é anterior à descoberta da mala?','Was the order placed before the suitcase was found?'),L('A assembleia recebe todos os moradores.','All residents may attend the assembly.')][[0,1,3,7,15].indexOf(g.stamp)]
}
function mtSummary(){
 return (game.credit===1?L('Dei crédito à equipa da oficina.','I credited the workshop team.'):L('Li a declaração colectiva.','I read the joint statement.'))+' '+L('A encomenda dos bancos é anterior à descoberta da mala. A acta está em Maputo.','The benches were ordered before the suitcase was found. The minutes are in Maputo.')
}
function mtJobs(){return [
 [L('A cadeira da vizinha','A chair for a neighbour'),L('Mede a passagem, ajusta a largura e deixa a Lídia escolher o acabamento.','Measure the passage, adjust the width and let Lídia choose the finish.')],
 [L('Campo de todo o bairro','A pitch for everyone'),L('Ouve o clube e a vizinhança, abre uma entrada acessível e vota no futuro do pátio.','Consult the club and residents, provide step-free access and vote on the yard.')]]}
function mtPrompt(){return (game.side===25?[L('Medir a sala','Measure room'),L('Montar cadeira','Build chair'),L('Entregar protótipo','Deliver prototype')]:[L('Ouvir propostas','Hear proposals'),L('Ver entrada','Inspect gate'),L('Votar','Vote')])[game.progress]}
function mtEnter(i,side=false){
 if(side)return show((game.side===25?['mtRoom','mtBuild','mtSeat']:['mtClub','mtGate','mtVote'])[game.progress])
 return show(['mtShop','mtSample','mtLina','mtFile','mtVoice','ferry','','','mtHome','mtBench','mtClubhouse','mtEntry','mtYard'][i])
}
const mtButton=(a,t,main=false)=>btn('mt-'+a,t,main?'gold full':'full')
const mtYardTitle=()=>[L('Pátio','Courtyard'),L('Campo','Pitch'),L('Jardim','Garden'),L('Campo e jardim','Pitch and garden')][game.yard]
const mtJersey=()=>mtButton('shirt',game.mtShirt?L('Tirar camisola da Matola','Take off Matola jersey'):L('Vestir camisola da Matola','Wear Matola jersey'))
function mtReplay(){
 return (game.yard?mtJersey():'')+(game.area===22&&game.seatStyle?mtButton('design',L('Planta da cadeira','Chair plan')):'')
}
function mtPage(n){
 const g=game
 if(g?.area!==22||!n.startsWith('mt'))return ''
 const card=(name,t,items='')=>panel(name,'<p>'+t+'</p>'+items+row(closeCard())),go=mtButton
 const start=i=>g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+i,L('Começar','Start'),'gold full')
 const active=g.reports===19,lead=g.reports<19?L('A Joana espera por ti em Chókwè.','Meet Joana in Chókwè.'):active?mtMission(g)[3]:mtSummary()
 const drawing='<div class="mtSketch"><span>╱ ╱ ●</span><b>06 JUN · Lina</b></div>'
 const pick=()=>go('short',L('Baixa · Verde','Low · Green'))+go('high',L('Alta · Coral','High · Coral'))
 if(n==='mtShop')return card('M28 · '+mtLabel(0),active&&!g.stamp?L('«Leva o cartão azul. Só os três bancos com fita azul estão autorizados para a reportagem.»','“Take the blue pass. You can inspect the three benches marked with blue tape.”'):lead,active&&!g.stamp?go('pass',L('Receber autorização','Collect pass'),true):'')
 if(n==='mtSample')return card(mtLabel(1),active&&g.stamp===1?L('Há dois sulcos e um ponto debaixo dos bancos da Beira, de Chókwè e da Matola. Qual é a marca comum?','Two grooves and a dot appear under the benches from Beira, Chókwè and Matola. Which mark matches?'):lead,active&&g.stamp===1?go('circle','● ╱ ●')+go('mark','╱ ╱ ●')+go('cross','╱ ╱ ╱'):'')
 if(n==='mtLina')return card('Lina',active&&(g.stamp===3||g.stamp===1&&g.seatStyle)?L('«Este é o meu primeiro desenho assinado. Guardei-o depois da aprendizagem.»','“My first signed drawing. I kept it after my apprenticeship.”'):lead,active&&(g.stamp===3||g.stamp===1&&g.seatStyle)?drawing+go('signed',L('Recolher o desenho','Collect drawing'),true):'')
 if(n==='mtFile')return card(mtLabel(3),active&&g.stamp===7?L('6 de Junho · Desenho assinado<br>12 de Junho · Encomenda<br>19 de Junho · Descoberta da mala<br><br>Quando foi feita a encomenda?','6 June · Signed drawing<br>12 June · Order<br>19 June · Suitcase found<br><br>When was the order placed?'):lead,active&&g.stamp===7&&!g.credit?go('before',L('Uma semana antes da descoberta','One week before the discovery'))+go('after',L('Depois da descoberta','After the discovery')):'')
 if(n==='mtVoice')return card(mtLabel(4),active&&g.stamp===15?L('A equipa autoriza duas formas de apresentar a descoberta. Como vais fechar a reportagem?','The team approved two ways to report the discovery. How will you close the story?'):lead,active&&g.stamp===15?go('team',L('Dar crédito à equipa','Credit the team'))+go('joint',L('Ler a declaração colectiva','Read the joint statement')):'')
 if(n==='mtDone')return card('M28 ✓ · Matola',mtSummary(),btn('book',L('Diário','Journal'),'gold full'))
 if(n==='mtHome'||n==='mtBench')return card('S45 · Lídia',g.seatStyle?L('«A cadeira já passa entre a mesa e a parede. Vê como ficou lá fora.»','“The chair fits between the table and the wall. See it outside.”'):mtJobs()[0][1],g.seatStyle?go('design',L('Ajustar planta','Edit plan')):start(24))
 if(n==='mtRoom')return card('Lídia',L('«Entre a mesa e a parede tenho 60 cm. Deixa 5 cm livres de cada lado e aproveita toda a largura restante.»','“There are 60 cm between table and wall. Leave 5 cm on each side and use all the remaining space.”'),go('measure',L('Anotar medidas','Record measurements'),true))
 if(n==='mtBuild'){
  const w=[0,45,50,55][g.fitWidth]
  return card(mtLabel(9),L('Passagem de 60 cm · Deixa exactamente 5 cm de cada lado.','60 cm passage · Leave exactly 5 cm on each side.'),'<div class="mtMeasure"><b style="width:'+(w*100/60)+'%">'+(w?w+' cm':'')+'</b></div>'+row(...[45,50,55].map((x,i)=>btn('mt-size'+(i+1),x+' cm',w===x?'gold':'')))+(w?go('fit',L('Testar a passagem','Test fit'),true):''))
 }
 if(n==='mtSeat')return card('Lídia',L('«A mais baixa, por favor. E verde, da cor da porta da minha casa.»','“The lower one, please. And green, like my front door.”'),go('deliver',L('Entregar a cadeira verde','Deliver green chair'),true))
 if(n==='mtDesign')return card('50 cm · Lídia',L('Altera a cadeira de demonstração junto à bancada.','Adjust the display chair beside the workbench.'),pick())
 if(n==='mtClubhouse'||n==='mtYard'||n==='mtEntry')return card('S46 · '+mtYardTitle(),g.yard?L('Todos os sábados, ao fim da tarde, o bairro junta-se aqui.','Every Saturday afternoon, the neighbourhood gathers here.'):mtJobs()[1][1],g.yard?mtJersey()+(g.yardWeek!==Math.floor(g.seconds/10080)?go('meet',L('Participar no encontro semanal','Join weekly meeting'),true):L('Já participaste esta semana.','Already attended this week.')):start(25))
 if(n==='mtClub')return card('Celso',L('«O clube pediu um campo. As famílias querem sombra para ler e um lugar para conversar. A entrada tem de servir a todos.»','“The club wants a pitch. Families want shade to read and a place to talk. Everyone needs access.”'),go('hear',L('Levar as propostas ao portão','Take proposals to the gate'),true))
 if(n==='mtGate')return card(mtLabel(11),L('Qual entrada permite passar sem subir degraus?','Which entrance provides step-free access?'),go('stairs',L('Escada curta','Short staircase'))+go('ramp',L('Caminho largo e nivelado','Wide level path')))
 if(n==='mtVote')return card(mtLabel(12),L('As três propostas têm acesso nivelado. A tua escolha fica visível no pátio.','All three options have level access. Your choice will be visible in the yard.'),go('vote1',L('Campo','Pitch'))+go('vote2',L('Jardim','Garden'))+go('vote3',L('Espaço misto','Mixed space')))
 if(n==='mtMeet')return card(mtYardTitle(),[ '',L('O Celso marcou o primeiro golo. A bancada encheu-se de vizinhos.','Celso scored first. The stands filled with neighbours.'),L('A Lídia trouxe mudas de manjericão para a troca do bairro.','Lídia brought basil seedlings for the swap.'),L('Depois do jogo, juntámo-nos à sombra para ouvir a Lina.','After the match we gathered in the shade to hear Lina.')][g.yard])
 return ''
}

function mtAct(a){
 const g=game,near=i=>dist(i)<2.65
 if(a==='shirt'&&g.yard){
  g.mtShirt=!g.mtShirt;g.jersey=false
  const yaw=hero.root.rotation.y;rebuildHero(g);hero.root.rotation.y=yaw;return keep()
 }
 if(g.area!==22)return
 if(g.reports===19&&near(mtMission(g)[2])&&mode===['mtShop','mtSample','mtLina','mtFile','mtVoice'][mtMission(g)[2]]){
  if(mode==='mtShop'&&a==='pass'){g.stamp=1;return keep()}
  if(mode==='mtSample'){
   if(a!=='mark')return note(L('Dois sulcos, depois um ponto.','Two grooves, then a dot.'))
   g.stamp=3;return keep()
  }
  if(mode==='mtLina'&&a==='signed'){g.stamp=7;return keep()}
  if(mode==='mtFile'){
   if(a!=='before')return note(L('Compara os dias 12 e 19.','Compare the 12th and 19th.'))
   g.stamp=15;return keep()
  }
  if(mode==='mtVoice'&&['team','joint'].includes(a)){
   g.credit=a==='team'?1:2;g.stamp=31;g.reports=20;chime(true);return keep('mtDone')
  }
 }
 if(g.seatStyle&&a==='design')return show('mtDesign')
 if(mode==='mtDesign'&&g.seatStyle&&['high','short'].includes(a)){
  g.seatStyle=a==='high'?2:1;mtUpdate();return keep()
 }
 if(g.yard&&a==='meet'&&['mtYard','mtClubhouse','mtEntry'].includes(mode)&&g.yardWeek!==Math.floor(g.seconds/10080)){
  g.yardWeek=Math.floor(g.seconds/10080);return keep('mtMeet')
 }
 if(!sideNear())return
 const done=msg=>{
  g.errands|=1<<(g.side-1);g.coins+=fees[g.side-1];g.side=g.progress=0;g.tracking=false
  mtUpdate();chime(true);return keep('play',msg)
 }
 if(g.side===25){
  if(mode==='mtRoom'&&a==='measure'&&!g.progress){g.progress=1;return keep()}
  if(mode==='mtBuild'&&g.progress===1){
   if(/^size[123]$/.test(a)){g.fitWidth=+a[4];return keep('mtBuild')}
   if(a==='fit'){
    if(g.fitWidth!==2)return note(L('Subtrai as duas folgas aos 60 cm.','Subtract both gaps from 60 cm.'))
    g.fitWidth=0;g.progress=2;return keep()
   }
  }
  if(mode==='mtSeat'&&a==='deliver'&&g.progress===2){g.seatStyle=1;return done(L('+130 MT · Planta da cadeira','+130 MT · Chair plan'))}
 }
 if(g.side===26){
  if(mode==='mtClub'&&a==='hear'&&!g.progress){g.progress=1;return keep()}
  if(mode==='mtGate'&&g.progress===1){
   if(a!=='ramp')return note(L('Ainda há degraus.','There are still steps.'))
   g.progress=2;return keep()
  }
  if(mode==='mtVote'&&g.progress===2&&/^vote[123]$/.test(a)){
   g.yard=+a[4];return done(L('Camisola da Matola · ','Matola jersey · ')+mtYardTitle())
  }
 }
}
