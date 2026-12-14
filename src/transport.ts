// Each vehicle shares a single batch, including the wheel rims and glass.
let motor=0,throttle=0,banking=0,chase=0
function buildRide(car){
 const root=group(),ink=0x15232c,glass=0x1f5264,body=car?0xf8ba46:0xcf4633
 for(const j of [-1,1]){
  for(const k of (car?[-1,1]:[0])){
   const x=k*.72,z=j*(car?1.05:.71)
   for(let t=0;t<4;t++)b(x,.35,z,.24,.64,.33,ink,0,0,t*pi/4)
   b(x,.35,z,.27,.34,.34,0x9ba6a7);b(x,.35,z,.3,.15,.15,white)
  }
  b(car?.56*j:.12*j,car?.74:.85,car?1.62:.94,car?.35:.12,.17,.09,0xfff8cf)
  b(car?.56*j:.12*j,.76,car?-1.62:-.92,car?.38:.14,.18,.11,0xd43627)
 }
 if(car){
  b(0,.65,0,1.56,.55,3.22,body);b(0,.98,-.15,1.47,.26,2.7,body)
  b(0,1.31,-.19,1.42,.61,1.92,glass);b(0,1.65,-.19,1.5,.13,2.05,white)
  for(const j of [-1,1]){
   for(const z of [-1.12,-.22,.73])b(.71*j,1.35,z,.07,.57,.085,body)
   b(.79*j,.82,0,.055,.08,2.85,white);b(j*.83,1.21,.69,.23,.15,.18,ink)
   b(0,.45,j*1.61,1.52,.15,.1,ink)
  }
  b(0,.62,-1.64,.55,.19,.06,white);b(0,.8,1.62,.61,.18,.11,ink)
 }else{
  b(0,.59,0,.38,.45,1.18,ink);b(0,.81,-.04,.45,.22,1.48,body)
  b(0,.91,-.27,.44,.12,.91,ink);b(0,.91,.71,.43,.51,.34,body)
  b(0,1.18,.57,1.02,.09,.09,ink);b(.25,.5,-.64,.14,.17,.72,0x919384)
 }
 flush(root);root.visible=false;return root
}
const scooter=buildRide(false),auto=buildRide(true)
function park(){
 hushRide()
 riding=false;motor=throttle=banking=chase=0
 bicycle.visible=scooter.visible=auto.visible=false;cockpit.visible=false
}
function clearRide(x,z,yaw,id){
 if(!free(x,z)||seaAt(game.area,x,z))return false
 for(let u of [-1,0,1])for(let v of [-1,0,1]){
  const a=u*(id===3?.62:.18),b=v*(id===3?1.32:.6)
  const px=x+a*cos(yaw)+b*sin(yaw),pz=z+a*sin(yaw)-b*cos(yaw)
  if(!free(px,pz)||seaAt(game.area,px,pz))return false
 }
 return true
}
function rideSelect(i){
 if(!i){dismount();return keep('play')}
 if(building||swimming()||i!==1&&!clearRide(game.x,game.z,game.yaw,i))return note(L('Procura um espaço livre em terra.','Find a clear space on land.'))
 if(!owns(i)&&!hired(i)){
  if(game.coins<price[i])return note(L('Saldo insuficiente.','Not enough money.'))
  game.garage|=1<<(i-2);game.coins-=price[i]
 }
 park();fleetArea=-1;game.usedRide=i;game.parked=game.parked.filter(p=>p[0]!==i);riding=true;motor=i===1?0:i;jump=lift=0;hero.root.rotation.y=pi-game.yaw
 return keep('play',vehicleName(i))
}
function drive(dt,f,r){
 const g=game,car=motor===3
 if(!g.fuel||!g.condition)f=throttle=0
 const delta=clamp(f,-1,1)*(f<0?4:car?12:10)-throttle
 throttle+=clamp(delta,-dt*14,dt*(f?8:12))
 const y=g.yaw+clamp(r,-1,1)*dt*(car?1.95:2.4)*(throttle<-.2?-1:1)
 if(clearRide(g.x,g.z,y,motor))g.yaw=y
 banking+=(-r*throttle*(car?.004:.022)-banking)*(1-Math.exp(-dt*7))
 const dx=dt*throttle*sin(g.yaw),dz=-dt*throttle*cos(g.yaw)
 const count=Math.max(1,Math.ceil(Math.abs(dt*throttle)/.2))
 for(let i=0;i<count;i++){
  if(roadOccupied(g.x+dx/count,g.z+dz/count)||!clearRide(g.x+dx/count,g.z+dz/count,g.yaw,motor)){throttle=0;break}
  g.x+=dx/count;g.z+=dz/count
 }
}
function vehiclePose(dt,speed,r){
 const g=game
 chase+=((riding?Math.min(1,speed/10):0)-chase)*(1-Math.exp(-dt*4))
 scooter.visible=motor===2&&!g.first
 auto.visible=motor===3&&!g.first
 if(motor){
  const obj=motor===3?auto:scooter
  obj.position.copy(hero.root.position);obj.rotation.y=hero.root.rotation.y=pi-g.yaw
  obj.rotation.z=banking
  hero.body.position.y+=.18;hero.body.rotation.x=.24;hero.body.rotation.z=banking
  for(let j=0;j<2;j++){hero.legs[j].rotation.x=-.87;hero.arms[j].rotation.x=-1.16}
 }else if(riding){
  banking+=(-r*chase*.22-banking)*(1-Math.exp(-dt*7))
  hero.body.rotation.z=bicycle.rotation.z=banking
 }
 const out=by('speedo')
 if(out){out.hidden=!riding;if(riding)out.textContent=Math.round(speed*3.6)+' km/h'}
}
