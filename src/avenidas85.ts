// The street model is independent of the Beira water, fog and lighthouse.
let avenue85=false,road85=null,facade85=null
function cityLight85(on){
 const maputo=on&&game.area===23
 if(road85){
  road85.visible=maputo
  facade85.visible=maputo
 }
 if(!on)return
 const night=eveningLight.value,day=sunriseLight.value,rain=storm38.value
 const amber=(1-day)*(1-night)
 sun.intensity=(2.63+.26*amber-2.11*night)*(1-.51*rain)
 rim.intensity=.94+.33*amber-.54*night-.21*rain
 skylight.intensity=1.54+.19*day-.53*night+.25*rain
 scene.fog.density=(maputo?.0164:dryMist)+rain*.009
 shadeMat.opacity=.40*(1-.58*night)*(1-.58*rain)
 if(!maputo||!road85)return
 let d=625,best
 for(const v of traffic){
  if(!v.bus40||!v.model.visible)continue
  const q=(v.x-camera.position.x)**2+(v.z-camera.position.z)**2
  if(q<d){best=v;d=q}
 }
 const spot=road85.userData.coach.value
 if(best)spot.set(best.x,best.z,cos(best.yaw),sin(best.yaw))
 else spot.set(0,-300,1,0)
}
function lamp85(night){
 if(!avenue85||game.area!==23)return
 const dusk=(1-sunriseLight.value)*(.44+.56*night)
 if(dusk<.04)return
 for(const sign of [-1,1]){
  for(let j=0;j<4;j++){
   const z=78.48+.92*j
   lit43(glass43,sign*3.928,1.77,z,pi/2,.58,1.3,.045,0xffba57,dusk*.75)
  }
  for(const z of [75.4,82.22,88.46,92.45]){
   lit43(glass43,sign*3.72,2.87,z,0,.21,.29,.24,0xffd377,dusk)
   lit43(pools43,sign*3.34,.109,z,0,2.02,1,3.03,0xff9c42,dusk*.72)
  }
 }
 for(let k=-3;k<=3;k++)lit43(glass43,2.25*k,4.21,62.16,0,1.22,.69,.03,0xffcb71,dusk*.57)
}
function baixa85(trees){
 const {profile,block,panel,streetGeometry}=surface50()
 const ivory=0xffefcf,ink=0x173345,brass=0xd58528,cedar=0x813e29,mint=0x12716a
 for(const sign of [-1,1]){
  const yaw=sign<0?pi/2:-pi/2
  const colour=sign<0?mint:0x225476
  // Leave side streets, zebra crossings and all boarding points open.
  for(const [z,n] of [[64,3],[71,13],[88,13]]){
   for(let k=0;k<n;k++)panel(4,sign*3.66,.051,z+k+.5,1,1.12,pi/2,true)
  }
  for(let k=0;k<5;k++){
   const z=77.955+k*.935
   block(sign*3.95,1.57,z,.16,3.11,.126,ivory,.009)
   block(sign*3.94,.285,z,.246,.57,.262,colour,.014)
   if(k===4)continue
   panel(1,sign*3.989,1.71,z+.47,.845,1.91,yaw)
   panel(8,sign*3.963,.496,z+.47,.831,.39,yaw)
   block(sign*3.89,2.65,z+.47,.23,.161,.88,ivory,.013)
   block(sign*3.875,.766,z+.47,.25,.11,.88,ivory,.013)
  }
  // A deep cornice casts a band above the shop windows.
  for(let j=0;j<11;j++)block(3.687*sign,3.14,77.91+j*.401,.96,.087,.402,j%2?ivory:colour,.006)
  block(sign*3.239,3.02,79.922,.074,.195,4.43,colour,.012)
  block(sign*3.235,2.91,79.922,.086,.042,4.44,brass,.005)
  for(let j=0;j<6;j++){
   const z=88.34+j*.657
   panel(j%2?2:1,sign*3.763,1.535,z,.655,1.84,yaw)
   panel(10,sign*3.75,.354,z,.654,.50,yaw)
   block(sign*3.7,1.54,z-.318,.11,2.43,.066,ivory,.008)
  }
  for(const y of [.641,2.46])block(sign*3.68,y,90,.21,.116,4.12,ivory,.015)
  for(const z of [75.4,82.22,88.46,92.45]){
   const x=sign*3.72
   profile(x,0,z,[[0,.111],[.29,.122],[.39,.061],[2.6,.045],[2.69,.159]],ink,8)
   profile(x,0,z,[[2.69,.106],[3.01,.151]],0xffc55d,8)
   profile(x,0,z,[[3.01,.175],[3.14,.068],[3.21,0]],ink,8)
  }
  // Decorative corbels and recessed balcony behind each bakery.
  for(let j=0;j<4;j++){
   const x=sign*(4.64+j*1.19)
   block(x,1.32,87.848,1.14,2.59,.125,ivory,.006)
   panel(2,x,1.54,87.747,.96,1.63,pi)
   block(x,.62,87.72,1.18,.108,.31,cedar,.012)
   block(x,2.55,87.77,1.17,.118,.34,colour,.008)
  }
  for(const z of [78.16,79.13,80.77,81.76]){
   block(sign*3.50,3.26,z,.47,.196,.65,cedar,.027)
  }
 }
 const surface=new T.MeshLambertMaterial({vertexColors:true,map:azulejo52()})
 surface.onBeforeCompile=shadowFilter55
 const face=facade85=new T.Mesh(streetGeometry(),surface)
 face.name='Baixa · arcadas e calçada';face.receiveShadow=true;face.renderOrder=-1
 scene.add(face)
 const road=road85=pavement53(true)
 road.addEventListener('removed',()=>{if(road85===road)road85=facade85=null})
 canopy51(trees,true)
}
