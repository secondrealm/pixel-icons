import {editorUI} from './editor-ui.mjs'
import {icons as drawings,colors} from './draw.mjs'
import {platforms} from './platforms.mjs'
import {deck,suits,ranks,legacyIds} from './cards.mjs'
import fs from 'node:fs'
import {pixelIcon, pixelNames, pixelVariants} from '../pixel-icons.mjs'
import {normalizeSearch,matchesSearch} from './aliases.mjs'
const read=p=>fs.readFileSync(p,'utf8')
const items=JSON.parse(read('icons.json'))
const groups=[...new Set(items.map(i=>i.category))]
const count=items.length+deck.length
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const font=fs.readFileSync('fonts/HelpMenuInk-Black.woff2').toString('base64')
const icon=(id,size=16)=>pixelIcon(id,{size})
const mark=icon('pc',96)
const logo=read('color/svg/pc.svg')
const part=(id,style)=>read(style+'/svg/'+id+'.svg')
const keywords=JSON.parse(read('source/keywords.json'))
const sections=[...new Map(items.map(t=>[t.section,t.category]))]
const owner=new Map(sections)
// No timestamps in the historical catalog. Use source order within release batches.
const added=new Map([...drawings.map(i=>i.name.toLowerCase().replaceAll(' ','-')),'suit-hearts',...deck.map(c=>c.id),'pepper',...platforms.map(i=>i.id)].map((id,i)=>[id,i]))
const meta=items.map(({id,name,category,section,related,recent})=>{
 const {emoji,names,terms}=keywords[id]
 const words=normalizeSearch([name,id,category,section,...related,...related.map(s=>owner.get(s)),...emoji,...names,terms].join(' '))
 return {id,name,category,section,related,recent,words,added:added.get(id)}
})
const tiles=groups.map((name,i)=>{
 const list=items.filter(t=>t.category===name)
 const parts=sections.filter(([,parent])=>parent===name).map(([label])=>{
  const icons=list.filter(t=>t.section===label)
  return `<section data-section="${escape(label)}"><h3>${escape(label)}<span>${icons.length}</span></h3><div class="tiles">${icons.map(t=>`<button data-id="${t.id}" aria-haspopup="dialog"><span class="art">${part(t.id,'color')}${part(t.id,'mono')}</span>${escape(t.name)}</button>`).join('')}</div></section>`
 }).join('')
 return `<div class="family" data-category="${escape(name)}"><h2><small>${String(i+1).padStart(2,'0')}</small>${escape(name)}<span>${list.length}</span></h2>${parts}</div>`
}).join('')
// One self-contained, scalable reference sheet.
const cols=16, W=1968
let y=164
let rows=''
for(const [label,parent] of sections){
 const name=parent+'  /  '+label
 const list=items.filter(t=>t.section===label)
 if(label===items.find(t=>t.id==="playing-cards").section)list.push(...deck)
 const h=46+Math.ceil(list.length/cols)*86
 rows+=`<path d="M32 ${y}H1936" stroke="#111" stroke-width="2"/><text x="36" y="${y+28}" font-family="Georgia,serif" font-size="24" font-weight="bold">${escape(name)}</text>`
 list.forEach((t,j)=>{
  const cx=84+120*(j%cols),top=y+44+86*Math.floor(j/cols)
  rows+=`<g transform="translate(${cx-24} ${top}) scale(3)" shape-rendering="crispEdges">${(t.rank?pixelIcon(t.id):part(t.id,'color')).replace(/^<svg[^>]*>/,'').slice(0,-6)}</g><text x="${cx}" y="${top+66}" text-anchor="middle" font-size="${t.name.length>13?12:14}">${escape(t.name)}</text>`
 })
 y+=h
}
const sheet=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${y+70}" viewBox="0 0 ${W} ${y+70}" font-family="Arial,sans-serif" fill="#111"><rect width="100%" height="100%" fill="#fffdf6"/><path d="M32 22H1936M32 28H1936M32 ${y}H1936M32 ${y+6}H1936" stroke="#111" stroke-width="3"/><g transform="translate(36 46) scale(6)" shape-rendering="crispEdges">${logo.slice(logo.indexOf('>')+1,-6)}</g><text x="158" y="116" font-family="Georgia,serif" font-size="78" font-weight="bold">Pixel Icons</text><text x="1934" y="105" font-size="28" text-anchor="end" font-family="monospace">V3.0  ·  ${count.toLocaleString('en-US')} ICONS  ·  ${groups.length} CATEGORIES  ·  16 × 16</text>${rows}<text x="32" y="${y+46}" font-size="20">Pixel Icons © 2026 Eric Rhodes (Second Realm)   ·   github.com/secondrealm/pixel-icons   ·   https://creativecommons.org/licenses/by/4.0/</text></svg>`
fs.writeFileSync('specimen.svg',sheet)
if(new Set([...pixelNames,...pixelVariants]).size!==count)throw Error('Stale module')
const mode=`<div class="mode" role="group" aria-label="Appearance"><button data-mode="color" aria-pressed="true">Color</button><button data-mode="mono" aria-pressed="false">Mono</button><button data-mode="invert" title="Invert monochrome" aria-pressed="false">Invert</button></div>`
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pixel Icons · 3.0</title>
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(logo)}">
<style>:root{--heart:url('data:image/svg+xml,${encodeURIComponent(part("heart","color"))}');--box:url('data:image/svg+xml,${encodeURIComponent(part("checkbox","color"))}');--check:url('data:image/svg+xml,${encodeURIComponent(part("checkbox-checked","color"))}')}
@font-face{font-family:Ink;src:url(data:font/woff2;base64,${font})}${read('source/gallery.css')}${read('source/editor.css')}</style>
<!-- ${read('LICENSES/MIT.txt')}\n${read('fonts/HelpMenuInk-OFL.txt').replaceAll('--','—')} -->
</head><body>
<header><span>16 × 16 pixels</span><span>${groups.length} categories</span><span>Version 3.0</span></header>
<div id="browse">
<div class="brand">${mark}<div><h1>Pixel Icons</h1><p>${count.toLocaleString('en-US')} little icons for the World Wide Web.</p></div></div>
<div class="edEntry"><button id="createIcon">${icon('pencil')} Create an icon</button><button id="myIcons" aria-pressed="false">${icon('folder')} My Icons <span>0</span></button></div>
<div class="tools"><div class="search">${icon('search',20)}<input type="search" aria-label="Search by name, keyword or emoji" placeholder="Name, keyword or emoji…" autocomplete="off"></div>
<div class="picker"><select aria-label="Category" id="category"><option value="">All categories</option>${groups.map(n=>'<option>'+escape(n)+'</option>').join('')}</select><span aria-hidden="true"></span></div>
<div class="picker"><select aria-label="Subcategory" id="subcategory" disabled><option value="">All subcategories</option></select><span aria-hidden="true"></span></div>${mode}</div>
<div class="displayTools">
<div class="switches" role="group" aria-label="Gallery view">${['grid','compact-grid','list'].map((v,i)=>'<button data-view="'+v+'" title="'+['Grid','Compact grid','List'][i]+'" aria-label="'+['Grid','Compact grid','List'][i]+'">'+icon(v)+'</button>').join('')}</div>
<label>Size <select id="density"><option value="small">Small</option><option value="medium" selected>Medium</option><option value="large">Large</option></select></label>
<label>Sort <select id="sort"><option value="category">Category</option><option value="name">A–Z</option><option value="newest">Newest</option></select></label>
<button id="library">${icon('folder')} Collections</button>
<button id="random">${icon('dice-5')} Random</button>
<button id="theme"><span>${icon('moon')}</span><span hidden>${icon('sun')}</span> <span>Dark</span></button>
</div>
<div id="activeList" hidden><strong></strong><button id="manage">Manage</button><button id="exitList">Show all</button></div>
<div class="rail"><div class="counts"><output aria-live="polite"></output><button id="reset" hidden>Reset</button></div>
<div class="collections" role="group" aria-label="Collection">
<button id="all" aria-pressed="true">All icons</button>
<button id="favorites" aria-pressed="false">${icon('heart')} Favorites <span id="favCount">0</span></button>
<button id="recent" aria-pressed="false">${icon('clock')} Recently added</button></div>
<button id="select" aria-pressed="false">${icon('checkbox-checked')} Select</button>
<button id="sheet">${icon('picture-frame')}Specimen sheet</button><button id="guide">${icon('terminal')}Use in code</button></div>
<div id="selection" hidden><span aria-live="polite" id="selectedCount"></span><button id="addAll">Select visible</button><button id="clear">Clear</button><button id="saveSelection">Save to collection</button><button id="review">${icon('zip')} Review ZIP</button><button id="done">Done</button></div>
<main><div class="tiles" id="sorted" hidden></div>${tiles}<div class="family" data-category="My Icons" hidden><h2>My Icons<span></span></h2><section data-section="Your designs"><h3>Your designs<span></span></h3><div class="tiles"></div></section></div><div id="empty" hidden>No matching icons. Try another name or reset the filters.</div></main>
<div id="shortcuts"><kbd>/</kbd> Search &nbsp; <kbd>← ↑ ↓ →</kbd> Browse &nbsp; <kbd>Enter</kbd> Open or select &nbsp; <kbd>F</kbd> Favorite &nbsp; <kbd>Esc</kbd> Close</div>
</div>
${editorUI(icon,colors)}
<footer><strong>Pixel Icons · 3.0</strong><a href="#top">Back to top ↑</a></footer>
<p class="credits"><a href="https://github.com/secondrealm/pixel-icons">Pixel Icons</a> © 2026 Eric Rhodes (Second Realm) · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Credit the artist and indicate changes. Code under MIT. Font under SIL OFL 1.1. Brand marks are unofficial and belong to their owners. <a href="https://github.com/secondrealm/pixel-icons/blob/main/LICENSE.md">Licensing</a></p>
<dialog aria-labelledby="title"><div class="bar"><span id="title"></span><button id="dismiss" aria-label="Close">${icon('close')}</button></div>
<div class="panel">
<div id="detail">
<div id="stepper"><button id="prev">${icon('back')} Prev</button><span></span><button id="next">Next ${icon('forward')}</button></div>
<div id="single"><button id="favorite" aria-pressed="false">${icon('heart')} <span>Favorite</span></button><button id="saveIcon">${icon("folder")} Collections</button><button id="collect" aria-pressed="false">${icon('zip')} <span>Add to ZIP</span></button></div>
<button id="editIcon">${icon('pencil')} <span>Edit this icon</span></button>
<div id="deckControls" hidden>
<div class="cardsRow">
<label>Suit<select id="suit">${suits.map((s,i)=>'<option value="'+s+'">'+'♠♥♦♣'[i]+' '+s[0].toUpperCase()+s.slice(1)+'</option>').join('')}</select></label>
<label>Rank<select id="rank"><option value="">Deck icon</option>${ranks.map(r=>'<option value="'+r+'">'+({A:'Ace',K:'King',Q:'Queen',J:'Jack'}[r]||r)+'</option>').join('')}</select></label>
</div>
<button id="deckZip">${icon('zip')} Download all 52 cards</button>
</div>
<div id="chosen"  hidden></div>
<div class="preview"><div id="large"></div><div class="options">${mode}
<label>Size <select id="size">${[16,24,32,48,64,128].map(n=>'<option value="'+n+'"'+(n===32?' selected':'')+'>'+n+' px</option>').join('')}</select></label>
<div id="actual"></div></div></div>
<div class="settings"><label for="background">Background</label>
<select id="background"><option value="transparent">Transparent</option><option value="white">White</option><option value="black">Black</option><option value="custom">Custom</option></select>
<input type="color" id="paper" aria-label="Custom background" value="#46bafb" hidden></div>
<div class="settings" id="inking" hidden><label for="ink">Ink</label><button id="inkReset">Reset</button><span id="hex"></span><input type="color" id="ink" aria-label="Ink color" value="#101010"></div>
<div class="hint">Background is preview only. Files stay transparent.</div>
<div class="downloads"><button id="svg">${icon('download')} SVG</button><button id="png">${icon('download')} PNG</button><button id="copyPng">Copy PNG</button><button id="copyLink">Copy link</button><button id="raw">Copy SVG</button><button id="uri">Copy URI</button></div>
<button id="bundle" class="module" hidden>${icon('zip')} Download ZIP</button>
</div>
<div id="intro"><p>Save the module next to your script. Import it in a JavaScript module to render an inline SVG by name. Add <code>&lt;span id="icon"&gt;&lt;/span&gt;</code> where the icon should go.</p></div>
<div id="related"><strong>Related icons</strong><div></div></div>
<div id="codeBlock"><div class="codeTitle"><strong>JavaScript</strong><button id="copy">Copy code</button></div>
<pre><code id="sample"></code></pre>
<button class="module">${icon('save')} Download pixel-icons.mjs</button></div>
<p class="fine">Credit Eric Rhodes (Second Realm) under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. <button id="credit">Copy credit</button></p>
<div role="status"></div>
</div></dialog>
<dialog id="folders" aria-labelledby="folderTitle">
<div class="bar"><span id="folderTitle">Collections</span><button id="closeFolders" aria-label="Close collections">${icon('close')}</button></div>
<div class="panel">
<p id="folderHint"></p>
<form id="newList"><input id="listName" aria-label="Collection name" placeholder="Collection name" required maxlength="48"><button>Create</button></form>
<div id="lists"></div><p id="listNotice" aria-live="polite"></p>
</div></dialog>
<script type="application/json" id="deckData">${JSON.stringify({legacyIds,cards:deck.map(c=>({...c,added:added.get(c.id),color:pixelIcon(c.id),mono:pixelIcon(c.id,{mono:true})}))})}</script>
<script type="application/json" id="records">${JSON.stringify(meta)}</script>
<script type="application/octet-stream" id="moduleData">${Buffer.from(read('pixel-icons.mjs')).toString('base64')}</script>
<script type="application/octet-stream" id="sheetData">${Buffer.from(sheet).toString('base64')}</script>
<script type="text/plain" id="unicode-license">${read('LICENSES/Unicode.txt')}</script>
<script>${normalizeSearch.toString()}
${matchesSearch.toString()}
${read('source/archive.js')}
${read('source/gallery-client.js')}
${read('source/editor.js')}</script></body></html>`
fs.writeFileSync('index.html',html)
