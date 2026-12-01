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

export default function termsPt() {
  const privacyHref = href('privacy-policy/')
  const smsTermsHref = href('sms-terms/')
  const dataHref = href('data-handling-notice/')

  return `
    <h1>Termos e Condições de Uso do Site e Prestação de Serviços</h1>
    <p class="legal-effective"><strong>Data de vigência: ${getLegalEffectiveDate('pt')} · Versão ${LEGAL_VERSION}</strong></p>
    <p>Estes Termos e Condições regulam o uso do site da DBX Solutions e descrevem como seus serviços empresariais são solicitados. Cada proposta, ordem de serviço ou contrato aprovado identifica a entidade prestadora e define as condições específicas do projeto.</p>

    <h2>1. Identificação da sociedade</h2>
    <p>A <strong>${COMPANY_LEGAL_NAME}</strong> opera <a href="${SITE_URL}">${SITE_URL}/</a>. É uma sociedade de responsabilidade limitada da Flórida, Estados Unidos, registro <strong>${COMPANY_US_REG}</strong>, endereço principal em ${COMPANY_US_ADDRESS}.</p>
    <p>A <strong>${COMPANY_CO_LEGAL_NAME}</strong>, NIT <strong>${COMPANY_CO_NIT}</strong>, é a entidade colombiana da DBX Solutions, localizada em ${COMPANY_CO_ADDRESS}.</p>
    <p>Na prestação de serviços, a estrutura comercial prevê que a ${COMPANY_CO_LEGAL_NAME} contrate e fature sua operação colombiana e a ${COMPANY_LEGAL_NAME} documente seus negócios com clientes nos Estados Unidos. A proposta, ordem de serviço ou contrato indicará a entidade prestadora e faturadora em cada caso.</p>

    <h2>2. Objeto e âmbito de aplicação</h2>
    <p>Estes termos regulam o acesso aos conteúdos públicos, o contato e o agendamento de reuniões no site da DBX Solutions, direcionado principalmente a empresas, incluindo PMEs, preservando todos os direitos imperativos reconhecidos por lei a qualquer usuário que se qualifique como consumidor. Enviar um formulário ou agendar reunião inicia uma conversa comercial; serviços remunerados são contratados separadamente por escrito, juntamente com DPA e NDA quando cabíveis.</p>

    <h2>3. Definições</h2>
    <ul>
      <li><strong>«Site»:</strong> páginas e funcionalidades de <a href="${SITE_URL}">${SITE_URL}/</a>.</li>
      <li><strong>«Usuário»:</strong> quem navega ou utiliza o Site.</li>
      <li><strong>«Cliente»:</strong> pessoa ou entidade que celebra contrato de serviços com a DBX.</li>
      <li><strong>«Serviços»:</strong> atividades expressamente contratadas por escrito.</li>
      <li><strong>«Ordem de serviço»:</strong> instrumento que define escopo e condições de um projeto.</li>
      <li><strong>«Informações do cliente»:</strong> dados, documentos, prompts, arquivos e credenciais fornecidos para o serviço.</li>
      <li><strong>«Resultado de IA»:</strong> saída gerada ou assistida por ferramenta de IA.</li>
      <li><strong>«Provedor tecnológico»:</strong> terceiro que fornece ferramenta, integração ou infraestrutura.</li>
    </ul>

    <h2>4. Aceitação e alterações</h2>
    <p>Navegar, enviar mensagem ou agendar reunião não constitui celebração de contrato de serviços. A aceitação contratual é registrada separadamente, conservando cópia consultável conforme a lei aplicável. Alterações entram em vigor na data publicada com aviso oportuno de mudanças relevantes; autorizações de marketing e de dados pessoais exigidas em separado são obtidas por meio próprio.</p>

    <h2>5. Descrição dos serviços</h2>
    <p>A DBX oferece consultoria, implementação, configuração e automação com inteligência artificial para empresas (incluindo WhatsApp, chat e CRM). Demonstrações e exemplos no site são ilustrativos; entregáveis, prazos, integrações e suporte constam na proposta aceita e os resultados dependem das condições reais de cada projeto.</p>

    <h2>6. Condições de acesso e uso</h2>
    <p>É proibido acesso não autorizado, falsidade ideológica, envio de código malicioso ou comunicações abusivas e extração automatizada que viole direitos ou comprometa a segurança do Site.</p>

    <h2>7. Funcionalidades do site e contratação</h2>
    <p>O Site disponibiliza conteúdo informativo, formulários que preparam e-mail no aplicativo do usuário (<code>mailto:</code>), chat opcional Intercom e link para agendamento no Google Calendar. Atualmente o Site opera <strong>sem cadastro de contas, compras on-line, pagamentos ou assinaturas</strong>; a contratação ocorre fora do Site mediante acordo escrito.</p>

    <h2>8. Obrigações de clientes e usuários</h2>
    <p>Usuários fornecem informações verdadeiras. Antes de integrar contas produtivas, canais de mensageria ou CRM, as partes definem a fonte autorizada, testes, validação de mensagens e escalonamento humano, utilizando canais seguros para credenciais.</p>

    <h2>9. Responsabilidades da empresa</h2>
    <p>A DBX presta serviços contratados com diligência profissional conforme o escopo acordado, informando limitações conhecidas e dependências de terceiros e honrando garantias contratuais e legais.</p>

    <h2>10. Inteligência artificial e provedores tecnológicos</h2>
    <p>O contrato ou DPA identifica APIs empresariais, plataformas externas ou soluções dedicadas aprovadas, regiões, retenção e acesso. <strong>A DBX não usa nem permite o uso de dados de clientes para treinar, ajustar ou melhorar modelos de IA de uso geral</strong>, verificando previamente os termos e configurações de cada provedor. Sempre que uma decisão puder afetar significativamente uma pessoa, uma pessoa autorizada revisará o caso e tomará a decisão final.</p>

    <h2>11. Limitações da IA e resultados</h2>
    <p>Resultados de IA podem conter erros, omissões ou imprecisões. O contrato define revisão e aprovação humana. O uso de IA por si só não garante exatidão absoluta ou retorno financeiro específico.</p>

    <h2>12. Propriedade intelectual e industrial</h2>
    <p>Conteúdos, marcas e software do Site pertencem a seus titulares e podem ser usados apenas para avaliação comercial legítima. O contrato diferencia entregáveis específicos do cliente, componentes reutilizáveis da DBX e licenças de terceiros.</p>

    <h2>13. Conteúdos e informações do cliente</h2>
    <p>As informações do cliente permanecem sob sua titularidade, autorizando-se o uso apenas para executar os serviços contratados, com acesso restrito e regras de devolução/exclusão no contrato ou DPA.</p>

    <h2>14. Confidencialidade</h2>
    <p>As partes protegem informações reservadas com controles proporcionais e acesso restrito, limitando revelações legalmente obrigatórias ao mínimo exigido. Para informações confidenciais ou credenciais, utilize canal seguro previamente combinado.</p>

    <h2>15. Segurança da informação</h2>
    <p>As partes adotam medidas proporcionais ao risco. Incidentes seguem o procedimento previsto em nossa <a href="${privacyHref}">Política de Privacidade</a> e no contrato ou DPA.</p>

    <h2>16. Condições econômicas e pagamentos</h2>
    <p>Serviços remunerados são contratados à parte com preço total, moeda, tributos, custos variáveis de terceiros, entidade faturadora e regras de cancelamento/reembolso, preservando sempre normas obrigatórias de proteção ao consumidor quando aplicáveis.</p>

    <h2>17. Limitação de responsabilidade</h2>
    <p>Contratos empresariais podem estabelecer limites proporcionais ao risco. Qualquer limitação aplica-se somente na medida permitida por lei, <strong>preservando garantias legais, direitos imperativos do consumidor e responsabilidades inafastáveis</strong>, como dolo, culpa grave, danos pessoais ou violações de proteção de dados.</p>

    <h2>18. Exclusões de responsabilidade</h2>
    <p>Aplicam-se excludentes legalmente admitidas e comprovadas, como força maior ou fato exclusivo de terceiro ou usuário fora do controle razoável da DBX, sem eliminar deveres de diligência assumidos.</p>

    <h2>19. Suspensão e rescisão</h2>
    <p>A DBX pode restringir proporcionalmente recursos do Site ou serviços em caso de risco de segurança comprovável, descumprimento relevante ou ordem de autoridade. O encerramento contratual coordena devolução de dados e revogação de credenciais.</p>

    <h2>20. Links e serviços de terceiros</h2>
    <p>O Site pode direcionar a ferramentas externas como Google Calendar e Intercom, sujeitas aos termos de seus provedores. Menções a marcas indicam apenas compatibilidade técnica, salvo indicação expressa e verificável de parceria.</p>

    <h2>21. Proteção de dados pessoais</h2>
    <p>O tratamento de dados pessoais segue nossa <a href="${privacyHref}">Política de Privacidade</a>, o <a href="${dataHref}">Aviso sobre Tratamento de Dados</a> e os <a href="${smsTermsHref}">Termos de SMS</a>. Autorizações exigidas por lei em separado são colhidas independentemente.</p>

    <h2>22. Legislação aplicável</h2>
    <p>O uso do Site rege-se pelas leis do <strong>Estado da Flórida</strong> e pela legislação federal dos <strong>Estados Unidos</strong> (incluindo <em>E-SIGN Act</em>, 15 U.S.C. § 7001, e <em>Florida UETA</em>, Fla. Stat. § 668.50), preservando normas imperativas de proteção ao usuário. Na <strong>Colômbia</strong> observam-se a <strong>Lei 527 de 1999</strong>, a <strong>Lei 1581 de 2012</strong> e a <strong>Lei 1480 de 2011</strong> (e <strong>Lei 2439 de 2024</strong>) quando aplicáveis. Serviços contratados seguem a lei do respectivo contrato.</p>

    <h2>23. Jurisdição e solução de controvérsias</h2>
    <p>Na medida permitida por lei, disputas sobre o uso do Site submetem-se aos tribunais competentes da Flórida, sem prejuízo do acesso a autoridades ou tribunais assegurados por normas imperativas (como a SIC na Colômbia). Arbitragem ocorre apenas se expressamente pactuada.</p>

    <h2>24. Contato e notificações</h2>
    <p>Consultas gerais: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> ou <a href="tel:+13212874509">${CONTACT_PHONE_DISPLAY}</a> (${COMPANY_LEGAL_NAME}). Operação Colômbia (${COMPANY_CO_LEGAL_NAME}): <a href="mailto:${COMPANY_CO_EMAIL}">${COMPANY_CO_EMAIL}</a>, <a href="tel:+573182923538">${COMPANY_CO_PHONE_DISPLAY}</a> ou endereço comercial e de notificações judiciais em ${COMPANY_CO_ADDRESS}.</p>
    ${legalContactBlockHtml('pt')}
  `
}
