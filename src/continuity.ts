// Keep clues tied to events the player has already witnessed, including free exploration.
function leadIn(m,g=game){
 switch(m){
 case 1:return g.clock?L('Duas datas, a mesma hora. Quem no cais se lembra do que aconteceu há doze anos?','Two dates, the same time. Who at the pier remembers what happened twelve years ago?'):g.bagFound?L('No verso do bilhete há um relógio desenhado. Compara-o com a torre.','Someone drew a clock on the back of the ticket. Compare it with the tower.'):L('Um apito numa terra sem carris. A rede da Bina trouxe uma mala até ao pontão.','A whistle in a place with no tracks. Bina’s net brought a suitcase to the pier.')
 case 2:return g.stall?L('Safina fura as etiquetas como alguém furou o bilhete. A entrega da Amina leva-te até ela.','Safina punches labels just like the ticket. Amina’s delivery will take you to her.'):g.met?L('Amina reconheceu a mala da Rosa, mas teve medo de falar no cais. Procura a banca que ela indicou.','Amina recognised Rosa’s case but was afraid to talk on the pier. Find the stall she pointed out.'):L('O bilhete tem um A. Amina trabalha no cais da Ilha e pode reconhecer a mala.','The ticket bears an A. Amina works on the island pier and might recognise the case.')
 case 3:return L('Os cestos vão para a Celina. Guarda as duas etiquetas para comparar os furos com os do bilhete.','The baskets are for Celina. Keep both labels to compare the holes with those on the ticket.')
 case 4:return g.jobs?L('A entrega está paga. Porque aparece um passageiro num recibo de fruta?','The delivery is paid. Why is a passenger listed on a fruit receipt?'):L('As etiquetas encaixam no bilhete. Só falta ver o que a Celina registou na banca.','The labels fit the ticket. What did Celina record at the stall?')
 case 5:return (g.answer===1?L('Celina reconheceu o irmão na foto. A varanda é da Lina.','Celina recognised her brother in the photo. That is Lina’s balcony.'):L('O registo liga Dário à oficina da Lina.','The register links Dário to Lina’s workshop.'))+' '+L('Monta as peças da estação para revelar a marca.','Fit the station pieces together to reveal the mark.')
 case 6:return L('O quadrado azul na madeira também aparece num desenho que a Zena guarda na fortaleza.','The blue square on the wood also appears in a sketch Zena keeps at the fort.')
 case 7:return L('O desenho aponta para o relógio de Mossuril. Segue o percurso da encomenda para descobrir de onde veio o som.','The drawing points to the Mossuril clock. Retrace the parcel route to find where the sound came from.')
 case 8:return L('A campainha foi gravada na rádio. Será que alguém trocou a ordem dos sons?','The bell was recorded at the radio station. Did someone rearrange the sounds?')
 case 9:return (g.broadcast===1?L('A gravação foi para o ar.','The recording aired.'):L('Protegeste a fonte.','You protected the source.'))+' '+L('O recado menciona uma plataforma em Nacala. A Yara conhece o porto.','The message mentions a platform in Nacala. Yara knows the port.')
 case 20:return recordSummary()
 case 21:return dondoSummary()
 case 22:return beiraSummary()
 case 23:return saraSummary()
 case 24:return glassSummary()
 case 25:return pierSummary()
 case 26:return maxixeSummary()
 case 27:return xaiSummary()
 case 28:return ckSummary()
 case 29:return mtSummary()
 case 30:return mpSummary()
 case 31:return mpBudgetSummary()
 case 32:return archiveSummary()
 case 33:return homeSummary()
 case 34:return hall33Summary()
 case 35:return radio34Summary()
 case 36:return pier35Summary()
 case 37:return mail36Summary()
 case 38:return result37()
 case 39:return result38()
 case 40:return result39()
 case 41:return result40()
 default:return itinerary()[m-10][8]
 }
}
function threadCard(m){
 const label=L('O fio da história','The story so far')
 return '<p class="mini"><b>'+label+'</b> · '+leadIn(m)+'</p>'
}
