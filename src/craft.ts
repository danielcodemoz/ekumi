// Each slot in the second belt represents an actual object in storage.
const recipes=[[2,0,0],[1,1,0],[2,0,0],[0,1,1],[1,0,0],[2,0,0],[0,0,2],[0,2,0],[2,0,2]]
const supplyNames=()=>[L('Madeira','Wood'),L('Argila','Clay'),L('Fibra','Fibre')]
const mats=['wood','clay','fibre']
const tallDoor=t=>t===9
const doorFits=(x,z)=>!game.blocks.some(p=>p[0]===x&&p[2]===z&&p[1]===1)
function nearDoor(){
 return game.blocks.find(([x,y,z,t])=>t===9&&Math.hypot(game.x-x,game.z-z)<2.2)
}
function furnish(x,y,z,t){
 const c=palette[t],open=t===9&&game.openDoors.includes(x+','+z)
 if(y<2&&!open&&t!==15)busy.add(x*256+z)
 function box(u,v,a,w,h,d,col=c){b(x+u,y+v,z+a,w,h,d,col)}
 if(t<9){
  box(0,.5,0,.993,.993,.993)
  if(t===0||t===6)for(let j of [1,2])box(0,j/3,0,.998,.02,.998,t?0xad4936:wood)
  if(t===6)for(let j=0;j<3;j++)box(j%2?.19:-.19,.167+j/3,0,.02,.33,.998,0xad4936)
 }
 if(t===9){
  for(let j of [-1,1])box(j*.46,1,0,.076,2,.27)
  box(0,1.96,0,1,.08,.27)
  box(open?-.43:0,.95,open?.39:0,open?.11:.87,1.92,open?.83:.11,teal)
  box(open?-.34:.32,.94,open?.75:0,.11,.11,.24,gold)
 }
 if(t===10){
  for(const j of [-1,0,1]){box(j*.453,.5,0,.08,1,.18,white);box(0,.5+j*.45,0,1,.08,.18,white)}
 }
 if(t===11||t===13||t===17){
  const h=t===11?.87:.43
  for(const i of [-1,1])for(const j of [-1,1])box(i*.36,h/2,j*.36,.09,h,.09,wood)
  box(0,h,0,.98,.14,.92)
  if(t===13)box(0,.74,-.4,.92,.57,.1)
  if(t===17)box(0,.56,-.26,.73,.16,.34,white)
 }
 if(t===12){
  box(0,.48,0,.46,.59,.43,0xffee78)
  for(const j of [-1,1])box(0,.48+j*.32,0,.59,.09,.52,teal)
  box(0,.9,0,.25,.16,.09,wood)
 }
 if(t===14){box(0,.5,-.28,.98,1,.19);for(const j of [0,1,2])box(0,.08+j*.43,0,1,.12,.7)
  for(let j=0;j<5;j++)box(-.34+j*.17,.3,.04,.12,.32,.35,[red,gold,teal,white,wood][j])}
 if(t===15){box(0,.045,0,1,.08,1);for(let j of [-1,0,1])box(j*.33,.091,0,.13,.018,.92,gold)}
 if(t===16){box(0,.24,0,.55,.48,.55,red);box(0,.69,0,.51,.49,.46);box(0,.94,0,.19,.19,.19,0xf64e73)}
}
const lamp=new T.PointLight(0xffaf46,0,5.8,1.5)
scene.add(lamp)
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
 let closest=7;lamp.intensity=0
 for(const [x,y,z,t] of g.blocks)if(t===12){const d=Math.hypot(g.x-x,g.z-z);if(d<closest){closest=d;lamp.position.set(x,y+1.16,z);lamp.intensity=5.2}}
 const door=by('doorKey');if(door)door.hidden=!nearDoor()||riding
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
  const need=Math.max(1,(t>=9?2:[3,5,3,3,3,1,4,3,6][t])-((game.kit&4)&&game.wear[2]?2:0))
  if(!chip||chip.id!==hitIndex)chip={id:hitIndex,hits:0,need}
  chip.hits++;swing=.43;dustAt(x,y+.6,z,palette[t]);hammer()
  if(chip.hits<need)return
  if(game.kit&4)game.wear[2]=Math.max(0,game.wear[2]-2)
  game.blocks.splice(hitIndex,1)
  if(t===9)game.openDoors=game.openDoors.filter(k=>k!==x+','+z)
  if(t>=9)game.stock[t-9]=Math.min(999,game.stock[t-9]+1)
 }else if(!remove&&aimCell&&game.blocks.length<1000){
  const [x,y,z,t]=aimCell
  if(t>=9&&!game.stock[t-9])return show('craft')
  if(y===1&&game.blocks.some(p=>p[0]===x&&p[2]===z&&p[3]===9))return note(L('Há uma porta aqui.','A door occupies this space.'))
  if(t>=9)game.stock[t-9]--
  game.blocks.push(aimCell);swing=.36;hammer()
 }else return note(L('Escolhe outro ponto.','Pick another spot.'))
 chip=null;rebuildBlocks();save();show('play');previousAim='';blockAim()
}
function buildBar(){
 return '<div class="cross">+</div><div class="blockbar"><strong id="aimText"></strong><div class="wear"><i id="chip"></i></div><div>'+
 palette.slice(game.belt*9,game.belt*9+9).map((c,i)=>'<button aria-label="'+materialName(i+game.belt*9)+'" data-act="paint'+i+'" class="swatch '+(materialIndex===i+game.belt*9?'selected':'')+'" style="background:#'+c.toString(16).padStart(6,'0')+'">'+(i+1)+(game.belt?'·'+game.stock[i]:'')+'</button>').join('')+'</div><div>'+
 btn('addCube','+ E','gold')+btn('delCube','− R')+btn('w-belt','Z ⇄')+btn('w-craft','K '+L('Fabricar','Craft'))+btn('freebuild',L('Sair','Exit'))+'</div></div>'
}
