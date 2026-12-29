// Short street activities. The two masks also serve as the reward ledger.
// A round lives only while the player is in conversation with its host.
let round42=null,lead42=null
const prize42=k=>k===0?20:25
const stamps42=(g,k)=>k===0?g.baskets42:g.beats42
const known42=(k,g=game)=>!!(stamps42(g,k)&(1<<g.area))
const count42=n=>n.toString(2).split('1').length-1
const income42=g=>count42(g.baskets42)*prize42(0)+count42(g.beats42)*prize42(1)
const event42=k=>k===2&&errand48?step48(errand48):k===0?L('Cabaz da feira','Market basket'):L('Roda de batuque','Drum circle')
const link42=()=>btn('rua-guide',L('Vida no bairro','Neighbourhood life')+' · '+(count42(game.baskets42)+count42(game.beats42))+'/48','full')
const invite42=k=>btn('rua-play'+k,event42(k)+(known42(k)?L(' · Praticar',' · Practise'):' · +'+prize42(k)+' MT'),'full gold')
function board42(){
 const g=game
 return panel(L('Vida no bairro','Neighbourhood life'),'<div class="folio"><b>'+region()+'</b><span>'+shiftText()+'</span></div>'+
 '<p>'+L('Segue a seta até à pessoa e usa E a pé. Cada desafio paga uma vez por localidade. Podes repetir para treinar.','Follow the arrow on foot and press E by your host. Each game pays once per town. Replay for practice.')+'</p>'+
 board48()+[0,1].map(k=>'<h2>'+event42(k)+' · '+count42(stamps42(g,k))+'/24</h2><p>'+
 (k?L('Repete a sequência de três tambores com os vizinhos.','Echo your neighbours on three drums.'):L('Prepara a encomenda e dá o troco na banca.','Pack an order and count the change.'))+'</p>'+
 btn('rua-find'+k,(known42(k)?'✓ ':'' )+(k?L('Procurar a roda','Find the circle'):L('Procurar a banca','Find the stall'))+(known42(k)?'':' · +'+prize42(k)+' MT'),'full gold')).join('')+
 (lead42?btn('rua-stop',L('Retirar seta','Stop guiding'),'full'):'')+row(closeCard(),btn('book',L('Diário','Journal'))))
}
function host42(k){
 let best=null,d=Infinity
 for(const q of corners40){
  if(q.seller!==(k===0))continue
  const r=(game.x-q.x)**2+(game.z-q.z)**2
  if(r<d){best=q;d=r}
 }
 return best
}
function bearing42(){
 if(!lead42||mode!=='play')return
 const q=lead42.q
 if(!corners40.includes(q)){lead42=null;return}
 const dx=q.x-game.x,dz=q.z-game.z,d=Math.hypot(dx,dz)
 const el=by('street42')
 if(!el)return
 const a=Math.atan2(dx,-dz)-game.yaw
 const text=riding&&d<4?L('F · Sair','F · Exit'):d<.78?L('Um passo atrás','Step back'):d<=2.17?(hostNear42(lead42.k)?'E · '+event42(lead42.k):L('Vira-te para mim','Face me')):Math.round(d)+' m · '+q.p.day.name
 if(el.lastElementChild.textContent!==text)el.lastElementChild.textContent=text
 el.firstElementChild.style.transform='rotate('+a+'rad)'
}
function hostNear42(k){
 if(building||riding||swimming())return
 const q=k===2?lead42?.q:host42(k)
 if(q?.p.root.visible&&(k!==2||corners40.includes(q))&&Math.hypot(q.x-game.x,q.z-game.z)<=2.18)return q
}
function meet42(q,k){
 if(!q||!corners40.includes(q)||q.seller!==(k===0)||building||riding||swimming()||
  !q.p.root.visible||Math.hypot(q.x-game.x,q.z-game.z)>2.18)return
 const g=game
 if(trustScore()<35){speaker=q.p;return show('streetChat')}
 lead42=null;speaker=q.p
 const seed=g.area+shiftNow()*7+Math.floor(g.seconds/60)
 const want=[1+seed%3,1+Math.floor(seed/3)%2,(seed+1)%3],prices=[10,15,5]
 const cost=want.reduce((s,v,i)=>s+prices[i]*v,0),paid=cost<50?50:100
 const song=Array.from({length:4+g.area%3},(_,i)=>(seed+i+(i%2)*((seed>>2)%2)+Math.floor(i/3))%3)
 round42={area:g.area,q,k,want,prices,cost,paid,bag:[0,0,0],song,played:[],listen:-1,start:0,done:false,feedback:'',cash:false}
 show('round42')
}
function drum42(i){
 tone([132,194,285][i],.19,.095,0,.53)
 tone([274,392,580][i],.077,.032,0,.72)
}
function beatFrame42(ms){
 const r=round42
 if(!r||r.listen<0||document.hidden)return
 if(!r.start){r.start=ms;return}
 if(ms-r.start<680){
  if(ms-r.start>=440&&r.listen>0&&!r.gap){
   r.gap=true
   by('drum42-'+r.song[r.listen-1])?.classList.toggle('hit42',false)
  }
  return
 }
 r.gap=false
 r.start=ms
 if(r.listen>=r.song.length){r.listen=-1;show('round42');return}
 const key=r.song[r.listen++]
 drum42(key)
 for(let i=0;i<3;i++)by('drum42-'+i)?.classList.toggle('hit42',i===key)
 const caption=by('beat42')
 if(caption)caption.textContent=r.listen+' / '+r.song.length+' · '+drums42()[key]
}
const drums42=()=>[L('Grave','Low'),L('Médio','Mid'),L('Agudo','High')]
const produce42=()=>[L('Manga','Mango'),L('Laranja','Orange'),L('Banana','Banana')]
function icon42(i,k){
 const fill=['#f89638','#59b49b','#f4cf56'][i]
 const drum='<path fill="'+fill+'" d="M14 21h44l-6 35Q36 64 20 56Z"/><path fill="none" stroke="#7a3429" stroke-width="2.4" d="M16 24l9 31 11-28 11 28 9-31M19 49q17 7 34 0"/><ellipse fill="#804229" cx="36" cy="22" rx="23" ry="11"/><ellipse fill="#ffe1a6" cx="36" cy="19" rx="23" ry="10"/><path stroke="#b96931" stroke-width="2" fill="none" d="M21 19q15-12 30 0"/>'
 const fruit=['<path fill="#e77934" d="M37 13C9 10 6 57 26 59s37-15 31-30Q52 15 37 13"/><path fill="#ffb42f" d="M38 15C16 13 9 52 25 54Q56 41 38 15"/>','<circle cx="36" cy="37" r="23" fill="#f48722"/><path d="M20 36q2-13 15-15" stroke="#ffc747" stroke-width="6" fill="none"/>','<path fill="#e3a21d" d="M13 25Q29 62 55 12l6 3Q52 80 9 31Z"/><path fill="#ffdb52" d="M14 19Q38 54 52 10l5 2Q41 65 10 23Z"/>'][i]
 return '<svg aria-hidden="true" viewBox="0 0 72 68" style="width:100%;height:clamp(39px,8vh,79px)">'+(k?drum:fruit+(i===2?'':'<path fill="#3a8757" d="M37 16Q39 0 57 7Q51 18 37 16"/>'))+'</svg>'
}
const style42='<style>.pads42{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:10px 0}.pads42 button{background:#ffefcb;color:#14393c;display:block;min-width:0;font-size:clamp(11px,1.7vw,15px);padding:7px 2px;line-height:1.4}.pads42 button.hit42{background:#ffc044;outline:3px solid #fff}.pads42 b{display:block;font-size:1.18em}.score42{display:flex;gap:5px;justify-content:center;margin:12px auto}.score42 span{padding:6px 9px;font-weight:bold;border-radius:5px;background:#ffffff17}.score42 .hit42{background:#ffc044;color:#14393c}</style>'
function playPage42(){
 const r=round42,{k,q,want,prices,bag,cash,paid,cost,song,played}=r
 const head='<div class="folio"><b>'+q.p.day.name+'</b><span>'+region()+'</span></div>'
 const say=r.feedback?'<p role="status">'+r.feedback+'</p>':''
 let body
 if(r.done)body='<h2>✓ '+L('Concluído','Completed')+'</h2>'+say+btn('rua-again',L('Praticar','Practise'),'full')+link42()
 else if(!k&&cash){
  const change=paid-cost
  const opts=[change,change+5,change>10?change-10:change+10],j=(want[0]+want[1])%3
  body='<p>'+L('Recebeste ','You received ')+paid+' MT. '+L('Quanto devolves?','How much change?')+'</p>'+
  logCard40(L('Conta','Bill'),want.map((n,i)=>n+' × '+produce42()[i]+' · '+prices[i]+' MT').join('<br>'))+say+
  '<div class="pads42">'+opts.map((_,i)=>btn('rua-cash'+((i+j)%3),opts[(i+j)%3]+' MT')).join('')+'</div>'
 }else if(!k)body='<p>'+L('Toca na fruta até completar cada quantidade. Mais um toque volta a zero.','Tap the fruit to match each quantity. One more tap resets it.')+'</p>'+
  '<div class="pads42">'+produce42().map((name,i)=>btn('rua-fruit'+i,icon42(i,0)+name+'<b>'+(bag[i]===want[i]?'✓ ':'')+bag[i]+' / '+want[i]+'</b>'+prices[i]+' MT')).join('')+'</div>'+
  say+btn('rua-pack',L('Fechar o cabaz','Pack basket'),'gold full')
 else{
  const listening=r.listen>=0
  body='<p id="beat42" role="status">'+(listening?L('Observa os tambores…','Watch the drums…'):L('Vê e ouve a sequência. Depois toca pela mesma ordem.','Watch and listen. Then play the same sequence.'))+'</p>'+
   '<div class="score42">'+song.map((_,i)=>'<span class="'+(played.length>i?'hit42':'')+'">'+(played.length>i?played[i]+1:'·')+'</span>').join('')+'</div>'+
   '<div class="pads42">'+drums42().map((name,i)=>'<button id="drum42-'+i+'" data-act="rua-beat'+i+'" '+(listening?'disabled':'')+'>'+icon42(i,1)+'<b>'+(i+1)+' · '+name+'</b></button>').join('')+'</div>'+say+
   (listening?'':btn('rua-listen',r.heard?L('Repetir sequência','Play again'):L('Ouvir sequência','Play pattern'),'gold full'))
 }
 return style42+panel(event42(k),head+body+closeCard())
}
function win42(r){
 const g=game,first=!known42(r.k)
 if(r.done)return
 r.done=true
 if(first){
  g[r.k?'beats42':'baskets42']|=1<<g.area
  g.coins+=prize42(r.k)
  save()
 }
 r.feedback=(r.k?L('Já podes tocar connosco!','You can join our circle!'):L('Certinho! Já posso atender o próximo cliente.','Exactly right! Now I can serve the next customer.'))+
  (first?'　+'+prize42(r.k)+' MT':' · '+L('Treino','Practice'))
 chime(true);show('round42')
}
function act42(a){
 if(a.endsWith('48')||/^tune48[01]$/.test(a))return action48(a)
 if(a==='near'&&mode==='play'&&lead42?.k===2){
  const q=hostNear42(2)
  if(q&&errand48){speaker=q.p;return show('streetChat')}
  return
 }
 if(a==='guide')return show('district42')
 if(mode==='district42'){
  if(a==='stop'){lead42=null;return show('play')}
  if(!/^find[01]$/.test(a))return
  const k=+a[4],q=host42(k)
  if(!q)return note(L('Volta à rua para encontrar os vizinhos.','Go outside to find your neighbours.'))
  lead42={q,k};return show('play')
 }
 if(a==='near'&&mode==='play'&&lead42)return meet42(hostNear42(lead42.k),lead42.k)
 if(/^play[01]$/.test(a)&&(mode==='streetChat'||mode==='conduct')){
  const k=+a[4],host=mode==='conduct'?neighbours():speaker
  const q=corners40.find(q=>q.p===host)
  if(q)return meet42(q,k)
  return
 }
 const r=round42
 if(mode!=='round42'||!r||game.area!==r.area||r.q.p!==speaker||!corners40.includes(r.q))return
 if(r.done){if(a==='again')return meet42(r.q,r.k);return}
 r.feedback=''
 if(r.k){
  if(r.listen>=0)return
  if(a==='listen'){r.listen=0;r.start=0;r.heard=true;r.played=[];return show('round42')}
  if(!/^beat[012]$/.test(a))return
  const i=+a[4]
  drum42(i)
  if(!r.heard)return
  if(i!==r.song[r.played.length]){
   r.feedback=L('Vamos do início. Podes ouvir outra vez.','Start again. You can replay the pattern.');r.played=[]
  }else if(r.played.push(i)===r.song.length)return win42(r)
 }else if(!r.cash){
  if(/^fruit[012]$/.test(a)){
   const i=+a[5]
   r.bag[i]=(r.bag[i]+1)%(r.want[i]+1)
   tone(360+80*i,.06,.03)
  }else if(a==='pack'){
   if(r.bag.every((n,i)=>n===r.want[i]))r.cash=true
   else r.feedback=L('Ainda falta fruta. Confere os números.','Some fruit is missing. Check the numbers.')
  }else return
 }else if(/^cash[012]$/.test(a)){
  if(a==='cash0')return win42(r)
  r.feedback=L('O cabaz custa ','The basket costs ')+r.cost+L(' MT. Tenta de novo.',' MT. Try again.')
 }else return
 show('round42')
}

// Keep simulated positions current, but skip skeletal transforms for hidden actors.
// A returning actor always receives a complete world-matrix update.
function trim42(root){
 const update=root.updateMatrixWorld
 let slept=false
 root.traverse(o=>{
  if(o.isInstancedMesh){o.updateMatrix();o.matrixAutoUpdate=false}
 })
 root.updateMatrixWorld=function(force){
  if(!this.visible){slept=true;return}
  update.call(this,force||slept);slept=false
 }
}
// Predict the player's path in the pedestrian's own lane. Retreat up to a
// metre along that lane, pause and then resume the original destination.
function yield42(w,len,dt){
 const [x,z,dx,dz]=w.lane,g=game,nx=dx/len,nz=dz/len
 const rx=x+nx*w.d-g.x,rz=z+nz*w.d-g.z,d2=rx*rx+rz*rz
 w.caution=Math.max(0,(w.caution||0)-dt)
 if(d2>64||building||swimming())return false
 const speed=riding?throttle:0
 const along=(rx*sin(g.yaw)-rz*cos(g.yaw))*Math.sign(speed)
 const cross=Math.abs(rx*cos(g.yaw)+rz*sin(g.yaw))
 const risk=Math.abs(speed)>2.6&&along>0&&along<Math.min(8,1.9+Math.abs(speed)*.78)&&cross<1.65
 const blocked=!riding&&d2<2.65&&w.dir*(rx*nx+rz*nz)<0
 if(!risk&&!blocked)return false
 if(risk){
  const dot=rx*nx+rz*nz
  const step=dot>=0?1:-1
  w.d=clamp(w.d+step*dt*2.7,0,len)
  w.caution=.95;w.rest=Math.max(w.rest,.92)
 }else w.rest=Math.max(w.rest,.26)
 return true
}
function localLine42(seller,turn,offset,d){
 if(storm38.value>.37)return seller?L('Vamos proteger a fruta da chuva!','Keep the fruit out of the rain!'):exchange40(turn,offset)
 if(d<6&&known42(seller?0:1)){
  if(seller)return L('Olha quem me ajudou na banca!','Look who helped at my stall!')
  return turn?L('Sim! Hoje toca connosco.','Yes! Our new drummer is back.'):L('Lembras-te de quem acertou o ritmo?','Remember who got the beat right?')
 }
 if(!seller&&game.vote39&&Math.floor((game.seconds+offset)/14)%3===2)
  return turn?plans41()[game.vote39-1][2]+L(' em ponto.',' sharp.'):L('A que horas sai a nova carreira?','When does the new service leave?')
 return seller?pitch40():exchange40(turn,offset)
}
// One vertex-coloured mesh for the woven tray, fruit, stems and leaves.
// Shared across vendors. No textures, lights or extra passes per item.
let basketMesh42
function tray42(parent){
 if(!basketMesh42){
  const pos=[],colors=[],c=new T.Color()
  function tri(a,b,d,col){
   pos.push(...a,...b,...d);c.setHex(col)
   for(let n=0;n<3;n++)colors.push(c.r,c.g,c.b)
  }
  function bands(x,z,n,rings,hues){
   const pt=(i,j)=>[x+cos(i*2*pi/n)*rings[j][0],rings[j][1],z+sin(i*2*pi/n)*rings[j][2]]
   for(let j=0;j<rings.length-1;j++)for(let i=0;i<n;i++){
    const h=hues[j%hues.length],col=h[i%h.length]
    const a=pt(i,j),b=pt(i+1,j),d=pt(i,j+1),e=pt(i+1,j+1)
    tri(a,d,b,col);tri(b,d,e,col)
   }
  }
  bands(0,0,24,[[0,-.052,0],[.341,-.052,.185],[.391,.019,.22],[.407,.054,.247],[.417,.09,.25],[.432,.119,.266],[.398,.12,.236],[0,.066,0]],[[0x743418],[0xaf5926,0x893d24],[0xffaf46,0xefe2a0],[0x196a67,0x99311a,0x196a67],[0xf39237,0xc36a28],[0xffbf58],[0x80391f]])
  for(let j=0;j<8;j++){
   const x=(j%4-1.5)*.165,z=j<4?-.091:.091,y=.16+.029*sin(j*4)
   const h=[0xffb219,0xe96519,0x9abb2e][j%3]
   bands(x,z,8,[[0,y-.08,0],[.074,y-.032,.077],[.08,y+.024,.079],[.057,y+.072,.045],[0,y+.084,0]],[[0xb04418],[h],[h],[0xffcb3e,h]])
   tri([x,y+.079,z],[x-.05,y+.137,z],[x+.025,y+.095,z+.019],0x316729)
   tri([x,y+.081,z],[x+.033,y+.123,z+.034],[x+.073,y+.119,z],0x528126)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
  basketMesh42=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 }
 const m=basketMesh42.clone();m.position.set(0,.94,.49);m.receiveShadow=true;parent.add(m)
 return m
}

// Extra margin for shadows and for actors who may step into the shot.
// Routing stays active even when the pose and draw can be skipped.
const visible42=new T.Frustum(),projection42=new T.Matrix4(),bound42=new T.Sphere(new T.Vector3(),2.25)
function inView42(x,z){
 bound42.center.set(x,1,z)
 return visible42.intersectsSphere(bound42)
}

// A neighbourhood errand belongs to one visit. Keep references to the actual
// hosts, never to the nearest person of the same type in another street.
let errand48=null,encore48=null
const title48=()=>L('Recado da banca','A message from the stall')
const beatName48=i=>i?L('Passo ligeiro','Quick step'):L('Maré mansa','Gentle tide')
const patterns48=[[0,-1,1,0,-1,2,1,-1],[0,2,1,2,-1,1,0,2]]
function reset48(){errand48=encore48=null}
function guide48(){
 const r=errand48
 if(!r||r.area!==game.area||!corners40.includes(r.from)||!corners40.includes(r.to))return
 lead42={q:r.stage===1?r.to:r.from,k:2}
 return show('play')
}
function board48(){
 const r=errand48
 if(!r)return btn('rua-start48',title48()+' · '+L('Procurar a banca','Find the stall'),'full')
 const who=r.stage===1?r.to:r.from
 return '<h2>'+title48()+'</h2><p>'+step48(r)+' · '+who.p.day.name+'</p>'+
 row(btn('rua-resume48',L('Seguir','Follow'),'gold'),btn('rua-cancel48',L('Deixar o recado','Cancel errand')))
}
function step48(r){
 return [L('Ouvir o pedido','Hear the request'),L('Escolher o ritmo','Pick a rhythm'),L('Levar a resposta','Bring the reply')][r.stage]
}
function request48(){
 if(storm38.value>.37)return L('A chuva bate na lona e a roda responde. Que ritmo vai tocar a seguir?','The rain taps the awning and the circle answers. What will they play next?')
 return [
 L('Estamos a abrir as bancas. Que ritmo vai acordar o mercado?','We are opening the stalls. What tune will wake the market?'),
 L('Cada caixa que pousamos faz um som diferente. Que ritmo nos manda a roda?','Every crate we put down makes a different sound. What beat will the circle send us?'),
 L('Guardámos um prato para quem está a tocar. Que ritmo vamos ouvir ao almoço?','We saved a plate for the musicians. What will they play over lunch?'),
 L('Antes de fechar a banca, queria dançar uma última vez. Que ritmo vai tocar a roda?','I want one last dance before I close. What will the circle play?')
 ][shiftNow()]
}
function message48(p){
 const r=errand48
 if(!r||r.area!==game.area||(r.stage===1?r.to:r.from).p!==p)return ''
 const title=p.day.name+' · '+title48()
 const body=r.stage===0?speech(request48())+'<p class="mini">'+L('Leva o pedido a ','Take the request to ')+r.to.p.day.name+L(' e volta com a resposta antes de saíres da zona.',' and return before leaving the area.')+'</p>'+btn('rua-take48',L('Levar o recado','Take the message'),'gold full'):
 r.stage===1?speech(r.from.p.day.name+L(' quer música na banca? Escolhe tu. Nós tocamos e tu levas a resposta!',' wants music at the stall? You choose. We will play it and you can take the answer back!'))+
 [0,1].map(i=>btn('rua-tune48'+i,'♫ '+beatName48(i)+' · '+(i?L('rápido','fast'):L('lento','slow')),'full gold')).join(''):
 speech(beatName48(r.tune)+L('! É mesmo o que faltava aqui na banca. Vamos lá!','! Just what this stall needed. Let’s go!'))+
 btn('rua-finish48',L('Bater palmas em conjunto','Clap along'),'gold full')
 return panel(title,body+row(closeCard(),btn('rua-guide',L('Vida no bairro','Neighbourhood life'))),'dialog')
}
function action48(a){
 if(mode==='district42'){
  if(a==='cancel48'){errand48=null;if(lead42?.k===2)lead42=null;return show('district42')}
  if(a==='resume48')return guide48()
  if(a!=='start48'||errand48)return
  const from=host42(0)
  let to=null,dist=Infinity
  if(from)for(const q of corners40){
   if(q.seller)continue
   const d=(q.x-from.x)**2+(q.z-from.z)**2
   if(d<dist){to=q;dist=d}
  }
  if(!to)return note(L('Procura uma rua com banca e roda de batuque.','Find a street with a stall and a drum circle.'))
  errand48={area:game.area,from,to,stage:0,tune:0}
  return guide48()
 }
 if(mode!=='streetChat'||trustScore()<35||!speaker?.day||riding||building||swimming())return
 const p=speaker,v=p.root.position
 if(!p.root.visible||Math.hypot(game.x-v.x,game.z-v.z)>2.18)return
 if(a==='hello48'&&cityPeople.includes(p)&&!p.day.met48){
  const friend=streetNames18.indexOf(p.day.name)
  if(friend>=0&&!(game.friends75&(1<<friend))){game.friends75|=1<<friend;save()}
  p.day.met48=true;p.day.rest=Math.max(p.day.rest,1.65)
  p.day.next48=game.seconds+10
  show('play');react40(p,6);return
 }
 const r=errand48
 if(!r||r.area!==game.area||(r.stage===1?r.to:r.from).p!==p||!corners40.includes(r.from)||!corners40.includes(r.to))return
 if(!r.stage&&a==='take48'){r.stage=1;return guide48()}
 if(r.stage===1&&/^tune48[01]$/.test(a)){
  r.tune=Number(a.slice(-1));r.stage=2
  encore48={q:r.to,tune:r.tune,start:game.seconds,last:-1}
  return guide48()
 }
 if(r.stage===2&&a==='finish48'){
  encore48={q:r.from,tune:r.tune,start:game.seconds,last:-1}
  errand48=null;lead42=null;show('play')
  note('✓ '+title48()+' · '+beatName48(r.tune))
 }
}
// Use the game clock for both the sound and the pose. No queued timeouts
// or extra meshes. Late frames skip beats instead of playing a burst.
function perform48(q,t,d,offer){
 const e=encore48
 if(!e||q!==e.q)return
 const phase=(t-e.start)/(e.tune?.216:.32),beat=Math.floor(phase)
 if(beat<0||beat>=16){encore48=null;return}
 const key=patterns48[e.tune][beat%8],p=q.p
 const lift=key<0?0:Math.max(0,1-(phase-beat)*1.65)
 if(beat!==e.last){
  e.last=beat
  if(key>=0&&d<8&&!document.hidden&&sound&&effectsVol>0){
   drum42(key)
   if(q.seller)noiseHit(.083,.16,2900)
  }
 }
 p.head.rotation.x=.14*lift
 p.body.rotation.z=.06*sin(phase*pi*.5)
 clap48(p,lift)
 if(q.seller&&d<3&&!riding&&walkMix<.12&&hero.root.visible)clap48(hero,lift)
 offer(p,'♫ '+beatName48(e.tune),7)
}
function clap48(p,lift){
 for(let i=0;i<2;i++){
  const side=i?1:-1
  p.arms[i].rotation.x=-.64;p.elbows[i].rotation.x=-1.16
  p.arms[i].rotation.z=side*(.22-.72*lift)
 }
}
function returnHello48(p,w,dist,t){
 if(!w.met48||mode!=='play'||riding||building||w.caution>0||trustScore()<35)return
 if(dist>4.5)w.away48=true
 else if(w.away48&&dist<2.7&&dist>1&&t>=w.next48&&t>cool40&&!notice40){
  w.away48=false;w.next48=t+22;w.rest=Math.max(w.rest,1.45);react40(p,7)
 }
}
