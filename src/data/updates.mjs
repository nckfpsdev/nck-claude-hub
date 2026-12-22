/**
 * Novidades verificadas. Só entra aqui o que tem fonte oficial e data publicada.
 * Conferido nas notas de versão e no site da Anthropic em 10/11/2026; o item de 24/07/2026 foi conferido na página do blog em 15/11/2026.
 * Ordem: mais recente primeiro (o build também ordena por data).
 */
const RELEASE_NOTES = 'https://support.claude.com/en/articles/12138966-release-notes';

export const UPDATES = [
  {
    id: 'claude-projects-message-each-other-beta-2026-12-22',
    title: 'Projetos do Claude podem enviar mensagens entre si (beta)',
    date: '2026-12-22',
    category: 'Recursos',
    summary:
      'Em beta, nos planos Pro, Max e Ultra, um projeto pode enviar uma pergunta aos seus outros projetos e receber a resposta de volta.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/projects-can-message-each-other',
  },
  {
    id: 'claude-duet-choose-model-effort-2026-12-21',
    title: 'Claude Duet: escolha de modelo e nível de esforço',
    date: '2026-12-21',
    category: 'Recursos',
    summary:
      'Nos planos Pro, Max e Ultra, e nos planos Team quando a organização permitir, você escolhe o modelo e o nível de esforço do Claude Duet.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/choose-claude-duet-model-on-more-plans',
  },
  {
    id: 'claude-3d-builds-beta-2026-12-21',
    title: 'Claude 3D Builds entra em beta',
    date: '2026-12-21',
    category: 'Recursos',
    summary:
      'Você descreve um objeto e o Claude desenha um modelo 3D que pode ser refinado e testado. O recurso está em beta para contas Individual.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/design-3d-parts-in-claude',
  },
  {
    id: 'claude-opus-sonnet-5-6-generally-available-2026-12-21',
    title: 'Claude Opus 5.6 e Claude Sonnet 5.6 ficam disponíveis',
    date: '2026-12-21',
    category: 'Modelos',
    summary:
      'Modelos mais inteligentes para programação e trabalho profissional, agora disponíveis em geral (GA) na plataforma Claude e na API.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6',
  },
  {
    id: 'claude-opus-sonnet-5-6-time-estimates-2026-12-21',
    title: 'Estimativas de tempo mais realistas no Opus 5.6 e no Sonnet 5.6',
    date: '2026-12-21',
    category: 'Modelos',
    summary:
      'Claude Opus 5.6 e Claude Sonnet 5.6 passam a estimar com mais realismo quanto tempo o próprio trabalho vai levar.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/better-time-estimates',
  },
  {
    id: 'claude-opus-5-6-data-retention-2026-12-21',
    title: 'Retenção de dados do Claude Opus 5.6 para empresas',
    date: '2026-12-21',
    category: 'Administração',
    summary:
      'Explica como funciona a retenção de dados do Opus 5.6 para empresas. Os planos de consumo não mudam.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/claude-opus-5-6-data-retention',
  },
  {
    id: 'claude-sonnet-5-6-thinking-always-on-2026-12-21',
    title: 'Pensamento sempre ativo no Claude Sonnet 5.6',
    date: '2026-12-21',
    category: 'Modelos',
    summary:
      'O Sonnet 5.6 sempre usa pensamento antes de responder. Quem envia pedidos que pulam o pensamento inicial deve ajustá-los antes de trocar de modelo.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/claude-sonnet-5-6-thinking-always-on',
  },
  {
    id: 'claude-structured-outputs-change-2026-12-21',
    title: 'Mudança nas saídas estruturadas do Opus 5.6 e do Sonnet 5.6',
    date: '2026-12-21',
    category: 'Modelos',
    summary:
      'Nesses modelos, as saídas estruturadas deixam de garantir que a resposta siga o esquema. Atualize o app antes de trocar de modelo.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/structured-outputs-v2',
  },
  {
    id: 'claude-thinking-summaries-no-stream-2026-12-21',
    title: 'Resumos do pensamento deixam de ser transmitidos em streaming no Opus 5.6 e no Sonnet 5.6',
    date: '2026-12-21',
    category: 'Modelos',
    summary:
      'Cada resumo do pensamento do Claude passa a chegar de uma vez, e não aos poucos.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/thinking-summaries-no-longer-stream',
  },
  {
    id: 'anthropic-piloting-speed-limit-ai-self-improvement-2026-12-21',
    title: 'Anthropic testa um limite de velocidade para a autoevolução da IA',
    date: '2026-12-21',
    category: 'Administração',
    summary:
      'A empresa relata o que aprendeu ao segurar um novo modelo de fronteira fora da pesquisa de capacidades por 14 dias.',
    source: 'Anthropic',
    url: 'https://www.anthropic.com/news/piloting-a-speed-limit',
  },
  {
    id: 'anthropic-updating-claudes-constitution-2026-12-21',
    title: 'Anthropic atualiza a constituição do Claude',
    date: '2026-12-21',
    category: 'Administração',
    summary:
      'A constituição descreve o caráter e o comportamento que a Anthropic busca no treinamento do Claude. A versão atualizada foi publicada nessa data.',
    source: 'Anthropic',
    url: 'https://www.anthropic.com/news/updating-claudes-constitution',
  },
  {
    id: 'anthropic-aligning-claude-technical-reports-2026-12-21',
    title: 'Anthropic compartilha sua abordagem atual de alinhamento do Claude',
    date: '2026-12-21',
    category: 'Administração',
    summary:
      'A empresa publicou dois relatórios técnicos: um sobre os métodos de treinamento de alinhamento e outro sobre as avaliações de alinhamento.',
    source: 'Anthropic',
    url: 'https://www.anthropic.com/research/aligning-claude',
  },
  {
    id: 'claude-academy-enrollments-admin-api-2026-12-19',
    title: 'API de administração passa a retornar as matrículas no Claude Academy',
    date: '2026-12-19',
    category: 'Administração',
    summary:
      'Organizações Claude Enterprise elegíveis podem ler, pela API de administração, as matrículas dos membros no Claude Academy, com status e datas de conclusão dos cursos que contam para a organização.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/academy-enrollments-in-the-admin-api',
  },
  {
    id: 'anthropic-expanding-safeguards-ai-research-2026-12-18',
    title: 'Anthropic amplia as salvaguardas sobre pesquisa em IA',
    date: '2026-12-18',
    category: 'Administração',
    summary:
      'Sam McCandlish, responsável pela Política de Escalonamento Responsável da Anthropic, explica por que a empresa vai bloquear a pesquisa de pré-treinamento no próximo modelo Opus e desacelerar a velocidade com que o Claude melhora em P&D de LLMs.',
    source: 'Anthropic',
    url: 'https://www.anthropic.com/news/expanding-safeguards-ai-research',
  },
  {
    id: 'claude-personal-finance-privacy-mode-2026-12-18',
    title: 'Modo de privacidade do Personal Finance já está disponível',
    date: '2026-12-18',
    category: 'Recursos',
    summary:
      'Em beta, o Personal Finance pode ser aberto sem mostrar os saldos a quem estiver por perto.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/personal-finance-privacy-mode',
  },
  {
    id: 'claude-saved-logins-browser-tasks-beta-2026-12-18',
    title: 'Logins salvos para as tarefas de navegador do Claude (beta)',
    date: '2026-12-18',
    category: 'Recursos',
    summary:
      'Você salva um login uma vez, e nas próximas visitas o navegador na nuvem do Claude pode entrar no site por você.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/saved-logins-for-browser-tasks',
  },
  {
    id: 'claude-code-auto-mode-changes-2027-02-16',
    title: 'Modo automático do Claude Code muda em 16 de fevereiro de 2027',
    date: '2026-12-18',
    category: 'Claude Code',
    summary:
      'Antes de 16 de fevereiro de 2027, atualize os produtos Claude e confira qualquer gateway que você usa para continuar com o modo automático. A mudança foi marcada como descontinuação.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/auto-mode-changes-february-16',
  },
  {
    id: 'claude-code-self-hosted-agent-proxy-beta-2026-12-18',
    title: 'Agent Proxy autohospedado para o Claude Code chega em beta',
    date: '2026-12-18',
    category: 'Claude Code',
    summary:
      'Nos seus runners autohospedados, as sessões do Claude Code podem usar APIs e ferramentas internas sem receber as credenciais dos serviços.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/proxy-for-self-hosted-claude-code',
  },
  {
    id: 'claude-code-changelog-2026-12-18-2-1-353',
    title: 'Claude Code 2.1.353: aviso de retirada do Opus 4.1 e miniaturas de imagem',
    date: '2026-12-18',
    category: 'Claude Code',
    summary:
      'A versão 2.1.353 adiciona a saída earlier_results ao claude -p --output-format json e o atalho ctrl+x d para negar um site ou comando bloqueado. Também mostra avisos de retirada do Claude Opus 4.1 e miniaturas de imagens no modo tela cheia.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog#2-1-353',
  },
  {
    id: 'claude-code-changelog-2026-12-17-2-1-352',
    title: 'Claude Code 2.1.352: /code-review --stack e permissões por parâmetro de MCP',
    date: '2026-12-17',
    category: 'Claude Code',
    summary:
      'A versão 2.1.352 adiciona /code-review --stack, que revisa um branch e os que ele empilha numa única execução. Também permite regras de permissão em um parâmetro de ferramenta MCP, o ajuste pluginRedirects para administradores e fast mode no Claude Models on Google Cloud para Opus 5.5 e o Fable mais novo.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog#2-1-352',
  },
  {
    id: 'claude-skills-from-mcp-servers-ga-2026-12-17',
    title: 'Skills vindas de servidores MCP chegam ao acesso geral',
    date: '2026-12-17',
    category: 'Skills',
    summary:
      'As skills que servidores MCP entregam junto com as ferramentas estão disponíveis para todos e ligadas por padrão nos planos Pro, Max e Ultra.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/skills-from-mcp-servers-are-generally-available',
  },
  {
    id: 'claude-sheets-ga-2026-12-17',
    title: 'Claude Sheets chega ao acesso geral',
    date: '2026-12-17',
    category: 'Recursos',
    summary:
      'Peça um controle de tarefas, um orçamento ou um modelo financeiro, e o Claude monta uma planilha funcional que você, sua equipe e o Claude podem editar juntos.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/claude-sheets-is-generally-available',
  },
  {
    id: 'claude-smart-reports-mcp-beta-2026-12-17',
    title: 'Smart Reports MCP chega em beta',
    date: '2026-12-17',
    category: 'Administração',
    summary:
      'Admins de organizações Claude Enterprise podem perguntar ao Claude, em um chat, como a organização usa o Claude.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/smart-reports-mcp',
  },
  {
    id: 'claude-code-changelog-2026-12-16-2-1-349',
    title: 'Claude Code 2.1.349: assinatura de eventos de servidores MCP e plugin Claude Platform',
    date: '2026-12-16',
    category: 'Claude Code',
    summary:
      'A versão 2.1.349 permite assinar eventos de servidores MCP, em beta opcional nos planos Pro, Max e Ultra. Também traz o plugin Claude Platform, que consulta a documentação da API enquanto você cria, e a variável CLAUDE_CODE_WEB_SEARCH_MODEL para escolher o modelo das buscas na web.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog#2-1-349',
  },
  {
    id: 'claude-code-changelog-2026-12-14-2-1-347',
    title: 'Claude Code 2.1.347: /desktop e entrada de conta corporativa por gestão de dispositivos',
    date: '2026-12-14',
    category: 'Claude Code',
    summary:
      'A versão 2.1.347 adiciona /desktop e claude --desktop para quem entra com chave de API ou conta do Console, e /eval-builder em beta nos planos pagos. Também permite login corporativo pela gestão de dispositivos, configurando inferenceIdpOidc e ANTHROPIC_BASE_URL nas configurações gerenciadas.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog#2-1-347',
  },
  {
    id: 'anthropic-conjectures-2026-12-17',
    title: 'Anthropic lança Claude Conjectures, com catálogo aberto e até US$ 100 milhões em bolsas',
    date: '2026-12-17',
    category: 'Recursos',
    summary:
      'Cientistas da Anthropic usaram o Claude para buscar padrões em dados científicos públicos e obtiveram dezenas de milhares de possíveis descobertas em biologia. As ideas mais promissoras estão num catálogo aberto, com até US$ 100 milhões em bolsas para pesquisadores seguirem essas linhas.',
    source: 'Anthropic',
    url: 'https://www.anthropic.com/conjectures',
  },
  {
    id: 'anthropic-recruitment-operation-russia-2026-12-15',
    title: 'Anthropic relata uso do Claude em operação de recrutamento enganoso para a guerra na Ucrânia',
    date: '2026-12-15',
    category: 'Administração',
    summary:
      'O relatório detalha como o Claude foi usado em uma operação para recrutar estrangeiros de forma enganosa para a guerra da Rússia contra a Ucrânia, e como a Anthropic respondeu.',
    source: 'Anthropic',
    url: 'https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia',
  },
  {
    id: 'claude-code-vscode-terminal-context-2026-12-13',
    title: 'VS Code: Claude Code pode consultar o terminal e as abas abertas',
    date: '2026-12-13',
    category: 'Claude Code',
    summary:
      'No VS Code, dá para perguntar ao Claude sobre comandos recentes do terminal integrado, com a saída, e sobre os arquivos abertos em abas, sem copiar o erro para o prompt. Nos modos Manual e Accept edits o Claude pede permissão antes de cada consulta, e regras de permissão permitem desativar o acesso. Não está disponível em algumas configurações, como provedores de terceiros ou com telemetria desligada.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/vs-code-reads-terminal-and-tabs',
  },
  {
    id: 'claude-also-shipped-2026-12-12',
    title: 'Novidades da semana de 7 a 11 de dezembro: Claude Desktop e controles para admins',
    date: '2026-12-12',
    category: 'Administração',
    summary:
      'No app Claude Desktop, uma conversa de código apagada por engano pode ser desfeita, mesmo depois de reiniciar o app. Admins podem impedir que se acrescentem comandos fora do sandbox do Claude Code; em organizações que usam o Claude Desktop em 3P, dá para desativar “Sempre permitir” para ações em outros apps e desligar os artifacts ao vivo.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/also-shipped-december-7-2026',
  },
  {
    id: 'claude-code-changelog-2026-12-11-2-1-346',
    title: 'Claude Code 2.1.346: sandbox pode criar repositórios no macOS e novos dados no OpenTelemetry',
    date: '2026-12-11',
    category: 'Claude Code',
    summary:
      'A versão 2.1.346 adiciona sandbox.allowNewRepositories para macOS, que permite a comandos em sandbox clonar ou criar repositórios git dentro do projeto. Também acrescenta error.type e configurações de requisição aos spans do OpenTelemetry, e avisa quando a desinstalação de um plugin pode não ter apagado opções ou segredos salvos.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog',
  },
  {
    id: 'claude-dispatch-retired-2026-12-11',
    title: 'Dispatch no Claude Cowork é aposentado',
    date: '2026-12-11',
    category: 'Recursos',
    summary:
      'O Dispatch no Claude Cowork foi aposentado. Os dados do Dispatch ainda podem ser salvos pelo app Claude Desktop por tempo limitado.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/dispatch-is-now-retired',
  },
  {
    id: 'claude-status-page-uptime-2026-12-11',
    title: 'Uptime da página de status passa a ser medido por requisições bem-sucedidas',
    date: '2026-12-11',
    category: 'Administração',
    summary:
      'O uptime da página de status do Claude passa a ser calculado pela proporção de requisições bem-sucedidas. Ele é mostrado separadamente para cada classe de modelo da API, para o claude.ai e para o Claude Code.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/status-page-uptime-from-requests',
  },
  {
    id: 'claude-artifact-invites-existing-account-2026-12-10',
    title: 'Convites de artifacts podem ser aceitos com a conta Claude que você já tem',
    date: '2026-12-10',
    category: 'Recursos',
    summary:
      'Agora é possível aceitar um convite de artifact com a conta Claude que você já usa, mesmo que o convite tenha sido enviado para um e-mail que você não usa com o Claude.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/accept-artifact-invites-existing-account',
  },
  {
    id: 'claude-admin-api-project-tags-beta-2026-12-10',
    title: 'API de administração para tags de projeto chega em beta',
    date: '2026-12-10',
    category: 'Administração',
    summary:
      'Organizações Claude Enterprise podem definir tags de projeto a partir dos próprios sistemas, em beta. Assim, os relatórios de uso e de custo agrupam os códigos que a empresa já acompanha.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/project-tags-admin-api-beta',
  },
  {
    id: 'claude-code-changelog-2026-12-10-2-1-345',
    title: 'Claude Code 2.1.345: retomada de workflows e troca de modelo para criptoanálise',
    date: '2026-12-10',
    category: 'Claude Code',
    summary:
      'A versão 2.1.345 permite retomar workflows que falharam ou foram interrompidos, pela tecla p em /workflows, sem rodar de novo os agentes que já tinham terminado. Mensagens que as salvaguardas marcam como criptoanálise passam a trocar de modelo automaticamente: o Fable 5.2 vai para o Fable 5.1, e o Opus 5.5 vai para o Opus 5.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog',
  },
  {
    id: 'claude-duet-out-of-research-preview-2026-12-10',
    title: 'Claude Duet sai da prévia de pesquisa',
    date: '2026-12-10',
    category: 'Agentes',
    summary:
      'O Claude Duet, agente que verifica ferramentas conectadas, como e-mail e agenda, e pega tarefas sem esperar pedido, deixa a prévia de pesquisa. Está disponível nos planos Pro, Max, Ultra e Team.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/claude-duet-out-of-research-preview',
  },
  {
    id: 'unified-claude-cmek-2026-12-09',
    title: 'Claude unificado passa a funcionar com chaves de criptografia próprias',
    date: '2026-12-09',
    category: 'Administração',
    summary:
      'O Claude unificado passa a funcionar com chaves de criptografia gerenciadas pelo próprio cliente (CMEK).',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/unified-claude-works-with-cmek',
  },
  {
    id: 'claude-security-center-ga-2026-12-09',
    title: 'Security Center chega ao acesso geral',
    date: '2026-12-09',
    category: 'Administração',
    summary:
      'Donos de organizações Enterprise e os membros que eles escolherem podem revisar as configurações de segurança do chat, do Cowork e do Claude Code.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/security-center-is-generally-available',
  },
  {
    id: 'claude-code-changelog-2026-12-09-2-1-341',
    title: 'Claude Code 2.1.341: customHeadersHelper e acesso somente leitura do Claude Tag ao GitHub',
    date: '2026-12-09',
    category: 'Claude Code',
    summary:
      'A versão 2.1.341 adiciona a configuração customHeadersHelper, que envia cabeçalhos HTTP às requisições ao modelo, útil para gateways que exigem token de curta duração. Também traz um nível somente leitura para repositórios do github.com no Claude Tag e deixa de ler, por padrão, logins salvos de SSH e de nuvem nos comandos em sandbox.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog',
  },
  {
    id: 'claude-tag-slack-ga-2026-12-08',
    title: 'Claude Tag no Slack chega ao acesso geral',
    date: '2026-12-08',
    category: 'Agentes',
    summary:
      'Nos planos Team e Enterprise, as pessoas podem marcar o Claude em um canal em que ele foi adicionado e passar trabalho para ele.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/claude-tag-in-slack-is-generally-available',
  },
  {
    id: 'claude-cyber-safeguards-cryptanalysis-2026-12-08',
    title: 'Política de Uso e salvaguardas de cibersegurança são atualizadas para criptoanálise',
    date: '2026-12-08',
    category: 'Administração',
    summary:
      'A Anthropic amplia as salvaguardas de cibersegurança e atualiza a Política de Uso para impedir novas ou melhores formas de quebrar criptografia amplamente usada.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/cyber-safeguards-cryptanalysis',
  },
  {
    id: 'claude-code-lock-effort-level-2026-12-08',
    title: 'Admins podem travar o nível de esforço no Claude Code',
    date: '2026-12-08',
    category: 'Administração',
    summary:
      'Admins podem travar o nível de esforço para toda a organização no Claude Code, pelas configurações gerenciadas. A opção corresponde à configuração lockedEffortLevel, incluída na versão 2.1.340.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/lock-effort-level',
  },
  {
    id: 'claude-centralized-management-ga-2026-12-08',
    title: 'Gestão centralizada sai do beta e chega ao acesso geral',
    date: '2026-12-08',
    category: 'Administração',
    summary:
      'A gestão centralizada deixa o beta e passa a aceitar mais de um provedor de identidade por empresa.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/centralized-management-is-generally-available',
  },
  {
    id: 'claude-code-changelog-2026-12-07-2-1-339',
    title: 'Claude Code 2.1.339: Haiku 5.5 no /model em Bedrock, Vertex e Foundry',
    date: '2026-12-07',
    category: 'Claude Code',
    summary:
      'A versão 2.1.339 adiciona o Haiku 5.5 ao /model nos provedores Bedrock, Vertex e Foundry. Também chegam Remote Control, /background e /fork ao Code Mode, e um aviso para sessões que se conectam direto à Anthropic ou por gateway, já que a checagem de segurança embutida do modo automático está sendo encerrada.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog',
  },
  {
    id: 'claude-tag-read-only-github-access-2026-12-07',
    title: 'Claude Tag ganha acesso somente leitura ao GitHub',
    date: '2026-12-07',
    category: 'Administração',
    summary:
      'Admins dos planos Team e Enterprise podem permitir que pessoas no Slack façam perguntas sobre um repositório do GitHub sem que o Claude consiga alterá-lo. A opção “Somente leitura” fica em Configurações da organização > Claude Tag > Acesso do Claude. Sem outra permissão, o Claude não envia alterações nem abre pull requests.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/claude-tag-read-only-github-access',
  },
  {
    id: 'claude-inference-hooks-file-checks-2026-12-04',
    title: 'Inference hooks passam a checar arquivos enviados ao claude.ai (beta)',
    date: '2026-12-04',
    category: 'Administração',
    summary:
      'O endpoint de inference hooks da organização pode negar uploads cobertos em conversas e projetos clássicos do claude.ai antes de o Claude armazená-los, com base em detalhes do arquivo, rótulo de sensibilidade da Microsoft ou conteúdo. Está em beta no plano Enterprise e desligado por padrão; um Owner ativa em Configurações da organização > Dados e privacidade > Inference hooks.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/inference-hooks-check-uploaded-files',
  },
  {
    id: 'claude-code-changelog-2026-12-04-2-1-337',
    title: 'Claude Code 2.1.337: /plugin install por endereço git e skills em segundo plano',
    date: '2026-12-04',
    category: 'Claude Code',
    summary:
      'A versão 2.1.337 permite instalar um plugin com /plugin install usando um endereço git@, https:// ou owner/repo, já pronto para uso. Também chega a opção “Run in background” para skills em execução no Desktop, na nuvem e no Remote Control, além de várias correções em sessões, no computer use e na extensão do VS Code.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog',
  },
  {
    id: 'claude-code-changelog-2026-12-03-2-1-336',
    title: 'Claude Code 2.1.336: hooks e barra de status em organizações do Enterprise Admin Console',
    date: '2026-12-03',
    category: 'Claude Code',
    summary:
      'A versão 2.1.336 aplica hooks e barra de status vindos de uma organização gerenciada no Enterprise Admin Console, inclusive os já salvos no console. Também adiciona busca nas listas de comandos do /help e a linha que diz quando a compactação automática desiste.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog',
  },
  {
    id: 'claude-code-changelog-2026-12-03-2-1-335',
    title: 'Claude Code 2.1.335: claude mcp add --web e autocompletar de /model',
    date: '2026-12-03',
    category: 'Claude Code',
    summary:
      'Com a versão 2.1.335, o comando claude mcp add --web adiciona um servidor MCP remoto como conector do claude.ai, em planos pagos. Também chegam o autocompletar com Tab para /model, /effort, /mcp e outros comandos, e o clique em caminhos de arquivo para abri-los ao lado do chat em tela cheia.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog',
  },
  {
    id: 'platform-terraform-provider-beta-2026-12-03',
    title: 'Provedor Terraform da Plataforma Claude em beta',
    date: '2026-12-03',
    category: 'Administração',
    summary:
      'O provedor Terraform permite gerenciar recursos da Plataforma Claude como código, como workspaces, contas de serviço, emissores de Workload Identity Federation e regras de federação. Também gerencia agentes, ambientes, cofres, skills e memórias do Claude Managed Agents, em alguns provedores de nuvem.',
    source: 'Notas de versão da Plataforma Claude',
    url: 'https://platform.claude.com/docs/en/release-notes/overview',
  },
  {
    id: 'claude-mobile-access-control-2026-12-02',
    title: 'Owners podem restringir ou bloquear o acesso pelos apps móveis do Claude',
    date: '2026-12-02',
    category: 'Administração',
    summary:
      'Owners de organizações dos planos Team e Enterprise podem restringir ou bloquear o acesso da organização pelos apps móveis do Claude.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/control-claude-mobile-access',
  },
  {
    id: 'claude-sensitivity-label-blocking-ga-2026-12-02',
    title: 'Bloqueio por rótulo de sensibilidade chega ao acesso geral',
    date: '2026-12-02',
    category: 'Administração',
    summary:
      'O bloqueio por rótulo de sensibilidade (Microsoft Purview) está disponível para todos. O Claude não lê o conteúdo com os rótulos bloqueados pela organização no conector do Microsoft 365 e no Claude para Word, Excel, PowerPoint e Outlook, com base no melhor esforço.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/sensitivity-label-blocking-generally-available',
  },
  {
    id: 'claude-science-moves-into-claude-2026-12-02',
    title: 'Acesso ao Claude Science passa a ser feito pelo Claude (beta)',
    date: '2026-12-02',
    category: 'Recursos',
    summary:
      'O acesso ao Claude Science, em beta, começa a chegar dentro do Claude, na web e no app de desktop. O acesso pelo app independente do Claude Science será encerrado.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/claude-science-moving-into-claude',
  },
  {
    id: 'claude-design-moves-into-claude-2026-12-01',
    title: 'Claude Design passa a funcionar dentro do Claude',
    date: '2026-12-01',
    category: 'Recursos',
    summary:
      'O Claude Design agora fica dentro do Claude. O site independente em claude.ai/design será encerrado em 14 de dezembro, então os projetos devem ser movidos ou baixados antes dessa data.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/claude-design-has-moved-into-claude',
  },
  {
    id: 'claude-auto-connect-ga-2026-12-01',
    title: 'Conexão automática de conectores chega ao acesso geral',
    date: '2026-12-01',
    category: 'Administração',
    summary:
      'Depois que um administrador ativa a conexão automática, os membros com conta correspondente se conectam aos apps compatíveis no primeiro uso, sem tela de login.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/claude-auto-connect-is-generally-available',
  },
  {
    id: 'claude-code-changelog-2026-12-01-2-1-334',
    title: 'Claude Code 2.1.334: busca no /model e REVIEW.md em pastas',
    date: '2026-12-01',
    category: 'Claude Code',
    summary:
      'A versão 2.1.334 adiciona uma caixa de busca ao /model quando a lista tem mais de 25 modelos. O /code-review local passa a seguir arquivos REVIEW.md de pastas acima de uma alteração commitada. Para times e Enterprise, a web ganha a configuração Git providers, desligada por padrão, que limita quais organizações do GitHub podem ser vinculadas.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog',
  },
  {
    id: 'platform-managed-agents-bedrock-2026-12-01',
    title: 'Claude Managed Agents chega em beta no Amazon Bedrock',
    date: '2026-12-01',
    category: 'Agentes',
    summary:
      'O Claude Managed Agents passa a funcionar em beta pelo Amazon Bedrock. A AWS opera o serviço e cobra o uso, e o acesso é controlado pelo AWS IAM.',
    source: 'Notas de versão da Plataforma Claude',
    url: 'https://platform.claude.com/docs/en/release-notes/overview',
  },
  {
    id: 'claude-apple-watch-2026-12-01',
    title: 'Claude para Apple Watch: conversas por voz',
    date: '2026-12-01',
    category: 'Recursos',
    summary:
      'É possível ter conversas por voz com o Claude pelo Apple Watch, em todos os planos. A opção vem desligada por padrão nos planos Enterprise e não está disponível no Claude for Intune nem para algumas organizações.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'claude-monthly-recap-time-2026-12-01',
    title: 'Resumo mensal passa a estimar o tempo com o Claude',
    date: '2026-12-01',
    category: 'Recursos',
    summary:
      'O resumo mensal (Reflect, em Configurações) mostra agora uma estimativa do seu tempo com o Claude, para os dias a partir de 22 de novembro de 2026.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'claude-code-changelog-2026-11-30-2-1-333',
    title: 'Claude Code 2.1.333: REVIEW.md no /code-review e parada de um agente de workflow',
    date: '2026-11-30',
    category: 'Claude Code',
    summary:
      'Com a versão 2.1.333, o /code-review local passa a seguir o arquivo REVIEW.md da raiz do branch padrão do repositório. Claude também pode parar um agente de um workflow enquanto os outros continuam. Chega ainda a variável CLAUDE_CODE_DISABLE_POWERSHELL_PARSER_OVERLAP=1, que impede o parser do PowerShell de rodar junto com a nova tentativa.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog',
  },
  {
    id: 'claude-projects-beta-2026-11-30',
    title: 'Nova versão de projetos entra em beta para Team e Enterprise',
    date: '2026-11-30',
    category: 'Recursos',
    summary:
      'Com a nova versão de projetos, é possível entregar a Claude uma sequência de trabalhos relacionados em uma mesma conversa. O dono da organização ativa o recurso nas configurações; nas organizações Team elegíveis, a ativação padrão começa em 9 de dezembro, salvo se o dono escolher “Keep disabled”.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'claude-mythos-govcloud-2026-11-30',
    title: 'Claude Mythos 5.2 chega ao AWS GovCloud para defesa cibernética verificada',
    date: '2026-11-30',
    category: 'Modelos',
    summary:
      'Organizações verificadas do setor público dos EUA podem usar Claude Mythos 5.2, Opus 5.5 e Sonnet 5.5 para defesa cibernética pelo Amazon Bedrock no AWS GovCloud (US). O acesso ao Mythos depende de aprovação pelo Cyber Verification Program. É a primeira vez que o Mythos está nessa região, também para cargas de trabalho sujeitas a ITAR.',
    source: 'Claude (claude.com)',
    url: 'https://claude.com/resources/articles/claude-mythos-5-2-in-aws-govcloud',
  },
  {
    id: 'claude-ship-beta-2026-11-23',
    title: 'Claude Ship em beta: revisão, correção e aprovação de pull requests',
    date: '2026-11-23',
    category: 'Claude Code',
    summary:
      'Claude Ship reúne o Code Review (já disponível), o PR Steward e o Claude Approvals (estes dois em beta) para revisar, corrigir e aprovar pull requests conforme as políticas de cada equipe. Está disponível nos planos Team e Enterprise para repositórios do GitHub, e o comando /ship chega ao Claude Code e ao app de desktop.',
    source: 'Claude (claude.com)',
    url: 'https://claude.com/resources/articles/introducing-claude-ship',
  },
  {
    id: 'claude-code-changelog-2026-11-25-2-1-332',
    title: 'Claude Code 2.1.332: skills vindas de servidores MCP em beta',
    date: '2026-11-25',
    category: 'Claude Code',
    summary:
      'A versão traz skills de servidores MCP, em beta, que aparecem no menu / no formato servidor:skill. Também chega o evento de hook PreSkillShellCommand, que pode recusar comandos de shell de uma skill ao carregá-la. No Microsoft Foundry, o modelo padrão passa a ser o Sonnet 5.5.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog',
  },
  {
    id: 'claude-monthly-recap-ga-2026-11-24',
    title: 'Resumo mensal sai do beta e passa a incluir sessões do Claude Code e tarefas do Cowork',
    date: '2026-11-24',
    category: 'Recursos',
    summary:
      'O resumo mensal (Reflect, em Configurações) deixa o beta nos planos Free, Pro, Max e Ultra, na web, no Claude Desktop e nos apps iOS e Android. Ele agora pode usar as sessões do Claude Code e as tarefas do Cowork na nuvem, e você pode apagar os resumos guardados.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'claude-artifacts-as-apps-beta-2026-11-24',
    title: 'Artifacts podem ser instalados como apps no Mac e no Windows (beta)',
    date: '2026-11-24',
    category: 'Recursos',
    summary:
      'Um artifact criado pelo Claude pode virar um app no computador, com janela e ícone próprios, e abrir como qualquer outro programa. O recurso está em beta e pode interagir com o sistema operacional, como outros apps.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'claude-connector-file-transfer-beta-2026-11-24',
    title: 'Claude envia arquivos a apps conectados e salva arquivos vindos deles (beta)',
    date: '2026-11-24',
    category: 'Recursos',
    summary:
      'A transferência de arquivos com conectores chega em beta, aos poucos, nos planos Pro, Max e Ultra. Nos planos Team e Enterprise, ela fica disponível quando um proprietário da organização a ativa.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'claude-code-changelog-2026-11-23-2-1-331',
    title: 'Claude Code 2.1.331: Code Mode em Bedrock, Google Cloud, Microsoft Foundry e Claude Platform on AWS',
    date: '2026-11-23',
    category: 'Claude Code',
    summary:
      'A versão leva o Code Mode às sessões de terminal nessas quatro plataformas. O claude doctor passa a mostrar se a API pode ser alcançada, com o status HTTP ou o erro. Também chega a variável CLAUDE_CODE_DISABLE_RESPONSE_COMPRESSION, para proxies que cortam respostas comprimidas.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog',
  },
  {
    id: 'platform-opus-4-5-deprecation-2026-11-23',
    title: 'Claude Opus 4.5 entra em descontinuação na API',
    date: '2026-11-23',
    category: 'Modelos',
    summary:
      'A Anthropic anunciou a descontinuação do Claude Opus 4.5 (claude-opus-4-5), com aposentadoria na API marcada para 22 de janeiro de 2027. A recomendação é migrar para o Claude Opus 5.5.',
    source: 'Notas de versão da Plataforma Claude',
    url: 'https://platform.claude.com/docs/en/release-notes/overview',
  },
  {
    id: 'platform-enterprise-frontier-safeguards-2026-11-23',
    title: 'Enterprise Frontier Safeguards entra em beta na Plataforma Claude',
    date: '2026-11-23',
    category: 'Administração',
    summary:
      'Recurso de retenção zero de dados (ZDR) para organizações elegíveis que usam os modelos mais capazes: a Anthropic não retém prompts nem respostas, e cópias criptografadas vão para um bucket na nuvem da própria organização. Disponível na Plataforma Claude, na Plataforma Claude on AWS e nos Claude Models no Google Cloud.',
    source: 'Notas de versão da Plataforma Claude',
    url: 'https://platform.claude.com/docs/en/release-notes/overview',
  },
  {
    id: 'claude-mobile-new-look-2026-11-20',
    title: 'Claude Mobile ganha visual renovado, começando pelo iOS',
    date: '2026-11-20',
    category: 'Recursos',
    summary:
      'O novo visual chega aos poucos, começando pelo Claude para iOS. Conversas, projetos e plano continuam os mesmos e não há nada para ligar; a nova versão exige iOS 26 ou posterior.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'claude-code-changelog-2026-11-20-2-1-330',
    title: 'Claude Code 2.1.330: login em organizações do Enterprise Admin Console e gráficos automáticos',
    date: '2026-11-20',
    category: 'Claude Code',
    summary:
      'Após claude auth login, o Claude Code aplica as configurações da organização gerenciada no Enterprise Admin Console e usa o provedor de nuvem ou gateway dela. A versão também inclui o easel, um mod embutido que desenha gráficos quando pedido, disponível no Pro, no Max e, onde houver, no Team e no Enterprise, no macOS e no Linux; ele pode ser desligado em /config.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog',
  },
  {
    id: 'computer-use-team-enterprise-beta-2026-11-20',
    title: 'Computer use chega em beta para os planos Team e Enterprise',
    date: '2026-11-20',
    category: 'Recursos',
    summary:
      'O Claude pode ver a tela do usuário e trabalhar nos aplicativos de desktop que forem liberados. Funciona no novo Claude no Claude Desktop e no Claude na web e no celular, quando o Acesso ao computador está ativado; a liberação para as organizações é gradual.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'claude-desktop-release-channel-2026-11-17',
    title: 'Claude Desktop ganha canais de versão: Stable e Latest',
    date: '2026-11-17',
    category: 'Recursos',
    summary:
      'Ao escolher um canal de versão, você define qual versão do Claude Desktop recebe nas atualizações. O canal Stable é o padrão e recebe versões com menos frequência, após mais testes; o Latest recebe uma versão cerca de uma vez por dia.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'platform-linked-billing-2026-11-17',
    title: 'Faturamento vinculado chega em beta na API da Claude',
    date: '2026-11-17',
    category: 'Administração',
    summary:
      'Clientes de um app podem vincular a própria organização Claude e pagar pelo uso do app. O desenvolvedor define billing_policy em cada requisição de /v1/messages ou /v1/chat/completions para escolher quem paga; o recurso funciona para organizações que pagam a Anthropic diretamente pelo uso da API.',
    source: 'Notas de versão da Plataforma Claude',
    url: 'https://platform.claude.com/docs/en/release-notes/overview',
  },
  {
    id: 'claude-code-changelog-2026-11-16',
    title: 'Claude Code: Code Mode passa a funcionar com equipes de agentes',
    date: '2026-11-16',
    category: 'Claude Code',
    summary:
      'Com equipes de agentes ativadas, o Claude Code passa a permitir o Code Mode. Quem já tinha o Code Mode ligado passa a iniciar as sessões com equipes nesse modo.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog',
  },
  {
    id: 'platform-text-watermark-2026-11-16',
    title: 'Texto gerado pelos modelos Claude passa a ter marca d’água',
    date: '2026-11-16',
    category: 'Modelos',
    summary:
      'Textos gerados pelo Claude Opus 4.6, Opus 4.5, Sonnet 4.5 e Haiku 4.5 recebem a marca d’água de texto da Anthropic nas plataformas suportadas. Se a requisição definir temperature, top_p ou top_k com valor não padrão, o texto pode não receber a marca.',
    source: 'Notas de versão da Plataforma Claude',
    url: 'https://platform.claude.com/docs/en/release-notes/overview',
  },
  {
    id: 'claude-code-changelog-2026-11-13',
    title: 'Claude Code no VS Code ganha sugestões de próximo prompt e login pelo Console',
    date: '2026-11-13',
    category: 'Claude Code',
    summary:
      'No VS Code, o Claude Code passa a mostrar sugestões do próximo prompt no terminal, que a tecla Tab aceita; a opção promptSuggestionEnabled: false no settings.json as desliga. Também chegam login pelo Console que não cria chave de API e um campo para colar a URL de redirecionamento ao autenticar em servidores MCP via SSH, WSL e contêineres.',
    source: 'Changelog do Claude Code',
    url: 'https://code.claude.com/docs/en/changelog',
  },
  {
    id: 'managed-agents-self-hosted',
    title: 'Claude Managed Agents passa a poder rodar na sua própria infraestrutura',
    date: '2026-11-12',
    category: 'Agentes',
    summary:
      'A Plataforma Claude lançou o Managed Agents autohospedado: a organização roda todo o serviço e guarda agentes, sessões e histórico de sessões na própria infraestrutura. O servidor envia as requisições de modelo ao provedor escolhido, que é a Anthropic por padrão. O acesso é solicitado à equipe de conta da Anthropic.',
    source: 'Notas de versão da Plataforma Claude',
    url: 'https://platform.claude.com/docs/en/release-notes/overview',
  },
  {
    id: 'claude-meetings-beta',
    title: 'Claude Meetings chega em beta para Team e Enterprise',
    date: '2026-11-12',
    category: 'Recursos',
    summary:
      'Beta que permite adicionar o Claude a uma chamada do Google Meet como participante visível, que faz anotações, responde perguntas e cria artefatos, como documentos, quadros e slides, durante a reunião. Disponível nos planos Team e Enterprise, no Claude e no Claude Desktop.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'fable-mythos-5-2',
    title: 'Claude Fable 5.2 e Claude Mythos 5.2',
    date: '2026-11-09',
    category: 'Modelos',
    summary:
      'Fable e Mythos são o mesmo modelo de base; o Fable traz salvaguardas fortes de cibersegurança e biologia para ficar disponível a todos, e o Mythos vai para organizações aprovadas nos programas de verificação. A Anthropic informa geração até 30% mais rápida que a 5.1 e preço menor: US$ 8 por milhão de tokens de entrada e US$ 40 de saída, com modo rápido opcional. Para a maior parte do trabalho de código e conhecimento, a própria empresa recomenda começar pelo Opus 5.5.',
    source: 'Anthropic',
    url: 'https://www.anthropic.com/claude-fable-and-mythos-5-2',
  },
  {
    id: 'cost-code-tags',
    title: 'Gasto por código de custo com tags de projeto (beta)',
    date: '2026-11-06',
    category: 'Administração',
    summary:
      'Organizações Enterprise elegíveis podem marcar projetos com os códigos que já usam, como código de cobrança ou número de caso, e acompanhar a maior parte do gasto por tag.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'enterprise-security-controls',
    title: 'Novos controles de segurança e administração para o Claude Enterprise',
    date: '2026-11-05',
    category: 'Administração',
    summary:
      'Centro de segurança, hooks de inferência, gestão centralizada e controles de acesso adicionais, vários em beta, voltados a equipes de segurança.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'personal-finance',
    title: 'Personal Finance chega ao Claude, em beta',
    date: '2026-11-05',
    category: 'Recursos',
    summary:
      'Beta que permite ligar contas bancárias, cartões e investimentos ao Claude para ver saldos e gastos num lugar só. Disponível nos planos Pro, Max e Ultra, apenas nos Estados Unidos.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'agent-skills-aaif',
    title: 'Anthropic doa o padrão Agent Skills para a Agentic AI Foundation',
    date: '2026-10-22',
    category: 'Skills',
    summary:
      'O formato aberto de Agent Skills passa a ser mantido pela Agentic AI Foundation, com a proposta de seguir neutro em relação a fornecedores e guiado pela comunidade.',
    source: 'Anthropic',
    url: 'https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation',
  },
  {
    id: 'claude-duet',
    title: 'Claude Duet abre prévia de pesquisa',
    date: '2026-10-21',
    category: 'Agentes',
    summary:
      'Aplicativo em que o Claude trabalha como agente proativo. Entrou no ar como research preview por lista de espera; a central de ajuda indica disponibilidade nos planos Pro, Max e Ultra, apenas nos Estados Unidos.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'haiku-5-5',
    title: 'Lançamento do Claude Haiku 5.5',
    date: '2026-10-07',
    category: 'Modelos',
    summary:
      'Segundo a Anthropic, é o modelo pequeno mais rápido e mais barato da linha, pensado para tarefas de grande volume como resumo, subagentes e uso de navegador.',
    source: 'Anthropic',
    url: 'https://www.anthropic.com/claude-haiku-5-5',
  },
  {
    id: 'api-credits',
    title: 'Créditos mensais de API nos planos Max e Team',
    date: '2026-10-07',
    category: 'Planos',
    summary:
      'Os planos Max e Team passam a incluir créditos mensais de API para rodar aplicações e agentes próprios. É preciso vincular uma organização do Console nas configurações de cobrança.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'sonnet-5-5',
    title: 'Lançamento do Claude Sonnet 5.5',
    date: '2026-09-28',
    category: 'Modelos',
    summary:
      'Segundo a Anthropic, o Sonnet 5.5 é mais rápido e tem custo menor que o Opus 5.5, como alternativa para a maior parte das tarefas.',
    source: 'Anthropic',
    url: 'https://www.anthropic.com/claude-sonnet-5-5',
  },
  {
    id: 'build-plugins',
    title: 'Portal para publicar plugins no diretório do Claude',
    date: '2026-09-25',
    category: 'Plugins',
    summary:
      'Quem cria plugins passa a submetê-los ao diretório do Claude por um portal próprio, acompanhar a revisão e ver dados de uso depois que o plugin entra no ar.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'opus-5-5',
    title: 'Lançamento do Claude Opus 5.5',
    date: '2026-09-22',
    category: 'Modelos',
    summary:
      'A Anthropic apresenta o Opus 5.5 com foco em programação agêntica e trabalho de conhecimento, com custo de execução menor que o Opus 5 em cargas típicas.',
    source: 'Anthropic',
    url: 'https://www.anthropic.com/claude-opus-5-5',
  },
  {
    id: 'design-todos-planos',
    title: 'Claude Design, Slides e Docs em qualquer conversa e em todos os planos',
    date: '2026-09-16',
    category: 'Recursos',
    summary:
      'Passa a ser possível pedir um design, um deck ou um documento em qualquer conversa, inclusive no Claude Code. Os artifacts ficam disponíveis em todos os planos, incluindo o gratuito; nos planos Enterprise seguem em beta.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
  {
    id: 'context-engineering-claude-5',
    title: 'Anthropic publica as “novas regras de engenharia de contexto” para a geração Claude 5',
    date: '2026-07-24',
    category: 'Claude Code',
    summary:
      'Em post de Thariq Shihipar no blog oficial, a Anthropic diz ter removido mais de 80% do prompt de sistema do Claude Code para modelos como o Claude Opus 5 e o Claude Fable 5, sem perda mensurável nas avaliações de programação. O texto contrasta práticas antigas e novas: regras → julgamento, exemplos → interfaces, tudo de cara → divulgação progressiva, repetição → descrições simples, memória em CLAUDE.md → memória automática e especificações simples → referências ricas. Publicado em julho; entra aqui por ser a base do guia sobre CLAUDE.md.',
    source: 'Blog da Anthropic',
    url: 'https://claude.com/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models',
  },
];
