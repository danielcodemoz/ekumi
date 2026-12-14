// The borrowed stage is rebuilt with a distinct skyline and street furniture.
function districtDetail(id,accent){
 const pine=(x,z,h)=>{
  b(x,h/3,z,.44,h*.7,.44,wood)
  for(let n=0;n<5;n++)b(x,h*(.44+n*.125),z,3.7-n*.65,h*.22,3.7-n*.65,n%2?0x397554:0x205445)
 }
 const pole=(x,z,h,c)=>b(x,h/2,z,.35,h,.35,c)
 const sign=(x,y,z,w)=>{b(x,y,z,w,1.18,.24,accent);enamel(x,y,z+.14,region(id).toUpperCase(),w*.92)}
 if(id===5){
  for(let j of [-1,1]){
   for(let i=0;i<4;i++){
    const x=j*(13+i%2*3),z=88+Math.floor(i/2)*5
    wall(x,z,2.78,4.8)
    for(let k=0;k<1+i%3;k++){
     b(x,1.2+2.41*k,z,2.78,2.4,4.8,[teal,red,0x234e76,gold][(i+k)%4])
     for(let l=-2;l<=2;l++)b(x+.52*l,1.2+2.41*k,z+2.43,.07,2.39,.07,white)
    }
   }
   const x=16*j
   b(x,6,76,1.3,12,1.3,ochre);b(x-6*j,12,76,16,.56,.64,gold)
   b(x-5*j,13.4,76,12,.18,.14,wood,0,j*.24)
   b(x,13,76,.47,4,.47,ochre);b(x-11*j,9.2,76,.1,5.6,.13,dark)
   b(x-11*j,6.6,76,1.4,.37,.8,red)
  }
  sign(-13,3.6,90.65,5)
 }else if(id===6){
  for(let j=-3;j<=3;j++){
   const x=j*5.6,z=59+Math.abs(j)*1.8,h=4+(j+3)%3
   b(x,-.32,z,4.75,.74,1.35,wood);pole(x,z,h,wood)
   for(let i=0;i<9;i++)b(x+1.48-i*.16,.54+i*h/10,z,3.03-i*.32,h/10,.14,j%2?white:0xffcf73)
  }
  for(let i=0;i<4;i++)b(0,.23+i*.4,104+i*1.2,27,1+i*.7,1.24,white)
  for(let i=-4;i<=4;i++)b(i*2.25,4.36-Math.abs(i)*.28,84,2.31,.12,.16,wood,0,i>0?-.12:.12)
  for(let j of [-1,1])pole(j*10,84,3.2,wood)
  for(let i=-9;i<=9;i++)b(i,4.03-Math.abs(i)*.12,84,.68,.53,.09,[gold,red,teal][(i+9)%3])
  sign(-6,3.6,86,4)
 }else if(id===7){
  for(let j of [-1,1]){
   for(let k=0;k<8;k++){
    const z=74+3.6*k,x=j*16
    pole(x,z,4,wood);b(x,4,z,6,.23,3.7,k%2?0xab6645:0xa25d31,0,-j*.16)
    for(let i=0;i<4;i++)b(x-j,.25+.53*i,z,2.54,.5,2.33,i%2?0xf1ac44:wood)
   }
  }
  sign(-13.6,3.35,89,6)
 }else if(id===8){
  for(let j of [-1,1])for(let k=0;k<5;k++){
   const x=10*j,z=76+5*k
   pole(x,z,4,0x475361);b(x,4,z,6.7,.24,5.12,0x275461,0,j*.13)
   b(x-3*j,3.58,z,.16,.32,5.16,white)
   b(x,1,z,3,.25,.71,wood)
  }
  b(0,5,74,26,.5,2.4,red)
  for(let j=-12;j<=12;j++)b(j,5.6,75,.08,1,.08,white)
  b(0,6.15,75,25,.14,.13,white);sign(0,5,75.29,6)
  b(0,7.53,74,2.9,2.9,1,0x223a48);enamel(0,7.5,74.55,'05:17',2.8)
 }else if(id===9){
  for(let i=-8;i<=8;i++){pine(i*3,63+sin(i)*2,6+cos(i)*3);if(i%2)pine(i*2,103,7)}
  for(let j of [-1,1]){
   for(let k=0;k<6;k++)pine(j*16,73+k*5,5+sin(6*k)*3)
   b(j*2.52,5,65,6,.32,6,0x245866,0,-j*.54)
  }
  b(0,2,65,9,4,5,0xf1d6a3);sign(0,3.34,67.6,6)
 }else if(id===10){
  for(let j of [-1,1])for(let k=0;k<6;k++){
   for(let i=0;i<14;i++)b(j*(13+k),.21+.45*k,70+2.2*i,1,1.5+.33*k,2.19,[0x53823a,0x81b342,0x326434][(k+i%2)%3])
  }
  for(let j of [-1,1])pole(j*3,84,4,wood)
  sign(0,4,84,6.7)
 }else if(id===11){
  for(let j of [-1,1])for(let i=0;i<5;i++){
   const x=j*4.65,z=84+4*i
   pole(x,z,3.5,wood);b(x+j*1.84,3.3,z,4,.11,3.96,[teal,red,ochre][i%3],0,-j*.15)
   for(let k=0;k<6;k++)b(x+j*(.46+.55*k),2.67,z,.53,1.32,.12,[gold,0x304a67,red][k%3])
  }
  sign(0,3.8,84,9.5)
 }else if(id===12){
  for(let j of [-1,1])for(let n=0;n<5;n++){
   const x=10*j,z=75+n*5
   b(x,2.3,z,.53,4.6,.53,white);b(x,4.7,z,4.22,.45,5.15,red)
   for(let dz of [-.74,.74])for(let k=0;k<4;k++)b(x-j*1.15,.48,z+dz,.18,.93,.43,dark,0,0,k*pi/4)
   b(x-j*1.15,.7,z,.17,.18,1.6,gold);b(x-j*1.15,1,z+.62,.12,.82,.13,teal)
  }
  sign(0,4,68.9,7)
 }else if(id===13){
  for(let j of [-1,1]){
   for(let z of [75,83]){
    b(2.86*j,4.6,z,.58,9.2,.6,0xa73927);b(0,8.4,z,6.1,.52,.44,0x9f3422)
   }
   for(let k=-10;k<=10;k++){
    const t=k*.4,h=5.4+.195*t*t
    b(2.73*j,h,79+t,.15,.14,.76,dark,0,0,-Math.atan(.39*t))
    b(2.73*j,h/2,79+t,.06,h,.09,0x75392c)
   }
   for(let n=0;n<4;n++){
    const x=16*j,z=69+n*9
    b(x,2.4,z,2.12,5,2.1,0x824425)
    for(let i=-2;i<=2;i++){b(x+i,5.1,z,.6,3.3,.64,wood,0,-i*.36);b(x+1.5*i,6+cos(i),z,2.9,1.3,3.3,0x718239)}
   }
  }
  sign(0,7.4,83.3,5.3)
 }
}
