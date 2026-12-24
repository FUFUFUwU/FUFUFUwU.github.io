import assert from 'node:assert/strict'
import { mkdir, readFile } from 'node:fs/promises'
import { run } from './browser.mjs'
import { pathToFileURL } from 'node:url'
await mkdir('../preview',{recursive:true})
for (const channel of process.argv.slice(2).length?process.argv.slice(2):['chrome']) {
  await run(async(browser,url)=>{
    const errors=[]
    const page=await browser.newPage({locale:'zh-CN', reducedMotion:'reduce'})
    page.setDefaultTimeout(5000)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
    page.on('console',e=>{if(['error','warning'].includes(e.type())) errors.push(e.text())})
    const lang=()=>page.locator('html').getAttribute('lang')
    const staticPage=await browser.newPage({javaScriptEnabled:false})
    for(const code of ['zh','en']){
      await staticPage.goto(url+code+'/')
      assert.equal(await staticPage.locator('h1').textContent(),'Kaiheng Li')
      assert.equal(await staticPage.locator('.card').count(),3)
      assert.equal(await staticPage.locator('link[rel="canonical"]').getAttribute('href'),'https://fufufuwu.github.io/'+code+'/')
      assert.ok((await staticPage.locator('.role').textContent()).includes(code==='zh'?'全栈':'Full-Stack'))
    }
    await staticPage.close()
    await page.goto(url)
    await page.locator('h1').waitFor()
    assert.equal(await lang(),'zh-CN')
    for (const l of ['zh','en']) {
      await page.goto(url+l+'/')
      await page.locator('.card').first().waitFor()
      assert.equal(await lang(),l==='zh'?'zh-CN':'en')
      assert.equal(await page.locator('.card').count(),3)
      assert.equal(await page.locator('.publication').count(),3)
      const pdf=await page.locator('[download]').getAttribute('href')
      assert.equal(pdf,'/Kaiheng-Li-'+l+'.pdf')
      const bytes=await readFile('dist'+pdf)
      assert.equal(bytes.subarray(0,4).toString(),'%PDF')
      for(const [width,height] of [[1440,900],[1366,768],[1024,768],[768,1024],[390,844],[320,568]]) {
        await page.setViewportSize({width,height})
        await page.evaluate(()=>window.scrollTo(0,0))
        const d=await page.evaluate(()=>({
          overflow:document.documentElement.scrollWidth-innerWidth,
          lastTitle:Math.round(document.querySelector('.card:last-child h3').getBoundingClientRect().bottom),
          firstTitle:Math.round(document.querySelector('.card h3').getBoundingClientRect().bottom),
          images:[...document.images].every(img=>img.complete&&img.naturalWidth>0)
        }))
        console.log(channel,l,width,d)
        assert.ok(d.overflow<=0 && d.images)
        if (width===1440) assert.ok(d.lastTitle<height)
        if (width===390) assert.ok(d.firstTitle<height)
        if ([1440,390,768].includes(width)&&channel==='chrome') {
          const path='../preview/'+l+'-'+width
          await page.screenshot({path:path+'.png'})
          await page.screenshot({path:path+'-full.png',fullPage:true})
        }
      }
      await page.locator('.toggle').click()
      await page.locator('nav [href="#research"]').click()
      assert.ok(page.url().endsWith('#research'))
      await page.locator('.publication summary').first().click()
      assert.equal(await page.locator('.publication[open]').count(),1)
      for (const b of await page.locator('.reveal').all()) {
        await b.focus()
        await page.keyboard.press('Enter')
        await page.locator('dialog[open]').waitFor()
        assert.equal(await page.locator('#project-title').textContent(),await b.textContent())
        assert.ok(await page.locator('dialog').evaluate(e=>e.scrollWidth===e.clientWidth))
        await page.keyboard.press('Escape')
        await page.locator('dialog').waitFor({state:'hidden'})
        assert.ok(await b.evaluate(b=>b===document.activeElement))
      }
    }
    await page.goto(url+'zh/#projects')
    await page.locator('.reveal').nth(1).click()
    await page.locator('dialog [lang="en"]').click()
    assert.equal(await lang(),'en')
    assert.equal(await page.locator('#project-title').textContent(),'AI for Autism Rehabilitation')
    await page.locator('.close').click()
    await page.goBack()
    assert.equal(await lang(),'zh-CN')
    await page.goForward()
    await page.reload()
    await page.locator('h1').waitFor()
    assert.equal(await lang(),'en')
    await page.goto(url)
    await page.locator('h1').waitFor()
    assert.equal(await lang(),'en')
    if (!process.env.CI) {
      await page.goto(pathToFileURL('../preview/Kaiheng-Li.html').href)
      await page.locator('h1').waitFor()
      await page.locator('header [lang="en"]').click()
      assert.equal(await lang(),'en')
      assert.ok(await page.evaluate(()=>[...document.images].every(img=>img.naturalWidth>0)))
      await page.locator('.reveal').first().click()
      await page.locator('dialog [lang="zh"]').click()
      await page.locator('.close').click()
      assert.equal(await lang(),'zh-CN')
      const [download]=await Promise.all([page.waitForEvent('download'),page.locator('[download]').click()])
      assert.equal(download.suggestedFilename(),'Kaiheng-Li-zh.pdf')
      assert.equal(await download.failure(),null)
    }
    assert.deepEqual(errors,[])
    console.log(channel,'passed')
  },channel)
}
