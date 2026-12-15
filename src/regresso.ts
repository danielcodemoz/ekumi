// M32. The stage counts regional validations. 4 means Bina has received the ticket.
function homeDefaults(){return {leg32:0,calls32:0,bag32:0,express32:false}}
function homeValid(g){
 const {leg32:k,calls32:c,bag32:b,express32:e}=g
 if(!Number.isInteger(k)||k<0||k>4||!Number.isInteger(c)||c<0||c>=7||c>>Math.min(k,3)||![0,1,2,3].includes(b)||typeof e!=='boolean')return false
 if((k>0&&g.reports<23)||(k===4)!==(g.reports===24))return false
 if(e)return k>=3&&b===3&&!c
 return k<2?b===0:c&2?b===3:b===1||b===2&&g.rattle
}
const homeAreas=[23,16,4,2]
const homePoint=[5,4,3,2]
function homeGoal(g){
 const k=g.leg32
 return [32,homeAreas[k],homePoint[k],[
  L('Usa o bilhete antigo no terminal de Maputo.','Use the old ticket at the Maputo terminal.'),
  L('Recupera a mala na mesa de reserva da Beira.','Find the case at the Beira backup desk.'),
  L('Valida o Norte na rádio de Nampula.','Check in at the Nampula radio station.'),
  L('Leva o bilhete à Bina no centro comunitário.','Take the ticket to Bina at the community centre.')
 ][k]]
}
function homeSummary(){
 const g=game
 const how=g.express32?L('Voltei de expresso.','I took the express.'):g.calls32?L('Partilhei o regresso com a Bina.','Bina helped with my return.'):L('Fiz todas as etapas.','I completed every leg.')
 return how+' '+[ '',L('O talão identificou a mala.','The receipt identified the case.'),L('Reconheci o chocalho.','I recognised the shaker.'),L('A Bina recuperou a mala.','Bina recovered the case.')][g.bag32]+' '+L('Três cadeiras esperam pela assembleia.','Three chairs await the assembly.')
}
function homeTicket(){
 const g=game,k=g.leg32
 const names=[L('Sul','South'),L('Centro','Centre'),L('Norte','North'),L('Casa','Home')]
 const path='M34 139 L101 90 L156 23 L330 64'
 const line='<svg viewBox="0 0 370 165" width="100%" role="img" aria-label="Maputo · Beira · Nampula · Entreáguas"><path d="'+path+'" stroke="#77bab0" fill="none" stroke-width="4" stroke-dasharray="5 5"/>'+
 [[34,139,52,144],[101,90,118,95],[156,23,175,28],[330,64,278,102]].map(([x,y,u,v],i)=>'<circle cx="'+x+'" cy="'+y+'" r="11" fill="'+(k>i?'#72d7b0':k===i?'#ffc04c':'#fcf0cc')+'"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="#063b3c" font-size="14">'+(k>i?'✓':i+1)+'</text><text x="'+u+'" y="'+v+'" fill="#fff1cb" font-size="14">'+region(homeAreas[i])+'</text>').join('')+'</svg>'
 return '<div style="background:#083e46;border:1px solid #6da69d;padding:.3em">'+line+'</div><div class="mpTicket">'+names.slice(0,3).map((s,i)=>s+' '+(k>i?(g.calls32&(1<<i)?'☎':'✓'):'○')).join('　 ')+'</div>'
}
const hb=(a,s,main=false)=>btn('home32-'+a,s,main?'gold full':'full')
const homeLink=()=>game.reports===23?hb('open',L('M32 · Bilhete de regresso','M32 · Return ticket'),true):game.reports===24?hb('open',L('M32 · Rever bilhete','M32 · Review ticket')):''
function homePage(next){
 if(next!=='home32'||game.reports<23)return ''
 const g=game,k=g.leg32,here=g.area===homeAreas[k]&&nearest()===homePoint[k]
 let body=homeTicket()
 if(k===4)body+='<p>'+homeSummary()+'</p>'+btn('book',L('Diário','Journal'),'full')
 else{
  if(k&&g.calls32&(1<<(k-1)))body+='<p>☎ '+[
   L('Bina · «Maputo confirmou o bilhete. Leva o talão para a Beira.»','Bina · “Maputo confirmed the ticket. Take the receipt to Beira.”'),
   L('Bina · «A mala foi no outro carro. Já a tenho comigo.»','Bina · “The case went in the other car. I have it now.”'),
   L('Bina · «A rádio confirmou a gravação. Encontra-me no centro comunitário.»','Bina · “The radio confirmed the recording. Meet me at the community centre.”')
  ][k-1]+'</p>'
  if(here&&k===0)body+='<p>'+L('Bina · «O bilhete que encontraste na mala paga o regresso. O teu arquivo já prova a passagem pelas três regiões.»','Bina · “The ticket in the case pays for your return. Your records already prove you visited all three regions.”')+'</p>'+hb('express',L('Expresso · Bina trata da mala','Express · Bina handles the case'),true)+hb('stamp',L('Por etapas · Validar o Sul','By stages · Validate the South'))
  else if(here&&k===1){
   body+='<p>'+L('A mala seguiu noutro carro. O teu talão diz B · 17. Confere a etiqueta antes de a levar.','The case left in another car. Your receipt reads B · 17. Check the tag before collecting it.')+'</p>'
   if(g.rattle)body+=hb('sound',L('S02 · Reconhecer o chocalho','S02 · Recognise the shaker'))
   body+=row(btn('home32-wrong','B · 71'),btn('home32-slip','B · 17'))
  }else if(here&&k===2)body+='<p>'+L('Na rádio ainda tens as duas pistas da M08. A campainha foi gravada aqui. O Norte reconhece a tua passagem.','The radio kept both tracks from M08. The bell was recorded here. Your visit is confirmed.')+'</p>'+hb('stamp',L('Validar o Norte','Validate the North'),true)
  else if(here&&k===3)body+='<p>'+L('Bina · «Uma cadeira para a Rosa. Outra para a família. A terceira é tua.»','Bina · “One chair for Rosa. One for the family. The third is yours.”')+'</p><p>'+(g.voiceChoice===1?L('O resumo fica sem nomes, como a família pediu.','The summary stays anonymous as requested.'):L('A família recebeu o convite para falar.','The family received the invitation to speak.'))+'</p>'+hb('finish',L('Entregar o bilhete à Bina','Give Bina the ticket'),true)
  else body+='<p>'+homeGoal(g)[3]+'</p>'+(g.area!==homeAreas[k]?hb('go',L('Viajar para ','Travel to ')+region(homeAreas[k]),true):hb('way',L('Marcar no mapa','Mark on map'),true))
  if(k<3&&[0,1,2,4].includes(g.calls32))body+=hb('call',L('Delegar à Bina','Ask Bina to handle this leg')+' · '+(g.calls32?1:2))
 }
 return panel('M32 · '+L('O regresso pelo avesso','The journey back'),body+row(closeCard()))
}
function returnAction32(a){
 const g=game,k=g.leg32
 if(a==='open'&&g.reports>=23)return show('home32')
 if(mode!=='home32'||g.reports!==23)return
 const here=g.area===homeAreas[k]&&nearest()===homePoint[k]
 if(a==='way'&&g.area===homeAreas[k]){waypoint=homePoint[k];return show('play')}
 if(a==='go'&&g.area!==homeAreas[k])return travel(homeAreas[k])
 if(a==='call'&&k<3&&[0,1,2,4].includes(g.calls32)){
  g.calls32|=1<<k;if(k===1)g.bag32=3
 }else if(!here)return
 else if(k===0&&a==='express'){
  g.express32=true;g.leg32=3;g.bag32=3
  travel(2);return keep('home32')
 }else if(k===1&&a==='wrong')return note(L('Confere os dois algarismos.','Check both digits.'))
 else if(k===1&&a==='sound'&&g.rattle){sampleTape(2);g.bag32=2}
 else if(k===1&&a==='slip')g.bag32=1
 else if(k===3&&a==='finish')g.reports=24
 else if(a!=='stamp'||(k!==0&&k!==2))return
 g.leg32++;chime(true);return keep('home32')
}
// Built once alongside the original village. The three seats appear on the return.
const assemblySeats=group()
for(let j=0;j<3;j++){
 const x=54.04+j*1.06,z=2.53+(j===1?-.16:0),c=[0x208477,0xba4732,0xe79d32][j]
 for(let a of [-1,1])for(let t of [-1,1])b(x+a*.35,t<0?.62:.26,z+t*.31,.09,t<0?1.24:.52,.09,wood)
 b(x,.55,z,.88,.15,.83,c)
 for(let i=0;i<3;i++)b(x,.81+i*.19,z-.34,.82,.13,.12,c)
 for(let i=-2;i<=2;i++)b(x+i*.145,1.01,z-.265,.085,.09,.035,0xffe4ad,0,.785)
}
flush(assemblySeats);assemblySeats.visible=false
