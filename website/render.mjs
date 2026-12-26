import {readFileSync} from 'node:fs'
import {pixelNames,pixelVariants} from '../pixel-icons.mjs'
import {header,page,resources,siteFooter} from './src/pages.mjs'
const read=(path)=>readFileSync(new URL(path,import.meta.url),'utf8')
import {galleryMarkup,galleryCss,helpers,sheet} from '../source/gallery.mjs'
const css=galleryCss+'\n'+read('src/site.css')
const app=[helpers,read('src/gallery-client.js'),read('src/editor.js')].join('\n')
const footer=siteFooter
const content=galleryMarkup(resources+footer)
const gallery=content+'<script type="text/plain" id="unicode-license">'+read('public/LICENSES/Unicode.txt')+'</script><script defer src="/app.js"></script>'
const names=new Map(JSON.parse(content.match(/id="records">([^<]+)/)[1]).map(r=>[r.id,r.name]))
const deck=JSON.parse(content.split('id="deckData">')[1].split('</script>')[0])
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
for(const file of ['favicon.svg','pixel-icons-assets.zip','pixel-icons-assets-v3.0.0.zip','showcase.png','LICENSE.md','LICENSES/CC-BY-4.0.txt','LICENSES/Unicode.txt','LICENSES/MIT.txt','LICENSES/HelpMenuInk-OFL.txt']){
 files.set('/'+file,readFileSync(new URL('public/'+file,import.meta.url)))
}
files.set('/pixel-icons.mjs',Buffer.from(read('../pixel-icons.mjs')))
files.set('/specimen.svg',Buffer.from(sheet))
files.set('/pixel-icons.html',Buffer.from(offlinePage()))

function offlinePage(){
 const embedded=['/pixel-icons.mjs','/specimen.svg','/pixel-icons-assets.zip','/LICENSE.md','/LICENSES/MIT.txt','/LICENSES/Unicode.txt']
 const assets=embedded.map(path=>`<script type="application/octet-stream" data-file="${path}">${files.get(path).toString('base64')}</script>`).join('')
 const info=['/docs','/about'].map(path=>`<section hidden data-info="${path}">${page(path,titles[path])}${footer}</section>`).join('')
 const body=header('/')+'<div id="offlineGallery">'+content+'</div>'+info
 const linked=body.replaceAll('href="/pixel-icons.html"','href="https://pixelicons.art/"').replaceAll('Offline gallery</a>','Website</a>')
  .replace(/href="(\/[^"]*)"/g,(_,path)=>embedded.includes(path)?`href="#download" data-download="${path}"`:`href="#${path.replace('#license','/license')}"`)
 const favicon=files.get('/favicon.svg').toString('base64')
 return `<!doctype html><html lang="en" data-offline><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pixel Icons</title><link rel="icon" href="data:image/svg+xml;base64,${favicon}">
<style>${css}</style></head><body>${linked}${assets}
<script>${app.replaceAll('</script','<\\/script')}</script></body></html>`
}
export {files,documentFor,types,titles,ids}
