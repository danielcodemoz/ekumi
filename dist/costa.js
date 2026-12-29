const el=id=>document.getElementById(id)
const ports=[
 ['Beira','beira','Passa pelo farol do Macúti e procura a Rádio Chiveve.','Stop by the Macúti lighthouse and find Rádio Chiveve.'],
 ['Maputo','maputo','Segue o chapa dos CFM pelas ruas da Baixa até ao Mercado Central.','Follow the CFM minibus through the city centre to the Central Market.'],
 ['Nampula','nampula','Ouve os sons da cidade e monta uma reportagem para a rádio.','Listen to the city and edit a report for the radio.'],
 ['Pemba','pemba','Conhece os moradores junto à praia e trabalha na Casa da Capulana.','Meet the locals by the beach and work at the Capulana House.'],
 ['Inhambane','travessia','Embarca no cais e atravessa a baía até à Maxixe.','Board the ferry and cross the bay to Maxixe.']
]
let current=0,en=false
try{en=localStorage.getItem('ekumi.site.lang')==='en'}catch{}
const stopButtons=ports.map(([name],n)=>{
 const b=document.createElement('button');b.textContent=name;b.onclick=()=>select(n);el('stops').append(b);return b
})
function select(n){
 current=(n+ports.length)%ports.length
 const [name,photo,pt,eng]=ports[current],img=el('town')
 if(img.getAttribute('src')!==photo+'.webp'){
  img.src=photo+'.webp';img.classList.remove('arrive');void img.offsetWidth;img.classList.add('arrive')
 }
 img.alt=name;el('name').textContent=name;el('desc').textContent=en?eng:pt
 el('idx').textContent='0'+(current+1)+' / 05'
 stopButtons.forEach((node,i)=>node.setAttribute('aria-pressed',String(i===current)))
}
el('prev').onclick=()=>select(current-1)
el('next').onclick=()=>select(current+1)
let start
el('scene').addEventListener('touchstart',e=>start=e.touches[0].clientX,{passive:true})
el('scene').addEventListener('touchend',e=>{if(start==null)return;const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>60)select(current+(dx<0?1:-1));start=null})
function language(){
 document.documentElement.lang=en?'en':'pt-MZ'
 document.querySelectorAll('[data-en]').forEach(o=>{o.dataset.pt??=o.innerHTML;o.innerHTML=en?o.dataset.en:o.dataset.pt})
 el('language').innerHTML=el('language').querySelector('svg').outerHTML+(en?'PT / <b>EN</b>':'<b>PT</b> / EN')
 el('next').ariaLabel=en?'Next':'Seguinte';el('prev').ariaLabel=en?'Previous':'Anterior'
 document.querySelector('.close').ariaLabel=en?'Close':'Fechar'
 select(current)
}
el('language').onclick=()=>{en=!en;try{localStorage.setItem('ekumi.site.lang',en?'en':'pt')}catch{}language()}
language()
const dlg=el('offline')
el('download').onclick=()=>{el('notice').textContent='';dlg.showModal()}
dlg.querySelector('.close').onclick=()=>dlg.close()
dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}})
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){
 navigator.serviceWorker.getRegistration().then(r=>r?.update()).catch(()=>{})
}
