import {createServer} from 'node:http'
import {gzipSync} from 'node:zlib'
import {files,documentFor,types,titles,ids} from './render.mjs'
const compressed=new Map()
function respond(req,res){
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'});res.end();return}
 let path=req.url.split('?')[0]
 if(path==='/index.html')path='/'
 if(path.length>1)path=path.replace(/\/$/,'')
 const match=path.match(/^\/(editor|icon)\/([a-z0-9-]+)$/)
 const valid=Object.hasOwn(titles,path)||match&&(ids.has(match[2])||match[2].startsWith('my-')||match[1]==='editor'&&match[2]==='blank')
 const file=files.get(path)
 const status=file||valid?200:404
 const ext=file?path.split('.').pop():'html'
 const headers={'Content-Type':types[ext]+(['zip','png'].includes(ext)?'':'; charset=utf-8'),'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex','Vary':'Accept-Encoding'}
 if(['/pixel-icons.html','/pixel-icons.mjs','/specimen.svg'].includes(path)||ext==='zip')headers['Content-Disposition']='attachment; filename="'+path.slice(1)+'"'
 const zip=/\bgzip\b/.test(req.headers['accept-encoding']||'')&&!['png','zip'].includes(ext)
 const key=valid||file?path:'/404'
 let body=zip&&compressed.get(key)
 if(!body){
  body=file||Buffer.from(documentFor(key))
  if(zip){
   body=gzipSync(body,{level:4})
   if(compressed.size>16)compressed.delete(compressed.keys().next().value)
   compressed.set(key,body)
  }
 }
 if(zip)headers['Content-Encoding']='gzip'
 headers['Content-Length']=body.length
 res.writeHead(status,headers);res.end(req.method==='HEAD'?undefined:body)
}
const port=Number(process.env.PORT||4185)
createServer(respond).listen(port,'127.0.0.1',()=>console.log('Pixel Icons · http://127.0.0.1:'+port))
