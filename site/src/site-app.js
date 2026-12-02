import './style.css'
import './styles/signal-tokens.css'
import './styles/signal-layout.css'
import './styles/signal-motion.css'
import './styles/signal-responsive.css'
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
  PRIVACY_EMAIL,
  href
} from './legal/constants.js'
import {
  contactComplianceChannelsHtml,
  contactPrivacyNoticeHtml,
  footerPrivacyLineHtml,
  privacyAuthorizationCheckboxHtml,
  smsConsentCheckboxHtml
} from './sms-consent-copy.js'
import {
  bindLocaleToggle,
  getHtmlLang,
  getLocale,
  renderLangToggle,
  translateHtml,
  translateText
} from './i18n-runtime.js'
import { initIntercom } from './intercom.js'
import { bindConsentControls, hasExperienceConsent, renderConsentBanner, trackEvent } from './consent.js'
import { initSignalMotion } from './motion.js'

const CALENDAR_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1ZsDyacDZ8oSqHZCMshx3wV8SzGw3MA9KL4hjcU3OIMLJ-3QFRfiV2OjLTn0nKqz526eI3zQk1?gv=true'
const PRIMARY_CTA = 'Schedule a diagnostic'

const nav = [
  { page: 'servicesPage', path: 'services/', label: 'How We Help' },
  { page: 'solutionsPage', path: 'solutions/', label: 'Examples' },
  { page: 'aboutPage', path: 'about/', label: 'About' }
]

const legalLinks = [
  { path: 'privacy-policy/', label: 'Privacy Policy' },
  { path: 'terms-of-service/', label: 'Terms & Conditions' },
  { path: 'sms-terms/', label: 'SMS Terms' },
  { path: 'data-handling-notice/', label: 'Data Handling Notice' },
  { path: 'responsible-ai-policy/', label: 'Responsible AI Policy' },
  { path: 'security-roadmap/', label: 'Security Roadmap' }
]

const footerNav = [
  ...nav,
  { page: 'industriesPage', path: 'industries/', label: 'Industries' },
  { page: 'productsPage', path: 'packages/', label: 'Products and initiatives' },
  { page: 'contactPage', path: 'contact/', label: 'Contact' }
]

const valuePoints = [
  {
    title: 'Save hours your team can use to sell and serve',
    body: 'AI handles routine information and follow-up so people can focus on customers, decisions, and work that brings value.'
  },
  {
    title: 'Start with one useful improvement',
    body: 'Choose one repeated task, test it with your team, and keep the first scope small enough to evaluate.'
  },
  {
    title: 'Know what the plan is improving',
    body: 'We agree on simple measures such as time saved, response speed, completed follow-up, or work handled before expanding.'
  },
  {
    title: 'Grow only when the result makes sense',
    body: 'Start with one goal, test it with your team, compare the cost with the result, and expand only when it proves useful.'
  }
]

const problems = [
  ['Missed follow-up leaves money on the table', 'A good opportunity can disappear between messages, notes, and the next task.'],
  ['Copying information raises operating costs', 'Your team spends paid time moving the same details between chats, spreadsheets, email, and the CRM.'],
  ['Document work uses expensive professional time', 'Skilled people spend hours finding, comparing, and organizing information before they can make a decision.']
]

const solutionStages = [
  {
    title: 'A request arrives',
    body: 'Through WhatsApp, chat, email, or a form—the channels people already use.'
  },
  {
    title: 'The information is organized',
    body: 'The workflow collects the details needed for a useful next step.'
  },
  {
    title: 'Your tools stay current',
    body: 'When technically possible, the approved details reach your CRM, calendar, or team alerts.'
  },
  {
    title: 'Your team stays in control',
    body: 'People step in for judgment calls, follow-up, and closing.'
  }
]

const homeUseCases = [
  ['Customer conversations', 'Organize requests from WhatsApp, chat, email, or forms and route the next step to the right person.'],
  ['Document-heavy professional work', 'Prepare, compare, and organize information while the professional keeps review and final judgment.'],
  ['Connected tools and follow-up', 'When technically possible, move approved information into the CRM, calendar, support tool, or team alert without retyping it.']
]

const services = [
  {
    title: 'Find where time or money is being lost',
    icon: '01',
    core: true,
    badge: 'Start here',
    body: 'We look for repeated work, slow responses, missed follow-up, and other places where a better process could lower cost or protect revenue.',
    goodIf: 'You want AI to help but are not sure which problem is worth paying to solve.',
    outcome: 'One business goal, a starting measure, and a clear reason to act.',
    learnHref: 'services/'
  },
  {
    title: 'Build a clear AI plan around one goal',
    icon: '02',
    core: true,
    badge: 'Product delivery',
    body: 'We explain the work in business language, define what is included, and match the AI to your information, people, and way of working.',
    goodIf: 'You need a simple scope, a clear investment path, and no technical guesswork.',
    outcome: 'A practical plan with a defined price, responsibility, and result to measure.',
    learnHref: 'packages/'
  },
  {
    title: 'Connect AI to the tools you already pay for',
    icon: '03',
    body: 'When possible, we connect AI with your CRM, forms, calendars, databases, support tools, and existing systems.',
    goodIf: 'Your team pays for useful tools but still copies information or loses context between them.',
    outcome: 'Less manual work without the cost and disruption of replacing everything.'
  },
  {
    title: 'Test before risking customer trust',
    icon: '04',
    body: 'We test common requests, difficult cases, access, wrong answers, and the moments when a person must take over.',
    goodIf: 'The work affects customers, professionals, money, or important decisions.',
    outcome: 'Clear limits and fewer avoidable mistakes before customers depend on it.'
  },
  {
    title: 'Make it easy for your team to use',
    icon: '05',
    body: 'We prepare the people, responsibilities, help paths, and simple instructions needed to use the solution in real work.',
    goodIf: 'You do not want to pay for technology that your team cannot use confidently.',
    outcome: 'A practical launch with clear ownership and less confusion.'
  },
  {
    title: 'Measure the result and improve it',
    icon: '06',
    core: true,
    badge: 'We run it with you',
    body: 'After launch, we compare the result with the starting measure and review cost, exceptions, changes, and opportunities to improve.',
    goodIf: 'You want to know whether the plan is paying for itself before spending more.',
    outcome: 'Evidence to keep, change, or expand the plan based on business value.',
    learnHref: '#managed-ai-operations'
  }
]

const benefits = [
  ['Faster response times', 'Give customers a useful answer or next step while intent is still high.'],
  ['Fewer missed opportunities', 'Capture and route inquiries before prospects lose interest or choose another provider.'],
  ['Reduced manual workload', 'Move repetitive questions and routing out of your team\'s daily queue.'],
  ['More consistent customer communication', 'Keep answers clear, approved, and aligned across channels and team handoffs.'],
  ['Better operational visibility', 'Turn conversations into structured information your team can review and act on.'],
  ['More conversations without hiring first', 'Handle more routine messages while your team focuses on higher-value work.']
]

const managedOpsLoop = ['Launch', 'Review chats', 'Adjust', 'Improve']

const managedOpsStages = [
  {
    num: '01',
    title: 'Review real chats',
    body: 'Catch confusing replies or bad handoffs before they cost you sales.'
  },
  {
    num: '02',
    title: 'See what is working',
    body: 'Spot repeat questions and where your team still loses time.'
  },
  {
    num: '03',
    title: 'Update your answers',
    body: 'Refresh prices, hours, services, and tone when your business changes.'
  },
  {
    num: '04',
    title: 'Improve follow-up',
    body: 'Fix routes so no lead sits waiting without a next step.'
  }
]

const processSteps = [
  {
    title: 'Choose the money goal',
    body: 'Decide whether the first goal is to reduce operating time, avoid missed sales, improve follow-up, or handle more work.',
    items: ['Choose one costly problem', 'Name the person responsible', 'Agree on the business result', 'Keep the first scope small']
  },
  {
    title: 'Measure how it works today',
    body: 'Record the current time, delays, repeated work, or missed follow-up so there is a fair starting point for comparison.',
    items: ['Count time and repeated steps', 'Review delays and mistakes', 'Choose a simple measure', 'Define what success means']
  },
  {
    title: 'Put AI to work',
    body: 'We handle the technology, connect the necessary tools, test difficult cases, and prepare your team to use it.',
    items: ['Set up the AI', 'Connect only what is needed', 'Test before launch', 'Keep people in control']
  },
  {
    title: 'Compare cost and result',
    body: 'Review what changed, what it cost, and whether the benefit is strong enough to keep improving or expand.',
    items: ['Compare with the starting measure', 'Review cost and value', 'Fix what is not working', 'Expand only with evidence']
  }
]

const industries = [
  {
    priority: true,
    title: 'Professional services',
    body: 'Structure intake, document review, research, comparisons, and follow-up while professionals retain judgment.',
    example: 'Example: A request arrives conversationally, becomes a structured case, and reaches the right professional with context.'
  },
  {
    priority: true,
    title: 'Legal teams',
    body: 'Assist with document-intensive analysis, clause comparison, information organization, and controlled research.',
    example: 'Example: AI prepares a structured analysis while the lawyer reviews the sources, applies legal judgment, and approves the work.'
  },
  {
    priority: true,
    title: 'Accounting and advisory',
    body: 'Support repeatable intake, reconciliation preparation, document organization, and analytical workflows.',
    example: 'Example: Records are classified and exceptions are surfaced before the accountant performs professional review.'
  },
  {
    priority: true,
    title: 'Customer operations',
    body: 'Collect quote details—service type, location, photos—so your team replies with accurate next steps, not repeat questions.',
    example: 'Example: WhatsApp intake captures the request, structures the data, updates the CRM, and routes exceptions to a person.'
  },
  {
    title: 'Content operations',
    body: 'Create, review, organize, and learn from repeatable generative content workflows.',
    example: 'Example: A structured brief guides asset generation, review, reporting, and reuse across a campaign.'
  },
  {
    title: 'Education and training',
    body: 'Make AI knowledge easier to understand while supporting program intake, guidance, and learning workflows.',
    example: 'Example: AprendoIA.com translates complex AI concepts into simple, engaging learning for everyday users.'
  },
  {
    title: 'Public and administrative workflows',
    body: 'Guide users through repeatable applications and requests when documented requirements and suitable APIs are available.',
    example: 'Example: A conversational intake produces a structured application for review and submission through an available system.'
  }
]

const trustPoints = [
  ['Built for growing businesses', 'Practical help without enterprise-level complexity or long consulting projects.'],
  ['Business first', 'We start with how customers reach you and what your team needs—not with a technology pitch.'],
  ['Human-supervised AI', 'AI supports your team while escalation, review, and judgment stay available when needed.'],
  ['Fits your existing tools', 'We connect WhatsApp, chat, CRM, and alerts to how you already work.'],
  ['Tied to real outcomes', 'Every project links to faster replies, cleaner follow-up, or less repeat work.'],
  ['Improves after launch', 'We review real conversations and adjust answers and routes over time.']
]

const proofHighlights = [
  ['Repeatable use cases', 'We focus on workflows that can be tested, measured, and improved before they are productized.'],
  ['Controlled outputs', 'Approved information, structured outputs, rules, and evaluations reduce unsupported responses.'],
  ['Human judgment retained', 'Professionals review sensitive, uncertain, or high-impact decisions.']
]

const marketStats = [
  {
    value: '40% vs. 11.9%',
    title: 'Small businesses are still behind',
    body: 'Across OECD countries, 40% of large companies used AI, compared with 11.9% of businesses with 10–49 employees.',
    meaning: 'The practical opportunity is to start small with one process that saves time or improves follow-up.',
    source: 'OECD, 2025',
    sourceUrl: 'https://doi.org/10.1787/426399c1-en'
  },
  {
    value: '66%',
    title: 'AI usually supports people',
    body: 'Among U.S. businesses using AI, 66% reported using it only to help people perform tasks; only 2% reported AI-related employment decreases.',
    meaning: 'The goal is to help the current team handle more useful work while people keep judgment and control.',
    source: 'U.S. Census Bureau working paper, 2026',
    sourceUrl: 'https://www.census.gov/library/working-papers/2026/adrm/CES-WP-26-25.html'
  }
]

const enterprisePractices = [
  ['Uses the business information you approve', 'The AI works from your approved prices, services, rules, and information instead of making generic guesses.'],
  ['Tests before customers depend on it', 'We check common questions, difficult cases, and the moments when a person must step in.'],
  ['Uses tools you already pay for', 'Information can move into your CRM, calendar, support tool, or existing system without being typed again.'],
  ['Protects access and responsibility', 'We define who can see information, approve work, or take action so control stays with your business.'],
  ['Stops and asks for help when needed', 'The AI has clear limits for sensitive, unusual, or costly decisions that require a person.'],
  ['Keeps proving its value', 'We review real use, cost, results, and changes so the plan stays useful as your business grows.']
]

const faq = [
  ['How can DBX help my business financially?', 'We first look for work that consumes paid time, slows sales, loses follow-up, or limits how much your team can handle. Then we use AI only where it can support a measurable business goal.'],
  ['How will I know if the plan is working?', 'Before launch, we agree on a starting measure such as time spent, response speed, completed follow-up, or work handled. After launch, we compare the result with that starting point.'],
  ['Do I need to understand AI or technology?', 'No. You explain the business problem in your language. DBX handles the necessary AI, connections, testing, and technical details.'],
  ['What will it cost?', 'The price depends on the goal, product, connections, usage, and support required. We define the scope and price before you commit, then start with a size you can evaluate.'],
  ['Can DBX work with WhatsApp?', 'Yes. WhatsApp remains an important channel alongside web chat, SMS, forms, email, APIs, and existing business systems.'],
  ['Can DBX connect with the tools we already use?', 'When technically possible, we connect with CRMs, calendars, support tools, APIs, databases, and older business systems.'],
  ['Will AI replace our people?', 'The first goal is to help the team you already have handle more useful work. People keep judgment, review, and responsibility where they are needed.']
]

const products = [
  {
    status: 'Service example',
    title: 'Customer conversations and follow-up',
    body: 'Turn WhatsApp, chat, email, forms, and customer requests into organized information, next steps, and clear handoffs to your team.',
    audience: 'For growing businesses that need faster service, lead intake, and follow-up.'
  },
  {
    status: 'Pilot',
    title: 'LexiaTek',
    body: 'Helps legal teams read, compare, and organize document-heavy work while the lawyer reviews the sources and makes the final decision.',
    audience: 'A related legal technology venture and a working example of the DBX Labs model.'
  },
  {
    status: 'Concept',
    title: 'GABS — Generative Artistic Business Systems',
    body: 'A concept for a platform intended to make content easier to create, review, organize, and reuse through a repeatable process.',
    audience: 'For businesses, professionals, creators, and agencies that need repeatable content operations.'
  },
  {
    status: 'Paused',
    title: 'AprendoIA.com',
    body: 'A paused concept for accessible AI education in Colombia. No program or availability is currently being offered.',
    audience: 'Availability and program details would be announced only after they are confirmed.'
  },
  {
    status: 'Exploration',
    title: 'Help for document-heavy professional work',
    body: 'Support for accounting, document review, comparison, research, and other repeated tasks that take professional time.',
    audience: 'An exploration to be evaluated with domain professionals who would define the rules and retain final judgment.'
  },
  {
    status: 'Research',
    title: 'Guided applications and public requests',
    body: 'Research into whether guided conversations can help collect information for applications and permits when documented requirements and suitable systems are available.',
    audience: 'A DBX Labs research direction for repeatable public and administrative processes.'
  }
]

const labsStages = [
  ['Find the problem', 'Choose work that costs time, repeats often, and has a clear owner.'],
  ['Make the process clear', 'Define what information is needed, what a good result looks like, and where a person decides.'],
  ['Build the solution', 'Connect AI with the information, tools, APIs, and systems the work needs.'],
  ['Test the difficult cases', 'Check wrong answers, missing information, unusual requests, access, and human handoffs.'],
  ['Try it in real work', 'Run a controlled pilot with the professionals and teams who own the process.'],
  ['Turn it into a product', 'Package what works so it can be set up and supported for more customers.']
]

const leadership = [
  {
    name: 'Ricardo De Biase',
    role: 'Founder & Managing Lead — Portfolio and Operations',
    experience: 'Leads portfolio and operations.',
    profile: 'https://www.linkedin.com/in/ricardo-de-biase/'
  },
  {
    name: 'Michele Aguilar',
    role: 'Executive Owner / Group Lead — Legal, Contracts & Human Resources',
    experience: 'Leads legal, contracts, and people operations.',
    profile: ''
  },
  {
    name: 'Alejandro Aguilar',
    role: 'Group Lead — Architecture, Product, Engineering & Integrations',
    experience: 'Leads architecture, product, engineering, and integrations.',
    profile: 'https://www.linkedin.com/in/carlosalejandroaguilar/'
  },
  {
    name: 'Juan R. Berrios',
    role: 'Group Lead — Solutions, Support & Customer Delivery',
    experience: 'Leads solutions, support, and customer delivery.',
    profile: 'https://www.linkedin.com/in/juan-r-berrios-89910879/'
  },
  {
    name: 'Sanjeet Sanda',
    role: 'Group Lead — Cloud, Platform, Security & Resilience',
    experience: 'Leads cloud, platform, security, and resilience.',
    profile: 'https://www.linkedin.com/in/sanjeetsanda/'
  }
]

const pages = {
  home: {
    title: 'DBX Solutions | Practical AI for Small and Midsize Businesses',
    description:
      'DBX Solutions helps small and midsize businesses reduce repetitive work with practical AI connected to the tools they already use.',
    hero: {
      eyebrow: 'Practical AI for small and midsize businesses',
      headline: 'Keep work moving—without adding more to your team.',
      body:
        'DBX identifies a repetitive task that consumes time or slows follow-up, connects AI to the tools you already use, and tests it with your team. Start with one process, measure the result, and expand only if it works.',
      microcopy: 'Tell us which process repeats or gets stuck. We will review whether there is a useful, measurable first step.',
      primary: PRIMARY_CTA,
      secondary: 'See how it works',
      secondaryHref: '#services'
    },
    blocks: [
      { type: 'problem' },
      { type: 'services' },
      { type: 'useCasesPreview' },
      { type: 'enterpriseValue' },
      { type: 'labsSeal' },
      { type: 'faq' },
      {
        type: 'cta',
        final: true,
        title: 'Start with one repeated task worth improving',
        body:
          'Bring the task, the tools involved, and what slows the work today. We will help define a practical first step and a result your team can evaluate.',
        note: 'One task. One starting measure. One clear next decision.',
        primary: PRIMARY_CTA
      }
    ]
  },
  solutionsPage: {
    title: 'DBX Solutions | Practical AI Use Cases',
    description:
      'Practical AI use cases for customer operations, professional work, integrations, and repeatable business workflows.',
    hero: {
      eyebrow: 'Solutions',
      headline: 'See where practical AI can reduce repeated work',
      body:
        'These are examples to evaluate with your team—not promises that every process should be automated or that every result is already proven.',
      primary: PRIMARY_CTA,
      secondary: 'See how we help',
      secondaryHref: 'services/'
    },
    blocks: [
      { type: 'solutionsPage' },
      {
        type: 'cta',
        title: 'Not sure which process to improve first?',
        body: 'Start with one repeated task, one clear owner, and one result your team can evaluate.',
        note: 'We will help identify practical opportunities before recommending technology.',
        secondary: 'View Services',
        secondaryHref: 'services/'
      }
    ]
  },
  servicesPage: {
    title: 'DBX Solutions | How We Make AI Work in Your Business',
    description:
      'See how DBX finds a useful starting point, connects the tools you already use, tests the solution, and keeps it useful.',
    hero: {
      eyebrow: 'How it works',
      headline: 'Start with one task. Keep what already works.',
      body:
        'We help you choose a useful process, set up the solution, connect your tools, test it with your team, and improve it after launch.',
      primary: PRIMARY_CTA,
      secondary: 'See Examples',
      secondaryHref: 'solutions/'
    },
    blocks: [
      { type: 'enterpriseValue' },
      { type: 'services', full: true },
      { type: 'managedOps' },
      {
        type: 'cta',
        title: 'What would you like to make easier?',
        body: 'Tell us what your team repeats today. We will help you identify a clear first step.',
        note: 'Keep your current tools. Start small. Expand when it works.',
        secondary: 'See Examples',
        secondaryHref: 'solutions/'
      }
    ]
  },
  productsPage: {
    title: 'DBX Solutions | AI Products and Initiatives',
    description:
      'Explore DBX products and initiatives for conversational operations, legal work, content, education, and knowledge workers.',
    hero: {
      eyebrow: 'Products',
      headline: 'Products and initiatives at clearly labeled stages',
      body:
        'DBX Labs builds focused solutions, validates them with domain experts, and productizes the workflows that can be deployed repeatedly and supported responsibly.',
      primary: PRIMARY_CTA,
      secondary: 'See How It Works',
      secondaryHref: 'services/'
    },
    blocks: [
      { type: 'products' },
      { type: 'pricingNote' },
      {
        type: 'cta',
        title: 'Which product or workflow fits your organization?',
        body: 'We will clarify readiness, implementation scope, integrations, and the human review required before recommending a path.',
        note: 'Status is shown openly: service example, pilot, concept, paused, exploration, or research.',
        secondary: 'View Services',
        secondaryHref: 'services/'
      }
    ]
  },
  labsPage: {
    title: 'DBX Labs | The Product Factory of DBX Solutions',
    description:
      'DBX Labs turns real, repeatable business needs into practical AI products that can be set up, supported, and improved.',
    hero: {
      eyebrow: 'DBX Labs',
      headline: 'From a real need to a repeatable AI product',
      body:
        'DBX Labs is the product factory of DBX Solutions. We structure the work, connect AI with trusted knowledge and tools, evaluate the risks, validate with people who own the process, and productize what proves useful.',
      primary: PRIMARY_CTA,
      secondary: 'Explore Products',
      secondaryHref: 'packages/'
    },
    blocks: [
      { type: 'labsProcess' },
      { type: 'controlModel' },
      { type: 'products', preview: true },
      {
        type: 'cta',
        title: 'Have a repetitive process that should work better?',
        body: 'Bring the process owner, sample inputs, expected outputs, and the exceptions that require human judgment.',
        note: 'A concept becomes a product only after controlled validation.',
        secondary: 'View Services',
        secondaryHref: 'services/'
      }
    ]
  },
  industriesPage: {
    title: 'DBX Solutions | Practical AI by Industry',
    description:
      'Practical AI for legal work, customer operations, education, local services, and other document-heavy or regulated work.',
    hero: {
      eyebrow: 'Industries',
      headline: 'Where repeatable work, knowledge, and customer needs meet',
      body:
        'DBX focuses on processes with clear inputs, repeatable steps, measurable outputs, and defined moments for professional judgment. These are illustrative examples to evaluate—not claims of completed DBX implementations or guaranteed results.',
      primary: PRIMARY_CTA,
      secondary: 'View Services',
      secondaryHref: 'services/'
    },
    blocks: [
      { type: 'industries', full: true },
      {
        type: 'note',
        title: 'Regulated sectors',
        body:
          'For healthcare, financial services, legal, insurance, and other regulated industries, AI should support communication efficiency—not replace professional advice, compliance review, clinical judgment, legal judgment, or required human oversight. Read our Responsible AI Policy for more detail.'
      },
      {
        type: 'cta',
        title: 'See how a controlled AI workflow could work in your sector',
        body: 'Bring the process, common inputs, expected result, and exceptions. We will help map practical next steps.',
        note: 'Designed around your business, not a generic template.',
        secondary: 'View Services',
        secondaryHref: 'services/'
      }
    ]
  },
  aboutPage: {
    title: 'DBX Solutions | About',
    description:
      'DBX Solutions helps growing businesses turn AI into better customer experiences through practical, human-centered implementation.',
    hero: {
      eyebrow: 'About DBX Solutions',
      headline: 'Big-company experience, made useful for growing businesses',
      body:
        'Our leadership covers portfolio operations, legal and people operations, product and engineering, customer delivery, cloud, and security. DBX applies that combined perspective to planning, testing, access, operations, and human responsibility.',
      primary: PRIMARY_CTA,
      secondary: 'Contact Us',
      secondaryHref: 'contact/'
    },
    blocks: [
      {
        type: 'textSplit',
        sections: [
          {
            title: 'Our mission',
            body:
              'We democratize practical AI for small and mid-sized businesses by turning repeatable needs into accessible products and supported implementations.'
          },
          {
            title: 'Our approach',
            body:
              'We begin with the business process, structure the information, connect the right tools, define human responsibility, and improve the solution with measured evidence.'
          }
        ]
      },
      { type: 'enterpriseValue' },
      { type: 'leadership' },
      {
        type: 'values',
        items: [
          ['We keep it practical', 'We focus on use cases that solve real business problems.'],
          ['People stay in the loop', 'AI should support customers and your team—not create confusion.'],
          ['Built around how you work', 'Solutions should fit your tools and daily routines.'],
          ['Tied to a real goal', 'Every implementation should connect to a measurable business outcome.'],
          ['Improves after launch', 'We review real chats and adjust answers and routes over time.']
        ]
      },
      {
        type: 'cta',
        title: 'Want to see how this applies to your business?',
        body: 'Schedule a diagnostic to review your channels and identify the first practical improvement to make.',
        note: 'No pressure—just a focused conversation about what would help your team most.',
        secondary: 'See How It Works',
        secondaryHref: '#process'
      }
    ]
  },
  dataHandlingPage: {
    title: 'DBX Solutions | Data Handling Notice',
    description:
      'How DBX Solutions LLC and DBX Solutions SAS handle client and business data in AI implementations, integrations, and ongoing operations.',
    hero: {
      eyebrow: 'Data handling · Version 2.0 · November 29, 2026',
      headline: 'Data Handling Notice',
      body:
        'DBX Solutions LLC (United States) and DBX Solutions SAS (Colombia) design client implementations around approved business sources, least-privilege access, and written Data Processing Agreements. For website visitor data, see our Privacy Policy.',
      primary: PRIMARY_CTA,
      secondary: 'Contact Us',
      secondaryHref: 'contact/'
    },
    blocks: [
      {
        type: 'note',
        title: 'Roles and contracting entities',
        body:
          'Each proposal, contract, and Data Processing Agreement identifies whether DBX Solutions LLC (United States) or DBX Solutions SAS (Colombia) delivers the engagement and whether DBX acts as a data processor under client instructions or as a data controller. Public website browsing and inquiries are governed by our Privacy Policy.'
      },
      {
        type: 'policyList',
        title: 'How client project data is handled',
        items: [
          'Using approved business content as the source for customer-facing answers',
          'Limiting access to systems, credentials, and data required for each customer flow',
          'No general-purpose AI model training: DBX does not use, and verifies provider terms and settings to prohibit using, client prompts, files, or conversations to train general-purpose models',
          'Documenting authorized tools, processing regions, subprocessor controls, retention, return, and deletion per project agreement and DPA',
          'Applying international transfer and transmission safeguards across United States and Colombia operations under applicable law',
          'Aligning with your privacy policy, SMS terms, and sector-specific requirements (including BAA evaluation for U.S. covered healthcare entities where applicable)'
        ]
      },
      {
        type: 'note',
        title: 'Privacy and incident channels',
        body:
          'Data rights and privacy inquiries are handled at privacidad@dbx-solutions.com. Security incident reports are received at cumplimiento@dbx-solutions.com. Project-specific notice timelines and escalation contacts are documented in the applicable agreement or DPA.'
      }
    ]
  },
  responsibleAiPage: {
    title: 'DBX Solutions | Responsible AI Policy',
    description:
      'How DBX Solutions applies human oversight, no-training commitments, escalation paths, and approved sources in customer-facing AI.',
    hero: {
      eyebrow: 'Responsible AI · Version 2.0 · November 29, 2026',
      headline: 'Responsible AI Policy',
      body:
        'DBX implements customer-facing AI with clear escalation paths, approved business information, verified no-training safeguards, and human review—not unconstrained automation.',
      primary: PRIMARY_CTA,
      secondary: 'Contact Us',
      secondaryHref: 'contact/'
    },
    blocks: [
      {
        type: 'policyList',
        title: 'Working principles',
        items: [
          'Accuracy and clarity over speed alone, recognizing that AI outputs may contain errors, omissions, or bias',
          'Mandatory human review and final decision whenever an output may materially affect an individual',
          'Clear scope boundaries and documented escalation triggers for sensitive, uncertain, or high-stakes requests',
          'No general-purpose model training on client data—verified contractually and in provider settings before sending data',
          'Privacy-by-design, data minimization, and prior impact assessment where high risk applies, including Colombia SIC External Circular 002 of 2024 and applicable U.S. rules',
          'Continuous improvement based on reviewed customer interactions and approved business sources'
        ]
      },
      {
        type: 'note',
        title: 'Regulated industries',
        body:
          'For healthcare, financial services, legal, insurance, and other regulated contexts, AI supports communication and operational efficiency. It does not replace professional advice, compliance review, clinical judgment, legal judgment, or required human oversight.'
      }
    ]
  },
  securityRoadmapPage: {
    title: 'DBX Solutions | Security Roadmap',
    description:
      'Published DBX Solutions security and legal baseline alongside planned compliance readiness items—no unverified certification claims.',
    hero: {
      eyebrow: 'Security and compliance · Updated November 29, 2026',
      headline: 'Security Roadmap',
      body:
        'DBX separates controls and legal documentation already published from readiness work still in progress. We do not claim completed certifications unless formally obtained and published.',
      primary: PRIMARY_CTA,
      secondary: 'Contact Us',
      secondaryHref: 'contact/'
    },
    blocks: [
      {
        type: 'policyList',
        title: 'Published and active baseline',
        items: [
          'Binational Privacy Policy, Terms & Conditions, and SMS Terms (Version 2.0, United States and Colombia)',
          'Published Data Handling Notice and Responsible AI Policy',
          'Strict Content Security Policy without inline scripts on the production site, plus self-hosted web fonts',
          'Consent-gated optional Intercom chat and privacy preference controls across all pages',
          'Public security disclosure policy (/.well-known/security.txt) and dedicated compliance channels (privacidad@dbx-solutions.com and cumplimiento@dbx-solutions.com)'
        ]
      },
      {
        type: 'roadmap',
        eyebrow: 'Planned / In progress',
        title: 'Compliance and readiness initiatives',
        body: 'These items reflect planned or in-progress alignment work—not claims of completed certification unless formally obtained.',
        items: [
          'SOC 2 Type I readiness',
          'SOC 2 Type II future readiness',
          'ISO/IEC 27001 alignment',
          'Standardized Data Processing Agreement templates and subprocessor register',
          'Formal retention schedule audits and incident-response tabletop exercises',
          'Vendor security review program'
        ],
        disclaimer:
          'Certifications listed here are planned readiness items only. DBX Solutions does not claim completed certification unless formally obtained and published.'
      }
    ]
  },
  contactPage: {
    title: 'DBX Solutions | Contact',
    description:
      'Schedule a diagnostic with DBX Solutions to review one repeatable workflow, integration, or practical AI opportunity.',
    hero: {
      eyebrow: 'Contact',
      headline: 'Let’s review one repeated task worth improving',
      body:
        'Use the calendar to schedule a diagnostic, or prepare a short email request below. We will review the task, the tools involved, and a result worth measuring.',
      microcopy: 'A conversation does not create a contract or commit you to a project.',
      primary: PRIMARY_CTA,
      secondary: 'Email Us',
      secondaryHref: `mailto:${CONTACT_EMAIL}`
    },
    blocks: [{ type: 'contact' }]
  }
}

function setMeta(page, pageKey) {
  document.title = page.title
  const description = document.querySelector('meta[name="description"]')
  if (description) description.setAttribute('content', page.description)

  const pagePath = pagePaths[pageKey] || ''
  const canonicalUrl = new URL(pagePath, 'https://dbx-solutions.com/').href
  let canonical = document.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = canonicalUrl

  const metaValues = {
    'og:type': 'website',
    'og:title': page.title,
    'og:description': page.description,
    'og:url': canonicalUrl
  }
  Object.entries(metaValues).forEach(([property, content]) => {
    let meta = document.querySelector(`meta[property="${property}"]`)
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('property', property)
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', content)
  })
}

function attrsForExternal(url) {
  return url.startsWith('http')
    ? ' target="_blank" rel="noopener noreferrer"'
    : ''
}

function route(path) {
  if (path === 'CALENDAR_URL') return CALENDAR_URL
  if (path?.startsWith('mailto:')) return path
  if (path?.startsWith('#')) {
    const base = href('')
    return `${base.endsWith('/') ? base.slice(0, -1) : base}${path}`
  }
  return href(path || '')
}

function renderActions(_primaryLabel = PRIMARY_CTA, secondaryLabel, secondaryHref) {
  const primary = route('CALENDAR_URL')
  const friendlyPrimary = PRIMARY_CTA
  return `
    <div class="actions">
      <a class="btn btn-primary" data-track="schedule_click" data-cta-id="primary" href="${primary}"${attrsForExternal(primary)}>${friendlyPrimary}</a>
      ${
        secondaryLabel
          ? `<a class="btn btn-secondary" href="${route(secondaryHref)}"${attrsForExternal(route(secondaryHref))}>${secondaryLabel}</a>`
          : ''
      }
    </div>
  `
}

function renderHeader(pageKey) {
  return `
    <header class="site-header">
      <a href="${href('')}" class="logo" aria-label="DBX Solutions home">
        <img src="${href('logo.png')}" alt="DBX Solutions" />
      </a>
      <nav id="primary-nav" aria-label="Primary navigation">
        ${nav
          .map(
            (item) =>
              `<a href="${href(item.path)}" ${item.page === pageKey ? 'aria-current="page"' : ''}>${item.label}</a>`
          )
          .join('')}
      </nav>
      <div class="header-actions">
        ${renderLangToggle(getLocale())}
        <a class="btn btn-primary header-book" href="${CALENDAR_URL}" target="_blank" rel="noopener noreferrer">${PRIMARY_CTA}</a>
      </div>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
        <span class="sr-only">Toggle navigation</span>
        <span class="nav-toggle-bar"></span>
        <span class="nav-toggle-bar"></span>
        <span class="nav-toggle-bar"></span>
      </button>
    </header>
  `
}

function renderIosStatusBar() {
  return `
    <div class="ios-status-bar" aria-hidden="true">
      <span class="ios-status-time">9:41</span>
      <div class="ios-status-icons">
        <span class="ios-signal" aria-hidden="true"></span>
        <span class="ios-wifi" aria-hidden="true"></span>
        <span class="ios-battery" aria-hidden="true"><span class="ios-battery-level"></span></span>
      </div>
    </div>
  `
}

function renderHomeIndicator() {
  return `<div class="ios-home-indicator" aria-hidden="true"></div>`
}

function renderPhoneDevice(variant = 'booking') {
  const conversations = {
    status: [
      ['incoming', 'Can you check my order status?', '9:12 AM'],
      ['outgoing wide', 'Your order is packed and expected today between 2pm and 4pm.', '9:12 AM', '✓✓'],
      ['incoming compact', 'Can you notify my team too?', '9:13 AM'],
      ['outgoing', 'Done. I synced the update to your CRM and alerted your team.', '9:13 AM', '✓✓'],
      ['incoming compact', 'Perfect, thank you.', '9:14 AM'],
      ['outgoing compact', 'You are welcome. I will watch for delivery changes.', '9:14 AM', '✓✓']
    ]
  }

  const chatScreen = `
    <div class="whatsapp-preview">
      ${renderIosStatusBar()}
      <div class="whatsapp-header">
        <span class="wa-back" aria-hidden="true"></span>
        <div class="whatsapp-avatar" aria-hidden="true">
          <img src="${href('dbx-logo-avatar.png')}" alt="" />
        </div>
        <div class="whatsapp-header-copy">
          <strong>DBX Agent</strong>
          <span>online</span>
        </div>
        <div class="wa-toolbar" aria-hidden="true">
          <span class="wa-icon wa-icon-video"></span>
          <span class="wa-icon wa-icon-call"></span>
        </div>
      </div>

      <div class="whatsapp-chat" aria-label="Example WhatsApp customer conversation">
        <span class="whatsapp-day">Today</span>
        ${conversations.status
          .map(
            ([type, message, time, receipt]) => `
              <div class="whatsapp-bubble ${type}">
                <p>${message}</p>
                <time>${time}${receipt ? ` <span aria-hidden="true">${receipt}</span>` : ''}</time>
              </div>`
          )
          .join('')}
      </div>
      ${renderHomeIndicator()}
    </div>
  `

  const whatsappCallScreen = `
    <div class="phone-call-screen whatsapp-call-screen" aria-label="Example WhatsApp customer call screen">
      ${renderIosStatusBar()}
      <div class="whatsapp-call-notice" aria-hidden="true">
        <span class="whatsapp-call-lock"></span>
        <span>End-to-end encrypted</span>
      </div>
      <div class="whatsapp-call-identity">
        <div class="call-avatar whatsapp-call-avatar" aria-hidden="true">
          <img src="${href('dbx-logo-avatar.png')}" alt="" />
        </div>
        <strong>DBX Agent</strong>
        <span>00:38</span>
        <p>WhatsApp voice call</p>
      </div>
      <div class="call-controls whatsapp-call-controls" aria-hidden="true">
        <span class="call-control"><span class="control-icon icon-speaker"></span><small>speaker</small></span>
        <span class="call-control"><span class="control-icon icon-video"></span><small>video</small></span>
        <span class="call-control"><span class="control-icon icon-mic"></span><small>mute</small></span>
        <span class="call-control end"><span class="control-icon icon-phone-end"></span><small>End call</small></span>
      </div>
      ${renderHomeIndicator()}
    </div>
  `

  const iphoneCallScreen = `
    <div class="phone-call-screen ios-call-screen" aria-label="Example iPhone customer call screen">
      ${renderIosStatusBar()}
      <div class="ios-call-identity">
        <div class="ios-call-avatar" aria-hidden="true">MG</div>
        <strong>Maria Gomez</strong>
        <p>mobile 00:51</p>
      </div>
      <div class="call-controls ios-call-controls" aria-hidden="true">
        <span class="call-control"><span class="control-icon icon-mic"></span><small>mute</small></span>
        <span class="call-control"><span class="control-icon icon-keypad"></span><small>keypad</small></span>
        <span class="call-control"><span class="control-icon icon-speaker"></span><small>speaker</small></span>
        <span class="call-control"><span class="control-icon icon-plus"></span><small>add</small></span>
        <span class="call-control"><span class="control-icon icon-video"></span><small>FaceTime</small></span>
        <span class="call-control"><span class="control-icon icon-contacts"></span><small>contacts</small></span>
        <span class="call-control end"><span class="control-icon icon-phone-end"></span></span>
      </div>
      ${renderHomeIndicator()}
    </div>
  `

  const screens = {
    status: chatScreen,
    booking: whatsappCallScreen,
    handoff: iphoneCallScreen
  }

  return `
    <div class="iphone-device iphone-device-${variant}">
      <span class="iphone-action-button" aria-hidden="true"></span>
      <span class="iphone-side-button iphone-side-button-left" aria-hidden="true"></span>
      <span class="iphone-side-button iphone-side-button-right" aria-hidden="true"></span>
      <div class="iphone-screen">
        <span class="iphone-island" aria-hidden="true"><span class="iphone-island-camera"></span></span>
        <div class="iphone-screen-glass" aria-hidden="true"></div>
        ${screens[variant] || chatScreen}
      </div>
    </div>
  `
}

function renderWorkflowVisual() {
  return `
    <aside class="workflow-visual impact-carousel" aria-label="Examples of how business impact can be measured">
      <div class="impact-carousel-header">
        <div>
          <span class="impact-kicker">Business impact dashboard</span>
          <strong>Measure before you invest more</strong>
        </div>
        <div class="impact-carousel-controls">
          <span class="impact-carousel-count" aria-live="polite">1 / 3</span>
          <button type="button" data-impact-prev aria-label="Previous business impact view">←</button>
          <button type="button" data-impact-next aria-label="Next business impact view">→</button>
        </div>
      </div>
      <div class="impact-carousel-viewport" data-impact-viewport tabindex="0">
        <div class="impact-carousel-track" data-impact-track>
          <article class="impact-slide is-active" data-impact-slide aria-hidden="false">
            <div class="impact-slide-copy">
              <span>01 · Operating cost</span>
              <h2>Find where paid hours disappear</h2>
              <p>Measure repeated answers, data entry, document review, and follow-up before deciding where AI can create value.</p>
            </div>
            <div class="impact-chart impact-cost-chart" aria-label="Illustrative operating cost measurement framework">
              <div class="impact-axis"><span>Work to measure</span><span>Baseline</span></div>
              <div class="impact-bar-row"><span>Repeated customer questions</span><i style="--bar: 82%"></i><b>Measure</b></div>
              <div class="impact-bar-row"><span>Manual data entry</span><i style="--bar: 66%"></i><b>Measure</b></div>
              <div class="impact-bar-row"><span>Document review</span><i style="--bar: 74%"></i><b>Measure</b></div>
              <div class="impact-bar-row"><span>Missed follow-up</span><i style="--bar: 52%"></i><b>Measure</b></div>
            </div>
          </article>

          <article class="impact-slide" data-impact-slide aria-hidden="true">
            <div class="impact-slide-copy">
              <span>02 · Revenue flow</span>
              <h2>See where good opportunities stop moving</h2>
              <p>Follow the path from the first customer message to a completed next step, then use AI where delays or missing information cause opportunities to stall.</p>
            </div>
            <div class="impact-funnel" aria-label="Illustrative customer opportunity flow">
              <div><strong>Customer interest</strong><span>Measure response time</span></div>
              <i aria-hidden="true">↓</i>
              <div><strong>Useful answer</strong><span>Measure questions resolved</span></div>
              <i aria-hidden="true">↓</i>
              <div><strong>Qualified follow-up</strong><span>Measure completed handoffs</span></div>
              <i aria-hidden="true">↓</i>
              <div><strong>Business result</strong><span>Measure the outcome you chose</span></div>
            </div>
          </article>

          <article class="impact-slide" data-impact-slide aria-hidden="true">
            <div class="impact-slide-copy">
              <span>03 · Growth decision</span>
              <h2>Expand only when the value is visible</h2>
              <p>Compare the starting point with the pilot so the decision to continue, adjust, or grow is based on business evidence.</p>
            </div>
            <div class="impact-scorecard" aria-label="Illustrative AI value scorecard">
              <div><span>Time saved</span><strong>Baseline → Result</strong></div>
              <div><span>Follow-up completed</span><strong>Baseline → Result</strong></div>
              <div><span>Cost per task</span><strong>Baseline → Result</strong></div>
              <div><span>Work handled</span><strong>Baseline → Result</strong></div>
              <div class="impact-decision"><span>Decision</span><strong>Keep · Adjust · Expand</strong></div>
            </div>
          </article>
        </div>
      </div>
      <div class="impact-carousel-dots" aria-label="Business impact views">
        <button class="is-active" type="button" aria-pressed="true" data-impact-dot="0"><span class="sr-only">Operating cost</span></button>
        <button type="button" aria-pressed="false" data-impact-dot="1"><span class="sr-only">Revenue flow</span></button>
        <button type="button" aria-pressed="false" data-impact-dot="2"><span class="sr-only">Growth decision</span></button>
      </div>
      <p class="impact-disclaimer">Illustrative measurement framework. Values are defined with each client; these are not claimed DBX results.</p>
    </aside>
  `
}

function renderValuePoints() {
  return `<ul class="value-points">${valuePoints
    .map(
      (item) => `<li>
        <strong>${item.title}</strong>
        <p>${item.body}</p>
      </li>`
    )
    .join('')}</ul>`
}

const pageSignals = {
  solutionsPage: 'Repeatable use cases with people in control.',
  productsPage: 'A portfolio with openly labeled maturity.',
  servicesPage: 'Implementation tied to your systems and operation.',
  industriesPage: 'Sector workflows—not one-size-fits-all templates.',
  labsPage: 'Discover. Structure. Build. Evaluate. Productize.',
  aboutPage: 'Experienced leaders across the full product lifecycle.',
  contactPage: 'Calendar for speed, form for a short note.',
  dataHandlingPage: 'How we handle data in client projects.',
  responsibleAiPage: 'Escalation paths and clear AI limits.',
  securityRoadmapPage: 'Planned work—not claimed certifications.'
}

function renderHero(page, pageKey) {
  if (page === pages.home) {
    return `
      <section class="hero home-hero signal-hero" id="top">
        <div class="hero-copy" data-motion="reveal">
          ${page.hero.eyebrow ? `<span class="hero-eyebrow">${page.hero.eyebrow}</span>` : ''}
          <h1>${page.hero.headline}</h1>
          <p>${page.hero.body}</p>
          ${page.hero.microcopy ? `<p class="hero-trust">${page.hero.microcopy}</p>` : ''}
          ${renderActions(page.hero.primary, page.hero.secondary, page.hero.secondaryHref)}
        </div>
        ${renderHomeDiagnostic()}
      </section>
    `
  }

  return `
    <section class="hero" id="top">
      <div class="hero-copy">
        <span class="eyebrow">${page.hero.eyebrow}</span>
        <h1>${page.hero.headline}</h1>
        <p>${page.hero.body}</p>
        ${page.hero.microcopy ? `<p class="hero-trust">${page.hero.microcopy}</p>` : ''}
        ${renderActions(page.hero.primary, page.hero.secondary, page.hero.secondaryHref)}
      </div>
      ${renderPageSignal(page.hero.eyebrow, pageKey)}
    </section>
  `
}

function renderHomeDiagnostic() {
  return `
    <aside class="signal-diagnostic" aria-labelledby="signal-diagnostic-title" data-motion="reveal">
      <span class="signal-diagnostic-kicker">Explore before scheduling</span>
      <h2 id="signal-diagnostic-title">Where does work get stuck most often?</h2>
      <div class="signal-diagnostic-options" role="radiogroup" aria-label="Choose a repeated-work example">
        <button type="button" role="radio" data-diagnostic-option="followup" aria-checked="true" tabindex="0">Customer follow-up</button>
        <button type="button" role="radio" data-diagnostic-option="documents" aria-checked="false" tabindex="-1">Document-heavy work</button>
        <button type="button" role="radio" data-diagnostic-option="systems" aria-checked="false" tabindex="-1">Information between systems</button>
      </div>
      <p class="signal-diagnostic-result" data-diagnostic-result aria-live="polite">Possible first step: review where the next customer contact is lost and which tool should receive it.</p>
      <div class="signal-path" aria-label="Illustrative path from friction to a human decision">
        <div class="signal-bubble signal-bubble-friction" data-motion="signal"><span>01</span><strong>Work stalls</strong></div>
        <i aria-hidden="true"></i>
        <div class="signal-bubble signal-bubble-dbx" data-motion="signal"><span>02</span><strong>DBX organizes</strong></div>
        <i aria-hidden="true"></i>
        <div class="signal-bubble signal-bubble-human" data-motion="signal"><span>03</span><strong>Your team decides</strong></div>
      </div>
      <p class="signal-example-note">Illustrative example—the scope depends on the process and available systems.</p>
    </aside>
  `
}

function renderPageSignal(label, pageKey) {
  const message = pageSignals[pageKey] || 'Practical help mapped to how customers reach you.'
  return `
    <aside class="page-signal" aria-label="${label} visual summary">
      <span>${label}</span>
      <strong>${message}</strong>
      <div class="signal-grid">
        <i></i><i></i><i></i><i></i>
      </div>
    </aside>
  `
}

function sectionHeading(eyebrow, title, body) {
  return `
    <div class="section-heading">
      <span class="eyebrow">${eyebrow}</span>
      <h2>${title}</h2>
      ${body ? `<p>${body}</p>` : ''}
    </div>
  `
}

function renderSimpleCards(items, className = 'card-grid') {
  return `<div class="${className}">${items
    .map(
      ([title, body], index) => `
        <article class="content-card">
          <span class="card-index">${String(index + 1).padStart(2, '0')}</span>
          <h3>${title}</h3>
          <p>${body}</p>
        </article>`
    )
    .join('')}</div>`
}

function renderChallengeVisual() {
  return `
    <div class="challenge-visual" aria-label="Fragmented customer follow-up flow">
      <div class="challenge-flow">
        <div class="challenge-flow-top">
          <div class="challenge-node challenge-node-start">
            <span class="challenge-node-dot" aria-hidden="true"></span>
            <span>Customer message</span>
          </div>
          <div class="challenge-connector challenge-connector-down" aria-hidden="true"></div>
          <div class="challenge-channels">WhatsApp · Chat · Email</div>
          <div class="challenge-connector challenge-connector-split" aria-hidden="true"></div>
        </div>
        <div class="challenge-tools">
          <div class="challenge-node challenge-node-tool">
            <span class="challenge-node-dot" aria-hidden="true"></span>
            <span>Team inbox</span>
          </div>
          <span class="challenge-break" aria-hidden="true">×</span>
          <div class="challenge-node challenge-node-tool">
            <span class="challenge-node-dot" aria-hidden="true"></span>
            <span>CRM</span>
          </div>
          <span class="challenge-break" aria-hidden="true">×</span>
          <div class="challenge-node challenge-node-tool">
            <span class="challenge-node-dot" aria-hidden="true"></span>
            <span>Calendar</span>
          </div>
          <span class="challenge-break" aria-hidden="true">×</span>
          <div class="challenge-node challenge-node-tool">
            <span class="challenge-node-dot" aria-hidden="true"></span>
            <span>Support desk</span>
          </div>
        </div>
        <div class="challenge-connector challenge-connector-down challenge-connector-muted" aria-hidden="true"></div>
        <div class="challenge-outcomes">
          <span class="challenge-outcome">Slow response</span>
          <span class="challenge-outcome">Lost context</span>
          <span class="challenge-outcome">Missed lead</span>
          <span class="challenge-outcome">Customer frustration</span>
        </div>
      </div>
    </div>
  `
}

function renderProblem() {
  return `
    <section id="challenge" class="challenge-section signal-friction-section" data-motion="reveal">
      ${sectionHeading(
        'What gets stuck today',
        'Small delays become expensive when they repeat',
        'Slow responses, missed follow-up, and repeated copying can increase cost or let a useful opportunity disappear.'
      )}
      <div class="signal-friction-layout">
        <p class="signal-friction-statement">Before choosing technology, identify the moment when work stops moving.</p>
        <ol class="challenge-points signal-friction-list">
          ${problems
            .map(
              ([title, body], index) => `
                <li>
                  <span class="signal-friction-number">${String(index + 1).padStart(2, '0')}</span>
                  <strong>${title}</strong>
                  <span>${body}</span>
                </li>`
            )
            .join('')}
        </ol>
      </div>
    </section>
  `
}

function renderSolutionVisual() {
  return `
    <div class="solution-visual" aria-label="Connected customer-to-team workflow">
      <div class="solution-flow">
        <div class="solution-flow-top">
          <div class="solution-node solution-node-start">
            <span class="solution-node-dot" aria-hidden="true"></span>
            <span>Customer message</span>
          </div>
          <div class="solution-connector solution-connector-down" aria-hidden="true"></div>
          <div class="solution-channels">WhatsApp · Chat · Email</div>
          <div class="solution-connector solution-connector-down" aria-hidden="true"></div>
        </div>
        <div class="solution-node solution-node-hub">
          <span class="solution-node-dot" aria-hidden="true"></span>
          <span>DBX captures what they need</span>
        </div>
        <div class="solution-connector solution-connector-down" aria-hidden="true"></div>
        <div class="solution-tools">
          <div class="solution-node solution-node-tool">
            <span class="solution-node-dot" aria-hidden="true"></span>
            <span>CRM</span>
          </div>
          <span class="solution-link" aria-hidden="true">✓</span>
          <div class="solution-node solution-node-tool">
            <span class="solution-node-dot" aria-hidden="true"></span>
            <span>Calendar</span>
          </div>
          <span class="solution-link" aria-hidden="true">✓</span>
          <div class="solution-node solution-node-tool">
            <span class="solution-node-dot" aria-hidden="true"></span>
            <span>Team alerts</span>
          </div>
        </div>
        <div class="solution-connector solution-connector-down solution-connector-accent" aria-hidden="true"></div>
        <div class="solution-node solution-node-human">
          <span class="solution-node-dot" aria-hidden="true"></span>
          <span>Your team in the loop</span>
        </div>
        <div class="solution-outcomes">
          <span class="solution-outcome">Faster reply</span>
          <span class="solution-outcome">Clear handoff</span>
          <span class="solution-outcome">No duplicate work</span>
        </div>
      </div>
    </div>
  `
}

function renderSolution() {
  return `
    <section id="solutions" class="section">
      ${sectionHeading(
        'The Solution',
        'Customer messages turn into team action—without the manual chaos.',
        'DBX connects how customers reach you with what your team needs to do next.'
      )}
      <div class="solution-panel">
        ${renderSolutionVisual()}
        <ul class="solution-stages">
          ${solutionStages
            .map(
              (stage) => `
                <li>
                  <strong>${stage.title}</strong>
                  <span>${stage.body}</span>
                </li>`
            )
            .join('')}
        </ul>
        <p class="solution-footnote">Human-supervised. Your tools. Your rules.</p>
      </div>
    </section>
  `
}

function renderUseCasesPreview() {
  return `
    <section id="examples" class="section signal-examples-section" data-motion="reveal">
      ${sectionHeading(
        'See the work move',
        'Three useful scenarios to explore first',
        'Choose a recognizable situation and follow it from the request to the human decision. These are examples to evaluate, not promised results.'
      )}
      ${renderSimpleCards(homeUseCases, 'card-grid')}
      <p class="section-more"><a class="learn-link" href="${route('solutions/')}">See more examples</a></p>
    </section>
  `
}

function renderServicesVisual() {
  return `
    <div class="services-visual" aria-label="How DBX turns one money goal into a measurable AI plan">
      <div class="services-journey">
        <div class="services-journey-step">
          <span class="services-journey-dot" aria-hidden="true"></span>
          <span>Find the goal</span>
        </div>
        <span class="services-journey-arrow" aria-hidden="true">→</span>
        <div class="services-journey-step services-journey-step-hub">
          <span class="services-journey-dot" aria-hidden="true"></span>
          <span>Measure today</span>
        </div>
        <span class="services-journey-arrow" aria-hidden="true">→</span>
        <div class="services-journey-step">
          <span class="services-journey-dot" aria-hidden="true"></span>
          <span>Set up AI</span>
        </div>
        <span class="services-journey-arrow" aria-hidden="true">→</span>
        <div class="services-journey-step">
          <span class="services-journey-dot" aria-hidden="true"></span>
          <span>Test</span>
        </div>
        <span class="services-journey-arrow" aria-hidden="true">→</span>
        <div class="services-journey-step">
          <span class="services-journey-dot" aria-hidden="true"></span>
          <span>Measure results</span>
        </div>
      </div>
    </div>
  `
}

function renderServices(full = false) {
  const visibleServices = full ? services : services.slice(0, 3)
  if (!full) {
    const steps = [
      ['Diagnose', 'Choose one repeated task and define why it is worth improving.'],
      ['Connect', 'Use only the approved information and tools the process needs.'],
      ['Test', 'Try the workflow with the team and keep clear human limits.'],
      ['Measure', 'Compare the result with the starting point before expanding.']
    ]
    return `
      <section id="services" class="section signal-method-section" data-motion="reveal">
        ${sectionHeading(
          'A practical route',
          'Diagnose. Connect. Test. Measure.',
          'The method moves from one business friction to a decision your team can evaluate—without buying more technology than the work needs.'
        )}
        <ol class="signal-method-timeline">
          ${steps.map(([title, body], index) => `<li data-motion="reveal"><span>0${index + 1}</span><strong>${title}</strong><p>${body}</p></li>`).join('')}
        </ol>
        <p class="section-more"><a class="learn-link" href="${route('services/')}">View how DBX helps</a></p>
      </section>
    `
  }
  return `
    <section id="services" class="section">
      ${sectionHeading(
        'A clear plan for your money and your business',
        'First choose what should cost less or produce more',
        'We define the business goal, measure how it works today, and use only the AI and technology needed to improve it.'
      )}
      <div class="services-panel">
        ${renderServicesVisual()}
        <ul class="services-stages">
          ${visibleServices
            .map(
              (service) => `
                <li class="services-stage ${service.core ? 'services-stage-core' : ''}">
                  <span class="services-stage-num" aria-hidden="true">${service.icon}</span>
                  <div class="services-stage-content">
                    <div class="services-stage-head">
                      <strong>${service.title}</strong>
                      ${service.badge ? `<span class="services-stage-badge">${service.badge}</span>` : ''}
                    </div>
                    <p>${service.body}</p>
                    <div class="services-stage-chips">
                      <span class="services-chip"><em>Good if you</em> ${service.goodIf}</span>
                      <span class="services-chip services-chip-outcome"><em>What changes</em> ${service.outcome}</span>
                    </div>
                    ${service.learnHref ? `<a class="learn-link" href="${route(service.learnHref)}">Explore service</a>` : ''}
                  </div>
                </li>`
            )
            .join('')}
        </ul>
        ${full ? '' : `<p class="section-more"><a class="learn-link" href="${route('services/')}">View all services</a></p>`}
      </div>
    </section>
  `
}

function renderManagedOpsVisual() {
  return `
    <div class="managed-visual" aria-label="Ongoing support cycle from launch to improvement">
      <div class="managed-loop">
        ${managedOpsLoop
          .map(
            (label, index) => `
          ${index > 0 ? '<span class="managed-loop-arrow" aria-hidden="true">→</span>' : ''}
          <div class="managed-loop-step${index === 0 ? ' managed-loop-step-start' : index === managedOpsLoop.length - 1 ? ' managed-loop-step-end' : ''}">
            <span class="managed-loop-dot" aria-hidden="true"></span>
            <span>${label}</span>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `
}

function renderManagedOps() {
  return `
    <section id="managed-ai-operations" class="section managed-section">
      ${sectionHeading(
        'Ongoing support',
        'AI does not stop working after launch day.',
        'After WhatsApp and your flows go live, most SMB owners worry about outdated replies, stuck leads, or losing control. DBX stays with you to review, adjust, and improve—without you watching everything alone.'
      )}
      <div class="managed-panel">
        ${renderManagedOpsVisual()}
        <ul class="managed-stages">
          ${managedOpsStages
            .map(
              (stage) => `
            <li class="managed-stage">
              <span class="managed-stage-num" aria-hidden="true">${stage.num}</span>
              <div class="managed-stage-content">
                <strong>${stage.title}</strong>
                <p>${stage.body}</p>
              </div>
            </li>`
            )
            .join('')}
        </ul>
        <p class="managed-footnote">Human-supervised. Your tools. Your rules.</p>
      </div>
    </section>
  `
}

function renderBenefits() {
  return `
    <section id="benefits">
      ${sectionHeading(
        'Business Impact',
        'Operational improvements your team and customers can feel.',
        'DBX focuses on outcomes your team and customers can feel—clearer replies, easier follow-up, and less repeat work.'
      )}
      ${renderSimpleCards(benefits, 'benefit-grid')}
    </section>
  `
}

function renderProcess() {
  return `
    <section id="process" class="process-section">
      ${sectionHeading(
        'A simple and measurable plan',
        'Know the goal, cost, and result before you grow the plan',
        'Start small, compare the result with the starting point, and spend more only when the numbers and business value make sense.'
      )}
      <div class="process-track">
        ${processSteps
          .map(
            (step, index) => `
              <article class="step-card">
                <span>${String(index + 1).padStart(2, '0')}</span>
                <h3>${step.title}</h3>
                <p>${step.body}</p>
                <ul>${step.items.map((item) => `<li>${item}</li>`).join('')}</ul>
              </article>`
          )
          .join('')}
      </div>
    </section>
  `
}

function renderIndustries(full = false) {
  const priorityIndustries = industries.filter((industry) => industry.priority)
  const additionalIndustries = industries.filter((industry) => !industry.priority)
  const industryCards = (items) =>
    items
      .map(
        (industry, index) => `
          <article class="content-card ${industry.priority ? 'priority-card' : ''}">
            <span class="card-index">${String(index + 1).padStart(2, '0')}</span>
            <h3>${industry.title}</h3>
            <p>${industry.body}</p>
            ${industry.example ? `<p class="industry-example">${industry.example}</p>` : ''}
          </article>`
      )
      .join('')

  return `
    <section id="industries">
      ${sectionHeading(
        'Industries',
        'Focused on sectors with repeatable work and clear professional responsibility.',
        'DBX is especially useful when natural-language requests can become structured inputs, controlled actions, and reviewable outputs.'
      )}
      <div class="industry-group">
        <h3>Priority sectors and workflows</h3>
        <div class="industry-grid priority-grid">${industryCards(priorityIndustries)}</div>
      </div>
      ${
        full
          ? `<div class="industry-group additional-group">
        <h3>Additional sectors</h3>
        <div class="industry-grid additional-grid">${industryCards(additionalIndustries)}</div>
      </div>`
          : `<p class="section-more"><a class="learn-link" href="${route('industries/')}">View all industries</a></p>`
      }
    </section>
  `
}

function renderTrust() {
  return `
    <section id="trust" class="trust-section">
      ${sectionHeading(
        'Why DBX Solutions',
        'Accessible AI backed by product, delivery, and operational leadership.',
        'DBX combines practical products with hands-on setup and ongoing improvement around how your organization actually works.'
      )}
      ${renderSimpleCards(trustPoints, 'trust-grid')}
    </section>
  `
}

function renderFaq() {
  return `
    <section id="faq" class="faq-section">
      ${sectionHeading('FAQ', 'Simple answers about money, results, and AI')}
      <div class="faq-list">
        ${faq
          .map(
            ([question, answer]) => `
              <details>
                <summary>${question}</summary>
                <p>${answer}</p>
              </details>`
          )
          .join('')}
      </div>
    </section>
  `
}

function renderProof() {
  return `
    <section id="proof" class="proof-section">
      ${sectionHeading(
        'Results',
        'Designed for evidence, control, and repeatability',
        'We do not publish unsupported performance claims. Each implementation defines the quality, operational, and business measures it must prove.'
      )}
      <div class="proof-panel">
        <ul class="proof-outcomes" aria-label="Typical outcomes after launch">
          ${proofHighlights
            .map(
              ([title, body]) => `
                <li>
                  <strong>${title}</strong>
                  <span>${body}</span>
                </li>`
            )
            .join('')}
        </ul>
      </div>
    </section>
  `
}

function renderMarketEvidence() {
  return `
    <section id="market-evidence" class="market-evidence-section">
      ${sectionHeading(
        'Why consider AI now',
        'A small team can produce more without making the business more complicated',
        'The data shows that smaller businesses still use AI less than large companies and that most business use supports people rather than replacing them. These are market statistics, not DBX results.'
      )}
      <div class="market-stat-grid">
        ${marketStats.map((stat) => `
          <article class="market-stat-card">
            <strong class="market-stat-value">${stat.value}</strong>
            <h3>${stat.title}</h3>
            <p>${stat.body}</p>
            <p class="market-stat-meaning">${stat.meaning}</p>
            <a href="${stat.sourceUrl}" target="_blank" rel="noopener noreferrer">Source: ${stat.source}</a>
          </article>
        `).join('')}
      </div>
    </section>
  `
}

function renderEnterpriseValue() {
  return `
    <section id="enterprise-practices" class="enterprise-practices-section signal-control-section" data-motion="reveal">
      ${sectionHeading(
        'People stay in control',
        'AI prepares the work. People keep the important decisions.',
        'The workflow can organize approved information and prepare a next step. Your team retains review, judgment, and responsibility.'
      )}
      <div class="signal-control-split">
        <article>
          <span class="signal-control-label">AI prepares</span>
          <h3>Organizes repeatable work</h3>
          <ul><li>Uses approved business information</li><li>Prepares the next step</li><li>Connects tools when technically possible</li></ul>
        </article>
        <article>
          <span class="signal-control-label">People decide</span>
          <h3>Keep judgment and responsibility</h3>
          <ul><li>Review sensitive or unusual cases</li><li>Communicate with customers</li><li>Approve important actions</li></ul>
        </article>
      </div>
    </section>
  `
}

function renderLabsSeal() {
  return `
    <section class="labs-seal-section">
      <span class="eyebrow">Built by DBX Labs</span>
      <h2>We structure and test the technology behind repeatable solutions</h2>
      <p>DBX Labs explores repeated business needs, builds controlled workflows, and tests what proves useful before it can become a supported product.</p>
      <p class="section-more"><a class="learn-link" href="${route('packages/')}">Products and initiatives</a></p>
    </section>
  `
}

function renderLabsIntro() {
  return `
    <section id="dbx-labs" class="labs-intro-section">
      ${sectionHeading(
        'DBX Labs',
        'The product factory behind every repeatable DBX solution',
        'DBX Labs starts with a real operational need, structures the work, connects AI with approved knowledge and tools, validates the result, and productizes what proves useful.'
      )}
      <div class="labs-model" aria-label="DBX Labs productization model">
        <strong>Real need</strong><span aria-hidden="true">→</span>
        <strong>Controlled workflow</strong><span aria-hidden="true">→</span>
        <strong>Validated pilot</strong><span aria-hidden="true">→</span>
        <strong>Repeatable product</strong><span aria-hidden="true">→</span>
        <strong>Launch and support</strong>
      </div>
      <p class="section-more"><a class="learn-link" href="${route('packages/')}">Products and initiatives</a></p>
    </section>
  `
}

function renderProducts(preview = false) {
  const items = preview ? products.slice(0, 4) : products
  return `
    <section id="products" class="products-section">
      ${sectionHeading(
        'Products and initiatives',
        'Built from needs we can understand, test, and repeat',
        'We label the maturity of every offering openly so clients can distinguish what is available from what is still being validated or developed.'
      )}
      <div class="product-grid">
        ${items.map((product) => `
          <article class="product-card">
            <span class="product-status">${product.status}</span>
            <h3>${product.title}</h3>
            <p>${product.body}</p>
            <p class="product-audience">${product.audience}</p>
          </article>
        `).join('')}
      </div>
      ${preview ? `<p class="section-more"><a class="learn-link" href="${route('packages/')}">Explore the full portfolio</a></p>` : ''}
    </section>
  `
}

function renderLabsProcess() {
  return `
    <section id="labs-process">
      ${sectionHeading(
        'Productization process',
        'A disciplined path from idea to supported product',
        'A concept does not become a product because it uses AI. It becomes a product after the workflow, boundaries, evidence, and operating responsibilities are clear.'
      )}
      ${renderSimpleCards(labsStages, 'labs-stage-grid')}
    </section>
  `
}

function renderControlModel() {
  const controls = [
    ['Natural conversation in', 'People explain what they need without learning a rigid technical interface.'],
    ['Structured data and rules', 'The workflow validates required information, permitted actions, and known exceptions.'],
    ['Grounded tools and knowledge', 'AI uses approved sources, APIs, and systems appropriate to the use case.'],
    ['Controlled output', 'Results follow a defined format and include the context a reviewer needs.'],
    ['Human responsibility', 'Professionals retain review, judgment, and approval when the risk requires it.'],
    ['Continuous evaluation', 'Quality, exceptions, changes, cost, and residual risk are reviewed after launch.']
  ]
  return `
    <section id="control-model">
      ${sectionHeading(
        'Controlled AI',
        'Free-form human needs in. Structured, reviewable work out.',
        'DBX designs for reduced unsupported output—not impossible promises of zero error. The level of control and human review follows the risk of the workflow.'
      )}
      ${renderSimpleCards(controls, 'control-grid')}
    </section>
  `
}

function renderChannel() {
  return `
    <section id="channels" class="channel-section">
      ${sectionHeading(
        'WhatsApp and the channels your customers already use',
        'Turn more messages into timely answers and clear next steps',
        'AI can capture what the customer needs, organize the information, update your tools, and alert the right person so opportunities do not sit waiting.'
      )}
      <div class="channel-strip" aria-label="Supported channel and system categories">
        <span>WhatsApp</span><span>Web chat</span><span>Email</span><span>SMS</span><span>Forms</span><span>CRM</span><span>APIs</span><span>Legacy systems</span>
      </div>
    </section>
  `
}

function renderLeadership(preview = false) {
  const items = preview ? leadership : leadership
  return `
    <section id="leadership" class="leadership-section">
      ${sectionHeading(
        'Leadership',
        'Experienced people for decisions that affect your customers and your money',
        'DBX brings together business, legal, product, customer service, cloud, and security experience so the plan considers both the financial goal and the technology needed to support it.'
      )}
      <div class="leadership-grid">
        ${items.map((leader) => `
          <article class="leader-card">
            <h3>${leader.name}</h3>
            <strong>${leader.role}</strong>
            <p>${leader.experience}</p>
            ${leader.profile ? `<a href="${leader.profile}" target="_blank" rel="noopener noreferrer">Professional profile</a>` : ''}
          </article>
        `).join('')}
      </div>
      <p class="leadership-disclaimer">Professional affiliations describe individual experience only. They do not imply sponsorship, partnership, or endorsement of DBX Solutions by the organizations named.</p>
    </section>
  `
}

function renderPricingNote() {
  return `
    <section class="note-panel pricing-note">
      <h2>Pricing designed around a sustainable scope</h2>
      <p>Final pricing depends on the selected product, implementation scope, integrations, usage, support, and managed operations. DBX will publish package prices only after those inclusions and limits are approved.</p>
      <p>Until then, a consultation will separate product access, implementation, variable usage, and ongoing support so the commercial scope is clear.</p>
    </section>
  `
}

function renderCta(block) {
  const primary = block.primary || PRIMARY_CTA
  const secondary = block.secondary || 'Explore Solutions'
  const secondaryHref = block.secondaryHref || 'solutions/'
  return `
    <section class="cta-panel ${block.final ? 'final-cta' : ''}">
      <span class="eyebrow">${block.final ? 'Next Step' : 'Start Practical'}</span>
      <h2>${block.title}</h2>
      <p>${block.body}</p>
      ${block.final ? renderActions(primary) : renderActions(primary, secondary, secondaryHref)}
      <p class="cta-note">${block.note}</p>
    </section>
  `
}

function renderPolicyList(block) {
  return `
    <section class="policy-list-section">
      <h2>${block.title}</h2>
      <ul class="policy-list">
        ${block.items.map((item) => `<li>${item}</li>`).join('')}
      </ul>
    </section>
  `
}

function renderRoadmap(block) {
  return `
    <section class="roadmap-section">
      ${sectionHeading(block.eyebrow, block.title, block.body)}
      <ul class="policy-list roadmap-list">
        ${block.items.map((item) => `<li>${item}</li>`).join('')}
      </ul>
      <p class="section-note">${block.disclaimer}</p>
    </section>
  `
}

function renderSolutionsPage() {
  const solutionItems = services.slice(0, 5)
  return `
    <section id="what-we-help-with">
      ${sectionHeading(
        'What we help with',
        'Five practical ways to improve WhatsApp and follow-up',
        'Each starts with a real customer moment—not a technology catalog.'
      )}
      <div class="services-panel">
        ${renderServicesVisual()}
        <ul class="services-stages">
          ${solutionItems
            .map(
              (service) => `
                <li class="services-stage ${service.core ? 'services-stage-core' : ''}">
                  <span class="services-stage-num" aria-hidden="true">${service.icon}</span>
                  <div class="services-stage-content">
                    <div class="services-stage-head">
                      <strong>${service.title}</strong>
                      ${service.badge ? `<span class="services-stage-badge">${service.badge}</span>` : ''}
                    </div>
                    <p>${service.body}</p>
                    <div class="services-stage-chips">
                      <span class="services-chip"><em>Good if you</em> ${service.goodIf}</span>
                      <span class="services-chip services-chip-outcome"><em>What changes</em> ${service.outcome}</span>
                    </div>
                  </div>
                </li>`
            )
            .join('')}
        </ul>
      </div>
    </section>
  `
}

function renderTextSplit(block) {
  return `
    <section class="text-split">
      ${block.sections.map((item) => `<article><h2>${item.title}</h2><p>${item.body}</p></article>`).join('')}
    </section>
  `
}

function renderValues(block) {
  return `
    <section id="values">
      ${sectionHeading('Values', 'How we approach practical AI adoption')}
      ${renderSimpleCards(block.items, 'value-grid')}
    </section>
  `
}

function renderNote(block) {
  return `
    <section class="note-panel">
      <h2>${block.title}</h2>
      <p>${block.body}</p>
    </section>
  `
}

function renderContact() {
  const fields = [
    ['name', 'Name', 'text', 'Your name', 'name'],
    ['email', 'Business email', 'email', 'name@company.com', 'email'],
    ['phone', 'Phone or WhatsApp', 'tel', '+1 (555) 000-0000', 'tel']
  ]
  const options = [
    'Explore a DBX product',
    'Automate a repeatable workflow',
    'Connect AI with existing systems',
    'Improve WhatsApp or customer operations',
    'Not sure where to start'
  ]
  const privacyHref = href('privacy-policy/')
  const termsHref = href('terms-of-service/')
  const locale = getLocale()
  return `
    <section id="contact" class="contact-layout">
      <div>
        ${sectionHeading(
          'Schedule a diagnostic',
          'Choose the calendar or prepare a short email request.',
          'The diagnostic reviews one repeated task, the tools involved, and a result worth measuring. The form below prepares an email; your request is complete only after you send that email.'
        )}
        ${contactPrivacyNoticeHtml(privacyHref, termsHref, locale)}
        <div class="contact-options">
          <a data-track="schedule_click" data-cta-id="contact-calendar" href="${CALENDAR_URL}" target="_blank" rel="noopener noreferrer">Schedule directly on the calendar</a>
          <a href="mailto:${CONTACT_EMAIL}">Email ${CONTACT_EMAIL}</a>
          ${contactComplianceChannelsHtml(locale)}
        </div>
      </div>
      <form class="lead-form">
        ${fields
          .map(
            ([name, label, type, placeholder, autocomplete]) => `
              <label for="${name}">${label}
                <input id="${name}" name="${name}" type="${type}" autocomplete="${autocomplete}" placeholder="${placeholder}" maxlength="${name === 'phone' ? '40' : '120'}" ${name === 'name' || name === 'email' ? 'required' : ''} />
              </label>`
          )
          .join('')}
        <label for="goal">What are you looking to improve?
          <select id="goal" name="goal" required>
            <option value="">Select one</option>
            ${options.map((option) => `<option>${option}</option>`).join('')}
          </select>
        </label>
        <label class="full-field" for="message">Message <span class="field-optional">(optional)</span>
          <textarea id="message" name="message" rows="4" maxlength="1000" placeholder="Share your main channel, common questions, or follow-up challenge."></textarea>
        </label>
        ${smsConsentCheckboxHtml(href('privacy-policy/'), href('sms-terms/'), 'Enter a valid mobile number to authorize SMS messages.', locale)}
        ${privacyAuthorizationCheckboxHtml(privacyHref, termsHref, locale)}
        <button class="btn btn-primary" type="submit">Prepare email request</button>
        <p class="form-confirmation" role="status" hidden>Your email app is opening. Send the prepared email to complete your request; DBX has not received it yet.</p>
        <div class="form-fallback" hidden>
          <p>If your email app did not open, copy this message and send it to contact@dbx-solutions.com.</p>
          <textarea class="form-fallback-text" readonly></textarea>
          <button class="btn btn-secondary" type="button" data-copy-lead>Copy message</button>
        </div>
      </form>
    </section>
  `
}

function renderBlock(block) {
  if (block.type === 'proof') return renderProof()
  if (block.type === 'marketEvidence') return renderMarketEvidence()
  if (block.type === 'enterpriseValue') return renderEnterpriseValue()
  if (block.type === 'labsSeal') return renderLabsSeal()
  if (block.type === 'labsIntro') return renderLabsIntro()
  if (block.type === 'products') return renderProducts(block.preview)
  if (block.type === 'labsProcess') return renderLabsProcess()
  if (block.type === 'controlModel') return renderControlModel()
  if (block.type === 'channel') return renderChannel()
  if (block.type === 'leadership') return renderLeadership(block.preview)
  if (block.type === 'pricingNote') return renderPricingNote()
  if (block.type === 'problem') return renderProblem()
  if (block.type === 'solution') return renderSolution()
  if (block.type === 'useCasesPreview') return renderUseCasesPreview()
  if (block.type === 'services') return renderServices(block.full)
  if (block.type === 'managedOps') return renderManagedOps()
  if (block.type === 'benefits') return renderBenefits()
  if (block.type === 'process') return renderProcess()
  if (block.type === 'industries') return renderIndustries(block.full)
  if (block.type === 'trust') return renderTrust()
  if (block.type === 'faq') return renderFaq()
  if (block.type === 'cta') return renderCta(block)
  if (block.type === 'solutionsPage') return renderSolutionsPage()
  if (block.type === 'textSplit') return renderTextSplit(block)
  if (block.type === 'values') return renderValues(block)
  if (block.type === 'note') return renderNote(block)
  if (block.type === 'contact') return renderContact()
  if (block.type === 'policyList') return renderPolicyList(block)
  if (block.type === 'roadmap') return renderRoadmap(block)
  return ''
}

function renderFooter() {
  const locale = getLocale()
  const usRegLabel = locale === 'es' ? 'Florida, EE. UU. · Registro' : locale === 'pt' ? 'Flórida, EUA · Registro' : 'Florida, USA · Reg.'
  const coRegLabel = locale === 'pt' ? 'Colômbia · NIT' : 'Colombia · NIT'
  return `
    <footer>
      <div>
        <a href="${href('')}" class="footer-logo" aria-label="DBX Solutions home"><img src="${href('logo.png')}" alt="DBX Solutions" width="148" height="36" /></a>
        <p>DBX helps small and midsize businesses reduce repeated work by starting with one task, keeping people in control, and measuring before expanding.</p>
        <strong>One task. One starting measure. One clear next decision.</strong>
      </div>
      <nav aria-label="Footer navigation">
        ${footerNav.map((item) => `<a href="${href(item.path)}">${item.label}</a>`).join('')}
        <span class="footer-heading">Legal</span>
        ${legalLinks.map((item) => `<a href="${href(item.path)}">${item.label}</a>`).join('')}
      </nav>
      <div class="footer-cta">
        <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
        <a href="https://www.linkedin.com/in/ricardo-de-biase" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <div class="footer-entities" data-no-translate="true">
          <p class="footer-cookie-note"><strong>${COMPANY_LEGAL_NAME}</strong> · ${usRegLabel} ${COMPANY_US_REG} · ${COMPANY_US_ADDRESS} · <a href="tel:+13212874509">${CONTACT_PHONE_DISPLAY}</a></p>
          <p class="footer-cookie-note"><strong>${COMPANY_CO_LEGAL_NAME}</strong> · ${coRegLabel} ${COMPANY_CO_NIT} · ${COMPANY_CO_ADDRESS} · <a href="mailto:${COMPANY_CO_EMAIL}">${COMPANY_CO_EMAIL}</a> · <a href="tel:+573182923538">${COMPANY_CO_PHONE_DISPLAY}</a></p>
          ${footerPrivacyLineHtml(PRIVACY_EMAIL, locale)}
        </div>
        <p class="footer-cookie-note">Essential site features work without optional cookies. Optional chat loads only with your consent. See our <a href="${href('privacy-policy/')}">Privacy Policy</a>.</p>
      </div>
    </footer>
  `
}

function bindInteractions(app, pageKey) {
  const navToggle = document.querySelector('.nav-toggle')
  navToggle?.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('nav-open')
    navToggle.setAttribute('aria-expanded', String(isOpen))
  })

  document.querySelectorAll('#primary-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      document.body.classList.remove('nav-open')
      navToggle?.setAttribute('aria-expanded', 'false')
    })
  })

  bindLocaleToggle(pageKey, mountPage, ({ from, to }) => {
    trackEvent('language_select', { from, to, page: pageKey })
  })

  const diagnosticResults = {
    followup: 'Possible first step: review where the next customer contact is lost and which tool should receive it.',
    documents: 'Possible first step: choose one frequent document and separate automated preparation from professional review.',
    systems: 'Possible first step: locate where information is copied again and confirm whether an integration is technically possible.'
  }
  const diagnosticResult = app.querySelector('[data-diagnostic-result]')
  const diagnosticOptions = [...app.querySelectorAll('[data-diagnostic-option]')]
  const selectDiagnostic = (button, moveFocus = false) => {
    diagnosticOptions.forEach((item) => {
      const isSelected = item === button
      item.setAttribute('aria-checked', String(isSelected))
      item.tabIndex = isSelected ? 0 : -1
    })
    if (diagnosticResult) diagnosticResult.textContent = translateText(diagnosticResults[button.dataset.diagnosticOption], getLocale())
    trackEvent('diagnostic_select', { page: pageKey, locale: getLocale(), scenario: button.dataset.diagnosticOption })
    if (moveFocus) button.focus()
  }
  diagnosticOptions.forEach((button, index) => {
    button.addEventListener('click', () => selectDiagnostic(button))
    button.addEventListener('keydown', (event) => {
      if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(event.key)) return
      event.preventDefault()
      const step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1
      selectDiagnostic(diagnosticOptions[(index + step + diagnosticOptions.length) % diagnosticOptions.length], true)
    })
  })

  const impactCarousel = app.querySelector('.impact-carousel')
  if (impactCarousel) {
    const track = impactCarousel.querySelector('[data-impact-track]')
    const viewport = impactCarousel.querySelector('[data-impact-viewport]')
    const slides = [...impactCarousel.querySelectorAll('[data-impact-slide]')]
    const dots = [...impactCarousel.querySelectorAll('[data-impact-dot]')]
    const count = impactCarousel.querySelector('.impact-carousel-count')
    let activeIndex = 0

    const showImpactSlide = (requestedIndex) => {
      activeIndex = (requestedIndex + slides.length) % slides.length
      if (track) track.style.transform = `translateX(-${activeIndex * 100}%)`
      slides.forEach((slide, index) => {
        const isActive = index === activeIndex
        slide.classList.toggle('is-active', isActive)
        slide.setAttribute('aria-hidden', String(!isActive))
      })
      dots.forEach((dot, index) => {
        const isActive = index === activeIndex
        dot.classList.toggle('is-active', isActive)
        dot.setAttribute('aria-pressed', String(isActive))
        dot.tabIndex = isActive ? 0 : -1
      })
      if (count) count.textContent = `${activeIndex + 1} / ${slides.length}`
    }

    impactCarousel.querySelector('[data-impact-prev]')?.addEventListener('click', () => showImpactSlide(activeIndex - 1))
    impactCarousel.querySelector('[data-impact-next]')?.addEventListener('click', () => showImpactSlide(activeIndex + 1))
    dots.forEach((dot, index) => dot.addEventListener('click', () => showImpactSlide(index)))
    viewport?.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') showImpactSlide(activeIndex - 1)
      if (event.key === 'ArrowRight') showImpactSlide(activeIndex + 1)
      if (event.key === 'Home') showImpactSlide(0)
      if (event.key === 'End') showImpactSlide(slides.length - 1)
    })
  }

  app.querySelector('.lead-form')?.addEventListener('submit', (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const phoneInput = form.querySelector('#phone')
    const phone = String(data.get('phone') || '').trim()
    const privacyConsent = form.querySelector('#lead-privacy-consent')
    const privacyError = form.querySelector('#lead-privacy-consent-error')
    const consent = form.querySelector('#lead-sms-consent')
    const consentError = form.querySelector('#lead-sms-consent-error')
    const smsNotice = form.querySelector('#lead-sms-notice')
    const optedIn = Boolean(consent?.checked)
    const phoneDigits = phone.replace(/\D/g, '')

    if (privacyConsent && !privacyConsent.checked) {
      if (privacyError) privacyError.hidden = false
      privacyConsent.setAttribute('aria-invalid', 'true')
      privacyConsent.focus()
      return
    }
    if (privacyError) privacyError.hidden = true
    privacyConsent?.removeAttribute('aria-invalid')

    if (optedIn && (phoneDigits.length < 7 || !/^\+?[0-9().\s-]+$/.test(phone))) {
      if (consentError) consentError.hidden = false
      phoneInput?.setAttribute('aria-invalid', 'true')
      phoneInput?.focus()
      return
    }
    if (consentError) consentError.hidden = true
    phoneInput?.removeAttribute('aria-invalid')

    const nowIso = new Date().toISOString()
    const locale = getLocale()
    const mailLabels =
      locale === 'es'
        ? { subject: 'Solicitud de consulta', name: 'Nombre', email: 'Correo', phone: 'Teléfono/WhatsApp', goal: 'Objetivo', privacyAuth: 'Autorización de datos personales', sms: 'Consentimiento SMS', smsPrepared: 'Consentimiento preparado (UTC)', smsSource: 'Fuente', smsNotice: 'Aviso aceptado', yes: 'Sí', no: 'No', none: 'No indicado' }
        : locale === 'pt'
          ? { subject: 'Solicitação de consulta', name: 'Nome', email: 'E-mail', phone: 'Telefone/WhatsApp', goal: 'Objetivo', privacyAuth: 'Autorização de dados pessoais', sms: 'Consentimento SMS', smsPrepared: 'Consentimento preparado (UTC)', smsSource: 'Origem', smsNotice: 'Aviso aceito', yes: 'Sim', no: 'Não', none: 'Não informado' }
          : { subject: 'Consultation request', name: 'Name', email: 'Email', phone: 'Phone/WhatsApp', goal: 'Goal', privacyAuth: 'Privacy authorization', sms: 'SMS consent', smsPrepared: 'Consent prepared (UTC)', smsSource: 'Source', smsNotice: 'Accepted notice', yes: 'Yes', no: 'No', none: 'Not provided' }

    const cleanLine = (value, max = 160) => String(value || '').replace(/[\r\n\0]+/g, ' ').trim().slice(0, max)
    const cleanMultiline = (value, max = 1000) => String(value || '').replace(/\0+/g, '').trim().slice(0, max)
    const goal = cleanLine(data.get('goal'), 120) || 'General'
    const subject = encodeURIComponent(`${mailLabels.subject}: ${goal}`)
    const lines = [
      `${mailLabels.name}: ${cleanLine(data.get('name'), 120)}`,
      `${mailLabels.email}: ${cleanLine(data.get('email'), 120)}`,
      `${mailLabels.phone}: ${cleanLine(phone, 40) || mailLabels.none}`,
      `${mailLabels.privacyAuth}: ${mailLabels.yes} (v${LEGAL_VERSION}, ${nowIso}, https://dbx-solutions.com/contact/)`,
      `${mailLabels.sms}: ${optedIn ? mailLabels.yes : mailLabels.no}`
    ]
    if (optedIn) {
      lines.push(
        `${mailLabels.smsPrepared}: ${nowIso}`,
        `${mailLabels.smsSource}: https://dbx-solutions.com/contact/`,
        `${mailLabels.smsNotice} (${locale}): ${cleanLine(smsNotice?.textContent || '', 600)}`
      )
    }
    lines.push(
      `${mailLabels.goal}: ${goal}`,
      '',
      cleanMultiline(data.get('message'), 1000)
    )
    const plain = lines.join('\n').slice(0, 1800)
    const body = encodeURIComponent(plain)
    const fallback = form.querySelector('.form-fallback')
    const fallbackText = form.querySelector('.form-fallback-text')
    if (fallbackText) fallbackText.value = plain
    if (fallback) fallback.hidden = false

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`

    trackEvent('lead_form_email_prepare', {
      page: pageKey,
      locale
    })

    const confirmation = form.querySelector('.form-confirmation')
    if (confirmation) confirmation.hidden = false
  })

  app.querySelector('[data-copy-lead]')?.addEventListener('click', async () => {
    const field = app.querySelector('.form-fallback-text')
    const text = field?.value || ''
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      field?.focus()
      field?.select()
    }
  })

  const leadForm = app.querySelector('.lead-form')
  leadForm?.addEventListener('input', () => {
    if (leadForm.dataset.started === 'true') return
    leadForm.dataset.started = 'true'
    trackEvent('lead_form_start', {
      page: pageKey,
      locale: getLocale()
    })
  })
}

const pagePaths = {
  home: '',
  solutionsPage: 'solutions/',
  productsPage: 'packages/',
  servicesPage: 'services/',
  industriesPage: 'industries/',
  labsPage: 'labs/',
  aboutPage: 'about/',
  contactPage: 'contact/',
  dataHandlingPage: 'data-handling-notice/',
  responsibleAiPage: 'responsible-ai-policy/',
  securityRoadmapPage: 'security-roadmap/'
}

export function mountPage(pageKey) {
  const app = document.querySelector('#app')
  const page = pages[pageKey]
  if (!app || !page) return
  const locale = getLocale()

  document.documentElement.lang = getHtmlLang(locale)
  setMeta(page, pageKey)
  document.title = translateText(document.title, locale)
  const description = document.querySelector('meta[name="description"]')
  if (description) description.setAttribute('content', translateText(description.getAttribute('content'), locale))
  const html = `
    <div class="wrapper ${pageKey === 'home' ? 'home-wrapper' : ''}">
      ${renderHeader(pageKey)}
      <main>
        ${renderHero(page, pageKey)}
        ${page.blocks.map(renderBlock).join('')}
      </main>
      ${renderFooter()}
      <a class="mobile-sticky-cta" data-track="schedule_click" data-cta-id="mobile-sticky" href="${CALENDAR_URL}" target="_blank" rel="noopener noreferrer">${PRIMARY_CTA}</a>
      ${renderConsentBanner(href('privacy-policy/'))}
    </div>
  `
  app.innerHTML = translateHtml(html, locale)
  bindInteractions(app, pageKey)
  initSignalMotion(app)
  bindConsentControls({ onExperienceAllowed: initIntercom })
  if (hasExperienceConsent()) initIntercom()

  app.querySelectorAll('[data-track]').forEach((element) => {
    element.addEventListener('click', () => {
      trackEvent(element.dataset.track, {
        page: pageKey,
        locale,
        cta_id: element.dataset.ctaId || 'unspecified'
      })
    })
  })
}
