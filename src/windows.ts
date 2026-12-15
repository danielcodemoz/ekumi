// Second Beira report and two optional neighbourhood projects.
// Receipt, reel and register are independent. Asking Sara about the date sets bit 3.
const evidenceSites=[3,0,1]
function windowDefaults(){return {proof:0,correction:0,bedroom:0}}
function validWindows(g){
 return Number.isInteger(g.proof)&&(g.proof>=0&&g.proof<=7||g.proof===15)&&(!g.proof||g.reports>=13)&&
  [0,1,2].includes(g.correction)&&!!g.correction===(g.reports>=14)&&
  [0,1,2].includes(g.bedroom)&&!!g.bedroom===(!!(g.errands&4096)||g.side===13&&g.progress>=2)
}
function proofName(j){
 return [L('Recibo da barqueira','Boatwoman’s receipt'),L('Bobina cortada','Spliced reel'),L('Livro de entradas','Entry log')][j]
}
function proofDetail(j){
 return [
 L('05h17 · Uma mala fechada. No verso, a barqueira anotou «A pedido da Sara, largar junto ao pontão».','05:17 · One sealed suitcase. On the back the boatwoman wrote “At Sara’s request, leave by the pier.”'),
 L('A fita da Rosa termina numa emenda. Depois da voz, a bóia toca três vezes. A última nota atravessa o corte.','Rosa’s tape ends in a splice. After the voice a buoy rings three times. The last note crosses the cut.'),
 L('A hora está escrita a tinta. A data da tua chegada foi colada por cima. O carimbo da cola é de ontem.','The time is in ink. Your arrival date was pasted on top. The adhesive label was stamped yesterday.')
 ][j]
}
function saraMission(g){
 const j=evidenceSites.findIndex((_,k)=>!(g.proof&(1<<k)))
 return [22,16,j<0?2:evidenceSites[j],j<0?g.proof===15?L('Decide com a Sara como corrigir a emissão.','Decide how to correct the broadcast with Sara.'):L('Pergunta à Sara pela data.','Ask Sara about the date.'):proofName(j)+' · '+[L('Estúdio móvel','Mobile studio'),'Lurdes',L('Arquivo da estação','Station archive')][j]]
}
function saraHint(i){
 return [L('A Lurdes guardou a fita debaixo do toldo da rádio.','Lurdes kept the reel under the radio awning.'),L('Atravessa a ponte e consulta o livro na mesa da estação.','Cross the bridge to the logbook at the station desk.'),L('A Sara espera ao pé do farol. Podes reler as três pistas antes de decidir.','Sara is by the lighthouse. Reread the three clues before deciding.'),L('Procura o recibo no estúdio móvel, a carrinha laranja em frente à rádio.','Find the receipt in the orange mobile studio across from the radio.')][i]
}
function saraSummary(){
 return (game.correction===1?L('Exigi uma rectificação pública. A Lurdes assumiu a emissão.','I asked for a public correction. Lurdes took over the broadcast.'):L('Pedi uma gravação só para os participantes. A Sara entregou as cópias.','I asked for a recording just for the participants. Sara delivered the copies.'))+' '+L('Alguém acrescentou a data ontem. A Sara não reconhece a segunda mensagem.','Someone added the date yesterday. Sara does not recognise the second message.')
}
function proofList(){
 return evidenceSites.map((_,j)=>game.proof&(1<<j)?'<p><b>✓ '+proofName(j)+'</b><br>'+proofDetail(j)+'</p>':line(proofName(j),'—')).join('')
}
function casePage(n){
 const g=game,i=beiraModes.indexOf(n),j=evidenceSites.indexOf(i)
 if(n==='secondTape'&&g.correction)return panel('M22 ✓ · Beira','<blockquote>'+saraSummary()+'</blockquote><p>'+L('Sara pousa a mala. «Podia ter sido qualquer viajante. Ouve esta parte. Eu nunca gravei isto.» Ao longe, uma bóia de vidro responde à maré.','Sara puts the case down. “It could have been any traveller. Listen to this. I never recorded it.” A glass buoy answers the tide.')+'</p>'+row(closeCard(),btn('book',L('Diário','Journal'),'gold')))
 if(g.area!==16)return ''
 if(n==='celia'||n==='choir'||n==='project'||n==='built'||n==='encore'||n==='concert')return projectPage(n)
 if(g.reports===13&&j>=0){
  const saved=g.proof&(1<<j)
  const lead=g.session===1?L('A chave molhada levou-te à carrinha.','The wet key led you to the van.'):L('Reconheces o fecho da mala que ouviste na sessão.','You recognise the zip you heard in the session.')
  return panel(proofName(j),'<p class="mini">'+beiraLabel(i)+'</p>'+(j===0?'<p>'+lead+'</p>':'')+'<blockquote>'+proofDetail(j)+'</blockquote>'+row(closeCard(),saved?btn('guidebook',L('Próxima pista','Next clue')):btn('bay-save',L('Guardar prova','Save evidence'),'gold')))
 }
 if(i===2&&g.reports>=13){
  const controls=g.correction?btn('bay-end',L('Rever o desfecho','Replay ending'),'full'):g.proof===15?
  '<blockquote>'+L('«Acrescentei a data ontem. Queria que alguém de fora comparasse os arquivos antes da votação da concessão. A mala podia chegar a qualquer pessoa.»','“I added the date yesterday. I wanted an outsider to compare the records before the concession vote. Anyone could have found the case.”')+'</blockquote>'+
   btn('bay-public',L('Exigir rectificação pública','Demand a public correction'),'gold full')+btn('bay-private',L('Gravar só para os participantes','Record for participants only'),'full'):
   '<blockquote>'+L('«Montei a voz da Rosa e entreguei a mala à barqueira. Trouxeste os três registos?»','“I edited Rosa’s voice and gave the suitcase to the boatwoman. Did you bring the three records?”')+'</blockquote>'+proofList()+(g.proof===7?btn('bay-date',L('Porquê a data da minha chegada?','Why my arrival date?'),'gold full'):btn('guidebook',L('Localizar prova','Locate evidence'),'full'))
  return panel('Sara · Macúti',controls+row(btn('br-hear',L('Ouvir sinal','Play signal')),closeCard()))
 }
 return ''
}
function bayAct(a){
 const g=game,i=beiraModes.indexOf(mode),j=evidenceSites.indexOf(i)
 if(g.area!==16)return
 if(i<0||i>=8)return projectAct(a)
 if(dist(i)>=2.3)return
 if(i===2&&g.correction&&a==='end')return show('secondTape')
 if(g.reports!==13)return
 if(j>=0&&a==='save'&&!(g.proof&(1<<j))){
  g.proof|=1<<j;chime(true);return keep('play',saraMission(g)[3])
 }
 if(i!==2)return
 if(g.proof===7&&a==='date'){g.proof=15;return keep('macuti')}
 if(g.proof!==15||!['private','public'].includes(a))return
 g.correction=a==='public'?1:2;g.reports=14;chime(true);keep('secondTape')
}

// Local jobs use the same tracker and the same save ledger as the earlier districts.
const beiraJobs=()=>[[L('A casa sobre pés','A house on stilts'),L('Célia quer voltar ao bairro. Compara duas maquetes, escolhe o quarto e liga a rampa à entrada.','Célia wants to move back. Compare two models, choose the bedroom and connect the ramp to the door.')],
 [L('O concerto das janelas','The window concert'),L('O coro perdeu a sala de ensaio. Dá a entrada aos três grupos nas varandas da rádio. O maestro fecha a canção.','The choir lost its rehearsal space. Cue the three groups on the radio balconies. The conductor will close the song.')]]
function jobPrompt(){
 if(game.side>=27)return mpPrompt()
 if(game.side>=25)return mtPrompt()
 if(game.side>=23)return ckPrompt()
 if(game.side>=21)return xaiPrompt()
 if(game.side>=19)return maxixePrompt()
 if(game.side>=17)return pierPrompt()
 if(game.side>=15)return lagoonPrompt()
 return (game.side===13?[L('Testar maquetes','Test models'),L('Escolher quarto','Choose bedroom'),L('Instalar rampa','Fit ramp')]:[L('Dar entrada aos baixos','Cue basses'),L('Dar entrada aos contraltos','Cue altos'),L('Dar entrada aos sopranos','Cue sopranos')])[game.progress]
}
function modelDiagram(){
 const side=game.bedroom===2?1:-1
 const a=side===1?36:126
 const text=game.progress?L('Entrada','Door'):L('Água','Water')
 return '<svg viewBox="0 0 220 78" role="img" aria-label="'+text+'" style="display:block;max-height:145px;width:100%"><rect width="220" height="78" fill="#f4e7c4"/>'+
 (game.progress?'<path fill="#147368" d="M22 6h176v52H22z"/><path fill="#fff7dd" d="M26 10h82v44H26z M112 10h82v44H112z"/><rect x="'+a+'" y="19" width="52" height="25" fill="#c98256"/><rect x="'+(a+4)+'" y="22" width="12" height="19" fill="#ffe7ac"/><path fill="#ffb232" d="M'+(side===1?139:49)+' 52h30v9h-30z"/><text text-anchor="middle" x="'+(side===1?154:64)+'" y="73">'+text+'</text>':
 '<path fill="#604232" d="M26 51h6v20h-6z M85 51h6v20h-6z M132 30h6v41h-6z M191 30h6v41h-6z"/><path fill="#e3a05d" d="M20 32h78v24H20z M126 14h78v21h-78z"/><path fill="#963f27" d="M12 32l47-16 47 16z M118 14l47-13 47 13z"/><path fill="#188b93" opacity=".84" d="M0 47h220v31H0z"/><text x="56" y="28">A</text><text x="162" y="12">B</text><text fill="white" x="94" y="68">'+text+'</text>')+'</svg>'
}
function projectPage(n){
 const g=game,h=g.side===13,job=n==='celia'?13:14
 if(n==='built')return panel('S33 ✓ · +140 MT','<p>'+L('Célia abre a janela. «Daqui já vejo a ponte!» A planta está disponível em G → Q → Casas → Sobre pés.','Célia opens the window. “I can see the bridge!” Use G → Q → Houses → On stilts to build your own.')+'</p>'+row(closeCard()))
 if(n==='concert')return '<div class="bayShow"><b id="bayBeat" aria-live="polite">♫　Beira</b>'+btn('play',L('Sair','Exit'))+'</div>'
 if(n==='encore')return panel('S34 ✓ · '+L('Rádio Maré','Radio Maré'),'<p>'+L('O maestro escolheu a última nota. Podes repetir «Janelas do Chiveve» no diário da Beira ou junto do maestro.','The conductor chose the last note. Replay “Chiveve windows” from your journal in Beira or with the conductor.')+'</p>'+row(closeCard(),btn('bay-replay',L('Repetir','Replay'),'gold')))
 if(n!=='project'){
  const done=g.errands&(1<<(job-1))
  return panel(job===13?'Célia':L('Maestro Simão','Conductor Simão'),'<p>'+beiraJobs()[job-13][done?0:1]+'</p>'+
   (done?job===14?btn('bay-replay',L('Ver concerto','Watch concert'),'gold full'):'<blockquote>'+L('Planta disponível em Casas.','Plan available in Houses.')+'</blockquote>':g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+(job-1),L('Começar','Start'),'gold full'))+row(closeCard()))
 }
 if(!g.side||g.side<13)return ''
 const option=(id,s)=>btn('bay-'+id,s)
 let body
 if(h){
  const prompt=[L('Na simulação, a água chega à linha azul. Em que maquete o chão da casa fica seco?','The water reaches the blue line. Which floor stays dry?'),L('De que lado queres o quarto? A entrada ficará no lado oposto.','Which side for the bedroom? The entrance will be opposite.'),g.bedroom===1?L('O quarto fica à direita. Alinha a rampa com a porta à esquerda.','Bedroom on the right. Align the ramp with the left door.'):L('O quarto fica à esquerda. Alinha a rampa com a porta à direita.','Bedroom on the left. Align the ramp with the right door.')][g.progress]
  body=modelDiagram()+'<p>'+prompt+'</p>'+row(option('left',g.progress?L('Esquerda','Left'):'A'),option('right',g.progress?L('Direita','Right'):'B'))
 }else{
  body='<div class="bayScore">'+[1,0,2].map((v,j)=>'<span class="'+(j===g.progress?'now':j<g.progress?'done':'')+'">'+(v+1)+' '+['●','◆','▲'][j]+'</span>').join('')+'</div><p>'+L('Segue a pauta da esquerda para a direita. Escolhe a varanda com o mesmo número.','Read left to right. Choose the balcony with the matching number.')+'</p>'+row(option('cue0','1 ◆'),option('cue1','2 ●'),option('cue2','3 ▲'))+btn('bay-demo',L('Ouvir as três entradas','Hear all three cues'),'full')
 }
 return panel(localCode(g.side-1)+' · '+jobPrompt(),body+row(closeCard()))
}
function projectAct(a){
 const g=game
 if(a==='replay'&&(g.errands&8192)&&['encore','choir','book'].includes(mode))return startShow()
 if(mode!=='project'||g.side<13||!sideNear())return
 const house=g.side===13,k=g.progress
 if(house){
  if(!['left','right'].includes(a))return
  if(!k&&a==='left')return note(L('A água entrou no modelo A. Tenta a outra altura.','Water reached floor A. Try the other height.'))
  if(k===1)g.bedroom=a==='right'?1:2
  if(k===2&&(a==='left')!==(g.bedroom===1))return note(L('Segue a porta amarela.','Follow the yellow doorway.'))
 }else{
  if(a==='demo'){for(let j=0;j<3;j++)tone([196,294,392][j],.58,.12,.55*j);return}
  if(a!=='cue'+[1,0,2][k])return note(L('Repete a entrada destacada.','Repeat the highlighted cue.'))
  tone([196,294,392][k],.6,.1)
 }
 if(k<2){g.progress++;return keep('project')}
 const i=g.side-1
 g.errands|=1<<i;g.coins+=fees[i];g.side=g.progress=0;g.tracking=false;waypoint=-1
 if(house){if(beiraWeather)beiraWeather.ramp.visible=true;chime(true);return keep('built')}
 save();startShow()
}

// Célia's demonstration house and three performing balconies, batched with the city.
const bayLamp=new T.MeshBasicMaterial()
function bayStage(){
 const cream=0xffebc2,mahogany=0x81462e,sea=0x146663
 wall(9,72,6.5,4.9,5);wall(9,75.52,1.54,2.38,1.4)
 for(const x of [6.2,8.1,9.9,11.8])for(const z of [70,72,74]){
  b(x,.81,z,.26,1.62,.26,mahogany)
  b(x,.21,z,.54,.42,.54,0x786d61)
 }
 b(9,1.59,72,6.6,.29,5,mahogany)
 b(9,3.07,71.4,6.1,2.7,3.4,sea)
 for(let i=0;i<24;i++)b(6.14+i*.25,3.14,73.12,.055,2.65,.075,0x268676)
 for(const x of [7.7,10.3]){
  b(x,3.27,73.21,1.3,1.21,.13,cream);b(x,3.27,73.32,1.13,1.04,.13,0x183341)
  b(x,2.56,73.5,1.56,.17,.47,0xe19b43)
  for(let j=-2;j<=2;j++)b(x+j*.24,2.81,73.48,.18,.43,.18,j%2?0x81ae43:0xe67450,0,-.17*j)
 }
 for(const k of [-1,1]){
  for(let j=1;j<=7;j++)b(9+k*(.53+j*.36),2.2,74.34,.073,.92,.08,cream)
  b(9+k*1.98,2.69,74.34,2.61,.11,.16,cream)
  b(9+k*3,3.05,74.34,.14,2.75,.14,mahogany)
  b(9+k*1.74,5.02,72,3.77,.23,5.88,0xbf492a,0,-k*.36)
  for(let j=0;j<11;j++)b(9+k*1.74,5.15,69.3+j*.54,3.77,.07,.09,0xee9357,0,-k*.36)
 }
 for(let j=0;j<7;j++)b(9,4.42+.17*j,72,6-.82*j,.18,4.95,cream)
 b(9,2.8,73.27,1.11,2.16,.21,0xffbe41)
 flush()
 const ramp=group()
 b(9,.87,75.51,1.31,.17,2.89,mahogany,0,0,.62)
 for(const s of [-1,1])b(9+s*.63,1.6,75.51,.09,.12,2.89,cream,0,0,.62)
 // The ramp only appears after Célia accepts the plan. The model is an exhibit.
 flush(ramp)
 ramp.visible=!!(game.errands&4096)
 resident(10.7,76.6,4,3,2,1,'visitor',-.72)
 resident(13.6,90.7,1,2,1,0,'visitor',-.7)
 const singers=[],lights=[]
 for(let j=0;j<3;j++){
  const x=5.9+j*2.69,col=[0xe57637,0x147974,0xbb4040][j]
  b(x,6.03,87.94,2.66,3.13,2,col)
  b(x,5.99,89,1.93,2.53,.17,0x173744)
  b(x,7.71,88.53,2.73,.25,3.48,cream)
  b(x,4.61,89.63,2.7,.2,1.68,cream)
  for(let k=-4;k<=4;k++)b(x+.29*k,5.06,90.38,.058,.94,.07,mahogany)
  b(x,5.49,90.38,2.67,.11,.14,cream)
  for(const k of [-1,1])b(x+k*1.25,6,90.22,.12,3,.12,cream)
  nameBoard(x,7.28,90.31,['1 ◆','2 ●','3 ▲'][j],['1 ◆','2 ●','3 ▲'][j],2.24,'#154948')
  flush()
  const glow=group()
  b(x,5.99,89.13,1.82,2.47,.055,0xffc357)
  for(let k=-3;k<=3;k++)b(x+k*.34,7.89,90.21,.18,.18,.15,0xffea91)
  flush(glow,bayLamp,false);glow.visible=false;lights.push(glow)
  for(const k of [-1,1]){
   const p=avatar({skin:(j+(k+1)*2)%5,hair:(j+k+2)%4,shirt:(j+(k+1))%4,model:k===1?1:0},'visitor')
   p.root.position.set(x+k*.48,4.71,89.81);singers.push(p)
  }
 }
 return {ramp,lights,singers}
}
let musicTime=0,musicStep=-1
function startShow(){
 musicTime=0;musicStep=-1;show('concert');setDistrictLight()
 skylight.intensity=1.36;rim.intensity=1.1
}
function curtain(){
 if(beiraWeather){
  for(const light of beiraWeather.lights)light.visible=false
  for(const p of beiraWeather.singers){p.body.rotation.z=0;p.body.position.y=0;p.arms[1].rotation.z=0}
 }
 setDistrictLight()
}
function choirFrame(dt){
 const t=musicTime+=dt,n=Math.floor(t/.36)
 if(n>=32)return show('encore')
 const voice=[1,1,0,1,2,2,1,0,1,0,2,0,1,2,0,2,1,1,0,2,2,1,0,2,0,1,2,1,2,0,1,2][n]
 const {singers,lights}=beiraWeather
 const scale=Math.max(1,(camera.aspect<1?1.24:1.49)/camera.aspect)
 camera.position.set(8.55+sin(t*.53)*.91,6.24+cos(t*.41)*.6+Math.min(5,(scale-1)*3.25),90.25+scale*(6.45+.81*cos(t*.5)))
 camera.lookAt(8.55,6.04,89.72)
 if(musicStep!==n){
  musicStep=n
  const base=[293.66,196,392][voice]*[1,1.125,1.25,1.5,1.125,1,1.25,1][n%8]
  tone(base,n===31?1.22:.58,.089,0,1.007);tone(base*1.5,.45,.031,.04)
  if(n%2===0)tone([98,130.81,110,98][Math.floor(n/4)%4],.71,.079)
  if(n===31)tone(587.33,1.21,.073)
  const caption=by('bayBeat')
  if(caption)caption.textContent=n===31?L('Simão · Nota final','Simão · Final note'):L('Varanda ','Balcony ')+(voice+1)+'　'+['◆','●','▲'][voice]+'　'+(n+1)+'/32'
 }
 for(let i=0;i<6;i++){
  const j=i>>1,p=singers[i],on=j===voice||n===31
  lights[j].visible=on
  p.body.rotation.z=.095*sin(t*4+i);p.body.position.y=(on?.135:.039)*Math.abs(sin(t*4.36))
  p.arms[1].rotation.z=on?1.07+.38*sin(t*8):.16
 }
}

