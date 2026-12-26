import {deck,drawCard,legacyIds} from './cards.mjs'
import {categories} from './categories.mjs'
import {colors,icons as drawings} from './draw.mjs'
import {platforms} from './platforms.mjs'
const icons=[...drawings,...platforms]
import fs from 'node:fs'
import sharp from 'sharp'
const dir='.'
const save=(path,data)=>{fs.mkdirSync(dir+'/'+path.split('/').slice(0,-1).join('/'),{recursive:true});fs.writeFileSync(dir+'/'+path,data)}
function svg({grid,name,group,palette=colors,light},mono){
 // Hatch flag colors so stripes remain distinct with a two-ink palette.
 if(mono && group==='Flags') grid=grid.map((c,i)=>{
  if(c==='.')return c
  const x=i%16,y=i>>4
  if(c==='r')return (x+y)%3===0?'w':'k'
  if(c==='t')return (x-y)%3===0?'k':'w'
  if(c==='b')return y%2?'k':'w'
  if(c==='o')return x%2?'k':'w'
  if(c==='y')return (x%2 && y%2)?'k':'w'
  return 'ndk'.includes(c)?'k':'w'
 })
 const dark={
  'Trackball':'','Wired mouse':'','Dot matrix':'','Computer tower':'','Disk drive':'d',
  'Computer fan':'d','Smiley badge':'','Web crawler':'','Loading bar':'','Fax machine':'',
  'Spider web':'','Smartphone':'','Tablet':'','Smartwatch':'n','Router':'',
  'QR code':'','Brain':'','Petri dish':'','Flask':'t','Satellite dish':'',
  'Robot arm':'','Salute':'','Monocle':'','Mind blown':'r','Raised eyebrow':'',
  'Thought bubble':'','Rubber duck':'','Disco ball':'d','Fortune cookie':'','Treasure map':'r',
  'Flying toaster':'','Electric guitar':'r','Bass guitar':'d','Banjo':'h','Accordion':'r',
  'Flute':'','Harmonica':'h','Tambourine':'h','Maracas':'r','Bongos':'h',
  'Grand piano':'n','Musical notes':'','Treble clef':'','Bass clef':'','Sheet music':'d',
  'Equalizer':'t','Waveform':'d','Mixing console':'n','Turntable':'n','Jukebox':'r',
  'MP3 player':'','Sharp':'','Flat':'','Natural':'','Quarter rest':'',
  'Bat':'n','Witch hat':'p','Cauldron':'n','Coffin':'h','Tombstone':'',
  'Mummy':'','Black cat':'n','Candy':'r','Potion':'p','Skull and bones':'',
  'Santa':'r','Santa hat':'r','Reindeer':'','Stocking':'r','Ornament':'r',
  'Wreath':'t','Gingerbread':'','Sleigh':'r','Holiday lights':'rg','Snow globe':'d',
  'United States':'','Canada':'','Mexico':'','Brazil':'','Argentina':'',
  'United Kingdom':'','France':'','Germany':'','Italy':'','Spain':'',
  'Japan':'','India':'','China':'','South Korea':'','Australia':'',
  'New Zealand':'','Portugal':'','Ireland':'','Belgium':'','Netherlands':'',
  'Sweden':'','Norway':'','Finland':'','Denmark':'','Iceland':'',
  'Switzerland':'','Greece':'','Ukraine':'','Poland':'','Turkey':'',
  'Israel':'','South Africa':'','Jamaica':'','Puerto Rico':'','Taiwan':'',
  'Philippines':'','Singapore':'','Pakistan':'','Vietnam':'','Nigeria':'',
  'Braille':'','Sign language':'','Audio description':'','Reduced motion':'r','Hearing aid':'',
  'White cane':'','Guide dog':'','Accessible parking':'d','Keyboard focus':'','Read aloud':'',
  'Aperture':'m','Focus':'','Camera flash':'','Instant camera':'','Negative':'n',
  'Tripod':'','Photo album':'','Panorama':'','Self timer':'','Lens':'',
  'Studio microphone':'','Reel to reel':'','Audio plug':'','Synthesizer':'','Drum machine':'n',
  'Microphone off':'r','Tuning fork':'','Earbuds':'','Amplifier':'','Lasso':'',
  'Anchor point':'','Gradient':'d','Rotate left':'','Rotate right':'','Flip horizontal':'',
  'Flip vertical':'','Swatches':'rd','Pixel grid':'d','Opacity':'d','Banana':'',
  'Orange':'','Lemon':'','Grapes':'','Watermelon':'t','Pear':'',
  'Cherries':'','Pineapple':'h','Peach':'','Kiwi':'','Avocado':'',
  'Tomato':'','Carrot':'','Corn':'t','Eggplant':'','Hot pepper':'',
  'Potato':'','Broccoli':'t','Garlic':'h','Onion':'h','Fork and knife':'',
  'Spoon':'','Kitchen knife':'','Frying pan':'','Cooking pot':'','Tea kettle':'',
  'Salt':'','Chopsticks':'r','Bowl with spoon':'','Plate':'b','Sandwich':'t',
  'Bread':'','Croissant':'','Ramen':'','Chocolate':'h','Pancakes':'',
  'Pretzel':'','Milk':'','Bubble tea':'','Tea':'','Fish':'',
  'Tropical fish':'','Dolphin':'','Pufferfish':'','Jellyfish':'','Squid':'',
  'Lobster':'','Shell':'h','Seal':'','Coral':'','Bird':'',
  'Eagle':'','Parrot':'','Swan':'','Flamingo':'','Peacock':'',
  'Chick':'','Rooster':'','Dove':'','Crow':'','Seedling':'',
  'Cactus':'','Tulip':'','Rose':'','Blossom':'','Pine tree':'',
  'Palm tree':'','Maple leaf':'','Watering can':'','Sunflower seeds':'','Pill':'',
  'Syringe':'','Bandage':'','Stethoscope':'','Heart pulse':'r','Blood drop':'',
  'Tooth':'','Medical kit':'r','Crutch':'','Face mask':'','Bus':'',
  'Truck':'','Tractor':'','Scooter':'','Skateboard':'','Canoe':'',
  'Hot air balloon':'r','Cable car':'','Police car':'','Bullet train':'','Chess king':'',
  'Chess rook':'','Chess queen':'','Chess bishop':'','Suit spades':'','Suit clubs':'',
  'Suit diamonds':'','Suit hearts':'r','Domino':'','Bowling':'','Ping pong':'','Maintenance':'',
  'Site award':'d','Visitor pass':'','Web directory':'','Search engine':'',
  'Popup blocker':'r','Buddy list':'t','Download disk':'','Stapler':'',
  'Index cards':'','Pushpin board':'','Pen':'','Highlighter':'','Binder clip':'',
  'Desk calendar':'','Glue':'','Lava lamp':'p','Washing machine':'','Fridge':'',
  'Microwave':'','Coffee maker':'','Blender':'','Floor lamp':'','Vacuum':'',
  'Alarm radio':'n','Saw':'','Axe':'','Pickaxe':'','Nut and bolt':'',
  'Pliers':'','Drill':'','Brick':'r','Tool belt':'','Level':'',
  'Safety vest':'','Yarn':'p','Thread':'','Sewing needle':'','Safety pin':'',
  'Knot':'','Buttons':'','Measuring tape':'','Origami':'','Paint tube':'',
  'Embroidery':'','Tornado':'','Hurricane':'','Hail':'','Freezing rain':'',
  'Heat wave':'','Cold snap':'','Wind sock':'','Eclipse':'','Rain gauge':'',
  'Aurora':'n','Street map':'','Waypoint':'','Road':'','Tunnel':'',
  'North':'','Rail crossing':'','Traffic cone':'o','Signpost':'','Milestone':'',
  'Coordinates':'','Point left':'','Point up':'','Point down':'','Fist':'',
  'Clap':'','OK hand':'','Raised hands':'','Handshake':'','Love you':'',
  'Fingers crossed':'',
  'Chevron right':'','Chevron left':'','Chevron down':'','Chevron up':'','Double right':'',
  'Double left':'','Caret down':'','Drag handle':'','Login':'','Logout':'',
  'Add user':'','Remove user':'','User settings':'','Verified account':'d','New folder':'',
  'New file':'','Rename':'','Duplicate':'d','Move':'','Restore':'t',
  'Empty trash':'m','Skip forward':'','Skip backward':'','Shuffle':'','Repeat':'',
  'Record':'r','Eject':'','Playlist':'','Reply all':'','Unread mail':'r',
  'Spam':'r','Notifications off':'r','Typing':'','Video call':'','HTML':'o',
  'CSS':'d','JavaScript':'','JSON':'','Pull request':'','Code fork':'',
  'Command key':'','Pie chart':'dr','Line graph':'d','Histogram':'d','Funnel':'d',
  'Percentage':'','Trending down':'r','Cloud upload':'','Cloud download':'','Cloud sync':'d',
  'Hotspot':'','Disconnected':'','VPN':'d','Cassette player':'d','Boombox':'',
  'Camcorder':'n','Pocket calculator':'n','Handheld console':'r','PDA':'','Flip phone':'d',
  'Astronaut':'n','UFO':'','Comet':'d','Meteor':'r','Galaxy':'n',
  'Black hole':'o','Shooting star':'d','Wizard':'p','Dragon':'t','Unicorn':'p',
  'Fairy':'','Vampire':'n','Zombie':'','Magic wand':'no','Crystal ball':'p',
  'T-shirt':'','Sneakers':'d','Crown':'r','Top hat':'n','Graduation cap':'n',
  'Necktie':'d','Watch':'h','Motorcycle':'r','Pickup truck':'d','Taxi':'',
  'Ambulance':'r','Fire engine':'r','Helicopter':'d','Ship':'nb','Christmas tree':'t',
  'Jack o lantern':'','Snowman':'','Fireworks':'rodb','Candy cane':'r','Pumpkin':'h',
  'Musical note':'','Piano':'','Drums':'r','Trumpet':'','Saxophone':'o',
  'Violin':'h','Speaker':'n','Troll':'','Lurker':'n','Spam can':'d',
  'Broken image':'r','Busy cursor':'','Blinking cursor':'d','CAPTCHA':'dr','Desktop':'d',
  'Window minimize':'','Window maximize':'','Window restore':'','Window close':'','Control panel':'d',
  'Task manager':'n','System preferences':'','Hard drive':'','Network drive':'d','Command prompt':'t',
  'Blue screen':'d','Sad computer':'','Happy computer':'','Bomb error':'nr','Beach ball':'rdp',
  'Office building':'d','Hospital':'r','School':'r','Factory':'m','Castle':'r',
  'Church':'r','Hotel':'d','Post office':'d','Cottage':'r','Abandoned house':'n',
  'Courthouse':'m','Department store':'r','City skyline':'d','Night skyline':'n','Cabin':'n',
  'Lighthouse':'rb','Stadium':'tr','Radio tower':'r','Statue of Liberty':'t','Moai':'m',
  'Fountain':'db','Bridge':'rb','Ferris wheel':'r','Circus tent':'r','Mountain':'m',
  'Desert island':'t','Campsite':'to','Train station':'d','Gas station':'r','Crosswalk':'m',
  'Barber pole':'r','Bus stop':'d',
  'Macintosh':'n','Laptop':'d','Test pattern':'gpr','Joystick':'r','Floppy 525':'n',
  'RAM':'n','Motherboard':'n','Computer virus':'r','Screensaver':'n','Recycle bin':'t',
  'WWW':'d','Error 404':'r','Broken link':'r','Download manager':'d','Popup window':'d',
  'Chatroom':'d','Outbox':'d','Payphone':'d','Homepage badge':'d','GIF':'p','JPG':'b','JPEG':'g',
  'Eraser':'p','Eyedropper':'n','Paint bucket':'d','Spray can':'d','Ruler':'',
  'Crop':'','Layers':'d','Selection marquee':'','Transparency':'m','Color wheel':'rop',
  'Clipboard':'h','Checklist':'t','Filing cabinet':'m','Briefcase':'h','Paper stack':'',
  'Binder':'d','Sticky tape':'m','Paper shredder':'','Push button':'','Stamp':'h',
  'Shopping cart':'','Shopping bag':'','Credit card':'d','Cash':'t','Coins':'',
  'Receipt':'','Price tag':'','Package':'h','Storefront':'r','Bank':'',
  'Duck':'t','Chicken':'r','Pig':'','Cow':'','Rabbit':'r',
  'Bear':'','Panda':'','Shark':'','Crab':'','Ladybug':'',
  'Taco':'to','Fries':'r','Sushi':'r','Egg':'o','Cheese':'',
  'Cookie':'h','Ice cream':'','Strawberry':'t','Wine glass':'r','Cocktail':'t',
  'Arcade cabinet':'n','Chess pawn':'','Chess knight':'m','Playing cards':'r','Poker chip':'r',
  'Eight ball':'','Puzzle piece':'','Pixel invader':'','Treasure chest':'h','Extra life':'t',
  'Facepalm':'','Shrug':'','Rolling eyes':'','Melting face':'','Nerd':'',
  'Clown':'r','Scream':'','Pleading':'','Upside down':'','Zipper mouth':'',
  'Hammer':'m','Screwdriver':'r','Flashlight':'o','Binoculars':'','Anchor':'d',
  'Lifebuoy':'r','Checkered flag':'','Keyhole':'','Ladder':'','Toolbox':'r',
  Bitcoin:'o',Ethereum:'nd',Solana:'n',XRP:'',Litecoin:'d',Tether:'t','USD Coin':'d',
  Square:'b',Circle:'b',
  'Airplane mode':'b','Git branch':'g','Git merge':'p',
  PDF:'r',Spreadsheet:'g','Image file':'t',Strikethrough:'r','Toggle on':'g',
  'Checkbox checked':'','Radio selected':'b',Offline:'r','Eye off':'r',Shield:'b',Compass:'r',Map:'g',
  'Guest counter':'n',Timer:'r',Stopwatch:'r',Database:'d',Bug:'',Modem:'rt',
  'Signal none':'d','Signal low':'d','Signal medium':'d','Signal high':'d',
  'Clear filter':'r',Mosaic:'b',Masonry:'b','Compact grid':'b',Columns:'b',Table:'b',Cards:'b',Details:'b','Split view':'b',Filmstrip:'t',Idea:'o',Sun:'o',Sunrise:'d',Sunset:'d',Mute:'r','Battery low':'r','Battery half':'o','Battery full':'g','Battery charging':'',Audiobook:'l','Ribbon marker':'r',Scissors:'mr',Mushroom:'r',Yield:'r','Stop sign':'r',Prohibited:'r',Construction:'o',Alert:'om','Heart eyes':'r',Joy:'',Sad:'b',Sleeping:'d',Hundred:'r','Party popper':'rdgbp',Fire:'r',Sunflower:'h',Bee:'',Tree:'',Butterfly:'b',Flower:'p', 'Broken heart':'', 'Wave crest':'d',Globe:'g',Rainbow:'orgp',Snowflake:'d',Cake:'ro',
  Shamrock:'t',Rain:'d',Snow:'db',Fog:'m',Temperature:'',Wind:'d',Humidity:'',
  'External link':'d',Target:'r','Lightning bolt':'o',Quote:'b',Breaking:'r',
  'Cloudy night':'y',Hourglass:'yo','Hourglass full':'y','Hourglass empty':'y',Replay:'g',Pennant:'r',Close:'r',Location:'',Jersey:'b',
  'Bar chart':'r',Trend:'t',Standings:'b','Home plate':'', 'VHS tape':'nr',Grid:'b',Subscribe:'',Readers:'p',
  Hardcover:'t',Profile:'b',Gift:'b',Remote:'n',Captions:'n',
  Baseball:'r',Football:'h',Basketball:'',Train:'',DNA:'rmd',Magnet:'r',
  'Football helmet':'d',Scoreboard:'n',Popcorn:'r','Pizza slice':'rh',
  Donut:'br',Hamburger:'h','Hot dog':'r','Soda can':'r',Apple:'', 'Beer mug':'o',
  'Takeout box':'r',Rocket:'r',Planet:'d','Traffic light':'n',Umbrella:'d',
  Elephant:'',Gorilla:'n',Goat:'',Fox:'',Frog:'',Owl:'',Whale:'d',Penguin:'noy',Turtle:'t',Snake:'r',Octopus:'',Dinosaur:'',
  Wallet:'',Backpack:'d',Palette:'brogd',Telescope:'m','CD-ROM':'pb','Floppy drive':'gm',
  'Open book':'r',Sailboat:'br',Satellite:'d','Picture frame':'ht',Bicycle:'d',Car:'',Atom:'dor',Typewriter:'d',
  'Server rack':'nrt','Test tube':'t',Trophy:'h',
  RSS:'o',Earth:'gt',Browser:'p',Menu:'d',Clock:'r',Battery:'g',Bookmark:'r',Film:'n',Camera:'m',Calculator:'rg',Moon:'d',Storm:'do',Keyboard:'d',Save:'md',Terminal:'n',Chip:'n',Star:'',PC:'',Phone:'',Play:'',Radio:'',TV:'',Broadcast:'r',News:'',Newspaper:'b',Printer:'t',Pencil:'r',Cassette:'n',Calendar:'r',Gamepad:'dr',Robot:'r'}[name]??(name.startsWith('Dice ')?'r':name.startsWith('Clock ')?'dr':'ndhm')

 const paths={}
 for(let i=0;i<256;){
  const x=i%16,y=i>>4,c=grid[i]
  let n=1
  while(x+n<16&&grid[i+n]===c)n++
  if(c!=='.'){
   if(!palette[c])throw Error(c)
   const black=light===undefined?('k'+dark).includes(c):!light.includes(c)
   if(mono&&!black){i+=n;continue}
   const ink=mono?'#101010':palette[c]
   paths[ink]=(paths[ink]||'')+'M'+x+' '+y+'h'+n+'v1h-'+n+'z'
  }
  i+=n
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges">'+Object.entries(paths).map(([ink,d])=>'<path fill="'+ink+'" d="'+d+'"/>').join('')+'</svg>'
}
const byId=new Map(categories.map(c=>[c.id,c]))
if(byId.size!==icons.length||categories.length!==byId.size)throw Error('Missing or repeated category assignment')
for(const item of icons){
 item.id=item.name.toLowerCase().replaceAll(' ','-')
 Object.assign(item,byId.get(item.id))
 if(!item.category)throw Error(item.id)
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
// Keep the previous static paths working for existing sites.
for(const [old,id] of Object.entries(legacyIds))for(const style of ['color','mono']){
 for(const dir of ['svg','png-16','png-32','png-64']){
  const suffix=dir==='svg'?'.svg':'.png'
  fs.copyFileSync(style+'/'+dir+'/'+id+suffix,style+'/'+dir+'/'+old+suffix)
 }
}
const entries=new Map(icons.map(i=>[i.id,i]))
const ordered=categories.map(({id})=>entries.get(id))
// Cards use the same catalog and static formats as every other icon.
const family=entries.get('playing-cards')
const faces=deck.map(card=>({...family,id:card.id,name:card.name}))
for(const [i,item] of faces.entries()){
 for(const style of ['color','mono']){
  const src='<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges">'+drawCard(deck[i],style==='mono')+'</svg>'
  item[style]=src
  save(style+'/svg/'+item.id+'.svg',src)
  for(const n of [16,32,64]){
   save(style+'/png-'+n+'/'+item.id+'.png',await sharp(Buffer.from(src)).resize(n,n,{kernel:'nearest'}).png().toBuffer())
  }
 }
}
ordered.splice(ordered.indexOf(entries.get('poker-chip'))+1,0,...faces)
save('icons.json',JSON.stringify(ordered.map(({name,id,group,category,section,related,recent})=>({name,id,group,category,section,related,recent})),null,2))
const paths=svg=>svg.slice(svg.indexOf('>')+1,-6)
const artwork=Object.fromEntries(ordered.map(i=>[i.id,[paths(i.color),paths(i.mono)]]))
save('cards.json',JSON.stringify(deck,null,2))
const helper=fs.readFileSync('source/helper.mjs','utf8').replace('/* ARTWORK */{}',()=>JSON.stringify(artwork))
 .replace('/* LEGACY */{}',()=>JSON.stringify(legacyIds))
fs.writeFileSync('pixel-icons.mjs','/*! Pixel Icons © 2026 Eric Rhodes (Second Realm) · https://github.com/secondrealm/pixel-icons · artwork https://creativecommons.org/licenses/by/4.0/\n'+fs.readFileSync('LICENSES/MIT.txt','utf8')+'*/\n'+helper)
