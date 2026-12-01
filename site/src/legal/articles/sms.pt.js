import {
  COMPANY_CO_LEGAL_NAME,
  COMPANY_LEGAL_NAME,
  LEGAL_VERSION,
  getLegalEffectiveDate,
  href,
  legalContactBlockHtml
} from '../constants.js'

export default function smsPt() {
  const privacyHref = href('privacy-policy/')
  const termsHref = href('terms-of-service/')

  return `
    <h1>Termos de SMS</h1>
    <p class="legal-effective"><strong>Data de vigência: ${getLegalEffectiveDate('pt')} · Versão ${LEGAL_VERSION}</strong></p>
    <p>Estes Termos de SMS descrevem como a <strong>${COMPANY_LEGAL_NAME}</strong> (Flórida, EUA) e, quando aplicável à operação colombiana, a <strong>${COMPANY_CO_LEGAL_NAME}</strong> ("DBX Solutions", "nós" ou "nosso") se comunicam por <strong>mensagens de texto automatizadas</strong> relacionadas a consultas comerciais, reuniões e serviços.</p>

    <h2>1. Descrição do programa</h2>
    <p>Se você fornecer seu número de celular e aceitar o opt-in quando exigido, poderá receber mensagens SMS da DBX Solutions relacionadas à sua interação conosco, incluindo:</p>
    <ul>
      <li>lembretes de consultas;</li>
      <li>coordenação de reuniões ou demonstrações;</li>
      <li>comunicações de suporte;</li>
      <li>atualizações sobre serviços contratados.</li>
    </ul>
    <p>Não enviamos mensagens não solicitadas nem utilizamos listas compradas, alugadas ou de terceiros.</p>

    <h2>2. Opt-in e consentimento</h2>
    <p>Ao marcar a caixa separada de consentimento SMS em nosso site (ou confirmar o consentimento por canal autorizado), você fornece <strong>consentimento prévio expresso por escrito</strong> conforme a <em>Telephone Consumer Protection Act</em> (TCPA, 47 U.S.C. § 227) e a <em>Florida Telephone Solicitation Act</em> (FTSA, Fla. Stat. § 501.059) para receber <strong>mensagens de texto automatizadas</strong> da DBX Solutions. O consentimento eletrônico atende à <em>E-SIGN Act</em> (15 U.S.C. § 7001) e à <em>Florida UETA</em> (Fla. Stat. § 668.50).</p>
    <p>Na <strong>Colômbia</strong>, as mensagens SMS observam a autorização prévia, expressa e informada da <strong>Lei 1581 de 2012</strong>, bem como horários e exclusões do RNE sob a <strong>Lei 2300 de 2023</strong> quando aplicáveis.</p>
    <p>O consentimento SMS é opcional e <strong>não é condição de compra</strong>.</p>

    <h2>3. Frequência de mensagens</h2>
    <p>A frequência varia conforme suas solicitações, reuniões e serviços ativos.</p>

    <h2>4. Tarifas de mensagens e dados</h2>
    <p>Podem incidir tarifas da sua operadora. A DBX Solutions não se responsabiliza por esses custos.</p>

    <h2>5. Cancelamento (opt-out)</h2>
    <p>Você pode cancelar a qualquer momento respondendo <strong>STOP</strong> a qualquer mensagem ou por outro meio razoável reconhecido pela lei aplicável.</p>

    <h2>6. Ajuda e suporte</h2>
    <p>Para assistência, responda <strong>HELP</strong> ou entre em contato conosco:</p>
    ${legalContactBlockHtml('pt')}

    <h2>7. Provedores de terceiros e operadoras</h2>
    <p>As operadoras não são responsáveis por mensagens atrasadas ou não entregues.</p>

    <h2>8. Privacidade e termos relacionados</h2>
    <p>O tratamento segue nossa <a href="${privacyHref}">Política de Privacidade</a> e nossos <a href="${termsHref}">Termos e Condições</a>. <strong>Não compartilhamos informações móveis com terceiros ou afiliados para fins próprios de marketing ou promoção.</strong></p>

    <h2>9. Alterações nestes Termos</h2>
    <p>Podemos atualizar estes Termos de SMS periodicamente publicando a nova data de vigência e versão nesta página.</p>
  `
}
