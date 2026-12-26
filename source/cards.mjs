// The 16px face uses a full rank and a single large pip for legibility.
export const suits = ['spades','hearts','diamonds','clubs']
const pips = {
 spades: ['...##...','..####..','.######.','########','.##..##.','..####..'],
 hearts: ['.##..##.','########','########','.######.','..####..','...##...'],
 diamonds:['...##...','..####..','.######.','.######.','..####..','...##...'],
 clubs: ['...##...','..####..','...##...','###..###','########','...##...']
}
const glyphs = {
 A:'010101111101101',2:'111001111100111',3:'111001111001111',4:'101101111001001',
 5:'111100111001111',6:'111100111101111',7:'111001010010010',8:'111101111101111',
 9:'111101111001111',10:'01001111100101010010101001011110111',
 J:'111001001101111',Q:'010101101111011',K:'101101110101101'
}
export const ranks=['A','2','3','4','5','6','7','8','9','10','J','Q','K']
const titles={A:'Ace',J:'Jack',Q:'Queen',K:'King'}
export const deck=suits.flatMap(suit=>ranks.map(rank=>({
 id:'card-'+rank.toLowerCase()+'-'+suit, name:(titles[rank]||rank)+' of '+suit, rank,suit
 }))).concat(['red','black'].map(ink=>({
 id:'card-joker-'+ink,name:ink==='red'?'Red Joker':'Black Joker',rank:'Joker',suit:null,ink
})))
export function drawCard({rank,suit,ink},mono){
 const color=mono||ink==='black'||['clubs','spades'].includes(suit)?'#101010':'#d3202e'
 const pixels=[]
 function mark(x,y){pixels.push('M'+x+' '+y+'h1v1h-1z')}
 if(rank==='Joker'){
  // The two caps lean in opposite directions so they also read in mono.
  const jester=[
   '....##....',
   '...####.##',
   '.##.###..#',
   '#.#######.',
   '..######..',
   '.########.',
   '..#....#..',
   '.#.#..#.#.',
   '..#....#..',
   '..##..##..',
   '...####...',
   '.##.##.##.'
  ]
  jester.forEach((row,y)=>[...row].forEach((p,x)=>{
   if(p==='#')mark(3+(ink==='red'?x:9-x),2+y)
  }))
 }else{
 const width=rank==='10'?7:3
 ;[...glyphs[rank]].forEach((v,i)=>{if(v==='1')mark((width===7?4:6)+i%width,2+Math.floor(i/width))})
 pips[suit].forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='#')mark(x+4,y+8)}))
 }
 const edge='M3 0h10v1h1v14h-1v1H3v-1H2V1h1z',inside='M3 1h10v14H3z'
 const frame=mono?'<path fill="#101010" fill-rule="evenodd" d="'+edge+inside+'"/>':
  '<path fill="#101010" d="'+edge+'"/><path fill="#ffffff" d="'+inside+'"/>'
 return frame+'<path fill="'+color+'" d="'+pixels.join('')+'"/>'
}
export const legacyIds={norm:'pc','spade':'suit-spades','club':'suit-clubs','diamond-suit':'suit-diamonds'}
