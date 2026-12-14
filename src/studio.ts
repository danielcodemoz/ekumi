// A missing fifth field is the original cube or furniture, facing forward.
// Two low bits are quarter turns, next four the finish, high bits the profile.
const glazes=[0,0xf4deb2,0xb3402c,0xdf842e,0x0b8277,0x205597,0x5e8537,0x784331,0x293148,0xdb6282,0xfaca3d,0xfffaf2]
const glazeNames=()=>en?['Natural','Sand','Hibiscus','Clay','Lagoon','Indigo','Leaf','Coffee','Night','Coral','Sun','Pearl']:['Natural','Areia','Hibisco','Argila','Lagoa','Índigo','Folha','Café','Noite','Coral','Sol','Pérola']
const profileNames=()=>en?['Cube','Slab','Steps','Column','Fence','Roof','Lattice','Mosaic','Stilts','Ramp']:['Cubo','Laje','Degraus','Coluna','Cerca','Telhado','Treliça','Mosaico','Pilares','Rampa']
const brushNames=()=>en?['Single','Line','Floor','Wall','Paint','Sample','Copy area','Paint area','Paste','Designs']:['Peça','Linha','Piso','Parede','Pintar','Copiar','Copiar área','Pintar área','Colar','Modelos']
let brush=0,profile=0,glaze=0,quarterTurn=0,bandHeight=3,originCell=null,blueprint=[],previewKey='',editSession=null
const undoStack=[],redoStack=[],blueGhost=group(),glassPreview=new T.MeshBasicMaterial({transparent:true,opacity:.53,depthWrite:false})
const anchorGlow=new T.LineSegments(new T.EdgesGeometry(cube),new T.LineBasicMaterial({color:0xffb718,depthTest:false}))
anchorGlow.visible=blueGhost.visible=false;scene.add(anchorGlow)
const validFinish=(t,n)=>Number.isInteger(n)&&n>=0&&n<2048&&((n>>2)&15)<glazes.length&&
 (t<9?n<640:n<64||(n&~63)===FITTED||t===12&&(n&~63)===(FITTED|SWITCHED_OFF))
function blockStyle(t){return quarterTurn+glaze*4+(t<9?profile*64:0)}
function startTools(){
 if(editSession!==game){
  homePlan=houseDefaults();editSession=game;pattern=[];modelId=0;undoStack.length=redoStack.length=0;glaze=quarterTurn=profile=0;bandHeight=3
 }
 originCell=null;brush=0;previewKey='';anchorGlow.visible=blueGhost.visible=false
}
function toolPanel(n){
 if(n==='houseplan'&&building)return housePanel()
 if(n!=='design'||!building)return ''
 const choices=(names,prefix,value)=>'<div class="builderChoices">'+names.map((item,j)=>btn('b-'+prefix+j,item,j===value?'gold':'')).join('')+'</div>'
 return panel(L('Caixa de ferramentas','Builder’s kit'),
 '<div class="tools18"><b>'+materialName(materialIndex)+' · '+(quarterTurn*90)+'°</b>'+
 btn('b-house',L('Casas · Escolher planta','Houses · Choose a plan'),'homeOpen')+
 choices(brushNames(),'brush',brush)+
 (brush===9?choices(modelNames(),'model',modelId):'')+
 '<p>'+[L('Coloca uma peça com E. R remove.','Place with E. R removes.'),L('Com E marca o início e o fim da linha.','Press E at the first and last points.'),L('Escolhe dois cantos opostos com E.','Pick opposite corners with E.'),L('Marca as duas pontas da base. A parede sobe automaticamente.','Set both ends of the base. The wall grows upwards.'),L('Aponta para uma peça tua e aplica a cor com E.','Aim at your own piece and apply a colour with E.'),L('Aponta e usa E para copiar material, forma, cor e orientação.','Press E to copy material, shape, colour and orientation.'),
 L('Usa E em duas peças nos cantos opostos. Inclui a altura que queres copiar.','Use E on two pieces at opposite corners, including the height to copy.'),
 L('Escolhe a cor e marca duas peças opostas com E. A caixa mostra a área.','Pick a colour and mark opposite pieces with E. The box shows the area.'),
 L('T roda o conjunto. E coloca uma cópia. Podes repetir.','T rotates the group. E places a copy. Repeat to place more.'),
 L('Escolhe o modelo, a cor e o material da primeira barra. T roda. E coloca.','Pick a design, finish and first-belt material. T rotates. E places it.'),L('E coloca a casa. T roda. Abre Casas para mudar a planta.','E places the house. T rotates. Open Houses to edit the layout.')][brush]+'</p>'+
 (brush===3?row(btn('b-less','−'),'<b>'+L('Altura','Height')+' '+bandHeight+'</b>',btn('b-more','+')):'')+
 (brush>=4?'':game.belt?'<p>'+L('As peças da bancada mantêm a sua forma.','Crafted furniture keeps its shape.')+'</p>':choices(profileNames(),'shape',profile))+
 ([5,6,8,10].includes(brush)?(brush===8?'<p>'+L('Peças copiadas','Copied pieces')+' · '+pattern.length+'</p>':''):'<p>'+L('Acabamento','Finish')+' · '+glazeNames()[glaze]+'</p><div class="dyes">'+glazes.map((c,i)=>'<button aria-label="'+glazeNames()[i]+'" style="background:#'+(c||palette[materialIndex]).toString(16).padStart(6,'0')+'" data-act="b-dye'+i+'" class="'+(glaze===i?'picked':'')+'">'+(i===0?'∅':glaze===i?'✓':'')+'</button>').join('')+'</div>')+
 '<small>'+L('T roda · U desfaz · Y refaz · X cancela a marca. Lotes na Ilha, no Pomar e em Entreáguas.','T rotates · U undoes · Y redoes · X clears the anchor. Plots on the Island, at the Orchard and in Entreáguas.')+'</small></div>'+
 row(btn('b-turn','↻ 90°'),btn('b-land',L('Terrenos','Plots')),btn('play',L('Construir','Build'),'gold')))
}
function builderAction(a){
 if(!building)return
 if(a==='tools'){originCell=null;return show('design')}
 if(a==='house'||mode==='houseplan')return homeAction(a)
 if(a==='undo'||a==='redo')return replayEdit(a==='redo')
 if(a==='drop'){originCell=null;return show('play')}
 if(a==='copy'&&mode==='play'){blockAim();return samplePiece()}
 if(a==='land')return show('parcels')
 if(mode==='parcels'&&/^jump[012]$/.test(a)){
  const id=Number(a[4])
  const target=[[0,14.8],[-57,19.65],[57,-2.93]][id]
  if(game.area!==id)travel(id)
  const [x,z]=target
  if(free(x,z)){game.x=x;game.z=z;game.yaw=id===0?-.8:0}
  else if(id===2)townSpawn()
  building=true;originCell=null;waypoint=-1;tilt=.56;save();return show('play')
 }
 if(a==='turn')quarterTurn=(quarterTurn+1)%4
 else if(mode==='design'){
  if(a==='brush8'&&!pattern.length)return note(L('Usa Copiar área primeiro.','Use Copy area first.'))
  if(/^brush[0-9]$/.test(a)){
   brush=Number(a.slice(5))
   if(brush===9&&game.belt){game.belt=0;materialIndex=0}
  }
  if(/^model[0-2]$/.test(a))modelId=Number(a.slice(5))
  if(/^shape[0-9]$/.test(a))profile=Number(a.slice(5))
  if(/^dye([0-9]|1[01])$/.test(a))glaze=Number(a.slice(3))
  if(a==='more'||a==='less')bandHeight=clamp(bandHeight+(a==='more'?1:-1),1,8)
 }
 shadeKey=-1;return show(mode==='design'?'design':'play')
}
function parcelPanel(n){
 if(n!=='parcels'||!building)return ''
 return panel(L('Ir para um terreno','Visit a plot'),'<p>'+L('Deslocação directa e gratuita. Manténs a missão e as tuas obras. No Pomar tens o maior espaço.','Free direct travel. Your mission and builds are kept. The Orchard has the largest site.')+'</p>'+[0,1,2].map(i=>btn('b-jump'+i,region(i),'full')).join('')+btn('b-tools',L('Voltar','Back')))
}
function samplePiece(){
 const p=game.blocks[hitIndex]
 if(!p)return note(L('Aponta para uma peça tua.','Aim at one of your pieces.'))
 const n=p[4]||0
 materialIndex=p[3];game.belt=Number(materialIndex>=9);quarterTurn=n&3;glaze=(n>>2)&15;profile=materialIndex<9?n>>6:0
 brush=0;originCell=null;shadeKey=-1;show('play');note(materialName(materialIndex)+' · '+glazeNames()[glaze])
}
function planPieces(cell){
 if(!cell)return []
 const [x,y,z,t]=cell,s=blockStyle(t)
 const piece=(x,y,z)=>s?[x,y,z,t,s]:[x,y,z,t]
 if(!originCell||brush===0)return [piece(x,y,z)]
 const [u,v,w]=originCell,dx=x-u,dz=z-w
 const nx=Math.abs(dx),nz=Math.abs(dz),out=[]
 if(nx>16||nz>16)return []
 if(brush===2){
  for(let j=0;j<=nx;j++)for(let k=0;k<=nz;k++)out.push(piece(u+j*Math.sign(dx),v,w+k*Math.sign(dz)))
 }else{
  for(let j=0;j<=Math.max(nx,nz);j++)for(let k=0;k<(brush===3?bandHeight:1);k++){
   out.push(piece(u+(nx>=nz?j*Math.sign(dx):0),v+k,w+(nz>nx?j*Math.sign(dz):0)))
  }
 }
 return out
}
function editError(cells,area=game.area,px=game.x,pz=game.z){
 if(area>2)return L('Q → Terrenos · escolhe onde construir','Q → Plots · choose a building site')
 if(brush===9&&game.belt)return L('Z · Usa a primeira barra.','Z · Use the first belt.')
 if(!cells.length)return L('Aponta para um terreno verde.','Aim at a green plot.')
 if(cells.length+game.blocks.length>1000)return L('Limite de 1000 peças.','1,000 piece limit.')
 const supplies=game.stock.slice(),filled=new Set()
 const key=(x,y,z)=>(x*256+z)*16+y
 for(const [x,y,z,t] of game.blocks){
  filled.add(key(x,y,z))
  if(t===9)filled.add(key(x,1,z))
 }
 for(const p of cells){
  const [x,y,z,t]=p
  if(handcrafted(p)&&--supplies[t-9]<0)return L('Falta uma peça','Missing item')+' · '+materialName(t)+' · K'
  if(!goodBlock(p)||blockers.some(o=>Math.abs(x-o.x)<o.w*.5+.49&&Math.abs(z-o.z)<o.d*.5+.49))return L('Fora do terreno ou sobre um obstáculo.','Off plot or blocked.')
  if(y<3&&Math.abs(px-x)<.82&&Math.abs(pz-z)<.82)return L('Dá um passo atrás.','Step back.')
  if(t===9&&(y!==0||filled.has(key(x,1,z))))return L('Reserva dois espaços para a porta.','Leave two cells for a door.')
  if(filled.has(key(x,y,z)))return L('Espaço ocupado.','Space occupied.')
  filled.add(key(x,y,z))
  if(t===9)filled.add(key(x,1,z))
 }
 return ''
}
// Groups use the original pieces, so saves stay readable by 0.18.
let pattern=[],modelId=0
const modelNames=()=>en?['Veranda','Market stall','Gateway']:['Varanda','Banca','Pórtico']
function designPieces(){
 const list=[],body=materialIndex<9?materialIndex:0
 const add=(x,y,z,shape,dye=glaze,angle=0,t=body)=>list.push([x,y,z,t,shape*64+dye*4+angle])
 // The centre of the front edge is the pivot. The player faces -Z at yaw zero.
 if(modelId===2){
  for(const side of [-1,1])for(let h=0;h<3;h++)add(side,h,0,3)
  for(let i=-1;i<=1;i++)add(i,3,0,6,i?glaze:10)
  return list
 }
 const back=modelId===0?-2:-1
 for(const side of [-1,1]){
  for(let h=0;h<3;h++)add(side,h,back,3)
  if(modelId===0){
   for(let h=0;h<3;h++)add(side,h,0,3)
   add(side,0,-1,4,glaze,1)
  }else add(side,0,0,0)
 }
 for(let x=-1;x<=1;x++){
  for(let z=back;z<=0;z++)add(x,3,z,1,modelId===1&&x===0?11:glaze)
  if(modelId===0){if(!x)add(x,0,-1,7,glaze,0,7)}
  else add(x,2,0,6,x===0?11:glaze)
 }
 if(modelId===0)return list
 add(0,0,0,0,1)
 return list
}
function stampPieces(cell){
 if(!cell)return []
 const [u,v,w]=cell,turn=quarterTurn
 return (brush===10?homePieces():brush===8?pattern:designPieces()).map(([x,y,z,t,s=0])=>{
  const [a,b]=[[x,z],[z,-x],[-x,-z],[-z,x]][turn]
  return [u+a,v+y,w+b,t,(s&~3)|((s+turn)&3)]
 })
}
function selectedPieces(end){
 if(!end)return []
 if(!originCell)return [end]
 return game.blocks.filter(p=>originCell.every((a,i)=>(p[i]-a)*(p[i]-end[i])<=0))
}
function boxPreview(end){
 const start=originCell||end
 anchorGlow.visible=!!start
 if(!start)return
 const [x,y,z]=start,[a,b,c]=end||start
 anchorGlow.scale.set(Math.abs(a-x)+1.02,Math.abs(b-y)+1.02,Math.abs(c-z)+1.02)
 anchorGlow.position.set((a+x)/2,(b+y+1)/2,(c+z)/2)
 anchorGlow.renderOrder=10
}
function groupAction(){
 if(brush>=8){
  const error=editError(blueprint)
  if(error)return note(error)
  if(brush===10){
   commitEdit([],blueprint)
   if(homePlan.layout===2)return note(L('G sai da construção · Sobe pela rampa','G exits build mode · Walk up the ramp'))
    return note(L('G sai da construção · E abre a porta · R muda a luz','G exits build mode · E opens the door · R toggles the light'))
  }
  return commitEdit([],blueprint)
 }
 const end=game.blocks[hitIndex]
 if(!end)return note(L('Aponta para uma peça tua.','Aim at one of your pieces.'))
 if(!originCell){originCell=end.slice(0,3);show('play');return blockAim()}
 const items=selectedPieces(end)
 if(brush===7){
  const changed=items.filter(p=>(((p[4]||0)>>2)&15)!==glaze)
  if(!changed.length)return note(L('Essa cor já está aplicada. X cancela.','Already painted. X cancels.'))
  return commitEdit(changed,changed.map(([x,y,z,t,s=0])=>[x,y,z,t,(s&~60)|glaze*4]))
 }
 const [u,v,w]=originCell
 const floor=Math.min(v,end[1])
 pattern=items.map(([x,y,z,t,s=0])=>[x-u,y-floor,z-w,t,s])
 originCell=null;quarterTurn=0;brush=8;previewKey='';show('play');blockAim()
 note(L('Conjunto copiado. T roda e E coloca.','Group copied. T rotates and E places.'))
}
function previewGroup(point){
 const old=game.blocks[hitIndex],select=brush<8
 if(brush===10&&point&&point[1]!==0)point=null
 blueprint=select?selectedPieces(old):stampPieces(point)
 const error=select?(old?'':L('Aponta para uma peça tua.','Aim at your own piece.')):editError(blueprint)
 const key=[blockVersion,brush,modelId,materialIndex,glaze,quarterTurn,originCell,point,hitIndex,error].join('|')
 if(key!==previewKey){
  previewKey=key;clearGroup(blueGhost)
  if(select){
   const tint=brush===7?glazes[glaze]:0x42efcb
   for(const [x,y,z,t] of blueprint)b(x,y+.5,z,1.014,1.014,1.014,tint||palette[t])
  }else if(!error)for(const [x,y,z,t,s] of blueprint)furnish(x,y,z,t,s,true)
  flush(blueGhost,glassPreview,false)
 }
 glassPreview.color.set(0xffffff)
 glassPreview.opacity=select?.38:.62
 blueGhost.visible=!error&&!!blueprint.length
 if(select){outline.visible=false;boxPreview(old)}
 else {anchorGlow.visible=false;outline.material.color.set(error?0xff6547:0x8effcc)}
 const label=brush===10?homeName():brush===9?modelNames()[modelId]:brushNames()[brush]
 const hint=select?(originCell?L('E · 2.º canto','E · 2nd corner'):L('E · 1.º canto','E · 1st corner')):quarterTurn*90+'° · '+L('E coloca','E places')
 const status=label+(brush===7?' · '+glazeNames()[glaze]:'')+' · '+(error||hint+' · ×'+blueprint.length)
 const el=by('aimText')
 if(el&&el.textContent!==status)el.textContent=status
}

function previewBuild(point,hit){
 if(brush>=6)return previewGroup(point)
 anchorGlow.scale.setScalar(1)
 glassPreview.color.set(0xffffff);glassPreview.opacity=.53
 const old=game.blocks[hitIndex],sample=brush>=4
 let msg=''
 if(sample){
  blueprint=[]
  if(!old)msg=L('Aponta para uma peça tua.','Aim at one of your pieces.')
  else{
   const p=old.slice(),n=p[4]||0
   if(brush===4)p[4]=(n&~60)+glaze*4
   blueprint=[p];outline.position.set(p[0],p[1]+.5,p[2]);outline.visible=true
  }
 }else{
  blueprint=planPieces(point)
  msg=editError(blueprint)
 }
 const t=sample&&old?old[3]:materialIndex
 const stamp=[blockVersion,brush,glaze,profile,quarterTurn,t,bandHeight,originCell,point,hitIndex,msg].join('|')
 if(previewKey!==stamp){
  previewKey=stamp;clearGroup(blueGhost)
  if(!msg){
   for(const [x,y,z,k,style] of blueprint)furnish(x,y,z,k,style,true)
   flush(blueGhost,glassPreview,false)
  }
 }
 blueGhost.visible=!msg&&brush!==5
 anchorGlow.visible=!!originCell
 if(originCell)anchorGlow.position.set(originCell[0],originCell[1]+.5,originCell[2])
 outline.material.color.set(msg?0xff6547:0x8effcc)
 const info=by('aimText')
 const status=brushNames()[brush]+' · '+(msg||(materialName(t)+(t<9&&!sample?' · '+profileNames()[profile]:'')+' · '+(quarterTurn*90)+'° · ×'+blueprint.length+(brush>0&&brush<4&&!originCell?' · '+L('Início','Start'):'')))
 if(info&&info.textContent!==status)info.textContent=status
 return msg
}
function finishEdit(){
 chip=null;originCell=null;previewKey='';rebuildBlocks();if(game.area<=2)layWalks(game.area);save();show('play');previousAim='';blockAim()
}
function applyEdit(before,after){
 // Commit a whole selection at once. Inventory changes by the net count of each recipe.
 const remove=new Set(before),rest=game.blocks.filter(p=>!remove.has(p))
 if(rest.length+before.length!==game.blocks.length||rest.length+after.length>1000)return false
 const stock=game.stock.slice()
 for(const p of before)if(handcrafted(p))stock[p[3]-9]++
 for(const p of after)if(handcrafted(p))stock[p[3]-9]--
 if(stock.some(n=>n<0||n>999))return false
 for(const p of after)if(p[1]<3&&Math.abs(p[0]-game.x)<.82&&Math.abs(p[2]-game.z)<.82&&p[3]!==15)return false
 game.stock=stock;game.blocks=rest.concat(after)
 game.openDoors=game.openDoors.filter(k=>game.blocks.some(p=>p[3]===9&&k===p[0]+','+p[2]))
 return true
}
function commitEdit(before,after){
 if(!applyEdit(before,after))return note(L('Verifica o espaço e as peças disponíveis.','Check space and available pieces.'))
 undoStack.push({before,after});if(undoStack.length>40)undoStack.shift()
 redoStack.length=0;swing=.36;hammer();finishEdit()
}
function replayEdit(redo){
 const from=redo?redoStack:undoStack,to=redo?undoStack:redoStack
 const item=from.at(-1)
 if(!item||editSession!==game)return note(L('Sem alterações nesta sessão.','No changes this session.'))
 const {before,after}=item
 if(!applyEdit(redo?before:after,redo?after:before))return note(L('Afasta-te e verifica os materiais.','Step away and check supplies.'))
 to.push(from.pop());hammer();finishEdit()
}
function placeBrush(){
 if(brush>=6)return groupAction()
 if(brush===5)return samplePiece()
 if(brush===4){
  const old=game.blocks[hitIndex]
  if(!old||!blueprint.length)return note(L('Aponta para uma peça tua.','Aim at one of your pieces.'))
  return commitEdit([old],blueprint)
 }
 const error=editError(blueprint)
 if(error){
  if(materialIndex>=9&&blueprint.length>game.stock[materialIndex-9])return show('craft')
  return note(error)
 }
 if(brush>0&&!originCell){originCell=blueprint[0].slice(0,3);show('play');return blockAim()}
 commitEdit([],blueprint)
}
