// Build a single bitmap from EKUMI's existing cover and the site's original wordmark.
const fs = require('node:fs')
const path = require('node:path')
async function artwork(page, folder) {
  const file = name => fs.readFileSync(path.resolve('dist',name))
  const mark = file('index.html').toString().match(/<svg role="img" class="emblem".*?<\/svg>/)[0]
    .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="964" height="296" ')
  const input = ['data:image/webp;base64,' + file('ilha.webp').toString('base64'),
                 'data:image/svg+xml;base64,' + Buffer.from(mark).toString('base64')]
  const result = await page.evaluate(async images => {
    const [photo,logo] = await Promise.all(images.map(async src => {
      const im = new Image()
      im.src = src
      await im.decode()
      return im
    }))
    const canvas = document.createElement('canvas')
    const w=820, h=478, scale=2
    canvas.width=w*scale
    canvas.height=h*scale
    const c=canvas.getContext('2d',{willReadFrequently:true})
    c.scale(scale,scale)
    const sea='#07383a',gold='#ffc034',fire='#e85431',mint='#a9eed6'
    function rect(x,y,w,h,color){ c.fillStyle=color; c.fillRect(x,y,w,h) }
    const width=photo.width*h/photo.height
    c.drawImage(photo,w-width,0,width,h)
    const shade=c.createLinearGradient(0,350,0,h)
    shade.addColorStop(0,'#03252900');shade.addColorStop(1,'#032529cf')
    rect(0,350,820,128,shade)
    // Stepped silhouette like the site's pixel-cut buttons.
    for(let y=0;y<h;y+=14) {
      const n=Math.floor(y/14)
      const edge=400+14*Math.round(1.5*Math.sin(n*.23)+Math.cos(n*.46))
      rect(0,y,edge,14,sea)
      if([2,8,23,29,30].includes(n))rect(edge,y,14,14,gold)
      if([7,24,26,31].includes(n))rect(edge+14,y,7,7,fire)
    }
    rect(0,0,408,5,gold)
    rect(0,h-6,384,6,fire)
    for(let i=0;i<26;i++){
      rect(38+12*i,174,6,2,'#44807b')
    }
    c.drawImage(logo,36,32,262,80.45)
    c.font='bold 14px "Segoe UI",Arial';c.fillStyle=gold
    c.fillText('1.0 RC3',310,108)
    for(let i=0;i<3;i++)rect(38+12*i,445,7,7,[fire,gold,mint][i])
    c.font='bold 12px "Segoe UI",Arial';c.fillStyle=mint;c.fillText('DanielPro',82,453)
    c.fillStyle='#fff1d0';c.font='bold 13px "Segoe UI",Arial';c.textAlign='right'
    c.fillText('M O Ç A M B I Q U E',789,447)
    // Packed 24-bit BGR, bottom row first. Width is a multiple of four.
    const pixels=c.getImageData(0,0,w*scale,h*scale).data
    const out=new Uint8Array(w*h*scale*scale*3)
    let k=0
    for(let y=h*scale-1;y>=0;y--) for(let x=0;x<w*scale;x++){
      const i=(y*w*scale+x)*4
      out[k++]=pixels[i+2];out[k++]=pixels[i+1];out[k++]=pixels[i]
    }
    const chunks=[]
    for(let i=0;i<out.length;i+=16384) chunks.push(String.fromCharCode(...out.subarray(i,i+16384)))
    canvas.style='width:820px;height:478px;display:block'
    document.body.style='margin:0'
    document.body.append(canvas)
    return btoa(chunks.join(''))
  }, input)
  const header=Buffer.alloc(54), pixels=Buffer.from(result,'base64')
  header.write('BM')
  for(const [k,v] of [[2,pixels.length+54],[10,54],[14,40],[18,1640],[22,956],[26,1+24*65536],[34,pixels.length]])
    header.writeUInt32LE(v,k)
  fs.mkdirSync(folder,{recursive:true})
  fs.writeFileSync(path.join(folder,'ekumi-cover.bmp'),Buffer.concat([header,pixels]))
}

module.exports=artwork
if(require.main===module) (async()=>{
  const {chromium}=require('playwright-core')
  const browser=await chromium.launch({channel:'msedge',args:['--mute-audio']})
  try { await artwork(await browser.newPage(),'package') } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
