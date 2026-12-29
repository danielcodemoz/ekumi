// Beira • the four bits correspond to briefing, edit, tape comparison and power.
// The stop chosen for backup power and the interview survive separate save cycles.
const beiraStops=[[6,91],[3,71],[-10,76],[-8,91],[9,91],[0,98]]
const beiraModes=['lurdes','pressings','macuti','relayVan','relayDesk','','','','celia','choir']
function beiraLabel(i){
 if(i===8)return L('Casa da Célia','Célia’s house')
 if(i===9)return L('Coro','Choir')
 if(i===2&&game.reports>=13)return 'Sara · Macúti'
 return ['Lurdes',L('Arquivo da estação','Station archive'),L('Farol do Macúti','Macúti lighthouse'),L('Estúdio móvel','Mobile studio'),L('Mesa de reserva','Backup desk'),L('Viagens','Departures')][i]
}
function validBeira(g){
 return [0,1,3,7,15].includes(g.beira)&&[0,1,2,3].includes(g.disc)&&[0,1,2].includes(g.supply)&&[0,1,2].includes(g.session)&&
 (!g.beira||g.reports>=12)&&(!g.disc||g.beira>0)&&(g.beira<3||g.disc===3)&&
 (g.beira===15)===!!g.supply&&!!g.session===(g.reports>=13)
}
function beiraMission(g){
 const i=g.beira===1?1:g.beira===3?2:g.beira===7?4:0
 return [21,16,i,[g.beira?L('Volta à Lurdes e corta o directo.','Return to Lurdes and cut the live feed.'):L('Fala com a Lurdes na rádio.','Meet Lurdes at the radio station.'),L('Ordena os discos na estação.','Sort the discs at the station.'),L('Confere a fita no Macúti.','Check the tape at Macúti.'),'',L('Usa a mesa de reserva ou o estúdio móvel.','Use the backup desk or mobile studio.')][i]]
}
function beiraHint(i){
 return [game.beira?L('A ouvinte está à porta da cabine. Fala com a Lurdes.','The listener is at the door. Speak to Lurdes.'):L('Procura o toldo da rádio à direita da avenida.','Look for the radio awning on the right.'),
 L('Atravessa a ponte do Chiveve. No arquivo, segue os segundos da gravação.','Cross the Chiveve bridge. Follow the timestamps at the archive.'),
 L('Segue para o farol às riscas. A Teresa marcou duas pausas curtas e uma longa.','Head for the striped lighthouse. Teresa marked two short pauses, then a long one.'),'',
 L('A mesa fica ao lado da Lurdes. A carrinha laranja está do outro lado da avenida. Ambas mantêm o microfone fechado.','The desk is next to Lurdes. The orange van is across the avenue. Both keep the mic muted.')][i]
}
function beiraSummary(){
 return (game.supply===1?L('Liguei a mesa de reserva.','I switched on the backup desk.'):L('Usei o estúdio móvel.','I used the mobile studio.'))+' '+
 (game.session===1?L('Entrevistei a Lurdes.','I interviewed Lurdes.'):L('Ouvi a sessão comentada.','I listened to the commentary.'))+' '+
 L('Protegi a ouvinte. A emissão de ontem foi montada na Beira e traz as iniciais da Sara.','I protected the listener. Yesterday’s broadcast was edited in Beira and bears Sara’s initials.')
}
function beiraPage(n){
 const g=game,i=beiraModes.indexOf(n)
 if(n==='offAir'&&g.area===16&&g.beira===15)return panel(L('Fora do ar','Off air'),'<p>'+L('O sinal foi cortado. A ouvinte agradece. A Lurdes abre o livro de registos. Como queres reconstituir a sessão de ontem?','The signal is off. The listener thanks you. Lurdes opens the logbook. How will you reconstruct yesterday’s session?')+'</p>'+btn('br-interview',L('Entrevistar a Lurdes','Interview Lurdes'),'gold full')+btn('br-commentary',L('Ouvir a sessão comentada','Listen to the commentary'),'full')+row(closeCard()))
 if(n==='rainEnd'&&g.session)return panel('M21 ✓ · Beira','<blockquote>'+beiraSummary()+'</blockquote><p>'+(
 g.session===1?L('Lurdes tira a chave da cabine. «A Sara pediu-me a sala por dez minutos. Devolveu a chave molhada.»','Lurdes takes out the booth key. “Sara asked for ten minutes in the booth. The key came back wet.”'):L('Na pista isolada ouves a Sara respirar fundo. Depois, um fecho de mala e um mergulho.','On the isolated track you hear Sara take a breath. Then a suitcase zip and a splash.'))+'</p><p>'+L('M22 · Quem pôs a mala na água?','M22 · Who put the case in the water?')+'</p>'+row(closeCard(),btn('book',L('Diário','Journal'),'gold')))
 if(i<0||g.area!==16)return ''
 const action=(a,t,accent=true)=>btn('br-'+a,t,accent?'gold full':'full')
 const card=(body,buttons='')=>panel(beiraLabel(i),'<p>'+body+'</p>'+buttons+row(closeCard()))
 const active=g.reports===12
 if(!i){
  if(g.session)return beiraPage('rainEnd')
  if(!active)return card(L('Estamos a preparar a sessão pública. Podes ouvir o sinal no farol enquanto esperas pelo recado do Dondo.','We are setting up the public session. Try the signal at the lighthouse while you wait for word from Dondo.'))
  if(!g.beira)return card(L('A chuva bate na chapa. Na cassete, Rosa começa a cantar. Uma voz interrompe-a. «Por favor, não digam quem sou.» A luz vai abaixo. As bobinas rodam ao contrário. Três pancadas na porta.','Rain drums on the roof. On tape, Rosa starts singing. A voice interrupts. “Please don’t say who I am.” The power fails. The reels spin backwards. Three knocks at the door.')+'<br><br>'+(
   g.invite===1?L('Dário encosta-se à mesa. «A minha mãe cantava isso quando eu era miúdo.»','Dário leans on the desk. “My mother sang that when I was little.”'):L('Guardas a pergunta para o Dário. A Lurdes entrega-te a chave do arquivo da estação.','You save your question for Dário. Lurdes hands you the station archive key.')),action('start',L('Ir investigar os discos','Investigate the discs')))
  if(g.beira<15)return card(beiraHint(beiraMission(g)[2]))
  return card(L('A mulher à porta aponta para o microfone. «A voz que ouviste é minha. Corta o directo, por favor.»','The woman at the door points to the microphone. “That was my voice. Cut the live feed, please.”'),action('cut',L('Cortar o directo','Cut the live feed')))
 }
 if(i===1&&active&&g.beira===1){
  if(g.disc===3)return card(L('A versão integral inclui a voz e o nome da ouvinte. Que cópia vais levar ao farol?','The full mix contains the listener’s voice and name. Which copy will you take to the lighthouse?'),action('full',L('Mistura integral','Full mix'),false)+action('bed',L('Só o fundo sonoro','Background sound only')))
  const discs=[L('Chuva','Rain'),L('Pancadas','Knocks'),L('Cantiga','Song')]
  return card(L('Ordena pelo tempo de gravação.','Sort by recording time.')+' · '+g.disc+'/3',
   [0,1,2].filter(k=>[1,2,0][k]>=g.disc).map(k=>action('disc'+k,'◉ 0'+(k+1)+'　00:'+['12','19','04'][k]+'　'+discs[k],false)).join(''))
 }
 if(i===2){
  const compare=active&&g.beira===3
  return card(L('Macúti · O sinal atravessa a chuva. Duas notas curtas e uma longa.','Macúti · The signal cuts through the rain. Two short notes and a long one.')+
   (compare?L(' Qual é a pista de Lichinga com o mesmo ritmo?',' Which Lichinga track has the same rhythm?'):''),
   action('hear',L('Ouvir o sinal','Play signal'),false)+(compare?row(btn('br-a','A　━ • •'),btn('br-b','B　• • ━')):''))
 }
 if(i>=3&&active&&g.beira===7)return card(L('Alimenta apenas os auscultadores. O microfone continua desligado.','Route power to the headphones only. The microphone stays muted.'),action('power',i===3?L('Ligar a carrinha','Connect the van'):L('Ligar a mesa','Connect the desk')))
 return card(i===1?L('Na sala dos discos, cada gravação começa com o som da estação.','Every disc in this room starts with the sound of the station.'):L('A rádio guarda aqui uma segunda fonte de energia.','The station keeps a second power supply here.'),action('hear',L('Ouvir o indicativo','Play the call sign'),false))
}
function beiraAct(a){
 const g=game,i=beiraModes.indexOf(mode)
 if(g.area!==16)return
 if(mode==='offAir'&&g.reports===12&&g.beira===15&&dist(0)<2.3&&['interview','commentary'].includes(a)){
  g.session=a==='interview'?1:2;g.reports=13;chime(true);return keep('rainEnd')
 }
 if(i<0||dist(i)>=2.3)return
 if(a==='hear'){for(const j of [0,1,2])tone(j===2?554:370,j===2?.82:.14,.08,j*.31,1);return}
 if(g.reports!==12)return
 if(i===0&&!g.beira&&a==='start'){g.beira=1;return keep('play',beiraMission(g)[3])}
 if(i===1&&g.beira===1){
  if(g.disc<3&&a.startsWith('disc')){
   if(a!=='disc'+[2,0,1][g.disc])return note(L('Procura o tempo mais baixo.','Find the earliest timestamp.'))
   g.disc++;chime(true);return keep('pressings')
  }
  if(g.disc===3&&a==='full')return note(L('O nome e a voz identificariam a ouvinte.','Her name and voice would identify her.'))
  if(g.disc===3&&a==='bed'){g.beira=3;return keep('play',beiraMission(g)[3])}
 }
 if(i===2&&g.beira===3){
  if(a==='a')return note(L('A nota longa vem no fim.','The long note comes last.'))
  if(a==='b'){g.beira=7;chime(true);return keep('play',beiraMission(g)[3])}
 }
 if((i===3||i===4)&&g.beira===7&&a==='power'){g.supply=i===4?1:2;g.beira=15;return keep('play',beiraMission(g)[3])}
 if(!i&&g.beira===15&&a==='cut')return show('offAir')
}

// Original voxel study. A compressed walk links the railway, the coast and the Chiveve.
let beiraWeather=null
function beiraStreet(){
 const lime=0xfff1d8,blue=0x287182,ink=0x1b3944,coral=0xd53b26,steel=0x557780
 b(9,-.89,82,49,1.78,58,0xe6bc84)
 const base53=batch.length
 b(0,.015,83,5.6,.04,38,0x625a5a)
 const flat53=batch.splice(base53)
 for(let k=-1;k<2;k+=2){
  b(k*3,.044,83,.42,.09,38,lime)
  for(let i=0;i<19;i++)b(k*3,.099,66+i*2,.43,.04,1,ink)
 }
 const roadStart53=batch.length
 for(let i=0;i<16;i++)b(0,.045,67+i*2.1,.13,.025,.97,lime)
 for(const z of [72,92])for(let j=-4;j<=4;j++)b(j*.55,.06,z,.3,.035,1.62,lime)
 flat53.push(...batch.splice(roadStart53))
 // Offices: pilotis, eight storeys and a varied screen of pivoting fins.
 for(let j=-5;j<=5;j++)b(8+2.1*j,2,57,.45,4,.63,lime)
 b(8,9,57,22,11.4,4,blue)
 for(let j=0;j<8;j++){
  b(8,3.44+j*1.4,57,22.53,.21,5,lime)
  for(let i=0;i<32;i++)b(-2.78+i*.69,4.12+j*1.4,59.26,.14,1.24,.77,i%7?lime:0xeec682,.65*sin(i*.6+j))
 }
 b(8,14.73,57,22.82,.31,5.19,lime);b(14,8.4,59.37,2.28,13.7,1.3,0xd48445)
 // Seven transverse parabolic ribs under one continuous vaulted canopy.
 for(let j=0;j<28;j++){
  const u=(j-13.5)/14,x=3+u*9,y=7.55-u*u*7.4,r=Math.atan(-14.8*u/9)
  b(x,y,63,.72/cos(r),.27,7.2,0xd3d3bf,0,r)
  for(let k=0;k<7;k++)b(x,y-.14,59.6+1.18*k,.74/cos(r),.36,.22,lime,0,r)
  b(x,y/2,63.47,.68,y,.28,j%2?ink:blue)
  b(x,y/2,63.71,.071,y,.12,lime)
 }
 b(3,2.86,65,16.9,.24,4.5,lime);b(3,3.3,66.81,6,.93,.2,ink)
 nameBoard(3,3.34,66.94,'B E I R A','B E I R A',5.25,'#183b45')
 for(let j=-2;j<=2;j++)b(3+j*2.95,1.4,66,.18,2.8,.19,lime)
 for(let j=0;j<10;j++){
  const x=13+j*2
  b(x,1.78,64,2,3.6,4,j%2?blue:steel)
  for(let k=-3;k<=3;k++)b(x+k*.29,4-.05*k*k,64,.37,.22,5,lime,0,-k*.29)
 }
 // Macúti: keeper's house, striped tower, lantern and rusted ship beyond the beach.
 const X=-13,Z=75
 b(-14,1.3,72,6,2.6,4,lime);b(-14,2.7,72,6.6,.31,4.6,coral);wall(-14,72,6,4)
 for(let k=0;k<2;k++)b(-10.98,1.36,71.12+k*1.73,.09,1.24,1.12,blue)
 wall(X,Z,2.98,2.94,11)
 const trees50=[]
 const seaStart53=batch.length
 b(-38,-.43,82,45,.38,70,0x23898e)
 for(let i=0;i<95;i++)b(-16-rnd()*22,-.22,62+rnd()*44,.12,.06,.5+rnd()*2,0x89d7c9)
 for(let j=-6;j<=6;j++){
  const x=-23+j*.71,z=82+j*.47
  b(x,.2+j*.085,z,.9,1.6,3.4-Math.abs(j)*.32,j%3?0x963c23:0xb0542c,-.57)
  if(j%3)b(x,.95+j*.085,z,.09,1.34,.09,ink)
 }
 b(-25,1.46,80.5,2.7,1.5,2.15,0xd4864d,-.54,-.13);b(-25,2.46,80.5,.14,3.7,.14,ink,0,-.13)
 flat53.push(...batch.splice(seaStart53))
 // Boardwalk, mangrove roots and water on either side of the bridge.
 for(const s of [-1,1]){
  const w=s===1?7.65:13,x=s*(2.5+w/2)
  wall(x,83,w,3.25,3.1);b(x,.071,83,w,.08,3.27,0x207a79)
  for(let j=0;j<23;j++){
   const u=x+(rnd()-.5)*(w-.9),z=82+rnd()*2
   b(u,.13,z,.78,.04,.092,0x8bc5a8)
   if(j%4)continue
   for(const k of [-1,1])b(u+.22*k,.58,z,.1,1,.14,wood,0,k*.51)
   b(u,1.21,z,.18,1.23,.16,wood)
   for(let t=0;t<5;t++)trees50.push([u+sin(t)*.54,1.72+rnd()*.67,z+cos(t)*.58,pick([0x1e7953,0x6b9f44,0x3f8039])])
  }
  for(let j=-2;j<=2;j++)b(s*2.6,.59,83+j*.77,.12,1.12,.13,lime)
  b(s*2.6,1.1,83,.18,.16,3.5,teal)
 }
 for(let j=0;j<14;j++)b(0,.104,81.44+j*.24,5.3,.11,.23,wood)
 // Radio studio and mobile relay.
 wall(8.6,87,8,4,4.6)
 for(let j=0;j<3;j++){
  b(4.57,1.81,85.67+j*1.33,.12,2.28,1.17,lime)
  b(4.47,1.81,85.67+j*1.33,.12,2.01,.98,ink)
 }
 b(8.6,2.2,87,8,4.4,4,0x0a7b78);b(8.6,4.48,87,8.53,.22,4.49,lime)
 for(let j=0;j<5;j++){b(5.7+1.45*j,1.77,89.03,1.35,2.29,.13,lime);b(5.7+1.45*j,1.77,89.12,1.1,2.04,.09,ink)}
 for(let i=0;i<16;i++)b(4.85+i*.5,3.2,90,.5,.19,2.43,i%2?lime:0xf19431,0,0,.16)
 nameBoard(8.6,3.94,89.03,'RÁDIO • CHIVEVE','CHIVEVE • RADIO',4.65,'#144750')
 for(let j=0;j<9;j++){
  b(11,4.8+j*.67,87,.18,.68,.18,j%2?coral:lime)
  if(j%2)b(11,4.8+j*.67,87,2.3-j*.22,.1,.1,lime)
 }
 wall(-8,89.5,4.6,2.2,2.7)
 b(-8,1.16,89.5,4.6,1.42,2.2,0xf97128);b(-8,2.11,89.5,4.54,1.04,2.13,lime)
 for(let j=-1;j<=1;j++)b(-8+j*1.43,2.07,90.59,1.25,.72,.08,ink)
 for(const j of [-1,1]){
  for(const side of [-1,1]){
   const z=89.5+side*.96
   b(-8+1.37*j,.52,z,.91,.92,.58,ink);b(-8+1.37*j,.52,z+side*.3,.5,.5,.09,steel)
   b(-8+j*2.33,1.28,89.5+side*.77,.08,.32,.37,j===1?gold:coral)
  }
  b(-8+j*2.29,2.07,89.5,.08,.78,1.87,ink)
  b(-8+j*2.34,.88,89.5,.12,.25,2.28,steel)
  b(-8,1.54,89.5+j*1.12,4.59,.13,.09,lime)
 }
 nameBoard(-8,1.22,90.65,'FM','FM',1.1,'#144750')
 b(-8,3.3,89.5,.14,1.4,.14,ink);b(-8,3.64,89.5,1.84,.21,1.2,lime,0,-.48)
 for(const [x,z] of [beiraStops[1],beiraStops[4]]){
  wall(x,z,1.82,.82,1.42);b(x,.56,z,1.82,1.1,.82,wood);b(x,1.16,z,1.93,.15,.91,ink)
  for(let j=-1;j<=1;j++){b(x+j*.56,1.38,z,.44,.36,.45,steel);b(x+j*.56,1.41,z+.24,.25,.13,.04,gold)}
 }
 for(const [x,z] of [[-6,72],[13,74],[-13,87],[-12,96],[11,99],[-6,100]])palm(x,z,4.5+rnd()*2)
 const marks53=batch.length
 for(let j=0;j<56;j++)b(rnd()*24-12,.06,68+rnd()*32,.36+rnd(),.016,.23,0x97aa9d)
 flat53.push(...batch.splice(marks53))
 const stage=bayStage()
 shore50(trees50)
 refreshStreetSigns();flush()
 const lamp=group(scene,X,11.83,Z)
 b(0,0,1.02,.5,.51,.41,0xfff3ba);flush(lamp,mat,false)
 const rain=group();rain.visible=false
 for(let j=0;j<390;j++)b(rnd()*31-15,rnd()*11,69+rnd()*32,.017,.36,.017,0xc4e0e6,0,.16)
 flush(rain,mat,false)
 batch.push(...flat53)
 const legacy=flush(scene,mat,false),street=pavement53(),hull=wreck53()
 beiraWeather={rain,lamp,legacy,street,hull,...stage}
 resident(6,91,2,3,1,1,'visitor',-.6)
 if(game.invite===1)resident(7.52,89.87,3,1,3,0,'visitor',-.6)
 resident(-9,75,3,2,3,0,'visitor',.41)
 wanderer(-4.5,95.7,1.7,3);wanderer(5.4,76,1.6,7)
}
function beiraFrame(){
 if(!beiraWeather)return
 const {rain,lamp}=beiraWeather
 lamp.rotation.y=game.seconds*1.75
 beiraWeather.ramp.visible=!!(game.errands&4096)
 rain.visible=game.reports===12&&game.beira!==15
 rain.position.y=-((game.seconds*9)%3)
 rain.position.x=-rain.position.y*.16
}

// Marés do Macúti · shared switches follow the existing region lifecycle.
// Keep collision, weather and all random draws identical across tiers.
const bay53={value:0}
function tideLight53(active){
 bay53.value=active?1:0
 if(!beiraWeather)return
 const {legacy,street,hull}=beiraWeather
 legacy.visible=!active;street.visible=hull.visible=active
 if(!active)return
 const rain=storm38.value,night=eveningLight.value,day=sunriseLight.value
 const dusk=(1-day)*(1-night)
 sun.intensity=(2.79-.27*day-2.24*night)*(1-.52*rain)
 rim.intensity=.83+.41*dusk-.44*night-.23*rain
 skylight.intensity=1.46+.27*day-.48*night+.24*rain
 scene.fog.density=.017+.003*day+.010*rain
 scene.fog.color.setHex(dryTint).lerp(haze53,.46*rain*(1-.68*night))
 shadeMat.opacity=.43*(1-.62*night)*(1-.6*rain)
 // A single contact silhouette in the street shader, independent of wheels
 // and door motion. Choose the closest active minibus to the current view.
 let best=900,chosen=null
 for(const v of traffic){
  if(!v.bus40||!v.model.visible)continue
  const d=(camera.position.x-v.x)**2+(camera.position.z-v.z)**2
  if(d<best){chosen=v;best=d}
 }
 if(chosen){
  const v=chosen
  street.userData.coach.value.set(v.x,v.z,cos(v.yaw),sin(v.yaw))
 }else street.userData.coach.value.set(0,-300,1,0)
}
const haze53=new T.Color(0x8797b1)

// Paint the fixed markings at load, including worn paths through the stripes.
// No canvas work is done on movement or changes in the weather.
function pavement53(capital=false){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=2048
 const c=canvas.getContext('2d')
 let state=854
 const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 c.scale(512/5.6,2048/38);c.translate(2.8,-64)
 function rect(x,z,w,d,col){c.fillStyle=col;c.fillRect(x-w*.5,z-d*.5,w,d)}
 function circle(x,z,r,col){c.beginPath();c.arc(x,z,r,0,pi*2);c.fillStyle=col;c.fill()}
 rect(0,83,5.6,38,'#51515b')
 for(let i=0;i<450;i++){
  const x=rand()*5.6-2.8,z=64+rand()*38
  rect(x,z,rand()*1.03,rand()*1.2,rand()>.5?'#b49c8009':'#2520320d')
 }
 for(let j=0;j<64;j++){
  let x=rand()*5.6-2.8,z=64+rand()*38
  const a=rand()*pi*2
  c.beginPath();c.moveTo(x,z)
  for(let k=0;k<9;k++){
   x+=.099*cos(a)+.155*(rand()-.5);z+=.099*sin(a)+.155*(rand()-.5)
   c.lineTo(x,z)
  }
  c.lineWidth=.024;c.strokeStyle='#201f2a45';c.stroke()
  c.lineWidth=.009;c.strokeStyle='#aca18b63';c.stroke()
 }
 if(capital){
  for(let j=0;j<37;j++){
   const z=64+j
   if(j%2&&Math.abs(z-69)>1.83&&Math.abs(z-86.2)>1.83)rect(0,z,.094,.96,'#eedec2')
  }
  for(const z of [71.8,83.62,95.2])for(let j=-3;j<=3;j++)rect(j*.72,z,.392,1.12,'#efe8d4')
 }else{
 for(let j=0;j<16;j++){
  const z=67+j*2.1
  if(Math.abs(z-72)>1.38&&Math.abs(z-92)>1.38)rect(0,z,.108,.951,'#d6cbbb')
 }
 for(const z of [72,92])for(let j=-4;j<=4;j++)rect(j*.55,z,.318,1.56,'#eddfc5')
 }
 for(const side of [-1,1]){
  rect(side*2.62,83,.054,38,'#d8b372')
  for(let i=0;i<5;i++)rect(side*(2.8-.027*i),83,.067,38,'#17152a37')
  for(let k=0;k<7;k++){
   const z=67.7+5.32*k
   rect(side*2.585,z,.34,.554,'#242430')
   rect(side*2.585,z,.295,.502,'#5a5050')
   for(let j=-4;j<=4;j++)rect(side*2.585,z+j*.052,.245,.03,'#171822')
  }
  for(const wheel of [-1,1])for(let i=0;i<118;i++){
   rect(side*1.24+wheel*.65+.19*(rand()-.5),64+rand()*38,.054+rand()*.147,rand()*4,'#2721300a')
  }
 }
 for(const z of [69.1,78.9,89.8,96.1]){
  const x=z<89?-1.04:1.37
  circle(x,z,.327,'#222433');circle(x,z,.304,'#8d7f74')
  circle(x,z,.288,'#332e37');circle(x,z,.262,'#514a4a')
  for(let k=-4;k<=4;k++)rect(x,z+k*.049,.4-.012*k*k,.018,'#292631')
 }
 for(let j=0;j<15600;j++){
  const x=rand()*5.6-2.8,z=64+rand()*38
  rect(x,z,.009+rand()*.029,.015+rand()*.034,rand()>.39?'#1b24333d':'#ffebba28')
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=2
 const material=new T.MeshLambertMaterial({map})
 const coach={value:new T.Vector4(0,-300,1,0)}
 material.onBeforeCompile=s=>{
  shadowFilter55(s)
  Object.assign(s.uniforms,{noise53:coastalTile,dark53:eveningLight,bright53:sunriseLight,rain53:storm38,wet53:wet38,clock53:wind38,coach53:coach})
  s.fragmentShader='uniform sampler2D noise53; uniform float dark53,bright53,rain53,wet53,clock53; uniform vec4 coach53;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 p53=vec2((vMapUv.x-.5)*5.6,102.-38.*vMapUv.y);
   vec3 stone=texture2D(noise53,p53*vec2(.67,.97)).rgb-.5;
   vec3 wear=texture2D(noise53,p53*vec2(.158,.122)).rgb-.5;
   float stripe=smoothstep(.27,.54,diffuseColor.r);
   float grit=dot(stone,vec3(.64,.52,.47))+wear.r*.5;
   diffuseColor.rgb*=max(.22,1.+grit*.83);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.093,.088,.104),stripe*smoothstep(.245,.56,grit));
   vec2 rel=p53-coach53.xy;
   vec2 local=vec2(dot(rel,vec2(coach53.z,-coach53.w)),dot(rel,coach53.wz));
   vec2 gap=max(abs(local)-vec2(.72,1.53),vec2(0.));
   float under=1.-smoothstep(.0,.67,length(gap));
   vec2 dir=vec2(.8-1.61*bright53,1.6);
   vec2 offset53=abs(local-vec2(dot(dir,vec2(coach53.z,-coach53.w)),dot(dir,coach53.wz))*.5);
   float bodyShadow=(1.-smoothstep(.87,1.2,offset53.x))*(1.-smoothstep(2.26,2.68,offset53.y));
   float shadow53=(1.-.67*under)*(1.-.43*bodyShadow*(1.-rain53)*(1.-dark53));
   if(wet53>.005){
    float tyre=1.-smoothstep(.0,.18,abs(abs(abs(p53.x)-1.24)-.65));
    float pool=smoothstep(-.095,.127,wear.r+.17*wear.b+.15*stone.b-.075*tyre+.053)*wet53;
    float ripple=texture2D(noise53,p53*vec2(.62,2.71)+vec2(0.,rain53*clock53*.29)).r-.5;
    vec3 eye=normalize(vec3(p53.x-cameraPosition.x,.035-cameraPosition.y,p53.y-cameraPosition.z));
    vec2 sight=eye.xz/max(.001,length(eye.xz));
    float grazing=1.-abs(eye.y);
    float amber=(1.-bright53)*(1.-dark53);
    float gleam=smoothstep(.921,1.,dot(sight,vec2(mix(-.464,.464,bright53),-.886))+.06*ripple);
    vec3 tint=mix(vec3(.38,.168,.113),vec3(.19,.36,.49),bright53);
    tint=mix(tint,vec3(.057,.088,.183),dark53);
    float fresnel=grazing*grazing;
    diffuseColor.rgb*=1.-wet53*.36-pool*.32;
    vec3 reflected=tint*(.28+.59*fresnel+.55*ripple);
    reflected+=vec3(1.,.46,.13)*gleam*amber*(.56+1.48*ripple);
    reflected+=vec3(.85,.69,.58)*smoothstep(.26,.47,stone.g+.21*ripple)*fresnel*.15;
    totalEmissiveRadiance+=max(reflected,vec3(0.))*pool;
   }
  `).replace('#include <opaque_fragment>',`
    outgoingLight*=shadow53;
    #include <opaque_fragment>`)
 }
 const road=new T.Mesh(new T.PlaneGeometry(5.6,38),material)
 road.rotation.x=-pi/2;road.position.set(0,capital?.038:.035,83)
 road.renderOrder=-.5;road.userData.coach=coach;road.receiveShadow=true;road.visible=false;road.name='Calçada e asfalto'
 scene.add(road)
 return road
}

// A beached hull in a single local frame. The water shader uses the same
// heading and centre for the line of foam and the broken reflection.
function wreck53(){
 const {profile,block,oval,finish}=surface50()
 const rust=0xa04123,deep=0x46232b,iron=0x373c46,salt=0xf0c188,deck=0x69372c
 profile(0,0,0,[[-1.62,0,0],[-1.54,3.68,.79,0,deep],[-.22,4.73,1.24,0,0x613031],[.024,4.93,1.32,0,rust],[.93,5.51,1.49,0,0xc05c32],[.986,5.53,1.502,0,salt],[1.059,5.57,1.51,0,deep],[1.064,5.43,1.4,0,deck],[.87,5.26,1.33,0,deck],[.87,0,0,0,deck]],rust,40,.654)
 for(const sign of [-1,1]){
  for(let j=-7;j<=7;j++){
   const x=j*.63,z=sign*1.501*Math.pow(1-Math.pow(Math.abs(x)/5.52,3.06),.327)
   if(j<4||sign<0){
    block(x,1.302,z,.041,.549,.043,iron,.003,sin(j*4)*.094)
    if(j<7)block(x+.315,1.527,z-sign*.028*j/5,.638,.042,.046,iron,0,0,sign*j*j*j*.0016)
   }
   if(Math.abs(j)<7){
    block(x,.481,z*.925,.092,.96,.148,j%3?0x823726:0xbf5930,0,.056*sin(j*22))
    if(j%2){
     oval(x+.23,.64,z*.956,.149,.148,.073,0x713023,0,12)
     oval(x+.23,.64,z*.956+.045*sign,.113,.116,.062,iron,0,12)
    }
   }
  }
 }
 // Wheelhouse, sun visor, vents and a corroded funnel.
 block(-2.36,1.39,0,2.79,1.07,2.042,0xb96539,.086)
 block(-2.46,2.361,0,2.35,1.034,1.894,0xd5a16b,.103)
 for(const s of [-1,1]){
  for(let i=-1;i<=1;i++){
   block(-2.46+i*.694,2.411,s*.956,.578,.529,.076,0x814132)
   block(-2.46+i*.694,2.411,s*.998,.49,.45,.024,0x213447)
   block(-2.46+i*.694,2.528,s*1.015,.48,.119,.017,0x416065)
  }
  for(let k of [-1,1])block(-2.46+s*1.181,2.409,.412*k,.046,.475,.736,0x263947)
  block(-1.706,1.446,1.018*s,.596,.911,.104,deep)
  block(-1.706,1.446,1.075*s,.486,.839,.042,0x80513c)
 }
 block(-2.46,2.934,0,2.785,.18,2.264,rust,.039)
 block(-2.46,2.842,0,2.75,.067,2.261,salt)
 profile(-3.986,0,0,[[.89,.33],[2.36,.305],[2.4,.313, .313,0,0xf7b258],[2.68,.313,.313,0,0xf7b258],[2.7,.346,.346,0,iron],[2.93,.342,.342,0,iron],[2.94,0,0,0,deep]],rust,14)
 for(let i=0;i<3;i++){
  block(.11+i*1.073,1.005,.05,.981,.207,1.622,iron,.04)
  for(let j=-2;j<=2;j++)block(.11+i*1.073,1.116,.05+.288*j,.916,.035,.239,deck)
 }
 for(const [x,height,lean] of [[-2.35,4.18,.059],[3.33,3.46,-.155]]){
  block(x,(height+.94)/2,0,.082,height-.91,.078,iron,.01,lean)
  block(x-.83*lean,height-.453,0,1.46,.061,.084,iron,.004,lean)
 }
 for(const [x,y,u,v] of [[-2.45,4.18,3.54,3.45],[-2.45,4.18,-4.94,1.09],[3.54,3.45,5.34,1.08]]){
  for(let j=0;j<6;j++){
   const f=j/6,g=(j+1)/6
   const z=y+(v-y)*f-.34*sin(f*pi),next=y+(v-y)*g-.34*sin(g*pi)
   block(x+(u-x)*(f+g)/2,(z+next)/2,0,Math.hypot((u-x)/6,next-z),.023,.024,deep,0,Math.atan2(next-z,(u-x)/6))
  }
 }
 const hull=new T.Mesh(finish(),new T.MeshLambertMaterial({vertexColors:true}))
 hull.rotation.set(.091,-.585,.083,'YXZ');hull.position.set(-23,-.19,82)
 hull.name='Casco do Macúti';hull.visible=false;hull.receiveShadow=hull.castShadow=true
 scene.add(hull)
 return hull
}
