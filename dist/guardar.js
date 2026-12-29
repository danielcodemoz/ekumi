document.getElementById('offline49').onclick=async function(){
 const label=this.textContent,en=document.documentElement.lang==='en'
 const notice=document.getElementById('notice')
 if(notice)notice.textContent=en?'Preparing file…':'A preparar o ficheiro…'
 this.disabled=true;this.setAttribute('aria-busy','true')
 try{
  async function asset(path,binary=false){
   const r=await fetch('./'+path)
   if(!r.ok)throw Error(path)
   if(!binary)return r.text()
   const blob=await r.blob()
   return new Promise((resolve,reject)=>{const f=new FileReader();f.onload=()=>resolve(f.result);f.onerror=reject;f.readAsDataURL(blob)})
  }
  const [page,style,icon,three,steps,gameCode]=await Promise.all([asset('jogar.html'),asset('style.css'),asset('icon.png',true),asset('three.min.js'),asset('steps.js'),asset('game.js')])
  const paths=[...new Set(Array.from(style.matchAll(/url\(([\w-]+\.webp)\)/g),m=>m[1]))]
  const images=await Promise.all(paths.map(path=>asset(path,true)))
  const css=style.replace(/url\(([\w-]+\.webp)\)/g,(_,path)=>'url('+images[paths.indexOf(path)]+')')
  if(!gameCode.includes('v1.0.1')||!page.includes('src="game.js"'))throw Error('version')
  let html=page.replace(/<link rel="manifest"[^>]*>/,'').replace('href="icon.png"',()=> 'href="'+icon+'"').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>')
  for(const [file,source] of [['three.min.js',three],['steps.js',steps],['game.js',gameCode]]){
   html=html.replace('<script src="'+file+'"><'+'/script>',()=>'<script>'+source+'<'+'/script>')
  }
  if(html.includes('<script src='))throw Error('bundle')
  const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}))
  link.download='EKUMI-1.0.html';link.click();document.dispatchEvent(new Event('ekumi:html-download'));setTimeout(()=>URL.revokeObjectURL(link.href),30000);if(notice)notice.textContent=en?'Open EKUMI-1.0.html in your browser to play offline.':'Abre EKUMI-1.0.html no navegador para jogar sem Internet.'
 }catch{const msg=en?'Download failed. Try again.':'Falha na transferência. Tenta novamente.';if(notice)notice.textContent=msg;else this.textContent=msg}
 finally{this.disabled=false;this.removeAttribute('aria-busy')}
}
