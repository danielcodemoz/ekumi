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
 b(0,.015,83,5.6,.04,38,0x807f76)
 for(let k=-1;k<2;k+=2){
  b(k*3,.044,83,.42,.09,38,lime)
  for(let i=0;i<19;i++)b(k*3,.099,66+i*2,.43,.04,1,ink)
 }
 for(let i=0;i<16;i++)b(0,.045,67+i*2.1,.13,.025,.97,lime)
 for(const z of [72,92])for(let j=-4;j<=4;j++)b(j*.55,.06,z,.3,.035,1.62,lime)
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
 for(let j=0;j<6;j++){
  const w=3-j*.18
  b(X,1+j*1.75,Z,w,1.76,w,j%2?coral:lime)
  b(X,1+j*1.75,Z+w/2,.44,.72,.09,ink)
 }
 b(X,10.64,Z,3.4,.37,3.4,lime);b(X,11.46,Z,1.8,1.54,1.8,ink)
 for(let s of [-1,1]){
  b(X,11.78,Z+s*.91,1.55,.63,.06,gold);b(X+s*.91,11.78,Z,.06,.63,1.55,gold)
  for(let i=-3;i<=3;i++){
   b(X+i*.5,11.15,Z+s*1.53,.065,.76,.07,coral);b(X+s*1.53,11.15,Z+i*.5,.07,.76,.065,coral)
  }
  b(X,11.53,Z+s*1.53,3.16,.08,.09,coral);b(X+s*1.53,11.53,Z,.09,.08,3.16,coral)
 }
 for(let j=0;j<4;j++)b(X,12.34+j*.2,Z,2.28-j*.5,.23,2.28-j*.5,coral)
 b(X,13.44,Z,.08,1.47,.08,ink)
 b(-38,-.43,82,45,.38,70,0x23898e)
 for(let i=0;i<95;i++)b(-16-rnd()*22,-.22,62+rnd()*44,.12,.06,.5+rnd()*2,0x89d7c9)
 for(let j=-6;j<=6;j++){
  const x=-23+j*.71,z=82+j*.47
  b(x,.2+j*.085,z,.9,1.6,3.4-Math.abs(j)*.32,j%3?0x963c23:0xb0542c,-.57)
  if(j%3)b(x,.95+j*.085,z,.09,1.34,.09,ink)
 }
 b(-25,1.46,80.5,2.7,1.5,2.15,0xd4864d,-.54,-.13);b(-25,2.46,80.5,.14,3.7,.14,ink,0,-.13)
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
   for(let t=0;t<5;t++)b(u+sin(t)*.54,1.72+rnd()*.67,z+cos(t)*.58,1.06,.95,1.09,pick([0x1e7953,0x6b9f44,0x3f8039]))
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
 for(let j=0;j<56;j++)b(rnd()*24-12,.06,68+rnd()*32,.36+rnd(),.016,.23,0x97aa9d)
 const stage=bayStage()
 refreshStreetSigns();flush()
 const lamp=group(scene,X,11.83,Z)
 b(0,0,1.02,.5,.51,.41,0xfff3ba);flush(lamp,mat,false)
 const rain=group()
 for(let j=0;j<390;j++)b(rnd()*31-15,rnd()*11,69+rnd()*32,.017,.36,.017,0xc4e0e6,0,.16)
 flush(rain,mat,false)
 beiraWeather={rain,lamp,...stage}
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

