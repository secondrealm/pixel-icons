import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {pathToFileURL} from 'node:url'
import {refresh} from './sync.mjs'
import {legacyIds} from '../source/cards.mjs'
import handler from '../api/icon.mjs'
import {pixelNames} from '../pixel-icons.mjs'
const read=file=>readFileSync(file,'utf8')
const home='https://www.pixelicons.art/'
const publicPages=['/','/about','/docs','/editor',...pixelNames.map(id=>'/icon/'+id)]
const sitemap=[...read('dist/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
assert.deepEqual(sitemap.sort(),publicPages.map(p=>home+p.slice(1)).sort())
const {person,work}=JSON.parse(read('website/snapshot.json'))
const routes=JSON.parse(read('vercel.json')).routes
assert.equal(routes[0].status,403)
assert.equal(routes[0].headers['Cache-Control'],'private, no-store')
function request(id,status){
 let body,code=200
 handler({query:{id}},{setHeader(){},writeHead(n){code=n},set statusCode(n){code=n},end(data){body=data}})
 assert.equal(code,status)
 return body
}
for(const id of Object.keys(legacyIds))request(id,308)
request('not-an-icon-id',404)
for(const path of [...publicPages,'/my-icons','/collections','/404']){
 const icon=path.startsWith('/icon/')
 const html=icon?request(path.slice(6),200):read('dist/'+(path.slice(1)||'index')+'.html')
 const head=html.slice(0,html.indexOf('</head>'))
 const matches=[...head.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
 assert.equal(matches.length,1)
 const [p,site,w,page,entity]=JSON.parse(matches[0][1])['@graph']
 assert.deepEqual(p,person)
 assert.deepEqual(w,work)
 assert.equal(w.creator['@id'],p['@id'])
 assert.equal(site['@id'],home+'#website')
 assert.equal(page.isPartOf['@id'],site['@id'])
 assert.equal(page.url,home+path.slice(1))
 assert.ok(head.includes('rel="canonical" href="'+page.url+'"'))
 assert.equal(head.includes('noindex'),!publicPages.includes(path))
 assert.ok(head.includes('rel="describedby"'))
 assert.equal(head.match(/<title>/g).length,1)
 assert.equal(head.match(/<title>(.*?)<\/title>/)[1].replaceAll('&amp;','&'),page.name)
 if(icon||path==='/editor')assert.equal(page.mainEntity['@id'],entity['@id'])
 if(path==='/')assert.equal(page.mainEntity['@id'],work['@id'])
 if(['/', '/docs','/about'].includes(path))assert.ok(html.includes('rel="alternate"'))
}
for(const name of ['about','docs']){
 const html=read('dist/'+name+'.html'),md=read('dist/'+name+'.md')
 for(const [,example] of html.matchAll(/<(?:pre|textarea)[^>]*>(.*?)<\/(?:pre|textarea)>/gs)){
  assert.ok(md.includes(example.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&')))
 }
}
assert.equal(read('dist/LICENSE.md'),read('website/public/LICENSE.md'))
const dir=mkdtempSync(tmpdir()+'/pixel-refresh-')
try{
 const target=pathToFileURL(dir+'/snapshot.json')
 const save=graph=>writeFileSync(dir+'/projects.jsonld',JSON.stringify({'@graph':graph}))
 writeFileSync(dir+'/identity.jsonld',JSON.stringify(person))
 save([work])
 await refresh(dir,target)
 save([{...work,description:'Changed & "quoted"'}])
 await refresh(dir,target)
 const good=read(target)
 assert.equal(JSON.parse(good).work.description,'Changed & "quoted"')
 for(const bad of [[],[work,work],[{...work,creator:{}}],[{...work,url:'http://pixelicons.art'}],[{...work,description:'</script>'}],[{...work,'@type':'WebSite'}]]){
  save(bad)
  await assert.rejects(refresh(dir,target))
  assert.equal(read(target),good)
 }
 writeFileSync(dir+'/projects.jsonld','{')
 await assert.rejects(refresh(dir,target))
 assert.equal(read(target),good)
}finally{rmSync(dir,{recursive:true,force:true})}
console.log(sitemap.length,'canonical pages, private pages, Markdown examples, aliases and refresh checks passed')
