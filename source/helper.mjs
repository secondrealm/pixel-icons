const artwork = /* ARTWORK */{}
const cards = /* CARDS */{}
const legacy = /* LEGACY */{}
export const pixelNames = Object.freeze(Object.keys(artwork).filter(id=>id!=='suit-hearts'))
export const pixelVariants = Object.freeze(['suit-hearts',...Object.keys(cards)])
Object.assign(artwork,cards)
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')

export function pixelIcon(name,{size=16,mono=false,invert=false,color='',label='',className=''}={}){
  if(typeof name==='string'&&Object.hasOwn(legacy,name))name=legacy[name]
  if(name==='under-construction')name='construction'
  if(typeof name!=='string'||!Object.hasOwn(artwork,name)) throw new RangeError('Unknown pixel icon')
  if(!Number.isSafeInteger(size)||size<1) throw new RangeError('Choose a positive integer size')
  if(typeof color!=='string'||(color&&!/^#[0-9a-f]{6}$/i.test(color))) throw new RangeError('Choose a six-digit hex color')
  const paths=invert ? artwork[name][1].replaceAll('#101010','#ffffff')
    : color ? artwork[name][1].replaceAll('#101010',color) : artwork[name][mono?1:0]
  const aria=label?'role="img" aria-label="'+escape(label)+'"':'aria-hidden="true"'
  const cls=escape(['pixel-icon',className].filter(Boolean).join(' '))
  return `<svg xmlns="http://www.w3.org/2000/svg" class="${cls}" width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges" ${aria}>${paths}</svg>`
}
