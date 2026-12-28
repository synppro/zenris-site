import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'

const read = path => readFileSync('dist'+path+'index.html','utf8')
const selections = {
  '/solutii/': ['Cum organizezi activitatea clinicii', [
    'programari-de-imagistica-in-doua-sedii-ale-aceleiasi-clinici',
    'teleradiologie-in-zenris-cum-ajunge-studiul-la-radiolog',
    'fhir-r4-cum-legi-raportul-de-studiul-dicom']],
  '/zenview/': ['Imaginile DICOM în practică', [
    'ferestrele-ct-in-dicom-si-diferentele-dintre-vizualizatoare',
    'reconstructia-mpr-oblica-si-regasirea-aceluiasi-plan',
    'jpeg-2000-in-pacs-cum-verifici-compresia-dicom-fara-pierderi']],
  '/tur/': ['De la programare la rezultat', [
    'cate-programari-rmn-incap-intr-o-tura-de-opt-ore',
    'mutarea-unei-programari-intre-doua-aparate-cu-modality-worklist',
    'portalul-pacientului-pe-mobil-cinci-probe-de-accesibilitate']]
}
function card(path,featured) {
  const page=read(path)
  const title=page.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1]
  const topic=page.match(/href="\/blog\/tema\/[^"]+">([^<]+)</)?.[1]
  const image=page.match(/property="og:image" content="https:\/\/zenris.ro(\/blog\/images\/[^"]+)"/)?.[1]
  const date=page.match(/Ediția retrospectivă din ([^<]+)</)?.[1] || page.match(/<time datetime="[^"]+">([^<]+)</)?.[1]
  if (!title || !topic || !image || !date) throw Error('Article metadata: '+path)
  return '<a href="'+path+'">'+(featured?'<img loading="lazy" src="'+image+'" alt="" width="1200" height="630">':'')+
    '<span>'+topic+(featured?' · '+date:'')+'</span><h3>'+title+'</h3></a>'
}
export function addReadingLinks(){
  const version=createHash('sha256').update(readFileSync('dist/assets/lecturi.css')).digest('hex').slice(0,12)
  const latest=read('/blog/').split('id="latest">')[1]?.split('id="teme"')[0]||''
  const articles=[...new Set(Array.from(latest.matchAll(/href="\/blog\/([^/"]+)\/"/g),m=>m[1]))].slice(0,6)
  if(articles.length!==6) throw Error('Expected six latest blog articles')
  for(const [path,[heading,slugs]] of Object.entries({'/':['Ultimele articole',articles],...selections})){
    const cards=slugs.map(slug=>card('/blog/'+slug+'/',path==='/')).join('\n')
    const section='<section id="lecturi" aria-labelledby="lecturi-title"><div class="bound">'+
      '<div class="reading-head"><div><div class="reading-label">Blog de radiologie</div><h2 id="lecturi-title">'+heading+'</h2></div>'+
      '<a href="/blog/">Toate articolele <span aria-hidden="true">→</span></a></div>'+
      '<div class="reading-list">'+cards+'</div></div></section>'
    const html=read(path)
    if(!html.includes('</main>')||html.includes('id="lecturi"')) throw Error(path)
    writeFileSync('dist'+path+'index.html',html.replace('</head>','<link rel="stylesheet" href="/assets/lecturi.css?v='+version+'"></head>').replace('</main>',section+'\n</main>'))
  }
}
