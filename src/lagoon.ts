// Vilankulo. The trip, identification, photograph and handover survive a change of region.
function lagoonDefaults(){return {glass:0,photographer:0,guideRescue:false}}
function validLagoon(g){
 return [0,1,3,7,15].includes(g.glass)&&[0,1,2].includes(g.photographer)&&typeof g.guideRescue==='boolean'&&
 (!g.glass||g.reports>=14)&&(g.glass===15)===(g.reports===15)&&!!g.photographer===(g.glass>=7)&&
 (!g.guideRescue||g.glass>=3&&g.photographer!==1)
}
const lagoonStops=[[-5,80],[10,69.6],[1,80],[-6,91],[12,80],[0,98]]
const tideLine=[[-12,79],[-8,81],[4,78.1],[8,80],[12,84]]
function lagoonExtras(){return [[7,86],game.side===16&&game.tracking&&game.progress<5?tideLine[game.progress]:[-11,85]]}
function lagoonLabel(i){
 return ['Noémia',L('Bóia A','Buoy A'),L('Passeios','Boat trips'),L('Banca do peixe','Fish stall'),L('Pesca','Fishing'),L('Viagens','Departures'),'','',L('Posto do recife','Reef post'),game.side===16&&game.tracking&&game.progress<5?lagoonPrompt():'Zito'][i]
}
function glassMission(g){
 const i=g.glass===1?2:g.glass===3&&!g.guideRescue?1:0
 return [23,17,i,g.glass===0?L('Leva a segunda gravação à Noémia.','Take the second recording to Noémia.'):g.glass===1?L('Identifica a bóia no cais.','Identify the buoy at the pier.'):g.glass===3&&!g.guideRescue?L('Mergulha junto da bóia A ou pede ajuda à Noémia.','Dive by buoy A or ask Noémia for help.'):L('Volta à Noémia na praia.','Go back to Noémia on the beach.')]
}
function glassHint(i){
 return i===1?L('Nada até à marca. C para mergulhar, E junto à bóia para fotografar. Podes dirigir a câmara da Noémia a partir da praia.','Swim to the marker. C dives, E by the buoy lets you take a photo. You can also direct Noémia from the beach.'):i===2?L('Dois anéis juntos. O terceiro fica afastado. Compara os intervalos no cais.','Two close rings, then a gap to the third. Compare the intervals at the pier.'):L('A guia espera junto ao barco, à esquerda do cais.','The guide is by the boat, left of the pier.')
}
function glassSummary(){
 return (game.photographer===1?L('Fotografei a caixa debaixo da bóia.','I photographed the box under the buoy.'):L('Orientei a Noémia para fotografar a caixa.','I directed Noémia to photograph the box.'))+' '+L('Estava vazia. A etiqueta remete para o laboratório de conservação em Inhambane.','It was empty. The label points to the conservation lab in Inhambane.')
}
const lagoonJobs=()=>[
 [L('O álbum do recife','Reef album'),L('Identifica três habitats nas imagens do posto. A Noémia empresta-te a lente para rever o fundo do mar.','Identify three habitats at the post. Noémia will lend you a lens to revisit the seabed.')],
 [L('A praia depois da festa','The beach after the party'),L('Ajuda o Zito a recolher cinco resíduos, separar materiais e coser a bandeira da regata. Deixa as conchas na areia.','Help Zito collect five pieces of litter, sort materials and sew a regatta flag. Leave the shells on the sand.')]]
function lagoonPrompt(){
 const k=game.progress
 return game.side===15?L('Identificar habitat ','Identify habitat ')+(k+1)+'/3':k<5?L('Recolher ','Collect ')+(k+1)+'/5':k===5?L('Separar materiais','Sort materials'):L('Coser bandeira','Sew flag')
}
function lagoonReplay(){
 if(game.area!==17)return ''
 return (game.errands&16384?btn('sea-album',L('Lente do recife','Reef lens'),'full'):'')+(game.errands&32768?btn('sea-race',L('Regata da praia','Beach regatta'),'full'):'')
}
let tripTime=0,viewSite=0,coastalJob=0,lagoon=null
function lagoonEnter(i){
 const g=game
 if(i===4)return act('fish')
 if(i===3)return show('fishStand')
 if(i===8||i===9){
  coastalJob=i===8?15:16
  if(g.side!==coastalJob||!sideNear())return show('shoreJob')
  if(i===8){viewSite=g.progress;return show('scope')}
  if(g.progress>=5)return show('net')
  g.progress++;lastPath='';return keep('play',g.progress===5?L('5/5 · Volta ao Zito','5/5 · Back to Zito'):L('Recolhido · ','Collected · ')+g.progress+'/5')
 }
 if(i===1)return show('atBuoy')
 if(i===2&&g.glass===1)return show('rings')
 if(i===2)return show('pierTour')
 return show('guideSea')
}
const seaBtn=(id,title,primary=false)=>btn('sea-'+id,title,primary?'gold full':'full')
function lagoonPage(n){
 const g=game
 if(!g||g.area!==17)return ''
 const card=(name,body,actions='')=>panel(name,'<p>'+body+'</p>'+actions+row(closeCard()))
 const tour=seaBtn('tour',L('Fazer passeio','Take a boat trip'),true)
 const direct=seaBtn('direct',L('Orientar a Noémia','Direct Noémia'),true)
 const diary=btn('book',L('Diário','Journal'),'gold full')
 if(n==='voyage'||n==='race')return '<div class="bayShow"><b id="wakeText">'+(n==='race'?L('Regata da praia','Beach regatta'):'Vilankulo')+'</b>'+btn('sea-land',L('Terminar','Finish'))+'</div>'
 if(n==='fishStand')return card(L('Banca do peixe','Fish stall'),L('«Ao amanhecer estendemos as redes para ver onde cederam. Esta manhã faltava uma ponta. Viste alguma coisa presa às bóias?»','“At dawn we lay out the nets to look for tears. Today one corner was missing. Anything caught on the buoys?”'))
 if(n==='pierTour')return card('Vilankulo',L('O barco faz uma volta pelos bancos de areia e regressa ao cais.','The boat sails past the sandbanks and returns to the pier.'),tour)
 if(n==='glassEnd'||n==='guideSea'&&g.glass===15)return card('M23 ✓ · Vilankulo',glassSummary()+' '+L('«Leva a fotografia à Amélia. É ela quem guarda os papéis que chegam do mar.»','“Take the photo to Amélia. She looks after papers recovered at sea.”'),diary)
 if(n==='guideSea'){
  if(g.reports<14)return card('Noémia',L('«Há três bóias musicais no canal. O meu professor fez as três. Vens dar uma volta?»','“There are three musical buoys in the channel. My teacher made all three. Fancy a trip?”'),tour)
  if(!g.glass)return card('M23 · Noémia',L('«Volta atrás na fita da Sara. Ouves? Dois toques juntos, uma pausa e um último toque. O meu professor pintava nas bóias os intervalos da cantiga. Vamos procurá-las.»','“Rewind Sara’s tape. Hear it? Two quick notes, a pause and a last note. My teacher painted the rhythm on the buoys. Let’s find them.”'),tour)
  if(g.glass===1)return card('Noémia',glassHint(2),seaBtn('chart',L('Ver mapa marítimo','View sea chart'),true))
  if(g.glass===3)return card('Noémia',L('«A rede arrastou a bóia vinte metros. A tripulação marcou a posição. Posso baixar a câmara se me disseres quando fotografar.»','“The net pulled the buoy twenty metres. The crew marked it. I can lower the camera if you tell me when to shoot.”'),direct)
  return card('Noémia',L('«Aproxima a fotografia. Vês as letras por baixo do vidro? Conheço este carimbo.»','“Zoom in. See the letters under the glass? I know that stamp.”'),seaBtn('label',L('Ler a etiqueta','Read the label'),true))
 }
 if(n==='rings')return card(L('Mapa marítimo','Sea chart'),L('O intervalo entre os anéis repete o som. Dois toques juntos, uma pausa e outro toque. Qual é a bóia da gravação?','Ring spacing matches the sound. Two quick notes, a pause, one last note. Which buoy is on the tape?'),'<div class="ringMap">'+['●●　　●','●　●　●','●　　●●'].map((s,i)=>row(btn('sea-choose'+i,'ABC'[i]+'　'+s),btn('sea-hear'+i,'♫ '+L('Ouvir','Listen')))).join('')+'</div>')
 if(n==='trace')return card(L('Uma rede à deriva','Drifting net'),L('A bóia A desapareceu e voltou a emergir vinte metros à direita. A tripulação marcou o trajecto. Há uma caixa debaixo dela.','Buoy A vanished and resurfaced twenty metres to the right. The crew marked the track. There is a box below it.'),btn('sea-swim',L('Nadar até à marca','Swim to marker'),'full')+direct)
 if(n==='atBuoy')return card(lagoonLabel(1),g.reports<14?L('Há um reflexo entre os corais.','There is a glint between the corals.'):g.glass===3?glassHint(1):g.glass===15?glassSummary():glassMission(g)[3],g.glass!==3?'':(submerged&&!g.guideRescue?seaBtn('diveCam',L('Enquadrar a caixa','Frame the box'),true):!g.guideRescue?seaBtn('down',L('Mergulhar · C','Dive · C')):'')+direct)
 if(n==='scope'){
  const lens=viewSite===3,album=!!(g.errands&16384)
  const controls=lens?btn('sea-snap',L('Fotografar','Take photo'),'gold'):album?btn('sea-next',L('Seguinte','Next'),'gold'):btn('sea-quiz',L('Identificar','Identify'),'gold')
  return '<div class="viewfinder"></div><div class="bayShow seaShot"><b>'+(lens?L('Caixa de vidro','Glass box'):L('Recife ','Reef ')+(viewSite+1)+'/3')+'</b>'+controls+btn('play',L('Sair','Exit'))+'</div>'
 }
 if(n==='shoreJob'){
  const i=coastalJob-1,r=lagoonJobs()[i-14]
  return card(localCode(i)+' · '+localNames[i],r[1],g.errands&(1<<i)?lagoonReplay():g.side?btn('l-jobs',L('Trabalho actual','Current job'),'full'):btn('l-job'+i,L('Começar','Start'),'gold full'))
 }
 if(n==='reefQuiz')return card('S35 · Noémia',L('Que legenda descreve o que viste?','Which caption describes what you saw?'),[L('Areia com ondulações','Rippled sand'),L('Pradaria de ervas marinhas','Seagrass meadow'),L('Coral ramificado','Branching coral')].map((v,i)=>seaBtn('reef'+i,v)).join('')+seaBtn('again',L('Voltar a ver','Look again')))
 if(n==='net')return card('S36 · Zito',g.progress===5?L('Duas garrafas de plástico, duas latas e um pano limpo. O que juntamos no saco do metal?','Two plastic bottles, two cans and clean cloth. What goes in the metal bag?'):L('«Já separámos as latas e as garrafas. Que tal uma bandeira para a regata?»','“Cans and bottles sorted. How about a flag for the regatta?”'),g.progress===5?seaBtn('bottles',L('As garrafas','Bottles'))+seaBtn('cans',L('As latas','Cans')):seaBtn('sew',L('Coser o pano e iniciar a regata','Sew the flag and start the race'),true))
 if(n==='lens')return card('S35 ✓ · 125 MT',L('A Noémia ofereceu-te a lente. Na praia de Vilankulo, abre o diário para rever os três habitats.','Noémia gave you the lens. Open your journal in Vilankulo to see all three habitats again.'),diary)
 return ''
}
let directShot=false,storySail=false
function lagoonAct(a){
 const g=game
 if(g.area!==17)return
 const start=n=>{tripTime=0;show(n)}
 if(a==='tour'&&['guideSea','pierTour'].includes(mode)){
  if(riding)park()
  storySail=mode==='guideSea'&&g.reports===14&&!g.glass
  return start('voyage')
 }
 if(a==='land'&&(mode==='race'||mode==='voyage')){
  if(mode==='voyage'&&storySail){g.glass=1;return keep('rings')}
  return show('play')
 }
 if(a==='chart'&&mode==='guideSea'&&g.glass===1)return show('rings')
 if(mode==='rings'&&g.glass===1){
  if(/^hear[012]$/.test(a)){for(const t of [[0,.2,.94],[0,.47,.94],[0,.74,.94]][+a.slice(-1)])tone(587,.21,.1,t);return}
  if(a==='choose0'){g.glass=3;chime(true);return keep('trace')}
  return note(L('Procura os dois primeiros anéis juntos.','Look for the first two rings together.'))
 }
 if(g.glass===3){
  if(a==='swim'&&mode==='trace'){park();return followStory()}
  if(a==='down'&&mode==='atBuoy'&&swimming()){setDiving(true);return show('play')}
  if(a==='direct'&&['trace','guideSea','atBuoy'].includes(mode)||a==='diveCam'&&mode==='atBuoy'&&submerged&&!g.guideRescue&&dist(1)<2.3){
   directShot=a==='direct';viewSite=3;return show('scope')
  }
  if(a==='snap'&&mode==='scope'&&viewSite===3){
   g.photographer=directShot?2:1;g.glass=7;chime(true)
   if(swimming())setDiving(false)
   return keep('play',L('Fotografia guardada · Regressa à Noémia','Photo saved · Return to Noémia'))
  }
 }
 if(a==='label'&&mode==='guideSea'&&g.glass===7&&dist(0)<2.3){g.glass=15;g.reports=15;chime(true);return keep('glassEnd')}
 if(a==='race'&&g.errands&32768)return start('race')
 if(a==='album'&&g.errands&16384){viewSite=0;return show('scope')}
 if(a==='next'&&mode==='scope'&&viewSite<3&&g.errands&16384){viewSite=(viewSite+1)%3;return show('scope')}
 if(!sideNear())return
 function award(){
  g.errands|=1<<(g.side-1);g.coins+=fees[g.side-1];g.tracking=false;g.progress=g.side=0;waypoint=-1;chime(true);save()
 }
 if(g.side===15&&viewSite===g.progress){
  if(a==='quiz'&&mode==='scope')return show('reefQuiz')
  if(mode!=='reefQuiz')return
  if(a==='again')return show('scope')
  if(a!=='reef'+[2,1,0][viewSite])return note(L('Revê a imagem com a Noémia.','Look again with Noémia.'))
  if(viewSite===2){award();return show('lens')}
  viewSite=++g.progress;return keep('scope')
 }
 if(g.side===16&&mode==='net'){
  if(a==='cans'&&g.progress===5){g.progress=6;return keep('net')}
  if(a==='sew'&&g.progress===6){award();return start('race')}
  return note(L('Procura os dois recipientes de metal.','Find the two metal containers.'))
 }
}
