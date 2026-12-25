// Writes dist/case/<slug>/index.html so each case study has its own title, description,
// canonical and text in the HTML. Without this every case page says the homepage is the original.
import fs from 'node:fs'
import path from 'node:path'
import { awards, projects } from './src/data/caseStudies.js'

const SITE = 'https://www.sagarteotia.in'
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export default function casePages() {
  let out
  return {
    name: 'case-pages',
    apply: 'build',
    configResolved(c) { out = path.resolve(c.root, c.build.outDir) },
    closeBundle() {
      const home = fs.readFileSync(path.join(out, 'index.html'), 'utf8')
      for (const item of [...awards, ...projects]) {
        const url = `${SITE}/case/${item.redirectTo || item.slug}`
        const name = [item.title, item.subtitle].filter(Boolean).join(': ')
        const title = esc(`${name} | Sagar Teotia`)
        const text = (item.desc || item.detail).split('\n\n')[0]
        const desc = esc(text.length > 160 ? text.slice(0, 157).replace(/\s+\S*$/, '') + '...' : text)
        const image = item.images?.[0]
        const img = image && esc(encodeURI(decodeURI(image.startsWith('http') ? image : SITE + image)))
        const set = (html, re, value) => {
          if (!re.test(html)) throw new Error(`case-pages: ${re} not found in index.html`)
          return html.replace(re, (_, a, b) => a + value + b)
        }
        const meta = (key) => new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*(")`)
        let html = set(home, /(<title>)[^<]*(<\/title>)/, title)
        for (const k of ['title', 'og:title', 'twitter:title']) html = set(html, meta(k), title)
        for (const k of ['description', 'og:description', 'twitter:description']) html = set(html, meta(k), desc)
        for (const k of ['og:url', 'twitter:url']) html = set(html, meta(k), url)
        html = set(html, /(<link rel="canonical" href=")[^"]*(")/, url)
        // Tags and structured data that only describe the homepage
        html = html
          .replace(/\s*<meta (?:name|property)="(?:keywords|abstract|subject|og:image:(?:type|width|height|alt)|twitter:image:alt|og:updated_time)"[^>]*>/g, '')
          .replace(/\s*<link rel="preload" as="image"[^>]*>/g, '')
          .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
        if (img) for (const k of ['og:image', 'og:image:secure_url', 'twitter:image']) html = set(html, meta(k), img)
        const ld = {
          '@context': 'https://schema.org', '@type': 'WebPage', url, name, description: text,
          author: { '@type': 'Person', '@id': `${SITE}/#person`, name: 'Sagar Teotia', url: `${SITE}/` },
        }
        html = html.replace('</head>', () => `  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>\n  </head>`)
        const body = item.detail.split('\n\n').map((p) => `<p>${esc(p)}</p>`).join('')
        const link = item.link ? `<p><a href="${esc(item.link)}">${esc(item.link)}</a></p>` : ''
        html = html.replace(/<noscript>[\s\S]*<\/noscript>/, () => `<noscript><main><h1>${esc(name)}</h1>${body}${link}<p><a href="/">Sagar Teotia</a></p></main></noscript>`)
        const dir = path.join(out, 'case', item.slug)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), html)
      }
    },
  }
}
