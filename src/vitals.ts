// Survival advances only during live play. Stored decimal values keep short frames accurate.
function dailyDefaults(){return {dayMinute:-1,reserve:[0,0,0,0,0],hp:100,air:100,energy:100,food:100,meals:2,meds:1,spent:0,falls:0,
 fuel:100,condition:100,wardrobe:0,outfit:0,shoes:0,usedRide:0,parked:[],rental:0,leaseArea:0,
 savings:0,wear:[100,100,100],stock:[0,0,0,0,0,0,0,0,0],timers:Array(10).fill(0),loot:[],openDoors:[],belt:0,tool:0}}
function dailyValid(g){
 const int=(x,n)=>Number.isInteger(x)&&x>=0&&x<=n,bar=x=>Number.isFinite(x)&&x>=0&&x<=100
 const list=(a,n,ok)=>Array.isArray(a)&&a.length<=n&&a.every(ok)
 if(!(g.dayMinute===-1||Number.isFinite(g.dayMinute)&&g.dayMinute>=0&&g.dayMinute<1440))return false
 if(!list(g.reserve,5,v=>int(v,30))||g.reserve.length!==5||reserveCount(g.reserve)>30)return false
 return [g.hp,g.air,g.energy,g.food,g.fuel,g.condition].every(bar)&&[g.spent,g.falls,g.savings].every(n=>int(n,1e8))&&g.savings<=g.spent&&
 int(g.meals,20)&&int(g.meds,20)&&int(g.wardrobe,255)&&int(g.outfit,4)&&int(g.shoes,3)&&(!g.outfit||!!(g.wardrobe&(1<<(g.outfit-1))))&&(!g.shoes||!!(g.wardrobe&(1<<(g.shoes+3))))&&
 int(g.rental,3)&&int(g.leaseArea,23)&&int(g.usedRide,3)&&int(g.tool,3)&&(!g.tool||!!(g.kit&(1<<(g.tool-1))))&&int(g.belt,1)&&
 list(g.parked,3,p=>Array.isArray(p)&&p.length===5&&int(p[0],3)&&p[0]>0&&int(p[1],23)&&p.slice(2).every(Number.isFinite)&&Math.abs(p[2])<100&&Math.abs(p[3])<108)&&
 list(g.wear,3,bar)&&g.wear.length===3&&list(g.stock,9,x=>int(x,999))&&g.stock.length===9&&list(g.timers,10,x=>Number.isFinite(x)&&x>=0)&&g.timers.length===10&&
 list(g.loot,10,p=>Array.isArray(p)&&p.length===4&&int(p[0],9)&&p.slice(1).every(x=>int(x,5)))&&list(g.openDoors,1000,p=>typeof p==='string'&&p.length<=18)
}
let tired=false,bruise=0,lastHurt='',lastAir=0
function resetLocal(){chip=null;fleetArea=-1;hazardArea=-1;clearDust();if(game.rental)game.rental=0;dropDelay=0}
function resetTransient(){
 tired=false;bruise=0;lastHurt='';lastAir=0;dropDelay=0;chip=null;fleetArea=hazardArea=-1;clearDust();swing=0
}
function charge(cost){
 if(game.coins<cost){note(L('Saldo insuficiente.','Insufficient balance.'));return false}
 game.coins-=cost;game.spent+=cost;return true
}
function vitalHUD(){
 const bars=['hp','food','energy','air'].map((n,i)=>'<span id="bar'+n+'" class="metric '+n+'"><b>'+['♥','◆','ϟ','O₂'][i]+'</b><i><em id="val'+n+'"></em></i><small id="num'+n+'"></small></span>').join('')
 return '<button class="healthBox" data-act="z-pack" aria-label="'+L('Saúde, fome, energia e oxigénio','Health, hunger, energy and oxygen')+'">'+bars+'</button><div id="hurt"></div><output id="danger" hidden></output>'+
 (building?'':'<div class="district">'+btn('quick',key('Q')+L('Acções','Actions'))+'</div>')
}
function dailyPage(n){
 const g=game
 if(n==='fainted')return panel(L('Perdeste a vida','You died'),'<p>'+lastHurt+'</p><p>'+L('A equipa de socorro levou-te ao posto local. Manténs as pistas, os bens e o dinheiro.','The rescue team brought you to the local clinic. Your clues, belongings and money are safe.')+'</p>'+btn('z-revive',L('Renascer no posto','Respawn at clinic'),'gold full'))
 if(n==='pack')return panel(L('Saúde e provisões','Health and supplies'),['hp','food','energy','air'].map((k,i)=>line([L('Saúde','Health'),L('Alimentação','Food'),L('Energia','Energy'),L('Oxigénio','Oxygen')][i],Math.ceil(g[k])+'/100')).join('')+
 '<p class="mini">'+L('Q → Saúde abre as provisões. Corre com Shift. Recupera energia a pé. Usa C ou espaço para subir à superfície.','Q → Health opens supplies. Hold Shift to run. Walk to recover stamina. Press C or space to surface.')+'</p>'+
 (g.errands&524288?'<p class="mini">'+L('Caixa térmica da Lena · +60 por refeição','Lena’s cool box · +60 per meal')+'</p>':'')+
 row(btn('z-meal',L('Comer','Eat')+' × '+g.meals),btn('z-med',L('Usar penso','Use dressing')+' × '+g.meds))+
 row(closeCard(),btn('shop-open',L('Lojas e hospital','Shops and hospital')),btn('w-craft',L('Fabricar','Craft'))))
 return ''
}
function dailyAct(a){
 const g=game
 if(a==='revive'&&mode==='fainted'){
  park();surfaceNow();building=false;jump=lift=bruise=0;resetLocal()
  if(town())townSpawn();else Object.assign(g,inland()?{x:-36,z:20,yaw:-pi/2}:{x:0,z:24,yaw:0})
  g.hp=g.air=g.energy=100;g.food=Math.max(g.food,65)
  save();return openStreet(9)
 }
 if(a==='pack')return show('pack')
 if(mode!=='pack')return
 if(a==='meal'&&g.meals&&g.food<100){g.meals--;g.food=Math.min(100,g.food+((g.errands&524288)?60:45));g.energy=100;return keep('pack')}
 if(a==='med'&&g.meds&&g.hp<100){g.meds--;g.hp=Math.min(100,g.hp+48);return keep('pack')}
 note(L('Verifica o nível e as reservas.','Check the meter and your stock.'))
}
function hurtPlayer(amount,why){
 if(game.hp<=0)return
 game.hp=Math.max(0,game.hp-amount);lastHurt=why
 if(bruise<=0){bruise=.48;noiseHit(.14,.08,260)}
}
function lifeTick(dt,sprint,moving){
 const g=game,wet=swimming(),deep=wet&&submerged
 bruise=Math.max(0,bruise-dt)
 g.food=clamp(g.food-dt*(moving&&!riding?(sprint?.17:.096):.04),0,100)
 if(g.food===0)hurtPlayer(dt*1.25,L('Ficaste sem alimento.','You ran out of food.'))
 g.energy=clamp(g.energy+dt*(moving&&sprint&&!tired?-8.5:wet&&moving?-1.8:6.4),0,100)
 if(g.energy<5)tired=true
 if(g.energy>=30)tired=false
 g.air=clamp(g.air+dt*(deep?-4:22),0,100)
 if(deep&&g.air<=0&&g.area===17&&g.glass===3){setDiving(false);g.guideRescue=true;save();note(L('A Noémia assumiu a câmara. Volta ao posto ou usa E na bóia.','Noémia took over the camera. Return to the post or press E at the buoy.'))}
 else if(deep&&g.air<=0)hurtPlayer(14*dt,L('Ficaste sem oxigénio.','You ran out of oxygen.'))
 if(wet&&moving&&!g.energy)hurtPlayer(2.5*dt,L('Ficaste sem forças na água.','Exhaustion in the water.'))
 const risk=wildTick(dt)
 if(g.hp<=0){
  g.falls++;park();building=false;save();show('fainted');return true
 }
 const alert=deep&&g.air<30?L('Pouco oxigénio · C para subir','Low oxygen · C to surface'):risk|| (g.food<18?L('Fome · Q → Saúde','Hungry · Q → Health'):g.energy<8?L('Descansa um pouco','Rest for a moment'):'')
 if(deep&&g.air<30&&g.seconds-lastAir>1.45){tone(187,.17,.07);lastAir=g.seconds}
 if(by('danger')){
  const warning=by('danger')
  if(warning.textContent!==alert){warning.hidden=!alert;warning.textContent=alert}
  by('hurt').style.opacity=String(bruise)
  by('barair').hidden=!wet&&g.air>=100
  for(const n of ['hp','food','energy','air']){
   const el=by('num'+n),v=Math.ceil(g[n])
   if(el.textContent!==String(v)){el.textContent=String(v);by('val'+n).style.width=v+'%'}
  }
 }
}
