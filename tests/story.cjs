const assert=require('node:assert/strict'),fs=require('fs'),path=require('path')
const THREE=require('../dist/three.min.js')
const noop=()=>{}
const canvas=new Proxy({measureText:x=>({width:x.length*11})},{get:(o,k)=>o[k]||noop})
const element=()=>({getContext:()=>canvas,classList:{remove:noop,toggle:noop},style:{},dataset:{},addEventListener:noop})
const elements={ui:element(),importer:element(),note:element()}
const document={createElement:element,body:{prepend:noop},getElementById:id=>elements[id],documentElement:{},querySelector:()=>null,addEventListener:noop}
const window={},innerWidth=1140,innerHeight=680,matchMedia=()=>({matches:true}),addEventListener=noop,location={protocol:'file:'},localStorage={getItem:()=>null,setItem:noop}
THREE.WebGLRenderer=class{constructor(){this.shadowMap={};this.domElement=element();this.setPixelRatio=this.setSize=noop}}
const code=fs.readFileSync(path.join(__dirname,'../dist/game.js'),'utf8').split("load().then(")[0]
const scenarios=()=>{
sound=false;localFallback=true;act('new');act('begin');click('play')
function hit(i,action,local=false){
 let path=findRoute(i)
 for(let [x,z] of path){
  for(let j=0;j<650;j++){
   const d=Math.hypot(x-game.x,z-game.z)
   if(d<.03)break
   game.yaw=Math.atan2(x-game.x,game.z-z)
   keys.add('KeyW');advance(Math.min(.05,d/(riding?8:3.7)));keys.clear()
  }
 }
 assert.equal(nearest(),i,JSON.stringify([game.area,i,game.x,game.z,nearest(),path]))
 if(local){assert(sideNear());assert.equal(nearbyActions()[0].id,'l-stop');return click('interact')}
 act('interact')
 if(action)click(action)
}
function click(name){assert(ui.innerHTML.includes('data-act="'+name+'"'),mode+' lacks '+name);act(name);assert(valid(game),JSON.stringify(game))}
function journey(i){hit(5,'q-go'+i)}
function checkpoint(v){console.log(v,game.area,mission()[0],game.coins);assert.equal(mission()[0],v)}
function scout(){
 for(let area=0;area<24;area++){
  if(area!==game.area)travel(area)
  const x=game.x,z=game.z
  for(let i=0;i<6;i++){
   game.x=x;game.z=z
   hit(i);show('play')
  }
 }
}
checkpoint(1);hit(0,'q-case');hit(1,'q-clock');hit(2,'q-trust1');checkpoint(2)
hit(2,'q-bed');click('q-room');hit(4,'q-lia');hit(3,'q-right')
journey(0);hit(0,'q-met');hit(1,'q-stall');hit(0,'accept');checkpoint(3)
hit(5,'sail');click('skip');hit(0,'harvest');hit(0);hit(0);checkpoint(4)
hit(5,'sail');click('skip');hit(1,'play');checkpoint(4)
const after=game.coins
hit(0,'q-report');click('q-private');click('play');checkpoint(5)
hit(0);assert.equal(mode,'followup');assert(!ui.innerHTML.includes('data-act="accept"'))
act('accept');assert.equal(game.request,false);assert.equal(game.coins,after);assert.equal(game.jobs,1);click('track')
assert.equal(destination(),2);assert.equal(game.roam,false)
hit(2,'model');for(let j=0;j<3;j++)click('q-model'+j);click('play');checkpoint(6)
hit(4,'q-blue');checkpoint(7);journey(3);hit(0,'q-ride');hit(1);hit(2);hit(3);hit(0,'q-bike')
checkpoint(8);journey(4);hit(0,'q-hear');hit(1,'q-clip0');click('q-clip1');click('q-clip2');click('q-edit');click('q-public');checkpoint(9);click('play')
console.log('PASS 8 + 2')
const migrated={...game,request:true,cargo:true,harvest:2}
for(const k in northDefaults())delete migrated[k]
assert(valid(migrated));assert(!migrated.request&&!migrated.cargo&&!migrated.harvest);assert.equal(migrated.coins,after)
for(let n=0;n<10;n++){
 if(n<9)journey(5+n);hit(0,'openCase')
 for(let i=1;i<4;i++){
  hit(i)
  if(n===0&&i===1){click('dive');advance(.02);assert(swimming());assert(submerged);act('interact')}
  click('collect');assert(valid(structuredClone(game)))
 }
 hit(0)
 const correct=[1,0,2,1,0,2,1,0,2,0][n]
 click('solve'+((correct+1)%3));assert.equal(game.reports,n)
 click('solve'+correct);click('play');checkpoint(10+n)
}
assert.equal(game.coins,after);assert.equal(game.notes,4294967295)
const v7save=structuredClone(game)
for(const k of ['chimoio','record','dusk'])delete v7save[k]
assert(valid(v7save)&&v7save.record===0&&v7save.reports===10)
journey(14);hit(0,'m-start');hit(1,'m-save');hit(2,'m-save')
hit(3,'m-bird');assert.equal(game.chimoio,7);click('m-bowl');click('m-save')
hit(0,'m-day1');assert(!game.record)
const ready=structuredClone(game)
click('m-day3');click('m-line');assert.equal(game.record,1);assert.equal(mission()[0],20)
game=ready;show('play');hit(0,'m-day3');click('m-voice');assert.equal(game.record,2);assert(valid(game));assert(!valid({...game,record:0}));assert(!valid({...game,chimoio:7}))
checkpoint(20);click('play');assert.equal(game.coins,after)
console.log('PASS Chimoio M19 + both records + v0.7 migration')
const v8save=structuredClone(game)
for(const k of ['dondo','invite','jersey','best'])delete v8save[k]
assert(valid(v8save)&&v8save.dondo===0&&v8save.reports===11)
game=v8save;journey(15)
hit(0,'d-save');hit(1,'d-save');hit(2,'d-save');hit(3,'d-listen');click('d-save')
hit(0,'d-sales');checkpoint(20)
const railReady=structuredClone(game)
click('d-radio');click('d-invite');checkpoint(21);assert.equal(game.invite,1);assert.equal(game.coins,after)
assert(!valid({...game,dondo:7}));assert(!valid({...game,invite:0}));click('book');assert(ui.innerHTML.includes(dondoSummary()))
const saved20=structuredClone(game)
for(const key of ['beira','disc','supply','session'])delete saved20[key]
assert(valid(saved20)&&saved20.beira===0)
assert(!valid({...saved20,beira:7}))
for(const route23 of [3,4]){
 game=structuredClone(saved20);game.invite=route23===3?1:2;show('play');journey(16)
 hit(1);act('br-bed');assert.equal(game.beira,0);click('play')
 hit(0,'br-start');hit(1,'br-disc0');assert.equal(game.disc,0)
 click('br-disc2');assert(valid(JSON.parse(JSON.stringify(game))));click('br-disc0');click('br-disc1')
 click('br-full');assert.equal(game.beira,1);click('br-bed');hit(2,'br-hear');click('br-a');assert.equal(game.beira,3);click('br-b')
 hit(route23,'br-power');assert.equal(game.supply,5-route23)
 hit(0,'br-cut');click(route23===3?'br-commentary':'br-interview');checkpoint(22)
 assert(!valid({...game,supply:0}));assert(!valid({...game,session:0}));assert.equal(game.coins,after)
 click('book');assert(ui.innerHTML.includes(beiraSummary()));click('play')
 const old21=structuredClone(game)
 for(const k in windowDefaults())delete old21[k]
 assert(valid(old21)&&!old21.proof&&!old21.correction)
 game=old21;show('play');assert.equal(mission()[0],22)
 hit(2);assert(!ui.innerHTML.includes('bay-date'));act('bay-public');assert(!game.correction);click('play')
 for(const idx of route23===3?[0,3,1]:[1,0,3]){
  hit(idx,'bay-save');assert(valid(structuredClone(game)))
 }
 assert.equal(game.proof,7);assert(!valid({...game,proof:9}))
 hit(2,'bay-date');assert.equal(game.proof,15)
 click(route23===3?'bay-private':'bay-public');checkpoint(23)
 assert.equal(game.correction,route23===3?2:1);assert(!valid({...game,proof:7}));assert(!valid({...game,correction:0}))
 click('book');assert(ui.innerHTML.includes(saraSummary()));click('play')

 const prev24=structuredClone(game)
 for(const k in lagoonDefaults())delete prev24[k]
 assert(valid(prev24)&&!prev24.glass)
 assert(!valid({...prev24,photographer:1}))
 game=prev24;journey(17)
 assert.equal(mission()[1],17);hit(0,'sea-tour')
 assert.equal(mode,'voyage')
 for(let n=0;n<106&&mode==='voyage';n++)lagoonFrame(.08,n*.08)
 assert.equal(mode,'rings');click('sea-choose2');assert.equal(game.glass,1)
 click('sea-choose0');assert.equal(game.glass,3)
 assert(!valid({...game,glass:7}))
 const activeDive=structuredClone(game)
 if(route23===3){
  click('sea-swim');hit(1,'sea-down');advance(.08)
  assert(submerged);act('interact');click('sea-diveCam')
 }else{
  click('play');hit(1,'sea-down');game.air=.05
  advance(.08);assert(game.guideRescue&&!submerged)
  act('interact');click('sea-direct')
 }
 lagoonFrame(.04,2);assert.equal(viewSite,3);click('sea-snap')
 assert(game.glass===7&&valid(game));assert.equal(game.photographer,route23===3?1:2)
 for(let n=0;n<20;n++)advance(.08)
 journey(16);journey(17);hit(0,'sea-label');checkpoint(24);click('book')
 assert(ui.innerHTML.includes(glassSummary()));click('play')
 assert.equal(game.coins,after)
 game=activeDive;show('play');hit(0,'sea-direct');click('sea-snap')
 assert(!submerged&&game.photographer===2);act('interact');click('sea-label');click('play')
 console.log('PASS M23 · boat trip, sound puzzle, dive, guide, breath recovery, photo persisted')
 const beforeJobs=structuredClone(game)
 if(route23===3){
  hit(8,'l-job14');click('l-follow');hit(8,null,true)
  for(const i of [2,1,0]){
   assert.equal(mode,'scope');lagoonFrame(.06,1);click('sea-quiz')
   click('sea-reef'+((i+1)%3));assert.equal(mode,'reefQuiz');click('sea-reef'+i)
  }
  click('book');click('sea-album');click('sea-next');click('play')
  assert.equal(game.coins,after+125)
  hit(9,'l-job15');click('l-follow')
  for(let j=0;j<5;j++){
   hit(9,null,true);assert.equal(game.progress,j+1)
   if(j===2){journey(16);journey(17)}
  }
  hit(9,null,true);click('sea-bottles');assert.equal(game.progress,5)
  click('sea-cans');click('sea-sew');assert.equal(mode,'race')
  for(let n=0;n<130&&mode==='race';n++)lagoonFrame(.08,n*.08)
  assert.equal(mode,'play');assert(lagoon.flag.visible);show('book');click('sea-race');click('sea-land')
  assert.equal(game.coins,after+125);assert(valid(game))
  console.log('PASS S35 + S36, lens, 125 MT once, five items, flag, replay')
 }
 game=beforeJobs;show('play')
 const prior25=structuredClone(game)
 for(const k in pierDefaults())delete prior25[k]
 assert(valid(prior25));game=prior25;journey(18)
 hit(4,'ih-chime');click('play');hit(8,'play')
 hit(0,'ih-ticket')
 hit(3,'ih-copy');hit(1,'ih-copy')
 assert.equal(game.scoreCard,11);journey(17);journey(18);hit(2,'ih-copy')
 assert(!valid({...game,restOrder:4}))
 hit(0,'ih-hear2');click('ih-rest0');assert.equal(game.restOrder,0)
 click('ih-rest2');click('ih-rest0');click('ih-rest1')
 click(route23===3?'ih-choir':'ih-solo');checkpoint(25)
 assert.equal(game.recital,route23===3?1:2)
 estuaryFrame(.05,1);click('ih-finish');click('book');click('ih-replay')
 for(let j=0;j<210;j++)estuaryFrame(.05,j*.05)
 assert.equal(mode,'pierEnd');click('play')
 console.log('PASS M24 · 0.25 save, any order, travel, rests, choice, replay')
 if(route23===3){
  const wallet=game.coins
  hit(0,'l-job16');click('l-follow')
  for(let i of [1,2,3]){hit(i,null,true);click('ih-collect')}
  hit(0,null,true);click('ih-alone');click('ih-credit')
  assert(game.errands&65536);estuaryFrame(.02,1);click('ih-finish');click('play')
  hit(2,'ih-song');click('ih-finish');click('play')
  assert.equal(game.coins,wallet+100)
  hit(9,'l-job17');click('l-follow');hit(9,null,true);click('ih-across');click('ih-side')
  click('ih-capture');click('ih-inspect');click('ih-capture');click('ih-stripes');click('ih-spots')
  click('ih-precise');assert(!(game.errands&131072));click('ih-anon')
  assert(game.errands&131072);assert.equal(game.coins,wallet+100)
  click('ih-tour');click('play');hit(9,'play')
  console.log('PASS S37/S38 · attribution, no duplicate payment, photograph, privacy, album')
 }
 const old26=structuredClone(game)
 for(const k in maxixeDefaults())delete old26[k]
 assert(valid(old26)&&old26.sealed===0)
 game=old26;show('play');hit(5,'mx-sail');assert.equal(mode,'passage');click('mx-land')
 assert.equal(game.area,19);assert.equal(nearest(),4)
 hit(4,'mx-sail');passageFrame(12,13);assert.equal(game.area,18)
 journey(19);assert.equal(mode,'play')
 show('map');for(const pin of [10,11]){act('mark'+pin);assert.equal(chosen,pin)}show('play')
 const bright=route23===3
 game.invite=bright?1:2
 game.dayMinute=bright?719:970
 hit(0,'mx-book');click('play');hit(0,'mx-take')
 hit(1,'mx-open');assert.equal(game.sealed,1);click('mx-send')
 assert(ui.innerHTML.length>0);hit(2,'mx-address');assert.equal(game.sealed,3);click('mx-agree')
 assert(!valid({...game,reply:1}))
 if(bright){
  game.dayMinute=(game.callPeriod+1)*360%1440;checkReply(game);assert(callReady(game))
  journey(18);journey(19);hit(3,'mx-alone')
 }else{
  hit(3,'mx-wait');click('mx-together')
 }
 checkpoint(26);assert.equal(game.reply,bright?1:2);click('book');assert(ui.innerHTML.includes(maxixeSummary()));click('play')
 console.log('PASS M25 · old 0.26, ferry and bus, branching, consent, wait and resume')
 const before40=structuredClone(game)
 if(bright){
  hit(8,'l-job18');click('l-follow');hit(8,null,true);click('mx-reserve')
  click('mx-seat3');click('mx-seated');assert.equal(game.progress,1);click('mx-seat3')
  for(const j of [0,1,2,4,5,6])click('mx-seat'+j)
  click('play');hit(8,null,true);click('mx-seated');click('mx-door');click('mx-shelf')
  assert(game.errands&bandBit);maxixeFrame(.07,1);click('mx-end');click('mx-key2');click('mx-again')
  for(let k=0;k<240;k++)maxixeFrame(.05,k*.05)
  assert.equal(mode,'mxRoom');click('play')
 }
 for(const r of (bright?[1,3]:[2])){
  if(r===3){game=structuredClone(before40);show('play')}
  game.dayMinute=r===2?900:510
  const money40=game.coins
  hit(9,'l-job19');click('l-follow');hit(9,null,true)
  click(r===2?'mx-a':'mx-b');assert.equal(game.progress,0)
  click(['','mx-a','mx-b','mx-cart'][r])
  assert.equal(game.iceRoute,r)
  for(const j of r===2?[11,10]:[10,11]){
   hit(j,null,true);click('mx-receipt');assert(valid(structuredClone(game)))
  }
  hit(9,null,true);click('mx-paid');assert.equal(game.coins,money40+105);assert(game.errands&iceBit)
  click('play');hit(9,'play');assert.equal(game.coins,money40+105)
  game.meals=1;game.food=17;show('pack');click('z-meal');assert.equal(game.food,77);click('play')
 }
 console.log('PASS S39/S40 · chairs, rehearsal, timed routes, cart, one reward, cooler')
 const legacy27=structuredClone(game)
 for(const k in xaiDefaults())delete legacy27[k]
 assert(valid(legacy27)&&legacy27.sortedSlips===0)
 game=legacy27;show('play');journey(20);checkpoint(26)
 hit(0,'xx-take');hit(1,'xx-sort0');assert.equal(game.sortedSlips,0)
 click('xx-sort2');click('play');journey(19);journey(20);hit(1,'xx-sort0')
 click('xx-sort1');click('xx-sort2');assert.equal(game.audit,3)
 hit(2,'xx-pair0');assert.equal(game.paired,0)
 for(const c of [1,0,2,1])click('xx-pair'+c)
 hit(0,bright?'xx-group':'xx-teacher');assert.equal(game.review,bright?1:2);checkpoint(27)
 click('book');assert(ui.innerHTML.includes(xaiSummary()));click('play')
 assert(!valid({...game,paired:3}));assert(!valid({...game,review:0}))
 hit(4,'xx-rain');assert(game.mural);xaiFrame(.1,1)
 console.log('PASS M26 · migration, two reviews, partial save, return, clock, repeated stamp, rain')
 hit(8,'l-job20');click('l-follow');hit(8,null,true)
 for(const c of [0,1,3])click('xx-seed'+c)
 click('xx-plan');assert.equal(game.progress,0);click('xx-undo');click('xx-seed2');click('xx-plan')
 hit(12,null,true);click('xx-plant');hit(8,null,true);click(bright?'xx-model':'xx-field')
 assert.equal(mode,'xxDemo');xaiFrame(.03,1);click('xx-end');assert(game.errands&plotBit);assert.equal(game.harvestShow,bright?2:1);click('xx-grow');assert.equal(game.plotPhase,0)
 hit(12,'xx-grow');assert.equal(game.plotPhase,1);assert(!valid({...game,seeds:'001'}))
 const wallet42=game.coins
 hit(9,'l-job21');click('l-follow');hit(9,null,true);click(bright?'xx-bike':'xx-friends')
 if(bright){assert(riding&&!motor);park()}
 hit(10,null,true)
 if(bright){click('xx-remount');assert(riding&&!motor);click('interact')}
 click('xx-card');hit(11,null,true);click('xx-card');hit(9,null,true);click('xx-finish')
 assert(game.errands&libraryBit);assert.equal(game.coins,wallet42+115);park()
 click('xx-read');click('xx-borrow');const oldStory=ui.innerHTML
 click('play');hit(9,'xx-read');assert.equal(game.coins,wallet42+115)
 game.seconds+=10080;show('xxRead');click('xx-borrow');assert.notEqual(oldStory,ui.innerHTML);click('play')
 console.log('PASS S41/S42 · rotation, both presentations, plot, bike and friends, 115 MT once, weekly books')
 const old28=structuredClone(game)
 for(const k in ckDefaults())delete old28[k]
 assert(valid(old28)&&!old28.dishes)
 game=old28;show('play');journey(21);checkpoint(27)
 hit(0,'ck-album');click('ck-one');assert(!game.cloudPhoto);click('ck-two');click('play')
 hit(0,bright?'ck-check':'ck-rush');hit(1,'ck-trace')
 hit(2,'ck-seat');assert.equal(game.dishes,3);click('ck-plate')
 hit(3,'ck-sum0');assert(!game.teams);click('ck-sum1');click('play')
 journey(20);journey(21);assert.equal(game.teams,1);hit(3,'ck-sum0');click('ck-sum2')
 hit(4,'ck-air');checkpoint(28);assert.equal(game.bulletin,bright?2:1);click('book')
 assert(ui.innerHTML.includes(ckSummary()));click('play')
 assert(!valid({...game,teams:1}));assert(!valid({...game,bulletin:0}))
 console.log('PASS M27 · old 0.28, verification and correction, cloud photo, leave and resume')
 const money43=game.coins
 hit(8,'l-job22');click('l-follow')
 for(const i of [8,9,10,11]){hit(i,null,true);click('ck-listen')}
 hit(8,null,true)
 for(const x of 'AABBCC')click('ck-add'+x)
 click('ck-dry');assert.equal(game.coins,money43);click('ck-clear')
 for(const x of 'ABCCBA')click('ck-add'+x)
 click('ck-dry');assert.equal(game.progress,4);click('ck-undo');click('ck-clear')
 for(const x of (bright?'ABCABC':'ABCBCA'))click('ck-add'+x)
 click('ck-dry');assert.equal(game.coins,money43+140);assert(game.errands&ckWater)
 ckFrame(.05,3);click('ck-stop');click('ck-flow');click('ck-stop');click('play')
 assert.equal(game.coins,money43+140)
 hit(12,'l-job23');click('l-follow');hit(12,null,true);click('ck-cards')
 hit(2,null,true);click('ck-lot3');assert.equal(game.progress,1);click('ck-lot2')
 hit(12,null,true);click(bright?'ck-tri':'ck-gem');click('ck-print');assert(game.errands&ckBrand);click('play')
 assert(!valid({...game,fairs:4}))
 for(let j=1;j<=3;j++){
  hit(13,'ck-drive');assert.equal(mode,'ckDrive')
  keys.add('KeyW');for(let k=0;k<35;k++)ckFrame(.05,k*.05);keys.clear()
  assert(ckScene.truck.position.z<0)
  for(const [x,z] of ckBales){ckScene.truck.position.set(x,0,z);ckScene.velocity.set(0,0,0);ckFrame(.01,1)}
  assert.equal(game.riceLoad,7);click('ck-park');hit(14,'ck-sell')
  assert.equal(game.coins,money43+140+j*65);assert.equal(game.riceLoad,0)
  assert(!ui.innerHTML.includes('data-act="ck-sell"'));click('play')
 }
 hit(13);click('play');vehicleAction();assert.equal(mode,'ckDrive');click('ck-park');hit(14,'play')
 assert(valid(game));console.log('PASS S43/S44 · dry and wet, payment, marks, tractor, three fairs')
 const legacy29=structuredClone(game)
 for(const k in mtDefaults())delete legacy29[k]
 assert(valid(legacy29)&&legacy29.stamp===0);game=legacy29;show('play');journey(22);checkpoint(28)
 const chairCash=game.coins
 const makeChair=()=>{
  hit(8,'l-job24');click('l-follow');hit(8,null,true);click('mt-measure')
  hit(9,null,true);click('mt-size3');click('mt-fit');assert.equal(game.progress,1)
  click('mt-size2');click('mt-fit');hit(8,null,true);click('mt-deliver')
  assert.equal(game.coins,chairCash+130);hit(9,'mt-design');click('mt-high');assert.equal(game.seatStyle,2)
 }
 if(bright)makeChair()
 hit(0,'mt-pass')
 if(!bright){hit(1,'mt-circle');assert.equal(game.stamp,1);click('mt-mark')}
 hit(2,'mt-signed');journey(21);journey(22);assert.equal(game.stamp,7)
 hit(3,'mt-after');assert.equal(game.stamp,7);click('mt-before');hit(4,bright?'mt-team':'mt-joint')
 checkpoint(29);assert.equal(game.credit,bright?1:2);click('book');assert(ui.innerHTML.includes(mtSummary()));click('play')
 if(!bright)makeChair()
 assert(!valid({...game,credit:0}));assert(!valid({...game,stamp:7}));assert(!valid({...game,fitWidth:2}))
 console.log('PASS M28 both paths, S45, 0.29 save, one payment and workshop')
 const courtStart=structuredClone(game)
 for(const v of [1,2,3]){
  game=structuredClone(courtStart);show('play');hit(10,'l-job25');click('l-follow')
  hit(10,null,true);click('mt-hear');hit(11,null,true);click('mt-stairs');assert.equal(game.progress,1)
  click('mt-ramp');hit(12,null,true);click('mt-vote'+v);assert.equal(game.yard,v)
  hit(12,'mt-meet');click('play');hit(12);assert(!ui.innerHTML.includes('data-act="mt-meet"'));click('mt-shirt');assert(game.mtShirt)
  click('book');click('mt-shirt');assert(!game.mtShirt);assert.equal(game.coins,chairCash+130)
 }
 console.log('PASS S46 all yards, shirt, weekly gathering')
 const before31=structuredClone(game)
 for(const k in mpDefaults())delete before31[k]
 assert(valid(before31)&&before31.funder===0);game=before31;show('play')
 journey(23);checkpoint(29)
 const fareBalance=game.coins
 assert.equal(traffic.length,6)
 hit(15,'mp-ride');assert.equal(mode,'mpBus');mpFrame(.2,1);click('mp-skip')
 assert.equal(nearest(),16);assert(valid(game))
 vehicleAction();assert.equal(mode,'mpBus');mpFrame(6,7);assert.equal(nearest(),15)
 hit(0,'mp-record');hit(1,'mp-time0');assert.equal(game.funder,1);click('mp-time1')
 journey(22);journey(23);assert.equal(game.funder,3)
 hit(2,'mp-route0');click('mp-route2');hit(3,bright?'mp-remove':'mp-oppose')
 checkpoint(30);click('play');assert.equal(game.verdict,bright?1:2)
 hit(4,'mp-fare7');assert.equal(game.budget,0);click('mp-fare12');click('play')
 hit(4,'mp-fare25');click('mp-fare36');click('mp-closed');assert.equal(game.budget,7)
 click(bright?'mp-stalls':'mp-hours');checkpoint(31);click('book')
 assert(ui.innerHTML.includes(mpSummary())&&ui.innerHTML.includes(mpBudgetSummary()));click('play')
 assert.equal(game.coins,fareBalance);assert(!valid({...game,funding:0}))
 console.log('PASS M29/M30 · two outcomes, route costs, both bus directions and v0.30 migration')
 const prev31=structuredClone(game)
 for(const k of ['archive','reel','voiceChoice'])delete prev31[k]
 assert(valid(prev31)&&prev31.archive===0)
 if(bright&&process.env.EKUMI_FIXTURE)fs.writeFileSync(process.env.EKUMI_FIXTURE,JSON.stringify(prev31))
 hit(2,'mp-proof2');click('mp-proof1');mpAct('bank');assert.equal(game.reel,0)
 click('mp-proof0');click('mp-all');assert.equal(game.reel,0);click('mp-bank')
 click('mp-next');click('mp-pause');assert.equal(game.reel,2);assert(valid(game))
 journey(22);journey(23);hit(2,'mp-next');click('mp-next')
 click(bright?'mp-anon':'mp-invite');checkpoint(32)
 assert.equal(game.voiceChoice,bright?1:2);assert.equal(game.coins,fareBalance)
 assert(!valid({...game,archive:7}));click('book');assert(ui.innerHTML.includes(archiveSummary()));click('play')
 hit(13,null);game.food=87;game.coins=14;mpAct('eat');assert.equal(game.coins,14)
 game.coins=fareBalance;const beforeMeal=structuredClone(game)
 click('mp-eat');assert.equal(game.food,100);assert.equal(game.coins,fareBalance-15)
 assert.equal(game.spent,beforeMeal.spent+15);assert(valid(JSON.parse(JSON.stringify(game))));game=beforeMeal
 console.log('PASS M31, resume, editorial choice, stall and 0.31 migration')
 hit(8,'l-job26');click('l-follow');hit(8,null,true);click('mp-begin')
 for(const i of [9,10,11]){
  hit(i,null,true);click('mp-ask')
  if(i===10){assert(!ui.innerHTML.includes('mp-portrait'));mpAct('portrait');assert.equal(game.progress,2)}
  click(i===10||!bright?'mp-place':'mp-portrait')
 }
 hit(8,null,true);click('mp-hang');assert.equal(game.coins,fareBalance+150);click('play')
 assert(!valid({...game,frames:'PPP'}));assert.equal(game.frames,bright?'PEP':'EEE')
 hit(12,'l-job27');click('l-follow');hit(12,null,true);click('mp-call')
 hit(13,null,true);click('mp-A');click('mp-B');click('play');journey(22);journey(23)
 hit(13,null,true);click('mp-A');hit(14,null,true);click('mp-serve');click('play')
 hit(14);assert(!ui.innerHTML.includes('mp-dine'));click('play')
 game.seconds+=43200;hit(14,'mp-dine');click('play');assert(!valid({...game,guests:'BB'}))
 assert(game.errands&mpDinner&&game.errands&mpPhotos&&game.coins===fareBalance+150)
 console.log('PASS S47 + S48 · consent, payout once, guest list, monthly event')
 const start32=structuredClone(game)
 for(const k in homeDefaults())delete start32[k]
 if(bright&&process.env.SAVE32)fs.writeFileSync(process.env.SAVE32,JSON.stringify(start32))
 assert(valid(start32)&&start32.leg32===0)
 for(const method of ['express','stages','calls']){
  game=structuredClone(start32);game.rattle=bright;show('play')
  hit(5,'home32-open')
  if(method==='express')click('home32-express')
  else if(method==='calls'){
   click('home32-call');click('home32-call');assert.equal(game.calls32,3)
   returnAction32('call');assert.equal(game.leg32,2)
   click('home32-go');hit(3,'home32-stamp')
  }else{
   click('home32-stamp');click('home32-go');assert.equal(game.area,16)
   hit(4,'home32-wrong');assert.equal(game.leg32,1)
   if(!bright){returnAction32('sound');assert.equal(game.leg32,1)}
   click(bright?'home32-sound':'home32-slip');assert(valid(game))
   game=JSON.parse(JSON.stringify(game));click('home32-go');hit(3,'home32-stamp')
  }
  if(method!=='express')click('home32-go')
  else click('play')
  assert.equal(game.area,2);assert(assemblySeats.visible)
  hit(2,'home32-finish');checkpoint(33);assert(valid(game));assert.equal(game.coins,start32.coins)
  assert(!valid({...game,leg32:2}));assert(!valid({...game,calls32:7}))
  click('book');assert(ui.innerHTML.includes(homeSummary()));click('play')
  const start33=structuredClone(game)
  for(const k in hall33Defaults())delete start33[k]
  if(bright&&process.env.SAVE33)fs.writeFileSync(process.env.SAVE33,JSON.stringify(start33))
  assert(valid(start33)&&start33.order33==='')
  for(const order of ['123','132','213','231','312','321']){
   game=structuredClone(start33);show('play');hit(2,'hall33-seat1')
   hall33Action('seat1');assert.equal(game.order33,'1');click('hall33-undo')
   for(let n of order)click('hall33-seat'+n)
   hall33Action('listen');assert.equal(game.heard33,0)
   for(let i=0;i<3;i++)click('hall33-'+(bright?'call':'file')+i)
   click('hall33-listen');hall33Action('undo');assert.equal(game.order33,order)
   assert(!valid({...game,order33:'111'}));assert(!valid({...game,voices33:'000'}))
   game=JSON.parse(JSON.stringify(game));click('play');hit(2,'hall33-listen');click('hall33-listen')
   assert.equal(mission()[0],34);assert(ui.innerHTML.includes(hall33Name(order[0])))
   click('play');click('book');assert(ui.innerHTML.includes(hall33Summary()));click('play')
  }
  const start34=structuredClone(game)
  for(const k in radio34Defaults())delete start34[k]
  if(bright&&process.env.SAVE34)fs.writeFileSync(process.env.SAVE34,JSON.stringify(start34))
  assert(valid(start34)&&start34.phase34===0)
  for(const source of ['live','archive']){
   game=structuredClone(start34);game.dayMinute=source==='live'?390:1290;show('play')
   if(source==='live')hit(2,'radio34-sync31')
   else{click('book');click('radio34-open')}
   assert.equal(game.phase34,0);click('radio34-sync17');click('radio34-replay')
   click('radio34-call28');assert.equal(game.phase34,1);click('radio34-call21')
   assert(!valid({...game,source34:2}));click('radio34-'+source)
   assert.equal(game.source34,source==='live'?1:2)
   game=JSON.parse(JSON.stringify(game));click('play');click('book');click('radio34-open')
   click('radio34-Ernesto');assert.equal(game.phase34,3);click('radio34-Rosa')
   assert.equal(mission()[0],35);assert(!valid({...game,phase34:3}));assert(!valid({...game,source34:0}))
   click('play');click('book');assert(ui.innerHTML.includes(radio34Summary()));click('radio34-open');click('play')
  }
  console.log('PASS M34 · old saves, day, night, archive, live, retries and journal')
  const start35=structuredClone(game)
  for(const k in pier35Defaults())delete start35[k]
  if(bright&&process.env.SAVE35)fs.writeFileSync(process.env.SAVE35,JSON.stringify(start35))
  assert(valid(start35)&&start35.log35===0)
  click('book');click('pier35-open');click('pier35-go');assert.equal(game.area,0)
  hit(0,'pier35-start');hit(2,'pier35-sheet21');assert.equal(game.log35,1)
  click('pier35-sheet24');assert.equal(game.log35,2);pier35Action('return');assert.equal(game.log35,2)
  click('play');hit(0,'pier35-return');const ready35=structuredClone(game)
  for(const choice of ['read','record'])for(const reply of ['defend','question','listen']){
   game=structuredClone(ready35);show('pier35');click('pier35-'+choice)
   assert(!valid({...game,log35:1}));assert(!valid({...game,stance35:1}))
   game=JSON.parse(JSON.stringify(game));click('play');hit(0,'pier35-'+reply)
   assert.equal(mission()[0],36);assert.equal(game.stance35,['','defend','question','listen'].indexOf(reply))
   assert(!valid({...game,telling35:0}));click('play');click('book')
   assert(ui.innerHTML.includes(pier35Summary()));click('pier35-open');click('play')
  }
  console.log('PASS M35 · pier, log, wrong time, return, six outcomes and journal')
  const start36=structuredClone(game)
  for(const k in mail36Defaults())delete start36[k]
  if(bright&&process.env.SAVE36)fs.writeFileSync(process.env.SAVE36,JSON.stringify(start36))
  assert(valid(start36)&&start36.sorted36===0)
  game=start36;click('book');click('mail36-open');click('mail36-go');assert.equal(game.area,1)
  hit(0,'mail36-waiting');assert.equal(game.sorted36,0)
  for(const answer of ['answered','waiting','waiting','answered'])click('mail36-'+answer)
  const ready36=structuredClone(game)
  for(const family of ['pier','lagoon'])for(const page of ['copy','original'])for(const aid of ['trip','bench','notice']){
   game=structuredClone(ready36);show('mail36');click('mail36-'+family);click('mail36-'+page)
   assert(!valid({...game,sorted36:1}));assert(!valid({...game,aid36:1}))
   game=JSON.parse(JSON.stringify(game));click('play');hit(0,'mail36-'+aid)
   assert.equal(mission()[0],37);assert.equal(game.aid36,['','trip','bench','notice'].indexOf(aid))
   assert(!valid({...game,page36:0}));assert(orchardGifts[game.aid36-1].visible)
   click('play');click('book');assert(ui.innerHTML.includes(mail36Summary()))
   click('mail36-open');click('mail36-review');click('mail36-open');click('play')
   travel(0);assert(!orchardGifts.some(o=>o.visible));travel(1);assert(orchardGifts[game.aid36-1].visible)
  }
  console.log('PASS M36 · 12 combinations, letter, journal, return and 3D result')
  for(const k in last40Defaults())delete game[k]
  assert(valid(game));show('play')
  if(process.env.SAVE37)fs.writeFileSync(process.env.SAVE37,JSON.stringify(game))
  hit(5,'rota-leg2');assert.equal(game.route37,'')
  click('rota-leg0');click('rota-assist');click('rota-leg2')
  assert(!valid({...game,route37:'cf'}));click('rota-go');assert.equal(game.area,0)
  hit(1,'rota-loan');click('play')
  hit(0,'rota-seat2');assert.equal(game.queue37,'')
  click('rota-seat1');click('rota-seat3')
  assert(!valid({...game,queue37:'132'}))
  if(game.errands){
   const prior=structuredClone(game);click('rota-call');assert.equal(game.shift37,2)
   game=prior;show('route37')
  }
  click('rota-extra');click('rota-assist');assert.equal(game.queue37,'132')
  click('rota-go');assert.equal(game.area,2)
  hit(5,'rota-sell');assert.equal(game.reports,28)
  click('rota-reserve');assert.equal(mission()[0],38);assert(!valid({...game,free37:false}))
  click('rota-open38');click('rota-go');hit(1,'rota-clock')
  assert(!valid({...game,reading38:true}))
  click('play');hit(2,'rota-q2');assert.equal(mode,'reply38')
  click('rota-back');click('rota-q0');click('rota-back')
  game=JSON.parse(JSON.stringify(game));assert(valid(game))
  if(process.env.SAVE38)fs.writeFileSync(process.env.SAVE38,JSON.stringify(game))
  show('play');hit(2,'rota-q1');click('rota-back')
  click('rota-read');click('rota-finish')
  const beforeAnswer=structuredClone(game)
  for(const a of ['present','sorry','family']){
   game=structuredClone(beforeAnswer);show('studio38');click('rota-'+a)
   assert.equal(mission()[0],39);assert(!valid({...game,heard38:3}))
   click('play');click('book');assert(ui.innerHTML.includes(result37())&&ui.innerHTML.includes(result38()))
   click('rota-open38');click('rota-read');click('rota-finish')
   if(process.env.SAVE39)fs.writeFileSync(process.env.SAVE39,JSON.stringify(game))
  }
  console.log('PASS M37 + M38 · walking route, free return, migration, interview, all outcomes')
function testFinale(){
 const original=structuredClone(game),press=a=>click('end-'+a)
 assert(valid(original))
 show('play');hit(2);press('broadcast');assert.equal(game.stage39,0)
 for(const id of ['ledger','clear','prove'])press(id)
 for(let n=0;n<3;n++){press('try'+n);for(let i=0;i<3;i++)press('tick')}
 const heard=structuredClone(game)
 assert.equal(heard.seen39,7)
 for(let v=1;v<=3;v++){
  game=structuredClone(heard);show('end41');press('pick'+(v-1))
  for(let i=0;i<3;i++)press('term'+i)
  press('save');game=JSON.parse(JSON.stringify(game));assert(valid(game))
  hit(2);press('check');press('ratify');assert.equal(game.vote39,v)
  assert(!valid({...game,terms39:3}));assert.equal(mission()[0],40)
  const voted=structuredClone(game)
  for(const trip of ['direct','stages']){
   game=structuredClone(voted);relight();show('play');hit(5,'end-'+trip)
   if(trip==='stages'){hit(5,'end-next');hit(5,'end-next')}
   assert.equal(game.area,13)
   hit(0);assert(film41())
   if(process.env.ARRIVE41)fs.writeFileSync(process.env.ARRIVE41,JSON.stringify(game))
   press('stamp');assert.equal(game.dayMinute,317);press('return')
   assert.equal(game.dayMinute,318);assert.equal(game.coins,voted.coins)
   assert(!valid({...game,arrival40:false}))
   const arrived=structuredClone(game)
   for(const photo of ['together','behind','private']){
    game=structuredClone(arrived);show('end41');press(photo);assert.equal(mission()[0],41)
    assert.equal(film41(),photo!=='private');assert(!valid({...game,vote39:0}))
    press('credits');press('open')
   }
  }
  press('home');press('home2');assert.equal(game.area,2)
  for(let j=0;j<2;j++){
   const money=game.coins
   click('book');press('open');press('service');press('work')
   if(v===3){assert.equal(game.area,8);hit(5,'end-deliver');assert.equal(game.coins,money)}
   assert.equal(game.area,[0,4,13,23][v]);hit(5,'end-deliver')
   act('end-deliver');assert.equal(game.loads41,j+1);assert.equal(game.coins-money,[0,65,75,j?70:75][v])
   click('play')
  }
  assert(valid(game));assert.equal(game.order41,0)
  if(process.env.SAVE40)fs.writeFileSync(process.env.SAVE40,JSON.stringify(game))
 }
 game=original;relight();show('play')
 console.log('PASS M39 + M40 · 3 votes, 2 itineraries, 3 memories, postgame, fees and invalid states')
}
testFinale()


  game=start33;show('play');journey(23)
 }
 console.log('PASS M33 · 6 orders, archive/call, consent, migration, resume')
 console.log('PASS M32 · express, staged, ticket, shaker, two calls, three seats and migration')








 journey(15)
}
console.log('PASS M21 + M22, both supplies, both corrections, legacy save')

game=railReady;show('play');hit(0,'d-radio');click('d-wait');assert.equal(game.invite,2);checkpoint(21)
click('play');hit(4,'d-start')
for(let j=0;j<5;j++){
 kick(pitch.keeper.root.position.x>=8?-1:1);kick(0)
 for(let n=0;n<23&&shootout;n++)pitchFrame(.05)
}
assert.equal(mode,'finalGoal');assert.equal(game.best,5);click('d-start');click('play');assert(!shootout&&valid(game))
console.log('PASS M20, two choices, v0.8 migration, penalty shootout')
console.log('PASS Act II, evidence, 10 decisions, 24 regions');scout()

const previous=structuredClone(game)
game=fresh()
const original={...game,x:0,z:22.8,coins:50,jobs:1,parts:6,bought:true,entered:true,blue:true}
for (let k in storyState())delete original[k]
assert(valid(original));assert.equal(original.area,0)
const old={...original,request:true,harvest:1};delete old.area;for(let k of Object.keys(northDefaults()))delete old[k];assert(valid(old)&&old.legacy&&!old.request&&old.jobs===1);game=old;show("legacy");click("brief");click("recap");checkpoint(4);click("q-private");click("play");checkpoint(6)
assert(!valid({...original,coins:51}));assert(!valid({...original,trust:2}))
game=original;assert.equal(game.coins,50);journey(2)
hit(0,'q-case');hit(1,'q-clock');hit(2,'q-trust2');checkpoint(4)
act('book');click('q-report');click('q-ledger');click('play');checkpoint(6)
act('book');click('oldBlue');click('q-blue');checkpoint(7)
assert.equal(game.coins,50);assert.equal(game.jobs,1);assert(game.entered)
game=fresh();show('play');journey(3)
for(let i=0;i<3;i++)hit(4)
journey(1)
for(let i=0;i<3;i++)hit(3,'q-gather')
hit(5,'sail');click('skip');hit(2,'supply');click('q-craft');assert(game.bought&&game.crafted);assert.equal(game.coins,500)
assert.equal(mission()[0],1)
console.log('PASS: navigation, migration and no-purchase crafting')
game=fresh();park();show('play');let total=500
for(let i=0;i<12;i++){
 if(game.area!==sideArea(i))travel(sideArea(i))
 if(i===5){click('quick');click('l-garage');click('l-ride1');assert(riding)}
 click('book');click('l-jobs');click('l-job'+i)
 for(let n=0;n<3;n++){
  click('l-follow');assert.equal(destination(),circuits[i][n])
  if(!n){click('book');click('track');assert(!game.tracking);click('book');click('l-jobs');click('l-follow')}
  hit(circuits[i][n],null,true);assert.equal(game.progress,n+1)
 }
 const solution=[0,1,0,1,1,0,1,0,1,0,1,0][i]
 click('l-opt'+(1-solution));assert.equal(game.coins,total);click('l-opt'+solution)
 total+=fees[i];assert.equal(game.coins,total);assert.equal(mission()[0],1)
}
assert.equal(game.errands,4095);assert.equal(respect(),36);click('book');click('m-sketch');click('m-sunset');assert(game.dusk);assert(valid(game))
click('book');click('d-shirt');assert(game.jersey);click('book');click('d-shirt');assert(!game.jersey)
console.log('PASS 12 extra jobs / 36 stops / main quest preserved')
game=fresh();show('play');travel(4)
click('l-phone');click('l-buy');click('l-bank');click('l-loan');act('l-loan')
assert.equal(game.coins,680);click('l-pay');assert.equal(game.debt,250)
click('l-full');assert.equal(game.coins,380)
click('l-loan');show('play');click('quick');click('l-garage');click('l-ride2');assert.equal(motor,2);assert.equal(game.coins,460)
keys.add('KeyW');for(let i=0;i<15;i++)advance(.05);keys.clear();assert(game.z<-69.2)
click('vehicle');click('quick');click('l-garage');click('l-ride3');assert.equal(game.garage,1);assert.equal(game.coins,460)
game.catchCount++;game.coins+=60;click('l-ride3');assert.equal(motor,3);assert.equal(game.coins,40)
click('vehicle');click('quick');click('l-garage');click('l-ride3');assert.equal(game.coins,40);assert(valid(game))
assert(!valid({...game,coins:41}));assert(!valid({...game,debt:301}))
console.log('PASS vehicle and bank ledger')
park();game=fresh();show('play')
for(const i of postOrder){
 if(i!==game.area)travel(i)
 const [x,z]=mailSpots[i];assert(free(x,z),'paper blocked '+i)
 game.x=x;game.z=z;advance(.01);click('quick');click('near-l-pick')
 assert(found(i)&&ui.innerHTML.includes(papers()[i][2]))
 click('l-letters');en=true;show('letters');click('l-read'+i)
 assert(ui.innerHTML.includes(papers()[i][2]));en=false;show('play')
}
assert.equal(game.letters,16777215);assert(valid(game));assert(!valid({...game,letters:16777216}))
for(const [i,x,z] of [[0,4,22],[2,66,15],[5,1,73],[6,1,73],[17,0,70]]){
 travel(i);game.x=x;game.z=z;assert(free(x,z)&&swimming());advance(.05)
 click('l-depth');advance(.05);assert(submerged&&shoal.visible&&valid(game));click('l-depth');assert(!submerged)
}
console.log('PASS 24 papers PT/EN and 5 dive spots')
park();surfaceNow();game=fresh();show('play')
for(let [i,[a,x,z]] of toolsAt.entries()){
 if(game.area!==a)travel(a)
 game.x=x;game.z=z;assert(free(x,z),'kit '+i);advance(.01);click('quick');click('near-l-use');assert(game.kit&(1<<i))
}
for(let [i,[t,a,x,z]] of resources.entries()){
 if(game.area!==a)travel(a)
 game.x=x;game.z=z;assert(free(x,z),'resource '+i);advance(.01)
 game.wood=game.clay=game.fibre=0;click('quick');click('near-l-use');assert(game.harvested&(1<<i))
}
travel(0);game.x=-1.45;game.z=16.5;game.first=true;advance(.04);assert(sleeves.visible)
assert(neighbours());click('l-conduct');click('m-chat');assert.equal(mode,'streetChat');show('play');click('l-conduct');click('l-shove');assert.equal(trustScore(),38)
game.wood=2;click('l-conduct');click('l-give');assert.equal(trustScore(),43)
assert(valid(game));assert(!valid({...game,kit:16}))
console.log('PASS tools, 10 resources, hands, trust')
const pre16=structuredClone(game)
for(const k in dailyDefaults())delete pre16[k]
assert(valid(pre16));assert.equal(pre16.air,100);assert.equal(pre16.wear[2],100)
assert(!valid({...game,hp:101}));assert(!valid({...game,stock:[-1]}))
for(let a=0;a<24;a++){
 if(game.area!==a)travel(a)
 fleetArea=-1;advance(.01)
 assert(roadside.slice(1).every(o=>o.visible),'fleet '+a)
 assert(valid(game),'area '+a)
}
console.log('PASS 0.9 migration, 24 fleets, malformed vital signs')
game=fresh();travel(3);game.kit=1;game.x=57;game.z=-70;advance(.01);fieldUse()
assert.equal(game.wear[0],95);assert.equal(game.loot.length,1)
workTick(.6);assert.equal(game.wood,4);assert.equal(game.loot.length,0)
game.seconds+=101;workTick(.1);assert.equal(game.harvested,0)
show('equipment');workAct('service');assert.equal(game.wear[0],100)
show('play');wildTick(.01);game.x=bushPig.o.position.x;game.z=bushPig.o.position.z;wildTick(.01);assert(game.hp<100)
assert(valid(game));console.log('PASS drops, regrowth, wear, wildlife')
game=fresh();show('play');park()
for(let i=0;i<24;i++){
 if(i!==game.area)travel(i)
 let base=[game.x,game.z]
 for(const [j,[x,z]] of locations().entries()){
  let path=findRoute(j),last=path.at(-1)
  assert(Math.hypot(x-last[0],z-last[1])<2.26,'unreachable '+[i,j,x,z,last])
  assert(path.every(([a,b])=>free(a,b)),'blocked '+[i,j])
 }
 console.log('street',i,'walkers',ways.length,'doors',entrances.length)
 for(let [x,z,k] of entrances){
  assert(free(x,z),'door '+[i,k,x,z])
  game.x=x;game.z=z
  assert(valid(game),'invalid shop save '+[i,k,x,z])
  const path=findRoute(5)
  assert(Math.hypot(path.at(-1)[0]-locations()[5][0],path.at(-1)[1]-locations()[5][1])<2.8,'isolated '+[i,k])
  assert.equal(streetDoor(),k,'shop trigger '+[i,k])
 }
 ;[game.x,game.z]=base
}
travel(13)
for(let z=98;z>38;z-=.25)assert(clearRide(0,z,0,3),'Tete '+z)
for(const language of [false,true]){
 en=language
 for(let m=1;m<=39;m++)assert(leadIn(m).length>5,'story bridge '+m)
}
for(const bedroom of [1,2]){
 game=fresh();show('play');travel(16)
 assert(!valid({...game,proof:1}))
 hit(8,'l-job12');click('l-follow');hit(8,null,true)
 click('bay-left');assert.equal(game.progress,0);click('bay-right')
 click(bedroom===1?'bay-right':'bay-left');assert.equal(game.bedroom,bedroom)
 click(bedroom===1?'bay-right':'bay-left');assert.equal(game.progress,2)
 const resume=structuredClone(game)
 click('play');click('book');click('l-jobs');click('l-cancel');assert(!game.bedroom&&valid(game))
 game=resume;show('play');hit(8,null,true);click(bedroom===1?'bay-left':'bay-right')
 assert.equal(game.coins,640);assert.equal(game.errands,4096);assert(!valid({...game,bedroom:0}))
 act('bay-left');assert.equal(game.coins,640);click('play')
 hit(9,'l-job13');click('l-follow');hit(9,null,true)
 click('bay-cue0');assert.equal(game.progress,0)
 click('bay-demo');click('bay-cue1');click('bay-cue0');click('bay-cue2')
 assert.equal(game.errands,12288);assert.equal(mode,'concert')
 const oldTime=game.dayMinute
 for(let n=0;n<150&&mode==='concert';n++)choirFrame(.08)
 assert.equal(mode,'encore');assert.equal(game.dayMinute,oldTime);click('bay-replay');click('play')
 assert.equal(game.coins,640);assert.equal(game.reports,0);assert(valid(game))
 click('book');click('bay-replay');click('play')
 travel(1);startTools();homePlan={...houseDefaults(),layout:2};brush=10;quarterTurn=0
 const pieces=stampPieces([-58,0,16]);assert(!editError(pieces))
 commitEdit([],pieces);assert(valid(game))
 const door=-58+(bedroom===1?-1:1)
 assert(!occupied(door,16));assert.equal(deckLevel(door,16),1)
 assert(deckLevel(door,17.3)<deckLevel(door,16.7))
 assert(!occupied(door,17));game.x=door;game.z=16;advance(.04);assert.equal(hero.root.position.y,1)
 const bed=game.blocks.find(b=>b[3]===17)
 assert.equal(bed[1],1);assert.equal(bed[0]>-58,bedroom===1)
 game.x=bed[0];game.z=bed[2]+1;assert(roomItems().some(r=>r.id==='room-17'))
 game.x=-58;game.z=22;replayEdit(false);assert(!game.blocks.length);replayEdit(true);assert(valid(game))
 homePlan=houseDefaults();brush=0;game=fresh();rebuildBlocks()
}
console.log('PASS S33, both raised homes, 140 MT once, ramp, furniture, undo + S34 cues, concert, encore')

game=fresh();travel(22);show('play')
traffic.forEach(t=>t.model.visible=false)
const resetRun=()=>{park();cancelMotion();game.x=0;game.z=95;game.yaw=0}
resetRun();footStep(.016,1,0,false)
assert(95-game.z>0&&95-game.z<.016*3.95)
function pace(f,r,hz,fast=false){
 resetRun()
 for(let i=0;i<hz/2;i++)footStep(1/hz,f,r,fast)
 return Math.hypot(game.x,95-game.z)
}
assert(Math.abs(pace(1,0,60)-pace(1,1,60))<.001)
assert(pace(1,0,60,true)>pace(1,0,60)*1.6)
assert(Math.abs(pace(1,0,30)-pace(1,0,120))<1e-9)
assert.equal(vehicleStick(1,.1)[1],0)
assert.equal(Math.abs(vehicleStick(-.1,.97)[0]),0)
assert.equal(vehicleStick(-1,1)[0],-1)
resetRun();requestJump();assert(lift>0)
for(let i=0;i<10;i++)advance(.08)
assert(jump>0&&lift<0);requestJump();advance(.08);assert(lift>0&&jumpBuffer===0)
requestJump();cancelMotion();assert(!jumpBuffer);jump=lift=0
console.log('PASS buffered jump, analogue steering and frame-independent walking')
for(const id of [1,2,3]){
 const trial=hz=>{
  resetRun();riding=true;motor=id===1?0:id
  drive(.05,0,1);assert.equal(game.yaw,0);assert.equal(game.x,0)
  turnInput=0
  for(let i=0;i<hz;i++)drive(1/hz,1,0)
  const prev=game.z
  assert(throttle>7&&prev>88)
  keys.add('Space');for(let i=0;i<hz;i++)drive(1/hz,1,0)
  keys.clear();assert.equal(throttle,0);assert(prev>game.z&&prev-game.z<2.1)
  const distance=95-game.z
  for(let i=0;i<hz/2;i++)drive(1/hz,-1,0)
  assert(throttle<0&&game.z>95-distance)
  drive(.08,1,0);assert(throttle<=0)
  cancelMotion();assert.equal(throttle,0)
  for(let i=0;i<hz/2;i++)drive(1/hz,1,.6)
  assert(game.x>.02&&game.yaw>.05)
  return [distance,game.yaw]
 }
 const slow=trial(30),fast=trial(120)
 assert(Math.abs(slow[0]-fast[0])<.065&&Math.abs(slow[1]-fast[1])<.035)
 resetRun();riding=true;motor=id===1?0:id;throttle=[0,8,10,12][id]
 keys.add('Space');for(let i=0;i<60;i++)drive(1/60,0,0);keys.clear()
 assert.equal(throttle,0);assert(95-game.z<2.8)
 console.log('PASS mobility',id,'full brake', (95-game.z).toFixed(2),'30/120 Hz delta',Math.abs(slow[0]-fast[0]).toFixed(4))
 dismount();assert(!riding&&free(game.x,game.z))
}
resetRun();riding=true;motor=3
game.x=-6;game.z=86;for(let i=0;i<30;i++)drive(.08,1,0)
assert(game.z>83.5&&game.z<86&&throttle===0)
resetRun();game.fuel=0;riding=true;motor=2;drive(.08,1,1);assert.equal(throttle,0)
resetRun();console.log('PASS mobility · walking, diagonals, sprint, steering, brakes, exit, wall and fuel')

 console.log('PASS streets, alleys and doors in all 24 areas')
game.area=0;mode='play';building=false;submerged=false;climate38=2;quality=1
weatherFrame38(3,5)
assert(rain38.visible&&wet38.value>.9)
climate38=1;weatherFrame38(9,7);assert(!rain38.visible)
weatherFrame38(45,40);assert(wet38.value===0)
climate38=2;mode='arcade';weatherFrame38(46,1);assert(!rain38.visible)
mode='play';coastFinish(1)
for(let i=0;i<100;i++)paceLight(45)
assert(renderBudget<1&&renderBudget>=.76)
for(let i=0;i<1400;i++)paceLight(16)
assert.equal(renderBudget,1)
assert(auto.children.some(o=>o.geometry===tire38))
assert(fan38.attributes.position.count>0);assert(mango38.every(item=>item.length===10&&item.every(Number.isFinite)))
console.log('PASS weather, adaptive resolution, wheels and fronds')
show('closet')
const purse=game.coins,owned=game.wardrobe,equipped=game.outfit
act('shop-mirror');assert.equal(mode,'fitting')
const sample=mirror39.model
const eyes=sample.head.children.find(m=>m.material===print39).geometry.attributes.uv
sample.express(1,0);const still=Array.from(eyes.array)
sample.express(1,1);assert.notDeepEqual(Array.from(eyes.array),still)
sample.express(1,0);assert.deepEqual(Array.from(eyes.array),still)
for(let i=0;i<6;i++){
 act('shop-mirrornext');act('shop-mirrorspin');act('shop-mirrorzoom');act('shop-mirrorrun')
 const actor=mirror39.model
 for(let k=0;k<15;k++){
  actor.pose(k,.95,1,k%2,k/10,k%8,false,k%3===0?1:0,.75)
  actor.root.updateMatrixWorld(true)
  actor.root.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
 }
}
act('shop-mirrorexit')
assert.equal(mode,'closet');assert.equal(mirror39,null)
assert.equal(game.wardrobe,owned);assert.equal(game.outfit,equipped);assert.equal(game.coins,purse)
console.log('PASS faces, animated wardrobe, original inventory and balance')
process.exit(0)
}
eval(code+'\n;('+scenarios.toString()+')()')

