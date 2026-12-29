import {readFileSync} from 'node:fs'
import {legacyIds} from '../source/cards.mjs'
const {heads,body,missing}=JSON.parse(readFileSync(process.cwd()+'/.generated/icons.json','utf8'))
export default function handler(req,res){
 const id=req.query.id
 res.setHeader('Content-Type','text/html; charset=utf-8')
 if(typeof id==='string' && Object.hasOwn(legacyIds,id)){
  res.writeHead(308,{Location:'/icon/'+legacyIds[id]})
  return res.end()
 }
 if(typeof id==='string' && Object.hasOwn(heads,id))return res.end(heads[id]+body)
 res.statusCode=404
 res.end(missing)
}
