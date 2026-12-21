// All balances are fictional and stored with this character.
function lifeDefaults(){return {conduct:0,kit:0,harvested:0,letters:0,nickname:0,phone:false,garage:0,debt:0,errands:0,side:0,progress:0,tracking:false}}
const fees=[85,60,65,70,75,95,110,80,105,0,120,0,140,0,125,0,100,0,0,105,0,115,140,0,130,0,150,0]
function lifeMoney(g){
 return g.fairs*65+fees.reduce((a,v,i)=>a+((g.errands>>i)&1)*v,0)+g.debt-(g.phone?120:0)-(g.garage&1?220:0)-(g.garage&2?480:0)
}
function lifeValid(g){
 const ok=(v,n)=>Number.isInteger(v)&&v>=0&&v<=n
 return ok(g.kit,15)&&ok(g.harvested,1023)&&ok(g.conduct+110,160)&&ok(g.letters,16777215)&&ok(g.nickname,3)&&ok(g.garage,3)&&ok(g.debt,300)&&(!g.debt||g.phone)&&typeof g.phone==='boolean'&&
 ok(g.errands,268435455)&&ok(g.side,28)&&ok(g.progress,g.side===27||g.side===28||g.side===23?4:g.side===22||g.side===20?3:g.side===17?3:g.side===16?6:g.side>=13?2:3)&&typeof g.tracking==='boolean'&&(!g.side?!g.progress&&!g.tracking:!(g.errands&(1<<(g.side-1))))
}
function who(){return ['Mika','Nélia','Isac','Yasmin'][game.nickname]}
function identity(){return who()+L(' · Aprendiz da Rádio Maré',' · Radio Maré trainee')}
const localNames=['Rachida','Eva','Safina','Mussa','Saída','Salimo','Sara','Ismael','Paula','Lídia','Amélia','Tomás','Célia','Simão','Noémia','Zito','Amélia','Olívia','Félix','Lena','Rita','Marisa','Amélia','Bento','Lídia','Celso','Íris','Tomás']
const circuits=[[1,2,1],[0,3,0],[0,4,0],[2,3,1],[0,2,0],[1,2,3],[0,1,0],[4,2,4],[1,4,0],[2,4,2],[3,2,1],[4,0,4],[8,8,8],[9,9,9],[8,8,8],[9,9,9],[1,2,3,0],[9,9,9],[8,8,8],[9,10,11,9],[8,12,8],[9,10,11,9],[8,9,10,11,8],[12,2,12],[8,9,8],[10,11,12],[8,9,10,11,8],[12,13,13,13,14]]
const localCode=i=>'S'+String(i<8?i+3:i+21).padStart(2,'0')
let localCache=[]
function localStories(){return localCache[+en]??=(en?[
 ['The reverse print','Rachida needs to mend a capulana. Match the pattern from the inside.','The repeat starts with a blue shell and a yellow sun.','The fabric offcut shows a blue shell again.','Which motif follows the second shell?','A sun','A leaf','Rachida stitches the sun. The join disappears.'],
 ['After the rain','Eva wants a dry route for the children who cross the lane after rain.','The drain is full of leaves.','The wall on the uphill side has no puddles.','What should the neighbours tackle first?','Paint the wall','Clear the drain','Eva marks the dry route for the school run.'],
 ['Who ate the mangoes?','Safina suspects a neighbour. Find out what visits after dark.','There are tooth marks on fruit still high on the tree.','At dusk fruit bats return to the same branch.','What do you suggest?','Leave one tree for the bats','Blame the neighbour','Safina apologises and ties a ribbon around the shared tree.'],
 ['Mussa’s canoe','Rain washed the design off Mussa’s canoe. He wants the old colours back.','The drawing shows the sea beneath a red sun.','The pigment jars are labelled ocean blue and sunset red.','Which colour goes at the top?','Blue','Red','Mussa paddles away under a red sun.'],
 ['Grandma’s map','Saída wants to put a forgotten place back on the map.','Her notebook says “We met where the tide turned.”','The post by the water used to mark high tide.','Which place did she mean?','The grove','The tide post','Saída traces her childhood path on the map.'],
 ['No rush','Borrow a bicycle and deliver three trays of eggs. Ride to every stop.','The first shop hands you an empty tray.','The second shop leaves another empty tray.','How many full trays are left for the last stop?','One','Two','The last customer checks the eggs. All intact!'],
 ['Thirty seconds on air','Two vendors let Sara record their morning calls. Help cut a short radio spot.','The first voice lasts twelve seconds.','The market sounds take another eight seconds.','How much time is left for the closing line?','Twenty seconds','Ten seconds','Sara signals through the glass. Your first spot is on air.'],
 ['The empty bench','Ismael can only pay half the rent. Find a way to share the bench.','The weaver only works in the morning.','The repairer needs the bench after lunch.','What works for both?','Different shifts','Two mornings','Ismael pins up the new timetable.'],
 ['Four crates, three families','Four fruit crates arrived for three families. Compare the market scale with the notice at the mural. Finish at the canteen.','Three crates weigh 5 kg each. The fourth is marked with a blue bowl and weighs 8 kg.','Each household signed for 5 kg. The school kitchen ordered 8 kg.','Who should take the crate marked with a bowl?','The first family','The school kitchen','Paula signs your receipt and sends a crate of oranges to the school.'],
 ['The rock that draws','Lídia wants a drawing of the ridge. Start at the school, visit the mural and come back.','The drawing shows the sun rising on the right of the stone.','The shadow of the stone points away from the sun.','Where should the morning shadow be drawn?','On the left','On the right','Lídia gives you a sketchbook. Open it in the journal to change the light in Chimoio.'],
 ['Tickets you can feel','Amélia wants raised symbols on the station map. Visit the workshop, the carriage and the model.','At the workshop, a line means a platform. A dot marks the entrance.','Passengers touch two parallel lines to find the carriage.','Which route leads from the entrance to the carriage via the platform?','Two lines, one line, dot','Dot, one line, two lines','Amélia puts the raised map on display.'] ,
 ['Saturday football','Two teams booked the same pitch. Start on the pitch, check the times with Bento and come back.','The home team has the pitch from 15:00 to 16:00.','The visitors arrive at 15:20. Each match takes 20 minutes.','How many full matches can both teams play together?','Two','Three','Tomás gives you a team jersey. Wear it from your journal.']
 ]:[
 ['O pano do avesso','A Rachida quer remendar uma capulana. Reconstrói a sequência do desenho pelo avesso.','O desenho começa com uma concha azul e um sol amarelo.','O retalho da oficina mostra outra concha azul.','O que vem depois da segunda concha?','Um sol','Uma folha','A Rachida borda o sol. Já nem se vê a costura.'],
 ['A rua que a chuva leva','A Eva precisa de um caminho seco para as crianças passarem depois da chuva.','A saída de água está cheia de folhas.','Do lado mais alto da rua, o muro está seco.','Por onde devem começar os vizinhos?','Pintar o muro','Desobstruir a saída de água','A Eva marca o caminho para a escola.'],
 ['Quem comeu as mangas?','A Safina desconfia do vizinho. Procura sinais de quem visita o pomar à noite.','Há marcas de dentes na fruta que ainda está no alto da árvore.','Ao anoitecer, os morcegos voltam ao mesmo ramo.','Que sugeres à Safina?','Deixar uma árvore para os morcegos','Acusar o vizinho','A Safina pede desculpa ao vizinho e marca a árvore com uma fita.'],
 ['A canoa do Mussa','A chuva apagou a pintura da canoa. O Mussa quer recuperar as cores originais.','O desenho mostra o mar debaixo de um sol vermelho.','Nos frascos lê-se azul do mar e vermelho do poente.','Qual é a cor da parte de cima?','Azul','Vermelho','O Mussa dá a primeira volta com o sol vermelho na proa.'],
 ['O mapa da avó','A avó Saída quer voltar a pôr um lugar esquecido no mapa.','Na caderneta lê-se «Encontrávamo-nos onde a maré virava».','O poste à beira da água marcava a maré alta.','Que lugar procurava a avó?','A mata','O marco da maré','A Saída traça com o dedo o caminho da infância.'],
 ['Corrida sem pressa','Usa a bicicleta gratuita e leva três tabuleiros de ovos às bancas. Vai a pedalar a cada paragem.','Recebes um tabuleiro vazio na primeira banca.','Na segunda banca, recebes mais um tabuleiro vazio.','Quantos tabuleiros cheios faltam entregar?','Um','Dois','A última cliente abre a caixa. Todos os ovos chegaram inteiros!'],
 ['Trinta segundos de antena','Dois vendedores autorizaram a gravação das suas chamadas. Ajuda a Sara a preparar um anúncio.','A primeira voz ocupa doze segundos.','O som do mercado ocupa mais oito segundos.','Quanto tempo resta para a despedida?','Vinte segundos','Dez segundos','A Sara faz sinal pelo vidro. O teu primeiro anúncio está no ar.'],
 ['A bancada vazia','O Ismael só consegue pagar metade da renda da banca. Procura uma forma de partilhar o espaço.','A tecelã só trabalha de manhã.','O reparador precisa do espaço depois do almoço.','Como organizar a bancada?','Em turnos diferentes','Duas manhãs','O Ismael afixa o novo horário.'],
 ['Quatro caixas, três famílias','Chegaram quatro caixas de fruta para três famílias. Compara a balança do mercado com o aviso no mural. Termina na cantina.','Três caixas pesam 5 kg cada. A quarta tem uma tigela azul e pesa 8 kg.','Cada família assinou por 5 kg. A cozinha da escola encomendou 8 kg.','Quem recebe a caixa com uma tigela?','A primeira família','A cozinha da escola','Paula assina a guia e envia as laranjas para a escola.'],
 ['A pedra que desenha','Lídia quer um desenho da encosta. Começa na escola, passa pelo mural e regressa.','O esboço mostra o sol a nascer à direita da pedra.','A sombra da pedra aponta para o lado oposto ao sol.','Onde desenhas a sombra da manhã?','À esquerda','À direita','A Lídia oferece-te um caderno. Abre-o no diário para mudar a luz de Chimoio.'],
 ['Bilhetes que se lêem com as mãos','A Amélia quer marcar a maquete com sinais em relevo. Passa pela oficina, pela carruagem e pela maquete.','Na oficina, uma linha marca a plataforma. Um ponto assinala a entrada.','Os passageiros reconhecem a carruagem por duas linhas paralelas.','Que sequência leva da entrada à carruagem pela plataforma?','Duas linhas, uma linha, ponto','Ponto, uma linha, duas linhas','A Amélia expõe a maquete com as marcas em relevo.'],
 ['O campo de sábado','Duas equipas reservaram o mesmo campo. Começa no campo, confirma as horas com Bento e regressa.','A equipa da casa dispõe do campo das 15h às 16h.','Os visitantes chegam às 15h20. Cada jogo dura 20 minutos.','Quantos jogos completos podem disputar juntos?','Dois','Três','O Tomás oferece-te uma camisola. Podes vesti-la pelo diário.']
 ]).concat(beiraJobs(),lagoonJobs(),pierJobs(),maxixeJobs(),xaiJobs(),ckJobs(),mtJobs(),mpJobs())}
const sideArea=i=>[0,0,1,1,3,3,4,4,14,14,15,15,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23][i]
function sideGoal(){
 const g=game,i=g.side-1,a=sideArea(i)
 if(a===g.area&&g.side===20&&(g.progress===1||g.progress===2))return g.iceRoute===2?12-g.progress:9+g.progress
 return a===g.area?circuits[i][Math.min(g.progress,circuits[i].length-1)]:5
}
function sideText(){
 const g=game,i=g.side-1,a=sideArea(i)
 if(g.area!==a)return label(5)+' → '+region(a)
 if(i>=12)return label(sideGoal())+' · '+jobPrompt()+' · E'
 return g.progress===3?L('Abre o trabalho e responde.','Open job and answer.'):label(sideGoal())+' · '+(g.progress+1)+'/3 · '+(i===5?L('Bicicleta · E','Bike · E'):'E')
}
function sideNear(){return game.side&&game.tracking&&game.area===sideArea(game.side-1)&&(game.side>=16||game.progress<3)&&dist(sideGoal())<2.65}
const feeText=i=>i===27?L('Jantar mensal','Monthly dinner'):i===26?L('Exposição e 150 MT','Exhibition and 150 MT'):i===25?L('Camisola e voto','Jersey and vote'):i===24?L('Planta e 130 MT','Plan and 130 MT'):i===23?L('Marca e três feiras','Brand and three fairs'):i===22?L('Peça do regador + 140 MT','Sprinkler part + 140 MT'):i===21?L('Biblioteca + 115 MT','Library + 115 MT'):i===20?L('Sementes e talhão','Seeds and plot'):i===19?L('Caixa térmica + 105 MT','Cool box + 105 MT'):i===18?L('Sala de música','Music room'):i===17?L('Álbum e passeio','Album and tour'):i===16?L('Canção + 100 MT','Song + 100 MT'):i===15?L('Bandeira e regata','Flag and regatta'):i===14?L('Lente + 125 MT','Lens + 125 MT'):i===13?L('Faixa','Track'):i===12?L('Planta + 140 MT','Plan + 140 MT'):i===11?L('Camisola','Jersey'):i===9?L('Caderno','Sketchbook'):fees[i]+' MT'
function sidePage(){
 const g=game,i=g.side-1
 if(!g.side)return panel(L('Trabalhos locais','Local jobs'),'<p class="mini">'+L('Escolhe um percurso opcional. E regista cada paragem. Seguir a história guarda o trabalho.','Pick an optional route. E records a stop. Tracking the story keeps this job.')+'</p>'+localStories().map((r,j)=>g.errands&(1<<j)?line('✓ '+r[0],feeText(j)):btn('l-job'+j,localCode(j)+' · '+r[0]+'<small>'+region(sideArea(j))+' · '+feeText(j)+'</small>','full job')).join('')+row(btn('book',L('Diário','Journal')),closeCard()))
 const r=localStories()[i]
 if(i>=12)return panel(localCode(i)+' · '+r[0],'<h2>'+localNames[i]+' · '+region(sideArea(i))+' · '+feeText(i)+'</h2><p>'+r[1]+'</p><p>'+sideText()+'</p>'+btn('l-follow',L('Seguir trabalho','Track job'),'gold full')+row(closeCard(),btn('l-cancel',L('Desistir','Give up')),btn('track',L('Seguir história','Track story'))))
 return panel(localCode(i)+' · '+r[0],'<h2>'+localNames[i]+' · '+region(sideArea(i))+' · '+feeText(i)+'</h2><p>'+r[1]+'</p>'+[0,1].map(j=>g.progress>j?'<blockquote>'+r[j+2]+'</blockquote>':'').join('')+
 (g.progress===3?'<p>'+r[4]+'</p>'+row(btn('l-opt0',r[5]),btn('l-opt1',r[6])):'<p>'+sideText()+'</p>'+btn('l-follow',L('Seguir trabalho','Track job'),'gold full'))+
 row(closeCard(),btn('l-cancel',L('Desistir','Give up')),btn('track',L('Seguir história','Track story'))))
}
function sideAct(a){
 const g=game,i=g.side-1
 if(a==='jobs')return show('jobs')
 if(/^job(?:[0-9]|1[0-9]|2[0-7])$/.test(a)&&!g.side&&!(g.errands&(1<<Number(a.slice(3))))){g.side=Number(a.slice(3))+1;return keep('jobs')}
 if(i<0)return
 if(a==='cancel'){if(g.side===13)g.bedroom=0;g.seats=g.iceRoute=0;if(g.side===21)g.seeds='';if(g.side===22)g.books=0;if(g.side===23)g.turns='';if(g.side===24)g.emblem=0;if(g.side===25)g.fitWidth=0;if(g.side===27)g.frames='';if(g.side===28)g.guests='';g.side=g.progress=0;g.tracking=false;return keep('jobs')}
 if(a==='follow'){if(g.side===17)park();if(g.area===15&&[2,3].includes(sideGoal()))park();if(g.area===14&&[0,2,3].includes(sideGoal()))park();g.tracking=true;g.roam=false;return keep('play',sideText())}
 if(a==='stop'){
  if(i>=26)return sideNear()?mpEnter(sideGoal(),true):note(sideText())
  if(i>=24)return sideNear()?mtEnter(sideGoal(),true):note(sideText())
  if(i>=22)return sideNear()?ckEnter(sideGoal(),true):note(sideText())
  if(i>=20)return sideNear()?xaiEnter(sideGoal(),true):note(sideText())
  if(i>=18)return sideNear()?maxixeEnter(sideGoal(),true):note(sideText())
  if(i>=16)return sideNear()?pierEnter(sideGoal(),true):note(sideText())
  if(i>=14)return sideNear()?lagoonEnter(sideGoal()):note(sideText())
  if(g.progress===3)return show('jobs')
  if(!sideNear())return note(sideText())
  if(i>=12)return show('project')
  if(i===5&&(!riding||motor))return note(L('Escolhe a bicicleta em Transportes.','Choose the bicycle in Transport.'))
  g.progress++;chime(true);return keep('jobs')
 }
 if(a.startsWith('opt')&&g.progress===3){
  if(Number(a[3])!==[0,1,0,1,1,0,1,0,1,0,1,0][i])return note(L('Revê as duas pistas.','Read both clues again.'))
  g.errands|=1<<i;if(i===10&&pitch)pitch.relief.visible=true;g.coins+=fees[i];g.side=g.progress=0;g.tracking=false;chime(true)
  return keep('play',localStories()[i][7]+(fees[i]===0?'':'  +'+feeText(i)))
 }
}

function dispatch(){
 const [m]=mission(),g=game
 const reason=m===1?L('Aprendi a gravar os sons da vila com as velhas cassetes da Rosa. Hoje ouvi um comboio onde nunca houve carris. Será ela a chamar-me?','I learnt to record village sounds from Rosa’s old tapes. Today I heard a train where there are no tracks. Is she calling me?'):
 m<5?L('A letra A levou-me à Amina. Se os furos forem um código, o mercado pode dizer-me a quem pertencia o bilhete.','The letter A led me to Amina. If the holes are a code, the market may tell me who owned the ticket.'):
 m<9?L('Quem ouviu o apito junto do Dário? Vou comparar o que se vê na fotografia com o que se ouve na cassete.','Who heard the whistle near Dário? I will compare the photo with the sounds on the tape.'):
 m<19?L('Para reconstruir a última emissão da Rosa, preciso de separar os sons verdadeiros dos cortes.','To piece together Rosa’s last broadcast, I must tell the original sounds from the edits.')+' '+itinerary()[m-9][3]:
 m===19?L('Em Tete, Dário encontrou um recibo para duas refeições. A Paula ainda guarda as fichas na cantina de Chimoio. Será que a data do pagamento é a data da visita?','In Tete, Dário found a receipt for two meals. Paula still keeps the tokens at the Chimoio canteen. Was the payment date also the day of the visit?'):m===20?recordSummary()+' '+L('Porque é que a Elisa escreveu «banco 8»?','Why did Elisa write “bench 8”?'):m===21?dondoSummary():m===22?beiraSummary():m===23?saraSummary():m===24?glassSummary():m===25?pierSummary():m===26?maxixeSummary():m===27?xaiSummary():m===28?ckSummary():m===29?mtSummary():m===30?mpSummary():m===31?mpBudgetSummary():m===32?archiveSummary():m===33?homeSummary():m===34?hall33Summary():m===35?radio34Summary():m===36?pier35Summary():m===37?mail36Summary():m===38?result37():result38()
 return '<h2>'+identity()+'</h2><p class="mini">'+reason+'</p>'+row(btn('track',L('História principal','Main story'),'gold'),btn('l-jobs',L('Secundárias','Side jobs')+' · '+[...g.errands.toString(2)].filter(x=>x==='1').length+'/28'),btn('l-letters',L('Cartas','Letters')+' · '+[...g.letters.toString(2)].filter(x=>x==='1').length+'/24')) 
}
const stores=[4,5,12,13]
const price=[0,0,220,480]
const vehicleName=i=>[L('A pé','Walk'),L('Bicicleta','Bicycle'),L('Mota','Motorbike'),L('Carro','Car')][i]
const owns=i=>i<2||!!(game.garage&(1<<(i-2)))
function lifePage(next){
 if(next==='conduct'||next==='equipment')return fieldPage(next)
 if(next==='paperView'||next==='letters')return correspondence(next)
 const g=game
 if(next==='jobs')return sidePage()
 if(next==='garage')return panel(L('Transportes','Transport')+' · '+money(),'<p class="mini">'+L('Usa W e S para acelerar e recuar. A e D viram. F para descer. As viagens entre cidades fazem-se no terminal.','W and S accelerate and reverse. A and D steer. F to get off. Use the terminal for intercity travel.')+'</p>'+
 [1,2,3].map(i=>btn('l-ride'+i,vehicleName(i)+' · '+(owns(i)||hired(i)?i===1?L('Grátis','Free'):L('Conduzir','Drive'):L('Comprar','Buy')+' '+price[i]+' MT'),'full')).join('')+closeCard())
 if(next==='phone'){
  if(!g.phone)return panel(L('Loja de celulares','Phone shop')+' · '+money(),'<p>'+L('Banco, câmara e diário no bolso. Disponível em Nampula, Nacala, Quelimane e Tete.','Bank, camera and journal in your pocket. Available in Nampula, Nacala, Quelimane and Tete.')+'</p>'+row(closeCard(),stores.includes(g.area)?btn('l-buy',L('Comprar · 120 MT','Buy · 120 MT'),'gold'):btn('l-route',L('Marcar terminal','Mark terminal'),'gold')))
  return panel(who()+'   /   '+region(),'<div class="phone"><strong>'+L('Saldo','Balance')+' · '+money()+'</strong><small>'+L('Dívida','Debt')+' · '+g.debt+' MT</small></div><div class="apps">'+btn('l-shoot',L('Tirar foto','Take photo')+' ↓ PNG')+btn('l-bank',L('Banco','Bank'))+btn('map',L('Mapa','Map'))+btn('book',L('Diário','Journal'))+btn('l-jobs',L('Trabalhos','Jobs'))+btn('l-garage',L('Transportes','Transport'))+'</div><p class="mini">'+L('Enquadra a cena antes de abrir o celular. A foto fica nas transferências do dispositivo.','Frame your shot before opening the phone. Photos go to device downloads.')+'</p>'+closeCard())
 }
 if(next==='bank'&&g.phone)return panel(L('Banco · Simulação','Bank · Simulation'),line(L('Saldo','Balance'),money())+line(L('Em dívida','Debt'),g.debt+' MT')+'<p>'+L('Apenas no jogo. Um empréstimo de cada vez, sem juros nem prazo.','In-game only. One loan at a time, no interest or deadline.')+'</p>'+
 (g.debt?row(btn('l-pay',L('Amortizar até 50 MT','Pay up to 50 MT')),btn('l-full',L('Liquidar','Repay in full'))):btn('l-loan',L('Pedir empréstimo · 300 MT','Borrow 300 MT'),'gold full'))+row(btn('l-phone',L('Celular','Phone')),closeCard()))
}
async function takePhoto(){
 try{
  renderer.render(scene,camera)
  const url=renderer.domElement.toDataURL('image/png')
  if(!url.startsWith('data:image/png;base64,'))throw Error()
  if(native)await native('export_photo',{data:Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0))})
  else{
   const a=document.createElement('a');a.href=url;a.download='EKUMI-'+region()+'-'+Date.now()+'.png';a.click()
  }
  note(L('Foto PNG · Ver transferências','PNG photo · Check downloads'))
 }catch{note(L('Não foi possível guardar a foto.','Could not save photo.'))}
}
function lifeAct(a){
 if(a==='equipment'||a==='conduct')return show(a)
 if(a==='give'||a==='shove')return social(a)
 if(a==='use')return fieldUse()
 if(['letters','pick','bell'].includes(a)||a.startsWith('read'))return readPaper(a)
 const g=game,poor=()=>note(L('Saldo insuficiente. Podes pescar ou aceitar trabalhos.','Insufficient funds. Try fishing or local jobs.'))
 if(a==='phone'||a==='garage')return show(a)
 if(a==='route'){g.roam=g.tracking=false;save();waypoint=5;return show('play')}
 if(a==='depth'&&swimming())return setDiving(!submerged)
 if(a==='buy'&&!g.phone&&stores.includes(g.area)){
  if(g.coins<120)return poor()
  g.coins-=120;g.phone=true;return keep('phone')
 }
 if(/^ride[0-3]$/.test(a))return rideSelect(Number(a[4]))
 if(g.phone){
  if(a==='bank')return show('bank')
  if(a==='shoot')return takePhoto()
  if(a==='loan'&&!g.debt){g.coins+=300;g.debt=300;return keep('bank')}
  if((a==='pay'||a==='full')&&g.debt){
   const amount=a==='full'?g.debt:Math.min(50,g.coins,g.debt)
   if(!amount||g.coins<amount)return poor()
   g.coins-=amount;g.debt-=amount;return keep('bank')
  }
 }
 return sideAct(a)
}
