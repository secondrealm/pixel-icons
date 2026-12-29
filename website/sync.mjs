import {readFile,writeFile,rename,unlink} from 'node:fs/promises'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {randomUUID} from 'node:crypto'

const personId='https://www.secondrealm.com/#eric-rhodes'
const home='https://www.pixelicons.art/'
function check(ok,field){
 if(!ok)throw Error('Invalid Second Realm '+field)
}
function plain(s){
 check(typeof s==='string' && s.trim() && s.length<=1000 && !/[<>\p{Cc}\p{Cf}]/u.test(s),'plain text')
 return s.trim()
}
export async function refresh(dir,target=new URL('snapshot.json',import.meta.url)){
 async function load(file){
  if(dir)return JSON.parse(await readFile(join(dir,file),'utf8'))
  const response=await fetch('https://www.secondrealm.com/'+file,{redirect:'error',signal:AbortSignal.timeout(10000)})
  check(response.ok,file+' HTTP '+response.status)
  return response.json()
 }
 const [p,directory]=await Promise.all(['identity.jsonld','projects.jsonld'].map(load))
 check(p['@type']==='Person' && p['@id']===personId,'Person')
 const profile=new URL(plain(p.url))
 check(profile.origin==='https://www.secondrealm.com' && !profile.username && !profile.password && profile.href===p.url,'profile URL')
 const matches=directory['@graph']?.filter(x=>x['@id']===home+'#project')
 check(matches?.length===1,'project count')
 const [w]=matches
 check(w['@type']==='CreativeWork' && w.url===home && w.creator?.['@id']===personId,'project type, URL or creator')
 check(Array.isArray(w.keywords)&&w.keywords.length,'keywords')
 const person={'@type':'Person','@id':personId,name:plain(p.name),url:p.url}
 const work={'@type':'CreativeWork','@id':w['@id'],name:plain(w.name),url:home,creator:{'@id':personId},description:plain(w.description),keywords:w.keywords.map(plain)}
 const tmp=new URL(target.href+'.'+randomUUID())
 try{
  await writeFile(tmp,JSON.stringify({person,work},null,2)+'\n')
  await rename(tmp,target)
 }finally{await unlink(tmp).catch(()=>{})}
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)await refresh(process.env.SECONDREALM_DIR)
