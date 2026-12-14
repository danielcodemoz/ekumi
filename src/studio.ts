// A missing fifth field is the original cube or furniture, facing forward.
// Two low bits are quarter turns, next four the finish, high bits the profile.
const glazes=[0,0xf4deb2,0xb3402c,0xdf842e,0x0b8277,0x205597,0x5e8537,0x784331,0x293148,0xdb6282,0xfaca3d,0xfffaf2]
const glazeNames=()=>en?['Natural','Sand','Hibiscus','Clay','Lagoon','Indigo','Leaf','Coffee','Night','Coral','Sun','Pearl']:['Natural','Areia','Hibisco','Argila','Lagoa','Índigo','Folha','Café','Noite','Coral','Sol','Pérola']
const profileNames=()=>en?['Cube','Slab','Steps','Column','Fence','Roof','Lattice','Mosaic']:['Cubo','Laje','Degraus','Coluna','Cerca','Telhado','Treliça','Mosaico']
const brushNames=()=>en?['Single','Line','Floor','Wall','Paint','Sample']:['Peça','Linha','Piso','Parede','Pintar','Copiar']
let brush=0,profile=0,glaze=0,quarterTurn=0,bandHeight=3,originCell=null,blueprint=[],previewKey='',editSession=null
const undoStack=[],redoStack=[],blueGhost=group(),glassPreview=new T.MeshBasicMaterial({transparent:true,opacity:.53,depthWrite:false})
const anchorGlow=new T.LineSegments(new T.EdgesGeometry(cube),new T.LineBasicMaterial({color:0xffb718,depthTest:false}))
anchorGlow.visible=blueGhost.visible=false;scene.add(anchorGlow)
const validFinish=(t,n)=>Number.isInteger(n)&&n>=0&&(n>>6)<(t<9?8:1)&&n<512&&((n>>2)&15)<glazes.length
function blockStyle(t){return quarterTurn+glaze*4+(t<9?profile*64:0)}
function startTools(){
 if(editSession!==game){
  editSession=game;undoStack.length=redoStack.length=0;glaze=quarterTurn=profile=0;bandHeight=3
 }
 originCell=null;brush=0;previewKey='';anchorGlow.visible=blueGhost.visible=false
}
function toolPanel(n){
 if(n!=='design'||!building)return ''
 const choices=(names,prefix,value)=>'<div class="builderChoices">'+names.map((item,j)=>btn('b-'+prefix+j,item,j===value?'gold':'')).join('')+'</div>'
 return panel(L('Caixa de ferramentas','Builder’s kit'),
 '<div class="tools18"><b>'+materialName(materialIndex)+' · '+(quarterTurn*90)+'°</b>'+
 choices(brushNames(),'brush',brush)+
 '<p>'+[L('Coloca uma peça com E. R remove.','Place with E. R removes.'),L('Com E marca o início e o fim da linha.','Press E at the first and last points.'),L('Escolhe dois cantos opostos com E.','Pick opposite corners with E.'),L('Marca as duas pontas da base. A parede sobe automaticamente.','Set both ends of the base. The wall grows upwards.'),L('Aponta para uma peça tua e aplica a cor com E.','Aim at your own piece and apply a colour with E.'),L('Aponta e usa E para copiar material, forma, cor e orientação.','Press E to copy material, shape, colour and orientation.')][brush]+'</p>'+
 (brush===3?row(btn('b-less','−'),'<b>'+L('Altura','Height')+' '+bandHeight+'</b>',btn('b-more','+')):'')+
 (game.belt?'<p>'+L('As peças da bancada mantêm a sua forma.','Crafted furniture keeps its shape.')+'</p>':choices(profileNames(),'shape',profile))+
 '<p>'+L('Acabamento','Finish')+' · '+glazeNames()[glaze]+'</p><div class="dyes">'+glazes.map((c,i)=>'<button aria-label="'+glazeNames()[i]+'" style="background:#'+(c||palette[materialIndex]).toString(16).padStart(6,'0')+'" data-act="b-dye'+i+'" class="'+(glaze===i?'picked':'')+'">'+(i===0?'∅':glaze===i?'✓':'')+'</button>').join('')+'</div>'+
 '<small>'+L('T roda · U desfaz · Y refaz · X cancela a marca. Lotes na Ilha, no Pomar e em Entreáguas.','T rotates · U undoes · Y redoes · X clears the anchor. Plots on the Island, at the Orchard and in Entreáguas.')+'</small></div>'+
 row(btn('b-turn','↻ 90°'),btn('b-land',L('Terrenos','Plots')),btn('play',L('Construir','Build'),'gold')))
}
function builderAction(a){
 if(!building)return
 if(a==='tools'){originCell=null;return show('design')}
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
  if(/^brush[0-5]$/.test(a))brush=Number(a.slice(5))
  if(/^shape[0-7]$/.test(a))profile=Number(a.slice(5))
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
 materialIndex=p[3];game.belt=Number(materialIndex>=9);quarterTurn=n&3;glaze=(n>>2)&15;profile=n>>6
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
function editError(cells){
 const t=materialIndex
 if(game.area>2)return L('Q → Terrenos · escolhe onde construir','Q → Plots · choose a building site')
 if(!cells.length)return L('Aponta para um terreno verde.','Aim at a green plot.')
 if(cells.length+game.blocks.length>1000)return L('Limite de 1000 peças.','1,000 piece limit.')
 if(t>=9&&cells.length>game.stock[t-9])return L('Faltam peças · K para fabricar','Not enough pieces · K to craft')
 for(const p of cells){
  const [x,y,z]=p
  if(!goodBlock(p)||blockers.some(o=>Math.abs(x-o.x)<o.w*.5+.49&&Math.abs(z-o.z)<o.d*.5+.49))return L('Fora do terreno ou sobre um obstáculo.','Off plot or blocked.')
  if(y<3&&Math.abs(game.x-x)<.82&&Math.abs(game.z-z)<.82)return L('Dá um passo atrás.','Step back.')
  if(t===9&&(y!==0||!doorFits(x,z)))return L('Reserva dois espaços para a porta.','Leave two cells for a door.')
  if(game.blocks.some(b=>b[0]===x&&b[2]===z&&(b[1]===y||b[3]===9&&y===1)))return L('Espaço ocupado.','Space occupied.')
 }
 return ''
}
function previewBuild(point,hit){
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
 chip=null;originCell=null;previewKey='';rebuildBlocks();save();show('play');previousAim='';blockAim()
}
function applyEdit(before,after){
 // Commit a whole selection at once. Inventory changes by the net count of each recipe.
 const remove=new Set(before),rest=game.blocks.filter(p=>!remove.has(p))
 if(rest.length+before.length!==game.blocks.length||rest.length+after.length>1000)return false
 const stock=game.stock.slice()
 for(const p of before)if(p[3]>=9)stock[p[3]-9]++
 for(const p of after)if(p[3]>=9)stock[p[3]-9]--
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
