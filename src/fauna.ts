// Two low-poly roaming species. Danger requires close contact and stops at the shoreline.
let hazardArea=-1,animalTime=0,animalStrike=0
function wildModel(sea){
 const o=group(),hide=sea?0x537d8b:0x826242
 b(0,0,0,.86,.74,1.64,hide);b(0,-.22,.2,.73,.38,1.91,sea?0xcbdad1:0x6c4b35)
 b(0,.02,.95,.64,.55,.65,hide);b(0,-.04,1.36,.49,.27,.36,sea?0x70949a:dark)
 for(const j of [-1,1]){
  b(j*.316,.12,1.12,.085,.09,.09,0x131e27)
  if(sea)b(j*.58,-.07,.16,.78,.11,.46,hide,j*.42)
  else {b(j*.25,.34,.92,.18,.38,.25,dark,0,-j*.34);b(j*.229,-.06,1.47,.09,.21,.09,creamWild)}
 }
 if(sea){b(0,.51,-.16,.12,.6,.55,hide,0,0,-.41);b(0,0,-1,.53,.47,.64,hide)}
 flush(o,mat,false)
 const tail=group(o,0,0,sea?-1.29:-.82)
 b(0,0,-.26,.25,.24,.59,hide)
 if(sea)for(const j of [-1,1])b(0,j*.22,-.56,.13,.64,.23,hide,0,0,-j*.52)
 flush(tail,mat,false)
 const legs=[]
 if(!sea)for(const j of [-1,1])for(const a of [-1,1]){
  const leg=group(o,.29*j,-.19,.54*a);b(0,-.25,0,.18,.52,.22,dark);flush(leg,mat,false);legs.push(leg)
 }
 o.visible=false;return {o,tail,legs}
}
const creamWild=0xffebbf,shark=wildModel(true),bushPig=wildModel(false)
function wildTick(dt){
 const g=game,a=g.area,sea=[0,2,5,6,17,18,19].includes(a),jungle=[3,7,10,11].includes(a)
 shark.o.visible=bushPig.o.visible=false
 if(!sea&&!jungle)return ''
 const {o,tail,legs}=sea?shark:bushPig
 const [x,z]=sea?(a===0?[8,24]:a===2?[70,17]:[5,70]):[centre(a)[0]+7,centre(a)[1]+5]
 if(hazardArea!==a){hazardArea=a;animalStrike=0;animalTime=.2}
 animalTime+=dt;animalStrike-=dt
 const t=animalTime*(sea?.49:.41),xx=x+cos(t)*(sea?2.4:1.8),zz=z+sin(t)*1.32
 o.position.set(xx,sea?(submerged?-3.66:-.82)+.17*sin(t*4):.72,zz)
 o.rotation.y=Math.atan2(-sin(t)*(sea?2.4:1.8),cos(t)*1.32);o.visible=true
 tail.rotation.y=sin(7*t)*.5
 legs.forEach((l,i)=>l.rotation.x=.39*sin(t*10+(i===1||i===2?pi:0)))
 const d=Math.hypot(g.x-xx,g.z-zz)
 if(peace44||riding||sea&&!swimming()||d>4.1)return ''
 if(d<1.48&&animalStrike<=0){
  animalStrike=2.25;hurtPlayer(sea?26:17,sea?L('Um tubarão apanhou-te.','A shark caught you.'):L('Foste atingido por um porco-bravo.','A bushpig knocked you down.'))
 }
 return sea?L('Tubarão · Afasta-te da barbatana','Shark · Swim away from the fin'):L('Porco-bravo · Mantém a distância','Bushpig · Keep your distance')
}
function smallStage(bg){
 const root=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.04,90)
 root.background=new T.Color(bg)
 root.add(new T.HemisphereLight(0xfff1cf,0xffbfa0,1.94))
 const keyLight=new T.DirectionalLight(0xffe2af,2.1)
 keyLight.position.set(-6,10,4);root.add(keyLight)
 return {root,cam}
}
let fishSet=null,castAge=0,reeling=0,landed=false
function startCast(){
 if(!fishSet){
  const {root,cam}=smallStage(0xffbe88)
  b(0,-.2,0,80,.4,68,0x16858f)
  for(let n=0;n<110;n++)b(sin(n*31)*11,.018,-3+cos(n*3.46)*11,.3+n%4*.31,.03,.058,n%3?0x3eb9b4:0xfac891)
  for(let n=0;n<10;n++)b(0,.19,3.05+n*.39,7,.45,.368,n%2?0xad6533:0xc87c46)
  for(let j of [-1,1])b(j*2.92,.54,3.27,.33,1.5,.33,wood)
  for(let i=0;i<15;i++)b(-22+i*3,0,-19,4,2+4*Math.abs(cos(i*.75)),6,0x44886f)
  b(-6,5,-18,2.35,2.35,.4,0xfff49c)
  flush(root)
  const rod=group(root,1.33,.91,3.91)
  for(let j=0;j<9;j++)b(0,.21+j*.392,0,.116-j*.009,.4,.116-j*.009,j<2?wood:j%2?0x28343f:gold)
  b(0,.37,0,.33,.29,.22,ironFish);flush(rod)
  const bob=group(root);b(0,.08,0,.22,.23,.22,white);b(0,.24,0,.22,.12,.22,red);b(0,.42,0,.046,.3,.046,red)
  b(0,-.17,0,.028,.36,.028,ironFish);b(.048,-.35,0,.12,.03,.03,ironFish);b(.104,-.312,0,.027,.1,.027,ironFish);flush(bob)
  const cord=group(root);b(0,0,0,.019,1,.019,white);flush(cord)
  const fish=group(root)
  b(0,0,0,.97,.45,.34,0xef873c);b(.04,-.17,0,.84,.19,.34,creamWild)
  b(0,.24,0,.39,.18,.12,red);b(.35,.05,.18,.08,.08,.04,ironFish)
  b(-.61,0,0,.35,.39,.12,gold,0,.73);flush(fish)
  const ripples=new T.Mesh(new T.RingGeometry(.88,1,20),new T.MeshBasicMaterial({color:0x94ebdc,side:T.DoubleSide}))
  ripples.rotation.x=-pi/2;root.add(ripples)
  fishSet={root,cam,bob,rod,cord,fish,ripples}
 }
 by('note').className='';castAge=reeling=0;landed=false;cast=-pi/2;show('fishing')
}
const ironFish=0x293c48
function endCast(){reeling=0}
function reelFish(){
 if(mode!=='fishing'||reeling||castAge<.85)return
 reeling=.001;landed=Math.abs(sin(cast))<.26
 noiseHit(.26,.09,930);const e=by('reelMsg');if(e)e.textContent=landed?L('Apanhaste um peixe!','You caught one!'):L('Escapou…','It got away…')
}
function fishHud(){return '<div class="cup"><span>'+L('Pesca à linha','Handline fishing')+' · '+fishPrice60(game)+' MT</span>'+closeCard()+'</div><div class="reel"><b id="reelMsg">'+L('Puxa na faixa verde','Pull in the green zone')+'</b><div class="waterline"><i id="float"></i></div>'+btn('pull',key('E')+L('Puxar','Pull'),'gold')+'</div>'}
function castFrame(dt){
 const {root,cam,bob,rod,cord,fish,ripples}=fishSet
 castAge+=dt
 const u=clamp(castAge/.85,0,1),r=clamp(reeling/1.12,0,1)
 if(u===1&&!reeling)cast+=dt*2.8
 by('float').style.left=(50+49*sin(cast))+'%'
 rod.rotation.z=.25;rod.rotation.x=-.32-.8*u+.72*r
 const lineTop=rod.localToWorld(new T.Vector3(0,3.53,0))
 bob.position.set(.48*(1-u)+.14*cos(cast),.03+2.55*(1-u)+sin(pi*u)*1.37+.056*sin(2*cast)+r*2.44,2.76-4.7*u+4.01*r)
 const vector=lineTop.clone().sub(bob.position)
 cord.position.copy(lineTop).lerp(bob.position,.5);cord.scale.y=vector.length();cord.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),vector.normalize())
 fish.visible=landed&&r>.06;fish.position.copy(bob.position);fish.position.y-=.68;fish.rotation.z=1.21+.26*sin(reeling*19);fish.rotation.y=.43*cos(reeling*18)
 ripples.position.set(bob.position.x,.04,bob.position.z);ripples.scale.setScalar(.24+.88*((castAge*.97)%1));ripples.visible=u===1&&r<.22
 cam.aspect=camera.aspect;cam.position.set(.4,3.51,6.9+Math.max(0,1/cam.aspect-1)*1.87);cam.lookAt(0,.93,.1);cam.updateProjectionMatrix();renderer.render(root,cam)
 if(reeling&&(reeling+=dt)>1.65){
  if(landed){game.catchCount++;game.coins+=fishPrice60(game);game.bonus60+=fishPrice60(game)-60;chime(true)}
  keep('play',landed?L('Peixe vendido · +','Fish sold · +')+fishPrice60(game)+' MT':L('Escapou!','It got away!'))
 }
}
