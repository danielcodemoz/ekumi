// Route decisions are locked for 45 s. Old saves use the open market.
// Keep bounded counts by demand phase instead of appending receipts to a save.
function newRoute70(){
 return {local:false,next:false,built:false,wide:false,link:false,guest:-1,invite:-1,look:-1,reserved:-1,localTurns:[0,0,0],wideTurns:0,links:0,visits:0}
}
function validRoute70(f,other){
 if(f.route===undefined)f.route=newRoute70()
 const m=f.route,ok=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max
 if(!m||typeof m!=='object'||Array.isArray(m)||Object.keys(m).length!==13||
   ![m.local,m.next,m.built,m.wide,m.link].every(x=>typeof x==='boolean')||
   typeof m.guest!=='number'||typeof m.invite!=='number'||!ok(m.guest+1,24)||!ok(m.invite+1,24)||
   !Number.isInteger(m.look)||!Number.isInteger(m.reserved)||!ok(m.look+1,24)||!ok(m.reserved+1,24)||
   (m.guest<0)!==(m.look<0)||(m.invite<0)!==(m.reserved<0)||m.guest>=0&&m.guest===other?.route?.guest||
   !Array.isArray(m.localTurns)||m.localTurns.length!==3||
   !ok(m.wideTurns,f.turns)||!ok(m.links,m.wideTurns)||!ok(m.visits,f.turns))return false
 for(let k=0;k<3;k++)if(!ok(m.localTurns[k],Math.floor((f.turns+2-k)/3)))return false
 if(!f.owned&&(m.next||m.built)||!f.live&&(m.wide||m.local||m.link||m.guest>=0||m.invite>=0))return false
 return !((m.wide&&!m.built)||(m.wideTurns&&!m.wide)||(m.link||m.links)&&(!m.wide||!other?.live)||
   (m.invite>=0&&(m.invite===other?.route?.invite||m.invite===m.guest||m.invite===other?.route?.guest)))
}
function market70(i){
 return i?{local:'Tecelãs de Nampula',rival:'Ponto Certo',price:110,unit:21,cost:8,premium:7}:
 {local:'Pomar da Beira',rival:'Brisa Tropical',price:75,unit:14,cost:5,premium:5}
}
function routeCost70(f,i){
 return trade65(i).price+(f.route.built?market70(i).price:0)
}
function lockRoute70(f,i){
 const m=f.route
 m.local=m.next;m.wide=m.built;m.link=m.wide&&game.stalls65[1-i].live
 m.guest=m.invite;m.look=m.reserved;m.reserved=m.invite=-1
}
function closeRoute70(f){
 const m=f.route
 if(m.local)m.localTurns[f.turns%3]++
 if(m.wide)m.wideTurns++
 if(m.link)m.links++
 if(m.guest>=0)m.visits++
}
function routeExtras70(f,i,forecast){
 const m=f.route,b=market70(i),k=f.turns%3
 const contracts=forecast?Number(f.live?m.local:m.next):m.localTurns[0]+m.localTurns[1]+m.localTurns[2]
 const extra=forecast?contracts*Number(k!==2)+Number(f.live?m.wide:m.built)+Number(f.live?m.link:m.built&&game.stalls65[1-i].live)+Number(m.guest>=0):
  m.localTurns[0]+m.localTurns[1]+m.wideTurns+m.links+m.visits
 return {sales:b.unit*extra,stock:b.cost*extra+b.premium*contracts}
}
function plan70(f,i,ahead=false){
 const m=f.route,k=f.turns%3,other=game.stalls65[1-i],next=ahead||!f.live
 const wide=next?m.built:m.wide,link=next?wide&&other.live:m.link
 const local=next?m.next:m.local,guest=next?m.invite:m.guest
 const base=[2,3,1][k]+Number(next?f.next:f.staff)
 const won=Number(wide)+Number(k!==2&&local)
 const lost=1+Number(k!==2)-won,clients=base+won+Number(link)+Number(guest>=0)
 return {clients,lost,link,local,guest,base,wide,k}
}
function preview70(f,i){
 const m=f.route
 return {...f,turns:f.turns+Number(f.live),staff:f.next,live:true,
  route:{...m,wide:m.built,local:m.next,link:m.built&&game.stalls65[1-i].live,guest:m.invite}}
}
function inviteSlot70(p){
 if(!p?.day?.met48||!cityPeople.includes(p)||p.corner40||trustScore()<35)return -1
 const id=streetNames18.indexOf(p.day.name)
 if(id<0||game.stalls65.some(f=>f.route.guest===id||f.route.invite===id))return -1
 return id
}
function invitations70(p){
 if(inviteSlot70(p)<0)return ''
 return game.stalls65.map((f,i)=>f.live&&f.route.invite<0?
  btn('firm-invite'+i,L('Convidar para ','Invite to ')+trade65(i).name,'full'):'').join('')
}
function accept70(i){
 if(mode!=='streetChat')return
 const id=inviteSlot70(speaker),f=game.stalls65[i]
 if(id<0||!f.live||f.route.invite!==-1)return
 f.route.invite=id;f.route.reserved=cityPeople.indexOf(speaker);save();show('play')
 note(streetNames18[id]+L(' vai ao próximo turno · ',' will visit next shift · ')+trade65(i).name)
}
function shopAction70(a,r,f,i){
 const m=f.route
 if(a==='market'){
  r.market=!r.market;r.expand=r.ledger=r.confirm=false
 }else if(!r.market)return false
 else if(a==='supply0'||a==='supply1'){
  m.next=a==='supply1';r.expand=false;save()
 }else if(a==='extend'&&!m.built)r.expand=true
 else if(a==='cancel')r.expand=false
 else if(a==='build'&&!m.built&&r.expand){
  if(!charge(market70(i).price))return true
  m.built=true;r.expand=false;chime(true);save()
 }else return true
 show('arcade')
 return true
}
function marketPanel70(i,f){
 const m=f.route,r=streetRoom,b=market70(i),pf=preview70(f,i)
 const plan=plan70(pf,i),proj=totals65(pf,i,true),profit=proj.net
 const label=(txt,v)=>'<div class="bill65"><span>'+txt+'</span><b>'+v+'</b></div>'
 const cost=b.price+' MT'
 const growth=m.built?'<div class="ready70">'+L('Expositor instalado','Display installed')+' · '+(plan.link?L('Parceria activa','Partner linked'):L('Abre a outra loja para trocar clientes.','Open the other shop for referrals.'))+'</div>':
  r.expand?'<div class="pair70">'+btn('firm-build',L('Confirmar','Confirm')+' · '+cost,'gold')+btn('firm-cancel',L('Cancelar','Cancel'))+'</div>':
   btn('firm-extend',L('Instalar expositor','Install display')+' · '+cost,'full gold')
 return '<div class="route70"><div class="line65"><small>'+L('Fornecedor','Supplier')+'</small><b>'+L('Turno ','Shift ')+(pf.turns+1)+'</b></div>'+
  '<div class="pair70">'+btn('firm-supply0',L('Mercado','Market'),!m.next?'active65':'')+btn('firm-supply1',b.local,m.next?'active65':'')+'</div>'+
  '<p>'+L('O fornecedor local cobra mais ','Local supply adds ')+b.premium+L(' MT por turno e atrai um cliente extra com procura normal ou alta.',' MT per shift and wins one customer in regular or high demand.')+'</p>'+
  '<section><div class="billHead65"><strong>'+L('Previsão','Forecast')+'</strong><span>'+[L('Normal','Regular'),L('Alta','High'),L('Baixa','Low')][plan.k]+'</span></div>'+
  label(L('Clientes na loja','Customers here'),plan.clients)+label(L('Concorrente · ','Rival · ')+b.rival,plan.lost)+
  label(L('Convite','Invitation'),plan.guest>=0?streetNames18[plan.guest]:'—')+
  label(L('Da outra loja','From partner'),plan.link?'1':'0')+label(L('Lucro','Profit'),profit+' MT')+'</section>'+
  '<p>'+(m.built?L('Cumprimenta um morador e volta a falar com ele para o convidar.','Greet a resident and speak again to invite them.'):L('O expositor atrai um cliente por turno e outro quando a segunda loja está em actividade.','A display wins one customer per shift and a further referral when both shops are running.'))+'</p>'+
  growth+'<footer>'+btn('firm-market',L('Voltar à gestão','Back to desk'))+btn('play',L('Sair','Exit'))+'</footer></div>'
}

// Three reusable customer rigs. No shop object is inserted into the town scene.
function fitMarket70(r,i){
 const stand=r.stand=group(r.root,4.93,0,1.75),trim=i?0xff8364:0xfdb534,deep=i?0x173d51:0x00685f
 for(let s of [-1,1]){
  b(.82*s,1.28,0,.081,2.58,.09,0x71372e)
  b(.79*s,.46,0,.12,.92,.9,0xa1502d)
 }
 b(0,.46,0,1.64,.91,.85,deep);b(0,.94,0,1.99,.12,1.04,0xe99447)
 for(let k=-3;k<=3;k++){
  const c=k%2?0xffebbb:trim
  b(k*.3,2.66,0,.301,.095,1.57,c,0,0,.18);b(k*.3,2.4,.74,.301,.32,.09,c)
  b(k*.235,.47,.433,.13,.13,.026,c,0,pi/4)
  for(let n=0;n<2;n++){
   const y=1.12+(i?n*.21:0),z=i?0:n*.4-.23,col=[trim,0xe14346,0x00a0a3,0xffd88c][(k+4+n)%4]
   b(k*.227,y,z,.192,i?.198:.31,i?.72:.22,col)
   b(k*.227,y+.035,z,.202,.067,i?.73:.23,0xffe1a1)
   if(!i)b(k*.227,y+.19,z,.096,.097,.105,deep)
  }
 }
 flush(stand,mat,false);contactPatch38(stand,2.92,1.94)
 stand.visible=false
 r.queue=[];r.round=-1
 r.tender=group(r.root,-.37,1.48,-.27)
 if(i){
  for(let j=0;j<3;j++)b(0,-.13+.082*j,0,.47,.078,.33,[deep,trim,0xffdc9e][j])
  b(0,-.045,0,.067,.265,.35,0xffe5bc)
 }else{
  b(0,0,0,.19,.32,.19,0xff9323);b(0,0,0,.2,.105,.2,0xffecc7)
  b(0,.16,0,.212,.036,.212,deep);b(.035,.23,0,.025,.19,.025,0xff5451,0,.23)
 }
 flush(r.tender,mat,false);r.tender.visible=false
}
function buyer70(r,id,shirt,look){
 const model=roster57[id]
 const p=avatar({skin:(id*5+1)%6,hair:model?1+id%3:0,shirt,model},'visitor')
 p.day={name:streetNames18[id]};p.market70=look<0;p.look70=look
 if(look>=0)p.root.scale.setScalar(.89+.038*(look%5))
 r.root.add(p.root,p.shade);p.shade.visible=false
 if(quality){
  p.body.traverse(o=>{if(o.isMesh)o.visible=false})
  p.skin50=figure50(p);p.body.userData.styled50=true
 }
 p.contact=contactPatch38(r.root,1.19,.78)
 p.id70=id
 return p
}
function liveBar70(f){
 if(!f.live)return ''
 return '<aside class="trade70'+(streetRoom.walking?' walking70':'')+'"><span class="dot70"></span><div><strong id="who70"></strong><small id="sale70"></small></div><b id="count70"></b></aside>'
}
function schedule70(r,f,i){
 const plan=plan70(f,i),n=plan.clients,step=39/n
 const slots=Math.min(3,n-Number(plan.guest>=0))
 // A named invitation always leads the next service. Hold on to three locals.
 const ids=i?[7,12,1]:[4,5,9]
 if(plan.guest>=0){
  const old=ids.indexOf(plan.guest)
  if(old>=0)ids[old]=15
  ids[slots]=plan.guest
 }
 for(let h=0;h<slots+Number(plan.guest>=0);h++){
  const old=r.queue[h]
  const look=h===slots?f.route.look:-1
  if(old?.id70===ids[h]&&old.look70===look)continue
  if(old){
   // Never dispose the shared shadow or fabric material of a street character.
   old.root.traverse(o=>{
    if(o.isInstancedMesh)o.dispose()
    if(o.isSkinnedMesh){o.skeleton.dispose();o.geometry.dispose()}
   })
   old.root.removeFromParent();old.shade.removeFromParent()
   old.contact.removeFromParent();old.contact.geometry.dispose()
  }
  r.queue[h]=buyer70(r,ids[h],look>=0?(look+2)%4:[1,0,3,2][h],look)
 }
 const gross=totals65(f,i,true).sales,unit=market70(i).unit
 const normal=gross-(n-plan.base)*unit,first=Number(plan.guest>=0)
 const tickets=[]
 for(let j=0;j<n;j++){
  const k=j-first
  const price=k<0||k>=plan.base?unit:Math.floor((k+1)*normal/plan.base)-Math.floor(k*normal/plan.base)
  const start=3.4+Math.max(0,step-5)*.47+j*step,end=start+Math.min(4.6,step*.58)
  tickets.push({start,end,price,index:k<0?slots:k%slots})
 }
 r.round=f.turns;r.tickets=tickets;r.forecast=plan;r.receipt=''
}
function customers70(r,f,i,dt){
 r.stand.visible=f.route.built
 if(!f.live)return {x:0,move:0,yaw:0,step:0,reach:0}
 if(r.round!==f.turns)schedule70(r,f,i)
 const age=f.age,ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}
 const n=r.tickets.length
 let done=0,sum=0,at=null,reach=0
 for(const p of r.queue)p.root.visible=p.contact.visible=false
 r.tender.visible=false
 for(let j=0;j<n;j++){
  const ticket=r.tickets[j],{start,end,index,price}=ticket
  const p=r.queue[index],a=age-start,d=age-end
  if(d>=0){done++;sum+=price}
  if(a< -(j===0?3.4:7.5)||d>3.6)continue
  const waiting=j>0&&a< -2.35
  const approach=clamp(1+a/(j===0?3.4:2.35),0,1),exit=clamp(d/3.6,0,1)
  const line=clamp((a+7.5)/3.3,0,1)
  const off=j===0?0:1-approach
  const x=-.52-(j===0?1.77:1.25)*(1-approach)+2.28*ease(exit*1.98)
  const z=.75+(j===0?5.97*(1-approach):1.45*off+4.65*(1-line))+6.08*exit*exit
  const walk=waiting?line<1?1:0:a<0||d>0?1:0
  const angle=d>0?1.55*(1-ease(exit*1.52)):waiting?pi-ease(line)*.91:a<0?(j===0?2.85:2.23)+ease(approach)*.72:pi-.14
  p.root.visible=p.contact.visible=true
  p.root.position.set(x,.01,z);p.root.rotation.y=angle;p.contact.position.set(x,.016,z)
  p.pose((age+j)*8.25,walk,0,0,age,7,a>=0&&d<-.6)
  if(!walk)p.head.rotation.y=.15*sin(2*age)
  if(a>=0&&d<0){
   at=ticket;reach=ease(a*1.8)*ease(-d*1.7)
   p.arms[1].rotation.x=-.89*reach;p.elbows[1].rotation.x=-1.18*reach
   r.tender.visible=reach>.38;r.tender.position.z=-.58+.54*ease(1+d/1.46)
  }
  if(p.skin50)gesture56(p,false)
 }
 const who=by('who70'),sale=by('sale70'),count=by('count70')
 const stamp=done*2+Number(!!at)
 if(who&&sale&&count&&(r.receipt!==stamp||r.who!==who)){
  r.who=who;r.receipt=stamp
  const plan=r.forecast
  const next=r.tickets[done],name=next?streetNames18[r.queue[next.index].id70]:''
  const caption=done===0&&plan.guest>=0?L('Convite','Guest'):done===n-1&&plan.link?trade65(1-i).name:i?L('Capulana','Fabric'):L('Sumo fresco','Fresh juice')
  who.textContent=at?name+' · '+caption:next?L('A seguir · ','Next · ')+name:L('Balcão livre','Counter clear')
  sale.textContent=at?L('Pedido de ','Order for ')+at.price+' MT':(plan.local?market70(i).local:L('Mercado','Market'))+' · '+sum+' MT'
  count.textContent=done+' / '+n
 }
 // Walk to the shelf between orders, face the till and pass over the goods.
 const prev=done?r.tickets[done-1].end:0,next=done<n?r.tickets[done].start:45
 const u=at?0:clamp((age-prev)/Math.max(.01,next-prev),0,1)
 const amp=Math.min(1,(next-prev)/4.6),turn=sin(pi*u)**2
 return {x:-1.53*turn*amp,move:Math.abs(sin(2*pi*u))*amp,yaw:-1.45*sin(2*pi*u)*amp,
  step:turn*amp*8,reach}
}
