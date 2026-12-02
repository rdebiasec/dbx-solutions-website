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

export default function privacyPt() {
  const termsHref = href('terms-of-service/')
  const smsHref = href('sms-terms/')
  const dataHref = href('data-handling-notice/')

  return `
    <h1>Política de Privacidade e Tratamento de Dados Pessoais</h1>
    <p class="legal-effective"><strong>Data de vigência: ${getLegalEffectiveDate('pt')} · Versão ${LEGAL_VERSION}</strong></p>
    <p>Esta política explica como as informações pessoais são tratadas em conexão com o site da DBX Solutions, solicitações comerciais e relações de consultoria, implementação, configuração e automação de plataformas com inteligência artificial empresarial.</p>

    <h2>1. Identificação do controlador</h2>
    <p>A <strong>${COMPANY_LEGAL_NAME}</strong> opera <a href="${SITE_URL}">${SITE_URL}/</a> e atua como controladora dos dados pessoais coletados pelo site. É uma sociedade de responsabilidade limitada constituída no estado da Flórida, Estados Unidos, registro <strong>${COMPANY_US_REG}</strong>, com endereço principal em ${COMPANY_US_ADDRESS}. Seus canais de contato são <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> e <a href="tel:+13212874509">${CONTACT_PHONE_DISPLAY}</a>.</p>
    <p>A <strong>${COMPANY_CO_LEGAL_NAME}</strong>, NIT <strong>${COMPANY_CO_NIT}</strong>, é a entidade colombiana da DBX Solutions, localizada em ${COMPANY_CO_ADDRESS} (também endereço para notificações judiciais). Seus canais comerciais são <a href="mailto:${COMPANY_CO_EMAIL}">${COMPANY_CO_EMAIL}</a> e <a href="tel:+573182923538">${COMPANY_CO_PHONE_DISPLAY}</a>.</p>
    <p>A entidade da DBX que define as finalidades e os meios do tratamento atua como <strong>controladora</strong>. Quando trata dados pessoais exclusivamente em nome de um cliente empresarial e seguindo suas instruções documentadas, atua como <strong>operadora</strong> (<em>encargada</em>), regida pelo contrato e pelo acordo de tratamento de dados (DPA) aplicáveis.</p>

    <h2>2. Escopo e território</h2>
    <p>Esta política abrange a navegação em <a href="${SITE_URL}">${SITE_URL}/</a>, as pessoas que entram em contato conosco e os contatos de clientes e fornecedores. O site oferece informações sobre nossos serviços, facilita o contato e permite agendar reuniões. Os dados tratados em um projeto contratado também são regidos pelos avisos e acordos específicos do serviço, incluindo nosso <a href="${dataHref}">Aviso sobre Tratamento de Dados</a>.</p>
    <p>A DBX Solutions opera nos <strong>Estados Unidos</strong> e na <strong>Colômbia</strong>. Em nossa estrutura comercial habitual, a ${COMPANY_CO_LEGAL_NAME} contrata e fatura sua operação colombiana e a ${COMPANY_LEGAL_NAME} documenta seus negócios com clientes nos Estados Unidos. Cada proposta, ordem de serviço ou contrato identifica a entidade prestadora e o papel de cada parte em relação aos dados.</p>
    <p>Os requisitos da Colômbia (incluindo a Lei 1581 de 2012 e seus regulamentos), as leis federais dos Estados Unidos e as leis estaduais (incluindo Flórida e outros estados quando aplicáveis) incidem conforme as operações reais, as pessoas ou dados abrangidos e os limites de cada norma. O registro da LLC na Flórida não ativa automaticamente todas as leis estaduais de privacidade, mas as pessoas mantêm todos os direitos imperativos da jurisdição aplicável.</p>

    <h2>3. Informações pessoais coletadas</h2>
    <ul>
      <li><strong>Formulários e contato direto:</strong> nome, empresa, e-mail profissional, telefone ou WhatsApp, tarefas selecionadas e conteúdo da mensagem. Os formulários do site preparam um e-mail no aplicativo do usuário (<code>mailto:</code>) e não armazenam envios em banco de dados próprio do site; a DBX recebe sua consulta apenas quando você envia esse e-mail ou nos escreve diretamente.</li>
      <li><strong>Agenda, chat e SMS:</strong> o site possui link para o Google Calendar para agendamento, oferece chat via Intercom (carregado apenas mediante autorização opcional no controle de privacidade) e inclui, nos formulários do site (página inicial e página de contato), uma caixa separada e opcional de consentimento SMS cuja preferência acompanha a mensagem preparada.</li>
      <li><strong>Relações empresariais:</strong> dados de representantes, contatos comerciais, técnicos, de suporte e faturamento em propostas ou contratos.</li>
      <li><strong>Dados técnicos:</strong> conforme o canal e suas preferências de consentimento, endereço IP, dispositivo, navegador, páginas visitadas, data/hora e eventos de segurança necessários para operar e proteger o site.</li>
    </ul>
    <p>O site não processa pagamentos on-line nem possui cadastro de contas de usuário.</p>

    <h2>4. Fontes dos dados</h2>
    <p>Os dados podem vir diretamente da pessoa que contata a DBX, da organização que representa, de um cliente empresarial sob instruções documentadas ou de sistemas conectados ao serviço contratado. A DBX utiliza fontes próprias e <strong>não compra, aluga nem usa listas de terceiros</strong> para prospecção comercial.</p>

    <h2>5. Finalidades do tratamento</h2>
    <ul>
      <li>responder consultas, agendar reuniões e avaliar o escopo de projetos;</li>
      <li>preparar propostas, gerenciar contratos e prestar suporte técnico e operacional;</li>
      <li>enviar comunicações de serviço, lembretes ou respostas por e-mail, WhatsApp ou SMS, separando atendimento/suporte de mensagens promocionais;</li>
      <li>administrar e proteger a segurança, disponibilidade e integridade do site;</li>
      <li>cumprir obrigações legais, contábeis e fiscais e atender ou defender reclamações.</li>
    </ul>
    <p>Quando uma finalidade opcional exigir autorização separada, ela será solicitada distintamente. Antes de usar dados para nova finalidade, informaremos o titular e obteremos a autorização necessária.</p>

    <h2>6. Autorizações e bases legais</h2>
    <p><strong>Colômbia:</strong> quando exigido pela Lei 1581 de 2012 e pelo Decreto 1074 de 2015, o tratamento exige autorização prévia, expressa e informada, passível de consulta posterior, salvo exceções legais. A simples navegação não equivale a consentimento para marketing, dados sensíveis ou treinamento de IA.</p>
    <p><strong>Mensagens comerciais e SMS:</strong> na Colômbia respeitamos canais autorizados, horários da Lei 2300 de 2023 e o Registro de Números Excluídos (RNE) quando aplicáveis. Nos EUA observamos CAN-SPAM, TCPA, Florida Telephone Solicitation Act (FTSA, Fla. Stat. § 501.059) e E-SIGN Act, incluindo consentimento prévio expresso por escrito separado para SMS automatizados. Para SMS, responda <strong>STOP</strong> para cancelar ou <strong>HELP</strong> para ajuda (consulte <a href="${smsHref}">Termos de SMS</a>).</p>

    <h2>7. Dados sensíveis e de proteção especial</h2>
    <p>Os formulários públicos da DBX destinam-se a consultas comerciais. Evite enviar prontuários médicos, dados biométricos ou outras informações sensíveis por esses canais. Caso um projeto exija dados sensíveis, a DBX e o cliente verificam previamente necessidade, finalidade, autorização explícita ou exceção legal e salvaguardas setoriais (incluindo avaliação de HIPAA e BAA nos EUA quando aplicável). Na Colômbia informa-se o <strong>caráter facultativo</strong> do fornecimento de dados sensíveis, sem condicionar nenhuma atividade a eles.</p>

    <h2>8. Dados de clientes empresariais</h2>
    <p>As implementações podem conectar canais como WhatsApp, CRM, calendários ou suporte que contenham dados de terceiros vinculados ao cliente. Antes da ativação, o contrato define a entidade prestadora, papéis de controlador/operador, instruções permitidas, acessos, localização e regras de exportação e exclusão. Quando a DBX atua exclusivamente sob instruções do cliente, encaminha eventuais pedidos de titulares ao cliente quando cabível e auxilia no atendimento.</p>

    <h2>9. Tratamento por inteligência artificial</h2>
    <p>Em projetos de automação, ferramentas de IA podem classificar ou resumir informações e sugerir respostas dentro do escopo acordado, documentando provedor, conta, entradas, acessos, região e retenção.</p>
    <p><strong>Compromisso de não treinamento:</strong> a DBX não usa nem permite que seus provedores usem dados de clientes — incluindo prompts, arquivos e conversas — para treinar, ajustar ou melhorar modelos de IA de uso geral. Antes de enviar dados a qualquer provedor de IA, a DBX verifica seus termos e configurações; caso não seja possível confirmar essa exclusão, os dados não são enviados.</p>
    <p><strong>Supervisão humana:</strong> sempre que uma decisão puder afetar significativamente uma pessoa, uma pessoa autorizada revisará o caso e tomará a decisão final, observando critérios de escalonamento e avaliação de impacto quando exigidos (incluindo a Circular Externa 002 de 2024 da SIC na Colômbia).</p>

    <h2>10. Provedores e destinatários</h2>
    <p>O site possui link para o <strong>Google Calendar</strong> e, somente mediante sua permissão no controle de privacidade, carrega o <strong>Intercom</strong> para chat. As fontes tipográficas do site são hospedadas localmente em nosso próprio domínio. Outros provedores de hospedagem, e-mail, mensageria ou IA atuam sob obrigações contratuais de confidencialidade, segurança, assistência em direitos, notificação de incidentes e exclusão.</p>
    <p><strong>A DBX Solutions não vende informações pessoais</strong> nem compartilha informações móveis com terceiros ou afiliados para marketing próprio. Comunicações entre ${COMPANY_LEGAL_NAME} e ${COMPANY_CO_LEGAL_NAME} exigem finalidade legítima e base legal válida.</p>

    <h2>11. Transferências e transmissões internacionais</h2>
    <p>Na Colômbia, conforme o art. 26 da Lei 1581 de 2012, o Decreto 1074 de 2015 e o Título V da Circular Única da SIC, transferências internacionais a outro controlador exigem país com nível adequado de proteção (os EUA constam na lista da SIC) ou mecanismo legal válido, e transmissões a operadores exigem contrato escrito definindo escopo, instruções, segurança e suboperadores. A infraestrutura principal opera predominantemente nos Estados Unidos, com suporte remoto nos EUA e na Colômbia sob salvaguardas proporcionais.</p>

    <h2>12. Armazenamento e conservação</h2>
    <p>Mantemos os dados apenas pelo tempo razoavelmente necessário para a finalidade informada, relação contratual, obrigações legais/fiscais e defesa de direitos, eliminando-os ou anonimizando-os após esse prazo, salvo dever legal ou registro mínimo de exclusão após opt-out.</p>

    <h2>13. Segurança da informação</h2>
    <p>Adotamos medidas administrativas, técnicas e organizacionais proporcionais ao risco e à sensibilidade dos dados. Controles específicos de projetos constam no contrato ou DPA. Nenhum método de transmissão ou armazenamento eletrônico é 100% infalível, não sendo possível garantir segurança absoluta.</p>

    <h2>14. Direitos dos titulares</h2>
    <p><strong>Colômbia (Lei 1581 de 2012):</strong> conhecer, atualizar e retificar dados; solicitar prova de autorização; conhecer o uso dado aos dados; acesso gratuito; revogar autorização ou pedir exclusão quando cabível; e apresentar queixa à <strong>Superintendencia de Industria y Comercio (SIC)</strong> (<a href="https://www.sic.gov.co" target="_blank" rel="noopener noreferrer">www.sic.gov.co</a>) após esgotar o trâmite junto ao controlador/operador.</p>
    <p><strong>Estados Unidos (Flórida e leis estaduais aplicáveis):</strong> o registro na Flórida não ativa automaticamente todas as leis estaduais (como a <em>Florida Digital Bill of Rights</em>, Fla. Stat. §§ 501.701–.722, sujeita a limites próprios). Quando aplicável uma lei estadual (como CCPA/CPRA), garantimos os direitos previstos de acesso, cópia, correção, exclusão, oposição a venda/publicidade direcionada (incluindo GPC quando aplicável), limitação de dados sensíveis, não discriminação e apelação estadual.</p>

    <h2>15. Consultas e reclamações</h2>
    <p><strong>Colômbia (Lei 1581):</strong> consultas respondidas em até <strong>10 dias úteis</strong> (+5 dias úteis mediante aviso prévio); reclamações completas respondidas em até <strong>15 dias úteis</strong> a partir do dia seguinte ao recebimento (+8 dias úteis com aviso), com prazo de 5 dias para complementação (desistência após 2 meses), transferência em 2 dias úteis caso falte competência e legenda <em>«reclamo en trámite»</em> em até 2 dias úteis.</p>
    <p><strong>Estados Unidos:</strong> aplicamos os prazos, verificação, representantes autorizados e recursos da lei estadual aplicável (por exemplo, sob CCPA quando aplicável: confirmação em 10 dias úteis e resposta em 45 dias corridos com prorrogação permitida mediante aviso).</p>

    <h2>16. Revogação e exclusão</h2>
    <p>Você pode revogar a autorização e solicitar exclusão quando não houver obrigação legal ou contratual de retenção. Para comunicações comerciais disponibilizamos baixa por canal (<strong>STOP</strong> em SMS) mantendo apenas o registro mínimo de supressão.</p>

    <h2>17. Cookies e tecnologias de rastreamento</h2>
    <p>A página inicial opera apenas com recursos essenciais (como salvar o idioma escolhido no navegador) e não carrega scripts de chat nem de publicidade de terceiros. As páginas internas e legais oferecem um controle de preferências de privacidade permitindo optar entre recursos essenciais ou autorizar o chat Intercom e medição anônima; sem permissão opcional, o Intercom não é carregado. Nosso controle detecta e respeita automaticamente o sinal Global Privacy Control (GPC) do navegador mantendo ferramentas opcionais desativadas por padrão, e esclarecemos quanto a Do Not Track (DNT) que o site não realiza rastreamento publicitário entre sites de terceiros.</p>

    <h2>18. Gestão de incidentes</h2>
    <p>Relatos de incidentes de segurança são recebidos pelo canal dedicado <a href="mailto:${COMPLIANCE_EMAIL}">${COMPLIANCE_EMAIL}</a>.</p>
    <ul>
      <li><strong>Colômbia:</strong> incidentes reportáveis são comunicados à SIC em até <strong>15 dias úteis</strong> desde a detecção e conhecimento da área responsável, via RNBD (Decreto 090 de 2018) ou módulo SIC aplicável.</li>
      <li><strong>Flórida e Estados Unidos:</strong> em violações abrangidas pela <em>Florida Information Protection Act</em> (FIPA, Fla. Stat. § 501.171) ou outra norma estadual, a ${COMPANY_LEGAL_NAME} e seus agentes coordenam as notificações legais, incluindo aviso a residentes afetados da Flórida em até <strong>30 dias</strong>, ao Departamento de Assuntos Jurídicos da Flórida quando atingido o limite de 500 pessoas e de agentes terceiros à entidade abrangida em até <strong>10 dias</strong>.</li>
    </ul>

    <h2>19. Privacidade de menores</h2>
    <p>O site destina-se a empresas, não a menores. Não coletamos intencionalmente dados de menores de 13 anos sob a <em>COPPA</em> (15 U.S.C. §§ 6501–6506 / 16 C.F.R. parte 312) nem de menores na Colômbia sem autorização legal do representante, respeito ao interesse superior e escuta conforme maturidade.</p>

    <h2>20. Alterações desta política</h2>
    <p>Esta política entra em vigor na data e versão indicadas acima. Mudanças relevantes serão comunicadas conforme a lei aplicável, e novas finalidades que exijam autorização adicional serão submetidas previamente ao titular.</p>

    <h2>21. Canais de contato e exercício de direitos</h2>
    <p>Solicitações de direitos, consultas, reclamações e revogações são atendidas pela área de <strong>Compliance</strong> em <a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a>. Incidentes de segurança podem ser reportados em <a href="mailto:${COMPLIANCE_EMAIL}">${COMPLIANCE_EMAIL}</a>. Atendimento de segunda a sexta, 8h às 17h (horário da Colômbia / EST), sem alterar os prazos legais. Consulte também nossos <a href="${termsHref}">Termos e Condições</a> e <a href="${smsHref}">Termos de SMS</a>.</p>
    ${legalContactBlockHtml('pt')}
  `
}
