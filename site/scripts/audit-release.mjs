import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (relativePath) => readFileSync(path.join(root, relativePath), 'utf8')
const htmlFiles = readdirSync(root).filter((name) => name.endsWith('.html'))
const html = htmlFiles.map((name) => read(name)).join('\n')
const app = read('src/site-app.js')
const legal = read('src/legal/shell.js')
const consent = read('src/consent.js')
const motion = read('src/motion.js')
const signalMotion = read('src/styles/signal-motion.css')
const signalLayout = read('src/styles/signal-layout.css')
const signalResponsive = read('src/styles/signal-responsive.css')
const i18n = read('src/i18n-runtime.js')

const checks = [
  ['No duplicate main role on app mount points', !/id="app"[^>]*role="main"/.test(html)],
  ['No external Google Calendar assets preloaded', !/calendar\.google\.com\/calendar\/u\/0\/r\?[^"']*(?:css|js)/i.test(html)],
  ['Main app gates optional experience tools', app.includes('hasExperienceConsent') && app.includes('initIntercom')],
  ['Legal pages gate optional experience tools', legal.includes('hasExperienceConsent') && legal.includes('initIntercom')],
  ['Consent provides essential and allow choices', consent.includes('consent-essential') && consent.includes('consent-allow')],
  ['Primary CTA is diagnostic', app.includes("const PRIMARY_CTA = 'Schedule a diagnostic'")],
  ['Contact handoff does not claim receipt', app.includes('DBX has not received it yet.')],
  ['Home includes the approved interactive diagnostic', app.includes('renderHomeDiagnostic()') && app.includes("trackEvent('diagnostic_select'")],
  ['Signal motion is one-shot and reduced-motion aware', motion.includes('observer.unobserve(entry.target)') && signalMotion.includes('prefers-reduced-motion: reduce')],
  ['Hidden consent controls stay hidden', signalLayout.includes('.consent-banner[hidden]') && signalLayout.includes('.consent-reopen[hidden]')],
  ['Mobile sticky CTA is measured and has a no-observer fallback', app.includes('data-cta-id="mobile-sticky"') && motion.includes("stickyCta.classList.add('is-available')")],
  ['Mobile consent clears the sticky CTA', signalResponsive.includes('--consent-banner-bottom') && signalResponsive.includes('env(safe-area-inset-bottom') && signalResponsive.includes('.mobile-sticky-cta:not(.is-available)')],
  ['No false hreflang alternates for localStorage languages', !i18n.includes('link.hreflang =')],
  ['Not-found page is built and noindex (Cloudflare Pages serves the homepage with HTTP 200 without it)', htmlFiles.includes('404.html') && /<meta name="robots" content="noindex/.test(read('404.html')) && read('vite.config.js').includes("resolve(__dirname, '404.html')")],
]

for (const [label, passed] of checks) {
  console.log(`${passed ? 'PASS' : 'FAIL'}  ${label}`)
}

process.exit(checks.some(([, passed]) => !passed) ? 1 : 0)
