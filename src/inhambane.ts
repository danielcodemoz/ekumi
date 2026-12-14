// M24 and the two optional stories share the waterfront, but keep separate progress.
const pierStops=[[8,94],[0,73],[0,66],[0,59],[-8,84],[0,98]]
const onPier=(x,z)=>Math.abs(x)<1.94&&z>=56.7&&z<76.6
function pierDefaults(){return {scoreCard:0,restOrder:0,recital:0,sharkPose:0}}
function validPier(g){
 return Number.isFinite(g.sharkPose)&&g.sharkPose>=0&&g.sharkPose<=1e7&&Number.isInteger(g.scoreCard)&&g.scoreCard>=0&&g.scoreCard<=15&&
 (!g.scoreCard||g.reports>=15&&(g.scoreCard&1)===1)&&
 [0,1,2,3].includes(g.restOrder)&&(!g.restOrder||g.scoreCard===15)&&
 [0,1,2].includes(g.recital)&&!!g.recital===(g.reports>=16)&&(!g.recital||g.restOrder===3)
}
function pierLabel(i){
 return ['Amélia',L('A · Volta','A · Return'),L('B · Pela','B · With'),L('C · Maré','C · Tide'),L('Igreja Velha','Old Church'),L('Viagens','Departures'),'','',L('Arcadas','Arcades'),'Olívia'][i]
}
function pierMission(g){
 const k=g.scoreCard?[1,2,3].find(i=>!(g.scoreCard&(1<<i)))||0:0
 return [24,18,k,!g.scoreCard?L('Mostra a fotografia à Amélia.','Show the photo to Amélia.'):k?L('Lê a placa ','Read plaque ')+pierLabel(k):g.restOrder<3?L('Leva os versos à escola de música.','Bring the verses to the music school.'):L('Escolhe quem toca na escola.','Choose a performer at school.')]
}
function pierHint(i){
 return i?L('Vai a pé pela ponte-cais. Cada placa guarda uma frase e uma pausa. Podes recolhê-las em qualquer ordem.','Walk down the pier. Each plaque holds a line and a rest. Collect them in any order.'):game.scoreCard?L('Na escola, alinha a pausa de cada verso com o furo do bilhete, da esquerda para a direita.','At school match each rest to a hole in the ticket, left to right.'):L('A Amélia espera no pátio da escola, à direita de quem chega do terminal.','Amélia waits in the schoolyard, on the right as you arrive from the terminal.')
}
function pierSummary(){
 return (game.recital===1?L('Escolhi o coro da escola.','I chose the school choir.'):L('A Amélia tocou a sós.','Amélia played solo.'))+' '+L('Os furos assinalam pedidos de regresso. O da Elisa teve resposta. Quem assinou foi a coordenadora da associação cultural da Maxixe.','The holes marked requests to return. Elisa got an answer signed by the head of the cultural association in Maxixe.')
}
const pierJobs=()=>[
 [L('A última estrofe','The last verse'),L('Recolhe as versões de Ilda, Abel e Rosa nas placas dos três barcos. Leva os nomes e as melodias à Amélia para compor um refrão.','Collect Ilda, Abel and Rosa’s versions on the three boat plaques. Bring the melodies and names to Amélia for a new refrain.')],
 [L('A visita do gigante','The visiting giant'),L('Acompanha a Olívia até à costa do Tofo. Observa um tubarão-baleia, identifica o padrão e guarda a fotografia sem coordenadas.','Join Olívia off Tofo. Observe a whale shark, identify its markings and save the picture without coordinates.')]]
const pierNames=['Ilda','Abel','Rosa'],pierRests=[2,3,1]
function pierLine(i){
 return [L('Do outro lado, uma cadeira espera.','A chair waits on the other side.'),L('Guarda o meu lugar até voltar.','Keep my place until I return.'),L('Parti com a maré da manhã.','I left with the morning tide.')][i]
}
function pierPrompt(){
 const k=game.progress
 return game.side===17?(k<3?L('Recolher versão de ','Collect version by ')+pierNames[k]:L('Juntar as três versões','Combine all three versions')):[L('Escolher posição','Choose position'),L('Fotografar','Take photo'),L('Identificar padrão','Identify pattern')][k]
}
function pierReplay(){
 const g=game
 if(g.area!==18)return ''
 return (g.recital?btn('ih-replay',L('♫ Ensaio da escola','♫ School rehearsal'),'full'):'')+
 (g.errands&65536?btn('ih-song',L('♫ Volta pela maré','♫ Return with the tide'),'full'):'')+
 (g.errands&131072?btn('ih-album',L('Álbum marinho','Marine album'),'full'):'')
}
let plate=0,stageTime=0,stageBeat=-1,variation=0,estuary=null
function pierEnter(i,job=false){
 if(job&&game.side===17)return show('verseDesk')
 if(i===9){
  if(game.side===18&&sideNear())return show(['whaleChoice','giantView','giantQuiz'][game.progress])
  return show(game.errands&131072?'marineAlbum':'meetOlivia')
 }
 if(i===0)return show('musicRoom')
 if(i===4)return show('oldChurch')
 if(i===8)return show('arcades')
 if(i>=1&&i<=3){plate=i;return show('pierPlate')}
}
function playPhrase(i){
 const gap=pierRests[i]
 for(let j=1;j<=3;j++){
  tone(148,.12,.05,(j-1)*.47)
  if(j!==gap)tone([392,440,523.25][i]*[1,1.125,1.25][j-1],.31,.09,(j-1)*.47)
 }
}
function restBars(gap,ticket=false){
 return '<span class="restBars">'+[1,2,3].map(n=>'<i class="'+(n===gap?'space':'')+'">'+(n===gap?ticket?'○':'–':ticket?'·':'♪')+'</i>').join('')+'</span>'
}
function pierPage(n){
 const g=game
 if(!g||g.area!==18)return ''
 const action=(id,t,main=false)=>btn('ih-'+id,t,main?'gold full':'full')
 const card=(title,content,more='')=>panel(title,'<p>'+content+'</p>'+more+row(closeCard()))
 const job=i=>g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+i,L('Começar','Start'),'gold full')
 const credits=L('Ilda · melodia　/　Abel · ritmo　/　Rosa · resposta','Ilda · melody　/　Abel · rhythm　/　Rosa · reply')
 if(n==='oldChurch')return card(pierLabel(4),L('A torre fica ao lado do frontão curvo. Na praça, os alunos contam as badaladas antes de entrar no ensaio.','The tower stands beside the curved gable. In the square the students count the chimes before rehearsal.'),action('chime',L('Ouvir o sino','Hear the bell')))
 if(n==='arcades')return card(pierLabel(8),L('As arcadas fazem sombra nos dois pisos. A rua prolonga-se até à ponte-cais. No Arquivo Sonoro, a Ilda guardou o som desta varanda.','The arches shade both floors. The road runs to the pier. Ilda kept the sound of this veranda in the Sound Archive.'))
 if(n==='musicRoom'){
  const extra=g.errands&65536?action('song',L('Ouvir «Volta pela maré»','Listen to “Return with the tide”')):btn('l-'+(g.side?'jobs':'job16'),'S37 · '+pierJobs()[0][0],'full')
  if(g.reports<15)return card('Amélia',L('«Os três barcos têm nomes que, lidos em voz alta, dão o início de uma canção. Queres ajudar a terminá-la?»','“Read the three boat names aloud and you have the start of a song. Will you help finish it?”'),extra)
  if(g.recital)return card('M24 ✓ · Amélia',pierSummary(),action('replay',L('Rever o ensaio','Replay rehearsal'),true)+extra)
  if(!g.scoreCard)return card('M24 · Amélia',(g.photographer===1?L('«Foste tu que fotografaste a caixa?','“You photographed the box yourself?'):L('«Reconheço a fotografia da Noémia.','“I recognise Noémia’s photo.'))+L(' O laboratório guardou uma pauta e uma cópia do bilhete zero. A canção conta a viagem da Elisa sem dizer o nome dela. Os versos estão no cais.»',' The lab saved a score and a copy of ticket zero. The song tells Elisa’s story without naming her. Find its lines on the pier.”'),action('ticket',L('Levar o bilhete','Take the ticket'),true)+extra)
  if(g.scoreCard!==15)return card('Amélia',pierHint(1),[1,2,3].map(i=>line(pierLabel(i),g.scoreCard&(1<<i)?'✓':'…')).join('')+extra)
  if(g.restOrder===3)return card('Amélia',L('«A pauta está completa. Ouve-a aqui na escola. Para a divulgar, precisamos de autorização à parte.»','“The score is complete. Listen here at school. Sharing it would require separate permission.”'),action('choir',L('Pedir ao coro','Ask the choir'),true)+action('solo',L('Amélia a solo','Amélia solo'))+extra)
  const k=g.restOrder
  return card(L('Bilhete zero','Ticket zero')+' · '+(k+1)+'/3',L('O círculo marca o silêncio. Escolhe a frase cuja pausa coincide com o furo. Cada batida grave marca um tempo.','The circle marks silence. Choose the line whose rest matches the hole. The low beat counts time.'),'<div class="stub">'+[1,2,3].map(j=>'<div class="'+(j===k+1?'focus':'')+'">'+restBars(j,true)+'</div>').join('')+'</div>'+[0,1,2].map(i=>pierRests[i]<=k?line(pierLabel(i+1),'✓'):row(btn('ih-rest'+i,'ABC'[i]+' '+restBars(pierRests[i])),btn('ih-hear'+i,L('Ouvir','Listen')+' ♫'))).join('')+extra)
 }
 if(n==='pierPlate'){
  const i=plate-1
  return card(pierLabel(plate),pierLine(i),'<blockquote>'+pierNames[i]+'　'+restBars(pierRests[i])+'</blockquote>'+action('hear'+i,L('Ouvir a frase','Hear the phrase'))+(g.reports===15&&g.scoreCard&&!(g.scoreCard&(1<<plate))?action('copy',L('Copiar verso e pausa','Copy line and rest'),true):g.scoreCard&(1<<plate)?line('M24','✓'):'')+(plate===3?bayTicket():'')+(g.errands&65536?action('song',L('Volta pela maré','Return with the tide')):''))
 }
 if(n==='verseDesk'){
  const k=g.progress
  return k<3?card('S37 · '+pierNames[k],pierLine(k),'<blockquote>'+restBars(pierRests[k])+'</blockquote>'+action('hear'+k,L('Ouvir','Listen'))+action('collect',L('Anotar com o nome','Credit this version'),true)):card('S37 · Amélia',L('«Três barcos, três vozes. Quem assina o refrão?»','“Three boats, three voices. Who gets the credit?”'),action('credit',credits)+action('alone',L('Só a Amélia','Only Amélia')))
 }
 if(n==='recital')return '<div class="pierShow"><b id="pierLyric">'+L('Ensaio','Rehearsal')+'</b>'+btn('ih-finish',L('Terminar','Finish'))+'</div>'
 if(n==='pierEnd')return card('M24 ✓ · Inhambane',pierSummary(),btn('book',L('Diário','Journal'),'full gold'))
 if(n==='chorusEnd')return card('S37 ✓ · 100 MT',credits+'<br>'+L('O refrão ficou no diário e podes ouvi-lo nos barcos do cais.','The refrain is in your journal and on the boats at the pier.'),action('song',L('Repetir','Replay')))
 if(n==='meetOlivia')return card('S38 · Olívia',pierJobs()[1][1],job(17))
 if(n==='whaleChoice')return card('S38 · Olívia',L('«O barco pode ficar de lado, fora do percurso do peixe. De onde vamos observar as pintas?»','“The boat can stay to the side, away from the animal’s path. Where should we observe the spots from?”'),action('across',L('À frente do peixe','Ahead of the fish'))+action('side',L('De lado, à distância','From the side, at a distance')))
 if(n==='giantView')return '<div class="viewfinder"></div><div class="pierShow seaShot"><b id="giantText">'+L('Costa do Tofo','Tofo coast')+'</b>'+(g.errands&131072?'':btn('ih-capture',L('Fotografar','Take photo'),'gold'))+btn('play',L('Sair','Exit'))+'</div>'
 if(n==='giantQuiz')return card('S38 · '+L('Fotografia','Photograph'),L('Observa a pele atrás das guelras. Que padrão reconheces?','Look behind the gills. Which pattern do you recognise?'),'<div class="marinePrint">'+giantPhoto()+'</div>'+action('stripes',L('Riscas escuras','Dark stripes'))+action('spots',L('Filas de pintas claras','Rows of pale spots'))+action('inspect',L('Voltar a observar','Observe again')))
 if(n==='seaPrivacy')return card('Olívia',L('«A equipa só precisa do padrão para comparar as fotografias. Que dados ficam na ficha?»','“The team needs only the pattern to compare pictures. What should we keep on the record?”'),action('anon',L('Padrão e região','Pattern and region'))+action('precise',L('Incluir posição exacta','Include exact position')))
 if(n==='marineAlbum')return card('S38 ✓ · '+L('Álbum marinho','Marine album'),L('Tubarão-baleia · Costa de Inhambane. Filas de pintas claras atrás das guelras. A equipa recebeu a ficha sem coordenadas.','Whale shark · Inhambane coast. Rows of pale spots behind the gills. The team received the record without coordinates.'),'<div class="marinePrint">'+giantPhoto()+'</div>'+action('tour',L('Passeio guiado','Guided tour'),true))
 return ''
}
function pierAct(a){
 const g=game
 if(g.area!==18)return
 const near=i=>dist(i)<2.65
 const play=n=>{variation=n;stageBeat=-1;stageTime=0;show('recital')}
 const view=()=>{swimTime=0;show('giantView')}
 if(a==='chime'&&mode==='oldChurch'){for(const d of [0,.67,1.34]){tone(392,1.2,.11,d);tone(786,.81,.036,d)}return}
 if(a==='ticket'&&mode==='musicRoom'&&near(0)&&g.reports===15&&!g.scoreCard){g.scoreCard=1;park();return followStory()}
 if(/^hear[012]$/.test(a)&&['musicRoom','pierPlate','verseDesk'].includes(mode))return playPhrase(+a.slice(-1))
 if(a==='copy'&&mode==='pierPlate'&&near(plate)&&g.reports===15&&g.scoreCard){
  g.scoreCard|=1<<plate;chime(true);return keep('play',pierMission(g)[3])
 }
 if(mode==='musicRoom'&&g.reports===15&&near(0)&&g.scoreCard===15){
  if(/^rest[012]$/.test(a)&&g.restOrder<3){
   const i=+a.slice(-1)
   if(pierRests[i]!==g.restOrder+1)return note(L('Compara a posição do traço com o círculo.','Match the dash to the circle.'))
   g.restOrder++;playPhrase(i);return keep('musicRoom')
  }
  if((a==='choir'||a==='solo')&&g.restOrder===3){
   g.recital=a==='choir'?1:2;g.reports=16;waypoint=-1;save();return play(g.recital)
  }
 }
 if(a==='finish'&&mode==='recital')return show(variation===3?'chorusEnd':'pierEnd')
 if(a==='replay'&&g.recital)return play(g.recital)
 if(a==='song'&&g.errands&65536)return play(3)
 if(a==='album'&&g.errands&131072)return show('marineAlbum')
 if(a==='tour'&&g.errands&131072&&mode==='marineAlbum')return view()
 if(!sideNear())return
 function reward(){
  g.errands|=1<<(g.side-1);g.coins+=fees[g.side-1];g.side=g.progress=0;g.tracking=false;waypoint=-1;save()
 }
 if(mode==='verseDesk'&&g.side===17){
  if(a==='collect'&&g.progress<3){g.progress++;return keep('play',sideText())}
  if(g.progress===3&&a==='credit'){reward();return play(3)}
  if(a==='alone')return note(L('Lembra-te das três contribuições.','Remember all three contributors.'))
 }
 if(g.side!==18)return
 if(mode==='whaleChoice'&&g.progress===0){
  if(a==='across')return note(L('Deixa o caminho livre.','Leave its path clear.'))
  if(a==='side'){g.progress=1;save();return view()}
 }
 if(mode==='giantView'&&a==='capture'&&g.progress>=1){g.sharkPose=swimTime;g.progress=2;chime(true);return keep('giantQuiz')}
 if(g.progress!==2)return
 if(mode==='giantQuiz'){
  if(a==='inspect')return view()
  if(a==='spots')return show('seaPrivacy')
  if(a==='stripes')return note(L('Repara nos pontos claros.','Look for pale spots.'))
 }
 if(mode==='seaPrivacy'){
  if(a==='precise')return note(L('Retira a posição exacta da ficha.','Remove the exact location.'))
  if(a==='anon'){reward();return show('marineAlbum')}
 }
}
