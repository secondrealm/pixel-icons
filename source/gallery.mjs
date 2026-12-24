import fs from 'node:fs'
import {icons} from './draw.mjs'
const dir='.'
const font=fs.readFileSync('fonts/HelpMenuInk-Black.woff2').toString('base64')
const tile=({name})=>{
 const id=name.toLowerCase().replaceAll(' ','-')
 const svg=style=>fs.readFileSync(dir+'/'+style+'/svg/'+id+'.svg','utf8')
 return '<button data-id="'+id+'" title="Download '+name+'"><span class="color">'+svg('color')+'</span><span class="mono">'+svg('mono')+'</span>'+name+'</button>'
}
const groups=[...new Set(icons.map(i=>i.group))]
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Pixel Icons</title>
<style>
@font-face{font-family:Ink;src:url(data:font/woff2;base64,${font})}*{box-sizing:border-box}body{background:#fffdf6;color:#101010;margin:0 auto;padding:24px 32px 16px;max-width:1160px;font:700 14px Menlo,monospace}
header,footer{display:flex;justify-content:space-between;align-items:center;border-top:6px double;border-bottom:1px solid;padding:10px 2px;text-transform:uppercase;letter-spacing:.04em}
.logo{display:flex;justify-content:center;gap:20px;align-items:center;padding:25px 0 28px}
.logo svg{width:112px;height:112px}
h1{font:900 80px/1 Ink,Georgia;margin:0;word-spacing:.04em}
p{font:bold italic 23px/1.2 Georgia;margin:4px 0 0;text-align:center}
section{display:grid;grid-template-columns:155px repeat(8,minmax(0,1fr));border-bottom:1px solid}
h2{overflow-wrap:anywhere;margin:0;display:flex;flex-direction:column;justify-content:center;gap:6px;font:bold 18px/1.1 Georgia}
h2 small{font:bold 12px Menlo,monospace;letter-spacing:.1em}
button{background:none;color:inherit;font:inherit;border:none;cursor:pointer}
section button{border-left:1px solid #b9b7ae;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:11px;font-size:12px;height:112px;padding:0}
section button:hover,section button:focus-visible{background:#ffeb88}
section svg{flex:none;display:block;width:48px;height:48px}
.mono,.bw .color{display:none}.bw .mono{display:block}
nav{background:#46bafb;padding:8px 10px;border-block:2px solid;display:flex;align-items:center;justify-content:space-between}
nav button[aria-pressed=true]{background:#111;color:white}
nav button,select{font:inherit;padding:4px 9px;border:1px solid #111;background:#fffdf6}
footer{border-bottom:5px double;border-top:none;padding:12px 0}
body.print nav{justify-content:center;height:42px;letter-spacing:.15em}
body.print nav:before{content:'64 ICONS   ·   8 COLLECTIONS   ·   16 × 16 PIXELS';white-space:pre}
body.print nav>*{display:none}
@media(max-width:1060px){section{grid-template-columns:repeat(8,minmax(0,1fr))}h2{grid-column:1/-1;flex-direction:row;align-items:center;padding:10px;background:#efeadd}section button{font-size:11px}h1{font-size:7vw}p{font-size:2.3vw}.logo svg{width:10vw;height:10vw}}
@media(max-width:850px){body{padding:12px;font-size:11px}header span:nth-child(2),nav span,footer span:last-child{display:none}section{grid-template-columns:repeat(4,1fr)}section button{font-size:clamp(9px,2.6vw,11px);height:96px;border-bottom:1px dotted #bbb}section svg{width:32px;height:32px}nav{flex-wrap:wrap;gap:6px}.logo{gap:8px}h1{font-size:8vw}p{font-size:3vw}}
.credits{margin:18px auto;text-align:center;font:15px/1.6 Georgia,serif}.credits a{color:inherit}.print .credits{display:none}
</style></head>
<body><header><span>16 × 16</span><span>Icon specimen</span><span>Volumes 01 + 02</span></header>
<div class="logo">${fs.readFileSync(dir+'/color/svg/norm.svg','utf8')}<div><h1>Pixel Icons</h1><p>128 little icons for the World Wide Web.</p></div></div>
<nav><div><button id="color" aria-pressed="true">Color</button> <button id="mono" aria-pressed="false">Mono</button></div><span>Click an icon to save it</span><select aria-label="Download format"><option value="svg">SVG</option><option value="16">16 px PNG</option><option value="32">32 px PNG</option><option value="64">64 px PNG</option></select></nav>
${groups.map((g,i)=>'<section><h2><small>'+String(i+1).padStart(2,'0')+'</small>'+g+'</h2>'+icons.filter(t=>t.group===g).map(tile).join('')+'</section>').join('')}
<footer><span>Pixel Icons · v0.2</span><span>Color + Monochrome</span><span>secondrealm/pixel-icons</span></footer>
<div class="credits"><a href="https://github.com/secondrealm/pixel-icons">Pixel Icons</a> © 2026 Eric Rhodes (Second Realm) · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Credit the artist and indicate changes. Code under MIT. Font under SIL OFL 1.1.</div>
<script>
const body=document.body
if(location.hash.startsWith('#print')){
 body.classList.add('print')
 const vol=location.hash.includes('2')?2:1
 document.querySelector('header span:last-child').textContent='Volume 0'+vol
 document.querySelector('p').textContent='64 little icons for the World Wide Web.'
 document.querySelectorAll('section').forEach((s,i)=>{if(Math.floor(i/8)!==vol-1)s.remove()})
}
if(location.hash.startsWith('#print')&&location.hash.endsWith('-mono'))body.classList.add('bw')
for(const btn of document.querySelectorAll('nav button'))btn.onclick=()=>{
 body.classList.toggle('bw',btn.id==='mono')
 for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-pressed',b===btn)
}
for(const btn of document.querySelectorAll('section button'))btn.onclick=()=>{
 const mode=body.classList.contains('bw')?'mono':'color',size=document.querySelector('select').value
 const svg=btn.querySelector('.'+mode+' svg').outerHTML
 const a=document.createElement('a')
 a.download=btn.dataset.id+'-'+mode+(size==='svg'?'.svg':'-'+size+'.png')
 a.href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
 if(size==='svg')return a.click()
 const img=new Image()
 img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=+size;const ctx=c.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.drawImage(img,0,0,+size,+size);a.href=c.toDataURL();a.click()}
 img.src=a.href
}
</script></body></html>`
const license=fs.readFileSync('fonts/HelpMenuInk-OFL.txt','utf8')
const mit=fs.readFileSync('LICENSES/MIT.txt','utf8')
const full=html.replace('</head>','<!-- Gallery software\n'+mit+'\nHelp Menu Ink Black font license\n'+license.replaceAll('--','—')+'--></head>')
fs.writeFileSync(dir+'/index.html',full)
