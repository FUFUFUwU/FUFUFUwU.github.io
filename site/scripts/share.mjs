import { run } from './browser.mjs'

await run(async(browser,url)=>{
  const page=await browser.newPage({viewport:{width:1200,height:630},reducedMotion:'reduce'})
  for (const lang of ['zh','en']) {
    await page.goto(url+lang+'/')
    await page.locator('.hero-art').waitFor()
    await page.addStyleTag({content:`
      header{position:static;border:0;padding-top:46px}
      .wrap{width:1050px}
      .bar{justify-content:flex-start}
      .brand{font-size:31px;gap:12px}
      .brand img{width:48px;height:48px}
      nav,.languages,.actions,.bio,.place,#projects,section:not(.hero),footer{display:none}
      .hero{padding:0;grid-template-columns:55% 45%;height:414px}
      .hero h1{font-size:102px}
      .role{font-size:36px;max-width:565px;text-wrap:balance;margin:18px 0 0}
      .hero-art{width:490px}
      main::after{content:'fufufuwu.github.io';font:500 25px "Segoe UI",sans-serif;color:#52525a}
    `})
    await page.evaluate(()=>document.fonts.ready)
    await page.screenshot({path:'public/share-'+lang+'.png'})
  }
})
