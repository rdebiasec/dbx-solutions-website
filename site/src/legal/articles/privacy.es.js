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

export default function privacyEs() {
  const termsHref = href('terms-of-service/')
  const smsHref = href('sms-terms/')
  const dataHref = href('data-handling-notice/')

  return `
    <h1>Política de Privacidad y Tratamiento de Datos Personales</h1>
    <p class="legal-effective"><strong>Fecha de vigencia: ${getLegalEffectiveDate('es')} · Versión ${LEGAL_VERSION}</strong></p>
    <p>Esta política explica cómo se trata la información personal relacionada con el sitio web de DBX Solutions, las solicitudes comerciales y las relaciones de consultoría, implementación, configuración y automatización de plataformas con inteligencia artificial empresarial.</p>

    <h2>1. Identificación del responsable</h2>
    <p><strong>${COMPANY_LEGAL_NAME}</strong> opera <a href="${SITE_URL}">${SITE_URL}/</a> y actúa como responsable de los datos personales recopilados mediante el sitio web. Es una sociedad de responsabilidad limitada constituida en el estado de Florida, Estados Unidos, con registro <strong>${COMPANY_US_REG}</strong> y dirección principal en ${COMPANY_US_ADDRESS}. Sus canales de contacto son <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> y <a href="tel:+13212874509">${CONTACT_PHONE_DISPLAY}</a>.</p>
    <p><strong>${COMPANY_CO_LEGAL_NAME}</strong>, identificada con NIT <strong>${COMPANY_CO_NIT}</strong>, es la entidad colombiana de DBX Solutions, con domicilio y dirección de notificaciones en ${COMPANY_CO_ADDRESS}. Sus canales comerciales son <a href="mailto:${COMPANY_CO_EMAIL}">${COMPANY_CO_EMAIL}</a> y <a href="tel:+573182923538">${COMPANY_CO_PHONE_DISPLAY}</a>.</p>
    <p>La entidad de DBX que decide las finalidades y los medios del tratamiento actúa como <strong>responsable</strong>. Cuando trata datos personales por cuenta de un cliente empresarial y siguiendo sus instrucciones documentadas, actúa como <strong>encargada</strong> conforme al contrato y al acuerdo de tratamiento de datos (DPA) aplicables.</p>

    <h2>2. Alcance y territorio</h2>
    <p>Esta política comprende la navegación en <a href="${SITE_URL}">${SITE_URL}/</a>, las personas que nos contactan y los contactos de clientes y proveedores. El sitio ofrece información sobre nuestros servicios, facilita el contacto y permite coordinar citas. Para los datos tratados dentro de un proyecto contratado se aplican, además, los avisos y acuerdos específicos del servicio, incluido el <a href="${dataHref}">Aviso sobre manejo de datos</a>.</p>
    <p>DBX Solutions desarrolla operaciones en <strong>Estados Unidos</strong> y <strong>Colombia</strong>. En la estructura comercial habitual, ${COMPANY_CO_LEGAL_NAME} gestiona la contratación y facturación de su operación colombiana y ${COMPANY_LEGAL_NAME} documenta sus negocios con clientes en Estados Unidos. Cada propuesta, orden de servicio o contrato identifica a la entidad prestadora y determina el rol de cada parte respecto de los datos.</p>
    <p>Los requisitos de Colombia (incluyendo la Ley 1581 de 2012 y sus normas reglamentarias), las leyes federales de Estados Unidos y las leyes estatales (incluidas las de Florida y otros estados cuando resulten aplicables) rigen según las operaciones, las personas o datos cubiertos y los umbrales legales de cada norma. El registro de la LLC en Florida no activa por sí solo todas las leyes estatales estadounidenses, pero las personas conservan en todo momento los derechos imperativos de la jurisdicción que les resulte aplicable.</p>

    <h2>3. Información personal recopilada</h2>
    <p>Podemos recopilar o recibir las siguientes categorías de información:</p>
    <ul>
      <li><strong>Formularios y contacto directo:</strong> nombre, empresa, correo electrónico de trabajo, teléfono o WhatsApp, tareas o motivo de la consulta y el contenido de su mensaje. Los formularios del sitio preparan un mensaje de correo electrónico en la aplicación del usuario (<code>mailto:</code>) para enviarlo a DBX y no almacenan envíos en una base de datos propia del sitio web; la recepción ocurre únicamente cuando usted decide enviar dicho correo o escribirnos por nuestros canales habilitados.</li>
      <li><strong>Agenda, chat y SMS:</strong> el sitio enlaza a Google Calendar para agendar citas, ofrece chat mediante Intercom (cargado únicamente cuando el usuario autoriza herramientas opcionales en el aviso de privacidad) e incluye en los formularios del sitio (página de inicio y página de contacto) una casilla separada y opcional para consentir mensajes SMS cuya preferencia se incluye en la solicitud preparada.</li>
      <li><strong>Relaciones empresariales:</strong> datos de representantes legales, contactos comerciales, técnicos, de soporte y de facturación en el marco de propuestas o contratos.</li>
      <li><strong>Datos técnicos y de navegación:</strong> según el canal y sus preferencias de consentimiento, dirección IP, tipo de dispositivo, navegador, páginas visitadas, fecha y eventos de seguridad necesarios para operar y proteger el sitio.</li>
    </ul>
    <p>El sitio web no procesa pagos en línea ni crea cuentas de usuario.</p>

    <h2>4. Fuentes de los datos</h2>
    <p>Los datos pueden proceder directamente de la persona que se comunica con DBX, de la organización a la que representa, de un cliente empresarial que los entrega bajo instrucciones documentadas o de los sistemas y canales conectados a un servicio contratado. DBX basa su contacto comercial en fuentes propias y <strong>no compra, alquila ni utiliza listas de terceros</strong> para prospección comercial. Cuando un servicio requiera integrar otras fuentes de datos, se verifican previamente su origen, la finalidad permitida y las condiciones de uso.</p>

    <h2>5. Finalidades del tratamiento</h2>
    <p>Tratamos la información personal para:</p>
    <ul>
      <li>atender consultas, agendar reuniones y evaluar el alcance de proyectos;</li>
      <li>preparar propuestas, gestionar relaciones contractuales y prestar soporte técnico y operativo;</li>
      <li>enviar comunicaciones de servicio, recordatorios de citas o respuestas por correo electrónico, WhatsApp o SMS, separando claramente la atención y soporte de cualquier comunicación promocional;</li>
      <li>administrar y proteger la seguridad, disponibilidad e integridad del sitio web;</li>
      <li>cumplir obligaciones legales, contables, tributarias y atender o defender reclamaciones.</li>
    </ul>
    <p>Cuando una finalidad opcional requiera autorización o elección diferenciada, se solicitará por separado. Antes de usar información personal para una finalidad nueva y distinta, se informará a la persona y se obtendrá la autorización que corresponda.</p>

    <h2>6. Autorizaciones y fundamentos</h2>
    <p><strong>Colombia:</strong> cuando sea exigible conforme a la Ley 1581 de 2012 y el Decreto 1074 de 2015, el tratamiento requiere autorización previa, expresa e informada del titular, conservable para consulta posterior, salvo las excepciones legales (como mandato legal o requerimiento de autoridad competente). La simple navegación por el sitio no equivale a autorización general para publicidad, tratamiento de datos sensibles ni entrenamiento de modelos de IA.</p>
    <p><strong>Comunicaciones comerciales y mensajería:</strong> en Colombia se respetan los canales autorizados, horarios, restricciones de la Ley 2300 de 2023 y exclusiones del Registro de Números Excluidos (RNE) cuando procedan. En Estados Unidos se observan los avisos y consentimientos exigibles bajo CAN-SPAM, la Telephone Consumer Protection Act (TCPA), la Florida Telephone Solicitation Act (FTSA, Fla. Stat. § 501.059) y la E-SIGN Act, incluido el consentimiento previo expreso por escrito y separado para mensajes SMS automatizados. En los mensajes SMS puede cancelar en cualquier momento respondiendo <strong>STOP</strong> o pedir asistencia respondiendo <strong>HELP</strong> (ver <a href="${smsHref}">Términos de SMS</a>).</p>

    <h2>7. Datos sensibles y de protección especial</h2>
    <p>Los formularios públicos de DBX están destinados a consultas comerciales. Evite enviar por estos canales historias clínicas, datos biométricos, información financiera personal u otros datos sensibles o reservados.</p>
    <p>Si un proyecto empresarial requiere tratar datos sensibles, DBX y el cliente verifican previamente su necesidad, finalidad, base legal o autorización explícita y las medidas sectoriales y de seguridad aplicables (incluida la evaluación de HIPAA y acuerdos BAA cuando intervenga una entidad cubierta en EE. UU.). En Colombia, cuando se solicite autorización para datos sensibles, se informará expresamente qué dato es sensible, su finalidad y el <strong>carácter facultativo</strong> de la respuesta; ninguna actividad se condicionará al suministro de datos sensibles. En Estados Unidos se aplican los consentimientos, limitaciones de uso y derechos previstos por la normativa estatal o federal pertinente.</p>

    <h2>8. Datos de clientes empresariales</h2>
    <p>Una implementación puede conectar canales de mensajería (como WhatsApp), CRM, calendarios o herramientas de soporte que contengan información de personas vinculadas al cliente. Antes de habilitar cualquier integración, el acuerdo del proyecto identifica la entidad prestadora, los roles de responsable y encargado, las instrucciones permitidas, los accesos requeridos, las ubicaciones de tratamiento y las reglas sobre conversaciones, copias y exportaciones.</p>
    <p>Cuando DBX trata datos exclusivamente por instrucciones de un cliente, actúa como encargada conforme al contrato y al DPA. Si una persona titular presenta una solicitud respecto de datos cuyo responsable es un cliente de DBX, remitiremos la solicitud al cliente cuando proceda y colaboraremos en su atención sin perjuicio de las obligaciones legales propias.</p>

    <h2>9. Tratamiento mediante inteligencia artificial</h2>
    <p>En proyectos de automatización, las herramientas de IA pueden clasificar o resumir información y proponer recomendaciones dentro del alcance acordado, usando instrucciones, extractos de conversaciones, archivos de trabajo o fuentes autorizadas por el cliente. Para cada proyecto se documentan el proveedor, la cuenta, las entradas autorizadas, los accesos, la ubicación de procesamiento y la conservación.</p>
    <p>Según el caso, las soluciones pueden operar mediante API empresariales, plataformas externas bajo cuenta del cliente o configuraciones dedicadas, delimitando por separado entradas, resultados, registros, historial y entornos de prueba y verificando el rol de cada proveedor antes de transmitir datos.</p>
    <p><strong>Compromiso de no entrenamiento:</strong> DBX no usa ni permite que sus proveedores usen datos de clientes —incluidas sus instrucciones, archivos y conversaciones— para entrenar, ajustar o mejorar modelos de IA de propósito general. Antes de enviar datos a un proveedor de IA, DBX verifica sus condiciones y la configuración contratada para asegurar esta exclusión; si no puede verificarse, los datos no se envían a esa herramienta.</p>
    <p><strong>Supervisión humana:</strong> cuando una decisión pueda afectar de manera importante a una persona, una persona autorizada revisará el caso y tomará la decisión final. En cada implementación se definen los criterios de escalamiento, la revisión humana y las evaluaciones de impacto y privacidad desde el diseño aplicables (incluida la Circular Externa 002 de 2024 de la SIC en Colombia).</p>

    <h2>10. Proveedores y destinatarios</h2>
    <p>El sitio enlaza a <strong>Google Calendar</strong> para agendar citas y, únicamente con su autorización en el control de privacidad, carga <strong>Intercom</strong> para el chat en línea. Las fuentes tipográficas del sitio se sirven localmente desde nuestro propio dominio. Según la función o proyecto, pueden intervenir proveedores de alojamiento, correo, mensajería, almacenamiento o inteligencia artificial, cuyos roles y obligaciones de confidencialidad, seguridad, asistencia en derechos, aviso de incidentes y supresión se regulan contractualmente.</p>
    <p><strong>DBX Solutions no vende información personal</strong> ni comparte información móvil con terceros o afiliados para sus propios fines de marketing o promoción. El uso de herramientas operativas del sitio (como el chat) tiene una finalidad distinta de la publicidad dirigida. También podemos comunicar información cuando lo exija una autoridad competente, para proteger derechos legítimos o en una reorganización societaria con las salvaguardas aplicables. Cualquier comunicación entre ${COMPANY_LEGAL_NAME} y ${COMPANY_CO_LEGAL_NAME} requiere una finalidad legítima y base legal válida.</p>

    <h2>11. Transferencias y transmisiones internacionales</h2>
    <p>Cuando un receptor decide sus propios fines actúa como otro responsable (transferencia); cuando trata datos únicamente por instrucciones de DBX o del cliente actúa como encargado (transmisión).</p>
    <p>En Colombia, conforme al artículo 26 de la Ley 1581 de 2012, los artículos 2.2.2.25.5.1 y 2.2.2.25.5.2 del Decreto 1074 de 2015 y el Título V de la Circular Única de la SIC, toda transferencia internacional exige verificar un país con nivel adecuado de protección (Estados Unidos figura en el listado de países adecuados de la SIC) o aplicar una excepción legal o mecanismo válido. Toda transmisión internacional a un encargado se documenta mediante contrato que precise alcance, instrucciones, finalidades, seguridad, confidencialidad y control de subencargados.</p>
    <p>La infraestructura principal del sitio y de nuestros proveedores tecnológicos opera principalmente en Estados Unidos, con soporte remoto coordinado desde Estados Unidos y Colombia según la operación, aplicando salvaguardas contractuales y técnicas proporcionales.</p>

    <h2>12. Almacenamiento y conservación</h2>
    <p>Conservamos la información personal únicamente durante el tiempo razonablemente necesario para cumplir la finalidad informada, atender la relación comercial o contractual, cumplir obligaciones legales y tributarias y atender o defender reclamaciones. Cumplida la finalidad, los datos se eliminan de forma segura o se anonimizan, salvo deber legal de conservación o una orden de preservación aplicable. Tras una solicitud de baja en comunicaciones comerciales, podemos conservar el registro mínimo necesario para respetar esa exclusión. La devolución y eliminación de datos de clientes empresariales se ajustan además al contrato y al DPA de cada proyecto.</p>

    <h2>13. Seguridad de la información</h2>
    <p>Implementamos medidas administrativas, técnicas y organizativas proporcionales al riesgo y a la sensibilidad de la información para protegerla frente a acceso no autorizado, pérdida, alteración o divulgación indebida. Los controles específicos de cada proyecto se acuerdan por escrito en el contrato o DPA correspondiente. Ningún método de transmisión por Internet o almacenamiento electrónico es completamente infalible, por lo que no podemos garantizar seguridad absoluta.</p>

    <h2>14. Derechos de los titulares</h2>
    <p><strong>Colombia (Ley 1581 de 2012):</strong> usted tiene derecho a conocer, actualizar y rectificar sus datos personales; solicitar prueba de la autorización otorgada cuando proceda; ser informado sobre el uso dado a sus datos; acceder gratuitamente a ellos en los términos legales; revocar la autorización y/o solicitar la supresión cuando proceda; y presentar quejas ante la <strong>Superintendencia de Industria y Comercio (SIC)</strong> (<a href="https://www.sic.gov.co" target="_blank" rel="noopener noreferrer">www.sic.gov.co</a>) una vez agotado el trámite de consulta o reclamo ante el responsable o encargado.</p>
    <p><strong>Estados Unidos (Florida y leyes estatales aplicables):</strong> el domicilio de ${COMPANY_LEGAL_NAME} en Florida no activa por sí solo todas las leyes estatales de privacidad (por ejemplo, la <em>Florida Digital Bill of Rights</em>, Fla. Stat. §§ 501.701–.722, establece umbrales específicos de aplicabilidad). Cuando una ley estatal estadounidense resulte aplicable a su relación con DBX —como la <em>California Consumer Privacy Act</em> (CCPA/CPRA) u otra ley estatal equivalente—, usted podrá ejercer los derechos reconocidos en dicha norma, incluidos acceso, copia, corrección, eliminación, exclusión de venta o intercambio publicitario (incluidas señales válidas como GPC cuando apliquen), limitación de usos sensibles cuando proceda, no discriminación y el derecho de apelación previsto por la ley estatal correspondiente.</p>

    <h2>15. Consultas y reclamaciones</h2>
    <p>Para ejercer sus derechos de acceso, corrección, eliminación, revocatoria u otros, envíenos su solicitud describiendo claramente lo solicitado e indicando un medio de respuesta a través de los canales del apartado 21. Solo pediremos la verificación de identidad o representación estrictamente necesaria.</p>
    <p><strong>Procedimiento en Colombia (Ley 1581 de 2012):</strong></p>
    <ul>
      <li><strong>Consultas:</strong> se atienden en un plazo máximo de <strong>diez (10) días hábiles</strong> contados desde la fecha de recibo. Si no es posible responder en ese plazo, informaremos antes del vencimiento los motivos de la demora y la nueva fecha de respuesta, que no superará los <strong>cinco (5) días hábiles</strong> adicionales.</li>
      <li><strong>Reclamos:</strong> deben incluir la identificación del titular, la descripción de los hechos, la dirección de respuesta y los documentos de soporte. Si el reclamo está incompleto, requeriremos al interesado dentro de los <strong>cinco (5) días</strong> siguientes al recibo para subsanar las fallas; transcurridos <strong>dos (2) meses</strong> sin subsanación se entenderá desistido. Si quien recibe no es competente, lo trasladará en un máximo de <strong>dos (2) días hábiles</strong> informando al interesado. Recibido el reclamo completo, se incluirá la leyenda <em>«reclamo en trámite»</em> y su motivo dentro de los <strong>dos (2) días hábiles</strong> siguientes hasta su decisión. El reclamo completo se responderá en un máximo de <strong>quince (15) días hábiles</strong> contados desde el día siguiente a su recibo, prorrogables hasta por <strong>ocho (8) días hábiles</strong> adicionales informando previamente los motivos y la nueva fecha.</li>
    </ul>
    <p><strong>Procedimiento en Estados Unidos:</strong> aplicaremos los plazos, mecanismos de verificación, reglas para representantes autorizados, prórrogas y procedimientos de apelación exigidos por la ley estatal aplicable (por ejemplo, bajo CCPA cuando aplique: acuse en 10 días hábiles, respuesta en 45 días calendario con prórroga permitida previo aviso, y ejecución de exclusiones o limitaciones en hasta 15 días hábiles).</p>

    <h2>16. Revocatoria y supresión</h2>
    <p>En Colombia puede revocar su autorización y solicitar la supresión de sus datos cuando no exista un deber legal o contractual que impida eliminarlos. Para comunicaciones comerciales ofrecemos mecanismos directos de baja en cada canal y conservamos solo el registro mínimo necesario para respetar su preferencia. En SMS puede darse de baja respondiendo <strong>STOP</strong>, y se respetarán otros medios razonables de revocación reconocidos por la ley aplicable. Las decisiones sobre supresión se informan al solicitante y se comunican a los encargados pertinentes cuando proceda.</p>

    <h2>17. Cookies y tecnologías de seguimiento</h2>
    <p>La página de inicio opera únicamente con funciones esenciales (como recordar el idioma elegido en su navegador) y no carga scripts de chat ni de publicidad de terceros. Las páginas internas y legales ofrecen un control de preferencias de privacidad (<em>Opciones de privacidad</em>) que permite elegir entre mantener únicamente las funciones esenciales del sitio o autorizar herramientas opcionales como el chat de Intercom y la medición anónima de uso; sin su autorización opcional, Intercom no se carga. Usted puede modificar sus preferencias en cualquier momento desde el control del sitio o desde la configuración de su navegador. Nuestro control de privacidad detecta y respeta automáticamente la señal Global Privacy Control (GPC) del navegador manteniendo desactivadas las herramientas opcionales por defecto y, respecto de Do Not Track (DNT), aclaramos que el sitio no realiza seguimiento publicitario entre sitios de terceros.</p>

    <h2>18. Gestión de incidentes</h2>
    <p>Ante un incidente de seguridad que comprometa datos personales, DBX evalúa y contiene el evento, conserva la evidencia técnica y coordina las notificaciones a clientes, personas afectadas y autoridades conforme a la ley y al rol de cada entidad. En proyectos por cuenta de clientes se cumplen además el canal y los plazos acordados en el contrato o DPA. El canal habilitado para reportes de incidentes de seguridad es <a href="mailto:${COMPLIANCE_EMAIL}">${COMPLIANCE_EMAIL}</a>.</p>
    <ul>
      <li><strong>Colombia:</strong> los incidentes de seguridad reportables se notifican a la Superintendencia de Industria y Comercio (SIC) dentro de los <strong>quince (15) días hábiles</strong> siguientes a la detección y puesta en conocimiento del área o persona encargada, a través del RNBD (cuando sea exigible conforme al Decreto 090 de 2018) o del módulo dispuesto por la SIC.</li>
      <li><strong>Florida y Estados Unidos:</strong> cuando ocurra una brecha de seguridad cubierta por la <em>Florida Information Protection Act</em> (FIPA, Fla. Stat. § 501.171) u otra ley estatal aplicable, ${COMPANY_LEGAL_NAME} y sus agentes coordinarán las notificaciones exigibles dentro de los plazos legales —incluyendo el aviso a residentes de Florida afectados en un plazo general no mayor a <strong>treinta (30) días</strong> desde la determinación, la notificación al Departamento de Asuntos Legales de Florida cuando se alcance el umbral legal de 500 personas afectadas y la notificación de terceros agentes a la entidad cubierta dentro de <strong>diez (10) días</strong>— conforme al rol aplicable y las excepciones legales.</li>
    </ul>

    <h2>19. Privacidad de menores</h2>
    <p>Este sitio web y los servicios de DBX están dirigidos a empresas y no a menores de edad. No recopilamos intencionalmente información personal de menores de 13 años conforme a la <em>Children's Online Privacy Protection Act</em> (COPPA, 15 U.S.C. §§ 6501–6506 y 16 C.F.R. parte 312) ni de menores sin autorización legal. En Colombia, cualquier tratamiento excepcional que involucre datos de niños, niñas o adolescentes exige respetar su interés superior y derechos fundamentales, obtener autorización de su representante legal y escuchar al menor según su madurez. Si usted considera que un menor ha proporcionado datos personales a través del sitio, contáctenos para proceder a su verificación y eliminación.</p>

    <h2>20. Cambios de la política</h2>
    <p>Esta política entra en vigor en la fecha publicada en el encabezado, junto con su número de versión. Cuando realicemos cambios sustanciales actualizaremos la fecha de vigencia y lo comunicaremos por los medios correspondientes conforme a la ley aplicable. Si un cambio implica una finalidad nueva que requiera autorización adicional, la obtendremos antes de aplicar dicho tratamiento.</p>

    <h2>21. Canales de contacto y ejercicio de derechos</h2>
    <p>Las consultas, reclamos, solicitudes de ejercicio de derechos y revocatorias son atendidas por el área de <strong>Cumplimiento</strong> a través del correo dedicado <a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a>. Los reportes de incidentes de seguridad se reciben en <a href="mailto:${COMPLIANCE_EMAIL}">${COMPLIANCE_EMAIL}</a>. Nuestro horario operativo de atención es de lunes a viernes de 8:00 a. m. a 5:00 p. m. (hora de Colombia / EST), sin que dicho horario modifique o suspenda los plazos legales aplicables.</p>
    <p>En Colombia, una vez agotado el trámite de consulta o reclamo ante DBX, usted puede acudir ante la Superintendencia de Industria y Comercio (<a href="https://www.sic.gov.co" target="_blank" rel="noopener noreferrer">www.sic.gov.co</a>). Consulte también nuestros <a href="${termsHref}">Términos y Condiciones</a> y <a href="${smsHref}">Términos de SMS</a>.</p>
    ${legalContactBlockHtml('es')}
  `
}
