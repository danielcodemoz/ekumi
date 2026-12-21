// M37 and M38. The manifest and interview are prefixes of completed actions.
// The save stores decisions only, never animation or speech engine state.
function last40Defaults(){
 return {route37:'',pack37:0,queue37:'',shift37:0,free37:false,clock38:false,heard38:0,reading38:false,answer38:0}
}
function last40Valid(g){
 const {reports:r,route37:u,pack37:p,queue37:q,shift37:s,free37:f,clock38:c,heard38:h,reading38:l,answer38:a}=g
 return ['','b','bc','bcf'].includes(u)&&(!u||r>=28)&&[0,1,2].includes(p)&&(!p||u==='bcf')&&(p!==2||!!(g.errands&32))&&
 typeof q==='string'&&['','1','12','13','123','132'].includes(q)&&(!q||!!p)&&
 [0,1,2].includes(s)&&(!s||q.length>=2)&&(s!==2||!!g.errands)&&
 (q.length<3||!!s)&&typeof f==='boolean'&&(!f||q.length===3)&&(r>=29)===f&&
 typeof c==='boolean'&&(!c||f)&&Number.isInteger(h)&&h>=0&&h<=7&&(!h||c)&&
 typeof l==='boolean'&&(!l||h===7)&&[0,1,2,3].includes(a)&&(!a||l)&&(r>=30)===!!a
}
const title37=()=>L('Uma rota antes do voto','A route before the vote')
const title38=()=>L('A voz sem cortes','The uncut voice')
function routeGoal40(g){
 if(g.reports===30)return [39,2,2,L('A seguir · A estação de todos.','Next · A station for everyone.')]
 if(g.reports===29)return g.clock38?[38,2,2,g.heard38!==7?L('Entrevista Rosa na cabine dois, junto da Bina.','Interview Rosa in booth two by Bina.'):L('Confere a gravação e combina a resposta.','Check the tape and agree a response.')]:[38,2,1,L('Leva uma cópia do desenho da torre de Entreáguas.','Get the clock drawing at the Entreáguas tower.')]
 if(g.route37!=='bcf')return [37,1,5,L('Encontra Salimo no embarque da Baía do Pomar.','Meet Salimo at the Orchard Bay landing.')]
 if(!g.pack37)return [37,0,1,L('Roda partida. Procura a Celina no mercado da Ilha.','Broken wheel. Find Celina at the island market.')]
 if(g.queue37.length!==3)return [37,0,0,L('Organiza os embarques com Amina no cais da Ilha.','Assign departures with Amina at the island pier.')]
 return [37,2,5,L('Confirma o regresso gratuito no cais de Entreáguas.','Confirm free return at the Entreáguas pier.')]
}
function routeHere40(){
 if(game.reports!==28&&game.reports!==29)return false
 const [,a,i]=routeGoal40(game)
 return game.area===a&&nearest()===i
}
function result37(){
 return (game.shift37===1?L('Abrimos um segundo turno.','We opened a second shift.'):L('Os parceiros emprestaram um barco.','Our partners lent a boat.'))+' '+L('Os três grupos embarcaram. O regresso ficou gratuito.','All three groups boarded. We kept the return trip free.')
}
function result38(){
 return [ '',L('Rosa vai à assembleia.','Rosa will attend the assembly.'),L('Rosa gravou o pedido de desculpas.','Rosa recorded an apology.'),L('Rosa falará em privado com a família.','Rosa will speak to the family in private.')][game.answer38]+' '+L('Recebi a chave do arquivo. O bilhete dá direito a voto.','I received the archive key. The ticket counts as a vote.')
}
const routeBtn40=(a,t,hot=false)=>btn('rota-'+a,t,hot?'full gold':'full')
function routeLink40(){
 return (game.reports>=29?routeBtn40('open38','M38 · '+title38(),game.reports===29):'')+(game.reports>=28?routeBtn40('open37','M37 · '+title37(),game.reports===28):'')
}
function logCard40(header,text){
 return '<div style="margin:.75em 0;background:#fff1ce;color:#153b39;border-radius:.5em;border-left:5px solid #e29032;padding:.85em;line-height:1.4"><strong>'+header+'</strong><br>'+text+'</div>'
}
function passengers37(){
 return [L('Consultas','Clinic'),L('Turma','Class'),L('Feirantes','Traders')]
}
function board37(){
 const q=game.queue37,groups=passengers37()
 return logCard40(L('LISTA DE EMBARQUE','BOARDING LIST'),['05h30','06h15',game.shift37===2?'06h35':'07h00'].map((t,j)=>t+'　'+(q[j]?'✓ '+groups[+q[j]-1]:j===2&&!game.shift37?L('Sem ligação','No service'):L('Disponível','Available'))).join('<br>')+'<br>↩　'+L('Reserva de regresso','Return seat')+' · 0 MT')
}
function routePanel40(){
 const g=game,n=g.route37.length,q=g.queue37
 if(g.free37)return board37()+logCard40('Salimo',result37())
 if(n<3){
  const steps=[L('Bicicleta de carga','Cargo bike'),L('Chapa','Minibus'),L('Barco de reserva','Standby boat')]
  const needs=[L('A chuva cortou a estrada. Leva as cartas pela vereda estreita até à paragem.','The rain cut off the road. Take the letters down the narrow trail to the stop.'),L('Três grupos aguardam na paragem. A estrada até ao cais alternativo já reabriu.','Three groups are waiting. The road to the alternate pier has reopened.'),L('O cais habitual está fechado. É preciso atravessar a baía.','The usual pier is closed. Cross the bay.') ]
  return logCard40('Salimo · '+(n+1)+'/3',needs[n])+'<p>'+steps.slice(0,n).map(x=>'✓ '+x).join(' → ')+'</p>'+[2,0,1].map(i=>i<n?'':routeBtn40('leg'+i,steps[i])).join('')+routeBtn40('assist',L('Simular a próxima etapa','Simulate next leg'))
 }
 if(!g.pack37)return logCard40('Celina',L('A roda da bicicleta partiu-se. As cartas estão num banco do chapa e ainda há gente de pé. Como levamos os envelopes?','The bike wheel broke. The mail takes up a minibus seat while people stand. How do we carry it?'))+
 (g.errands&32?routeBtn40('basket',L('Usar o cesto de Salimo · S08','Use Salimo’s basket · S08'),true):'')+routeBtn40('loan',L('Pedir um cesto ao mercado · 0 MT','Borrow a basket at the market · 0 MT'))
 if(q.length===3)return board37()+logCard40('Bina',L('O último lugar é para o regresso. A família não pode pagar outra passagem.','That last seat is for the return trip. The family cannot pay twice.'))+routeBtn40('reserve',L('Validar o regresso · 0 MT','Validate the return · 0 MT'),true)+routeBtn40('sell',L('Vender a vaga','Sell the seat'))
 if(q.length===2&&!g.shift37)return board37()+'<p>'+L('Amina — «Falta um grupo. Se dermos o lugar reservado, quem os traz de volta?»','Amina — “One group remains. If we use the reserved seat, who will bring them back?”')+'</p>'+routeBtn40('extra',L('Abrir outro turno · 07h00','Add a shift · 07:00'),true)+(g.errands?routeBtn40('call',L('Pedir um barco aos parceiros · 06h35','Ask our partners for a boat · 06:35')):'')
 return board37()+'<p>'+L('A primeira consulta é às 06h00. Os outros dois grupos podem aguardar. Escolhe quem embarca a seguir.','The first appointment is at 06:00. The other groups can wait. Pick who boards next.')+'</p>'+passengers37().map((s,i)=>q.includes(String(i+1))?'':routeBtn40('seat'+(i+1),s)).join('')+routeBtn40('assist',L('Simular a próxima reserva','Simulate next reservation'))
}
function recording38(){
 return L('«Aqui fala Rosa. Às cinco e vinte e um houve uma desistência. Fui eu que autorizei a saída às cinco e vinte e quatro. Depois, na rádio, ouvi a minha voz dizer que toda a gente tinha embarcado. Essa frase era de outro dia. Gravei uma segunda mensagem e guardei a fita. Deixei a rádio. Durante anos respondi às cartas com outras barqueiras. Assinávamos Zero. Era o número de pessoas que prometemos deixar para trás. Àquela família ainda devo uma resposta.»','“Rosa speaking. At five twenty-one someone cancelled. I authorised departure at five twenty-four. Later I heard my voice on the radio saying everyone had boarded. Those words came from another day. I recorded a second message and kept the tape. I left radio. For years, other boatwomen and I answered letters together. We signed Zero. That was the number of people we promised to leave behind. I still owe that family a reply.”')
}
function answers38(){
 return [
  L('A primeira data é minha. A Bina escreveu a segunda quando ouviu a campainha na fita.','The first date is mine. Bina added the second when she heard the bell on the tape.'),
  game.family36===1?L('O rapaz do cais tinha razão. Dissemos que íamos ligar e a chamada nunca chegou.','The boy at the pier was right. We promised to call and the call never came.'):L('A senhora da lagoa andou duas horas. A nossa resposta ficou por enviar.','The woman from the lagoon walked two hours. We never sent our reply.'),
  L('O R é meu. A Amina avisou-me da desistência. Eu mandei partir com o banco vazio.','The R is mine. Amina told me about the cancellation. I sent the boat out with an empty seat.')]
}
function studioPage40(){
 const g=game
 if(g.answer38)return logCard40('Rosa',result38())+logCard40('Elisa',[ '',L('«Vou ouvir da última fila. Hoje não quero falar.»','“I’ll listen from the back. I don’t want to speak today.”'),L('«Quero ouvir a gravação com a minha mãe antes de responder.»','“I want to hear the tape with my mother before I answer.”'),L('«Aceito a conversa. A minha família escolhe a hora.»','“I’ll meet her. My family will choose the time.”')][g.answer38])+routeBtn40('read',L('Rever a gravação','Revisit the recording'))
 if(!g.clock38)return logCard40('05h17 · '+L('Torre de Entreáguas','Entreáguas tower'),L('Duas datas, duas letras. Na cópia que guardaste no início da viagem há um R junto à primeira data. Bina espera por ti na cabine dois.','Two dates, two hands. Your copy from the start of the journey shows an R beside the first date. Bina is waiting in booth two.'))+routeBtn40('clock',L('Levar o desenho à rádio','Take the drawing to the studio'),true)
 const questions=[L('De quem é a letra no relógio?','Whose writing is on the clock?'),L('Quem devia responder à carta?','Who should have answered the letter?'),L('Quem assinou o registo de Amina?','Who signed Amina’s log?')]
 if(g.heard38!==7)return '<p>'+L('Cabine dois · A voz que ouvias na fita está do outro lado da mesa.','Booth two · The voice on the tape is sitting across from you.')+'</p>'+questions.map((s,i)=>routeBtn40('q'+i,(g.heard38&(1<<i)?'✓ ':'')+s)).join('')
 if(!g.reading38)return logCard40('Rosa',L('«Ouve o que ficou depois do corte. Podes ler tudo aqui.»','“Hear what was left after the cut. You can read it all here.”'))+routeBtn40('read',L('Ler a transcrição integral','Read full transcript'),true)+routeBtn40('hear',L('Ouvir com voz local','Listen with local voice'))
 return logCard40('Rosa',L('«Aqui tens a chave do arquivo. O bilhete que ficou por cumprir vale um voto. Como devo responder?»','“Take the archive key. That unused ticket is worth a vote. How should I reply?”'))+routeBtn40('present',L('Pedir que venha à assembleia','Ask her to attend the assembly'))+routeBtn40('sorry',L('Gravar um pedido de desculpas','Record an apology'))+routeBtn40('family',L('Falar só com a família','Speak only with the family'))+routeBtn40('read',L('Voltar à fita','Return to tape'))
}

let question40=0
function last40Page(next){
 const g=game
 if(next==='reply38')return airStyle40()+panel('Rosa',speech(answers38()[question40])+routeBtn40('back',L('Continuar a entrevista','Continue interview'),true),'interview40')
 if(next==='tape38')return panel('Rádio Maré · 05h24',logCard40(L('Transcrição integral','Full transcript'),recording38())+routeBtn40('hear',L('Ouvir com voz local','Listen with local voice'))+routeBtn40('finish',L('Voltar à cabine','Back to the booth'),true))
 if(next!=='route37'&&next!=='studio38')return ''
 const radio=next==='studio38',done=radio?g.answer38:g.free37
 const [,area,i,hint]=routeGoal40(g)
 const local=g.area===area
 const body=done||routeHere40()?(radio?studioPage40():routePanel40()):'<p>'+hint+'</p>'+routeBtn40('go',local?L('Marcar no mapa','Mark on map'):L('Viajar para ','Travel to ')+region(area),true)
 return (radio?airStyle40():'')+panel(radio?'M38 · '+title38():'M37 · '+title37(),body+row(closeCard(),!done&&routeHere40()&&i===5?routeBtn40('travel',L('Transportes','Transport')):'')+(done&&radio?endLink41():'')+(done&&!radio?routeBtn40('open38','M38 · '+title38(),true):''),radio&&g.clock38&&!done&&routeHere40()?'interview40':'center')
}
function routeAct40(a){
 const g=game
 if(a==='open37'&&g.reports>=28)return show('route37')
 if(a==='open38'&&g.reports>=29)return show('studio38')
 if(mode==='reply38'&&a==='back')return show('studio38')
 if(mode==='tape38'&&a==='finish'){
  if(!g.reading38&&g.heard38===7&&routeHere40()){g.reading38=true;return keep('studio38')}
  return show('studio38')
 }
 if((a==='read'||a==='hear')&&['studio38','tape38'].includes(mode)&&g.heard38===7&&(g.answer38||routeHere40())){
  show('tape38')
  if(a==='hear'&&!say40(recording38(),.92))note(L('Activa o som e uma voz local em português. Podes ler aqui.','Enable sound and a local English voice. You can also read here.'))
  return
 }
 const radio=mode==='studio38'
 if(!(radio&&g.reports===29||mode==='route37'&&g.reports===28))return
 const [,area,i]=routeGoal40(g)
 if(a==='travel'&&routeHere40()&&i===5)return show('ferry')
 if(a==='go'){
  g.tracking=g.roam=false
  if(g.area!==area)return travel(area)
  waypoint=i;return show('play')
 }
 if(!routeHere40())return
 if(radio){
  if(!g.clock38&&a==='clock'){g.clock38=true;return keep('studio38')}
  if(!g.clock38)return
  if(/^q[012]$/.test(a)&&g.heard38!==7){
   question40=+a[1];g.heard38|=1<<question40
   return keep('reply38')
  }
  if(!g.reading38||!['present','sorry','family'].includes(a))return
  g.answer38=['','present','sorry','family'].indexOf(a);g.reports=30;chime(true)
  return keep('studio38')
 }
 const n=g.route37.length,q=g.queue37
 if(n<3){
  if(a!=='assist'&&a!=='leg'+n)return note(L('Confere o terreno e tenta outro transporte.','Check the terrain and try another vehicle.'))
  g.route37+='bcf'[n]
 }else if(!g.pack37){
  if(a==='basket'&&(g.errands&32))g.pack37=2
  else if(a==='loan')g.pack37=1
  else return
 }else if(q.length===2&&!g.shift37){
  if(a==='extra')g.shift37=1
  else if(a==='call'&&g.errands)g.shift37=2
  else return
 }else if(q.length<3){
  const id=a==='assist'?['1','2','3'].find(x=>!q.includes(x)):/^seat[123]$/.test(a)?a.slice(-1):''
  if(!id||q.includes(id))return
  if(!q&&id!=='1')return note(L('A consulta é às seis. Que grupo precisa da primeira saída?','The appointment is at six. Who needs to leave first?'))
  g.queue37+=id
 }else{
  if(a!=='reserve')return note(L('Há uma família à espera do regresso. Guarda o lugar.','A family needs to return. Hold that seat.'))
  g.free37=true;g.reports=29;chime(true)
  return keep('route37',L('Chamada da rádio · Traz o desenho do relógio.','Radio call · Bring the clock drawing.'))
 }
 chime(true);keep('route37')
}

// A dedicated camera keeps the interview in view without moving the player's character.
let booth40=null
function onAir40(){
 return mode==='reply38'||mode==='studio38'&&game.clock38&&!game.answer38&&routeHere40()
}
function airStyle40(){
 return '<style>.panel.interview40{position:absolute;top:50%;right:4vw;transform:translateY(-50%);width:min(43vw,32em);max-height:91dvh}.dim:has(~.interview40){background:linear-gradient(90deg,transparent 0%,#07263122 42%,#072631a6)}@media(max-aspect-ratio:1/1){.panel.interview40{top:auto;right:3vw;bottom:2dvh;transform:none;width:94vw;max-height:54dvh}}</style>'
}
function radioScene40(){
 const {root,cam}=smallStage(0x143a43)
 const guest=avatar({skin:2,hair:3,shirt:2,model:1,outfit:4},'visitor')
 root.add(guest.root);scene.remove(guest.shade);guest.shade.geometry.dispose()
 guest.root.position.y=-.16
 const amber=0xffb44c,coal=0x132736
 b(0,2,-1.55,12,6,.18,0x0e525b)
 for(let i=-22;i<=22;i++){
  const w=i*.21
  b(w,1.71,-1.4,.158,2.98,.102,i%2?0x73392b:0x974931)
  if(Math.abs(i)%9<4)b(w,1.81,-1.29,.18,1.31+.6*cos(i*.72),.145,0x0f464e)
 }
 for(const h of [.8,2.91])b(0,h,-1.19,9,.041,.076,amber)
 b(0,.881,.97,7,.135,1.24,0xad572b)
 b(0,.38,1.53,7,.894,.071,0x583223)
 for(let i=-16;i<=16;i++)b(i*.204,.38,1.58,.17,.79,.035,i%2?0x7e3f2d:0x8e5138)
 b(.46,1.005,.81,.89,.086,.37,coal)
 for(let i=0;i<8;i++){
  b(.12+i*.096,1.06,.82,.018,.03,.264,0x7b989c)
  b(.12+i*.096,1.096,.82+.08*sin(i*5),.064,.036,.06,i%3?white:red)
 }
 b(-.31,.978,.59,.28,.055,.17,coal)
 b(-.31,1.18,.59,.034,.4,.034,coal)
 b(-.31,1.427,.59,.178,.25,.138,coal)
 for(let i=0;i<5;i++)b(-.31,1.375+i*.034,.66,.154,.012,.012,0x9cb7ba)
 b(-.31,1.335,.67,.043,.02,.012,0xff4d23)
 b(-.83,1.59,.39,.71,1.24,.5,0x223542)
 for(const x of [-.97,-.69]){
  for(let j=0;j<3;j++)b(x,1.86,.662,.25,.225,.035,white,0,pi*j/3)
  b(x,1.86,.69,.048,.048,.043,coal)
 }
 for(let j=0;j<6;j++)b(-1.068+j*.1,1.53,.65,.068,.105,.05,j===0?red:0xd1ad7c)
 b(-.83,1.21,.65,.55,.19,.05,coal)
 flush(root,mat,false)
 const lamp=group(root,-.83,1.21,.69)
 for(let j=0;j<8;j++)b(-.21+j*.06,0,0,.04,.102,.014,j>5?0xff623e:0x76d894)
 flush(lamp,mat,false)
 return {root,cam,guest,lamp}
}
function interview40(t){
 if(!booth40)booth40=radioScene40()
 const {root,cam,guest,lamp}=booth40
 const speaking=mode==='reply38'
 guest.pose(0,0,0,0,t,7,speaking)
 guest.head.rotation.x+=.036*sin(5*t)
 guest.arms[0].rotation.x=-.74;guest.elbows[0].rotation.x=speaking?-1.42+.22*sin(4*t):-.73
 guest.arms[1].rotation.x=-.8;guest.elbows[1].rotation.x=-.64
 lamp.scale.y=.52+(speaking?.41*sin(14*t):.12*cos(4*t))
 cam.aspect=camera.aspect
 const narrow=cam.aspect<=1
 cam.position.set(.04,1.65,narrow?3.45:1.99)
 cam.lookAt(0,1.51,0)
 if(narrow)cam.rotateX(-.223)
 else cam.rotateY(-Math.atan(.237*cam.aspect))
 cam.updateProjectionMatrix()
 renderer.render(root,cam)
}
