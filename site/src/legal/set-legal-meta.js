import { getHtmlLang, updateHreflang } from '../i18n-runtime.js'

const legalPaths = {
  privacy: 'privacy-policy/',
  terms: 'terms-of-service/',
  sms: 'sms-terms/'
}

const metaByType = {
  privacy: {
    en: {
      title: 'Privacy Policy & Personal Data Processing | DBX Solutions',
      description:
        'Privacy Policy and Personal Data Processing for DBX Solutions LLC (Florida, USA) and DBX Solutions SAS (Colombia). Covers U.S./Florida laws, Colombia Law 1581 of 2012, AI data handling, SMS, and your rights.'
    },
    es: {
      title: 'Política de Privacidad y Tratamiento de Datos Personales | DBX Solutions',
      description:
        'Política de Privacidad y Tratamiento de Datos Personales de DBX Solutions LLC (Florida, EE. UU.) y DBX Solutions SAS (Colombia). Ley 1581 de 2012, normativa de Florida/EE. UU., IA, SMS y derechos de los titulares.'
    },
    pt: {
      title: 'Política de Privacidade e Tratamento de Dados Pessoais | DBX Solutions',
      description:
        'Política de Privacidade e Tratamento de Dados Pessoais da DBX Solutions LLC (Flórida, EUA) e DBX Solutions SAS (Colômbia). Normas dos EUA/Flórida, Lei 1581 da Colômbia, IA, SMS e seus direitos.'
    }
  },
  terms: {
    en: {
      title: 'Terms and Conditions of Website Use & Services | DBX Solutions',
      description:
        'Terms and Conditions for dbx-solutions.com and enterprise AI services of DBX Solutions LLC (Florida, USA) and DBX Solutions SAS (Colombia). Includes AI limitations, IP, consumer protections, and governing law.'
    },
    es: {
      title: 'Términos y Condiciones de Uso del Sitio Web y Servicios | DBX Solutions',
      description:
        'Términos y Condiciones de uso de dbx-solutions.com y servicios empresariales de IA de DBX Solutions LLC (Florida, EE. UU.) y DBX Solutions SAS (Colombia). Incluye IA, propiedad intelectual, consumo y ley aplicable.'
    },
    pt: {
      title: 'Termos e Condições de Uso do Site e Prestação de Serviços | DBX Solutions',
      description:
        'Termos e Condições de uso de dbx-solutions.com e serviços empresariais de IA da DBX Solutions LLC (Flórida, EUA) e DBX Solutions SAS (Colômbia). Inclui IA, propriedade intelectual e lei aplicável.'
    }
  },
  sms: {
    en: {
      title: 'SMS Terms | DBX Solutions',
      description:
        'SMS Terms for DBX Solutions LLC (Florida, USA) and DBX Solutions SAS (Colombia). Automated text messages, TCPA, Florida FTSA, Colombia Law 2300, opt-in, STOP/HELP, and carrier disclaimers.'
    },
    es: {
      title: 'Términos de SMS | DBX Solutions',
      description:
        'Términos de SMS de DBX Solutions LLC (Florida, EE. UU.) y DBX Solutions SAS (Colombia). Mensajes de texto automatizados, TCPA, FTSA de Florida, Ley 2300 de Colombia, STOP/HELP y avisos de operadores.'
    },
    pt: {
      title: 'Termos de SMS | DBX Solutions',
      description:
        'Termos de SMS da DBX Solutions LLC (Flórida, EUA) e DBX Solutions SAS (Colômbia). Mensagens de texto automatizadas, consentimento, opt-in, STOP/HELP e avisos de operadoras.'
    }
  }
}

/**
 * @param {'privacy' | 'terms' | 'sms'} type
 * @param {'en' | 'es' | 'pt'} locale
 */
export function setLegalMeta(type, locale) {
  const meta = metaByType[type]?.[locale] ?? metaByType[type]?.en
  if (!meta) return

  document.title = meta.title
  document.documentElement.lang = getHtmlLang(locale)

  const description = document.querySelector('meta[name="description"]')
  if (description) description.setAttribute('content', meta.description)
  updateHreflang(legalPaths[type] || '')
}
