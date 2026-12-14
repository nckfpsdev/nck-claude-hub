// Configuração global do site. Edite aqui.
export const SITE = {
  name: 'Nck | Claude Hub',
  shortName: 'Nck',
  description:
    'Hub independente e curado sobre o ecossistema Claude: skills, plugins, MCP servers, guias práticos e novidades verificadas.',
  // Defina SITE_URL no ambiente (ex.: na Vercel) para gerar canonical e Open Graph absolutos.
  url: process.env.SITE_URL ? process.env.SITE_URL.replace(/\/$/, '') : '',
  locale: 'pt_BR',
  // Perfis públicos do Nck. Deixe null para não exibir.
  github: 'https://github.com/nckfpsdev/nck-claude-hub',
  instagram: 'https://www.instagram.com/nckdevoficial',
  // Data da última conferência de links e comandos.
  verifiedAt: '2026-12-14',
};

export const NAV = [
  { label: 'Início', href: 'index.html', key: 'inicio' },
  { label: 'Skills', href: 'biblioteca.html?categoria=skills', key: 'skills' },
  { label: 'Plugins', href: 'biblioteca.html?categoria=plugins', key: 'plugins' },
  { label: 'Guias', href: 'guias.html', key: 'guias' },
  { label: 'Atualizações', href: 'atualizacoes.html', key: 'atualizacoes' },
  { label: 'Sobre', href: 'sobre.html', key: 'sobre' },
];

export const CATEGORIES = [
  { id: 'skills', label: 'Skills' },
  { id: 'plugins', label: 'Plugins' },
  { id: 'mcp', label: 'MCP Servers' },
  { id: 'claude-code', label: 'Claude Code' },
  { id: 'automacao', label: 'Automação' },
  { id: 'produtividade', label: 'Produtividade' },
  { id: 'memoria', label: 'Memória e contexto' },
  { id: 'desenvolvimento', label: 'Desenvolvimento' },
  { id: 'design', label: 'Design e interface' },
  { id: 'conteudo', label: 'Conteúdo e vídeo' },
];

// Origem do recurso — metadado editorial, não selo de qualidade.
export const ORIGINS = {
  anthropic: 'Oficial Anthropic',
  vendor: 'Oficial do fornecedor',
  community: 'Comunidade',
};
