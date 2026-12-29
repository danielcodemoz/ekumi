// Both views use the same world coordinates. North is -Z.
let waypoint=-1,chosen=0,route=[],lastPath='',lastRadar=-1,atlas,atlasKey='',pins=[]
const destination=()=>waypoint<0?locationIndex():waypoint
const spotName=i=>game.area===0&&i===3&&game.parts===6?L('Casa','Home'):label(i)
const islandKey=()=>[game.area,game.reports,riding,building,game.harvest,blockVersion,game.parts,game.hx,game.hz,game.turn].join('/')
const road=(x,z)=>z<=19&&Math.abs(z+23)>4.4&&(z< -38.5||Math.abs(x)<1.64||Math.abs(z-10)<1.22||Math.abs(z+2)<1.2||Math.abs(z+15)<1.3||Math.abs(z+29)<1.15)
const surface=(x,z)=>inQuarter(game.area,x,z)?'stone':game.area===23?(z<77&&x< -4?'grass':'stone'):game.area===22?(z<74&&Math.abs(x)>3?'grass':'stone'):game.area===21?(z<68.6?'grass':z<76.6&&Math.abs(x)>3?'wood':'stone'):game.area===20?(z<66.5?'grass':'stone'):game.area>=18?(z<76.6?'wood':'stone'):game.area===16?(x< -9?'sand':z>81.4&&z<84.6?'wood':'stone'):game.area===15?(isRoom(x,z)?'wood':x>3&&z>85?'sand':'stone'):game.area===14?(isRoom(x,z)?'wood':Math.abs(x)<2.2?'stone':'sand'):game.area>=5?([6,8,9,12].includes(game.area)?'stone':[11,13].includes(game.area)&&z>=76&&z<=82?'wood':'sand'):town()?([11,13].includes(game.area)&&z>=76&&z<=82?'wood':[6,8,9,12].includes(game.area)?'stone':game.area===2&&z>=10?'wood':game.area===4?'stone':'sand'):x< -25?(x> -39?'wood':'sand'):z>18.95?'wood':road(x,z)?'stone':'sand'
// A half-metre walkability field, rebuilt only when a building changes.
let field,fieldKey='',gridBase44='',prev44,queue44
const wallZ44=[]
const guided44=()=>waypoint>=0||!game.roam&&!!(game.tracking||game.reports<32||game.order41)
function findRoute(id){
 if(fleetArea!==game.area)layoutFleet()
 const {x,z}=game,[tx,tz]=locations()[id]
 const [cx,cz]=centre(game.area),w=town()?125:inland()?79:44,h=town()?152:inland()?78:156,n=w*h,x0=town()?cx-24:inland()?-72:-7.5,z0=town()?cz-50:inland()?-9:-50.5
 const X=k=>k%w*.5+x0,Z=k=>Math.floor(k/w)*.5+z0
 const base=islandKey(),walkers=game.area===0?[people[3].wall,people[5].wall]:[]
 const fullGrid=!fieldKey||base!==gridBase44||field.length!==n
 if(fullGrid){
  gridBase44=base
  field=Uint8Array.from({length:n},(_,i)=>Number(free(X(i),Z(i))))
  if(prev44?.length!==n){prev44=new Int16Array(n);queue44=new Int16Array(n)}
  fieldKey=base;lastPath=''
 }
 // Only the two walkers change the island grid without changing islandKey.
 // Recheck their old and new footprints against every obstacle, including overlaps.
 for(let j=0;j<walkers.length;j++){
  const r=walkers[j],zWas=wallZ44[j]
  wallZ44[j]=r.z
  if(fullGrid||r.z===zWas)continue
  const dx=r.w/2+.3,dz=r.d/2+.3
  const left=Math.max(0,Math.floor((r.x-dx-x0)*2)),right=Math.min(w-1,Math.ceil((r.x+dx-x0)*2))
  const top=Math.max(0,Math.floor((Math.min(zWas,r.z)-dz-z0)*2)),bottom=Math.min(h-1,Math.ceil((Math.max(zWas,r.z)+dz-z0)*2))
  for(let row=top;row<=bottom;row++)for(let col=left;col<=right;col++){
   const k=row*w+col,v=Number(free(X(k),Z(k)))
   if(field[k]!==v){field[k]=v;lastPath=''}
  }
 }
 const epoch=Math.floor(game.seconds*2)
 const start=Math.round((z-z0)*2)*w+Math.round((x-x0)*2)
 let first=start
 const navKey=fieldKey+'|'+start+'|'+id+'|'+tx+'|'+tz+'|'+epoch+'|'+routeEpoch101
 if(lastPath===navKey)return route
 const mask=overlay101(w,h,x0,z0)
 if(!field[first]||mask[first]){
  let d=Infinity
  for(let i=0;i<n;i++)if(field[i]&&!mask[i]){
   let m=(X(i)-x)**2+(Z(i)-z)**2
   if(m<d){d=m;first=i}
  }
 }
 lastPath=navKey
 const prev=prev44.fill(-1),queue=queue44
 let a=0,b=1,best=first,min=Infinity
 queue[0]=first;prev[first]=first
 while(a<b){
  const cur=queue[a++],dd=(X(cur)-tx)**2+(Z(cur)-tz)**2
  if(dd<min){min=dd;best=cur}
  if(dd<.5)break
  for(const j of [cur-w,cur+w,cur+1,cur-1]){
   if(!field[j]||mask[j]||prev[j]!==-1||Math.abs(X(j)-X(cur))>1)continue
   prev[j]=cur;queue[b++]=j
  }
 }
 let path=[]
 for(let k=best;k!==first;k=prev[k])path.push([X(k),Z(k)])
 path.push([X(first),Z(first)]);path.reverse()
 // Remove corners only when the segment remains walkable.
 route=[path[0]]
 for(let i=0;i<path.length-1;){
  let j=path.length-1
  for(;j>i+1;j--){
   let [u,v]=path[i],dx=path[j][0]-u,dz=path[j][1]-v,steps=Math.ceil(Math.hypot(dx,dz)*7),ok=true
   for(let t=1;t<steps;t++)if(!free(u+dx*t/steps,v+dz*t/steps)||pedestrianHit101(u+dx*t/steps,v+dz*t/steps)||riding&&!clearRide(u+dx*t/steps,v+dz*t/steps,Math.atan2(dx,-dz),motor||1,true)){ok=false;break}
   if(ok)break
  }
  route.push(path[j]);i=j
 }
 return route
}
function makeAtlas(){
 if(atlasKey===islandKey())return
 atlasKey=islandKey()
 atlas=document.createElement('canvas');atlas.width=1430;atlas.height=1080
 const c=atlas.getContext('2d')
 const [ax,az]=centre(game.area);c.setTransform(10,0,0,10,town()?710-ax*10:1010,town()?540-az*10:670)
 const rect=(x,z,w,h,ink)=>{c.fillStyle=ink;c.fillRect(x-w/2,z-h/2,w,h)}
 const path=(pts,col,w)=>{c.beginPath();pts.forEach(([x,z])=>c.lineTo(x,z));c.lineWidth=w;c.strokeStyle=col;c.stroke()}
 const shore=[[-8.6,19],[-9.8,16],[-9.4,4],[-10,-7],[-9.4,-24],[-9.6,-36],[-8.5,-37],[-8.5,-39],[-7.5,-39],[-7.5,-53.5],[12.5,-53.5],[12.5,-39],[14.5,-39],[14.5,19],[-8.6,19]]
 c.lineJoin='round'
 for(let [width,col] of [[11,'#159aa1'],[6,'#29b8b4'],[3,'#69d6c7'],[1,'#ecffd8']])path(shore,col,width)
 c.fillStyle='#ffdf9d';c.fill()
 for(let j=0;j<240;j++){
  let x=sin(j*366)*35,z=cos(j*33)*47-12
  if(x< -11||x>16||z< -55||z>28)rect(x,z,.5+(j%4)*.29,.12,'#70dbd080')
 }
 rect(3,-10,23,58,'#edbc77')
 for(let z of [10,-2,-15,-29])rect(3,z,22,2.4,'#ffedbf')
 rect(0,-10,3.35,58,'#ffedbf');rect(-5.1,-23,2,12,'#fbd290')
 rect(0,22.9,5,8,'#985536')
 for(let z=19;z<27;z+=.65)rect(0,z,4.95,.53,'#cd874f')
 for(let [x,z] of [[-12,9],[-19,-18],[6,24],[-27,-39]]){
  path([[x-1.7,z],[x+1.6,z]],'#743c27',.55)
  path([[x-1,z-.35],[x,z-2],[x+.8,z-.35]],'#fff8d7',.65)
 }
 for(let i=0;i<4;i++)rect(-55.5,10,39-i*2,44-i*2,['#159aa1','#29b8b4','#89dfca','#f1c382'][i])
 rect(-56,1,26,16,'#b7cb69');rect(-36,20,6,4.9,'#a16342')
 for(let j=0;j<6;j++)rect(-38.5+j,20,.16,4.9,'#e6a354')
 for(let x=-72;x<=6;x++)for(let z=-18;z<=18;z++)if(parcel(x,z))rect(x,z,1.01,1.01,'#7fbc73')
 for(let [x,y,z] of game.blocks)rect(x,z,1,1,'#137568')
 if(town()){
  c.clearRect(ax-71,az-54,143,108)
  const dock=game.area===2
  for(let i=0;i<=3;i++)rect(ax,az+(dock?-3:0),38-i*2,(dock?32:52)-i*2,['#199197','#29b8b4','#89dfca','#f1c382'][i])
  rect(ax,az,4,dock?20:39,'#ffe5aa')
  if([5,6,17].includes(game.area))rect(ax,az-12.7,33,14.5,'#159aa1')
  if([11,13].includes(game.area)){rect(ax,az-3,33,6,'#159aa1');rect(ax,az-3,5,6,'#945334')}
  if(game.area===23){
   rect(0,80,30,41,'#e2bd96');rect(0,81,6,39,'#546265')
   for(const z of [69,86])rect(0,z,30,3,'#546265')
   rect(0,61.3,29,3.2,'#238170');rect(-9,74,10,5,'#75a45b')
   rect(-9,80,10.6,4.6,'#d38434');rect(9,80,10.6,4.6,'#347782')
   for(const x of [-9,9])rect(x,90,10.4,4.2,'#b04732')
  }
  if(game.area===22){
   rect(0,80,30,41,'#e0b082');rect(0,80,5.8,41,'#546265')
   rect(0,86,30,3,'#546265');rect(0,74,30,3,'#546265')
   for(const x of [-9,9]){
    rect(x,80,10.6,4.6,x<0?'#b94d24':'#247f7f');rect(x,90,10.4,4.2,'#df8342')
    rect(x,66,10.4,8,game.yard?'#639455':'#be905f')
   }
  }
  if(game.area===21){
   rect(0,64,34,9.5,'#97b356');rect(0,72.6,36,8,'#268886')
   rect(0,82,5.5,37,'#776558');rect(0,72.6,5.3,8,'#efd39f')
   for(const x of [-10,10])rect(x,72.6,2.1,8,'#c67e42')
   rect(-9,80,11,4.8,'#ca5c2c');rect(9,80,11,4.8,'#237673')
   rect(-9,90,10.3,4,'#915946');rect(9,90,10.3,4,'#e4912c')
  }
  if(game.area===20){
   rect(0,64,34,8,'#adc472');rect(0,71.5,36,10.1,'#328b89')
   rect(0,82,5.5,37,'#67656a');rect(0,71.5,4.83,10.1,'#e6bc70')
   rect(-8.8,80.1,10.98,4.48,'#b45932');rect(8.9,80.1,11.16,4.48,'#227e73')
   rect(9.1,90.1,10.6,3.7,'#ec9c32');rect(-9.1,90,8.6,4,'#94574c')
   rect(-8.65,61.2,9.6,3.6,'#4b8e47');rect(8.8,61.2,9.4,3.6,'#df9156')
  }
  if(game.area===19){
   rect(0,66,38,21.4,'#2094a3');rect(0,88.6,30,24,'#eabb82')
   rect(0,67,4,21,'#fff7d8');rect(0,88,5,24,'#736563')
   rect(-9,79.7,11,6,'#258c90');rect(9,79.8,11,5,'#cc4833')
   rect(8.5,90.1,9,4,'#228794');rect(-9,90,6,4,'#8d5344')
  }
  if(game.area===18){
   rect(0,66,38,21.4,'#178e9e');rect(0,88.6,30,24,'#f2d69c')
   rect(0,67,4,21,'#f9ecce');rect(0,88,5,23,'#b09979')
   rect(-9,79,8,5,'#edbd56');rect(9,79,10,5,'#cc7652')
   rect(8.5,89.7,9,4,'#139189');rect(-9,90,6,4,'#1d6480')
  }
  if(game.area===17){
   rect(0,88.6,30,24,'#ffdf93');rect(0,90,4.6,21,'#cfac7f')
   rect(0,78.5,3,4,'#976043');rect(-7,83.5,5,3,'#c97336')
   rect(8,89,5,3,'#15927b');rect(-9,93,7,3,'#ac6331')
  }
  if(game.area===16){
   rect(0,83,35,41,'#d8c592');rect(0,83,5,38,'#aaa799')
   rect(-2.5,83,26,3.2,'#13787b');rect(0,83,5,3.5,'#9c5b3a')
   rect(-13,75,4,4,'#c44838');rect(8,87,9,4,'#14817b')
   rect(9,72,6.5,4.9,'#198278');rect(3,67,17,4,'#f5efcd');rect(-8,90,4,2,'#c26436')
  }
  if(game.area===15){
   rect(0,84,36,43,'#96ac69');rect(0,84,30,36,'#eca965');rect(0,85,5,36,'#ffda98')
   rect(-7.65,75,9,14,'#267473');rect(7.65,76,11,12,'#cb5434')
   rect(8,92,14,11,'#418963');rect(8,92,.32,10,'#ffedce')
   for(const z of [67,68,84,85])rect(0,z,31,.23,'#5b4642')
  }
  if(game.area===14){
   rect(0,84,36,43,'#b3b962');rect(0,84,29.8,36,'#dd9860')
   rect(0,84,4.4,42,'#f5c48d');rect(0,85,28,4,'#fbda9a')
   for(const j of [-1,1]){rect(j*7.65,76,10.8,12,j<0?'#fae4b5':'#ffe5c7');rect(j*7.65,82,3.5,3.2,'#fff2d7')}
  }
  if(dock){rect(ax,az+15,5.3,10,'#a96a38');rect(ax-5,az-5,5,3,'#7fbc73')}
  for(let [x,y,z] of game.blocks)rect(x,z,1,1,'#137568')
 }
 if(town()){
  for(const [x,z,w,d,ink] of streetMap)rect(x,z,w,d,ink)
  for(const [x,z] of entrances)rect(x,z,.91,.91,'#08766e')
 }
 for(const o of blockers){
  const {x,z,w,d,h}=o
  if(town()&&(Math.abs(x-ax)>25||Math.abs(z-az)>24))continue
  if(h===1||h===2){
   for(let a=0;a<3;a++)path([[x-sin(a)*1.35,z-cos(a)*1.35],[x+sin(a)*1.35,z+cos(a)*1.35]],a===1?'#86ad38':'#438650',.85)
  }else if(w>=1||d>=1){
   const col=z< -38?'#b77743':z===4.1?'#ffa51b':z===-9?'#00797a':'#d9663d'
   rect(x+.32,z+.38,w+.3,d+.3,'#b57449');rect(x,z,w+.25,d+.25,'#fff2c7')
   rect(x,z,w,d,col);rect(x-w*.22,z,w*.45,d,'#ffffff35')
   if(w>3&&d>3)rect(x,z,.24,d,'#a84a2e')
  }
 }
 rect(0,-23,8,8,'#f8de94')
 if(game.parts){rect(game.hx,game.hz,4.5,4.5,'#fff6cd');rect(game.hx,game.hz,4,4,game.parts===6?'#bd4f29':'#b68650')}
}
// Keep the street and marker legible even on narrow phone screens.
const numberedMap=()=>game.area>=18
function paintMap(el,full,id){
 makeAtlas()
 const c=el.getContext('2d'),w=el.width,h=el.height,wide=w>h
 const theta=full?(town()||inland()?0:wide?1.27:0):-game.yaw
 const cx=full?(town()?centre(game.area)[0]+(riverPlace(game.area)?0:10):inland()?-52:2):game.x,cz=full?(town()?centre(game.area)[1]+(riverPlace(game.area)?-12:game.area>=18?-4:1):inland()?10:-13):game.z,k=full?town()?Math.min(w/61,h/(riverPlace(game.area)?74:game.area>=18?54:49)):inland()?Math.min(w/52,h/49):(wide?Math.min(w/94,h/55):Math.min(w/40,h/92)):w/28
 const point=(x,z)=>[w/2+k*((x-cx)*cos(theta)-(z-cz)*sin(theta)),h/2+k*((x-cx)*sin(theta)+(z-cz)*cos(theta))]
 const ink='#063a3e',sand='#fff2cd',yellow='#ffc036'
 const dot=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,pi*2);c.fillStyle=col;c.fill()}
 const txt=(t,x,y,size,col)=>{c.font='bold '+size+'px Segoe UI, sans-serif';c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y)}
 c.fillStyle='#097e91';c.fillRect(0,0,w,h);c.save()
 c.translate(w/2,h/2);c.rotate(theta);c.scale(k,k);c.translate(-cx,-cz)
 c.drawImage(atlas,town()?centre(game.area)[0]-71:-101,town()?centre(game.area)[1]-54:-67,143,108);c.restore()
 const path=!full&&!guided44()?[]:findRoute(id)
 c.lineJoin=c.lineCap='round';c.beginPath();c.moveTo(...point(game.x,game.z))
 for(const p of path)c.lineTo(...point(p[0],p[1]))
 c.strokeStyle=ink;c.lineWidth=full?12:9;c.stroke();c.strokeStyle=yellow;c.lineWidth=full?7:5;c.stroke()
 if(!full)for(const car of traffic)if(car.model.visible){const [px,pz]=point(car.x,car.z);dot(px,pz,7,ink);dot(px,pz,4,'#ff9464')}
 const places=locations()
 if(full)pins=[]
 const [bx,bz]=beaches[game.beach%beaches.length]
 if(!town()&&(bx< -25)===inland()){
  const [x,y]=point(bx,bz)
  c.fillStyle=ink;c.fillRect(x-10,y-8,20,16);c.fillStyle='#f7b67e';c.fillRect(x-7,y-5,14,10);c.fillStyle=sand;c.fillRect(x-2,y-6,4,12)
 }
 for(let j=0;j<places.length;j++){
  let [u,v]=point(places[j][0],places[j][1]),active=j===id&&(full||guided44())
  if(full&&numberedMap()){
   const [px,py]=point(game.x,game.z)
   const gap=wide?51:55
   let X=u,Y=v,score=Infinity
   for(let ring=0;ring<7;ring++){
    for(let m=0;m<(ring?24:1);m++){
     const a=m*pi/12,x=u+ring*gap*.55*cos(a),y=v+ring*gap*.55*sin(a)
     if(x<29||x>w-29||y<30||y>h-35||x>w-102&&y<102||y>h-78&&x<70+k*10)continue
     if(Math.hypot(x-px,y-py)<gap||pins.some(([i,k])=>Math.hypot(x-i,y-k)<gap))continue
     const cost=ring*100+places.reduce((z,[i,k],n)=>{
      if(n===j)return z
      const [a,b]=point(i,k)
      return z+Math.max(0,gap-Math.hypot(x-a,y-b))
     },0)
     if(cost<score){score=cost;X=x;Y=y}
    }
    if(score<=(ring+1)*100)break
   }
   pins.push([X,Y,gap/2])
   c.beginPath();c.moveTo(u,v);c.lineTo(X,Y);c.strokeStyle=ink;c.lineWidth=4;c.stroke()
   dot(u,v,6,ink);dot(u,v,4,active?yellow:sand)
  }else if(full){
   const offX=j===hallIndex()?(riverPlace(game.area)?58:-60):town()?(u>w/2?45:-42):inland()?[0,15,0,-12,-28,12][j]:wide?[-36,12,-8,14,-9,0][j]:(j%2?110:-110)
   const offY=j===hallIndex()?(riverPlace(game.area)?-39:72):town()?[48,-58,45,-48,-56,45,-36,0,54,76][j]:inland()?[-65,65,68,-65,-55,-67][j]:wide?[-78,82,-79,82,-80,75][j]:-42
   const pad=Math.min(w/2,c.measureText(spotName(j)).width*.52+36)
   const X=clamp(u+offX,Math.max(100,pad),w-Math.max(100,pad)),Y=clamp(v+offY,28,h-28)
   c.beginPath();c.moveTo(u,v);c.lineTo(X,Y);c.strokeStyle=ink;c.lineWidth=4;c.stroke()
   dot(u,v,11,ink);dot(u,v,7,active?yellow:sand)
   c.font='bold 23px Segoe UI,sans-serif'
   const ww=c.measureText(spotName(j)).width+35
   c.beginPath();c.roundRect(X-ww/2,Y-21,ww,42,10);c.fillStyle=active?yellow:ink;c.fill()
   c.lineWidth=2;c.strokeStyle=active?ink:sand;c.stroke()
   txt(spotName(j),X,Y,23,active?ink:sand);pins.push([X,Y,ww/2])
  }else{
   let dx=u-w/2,dy=v-h/2,d=Math.hypot(dx,dy),limit=w*.414
   if(d>limit&&!active)continue
   if(d>limit){u=w/2+dx*limit/d;v=h/2+dy*limit/d}
   if(active){
    c.save();c.translate(u,v);c.rotate(pi/4);c.fillStyle=ink;c.fillRect(-15,-15,30,30);c.fillStyle=yellow;c.fillRect(-10,-10,20,20);c.restore()
   }else{dot(u,v,9,ink);dot(u,v,5,sand)}
  }
 }
 if(full&&numberedMap())pins.forEach(([x,y,r],j)=>{
  dot(x,y,r-1,j===id?ink:sand)
  dot(x,y,r-4,j===id?yellow:ink)
  txt(String(j+1),x,y+1,wide?24:26,j===id?ink:sand)
 })
 let [ux,uy]=point(game.x,game.z)
 c.save();c.translate(ux,uy);c.rotate(game.yaw+theta)
 c.beginPath();c.moveTo(0,-21);c.lineTo(16,16);c.lineTo(0,10);c.lineTo(-16,16);c.closePath()
 c.lineWidth=7;c.strokeStyle=ink;c.stroke();c.fillStyle=full?'#ff6641':'#fffdf1';c.fill();c.restore()
 let nx=full?w-47:w/2+sin(theta)*w*.445,ny=full?48:h/2-cos(theta)*w*.445
 dot(nx,ny,full?32:18,ink);txt('N',nx,ny,full?22:23,sand)
 if(full){
  c.save();c.translate(nx,ny);c.rotate(theta);c.fillStyle=yellow;c.beginPath();c.moveTo(0,-41);c.lineTo(-7,-22);c.lineTo(7,-22);c.fill();c.restore()
  c.fillStyle=sand;c.fillRect(30,h-32,10*k,4);txt('10 m',30+5*k,h-50,20,sand)
 }
}
function radar(){
 const el=by('radar')
 if(!el||game.seconds-lastRadar<.09&&lastRadar<=game.seconds)return
 lastRadar=game.seconds
 const i=destination()
 paintMap(el,false,i)
 const len=route.reduce((sum,[x,z],j)=>j?sum+Math.hypot(x-route[j-1][0],z-route[j-1][1]):0,0)
 const range=by('range'),text=!guided44()?L('Mapa','Map'):spotName(i)+' · '+Math.round(len)+' m'
 if(range.textContent!==text){range.textContent=text;range.title=text;el.parentElement?.setAttribute('aria-label',L('Mapa','Map')+' · '+text)}
}
function mapView(){
 return '<div class="chart"><canvas id="atlas" aria-label="'+L('Mapa do bairro','Neighbourhood map')+'"></canvas><div class="places">'+locations().map((_,j)=>btn('mark'+j,(numberedMap()?String(j+1)+' · ':'')+spotName(j)+(j===locationIndex()?' ◆':''),chosen===j?'gold':'')).join('')+'</div></div>'+
 '<div class="legend"><span>'+L('▲ Tu　 ◆ Missão　 🟩 Construir','▲ You　 ◆ Quest　 🟩 Build')+'</span><b>'+spotName(chosen)+'</b></div>'+
 row(back(),btn('orient',chosen===locationIndex()?L('Seguir missão','Track quest'):L('Marcar rota','Set route'),'gold'))
}
function displayAtlas(){
 const el=by('atlas')
 if(!el)return
 const vertical=innerHeight>innerWidth*1.12
 el.width=vertical?490:1120;el.height=vertical?1040:620
 paintMap(el,true,chosen)
 el.onclick=e=>{
  const r=el.getBoundingClientRect(),x=(e.clientX-r.left)*el.width/r.width,y=(e.clientY-r.top)*el.height/r.height
  const idx=pins.findIndex(([a,b,t])=>numberedMap()?Math.hypot(a-x,b-y)<=t:Math.abs(a-x)<t&&Math.abs(b-y)<28)
  if(idx!==-1)act('mark'+idx)
 }
}
addEventListener('resize',()=>{if(mode==='map')displayAtlas()})
