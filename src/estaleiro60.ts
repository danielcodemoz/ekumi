// Maré Viva. Only completed deliveries, acquired timber and fitted boards
// are saved. A walk, offer or tool position can always be cancelled.
function defaults60(){return {boats60:0,clients60:0,boards60:-1,bonus60:0}}
function coops60(g){return (g.clients60&1)+((g.clients60>>1)&1)+((g.clients60>>2)&1)}
function fishPrice60(g){return 60+5*coops60(g)}
function service60(g){return 45-5*(g.boats60-coops60(g))}
function revenue60(g){return 95*g.boats60-35*coops60(g)+g.bonus60}
function valid60(g){
 const ok=(v,lo,hi)=>Number.isSafeInteger(v)&&v>=lo&&v<=hi
 return ok(g.boats60,0,3)&&ok(g.clients60,0,(1<<g.boats60)-1)&&
  ok(g.boards60,-1,g.boats60===3?-1:3)&&ok(g.bonus60,0,5*g.catchCount*coops60(g))&&g.bonus60%5===0
}
function boatName60(){return ['Andorinha','Lua Nova','Bons Ventos','Maré Viva'][game.boats60]}
function goal60(){
 const g=game
 if(g.boats60===3)return L('Os três barcos já navegam.','All three boats are sailing.')
 if(g.boards60<0&&mode==='arcade'&&shopId===14)return L('Volta ao estaleiro para reparar o próximo barco.','Return to the boatyard for the next boat.')
 if(g.boards60<0)return L('Vai à bancada buscar madeira.','Get timber at the bench.')
 if(g.boards60<3)return L('Repara o casco','Mend the hull')+' · '+g.boards60+'/3'
 return shopId===14&&mode==='arcade'?L('Escolhe a quem entregar o barco.','Choose who gets the boat.'):L('Leva o barco à lota.','Take the boat to the fish market.')
}
function prices60(){
 return L('Peixe','Fish')+' '+fishPrice60(game)+' MT   ·   '+L('Revisão','Service')+' '+service60(game)+' MT'
}
function record60(){
 const g=game
 return '<div class="ledger60">'+[0,1,2].map((i)=>'<span>'+['Andorinha','Lua Nova','Bons Ventos'][i]+'<b>'+(i<g.boats60?(g.clients60&(1<<i)?L('Pesca','Fishery'):L('Carga','Freight')):i===g.boats60?L('Em curso','In progress'):'—')+'</b></span>').join('')+'</div>'
}
function entry60(){
 return btn('dock-enter','⚓  '+L('Estaleiro · Maré Viva','Maré Viva · Boatyard')+'  ·  '+game.boats60+'/3','full gold')
}
const dockStops60=[[-4.45,.67],[0,.67],[4.45,.67]]
function near60(){
 return dockStops60.findIndex(([x,z])=>Math.hypot(shopX-x,shopZ-z)<1.18)
}
function align60(r){
 const [x,y]=mark60(game.boats60,game.boards60)
 return r.x===x&&r.y===y
}
function mark60(job,n){
 return [[[-3,1],[2,0],[0,2]],[[3,2],[-2,0],[1,1]],[[-1,0],[3,1],[-3,2]]][job][n]
}
function dockHud60(){
 const r=streetRoom,g=game,market=shopId===14
 const back=btn('dock-back',L('Voltar','Back'))
 const card=(title,body)=>'<div class="dim"></div>'+panel(title,body+back)
 if(r.page==='timber')return card('Ana  ·  '+boatName60(),'<p>'+[
  L('A maré arrancou três tábuas à Andorinha. Podes aproveitar madeira velha ou trazer um par de tábuas novas.','The tide tore three planks off Andorinha. Salvage wood or bring a pair of fresh boards.'),
  L('A Lua Nova encalhou no banco de areia. As três aberturas estão noutros pontos do casco.','Lua Nova ran aground on a sandbank. This hull has three different gaps.'),
  L('É o último barco antes da monção. Quem ficar com ele vai poder abrir uma nova rota.','The last boat before the monsoon. Its crew will be able to open another route.')
 ][g.boats60]+'</p><p class="mini">'+money()+' · '+L('Madeira','Timber')+' × '+g.wood+'</p>'+
 btn('dock-saw',L('Cortar sobras · Grátis','Cut offcuts · Free'),'full gold')+
 btn('dock-stock',L('Usar 2 madeiras da mochila','Use 2 timber from bag'),'full')+
 btn('dock-buy',L('Comprar tábuas · 20 MT','Buy planks · 20 MT'),'full'))
 if(r.page==='saw')return '<div class="task60"><b>'+L('Corta quando o cursor entrar na zona verde.','Cut when the pointer enters the green zone.')+'</b><div class="saw60"><i id="blade60"></i></div>'+btn('dock-cut',key('E')+L('Cortar','Cut'),'gold')+back+'</div>'
 if(r.page==='fit'){
  const [x,y]=mark60(g.boats60,g.boards60),dx=x-r.x,dy=y-r.y
  const aligned=align60(r)
  const hint=aligned?L('Encaixe certo','Aligned'):[dx?(dx>0?'→ ':'← ')+Math.abs(dx):'',dy?(dy>0?'↑ ':'↓ ')+Math.abs(dy):''].join('  ')
  return '<div class="guide60"><b>'+boatName60()+'  ·  '+(g.boards60+1)+'/3</b> '+L('Leva a tábua até ao contorno dourado.','Move the board into the gold outline.')+'</div><div class="task60"><div aria-live="polite">'+hint+'</div><div class="tools60">'+
    ['←','↑','↓','→'].map((d,i)=>btn('dock-shift'+i,d)).join('')+btn('dock-fix',key('E')+L('Fixar','Fit'),aligned?'gold':'')+back+'</div></div>'
 }
 if(r.page==='offer'){
  const fish=r.other===0
  const reply=fish?[
   L('Com a Andorinha, voltamos a lançar as redes antes do nascer do sol.','With Andorinha we can cast our nets before dawn again.'),
   L('A Lua Nova chega às águas rasas onde os nossos barcos maiores encalham.','Lua Nova can reach shallows where our larger boats run aground.'),
   L('Com o Bons Ventos, as aprendizes da cooperativa vão ter barco próprio.','With Bons Ventos, our apprentices will have a boat of their own.')
  ]:[
   L('A Andorinha pode levar os primeiros caixotes de fruta antes que o calor aperte.','Andorinha can carry the first fruit crates before the heat sets in.'),
   L('Com a Lua Nova, entregamos as peças da oficina mesmo na maré baixa.','With Lua Nova we can deliver spare parts even at low tide.'),
   L('O Bons Ventos vai levar os livros da escola até à outra margem.','Bons Ventos will carry schoolbooks across the bay.')
  ]
  const offer=fish?L('Cada peixe que venderes daqui em diante vale mais 5 MT.','Every fish you sell from now on earns 5 MT more.'):L('As próximas revisões da tua frota ficam 5 MT mais baratas.','Future vehicle servicing costs 5 MT less.')
  return card(fish?L('Zita · Cooperativa de pesca','Zita · Fishing co-op'):L('Ivo · Transporte de carga','Ivo · Freight'),'<h2>'+boatName60()+' · +'+(fish?60:95)+' MT</h2><p>'+reply[g.boats60]+'</p><p>'+offer+'</p><p>'+prices60()+' → '+(fish?L('Peixe','Fish')+' '+(fishPrice60(g)+5):L('Revisão','Service')+' '+(service60(g)-5))+' MT</p><p class="mini">'+L('A entrega é definitiva. Podes voltar para comparar as duas propostas.','Delivery is final. Go back to compare both offers.')+'</p>'+btn('dock-sell',L('Confirmar entrega','Confirm delivery'),'gold full'))
 }
 if(r.page==='receipt'||r.page==='ledger'){
  const paid=r.page==='receipt'
  return card(paid?L('Entrega concluída','Boat delivered')+' · +'+(r.other===0?60:95)+' MT':L('Livro da lota','Market log'),'<p>'+money()+' · '+prices60()+'</p>'+record60()+'<p>'+ (g.boats60===3?L('A frota está completa. Os novos preços mantêm-se na pesca e na oficina.','The fleet is complete. New fishing and servicing prices remain in effect.'):goal60())+'</p>'+btn('dock-return',L('Ir ao estaleiro','Go to boatyard'),'full gold')+btn('play',L('Voltar à rua','Return to street'),'full'))
 }
 const names=market?[L('Pesca','Fishery'),L('Estaleiro','Boatyard'),L('Carga','Freight')]:[L('Bancada','Bench'),L('Casco','Hull'),L('Lota','Market')]
 const next=market?(g.boards60===3?-1:1):g.boats60===3?2:g.boards60<0?0:g.boards60<3?1:2
 return '<div class="top60"><section><small>'+ (market?L('LOTA','FISH MARKET'):L('ESTALEIRO','BOATYARD'))+'   /   '+boatName60()+'   ·   '+money()+'</small><b>'+goal60()+'</b></section>'+btn('play',L('Sair','Exit'))+'</div>'+
 interiorStick47()+'<div class="shopMove floor47 dock60">'+names.map((s,i)=>btn('dock-walk'+i,s,next===i?'gold':'')).join('')+btn('dock-use',key('E')+L('Usar','Use'))+'</div>'
}
function dockPanel60(page){
 streetRoom.page=page;streetRoom.seek=-1
 show('arcade')
}
function visit60(i){
 const r=streetRoom,g=game
 if(near60()!==i){r.seek=i;return}
 r.seek=-1
 if(shopId===14){
  if(i===1)return openStreet(13)
  if(g.boards60!==3)return dockPanel60('ledger')
  r.other=i;return dockPanel60('offer')
 }
 if(i===2)return openStreet(14)
 if(g.boats60===3)return dockPanel60('ledger')
 if(i===0&&g.boards60===-1)return dockPanel60('timber')
 if(i===1&&g.boards60>=0&&g.boards60<3){
  r.x=0;r.y=1;return dockPanel60('fit')
 }
 note(goal60())
}
function act60(a){
 if(a==='enter'&&mode==='business')return openStreet(13)
 const r=streetRoom,g=game
 if(!r||mode!=='arcade'||shopId<13)return
 const page=r.page,i=near60()
 if(a==='back'&&page)return dockPanel60('')
 if(!page){
  if(/^walk[012]$/.test(a))return visit60(Number(a.slice(-1)))
  if(a==='use'){
   if(r.seek>=0){r.seek=-1;return}
   if(i>=0)return visit60(i)
   return visit60(shopId===14?0:g.boats60===3||g.boards60===3?2:g.boards60<0?0:1)
  }
  return
 }
 if(a==='return'&&(page==='receipt'||page==='ledger'))return openStreet(13)
 if(shopId===14&&page==='offer'&&i===r.other&&(i===0||i===2)&&a==='sell'&&g.boards60===3&&g.boats60<3){
  if(i===0)g.clients60|=1<<g.boats60
  g.boats60++;g.coins+=i===0?60:95;g.boards60=-1
  chime(true);save();return dockPanel60('receipt')
 }
 if(shopId!==13||g.boats60>=3)return
 if(i===0&&g.boards60===-1){
  if(page==='timber'){
   if(a==='saw'){r.time=0;return dockPanel60('saw')}
   if(a==='stock'){
    if(g.wood<2)return note(L('Falta madeira. Podes cortar as sobras.','Not enough timber. Try cutting offcuts.'))
    g.wood-=2
   }else if(a!=='buy'||!charge(20))return
  }else if(page==='saw'&&a==='cut'){
   if(Math.abs(cos(r.time))>.27)return note(L('Fora da marca. Tenta na próxima passagem.','Off the mark. Try the next pass.'))
  }else return
  g.boards60=0;chime(true);save();return dockPanel60('')
 }
 if(i!==1||page!=='fit'||g.boards60<0||g.boards60>2)return
 if(/^shift[0123]$/.test(a)){
  const k=Number(a.slice(-1))
  r.x=clamp(r.x+[-1,0,0,1][k],-3,3);r.y=clamp(r.y+[0,1,-1,0][k],0,2)
  return show('arcade')
 }
 if(a!=='fix')return
 if(!align60(r))return note(L('Alinha primeiro a tábua.','Align the board first.'))
 g.boards60++;chime(true);save()
 if(g.boards60===3)return dockPanel60('')
 r.x=0;r.y=1;show('arcade')
}
function dockKey60(e){
 const p=streetRoom.page,k=e.code
 if(!p&&['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)){
  keys.add(k);e.preventDefault();return
 }
 if(k==='Enter'&&document.activeElement?.tagName==='BUTTON')return
 if(p==='fit'){
  const i=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight','KeyA','KeyW','KeyS','KeyD'].indexOf(k)
  if(i>=0){e.preventDefault();return act60('shift'+i%4)}
 }
 if(k==='Escape'){e.preventDefault();if(!e.repeat)return p?act60('back'):show('play')}
 if(k==='KeyE'||k==='Enter'){e.preventDefault();if(!e.repeat)act60(!p?'use':p==='fit'?'fix':p==='saw'?'cut':'')}
}
// Each stationary set is batched once. Only the guide, the movable board,
// the glints in the bay and the characters change between frames.
function enter60(market){
 const {root,cam}=smallStage(0x95dfee)
 const g=game,ink=0x113f48,sea=0x007f86,coral=0xe45132,cream=0xffe7af,pine=0xb66331,oak=0x713925,amber=0xffb824
 const paint=[sea,0x335ca4,coral,sea][g.boats60]
 const r=streetRoom={root,cam,seek:-1,pan:0,page:'',other:-1,tags:[],actors:[],patches:[],time:0,x:0,y:1}
 shopX=-1.42;shopZ=3.48
 root.fog=new T.Fog(0xffebcb,13,56)
 root.children[0].intensity=1.47;root.children[1].intensity=1.6
 // Signboards on the rafters.
 function tag(x,y,z,w,label,c='#123e42'){
  const sheet=document.createElement('canvas');sheet.width=512;sheet.height=104
  const ctx=sheet.getContext('2d')
  ctx.fillStyle=c;ctx.fillRect(0,0,512,104);ctx.fillStyle='#ffcb61';ctx.fillRect(4,5,504,5)
  ctx.fillStyle='#fff3ce';ctx.font='bold 56px Segoe UI, sans-serif';ctx.textAlign='center';ctx.fillText(label,256,76,480)
  const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace
  const sign=new T.Mesh(new T.PlaneGeometry(w,w*104/512),new T.MeshBasicMaterial({map}))
  sign.position.set(x,y,z);root.add(sign);r.tags.push(map)
 }
 function crate(x,y,z,w,shade){
  b(x,y+.27,z,w,.52,.72,oak)
  for(let j=0;j<3;j++)b(x,y+.1+j*.17,z+.37,w,.124,.06,shade)
  for(let s of [-1,1])b(x+s*(w*.5-.082),y+.29,z+.41,.105,.58,.065,pine)
 }
 function fish(x,y,z,col){
  b(x,y,z,.42,.105,.165,col,0,.14)
  b(x-.238,y-.03,z,.129,.117,.136,0x349299,0,.78)
  b(x+.161,y+.033,z+.088,.039,.04,.02,ink)
 }
 // Bay, fishing pier and a striped harbour light beyond the slipway.
 b(0,-.56,-26,120,.16,52,0x1ba6b3)
 for(let n=0;n<48;n++){
  const x=n*1.06-24,h=1.4+1.4*sin(n*3.66)
  b(x,h/2-.2,-31+3*cos(n),1.18,h,4,[0xc79c77,cream,0x93c9bc][n%3])
  b(x,h-.2,-31+3*cos(n),1.4,.23,4.2,coral)
 }
 for(let n=0;n<6;n++)for(let j=0;j<6;j++)b(n*10+j*1.34-28,4+sin(n*1.3)+.7*sin(j*.59),-29-n*1.2,2.9,1+sin(j*.6),2,0xfff9dd)
 for(let i=0;i<7;i++)b(6.48,.38+i*.86,-16,1.46-i*.078,.87,1.46-i*.078,i%2?coral:cream)
 b(6.48,6.09,-16,1.69,.2,1.69,ink);b(6.48,6.62,-16,.85,.9,.86,amber);b(6.48,7.14,-16,1.42,.2,1.42,coral)
 for(let i=0;i<12;i++){
  b(-6.45,-.03,-4.5-i*.79,3,.25,.75,pine)
  if(i%3===0)for(const d of [-1,1])b(-6.45+1.36*d,.18,-4.5-i*.79,.19,1.38,.19,oak)
 }
 flush(root,mat,false)
 r.fleet=[]
 for(let n=0;n<3;n++){
  const x=-3+n*3.42,z=-9.9-n*1.63
  const skiff=group(root)
  b(x,.03,z,2.82,.51,1.27,sea)
  b(x,.32,z,3.22,.15,1.28,cream);b(x,1.61,z,.072,2.7,.072,oak)
  for(let k=1;k<12;k++)b(x+k*.056,2.81-k*.18,z,.11*k,.19,.03,k===8?amber:cream)
  r.fleet.push(flush(skiff,mat,false))
 }
 // Oak flooring, diagonal braces and painted trusses.
 b(0,-.195,2.54,16.84,.34,14.6,oak)
 for(let j=0;j<30;j++){
  const x=-8.12+j*.56
  b(x,-.137,2.54,.552,.26,14.6,[0xc57c48,0xd68e58,0xc9814a,0xe39a5c][j%4])
  for(let k=0;k<3;k++)b(x,.001,-3.6+k*4.2+(j%3)*.47,.54,.006,.018,oak)
 }
 for(let d of [-1,1]){
  b(d*7.81,1,1,.24,2.02,13,sea)
  for(let z of [-4.31,1.6,6.7]){
   b(d*7.58,3.1,z,.35,6.2,.39,oak);b(d*7.58,.59,z,.44,1.18,.49,cream)
   b(d*6.74,5.04,z,2.65,.22,.3,pine,0,-d*.78)
   b(d*3.85,6.84,z,8.2,.31,.41,oak,0,-d*.236)
   b(0,5.88,z,15.85,.34,.41,oak)
  }
  for(let j=0;j<12;j++)b(d*(.31+.67*j),7.76-j*.158,1.44,.715,.12,13.39,j%2?0xc98d54:0xb67943,0,-d*.236)
  for(let j=0;j<8;j++)b(d*7.57,2.2+j*.35,1,.17,.115,12.4,pine)
  b(d*3.73,.009,2.72,.088,.02,5.35,cream)
  for(let j=0;j<12;j++)b(d*3.53,.014,.12+j*.46,.19,.02,.19,j%2?ink:cream,.78)
 }
 for(let i=-12;i<=12;i++){
  const x=i*.56,y=4.62+.006*i*i
  b(x,y,-3.96,.583,.033,.03,oak,0,.021*i)
  for(let j=0;j<4;j++)b(x,y-.06-.123*j,-3.96,.42-.099*j,.132,.046,[coral,amber,sea,cream][(i+12)%4])
 }
 for(let side of [-1,1]){
  const x=side*5.05,c=side<0?sea:coral
  contactPatch38(root,5.96,3.95).position.set(x,.03,-1.07)
  b(x,.15,-2.54,3,.3,1.12,pine)
  for(let j=0;j<3;j++)crate(side*(6.83-j*.18),.54*j,-1.75,1,0xeaab5b)
  b(x,.62,-1.08,2.96,1.26,1.5,oak);b(x,1.29,-1.08,3.18,.14,1.65,cream)
  for(let k=-5;k<=5;k++)b(x+.26*k,.69,-.31,.247,.99,.09,k%2?c:ink)
  b(x,.74,-.22,.62,.62,.055,amber,.0,.785)
  b(x,.74,-.18,.36,.36,.055,c,.0,.785)
  for(let j of [-1,1])b(x+1.38*j,1.89,-2.1,.14,3.83,.14,oak)
  if(market){
   for(let j=-4;j<=4;j++){
    const col=j%2?cream:c
    b(x+.387*j,3.51,-1.95,.39,.106,3.17,col,0,0,.22)
    b(x+.387*j,3.04,-.42,.39,.3,.11,col)
   }
   if(side<0){
    for(let j=0;j<3;j++){
     const a=x+(j-1)*.94-.17
     crate(a,1.29,-1.11,.93,0x2f8880)
     for(let k=0;k<7;k++)fish(a-.19+.4*(k%2),1.9+.07*(k%3),-1.44+.115*k,k%2?0xa4cace:cream)
    }
   }else{
    for(let j=0;j<3;j++)crate(x+(.87*j-.89),1.34,-1,.83,0xe6a34e)
    crate(x+.44,1.9,-1,.91,0xd78639)
   }
  }else if(side<0){
   b(x,2.35,-3.52,3.31,2.71,.24,ink)
   for(let j=0;j<6;j++){
    b(x-1.24+j*.49,2.73,-3.34,.072,.78,.1,amber,0,.17)
    b(x-1.31+j*.49,3.06,-3.33,.32,.18,.16,cream,0,.17)
   }
   for(let j=0;j<3;j++)b(x-.1,1.42+j*.119,-.79,2.28,.117,.31,j%2?0xe9a259:pine,.05*j)
  }else{
   for(let j=0;j<3;j++)crate(x-1+j*.88,1.35,-.94,.84,0xcc773b)
   b(x,2.32,-2.42,2.6,1.29,.16,cream);b(x,2.32,-2.31,2.41,1.06,.14,sea)
   b(x,2.32,-2.2,1.4,.113,.11,cream)
   for(const d of [-1,1])b(x+.61,2.32+.18*d,-2.2,.64,.12,.148,cream,0,-.69*d)
  }
  tag(x,market?3.53:3.8,-.31,3.31,market?(side<0?L('PESCA','FISHERY'):L('CARGA','FREIGHT')):(side<0?L('BANCADA','BENCH'):L('LOTA','MARKET')),side<0?'#005157':'#963a26')
 }
 if(!market){
  // Chine, tapered bow and stern, keel, painted strakes and brass rubbing rail.
  for(let d of [-1,1]){
   b(1.84*d,.32,-2.31,.29,.68,2.46,oak)
   b(1.84*d,.66,-2.31,.46,.19,2.64,pine)
  }
  hull60(root,paint)
  for(let j=-2;j<=2;j++)b(j*1.02,2.204,-2.44,.23,.11,1.88,pine)
  b(.48,3.53,-2.46,.11,2.75,.12,oak)
  for(let d of [-1,1])b(.48+d*.93,3.59,-2.48,.029,3.18,.028,oak,0,d*.62)
  tag(1.68,2.58,-1.73,1.92,boatName60().toUpperCase())
 }else{
  for(let j=0;j<8;j++)b(0,.03,-.62-j*.51,4.55,.06,.494,0x9b5b3b)
  for(let j of [-1,1]){b(j*2,1.69,-3,.22,3.38,.22,oak);b(j*2,2.82,-3,.31,.55,.31,amber)}
  tag(0,3.24,-2.96,4.5,L('ESTALEIRO','BOATYARD'))
 }
 flush(root,mat,false)
 const glints=group(root)
 for(let i=0;i<83;i++)b(24*sin(i*37),-.46,-6-(i*13%24),.33+(i%5)*.46,.05,.033+.062*(i%4),[0x91d9ca,0xffdf9a,0x36bbbd][i%3])
 flush(glints,mat,false);r.glints=glints
 if(!market&&g.boats60<3){
  function board(unit,frame){
   if(frame){
    for(let d of [-1,1]){
     b(0,.164*d,0,.99,.04,.04,amber)
     b(.478*d,0,0,.04,.29,.041,amber)
    }
    b(0,0,-.061,.95,.3,.07,ink)
   }else{
    b(0,0,0,.836,.235,.06,unit)
    for(let d of [-1,1])b(d*.329,0,.039,.048,.049,.022,ink,0,.785)
   }
   return flush(root,mat,false)
  }
  for(let n=0;n<3;n++){
   const [x,y]=mark60(g.boats60,n)
   const patch=board(0xe6a451,false)
   patch.position.set(x*.555,1.24+.34*y,-1.235)
   r.patches.push(patch)
  }
  r.target=board(0,true);r.moving=board(cream,false)
 }
 for(let i=0;i<(market?3:2);i++){
  const actor=i===0?avatar(g):avatar({skin:i===1?3:1,shirt:market?i===1?3:0:2,hair:i===1?1:0,model:i===1?1:0},'visitor')
  root.add(actor.root,actor.shade);actor.shade.visible=false
  if(quality){
   actor.body.traverse(o=>{if(o.isMesh)o.visible=false})
   actor.skin50=figure50(actor);actor.body.userData.styled50=true
  }
  if(i)actor.root.position.set(i===1?-4.36:4.44,.31,-2.49)
  else actor.root.rotation.y=pi
  r.actors.push(actor)
 }
 show('arcade')
}
function frame60(dt){
 const r=streetRoom,g=game,{root,cam}=r
 const time=performance.now()*.001
 const close=r.page==='fit',market=shopId===14
 let arrive=-1,dist=0
 if(!r.page&&dt){
  let [f,h]=roomInput47(),stride=dt*4.25
  if(f||h)r.seek=-1
  if(r.seek>=0){
   const [x,z]=dockStops60[r.seek],d=Math.hypot(x-shopX,z-shopZ)
   if(d<=stride+.001)arrive=r.seek
   f=(shopZ-z)/Math.max(.0001,d);h=(x-shopX)/Math.max(.0001,d)
   stride=Math.min(d,stride)
  }
  const x=shopX,z=shopZ
  shopX=clamp(x+h*stride,-5.6,5.6);shopZ=clamp(z-f*stride,.24,5.49)
  dist=shopStride47(x,z)
  const p=r.actors[0].root
  p.rotation.y=faceSmooth(p.rotation.y,dist>.00001?Math.atan2(shopX-x,shopZ-z):pi,-Math.expm1(-dt*12))
 }
 r.actors[0].root.position.set(shopX,0,shopZ)
 for(const [i,p] of r.actors.entries()){
  p.root.visible=!close
  if(close)continue
  p.pose(i?0:shopWalk,i||!dt?0:Math.min(1,dist/(dt*4.25)),0,0,time+i,i?1:0,!!i&&r.page==='offer'&&i===(r.other?2:1))
  if(i)p.head.rotation.y=clamp((shopX-p.root.position.x)*.1,-.51,.51)
  if(p.skin50)gesture56(p,false)
 }
 if(r.target){
  for(let i=0;i<3;i++)r.patches[i].visible=g.boards60>i
  r.target.visible=g.boards60>=0&&g.boards60<3
  r.moving.visible=close
  if(r.target.visible){
   const [x,y]=mark60(g.boats60,g.boards60)
   r.target.position.set(x*.555,1.24+.34*y,-1.16)
   r.moving.position.set(r.x*.555,1.24+.34*r.y,-1.06)
  }
 }
 if(r.page==='saw'){
  r.time+=dt*(steady45?1.12:1.82)
  const cursor=by('blade60')
  if(cursor)cursor.style.left=(50-48*cos(r.time))+'%'
 }
 for(let i=0;i<3;i++){
  const boat=r.fleet[i]
  if(boat.visible!==(i<g.boats60)||boat.userData.client60===undefined){
   boat.visible=i<g.boats60
   boat.userData.client60=!!(g.clients60&(1<<i))
   boat.setColorAt(0,new T.Color(boat.userData.client60?0x007f86:0xe45132));boat.instanceColor.needsUpdate=true
  }
  if(boat.visible&&!steady45)boat.position.y=.052*sin(time*1.4+i)
 }
 r.glints.position.x=steady45?0:.46*sin(time*.69)
 cam.aspect=camera.aspect
 if(close){
  cam.position.set(0,1.98,-1.06+Math.max(3.71,5.22/cam.aspect))
  cam.lookAt(0,1.46,-1.2)
 }else{
  const far=clamp(1/cam.aspect-.62,0,1.6)
  cam.position.set(shopX*.7,3.16+shopZ*.22+far,shopZ*.68+6.75+far*2.18)
  cam.lookAt(shopX*.82,1.39,-1.73)
 }
 cam.updateProjectionMatrix();renderer.render(root,cam)
 if(arrive>=0)visit60(arrive)
}
// A single vertex-coloured mesh joins the curved strakes and the lateen sail.
function hull60(root,paint){
 const vertices=[],colors=[],tint=new T.Color()
 function quad(a,b,c,d,col){
  tint.set(col)
  for(const p of [a,b,c,a,c,d]){vertices.push(...p);colors.push(tint.r,tint.g,tint.b)}
 }
 const rows=[[.64,.46,0x193535],[.79,.71,0x672e22],[.95,.92,0xa44528],[1.05,1.04,0x092f39],[1.23,1.13,paint],[1.25,1.132,0x153e42],[1.57,1.157,paint],[1.59,1.158,0x123a3a],[1.94,1.17,paint],[2.07,1.2,0xffefb1],[2.25,1.21,paint],[2.32,1.235,0xffb622],[2.32,1.107,0xffd769],[2.12,1.01,0x6b3023],[2.12,0,0xaf633b]]
 const point=(u,row,d)=>{
  const [y,w]=row,t=Math.abs(u)**4
  return [u*(3.02+.23*(y-.64)),y+.49*t,-2.44+d*w*(1-t)]
 }
 for(const d of [-1,1])for(let n=-24;n<24;n++){
  const a=n/24,b=(n+1)/24
  for(let j=1;j<rows.length;j++){
   const hi=rows[j],lo=rows[j-1]
   quad(point(a,lo,d),point(b,lo,d),point(b,hi,d),point(a,hi,d),hi[2])
  }
 }
 const sail=(u,v)=>[.418-u*v*2.33,4.83-2.14*v+.094*u*v,-2.46+.48*sin(pi*u)*v*(1.34-v)]
 for(let j=0;j<17;j++)for(let i=0;i<15;i++){
  const l=i/15,h=(i+1)/15,a=j/17,b=(j+1)/17
  quad(sail(l,a),sail(h,a),sail(h,b),sail(l,b),j<2||j===15?0xe14c2d:i%5===0?0xe7bb83:0xffecb7)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.computeVertexNormals()
 root.add(new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})))
 contactPatch38(root,10,4.7).position.set(0,.034,-2.47)
}
