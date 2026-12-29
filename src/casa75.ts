// A lease counts only time spent exploring outdoors, never wall clock time.
// Keep each interior independent of the player's construction grid.
function addresses75(){
 return [{name:L('Varanda da Baía','Bay Terrace'),city:'Maputo',price:360,rent:45},
 {name:L('Casa do Farol','Lighthouse House'),city:'Beira',price:280,rent:35}]
}
function layout75(){
 return [[0,-4,0],[0,0,0],[9,2,0],[-8,2,1],[-5,-4,0],[5,-4,0]]
}
function keys75(){
 return [0,1].map(i=>({owned:false,until:0,leases:0,theme:i,plan:layout75(),light:true,fan:true,stock:0,guest:-1,shared:false}))
}
function dims75(j,t){
 const [w,d]=[[1.52,.61],[1,.53],[1.1,1.55],[.63,.65],[.48,.48],[.42,.42]][j]
 return t%2?[d,w]:[w,d]
}
function place75(plan,j,p){
 const [x,z,t]=p,[a,b]=dims75(j,t)
 if(Math.abs(x*.5)+a>6.04||z*.5-b< -2.92||z*.5+b>3.39)return false
 return plan.every(([u,v,r],k)=>{
  if(k===j)return true
  const [c,d]=dims75(k,r)
  return Math.abs(u-x)*.5>=a+c+.05||Math.abs(v-z)*.5>=b+d+.05
 })
}
function validKeys75(g){
 const n=(x,end)=>Number.isInteger(x)&&x>=0&&x<=end
 if(!n(g.friends75,16777215)||!Array.isArray(g.flats75)||g.flats75.length!==2||g.flats75[0]===g.flats75[1])return false
 let spent=g.savings
 for(let i=0;i<2;i++){
  const h=g.flats75[i],b=addresses75()[i]
  if(!h||typeof h!=='object'||Array.isArray(h)||Object.keys(h).length!==10||
    ![h.owned,h.light,h.fan,h.shared].every(v=>typeof v==='boolean')||
    !n(h.leases,1e6)||!n(h.theme,2)||!n(h.stock,6)||!Number.isFinite(h.until)||h.until<0||h.until>g.seconds+600.01||
    (h.owned||!h.leases?h.until!==0:h.until<=0)||!Number.isInteger(h.guest)||h.guest< -1||h.guest>23||
    h.guest>=0&&!(g.friends75&(1<<h.guest))||h.shared&&h.guest<0||
    !h.owned&&!h.leases&&(h.stock||h.guest>=0))return false
  if(!Array.isArray(h.plan)||h.plan.length!==6||!h.plan.every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isInteger)&&n(p[2],3))||
    !h.plan.every((p,j)=>place75(h.plan,j,p)))return false
  spent+=Number(h.owned)*b.price+h.leases*b.rent
  if(g.stalls65[i].owned)spent+=routeCost70(g.stalls65[i],i)
 }
 return g.spent>=spent&&!(g.flats75[0].guest>=0&&g.flats75[0].guest===g.flats75[1].guest)
}
function atHome75(){return mode==='arcade'&&(shopId===17||shopId===18)&&!!streetRoom}
function access75(h){return h.owned||game.seconds<h.until}
function remaining75(h){
 if(h.owned)return L('Casa própria','Owned')
 if(!access75(h))return h.leases?L('Contrato terminado','Lease ended'):L('Disponível','Available')
 const s=Math.ceil(h.until-game.seconds)
 return L('Arrendada · ','Rented · ')+Math.floor(s/60)+'m '+(s%60)+'s'
}
function act75(a){
 const g=game
 if(/^view[01]$/.test(a)&&(mode==='business'||atHome75()))return openStreet(17+Number(a.slice(-1)))
 if(!atHome75())return
 const i=shopId-17,h=g.flats75[i],r=streetRoom,b=addresses75()[i]
 const ok=access75(h),edit=r.page==='edit'
 const page=k=>{r.page=k;r.ask='';keys.clear();joyX=joyY=0;show('arcade')}
 const keep=(text='')=>{save();show('arcade');if(text)note(text)}
 if(a==='leave'){save();return show('play')}
 if(a==='back')return page('home')
 if(a==='rent'&&!ok||a==='buy'&&!h.owned){r.ask=a;return show('arcade')}
 if(a==='yes'&&r.ask){
  const rent=r.ask==='rent'
  if(h.owned||rent&&ok||!charge(rent?b.rent:b.price))return
  if(rent){h.leases++;h.until=g.seconds+600}
  else{h.owned=true;h.until=0}
  r.ask='';chime(true);return keep()
 }
 if(!ok)return
 if(a==='walk'||a==='life'||a==='social')return page(a)
 if(a==='edit'){
  r.draft=h.plan.map(p=>p.slice());r.tint=h.theme;r.item=0
  return page('edit')
 }
 if(edit){
  const j=r.item,p=r.draft[j]
  if(a==='apply'){
   if(!r.draft.every((v,k)=>place75(r.draft,k,v)))return
   h.plan=r.draft.map(v=>v.slice());h.theme=r.tint
   r.page='home';resetFeet75(r,h);return keep(L('Decoração guardada','Layout saved'))
  }
  if(a==='reset')r.draft=layout75()
  else if(a==='prev'||a==='next')r.item=(j+(a==='prev'?5:1))%6
  else if(/^tone[012]$/.test(a))r.tint=Number(a.slice(-1))
  else if(['left','right','up','down','rotate'].includes(a)){
   // Permit crossing other furniture while editing. Only valid plans can be saved.
   p[0]=clamp(p[0]+Number(a==='right')-Number(a==='left'),-11,11)
   p[1]=clamp(p[1]+Number(a==='down')-Number(a==='up'),-5,6)
   if(a==='rotate')p[2]=(p[2]+1)%4
  }else return
  return show('arcade')
 }
 if(r.page==='social'){
  if(/^call([0-9]|1[0-9]|2[0-3])$/.test(a)){
   const id=Number(a.slice(4))
   if(!(g.friends75&(1<<id))||h.guest>=0||g.flats75[1-i].guest===id)return
   h.guest=id;h.shared=false;r.arrival=0
  }else if(a==='bye'&&h.guest>=0){h.guest=-1;h.shared=false}
  else if(a==='share'&&h.guest>=0&&!h.shared){
   if(!h.stock)return note(L('Abastece primeiro a geleira.','Stock the fridge first.'))
   h.stock--;h.shared=true;game.book80.team[h.guest][1]=true;g.energy=100;tired=false;g.food=Math.min(100,g.food+35)
   return keep(streetNames18[h.guest]+L(' agradeceu a merenda.',' enjoyed the snack.'))
  }else return
  return keep()
 }
 if(r.page!=='life')return
 if(a==='lit')h.light=!h.light
 else if(a==='fan')h.fan=!h.fan
 else if(a==='stock'&&h.stock<6){
  if(!charge(10))return
  h.stock++
 }else if(a==='put'&&g.meals&&h.stock<6){g.meals--;h.stock++}
 else if(a==='take'&&g.meals<20&&h.stock){h.stock--;g.meals++}
 else if(a==='cook'){
  if(!h.stock)return note(L('A geleira está vazia.','The fridge is empty.'))
  if(g.energy>=100&&g.food>=100&&g.hp>=100)return note(L('Já estás bem.','You are already full.'))
  h.stock--;g.food=Math.min(100,g.food+60);g.energy=100;g.hp=Math.min(100,g.hp+10);tired=false;r.steam=5
 }else if(a==='sleep'){
  if(g.food<=8)return note(L('Come antes de dormir.','Eat before sleeping.'))
  g.dayMinute=360;g.food-=8;g.energy=100;g.hp=Math.min(100,g.hp+15);tired=false;setDistrictLight()
  return keep(L('Acordaste às 06h00.','You woke up at 06:00.'))
 }else return
 keep()
}
function key75(e){
 const r=streetRoom,k=e.code,arrows={ArrowLeft:'left',ArrowRight:'right',ArrowDown:'down',ArrowUp:'up',KeyR:'rotate'}
 if(k==='Escape'){e.preventDefault();if(!e.repeat)act75(r.ask||r.page!=='home'?'back':'leave');return}
 if(r.page==='edit'&&arrows[k]){e.preventDefault();return act75(arrows[k])}
 if(r.page==='walk'){
  if(k==='KeyE'){e.preventDefault();if(!e.repeat)act75('back')}
  else if(['KeyW','KeyA','KeyS','KeyD'].includes(k)||k.startsWith('Arrow')){e.preventDefault();keys.add(k)}
 }
}

function hud75(){
 const i=shopId-17,r=streetRoom,g=game,h=g.flats75[i],b=addresses75()[i],active=access75(h)
 const key75=(a,label,c='')=>btn('flat-'+a,label,c)
 const pair=(...x)=>'<div class="pair75">'+x.join('')+'</div>'
 const back=key75('back',L('Voltar','Back')),exit=key75('leave',L('Sair','Exit'))
 const walk=key75('walk',L('Explorar','Explore'),'prime')
 if(r.page==='walk')return '<div class="top60"><strong>'+b.city+'</strong>'+key75('back',L('E · Casa','E · Home'),'gold')+exit+'</div>'+interiorStick47()
 const edit=r.page==='edit',page=r.page
 const title=page==='life'?L('Vida em casa','Home life'):page==='social'?L('Visitas','Guests'):edit?L('Decorar','Decorate'):b.name
 let body=''
 if(edit){
  const j=r.item,valid=r.draft.every((p,k)=>place75(r.draft,k,p))
  const item=[L('Sofá','Sofa'),L('Mesa','Table'),L('Cama','Bed'),L('Poltrona','Chair'),L('Planta','Plant'),L('Candeeiro','Lamp')][j]
  body=pair(key75('prev','‹'),'<b>'+item+'</b>',key75('next','›'))+
  '<div class="move75">'+key75('rotate',L('Rodar','Turn'))+key75('up','↑')+key75('reset',L('Repor','Reset'))+key75('left','←')+key75('down','↓')+key75('right','→')+'</div>'+
  pair(...[L('Maré','Tide'),L('Barro','Clay'),L('Índigo','Indigo')].map((n,k)=>key75('tone'+k,n,r.tint===k?'prime':'')))+
  '<p class="'+(valid?'':'bad75')+'">'+(valid?L('Move com as setas. R para rodar.','Arrow keys to move. R to turn.'):L('Deixa espaço entre as peças e as paredes.','Leave space between items and walls.'))+'</p>'+
  pair(back,valid?key75('apply',L('Guardar','Save'),'prime'):'')
 }else if(page==='life'){
  body=houseStatus()+'<p>'+L('Geleira','Fridge')+' <b>'+h.stock+'/6</b> · '+L('Refeições na mochila','Meals in bag')+' <b>'+g.meals+'</b></p>'+
  pair(h.stock<6?key75('stock',L('Abastecer · 10 MT','Restock · 10 MT')):'',key75('cook',L('Cozinhar','Cook'),'prime'))+
  (g.meals&&h.stock<6||h.stock&&g.meals<20?pair(g.meals&&h.stock<6?key75('put',L('Guardar refeição','Store meal')):'',h.stock&&g.meals<20?key75('take',L('Levar refeição','Take meal')):''):'')+
  pair(key75('lit',h.light?L('Apagar luz','Lights off'):L('Acender luz','Lights on')),key75('fan',h.fan?L('Parar ventoinha','Stop fan'):L('Ligar ventoinha','Start fan')))+
  pair(key75('sleep',L('Dormir até às 06h00','Sleep until 06:00')))+pair(back,walk)
 }else if(page==='social'){
  if(h.guest>=0)body='<h3>'+streetNames18[h.guest]+' · '+level80(h.guest)+'</h3><p>'+ (h.shared?L('Obrigado pela merenda. Que vista bonita!','Thanks for the snack. What a view!'):L('Partilha uma refeição da geleira.','Share a meal from the fridge.'))+'</p>'+
   pair(!h.shared?key75('share',L('Partilhar','Share'),'prime'):'',key75('bye',L('Despedir-se','Say goodbye')))
  else{
   const ids=streetNames18.map((_,k)=>k).filter(k=>(g.friends75&(1<<k))&&g.flats75[1-i].guest!==k)
   body='<p>'+(ids.length?L('Escolhe quem queres convidar.','Choose whom to invite.'):L('Cumprimenta um morador na rua. Depois volta aqui para o convidar.','Greet a resident on the street, then return to invite them.'))+'</p><div class="list75">'+ids.map(k=>key75('call'+k,streetNames18[k])).join('')+'</div>'
  }
  body+=pair(back,walk)
 }else if(r.ask){
  const rent=r.ask==='rent'
  body='<p>'+ (rent?L('Arrendar por 10 minutos de exploração no exterior? Sem renovação automática.','Rent for 10 minutes of outdoor exploration? No automatic renewal.'):L('Comprar em definitivo com o saldo do jogo? A renda já paga não é deduzida.','Buy permanently with game funds? Rent paid is not deducted.'))+'</p>'+
  pair(key75('back',L('Cancelar','Cancel')),key75('yes',L('Confirmar','Confirm')+' · '+(rent?b.rent:b.price)+' MT','prime'))
 }else{
  body='<div class="state75">'+remaining75(h)+'</div>'+(active?
   pair(walk,key75('edit',L('Decorar','Decorate')))+pair(key75('life',L('Vida em casa','Home life')),key75('social',L('Visitas','Guests'))):
   '<p>'+L('Casa mobilada · A renda cobre 10 minutos de exploração no exterior.','Furnished home · Rent covers 10 minutes of outdoor exploration.')+'</p>'+
   pair(key75('rent',L('Arrendar','Rent')+' · '+b.rent+' MT','prime')))+
   (!h.owned?pair(key75('buy',L('Comprar','Buy')+' · '+b.price+' MT')):'')+pair(exit)
 }
 return '<div class="flat75 '+(i?'beira75 ':'')+(edit?'edit75':'')+'">'+
  (page==='home'?pair(key75('view0','Maputo',i?'':'prime'),key75('view1','Beira',i?'prime':'')):'')+
  '<div class="sub75"><span>'+b.city+'</span><b>'+money()+'</b></div><h2>'+title+'</h2>'+body+'</div>'
}


// All geometry below belongs to this interior, never to the street scene.
function enterFlat75(i){
 // An expired lease must not keep a friend unavailable at the other house.
 for(const flat of game.flats75){
  if(!access75(flat)){flat.guest=-1;flat.shared=false}
 }
 const {root,cam}=smallStage(i?0xffb187:0xffde9f)
 const r=streetRoom={root,cam,seek:-1,tags:[],page:'home',ask:'',steam:0,arrival:5,visitor:null,clock:0,items:[],tints:[]}
 const h=game.flats75[i],ink=0x142f3b,oak=0x8b4329,cedar=0x562b26,lightwood=0xe1934c,cream=0xffe1ad,leaf=0x287a4f
 const paint=i?0xc65534:0x046468,accent=i?0xf49344:0x05938a,ivory=0xfff4d6
 function oval(parent,x,y,z,w,h,d,c,glow=false){
  const m=new T.Mesh(new T.SphereGeometry(1,16,10),glow?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c}))
  m.scale.set(w,h,d);m.position.set(x,y,z);parent.add(m);return m
 }
 function pot(x,y,z,size){
  b(x,y+.21*size,z,.48*size,.42*size,.48*size,0xca5932)
  b(x,y+.38*size,z,.57*size,.083*size,.57*size,cream)
  for(let k=0;k<11;k++){
   const angle=k*2.4,tx=sin(angle),tz=cos(angle),spread=.11+.05*(k%5),height=1.28-.13*(k%5)
   b(x+tx*size*spread,y+size*(.32+height*.45),z+tz*spread*size,.218*size,height*size,.089*size,[0x155738,leaf,0x78a337][k%3],angle,0,spread*2.27)
  }
 }
 const brass=0xffaf39
 root.children[1].position.set(-4,6,2);root.children[1].intensity=1.36
 // Timber floor, reflected window colour, and geometric woven carpet.
 for(let z=-4;z<=6;z++)for(let j=-9;j<=9;j++)
  b(j*.72,-.087,z,.715,.154,.99,[0xba693a,0xc97b45,0xdb9050,0xd58a4b][(j+z*3+32)%4])
 b(0,.005,-.48,6.5,.018,4.75,ivory)
 b(0,.019,-.48,6.32,.015,4.57,paint)
 for(const side of [-1,1]){
  for(let j=-8;j<=8;j++){
   b(j*.366,.034,-.48+side*1.94,.238,.015,.238,j%2?ivory:brass,.785)
   b(j*.366,.045,-.48+side*1.94,.104,.01,.104,paint,.785)
  }
  for(let k=-18;k<=18;k++)b(k*.172,.01,-.48+side*2.44,.058,.03,.19,cream)
 }
 for(let x=-2;x<=2;x++)for(let z=-1;z<=1;z++){
  const cx=x*1.12,cz=-.48+1.07*z
  b(cx,.032,cz,.699,.016,.699,accent,.785)
  b(cx,.044,cz,.538,.012,.538,(x+z)%2?0xf47c45:ivory,.785)
  b(cx,.054,cz,.355,.011,.355,paint,.785);b(cx,.063,cz,.14,.008,.14,brass,.785)
 }
 for(const s of [-1,1]){
  b(6.4*s,2.76,.5,.26,5.64,10.1,i?0xffc488:0xffdfad)
  b(6.23*s,.51,.5,.15,1,10,paint)
  b(s*4.73,2.76,-4.19,3.6,5.61,.22,i?0x943c2d:0x094448)
  for(let k=0;k<16;k++)b(s*(3.13+.207*k),2.76,-4.04,.08,5.6,.096,i?0x9c4830:0x0a5551)
  b(s*2.94,2.72,-3.98,.16,5.42,.23,cedar)
  b(s*2.8,2.84,-3.83,.11,4.85,.12,cream)
  for(let k=0;k<5;k++){
   const x=s*(2.6+k*.145)
   b(x,2.68,-3.6+(k%2)*.09,.15,4.68,.2,k%2?0xdc702f:0xffab43)
   b(x,1.69,-3.437,.158,.14,.085,brass)
  }
  b(s*6.21,2.67,.24,.11,2.63,2.32,cedar)
  b(s*6.13,2.67,.24,.1,2.47,2.16,cream)
  b(s*6.065,2.67,.24,.06,2.16,1.88,paint)
  for(let k=-2;k<=2;k++)b(s*6.014,2.67+.29*k,.24,.061,.173,1.53-.38*Math.abs(k),k%2?brass:ivory,0,0,.32)
 }
 b(0,.46,-4.13,6.06,.93,.23,paint);b(0,.965,-3.97,6.18,.12,.52,oak)
 b(0,5.15,-4.15,6.4,.72,.28,cedar)
 for(let j=-2;j<=2;j++)b(0,5.35,j*2,13,.23,.19,oak)
 b(0,5.63,.7,13,.2,11,0xefa051)
 // The bay is built in depth behind the windows. Two different skylines.
 b(0,.49,-14,55,.13,20,0x2299a2)
 for(let j=0;j<72;j++)b(8*sin(j*5.87),.578,-5-(j*47%67)*.19,.3+.4*(j%4),.018,.073,j%4?0x84d9c5:0xffd580)
 b(0,.85,-17,37,.8,1,0x436e71)
 for(let k=-13;k<=13;k++){
  const tall=.7+(i?.55:1.91)*Math.abs(cos(k*12.08))
  b(k*1.1,.69+tall*.5,-16,.98,tall,.89,k%2?0x747979:0x52727d)
  for(let z=1;z<tall*2;z++)b(k*1.1,.59+z*.47,-15.52,.7,.09,.032,cream)
 }
 if(i){
  for(let j=0;j<7;j++)b(1.56,.83+.53*j,-9,1.05-.054*j,.55,.88,j%2?ivory:0xcd3722)
  b(1.56,4.32,-9,1.03,.17,1.07,ink);b(1.56,4.65,-9,.57,.55,.58,brass);b(1.56,4.97,-9,.89,.15,.92,cedar)
 }else{
  b(0,2.12,-9.6,20,.21,.48,0x763b31)
  for(const s of [-1,1])b(s*2.24,3.02,-9.65,.212,5.02,.45,0x93452f)
  for(let j=-24;j<=24;j++){
   const x=j*.24,v=Math.abs(Math.abs(x)-2.24),a=2.81+2.4*(1-Math.min(1,v/2.25))**2
   b(x,1.06+a/2,-9.57,.039,a-2.1,.043,cedar)
   b(x,a,-9.57,.268,.087,.07,0x8a4a38)
  }
 }
 oval(root,i?-2.35:1.14,4.09,-12,1.08,1.08,.5,0xfff1a6,true)
 // Kitchen at the left, reading nook and books at the right.
 for(let k=0;k<3;k++){
  const x=-5.12+k*.61
  b(x,.584,-3.57,.599,1.17,.912,accent);b(x,.968,-3.09,.32,.067,.065,brass)
 }
 b(-4.49,1.197,-3.55,2,.12,1.04,cream)
 b(-4.82,1.299,-3.51,1.12,.05,.8,ink)
 b(-4.85,1.493,-3.49,.64,.34,.59,0xd74b23);b(-4.85,1.688,-3.49,.7,.061,.63,ivory)
 b(-4.85,1.78,-3.49,.16,.09,.16,ink)
 b(-5.76,1.19,-3.56,.93,2.39,1.17,ivory);b(-5.76,1.66,-2.96,.935,.043,.045,cedar)
 b(-5.46,1.29,-2.92,.066,.48,.079,oak);b(-5.46,1.98,-2.92,.066,.39,.079,oak)
 pot(-3.92,1.26,-3.56,.47)
 for(let k=0;k<3;k++){
  const y=1.54+k*.86
  b(4.67,y,-3.69,2.94,.096,.65,lightwood)
  for(let j=0;j<9;j++){
   const x=3.45+j*.171,hh=.427+.21*Math.abs(sin(k*3+j))
   b(x,y+.05+hh*.5,-3.72,.156,hh,.344,[0x0e9086,0xff902b,0xcc4024,ivory][(k+j)%4])
   b(x,y+.166,-3.539,.159,.05,.04,brass)
  }
  pot(5.56,y+.061,-3.71,.51)
 }
 b(4.64,.65,-3.66,2.95,1.29,.88,oak)
 for(let j=0;j<12;j++)b(3.37+j*.229,.69,-3.19,.147,1.09,.05,lightwood)
 b(-4.57,2.74,-3.67,2.08,.096,.65,lightwood)
 for(let j=0;j<6;j++){
  b(-5.37+j*.309,3,-3.68,.221,.46,.26,j%2?cream:accent)
  b(-5.37+j*.309,3.26,-3.68,.233,.068,.27,brass)
 }
 for(const s of [-1,1]){
  const x=s*3.52;b(x,4.71,-1.81,.046,1.39,.046,ink)
  for(let k=0;k<5;k++)b(x,4.32-.09*k,-1.81,.39+.143*k,.093,.38+.143*k,k%2?lightwood:brass)
  b(x,3.86,-1.81,.78,.092,.77,ivory)
 }
 flush(root,mat,false)
 r.blades=group(root,0,4.61,-.35)
 for(let k=0;k<4;k++){
  const a=k*pi/2
  b(sin(a)*.89,0,cos(a)*.89,.28,.066,1.58,cedar,a)
 }
 b(0,.35,0,.079,.73,.079,ink);b(0,0,0,.43,.24,.43,brass)
 flush(r.blades,mat,false)
 r.puffs=[]
 for(let j=0;j<4;j++)r.puffs.push(oval(root,-4.8,2,-3.45,.08,.16,.08,ivory,true))
 for(let j=0;j<6;j++){
  const item=group(root);r.items.push(item)
  if(j===0||j===3){
   const w=j?1.16:2.95
   b(0,.192,0,w,.27,1.12,cedar)
   b(0,.44,0,w,.32,1.13,0x067573)
   b(0,.835,-.486,w,.85,.25,0x067573)
   for(const s of [-1,1]){
    b(s*(w*.5-.106),.619,0,.25,.59,1.13,0x067573)
    if(!j){
     b(s*.88,.864,-.16,.555,.552,.234,s===1?0xff9927:ivory,0,s*.168,-.19)
     b(s*.88,.867,-.031,.247,.247,.08,paint,0,.785)
     b(s*.88,.869,.017,.113,.113,.052,brass,0,.785)
    }
   }
  }else if(j===1){
   b(0,.591,0,1.98,.135,1.01,lightwood)
   for(const s of [-1,1])b(s*.75,.304,0,.113,.59,.83,cedar)
   b(-.29,.69,0,.852,.071,.525,oak)
   for(let a=0;a<3;a++)b(-.54+.25*a,.816,.05,.151,.205,.159,a===0?brass:ivory)
   pot(.627,.66,0,.354)
  }else if(j===2){
   b(0,.239,0,2.16,.45,3,oak);b(0,.534,0,2.13,.286,2.95,ivory)
   b(0,.814,-1.46,2.17,1.42,.164,cedar)
   b(0,.69,.41,2.18,.138,2.12,0x067573)
   for(let s of [-1,1])b(.502*s,.746,-.936,.865,.185,.589,ivory)
   for(let n=-4;n<=4;n++){
    b(.229*n,.781,.984,.154,.037,.154,n%2?brass:ivory,.785)
    b(.229*n,.776,1.267,.204,.015,.063,cream)
   }
  }else if(j===4)pot(0,0,0,1.46)
  else{
   b(0,.066,0,.565,.124,.57,cedar);b(0,1.136,0,.063,2.21,.063,brass)
   b(0,2.07,0,.75,.56,.75,cream);b(0,1.79,0,.768,.057,.758,brass)
   r.bulb=oval(item,0,1.76,0,.213,.14,.21,0xffdc74,true)
  }
  const indices=[]
  batch.forEach((v,k)=>{if(v[6]===0x067573)indices.push(k)})
  const mesh=soften38(item)
  if(indices.length)r.tints.push([mesh,indices])
  const [w,d]=dims75(j,0)
  contactPatch38(item,w*3.02,d*3.26).position.y=.083
 }
 r.marker=new T.Mesh(new T.BoxGeometry(1,.04,1),new T.MeshBasicMaterial({color:brass,transparent:true,opacity:.69}))
 root.add(r.marker)
 r.owner=avatar(game);root.add(r.owner.root,r.owner.shade);r.owner.shade.visible=false
 if(quality){
  r.owner.body.traverse(o=>{if(o.isMesh)o.visible=false})
  r.owner.skin50=figure50(r.owner);r.owner.body.userData.styled50=true
 }
 r.owner.contact=contactPatch38(root,1.22,.78)
 resetFeet75(r,h)
 show('arcade')
}

function resetFeet75(r,h){
 shopX=.05;shopZ=4.21;shopWalk=0;r.owner.root.rotation.y=pi
}
function frameFlat75(dt){
 const r=streetRoom,cam=r.cam,i=shopId-17,h=game.flats75[i],edit=r.page==='edit',walk=r.page==='walk'
 const plan=edit?r.draft:h.plan,tint=edit?r.tint:h.theme,aspect=camera.aspect,portrait=aspect<1.16
 r.clock+=dt;r.steam=Math.max(0,r.steam-dt)
 if(h.fan)r.blades.rotation.y+=dt*4
 r.blades.visible=!edit
 r.bulb.visible=h.light;r.root.children[0].intensity=h.light?1.72:.79
 r.puffs.forEach((p,k)=>{
  p.visible=r.steam>0
  const t=(r.clock*.66+k/4)%1
  p.position.set(-4.85+.124*sin(t*8+k),1.84+.81*t,-3.47)
  p.scale.setScalar(.125*(1-t))
 })
 if(r.lastTint!==tint){
  r.lastTint=tint
  for(const [mesh,ids] of r.tints){
   for(const k of ids)mesh.setColorAt(k,color.set([0x067573,0xc34a25,0x314391][tint]))
   mesh.instanceColor.needsUpdate=true
  }
 }
 for(let j=0;j<6;j++){
  const [x,z,t]=plan[j],p=r.items[j]
  p.position.set(x*.5,edit&&j===r.item?.12:0,z*.5);p.rotation.y=t*pi*.5
 }
 r.marker.visible=edit
 if(edit){
  const [x,z,t]=plan[r.item],[w,d]=dims75(r.item,t)
  r.marker.scale.set(w*2+.26,1,d*2+.26);r.marker.position.set(x*.5,.127,z*.5)
  r.marker.material.color.set(place75(plan,r.item,plan[r.item])?0xffd655:0xff3333)
 }
 const p=r.owner
 p.root.visible=p.contact.visible=walk
 if(walk){
  const [v,u]=roomInput47(),x=shopX,z=shopZ
  const free=(a,b)=>Math.abs(a)<5.89&&b> -2.76&&b<4.77&&plan.every(([cx,cz,t],j)=>{
   const [w,d]=dims75(j,t)
   return Math.abs(a-.5*cx)>w+.235||Math.abs(b-.5*cz)>d+.235
  })&&(h.guest<0||Math.hypot(a+1.73,b-3.84)>.71)
  if(free(x+u*dt*3.7,z))shopX=x+u*dt*3.7
  if(free(shopX,z-v*dt*3.7))shopZ=z-v*dt*3.7
  const dist=shopStride47(x,z)
  p.root.position.set(shopX,0,shopZ);p.contact.position.set(shopX,.091,shopZ)
  if(dist>.0001)p.root.rotation.y=faceSmooth(p.root.rotation.y,Math.atan2(shopX-x,shopZ-z),-Math.expm1(-12*dt))
  p.pose(shopWalk,dt?Math.min(1,dist/(3.7*dt)):0,0,0,r.clock)
  if(p.skin50)gesture56(p,false)
 }
 const guest=access75(h)&&h.guest>=0&&!edit
 if(guest&&r.visitor?.id70!==h.guest){
  if(r.visitor){
   const q=r.visitor
   q.root.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.isSkinnedMesh){o.skeleton.dispose();o.geometry.dispose()}})
   q.root.removeFromParent();q.shade.removeFromParent();q.contact.removeFromParent();q.contact.geometry.dispose()
  }
  const look=(h.guest-game.area*5+120)%24
  r.visitor=buyer70(r,h.guest,(look+2)%4,look)
 }
 if(r.visitor)r.visitor.root.visible=r.visitor.contact.visible=guest
 if(guest){
  const q=r.visitor,t=r.arrival=Math.min(3,r.arrival+dt),x=-1.73,z=3.84+Math.max(0,1.77-t)*1.47
  q.root.position.set(x,0,z);q.contact.position.set(x,.089,z)
  const target=walk?Math.atan2(shopX-x,shopZ-z):.37
  q.root.rotation.y=faceSmooth(pi,target,clamp((t-1.59)*1.53,0,1))
  q.pose(t*7.65,t<1.77?1:0,0,0,r.clock,7,h.shared)
  if(t>1.77){q.arms[1].rotation.z=.75;q.arms[1].rotation.x=-1.08;q.elbows[1].rotation.x=-1.47+.25*sin(5*r.clock)}
  if(q.skin50)gesture56(q,false)
 }
 cam.clearViewOffset();cam.aspect=aspect;cam.fov=54;cam.near=.05
 if(edit){
  const alt=Math.max(12.6,portrait?14.7/aspect:20/aspect)
  cam.position.set(0,alt,.45);cam.lookAt(0,0,.43);cam.near=alt-3.61
 }else if(walk){
  cam.position.set(shopX*.69,3.91,Math.max(6.2,5.84+shopZ*.708)+(portrait?2.45:0))
  cam.lookAt(shopX*.71,1.42,shopZ-3.74)
 }else{
  cam.position.set(1.06,3.25,portrait?Math.max(9.2,7.34/aspect):Math.max(7.25,13.4/aspect))
  cam.lookAt(0,1.86,-.85)
 }
 if(!walk)cam.setViewOffset(aspect,1,portrait?0:.165*aspect,portrait?(edit?.248:.211):0,aspect,1)
 cam.updateProjectionMatrix()
 renderer.render(r.root,cam)
}
