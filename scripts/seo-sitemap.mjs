import {execFileSync} from 'node:child_process'
import {readFileSync, writeFileSync} from 'node:fs'

// Compare text, links and structured data, ignoring class/style-only changes.
function content(html) {
  return html.replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script(?![^>]*ld\+json)|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<[^>]+>/g, tag => [...tag.matchAll(/\b(?:href|src|alt|content)="[^"]*"/g)].map(m=>m[0]).join(' ') + ' ')
    .replace(/\s+/g,' ').trim()
}

function history() {
  const dates = new Map()
  const git = (...args) => execFileSync('git', args, {encoding:'utf8', maxBuffer:128*1024*1024, windowsHide:true})
  // Git treats all files in a shallow root as added on that date. Never
  // assign it to the whole site. Publication metadata is the fallback.
  let shallow
  try { shallow = git('rev-parse','--is-shallow-repository').trim() }
  catch { return dates }
  if (shallow !== 'false') return dates

  const log = git('log','--format=@%cI','--no-renames','--no-color','--no-ext-diff','-U0','--','site/**index.html')
  let day, file, before=[], after=[]
  function save() {
    if (file && !dates.has(file) && content(before.join('\n')) !== content(after.join('\n'))) dates.set(file,day)
    file = undefined
    before=[]; after=[]
  }
  for(const line of log.split('\n')) {
    if (/^@\d{4}-\d\d-\d\dT/.test(line)) { save(); day=line.slice(1,11) }
    else if (line.startsWith('diff --git ')) save()
    else if (line.startsWith('+++ b/site/')) file = line.slice('+++ b/site'.length,-'index.html'.length)
    else if (file && line.startsWith('-')) before.push(line.slice(1))
    else if (file && line.startsWith('+')) after.push(line.slice(1))
  }
  save()
  // The first committed publication of the reading sections is a real
  // addition to the product pages, even though their templates live in JS.
  const first = git('log','--diff-filter=A','--format=%cI','--','scripts/seo-links.mjs').trim().slice(0,10)
  if (first) dates.set('reading-section',first)
  return dates
}

export function updateSitemaps() {
  const dates = history()
  const read = path => readFileSync('dist'+path+'index.html','utf8')
  const latest = (...values) => values.filter(Boolean).sort().at(-1)
  const dayFor = path => {
    const html = read(path)
    const metadata = [...html.matchAll(/"date(?:Published|Modified)"\s*:\s*"(\d{4}-\d\d-\d\d)/g)].map(m => m[1])
    return latest(dates.get(path), ...metadata)
  }
  // The homepage includes the latest articles even when index.html does
  // not change. Keep secondary recommendation widgets out of article dates.
  for (const product of ['/','/solutii/','/tur/','/zenview/']) {
    const section = read(product).match(/<section id="lecturi"[\s\S]*?<\/section>/)?.[0]
    if (!section) continue
    const articles = [...section.matchAll(/href="(\/blog\/[a-z0-9-]+\/)"/g)]
    dates.set(product, latest(dates.get(product),dates.get('reading-section'), ...articles.map(m => dayFor(m[1]))))
  }
  for (const name of ['sitemap.xml','sitemap-blog.xml']) {
    const xml = readFileSync('dist/'+name,'utf8')
    const output = xml.replace(/<loc>https:\/\/zenris\.ro(\/[^<]*)<\/loc>(?:\s*<lastmod>([^<]*)<\/lastmod>)?/g, (entry,path,previous) => {
      const day = dayFor(path) || previous
      return day ? '<loc>https://zenris.ro'+path+'</loc><lastmod>'+day+'</lastmod>' : entry
    })
    writeFileSync('dist/'+name,output)
  }
}
