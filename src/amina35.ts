// The original stays with Amina. Save the consultation and the player's reply.
function pier35Defaults(){return {log35:0,telling35:0,stance35:0}}
function pier35Valid(g){
 const {log35:l,telling35:t,stance35:s}=g
 return [0,1,2,3].includes(l)&&[0,1,2].includes(t)&&[0,1,2,3].includes(s)&&
 (!l||g.reports>=26)&&(!t||l===3)&&(!s||!!t)&&(g.reports>=27)===!!s
}
function pier35Goal(g){
 const k=g.log35
 return [35,0,k===1?2:0,[
  L('Encontra a Amina no cais da Ilha de Moçambique.','Meet Amina on the Island of Mozambique pier.'),
  L('Procura o registo das 05h24 na oficina da Ilha.','Find the 05:24 log at the island workshop.'),
  L('Leva o registo à Amina no cais.','Return the log to Amina on the pier.'),
  g.telling35?L('Responde à Amina em privado.','Answer Amina in private.'):L('Combina com a Amina como recolher o depoimento.','Decide with Amina how to take her statement.')
 ][k]]
}
function pier35Summary(){
 const g=game
 return (g.telling35===1?L('Lemos o depoimento em conjunto.','We read the statement together.'):L('Amina gravou o relato a sós.','Amina recorded her account alone.'))+' '+[
 '',L('Defendi a decisão de proteger a ligação.','I defended protecting the connection.'),L('Critiquei a partida sem resposta.','I challenged leaving without a reply.'),L('Ouvi sem tomar posição.','I listened without taking sides.')][g.stance35]+' '+L('Amina aceitou que as famílias possam recorrer. Safina espera no pomar.','Amina agreed that families should have a right of appeal. Safina is waiting in the orchard.')
}
const p35btn=(a,t,gold=false)=>btn('pier35-'+a,t,gold?'gold full':'full')
function pier35Link(){return game.reports>=26?p35btn('open',game.reports===26?L('M35 · O preço da verdade','M35 · The price of truth'):L('M35 · Rever a conversa','M35 · Review conversation'),game.reports===26):''}
function pier35Here(){return game.area===0&&nearest()===(game.log35===1?2:0)}
function pier35Slip(){
 return '<div style="background:#fff1cc;color:#123f40;padding:12px;border-radius:8px"><b>'+L('ILHA DE MOÇAMBIQUE · REGISTO 17','ISLAND OF MOZAMBIQUE · LOG 17')+'</b><svg viewBox="0 0 320 95" style="display:block;width:100%" aria-hidden="true"><path d="M9 45Q40 5 148 9L299 12Q317 46 299 80L148 83Q40 86 9 45Z" fill="#186d71" stroke="#0a454a" stroke-width="4"/>'+Array.from({length:10},(_,i)=>'<rect x="'+(70+(i%5)*45)+'" y="'+(i<5?20:51)+'" width="26" height="21" rx="4" fill="'+(i===9?'none" stroke="#ffd165" stroke-width="3" stroke-dasharray="4 2':'#ffe0a0')+'"/>').join('')+'<path d="M20 90Q40 82 60 90T100 90T140 90T180 90T220 90T260 90T300 90" stroke="#166775" fill="none"/></svg>'+L('05h21 · Uma desistência<br>05h24 · Saída com um lugar livre<br>Ordem de partida · R.','05:21 · One cancellation<br>05:24 · Departed with one empty seat<br>Departure authorised by R.')+'</div>'
}
function pier35Page(next){
 if(next!=='pier35'||game.reports<26)return ''
 const g=game,k=g.log35
 let b=''
 if(g.stance35){
  b='<p>'+[ '',L('Amina — «Também pensei nos que iam perder a ligação. Mas quem ficou no cais merecia uma resposta.»','Amina — “I thought about the people who would miss their connection too. But the people on the pier deserved an answer.”'),L('Amina — «Tens razão em perguntar por que não voltei. A mão no leme era minha.»','Amina — “You are right to ask why I did not turn back. My hand was on the tiller.”'),L('Amina dobra a folha. «Obrigada por me deixares acabar. Fui eu que afastei o barco do cais.»','Amina folds the page. “Thank you for letting me finish. I was the one who pushed the boat away.”')][g.stance35]+'</p><p>'+L('«Da próxima vez, quero que a família possa contestar a decisão antes da partida. A Safina recebe cartas há doze anos. Vai à Baía do Pomar. Ela aceitou falar.»','“Next time the family must be able to challenge the decision before we leave. Safina has received letters for twelve years. Go to Orchard Bay. She is ready to talk.”')+'</p><p class="mini">'+pier35Summary()+'</p>'
 }else if(!pier35Here()){
  b='<p>'+pier35Goal(g)[3]+'</p>'+(k===2?pier35Slip():'')+p35btn(g.area===0?'mark':'go',g.area===0?L('Marcar no mapa','Mark on map'):L('Viajar para a Ilha','Travel to the island'),true)
 }else if(k===0){
  b='<p>'+ (g.source34===1?L('Amina — «O Ernesto contou-te o que chegou pela rádio. Eu vi o que aconteceu no barco.»','Amina — “Ernesto told you what came over the radio. I saw what happened on the boat.”'):L('Amina — «Já leste o depoimento do Ernesto. Falta a folha que ficou em terra.»','Amina — “You read Ernesto’s account. One page stayed ashore.”'))+'</p><p>'+L('«Na oficina guardam os registos pela hora de saída. Traz o da segunda campainha. Depois falamos aqui, sem a rádio.»','“The workshop keeps records by departure time. Bring the one from the second bell. We will talk here, off air.”')+'</p>'+p35btn('start',L('Ir buscar o registo','Look for the log'),true)
 }else if(k===1){
  b='<p>'+L('Oficina · Qual é a folha da última saída?','Workshop · Which page records the last departure?')+'</p><div class="mpTicket">'+L('Cuamba · 05h17 + 7 minutos','Cuamba · 05:17 + 7 minutes')+'</div>'
  for(const n of [17,21,24])b+=p35btn('sheet'+n,'05:'+n)
 }else if(k===2)b=pier35Slip()+p35btn('return',L('Devolver o original à Amina','Return the original to Amina'),true)
 else if(!g.telling35)b='<p>'+L('Amina segura o registo com as duas mãos. «Há coisas que consigo escrever e que me custa dizer em voz alta.»','Amina holds the log with both hands. “There are things I can write that are hard to say out loud.”')+'</p><p>'+ (g.voiceChoice===1?L('Manténs o anonimato pedido pela família.','The family remains anonymous as requested.'):L('O convite à família mantém-se. Esta conversa fica entre vocês.','The family is still invited. This conversation stays private.'))+'</p>'+p35btn('read',L('Ler com a Amina','Read together'))+p35btn('record',L('Dar-lhe espaço para gravar','Let her record alone'))
 else b='<p class="mini">'+(g.telling35===1?L('No cais · Leitura a duas vozes','Pier · Reading together'):L('Gravação da Amina · Transcrição privada','Amina’s recording · Private transcript'))+'</p><p>'+L('«Eu conduzia o último barco. A Rosa disse que, se voltássemos por uma família, todos perderiam a ligação. Obedeci. Até hoje, quando amarro o barco, vejo aquele banco vazio.»','“I steered the last boat. Rosa said that if we turned back for one family, everyone would miss the connection. I obeyed. To this day, whenever I tie up the boat, I see that empty seat.”')+'</p>'+p35btn('defend',L('«Também tinhas de pensar nos outros.»','“You had to think of the others too.”'))+p35btn('question',L('«Deviam ter voltado.»','“You should have turned back.”'))+p35btn('listen',L('Ficar a ouvir em silêncio','Listen in silence'))
 return panel('M35 · '+L('O preço da verdade','The price of truth'),b+row(closeCard()))
}
function pier35Action(a){
 const g=game,k=g.log35
 if(a==='open'&&g.reports>=26)return show('pier35')
 if(g.reports!==26||mode!=='pier35')return
 if(a==='go'&&g.area!==0)return travel(0)
 if(a==='mark'&&g.area===0){waypoint=pier35Goal(g)[2];return show('play')}
 if(!pier35Here())return
 if(k===0&&a==='start'){g.log35=1;return keep()}
 if(k===1){
  if(a!=='sheet24')return note(L('Procura a partida, sete minutos depois das 05h17.','Look for departure, seven minutes after 05:17.'))
  g.log35=2;return keep('pier35')
 }
 if(k===2&&a==='return')g.log35=3
 else if(k===3&&!g.telling35&&['read','record'].includes(a))g.telling35=a==='read'?1:2
 else if(k===3&&g.telling35&&['defend','question','listen'].includes(a)){
  g.stance35=['','defend','question','listen'].indexOf(a);g.reports=27;chime(true)
 }else return
 keep('pier35')
}
