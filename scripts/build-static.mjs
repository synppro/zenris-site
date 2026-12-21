import {cpSync,existsSync,readFileSync,rmSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
if (readFileSync('site/CNAME','utf8').trim()!=='zenris.ro') throw Error('CNAME')
for(const {1:url} of readFileSync('site/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)){
 const page=readFileSync('site'+new URL(url).pathname+'index.html','utf8')
 if(!page.includes('rel="canonical" href="'+url+'"')||page.includes('noindex')) throw Error(url)
 for(const [,asset] of page.matchAll(/(?:src|href)="(\/[^"]*)"/g)){
  const file='site'+new URL(asset,url).pathname
  if(!existsSync(file.endsWith('/')?file+'index.html':file))throw Error(file)
 }
}
rmSync('dist',{recursive:true,force:true})
cpSync('site','dist',{recursive:true})

