// Act V. The proposal is editable until ratification. Only a delivered
// contract pays. Replay, travel and the passenger's seat never charge the player.
function endDefaults41(){
 return {stage39:0,seen39:0,draft39:0,terms39:0,vote39:0,trip40:0,leg40:0,arrival40:false,
  case40:false,memory40:0,home40:-1,order41:0,loads41:0,passes41:0,used41:-1}
}
const path41=t=>t===2?[2,4,8,13]:[2,13]
const fare41=v=>v===1?65:v===2?80:75
function pay41(g){
 return g.loads41*(fare41(g.vote39)-(g.vote39>1?5:0))+g.passes41*5
}
function endValid41(g){
 const {stage39:s,seen39:n,draft39:d,terms39:p,vote39:v,trip40:t,leg40:k,arrival40:a,
  case40:b,memory40:m,home40:h,reports:r,order41:o,loads41:j,passes41:f,used41:u}=g
 const int=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max
 return int(s,3)&&(!s||r>=30)&&int(n,7)&&(!n||s===3)&&int(d,3)&&(!d||n===7)&&
  int(p,7)&&(!p||d>0)&&int(v,3)&&(!v||v===d&&p===7)&&(r>=31)===!!v&&
  int(t,2)&&int(k,path41(t).length-1)&&(t?!!v&&k>0:k===0)&&
  typeof a==='boolean'&&(!a||t>0&&k===path41(t).length-1)&&typeof b==='boolean'&&(!b||a)&&
  int(m,3)&&(!m||b)&&(r===32)===!!m&&(h===-1||m>0&&int(h,23))&&
  int(o,v===3?2:1)&&int(j,100000)&&(!(o||j)||m>0)&&int(f,j)&&
  (v===3&&j>0?f>0&&int(u,Math.floor(g.seconds/1440))&&f<=u+1:f===0&&u===-1)
}
const title39=()=>L('A estação de todos','A station for everyone')
const title40=()=>L('Às 05h18','At 05:18')
function plans41(){
 return [
  [L('Rede comunitária','Community network'),'Amina','05h45','C05',4,
   L('Equipas locais. A carga segue sem taxa. A última viagem precisa de voluntários.','Local crews. No cargo fee. The late trip needs volunteers.'),
   L('05h45 · Cestos para o mercado|12h00 · Amina organiza os turnos|17h30 · Regresso com voluntários','05:45 · Market baskets|12:00 · Amina plans shifts|17:30 · Volunteer return'),
   L('Levar fruta ao mercado de Nampula','Take fruit to Nampula market')],
  [L('Concessão fiscalizada','Audited concession'),'Irene','23h00','C06',13,
   L('A Horizonte paga salários. Irene publica as contas. A carga comum custa mais 5 MT por lote.','Horizonte pays wages. Irene publishes the accounts. Standard freight costs an extra 5 MT per load.'),
   L('06h00 · Abertura do terminal|16h00 · Irene publica os custos|23h00 · Carreira nocturna garantida','06:00 · Terminal opens|16:00 · Irene publishes costs|23:00 · Guaranteed night service'),
   L('Levar material escolar a Tete','Deliver school supplies to Tete')],
  [L('Consórcio das margens','Riverbank partnership'),'Elisa','07h15','C10',23,
   L('Gestão local no cais e viagens longas da empresa. Muda em Cuamba. A primeira transferência de carga do dia é gratuita.','Local piers and company coaches. Change in Cuamba. The first freight transfer of the day is free.'),
   L('07h15 · Partida no cais|11h40 · Mudança em Cuamba|18h00 · Elisa prepara a emissão semanal','07:15 · Depart the pier|11:40 · Change in Cuamba|18:00 · Elisa prepares her weekly show'),
   L('Entregar as fitas de Elisa em Maputo, via Cuamba','Deliver Elisa’s tapes to Maputo via Cuamba')]
 ]
}
function result39(){
 return L('Votação concluída. ','Vote ratified. ')+plans41()[game.vote39-1][0]+L(' assumiu a ligação com três garantias.',' now runs the service with three safeguards.')
}
function result40(){
 return L('05h18 · Mala devolvida em Tete. ','05:18 · Case returned in Tete. ')+
 ['',L('Entrei na fotografia.','I joined the photo.'),L('Fiquei atrás da câmara.','I took the photo.'),L('Guardámos o momento sem fotografia.','We kept the moment private.')][game.memory40]
}
function endGoal41(g){
 if(g.reports===30)return [39,2,2,L('Apresenta as provas e vota na praça junto da Bina.','Present the evidence and vote by Bina in the square.')]
 if(g.reports===31){
  const route=path41(g.trip40),area=route[g.leg40]
  if(g.leg40===route.length-1)return [40,13,0,!g.arrival40?L('Valida a chegada na margem de Tete.','Validate arrival on the Tete riverbank.'):!g.case40?L('Devolve a mala à passageira.','Return the passenger’s case.'):L('Escolhe a recordação da viagem.','Choose a keepsake.')]
  return [40,area,5,g.trip40?L('Confirma a correspondência no terminal.','Check in at the connecting terminal.'):L('Encontra a passageira no cais de Entreáguas.','Meet the passenger at Entreáguas pier.')]
 }
 if(g.order41){
  const dest=g.vote39===3&&g.order41===1?8:[0,4,13,23][g.vote39]
  return [41,dest,5,dest===8?L('Muda de veículo em Cuamba.','Change in Cuamba.'):L('Entrega o lote no terminal.','Deliver the cargo at the terminal.')]
 }
 return [41,g.area,5,L('Campanha concluída · J para serviços e recordações.','Campaign complete · J for services and memories.')]
}
function endHere41(){
 if(game.reports<30||game.reports===32&&!game.order41)return false
 const [,a,i]=endGoal41(game)
 return game.area===a&&nearest()===i
}
const endBtn41=(id,text,primary=false)=>btn('end-'+id,text,primary?'full gold':'full')
function endLink41(){
 const g=game
 return g.reports<30?'':endBtn41('open',g.reports===30?'M39 · '+title39():g.reports===31?'M40 · '+title40():L('05h18 · Serviços e recordações','05:18 · Services and memories'),true)
}
function serviceLink41(){
 return game.vote39?endBtn41('service',plans41()[game.vote39-1][0]+' · '+plans41()[game.vote39-1][2],true):''
}
function pledges41(){
 return [L('Anular as cobranças indevidas','Cancel wrongful charges'),L('Guardar uma vaga gratuita por ligação','Reserve one free seat per connection'),L('Publicar vagas sem nomes e permitir recurso','Publish vacancies anonymously and allow appeals')]
}
function hearing41(){
 const g=game,button=endBtn41,card=logCard40
 if(g.stage39===0)return card('Elisa',L('«Às 05h24 o barco partiu com um lugar livre. O que nos prova que a vaga já existia?»','“The boat left at 05:24 with an empty seat. What proves it was available?”'))+
  button('broadcast',L('A emissão que dizia que todos embarcaram','The broadcast claiming everyone had boarded'))+
  button('ledger',L('05h21 · A desistência no registo de Amina','05:21 · The cancellation in Amina’s log'))
 if(g.stage39===1)return card('Dário',L('«A Horizonte registou as viagens antigas como dívida das famílias. Posso cobrir a correcção.»','“Horizonte recorded the old trips as family debts. I can cover the correction.”'))+
  button('bill',L('Descontar nas viagens futuras das famílias','Charge families on future journeys'))+
  button('clear',L('Anular a dívida indevida · Dário assume o custo','Clear the debt · Dário covers the cost'))
 if(g.stage39===2)return card('Irene',L('«O orçamento conta cinco lugares pagos. Uma vaga fica reservada. Como é que fizeste na tempestade?»','“The budget covers five paid seats. One remains reserved. What did you do in the storm?”'))+board37()+
  button('lost',L('Vender o lugar de regresso','Sell the return seat'))+
  button('prove',game.shift37===1?L('Demonstrar o segundo turno de Salimo','Demonstrate Salimo’s extra shift'):L('Mostrar o barco dos parceiros','Show the partners’ boat'))
 const plans=plans41()
 if(!g.draft39)return '<p>'+L('Experimenta um dia de cada serviço antes de escolher. A simulação não gasta dinheiro nem altera o relógio.','Try a day of each service before choosing. Simulations leave your money and time intact.')+'</p>'+
  plans.map((p,i)=>button('try'+i,(g.seen39&(1<<i)?'✓ ':'')+p[0]+' · '+p[2])).join('')+
  (g.seen39===7?'<h2>'+L('Proposta','Proposal')+'</h2>'+plans.map((p,i)=>button('pick'+i,p[0],true)).join(''):'')
 return card(plans[g.draft39-1][0],plans[g.draft39-1][5])+
  pledges41().map((s,i)=>button('term'+i,(g.terms39&(1<<i)?'✓　':'○　')+s)).join('')+
  (g.terms39===7?button('check',L('Rever o voto','Review vote'),true):'<p class="mini">'+L('Confirma as três garantias.','Confirm all three safeguards.')+'</p>')+
  button('change',L('Comparar de novo','Compare again'))+button('save',L('Guardar e sair da praça','Save and leave the square'))
}
let trial41=0,hour41=0
function trialPage41(){
 const p=plans41()[trial41],times=p[6].split('|')
 return panel('M39 · '+p[0],logCard40(p[1],p[5])+
  '<div style="display:flex;gap:4px;margin:12px 0">'+times.map((_,i)=>'<span style="height:5px;flex:1;background:'+(i<=hour41?'#ffbf49':'#477371')+'"></span>').join('')+'</div>'+
  '<h2>'+times[hour41]+'</h2><p>'+p[3]+' · '+p[7]+' · '+fare41(trial41+1)+' MT</p>'+
  endBtn41('tick',hour41===2?L('Registar simulação','Record simulation'):L('Avançar no dia','Advance time'),true)+endBtn41('open',L('Voltar à praça','Return to the square')))
}
function travelPage41(){
 const g=game,route=path41(g.trip40),k=g.leg40
 const ticket=logCard40(L('Bilhete Zero · 1 vaga · 0 MT','Ticket Zero · 1 seat · 0 MT'),plans41()[g.vote39-1][0]+'<br>'+route.map((a,j)=>(j<k?'✓ ':'')+region(a)).join(' → '))
 if(!k)return logCard40('05h17 · '+L('Cais de Entreáguas','Entreáguas pier'),L('«Eu era a menina da fotografia. A mala ainda tem a fita azul. Hoje quero chegar à outra margem. Podemos ir directamente ou parar em Nampula e Cuamba.»','“I was the girl in the photograph. The case still has its blue ribbon. Today I want to reach the other bank. We can go straight there or stop in Nampula and Cuamba.”'))+
  endBtn41('direct',L('Confirmar o expresso · 0 MT','Confirm express · 0 MT'),true)+endBtn41('stages',L('Acompanhar por correspondências · 0 MT','Accompany her via connections · 0 MT'))
 if(k<route.length-1)return ticket+endBtn41('next',L('Embarcar para ','Board for ')+region(route[k+1]),true)
 if(!g.arrival40)return ticket+endBtn41('stamp',L('Validar a chegada em Tete','Validate arrival in Tete'),true)
 if(!g.case40)return '<h2>05h17</h2><p>'+L('«Passei doze anos a ouvir o apito. Hoje quero ouvir é a chegada.»','“I spent twelve years hearing the whistle. Today I want to hear the arrival.”')+'</p>'+endBtn41('return',L('Devolver a mala','Return the case'),true)
 return '<h2>05h18</h2><p>'+L('O ponteiro avançou. Como queres recordar esta viagem?','The clock moved on. How will you remember this trip?')+'</p>'+
  endBtn41('together',L('Entrar na fotografia','Join the photograph'))+endBtn41('behind',L('Ficar atrás da câmara','Take the photograph'))+endBtn41('private',L('Guardar sem fotografia','Keep it private'))
}
function epilogue41(){
 const g=game
 return logCard40('Tete · 05h18',result40())+serviceLink41()+
 endBtn41('home',g.home40<0?L('Escolher onde viver','Choose where to live'):L('Residência · ','Home · ')+region(g.home40))+
 endBtn41('credits',L('Ver créditos','View credits'))+btn('play',L('Continuar a explorar','Keep exploring'),'full gold')
}
function servicePage41(){
 const g=game,v=g.vote39,p=plans41()[v-1],fee=v===1||v===3&&g.used41!==Math.floor(g.seconds/1440)?0:5
 return panel(p[0],logCard40(p[1]+' · '+p[2],p[5])+
 '<h2>'+p[3]+' · '+p[7]+'</h2><p>'+L('Por lote','Per load')+' · '+fare41(v)+' MT − '+fee+' MT = <b>'+(fare41(v)-fee)+' MT</b><br>'+
 L('Entregas concluídas','Completed deliveries')+' · '+g.loads41+'</p>'+
 (g.reports<32?'<p>'+L('Disponível depois da última viagem.','Available after the final journey.')+'</p>':
 g.order41?endBtn41('open',L('Retomar entrega','Resume delivery'),true):
 endBtn41('work',L('Partir às ','Depart at ')+p[2]+' → '+region(v===3?8:p[4]),true))+closeCard())
}
function endPage41(next){
 const g=game,B=endBtn41
 if(g.reports<30)return ''
 if(next==='trial41')return trialPage41()
 if(next==='check41')return panel(title39(),logCard40(plans41()[g.draft39-1][0],pledges41().join('<br>'))+
 '<p>'+L('O voto fica definitivo nesta partida.','This vote is final for this save.')+'</p>'+
 B('ratify',L('Ratificar o acordo','Ratify agreement'),true)+B('open',L('Voltar à proposta','Review proposal')))
 if(next==='ratified41')return panel(title39(),'<p>'+result39()+'</p>'+endLink41()+serviceLink41()+closeCard())
 if(next==='service41')return servicePage41()
 if(next==='home41')return panel(L('Onde queres viver?','Where will you live?'),'<p>'+L('Viaja para a tua nova base. Podes mudar de novo no diário.','Travel to your new base. Change it again from your journal.')+'</p><div class="routes">'+
 Array.from({length:24},(_,i)=>btn('end-home'+i,(i===g.home40?'◆ ':'')+region(i))).join('')+'</div>'+closeCard())
 if(next==='credits41')return panel('EKUMI · '+title40(),'<h2>Daniel Marcos · DanielPro</h2><p>'+L('Criação e desenvolvimento','Design and development')+'</p><p>♫ Maré da Ilha · EKUMI<br>Three.js · MIT<br>Fantozzi · CC0</p><p>'+L('Obrigado por guardares o último lugar.','Thank you for keeping the last seat free.')+'</p>'+B('open',L('Continuar','Continue'),true))
 if(next!=='end41')return ''
 if(g.memory40&&!g.order41)return (g.memory40===3?'':riverStyle41())+panel('EKUMI · '+L('Fim','The end'),epilogue41(),g.memory40===3?'center':'interview40')
 const [m,a,i,desc]=endGoal41(g),here=endHere41(),film=here&&m===40&&a===13
 const title=m===39?'M39 · '+title39():m===40?'M40 · '+title40():plans41()[g.vote39-1][7]
 const body=!here?'<p>'+desc+'</p>'+B('go',g.area===a?L('Marcar no mapa','Mark on map'):L('Viajar para ','Travel to ')+region(a),true):
 m===39?hearing41():m===40?travelPage41():B('deliver',desc,true)
 return (film?riverStyle41():'')+panel(title,body+(g.order41?serviceLink41():'')+
 row(closeCard(),here&&i===5?B('ferry',L('Transportes','Transport')):''),film?'interview40':'center')
}
function endAction41(a){
 const g=game,v=g.vote39
 if(g.reports<30)return
 const [m,area,i]=endGoal41(g)
 if(a==='open')return show('end41')
 if(a==='service'&&v)return show('service41')
 if(m===41){
  if(a==='credits')return show('credits41')
  if(a==='home')return show('home41')
  if(mode==='home41'&&/^home([0-9]|1[0-9]|2[0-3])$/.test(a)){
   g.home40=Number(a.slice(4))
   return g.area===g.home40?keep():travel(g.home40)
  }
  if(mode==='service41'&&a==='work'&&!g.order41&&g.loads41<100000){
   g.order41=1;g.tracking=g.roam=false;g.dayMinute=[0,345,1380,435][v]
   setDistrictLight()
   const dest=endGoal41(g)[1]
   return dest===g.area?keep():travel(dest)
  }
 }
 if(a==='go'&&mode==='end41'&&(m<41||g.order41)){
  g.tracking=g.roam=false
  if(area!==g.area)return travel(area)
  waypoint=i;show('play');return
 }
 if(!endHere41())return
 if(a==='ferry'&&i===5)return show('ferry')
 if(m===39&&mode==='trial41'&&a==='tick'){
  if(hour41<2){hour41++;return show('trial41')}
  g.seen39|=1<<trial41;return keep('end41')
 }
 if(m===39&&mode==='check41'&&a==='ratify'&&g.draft39&&g.terms39===7){
  g.vote39=g.draft39;g.reports=31;return keep('ratified41')
 }
 if(mode!=='end41')return
 if(m===39){
  if(g.stage39<3){
   if(a!==['ledger','clear','prove'][g.stage39])return note([
    L('Confere a hora da desistência.','Check the cancellation time.'),
    L('As famílias não devem essa viagem.','The families do not owe that fare.'),
    L('O regresso tem de continuar gratuito.','The return seat must remain free.')][g.stage39])
   g.stage39++;return keep('end41')
  }
  if(!g.draft39){
   if(/^try[012]$/.test(a)){trial41=Number(a[3]);hour41=0;return show('trial41')}
   if(g.seen39===7&&/^pick[012]$/.test(a)){g.draft39=1+Number(a[4]);return keep('end41')}
   return
  }
  if(/^term[012]$/.test(a)){g.terms39^=1<<Number(a[4]);return keep('end41')}
  if(a==='change'){g.draft39=g.terms39=0;return keep('end41')}
  if(a==='save')return keep()
  if(a==='check'&&g.terms39===7)return show('check41')
  return
 }
 if(m===40){
  if(i===5){
   if(!g.trip40&&['direct','stages'].includes(a))g.trip40=a==='direct'?1:2
   else if(!g.trip40||a!=='next')return
   return travel(path41(g.trip40)[++g.leg40])
  }
  if(!g.arrival40){
   if(a!=='stamp')return
   g.arrival40=true;g.dayMinute=317;setDistrictLight();return keep('end41')
  }
  if(!g.case40){
   if(a!=='return')return
   g.case40=true;g.dayMinute=318;setDistrictLight();handover41=performance.now()*.001
   tone(394,.46,.07);tone(592,.52,.06,.38);tone(790,1,.05,.76)
   return keep('end41')
  }
  const choice=['together','behind','private'].indexOf(a)
  if(choice<0)return
  g.memory40=choice+1;g.reports=32;g.tracking=g.roam=false
  return keep('end41')
 }
 if(a!=='deliver'||!g.order41)return
 if(v===3&&g.order41===1){g.order41=2;return travel(23)}
 const before=pay41(g),day=Math.floor(g.seconds/1440)
 if(v===3&&g.used41!==day){g.used41=day;g.passes41++}
 g.order41=0;g.loads41++
 const net=pay41(g)-before
 g.coins+=net;return keep('service41','+'+net+' MT')
}

// Tete, first light. Reuse the two rigs while the shot is on screen.
let river41=null,handover41=-10
function riverStyle41(){
 return airStyle40()+'<style>@media(max-aspect-ratio:1/1){.dim:has(~.interview40){background:linear-gradient(0deg,#072631aa,transparent 54%)}.panel.interview40{max-height:50dvh}}</style>'
}
function film41(){
 return mode==='end41'&&(game.reports===31&&game.area===13&&endHere41()||
  game.reports===32&&!game.order41&&game.memory40!==3)
}
function bank41(){
 const {root,cam}=smallStage(0xffbf91),ink=0x332938,copper=0xa34c29,blue=0x1172d4
 const guest=avatar({skin:3,hair:3,shirt:1,model:1,outfit:4},'visitor'),player=avatar(game,'visitor')
 for(const p of [player,guest]){root.add(p.root);scene.remove(p.shade);p.shade.geometry.dispose()}
 const sun=new T.Mesh(new T.SphereGeometry(1.22,24,16),new T.MeshBasicMaterial({color:0xfff1c4}))
 sun.position.set(-3.32,3.17,-10);root.add(sun)
 for(let j=-10;j<11;j++)b(j*2,-.85,-14,4,4+1.3*cos(j*1.4),3,0xab6962,0,.46*sin(j))
 b(0,-.38,-6,38,.2,16,0x277e8e)
 for(let j=0;j<68;j++)b(9*cos(27*j),-.272,-1-j*.14,.36+.24*sin(j),.01,.065,j%3?0x70b1ac:0xffb456)
 for(let j=0;j<22;j++)b(-1.6-.12*j+.54*sin(j*4),-.26,-1-.35*j,.81+.36*sin(j),.01,.13,0xffcb70)
 b(0,1.11,-6,34,.13,.64,ink)
 for(let j=-3;j<=3;j++){
  const x=j*5
  b(x,.33,-6,.39,1.51,.6,0x6c4841)
  for(const s of [-1,1]){
   b(x+s*.29,1.94,-6,.11,1.9,.1,copper,0,s*.27)
   for(let n=1;n<5;n++){
    const dx=.55*n
    b(x+s*dx/2,2,-6,.034,Math.hypot(dx,1.61),.05,ink,0,s*Math.atan2(dx,1.61))
   }
  }
 }
 for(let j=-9;j<10;j++)b(j*.38,-.076,.6,.369,.15,3.45,j%2?0x8e4427:0x793a27)
 for(const x of [-1.48,1.48])b(x,.39,-.68,.17,1.05,.19,ink)
 b(0,.69,-.68,6,.075,.08,ink)
 b(0,.33,-.68,6,.036,.045,ink)
 flush(root,mat,false)
 const bag=group(root)
 b(0,0,0,.52,.365,.21,0x863914)
 for(const x of [-.18,.18])b(x,0,0,.04,.38,.22,0xe99239)
 for(const x of [-.07,.07])b(x,.23,0,.03,.11,.031,ink)
 b(0,.29,0,.171,.036,.035,ink)
 b(.105,.213,.085,.043,.23,.04,blue,0,.38)
 b(.163,.196,.069,.043,.21,.04,blue,0,.77)
 flush(bag,mat,false)
 return {root,cam,guest,player,bag}
}
function riverFrame41(t){
 if(!river41)river41=bank41()
 const {root,cam,guest,player,bag}=river41,photo=!!game.memory40,solo=game.memory40===2
 const k=photo?1:game.case40?Math.min(1,Math.max(0,(t-handover41)*.87)):0
 player.root.visible=!solo
 const time=photo?1:t
 for(const p of [guest,player]){
  const side=p===guest?1:-1
  p.root.position.x=solo&&side===1?0:side*(photo?.434:.64)
  p.root.rotation.y=-side*(photo?.11:.86)
  p.pose(0,0,0,0,time,7,!photo&&!game.case40&&side===1)
  const arm=side===1?0:1
  p.arms[arm].rotation.x=photo?-.18:-.42-.28*sin(k*pi)
  p.elbows[arm].rotation.x=photo?-.07:-.39
 }
 bag.position.set(photo?(solo?-.32:.12):-.19+.38*k,photo?.37:.54+.08*sin(k*pi),photo?.31:.52)
 cam.aspect=camera.aspect
 const narrow=cam.aspect<=1
 cam.position.set(0,1.31,narrow?6.28:Math.max(3.45,5/cam.aspect,1.75*cam.aspect))
 cam.lookAt(0,1.14,0)
 if(narrow)cam.rotateX(-.212)
 else cam.rotateY(-Math.atan(.237*cam.aspect))
 cam.updateProjectionMatrix()
 renderer.render(root,cam)
}
