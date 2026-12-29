import {mkdirSync,writeFileSync} from 'node:fs'
import {pixelNames} from '../pixel-icons.mjs'
if(process.env.SECONDREALM_DIR || (process.env.VERCEL==='1' && !process.env.PIXEL_OFFLINE)){
 const {refresh}=await import('./sync.mjs')
 await refresh(process.env.SECONDREALM_DIR)
}
const {files,documentFor,titles}=await import('./render.mjs')
const output=new URL('../dist/',import.meta.url)
function emit(path,data){
 const file=new URL(path,output)
 mkdirSync(new URL('.',file),{recursive:true})
 writeFileSync(file,data)
}
// The repository and the hosted download always ship the same standalone file.
writeFileSync(new URL('../index.html',import.meta.url),files.get('/pixel-icons.html'))
writeFileSync(new URL('../specimen.svg',import.meta.url),files.get('/specimen.svg'))
for(const [path,data] of files)emit(path.slice(1),data)
for(const route of [...Object.keys(titles),'/404']){
 emit((route.slice(1)||'index')+'.html',documentFor(route))
}
// Share one gallery body across all public icon responses.
const body=documentFor('/').slice(documentFor('/',true).length)
const heads=Object.fromEntries(pixelNames.map(id=>[id,documentFor('/icon/'+id,true)]))
emit('../.generated/icons.json',JSON.stringify({heads,body,missing:documentFor('/404')}))
console.log('Built pixelicons.art in dist/')
