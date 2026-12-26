// Pixel grid coordinates run from 0 through 15. All endpoints are inclusive.
export const colors={k:'#101010',w:'#ffffff',b:'#46bafb',s:'#bdeaff',d:'#1763a2',y:'#ffe66b',o:'#ff912e',r:'#f45140',g:'#87d26b',t:'#229566',p:'#b19afa',a:'#f6d39b',h:'#bb8157',l:'#d6d9d8',m:'#858a93',n:'#28375d',f:'#fff4da',i:'#ff83aa'}
export const icons=[]
let grid,group
function start(g){group=g}
function icon(name,fn){
 grid=Array(256).fill('.');fn()
 if(icons.some(i=>i.name===name||i.grid.join('')===grid.join('')))throw Error(name)
 icons.push({group,name,grid})
}
function dot(x,y,c='k'){if(x>=0&&x<16&&y>=0&&y<16)grid[y*16+x]=c}
function rect(x,y,u,v,c='k'){for(let i=x;i<=u;i++)for(let j=y;j<=v;j++)dot(i,j,c)}
function box(x,y,u,v,c='w',edge='k'){rect(x,y,u,v,edge);rect(x+1,y+1,u-1,v-1,c)}
function round(x,y,u,v,c='w',edge='k'){rect(x+1,y,u-1,v,edge);rect(x,y+1,u,v-1,edge);rect(x+1,y+1,u-1,v-1,c)}
function line(x,y,u,v,c='k'){const n=Math.max(Math.abs(u-x),Math.abs(v-y),1);for(let i=0;i<=n;i++)dot(Math.round(x+(u-x)*i/n),Math.round(y+(v-y)*i/n),c)}
// Shared 16px silhouette. Clip details at the one-pixel rim.
function circleIcon(name,draw){
 icon(name,()=>{
  draw()
  for(let i=0;i<256;i++){
   const r=Math.hypot(i%16-7.5,(i>>4)-7.5)
   if(r>6.7)grid[i]=r<=7.7?'k':'.'
  }
 })
}
function disk(x,y,r,c='w',edge='k'){for(let i=0;i<16;i++)for(let j=0;j<16;j++){let a=Math.hypot(x-i,y-j);if(a<=r)dot(i,j,a<=r-1?c:edge)}}
function art(x,y,rows){rows.split('/').forEach((s,j)=>[...s].forEach((c,i)=>{if(c!=='.')dot(x+i,y+j,c)}))}
function outline(){const copy=grid.slice();copy.forEach((v,i)=>{if(v==='.')return;const x=i%16,y=i>>4;for(const [u,t] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]])if(copy[t*16+u]==='.')dot(u,t)})}
function mirror(){for(let i=0;i<256;i+=16)grid.splice(i,16,...grid.slice(i,i+16).reverse())}
function shine(x,y){rect(x+1,y,x+3,y,'w');rect(x,y+1,x,y+2,'w')}
function arrow(){for(let i=0;i<6;i++)rect(2+i,7-i,7,8+i,'b');rect(6,6,13,9,'b');outline();rect(7,6,12,6,'s');line(3,7,6,4,'s')}
start('Navigation')
icon('Home',()=>{
 box(2,7,13,14,'a')
 box(8,9,11,14,'b')
 box(4,9,6,11)
 rect(12,2,13,5)
 for(let i=0;i<7;i++)rect(6-i,1+i,9+i,1+i)
 for(let i=0;i<5;i++)rect(6-i,2+i,9+i,2+i,'r')
 line(3,6,6,3,'o')
})
icon('Search',()=>{line(9,10,13,14);line(10,9,14,13);line(9,9,14,14);disk(6,6,5.6,'b');disk(6,6,3.7,'s','s');shine(3,3)})
icon('Pointer',()=>art(2,0,'k/kk/kwk/kwwk/kwwwk/kwwwwk/kwwwwwk/kwwwwwwk/kwwwwwwwk/kwwwwwwwwk/kwwwwkkkkkk/kwwkwk/kwkkwwk/kk..kwk/k...kwwk/.....kk'))
icon('Hand',()=>art(1,0,'...kk/..kyyk/..kyyk/..kyyk/..kyykkk/..kyykyykkk/..kyykyykyykk/.kkyykyykyykyk/kykyyyyyyyyyyk/kykyyyyyyyyyok/.kyyyyyyyyyyok/.kyyyyyyyyyook/..kyyyyyyyyok/...kyyyyyyyok/...kkkkkkkkkk'))
icon('Back',arrow)
icon('Forward',()=>{arrow();mirror()})
icon('Menu',()=>{for(let y of [2,7,12]){rect(1,y,3,y+1,'d');rect(5,y,14,y+1)}})
circleIcon('Info',()=>{disk(7.5,7.5,7.7,'b');rect(7,3,8,4);rect(6,6,8,6);rect(7,7,8,10);rect(6,11,9,11);dot(4,3,'s')})
start('Messages')
function envelope(){box(0,3,15,13,'s');line(1,12,7,7);line(14,12,8,7);for(let i=0;i<7;i++)rect(1+i,4,14-i,4+i,'w');line(1,4,7,9);line(14,4,8,9)}
icon('Mail',envelope)
icon('Chat',()=>{round(0,1,15,11);art(3,11,'kwwwkk/kwwkk/kwkk/kk');for(let x of [3,7,11])rect(x,5,x+1,6)})
icon('Open mail',()=>{round(0,5,15,14,'o');box(2,1,13,11);rect(4,3,11,3,'d');rect(4,5,10,5,'b');for(let i=0;i<7;i++)rect(1+i,7+i,14-i,13,'y');line(1,7,7,11);line(14,7,8,11);line(1,13,6,10);line(14,13,9,10)})
icon('Bell',()=>{disk(7.5,12,2.5,'o');box(6,0,9,4,'y');round(4,3,11,10,'y');rect(3,8,12,11);rect(4,8,11,10,'y');box(2,10,13,12,'o');rect(6,4,8,4,'w');rect(5,5,5,7,'w');for(let x of [1,14]){rect(x,4,x,7);dot(x===1?2:13,3)}})
icon('Pager',()=>{round(0,3,15,13,'n');rect(2,5,13,9,'g');for(let x of [3,6,9])rect(x,7,x+1,7);rect(3,11,6,11,'l');rect(10,11,12,11,'r');line(2,1,3,1);line(6,1,7,1)})
icon('Phone',()=>{round(1,1,6,5,'r');round(9,1,14,5,'r');rect(3,1,12,3);rect(3,2,12,2,'r');rect(5,5,5,8);rect(10,5,10,8);round(3,6,12,12,'r');round(2,9,13,14,'r');rect(4,7,11,10,'r');disk(7.5,10,3,'w');rect(7,9,8,10)})
icon('Broadcast',()=>{box(4,8,7,14,'a');round(0,5,6,10,'l');for(let i=0;i<5;i++){rect(6+i,6-i,6+i,9+i,'w')}rect(10,2,11,13,'r');outline();rect(6,6,6,9);rect(13,7,15,8);line(13,4,14,3);line(13,11,14,12)})
icon('Robot',()=>{rect(7,1,8,3);art(6,0,'.kk/krrk/.kk');box(0,6,15,11,'m');round(2,3,13,15,'a');box(3,5,12,12,'b');rect(5,7,6,9);rect(9,7,10,9);rect(6,13,9,13)})
start('Publishing')
icon('Newspaper',()=>{box(2,5,15,13,'l');box(0,2,13,13);rect(2,4,11,5);box(2,7,6,10,'b');for(let y of [7,9])rect(8,y,11,y);rect(2,11,11,11)})
icon('Note',()=>{box(1,0,14,14,'y');for(let i=0;i<4;i++){rect(14-i,11+i,14,11+i,'.');dot(13-i,11+i)}rect(10,10,13,10);rect(10,10,10,13);art(11,11,'ff/f');for(let y of [3,6,9])rect(4,y,y===9?8:11,y)})
icon('Books',()=>{box(1,2,5,14,'b');box(5,1,9,14,'o');rect(1,5,5,5);rect(5,10,9,10);rect(2,6,4,6,'w');art(9,2,'.kk/kggk/kggk/kggk/.kkkk/.kggk/.kggk/.kggk/..kggk/..kkkk/..kggk/..kggk/..kkk')})
icon('Pencil',()=>{art(1,1,'.........kk/........krrk/.......kwrrrk/......kykwrrk/.....kyyokwk/....kyyyook/...kyyyook/..kyyyook/.kyyyook/kakyo ok/kaakok/kaahk/kkhk/kk'.replace(' ',''));rect(2,9,2,11);dot(3,10,'a');dot(2,10);dot(1,11);dot(2,11,'a')})
icon('Archive',()=>{box(2,5,13,14,'a');box(1,2,14,6,'a');rect(3,7,12,7,'h');box(5,8,10,11);rect(2,3,13,3,'f')})
icon('Tag',()=>{for(let i=0;i<13;i++)rect(Math.max(2,i-4),2+i,Math.min(8+i,13,21-i),2+i,'y');outline();box(3,3,6,6);line(7,10,10,7)})
icon('Type',()=>{box(1,1,14,14,'y');rect(3,4,12,5);rect(7,4,8,11);rect(5,11,10,11);dot(3,6);dot(12,6)})
icon('Bookmark',()=>{box(3,1,12,14,'r');for(let i=0;i<4;i++){rect(7-i,11+i,8+i,11+i,'.');rect(7-i,10+i,8+i,10+i)}rect(4,2,4,11,'o');rect(6,5,9,6,'w');rect(7,4,8,7,'w')})
start('Computing')
icon('PC',()=>{box(3,11,13,15,'a');round(1,2,12,13,'h');round(3,0,14,13,'a');rect(4,1,13,12,'f');round(4,2,13,9,'b');dot(7,4);dot(10,4);art(6,6,'k....k/.kkkk');rect(9,11,12,11);rect(5,11,6,11,'o');rect(2,6,2,6);rect(2,8,2,8);rect(2,10,2,10);rect(4,14,5,14,'h')})
icon('Save',()=>{box(1,1,14,14,'d');dot(14,1,'.');dot(13,1);dot(14,2);box(3,1,11,6,'l');rect(8,2,9,4);box(3,8,12,14);rect(5,10,10,10,'m');rect(5,12,9,12,'m')})
icon('Folder',()=>{box(0,2,6,10,'y');box(0,4,14,13,'o');rect(1,3,5,5,'y');box(0,6,15,13,'y');rect(1,7,14,7,'f');rect(1,12,14,12,'o')})
icon('Terminal',()=>{box(0,1,15,14,'n');box(0,1,15,4,'l');rect(2,2,3,3,'r');rect(5,2,6,3,'y');art(2,6,'g/.g/..g/.g/g');rect(7,10,11,11,'g')})
icon('Chip',()=>{for(let x of [3,6,9,12]){rect(x,0,x,15);rect(0,x,15,x)}box(2,2,13,13,'g');box(5,5,10,10,'n');dot(4,4,'w');rect(7,6,9,6,'m')})
icon('Keyboard',()=>{box(0,3,15,13,'l');for(let y of [5,7,9])for(let x=2;x<14;x+=3)rect(x,y,x+1,y);rect(4,11,11,11);rect(1,12,14,12,'m');rect(11,9,13,9,'d')})
icon('Mouse',()=>{art(7,0,'k/k/kkkk/...k/kkkk/k');round(3,4,12,14,'l');rect(4,6,5,12,'w');rect(4,8,11,8);rect(7,4,8,8);rect(7,6,8,7,'b');rect(5,14,10,14);rect(6,15,9,15)})
icon('Printer',()=>{box(3,0,12,7);round(0,5,15,12,'l');rect(2,8,13,10);rect(2,6,4,6,'t');box(3,9,12,15);rect(5,11,10,11);rect(5,13,8,13)})
start('Internet')
circleIcon('Earth',()=>{disk(7.5,7.5,7.7,'b');art(2,2,'..gggg/.gggg/gggg/gg./.ggg/..ggg/...gggg/....ggg/....gg/....g/....g');art(10,3,'g/g.g/gggg/.ggg/..gg/...g');dot(6,5,'t');dot(8,10,'t');dot(6,2,'w');dot(5,2,'w')})
icon('Browser',()=>{box(0,1,15,14);box(0,1,15,5,'b');box(11,2,13,4);rect(2,3,6,3);rect(2,7,6,12,'p');rect(8,7,13,7);rect(8,9,12,9);rect(8,11,11,11)})
icon('RSS',()=>{box(1,1,14,14,'o');for(let x=3;x<13;x++)for(let y=3;y<=12;y++){let r=Math.hypot(x-3,12-y);if(r<=2||r>=4&&r<6||r>=8&&r<10)dot(x,y,'w')}})
function transfer(up){rect(6,2,9,8,up?'g':'b');for(let i=0;i<5;i++)rect(3+i,7+i,12-i,7+i,up?'g':'b');outline();if(up){let a=grid.slice();for(let j=0;j<=13;j++)for(let i=0;i<16;i++)dot(i,j,a[(13-j)*16+i])}rect(2,14,13,15);rect(2,12,3,13);rect(12,12,13,13)}
icon('Download',()=>transfer(false))
icon('Upload',()=>transfer(true))
icon('Link',()=>{art(1,1,'........kkkkk/.......kbbbbbk/......kbkkkkbk/.....kbk...kbk/.....kbk..kbk/.....kbk.kbk/......k.kbk/.......kbk/........k');let a=grid.slice();for(let i=0;i<256;i++)if(a[i]!=='.')grid[255-i]=a[i];line(5,10,10,5);line(5,9,9,5)})
icon('Lock',()=>{round(4,0,11,9,'l');box(6,2,9,8,'.');box(2,6,13,14,'y');rect(3,7,12,7,'f');rect(3,13,12,13,'o');rect(7,9,8,12);rect(6,9,9,10)})
function cloud(){disk(7,7,4.4,'w','w');disk(4,9,3.2,'w','w');disk(11,9,3.2,'w','w');rect(4,9,11,12,'w');rect(3,11,12,11,'s');rect(4,12,11,12,'s');outline()}
icon('Cloud',cloud)
start('Media')
icon('TV',()=>{line(4,0,8,4);line(11,0,7,4);rect(2,13,4,15);rect(11,13,13,15);round(0,4,15,14,'a');round(1,5,11,13,'b');shine(3,6);box(12,6,14,8,'l');rect(12,10,13,10);rect(12,12,13,12)})
icon('Camera',()=>{box(5,2,10,5,'m');box(1,3,3,5,'r');round(0,4,15,13,'m');rect(1,5,14,7,'l');disk(8,9,4.5,'l');disk(8,9,3,'b');dot(7,8,'w');rect(12,6,13,6)})
icon('Headphones',()=>{disk(7.5,8,7.5,'m');disk(7.5,8,5.6,'.');rect(0,10,15,15,'.');round(0,7,4,13,'p');box(3,7,5,14,'n');round(11,7,15,13,'p');box(10,7,12,14,'n')})
icon('Cassette',()=>{box(0,2,15,13,'n');rect(1,3,14,9,'y');round(2,5,13,8);rect(4,6,5,7);rect(10,6,11,7);rect(7,6,8,7,'r');rect(4,11,11,12,'m');dot(5,12);dot(10,12)})
icon('Radio',()=>{line(3,6,12,0);round(0,5,15,14,'r');box(1,6,14,9,'w');rect(10,7,10,8,'d');for(let x=2;x<=8;x+=2)rect(x,10,x,12);box(10,10,13,13,'l')})
icon('Gamepad',()=>{round(1,4,14,11,'l');round(0,6,5,13,'l');round(10,6,15,13,'l');rect(2,5,13,10,'l');rect(2,8,6,8);rect(4,6,4,10);rect(10,9,11,10,'d');rect(12,7,13,8,'r');rect(7,6,8,6,'m')})
icon('Film',()=>{disk(7,7,7,'l');for(let [x,y] of [[7,3],[3,6],[11,6],[5,10],[9,10]])disk(x,y,1.5,'n','n');dot(7,7);rect(7,14,15,14);dot(15,13)})
circleIcon('Play',()=>{disk(7.5,7.5,7.7,'g');for(let i=0;i<4;i++)rect(6,4+i,6+Math.round(i*1.7),4+i),rect(6,11-i,6+Math.round(i*1.7),11-i);dot(4,3,'w')})
start('Utilities')
circleIcon('Clock',()=>{disk(7.5,7.5,7.7);rect(7,3,8,8);line(8,8,11,10);line(8,7,11,9);rect(7,7,8,8,'r');dot(2,7);dot(13,7);dot(7,13)})
icon('Calendar',()=>{box(1,2,14,14);rect(2,3,13,5,'r');rect(4,0,5,3);rect(10,0,11,3);art(4,7,'kkk.k.k/..k.k.k/kkk.kkk/k.....k/kkk...k')})
icon('Calculator',()=>{box(2,0,13,15,'l');box(3,1,12,5,'g');rect(9,2,10,4);for(let x=4;x<=10;x+=3)for(let y=6;y<=12;y+=3)rect(x,y,x+1,y+1);rect(10,9,11,13,'r')})
icon('Settings',()=>{art(0,0,'......kkkk/......kllk/..kk.kllllk.kk/.kllkllllllkllk/.kllllllllllllk/..klllkkkklllk/.klllk....klllk/kllllk....kllllk/kllllk....kllllk/.klllk....klllk/..klllkkkklllk/.kllllllllllllk/.kllkllllllkllk/..kk.kllllk.kk/......kllk/......kkkk')})
icon('Trash',()=>{box(3,4,12,14,'l');box(6,0,9,3);box(1,2,14,5,'m');rect(5,7,5,12,'m');rect(7,7,7,12);rect(10,7,10,12,'m')})
icon('Battery',()=>{rect(14,6,15,9);box(0,4,14,11);for(let x of [2,5,8])rect(x,6,x+1,9,'g')})
icon('Idea',()=>art(0,0,[
 'o....kkkkkk....o',
 '.o.kkyyyyyykk.o.',
 '..kyywwwyyyyyk..',
 '..kywyyyyyyyyk..',
 '..kwyyyyyyyyyk..',
 'o.kyyyyyyyyyyk.o',
 'o.kyykyyyykyyk.o',
 '..kyyykyykyyyk..',
 '..kyyyykkyyyyk..',
 '...kyyykkyyyk...',
 '.o..kyykkyyk..o.',
 'o....kyyyyk....o',
 '.....kkkkkk.....',
 '.....kllllk.....',
 '.....kkkkkk.....',
 '......kkkk......'
].join('/')))
icon('Wrench',()=>{art(1,1,'........kk/.......klk/......kllk/......kllk..kk/......kllkkklk/.....klllllllk/....klllmlllk/...klllmkkkk/..klllmk/.klllmk/klllmk/klkmk/klmk/.kk')})
start('Extras')
icon('Coffee',()=>{round(9,6,15,11,'l');rect(12,8,13,9,'.');round(1,5,11,13,'w');rect(1,5,11,6);rect(2,6,10,6,'h');rect(2,7,2,11,'s');rect(0,14,13,14);for(let x of [4,8])art(x,0,'.m/m/.m/.m')})
icon('Heart',()=>{art(1,2,'.rrrr....rrrr/rrrrrr..rrrrrr/rrwwrrrrrrrrrr/rrwrrrrrrrrrrr/rrrrrrrrrrrrrr/.rrrrrrrrrrrr/..rrrrrrrrrr/...rrrrrrrr/....rrrrrr/.....rrrr/......rr');outline()})
icon('Star',()=>{art(1,1,'......yy/......yy/.....yyyy/.....yyyy/yyyyyyyyyyyyyy/.yyyyyyyyyyyy/..yyyyyyyyyy/...yyyyyyyy/...yyyyyyyy/...yyyyyyyy/..yyyy..yyyy/..yy......yy/..y........y');outline();line(4,6,7,6,'w')})
icon('Sun',()=>art(0,0,[
 '.......oo.......',
 '.......oo.......',
 '..oo...oo...oo..',
 '..ooo......ooo..',
 '...ookkkkkkoo...',
 '....kkyyyykk....',
 '....kyyyyyyk....',
 'ooo.kyyyyyyk.ooo',
 'ooo.kyyyyyyk.ooo',
 '....kyyyyyyk....',
 '....kkyyyykk....',
 '...ookkkkkkoo...',
 '..ooo......ooo..',
 '..oo...oo...oo..',
 '.......oo.......',
 '.......oo.......',
].join('/')))
icon('Storm',()=>{cloud();grid=grid.slice(32).concat(Array(32).fill('.'));art(4,7,'...kkkk/..kyyk/.kyykk/kyyyyyk/kkkyyk/..kyk/.kyk/kkk');line(2,11,1,13,'d');line(13,11,12,13,'d')})
icon('Moon',()=>{disk(7,7.5,6.9,'y','y');disk(10,5,5.8,'.','.');outline();art(10,1,'..d/..d/ddddd/..d/..d');dot(14,8,'d')})
icon('Plant',()=>{art(1,1,'.........gggg/.ggg....ggggg/.gggg..ggggg/..gggg.gg/...ggggg/......g/......g/......g');outline();box(4,9,11,14,'o');box(3,8,12,10,'a');rect(5,11,5,13,'y')})
icon('Trophy',()=>{round(0,3,15,8,'w');box(3,1,12,8,'y');rect(5,7,10,9);rect(6,7,9,8,'y');box(6,9,9,13,'o');box(3,12,12,15,'h');rect(6,13,9,14,'y');rect(5,3,5,6,'w')})

function stroke(c,...points){
 for(let i=2;i<points.length;i+=2)line(...points.slice(i-2,i+2),c)
}
function fillRows(y,c,rows){
 rows.forEach(([a,b],i)=>rect(a,y+i,b,y+i,c))
}
start('Sports')
circleIcon('Baseball',()=>{
 disk(7.5,7.5,7.7)
 for(let i=0;i<2;i++){
  stroke('r',3,3,5,6,5,9,3,12)
  for(const [x,y] of [[3,5],[4,7],[6,8],[4,10],[5,11]])dot(x,y,'r')
  mirror()
 }
 rect(6,14,9,14,'l')
})
icon('Football',()=>{
 fillRows(1,'h',[[11,13],[8,14],[6,14],[5,14],[4,14],[3,14],[3,13],[2,13],[2,12],[2,12],[1,11],[1,10],[1,8],[2,5]])
 line(2,8,7,13,'w');line(8,2,13,7,'w')
 line(5,10,10,5,'k')
 for(let i of [6,8,10])line(i-1,14-i,i+1,16-i,'w')
 outline()
})
circleIcon('Basketball',()=>{
 disk(7.5,7.5,7.7,'o')
 line(1,8,14,7);line(7,1,8,14)
 for(let i=0;i<2;i++){
  stroke('k',3,3,5,6,5,10,4,12)
  mirror()
 }
 line(5,2,6,2,'y')
})
circleIcon('Soccer ball',()=>{
 disk(7.5,7.5,7.7)
 art(5,5,'..kk/.kkkk/kkkkkk/.kkkk/.kkkk')
 stroke('k',3,3,5,4,6,5);line(8,5,10,2);line(10,7,14,7);line(6,9,4,12);line(9,9,11,12)
 art(1,3,'..kk/.kkk/kkk');art(9,1,'kkk/kkk/.kk');art(12,6,'.kk/kkk/.kk')
 rect(3,11,5,12);rect(10,11,12,12);rect(10,13,11,13);rect(4,13,5,13)
})
icon('Baseball glove',()=>{art(1,1,'......aa/...aakaakaa/.aakaakaakaa/.aakaakaakaa/.aakaakaakaa/..ahhaahhaah/..aaaaaaahhh/aaahhhhhhaaa/aahhhhhhhhaa/.ahhhhhhhhaa/.aahhhhhhaah/..aaaaaaaah/...kkkkkkk/...hhyyyhh')
 outline();disk(6,8,3.1);art(5,7,'r.r/.r/r.r')})
icon('Football helmet',()=>{
 disk(7,7,6.8,'b');rect(1,7,7,12);rect(2,7,7,11,'b')
 rect(9,8,14,13,'.');rect(8,7,14,7);rect(8,8,8,11);rect(5,12,8,13)
 disk(6,9,2,'l');shine(3,3);line(11,4,12,6,'d')
 stroke('k',8,10,15,10,15,13,14,14,11,14,8,11);line(12,10,12,14)
})
icon('Scoreboard',()=>{
 for(let x of [2,12])box(x,10,x+2,15,'m')
 box(0,1,15,12,'n');rect(1,2,14,3,'g');rect(8,2,14,3,'r')
 art(2,5,'yyyy..y..yyyy/...y.....y..y/...y..y..y..y/..y......yyyy/.y....y.....y/.y.......yyyy')
})
start('Entertainment')
icon('Popcorn',()=>{
 for(let x of [4,8,12])disk(x,5,2.8,'y')
 for(let x of [6,10])disk(x,3,2.7,'f')
 art(2,4,'..fyfffyff/.ffyffyffff')
 fillRows(6,'k',[[1,14],[1,14],[2,13],[2,13],[2,13],[3,12],[3,12],[3,12],[3,12],[3,12]])
 for(let y=7;y<15;y++){let a=y<8?2:y<11?3:4;rect(a,y,15-a,y,'r');dot(a+1,y,'w');dot(14-a,y,'w');rect(7,y,8,y,'w')}
})
icon('Clapperboard',()=>{
 box(1,6,14,14,'n');rect(2,7,13,8)
 for(let x=2;x<14;x++)for(let y=0;y<2;y++)if((x+y)%4<2)dot(x,7+y,'w')
 for(let x=1;x<=13;x++){const y=4-Math.floor(x/4);rect(x,y,x,y+2);if(x>1&&x<13)dot(x,y+1,x%4<2?'w':'m')}
 rect(3,10,12,10,'w');rect(3,12,7,12,'w');dot(2,6,'r')
})
icon('VHS tape',()=>{
 box(0,2,15,13,'n')
 rect(2,3,13,3,'m');rect(1,4,14,4)
 for(const x of [1,11])art(x,6,'.ww./wkkw/wkkw/.ww.')
 rect(5,5,10,10);rect(6,5,9,10,'w');rect(6,5,9,5,'r');rect(6,7,8,7);rect(6,9,7,9,'m')
 rect(1,11,14,11);rect(3,12,12,12,'m');dot(1,12,'l');dot(14,12,'l')
})
circleIcon('Vinyl record',()=>{
 disk(7.5,7.5,7.7,'n');disk(7.5,7.5,5.9,'n')
 for(let i of [0,1]){line(3,5,5,3,'l');line(5,12,3,10,'m');mirror()}
 disk(7.5,7.5,3.6,'r');rect(7,7,8,8,'y')
})
icon('Guitar',()=>{
 disk(4.5,10.5,4.5,'o','o');disk(7,8,3.6,'o','o')
 for(let i=7;i<14;i++)line(i-1,14-i,i+1,16-i,'h')
 rect(12,1,14,3,'a');outline();disk(6,9,2,'h');line(3,10,5,12)
 line(8,7,13,2,'y');dot(11,1);dot(14,4)
})
icon('Microphone',()=>{
 line(7,10,7,14);line(8,10,8,14);rect(4,14,11,15)
 stroke('k',2,6,2,8,5,11,10,11,13,8,13,6)
 round(4,0,11,9,'l');rect(5,6,10,8,'b')
 for(let y of [2,4]){rect(5,y,6,y);rect(9,y,10,y)}
})
icon('Theater masks',()=>{
 round(0,1,9,9,'p');rect(2,9,7,10);rect(3,9,6,9,'p')
 art(2,3,'kk..kk/....../..kk/.k..k')
 round(6,5,15,13,'y');rect(8,13,13,14);rect(9,13,12,13,'y')
 art(8,7,'kk..kk/....../....../k....k/.kkkk')
})
icon('Ticket stub',()=>{
 box(0,3,15,12,'y');rect(1,4,14,4,'o');rect(1,11,14,11,'o')
 for(let i=0;i<2;i++){rect(0,6,1,9);rect(0,7,0,8,'.');mirror()}
 for(let y of [4,6,8,10])dot(10,y)
 art(3,5,'..k/..k/kkkkk/.kkk/.k.k');rect(12,5,12,10,'r')
})
start('Science')
icon('Microscope',()=>{
 stroke('k',8,4,11,4,14,7,14,10,11,13,7,13)
 stroke('k',9,6,11,6,12,7,12,10,10,12)
 stroke('b',10,5,11,5,13,7,13,10,11,12)
 art(2,0,'....kkk/...kllk/..kkkk/..kbbbk/.kbsbk/kbsbbk/.kbbk/k.kk/kk')
 disk(10,5,2,'l');rect(1,10,9,10);box(4,10,7,14,'m');box(1,13,14,15,'b')
})
icon('Telescope',()=>{
 stroke('k',2,15,7,8,12,15);line(7,8,7,15)
 for(let x=1;x<=13;x++){let y=8-Math.floor(x/2),r=x<4?0:x<9?1:2;rect(x,y-r,x,y+r,x<4?'m':x<9?'b':'y')}
 outline();line(12,1,14,5);line(8,3,10,7);disk(7,8,1.5,'o')
})
icon('Atom',()=>art(0,0,[
 '.......do.......',
 '......d..d......',
 '......d..d......',
 '.ddddd....ddddd.',
 '.o...dddddd...d.',
 '.d...dd..dd...d.',
 '..d.dd....dd.d..',
 '...d.d.rr.d.d...',
 '...d.d.rr.d.d...',
 '..d.dd....dd.d..',
 '.d...dd..dd...d.',
 '.d...dddddd...d.',
 '.ddddd....dddod.',
 '......d..d......',
 '......d..d......',
 '.......dd.......',
].join('/')))
icon('DNA',()=>{
 for(let y=0;y<16;y++){
  let w=Math.round(5*Math.cos((y+.5)*Math.PI/8)),x=7-w,u=7+w
  if(y%2===1)rect(Math.min(x,u),y,Math.max(x,u),y,'m')
  rect(x,y,x+1,y,'d');rect(u,y,u+1,y,'r')
 }
})
icon('Test tube',()=>{
 art(5,0,'kkkkkkkk/kssssssk/kkkkkkk/.kwwwk/.kwwwk/.kwwwk/.kwwwk/.kgggk/.kgwgk/.kgggk/.kgggk/.kgggk/.ktgtk/.ktttk/..kkk')
 disk(3,5,1.5,'g');dot(2,1);dot(4,9)
})
icon('Magnet',()=>{
 for(let i=0;i<2;i++){
  box(1,2,5,10,'r');box(1,2,5,5,'l')
  art(1,10,'krrrrk/.krrrrkk/.krrrrrr/..kkrrrr/....kkkk');mirror()
 }
 rect(6,12,9,13,'r');art(7,0,'.d/d/.d/d')
})
icon('Satellite',()=>{
 for(let x of [0,10]){box(x,5,x+5,11,'d');rect(x+1,8,x+4,8,'s');rect(x+3,6,x+3,10,'s')}
 box(5,4,10,12,'l');rect(6,6,9,7,'y');line(7,12,7,15)
 art(4,0,'...kk/...kk/kwwkkwwk/.kwwwwk/..kkkk')
})
icon('Planet',()=>{
 disk(7.5,7.5,5.9,'p');rect(4,5,11,5,'s');rect(5,11,10,11,'d')
 stroke('k',3,8,0,11,0,13,4,13,11,10,15,6,15,3,12,3)
 stroke('y',2,11,2,12,5,11,11,8,14,5,14,4)
 stroke('k',1,11,5,10,11,7,14,4)
})
start('Transport')
icon('Car',()=>art(0,3,[
 '....kkkkk.......',
 '...kwskwsk......',
 '..kwssksbsk.....',
 '..kssbksbbsk....',
 '.kkkkkkkkkkkkkk.',
 'krrrrrrrrrrrrrrk',
 'korkkrrrrrrkkyyk',
 'krkllkrrrrkllkrk',
 'klkllkllllkllklk',
 '.kkkkkkkkkkkkkk.',
 '...kk......kk...',
].join('/')))
icon('Car front',()=>art(0,2,[
 '....kkkkkkkk....',
 '...krrrrrrrrk...',
 '...kwssssssbk...',
 '..kwsssssssbbk..',
 '..ksssssssbbbk..',
 '.kkkkkkkkkkkkkk.',
 'krrrrrrrrrrrrrrk',
 'kyykrrrrrrrrkyyk',
 'kwwkkkkkkkkkkwwk',
 'krrrkkkkkkkkrrrk',
 'kllkkkwwwwkkkllk',
 '.kkkkkkkkkkkkkk.',
 '..kkk......kkk..',
].join('/')))
icons.at(-1).variantOf='car'
icon('Airplane',()=>{
 art(1,1,'...........www/..........wsww/.........wsww/wwwwwwwwwwww/wwsssssssww/.....wwwww/....wwwwww/...wwwwwww/ww.wwww.ww/wwwwww..ww/.wwww...ww/wwww....ww/..ww....ww/..ww.....w')
 outline();line(2,4,5,4,'b');line(10,10,10,12,'b');line(11,2,12,3)
})
icon('Train',()=>{
 for(let x of [3,11])line(x,11,x===3?0:15,15)
 round(2,0,13,12,'r');box(3,3,12,8,'s');rect(7,4,8,7);rect(6,1,9,1,'y')
 rect(4,9,5,10,'y');rect(10,9,11,10,'y');rect(2,14,13,14);box(6,11,9,13,'l')
})
icon('Bicycle',()=>{
 disk(3,10,3.8,'.');disk(12,10,3.8,'.')
 stroke('d',3,10,6,5,10,5,7,10,3,10);line(5,3,7,10,'d')
 stroke('k',12,10,9,2,12,2,12,3);rect(3,3,6,3);dot(7,10)
})
icon('Rocket',()=>{
 art(1,1,'......rr/.....rrrr/....rrrrrr/....wwwwwl/....wwwwwl/....wwwwwl/...rwwwwwlr/..rrwwwwwlrr/.rrrwwwwwlrrr/.rrrkkkkkkrrr/.r...mmmm...r/.....oyyo/......yy/......oo')
 outline();disk(7.5,5.5,2.3,'b');dot(7,5,'w')
})
icon('Sailboat',()=>{
 for(let y=2;y<=10;y++){rect(7-Math.floor(y*.6),y,6,y,'w');if(y>4)rect(9,y,9+Math.floor((y-5)*.8),y,'b')}
 outline();rect(7,0,8,11);rect(9,1,11,2,'r');rect(0,11,15,11)
 art(1,12,'krrrrrrrrrrrrk/.krrrrrrrrrrk/..kkkkkkkkkk');rect(1,15,14,15,'d')
})
icon('Subway',()=>{
 round(2,0,13,14,'l');rect(3,1,12,4,'n');art(6,1,'yyyy/y..y/yyyy')
 box(3,5,12,10,'b');rect(7,6,8,9);rect(3,11,12,12,'d')
 for(let x of [4,10]){rect(x,11,x+1,12,'y');rect(x,14,x+1,15)}
})
icon('Traffic light',()=>{
 round(4,0,11,15,'n')
 for(let [y,c] of [[3,'r'],[7,'y'],[11,'g']]){
  disk(7.5,y+.5,2,c,c);dot(7,y,'w')
  art(1,y-1,'kkk/.kk/..k');art(12,y-1,'kkk/kk/k')
 }
})
start('Food & Drink')
icon('Pizza slice',()=>{
 for(let i=0;i<12;i++)rect(1+Math.floor(i/2),2+i,14-Math.floor(i/2),2+i,i<2?'a':'y')
 outline();rect(2,4,13,4,'h');for(let [x,y] of [[5,6],[10,7],[7,10]])disk(x,y,1.4,'r','r')
 dot(8,5,'g');dot(6,8,'g')
})
icon('Hamburger',()=>{
 round(1,9,14,13,'a');round(0,8,15,11,'h');rect(2,9,12,9,'y');dot(9,10,'y')
 rect(1,6,14,8);rect(1,7,14,7,'g');for(let x of [3,7,11])dot(x,8,'g')
 fillRows(1,'k',[[5,10],[3,12],[2,13],[1,14],[1,14],[1,14]])
 fillRows(2,'a',[[5,10],[3,12],[2,13],[2,13]])
 for(let x of [4,6,9,11])dot(x,x%2+3,'w')
})
icon('Hot dog',()=>art(0,0,[
 '............kkk.',
 '.........kkkrrkk',
 '........kakrrrrk',
 '.......kakrrrrrk',
 '......kakrryrrk.',
 '.....kakrrryrkk.',
 '....kakrryrrkak.',
 '...kakryrrrkak..',
 '..kakrryrrkak...',
 '.kakrrryrkak....',
 '.kkrryrrkak.....',
 '.kryrrrkak......',
 'krrrrrkak.......',
 'krrrrkak........',
 'kkrrkkk.........',
 '.kkk............',
].join('/')))
circleIcon('Donut',()=>{
 disk(7.5,7.5,7.7,'a');disk(7.5,6.7,6.2,'p','p')
 disk(7.5,7,2.6,'.')
 for(let [x,y,c] of [[4,4,'w'],[8,2,'y'],[11,5,'b'],[3,8,'r'],[10,10,'w'],[6,11,'y']])line(x,y,x+1,y,c)
})
icon('Soda can',()=>{
 round(3,1,12,14,'r');box(4,0,11,2,'l');box(4,13,11,15,'l')
 rect(4,3,4,12,'o');stroke('w',4,10,7,7,9,7,11,5);stroke('w',4,11,7,8,9,8,11,6)
})
icon('Apple',()=>{
 for(let x of [5,10])disk(x,8,4.9,'r','r')
 rect(4,8,11,13,'r');rect(7,13,8,13,'.');outline()
 stroke('k',7,5,7,2,6,0);art(8,0,'..kkkk/.kggk/kggk/kkk');shine(3,5)
})
icon('Beer mug',()=>{
 round(9,5,15,12,'l');rect(11,7,13,10,'.');box(1,3,11,14,'y');rect(2,12,10,13,'l')
 for(let x of [4,7,9])rect(x,6,x,11,'o')
 art(1,0,'....kkk/..kkwwwkk/.kwwwwwwwk/kwwwwwwwwwk/kwwwkwwwkkk/.kkkwkkk/...kwk/....k')
})
icon('Takeout box',()=>{
 stroke('k',2,8,2,4,5,1,10,1,13,4,13,8)
 line(6,6,11,0,'h');line(8,6,14,1,'h')
 art(0,4,'kkkkkkkkkkkkkkkk/.kwwwkwwwwkwwwk/..kwwwkwwkwwwk/..kkkkkkkkkkkk/..kwwwwwwwwlk/..kwwrrrrwwlk/...kwrrrrwwlk/...kwwrrwwlk/...kwrrrrwlk/...kwwwwwwlk/....kkkkkkk')
})
start('Everyday')
icon('Key',()=>{
 stroke('y',2,12,9,5);line(2,13,10,5,'y');rect(2,12,3,14,'y');rect(5,11,6,12,'y')
 disk(10.5,4.5,4,'y','y');outline();disk(11,4,2,'.')
})
icon('Wallet',()=>{
 box(2,3,12,11,'h');box(4,1,13,10,'g');box(6,2,11,8,'t')
 round(1,5,14,14,'h');rect(2,6,13,6,'a');box(9,8,15,11,'a');dot(11,9)
 for(let x=3;x<13;x+=2)dot(x,13,'a')
})
icon('Umbrella',()=>{
 for(let y=2;y<=8;y++){let a=[6,4,3,2,2,1,1][y-2];rect(a,y,15-a,y,'b');rect(6-Math.floor((y-2)/3),y,9+Math.floor((y-2)/3),y,'s')}
 outline();stroke('k',7,9,7,13,8,14,10,14,11,13,11,12);dot(7,0)
 for(let x of [1,5,10,14])dot(x,10)
})
icon('Light switch',()=>{
 round(2,0,13,15,'f');dot(7,2);dot(7,13);box(5,4,10,11,'m');box(6,5,9,9,'w');rect(7,8,8,8,'l')
})
icon('Backpack',()=>{
 round(5,0,10,5,'l');round(0,7,15,13,'b');round(2,2,13,15,'d');round(3,3,12,8,'b');rect(6,4,9,5,'y')
 box(4,9,11,14,'b');rect(5,10,10,10);rect(9,10,9,12,'y')
})
icon('Sunglasses',()=>{
 for(let i=0;i<2;i++){
  stroke('k',0,6,3,3,5,3);round(0,6,6,11,'n');rect(0,6,7,6)
  line(1,9,3,7,'w');dot(4,8,'s');mirror()
 }
})
icon('Alarm clock',()=>{
 line(5,11,2,15);line(10,11,13,15);line(3,2,12,11);line(12,2,3,11)
 for(let i=0;i<2;i++){art(0,0,'..kkk/.krrrk/krrrk/krrk/krk/.k');mirror()}
 disk(7.5,8,6.6,'r');disk(7.5,8,5.3);stroke('k',7,5,7,8,10,8);dot(7,8,'r')
})
icon('Scissors',()=>art(0,0,[
 '..k..........k..',
 '..kk........kk..',
 '..klk......klk..',
 '...klk....klk...',
 '...kwlk..klwk...',
 '....kwlkklwk....',
 '.....klkklk.....',
 '......kyyk......',
 '.....kkkkkk.....',
 '..kkkkk..kkkkk..',
 '.krrrrk..krrrrk.',
 'kr...rk..kr...rk',
 'kr...rk..kr...rk',
 'kr...rk..kr...rk',
 '.krrrk....krrrk.',
 '..kkk......kkk..',
].join('/')))
start('Internet & Tech')
icon('Floppy drive',()=>{
 box(0,3,15,12,'l');rect(1,4,14,4,'w');rect(2,6,13,7);rect(3,8,12,8,'m');rect(2,10,4,10,'g');box(10,9,13,11,'w')
})
icon('Wi-Fi',()=>{
 for(let [x,y] of [[0,3],[3,6],[5,9]]){
  for(let i=0;i<2;i++){let d=3-Math.floor(x/2);stroke('d',x,y+d,x+d,y,7,y);stroke('d',x,y+d+1,x+d,y+1,7,y+1);mirror()}
 }
 rect(7,13,8,14)
})
icon('Ethernet plug',()=>{
 box(5,8,10,15,'b');box(3,6,12,12,'d');box(2,1,13,10,'s')
 for(let x=4;x<=11;x++)rect(x,2,x,5,x%2?'o':'k')
 box(5,6,10,10,'w');rect(4,11,11,11,'b')
})
icon('Webcam',()=>{
 box(6,9,9,14,'m');round(2,13,13,15,'l');round(0,2,15,10,'n');disk(7.5,6,5,'l');disk(7.5,6,3.4,'b');rect(7,5,8,7);dot(6,5,'w');dot(13,4,'r')
})
icon('USB stick',()=>{
 box(4,0,11,6,'l');for(let x of [6,9])rect(x,2,x,3)
 round(3,5,12,15,'b');rect(4,6,4,13,'s');rect(6,12,9,13);rect(7,7,8,9,'d')
})
circleIcon('CD-ROM',()=>{
 disk(7.5,7.5,7.7,'l')
 for(let x=1;x<15;x++)for(let y=1;y<15;y++){
  if(Math.hypot(x-7.5,y-7.5)>6.6)continue
  const a=Math.atan2(y-7.5,x-7.5)
  dot(x,y,['p','s','b','s','w','l','l','y','g','s','w','l'][Math.floor((a+Math.PI)*6/Math.PI)])
 }
 disk(7.5,7.5,3.5,'w');disk(7.5,7.5,2,'.')
})
icon('Chat bubbles',()=>{
 round(5,5,15,12,'g');art(10,12,'kggk/.kgk/..kk')
 round(0,1,11,9,'b');art(2,9,'kbbk/kbk/kk');for(let x of [3,5,7])dot(x,5)
})
icon('Server rack',()=>{
 for(let y of [0,5,10]){
  round(1,y,14,y+5,'l');rect(3,y+2,7,y+3,'n');dot(10,y+2,'r');rect(12,y+2,12,y+3,'t')
 }
})
start('Arts & Culture')
icon('Paintbrush',()=>{
 art(1,1,'............oo/...........oyo/..........oyo/.........oyo/........oyo/.......oyo/......llh/.....lll/..bbdll/.bbbd/.bbbd/.bbd/bbd/bb')
 outline();line(5,8,7,10)
})
icon('Palette',()=>{
 disk(7.5,7.5,6.9,'a','a');disk(12,12,3.6,'.','.');outline()
 disk(8,10,1.6,'.');for(let [x,y,c] of [[4,6,'o'],[7,3,'r'],[11,5,'g'],[12,8,'d'],[4,10,'b']])disk(x,y,1.35,c,c)
})
icon('Picture frame',()=>{
 box(0,1,15,14,'y');box(2,3,13,12,'s');rect(10,5,11,6,'o')
 for(let i=0;i<5;i++)rect(7-i,7+i,7+i,7+i,'t')
 for(let i=0;i<3;i++)rect(10-i,9+i,10+i,9+i,'g')
 rect(1,13,14,13,'h')
})
icon('Museum',()=>{
 box(1,12,14,14,'l');rect(0,14,15,15);rect(1,14,14,14,'l')
 for(let x of [1,5,9,12])box(x,5,x+2,12,'w')
 for(let y=0;y<=5;y++){let a=Math.max(0,7-Math.round(1.5*y));rect(a,y,15-a,y);if(y>0&&y<5)rect(a+1,y,14-a,y,'f')}
 rect(7,2,8,3,'h')
})
icon('Sculpture',()=>{
 art(2,0,'....kkkkk/...kwwwwlk/..kwllwlwlk/..klwwwwklk/..kwkkwwwlk/.kwwwlwkkk/..kwllwlk/..kwwwllk/...kkwwlk/....kwllkk/..kkwwwlllk/.kwwwwwwlllk/kwwwwwwllllk/kkkkkkkkkkkk')
 box(4,13,12,15,'l')
})
icon('Fountain pen',()=>{
 art(1,1,'..........bbb/.........bbbb/........bbbbb/.......bbbbb/......yybbb/.....kkkyy/..ffffkkk/..fffffk/.fffkff/.ffkff/.fkfff/fkfff/ffff/f')
 outline();dot(5,9);line(9,6,13,2,'s')
})
icon('Open book',()=>{
 for(let i=0;i<2;i++){
  art(0,2,'kkkkkk../kfffffkk/kffffffk/kfkkkffk/kffffffk/kfkkkkfk/kffffffk/kfkkkffk/kffffffk/kffffffk/kkkkkkfk/krrrrrkk/kkkkkkkk');mirror()
 }
})
icon('Typewriter',()=>{
 box(3,0,12,8);rect(5,2,10,2);rect(5,4,8,4);rect(1,6,14,7);rect(0,5,1,7)
 round(1,7,14,14,'b');box(0,12,15,15,'d')
 for(let y of [8,10])for(let x=3;x<14;x+=2)dot(x-(y===10?1:0),y)
 rect(4,13,11,13,'w')
})

start('Symbols')
icon('Lightning bolt',()=>{
 fillRows(1,'y',[[10,11],[9,11],[8,10],[7,10],[6,9],[5,9],[4,12],[3,11],[6,10],[6,9],[5,8],[5,7],[4,6],[4,5]])
 outline();line(7,9,5,13,'o');line(6,5,9,2,'w')
})
icon('Shamrock',()=>{
 art(1,1,'....tt..tt/...tgtttttt/...tgtttttt/....tttttt/.tt..tttt..tt/tggtt.tt.ttggt/tttttttttttttt/.tttttttttttt/tttttttttttttt/ttttt.tt.ttttt/.ttt..tt..ttt/......tt/.....tt/....tt')
 outline()
})
icon('Devil horns',()=>{art(1,0,'...kk/..kyyk.....kk/..kyyk....kyyk/..kyyk....kyyk/..kyyk....kyyk/..kyykkk..kyyk/..kyykyykkkyyk/.kkyykyykyykyk/kykyyyyykyykyk/kykyykkkkyyyok/.kyyyyyykyyook/.kyyyykkyyyok/..kyyyyyyyyok/...kyyyyyyyok/...kkkkkkkkkk')})
icon('External link',()=>{
 stroke('k',6,3,1,3,1,14,12,14,12,9)
 stroke('k',6,4,2,4,2,13,11,13,11,9)
 rect(8,1,14,2,'d');rect(13,1,14,7,'d')
 for(let i=5;i<14;i++)rect(i,14-i,i+1,15-i,'d')
})
circleIcon('Target',()=>{for(let r of [7.7,5.6,3.6,1.6])disk(7.5,7.5,r,r===5.6||r===1.6?'w':'r')})
icon('Sparkles',()=>{
 for(const [x,y,r,c] of [[6,8,6,'y'],[12,3,2,'b'],[12,13,1,'p']])
 for(let i=-r;i<=r;i++){let a=Math.floor((r-Math.abs(i))**2/r);rect(x-a,y+i,x+a,y+i,c)}
 outline();dot(6,8,'w')
})
icon('Infinity',()=>{
 for(let i=0;i<2;i++){
  stroke('k',8,7,5,4,2,4,0,6,0,9,2,11,5,11,8,8)
  stroke('p',8,8,5,5,2,5,1,6,1,9,2,10,5,10,8,7)
  stroke('k',7,8,5,6,3,6,2,7,2,8,3,9,5,9,7,7);mirror()
 }
})
for(let face=1;face<=6;face++)icon('Dice '+face,()=>{
 round(1,1,14,14,'r');rect(2,12,13,13,'h')
 const pip=(x,y)=>rect(x,y,x+1,y+1,'w')
 if(face%2)pip(7,6)
 if(face>=2){pip(3,3);pip(10,9)}
 if(face>=4){pip(10,3);pip(3,9)}
 if(face===6){pip(3,6);pip(10,6)}
})
start('Newsroom')
function sheet(c='w'){box(2,1,13,14,c);for(let y of [4,7,10])rect(4,y,11,y)}
icon('Draft',()=>{sheet();line(6,13,14,5);line(6,15,15,6);line(7,13,14,6,'y');dot(6,14);dot(5,15)})
icon('Published',()=>{sheet('f');disk(10,10,5.6,'g');stroke('k',7,10,9,12,13,8)})
icon('Sources',()=>{box(0,3,11,15,'l');sheet();rect(4,12,8,12,'d');rect(9,0,11,5,'r')})
icon('Quote',()=>{for(let x of [1,9])art(x,3,'.kkkk/kbbbbk/kbbbbk/kbbbbk/.kkbbk/..kbbk/.kbbk/kbbk/kkk')})
icon('Correction',()=>{
 art(1,2,'........kkkk/.......krrrkk/......krrrrrrk/.....krrrrrrk/....krrrrrrk/...kwkrrrrk/..kwwkrrrk/.kwwwwkkk/kwwwwwlk/.kwwwlk/..kkkk');rect(7,13,14,13)
})
icon('Breaking',()=>{
 box(4,8,7,14,'l');box(0,5,4,10,'n')
 for(let x=3;x<=11;x++){let t=Math.floor((x-3)/2);rect(x,5-t,x,10+t);rect(x,6-t,x,9+t,'r')}
 rect(11,1,11,14);line(13,4,15,2);line(13,10,15,12);rect(13,7,15,7)
})
icon('Pushpin',()=>{
 line(0,13,4,9)
 art(2,1,'......kk/.....krrk/.....krrrk/....krrrrrk/..kkrrrrrrrk/.krrrrrrrkk/krrrrrrkk/.krrrrk/..krrrk/...krk/....k');line(7,5,9,3,'w')
})
function hourglass(state){
 for(const y of [0,13])box(1,y,14,y+2,'h')
 for(let j=0;j<5;j++){
  const x=2+j
  rect(x,3+j,15-x,3+j)
  rect(x,12-j,15-x,12-j)
  const top=state==='full'||(state==='running'&&j>=3)
  const bottom=state==='empty'||(state==='running'&&j===0)
  rect(x+1,3+j,14-x,3+j,top?'y':'w')
  rect(x+1,12-j,14-x,12-j,bottom?'y':'w')
  if(!top)dot(x+1,3+j,'s')
  if(!bottom)dot(14-x,12-j,'s')
 }
 if(state==='running'){
  rect(7,7,7,10,'o')
  rect(6,11,9,11,'y')
 }
}
icon('Hourglass',()=>hourglass('running'))
for(const state of ['full','empty']){
 icon('Hourglass '+state,()=>hourglass(state))
 icons.at(-1).variantOf='hourglass'
}
start('Weather')
function puff(){for(let [x,y,r] of [[4,7,3.4],[7,5,4.1],[11,7,3.5]])disk(x,y,r,'w','w');rect(3,7,12,9,'w');outline();rect(4,9,11,9,'l')}
icon('Rain',()=>{puff();for(let x of [4,8,12])line(x,12,x-1,15,'d')})
icon('Snow',()=>{
 puff()
 for(const x of [3,8,13])art(x-1,13,'.d./dbd/.d.')
 dot(5,12,'d');dot(10,12,'d')
})
icon('Fog',()=>{puff();for(let y of [11,13,15])rect(y===13?0:2,y,y===13?13:15,y,'m')})
function cloudBank(){
 art(0,5,'....kkkk/...kwwwlk/..kwwwwwlk/.kkwwwwwwkkk/kwwwwwwwwwwlk/kwwwwwwwwwwlk/.klllllllllk/..kkkkkkkkk')
}
icon('Partly sunny',()=>{disk(10,5,4.6,'y');dot(4,0);dot(15,0);dot(15,9);cloudBank()})
icon('Cloudy night',()=>{art(5,0,'...kk/..kyk/.kyyk/kyyyk/kyyyyk/kyyyyykkk/kyyyyyyyyk/.kyyyyyyk/..kkkkkk');art(12,0,'.k/kkk/.k');cloudBank()})
icon('Wind',()=>{
 art(1,1,'....kk/...k..k/......k/kkkkkk/.........ddd/............d/............d/dddddddddddd/........../..kkkkkkk/.........k/......k..k/.......kk')
})
icon('Temperature',()=>{round(5,0,10,12);disk(7.5,11.5,4,'r');rect(6,3,9,9,'w');rect(7,5,8,11,'r');for(let y of [2,4,6])rect(11,y,13,y)})
icon('Humidity',()=>{fillRows(1,'b',[[7,8],[7,8],[6,9],[5,10],[5,10],[4,11],[3,12],[3,12],[2,13],[2,13],[3,12],[3,12],[4,11],[6,9]]);outline();shine(4,8)})
start('Bookshelf')
function book(c){round(2,1,13,14,c);rect(4,2,4,11);box(3,11,13,14,'f')}
icon('Hardcover',()=>{book('t');rect(6,4,11,6,'y');rect(7,8,10,8,'w')})
icon('Reading list',()=>{sheet('f');for(let y of [4,7,10]){dot(5,y,'f');dot(4,y,'d')}rect(9,1,11,5,'r');dot(10,5,'f')})
icon('E-reader',()=>{round(2,0,13,15,'n');box(3,1,12,12,'f');for(let y of [3,5,7,9])rect(5,y,y===9?8:10,y);rect(7,13,8,13,'w')})
icon('Audiobook',()=>art(0,0,[
 '.....kkkkkk.....',
 '...kkbbbbbbkk...',
 '..kbbkkkkkkbbk..',
 '.kbkk......kkbk.',
 '.kk..........kk.',
 '..kkkk....kkkk..',
 '..kwwwkkkkwwwk..',
 'kkkwwwwkkwwwwkkk',
 'kbkwlwwkkwwlwkbk',
 'kbkwllwkkwllwkbk',
 'kbkwwwwkkwwwwkbk',
 'kbkwllwkkwllwkbk',
 'kkkwwwwkkwwwwkkk',
 '..kkkkwkkwkkkk..',
 '......kkkk......',
 '................',
].join('/')))
icon('Library',()=>{for(let [x,y,c] of [[1,3,'r'],[5,1,'b'],[9,4,'g']]){box(x,y,x+4,13,c);rect(x+1,y+2,x+3,y+2,'f');rect(x+1,11,x+3,11)}rect(0,14,15,15)})
icon('Ribbon marker',()=>art(0,0,[
 '................',
 '...kkkkkkkkkk...',
 '..khhkhkrrrkhk..',
 '..khhkhkrrrkhk..',
 '..khhkhkrrrkhk..',
 '..khhkhkrkrkhk..',
 '..khhkhkkhkkhk..',
 '..khhkhhhhhhhk..',
 '..khhkhhhhhhhk..',
 '..khhkhhhhhhhk..',
 '..khhkhhhhhhhk..',
 '..kkkkkkkkkkkk..',
 '..kkfffffffffk..',
 '..kkfffffffffk..',
 '...kkkkkkkkkk...',
 '................',
].join('/')))
icon('Page turn',()=>{box(1,1,13,14,'f');rect(3,4,10,4);rect(3,6,8,6);for(let y=8;y<=14;y++){rect(21-y,y,13,y,'.');rect(7,y,21-y,y);rect(8,y,20-y,y,'b')}})
icon('Reading time',()=>{book('o');disk(10,10,5.7);stroke('k',10,7,10,10,13,10);dot(10,10,'r')})
start('Television')
icon('Remote',()=>{round(4,0,11,15,'n');rect(5,1,6,2,'r');disk(7.5,6,2.6,'b');for(let x of [5,7,9])for(let y of [10,12])dot(x,y,'w')})
icon('Pause',()=>{for(let x of [2,9])box(x,2,x+4,13,'b')})
icon('Stop',()=>round(2,2,13,13,'r'))
function skip(){for(let x of [1,8])for(let i=0;i<6;i++)rect(x+i,2+i,x+i,13-i,'b');outline()}
icon('Fast forward',skip)
icon('Rewind',()=>{skip();mirror()})
icon('Replay',()=>{disk(7.5,8,6.8,'g');disk(7.5,8,4.7,'.');rect(0,0,6,7,'.');art(1,0,'k....k/kk..kgk/kgkkggk/kggggk/kgggk/kggggk/kkkkkkk')})
icon('Captions',()=>{round(0,2,15,13,'n');for(let x of [2,9])art(x,5,'.wwww/ww/ww/ww/ww/.wwww')})
icon('Watchlist',()=>{box(1,1,12,14,'l');for(let i=0;i<5;i++)rect(4+i,3+i,4+i,11-i,'d');disk(11,11,4.5,'g');rect(9,11,13,11);rect(11,9,11,13)})
start('Sports desk')
function axes(){stroke('k',1,1,1,14,15,14)}
icon('Bar chart',()=>{axes();for(let [x,y,c] of [[3,8,'r'],[7,5,'y'],[11,1,'g']])box(x,y,x+3,14,c)})
icon('Trend',()=>{axes();stroke('t',3,11,7,7,9,9,14,4);stroke('k',3,10,7,6,9,8,14,3);stroke('k',10,3,14,3,14,7)})
icon('Standings',()=>{box(0,1,15,14);rect(1,2,14,4,'b');for(let y of [5,8,11])rect(1,y,14,y);for(let x of [4,10])rect(x,2,x,13);rect(1,6,3,7,'y')})
icon('Home plate',()=>{
 box(1,1,14,8)
 for(let i=0;i<7;i++){
  rect(1+i,8+i,14-i,8+i)
  rect(2+i,8+i,13-i,8+i,'l')
  rect(3+i,8+i,12-i,8+i,'w')
 }
 rect(13,2,13,7,'l')
})
icon('Field goal',()=>{for(let x of [1,12])box(x,0,x+2,9,'y');box(6,8,9,15,'y');box(1,7,14,9,'y');rect(2,6,2,8,'y');rect(13,6,13,8,'y')})
icon('Pennant',()=>{rect(1,1,2,15);for(let x=3;x<15;x++){let n=Math.floor((x-3)/3);rect(x,1+n,x,10-n);rect(x,2+n,x,9-n,'r')}rect(4,2,4,9,'w')})
icon('Whistle',()=>{box(5,4,15,9,'l');disk(5,8,5,'b');disk(5,8,2.7,'s');rect(8,5,12,7,'b');rect(10,4,11,5);for(let x of [8,11,14])line(11,2,x,0)})
icon('Jersey',()=>{art(1,2,'...bb....bb/..bbbkkkkbbb/.bbbbbbbbbbbb/bbbbbwwwwbbbbb/bbbbbbbbwbbbbb/wwbbbbbwbbbbww/..bbbbbwbbbb/..bbbbwbbbbb/..bbbbwbbbbb/..bbbbwbbbbb/..bbbbbbbbbb/..wwwwwwwwww');outline()})
start('Web tools')
icon('Copy',()=>{box(1,1,10,11,'s');box(5,4,14,14);for(let y of [6,8,10])rect(7,y,12,y)})
icon('Share',()=>{stroke('k',12,3,3,8,12,13);for(let [x,y] of [[12,3],[3,8],[12,13]])disk(x,y,2.9,'b')})
icon('Filter',()=>{for(let y=2;y<=8;y++)rect(y-1,y,16-y,y,'b');rect(7,8,8,13,'b');outline();rect(3,3,12,3,'s')})
icon('Sort',()=>{for(let i of [0,1]){line(4,2,4,13);line(5,2,5,13);stroke('k',1,5,4,2,5,2,8,5);grid.reverse()}})
icon('Grid',()=>{for(let x of [1,9])for(let y of [1,9])box(x,y,x+5,y+5,x===y?'b':'s')})
icon('List',()=>{for(let y of [2,7,12]){box(0,y,2,y+2,'b');rect(5,y,15,y+1)}})
icon('Expand',()=>{for(let i=0;i<2;i++){rect(1,1,6,2);rect(1,2,2,6);rect(9,1,14,2);rect(13,2,14,6);grid.reverse()}})
icon('Close',()=>{for(let i=2;i<14;i++){rect(i-1,i,i+1,i,'r');rect(14-i,i,16-i,i,'r')}outline()})
start('Community')
function person(x,y,c){round(x-4,y+4,x+4,y+8,c);disk(x,y,3.6,'a')}
icon('Profile',()=>person(8,5,'b'))
icon('Readers',()=>{person(4,4,'p');person(11,4,'g');person(8,7,'b')})
icon('Subscribe',()=>{box(0,2,14,12,'f');stroke('k',1,3,7,8,13,3);disk(11,11,4.5,'g');rect(11,9,11,13);rect(9,11,13,11)})
icon('Inbox',()=>{box(3,1,12,11);rect(5,3,10,3);rect(5,5,9,5);box(0,7,15,14,'b');rect(5,7,10,9,'w');stroke('k',5,7,5,10,10,10,10,7)})
icon('Postcard',()=>{box(0,2,15,13,'f');rect(7,4,7,11);box(10,3,14,7,'r');rect(9,9,13,9);rect(9,11,13,11);disk(4,7,2.8,'y')})
icon('Location',()=>{for(let y=14;y>=7;y--){let n=Math.floor((14-y)*.7);rect(7-n,y,8+n,y,'r')}disk(7.5,6,5.6,'r','r');outline();disk(7.5,6,3)})
icon('Gift',()=>{for(let x of [3,8])round(x,1,x+4,5,'y');box(2,6,13,14,'b');box(1,5,14,8,'s');box(6,5,9,14,'y')})
icon('Guestbook',()=>{round(2,1,13,14,'p');box(5,3,11,8,'f');rect(7,5,9,5);rect(6,10,10,10);for(let y of [3,6,9,12])rect(0,y,3,y)})

start('Signs')
function triangle(invert=false){
 for(let y=0;y<14;y++){
  const a=Math.floor(y/2),r=invert?14-y:1+y
  rect(7-a,r,8+a,r)
  if(y>1&&y<13)rect(8-a,r,7+a,r,invert?'r':'y')
  if(invert&&y>5&&y<11)rect(10-a,r,5+a,r,'w')
 }
}
icon('Warning',()=>{triangle();rect(7,5,8,9);rect(7,11,8,12)})
icon('Yield',()=>triangle(true))
icon('Stop sign',()=>{box(4,0,11,15,'r');rect(0,4,15,11);for(let i=1;i<5;i++){rect(4-i,i,11+i,15-i);rect(5-i,i,10+i,15-i,'r')}rect(4,1,11,14,'r');rect(1,5,14,10,'r');art(1,5,'ww.www.www.www/w...w..w.w.w.w/ww..w..w.w.www/.w..w..w.w.w../ww..w..www.w..')})
icon('No entry',()=>{disk(7.5,7.5,7.8,'r');box(2,6,13,9)})
icon('Prohibited',()=>{disk(7.5,7.5,7.8,'r');disk(7.5,7.5,5.4);for(let d=-1;d<=1;d++)line(3,3+d,12,12+d,'r');line(5,3,12,10);line(3,5,10,12)})
icon('Caution',()=>{for(let y=0;y<15;y++){let i=Math.min(y,14-y);rect(7-i,y+1,7+i,y+1);rect(8-i,y+1,6+i,y+1,'o')}rect(7,4,7,9);dot(7,11)})
icon('Red flag',()=>{rect(2,1,3,15);art(4,1,'kkkkk/krrrrkkkkkk/krrrrrrrrrk/krrrrrrrrrk/krrrrrrrrrk/krrrrrrrrrk/kkkkkrrrrrk/.....kkkkkk')})
start('Status')
icon('Alert',()=>{round(3,3,12,13,'r');box(1,12,14,15,'m');shine(5,5);rect(7,0,8,1,'o');line(0,2,2,4,'o');line(13,4,15,2,'o');rect(0,8,1,8,'o');rect(14,8,15,8,'o');rect(9,5,11,11,'o')})
circleIcon('Success',()=>{disk(7.5,7.5,7.7,'g');for(let i=0;i<2;i++)stroke('k',3,7+i,6,10+i,12,4+i)})
circleIcon('Error',()=>{disk(7.5,7.5,7.7,'r');for(let i=0;i<2;i++){line(4,4+i,11,11+i);line(4,11+i,11,4+i)}})
circleIcon('Question',()=>{disk(7.5,7.5,7.7,'s');art(5,3,'.kkkk/kk..kk/kk..kk/...kk/..kk/..kk/..kk//..kk/..kk')})
icon('Exclamation',()=>{art(5,0,'.kkkk/krrrrk/krrrrk/krrrrk/krrrrk/.krrk/.krrk/.krrk/.krrk/..kk//..kk/.krrk/.krrk/..kk')})
icon('Plus',()=>{rect(6,2,9,13,'g');rect(2,6,13,9,'g');outline()})
icon('Minus',()=>{box(1,5,14,10,'r')})
icon('New',()=>{round(0,2,15,13,'b');art(1,5,'k..k.kkk.k...k/kk.k.k...k...k/k.kk.kk..k.k.k/k..k.k...k.k.k/k..k.kkk..k.k.')})

function face(c='y'){disk(7.5,7.5,7.8,c);if(c==='y')art(4,12,'o......o/.oooooo')}
function eyes(){rect(4,5,5,7);rect(10,5,11,7)}
function smile(){art(4,9,'k......k/.k....k/..kkkk')}
function laugh(){art(4,9,'kkkkkkkk/.krrrrk/..kkkk')}
function happyEyes(){art(3,4,'.kk....kk/k..k..k..k')}
start('Faces')
icon('Smile',()=>{face();eyes();smile()})
icon('Wink',()=>{face();rect(4,6,6,6);rect(10,5,11,7);smile()})
icon('Joy',()=>{face();happyEyes();laugh();for(const x of [0,12])art(x,6,'..k/.kbk/kbbk/ksbk/.kk')})
icon('Heart eyes',()=>{face();for(const x of [2,9])art(x,4,'rr.rr/rrrrr/.rrr/..r');laugh()})
icon('Cool',()=>{face();art(1,4,'kkkkkkkkkkkkkk/.kwkkk..kwkkk/.kkkkk..kkkkk/..kkk....kkk');smile()})
icon('Surprised',()=>{face();eyes();disk(7.5,10.5,2.4,'k')})
icon('Sad',()=>{face();eyes();art(4,9,'..kkkk/.k....k/k......k');art(11,8,'b/bb/bb')})
icon('Angry',()=>{face('r');eyes();line(3,4,6,6);line(9,6,12,4);art(5,10,'.kkkk/k....k')})
start('Reactions')
icon('Grin',()=>{face();happyEyes();art(3,8,'kkkkkkkkkk/kwwwwwwwwk/.kwwwwwwk/..kkkkkk')})
icon('Thinking',()=>{face();eyes();line(3,3,6,4);line(9,3,12,2);line(5,10,10,9);art(4,10,'.....kkkk/kk.kkfffk/kakfffkk/kfaakk/.kaak/..kk')})
icon('Nervous',()=>{face();eyes();box(4,9,11,12);for(let x of [6,8,10])rect(x,10,x,11);art(11,0,'..k/.kbk/.kbk/kbsbk/kbbbk/.kkk')})
icon('Sleeping',()=>{face();art(3,6,'k..k..k..k/.kk....kk');disk(7.5,10.5,1.6,'k');art(10,0,'ddddd/...d/..d/.d/ddddd')})
icon('Neutral',()=>{face();eyes();rect(5,10,10,10)})
icon('Tongue',()=>{face();eyes();rect(3,9,12,9);art(6,10,'krrrrk/krrkrk/krrrrk/.kkkk')})
icon('Halo',()=>{face();eyes();smile();art(1,0,'..kkkkkkkkkk/kksssssssssskk/kbbkkkkkkkkbbk/.kkkkkkkkkkkk')})
icon('Devilish',()=>{face('p');art(0,0,'k..............k/kpk..........kpk/kppk........kppk/kpppk......kpppk/.kppp......pppk');eyes();line(3,4,6,6);line(9,6,12,4);smile()})
start('Gestures')
function thumb(){
 art(1,0,'......kk/.....kyyk/.....kyyk/.....kyyk/....kyyk/...kyyykkkkkk/..kyyyyyyyyyok/kkkkyyyyyyyyok/kbbkyyyyyykkk/kbbkyyyyyyyok/kbbkyyyyyykk/kbbkyyyyyyok/ksbkyyyyykk/kkkkyyyyyok/....kkkkkk')
}
icon('Thumbs up',thumb)
icon('Thumbs down',()=>{thumb();grid.reverse()})
icon('Peace',()=>{art(1,0,'..kk....kk/.kyyk..kyyk/.kyyk..kyyk/..kyykkyyk/..kyykkyyk/...kyyyykk/...kyykkyykk/.kkkyykyykyyk/kyyykkkyykyyk/kyyyyykkkkyyk/kyyyykyyyyook/.kyyyyyyyyok/.kyyyyyyyook/..kyyyyyook/...kkkkkkk')})
icon('Wave',()=>{art(0,0,'.......kk/....kkkyyk/...kyykyykkk/..kkyykyykyyk/.kykyykyykyyk/.kykyykyykyyk/.kykyyyyyyyyk/..kyyyyyyyyykkk/..kyyyyyyyyykyk/..kyyyyyyyyyyok/...kyyyyyyyyyok/...kyyyyyyyyok/....kyyyyyyok/.....kyyyyok/......kkkkk');line(0,3,2,1,'d');line(13,0,15,2,'d')})
function pointRight(){art(0,2,'....kkkkk/...kyyyyykkkkkk/..kyyyyyyyyyyyyk/kkkyyyyyyyyyyyok/kbkkyyyyykkkkkk/kbkyyyyyyyk/kbkyyyyykk/kbkyyyyyyk/kbkyyyyykk/kskyyyyyok/kkkoooook/...kkkkk')}
icon('Point right',pointRight)
icon('Folded hands',()=>{art(0,0,'......kkkk/.....kykkyk/.....kykkyk/.....kykkyk/....kyykkyyk/....kyykkyyk/...kyyykkyyyk/...kyyykkyyyk/..kyyyykkyyyyk/.kkyyyokkoyyykk/kbbkyok..koykbbk/kbbbk....kbbbk/kbbbk......kbbbk/kbbk........kbbk/kkk..........kkk');for(let y=0;y<16;y++)for(let x=0;x<8;x++)dot(15-x,y,grid[y*16+x])})
icon('Eyes',()=>{for(let x of [0,8]){round(x,3,x+7,12);rect(x+2,2,x+5,2);rect(x+2,13,x+5,13);rect(x+1,6,x+3,10);dot(x+2,7,'w')}})
icon('Muscle',()=>art(0,0,[
 '....kkkkk',
 '...kyyyyyk',
 '...kykykyk',
 '...kyykkkk',
 '...kyyyyk',
 '..kyykkk...kk',
 '..kyyok..kkyykk',
 '.kyyyok.kywwyyyk',
 '.kyyyokkyyyyyyok',
 'kyyyyokyyyyyyyok',
 'kyyyyyyyyyyyyook',
 'koyyyyyykkooook',
 'koyyyyyyyyyyook',
 '.kooyyyyyyyook',
 '...kkkoooookk',
 '......kkkkk',
].join('/')))
start('Favorites')
icon('Fire',()=>{art(1,0,'......k/.....krk/.....krrk/....krrrk/..k.krrork/.krkkrrorrkk/.krroroorrkrk/krrrooyoorrrk/krooooyyooork/kroooyyyyoork/krooyyyyyyoork/.kroyyyyyyork/.kroyyyyyyork/..kroyyyyrk/...kkrrrkk/.....kkk'.replace(' ',''))})
icon('Hundred',()=>{art(1,1,'..rr..rrr..rrr/.rrr.r..r.r..r/..r..r..r.r..r/..r.r..r.r..r/.r..r..r.r..r/.r..r..r.r..r/r...rrr..rrr');for(let y of [10,13]){line(1,y+1,14,y-1,'r');line(1,y+2,14,y,'r')}})
icon('Broken heart',()=>{art(1,2,'.rrrr....rrrr/rrrrrr..rrrrrr/rrrrrr.rrrrrrr/rrrrr.rrrrrrrr/rrrrrr.rrrrrrr/rrrrrrr.rrrrrr/.rrrrr.rrrrrr/..rrr.rrrrrr/...rrr.rrrr/....rrr.rr/.....r.rr/......r');outline();shine(2,3)})
icon('Balloon',()=>{stroke('k',7,10,9,12,7,14,7,15);disk(7.5,5.5,5.7,'r');rect(6,11,9,11);shine(4,2)})
icon('Party popper',()=>{for(let y=0;y<9;y++)rect(4-Math.floor(y/3),5+y,4+Math.min(y,8-y)*2-Math.floor(y/3),5+y,'y');art(1,5,'...y/..yyy/..ryyy/..rryyy/.yyrryyy/.yyyrryyy/.ryyyrr/rrryy/yrr/yy/y');outline();art(6,0,'...r....b/b.r....b/.b.rr/..b..r.yy/....p/..g..p.rr/.........r/.....gg')})
icon('Cake',()=>{for(let x of [4,8,12]){dot(x,0,'r');dot(x,1,'o');rect(x,2,x,5)}box(1,5,14,13,'a');rect(2,6,13,8,'w');rect(2,10,13,10,'r');for(let x of [3,7,11])dot(x,9,'w');rect(0,14,15,14)})
icon('Gem',()=>{art(1,3,'...bbbbbbbb/..bssbddbsbb/.bssbddddbsbb/bbbbbbbbbbbbbb/.dbbsbbbbbbbd/..dbbsbbbbbd/...dbbsbbbd/....dbsbbd/.....dbbd/......dd');outline();stroke('k',0,6,15,6);stroke('k',5,3,4,6,7,13);stroke('k',10,3,11,6,8,13)})
icon('Rainbow',()=>{
 for(let i=0;i<8;i++){
  const r=7.8-i*.82
  for(let x=0;x<16;x++)for(let y=0;y<=9;y++){
   if(Math.hypot(x-7.5,9-y)<r)dot(x,y,'kroygbpk'[i])
  }
 }
 for(const x of [0,9])art(x,9,'..kkk/.kwwwk/kkwwwkk/kwwwwwk/kssswsk/.kkkkk')
})
start('Nature')
icon('Flower',()=>{for(let [x,y] of [[7,3],[12,6],[10,11],[5,11],[3,6]])disk(x,y,3.6,'p');disk(7.5,7,3.4,'y')})
icon('Sunflower',()=>{rect(7,9,8,15);art(2,11,'ggg.....ggg/.ggg...ggg/..ggg.ggg');for(let i=0;i<8;i++)disk(Math.round(7.5+4*Math.cos(i*Math.PI/4)),Math.round(5+4*Math.sin(i*Math.PI/4)),2.5,'y');disk(7.5,5,3.8,'h')})
icon('Leaf',()=>{art(1,1,'..........gg/.......ggggg/.....ggggggg/...ggggggggg/..gggggggggg/.ggggggggggg/.gggggggggg/.gggggggggg/.ggggggggg/.gggggggg/..ggggg');outline();line(1,14,11,4);line(4,7,4,11);rect(7,8,10,8)})
icon('Tree',()=>{box(6,8,9,15,'h');for(const [x,y] of [[4,7],[11,7],[7,4]])disk(x,y,4.4,'g','g');outline();stroke('k',4,7,7,10,11,6)})
icon('Mushroom',()=>{disk(7.5,8,7.3,'r');rect(0,10,15,15,'.');rect(0,9,15,9);round(5,9,10,15,'f');rect(6,9,9,9);for(let [x,y] of [[3,6],[7,3],[11,6]])disk(x,y,1.3,'w','w')})
icon('Globe',()=>{
 // Classroom globe with a tilted axis and pedestal.
 stroke('k',12,0,14,2,15,4,15,7,14,9,11,12,5,12,2,9)
 line(3,10,13,0)
 rect(7,12,9,14);rect(4,15,12,15);rect(6,14,10,14)
 disk(7,5,5.5,'b')
 art(3,1,'..ggg/.ggg/ggg...gg/.g...gggg/..gg..gg/...gg..g/...g/...g')
})
icon('Wave crest',()=>{art(1,2,'.....ssssss/....sbbbbsss/...sbbddddds/..sbbddd..ds/..bbbdd/...bbbd/..bbbbb/...bbbbs...s/.sbbbbbbsssbb/sbbbbbbbbbbbbb/dddddddddddddd');outline();stroke('w',3,10,6,11,8,10,11,11)})
icon('Snowflake',()=>{for(let a=0;a<4;a++){rect(7,0,7,7,'d');line(4,1,7,4,'d');line(10,1,7,4,'d');line(3,3,7,7,'d');grid=grid.map((_,i)=>i%16===15?'.':grid[(14-i%16)*16+(i>>4)]||'.')}disk(7,7,2.2,'s','d')})
start('Animals')
icon('Cat',()=>{art(1,1,'o............o/oo..........oo/ooo........ooo/oooooooooooooo/oooooooooooooo/oooooooooooooo/oooooooooooooo/oooooooooooooo/oooooooooooooo/.oooooooooooo/..oooooooooo/...oooooooo');outline();eyes();art(5,8,'..kk/..kk/kk..kk');for(let y of [8,10]){rect(0,y,3,y);rect(12,y,15,y)}})
icon('Dog',()=>{round(3,2,12,14,'a');for(let x of [0,11])round(x,2,x+4,9,'h');rect(6,5,6,6);rect(9,5,9,6);round(4,8,11,13);rect(6,8,9,9);box(6,11,9,15,'r')})
icon('Elephant',()=>art(0,0,[
 '.....kkkkkk.....',
 '.kkkkllllllkkkk.',
 'klllkllllllklllk',
 'kmmkllllllllkmmk',
 'kmmkllllllllkmmk',
 'kmmklkllllklkmmk',
 'kmmklkllllklkmmk',
 'kmmklllkklllkmmk',
 'klklwkllllkwlklk',
 '.kkkwkllklkwkkk.',
 '...kwkllklkwk...',
 '....k.kllk.k.kk.',
 '......kllkkklllk',
 '.......kllllllk.',
 '........kkkkkk..'
].join('/')))
icon('Gorilla',()=>art(0,0,[
 '.....kkkkkk.....',
 '...kknnnnnnkk...',
 '..knnnnnnnnnnk..',
 '..knmmmmmmmmnk..',
 '.kknkmmmmmmknkk.',
 'knkmaakkkkaamknk',
 'knkmwkaaaakwmknk',
 '.knmaaaaaaaamnk.',
 '..knakkaakkank..',
 '.knaaaaaaaaaank.',
 '.kmakkkkkkkkamk.',
 '.kmaaaaaaaaaamk.',
 '..knaaaaaaaank..',
 '...knnnnnnnnk...',
 '....kkkkkkkk....',
 '................'
].join('/')))
icon('Goat',()=>art(0,0,[
 '..kk........kk..',
 '..khk......khk..',
 '..kahk....khak..',
 '...khkkkkkkhk...',
 'kk.kawwwwwwak.kk',
 'kakkwwwwwwwwkkak',
 '.kawwkwwwwkwwak.',
 '..kkwkwwwwkwkk..',
 '...kwwwwwwwwk...',
 '....kaaaaaak....',
 '....kakaakak....',
 '.....kaaaak.....',
 '.....kkkkkk.....',
 '.....kwwwwk.....',
 '......kwwk......',
 '......kkkk......'
].join('/')))
icon('Fox',()=>art(0,0,[
 'k..............k',
 'kk............kk',
 'kok..........kok',
 'kowkkkkkkkkkkwok',
 'kowwoooooooowwok',
 'kooooooooooooook',
 '.kooooooooooook.',
 'kookkooooookkook',
 'kwwokooooookowwk',
 '.kwwwoooooowwwk.',
 '..kwwwoooowwwk..',
 '...kwwkkkkwwk...',
 '....kwkkkkwk....',
 '.....kwwwwk.....',
 '......kkkk......',
 '................'
].join('/')))
icon('Frog',()=>art(0,0,[
 '................',
 '..kkk......kkk..',
 '.kgggk....kgggk.',
 'kgwwwgkkkkgwwwgk',
 'kgwkkwggggwkkwgk',
 'kgwkkwggggwkkwgk',
 '.kggggggggggggk.',
 'kggggggggggggggk',
 'kggkggggggggkggk',
 'kgfgkkkkkkkkgfgk',
 '.kffffffffffffk.',
 '..kkffffffffkk..',
 '....kkkkkkkk....',
 '................',
 '................',
 '................'
].join('/')))
icon('Owl',()=>art(0,0,[
 'k..............k',
 'khk..........khk',
 'kahkkkkkkkkkkhak',
 'khhaaaahhaaaahhk',
 'khkkkkahhakkkkhk',
 'kkwwwwkkkkwwwwkk',
 'kwykkywkkwykkywk',
 'kwykkywkkwykkywk',
 'kkwwwwkookwwwwkk',
 '.kkkkkhoohkkkkk.',
 '.khhaahkkhaahhk.',
 '..khahahhahahk..',
 '...khahaahahk...',
 '....kkkkkkkk....',
 '................',
 '................'
].join('/')))
icon('Penguin',()=>art(0,0,[
 '.....kkkkkk.....',
 '....knnnnnnk....',
 '...knnnnnnnnk...',
 '...knwwnnwwnk...',
 '...kwkwwwwkwk...',
 '...kwwwoowwwk...',
 '..knnwwyywwnnk..',
 '..knwwwwwwwwnk..',
 '.knkwwwwwwwwknk.',
 '.knkwwwwwwwwknk.',
 'knnkwwwwwwwwknnk',
 'kk.knwwwwwwnk.kk',
 '...knnwwwwnnk...',
 '..kkkknnnnkkkk..',
 '.koookkkkkkoook.',
 '.kkkkk....kkkkk.'
].join('/')))
icon('Octopus',()=>art(0,0,[
 '.....kkkkkk.....',
 '...kkrrrrrrkk...',
 '..krffrrrrffrk..',
 '..krfrrrrrrfrk..',
 '.krrrrrrrrrrrrk.',
 '.krrkkrrrrkkrrk.',
 '.krrkkrrrrkkrrk.',
 '.krrrrrrrrrrrrk.',
 '..krrrrkkrrrrk..',
 'kkkrrrrrrrrrrkkk',
 'krkrrkrrrrkrrkrk',
 'krrrkkrkkrkkrrrk',
 '.kkk.krkkrk.kkk.',
 '....krrkkrrk....',
 '....kkk..kkk....',
 '................'
].join('/')))
icon('Whale',()=>art(0,0,[
 '...d.d.d........',
 '....ddd.........',
 '.....d..........',
 '.............kk.',
 '....kkkk....kbbk',
 '..kkbbbbkk..kbk.',
 '.kbssbbbbbk.kbk.',
 'kbbbbbbbbbbkbk..',
 'kbbkbbbbbbbbbk..',
 'kbbbbbbbbbbbk...',
 'kkkwwbbbbbbk....',
 '.kwwwwwwwwk.....',
 '..kkwwwwkk......',
 '....kkkk........'
].join('/')))
icon('Turtle',()=>art(0,0,[
 '................',
 '................',
 '................',
 '....kkkkk.......',
 '...kgtgtgk..kkk.',
 '..kttgggttkkgggk',
 '.kggtgggtgkkgkgk',
 '.kgggtttggkggggk',
 'ktttttttttkkggk.',
 '.kyyyyyyyyggkk..',
 '..kkggkkggkk....',
 '...kggkkggk.....',
 '...kkk.kkk......'
].join('/')))
icon('Snake',()=>art(0,0,[
 '........kkkkk...',
 '.......kgggggk..',
 '......kgwkkgggk.',
 '......kgggggggk.',
 '.......kkkggkk..',
 '........kgkk..r.',
 '.......kgk.rrr..',
 '.......kgk....r.',
 '........kgk.....',
 '...kkkkkkggk....',
 '..kgggggggggk..k',
 '.kgkkkkkkkkgkkgk',
 'kggggggggggkgggk',
 '.kkkkkkkkkkkkkk.'
].join('/')))
icon('Dinosaur',()=>art(0,0,[
 '.........kkkkkk.',
 '........kggggggk',
 '........kgkggggk',
 '........kggggggk',
 '.......kggkkkkkk',
 '......kgggyww...',
 '.....kgggykkk...',
 'k...kggggyk.....',
 'kk.kgggggykk....',
 'kgkggggggyk.....',
 'kgggggggyk......',
 '.kgggggyk.......',
 '..kkggkgk.......',
 '....kgkgk.......',
 '....kgkkgk......',
 '....kkk.kkk.....'
].join('/')))
icon('Paw',()=>{for(let [x,y] of [[2,6],[6,3],[10,3],[14,6]])disk(x,y,2,'a');art(3,8,'...kkkk/..kaaaak/.kaaaaaak/kaaaaaaaak/kaaaaaaaak/kaaakkaaak/.kkk..kkk')})
icon('Bee',()=>{round(3,1,7,7,'s');round(7,0,11,7,'s');rect(0,9,3,9);round(2,6,13,13,'y');rect(4,7,5,12);rect(8,7,9,12);dot(11,8);line(12,6,14,4);dot(14,3)})
icon('Butterfly',()=>{for(let x of [0,9]){round(x,3,x+6,9,'b');round(x+1,9,x+5,13,'p');disk(x+3,6,1.4,'s','s')}rect(7,5,8,12);line(4,0,7,4);line(11,0,8,4)})
icon('Ghost',()=>{disk(7.5,7,6.8);box(1,7,14,14);rect(2,6,13,12,'w');eyes();for(let x of [3,7,11]){rect(x,14,x+1,14,'.');rect(x,13,x+1,13)}rect(7,9,8,10)})
icon('Skull',()=>{round(4,8,11,15);round(1,1,14,11);rect(5,11,10,11,'w');for(let x of [5,10])disk(x,6,2,'k');rect(7,9,8,10);for(let x of [6,9])rect(x,13,x,14)})
icon('Alien',()=>{
 fillRows(1,'g',[[6,9],[4,11],[3,12],[2,13],[2,13],[2,13],[3,12],[3,12],[4,11],[5,10],[6,9],[7,8]])
 outline()
 art(3,5,'kk......kk/kkk....kkk/.kk....kk/....../...kkkk')
})

start('Navigation')
for(const direction of ['Up','Down'])icon(direction,()=>{
 arrow()
 grid=grid.map((_,i)=>grid[direction==='Up'?(15-i%16)*16+(i>>4):(i%16)*16+15-(i>>4)])
})
start('Computing')
icon('Folder open',()=>{
 box(0,2,6,12,'y');box(0,4,12,13,'o');rect(1,3,5,5,'y')
 box(2,5,11,10,'w')
 for(let y=7;y<=13;y++){
  const x=Math.floor((13-y)/2)
  rect(x,y,x+12,y)
  if(y>7&&y<13)rect(x+1,y,x+11,y,y===8?'f':'y')
 }
})
icon('Unlocked',()=>{
 round(7,0,14,8,'l');box(9,2,12,7,'.');rect(10,5,15,9,'.');rect(12,4,14,4)
 box(1,6,12,14,'y');rect(2,7,11,7,'f');rect(2,13,11,13,'o');rect(6,9,7,12);rect(5,9,8,10)
})
start('Playback')
for(const [level,name] of ['Mute','Volume low','Volume medium','Volume high'].entries()){
 icon(name,()=>{
  for(let x=2;x<=7;x++)rect(x,9-x, x,6+x,'b')
  rect(1,6,5,9,'b');outline();rect(1,6,2,9,'s');rect(3,6,3,9)
  if(!level)for(let i=0;i<2;i++){line(10,5+i,14,9+i,'r');line(10,9+i,14,5+i,'r')}
  else for(let i=0;i<level;i++){
   const x=10+2*i
   rect(x,7-i,x,8+i)
   if(i){dot(x-1,6-i);dot(x-1,9+i)}
  }
 })
}
start('Utilities')
for(const [level,name] of [[0,'Empty'],[1,'Low'],[2,'Half'],[4,'Full'],[5,'Charging']]){
 icon('Battery '+name.toLowerCase(),()=>{
  rect(14,6,15,9);box(0,4,14,11)
  if(level===5)art(3,1,'.....kk/....kyk/...kyyk/..kyyk/.kyyykkk/kyyyyyyk/kkkyyyk/..kyyk/.kyyk/.kyk/.kk')
  else for(let i=0;i<level;i++)rect(2+3*i,6,3+3*i,9,level===1?'r':level===2?'o':'g')
 })
}
start('Weather')
for(const dawn of [true,false])icon(dawn?'Sunrise':'Sunset',()=>{
 disk(7.5,11,5.2,dawn?'y':'o')
 rect(0,11,15,15,'.');rect(0,11,15,11);rect(2,13,13,13,'d');rect(5,15,10,15,'d')
 for(const x of [1,14]){line(x,5,x===1?2:13,6);dot(x,9)}
 art(5,0,dawn?'..kk/.kkkk/kkkkkk/..kk/..kk':'..kk/..kk/kkkkkk/.kkkk/..kk')
})

start('Gallery views')
icon('Mosaic',()=>{
 box(0,0,9,9,'b');box(11,0,15,4,'s');box(11,6,15,9)
 box(0,11,4,15);box(6,11,15,15,'s')
})
icon('Masonry',()=>{
 box(0,0,6,8,'b');box(0,10,6,15,'s')
 box(9,0,15,5,'s');box(9,7,15,15)
})
icon('Compact grid',()=>{
 for(let y of [1,6,11])for(let x of [1,6,11])box(x,y,x+3,y+3,x===y?'b':'s')
})
icon('Carousel',()=>{
 box(3,1,12,14,'b');rect(5,3,6,4,'w')
 for(const x of [0,14])box(x,3,x+1,12)
})
icon('Filmstrip',()=>{
 box(1,0,14,9,'s');art(3,3,'.......yy/...t...yy/..ttt.t/.ttttttt/tttttttttt')
 for(let x of [0,6,12])box(x,11,x+3,15,x===6?'b':'w')
})
icon('Columns',()=>{
 for(let x of [0,6,12])box(x,1,x+3,14,x===0?'b':'s')
})
icon('Split view',()=>{
 box(0,1,15,14,'s');box(0,1,6,14)
 for(const y of [4,7,10])rect(2,y,4,y)
 rect(8,3,13,12,'b')
})
icon('Table',()=>{
 box(0,1,15,14);rect(1,2,14,4,'b');rect(5,2,5,13);rect(10,2,10,13)
 for(let y of [5,8,11])rect(1,y,14,y)
})
icon('Cards',()=>{
 for(let x of [0,9]){box(x,1,x+6,14);box(x,1,x+6,7,x?'s':'b')
 rect(x+2,9,x+4,9);rect(x+2,11,x+3,11)}
})
icon('Details',()=>{
 for(let y of [1,9]){box(0,y,5,y+5,y===1?'b':'s')
 rect(8,y+1,15,y+2);rect(8,y+4,13,y+4)}
})

start('Navigation')
icon('Refresh',()=>{
 for(let i=0;i<2;i++){
  art(1,1,'....kkkkkk...k/..kkggggggk.kk/.kgggkkkkkgkgk/kggkk....kgggk/kgk.....kggggk/kk.....kkkkkkk')
  grid.reverse()
 }
})
function undoArrow(){
 art(0,1,'.....k/....kk/...kgk/..kggkkkkkkk/.kggggggggggk/kggggggggggggk/.kgggkkkkkkgggk/..kggk.....kggk/...kgk......kgk/....kk......kgk/.....k......kgk/............kkk')
}
icon('Undo',undoArrow)
icon('Redo',()=>{undoArrow();mirror()})
icon('More',()=>{for(const x of [0,6,12])round(x,6,x+3,9,'b')})
for(const plus of [true,false])icon(plus?'Zoom in':'Zoom out',()=>{
 line(9,10,13,14);line(10,9,14,13);line(9,9,14,14)
 disk(6,6,5.9,'b');disk(6,6,4.6,'s','s')
 rect(3,6,9,6)
 if(plus)rect(6,3,6,9)
})
icon('Fullscreen exit',()=>{
 for(let i=0;i<2;i++){
  rect(1,5,6,6);rect(5,1,6,6)
  rect(9,5,14,6);rect(9,1,10,6)
  grid.reverse()
 }
})
icon('Clear filter',()=>{
 for(let y=2;y<=8;y++)rect(y-1,y,16-y,y,'b')
 rect(7,8,8,13,'b');outline();rect(3,3,12,3,'s')
 for(let i=0;i<2;i++){line(10,9+i,15,14+i,'r');line(10,14+i,15,9+i,'r')}
})
start('Messages')
function replyArrow(){
 art(0,1,'......k/.....kk/....kbk/...kbbk/..kbbbkkkkk/.kbbbbbbbbbbk/kbbbbbbbbbbbbk/.kbbbbbbbbbbbbk/..kbbbkkkkbbbbk/...kbbk...kkbbk/....kbk.....kbk/.....kk......kbk/......k.......kk/...............k')
}
icon('Reply',replyArrow)
icon('Forward mail',()=>{replyArrow();mirror()})
icon('Attachment',()=>{
 stroke('k',12,4,12,12,10,14,5,14,3,12,3,3,5,1,8,1,10,3,10,11,9,12,6,12,5,11,5,4,6,3,7,3,8,4,8,10)
})
icon('Send',()=>{
 for(let y=1;y<=14;y++)rect(1,y,Math.min(2*y,2*(15-y)),y,'s')
 for(let y=2;y<=13;y++)rect(0,y,Math.min(3,Math.floor(Math.min(y,15-y)/2)),y,'.')
 rect(3,7,14,8,'b');outline()
 rect(2,7,10,8)
})

start('Lunar phases')
const phases=['New moon','Waxing crescent','First quarter','Waxing gibbous',
 'Full moon','Waning gibbous','Last quarter','Waning crescent']
phases.forEach((name,phase)=>circleIcon(name,()=>{
 // Northern Hemisphere convention. The lit side grows from right to left.
 const edge=[1,0.68,0,-0.68,-1,-0.68,0,0.68][phase]
 for(let y=0;y<16;y++){
  const radius=Math.sqrt(Math.max(0,6.7**2-(y-7.5)**2))
  for(let x=0;x<16;x++){
   const horizontal=(x-7.5)*(phase>4?-1:1)
   dot(x,y,horizontal>radius*edge?'y':'n')
  }
 }
 for(const [x,y] of [[4,5],[5,4],[5,5],[10,6],[11,6],[10,7],[6,10],[7,11],[10,12]]){
  dot(x,y,grid[16*y+x]==='y'?'o':'d')
 }
}))

// Shared folded corner for the file formats.
start('Files')
function filePage(){
 box(2,0,13,15)
 for(let y=0;y<4;y++)rect(10+y,y,13,y,'.')
 art(9,0,'k/kk/ksk/kssk/kkkkk')
}
icon('Document',()=>{
 filePage()
 rect(4,3,7,4,'d')
 for(const y of [7,9,11,13])rect(4,y,y===13?8:11,y)
})
function wordmark(word,x,y,color){
 const glyphs={
  A:'.x./x.x/xxx/x.x/x.x',P:'xxx/x.x/xxx/x../x..',I:'xxx/.x./.x./.x./xxx',
  D:'xx./x.x/x.x/x.x/xx.',F:'xxx/x../xx./x../x..',
  Z:'xxx/..x/.x./x../xxx'
 }
 for(const c of word){art(x,y,glyphs[c].replaceAll('x',color));x+=4}
}
icon('PDF',()=>{filePage();box(0,6,14,14,'r');wordmark('PDF',2,8,'w')})
icon('ZIP',()=>{
 filePage()
 for(let j=1;j<7;j++)rect(5+j%2,j,6+j%2,j)
 box(0,7,14,15,'y');wordmark('ZIP',2,9,'k')
})
icon('Spreadsheet',()=>{
 filePage();box(1,5,14,14,'w');rect(2,6,13,7,'g')
 for(const x of [5,10])rect(x,6,x,13)
 for(const y of [8,11])rect(2,y,13,y)
 rect(6,9,9,10,'s')
})
icon('Code file',()=>{
 filePage()
 box(0,6,15,14,'n')
 art(2,8,'..w....g.w/.w....g...w/w....g.....w/.w...g....w/..w.g....w')
})
icon('Image file',()=>{
 filePage();box(3,5,12,13,'s');rect(5,6,6,7,'y')
 art(4,8,'.....t/....ttt/.t.ttttt/tttttttt/gggggggg')
})

start('Text editing')
icon('Bold',()=>{
 rect(3,2,5,13)
 for(const y of [2,7,12])rect(2,y,10,y+1)
 for(const y of [3,8]){rect(10,y,12,y+3);rect(11,y+1,13,y+2)}
})
icon('Italic',()=>{
 rect(7,2,13,3);rect(2,12,8,13)
 for(let y=4;y<=11;y++){const x=10-Math.floor(y/2);rect(x,y,x+2,y)}
})
icon('Underline',()=>{
 for(const x of [3,11])rect(x,1,x+1,9)
 rect(4,9,11,10);rect(5,10,10,11);rect(2,14,13,14,'d')
})
icon('Strikethrough',()=>{
 art(3,1,'..kkkkkk/.kkkkkkkk/kk......kk/kk/.kkk/..kkkkk/...kkkkk/......kkk/........kk/kk......kk/.kkkkkkkk/..kkkkkk')
 rect(0,7,15,7,'r')
})
for(const align of ['left','center','right','justify'])icon('Align '+align,()=>{
 for(let i=0;i<4;i++){
  const width=align==='justify'||i%2===0?14:8
  const x=align==='right'?15-width:align==='center'?8-width/2:1
  rect(x,2+i*3,x+width-1,3+i*3)
 }
})
for(const direction of ['increase','decrease'])icon('Indent '+direction,()=>{
 for(let y of [1,5,9,13])rect(y===1||y===13?1:8,y,14,y+1)
 art(1,5,direction==='increase'?'d/dd/ddd/dddd/ddd/dd':'...d/..dd/.ddd/dddd/.ddd/..dd')
})

start('Interface')
for(const on of [false,true]){
 icon('Toggle '+(on?'on':'off'),()=>{
  for(let y=3;y<=12;y++){
   const inset=[3,2,1,0,0,0,0,1,2,3][y-3]
   rect(inset,y,15-inset,y)
   if(y>3&&y<12)rect(inset+1,y,14-inset,y,on?'g':'l')
  }
  disk(on?10.5:4.5,7.5,3.8)
 })
 icon(on?'Checkbox checked':'Checkbox',()=>{
  box(1,1,14,14,on?'s':'w')
  if(on)for(let i=0;i<2;i++)stroke('k',3,7+i,6,10+i,12,4+i)
 })
 icon(on?'Radio selected':'Radio button',()=>{
  disk(7.5,7.5,6.6)
  if(on)disk(7.5,7.5,3.5,'b')
 })
}
icon('Dropdown',()=>{
 box(0,3,15,12);box(7,3,15,12,'s');art(9,7,'kkkkk/.kkk/..k');rect(2,7,5,7,'m')
})
icon('Sliders',()=>{
 for(const [x,y] of [[4,3],[11,8],[6,13]]){
  rect(1,y,14,y);box(x-2,y-2,x+2,y+1,'b')
 }
})

start('Connectivity')
icon('Bluetooth',()=>{
 round(2,0,13,15,'d')
 stroke('w',5,4,11,10,7,13,7,2,11,5,5,11)
})
icon('Airplane mode',()=>{
 art(0,0,'.......bb/.......bb/.......bb/.......bb/......bbbb/....bbbbbbbb/..bbbbbbbbbbbb/.bbbbbbbbbbbbbb/......bbbb/.......bb/.......bb/......bbbb/.....bbbbbb/.......bb')
 outline();rect(7,1,7,10,'s')
})
for(const [i,strength] of ['none','low','medium','high'].entries())icon('Signal '+strength,()=>{
 for(let j=0;j<4;j++)box(4*j,11-3*j,4*j+2,14,j<[0,1,2,4][i]?'d':'w')
})
icon('Offline',()=>{
 art(0,2,'.....kkkkkk/...kk......kk/.kk..........kk/k....kkkkkk....k/...kk......kk/..k..........k/......kkkk/....kk....kk/.......kk/.......kk')
 for(let i=0;i<2;i++)line(1,1+i,14,14+i,'r')
})

start('Privacy')
function eye(){
 fillRows(3,'w',[[6,9],[4,11],[3,12],[2,13],[1,14],[1,14],[2,13],[3,12],[4,11],[6,9]])
 outline();disk(7.5,7.5,4.2,'b');disk(7.5,7.5,2.3,'k');dot(7,7,'w')
}
icon('Eye',eye)
icon('Eye off',()=>{
 eye()
 for(let j=-1;j<=1;j++)line(1,14+j,14,1+j,j===0?'r':'k')
})
icon('Shield',()=>{
 fillRows(1,'b',[[7,8],[4,11],[2,13],[2,13],[2,13],[2,13],[2,13],[2,13],[3,12],[3,12],[4,11],[5,10],[6,9],[7,8]])
 outline()
 for(let y=1;y<=14;y++)for(let x=2;x<8;x++)if(grid[y*16+x]==='b')dot(x,y,'s')
})
icon('Incognito',()=>{
 fillRows(1,'k',[[4,6],[9,11],[3,12],[3,12],[3,12],[2,13]])
 rect(3,1,5,3);rect(10,1,12,3);rect(3,5,12,5,'m')
 rect(0,7,15,8);rect(6,11,9,11)
 for(const x of [4,11]){disk(x,12,3.1,'s');dot(x-1,11,'w')}
})
icon('Fingerprint',()=>{
 stroke('k',1,7,1,4,4,1,10,1,14,5,14,9)
 stroke('k',1,12,3,10,3,6,6,3,9,3,12,6,12,11,14,13)
 stroke('k',2,14,5,11,5,7,7,5,8,5,10,7,10,12,12,14)
 stroke('d',5,14,7,12,7,7);line(8,13,9,15)
})

start('Wayfinding')
circleIcon('Compass',()=>{
 disk(7.5,7.5,7.7,'f')
 for(const [x,y] of [[7,2],[13,7],[8,13],[2,8]])dot(x,y)
 art(3,3,'.........k/.......krk/.....krrk/....krrrk/...krrrk/..ksssk/.ksssk/.kssk/ksk/k')
})
icon('Map',()=>{
 for(let x=1;x<=14;x++){
  const dy=x<6?Math.floor((5-x)/2):x<11?Math.floor((x-5)/2):Math.floor((15-x)/2)
  rect(x,1+dy,x,12+dy,x<6?'g':x<11?'s':'y')
 }
 stroke('w',1,9,6,4,10,8,14,4);outline()
 rect(5,1,5,12);rect(10,3,10,14)
})
icon('Directions',()=>{
 for(let i=0;i<8;i++){rect(7-i,i,8+i,i);rect(7-i,15-i,8+i,15-i)}
 for(let i=0;i<6;i++){rect(7-i,i+2,8+i,i+2,'d');rect(7-i,13-i,8+i,13-i,'d')}
 art(5,4,'....w/....ww/wwwwwww/wwwwww/ww..w/ww/ww/ww')
})
icon('Breadcrumbs',()=>{
 box(0,6,3,9);box(12,6,15,9,'b')
 for(let x of [5,8])art(x,5,'k/.k/..k/.k/k')
})

start('Retro internet')
icon('Modem',()=>{
 box(0,5,15,13,'l');rect(1,6,14,7,'w');rect(1,8,14,8)
 for(const x of [2,4,6,8])rect(x,10,x,11,x===8?'r':'t')
 rect(11,10,13,11);rect(2,14,4,14);rect(11,14,13,14)
 stroke('k',12,4,12,2,10,0)
})
icon('Dial-up',()=>{
 art(1,1,'..kkkkkkkkkk/.kbbbbbbbbbbk/kbbkkkkkkkkbbk/kbbk......kbbk/kkkk......kkkk')
 stroke('k',0,9,3,9,4,6,6,14,8,7,10,12,11,9,15,9)
})
icon('CRT monitor',()=>{
 round(0,0,15,12,'a');round(2,1,13,9,'n')
 art(4,3,'g/.g/..g/.g/g...ggg')
 rect(2,10,6,10);dot(12,10,'t');box(4,12,11,15,'a');rect(2,15,13,15)
})
icon('Guest counter',()=>{
 box(0,3,15,12,'n')
 art(2,5,'www..w..www/w.w.ww..w.w/w.w..w..www/w.w..w....w/www.www.www')
 rect(1,11,14,11,'m')
})
icon('Web ring',()=>{
 for(let i=0;i<2;i++){
  stroke('k',2,6,2,5,6,1,8,1,11,4)
  art(9,1,'...k/..kk/.kbk/kbbk/kkkk')
  grid.reverse()
 }
 disk(7.5,7.5,3.6,'b');art(6,6,'ggg/.g/..gg')
})
icon('Construction',()=>{for(const x of [2,11]){box(x,3,x+2,14,'l');round(x-1,0,x+3,4,'o')}box(0,5,15,11);for(let y=6;y<=10;y++)for(let x=1;x<=14;x++)if((x+y)%6<3)dot(x,y,'o')})

start('Time')
for(let hour=1;hour<=12;hour++)circleIcon('Clock '+hour,()=>{
 disk(7.5,7.5,7.7)
 rect(7,2,8,7,'d')
 const angle=hour*Math.PI/6,dx=Math.sin(angle),dy=-Math.cos(angle)
 for(let i=0;i<256;i++){
  const x=i%16-7.5,y=(i>>4)-7.5
  const distance=x*dx+y*dy
  if(distance>=0&&distance<=4.4&&Math.abs(x*dy-y*dx)<0.86)dot(i%16,i>>4)
 }
 rect(7,7,8,8,'r')
})
icon('Stopwatch',()=>{
 box(5,0,10,2,'r');rect(7,2,8,4);line(12,4,14,2);line(13,1,15,3)
 disk(7.5,9,6.7);stroke('k',4,6,8,9,8,5);rect(7,8,8,9,'r')
})
icon('Timer',()=>{
 round(1,1,14,14,'r');disk(7.5,7.5,5.4,'w')
 for(let y=3;y<=7;y++)for(let x=8;x<13;x++)if(grid[y*16+x]==='w')dot(x,y,'o')
 rect(7,3,8,8);rect(8,7,11,8);rect(3,15,4,15);rect(11,15,12,15)
})

start('Accessibility')
circleIcon('Contrast',()=>{
 for(let y=0;y<16;y++){rect(0,y,15-y,y,'w');rect(16-y,y,15,y)}
})
icon('Text size',()=>{
 art(0,6,'..k/..k/.k.k/.k.k/kkkkk/k...k/k...k')
 art(6,2,'....dd/....dd/...dddd/...d..d/..dd..dd/..dd..dd/..dddddd/.dd....dd/.dd....dd/dd......dd/dd......dd')
})
icon('Wheelchair',()=>{
 round(0,0,15,15,'d')
 art(5,1,'.ww/.ww//ww/ww/wwwww/ww/wwwwww/...www/....ww/.....www')
 stroke('w',4,7,2,9,2,11,4,13,7,13,9,11)
})
icon('Hearing',()=>{
 stroke('k',2,5,2,4,5,1,9,1,12,4,12,7,8,11,8,13,6,15,4,15,2,13)
 stroke('k',4,6,4,5,6,3,8,3,10,5,10,6,8,8)
 stroke('d',4,7,6,7,7,8,7,9,5,11)
 rect(14,4,14,7,'d')
})

start('Developer')
function gitNode(x,y,c='b'){disk(x,y,2.4,c)}
icon('Git branch',()=>{
 rect(3,2,3,13);stroke('k',3,11,6,8,10,8,12,6,12,3)
 gitNode(3,3);gitNode(3,12);gitNode(12,3,'g')
})
icon('Git commit',()=>{
 rect(0,7,15,8);disk(7.5,7.5,5,'b');disk(7.5,7.5,2.7)
})
icon('Git merge',()=>{
 rect(3,2,3,13);stroke('k',3,4,6,7,10,7,12,9,12,12)
 gitNode(3,3,'p');gitNode(3,12,'p');gitNode(12,12,'g')
})
icon('Database',()=>{
 for(const y of [10,6,2]){
  round(1,y,14,y+5,'b');rect(3,y+1,4,y+4,'s');rect(11,y+1,13,y+4,'d')
 }
 round(1,0,14,5,'s');rect(3,0,12,0);rect(4,1,11,1,'w')
})
icon('API',()=>{round(0,2,15,13,'n');wordmark('API',2,5,'w')})
icon('Bug',()=>{
 for(let i=0;i<2;i++){
  line(3,0,6,3);line(1,4,5,8);rect(0,9,4,9);line(1,14,4,11);mirror()
 }
 round(4,2,11,7,'k');round(3,5,12,14,'r');rect(7,6,8,13)
 for(const x of [5,10]){dot(x,8);dot(x,11)}
})
icon('Brackets',()=>{
 for(let i=0;i<2;i++){
  stroke('k',5,3,1,7,5,11);stroke('k',5,4,1,8,5,12);mirror()
 }
 line(9,1,6,14,'d')
})

start('Currency')
function coin(name,fill,draw){
 circleIcon(name,()=>{disk(7.5,7.5,7.7,fill);draw()})
}
coin('Dollar','g',()=>{
 rect(7,2,7,13)
 art(4,4,'.kkkkkk/kk....kk/kk/..kkkkk/.kkkkkk/......kk/kk....kk/.kkkkkk')
})
coin('Euro','s',()=>{
 art(3,3,'....kkkk/...kk..kk/..kk/kkkkkkkk/..kk/kkkkkkk/..kk/..kk/...kk..kk/....kkkk')
})
coin('Pound','p',()=>{
 art(4,3,'...kkkk/..kk..kk/.kk/.kk/kkkkkk/.kk/.kk/.kk...kk/kkkkkkkk')
})
coin('Yen','y',()=>{
 art(3,3,'kk......kk/.kk....kk/..kk..kk/...kkkk/.kkkkkkkk/....kk/.kkkkkkkk/....kk/....kk/....kk')
})
coin('Rupee','a',()=>{
 art(4,3,'kkkkkkkk/...kk/kkkkkkkk/....kk/...kk/kkkk/.kk/..kk/...kk/....kk')
})
coin('Won','s',()=>{
 art(2,4,'.k........k/.k........k/kkkkkkkkkkkk/..k..kk..k/kkkkkkkkkkkk/..k.k..k.k/...kk..kk/...k....k')
})
coin('Peso','g',()=>{
 art(3,3,'..kkkkkk/..kk...kk/kkkkkkkkkk/..kk....kk/kkkkkkkkkk/..kk...kk/..kkkkkk/..kk/..kk/..kk')
})
coin('Ruble','f',()=>{
 art(3,3,'.kkkkkkk/.kk....kk/.kk....kk/.kk....kk/.kkkkkkk/.kk/kkkkkkk/.kk/.kk')
})

start('Cryptocurrency')
coin('Bitcoin','o',()=>{
 art(4,2,'..w..w/..w..w/wwwwwww/.ww...ww/.ww...ww/.wwwwww/.ww...ww/.ww...ww/.ww...ww/wwwwwww/..w..w/..w..w')
})
icon('Ethereum',()=>{
 art(2,0,'.....kk/....kpsk/....kpsk/...kppssk/..kpppsssk/..kpppsssk/.kpppkdsssk/kppkknnddssk/.kknnnnddkk/...kkndkk/.kk..kk..kk/..kpk..ksk/...kpkksk/....kpsk/.....kk/.....kk')
})
coin('Solana','n',()=>{
 for(const [y,color,shift] of [[3,'t',1],[7,'b',-1],[11,'p',1]]){
  rect(3+(shift>0?1:0),y,10+(shift>0?1:0),y,color)
  rect(3+(shift<0?1:0),y+1,10+(shift<0?1:0),y+1,color)
 }
})
coin('XRP','l',()=>{
 for(let i=0;i<2;i++){
  art(2,3,'kkk......kkk/.kkk....kkk/..kkk..kkk/...kkkkkk/.....kk')
  grid.reverse()
 }
})
coin('Dogecoin','y',()=>{
 art(3,3,'.kkkkkk/.kk...kk/.kk....kk/.kk....kk/kkkkkk.kk/.kk....kk/.kk....kk/.kk...kk/.kkkkkk')
})
coin('Litecoin','d',()=>{
 art(4,3,'..www/..ww/..ww./..ww.ww/.wwww/.ww/.ww/ww/wwwwwwww/wwwwwwww')
})
coin('Tether','t',()=>{
 rect(4,4,11,5,'w');rect(7,6,8,12,'w')
 art(2,7,'.www....www/w..........w/.wwwwwwwwww')
})
coin('USD Coin','d',()=>{
 for(let i=0;i<2;i++){stroke('w',4,4,3,5,3,10,4,11);grid.reverse()}
 art(5,3,'..w/.wwww/w/w/.www/....w/....w/wwww/..w')
})

start('Shapes')
icon('Square',()=>box(1,1,14,14,'b'))
icon('Square outline',()=>{
 box(1,1,14,14,'.');box(2,2,13,13,'.','d')
})
icon('Square dashed',()=>{
 for(let i=0;i<2;i++){
  for(const p of [1,6,11]){rect(p,1,p+3,2,'d');rect(1,p,2,p+3,'d')}
  grid.reverse()
 }
})
icon('Circle',()=>disk(7.5,7.5,7,'b'))
icon('Circle outline',()=>{
 disk(7.5,7.5,7);disk(7.5,7.5,6,'.','d')
})
icon('Circle dashed',()=>{
 for(let i=0;i<4;i++){
  rect(6,0,9,1,'d');art(2,2,'.dd/dd/d')
  grid=grid.map((_,i)=>grid[(15-i%16)*16+(i>>4)])
 }
})

function rotatePixels(){grid=grid.map((_,i)=>grid[(15-i%16)*16+(i>>4)])}

start('Retro computing')
icon('Macintosh',()=>{
 round(2,0,13,12,'a');box(4,2,11,8,'n');art(5,3,'.wwww/.w..w/.wwww/..ww/w.ww.w');rect(8,10,11,10)
 box(0,12,12,15,'f');for(let x=2;x<12;x+=2)dot(x,13);box(13,13,15,15,'a')
})
icon('Laptop',()=>{
 round(1,1,14,11,'m');box(2,2,13,10,'b');shine(3,3);line(8,9,12,5,'s')
 box(0,11,15,14,'l');rect(6,12,9,12,'m');rect(1,14,14,14)
})
icon('Test pattern',()=>{
 round(0,1,15,13,'m');box(1,2,14,11,'n')
 ;[...'wygprb'].forEach((c,i)=>rect(2+i*2,3,3+i*2,8,c));rect(4,9,8,10,'w');dot(13,12,'g')
 for(const x of [2,11])rect(x,14,x+2,14)
})
icon('Joystick',()=>{
 box(6,4,8,11,'l');disk(7,3,3.4,'r');art(6,1,'ww/w')
 box(1,9,4,11,'r');round(0,11,15,15,'m');rect(2,12,13,12,'l');rect(10,13,13,13)
})
icon('Floppy 525',()=>{
 box(1,0,14,15,'n');box(3,1,11,4,'f');rect(4,2,8,2,'r');disk(7.5,8,3,'l');rect(7,8,8,8)
 box(6,11,9,14,'l');dot(13,5,'w')
})
icon('RAM',()=>{
 box(0,3,15,12,'t');for(let x=1;x<15;x+=4)box(x,5,x+2,9,'m')
 for(let x=1;x<15;x++)if(x!==6)dot(x,11,'y')
})
icon('Motherboard',()=>{
 box(1,0,14,15,'t');box(2,2,9,9,'l');box(4,4,7,7,'n')
 for(let x of [11,13])rect(x,2,x,10,'y');for(let y of [11,13])rect(3,y,9,y)
 box(11,12,13,14,'l')
})
icon('Computer virus',()=>{
 for(let i=0;i<4;i++){line(7,0,7,4);rect(6,0,9,0);line(1,1,5,5);box(0,0,2,2,'g');rotatePixels()}
 disk(7.5,7.5,5.7,'g');art(4,5,'k......k/.kk..kk./.kk..kk./......../..kkkk./.k..k.k')
})
icon('Screensaver',()=>{
 round(0,1,15,12,'l');box(1,2,14,11,'n');art(3,3,'.y/yyy/.y......w/.......www/..w.....w/......s')
 box(6,12,9,14,'l');rect(3,14,12,14)
})
icon('Recycle bin',()=>{
 box(2,3,13,11,'s');box(1,1,14,4,'w');rect(3,2,12,2,'m');box(3,10,12,14,'s');rect(4,9,11,11,'s')
 art(4,5,'...tt/..t..t/.t..ttt/......../.ttt..t/t.t....t/t..t...t/.tt.ttt')
})

start('Retro internet')
icon('WWW',()=>{
 disk(7.5,7.5,7.8,'b');box(5,1,10,14,'s');rect(0,4,15,11)
 for(let x of [0,5,10])art(x,5,'w...w/w...w/w...w/w.w.w/w.w.w/.w.w')
})
icon('Error 404',()=>{
 box(0,1,15,14);rect(1,2,14,4,'r');rect(1,5,14,5);dot(2,3,'w')
 for(let x of [2,10])art(x,7,'k.k/k.k/kkk/..k/..k')
 box(6,7,8,11)
})
icon('Broken link',()=>{
 for(let i=0;i<2;i++){art(0,0,'..kkkkk/.klllllk/klkkkkklk/klk...klk/klk...kkk/klk/klkkk/.kllk/..kkk');art(11,2,'..r/.r/r');rotatePixels();rotatePixels()}
})
icon('Download manager',()=>{
 box(0,1,15,14);rect(1,2,14,3,'b');rect(1,4,14,4)
 for(let y of [6,10]){art(1,y,'kkk/kkk/.k');box(5,y,13,y+2,'l');rect(6,y+1,y===6?11:8,y+1,'d')}
})
icon('Popup window',()=>{
 box(0,0,11,11,'l');rect(1,1,10,2,'m');rect(1,3,10,3)
 box(3,4,15,15);rect(4,5,14,7,'d');rect(4,8,14,8);art(11,5,'w.w/.w/w.w');box(7,10,11,13,'b')
})
icon('Chatroom',()=>{
 box(0,1,15,14);rect(1,2,14,3,'d');rect(1,4,14,4);rect(10,5,10,13);rect(1,11,9,11)
 for(let y of [6,8,10]){dot(2,y,'r');rect(4,y,9-y%3,y);rect(12,y,13,y,'d')}dot(2,12)
})
icon('Outbox',()=>{
 box(0,9,15,14,'a');rect(4,9,11,10,'a');stroke('k',4,9,4,11,11,11,11,9)
 art(3,0,'....kk/...kbbk/..kbbbbk/.kbbbbbbk/kkkkbbkkkk/...kbbk/...kbbk/...kbbk/...kkkk')
})
icon('Payphone',()=>{
 box(2,0,13,15,'l');box(2,0,13,4,'d');art(3,5,'kkk/kbk/kbk/kk/k./k./kkk/kbk/kkk')
 rect(8,6,11,6);rect(1,2,1,12);rect(1,12,3,12);for(let y of [8,10,12])for(let x of [7,9,11])dot(x,y)
})
icon('Homepage badge',()=>{
 box(0,3,15,12,'d');rect(1,4,14,4,'s');art(2,5,'..w/.www/wwwww/.www/.w.w')
 art(8,6,'wwwww/...../wwwww/...../www')
})
icon('GIF',()=>{
 round(0,2,15,13,'p');rect(1,4,14,11)
 art(1,5,'.www.www.www/w.....w..w../w.ww..w..ww./w..w..w..w../.www.www.w')
})
icon('JPG',()=>{
 round(0,2,15,13,'b');rect(1,4,14,11)
 art(1,5,'..ww.www...www/...w.w..w.w/...w.www..w.ww/w..w.w....w..w/.ww..w.....www')
})
icon('JPEG',()=>{
 round(0,2,15,13,'g');rect(1,4,14,11)
 art(1,5,'.w.ww..ww..www/.w.w.w.w..w/.w.ww..ww.w.ww/.w.w...w..w..w/ww.w...ww..www')
})

start('Creative tools')
icon('Eraser',()=>{
 for(let i=0;i<9;i++)for(let j=0;j<2;j++)line(1+i,9-i+j,6+i,14-i+j,i<4?'w':'p')
 outline();line(5,5,10,10);rect(9,14,15,14)
})
icon('Eyedropper',()=>{
 for(let i=0;i<9;i++)rect(2+i,11-i,4+i,13-i,i<4?'b':'w')
 outline();dot(1,14);disk(12,3,3.3,'n');for(let i=0;i<3;i++)line(6+i,4-i,12+i,10-i)
})
icon('Paint bucket',()=>{
 for(let i=0;i<7;i++)for(let j=0;j<2;j++)line(1+i,8-i+j,6+i,13-i+j,i<2?'m':'l')
 outline();stroke('k',3,6,3,1,7,1,7,6);dot(6,6);art(11,7,'kkkk/kbbk/.kbk/.kbk/kbbbk/kbbbk/.kkk')
})
icon('Spray can',()=>{
 box(2,1,6,4,'l');round(1,4,8,15,'b');box(1,6,8,12,'y');rect(3,8,6,9)
 for(let x=8;x<16;x+=2){dot(x,2);dot(x,2+(x-8)/2);dot(x,2-(x-8)/2)}
})
icon('Ruler',()=>{
 for(let i=0;i<11;i++)for(let j=0;j<2;j++)line(1+i,10-i+j,4+i,13-i+j,'y')
 outline();for(let i=0;i<11;i+=2)line(1+i,10-i,2+i+(i%4===0),11-i+(i%4===0))
})
icon('Crop',()=>{
 rect(2,0,4,13);rect(2,11,15,13);rect(0,2,13,4);rect(11,2,13,15);line(5,10,10,5,'m')
})
icon('Layers',()=>{
 for(const [y,c] of [[7,'d'],[4,'p'],[1,'b']])for(let i=-3;i<=3;i++){let x=2*Math.abs(i);rect(x,y+i+3,15-x,y+i+3);if(x<6)rect(x+2,y+i+3,13-x,y+i+3,c)}
})
icon('Selection marquee',()=>{
 for(let i of [0,4,8,12]){rect(i,1,i+2,1);rect(i,12,i+2,12);rect(0,i+1,0,i+3);rect(14,i+1,14,i+3)}
 art(8,6,'k/kk/kwk/kwwk/kwwwk/kwwwwk/kwwkkkk/kwkkwk/kk.kwk/k...kk')
})
icon('Transparency',()=>{
 round(0,0,15,15);for(let y=1;y<15;y++)for(let x=1;x<15;x++)if((Math.floor(x/4)+Math.floor(y/4))%2)dot(x,y,'m')
})
icon('Color wheel',()=>{
 disk(7.5,7.5,7.7);for(let i=0;i<256;i++){let x=i%16-7.5,y=(i>>4)-7.5;if(Math.hypot(x,y)<6.7)dot(x+7.5,y+7.5,'roygbp'[Math.floor((Math.atan2(y,x)+Math.PI)*3/Math.PI)])}
 disk(7.5,7.5,2.7)
})

start('Productivity')
icon('Clipboard',()=>{
 round(2,1,13,15,'h');box(3,3,12,14);box(5,0,10,4,'l');dot(7,1);for(let y of [7,9,11])rect(5,y,10,y)
})
icon('Checklist',()=>{
 box(1,0,14,15);for(let y of [2,6,10]){art(2,y,'...t/t.t/.t');rect(7,y+1,12,y+1)}
})
icon('Filing cabinet',()=>{
 for(let y of [0,8]){box(2,y,13,y+7,'l');box(5,y+1,10,y+3);rect(6,y+5,9,y+5)}
})
icon('Briefcase',()=>{
 box(5,1,10,5,'a');round(0,4,15,14,'h');rect(1,5,14,8,'a');rect(1,9,14,9);box(6,8,9,11,'y')
})
icon('Paper stack',()=>{
 for(let i of [4,2,0])box(1+i,i,10+i,11+i)
 for(let y of [3,5,7])rect(3,y,8,y)
})
icon('Binder',()=>{
 round(2,0,14,15,'b');rect(5,1,5,14,'d');box(7,3,12,7)
 for(let y of [3,7,11])box(0,y,4,y+1)
})
icon('Sticky tape',()=>{
 disk(6,7,6.4,'y');disk(6,7,3.3,'.');rect(6,10,14,13);rect(6,11,13,12,'y');art(13,9,'kk/kyk/.kk')
})
icon('Paper shredder',()=>{
 box(3,0,12,7);rect(5,2,10,2);round(0,5,15,10,'l');rect(2,8,13,8);dot(13,6,'r')
 for(let x of [3,6,9,12]){rect(x,10,x,x===6?15:14);dot(x+1,11,'l')}
})
icon('Push button',()=>{
 round(0,8,15,13,'m');round(2,3,13,10,'r');shine(3,4);rect(3,9,12,9,'o')
})
icon('Stamp',()=>{
 box(6,5,9,11,'h');disk(7.5,4,4,'a');round(1,9,14,13,'a');rect(1,14,14,14,'r')
})

start('Commerce')
icon('Shopping cart',()=>{
 stroke('k',0,1,2,1,4,11,13,11);for(let y=3;y<10;y++){let x=y<7?3:4;rect(x,y,15-Math.floor((y-3)/2),y);if(y>3&&y<9)rect(x+1,y,14-Math.floor((y-3)/2),y,'b')}
 for(let x of [5,12])disk(x,13,1.7)
})
icon('Shopping bag',()=>{
 round(5,0,10,8,'.');box(2,5,13,15,'p');rect(3,6,4,14,'w');for(let x of [5,10])rect(x,5,x,7)
})
icon('Credit card',()=>{
 round(0,2,15,13,'b');rect(1,4,14,5);box(2,7,6,10,'y');for(let x of [8,11])rect(x,10,x+1,10,'w')
})
icon('Cash',()=>{
 box(0,3,15,12,'g');disk(7.5,7.5,4.3,'f');art(7,5,'k/k/k/k/k');for(let x of [2,12])rect(x,7,x+1,8,'t')
})
icon('Coins',()=>{
 for(let y of [10,7,4,1])round(0,y,9,y+4,'y');disk(10.5,9.5,5.2,'y');art(9,7,'.kk/..k/..k/..k/.kkk')
})
icon('Receipt',()=>{
 box(2,0,13,14);for(let x of [3,6,9,12])dot(x,15)
 for(let y of [3,5,7,11]){rect(4,y,7,y);rect(10,y,11,y)}rect(4,9,11,9,'m')
})
icon('Price tag',()=>{
 round(5,0,10,6,'.');round(2,3,13,15,'y');dot(7,4);art(5,6,'..k/.kkkk/k.k/.kkk/..k.k/kkkk/..k')
})
icon('Package',()=>{
 box(1,1,14,14,'a');rect(1,5,14,5);rect(6,2,9,8,'h');rect(3,10,7,12,'w');rect(10,11,12,12)
})
icon('Storefront',()=>{
 box(1,4,14,14,'f');box(3,8,7,14,'b');box(9,8,12,12,'s')
 for(let x=0;x<16;x+=3)box(x,2,x+3,6,x%2?'w':'r')
 rect(1,1,14,1);rect(15,2,15,6)
})
icon('Bank',()=>{
 for(let y=0;y<5;y++){rect(Math.floor(6-y*1.5),y,Math.floor(9+y*1.5),y);if(y>0&&y<4)rect(7-y,y,8+y,y,'l')}
 for(let x of [2,6,10])box(x,5,x+3,12,'l')
 box(0,12,15,15,'l')
})

start('Nature & creatures')
icon('Duck',()=>{
 disk(10.5,4.5,4.4,'t');dot(11,3,'w');dot(12,3);art(12,5,'kkkk/kyyk/kkk')
 art(0,6,'k/kk....kkkkkk/khkkkkwwwwwk/khhaaaaaaaaak/khhhhaaaaaaak/.khhhhhaaaak/..kaaaaaaak/...kkkkkkk')
})
icon('Chicken',()=>{
 round(5,0,8,5,'r');round(8,1,11,5,'r');round(2,3,12,14)
 rect(4,5,5,7);rect(9,5,10,7);disk(7,12,2.6,'r');art(4,8,'kkkkkkk/kyyyyyk/.koook/..kkk')
})
icon('Pig',()=>{
 art(0,1,'kkkk........kkkk/kaarkkkkkkkkraak/krrraaaaaaaarrrk/.kraaaarraaaark')
 round(1,3,14,14,'a');dot(2,3,'a');dot(13,3,'a');rect(4,6,4,7);rect(11,6,11,7);round(4,8,11,12,'r');dot(6,10);dot(9,10)
})
icon('Cow',()=>{
 art(0,0,'.kk..........kk/.kyk........kyk/..kykkkkkkkkyk/kkkwwwwwwwwwwkkk/krrwwwwwwwwwwrrk/.kkwwwwwwwwwwkk')
 round(2,3,13,14);rect(9,4,12,8);rect(10,6,10,7,'w');rect(5,6,5,7);round(2,9,13,14,'a');rect(5,11,5,12);rect(10,11,10,12)
})
icon('Rabbit',()=>{
 for(const x of [2,10]){round(x,0,x+3,9);rect(x+1,2,x+2,6,'r')}
 round(1,6,14,14);rect(3,6,4,6,'w');rect(11,6,12,6,'w')
 rect(4,8,4,9);rect(11,8,11,9);art(5,10,'.rrrr/..kk/.k..k')
})
icon('Bear',()=>{
 for(let x of [3,12])disk(x,3,3.2,'a')
 round(2,2,13,13,'h');rect(3,5,12,6,'h');rect(4,6,5,7);rect(10,6,11,7)
 round(4,8,11,13,'a');rect(6,9,9,10);rect(7,11,8,11)
})
icon('Panda',()=>{
 for(let x of [3,12])disk(x,3,3.2,'k')
 round(1,3,14,14)
 for(let x of [5,10]){disk(x,8,2.4,'k');dot(x,7,'w')}
 art(5,10,'..kk/..kk/.k..k')
})
icon('Shark',()=>{
 art(0,1,'....kk/....kmk/....kmmk/k...kmmmk/kk.kkmmmkkkk/kmkmmmmmmmmmk/kmmmmmmmmmkmkk/kmmmsmmmmmmmmmmk/kmkwwwwkkkkkkkkk/kk.kwwwkwkwkwk/k...kwwkkkkkk/.....kkwwwkk/.......kkk')
})
icon('Crab',()=>{
 for(let i=0;i<2;i++){art(0,1,'k..k/krkrk/krrrk/.krk/..krk/..krk/....k/kkkkk/k../.kkk/.k../..kkk/..k');mirror()}
 round(3,6,12,12,'r');for(let x of [5,10])box(x-1,4,x+1,6);art(6,9,'k..k/.kk')
})
icon('Ladybug',()=>{
 line(4,0,7,3);line(11,0,8,3);disk(7.5,4,3.5,'k');dot(6,3,'w');dot(9,3,'w')
 disk(7.5,9,6.3,'r');rect(7,4,8,14)
 for(let x of [4,10])for(let y of [7,11])rect(x,y,x+1,y+1)
})

start('Food & drink')
icon('Taco',()=>{
 disk(7.5,9,7,'g');rect(0,11,15,15,'.');art(1,5,'..rr..ttt.rr/.ggggrrrggggg/ggghhhgggrrrgg')
 for(let y=5;y<=12;y++){let x=[6,4,3,2,1,1,0,0][y-5];rect(x,y,15-x,y);if(y>5)rect(x+1,y,14-x,y,'y')}
 rect(0,13,15,13);for(let x of [4,7,11])dot(x,x%3+9,'o')
})
icon('Fries',()=>{
 for(let x of [1,4,7,10,12])box(x,x%4,x+2,10,'y')
 art(1,6,'kkkk......kkkk/krrrkkkkkkrrrk/krrrrrrrrrrrrk/.krrrryyrrrrk/.krrryyyyrrrk/.krrryyyyrrrk/.krrrryyrrrrk/.krrrrrrrrrrk/.kkkkkkkkkkkk')
})
icon('Sushi',()=>{
 round(2,6,13,13);round(0,3,15,9,'r')
 for(let x of [3,7,11])line(x,4,x-2,8,'f');rect(7,4,9,12);dot(4,11,'l')
})
icon('Egg',()=>{
 disk(6,7,6.4);disk(10,9,5.3);rect(5,6,10,11,'w');disk(7,7,3.6,'y','o');art(6,5,'ww/w')
})
icon('Cheese',()=>{
 art(0,1,'..........kkk/........kkyyyk/......kkyyooyyk/....kkyyyyyyyyk/..kkyyoyyyyyyyyk/kkyyyyyyyyyyyyyk/kkkkkkkkkkkkkkkk/kyyykkkyyyyyyyyk/kyykyyykyyykkyyk/kyyykkkyyyykkyyk/kyyyyyyyyyyyyyyk/kkkkkkkkkkkkkkkk')
})
icon('Cookie',()=>{
 disk(7.5,7.5,7.4,'a')
 for(let [x,y] of [[6,2],[3,6],[9,6],[6,11],[11,10]])rect(x,y,x+1,y+1,'h')
 disk(14,2,3,'.','.');art(10,0,'k/k/k/.k/..kk/....k')
})
icon('Ice cream',()=>{
 art(3,0,'....kk/...kwk/..kwwwk/.kwwwwwk/.kkwwwwwk/kwwwwwwwwk/kkkkkkkkkk/kaahaahaak/.khahhahk/.kaahaahk/..khaahk/..kahhak/...khak/...kahk/....kk')
})
icon('Strawberry',()=>{
 art(1,0,'...kk..kk/..kgtkkggkk/..kkggtgggk/.krrkggkkrrk/krrrrkkrrrrrk/kryrrryrrryrk/krrrrrrrrrrrk/.krryrrryrrk/.krrrrrrrrrk/..kyrryrryk/..krrrrrrrk/...krrrrrk/....kryrk/.....krk/......k')
})
icon('Wine glass',()=>{
 art(3,0,'kkkkkkkkkk/kwwwwwwwwk/kwwwwwwwwk/kwwwwwwwwk/krrrrrrrrk/kwrrrrrrrk/kwrrrrrrrk/.krrrrrrk/..krrrrk/...kkkk/....kk/....kk/....kk/....kk/..kkkkkk')
})
icon('Cocktail',()=>{
 line(9,6,14,0);disk(12,2,2,'g');art(1,3,'kkkkkkkkkkkkkk/.kssssssssssk/..ksssssstsk/...ksssstsk/....kssssk/.....kssk/......kk/......kk/......kk/......kk/......kk/...kkkkkkkk')
})

start('Entertainment & games')
icon('Arcade cabinet',()=>{
 box(2,0,13,3,'r');box(3,3,12,9,'n');art(5,4,'..y/...yy/.w..y/..y');box(1,9,14,11,'b');dot(10,10,'r');dot(12,10,'r');rect(4,8,4,10);box(2,11,13,15,'n');rect(7,12,8,13,'y')
})
icon('Chess pawn',()=>{
 disk(7.5,3.5,3.6,'f');box(4,6,11,8,'a');box(5,8,10,12,'f');box(3,11,12,13,'a');box(2,13,13,15,'f')
})
icon('Chess knight',()=>{
 art(1,0,'.....k/...kkwkkk/..kwwwwwwkk/.kwwkwwwwmmk/.kwwwwkkwwmk/kwwwwk..kwmmk/kwkkk..kwwmmk/kk....kwwwmmk/.....kwwwwmmk/....kwwwwwmmk/...kwwwwwwmmk/..kwwwwwwwmmk/..kkkkkkkkkkk/.kwwwwwwwwwwwk/.kkkkkkkkkkkkk')
})
icon('Playing cards',()=>{
 box(0,1,9,12);art(1,2,'.k/kkk/.k');box(5,3,15,15);art(7,7,'rrr.rrr/rrrrrrr/rrrrrrr/.rrrrr/..rrr/...r')
})
icon('Poker chip',()=>{
 disk(7.5,7.5,7.7,'r')
 for(let i=0;i<4;i++){rect(6,1,9,3,'w');line(3,3,5,5,'w');rotatePixels()}
 disk(7.5,7.5,5.2);disk(7.5,7.5,3.1,'r','r')
})
icon('Eight ball',()=>{
 disk(7.5,7.5,7.7,'k');disk(7.5,7.5,5.5,'w','w');art(5,4,'.kkk/k...k/k...k/.kkk/k...k/k...k/.kkk')
})
icon('Puzzle piece',()=>{
 box(1,4,11,14,'g');disk(6,3,3,'g');rect(5,4,7,6,'g');disk(12,9,3,'g');rect(10,8,12,10,'g');disk(1,9,2.5,'.');rect(0,8,1,10,'.')
})
icon('Pixel invader',()=>{
 art(0,1,'...k........k/...kk......kk/....k.kkkk.k/..kkkppppppkkk/.kppppppppppppk/kpppkkppppkkpppk/kppkwwkppkwwkppk/kkppkkppppkkppkk/k.kppppkkppppk.k/k..kkppppppkk..k/....kkkkkkkk/...kk......kk/..kk........kk')
})
icon('Treasure chest',()=>{
 round(1,2,14,10,'h');rect(2,7,13,8,'y');box(1,9,14,14,'h');for(let x of [3,11])rect(x,3,x+1,13,'a');box(6,7,9,11,'y');dot(7,9)
})
icon('Extra life',()=>{
 art(0,1,'..kkk...kkk/.krrrk.krrrk/krwwrrkrrrrrk/krwrrrrrrrrrk/krrrrrrrrrrrk/.krrrrrrrrrk/..krrrrrrrk/...krrrrrk/....krrrk/.....krk/......k')
 box(8,8,14,12,'g');box(10,6,12,14,'g');rect(9,9,13,11,'g')
})

start('Faces')
icon('Facepalm',()=>{
 face();rect(3,6,5,6);rect(10,6,12,6);art(3,2,'...k/..kakk/.kakakk/kakakak/kakakakk/.kaaaaak/..kaaaakk/..kaaaaak/..kaaaak/...kaaaak/....kaaaak/.....kaaaak/......kaak/.......kk')
})
icon('Shrug',()=>{
 disk(7.5,5,5,'y');dot(6,4);dot(9,4);rect(6,7,9,7)
 art(0,9,'kkk..........kkk/kak..kkkkkk..kak/.kakkbbbbbbkkak/.kkbbbbbbbbbbkk/..kkbbbbbbbbkk/....kbbbbbbk/....kkkkkkkk')
})
icon('Rolling eyes',()=>{
 face();for(let x of [4.5,10.5]){disk(x,5.5,2.8);rect(x-.5,4,x+.5,5)}rect(6,10,10,10)
})
icon('Melting face',()=>{
 disk(7.5,6.5,6.6,'y');eyes();smile()
 art(0,10,'...kyyyyyyyyyk/..kykyyyyyyyyyk/.kyykkkkkyykyyk/kyyykyyykyyyyyyk/.kkkkkkkkkkkkkk')
})
icon('Nerd',()=>{
 face();rect(1,5,14,5)
 for(let x of [2,9]){round(x,4,x+4,8,'s');rect(x+2,5,x+2,6)}
 rect(4,10,11,10);box(6,10,9,12)
})
icon('Clown',()=>{
 disk(2,7,2.8,'r');disk(13,7,2.8,'r');disk(7.5,7.5,7.1)
 rect(4,5,4,6);rect(11,5,11,6);line(3,4,5,2,'d');line(10,2,12,4,'d');disk(7.5,7.5,2,'r','r');art(4,10,'r......r/.rrrrrr/..rrrr')
})
icon('Scream',()=>{
 face();for(let y=1;y<6;y++)for(let x=0;x<16;x++)if(grid[16*y+x]==='y')dot(x,y,'b')
 for(let x of [4.5,10.5])disk(x,5.5,2.6)
 round(6,9,9,14,'k');for(let i=0;i<2;i++){art(0,8,'kk/kak/kakk/.kaak/.kaak/..kak/...kk');mirror()}
})
icon('Pleading',()=>{
 face();for(const x of [4,11]){disk(x,7,3,'k');rect(x-1,5,x,6,'w');dot(x+1,8,'w')}
 art(5,11,'.kkkk/k....k')
})
icon('Upside down',()=>{
 face();eyes();smile();grid.reverse()
})
icon('Zipper mouth',()=>{
 face();eyes();rect(3,10,12,10);for(let x=4;x<12;x+=2)rect(x,9,x,11)
 box(11,10,13,14,'l')
})

start('Everyday & symbols')
icon('Hammer',()=>{
 for(let i=0;i<10;i++)rect(1+i,12-i,2+i,13-i,'h')
 art(4,1,'mmmm/mmmlmm/...mmmm/...mmmmm/....mmmmm/......mmmm/.....mmmm/......mm')
 outline()
})
icon('Screwdriver',()=>{
 for(let i=0;i<11;i++)rect(i+1,13-i,i+2,14-i,'l')
 for(let i=0;i<6;i++)rect(6+i,6-i+1,9+i,10-i,'r')
 outline();line(9,8,13,4,'w')
})
icon('Flashlight',()=>{
 box(5,7,10,15,'b');box(6,9,9,11,'l');round(3,4,12,8,'m');rect(4,5,11,5,'y')
 for(let x of [3,7,11])line(x,2,2*x-7,0,'o')
})
icon('Binoculars',()=>{
 box(5,5,10,10,'m')
 for(let x of [3,12]){box(x-1,1,x+1,5,'l');box(x-2,4,x+2,11,'m');disk(x,11,3.6,'b');dot(x-1,10,'w')}
})
icon('Anchor',()=>{
 disk(7.5,2.5,2.8);rect(7,5,8,14);rect(3,6,12,6);rect(4,14,11,14);rect(6,15,9,15)
 for(let i=0;i<2;i++){art(0,9,'k/kk/kkk/.kk/..kkk/...kkk');mirror()}
})
icon('Lifebuoy',()=>{
 disk(7.5,7.5,7.7)
 for(let i=0;i<4;i++){rect(6,1,9,5,'r');rotatePixels()}
 disk(7.5,7.5,3.8,'.')
})
icon('Checkered flag',()=>{
 rect(1,0,2,15);box(2,1,15,10)
 for(let x=3;x<=14;x++)for(let y=2;y<=9;y++)if((Math.floor((x-3)/3)+Math.floor((y-2)/2))%2===0)dot(x,y)
})
icon('Keyhole',()=>{
 disk(7.5,7.5,7.7,'y');disk(7.5,5.5,3,'k');rect(7,7,8,10);rect(6,10,9,12)
})
icon('Ladder',()=>{
 for(let y of [2,6,10,14])rect(4,y,11,y)
 for(let x of [2,11])box(x,0,x+2,15,'a')
})
icon('Toolbox',()=>{
 box(5,1,10,5,'l');round(0,4,15,14,'r');rect(1,8,14,8);rect(1,5,14,5,'o')
 for(let x of [2,11])box(x,7,x+2,10,'l')
})


start('Buildings & places')
icon('Office building',()=>{
 box(5,0,10,3,'l');box(2,2,13,15,'s')
 for(let y of [4,7,10])for(let x of [4,7,10])rect(x,y,x+1,y+1,'d')
 box(6,12,9,15,'l');rect(1,15,14,15)
})
icon('Hospital',()=>{
 box(0,6,15,15,'s');box(4,1,11,15)
 rect(7,3,8,8,'r');rect(5,5,10,6,'r');rect(4,4,4,7,'w');rect(11,4,11,7,'w');rect(3,4,3,6);rect(12,4,12,6)
 for(let x of [2,13])for(let y of [8,11])rect(x,y,x,y+1)
 box(6,11,9,15,'b')
})
icon('School',()=>{
 box(0,7,15,15,'a');box(4,4,11,15,'f')
 art(3,0,'....kk/...krrk/..krrrrk/.krrrrrrk/kkkkkkkkkk')
 disk(7.5,7,2.5);art(7,6,'k/kk')
 for(let x of [2,13])rect(x,10,x,12);box(6,11,9,15,'h')
})
icon('Factory',()=>{
 box(11,2,14,14,'r');rect(12,4,13,5,'w')
 art(6,0,'..mmmmm/mmmmm')
 art(0,4,'....k....k/...kk...kk/..khk..khk/.khhk.khhk/khhhkkhhhk')
 box(0,8,15,15,'a');for(let x of [2,5,8,11])rect(x,10,x+1,13)
})
icon('Castle',()=>{
 rect(7,0,7,6);art(8,0,'rrrr/rrr/rr')
 box(3,5,12,14,'m')
 for(let x of [0,11]){box(x,4,x+4,14,'l');for(let i of [0,2,4])dot(x+i,3);rect(x+2,7,x+2,9)}
 round(6,10,9,15,'h');rect(0,15,15,15)
})
icon('Church',()=>{
 rect(7,0,7,5);rect(5,1,9,1)
 art(0,4,'.......k/......krk/.....krrrk/....kkkkkkk/.....kwkwk/...kkkwwwkkk/.kkrrkwwwkrrkk/krrrrkwwwkrrrrk/kkkkkkkkkkkkkkk')
 box(1,12,13,15,'f');box(6,11,8,15,'h')
})
icon('Hotel',()=>{
 box(1,3,14,15,'a');box(5,0,10,6,'d');art(6,1,'w..w/w..w/wwww/w..w/w..w')
 for(let x of [3,12])for(let y of [5,8,11])rect(x,y,x,y+1)
 box(6,10,9,15,'s');box(4,9,11,11,'r')
})
icon('Post office',()=>{
 box(1,4,14,15,'a');box(0,3,15,6,'d');box(4,0,11,5)
 art(5,1,'k....k/.k..k/..kk')
 for(let x of [3,11])rect(x,9,x+1,11,'d')
 box(6,9,9,15,'s')
})
icon('Cottage',()=>{
 box(8,2,10,8,'h');box(1,8,11,14,'f')
 art(0,3,'.....kk/....krrk/...krrrrk/..krrrrrrk/.krrrrrrrrk/kkkkkkkkkkkk')
 box(3,10,5,14,'a');box(7,10,9,12,'s')
 rect(13,10,13,14);disk(13,8,2.8,'g');rect(0,14,15,14)
})
icon('Abandoned house',()=>{
 box(2,7,13,15,'l');box(10,2,12,6,'m')
 art(0,1,'.....kk/....knnk/...knnnnk/..knn..nnk/.knn....nnk/knn...knnnnk/kkkkkkk..kkkkkk')
 box(4,9,8,13,'n');line(3,12,9,10,'h');rect(10,10,11,14)
 stroke('k',2,8,3,9,2,10)
})
icon('Courthouse',()=>{
 rect(7,0,8,2);disk(7.5,6,4.6,'s');rect(7,2,8,6,'m')
 box(1,6,14,8,'l')
 for(let x of [2,5,9,12])rect(x,9,x+1,12)
 box(1,13,14,15,'l');rect(0,15,15,15)
})
icon('Department store',()=>{
 box(1,2,14,15,'l');box(0,1,15,3,'r')
 for(let x of [3,7,11])rect(x,5,x+1,6)
 box(0,8,15,10,'r');for(let x of [2,6,10,14])rect(x,8,x,10,'w')
 box(6,11,9,15,'s');for(let x of [3,11])rect(x,12,x+1,13,'d')
})
icon('City skyline',()=>{
 rect(7,0,7,3);box(5,3,9,14,'s');box(10,6,14,14,'b');box(0,8,5,14,'l')
 for(let x of [2,7,12])for(let y=(x===7?5:x===2?10:8);y<14;y+=2)dot(x,y)
 rect(0,14,15,14);disk(2,3,2,'y')
})
icon('Night skyline',()=>{
 art(0,0,'...k.......kkk/..kkk.....kyk/...k......kyk/.......k..kyykk/...........kkk')
 box(0,7,4,14,'n');box(4,5,9,14,'n');box(9,9,15,14,'n');rect(5,4,8,4)
 art(1,7,'....y.y/y.y...y/....y.y/..y.y.....y.y/y.....y...y/..y.y.y.....y')
 rect(0,14,15,14)
})
icon('Cabin',()=>{
 box(1,6,14,15,'a');for(let y of [9,11,13])rect(1,y,14,y,'n')
 art(0,1,'....kkkkkkkk/...khhhhhhhhk/..khhhhhhhhhhk/.khhhhhhhhhhhhk/knnnnnnnnnnnnnnk/kkkkkkkkkkkkkkkk')
 box(2,8,6,15,'h');dot(5,12,'y');box(9,9,13,12,'y');rect(11,10,11,11)
})
icon('Lighthouse',()=>{
 art(0,0,'.......kk/......krrk/.....kkkkkk/k....kyyyyk....k/.kk..kykkyk..kk/k....kyyyyk....k/....kkkkkkkk/.....kwwwwk/.....krrrrk/.....krrrrk/....kwwwwwwk/....kwwkkwwk/....krrkkrrk/....krrkkrrk/..kkkkkkkkkkkk/bbbb..bbbb..bbbb')
})
icon('Stadium',()=>{
 for(let x of [2,12]){rect(x,0,x,6);rect(x+1,0,x+3,1,'r')}
 art(0,4,'...kkkkkkkkkk/.kkllwwwwwwllkk/klllkkkkkkkklllk/kllktttwwtttkllk/klkggggwwggggklk/kkgggggwwgggggkk/klkkkkkkkkkkkklk/klllbllbbllblllk/.kkkbllbbllbkkk/...kkkkkkkkkk')
})
icon('Radio tower',()=>{
 for(let i=0;i<2;i++){
  art(0,0,'..k/.k/k...k/k..k/k..k/k..k/k...k/.k/..k')
  line(3,15,7,5);mirror()
 }
 disk(7.5,4,2.2,'r');rect(6,9,9,9);rect(5,12,10,12);rect(2,15,13,15)
 line(6,10,9,12);line(9,10,6,12)
})
icon('Statue of Liberty',()=>{
 art(0,0,'..o......k/.oyo..k..k..k/.kkk...kkkkk/..k..kktgtgtkk/..kk..kgggggk/..ktk.kgkgkgk/...ktkkgggggk/...kttgktgtk/....ktgggggtkk/....kgtgggkwwk/....ktggtgkwkk/....ktgtggkkk/...ktgtggggtk/..kkkkkkkkkkkk/..kllllllllllk/.kkkkkkkkkkkkkk')
})
icon('Moai',()=>{
 art(2,0,'...kkkkkkk/..klllllmmk/..klllllmmk/..klllllmmk/.kkkkkkkkmk/.kmmkkllkmk/..kmlkllkmkk/.klllkllkmkmk/kllllkllkmkk/kkkkkkllmmk/..klllllmmk/.kkkkkklmmk/.kllllllmmk/..kllllmmmk/..klllmmmk/..kkkkkkkk')
})
icon('Fountain',()=>{
 art(0,0,'......bbbb/..bbb.bd.b.bbb/.b...bddddb...b/b...b..dd..b...b/b..b...dd...b..b/...b...dd...b/.b..kkkkkkkk..b/.b..kllllllk..b/.b...kkkkkk...b/b.....kllk.....b/b.....kllk.....b/kkkkkkkkkkkkkkkk/kbbbbbbbbbbbbbbk/.kllllllllllllk/..kkkkkkkkkkkk')
})
icon('Bridge',()=>{
 for(let x of [2,11]){box(x,1,x+2,14,'r');dot(x+1,4,'w')}
 stroke('k',0,6,2,2,6,6,9,6,13,2,15,6)
 for(let x of [5,7,9])rect(x,6,x,9)
 box(0,9,15,11,'r');art(0,14,'bbb..bbbb..bbbb/...bb....bb....b')
})
icon('Ferris wheel',()=>{
 for(let i=0;i<4;i++){
  stroke('k',1,7,1,5,5,1,7,1);line(7,1,7,7);line(3,3,7,7)
  rotatePixels()
 }
 disk(7.5,7.5,1.9,'y')
 for(let i=0;i<4;i++){box(6,0,8,2,'r');box(2,2,4,4,'b');rotatePixels()}
})
icon('Circus tent',()=>{
 rect(7,0,7,4);rect(8,0,11,1,'r')
 art(0,3,'.......kk/......krrk/.....kwrrwk/...kkwwrrwwkk/.kkrrwwrrwwrrkk/krrrwwrrrrwwrrrk/kkkkkkkkkkkkkkkk/.krwwrkkkkrwwrk/.krwwrk..krwwrk/.krwwk....kwwrk/.krwwk....kwwrk/kkrrk......krrkk/kkkkk......kkkkk')
})
icon('Mountain',()=>{
 art(0,1,'......kk/.....kwwk/....kwwwwk/...kwlwwlwk.k/..kllmllmlkkwk/..kllmllmlkwwwk/.kllmmllmkwwlwwk/.kllmmllkllmlmmk/kllmmmllkllmlmmk/kllmmmlkllmllmmk/klmmmmlkllmllmmk/kmmmmmklmmmllmmk/kkkkkkkkkkkkkkkk')
})
icon('Desert island',()=>{
 art(0,1,'....kkk...kkk/..kktggkkkggtkk/.ktgggggtgggggtk/kggkkkkgtkkkkggk/k.kgggtktgggtk.k/.kgkkkhkkkgggk/.kk..khk..kkgk/.....khk....kk/.....khk/.....khk/...kkkkkkkk/.kkayyyyyyykk/kayyyyyyyyyyykk/bbbbbbbbbbbbbbbb')
})
icon('Campsite',()=>{
 art(0,0,'...k/..kgk/..kgk/.kgtgk/kggtggk/.kgtgk/kgtttggk/kkkhkkkk/...h/...h/...h/...h')
 art(0,4,'........k.k/.........k/........kyk/.......kyyok/.......kyyok/......kyyyook/.....kykyyoook/....kykkkyyook/....kyk.kyyoook/...kyk...kyyoook/...kkkkkkkkkkkkk/kkkkkkkkkkkkkkkk')
})
icon('Train station',()=>{
 box(0,0,15,2,'l');rect(1,3,1,14);disk(12,5,2.9);art(12,4,'k/kk')
 round(3,4,9,13,'d');box(4,5,8,9,'s');dot(5,11,'y');dot(7,11,'y')
 line(5,13,3,15);line(7,13,9,15);rect(10,12,15,14);rect(13,8,13,11)
})
icon('Gas station',()=>{
 round(1,1,10,14,'r');box(2,3,9,8);rect(4,5,7,6,'m');rect(0,14,11,15)
 stroke('k',10,10,11,10,11,12,14,12,14,4,11,1);box(13,4,15,7,'l')
})
icon('Crosswalk',()=>{
 for(let y=2;y<14;y++){const margin=Math.floor((13-y)/3);rect(margin,y,15-margin,y,'m');dot(margin,y);dot(15-margin,y)}
 for(let x of [2,5,8,11]){const end=x<8?x+1:x-1;for(let y=0;y<6;y++){const start=Math.round(end+(x-end)*y/5);rect(start,5+y,start+1,5+y,'w')}}
 rect(3,2,12,2);rect(0,13,15,13)
})
icon('Barber pole',()=>{
 disk(7.5,2,2.6,'l');box(4,3,11,13)
 for(let y=4;y<=12;y++)for(let x=5;x<11;x++)dot(x,y,'rrwwddww'[(x+y)%8])
 box(3,2,12,4,'l');box(3,12,12,14,'l');rect(6,15,9,15)
})
icon('Bus stop',()=>{
 round(1,0,14,10,'d');art(4,2,'wwwwwwww/wddddddw/wddddddw/wwwwwwww/wkwwwwkw/wwwwwwww/.w....w')
 rect(7,11,8,14);rect(4,15,11,15)
})

function bendArrow(x){
 for(let i=0;i<6;i++)for(let y of [2+i,13-i])rect(x+i,y,x+i+2,y,'b')
 outline()
}
function signInDoor(){
 box(8,1,14,14,'a');rect(8,5,10,10,'w')
 art(0,3,'......k/......kk/......kgk/kkkkkkkggk/kgggggggggk/kgggggggggk/kkkkkkkggk/......kgk/......kk/......k')
}
function plusBadge(x,y,c,minus=false){
 disk(x,y,4.1,c);rect(x-2,y,x+2,y)
 if(!minus)rect(x,y-2,x,y+2)
}
function gearBadge(x,y){
 for(let i=-3;i<=3;i+=3)for(let j=-3;j<=3;j+=3)rect(x+i-1,y+j-1,x+i,y+j)
 disk(x,y,4,'l');disk(x,y,1.5,'k')
}
function trackEnd(){
 for(let x=2;x<=10;x++)rect(x,2+Math.floor((x-2)*.7),x,13-Math.floor((x-2)*.7),'b')
 outline();rect(12,1,14,14)
}
function codeTile(color,letters){
 round(0,1,15,14,color);rect(1,4,14,11)
 art(2,5,letters)
}
function cloudMove(up){
 puff()
 const rows=['...kk','..kbbk','.kbbbbk','kbbbbbbk','kkkbbkkk','..kbbk','..kbbk','..kkkk']
 art(4,8,(up?rows:rows.reverse()).join('/'))
}
function vehicle(c){
 round(0,7,15,12,c)
 for(const x of [3,12])disk(x,12,2.4,'l')
}
function electricalDrive(){
 box(1,2,14,13,'m');box(1,9,14,13,'l');dot(12,11,'g');rect(3,11,8,11)
}
function frame(){
 box(1,1,14,14,'l');rect(2,2,12,2,'w');rect(2,3,2,12,'w');rect(3,13,13,13,'m');rect(13,3,13,12,'m')
}
function computerFace(sad){
 round(1,0,14,12,'a');box(3,2,12,10,sad?'p':'s')
 rect(5,4,5,5);rect(10,4,10,5)
 art(5,7,sad?'.kkkk/k....k':'k....k/.kkkk')
 box(5,12,10,15,'l');rect(3,15,12,15)
}

start('Navigation & controls')
icon('Chevron right',()=>{
 bendArrow(4)
})
icon('Chevron left',()=>{
 bendArrow(4);mirror()
})
icon('Chevron down',()=>{
 bendArrow(4);rotatePixels()
})
icon('Chevron up',()=>{
 bendArrow(4);rotatePixels();rotatePixels();rotatePixels()
})
icon('Double right',()=>{
 bendArrow(1);bendArrow(7)
})
icon('Double left',()=>{
 bendArrow(1);bendArrow(7);mirror()
})
icon('Caret down',()=>{
 for(let i=0;i<6;i++)rect(2+i,5+i,13-i,5+i,'b')
 outline()
})
icon('Drag handle',()=>{
 for(let x of [4,9])for(let y of [2,7,12])rect(x,y,x+2,y+2)
})

start('Accounts')
icon('Login',()=>{
 signInDoor()
})
icon('Logout',()=>{
 box(1,1,7,14,'a');rect(7,4,7,11,'w')
 art(5,3,'......k/......kk/......kgk/kkkkkkkggk/kgggggggggk/kgggggggggk/kkkkkkkggk/......kgk/......kk/......k')
 grid=grid.map(c=>c==='g'?'r':c)
})
icon('Add user',()=>{
 person(5,5,'b');plusBadge(11,11,'g')
})
icon('Remove user',()=>{
 person(5,5,'b');plusBadge(11,11,'r',true)
})
icon('User settings',()=>{
 person(5,5,'b');gearBadge(11,11)
})
icon('Verified account',()=>{
 person(5,5,'b');disk(11,11,4.5,'d');art(8,9,'......w/.....w/w...w/.w.w/..w')
})

start('Files')
icon('New folder',()=>{
 art(0,2,'kkkkkk/kayyykk/kyyyyykkkkkkkkk');box(0,5,14,13,'y');plusBadge(11,11,'g')
})
icon('New file',()=>{
 filePage();plusBadge(11,11,'g')
})
icon('Rename',()=>{
 box(0,4,15,12,'f');art(2,6,'.k./k.k/kkk/k.k/k.k');rect(9,2,10,14);rect(7,2,12,2);rect(7,14,12,14)
})
icon('Duplicate',()=>{
 box(1,0,11,11,'s');box(4,4,14,15);rect(6,9,12,10,'d');rect(9,7,9,12,'d')
})
icon('Move',()=>{
 for(let i=0;i<4;i++){
  art(5,0,'..kk/.kbbk/kbbbbk/kkbbkk/.kbbk/.kbbk/.kbbk')
  rotatePixels()
 }
 rect(7,6,8,9,'b');rect(6,7,9,8,'b')
})
icon('Restore',()=>{
 filePage();art(0,4,'....k/...kk/..kgkkkkkkk/.kgggggggggk/kgggggggggggk/.kggkkkkkkggk/..kgk....kggk/...kk...kggk/....k..kggk/......kkk')
})
icon('Empty trash',()=>{
 box(4,6,13,15,'l');for(let x of [6,8,10])rect(x,8,x,13,'m')
 for(let x=1;x<13;x++){let y=4-Math.floor(x/3);rect(x,y,x,y+1)}rect(4,1,6,2)
})

start('TV & media')
icon('Skip forward',()=>{
 trackEnd()
})
icon('Skip backward',()=>{
 trackEnd();mirror()
})
icon('Shuffle',()=>{
 for(let y of [3,4]){stroke('k',1,y,4,y,11,14-y,14,14-y);stroke('k',1,14-y,4,14-y,11,y,14,y)}
 for(let y of [1,9])art(11,y,'k/kk/kbk/kbbk/kbk/kk/k')
})
icon('Repeat',()=>{
 for(let i=0;i<2;i++){rect(2,3,12,4);rect(1,4,2,8);art(11,1,'k/kk/kbk/kbbk/kbk/kk/k');rotatePixels();rotatePixels()}
})
icon('Record',()=>{
 disk(7.5,7.5,5.9,'r')
})
icon('Eject',()=>{
 for(let i=0;i<6;i++)rect(7-i,2+i,8+i,2+i,'b')
 outline();box(1,10,14,13,'b')
})
icon('Playlist',()=>{
 for(let y of [2,7,12]){rect(1,y,2,y+1);rect(5,y,y===2?14:8,y+1)}
 art(10,6,'k/kk/kbk/kbbk/kbbbk/kbbk/kbk/kk/k')
})

start('Messages & people')
icon('Reply all',()=>{
 art(0,3,'....k....k/...kk...kk/..kbk..kbk/.kbbk.kbbkkkk/kbbbkkbbbbbbbk/.kbbk.kbbkkkbbk/..kbk..kbk..kbk/...kk...kk...kk/....k....k....k')
})
icon('Unread mail',()=>{
 envelope();disk(12,3,3.5,'r')
})
icon('Spam',()=>{
 envelope();disk(11,11,4.5,'r');rect(9,11,13,11,'w')
})
icon('Notifications off',()=>{
 round(3,3,12,12,'y');rect(1,11,14,12);box(6,12,9,14);rect(7,1,8,2)
 for(let i=1;i<15;i++)rect(i,i-1,i,i+1,'r')
})
icon('Typing',()=>{
 round(0,2,15,11,'s');art(3,11,'ksk/kk/k')
 for(let x of [3,7,11])rect(x,6,x+1,7)
})
icon('Video call',()=>{
 round(0,3,10,12,'b');for(let i=0;i<4;i++)rect(11+i,6-i,11+i,9+i,'s')
 outline();dot(3,5,'w')
})

start('Developer')
icon('HTML',()=>{
 codeTile('o','..w....w.w/.w....w...w/w....w.....w/.w...w....w/..w.w....w')
})
icon('CSS',()=>{
 codeTile('d','www.www.www/w...w...w/w...www.www/w.....w...w/www.www.www')
})
icon('JavaScript',()=>{
 box(1,1,14,14,'y');art(4,8,'..k.kkkk/..k.k/..k.kkkk/k.k....k/kkk.kkkk')
})
icon('JSON',()=>{
 round(0,1,15,14,'s');art(2,3,'..kk....kk/.k........k/.k........k/.k........k/k..........k/.k........k/.k........k/.k........k/..kk....kk')
})
icon('Pull request',()=>{
 rect(3,4,3,12);stroke('k',8,3,12,3,12,11);art(6,1,'..k/.kk/kkk/.kk/..k')
 for(let [x,y] of [[3,3],[3,12],[12,12]])gitNode(x,y,'g')
})
icon('Code fork',()=>{
 stroke('k',3,3,3,6,7,9,12,6,12,3);rect(7,8,8,13)
 for(let [x,y] of [[3,3],[12,3],[7,13]])gitNode(x,y,'p')
})
icon('Command key',()=>{
 for(let x of [1,9])for(let y of [1,9])round(x,y,x+5,y+5,'.')
 box(5,5,10,10,'s')
})

start('Data')
icon('Pie chart',()=>{
 disk(7,8,7,'b');rect(7,0,15,8,'.');rect(7,1,7,8);rect(7,8,13,8)
 art(9,0,'kk/krkk/krrrk/krrrrk/krrrrk/kkkkkkk')
})
icon('Line graph',()=>{
 axes();stroke('k',3,8,6,4,10,10,14,3)
 for(let [x,y] of [[3,8],[6,4],[10,10],[14,3]])box(x-1,y-1,x+1,y+1,'b')
})
icon('Histogram',()=>{
 axes();for(let [x,y] of [[2,11],[5,6],[8,2],[11,7]])box(x,y,x+3,14,x===8?'d':'b')
})
icon('Funnel',()=>{
 for(let i=0;i<4;i++)box(i*2,1+i*4,15-i*2,3+i*4,'bgoy'[i])
})
icon('Percentage',()=>{
 disk(4,4,3,'g');disk(11,11,3,'g');line(2,13,13,2);line(3,13,13,3)
})
icon('Trending down',()=>{
 axes();stroke('k',3,3,7,7,9,5,14,10);stroke('r',3,4,7,8,9,6,14,11);rect(10,11,14,11);rect(14,7,14,11)
})

start('Connectivity')
icon('Cloud upload',()=>{
 cloudMove(true)
})
icon('Cloud download',()=>{
 cloudMove(false)
})
icon('Cloud sync',()=>{
 puff()
 art(3,6,'..kkkk..k/.k....kkk/k.....kkk/k......../.........k/kkk......k/kkk.....k/k..kkkkk')
})
icon('Hotspot',()=>{
 disk(7.5,7.5,2.4,'b');for(let i=0;i<2;i++){stroke('k',4,1,1,4,1,11,4,14);stroke('k',5,4,3,6,3,9,5,11);mirror()}
})
icon('Disconnected',()=>{
 art(0,4,'..kkkk....kkkk/..kskk....kkbk/..kskk.kk.kkbk/kkkskk....kkbkkk/kkkskk....kkbkkk/..kskk.kk.kkbk/..kskk....kkbk/..kkkk....kkkk')
})
icon('VPN',()=>{
 art(1,0,'......kk/..kkkkbbkkkk/kkbbbbbbbbbbkk/kbbbbbbbbbbbbk/kbbbbkkkkbbbbk/kbbbkbbbbkbbbk/kbbbkbbbbkbbbk/.kbbkkkkkkbbk/.kbbkyyyykbbk/.kbbkykkykbbk/..kbkyyyykbk/..kbkkkkkkbk/...kbbbbbbk/....kkbbkk/......kk')
})

start('Retro technology')
icon('Cassette player',()=>{
 round(1,0,13,15,'y');box(2,3,12,10,'d');box(4,5,10,8);dot(5,6);dot(9,6)
 for(let x of [3,6,9])rect(x,12,x+1,13)
 rect(14,3,15,6)
})
icon('Boombox',()=>{
 box(3,1,12,6,'.');box(0,4,15,14,'l');rect(2,6,13,7);dot(9,6,'r')
 for(let x of [3,12])disk(x,11,2.7,'m')
 box(6,9,9,13,'y');line(13,4,15,0)
})
icon('Camcorder',()=>{
 box(2,3,11,11,'m');box(0,2,4,5,'n');box(4,5,10,9,'s');box(11,5,15,10,'n');box(5,11,8,14,'l');dot(6,7,'r')
})
icon('Pocket calculator',()=>{
 round(3,0,12,15,'n');box(4,1,11,4,'g')
 for(let x of [5,7,9])for(let y of [6,8,10,12])dot(x,y,'w')
 rect(11,6,11,9,'o');rect(11,11,11,13,'r')
})
icon('Handheld console',()=>{
 round(2,0,13,15,'l');box(3,1,12,8,'g');rect(5,6,10,6,'t');rect(5,10,5,12);rect(4,11,6,11)
 disk(9,12,1,'r','r');dot(11,10,'r');rect(7,14,8,14)
})
icon('PDA',()=>{
 round(1,0,11,15,'m');box(2,2,10,11,'s');for(let y of [4,6,8])rect(4,y,8,y)
 for(let x of [3,6,9])dot(x,13);line(12,13,14,2);line(13,12,15,2,'h')
})
icon('Flip phone',()=>{
 art(0,0,[
'.............k',
'.......kkkkkkk',
'......kllkkllkk',
'......klkkkkklk',
'.....klkwbbklkk',
'.....klkbbbklk',
'....klkkkkklkk',
'....kllllllkk',
'...kkmkkkkmkk',
'...kggkllkrrk',
'...kkkkkkkkkkk',
'....kwkwkwkklk',
'....kkwkwkwkkk',
'.....kkwkwkwkkk',
'.....klllllllk',
'......kkkkkkk'
 ].join('/'))
})

start('Space')
icon('Astronaut',()=>{
 round(2,0,13,12);round(3,2,12,10,'n');shine(4,3);rect(8,8,10,8,'b')
 for(let x of [0,13])box(x,5,x+2,9,'l')
 box(3,12,12,15,'l');rect(6,13,9,14,'r')
})
icon('UFO',()=>{
 disk(7.5,7,5,'s');shine(4,4);round(0,7,15,11,'m')
 for(let x of [2,5,8,11])rect(x,8,x+1,9,'y')
 for(let x of [4,7,10])rect(x,13,x,14)
})
icon('Comet',()=>{
 for(let i=0;i<8;i++)rect(4+i,7-i,5+i,11-i,'b')
 line(6,10,14,2,'s');outline();disk(5,10,5,'s');shine(2,7);line(10,10,15,5)
})
icon('Meteor',()=>{
 art(1,0,'k/kk...k/krk..k/krrokkrk/krroorkrk/.kroyyrork/.kryyyyrork/.kryykkkyrk/..krkmmmkrk/..kkmlmmmk')
 disk(10,10,5,'m');rect(8,8,9,9,'l');rect(11,11,12,12)
})
icon('Galaxy',()=>{
 round(0,0,15,15,'n')
 art(1,1,'..w.........w/.www/..w.....pppp/.....pppp...p/...ppp..pp/...p..ppp.p/..p..pwwp..p/.p..pwwp..p/...p.ppp..p/....pp..ppp/.p...pppp...w/..pppp.....www/.....w......w')
})
icon('Black hole',()=>{
 disk(7.5,7.5,6.7,'o');disk(7.5,7.5,4.7,'k')
 for(let x=0;x<16;x++){let y=10-Math.floor(x/3);rect(x,y,x,y+1,'o');dot(x,y,'y')}
})
icon('Shooting star',()=>{
 for(let i=0;i<3;i++)line(i*3,10+i*2,8+i*3,2+i*2,i===1?'d':'b')
 outline();art(5,0,'.....k/....kyk/....kyk/kkkkkykkkkk/kyyyyyyyyyk/.kyyyyyyk/..kyyyyyk/..kyykyyk/.kyyk.kyyk/.kkk...kkk')
})

start('Fantasy')
icon('Wizard',()=>{
 art(1,0,'......kk/.....kppk/....kppppk/...kppyyppk/..kppyyppppk/..kppppppppk/kkkkkkkkkkkkkk/kppppppppppppk/kkkkkkkkkkkkkk/..kaaaaaaaak/..kaawwwwaak/..kwwkkwwwwk/...kwwwwwwk/....kwwwwk/.....kwwk/......kk')
 dot(7,10,'h');dot(8,10,'h');dot(5,9);dot(10,9)
})
icon('Dragon',()=>{
 art(0,0,'k......kk..kk/kyk...kgykkyk/kgykkkggggggk/.kgggggggggk/..kgggkggggk/..kgggykgggk/...kgggggggkkkk/...ktgggggggggk/..kttggggggkgkk/..ktggggkkkkkk/.ktggggkww/.ktggggkkkkkk/ktgggggyyyyyk/kgggggkkkkkk/kkkkkk')
})
icon('Unicorn',()=>{
 art(0,0,'...k.........k/...kyk.....kkpk/....kyk...kppk/....kkykkkwwk/...kwwwwwwwppk/..kwwwkwwwwwppk/..kwwwkwwwwkbpk/.kwwwwwwwwkwbpk/kppwwwwkwkwbbpk/kpkpwwk.kwwbbk/kppppk..kwwwpk/.kkkk...kwwwpk/.......kwwwwbk/......kwwwwwk/......kkkkkkk')
})
icon('Fairy',()=>{
 for(let i=0;i<2;i++){art(0,4,'kk/kbkk/kssskk/.ksssk/..kkksk/.ksssk/.kkkk');mirror()}
 disk(7.5,4,3.6,'a');rect(5,2,10,3,'y');rect(6,4,6,5);rect(9,4,9,5)
 art(4,7,'..kppk/..kppk/.kppppk/kppppppk/kkkkkkkk/..k..k/.k....k')
})
icon('Vampire',()=>{
 round(2,1,13,13,'l');art(2,1,'.kkkkkkkkkk/kkkkkkkkkkkk/kkk..kk..kkk/kk........kk')
 rect(4,6,5,6,'r');rect(10,6,11,6,'r');box(4,8,11,11,'k');dot(5,9,'w');dot(10,9,'w')
 art(0,10,'kk............kk/krkk........kkrk/.krrkk....kkrrk/..krrrkkkkrrrk/...krrrrrrrrk/....kkkkkkkk')
})
icon('Zombie',()=>{
 round(2,1,13,14,'g');art(3,1,'kkkk..rrkk/kk...rrr.k/k.....r');box(3,5,6,8);dot(5,7);rect(10,7,11,7)
 box(5,10,11,12,'k');dot(6,11,'w');dot(9,11,'w');rect(9,13,9,15,'r')
})
icon('Magic wand',()=>{
 for(let i=0;i<12;i++)rect(1+i,12-i,2+i,13-i,i>8?'w':'n')
 outline();for(let [x,y] of [[1,2],[11,9],[6,0]])art(x,y,'.o/ooo/.o')
})
icon('Crystal ball',()=>{
 disk(7.5,6,6.4,'p');shine(4,2);art(7,4,'..w/..w/wwwww/..w/..w');box(4,12,11,14,'y');rect(2,15,13,15)
})

start('Clothing')
icon('T-shirt',()=>{
 art(0,1,'...kkk....kkk/..krrrkkkkrrrk/.krrrrrrrrrrrrk/krrrrrrrrrrrrrrk/krrkrrrrrrrrkrrk/kkkkrrrrrrrrkkkk/...krrrrrrrrk/...krrrrrrrrk/...krrrrrrrrk/...krrrrrrrrk/...krrrrrrrrk/...krrrrrrrrk/...kkkkkkkkkk')
})
icon('Sneakers',()=>{
 art(0,3,'......kk/k....kwwk/kk..kkddwk/kdkkddwwdwk/kdddddddwwkk/kddwwdddddddk/kddddwwddddddkk/kddddddwwwwwwwk/kkkkkkkkkkkkkkkk/kwwwwwwwwwwwwwwk/kkkkkkkkkkkkkkkk')
})
icon('Crown',()=>{
 art(0,2,'.......kk/k.....kyyk.....k/kyk..kyyyyk..kyk/kyykkyyyyyykkyyk/.kyyyyyyyyyyyyk/.kyyrryyyyrryyk/.kyyyyyyyyyyyyk/..kkkkkkkkkkkk/..kyyyooyyyoyk/..kkkkkkkkkkkk')
})
icon('Top hat',()=>{
 box(3,1,12,12,'n');rect(4,2,5,8,'m');rect(4,9,11,11,'r');round(0,12,15,14,'n')
})
icon('Graduation cap',()=>{
 box(4,7,11,12,'n')
 for(let i=-3;i<=3;i++){let x=Math.abs(i)*2;rect(x,5+i,15-x,5+i);if(x<6)rect(x+2,5+i,13-x,5+i,'d')}
 rect(14,6,14,12,'o');box(13,12,15,15,'y')
})
icon('Necktie',()=>{
 art(1,0,'kkk........kkk/kswkk....kkwsk/ksswwkkkkwwssk/kssswkddkwsssk/ksswskddkswssk/ksssskddkssssk/ksssskddkssssk/kssskddddksssk/kssskddddksssk/kssskddddksssk/kssskddddksssk/kssskddddksssk/ksssskddkssssk/kssssskksssssk/kkkkkkkkkkkkkk')
})
icon('Watch',()=>{
 box(5,0,10,15,'h');disk(7.5,7.5,5.8);stroke('k',7,4,7,8,10,8);rect(13,6,14,8)
})

start('Transportation')
icon('Motorcycle',()=>{
 for(let x of [3,12])disk(x,11,3.4)
 stroke('k',3,11,6,6,9,6,7,11,3,11);line(9,3,12,11);rect(7,2,10,3);box(4,5,9,8,'r');rect(0,5,4,6)
})
icon('Pickup truck',()=>{
 box(7,3,12,9,'b');box(9,4,12,7,'s');rect(0,6,1,8);vehicle('b')
})
icon('Taxi',()=>{
 box(6,1,9,4,'y');round(3,3,12,10,'s');rect(7,4,8,7);vehicle('y')
 for(let x=1;x<15;x+=2)dot(x,9)
})
icon('Ambulance',()=>{
 box(3,1,6,3,'r');box(9,5,13,9,'s');vehicle('w');box(0,3,9,10);rect(4,4,5,9,'r');rect(2,6,7,7,'r')
})
icon('Fire engine',()=>{
 box(10,3,15,10,'s');vehicle('r');box(0,2,10,5,'l')
 for(let x of [2,5,8])rect(x,3,x,4)
 box(4,8,9,11,'l');dot(12,2,'r')
})
icon('Helicopter',()=>{
 rect(4,1,14,1);rect(9,1,10,5);rect(1,7,9,8);rect(1,5,2,10);round(5,4,15,11,'b');box(10,5,14,8,'s');rect(8,12,8,13);rect(12,12,12,13);rect(6,14,14,14)
})
icon('Ship',()=>{
 box(6,1,9,6,'r');box(3,5,12,10);for(let x of [5,7,9])dot(x,7)
 art(0,9,'kkkkkkkkkkkkkkkk/.knnnnnnnnnnnnk/..knnnnnnnnnnk/...kkkkkkkkkk/bbbb...bbb...bbb/....bbb...bbb')
})

start('Holidays')
icon('Christmas tree',()=>{
 for(let y=3;y<14;y++){let x=7-Math.floor((y-2)/2)+(y===7||y===10?2:0);rect(x,y,15-x,y,'g')}
 rect(6,13,9,14,'h');outline();art(6,0,'.o/ooo/.o');for(let [x,y] of [[6,6],[9,8],[5,11],[11,12]])dot(x,y,'r')
})
icon('Jack o lantern',()=>{
 round(0,3,15,14,'o');art(6,0,'..kk/.kgk/kkk');art(2,6,'..k......k/.kkk....kkk/.....kk/k..k....k..k/kkkkkkkkkkkk/.kkkk..kkkk')
})
icon('Snowman',()=>{
 disk(7.5,11,4.6);disk(7.5,5,3.6);box(5,0,10,3,'n');rect(3,3,12,3);dot(6,5);dot(9,5);rect(7,6,9,6,'o');rect(4,8,11,8,'r');dot(7,11);dot(7,13);line(0,7,4,11);line(15,7,11,11)
})
icon('Fireworks',()=>{
 for(let i=0;i<4;i++){art(1,0,'......kk/.rr...rr/.rr...rr/...oo.../...oo.../..b');rotatePixels()}
 disk(7.5,7.5,2.2,'y')
})
icon('Candy cane',()=>{
 art(3,0,'...kkkkk/..krrwwwk/.kwwrrwrrk/krrwwkkrrk/kwrrk..kwk/kwwrk..kwk/kkkk...krk/.......krk/.......kwk/.......kwk/.......krk/.......krk/.......kwk/.......kwk/.......krk/.......kkk')
})
icon('Pumpkin',()=>{
 round(0,4,15,13,'o');round(3,3,12,14,'o');round(6,3,9,14,'o');art(6,0,'..kk/.ktk/ktk/kk')
})

start('Music')
icon('Musical note',()=>{
 rect(9,1,10,11);disk(6,11,4,'b')
 art(10,1,'kk/kbk/kbbk/kkbbk/..kbk/...kk');rect(9,5,10,10)
})
icon('Piano',()=>{
 box(0,3,15,13)
 for(let x of [3,6,9,12])rect(x,4,x,12)
 for(let x of [2,5,11])rect(x,4,x+1,8)
})
icon('Drums',()=>{
 box(1,6,14,14,'r');round(1,4,14,9,'f');for(let x of [3,7,11])rect(x,10,x,13,'w')
 line(1,0,8,7);line(14,0,7,7)
})
icon('Trumpet',()=>{
 art(0,3,'...k.k.k......kk/...k.k.k....kkyk/kkkkkkkkkkkkyyyk/kyyyyyyyyyyyyyyk/kkkkkkkkkkkkyyyk/..kyk...kyk.kkyk/..kykkkkkyk...kk/..kyyyyyyyk/...kkkkkkk')
})
icon('Saxophone',()=>{
 art(1,0,'..kkkk/kkoyyyk/...kkoyk/....kyyk/....kkyk/....kyyk../....kkyk..kkkk/....kyyk..kyyk/....kkyk..kyyk/....kyyk..kyyk/....kkykkkkyyk/....kyyyyyyyyk/.....kyyyyyyk/......kkkkkk')
})
icon('Violin',()=>{
 disk(5,10,5,'a');disk(8,7,3,'a');for(let i=0;i<9;i++)rect(5+i,9-i,6+i,10-i,'h')
 outline();line(3,12,13,2);line(0,3,12,15);line(0,4,11,15,'h')
})
icon('Speaker',()=>{
 box(2,0,13,15,'n');disk(7.5,4,2.5,'l');disk(7.5,10,4,'m');disk(7.5,10,1.6,'w','w')
})

start('Internet culture')
icon('Troll',()=>{
 art(0,1,'...k...kk...k/..kgkkkggkkkgk/k.kggggggggggk.k/kgkggggggggggkgk/kggkkggggggkkggk/.kgwwkkggkkwwgk/..kwwkggggkwwk/..kggggggggggk/..kggkkkkkkggk/..kkwkkkkkkwkk/..kgwwrrrrwwgk/..kggggggggggk/...kkkkkkkkkk')
})
icon('Lurker',()=>{
 disk(7.5,8,7.3,'n');for(let x of [5,10]){disk(x,6,2.5);dot(x-1,6)}
 box(0,9,15,15,'a');for(let x of [1,11])round(x,8,x+3,11,'f')
})
icon('Spam can',()=>{
 round(1,1,14,14,'l');box(0,3,15,12,'d')
 art(1,5,'yyy.yy..y..y.y/y...y.y.y..yyy/yyy.yy.yyy.y.y/..y.y..y.y.y.y/yyy.y..y.y.y.y')
})
icon('Broken image',()=>{
 filePage();disk(6,4,1.5,'o');art(3,7,'...rrr/.rrr/rrr...gg/....gggg/..gggggg/gggggggg')
})
icon('Busy cursor',()=>{
 art(0,0,'k/kk/kwk/kwwk/kwwwk/kwwwwk/kwwwwwk/kwwwwwwk/kwwwkkkkk/kwkwk/kk.kwk/k..kwk/....kk')
 art(9,5,'kkkkkkk/kyyyyyk/.kyyyk/..kyk/...k/..kwk/.kwwwk/kwyyywk/kkkkkkk')
})
icon('Blinking cursor',()=>{
 rect(7,2,8,13);rect(4,1,11,2);rect(4,13,11,14)
 for(let i=0;i<2;i++){art(0,4,'.d/..d/..../ddd/..../..d/.d');mirror()}
})
icon('CAPTCHA',()=>{
 box(0,2,15,13,'f')
 art(2,4,'..r.....ddd/rrr.bbb...d/r.r...b.ddd/rrr.bbb.d../..r.b...ddd/....bbb')
 line(1,11,14,4)
})

start('Classic operating systems')
icon('Desktop',()=>{
 box(0,1,15,14,'b');rect(1,12,14,13,'l');rect(1,11,14,11)
 box(2,3,5,5,'y');box(2,7,5,9);rect(2,12,4,12,'d');dot(13,12)
})
icon('Window minimize',()=>{
 frame();rect(4,10,11,11)
})
icon('Window maximize',()=>{
 frame();box(4,4,11,11);rect(4,5,11,5)
})
icon('Window restore',()=>{
 frame();box(6,4,11,9);box(4,6,9,11,'s');rect(5,7,8,7,'b')
})
icon('Window close',()=>{
 frame();for(let x of [4,5]){line(x,4,x+6,10);line(x,10,x+6,4)}
})
icon('Control panel',()=>{
 box(0,1,15,14,'l')
 for(let x of [3,7,11])rect(x,3,x,12)
 box(2,4,4,6,'d');box(6,8,8,10,'r');box(10,5,12,7,'g')
})
icon('Task manager',()=>{
 round(0,1,15,13,'l');box(1,2,14,11,'n')
 stroke('g',2,7,4,7,5,4,7,9,9,5,11,7,13,7);rect(5,14,10,14)
})
icon('System preferences',()=>{
 box(0,1,14,12,'s');rect(1,2,13,3,'m');rect(1,4,13,4);box(2,6,5,9,'b');gearBadge(11,11)
})
icon('Hard drive',()=>{
 electricalDrive();disk(7.5,5,3.2,'w');rect(7,5,8,5);line(8,6,12,3)
})
icon('Network drive',()=>{
 box(1,1,14,8,'l');box(1,5,14,8,'m');dot(12,6,'g');rect(7,8,8,11);rect(1,11,14,12)
 for(let x of [0,6,12])box(x,11,x+3,14,'b')
})
icon('Command prompt',()=>{
 art(0,4,'kkk..k/k.....k/k......k/k.......k/k......k/k.....k/kkk..k')
 dot(3,5);dot(3,9);rect(10,10,15,11,'t')
})
icon('Blue screen',()=>{
 round(0,1,15,14,'d');art(2,3,'....wwww/......../wwwwwwwwwwww/......../.wwwwwww/......../.wwwwwwwww/......../...wwwwww')
})
icon('Sad computer',()=>{
 computerFace(true)
})
icon('Happy computer',()=>{
 computerFace(false)
})
icon('Bomb error',()=>{
 disk(6,9,6.4,'n');shine(3,5);box(8,2,11,5,'m');line(10,3,13,1);art(11,0,'..r/rrrrr/..r')
})
icon('Beach ball',()=>{
 disk(7.5,7.5,7.7)
 for(let i=0;i<256;i++){
  const x=i%16-7.5,y=(i>>4)-7.5,r=Math.hypot(x,y)
  if(r<6.7)dot(x+7.5,y+7.5,'roygbp'[Math.floor((Math.atan2(y,x)+Math.PI+r*.15)*3/Math.PI)%6])
 }
})

// Reflect half a drawing around the center of the pixel grid.
function reflected(draw){draw();mirror();draw()}
function radial(draw){for(let i=0;i<4;i++){draw();rotatePixels()}}
function smallNote(x,y){
 rect(x+3,y,x+4,y+7)
 round(x,y+6,x+4,y+9,'b')
}
function deviceFrame(x,y,right,bottom){
 round(x,y,right,bottom,'m')
 box(x+1,y+1,right-1,bottom-3,'b')
 shine(x+2,y+2)
 rect(7,bottom-2,8,bottom-1,'w')
}

function flagBands(palette,vertical=false){
 box(0,2,15,13)
 for(let y=0;y<10;y++)for(let x=0;x<14;x++)dot(x+1,y+3,palette[Math.floor((vertical?x/14:y/10)*palette.length)])
}
function nordic(base,cross,inner=''){
 flagBands(base)
 rect(4,3,6,12,cross);rect(1,6,14,8,cross)
 if(inner){rect(5,3,5,12,inner);rect(1,7,14,7,inner)}
}
function littleStar(x,y,c){
 art(x-1,y-1,'.x/xxx/.x'.replaceAll('x',c))
}
function crescent(x,y,base){
 disk(x,y,3,'w','w');disk(x+1,y-1,2.5,base,base)
}

function stem(x=8,y=4){
 line(x,y,x-1,y-3);art(x,y-4,'.kk/kggk/kkk')
}
function handleStick(c){
 for(let i=0;i<12;i++)rect(i+1,12-i,i+2,13-i,c)
 outline()
}
function cameraBody(){
 round(0,4,15,14,'l');disk(7.5,9,4,'n');rect(6,7,7,8,'w')
}
function cropCorners(){
 radial(()=>{rect(0,0,4,1);rect(0,0,1,4)})
}
function soundKey(c,draw){
 round(0,1,15,14,c);draw()
}
function keypad(c,mark){
 round(1,1,14,14,c);art(3,4,mark)
}

start('Retro computing')
icon('Trackball',()=>{
 round(2,1,13,15,'l');disk(7.5,6,5,'r');shine(4,3);rect(3,12,12,12);rect(7,12,8,14)
})
icon('Wired mouse',()=>{
 stroke('k',0,1,6,1,8,3,8,5,3,5,1,7,1,11,5,11)
 round(4,8,15,14,'l');box(5,7,9,10,'w');rect(5,12,14,12,'m')
})
icon('Dot matrix',()=>{
 box(2,0,13,10);for(let y of [2,4,6]){dot(3,y);dot(12,y);rect(5,y,9,y,'m')}
 box(0,7,15,14,'a');rect(1,9,14,10);box(4,8,7,11,'l');dot(13,12,'g')
})
icon('Computer tower',()=>{
 box(3,0,12,15,'l');box(4,2,11,5);rect(5,7,10,7);box(5,10,7,12,'g');rect(11,1,11,14,'m')
})
icon('Disk drive',()=>{
 box(0,3,15,11,'a');rect(2,5,13,6);dot(13,9,'r');box(3,6,11,14,'d');box(5,10,9,14,'l');dot(8,12)
})
icon('Computer fan',()=>{
 round(0,0,15,15,'l');disk(7.5,7.5,6.8)
 radial(()=>art(4,2,'.ddd/dddd/.ddd/..dd/..d'));disk(7.5,7.5,2)
})

start('Internet culture')
icon('Smiley badge',()=>{
 disk(7,7,6.9,'y');rect(4,4,5,7);rect(9,4,10,7);art(4,9,'k.....k/.kkkkk')
 art(8,10,'...kkkk/..kwlk/.kwlk/kwlk/kkk')
})
icon('Web crawler',()=>{
 disk(7.5,9,4.6,'n');disk(7.5,4,3,'n');dot(6,4,'w');dot(9,4,'w')
 reflected(()=>art(0,1,'..k/..k/k..k/k...k/.kk.kk/...kk/.kkkk/k...k/k.kkk/.k/.k/.k'))
})
icon('Loading bar',()=>{
 box(0,5,15,10);for(let x of [2,5,8])rect(x,6,x+1,9,'d')
})
icon('Fax machine',()=>{
 box(6,0,13,6);rect(8,2,11,2);box(2,5,15,14,'l');round(0,4,4,15,'n');rect(6,7,12,8,'g')
 for(let x of [7,9,11])for(let y of [10,12])dot(x,y)
})
icon('Spider web',()=>{
 radial(()=>{line(7,0,7,7);line(0,0,7,7);stroke('k',1,1,7,3,14,1);stroke('k',4,4,7,5,11,4)})
})

start('Computers')
icon('Smartphone',()=>{
 deviceFrame(3,0,12,15);rect(6,1,9,2)
})
icon('Tablet',()=>{
 deviceFrame(0,1,15,14);line(7,10,13,4,'s')
})
icon('Smartwatch',()=>{
 box(5,0,10,15,'b');round(2,2,13,13,'n');art(4,6,'rrr..rrr/rrrrrrrr/.rrrrrr/..rrrr/...rr')
})
icon('Router',()=>{
 for(let x of [1,14])rect(x,1,x,10)
 round(0,8,15,14,'l');rect(1,10,14,10);for(let x of [3,6,9])dot(x,12)
})
icon('QR code',()=>{
 for(let [x,y] of [[1,1],[9,1],[1,9]]){box(x,y,x+5,y+5);rect(x+2,y+2,x+3,y+3)}
 art(8,8,'kk.k.kk/..kk.k/k.k.kkk/kkk..k/...kk.k/kk.k.kk/k..k.k')
})

start('Science & travel')
icon('Brain',()=>{
 reflected(()=>{art(0,1,'....kkkk/..kkiiik/.kiiikik/.kikkiik/kiiiiiik/kikkiikk/kiiikiik/.kiiiiik/kiiikikk/kikkkiik/kiiiiiik/.kiikiik/..kkiiik/....kkkk')})
})
icon('Petri dish',()=>{
 round(0,5,15,12,'l');round(0,3,15,10,'g');for(let [x,y] of [[3,6],[6,8],[9,5],[12,7]])dot(x,y)
})
icon('Flask',()=>{
 art(1,0,'....kkkkkk/....kwwwwk/.....kwwk/.....kwwk/.....kwwk/....kwwwwk/...kwwwwwwk/..kwwggwwwwk/..kggggggggk/.kgggwggggggk/.kgggggggtggk/kggtgggggggggk/kggggggwgggggk/.kkkkkkkkkkkk')
})
icon('Satellite dish',()=>{
 box(5,10,8,14,'m');rect(2,14,11,15)
 for(let i=0;i<10;i++)rect(1+i,3+i,1+i,Math.floor(8+Math.sqrt(25-(i-5)**2)),'l')
 outline();line(6,7,11,2);disk(12,2,2.4,'r')
})
icon('Robot arm',()=>{
 stroke('k',5,13,3,6,8,3,13,7);stroke('o',6,13,4,6,8,4,12,8)
 for(let [x,y] of [[4,6],[8,3]])disk(x,y,3,'y')
 box(1,12,10,15,'m');art(10,7,'.kkkk/k....k/k....k/.k..k')
})

start('Faces')
icon('Salute',()=>{
 face();eyes();smile();art(8,2,'..kkkkkk/.kaaaaak/kaakkkkk/kkk..kak/.....kak/.....kak')
})
icon('Monocle',()=>{
 face();rect(4,5,5,7);disk(10,6,4,'s');rect(10,5,10,7);rect(13,7,13,14);rect(5,11,9,11)
})
icon('Mind blown',()=>{
 face();eyes();disk(7.5,11,2,'k');rect(0,0,15,4,'.');art(0,0,'..kk..kkkk..kk/.krrkkryyrkkrrk/kroyyyyyyyyyyork/.kkrooyyyyorrkk/...kkoyyyokk')
})
icon('Raised eyebrow',()=>{
 face();eyes();stroke('k',2,4,4,2,6,2);rect(9,4,12,4);rect(5,11,10,11)
})

start('Messages & people')
icon('Thought bubble',()=>{
 art(0,0,'.....kkk..kk/..kkkwwwkkwwk/.kwwwwwwwwwwwkk/.kwwwwwwwwwwwwwk/..kwwkwwkwwkwwwk/.kwwwwwwwwwwwwk/.kwwwwwwwwwwwwk/..kkswwswwwsssk/....ksssksskkk/.....kkk.kk'.replaceAll(' ',''))
 round(4,11,7,13,'w');art(0,14,'kk/kk')
})

start('Everyday & symbols')
icon('Rubber duck',()=>{
 disk(5,5,4.8,'y');dot(4,4);box(0,6,4,8,'o');round(2,8,14,14,'y');rect(4,8,7,8,'y');art(8,7,'......kk/.....kyk/....kyyk/kkkkkyk/.kyyyk/..kkk')
})
icon('Disco ball',()=>{
 rect(7,0,8,3);disk(7.5,8.5,7,'s')
 for(let i=0;i<256;i++)if(grid[i]==='s')grid[i]=['b','w','d','p'][(Math.floor(i%16/2)+2*Math.floor(i/32))%4]
})
icon('Fortune cookie',()=>{
 art(0,3,'.....kkkkkk/...kkaaaaaakk/..kaaaaaaaaaak/.kaahhhhhhaaak/kaaahkaaaahkaak/kaahk.kkkkhkaak/kaahk.....kaaak/.kahk......kak/..kk........k')
 box(6,10,15,13);rect(8,11,13,11,'m')
})
icon('Treasure map',()=>{
 art(0,1,'kkkkkkkkkkkkkk/kfaaaaaaaaaaak/kkkaaaaaaaaaakk/.kaattgaaaaraak/.kattgaaaaraark/.kaagaaaaaar aak/.kaaaakaaaraark/.kaakaaakaaaaak/.kaaaaaaaakaaak/.kakaaaaaaaaaak/kkaaaaaaaaaaakk/kffffffffffffk/kkkkkkkkkkkkkk'.replace(' ',''))
})
icon('Flying toaster',()=>{
 art(0,1,'kk............kk/kwkk........kkwk/kwwwkk....kkwwwk/.kwwwwk..kwwwwk/..kkkkkkkkkkkk')
 box(5,3,10,9,'a');round(3,5,12,13,'l');rect(5,7,10,7);box(9,9,11,11,'r');dot(5,14);dot(10,14)
})

start('Music')
icon('Electric guitar',()=>{
 art(0,0,'.............kk/............krk/...........khk/..........khk/....k....khk/...krk..khk/...krkkkhk/..krwwkhkkk/.krwwkhkrrrk/krrwkhwrrkk/krrrrwwkk/krrkkwr k/krrr rrk/.krrrk/..kkk'.replaceAll(' ',''))
})
icon('Bass guitar',()=>{
 art(3,0,'....kkkk/...kllk/....khk/...kkhk/....khk/....khk/....khk/.kk.khk.k/kbbkkhkkbk/kbbwkhkbbk/.kbwwwwbk/kbbwkkwbbk/kbbwkkwbbk/kbbbbbbwbk/.kbbbbbbk/..kkkkkk')
})
icon('Banjo',()=>{
 disk(5,10,5.5,'a');disk(5,10,4);line(5,10,14,1);line(6,10,14,2,'h');rect(3,10,5,11);box(11,0,15,4,'a')
})
icon('Accordion',()=>{
 round(0,2,15,13,'r');box(1,3,4,12);for(let y of [5,7,10])rect(2,y,3,y)
 for(let x of [6,8,10])rect(x,3,x,12,'w')
 for(let y of [4,7,10])dot(13,y,'w')
})
icon('Flute',()=>{
 for(let i=1;i<13;i++)rect(i,13-i,i+1,14-i,'l')
 outline();for(let i of [3,5,7,9])dot(i,14-i);rect(11,1,14,2)
})
icon('Harmonica',()=>{
 round(0,4,15,11,'l');rect(1,6,14,9,'a');for(let x=1;x<15;x+=2)rect(x,7,x,8)
})
icon('Tambourine',()=>{
 disk(7.5,7.5,7,'h');disk(7.5,7.5,5,'.');radial(()=>{box(6,0,9,3,'y');box(2,2,4,4,'l')})
})
icon('Maracas',()=>{
 reflected(()=>{line(4,6,10,14);line(5,6,11,14,'h');disk(4,4,4,'r');rect(2,4,6,5,'y')})
})
icon('Bongos',()=>{
 for(let [x,y] of [[0,2],[8,4]]){box(x+1,y+3,x+6,13,'h');round(x,y,x+7,y+4,'a');rect(x+3,y+5,x+3,11,'w')}
})
icon('Grand piano',()=>{
 art(0,0,'........kkkkkkk/......kknnnnnnk/....kknnnnnnnk/..kknnnnnnnnk/kknnnnnnnnnk/kkkkkkkkkkkk/...k.....k/..k......k/kkkkkkkkkkkkkkk/kwkwkkwkwkkwkwk/kwwwwwwwwwwwwwk/kkkkkkkkkkkkkkk/.kk.........kk/.kk.........kk/.kk.........kk')
})
icon('Musical notes',()=>{
 smallNote(1,4);smallNote(9,2);rect(4,2,13,4);rect(4,2,5,6)
})
icon('Treble clef',()=>{
 art(4,0,'....kk/...k..k/...k..k/...k.k/...kk/..kk/.k.k/k..kkkk/k..k...k/k.kk.k.k/k..kk..k/.k..k.k/..kkkk/....k/.k..k/..kk')
})
icon('Bass clef',()=>{
 art(2,2,'..kkkk/.k..kkk/k....kkk/kk...kkk..kk/kk...kkk/.....kkk/....kkk...kk/...kkk/..kkk/.kk/k')
})
icon('Sheet music',()=>{
 filePage();for(let y of [6,8,10])rect(3,y,12,y,'l')
 art(4,5,'...dddd/...d..d/...d..d/...d..d/...d.ddd/.ddd.ddd/.ddd')
})
icon('Equalizer',()=>{
 for(let x of [1,5,9,13])for(let y=13;y>({1:7,5:0,9:4,13:8})[x];y-=3)rect(x,y-1,x+1,y,y<5?'r':y<9?'y':'t')
})
icon('Waveform',()=>{
 rect(0,7,15,8);for(let [i,h] of [1,3,6,2,4,1,2].entries())rect(1+i*2,7-h,1+i*2,8+h,'d')
})
icon('Mixing console',()=>{
 box(0,1,15,14,'n');for(let x of [2,5,9,12]){dot(x,3,'r');rect(x,5,x,12,'m');rect(x-1,6+x%5,x+1,7+x%5,'w')}
})
icon('Turntable',()=>{
 box(0,1,15,14,'l');disk(6,7,5.6,'n');disk(6,7,2.3,'r');stroke('k',13,3,13,8,9,12);dot(2,12,'r')
})
icon('Jukebox',()=>{
 disk(7.5,6,6.5,'r');disk(7.5,6,4.5,'y');box(1,6,14,15,'r');box(4,7,11,9,'s');box(4,10,11,15,'a');for(let x of [6,9])rect(x,11,x,14)
})
icon('MP3 player',()=>{
 round(2,0,13,15);box(4,2,11,6,'s');rect(5,4,8,4);disk(7.5,10.5,3.4,'l');rect(7,10,8,11)
})
icon('Sharp',()=>{
 for(let x of [5,10])rect(x,1,x,14)
 for(let y of [5,10]){line(2,y+1,13,y-1);line(2,y+2,13,y)}
})
icon('Flat',()=>{
 rect(4,0,5,14);art(6,6,'.kkkk/k...kk/....kk/...kk/..kk/.kk/kk/k')
})
icon('Natural',()=>{
 rect(4,0,5,11);rect(10,4,11,15)
 for(let y of [5,10]){line(5,y,10,y-1);line(5,y+1,10,y)}
})
icon('Quarter rest',()=>{
 art(4,0,'kk/.kk/..kk/...kk/..kk/.kk/kk/.kk/..kk/...kk/kkkkk/kk/.kk/..k')
})

start('Halloween')
icon('Bat',()=>{
 reflected(()=>art(0,3,'kk..k/.kk.knk/knk.knkk/knnkknnn/knnnnny n/knnnnnnn/knkknnnn/k...knnn/.....knn/......kk'.replace(' ','')))
})
icon('Witch hat',()=>{
 art(0,0,'......kkkk/.....kpppk/....kppkk/...kpppk/...kppppk/...kpppppk/..kpppppppk/..kppppppppk/.kkkkkkkkkkk/.krrryyyrrrk/kkpppppppppkkk/kpppppppppppppk/.kkkkkkkkkkkkk')
})
icon('Cauldron',()=>{
 disk(5,2,2,'g');dot(10,2);round(1,5,14,13,'n');box(0,4,15,7,'g');shine(3,8);rect(3,14,4,15);rect(11,14,12,15)
})
icon('Coffin',()=>{
 art(2,0,'...kkkkkk/..khhhhhhk/.khhhwwhhhk/khhhhwwhhhhk/k hwwwwwwwwhk/khhhhwwhhhhk/.khhhwwhhhk/.khhhwwhhhk/.khhhwwhhhk/.khhhhhhhhk/..khhhhhhk/..khhhhhhk/..khhhhhhk/..khhhhhhk/...kkkkkk'.replace(' ',''))
})
icon('Tombstone',()=>{
 round(3,1,12,14,'l');rect(7,3,8,9);rect(5,5,10,6);box(1,12,14,15,'m')
})
icon('Mummy',()=>{
 round(2,0,13,14,'f');for(let y of [3,10,13])line(3,y,12,y-2,'m')
 rect(3,4,12,7);rect(5,5,6,6,'y');rect(9,5,10,6,'y');line(5,8,10,13)
})
icon('Black cat',()=>{
 art(1,0,'k............k/kk..........kk/knk........knk/knnkkkkkkkknnk/knnnnnnnnnnnnk/knnnnnnnnnnnnk/knyyynnnnyyynk/knykynnnnykynk/knnnnnnnnnnnnk/.knnnnrrnnnnk/.knnnnnnnnnnk/..knnwwwwnnk/...kkkkkkkk')
})
icon('Candy',()=>{
 reflected(()=>art(0,4,'k/krk/krrkk/kwwwwk/krrrk/krkk/kk/k'));disk(7.5,7.5,5,'r');line(5,9,9,5,'w');line(6,10,10,6,'w')
})
icon('Potion',()=>{
 box(5,0,10,5,'a');disk(7.5,9,6.4,'p');rect(5,4,10,6,'w');box(4,2,11,4,'l');shine(4,7);dot(10,10,'w')
})
icon('Skull and bones',()=>{
 line(1,10,14,15);line(1,15,14,10);round(2,0,13,8);box(5,7,10,10);for(let x of [4,9])rect(x,3,x+2,5)
})

start('Christmas')
icon('Santa',()=>{
 art(0,0,'.......kkkk/.....kkrrrrk/....krrrrrrrk/...krrrrrrrrk/kkkkkkkkkkkkkk/kwwkwwwwwwwwwk/kkkkkkkkkkkkkk/...kakaaaakak/...kaaarr aaak/...kwwwwwwwwk/....kwwkkwwk/....kwwwwwwk/.....kwwwwk/......kkkk'.replace(' ',''))
})
icon('Santa hat',()=>{
 art(0,1,'...kkkkkk/..krrrrrrkk/.krkkrrrrrrk/krk.krrrrrrrk/kkk.krrrrrrrk/kwk.krrrrrrrrk/kkk.krrrrrrrrk/...krrrrrrrrrk/..kkkkkkkkkkkkk/..kwwwwwwwwwwwk/..kwwwwwwwwwwwk/..kkkkkkkkkkkkk')
})
icon('Reindeer',()=>{
 reflected(()=>art(0,0,'k..k/kk.k/.kkk/...k.k/....kk/kk..kkkk/kakkhaaa/.khaaaka/..kaaaak/..kaaaaa/...kaaaa/...kwaaa/....kwww/.....kkk'));disk(7.5,11,2.6,'r')
})
icon('Stocking',()=>{
 box(7,2,13,10,'r');round(2,9,13,14,'r');rect(8,9,12,10,'r');box(6,0,14,4);round(0,9,5,14)
})
icon('Ornament',()=>{
 box(6,0,9,4,'y');disk(7.5,9,6.6,'r');rect(2,8,13,10,'y');shine(4,5)
})
icon('Wreath',()=>{
 disk(7.5,7.5,7.5,'t');disk(7.5,7.5,4.4,'.');for(let x of [3,11])for(let y of [4,10])rect(x,y,x+1,y+1,'r')
 art(4,12,'rr....rr/rrrrrrrr/rr....rr')
})
icon('Gingerbread',()=>{
 disk(7.5,3.5,3.4,'a');round(1,6,14,9,'a');rect(5,6,10,9,'a')
 art(0,10,[
  '.....kaaaak.....',
  '....kaaaaaak....',
  '...kaaakkaaak...',
  '...kaak..kaak...',
  '...kaak..kaak...',
  '....kk....kk....'
 ].join('/'))
 dot(6,3);dot(9,3);dot(7,7);dot(7,9)
})
icon('Sleigh',()=>{
 art(0,3,'kk...........kk/krkk.......kkrk/krrrk......krrk/.krrrkkkkkkrrk/.krrrrrrrrrrrk/..krrrrrrrrrk/...kkkkkkkkk/....k.....k...k/....k.....k...k/.kkkkkkkkkkkkk')
})
icon('Holiday lights',()=>{
 stroke('k',0,1,5,5,10,5,15,1)
 for(let [x,y,c] of [[2,4,'r'],[7,7,'y'],[13,4,'g']]){rect(x,y-2,x,y);round(x-2,y,x+2,y+5,c)}
})
icon('Snow globe',()=>{
 art(1,0,'....kkkkkk/..kkddwdddkk/.kdwdddddwddk/.kddddggddddk/kddddggggddwdk/kwddddggdddddk/kdddggggggdddk/kdwddggggddwdk/kddggwgggggddk/.kwwwwhhwwwwk/.kwwwwwwwwwwk/..kkkkkkkkkk/..kaaaaaaaak/.kkkkkkkkkkkk/.khhhhhhhhhhk/.kkkkkkkkkkkk')
})

start('Flags')
icon('United States',()=>{
 flagBands('rwrwrwrwrw')
 rect(1,3,7,7,'n')
 for(let y=4;y<=6;y+=2)for(let x=2;x<7;x+=2)dot(x,y,'w')
})
icon('Canada',()=>{
 flagBands('rwwr',true);art(6,5,'..r/r.r.r/rrrrr/.rrr/..r/..r')
})
icon('Mexico',()=>{
 flagBands('twr',true);art(5,5,'.kkk/..kk/..kk/.kkk/k..k/.kk')
})
icon('Brazil',()=>{
 flagBands('t');for(let i=-4;i<=4;i++)rect(2+Math.abs(i),7+i,13-Math.abs(i),7+i,'y')
 disk(7.5,7,2.6,'n','n');line(6,6,9,8,'w')
})
icon('Argentina',()=>{
 flagBands('bwb');disk(7.5,7.5,1.8,'o','o')
})
icon('United Kingdom',()=>{
 flagBands('n');line(1,3,14,12,'w');line(14,3,1,12,'w')
 rect(6,3,9,12,'w');rect(1,6,14,9,'w');rect(7,3,8,12,'r');rect(1,7,14,8,'r')
})
icon('France',()=>{
 flagBands('nwr',true)
})
icon('Germany',()=>{
 flagBands('kry')
})
icon('Italy',()=>{
 flagBands('twr',true)
})
icon('Spain',()=>{
 flagBands('ryyr');rect(4,7,5,9,'r');dot(4,6)
})
icon('Japan',()=>{
 flagBands('w');disk(7.5,7.5,3,'r','r')
})
icon('India',()=>{
 flagBands('owt');disk(7.5,7.5,1.7,'d','d')
})
icon('China',()=>{
 flagBands('r');littleStar(3,5,'y');for(let [x,y] of [[6,4],[7,5],[7,7],[6,8]])dot(x,y,'w')
})
icon('South Korea',()=>{
 flagBands('w');disk(7.5,7.5,2.6,'d','d');rect(6,6,9,7,'r')
 for(let x of [2,11])for(let y of [4,10])line(x,y,x+2,y+1)
})
icon('Australia',()=>{
 flagBands('n');art(1,3,'wrwwrw/rrrrrr/wwrwww/wrrwww');littleStar(4,10,'w')
 for(let [x,y] of [[10,4],[9,7],[12,8],[11,11],[13,6]])dot(x,y,'w')
})
icon('New Zealand',()=>{
 flagBands('n');art(1,3,'wrwwrw/rrrrrr/wwrwww/wrrwww')
 for(let [x,y] of [[10,4],[8,7],[13,6],[11,10]]){littleStar(x,y,'w');dot(x,y,'r')}
})
icon('Portugal',()=>{
 flagBands('ttrrr',true);disk(6,7,2.7,'w','y');dot(6,7,'r')
})
icon('Ireland',()=>{
 flagBands('two',true)
})
icon('Belgium',()=>{
 flagBands('kyr',true)
})
icon('Netherlands',()=>{
 flagBands('rwd')
})
icon('Sweden',()=>{
 nordic('d','y')
})
icon('Norway',()=>{
 nordic('r','w','n')
})
icon('Finland',()=>{
 nordic('w','n')
})
icon('Denmark',()=>{
 nordic('r','w')
})
icon('Iceland',()=>{
 nordic('d','w','r')
})
icon('Switzerland',()=>{
 box(1,1,14,14,'r');rect(4,7,11,8,'w');rect(7,4,8,11,'w')
})
icon('Greece',()=>{
 flagBands('dwdwdwdwd');rect(1,3,5,7,'d');rect(1,5,5,5,'w');rect(3,3,3,7,'w')
})
icon('Ukraine',()=>{
 flagBands('dy')
})
icon('Poland',()=>{
 flagBands('wr')
})
icon('Turkey',()=>{
 flagBands('r');crescent(6,7,'r');littleStar(10,7,'w')
})
icon('Israel',()=>{
 flagBands('w');for(let y of [4,11])rect(1,y,14,y,'d')
 art(5,5,'..d/ddddd/.d.d/ddddd/..d')
})
icon('South Africa',()=>{
 flagBands('rd');rect(5,6,14,9,'w');rect(5,7,14,8,'t')
 for(let i=0;i<5;i++)for(let y of [3+i,12-i]){rect(1,y,3+i,y,'w');rect(1,y,2+i,y,'t');rect(1,y,1+i,y,'y');if(i)rect(1,y,i,y)}
})
icon('Jamaica',()=>{
 flagBands('t');for(let i=0;i<5;i++)for(let y of [3+i,12-i]){const n=Math.round(i*1.4);rect(1,y,n+1,y);rect(14-n,y,14,y);rect(1+n,y,2+n,y,'y');rect(13-n,y,14-n,y,'y')}
})
icon('Puerto Rico',()=>{
 flagBands('rwrwr');for(let i=0;i<5;i++)for(let y of [3+i,12-i])rect(1,y,2+i,y,'d')
 littleStar(3,7,'w')
})
icon('Taiwan',()=>{
 flagBands('r');rect(1,3,7,7,'n');littleStar(4,5,'w')
})
icon('Philippines',()=>{
 flagBands('dr');for(let i=0;i<5;i++)for(let y of [3+i,12-i])rect(1,y,2+i,y,'w')
 littleStar(3,7,'o')
})
icon('Singapore',()=>{
 flagBands('rw');art(2,3,'.ww/w..w/w.w.w/.ww')
})
icon('Pakistan',()=>{
 flagBands('wttt',true);crescent(9,8,'t');dot(11,5,'w')
})
icon('Vietnam',()=>{
 flagBands('r');art(4,5,'...y/..yyy/yyyyyyy/.yyyyy/..y.y/.y...y')
})
icon('Nigeria',()=>{
 flagBands('twt',true)
})

start('Accessibility')
icon('Braille',()=>{
 for(let x of [2,6,11])for(let y of [2,7,12])if(x!==6||y!==7)disk(x,y,1.6,'k')
})
icon('Sign language',()=>{
 art(0,0,'...k/.kkyk/kykykk/kykykyk/kykykyk/kyyyyykk/.kyyykyk/.kyyyyk/..kyyok/..kkkkk')
 art(4,5,'...k/..kyk/...kyk/..kkyykk/.kyyyyyyk/..kkyyyyk/..kyyyyykkk/..kyyyyokbk/...kyyyokbk/....kkkkkkk')
})
icon('Audio description',()=>{
 soundKey('s',()=>art(2,5,'.kk..kkk..k/k..k.k..k..k/kkkk.k..k..k/k..k.k..k..k/k..k.kkk..k'))
})
icon('Reduced motion',()=>{
 for(let y of [4,7,10])rect(1,y,9,y)
 disk(10,7,5,'b');line(1,1,14,14,'r');line(1,2,14,15,'r')
})
icon('Hearing aid',()=>{
 round(2,1,12,11,'a');round(5,4,10,10,'w');round(7,8,11,14,'a');art(10,2,'kk/kbk/kbk/kbk/kk')
})
icon('White cane',()=>{
 handleStick('w');line(1,13,4,10,'r');box(11,0,14,4,'m')
})
icon('Guide dog',()=>{
 art(0,1,'..........kkkk/.........khaaak/.........khaakk/k........kaak/ka kkkkkkkkaak/.kaabbbaaaak/.kaabka aaak/.kkabka kakk/..kaak..kak/..kak...kak/..kk....kk'.replaceAll(' ',''));box(3,2,8,5,'.')
})
icon('Accessible parking',()=>{
 round(0,1,15,14,'d');art(2,3,'www/w.w/www/w/w')
 art(7,4,'..w/..w/..www/.wwww/w...ww/w...w.w/.www')
})
icon('Keyboard focus',()=>{
 cropCorners();box(4,4,11,11,'y');rect(7,6,8,9)
})
icon('Read aloud',()=>{
 box(1,1,11,14);for(let y of [3,5,7])rect(3,y,9,y)
 art(6,7,'....k/...kk/kkkbk.k/kbbbk..k/kkkbk.k/...kk/....k')
})

start('Photography')
icon('Aperture',()=>{
 disk(7.5,7.5,7.6,'l');radial(()=>line(2,4,9,6));disk(7.5,7.5,3,'k')
})
icon('Focus',()=>{
 cropCorners();disk(7.5,7.5,4.5,'s');rect(7,7,8,8,'r')
})
icon('Camera flash',()=>{
 cameraBody();littleStar(3,2,'o');rect(8,1,12,3)
})
icon('Instant camera',()=>{
 cameraBody();box(3,10,12,15);rect(5,11,10,13,'b');rect(1,5,3,6,'r')
})
icon('Negative',()=>{
 box(0,2,15,13,'n');for(let x of [1,4,7,10,13]){dot(x,3,'w');dot(x,12,'w')}
 for(let x of [2,9])rect(x,5,x+4,10,'a')
})
icon('Tripod',()=>{
 box(4,0,11,4,'m');rect(7,4,8,14);line(7,5,1,14);line(8,5,14,14)
})
icon('Photo album',()=>{
 book('p');box(4,3,12,10);littleStar(7,6,'d');line(8,9,11,6)
})
icon('Panorama',()=>{
 box(0,4,15,12,'s');disk(4,7,1.5,'y');stroke('k',1,11,6,8,8,10,11,6,14,10)
})
icon('Self timer',()=>{
 disk(7,8,6.6);line(7,8,10,5);rect(6,0,8,2);box(12,1,14,3,'r');dot(7,8)
})
icon('Lens',()=>{
 round(3,1,12,14,'m');for(let y of [3,6,11])rect(3,y,12,y);for(let x of [5,7,9])rect(x,7,x,10)
})

start('Audio production')
icon('Studio microphone',()=>{
 round(5,0,10,11,'l');for(let y of [2,4,6])rect(6,y,9,y)
 box(2,7,13,9,'.');rect(3,6,3,12);rect(0,13,6,14)
})
icon('Reel to reel',()=>{
 box(0,2,15,14,'m');for(let x of [4,11]){disk(x,5,3.8);dot(x,5)}rect(4,10,11,11);dot(12,12,'r')
})
icon('Audio plug',()=>{
 box(6,0,9,8,'y');rect(6,3,9,3);box(4,7,11,12,'m');rect(7,13,8,15)
})
icon('Synthesizer',()=>{
 box(0,2,15,13,'n');rect(1,8,14,12,'w');for(let x of [3,5,8,10,12])rect(x,8,x,10);rect(2,4,6,5,'g');dot(12,4,'r')
})
icon('Drum machine',()=>{
 round(0,1,15,14,'n');for(let x of [2,5,8,11])for(let y of [3,6,9])rect(x,y,x+1,y+1,(x+y)%2?'o':'w');rect(3,12,12,12,'b')
})
icon('Microphone off',()=>{
 round(5,0,10,10,'l');stroke('k',2,6,2,10,5,12,10,12,13,10,13,6);rect(7,12,8,15);line(0,1,14,15,'r');line(1,1,15,15,'r')
})
icon('Tuning fork',()=>{
 stroke('k',5,0,5,8,7,10,8,10,10,8,10,0);rect(7,10,8,15);rect(6,0,6,8,'m');rect(9,0,9,8,'m')
})
icon('Earbuds',()=>{
 reflected(()=>art(0,1,'..kkkk/.kwwwwk/kwwwkkk/kwwwkkk/kwwlllk/.kwwkk/.kwlk/.kwlk/.kwlk/.kwlk/.kwlk/.kwlk/.kmmk/..kk'))
})
icon('Amplifier',()=>{
 box(4,0,11,4,'.');box(0,3,15,14,'n');box(2,7,13,13,'m');for(let x of [3,6,9,12])dot(x,5,'w');rect(6,9,9,10)
})

start('Creative tools')
icon('Lasso',()=>{
 disk(7,6,6,'.');box(8,10,11,13,'o');line(12,13,15,15)
})
icon('Anchor point',()=>{
 line(1,13,14,2);box(5,5,10,10,'b');box(0,11,3,14);box(12,0,15,3)
})
icon('Gradient',()=>{
 box(0,3,15,12);for(let i=1;i<15;i++)for(let j=4;j<12;j++)if((i*3+j*7)%15<i)dot(i,j,'d')
})
icon('Rotate left',()=>{
 box(3,7,11,14,'s');stroke('k',14,11,14,5,11,2,4,2);art(1,0,'..k/.kk/kkk/.kk/..k')
})
icon('Rotate right',()=>{
 box(3,7,11,14,'s');stroke('k',14,11,14,5,11,2,4,2);art(1,0,'..k/.kk/kkk/.kk/..k');mirror()
})
icon('Flip horizontal',()=>{
 for(let x=0;x<6;x++){rect(x,12-x*2,x,13,'d');rect(15-x,12-x*2,15-x,13,'m')}
 for(let y=1;y<15;y+=3)rect(7,y,8,y+1)
})
icon('Flip vertical',()=>{
 for(let x=0;x<6;x++){rect(x,12-x*2,x,13,'d');rect(15-x,12-x*2,15-x,13,'m')}
 for(let y=1;y<15;y+=3)rect(7,y,8,y+1)
 rotatePixels()
})
icon('Swatches',()=>{
 for(let x of [8,4,0]){box(x,2,x+7,14,'w');rect(x+1,3,x+6,10,'rdy'[x/4]);dot(x+2,12)}
})
icon('Pixel grid',()=>{
 box(0,0,15,15);for(let x=3;x<15;x+=3){rect(x,1,x,14,'l');rect(1,x,14,x,'l')}
 for(let i=1;i<15;i+=3)rect(i,i,i+1,i+1,'d');dot(0,0,'.')
})
icon('Opacity',()=>{
 disk(7.5,9,6,'b');for(let i=0;i<7;i++)rect(7-Math.floor(i*.7),i,8+Math.floor(i*.7),i,'b')
 outline();for(let i=0;i<256;i++)if(grid[i]==='b'&&i%16>7)grid[i]='d'
})

start('Fruit')
icon('Banana',()=>{
 art(0,0,'.........kk/.........khk/..........kyk/..........kyyk/.........kyyyk/.........kyyyk/........kyyyyk/.......kyyyoyk/......kyyyoyyk/....kkyyyoyyk/..kkyyyoyyyk/kkyyyoyyykk/kkyyyyykk/..kkkkk')
})
icon('Orange',()=>{
 disk(7.5,9,6.5,'o');stem();shine(4,6);dot(10,12)
})
icon('Lemon',()=>{
 disk(8,8,6.6,'y');box(1,11,4,14,'y');box(11,1,14,4,'y');shine(4,5)
})
icon('Grapes',()=>{
 stem();for(let [x,y] of [[4,6],[9,5],[12,8],[6,10],[9,13]])disk(x,y,3,'p')
})
icon('Watermelon',()=>{
 disk(7,7,7.5,'g');disk(7,7,6,'r','w');rect(0,0,15,5,'.');rect(0,5,14,5);for(let x of [3,6,10])dot(x,8);dot(8,10)
})
icon('Pear',()=>{
 disk(7.5,10,5.7,'g');round(5,3,10,10,'g');rect(6,7,9,11,'g');stem();shine(4,8)
})
icon('Cherries',()=>{
 line(3,10,8,1);line(8,1,12,12);disk(3,10,3.7,'r');disk(12,12,3.6,'r');dot(2,9,'w');dot(11,11,'w')
})
icon('Pineapple',()=>{
 round(3,5,12,15,'y');art(3,0,'k...k....k/kgkkgkkkgk/.kggggggk/..kgtgtk/...kggk');for(let y of [7,9,11,13])for(let x of [5,8])dot(x+y%3-1,y,'h')
})
icon('Peach',()=>{
 disk(5,9,5,'o');disk(10,9,5,'o');stem();line(7,6,8,11,'r')
})
icon('Kiwi',()=>{
 disk(7.5,7.5,7.6,'h');disk(7.5,7.5,6,'g','g');disk(7.5,7.5,2,'w','w');radial(()=>{dot(5,5);dot(8,4)})
})

start('Vegetables')
icon('Avocado',()=>{
 round(5,0,11,10,'g');disk(7.5,10,5.8,'g');rect(6,4,10,9,'g');disk(7.5,10,3.2,'h')
})
icon('Tomato',()=>{
 round(1,4,14,14,'r');art(4,1,'...kk/..ktk/k ktgtkk/.kgggk/kggkggk/..k.k'.replace(' ',''));shine(3,7)
})
icon('Carrot',()=>{
 for(let i=0;i<9;i++)rect(2+i,13-i,2+i+Math.floor(i/3),13-i+Math.floor(i/3),'o')
 outline();art(10,0,'.t/.t..t/.ttt/ttttt/..t')
})
icon('Corn',()=>{
 round(4,0,11,14,'y');for(let y=3;y<12;y+=3)rect(5,y,10,y,'o')
 for(let i=0;i<6;i++)rect(1+i,6+i,2+i,9+i,'t')
 line(13,5,8,14)
})
icon('Eggplant',()=>{
 disk(5,10,5,'p');for(let i=0;i<6;i++)rect(4+i,8-i,8+i,11-i,'p')
 outline();art(8,0,'...kk/..kgk/kggggk/.kgkgk/..k')
})
icon('Hot pepper',()=>{
 art(0,0,'...........kk/..........kgk/.........kgk/........krrrk/.......krrwrrk/.......krrwrrk/......krrrrrk/......krrrrrk/.....krrrrrk/....krrrrrk/...krrrrrk/..krrrrkk/kkrrrkk/kkkkk')
})
icon('Potato',()=>{
 art(0,1,'........kkkk/.....kkkaaaakk/...kkaaaawaaak/..kaaawaaaaaaak/.kaawaaaaaakaak/.kwaaakaaaaaaak/kaaaaaaaaaaaaahk/kaaakaaaaaaaahk/kaaaaaaaaakaahk/kaaaaaakaaaahk/.kahaaaaaahhk/..kkhhhhhhkk/....kkkkkk')
})
icon('Broccoli',()=>{
 box(6,7,9,15,'g');for(let x of [4,11,8])disk(x,x===8?4:7,4.4,'t')
})
icon('Garlic',()=>{
 art(0,0,[
  '.........kk.....',
  '........kwk.....',
  '.......kwlk.....',
  '......kwlk......',
  '....kkwwlkk.....',
  '..kkfwwwwffkk...',
  '.kfwwkkwkkwffk..',
  '.kwwkwwwlfkwflk.',
  'kwfkwwwwflkwflk.',
  'kwfkwwwfflkwwflk',
  'kffkwwwffflkwflk',
  'kfllkwfffflkfllk',
  '.kllkwfffllkllk.',
  '..kkklllllkkkk..',
  '.....kkkkk......',
  '.....h.h.h......'
 ].join('/'))
})
icon('Onion',()=>{
 art(0,0,[
  '.....k..k.k.....',
  '......khkk......',
  '......kak.......',
  '.....khaak......',
  '....khaahak.....',
  '...kahaaahak....',
  '..kahafaahhak...',
  '.kaahafaaahahk..',
  '.kahaafaaahahk..',
  '.kahaafaaahahk..',
  '.kahaaaaaahahk..',
  '.khahaaaahahhk..',
  '..khahaaahhhk...',
  '...kkhhhhkkk....',
  '.....kkkk.......',
  '.....h.h.h......'
 ].join('/'))
})

start('Kitchen')
icon('Fork and knife',()=>{
 for(let x of [2,4,6])rect(x,1,x,6);rect(2,6,6,7);rect(4,7,4,14);round(10,1,13,9,'l');rect(12,9,13,14)
})
icon('Spoon',()=>{
 disk(10.5,4.5,4.5,'l');line(1,14,9,6);line(2,14,10,6)
})
icon('Kitchen knife',()=>{
 art(1,0,'...........kk/..........klk/.........kllk/........klllk/.......klllk/......klllk/.....klllk/....klllk/....kkk/...kk/..kk/.kk/kk')
})
icon('Frying pan',()=>{
 disk(6,9,6.4,'m');disk(6,9,4,'l');line(10,5,14,1);line(11,6,15,2)
})
icon('Cooking pot',()=>{
 box(2,6,13,14,'l');rect(0,7,15,8);box(1,4,14,6,'m');box(6,2,9,4)
})
icon('Tea kettle',()=>{
 round(5,1,13,10,'.');round(4,6,14,14,'r');art(0,5,'kkk/krkk/.krrk/..krk/..kkk');rect(6,4,12,5)
})
icon('Salt',()=>{
 box(4,4,11,14);round(4,1,11,5,'l');dot(6,3);dot(9,3);art(6,7,'kkk/k/kkk/..k/kkk')
})
icon('Pepper',()=>{
 box(4,4,11,14,'k');round(4,1,11,5,'l');dot(6,3);dot(9,3);art(6,7,'www/w.w/www/w/w')
})
icon('Chopsticks',()=>{
 line(2,14,9,1);line(5,15,14,2);line(7,4,9,1,'r');line(12,4,14,2,'r')
})
icon('Bowl with spoon',()=>{
 line(9,8,14,1);art(0,6,'kkkkkkkkkkkkkkkk/kssssssssssssssk/.kbbbbbbbbbbbk/.kbbbbbbbbbbbk/..kbbbbbbbbbk/...kbbbbbbbk/....kkkkkkk')
})
icon('Plate',()=>{
 art(0,0,[
'................',
'................',
'k.k...........kk',
'k.k...........kk',
'k.k...kkkk...klk',
'kkk..kwwwwk..klk',
'.k..kwbbbbwk.klk',
'.k..kwbwwbwk.klk',
'.k..kwbwwbwk.kkk',
'.k..kwbbbbwk..k.',
'.k...kwwwwk...k.',
'.k....kkkk....k.',
'.k............k.',
'.k............k.',
'................',
'................'].join('/'))
})

start('Food & drink')
icon('Sandwich',()=>{
 round(0,4,15,12,'a');rect(1,7,14,8,'t');rect(1,9,14,9,'r')
})
icon('Bread',()=>{
 round(1,1,14,7,'a');box(3,7,12,14,'a');rect(4,4,11,12,'f')
})
icon('Croissant',()=>{
 for(let [x,y] of [[2,10],[13,10],[4,8],[11,8],[7,6]])disk(x,y,Math.min(3.8,13-y),'o')
})
icon('Ramen',()=>{
 for(let x of [4,6,8])rect(x,3,x,9,'o');line(3,4,14,1);line(3,5,14,3)
 art(0,8,'kkkkkkkkkkkkkkkk/krwwwwwwwwwwwwrk/.krrrrrrrrrrrrk/..krrrrrrrrrrk/...krrrrrrrrk/....kkkkkkkk')
})
icon('Chocolate',()=>{
 box(3,0,12,15,'h');rect(7,1,8,8);rect(4,4,11,4);box(2,8,13,15,'r');rect(3,9,12,10,'w')
})
icon('Pancakes',()=>{
 for(let y of [10,7,4])round(1,y,14,y+3,'a');box(5,2,10,5,'y')
})
icon('Pretzel',()=>{
 for(let x of [4,11])disk(x,7,4.4,'a')
 stroke('k',2,11,6,13,10,13,13,11);line(3,5,11,12);line(12,5,4,12)
})
icon('Milk',()=>{
 box(4,1,11,14,'s');rect(5,5,10,13,'w');rect(5,5,10,5)
})
icon('Bubble tea',()=>{
 box(3,4,12,15,'a');box(2,3,13,5);line(8,3,11,0);for(let x of [5,8,10])dot(x,12);dot(7,10)
})
icon('Tea',()=>{
 round(2,5,13,12,'l');round(2,4,13,8,'g');rect(5,13,10,13);for(let x of [6,9])rect(x,0,x,2)
})

start('Marine life')
icon('Fish',()=>{
 disk(6,8,5.8,'b');dot(4,7);for(let i=0;i<4;i++)rect(11+i,7-i,11+i,9+i)
})
icon('Tropical fish',()=>{
 disk(7,8,6.5,'y');rect(6,3,7,13);dot(3,7);art(12,5,'...k/..kk/.kkk/kkkk/.kkk/..kk/...k')
})
icon('Dolphin',()=>{
 art(0,2,'.......kk/....kkkbk/..kkbbbbbkk/.kbbbbbbbbb k/.kbkbbbbbbbbk/kbbbbwwwwkkbbk/kkkkkwkk..kkbk/....kwk.....kk/..........kkbbk/..........kkkkk'.replace(' ',''))
})
icon('Pufferfish',()=>{
 disk(7,8,6.4,'a');radial(()=>art(5,0,'..k/..k'));dot(4,6);rect(0,9,2,9);dot(10,5);dot(8,9)
})
icon('Jellyfish',()=>{
 art(0,0,'......kkkk/....kkppppkk/...kpwwwppppk/..kpwppppppppk/..kppppppppppk/.kpppkppppkpppk/.kppppppppppppk/.kpppppkkpppppk/..kppkkppkkppk/...kk..kk..kk/..kpkkpkkpkkpk/.kpk.kpk.kpkkpk/.kpk..kpkkpk.kpk/..kpk.kpk.kpk.k/...k..kk...kk')
})
icon('Squid',()=>{
 art(3,0,'....kk/...krrk/..krrrrk/.krrrrrrk/krrrrrrrrk/kkrrrrrrkk/.krwrrwrk/.krrrrrrk/..kkkkkk/.k.k..k.k/k..k..k..k/k.k....k.k/..k....k')
})
icon('Lobster',()=>{
 round(6,3,9,13,'r');reflected(()=>{round(0,1,4,6,'r');line(3,6,6,8);line(3,11,5,9);line(4,15,7,13)})
})
icon('Shell',()=>{
 reflected(()=>art(0,1,'......kk/...kkkww/..kaakaw/.kawaahw/kkawakaw/kawhakah/kaawh ahh/.kaahwhw/..kawahw/...kahaw/....kaha/.....kaa/....kaak/....kkkk'.replace(' ','')))
})
icon('Seal',()=>{
 round(2,1,13,13,'l');rect(4,5,5,6);rect(10,5,11,6);round(4,8,11,12);rect(7,8,8,10);for(let y of [9,11]){rect(0,y,5,y);rect(10,y,15,y)}
})
icon('Coral',()=>{
 art(0,0,'.......k/..k...krk..k/.krk..krk.krk/.krk..krk.krk.k/kkrk.kkrkkrk.krk/krrokrrrrkk..krk/.kkrrkkrrk.kkrrk/...kk.krk.krrkk/.k...krrk.krk/krk..krrokrk..k/krkkkkrkkrrkkrrk/.krrrrok.kkrrkk/..kkkkrrk..kk/.....krrrk/....krrrrrk/...kkkkkkkkk')
})

start('Birds')
icon('Bird',()=>{
 disk(6,9,5,'b');disk(10,5,4,'b');dot(11,4);rect(13,6,15,6);line(0,12,6,10)
})
icon('Eagle',()=>{
 art(0,0,'.....kkkkkk/...kkwwwwwwkk/..kwwwwwwwwwk/.kwwwwwwwwwwwk/.kwwwkkwwwwwkk/.kwwwwwkkkkkykk/kwwwwwwykyykoyyk/kwwwwwwwkkkyyyyk/kwwwwwwwwkykkkyk/kwwwwwwwwwk...kk/kwwkwwwwwwk/kwkhkwkwkwwk/kkhhkkhhkkwk/khhhhhhhhhkk/khhhhhhhhhhk/kkkkkkkkkkkk')
})
icon('Parrot',()=>{
 round(4,0,12,10,'r');dot(10,3);box(11,4,14,7,'a');round(2,5,8,12,'g');line(2,10,0,15);line(4,10,1,15,'d')
})
icon('Swan',()=>{
 art(0,0,'...kkkk/..kwwwwk/..kwkwwwk/.kkkkkwwk/kok...kwk/kk...kwwk/.....kwk......k/....kwwk....kkwk/....kwk..kkkwwwk/...kwwkkkwwwwsk/...kwwwwwsswwsk/...kwwkwwwwwsk/...kswwkkkkksk/....ksssssssk/.....kkkkkkk/..bb...bb...bb')
})
icon('Flamingo',()=>{
 art(0,0,'........kkkk/.......kiiiik/.......kikiik/.......kwwkkik/.......kkk.kik/.......kk..kik/..........kik/..kkkkkk.kik/.kiriiiikkiik/kiiiirrriik/kkkiiiiiik/...kkkkkk/.....k..kk/.....k....k/.....k..kk/....kk')
})
icon('Peacock',()=>{
 disk(7.5,7,7.5,'t');for(let [x,y] of [[3,6],[6,3],[10,3],[12,6]])disk(x,y,2,'y')
 round(5,6,10,15,'b');dot(8,8)
})
icon('Chick',()=>{
 disk(7.5,7,6.7,'y');dot(5,6);dot(10,6);box(6,7,9,9,'o');rect(3,14,6,14);rect(9,14,12,14)
})
icon('Rooster',()=>{
 disk(7,9,5,'a');round(9,3,13,10,'r');rect(11,1,12,3);dot(11,5);dot(14,6);stroke('k',1,9,1,4,4,4,6,7)
})
icon('Dove',()=>{
 art(0,1,'k..k/kk.kw k/kwkkwwk/kwwwwwk/.kwwwwk.kkk/.kwwwwwkwwwk/kkwwwwwwwkwkk/kwwwwwwwwwwk/.kkwwwwwwkk/..kwwwwkk/.kwwwkk/kkkkk'.replaceAll(' ',''));line(13,9,15,6,'t')
})
icon('Crow',()=>{
 disk(8,5,4,'n');round(3,6,11,13,'n');dot(9,4,'w');rect(11,5,15,6);line(4,10,0,14);rect(6,14,10,14)
})

start('Garden')
icon('Seedling',()=>{
 art(1,2,'.........kkkk/........kggk/.kkkk..kgtk/..kggkkgkk/...kkgkk/.....kk/.....kk/.....kk/.....kk/.....kk/..kkkkkkkk')
})
icon('Cactus',()=>{
 round(6,0,9,14,'g');art(1,3,'kk/ kgk/ kgk.........kk/ kgkkk......kgk/ .kkkk......kgk/........kkkkk/........kkkk'.replaceAll(' ',''));rect(4,14,11,15)
})
icon('Tulip',()=>{
 art(3,1,'k...k...k/krkkrkkrk/krrrrrrrk/krrrrrrrk/.krrrrrk/..kkkkk');rect(7,7,8,14);line(3,8,7,13,'t');line(12,8,8,12)
})
icon('Rose',()=>{
 disk(7,5,5,'r');stroke('k',3,4,7,7,9,4,6,4);rect(7,10,8,15);art(9,9,'..kk/kggk/kkk')
})
icon('Blossom',()=>{
 radial(()=>disk(7,4,3.9,'p'));disk(7.5,7.5,2.5,'y')
})
icon('Pine tree',()=>{
 for(let y=1;y<13;y++){let w=Math.floor(y/2);rect(7-w,y,8+w,y,'t')}
 rect(7,12,8,14,'h');outline()
})
icon('Palm tree',()=>{
 line(6,14,9,4);line(7,14,10,4,'h');art(0,0,'....kk....kk/..kkggk..kggkk/.kgggggkkgggggk/kggkkkkggkkkkgk/k.kggggkkggggkk/.kgggkk..kkggk/.kkk.......kkk')
})
icon('Maple leaf',()=>{
 reflected(()=>art(0,0,'.......k/......kr/..k..krr/..krkkrr/..krrrrr/kkkrrrrr/krrrrrrr/.krrrrrr/..krrrrr/.krrrrrr/..kkkrrr/.....kkk/.......k/.......k'))
})
icon('Watering can',()=>{
 round(10,3,15,11,'.');box(5,5,12,14,'g');line(0,5,5,11);line(1,5,5,10,'t');rect(0,4,3,5)
})
icon('Sunflower seeds',()=>{
 box(2,1,13,14,'a');rect(3,4,12,4);disk(7,8,3,'y');dot(7,8);rect(7,11,8,13)
})

start('Health')
icon('Pill',()=>{
 for(let i=0;i<7;i++)round(1+i,7-i,8+i,14-i,i<3?'r':'y',i<3?'r':'y')
 outline();line(4,5,10,11)
})
icon('Syringe',()=>{
 art(0,0,[
'.....kkkkk',
'.......k',
'.......k',
'...kkkkkkkkk',
'....kwwwwwk',
'....kkkwwwk',
'....kwwwwwk',
'....kkkbbbk',
'....kbbsbbk',
'....kkkbbbk',
'....kbbbbbk',
'.....kkkkk',
'......klk',
'.......k',
'.......k',
'.......k'].join('/'))
})
icon('Bandage',()=>{
 for(let i=0;i<10;i++)rect(i+1,10-i,i+5,14-i,'a')
 outline();box(6,6,9,9,'f');dot(3,12);dot(12,3)
})
icon('Stethoscope',()=>{
 stroke('k',2,1,2,7,5,10,8,7,8,1);stroke('k',5,10,5,13,9,15,13,13,13,8);disk(13,6,2.6,'l')
})
icon('Heart pulse',()=>{
 art(0,2,'..kkkk....kkkk/.krrrrk..krrrrk/krrrrrrkkrrrrrrk/krrrrrrrrrrrrrrk/krrrrrkrrrrrrrrk/krrrrkrkrrkrrrrk/.kkkkrrrkk rkkkk/.krrrrrrrrrrrrk/..krrrrrrrrrrk/...krrrrrrrrk/....krrrrrrk/.....krrrrk/......krrk/.......kk'.replace(' ',''))
})
icon('Blood drop',()=>{
 disk(7.5,9,5.7,'r');for(let i=0;i<7;i++)rect(7-(i>>1),i,8+(i>>1),i,'r')
 outline();shine(4,7)
})
icon('Tooth',()=>{
 reflected(()=>art(1,0,'.kkk/kw wwkkk/kwwwwww/kwwwwww/kwwwwww/.kwwwww/.kwwwww/.kwwwwk/.kwwwk/.kwwk/.kwwk/.kwk/.kwk/..k'.replace(' ','')))
})
icon('Medical kit',()=>{
 box(5,1,10,5,'.');round(0,4,15,14,'r');rect(7,6,8,12,'w');rect(4,8,11,10,'w')
})
icon('Crutch',()=>{
 round(3,0,12,3,'l');line(4,4,7,10);line(11,4,8,10);rect(7,9,8,15);rect(5,6,10,6)
})
icon('Face mask',()=>{
 face();eyes();box(3,8,12,13,'s');rect(5,10,10,10,'m');line(1,6,3,9);line(12,9,14,6)
})

start('Transportation')
icon('Bus',()=>{
 round(0,3,15,12,'y');for(let x of [1,5,9,13])rect(x,5,x+1,7)
 for(let x of [3,12])disk(x,12,2.4,'l')
})
icon('Truck',()=>{
 vehicle('r');box(0,2,9,9,'l');box(10,5,14,9,'s');rect(2,5,7,6,'d')
})
icon('Tractor',()=>{
 box(3,1,9,9,'s');box(4,6,14,11,'g');rect(12,3,13,6);disk(4,10,4.6,'y');disk(12,12,2.7,'y')
})
icon('Scooter',()=>{
 for(let x of [3,12])disk(x,12,2.4)
 stroke('k',3,11,9,11,12,7,11,1);rect(8,1,14,2)
})
icon('Skateboard',()=>{
 round(0,6,15,9,'r');for(let x of [4,11])disk(x,11,2,'l')
})
icon('Canoe',()=>{
 art(0,7,'kk............kk/krkkkkkkkkkkkkrk/.krrrrrrrrrrrrk/..kkkkkkkkkkkk');line(5,12,13,2);box(3,10,6,14,'a')
})
icon('Hot air balloon',()=>{
 art(1,0,'....kkkkkk/..kkrrrrrrkk/.krrwwrrrrrrk/.krwrrrrrrrrk/kyyyyyyyyyyyyk/kyyyyyyyyyyyyk/.krrrrrrrrrrk/.krrrrrrrrrrk/..krrrrrrrrk/...krrrrrrk/....kkkkkk/.....k..k/.....k..k/....kkkkkk/....kaaaak/....kkkkkk')
})
icon('Cable car',()=>{
 line(0,4,15,0);rect(7,2,8,6);round(2,6,13,14,'r');box(3,7,12,11,'s');rect(7,8,8,10)
})
icon('Police car',()=>{
 vehicle('n');round(3,3,12,8,'s');rect(6,1,7,3,'r');rect(8,1,9,3,'d');rect(5,9,10,11,'w')
})
icon('Bullet train',()=>{
 art(0,4,'.....kkkkkkkkkkk/....kwwwwwwwwwwk/...kkkkkwkkwkkwk/..kssskwwkkwkkwk/.kssskwwwwwwwwwk/kkkkkddddddddddk/kffffffffffffffk/kkkkkkkkkkkkkkkk')
})

start('Entertainment & games')
icon('Chess king',()=>{
 rect(7,0,8,5);rect(5,2,10,2);round(3,5,12,9,'a');box(5,9,10,13);box(2,13,13,15,'a')
})
icon('Chess rook',()=>{
 box(3,3,12,7,'l');for(let x of [3,7,11])rect(x,1,x+1,3)
 box(5,7,10,12,'l');box(2,12,13,15,'l')
})
icon('Chess queen',()=>{
 for(let x of [3,7,12])disk(x,3,1.8,'y')
 art(2,5,'kkkkkkkkkkkk/.kwwwwwwwwk/..kwwwwwwk/...kwwwwk/...kwwwwk/..kwwwwwwk/.kkkkkkkkkk/kwwwwwwwwwwk/kkkkkkkkkkkk')
})
icon('Chess bishop',()=>{
 disk(7.5,5,4.4,'l');line(8,6,11,2);box(5,9,10,13);box(3,13,12,15)
})
icon('Suit spades',()=>{
 art(1,1,'......kk/.....knnk/....knnnnk/...knnnnnnk/..knnnnnnnnk/.knnnnnnnnnnk/knnnnnnnnnnnnk/knnnnnnnnnnnnk/.knnnk nnk nnnk/..kkk.nn.kkk/......kk/.....kkkk/....kkkkkk'.replaceAll(' ',''))
})
icon('Suit clubs',()=>{
 for(let [x,y] of [[8,4],[4,9],[12,9]])disk(x,y,4,'k');rect(7,6,8,14);rect(5,14,10,14)
})
icon('Suit hearts',()=>{
 art(1,1,'..kkkk..kkkk/.krrrrkkrrrrk/krrrrrrrrrrrrk/krrrrrrrrrrrrk/krrrrrrrrrrrrk/.krrrrrrrrrrk/.krrrrrrrrrrk/..krrrrrrrrk/...krrrrrrk/....krrrrk/.....krrk/......kk')
})
icon('Suit diamonds',()=>{
 for(let i=0;i<7;i++){rect(7-i,1+i,8+i,1+i,'r');rect(7-i,14-i,8+i,14-i,'r')}
 outline()
})
icon('Domino',()=>{
 box(3,0,12,15,'f');rect(4,7,11,7);dot(7,3);for(let x of [5,10])for(let y of [9,13])dot(x,y)
})
icon('Bowling',()=>{
 round(9,1,12,10);round(8,7,13,14);rect(10,5,11,6,'r');disk(5,10,5,'p');art(3,7,'k.k/.k')
})
icon('Ping pong',()=>{
 disk(9,6,6,'r');line(1,14,6,9);line(2,14,6,10);disk(13,13,2.5)
})

start('Retro internet')
icon('Maintenance',()=>{
 box(0,2,15,13,'y');for(let x of [1,5,9,13]){dot(x,3);dot(x,12)}
 art(3,4,'.......k/k.....kkk/.kk..kk/..kkkk/...kk/..kkkk/.kk..kk/kk....kk')
})
icon('Site award',()=>{
 box(5,6,10,15,'d');disk(7.5,6,6,'y');art(5,3,'..k/..k/kkkkk/.kkk/.k.k')
})
icon('Hyperlink',()=>{
 for(const x of [0,5,10])art(x,0,'d...d/d...d/d.d.d/d.d.d/.d.d')
 rect(0,6,15,6,'d')
 art(6,5,'...k/..kyk/..kyk/..kykkk/kkkykyykk/kyyyyykyyk/.kyyyyyyok/.kyyyyyyok/..kyyyyok/...kyyyok/...kkkkkk')
})
icon('Visitor pass',()=>{
 box(1,4,14,14);box(6,0,9,5,'b');disk(5,8,2,'a');rect(3,11,7,12,'d');rect(9,8,12,8);rect(9,10,11,10)
})
icon('Web directory',()=>{
 box(5,0,10,4,'y');rect(7,5,8,8);rect(2,7,13,7)
 for(let x of [0,6,11]){rect(x+2,7,x+2,10);box(x,10,x+4,14,'s')}
})
icon('Search engine',()=>{
 box(0,1,15,12,'l');box(1,3,14,7);rect(3,5,6,5);disk(10,9,4,'s');line(12,11,15,14);line(11,11,15,15)
})
icon('Popup blocker',()=>{
 box(0,2,15,13);rect(1,3,14,5,'b');art(2,7,'.k..kk/k.k.k.k/kkk.k.k/k.k.kk')
 for(let i=0;i<15;i++)rect(i,14-i,i+1,15-i,'r')
})
icon('Buddy list',()=>{
 box(1,0,14,15);rect(2,1,13,3,'d')
 for(let y of [5,9,12]){rect(3,y,5,y+1,y===9?'m':'t');rect(8,y,12,y)}
})
icon('Pixel heart',()=>{
 art(0,1,'..kkk...kkk/.krrrk.krrrk/krwwrrkrrrrrk/kwrrrrrrrrrrk/krrrrrrrrrrrk/.krrrrrrrrrk/..krrrrrrrk/...krrrrrk/....krrrk/.....krk/......k')
 art(9,7,'k/kk/kwk/kwwk/kwwwk/kwkkkk/kk.kwk/....kk')
})
icon('Download disk',()=>{
 box(1,2,14,14,'d');box(3,2,10,6,'l');box(3,9,11,14)
 art(8,4,'..kkk/..kgk/..kgk/..kgk/kkkgkkk/.kgggk/..kgk/...k')
})

start('Office supplies')
icon('Stapler',()=>{
 box(1,10,14,13,'l');box(1,5,4,11,'m');for(let x=1;x<14;x++)rect(x,6-(x>>2),x,8-(x>>2),'r')
 outline()
})
icon('Index cards',()=>{
 box(4,2,12,6,'y');box(2,5,14,9,'s');box(0,8,15,14,'f');rect(3,10,12,10);rect(3,12,9,12)
})
icon('Pushpin board',()=>{
 box(0,1,15,14,'a');box(2,3,7,9,'y');box(8,6,13,12);dot(4,4,'r');dot(11,7,'b')
})
icon('Pen',()=>{
 handleStick('d');rect(0,14,1,15);line(6,3,9,0);line(9,0,11,2)
})
icon('Highlighter',()=>{
 for(let i=0;i<8;i++)rect(3+i,9-i,7+i,13-i,'y')
 outline();line(2,8,8,14);rect(0,13,3,15)
})
icon('Binder clip',()=>{
 round(5,0,10,10,'.');box(2,7,13,14,'n');rect(3,12,12,12,'w')
})
icon('Desk calendar',()=>{
 box(1,2,14,14);rect(2,3,13,5,'r');for(let x of [4,11])rect(x,0,x,3)
 for(let x of [4,7,10])for(let y of [7,10])rect(x,y,x+1,y+1)
})
icon('Glue',()=>{
 box(6,0,9,6,'o');round(3,5,12,15);box(4,8,11,12,'b')
})

start('Home appliances')
icon('Lava lamp',()=>{
 art(3,0,'...kkkk/...kllk/..kkkkkk/..kprrpk/..kppppk/.kppppppk/.kprrrppk/.kprrrppk/kppprppppk/kpppppprrk/.krrppppk/..kkkkkk/..kllllk/.kllllllk/.kkkkkkkk')
})
icon('Washing machine',()=>{
 box(2,0,13,15);rect(3,4,12,4);rect(4,2,7,2);dot(11,2);disk(7.5,9.5,4.5,'s');rect(6,10,9,11,'b')
})
icon('Fridge',()=>{
 round(3,0,12,15,'s');rect(3,5,12,5);rect(5,2,5,3);rect(5,7,5,10);dot(10,9,'r')
})
icon('Microwave',()=>{
 box(0,3,15,13,'l');box(1,4,10,12,'n');shine(3,5);for(let y of [5,8,11])dot(13,y)
})
icon('Coffee maker',()=>{
 box(3,1,13,5,'m');box(3,5,5,13,'l');box(6,8,12,13,'a');box(2,13,14,15);rect(9,5,10,7)
})
icon('Blender',()=>{
 box(11,3,14,8,'.');box(3,1,11,10,'s');rect(4,6,10,9,'g');box(2,0,12,2,'l');box(4,10,10,15,'r');dot(7,12)
})
icon('Floor lamp',()=>{
 rect(7,7,8,14);box(4,13,11,15,'l');for(let i=0;i<7;i++)rect(5-(i>>1),1+i,10+(i>>1),1+i,'y')
 outline()
})
icon('Vacuum',()=>{
 round(7,7,15,13,'r');disk(12,13,2,'m');stroke('k',8,8,10,3,7,1,4,2,2,12);box(0,12,6,14,'m')
})
icon('Alarm radio',()=>{
 round(0,4,15,12,'n');art(2,6,'g.g...g.g/g.g.g.g.g/g.g...g.g/g.g.g.g.g/g.g...g.g');rect(4,2,11,3)
})

start('Workshop')
icon('Saw',()=>{
 art(0,2,'..........kkkkk/.........khaaak/........khaakahk/.......klkhhhkk/......kllkkk/.....kllllk/....kllkkk/...kllllk/..kllkkk/.kllllk/kllkkk/kkk')
})
icon('Axe',()=>{
 handleStick('h');art(3,0,'..kkkk/.kllllkk/klllllllk/kllllllk/klllllk/kkkkkk')
})
icon('Pickaxe',()=>{
 handleStick('h');stroke('k',3,1,8,1,14,7,14,12);line(4,1,14,10,'m')
})
icon('Nut and bolt',()=>{
 box(4,0,11,3,'m');box(6,3,9,15,'l');for(let y of [5,7,9,11,13])line(6,y,9,y-1);box(3,9,12,12,'m')
})
icon('Pliers',()=>{
 art(0,0,[
  '.....kk..kk.....',
  '....klk..klk....',
  '....klk..klk....',
  '...klmk..kmlk...',
  '...klmkkkkmlk...',
  '....kllllllk....',
  '.....klkklk.....',
  '.....kmllmk.....',
  '....krkkkkrk....',
  '...krrk..krrk...',
  '...krk....krk...',
  '..krrk....krrk..',
  '..krk......krk..',
  '..krk......krk..',
  '..krk......krk..',
  '...k........k...'
 ].join('/'))
})
icon('Drill',()=>{
 box(4,3,14,9,'y');box(1,4,5,8,'m');dot(0,6);box(9,9,12,13,'m');box(7,13,14,15,'y')
})
icon('Brick',()=>{
 for(let y of [2,6,10]){box(0,y,15,y+4,'r');for(let x of y===6?[4,11]:[7])rect(x,y,x,y+4)}
})
icon('Tool belt',()=>{
 box(0,4,15,7,'h');box(3,6,12,14,'a');rect(7,9,8,14);rect(4,2,5,8);rect(9,1,10,8);rect(7,1,12,2)
})
icon('Level',()=>{
 box(0,5,15,10,'y');box(5,5,10,10,'g');rect(7,7,8,8,'w');dot(2,7);dot(13,7)
})
icon('Safety vest',()=>{
 art(1,1,'kkkk......kkkk/kook......kook/kyok......koyk/kyokk....kkoyk/kyookk..kk ooyk/kyooo okkooooyk/kyooookkooooyk/kyooookkooooyk/kyyyyykkyyyyyk/koooookkoooook/kyyyyykkyyyyyk/koooookkoooook/kkkkkkkkkkkkkk'.replaceAll(' ',''))
})

start('Crafts')
icon('Yarn',()=>{
 disk(7,7,6.5,'p');line(3,3,11,11);line(2,6,9,13);line(8,7,12,3);stroke('k',8,13,10,15,15,15)
})
icon('Thread',()=>{
 box(4,2,11,13,'r');for(let y of [1,12])box(2,y,13,y+2,'a')
 for(let y of [6,9])line(5,y,10,y-1)
})
icon('Sewing needle',()=>{
 line(1,14,10,5);round(9,1,14,6,'.');stroke('r',3,2,5,5,10,4,15,8)
})
icon('Safety pin',()=>{
 art(0,0,[
  '...kkkkk........',
  '..kwwwllk.......',
  '..kllmmmk.......',
  '..kk.kkk......k.',
  '..km.........km.',
  '..km........km..',
  '..km.......km...',
  '..km......km....',
  '..km.....km.....',
  '..km....km......',
  '..km...km.......',
  '..km.kkm........',
  '...kk..k........',
  '...k...k........',
  '...k...k........',
  '....kkk.........'
 ].join('/'))
})
icon('Knot',()=>{
 art(0,0,[
  '................',
  '.....kkkkkk.....',
  '....kaaaaaak....',
  '...kahhkkhaak...',
  '...kahk..khak...',
  '...kahk..kaak...',
  'kk.khaakkahk..kk',
  'aakkkaakkaakkkaa',
  'haaaakaahkaaaahh',
  'kkhhakkahhkkhkkk',
  '..kkahkkaahkk...',
  '...kahhkkahk....',
  '....kaaaaahk....',
  '.....khhhhk.....',
  '......kkkk......'
 ].join('/'))
})
icon('Buttons',()=>{
 disk(7.5,7.5,7.3,'b');disk(7.5,7.5,5.4,'s');for(let x of [5,9])for(let y of [5,9])rect(x,y,x+1,y+1)
})
icon('Measuring tape',()=>{
 disk(6,8,5.7,'y');disk(6,8,2.5,'.');box(6,10,15,13,'a');for(let x of [8,10,12])dot(x,11)
})
icon('Origami',()=>{
 art(0,0,[
  '................',
  '................',
  '.......kk.......',
  '......kwsk......',
  '.....kwwssk.....',
  '....kwwwsssk....',
  '...kwwwwssssk...',
  '..kkkwwwssskkk..',
  'kkssskkwskkssskk',
  'kbksssskksssskbk',
  '.kbbkksssskkbbk.',
  '..kbbbkkkkbbbk..',
  '...kbbbbbbbbk...',
  '....kkkkkkkk....'
 ].join('/'))
})
icon('Paint tube',()=>{
 art(0,0,[
  '.....kkkkkk.....',
  '.....kmlmmk.....',
  '.....kmlmmk.....',
  '.....kkkkkk.....',
  '.....kwwwlk.....',
  '....kwwwwwlk....',
  '....kwwwwwlk....',
  '...kkkkkkkkkk...',
  '...kpwppppppk...',
  '...kpwppppppk...',
  '...kppppppppk...',
  '...kkkkkkkkkk...',
  '...kwwwwwwwlk...',
  '..kkkkkkkkkkkk..',
  '..klmlmlmlmlmk..',
  '..kkkkkkkkkkkk..'
 ].join('/'))
})
icon('Embroidery',()=>{
 disk(7.5,8,7.3,'a');disk(7.5,8,5.7,'w');box(6,0,9,2);line(5,6,10,10,'r');line(10,6,5,10,'r')
})

start('Weather & sky')
icon('Tornado',()=>{
 for(let i=0;i<7;i++){let x=i+(i%2);rect(x,1+2*i,14-i,1+2*i,i%2?'m':'k')}
})
icon('Hurricane',()=>{
 disk(7.5,7.5,5,'b');disk(7.5,7.5,2.3,'.');for(let i=0;i<2;i++){stroke('k',4,8,5,4,9,2,13,1,15,1);rotatePixels();rotatePixels()}
})
icon('Hail',()=>{
 puff();for(let x of [2,7,12])box(x-1,12,x+1,14,'s')
})
icon('Freezing rain',()=>{
 puff();line(3,11,1,15,'d');line(6,11,4,15,'d');littleStar(11,13,'k');line(9,11,13,15)
})
icon('Heat wave',()=>{
 disk(7.5,5,4.7,'o');for(let x of [2,7,12])stroke('k',x,15,x+1,13,x,11,x+1,9)
})
icon('Cold snap',()=>{
 round(2,0,6,11,'s');disk(4,12,3.6,'b');rect(4,6,4,11,'d');littleStar(11,6,'k');line(9,4,13,8);line(9,8,13,4)
})
icon('Wind sock',()=>{
 rect(1,1,2,14);rect(0,14,5,15);for(let i=3;i<15;i++)rect(i,3+Math.floor(i/6),i,10-Math.floor(i/5),i%4<2?'r':'k')
})
icon('Eclipse',()=>{
 disk(7.5,7.5,6.4,'y');disk(8,7,5,'n');radial(()=>rect(7,0,8,1))
})
icon('Rain gauge',()=>{
 box(5,5,10,14);rect(6,9,9,13,'b');rect(3,4,12,5);for(let x of [4,8,12])line(x,0,x-1,2)
})
icon('Aurora',()=>{
 round(0,0,15,15,'n');for(let i=1;i<15;i++){let y=5+Math.round(2*Math.sin(i*.5));rect(i,y,i,y+3,'g');dot(i,y+4,'p')}
 dot(3,2,'w');dot(11,1,'w')
})

start('Wayfinding')
icon('Street map',()=>{
 for(let x=1;x<15;x++){let y=x<5?1:x<10?3:2;rect(x,y,x,y+10,'a')}
 outline();rect(5,2,5,13);rect(10,2,10,13);stroke('d',2,9,7,6,12,9,14,6)
})
icon('Waypoint',()=>{
 stroke('k',2,13,12,13,13,10,8,8,8,5);disk(8,4,4,'r');dot(8,4,'w');box(0,11,4,15,'g')
})
icon('Road',()=>{
 for(let y=2;y<15;y++){let x=7-(y>>1);rect(x,y,15-x,y,'m');dot(x,y);dot(15-x,y);if(y%4<2)rect(7,y,8,y,'w')}
})
icon('Tunnel',()=>{
 round(1,2,14,14,'m');round(4,5,11,15,'n');rect(5,12,10,15,'l');rect(7,9,8,12,'w')
})
icon('North',()=>{
 art(1,0,'......kk/......kk/.....krrk/.....krrk/....krrrrk/....krrrrk/...krrrrrrk/...krrkkrrk/..krkk..kkrk/..kk......kk');art(5,11,'k...k/kk..k/k.k.k/k..kk/k...k')
})
icon('Rail crossing',()=>{
 for(let y of [2,6,10,14])rect(1,y,14,y,'h')
 rect(3,0,4,15);rect(11,0,12,15)
})
icon('Traffic cone',()=>{
 art(0,1,'.......kk/......kook/......kook/.....kwwwwk/.....kwwwwk/....kooooook/....kooooook/...kwwwwwwwwk/...kwwwwwwwwk/..kooooooooo ok/..kooooooooo ok/kkkkkkkkkkkkkkkk/kooooooooooooook/kkkkkkkkkkkkkkkk'.replaceAll(' ',''))
})
icon('Signpost',()=>{
 rect(7,0,8,15);art(1,2,'kkkkkkkkkkkk/kyyyyyyyyyyyk/kyyyyyyyyyyyyk/kkkkkkkkkkkk');art(0,8,'..kkkkkkkkkkkk/.kbbbbbbbbbbbk/kbbbbbbbbbbbbk/.kkkkkkkkkkkk')
})
icon('Milestone',()=>{
 round(3,1,12,14);rect(4,2,11,5,'r');art(6,7,'.k/kk/.k/.k/kkk');rect(1,14,14,15)
})
icon('Coordinates',()=>{
 disk(7.5,7.5,5.8,'.');radial(()=>rect(7,0,8,3));disk(7.5,7.5,2.7,'b')
})

start('Gestures & reactions')
icon('Point left',()=>{pointRight();mirror()})
icon('Point up',()=>{pointRight();mirror();rotatePixels()})
icon('Point down',()=>{pointRight();rotatePixels()})
icon('Fist',()=>art(0,0,[
 '................',
 '....kkkkkkkk....',
 '...kyykyykyykk..',
 '..kkyykyykyykok.',
 '..kyyykyykyykok.',
 '..kyyykyykyykok.',
 '.kkkkkkkkkyykok.',
 '.kyyyyyyyokkook.',
 '.kyyyyyykkkkkkk.',
 '..kyykkkkyyyok..',
 '..kyyyyyyyyyok..',
 '...kyyyyyyyok...',
 '....kyyyyyok....',
 '....kbbbbbsk....',
 '....kbbbbbsk....',
 '....kkkkkkkk....',
].join('/')))
icon('Clap',()=>art(0,0,[
 '.......k...k....',
 '...k...k..k.....',
 '....k........kk.',
 '..kk..kk....k...',
 '.kyykkoyk.......',
 '..kyykkoyk..kk..',
 '.kkkyykkoykkook.',
 'kyykkyykkoykook.',
 '.kyyyyyykkoyook.',
 '..kyyyyyykooook.',
 '...kyyyyyykoook.',
 '....kyyyyyykok..',
 '.....kyyyyyok...',
 '......kyyyook...',
 '.......kookk....',
 '........kk......',
].join('/')))
icon('OK hand',()=>art(0,0,[
 '.........kk.....',
 '...kk.kkkyyk....',
 '..kyykyykyyk.kk.',
 '...kykyykyykkyyk',
 '...kykyykyykyyok',
 '.kkkykyykyykyyok',
 'kyyykyyyyyyyyyok',
 'kyykyyyyyyyyyyok',
 'kyk..kyyyyyyyok.',
 'kok..kyyyyyyyok.',
 'kyk..kyyyyyyok..',
 'kyykkyyyyyyyok..',
 'kyyyyyyyyyyok...',
 '.kyyyyyyyyook...',
 '..kkyyyyookk....',
 '....kkkkkk......',
].join('/')))
icon('Raised hands',()=>art(0,0,[
 '.......kk.......',
 '....k..kk..k....',
 '..k..k....k..k..',
 '.k.k.k....k.k.k.',
 'kykykyk..kykykyk',
 'kykykyk..kykykyk',
 'kykykykkkkykykyk',
 'kyyyyykyykyyyyyk',
 'kyyyyyykkyyyyyyk',
 '.kyyyyokkyyyyok.',
 '.kyyyok..kyyyok.',
 '.kyyyok..kyyyok.',
 '.kkkkkk..kkkkkk.',
 '.kbbbsk..kbbbsk.',
 '.kkkkkk..kkkkkk.',
].join('/')))
icon('Handshake',()=>art(0,0,[
 '................',
 '................',
 '......kkkkk.....',
 '....kkyyyyykk...',
 '.kkkyykkkyyyykkk',
 'kbkyykyyykyyykbk',
 'kbkykyyyyykyykbk',
 'kbkykyykyyykykbk',
 'kbkyykkoyyyykksk',
 'kskykyyokyyykksk',
 'kkkkykyyokyokkkk',
 '....kkkyyokk....',
 '......kkok......',
 '........k.......',
].join('/')))
icon('Love you',()=>art(0,0,[
 '....kk..........',
 '...kyyk.....kk..',
 '...kyyk....kyyk.',
 '...kyyk....kyyk.',
 '...kyyk....kyyk.',
 '...kyykkk..kyyk.',
 '...kyykyykkkyyk.',
 'kk.kyykyykyykyk.',
 'kykkyykyykyykyk.',
 'kyyyyyykkokkyok.',
 '.kyyyyyyyyyyook.',
 '..kyyyyyyyyyok..',
 '...kyyyyyyyook..',
 '....kyyyyyyok...',
 '....kkkkkkkkk...',
].join('/')))
icon('Fingers crossed',()=>art(0,0,[
 '....kk..kk......',
 '...kyykkyyk.....',
 '...kyykyyyk.....',
 '....kyyyyk......',
 '....kyyyyk......',
 '....kyykyyk.....',
 '...kyykkyykk....',
 '...kyykkykyykk..',
 '.kkkyykyykyykok.',
 'kyyyyykyykyykok.',
 'kyyyyyykkokkook.',
 '.kyyyykyyyyyok..',
 '.kyyyyyyyyyook..',
 '..kyyyyyyyyok...',
 '...kyyyyyook....',
 '....kkkkkkk.....',
].join('/')))
