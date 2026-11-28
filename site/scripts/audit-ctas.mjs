/**
 * CTA audit against live copy in site-app.js.
 * Run: npm run audit:ctas
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const src = readFileSync(path.join(root, 'src', 'site-app.js'), 'utf8')

const preferred = 'Schedule a diagnostic'
const deprecated = ['Book a Consultation', 'Book a Free Consultation', 'Request Consultation', 'Tell Us What Takes Your Time']

const bookingRe = /book|schedule|calendar|consultation|reserv|agenda|solicit/i
const lines = src.split('\n')

console.log('=== Booking / consultation strings in site-app.js ===\n')
lines.forEach((line, i) => {
  if (bookingRe.test(line) && (line.includes("'") || line.includes('`'))) {
    const num = i + 1
    const bad = deprecated.find((d) => line.includes(d))
    const mark = bad ? ' ⚠️  non-standard' : line.includes(preferred) ? ' ✓' : ''
    console.log(`L${num}${mark}: ${line.trim().slice(0, 100)}`)
  }
})

const preferredCount = (src.match(new RegExp(preferred, 'g')) || []).length
const deprecatedCounts = deprecated.map((label) => [label, (src.match(new RegExp(label, 'g')) || []).length])
const hasTrackedCalendar = src.includes('data-track="schedule_click"')
const hasTruthfulEmailState = src.includes('DBX has not received it yet.')

console.log('\n=== Summary ===')
console.log(`"${preferred}": ${preferredCount}`)
deprecatedCounts.forEach(([label, count]) => console.log(`"${label}": ${count} (target: 0)`))
console.log(`Tracked calendar CTA: ${hasTrackedCalendar ? 'yes' : 'no'}`)
console.log(`Truthful email handoff: ${hasTruthfulEmailState ? 'yes' : 'no'}`)
console.log(`\nHeader, sticky, and renderActions default must use "${preferred}".\n`)

const deprecatedTotal = deprecatedCounts.reduce((total, [, count]) => total + count, 0)
process.exit(preferredCount < 1 || deprecatedTotal > 0 || !hasTrackedCalendar || !hasTruthfulEmailState ? 1 : 0)
