// Only transient pose data. Returning to play never writes a greeting to a save.
function ease95(x){
 const u=clamp(x,0,1)
 return u*u*(3-2*u)
}
function wave95(person=false){
 const n=notice40
 if(!n||(n.kind!==6&&n.kind!==7)||mode!=='play'||riding||building||swimming()||!n.p.root.visible)return 0
 const pos=n.p.root.position
 if((pos.x-game.x)**2+(pos.z-game.z)**2>30.25)return 0
 // The initiator lifts first. The other hand answers a fraction later.
 const time=game.seconds-(n.end-3.4)-((n.kind===6)===person ? .26 : 0)
 return ease95(time/.33)*ease95((1.67-time)/.48)
}
function answer95(p,amount){
 if(!amount)return
 const t=game.seconds-notice40.end+3.4
 const nod=Math.max(0,sin((t-.19)*5))**3
 p.head.rotation.x+=amount*(.112*nod-.024)
 p.head.rotation.z-=amount*.061
 if(p.package?.visible)return
 const a=p.arms[1],e=p.elbows[1]
 a.rotation.x+=(-.91-a.rotation.x)*amount
 a.rotation.z+=(.76+.174*sin(8.4*t-.55)-a.rotation.z)*amount
 e.rotation.x+=(-1.59+.09*sin(8.4*t-.84)-e.rotation.x)*amount
 p.body.rotation.y-=.09*amount
}
// Two end poses share one mesh and one material per arm. Only two scalar
// weights change during play. Finger bends pivot about the knuckles.
function flex95(geometry,starts,sign){
 const base=geometry.attributes.position,normal=geometry.attributes.normal
 const bends=[],lighting=[]
 for(const opening of [false,true]){
  const attr=base.clone()
  for(let j=0;j<5;j++){
   const thumb=j===4
   for(let k=starts[j];k<starts[j+1];k++){
    const x=base.getX(k),y=base.getY(k),z=base.getZ(k)
    const u=ease95((-.18-z)/.063)
    const pivot=thumb?-.157:-.197
    const curl=ease95((pivot+.015-z)/.046)
    const angle=(opening?1:-1)*curl*(thumb?.36:.32+.39*u)
    const c=cos(angle),s=sin(angle)
    const spread=thumb?-sign*.025*curl:sign*(j-1.5)*.011*curl
    attr.setXYZ(k,x+(opening?spread:-.27*spread),y*c-(z-pivot)*s,pivot+y*s+(z-pivot)*c)
   }
  }
  geometry.setAttribute('position',attr)
  geometry.deleteAttribute('normal');geometry.computeVertexNormals()
  bends.push(attr);lighting.push(geometry.attributes.normal)
 }
 geometry.setAttribute('position',base);geometry.setAttribute('normal',normal)
 geometry.morphAttributes.position=bends;geometry.morphAttributes.normal=lighting
 geometry.computeBoundingSphere()
}
function carry95(arm,j,tool,wave){
 const i=j?1:-1,clock=game.seconds,pace=walkMix*(steady45?.25:1)
 const phase=step-.24
 const stride=i*sin(phase)*pace,lag=i*cos(phase)*pace
 const free=!j||!tool,lift=free&&j?wave:0
 const idle=(1-walkMix)*sin(clock*2.28+i*.67)*(steady45?.16:1)
 const strength=speedBlend*pace
 const impact=j&&swing>0?sin(pi*clamp((.43-swing)/.43,0,1)):0
 const span=Math.min(.226,.194*camera.aspect)
 const rest=free?-.243:-.189
 arm.position.set(i*span+.008*lag,rest+.011*stride+.004*idle+.017*strength+.059*impact,
  -.318-.041*stride-.009*lag-.106*impact)
 arm.rotation.set((free?.274:.34)+.051*lag+.012*idle+.18*strength+(free?.12:0)*impact,
  i*(free?.305:.234)+.034*stride,i*(free?.32:.106)+.044*stride,'YXZ')
 if(j&&tool)arm.rotation.x+=[0,-.89,-.51,-1.12][tool]*impact
 if(lift){
  const beat=(clock-notice40.end+3.4)*8.4
  arm.position.x+=(Math.min(.198,camera.aspect*.167)-arm.position.x)*lift
  arm.position.y+=(-.117-arm.position.y)*lift
  arm.position.z-=.103*lift
  arm.rotation.set(arm.rotation.x+(1.24-arm.rotation.x)*lift,
   arm.rotation.y+(.19+.22*sin(beat)-arm.rotation.y)*lift,
   arm.rotation.z+(.09+.1*sin(beat-.46)-arm.rotation.z)*lift,'YXZ')
 }
 if(!free)return
 const weights=arm.userData.hand95?.morphTargetInfluences
 if(weights){
  weights[0]=clamp(.19+.055*idle+.18*pace+.4*strength+.074*lag,0,.91)*(1-lift)
  weights[1]=lift
 }
}
