import {deck,legacyIds} from './cards.mjs'
import {pixelIcon,pixelNames,pixelVariants} from '../pixel-icons.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const dir='./'
const items=JSON.parse(fs.readFileSync(dir+'icons.json'))
assert.equal(pixelNames.length,1045)
assert.equal(deck.length,54)
assert.equal(deck.filter(c=>c.suit).length,52)
assert.deepEqual(deck.filter(c=>!c.suit).map(c=>c.id),['card-joker-red','card-joker-black'])
assert.deepEqual(pixelVariants,['suit-hearts',...deck.map(c=>c.id)])
const allTiles=items.map(t=>t.id)
for(const [old,id] of Object.entries(legacyIds))assert.equal(pixelIcon(old),pixelIcon(id))
for(const key of ['id','name']){
 const normalized=items.map(item=>item[key].toLowerCase().replace(/[^a-z0-9]/g,''))
 assert.equal(new Set(normalized).size,items.length,'Duplicate '+key)
}
for(const style of ['color','mono']){
 for(const folder of ['svg','png-16','png-32','png-64']){
  const ext=folder==='svg'?'.svg':'.png'
  const files=fs.readdirSync(style+'/'+folder).filter(f=>!f.startsWith('.'))
  assert.deepEqual(files.sort(),[...allTiles,...Object.keys(legacyIds)].map(id=>id+ext).sort(),'Unexpected or missing files in '+style+'/'+folder)
 }
 const ids=new Map()
 for(const {id} of items){
  const src=fs.readFileSync(dir+style+'/svg/'+id+'.svg')
  const pixels=await sharp(src).ensureAlpha().raw().toBuffer()
  const inline=pixelIcon(id,{mono:style==='mono'})
  assert.deepEqual(await sharp(Buffer.from(inline)).ensureAlpha().raw().toBuffer(),pixels,id)
  if(style==='mono'){
   const inverted=await sharp(Buffer.from(pixelIcon(id,{invert:true}))).ensureAlpha().raw().toBuffer()
   for(let j=0;j<256;j++){
    const p=pixels.readUInt32BE(j*4)
    assert.ok(p===0||p===0x101010ff,id)
    assert.equal(inverted.readUInt32BE(j*4),p===0?0:0xffffffff,id)
   }
  }
  const key=pixels.toString('hex')
  assert.ok(!ids.has(key),style+' duplicate artwork: '+id+' and '+ids.get(key))
  ids.set(key,id)
  for(const n of [16,32,64]){
   const {data,info}=await sharp(dir+style+'/png-'+n+'/'+id+'.png').ensureAlpha().raw().toBuffer({resolveWithObject:true})
   assert.equal(info.width,n);assert.equal(info.height,n)
   const alpha=new Set()
   for(let i=0;i<n*n;i++){
    const pos=Math.floor((i%n)*16/n)+16*Math.floor(i/n*16/n)
    assert.equal(data.readUInt32BE(i*4),pixels.readUInt32BE(pos*4))
    alpha.add(data[i*4+3])
   }
   assert.deepEqual([...alpha].sort(),[0,255])
  }
 }
 for(const card of deck){
  const pixels=await sharp(Buffer.from(pixelIcon(card.id,{mono:style==='mono'}))).ensureAlpha().raw().toBuffer()
  if(style==='mono'){
   const inverted=await sharp(Buffer.from(pixelIcon(card.id,{invert:true}))).ensureAlpha().raw().toBuffer()
   for(let j=0;j<256;j++){
    const p=pixels.readUInt32BE(j*4)
    assert.ok(p===0||p===0x101010ff,card.id)
    assert.equal(inverted.readUInt32BE(j*4),p===0?0:0xffffffff,card.id)
   }
  }
  const key=pixels.toString('hex')
  assert.ok(!ids.has(key),card.id+' duplicates '+ids.get(key))
  ids.set(key,card.id)
 }
 assert.equal(ids.size,items.length+deck.length); console.log(style,ids.size,'unique icons, PNG matches SVG at 1x, 2x and 4x')
}

for(const variant of items.filter(i=>i.variantOf)){
 assert.ok(items.some(i=>i.id===variant.variantOf&&!i.variantOf))
}
const categories = new Set(items.map(i=>i.category))
assert.equal(categories.size,17)
assert.deepEqual(pixelNames,allTiles.filter(id=>id!=='suit-hearts'))
assert.throws(()=>pixelIcon('dice'))
assert.throws(()=>pixelIcon('__proto__'))
assert.throws(()=>pixelIcon('search',{size:0}))
assert.match(pixelIcon('home',{label:'A "quote" & <test>'}),/A &quot;quote&quot; &amp; &lt;test&gt;/)
const html=fs.readFileSync('index.html','utf8')
assert.deepEqual([...html.matchAll(/<button data-id="([^"]+)"/g)].map(m=>m[1]),allTiles)
assert.doesNotMatch(html,/id="(suit|rank|deckZip|deckControls)"/)
const specimen=fs.readFileSync('specimen.svg','utf8')
assert.equal((specimen.match(/<g transform=/g)||[]).length,items.length+deck.length+1)
await sharp(Buffer.from(specimen)).resize(500).png().toBuffer()

// Ignore intentional holes and test both axes of the circular silhouette.
async function spans(id,style){
 const data=await sharp(style+'/png-16/'+id+'.png').ensureAlpha().raw().toBuffer()
 return Array.from({length:32},(_,i)=>{
  const axis=Array.from({length:16},(_,j)=>data[4*(i<16?16*i+j:16*j+i-16)+3])
  return [axis.indexOf(255),axis.lastIndexOf(255)]
 })
}
for(const style of ['color','mono']){
 const reference=await spans('question',style)
 for(const id of ['contrast','compass',...Array.from({length:12},(_,i)=>'clock-'+(i+1)),'earth','clock','cd-rom','target','info','play','baseball','basketball','soccer-ball','vinyl-record','donut']){
  assert.deepEqual(await spans(id,style),reference,id)
 }
}

const phases=items.filter(i=>i.section==='Moon phases')
assert.equal(phases.length,8)
const lit=[]
for(const {id} of phases){
 const data=await sharp('mono/png-16/'+id+'.png').ensureAlpha().raw().toBuffer()
 const disk=await sharp('color/png-16/'+id+'.png').ensureAlpha().raw().toBuffer()
 lit.push(Array.from({length:256},(_,i)=>disk[i*4+3]===255&&data[i*4+3]===0))
}
for(let i=0;i<4;i++){
 assert.ok(lit[i].every((p,j)=>!p||lit[i+1][j]))
 assert.ok(lit[i].every((p,j)=>p===lit[(8-i)%8][j^15]))
}

const {normalizeSearch,matchesSearch}=await import('./aliases.mjs')
const vocab=JSON.parse(fs.readFileSync('source/keywords.json'))
assert.deepEqual(Object.keys(vocab).sort(),[...allTiles].sort())
const records=JSON.parse(html.match(/id="records">([^<]+)<\/script>/)[1])
for(const [i,record] of records.entries()){
 assert.equal(record.id,items[i].id)
 const {emoji,names,terms}=vocab[record.id]
 for(const query of [record.name,record.id,...emoji,...names,...terms.split(' ')]){
  assert.ok(matchesSearch(record,normalizeSearch(query).split(' ')),record.id+' '+query)
 }
}
for(const [q,id] of Object.entries({BTC:'bitcoin',ETH:'ethereum',SOL:'solana',XRP:'xrp',LTC:'litecoin',USDT:'tether',USDC:'usd-coin',DOGE:'dogecoin',EUR:'euro','💪🏽':'muscle',strong:'muscle','flexed biceps':'muscle','🚨':'alert','sign of the horns':'devil-horns','🤘🏻':'devil-horns','face with tears of joy':'joy','🌕':'full-moon','❤️':'heart','☀️':'sun','police car light':'alert','smiling face with sunglasses':'cool','💯':'hundred'})){
 assert.deepEqual(records.filter(r=>matchesSearch(r,normalizeSearch(q).split(' '))).map(r=>r.id),[id],q)
}
console.log('Verified gallery search terms and emoji mappings for',records.length,'icons')
assert.match(pixelIcon('home',{color:'#aabbcc'}),/fill="#aabbcc"/)
assert.throws(()=>pixelIcon('home',{color:'red'}))
assert.equal(pixelIcon('under-construction'),pixelIcon('construction'))
assert.equal(items.find(r=>r.id==='construction').section,'Old internet')
assert.equal(new Set(items.map(t=>t.section)).size,81)
assert.equal(items.filter(t=>t.recent).length,376)
assert.equal(items.find(t=>t.id==='ghost').section,'Halloween')
assert.ok(items.find(t=>t.id==='ghost').related.includes('Fantasy'))
for(const t of items){
 const record=records.find(r=>r.id===t.id)
 for(const section of [t.section,...t.related]){
  assert.ok(matchesSearch(record,normalizeSearch(section).split(' ')),t.id+' '+section)
 }
}

// Prevent an outdated standalone gallery from shipping alongside the site.
const {files}=await import('../website/render.mjs')
const standalone=files.get('/pixel-icons.html').toString()
assert.ok(standalone===html,'Run npm run build:site to refresh index.html')
assert.ok(html.includes(files.get('/app.js').toString().replaceAll('</script','<\\/script')))
assert.ok(html.includes(files.get('/site.css').toString()))
assert.doesNotMatch(html,/<script[^>]+src=|<link[^>]+rel="stylesheet"|href="\//)
for(const [,path,data] of html.matchAll(/data-file="([^"]+)">([^<]+)<\/script>/g)){
 assert.ok(Buffer.from(data,'base64').equals(files.get(path)),path)
}
console.log('Verified standalone gallery and shared website assets')
