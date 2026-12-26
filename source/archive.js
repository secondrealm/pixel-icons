// Offline ZIP writer for small, already encoded files. UTF-8 names, stored entries.
function collectionZip(entries){
 const encode=new TextEncoder()
 const crcTable=Uint32Array.from({length:256},(_,n)=>{
  for(let i=0;i<8;i++) n=n&1 ? (n>>>1)^0xedb88320 : n>>>1
  return n
 })
 const parts=[],directory=[]
 let offset=0,dirSize=0
 for(const [path,bytes] of entries){
  const name=encode.encode(path)
  const local=new DataView(new ArrayBuffer(30))
  local.setUint32(0,0x04034b50,true)
  local.setUint16(4,20,true)
  local.setUint16(6,0x800,true)
  local.setUint16(12,33,true)
  let crc=0xffffffff
  for(const b of bytes)crc=(crc>>>8)^crcTable[(crc^b)&255]
  local.setUint32(14,~crc,true)
  local.setUint32(18,bytes.length,true)
  local.setUint32(22,bytes.length,true)
  local.setUint16(26,name.length,true)
  const central=new DataView(new ArrayBuffer(46))
  central.setUint32(0,0x02014b50,true)
  central.setUint16(4,20,true)
  new Uint8Array(central.buffer).set(new Uint8Array(local.buffer,4),6)
  central.setUint32(42,offset,true)
  parts.push(local,name,bytes)
  directory.push(central,name)
  offset+=30+name.length+bytes.length
  dirSize+=46+name.length
 }
 const end=new DataView(new ArrayBuffer(22))
 end.setUint32(0,0x06054b50,true)
 end.setUint16(8,entries.length,true)
 end.setUint16(10,entries.length,true)
 end.setUint32(12,dirSize,true)
 end.setUint32(16,offset,true)
 return new Blob([...parts,...directory,end],{type:'application/zip'})
}
