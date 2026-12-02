import {
  COMPANY_CO_ADDRESS,
  COMPANY_CO_EMAIL,
  COMPANY_CO_LEGAL_NAME,
  COMPANY_CO_NIT,
  COMPANY_CO_PHONE_DISPLAY,
  COMPANY_LEGAL_NAME,
  COMPANY_US_ADDRESS,
  COMPANY_US_REG,
  COMPLIANCE_EMAIL,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  LEGAL_VERSION,
  PRIVACY_EMAIL,
  SITE_URL,
  getLegalEffectiveDate,
  href,
  legalContactBlockHtml
} from '../constants.js'

export default function privacyEn() {
  const termsHref = href('terms-of-service/')
  const smsHref = href('sms-terms/')
  const dataHref = href('data-handling-notice/')

  return `
    <h1>Privacy Policy &amp; Personal Data Processing</h1>
    <p class="legal-effective"><strong>Effective Date: ${getLegalEffectiveDate('en')} · Version ${LEGAL_VERSION}</strong></p>
    <p>This policy explains how personal information is processed in connection with the DBX Solutions website, commercial inquiries, and consulting, implementation, configuration, and enterprise AI automation relationships.</p>

    <h2>1. Identification of the Data Controller</h2>
    <p><strong>${COMPANY_LEGAL_NAME}</strong> operates <a href="${SITE_URL}">${SITE_URL}/</a> and acts as the controller of personal data collected through the website. It is a Florida limited liability company, Registration No. <strong>${COMPANY_US_REG}</strong>, with its principal address at ${COMPANY_US_ADDRESS}. Its contact channels are <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> and <a href="tel:+13212874509">${CONTACT_PHONE_DISPLAY}</a>.</p>
    <p><strong>${COMPANY_CO_LEGAL_NAME}</strong>, Tax ID (NIT) <strong>${COMPANY_CO_NIT}</strong>, is DBX Solutions' Colombian entity, located at ${COMPANY_CO_ADDRESS} (also its address for judicial notifications). Its commercial contact channels are <a href="mailto:${COMPANY_CO_EMAIL}">${COMPANY_CO_EMAIL}</a> and <a href="tel:+573182923538">${COMPANY_CO_PHONE_DISPLAY}</a>.</p>
    <p>Whichever DBX entity determines the purposes and means of processing acts as the <strong>data controller</strong>. When a DBX entity processes personal data solely on behalf of a business client under documented instructions, it acts as a <strong>data processor</strong> (<em>encargado</em>) governed by the applicable service agreement and Data Processing Agreement (DPA).</p>

    <h2>2. Scope and Territory</h2>
    <p>This policy covers browsing on <a href="${SITE_URL}">${SITE_URL}/</a>, individuals who contact us, and contacts of business clients and vendors. The website provides information about our services, facilitates inquiries, and allows scheduling consultations. Data processed within a contracted client project is additionally governed by project-specific notices and agreements, including our <a href="${dataHref}">Data Handling Notice</a>.</p>
    <p>DBX Solutions operates in the <strong>United States</strong> and <strong>Colombia</strong>. Under our commercial structure, ${COMPANY_CO_LEGAL_NAME} contracts and invoices its Colombian operations and ${COMPANY_LEGAL_NAME} documents its engagements with U.S. clients. Each proposal, statement of work, or contract identifies the contracting entity and each party's role regarding personal data.</p>
    <p>Colombian requirements (including Law 1581 of 2012 and its implementing regulations), U.S. federal laws, and U.S. state laws (including Florida and other states where applicable) apply based on actual operations, covered individuals or data, and statutory thresholds. Registration of ${COMPANY_LEGAL_NAME} in Florida does not by itself trigger every state privacy statute, but individuals always retain all mandatory non-waivable rights provided by the laws applicable to them.</p>

    <h2>3. Personal Information Collected</h2>
    <p>We may collect or receive the following categories of information:</p>
    <ul>
      <li><strong>Forms and direct inquiries:</strong> name, company, work email, phone or WhatsApp number, selected workflow needs, and message contents. Forms on this website prepare an email in your email application (<code>mailto:</code>) and do not write submissions to a web-server database; DBX receives your inquiry only when you choose to send that email or message us directly.</li>
      <li><strong>Scheduling, chat, and SMS:</strong> the website links to Google Calendar for appointment booking, offers Intercom live chat (loaded only after you allow optional tools via the privacy control), and provides a separate, optional SMS consent checkbox on the website forms (homepage and contact page) whose preference is included in the prepared inquiry.</li>
      <li><strong>Business relationships:</strong> details of authorized representatives, technical, commercial, support, and billing contacts under proposals or contracts.</li>
      <li><strong>Technical and browsing records:</strong> depending on the channel and your consent preferences, IP address, device and browser type, pages visited, timestamps, and security events needed to operate and protect the site.</li>
    </ul>
    <p>This website does not process online payments and does not offer user account registration.</p>

    <h2>4. Sources of Data</h2>
    <p>Data may come directly from the individual contacting DBX, the organization they represent, a business client providing data under documented instructions, or systems and channels integrated into a contracted service. DBX conducts outreach from its own sources and <strong>does not buy, rent, or use third-party lists</strong> to prospect new clients. If another data source is needed for a client engagement, its origin, permitted purpose, and terms are verified beforehand.</p>

    <h2>5. Purposes of Processing</h2>
    <p>We process personal information to:</p>
    <ul>
      <li>respond to inquiries, schedule consultations, and evaluate project scope;</li>
      <li>prepare proposals, manage contractual relationships, and deliver technical and operational support;</li>
      <li>send service communications, appointment reminders, or replies via email, WhatsApp, or SMS, keeping service/support messages distinct from promotional communications;</li>
      <li>administer and safeguard the security, availability, and integrity of the website;</li>
      <li>comply with legal, accounting, and tax obligations and handle or defend claims.</li>
    </ul>
    <p>Where an optional purpose requires separate authorization or choice, it is requested separately. Before using personal information for a materially new purpose, we inform the individual and obtain any legally required authorization.</p>

    <h2>6. Legal Bases and Consents</h2>
    <p><strong>Colombia:</strong> where required under Law 1581 of 2012 and Decree 1074 of 2015, processing requires prior, express, and informed authorization from the data subject, retained for subsequent verification, except where a statutory exception applies (such as a legal mandate or competent authority order). Merely browsing the site does not constitute consent for marketing, sensitive data processing, or AI model training.</p>
    <p><strong>Commercial messaging and SMS:</strong> in Colombia, we honor authorized channels, contact windows, restrictions under Law 2300 of 2023, and National Do-Not-Call Registry (RNE) exclusions where applicable. In the United States, we observe applicable notice and consent rules under CAN-SPAM, the Telephone Consumer Protection Act (TCPA), the Florida Telephone Solicitation Act (FTSA, Fla. Stat. § 501.059), and the E-SIGN Act, including separate prior express written consent for automated SMS messages. You may opt out of SMS at any time by replying <strong>STOP</strong>, or request help by replying <strong>HELP</strong> (see <a href="${smsHref}">SMS Terms</a>).</p>

    <h2>7. Sensitive and Specially Protected Data</h2>
    <p>DBX public forms are intended for business inquiries. Please do not submit medical records, biometric data, personal financial credentials, or other sensitive or restricted information through public forms.</p>
    <p>If an enterprise project requires processing sensitive data, DBX and the client verify necessity, purpose, explicit authorization or statutory exception, and sector-specific security controls beforehand (including HIPAA and Business Associate Agreement evaluation where a U.S. covered entity is involved). In Colombia, when explicit authorization is sought for sensitive data, the individual is informed which data is sensitive, its purpose, and that providing it is <strong>optional</strong>; no activity is conditioned on supplying sensitive data. In the United States, applicable state or federal consent, use-limitation, and opt-out rules are verified per project.</p>

    <h2>8. Enterprise Client Data</h2>
    <p>Implementations may connect messaging channels (such as WhatsApp), CRMs, calendars, or support systems containing personal data of a client's customers or staff. Before enabling an integration, the project agreement specifies the contracting DBX entity, controller/processor roles, permitted instructions, required access permissions, processing locations, and rules governing logs, backups, and exports.</p>
    <p>When DBX processes data solely under a client's instructions, it acts as a processor under the service contract and DPA. If a data subject submits a request concerning data controlled by a DBX client, we forward the request to the client where appropriate and assist in fulfilling it without limiting our own legal obligations.</p>

    <h2>9. Artificial Intelligence Processing</h2>
    <p>In automation projects, AI tools may classify or summarize information and draft recommendations within the agreed scope, using prompts, conversation excerpts, working files, or client-authorized sources. Each project documents the provider, account, authorized inputs, access controls, processing region, and retention rules.</p>
    <p>Depending on the engagement, solutions may use enterprise APIs, external platforms under the client's account, or dedicated configurations, separating inputs, outputs, logs, history, and test environments and confirming each provider's data role before transmitting data.</p>
    <p><strong>No general-purpose training commitment:</strong> DBX does not use, and does not permit its providers to use, client data—including prompts, files, and conversations—to train, fine-tune, or improve general-purpose AI models. Before sending client data to an AI provider, DBX verifies the provider's contractual terms and configuration to ensure this exclusion; if compliance cannot be verified, the data is not sent to that tool.</p>
    <p><strong>Human oversight:</strong> whenever a decision may materially affect an individual, an authorized person reviews the case and makes the final decision. Each implementation defines escalation triggers, human review rules, and privacy-by-design / impact assessments where required (including Colombia SIC External Circular 002 of 2024).</p>

    <h2>10. Service Providers and Recipients</h2>
    <p>This website links to <strong>Google Calendar</strong> for scheduling and—only with your permission via the privacy control—loads <strong>Intercom</strong> for live chat. Web fonts are self-hosted directly from this site. Depending on the feature or engagement, hosting, email, messaging, storage, or AI infrastructure providers may participate under contractual confidentiality, security, rights-assistance, incident-notice, and deletion obligations.</p>
    <p><strong>DBX Solutions does not sell personal information</strong> and does not share mobile information with third parties or affiliates for their own marketing or promotional purposes. Operational site tools (such as chat) are used to support visitor communication, not targeted cross-context advertising. Information may also be disclosed if required by law or competent authority, to protect legal rights, or in a corporate reorganization with appropriate safeguards. Any transfer between ${COMPANY_LEGAL_NAME} and ${COMPANY_CO_LEGAL_NAME} requires a legitimate purpose and valid legal basis.</p>

    <h2>11. International Data Transfers and Transmissions</h2>
    <p>When a recipient determines its own purposes, it acts as another controller (international transfer); when it processes data solely on DBX's or a client's instructions, it acts as a processor (international transmission).</p>
    <p>For Colombia, under Article 26 of Law 1581 of 2012, Articles 2.2.2.25.5.1–2 of Decree 1074 of 2015, and Title V of the SIC Single Circular, international transfers require an adequate-protection destination (the United States is included on the SIC's list of adequate jurisdictions) or a valid statutory exception/mechanism. International transmissions to processors are governed by written data transmission agreements specifying scope, instructions, purposes, security, confidentiality, and subprocessor controls.</p>
    <p>Primary website and cloud infrastructure is hosted primarily in the United States, with remote operational support coordinated from the United States and Colombia subject to proportionate contractual and technical safeguards.</p>

    <h2>12. Storage and Retention</h2>
    <p>We retain personal information only as long as reasonably necessary to fulfill the stated purpose, manage business or contractual relationships, meet legal and tax obligations, and address or defend claims. Once the purpose is fulfilled, data is securely deleted or anonymized unless a legal retention duty or preservation order applies. Following a marketing opt-out, we may retain the minimum suppression record needed to honor that preference. Return and deletion of enterprise client data are additionally governed by each project's contract and DPA.</p>

    <h2>13. Information Security</h2>
    <p>We maintain administrative, technical, and organizational safeguards proportionate to the risk and sensitivity of the data to protect against unauthorized access, loss, alteration, or disclosure. Project-specific controls are documented in the applicable agreement or DPA. No method of Internet transmission or electronic storage is completely infallible, and we cannot guarantee absolute security.</p>

    <h2>14. Data Subject Rights</h2>
    <p><strong>Colombia (Law 1581 of 2012):</strong> you have the right to know, update, and rectify your personal data; request proof of authorization where applicable; be informed of how your data has been used; access your data free of charge under statutory conditions; revoke authorization and/or request deletion where applicable; and file complaints with the <strong>Superintendencia de Industria y Comercio (SIC)</strong> (<a href="https://www.sic.gov.co" target="_blank" rel="noopener noreferrer">www.sic.gov.co</a>) after first completing the inquiry or claim procedure with the controller or processor.</p>
    <p><strong>United States (Florida and applicable state laws):</strong> ${COMPANY_LEGAL_NAME}'s registration in Florida does not by itself trigger every state privacy statute (for example, the <em>Florida Digital Bill of Rights</em>, Fla. Stat. §§ 501.701–.722, applies only above specific revenue and activity thresholds). Where a U.S. state privacy law applies to your relationship with DBX—such as the <em>California Consumer Privacy Act</em> (CCPA/CPRA) or another state law—you may exercise the rights provided by that statute, including access, portability/copy, correction, deletion, opt-out of sale or targeted advertising (including valid signals such as Global Privacy Control where applicable), limitation of sensitive data uses where applicable, non-discrimination, and any statutory appeal process.</p>

    <h2>15. Inquiries, Claims, and Response Timelines</h2>
    <p>To request access, correction, deletion, revocation, or another privacy right, send your request describing the action sought and how to reach you using the channels in Section 21. We request only the identity or authority verification reasonably necessary.</p>
    <p><strong>Colombia procedure (Law 1581 of 2012):</strong></p>
    <ul>
      <li><strong>Inquiries (Consultas):</strong> answered within <strong>ten (10) business days</strong> from receipt. If more time is needed, we notify you before expiration of the reasons and the new response date, which will not exceed <strong>five (5) additional business days</strong>.</li>
      <li><strong>Claims (Reclamos):</strong> must include identification, a description of the facts, a contact address, and supporting documents. If incomplete, we request cure within <strong>five (5) days</strong> of receipt; if not cured within <strong>two (2) months</strong>, the claim is deemed withdrawn. If received by a non-competent party, it is transferred within <strong>two (2) business days</strong> with notice to the requester. Upon receiving a complete claim, a <em>"claim in progress"</em> (<em>reclamo en trámite</em>) legend is logged within <strong>two (2) business days</strong> until resolved. Complete claims are resolved within <strong>fifteen (15) business days</strong> from the day after receipt, extendable by up to <strong>eight (8) additional business days</strong> with prior notice of reasons and date.</li>
    </ul>
    <p><strong>United States procedure:</strong> we follow the timelines, verification standards, authorized-agent rules, extension notices, and appeal mechanisms required by the applicable state law (for example, under CCPA where applicable: acknowledgment within 10 business days, response within 45 calendar days with permitted extension upon notice, and opt-out/limitation execution within 15 business days).</p>

    <h2>16. Revocation and Deletion</h2>
    <p>In Colombia, you may revoke authorization and request deletion of your data unless a legal or contractual duty requires retention. For commercial communications, we provide channel opt-out mechanisms and keep only the minimum suppression record needed to honor your choice. For SMS, reply <strong>STOP</strong> to opt out, and other legally recognized revocation methods are respected. Deletion decisions are communicated to the requester and passed to relevant processors where applicable.</p>

    <h2>17. Cookies and Tracking Technologies</h2>
    <p>The homepage operates with essential functionality only (including saving your selected language in your browser) and does not load third-party chat or advertising scripts. Inner and legal pages provide a privacy preference control (<em>Privacy choices</em>) letting you choose between essential site features only or allowing optional Intercom chat and anonymous experience measurement; without your optional permission, Intercom is not loaded. You may update your preferences at any time via the site control or your browser settings. Our privacy control automatically detects and honors Global Privacy Control (GPC) browser signals by keeping optional tools off by default, and regarding Do Not Track (DNT) we note that this website does not conduct third-party cross-site advertising tracking.</p>

    <h2>18. Incident Management and Breach Notification</h2>
    <p>In the event of a security incident affecting personal data, DBX assesses and contains the incident, preserves evidence, and coordinates notices to clients, affected individuals, and authorities according to applicable law and each entity's role. For client-controlled data, we also follow the notice channels and timelines set in the applicable agreement or DPA. Security incident reports may be sent to <a href="mailto:${COMPLIANCE_EMAIL}">${COMPLIANCE_EMAIL}</a>.</p>
    <ul>
      <li><strong>Colombia:</strong> reportable security incidents are reported to the SIC within <strong>fifteen (15) business days</strong> of detection and awareness by the responsible area or officer, via the RNBD (where required under Decree 090 of 2018) or the applicable SIC reporting module.</li>
      <li><strong>Florida and United States:</strong> where a security breach is covered by the <em>Florida Information Protection Act</em> (FIPA, Fla. Stat. § 501.171) or another applicable state breach statute, ${COMPANY_LEGAL_NAME} and its third-party agents coordinate all required notifications within statutory deadlines—including notice to affected Florida residents generally within <strong>thirty (30) days</strong> of determination, notice to the Florida Department of Legal Affairs if the statutory threshold of 500 affected residents is met, and notice by a third-party agent to a covered entity within <strong>ten (10) days</strong>—subject to statutory roles and exceptions.</li>
    </ul>

    <h2>19. Children's Privacy</h2>
    <p>This website and DBX services are directed to businesses, not children. We do not knowingly collect personal information from children under 13 under the U.S. <em>Children's Online Privacy Protection Act</em> (COPPA, 15 U.S.C. §§ 6501–6506 and 16 C.F.R. Part 312) or from minors without legal authorization. In Colombia, any exceptional processing involving minors must uphold their best interests and fundamental rights, obtain legal representative authorization, and hear the minor according to their maturity. If you believe a minor has submitted personal data through our site, contact us so we can verify and delete it.</p>

    <h2>20. Changes to This Policy</h2>
    <p>This policy takes effect on the Effective Date shown above alongside its version number. When we make material updates, we update the Effective Date and provide notice as required by applicable law. If a change introduces a new purpose requiring additional authorization, we obtain it before applying the new use.</p>

    <h2>21. Contact Channels and Exercising Your Rights</h2>
    <p>Inquiries, claims, data-rights requests, and revocations are handled by our <strong>Compliance</strong> team via <a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a>. Security incident reports are received at <a href="mailto:${COMPLIANCE_EMAIL}">${COMPLIANCE_EMAIL}</a>. Standard operating hours are Monday through Friday, 8:00 a.m. to 5:00 p.m. (Colombia Time / EST); operating hours do not modify or extend statutory deadlines.</p>
    <p>In Colombia, after completing the inquiry or claim procedure with DBX, you may contact the Superintendencia de Industria y Comercio (<a href="https://www.sic.gov.co" target="_blank" rel="noopener noreferrer">www.sic.gov.co</a>). Please also review our <a href="${termsHref}">Terms and Conditions</a> and <a href="${smsHref}">SMS Terms</a>.</p>
    ${legalContactBlockHtml('en')}
  `
}
