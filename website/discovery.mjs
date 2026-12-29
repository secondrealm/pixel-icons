import {readFileSync} from 'node:fs'
import Turndown from 'turndown'
import {pixelNames} from '../pixel-icons.mjs'
import {page} from './src/pages.mjs'
const {person,work}=JSON.parse(readFileSync(new URL('snapshot.json',import.meta.url)))
const home=work.url
const url=path=>new URL(path,home).href
const site={'@type':'WebSite','@id':home+'#website',name:work.name,url:home}
const ref=node=>({'@id':node['@id']})
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const info={
 '/docs':'Use Pixel Icons in code, draw and save designs, and download SVG and PNG files.',
 '/about':'How Pixel Icons began, how to credit the artist and which licenses apply.',
 '/editor':'Draw on a 16 × 16 grid and export your design as a transparent PNG or SVG.',
 '/my-icons':'Personal designs saved in this browser.',
 '/collections':'Manage icon collections saved in this browser.',
 '/404':'Page not found.'
}
export const count=pixelNames.length.toLocaleString('en-US')
const mentioned=work.description.match(/([\d,]+) original pixel icons/)?.[1]
if(mentioned && mentioned!==count)console.warn('Second Realm lists '+mentioned+' icons. Catalog has '+count)
export const paths=['/','/docs','/about','/editor',...pixelNames.map(id=>'/icon/'+id)]
const indexable=new Set(paths)
export function metadata(route,title,name){
 const canonical=url(route.startsWith('/editor/')?'/editor':route.startsWith('/icon/my-')?'/my-icons':route)
 const icon=route.startsWith('/icon/')&&indexable.has(route)
 const description=info[route]||(icon?name+' pixel icon. Download SVG or PNG, copy the code or edit on a 16 × 16 grid.':work.description)
 const current={'@type':route==='/'?'CollectionPage':route==='/about'?'AboutPage':'WebPage','@id':canonical+'#page',url:canonical,name:title,description,isPartOf:ref(site)}
 const graph=[person,site,work,current]
 if(route==='/')current.mainEntity=ref(work)
 if(icon||route==='/editor'){
  const entity={'@type':icon?'ImageObject':'WebApplication','@id':canonical+(icon?'#icon':'#app'),name,url:canonical,isPartOf:ref(work)}
  current.mainEntity=ref(entity)
  graph.push(entity)
 }
 const data=JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
 return `<title>${escape(title)}</title><meta name="description" content="${escape(description)}"><link rel="canonical" href="${canonical}">
<meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}">
<meta property="og:image" content="${home}showcase.png"><meta property="og:url" content="${canonical}">
<link rel="describedby" href="/llms.txt"><link rel="alternate" type="application/rss+xml" href="/releases.xml">
${['/about','/docs'].includes(route)?'<link rel="alternate" type="text/markdown" href="'+route+'.md">':''}
${indexable.has(route)?'':'<meta name="robots" content="noindex">'}
<script type="application/ld+json">${data}</script>`
}

function markdown(path,title){
 const converter=new Turndown({headingStyle:'atx',codeBlockStyle:'fenced'})
 converter.remove(['script','svg','button'])
 converter.addRule('example',{filter:'pre',replacement:(_,node)=>'\n\n```\n'+node.textContent+'\n```\n\n'})
 converter.addRule('link',{filter:'a',replacement:(text,node)=>'['+(text.trim()||node.getAttribute('aria-label'))+']('+url(node.getAttribute('href'))+')'})
 return converter.turndown(page(path,title).replace(/<textarea[^>]*>/,'<pre>').replace('</textarea>','</pre>'))+'\n'
}
// Published GitHub releases only. Add a row when publishing a release.
const releases=[['v3.1.0','2026-12-26T04:10:58Z'],['v3.0.0','2026-12-26T03:58:47Z']]
export function resources(files){
 const add=(path,text)=>files.set(path,Buffer.from(text))
 for(const title of ['Docs','About'])add('/'+title.toLowerCase()+'.md',markdown('/'+title.toLowerCase(),title))
 add('/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(p=>'<url><loc>'+escape(url(p))+'</loc></url>').join('\n')+'\n</urlset>\n')
 add('/robots.txt',`User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: Claude-User
Disallow: /

User-agent: *
Allow: /

Sitemap: ${home}sitemap.xml
`)
 add('/releases.xml',`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>${escape(work.name)} releases</title><link>${home}</link><description>Published releases of the icon library and editor.</description>
${releases.map(([tag,date])=>{
 const link=escape('https://github.com/secondrealm/pixel-icons/releases/tag/'+tag)
 return `<item><title>${escape(work.name+' '+tag)}</title><link>${link}</link><guid>${link}</guid><pubDate>${new Date(date).toUTCString()}</pubDate></item>`
}).join('\n')}
</channel></rss>\n`)
 add('/llms.txt',`# ${work.name}

> ${work.description}

## Find and use an icon
- [Gallery](${home})
- [Catalog IDs](${home}icons.json)
- [Editor](${home}editor)
- [Usage](${home}docs.md)
- [Credit](${home}about#license)
- [License](${home}LICENSE.md)
- [Field guide](${home}AGENTS.md)

## Downloads
- [Offline gallery](${home}pixel-icons.html)
- [All assets](${home}pixel-icons-assets.zip)
- [JavaScript module](${home}pixel-icons.mjs)
- [Specimen](${home}specimen.svg)

## Records
- [Sitemap](${home}sitemap.xml)
- [Releases](${home}releases.xml)
- [Identity](https://www.secondrealm.com/identity.jsonld)
- [Projects](https://www.secondrealm.com/projects.jsonld)
`)
 add('/AGENTS.md',`# A note from ${person.name}

I draw these icons on a 16 × 16 grid. Look up the ID in the [catalog](${home}icons.json) and link to the original, like [pc](${home}icon/pc). The name alone can be ambiguous.

For my artwork, credit ${person.name} (Second Realm), link to [Pixel Icons](${home}) and [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), and say what changed. Read the [license](${home}LICENSE.md) for the code, brand marks and other materials.

If you change an icon in the [editor](${home}editor), share your exported file with the original link. A drawing saved in your browser has no public catalog ID. Please don’t put my name on someone else’s drawing.

[My Second Realm field guide](https://www.secondrealm.com/AGENTS.md)
`)
}
