// M36. Each accepted envelope advances one step. No family is identified publicly.
function mail36Defaults(){return {sorted36:0,family36:0,page36:0,aid36:0}}
function mail36Valid(g){
 const {sorted36:n,family36:f,page36:p,aid36:a}=g
 return [0,1,2,3,4].includes(n)&&[0,1,2].includes(f)&&[0,1,2].includes(p)&&[0,1,2,3].includes(a)&&
 (!n||g.reports>=27)&&(!f||n===4)&&(!p||!!f)&&(!a||!!p)&&(g.reports>=28)===!!a
}
const mail36Family=()=>game.family36===1?L('a família do cais','the pier family'):L('a família da lagoa','the lagoon family')
function mail36Result(){
 return ['',L('A passagem ficou reservada. A bandeira azul assinala o embarque.','A ticket was reserved. The blue flag marks boarding.'),L('Há um banco coberto para quem espera.','A shaded bench now shelters waiting passengers.'),L('O aviso público reconhece a falha sem identificar a família.','A public notice acknowledges the failure without naming the family.')][game.aid36]
}
function mail36Summary(){
 return L('Falei com ','I spoke to ')+mail36Family()+'. '+mail36Result()+' '+L('Na gravação ouvi a campainha rachada da Bina.','I heard Bina’s cracked bell on the recording.')
}
function mail36Goal(g){
 return [36,1,0,g.sorted36<4?L('Separa as cartas com a Safina no pomar.','Sort the letters with Safina in the orchard.'):!g.family36?L('Escolhe a família a quem vais ligar.','Choose a family to call.'):!g.page36?L('Lê a carta manchada ou a cópia.','Read the stained letter or its copy.'):L('Combina uma reparação com a família.','Agree on a remedy with the family.')]
}
const m36btn=(a,t,gold=false)=>btn('mail36-'+a,t,gold?'gold full':'full')
function mail36Link(){return game.reports>=27?m36btn('open',game.reports===27?L('M36 · O pomar das cartas','M36 · The orchard of letters'):L('M36 · Rever a carta','M36 · Review the letter'),game.reports===27):''}
function mail36Here(){return game.area===1&&nearest()===0}
function mail36Page(next){
 if(next==='letter36'&&game.aid36)return panel(L('Primeira folha','First sheet'),mail36Letter()+m36btn('open',L('Voltar','Back')))
 if(next!=='mail36'||game.reports<27)return ''
 const g=game,n=g.sorted36
 const paper=(title,body,tea=false)=>'<div style="background:'+(tea?'radial-gradient(circle at 85% 40%,#bc884f55 15%,#b36c3766 16%,transparent 18%),':'')+'#fff0cf;color:#173f3a;border-radius:7px;border-top:5px dashed #c87b48;padding:15px;margin:10px 0;line-height:1.45"><b>'+title+'</b><br>'+body+'</div>'
 let b=''
 if(g.aid36){
  b='<p>'+mail36Summary()+'</p>'+paper(L('Segunda folha · Hoje','Second sheet · Today'),L('«Ainda guardo o outro lado da fita.» Ao fundo, um toque duplo, o segundo rouco. Safina aponta para Entreáguas. «Essa campainha fica mesmo ao lado da rádio.»','“I still have the other side of the tape.” Two bells sound, the second hoarse. Safina points to Entreáguas. “That bell is right beside the radio.”'))+m36btn('bell',L('♫ Ouvir a campainha','♫ Play the bell'))+m36btn('review',L('Reler a primeira folha','Reread the first sheet'))
 }else if(!mail36Here()){
  b='<p>'+mail36Goal(g)[3]+'</p>'+m36btn(g.area===1?'mark':'go',g.area===1?L('Marcar o pomar','Mark the orchard'):L('Viajar para a Baía do Pomar','Travel to Orchard Bay'),true)
 }else if(n<4){
  const letters=[
   L('«Recebemos a segunda via do bilhete. Obrigado por terem escrito de volta.»','“We received the replacement ticket. Thank you for writing back.”'),
   L('«No cais, disseram que ligariam antes da próxima saída. Passaram três marés. Continuamos à espera.»','“At the pier they promised to call before departure. Three tides later, we are still waiting.”'),
   L('«Da lagoa até ao barco são duas horas a pé. Há lugar amanhã?» A folha da resposta está em branco.','“It takes two hours to walk from the lagoon to the boat. Is there room tomorrow?” The reply sheet is blank.'),
   L('«A escola confirmou a chegada dos cadernos.» Em anexo, o recibo assinado.','“The school confirmed delivery of the notebooks.” A signed receipt is attached.')]
  b='<p>'+L('Safina — «Há doze anos que guardo estas cartas. Quais ficaram sem resposta?»','Safina — “I have kept these letters for twelve years. Which ones went unanswered?”')+'</p>'+paper(L('Envelope ','Envelope ')+(n+1)+' / 4',letters[n])+m36btn('answered',L('Respondido','Answered'))+m36btn('waiting',L('Pendente','Pending'))
 }else if(!g.family36){
  b='<p>'+L('Dois pedidos continuam em aberto. Escolhe a primeira chamada. A Safina guarda o outro pedido para acompanhamento.','Two requests are still open. Pick the first call. Safina will keep the other for follow-up.')+'</p>'+m36btn('pier',L('Ligar à família do cais','Call the pier family'))+m36btn('lagoon',L('Ligar à família da lagoa','Call the lagoon family'))
 }else if(!g.page36){
  b=paper(L('A quem encontrar a mala','To whoever finds the suitcase'),L('«Se chegaste até aqui, não deixes que a nossa …» Uma mancha de chá cobre a dobra.','“If you have come this far, do not let our …” A tea stain covers the fold.'),true)+m36btn('original',L('Desdobrar o original','Unfold the original'))+m36btn('copy',L('Pedir a cópia à Safina','Ask Safina for the copy'))
 }else b=mail36Letter()+m36btn('trip',L('Oferecer uma viagem','Offer a trip'))+m36btn('bench',L('Construir um lugar de espera','Build a sheltered seat'))+m36btn('notice',L('Obter uma declaração pública','Obtain a public statement'))
 return panel('M36 · '+L('O pomar das cartas','The orchard of letters'),b+row(closeCard()))
}
function mail36Letter(){
 return '<p class="mini">'+(game.page36===1?L('Original','Original'):L('Cópia de Safina','Safina’s copy'))+'</p><p>'+L('«Se chegaste até aqui, não deixes que a nossa carta seja apenas mais um papel na mala.»','“If you have come this far, do not let our letter become just another sheet in the suitcase.”')+'</p><p>'+ (game.family36===1?L('Do cais — «O meu filho ainda pergunta por que o barco não voltou.»','From the pier — “My son still asks why the boat never came back.”'):L('Da lagoa — «A minha mãe faz o caminho todo sem saber se vai embarcar.»','From the lagoon — “My mother walks all that way without knowing if she can board.”'))+'</p>'
}
function mail36Action(a){
 const g=game,n=g.sorted36
 if(a==='open'&&g.reports>=27)return show('mail36')
 if(mode!=='mail36')return
 if(g.aid36){
  if(a==='bell'){tone(740,.6,.14);tone(530,.33,.11,.45);tone(547,.25,.08,.47)}
  if(a==='review')return show('letter36')
  return
 }
 if(g.reports!==27)return
 if(a==='go'&&g.area!==1)return travel(1)
 if(a==='mark'&&g.area===1){waypoint=0;return show('play')}
 if(!mail36Here())return
 if(n<4){
  if(a!==((n===0||n===3)?'answered':'waiting'))return note(L('Procura uma confirmação de resposta.','Look for confirmation of a reply.'))
  g.sorted36++
 }else if(!g.family36&&['pier','lagoon'].includes(a))g.family36=a==='pier'?1:2
 else if(g.family36&&!g.page36&&['original','copy'].includes(a))g.page36=a==='original'?1:2
 else if(g.page36&&['trip','bench','notice'].includes(a)){
  g.aid36=['','trip','bench','notice'].indexOf(a);g.reports=28;chime(true)
 }else return
 keep('mail36')
}
// A permanent sign of the agreed remedy beside Safina.
const orchardGifts=[1,2,3].map(k=>{
 const gift=group(),x=-46,z=.3
 if(k===1){
  b(x,1.28,z,.085,2.56,.085,wood)
  b(x+.55,2.12,z,1.1,.62,.06,0x1672af)
  b(x+.55,2.12,z,1.1,.1,.07,0xffe8b6)
 }else if(k===2){
  for(const a of [-1,1]){b(x+a*.84,1.05,z-.3,.11,2.1,.11,wood);b(x+a*.84,.24,z+.2,.1,.48,.1,wood)}
  b(x,.5,z,2,.14,.72,0xc2723c);b(x,.91,z-.3,2,.3,.1,0x0c857a)
  b(x,2.13,z,2.4,.14,1.65,0x19756d,0,0,.12)
 }else{
  for(const a of [-1,1])b(x+a*.55,.87,z,.1,1.74,.1,wood)
  b(x,1.44,z,1.58,1.1,.1,0xa34a30);b(x,1.44,z,1.32,.89,.12,0xffe7ae)
  for(let i=0;i<4;i++)b(x,1.67-i*.15,z,.94-i*.06,.05,.135,0x174943)
 }
 flush(gift);gift.visible=false;return gift
})
