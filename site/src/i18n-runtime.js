import { ptEntries } from './i18n/pt-entries.js'

const storageKey = 'dbx-locale'
const defaultLocale = 'en'
const supportedLocales = ['en', 'es', 'pt']
const localeMeta = {
  en: { label: 'English (United States)', short: 'EN' },
  es: { label: 'Español (Colombia)', short: 'ES' },
  pt: { label: 'Português (Brazil)', short: 'PT' }
}

const flagSvgs = {
  en: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="15" fill="#b22234"/><g fill="#fff"><rect y="1.15" width="21" height="1.15"/><rect y="3.46" width="21" height="1.15"/><rect y="5.77" width="21" height="1.15"/><rect y="8.08" width="21" height="1.15"/><rect y="10.38" width="21" height="1.15"/><rect y="12.69" width="21" height="1.15"/></g><rect width="8.4" height="8.05" fill="#3c3b6e"/><g fill="#fff"><circle cx="1.35" cy="1.1" r=".42"/><circle cx="2.7" cy="1.1" r=".42"/><circle cx="4.05" cy="1.1" r=".42"/><circle cx="5.4" cy="1.1" r=".42"/><circle cx="6.75" cy="1.1" r=".42"/><circle cx="2.03" cy="2.35" r=".42"/><circle cx="3.38" cy="2.35" r=".42"/><circle cx="4.73" cy="2.35" r=".42"/><circle cx="6.08" cy="2.35" r=".42"/><circle cx="7.43" cy="2.35" r=".42"/><circle cx="1.35" cy="3.6" r=".42"/><circle cx="2.7" cy="3.6" r=".42"/><circle cx="4.05" cy="3.6" r=".42"/><circle cx="5.4" cy="3.6" r=".42"/><circle cx="6.75" cy="3.6" r=".42"/><circle cx="2.03" cy="4.85" r=".42"/><circle cx="3.38" cy="4.85" r=".42"/><circle cx="4.73" cy="4.85" r=".42"/><circle cx="6.08" cy="4.85" r=".42"/><circle cx="7.43" cy="4.85" r=".42"/><circle cx="1.35" cy="6.1" r=".42"/><circle cx="2.7" cy="6.1" r=".42"/><circle cx="4.05" cy="6.1" r=".42"/><circle cx="5.4" cy="6.1" r=".42"/><circle cx="6.75" cy="6.1" r=".42"/></g></svg>`,
  es: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="7.5" fill="#fcd116"/><rect y="7.5" width="21" height="3.75" fill="#003893"/><rect y="11.25" width="21" height="3.75" fill="#ce1126"/></svg>`,
  pt: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="15" fill="#009b3a"/><polygon fill="#fedf00" points="10.5,1.4 19.2,7.5 10.5,13.6 1.8,7.5"/><circle fill="#002776" cx="10.5" cy="7.5" r="3.1"/><path fill="#fff" stroke="#002776" stroke-width=".2" d="M7.1 8.1c2.2-2.8 5.8-1.2 6.8 1.5-2.5.8-5.1-.2-6.8-1.5z"/></svg>`
}
const htmlLang = { en: 'en', es: 'es', pt: 'pt-BR' }
export function updateHreflang() {
  if (typeof document === 'undefined') return
  const head = document.head
  head.querySelectorAll('link[data-dbx-hreflang]').forEach((el) => el.remove())
}

const esEntries = [
  [
    "Answers from your real info",
    "Respuestas con tu información real"
  ],
  [
    "Replies use your prices, hours, and services—not generic guesses.",
    "Respuestas con tus precios, horarios y servicios—no suposiciones genéricas."
  ],
  [
    "WhatsApp, chat, and email together",
    "WhatsApp, chat y correo juntos"
  ],
  [
    "Meet customers on the channels they already use.",
    "Atiende en los canales que tus clientes ya usan."
  ],
  [
    "Your CRM stays updated",
    "Tu CRM se mantiene actualizado"
  ],
  [
    "What they said shows up in your tools without retyping.",
    "Lo que dijeron aparece en tus herramientas sin volver a escribir."
  ],
  [
    "Your team steps in when it matters",
    "Tu equipo entra cuando importa"
  ],
  [
    "People take over for judgment calls and closing.",
    "Las personas toman decisiones y cierres importantes."
  ],
  [
    "Conversation details often stay separate from the CRM, calendar, support queue, or your team's daily work.",
    "Los detalles de la conversación quedan separados del CRM, calendario, cola de soporte o el trabajo diario de tu equipo."
  ],
  [
    "More conversations without hiring first",
    "Más conversaciones sin contratar primero"
  ],
  [
    "Handle more routine messages while your team focuses on higher-value work.",
    "Atiende más mensajes rutinarios mientras tu equipo se enfoca en trabajo de mayor valor."
  ],
  [
    "We review how customers reach you, the tools you use, repeat questions, and what outcomes matter most.",
    "Revisamos cómo te contactan, las herramientas que usas, preguntas repetidas y qué resultados importan."
  ],
  [
    "Map where replies slow down",
    "Ubicar dónde se demoran las respuestas"
  ],
  [
    "Pick business priorities",
    "Definir prioridades del negocio"
  ],
  [
    "We map replies, handoffs, and connections to your CRM or team—aligned with how you already work.",
    "Mapeamos respuestas, traspasos y conexiones con tu CRM o equipo—alineados con cómo ya trabajas."
  ],
  [
    "Set up handoff rules",
    "Definir reglas de traspaso"
  ],
  [
    "Plan team alerts",
    "Planear alertas al equipo"
  ],
  [
    "We build, test, and launch on your channels using your existing tools and guidelines.",
    "Construimos, probamos y lanzamos en tus canales con tus herramientas y lineamientos."
  ],
  [
    "Set up WhatsApp and chat replies",
    "Configurar respuestas en WhatsApp y chat"
  ],
  [
    "We review real conversations, improve answers, and refine follow-up as your business changes.",
    "Revisamos conversas reales, mejoramos respuestas y refinamos el seguimiento según cambia tu negocio."
  ],
  [
    "Spot new opportunities",
    "Detectar nuevas oportunidades"
  ],
  [
    "Capture project scope on WhatsApp, qualify inquiries faster, and hand off to the right advisor with context.",
    "Captura el alcance del proyecto en WhatsApp, califica consultas más rápido y traspasa al asesor correcto con contexto."
  ],
  [
    "Answer after-hours questions about hours and services, guide booking inquiries, and escalate urgent cases to staff.",
    "Responde preguntas fuera de horario, orienta reservas y escala casos urgentes al equipo."
  ],
  [
    "Qualify buyers and sellers on WhatsApp, answer property FAQs, and alert the listing advisor with budget and timing.",
    "Califica compradores y vendedores en WhatsApp, responde preguntas frecuentes y alerta al asesor con presupuesto y plazos."
  ],
  [
    "Collect quote details—service type, location, photos—so your team replies with accurate next steps, not repeat questions.",
    "Recopila datos de cotización—tipo de servicio, ubicación, fotos—para que tu equipo responda con pasos claros."
  ],
  [
    "Handle product and order questions on WhatsApp and bring structured details before a person handles exceptions.",
    "Atiende preguntas de productos y pedidos en WhatsApp y organiza detalles antes de que una persona maneje excepciones."
  ],
  [
    "Answer program FAQs, qualify interest, and land enrollment-ready leads in your CRM with notes.",
    "Responde preguntas del programa, califica interés y deja prospectos listos en tu CRM con notas."
  ],
  [
    "Handle general service questions consistently; route sensitive or compliance topics to a human reviewer.",
    "Responde preguntas generales con consistencia; deriva temas sensibles o de cumplimiento a una persona."
  ],
  [
    "Built for growing businesses",
    "Hecho para negocios en crecimiento"
  ],
  [
    "Practical help without enterprise-level complexity or long consulting projects.",
    "Ayuda práctica sin complejidad empresarial ni proyectos de consultoría largos."
  ],
  [
    "Business first",
    "El negocio primero"
  ],
  [
    "We start with how customers reach you and what your team needs—not with a technology pitch.",
    "Empezamos por cómo te contactan y qué necesita tu equipo—no por una venta tecnológica."
  ],
  [
    "Fits your existing tools",
    "Encaja con tus herramientas actuales"
  ],
  [
    "We connect WhatsApp, chat, CRM, and alerts to how you already work.",
    "Conectamos WhatsApp, chat, CRM y alertas con cómo ya trabajas."
  ],
  [
    "Tied to real outcomes",
    "Vinculado a resultados reales"
  ],
  [
    "Every project links to faster replies, cleaner follow-up, or less repeat work.",
    "Cada proyecto apunta a respuestas más rápidas, mejor seguimiento o menos trabajo repetido."
  ],
  [
    "Improves after launch",
    "Mejora después del lanzamiento"
  ],
  [
    "We review real conversations and adjust answers and routes over time.",
    "Revisamos conversas reales y ajustamos respuestas y rutas con el tiempo."
  ],
  [
    "Clear capture upfront",
    "Captura clara desde el inicio"
  ],
  [
    "DBX helps growing businesses reply faster on WhatsApp, qualify leads, reduce repeat questions, and connect conversations to the tools your team already uses.",
    "DBX ayuda a negocios en crecimiento a responder más rápido en WhatsApp, calificar prospectos, reducir preguntas repetidas y conectar conversaciones con las herramientas que tu equipo ya usa."
  ],
  [
    "Replies are built from approved business information, clear rules, escalation paths, and ongoing review of real chats.",
    "Las respuestas se basan en información aprobada, reglas claras, rutas de escalamiento y revisión continua de chats reales."
  ],
  [
    "DBX can connect conversations with CRMs, calendars, support tools, forms, and team alerts.",
    "DBX puede conectar conversaciones con CRM, calendarios, herramientas de soporte, formularios y alertas al equipo."
  ],
  [
    "DBX replies on WhatsApp, captures lead details, updates your CRM or team, and brings people in when judgment matters—not a FAQ-only chatbot.",
    "DBX responde en WhatsApp, captura datos del prospecto, actualiza tu CRM o equipo y trae a las personas cuando importa el criterio—no es un chatbot de solo preguntas frecuentes."
  ],
  [
    "Book a consultation. We will review your channels, identify the first improvement to make, and outline three practical next steps for your business.",
    "Agenda una consulta. Revisaremos tus canales, identificaremos la primera mejora y propondremos tres pasos prácticos para tu negocio."
  ],
  [
    "Practical help for WhatsApp replies, lead qualification, repeat questions, and connected follow-up for growing businesses.",
    "Ayuda práctica para respuestas en WhatsApp, calificación de prospectos, preguntas repetidas y seguimiento conectado."
  ],
  [
    "Practical help for WhatsApp, lead capture, and follow-up",
    "Ayuda práctica para WhatsApp, captación y seguimiento"
  ],
  [
    "DBX helps growing businesses turn WhatsApp and other channels into faster replies, clearer lead capture, and next steps your team can act on—without hiring more staff.",
    "DBX ayuda a negocios en crecimiento a lograr respuestas más rápidas, captación más clara y pasos que tu equipo puede ejecutar—sin contratar más personal."
  ],
  [
    "Not sure what to fix first on WhatsApp?",
    "¿No sabes qué arreglar primero en WhatsApp?"
  ],
  [
    "Start with one channel, one repeated question, and one follow-up gap.",
    "Empieza con un canal, una pregunta repetida y una brecha de seguimiento."
  ],
  [
    "Services that help businesses improve WhatsApp, customer conversations, and day-to-day follow-up—with ongoing support after launch.",
    "Servicios para mejorar WhatsApp, conversaciones con clientes y seguimiento diario—con apoyo continuo después del lanzamiento."
  ],
  [
    "From WhatsApp and chat replies to CRM sync and ongoing support after launch—DBX implements around how your team already works.",
    "Desde respuestas en WhatsApp y chat hasta sincronización con CRM y apoyo continuo—DBX implementa según cómo ya trabaja tu equipo."
  ],
  [
    "Want a clear starting point?",
    "¿Quieres un punto de partida claro?"
  ],
  [
    "Book a consultation and we will map the first conversation or follow-up to improve on your channels.",
    "Agenda una consulta y mapearemos la primera conversación o seguimiento a mejorar en tus canales."
  ],
  [
    "Most teams start with one channel, not a big project.",
    "La mayoría empieza con un canal, no con un proyecto grande."
  ],
  [
    "Regulated sectors",
    "Sectores regulados"
  ],
  [
    "For healthcare, financial services, legal, insurance, and other regulated industries, AI should support communication efficiency—not replace professional advice, compliance review, clinical judgment, legal judgment, or required human oversight. Read our Responsible AI Policy for more detail.",
    "En salud, finanzas, legal, seguros y otros sectores regulados, la IA debe apoyar la comunicación—no reemplazar asesoría profesional, cumplimiento, criterio clínico o legal, ni la supervisión humana requerida. Lee nuestra Política de IA Responsable."
  ],
  [
    "See how WhatsApp follow-up could work in your sector",
    "Mira cómo el seguimiento en WhatsApp podría funcionar en tu sector"
  ],
  [
    "Bring your channels, common questions, and follow-up challenges. We will help map practical next steps.",
    "Trae tus canales, preguntas frecuentes y retos de seguimiento. Te ayudamos a mapear pasos prácticos."
  ],
  [
    "Designed around your business, not a generic template.",
    "Diseñado para tu negocio, no una plantilla genérica."
  ],
  [
    "We make practical customer communication help accessible for growing businesses. We find where faster replies and cleaner follow-up would help most, then design and implement around your tools and team capacity.",
    "Hacemos accesible la ayuda práctica en comunicación con clientes. Identificamos dónde más ayudan respuestas rápidas y mejor seguimiento, y diseñamos según tus herramientas y capacidad del equipo."
  ],
  [
    "We start with the business problem before choosing technology. That means understanding how customers reach you, what your team repeats daily, and the outcomes that matter—then building something clear that improves over time.",
    "Empezamos por el problema del negocio antes de elegir tecnología: cómo te contactan, qué repite tu equipo y qué resultados importan—luego construimos algo claro que mejora con el tiempo."
  ],
  [
    "We keep it practical",
    "Lo mantenemos práctico"
  ],
  [
    "People stay in the loop",
    "Las personas siguen en control"
  ],
  [
    "Built around how you work",
    "Hecho según cómo trabajas"
  ],
  [
    "Tied to a real goal",
    "Vinculado a un objetivo real"
  ],
  [
    "We review real chats and adjust answers and routes over time.",
    "Revisamos chats reales y ajustamos respuestas y rutas con el tiempo."
  ],
  [
    "Book a consultation to review your channels and the first practical improvement to make.",
    "Agenda una consulta para revisar tus canales y la primera mejora práctica."
  ],
  [
    "Schedule a diagnostic to review your channels and identify the first practical improvement to make.",
    "Agenda un diagnóstico para revisar tus canales e identificar la primera mejora práctica."
  ],
  [
    "Schedule a diagnostic with DBX Solutions to review one repeatable workflow, integration, or practical AI opportunity.",
    "Agenda un diagnóstico con DBX Solutions para revisar un flujo repetitivo, una integración o una oportunidad práctica de IA."
  ],
  [
    "DBX designs customer flows around approved business information, controlled access, and clear limits on what systems process and store. For website visitor data, see our Privacy Policy.",
    "DBX diseña flujos con información aprobada, acceso controlado y límites claros. Para datos del sitio web, consulta nuestra Política de Privacidad."
  ],
  [
    "DBX Solutions builds data handling practices for client implementations—approved content sources, controlled access, and secure integration planning. This notice covers project work, not website privacy (see Privacy Policy).",
    "DBX define prácticas de manejo de datos en implementaciones para clientes—fuentes aprobadas, acceso controlado e integración segura. Este aviso cubre proyectos, no la privacidad del sitio (ver Política de Privacidad)."
  ],
  [
    "Limiting access to systems and data required for each customer flow",
    "Limitar el acceso a sistemas y datos necesarios para cada flujo con el cliente"
  ],
  [
    "DBX implements customer-facing AI with clear escalation paths, approved business information, and human review—not unconstrained automation.",
    "DBX implementa IA orientada al cliente con rutas de escalamiento, información aprobada y revisión humana—no automatización sin límites."
  ],
  [
    "DBX aligns operations with recognized security practices. Items below are roadmap or readiness work unless explicitly marked complete. We document planned vs. completed work so you know what is in progress.",
    "DBX alinea operaciones con prácticas de seguridad reconocidas. Los ítems son trabajo planificado o en curso salvo que se indique lo contrario."
  ],
  [
    "What we help with",
    "En qué ayudamos"
  ],
  [
    "Five practical ways to improve WhatsApp and follow-up",
    "Cinco formas prácticas de mejorar WhatsApp y el seguimiento"
  ],
  [
    "Each starts with a real customer moment—not a technology catalog.",
    "Cada una empieza con un momento real del cliente—no un catálogo tecnológico."
  ],
  [
    "By submitting this form, you agree that DBX Solutions LLC may process your information to respond to your request, as described in our Privacy Policy. SMS consent applies only if you provide a phone number and opt in.",
    "Al enviar este formulario, autorizas a DBX Solutions LLC a tratar tu información para responder tu solicitud, según nuestra Política de Privacidad. El consentimiento SMS aplica solo si indicas teléfono y marcas la casilla."
  ],
  [
    "Slow replies on WhatsApp",
    "Respuestas lentas en WhatsApp"
  ],
  [
    "Leads not followed up",
    "Prospectos sin seguimiento"
  ],
  [
    "Same questions all day",
    "Las mismas preguntas todo el día"
  ],
  [
    "Info stuck in chats",
    "Información atrapada en chats"
  ],
  [
    "Not sure where to start",
    "No sé por dónde empezar"
  ],
  [
    "Thank you. We received your request and will follow up soon.",
    "Gracias. Recibimos tu solicitud y te contactaremos pronto."
  ],
  [
    "DBX Solutions helps growing businesses reply faster on WhatsApp, qualify leads, and keep follow-up connected to the tools teams already use.",
    "DBX ayuda a negocios en crecimiento a responder más rápido en WhatsApp, calificar prospectos y mantener el seguimiento conectado a las herramientas del equipo."
  ],
  [
    "Practical help for customer conversations and operations.",
    "Ayuda práctica para conversaciones con clientes y operaciones."
  ],
  [
    "We use cookies and chat tools to improve your experience. See our",
    "Usamos cookies y herramientas de chat para mejorar tu experiencia. Consulta nuestra"
  ],
  [
    "DBX captures what they need",
    "DBX captura lo que necesitan"
  ],
  [
    "We stay with you after launch—reviewing chats, adjusting answers, and improving follow-up around how your business actually runs.",
    "Nos quedamos contigo después del lanzamiento—revisando chats, ajustando respuestas y mejorando el seguimiento según cómo opera tu negocio."
  ],
  [
    "A practical partner for growing businesses—not a one-time setup shop.",
    "Un socio práctico para negocios en crecimiento—no una configuración de una sola vez."
  ],
  [
    "DBX focuses on measurable outcomes—response speed, clearer capture, and follow-up your team can use.",
    "DBX se enfoca en resultados medibles—velocidad de respuesta, captura más clara y seguimiento que tu equipo puede usar."
  ],
  [
    "DBX guides each project through a clear, low-risk path—from how customers reach you to ongoing improvement after launch.",
    "DBX guía cada proyecto por un camino claro y de bajo riesgo—desde cómo te contactan hasta la mejora continua después del lanzamiento."
  ],
  [
    "DBX is especially useful for businesses that depend on fast replies, clear capture, reliable follow-up, and consistent answers.",
    "DBX es especialmente útil para negocios que dependen de respuestas rápidas, captura clara, seguimiento confiable y respuestas consistentes."
  ],
  [
    "WhatsApp replies, lead capture, and follow-up.",
    "Respuestas en WhatsApp, captación y seguimiento."
  ],
  [
    "Sector examples—not one-size-fits-all templates.",
    "Ejemplos por sector—no plantillas genéricas."
  ],
  [
    "Practical help with people in the loop.",
    "Ayuda práctica con personas en control."
  ],
  [
    "How we handle data in client projects.",
    "Cómo manejamos datos en proyectos con clientes."
  ],
  [
    "Planned work—not claimed certifications.",
    "Trabajo planificado—no certificaciones declaradas."
  ],
  [
    "Practical help mapped to how customers reach you.",
    "Ayuda práctica según cómo te contactan tus clientes."
  ],
  [
    "Home",
    "Inicio"
  ],
  [
    "Solutions",
    "Soluciones"
  ],
  [
    "Services",
    "Servicios"
  ],
  [
    "Industries",
    "Industrias"
  ],
  [
    "About",
    "Acerca de"
  ],
  [
    "Contact",
    "Contacto"
  ],
  [
    "Book a Consultation",
    "Agendar consulta"
  ],
  [
    "Book a Free Consultation",
    "Agenda una consulta gratuita"
  ],
  [
    "Explore Solutions",
    "Explorar Soluciones"
  ],
  [
    "Explore service",
    "Explorar servicio"
  ],
  [
    "View all services",
    "Ver todos los servicios"
  ],
  [
    "View all industries",
    "Ver todas las industrias"
  ],
  [
    "View Services",
    "Ver Servicios"
  ],
  [
    "View All Services",
    "Ver Todos los Servicios"
  ],
  [
    "Explore Industries",
    "Explorar Industrias"
  ],
  [
    "Contact Us",
    "Contáctanos"
  ],
  [
    "Email Us",
    "Escríbenos"
  ],
  [
    "Next Step",
    "Siguiente Paso"
  ],
  [
    "Start Practical",
    "Empieza de forma práctica"
  ],
  [
    "DBX Solutions | WhatsApp & AI Customer Experience for SMBs",
    "DBX Solutions | WhatsApp y experiencia del cliente con IA para PyMes"
  ],
  [
    "DBX Solutions | AI-Powered Customer Experience for SMBs",
    "DBX Solutions | WhatsApp y experiencia del cliente con IA para PyMes"
  ],
  [
    "AI-Powered Customer Experience",
    "Experiencia del Cliente con IA"
  ],
  [
    "AI-Powered Customer Experience for Growing SMBs",
    "Experiencia del Cliente con IA para PyMes en crecimiento"
  ],
  [
    "DBX Solutions helps small and mid-sized businesses automate customer conversations, improve response times, and create smarter customer journeys without adding operational complexity.",
    "DBX Solutions ayuda a pequeñas y medianas empresas a automatizar conversaciones con clientes, mejorar tiempos de respuesta y crear recorridos más inteligentes sin agregar complejidad operativa."
  ],
  [
    "Practical AI solutions designed for real business operations, not generic automation.",
    "Soluciones prácticas de IA diseñadas para operaciones reales, no automatización genérica."
  ],
  [
    "Respond faster to customers",
    "Responder más rápido a los clientes"
  ],
  [
    "Reduce repetitive manual work",
    "Reducir trabajo manual repetitivo"
  ],
  [
    "Capture and qualify more leads",
    "Capturar y calificar más prospectos"
  ],
  [
    "Connect conversations with business tools",
    "Conectar conversaciones con herramientas del negocio"
  ],
  [
    "The Challenge",
    "El Reto"
  ],
  [
    "Customer expectations are rising. Manual processes are slowing businesses down.",
    "Las expectativas de los clientes están subiendo. Los procesos manuales están frenando a las empresas."
  ],
  [
    "Many growing businesses rely on small teams, disconnected tools, and manual follow-ups to manage customer conversations. As demand increases, response times slow down, leads get missed, and teams spend too much time on repetitive tasks.",
    "Muchas empresas en crecimiento dependen de equipos pequeños, herramientas desconectadas y seguimientos manuales para gestionar conversaciones. A medida que aumenta la demanda, las respuestas se retrasan, se pierden prospectos y el equipo dedica demasiado tiempo a tareas repetitivas."
  ],
  [
    "Slow Response Times",
    "Tiempos de respuesta lentos"
  ],
  [
    "Customers expect quick answers. When teams are busy, delayed responses can lead to missed opportunities and lower satisfaction.",
    "Los clientes esperan respuestas rápidas. Cuando el equipo está ocupado, las demoras pueden generar oportunidades perdidas y menor satisfacción."
  ],
  [
    "Repetitive Customer Questions",
    "Preguntas repetitivas de clientes"
  ],
  [
    "Teams spend valuable time answering the same questions across email, chat, forms, and other customer communication channels.",
    "Los equipos invierten tiempo valioso respondiendo las mismas preguntas por email, chat, formularios y otros canales."
  ],
  [
    "Missed Leads and Follow-Ups",
    "Prospectos y seguimientos perdidos"
  ],
  [
    "Without automated qualification and routing, interested prospects can fall through the cracks before the team responds.",
    "Sin calificación y enrutamiento automatizados, los prospectos interesados pueden perderse antes de que el equipo responda."
  ],
  [
    "Disconnected Tools",
    "Herramientas desconectadas"
  ],
  [
    "Customer conversations, CRM data, support requests, and internal workflows are often spread across systems that do not work smoothly together.",
    "Las conversaciones, los datos del CRM, las solicitudes de soporte y los flujos internos suelen estar repartidos en sistemas que no trabajan bien juntos."
  ],
  [
    "Limited Team Capacity",
    "Capacidad limitada del equipo"
  ],
  [
    "Growing businesses need better customer experience, but hiring more people is not always the fastest or most efficient solution.",
    "Las empresas en crecimiento necesitan una mejor experiencia de cliente, pero contratar más personas no siempre es la solución más rápida o eficiente."
  ],
  [
    "The Solution",
    "La Solución"
  ],
  [
    "Smarter customer conversations. Simpler business operations.",
    "Conversaciones más inteligentes. Operaciones más simples."
  ],
  [
    "DBX Solutions designs and implements AI-powered customer experience systems that help businesses respond faster, support customers more consistently, and streamline the way work moves across teams and tools.",
    "DBX Solutions diseña e implementa sistemas de experiencia del cliente con IA que ayudan a responder más rápido, dar soporte más consistente y mejorar cómo el trabajo se mueve entre equipos y herramientas."
  ],
  [
    "Instead of adding more complexity, we help your business use AI where it creates real operational value: customer communication, lead qualification, support automation, workflow integration, and process improvement.",
    "En vez de agregar complejidad, ayudamos a usar IA donde crea valor operativo real: comunicación con clientes, calificación de prospectos, automatización de soporte, integración de workflows y mejora de procesos."
  ],
  [
    "Conversational AI",
    "IA conversacional"
  ],
  [
    "Agentic AI that answers questions, takes action, collects information, and supports conversations across digital channels.",
    "IA agéntica que responde preguntas, actúa, recopila información y apoya conversaciones en canales digitales."
  ],
  [
    "Customer Experience Automation",
    "Automatización de experiencia del cliente"
  ],
  [
    "Automated flows that improve speed, consistency, and service quality across common customer interactions.",
    "Flujos automatizados que mejoran velocidad, consistencia y calidad de servicio en interacciones comunes."
  ],
  [
    "Workflow Integration",
    "Integración de flujos de trabajo"
  ],
  [
    "Connected systems that move customer information between tools, teams, and processes more efficiently.",
    "Sistemas conectados que mueven información de clientes entre herramientas, equipos y procesos con mayor eficiencia."
  ],
  [
    "AI Strategy and Implementation",
    "Estrategia e implementación de IA"
  ],
  [
    "Practical guidance and implementation support to help your business adopt AI with clarity, control, and measurable purpose.",
    "Guía práctica y soporte de implementación para adoptar IA con claridad, control y propósito medible."
  ],
  [
    "AI solutions designed around your customer journey",
    "Soluciones de IA diseñadas alrededor del recorrido del cliente"
  ],
  [
    "Every business has different customer touchpoints, tools, and operational challenges. DBX Solutions helps identify where AI can make the greatest impact, then designs solutions that fit your workflows, team capacity, and business goals.",
    "Cada empresa tiene puntos de contacto, herramientas y retos operativos diferentes. DBX Solutions ayuda a identificar dónde la IA puede generar mayor impacto y diseña soluciones que encajan con tus flujos, capacidad del equipo y metas."
  ],
  [
    "Agentic AI for Customers",
    "IA agéntica para clientes"
  ],
  [
    "AI Customer Assistants",
    "Asistentes de IA para clientes"
  ],
  [
    "Agentic AI for WhatsApp, web chat, SMS, forms, and email that takes action—answers, qualifies, collects data, and routes follow-up. Not a scripted FAQ chatbot.",
    "IA agéntica para WhatsApp, chat web, SMS, formularios y email que actúa: responde, califica, recopila datos y enruta el seguimiento. No es un chatbot de preguntas frecuentes."
  ],
  [
    "Create intelligent assistants that answer common questions, guide customers, collect information, and support your team across digital channels.",
    "Asistentes que responden preguntas comunes, guían clientes, recopilan información y apoyan a tu equipo en canales digitales."
  ],
  [
    "Lead Qualification Automation",
    "Automatización de calificación de prospectos"
  ],
  [
    "Use AI-powered conversation flows to capture prospect details, qualify interest, ask the right questions, and route leads to the right next step.",
    "Usa flujos conversacionales con IA para capturar detalles, calificar interés, hacer las preguntas correctas y dirigir cada prospecto al siguiente paso."
  ],
  [
    "Customer Support Automation",
    "Automatización de soporte al cliente"
  ],
  [
    "Automate common support interactions, frequently asked questions, intake forms, ticket routing, and customer updates.",
    "Automatiza interacciones comunes de soporte, preguntas frecuentes, formularios de intake, enrutamiento de tickets y actualizaciones al cliente."
  ],
  [
    "CRM and Workflow Integration",
    "Integración de CRM y flujos de trabajo"
  ],
  [
    "AI Strategy and Roadmapping",
    "Estrategia y plan de implementación de IA"
  ],
  [
    "Optimization and Continuous Improvement",
    "Optimización y mejora continua"
  ],
  [
    "Best for",
    "Ideal para"
  ],
  [
    "Business outcome",
    "Resultado de negocio"
  ],
  [
    "Business Impact",
    "Impacto de Negocio"
  ],
  [
    "Built to improve customer experience without overwhelming your team",
    "Diseñado para mejorar la experiencia sin abrumar al equipo"
  ],
  [
    "Faster Response Times",
    "Respuestas más rápidas"
  ],
  [
    "Fewer Missed Opportunities",
    "Menos oportunidades perdidas"
  ],
  [
    "Reduced Manual Workload",
    "Menor carga manual"
  ],
  [
    "Better Customer Satisfaction",
    "Mayor satisfacción del cliente"
  ],
  [
    "More Consistent Communication",
    "Comunicación más consistente"
  ],
  [
    "Scalable Support",
    "Soporte escalable"
  ],
  [
    "Improved Operational Visibility",
    "Mejor visibilidad operativa"
  ],
  [
    "Practical AI Adoption",
    "Adopción práctica de IA"
  ],
  [
    "Our Process",
    "Nuestro Proceso"
  ],
  [
    "A simple path from AI idea to business impact",
    "Un camino simple desde la idea de IA hasta impacto de negocio"
  ],
  [
    "Discover",
    "Descubrir"
  ],
  [
    "Design",
    "Diseñar"
  ],
  [
    "Implement",
    "Implementar"
  ],
  [
    "Optimize",
    "Optimizar"
  ],
  [
    "Use Cases",
    "Casos de Uso"
  ],
  [
    "AI customer experience solutions for service-driven businesses",
    "Soluciones de experiencia del cliente con IA para negocios de servicios"
  ],
  [
    "Professional Services",
    "Servicios profesionales"
  ],
  [
    "Healthcare and Wellness Clinics",
    "Clínicas de salud y bienestar"
  ],
  [
    "Real Estate Teams",
    "Equipos inmobiliarios"
  ],
  [
    "Local Service Businesses",
    "Negocios locales de servicios"
  ],
  [
    "E-Commerce Businesses",
    "Negocios de comercio electrónico"
  ],
  [
    "Education and Training Providers",
    "Educación y capacitación"
  ],
  [
    "Financial and Advisory Services",
    "Servicios financieros y de asesoría"
  ],
  [
    "Why DBX Solutions",
    "Por qué DBX Solutions"
  ],
  [
    "Practical AI implementation with a human-centered approach",
    "Implementación práctica de IA con un enfoque humano"
  ],
  [
    "SMB-Focused",
    "Enfocado en PyMes"
  ],
  [
    "Business-First Approach",
    "Enfoque primero en el negocio"
  ],
  [
    "Human Oversight",
    "Supervisión humana"
  ],
  [
    "Integration-Aware",
    "Consciente de integraciones"
  ],
  [
    "Outcome-Oriented",
    "Orientado a resultados"
  ],
  [
    "Built to Improve",
    "Diseñado para mejorar"
  ],
  [
    "Questions businesses ask before adopting AI",
    "Preguntas que hacen las empresas antes de adoptar IA"
  ],
  [
    "Ready to improve your customer experience with practical AI?",
    "¿Listo para mejorar la experiencia del cliente con IA práctica?"
  ],
  [
    "Let’s identify where automation can help your business respond faster, serve customers better, and operate more efficiently.",
    "Identifiquemos dónde la automatización puede ayudar a tu negocio a responder más rápido, servir mejor a los clientes y operar con más eficiencia."
  ],
  [
    "No generic AI pitch. Just a focused conversation about your business, your customer journey, and where AI can create real value.",
    "Sin discurso genérico de IA. Solo una conversación enfocada sobre tu negocio, el recorrido del cliente y dónde la IA puede crear valor real."
  ],
  [
    "Build a smarter customer experience without overwhelming your team.",
    "Construye una experiencia de cliente más inteligente sin abrumar a tu equipo."
  ],
  [
    "Solutions that make AI practical for your business",
    "Soluciones que hacen la IA práctica para tu negocio"
  ],
  [
    "Helping SMBs turn AI into better customer experiences",
    "Ayudamos a PyMes a convertir IA en mejores experiencias de cliente"
  ],
  [
    "Let’s explore how AI can improve your customer experience",
    "Exploremos cómo la IA puede mejorar tu experiencia del cliente"
  ],
  [
    "Request Consultation",
    "Solicitar Consulta"
  ],
  [
    "First name",
    "Nombre"
  ],
  [
    "Last name",
    "Apellido"
  ],
  [
    "Business email",
    "Correo empresarial"
  ],
  [
    "Company name",
    "Empresa"
  ],
  [
    "Phone number",
    "Teléfono"
  ],
  [
    "Website",
    "Sitio web"
  ],
  [
    "What are you looking to improve?",
    "¿Qué quieres mejorar?"
  ],
  [
    "Select one",
    "Selecciona una"
  ],
  [
    "Customer response times",
    "Tiempos de respuesta al cliente"
  ],
  [
    "Workflow integration",
    "Integración de workflows"
  ],
  [
    "AI strategy",
    "Estrategia de IA"
  ],
  [
    "Not sure yet",
    "Aún no estoy seguro"
  ],
  [
    "Message",
    "Mensaje"
  ],
  [
    "Book directly on the calendar",
    "Agenda directamente en el calendario"
  ],
  [
    "Thank you. Your request has been captured for follow-up.",
    "Gracias. Tu solicitud fue registrada para seguimiento."
  ],
  [
    "Privacy Policy",
    "Política de Privacidad"
  ],
  [
    "Terms of Service",
    "Términos de Servicio"
  ],
  [
    "Customer message",
    "Mensaje del cliente"
  ],
  [
    "DBX AI Agent",
    "Agente IA de DBX"
  ],
  [
    "DBX Agent",
    "Agente DBX"
  ],
  [
    "AI assistant",
    "Agente de IA"
  ],
  [
    "DBX AI Assistant",
    "Agente IA de DBX"
  ],
  [
    "DBX Assistant",
    "Agente DBX"
  ],
  [
    "Workflow automation",
    "Automatización de workflow"
  ],
  [
    "CRM / team follow-up",
    "CRM / seguimiento del equipo"
  ],
  [
    "Incoming",
    "Entrada"
  ],
  [
    "Team handoff",
    "Traspaso al equipo"
  ],
  [
    "Qualify, answer, route",
    "Califica, responde, enruta"
  ],
  [
    "Lead summary sent with next step",
    "Resumen del prospecto enviado con siguiente paso"
  ],
  [
    "WhatsApp & Customer Channels",
    "WhatsApp y canales del cliente"
  ],
  [
    "Respond faster on WhatsApp and connect every conversation to your team—without hiring more staff.",
    "Responde más rápido en WhatsApp y conecta cada conversación con tu equipo, sin contratar más personal."
  ],
  [
    "DBX implements and manages agentic AI for growing businesses—systems that respond, capture lead details, trigger follow-up in your CRM or team, and escalate when judgment matters. Not a traditional chatbot that only answers FAQs.",
    "DBX implementa y opera IA agéntica para negocios en crecimiento: sistemas que responden, capturan datos del prospecto, activan seguimiento en tu CRM o equipo y escalan cuando hace falta criterio humano. No es un chatbot tradicional que solo responde preguntas frecuentes."
  ],
  [
    "WhatsApp, SMS, web chat, and email",
    "WhatsApp, SMS, chat web y email"
  ],
  [
    "Faster first response, including after hours",
    "Primera respuesta más rápida, también fuera de horario"
  ],
  [
    "Your team steps in when judgment matters",
    "Tu equipo interviene cuando importa el criterio humano"
  ],
  [
    "Results",
    "Resultados"
  ],
  [
    "Practical improvements businesses can measure",
    "Mejoras prácticas que los negocios pueden medir"
  ],
  [
    "DBX focuses on agentic AI that takes action—response speed, cleaner intake, and follow-up your team can use. Not traditional chatbot demos.",
    "DBX se enfoca en IA agéntica que actúa: velocidad de respuesta, intake más claro y seguimiento que tu equipo puede usar. No son demos de chatbot tradicional."
  ],
  [
    "Free consultations include a channel review and three practical agentic AI opportunities.",
    "Las consultas gratuitas incluyen revisión de canales y tres oportunidades prácticas de IA agéntica."
  ],
  [
    "Under 15 minutes",
    "Menos de 15 minutos"
  ],
  [
    "Typical first-response improvement on WhatsApp and chat after launch.",
    "Mejora típica en la primera respuesta por WhatsApp y chat después del lanzamiento."
  ],
  [
    "Structured intake",
    "Intake estructurado"
  ],
  [
    "Lead details captured before your team picks up the conversation.",
    "Datos del prospecto capturados antes de que tu equipo retome la conversación."
  ],
  [
    "Human oversight",
    "Supervisión humana"
  ],
  [
    "Escalation paths keep your team in control of important decisions.",
    "Rutas de escalamiento mantienen a tu equipo al control de decisiones importantes."
  ],
  [
    "DBX helped us organize WhatsApp inquiries and give the team useful context before follow-up. Responses got faster without adding headcount.",
    "DBX nos ayudó a organizar consultas de WhatsApp y dar contexto útil al equipo antes del seguimiento. Las respuestas fueron más rápidas sin aumentar personal."
  ],
  [
    "Operations Lead",
    "Líder de operaciones"
  ],
  [
    "U.S. services business",
    "Negocio de servicios en EE. UU."
  ],
  [
    "Free consultation includes a review of your customer channels and three practical automation opportunities.",
    "La consulta gratuita incluye revisión de tus canales de clientes y tres oportunidades prácticas de automatización."
  ],
  [
    "Identify the first WhatsApp workflow worth improving.",
    "Identifica el primer flujo de WhatsApp que vale la pena mejorar."
  ],
  [
    "Bring your current channels, common questions, and follow-up process. We will show you where response, intake, or qualification should become clearer first.",
    "Trae tus canales actuales, preguntas comunes y proceso de seguimiento. Te mostraremos dónde conviene aclarar primero la respuesta, el intake o la calificación."
  ],
  [
    "Every consultation includes three practical automation opportunities for your business.",
    "Cada consulta incluye tres oportunidades prácticas de automatización para tu negocio."
  ],
  [
    "Review My WhatsApp Workflow",
    "Revisar mi flujo de WhatsApp"
  ],
  [
    "A focused 30-minute consultation reviews your customer journey, tools, and the operational gap costing you leads or response time.",
    "Una consulta enfocada de 30 minutos revisa tu recorrido del cliente, herramientas y la brecha operativa que te cuesta prospectos o tiempo de respuesta."
  ],
  [
    "Start with one workflow, then expand based on what works.",
    "Empieza con un flujo y luego expande según lo que funcione."
  ],
  [
    "Book a 30-Minute Consultation",
    "Agenda una consulta de 30 minutos"
  ],
  [
    "Ready to improve WhatsApp response and lead follow-up?",
    "¿Listo para mejorar la respuesta en WhatsApp y el seguimiento de prospectos?"
  ],
  [
    "Book a free consultation. We will review your channels, identify the first workflow to improve, and outline three practical agentic AI opportunities for your business.",
    "Agenda una consulta gratuita. Revisaremos tus canales, identificaremos el primer flujo a mejorar y delinearemos tres oportunidades prácticas de IA agéntica para tu negocio."
  ],
  [
    "DBX Solutions helps growing businesses improve customer conversations on WhatsApp and other channels, qualify leads, reduce repetitive work, and connect AI with real operations.",
    "DBX Solutions ayuda a negocios en crecimiento a mejorar conversaciones en WhatsApp y otros canales, calificar prospectos, reducir trabajo repetitivo y conectar IA con operaciones reales."
  ],
  [
    "DBX Solutions helps growing businesses respond faster on WhatsApp, qualify leads, automate repetitive conversations, and connect customer interactions with the tools their teams already use.",
    "DBX Solutions ayuda a negocios en crecimiento a responder más rápido en WhatsApp, calificar prospectos, automatizar conversaciones repetitivas y conectar interacciones con clientes a las herramientas que su equipo ya usa."
  ],
  [
    "Book a consultation or send a quick request.",
    "Agenda una consulta o envía una solicitud breve."
  ],
  [
    "Prefer the fastest path? Use the calendar. Only need a short note? The form takes under a minute.",
    "¿Prefieres el camino más rápido? Usa el calendario. ¿Solo una nota breve? El formulario toma menos de un minuto."
  ],
  [
    "Name",
    "Nombre"
  ],
  [
    "Your name",
    "Tu nombre"
  ],
  [
    "Phone or WhatsApp",
    "Teléfono o WhatsApp"
  ],
  [
    "(optional)",
    "(opcional)"
  ],
  [
    "Share your main channel, common questions, or follow-up challenge.",
    "Comparte tu canal principal, preguntas comunes o reto de seguimiento."
  ],
  [
    "Let’s review where WhatsApp and customer conversations are costing you time or leads",
    "Revisemos dónde WhatsApp y las conversaciones con clientes te cuestan tiempo o prospectos"
  ],
  [
    "Book on the calendar for the fastest response, or send a short request below. We will help identify the most practical first improvement to make.",
    "Agenda en el calendario para la respuesta más rápida, o envía una solicitud breve abajo. Te ayudaremos a identificar la primera mejora práctica."
  ],
  [
    "DBX Solutions helps growing businesses turn WhatsApp and customer conversations into faster responses, qualified leads, and connected follow-up workflows.",
    "DBX Solutions ayuda a negocios en crecimiento a convertir WhatsApp y conversaciones con clientes en respuestas más rápidas, prospectos calificados y seguimiento conectado."
  ],
  [
    "Practical AI for customer experience and operations.",
    "IA práctica para experiencia del cliente y operaciones."
  ],
  [
    "Book a consultation with DBX Solutions to review WhatsApp, lead capture, support automation, and practical AI opportunities for your business.",
    "Agenda una consulta con DBX Solutions para revisar WhatsApp, captación de prospectos, automatización de soporte y oportunidades prácticas de IA para tu negocio."
  ],
  [
    "Can you check my order status and send the latest delivery update?",
    "¿Puedes revisar el estado de mi pedido y enviarme la actualización de entrega?"
  ],
  [
    "Can you check my order status?",
    "¿Puedes revisar el estado de mi pedido?"
  ],
  [
    "I found your order. It is packed, assigned to delivery, and expected today between 2pm and 4pm.",
    "Encontré tu pedido. Está empacado, asignado para entrega y se espera hoy entre 2 p. m. y 4 p. m."
  ],
  [
    "Your order is packed and expected today between 2pm and 4pm.",
    "Tu pedido está empacado y se espera hoy entre 2 p. m. y 4 p. m."
  ],
  [
    "Can you notify my team too?",
    "¿También puedes avisar a mi equipo?"
  ],
  [
    "Done. I synced the update to your CRM and sent the team alert with the customer note.",
    "Listo. Sincronicé la actualización con tu CRM y envié la alerta al equipo con la nota del cliente."
  ],
  [
    "Done. I synced the update to your CRM and alerted your team.",
    "Listo. Sincronicé la actualización con tu CRM y avisé a tu equipo."
  ],
  [
    "Perfect, thank you.",
    "Perfecto, gracias."
  ],
  [
    "You are welcome. I will watch for delivery changes and update the record if anything shifts.",
    "Con gusto. Vigilaré cambios de entrega y actualizaré el registro si algo cambia."
  ],
  [
    "You are welcome. I will watch for delivery changes.",
    "Con gusto. Vigilaré cambios de entrega."
  ],
  [
    "online now",
    "en línea ahora"
  ],
  [
    "online",
    "en línea"
  ],
  [
    "add",
    "agregar"
  ],
  [
    "Today",
    "Hoy"
  ],
  [
    "End-to-end encrypted",
    "Cifrado de extremo a extremo"
  ],
  [
    "WhatsApp voice call",
    "Llamada de voz de WhatsApp"
  ],
  [
    "Audio",
    "Audio"
  ],
  [
    "Video",
    "Video"
  ],
  [
    "Mute",
    "Silenciar"
  ],
  [
    "End",
    "Finalizar"
  ],
  [
    "mobile 00:51",
    "móvil 00:51"
  ],
  [
    "mute",
    "silenciar"
  ],
  [
    "keypad",
    "teclado"
  ],
  [
    "speaker",
    "altavoz"
  ],
  [
    "add call",
    "agregar llamada"
  ],
  [
    "contacts",
    "contactos"
  ],
  [
    "From answering repetitive questions to chasing down leads, we take the \"busy\" out of business. It’s enterprise-grade automation that actually feels like help.",
    "Desde responder preguntas repetitivas hasta dar seguimiento a prospectos, quitamos lo \"ocupado\" del negocio. Es automatización de nivel empresarial que realmente se siente como ayuda."
  ],
  [
    "See How It Works",
    "Ver cómo funciona"
  ],
  [
    "Customer support automation",
    "Automatización de soporte al cliente"
  ],
  [
    "Lead engagement and qualification",
    "Engagement y calificación de prospectos"
  ],
  [
    "Workflow and CRM integration",
    "Integración de CRM y workflows"
  ],
  [
    "Human-supervised AI operations",
    "Operaciones de IA con supervisión humana"
  ],
  [
    "Slow responses",
    "Respuestas lentas"
  ],
  [
    "Customers move on when questions sit unanswered during busy hours or after closing.",
    "Los clientes avanzan con otra opción cuando sus preguntas quedan sin respuesta en horas ocupadas o fuera de horario."
  ],
  [
    "Repetitive questions",
    "Preguntas repetitivas"
  ],
  [
    "Your team spends time repeating answers that could be handled consistently.",
    "Tu equipo dedica tiempo a repetir respuestas que podrían manejarse de forma consistente."
  ],
  [
    "Missed leads",
    "Prospectos perdidos"
  ],
  [
    "High-intent inquiries lose momentum when follow-up is delayed or incomplete.",
    "Las consultas con alta intención pierden impulso cuando el seguimiento es lento o incompleto."
  ],
  [
    "Disconnected tools",
    "Herramientas desconectadas"
  ],
  [
    "Conversation details often stay separate from the CRM, calendar, support desk, or team workflow.",
    "Los detalles de las conversaciones suelen quedar separados del CRM, calendario, mesa de soporte o workflow del equipo."
  ],
  [
    "Limited team capacity",
    "Capacidad limitada del equipo"
  ],
  [
    "Growing demand creates more customer conversations than a lean team can manage manually.",
    "La demanda creciente genera más conversaciones de las que un equipo pequeño puede manejar manualmente."
  ],
  [
    "Customer experience automation connected to real business operations.",
    "Automatización de experiencia del cliente conectada a operaciones reales."
  ],
  [
    "DBX Solutions is not just another AI chat layer. We design customer conversation systems that collect the right information, trigger the right workflow, and give your team useful context.",
    "DBX Solutions no es solo otra capa de chat con IA. Diseñamos sistemas de conversación que recopilan la información correcta, activan el workflow adecuado y dan contexto útil al equipo."
  ],
  [
    "The result is a practical operations layer for customer support, lead engagement, workflow automation, and smarter follow-up.",
    "El resultado es una capa operativa práctica para soporte, engagement de prospectos, automatización de workflows y seguimiento más inteligente."
  ],
  [
    "Customer Channels",
    "Canales del cliente"
  ],
  [
    "WhatsApp, web chat, SMS, forms, and email.",
    "WhatsApp, chat web, SMS, formularios y email."
  ],
  [
    "WhatsApp",
    "WhatsApp"
  ],
  [
    "Web chat",
    "Chat web"
  ],
  [
    "Forms",
    "Formularios"
  ],
  [
    "Email",
    "Correo"
  ],
  [
    "Answers, qualifies, collects information, and routes each conversation.",
    "Responde, califica, recopila información y enruta cada conversación."
  ],
  [
    "Answer",
    "Responder"
  ],
  [
    "Qualify",
    "Calificar"
  ],
  [
    "Collect",
    "Recopilar"
  ],
  [
    "Route",
    "Enrutar"
  ],
  [
    "Business Systems",
    "Sistemas del negocio"
  ],
  [
    "Connects customer context to your CRM, calendar, support desk, and team notifications.",
    "Conecta el contexto del cliente con CRM, calendario, soporte y notificaciones del equipo."
  ],
  [
    "Calendar",
    "Calendario"
  ],
  [
    "Support desk",
    "Mesa de soporte"
  ],
  [
    "Team notifications",
    "Notificaciones del equipo"
  ],
  [
    "Human Team",
    "Equipo humano"
  ],
  [
    "Your team reviews, follows up, closes opportunities, and supports customers when human judgment matters.",
    "Tu equipo revisa, da seguimiento, cierra oportunidades y atiende clientes cuando se necesita criterio humano."
  ],
  [
    "Review",
    "Revisar"
  ],
  [
    "Follow up",
    "Dar seguimiento"
  ],
  [
    "Close",
    "Cerrar"
  ],
  [
    "Support",
    "Atender"
  ],
  [
    "Managed AI Operations",
    "Operaciones Gestionadas de IA"
  ],
  [
    "Ongoing support",
    "Seguimiento continuo"
  ],
  [
    "AI does not stop working after launch day.",
    "La IA no termina el día del lanzamiento."
  ],
  [
    "After WhatsApp and your flows go live, most SMB owners worry about outdated replies, stuck leads, or losing control. DBX stays with you to review, adjust, and improve—without you watching everything alone.",
    "Después de activar WhatsApp y tus flujos, lo que más preocupa a una PyME es que las respuestas se desactualicen, los leads se traben o el equipo pierda control. DBX se queda contigo para revisar, ajustar y mejorar sin que tengas que vigilarlo todo tú solo."
  ],
  [
    "Launch",
    "Lanzamos"
  ],
  [
    "Review chats",
    "Revisamos chats"
  ],
  [
    "Adjust",
    "Ajustamos"
  ],
  [
    "Improve",
    "Mejoramos"
  ],
  [
    "Review real chats",
    "Revisar chats reales"
  ],
  [
    "Catch confusing replies or bad handoffs before they cost you sales.",
    "Detectamos respuestas confusas o traspasos mal hechos antes de que te cuesten ventas."
  ],
  [
    "See what is working",
    "Vemos qué funciona"
  ],
  [
    "Spot repeat questions and where your team still loses time.",
    "Identificamos preguntas que se repiten y dónde tu equipo sigue perdiendo tiempo."
  ],
  [
    "Update your answers",
    "Actualizamos respuestas"
  ],
  [
    "Refresh prices, hours, services, and tone when your business changes.",
    "Ajustamos precios, horarios, servicios y tono cuando tu negocio cambia."
  ],
  [
    "Improve follow-up",
    "Mejoramos el seguimiento"
  ],
  [
    "Fix routes so no lead sits waiting without a next step.",
    "Corregimos rutas para que ningún lead se quede esperando sin un siguiente paso."
  ],
  [
    "Ongoing support cycle from launch to improvement",
    "Ciclo de seguimiento continuo del lanzamiento a la mejora"
  ],
  [
    "Launch is only the beginning.",
    "El lanzamiento es solo el comienzo."
  ],
  [
    "AI systems need ongoing review, tuning, and improvement. DBX helps keep your agentic AI accurate, useful, and aligned with your business as customer behavior and workflows change.",
    "Los sistemas de IA necesitan revisión, ajuste y mejora continua. DBX ayuda a mantener tu IA agéntica precisa, útil y alineada con el negocio a medida que cambian los clientes y workflows."
  ],
  [
    "Conversation quality review",
    "Revisión de calidad conversacional"
  ],
  [
    "Workflow performance monitoring",
    "Monitoreo de desempeño de workflows"
  ],
  [
    "AI response improvement",
    "Mejora de respuestas de IA"
  ],
  [
    "New automation opportunities",
    "Nuevas oportunidades de automatización"
  ],
  [
    "Operational improvements your team and customers can feel.",
    "Mejoras operativas que tu equipo y tus clientes pueden sentir."
  ],
  [
    "Faster response times",
    "Tiempos de respuesta más rápidos"
  ],
  [
    "Fewer missed opportunities",
    "Menos oportunidades perdidas"
  ],
  [
    "Reduced manual workload",
    "Menor carga manual"
  ],
  [
    "More consistent customer communication",
    "Comunicación con clientes más consistente"
  ],
  [
    "Better operational visibility",
    "Mejor visibilidad operativa"
  ],
  [
    "Scalable support without immediate headcount growth",
    "Soporte escalable sin aumentar personal de inmediato"
  ],
  [
    "High-priority SMB sectors",
    "Sectores PyMes prioritarios"
  ],
  [
    "Additional sectors",
    "Sectores adicionales"
  ],
  [
    "Professional services",
    "Servicios profesionales"
  ],
  [
    "Healthcare and wellness clinics",
    "Clínicas de salud y bienestar"
  ],
  [
    "Real estate teams",
    "Equipos inmobiliarios"
  ],
  [
    "Local service businesses",
    "Negocios locales de servicios"
  ],
  [
    "E-commerce",
    "Comercio electrónico"
  ],
  [
    "Education and training",
    "Educación y capacitación"
  ],
  [
    "Financial and advisory services",
    "Servicios financieros y de asesoría"
  ],
  [
    "A practical partner for customer experience systems.",
    "Un socio práctico para sistemas de experiencia del cliente."
  ],
  [
    "We do not just launch agentic AI. We design, connect, monitor, and improve customer experience systems around your real business operations.",
    "No solo lanzamos asistentes de IA. Diseñamos, conectamos, monitoreamos y mejoramos sistemas de experiencia del cliente alrededor de tus operaciones reales."
  ],
  [
    "We do not just launch AI assistants. We design, connect, monitor, and improve customer experience systems around your real business operations.",
    "No solo lanzamos asistentes de IA. Diseñamos, conectamos, monitoreamos y mejoramos sistemas de experiencia del cliente alrededor de tus operaciones reales."
  ],
  [
    "SMB-focused implementation",
    "Implementación enfocada en PyMes"
  ],
  [
    "Business-first design",
    "Diseño primero en el negocio"
  ],
  [
    "Human-supervised AI",
    "IA supervisada por humanos"
  ],
  [
    "Integration-aware solutions",
    "Soluciones conscientes de integraciones"
  ],
  [
    "Outcome-oriented delivery",
    "Entrega orientada a resultados"
  ],
  [
    "Continuous improvement",
    "Mejora continua"
  ],
  [
    "Can this work with WhatsApp?",
    "¿Puede funcionar con WhatsApp?"
  ],
  [
    "Can humans take over conversations?",
    "¿Los humanos pueden tomar control de conversaciones?"
  ],
  [
    "How are AI responses controlled?",
    "¿Cómo se controlan las respuestas de IA?"
  ],
  [
    "What does DBX Solutions do?",
    "¿Qué hace DBX Solutions?"
  ],
  [
    "How long does implementation take?",
    "¿Cuánto tarda la implementación?"
  ],
  [
    "Will AI replace our customer service team?",
    "¿La IA reemplazará a nuestro equipo de atención al cliente?"
  ],
  [
    "Start With a Practical AI Consultation",
    "Empieza con una consulta práctica de IA"
  ],
  [
    "Start with a practical AI consultation.",
    "Empieza con una consulta práctica de IA."
  ],
  [
    "LinkedIn",
    "LinkedIn"
  ],
  [
    "Serving SMBs remotely across the U.S. and Latin America.",
    "Atendemos PyMes de forma remota en EE. UU. y Latinoamérica."
  ],
  [
    "Serving businesses remotely across the U.S. and Latin America.",
    "Atendemos negocios de forma remota en EE. UU. y Latinoamérica."
  ],
  [
    "Verified Accuracy",
    "Precisión Verificada"
  ],
  [
    "Answers grounded in your specific business data for total precision.",
    "Respuestas basadas en los datos específicos de tu negocio para máxima precisión."
  ],
  [
    "Unified Channels",
    "Canales Unificados"
  ],
  [
    "Connect everywhere: WhatsApp, SMS, Web, and Email in one place.",
    "Conecta en todas partes: WhatsApp, SMS, web y email en un solo lugar."
  ],
  [
    "Integrated Workflows",
    "Workflows Integrados"
  ],
  [
    "Instant sync with your CRM, calendar, and team for zero-lag follow-up.",
    "Sincronización instantánea con tu CRM, calendario y equipo para seguimiento sin demoras."
  ],
  [
    "Smart Escalation",
    "Escalamiento Inteligente"
  ],
  [
    "Seamless handoffs to your team exactly when a human touch is needed.",
    "Traspasos fluidos a tu equipo justo cuando se necesita intervención humana."
  ],
  [
    "SMS Terms",
    "Términos de SMS"
  ],
  [
    "Legal",
    "Jurídico"
  ],
  [
    "Priority focus",
    "Enfoque prioritario"
  ],
  [
    "Managed partner",
    "Socio gestionado"
  ],
  [
    "Support answers with approved context",
    "Respuestas de soporte con contexto aprobado"
  ],
  [
    "Lead intake across WhatsApp, chat, SMS, forms, and email",
    "Intake de prospectos en WhatsApp, chat, SMS, formularios y email"
  ],
  [
    "CRM, calendar, and team follow-up workflows",
    "Workflows de CRM, calendario y seguimiento del equipo"
  ],
  [
    "Human review and escalation when it matters",
    "Revisión humana y escalamiento cuando importa"
  ],
  [
    "Customer conversations connected to business operations",
    "Conversaciones con clientes conectadas a operaciones del negocio"
  ],
  [
    "Customer demand grows faster than manual follow-up can keep up.",
    "La demanda de clientes crece más rápido de lo que el seguimiento manual puede sostener."
  ],
  [
    "For many SMBs, the issue is not effort. It is that conversations, customer details, and next steps are spread across busy people and disconnected tools.",
    "Para muchas PyMes, el problema no es falta de esfuerzo. Es que las conversaciones, datos del cliente y siguientes pasos están repartidos entre personas ocupadas y herramientas desconectadas."
  ],
  [
    "DBX Solutions designs customer conversation systems that collect the right information, trigger the right workflow, and give your team useful context.",
    "DBX Solutions diseña sistemas de conversación con clientes que recopilan la información correcta, activan el workflow adecuado y dan contexto útil al equipo."
  ],
  [
    "The result is a practical bridge between customer communication and the work your team already needs to do.",
    "El resultado es un puente práctico entre la comunicación con clientes y el trabajo que tu equipo ya necesita hacer."
  ],
  [
    "Customers reach out through the channels they already use.",
    "Los clientes escriben por los canales que ya usan."
  ],
  [
    "The agent answers common questions, qualifies intent, collects details, triggers follow-up, and updates your tools when needed.",
    "El agente responde preguntas comunes, califica intención, recopila detalles, activa el seguimiento y actualiza tus herramientas cuando hace falta."
  ],
  [
    "The assistant answers common questions, qualifies intent, collects details, and routes the next step.",
    "El agente responde preguntas comunes, califica intención, recopila detalles y enruta el siguiente paso."
  ],
  [
    "Useful customer context moves into the tools your team uses to manage work.",
    "El contexto útil del cliente se mueve a las herramientas que tu equipo usa para gestionar el trabajo."
  ],
  [
    "People stay in control for follow-up, exceptions, decisions, and customer relationships.",
    "Las personas mantienen el control del seguimiento, excepciones, decisiones y relaciones con clientes."
  ],
  [
    "Each service starts with a clear operational need, then turns it into a customer-facing workflow your team can manage.",
    "Cada servicio empieza con una necesidad operativa clara y la convierte en un workflow de cara al cliente que tu equipo puede gestionar."
  ],
  [
    "Customer-facing assistants for WhatsApp, web chat, SMS, forms, and email that answer common questions and guide people to the right next step.",
    "Asistentes de cara al cliente para WhatsApp, chat web, SMS, formularios y email que responden preguntas comunes y guían a las personas al siguiente paso correcto."
  ],
  [
    "Businesses that need dependable first-response coverage without adding complexity.",
    "Negocios que necesitan cobertura confiable de primera respuesta sin agregar complejidad."
  ],
  [
    "Clearer conversations and faster next steps, with handoff paths when people need to step in.",
    "Conversaciones más claras y siguientes pasos más rápidos, con rutas de traspaso cuando una persona debe intervenir."
  ],
  [
    "Structured intake flows that ask the right questions, capture buyer details, qualify fit, and route sales-ready leads with useful context.",
    "Flujos de captación estructurados que hacen las preguntas correctas, capturan datos del comprador, califican el perfil del prospecto y enrutan oportunidades listas con contexto útil."
  ],
  [
    "Teams receiving inquiries through WhatsApp, chat, forms, email, or booking requests.",
    "Equipos que reciben consultas por WhatsApp, chat, formularios, email o solicitudes de reserva."
  ],
  [
    "More organized follow-up and cleaner information for sales conversations.",
    "Seguimiento más organizado e información más limpia para conversaciones comerciales."
  ],
  [
    "Handle common questions, support intake, ticket routing, status updates, and escalation paths for routine customer needs.",
    "Maneja preguntas comunes, intake de soporte, ruteo de tickets, actualizaciones de estado y escalamiento para necesidades rutinarias."
  ],
  [
    "Support teams spending too much time on repeat requests and intake triage.",
    "Equipos de soporte que dedican demasiado tiempo a solicitudes repetidas y triage de intake."
  ],
  [
    "More consistent support coverage while the team focuses on higher-value issues.",
    "Cobertura de soporte más consistente mientras el equipo se enfoca en temas de mayor valor."
  ],
  [
    "Smoother handoffs, fewer manual updates, and better visibility into customer activity.",
    "Traspasos más fluidos, menos actualizaciones manuales y mejor visibilidad sobre la actividad del cliente."
  ],
  [
    "Connect customer conversations with CRM records, calendars, support desks, internal notifications, and operational workflows.",
    "Conecta conversaciones con clientes con registros de CRM, calendarios, mesas de soporte, notificaciones internas y workflows operativos."
  ],
  [
    "Businesses using multiple tools that do not communicate effectively.",
    "Empresas que usan varias herramientas que no se comunican de forma efectiva."
  ],
  [
    "Review your customer journey, tools, team capacity, and operational goals to identify the best practical AI starting points.",
    "Revisa tu recorrido del cliente, herramientas, capacidad del equipo y metas operativas para identificar los mejores puntos de partida prácticos para IA."
  ],
  [
    "Businesses that want AI clarity before investing in implementation.",
    "Empresas que quieren claridad sobre IA antes de invertir en implementación."
  ],
  [
    "A focused roadmap tied to customer experience and operational value.",
    "Un roadmap enfocado ligado a experiencia del cliente y valor operativo."
  ],
  [
    "Review real conversations, improve responses, tune workflows, and expand useful improvements as your business changes.",
    "Revisa conversaciones reales, mejora respuestas, ajusta workflows y expande mejoras útiles a medida que cambia tu negocio."
  ],
  [
    "Review real customer interactions to spot unclear answers, missed intent, and handoff improvements.",
    "Revisa interacciones reales con clientes para detectar respuestas poco claras, intención perdida y mejoras de traspaso."
  ],
  [
    "Tune approved responses so agentic AI stays accurate, useful, and aligned with your business.",
    "Ajusta respuestas aprobadas para que la IA agéntica se mantenga precisa, útil y alineada con tu negocio."
  ],
  [
    "Workflow monitoring",
    "Monitoreo de workflows"
  ],
  [
    "Track where workflows help, stall, or need adjustment as volume and customer behavior change.",
    "Monitorea dónde los workflows ayudan, se traban o necesitan ajustes cuando cambian el volumen y el comportamiento del cliente."
  ],
  [
    "Automation optimization",
    "Optimización de automatización"
  ],
  [
    "Refine intake steps, routing rules, and follow-up triggers based on what customers actually do.",
    "Refina pasos de intake, reglas de ruteo y activadores de seguimiento según lo que los clientes realmente hacen."
  ],
  [
    "Keep AI useful as your business changes.",
    "Mantén la IA útil a medida que cambia tu negocio."
  ],
  [
    "AI systems require ongoing review, tuning, monitoring, and refinement. DBX helps keep agentic AI accurate, useful, and aligned with evolving workflows and customer needs.",
    "Los sistemas de IA requieren revisión, ajuste, monitoreo y refinamiento continuo. DBX ayuda a mantener los asistentes precisos, útiles y alineados con flujos de trabajo y necesidades de clientes en evolución."
  ],
  [
    "AI systems require ongoing review, tuning, monitoring, and refinement. DBX helps keep assistants accurate, useful, and aligned with evolving workflows and customer needs.",
    "Los sistemas de IA requieren revisión, ajuste, monitoreo y refinamiento continuo. DBX ayuda a mantener los asistentes precisos, útiles y alineados con flujos de trabajo y necesidades de clientes en evolución."
  ],
  [
    "DBX guides each project through a clear, low-risk process that starts with your customer journey and ends with ongoing operational improvement.",
    "DBX guía cada proyecto con un proceso claro y de bajo riesgo que empieza con tu recorrido del cliente y termina con mejora operativa continua."
  ],
  [
    "A practical consultation keeps the first implementation focused.",
    "Una consulta práctica mantiene enfocada la primera implementación."
  ],
  [
    "Managed AI Operations gives your business ongoing review, tuning, and improvement as conversations and workflows evolve.",
    "Operaciones Gestionadas de IA le da a tu negocio revisión, ajuste y mejora continua a medida que evolucionan las conversaciones y workflows."
  ],
  [
    "Keep your AI assistant useful after launch.",
    "Mantén tus asistentes de IA útiles después del lanzamiento."
  ],
  [
    "Agentic AI stays accurate, useful, and aligned with customer behavior.",
    "La IA agéntica se mantiene precisa, útil y alineada con el comportamiento del cliente."
  ],
  [
    "AI works best when it is monitored, measured, and improved.",
    "La IA funciona mejor cuando se monitorea, se mide y se mejora."
  ],
  [
    "DBX focuses on business outcomes that make customer communication clearer, follow-up easier, and make support more scalable.",
    "DBX se enfoca en resultados de negocio que hacen la comunicación con clientes más clara, el seguimiento más fácil y el soporte más escalable."
  ],
  [
    "Give customers a useful answer or next step while intent is still high.",
    "Da a los clientes una respuesta útil o un siguiente paso mientras la intención sigue alta."
  ],
  [
    "Capture and route inquiries before prospects lose interest or choose another provider.",
    "Captura y enruta consultas antes de que los prospectos pierdan interés o elijan otro proveedor."
  ],
  [
    "Move repetitive questions, intake, and routing out of your team’s daily queue.",
    "Saca preguntas repetitivas, intake y ruteo de la cola diaria de tu equipo."
  ],
  [
    "Keep answers clear, approved, and aligned across channels and team handoffs.",
    "Mantén respuestas claras, aprobadas y alineadas entre canales y traspasos del equipo."
  ],
  [
    "Turn conversations into structured information your team can review and act on.",
    "Convierte conversaciones en información estructurada que tu equipo puede revisar y accionar."
  ],
  [
    "Handle more routine conversations while your team focuses on higher-value work.",
    "Maneja más conversaciones rutinarias mientras tu equipo se enfoca en trabajo de mayor valor."
  ],
  [
    "We review your customer journey, current tools, common customer interactions, team workflows, and business goals.",
    "Revisamos tu recorrido del cliente, herramientas actuales, interacciones comunes, workflows del equipo y metas del negocio."
  ],
  [
    "Identify customer experience gaps",
    "Identificar brechas de experiencia del cliente"
  ],
  [
    "Review repetitive tasks",
    "Revisar tareas repetitivas"
  ],
  [
    "Understand current systems",
    "Entender sistemas actuales"
  ],
  [
    "Define business priorities",
    "Definir prioridades del negocio"
  ],
  [
    "We map the right AI experience, conversation flows, automations, integrations, and success metrics.",
    "Mapeamos la experiencia de IA correcta, flujos conversacionales, automatizaciones, integraciones y métricas de éxito."
  ],
  [
    "Design customer interaction flows",
    "Diseñar flujos de interacción con clientes"
  ],
  [
    "Define automation logic",
    "Definir lógica de automatización"
  ],
  [
    "Plan handoffs to your team",
    "Planificar traspasos a tu equipo"
  ],
  [
    "Align with your brand voice",
    "Alinear con la voz de tu marca"
  ],
  [
    "We build, configure, test, and launch the solution using your existing tools, workflows, and brand guidelines.",
    "Construimos, configuramos, probamos y lanzamos la solución usando tus herramientas, workflows y guías de marca existentes."
  ],
  [
    "Configure agentic AI",
    "Configurar IA agéntica"
  ],
  [
    "Configure AI assistants",
    "Configurar asistentes de IA"
  ],
  [
    "Connect systems where needed",
    "Conectar sistemas donde sea necesario"
  ],
  [
    "Test conversation quality",
    "Probar la calidad conversacional"
  ],
  [
    "Prepare your team for launch",
    "Preparar a tu equipo para el lanzamiento"
  ],
  [
    "We monitor performance, review user behavior, improve flows, and refine the solution as your business evolves.",
    "Monitoreamos el desempeño, revisamos comportamiento de usuarios, mejoramos flujos y refinamos la solución a medida que evoluciona tu negocio."
  ],
  [
    "Review performance data",
    "Revisar datos de desempeño"
  ],
  [
    "Improve responses and flows",
    "Mejorar respuestas y flujos"
  ],
  [
    "Adjust automation rules",
    "Ajustar reglas de automatización"
  ],
  [
    "Identify new opportunities",
    "Identificar nuevas oportunidades"
  ],
  [
    "Map your first AI workflow with DBX.",
    "Mapea tu primer workflow de IA con DBX."
  ],
  [
    "Bring your current customer channels, common questions, and follow-up process. We will help turn them into a practical implementation path.",
    "Trae tus canales actuales, preguntas comunes y proceso de seguimiento. Te ayudaremos a convertirlos en una ruta de implementación práctica."
  ],
  [
    "Guided adoption makes AI feel lower-risk and easier to manage.",
    "La adopción guiada hace que la IA se sienta menos riesgosa y más fácil de gestionar."
  ],
  [
    "Explore the first customer workflow worth improving.",
    "Explora el primer workflow de cliente que vale la pena mejorar."
  ],
  [
    "We can help identify where customer response, intake, qualification, or follow-up should become clearer first.",
    "Podemos ayudar a identificar dónde conviene aclarar primero la respuesta, intake, calificación o seguimiento al cliente."
  ],
  [
    "DBX helps SMBs design, connect, monitor, and improve AI-assisted customer conversation systems around real business workflows.",
    "DBX ayuda a PyMes a diseñar, conectar, monitorear y mejorar sistemas de conversación asistidos por IA alrededor de workflows reales."
  ],
  [
    "DBX Solutions helps SMBs improve customer conversations, qualify leads, automate repetitive work, and connect AI with real business operations.",
    "DBX Solutions ayuda a PyMes a mejorar conversaciones con clientes, calificar prospectos, automatizar trabajo repetitivo y conectar IA con operaciones reales del negocio."
  ],
  [
    "Designed for growing businesses that want clearer customer communication and practical AI implementation.",
    "Diseñado para negocios en crecimiento que quieren comunicación con clientes más clara e implementación práctica de IA."
  ],
  [
    "Focused on SMB sectors where conversations drive revenue and service quality.",
    "Enfocado en sectores PyMes donde las conversaciones impulsan ingresos y calidad de servicio."
  ],
  [
    "DBX is especially useful for businesses that depend on fast inquiry handling, clear intake, reliable follow-up, and repeatable customer support.",
    "DBX es especialmente útil para negocios que dependen de manejo rápido de consultas, intake claro, seguimiento confiable y soporte repetible."
  ],
  [
    "Automate intake, qualify inquiries, route prospects, and improve response times for consulting, legal, financial, and advisory teams.",
    "Automatiza intake, califica consultas, enruta prospectos y mejora tiempos de respuesta para equipos de consultoría, legales, financieros y de asesoría."
  ],
  [
    "Support appointment inquiries, FAQs, intake guidance, service information, and patient communication workflows.",
    "Atiende consultas de citas, FAQs, guía de intake, información de servicios y workflows de comunicación con pacientes."
  ],
  [
    "Qualify buyer and seller inquiries, answer common property questions, route leads, and support faster follow-up.",
    "Califica consultas de compradores y vendedores, responde preguntas comunes sobre propiedades, enruta prospectos y apoya seguimiento más rápido."
  ],
  [
    "Automate quote requests, booking inquiries, service questions, and customer follow-ups for high-message-volume teams.",
    "Automatiza solicitudes de cotización, consultas de reserva, preguntas de servicio y seguimientos para equipos con alto volumen de mensajes."
  ],
  [
    "Support product questions, order-related inquiries, return guidance, and routine customer service requests.",
    "Atiende preguntas de producto, consultas de pedidos, guía de devoluciones y solicitudes rutinarias de servicio al cliente."
  ],
  [
    "Answer program questions, qualify student or client interest, guide enrollment inquiries, and automate follow-up.",
    "Responde preguntas de programas, califica interés de estudiantes o clientes, guía consultas de inscripción y automatiza seguimiento."
  ],
  [
    "Improve inquiry handling, appointment requests, client intake, and customer communication with human oversight.",
    "Mejora el manejo de consultas, solicitudes de citas, intake de clientes y comunicación con supervisión humana."
  ],
  [
    "Solutions are designed for growing businesses that need practical value without enterprise-level complexity.",
    "Las soluciones están diseñadas para negocios en crecimiento que necesitan valor práctico sin complejidad empresarial."
  ],
  [
    "We start with customer journeys, operational challenges, and business goals before recommending technology.",
    "Empezamos con recorridos de cliente, retos operativos y metas del negocio antes de recomendar tecnología."
  ],
  [
    "AI supports your team while escalation, review, and judgment remain available when needed.",
    "La IA apoya a tu equipo mientras el escalamiento, la revisión y el criterio humano siguen disponibles cuando se necesitan."
  ],
  [
    "We consider how AI fits with your existing channels, workflows, CRM, and customer communication tools.",
    "Consideramos cómo la IA encaja con tus canales, workflows, CRM y herramientas de comunicación existentes."
  ],
  [
    "Every solution connects to a business outcome such as better lead handling, support consistency, or reduced manual work.",
    "Cada solución se conecta con un resultado de negocio como mejor manejo de prospectos, consistencia de soporte o menor trabajo manual."
  ],
  [
    "We help refine flows, responses, and automations as your business learns what works best.",
    "Ayudamos a refinar flujos, respuestas y automatizaciones a medida que tu negocio aprende qué funciona mejor."
  ],
  [
    "Agentic AI is built around approved business information, clear rules, escalation paths, and ongoing quality review.",
    "Los asistentes se construyen con información aprobada del negocio, reglas claras, rutas de escalamiento y revisión continua de calidad."
  ],
  [
    "Assistants are built around approved business information, clear rules, escalation paths, and ongoing quality review.",
    "Los asistentes se construyen con información aprobada del negocio, reglas claras, rutas de escalamiento y revisión continua de calidad."
  ],
  [
    "Yes. WhatsApp can be part of the channel mix along with web chat, SMS, forms, and email, depending on your setup.",
    "Sí. WhatsApp puede ser parte de la mezcla de canales junto con chat web, SMS, formularios y email, según tu configuración."
  ],
  [
    "Yes. DBX designs escalation paths so your team can review, respond, or take over when a conversation needs human judgment.",
    "Sí. DBX diseña rutas de escalamiento para que tu equipo pueda revisar, responder o tomar control cuando una conversación requiere criterio humano."
  ],
  [
    "Timing depends on scope, channels, and integrations. Many businesses start with one focused use case, then expand after launch.",
    "El tiempo depende del alcance, canales e integraciones. Muchas empresas empiezan con un caso de uso enfocado y luego expanden después del lanzamiento."
  ],
  [
    "Can DBX connect with our existing tools?",
    "¿DBX puede conectarse con nuestras herramientas actuales?"
  ],
  [
    "In many cases, yes. DBX can connect conversations with CRMs, calendars, support systems, forms, notifications, and workflow tools.",
    "En muchos casos, sí. DBX puede conectar conversaciones con CRMs, calendarios, sistemas de soporte, formularios, notificaciones y herramientas de workflow."
  ],
  [
    "No. The goal is to support your team, reduce repetitive work, and keep people focused on higher-value customer needs.",
    "No. El objetivo es apoyar a tu equipo, reducir trabajo repetitivo y mantener a las personas enfocadas en necesidades de clientes de mayor valor."
  ],
  [
    "DBX Solutions helps small and mid-sized businesses turn customer conversations into clearer support, qualified leads, and connected follow-up workflows.",
    "DBX Solutions ayuda a pequeñas y medianas empresas a convertir conversaciones con clientes en soporte más claro, prospectos calificados y workflows de seguimiento conectados."
  ],
  [
    "Practical solutions for WhatsApp, intake, and connected follow-up",
    "Soluciones prácticas para WhatsApp, intake y seguimiento conectado"
  ],
  [
    "DBX helps growing businesses turn WhatsApp and other customer channels into faster responses, clearer lead intake, and workflows your team can act on—without adding headcount.",
    "DBX ayuda a negocios en crecimiento a convertir WhatsApp y otros canales en respuestas más rápidas, intake de prospectos más claro y workflows accionables—sin contratar más personal."
  ],
  [
    "Services that make WhatsApp and customer AI practical",
    "Servicios que hacen prácticos WhatsApp y la IA para clientes"
  ],
  [
    "From agentic AI on WhatsApp and chat to CRM integration and ongoing optimization—DBX implements services around how your team already works.",
    "Desde IA agéntica en WhatsApp y chat hasta integración con CRM y optimización continua—DBX implementa servicios alrededor de cómo tu equipo ya trabaja."
  ],
  [
    "Where WhatsApp and customer conversations drive revenue",
    "Donde las conversaciones en WhatsApp impulsan ingresos"
  ],
  [
    "DBX helps growing businesses in service-heavy sectors respond faster on WhatsApp, qualify inquiries, and keep follow-up connected to the tools teams already use.",
    "DBX ayuda a negocios en crecimiento en sectores de servicios a responder más rápido en WhatsApp, calificar consultas y mantener el seguimiento conectado a las herramientas del equipo."
  ],
  [
    "Helping growing businesses turn AI into better customer experiences",
    "Ayudar a negocios en crecimiento a convertir la IA en mejores experiencias del cliente"
  ],
  [
    "DBX Solutions was built to help small and mid-sized businesses adopt AI in a practical, human-centered, and business-focused way—with WhatsApp and customer channels at the center.",
    "DBX Solutions nació para ayudar a pequeñas y medianas empresas a adoptar IA de forma práctica, centrada en las personas y en el negocio—con WhatsApp y los canales de clientes en el centro."
  ],
  [
    "Want to see how this applies to your business?",
    "¿Quieres ver cómo aplica a tu negocio?"
  ],
  [
    "Book a free consultation to review your channels, workflows, and the first practical opportunity to improve.",
    "Agenda una consulta gratuita para revisar tus canales, flujos de trabajo y la primera oportunidad práctica de mejora."
  ],
  [
    "No pressure—just a focused conversation about what would help your team most.",
    "Sin presión—solo una conversación enfocada en lo que más ayudaría a tu equipo."
  ],
  [
    "DBX focuses on measurable outcomes—response speed, cleaner intake, and follow-up your team can use.",
    "DBX se enfoca en resultados medibles—velocidad de respuesta, intake más claro y seguimiento que tu equipo puede usar."
  ],
  [
    "Outcomes vary by channel volume, workflow scope, and how systems connect to your team.",
    "Los resultados varían según volumen de canales, alcance del workflow y cómo los sistemas se conectan con tu equipo."
  ],
  [
    "Illustrative scenario",
    "Escenario ilustrativo"
  ],
  [
    "Service business with WhatsApp intake",
    "Negocio de servicios con intake por WhatsApp"
  ],
  [
    "Organizing WhatsApp inquiries gave the team useful context before follow-up. Responses got faster without adding headcount.",
    "Organizar consultas de WhatsApp dio contexto útil al equipo antes del seguimiento. Las respuestas fueron más rápidas sin aumentar personal."
  ],
  [
    "WhatsApp, intake, and follow-up workflows.",
    "WhatsApp, intake y workflows de seguimiento."
  ],
  [
    "Implementation tied to your channels and CRM.",
    "Implementación ligada a tus canales y CRM."
  ],
  [
    "Sector examples—not generic automation.",
    "Ejemplos por sector—no automatización genérica."
  ],
  [
    "Calendar for speed, form for a short note.",
    "Calendario para rapidez, formulario para una nota breve."
  ],
  [
    "Approved data sources and controlled access.",
    "Fuentes de datos aprobadas y acceso controlado."
  ],
  [
    "Escalation paths and clear AI limits.",
    "Rutas de escalamiento y límites claros de IA."
  ],
  [
    "Roadmap items—not claimed certifications.",
    "Ítems de roadmap—no certificaciones declaradas."
  ],
  [
    "Data handling",
    "Manejo de datos"
  ],
  [
    "Data Handling Notice",
    "Aviso de manejo de datos"
  ],
  [
    "DBX designs AI workflows around approved business information, controlled access, and clear limits on what systems process and store.",
    "DBX diseña workflows de IA con información aprobada del negocio, acceso controlado y límites claros sobre qué procesan y almacenan los sistemas."
  ],
  [
    "Responsible AI Policy",
    "Política de IA responsable"
  ],
  [
    "DBX implements agentic AI with clear escalation paths, approved business information, and human review—not unconstrained automation.",
    "DBX implementa IA agéntica con rutas de escalamiento claras, información aprobada del negocio y revisión humana—no automatización sin límites."
  ],
  [
    "Security Roadmap",
    "Hoja de ruta de seguridad"
  ],
  [
    "DBX aligns operations with recognized security and responsible AI practices. Items below are roadmap or readiness work unless explicitly marked complete.",
    "DBX alinea operaciones con prácticas reconocidas de seguridad e IA responsable. Los ítems son trabajo de roadmap o preparación salvo que se indique lo contrario."
  ],
  [
    "Our approach",
    "Nuestro enfoque"
  ],
  [
    "What we prioritize",
    "Qué priorizamos"
  ],
  [
    "Working principles",
    "Principios de trabajo"
  ],
  [
    "Security roadmap",
    "Roadmap de seguridad"
  ],
  [
    "Roadmap / In progress",
    "Plan / En curso"
  ],
  [
    "Security and compliance roadmap",
    "Plan de seguridad y cumplimiento"
  ],
  [
    "By checking this box, you provide express written consent to receive SMS communications from DBX Solutions LLC related to appointments, services, and support. Message frequency varies. Message and data rates may apply. Consent is not a condition of purchase. Reply STOP to opt out and HELP for help. See Privacy Policy and SMS Terms.",
    "Al marcar esta casilla, das consentimiento expreso por escrito para recibir comunicaciones SMS de DBX Solutions LLC relacionadas con citas, servicios y soporte. La frecuencia de mensajes varía. Pueden aplicar tarifas de mensajes y datos. El consentimiento no es condición de compra. Responde STOP para cancelar y HELP para ayuda. Consulta la Política de Privacidad y los Términos SMS."
  ],
  [
    "Example: A firm captures project scope and timeline on WhatsApp, then routes qualified inquiries to the right advisor with full context.",
    "Ejemplo: Una firma captura alcance y plazos del proyecto en WhatsApp, luego enruta consultas calificadas al asesor correcto con contexto completo."
  ],
  [
    "Example: After-hours WhatsApp questions about hours, services, and booking get answered while urgent cases escalate to staff.",
    "Ejemplo: Preguntas por WhatsApp fuera de horario sobre horarios, servicios y reservas se responden mientras casos urgentes escalan al equipo."
  ],
  [
    "Example: A buyer asks about availability on WhatsApp; the agent collects budget and timeline before alerting the listing agent.",
    "Ejemplo: Un comprador pregunta disponibilidad por WhatsApp; el agente recopila presupuesto y plazos antes de alertar al agente de la propiedad."
  ],
  [
    "Example: Quote requests include service type, location, and photos so your team replies with accurate next steps, not repeat questions.",
    "Ejemplo: Solicitudes de cotización incluyen tipo de servicio, ubicación y fotos para que tu equipo responda con pasos precisos, no preguntas repetidas."
  ],
  [
    "Example: Order-status questions on WhatsApp pull structured details before a human steps in for exceptions.",
    "Ejemplo: Preguntas de estado de pedido en WhatsApp recopilan detalles estructurados antes de que una persona intervenga en excepciones."
  ],
  [
    "Example: Program FAQs and intake questions run on chat while enrollment-ready leads land in your CRM with notes.",
    "Ejemplo: FAQs del programa e intake en chat mientras prospectos listos para inscripción llegan al CRM con notas."
  ],
  [
    "Example: General service questions are handled consistently; sensitive or compliance-related topics route to a human reviewer.",
    "Ejemplo: Preguntas generales se manejan de forma consistente; temas sensibles o de cumplimiento se enrutan a un revisor humano."
  ],
  [
    "Agentic AI for WhatsApp, web chat, SMS, forms, and email—responds, qualifies, collects data, and routes follow-up to your team or CRM.",
    "IA agéntica para WhatsApp, chat web, SMS, formularios y email—responde, califica, recopila datos y enruta el seguimiento a tu equipo o CRM."
  ],
  [
    "WhatsApp · Chat · Email",
    "WhatsApp · Chat · Correo"
  ],
  [
    "Team inbox",
    "Bandeja del equipo"
  ],
  [
    "CRM",
    "CRM"
  ],
  [
    "Slow response",
    "Respuesta lenta"
  ],
  [
    "Lost context",
    "Contexto perdido"
  ],
  [
    "Missed lead",
    "Prospecto perdido"
  ],
  [
    "Customer frustration",
    "Frustración del cliente"
  ],
  [
    "Slow or inconsistent replies erode trust—customers feel ignored even when your team is doing their best behind the scenes.",
    "Las respuestas lentas o inconsistentes erosionan la confianza: el cliente siente que lo ignoran, aunque tu equipo esté haciendo su mejor esfuerzo."
  ],
  [
    "Customer messages turn into team action—without the manual chaos.",
    "Los mensajes del cliente se convierten en acción del equipo—sin el caos manual."
  ],
  [
    "DBX connects how customers reach you with what your team needs to do next.",
    "DBX conecta cómo te contactan con lo que tu equipo necesita hacer después."
  ],
  [
    "They message you",
    "Te escriben"
  ],
  [
    "On WhatsApp, chat, and email—where they already are.",
    "Por WhatsApp, chat y email, donde ya están."
  ],
  [
    "DBX answers first",
    "DBX responde primero"
  ],
  [
    "Common questions handled with your business context, day or night.",
    "Preguntas frecuentes con el contexto de tu negocio, de día o de noche."
  ],
  [
    "Your tools stay current",
    "Tus herramientas al día"
  ],
  [
    "CRM, calendar, and team alerts updated—no retyping.",
    "CRM, calendario y avisos al equipo, sin volver a escribir todo."
  ],
  [
    "Your team stays in control",
    "Tu equipo sigue al mando"
  ],
  [
    "People step in for judgment calls, follow-up, and closing.",
    "Las personas entran en decisiones, seguimiento y cierre."
  ],
  [
    "Connected customer-to-team workflow",
    "Flujo conectado del cliente al equipo"
  ],
  [
    "DBX handles intake",
    "DBX gestiona la entrada"
  ],
  [
    "Team alerts",
    "Alertas del equipo"
  ],
  [
    "Your team in the loop",
    "Tu equipo en el circuito"
  ],
  [
    "Faster reply",
    "Respuesta más rápida"
  ],
  [
    "Clear handoff",
    "Traspaso claro"
  ],
  [
    "No duplicate work",
    "Sin trabajo duplicado"
  ],
  [
    "Human-supervised. Your tools. Your rules.",
    "Supervisión humana. Tus herramientas. Tus reglas."
  ],
  [
    "Chat",
    "Chat"
  ],
  [
    "How DBX helps your business every day",
    "Cómo DBX te ayuda en el día a día"
  ],
  [
    "Tell us where you're stuck—we connect WhatsApp, your team, and the tools you already use.",
    "Dinos dónde estás atascado—conectamos WhatsApp, tu equipo y las herramientas que ya usas."
  ],
  [
    "How DBX helps from first message to team action",
    "Cómo DBX ayuda desde el primer mensaje hasta la acción del equipo"
  ],
  [
    "They write you",
    "Te escriben"
  ],
  [
    "DBX replies",
    "DBX responde"
  ],
  [
    "You get the details",
    "Recibes los datos"
  ],
  [
    "Your tools update",
    "Tus herramientas se actualizan"
  ],
  [
    "Your team closes",
    "Tu equipo cierra"
  ],
  [
    "Good if you",
    "Te sirve si"
  ],
  [
    "What changes",
    "Qué mejora"
  ],
  [
    "Start here",
    "Empieza aquí"
  ],
  [
    "We run it with you",
    "Lo operamos contigo"
  ],
  [
    "Reply on WhatsApp and chat",
    "Responde en WhatsApp y chat"
  ],
  [
    "Answer common questions fast, even after hours. Your team takes over when a person needs to decide.",
    "Responde preguntas frecuentes rápido, también fuera de horario. Tu equipo entra cuando hace falta una persona."
  ],
  [
    "Customers write you and answers take too long.",
    "Los clientes te escriben y las respuestas tardan."
  ],
  [
    "Fewer missed messages. Clearer next steps.",
    "Menos mensajes perdidos. Siguientes pasos más claros."
  ],
  [
    "Sort leads before your team follows up",
    "Ordena prospectos antes del seguimiento"
  ],
  [
    "Ask the right questions first so your team calls back with context—not from scratch.",
    "Haz las preguntas correctas primero para que tu equipo llame con contexto, no desde cero."
  ],
  [
    "You get inquiries but follow-up feels messy.",
    "Recibes consultas pero el seguimiento es un desorden."
  ],
  [
    "Better leads, less back-and-forth.",
    "Mejores prospectos, menos ida y vuelta."
  ],
  [
    "Handle repeat questions without burning out your team",
    "Responde lo repetitivo sin agotar a tu equipo"
  ],
  [
    "Common support questions get a consistent answer. Tricky cases go to a person.",
    "Las preguntas frecuentes tienen respuesta consistente. Los casos difíciles van a una persona."
  ],
  [
    "Your team answers the same things all day.",
    "Tu equipo responde lo mismo todo el día."
  ],
  [
    "More time for real problems.",
    "Más tiempo para problemas de verdad."
  ],
  [
    "Update your CRM without retyping everything",
    "Actualiza tu CRM sin reescribir todo"
  ],
  [
    "What the customer said shows up in your CRM, calendar, or team alerts—automatically.",
    "Lo que dijo el cliente aparece en tu CRM, calendario o avisos al equipo—sin copiar y pegar."
  ],
  [
    "Info lives in chats and never makes it to your tools.",
    "La info queda en el chat y no llega a tus herramientas."
  ],
  [
    "Less duplicate work. Everyone sees the same picture.",
    "Menos trabajo duplicado. Todos ven lo mismo."
  ],
  [
    "Know where to start with AI",
    "Sabe por dónde empezar con IA"
  ],
  [
    "We look at how customers reach you today and pick practical first steps—no big vague project.",
    "Revisamos cómo te contactan hoy y elegimos primeros pasos prácticos—sin un proyecto grande y confuso."
  ],
  [
    "You want AI help but do not know what to do first.",
    "Quieres ayuda con IA pero no sabes por dónde."
  ],
  [
    "A clear plan you can act on.",
    "Un plan claro que puedes ejecutar."
  ],
  [
    "We keep improving it with you",
    "Lo seguimos mejorando contigo"
  ],
  [
    "After launch, we review real conversations and adjust so it stays useful as your business changes.",
    "Después del lanzamiento, revisamos conversaciones reales y ajustamos para que siga siendo útil."
  ],
  [
    "You do not want a one-time setup that goes stale.",
    "No quieres algo que se configure una vez y se quede viejo."
  ],
  [
    "Answers stay useful. Processes stay up to date.",
    "Las respuestas se mantienen útiles. Los procesos siguen al día."
  ],
  [
    "Design conversation flows",
    "Diseñar flujos de conversación"
  ],
  [
    "Improve responses and routes",
    "Mejorar respuestas y rutas"
  ],
  [
    "Adjust handoff rules",
    "Ajustar reglas de traspaso"
  ],
  [
    "Example: A firm collects scope and timeline on WhatsApp, then routes qualified inquiries to the right advisor with full context.",
    "Ejemplo: Una firma recopila alcance y plazos por WhatsApp, luego dirige consultas calificadas al asesor correcto con contexto completo."
  ],
  [
    "Example: A buyer asks about availability on WhatsApp; details are collected before the listing advisor is alerted.",
    "Ejemplo: Un comprador pregunta disponibilidad por WhatsApp; se recopilan detalles antes de alertar al asesor de la propiedad."
  ],
  [
    "Example: Program FAQs run on chat while enrollment-ready leads land in your CRM with notes.",
    "Ejemplo: Las preguntas frecuentes del programa se atienden en chat mientras los prospectos listos para inscripción llegan a tu CRM con notas."
  ],
  [
    "AI supports your team while escalation, review, and judgment stay available when needed.",
    "La IA apoya a tu equipo mientras la escalación, revisión y criterio humano siguen disponibles cuando hace falta."
  ],
  [
    "Lead details collected before your team picks up the conversation.",
    "Datos del prospecto recopilados antes de que tu equipo retome la conversación."
  ],
  [
    "Yes. WhatsApp can be part of the mix along with web chat, SMS, forms, and email, depending on your setup.",
    "Sí. WhatsApp puede formar parte del conjunto junto con chat web, SMS, formularios y email, según tu configuración."
  ],
  [
    "Yes. DBX designs escalation paths so your team can review, respond, or take over when judgment matters.",
    "Sí. DBX diseña rutas de escalación para que tu equipo revise, responda o tome control cuando el criterio humano importa."
  ],
  [
    "Timing depends on scope and integrations. Many businesses start with one focused use case, then expand after launch.",
    "El tiempo depende del alcance e integraciones. Muchos negocios empiezan con un caso de uso enfocado y luego expanden después del lanzamiento."
  ],
  [
    "In many cases, yes. DBX can connect conversations with CRMs, calendars, support tools, forms, and team alerts.",
    "En muchos casos, sí. DBX puede conectar conversaciones con CRM, calendarios, herramientas de soporte, formularios y alertas al equipo."
  ],
  [
    "We focus on use cases that solve real business problems.",
    "Nos enfocamos en casos de uso que resuelven problemas reales del negocio."
  ],
  [
    "AI should support customers and your team—not create confusion.",
    "La IA debe apoyar a clientes y a tu equipo, no generar confusión."
  ],
  [
    "Solutions should fit your tools and daily routines.",
    "Las soluciones deben encajar con tus herramientas y rutinas diarias."
  ],
  [
    "Every implementation should connect to a measurable business outcome.",
    "Cada implementación debe conectarse a un resultado de negocio medible."
  ],
  [
    "How we approach practical AI adoption",
    "Cómo abordamos la adopción práctica de IA"
  ],
  [
    "Please confirm SMS consent preferences before submitting.",
    "Confirme sus preferencias de consentimiento SMS antes de enviar."
  ],
  [
    "DBX Solutions | WhatsApp & Customer Experience Solutions",
    "DBX Solutions | Soluciones de WhatsApp y experiencia del cliente"
  ],
  [
    "DBX Solutions | AI Services for Growing Businesses",
    "DBX Solutions | Servicios de IA para negocios en crecimiento"
  ],
  [
    "DBX Solutions | AI Customer Experience by Industry",
    "DBX Solutions | Experiencia del cliente con IA por industria"
  ],
  [
    "DBX Solutions | About",
    "DBX Solutions | Acerca de"
  ],
  [
    "DBX Solutions | Data Handling Notice",
    "DBX Solutions | Aviso de manejo de datos"
  ],
  [
    "DBX Solutions | Responsible AI Policy",
    "DBX Solutions | Política de IA responsable"
  ],
  [
    "DBX Solutions | Security Roadmap",
    "DBX Solutions | Plan de seguridad"
  ],
  [
    "DBX Solutions | Contact",
    "DBX Solutions | Contacto"
  ],
  [
    "Customer experience and WhatsApp automation for service businesses, clinics, real estate teams, local services, and more.",
    "Experiencia del cliente y automatización en WhatsApp para negocios de servicios, clínicas, inmobiliarias, servicios locales y más."
  ],
  [
    "DBX Solutions helps growing businesses turn AI into better customer experiences through practical, human-centered implementation.",
    "DBX Solutions ayuda a negocios en crecimiento a convertir la IA en mejores experiencias del cliente con implementación práctica y centrada en las personas."
  ],
  [
    "How DBX Solutions approaches customer and business data in AI implementations, integrations, and ongoing operations.",
    "Cómo DBX Solutions aborda los datos de clientes y del negocio en implementaciones de IA, integraciones y operaciones continuas."
  ],
  [
    "How DBX Solutions applies human oversight, escalation paths, and approved business information in customer-facing AI.",
    "Cómo DBX Solutions aplica supervisión humana, rutas de escalamiento e información aprobada del negocio en IA de cara al cliente."
  ],
  [
    "DBX Solutions security and compliance roadmap—presented as readiness work, not completed certifications unless formally obtained.",
    "Plan de seguridad y cumplimiento de DBX Solutions—presentado como trabajo de preparación, no certificaciones completadas salvo obtención formal."
  ],
  [
    "Our mission",
    "Nuestra misión"
  ],
  [
    "About DBX Solutions",
    "Acerca de DBX Solutions"
  ],
  [
    "We will help identify practical opportunities before recommending technology.",
    "Te ayudaremos a identificar oportunidades prácticas antes de recomendar tecnología."
  ],
  [
    "Using approved business content as the source for customer-facing answers",
    "Usar contenido aprobado del negocio como fuente para respuestas al cliente"
  ],
  [
    "Designing integrations so useful context reaches your CRM or team—not open-ended data exposure",
    "Diseñar integraciones para que el contexto útil llegue a tu CRM o equipo—no exposición abierta de datos"
  ],
  [
    "Documenting what is processed, stored, and retained per project scope",
    "Documentar qué se procesa, almacena y conserva según el alcance del proyecto"
  ],
  [
    "Aligning with your privacy policy, SMS terms, and industry requirements where applicable",
    "Alinear con tu política de privacidad, términos SMS y requisitos del sector cuando aplique"
  ],
  [
    "Accuracy and clarity over speed alone",
    "Precisión y claridad por encima de solo velocidad"
  ],
  [
    "Human escalation for sensitive, uncertain, or high-stakes requests",
    "Escalamiento humano para solicitudes sensibles, inciertas o de alto impacto"
  ],
  [
    "Clear limits on what AI can answer or act on",
    "Límites claros sobre qué puede responder o hacer la IA"
  ],
  [
    "Transparent use of approved business information",
    "Uso transparente de información aprobada del negocio"
  ],
  [
    "Continuous improvement based on real customer interactions",
    "Mejora continua basada en interacciones reales con clientes"
  ],
  [
    "For healthcare, financial services, legal, insurance, and other regulated contexts, AI supports communication and workflow efficiency. It does not replace professional advice, compliance review, clinical judgment, legal judgment, or required human oversight.",
    "En salud, finanzas, legal, seguros y otros contextos regulados, la IA apoya la comunicación y la eficiencia operativa. No reemplaza asesoría profesional, revisión de cumplimiento, criterio clínico o legal, ni supervisión humana requerida."
  ],
  [
    "Regulated industries",
    "Industrias reguladas"
  ],
  [
    "These items reflect planned or in-progress alignment work—not claims of completed certification unless formally obtained.",
    "Estos ítems reflejan trabajo planificado o en curso—no afirmaciones de certificación completada salvo obtención formal."
  ],
  [
    "SOC 2 Type I readiness",
    "Preparación SOC 2 Tipo I"
  ],
  [
    "SOC 2 Type II future readiness",
    "Preparación futura SOC 2 Tipo II"
  ],
  [
    "ISO/IEC 27001 alignment",
    "Alineación ISO/IEC 27001"
  ],
  [
    "Data Processing Agreement readiness",
    "Preparación de acuerdo de tratamiento de datos"
  ],
  [
    "Privacy Policy and Terms of Service",
    "Política de Privacidad y Términos de Servicio"
  ],
  [
    "Internal data handling procedures",
    "Procedimientos internos de manejo de datos"
  ],
  [
    "Responsible AI usage policy",
    "Política de uso responsable de IA"
  ],
  [
    "Vendor security review process",
    "Proceso de revisión de seguridad de proveedores"
  ],
  [
    "Certifications listed here are roadmap items only. DBX Solutions does not claim completed certification unless formally obtained and published.",
    "Las certificaciones listadas son ítems de plan únicamente. DBX Solutions no declara certificación completada salvo obtención y publicación formal."
  ],
  ["Products", "Productos"],
  ["DBX Solutions | Practical AI Products for Small and Mid-Sized Businesses", "DBX Solutions | Productos de IA práctica para pequeñas y medianas empresas"],
  ["DBX Solutions | Practical AI Use Cases", "DBX Solutions | Casos de uso prácticos de IA"],
  ["DBX Solutions | Professional Services for Practical AI", "DBX Solutions | Servicios profesionales para IA práctica"],
  ["DBX Solutions | AI Products and Initiatives", "DBX Solutions | Productos e iniciativas de IA"],
  ["DBX Labs | The Product Factory of DBX Solutions", "DBX Labs | La fábrica de productos de DBX Solutions"],
  ["DBX Solutions | Practical AI by Industry", "DBX Solutions | IA práctica por industria"],
  ["GABS — Generative Artistic Business Systems", "GABS — Generative Artistic Business Systems"],
  ["Accessible AI, turned into products for real businesses.", "IA accesible, convertida en productos para empresas reales."],
  ["DBX Solutions helps small and mid-sized businesses apply AI to repetitive operations, customer conversations, professional work, and existing systems. DBX Labs builds the products; Professional Services implements and improves them with you.", "DBX Solutions ayuda a pequeñas y medianas empresas a aplicar IA en operaciones repetitivas, conversaciones con clientes, trabajo profesional y sistemas existentes. DBX Labs construye los productos; Professional Services los implementa y mejora contigo."],
  ["Explore Products", "Explorar productos"],
  ["Repeatable use cases", "Casos de uso repetibles"],
  ["We focus on workflows that can be tested, measured, and improved before they are productized.", "Nos enfocamos en flujos que pueden probarse, medirse y mejorarse antes de convertirse en productos."],
  ["Controlled outputs", "Resultados controlados"],
  ["Approved information, structured outputs, rules, and evaluations reduce unsupported responses.", "La información aprobada, las salidas estructuradas, las reglas y las evaluaciones reducen respuestas sin respaldo."],
  ["Human judgment retained", "El criterio humano se mantiene"],
  ["Professionals review sensitive, uncertain, or high-impact decisions.", "Los profesionales revisan decisiones sensibles, inciertas o de alto impacto."],
  ["Important work is still trapped in repetitive tasks and disconnected systems.", "El trabajo importante sigue atrapado en tareas repetitivas y sistemas desconectados."],
  ["For many small and mid-sized businesses, the issue is not effort. People spend time collecting, comparing, retyping, routing, and reviewing information across tools that do not work together.", "Para muchas pequeñas y medianas empresas, el problema no es la falta de esfuerzo. Las personas dedican tiempo a recopilar, comparar, volver a escribir, enrutar y revisar información entre herramientas desconectadas."],
  ["The product factory behind every repeatable DBX solution", "La fábrica de productos detrás de cada solución repetible de DBX"],
  ["DBX Labs starts with a real operational need, structures the work, connects AI with approved knowledge and tools, validates the result, and productizes what proves useful.", "DBX Labs parte de una necesidad operativa real, estructura el trabajo, conecta la IA con conocimiento y herramientas aprobadas, valida el resultado y convierte en producto lo que demuestra utilidad."],
  ["Real need", "Necesidad real"],
  ["Controlled workflow", "Flujo controlado"],
  ["Validated pilot", "Piloto validado"],
  ["Repeatable product", "Producto repetible"],
  ["Professional Services delivery", "Implementación de Professional Services"],
  ["Built from needs we can understand, test, and repeat", "Construidos a partir de necesidades que podemos entender, probar y repetir"],
  ["We label the maturity of every offering openly so clients can distinguish what is available from what is still being validated or developed.", "Mostramos abiertamente la madurez de cada oferta para distinguir lo disponible de lo que aún se valida o desarrolla."],
  ["Available", "Disponible"],
  ["Conversational AI and customer operations", "IA conversacional y operaciones de clientes"],
  ["Turn WhatsApp, chat, email, forms, and customer requests into structured information, connected actions, and clear handoffs.", "Convierte WhatsApp, chat, correo, formularios y solicitudes de clientes en información estructurada, acciones conectadas y traspasos claros."],
  ["For growing businesses that need faster service, lead intake, and follow-up.", "Para empresas en crecimiento que necesitan atención, captación y seguimiento más ágiles."],
  ["Pilot", "Piloto"],
  ["Agentic assistance for legal analysis and document-intensive work, designed to support—not replace—professional legal review.", "Asistencia agéntica para análisis jurídico y trabajo documental, diseñada para apoyar —no reemplazar— la revisión jurídica profesional."],
  ["A related legal technology venture and a working example of the DBX Labs model.", "Una iniciativa jurídica relacionada y un ejemplo funcional del modelo de DBX Labs."],
  ["In development", "En desarrollo"],
  ["A content creation and operations platform designed to make high-quality generative workflows easier to use and manage.", "Una plataforma de creación y operación de contenido diseñada para facilitar el uso y la gestión de flujos generativos de alta calidad."],
  ["For businesses, professionals, creators, and agencies that need repeatable content operations.", "Para empresas, profesionales, creadores y agencias que necesitan operaciones de contenido repetibles."],
  ["Educational initiative", "Iniciativa educativa"],
  ["Simple, engaging, and accessible AI education for Colombians who want to understand and use AI without technical barriers.", "Educación sobre IA sencilla, entretenida y accesible para colombianos que quieren entenderla y usarla sin barreras técnicas."],
  ["Planned as a nonprofit initiative; availability and program details will be announced when confirmed.", "Planeada como iniciativa sin ánimo de lucro; la disponibilidad y los detalles se anunciarán cuando estén confirmados."],
  ["Exploration", "Exploración"],
  ["AI for knowledge workers", "IA para profesionales del conocimiento"],
  ["Structured assistance for accounting, document review, comparison, research, and other repeatable professional workflows.", "Asistencia estructurada para contabilidad, revisión documental, comparación, investigación y otros flujos profesionales repetibles."],
  ["Built with domain professionals who define the rules and retain final judgment.", "Construida con profesionales del dominio que definen las reglas y conservan el criterio final."],
  ["Research", "Investigación"],
  ["Conversational public workflows", "Trámites públicos conversacionales"],
  ["Transform complex requests—such as structured applications and permits—into guided conversations connected to available APIs.", "Transforma solicitudes complejas —como formularios y permisos— en conversaciones guiadas conectadas con las API disponibles."],
  ["A DBX Labs research direction for repeatable public and administrative processes.", "Una línea de investigación de DBX Labs para procesos públicos y administrativos repetibles."],
  ["Explore the full portfolio", "Explorar el portafolio completo"],
  ["Professional Services turns a product into a working operation", "Professional Services convierte un producto en una operación funcional"],
  ["We discover, configure, integrate, evaluate, launch, support, and improve around your systems and operating responsibilities.", "Descubrimos, configuramos, integramos, evaluamos, lanzamos, soportamos y mejoramos según tus sistemas y responsabilidades operativas."],
  ["A clear path from business need to controlled operation", "Un camino claro desde la necesidad hasta una operación controlada"],
  ["DBX connects product discovery, structured design, implementation, evaluation, launch, and ongoing improvement.", "DBX conecta descubrimiento, diseño estructurado, implementación, evaluación, lanzamiento y mejora continua."],
  ["WhatsApp and customer channels", "WhatsApp y canales del cliente"],
  ["Start where your customers already communicate", "Empieza donde tus clientes ya se comunican"],
  ["DBX can connect WhatsApp, web chat, SMS, forms, email, CRM, alerts, APIs, and existing systems. Conversations become structured information and actions instead of isolated messages.", "DBX puede conectar WhatsApp, chat web, SMS, formularios, correo, CRM, alertas, API y sistemas existentes. Las conversaciones se convierten en información estructurada y acciones, no en mensajes aislados."],
  ["Leadership", "Liderazgo"],
  ["Specialized experience across the complete product lifecycle", "Experiencia especializada en todo el ciclo de vida del producto"],
  ["DBX leadership combines portfolio operations, legal and people operations, product and engineering, solutions and professional services, and secure cloud operations.", "El liderazgo de DBX integra operaciones de portafolio, asuntos legales y personas, producto e ingeniería, soluciones y servicios profesionales, y operaciones cloud seguras."],
  ["Founder & Managing Lead — Portfolio and Operations", "Fundador y líder de portafolio y operaciones"],
  ["Executive Owner / Group Lead — Legal, Contracts & Human Resources", "Socia ejecutiva y líder jurídica, contractual y de recursos humanos"],
  ["Group Lead — Architecture, Product, Engineering & Integrations", "Líder de arquitectura, producto, ingeniería e integraciones"],
  ["Group Lead — Solutions, Support & Professional Services", "Group Lead — Soluciones, Soporte y Professional Services"],
  ["Group Lead — Cloud, Platform, Security & Resilience", "Líder de nube, plataforma, seguridad y continuidad"],
  ["Attorney, portfolio legal leader, and co-founder of LexiaTek.", "Abogada, líder jurídica del portafolio y cofundadora de LexiaTek."],
  ["Professional profile", "Perfil profesional"],
  ["Professional affiliations describe individual experience only. They do not imply sponsorship, partnership, or endorsement of DBX Solutions by the organizations named.", "Las afiliaciones profesionales describen únicamente la experiencia individual. No implican patrocinio, asociación ni respaldo de DBX Solutions por parte de las organizaciones mencionadas."],
  ["Bring us one repeatable problem worth solving.", "Tráenos un problema repetible que valga la pena resolver."],
  ["We will review the process, identify where AI can help safely, and outline a practical path from use case to implementation.", "Revisaremos el proceso, identificaremos dónde puede ayudar la IA de manera controlada y trazaremos un camino práctico desde el caso de uso hasta la implementación."],
  ["From a real need to a repeatable AI product", "De una necesidad real a un producto de IA repetible"],
  ["DBX Labs is the product factory of DBX Solutions. We structure the work, connect AI with trusted knowledge and tools, evaluate the risks, validate with people who own the process, and productize what proves useful.", "DBX Labs es la fábrica de productos de DBX Solutions. Estructuramos el trabajo, conectamos la IA con conocimiento y herramientas confiables, evaluamos riesgos, validamos con quienes son responsables del proceso y convertimos en producto lo que demuestra utilidad."],
  ["Productization process", "Proceso de productización"],
  ["A disciplined path from idea to supported product", "Un camino disciplinado desde la idea hasta un producto con soporte"],
  ["Controlled AI", "IA controlada"],
  ["Free-form human needs in. Structured, reviewable work out.", "Necesidades humanas expresadas libremente. Trabajo estructurado y revisable como resultado."],
  ["DBX designs for reduced unsupported output—not impossible promises of zero error. The level of control and human review follows the risk of the workflow.", "DBX diseña para reducir resultados sin respaldo, no para prometer un imposible error cero. El nivel de control y revisión humana responde al riesgo del flujo."],
  ["Pricing designed around a sustainable scope", "Precios diseñados alrededor de un alcance sostenible"],
  ["Final pricing depends on the selected product, implementation scope, integrations, usage, support, and managed operations. DBX will publish package prices only after those inclusions and limits are approved.", "El precio final depende del producto, alcance de implementación, integraciones, uso, soporte y operación administrada. DBX publicará precios solo cuando esas inclusiones y límites estén aprobados."],
  ["Enterprise experience focused on accessible AI for growing businesses", "Experiencia enterprise enfocada en IA accesible para empresas en crecimiento"],
  ["DBX Solutions brings together leadership across product, architecture, customer experience, legal operations, professional services, cloud, security, and resilience.", "DBX Solutions reúne liderazgo en producto, arquitectura, experiencia del cliente, operaciones legales, servicios profesionales, cloud, seguridad y resiliencia."],
  ["Let’s review one repeatable problem worth solving", "Revisemos un problema repetible que valga la pena resolver"],
  ["Built from a real business need", "Construido desde una necesidad empresarial real"],
  ["We begin with a repeatable task, not a generic technology pitch.", "Comenzamos con una tarea repetible, no con un discurso tecnológico genérico."],
  ["Structured and controlled", "Estructurado y controlado"],
  ["Approved sources, business rules, evaluations, and clear human checkpoints shape every workflow.", "Fuentes aprobadas, reglas de negocio, evaluaciones y puntos claros de control humano dan forma a cada flujo."],
  ["Connected to your operation", "Conectado con tu operación"],
  ["AI can work with WhatsApp, web, email, CRM, APIs, and existing systems.", "La IA puede trabajar con WhatsApp, web, correo, CRM, API y sistemas existentes."],
  ["Designed to become repeatable", "Diseñado para ser repetible"],
  ["DBX Labs turns validated use cases into products that can be deployed efficiently.", "DBX Labs convierte casos validados en productos que pueden desplegarse eficientemente."],
  ["Discover the right use case", "Descubrir el caso de uso correcto"],
  ["Map the process, users, inputs, decisions, exceptions, systems, and measurable outcome before selecting technology.", "Mapear proceso, usuarios, entradas, decisiones, excepciones, sistemas y resultado medible antes de elegir tecnología."],
  ["You see AI opportunities but need a disciplined starting point.", "Ves oportunidades de IA pero necesitas un punto de partida disciplinado."],
  ["A focused use case with scope, risks, and success criteria.", "Un caso enfocado con alcance, riesgos y criterios de éxito."],
  ["Configure and implement a DBX product", "Configurar e implementar un producto DBX"],
  ["Product delivery", "Entrega de producto"],
  ["Adapt a repeatable DBX workflow to your information, rules, users, channels, and operating model.", "Adaptar un flujo repetible de DBX a tu información, reglas, usuarios, canales y modelo operativo."],
  ["Connect existing and legacy systems", "Conectar sistemas existentes y legacy"],
  ["Integrate AI workflows with APIs, CRM, databases, support platforms, forms, calendars, and internal tools.", "Integrar flujos de IA con API, CRM, bases de datos, plataformas de soporte, formularios, calendarios y herramientas internas."],
  ["Evaluate quality and safeguards", "Evaluar calidad y salvaguardas"],
  ["Test approved sources, structured outputs, unsupported responses, edge cases, permissions, and human handoffs.", "Probar fuentes aprobadas, salidas estructuradas, respuestas sin respaldo, casos límite, permisos y traspasos humanos."],
  ["Launch and onboard your team", "Lanzar y preparar a tu equipo"],
  ["Prepare users, roles, escalation paths, operating procedures, and the controlled transition into real work.", "Preparar usuarios, roles, escalamiento, procedimientos y la transición controlada al trabajo real."],
  ["Operate and improve continuously", "Operar y mejorar continuamente"],
  ["After launch, review real performance, exceptions, knowledge changes, costs, and opportunities to improve.", "Después del lanzamiento, revisar desempeño real, excepciones, cambios de conocimiento, costos y oportunidades de mejora."],
  ["We identify the repeatable work, process owner, users, inputs, exceptions, and outcome that matters.", "Identificamos el trabajo repetible, responsable, usuarios, entradas, excepciones y resultado importante."],
  ["Map repetitive work", "Mapear trabajo repetitivo"],
  ["Identify process owners", "Identificar responsables del proceso"],
  ["Define success criteria", "Definir criterios de éxito"],
  ["We convert natural-language needs into structured inputs, outputs, rules, tools, and human checkpoints.", "Convertimos necesidades en lenguaje natural en entradas, salidas, reglas, herramientas y controles humanos estructurados."],
  ["Design structured workflows", "Diseñar flujos estructurados"],
  ["Define approved sources", "Definir fuentes aprobadas"],
  ["Plan human review", "Planear revisión humana"],
  ["Document boundaries", "Documentar límites"],
  ["Professional Services configures, integrates, tests, and launches the product in your operating environment.", "Professional Services configura, integra, prueba y lanza el producto en tu entorno operativo."],
  ["Configure the product", "Configurar el producto"],
  ["Connect required systems", "Conectar sistemas necesarios"],
  ["Evaluate quality and risk", "Evaluar calidad y riesgo"],
  ["Prepare users for launch", "Preparar usuarios para el lanzamiento"],
  ["We review evidence, exceptions, feedback, cost, and changes in the business after launch.", "Revisamos evidencia, excepciones, retroalimentación, costo y cambios del negocio después del lanzamiento."],
  ["Review real performance", "Revisar desempeño real"],
  ["Improve knowledge and rules", "Mejorar conocimiento y reglas"],
  ["Adjust human handoffs", "Ajustar traspasos humanos"],
  ["Identify repeatable improvements", "Identificar mejoras repetibles"],
  ["Legal teams", "Equipos jurídicos"],
  ["Accounting and advisory", "Contabilidad y asesoría"],
  ["Customer operations", "Operaciones de clientes"],
  ["Content operations", "Operaciones de contenido"],
  ["Public and administrative workflows", "Procesos públicos y administrativos"],
  ["DBX makes practical AI accessible to small and mid-sized businesses through repeatable products, integrations, and professional services.", "DBX hace accesible la IA práctica para pequeñas y medianas empresas mediante productos repetibles, integraciones y servicios profesionales."],
  ["What is DBX Labs?", "¿Qué es DBX Labs?"],
  ["DBX Labs is our product factory. It discovers real needs, builds controlled workflows, validates them, and turns repeatable use cases into products.", "DBX Labs es nuestra fábrica de productos. Descubre necesidades reales, construye flujos controlados, los valida y convierte casos repetibles en productos."],
  ["Can DBX work with WhatsApp?", "¿Puede DBX trabajar con WhatsApp?"],
  ["Yes. WhatsApp remains an important channel alongside web chat, SMS, forms, email, APIs, and existing business systems.", "Sí. WhatsApp sigue siendo un canal importante junto con chat web, SMS, formularios, correo, API y sistemas empresariales existentes."],
  ["Can DBX connect with existing or legacy systems?", "¿Puede DBX conectarse con sistemas existentes o legacy?"],
  ["Will AI replace our professionals?", "¿La IA reemplazará a nuestros profesionales?"],
  ["No. AI reduces repetitive and cognitively heavy work while the appropriate professional retains judgment, review, and accountability.", "No. La IA reduce trabajo repetitivo y cognitivamente exigente, mientras el profesional correspondiente conserva criterio, revisión y responsabilidad."],
  ["Identify a costly, repetitive, or cognitively demanding business process.", "Identificar un proceso costoso, repetitivo o cognitivamente exigente."],
  ["Turn a person’s natural-language need into validated data, rules, and expected outputs.", "Convertir una necesidad expresada naturalmente en datos, reglas y resultados esperados validados."],
  ["Connect AI, approved knowledge, tools, APIs, and existing systems.", "Conectar IA, conocimiento aprobado, herramientas, API y sistemas existentes."],
  ["Test quality, unsupported responses, exceptions, security boundaries, and human handoffs.", "Probar calidad, respuestas sin respaldo, excepciones, límites de seguridad y traspasos humanos."],
  ["Run a controlled pilot with the professionals and teams who own the process.", "Ejecutar un piloto controlado con los profesionales y equipos responsables del proceso."],
  ["Package what works so Professional Services can deploy and support it efficiently.", "Empaquetar lo que funciona para que Professional Services pueda desplegarlo y soportarlo eficientemente."],
  ["26+ years across Quiq, Kore.ai, Medallia, Talkdesk, Aspect/Voxeo, OrLANtech, and Lexmark.", "Más de 26 años en Quiq, Kore.ai, Medallia, Talkdesk, Aspect/Voxeo, OrLANtech y Lexmark."],
  ["17+ years across Darden, Twitter, frog, Nuance, Aspect, MindVoyant, and Areté Software.", "Más de 17 años en Darden, Twitter, frog, Nuance, Aspect, MindVoyant y Areté Software."],
  ["17 years across Talkdesk and Aspect in solutions architecture, cloud deployment, support, and CX.", "17 años en Talkdesk y Aspect en arquitectura de soluciones, despliegue en la nube, soporte y experiencia del cliente."],
  ["22+ years across AWS, Capgemini, Aspect/Voxeo, European Computer Telecoms, and LeadingC.", "Más de 22 años en AWS, Capgemini, Aspect/Voxeo, European Computer Telecoms y LeadingC."],
  ["Products born from real operational needs", "Productos nacidos de necesidades operativas reales"],
  ["See DBX Labs", "Ver DBX Labs"],
  ["Discuss a Use Case", "Conversar sobre un caso de uso"],
  ["Have a repetitive process that should work better?", "¿Tienes un proceso repetitivo que debería funcionar mejor?"],
  ["A concept becomes a product only after controlled validation.", "Un concepto se convierte en producto solo después de una validación controlada."],
  ["Natural conversation in", "Conversación natural de entrada"],
  ["Structured data and rules", "Datos y reglas estructurados"],
  ["Grounded tools and knowledge", "Herramientas y conocimiento fundamentados"],
  ["Controlled output", "Salida controlada"],
  ["Human responsibility", "Responsabilidad humana"],
  ["Continuous evaluation", "Evaluación continua"],
  ["Designed for evidence, control, and repeatability", "Diseñado para evidencia, control y repetibilidad"],
  ["We do not publish unsupported performance claims. Each implementation defines the quality, operational, and business measures it must prove.", "No publicamos afirmaciones de desempeño sin respaldo. Cada implementación define las medidas de calidad, operación y negocio que debe demostrar."],
  ["Explore a DBX product", "Explorar un producto DBX"],
  ["Automate a repeatable workflow", "Automatizar un flujo repetible"],
  ["Connect AI with existing systems", "Conectar IA con sistemas existentes"],
  ["Improve WhatsApp or customer operations", "Mejorar WhatsApp u operaciones de clientes"],
  ["Priority sectors and workflows", "Sectores y flujos prioritarios"],
  ["Focused on sectors with repeatable work and clear professional responsibility.", "Enfocado en sectores con trabajo repetible y responsabilidad profesional clara."],
  ["Accessible AI backed by product, delivery, and operational leadership.", "IA accesible respaldada por liderazgo de producto, entrega y operaciones."],
  ["A portfolio with openly labeled maturity.", "Un portafolio con madurez indicada abiertamente."],
  ["Discover. Structure. Build. Evaluate. Productize.", "Descubrir. Estructurar. Construir. Evaluar. Productizar."],
  ["Practical AI for small and mid-sized businesses", "IA práctica para pequeñas y medianas empresas"],
  ["Put AI to work without building an AI department.", "Pon la IA a trabajar sin tener que crear un departamento de IA."],
  ["DBX helps your team spend less time on repeated questions, manual follow-up, document-heavy work, and disconnected systems. DBX Labs builds the products, and our Professional Services team makes them work in your business.", "DBX ayuda a tu equipo a dedicar menos tiempo a preguntas repetidas, seguimiento manual, trabajo documental y sistemas desconectados. DBX Labs construye los productos y Professional Services los hace funcionar en tu negocio."],
  ["Less repetitive work", "Menos trabajo repetitivo"],
  ["Let AI collect, organize, and route information so your team can focus on customers and decisions.", "Deja que la IA recopile, organice y dirija la información para que tu equipo se concentre en clientes y decisiones."],
  ["Works with what you already use", "Funciona con lo que ya usas"],
  ["Connect WhatsApp, email, your CRM, and business systems instead of replacing everything.", "Conecta WhatsApp, correo, tu CRM y otros sistemas en lugar de reemplazarlo todo."],
  ["People review sensitive work and step in when a decision needs experience or judgment.", "Las personas revisan el trabajo sensible e intervienen cuando una decisión requiere experiencia o criterio."],
  ["Built to keep working", "Construido para seguir funcionando"],
  ["We test before launch and keep improving the solution as your business changes.", "Probamos antes del lanzamiento y seguimos mejorando la solución a medida que cambia tu negocio."],
  ["Why this matters now", "Por qué esto importa ahora"],
  ["Big companies are moving faster. Smaller businesses need a practical way in.", "Las grandes empresas avanzan más rápido. Las pequeñas necesitan una forma práctica de comenzar."],
  ["These are market statistics—not DBX performance claims. They show why we focus on making proven business practices easier to reach.", "Estas son estadísticas del mercado, no resultados de DBX. Muestran por qué hacemos más accesibles las prácticas empresariales comprobadas."],
  ["Small businesses are still behind", "Las pequeñas empresas todavía están rezagadas"],
  ["Across OECD countries, 40% of large companies used AI, compared with 11.9% of businesses with 10–49 employees.", "En los países de la OECD, el 40 % de las grandes empresas usó IA, frente al 11,9 % de las empresas con 10 a 49 empleados."],
  ["What it means for you: access should not depend on having a large technology team.", "Qué significa para ti: acceder a la IA no debería depender de tener un gran equipo tecnológico."],
  ["About 1 in 5", "Aproximadamente 1 de cada 5"],
  ["Most businesses are still figuring it out", "La mayoría de las empresas todavía está aprendiendo a usarla"],
  ["U.S. business AI use stayed between 17% and 20% from December 2025 through May 2026.", "El uso de IA entre empresas de EE. UU. se mantuvo entre el 17 % y el 20 % desde diciembre de 2025 hasta mayo de 2026."],
  ["What it means for you: starting with one useful process is more practical than launching a large AI program.", "Qué significa para ti: comenzar con un proceso útil es más práctico que lanzar un gran programa de IA."],
  ["AI usually supports people", "La IA normalmente apoya a las personas"],
  ["Among U.S. businesses using AI, 66% reported using it only to help people perform tasks; only 2% reported AI-related employment decreases.", "Entre las empresas estadounidenses que usan IA, el 66 % dijo utilizarla únicamente para ayudar a las personas con sus tareas; solo el 2 % reportó reducciones de empleo relacionadas con IA."],
  ["What it means for you: the first value is helping your current team do more—not removing the people who know the business.", "Qué significa para ti: el primer valor está en ayudar a tu equipo actual a hacer más, no en eliminar a quienes conocen el negocio."],
  ["Enterprise practices, made practical", "Prácticas de nivel empresarial, de forma práctica"],
  ["What “enterprise-grade” means for your business", "Qué significa “nivel empresarial” para tu negocio"],
  ["It does not mean a bigger or more complicated project. It means using the same disciplined habits large companies expect—clear rules, testing, security, human responsibility, and ongoing support—at a size that fits your business.", "No significa un proyecto más grande o complicado. Significa aplicar las mismas prácticas disciplinadas que esperan las grandes empresas —reglas claras, pruebas, seguridad, responsabilidad humana y soporte continuo— en una escala adecuada para tu negocio."],
  ["Uses information you approve", "Usa la información que tú apruebas"],
  ["The system answers and works from the business information you choose—not from whatever it finds.", "El sistema responde y trabaja con la información que eliges, no con cualquier cosa que encuentre."],
  ["Tests before it reaches customers", "Se prueba antes de llegar a los clientes"],
  ["We check common questions, difficult cases, and the moments where a person must step in.", "Probamos preguntas comunes, casos difíciles y los momentos en que debe intervenir una persona."],
  ["Connects instead of creating more work", "Conecta en lugar de crear más trabajo"],
  ["Information can move into your CRM, calendar, support tool, or existing system without being typed again.", "La información puede pasar a tu CRM, calendario, herramienta de soporte o sistema existente sin volver a escribirse."],
  ["Controls who can do what", "Controla quién puede hacer qué"],
  ["Access, actions, and handoffs are defined so the right people stay responsible.", "Los accesos, acciones y traspasos se definen para que las personas correctas sigan siendo responsables."],
  ["Shows its limits", "Muestra sus límites"],
  ["We define what the system can handle, what it should not do, and when it must ask for help.", "Definimos qué puede manejar el sistema, qué no debe hacer y cuándo debe pedir ayuda."],
  ["Keeps improving after launch", "Sigue mejorando después del lanzamiento"],
  ["We review what happens in real use and update the information, rules, and workflow as your business changes.", "Revisamos lo que ocurre durante el uso real y actualizamos la información, las reglas y el proceso a medida que cambia tu negocio."],
  ["Big-company experience, made useful for growing businesses", "Experiencia de grandes empresas, hecha útil para negocios en crecimiento"],
  ["Our leaders have built and operated technology in large organizations. For you, that means clearer planning, stronger testing, safer access, dependable operations, and people who stay responsible—without turning your project into an enterprise-sized engagement.", "Nuestros líderes han construido y operado tecnología en grandes organizaciones. Para ti, eso significa mejor planeación, pruebas más sólidas, accesos más seguros, operaciones confiables y personas responsables, sin convertir tu proyecto en una iniciativa gigante."],
  ["We use information you approve, clear rules, testing, limits, and human review based on how important the work is.", "Usamos información que apruebas, reglas claras, pruebas, límites y revisión humana según la importancia del trabajo."],
  ["Find the first useful process", "Encontrar el primer proceso útil"],
  ["We look at where your team loses time, what information is needed, who makes decisions, and what a better result would look like.", "Revisamos dónde pierde tiempo tu equipo, qué información necesita, quién decide y cómo se vería un mejor resultado."],
  ["You see AI opportunities but do not know where to begin.", "Ves oportunidades de IA pero no sabes por dónde comenzar."],
  ["One clear starting point with a result your team can measure.", "Un punto de partida claro con un resultado que tu equipo puede medir."],
  ["Set up a DBX product for your business", "Preparar un producto DBX para tu negocio"],
  ["We adapt a proven starting point to your information, rules, people, channels, and way of working.", "Adaptamos un punto de partida comprobado a tu información, reglas, personas, canales y forma de trabajar."],
  ["A DBX product matches a problem your team already has.", "Un producto DBX coincide con un problema que tu equipo ya tiene."],
  ["A solution configured around your real business—not a generic demo.", "Una solución configurada para tu negocio real, no una demostración genérica."],
  ["Connect the tools you already use", "Conectar las herramientas que ya usas"],
  ["Connect AI with your CRM, databases, support tools, forms, calendars, APIs, and older systems when possible.", "Conectamos la IA con tu CRM, bases de datos, herramientas de soporte, formularios, calendarios, API y sistemas anteriores cuando es posible."],
  ["Your team copies information between systems or loses context along the way.", "Tu equipo copia información entre sistemas o pierde contexto durante el proceso."],
  ["Information reaches the right tool and person with less retyping.", "La información llega a la herramienta y persona correctas con menos trabajo repetido."],
  ["Test it before it goes live", "Probarlo antes de ponerlo en funcionamiento"],
  ["Help your team start using it", "Ayudar a tu equipo a comenzar a usarlo"],
  ["Keep it useful as your business changes", "Mantenerlo útil mientras cambia tu negocio"],
  ["Customer conversations and follow-up", "Conversaciones con clientes y seguimiento"],
  ["Turn WhatsApp, chat, email, forms, and customer requests into organized information, next steps, and clear handoffs to your team.", "Convierte WhatsApp, chat, correo, formularios y solicitudes de clientes en información organizada, próximos pasos y traspasos claros para tu equipo."],
  ["Helps legal teams read, compare, and organize document-heavy work while the lawyer reviews the sources and makes the final decision.", "Ayuda a los equipos jurídicos a leer, comparar y organizar documentos, mientras el abogado revisa las fuentes y toma la decisión final."],
  ["A platform being built to make quality content easier and less expensive to create, review, organize, and reuse.", "Una plataforma en construcción para crear, revisar, organizar y reutilizar contenido de calidad de forma más sencilla y económica."],
  ["Help for document-heavy professional work", "Ayuda para trabajo profesional con muchos documentos"],
  ["Support for accounting, document review, comparison, research, and other repeated tasks that take professional time.", "Apoyo para contabilidad, revisión y comparación de documentos, investigación y otras tareas repetidas que consumen tiempo profesional."],
  ["Guided applications and public requests", "Solicitudes y trámites públicos guiados"],
  ["Turn complex applications and permits into a guided conversation that collects the right information and connects to available systems.", "Convierte solicitudes y permisos complejos en una conversación guiada que recopila la información correcta y se conecta con los sistemas disponibles."],
  ["Find the problem", "Encontrar el problema"],
  ["Choose work that costs time, repeats often, and has a clear owner.", "Elegir un trabajo que consume tiempo, se repite con frecuencia y tiene un responsable claro."],
  ["Make the process clear", "Aclarar el proceso"],
  ["Define what information is needed, what a good result looks like, and where a person decides.", "Definir qué información se necesita, cómo se ve un buen resultado y dónde decide una persona."],
  ["Build the solution", "Construir la solución"],
  ["Connect AI with the information, tools, APIs, and systems the work needs.", "Conectar la IA con la información, herramientas, API y sistemas que necesita el trabajo."],
  ["Test the difficult cases", "Probar los casos difíciles"],
  ["Check wrong answers, missing information, unusual requests, access, and human handoffs.", "Comprobar respuestas incorrectas, información faltante, solicitudes inusuales, accesos y traspasos humanos."],
  ["Try it in real work", "Probarlo en el trabajo real"],
  ["Turn it into a product", "Convertirlo en producto"],
  ["Package what works so Professional Services can deploy and support it for more customers.", "Empaquetar lo que funciona para que Professional Services pueda implementarlo y soportarlo para más clientes."],
  ["How It Works", "Cómo funciona"],
  ["Tell Us What Takes Your Time", "Cuéntanos qué te quita tiempo"],
  ["Practical AI for growing businesses", "IA práctica para negocios en crecimiento"],
  ["Less repetitive work. More time to serve customers and grow your business.", "Menos trabajo repetitivo. Más tiempo para atender y hacer crecer tu negocio."],
  ["You do not need to understand technology. First, we find where your business can save money and generate more revenue. You tell us how the work gets done; we provide the AI and technology in a simple, affordable plan with results you can measure.", "No necesitas saber de tecnología. Primero identificamos dónde tu negocio puede ahorrar dinero y generar más ingresos. Tú nos cuentas cómo trabajas; nosotros ponemos la IA y la tecnología necesarias en un plan sencillo, asequible y con resultados que puedes medir."],
  ["See How DBX Can Help", "Mira cómo podemos ayudarte"],
  ["Customers wait too long", "Los clientes esperan demasiado"],
  ["Questions arrive while your team is busy, and interest can disappear before someone responds.", "Las preguntas llegan mientras tu equipo está ocupado y el interés puede desaparecer antes de que alguien responda."],
  ["Follow-up slips through", "El seguimiento se pierde"],
  ["A good opportunity gets lost between messages, notes, and the next task on the list.", "Una buena oportunidad se pierde entre mensajes, notas y la siguiente tarea de la lista."],
  ["The same information gets copied again", "La misma información se copia una y otra vez"],
  ["People move details from chats to spreadsheets, CRM, email, and internal systems by hand.", "Las personas pasan datos manualmente del chat a hojas de cálculo, CRM, correo y sistemas internos."],
  ["Documents take hours to review", "Revisar documentos toma horas"],
  ["Skilled people spend valuable time finding, comparing, and organizing information before they can decide.", "Personas con experiencia gastan tiempo valioso buscando, comparando y organizando información antes de poder decidir."],
  ["Your tools do not share the full picture", "Tus herramientas no comparten toda la información"],
  ["Important context stays in separate systems, so people must search for it or ask again.", "El contexto importante queda en sistemas separados, por lo que las personas deben buscarlo o volver a preguntar."],
  ["Growth adds more routine work", "Crecer agrega más trabajo rutinario"],
  ["More customers and requests should not mean your best people spend more time on repetitive tasks.", "Más clientes y solicitudes no deberían significar que tus mejores personas dediquen más tiempo a tareas repetitivas."],
  ["Where does your team lose time every day?", "¿Dónde pierde tiempo tu equipo todos los días?"],
  ["The work gets done, but too much time disappears into repeated questions, manual follow-up, copying information, and searching across different tools.", "El trabajo se hace, pero demasiado tiempo se pierde en preguntas repetidas, seguimiento manual, copiar información y buscar entre distintas herramientas."],
  ["How we help", "Cómo te ayudamos"],
  ["Start with one useful task and make it easier", "Empieza con una tarea útil y hazla más sencilla"],
  ["We help you choose the right starting point, connect what you already use, test it with your team, and keep improving it.", "Te ayudamos a elegir el punto de partida, conectar lo que ya usas, probarlo con tu equipo y seguir mejorándolo."],
  ["A simple way to start", "Una forma sencilla de comenzar"],
  ["You do not have to change everything at once", "No tienes que cambiarlo todo de una vez"],
  ["Choose one task, make the process clear, test it with your team, and expand only after it proves useful.", "Elige una tarea, aclara el proceso, pruébalo con tu equipo y amplía solamente cuando demuestre ser útil."],
  ["A practical opportunity", "Una oportunidad práctica"],
  ["Start by helping the team you already have", "Empieza ayudando al equipo que ya tienes"],
  ["Small businesses use AI much less than large companies, but most businesses using it start by helping people with real tasks—not replacing them. These are market statistics, not DBX performance claims.", "Las pequeñas empresas usan IA mucho menos que las grandes, pero la mayoría comienza ayudando a las personas con tareas reales, no reemplazándolas. Estas son estadísticas del mercado, no resultados de DBX."],
  ["Simple for your team. Carefully built behind the scenes.", "Sencillo para tu equipo. Bien cuidado por detrás."],
  ["The care of a large company, fitted to your business", "El cuidado de una gran empresa, a la medida de tu negocio"],
  ["We use the same careful practices large companies expect, but keep the solution clear and manageable. For you, that means fewer surprises, more reliable information, safer access, and people in control.", "Aplicamos las mismas prácticas cuidadosas que esperan las grandes empresas, pero mantenemos la solución clara y manejable. Para ti significa menos sorpresas, información más confiable, accesos más seguros y personas al control."],
  ["Built by DBX Labs", "Creado por DBX Labs"],
  ["Real problems become practical products", "Los problemas reales se convierten en productos prácticos"],
  ["Behind each solution is DBX Labs, the team that turns proven business needs into clear tools that are tested and improved before they reach more customers.", "Detrás de cada solución está DBX Labs, el equipo que convierte necesidades comprobadas del negocio en herramientas claras, probadas y mejoradas antes de llegar a más clientes."],
  ["What task repeats every day in your business?", "¿Qué tarea se repite todos los días en tu negocio?"],
  ["Tell us how your team handles it today. We will help you find a useful first step that is small enough to manage and clear enough to evaluate.", "Cuéntanos cómo la maneja hoy tu equipo. Te ayudaremos a encontrar un primer paso útil, manejable y fácil de evaluar."],
  ["Start with one task. Expand only when it works for your team.", "Empieza con una tarea. Amplía solamente cuando funcione para tu equipo."],
  ["DBX helps growing businesses answer customers, organize information, follow up, and reduce repetitive work with practical AI.", "DBX ayuda a negocios en crecimiento a responder clientes, organizar información, dar seguimiento y reducir trabajo repetitivo con IA práctica."],
  ["Start with one task. Expand when it works.", "Empieza con una tarea. Amplía cuando funcione."],
  ["DBX Solutions | How We Make AI Work in Your Business", "DBX Solutions | Cómo hacemos que la IA funcione en tu negocio"],
  ["How it works", "Cómo funciona"],
  ["Start with one task. Keep what already works.", "Empieza con una tarea. Conserva lo que ya funciona."],
  ["We help you choose a useful process, set up the solution, connect your tools, test it with your team, and improve it after launch.", "Te ayudamos a elegir un proceso útil, preparar la solución, conectar tus herramientas, probarla con tu equipo y mejorarla después del lanzamiento."],
  ["What makes DBX different?", "¿Qué hace diferente a DBX?"],
  ["Can DBX connect with the tools we already use?", "¿Puede DBX conectarse con las herramientas que ya usamos?"],
  ["DBX Solutions helps small and mid-sized businesses reduce repetitive work with practical AI connected to the tools they already use.", "DBX Solutions ayuda a pequeñas y medianas empresas a reducir el trabajo repetitivo con IA práctica conectada a las herramientas que ya usan."],
  ["Practical AI for legal work, customer operations, education, local services, and other document-heavy or regulated work.", "IA práctica para trabajo jurídico, atención al cliente, educación, servicios locales y otros trabajos con muchos documentos o requisitos."],
  ["We turn what people ask for into clear information, steps, rules, tools, and moments for human review.", "Convertimos lo que las personas piden en información clara, pasos, reglas, herramientas y momentos de revisión humana."],
  ["Design the workflow", "Diseñar el proceso"],
  ["Choose trusted information", "Elegir información confiable"],
  ["We configure, connect, test, and launch the solution in the way your business already works.", "Configuramos, conectamos, probamos y lanzamos la solución según la forma en que ya trabaja tu negocio."],
  ["You can close part of that gap by improving one useful process first.", "Puedes reducir parte de esa diferencia mejorando primero un proceso útil."],
  ["The first opportunity is helping the team you already have do more—not replacing the people who know your business.", "La primera oportunidad es ayudar al equipo que ya tienes a lograr más, no reemplazar a quienes conocen tu negocio."],
  ["Configure", "Configurar"],
  ["Integrate", "Conectar"],
  ["Legacy systems", "Sistemas existentes"],
  ["Supported channel and system categories", "Canales y sistemas disponibles"],
  ["Group Lead — Solutions, Support & Customer Delivery", "Líder de soluciones, soporte y entrega al cliente"],
  ["DBX leadership brings together experience in business operations, legal and people matters, product and engineering, customer delivery, cloud, and security.", "El liderazgo de DBX reúne experiencia en operaciones de negocio, asuntos legales y de personas, producto e ingeniería, entrega al cliente, nube y seguridad."],
  ["Our mission: democratize AI for small and mid-sized businesses", "Nuestra misión: democratizar la IA para las pymes"],
  ["You do not need to understand technology. First, we find where your business can save money and generate more revenue. You tell us how the work gets done; we provide effective AI and the technology needed in a clear, gradual plan with results you can measure.", "No necesitas saber de tecnología. Primero identificamos dónde tu negocio puede ahorrar dinero y generar más ingresos. Tú nos cuentas cómo trabajas; nosotros ponemos la IA efectiva y la tecnología necesaria en un plan claro, gradual y con resultados que puedes medir."],
  ["Save hours your team can use to sell and serve", "Ahorra horas que tu equipo puede usar para vender y atender"],
  ["AI handles routine information and follow-up so people can focus on customers, decisions, and work that brings value.", "La IA maneja información y seguimientos rutinarios para que las personas se concentren en clientes, decisiones y trabajo que genera valor."],
  ["Enterprise-level AI, fitted to your business", "IA de nivel empresarial, a la medida de tu negocio"],
  ["You get careful testing, security, and control in a plan that can start at the right size and grow with your business.", "Obtienes pruebas cuidadosas, seguridad y control en un plan que puede comenzar con el tamaño correcto y crecer con tu negocio."],
  ["Know what the plan is improving", "Conoce exactamente qué está mejorando el plan"],
  ["We agree on simple measures such as time saved, response speed, completed follow-up, or work handled before expanding.", "Acordamos medidas simples, como tiempo ahorrado, velocidad de respuesta, seguimientos completados o trabajo atendido antes de ampliar."],
  ["Grow only when the result makes sense", "Crece solamente cuando el resultado lo justifique"],
  ["Start with one goal, test it with your team, compare the cost with the result, and expand only when it proves useful.", "Empieza con una meta, pruébala con tu equipo, compara el costo con el resultado y amplía solamente cuando demuestre utilidad."],
  ["Slow replies can cost you sales", "Las respuestas lentas pueden costarte ventas"],
  ["A customer who waits may lose interest or choose another business before your team can answer.", "Un cliente que espera puede perder el interés o elegir otro negocio antes de que tu equipo responda."],
  ["Missed follow-up leaves money on the table", "No dar seguimiento hace perder ingresos"],
  ["A good opportunity can disappear between messages, notes, and the next task.", "Una buena oportunidad puede desaparecer entre mensajes, notas y la siguiente tarea."],
  ["Copying information raises operating costs", "Copiar información aumenta los costos operativos"],
  ["Your team spends paid time moving the same details between chats, spreadsheets, email, and the CRM.", "Tu equipo gasta tiempo pagado moviendo los mismos datos entre chats, hojas de cálculo, correo y el CRM."],
  ["Document work uses expensive professional time", "El trabajo documental consume tiempo profesional valioso"],
  ["Skilled people spend hours finding, comparing, and organizing information before they can make a decision.", "Personas con experiencia pasan horas buscando, comparando y organizando información antes de poder decidir."],
  ["Disconnected tools create delays and mistakes", "Las herramientas desconectadas generan demoras y errores"],
  ["Important information stays in different places, forcing people to search, ask again, or repeat work.", "La información importante queda en lugares distintos y obliga a buscar, volver a preguntar o repetir trabajo."],
  ["Growth becomes expensive when routine work grows too", "Crecer se vuelve costoso cuando también crece el trabajo rutinario"],
  ["More customers should not require the same increase in repetitive work for your best people.", "Más clientes no deberían exigir el mismo aumento de trabajo repetitivo para tus mejores personas."],
  ["Where money and opportunities are lost", "Dónde se pierden dinero y oportunidades"],
  ["What is costing your business more than it should?", "¿Qué le está costando a tu negocio más de lo necesario?"],
  ["Slow answers, missed follow-up, repeated work, and disconnected tools can increase operating cost or let good opportunities disappear.", "Las respuestas lentas, los seguimientos perdidos, el trabajo repetido y las herramientas desconectadas pueden aumentar el costo operativo o dejar escapar buenas oportunidades."],
  ["A clear plan for your money and your business", "Un plan claro para tu dinero y tu negocio"],
  ["First choose what should cost less or produce more", "Primero define qué debe costar menos o producir más"],
  ["We define the business goal, measure how it works today, and use only the AI and technology needed to improve it.", "Definimos la meta del negocio, medimos cómo funciona hoy y usamos solamente la IA y la tecnología necesarias para mejorarlo."],
  ["How DBX turns one money goal into a measurable AI plan", "Cómo DBX convierte una meta económica en un plan de IA medible"],
  ["Find the goal", "Definir la meta"],
  ["Measure today", "Medir hoy"],
  ["Set up AI", "Preparar la IA"],
  ["Measure results", "Medir resultados"],
  ["Test", "Probar"],
  ["Test before launch", "Probar antes del lanzamiento"],
  ["Find where time or money is being lost", "Encontrar dónde se pierde tiempo o dinero"],
  ["We look for repeated work, slow responses, missed follow-up, and other places where a better process could lower cost or protect revenue.", "Buscamos trabajo repetido, respuestas lentas, seguimientos perdidos y otros puntos donde un mejor proceso podría reducir costos o proteger ingresos."],
  ["You want AI to help but are not sure which problem is worth paying to solve.", "Quieres que la IA ayude, pero no sabes qué problema vale la pena pagar por resolver."],
  ["One business goal, a starting measure, and a clear reason to act.", "Una meta del negocio, una medida inicial y una razón clara para actuar."],
  ["Build a clear AI plan around one goal", "Crear un plan claro de IA alrededor de una meta"],
  ["We explain the work in business language, define what is included, and match the AI to your information, people, and way of working.", "Explicamos el trabajo en lenguaje de negocios, definimos qué incluye y adaptamos la IA a tu información, personas y forma de trabajar."],
  ["You need a simple scope, a clear investment path, and no technical guesswork.", "Necesitas un alcance sencillo, una ruta de inversión clara y sin tener que tomar decisiones técnicas."],
  ["A practical plan with a defined price, responsibility, and result to measure.", "Un plan práctico con precio, responsabilidades y resultado medible definidos."],
  ["Connect AI to the tools you already pay for", "Conectar la IA con las herramientas que ya pagas"],
  ["When possible, we connect AI with your CRM, forms, calendars, databases, support tools, and existing systems.", "Cuando es posible, conectamos la IA con tu CRM, formularios, calendarios, bases de datos, herramientas de soporte y sistemas existentes."],
  ["Your team pays for useful tools but still copies information or loses context between them.", "Tu equipo paga por herramientas útiles, pero todavía copia información o pierde el contexto entre ellas."],
  ["Less manual work without the cost and disruption of replacing everything.", "Menos trabajo manual sin el costo ni la interrupción de reemplazarlo todo."],
  ["Test before risking customer trust", "Probar antes de arriesgar la confianza del cliente"],
  ["We test common requests, difficult cases, access, wrong answers, and the moments when a person must take over.", "Probamos solicitudes comunes, casos difíciles, accesos, respuestas incorrectas y los momentos en que debe intervenir una persona."],
  ["Clear limits and fewer avoidable mistakes before customers depend on it.", "Límites claros y menos errores evitables antes de que los clientes dependan de la solución."],
  ["Make it easy for your team to use", "Hacer que sea fácil para tu equipo usarla"],
  ["We prepare the people, responsibilities, help paths, and simple instructions needed to use the solution in real work.", "Preparamos a las personas, responsabilidades, rutas de ayuda e instrucciones sencillas necesarias para usar la solución en el trabajo real."],
  ["You do not want to pay for technology that your team cannot use confidently.", "No quieres pagar por tecnología que tu equipo no pueda usar con confianza."],
  ["A practical launch with clear ownership and less confusion.", "Un lanzamiento práctico con responsables claros y menos confusión."],
  ["Measure the result and improve it", "Medir el resultado y mejorarlo"],
  ["After launch, we compare the result with the starting measure and review cost, exceptions, changes, and opportunities to improve.", "Después del lanzamiento, comparamos el resultado con la medida inicial y revisamos costos, excepciones, cambios y oportunidades de mejora."],
  ["You want to know whether the plan is paying for itself before spending more.", "Quieres saber si el plan está justificando su inversión antes de gastar más."],
  ["Evidence to keep, change, or expand the plan based on business value.", "Evidencia para mantener, cambiar o ampliar el plan según su valor para el negocio."],
  ["A simple and measurable plan", "Un plan sencillo y medible"],
  ["Know the goal, cost, and result before you grow the plan", "Conoce la meta, el costo y el resultado antes de ampliar el plan"],
  ["Start small, compare the result with the starting point, and spend more only when the numbers and business value make sense.", "Empieza en pequeño, compara el resultado con el punto inicial e invierte más solamente cuando los números y el valor para el negocio lo justifiquen."],
  ["Choose the money goal", "Elegir la meta financiera"],
  ["Decide whether the first goal is to reduce operating time, avoid missed sales, improve follow-up, or handle more work.", "Decide si la primera meta es reducir tiempo operativo, evitar ventas perdidas, mejorar el seguimiento o atender más trabajo."],
  ["Choose one costly problem", "Elegir un problema costoso"],
  ["Name the person responsible", "Definir a la persona responsable"],
  ["Agree on the business result", "Acordar el resultado del negocio"],
  ["Keep the first scope small", "Mantener pequeño el primer alcance"],
  ["Measure how it works today", "Medir cómo funciona hoy"],
  ["Record the current time, delays, repeated work, or missed follow-up so there is a fair starting point for comparison.", "Registra el tiempo actual, las demoras, el trabajo repetido o los seguimientos perdidos para tener un punto inicial justo de comparación."],
  ["Count time and repeated steps", "Contar tiempo y pasos repetidos"],
  ["Review delays and mistakes", "Revisar demoras y errores"],
  ["Choose a simple measure", "Elegir una medida sencilla"],
  ["Define what success means", "Definir qué significa éxito"],
  ["Put AI to work", "Poner la IA a trabajar"],
  ["We handle the technology, connect the necessary tools, test difficult cases, and prepare your team to use it.", "Nos encargamos de la tecnología, conectamos las herramientas necesarias, probamos casos difíciles y preparamos a tu equipo para usarla."],
  ["Set up the AI", "Preparar la IA"],
  ["Connect only what is needed", "Conectar solamente lo necesario"],
  ["Keep people in control", "Mantener el control en las personas"],
  ["Compare cost and result", "Comparar costo y resultado"],
  ["Review what changed, what it cost, and whether the benefit is strong enough to keep improving or expand.", "Revisa qué cambió, cuánto costó y si el beneficio justifica seguir mejorando o ampliar."],
  ["Compare with the starting measure", "Comparar con la medida inicial"],
  ["Review cost and value", "Revisar costo y valor"],
  ["Fix what is not working", "Corregir lo que no funciona"],
  ["Expand only with evidence", "Ampliar solamente con evidencia"],
  ["Why consider AI now", "Por qué considerar la IA ahora"],
  ["A small team can produce more without making the business more complicated", "Un equipo pequeño puede producir más sin complicar el negocio"],
  ["The data shows that smaller businesses still use AI less than large companies and that most business use supports people rather than replacing them. These are market statistics, not DBX results.", "Los datos muestran que las empresas pequeñas todavía usan menos IA que las grandes y que la mayoría del uso empresarial apoya a las personas en lugar de reemplazarlas. Son estadísticas del mercado, no resultados de DBX."],
  ["The practical opportunity is to start small with one process that saves time or improves follow-up.", "La oportunidad práctica es comenzar con un proceso que ahorre tiempo o mejore el seguimiento."],
  ["The goal is to help the current team handle more useful work while people keep judgment and control.", "La meta es ayudar al equipo actual a manejar más trabajo útil mientras las personas conservan el criterio y el control."],
  ["Simple for your business. Carefully built behind the scenes.", "Sencillo para tu negocio. Construido cuidadosamente por detrás."],
  ["Protect the savings, customer trust, and control", "Proteger el ahorro, la confianza del cliente y el control"],
  ["Careful business practices do not have to make the plan expensive or complicated. They help avoid preventable mistakes, protect information, and keep people responsible for important decisions.", "Las prácticas empresariales cuidadosas no tienen que hacer el plan costoso ni complicado. Ayudan a evitar errores prevenibles, proteger la información y mantener a las personas responsables de las decisiones importantes."],
  ["Uses the business information you approve", "Usa la información del negocio que tú apruebas"],
  ["The AI works from your approved prices, services, rules, and information instead of making generic guesses.", "La IA trabaja con tus precios, servicios, reglas e información aprobados, en lugar de hacer suposiciones genéricas."],
  ["Tests before customers depend on it", "Se prueba antes de que los clientes dependan de ella"],
  ["Uses tools you already pay for", "Usa herramientas que ya pagas"],
  ["Protects access and responsibility", "Protege los accesos y la responsabilidad"],
  ["We define who can see information, approve work, or take action so control stays with your business.", "Definimos quién puede ver información, aprobar trabajo o actuar para que el control permanezca en tu negocio."],
  ["Stops and asks for help when needed", "Se detiene y pide ayuda cuando es necesario"],
  ["The AI has clear limits for sensitive, unusual, or costly decisions that require a person.", "La IA tiene límites claros para decisiones sensibles, inusuales o costosas que requieren una persona."],
  ["Keeps proving its value", "Sigue demostrando su valor"],
  ["We review real use, cost, results, and changes so the plan stays useful as your business grows.", "Revisamos el uso real, costo, resultados y cambios para que el plan siga siendo útil a medida que crece tu negocio."],
  ["WhatsApp and the channels your customers already use", "WhatsApp y los canales que tus clientes ya usan"],
  ["Turn more messages into timely answers and clear next steps", "Convierte más mensajes en respuestas oportunas y próximos pasos claros"],
  ["AI can capture what the customer needs, organize the information, update your tools, and alert the right person so opportunities do not sit waiting.", "La IA puede captar lo que necesita el cliente, organizar la información, actualizar tus herramientas y avisar a la persona correcta para que las oportunidades no queden esperando."],
  ["Experienced people for decisions that affect your customers and your money", "Personas con experiencia para decisiones que afectan a tus clientes y tu dinero"],
  ["DBX brings together business, legal, product, customer service, cloud, and security experience so the plan considers both the financial goal and the technology needed to support it.", "DBX reúne experiencia en negocios, asuntos legales, producto, servicio al cliente, nube y seguridad para que el plan considere tanto la meta financiera como la tecnología necesaria para apoyarla."],
  ["We handle the AI technology so you can focus on the business goal", "Nos encargamos de la tecnología de IA para que te concentres en la meta del negocio"],
  ["DBX Labs turns repeated business problems into tested products. This gives each client a proven starting point that can grow with the business instead of inventing every solution from zero.", "DBX Labs convierte problemas repetidos del negocio en productos probados. Así, cada cliente comienza desde una base comprobada que puede crecer con el negocio, en lugar de inventar cada solución desde cero."],
  ["Simple answers about money, results, and AI", "Respuestas sencillas sobre dinero, resultados e IA"],
  ["How can DBX help my business financially?", "¿Cómo puede DBX ayudar a mejorar los costos e ingresos de mi negocio?"],
  ["We first look for work that consumes paid time, slows sales, loses follow-up, or limits how much your team can handle. Then we use AI only where it can support a measurable business goal.", "Primero buscamos trabajo que consume tiempo pagado, frena ventas, pierde seguimientos o limita la capacidad de tu equipo. Después usamos IA solamente donde pueda apoyar una meta medible del negocio."],
  ["How will I know if the plan is working?", "¿Cómo sabré si el plan está funcionando?"],
  ["Before launch, we agree on a starting measure such as time spent, response speed, completed follow-up, or work handled. After launch, we compare the result with that starting point.", "Antes del lanzamiento acordamos una medida inicial, como tiempo utilizado, velocidad de respuesta, seguimientos completados o trabajo atendido. Después comparamos el resultado con ese punto inicial."],
  ["Do I need to understand AI or technology?", "¿Necesito entender de IA o tecnología?"],
  ["No. You explain the business problem in your language. DBX handles the necessary AI, connections, testing, and technical details.", "No. Tú explicas el problema del negocio en tu lenguaje. DBX se encarga de la IA, las conexiones, las pruebas y los detalles técnicos necesarios."],
  ["What will it cost?", "¿Cuánto costará?"],
  ["The price depends on the goal, product, connections, usage, and support required. We define the scope and price before you commit, then start with a size you can evaluate.", "El precio depende de la meta, el producto, las conexiones, el uso y el soporte requerido. Definimos el alcance y el precio antes de que te comprometas y comenzamos con un tamaño que puedas evaluar."],
  ["Will AI replace our people?", "¿La IA reemplazará a nuestras personas?"],
  ["The first goal is to help the team you already have handle more useful work. People keep judgment, review, and responsibility where they are needed.", "La primera meta es ayudar al equipo que ya tienes a manejar más trabajo útil. Las personas conservan el criterio, la revisión y la responsabilidad donde se necesitan."],
  ["Where is your business losing time, money, or sales today?", "¿Dónde pierde hoy tu negocio tiempo, dinero o ventas?"],
  ["Tell us what takes too long, costs too much, or gets left without follow-up. We will help define the financial goal first and then choose the AI needed to improve it.", "Cuéntanos qué tarda demasiado, cuesta demasiado o queda sin seguimiento. Primero te ayudaremos a definir la meta financiera y después elegiremos la IA necesaria para mejorarlo."],
  ["Start with a clear goal. Measure the result. Expand only when the value makes sense.", "Empieza con una meta clara. Mide el resultado. Amplía solamente cuando el valor lo justifique."],
  ["Our mission is to democratize effective AI for small and mid-sized businesses through clear plans tied to measurable business goals.", "Nuestra misión es democratizar la IA efectiva para las pymes mediante planes claros ligados a metas medibles del negocio."],
  ["DBX helps small and midsize businesses reduce repeated work by starting with one task, keeping people in control, and measuring before expanding.", "DBX ayuda a pequeñas y medianas empresas a reducir el trabajo repetitivo: comienza con una tarea, mantiene a las personas al mando y mide antes de ampliar."],
  ["Define the money goal first. Use only the AI needed to reach it.", "Define primero la meta financiera. Usa solamente la IA necesaria para alcanzarla."],
  ["We check common questions, difficult cases, and the moments when a person must step in.", "Probamos preguntas comunes, casos difíciles y los momentos en que debe intervenir una persona."],
  ["Source:", "Fuente:"],
  ["Examples of how business impact can be measured", "Ejemplos de cómo medir el impacto en el negocio"],
  ["Business impact dashboard", "Panel de impacto en el negocio"],
  ["Measure before you invest more", "Mide antes de invertir más"],
  ["Previous business impact view", "Vista anterior del impacto en el negocio"],
  ["Next business impact view", "Vista siguiente del impacto en el negocio"],
  ["01 · Operating cost", "01 · Costo operativo"],
  ["Find where paid hours disappear", "Descubre dónde se pierden las horas pagadas"],
  ["Measure repeated answers, data entry, document review, and follow-up before deciding where AI can create value.", "Mide las respuestas repetidas, el ingreso de datos, la revisión documental y el seguimiento antes de decidir dónde puede crear valor la IA."],
  ["Illustrative operating cost measurement framework", "Ejemplo visual para medir costos operativos"],
  ["Work to measure", "Trabajo por medir"],
  ["Baseline", "Punto inicial"],
  ["Repeated customer questions", "Preguntas repetidas de clientes"],
  ["Manual data entry", "Ingreso manual de datos"],
  ["Document review", "Revisión de documentos"],
  ["Missed follow-up", "Seguimientos perdidos"],
  ["Measure", "Medir"],
  ["02 · Revenue flow", "02 · Flujo de ingresos"],
  ["See where good opportunities stop moving", "Mira dónde se detienen las buenas oportunidades"],
  ["Follow the path from the first customer message to a completed next step, then use AI where delays or missing information cause opportunities to stall.", "Sigue el recorrido desde el primer mensaje del cliente hasta el próximo paso completado y usa IA donde las demoras o la información faltante detienen las oportunidades."],
  ["Illustrative customer opportunity flow", "Ejemplo visual del recorrido de una oportunidad"],
  ["Customer interest", "Interés del cliente"],
  ["Measure response time", "Medir tiempo de respuesta"],
  ["Useful answer", "Respuesta útil"],
  ["Measure questions resolved", "Medir preguntas resueltas"],
  ["Qualified follow-up", "Seguimiento calificado"],
  ["Measure completed handoffs", "Medir entregas completadas"],
  ["Business result", "Resultado del negocio"],
  ["Measure the outcome you chose", "Medir el resultado elegido"],
  ["03 · Growth decision", "03 · Decisión de crecimiento"],
  ["Expand only when the value is visible", "Amplía solamente cuando el valor sea visible"],
  ["Compare the starting point with the pilot so the decision to continue, adjust, or grow is based on business evidence.", "Compara el punto inicial con el piloto para decidir si continuar, ajustar o crecer con evidencia del negocio."],
  ["Illustrative AI value scorecard", "Ejemplo visual para medir el valor de la IA"],
  ["Time saved", "Tiempo ahorrado"],
  ["Baseline → Result", "Punto inicial → Resultado"],
  ["Follow-up completed", "Seguimientos completados"],
  ["Cost per task", "Costo por tarea"],
  ["Work handled", "Trabajo atendido"],
  ["Decision", "Decisión"],
  ["Keep · Adjust · Expand", "Mantener · Ajustar · Ampliar"],
  ["Business impact views", "Vistas del impacto en el negocio"],
  ["Operating cost", "Costo operativo"],
  ["Revenue flow", "Flujo de ingresos"],
  ["Growth decision", "Decisión de crecimiento"],
  ["Illustrative measurement framework. Values are defined with each client; these are not claimed DBX results.", "Marco ilustrativo de medición. Los valores se definen con cada cliente; no son resultados atribuidos a DBX."],
  ["Schedule a diagnostic", "Agendar diagnóstico"],
  ["How We Help", "Cómo ayudamos"],
  ["Examples", "Ejemplos"],
  ["Products and initiatives", "Productos e iniciativas"],
  ["Start with one useful improvement", "Empieza con una mejora útil"],
  ["Choose one repeated task, test it with your team, and keep the first scope small enough to evaluate.", "Elige una tarea repetida, pruébala con tu equipo y mantén el primer alcance lo bastante pequeño para evaluarlo."],
  ["A request arrives", "Llega una solicitud"],
  ["Through WhatsApp, chat, email, or a form—the channels people already use.", "Por WhatsApp, chat, correo o un formulario: los canales que las personas ya usan."],
  ["The information is organized", "La información se organiza"],
  ["The workflow collects the details needed for a useful next step.", "El flujo reúne los datos necesarios para dar un siguiente paso útil."],
  ["When technically possible, the approved details reach your CRM, calendar, or team alerts.", "Cuando es técnicamente posible, los datos aprobados llegan a tu CRM, calendario o alertas del equipo."],
  ["Customer conversations", "Conversaciones con clientes"],
  ["Organize requests from WhatsApp, chat, email, or forms and route the next step to the right person.", "Organiza solicitudes de WhatsApp, chat, correo o formularios y dirige el siguiente paso a la persona adecuada."],
  ["Document-heavy professional work", "Trabajo profesional con muchos documentos"],
  ["Prepare, compare, and organize information while the professional keeps review and final judgment.", "Prepara, compara y organiza información mientras el profesional conserva la revisión y el criterio final."],
  ["Connected tools and follow-up", "Herramientas y seguimiento conectados"],
  ["When technically possible, move approved information into the CRM, calendar, support tool, or team alert without retyping it.", "Cuando sea técnicamente posible, lleva información aprobada al CRM, calendario, herramienta de soporte o alerta del equipo sin volver a escribirla."],
  ["Service example", "Ejemplo de servicio"],
  ["Concept", "Concepto"],
  ["Paused", "En pausa"],
  ["DBX Solutions | Practical AI for Small and Midsize Businesses", "DBX Solutions | IA práctica para pequeñas y medianas empresas"],
  ["DBX Solutions helps small and midsize businesses reduce repetitive work with practical AI connected to the tools they already use.", "DBX Solutions ayuda a pequeñas y medianas empresas a reducir el trabajo repetitivo con IA práctica conectada a las herramientas que ya usan."],
  ["Practical AI for small and midsize businesses", "IA práctica para pymes"],
  ["Less repetitive work. More time to serve customers and grow.", "Menos trabajo repetitivo. Más tiempo para atender clientes y hacer crecer tu negocio."],
  ["DBX identifies one task that consumes time or slows follow-up, connects AI to the tools you already use, and tests it with your team. Start small, keep people in control, and measure the result before expanding.", "DBX identifica una tarea que hoy consume tiempo o frena el seguimiento, conecta la IA con las herramientas que ya usas y la prueba con tu equipo. Empieza con un alcance pequeño, mantiene a las personas en control y mide el resultado antes de ampliar."],
  ["In the diagnostic, we review one repeated task, the tools involved, and a result worth measuring.", "En el diagnóstico revisamos una tarea repetida, las herramientas involucradas y un resultado que valga la pena medir."],
  ["See how we help", "Ver cómo ayudamos"],
  ["Start with one repeated task worth improving", "Empieza con una tarea repetida que valga la pena mejorar"],
  ["Bring the task, the tools involved, and what slows the work today. We will help define a practical first step and a result your team can evaluate.", "Trae la tarea, las herramientas involucradas y lo que hoy frena el trabajo. Te ayudaremos a definir un primer paso práctico y un resultado que tu equipo pueda evaluar."],
  ["One task. One starting measure. One clear next decision.", "Una tarea. Una medida inicial. Una siguiente decisión clara."],
  ["See where practical AI can reduce repeated work", "Mira dónde la IA práctica puede reducir el trabajo repetitivo"],
  ["These are examples to evaluate with your team—not promises that every process should be automated or that every result is already proven.", "Son ejemplos para evaluar con tu equipo, no promesas de que todo proceso deba automatizarse ni de que cada resultado ya esté demostrado."],
  ["Products and initiatives at clearly labeled stages", "Productos e iniciativas con etapas claramente identificadas"],
  ["Let’s review one repeated task worth improving", "Revisemos una tarea repetida que valga la pena mejorar"],
  ["Use the calendar to schedule a diagnostic, or prepare a short email request below. We will review the task, the tools involved, and a result worth measuring.", "Usa el calendario para agendar un diagnóstico o prepara abajo una solicitud breve por correo. Revisaremos la tarea, las herramientas involucradas y un resultado que valga la pena medir."],
  ["A conversation does not create a contract or commit you to a project.", "Una conversación no crea un contrato ni te compromete con un proyecto."],
  ["Examples to evaluate", "Ejemplos para evaluar"],
  ["Three useful places to look first", "Tres lugares útiles para empezar"],
  ["These examples show the kinds of repeated work DBX can evaluate. They are not claims that every business will achieve the same result.", "Estos ejemplos muestran los tipos de trabajo repetitivo que DBX puede evaluar. No afirman que todos los negocios obtendrán el mismo resultado."],
  ["See more examples", "Ver más ejemplos"],
  ["We structure and test the technology behind repeatable solutions", "Estructuramos y probamos la tecnología detrás de soluciones repetibles"],
  ["DBX Labs explores repeated business needs, builds controlled workflows, and tests what proves useful before it can become a supported product.", "DBX Labs explora necesidades repetidas del negocio, construye flujos controlados y prueba qué resulta útil antes de que pueda convertirse en un producto con soporte."],
  ["See how DBX Labs works", "Ver cómo funciona DBX Labs"],
  ["Choose the calendar or prepare a short email request.", "Elige el calendario o prepara una solicitud breve por correo."],
  ["The diagnostic reviews one repeated task, the tools involved, and a result worth measuring. The form below prepares an email; your request is complete only after you send that email.", "El diagnóstico revisa una tarea repetida, las herramientas involucradas y un resultado que valga la pena medir. El formulario prepara un correo; tu solicitud solo se completa cuando envías ese correo."],
  ["Schedule directly on the calendar", "Agendar directamente en el calendario"],
  ["Prepare email request", "Preparar solicitud por correo"],
  ["Your email app is opening. Send the prepared email to complete your request; DBX has not received it yet.", "Tu aplicación de correo se está abriendo. Envía el correo preparado para completar la solicitud; DBX todavía no la ha recibido."],
  ["If your email app did not open, copy this message and send it to contact@dbx-solutions.com.", "Si tu aplicación de correo no se abrió, copia este mensaje y envíalo a contact@dbx-solutions.com."],
  ["Copy message", "Copiar mensaje"],
  ["Privacy choices", "Opciones de privacidad"],
  ["Your privacy choices", "Tus opciones de privacidad"],
  ["Essential site features work without optional tools. You can allow chat and anonymous behavior measurement, or continue with essential features only.", "Las funciones esenciales del sitio operan sin herramientas opcionales. Puedes permitir el chat y la medición anónima del comportamiento, o continuar solo con funciones esenciales."],
  ["Read the Privacy Policy", "Leer la Política de Privacidad"],
  ["Essential only", "Solo esenciales"],
  ["Allow chat and measurement", "Permitir chat y medición"],
  ["Keep work moving—without adding more to your team.", "Haz que el trabajo avance, sin cargar más a tu equipo."],
  ["DBX identifies a repetitive task that consumes time or slows follow-up, connects AI to the tools you already use, and tests it with your team. Start with one process, measure the result, and expand only if it works.", "DBX identifica una tarea repetitiva que consume tiempo o frena el seguimiento, conecta la IA con las herramientas que ya usas y la prueba con tu equipo. Empieza con un proceso, mide el resultado y amplía solo si funciona."],
  ["Tell us which process repeats or gets stuck. We will review whether there is a useful, measurable first step.", "Cuéntanos qué proceso se repite o se queda detenido. Revisaremos si existe un primer paso útil y medible."],
  ["See how it works", "Ver cómo funciona"],
  ["Explore before scheduling", "Explora antes de agendar"],
  ["Where does work get stuck most often?", "¿Dónde se detiene más el trabajo?"],
  ["Choose a repeated-work example", "Elige un ejemplo de trabajo repetitivo"],
  ["Customer follow-up", "Seguimiento de clientes"],
  ["Document-heavy work", "Trabajo intensivo con documentos"],
  ["Information between systems", "Información entre sistemas"],
  ["Possible first step: review where the next customer contact is lost and which tool should receive it.", "Primer paso posible: revisar dónde se pierde el siguiente contacto y qué herramienta debería recibirlo."],
  ["Possible first step: choose one frequent document and separate automated preparation from professional review.", "Primer paso posible: elegir un documento frecuente y separar la preparación automatizada de la revisión profesional."],
  ["Possible first step: locate where information is copied again and confirm whether an integration is technically possible.", "Primer paso posible: localizar dónde se vuelve a copiar la información y confirmar si una integración es técnicamente posible."],
  ["Illustrative path from friction to a human decision", "Recorrido ilustrativo desde la fricción hasta una decisión humana"],
  ["Work stalls", "El trabajo se detiene"],
  ["DBX organizes", "DBX organiza"],
  ["Your team decides", "Tu equipo decide"],
  ["Illustrative example—the scope depends on the process and available systems.", "Ejemplo ilustrativo: el alcance depende del proceso y de los sistemas disponibles."],
  ["What gets stuck today", "Lo que hoy se queda detenido"],
  ["Small delays become expensive when they repeat", "Las demoras pequeñas se vuelven costosas cuando se repiten"],
  ["Slow responses, missed follow-up, and repeated copying can increase cost or let a useful opportunity disappear.", "Las respuestas lentas, el seguimiento perdido y la copia repetida pueden aumentar costos o dejar desaparecer una oportunidad útil."],
  ["Before choosing technology, identify the moment when work stops moving.", "Antes de elegir tecnología, identifica el momento en que el trabajo deja de avanzar."],
  ["See the work move", "Mira cómo avanza el trabajo"],
  ["Three useful scenarios to explore first", "Tres escenarios útiles para explorar primero"],
  ["Choose a recognizable situation and follow it from the request to the human decision. These are examples to evaluate, not promised results.", "Elige una situación reconocible y síguela desde la solicitud hasta la decisión humana. Son ejemplos para evaluar, no resultados prometidos."],
  ["A practical route", "Una ruta práctica"],
  ["Diagnose. Connect. Test. Measure.", "Diagnosticar. Conectar. Probar. Medir."],
  ["The method moves from one business friction to a decision your team can evaluate—without buying more technology than the work needs.", "El método avanza desde una fricción del negocio hasta una decisión que tu equipo puede evaluar, sin comprar más tecnología de la que el trabajo necesita."],
  ["Diagnose", "Diagnosticar"],
  ["Choose one repeated task and define why it is worth improving.", "Elige una tarea repetitiva y define por qué vale la pena mejorarla."],
  ["Connect", "Conectar"],
  ["Use only the approved information and tools the process needs.", "Usa únicamente la información aprobada y las herramientas que el proceso necesita."],
  ["Try the workflow with the team and keep clear human limits.", "Prueba el flujo con el equipo y mantén límites humanos claros."],
  ["Compare the result with the starting point before expanding.", "Compara el resultado con el punto de partida antes de ampliar."],
  ["View how DBX helps", "Ver cómo ayuda DBX"],
  ["People stay in control", "Las personas mantienen el control"],
  ["AI prepares the work. People keep the important decisions.", "La IA prepara el trabajo. Las personas conservan las decisiones importantes."],
  ["The workflow can organize approved information and prepare a next step. Your team retains review, judgment, and responsibility.", "El flujo puede organizar información aprobada y preparar un siguiente paso. Tu equipo conserva la revisión, el criterio y la responsabilidad."],
  ["AI prepares", "La IA prepara"],
  ["Organizes repeatable work", "Organiza el trabajo repetitivo"],
  ["Uses approved business information", "Usa información empresarial aprobada"],
  ["Prepares the next step", "Prepara el siguiente paso"],
  ["Connects tools when technically possible", "Conecta herramientas cuando es técnicamente posible"],
  ["People decide", "Las personas deciden"],
  ["Keep judgment and responsibility", "Conservan el criterio y la responsabilidad"],
  ["Review sensitive or unusual cases", "Revisan casos sensibles o inusuales"],
  ["Communicate with customers", "Se comunican con los clientes"],
  ["Approve important actions", "Aprueban acciones importantes"],
  ["The work affects customers, professionals, money, or important decisions.", "El trabajo afecta a clientes, profesionales, dinero o decisiones importantes."],
  ["Structure intake, document review, research, comparisons, and follow-up while professionals retain judgment.", "Estructura la recepción de solicitudes, la revisión documental, la investigación, las comparaciones y el seguimiento mientras los profesionales conservan su criterio."],
  ["Example: A request arrives conversationally, becomes a structured case, and reaches the right professional with context.", "Ejemplo: Una solicitud llega mediante una conversación, se convierte en un caso estructurado y llega al profesional adecuado con contexto."],
  ["Assist with document-intensive analysis, clause comparison, information organization, and controlled research.", "Apoya el análisis intensivo de documentos, la comparación de cláusulas, la organización de información y la investigación controlada."],
  ["Example: AI prepares a structured analysis while the lawyer reviews the sources, applies legal judgment, and approves the work.", "Ejemplo: La IA prepara un análisis estructurado mientras el abogado revisa las fuentes, aplica su criterio jurídico y aprueba el trabajo."],
  ["Support repeatable intake, reconciliation preparation, document organization, and analytical workflows.", "Apoya la recepción repetible de información, la preparación de conciliaciones, la organización documental y los procesos analíticos."],
  ["Example: Records are classified and exceptions are surfaced before the accountant performs professional review.", "Ejemplo: Los registros se clasifican y las excepciones se señalan antes de la revisión profesional del contador."],
  ["Example: WhatsApp intake captures the request, structures the data, updates the CRM, and routes exceptions to a person.", "Ejemplo: La recepción por WhatsApp captura la solicitud, estructura los datos, actualiza el CRM y dirige las excepciones a una persona."],
  ["Create, review, organize, and learn from repeatable generative content workflows.", "Crea, revisa, organiza y aprende de procesos repetibles de contenido generativo."],
  ["Example: A structured brief guides asset generation, review, reporting, and reuse across a campaign.", "Ejemplo: Un brief estructurado guía la creación, revisión, reporte y reutilización de recursos durante una campaña."],
  ["Make AI knowledge easier to understand while supporting program intake, guidance, and learning workflows.", "Facilita la comprensión de la IA mientras apoya la inscripción, la orientación y los procesos de aprendizaje."],
  ["Example: AprendoIA.com translates complex AI concepts into simple, engaging learning for everyday users.", "Ejemplo: AprendoIA.com convierte conceptos complejos de IA en aprendizaje sencillo y atractivo para usuarios cotidianos."],
  ["Guide users through repeatable applications and requests when documented requirements and suitable APIs are available.", "Guía a los usuarios por solicitudes repetibles cuando existen requisitos documentados y API adecuadas."],
  ["Example: A conversational intake produces a structured application for review and submission through an available system.", "Ejemplo: Una conversación inicial produce una solicitud estructurada para revisión y envío mediante un sistema disponible."],
  ["When technically possible, we connect with CRMs, calendars, support tools, APIs, databases, and older business systems.", "Cuando es técnicamente posible, conectamos CRM, calendarios, herramientas de soporte, API, bases de datos y sistemas empresariales anteriores."],
  ["A concept for a platform intended to make content easier to create, review, organize, and reuse through a repeatable process.", "Un concepto de plataforma para facilitar la creación, revisión, organización y reutilización de contenido mediante un proceso repetible."],
  ["A paused concept for accessible AI education in Colombia. No program or availability is currently being offered.", "Un concepto pausado de educación accesible sobre IA en Colombia. Actualmente no se ofrece un programa ni se anuncia disponibilidad."],
  ["Availability and program details would be announced only after they are confirmed.", "La disponibilidad y los detalles del programa solo se anunciarían después de ser confirmados."],
  ["An exploration to be evaluated with domain professionals who would define the rules and retain final judgment.", "Una exploración que deberá evaluarse con profesionales del área, quienes definirían las reglas y conservarían el criterio final."],
  ["Research into whether guided conversations can help collect information for applications and permits when documented requirements and suitable systems are available.", "Investigación sobre si las conversaciones guiadas pueden ayudar a recopilar información para solicitudes y permisos cuando existan requisitos documentados y sistemas adecuados."],
  ["Package what works so it can be set up and supported for more customers.", "Empaquetar lo que funciona para poder configurarlo y prestarle soporte a más clientes."],
  ["Leads portfolio and operations.", "Lidera el portafolio y las operaciones."],
  ["Leads legal, contracts, and people operations.", "Lidera asuntos jurídicos, contratos y operaciones de personas."],
  ["Leads architecture, product, engineering, and integrations.", "Lidera arquitectura, producto, ingeniería e integraciones."],
  ["Leads solutions, support, and customer delivery.", "Lidera soluciones, soporte y entrega al cliente."],
  ["Leads cloud, platform, security, and resilience.", "Lidera nube, plataforma, seguridad y resiliencia."],
  ["Practical AI use cases for customer operations, professional work, integrations, and repeatable business workflows.", "Casos de uso de IA práctica para operaciones de clientes, trabajo profesional, integraciones y procesos empresariales repetibles."],
  ["Not sure which process to improve first?", "¿No sabes qué proceso mejorar primero?"],
  ["Start with one repeated task, one clear owner, and one result your team can evaluate.", "Empieza con una tarea repetitiva, un responsable claro y un resultado que tu equipo pueda evaluar."],
  ["See how DBX finds a useful starting point, connects the tools you already use, tests the solution, and keeps it useful.", "Conoce cómo DBX encuentra un punto de partida útil, conecta las herramientas que ya usas, prueba la solución y mantiene su utilidad."],
  ["See Examples", "Ver ejemplos"],
  ["What would you like to make easier?", "¿Qué te gustaría facilitar?"],
  ["Tell us what your team repeats today. We will help you identify a clear first step.", "Cuéntanos qué repite hoy tu equipo. Te ayudaremos a identificar un primer paso claro."],
  ["Keep your current tools. Start small. Expand when it works.", "Conserva tus herramientas actuales. Empieza en pequeño. Amplía cuando funcione."],
  ["Explore DBX products and initiatives for conversational operations, legal work, content, education, and knowledge workers.", "Conoce los productos e iniciativas de DBX para operaciones conversacionales, trabajo jurídico, contenido, educación y profesionales del conocimiento."],
  ["DBX Labs builds focused solutions, validates them with domain experts, and productizes the workflows that can be deployed repeatedly and supported responsibly.", "DBX Labs crea soluciones enfocadas, las valida con especialistas del área y convierte en productos los procesos que pueden implementarse de manera repetible y recibir soporte responsable."],
  ["Which product or workflow fits your organization?", "¿Qué producto o proceso se adapta a tu organización?"],
  ["We will clarify readiness, implementation scope, integrations, and the human review required before recommending a path.", "Aclararemos el estado de preparación, el alcance de implementación, las integraciones y la revisión humana necesaria antes de recomendar un camino."],
  ["Status is shown openly: service example, pilot, concept, paused, exploration, or research.", "El estado se muestra claramente: ejemplo de servicio, piloto, concepto, pausado, exploración o investigación."],
  ["DBX Labs turns real, repeatable business needs into practical AI products that can be set up, supported, and improved.", "DBX Labs convierte necesidades empresariales reales y repetibles en productos de IA práctica que pueden configurarse, recibir soporte y mejorar."],
  ["Bring the process owner, sample inputs, expected outputs, and the exceptions that require human judgment.", "Trae al responsable del proceso, ejemplos de entradas, resultados esperados y las excepciones que requieren criterio humano."],
  ["Where repeatable work, knowledge, and customer needs meet", "Donde se unen el trabajo repetible, el conocimiento y las necesidades del cliente"],
  ["DBX focuses on processes with clear inputs, repeatable steps, measurable outputs, and defined moments for professional judgment. These are illustrative examples to evaluate—not claims of completed DBX implementations or guaranteed results.", "DBX se enfoca en procesos con entradas claras, pasos repetibles, resultados medibles y momentos definidos para el criterio profesional. Son ejemplos ilustrativos para evaluar, no afirmaciones de implementaciones completadas por DBX ni resultados garantizados."],
  ["See how a controlled AI workflow could work in your sector", "Conoce cómo podría funcionar un proceso controlado de IA en tu sector"],
  ["Bring the process, common inputs, expected result, and exceptions. We will help map practical next steps.", "Trae el proceso, las entradas comunes, el resultado esperado y las excepciones. Te ayudaremos a definir próximos pasos prácticos."],
  ["Our leadership covers portfolio operations, legal and people operations, product and engineering, customer delivery, cloud, and security. DBX applies that combined perspective to planning, testing, access, operations, and human responsibility.", "Nuestro liderazgo abarca operaciones de portafolio, asuntos jurídicos y de personas, producto e ingeniería, entrega al cliente, nube y seguridad. DBX aplica esa perspectiva conjunta a la planificación, las pruebas, los accesos, las operaciones y la responsabilidad humana."],
  ["We democratize practical AI for small and mid-sized businesses by turning repeatable needs into accessible products and supported implementations.", "Democratizamos la IA práctica para pequeñas y medianas empresas al convertir necesidades repetibles en productos accesibles e implementaciones con soporte."],
  ["We begin with the business process, structure the information, connect the right tools, define human responsibility, and improve the solution with measured evidence.", "Comenzamos con el proceso empresarial, estructuramos la información, conectamos las herramientas adecuadas, definimos la responsabilidad humana y mejoramos la solución con evidencia medida."],
  ["Responsible AI", "IA responsable"],
  ["DBX Solutions home", "Inicio de DBX Solutions"],
  ["Primary navigation", "Navegación principal"],
  ["Toggle navigation", "Abrir o cerrar la navegación"],
  ["Example WhatsApp customer conversation", "Ejemplo de conversación con un cliente por WhatsApp"],
  ["Example WhatsApp customer call screen", "Ejemplo de pantalla de llamada de un cliente por WhatsApp"],
  ["End call", "Finalizar llamada"],
  ["Example iPhone customer call screen", "Ejemplo de pantalla de llamada de un cliente en iPhone"],
  ["Repeatable use cases with people in control.", "Casos de uso repetibles con las personas en control."],
  ["Implementation tied to your systems and operation.", "Implementación conectada con tus sistemas y tu operación."],
  ["Sector workflows—not one-size-fits-all templates.", "Procesos por sector, no plantillas genéricas."],
  ["Experienced leaders across the full product lifecycle.", "Liderazgo con experiencia en todo el ciclo de vida del producto."],
  ["Fragmented customer follow-up flow", "Flujo fragmentado de seguimiento al cliente"],
  ["DBX focuses on outcomes your team and customers can feel—clearer replies, easier follow-up, and less repeat work.", "DBX se enfoca en mejoras que tu equipo y tus clientes pueden percibir: respuestas más claras, seguimiento más sencillo y menos trabajo repetido."],
  ["DBX is especially useful when natural-language requests can become structured inputs, controlled actions, and reviewable outputs.", "DBX es especialmente útil cuando las solicitudes en lenguaje natural pueden convertirse en entradas estructuradas, acciones controladas y resultados revisables."],
  ["DBX combines practical products with hands-on setup and ongoing improvement around how your organization actually works.", "DBX combina productos prácticos con configuración directa y mejora continua según la forma real de trabajar de tu organización."],
  ["Typical outcomes after launch", "Resultados habituales después del lanzamiento"],
  ["DBX Labs productization model", "Modelo de creación de productos de DBX Labs"],
  ["Launch and support", "Lanzamiento y soporte"],
  ["A concept does not become a product because it uses AI. It becomes a product after the workflow, boundaries, evidence, and operating responsibilities are clear.", "Un concepto no se convierte en producto por usar IA. Se convierte en producto cuando el proceso, los límites, la evidencia y las responsabilidades operativas están claros."],
  ["People explain what they need without learning a rigid technical interface.", "Las personas explican lo que necesitan sin aprender una interfaz técnica rígida."],
  ["The workflow validates required information, permitted actions, and known exceptions.", "El proceso valida la información necesaria, las acciones permitidas y las excepciones conocidas."],
  ["AI uses approved sources, APIs, and systems appropriate to the use case.", "La IA utiliza fuentes aprobadas, API y sistemas adecuados para el caso de uso."],
  ["Results follow a defined format and include the context a reviewer needs.", "Los resultados siguen un formato definido e incluyen el contexto que necesita quien revisa."],
  ["Professionals retain review, judgment, and approval when the risk requires it.", "Los profesionales conservan la revisión, el criterio y la aprobación cuando el riesgo lo requiere."],
  ["Quality, exceptions, changes, cost, and residual risk are reviewed after launch.", "La calidad, las excepciones, los cambios, el costo y el riesgo residual se revisan después del lanzamiento."],
  ["Until then, a consultation will separate product access, implementation, variable usage, and ongoing support so the commercial scope is clear.", "Hasta entonces, una consulta separará el acceso al producto, la implementación, el uso variable y el soporte continuo para que el alcance comercial sea claro."],
  ["By submitting this form, you agree that DBX Solutions (DBX Solutions LLC / DBX Solutions SAS) may process your information to respond to your request, as described in our", "Al enviar este formulario, aceptas que DBX Solutions (DBX Solutions LLC / DBX Solutions SAS) procese tu información para responder a tu solicitud, según se describe en nuestra"],
  ["By submitting this form, you agree that DBX Solutions LLC may process your information to respond to your request, as described in our", "Al enviar este formulario, aceptas que DBX Solutions LLC procese tu información para responder a tu solicitud, según se describe en nuestra"],
  ["Footer navigation", "Navegación del pie de página"],
  ["Consultation request", "Solicitud de consulta"],
  ["SMS consent", "Consentimiento para SMS"],
  ["Not provided", "No proporcionado"],
  ["Terms & Conditions", "Términos y Condiciones"],
  ["How DBX Solutions LLC and DBX Solutions SAS handle client and business data in AI implementations, integrations, and ongoing operations.", "Cómo DBX Solutions LLC y DBX Solutions SAS manejan los datos de clientes y empresas en implementaciones de IA, integraciones y operación continua."],
  ["Data handling · Version 2.0 · November 29, 2026", "Manejo de datos · Versión 2.0 · 29 de noviembre de 2026"],
  ["DBX Solutions LLC (United States) and DBX Solutions SAS (Colombia) design client implementations around approved business sources, least-privilege access, and written Data Processing Agreements. For website visitor data, see our Privacy Policy.", "DBX Solutions LLC (Estados Unidos) y DBX Solutions SAS (Colombia) diseñan las implementaciones de clientes en torno a fuentes empresariales aprobadas, acceso de mínimo privilegio y Acuerdos de Tratamiento de Datos por escrito. Para datos de visitantes del sitio web, consulta nuestra Política de Privacidad."],
  ["Roles and contracting entities", "Roles y entidades contratantes"],
  ["Each proposal, contract, and Data Processing Agreement identifies whether DBX Solutions LLC (United States) or DBX Solutions SAS (Colombia) delivers the engagement and whether DBX acts as a data processor under client instructions or as a data controller. Public website browsing and inquiries are governed by our Privacy Policy.", "Cada propuesta, contrato y Acuerdo de Tratamiento de Datos identifica si DBX Solutions LLC (Estados Unidos) o DBX Solutions SAS (Colombia) presta el servicio y si DBX actúa como encargado bajo instrucciones del cliente o como responsable del tratamiento. La navegación pública y las consultas del sitio web se rigen por nuestra Política de Privacidad."],
  ["How client project data is handled", "Cómo se manejan los datos en proyectos de clientes"],
  ["Limiting access to systems, credentials, and data required for each customer flow", "Limitar el acceso a sistemas, credenciales y datos requeridos para cada flujo de atención"],
  ["No general-purpose AI model training: DBX does not use, and verifies provider terms and settings to prohibit using, client prompts, files, or conversations to train general-purpose models", "Sin entrenamiento de modelos de IA de propósito general: DBX no usa, y verifica los términos y ajustes del proveedor para impedir que se usen, instrucciones, archivos o conversaciones de clientes para entrenar modelos de propósito general"],
  ["Documenting authorized tools, processing regions, subprocessor controls, retention, return, and deletion per project agreement and DPA", "Documentar herramientas autorizadas, regiones de procesamiento, controles de subencargados, conservación, devolución y supresión según el acuerdo del proyecto y el DPA"],
  ["Applying international transfer and transmission safeguards across United States and Colombia operations under applicable law", "Aplicar salvaguardas de transferencia y transmisión internacional entre las operaciones de Estados Unidos y Colombia conforme a la ley aplicable"],
  ["Aligning with your privacy policy, SMS terms, and sector-specific requirements (including BAA evaluation for U.S. covered healthcare entities where applicable)", "Alinear la implementación con tu política de privacidad, los términos de SMS y los requisitos sectoriales aplicables (incluida la evaluación de acuerdos BAA para entidades cubiertas de salud en EE. UU. cuando corresponda)"],
  ["Privacy and incident channels", "Canales de privacidad e incidentes"],
  ["Data rights and privacy inquiries are handled at privacidad@dbx-solutions.com. Security incident reports are received at cumplimiento@dbx-solutions.com. Project-specific notice timelines and escalation contacts are documented in the applicable agreement or DPA.", "Las consultas y solicitudes sobre derechos de datos y privacidad se atienden en privacidad@dbx-solutions.com. Los reportes de incidentes de seguridad se reciben en cumplimiento@dbx-solutions.com. Los plazos de notificación y contactos de escalamiento propios de cada proyecto se documentan en el contrato o DPA aplicable."],
  ["How DBX Solutions applies human oversight, no-training commitments, escalation paths, and approved sources in customer-facing AI.", "Cómo DBX Solutions aplica supervisión humana, compromisos de no entrenamiento, rutas de escalamiento y fuentes aprobadas en IA de cara al cliente."],
  ["Responsible AI · Version 2.0 · November 29, 2026", "IA responsable · Versión 2.0 · 29 de noviembre de 2026"],
  ["DBX implements customer-facing AI with clear escalation paths, approved business information, verified no-training safeguards, and human review—not unconstrained automation.", "DBX implementa IA de cara al cliente con rutas claras de escalamiento, información empresarial aprobada, garantías verificadas de no entrenamiento y revisión humana, no automatización sin control."],
  ["Accuracy and clarity over speed alone, recognizing that AI outputs may contain errors, omissions, or bias", "Precisión y claridad por encima de la sola velocidad, reconociendo que las salidas de IA pueden contener errores, omisiones o sesgos"],
  ["Mandatory human review and final decision whenever an output may materially affect an individual", "Revisión humana obligatoria y decisión final a cargo de una persona autorizada siempre que una salida pueda afectar de manera importante a un individuo"],
  ["Clear scope boundaries and documented escalation triggers for sensitive, uncertain, or high-stakes requests", "Límites claros de alcance y disparadores de escalamiento documentados para solicitudes sensibles, inciertas o de alto impacto"],
  ["No general-purpose model training on client data—verified contractually and in provider settings before sending data", "Sin entrenamiento de modelos de propósito general con datos de clientes, verificado en contrato y en la configuración del proveedor antes de enviar información"],
  ["Privacy-by-design, data minimization, and prior impact assessment where high risk applies, including Colombia SIC External Circular 002 of 2024 and applicable U.S. rules", "Privacidad desde el diseño, minimización de datos y evaluación de impacto previa cuando exista alto riesgo, incluida la Circular Externa 002 de 2024 de la SIC en Colombia y las normas aplicables en EE. UU."],
  ["Continuous improvement based on reviewed customer interactions and approved business sources", "Mejora continua basada en interacciones revisadas con clientes y fuentes empresariales aprobadas"],
  ["For healthcare, financial services, legal, insurance, and other regulated contexts, AI supports communication and operational efficiency. It does not replace professional advice, compliance review, clinical judgment, legal judgment, or required human oversight.", "En salud, finanzas, legal, seguros y otros contextos regulados, la IA apoya la comunicación y la eficiencia operativa. No reemplaza la asesoría profesional, la revisión de cumplimiento, el criterio clínico o legal ni la supervisión humana requerida."],
  ["Published DBX Solutions security and legal baseline alongside planned compliance readiness items—no unverified certification claims.", "Línea base publicada de seguridad y documentos legales de DBX Solutions junto con iniciativas planificadas de cumplimiento, sin declarar certificaciones no obtenidas."],
  ["Security and compliance · Updated November 29, 2026", "Seguridad y cumplimiento · Actualizado el 29 de noviembre de 2026"],
  ["DBX separates controls and legal documentation already published from readiness work still in progress. We do not claim completed certifications unless formally obtained and published.", "DBX separa los controles y la documentación legal ya publicados del trabajo de preparación aún en curso. No declaramos certificaciones completadas salvo obtención y publicación formal."],
  ["Published and active baseline", "Línea base publicada y activa"],
  ["Binational Privacy Policy, Terms & Conditions, and SMS Terms (Version 2.0, United States and Colombia)", "Política de Privacidad, Términos y Condiciones y Términos de SMS binacionales (Versión 2.0, Estados Unidos y Colombia)"],
  ["Published Data Handling Notice and Responsible AI Policy", "Aviso de Manejo de Datos y Política de IA Responsable publicados"],
  ["Strict Content Security Policy without inline scripts on the production site, plus self-hosted web fonts", "Política de Seguridad de Contenidos (CSP) estricta sin scripts en línea en el sitio de producción, además de fuentes web alojadas localmente"],
  ["Consent-gated optional Intercom chat and privacy preference controls across all pages", "Chat opcional de Intercom condicionado al consentimiento y controles de preferencias de privacidad en todas las páginas"],
  ["Public security disclosure policy (/.well-known/security.txt) and dedicated compliance channels (privacidad@dbx-solutions.com and cumplimiento@dbx-solutions.com)", "Política pública de divulgación de seguridad (/.well-known/security.txt) y canales dedicados de cumplimiento (privacidad@dbx-solutions.com y cumplimiento@dbx-solutions.com)"],
  ["Planned / In progress", "Planificado / En curso"],
  ["Compliance and readiness initiatives", "Iniciativas de cumplimiento y preparación"],
  ["Standardized Data Processing Agreement templates and subprocessor register", "Plantillas estandarizadas de Acuerdo de Tratamiento de Datos y registro de subencargados"],
  ["Formal retention schedule audits and incident-response tabletop exercises", "Auditorías formales de plazos de conservación y ejercicios de mesa de respuesta a incidentes"],
  ["Vendor security review program", "Programa de revisión de seguridad de proveedores"],
  ["Certifications listed here are planned readiness items only. DBX Solutions does not claim completed certification unless formally obtained and published.", "Las certificaciones listadas son únicamente iniciativas planificadas de preparación. DBX Solutions no declara certificación completada salvo obtención y publicación formal."],
  ["Enter a valid mobile number to authorize SMS messages.", "Ingresa un número de teléfono móvil válido para autorizar mensajes SMS."],
  ["Consent prepared (UTC)", "Consentimiento preparado (UTC)"],
  ["Accepted notice", "Aviso aceptado"],
  ["Privacy authorization", "Autorización de datos personales"],
  ["Florida, USA · Reg.", "Florida, EE. UU. · Registro"],
  ["Colombia · NIT", "Colombia · NIT"],
  ["Essential site features work without optional cookies. Optional chat loads only with your consent. See our", "Las funciones esenciales del sitio operan sin cookies opcionales. El chat opcional se carga únicamente con tu consentimiento. Consulta nuestra"],
  ["Global Privacy Control (GPC) signal detected — optional tools are off by default.", "Señal Global Privacy Control (GPC) detectada: las herramientas opcionales están desactivadas por defecto."]
]

const localeCatalogs = {
  es: esEntries,
  pt: ptEntries
}

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function buildLocaleEngine(entries) {
  const map = new Map(entries)
  const pattern = new RegExp(
    [...map.keys()].sort((a, b) => b.length - a.length).map(escapeRegExp).join('|'),
    'g'
  )
  return { map, pattern }
}

const localeEngines = Object.fromEntries(
  Object.entries(localeCatalogs).map(([code, entries]) => [code, buildLocaleEngine(entries)])
)

export function getHtmlLang(locale = getLocale()) {
  return htmlLang[locale] || locale
}

export function getLocale() {
  try {
    const stored = localStorage.getItem(storageKey)
    return supportedLocales.includes(stored) ? stored : defaultLocale
  } catch {
    return defaultLocale
  }
}

export function setLocale(locale) {
  if (!supportedLocales.includes(locale)) return
  try {
    localStorage.setItem(storageKey, locale)
  } catch {
    // Ignore storage restrictions in strict browser privacy modes.
  }
}

const PROTECTED_BRANDS = ['DBX Solutions LLC', 'DBX Solutions SAS', 'DBX Solutions']

export function translateText(value, locale = getLocale()) {
  if (locale === defaultLocale || !value) return value
  const engine = localeEngines[locale]
  if (!engine) return value
  if (engine.map.has(value)) return engine.map.get(value)
  let protectedValue = value
  const tokens = []
  PROTECTED_BRANDS.forEach((brand, idx) => {
    if (!protectedValue.includes(brand)) return
    const token = `\uE000DBX_BRAND_${idx}\uE001`
    tokens.push([token, brand])
    protectedValue = protectedValue.split(brand).join(token)
  })
  let translated = protectedValue.replace(engine.pattern, (match) => engine.map.get(match) || match)
  tokens.forEach(([token, brand]) => {
    translated = translated.split(token).join(brand)
  })
  return translated
}

export function translateHtml(html, locale = getLocale()) {
  if (locale === defaultLocale || !html) return html
  if (typeof document === 'undefined') return translateText(html, locale)

  const template = document.createElement('template')
  template.innerHTML = html
  const walker = document.createTreeWalker(template.content, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode()
  while (node) {
    if (!node.parentElement?.closest('[data-no-translate]')) {
      node.nodeValue = translateText(node.nodeValue, locale)
    }
    node = walker.nextNode()
  }

  const translatableAttributes = ['aria-label', 'alt', 'placeholder', 'title']
  template.content.querySelectorAll('*').forEach((element) => {
    if (element.closest('[data-no-translate]')) return
    translatableAttributes.forEach((attribute) => {
      if (!element.hasAttribute(attribute)) return
      element.setAttribute(attribute, translateText(element.getAttribute(attribute), locale))
    })
  })

  return template.innerHTML
}

export function renderLangToggle(locale = getLocale()) {
  return `
    <div class="lang-toggle" role="group" aria-label="Language">
      ${supportedLocales
        .map((code) => {
          const meta = localeMeta[code] || { label: code.toUpperCase(), short: code.toUpperCase() }
          return `<button class="lang-toggle-btn${locale === code ? ' active' : ''}" data-locale="${code}" type="button" aria-label="${meta.label}" title="${meta.label}">
            <span class="lang-flag">${flagSvgs[code] || ''}</span>
            <span class="sr-only">${meta.label}</span>
          </button>`
        })
        .join('')}
    </div>
  `
}

export function bindLocaleToggle(pageKey, mountPage, onChange) {
  document.querySelectorAll('.lang-toggle-btn').forEach((button) => {
    button.addEventListener('click', (event) => {
      const locale = event.currentTarget.dataset.locale
      if (!locale || !supportedLocales.includes(locale)) return
      const previousLocale = getLocale()
      setLocale(locale)
      onChange?.({ from: previousLocale, to: locale })
      mountPage(pageKey)
    })
  })
}
