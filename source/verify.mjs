import fs from 'node:fs'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const dir='./'
const items=JSON.parse(fs.readFileSync(dir+'icons.json'))
assert.equal(new Set(items.map(i=>i.id)).size,128)
for(const style of ['color','mono']){
 const ids=new Set()
 for(const {id} of items){
  const src=fs.readFileSync(dir+style+'/svg/'+id+'.svg')
  const pixels=await sharp(src).ensureAlpha().raw().toBuffer()
  ids.add(pixels.toString('hex'))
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
 assert.equal(ids.size,128); console.log(style,ids.size,'unique icons, PNG matches SVG at 1x, 2x and 4x')
}
