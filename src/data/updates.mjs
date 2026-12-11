/**
 * Novidades verificadas. Só entra aqui o que tem fonte oficial e data publicada.
 * Conferido nas notas de versão e no site da Anthropic em 10/11/2026; o item de 24/07/2026 foi conferido na página do blog em 15/11/2026.
 * Ordem: mais recente primeiro (o build também ordena por data).
 */
const RELEASE_NOTES = 'https://support.claude.com/en/articles/12138966-release-notes';

export const UPDATES = [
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
    id: 'claude-tag-read-only-github-access-2026-12-07',
    title: 'Claude Tag ganha acesso somente leitura ao GitHub',
    date: '2026-12-07',
    category: 'Administração',
    summary:
      'Admins dos planos Team e Enterprise podem permitir que pessoas no Slack façam perguntas sobre um repositório do GitHub sem que o Claude consiga alterá-lo. A opção “Somente leitura” fica em Configurações da organização > Claude Tag > Acesso do Claude. Sem outra permissão, o Claude não envia alterações nem abre pull requests.',
    source: 'Changelog do Claude (claude.com)',
    url: 'https://claude.com/changelog/claude-tag-read-only-github-access',
  },
