// Shared 8 × 8 atlas. Clothing and expressions use the same material.
// Only UVs change when a character blinks, talks or looks to the side.
let print39
function makePrint39(){
 const sheet=document.createElement('canvas')
 sheet.width=sheet.height=1024
 const c=sheet.getContext('2d')
 function tile(i,paint){
  c.save();c.translate(i%8*128,Math.floor(i/8)*128)
  c.beginPath();c.rect(0,0,128,128);c.clip();paint();c.restore()
 }
 function oval(x,y,w,h,ink,angle=0){
  c.fillStyle=ink;c.beginPath();c.ellipse(x,y,w,h,angle,0,2*pi);c.fill()
 }
 function stroke(ink,w,...points){
  c.lineWidth=w;c.strokeStyle=ink;c.beginPath();c.moveTo(points[0],points[1])
  for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  c.stroke()
 }
 function curve(ink,w,x,y,m,n,a,b){
  c.lineWidth=w;c.strokeStyle=ink;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(m,n,a,b);c.stroke()
 }
 const ink='#231522',cream='#fff1c8',amber='#ffb428'
 // Calm, greeting, focused, startled, wary, two syllables and a listening smile.
 for(let i=0;i<48;i++)tile(i,()=>{
  const mood=i%8,blink=Math.floor(i/8)%3,look=i>=24?4:0
  c.lineCap='round'
  for(let side of [-1,1]){
   const x=64+side*32,y=52+(mood===7?side:0)
   const slope=mood===2?5:mood===4?-5:mood===7?side*3:0
   const brow=y-(mood===3?28:mood===1||mood===5?24:20)
   oval(x,y-3,21,15,'rgba(64,24,30,.115)')
   curve(ink,5.5,x-side*14,brow+slope,x,brow-7,x+side*16,brow-slope+1)
   curve('#613426',1.8,x-side*12,brow-2+slope,x,brow-9,x+side*14,brow-slope)
   const h=blink===1?5:mood===3?16:mood===2?9:mood===1?10:12
   if(blink===2)curve(ink,5,x-14,y,x,y+6,x+14,y)
   else{
    oval(x,y,16,h+2,ink);oval(x,y+1,15,h,'#fff5e0')
    const iris=x-side*1.6+look
    oval(iris,y,10,h+1,'#351c22');oval(iris,y+1,8.8,h*.92,'#78412c')
    oval(iris,y-1,6.6,h*.78,'#160f1b')
    oval(iris+3,y+h*.57,1.7,1.4,'#d89960')
    oval(iris-3,y-h*.45,3,2.6,'#fff')
    curve(ink,3.6,x-15,y-h*.37,x,y-h*1.85,x+15,y-h*.37)
   }
   if(mood===1||mood===7)oval(x+side*5,75,13,4,'rgba(238,103,73,.48)')
  }
  if(mood===3)oval(64,102,8,10,ink)
  else if(mood===2||mood===4)curve(ink,5,50,104,63,mood===4?94:102,78,103)
  else if(mood===1){
   c.fillStyle=ink;c.beginPath();c.moveTo(38,94)
   c.quadraticCurveTo(64,101,90,94);c.quadraticCurveTo(64,130,38,94);c.fill()
   curve('#fff6df',5,46,99,64,105,82,99)
  }else if(mood===5||mood===6){
   const w=mood===5?15:11,h=mood===5?14:7
   oval(64,101,w,h,ink)
   oval(64,101+h*.55,w*.55,h*.29,'#c95752')
   if(mood!==6)curve('#fff6df',6,65-w*.76,96,64,100,63+w*.76,96)
  }else curve(ink,5,46,99,62,mood===7?117:111,83,98)
 })
 const palettes=[
  ['#f8ac18','#bf3621','#174451'],['#068b70','#173c44',amber],
  ['#ffeabc','#156563','#b53324'],['#d94b30','#522339',amber],
  ['#14777c','#052f49','#7bdab4'],['#962f67','#4b173c','#fa8663'],
  ['#f27726','#a32720','#ffd569'],['#1e5294','#10234a','#75b7e1'],
  ['#1258ad','#183562',cream],['#c64125','#76281c',cream],
  ['#124b97','#14244c',amber],['#007c76','#15333d',amber],
  ['#be3929','#7e211d',cream],['#dc4c23','#9f2c1c',amber],
  ['#9d2e21','#6b2325','#efb966'],['#183c4c','#072a36','#559088']]
 palettes.forEach(([base,line,pop],i)=>tile(48+i,()=>{
  const rect=(a,x,y,w,h)=>{c.fillStyle=a;c.fillRect(x,y,w,h)}
  rect(base,0,0,128,128)
  const diamond=(x,y,w,col)=>{c.save();c.translate(x,y);c.rotate(pi/4);rect(col,-w,-w,w*2,w*2);c.restore()}
  function flower(x,y,r){
   oval(x,y,r,r,line)
   for(let j=0;j<8;j++){
    const a=j*pi/4
    oval(x+cos(a)*r*.61,y+sin(a)*r*.61,r*.3,r*.13,j%2?cream:pop,a)
   }
   oval(x,y,r*.25,r*.25,pop)
  }
  if(i<4){
   // Plain cotton with contrast trim and an embroidered chest badge.
   rect(line,0,103,128,16);rect(pop,0,108,128,5)
   for(let j=0;j<10;j++)diamond(j*14,111,3,cream)
   rect(line,77,42,23,19);rect(pop,76,39,25,5);diamond(89,51,4,cream)
   for(let y of [31,43,55])oval(64,y,1.7,1.7,line)
  }else if(i===8||i===9){
   for(let j=0;j<3;j++)rect(cream,12+j*44,0,16,128)
   rect(line,0,8,128,10);flower(85,42,11)
  }else if(i<12){
   // Capulana-inspired repeats, with a separate selvedge.
   for(let row=-1;row<5;row++)for(let j=-1;j<5;j++){
    const x=j*42+20+(row%2)*21,y=row*31+12
    if(i===4||i===10){diamond(x,y,15,line);diamond(x,y,11,pop);diamond(x,y,8,base);diamond(x,y,4,cream)}
    else if(i===5||i===11){flower(x,y,18);oval(x+21,y,2,2,cream)}
    else if(i===6){
     stroke(line,9,x-21,y,x,y-15,x+21,y)
     stroke(cream,3,x-21,y+7,x,y-8,x+21,y+7);diamond(x,y+5,4,line)
    }else{
     oval(x,y,19,16,line);oval(x,y,15,13,pop);oval(x,y,11,10,base);flower(x,y,9)
    }
   }
   rect(line,0,103,128,25);rect(cream,0,106,128,2);rect(pop,0,119,128,4)
   for(let j=0;j<9;j++)diamond(j*16,113,3,pop)
  }else{
   rect(line,0,0,128,10);rect(line,0,117,128,11)
   for(let k=0;k<17;k++)for(let j of [9,118]){
    rect(pop,j,k*8,2,5);rect(pop,k*8,j,5,2)
   }
   if(i===13){rect(line,0,54,128,30);for(let j=0;j<8;j++){diamond(j*18,69,8,pop);diamond(j*18,69,4,cream)}}
   if(i===12)flower(64,40,22)
  }
  if(i<10){
   oval(64,0,33,24,line);oval(64,0,27,20,pop);oval(64,0,23,16,line)
  }
  // Subtle warp, weft and folds. Rasterised once, filtered with mipmaps.
  for(let v=0;v<128;v+=3){rect('rgba(255,244,205,.095)',0,v,128,1);rect('rgba(21,8,37,.09)',v,0,1,128)}
  for(let x=0;x<128;x++)rect('rgba(20,6,32,'+(.055+.042*sin(.21*x)+.02*sin(.45*x))+')',x,0,1,128)
 }))
 const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace
 return new T.MeshLambertMaterial({map,alphaTest:.28})
}

function printed39(parent,geometry){
 if(!print39)print39=makePrint39()
 const mesh=new T.Mesh(geometry,print39);parent.add(mesh)
 return mesh
}
function face39(head,seed){
 const geometry=new T.PlaneGeometry(.357,.334)
 const mesh=printed39(head,geometry);mesh.position.set(0,.25,.256)
 const uv=geometry.attributes.uv
 let last=-1
 function express(clock,mood=0,talk=false){
  const t=clock+seed*.39
  const period=3.17+.13*(seed%9)
  const beat=(t+.105*sin(t*.79+seed))%period
  const blink=beat<.045||beat>=.145&&beat<.19?1:beat<.145?2:0
  if(talk){
   const voice=sin(t*17+.65*sin(t*3.2))+.46*sin(t*29)
   const pause=sin(t*3.9)+.37*cos(t*6.2)<-.79
   mood=pause?7:voice>.42?5:voice>-.61?6:7
  }
  const index=mood+8*blink+((mood===0||mood===7)&&sin(t*1.6+.23*cos(t*2.34))>.81?24:0)
  if(last===index)return
  last=index
  const x=index%8,y=Math.floor(index/8)
  for(let i=0;i<4;i++)uv.setXY(i,(x+(i%2?.98:.02))/8,1-(y+(i>1?.98:.02))/8)
  uv.needsUpdate=true
 }
 express(1)
 return express
}
// A fitted, bevelled garment. Front, sides and back share one draw call.
function clothes39(body,style,role){
 const pos=[],uv=[],faces=[]
 function quad(a,b,c,d,tile,u=0,v=0,s=1,t=1){
  const k=pos.length/3
  pos.push(...a,...b,...c,...d)
  for(const [x,y] of [[u,t],[s,t],[s,v],[u,v]])
   uv.push((tile%8+.045+x*.91)/8,1-(6+Math.floor(tile/8)+.045+y*.91)/8)
  faces.push(k,k+1,k+2,k,k+2,k+3)
 }
 function cut(tile,rings){
  let prev,prevV
  for(const [y,w,d,v] of rings){
   const a=w*.77,b=d*.72
   const next=[[-a,y,d],[a,y,d],[w,y,b],[w,y,-b],[a,y,-d],[-a,y,-d],[-w,y,-b],[-w,y,b]]
   if(prev)for(let i=0;i<8;i++){
    const j=(i+1)%8
    quad(prev[i],prev[j],next[j],next[i],tile,0,v,i%2?.19:1,prevV)
   }
   prev=next;prevV=v
  }
 }
 const fabric=style.mtShirt?9:style.jersey?8:style.outfit?3+style.outfit:style.shirt
 cut(fabric,[[.83,.251,.174,1],[.995,.233,.162,.74],[1.3,.255,.173,.23],[1.435,.26,.165,0]])
 if(role==='shop')quad([-.21,.64,.244],[.21,.64,.244],[.21,1.36,.244],[-.21,1.36,.244],12)
 else if(role&&style.model)cut(role==='amina'?10:11,[[.315,.337,.278,1],[.47,.322,.256,.8],[.82,.282,.206,.22],[.965,.248,.18,0]])
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(faces);geo.computeVertexNormals()
 if(role&&role!=='shop'&&style.model){
  // A little extra clearance at the moving knee and a flaring hem.
  const stride=pos.slice()
  for(let k=0;k<stride.length;k+=3){
   const y=pos[k+1]
   if(y>=.83)continue
   stride[k+2]*=1+.78*clamp((.82-y)/.43,0,1)
   stride[k+1]+=.065*clamp((.71-y)/.4,0,1)
  }
  geo.morphAttributes.position=[new T.Float32BufferAttribute(stride,3)]
 }
 return printed39(body,geo)
}
function flap39(pack){
 const geo=new T.PlaneGeometry(.417,.177)
 const uv=geo.attributes.uv
 for(let i=0;i<4;i++)uv.setXY(i,(5+(i%2?.95:.05))/8,(i>1?.05:.95)/8)
 const flap=printed39(pack,geo);flap.rotation.y=pi;flap.position.set(0,1.25,-.435)
}

// Preview uses a separate character and never calls the shop's purchase path.
let mirror39=null
function enterMirror39(){
 const {root,cam}=smallStage(0x81b5ab)
 const stage=group(root)
 b(0,-.081,0,34,.15,18,0xe9ac6e)
 b(0,3,-2,34,6,.1,0x116365)
 for(const side of [-1,1]){
  const x=side*1.57
  for(let j=0;j<12;j++)b(x+side*(j*.18),2,-1.89,.139,4,.09,j%2?0x135651:0x155055)
  for(let j=0;j<9;j++){
   b(x, .37+j*.38,-1.82,.19,.19,.042,0xe48536,0,pi/4)
   b(x, .37+j*.38,-1.79,.109,.109,.039,0xffc553,0,pi/4)
  }
 }
 b(0,.126,-1.8,34,.25,.12,0x084342)
 b(0,.26,-1.8,34,.036,.16,gold)
 flush(stage,mat,false)
 const disc=new T.Mesh(new T.CircleGeometry(1.37,48),new T.MeshBasicMaterial({color:0x197579}))
 disc.position.set(0,1.49,-1.92);stage.add(disc)
 const matting=new T.Mesh(new T.CircleGeometry(1.25,48),new T.MeshBasicMaterial({color:0xfbd899}))
 matting.rotation.x=-pi/2;matting.position.y=.001;stage.add(matting)
 mirror39={root,cam,from:mode,piece:game.mtShirt||game.jersey?5:game.outfit||0,total:game.mtShirt||game.jersey?6:5,angle:.12,goal:.12,detail:false,run:false,blend:0,step:0,model:null}
 changeMirror39(0);show('fitting')
}
function closeMirror39(){
 clearGroup(mirror39.root);mirror39=null
}
function changeMirror39(n){
 const m=mirror39
 if(m.model){
  clearGroup(m.model.root);m.root.remove(m.model.root)
 }
 m.piece=(m.piece+n+m.total)%m.total
 const p=avatar(m.piece===5?game:{...game,outfit:m.piece,jersey:false,mtShirt:false})
 scene.remove(p.shade);p.shade.geometry.dispose()
 m.root.add(p.root);m.model=p
}
function mirrorPage39(){
 const m=mirror39
 const names=[L('Inicial','Original'),...clothingNames().slice(0,4),L('Equipa','Team')]
 const item=names[m.piece]
 const button=(cmd,label)=>btn('shop-mirror'+cmd,label)
 return '<section class="fit39"><style>.fit39{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:2.6dvh 2vw;font-size:clamp(12px,2.25dvh,18px)}.fit39 div{display:flex;align-items:center;gap:.38em}.fit39 strong{min-width:8em;text-align:center;font-weight:800;color:#ffedb5;line-height:1.08}.fit39 small{display:block;font-size:.7em;color:#b3dfd0;letter-spacing:.18em;margin-bottom:.4em}.fit39 button{padding:.63em .9em;min-height:38px}.fit39 .pick39{padding:.3em;background:#073f41;border-radius:.5em}.fit39 .pick39 button{font-size:1.35em;line-height:1;padding:.44em .8em;background:#ffbe47;color:#12383b}@media(max-width:410px){.fit39 button{padding:.6em .57em}}</style>'+
 '<div class="pick39">'+button('prev','‹')+'<strong aria-live="polite"><small>'+L('PROVADOR','FITTING ROOM')+'</small>'+item+'</strong>'+button('next','›')+'</div><div>'+
 button('exit',L('‹ Voltar','‹ Back'))+button('spin',L('Rodar','Turn'))+button('run',m.run?L('Parar','Stop'):L('Correr','Run'))+
 button('zoom',m.detail?L('Corpo','Full body'):L('Rosto','Face'))+'</div></section>'
}
function mirrorAct39(a){
 const m=mirror39
 if(a==='exit')return show(m.from)
 if(a==='prev'||a==='next')changeMirror39(a==='prev'?-1:1)
 if(a==='spin')m.goal+=pi/2
 if(a==='run')m.run=!m.run
 if(a==='zoom'){m.detail=!m.detail;m.goal=.12}
 ui.innerHTML=mirrorPage39()
}
function mirrorFrame39(dt,t){
 const m=mirror39,p=m.model,cam=m.cam
 m.angle=faceSmooth(m.angle,m.goal,1-Math.exp(-dt*9))
 m.blend+=(Number(m.run)-m.blend)*(1-Math.exp(-dt*8))
 m.step+=dt*m.blend*13
 p.root.rotation.y=m.angle
 p.pose(m.step,m.blend,m.blend,0,t,m.run?2:sin(t*1.4)>.35?1:7)
 cam.aspect=camera.aspect
 const y=m.detail?1.79:1.17
 cam.position.set(0,y+.075,m.detail?Math.max(1.23,.72/cam.aspect):Math.max(innerHeight<480?3.82:3.21,1.43/cam.aspect))
 cam.lookAt(0,y,0);cam.updateProjectionMatrix()
 renderer.render(m.root,cam)
}
