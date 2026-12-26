// Also embedded in the standalone gallery. Ignore skin tone and presentation.
export function normalizeSearch(value){
 return value.toLowerCase().normalize('NFD')
  .replace(/[\p{M}\u{1F3FB}-\u{1F3FF}]/gu,'')
  .replace(/['’]/g,'')
  .replace(/[-_:\s]+/g,' ').trim()
}
export function matchesSearch(record,terms){
 const code=/^(x|btc|xbt|eth|sol|xrp|ltc|doge|usdc|usdt|usd|cad|aud|eur|gbp|jpy|cny|inr|krw|php|rub)$/
 return terms.every(term=>code.test(term)
  ? record.words.split(' ').includes(term)
  : record.words.includes(term))
}
