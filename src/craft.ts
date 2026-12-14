// Each slot in the second belt represents an actual object in storage.
const recipes=[[2,0,0],[1,1,0],[2,0,0],[0,1,1],[1,0,0],[2,0,0],[0,0,2],[0,2,0],[2,0,2]]
const supplyNames=()=>[L('Madeira','Wood'),L('Argila','Clay'),L('Fibra','Fibre')]
const mats=['wood','clay','fibre']
const tallDoor=t=>t===9
const doorFits=(x,z)=>!game.blocks.some(p=>p[0]===x&&p[2]===z&&p[1]===1)
function nearDoor(){
 let nearestDoor=null,best=2.2
 for(const p of game.blocks)if(p[3]===9){
  const d=Math.hypot(game.x-p[0],game.z-p[2])
  if(d<best){nearestDoor=p;best=d}
 }
 return nearestDoor
}
function furnish(x,y,z,t,style=0,preview=false){
 const shape=t<9?style>>6:0,theta=(style&3)*pi/2,paint=glazes[(style>>2)&15]
 const c=paint||palette[t],open=t===9&&game.openDoors.includes(x+','+z)
 if(!preview&&y<2&&!open&&t!==15){
  const id=x*256+z
  if(y===0&&(shape===1||shape===2||shape===7))deckCells.set(id,style)
  else busy.add(id)
 }
 function box(u,v,a,w,h,d,col=c){b(x+u*cos(theta)+a*sin(theta),y+v,z+a*cos(theta)-u*sin(theta),w,h,d,col,theta)}
 if(shape){
  if(shape===1)box(0,.25,0,.999,.5,.999)
  if(shape===2)for(let i=0;i<4;i++)box(0,.125*(i+1),.375-i*.25,.998,.25*(i+1),.249)
  if(shape===3){box(0,.5,0,.54,.95,.54);for(let j of [.08,.92])box(0,j,0,.81,.16,.81)}
  if(shape===4){box(0,.5,0,.23,1,.23);for(let j of [.29,.73])box(0,j,0,1,.14,.13)}
  if(shape===5)for(let i=0;i<6;i++)box(0,.088+.16*i,.418-i*.166,1.002,.177,.209)
  if(shape===7){
   const trim=paint&&paint!==palette[t]?palette[t]:0x352238
   box(0,.032,0,.998,.064,.998,trim)
   box(0,.07,0,.9,.013,.9)
   for(const i of [-1,1]){
    box(i*.23,.08,.22,.29,.015,.29,trim)
    box(0,.08,i*.22,.16,.015,.16,trim)
   }
   box(0,.08,0,.25,.015,.25,trim)
  }
  if(shape===6)for(let j=-2;j<=2;j++){box(j*.224,.5,0,.09,1,.12);box(0,.5+j*.218,.09,1,.084,.09)}
  return
 }
 if(t<9){
  box(0,.5,0,.993,.993,.993)
  if(t===0||t===6)for(let j of [1,2])box(0,j/3,0,.998,.02,.998,t?0xad4936:wood)
  if(t===6)for(let j=0;j<3;j++)box(j%2?.19:-.19,.167+j/3,0,.02,.33,.998,0xad4936)
 }
 if(t===9){
  if(style&FITTED){
   for(const j of [-1,1]){
    box(0,1.99,j*.50,1.29,.15,.25,paint||teal)
    box(0,2.115,j*.51,1.46,.09,.34,0xffedc0)
    for(const side of [-1,1]){
     box(side*.50,1,j*.50,.105,2,.20,paint||teal)
     box(side*.50,.12,j*.52,.17,.24,.24,0xffedc0)
    }
    if(!open)for(let n=0;n<4;n++)box(0,.35+n*.39,j*.066,.71,.28,.046,0x0d635d)
   }
  }
  for(let j of [-1,1])box(j*.46,1,0,.076,2,.27)
  box(0,1.96,0,1,.08,.27)
  box(open?-.43:0,.95,open?.39:0,open?.11:.87,1.92,open?.83:.11,paint||teal)
  box(open?-.34:.32,.94,open?.75:0,.11,.11,.24,gold)
 }
 if(t===10){
  if(style&FITTED){
   for(const side of [-1,1]){
    box(0,-.06,side*.53,1.32,.09,.29,0xffedc0)
    box(0,1.06,side*.55,1.28,.1,.31,paint||teal)
    for(let j of [-1,1]){
     box(j*.65,.5,side*.51,.25,.99,.10,paint||teal)
     for(let k=0;k<6;k++)box(j*.65,.1+k*.156,side*.57,.19,.075,.049,0x6bc4b0)
    }
    box(0,.02,side*.42,1.03,.09,.32,paint||teal)
    box(0,.97,side*.42,1.03,.09,.32,paint||teal)
    for(const j of [-1,1])box(j*.464,.5,side*.42,.084,.95,.26,paint||teal)
   }
  }
  for(const j of [-1,0,1]){box(j*.453,.5,0,.08,1,.18,paint||white);box(0,.5+j*.45,0,1,.08,.18,paint||white)}
 }
 if(t===11||t===13||t===17){
  const h=t===11?.87:.43
  for(const i of [-1,1])for(const j of [-1,1])box(i*.36,h/2,j*.36,.09,h,.09,wood)
  box(0,h,0,.98,.14,.92)
  if(t===13)box(0,.74,-.4,.92,.57,.1)
  if(t===17&&style&FITTED){
   box(0,.57,-.45,.96,.68,.09,wood)
   box(0,.535,.29,.97,.078,.22,gold)
   for(const j of [-1,0,1])box(j*.28,.58,.29,.14,.022,.18,0xb94a2c)
  }
  if(t===17)box(0,.56,-.26,.73,.16,.34,white)
 }
 if(t===12){
  if(style&FITTED)box(0,.942,0,.11,.2,.11,wood)
  box(0,.48,0,.46,.59,.43,style&SWITCHED_OFF?0x54514c:paint===glazes[11]?0xf0ffff:0xffee78)
  for(const j of [-1,1])box(0,.48+j*.32,0,.59,.09,.52,paint||teal)
  box(0,.9,0,.25,.16,.09,wood)
 }
 if(t===14){box(0,.5,-.28,.98,1,.19);for(const j of [0,1,2])box(0,.08+j*.43,0,1,.12,.7)
  for(let j=0;j<5;j++)box(-.34+j*.17,.3,.04,.12,.32,.35,[red,gold,teal,white,wood][j])}
 if(t===15&&(style&FITTED)&&paint===glazes[1]){
  for(let j=-1;j<=1;j++)box(0,.023,j/3,.996,.046,.33,j?0xbc8854:0xd4a270)
  return
 }
 if(t===15){box(0,.045,0,1,.08,1);for(let j of [-1,0,1])box(j*.33,.091,0,.13,.018,.92,gold)}
 if(t===16){box(0,.24,0,.55,.48,.55,paint||red);box(0,.69,0,.51,.49,.46);box(0,.94,0,.19,.19,.19,0xf64e73)}
}
const lamp=new T.PointLight(0xffaf46,0,5.8,1.5)
const roomLamp=new T.PointLight(0xffaf46,0,3.6,1.5)
scene.add(lamp);scene.add(roomLamp)
let chip=null,dropDelay=0
const splinters=Array.from({length:12},()=>{const part=group();b(0,0,0,.095,.114,.093,white);const mesh=flush(part,mat,false);part.visible=false;return {part,mesh,time:0}})
const looseItems=resources.map(([t,a,x,z])=>{const part=group(scene,x,.33,z);b(0,0,0,.47,.32,.39,t===1?red:wood);b(0,0,0,.12,.36,.43,gold);flush(part);part.visible=false;return part})
function clearDust(){for(const s of splinters){s.time=0;s.part.visible=false}dropDelay=0}
function dustAt(x,y,z,col){
 dropDelay=.48
 splinters.forEach(({part,mesh},j)=>{
  part.visible=true;part.position.set(x,y,z);splinters[j].time=.66
  mesh.setColorAt(0,new T.Color(j%3?col:white));mesh.instanceColor.needsUpdate=true
 })
}
function toolNoise(t){if(t===2)return hammer();noiseHit(.18,.13,t===1?2500:980);tone(t===1?92:151,.16,.1,0,.48)}
function workTick(dt){
 dropDelay=Math.max(0,dropDelay-dt)
 splinters.forEach((v,j)=>{
  if(!v.time)return
  const p=v.part;v.time=Math.max(0,v.time-dt);p.visible=v.time>0
  p.position.x+=cos(7*j)*dt*1.4;p.position.z+=sin(7*j)*dt*1.4;p.position.y+=dt*(v.time*11-5+j%3*.33)
  p.rotation.z+=dt*10;p.scale.setScalar(v.time*1.45)
 })
 const g=game
 for(const [j,[t,a,x,z]] of resources.entries()){
  const drop=g.loot.find(d=>d[0]===j),o=looseItems[j]
  o.visible=!!drop&&g.area===a
  if(!drop&&g.timers[j]&&g.seconds>=g.timers[j]){g.timers[j]=0;g.harvested&=~(1<<j)}
  if(!o.visible)continue
  o.rotation.y=g.seconds*1.8;o.position.y=.39+.08*sin(g.seconds*4)
  if(!dropDelay&&Math.hypot(g.x-x,g.z-z)<1.74){
   const news=[]
   for(let k=0;k<3;k++){
    const key=mats[k],amount=Math.min(drop[k+1],[12,6,6][k]-g[key])
    if(amount>0){news.push('+'+amount+' '+supplyNames()[k]);g[key]+=amount;drop[k+1]-=amount}
   }
   if(!drop.slice(1).some(Boolean))g.loot=g.loot.filter(d=>d!==drop)
   if(news.length){save();note(news.join(' · '));tone(578,.12,.065)}
  }
 }
 let first=null,second=null,d1=7,d2=7
 for(const p of g.blocks)if(p[3]===12&&!(p[4]&SWITCHED_OFF)){
  const d=Math.hypot(g.x-p[0],g.z-p[2])
  if(d<d1){second=first;d2=d1;first=p;d1=d}
  else if(d<d2){second=p;d2=d}
 }
 function lightAt(source,p){
  if(!p){source.intensity=0;return}
  const [x,y,z,t,s=0]=p
  source.position.set(x,y+((s&FITTED)?.12:1.16),z)
  source.color.set(s&FITTED&&((s>>2)&15)===11?0xe0f4ff:0xffaf46)
  source.distance=s&FITTED?3.25:5.8
  source.intensity=s&FITTED?6.2:5.2
 }
 lightAt(lamp,first);lightAt(roomLamp,second)
 const lightButton=by('homeSwitch')
 if(lightButton){
  const nearestLight=houseLight()
  lightButton.hidden=!nearestLight||riding
  if(nearestLight){
   const txt=nearestLight[4]&SWITCHED_OFF?L('R · Acender','R · Light on'):L('R · Apagar','R · Light off')
   if(lightButton.textContent!==txt)lightButton.textContent=txt
  }
 }
 const door=by('doorKey')
 if(door){
  const d=nearDoor()
  door.hidden=!d||riding||building
  if(d){
   const label=g.openDoors.includes(d[0]+','+d[2])?L('E · Fechar porta','E · Close door'):L('E · Abrir porta','E · Open door')
   if(door.textContent!==label)door.textContent=label
  }
 }
 const meter=by('chip')
 if(meter)meter.style.width=(chip&&chip.id===hitIndex?100*chip.hits/chip.need:0)+'%'
}
function workPage(n){
 if(n!=='craft')return ''
 const g=game
 return panel(L('Bancada de trabalho','Workbench'),'<p>'+mats.map((k,i)=>supplyNames()[i]+' '+g[k]).join(' · ')+'</p><p class="mini">'+L('Usa U nas marcas, aproxima-te do material e fabrica aqui. G abre a construção. Z troca de barra. O martelo acelera a remoção.','Press U at marked resources, approach the drop and craft here. G builds, Z switches bars. A hammer speeds removal.')+'</p>'+
 recipes.map((recipe,i)=>btn('w-make'+i,materialName(i+9)+' × '+g.stock[i]+'<small>'+recipe.map((n,j)=>n?n+' '+supplyNames()[j]:'').filter(Boolean).join(' · ')+'</small>','full job')).join('')+
 row(closeCard(),btn('l-equipment',L('Utensílios','Tools'))))
}
function workAct(a){
 const g=game
 if(a==='service'&&mode==='equipment'){g.wear.fill(100);hammer();return keep('equipment',L('Utensílios prontos','Tools ready'))}
 if(a==='craft')return show('craft')
 if(a==='door'){
  const d=nearDoor();if(!d)return
  const key=d[0]+','+d[2]
  if(g.openDoors.includes(key)){
   if(Math.abs(g.x-d[0])<.8&&Math.abs(g.z-d[2])<.8)return note(L('Afasta-te da porta.','Step away from the door.'))
   g.openDoors=g.openDoors.filter(k=>k!==key)
  }else g.openDoors.push(key)
  rebuildBlocks();tone(145,.21,.07,0,1.7);return keep()
 }
 if(a==='belt'&&building){g.belt=1-g.belt;materialIndex=g.belt*9;return show('play')}
 if(/^make[0-8]$/.test(a)&&mode==='craft'){
  const i=Number(a[4]),r=recipes[i]
  if(g.stock[i]>=999||r.some((n,j)=>g[mats[j]]<n))return note(L('Verifica os materiais e o espaço.','Check supplies and storage.'))
  r.forEach((n,j)=>g[mats[j]]-=n);g.stock[i]++;hammer();return keep('craft',materialName(i+9)+' +1')
 }
}
function changeBlock(remove=false){
 if(!building)return
 blockAim()
 if(remove&&hitIndex!==-1){
  const [x,y,z,t]=game.blocks[hitIndex]
  if(handcrafted(game.blocks[hitIndex])&&game.stock[t-9]>=999)return note(L('Sem espaço na mochila.','Inventory full.'))
  const need=Math.max(1,(t>=9?2:[3,5,3,3,3,1,4,3,6][t])-((game.kit&4)&&game.wear[2]?2:0))
  if(!chip||chip.id!==hitIndex)chip={id:hitIndex,hits:0,need}
  chip.hits++;swing=.43;dustAt(x,y+.6,z,palette[t]);hammer()
  if(chip.hits<need)return
  if(game.kit&4)game.wear[2]=Math.max(0,game.wear[2]-2)
  return commitEdit([game.blocks[hitIndex]],[])
 }
 if(remove)return note(L('Aponta para uma peça tua.','Aim at one of your pieces.'))
 return placeBrush()
}
function buildBar(){
 return '<div class="cross">+</div><div class="blockbar"><strong id="aimText"></strong><div class="wear"><i id="chip"></i></div><div>'+
 palette.slice(game.belt*9,game.belt*9+9).map((c,i)=>'<button aria-label="'+materialName(i+game.belt*9)+'" data-act="paint'+i+'" class="swatch '+(materialIndex===i+game.belt*9?'selected':'')+'" style="background:#'+c.toString(16).padStart(6,'0')+'">'+(i+1)+(game.belt?'·'+game.stock[i]:'')+'</button>').join('')+'</div><div>'+
 btn('b-tools','Q '+L('Ferramentas','Tools'))+btn('b-turn','↻ T')+btn('b-copy',L('Copiar','Sample'))+btn('b-undo','↶ U')+btn('b-redo','↷ Y')+(originCell?btn('b-drop','× X'):'')+'</div><div>'+
 btn('addCube','+ E','gold')+btn('delCube','− R')+btn('w-belt','Z ⇄')+btn('w-craft','K '+L('Fabricar','Craft'))+btn('freebuild',L('Sair','Exit'))+'</div></div>'
}
