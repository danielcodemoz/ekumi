// Tools and harvestable props use fixed IDs, independent of quest and scenery batches.
const toolsAt=[[3,65,-68],[1,-44,21],[0,-1.55,-7],[7,-3,94]]
const resources=[[0,3,57,-70],[0,7,6,91],[0,10,-6,89],[1,1,-47,18],[1,3,61,-68],[1,13,4,89],[2,2,64,6],[2,0,-2,10],[2,5,4,93],[2,12,-4,90]]
function toolTitle(i){return [L('Machado','Axe'),L('Pá','Spade'),L('Martelo','Hammer'),L('Catana · Colecção','Machete · Collectible')][i]}
function propName(i){return [L('Árvore marcada','Marked tree'),L('Barro','Clay'),L('Caixote','Crate')][i]}
function makeKit(i){
 const obj=group()
 b(0,.24,0,.85,.48,.56,0x186667);b(0,.5,0,.91,.1,.61,gold)
 b(0,.61,0,.27,.18,.14,wood);b(0,.4,.31,.18,.18,.06,white)
 b(0,1.16,0,.27,.27,.27,[0x4cd48b,0xffbd40,0x61cbed,0xef7b66][i],0,.78)
 flush(obj);obj.visible=false;return obj
}
const kits=toolsAt.map((_,i)=>makeKit(i))
const props=resources.map(([type,id,x,z])=>{
 const obj=group()
 obj.position.set(x,0,z)
 if(type===0){
  b(0,1.48,0,.43,2.96,.43,wood);b(0,1.24,0,.46,.18,.46,gold)
  for(let j=0;j<3;j++)b(0,2.7+j*.68,0,2.2-j*.62,.98,2.1-.57*j,[0x326249,0x6a9c3d,0xa9c549][j])
 }else if(type===1){
  for(let j=-1;j<=1;j++)b(.4*j,.18,0,.46,j?.36:.61,.9,0xc46b3a)
  b(0,.67,0,.2,.2,.2,gold,0,.75)
 }else{
  b(0,.49,0,1,.98,.95,0xa35b34)
  for(let j of [-1,1]){
   b(.35*j,.5,0,.11,1.05,1.02,0xe2aa64)
   b(0,.51,.485*j,1.15,.1,.07,0xe2aa64,0,.79)
  }
  b(0,.91,0,.22,.26,1.03,gold)
 }
 flush(obj);obj.visible=false;return obj
})
function fieldSpot(){
 if(riding||building||swimming())return null
 let best=null,d=2.3
 function add(id,x,z,i,type){
  const dst=Math.hypot(game.x-x,game.z-z)
  if(id===game.area&&dst<d){best={i,type};d=dst}
 }
 toolsAt.forEach(([id,x,z],i)=>{if(!(game.kit&(1<<i)))add(id,x,z,i,0)})
 resources.forEach(([,id,x,z],i)=>{if(!(game.harvested&(1<<i)))add(id,x,z,i,1)})
 return best
}
let swing=0,rebuff=null,flinch=0
function fieldUse(){
 const spot=fieldSpot(),g=game
 if(!spot)return show('equipment')
 const {i,type}=spot
 if(!type){g.kit|=1<<i;chime(true);return keep('play',toolTitle(i)+' ✓')}
 const t=resources[i][0]
 if(!(g.kit&(1<<t)))return show('equipment')
 const gains=[[4,0,0],[0,3,0],[1,0,2]][t],keys=['wood','clay','fibre'],caps=[12,6,6]
 const msg=gains.map((v,j)=>{
  const k=keys[j],gain=Math.min(v,caps[j]-g[k])
  g[k]+=gain
  return gain?'+'+gain+' '+[L('madeira','wood'),L('argila','clay'),L('fibra','fibre')][j]:''
 }).filter(Boolean)
 if(!msg.length)return note(L('Já tens material suficiente.','You already have enough.'))
 g.harvested|=1<<i;swing=.43;hammer();keep('play',msg.join(' · '))
}
function neighbours(){
 if(riding||building||swimming())return
 let best,d=2.18
 for(const p of people){
  const {x,z}=p.root.position,dist=Math.hypot(x-game.x,z-game.z)
  if(dist<d){best=p;d=dist}
 }
 return best
}
const trustScore=()=>clamp(50+respect()+game.conduct,0,100)
function fieldPage(next){
 const g=game
 if(next==='equipment')return panel(L('Utensílios','Tools'),'<p>'+L('Abre as malas verdes com U. Usa a mesma tecla junto de uma árvore com faixa amarela, de um monte de barro ou de um caixote marcado.','Press U to open green cases. Use the same key by a yellow-banded tree, a clay mound or a marked crate.')+'</p>'+
 toolsAt.map(([id,x,z],i)=>line((g.kit&(1<<i)?'✓ ':'')+toolTitle(i),region(id)+' · '+[L('Junto ao terminal','Near departures'),L('A seguir ao cais','Past the pier'),L('Frente à oficina','Opposite the workshop'),L('A norte do terminal','North of departures')][i])).join('')+
 '<p>'+L('Madeira','Wood')+' '+g.wood+'/12 · '+L('Argila','Clay')+' '+g.clay+'/6 · '+L('Fibra','Fibre')+' '+g.fibre+'/6</p>'+row(closeCard(),btn('bag',L('Mochila','Bag'))))
 if(next==='conduct'){
  const score=trustScore(),person=neighbours()
  return panel(L('Respeito','Respect')+' · '+score+'/100','<p>'+(score<35?L('Os moradores estão de pé atrás.','People are wary of you.'):score>=70?L('A comunidade confia em ti.','The community trusts you.'):L('Os vizinhos ainda te estão a conhecer.','The neighbours are getting to know you.'))+' '+L('Concluir trabalhos ajuda. Junto de um morador podes oferecer madeira para as reparações do bairro.','Finish jobs to earn trust. Near a resident you can donate timber for neighbourhood repairs.')+'</p>'+
  (person?btn('m-chat',L('Conversar','Talk'),'full')+row(btn('l-give',L('Dar 2 de madeira · +5','Give 2 timber · +5'),'gold'),btn('l-shove',L('Bater · −12','Hit · −12'))):'')+row(closeCard(),btn('l-jobs',L('Trabalhos','Jobs'))))
 }
}
function social(a){
 const p=neighbours(),g=game
 if(!p||mode!=='conduct')return
 const score=trustScore()
 if(a==='give'){
  if(g.wood<2)return note(L('Precisas de 2 de madeira.','You need 2 timber.'))
  if(score===100)return note(L('O bairro já tem tudo.','The neighbourhood has enough.'))
  g.wood-=2;chime(true)
 }else{
  rebuff=p;flinch=.78;swing=.37;noiseHit(.12,.07,620)
 }
 g.conduct=clamp(score+(a==='give'?5:-12),0,100)-50-respect()
 return keep('play',a==='give'?L('Obrigado! Vamos reparar o banco da praça.','Thank you! We can mend the bench in the square.'):L('Ei! Afasta-te de mim.','Hey! Stay away from me.'))
}
const sleeves=group(camera)
scene.add(camera)
let shadeKey=-1
function showHands(){
 sleeves.visible=game.first&&mode==='play'&&motor!==3
 if(!sleeves.visible)return
 const code=game.skin*4+game.shirt+(game.jersey?32:0)
 if(code!==shadeKey){
  shadeKey=code;clearGroup(sleeves)
  for(let i of [-1,1]){
   const arm=group(sleeves)
   b(0,0,.11,.109,.109,.215,game.jersey?0x175ac3:shirts[game.shirt]);b(0,0,.002,.11,.11,.025,0xa43423)
   b(0,0,-.073,.085,.087,.146,skins[game.skin]);b(0,0,-.185,.098,.094,.107,skins[game.skin])
   b(-i*.046,.022,-.168,.037,.047,.06,skins[game.skin])
   if(i<0)b(0,0,-.113,.095,.1,.025,teal)
   flush(arm,mat,false)
  }
 }
 sleeves.children.forEach((arm,j)=>{
  const i=j?1:-1,t=sin(step*.93)*i*walkMix,motion=j?sin(pi*swing/.43):0
  arm.position.set(i*Math.min(.227,.214*camera.aspect),-.218+.013*t+.058*motion+.004*sin(game.seconds*2),-.315-.017*t-.11*motion)
  arm.rotation.set(.34+.11*motion,i*.24,i*.1)
 })
}
function fieldFrame(dt){
 swing=Math.max(0,swing-dt);flinch=Math.max(0,flinch-dt)
 if(swing&&!game.first)hero.arms[1].rotation.x=-1.7*sin(pi*swing/.43)
 showHands()
 kits.forEach((o,i)=>{const [id,x,z]=toolsAt[i];o.visible=id===game.area&&!(game.kit&(1<<i));o.position.set(x,0,z)})
 props.forEach((o,i)=>o.visible=resources[i][1]===game.area&&!(game.harvested&(1<<i)))
 const use=by('usekit'),person=by('person'),spot=fieldSpot()
 if(use){
  use.hidden=!spot
  if(spot){
   const {i,type}=spot,tag=type?propName(resources[i][0]):toolTitle(i)
   if(use.dataset.tag!==tag){use.dataset.tag=tag;use.innerHTML=key('U')+tag}
  }
 }
 if(person)person.hidden=!neighbours()
}
