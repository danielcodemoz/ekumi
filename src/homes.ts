// Fittings supplied with a house can be copied as part of a room. They never
// consume or refund the player's crafted stock. Low bits still hold finish and yaw.
const FITTED=512,SWITCHED_OFF=1024
const fitted=p=>p[3]>=9&&!!(p[4]&FITTED)
const handcrafted=p=>p[3]>=9&&!fitted(p)
const houseDefaults=()=>({layout:1,roof:0,wall:11,tiles:2,furniture:1,light:1})
let homePlan=houseDefaults()
function homeName(){return homePlan.layout===2?L('Casa sobre pés','House on stilts'):homePlan.layout?L('Casa do Pomar','Orchard house'):L('Estúdio','Studio')}
function homePieces(){
 const {layout,roof,wall,tiles,furniture,light}=homePlan
 const r=layout?3:2,d=layout?5:4,entry=layout?-1:0,out=[]
 const add=(x,y,z,t,dye=0,shape=0,turn=0)=>{
  out.push([x,y,z,t,(t>=9?FITTED:shape*64)+dye*4+turn])
 }
 for(let z=-d;z<=0;z++)for(let x=-r;x<=r;x++){
  const edge=Math.abs(x)===r,front=z===0,end=z===-d,divide=layout&&x===0&&!front&&!end
  const door=front&&x===entry||divide&&z===-2
  const windowCell=edge&&z===-2||end&&Math.abs(x)===1||front&&x===(layout?2:1)
  if(edge||front||end||divide){
   const turn=edge||divide?1:0
   if(door)add(x,0,z,9,4,0,turn)
   else{
    add(x,0,z,7,wall)
    if(windowCell)add(x,1,z,10,4,0,turn)
    else add(x,1,z,7,wall)
   }
   add(x,2,z,7,wall)
  }else{
   let t=15,dye=1,turn=0
   if(furniture){
    if(x===1&&z===1-d){t=17;dye=4}
    if(x===-r+1&&z===1-d){t=11;dye=7}
    if(x===-r+1&&z===2-d){t=13;dye=2;turn=2}
    if(layout&&x===2&&z===1-d){t=14;dye=7}
    if(layout&&x===2&&z===-1){t=16;dye=3}
    if(x===entry&&z===-1)dye=4
   }
   add(x,0,z,t,dye,0,turn)
   if(light&&z===-2&&(layout?Math.abs(x)===1:x===0))add(x,2,z,12,light===1?10:11)
  }
  if(roof===0){
   const h=r-Math.abs(x)
   for(let j=0;j<h;j++)add(x,3+j,z,7,front||end?wall:tiles)
   add(x,3+h,z,6,tiles,x?5:1,x<0?3:1)
  }else if(roof===1){
   add(x,3,z,7,tiles,1)
   if(edge||front||end)add(x,4,z,7,wall,4,edge?1:0)
  }
 }
 if(layout===2){
  // A one-unit deck, an open doorway and ramp. Reflect the room plan chosen for Célia.
  const sign=game.bedroom===2?-1:1
  const lifted=out.filter(p=>p[3]!==9).map(([x,y,z,t,s])=>[sign*x,y+1,z,t,s])
  for(let z=-d;z<=0;z++)for(let x=-r;x<=r;x++)lifted.push([x,0,z,0,8*64+28])
  lifted.push([sign*entry,0,1,0,9*64+28])
  return lifted
 }
 return out
}
function homeSketch(pieces){
 const col=i=>'#'+glazes[i].toString(16).padStart(6,'0')
 const {layout,wall,tiles}=homePlan
 const r=layout?3:2,d=layout?5:4,ox=114,oy=158
 let cells='',lights=''
 for(const [x,h,z,t,s] of pieces){
  const y=h-(layout===2?1:0)
  const u=ox+x*25,v=oy+z*25
  const rect=(a,b,w,h,c)=>'<rect x="'+(u+a)+'" y="'+(v+b)+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
  if(y===2&&t===12)lights+='<circle cx="'+u+'" cy="'+v+'" r="6" fill="'+col((s>>2)&15)+'" stroke="#804220" stroke-width="2"/>'
  if(y===1&&t===10)cells+=s&1?rect(-3,-11,6,22,'#1daaa8'):rect(-11,-3,22,6,'#1daaa8')
  if(y!==0)continue
  cells+=rect(-12,-12,24,24,t===7?col(wall):t===9?'#195353':'#bb976c')
  if(t===9)cells+=(s&1)?rect(-2,-12,4,24,'#ffc238'):rect(-12,-2,24,4,'#ffc238')
  if(t===15&&((s>>2)&15)===4)cells+=rect(-8,-9,16,18,col(4))
  if(t>=11&&t!==15)cells+=rect(-9,-9,18,18,col((s>>2)&15))+(t===17?rect(-6,-7,12,5,'white'):'')
 }
 const door=ox+(layout===2&&game.bedroom===2?25:layout?-25:0)
 return '<svg viewBox="0 0 228 198" role="img" aria-label="'+L('Planta vista de cima','Floor plan')+'"><rect x="'+(ox-r*25-15)+'" y="'+(oy-d*25-15)+'" width="'+(r*50+30)+'" height="'+(d*25+30)+'" fill="'+col(tiles)+'"/>'+cells+lights+'<path d="M'+door+' 176l7 8h-4v8h-6v-8h-4Z" fill="#ffc238"/></svg>'
}
function housePanel(){
 const items=homePieces(),cfg=homePlan
 const option=(name,label,values)=>'<div class="hOption"><strong>'+label+'</strong><div>'+values.map((v,i)=>btn('b-h-'+name+i,v,cfg[name]===i?'gold':'')).join('')+'</div></div>'
 const colours=(name,title)=>'<div class="hOption"><strong>'+title+' · '+glazeNames()[cfg[name]]+'</strong><div>'+[11,1,3,2,4,5,6,8].map(i=>'<button data-act="b-h-'+name+i+'" aria-label="'+title+' · '+glazeNames()[i]+'" style="background:#'+glazes[i].toString(16).padStart(6,'0')+'" class="homeColour '+(cfg[name]===i?'chosen':'')+'">'+(cfg[name]===i?'✓':'')+'</button>').join('')+'</div></div>'
 const left=1000-game.blocks.length
 return panel(L('Planta da casa','House plan'),'<div class="homeGrid"><div class="sketch">'+homeSketch(items)+'<b>'+homeName()+' · '+(cfg.layout===2?'7 × 7':cfg.layout?'7 × 6':'5 × 5')+'</b><small>'+items.length+' '+L('peças','pieces')+' · '+left+' '+L('disponíveis','available')+'</small><small>'+L('A seta indica a entrada.','The arrow marks the entrance.')+'</small></div><div>'+
 option('layout',L('Divisões','Rooms'),[L('Estúdio','Studio'),L('Sala e quarto','Living room & bedroom'),...(game.errands&4096?[L('Sobre pés','On stilts')]:[])])+
 option('roof',L('Cobertura','Roof'),[L('Duas águas','Gable'),L('Plana','Flat'),L('Sem tecto','Open')])+
 colours('wall',L('Paredes','Walls'))+(cfg.roof===2?'':colours('tiles',L('Telhado','Roof colour')))+
 option('furniture',L('Mobiliário','Furniture'),[L('Vazia','Empty'),L('Mobilada','Furnished')])+
 option('light',L('Iluminação','Lighting'),[L('Sem luz','None'),L('Quente','Warm'),L('Branca','White')])+
 '</div></div><p class="homeHelp">'+L('Escolhe «Ir ao Pomar» para procurar espaço livre. Confirma com E no terreno. Sai com G. Junto da mobília, usa E ou Q para dormir, comer e guardar provisões.','Orchard finds a free site. Confirm on site with E. Exit with G. Near furniture use E or Q to sleep, eat and store supplies.')+'</p>'+
 row(btn('b-tools',L('Voltar','Back')),btn('b-manual',L('Posicionar','Aim manually')),btn('b-orchard',L('Ir ao Pomar','Go to Orchard'),'gold')),'center housePanel')
}
function homeAction(a){
 if(a==='house'){originCell=null;return show('houseplan')}
 if(mode!=='houseplan')return
 const change=/^h-(layout|roof|wall|tiles|furniture|light)(\d+)$/.exec(a)
 if(change){
  const name=change[1],value=Number(change[2])
  if(['wall','tiles'].includes(name)?[11,1,3,2,4,5,6,8].includes(value):value<=(['light','roof'].includes(name)||name==='layout'&&(game.errands&4096)?2:1))homePlan[name]=value
  return show('houseplan')
 }
 if(!['manual','orchard'].includes(a))return
 const prev=brush,rot=quarterTurn
 brush=10;quarterTurn=0;originCell=null;previewKey=''
 if(a==='manual')return show('play')
 // Search without moving the player or saving a trip until we have a valid site.
 const offsets=[-4,4,-3,3,-2,2,-1,1,0,-5,5]
 let site=null
 for(const z of [16,17,15,18,14]){
  for(const offset of offsets){
   if(homePlan.layout===2&&z>17)continue
   const x=-58+offset,eyeZ=z+5.6
   if(occupied(x,eyeZ)||blockers.some(o=>Math.abs(x-o.x)<o.w/2+.30&&Math.abs(eyeZ-o.z)<o.d/2+.30))continue
   const cells=stampPieces([x,0,z])
   if(!editError(cells,1,x,eyeZ)&&!game.blocks.some(p=>p[0]===x&&p[2]>z&&p[2]<eyeZ&&p[1]<3)){
    site=[x,eyeZ];break
   }
  }
  if(site)break
 }
 if(!site){
  brush=prev;quarterTurn=rot
  return note(homePieces().length+game.blocks.length>1000?L('Limite de 1 000 peças.','1,000 piece limit.'):L('Sem espaço livre no Pomar. Experimenta o estúdio.','No clear site in the Orchard. Try the studio.'))
 }
 if(game.area!==1)travel(1)
 building=true;waypoint=-1;game.x=site[0];game.z=site[1];game.yaw=0;tilt=Math.atan2(1.78,5.6)
 save();show('play');note(L('E confirma a casa · T roda · Q altera','E confirms · T rotates · Q edits'))
}
function houseLight(){
 let closest=3.6,bulb=null
 for(const p of game.blocks)if(p[3]===12&&fitted(p)){
  const d=Math.hypot(game.x-p[0],game.z-p[2])
  if(d<closest){closest=d;bulb=p}
 }
 return bulb
}
function switchLight(){
 if(building||riding||mode!=='play')return
 const p=houseLight();if(!p)return
 p[4]^=SWITCHED_OFF
 rebuildBlocks();tone(320,.06,.05);keep('play',p[4]&SWITCHED_OFF?L('Luz apagada','Light off'):L('Luz acesa','Light on'))
}
