// Optional visual study. Share a single tile between plaster, ground and cloud layers.

function coastalNoise(){
 const size=256, bytes=new Uint8Array(size*size*4)
 let r=197
 const random=()=>{r=Math.imul(1664525,r)+1013904223|0;return (r>>>0)/4294967296}
 const layers=[4,8,16,32,64,128].map(n=>{
  const v=Float32Array.from({length:n*n},random)
  return (x,y)=>{
   x*=n/size;y*=n/size
   const i=x|0,j=y|0,a=(i+1)%n,b=(j+1)%n
   let u=x-i,w=y-j;u=u*u*(3-2*u);w=w*w*(3-2*w)
   return (v[j*n+i]*(1-u)+v[j*n+a]*u)*(1-w)+(v[b*n+i]*(1-u)+v[b*n+a]*u)*w
  }
 })
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const k=(y*size+x)*4
  let sum=0,weight=.49
  for(const f of layers){sum+=weight*f(x,y);weight*=.515}
  bytes[k]=Math.min(255,sum*255)
  bytes[k+1]=random()*255
  bytes[k+2]=layers[3](x,y)*255
  bytes[k+3]=255
 }
 const t=new T.DataTexture(bytes,size,size,T.RGBAFormat)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true
 return t
}
const coastalTile={value:coastalNoise()},eveningLight=sky.material.uniforms.night,sunriseLight=sky.material.uniforms.dawn
const bareSky=sky.material.fragmentShader,bareWater=oceanMat.fragmentShader
const highSky=bareSky
 .replace('varying vec3 ray;', 'uniform float shower; uniform sampler2D coastTile; varying vec3 ray;')
 .replace(/vec2 q=floor[^]*?vec2 p=vec2/, `
  vec2 plane=n.xz/(max(.035,h)+.10);
  vec2 wind=vec2(.0018*breeze,0.);
  vec2 noise=texture2D(coastTile,plane*.19+wind).rb;
  float density=noise.x+.23*noise.y+.23*texture2D(coastTile,plane*.54+wind*1.46).r;
  float shade=smoothstep(.57,.99,density);
  vec3 edgeLight=mix(vec3(1.,.73,.55),vec3(.99,.97,.91),dawn);
  vec3 overcast=mix(vec3(.52,.38,.49),vec3(.63,.74,.82),dawn);
  vec3 cloud=mix(edgeLight,overcast,smoothstep(.78,1.12,density)*.78);
  col=mix(col,cloud,shade*smoothstep(.02,.20,h)*.83);
  col=mix(col,vec3(.33,.415,.48)+.23*noise.x,shower*.85);
  vec2 p=vec2`)
 .replace('max(abs(p.x),abs(p.y))','d').replace('max(moon.x,moon.y)','length(moon)')
 .replace('.041,.043','.029,.032').replace('.038,.042','.025,.029')
 .replace('vec3(.19,.56,.78)','vec3(.105,.46,.73)').replace('vec3(1.,.86,.65)','vec3(.91,.90,.82)')
 .replace('col=mix(col,evening,night);','col=mix(col,evening+vec3(.055,.074,.09)*shade,night); col=mix(col,vec3(.4,.49,.57)*(1.-.72*night)+.09*noise.x,shower*.47);')
const highWater=bareWater
 .replace('varying vec3 pos;', 'uniform float twilight,daylight; varying vec3 pos;')
 .replace('floor(p*vec2(4.,9.))/vec2(4.,9.)','p')
 .replace('floor((v+.72)*2.)*.62','(v+.4)*1.15')
 .replace('vec3(.025,.38,.53)','vec3(.025,.25,.42)').replace('vec3(.01,.71,.69)','vec3(.038,.56,.59)')
 .replace('vec2(-.464,-.886)','vec2(mix(-.464,.464,daylight),-.886)')
 .replace('vec3(1.,.73,.46)','mix(vec3(1.,.73,.46),vec3(.73,.86,.89),daylight)')
 .replace('vec3(1.,.76,.24)','mix(vec3(1.,.76,.37),vec3(.93,.96,.98),daylight)')
 .replace('gl_FragColor=vec4(col,1.);',`
  float grazing=1.-clamp(abs(cameraPosition.y-pos.y)/max(.01,d),0.,1.);
  float reflectance=pow(grazing,4.)*.52;
  vec3 horizon=mix(vec3(1.,.56,.42),vec3(.61,.8,.93),daylight);
  col=mix(col,horizon,reflectance*(.8+.18*grain));
  vec3 nocturne=col*vec3(.17,.26,.41)+vec3(.025,.049,.095);
  float moonGlint=smoothstep(.973,1.,dot(sight,vec2(.346,-.938))+.015*crest);
  nocturne+=moonGlint*smoothstep(.32,1.87,grain)*vec3(.48,.63,.76);
  gl_FragColor=vec4(mix(col,nocturne,twilight),1.);`)
Object.assign(sky.material.uniforms,{coastTile:coastalTile,shower:storm38})
Object.assign(oceanMat.uniforms,{twilight:eveningLight,daylight:sunriseLight})
let coastLevel=-1
function coastFinish(level){
 if(level===coastLevel)return
 coastLevel=level;renderBudget=1;frameCount=budgetTime=fastWindows=slowWindows=0
 const on=level>0
 sky.renderOrder=1000;ocean.renderOrder=900
 sky.material.fragmentShader=on?highSky:bareSky
 oceanMat.fragmentShader=on?highWater:bareWater
 sky.material.needsUpdate=oceanMat.needsUpdate=true
 if(coralClouds)coralClouds.visible=!on
 mat.customProgramCacheKey=()=> 'luz-'+level
 mat.onBeforeCompile=shader=>{
  if(!on)return
  shader.uniforms.roughTile=coastalTile;shader.uniforms.puddle=wet38
  shader.uniforms.duskLevel=eveningLight;shader.uniforms.morning50=sunriseLight
  shader.vertexShader='varying vec4 surf;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   surf=vec4(0.);
   #ifdef USE_INSTANCING
    vec3 lengths=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    vec3 face=abs(normal);
    vec3 local=position*lengths+instanceMatrix[3].xyz;
    surf.xy=vec2(face.x>.5?local.z:local.x,face.y>.5?local.z:local.y);
    // Thin, upright door panels and long wooden planks get directional grain.
    bool panel=lengths.y>1.8&&abs(min(lengths.x,lengths.z)-.19)<.014&&max(lengths.x,lengths.z)>1.;
    bool rail=lengths.y<.21&&max(lengths.x,lengths.z)>1.7&&min(lengths.x,lengths.z)<.28;
    if(panel)surf.xy*=vec2(8.,.83);
    if(rail)surf.xy*=vec2(.75,9.);
    surf.z=(1.-face.y)*smoothstep(.2,2.5,lengths.y)*(.5-position.y);
    if(face.y>.9&&normal.y>0.&&abs(local.y)<.13&&lengths.x>1.6&&lengths.z>1.)surf.w=(abs(lengths.x-5.6)<.01&&abs(lengths.z-38.)<.01)?-2.:-1.;else surf.w=step(abs(lengths.y-1.44),.006)*step(abs(max(lengths.x,lengths.z)-1.25),.04)*step(min(lengths.x,lengths.z),.21);
   #endif`)
  shader.fragmentShader='uniform float morning50;uniform float puddle;uniform sampler2D roughTile;uniform float duskLevel;varying vec4 surf;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 grain=texture2D(roughTile,surf.xy*.28).rgb-.5;
   diffuseColor.rgb*=1.+dot(grain,vec3(.27,.19,.12));
   diffuseColor.rgb*=1.-surf.z*surf.z*.33;
   // Reuse the noise tile for sand, pitted limewash and splash marks.
   if(surf.z>.0||surf.w<-.5){
    vec3 grit=texture2D(roughTile,surf.xy*1.42).rgb-.5;
    float tideLine=smoothstep(.76,.99,surf.z+grain.r*.24+grit.b*.035);
    diffuseColor.rgb*=1.+dot(grit,vec3(.32,.16,.14))-tideLine*.21;
    diffuseColor.rgb+=vec3(.038,.027,.014)*tideLine;
   }
   if(surf.w<-.5&&puddle>.01){
    float pool=smoothstep(.085,.145,grain.r+grain.b*.18)*puddle;
    if(surf.w< -1.5){
     float ripple=texture2D(roughTile,surf.xy*vec2(.63,2.11)).r-.5;
     vec3 ray50=normalize(vec3(surf.x-cameraPosition.x, .04-cameraPosition.y, surf.y-cameraPosition.z));
     vec2 sight=ray50.xz/max(.001,length(ray50.xz));
     float streak=pow(max(0.,dot(sight,vec2(-.464,-.886))+.018*ripple),38.);
     pool=smoothstep(-.064,.068,grain.r+.29*grain.b+ripple*.55)*puddle;
     diffuseColor.rgb*=.71-pool*.4;
     float curb=smoothstep(2.1,2.78,abs(surf.x));
     diffuseColor.rgb*=1.-.27*curb;
     float micro=grain.g;
     float sparkle=smoothstep(.47,.86,micro+.63*ripple);
     totalEmissiveRadiance+=vec3(.61,.27,.084)*sparkle*puddle*(.12+.55*streak)*(1.-duskLevel)*(1.-morning50);
     vec3 sunset=mix(vec3(.066,.064,.083),vec3(1.22,.456,.096),streak*(1.-morning50));
     totalEmissiveRadiance+=sunset*pool*(.53+.89*ripple)*(1.-duskLevel);
     pool*=.30;
    }
    float glint=pow(1.-abs(normalize(vViewPosition).y),3.);
    diffuseColor.rgb*=1.-puddle*.18-pool*.52;
    totalEmissiveRadiance+=mix(vec3(.32,.47,.57),vec3(.055,.085,.135),duskLevel)*pool*(.48+glint);
   }
   totalEmissiveRadiance+=vec3(.86,.39,.09)*duskLevel*max(0.,surf.w)*.74;`)
 }
 mat.needsUpdate=true
}

// Only lower pixel count after sustained slow play. Keep the UI and simulation independent.
let renderBudget=1,frameCount=0,budgetTime=0,fastWindows=0,slowWindows=0
function paceLight(ms){
 if(mode!=='play'||quality===0||ms>180||ms<=0){frameCount=budgetTime=fastWindows=slowWindows=0;return}
 budgetTime+=ms;frameCount++
 if(budgetTime<1800)return
 const average=budgetTime/frameCount
 // Allow one earlier resolution step for a sustained slowdown near Macúti.
 // Below 92% retain the regular 30 fps safety threshold.
 const district=game?.area===16&&quality===2
 const limit=district&&renderBudget>.92?22:34
 slowWindows=average>limit?slowWindows+1:0
 fastWindows=average<(district?18:21)?fastWindows+1:0
 frameCount=budgetTime=0
 const next=slowWindows>=2?Math.max(.76,renderBudget-.08):fastWindows>=4?Math.min(1,renderBudget+.04):renderBudget
 if(next!==renderBudget){
  renderBudget=next;fastWindows=slowWindows=0
  renderer.setPixelRatio(renderBudget*Math.min([.8,1,1.5][quality],Math.sqrt([610000,1190000,2100000][quality]/(innerWidth*innerHeight))))
 }
}
