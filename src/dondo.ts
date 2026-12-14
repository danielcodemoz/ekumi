// Dondo can be explored at any time. Only the interview closes M20.
const dondoStops=[[-5,90],[-4,85],[-7.65,74],[7.65,74],[6,92],[0,98]]
const dondoRooms=['bento','modelRail','carriage','workshop','fieldDay']
function dondoLabel(i){
 return ['Bento Júnior',L('Maquete','Model'),L('Carruagem','Carriage'),L('Oficina da escola','School workshop'),L('Campo de futebol','Football pitch'),L('Estação','Station')][i]
}
function dondoMission(g){
 const i=[0,1,2,3].find(j=>!(g.dondo&(1<<j)))||0
 return [20,15,i,[g.dondo===15?L('Volta ao Bento e explica o banco 8.','Explain bench 8 to Bento.'):L('Mostra ao Bento a pista da Paula.','Share Paula’s lead with Bento.'),L('Examina a maquete da estação.','Inspect the station model.'),L('Entra na carruagem e procura a placa 8.','Board the carriage and find plate 8.'),L('Pede à Amélia o desenho da escola.','Ask Amélia for the drawing.')][i]]
}
function dondoHint(i){return [
 L('Da estação, segue pela avenida. O antigo chefe está à esquerda, perto da maquete.','Walk along the avenue from the station. The former stationmaster stands on the left by the model.'),
 L('A mesa da maquete fica entre o Bento e a porta da carruagem verde.','The model is between Bento and the door of the green carriage.'),
 L('Entra a pé pela porta da esquerda. Olha para o fundo, entre os bancos.','Walk through the left doorway. Look between the benches at the far end.'),
 L('Atravessa a linha até à oficina azul, à direita. Procura a mesa da Amélia.','Cross the line to the blue workshop on the right. Find Amélia’s desk.')
][i]}
function dondoSummary(){
 return (game.invite===1?L('Convidei o Dário a vir comigo.','I invited Dário along.'):L('Decidi confirmar a identidade antes de contar ao Dário.','I decided to confirm the identity before telling Dário.'))+' '+L('O banco 8 era uma mesa de rádio. O indicativo vem da Beira.','Bench 8 was a radio desk. The call sign comes from Beira.')
}
function enterDondo(i){show(dondoRooms[i])}
function shirtLink(){return game.errands&2048?btn('d-shirt',game.jersey?L('Voltar à camisola inicial','Wear original shirt'):L('Vestir a camisola do Dondo','Wear Dondo jersey'),'full'):''}
function dondoPage(next){
 if(next==='dChoice')return panel('Bento Júnior','<blockquote>'+L('«A mesa era o nosso estúdio. Quando a linha ficou cortada, a criança cantou para a rádio. Na Beira, a Lurdes ainda usa aquelas três notas para abrir a emissão.»','“The desk was our studio. When the line went down, the child sang on air. Lurdes still opens her show in Beira with those three notes.”')+'</blockquote><p>'+L('Queres que o Dário ouça a gravação contigo?','Should Dário hear the recording with you?')+'</p>'+btn('d-invite',L('Convidar o Dário','Invite Dário'),'gold full')+btn('d-wait',L('Confirmar primeiro quem cantou','Identify the singer first'),'full')+closeCard())
 if(next==='penalties')return pitchHUD()
 if(next==='finalGoal')return panel('Dondo · '+L('Fim da série','Full time'),'<h2>'+lastScore+' / 5 · '+L('Recorde','Best')+' '+game.best+'/5</h2><p>'+L('Podes voltar ao campo sempre que quiseres.','Come back to the pitch any time.')+'</p>'+row(closeCard(),btn('d-start',L('Jogar de novo','Play again'),'gold')))
 if(next==='dossier')return panel('M20 ✓ · Dondo','<blockquote>'+dondoSummary()+'</blockquote><p>'+L('Duas notas baixas. Uma alta. Do outro lado da linha, uma mulher canta o apito das 05h17. «Sara, eles já sabem que aquilo não era um comboio?»','Two low notes. One high. At the other end of the line, a woman sings the 05:17 whistle. “Sara, do they know that wasn’t a train?”')+'</p><p class="mini">'+L('Apanha o comboio para a Beira e procura a Lurdes.','Take the train to Beira and find Lurdes.')+'</p>'+row(closeCard(),btn('book',L('Diário','Journal'))))
 const i=dondoRooms.indexOf(next),g=game
 if(i<0||g.area!==15)return ''
 const foot=row(closeCard(),btn('l-jobs',L('Trabalhos locais','Local jobs')))
 if(i===4)return panel(dondoLabel(i),'<h2>'+L('Cinco penáltis','Five penalties')+'</h2><p>'+L('Observa o guarda-redes e escolhe onde rematar. Usa ←, espaço ou →, ou toca nos botões.','Watch the keeper and pick your shot. Press ←, space or →, or tap the buttons.')+'</p><p class="mini">'+L('Recorde pessoal','Personal best')+' · '+g.best+'/5</p>'+btn('d-start',L('Jogar grátis','Play for free'),'gold full')+foot)
 if(!i){
  if(g.invite)return panel(dondoLabel(0),'<p>'+dondoSummary()+'</p>'+btn('d-replay',L('Ouvir o indicativo','Play call sign'),'full')+foot)
  const clue=g.record===1?L('Mostras a linha autorizada da folha da Paula.','You show the authorised entry from Paula’s register.'):g.record===2?L('Pões a tocar a declaração da Paula, sem nomes.','You play Paula’s anonymous statement.'):L('Podes recolher provas já. A entrevista final requer a pista da Paula em Chimoio.','Collect evidence now. Finish Paula’s case in Chimoio before the final interview.')
  const question=g.dondo===15&&g.reports===11
  return panel(dondoLabel(0),'<p class="mini">'+clue+'</p><blockquote>'+L('«A Elisa deixou-me este recado. Se a menina se perder, procurem no banco oito. Eu próprio montei esta carruagem. Só tinha sete bancos.»','“Elisa left this note. If the little girl gets lost, look at bench eight. I fitted out this carriage myself. It only had seven benches.”')+'</blockquote>'+
   (question?'<h2>'+L('Para que servia a mesa com o número 8?','What was the table marked 8 for?')+'</h2>'+row(btn('d-sales',L('Vender bilhetes','Selling tickets')),btn('d-radio',L('Transmitir pela rádio','Broadcasting'),'gold')):
    (g.dondo&1?'<p>'+ (g.dondo===15?L('Provas guardadas. Conclui M19.','Evidence saved. Finish M19.'):dondoMission(g)[3])+'</p>':btn('d-save',L('Guardar recado','Keep the note'),'gold full')))+foot)
 }
 const tactile=i===1&&(g.errands&1024)?'<p class="relief">● ─ ═ &nbsp; '+L('Entrada · Plataforma · Carruagem','Entrance · Platform · Carriage')+'</p>':''
 const body=i===1?L('A maquete tem quatro bancos de um lado e três do outro. No fundo, o número 8 está pintado sobre uma pequena dobradiça.','The model has four benches on one side and three on the other. At the back, the number 8 is painted above a tiny hinge.'):
 i===2?L('Na placa 8, baixas uma mesa rebatível. A madeira tem dois furos redondos e uma marca de cabo. Debaixo da mesa lê-se «Escola de Ofícios».','Below plate 8, you lower a folding table. Two round holes and a cable mark scar the wood. The words “Trade School” are scratched underneath.'):
 L('«Podes consultar este desenho», diz a Amélia. A folha mostra um microfone e auscultadores fixos à mesa pelos dois furos. No canto há uma pauta com três notas.','“You may look at this drawing,” says Amélia. It shows a microphone and headphones fitted through the two holes. Three notes are written in the corner.')
 return panel(dondoLabel(i),'<div class="sheet"><small>DONDO   /   0'+i+'</small><p>'+body+'</p>'+tactile+'</div>'+
  (i===3?btn('d-listen',L('Ouvir as notas','Play the notes'),'full'):'')+row(closeCard(),g.dondo&(1<<i)?btn('book',L('Diário','Journal')):btn('d-save',L('Guardar pista','Save clue'),'gold')))
}
function callSign(){tone(392,.18,.065);tone(392,.18,.065,.25);tone(587.33,.58,.07,.5)}
function dondoAct(a){
 const g=game
 if(mode==='book'&&a==='shirt'&&g.errands&2048){
  g.mtShirt=false;g.jersey=!g.jersey;const yaw=hero.root.rotation.y;rebuildHero(g);hero.root.rotation.y=yaw;return keep()
 }
 if(g.area!==15)return
 if(mode==='penalties'&&/^shot[012]$/.test(a))return kick(Number(a[4])-1)
 if((mode==='fieldDay'||mode==='finalGoal')&&a==='start'&&dist(4)<2.3)return startPitch()
 const i=dondoRooms.indexOf(mode)
 if(i>=0&&i<4&&dist(i)<2.3){
  if(a==='listen'&&i===3||a==='replay'&&!i&&g.invite)return callSign()
  if(a==='save'&&!(g.dondo&(1<<i))){g.dondo|=1<<i;chime(true);return keep('play',L('Pista guardada','Clue saved'))}
 }
 if(g.reports!==11||g.dondo!==15||dist(0)>=2.3)return
 if(mode==='bento'){
  if(a==='sales')return note(L('Que objectos aparecem no desenho?','What did you see in the drawing?'))
  if(a==='radio'){
   callSign();show('dChoice')
  }
 }
 if(mode==='dChoice'&&['invite','wait'].includes(a)){g.invite=a==='invite'?1:2;g.reports=12;return keep('dossier')}
}
