const offline=document.documentElement.hasAttribute('data-offline')
function currentPath(){
 if(!offline)return location.pathname
 return location.hash.startsWith('#/')?location.hash.slice(1):'/'
}
const routeURL=path=>offline?'#'+path:path
const replaceRoute=(state,title,path)=>history.replaceState(state,title,routeURL(path))
const pushRoute=(state,title,path)=>history.pushState(state,title,routeURL(path))
const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
const records=JSON.parse($('#records').textContent)
const canonicalId=id=>Object.hasOwn(legacyIds,id)?legacyIds[id]:id
const legacyIds=JSON.parse($('#legacyIds').textContent)
const buttons=new Map(all('.tiles button[data-id]').map(b=>[b.dataset.id,b]))
const tiles=records.map(t=>buttons.get(t.id))
const byId=new Map(tiles.map(tile=>[tile.dataset.id,tile]))
const field=$('input[type=search]'),category=$('#category'),dialog=$('dialog'),size=$('#size')
const favorites=new Set(),chosen=new Set()
const pressed=(id,value)=>$(id).setAttribute('aria-pressed',String(value))
const key='pixel-icons.favorites.v1'
const credit='Pixel Icons © 2026 Eric Rhodes (Second Realm) · https://github.com/secondrealm/pixel-icons · CC BY 4.0 https://creativecommons.org/licenses/by/4.0/'
let current=tiles[0],mode='color',onlyFavorites=false,onlyRecent=false,selecting=false,review=false,busy=false
try{
 for(const id of JSON.parse(localStorage.getItem(key)||'[]')){const stable=canonicalId(id);if(byId.has(stable))favorites.add(stable)}
}catch{}
const subcategory=$('#subcategory')
const families=all('.family')
const sections=all('section[data-section]')
const buckets=new Map(sections.map(s=>[s.dataset.section,s.querySelector('.tiles')]))
const parents=new Map(sections.map(s=>[s.dataset.section,s.closest('.family').dataset.category]))
const info=new Map(records.map(t=>[t.id,t]))
const storageKey='pixel-icons.gallery.v1',listKey='pixel-icons.collections.v1'
function loadLocal(key,defaultValue){
 try{return JSON.parse(localStorage.getItem(key))??defaultValue}catch{return defaultValue}
}
let activeList=null
const folders=$('#folders'),sort=$('#sort'),density=$('#density'),flat=$('#sorted')
const lists=new Map(),mine=new Map()
let onlyMine=false
const studio=$('#studio')
loadDesigns()
for(const list of [].concat(loadLocal(listKey,[]))){
 if(Array.isArray(list)&&typeof list[0]==='string'&&Array.isArray(list[1]))lists.set(list[0],new Set(list[1].map(canonicalId).filter(id=>byId.has(id))))
}
function visible(){return all('.tiles button[data-id]:not([hidden])')}

// Move the actual button for a cross-listing, keeping its listeners and selection.
function tileNode(id){const b=byId.get(id);return b.closest(".personalTile")||b}
function arrange(){
 const parent=category.value,child=subcategory.value
 if(sort.value!=='category'){
  const compare=(a,b)=>a.name.localeCompare(b.name,'en',{numeric:true})
  const order=sort.value==='name'?compare:(a,b)=>b.added-a.added||compare(a,b)
  flat.replaceChildren(...records.slice().sort(order).map(t=>tileNode(t.id)))
  return
 }
 const batches=new Map(sections.map(s=>[s.dataset.section,document.createDocumentFragment()]))
 for(const t of records){
  const target=child && t.related.includes(child) ? child :
    parent && t.category!==parent ? t.related.find(s=>parents.get(s)===parent) : null
  batches.get(target||t.section).append(tileNode(t.id))
 }
 for(const [label,items] of batches)buckets.get(label).append(items)
}
function filter(){
 document.body.classList.toggle('myView',onlyMine)
 if(!onlyMine&&studio.dataset.ready&&currentPath()==='/my-icons')replaceRoute(null,'','/')
 for(const select of [category,subcategory]){
  select.nextElementSibling.textContent=select.selectedOptions[0].textContent
 }
 const query=normalizeSearch(field.value).split(/\s+/)
 let count=0
 tiles.forEach((b,i)=>{
  const t=records[i]
  const saved=favorites.has(t.id)
  b.title=t.name
  const section=subcategory.value&&t.related.includes(subcategory.value)?subcategory.value:t.section
  b.hidden=Boolean((onlyMine&&!t.personal)||(t.personal&&!onlyMine&&!onlyFavorites&&!activeList)||(activeList&&!lists.get(activeList).has(t.id))||(onlyFavorites&&!saved)||(onlyRecent&&!t.recent)||
   (category.value&&parents.get(section)!==category.value&&!t.related.some(label=>parents.get(label)===category.value))||
   (subcategory.value&&section!==subcategory.value)||!matchesSearch(t,query))
  if(t.personal)b.parentElement.hidden=b.hidden
  b.classList.toggle('saved',saved)
  b.setAttribute('aria-label',t.name+(saved?', favorite':''))
  if(!b.hidden)count++
 })
 for(const section of sections){
  const n=section.querySelectorAll('button[data-id]:not([hidden])').length
  section.hidden=!n
  section.querySelector('h3 span').textContent=n
 }
 for(const family of families){
  const n=family.querySelectorAll('button[data-id]:not([hidden])').length
  family.hidden=!n
  family.querySelector('h2 span').textContent=n
 }
 flat.hidden=sort.value==='category'||!count
 $('#myIcons span').textContent=mine.size
 pressed('#myIcons',onlyMine)
 $('#random').disabled=!count
 $('#activeList').hidden=!activeList
 $('#activeList strong').textContent=activeList||''
 $('output').textContent=count.toLocaleString('en-US')+(count===1?' icon':' icons')
 $('#reset').hidden=!(field.value||category.value||onlyFavorites||onlyRecent||onlyMine||activeList)
 $('#empty').hidden=!!count
 $('#empty').textContent=onlyMine&&!mine.size?'Create an icon or edit a gallery icon to start your collection.':onlyFavorites&&!favorites.size?'Open an icon and choose Favorite to save it here.':'No matching icons. Try another name or reset the filters.'
 $('#favCount').textContent=favorites.size
 pressed('#all',!onlyFavorites&&!onlyRecent&&!onlyMine&&!activeList)
 pressed('#favorites',onlyFavorites)
 pressed('#recent',onlyRecent)
 $('#addAll').disabled=!count
}
function refilter(){
 filter()
 const y=$('header').offsetHeight+$('.brand').offsetHeight
 if(scrollY>y)scrollTo(0,y)
}
function populate(){
 subcategory.replaceChildren(new Option('All subcategories',''))
 for(const option of category.options){
  if(!option.value||(category.value&&option.value!==category.value))continue
  const group=category.value?subcategory:document.createElement('optgroup')
  if(group!==subcategory){
   group.label=option.textContent
   subcategory.append(group)
  }
  for(const [name,parent] of parents)if(parent===option.value)group.append(new Option(name,name))
 }
}
field.oninput=refilter
category.onchange=()=>{populate();arrange();refilter()}
subcategory.onchange=()=>{arrange();refilter()}
$('#reset').onclick=()=>{
 activeList=null;onlyMine=false
 field.value=category.value=''
 onlyFavorites=onlyRecent=false
 populate();arrange();filter();field.focus();scrollTo(0,0)
}
$('#all').onclick=()=>{activeList=null;onlyMine=false;onlyFavorites=onlyRecent=false;refilter()}
$('#favorites').onclick=()=>{onlyFavorites=!onlyFavorites;refilter()}
$('#recent').onclick=()=>{onlyRecent=!onlyRecent;refilter()}
function toggle(set,id){if(set.has(id))set.delete(id);else set.add(id)}
function toggleFavorite(tile){
 toggle(favorites,tile.dataset.id)
 filter()
 if(dialog.open)update()
 try{localStorage.setItem(key,JSON.stringify([...favorites]))}
 catch{$('#favCount').title='Storage unavailable. Saved for this session only.';if(dialog.open)$('[role=status]').textContent=$('#favCount').title}
}
$('#favorite').onclick=()=>toggleFavorite(current)
function syncSelection(){
 document.body.classList.toggle('selecting',selecting)
 $('#selection').hidden=!selecting
 pressed('#select',selecting)
 $('#selectedCount').textContent=chosen.size+' selected'
 $('#saveSelection').disabled=$('#review').disabled=$('#clear').disabled=!chosen.size
 $('#select').lastChild.textContent=selecting?' Selecting':chosen.size?' Select ('+chosen.size+')':' Select'
 for(const b of tiles){
  b.classList.toggle('picked',chosen.has(b.dataset.id))
  if(selecting){b.removeAttribute('aria-haspopup');b.setAttribute('aria-pressed',String(chosen.has(b.dataset.id)))}
  else{b.setAttribute('aria-haspopup','dialog');b.removeAttribute('aria-pressed')}
 }
}
$('#select').onclick=()=>{selecting=!selecting;syncSelection()}
$('#clear').onclick=()=>{chosen.clear();syncSelection()}
$('#addAll').onclick=()=>{for(const b of visible())chosen.add(b.dataset.id);syncSelection()}
$('#done').onclick=()=>{selecting=false;syncSelection()}
$('#collect').onclick=()=>{
 toggle(chosen,current.dataset.id)
 syncSelection()
 update()
 $('[role=status]').textContent=chosen.size?chosen.size+' selected. Use Select in the gallery to review your ZIP.':'Selection cleared.'
}
$('#review').onclick=()=>openPanel(byId.get(chosen.values().next().value),true)
function options(){return {n:Number(size.value),mode,ink:mode==='mono'?$('#ink').value:'#101010'}}
function graphic(n,tile=current,prefs=options()){
 const svg=tile.querySelectorAll('svg')[Number(prefs.mode!=='color')].cloneNode(true)
 svg.setAttribute('width',n)
 svg.setAttribute('height',n)
 if(prefs.mode!=='color')for(const path of svg.querySelectorAll('path')){
  path.setAttribute('fill',prefs.mode==='invert'?'#ffffff':prefs.ink)
 }
 return svg
}
function update(){
 document.body.classList.toggle('inverted',mode==='invert')
 document.body.classList.toggle('bw',mode!=='color')
 for(const b of all('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode))
 const id=current.dataset.id,prefs=options()
 document.body.style.setProperty('--ink-color',prefs.ink)
 $('#inking').hidden=mode!=='mono'
 $('#hex').textContent=prefs.ink.toUpperCase()
 $('#paper').hidden=$('#background').value!=='custom'
 const bg=$('#background').value
 for(const box of [$('#large'),$('#actual')]){
  box.style.background=bg==='transparent'?'':bg==='custom'?$('#paper').value:bg
 }
 $('#large').replaceChildren(graphic(128))
 $('#actual').replaceChildren(graphic(prefs.n))
 pressed('#favorite',favorites.has(id))
 $('#favorite span').textContent=favorites.has(id)?'Favorited':'Favorite'
 pressed('#collect',chosen.has(id))
 $('#collect span').textContent=chosen.has(id)?'Added to ZIP':'Add to ZIP'
 const extra=(prefs.ink!=='#101010'?", color: '"+prefs.ink+"'":mode!=='color'?', mono: true':'')+(mode==='invert'?', invert: true':'')
 $('#sample').textContent="import { pixelIcon } from './pixel-icons.mjs'\n\nconst svg = pixelIcon('"+id+"', {\n  size: "+size.value+extra+"\n})\nconst el = document.getElementById('icon')\nel.innerHTML = svg"
 $('[role=status]').textContent=''
 persist()
 const single=!review&&!$('#detail').hidden
 if($('#iconAI'))$('#iconAI').hidden=!single
 $('#stepper').hidden=$('#related').hidden=$('#editIcon').hidden=!single
 $('#editIcon span').textContent=mine.has(id)?'Edit my icon':'Edit this icon'
 $('#copyLink').hidden=mine.has(id)
 if(mine.has(id))$('#sample').textContent=standaloneCode(markup())
 if(single&&dialog.open)renderNavigation()
 if(review){
  $('#title').textContent='Your ZIP · '+chosen.size
  $('#chosen').replaceChildren(...[...chosen].map(name=>{
   const b=document.createElement('button')
   b.title='Remove '+name
   b.setAttribute('aria-label',b.title)
   b.append(graphic(32,byId.get(name)),document.createTextNode('×'))
   b.onclick=()=>{
    if(busy)return
    chosen.delete(name);syncSelection()
    if(!chosen.size)return dialog.close()
    current=byId.get(chosen.values().next().value)
    update()
   }
   return b
  }))
 }
}
function openPanel(tile,collection=false,fromURL=false){
 review=collection
 current=tile||byId.get('pc')
 $('#title').textContent=tile?tile.textContent:'Use in code'
 $('#detail').hidden=!tile
 $('#intro').hidden=!!tile
 $('#codeBlock').hidden=$('#single').hidden=$('.downloads').hidden=review
 $('#chosen').hidden=$('#bundle').hidden=!review
 if(tile&&!review){
  sequence=visible()
  if(!sequence.includes(tile))sequence=[...tiles]
  if(!fromURL)writeURL(tile,true)
  renderNavigation()
 }
 update()
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
const agent=$('#agent'),agentText=$('#agentText'),agentStatus=$('#agentStatus')
function showPrompt(single){
 const choice=$('#agentChoice')
 choice.hidden=!single
 let prompt=agentText.defaultValue
 if(single){
  const id=current.dataset.id,{n,ink}=options()
  const variant=mode==='invert'?'Inverted':mode==='color'?'Color':ink==='#101010'?'Mono':'Mono '+ink
  $('#agentChoice span').replaceChildren(graphic(32))
  $('#agentChoice span').style.background=mode==='invert'?'#222':'#fffdf6'
  $('#agentChoice strong').textContent=info.get(id).name+' · '+n+' px · '+variant
  if(mine.has(id)){
   prompt='Use this personal '+n+' px SVG in my project. Save it locally and preserve its colors, transparency and pixel edges. Ask before replacing existing icons. Check accessibility and contrast. This is a custom design, not a public library ID.\n\n'+markup()
  }else{
   const args={size:n}
   if(mode==='invert')args.invert=true
   else if(mode==='mono'&&ink!=='#101010')args.color=ink
   else if(mode==='mono')args.mono=true
   const example="pixelIcon('"+id+"', "+JSON.stringify(args)+")"
   prompt=prompt.replace('Show me one example using the 32 px PC icon.', 'Use this exact icon and keep its background transparent: '+example+'.')
  }
 }
 agentText.value=prompt
 agentStatus.textContent=''
 agent.showModal()
 agent.scrollTop=agentText.scrollTop=0
}
if(agent){
$('#useAI').onclick=()=>showPrompt(false)
$('#iconAI').onclick=()=>showPrompt(true)
$('#closeAI').onclick=()=>agent.close()
$('#copyAI').onclick=async()=>{
 try{await navigator.clipboard.writeText(agentText.value)}
 catch{
  agentText.focus()
  agentText.select()
  try{if(!document.execCommand('copy'))throw Error()}
  catch{agentStatus.textContent='Prompt selected. Use your device’s Copy command.';return}
 }
 agentStatus.textContent='Prompt copied!'
}
agentText.oninput=()=>{agentStatus.textContent=''}
}
$('#guide').onclick=()=>openPanel()
$('#dismiss').onclick=()=>dialog.close()
dialog.onclose=()=>{
 if(dialog.open||!studio.hidden)return
 review=false
 if(currentPath().startsWith('/icon/')){
  if(history.state?.iconEntry)history.back()
  else replaceRoute(null,'','/')
 }
 syncNav()
 if(current.hidden)field.focus()
}
dialog.onclick=e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}
function bindTile(tile){tile.onclick=()=>{
 if(!selecting)return openPanel(tile)
 toggle(chosen,tile.dataset.id);syncSelection()
}}
for(const tile of tiles)bindTile(tile)
for(const b of all('[data-mode]'))b.onclick=()=>{mode=b.dataset.mode;update()}
size.onchange=$('#background').onchange=$('#paper').oninput=$('#ink').oninput=update
$('#inkReset').onclick=()=>{$('#ink').value='#101010';update()}

function save(name,blob){
 const a=document.createElement('a')
 a.download=name
 a.href=URL.createObjectURL(blob)
 document.body.append(a)
 a.click()
 a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function downloadFile(href){
 if(offline){
  const data=$('script[data-file="'+href+'"]').textContent
  const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0))
  return save(href.split('/').pop(),new Blob([bytes],{type:'application/octet-stream'}))
 }
 const a=document.createElement('a')
 a.href=href
 a.download=''
 a.click()
}
$('#sheet').onclick=()=>downloadFile('/specimen.svg')
$('#codeBlock button.module').onclick=()=>downloadFile('/pixel-icons.mjs')
function markup(tile=current,prefs=options()){
 return new XMLSerializer().serializeToString(graphic(prefs.n,tile,prefs))
}
const uri=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
const filename=()=>current.dataset.id+'-'+mode+'-'+size.value
$('#svg').onclick=()=>save(filename()+'.svg',new Blob([markup()],{type:'image/svg+xml'}))
async function png(svg,n){
 const image=new Image()
 image.src=uri(svg)
 await image.decode()
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=n
 const ctx=canvas.getContext('2d')
 ctx.imageSmoothingEnabled=false
 ctx.drawImage(image,0,0,n,n)
 return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('PNG encoding failed')),'image/png'))
}
$('#png').onclick=async()=>{
 const name=filename()+'.png'
 try{save(name,await png(markup(),Number(size.value)))}
 catch{$('[role=status]').textContent='Could not create PNG. Try SVG.'}
}
$('#bundle').onclick=()=>makeZip($('#bundle'),[...chosen])
async function makeZip(button,ids){
 if(busy)return
 const prefs=options(),encode=new TextEncoder()
 const status=$('[role=status]')
 const custom=prefs.ink!=='#101010'
 const entries=[['CREDIT.txt',encode.encode(credit+(ids.some(id=>info.get(id)?.category==='Social & Platforms')?'\nBrand marks belong to their owners. No trademark rights are granted.':'')+(prefs.mode==='invert'?' · Inverted':'')+'\n'+(custom?'Recolored to '+prefs.ink+'.':'')+'\n')]]
 busy=button.disabled=true
 try{
  let i=0
  for(const id of ids){
   status.textContent='Preparing '+(++i)+' of '+ids.length
   const svg=markup(byId.get(id),prefs)
   const image=await png(svg,prefs.n)
   entries.push(['svg/'+id+'.svg',encode.encode(svg)],['png-'+prefs.n+'/'+id+'.png',new Uint8Array(await image.arrayBuffer())])
  }
  save('pixel-icons-'+prefs.mode+'-'+prefs.n+'.zip',collectionZip(entries))
  status.textContent='ZIP ready · '+ids.length+' icons'
 }catch{status.textContent='ZIP could not be created. Your selection is saved for this session.'}
 finally{busy=button.disabled=false}
}
async function copy(value){
 const status=$('[role=status]')
 try{await navigator.clipboard.writeText(value)}
 catch{
  const box=document.createElement('textarea')
  box.value=value
  dialog.append(box)
  box.select()
  try{if(!document.execCommand('copy'))throw Error()}catch{status.textContent='Select and copy the text below.';return}
  box.remove()
 }
 status.textContent='Copied!'
}
$('#copy').onclick=()=>copy($('#sample').textContent)
$('#raw').onclick=()=>copy(markup())
$('#uri').onclick=()=>copy(uri(markup()))
$('#credit').onclick=()=>copy(credit+(mode==='invert'?' · Inverted':'')+(options().ink==='#101010'?'':' · Recolored to '+options().ink))

document.addEventListener('keydown',event=>{
 if(offline&&$('#offlineGallery').hidden)return
 if(!studio.hidden||folders.open||agent?.open||dialog.open||event.altKey||event.metaKey||event.ctrlKey||event.isComposing)return
 const key=event.key,target=event.target
 if(key==='Escape'){
  if(selecting){selecting=false;syncSelection()}
  else if(field.value){field.value='';refilter()}
  else if(target===field)field.blur()
  else if(category.value||onlyFavorites||onlyRecent||onlyMine||activeList)$('#reset').click()
  return
 }
 if(target===field&&['ArrowDown','Enter'].includes(key)){
  event.preventDefault();visible()[0]?.focus();return
 }
 if(target.matches('input,select,textarea'))return
 if(key==='/'){event.preventDefault();field.focus();field.select();return}
 if(!target.matches('.tiles button[data-id]'))return
 const shown=visible(),i=shown.indexOf(target)
 if(key.toLowerCase()==='f'){
  event.preventDefault();if(!event.repeat)toggleFavorite(target)
  if(target.hidden)(visible()[i]||visible().at(-1)||field).focus()
  return
 }
 if(!key.startsWith('Arrow'))return
 event.preventDefault()
 let next
 if(key==='ArrowRight'||key==='ArrowLeft')next=shown[i+(key==='ArrowRight'?1:-1)]
 else{
  const y=target.getBoundingClientRect().top,x=target.getBoundingClientRect().left
  const candidates=key==='ArrowDown'?shown.slice(i+1):shown.slice(0,i).reverse()
  let row,distance=Infinity
  for(const b of candidates){
   const r=b.getBoundingClientRect()
   if(r.top===y)continue
   if(row===undefined)row=r.top
   if(r.top!==row)break
   if(Math.abs(r.left-x)<distance){distance=Math.abs(r.left-x);next=b}
  }
 }
 next?.focus()
})

// Appearance and browsing preferences stay on this device.
const root=document.documentElement
let view='grid',night=false
const mobileGallery=matchMedia('(max-width: 800px)')
let chosenDensity=null
function defaultDensity(){
 return mobileGallery.matches?'medium':'small'
}
const settings=[sort,size,$('#background'),$('#ink'),$('#paper')]
function persist(){
 const prefs={view,night,mode}
 if(chosenDensity)Object.assign(prefs,{density:chosenDensity,manualDensity:true})
 for(const control of settings)prefs[control.id]=control.value
 try{localStorage.setItem(storageKey,JSON.stringify(prefs))}catch{}
}
function appearance(){
 root.dataset.view=view
 root.dataset.density=density.value
 root.classList.toggle('night',night)
 const theme=$('#theme')
 theme.firstElementChild.hidden=night
 theme.children[1].hidden=!night
 theme.lastElementChild.textContent=night?'Light':'Dark'
 theme.title=night?'Switch to light mode':'Switch to dark mode'
 for(const b of all('[data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===view))
 persist()
}
for(const b of all('[data-view]'))b.onclick=()=>{view=b.dataset.view;appearance()}
density.onchange=()=>{chosenDensity=density.value;appearance()}
mobileGallery.addEventListener('change',()=>{
 if(chosenDensity)return
 density.value=defaultDensity()
 root.dataset.density=density.value
})
sort.onchange=()=>{arrange();refilter();persist()}
$('#theme').onclick=()=>{night=!night;appearance()}

// One history entry per picker session, even after stepping through a dozen icons.
let sequence=[]
const iconPath=b=>'/icon/'+b.dataset.id
function writeURL(tile,push){
 const hash=iconPath(tile)
 if(currentPath()===hash)return
 if(push)pushRoute({iconEntry:true},'',hash)
 else replaceRoute(history.state,'',hash)
}
function syncNav(){
 const route=currentPath()
 if(offline){
  const info=route==='/about/license'?'/about':route
  const reading=info==='/docs'||info==='/about'
  $('#offlineGallery').hidden=reading
  for(const section of all('[data-info]'))section.hidden=section.dataset.info!==info
  if(reading){
   document.title=(info==='/docs'?'Docs':'About')+' · Pixel Icons'
   for(const a of all('.siteNav [data-page]'))a.dataset.page===info?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')
   return
  }
 }
 const page=route.startsWith('/editor')?'/editor':route==='/collections'?route:'/'
 for(const a of all('.siteNav [data-page]')){
  if(a.dataset.page===page)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
 document.title=page==='/editor'?'Pixel Editor · Pixel Icons':page==='/collections'?'Collections · Pixel Icons':route==='/my-icons'?'My Icons · Pixel Icons':`Pixel Icons · ${records.length.toLocaleString('en-US')} icons and a 16×16 editor`
}
function readURL(){
 if(/^#(icon|editor)\/[a-z0-9-]+$|^#my-icons$/.test(location.hash)){
  replaceRoute(null,'','/'+location.hash.slice(1))
 }
 const path=currentPath()
 syncNav()
 if(folders.open&&path!=='/collections')folders.close()
 if(path==='/editor'||path.startsWith('/editor/'))return openEditor(path.slice(8)||'blank')
 if(!studio.hidden)hideEditor()
 if(path==='/my-icons')showMine()
 const tile=path.startsWith('/icon/')&&byId.get(canonicalId(path.slice(6)))
 if(tile){
  writeURL(tile,false)
  openPanel(tile,false,true)
 }else{
  if(dialog.open)dialog.close()
  if(path==='/collections'&&!folders.open)openLists()
  if(path.startsWith('/icon/'))replaceRoute(null,'','/')
 }
}
window.addEventListener('popstate',readURL)
if(offline){
 document.addEventListener('click',event=>{
  const a=event.target.closest('a')
  if(!a||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
  if(a.dataset.download){event.preventDefault();downloadFile(a.dataset.download);return}
  const href=a.getAttribute('href')
  if(href==='#top'){event.preventDefault();scrollTo(0,0);return}
  if(!href?.startsWith('#/'))return
  event.preventDefault()
  const to=href.slice(1)
  if(to==='/')$('#all').click()
  pushRoute(null,'',to)
  readURL()
  if(to==='/about/license')$('#license').scrollIntoView()
  else scrollTo(0,0)
 })
}
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#icon/')||location.hash.startsWith('#editor/'))readURL()})
function navigate(tile){
 if(!tile)return
 if(!sequence.includes(tile))sequence=all('.tiles button[data-id]')
 current=tile
 $('#title').textContent=tile.textContent
 writeURL(tile,false)
 update()
 dialog.scrollTop=0
}
function step(dir){
 const i=sequence.indexOf(current)
 if(i>=0)navigate(sequence[i+dir])
}
$('#prev').onclick=()=>step(-1)
$('#next').onclick=()=>step(1)
dialog.addEventListener('keydown',e=>{
 if($('#stepper').hidden||e.target.matches('input,select,textarea')||e.altKey||e.metaKey||e.ctrlKey)return
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault()
  step(e.key==='ArrowLeft'?-1:1)
 }
})
$('#random').onclick=()=>{
 const pool=visible()
 if(pool.length)openPanel(pool[Math.floor(Math.random()*pool.length)])
}
function renderNavigation(){
 const t=info.get(current.dataset.id)
 $('#title').setAttribute('aria-live','polite')
 document.title=t.name+' · Pixel Icons'
 const index=sequence.indexOf(current)
 $('#prev').disabled=index<=0
 $('#next').disabled=index<0||index>=sequence.length-1
 $('#stepper span').textContent=(index+1)+' / '+sequence.length
 const candidates=records.filter(a=>a!==t&&(a.section===t.section||a.related.includes(t.section)||t.related.includes(a.section)))
 const words=t.name.toLowerCase().split(' ')
 function score(a){
  return (a.section===t.section?5:0)+
   a.name.toLowerCase().split(' ').filter(w=>words.includes(w)).length*8
 }
 const neighbors=candidates.sort((a,b)=>score(b)-score(a)||Math.abs(a.added-t.added)-Math.abs(b.added-t.added)).slice(0,4)
 $('#related').hidden=!neighbors.length
 $('#related div').replaceChildren(...neighbors.map(r=>{
  const button=document.createElement('button')
  const b=byId.get(r.id)
  button.append(graphic(32,b),r.name)
  button.onclick=()=>{
   navigate(b)
   $('#dismiss').focus({preventScroll:true})
  }
  return button
 }))
}
$('#copyLink').onclick=()=>copy((offline?'https://pixelicons.art':location.origin)+iconPath(current))
$('#copyPng').onclick=async()=>{
 const status=$('[role=status]')
 try{
  if(!navigator.clipboard?.write||!window.ClipboardItem)throw Error()
  const data=png(markup(),Number(size.value))
  await navigator.clipboard.write([new ClipboardItem({'image/png':data})])
  status.textContent='PNG copied!'
 }catch{status.textContent='Clipboard unavailable. Use PNG to download the image.'}
}

// Collections contain stable names only. Save them separately from the ZIP selection.
let pending=[]
function storeLists(){
 try{
  localStorage.setItem(listKey,JSON.stringify([...lists].map(([name,ids])=>[name,[...ids]])))
 }catch{$('#listNotice').textContent='Storage unavailable. Changes will last for this session only.'}
 filter()
}
function openLists(ids=[]){
 pending=ids
 $('#folderTitle').textContent=ids.length?'Save to collection':'Collections'
 $('#folderHint').textContent=ids.length?(ids.length===1?info.get(ids[0]).name:ids.length+' selected icons'):'Saved in this browser. Use Select or open an icon to add it.'
 $('#listNotice').textContent=''
 $('#listName').value=''
 drawLists()
 folders.showModal()
}
function drawLists(){
 const panel=$('#lists')
 panel.replaceChildren()
 for(const [name,ids] of lists){
  const row=document.createElement('div')
  const action=(text,handler)=>{
   const b=document.createElement('button')
   b.textContent=text
   b.onclick=handler
   row.append(b)
   return b
  }
  const label=document.createElement('strong')
  label.textContent=name+' ('+ids.size+')'
  row.append(label)
  if(pending.length){
   const has=pending.every(id=>ids.has(id))
   action(has?'Remove':'Add',()=>{
    for(const id of pending)has?ids.delete(id):ids.add(id)
    $('#listNotice').textContent=(has?'Removed from ':'Saved to ')+name
    storeLists();drawLists()
   }).setAttribute('aria-label',(has?'Remove from ':'Add to ')+name)
  }else{
   action('View',()=>showList(name))
   action('Rename',()=>{
    const next=prompt('Collection name',name)?.trim()
    if(!next||next===name)return
    if(next.length>48||lists.has(next))return $('#listNotice').textContent='Choose a unique name up to 48 characters.'
    lists.delete(name);lists.set(next,ids)
    if(activeList===name)activeList=next
    storeLists();drawLists()
   })
   action('Delete',()=>{
    if(!confirm('Delete “'+name+'” from this browser? The icons will stay in the gallery.'))return
    if(activeList===name)activeList=null
    lists.delete(name);storeLists();drawLists()
   })
  }
  panel.append(row)
 }
}
function showList(name){
 folders.close()
 onlyMine=false
 activeList=name
 onlyRecent=onlyFavorites=false
 field.value=category.value=''
 populate();arrange();refilter()
}
$('#newList').onsubmit=e=>{
 e.preventDefault()
 const input=$('#listName'),name=input.value.trim()
 if(!name||lists.has(name))return $('#listNotice').textContent='Enter a unique collection name.'
 lists.set(name,new Set(pending))
 input.value=''
 $('#listNotice').textContent=(pending.length?'Saved to ':'Created ')+name
 storeLists();drawLists()
}
$('#library').onclick=$('#manage').onclick=()=>{
 pushRoute({collection:true},'','/collections')
 syncNav();openLists()
}
folders.addEventListener('close',()=>{
 if(currentPath()!=='/collections')return
 if(history.state?.collection)history.back()
 else replaceRoute(null,'','/')
 syncNav()
})
$('#closeFolders').onclick=()=>folders.close()
$('#exitList').onclick=()=>{activeList=null;refilter()}
$('#saveSelection').onclick=()=>openLists([...chosen])
$('#saveIcon').onclick=()=>openLists([current.dataset.id])

const initial=loadLocal(storageKey,{})
if(['grid','compact-grid','list'].includes(initial.view))view=initial.view
if(['color','mono','invert'].includes(initial.mode))mode=initial.mode
night=initial.night===true
// Earlier versions saved Medium on every visit, even without a selection.
if(['small','large'].includes(initial.density)||(initial.manualDensity&&initial.density==='medium')){
 chosenDensity=initial.density
}
density.value=chosenDensity||defaultDensity()
for(const control of settings){
 const value=initial[control.id]
 if(control.type==='color'?/^#[0-9a-f]{6}$/i.test(value):[...control.options].some(o=>o.value===value))control.value=value
}
populate()
appearance()
if(sort.value!=='category')arrange()
filter()
syncSelection()
update()
