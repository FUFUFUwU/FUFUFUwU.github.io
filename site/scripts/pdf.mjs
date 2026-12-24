import { run } from './browser.mjs'
import { mkdir } from 'node:fs/promises'
await mkdir('../preview',{recursive:true})
await run(async(browser,url)=>{
  const page = await browser.newPage()
  await page.emulateMedia({media:'print'})
  for (const lang of ['zh','en']) {
    await page.goto(url+lang+'/')
    await page.locator('h1').waitFor()
    await page.evaluate(()=>document.fonts.ready)
    const height=await page.locator('main').evaluate(el=>el.scrollHeight)
    const scale=Math.min(1,1000/height)
    const pdf=await page.pdf({path:'public/Kaiheng-Li-'+lang+'.pdf', printBackground:true, preferCSSPageSize:true, scale})
    const count=pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length
    console.log({lang,height,scale,count})
    if (count!==1) throw Error('Unexpected PDF page count')
    await page.setViewportSize({width:688,height:1030})
    await page.screenshot({path:'../preview/'+lang+'-print.png',fullPage:true})
  }
})
