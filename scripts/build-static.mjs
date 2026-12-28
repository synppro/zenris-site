import {cpSync,existsSync,readFileSync,rmSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {addReadingLinks} from './seo-links.mjs'
import {addRelated} from './seo-related.mjs'
import {updateSitemaps} from './seo-sitemap.mjs'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
if (readFileSync('site/CNAME','utf8').trim()!=='zenris.ro') throw Error('CNAME')
rmSync('dist',{recursive:true,force:true})
cpSync('site','dist',{recursive:true})
const localPolicy="script-src 'self'; connect-src 'none';"
const analyticsPolicy="script-src 'self' https://www.googletagmanager.com; connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com;"

for(const {1:url} of readFileSync('site/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)){
 const file=new URL(url).pathname+'index.html'
 const page=readFileSync('site'+file,'utf8')
 if(!page.includes('rel="canonical" href="'+url+'"')||page.includes('noindex')) throw Error(url)
 for(const [,asset] of page.matchAll(/(?:src|href)="(\/[^"]*)"/g)){
  const file='site'+new URL(asset,url).pathname
  if(!existsSync(file.endsWith('/')?file+'index.html':file))throw Error(file)
 }
 if(!page.includes(localPolicy)||!page.includes('</head>')) throw Error('Unexpected page head: '+file)
 const html=page.replace(localPolicy,analyticsPolicy)
  .replace("img-src 'self' data:;", "img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com;")
  .replace('</head>','<script defer src="/assets/statistici.js"></script></head>')
 writeFileSync('dist'+file,html)
}
addReadingLinks()
addRelated()
updateSitemaps()
