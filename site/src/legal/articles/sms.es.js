import {
  COMPANY_CO_LEGAL_NAME,
  COMPANY_LEGAL_NAME,
  LEGAL_VERSION,
  getLegalEffectiveDate,
  href,
  legalContactBlockHtml
} from '../constants.js'

export default function smsEs() {
  const privacyHref = href('privacy-policy/')
  const termsHref = href('terms-of-service/')

  return `
    <h1>Términos de SMS</h1>
    <p class="legal-effective"><strong>Fecha de vigencia: ${getLegalEffectiveDate('es')} · Versión ${LEGAL_VERSION}</strong></p>
    <p>Estos Términos de SMS describen cómo <strong>${COMPANY_LEGAL_NAME}</strong> (Florida, Estados Unidos) y, cuando corresponda a la operación colombiana, <strong>${COMPANY_CO_LEGAL_NAME}</strong> ("DBX Solutions", "nosotros" o "nuestro") se comunican mediante <strong>mensajes de texto automatizados</strong> en relación con consultas comerciales, citas y servicios.</p>

    <h2>1. Descripción del programa</h2>
    <p>Si usted proporciona su número móvil y otorga su consentimiento expreso cuando sea requerido, puede recibir mensajes SMS de DBX Solutions relacionados con su interacción comercial con nosotros, incluyendo:</p>
    <ul>
      <li>recordatorios de citas;</li>
      <li>coordinación de consultas o demostraciones;</li>
      <li>comunicaciones de soporte;</li>
      <li>actualizaciones relacionadas con servicios contratados.</li>
    </ul>
    <p>No enviamos mensajes no solicitados ni utilizamos listas de contactos compradas, alquiladas o de terceros.</p>

    <h2>2. Suscripción y consentimiento</h2>
    <p>Al marcar la casilla separada de consentimiento SMS en nuestro sitio web (o al confirmar su consentimiento por otro medio autorizado), usted otorga <strong>consentimiento previo expreso por escrito</strong> conforme a la <em>Telephone Consumer Protection Act</em> (TCPA, 47 U.S.C. § 227 / 47 C.F.R. § 64.1200) y a la <em>Florida Telephone Solicitation Act</em> (FTSA, Fla. Stat. § 501.059) para recibir <strong>mensajes de texto automatizados</strong> de DBX Solutions al número proporcionado. La aceptación electrónica satisface el requisito de escrito conforme a la <em>E-SIGN Act</em> (15 U.S.C. § 7001) y la <em>Florida UETA</em> (Fla. Stat. § 668.50).</p>
    <p>En <strong>Colombia</strong>, el envío de comunicaciones por SMS respeta la autorización previa, expresa e informada exigida por la <strong>Ley 1581 de 2012</strong>, así como los canales autorizados, horarios y exclusiones del Registro de Números Excluidos (RNE) previstos en la <strong>Ley 2300 de 2023</strong> cuando resulten aplicables.</p>
    <p>El consentimiento SMS es opcional y <strong>no es condición de compra</strong> ni de atención comercial.</p>

    <h2>3. Frecuencia de mensajes</h2>
    <p>La frecuencia de los mensajes varía según su interacción con nosotros, sus citas y cualquier servicio activo.</p>

    <h2>4. Tarifas de mensajes y datos</h2>
    <p>Pueden aplicar tarifas de mensajes y datos según el plan de su operador móvil. DBX Solutions no es responsable por estos cargos.</p>

    <h2>5. Cancelación (opt-out)</h2>
    <p>Puede cancelar los mensajes SMS en cualquier momento respondiendo <strong>STOP</strong> a cualquier mensaje, o utilizando otro medio razonable de revocación reconocido por la ley aplicable. Tras cancelar, podrá recibir un mensaje final de confirmación.</p>

    <h2>6. Ayuda y soporte</h2>
    <p>Para asistencia, responda <strong>HELP</strong> a cualquier mensaje o contáctenos directamente:</p>
    ${legalContactBlockHtml('es')}

    <h2>7. Proveedores de terceros y operadores</h2>
    <p>La entrega de SMS depende de proveedores tecnológicos y operadores móviles. Los operadores no son responsables por mensajes retrasados o no entregados, y DBX Solutions no responde por fallas de transmisión atribuibles exclusivamente a redes de operadores.</p>

    <h2>8. Privacidad y términos relacionados</h2>
    <p>La información tratada en comunicaciones SMS se rige por nuestra <a href="${privacyHref}">Política de Privacidad</a> y nuestros <a href="${termsHref}">Términos y Condiciones</a>. <strong>No compartimos información móvil con terceros ni afiliados para sus propios fines de marketing o promoción.</strong></p>

    <h2>9. Cambios a estos Términos</h2>
    <p>Podemos actualizar estos Términos de SMS periódicamente indicando la nueva fecha de vigencia y versión en esta página.</p>
  `
}
