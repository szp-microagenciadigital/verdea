import {chromium} from 'playwright-core'
import AxeBuilder from '@axe-core/playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createServer} from 'node:http'
import {extname} from 'node:path'
const rules=fs.readFileSync('dist/_headers','utf8')
assert.equal(rules,fs.readFileSync('public/_headers','utf8'))
const [pattern,...lines]=rules.trimEnd().split(/\r?\n/)
assert.equal(pattern,'/*')
const headers=Object.fromEntries(lines.map(line=>{
 const [,key,value]=line.match(/^  ([\w-]+): (.+)$/)
 return [key.toLowerCase(),value]
}))
const html=fs.readFileSync('dist/index.html','utf8')
const meta=html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1]
assert.equal(headers['content-security-policy'],meta+"; frame-ancestors 'none'")
assert.doesNotMatch(meta,/unsafe-|https?:|\*/)
assert.equal(headers['x-frame-options'],'DENY')
assert.equal(headers['x-content-type-options'],'nosniff')
assert.equal(headers['referrer-policy'],'no-referrer')
assert.equal(headers['x-robots-tag'],'noindex, nofollow')
assert.ok(headers['permissions-policy'].includes('camera=()'))
assert.match(html,/src="\/assets\//)
const server=createServer((req,res)=>{
 const file='dist/'+(req.url==='/'?'index.html':req.url.slice(1))
 if(!/^\/[\w./-]*$/.test(req.url)||req.url.includes('..')||req.url==='/_headers'||!fs.statSync(file,{throwIfNoEntry:false})?.isFile()){res.writeHead(404).end();return}
 for(const [key,value] of Object.entries(headers))res.setHeader(key,value)
 res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'})[extname(file)]||'text/plain')
 fs.createReadStream(file).pipe(res)
}).listen(4192,'127.0.0.1')
const url='http://127.0.0.1:4192/'
let browser
try{
browser=await chromium.launch(process.env.USE_PLAYWRIGHT_CHROMIUM==='1'?{}:{channel:'chrome'})
fs.mkdirSync('evidencias',{recursive:true})
console.log('Simulação local em / com seis cabeçalhos de dist/_headers')
for(const width of [1440,390,320,768,1024]){
 const mobile=width<950
 const ctx=await browser.newContext({viewport:{width,height:width===320?680:900},hasTouch:mobile,isMobile:mobile})
 const p=await ctx.newPage()
 p.setDefaultTimeout(8000)
 const errors=[]
 await p.addInitScript(()=>document.addEventListener('securitypolicyviolation',e=>console.error('CSP',e.violatedDirective)))
 p.on('request',r=>{if(!r.url().startsWith(url)||r.method()!=='GET')errors.push(r.method()+' '+r.url())})
 p.on('requestfailed',r=>errors.push(r.url()))
 p.on('console',m=>{if(['warning','error'].includes(m.type()))errors.push(m.text())})
 p.on('pageerror',e=>errors.push(e.message))
 p.on('response',r=>{if(!r.ok()||!r.url().startsWith(url))errors.push(r.url())})
 const click=async sel=>mobile?p.locator(sel).tap():p.locator(sel).click()
 const key=k=>p.keyboard.press(k)
 for(const reducedMotion of ['no-preference','reduce']){
 await p.emulateMedia({reducedMotion})
 const response=await p.goto(url)
 for(const [key,value] of Object.entries(headers))assert.equal(response.headers()[key],value)
 await p.evaluate(()=>document.fonts.ready)
 const start=await p.locator('h1').evaluate(h=>getComputedStyle(h).opacity)
 await p.waitForTimeout(reducedMotion==='reduce'?100:1850)
 const state=await p.evaluate(()=>[document.documentElement.scrollWidth,[...document.fonts].filter(f=>f.status==='loaded').length,getComputedStyle(document.querySelector('h1')).opacity])
 console.log(browser.version(),width,reducedMotion,start,state,errors)
 if(reducedMotion==='no-preference'){
 await p.screenshot({path:'evidencias/'+width+'.jpg'})
 const axe=await new AxeBuilder({page:p}).analyze()
 console.log('axe',JSON.stringify(axe.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])))
 assert.equal(axe.violations.length,0)
 }
 assert.deepEqual(state,[width,3,'1'])
 if(reducedMotion==='reduce')assert.equal(start,'1')
 const photos=await p.locator('.scene,.photo img').evaluateAll(images=>images.map(img=>img.src))
 for(const index of [1,2,3,0,3,0]){
   await click(index===3 && await p.locator('#counter').innerText()==='01'?'.controls button:first-of-type':'.controls button:last-child')
   assert.equal(await p.locator('#counter').innerText(),'0'+(index+1))
   assert.equal(await p.locator('.scene').evaluate(async i=>{await i.decode();return i.src}),photos[index])
 }
 if(mobile)await click('.menu')
 await click('nav a:last-child')
 await p.waitForTimeout(1150)
 await p.waitForTimeout(650)
 if(reducedMotion==='no-preference')await p.screenshot({path:'evidencias/catalogo-'+width+'.jpg'})
 assert.equal(await p.locator('.grid').evaluate(el=>getComputedStyle(el).opacity),'1')
 assert.equal(new URL(p.url()).hash,'#residencias')
 for(const i of [2,3,4,1]){
 await click('.filters button:nth-child('+i+')')
 assert.equal(await p.locator('.card:visible').count(),i===1?3:1)
 if(i===1)continue
 await click('.card:visible')
 assert.ok(await p.locator('dialog[open]').isVisible())
 assert.equal(await p.locator('dialog img').evaluate(img=>img.decode().then(()=>img.naturalWidth>0)),true)
 assert.equal(await p.locator('#heading').innerText(),await p.locator('.card:visible .title').innerText())
 await click('.choice')
 assert.equal(await p.locator('#heading').innerText(),'Simulação concluída')
 await key('Escape')
 assert.ok(await p.locator('.card:focus').count())
 }
 await click('#contato button')
 await click('.choice:first-of-type')
 assert.equal(await p.locator('#heading').innerText(),'Simulação concluída')
 await click('.close')
 await click('footer a')
 await p.waitForTimeout(950)
 if(mobile){
 await click('.menu')
 await key('Escape')
 assert.equal(await p.locator('.menu').getAttribute('aria-expanded'),'false')
 }
 if(!mobile){
 await p.locator('.controls button:last-child').focus()
 await key('Shift+Tab');await key('Space');await key('Tab');await key('Enter')
 await p.locator('.filters button').first().focus()
 await key('Tab');await key('Space');await key('Tab');await key('Tab');await key('Tab');await key('Enter')
 assert.ok(await p.locator('.close:focus').count())
 await key('Escape')
 await p.locator('#contato button').focus()
 await key('Enter');await key('Tab');await key('Enter')
 assert.equal(await p.locator('#heading').innerText(),'Simulação concluída')
 await key('Escape')
 }
 await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())))
 assert.deepEqual(errors,[])
 console.log('Fluxos OK')
 }
 await ctx.close()
}
}finally{await browser?.close();server.close()}
