/* Not-found page (404.html): English is in the markup; this swaps in ES/PT.
   Language order matches the homepage: saved preference, then browser languages. */
const copy = {
  es: {
    title: 'Página no encontrada | DBX Solutions',
    home: 'DBX Solutions, inicio',
    tag: 'Error 404',
    heading: 'No encontramos esa página',
    text: 'Es posible que el enlace esté desactualizado o que la dirección tenga un error. Puedes empezar de nuevo desde el inicio.',
    cta: 'Volver al inicio'
  },
  pt: {
    title: 'Página não encontrada | DBX Solutions',
    home: 'DBX Solutions, início',
    tag: 'Erro 404',
    heading: 'Não encontramos essa página',
    text: 'O link pode estar desatualizado ou o endereço pode ter um erro de digitação. Você pode recomeçar pela página inicial.',
    cta: 'Voltar para a página inicial'
  }
}
const supported = ['en', 'es', 'pt']
const htmlLang = { en: 'en', es: 'es', pt: 'pt-BR' }

function pickLocale() {
  try {
    const saved = localStorage.getItem('dbx-lang') || localStorage.getItem('dbx-locale')
    if (supported.includes(saved)) return saved
  } catch {
    // Storage can be blocked in strict privacy modes; fall back to the browser language.
  }
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const entry of preferred) {
    const code = String(entry || '').toLowerCase().split('-')[0]
    if (supported.includes(code)) return code
  }
  return 'en'
}

const locale = pickLocale()
const strings = copy[locale]
if (strings) {
  document.documentElement.lang = htmlLang[locale]
  document.title = strings.title
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = strings[el.dataset.i18n]
    if (value) el.textContent = value
  })
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const value = strings[el.dataset.i18nAria]
    if (value) el.setAttribute('aria-label', value)
  })
}
