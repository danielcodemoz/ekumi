// M34. Only confirmed evidence is saved. The player can retry each comparison.
function radio34Defaults(){return {phase34:0,source34:0}}
function radio34Valid(g){
 const {phase34:p,source34:s}=g
 return Number.isInteger(p)&&p>=0&&p<=4&&[0,1,2].includes(s)&&
 (g.reports>=25||p===0)&&(p>=3)===!!s&&(p===4)===(g.reports>=26)
}
function radio34Summary(){
 return (game.source34===1?L('Ernesto confirmou pela rádio.','Ernesto confirmed by radio.'):L('Consultei o depoimento autorizado de Ernesto.','I checked Ernesto’s authorised statement.'))+' '+L('Às 05h21 havia uma vaga. Rosa deu a ordem de seguir sem voltar. Amina pediu para falar a sós no cais da Ilha.','There was a vacancy at 05:21. Rosa gave the order to continue without turning back. Amina asked to meet privately on the island pier.')
}
function radio34Goal(g){
 return [34,2,2,[
 L('Usa E no centro comunitário ou abre a rádio em J.','Use E in the community centre or open the radio in J.'),
 L('Localiza a chamada entre os dois toques.','Locate the call between the bells.'),
 L('Pede o depoimento a Ernesto ou consulta o arquivo.','Ask Ernesto for a statement or check the archive.'),
 L('Compara a rubrica da ordem com o livro de turnos.','Compare the initials with the duty log.')
 ][g.phase34]]
}
const r34btn=(a,s,main=false)=>btn('radio34-'+a,s,main?'gold full':'full')
function radio34Link(){return game.reports>=25?r34btn('open',game.reports===25?L('M34 · Rádio de Cuamba','M34 · Cuamba radio'):L('M34 · Rever o livro','M34 · Review the log'),game.reports===25):''}
function radio34Dial(x,t,label){
 const hand=(a,h,w)=>'<path d="M0 0V-'+h+'" stroke="#073e40" stroke-linecap="round" stroke-width="'+w+'" transform="rotate('+a+')"/>'
 return '<g transform="translate('+x+' 56)"><circle r="45" fill="#ffe9be" stroke="#e9ad4e" stroke-width="3"/>'+
 Array.from({length:60},(_,i)=>'<path d="M0 -42V-'+(i%5?40:36)+'" stroke="#17605b" stroke-width="'+(i%5?1:2)+'" transform="rotate('+6*i+')"/>').join('')+
 (t?hand(150+t/2,22,5)+hand(t*6,33,3)+'<circle r="4" fill="#ce4e32"/>':'<text y="10" font-size="30" fill="#073e40">?</text>')+
 '<text y="64" fill="#ffce73" font-size="17">'+(t?'05:'+t:'––:––')+'</text><text y="82" fill="#f5ffec" font-size="13">'+label+'</text></g>'
}
function radio34Page(next){
 if(next!=='radio34'||game.reports<25)return ''
 const p=game.phase34
 let body='<svg viewBox="0 0 320 150" style="width:100%;background:#063639;border-radius:12px" text-anchor="middle" role="img" aria-label="'+L('Rua 05h24 · Plataforma ','Street 05:24 · Platform ')+(p?'05:17':'?')+'">'+radio34Dial(80,24,L('Rua','Street'))+radio34Dial(240,p?17:0,L('Plataforma','Platform'))+'</svg>'
 if(p===0){
  body+='<p>'+L('Bina — «Ao primeiro toque, o relógio da rua marcava 05h24. No teu caderno de Cuamba diz que anda sete minutos adiantado. Que horas eram na plataforma?»','Bina — “At the first bell, the street clock read 05:24. Your notes from Cuamba say it runs seven minutes fast. What time was it on the platform?”')+'</p>'
  for(const n of [10,17,31])body+=r34btn('sync'+n,'05:'+n)
 }else{
  body+='<div style="background:#082f36;padding:10px;border-radius:8px"><div style="display:flex;justify-content:space-between;color:#ffd37b"><b>05:17</b><b>'+(p>=2?'05:21':'?')+'</b><b>05:24</b></div><div style="display:flex;align-items:center;height:30px;justify-content:space-between">'+Array.from({length:43},(_,i)=>'<i style="width:1.6%;height:'+(i===0||i===42?28:p>=2&&Math.abs(i-24)<4?23-Math.abs(i-24)*5:3+i%4)+'px;background:'+(i===0||i===42?'#ffd37b':'#81dbbb')+'"></i>').join('')+'</div></div>'
  if(p<4)body+=r34btn('replay',L('♫ Repetir os toques · 7 s','♫ Replay bells · 7 s'))
  if(p===1){
   body+='<p>'+L('Sete minutos em sete segundos. A folha da rádio diz «vaga comunicada quatro minutos depois do primeiro toque». Escolhe a hora da plataforma.','Seven minutes in seven seconds. The radio sheet says “vacancy reported four minutes after the first bell”. Choose the platform time.')+'</p>'
   for(const n of [13,21,28])body+=r34btn('call'+n,'05:'+n)
  }else if(p===2){
   body+='<p>'+L('05h21 · «Uma desistência. Ainda podem voltar?» A linha ficou aberta até ao segundo toque. Ninguém respondeu.','05:21 · “One cancellation. Can you still turn back?” The line stayed open until the second bell. Nobody replied.')+'</p>'+r34btn('live',L('Chamar Ernesto','Call Ernesto'),true)+r34btn('archive',L('Abrir depoimento autorizado','Open authorised statement'))
  }else if(p===3){
   body+='<p>'+ (game.source34===1?L('Ernesto, em directo — «Eu recebi a vaga. Vê quem assinou a ordem, na linha de baixo.»','Ernesto, live — “I took the message. Check who signed the order on the next line.”'):L('Arquivo de Ernesto — «A primeira linha regista a recepção. A segunda autoriza a partida.»','Ernesto’s archive — “The first line records receipt. The second authorises departure.”'))+'</p><div style="padding:12px;background:#ffecc4;color:#133b39;border-radius:6px">'+L('05h21 · Recebido — E.<br>05h24 · Seguir sem voltar — R.<br><b>Turno · E. Ernesto / R. Rosa / A. Amina</b>','05:21 · Received — E.<br>05:24 · Continue without returning — R.<br><b>Shift · E. Ernesto / R. Rosa / A. Amina</b>')+'</div><p>'+L('Quem autorizou a partida?','Who authorised departure?')+'</p>'
   for(const name of ['Ernesto','Amina','Rosa'])body+=r34btn(name,name)
  }else body+='<p>'+radio34Summary()+'</p><p>'+L('Amina — «Vem sem a rádio. Quero contar-te o que vi do barco.»','Amina — “Come without the radio. I want to tell you what I saw from the boat.”')+'</p>'
 }
 return panel('M34 · '+L('Sete minutos emprestados','Seven borrowed minutes'),body+row(closeCard()))
}
let radio34Last=-Infinity
function radio34Action(a){
 const g=game,p=g.phase34
 if(a==='open'&&g.reports>=25)return show('radio34')
 if(mode!=='radio34'||g.reports!==25)return
 if(a==='replay'&&p>0){
  if(sound&&ctx&&effects&&Date.now()-radio34Last>=7000){
   radio34Last=Date.now()
   for(const t of [0,7]){tone(784,.65,.18,t);tone(1174,.4,.08,t)}
   tone(440,.24,.11,4)
  }
  return note(L('Toques aos 0 e 7 segundos. Sinal aos 4.','Bells at 0 and 7 seconds. Signal at 4.'))
 }
 if(p===0&&a!=='sync17')return note(L('Recua sete minutos a partir das 05h24.','Subtract seven minutes from 05:24.'))
 if(p===1&&a!=='call21')return note(L('Soma quatro minutos às 05h17.','Add four minutes to 05:17.'))
 if(p===2){
  if(a!=='live'&&a!=='archive')return
  g.source34=a==='live'?1:2
 }
 if(p===3){
  if(a!=='Rosa')return note(L('Lê a rubrica da segunda linha.','Read the initials on the second line.'))
  g.reports=26;chime(true)
 }
 g.phase34++
 keep('radio34')
}
