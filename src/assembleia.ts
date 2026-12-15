// M33. The speaking order is a prefix of a permutation of the three seats.
function hall33Defaults(){return {order33:'',voices33:'000',heard33:0}}
function hall33Valid(g){
 const {order33:o,voices33:v,heard33:h}=g
 return typeof o==='string'&&/^[123]{0,3}$/.test(o)&&new Set(o).size===o.length&&
 typeof v==='string'&&/^[012]{3}$/.test(v)&&!/0[12]/.test(v)&&Number.isInteger(h)&&h>=0&&h<=3&&
 (!h||o.length===3&&!v.includes('0'))&&(g.reports>=24||(!o&&v==='000'))&&
 (g.reports>=25)===(h===3)
}
function hall33Name(i){
 return ['',L('Rosa · fundadores','Rosa · founders'),game.voiceChoice===1?L('Resumo anónimo','Anonymous account'):L('Família da margem','Riverside family'),L('Tu · passageiros','You · passengers')][i]
}
function hall33Line(i){
 return ['',L('Rosa — «Deram-nos uma lista de quem partiu. Nunca pedimos a de quem ficou no cais.»','Rosa — “They gave us a list of those who left. We never asked who stayed on the quay.”'),
 game.voiceChoice===1?L('Bina lê sem nomes — «Quando a vaga chegou à nossa margem, a canoa já tinha saído.»','Bina reads without names — “By the time word reached our bank, the canoe had left.”'):L('Família — «Eu estava lá. Vi o lugar vazio pela janela e o barco levou-o para o outro lado.»','Family — “I was there. I saw the empty seat through the window and watched it cross the river.”'),
 L('Tu — «O talão viajou comigo. Uma desistência também devia poder viajar.»','You — “My ticket travelled with me. A cancellation should be able to travel too.”')][i]
}
function hall33Summary(){
 return L('Abriu a sessão · ','First to speak · ')+hall33Name(game.order33[0])+'. '+[
 '',L('Rosa pediu uma segunda lista para o cais.','Rosa requested a second list for the quay.'),L('A margem pediu que se avise antes de soltar a canoa.','The riverbank asked for notice before the canoe leaves.'),L('Propus que a rádio anuncie as vagas.','I proposed broadcasting vacancies.')][game.order33[0]]+' '+L('A fita tem sete minutos de silêncio.','The tape has seven minutes of silence.')
}
const hall33Button=(a,t,gold=false)=>btn('hall33-'+a,t,gold?'gold full':'full')
function hall33Link(){return game.reports>=24?hall33Button('open',game.reports===24?L('M33 · Preparar a assembleia','M33 · Set up the meeting'):L('M33 · Ler a acta','M33 · Read minutes'),game.reports===24):''}
function hall33Here(){return game.area===2&&nearest()===2}
function hall33Page(next){
 if(next!=='hall33'||game.reports<24)return ''
 const {order33:o,voices33:v,heard33:h}=game,done=h===3
 let body='<div style="display:flex;gap:6px;text-align:center;margin:.5em 0">'+[0,1,2].map(j=>{
  const n=o[j],color=['','#69d3bc','#ff9076','#ffd057'][n]||'#a9bdba'
  return '<div style="flex:1;background:#103e42;border-radius:8px;padding:6px;color:'+color+'"><svg width="42" height="44" viewBox="0 0 48 48" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="4" d="M10 44V6H38V44M6 30H42M10 15H38M10 23H38"/></svg><br><b>'+(j<h?'✓ ':j+1+' ')+(n?hall33Name(n):'—')+'</b></div>'
 }).join('')+'</div>'
 if(!h&&o.length<3){
  body+='<p>'+L('Bina — «Sem palco. Quem sentas primeiro? A ordem das cadeiras é a ordem da palavra. A primeira proposta abre a acta.»','Bina — “No stage. Who sits first? We speak in seating order. The first proposal opens the minutes.”')+'</p>'
  for(let n of '123')if(!o.includes(n))body+=hall33Button('seat'+n,hall33Name(n))
 }else{
  const lines=[L('Maputo · «O pedido entrou depois de fecharem a pauta.»','Maputo · “The request came after the list closed.”'),L('Beira · «Havia uma vaga na segunda via.»','Beira · “The duplicate showed a vacancy.”'),L('Nampula · «A campainha toca duas vezes. Ouçam o intervalo.»','Nampula · “The bell rings twice. Listen to the gap.”')]
  for(let j=0;j<3;j++){
   if(v[j]==='0'){
    body+='<p>'+[L('Sul','South'),L('Centro','Centre'),L('Norte','North')][j]+'</p>'+row(hall33Button('call'+j,L('Telefonar','Call')),hall33Button('file'+j,L('Ler arquivo','Read file')))
    break
   }
   body+='<p class="mini">'+(v[j]==='1'?'☎ ':'▤ ')+lines[j]+'</p>'
  }
  if(!v.includes('0')){
   if(game.rattle)body+='<p>'+L('O músico da S02 propõe um toque de chocalho por vaga.','The S02 musician suggests a shaker beat for each vacancy.')+'</p>'
   if(game.beds===2)body+='<p>'+L('A hospedaria oferece a lista de quem espera até amanhã.','The inn offers a list of people waiting overnight.')+'</p>'
   if(done)body+='<p><b>'+hall33Summary()+'</b></p>'
   for(let j=0;j<h;j++)body+='<p>'+hall33Line(o[j])+'</p>'
   if(done)body+='<p>'+L('Ernesto · Cuamba — «Sete minutos? É o intervalo que o relógio da plataforma ainda marca. Liga-me amanhã.»','Ernesto · Cuamba — “Seven minutes? The platform clock still marks that gap. Call me tomorrow.”')+'</p>'
   else body+=hall33Here()?hall33Button('listen',L('Dar a palavra · ','Give the floor to · ')+hall33Name(o[h]),true):'<p>'+L('Usa E junto da Bina no centro comunitário de Entreáguas.','Use E near Bina at the Entreáguas community centre.')+'</p>'
  }
 }
 if(o&&!h)body+=hall33Button('undo',L('Retirar a última cadeira','Undo last seat'))
 return panel('M33 · '+L('A assembleia sem palco','A meeting without a stage'),body+row(closeCard()))
}
function hall33Action(a){
 const g=game
 if(a==='open'&&g.reports>=24)return show('hall33')
 if(mode!=='hall33'||g.reports!==24)return
 const o=g.order33,v=g.voices33,j=v.indexOf('0')
 if(!g.heard33&&a==='undo'&&o)g.order33=o.slice(0,-1)
 else if(o.length<3&&/^seat[123]$/.test(a)&&!o.includes(a[4]))g.order33+=a[4]
 else if(o.length===3&&j>=0&&(a==='call'+j||a==='file'+j))g.voices33=v.replace('0',a[0]==='c'?'1':'2')
 else if(o.length===3&&j<0&&a==='listen'&&hall33Here()){
  if(++g.heard33===3){g.reports=25;chime(true)}
 }else return
 keep('hall33')
}

