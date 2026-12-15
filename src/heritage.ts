// Original voxel interpretations. Geometry is rebuilt only on changing districts.
const monuments=group()
let localSky=-1,ambientWait=3
function crest(x,y,z,s){
 b(x,y,z,.16*s,1.4*s,.15*s,wood);b(x,y+.18*s,z,.88*s,.15*s,.15*s,wood)
}
function archFace(x,y,z,w,h,c){
 b(x,y+h*.38,z,w,h*.76,.13,c)
 for(let j=0;j<5;j++)b(x,y+h*(.78+j*.05),z,w*Math.sqrt(1-((j+.5)/5)**2),h*.057,.13,c)
}
function heritageStage(){
 const a=mode==='create'?0:game.area
 if(localSky===a)return
 localSky=a
 monuments.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh)m.material.map?.dispose()})
 clearGroup(monuments)
 const ivory=0xfff1d1,stone=0xe8bb81,ink=0x264653,clay=0xa74631
 function sign(x,y,z,w,t){
  const c=document.createElement('canvas');c.width=512;c.height=76
  const p=c.getContext('2d');p.fillStyle='#0b5358';p.fillRect(0,0,512,76);p.fillStyle='#ffecbc';p.font='bold 48px Segoe UI';p.textAlign='center';p.fillText(t,256,56,486)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  const o=new T.Mesh(new T.PlaneGeometry(w,w*76/512),new T.MeshBasicMaterial({map}));o.position.set(x,y,z);monuments.add(o)
 }
 function hall(x,z,w,h,c,roof,n){
  b(x,h/2,z,w,h,5,c);b(x,.32,z,w+.09,.64,5.13,stone)
  for(let j=0;j<6;j++)b(x,h+.12+j*.24,z,w+.66-j*.36,.25,5.6-j*.85,roof)
  for(let j=0;j<n;j++){
   const u=x+(j+.5-n/2)*w/n
   b(u,1.55,z+2.52,w/n*.66,2.13,.1,ink);b(u,2.72,z+2.63,w/n*.74,.2,.32,ivory)
   for(let i=0;i<6;i++)b(u,.7+i*.33,z+2.62,w/n*.65,.073,.12,teal)
  }
 }
 if(a===0){
  // Baluarte on its stone spur, the vaulted gateway and a double arcade along the palace.
  b(-4.1,1.04,-54.8,9,4.6,8.3,stone)
  for(let i=0;i<4;i++)b(-4.1,3.4+i*.23,-54.5,7.6-i*.42,.25,7.8-i*.34,ivory)
  b(-4.1,6.56,-54.5,5.84,4.54,5.86,ivory)
  for(let j of [-1,1]){
   b(-4.1+j*2.64,6.55,-51.42,.5,4.76,.66,white)
   b(-4.1+j*2.64,9.02,-51.44,.68,.36,.76,stone)
   b(-4.1+j*2.64,9.56,-51.44,.33,.82,.33,ivory)
  }
  for(let i=0;i<11;i++)b(-4.1,8.9+i*.156,-54.5,6.1-i*.54,.17,6.21,i%2?ivory:white)
  archFace(-4.1,4.24,-51.41,2.18,3.41,stone);archFace(-4.1,4.24,-51.32,1.61,3.04,wood)
  crest(-4.1,10.94,-51.49,1.07);b(-4.1,8.42,-51.32,.56,.63,.13,ink)
  for(let j of [-1,1]){
   b(.86+j*1.35,1.67,-38.53,.36,3.34,.4,stone)
   for(let i=0;i<5;i++)b(.86+j*(1.23-i*.24),2.61+.74*Math.sqrt(i/4),-38.49,.39,.43,.46,ivory,0,j*.21)
  }
  sign(.86,4.09,-38.47,4.2,'SÃO SEBASTIÃO')
  const z=6.7
  for(let y of [0,3.08]){
   b(6.12,y+3.01,z,.94,.25,7.98,ivory)
   for(let j=-2;j<=2;j++){
    b(5.94,y+1.43,z+j*1.89,.37,2.84,.31,ivory)
    b(5.94,y+2.35,z+j*1.89,.48,.22,.62,stone)
    b(5.94,y+2.66,z+j*1.89,.43,.41,.97,ivory)
   }
  }
  for(let i=-12;i<=12;i++)b(5.76,3.51,z+i*.31,.14,.78,.11,white)
  b(5.76,3.92,z,.2,.17,7.81,ivory)
  sign(10,3.32,10.83,5.03,'PALÁCIO DE S. PAULO')
 }else if(a===4){
  const x=-49,z=-104
  b(-55,-.55,z,36,1,10,stone)
  // Twin belfries, inset nave, clock, stepped capitals.
  b(x,4.58,z,11.52,9.16,5.2,ivory)
  for(let j=-3;j<=3;j++)archFace(x+j*.93,3.4,z+2.64,.56,4.05-Math.abs(j)*.48,0x296673)
  for(let j of [-1,0,1])archFace(x+j*2.13,0,z+2.64,1.74,2.91,wood)
  for(let i=0;i<9;i++)b(x,9.19+i*.21,z,8.1-i*.88,.24,5.31,white)
  crest(x,11.51,z+2.3,1.34)
  for(let j of [-1,1]){
   const u=x+j*4.78
   b(u,5.56,z+1.16,2.79,11.12,3.72,white)
   for(let h of [3.26,8.17,10.99])b(u,h,z+1.16,3.08,.27,3.95,stone)
   for(let m of [-1,1])archFace(u+m*.45,8.64,z+3.04,.6,1.88,ink)
   for(let i=0;i<6;i++)b(u,11.29+i*.28,z+1.16,2.76-i*i*.086,.3,2.76-i*i*.086,ivory)
   crest(u,13.46,z+1.16,.96)
   for(let i=0;i<4;i++)b(u,4.03+i*.9,z+3.03,.34,.56,.16,teal)
  }
  for(let j=0;j<6;j++)b(x,8.38,z+2.66,1.33,.47,.2,ink,0,j*pi/6)
  b(x,8.38,z+2.79,1.06,1.06,.1,white);b(x,8.55,z+2.87,.07,.4,.08,dark);b(x+.15,8.38,z+2.88,.36,.08,.08,dark)
  hall(-63,z,13.1,4.73,clay,red,7)
  b(-63,3.2,z+2.64,4.77,6.4,1.13,stone);archFace(-63,0,z+3.23,2.58,4.2,ink)
  sign(-63,5.14,z+3.25,4.56,'MUSEU')
  for(let i=0;i<4;i++)b(-63,.14+i*.19,z+4.45-i*.33,4.45,.26,.53,ivory)
 }else if(a===5){
  b(1,.34,58,21,2.4,4.6,0x18485c);b(1,1.44,58,21,.32,4.74,red)
  b(-7,3.36,58,4,3.52,4.2,ivory);b(-7,4.61,58,4.14,.59,4.31,ink)
  for(let i=0;i<5;i++)for(let j=0;j<2+i%2;j++){
   b(-3.45+i*3.1,2.27+j*1.28,58,3.01,1.22,3.7,[teal,red,ochre][(i+j)%3])
   for(let k=-2;k<=2;k++)b(-3.45+i*3.1+.49*k,2.27+j*1.28,59.88,.09,1.15,.1,ivory)
  }
  sign(-7,2.94,60.13,3.9,'NACALA')
 }else if(a===6){
  b(0,-.51,54,40,1.01,7.81,0xffde94)
  for(let i=-2;i<=2;i++){
   const u=i*6.5
   for(let j of [-1,1])b(u+1.31*j,1.44,55,.22,2.88,.22,wood)
   for(let h=0;h<8;h++)b(u,2.92+h*.23,55,5.2-h*.61,.26,4.96-h*.57,h%2?stone:ochre)
  }
  sign(0,2.32,55.25,3.8,'WIMBE')
 }else if(a===13){
  for(let j of [-1,1])for(let k of [-1,1])for(let i=0;i<11;i++){
   const t=i*.73,h=8.68-.84*t
   b(j*2.84,h,79+k*(4+t),.126,.14,.99,ink,0,k*.70)
   if(i%3===2)b(j*2.84,h/2,79+k*(4+t),.074,h,.07,clay)
  }
  sign(0,8.53,83.36,5.9,'SAMORA MACHEL')
 }else if(a!==11&&a!==16&&a!==17&&a!==18&&a!==19&&a!==20&&a!==21&&a!==22&&a!==23){
  const [cx,cz]=centre(a),z=cz-(a===1?22:a===2?18:20)
  const c=[0,0xf8ba44,0x5e9f98,0xf7dbc2,0,0,0,0xc07d5d,0xf8dca2,0x729499,0xc8d381,0xffc160,0x85c6c8,0,0xb27048,0xd5955e][a]
  const rail=[8,14,15].includes(a)
  if(a===10){
   hall(-11,61,7.8,5.44,c,teal,4);b(-14,6.7,61,1,13.4,1,clay)
  }else if(rail){
   hall(-8,z,13,4,c,clay,6);b(-8,3.36,z+3.26,14,.34,3.4,ink)
   for(let j=-2;j<=2;j++)b(-8+j*3,1.57,z+4.57,.17,3.14,.17,wood)
   if(a===8)sign(-8,3.81,z+4.81,4.87,'CUAMBA')
  }else if(a===12){
   for(let i=-2;i<=2;i++){const h=4+1.12*(i+2);hall(i*6.21,z,6.08,h,i%2?ivory:c,red,3)
    for(let j=0;j<3;j++)b(i*6.21+(j-1)*1.5,h-1.33,z+2.6,.97,1.77,.23,teal)}
  }else {
   for(let j of [-1,1])hall(cx+j*(a===2?10:8),z,a===1?8:9.7,a===9?6.45:3.7,c,a===9?ink:clay,a===7?3:5)
  }
  b(cx,-.58,z,38,1.1,10,stone)
 }
 flush(monuments)
}
const skyKites=group()
for(let j=0;j<4;j++)for(let k of [-1,1])b(j*2.34+k*.37,j%2*.81,j*1.56,.88,.115,.24,0x553d42,0,k*.43)
flush(skyKites,mat,false)
function surround(dt){
 const g=game,[x,z]=centre(g.area),t=g.seconds
 skyKites.position.set(x+22*sin(t*.097),12+1.1*cos(t*.2),z-12+17*cos(t*.097))
 skyKites.rotation.y=t*.097;skyKites.rotation.z=.13*sin(4*t)
 ambientWait-=dt
 if(ambientWait>0||submerged||motor)return
 ambientWait=7+Math.random()*8
 if([8,15,4].includes(g.area)){tone(289,.92,.018,0,.975);tone(361,.85,.012,.04,.97)}
 else if([0,2,5,6,17,18,19].includes(g.area)){noiseHit(2.1,.022,670);tone(1074,.45,.009,.18,.61)}
 else {const n=1340+350*Math.random();for(let i=0;i<3;i++)tone(n+i*112,.14,.01,.15*i,1.29)}
}
