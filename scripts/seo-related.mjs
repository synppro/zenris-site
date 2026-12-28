import {readFileSync,writeFileSync} from 'node:fs'

// Păstrăm cele două recomandări editoriale. Al treilea loc apropie texte
// care folosesc aceiași termeni specifici, chiar și în rubrici diferite.
const cards = /(<\/article>\s*<h2(?: id="lecturi-similare")?>Continuă lectura<\/h2>\s*<div class="cards compact">)([\s\S]*?)(<\/div>\s*<\/main>)/
const stop = new Set('cum cand cat cata cate care acelasi aceeasi dupa prin pentru din dintre intre unde intr unei unui daca fara sunt este sau mai ce cei cele cel cea despre tot acest aceasta poate catre sub doua inainte primul vede cine ajunge sta faci verifici exemplu exemple zenris cazul ai lui lor trebuie schimba inseamna ramane timp face vezi dispar ajunge duce avem afla'.split(' '))
function terms(text) {
  return (text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').match(/[a-z][a-z0-9]+/g) || [])
    .filter(w => (w.length > 2 || ['ct','rm','rx','ai'].includes(w)) && !stop.has(w))
    .map(w => w === 'rmn' ? 'rm' : w.length >= 7 ? w.replace(/(ului|ilor|ele|uri|ile|ul|ii|le|a|e)$/,'') : w)
}

function readArticle(url) {
  const path = 'dist' + url + 'index.html'
  const html = readFileSync(path,'utf8')
  function get(pattern) {
    const m = html.match(pattern)
    if (!m) throw Error('Structură de articol necunoscută: '+url+' '+pattern)
    return m[1]
  }
  // Existing HTML-escaped strings, from text nodes only.
  const title = get(/<h1>([^<]+)<\/h1>/)
  const intro = get(/<p class="lead">([^<]+)<\/p>/)
  const theme = get(/<a href="\/blog\/tema\/[^/]+\/">([^<]+)<\/a>/)
  const date = html.match(/Ediția retrospectivă din ([^<]+)</)?.[1] || get(/<time datetime="[^"]+">([^<]+)<\/time>/)
  const card = '<a href="'+url+'"><div class="meta">'+theme+' · '+date+'</div><h3>'+title+'</h3><p>'+intro+'</p></a>'
  const block = html.match(cards)
  if (!block) throw Error('Lipsește secțiunea de recomandări: '+url)
  const fixed = [...block[2].matchAll(/<a href="(\/blog\/[^/]+\/)">[\s\S]*?<\/a>/g)].slice(0,2)
  if (fixed.length !== 2) throw Error('Verifică recomandările editoriale: '+url)
  const exclude = new Set([url,...fixed.map(m=>m[1]), ...Array.from(html.split('</article>')[0].matchAll(/href="(\/blog\/[^/]+\/)"/g),m=>m[1])])
  const weights = new Map()
  for (const word of terms(intro)) weights.set(word,1)
  for (const word of terms(title)) weights.set(word,2)
  return {path,html,url,theme,weights,card,fixed,exclude}
}

export function addRelated() {
  const list = readFileSync('dist/sitemap.xml','utf8')
  const articles = [...list.matchAll(/<loc>https:\/\/zenris\.ro(\/blog\/[^/]+\/)<\/loc>/g)].map(m=>readArticle(m[1]))
  const df = new Map(), linked = new Set()
  for (const a of articles) {
    for (const term of a.weights.keys()) df.set(term,(df.get(term)||0)+1)
    for (const link of a.fixed) linked.add(link[1])
  }
  // TF-IDF cosine over titles and summaries. No tracking or network calls.
  for (const a of articles) {
    let length = 0
    for (const [term,w] of a.weights) {
      const weight = w*Math.log(1+articles.length/df.get(term))
      a.weights.set(term,weight)
      length += weight*weight
    }
    a.norm = Math.sqrt(length)||1
  }
  const pairs = []
  for (const a of articles) for (const b of articles) {
    if (a.exclude.has(b.url)) continue
    let dot = 0, shared = 0
    for (const [term,w] of a.weights) if (b.weights.has(term)) { dot += w*b.weights.get(term); shared++ }
    const same = a.theme===b.theme
    if (same || shared>=2) pairs.push({a,b,score:dot/(a.norm*b.norm)+(same ? 0.095 : 0)})
  }
  pairs.sort((a,b)=>b.score-a.score)
  // Connect new articles to the best matching available source first.
  for (const {a,b} of pairs) {
    if (a.pick || linked.has(b.url)) continue
    a.pick=b
    linked.add(b.url)
  }
  for (const {a,b} of pairs) a.pick ??= b
  for (const a of articles) {
    if (!a.pick) continue
    const html = a.html.replace(cards,(_,open,old,close)=>open+a.fixed.map(m=>m[0]).join('')+a.pick.card+close)
    const linkedHtml=html.replace('<h2>Continuă lectura', '<h2 id="lecturi-similare">Continuă lectura')
    if (linkedHtml!==a.html) writeFileSync(a.path,linkedHtml)
  }
  return articles.filter(a=>a.pick).length
}
