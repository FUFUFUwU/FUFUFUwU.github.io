import { mkdir, readFile, writeFile } from 'node:fs/promises'

const base = 'https://fufufuwu.github.io'
const html = await readFile('dist/index.html', 'utf8')
const encode = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const locales = ['en', 'zh']
for (const locale of locales) {
  const { hero } = JSON.parse(await readFile('src/portfolio/' + locale + '.json','utf8'))
  const title = encode(hero.name + ' · ' + hero.tagline)
  const description = encode(hero.description)
  const url = base + '/' + locale + '/'
  const head = [
    '<title>' + title + '</title>',
    '<meta name="description" content="' + description + '">',
    '<link rel="canonical" href="' + url + '">',
    '<link rel="alternate" hreflang="zh-CN" href="' + base + '/zh/">',
    '<link rel="alternate" hreflang="en" href="' + base + '/en/">',
    '<link rel="alternate" hreflang="x-default" href="' + base + '/">',
    '<meta property="og:type" content="profile">',
    '<meta property="og:title" content="' + title + '">',
    '<meta property="og:description" content="' + description + '">',
    '<meta property="og:url" content="' + url + '">',
    '<meta property="og:image" content="' + base + '/share-' + locale + '.png">',
    '<meta name="twitter:card" content="summary_large_image">'
  ]
  const page = html.replace('lang="en"',locale==='zh'?'lang="zh-CN"':'lang="en"')
    .replace(/<title>.*?<\/title>/, () => head.join('\n    '))
  await mkdir('dist/'+locale,{recursive:true})
  await writeFile('dist/'+locale+'/index.html',page)
  if(locale==='en') await writeFile('dist/index.html',page)
}
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n')
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+
  locales.map(code=>'<url><loc>'+base+'/'+code+'/</loc></url>').join('')+'</urlset>\n')
await writeFile('dist/.nojekyll','')
