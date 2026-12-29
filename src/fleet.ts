// A local hire expires when crossing a region boundary. Private vehicles can be recalled from the garage.
let fleetArea=-1,carChoice=0
const hireFees=[0,0,24,45],roadside=[null,bicycle.clone(),scooter.clone(),auto.clone()]
for(const o of roadside.slice(1)){scene.add(o);o.visible=false}
function hired(i){return game.rental===i&&game.leaseArea===game.area}
function dismount(){
 if(!riding)return
 const g=game,id=motor||1
 // Search both doors, then the rear and front. Never drop a rider in traffic.
 let exit=null
 const c=cos(g.yaw),s=sin(g.yaw)
 for(const [u,v] of [[1.3,0],[-1.3,0],[1.2,.8],[-1.2,.8],[1.2,-.8],[-1.2,-.8],[0,-2.2],[0,2.2]]){
  const x=g.x+u*c+v*s,z=g.z+u*s-v*c
  if(!free(x,z)||seaAt(g.area,x,z)||pedestrianHit101(x,z)||playerHit101(x,z))continue
  if([.25,.5,.75].some(f=>!free(g.x+(x-g.x)*f,g.z+(z-g.z)*f)||pedestrianHit101(g.x+(x-g.x)*f,g.z+(z-g.z)*f)))continue
  exit=[x,z];break
 }
 if(!exit)return note(L('Não há espaço para sair. Desloca o veículo.','No room to exit. Move the vehicle.'))
 g.parked=g.parked.filter(p=>p[0]!==id);g.parked.push([id,g.area,g.x,g.z,g.yaw])
 park();fleetArea=-1;g.x=exit[0];g.z=exit[1]
 noiseHit(.18,.07,500)
}
function layoutFleet(){
 const g=game,targets=locations(),[tx,tz]=targets[5],spots=[]
 for(let k=1;k<=3;k++)roadside[k].visible=false
 fleetArea=g.area;routeEpoch101++
 for(const i of [3,2,1]){
  const obj=roadside[i],p=g.parked.find(p=>p[0]===i&&p[1]===g.area)
  obj.visible=false
  if(riding&&(motor||1)===i)continue
  function place(x,z,yaw,saved=false){
   const b=rideBody101(x,z,yaw,i)
   if(!clearRide(x,z,yaw,i,true))return false
   if(riding?boxes101(b,rideBody101(g.x,g.z,g.yaw,motor||1)):point101(b,g.x,g.z))return false
   if(!saved&&kerb101(x,z))return false
   if(!saved&&targets.some(([u,w])=>point101(b,u,w,1.45)))return false
   if(!saved&&traffic.some(v=>routeGap43(v.path,x,z)<(v.small?.53:.83)+b.w))return false
   obj.position.set(x,0,z);obj.rotation.y=pi-yaw;obj.visible=true;spots.push([x,z]);return true
  }
  if(p&&place(...p.slice(2),true))continue
  outer:for(let d=0;d<14;d++)for(const side of [-3.4,3.4,6,-6,8.6,-8.6,10.5,-10.5,12,-12]){
   const inlandBay=g.area===1
   if(place(tx+(inlandBay?-7-d:side),tz+(inlandBay?side:-(g.area===0?9:3)-d),inlandBay?-pi/2:0))break outer
  }
 }
 if(corners40.some(q=>spots.some(([x,z])=>Math.hypot(q.x-x,q.z-z)<1.85)))placeCorners40(g.area)
}
function nearestRide(){
 let best=2.85,found=0
 for(const [i,obj] of roadside.entries())if(obj?.visible){
  const d=Math.hypot(obj.position.x-game.x,obj.position.z-game.z)
  if(d<best){
   const dx=obj.position.x-game.x,dz=obj.position.z-game.z
   let clear=true
   for(let k=1;k<=8;k++)if(!free(game.x+dx*k/9,game.z+dz*k/9)){clear=false;break}
   if(clear){found=i;best=d}
  }
 }
 return found
}
function fleetPage(n){
 if(n!=='roadside')return ''
 const i=carChoice
 return panel(vehicleName(i)+' · '+money(),'<p class="mini">'+L('F para sair. A renda termina quando sais da zona ou alugas outro veículo.','F to get out. A rental ends when leaving the area or hiring another vehicle.')+'</p>'+
 (owns(i)||hired(i)?btn('car-drive',L('Entrar','Get in'),'gold full'):btn('car-rent',L('Alugar','Hire')+' · '+hireFees[i]+' MT','gold full')+btn('car-buy',L('Comprar','Buy')+' · '+price[i]+' MT','full'))+closeCard())
}
function fleetAct(a){
 if(a==='local'){
  if(riding)return rideSelect(0)
  carChoice=nearestRide()
  if(!carChoice)return note(L('Procura os veículos junto ao terminal.','Look for vehicles near departures.'))
  return show('roadside')
 }
 const g=game,i=carChoice
 const direct=mode==='play'&&a==='drive'&&!riding&&!building&&!swimming()
 if((mode!=='roadside'&&!direct)||!i||i!==nearestRide())return
 if(a==='drive'&&!owns(i)&&!hired(i))return
 const {position:p,rotation:r}=roadside[i],y=pi-r.y
 if(!clearRide(p.x,p.z,y,i,true))return
 if(a==='rent'&&!owns(i)&&!hired(i)){if(!charge(hireFees[i]))return;g.rental=i;g.leaseArea=g.area}
 if(!owns(i)&&!hired(i)&&g.coins<price[i])return note(L('Saldo insuficiente.','Not enough money.'))
 g.x=p.x;g.z=p.z;g.yaw=y;rideSelect(i)
}
const cockpit=group(camera),steering=group(cockpit,0,-.175,-.344)
b(0,-.26,-.51,1.74,.18,.21,0x1a3439)
b(0,-.23,-.715,1.85,.14,.16,gold)
for(const j of [-1,1])b(.47*j,.02,-.55,.037,.9,.06,0x163238,0,-.17*j)
flush(cockpit,mat,false)
for(let i=0;i<12;i++)b(.118*cos(i*pi/6),.118*sin(i*pi/6),0,.023,.072,.023,0x362823,0,i*pi/6)
b(0,0,0,.211,.029,.025,0x473332);b(0,0,.012,.06,.046,.022,gold)
flush(steering,mat,false);cockpit.visible=false
function fleetTick(dt,speedKmh=null){
 cockpit.visible=motor===3&&game.first
 steering.rotation.z=-turnInput*.7
 const g=game
 if(fleetArea!==g.area)layoutFleet()
 if(riding)roadside[motor||1].visible=false
 if(!motor)return
 const speed=Math.abs(throttle)
 g.fuel=Math.max(0,g.fuel-speed*dt*(motor===3?.048:.028))
 g.condition=Math.max(0,g.condition-speed*dt*.012)
 const s=by('speedo')
 if(s&&speedKmh!==null){
  const value=speedKmh+' · '+(g.fuel&&g.condition?L('Comb. ','Fuel ')+Math.ceil(g.fuel)+'% · '+L('Motor ','Engine ')+Math.ceil(g.condition)+'%':L('F → O · Oficina / combustível','F → O · Service / fuel'))
  if(s.textContent!==value)s.textContent=value
 }
}
