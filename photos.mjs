import {chromium} from 'playwright-core'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
fs.mkdirSync('evidencias',{recursive:true})
const browser=await chromium.launch({channel:'chrome'})
const page=await browser.newPage()
for(const file of fs.readdirSync('public/images').filter(f=>f.endsWith('.png'))){
 const path='public/images/'+file
 await page.goto(pathToFileURL(path).href)
 for(const width of [2200,800,400]){
 const [w,h,data]=await page.evaluate(width=>{
 const img=document.images[0],canvas=document.createElement('canvas')
 canvas.width=Math.min(width,img.naturalWidth)
 canvas.height=Math.round(canvas.width*img.naturalHeight/img.naturalWidth)
 canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height)
 return [canvas.width,canvas.height,canvas.toDataURL('image/webp',.87).split(',')[1]]
 },width)
 console.log(file,w,h)
 fs.writeFileSync(width===400?'evidencias/'+file+'.webp':path.replace('.png',width===800?'-800.webp':'.webp'),Buffer.from(data,'base64'))
 }
}
await browser.close()
