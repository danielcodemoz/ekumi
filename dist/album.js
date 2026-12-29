const views=[
 [
  "beira",
  "Beira",
  "Farol do Macúti"
 ],
 [
  "maputo",
  "Maputo",
  "Estação dos CFM"
 ],
 [
  "pemba",
  "Pemba",
  "Fim de tarde na praia"
 ],
 [
  "travessia",
  "Inhambane",
  "A caminho da Maxixe"
 ],
 [
  "nampula",
  "Nampula",
  "Rádio 91.7"
 ],
 [
  "mercado",
  "Maputo",
  "Uma encomenda na Baixa"
 ],
 [
  "vela",
  "Ilha de Moçambique",
  "De vela pelo canal"
 ],
 [
  "mota",
  "Beira",
  "De mota à beira-mar"
 ],
 [
  "capulana",
  "Pemba",
  "Casa da Capulana"
 ],
 [
  "chuva",
  "Maputo",
  "Chuva na Baixa"
 ],
 [
  "casa",
  "Beira",
  "Casa do Farol"
 ],
 [
  "praca",
  "Maputo",
  "Entre o mercado e a estação"
 ],
 [
  "alto",
  "Ilha de Moçambique",
  "Em mar aberto"
 ],
 [
  "cfm",
  "Maputo",
  "À espera do chapa"
 ],
 [
  "noite",
  "Beira",
  "Noite na Rádio Chiveve"
 ],
 [
  "farol",
  "Beira",
  "O último sol do dia"
 ]
]
const el=id=>document.getElementById(id)
let current=0
const slides=views.map(([slug,place,title],i)=>{
 const btn=document.createElement('button'),image=new Image()
 image.loading='lazy';image.src=slug+'.webp';image.alt=title
 btn.append(image,place);btn.onclick=()=>{choose(i);el('stage').scrollIntoView({block:'center',behavior:'instant'});restart()}
 el('all').append(btn)
 return btn
})
function choose(n){
 current=(n+views.length)%views.length
 const [slug,place,title]=views[current]
 photoSwap(el('main'),slug,title)
 el('label').textContent=String(current+1).padStart(2,'0')+' / 16   ·   '+place+'   /   '+title
 el('zoom').href=el('save').href='uhd-'+slug+'.webp'
 el('save').download='EKUMI-4K-'+slug+'.webp'
 slides.forEach((e,i)=>e.setAttribute('aria-pressed',i===current))
}
const restart=slideshow(el('stage'),el('pause'),n=>choose(current+n))
function fromLink(){choose(Math.max(0,views.findIndex(v=>v[0]===location.hash.substring(1))));restart()}
fromLink()
addEventListener('hashchange',fromLink)
function step(n){choose(current+n);restart()}
el('prev').onclick=()=>step(-1)
el('next').onclick=()=>step(1)
document.addEventListener('keydown',e=>{if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&['ArrowRight','ArrowLeft'].includes(e.key))step(e.key==='ArrowRight'?1:-1)})
