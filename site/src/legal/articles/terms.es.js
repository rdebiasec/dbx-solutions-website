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

export default function termsEs() {
  const privacyHref = href('privacy-policy/')
  const smsTermsHref = href('sms-terms/')
  const dataHref = href('data-handling-notice/')

  return `
    <h1>Términos y Condiciones de Uso del Sitio Web y Prestación de Servicios</h1>
    <p class="legal-effective"><strong>Fecha de vigencia: ${getLegalEffectiveDate('es')} · Versión ${LEGAL_VERSION}</strong></p>
    <p>Estos Términos y Condiciones regulan el uso del sitio web de DBX Solutions y describen cómo se solicitan sus servicios empresariales. Cada propuesta, orden de servicio o contrato aprobado identifica al prestador y establece las condiciones particulares del proyecto.</p>

    <h2>1. Identificación de la sociedad</h2>
    <p><strong>${COMPANY_LEGAL_NAME}</strong> opera el sitio <a href="${SITE_URL}">${SITE_URL}/</a>. Es una sociedad de responsabilidad limitada constituida en el estado de Florida, Estados Unidos, con registro <strong>${COMPANY_US_REG}</strong> y dirección principal en ${COMPANY_US_ADDRESS}.</p>
    <p><strong>${COMPANY_CO_LEGAL_NAME}</strong>, identificada con NIT <strong>${COMPANY_CO_NIT}</strong>, es la entidad colombiana de DBX Solutions, con domicilio en ${COMPANY_CO_ADDRESS}.</p>
    <p>Para la prestación de servicios, la estructura comercial prevé que ${COMPANY_CO_LEGAL_NAME} contrate y facture su operación colombiana, y que ${COMPANY_LEGAL_NAME} documente sus negocios con clientes en Estados Unidos. La propuesta, orden de servicio o contrato indicará en cada caso qué entidad presta, contrata y factura.</p>

    <h2>2. Objeto y ámbito de aplicación</h2>
    <p>Estos términos regulan el acceso a los contenidos públicos, el contacto y la solicitud de citas en el sitio web de DBX Solutions, dirigido principalmente a empresas, incluidas pequeñas y medianas empresas. Se aplican a visitantes, interesados, representantes de clientes empresariales, proveedores y demás personas que utilicen el sitio. Se preservan en todo momento los derechos imperativos que la ley reconozca a cualquier usuario que tenga la condición de consumidor.</p>
    <p>Enviar un formulario, escribir a DBX o agendar una cita en Google Calendar inicia una conversación comercial. Los servicios se contratan por separado mediante una propuesta u orden aceptada o un acuerdo escrito que identifica la entidad prestadora y facturadora y fija el alcance, el precio cuando corresponda y las condiciones particulares.</p>
    <p>El contrato principal y sus órdenes regulan alcance, entregables y precio conforme a la prelación pactada. El acuerdo de tratamiento de datos (DPA) rige el tratamiento por cuenta de la otra parte y el acuerdo de confidencialidad (NDA) rige la información reservada en su ámbito. Estos instrumentos se interpretarán conjuntamente respetando la ley imperativa y los derechos del consumidor.</p>

    <h2>3. Definiciones</h2>
    <ul>
      <li><strong>«Sitio»:</strong> las páginas y funciones del dominio <a href="${SITE_URL}">${SITE_URL}/</a>.</li>
      <li><strong>«Usuario»:</strong> quien navega o usa una función del Sitio.</li>
      <li><strong>«Cliente»:</strong> la persona o entidad que celebra un acuerdo de servicios con DBX.</li>
      <li><strong>«Servicios»:</strong> las actividades expresamente contratadas por escrito.</li>
      <li><strong>«Orden de servicio»:</strong> el instrumento que precisa el alcance y las condiciones de una prestación.</li>
      <li><strong>«Información del cliente»:</strong> datos, documentos, instrucciones, archivos, credenciales y demás insumos puestos a disposición para el servicio.</li>
      <li><strong>«Resultado de IA»:</strong> la salida que una herramienta genera o asiste en producir a partir de instrucciones o datos.</li>
      <li><strong>«Proveedor tecnológico»:</strong> un tercero que suministra una herramienta, integración, infraestructura o servicio asociado.</li>
    </ul>

    <h2>4. Aceptación y modificaciones</h2>
    <p>Estos términos están disponibles para consulta permanente en el Sitio. Navegar, enviar un mensaje, solicitar una cotización o agendar una cita no constituye, por sí solo, aceptación de un contrato de servicios. La aceptación de una propuesta u orden se registra por separado de la interacción con el Sitio. Cuando se usen medios electrónicos, el canal de contratación identificará la oferta y conservará una copia consultable y un registro de su aceptación conforme a la ley aplicable.</p>
    <p>Los cambios se aplicarán desde la fecha indicada en la versión publicada y los cambios sustanciales se informarán oportunamente. Los cambios de precio, alcance u obligaciones de un servicio en curso se sujetan al mecanismo pactado y a las formalidades exigibles. La suscripción a publicidad y cualquier autorización de datos personales que legalmente deba ser separada se solicitarán por su propio medio.</p>

    <h2>5. Descripción de los servicios</h2>
    <p>DBX ofrece consultoría, implementación, configuración y automatización de plataformas potenciadas por inteligencia artificial para empresas, incluidas pequeñas y medianas empresas. Según el proyecto, puede definir procesos, integrar canales de mensajería (como WhatsApp), chat o sistemas de gestión de clientes (CRM), configurar flujos, realizar pruebas y prestar acompañamiento posterior. La oferta aceptada establece exactamente qué integraciones y servicios comprende el proyecto.</p>
    <p>Las demostraciones y ejemplos del sitio ilustran funciones posibles. La disponibilidad de WhatsApp, SMS, chat, voz y conexiones con sistemas empresariales se confirma por proyecto. Los entregables, hitos, supuestos, criterios de aceptación, soporte y niveles de servicio se pactan en la documentación comercial, y los resultados dependen de las condiciones reales de cada proyecto.</p>

    <h2>6. Condiciones de acceso y uso</h2>
    <p>El usuario podrá consultar los contenidos públicos, formular consultas o solicitar citas por los canales habilitados, respetando los derechos de terceros, la integridad del Sitio y las reglas de cada canal. Se prohíben el acceso sin autorización, la suplantación, el envío de código malicioso o comunicaciones abusivas y la extracción automatizada de contenidos que vulnere derechos o comprometa la seguridad o disponibilidad del Sitio. Cuando haya mantenimiento o interrupción previsible y material, se procurará informar por un medio razonable.</p>

    <h2>7. Funciones del sitio y contratación</h2>
    <p>El Sitio ofrece información general, formularios que preparan solicitudes por correo electrónico (<code>mailto:</code>), chat opcional mediante Intercom y enlaces a la agenda de consultas en Google Calendar. Actualmente el Sitio funciona <strong>sin registro de usuarios, compras en línea, pagos ni suscripciones</strong>. La contratación de servicios se formaliza siempre fuera del Sitio mediante propuesta u acuerdo escrito.</p>
    <p>Los accesos a herramientas necesarios para ejecutar un proyecto se rigen por la propuesta, orden o contrato respectivo y por las condiciones de la herramienta aplicable.</p>

    <h2>8. Obligaciones de clientes y usuarios</h2>
    <p>El usuario aportará información veraz y podrá actualizarla cuando cambie. El cliente entregará los insumos y aprobaciones acordados y avisará sobre posibles errores o usos indebidos. Cada parte velará por contar con los derechos, permisos y bases legales sobre la información que aporte o trate.</p>
    <p>Antes de conectar cuentas productivas, canales de mensajería o CRM, ambas partes acordarán qué sistema es fuente autorizada, cómo se prueban los flujos, quién valida mensajes y cuándo se deriva una conversación a una persona. El cliente utilizará canales autorizados para compartir información reservada o credenciales.</p>

    <h2>9. Responsabilidades de la empresa</h2>
    <p>DBX prestará los servicios contratados con la diligencia profesional exigible y conforme al alcance acordado. Informará cambios relevantes, limitaciones conocidas y dependencias de terceros que afecten la prestación, y atenderá las solicitudes y garantías que correspondan según el acuerdo y la ley. La empresa responderá por las obligaciones asumidas al seleccionar o gestionar integraciones y proveedores.</p>

    <h2>10. Inteligencia artificial y proveedores tecnológicos</h2>
    <p>Según el alcance acordado, un servicio podrá usar una API empresarial integrada en un flujo, una plataforma operada por un tercero con acceso directo o una solución configurada para el cliente. La propuesta o el DPA identificará las herramientas aprobadas, administración de cuentas, datos permitidos, regiones y condiciones de retención, borrado y acceso. Una mención comercial de compatibilidad con un proveedor no implica autorización de tratamiento ni asociación comercial salvo acreditación expresa.</p>
    <p><strong>No entrenamiento con datos de clientes:</strong> DBX no usa ni permite que se usen datos de clientes para entrenar, ajustar o mejorar modelos de IA de propósito general. Antes de enviar datos de un cliente a un proveedor de IA, DBX verifica sus condiciones y configuración contractual para asegurar esta exclusión; si no puede verificarse, no envía los datos a ese proveedor.</p>
    <p><strong>Supervisión humana:</strong> la IA puede clasificar, resumir información y proponer recomendaciones. Cuando una decisión pueda afectar de manera importante a una persona, una persona autorizada revisará el caso y tomará la decisión final, conforme a las reglas definidas en cada proyecto.</p>

    <h2>11. Limitaciones de la IA y resultados</h2>
    <p>Un resultado de inteligencia artificial puede contener errores, omisiones, sesgos o referencias inexactas. El acuerdo del proyecto indicará quién revisa los resultados, quién aprueba su uso y cómo se reportan y corrigen fallas. El uso de IA por sí mismo carece de garantía de exactitud absoluta, exclusividad o rendimiento económico específico; DBX cumple las obligaciones de servicio y garantías asumidas en contrato o exigidas por la ley.</p>

    <h2>12. Propiedad intelectual e industrial</h2>
    <p>Los elementos propios del Sitio, marcas, software, diseños y materiales están protegidos por los derechos de sus titulares y solo pueden usarse para consulta y evaluación comercial legítima. El contrato de cada proyecto distinguirá los entregables desarrollados para el cliente de los componentes reutilizables de DBX y de las licencias de plataformas de terceros, indicando las condiciones de cesión, licencia o exportación. Los derechos sobre resultados de IA dependen de la ley aplicable, las aportaciones humanas, las licencias y el contrato.</p>

    <h2>13. Contenidos e información del cliente</h2>
    <p>La información del cliente permanece bajo la titularidad de sus respectivos dueños. El cliente autoriza su uso únicamente durante la prestación del servicio y en la medida necesaria para ejecutarlo, sin transferir titularidad. El acceso se limita a personas y proveedores autorizados, y el contrato o DPA regula formatos de devolución, portabilidad, conservación legal y retiro de copias.</p>

    <h2>14. Confidencialidad</h2>
    <p>Las partes protegerán la información reservada recibida para el servicio mediante controles proporcionales y acceso restringido, limitando su uso al encargo salvo obligación legal o autorización válida. En caso de revelación exigida por autoridad, se limitará a lo requerido y se avisará a la otra parte cuando la ley lo permita. Los canales públicos del Sitio están destinados a consultas generales; para compartir información confidencial o credenciales se coordinará previamente un canal apropiado.</p>

    <h2>15. Seguridad de la información</h2>
    <p>Cada parte aplicará medidas razonables proporcionales al servicio y a la sensibilidad de la información. Antes de acceder a entornos productivos se acordarán controles de cuentas, permisos, separación de ambientes y respaldos. DBX evaluará los avisos de incidentes y adoptará las medidas y notificaciones exigibles por ley o contrato conforme a lo indicado en la <a href="${privacyHref}">Política de Privacidad</a>.</p>

    <h2>16. Condiciones económicas y pagos</h2>
    <p>Los servicios remunerados se contratan por separado. La propuesta, orden o contrato precisará el precio total, la moneda, los impuestos, los cargos de terceros (licencias, consumos de modelos, CRM, mensajería o infraestructura), la entidad facturadora, los medios de pago, vencimientos y condiciones de cancelación o devolución. Las normas imperativas de protección al consumidor se aplican a cualquier operación cubierta por esa condición, incluyendo garantías legales, derecho de retracto, devolución o reversión del pago cuando correspondan conforme a la ley.</p>

    <h2>17. Limitación de responsabilidad</h2>
    <p>La responsabilidad por el uso del Sitio y los servicios se determinará conforme a la ley, las obligaciones asumidas y las circunstancias del incumplimiento. En contratos empresariales podrán pactarse límites recíprocos o específicos acordes con el riesgo del proyecto. Todo límite se aplicará únicamente en la medida permitida por la ley, <strong>preservando siempre las garantías legales, los derechos imperativos del consumidor y las responsabilidades que la ley impida excluir o limitar</strong>, incluidas las derivadas de dolo, culpa grave, lesiones personales o infracciones a obligaciones de protección de datos personales.</p>

    <h2>18. Exclusiones de responsabilidad</h2>
    <p>La empresa podrá invocar las causas de exoneración admitidas y acreditadas conforme a la ley, tales como fuerza mayor o el hecho exclusivo de un tercero o del usuario ajeno a su control razonable. La mención de dependencias tecnológicas o de terceros no elimina las obligaciones de diligencia, información, selección, soporte o corrección asumidas por DBX.</p>

    <h2>19. Suspensión y terminación</h2>
    <p>DBX podrá restringir una función del Sitio o un servicio de manera proporcional ante un riesgo comprobable de seguridad, incumplimiento relevante u orden de autoridad competente, informando la causa y el medio de subsanación cuando sea viable y legal. La terminación de servicios se regirá por el contrato y la ley, coordinando saldos legítimos, devolución de activos e información, desconexión de credenciales y traspaso de cuentas o configuraciones pactadas.</p>

    <h2>20. Enlaces y servicios de terceros</h2>
    <p>El Sitio puede enlazar a herramientas externas, incluida la agenda de Google Calendar y el chat de Intercom, sujetas a las condiciones de sus respectivos proveedores. Las menciones a productos, marcas o integraciones identifican únicamente a sus titulares o su posible compatibilidad técnica; la calidad de socio oficial, distribuidor autorizado o proveedor certificado requiere identificación expresa y verificable.</p>

    <h2>21. Protección de datos personales</h2>
    <p>El tratamiento de datos personales se rige por nuestra <a href="${privacyHref}">Política de Privacidad</a>, el <a href="${dataHref}">Aviso sobre manejo de datos</a> y los <a href="${smsTermsHref}">Términos de SMS</a>. La aceptación de estos Términos regula el uso del Sitio; cuando la ley requiera autorización de tratamiento de datos personales o consentimiento SMS, se solicitará por separado de forma previa, informada y demostrable. En servicios empresariales por cuenta del cliente, los roles y obligaciones constan en el DPA aplicable.</p>

    <h2>22. Legislación aplicable</h2>
    <p>Las condiciones de uso del Sitio web se rigen por las leyes del <strong>Estado de Florida</strong> y por la legislación federal de los <strong>Estados Unidos</strong> aplicable (incluida la <em>E-SIGN Act</em>, 15 U.S.C. § 7001, y la <em>Florida UETA</em>, Fla. Stat. § 668.50, en su ámbito), en la medida permitida por la ley. Se preservan en todo caso las normas imperativas que protegen al usuario, incluidos los derechos del consumidor y de privacidad de su jurisdicción.</p>
    <p>En <strong>Colombia</strong>, se observarán las disposiciones imperativas aplicables a mensajes de datos, contratación electrónica, protección de datos y relaciones de consumo, incluyendo la <strong>Ley 527 de 1999</strong>, la <strong>Ley 1581 de 2012</strong> y la <strong>Ley 1480 de 2011</strong> con sus modificaciones (incluida la <strong>Ley 2439 de 2024</strong>), cuando resulten aplicables. La ley aplicable a los servicios contratados se determina por el contrato celebrado con la entidad prestadora correspondiente y las normas imperativas aplicables.</p>

    <h2>23. Jurisdicción y solución de controversias</h2>
    <p>En la medida permitida por la ley, las controversias relativas al uso del Sitio se someterán a los tribunales competentes del Estado de Florida, preservando siempre el derecho del usuario a acudir ante las autoridades administrativas o judiciales que reconozcan las normas imperativas de su jurisdicción (incluida la Superintendencia de Industria y Comercio en Colombia cuando corresponda). La solución de controversias por servicios se regirá por el acuerdo celebrado con la entidad prestadora. Solo habrá arbitraje cuando las partes lo pacten expresamente de forma válida.</p>

    <h2>24. Contacto y notificaciones</h2>
    <p>Para consultas generales o reclamaciones relacionadas con el Sitio, utilice <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> o <a href="tel:+13212874509">${CONTACT_PHONE_DISPLAY}</a> (${COMPANY_LEGAL_NAME}). Para asuntos comerciales o notificaciones de ${COMPANY_CO_LEGAL_NAME} en Colombia, utilice <a href="mailto:${COMPANY_CO_EMAIL}">${COMPANY_CO_EMAIL}</a>, <a href="tel:+573182923538">${COMPANY_CO_PHONE_DISPLAY}</a> o la dirección de correspondencia y notificaciones judiciales en ${COMPANY_CO_ADDRESS}. Las solicitudes sobre datos personales siguen el procedimiento indicado en la <a href="${privacyHref}">Política de Privacidad</a>.</p>
    ${legalContactBlockHtml('es')}
  `
}
