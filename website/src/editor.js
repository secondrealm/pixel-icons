// Custom drawings live on this browser only. Keep the library module immutable.
function validColor(value){
 return typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value)
}
function makeSVG(cells,n=16,mono=false){
 const paths=new Map()
 // Personal drawings have no hand-authored mono version. Keep the dark pixels
 // on multicolor artwork and preserve single-color silhouettes at any brightness.
 const luminance=c=>[.2126,.7152,.0722].reduce((n,w,i)=>n+w*parseInt(c.slice(i*2+1,i*2+3),16),0)
 const tones=mono?[...new Set(cells.filter(Boolean))].map(luminance):[]
 const cutoff=tones.length>1?(Math.min(...tones)+Math.max(...tones))/2:256
 for(let i=0;i<256;){
  const x=i%16,y=i>>4,c=cells[i]
  let width=1
  while(x+width<16&&cells[i+width]===c)width++
  if(c&&validColor(c)&&(!mono||luminance(c)<=cutoff)){
   const ink=mono?'#101010':c
   paths.set(ink,(paths.get(ink)||'')+'M'+x+' '+y+'h'+width+'v1h-'+width+'z')
  }
  i+=width
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'" height="'+n+'" viewBox="0 0 16 16" shape-rendering="crispEdges">'+
 [...paths].map(([color,d])=>'<path fill="'+color+'" d="'+d+'"/>').join('')+'</svg>'
}
function standaloneCode(svg){
 return 'const icon = '+JSON.stringify(svg)+';\nconst el = document.querySelector("#icon");\nel.innerHTML = icon;'
}
function loadDesigns(){
 for(const key of designKeys()){
  const d=loadLocal(key,null)
  if(!d||!/^my-[a-z0-9-]+$/.test(d.id)||key!=='pixel-icons.design.'+d.id||typeof d.name!=='string'||!Array.isArray(d.cells)||d.cells.length!==256||!d.cells.every(c=>c===''||validColor(c)))continue
  registerDesign(d)
 }
}
function designKeys(){
 try{return Object.keys(localStorage).filter(k=>k.startsWith('pixel-icons.design.'))}catch{return []}
}
function registerDesign(d){
 mine.set(d.id,d)
 let b=byId.get(d.id)
 if(!b){
  b=document.createElement('button')
  b.dataset.id=d.id
  b.setAttribute('aria-haspopup','dialog')
  const t={id:d.id,personal:true,category:'My Icons',section:'Your designs',related:[],recent:false}
  records.push(t);tiles.push(b);byId.set(d.id,b);buttons.set(d.id,b);info.set(d.id,t)
  const wrap=document.createElement('div')
  wrap.className='personalTile'
  wrap.append(b)
  for(const [label,icon] of [['Edit','pencil'],['Delete','trash']]){
   const action=document.createElement('button')
   action.className='designAction'
   action.type='button'
   action.dataset.action=label
   action.append(byId.get(icon).querySelector('.art svg').cloneNode(true))
   action.onclick=()=>{
    if(label==='Edit')return goEditor(d.id)
    const i=visible().indexOf(b)
    if(!deleteDesign(d.id))return
    filter();syncSelection()
    const remaining=visible()
    const next=remaining[i]||remaining.at(-1)
    ;(next||$('#createIcon')).focus()
   }
   wrap.append(action)
  }
  buckets.get(t.section).append(wrap)
  bindTile(b)
 }
 Object.assign(info.get(d.id),{name:d.name,added:d.updated,words:normalizeSearch(d.name+' my icons '+(d.source||''))})
 const art=document.createElement('span')
 art.className='art'
 art.innerHTML=makeSVG(d.cells)+makeSVG(d.cells,16,true)
 b.replaceChildren(art,d.name)
 for(const a of b.parentElement.querySelectorAll('.designAction')){
  a.title=a.dataset.action+' '+d.name
  a.setAttribute('aria-label',a.title)
 }
}
function showMine(){
 if(location.pathname!=='/my-icons')history.replaceState(null,'','/my-icons')
 syncNav()
 onlyMine=true;activeList=null;onlyFavorites=onlyRecent=false
 category.value=field.value=''
 populate();arrange();filter();scrollTo(0,0)
}
const edCanvas=$('#edCanvas'),edName=$('#edName'),board=$('.edBoard')
const edCtx=edCanvas.getContext('2d')
const previewContexts=all('.edPreviews canvas,#tinyPreview').map(c=>c.getContext('2d'))
const edSizes=[50,75,100,125,150,200]
let design=null,cells=[],past=[],future=[],stroke=null,paint='#101010',tool='pencil',zoom=2,loadNumber=0
let recentPaint=[].concat(loadLocal('pixel-icons.colors',[])).filter(validColor).slice(0,8)
function blank(){return Array(256).fill('')}
function generatedId(){return 'my-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10)}
async function pixelsOf(tile){
 const image=new Image()
 image.src=uri(markup(tile,{mode:'color',n:16}))
 await image.decode()
 const sample=document.createElement('canvas')
 sample.width=sample.height=16
 const ctx=sample.getContext('2d')
 ctx.drawImage(image,0,0)
 const bytes=ctx.getImageData(0,0,16,16).data
 return blank().map((_,i)=>bytes[4*i+3]?'#'+[0,1,2].map(n=>bytes[4*i+n].toString(16).padStart(2,'0')).join(''):'')
}
function remember(){
 if(!design)return false
 const d={...design,name:edName.value.trim()||'Untitled icon',cells:cells.slice(),updated:Date.now()}
 design=d
 registerDesign(d)
 $('#edDelete').hidden=false
 history.replaceState(history.state,'','/editor/'+d.id)
 try{
  localStorage.setItem('pixel-icons.design.'+d.id,JSON.stringify(d))
  $('#edState').textContent='Saved locally'
  return true
 }catch{
  $('#edState').textContent='Session only — download a copy'
  return false
 }
}
function goEditor(id){
 if(dialog.open)dialog.close()
 const hash=id==='blank'?'/editor':'/editor/'+id
 if(location.pathname.startsWith('/icon/'))history.replaceState({editor:true},'',hash)
 else history.pushState({editor:true},'',hash)
 openEditor(id)
}
async function openEditor(id){
 const ticket=++loadNumber
 if(dialog.open)dialog.close()
 const saved=mine.get(id)
 const original=!saved&&id!=='blank'&&byId.get(id)
 if(!saved&&!original&&id!=='blank'){
  history.replaceState(null,'','/my-icons');hideEditor();showMine();return
 }
 design=null
 studio.hidden=false;$('#browse').hidden=true
 document.body.classList.add('editing')
 syncNav()
 scrollTo(0,0)
 $('#edState').textContent='Loading…'
 studio.inert=true
 try{
  const grid=saved?saved.cells.slice():original?await pixelsOf(original):blank()
  if(ticket!==loadNumber)return
  design=saved||{id:generatedId(),name:original?original.textContent+' copy':'Untitled icon',source:original?id:''}
  cells=grid
  edName.value=design.name
  $('.edDesk').scrollTo(0,0)
  $('#edState').textContent=saved?'Saved locally':'Autosaves on first change'
  $('#edDelete').hidden=!saved
  $('#edOrigin').textContent=design.source?'Based on '+(info.get(design.source)?.name||design.source)+' · Original unchanged':'My Icons · Stored in this browser'
  $('#edMessage').textContent=''
  $('#edManual').hidden=true
  $('#edSize').value=size.value
  past=[];future=[];stroke=null;zoom=2
  setTool('pencil');setPaint('#101010');showRecent();setZoom(2);renderBoard()
 }catch{
  hideEditor()
  history.replaceState(null,'','#top')
  alert('Could not open the artwork. Please reload the gallery.')
 }finally{if(ticket===loadNumber)studio.inert=false}
}
function hideEditor(){
 ++loadNumber
 studio.inert=false;studio.hidden=true;$('#browse').hidden=false
 document.body.classList.remove('editing')
 syncNav()
 design=null;stroke=null
 arrange();filter();syncSelection()
}
function leaveEditor(toMine){
 history.replaceState(null,'',toMine?'/my-icons':'/')
 hideEditor()
 if(toMine)showMine()
 else{$('#all').click();scrollTo(0,0)}
}
$('#createIcon').onclick=()=>goEditor('blank')
$('#editIcon').onclick=()=>goEditor(current.dataset.id)
$('#myIcons').onclick=()=>{if(onlyMine)$('#all').click();else showMine()}
$('#edBack').onclick=()=>leaveEditor(false)
$('#edKeep').onclick=()=>{if(remember())leaveEditor(true)}
edName.oninput=remember
edName.onblur=()=>{if(design)edName.value=design.name}
edName.onfocus=()=>edName.select()
$('#edDuplicate').onclick=()=>{
 design={...design,id:generatedId()}
 edName.value=((edName.value.trim()||'Untitled icon').slice(0,43)+' copy')
 past=[];future=[]
 remember();renderBoard();edName.focus()
}
$('#edList').onclick=()=>{remember();openLists([design.id])}
$('#edDelete').onclick=()=>{if(deleteDesign(design.id))leaveEditor(true)}
function deleteDesign(id){
 if(!mine.has(id)||!confirm('Delete “'+mine.get(id).name+'” from My Icons and your collections?'))return false
 const b=byId.get(id)
 try{localStorage.removeItem('pixel-icons.design.'+id)}catch{
  alert('Could not delete this icon from browser storage.');return false
 }
 for(const set of lists.values())set.delete(id)
 favorites.delete(id);chosen.delete(id)
 try{localStorage.setItem(key,JSON.stringify([...favorites]))}catch{}
 const index=tiles.indexOf(b)
 tiles.splice(index,1);records.splice(index,1)
 mine.delete(id);buttons.delete(id);byId.delete(id);info.delete(id);b.parentElement.remove()
 storeLists();return true
}

function setTool(next){
 enablePan(false)
 tool=next
 for(const b of all('[data-tool]')){
  const active=b.dataset.tool===tool
  b.setAttribute('aria-pressed',String(active))
  if(active)$('#edToolName').textContent=b.getAttribute('aria-label')
 }
 edCanvas.style.cursor=next==='sample'?'copy':'crosshair'
}
function setPaint(color){
 paint=color
 if(color)$('#edColor').value=color
 $('#edHex').value=color.toUpperCase()||'Transparent'

 for(const b of all('[data-paint]'))b.setAttribute('aria-pressed',String(b.dataset.paint===paint))
 if(['eraser','sample'].includes(tool))setTool('pencil')
}
function showRecent(){
 $('#edRecent').replaceChildren(...recentPaint.map(c=>{
  const b=document.createElement('button')
  b.dataset.paint=c;b.style.background=c;b.title=c;b.setAttribute('aria-label','Recent '+c)
  b.setAttribute('aria-pressed',String(c===paint))
  return b
 }))
}
function useColor(){
 if(!paint||tool==='eraser')return
 recentPaint=[paint,...recentPaint.filter(c=>c!==paint)].slice(0,8)
 try{localStorage.setItem('pixel-icons.colors',JSON.stringify(recentPaint))}catch{}
 showRecent()
}
for(const b of all('[data-tool]'))b.onclick=()=>setTool(b.dataset.tool)
$('.edPalette').onclick=e=>{
 const b=e.target.closest('[data-paint]')
 if(b)setPaint(b.dataset.paint)
}

$('#edColor').oninput=e=>setPaint(e.target.value)
$('#edHex').onfocus=e=>e.target.select()
$('#edHex').onchange=e=>{
 let value=e.target.value.trim().replace(/^#/,'')
 if(value.length===3)value=value.split('').map(c=>c+c).join('')
 setPaint(validColor('#'+value)?'#'+value.toLowerCase():paint)
}
function renderBoard(){
 edCtx.clearRect(0,0,16,16)
 cells.forEach((c,i)=>{
  if(c){edCtx.fillStyle=c;edCtx.fillRect(i%16,i>>4,1,1)}
 })
 for(const ctx of previewContexts){ctx.clearRect(0,0,16,16);ctx.drawImage(edCanvas,0,0)}
 $('#edUndo').disabled=!past.length
 $('#edRedo').disabled=!future.length
 $('#edClear').disabled=!cells.some(Boolean)
}
function setZoom(index){
 zoom=Math.min(edSizes.length-1,Math.max(0,index))
 board.style.width=edSizes[zoom]+'%'
 board.style.maxWidth='calc(var(--board-limit) * '+edSizes[zoom]/100+')'
 $('#edPan').hidden=zoom<=2
 if(zoom<=2)enablePan(false)
 $('#edZoom').textContent=edSizes[zoom]+'%'
 $('#edLess').disabled=!zoom;$('#edMore').disabled=zoom===edSizes.length-1
}
let panning=false,panStart=null
function enablePan(value){
 panning=value
 pressed('#edPan',value)
 edCanvas.style.touchAction=value?'pan-x pan-y':'none'
 edCanvas.style.cursor=value?'grab':tool==='sample'?'copy':'crosshair'
 $('#edToolName').textContent=value?'Pan':$('[data-tool="'+tool+'"]').getAttribute('aria-label')
}
$('#edPan').onclick=()=>enablePan(!panning)
$('#edLess').onclick=()=>setZoom(zoom-1)
$('#edMore').onclick=()=>setZoom(zoom+1)
$('#edGrid').onclick=()=>pressed('#edGrid',!board.classList.toggle('noGrid'))
function commit(before){
 if(!before.every((c,i)=>c===cells[i])){
  past.push(before)
  if(past.length>128)past.shift()
  future=[]
  remember()
 }
 renderBoard()
}
function restore(from,to){
 if(!from.length||stroke)return
 to.push(cells);cells=from.pop()
 remember();renderBoard()
}
$('#edUndo').onclick=()=>restore(past,future)
$('#edRedo').onclick=()=>restore(future,past)
function transform(index){
 const before=cells
 cells=cells.map((_,i)=>before[index(i%16,i>>4)])
 commit(before)
}
$('#edFlipX').onclick=()=>transform((x,y)=>y*16+15-x)
$('#edFlipY').onclick=()=>transform((x,y)=>(15-y)*16+x)
$('#edRotate').onclick=()=>transform((x,y)=>(15-x)*16+y)
$('#edClear').onclick=()=>{const before=cells;cells=blank();commit(before)}
function put(x,y,c){
 if(x>=0&&x<16&&y>=0&&y<16)cells[y*16+x]=c
}
function line(a,b,c){
 const dx=b.x-a.x,dy=b.y-a.y,n=Math.max(Math.abs(dx),Math.abs(dy),1)
 for(let i=0;i<=n;i++)put(Math.round(a.x+i*dx/n),Math.round(a.y+i*dy/n),c)
}
function shape(type,a,b,c){
 if(type==='line')return line(a,b,c)
 if(type==='rectangle'){
  const v={x:a.x,y:b.y},h={x:b.x,y:a.y}
  line(a,h,c);line(h,b,c);line(b,v,c);line(v,a,c)
  return
 }
 // Inscribe a circle in the drag area, reflecting the arc into all four quadrants.
 const d=Math.max(Math.abs(b.x-a.x),Math.abs(b.y-a.y))
 const x=Math.min(15-d,Math.max(0,a.x+(b.x<a.x?-d:0)))
 const y=Math.min(15-d,Math.max(0,a.y+(b.y<a.y?-d:0)))
 const r=d/2
 for(let i=0;i<=d;i++){
  const offset=Math.round(r-Math.sqrt(r*r-(i-r)**2))
  for(const j of [offset,d-offset]){
   put(x+i,y+j,c);put(x+j,y+i,c)
  }
 }
}
function flood(i,c){
 const old=cells[i]
 if(old===c)return
 const stack=[i]
 while(stack.length){
  const j=stack.pop()
  if(cells[j]!==old)continue
  cells[j]=c
  if(j%16)stack.push(j-1)
  if(j%16<15)stack.push(j+1)
  if(j>=16)stack.push(j-16)
  if(j<240)stack.push(j+16)
 }
}
let cursor={x:0,y:0}
function position(e){
 const r=edCanvas.getBoundingClientRect()
 const coord=n=>Math.min(15,Math.max(0,Math.floor(n*16)))
 return {x:coord((e.clientX-r.left)/r.width),y:coord((e.clientY-r.top)/r.height)}
}
function moveCursor(p){
 cursor=p
 $('#edPos').textContent=(p.x+1)+' × '+(p.y+1)
 board.style.setProperty('--cx',p.x*6.25+'%');board.style.setProperty('--cy',p.y*6.25+'%')
}
function begin(p,id,erase=false){
 const index=p.y*16+p.x
 if(tool==='sample'&&!erase){setPaint(cells[index]);return}
 const color=erase||tool==='eraser'?'':paint
 if(tool==='fill'&&!erase){
  const before=cells.slice();flood(index,color);useColor();commit(before);return
 }
 stroke={id,start:p,last:p,color,type:erase?'eraser':tool,before:cells.slice()}
 drawTo(p)
}
function drawTo(p){
 const s=stroke
 if(s.type==='pencil'||s.type==='eraser')line(s.last,p,s.color)
 else{cells=s.before.slice();shape(s.type,s.start,p,s.color)}
 s.last=p;renderBoard()
}
function finish(){
 if(!stroke)return
 const s=stroke;stroke=null
 if(s.color)useColor()
 commit(s.before)
}
edCanvas.oncontextmenu=e=>e.preventDefault()
edCanvas.onpointerdown=e=>{
 if(panning&&e.pointerType==='mouse'){
  e.preventDefault()
  const desk=$('.edDesk')
  panStart={id:e.pointerId,x:e.clientX+desk.scrollLeft,y:e.clientY+desk.scrollTop}
  edCanvas.setPointerCapture(e.pointerId)
  return
 }
 if(panning||stroke||!e.isPrimary||![0,2].includes(e.button))return
 e.preventDefault()
 edCanvas.focus({preventScroll:true})
 board.classList.remove('keyboard')
 edCanvas.setPointerCapture(e.pointerId)
 const p=position(e)
 moveCursor(p);begin(p,e.pointerId,e.button===2)
}
edCanvas.onpointermove=e=>{
 if(panStart?.id===e.pointerId){
  $('.edDesk').scrollTo(panStart.x-e.clientX,panStart.y-e.clientY)
  return
 }
 if(!e.isPrimary)return
 const p=position(e)
 moveCursor(p)
 if(stroke?.id===e.pointerId)drawTo(p)
}
edCanvas.onpointerup=e=>{if(stroke?.id===e.pointerId){drawTo(position(e));finish()}}
edCanvas.onlostpointercapture=edCanvas.onpointercancel=e=>{panStart=null;if(stroke?.id===e.pointerId)finish()}
edCanvas.onblur=()=>board.classList.remove('keyboard')
document.addEventListener('keydown',e=>{
 if(studio.hidden||folders.open||stroke||!design||e.target.matches('input,select,textarea'))return
 const k=e.key.toLowerCase()
 if(e.metaKey||e.ctrlKey){
  if(k==='z'||k==='y'){e.preventDefault();$(e.shiftKey||k==='y'?'#edRedo':'#edUndo').click()}
  return
 }
 if(e.target===edCanvas&&(k.startsWith('arrow')||k===' '||k==='enter')){
  e.preventDefault();board.classList.add('keyboard')
  const clip=n=>Math.min(15,Math.max(0,n))
  moveCursor({x:clip(cursor.x+(k==='arrowright')-(k==='arrowleft')),y:clip(cursor.y+(k==='arrowdown')-(k==='arrowup'))})
  if(k===' '||k==='enter'){begin(cursor,-1);finish()}
  return
 }
 const b=all('[data-tool]').find(b=>b.querySelector('kbd').textContent.toLowerCase()===k)
 if(b)b.click()
})

const exportSize=()=>Number($('#edSize').value)
const exportSVG=()=>makeSVG(cells,exportSize())
function exportName(){
 return (edName.value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'icon')+'-'+exportSize()
}
function result(message){
 $('#edMessage').textContent=message
 $('#edManual').hidden=true
}
$('#edSVG').onclick=()=>save(exportName()+'.svg',new Blob([exportSVG()],{type:'image/svg+xml'}))
$('#edPNG').onclick=async()=>{
 const name=exportName()
 try{save(name+'.png',await png(exportSVG(),exportSize()))}
 catch{result('Unable to create the PNG. Try SVG.')}
}
async function copyDesign(value){
 try{await navigator.clipboard.writeText(value);result('Copied!')}
 catch{
  result('Select and copy the text below.')
  const box=$('#edManual')
  box.value=value;box.hidden=false;box.select()
 }
}
$('#edCopySVG').onclick=()=>copyDesign(exportSVG())
$('#edCode').onclick=()=>copyDesign(standaloneCode(exportSVG()))
$('#edCopyPNG').onclick=async()=>{
 try{
  if(!navigator.clipboard?.write||!window.ClipboardItem)throw Error()
  await navigator.clipboard.write([new ClipboardItem({'image/png':png(exportSVG(),exportSize())})])
  result('PNG copied!')
 }catch{result('Clipboard unavailable. Use PNG to download.')}
}
readURL()
studio.dataset.ready='true'
