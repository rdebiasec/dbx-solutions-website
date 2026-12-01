import { href } from './constants.js'
import { initIntercom } from '../intercom.js'
import { bindConsentControls, hasExperienceConsent, renderConsentBanner, trackEvent } from '../consent.js'
import { getLocale, setLocale, renderLangToggle, getHtmlLang, translateHtml } from '../i18n-runtime.js'
import { getLegalArticle } from './get-article.js'
import { setLegalMeta } from './set-legal-meta.js'

const NAV = [
  { hash: 'services/', key: 'services' },
  { hash: 'solutions/', key: 'solutions' },
  { hash: 'industries/', key: 'industries' },
  { hash: '#como-empezamos', key: 'process' },
  { hash: '#tecnologia', key: 'trust' },
  { hash: 'contact/', key: 'contact' }
]

const legalI18n = {
  en: {
    solutions: 'Solutions',
    services: 'Services',
    industries: 'Industries',
    process: 'How we start',
    trust: 'Trust',
    contact: 'Contact',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    sms: 'SMS Terms',
    dataHandling: 'Data Handling Notice',
    responsibleAi: 'Responsible AI Policy',
    securityRoadmap: 'Security Roadmap',
    backHome: '← Back to home',
    toggleNav: 'Toggle navigation'
  },
  es: {
    solutions: 'Soluciones',
    services: 'Servicios',
    industries: 'Industrias',
    process: 'Cómo empezamos',
    trust: 'Confianza',
    contact: 'Contacto',
    privacy: 'Política de Privacidad',
    terms: 'Términos y Condiciones',
    sms: 'Términos de SMS',
    dataHandling: 'Aviso sobre manejo de datos',
    responsibleAi: 'Política de IA responsable',
    securityRoadmap: 'Hoja de ruta de seguridad',
    backHome: '← Volver al inicio',
    toggleNav: 'Alternar navegación'
  },
  pt: {
    solutions: 'Soluções',
    services: 'Serviços',
    industries: 'Indústrias',
    process: 'Como começamos',
    trust: 'Confiança',
    contact: 'Contato',
    privacy: 'Política de Privacidade',
    terms: 'Termos e Condições',
    sms: 'Termos de SMS',
    dataHandling: 'Aviso sobre Tratamento de Dados',
    responsibleAi: 'Política de IA Responsável',
    securityRoadmap: 'Roteiro de Segurança',
    backHome: '← Voltar ao início',
    toggleNav: 'Alternar navegação'
  }
}

function t(locale, key) {
  return legalI18n[locale]?.[key] ?? legalI18n.en[key] ?? key
}

function renderLegalHeader(locale) {
  const home = href('')
  return `
    <header>
      <div class="header-top">
        <a href="${home}" class="logo" aria-label="DBX Solutions"><img src="${href('logo.png')}" alt="DBX Solutions" width="120" height="40" /></a>
        <nav id="primary-nav" aria-label="Primary">
          ${NAV.map((item) => `<a href="${item.hash.startsWith('#') ? `${home}${item.hash}` : href(item.hash)}">${t(locale, item.key)}</a>`).join('')}
        </nav>
        <div class="header-actions">
          ${renderLangToggle(locale)}
        </div>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
          <span class="sr-only">${t(locale, 'toggleNav')}</span>
          <span class="nav-toggle-bar"></span>
          <span class="nav-toggle-bar"></span>
          <span class="nav-toggle-bar"></span>
        </button>
      </div>
    </header>
  `
}

function renderLegalChromeFooter(activePage, locale) {
  const p = href('privacy-policy/')
  const tUrl = href('terms-of-service/')
  const s = href('sms-terms/')
  const d = href('data-handling-notice/')
  const r = href('responsible-ai-policy/')
  const sec = href('security-roadmap/')
  return `
    <footer class="legal-doc-footer">
      <nav class="footer-legal" aria-label="Legal">
        <a href="${p}" ${activePage === 'privacy' ? 'aria-current="page"' : ''}>${t(locale, 'privacy')}</a>
        <a href="${tUrl}" ${activePage === 'terms' ? 'aria-current="page"' : ''}>${t(locale, 'terms')}</a>
        <a href="${s}" ${activePage === 'sms' ? 'aria-current="page"' : ''}>${t(locale, 'sms')}</a>
        <a href="${d}">${t(locale, 'dataHandling')}</a>
        <a href="${r}">${t(locale, 'responsibleAi')}</a>
        <a href="${sec}">${t(locale, 'securityRoadmap')}</a>
      </nav>
      <p class="legal-back-home"><a href="${href('')}">${t(locale, 'backHome')}</a></p>
    </footer>
  `
}

function bindMobileNav() {
  const navToggle = document.querySelector('.nav-toggle')
  const navElement = document.querySelector('header nav')
  const closeNav = () => {
    document.body.classList.remove('nav-open')
    navToggle?.setAttribute('aria-expanded', 'false')
  }
  navToggle?.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('nav-open')
    navToggle.setAttribute('aria-expanded', String(isOpen))
  })
  navElement?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.matchMedia('(max-width: 900px)').matches) closeNav()
    })
  })
}

function bindLegalLocaleToggle(type, activePage) {
  document.querySelectorAll('.lang-toggle-btn').forEach((button) => {
    button.addEventListener('click', (event) => {
      const locale = event.currentTarget.dataset.locale
      if (!locale) return
      const previousLocale = getLocale()
      setLocale(locale)
      try { localStorage.setItem('dbx-lang', locale) } catch {}
      trackEvent('language_select', { from: previousLocale, to: locale, page: activePage })
      mountLegalPage({ activePage, type })
    })
  })
}

function renderLegalPage(activePage, type) {
  const locale = getLocale()
  setLegalMeta(type, locale)
  document.documentElement.lang = getHtmlLang(locale)

  const root = document.getElementById('legal-root')
  if (!root) return

  root.innerHTML = `
    <div class="wrapper legal-doc">
      ${renderLegalHeader(locale)}
      <main class="legal-main">
        <article class="legal-page">
          ${getLegalArticle(type, locale)}
        </article>
        ${renderLegalChromeFooter(activePage, locale)}
      </main>
      ${translateHtml(renderConsentBanner(href('privacy-policy/')), locale)}
    </div>
  `

  bindMobileNav()
  bindLegalLocaleToggle(type, activePage)
  bindConsentControls({ onExperienceAllowed: initIntercom })
  if (hasExperienceConsent()) initIntercom()
}

/**
 * @param {{ activePage: 'privacy' | 'terms' | 'sms', type: 'privacy' | 'terms' | 'sms' }} opts
 */
export function mountLegalPage(opts) {
  renderLegalPage(opts.activePage, opts.type)
}
