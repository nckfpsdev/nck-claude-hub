/**
 * Novidades verificadas. Só entra aqui o que tem fonte oficial e data publicada.
 * Conferido nas notas de versão e no site da Anthropic em 10/11/2026; o item de 24/07/2026 foi conferido na página do blog em 15/11/2026.
 * Ordem: mais recente primeiro (o build também ordena por data).
 */
const RELEASE_NOTES = 'https://support.claude.com/en/articles/12138966-release-notes';

export const UPDATES = [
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
    id: 'claude-driver-release-channel-2026-11-17',
    title: 'Claude Desktop ganha canais de versão: Stable e Latest',
    date: '2026-11-17',
    category: 'Recursos',
    summary:
      'Ao escolher um canal de versão, você define qual versão do Claude Desktop recebe nas atualizações. O canal Stable é o padrão e recebe versões com menos frequência, após mais testes; o Latest recebe uma versão cerca de uma vez por dia.',
    source: 'Notas de versão do Claude',
    url: RELEASE_NOTES,
  },
