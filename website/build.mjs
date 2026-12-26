import {mkdirSync,writeFileSync} from 'node:fs'
import {files,documentFor,titles} from './render.mjs'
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
console.log('Built pixelicons.art in dist/')
