import {colors,icons} from './draw.mjs'
import fs from 'node:fs'
import sharp from 'sharp'
if(icons.length!==128)throw Error(icons.length)
const dir='.'
const save=(path,data)=>{fs.mkdirSync(dir+'/'+path.split('/').slice(0,-1).join('/'),{recursive:true});fs.writeFileSync(dir+'/'+path,data)}
function svg({grid,name},mono){
 const dark={
  Baseball:'r',Football:'h',Basketball:'',Train:'',DNA:'rmd',Magnet:'r',
  'Football helmet':'d',Scoreboard:'n',Popcorn:'r','Pizza slice':'rh',
  Donut:'br',Hamburger:'h','Hot dog':'r','Soda can':'r',Apple:'', 'Beer mug':'o',
  'Takeout box':'r',Rocket:'r',Planet:'d','Traffic light':'n',Umbrella:'d',
  Wallet:'',Backpack:'d',Palette:'brogd',Telescope:'m','Baseball bat':'d','CD-ROM':'pb','Floppy drive':'gm',
  'Open book':'r',Sailboat:'br',Satellite:'d','Picture frame':'ht',Bicycle:'d',Car:'',Atom:'d',Typewriter:'d',
  'Server rack':'nrt','Test tube':'t',Trophy:'h',
  RSS:'o',Globe:'gt',Browser:'p',Menu:'d',Clock:'r',Battery:'g',Bookmark:'r',Film:'n',Camera:'m',Calculator:'rg',Moon:'d',Storm:'do',Keyboard:'d',Save:'md',Terminal:'n',Chip:'n',Star:'',Norm:'',Phone:'',Play:'',Radio:'',TV:'',Broadcast:'r',News:'',Newspaper:'b',Printer:'t',Pencil:'r',Cassette:'n',Calendar:'r',Gamepad:'dr',Robot:'r'}[name]??'ndhm'

 const paths={}
 for(let i=0;i<256;){
  const x=i%16,y=i>>4,c=grid[i]
  let n=1
  while(x+n<16&&grid[i+n]===c)n++
  if(c!=='.'){
   if(!colors[c])throw Error(c)
   const ink=mono?(('k'+dark).includes(c)?'#101010':'#ffffff'):colors[c]
   paths[ink]=(paths[ink]||'')+'M'+x+' '+y+'h'+n+'v1h-'+n+'z'
  }
  i+=n
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges">'+Object.entries(paths).map(([ink,d])=>'<path fill="'+ink+'" d="'+d+'"/>').join('')+'</svg>'
}
for(const item of icons){
 item.id=item.name.toLowerCase().replaceAll(' ','-')
 for(const style of ['color','mono']){
  const src=svg(item,style==='mono')
  item[style]=src
  save(style+'/svg/'+item.id+'.svg',src)
  for(const n of [16,32,64]){
   const data=await sharp(Buffer.from(src)).resize(n,n,{kernel:'nearest'}).png().toBuffer()
   save(style+'/png-'+n+'/'+item.id+'.png',data)
  }
 }
}
save('icons.json',JSON.stringify(icons.map(({name,id,group})=>({name,id,group})),null,2))
