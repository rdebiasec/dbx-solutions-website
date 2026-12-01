export function contactPrivacyNoticeHtml(privacyHref, termsHref, locale = 'en') {
  const notice =
    locale === 'es'
      ? `Al enviar este formulario, aceptas que DBX Solutions (DBX Solutions LLC / DBX Solutions SAS) procese tu información para responder a tu solicitud, según se describe en nuestra <a href="${privacyHref}">Política de Privacidad</a> y nuestros <a href="${termsHref}">Términos y Condiciones</a>. El consentimiento de SMS aplica únicamente si proporcionas un número de teléfono y lo autorizas.`
      : locale === 'pt'
        ? `Ao enviar este formulário, você concorda que a DBX Solutions (DBX Solutions LLC / DBX Solutions SAS) processe suas informações para responder à sua solicitação, conforme descrito em nossa <a href="${privacyHref}">Política de Privacidade</a> e nossos <a href="${termsHref}">Termos e Condições</a>. O consentimento de SMS se aplica somente se você informar um número de telefone e autorizar.`
        : `By submitting this form, you agree that DBX Solutions (DBX Solutions LLC / DBX Solutions SAS) may process your information to respond to your request, as described in our <a href="${privacyHref}">Privacy Policy</a> and <a href="${termsHref}">Terms &amp; Conditions</a>. SMS consent applies only if you provide a phone number and opt in.`
  return `<p class="contact-privacy-notice" data-no-translate="true">${notice}</p>`
}

/**
 * Canonical SMS opt-in checkbox label (English) — must match Privacy Policy, SMS Terms, and policies.
 * Links inserted on "Privacy Policy" and "SMS Terms" only.
 */
export function smsConsentCheckboxHtml(privacyHref, smsHref, consentErrorText, locale = 'en') {
  const label =
    locale === 'es'
      ? `Al marcar esta casilla, usted otorga consentimiento expreso previo por escrito para recibir mensajes de texto automatizados de DBX Solutions (DBX Solutions LLC / DBX Solutions SAS) relacionados con citas, servicios y soporte. La frecuencia de mensajes varía. Pueden aplicar tarifas de mensajes y datos. El consentimiento no es condición de compra. Responda STOP para cancelar y HELP para ayuda. Consulte la <a href="${privacyHref}">Política de Privacidad</a> y los <a href="${smsHref}">Términos de SMS</a>.`
      : locale === 'pt'
        ? `Ao marcar esta caixa, você fornece consentimento prévio expresso por escrito para receber mensagens de texto automatizadas da DBX Solutions (DBX Solutions LLC / DBX Solutions SAS) relacionadas a consultas, serviços e suporte. A frequência de mensagens varia. Tarifas de mensagens e dados podem ser aplicadas. O consentimento não é condição de compra. Responda STOP para cancelar e HELP para ajuda. Consulte a <a href="${privacyHref}">Política de Privacidade</a> e os <a href="${smsHref}">Termos de SMS</a>.`
        : `By checking this box, you provide prior express written consent to receive automated text messages from DBX Solutions (DBX Solutions LLC / DBX Solutions SAS) related to appointments, services, and support. Message frequency varies. Message and data rates may apply. Consent is not a condition of purchase. Reply STOP to opt out and HELP for help. See <a href="${privacyHref}">Privacy Policy</a> and <a href="${smsHref}">SMS Terms</a>.`
  const errorText =
    locale === 'es'
      ? 'Confirme las preferencias de consentimiento SMS antes de enviar.'
      : locale === 'pt'
        ? 'Confirme as preferências de consentimento SMS antes de enviar.'
        : consentErrorText

  return `
    <div class="sms-consent-wrap" data-no-translate="true">
      <label class="sms-consent" for="lead-sms-consent">
        <input type="checkbox" name="sms_consent" id="lead-sms-consent" />
        <span>${label}</span>
      </label>
      <p id="lead-sms-consent-error" class="field-error" role="alert" hidden>${errorText}</p>
    </div>
  `
}
