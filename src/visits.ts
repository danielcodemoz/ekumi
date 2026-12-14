// Two viewable objects and a local voice. The album has no dependency on the main story.
const collectionCount=()=>game.postcards.toString(2).split('1').length-1
const hasPrint=(id=game.area)=>!!(game.postcards&(1<<id))
const panelName=j=>[L('Peça','Object'),L('Painel','Panel'),quarters[game.area][2]][j]
function visitPage(n){
 const a=game.area,q=quarters[a]
 if(n==='album'){
  return panel(L('Postais do bairro','Neighbourhood postcards')+' · '+collectionCount()+'/23',
   '<p class="mini">'+L('Entra no espaço marcado no mapa. Observa a peça e o painel, depois fala com quem te recebeu.','Enter the venue on your map. Study the object and panel, then speak to your host.')+'</p><div class="albumGrid">'+quarters.map((v,j)=>btn('hall-card'+j,(hasPrint(j)?'✓ ':'')+region(j)+'<small>'+hallName(j)+'</small>',hasPrint(j)?'stamp':'')).join('')+'</div>'+row(btn('book',L('Diário','Journal')),closeCard()))
 }
 if(n==='exhibit'){
  const j=streetRoom.inspect
  return panel(panelName(j)+' · '+hallName(),'<blockquote>'+q[5+2*j+Number(en)]+'</blockquote>'+row(btn('arcade',L('Continuar a visita','Keep exploring'),'gold')))
 }
 if(n==='postcard'||n==='recall'){
  const id=n==='recall'?cardRead:a,r=quarters[id]
  return panel(region(id)+' · '+hallName(id),'<div class="postcard"><b>'+r[2]+' · '+String(id+1).padStart(2,'0')+'/23</b>«'+r[en?10:9]+'»</div>'+row(btn('hall-album',L('Álbum','Album')),n==='recall'?closeCard():btn('arcade',L('Voltar à sala','Back to room'),'gold')))
 }
 if(n==='address')return panel(hallName(cardRead),'<p>'+region(cardRead)+' · '+quarters[cardRead][2]+'</p><p>'+L('Visita este espaço para recolher o postal. A rota termina no terminal se estiveres noutra zona.','Visit this venue to collect its postcard. In another area the route ends at the terminal.')+'</p>'+row(btn('hall-album',L('Álbum','Album')),btn('hall-route',L('Marcar rota','Set route'),'gold')))
 return ''
}
let cardRead=0
const examined=j=>!!(game[j?'exhibitB':'exhibitA']&(1<<game.area))
function hallHud(){
 const next=!examined(0)?0:!examined(1)?1:2
 return '<div class="cup visit"><span>'+hallName()+' · '+(hasPrint()?'✓':Number(examined(0))+Number(examined(1))+'/2')+'</span>'+btn('play',L('Sair','Exit'))+'</div><div class="shopMove visit">'+[0,1,2].map(i=>btn('hall-walk'+i,(i<2&&examined(i)?'✓ ':'')+panelName(i),next===i?'gold':'')).join('')+btn('hall-look',key('E')+L('Ver','Look'))+'</div>'
}
const gallerySpots=[[-2.54,1.34],[2.54,1.34],[0,-.97]]
function visitAct(a){
 const g=game,mask=1<<g.area
 if(a==='go'&&mode==='business'){waypoint=-1;return openStreet(12)}
 if(a==='album')return show('album')
 if(a==='local'&&mode==='streetChat'){chosen=hallIndex();show('map');chosen=hallIndex();return show('map')}
 if(mode==='album'&&/^card\d+$/.test(a)){
  cardRead=Number(a.slice(4))
  if(cardRead<23)return show(hasPrint(cardRead)?'recall':'address')
 }
 if(mode==='address'&&a==='route'){chosen=cardRead===g.area?hallIndex():5;waypoint=chosen;lastRadar=-1;return show('play')}
 if(mode!=='arcade'||shopId!==12)return
 if(/^walk[012]$/.test(a)){streetRoom.seek=Number(a.slice(-1));return}
 if(a!=='look')return
 const i=gallerySpots.findIndex(([x,z])=>Math.hypot(x-shopX,z-shopZ)<1.47)
 if(i<0)return note(L('Aproxima-te ou escolhe um dos três botões.','Walk closer or pick one of the three buttons.'))
 streetRoom.seek=-1
 if(i<2){
  streetRoom.inspect=i
  if(i===0)g.exhibitA|=mask;else g.exhibitB|=mask
  if(quarters[g.area][1]===4)signal()
  save();return show('exhibit')
 }
 if(!examined(0)||!examined(1))return note(L('Antes de falarmos, vê a peça e o painel.','Take a look at the object and panel first.'))
 if(!hasPrint()){g.postcards|=mask;chime(true);save()}
 show('postcard')
}
function modelObject(kind,a,c){
 const ink=0x193340
 if(kind===0){
  b(0,.16,0,.67,.36,2.14,wood);b(0,.36,0,.78,.13,2.5,c);b(0,1.42,0,.08,2.22,.08,wood)
  for(let k=0;k<9;k++)b(0,2.4-k*.213,k*.069,.08,.218,.15+k*.14,k===6?gold:a===6?c:white)
 }else if(kind===1){
  for(let j of [-1,0,1]){
   b(0,.17,j*.81,.59,.38,.56,0xb45132)
   for(let i=0;i<4;i++)b(0,.4+i*.2,j*.81,.54-i*.08,.28,.68-i*.095,i%2?0x72a041:c)
   if(a===1)b(.19,.78,j*.81,.22,.32,.23,gold)
  }
 }else if(kind===2||a===12){
  for(let k=0;k<16;k++){const t=k*pi/8;b(0,1+sin(t)*.92,cos(t)*.92,.18,.195,.41,k%4?wood:gold,t*0,0,t)
   if(a===12)b(0,1,0,.045,.028,1.8,ink,0,0,t)}
  if(kind===2)b(0,1,0,.16,1.5,1.5,white)
  b(.13,1,0,.19,.21,.21,c)
 }else if(kind===3){
  for(let k=0;k<9;k++){
   const r=a===3?.67+.41*sin(k*.59):.86-.051*k
   b(.17*sin(k*.87),k*.22+.12,.23*cos(k*.3),r,.235,r*1.32,k===3||k===6?gold:a===14?0x94624a:wood,k*.2)
  }
 }else if(kind===4){
  b(0,.25,0,.8,.5,1.82,wood);b(.42,.26,0,.08,.31,1.6,ink)
  for(let j=-2;j<=2;j++)b(.46,.26,j*.25,.08,.11,.11,j===1?red:gold)
  b(0,1,0,.08,1,.08,ink);b(0,1.65,0,.51,.76,.45,ink)
  for(let j=-2;j<=2;j++)b(.26,1.67+j*.11,0,.04,.047,.36,white)
 }else if(kind===5){
  b(0,.61,0,.88,.92,2.4,c);b(0,1.11,0,.96,.12,2.52,white)
  for(let j=-2;j<=2;j++){b(.46,.78,j*.44,.09,.34,.32,j===1?gold:ink);b(.39,.17,j*.44,.13,.31,.33,ink)}
 }else{
  if(a===20){
   b(0,.07,0,1.03,.15,2.94,0x238f9d)
   for(let k of [-1,1])b(0,.16,k*1.28,1.03,.17,.36,0x83ae54)
  }
  b(0,.28,0,.86,.16,2.84,ink)
  for(const j of [-1,1]){
   for(const k of [-1,1])b(k*.35,.9,j*.95,.12,1.82,.15,c)
   b(0,1.64,j*.95,.87,.13,.16,white)
   for(let k=0;k<7;k++)b(.35,1.53-k*.14,j*(.95-.14*k),.06,.08,.25,c,0,0,-j*.78)
  }
 }
}
function enterHall(){
 const a=game.area,[c,kind]=quarters[a],{root,cam}=smallStage(0xffdb95),sand=0xffe2b0,ink=0x183744
 for(let j=-7;j<=7;j++)for(let k=-6;k<=6;k++)b(k,-.077,j,.996,.15,.996,(j+k)%2?sand:0xe5b380)
 b(0,3.57,-6.28,14,7.2,.42,c)
 for(let i=-6;i<=6;i++)b(i,6.24,0,.23,.32,13,wood)
 for(let j of [-1,1]){
  b(j*6.54,3,0,.42,6.4,13,sand);b(j*6.31,.56,0,.11,1.16,13,c)
  for(let z=-4;z<=4;z+=4){
   b(j*6.24,3.2,z,.22,3.7,2.81,wood);b(j*6.07,3.15,z,.18,3.19,2.55,0x65bbb8)
   for(let i=-2;i<=2;i++)b(j*5.95,3.1+i*.54,z,.16,.13,2.57,c)
  }
  b(j*4,.57,1.2,1.57,1.18,3.16,c);b(j*4,1.18,1.2,1.65,.18,3.25,white)
  for(let i=0;i<3;i++)b(j*(4+i*.32),2.94,-5.79,.23,5.82,.37,i===1?gold:wood)
  b(j*2.46,4.94,1,.06,2.03,.06,ink);b(j*2.46,3.99,1,.86,.49,.86,gold);b(j*2.46,3.75,1,.97,.14,.97,white)
 }
 // A stepped mural behind the host. Its silhouette and palette mirror the exhibit.
 b(0,3.52,-5.93,7.57,4.09,.24,wood);b(0,3.5,-5.76,7.29,3.83,.12,kind===0?0x88cbd3:0xffb663)
 b(1.93,4.49,-5.63,1.09,1.09,.17,white)
 for(let i=-12;i<=12;i++){
  const h=.96+.62*cos(i*.47+a)+.3*sin(i*.36+kind)
  b(i*.288,1.68+h/2,-5.55,.296,h+.16,.19,c)
  b(i*.288,1.93,-5.44,.296,.54+.24*cos(i*.85),.13,kind===0?teal:0x406043)
 }
 b(0,.62,-2.68,5.75,1.25,.89,wood);b(0,1.29,-2.68,5.99,.12,1.08,sand)
 for(let j=-6;j<=6;j++)b(j*.418,.63,-2.18,.31,.31,.08,j%2?c:gold,0,.785)
 b(4,2.55,1.2,.22,2.54,2.89,wood);b(3.86,2.55,1.2,.09,2.34,2.69,sand)
 for(let j=-5;j<=5;j++)b(3.76,2.53+.47*sin(j*.67+a),1.2+j*.195,.1,.24,.22,c)
 for(let i=-2;i<3;i++)b(3.76,1.67,1.2+i*.41,.11,.13,.32,wood)
 for(let j=-1;j<=1;j++)for(let k=0;k<4;k++)b(j*.48,.014,k*1.3+.2,.446,.023,1.28,j?c:gold)
 flush(root,mat,false)
 const piece=group(root,-4,1.28,1.2);modelObject(kind,a,c);flush(piece,mat,false)
 const walk=avatar(game),vendor=avatar({skin:a%5,shirt:(a+1)%4,hair:(a+2)%4,model:a%2},'visitor')
 for(const p of [walk,vendor]){root.add(p.root);root.add(p.shade);p.shade.visible=false}
 vendor.root.position.set(0,0,-3.61)
 streetRoom={root,cam,walk,vendor,piece,seek:-1,inspect:0}
 show('arcade')
}
function hallFrame(dt){
 const room=streetRoom,{root,cam,walk,vendor,piece}=room,t=performance.now()*.001
 let f=held('KeyW','ArrowUp')-held('KeyS','ArrowDown'),r=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft')
 if(f||r)room.seek=-1
 let step=dt*4.1
 if(room.seek>=0){
  const [x,z]=gallerySpots[room.seek],d=Math.hypot(x-shopX,z-shopZ)
  if(d<.035){room.seek=-1;return visitAct('look')}
  f=(shopZ-z)/d;r=(x-shopX)/d;step=Math.min(step,d)
 }
 shopX=clamp(shopX+step*r,-2.99,2.99);shopZ=clamp(shopZ-step*f,-1.46,5.4)
 if(shopZ>5.26)return show('play')
 shopWalk+=dt*Math.hypot(f,r)*11
 walk.root.position.set(shopX,0,shopZ)
 const yaw=f||r?Math.atan2(r,-f):Math.abs(shopX)>2?Math.sign(shopX)*pi/2:pi
 walk.root.rotation.y=faceSmooth(walk.root.rotation.y,yaw,1-Math.exp(-dt*10))
 walk.pose(shopWalk,Math.min(1,Math.hypot(f,r)),0,0,t)
 vendor.pose(0,0,0,0,t);vendor.head.rotation.y=shopX*.09;vendor.arms[1].rotation.z=.4+.14*sin(t*2)
 piece.rotation.y=sin(t*.49)*.61
 cam.aspect=camera.aspect;cam.position.set(shopX*.32,3.63,shopZ+(cam.aspect<.9?7:5.4))
 cam.lookAt(shopX*1.13,1.49,shopZ-1.86);cam.updateProjectionMatrix();renderer.render(root,cam)
}
