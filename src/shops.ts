// Walkable interiors share a small off-street scene. Outdoor coordinates never change here.
const fabrics=[0x17767b,0x973770,0xf07a2b,0x235299],laces=[0xfcebd4,0x173b41,0xec5638,0x3b65c2]
function fabricFor(s){return s.mtShirt?0xc54320:s.jersey?0x175ac3:s.outfit?fabrics[s.outfit-1]:shirts[s.shirt]}
function redress(){const yaw=hero.root.rotation.y;rebuildHero(game);hero.root.rotation.y=yaw;shadeKey=-1}
function businessNames(){return en?['Clothing & shoes','Barber','Hair salon','Grocer','Restaurant','Food stall','Mechanic','Petrol station','Electronics','Hospital','Bank & ATM','Building supplies']:
 ['Roupa e calçado','Barbearia','Salão','Supermercado','Restaurante','Barraca','Oficina mecânica','Bomba de combustível','Electrónica','Hospital','Banco e ATM','Materiais de construção']}
function clothingNames(){return en?['Lagoon','Hibiscus','Tangerine','Indigo','Dark trainers','Coral trainers','Blue trainers']:['Lagoa','Hibisco','Tangerina','Índigo','Ténis escuros','Ténis coral','Ténis azuis']}
const retail=[85,105,90,115,60,65,70]
let streetRoom=null,shopId=0,shopX=0,shopZ=4,shopWalk=0
function shopPage(n){
 const g=game
 if(n==='arcade'&&shopId===12)return hallHud()
 if(n==='arcade')return '<div class="cup"><span>'+businessNames()[shopId]+'</span>'+btn('shop-open',L('Rua','Street'))+'</div><div class="shopMove">'+btn('shop-step','▲')+btn('shop-counter',L('Balcão','Counter'),'gold')+btn('play',L('Sair','Exit'))+'</div>'
 if(n==='business')return panel(region()+'  ·  '+money(),'<p class="mini">'+shiftText()+' · '+L('Escolhe uma porta ou vai a pé.','Choose a door or walk there.')+'</p>'+btn('hall-go',hallName()+' · '+L('Visitar','Visit'),'full')+(town()?btn('streetRoute',L('Ir a pé · ','Walk to ')+districtName(),'full gold'):'')+'<div class="routes">'+businessNames().map((t,i)=>btn('shop-enter'+i,t,'ticket')).join('')+'</div>'+row(closeCard(),btn('shop-closet',L('Guarda-roupa','Wardrobe'))))
 if(n!=='retail'&&n!=='closet')return ''
 const closet=n==='closet',id=closet?0:shopId
 let body=''
 const option=(a,t,price=0)=>btn('shop-'+a,t+(price?' · '+price+' MT':''),'full')
 if(!id){
  body=btn('shop-mirror',L('Provador · experimentar','Fitting room · try on'),'full gold')+'<div class="routes">'+clothingNames().map((t,j)=>{
   const have=!!(g.wardrobe&(1<<j)),wear=j<4?g.outfit===j+1&&!g.jersey&&!g.mtShirt:g.shoes===j-3
   if(closet&&!have)return ''
   return btn('shop-wear'+j,'<i class="sample" style="background:#'+(j<4?fabrics[j]:laces[j-3]).toString(16).padStart(6,'0')+'"></i>'+t+'<small>'+(wear?'✓':have?L('Vestir','Wear'):retail[j]+' MT')+'</small>','ticket')
  }).join('')+'</div>'+option('original',L('Roupa inicial','Original outfit'))+(g.errands&2048?option('team',L('Camisola do Dondo','Dondo shirt')):'')
 }else if(id===1||id===2){
  body=(en?['Short curls','High bun','Braids','Side puffs']:['Caracóis curtos','Coque alto','Tranças','Dois puxos']).map((t,i)=>option('hair'+i,t+(i===g.hair?' ✓':''),i===g.hair?0:35)).join('')
 }else if(id===3)body=option('food',L('Manga · mochila','Mango · backpack'),15)+option('med',L('Penso · mochila','Dressing · backpack'),25)
 else if(id===4)body=option('eat',L('Matapa e arroz · refeição completa','Matapa and rice · full meal'),35)
 else if(id===5)body=option('snack',L('Badjia · +30 alimentação','Badjia · +30 food'),10)+option('water',L('Água · recuperar energia','Water · recover energy'))
 else if(id===6)body=line(L('Estado do motor','Engine condition'),Math.ceil(g.condition)+'%')+option('repair',L('Revisão da frota','Service vehicles'),45)+btn('l-garage',L('Comprar transporte','Buy transport'),'full')
 else if(id===7)body=line(L('Combustível','Fuel'),Math.ceil(g.fuel)+'%')+option('fuel',L('Encher o depósito','Fill the tank'),30)
 else if(id===8)body=g.phone?btn('l-phone',L('Abrir celular','Open phone'),'full'):stores.includes(g.area)?btn('l-buy',L('Comprar celular','Buy phone')+' · 120 MT','gold full'):'<p>'+L('O celular vende-se em Nampula, Nacala, Quelimane e Tete.','Buy a phone in Nampula, Nacala, Quelimane or Tete.')+'</p>'
 else if(id===9)body=line(L('Saúde','Health'),Math.ceil(g.hp)+'/100')+option('rest',L('Consulta e recuperação gratuita','Free check-up and recovery'))+option('med',L('Penso · mochila','Dressing · backpack'),25)
 else if(id===10)body=line(L('Poupança','Savings'),g.savings+' MT')+row(btn('shop-deposit',L('Depositar','Deposit')+' 50'),btn('shop-take',L('Levantar','Withdraw')+' 50'))+(g.phone?btn('l-bank',L('Crédito','Loans'),'full'):'')
 else body=supplyNames().map((t,i)=>option('mat'+i,t+' +2',20)).join('')+btn('w-craft',L('Fabricar','Craft'),'full')
 return panel((closet?L('Guarda-roupa','Wardrobe'):businessNames()[id])+' · '+money(),body+row(closeCard(),btn('shop-open',L('Outras lojas','More shops'))))
}
function shopAct(a){
 const g=game
 if(a==='open'){
  if(swimming())return note(L('Regressa a terra.','Return to shore.'))
  dismount();building=false;return show('business')
 }
 if(mode==='fitting'&&a.startsWith('mirror'))return mirrorAct39(a.slice(6))
 if(a==='mirror'&&(mode==='closet'||mode==='retail'&&!shopId))return enterMirror39()
 if(a==='closet')return show('closet')
 if(mode==='business'&&/^enter([0-9]|1[01])$/.test(a))return openStreet(Number(a.slice(5)))
 if(mode==='arcade'){
  if(a==='step')shopZ=Math.max(-1.3,shopZ-1.4)
  if(a==='counter'){if(shopZ>.15||Math.abs(shopX)>2.9){shopX=0;shopZ=-.66;return note(L('Usa o balcão','Use the counter'))}return show('retail')}
  return
 }
 if(!['retail','closet'].includes(mode))return
 const id=mode==='closet'?0:shopId,j=Number(a.slice(-1))
 if(id===0&&/^wear[0-6]$/.test(a)){
  if(!(g.wardrobe&(1<<j))){if(mode==='closet'||!charge(retail[j]))return;g.wardrobe|=1<<j}
  if(j<4){g.outfit=j+1;g.mtShirt=g.jersey=false}else g.shoes=j-3
  redress()
 }else if(id===0&&a==='original'){g.outfit=g.shoes=0;g.mtShirt=g.jersey=false;redress()}
 else if(id===0&&a==='team'&&g.errands&2048){g.mtShirt=false;g.jersey=true;redress()}
 else if([1,2].includes(id)&&/^hair[0-3]$/.test(a)&&g.hair!==j&&charge(35)){g.hair=j;redress()}
 else if(id===3&&a==='food'&&g.meals<20&&charge(15))g.meals++
 else if([3,9].includes(id)&&a==='med'&&g.meds<20&&charge(25))g.meds++
 else if(id===4&&a==='eat'&&g.food<100&&charge(35))g.food=g.energy=100
 else if(id===5&&a==='snack'&&g.food<100&&charge(10))g.food=Math.min(100,g.food+30)
 else if(id===5&&a==='water')g.energy=100
 else if(id===6&&a==='repair'&&g.condition<100&&charge(45))g.condition=100
 else if(id===7&&a==='fuel'&&g.fuel<100&&charge(30))g.fuel=100
 else if(id===9&&a==='rest')g.hp=g.energy=g.air=100
 else if(id===10&&a==='deposit'&&charge(50))g.savings+=50
 else if(id===10&&a==='take'&&g.savings>=50){g.savings-=50;g.spent-=50;g.coins+=50}
 else if(id===11&&/^mat[0-2]$/.test(a)&&g[mats[j]]+2<=[12,6,6][j]&&charge(20))g[mats[j]]+=2
 else return note(L('Verifica o saldo, a capacidade ou o nível actual.','Check your balance, capacity or current level.'))
 chime(true)
 if(id===0||id===1||id===2)return keep('play',L('Visual actualizado','Look updated'))
 keep(mode)
}
function openStreet(id){
 if(streetRoom){
  streetRoom.root.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.isMesh){o.geometry.dispose();if(o.material!==shadeMat&&o.material!==contact38&&o.material!==print39)o.material.dispose()}})
 }
 shopId=id;shopZ=4;shopX=shopWalk=0
 if(id===12)return enterHall()
 const {root,cam}=smallStage(0xffdeac),c=[0x006867,0x21557b,0x934b61,0x46814e,0xb84224,0xcf7620,0x355160,0xa13621,0x234f83,0x399e9a,0x165d45,0x9f542e][id]
 shopGlow38(root)
 const tile=0xffe4bd
 for(let j=0;j<13;j++)b(0,-.09,j-6,14,.18,.99,j%2?tile:0xf8d8a4)
 b(0,3,-6,14,6,.32,c);b(0,5.6,-5.72,14,.26,.38,gold)
 for(const j of [-1,1]){
  b(6.68*j,2.7,0,.44,5.4,12,tile);b(6.37*j,.7,0,.24,1.4,12,c)
  b(j*4.6,2.53,-5.8,2.7,3.91,.33,wood)
  for(let n=0;n<4;n++){
   b(j*4.6,.96+n*.88,-5.47,2.97,.14,.79,tile)
   for(let i=-1;i<=1;i++)b(j*4.6+i*.79,1.34+n*.88,-5.43,.54,.61,.45,[red,white,gold,teal][(i+n+id+1)%4])
  }
  b(j*5,.57,1,1.5,1.14,6,wood);b(j*5,1.13,1,1.65,.16,6.21,c)
  for(let i=-1;i<=1;i++){
   const x=j*5,z=1+i*1.8
   if(id===0){b(x,1.91,z,.53,1.39,.55,fabrics[i+1]);b(x,2.3,z,.69,.4,1.07,fabrics[i+1]);b(x,2.72,z,.36,.47,.36,wood)}
   else if(id===1||id===2){b(x,2.34,z,.15,2.4,1.57,c);b(x-j*.11,2.34,z,.1,2.15,1.38,0x90cdd0);b(x-j*.4,1.41,z,.28,.49,.29,gold)}
   else if(id===8||id===10||id===7){b(x,1.99,z,.69,1.74,1.26,c);b(x-j*.36,2.19,z,.08,.82,1.01,0x132944);b(x-j*.42,1.61,z,.06,.11,.74,white)}
   else if(id===6){for(let l=0;l<5;l++)b(x,1.96,z,.45,.42,1.37,0x273539,0,0,l*pi/5);b(x,1.96,z,.54,.61,.61,white)}
   else if(id===9){b(x,1.44,z,.97,.44,.96,white);b(x,1.69,z,.62,.08,.18,c);b(x,1.69,z,.18,.08,.62,c)}
   else for(let l=-1;l<=1;l++)b(x+.36*l,1.43,z,.34,.37,.85,id===11?wood:[gold,red,teal][l+1])
  }
 }
 b(0,.57,-2.44,6,1.14,.93,c);b(0,1.23,-2.44,6.29,.18,1.16,wood)
 for(let j=-3;j<=3;j++)b(j*.8,.62,-1.94,.33,.33,.05,j%2?white:gold,0,.785)
 b(2.14,1.56,-2.47,.75,.69,.46,0x20313c);b(2.14,1.61,-2.19,.64,.36,.1,0x83d5bd)
 if(id===9){b(0,3.46,-5.69,2,.57,.22,white);b(0,3.46,-5.69,.57,2,.22,white)}
 else for(let l=-2;l<=2;l++)b(l*.86,3.73,-5.78,.49,1.55-.25*Math.abs(l),.14,l%2?gold:white,0,.36)
 flush(root,mat,false)
 const walk=avatar(game),vendor=avatar({skin:id%5,shirt:id%4,hair:(id+2)%4,model:id%2},'visitor')
 for(const p of [walk,vendor]){root.add(p.root);root.add(p.shade);p.shade.visible=false}
 vendor.root.position.set(-.8,0,-3.71)
 streetRoom={root,cam,walk,vendor}
 show('arcade')
}
function arcadeKey(e){
 if(e.code==='Escape')return show('play')
 if(e.code==='KeyE'||e.code==='Enter')return e.repeat?undefined:shopId===12?visitAct('look'):shopAct('counter')
 keys.add(e.code)
}
function arcadeFrame(dt){
 if(shopId===12)return hallFrame(dt)
 const {root,cam,walk,vendor}=streetRoom
 const f=held('KeyW','ArrowUp')-held('KeyS','ArrowDown'),r=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft')
 shopX=clamp(shopX+dt*r*3.6,-3.46,3.46);shopZ=clamp(shopZ-dt*f*3.6,-1.3,5.4)
 if(shopZ>5.26)return show('play')
 shopWalk+=dt*Math.hypot(f,r)*10
 walk.root.position.set(shopX,0,shopZ);walk.root.rotation.y=pi-Math.atan2(r,f||.001)
 walk.pose(shopWalk,Math.min(1,Math.hypot(f,r)),0,0,performance.now()*.001)
 vendor.pose(0,0,0,0,performance.now()*.001,shopZ<2?1:7);vendor.head.rotation.y=shopX*.08
 cam.aspect=camera.aspect;cam.position.set(shopX*.6,3.2,shopZ+5.16);cam.lookAt(shopX*.72,1.31,shopZ-2.3)
 cam.updateProjectionMatrix();renderer.render(root,cam)
}
