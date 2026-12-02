const CONSENT_STORAGE_KEY = 'dbx-site-experience-consent-v1'
const ALLOW = 'allow'
const ESSENTIAL = 'essential'

export function hasGpcSignal() {
  return typeof navigator !== 'undefined' && navigator.globalPrivacyControl === true
}

function readConsent() {
  try {
    const value = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (value === ALLOW || value === ESSENTIAL) return value
    return hasGpcSignal() ? ESSENTIAL : null
  } catch {
    return hasGpcSignal() ? ESSENTIAL : null
  }
}

function writeConsent(value) {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, value)
  } catch {
    // The preference remains valid for this page even if storage is unavailable.
  }
}

export function hasExperienceConsent() {
  return readConsent() === ALLOW
}

export function renderConsentBanner(privacyHref = '/privacy-policy/') {
  const gpcActive = hasGpcSignal()
  const hasChoice = readConsent() !== null
  return `
    <div class="consent-control" data-consent-control>
      <button class="consent-reopen" type="button" data-consent-reopen ${hasChoice ? '' : 'hidden'}>Privacy choices</button>
      <section class="consent-banner" role="dialog" aria-modal="false" aria-labelledby="consent-title" data-consent-banner ${hasChoice ? 'hidden' : ''}>
        <div>
          <strong id="consent-title">Your privacy choices</strong>
          <p>Essential site features work without optional tools. You can allow chat and anonymous behavior measurement, or continue with essential features only.</p>
          ${gpcActive ? '<p class="consent-gpc-note">Global Privacy Control (GPC) signal detected — optional tools are off by default.</p>' : ''}
          <a href="${privacyHref}">Read the Privacy Policy</a>
        </div>
        <div class="consent-actions">
          <button class="btn btn-secondary" type="button" data-consent-essential>Essential only</button>
          <button class="btn btn-primary" type="button" data-consent-allow>Allow chat and measurement</button>
        </div>
      </section>
    </div>
  `
}

export function bindConsentControls({ onExperienceAllowed } = {}) {
  const root = document.querySelector('[data-consent-control]')
  const banner = root?.querySelector('[data-consent-banner]')
  const reopen = root?.querySelector('[data-consent-reopen]')
  const essential = root?.querySelector('[data-consent-essential]')
  if (!root || !banner || !reopen) return

  if (!banner.hidden) requestAnimationFrame(() => essential?.focus())

  reopen.addEventListener('click', () => {
    banner.hidden = false
    reopen.hidden = true
    essential?.focus()
  })

  root.querySelector('[data-consent-allow]')?.addEventListener('click', () => {
    writeConsent(ALLOW)
    banner.hidden = true
    reopen.hidden = false
    reopen.focus()
    onExperienceAllowed?.()
  })

  root.querySelector('[data-consent-essential]')?.addEventListener('click', () => {
    const needsReload = hasExperienceConsent()
    writeConsent(ESSENTIAL)
    if (needsReload) {
      window.location.reload()
      return
    }
    banner.hidden = true
    reopen.hidden = false
    reopen.focus()
  })
}

export function trackEvent(eventName, parameters = {}) {
  if (!hasExperienceConsent()) return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: eventName, ...parameters })
}
