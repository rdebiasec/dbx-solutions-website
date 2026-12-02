/**
 * Lightweight i18n QA audit for ES and PT catalogs + missing keys from site-app.js.
 * Run: node scripts/audit-i18n.mjs
 */
import fs from 'fs'
import vm from 'vm'
import path from 'path'
import { fileURLToPath } from 'url'
import { parseAst } from 'rollup/parseAst'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')

const allowIdentical = new Set([
  'WhatsApp',
  'LinkedIn',
  'CRM',
  'SMS',
  'STOP',
  'HELP',
  'DBX Labs',
  'DBX Solutions',
  'LexiaTek',
  'AprendoIA.com',
  'GABS — Generative Artistic Business Systems',
  'Ricardo De Biase',
  'Michele Aguilar',
  'Alejandro Aguilar',
  'Juan R. Berrios',
  'Sanjeet Sanda',
  'Maria Gomez',
  'OECD, 2025',
  'U.S. Census Bureau working paper, 2026'
])

const allowIdenticalByLocale = {
  es: new Set(['Audio', 'Video', 'Chat', 'Colombia · NIT']),
  pt: new Set(['Chat', 'online'])
}

const sourceLocaleLiterals = new Set([
  'Solicitud de consulta',
  'Autorización de datos personales',
  'Consentimiento SMS',
  'Consentimiento preparado (UTC)',
  'Aviso aceptado',
  'No indicado',
  'Florida, EE. UU. · Registro',
  'Solicitação de consulta',
  'Autorização de dados pessoais',
  'Consentimento SMS',
  'Consentimento preparado (UTC)',
  'Aviso aceito',
  'Não informado',
  'Flórida, EUA · Registro',
  'Colômbia · NIT'
])

const forbiddenInTranslation = /\b(agentic|agéntica|agéntico|intake|workflow|roadmap)\b/i
const spanishInPt = /\b(reales y|con el tiempo|horarios y|para tu |con tus |las respuestas se|los detalles de la|sin volver a escribir|preguntas frecuentes del programa|empieza con un canal)\b/i

function findSpanishBleedInPt(entries) {
  return entries.filter(([en, tr]) => en !== tr && spanishInPt.test(tr) && !spanishInPt.test(en))
}

function loadEsEntries() {
  const src = fs.readFileSync(path.join(root, 'src/i18n-runtime.js'), 'utf8')
  const block = src.match(/const esEntries = (\[[\s\S]*?\])\n\nconst localeCatalogs/)?.[1]
  if (!block) throw new Error('Could not parse esEntries')
  return vm.runInNewContext(block)
}

function findDuplicateKeys(entries) {
  const seen = new Map()
  const dups = []
  entries.forEach(([en], index) => {
    if (seen.has(en)) dups.push({ key: en, firstIndex: seen.get(en), secondIndex: index })
    else seen.set(en, index)
  })
  return dups
}

function findUntranslated(entries, locale) {
  return entries.filter(
    ([en, tr]) => en === tr && !allowIdentical.has(en) && !allowIdenticalByLocale[locale]?.has(en)
  )
}

function findForbiddenAnglicisms(entries) {
  return entries.filter(([en, tr]) => en !== tr && forbiddenInTranslation.test(tr) && !forbiddenInTranslation.test(en))
}

function extractQuotedStrings(filePath) {
  const src = fs.readFileSync(filePath, 'utf8')
  const strings = new Set()
  const collectHtmlText = (fragment) => {
    const attributes = /\b(?:aria-label|alt|placeholder|title)="([^"]+)"/g
    let match
    while ((match = attributes.exec(fragment))) strings.add(match[1].trim())

    const textNodes = />([^<>]+)</g
    while ((match = textNodes.exec(fragment))) {
      const value = match[1].replace(/\s+/g, ' ').trim()
      if (value && !value.includes('${')) strings.add(value)
    }
  }
  const visit = (node) => {
    if (!node || typeof node !== 'object') return
    if (node.type === 'Literal' && typeof node.value === 'string' && !node.value.includes('<')) {
      strings.add(node.value.trim())
    }
    if (node.type === 'TemplateLiteral') {
      node.quasis.forEach((part) => collectHtmlText(part.value.cooked || ''))
    }
    Object.values(node).forEach((value) => {
      if (Array.isArray(value)) value.forEach(visit)
      else if (value && typeof value === 'object') visit(value)
    })
  }
  visit(parseAst(src))
  return [...strings]
}

function isTranslatableCandidate(s) {
  if (allowIdentical.has(s) || sourceLocaleLiterals.has(s)) return false
  if (codeLikePattern.test(s)) return false
  if (s.split(' ').length < 2) return false
  if (!/[a-zA-Z]{3,}/.test(s)) return false
  return true
}

const codeLikePattern = /^(?:#|\.|\[)|\b(btn|section|grid|chip|noopener|noreferrer|required>|option value|const |incoming compact|outgoing|daily work|daily queue|aria-|data-)\b|\|\||=>/i

function report(title, items, formatter = (x) => x) {
  const reportLimit = process.env.AUDIT_ALL === '1' ? items.length : 25
  console.log(`\n## ${title} (${items.length})`)
  if (!items.length) {
    console.log('  OK')
    return false
  }
  for (const item of items.slice(0, reportLimit)) {
    console.log(`  - ${formatter(item)}`)
  }
  if (items.length > reportLimit) console.log(`  … and ${items.length - reportLimit} more`)
  return true
}

const esEntries = loadEsEntries()
const { ptEntries } = await import('../src/i18n/pt-entries.js')

let failed = false
if (report('ES duplicate keys', findDuplicateKeys(esEntries), (d) => `${d.key.slice(0, 80)}`)) failed = true
if (report('PT duplicate keys', findDuplicateKeys(ptEntries), (d) => `${d.key.slice(0, 80)}`)) failed = true
if (report('PT untranslated', findUntranslated(ptEntries, 'pt'), ([en]) => en.slice(0, 90))) failed = true
if (report('ES untranslated', findUntranslated(esEntries, 'es'), ([en]) => en.slice(0, 90))) failed = true
if (report('ES forbidden anglicisms in translation', findForbiddenAnglicisms(esEntries), ([en, tr]) => `${en.slice(0, 40)} → ${tr.slice(0, 60)}`)) failed = true
if (report('PT Spanish bleed in translation', findSpanishBleedInPt(ptEntries), ([en, tr]) => `${en.slice(0, 40)} → ${tr.slice(0, 60)}`)) failed = true

const esKeys = new Set(esEntries.map(([en]) => en))
const ptKeys = new Set(ptEntries.map(([en]) => en))
const appStrings = extractQuotedStrings(path.join(root, 'src/site-app.js'))
const missingEs = appStrings.filter((s) => isTranslatableCandidate(s) && !esKeys.has(s))
const missingPt = appStrings.filter((s) => isTranslatableCandidate(s) && !ptKeys.has(s))
if (report('Sample site-app strings missing ES (heuristic)', missingEs, (s) => s.slice(0, 90))) failed = true
if (report('Sample site-app strings missing PT (heuristic)', missingPt, (s) => s.slice(0, 90))) failed = true

console.log(`\nCatalog sizes: ES ${esEntries.length}, PT ${ptEntries.length}`)
process.exit(failed ? 1 : 0)
