function slideshow(node,button,change,english=()=>false){
 let running=true,visible=false,timer
 function sync(){
  clearInterval(timer)
  if(running&&visible&&!document.hidden&&!document.querySelector('dialog[open]'))timer=setInterval(()=>change(1),2000)
  button.firstElementChild.textContent=running?'Ⅱ':'▶'
  button.ariaLabel=english()?(running?'Pause slideshow':'Resume slideshow'):(running?'Pausar galeria':'Retomar galeria')
  button.title=button.ariaLabel
 }
 button.onclick=()=>{running=!running;sync()}
 document.addEventListener('visibilitychange',sync)
 document.addEventListener('toggle',e=>{if(e.target.tagName==='DIALOG')sync()},true)
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:0}).observe(node)
 sync()
 return sync
}
function photoSwap(img,photo,description){
 if(img.getAttribute('src')!==photo+'.webp'){
  img.srcset=photo+'.webp 1600w, uhd-'+photo+'.webp 3840w'
  img.src=photo+'.webp'
  img.classList.remove('arrive');void img.offsetWidth;img.classList.add('arrive')
 }
 img.alt=description
}
