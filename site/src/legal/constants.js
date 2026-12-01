/** Canonical legal / business facts — single source of truth (USA/Florida + Colombia) */
export const LEGAL_EFFECTIVE_DATE = 'November 29, 2026'
export const LEGAL_EFFECTIVE_DATES = {
  en: 'November 29, 2026',
  es: '29 de noviembre de 2026',
  pt: '29 de novembro de 2026'
}
export const LEGAL_VERSION = '2.0'

export function getLegalEffectiveDate(locale = 'en') {
  return LEGAL_EFFECTIVE_DATES[locale] ?? LEGAL_EFFECTIVE_DATES.en
}

export const COMPANY_LEGAL_NAME = 'DBX Solutions LLC'
export const COMPANY_US_REG = 'L21000443641'
export const COMPANY_US_ADDRESS = '255 Orange Avenue, Suite 104 #2098, Orlando, FL 32801, United States'
export const CONTACT_EMAIL = 'contact@dbx-solutions.com'
/** Display format; same E.164 as +13212874509 */
export const CONTACT_PHONE_DISPLAY = '+1 321 287 4509'

export const COMPANY_CO_LEGAL_NAME = 'DBX Solutions SAS'
export const COMPANY_CO_NIT = '902028093-9'
export const COMPANY_CO_ADDRESS = 'Calle 118 #18B-27, oficina 311, Bogotá D.C., 110111, Colombia'
export const COMPANY_CO_EMAIL = 'sales@dbx-solutions.com'
export const COMPANY_CO_PHONE_DISPLAY = '+57 318 292 3538'

export const PRIVACY_EMAIL = 'privacidad@dbx-solutions.com'
export const COMPLIANCE_EMAIL = 'cumplimiento@dbx-solutions.com'

export const SITE_URL = 'https://dbx-solutions.com'

/** Base path for router-less deploys (GitHub Pages subpath or `/`) */
export function baseUrl() {
  const b = import.meta.env.BASE_URL || '/'
  return b.endsWith('/') ? b : `${b}/`
}

export function href(path) {
  const root = baseUrl()
  const clean = path.startsWith('/') ? path.slice(1) : path
  return `${root}${clean}`
}

/** Shared dual-entity Contact block for legal pages (USA/Florida & Colombia) */
export function legalContactBlockHtml(locale = 'en') {
  const labels = {
    en: {
      usReg: 'Florida LLC · Registration',
      coReg: 'Colombia · NIT',
      judicial: 'Judicial notifications (Colombia):',
      privacyHeading: 'Privacy & Compliance:',
      privacyLabel: 'Data rights & privacy',
      incidentsLabel: 'Compliance & security incidents'
    },
    es: {
      usReg: 'Florida, EE. UU. · Registro',
      coReg: 'Colombia · NIT',
      judicial: 'Notificaciones judiciales (Colombia):',
      privacyHeading: 'Privacidad y Cumplimiento:',
      privacyLabel: 'Derechos y privacidad',
      incidentsLabel: 'Cumplimiento e incidentes de seguridad'
    },
    pt: {
      usReg: 'Flórida, EUA · Registro',
      coReg: 'Colômbia · NIT',
      judicial: 'Notificações judiciais (Colômbia):',
      privacyHeading: 'Privacidade e Compliance:',
      privacyLabel: 'Direitos e privacidade',
      incidentsLabel: 'Compliance e incidentes de segurança'
    }
  }
  const l = labels[locale] ?? labels.en

  return `
    <div class="legal-contact-block">
      <p>
        <strong>${COMPANY_LEGAL_NAME}</strong> (${l.usReg} ${COMPANY_US_REG})<br />
        ${COMPANY_US_ADDRESS}<br />
        <a href="${SITE_URL}">${SITE_URL}</a> · <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> · <a href="tel:+13212874509">${CONTACT_PHONE_DISPLAY}</a>
      </p>
      <p>
        <strong>${COMPANY_CO_LEGAL_NAME}</strong> (${l.coReg} ${COMPANY_CO_NIT})<br />
        ${COMPANY_CO_ADDRESS}<br />
        ${l.judicial} ${COMPANY_CO_ADDRESS}<br />
        <a href="mailto:${COMPANY_CO_EMAIL}">${COMPANY_CO_EMAIL}</a> · <a href="tel:+573182923538">${COMPANY_CO_PHONE_DISPLAY}</a>
      </p>
      <p>
        <strong>${l.privacyHeading}</strong><br />
        ${l.privacyLabel}: <a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a><br />
        ${l.incidentsLabel}: <a href="mailto:${COMPLIANCE_EMAIL}">${COMPLIANCE_EMAIL}</a>
      </p>
    </div>
  `
}
