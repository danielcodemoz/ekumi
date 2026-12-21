// Local showers are cosmetic. They never change routes, braking or quest clocks.
let climate38=0
try{const n=Number(localStorage.getItem('ekumi.climate'));if([0,1,2].includes(n))climate38=n}catch{}
const wet38={value:0},storm38={value:0}
function weatherMenu38(){
 return line(L('Tempo','Weather'),[L('Auto','Auto'),L('Limpo','Clear'),L('Chuva','Rain')].map((s,i)=>btn('climate'+i,s,i===climate38?'on':'')).join(''))
}
function makeRain38(){
 const data=[],indices=[]
 let s=72
 const random=()=>{s=Math.imul(s,1664525)+1013904223|0;return (s>>>0)/4294967296}
 for(let i=0;i<820;i++){
  const x=random()*23,y=random()*13,z=random()*23
  data.push(x,y,z,x,y,z);indices.push(0,.17+.25*random())
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(data,3))
 geo.setAttribute('tail',new T.Float32BufferAttribute(indices,1))
 const material=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{clock:wind38,amount:storm38},
 vertexShader:`uniform float clock;attribute float tail;varying float fade;
 void main(){
 vec3 p=mod(position+vec3(clock*2.15,-clock*13.,clock*.45)-cameraPosition,vec3(23.,13.,23.))+cameraPosition-vec3(11.5,4.,11.5);
 p+=tail*vec3(-.165,1.,-.034);
 fade=smoothstep(.06,.4,p.y)*(1.-smoothstep(6.,11.,distance(p,cameraPosition)))*smoothstep(1.,2.,distance(p,cameraPosition));
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,
 fragmentShader:`uniform float amount;varying float fade;void main(){gl_FragColor=vec4(.82,.93,1.,fade*amount*.72);}`})
 const drops=new T.LineSegments(geo,material);drops.frustumCulled=false;drops.visible=false;scene.add(drops);return drops
}
const rain38=makeRain38()
let rainArea46=-1
function weatherFrame38(t,dt){
 wind38.value=t
 const g=game,phase=(g.seconds+g.area*33)%285
 const outdoors=!submerged&&['play','phone','sailing','ckDrive','quick','map','book','conduct','streetChat','bag'].includes(mode)&&!building&&!houseLight()
 const localRain=(g.area===16&&g.reports===12&&g.beira!==15)||(g.area===20&&xaiScene?.rainTime>0)
 const target=outdoors&&(climate38===2||climate38===0&&(phase>231||localRain))?1:0
 if(rainArea46!==g.area){
  rainArea46=g.area;wet38.value=storm38.value=0
 }
 const value=storm38.value=outdoors?storm38.value+(target-storm38.value)*(1-Math.exp(-dt*1.6)):0
 gust38.value=value
 wet38.value=outdoors?Math.max(value,wet38.value-dt*.036):0
 rain38.visible=value>.04&&!localRain
 rain38.geometry.setDrawRange(0,[380,1040,1640][quality])
}
function shopGlow38(root){
 const night=game.dayMinute<360||game.dayMinute>=1080
 root.children[0].intensity=night?1.15:1.56
 root.children[1].intensity=night?.69:1.55
 for(const x of [-3.4,3.4]){
  b(x,4.73,-3.9,.05,1.48,.05,dark);b(x,3.99,-3.9,.88,.17,.87,teal)
  b(x,3.85,-3.9,.68,.14,.66,0xffefba)
 }
 if(quality>0){
  const light=new T.PointLight(0xffc37b,night?33:20,10,1.6)
  light.position.set(0,3.86,-2.18);root.add(light)
 }
}
