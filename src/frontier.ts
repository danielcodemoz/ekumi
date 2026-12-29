// A continuous crossing, two neighbourhoods and optional local work.
function extraState(){return {...defaults60(),stalls65:newBooks65(),flats75:keys75(),friends75:0,book80:notebook80(),postcards:0,exhibitA:0,exhibitB:0,request:false,harvest:0,first:false,roam:false,catchCount:0,beach:0,blocks:[]}}
b(-55.5,-.74,10,33,1.48,38,0xedc789)
b(-56,.003,1,26,.019,16,0xadc056)
b(-36,-.32,20,6,.56,4.85,wood)
for(let j=0;j<20;j++)b(-38.85+j*.3,-.052,20,.279,.104,4.82,j%3?wood:0xcd8442)
for(let i=0;i<4;i++)for(let k of [-1,1])b(-39+i*1.89,.04,20+k*2.28,.29,1.2,.29,wood)
for(let [x,z] of [[-68,15],[-49,26],[-52,26],[-63,24],[-40,24],[-69,-6],[-41,5],[-46,17],[-69,2]])palm(x,z,4.5+rnd()*2)
const mango38=[]
for(let [x,z] of [[-61,4],[-60,-4],[-68,7],[-52,-4],[-55,4],[-64,-5],[-66,0]]){
 wall(x,z,.58,.58,2)
 b(x,1.7,z,.48,3.4,.48,wood)
 for(const a of [-1,1])b(x+a*.54,2.84,z,.22,1.75,.24,wood,0,-a*.84)
 for(let j=0;j<22;j++){
  const a=j*2.4,len=1.9*rnd()
  mango38.push([x+cos(a)*len,3.2+rnd()*1.35,z+sin(a)*len,1.95,1.64,1.75,pick([0x428449,0x79a336,0x46833e]),a,0,0])
  if(j%2)b(x+cos(a)*1.8,2.62+rnd()*.4,z+sin(a)*1.8,.24,.35,.24,pick([gold,0xef6923]))
 }
}
flush();batch=mango38;flush().geometry=foliage38
house(-69,11,4,4,3.3,teal,true);house(-60,25,4,5,3.4,red,true)
house(-44,11,5,5,3.5,0x2465ae,true)
house(-48,-6,4,4,3.35,teal)
for(let j=0;j<75;j++){
 const x=-70+rnd()*29,z=-8+rnd()*15
 for(let i=0;i<3;i++)b(x+i*.14,.13,z,.114,.19+rnd()*.25,.103,i===0?0x97ad29:0x56813b)
}
for(let i=0;i<9;i++)b(-49+i*.14,.1+.136*i,14,1.74,.14,.66,wood)
wall(-48.5,14,2.55,.66,1)
for(let i=0;i<5;i++)b(-44,.2+.2*i,-5,1.4,.25,1.4,i%2?white:red)
wall(-44,-5,1.4,1.4,1.3)
for(let i=0;i<4;i++)basket(-56+i*.7,0,24)
for(let j=0;j<400;j++)b(-71+31*rnd(),.002,-8+35*rnd(),.1+.5*rnd(),.006,.24,pick(paving))
flush()
const farmer=resident(-48,1,2,3,1,1,'farmer',1.3),trader=resident(-57,23,1,0,0,0,'trader',2.6)
const fruitBoxes=[group(),group()]
basket(-59.28,0,-3.48);flush(fruitBoxes[0]);basket(-67.31,0,7.55);flush(fruitBoxes[1])
const taxi=boat(0,27.95,0),timber=group()
for(let i=0;i<4;i++)b(0,.064+i*.104,0,1.19,.1,.43,i%2?wood:0xe79f59,.18*i)
for(let i of [-1,1])b(.31*i,.239,0,.066,.47,.77,white)
flush(timber,mat,false)
const beaches=[[-6,10],[-6.1,-17],[-5,-44],[-65,20],[-42,2],[-53,26]]
function salvageNear(){let [x,z]=beaches[game.beach%beaches.length];return Math.hypot(game.x-x,game.z-z)<1.64}
function refreshWorld(){
 const [x,z]=beaches[game.beach%beaches.length]
 timber.position.set(x,.01,z)
 fruitBoxes.forEach((o,i)=>o.visible=game.request&&game.harvest===i+1)
 if(mode!=='sailing')taxi.position.set(inland()?-36.3:-3.65,-.34,inland()?23.76:24.8)
}
let trip=0,returning=false,cast=0
function embark(){
 park();surfaceNow();returning=inland();trip=0;waypoint=-1;building=false;save();show('sailing')
}
function arrive(){
 if(mode!=='sailing'||game.area!==(returning?1:0))return
 travel(returning?0:1)
}
function sailing(dt,t){
 trip=Math.min(1,trip+dt/6)
 const p=returning?1-trip:trip,u=p*p*(3-2*p),x=-3.65-32.65*u,z=24.8-1.04*u+4.5*sin(u*pi)
 const yaw=Math.atan2(1.04-4.5*pi*cos(u*pi),-32.65)
 taxi.position.set(x,floatHeight(x,z,t),z);taxi.rotation.y=yaw
 hero.root.position.set(x-.78*cos(yaw),taxi.position.y+.32,z+.78*sin(yaw))
 hero.root.rotation.y=yaw+(returning?-1:1)*pi/2;hero.pose(0,0)
 camera.position.set(x+3,4.6,z+8);camera.lookAt(x,1,z)
 if(trip>=1)arrive()
}
function chapter(){return chapterName()}
function activityPage(next){
 const part=storyPage(next);if(part)return part
 const tripText=inland()?L('Regressar à Ilha','Return to the island'):L('Ir ao continente','Go to the mainland')
 if(next==='sailing')return '<div class="hud task">'+tripText+'</div>'+btn('skip',L('Saltar viagem','Skip trip'),'hint gold')
 if(next==='fishing')return fishHud()
 if(next==='safina')return panel('Safina · '+label(0),speech(game.request?L('A Amina mandou-te? Deixei um cesto debaixo de cada mangueira marcada. Começa pela que fica junto à casa azul.','Amina sent you? There’s a basket under each marked tree. Start by the blue house.'):L('Estas mangas vão para o mercado da Ilha. A Amina trata das encomendas no cais.','The mangoes go to the island market. Amina takes orders at the pier.'))+btn(game.request?'harvest':'play',L('Entendi','Got it'),'full gold'),'dialog')
 if(next==='guide')return panel('Mussa',speech(L('Os molhos de madeira com fitas claras valem 25 MT. Vai à praia, apanha um e a oficina paga-te logo. Se preferes pescar, procura a lagoa.','Bundles of timber with white straps fetch 25 MT each. The workshop pays on collection. Try the lagoon if you prefer fishing.'))+btn('play',L('Obrigado','Thanks'),'full gold'),'dialog')
 return ''
}
function localAction(i){
 if(i===6){game.beach++;game.coins+=25;chime(true);save();show('play');note(L('Madeira recuperada · +25 MT','Salvaged wood · +25 MT'));return}
 if(i===5)return show('ferry')
 if(i===1)return act('fish')
 if(i===2)return show('guide')
 if(i===3){game.yaw=-pi/2;return show('yard')}
 if(i===4){game.yaw=1.82;note(L('Miradouro · Ilha de Moçambique','Lookout · Ilha de Moçambique'));return}
 if(!game.harvest)return show('safina')
 game.harvest++
 if(game.harvest===3){game.cargo=true;game.request=false;game.harvest=0}
 chime(true);save();show('play');note(game.cargo?L('Dois cestos. Regressa à Ilha.','Two baskets. Return to the island.'):L('Um cesto. Falta mais um.','One basket. One more to go.'))
}


// Player blocks stay separate from scenery. Only player blocks can be removed.
const palette=[0xc17b45,0xf5d59b,0x0b9a95,0xcd4530,0xffad1f,0x477d42,0xcd7257,0xffead6,0x204b56,0x98552c,0x7ac9d2,0x774127,0xffda55,0x138878,0xd38242,0x9f3462,0x6d993b,0x2663a5]
const materialName=i=>[L('Madeira','Wood'),L('Pedra','Stone'),L('Turquesa','Turquoise'),L('Barro','Clay'),L('Ocre','Ochre'),L('Folha','Leaf'),L('Tijolo','Brick'),L('Cal','Lime'),L('Basalto','Basalt'),L('Porta','Door'),L('Janela','Window'),L('Mesa','Table'),L('Lanterna','Lantern'),L('Cadeira','Chair'),L('Estante','Shelf'),L('Tapete','Rug'),L('Vaso','Planter'),L('Cama','Bed')][i]
let building=false,materialIndex=0,placed,blockVersion=0,aimCell=null,hitIndex=-1,previousAim=''
const builds=group(),busy=new Set(),castRay=new T.Raycaster(),floorPlane=new T.Plane(new T.Vector3(0,1,0),0)
const outline=new T.LineSegments(new T.EdgesGeometry(cube),new T.LineBasicMaterial({color:0xffffff,depthTest:false,transparent:true,opacity:.9}))
outline.renderOrder=9;outline.visible=false;scene.add(outline)
function goodBlock(p){
 return Array.isArray(p)&&(p.length===4||p.length===5&&validFinish(p[3],p[4]))&&p.every(Number.isInteger)&&p[3]>=0&&p[3]<palette.length&&p[1]>=0&&p[1]<15&&parcel(p[0],p[2])
}
function parcel(x,z){
 return x>=55&&x<=59&&z>=-6&&z<=-4||x>=-65&&x<=-51&&z>=10&&z<=18||
 x>=-6&&x<=-2&&z>=-3&&z<=1||
 x>=2&&x<=5&&z>=-6&&z<=-2||
 x>=-5&&x<=-2&&z>=8&&z<=13||
 x>=-5&&x<=-2&&z>=-16&&z<=-12
}
// A ground-level slab, stair or mosaic supports the avatar. A low ceiling
// above it still blocks entry. The address uses the same grid as busy.
const deckCells=new Map()
function deckLevel(x,z){
 if(!deckCells.size)return 0
 const u=Math.round(x),v=Math.round(z),n=deckCells.get(u*256+v)
 if(!n)return 0
 if(n>>6===1)return .5
 if(n>>6===8)return 1
 if(n>>6===7)return .088
 const theta=(n&3)*pi/2,along=(u-x)*sin(theta)+(v-z)*cos(theta)
 if(n>>6===9)return clamp(along+.5,0,1)
 return clamp(Math.floor((along+.5)*4)+1,1,4)*.25
}
function occupied(x,z){
 if(!busy.size)return false
 for(let u=Math.ceil(x-.77);u<=x+.77;u++)for(let v=Math.ceil(z-.77);v<=z+.77;v++)
  if(busy.has(u*256+v))return true
 return false
}
function rebuildBlocks(){
 clearGroup(builds);busy.clear();deckCells.clear();blockVersion++
 for(const [x,y,z,t] of game.blocks)b(x,y+.5,z,.997,.997,.997,palette[t])
 placed=flush(builds);if(placed)placed.visible=false
 for(const [x,y,z,t,style] of game.blocks)furnish(x,y,z,t,style)
 for(const [x,y,z] of game.blocks)if(y===2&&deckCells.has(x*256+z))busy.add(x*256+z)
 flush(builds);renderer.shadowMap.needsUpdate=true
}
function blockAim(){
 if(!building||mode!=='play')return
 castRay.setFromCamera({x:0,y:0},camera);castRay.far=6
 const hit=placed?castRay.intersectObject(placed,false)[0]:null
 hitIndex=hit?hit.instanceId:-1
 const point=hit?hit.point.clone().addScaledVector(hit.face.normal,.5):castRay.ray.intersectPlane(floorPlane,new T.Vector3())
 aimCell=null;outline.visible=false
 let cell=null
 if(point&&point.distanceTo(camera.position)<6.6){
  const x=Math.round(point.x),y=Math.max(0,Math.floor(point.y)),z=Math.round(point.z)
  cell=[x,y,z,materialIndex]
  const valid=goodBlock([x,y,z,materialIndex])&&!(y<3&&Math.abs(game.x-x)<.82&&Math.abs(game.z-z)<.82)
    &&!game.blocks.some(p=>p[0]===x&&p[1]===y&&p[2]===z)
    &&!blockers.some(o=>Math.abs(x-o.x)<o.w/2+.49&&Math.abs(z-o.z)<o.d/2+.49)
  if(valid&&(!tallDoor(materialIndex)||y===0&&doorFits(x,z)))aimCell=[x,y,z,materialIndex]
  outline.position.set(x,y+.5,z);outline.visible=true
  outline.material.color.set(aimCell?0x72ffbe:0xff603e)
 }
 previewBuild(cell,hit)
}
function toggleBuilding(){
 if(swimming())return note(L('Volta à terra para construir.','Return to land to build.'))
 by('note').className='';dismount();building=!building;startTools();materialIndex=game.belt*9;chip=null;tilt=building?.55:.29;previousAim='';show('play')
}


