import {
  COMPANY_CO_ADDRESS,
  COMPANY_CO_EMAIL,
  COMPANY_CO_LEGAL_NAME,
  COMPANY_CO_NIT,
  COMPANY_CO_PHONE_DISPLAY,
  COMPANY_LEGAL_NAME,
  COMPANY_US_ADDRESS,
  COMPANY_US_REG,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  LEGAL_VERSION,
  SITE_URL,
  getLegalEffectiveDate,
  href,
  legalContactBlockHtml
} from '../constants.js'

export default function termsEn() {
  const privacyHref = href('privacy-policy/')
  const smsTermsHref = href('sms-terms/')
  const dataHref = href('data-handling-notice/')

  return `
    <h1>Terms and Conditions of Website Use &amp; Services</h1>
    <p class="legal-effective"><strong>Effective Date: ${getLegalEffectiveDate('en')} · Version ${LEGAL_VERSION}</strong></p>
    <p>These Terms and Conditions govern use of the DBX Solutions website and explain how our enterprise services are requested. Each approved proposal, statement of work, or contract identifies the contracting DBX entity and sets the specific terms of the engagement.</p>

    <h2>1. Corporate Identification</h2>
    <p><strong>${COMPANY_LEGAL_NAME}</strong> operates <a href="${SITE_URL}">${SITE_URL}/</a>. It is a Florida limited liability company, Registration No. <strong>${COMPANY_US_REG}</strong>, with its principal address at ${COMPANY_US_ADDRESS}.</p>
    <p><strong>${COMPANY_CO_LEGAL_NAME}</strong>, Tax ID (NIT) <strong>${COMPANY_CO_NIT}</strong>, is DBX Solutions' Colombian entity, located at ${COMPANY_CO_ADDRESS}.</p>
    <p>For service delivery, our commercial structure provides that ${COMPANY_CO_LEGAL_NAME} contracts and invoices its Colombian operations and ${COMPANY_LEGAL_NAME} documents its engagements with U.S. clients. Each proposal, statement of work, or contract specifies which entity provides, contracts, and invoices the services.</p>

    <h2>2. Purpose and Scope</h2>
    <p>These Terms govern access to public content, inquiries, and appointment requests on the DBX Solutions website, which is directed primarily to businesses, including small and midsize businesses. They apply to visitors, prospective clients, business representatives, vendors, and other users. All mandatory rights recognized by law for any user who qualifies as a consumer are preserved in full.</p>
    <p>Submitting a form, writing to DBX, or scheduling an appointment via Google Calendar initiates a commercial conversation. Paid services are contracted separately through an accepted proposal, statement of work, or written agreement identifying the contracting entity, scope, price where applicable, and specific conditions.</p>
    <p>The master agreement and statements of work govern scope, deliverables, and pricing according to their agreed order of precedence. The Data Processing Agreement (DPA) governs data processing on behalf of a party, and any Non-Disclosure Agreement (NDA) governs confidential information within its scope. These instruments are interpreted together in compliance with mandatory law and consumer protections.</p>

    <h2>3. Definitions</h2>
    <ul>
      <li><strong>"Site":</strong> the pages and features of <a href="${SITE_URL}">${SITE_URL}/</a>.</li>
      <li><strong>"User":</strong> any person who browses or uses a feature of the Site.</li>
      <li><strong>"Client":</strong> the person or organization that enters into a written service agreement with DBX.</li>
      <li><strong>"Services":</strong> activities expressly contracted in writing.</li>
      <li><strong>"Statement of Work / Service Order":</strong> the document defining the scope and conditions of a specific engagement.</li>
      <li><strong>"Client Information":</strong> data, documents, prompts, files, credentials, and other inputs supplied for a service.</li>
      <li><strong>"AI Output":</strong> content or outputs generated or assisted by an AI tool from inputs or data.</li>
      <li><strong>"Technology Provider":</strong> a third party supplying a tool, integration, infrastructure, or related service.</li>
    </ul>

    <h2>4. Acceptance and Updates</h2>
    <p>These Terms are available for ongoing review on the Site. Browsing, sending an inquiry, requesting a quote, or booking a consultation does not by itself form a service contract. Acceptance of a proposal or service order is recorded separately from browsing the Site. Where electronic contracting is used, the channel identifies the offer and preserves a retrievable copy and record of acceptance in accordance with applicable law.</p>
    <p>Updates take effect on the date shown in the published version, with timely notice of material changes. Changes to pricing, scope, or obligations of an active engagement follow the agreed contract mechanism and any legally required notice or consent. Marketing opt-ins and any personal-data authorizations required by law to be separate are obtained independently.</p>

    <h2>5. Description of Services</h2>
    <p>DBX provides consulting, implementation, configuration, and AI-enabled workflow automation for businesses, including SMBs. Depending on the engagement, this may include workflow design, integrating messaging channels (such as WhatsApp), web chat, or CRMs, testing, and ongoing optimization. The accepted proposal defines the exact integrations and services included.</p>
    <p>Examples and demonstrations on the Site illustrate potential capabilities. Availability of WhatsApp, SMS, chat, voice, and specific business-system integrations is confirmed per project. Deliverables, milestones, assumptions, acceptance criteria, support, and service levels are set in written project documentation, and actual results depend on each project's real operational conditions.</p>

    <h2>6. Access and Acceptable Use</h2>
    <p>Users may browse public content, submit inquiries, and schedule consultations through enabled channels while respecting third-party rights, Site integrity, and channel rules. Unauthorized access, impersonation, transmitting malicious code or abusive messages, and automated scraping that infringes rights or impairs Site security or availability are prohibited. Where predictable material maintenance or downtime occurs, we aim to provide reasonable notice.</p>

    <h2>7. Site Features and Contracting</h2>
    <p>The Site offers public information, contact forms that prepare an email in your email client (<code>mailto:</code>), optional Intercom live chat, and links to Google Calendar appointment booking. The Site currently operates <strong>without user accounts, online checkout, payments, or subscriptions</strong>. Service contracting always takes place outside the Site via written proposal or agreement.</p>
    <p>Access to tools required for a client engagement is governed by the applicable proposal, service order, or contract and the tool provider's terms.</p>

    <h2>8. Client and User Obligations</h2>
    <p>Users agree to provide accurate information and update it when it changes. Clients provide agreed inputs and approvals and report potential errors or misuse. Each party is responsible for holding the necessary rights, permissions, and legal bases for information it supplies or processes.</p>
    <p>Before connecting production accounts, messaging channels, or CRMs, both parties agree on the authoritative data source, testing workflow, message approval rules, and human-escalation triggers. Clients will use authorized channels to share confidential materials or credentials.</p>

    <h2>9. Company Responsibilities</h2>
    <p>DBX performs contracted services with reasonable professional diligence and in accordance with the agreed scope. DBX communicates material changes, known limitations, and third-party dependencies affecting delivery, and honors contractual and statutory warranties. DBX remains accountable for obligations it assumes when selecting or managing integrations and providers.</p>

    <h2>10. Artificial Intelligence and Technology Providers</h2>
    <p>Depending on agreed scope, a service may use an enterprise API integrated into a workflow, a third-party platform operated under the client's account, or a dedicated client configuration. The proposal or DPA identifies approved tools, account ownership, permitted inputs, regions, and retention, deletion, and access terms. Mentioning compatibility with a third-party product does not imply data authorization or an official partnership unless expressly verified.</p>
    <p><strong>No general-purpose training with client data:</strong> DBX does not use, and does not permit its providers to use, client data to train, fine-tune, or improve general-purpose AI models. Before sending client data to an AI provider, DBX verifies the provider's contractual terms and settings to confirm this exclusion; if compliance cannot be verified, DBX does not send the data to that provider.</p>
    <p><strong>Human oversight:</strong> AI tools may classify, summarize information, and suggest recommendations. Whenever a decision may materially affect an individual, an authorized human reviews the case and makes the final decision under rules defined for each project.</p>

    <h2>11. AI Limitations and Outputs</h2>
    <p>AI outputs may contain errors, omissions, bias, or inaccurate references. Each project agreement defines who reviews outputs, who approves their use, and how issues are reported and corrected. Using AI does not by itself guarantee error-free accuracy, exclusivity, or specific financial returns; DBX honors the service commitments and warranties expressly agreed in writing or required by law.</p>

    <h2>12. Intellectual Property</h2>
    <p>Site content, trademarks, software, designs, and materials are protected by the rights of their respective owners and may be used only for lawful browsing and commercial evaluation. Each project contract distinguishes client-specific deliverables from DBX's reusable components and third-party platform licenses, and specifies assignment, license, or export rights. Rights in AI outputs depend on applicable law, human authorship, licenses, and contract terms.</p>

    <h2>13. Client Content and Information</h2>
    <p>Client Information remains owned by its respective rights holders. The client authorizes its use strictly during and to the extent required to perform the services, without transferring ownership. Access is restricted to authorized personnel and approved providers, and return, portability, statutory retention, and deletion of copies are governed by the contract or DPA.</p>

    <h2>14. Confidentiality</h2>
    <p>Each party protects confidential information received for an engagement using proportionate safeguards and restricted access, limiting use to the agreed purpose unless required by law or authorized. If disclosure is legally compelled, it is limited to the minimum required with notice to the other party where legally permitted. Public Site contact channels are for general inquiries; confidential materials or credentials should be shared only via a pre-agreed secure channel.</p>

    <h2>15. Information Security</h2>
    <p>Each party applies reasonable security measures proportionate to the service and data sensitivity. Before accessing production environments, the parties agree on account controls, permissions, environment separation, and backup practices. DBX evaluates security incident reports and coordinates statutory and contractual notifications as set out in our <a href="${privacyHref}">Privacy Policy</a>.</p>

    <h2>16. Pricing and Payment Terms</h2>
    <p>Paid services are contracted separately. The proposal, service order, or contract specifies total pricing, currency, taxes, third-party pass-through costs (licenses, model usage, CRM, messaging, or infrastructure), billing entity, payment methods, due dates, and cancellation or refund terms. Mandatory consumer protection laws apply to any transaction where a party qualifies as a consumer, including statutory warranties, withdrawal rights, refunds, or payment reversals where provided by law.</p>

    <h2>17. Limitation of Liability</h2>
    <p>Liability relating to the Site and services is determined in accordance with applicable law, agreed contractual duties, and the circumstances of any breach. Business-to-business contracts may establish mutual or project-specific liability caps and exceptions proportionate to project risk. Any limitation applies only to the extent permitted by law and <strong>never excludes or limits statutory warranties, mandatory consumer rights, or liability that cannot be waived by law</strong>, including willful misconduct (<em>dolo</em>), gross negligence (<em>culpa grave</em>), personal injury, or breaches of mandatory personal data protection obligations.</p>

    <h2>18. Exclusions of Liability</h2>
    <p>DBX may invoke legally recognized and proven grounds for exoneration, such as force majeure or the exclusive act of a third party or user outside DBX's reasonable control. Referencing third-party or technological dependencies does not eliminate the diligence, disclosure, selection, support, or remediation duties DBX assumes.</p>

    <h2>19. Suspension and Termination</h2>
    <p>DBX may proportionately restrict a Site feature or service in response to a demonstrable security risk, material breach, or competent authority order, notifying the cause and remediation path where feasible and lawful. Termination of services follows the contract and law, including settlement of legitimate balances, return of assets and data, credential revocation, and handoff of agreed configurations.</p>

    <h2>20. Third-Party Links and Services</h2>
    <p>The Site may link to external tools, including Google Calendar scheduling and optional Intercom chat, which are subject to their providers' own terms. References to third-party products, brands, or integrations identify their owners or potential technical compatibility only; official partner, authorized reseller, or certified provider status requires express, verifiable confirmation.</p>

    <h2>21. Personal Data Protection</h2>
    <p>Personal data processing is governed by our <a href="${privacyHref}">Privacy Policy</a>, <a href="${dataHref}">Data Handling Notice</a>, and <a href="${smsTermsHref}">SMS Terms</a>. Accepting these Terms governs use of the Site; wherever law requires personal data authorization or SMS consent, it is obtained separately in a prior, informed, and verifiable manner. For enterprise services processed on a client's behalf, roles and obligations are defined in the applicable DPA.</p>

    <h2>22. Governing Law</h2>
    <p>Use of this website is governed by the laws of the <strong>State of Florida</strong> and applicable <strong>United States</strong> federal law (including the <em>E-SIGN Act</em>, 15 U.S.C. § 7001, and the <em>Florida UETA</em>, Fla. Stat. § 668.50, within their scope), to the extent permitted by law. Mandatory rules protecting users—including consumer and data-privacy rights in the user's jurisdiction—are preserved in full.</p>
    <p>In <strong>Colombia</strong>, mandatory rules governing data messages, electronic contracting, personal data protection, and consumer relations—including <strong>Law 527 of 1999</strong>, <strong>Law 1581 of 2012</strong>, and <strong>Law 1480 of 2011</strong> as amended (including <strong>Law 2439 of 2024</strong>)—are observed wherever applicable. The governing law for contracted services is determined by the agreement executed with the contracting entity and applicable mandatory law.</p>

    <h2>23. Jurisdiction and Dispute Resolution</h2>
    <p>To the extent permitted by law, disputes relating to use of the Site are submitted to the competent courts of the State of Florida, without limiting a user's right to bring matters before administrative or judicial authorities recognized by mandatory law in their jurisdiction (including Colombia's Superintendencia de Industria y Comercio where applicable). Disputes arising under contracted services are governed by the forum designated in the service agreement. Arbitration applies only when expressly and validly agreed by the parties.</p>

    <h2>24. Contact and Notices</h2>
    <p>For general inquiries or claims regarding the Site, contact <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> or <a href="tel:+13212874509">${CONTACT_PHONE_DISPLAY}</a> (${COMPANY_LEGAL_NAME}). For commercial matters or notices directed to ${COMPANY_CO_LEGAL_NAME} in Colombia, contact <a href="mailto:${COMPANY_CO_EMAIL}">${COMPANY_CO_EMAIL}</a>, <a href="tel:+573182923538">${COMPANY_CO_PHONE_DISPLAY}</a>, or write to its correspondence and judicial notification address at ${COMPANY_CO_ADDRESS}. Personal data requests follow the procedure in our <a href="${privacyHref}">Privacy Policy</a>.</p>
    ${legalContactBlockHtml('en')}
  `
}
