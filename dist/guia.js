// Silent, local download tutorial. The drawing never interacts with browser controls.
;(() => {
  const win = document.getElementById('win64')
  const preview = document.getElementById('showGuide')
  const en = () => document.documentElement.lang.startsWith('en')
  const t = (pt, english) => en() ? english : pt
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const name = 'EKUMI-1.0.html'
  const setup = win?.pathname.split('/').pop()
  const digest = document.getElementById('setupHash')?.textContent
  const stepTime = 4
  let active = false

  function openGuide(windows) {
    if (active || !window.HTMLDialogElement) return
    const steps = windows ? [
      t('Procura EKUMI-Setup.exe nas transferências do navegador.','Find EKUMI-Setup.exe in your browser downloads.'),
      t('Se o Edge indicar que o ficheiro é pouco frequente, confirma a origem. Em caso de dúvida, cancela.','If Edge flags an uncommon file, check its source. Cancel if you are unsure.'),
      t('Em «Ler todos os passos», compara o SHA-256 do instalador. Se for diferente, não abras o ficheiro.','Under “Read all steps”, check the installer SHA-256. If it differs, do not open the file.'),
      t('Abre EKUMI-Setup.exe, escolhe se queres um atalho e clica em Instalar. Se faltar o WebView2, liga-te à Internet.','Run EKUMI-Setup.exe, choose whether to add a shortcut, then select Install. If WebView2 is missing, connect to the internet.'),
      t('Abre o EKUMI no menu Iniciar. Se usavas o ZIP, exporta a partida no jogo antigo e importa-a em Partidas.','Open EKUMI from the Start menu. If you used the ZIP, export your old save and import it in Saved games.')
    ] : [
      t('Procura EKUMI-1.0.html nas transferências do navegador.','Find EKUMI-1.0.html in your browser downloads.'),
      t('Abre o ficheiro num navegador com WebGL. Podes jogar sem Internet.','Open the file in a browser with WebGL. You can play offline.'),
      t('Para trazer uma partida, exporta-a no jogo anterior e importa-a em Partidas no novo ficheiro.','To bring your progress over, export it from the previous game and import it in Saved games in the new file.')
    ]
    const total = steps.length * stepTime
    const dialog = document.createElement('dialog')
    dialog.id = 'downloadGuide'
    dialog.setAttribute('aria-labelledby','guideTitle')
    dialog.innerHTML = `
      <div class="kicker">EKUMI &nbsp; / &nbsp; ${windows ? 'Windows x64' : 'HTML'}</div>
      <button type="button" class="close" autofocus aria-label="${t('Fechar guia','Close guide')}">×</button>
      <h2 id="guideTitle">${t('Como abrir o jogo','How to open the game')}</h2>
      <div class="guideScreen"><canvas width="960" height="420" aria-hidden="true"></canvas>
      <div class="guideControls">
        <button type="button" class="guidePlay"></button>
        <input type="range" min="0" max="${total}" step="0.1" value="0" aria-label="${t('Posição no guia','Guide position')}">
        <button type="button" class="guideReplay" aria-label="${t('Rever desde o início','Replay from start')}">↺</button>
      </div>
      </div><div class="guideCaption"><b></b><p></p></div>
      ${windows ? '<p class="guideWarning">'+t('Executável sem assinatura digital. Se houver um alerta de perigo, bloqueio ou dúvida sobre a origem, não abras o ficheiro.','Unsigned executable. If there is a security threat, a block or any doubt about the source, do not open the file.')+'</p>' : ''}
      <details><summary>${t('Ler todos os passos','Read all steps')}${windows?' · SHA-256':''}</summary>
        <ol>${steps.map(s=>'<li>'+s+'</li>').join('')}</ol>
        ${windows ? '<code></code>' : ''}
      </details>`
    const find = sel => dialog.querySelector(sel)
    if (windows) {
      find('code').textContent = digest
      if (window.crypto?.subtle) {
        const picker = document.createElement('input')
        picker.type = 'file'
        picker.accept = '.exe'
        const label = document.createElement('label')
        label.textContent = t('Comparar o instalador neste dispositivo, sem enviar o ficheiro','Check the installer on this device without uploading it')
        label.append(picker)
        const output = document.createElement('output')
        output.setAttribute('role','status')
        find('details').append(label,output)
        picker.onchange = async () => {
          const file = picker.files[0]
          if (!file) {output.textContent='';return}
          const bad = t('O ficheiro não coincide. Não o abras.','File mismatch. Do not open it.')
          if (file.size !== 25410146) {output.textContent=bad;return}
          output.textContent = t('A verificar…','Checking…')
          try {
            const bytes = await crypto.subtle.digest('SHA-256',await file.arrayBuffer())
            const hash = Array.from(new Uint8Array(bytes), n=>n.toString(16).padStart(2,'0')).join('').toUpperCase()
            if (picker.files[0]===file) output.textContent = hash===digest ? t('O SHA-256 coincide com o desta edição.','SHA-256 matches this release.') : bad
          } catch {
            if (picker.files[0]===file) output.textContent = t('Não foi possível verificar o ficheiro.','Could not verify this file.')
          }
        }
      }
    }
    const canvas = find('canvas'), ctx = canvas.getContext('2d')
    const wizard = windows ? new Image() : null
    if (wizard) {
      wizard.onload = () => {if (dialog.open) render()}
      wizard.src = en() ? 'instalar-en.jpg' : 'instalar-pt.jpg'
    }
    const button = find('.guidePlay'), range = find('input')
    let at = 0, last = -1, playing = !motion.matches, frame = 0, previous = 0
    function render() {
      const step = Math.min(steps.length-1, Math.floor(at / stepTime))
      if (last !== step) {
        last = step
        find('.guideCaption b').textContent = '0'+(step+1)+' / 0'+steps.length
        find('.guideCaption p').textContent = steps[step]
        range.setAttribute('aria-valuetext', steps[step])
      }
      range.value = at
      if (ctx) draw(ctx, windows, step, at - step * stepTime, at, wizard)
    }
    function tick(now) {
      if (!dialog.open || document.hidden || !playing) return
      // The first animation timestamp can predate showModal or a replay click.
      if (now > previous) {
        at = (at + Math.min(0.12,(now-previous)/1000)) % total
        previous = now
        render()
      }
      frame = requestAnimationFrame(tick)
    }
    function sync() {
      cancelAnimationFrame(frame)
      button.textContent = playing ? 'Ⅱ' : '▶'
      button.setAttribute('aria-label',playing?t('Pausar guia','Pause guide'):t('Reproduzir guia','Play guide'))
      if (playing && dialog.open && !document.hidden) {
        previous = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }
    function pause() { playing = false; sync() }
    find('details').ontoggle = e => { if(e.target.open) pause() }
    button.onclick = () => {playing = !playing; sync()}
    find('.guideReplay').onclick = () => {at = 0; playing = true; render(); sync()}
    range.oninput = () => {pause(); at = +range.value; render()}
    find('.close').onclick = () => dialog.close()
    dialog.onclick = e => {
      if (e.target !== dialog) return
      const r = dialog.getBoundingClientRect()
      if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close()
    }
    dialog.onclose = () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange',sync)
      motion.removeEventListener('change',pause)
      dialog.remove()
      active = false
    }
    document.body.append(dialog)
    dialog.showModal()
    active = true
    document.addEventListener('visibilitychange',sync)
    motion.addEventListener('change',pause)
    render()
    sync()
  }

  // Keep the original download action and its single request.
  win?.addEventListener('click', e => {
    if (!e.defaultPrevented && !e.button && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) openGuide(true)
  })
  preview?.addEventListener('click', () => openGuide(true))
  document.addEventListener('ekumi:html-download', () => {
    const menu = document.getElementById('offline')
    if (!menu || menu.open) openGuide(false)
  })

  function draw(c, windows, step, seconds, time, wizard) {
    const ink='#073337', cream='#fff1d0', mint='#a9eed6', gold='#ffc034', fire='#e85431'
    function box(x,y,w,h,colour) {
      c.fillStyle=colour
      c.fillRect(Math.round(x),Math.round(y),w,h)
    }
    function panel(x,y,w,h,colour) {
      box(x+9,y,w-18,h,colour)
      box(x,y+9,w,h-18,colour)
    }
    function text(value,x,y,size,colour=ink,width=690) {
      c.fillStyle=colour
      c.font='bold '+size+'px "Segoe UI", Arial, sans-serif'
      c.fillText(value,x,y,width)
    }
    function ease(n) {
      const k=Math.min(1,Math.max(0,n))
      return k*k*(3-2*k)
    }
    // Coastal skyline with passing clouds and reflections.
    const sky=c.createLinearGradient(0,0,0,320)
    sky.addColorStop(0,'#fe8351')
    sky.addColorStop(1,'#ffdc7f')
    box(0,0,960,420,sky)
    for (let y=-54;y<=54;y+=6) {
      const w=Math.round(Math.sqrt(54*54-y*y)/6)*6
      box(847-w,89+y,2*w,6,'#fff1a5')
    }
    for(let i=0;i<5;i++){
      const x=((i*265+time*12)%1200)-134, y=12+i%3*31
      box(x,y+8,110,9,'#fff1d0aa'); box(x+26,y,46,8,'#fff1d0aa')
    }
    for(let i=0;i<33;i++){
      const y=154+i*97%122
      box(i*31,y,31,310-y,'#236061')
      for(let j=y+8;j<283;j+=18)box(i*31+10,j,9,9,mint)
    }
    box(0,290,960,130,'#0c817c')
    for(let i=0;i<44;i++) box((i*91+time*18)%1060-90,300+i*19%117,30+i%4*17,5,i%2?'#7ad6be':'#0c6866')
    const scene = windows ? ['file','edge','check','install','launch'][step] : ['file','html','save'][step]
    const title = {
      file:t('Transferências','Downloads'), edge:'Microsoft Edge', check:'SHA-256',
      install:t('Instalar o EKUMI','Install EKUMI'), launch:t('Iniciar','Start'),
      html:t('Jogar offline','Play offline'), save:t('Partidas','Saved games')
    }[scene]
    panel(73,49,814,347,'#04282b55')
    panel(73,38,814,347,ink)
    box(84,119,792,254,cream)
    text(title,114,95,43,cream,680)
    for(let i=0;i<3;i++)box(768+i*28,73,14,14,[mint,gold,fire][i])
    const progress=ease(seconds/1.65)
    let x=690, y=302
    if(scene==='check'){
      const sample=digest.slice(0,8)+' … '+digest.slice(-8)
      for(let i=0;i<2;i++){
        text(i?t('Ficheiro','File'):t('Site','Website'),117,194+i*82,36,ink,169)
        panel(305,143+i*82,534,70,i ? mint : '#f8dba3')
        text(sample,326,191+i*82,36,ink,487)
      }
      box(117,330,722,12,'#e8d2a2');box(117,330,722*progress,12,'#0d6861')
      return
    }
    const file=windows ? setup : name
    const label=scene==='launch'?'EKUMI':scene==='save'?'EKUMI.json':file
    panel(115,151,86,86,ink)
    if(scene==='file'||scene==='edge'){
      text('↓',137,215,64,gold)
    }else{
      text(scene==='save'?'↥':'E',138,216,60,gold)
    }
    text(label,223,207,48,ink,570)
    if(scene==='file'){
      box(116,271,720,15,'#e4cea0');box(116,271,720*progress,15,'#0d6861')
      text(windows?'github.com/danielcodemoz/ekumi':'ekumi.danielpro.dev',118,342,30,'#165958')
      x=608; y=208
    }else{
      const action={edge:t('Detalhes','Details'),install:t('Instalar','Install'),launch:t('Abrir','Open'),html:t('Abrir','Open'),save:t('Importar','Import')}[scene]
      if(scene==='edge'){
        text(t('Pouco frequente','Uncommon file'),115,314,35,ink,342)
        panel(744,161,96,67,'#f1d59f'); text('•••',761,209,39)
        if(seconds<1.65){x=787;y=194}
      } else {
        text(scene==='install'?'1.0 RC3':scene==='save'?'JSON':scene==='html'?'HTML':'DanielPro',116,316,36,'#0d6861',318)
      }
      if(scene!=='edge'||seconds>=1.65) {
        const press=seconds>2.72 && seconds<2.99
        panel(487,262,352,90,ink)
        panel(487,press?262:254,352,90,press?mint:gold)
        c.textAlign='center'
        text(action,663,press?322:314,42,ink,290)
        c.textAlign='left'
      }
    }
    // Point at the real Install button. Keep the illustration above as the offline fallback.
    if (scene==='install' && wizard?.naturalWidth) {
      box(0,0,960,420,ink)
      c.drawImage(wizard,120,0,720,420)
      x=230; y=345
    }
    const move=ease((seconds-(scene==='edge' && seconds>=1.65?1.65:0))/(scene==='edge'?0.9:2.3))
    const fromX=scene==='edge'&&seconds>=1.65?787:533, fromY=fromX===787?194:336
    c.save()
    c.translate(fromX+(x-fromX)*move,fromY+(y-fromY)*move)
    const pulse=seconds-2.72
    if(pulse>=0&&pulse<0.5){
      c.strokeStyle=fire;c.lineWidth=5;c.beginPath();c.arc(0,0,15+60*pulse,0,Math.PI*2);c.stroke()
    }
    c.fillStyle=ink;c.strokeStyle='white';c.lineWidth=4
    c.beginPath();c.moveTo(0,0)
    for(const [u,v] of [[3,58],[17,45],[30,68],[43,61],[29,38],[51,37]]) c.lineTo(u,v)
    c.closePath();c.fill();c.stroke();c.restore()
  }
})()
