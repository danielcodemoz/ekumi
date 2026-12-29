// Shared street life. Dynamic geometry is discarded when the northern stage changes.
const streetSigns=[],streamers=[],fans=[]
let speaker=null
function setDistrictLight(){
 const a=mode==='create'?0:game.area,morning=a===14?!game.dusk:[6,9,10,17].includes(a)
 const [x,z]=centre(a)
 const forced=mode!=='create'&&look43>0
 const timed=mode==='concert'||forced||mode!=='create'&&game.dayMinute>=0
 const hour=mode==='concert'?21:forced?(look43===1?18.6:21.5):game.dayMinute/60
 const night=timed?1-T.MathUtils.smoothstep(cos((hour-12)*pi/12),-.39,.04):0
 const day=timed?T.MathUtils.smoothstep(cos((hour-11)*pi/12),-.14,.43):Number(morning)
 sky.material.uniforms.dawn.value=day
 sky.material.uniforms.night.value=night
 sun.intensity=2.48-night*1.91
 rim.intensity=.84-.44*night
 sun.position.set(x+(morning?20:-19),morning?32:a===14?20:26,z-39)
 sun.color.setHex(morning?0xffe5b9:0xffcf83)
 skylight.color.setHex(morning?0xfff8ed:0xffeee8);skylight.groundColor.setHex(morning?0xf3d9c0:0xffbcba)
 skylight.intensity=morning?1.86:1.61
 rim.color.setHex(morning?0xffdea7:0xffb859)
 scene.fog.color.setHex(morning?0xffe6c8:0xffbc91)
 scene.fog.density=morning?.019:.0145
 if(timed){
  const tint=(dark,bright)=>new T.Color(dark).lerp(new T.Color(bright),day)
  sun.position.set(x-19+day*39,23+day*11,z-39)
  sun.color.copy(tint(0xffbf72,0xffebc7)).lerp(new T.Color(0xa1c4ff),night)
  skylight.color.copy(tint(0xffddd0,0xdcecff)).lerp(new T.Color(0xb8ccff),night)
  skylight.groundColor.copy(tint(0xedaaa2,0xd2bb9c)).lerp(new T.Color(0x736a9e),night)
  skylight.intensity=1.58+.19*day-.56*night
  rim.color.copy(tint(0xffb859,0xffdea7)).lerp(new T.Color(0x8299ff),night)
  scene.fog.color.copy(tint(0xffb590,0xc5deeb)).lerp(new T.Color(0x394262),night)
  scene.fog.density=.0145+.0045*day
 }
 if(a>=18)scene.fog.density=.024
 dryTint=scene.fog.color.getHex();dryMist=scene.fog.density
 // Colour and intensity do not change the light-space depth of static geometry.
 const at=sun.position
 if(sun.userData.area65!==a||sun.userData.x65!==at.x||sun.userData.y65!==at.y||sun.userData.z65!==at.z){
  renderer.shadowMap.needsUpdate=true
  Object.assign(sun.userData,{area65:a,x65:at.x,y65:at.y,z65:at.z})
 }
}
function wanderer(x,z,radius,i){
 const p=resident(x,z,i%5,(i+1)%4,i%4,i%2,'visitor',0)
 p.route={radius,rate:.5+i%4*.076};p.pace=i*.5
 return p
}
function streetTalk(){
 const p=neighbours()
 if(!p||mode!=='conduct')return
 speaker=p;show('streetChat')
}
function chatter(){
 const g=game,score=trustScore(),p=speaker
 if(p?.corner40&&score>=35)return chat40(p)
 if(p?.day&&score>=35)return neighbourCard(p)
 const text=score<35?L('Ainda há gente magoada aqui. Se queres ajudar, precisamos de madeira para os bancos da praça.','People are still hurt. If you want to help, we need timber for the benches in the square.'):
  p?.local==='bento'?(g.invite?L('Há anos que não ouço aquele indicativo. Se chegares à Beira, grava-o para mim.','I haven’t heard that call sign in years. Record it for me if you reach Beira.'):L('Sete bancos para os passageiros. Mas ninguém comprava bilhete para o oitavo.','Seven benches for passengers. But no one ever bought a ticket for the eighth.')):
  g.area===23?L('O chapa da faixa azul vai da baixa à estação. A Íris já estava lá às cinco.','The blue-striped minibus runs from downtown to the station. Íris was already there at five.'):
 g.area===22?L('A Lina ainda guarda o desenho do primeiro banco que fez na oficina.','Lina still has the sketch of the first bench she made at the workshop.'):
 g.area===21?L('A Joana desenha as nuvens no livro da cozinha. Foi assim que datou uma fotografia.','Joana draws clouds in her kitchen ledger. That is how she dated a photograph.'):
 g.area===20?L('Na biblioteca há nove desenhos à vista. Volta ao muro depois de um aguaceiro e conta outra vez.','The library has nine pictures. Count them again after a shower.'):
 g.area===19?L('O Félix encontrou seis assinaturas no livro da associação. Os músicos tiveram de pedir os instrumentos emprestados.','Félix found six signatures in the association book. The musicians had to borrow their instruments.'):
 g.area===18?L('Lê os nomes dos três barcos, do primeiro ao último. É o refrão que a professora procura.','Read the names of the boats from first to last. That is the chorus the teacher is looking for.'):
 g.area===17?L('O Zito prometeu uma regata. Só falta acabar a bandeira.','Zito promised us a regatta. All we need is the flag.'):
 g.area===16?L('Quando o som da rádio falha, a Lurdes encosta o ouvido à chapa. Diz que até a chuva tem um indicativo.','When the radio cuts out, Lurdes listens to the roof. She says even the rain has a call sign.'):
  g.area===15?(g.errands&2048?L('Já viste a tua camisola no diário? Leva-a para o próximo jogo!','Seen your jersey in the journal? Wear it to the next match!'):L('O guarda-redes não pára quieto. Espera que ele se afaste e escolhe o canto.','The keeper never stands still. Wait for him to move, then pick your corner.')):
  p?.local==='paula'?(g.record?L('Ainda ouço o barulho da ficha pequena no fundo da lata. Espero que o Dário encontre a resposta.','I can still hear the little token rattling in the tin. I hope Dário finds his answer.'):L('Para guardar comida até amanhã, deixa a ficha comigo. No dia em que vieres comer, faço um furo.','Leave your token with me to keep a meal for tomorrow. I punch it on the day you eat.')):
  p?.local==='lidia'?(g.errands&512?L('Vira a página do caderno no diário. Vês como muda a encosta?','Turn a page in your sketchbook. See how the ridge changes?'):L('Olha para a sombra da pedra. Se a copiares bem, empresto-te o meu caderno. Vê o mural da praça.','Look at the shadow on the rock. Sketch it for me and I’ll lend you my notebook. Check the mural.')):
  score>=70?who()+L('! O pessoal da praça falou bem de ti. Há sempre lugar à nossa mesa.','! The people in the square speak highly of you. There’s always a seat at our table.'):
  g.area===14?(g.errands&256?L('As laranjas já chegaram à escola. Ainda bem que viste o desenho na caixa.','The oranges reached the school. Good thing you noticed the mark on the crate.'):L('Vês o toldo às riscas? A senhora da cooperativa anda à procura de uma caixa com uma tigela azul.','See that striped awning? The co-op is looking for a crate marked with a blue bowl.')):
  g.area===2?L('Se a Bina estiver ocupada, procura a Lia à esquerda da torre. Ela desenha os nossos mapas.','If Bina is busy, try Lia to the left of the tower. She draws our maps.'):
  g.area===0?L('A Lina tem uma maquete na oficina. Foi com ela que aprendi a levantar a minha primeira casa.','Lina has a model in the workshop. That’s how I learnt to build my first house.'):
  g.area===5?L('A Yara guarda uma fotografia da chapa. Podes pedir-lha ou ir até à bóia.','Yara has a photo of the plate. Ask her or go to the buoy.'):
  found(g.area)?L('Já reparaste nas letras dos selos? Lê-as pela ordem no diário.','Have you noticed the letters on the stamps? Read them in journal order.'):L('Passou aqui alguém com um envelope. Procura o selo vermelho perto da rua principal.','Someone came by with an envelope. Look for a red seal near the main road.')
 return panel(p?.local==='paula'?'Paula':p?.local==='lidia'?'Lídia':region(),'<blockquote>'+text+'</blockquote>'+row(closeCard(),btn('l-jobs',L('Trabalhos locais','Local jobs'))),'dialog')
}
function streetFrame(t,dt){
 if(freight)freight.position.x=((game.seconds*4.8+28)%104)-52
 sky.material.uniforms.breeze.value=t
 for(let j=0;j<streamers.length;j++)streamers[j].rotation.x=.12+(.14+.27*gust38.value)*sin(t*1.64+j)+.08*sin(t*3.3)
 for(const fan of fans)fan.rotation.y=t*2.25
}
function refreshStreetSigns(){for(const cb of streetSigns)cb()}
function nameBoard(x,y,z,pt,eng,w,bg){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=96
 const c=canvas.getContext('2d'),map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const face=new T.Mesh(new T.PlaneGeometry(w,w*96/512),new T.MeshBasicMaterial({map}))
 face.position.set(x,y,z);scene.add(face)
 streetSigns.push(()=>{c.fillStyle=bg;c.fillRect(0,0,512,96);c.fillStyle='#fff4cd';c.font='900 64px Segoe UI, sans-serif';c.textAlign='center';c.fillText(L(pt,eng),256,70,474);map.needsUpdate=true})
}
function roomShell(x,accent,school){
 const lime=school?0xffd38c:0xffefd1,base=school?0xa45034:0x158479
 // Painted masonry, a wide opening and two louvred windows.
 b(x,.002,76,11,.044,12,0xbe824e)
 for(let i=0;i<23;i++)b(x,.025,70.42+i*.5,10.78,.014,.475,i%3?0xe7ac6f:0xdea36b)
 wall(x,70,11,.26,5);b(x,2.48,70,11,5,.26,lime)
 for(let j of [-1,1]){
  const edge=x+j*5.46,w=x+j*3.6
  b(edge,2.49,76,.25,5,12,lime);wall(edge,76,.25,12,5)
  b(edge-j*.12,.45,76,.08,.9,12,base)
  wall(w,82,3.8,.31,5)
  for(let [y,h] of [[.61,1.22],[4.07,1.86]])b(w,y,82,3.8,h,.32,lime)
  for(let k of [-1,1])b(w+.0+k*1.55,2.22,82,.72,2.22,.32,lime)
  b(w,.42,82.22,3.8,.83,.19,base)
  for(let k=-1;k<=1;k++)b(w+k*.97,2.18,82,.1,2.05,.3,accent)
  for(let k=0;k<3;k++)b(w,1.22+k*.94,82,2.6,.12,.51,accent)
  b(x+j*1.71,1.87,82.12,.22,3.74,.42,accent)
  for(let n=0;n<5;n++)b(x+j*1.71,.3+n*.7,82.36,.155,.13,.07,gold)
  b(w,3.45,82.44,3.1,.14,1.35,accent,0,0,.24)
 }
 b(x,4.35,82,3.4,1.3,.3,lime)
 b(x,4.08,82.25,5.3,1.05,.22,accent)
 if(game.area===15)nameBoard(x,4.09,82.38,'ESCOLA DE OFÍCIOS','TRADE SCHOOL',5.14,'#134b70')
 else nameBoard(x,4.09,82.38,school?'ESCOLA DE DESENHO':'CANTINA DA PAULA',school?'ART SCHOOL':'PAULA’S CANTEEN',5.14,school?'#a43529':'#075b55')
 b(x,.5,70.14,10.9,1,.1,base)
 for(let k=0;k<8;k++)b(x,4.84,70.7+1.54*k,11.12,.33,.18,wood)
 for(let k=0;k<8;k++)b(x,5.07+k*.22,76,11.99-k*1.37,.29,13.24-k*1.55,k%2?0xc75330:0xda6538)
 b(x,5.02,76,12.23,.21,13.45,0xffdeac)
 for(let j of [-1,1]){
  b(x+j*3.65,4.27,76,.05,.88,.05,dark);b(x+j*3.65,3.85,76,.76,.28,.76,accent);b(x+j*3.65,3.64,76,.36,.21,.36,0xffdb72)
 }
 flush()
 const fan=group(scene,x,4.11,76);fans.push(fan)
 b(0,.31,0,.11,.77,.11,dark)
 for(let j=0;j<3;j++){const a=j*pi*2/3;b(.71*sin(a),0,.71*cos(a),.32,.08,1.44,wood,a)}
 flush(fan,mat,false)
}
function tableAt(x,z,w,d){
 b(x,.97,z,w,.14,d,0xa14e29);wall(x,z,w,d,1.15)
 for(const i of [-1,1])for(const j of [-1,1])b(x+i*(w/2-.12),.49,z+j*(d/2-.13),.12,1,.12,wood)
}
function fruitTree(x,z,r){
 wall(x,z,.48,.48,3.8)
 b(x,1.7,z,.43,3.44,.46,wood)
 for(let n=0;n<10;n++){
  const u=x+sin(n*2.3)*1.23,v=z+cos(n*2.3)*1.22
  b(u,3.55+.47*sin(n),v,1.65,1.75,1.47,[0x488037,0x779c3e,0xa2af31][n%3])
  b(u,2.57+.49*sin(n),v,.24,.24,.24,n%2?gold:0xff7122)
 }
 b(x,4.55,z,2.11,1.63,2.2,0x94af41)
}
function chimoioStreet(){
 b(0,-1,83,78,2,93,0xc77c49)
 b(0,.006,83,4.45,.016,42,0xeeb67b)
 b(0,.006,85,29,.017,3.66,0xe8a86b)
 for(let i=0;i<194;i++){
  const x=28*rnd()-14,z=68+31*rnd()
  if(!isRoom(x,z))b(x,.016,z,.14+.45*rnd(),.018,.12,pick([0xf5bd75,0xab5d39,0xda9252]))
 }
 // A terraced ridge with the profile drawn by the students.
 for(let k=-11;k<=11;k++){
  const h=5+14*Math.exp(-((k-1)**2)/17)+3*cos(.9*k)
  for(let j=0;j<4;j++)b(k*3.17,(h+j)*.5,49-j*2.7,3.6,h+j,3.64,[0x768449,0x967355,0xaf8266,0xd9a87e][j])
  b(k*3.17,h+.15,49,3.75,.68,3.62,0x839643)
 }
 for(let side of [-1,1]){
  for(let j=0;j<4;j++)house(side>0?39:-18,71+j*8,4.4,5.9,3.29+j%2,side<0?red:teal,true)
  for(let j=0;j<3;j++)fruitTree(side*12.9,85+j*6+(side>0?2:0),j)
  for(let j=0;j<4;j++)fruitTree(side*(3+j*3.8),65+cos(j),j)
  for(let k=0;k<38;k++){
   const x=side*(10.5+rnd()*4),z=83+rnd()*16
   b(x,.14,z,.24,.44,.22,0x648538);b(x,.4,z,.29,.18,.29,pick([gold,red,white,0xe96286]))
  }
 }
 roomShell(-7.65,teal,false);roomShell(7.65,red,true)
 // Kitchen tiles, pigeonholes, cups and a blue bowl.
 tableAt(-5.45,75.22,4.25,1)
 for(let j=0;j<4;j++){b(-6.5+j*.79,1.17,75.19,.5,.24,.53,white);b(-6.5+j*.79,1.32,75.2,.41,.07,.41,ochre)}
 b(-10.93,1.45,71.03,3.22,2.9,.98,wood);wall(-10.93,71.03,3.22,.98,3)
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const x=-11.94+i,z=71.55,y=.55+j*.86
  b(x,y,z,.93,.77,.1,0xdb9553);b(x,y,z+.09,.23,.13,.08,dark)
 }
 b(-10.93,1.43,71.7,.56,.26,.07,0x076bba);b(-10.93,1.59,71.7,.74,.07,.07,0x147ec9)
 for(let j=0;j<4;j++){
  b(-6+j*.83,1.44,70.23,.78,2.7,.26,0xa56432)
  for(let k=0;k<8;k++)b(-6+j*.83,1.31+.18*k,70.38,.46,.144,.14,k%2?teal:gold)
 }
 tableAt(-10.85,78,2.7,1.2)
 for(let j of [-1,1]){b(-10.85,.35,78+j,2.5,.72,.4,wood);wall(-10.85,78+j,2.5,.44,.75)}
 // Classroom and drawing stand.
 b(6.95,2.21,70.28,6.35,2.55,.32,wood);b(6.95,2.23,70.46,6.12,2.32,.09,0x1e5143)
 for(let k=0;k<18;k++)b(4.44+k*.3,2.4+.46*sin(k*.45),70.55,.33,.074,.02,white,0,.5*cos(k*.45))
 for(let j of [-1,1])b(9+j*.58,1.27,72.24,.13,2.64,.17,wood,0,j*.23)
 wall(9,72.24,1.81,.57,2.5)
 b(9,1.93,72.5,2,1.61,.1,white);b(8.66,1.78,72.59,.72,1.24,.04,teal);b(9.46,1.56,72.58,.53,.24,.04,0x076bba)
 b(9.46,1.73,72.58,.71,.07,.05,0x147ec9)
 for(let j of [0,1,2]){tableAt(4.54,73+j*3,2.56,1.05);b(4.6,1.07,73+j*3,.86,.04,.62,white);b(4.34,1.11,73+j*3,.43,.06,.05,red,.24)}
 kiosk(6.55,88.7,0xf27326);kiosk(9.96,88.7,teal)
 b(6.55,1.6,89.31,.58,.12,.5,0x275271);b(6.55,1.75,89.31,.22,.34,.15,dark);b(6.55,1.95,89.31,.7,.1,.55,white)
 for(let j=0;j<15;j++)b(5.65+.2*(j%3),1.44+.22*Math.floor(j/6),89+.17*(j%2),.22,.22,.22,0xff7722)
 b(-7,1.85,89.8,4.3,2.8,.27,teal);wall(-7,89.8,4.3,.27)
 for(let i=0;i<10;i++)b(-8.7+i*.38,1.85+.13*cos(i),89.99,.34,1.35+.74*sin(i),.13,[gold,white,red][i%3])
 nameBoard(-7,2.93,90,'CHIMOIO','CHIMOIO',3.4,'#125448')
 for(const z of [84,92.7]){
  for(let j of [-1,1]){b(j*10,2.39,z,.13,4.78,.13,wood);wall(j*10,z,.14,.14)}
  flush()
  const string=group(scene,0,4.88,z);streamers.push(string)
  for(let j=-12;j<=12;j++){
   const y=.0064*j*j-.85
   b(j*.8,y,0,.85,.052,.055,wood,0,j*.015)
   b(j*.8,y-.26,0,.45,.48,.08,[red,teal,gold,white][(j+12)%4])
   b(j*.8,y-.56,0,.24,.16,.08,[red,teal,gold,white][(j+12)%4])
  }
  flush(string,mat,false)
 }
 nameBoard(5,2.62,98.6,'TERMINAL','TERMINAL',3.72,'#1c5464')
 b(5,1.49,98.38,3.75,2.99,.31,teal);wall(5,98.38,3.75,.31)
 flush();refreshStreetSigns()
 resident(-5.96,76.8,2,3,2,1,'visitor',.24).local='paula'
 resident(10.85,75.2,3,1,0,1,'visitor',-.9).local='lidia'
 resident(8.53,90.33,1,3,3,1,'visitor',-.7)
 wanderer(-3.34,90,3.8,3);wanderer(3.5,88,3.2,2);wanderer(-8.9,95,1.91,1)
}
