// The encounter is staged in an isolated scene. Store only pose and framing, never GPS or a blob in a save.
let swimTime=0,diveStage=null
function makeGiant(){
 flush()
 const water=new T.Scene(),lens=new T.PerspectiveCamera(46,1,.05,96),fish=group(water),joints=[],shoal=[]
 water.background=new T.Color(0x087995);water.fog=new T.FogExp2(0x087995,.036)
 water.add(new T.HemisphereLight(0xd6fcff,0x78bacc,2.09))
 const sun=new T.DirectionalLight(0xfffee6,2.25);sun.position.set(-6,12,4);water.add(sun)
 const blue=0x27516a,belly=0xc3dfd3,fleck=0xfff3be,mid=0x426d7b
 const sections=[[-4.86,.28,.87],[-4.6,.51,1.24],[-4.12,.7,1.51],[-3,.94,1.58],[-1.47,1.11,1.46],[0,1.04,1.18],[1.64,.71,.77],[3.38,.33,.33],[4.38,.235,.175]]
 // Interpolate the body cross sections. Spot positions follow each slice of skin.
 for(let i=0;i<46;i++){
  const x=-4.8+i*.2,j=sections.findIndex(k=>k[0]>x),a=sections[j-1],c=sections[j],r=(x-a[0])/(c[0]-a[0])
  const h=a[1]+r*(c[1]-a[1]),w=a[2]+r*(c[2]-a[2]),node=group(fish,x,0,0)
  joints.push(node)
  for(let k=-7;k<=7;k++){
   const y=h*k/7.5,d=w*Math.sqrt(1-(k/7.55)**2)
   b(0,y,0,.215,.145*h,d*2,k< -3?belly:k===-3?0x83a9a8:k<0?mid:k===4?0x375f78:blue)
   if(k>=-2&&i%2===0&&(k+2)%2===0){
    const sz=(.074+.02*sin(i*7+k))*Math.min(1,h*1.8)
    for(let side of [-1,1])b(.035*sin(k*2+i),y,d*side,sz,sz,.038,fleck)
   }
  }
  if(i%2===0)for(let k=-2;k<=2;k++)b(0,h*.992,k*w*.13,.079,.052,.075,fleck)
  for(let side of [-1,1]){
   if(i===3){
    b(0,.01,w*side,.245,.229,.12,0x112531);b(-.049,.061,(w+.071)*side,.066,.072,.03,white)
   }
   if(i>=7&&i<=11){
    for(let k=-3;k<=2;k++)b(-.026*k,h*k/7.5,side*(w*Math.sqrt(1-(k/7.55)**2)+.016),.071,.154*h,.054,0x102d45)
   }
   if(i===13||i===27)for(let k=0;k<13;k++){
    const size=i===13?1:.48
    b(size*k*.127,-h*.53-size*k*.04,side*(w*.78+k*.14*size),size*(1.51-.105*k),size*.17,size*.18,mid)
   }
  }
  if(i===20||i===35){
   const size=i===20?1:.51
   for(let k=0;k<12;k++)b(k*.068*size,h*.85+k*.124*size,0,(1.55-.119*k)*size,.14*size,(.46-.03*k)*size,blue)
  }
  if(i===0){
   b(-.113,-.07,0,.08,.119,1.7,0x102836);b(-.119,-.18,0,.07,.074,1.73,belly)
  }
  if(i===45)for(let side of [-1,1]){
   for(let k=0;k<(side>0?18:11);k++){
    b(.073*k+.0021*k*k,side*k*.126,0,.85-.043*k,.146,.22-k*.008,k%4?blue:mid)
    if(k%3===1)b(.088*k,side*k*.126,.11-k*.004,.069,.069,.032,fleck)
   }
  }
  flush(node,mat,false)
 }
 for(let i=0;i<19;i++){
  const p=group(water)
  b(0,0,0,.47,.148,.093,i%3?0x8ad6d0:gold);b(-.14,.017,0,.061,.061,.104,0x183c56)
  b(.26,0,0,.157,.2,.056,i%3?0x48a8ba:ochre,0,.7);flush(p,mat,false);shoal.push(p)
 }
 b(0,-5.98,-4,85,.32,52,0x4b9a9c)
 for(let j=0;j<116;j++){
  const x=17*sin(42*j),z=-6+10*cos(j*4.7),h=.25+.66*(1+sin(j*12.71))
  b(x,-5.8+h*.5,z,1.63,h,1.91,j%3?0x246475:0x308682)
  for(let k=-1;k<=1;k++)b(x+k*.26,-5.7+h,z,.173,.91+.46*sin(j+k),.16,j%4?0x54a887:0xd87653,0,-k*.36)
 }
 flush(water,mat,false)
 const veil=new T.MeshBasicMaterial({color:0x9cfff6,opacity:.047,transparent:true,depthWrite:false})
 for(let i=0;i<11;i++)b(-17+i*3.8,4,-7-i%4,1+(i%3),24,.19,white,0,-.38)
 flush(water,veil,false)
 return {water,lens,fish,joints,shoal}
}
function renderGiant(t,guide){
 const {water,lens,fish,joints,shoal}=diveStage||(diveStage=makeGiant())
 const s=Math.max(1,1.88/camera.aspect),close=guide?(1-cos(t*.52))*.5:0
 lens.aspect=camera.aspect;lens.updateProjectionMatrix()
 water.fog.density=.036/s
 fish.position.set(-.29*sin(t*.65),.12*sin(t),0)
 fish.rotation.y=-.14+.12*sin(t*.43)
 joints.forEach((p,i)=>{
  const u=i/45
  p.position.z=1.03*u**3*sin(2.36*t-u*5)
  p.rotation.y= -.32*u*u*sin(2.36*t-u*5)+.56*u**3*cos(2.36*t-u*5)
 })
 shoal.forEach((p,i)=>{
  p.position.set(i<4?-2+i*.92+.16*sin(t+i):14-(t*(.83+i*.029)+3.19*i)%28,i<4?-1.38+.18*sin(t*2+i):1.15+2.26*sin(i*3)+.17*cos(t+i),i<4?1.23:-4-i%4)
  p.rotation.y=.21*cos(6*t+i)
 })
 lens.position.set(-3.7+2.1*sin(t*.42),1.58+.76*cos(t*.72),(9.39-4.92*close)*s)
 lens.lookAt(-.13-2.52*close,.04,0)
 renderer.render(water,lens)
}
function giantFrame(dt){
 swimTime+=dt
 const tour=!!(game.errands&131072),label=by('giantText')
 renderGiant(swimTime,tour)
 if(label)label.textContent=tour?[L('Tubarão-baleia · Tofo','Whale shark · Tofo'),L('Repara nas cinco fendas das guelras.','Look for the five gill slits.'),L('As pintas ajudam a distinguir cada indivíduo.','The spots help identify individuals.')][Math.floor(swimTime/4)%3]:L('Enquadra as pintas atrás das guelras.','Frame the spots behind the gills.')
}
function giantPhoto(){
 if(!renderer.domElement.toDataURL)return ''
 renderGiant(game.sharkPose||0,false)
 return '<img alt="'+L('Tubarão-baleia','Whale shark')+'" src="'+renderer.domElement.toDataURL('image/jpeg',.87)+'">'
}
