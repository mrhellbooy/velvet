/* DOM smoke test — runs the built single-file site in jsdom and reports runtime errors.
   Usage: node smoke-test.mjs [theme]   theme = 1 (default) or 2 */
import { JSDOM } from 'jsdom'
import { readFileSync } from 'node:fs'

const theme = process.argv[2] === '2' ? '2' : '1'
const route = process.argv[3] || '/'
const raw = readFileSync('dist/index.html', 'utf8')
// Extract inline scripts (theme init + bundle) and run them AFTER the document is parsed,
// because jsdom cannot execute module scripts.
const scripts = [...raw.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m => m[1]).filter(s => s.trim())
const html = raw.replace(/<script(?:\s[^>]*)?>[\s\S]*?<\/script>/g, '')

const errors = []
const dom = new JSDOM(html, {
  runScripts: 'outside-only',
  pretendToBeVisual: true,
  url: 'http://localhost/velvet/#' + (route.startsWith('/') ? route : '/' + route),
  beforeParse(window) {
    window.localStorage.setItem('velvet-design', theme)
    window.matchMedia = q => ({
      matches: false, media: q,
      addListener() {}, removeListener() {},
      addEventListener() {}, removeEventListener() {}, dispatchEvent() { return false },
    })
    window.IntersectionObserver = class {
      constructor(cb) { this.cb = cb }
      observe(el) { setTimeout(() => this.cb([{ isIntersecting: true, target: el }], this), 0) }
      unobserve() {} disconnect() {}
    }
    window.scrollTo = () => {}
    window.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} }
    window.HTMLCanvasElement.prototype.getContext = () => null
    window.addEventListener('error', e => errors.push('window.onerror: ' + (e.error?.stack || e.message)))
    const origErr = window.console.error
    window.console.error = (...a) => { errors.push('console.error: ' + a.map(x => (x && x.stack) || String(x)).join(' ')); origErr(...a) }
    const origWarn = window.console.warn
    window.console.warn = (...a) => { const s = a.map(String).join(' '); if (/VelvetShader|Failed to load/.test(s)) errors.push('console.warn: ' + s); origWarn(...a) }
  },
})

for (const src of scripts) {
  try { dom.window.eval(src) } catch (e) { errors.push('eval: ' + (e.stack || String(e))) }
}

await new Promise(r => setTimeout(r, 2500))
const doc = dom.window.document
const root = doc.getElementById('root')
const report = {
  theme,
  route,
  rootChildren: root?.children.length ?? 0,
  textLength: (root?.textContent || '').length,
  sections: doc.querySelectorAll('section').length,
  canvases: doc.querySelectorAll('canvas').length,
  splash: !!doc.querySelector('.intro-splash'),
  marquee: doc.querySelectorAll('.home-marquee-item').length,
  stats: doc.querySelectorAll('.stat, .t2-stats-grid > div').length,
  testimonials: doc.querySelectorAll('.testimonial').length,
  errors,
}
console.log(JSON.stringify(report, null, 2))
process.exit(errors.length ? 1 : 0)
