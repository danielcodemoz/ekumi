// M31. Physical evidence can be examined in any order. The last bit seals the report.
function archiveValid(g){
 return Number.isInteger(g.archive)&&g.archive>=0&&(g.archive<=7||g.archive===15)&&(!g.archive||g.reports>=22)&&
 Number.isInteger(g.reel)&&g.reel>=0&&g.reel<=4&&(!g.reel||(g.archive&7)===7)&&
 [0,1,2].includes(g.voiceChoice)&&!!g.voiceChoice===(g.reports>=23)&&!!g.voiceChoice===(g.archive===15)&&(!g.voiceChoice||g.reel===4)
}
function archiveSummary(){
 return L('A Rosa cortou o último pedido da emissão. ','Rosa cut the last request from the broadcast. ')+(game.voiceChoice===1?L('A família autorizou um resumo anónimo.','The family approved an anonymous summary.'):L('Convidei a família a falar pela sua própria voz.','I invited the family to tell their own story.'))
}
function archiveClips(){
 return [
 L('Mural de Tete · Na margem de lá, duas mãos seguram uma trouxa. A tinta cobre uma terceira mão.','Tete mural · Two hands hold a bundle on the far bank. Paint covers a third hand.'),
 L('Fita da Rosa · 05h17. Dois toques de sino. A voz diz «já passaram to…». A fita acaba a meio da palavra.','Rosa’s tape · 05:17. Two bells. A voice says “everyone is acro…” The tape stops mid-word.'),
 L('Lista de viagens · 05h14, duas famílias. 05h17, uma família à espera. A coluna da chegada ficou vazia.','Trip log · 05:14, two families. 05:17, one family waiting. The arrival column is blank.')
 ]
}
function archiveLines(){
 return [
 L('Pus a trouxa no chão para a minha filha se sentar. O banco da canoa já estava cheio.','I put the bundle down so my daughter could sit on it. The canoe was already full.'),
 L('Ouvimos dois toques. Do outro lado, disseram que todos tinham passado. Ainda hoje sei o peso daquela trouxa.','We heard two bells. Across the river they said everyone had crossed. I can still feel the weight of that bundle.'),
 L('A Rosa gritou que o combustível tinha acabado. Pedi que dissesse na rádio que ainda estávamos ali.','Rosa shouted that the fuel had run out. I asked her to say on the radio that we were still there.')
 ]
}
function archiveGoal(g){
 return g.reel===4?L('Decide com a Elisa como contar a história.','Decide how to tell the story with Elisa.'):g.reel?L('Retoma o depoimento da segunda margem.','Resume the account from the other bank.'):L('Procura a Elisa na cabine da estação.','Meet Elisa in the station booth.')
}
function archivePage(){
 const g=game,go=mpButton,box=t=>'<div class="mpTicket">'+t+'</div>'
 let body=''
 if(!g.reel){
  body='<p>'+L('Elisa · «Todos os que chegaram foram contados. E os que ficaram?»','Elisa · “Everyone who arrived was counted. What about those left behind?”')+'</p>'
  const names=[L('Mural','Mural'),L('Fita','Tape'),L('Lista','Log')]
  body+=row(...names.map((n,i)=>btn('mp-proof'+i,(g.archive&(1<<i)?'✓ ':'')+n)))
  archiveClips().forEach((t,i)=>{if(g.archive&(1<<i))body+=box(t)})
  if(g.archive===7)body+='<b>'+L('O que falta na emissão?','What is missing from the broadcast?')+'</b>'+go('all',L('A hora da primeira partida','First departure time'))+go('bank',L('O pedido da segunda margem','The request from the other bank'),true)
 }else if(g.reel<4){
  body=box('<b>'+L('Segunda margem','Other bank')+' · '+g.reel+' / 3</b>«'+archiveLines()[g.reel-1]+'»')
  if(effectsVol>0&&audible47()&&window.speechSynthesis&&window.SpeechSynthesisUtterance)body+=go('listen',L('Ouvir leitura','Listen to narration'))
  body+=go('next',g.reel===3?L('Ouvir a Elisa','Ask Elisa'):L('Continuar','Continue'),true)+go('pause',L('Pausar e guardar','Pause and save'))
 }else if(!g.voiceChoice){
  body=box(L('Elisa · «Foi a Rosa quem cortou o último pedido. Quando o combustível acabou, a rede falhou. A família pediu para escolher as palavras.»','Elisa · “Rosa cut the final request. The network failed when fuel ran out. The family wants to choose the words.”'))
  body+=go('anon',L('Usar o resumo anónimo autorizado','Use the approved anonymous summary'),true)+go('invite',L('Convidar a família a falar','Invite the family to speak'))
 }else{
  body=box(archiveSummary())+box(L('Elisa · «A reunião das antigas barqueiras é em Entreáguas. Guarda esta morada.»','Elisa · “The former boatwomen meet in Entreáguas. Keep this address.”'))
  body+=archiveLines().map(t=>'<p>'+t+'</p>').join('')+btn('book',L('Diário','Journal'),'gold full')
 }
 return panel(L('M31 · Arquivo sonoro','M31 · Sound archive'),body+row(closeCard()))
}
let archiveReading=null
function stopArchive(){
 if(archiveReading){archiveReading=null;window.speechSynthesis.cancel()}
}
function archiveAction(a){
 const g=game
 if(mode!=='mpArchive'||nearest()!==2||g.reports!==22)return
 stopArchive()
 if(!g.reel){
  if(/^proof[012]$/.test(a)){
   const i=Number(a.slice(-1));g.archive|=1<<i;if(i===1)sampleTape(1)
  }else if(g.archive===7&&a==='all')return note(L('A lista regista uma espera sem chegada.','The log records a wait without an arrival.'))
  else if(g.archive===7&&a==='bank')g.reel=1
  else return
 }else if(g.reel<4){
  if(a==='pause')return keep()
  if(a==='listen'&&effectsVol>0&&audible47()&&window.speechSynthesis&&window.SpeechSynthesisUtterance){
   const line=new window.SpeechSynthesisUtterance(archiveLines()[g.reel-1])
   line.lang=en?'en-GB':'pt-PT';line.rate=.93
   const voice=window.speechSynthesis.getVoices().find(v=>v.localService&&v.lang.startsWith(en?'en':'pt'))
   if(!voice)return note(L('A leitura requer uma voz local neste idioma.','Narration requires a local voice in this language.'))
   line.voice=voice;line.volume=effectsVol;archiveReading=line
   line.onend=line.onerror=()=>{if(archiveReading===line)archiveReading=null}
   window.speechSynthesis.speak(line);return
  }
  if(a!=='next')return
  g.reel++
 }else if(a==='anon'||a==='invite'){
  g.voiceChoice=a==='anon'?1:2;g.archive=15;g.reports=23;chime(true)
 }else return
 return keep('mpArchive')
}
function bancaDish(){
 const m=game.dayMinute<0?317:game.dayMinute
 return m<660?L('Pão com badjia','Bread and bean fritters'):m<1020?L('Matapa com xima','Matapa with xima'):L('Milho assado','Roasted maize')
}
function bancaPage(){
 return panel(L('Banca 14 · Mercado Central','Stall 14 · Central Market'),'<div class="mpTicket"><b>'+bancaDish()+' · 15 MT</b>'+L('O prato muda às 11h e às 17h. Recuperas até 30 pontos de saciedade.','The dish changes at 11:00 and 17:00. Restore up to 30 food points.')+'</div>'+mpButton('eat',L('Comer','Eat'),true)+btn('l-jobs',L('Trabalhos locais','Local jobs'),'full')+row(closeCard()))
}
