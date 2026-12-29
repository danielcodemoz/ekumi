const el=id=>document.getElementById(id)
const ports=[
 ['Beira','beira','Passa pelo farol do Macúti e procura a Rádio Chiveve.','Stop by the Macúti lighthouse and find Rádio Chiveve.'],
 ['Maputo','maputo','Segue o chapa dos CFM pelas ruas da Baixa até ao Mercado Central.','Follow the CFM minibus through the city centre to the Central Market.'],
 ['Nampula','nampula','Ouve os sons da cidade e monta uma reportagem para a rádio.','Listen to the city and edit a report for the radio.'],
 ['Pemba','pemba','Conhece os moradores junto à praia e trabalha na Casa da Capulana.','Meet the locals by the beach and work at the Capulana House.'],
 ['Inhambane','travessia','Embarca no cais e atravessa a baía até à Maxixe.','Board the ferry and cross the bay to Maxixe.']
]
let current=0,en=false
const coordinates=[[67,97],[49,152],[104,55],[114,36],[71,133]]
const bus=document.querySelector('.bus'), seal=document.querySelector('.seal')
const marks=seal.querySelectorAll('.mark')
function park(){
 const stop=stopButtons[current]
 bus.style.transform='translateX('+(stop.offsetLeft+stop.offsetWidth/2)+'px)'
}
function showRoute(name){
 const [x,y]=coordinates[current]
 el('pin').style.transform='translate('+x+'px,'+y+'px)'
 el('portName').textContent=name.toUpperCase()
 marks.forEach((mark,i)=>mark.style.display=i===current?'':'none')
 park()
}
try{en=localStorage.getItem('ekumi.site.lang')==='en'}catch{}
const resetTimer=slideshow(el('scene'),el('pause'),step=>select(current+step),()=>en)
function go(n){select(n);resetTimer()}
const stopButtons=ports.map(([name],n)=>{
 const b=document.createElement('button');b.textContent=name;b.onclick=()=>go(n);el('stops').append(b);return b
})
function select(n){
 current=(n+ports.length)%ports.length
 const [name,photo,pt,eng]=ports[current],img=el('town')
 showRoute(name)
 photoSwap(img,photo,name)
 el('expand').href='fotos.html#'+photo
 el('expand').ariaLabel=(en?'View in 4K · ':'Ver em 4K · ')+name
 el('name').textContent=name;el('desc').textContent=en?eng:pt
 el('idx').textContent='0'+(current+1)+' / 05'
 stopButtons.forEach((node,i)=>node.setAttribute('aria-pressed',String(i===current)))
}
el('prev').onclick=()=>go(current-1)
el('next').onclick=()=>go(current+1)
let start
el('scene').addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0]:null,{passive:true})
el('scene').addEventListener('touchend',e=>{if(start==null)return;const end=e.changedTouches[0],dx=end.clientX-start.clientX;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(end.clientY-start.clientY))go(current+(dx<0?1:-1));start=null})
function language(){
 document.documentElement.lang=en?'en':'pt-MZ'
 document.querySelectorAll('[data-en]').forEach(o=>{o.dataset.pt??=o.innerHTML;o.innerHTML=en?o.dataset.en:o.dataset.pt})
 el('language').innerHTML=el('language').querySelector('svg').outerHTML+(en?'PT / <b>EN</b>':'<b>PT</b> / EN')
 el('next').ariaLabel=en?'Next':'Seguinte';el('prev').ariaLabel=en?'Previous':'Anterior'
 document.querySelectorAll('.close').forEach(b=>b.ariaLabel=en?'Close':'Fechar')
 select(current);resetTimer()
}
el('language').onclick=()=>{en=!en;try{localStorage.setItem('ekumi.site.lang',en?'en':'pt')}catch{}language()}
language()
new ResizeObserver(park).observe(el('stops'))
const visibleSections=new IntersectionObserver(entries=>{
 for(const entry of entries)entry.target.classList.toggle('inView',entry.isIntersecting)
})
document.querySelectorAll('.hero,main section').forEach(node=>visibleSections.observe(node))
const dlg=el('offline')
el('download').onclick=()=>{el('notice').textContent='';dlg.showModal();dlg.scrollTop=0}
dlg.querySelector('.close').onclick=()=>dlg.close()
dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}})
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){
 navigator.serviceWorker.getRegistration().then(r=>r?.update()).catch(()=>{})
}

const trailer=el('trailer'),film=trailer.querySelector('video'),problem=trailer.querySelector('p')
el('watch').onclick=()=>{
 problem.hidden=true
 trailer.showModal()
 film.src=trailer.querySelector('a').href
 film.play().catch(e=>{if(trailer.open&&e.name==='NotSupportedError')problem.hidden=false})
}
film.onerror=()=>{if(trailer.open)problem.hidden=false}
trailer.querySelector('.close').onclick=()=>trailer.close()
trailer.onclick=e=>{if(e.target===trailer&& !trailer.contains(document.elementFromPoint(e.clientX,e.clientY)?.parentElement))trailer.close()}
trailer.onclose=()=>{film.pause();film.removeAttribute('src');film.load()}
