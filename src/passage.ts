// Compact stage for the two shores. A crossing is committed only at disembarkation.
let crossing=null,crossTime=0
function bayLaunch(parent){
 const blue=0x166098,deck=0xfff6dc,glass=0x103d55,rail=0xe8eef2,rust=0xbc3323
 const boat=group(parent)
 for(let j=-10;j<=10;j++){
  const r=Math.max(0,j-5),w=3.27-.094*r*r-.033*Math.max(0,-8-j)**2
  b(j*.48,.04,0,.49,.71,w-.21,blue)
  b(j*.48,.39,0,.49,.16,w,rust)
  b(j*.48,.69,0,.49,.5,w,blue)
  b(j*.48,.98,0,.49,.11,w+.09,deck)
  for(const s of [-1,1]){
   b(j*.48,.79,w*.5*s,.49,.078,.035,white)
   if(j%2===0||j>5)b(j*.48,1.39,w*.49*s,.058,.81,.057,rail)
   for(const y of [1.45,1.78])b(j*.48,y,w*.49*s,.51+r*.096,.052,.059,rail,s*Math.atan(.19*r))
  }
 }
 b(-.64,2.96,0,8.77,.18,3.48,deck);b(-.64,3.08,0,8.83,.16,3.52,blue)
 for(let j=-4;j<=3;j++){
  for(let k of [-1,1]){
   b(j*1.07,2,k*1.49,.088,2.01,.09,deck)
   b(j*1.07,3.51,k*1.56,.073,.72,.073,deck)
  }
  if(j<=1){
   b(j*1.1,1.33,0,.54,.17,2.46,wood)
   b(j*1.1-.25,1.61,0,.14,.66,2.46,wood)
   for(let s of [-1,1])if((j+s)%4!==0){
    const x=j*1.11,z=s*(.82-.15*cos(j)),c=[teal,ochre,0xbe4324,0x1a5685][(7+j+s)%4]
    b(x,1.73,z,.42,.63,.44,c);b(x,2.24,z,.45,.46,.44,j%2?0x814227:0x603422)
    b(x-.05,2.45,z,.48,.19,.48,0x302429);b(x+.22,2.26,z+s*.16,.04,.066,.072,0x2c1d18)
    b(x+.18,1.8,z,.33,.42,.49,0xf58224);b(x+.18,1.78,z,.36,.065,.51,white)
   }
  }
 }
 for(let s of [-1,1]){
  for(let y of [3.48,3.86])b(-.51,y,s*1.56,7.63,.061,.071,deck)
  for(let x of [-3.46,.7,2.58]){
   for(let j=0;j<12;j++){
    let a=j*pi/6
    b(x+.33*cos(a),2.11+.33*sin(a),1.62*s,.145,.197,.113,j%3?0xff5722:deck,0,a)
   }
  }
  for(let j=-3;j<=3;j+=2){
   for(let i=0;i<8;i++)b(j+.25*cos(i*pi/4),.8+.25*sin(i*pi/4),1.71*s,.139,.21,.133,0x142734,0,i*pi/4)
  }
 }
 b(1.39,3.98,0,3.34,1.64,2.43,deck)
 for(let j=0;j<4;j++)b(.17+j*.81,4.29,0,.68,.67,2.47,glass)
 for(let s of [-1,1])b(3.083,4.29,.56*s,.08,.68,1.02,glass)
 b(1.39,4.88,0,3.69,.16,2.74,blue);b(1.4,5.56,0,.083,1.38,.088,rail)
 b(1.37,5.68,0,.087,.07,1.19,rail);b(.91,6.01,0,.87,.44,.075,0xe95132)
 for(let j=0;j<3;j++)b(-3+j*.86,3.51,.37*j-.5,.86,.7,.8,j%2?ochre:teal)
 b(-4.99,.62,0,.61,1.1,.82,glass)
 flush(boat,mat,false);return boat
}
function makePassage(){
 flush()
 const view=new T.Scene(),eye=new T.PerspectiveCamera(49,1,.05,180)
 view.fog=new T.FogExp2(0xf8e5b6,.015);view.background=new T.Color(0x9eddec)
 view.add(new T.HemisphereLight(0xfff8ea,0x91c1db,1.93))
 const light=new T.DirectionalLight(0xffdfac,2.1);light.position.set(-9,17,9);view.add(light)
 const water=new T.Mesh(new T.PlaneGeometry(262,183),new T.ShaderMaterial({
  uniforms:{tick:{value:0}},
  vertexShader:'varying vec2 sea;void main(){vec4 p=modelMatrix*vec4(position,1.);sea=p.xz;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader:'varying vec2 sea;uniform float tick;void main(){vec2 p=floor(sea*9.)/9.;float f=sin(p.y*5.+tick+1.6*sin(p.x*1.42+tick))+sin(p.y*13.2-tick*1.7+sin(p.x*3.2));vec3 c=mix(vec3(.01,.38,.50),vec3(.026,.61,.64),.52+.29*f);if(f>1.7)c=vec3(.69,.89,.82);if(f>1.27&&abs(p.x+9.+8.*sin(p.y*.43))<7.)c=vec3(1.,.88,.55);gl_FragColor=vec4(mix(c,vec3(.88,.92,.83),smoothstep(19.,91.,distance(cameraPosition.xz,sea))),1.);}'
 }))
 water.rotation.x=-pi/2;view.add(water)
 const vessel=bayLaunch(view),trail=group(view)
 for(let i=0;i<76;i++)b(12*sin(i*8.41),.067,cos(1.82*i)*(.68+2.1*(i%5)/4),.43+.24*cos(i),.054,.12,i%4?0x9cdedb:0xfffcdb)
 flush(trail,mat,false)
 for(let s of [-1,1]){
  for(let j=-28;j<29;j++){
   const x=s*(28+1.55*sin(j))
   b(x,-.34,j*2,7,1.4,2.24,0xf1bf74);b(x+s*2,1.67,j*2,3.41,1.71+1.4*sin(j*1.6),2.44,j%3?0x608b44:0x28785e)
   if(j%4===0){
    b(x-s*1.12,1.32,j*2,2.97,2.49,4.76,j%3?white:0xf3af65);b(x-s*1.12,2.71,j*2,3.2,.41,5,red)
    for(let k=-1;k<=1;k++)b(x-s*2.63,1.66,j*2+k*1.46,.13,1.09,.88,teal)
   }
  }
  b(s*21,.73,-2.81,13,.33,2.38,0xdcb789)
  for(let j=0;j<10;j++){
   for(let k of [-1,1])b(s*(14.61+j*1.12),.65,-2.81+k, .17,1.96,.17,white)
  }
  b(s*21,1.64,-3.83,13,.12,.12,0x12608b)
  for(let j=0;j<16;j++){
   const x=sin(j*5.81)*29,z=s*(32+cos(j)*2.91)
   b(x,6+sin(j*8.5)*3,z,2.7+(j%5),.44,2.06,0xfff7db)
  }
  // Small triangular sails across the channel.
  for(let j=0;j<4;j++){
   const x=12*sin(j*4.6+s),z=s*(11+j*4)
   b(x,.43,z,4.8,.66,1.64,wood);b(x,.73,z,4.85,.14,1.69,j%2?teal:white);b(x+1.67,3,z,.07,5.2,.09,wood)
   for(let k=0;k<16;k++)b(x+k*.106,1.06+k*.27,z,3.2-.195*k,.278,.1,k===1?ochre:white)
  }
 }
 b(-25,3.53,6,3.54,7,2.87,0xf8c466)
 for(let j=0;j<9;j++)b(-25,7+.27*j,6,3.71-j*.4,.28,3.41-j*.37,white)
 b(25,2.69,-7,3.84,5.21,5.38,0xffcd79);b(25,5.37,-7,4.24,.43,6.08,red)
 flush(view,mat,false)
 return {view,eye,water,vessel,trail}
}
function startPassage(){
 park();crossTime=0;show('passage')
 tone(196,1,.09);tone(294,.81,.048,.21)
}
function finishPassage(){
 if(mode!=='passage'||game.area<18)return
 const dest=37-game.area
 travel(dest)
 game.x=0;game.z=59.66;game.yaw=pi;hero.root.rotation.y=0
 save();show('play');note(region()+' · '+L('Segue pelo cais até à avenida.','Follow the pier to the avenue.'))
}
function passageFrame(dt,t){
 crossTime+=dt
 if(crossTime>=12)return finishPassage()
 const {view,eye,water,vessel,trail}=crossing||(crossing=makePassage())
 const u=crossTime/12,d=game.area===18?1:-1,x=-17*d*cos(u*pi),s=Math.max(1,1.55/camera.aspect)
 const z=1.8*sin(pi*u)
 vessel.position.set(x,.13+.055*sin(t*2.14),z)
 vessel.rotation.set(.042*sin(1.72*t),d===1?0:pi,.021*sin(t*1.29))
 trail.position.set(x-d*(17+1.22*sin(13*t)),.06,z);trail.scale.z=.65+.38*sin(u*pi);trail.visible=u>.11&&u<.9
 water.material.uniforms.tick.value=t
 eye.aspect=camera.aspect;eye.updateProjectionMatrix()
 const angle=d*(.78-1.63*u)
 eye.position.set(x+12.5*s*sin(angle),5.9+2.14*sin(pi*u),z+12.5*s*cos(angle))
 eye.lookAt(x,2.43,z);renderer.render(view,eye)
 const title=by('mxLeg')
 if(title)title.textContent=region(game.area)+' → '+region(37-game.area)+'  ·  '+Math.round(100*u)+'%'
}
