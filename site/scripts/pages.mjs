import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createI18n } from 'vue-i18n'
const html = await readFile('dist/index.html', 'utf8')
const origin = 'https://fufufuwu.github.io'
const server = await createServer({server:{middlewareMode:true,hmr:false,watch:null},appType:'custom',optimizeDeps:{noDiscovery:true}})
const escape = text => text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
try {
  const {default:App}=await server.ssrLoadModule('/src/App.vue')
  const {messages}=await server.ssrLoadModule('/src/content.ts')
  for (const locale of ['zh', 'en']) {
    const app=createSSRApp(App)
    app.use(createI18n({legacy:false,locale,messages}))
    const body=await renderToString(app)
    const title=escape('Kaiheng Li · Zephyr — '+messages[locale].role)
    const description=escape(messages[locale].bio+' '+messages[locale].intro)
    const url=origin+'/'+locale+'/'
    const head=[
      '<title>'+title+'</title>',
      '<meta name="description" content="'+description+'">',
      '<link rel="canonical" href="'+url+'">',
      '<link rel="alternate" hreflang="zh-CN" href="'+origin+'/zh/">',
      '<link rel="alternate" hreflang="en" href="'+origin+'/en/">',
      '<link rel="alternate" hreflang="x-default" href="'+origin+'/">',
      '<meta property="og:type" content="profile">',
      '<meta property="og:title" content="'+title+'">',
      '<meta property="og:description" content="'+description+'">',
      '<meta property="og:url" content="'+url+'">',
      '<meta property="og:image" content="'+origin+'/share-'+locale+'.png">',
      '<meta name="twitter:card" content="summary_large_image">',
      '<noscript><style>.languages,.toggle,.circle{display:none}.reveal{cursor:default}</style></noscript>'
    ].join('\n    ')
    const page=html.replace('lang="zh-CN"',locale==='zh'?'lang="zh-CN"':'lang="en"')
      .replace(/<meta name="description"[^>]*>/,'')
      .replace(/<title>.*?<\/title>/,()=>head)
      .replace('<div id="app"></div>',()=>'<div id="app">'+body+'</div>')
    await mkdir('dist/'+locale,{recursive:true})
    await writeFile('dist/'+locale+'/index.html',page)
    if (locale==='zh') await writeFile('dist/index.html',page)
  }
} finally {
  await server.close()
}
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+
  ['zh','en'].map(code=>'<url><loc>'+origin+'/'+code+'/</loc></url>').join('')+'</urlset>\n')
await writeFile('dist/.nojekyll', '')

// A local file preview, kept outside of the GitHub Pages artifact.
if (!process.env.CI) {
  const assets = {}
  for (const name of ['mark.svg','zephyr.svg','edu.svg','care.svg','tour.svg','Kaiheng-Li-zh.pdf','Kaiheng-Li-en.pdf']) {
    const mime = name.endsWith('.pdf') ? 'application/pdf' : 'image/svg+xml'
    const data = await readFile('dist/'+name)
    assets[name] = 'data:'+mime+';base64,'+data.toString('base64')
  }
  const script = html.match(/<script [^>]*src="([^"]+)"[^>]*><\/script>/)
  const style = html.match(/<link rel="stylesheet" [^>]*href="([^"]+)"[^>]*>/)
  if (!script || !style) throw Error('Missing entry assets')
  const js = await readFile('dist'+script[1],'utf8')
  const css = await readFile('dist'+style[1],'utf8')
  const standalone = html.replace('/mark.svg',assets['mark.svg'])
    .replace(style[0],()=>'<style>'+css+'</style>')
    .replace(script[0],()=>'<script type="module">window.offlineAssets='+JSON.stringify(assets)+';\n'+js.replace(/<\/script/gi,'<\\/script')+'\n</script>')
  await mkdir('../preview',{recursive:true})
  await writeFile('../preview/Kaiheng-Li.html',standalone)
}
