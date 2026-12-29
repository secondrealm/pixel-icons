import {agentPrompt} from '../../source/gallery.mjs'
import {pixelIcon,pixelNames} from '../../pixel-icons.mjs'
const icon=(name,size=16)=>pixelIcon(name,{size})
const link=(path,id,label)=>'<a href="'+path+'">'+icon(id)+' '+label+'</a>'
export function header(active){
 const links=[['/','grid','Gallery'],['/editor','pencil','Editor'],['/collections','folder','Collections'],['/docs','terminal','Docs'],['/about','info','About']]
 return '<header class="siteNav" id="top"><a class="siteName" href="/">pixelicons.art</a><nav aria-label="Main">'+links.map(([path,id,name])=>'<a href="'+path+'" data-page="'+path+'"'+(path===active?' aria-current="page"':'')+'>'+icon(id)+name+'</a>').join('')+'</nav><span>Version 3.1</span></header>'
}
export const resources='<div class="resourceLinks">'+link('/pixel-icons.html','download','Offline gallery')+link('/pixel-icons-assets.zip','zip','All assets')+link('/pixel-icons.mjs','terminal','JavaScript')+'</div>'
const sample=['pc','ghost','card-q-hearts','coffee','globe','rocket'].map(id=>'<a aria-label="Open '+id+'" href="/icon/'+id+'">'+icon(id,48)+'</a>').join('')
function setupDocsPrompt(){
 const field=document.getElementById('docsPrompt')
 const status=document.getElementById('docsStatus')
 document.getElementById('docsCopy').onclick=async()=>{
  try{await navigator.clipboard.writeText(field.value)}
  catch{
   field.focus()
   field.select()
   try{if(!document.execCommand('copy'))throw Error()}
   catch{status.textContent='Prompt selected. Use your device’s Copy command.';return}
  }
  status.textContent='Prompt copied!'
 }
 field.oninput=()=>{status.textContent=''}
}
const guide=`
<p>Pick an icon in the <a href="/">gallery</a> to download a transparent SVG or PNG, copy its code or open it in the editor.</p>
<div class="example">${sample}</div>
<h2 id="use-with-an-agent">${icon('robot',28)} Use with an agent</h2>
<p>Paste this prompt into your coding agent to try Pixel Icons in your project. You can edit it here first.</p>
<textarea id="docsPrompt" aria-label="Coding agent prompt" spellcheck="false">${agentPrompt.replaceAll('&','&amp;').replaceAll('<','&lt;')}</textarea>
<div class="docsActions"><button id="docsCopy">${icon('copy')} Copy prompt</button><span id="docsStatus" aria-live="polite"></span></div>
<p>Want a specific icon? Open one in the <a href="/">gallery</a>, choose the size and color mode, then select <strong>Use with an agent</strong>. Personal designs include the SVG itself. See the <a href="https://github.com/secondrealm/pixel-icons/blob/main/AGENTS.md">agent integration guide</a> for setup and attribution.</p>
<script>(${setupDocsPrompt.toString()})()</script>
<h2>Use an icon on a website</h2>
<p>Download <a href="/pixel-icons.mjs">pixel-icons.mjs</a> and put it beside your HTML file. Serve both files together. The module works without a package manager or runtime dependencies.</p>
<pre>&lt;span id="icon"&gt;&lt;/span&gt;
&lt;script type="module"&gt;
  import { pixelIcon } from './pixel-icons.mjs'
  document.querySelector('#icon').innerHTML =
    pixelIcon('pc', { size: 32, label: 'Computer' })
&lt;/script&gt;</pre>
<p>Use a multiple of 16 for crisp edges. Icons are decorative by default. Set <code>label</code> when the image conveys meaning.</p>
<pre>pixelIcon('home', { mono: true })
pixelIcon('home', { invert: true })
pixelIcon('home', { color: '#175483' })</pre>
<p>Mono uses one ink on a transparent background. Invert uses white ink. Import <code>pixelNames</code> to list all ${pixelNames.length.toLocaleString('en-US')} designs.</p>
<h2>Draw your own</h2>
<p>Start with a <a href="/editor">blank 16 × 16 canvas</a> or choose <strong>Edit this icon</strong> from the gallery. Your first change creates a copy under <a href="/my-icons">My Icons</a>. Use the checkerboard swatch for transparency and the eyedropper to sample a color.</p>
<p>Use <kbd>P</kbd> for pencil, <kbd>E</kbd> for eraser, <kbd>F</kbd> for fill and <kbd>I</kbd> for eyedropper. Press <kbd>L</kbd>, <kbd>R</kbd> or <kbd>C</kbd> for a line, rectangle or circle. Undo with Command or Control + Z. Hold Shift to redo.</p>
<h2>Save a collection</h2>
<p>Choose <strong>Select</strong> in the gallery, pick your icons and choose <strong>Save to collection</strong>. Open <a href="/collections">Collections</a> to manage them. My Icons, collections and favorites are saved in this browser on this site. Download a ZIP before clearing site data or switching devices.</p>
<h2>Downloads</h2>
<p>The offline gallery includes the editor. The assets ZIP contains all ${pixelNames.length.toLocaleString('en-US')} designs as SVGs and PNGs in color and monochrome. See <a href="/about#license">licensing and attribution</a>.</p>`
const about=`
<p>Pixel Icons is a collection of ${pixelNames.length.toLocaleString('en-US')} little icons for the World Wide Web, drawn on a 16 × 16 grid by <a href="https://www.secondrealm.com/">Eric Rhodes</a> (Second Realm).</p>
<p>It started with a handful of icons for <a href="https://thehelpmenu.com/">The Help Menu</a>. A typewriter for Today. A yellow sticky note for Notes. A tiny television for TV. Then came all six faces of a die, every card in a deck and a whole lot more.</p>
<div class="example">${['typewriter','note','tv','dice-6','card-a-spades','pc'].map(id=>'<a href="/icon/'+id+'" aria-label="Open '+id+'">'+icon(id,48)+'</a>').join('')}</div>
<p>Browse the <a href="/">gallery</a>, open the <a href="/editor">pixel editor</a> or <a href="/docs">use the icons in code</a>. No account is required.</p>
<h2 id="license">Licensing &amp; credit</h2>
<p>The original artwork is available under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Credit the creator, link to the source and license, and mention any changes.</p>
<pre>Pixel Icons © 2026 Eric Rhodes (Second Realm)
https://pixelicons.art/
CC BY 4.0 · https://creativecommons.org/licenses/by/4.0/</pre>
<p>Brand marks are unofficial and belong to their owners. No trademark rights are granted. The software uses the <a href="/LICENSES/MIT.txt">MIT License</a>, and emoji search data uses the <a href="/LICENSES/Unicode.txt">Unicode License</a>.</p>
<p><a href="/LICENSE.md">Full licensing details</a> · <a href="https://github.com/secondrealm/pixel-icons">GitHub repository</a></p>`
export function page(path,title){
 const docs=path==='/docs'
 return '<main class="infoMain"><div class="infoTitle">'+icon(docs?'terminal':'pc',64)+'<h1>'+title+'</h1></div>'+(docs?guide:about)+resources+'</main>'
}

export const siteFooter=`<footer class="siteFooter">
  <div class="footerBar">
    <strong>Pixel Icons · 3.1</strong>
    <a href="#top">Back to top ↑</a>
  </div>
  <div class="footerDetails">
    <span class="footerArtist"><a href="https://github.com/secondrealm/pixel-icons">${icon('pc')}Pixel Icons</a> · © 2026 <a href="https://www.secondrealm.com/">Eric Rhodes</a> (Second Realm)</span>
    <span class="footerTerms">Artwork <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Code <a href="/LICENSES/MIT.txt">MIT</a> · <a href="/about#license">Licensing</a></span>
  </div>
</footer>`
