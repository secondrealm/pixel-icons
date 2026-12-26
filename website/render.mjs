import {readFileSync} from 'node:fs'
import {pixelNames,pixelVariants} from './public/pixel-icons.mjs'
import {header,page,resources} from './src/pages.mjs'
const read=(path)=>readFileSync(new URL(path,import.meta.url),'utf8')
const offline=read('public/pixel-icons.html')
const css=offline.split('<style>')[1].split('</style>')[0]
 +read('src/site.css')
const originalJS=offline.split('<script>')[1].split('const $=s=>document.querySelector(s)')[0]
if(originalJS.includes('</html>'))throw Error('Gallery template mismatch')
const app=originalJS+'\n'+read('src/gallery-client.js')+'\n'+read('src/editor.js')
const content=offline.slice(offline.indexOf('<div id="browse">'),offline.indexOf('<script type="application/octet-stream"'))
 .replace('https://github.com/secondrealm/pixel-icons/blob/main/LICENSE.md','/about#license')
 .replace('<footer>',resources+'<footer>')
const split=content.indexOf('<dialog')
const footer=content.slice(content.indexOf('<footer>'),split)
const gallery=content+'<script type="text/plain" id="unicode-license">'+read('public/LICENSES/Unicode.txt')+'</script><script defer src="/app.js"></script>'
const names=new Map(JSON.parse(offline.match(/id="records">([^<]+)/)[1]).map(r=>[r.id,r.name]))
const deck=JSON.parse(offline.split('id="deckData">')[1].split('</script>')[0])
for(const card of deck.cards)names.set(card.id,card.name)
const ids=new Set([...pixelNames,...pixelVariants,...Object.keys(deck.legacyIds)])
const titles={'/':'Pixel Icons · 1,100 icons and a 16×16 editor','/about':'About','/docs':'Docs','/collections':'Collections','/editor':'Pixel Editor','/my-icons':'My Icons'}
function documentFor(route){
 const [,,id]=route.split('/')
 const info=route==='/docs'||route==='/about'
 const error=route==='/404'
 const name=titles[route]||(error?'Page not found':route.startsWith('/editor/')?'Pixel Editor':names.get(id)||'Pixel Icons')
 const title=route==='/'?name:name+' · Pixel Icons'
 const description='Browse 1,100 pixel icons, draw your own on a 16 × 16 grid and download SVGs or transparent PNGs.'
 const nav=header(info?route:route.startsWith('/editor')?'/editor':route==='/collections'?route:'/')
 const staticBody=error?'<main class="infoMain"><h1>Page not found</h1><p><a href="/">Browse the gallery</a></p></main>':info?page(route,name):''
 const canonical='https://pixelicons.art'+route
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${description}"><link rel="canonical" href="${canonical}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:image" content="https://pixelicons.art/showcase.png"><meta property="og:url" content="${canonical}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/site.css">
<script>try{document.documentElement.classList.toggle('night',JSON.parse(localStorage.getItem('pixel-icons.gallery.v1'))?.night===true)}catch{}</script>
</head><body>${nav}${staticBody?staticBody+footer:gallery}</body></html>`
}
const types={html:'text/html',css:'text/css',js:'text/javascript',mjs:'text/javascript',svg:'image/svg+xml',png:'image/png',zip:'application/zip',md:'text/plain',txt:'text/plain'}
const files=new Map([['/app.js',Buffer.from(app)],['/site.css',Buffer.from(css)]])
for(const file of ['favicon.svg','pixel-icons.mjs','pixel-icons.html','specimen.svg','pixel-icons-assets-v3.0.0.zip','showcase.png','LICENSE.md','LICENSES/CC-BY-4.0.txt','LICENSES/Unicode.txt','LICENSES/MIT.txt','LICENSES/HelpMenuInk-OFL.txt']){
 files.set('/'+file,readFileSync(new URL('public/'+file,import.meta.url)))
}
export {files,documentFor,types,titles,ids}
