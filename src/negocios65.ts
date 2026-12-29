// Two independent businesses. Only a transfer moves money into the
// player's wallet. Completed shifts determine revenue and operating costs.
function newBooks65(){
 return [0,1].map(()=>({owned:false,live:false,staff:false,next:false,age:0,turns:0,crew:[0,0,0],taken:0,route:newRoute70()}))
}
function trade65(i){
 return i===0?{name:'Manga & Lima',worker:'Celeste',price:120,rent:4,wage:12,
  sales:[36,48,29],extra:[22,32,12],stock:14,more:6}:
  {name:'Fio de Ouro',worker:'Tomás',price:240,rent:8,wage:18,
   sales:[60,82,46],extra:[38,53,20],stock:22,more:10}
}
function totals65(f,i,forecast=false){
 const b=trade65(i)
 let sales=0,stock=0,wages=0,rent=0
 for(let k=0;k<3;k++){
  const shifts=forecast?Number(k===f.turns%3):Math.floor((f.turns+2-k)/3)
  const staffed=forecast?shifts*Number(f.live?f.staff:f.next):f.crew[k]
  sales+=b.sales[k]*shifts+b.extra[k]*staffed
  stock+=b.stock*shifts+b.more*staffed
  wages+=b.wage*staffed;rent+=b.rent*shifts
 }
 const extra=routeExtras70(f,i,forecast)
 sales+=extra.sales;stock+=extra.stock
 return {sales,stock,wages,rent,net:sales-stock-wages-rent}
}
function booksValid65(g){
 const list=g.stalls65,ok=(v,n)=>Number.isSafeInteger(v)&&v>=0&&v<=n
 if(!Array.isArray(list)||list.length!==2||list[0]===list[1])return false
 let cost=0
 for(let i=0;i<2;i++){
  const f=list[i]
  if(!f||typeof f!=='object'||Array.isArray(f)||!validRoute70(f,list[1-i])||Object.keys(f).length!==9||
   ![f.owned,f.staff,f.next,f.live].every(v=>typeof v==='boolean')||
   !Number.isFinite(f.age)||f.age<0||f.age>=45||!ok(f.turns,1000000)||
   !Array.isArray(f.crew)||f.crew.length!==3)return false
  for(let k=0;k<3;k++)if(!ok(f.crew[k],Math.floor((f.turns+2-k)/3)))return false
  if(!f.owned&&(f.live||f.staff||f.next||f.age||f.turns||f.taken))return false
  if(!f.live&&(f.age||f.turns||f.staff)||!ok(f.taken,totals65(f,i).net))return false
  if(f.owned)cost+=routeCost70(f,i)
 }
 return g.spent>=cost+g.savings
}
function withdrawn65(g){return g.stalls65[0].taken+g.stalls65[1].taken}
function till65(g,i){return totals65(g.stalls65[i],i).net-g.stalls65[i].taken}
function managing65(){return mode==='arcade'&&shopId>=15&&shopId<=16&&!!streetRoom}
function shifts65(dt){
 if(album49||document.hidden||dt<=0||!Number.isFinite(dt)||mode!=='play'&&!managing65())return
 const list=game.stalls65
 let changed=false,served=0,missed=0
 for(let i=0;i<2;i++){
  const f=list[i]
  if(!f.live||f.turns>=1000000)continue
  f.age+=dt
  if(f.age+1e-8<45)continue
  f.age=Math.max(0,f.age-45)
  if(f.staff)f.crew[f.turns%3]++
  const plan=plan70(f,i)
  served+=plan.clients;missed+=plan.lost
  closeRoute70(f);f.turns++;f.staff=f.next;lockRoute70(f,i);changed=true
 }
 if(changed){
  save()
  if(managing65()){if(!streetRoom.walking)show('arcade')}
  else note(served+L(' clientes · ',' customers · ')+missed+L(' na concorrência · Caixa',' at competitors · Till')+' '+(till65(game,0)+till65(game,1))+' MT')
 }
}
function deskEntry65(){
 const total=till65(game,0)+till65(game,1)
 return btn('firm-view0',L('Meus negócios','My businesses')+' · '+(total?total+' MT':L('Sumos e costura','Juice & tailoring')),'full gold')
}
function desk65(){
 const r=streetRoom,i=shopId-15,f=game.stalls65[i],b=trade65(i)
 const money=n=>n+' MT'
 if(r.walking)return liveBar70(f)+'<div class="top60"><b>'+b.name+'</b>'+btn('firm-desk',L('Gerir','Manage'),'gold')+btn('play',L('Sair','Exit'))+'</div>'+interiorStick47()+'<div class="shopMove">'+btn('firm-desk',key('E')+L('Balcão','Counter'),'gold')+'</div>'
 const tab=(n,t)=>btn('firm-view'+n,t,n===i?'active65':'')
 const title=i?L('Casa de costura','Tailor shop'):L('Banca de sumos','Juice bar')
 const all=r.ledger,now=totals65(f,i,!all),cash=till65(game,i)
 const phase=[L('Normal','Regular'),L('Alta','High'),L('Baixa','Low')]
 const row65=(label,v)=>'<div class="bill65"><span>'+label+'</span><b>'+money(v)+'</b></div>'
 const preview=row65(L('Vendas','Sales'),now.sales)+row65(i?L('Tecidos','Fabric'):L('Fruta','Fruit'),-now.stock)+row65(L('Renda','Rent'),-now.rent)+row65(L('Salários','Wages'),-now.wages)+row65(L('Lucro','Profit'),now.net)
 const begin=!f.owned?r.confirm?
  '<p>'+L('Confirmas a compra com o saldo da partida?','Confirm purchase with game funds?')+'</p>'+btn('firm-confirm',L('Confirmar','Confirm')+' · '+money(b.price),'gold')+btn('firm-back',L('Cancelar','Cancel')):
  btn('firm-buy',L('Comprar negócio','Buy business')+' · '+money(b.price),'gold full'):
  !f.live?btn('firm-start',L('Iniciar turnos','Start shifts'),'gold full'):''
 const contract=f.owned?'<div class="crew65"><div><b>'+b.worker+' · '+money(b.wage)+'</b><small>'+L('Por turno','Per shift')+' · '+(f.live?L('Próximo','Next'):L('Equipa','Team'))+' '+(f.next?L('com apoio','staffed'):L('a solo','solo'))+'</small></div>'+btn('firm-hire',f.next?L('Dispensar','Release'):L('Contratar','Hire'))+'</div>':''
 const cashbox='<div class="crew65"><div><small>'+L('Em caixa','In till')+'</small><b>'+money(cash)+'</b></div>'+btn('firm-take',L('Recolher','Collect'),cash?'gold':'')+'</div>'
 const summary='<div class="billHead65"><strong>'+ (all?L('Acumulado','To date'):L('Turno','Shift')+' '+(f.turns+1))+'</strong><span>'+(all?f.turns+' '+L('turnos','shifts'):L('Procura','Demand')+' · '+phase[f.turns%3])+'</span></div>'
 const forecast=f.live&&!all?'<div class="period65"><progress id="period65" max="45" value="'+f.age+'"></progress><small id="clock65">'+Math.ceil(45-f.age)+' s</small></div>':''
 const invested=routeCost70(f,i)
 const details=all?row65(L('Já recolhido','Collected'),f.taken)+row65(L('Investimento','Investment'),-invested)+'<p>'+L('Resultado após a compra','After investment')+' <b>'+money(now.net-invested)+'</b></p>':
  (f.live?'':'<p>'+L('Turnos de 45 s durante a exploração ou gestão. Custos descontados nas vendas.','45 s shifts while exploring or managing. Costs come out of sales.')+'</p>')+contract+begin
 const head='<div class="firm65 '+(i?'sew65':'')+'"><header>'+tab(0,'Manga & Lima')+tab(1,'Fio de Ouro')+'</header><div class="line65"><small>'+title+'</small><b>'+money(game.coins)+'</b></div><h2>'+b.name+'</h2>'
 if(r.market)return head+marketPanel70(i,f)+'</div>'
 const route=f.owned?btn('firm-market',L('Mercado','Market')):''
 return liveBar70(f)+head+'<section>'+summary+preview+forecast+'</section>'+details+(f.live?cashbox:'')+
  '<footer>'+btn('firm-walk',L('Explorar','Explore'))+route+(f.live?btn('firm-log',all?L('Gestão','Manage'):L('Contas','Accounts')):'')+btn('play',L('Sair','Exit'))+'</footer></div>'
}
function firmAct65(a){
 if(/^invite[01]$/.test(a))return accept70(Number(a.slice(-1)))
 if(/^view[01]$/.test(a)&&(mode==='business'||managing65())){
  const id=15+Number(a.slice(-1))
  if(managing65()&&shopId===id)return
  return openStreet(id)
 }
 if(!managing65())return
 const i=shopId-15,f=game.stalls65[i],r=streetRoom
 if(a==='desk'||a==='walk'){
  by('note').className=''
  r.confirm=r.market=r.expand=false;r.ledger=false;r.walking=a==='walk'
  return show('arcade')
 }
 if(r.walking)return
 if(f.owned&&shopAction70(a,r,f,i))return
 if(a==='log'&&f.live){r.ledger=!r.ledger;return show('arcade')}
 if(a==='take'&&f.live){
  const sum=till65(game,i)
  if(!sum)return note(L('A caixa está vazia.','The till is empty.'))
  f.taken+=sum;game.coins+=sum
  chime(true);note('+'+sum+' MT')
 }else if(r.ledger)return
 else if(a==='buy'&&!f.owned){r.confirm=true;return show('arcade')}
 else if(a==='back'){r.confirm=false;return show('arcade')}
 else if(a==='confirm'&&!f.owned&&r.confirm){
  if(!charge(trade65(i).price))return
  f.owned=true;r.confirm=false;chime(true)
 }else if(a==='hire'&&f.owned)f.next=!f.next
 else if(a==='start'&&f.owned&&!f.live){f.staff=f.next;f.live=true;lockRoute70(f,i)}
 else return
 save();show('arcade')
}
function firmKey65(e){
 const k=e.code,r=streetRoom
 if(r.walking&&['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)){
  keys.add(k);e.preventDefault();return
 }
 if(k==='Escape'||k==='KeyE'&&r.walking){
  e.preventDefault();if(e.repeat)return
  if(r.walking)return firmAct65('desk')
  if(r.expand)return firmAct65('cancel')
  if(r.market)return firmAct65('market')
  if(r.confirm)return firmAct65('back')
  if(r.ledger)return firmAct65('log')
  save();show('play')
 }
}
// The shop floor is a separate scene. Batch the structure and curved stock
// once per visit. The customer pool stays inside this scene.
function enter65(i){
 const {root,cam}=smallStage(0xffd499),sew=i===1
 const r=streetRoom={root,cam,seek:-1,walking:false,ledger:false,confirm:false,tags:[],actors:[],last:-1}
 const wall=sew?0x204454:0x056866,trim=sew?0xea735b:0xffb323,ivory=0xffedc6
 const deep=sew?0x112f45:0x064043,cedar=0x753a29,honey=0xdf8541,coal=0x242b31
 const palette=sew?[0xe8a337,0x189990,0x88315b,0xe85337,0x264c84,0xeed2ad]:[0xffad0b,0xc4c42b,0xef6421,0x74a33b,0xe32f20,0xf2ca52]
 shopX=2.03;shopZ=3.72;root.children[0].intensity=1.55;root.children[1].intensity=1.73
 root.children[1].position.set(6,8,4)
 const pos=[],rgb=[],tint=new T.Color()
 function shape(x,y,z,rx,ry,rz,c,round=true,n=10){
  const rows=round?6:3
  function ring(k,j){
   const a=k*2*pi/n,v=j/rows
   const d=round?sin(v*pi):j===0||j===3?0:1
   return [x+rx*d*cos(a),y+ry*(round?-cos(pi*v):j<2?-1:1),z+rz*d*sin(a)]
  }
  tint.set(c)
  for(let j=0;j<rows;j++)for(let k=0;k<n;k++){
   const a=ring(k,j),b=ring(k+1,j),l=ring(k,j+1),h=ring(k+1,j+1)
   for(const p of [a,l,b,l,h,b]){pos.push(...p);rgb.push(tint.r,tint.g,tint.b)}
  }
 }
 function board(x,y,z,w,h,title,sub,price=false){
  const el=document.createElement('canvas');el.width=1024;el.height=320
  const c=el.getContext('2d')
  c.fillStyle=price?'#152f33':sew?'#132f46':'#074d48';c.fillRect(0,0,1024,320)
  c.strokeStyle=sew?'#f99572':'#ffc053';c.lineWidth=7;c.strokeRect(12,12,1000,296)
  c.textAlign='center';c.fillStyle='#fff0c5';c.font='bold 112px Georgia, serif';c.fillText(title,512,156,932)
  c.font='bold 44px Segoe UI, sans-serif';c.fillStyle=c.strokeStyle;c.fillText(sub,512,244,926)
  const tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;r.tags.push(tex)
  const sign=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}))
  sign.position.set(x,y,z);root.add(sign)
 }
 // Glazed floor, rafters, brass trim and a sunlit view onto the arcade.
 b(0,-.18,.3,16,.28,14,cedar)
 for(let x=-8;x<=8;x++)for(let z=-6;z<=7;z++){
  b(x,-.054,z,.988,.098,.988,(x+z)%2?0xe7a768:0xffd498)
  if(Math.abs(x)<4&&z>=0&&z%2===0)b(x,.001,z,.216,.012,.216,(x+z)%2?wall:trim,.785)
 }
 b(0,3,-4.33,14,6.1,.3,wall)
 for(const s of [-1,1]){
  b(s*6.81,3,.9,.32,6,11,ivory);b(s*6.61,.74,.9,.22,1.48,11,deep)
  for(let k=0;k<3;k++){
   const z=-2.64+3.3*k
   b(s*6.61,3.24,z,.15,3,2.8,cedar)
   b(s*6.51,3.24,z,.09,2.74,2.55,0x93d9de)
   for(let h=-2;h<=2;h++)b(s*6.38,3.04+.49*h,z,.23,.067,2.73,ivory,0,.39*s)
   b(s*6.41,3.24,z,.14,2.89,.088,honey)
  }
  b(s*6.3,2.84,-3.7,.27,5.7,.37,cedar)
  b(s*6.26,4.76,-3.72,2.11,.18,.22,cedar,0,s*.75)
  for(let z of [-3.5,.2,4.2])b(0,5.6,z,14,.37,.28,cedar)
 }
 for(let k=-9;k<=9;k++)b(k*.76,5.94,.6,.751,.26,11,k%2?0xb76437:0x9d4c2b)
 for(let j=-13;j<=13;j++){
  const x=j*.47
  b(x,5.1,-4.08,.28,.28,.08,j%2?trim:ivory,0,pi/4)
  b(x,5.1,-4.01,.114,.114,.08,wall,0,pi/4)
 }
 board(0,3.76,-4.02,5.6,1.52,trade65(i).name,sew?L('CAPULANA   •   CORTE   •   COSTURA','FABRIC   •   CUT   •   STITCH'):L('FRUTA FRESCA   •   SUMOS NATURAIS','FRESH FRUIT   •   NATURAL JUICE'))
 for(const s of [-1,1]){
  const a=4.38*s
  b(a,2.19,-3.98,2.84,4.18,.27,deep)
  for(let k=0;k<5;k++){
   b(a,.54+k*.845,-3.63,2.98,.107,.89,honey)
   for(let j=-2;j<=2;j++){
    const x=a+j*.51,y=.96+k*.845,c=palette[(j+8+k+(s>0?2:0))%6]
    if(sew){
     for(let l=0;l<3;l++)b(x,y-.25+.18*l,-3.63,.475,.16,.63,l===1?ivory:c)
     b(x,y-.069,-3.3,.104,.51,.042,trim)
    }else{
     shape(x,y-.04,-3.56,.172,.31,.17,c,false)
     shape(x,y+.23,-3.56,.087,.113,.083,ivory,false)
     b(x,y-.04,-3.39,.196,.18,.036,ivory)
    }
   }
  }
  // Brass pendants with curved shades.
  const x=3.16*s
  b(x,4.74,-1.49,.041,1.86,.041,coal)
  shape(x,3.93,-1.49,.169,.139,.169,trim,false)
  shape(x,3.73,-1.49,.43,.21,.43,deep)
  shape(x,3.65,-1.49,.44,.051,.44,trim,false)
  shape(x,3.54,-1.49,.18,.153,.18,0xffef9a)
  b(s*3.26,.04,2.76,.073,.014,5.46,wall)
 }
 for(let k=-5;k<=5;k++)b(k*.39,1.14,-4.06,.315,2.29,.11,k%2?deep:cedar)
 // Counter with an inlaid front and a brass kickplate.
 b(0,.57,-.77,9.7,1.17,1.34,deep);b(0,1.19,-.77,9.91,.155,1.59,cedar)
 b(0,1.282,-.77,9.97,.048,1.61,honey);b(0,.112,-.063,9.61,.063,.061,trim)
 for(let j=-10;j<=10;j++){
  const x=j*.45
  b(x,.63,-.076,.413,.88,.083,j%2?deep:wall)
  b(x,.63,-.021,.228,.228,.05,j%2?trim:ivory,0,pi/4)
  b(x,.63,.014,.114,.114,.033,j%2?wall:cedar,0,pi/4)
 }
 contactPatch38(root,12.3,3.8).position.set(0,.022,-.59)
 if(!sew){
  for(let j=0;j<4;j++){
   const x=j<2?-3.89+j*1.21:1.16+(j-2)*1.21
   for(let k=0;k<3;k++)b(x,1.38+k*.104,-.168,1.148,.088,.06,cedar)
   for(let k of [-1,1])b(x+k*.534,1.51,-.671,.083,.395,1.09,honey)
   for(let k=0;k<3;k++)for(let a=-1;a<=1;a++){
    const px=x+a*.324,pz=-.98+.32*k
    shape(px,1.616+.025*cos(a*8+j),pz,.165,.184,.162,palette[j])
    if(k===2)b(px,1.8,pz,.137,.046,.074,0x246733,0,.5)
   }
   for(let a=0;a<2;a++)shape(x-.14+a*.31,1.874,-.79,.173,.18,.168,palette[j])
  }
  for(let n=0;n<3;n++){
   const x=3.37+n*.45
   shape(x,1.77,-.7,.205,.44,.205,palette[n+1],false)
   shape(x,2.22,-.7,.21,.045,.21,ivory,false)
   b(x+.033,2.36,-.7,.035,.29,.042,0xe54a27,0,-.21)
  }
 }else{
  for(let j=0;j<7;j++){
   const x=-4.22+j*.44,y=1.81+.16*sin(j*4.2)
   shape(x,y,-.86,.206,y-1.3,.206,palette[j%6],false,14)
   shape(x,y*2-1.28,-.86,.09,.04,.09,cedar,false)
   for(let k=0;k<3;k++)b(x,1.49+k*.26,-.65,.118,.118,.04,ivory,0,pi/4)
  }
  // Treadle head, flywheel, needle and a striped cloth draped over the table.
  b(1.68,1.389,-.72,1.82,.126,.77,coal)
  b(2.26,1.73,-.83,.33,.69,.39,coal)
  b(1.713,2.069,-.83,1.41,.29,.35,coal);b(1.13,1.941,-.83,.28,.49,.34,coal)
  b(1.13,1.61,-.83,.032,.29,.032,ivory);b(1.663,2.072,-.644,.74,.044,.033,trim)
  shape(2.28,1.905,-.6,.245,.245,.09,honey)
  shape(2.28,1.905,-.55,.165,.165,.09,coal)
  for(let k=0;k<11;k++){
   const x=3.04+.123*k,c=[trim,deep,0x167e91,ivory][k%4]
   b(x,1.33,-.52,.127,.043,1.15,c);b(x,.91,.07,.127,.879,.05,c)
  }
 }
 for(let side of [-1,1]){
  const x=5.36*side
  shape(x,.46,-.79,.418,.454,.42,0xa94622,false)
  shape(x,.88,-.79,.466,.069,.46,honey,false)
  for(let k=-3;k<=3;k++){
   const y=1.79-.106*Math.abs(k)
   b(x+.16*k,y,-.78+.07*k,.093,1.78,.093,0x43843b,0,-k*.196)
   b(x+.286*k,y+.449,-.78+.07*k,.244,1.18,.099,k%2?0x468c3d:0x70b94f,0,-k*.28)
  }
 }
 flush(root,mat,false)
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geometry.computeVertexNormals()
 root.add(new T.Mesh(geometry,new T.MeshLambertMaterial({vertexColors:true})))
 for(let j=0;j<2;j++){
  const p=j?avatar({skin:i?2:3,shirt:i?1:3,hair:i?0:1,model:i?0:1},'visitor'):avatar(game)
  root.add(p.root,p.shade);p.shade.visible=false
  if(quality){
   p.body.traverse(o=>{if(o.isMesh)o.visible=false})
   p.skin50=figure50(p);p.body.userData.styled50=true
  }
  if(!j)p.root.rotation.y=pi
  r.actors.push(p)
 }
 fitMarket70(r,i)
 show('arcade')
}
function frameFirm65(dt){
 const r=streetRoom,f=game.stalls65[shopId-15],cam=r.cam,aspect=camera.aspect
 const staffed=f.live?f.staff:f.next,walk=r.walking,t=performance.now()*.001
 const vertical=aspect<1.16
 const cycle=customers70(r,f,shopId-15,dt)
 if(walk){
  const [a,h]=roomInput47(),px=shopX,pz=shopZ
  shopX=clamp(shopX+h*dt*3.9,-5.75,5.75);shopZ=clamp(shopZ-a*dt*3.9,.53,5.32)
  if(f.route.built&&shopX>3.74&&shopZ<3.07){if(px<=3.74)shopX=3.74;else shopZ=3.07}
  const d=shopStride47(px,pz),p=r.actors[0]
  p.root.position.set(shopX,0,shopZ)
  p.root.rotation.y=faceSmooth(p.root.rotation.y,d>.0001?Math.atan2(shopX-px,shopZ-pz):pi,-Math.expm1(-dt*15))
  p.pose(shopWalk,dt?Math.min(1,d/(3.9*dt)):0,0,0,t)
  if(p.skin50)gesture56(p,false)
 }
 for(let j=0;j<2;j++){
  const p=r.actors[j]
  p.root.visible=j?staffed:walk||!staffed
  if(!p.root.visible||!j&&walk)continue
  p.root.position.set(-.38+cycle.x,.19,-1.84);p.root.rotation.y=cycle.yaw+.09*sin(t*.85)
  p.pose(cycle.step,cycle.move,0,0,t,7,false)
  p.head.rotation.y=.155*sin(t*.92);p.elbows[0].rotation.x=-.89+.14*sin(t*1.81)
  p.arms[1].rotation.x=-.38;p.elbows[1].rotation.x=-.93-.13*cos(t*1.65)
  p.arms[0].rotation.x=-.26-.96*cycle.reach;p.head.rotation.y+=.26*cycle.reach
  if(p.skin50)gesture56(p,false)
 }
 cam.aspect=aspect
 if(walk){
  cam.clearViewOffset();cam.aspect=aspect
  cam.position.set(shopX*.64,3.22+.19*shopZ,6.64+.65*shopZ+Math.max(0,1/aspect-1)*2)
  cam.lookAt(shopX*(vertical?.42:.77),1.46,-1.03)
 }else{
  cam.position.set(f.live?1.05:1.29,f.live?3.31:2.54,vertical?Math.max(6.5,(f.live?6.34:5.2)/aspect):Math.max(f.live?6.55:5.53,9.08/aspect))
  cam.lookAt(-.26,f.live?1.77:2.06,-1.49)
  cam.setViewOffset(aspect,1,vertical?0:.208*aspect,vertical?(f.live?.222:.274):0,aspect,1)
 }
 cam.updateProjectionMatrix()
 renderer.render(r.root,cam)
 if(!walk&&f.live&&r.last!==Math.floor(f.age)){
  r.last=Math.floor(f.age)
  const bar=by('period65'),clock=by('clock65')
  if(bar)bar.value=f.age
  if(clock)clock.textContent=Math.ceil(45-f.age)+' s'
 }
}
