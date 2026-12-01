import {
  COMPANY_CO_LEGAL_NAME,
  COMPANY_LEGAL_NAME,
  LEGAL_VERSION,
  getLegalEffectiveDate,
  href,
  legalContactBlockHtml
} from '../constants.js'

export default function smsEn() {
  const privacyHref = href('privacy-policy/')
  const termsHref = href('terms-of-service/')

  return `
    <h1>SMS Terms</h1>
    <p class="legal-effective"><strong>Effective Date: ${getLegalEffectiveDate('en')} · Version ${LEGAL_VERSION}</strong></p>
    <p>These SMS Terms describe how <strong>${COMPANY_LEGAL_NAME}</strong> (Florida, United States) and, where applicable to Colombian operations, <strong>${COMPANY_CO_LEGAL_NAME}</strong> ("DBX Solutions," "we," "our," or "us") communicate by <strong>automated text messages</strong> regarding business inquiries, appointments, and services.</p>

    <h2>1. Program Description</h2>
    <p>If you provide your mobile number and opt in where required, you may receive SMS messages from DBX Solutions related to your business interaction with us, including:</p>
    <ul>
      <li>appointment reminders;</li>
      <li>consultation or demo coordination;</li>
      <li>support communications;</li>
      <li>updates regarding contracted services.</li>
    </ul>
    <p>We do not send unsolicited messages and do not use purchased, rented, or third-party contact lists.</p>

    <h2>2. Opt-In and Consent</h2>
    <p>By checking the separate SMS consent checkbox on our website (or otherwise affirming consent through an authorized channel), you provide <strong>prior express written consent</strong> under the U.S. <em>Telephone Consumer Protection Act</em> (TCPA, 47 U.S.C. § 227 / 47 C.F.R. § 64.1200) and the <em>Florida Telephone Solicitation Act</em> (FTSA, Fla. Stat. § 501.059) to receive <strong>automated text messages</strong> from DBX Solutions at the number provided. Electronic confirmation satisfies the writing requirement under the U.S. <em>E-SIGN Act</em> (15 U.S.C. § 7001) and the <em>Florida UETA</em> (Fla. Stat. § 668.50).</p>
    <p>In <strong>Colombia</strong>, SMS communications observe prior, express, and informed authorization under <strong>Law 1581 of 2012</strong> as well as authorized channels, contact windows, and National Do-Not-Call Registry (RNE) exclusions under <strong>Law 2300 of 2023</strong> where applicable.</p>
    <p>SMS consent is optional and <strong>is not a condition of purchase</strong> or commercial support.</p>

    <h2>3. Message Frequency</h2>
    <p>Message frequency varies based on your interaction with us, scheduled consultations, and any active service engagement.</p>

    <h2>4. Message and Data Rates</h2>
    <p>Message and data rates may apply according to your wireless carrier plan. DBX Solutions is not responsible for carrier charges.</p>

    <h2>5. Opt-Out</h2>
    <p>You may opt out of SMS messages at any time by replying <strong>STOP</strong> to any message, or via any other reasonable revocation method recognized by applicable law. After opting out, you may receive one final confirmation message.</p>

    <h2>6. Help and Support</h2>
    <p>For assistance, reply <strong>HELP</strong> to any message or contact us directly:</p>
    ${legalContactBlockHtml('en')}

    <h2>7. Third-Party Providers and Carriers</h2>
    <p>SMS delivery relies on third-party service providers and wireless carriers. Carriers are not liable for delayed or undelivered messages, and DBX Solutions is not responsible for transmission failures attributable solely to carrier networks.</p>

    <h2>8. Privacy and Related Terms</h2>
    <p>Information processed in connection with SMS communications is handled under our <a href="${privacyHref}">Privacy Policy</a> and <a href="${termsHref}">Terms and Conditions</a>. <strong>We do not share mobile information with third parties or affiliates for their own marketing or promotional purposes.</strong></p>

    <h2>9. Changes to These Terms</h2>
    <p>We may update these SMS Terms periodically by posting the revised Effective Date and version on this page.</p>
  `
}
