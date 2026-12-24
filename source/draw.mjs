// Pixel grid coordinates run from 0 through 15. All endpoints are inclusive.
export const colors={k:'#101010',w:'#ffffff',b:'#46bafb',s:'#bdeaff',d:'#1763a2',y:'#ffe66b',o:'#ff912e',r:'#f45140',g:'#87d26b',t:'#229566',p:'#b19afa',a:'#f6d39b',h:'#bb8157',l:'#d6d9d8',m:'#858a93',n:'#28375d',f:'#fff4da'}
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
function disk(x,y,r,c='w',edge='k'){for(let i=0;i<16;i++)for(let j=0;j<16;j++){let a=Math.hypot(x-i,y-j);if(a<=r)dot(i,j,a<=r-1?c:edge)}}
function art(x,y,rows){rows.split('/').forEach((s,j)=>[...s].forEach((c,i)=>{if(c!=='.')dot(x+i,y+j,c)}))}
function outline(){const copy=grid.slice();copy.forEach((v,i)=>{if(v==='.')return;const x=i%16,y=i>>4;for(const [u,t] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]])if(copy[t*16+u]==='.')dot(u,t)})}
function mirror(){for(let i=0;i<256;i+=16)grid.splice(i,16,...grid.slice(i,i+16).reverse())}
function shine(x,y){rect(x+1,y,x+3,y,'w');rect(x,y+1,x,y+2,'w')}
function arrow(){for(let i=0;i<6;i++)rect(2+i,7-i,7,8+i,'b');rect(6,6,13,9,'b');outline();rect(7,6,12,6,'s');line(3,7,6,4,'s')}
start('Navigation')
icon('Home',()=>{box(3,7,12,14,'a');box(8,9,11,14,'b');box(4,9,6,11);rect(11,2,12,5);for(let i=0;i<7;i++)rect(7-i,1+i,8+i,1+i);for(let i=0;i<5;i++)rect(7-i,2+i,8+i,2+i,'r');line(4,6,7,3,'o')})
icon('Search',()=>{line(9,10,13,14);line(10,9,14,13);line(9,9,14,14);disk(6,6,5.6,'b');disk(6,6,3.7,'s','s');shine(3,3)})
icon('Pointer',()=>art(2,0,'k/kk/kwk/kwwk/kwwwk/kwwwwk/kwwwwwk/kwwwwwwk/kwwwwwwwk/kwwwwwwwwk/kwwwwkkkkkk/kwwkwk/kwkkwwk/kk..kwk/k...kwwk/.....kk'))
icon('Hand',()=>art(1,0,'...kk/..kwwk/..kwwk/..kwwk/..kwwkkk/..kwwkwwkkk/..kwwkwwkwwkk/.kkwwkwwkwwkwk/kwkwwwwwwwwwwk/kwkwwwwwwwwwlk/.kwwwwwwwwwwlk/.kwwwwwwwwwllk/..kwwwwwwwwlk/...kwwwwwwwlk/...kkkkkkkkkk'))
icon('Back',arrow)
icon('Forward',()=>{arrow();mirror()})
icon('Menu',()=>{for(let y of [2,7,12]){rect(1,y,3,y+1,'d');rect(5,y,14,y+1)}})
icon('Info',()=>{disk(7.5,7.5,7.4,'b');rect(7,3,8,4);rect(6,6,8,6);rect(7,7,8,10);rect(6,11,9,11);dot(4,3,'s')})
start('Messages')
function envelope(){box(0,3,15,13,'s');line(1,12,7,7);line(14,12,8,7);for(let i=0;i<7;i++)rect(1+i,4,14-i,4+i,'w');line(1,4,7,9);line(14,4,8,9)}
icon('Mail',envelope)
icon('Chat',()=>{round(0,1,15,11);art(3,11,'kwwwkk/kwwkk/kwkk/kk');for(let x of [3,7,11])rect(x,5,x+1,6)})
icon('Open mail',()=>{round(0,5,15,14,'o');box(2,1,13,11);rect(4,3,11,3,'d');rect(4,5,10,5,'b');for(let i=0;i<7;i++)rect(1+i,7+i,14-i,13,'y');line(1,7,7,11);line(14,7,8,11);line(1,13,6,10);line(14,13,9,10)})
icon('Bell',()=>{disk(7.5,12,2.5,'o');box(6,0,9,4,'y');round(4,3,11,10,'y');rect(3,8,12,11);rect(4,8,11,10,'y');box(2,10,13,12,'o');rect(6,4,8,4,'w');rect(5,5,5,7,'w');for(let x of [1,14]){rect(x,4,x,7);dot(x===1?2:13,3)}})
icon('Pager',()=>{round(0,3,15,13,'n');rect(2,5,13,9,'g');for(let x of [3,6,9])rect(x,7,x+1,7);rect(3,11,6,11,'l');rect(10,11,12,11,'r');line(2,1,3,1);line(6,1,7,1)})
icon('Phone',()=>{round(1,1,6,5,'r');round(9,1,14,5,'r');rect(3,1,12,3);rect(3,2,12,2,'r');rect(5,5,5,8);rect(10,5,10,8);round(3,6,12,12,'r');round(2,9,13,14,'r');rect(4,7,11,10,'r');disk(7.5,10,3,'w');rect(7,9,8,10)})
icon('Broadcast',()=>{box(4,8,7,14,'a');round(0,5,6,10,'l');for(let i=0;i<5;i++){rect(6+i,6-i,6+i,9+i,'w')}rect(10,2,11,13,'r');outline();rect(6,6,6,9);rect(13,7,15,8);line(13,4,14,3);line(13,11,14,12)})
icon('Robot',()=>{rect(7,1,8,5);box(6,0,9,3,'r');box(0,7,15,11,'m');round(2,4,13,14,'a');box(3,6,12,11,'b');rect(5,8,6,9);rect(9,8,10,9);rect(6,12,9,12)})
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
icon('Norm',()=>{box(3,11,13,15,'a');round(1,2,12,13,'h');round(3,0,14,13,'a');rect(4,1,13,12,'f');round(4,2,13,9,'b');dot(7,4);dot(10,4);art(6,6,'k....k/.kkkk');rect(9,11,12,11);rect(5,11,6,11,'o');rect(2,6,2,6);rect(2,8,2,8);rect(2,10,2,10);rect(4,14,5,14,'h')})
icon('Save',()=>{box(1,1,14,14,'d');dot(14,1,'.');dot(13,1);dot(14,2);box(3,1,11,6,'l');rect(8,2,9,4);box(3,8,12,14);rect(5,10,10,10,'m');rect(5,12,9,12,'m')})
icon('Folder',()=>{box(0,2,6,10,'y');box(0,4,14,13,'o');rect(1,3,5,5,'y');box(0,6,15,13,'y');rect(1,7,14,7,'f');rect(1,12,14,12,'o')})
icon('Terminal',()=>{box(0,1,15,14,'n');box(0,1,15,4,'l');rect(2,2,3,3,'r');rect(5,2,6,3,'y');art(2,6,'g/.g/..g/.g/g');rect(7,10,11,11,'g')})
icon('Chip',()=>{for(let x of [3,6,9,12]){rect(x,0,x,15);rect(0,x,15,x)}box(2,2,13,13,'g');box(5,5,10,10,'n');dot(4,4,'w');rect(7,6,9,6,'m')})
icon('Keyboard',()=>{box(0,3,15,13,'l');for(let y of [5,7,9])for(let x=2;x<14;x+=3)rect(x,y,x+1,y);rect(4,11,11,11);rect(1,12,14,12,'m');rect(11,9,13,9,'d')})
icon('Mouse',()=>{art(7,0,'k/k/kkkk/...k/kkkk/k');round(3,4,12,14,'l');rect(4,6,5,12,'w');rect(4,8,11,8);rect(7,4,8,8);rect(7,6,8,7,'b');rect(5,14,10,14);rect(6,15,9,15)})
icon('Printer',()=>{box(3,0,12,7);round(0,5,15,12,'l');rect(2,8,13,10);rect(2,6,4,6,'t');box(3,9,12,15);rect(5,11,10,11);rect(5,13,8,13)})
start('Internet')
icon('Globe',()=>{disk(7.5,7.5,7.6,'b');art(2,2,'..gggg/.gggg/gggg/gg./.ggg/..ggg/...gggg/....ggg/....gg/....g/....g');art(10,3,'g/g.g/gggg/.ggg/..gg/...g');dot(6,5,'t');dot(8,10,'t');dot(6,2,'w');dot(5,2,'w')})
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
icon('Play',()=>{disk(7.5,7.5,7.5,'g');for(let i=0;i<4;i++)rect(6,4+i,6+Math.round(i*1.7),4+i),rect(6,11-i,6+Math.round(i*1.7),11-i);dot(4,3,'w')})
start('Utilities')
icon('Clock',()=>{disk(7.5,7.5,7.5);rect(7,3,8,8);line(8,8,11,10);line(8,7,11,9);rect(7,7,8,8,'r');dot(2,7);dot(13,7);dot(7,13)})
icon('Calendar',()=>{box(1,2,14,14);rect(2,3,13,5,'r');rect(4,0,5,3);rect(10,0,11,3);art(4,7,'kkk.k.k/..k.k.k/kkk.kkk/k.....k/kkk...k')})
icon('Calculator',()=>{box(2,0,13,15,'l');box(3,1,12,5,'g');rect(9,2,10,4);for(let x=4;x<=10;x+=3)for(let y=6;y<=12;y+=3)rect(x,y,x+1,y+1);rect(10,9,11,13,'r')})
icon('Settings',()=>{art(0,0,'......kkkk/......kllk/..kk.kllllk.kk/.kllkllllllkllk/.kllllllllllllk/..klllkkkklllk/.klllk....klllk/kllllk....kllllk/kllllk....kllllk/.klllk....klllk/..klllkkkklllk/.kllllllllllllk/.kllkllllllkllk/..kk.kllllk.kk/......kllk/......kkkk')})
icon('Trash',()=>{box(3,4,12,14,'l');box(6,0,9,3);box(1,2,14,5,'m');rect(5,7,5,12,'m');rect(7,7,7,12);rect(10,7,10,12,'m')})
icon('Battery',()=>{rect(13,6,15,9);box(0,4,13,11);for(let x of [2,5,8])rect(x,6,x+1,9,'g')})
icon('Idea',()=>{box(6,10,9,15,'l');round(5,7,10,12,'y');disk(7.5,5.5,5.4,'y');rect(6,9,9,11,'y');shine(4,2);art(6,6,'k..k/.kk/.kk/.kk');rect(6,13,9,13);for(let x of [0,15])rect(x,4,x,6)})
icon('Wrench',()=>{art(1,1,'........kk/.......klk/......kllk/......kllk..kk/......kllkkklk/.....klllllllk/....klllmlllk/...klllmkkkk/..klllmk/.klllmk/klllmk/klkmk/klmk/.kk')})
start('Extras')
icon('Coffee',()=>{round(9,6,15,11,'l');rect(12,8,13,9,'.');round(1,5,11,13,'w');rect(1,5,11,6);rect(2,6,10,6,'h');rect(2,7,2,11,'s');rect(0,14,13,14);for(let x of [4,8])art(x,0,'.m/m/.m/.m')})
icon('Heart',()=>{art(1,2,'.rrrr....rrrr/rrrrrr..rrrrrr/rrwwrrrrrrrrrr/rrwrrrrrrrrrrr/rrrrrrrrrrrrrr/.rrrrrrrrrrrr/..rrrrrrrrrr/...rrrrrrrr/....rrrrrr/.....rrrr/......rr');outline()})
icon('Star',()=>{art(1,1,'......yy/......yy/.....yyyy/.....yyyy/yyyyyyyyyyyyyy/.yyyyyyyyyyyy/..yyyyyyyyyy/...yyyyyyyy/...yyyyyyyy/...yyyyyyyy/..yyyy..yyyy/..yy......yy/..y........y');outline();line(4,6,7,6,'w')})
icon('Sun',()=>{disk(7.5,7.5,4.8,'y');for(let i of [7,8]){rect(i,0,i,1);rect(i,14,i,15);rect(0,i,1,i);rect(14,i,15,i)}for(let x of [2,13])for(let y of [2,13])line(x,y,x+(x===2?1:-1),y+(y===2?1:-1));shine(5,5)})
icon('Storm',()=>{cloud();grid=grid.slice(48).concat(Array(48).fill('.'));art(4,7,'...kkkk/..kyyk/.kyykk/kyyyyyk/kkkyyk/..kyk/.kyk/kkk');line(2,11,1,13,'d');line(13,11,12,13,'d')})
icon('Moon',()=>{disk(7,7.5,6.9,'y','y');disk(10,5,5.8,'.','.');outline();art(10,1,'..d/..d/ddddd/..d/..d');dot(14,8,'d')})
icon('Plant',()=>{art(1,1,'.........gggg/.ggg....ggggg/.gggg..ggggg/..gggg.gg/...ggggg/......g/......g/......g');outline();box(4,9,11,14,'o');box(3,8,12,10,'a');rect(5,11,5,13,'y')})
icon('Trophy',()=>{round(0,3,15,8,'w');box(3,1,12,8,'y');rect(5,7,10,9);rect(6,7,9,8,'y');box(6,9,9,13,'o');box(3,12,12,15,'h');rect(6,13,9,14,'y');rect(5,3,5,6,'w')})

// Volume 2
function stroke(c,...points){
 for(let i=2;i<points.length;i+=2)line(...points.slice(i-2,i+2),c)
}
function fillRows(y,c,rows){
 rows.forEach(([a,b],i)=>rect(a,y+i,b,y+i,c))
}
start('Sports')
icon('Baseball',()=>{
 disk(7.5,7.5,7.6)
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
icon('Basketball',()=>{
 disk(7.5,7.5,7.6,'o')
 line(1,8,14,7);line(7,1,8,14)
 for(let i=0;i<2;i++){
  stroke('k',3,3,5,6,5,10,4,12)
  mirror()
 }
 line(5,2,6,2,'y')
})
icon('Soccer ball',()=>{
 disk(7.5,7.5,7.6)
 art(5,5,'..kk/.kkkk/kkkkkk/.kkkk/.kkkk')
 stroke('k',3,3,5,4,6,5);line(8,5,10,2);line(10,7,14,7);line(6,9,4,12);line(9,9,11,12)
 art(1,3,'..kk/.kkk/kkk');art(9,1,'kkk/kkk/.kk');art(12,6,'.kk/kkk/.kk')
 rect(3,11,5,12);rect(10,11,12,12);rect(10,13,11,13);rect(4,13,5,13)
})
icon('Baseball glove',()=>{
 art(1,1,'......aa/...aakaakaa/.aakaakaakaak/.aakaakaakaaka/.aakaakaakaaka/..ahhaahhaahha/..aaaaaaahhhah/aaahhhhhhaaaah/aahhhhhhhhaah/.ahhhhhhhhaah/.aahhhhhhaah/..aaaaaaaah/...kkkkkkk/...hhyyyhh')
 outline();disk(6,8,3.1);art(5,7,'r.r/.r/r.r')
})
icon('Baseball bat',()=>{
 art(1,1,'..........aaa/.........aaaaa/........afaaah/.......afaaahh/......afaaahh/.....afaaahh/.....aaaahh/....aaaah/....aaah/...aah/..ddh/yddd/.dd/.yy')
 outline()
})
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
 round(0,3,15,12,'n');box(2,5,13,10,'l')
 for(let x of [4,11])disk(x,7.5,2.2)
 rect(6,5,9,10,'w');rect(6,5,9,6,'r');rect(6,8,8,8);rect(3,11,12,11,'m')
})
icon('Vinyl record',()=>{
 disk(7.5,7.5,7.6,'n');disk(7.5,7.5,5.9,'n')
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
icon('Atom',()=>{
 for(let a of [0,Math.PI/3,-Math.PI/3])for(let i=0;i<180;i++){
  let x=7.4*Math.cos(i/28),y=3.2*Math.sin(i/28)
  dot(Math.round(7.5+x*Math.cos(a)-y*Math.sin(a)),Math.round(7.5+y*Math.cos(a)+x*Math.sin(a)),'d')
 }
 rect(6,6,9,9,'r');dot(6,6,'w')
 for(let [x,y] of [[3,2],[14,9],[5,13]])disk(x,y,1.5,'y')
})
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
icon('Car',()=>{
 fillRows(3,'r',[[5,10],[4,11],[3,12],[2,13],[1,14],[1,14],[1,14],[1,14],[1,14]])
 outline();box(4,3,11,7,'s');rect(7,4,7,6);rect(1,8,2,9,'y');rect(13,8,14,9,'y')
 for(let x of [4,11])disk(x,11,2.6,'l')
})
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
icon('Hot dog',()=>{
 for(let y=2;y<14;y++)rect(Math.max(2,11-y),y,Math.min(13,19-y),y,'a')
 line(1,13,13,1,'r');line(2,14,14,2,'r');outline()
 stroke('y',3,12,4,10,6,10,6,8,8,8,8,6,10,6,10,4,12,3)
})
icon('Donut',()=>{
 disk(7.5,7.5,7.5,'a');disk(7.5,6.7,6.2,'p','p')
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
icon('Scissors',()=>{
 for(let i=0;i<2;i++){
  line(3,1,10,11);line(2,1,9,11);line(3,2,9,10,'m')
  disk(4,12,3.3,'r');disk(4,12,2,'.');mirror()
 }
 rect(7,7,8,8)
})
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
icon('CD-ROM',()=>{
 disk(7.5,7.5,7.6,'l')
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
