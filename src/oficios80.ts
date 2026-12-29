// The notebook belongs to the slot. A shift stays local to its room until the last order.
function notebook80(){
 return {jobs:[0,0,0],team:Array.from({length:24},()=>[0,false,0])}
}
function earned80(g){
 const n=g.book80
 return n.jobs[0]*18+n.jobs[1]*23+n.jobs[2]*28+n.team.reduce((sum,p)=>sum+5*p[2],0)
}
function valid80(g){
 const n=g.book80,count=v=>Number.isInteger(v)&&v>=0&&v<=1000000
 if(!n||Object.keys(n).length!==2||!Array.isArray(n.jobs)||n.jobs.length!==3||!n.jobs.every(count)||
  !Array.isArray(n.team)||n.team.length!==24)return false
 let total=0
 for(let i=0;i<24;i++){
  const p=n.team[i]
  if(!Array.isArray(p)||p.length!==3||!count(p[0])||typeof p[1]!=='boolean'||!count(p[2])||
    !(g.friends75&(1<<i))&&(p[0]||p[1]))return false
  // A meal can bring the first bonus forward by one joint shift.
  if(p[2]<Math.max(0,p[0]-2)||p[2]>Math.max(0,p[0]-2+Number(p[1])))return false
  total+=p[0]
 }
 return total<=n.jobs[0]+n.jobs[1]+n.jobs[2]
}
function bond80(id){
 if(id<0)return 0
 const p=game.book80.team[id]
 return Math.min(3,p[0]+Number(p[1]))
}
function level80(id){
 if(roster57[id]&&!en)return ['Conhecida','Colega','Amiga','Amiga próxima'][bond80(id)]
 return [L('Conhecido','Acquaintance'),L('Colega','Teammate'),L('Amigo','Friend'),L('Amigo próximo','Close friend')][bond80(id)]
}
function craft80(i){
 return [
  {name:L('Mercado da Baixa','Downtown market'),city:'Maputo',verb:L('Enche o cabaz com as frutas pedidas. A ordem é livre.','Fill the basket with the requested fruit in any order.'),items:[L('Manga','Mango'),L('Lima','Lime'),L('Maçã','Apple')]},
  {name:L('Cais de carga','Cargo quay'),city:'Beira',verb:L('Carrega os volumes da esquerda para a direita, pela ordem da guia.','Load parcels from left to right in manifest order.'),items:[L('Mar','Sea'),L('Sol','Sun'),L('Barro','Clay')]},
  {name:L('Casa da Capulana','Capulana studio'),city:'Pemba',verb:L('Completa a faixa repetindo o padrão duas vezes.','Repeat the pattern twice to finish the fabric.'),items:[L('Índigo','Indigo'),L('Mel','Honey'),L('Rosa','Rose')]}
 ][i]
}
function roster80(){
 const a=[]
 for(let i=0;i<24;i++)if((game.friends75&(1<<i))&&!game.flats75.some(h=>access75(h)&&h.guest===i))a.push(i)
 return a
}
function order80(r){
 const s=(game.book80.jobs[r.i]+r.round+shiftNow()+r.i)%3
 const a=[s,(s+1+r.round%2)%3,(s+2-r.round%2)%3]
 if(!r.i)a[2]=s
 if(r.i===1)a.push((s+r.round)%3)
 r.need=r.i===2?a.concat(a):a
 r.list=[];r.drop=0;r.error=false
}
function onDuty80(){return mode==='arcade'&&shopId>=19&&shopId<=21&&!!streetRoom}
function pay80(r){return 18+5*r.i+(bond80(r.partner)>=2?5:0)}
function act80(a){
 if(a==='open'&&mode==='business')return openStreet(19+Math.max(0,[23,16,6].indexOf(game.area)))
 if(a==='team'&&mode==='streetChat'&&speaker?.day&&cityPeople.includes(speaker)){
  const id=streetNames18.indexOf(speaker.day.name)
  if(!roster80().includes(id))return
  openStreet(19+id%3);streetRoom.partner=id;return show('arcade')
 }
 if(!onDuty80())return
 const r=streetRoom,n=game.book80
 const page=k=>{r.page=k;show('arcade')}
 if(a==='leave'){
  if(r.page==='work')return page('cancel')
  return show('business')
 }
 if(r.page==='cancel'){
  if(a==='resume')return page('work')
  if(a==='stop'){r.list=[];return page('desk')}
  return
 }
 if(r.page==='paid'){
  if(a==='again'){r.list=[];return page('desk')}
  return
 }
 if(r.page==='desk'){
  if(/^at[012]$/.test(a)){
   const id=r.partner
   openStreet(19+Number(a[2]));streetRoom.partner=id;return show('arcade')
  }
  if(a==='next'||a==='prev'){
   const ids=[-1,...roster80()]
   r.partner=ids[(ids.indexOf(r.partner)+(a==='prev'?-1:1)+ids.length)%ids.length]
   return show('arcade')
  }
  if(a!=='start'||n.jobs[r.i]>=1e6||r.partner>=0&&n.team[r.partner][0]>=1e6)return
  r.round=0;r.drop=0;order80(r);return page('work')
 }
 if(r.page!=='work')return
 if(a==='undo'){r.list.pop();r.drop=0;r.error=false}
 else if(/^pick[012]$/.test(a)&&r.list.length<r.need.length){
  const k=Number(a[4])
  r.error=r.i?k!==r.need[r.list.length]:r.list.filter(v=>v===k).length>=r.need.filter(v=>v===k).length
  if(!r.error){r.list.push(k);r.drop=.26;tone(330+k*83,.09,.023)}
 }else if(a==='send'&&r.list.length===r.need.length){
  if(++r.round<3){order80(r);chime(true)}
  else{
   r.drop=0;r.wage=pay80(r)
   n.jobs[r.i]++
   if(r.partner>=0){
    const p=n.team[r.partner]
    if(bond80(r.partner)>=2)p[2]++
    p[0]++
   }
   game.coins+=r.wage
   r.page='paid';save();chime(true)
  }
 }else return
 show('arcade')
}
function key80(e){
 const a={Escape:streetRoom.page==='cancel'?'resume':'leave',Digit1:'pick0',Digit2:'pick1',Digit3:'pick2',Backspace:'undo',Enter:'send'}[e.code]
 if(a){e.preventDefault();if(!e.repeat)act80(a)}
}
function colleague80(p){
 const id=streetNames18.indexOf(p.day.name)
 if(id<0||!(game.friends75&(1<<id)))return ''
 return '<p class="mini">'+level80(id)+' · '+craft80(id%3).name+'</p>'+
 (roster80().includes(id)?btn('job-team',L('Trabalhar em conjunto','Work together'),'full gold'):'')
}

function hud80(){
 const r=streetRoom,i=r.i,c=craft80(i),n=game.book80,id=r.partner
 const key=(a,t,cls='')=>btn('job-'+a,t,cls)
 const row=(...xs)=>'<div class="pair75">'+xs.join('')+'</div>'
 const close=key('leave',L('Voltar','Back')),name=id<0?L('A solo','Solo'):streetNames18[id]
 const colleague=id<0?name:name+' · '+level80(id)
 const badge=(v,k)=>'<span class="chip80 '+((i===1&&k<r.list.length||i===2&&k+3<r.list.length)?'ok80':'')+'"><i style="background:'+swatch80(i,v)+'"></i>'+c.items[v]+'</span>'
 let body=''
 if(r.page==='desk'){
  const people=roster80()
  body=row(...[0,1,2].map(k=>key('at'+k,craft80(k).city,i===k?'prime':'')))+
   '<p>'+c.verb+'</p><div class="sub75">'+L('Equipa','Team')+'<b>'+n.jobs[i]+(n.jobs[i]===1?L(' turno',' shift'):L(' turnos',' shifts'))+'</b></div>'+
   (people.length?row(key('prev','‹'),'<strong>'+colleague+'</strong>',key('next','›')):'')+
   '<p>'+(id>=0?(bond80(id)>=2?L('Bónus de amizade incluído · +5 MT','Friendship bonus included · +5 MT'):L('Ganhem 2 pontos para o bónus de 5 MT. Turno ou primeira merenda = 1 ponto.','Reach 2 points for a 5 MT bonus. Shift or first snack = 1 point.')):
   (people.length?L('Usa as setas para escolher um colega.','Use the arrows to select a teammate.'):L('Podes começar a solo. Cumprimenta moradores na rua para formar equipa.','Start solo. Say hello to residents to form a team.')))+'</p>'+
   '<div class="state75">'+L('3 pedidos por turno','3 orders per shift')+' · '+pay80(r)+' MT</div>'+row(close,key('start',L('Começar','Start'),'prime'))
 }else if(r.page==='work'){
  const full=r.list.length===r.need.length
  body='<div class="state75">'+colleague+' · '+(r.round+1)+'/3 · '+pay80(r)+' MT</div>'+
   '<p>'+c.verb+'</p><div class="strip80">'+r.need.slice(0,i===2?3:r.need.length).map(badge).join('')+(i===2?'<b>×2</b>':'')+'</div>'+
   '<p class="'+(r.error?'bad75':'')+'">'+(r.error?L('Revê o pedido. Essa peça ficou de fora.','Check the order. That item was not added.'):L('Na bancada','On the counter')+' · '+r.list.length+'/'+r.need.length)+'</p>'+
   (full?row(key('send',r.round===2?L('Entregar e receber','Deliver and collect'):L('Entregar pedido','Deliver order'),'prime')):
   row(...c.items.map((t,k)=>key('pick'+k,'<i style="background:'+swatch80(i,k)+'"></i>'+t))))+
   row(key('leave',L('Sair','Leave')),key('undo',L('Desfazer','Undo')))
 }else if(r.page==='paid'){
  body='<div class="state75">'+L('Turno concluído','Shift complete')+' · +'+r.wage+' MT</div>'+
   '<p>'+colleague+(id<0?'':' · '+n.team[id][0]+(n.team[id][0]===1?L(' turno em conjunto',' shift together'):L(' turnos em conjunto',' shifts together')))+'</p>'+
   '<p>'+L('Rendimento total dos teus turnos','Total shift income')+' · '+earned80(game)+' MT</p>'+row(close,key('again',L('Outro turno','Next shift'),'prime'))
 }else body='<p>'+L('Abandonar este turno sem receber?','Leave this shift without pay?')+'</p>'+row(key('stop',L('Abandonar','Quit')),key('resume',L('Continuar','Resume'),'prime'))
 return '<div class="flat75 jobs80"><div class="sub75"><span>'+c.city+'</span><b>'+money()+'</b></div><h2>'+c.name+'</h2>'+body+'</div>'
}
function swatch80(i,k){return '#'+dyes80[i][k].toString(16).padStart(6,'0')}
const dyes80=[[0xffaf19,0x85be39,0xe94131],[0x2396b3,0xffbe34,0xd75a38],[0x4156bc,0xffb625,0xe54279]]

function enter80(i){
 const {root,cam}=smallStage([0x95d8eb,0xffbf86,0x8bdded][i])
 const r=streetRoom={root,cam,i,page:'desk',clock:0,drop:0,seek:-1,tags:[],partner:-1,list:[],round:0,goods:[],staff:null}
 const wood=0x914827,dark=0x542b2a,sun=0xffb323,cream=0xffedc3,ink=0x15374b,sea=0x087b85
 const color=[0x00857b,0x164a68,0x334099][i]
 const oval=(x,y,z,w,h,d,t,parent=root)=>{
  const m=new T.Mesh(new T.SphereGeometry(1,12,8),new T.MeshLambertMaterial({color:t}))
  m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m
 }
 function crate(x,y,z,w,h,d,t){
  b(x,y+h*.5,z,w,h,d,t)
  for(const f of [-1,1]){
   b(x+f*w*.38,y+h*.5,z,w*.072,h+.024,d+.029,cream)
   b(x,y+h*(.5+f*.43),z,w+.03,h*.088,d+.049,dark)
  }
 }
 function fabric(x,y,z,w,h,t,k){
  b(x,y,z,w,h,.046,t)
  for(let j of [-1,1]){
   b(x,y+j*h*.413,z+.032,w,.052,.018,cream)
   for(let q=-2;q<=2;q++)b(x+w*.187*q,y+j*h*.33,z+.038,w*.095,w*.095,.043,sun,.0,.785)
  }
  for(let f of [-1,1]){
   const t=x+f*w*.21
   b(t,y,z+.05,w*.272,w*.272,.03,cream,0,.785)
   b(t,y,z+.08,w*.182,w*.182,.037,k,0,.785)
   b(t,y,z+.11,w*.076,w*.076,.038,sun,0,.785)
  }
 }
 // Harbour and boats share one static batch. Only the selected workplace exists.
 root.children[1].position.set(-3,8,4)
 root.children[1].intensity=1.65
 b(0,-.68,-14,70,.28,40,sea)
 for(let j=0;j<108;j++)b(19*sin(7.34*j),-.521,-4-j%23,.42+(j%7)*.41,.012,.08,j%5?0x47b7b2:cream)
 for(let j=-11;j<=11;j++){
  const h=i===0?2.3+3.81*cos(j*7.13)**2:.54+.8*sin(j*4.64)**2
  b(j*2,h*.5-.52,-25,2.05,h,2,[0x588896,0x799c9e,0x6097a1][(j+12)%3])
  if(!i)for(let k=0;k<h-1;k++)b(j*2,k+.29,-23.94,1.38,.15,.08,0xb5d4d2)
 }
 const disc=oval(2.86,4.81,-18,1.26,1.26,.2,cream)
 disc.material.emissive.set(0xffce75)
 for(let j=0;j<6;j++)b(j*6-16,5.31+j%3,-23,3.3+j%2,.24,.4,cream)
 for(let v of [-1,1]){
  const x=v*4.7,z=-10+v*1.58
  b(x,-.11,z,3.62,.56,1,wood);b(x,.17,z,3.79,.14,1.09,cream)
  b(x,1.91,z,.073,3.57,.09,dark)
  for(let k=0;k<14;k++)b(x+v*(14-k)*.052,.39+k*.218,z,(14-k)*.1,.222,.043,k<2?sun:cream)
 }
 for(let k=-9;k<=9;k++)b(k*.79,-.105,2.26,.782,.201,13.32,[wood,0xc47941,0xd78b52][(k+9)%3])
 if(i===1){
  // A gantry, spreader and container vessel at the quay.
  b(-2,.25,-15,16,1.46,3,ink);b(-2,.96,-15,16,.16,3.07,cream)
  for(let j=-4;j<3;j++)for(let k=0;k<(j%2?2:1);k++)crate(j*1.96,1.12+k*1.04,-15,1.9,.98,1.26,[0xca482d,0x267686,0xe59429][(j+k+6)%3])
  for(let x of [-5,-3.8])b(x,3.18,-7,.21,6.67,.26,0xe58b26)
  for(let k=0;k<6;k++)b(-4.4,.5+k,-7,1.5,.111,.164,sun,0,k%2?.66:-.66)
  b(-1.8,6.24,-7,9,.34,.45,sun);b(-4.4,5.84,-6.82,1.9,.92,.99,ink)
  for(let x of [.56,1.61])b(x,5.05,-6.98,.043,2.36,.05,ink)
  crate(1.09,2.93,-7,2.15,1.04,1.31,0xb13721)
  for(let f of [-1,1]){
   for(let k=0;k<3;k++)crate(f*3.52,k*.89,-1,1.86,.84,1.25,dyes80[1][(k+f+3)%3])
   b(f*4.31,1.98,-2.73,.25,4,.22,ink)
   b(f*4.31,4.02,-2.73,.69,.2,.65,sun)
  }
 }else{
  for(let x of [-4.8,-2.49,2.49,4.8]){
   b(x,2.22,-2.4,.29,4.42,.36,color)
   b(x,.39,-2.4,.51,.78,.59,cream)
   for(let f of [-1,1])b(x+f*.41,3.52,-2.4,1.31,.235,.31,color,0,f*.77)
  }
  b(0,4.11,-2.4,13,.42,.48,color)
  for(let k=-13;k<=13;k++){
   b(k*.46,4.27,-.55,.456,.13,4.84,k%2?cream:color,0,0,.092)
   b(k*.46,3.88,1.8,.453,.32,.146,k%2?cream:color)
  }
  for(let f of [-1,1]){
   const x=f*1.94
   b(x,3.69,-.18,.039,.98,.037,dark)
   for(let k=0;k<5;k++)b(x,3.26-k*.078,-.18,.34+.126*k,.077,.42+.126*k,k%2?wood:sun)
   oval(x,2.88,-.18,.146,.166,.146,cream)
  }
  if(!i){
   // Clock tower, cornice and green ironwork of the market arcade.
   b(-.12,1,-7,10,3.3,1,0xfac777)
   for(let k=-2;k<=2;k++){
    b(k*1.95,1.05,-6.44,1.47,2.28,.22,0x166264)
    for(let f of [-1,1])b(1.95*k+f*.55,1.98,-6.29,.71,.17,.19,cream,0,-f*.76)
   }
   b(0,2.56,-6.48,10.3,.24,.87,cream)
   for(let j=0;j<6;j++)b(0,2.73+j*.14,-7,10.23-.52*j,.15,1.78-.25*j,0xc85132)
   b(-1.98,3.63,-6.45,2.1,1.97,1.29,0xfcd288)
   for(let k=0;k<7;k++)b(-1.98,4.67+k*.129,-6.45,2.52-.34*k,.139,1.71-.22*k,color)
   oval(-1.98,3.73,-5.76,.68,.68,.09,ink);oval(-1.98,3.73,-5.71,.56,.56,.093,cream)
   b(-1.98,3.91,-5.6,.047,.4,.042,dark);b(-1.81,3.72,-5.6,.37,.049,.042,dark)
  }else{
   b(0,3.26,-2.2,11,.082,.12,wood)
   for(let j of [-1,1])for(let k=0;k<2;k++)fabric(j*(1.84+1.56*k),2.09,-2.14,1.47,2.21,dyes80[2][(1+j+k)%3],k?color:0xda366f)
  }
 }
 // The three trays stay visible while the player fills the centre of the counter.
 b(0,.55,.64,6.7,1.11,1.53,color);b(0,1.14,.64,6.96,.14,1.72,0xe6a762)
 for(let k=-10;k<=10;k++){
  b(k*.31,.49,1.417,.202,.202,.043,k%2?sun:cream,0,.785)
  b(k*.31,.49,1.45,.089,.089,.024,color,0,.785)
 }
 for(let k of [-1,1])b(0,.53+.26*k,1.43,6.57,.04,.046,cream)
 for(let f of [-1,1]){
  for(let j=0;j<3;j++){
   const x=f*(1.91+j*.6)
   if(!i){
    crate(x,1.21,.64,.59,.22,1.4,0xac5524)
    flush(root)
    for(let k=0;k<7;k++){
     const y=k<5?1.5:1.72
     b(x+sin(k*9)*.084,y,.64+(k%5-2)*.248,.34,.34,.35,dyes80[0][j],k,.25)
     b(x,y+.197,.64+(k%5-2)*.248,.15,.062,.096,0x367531,k,.36)
    }
    soften38(root)
   }else if(i===1)crate(x,1.21,.65,.54,.43+j*.14,.75,dyes80[1][j])
   else for(let k=0;k<3;k++)b(x,1.29+k*.17,.64,.57,.166,1.28,dyes80[2][(j+k)%3])
  }
 }
 b(0,1.23,.68,3.12,.048,1.12,0x683524)
 for(let j=0;j<6;j++)b((j-2.5)*.496,1.263,.68,.468,.03,.94,0xffd792)
 flush(root)
 for(let j=0;j<6;j++){
  const part=group(root)
  if(i===0){
   b(0,.273,0,.062,.22,.062,dark);b(.085,.37,0,.23,.089,.126,0x447722,0,.42)
  }else if(i===1)crate(0,0,0,.61,.51,.68,0x2781af)
  else{
   b(0,.056,0,.47,.112,.89,0x2781af)
   for(let k=-1;k<=1;k++)b(0,.121,k*.25,.152,.014,.152,k?sun:cream,.785)
  }
  const mesh=flush(part)
  if(!i)oval(0,.19,0,.225,.221,.247,sun,part)
  r.goods.push({part,mesh})
 }
 show('arcade')
}

function frame80(dt){
 const r=streetRoom,{i,cam,root}=r,aspect=camera.aspect,portrait=aspect<1.16
 r.clock+=dt;r.drop=Math.max(0,r.drop-dt)
 const id=r.partner<0?[21,7,5][i]:r.partner
 if(!r.staff||r.staff.id70!==id){
  if(r.staff){
   const p=r.staff
   p.root.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.isSkinnedMesh){o.skeleton.dispose();o.geometry.dispose()}})
   p.root.removeFromParent();p.shade.removeFromParent();p.contact.removeFromParent();p.contact.geometry.dispose()
  }
  const look=(id-game.area*5+120)%24
  r.staff=buyer70(r,id,(look+2)%4,look)
 }
 const p=r.staff,t=r.clock
 p.root.scale.setScalar(1.28);p.root.position.set(0,0,-.69)
 p.root.rotation.y=.09*sin(t*.75)
 p.contact.position.set(0,.03,-.69)
 p.pose(t,0,0,0,t,7,r.page==='paid')
 p.arms[1].rotation.x=-.58;p.elbows[1].rotation.x=-1.03-.27*sin(t*2)
 if(r.page==='paid'||r.page==='desk'){p.arms[1].rotation.z=.79;p.elbows[1].rotation.x=-1.59+.27*sin(t*6)}
 if(p.skin50)gesture56(p,false)
 const items=r.page==='desk'?[0,1,2,1,0,2]:r.list
 for(let j=0;j<6;j++){
  const {part,mesh}=r.goods[j],v=items[j]
  part.scale.setScalar(i===1?(items.length>4?.74:.93):1)
  part.visible=v!==undefined
  if(!part.visible)continue
  const spacing=items.length>4?.498:.67
  part.position.set((j-(items.length-1)*.5)*spacing,1.284+(j===items.length-1?r.drop*r.drop*9:0),.71)
  if(part.userData.dye!==v){
   part.userData.dye=v
   if(!i)part.children[1].material.color.set(dyes80[i][v])
   else{mesh.setColorAt(0,color.set(dyes80[i][v]));mesh.instanceColor.needsUpdate=true}
  }
 }
 cam.clearViewOffset();cam.aspect=aspect;cam.fov=48
 cam.position.set(.33+.11*sin(t*.4),2.58,portrait?Math.max(5.32,6.16/aspect):Math.max(5.42,10.21/aspect))
 cam.lookAt(0,1.76,-.6)
 if(!r.photo)cam.setViewOffset(aspect,1,portrait?0:.168*aspect,portrait?.242:0,aspect,1)
 cam.updateProjectionMatrix();renderer.render(root,cam)
}
