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
