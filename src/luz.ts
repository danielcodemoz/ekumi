// Four depth samples, continuously blended as the sun moves across a texel.
// Keep the engine's frustum, bias and fallback paths intact.
function shadowFilter55(shader){
 const tag='#include <shadowmap_pars_fragment>'
 if(!shader.fragmentShader.includes(tag))return
 const chunk=T.ShaderChunk.shadowmap_pars_fragment
 const a=chunk.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )')
 const b=chunk.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )',a)
 if(a<0||b<a)return
 shader.fragmentShader=shader.fragmentShader.replace(tag,chunk.slice(0,a)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
  vec2 inv55=1.0/shadowMapSize;
  vec2 pixel55=shadowCoord.xy*shadowMapSize-.5;
  vec2 uv55=(floor(pixel55)+.5)*inv55;
  vec2 f55=fract(pixel55);
  float z55=shadowCoord.z;
  shadow=mix(
    mix(texture2DCompare(shadowMap,uv55,z55),texture2DCompare(shadowMap,uv55+vec2(inv55.x,0.),z55),f55.x),
    mix(texture2DCompare(shadowMap,uv55+vec2(0.,inv55.y),z55),texture2DCompare(shadowMap,uv55+inv55,z55),f55.x),f55.y);
 `+chunk.slice(b))
}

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

// The same ocean grid handles the surf. Short waves use two moving samples
// of the coastal noise field, with no mirrored scene or reflection buffer.
const sky53=highSky.replace('varying vec3 ray;', 'uniform float district53; varying vec3 ray;')
 .replace('vec2 p=vec2',`
   if(district53>.5){
    float rim=smoothstep(.54,.82,density)*(1.-smoothstep(.82,1.04,density));
    vec3 sunward=normalize(vec3(mix(-.464,.464,dawn),.14+.085*dawn,-.886));
    float halo=max(0.,dot(n,sunward));
    float belt=exp(-6.*abs(h-.085));
    float peak=pow(halo,11.);
    vec3 warmLight=mix(vec3(1.,.41,.105),vec3(1.,.79,.47),dawn);
    vec3 tint=mix(vec3(.31,.225,.54),vec3(.023,.33,.66),dawn);
    col=mix(col,tint,.36*smoothstep(.18,.67,h)*(1.-.72*shade));
    col+=warmLight*peak*(.34*rim+.167*belt)*(1.-.83*shower);
    col=mix(col,vec3(.95,.71,.61),.34*belt*(1.-dawn)*(1.-peak));
    col=mix(col,vec3(.155,.229,.351),shower*.47*shade);
   }
   vec2 p=vec2`)
 .replace('gl_FragColor=vec4(col,1.);',`
   if(district53>.5){
    float glow=exp(-9.*abs(h));
    col+=vec3(.163,.087,.052)*glow*night;
    col=mix(col,vec3(.085,.115,.205)+noise.x*.115,night*shower*.48);
   }
   gl_FragColor=vec4(col,1.);`)
const water53=highWater.replace('varying vec3 pos;', 'uniform float district53,storm53;uniform sampler2D surface53;varying vec3 pos;')
 .replace('float edge=min',`
  if(district53>.5){
   vec2 diff=p-cameraPosition.xz;
   vec2 look=diff/max(.001,length(diff));
   vec2 wind=vec2(.026,-.011)*clock;
   vec3 a=texture2D(surface53,p*vec2(.094,.247)+wind).rgb-.5;
   vec3 b=texture2D(surface53,p*vec2(.163,.473)-wind*.83).rgb-.5;
   float chop=a.r+.49*b.r+.26*a.b;
   float coast=-15.5-p.x;
   vec2 h=p-vec2(-23.,82.);
   vec2 ship=vec2(dot(h,vec2(.834,.552)),dot(h,vec2(-.552,.834)));
   float hull=length(vec2(ship.x*.262,ship.y))-1.33;
   float surf=min(coast,hull);
   float depth=smoothstep(.0,14.,coast+3.1*chop);
   float fade=smoothstep(14.,70.,d);
   float glancing=1.-clamp(abs(cameraPosition.y-pos.y)/max(d,.01),0.,1.);
   vec3 water=mix(vec3(.064,.644,.611),vec3(.027,.24,.408),depth);
   float evening=(1.-daylight)*(1.-twilight);
   vec3 haze=mix(vec3(1.,.573,.432),vec3(.59,.794,.916),daylight);
   float lobe=max(0.,dot(look,normalize(vec2(mix(-.464,.464,daylight),-.886))));
   float moon=max(0.,dot(look,vec2(.346,-.938)));
   float warm=pow(lobe,8.);
   float horizon=glancing*glancing;
   float stripe=sin(4.6*p.x-1.7*p.y+clock*1.86+9.*chop);
   float sparks=smoothstep(.155,.42,chop+.135*stripe+.24*b.b);
   water+=vec3(.15,.248,.23)*(chop+.34*stripe)*(1.-fade);
   water=mix(water,haze,(.195+.22*warm+.31*fade)*horizon);
   water=mix(water,vec3(.121,.161,.285)+vec3(.08,.168,.166)*chop,twilight);
   water=mix(water,vec3(.16,.276,.367)+chop*.22,storm53*.48);
   water+=vec3(.949,.469,.155)*evening*warm*(.205+.33*chop);
   float path=pow(lobe,36.)*(.096+.76*sparks)*(1.-twilight);
   water+=mix(vec3(1.,.69,.255),vec3(.89,.976,1.),daylight)*path;
   water+=vec3(.47,.64,.89)*pow(moon,37.)*(.21+.82*sparks)*twilight;
   water+=vec3(.67,.91,.91)*sparks*(.143+.17*a.g)*(1.-twilight);
   float reflection=(1.-smoothstep(.32,1.64,abs(ship.y-.32+chop*1.2)))*(1.-smoothstep(4.,6.2,abs(ship.x)));
   water=mix(water,vec3(.136,.143,.195)+vec3(.18,.07,.02)*a.r,reflection*.81);
   float wave=surf*4.1-clock*2.34+chop*3.;
   float lace=1.-smoothstep(.035,.34,abs(surf-.43-.22*sin(clock*1.72+p.y*.82)-.61*chop));
   float foam=smoothstep(.75,1.17,sin(wave)+.34*b.b+.61*a.b)*(1.-smoothstep(.0,3.5,surf));
   vec3 ivory=mix(vec3(.89,.998,.933),vec3(.377,.518,.686),twilight);
   water=mix(water,ivory,clamp(lace*.84+foam*.65+.14*b.b,0.,1.));
   water=mix(water,mix(haze,vec3(.23,.225,.35),twilight),smoothstep(30.,104.,d)*.92);
   gl_FragColor=vec4(water,1.);
   return;
  }
  float edge=min`)
Object.assign(sky.material.uniforms,{district53:bay53})
Object.assign(oceanMat.uniforms,{district53:bay53,storm53:storm38,surface53:coastalTile})

let coastLevel=-1
function coastFinish(level){
 if(level===coastLevel)return
 coastLevel=level;renderBudget=1;frameCount=budgetTime=fastWindows=slowWindows=0
 const on=level>0
 sky.renderOrder=1000;ocean.renderOrder=900
 sky.material.fragmentShader=on?sky53:bareSky
 oceanMat.fragmentShader=on?water53:bareWater
 sky.material.needsUpdate=oceanMat.needsUpdate=true
 if(coralClouds)coralClouds.visible=!on
 mat.customProgramCacheKey=()=> 'luz-'+level
 mat.onBeforeCompile=shader=>{
  if(!on)return
  shadowFilter55(shader)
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
 // Account for repeated stalls without reacting to a tab change or a single outlier.
 const dense=(game?.area===23||game?.area===16||game?.area===6)&&!building&&!submerged
 if(mode!=='play'||quality===0||ms>(dense?600:180)||ms<=0){frameCount=budgetTime=fastWindows=slowWindows=0;return}
 budgetTime+=dense?Math.min(ms,88):ms;frameCount++
 const city=game?.area>=2&&!building&&!submerged
 if(budgetTime<(city?880:1800))return
 const average=budgetTime/frameCount
 // React to sustained city load before the next missed 30 Hz deadline.
 // Hysteresis avoids resizing the drawing buffer on occasional long frames.
 // Sustained rain adds a full-screen pass. Budget for 40 fps before
 // falling to the previous 36 ms emergency threshold. Keep the same floor.
 const wetCity=dense&&storm38.value>.37
 const limit=wetCity?(renderBudget>.92?22:24):city?(renderBudget>.92?22:renderBudget>.84?26:dense?27:33):34
 slowWindows=average>limit?slowWindows+1:0
 fastWindows=average<(city?18:21)?fastWindows+1:0
 frameCount=budgetTime=0
 const step=city&&(average>36||wetCity&&average>28&&renderBudget>.84)?.16:.08
 const floor=dense&&(average>36||wetCity)?.68:.76
 const next=!dense&&renderBudget<.76?.76:slowWindows>=2?Math.max(Math.min(renderBudget,floor),Math.round((renderBudget-step)*100)/100):fastWindows>=(city?5:4)?Math.min(1,Math.round((renderBudget+.04)*100)/100):renderBudget
 if(next!==renderBudget){
  renderBudget=next;fastWindows=slowWindows=0
  renderer.setPixelRatio(renderBudget*Math.min([.8,1,1.5][quality],Math.sqrt([610000,1190000,2100000][quality]/(innerWidth*innerHeight))))
 }
}
