/**
 * Guias editoriais. Blocos aceitos (além dos da biblioteca):
 *   { type: 'h3', text }                       subtítulo de passo
 *   { type: 'diagram' }                         diagrama Graphify + Obsidian
 *   { type: 'stat', value, label, text }        número com ressalva obrigatória
 *   { type: 'compare', columns: [{ title, items[] }] }
 *   { type: 'links', items: [{ label, href, meta }] }
 */

const p = (text) => ({ type: 'p', text });
const h3 = (text) => ({ type: 'h3', text });
const list = (...items) => ({ type: 'list', items });
const code = (env, codeStr, title) => ({ type: 'code', env, code: codeStr, title });
const note = (text, title) => ({ type: 'callout', tone: 'info', title, text });
const warn = (text, title) => ({ type: 'callout', tone: 'warn', title, text });

import { EXTRA_GUIDES } from './guides-extra.mjs';
import { GUIDES_NOV15_DEV } from './guides-nov15-dev.mjs';
import { GUIDES_NOV15_VIDEO } from './guides-nov15-video.mjs';
import { GUIDES_NOV15_PROMPTS } from './guides-nov15-prompts.mjs';

const BASE_GUIDES = [
  {
    slug: 'graphify-obsidian',
    title: 'Graphify + Obsidian: como ajudar o Claude a consumir menos tokens',
    shortTitle: 'Graphify + Obsidian',
    subtitle: 'Um mapa do seu projeto e uma memória persistente para suas decisões.',
    description:
      'Passo a passo para instalar o Graphify e organizar um vault do Obsidian, com o que esperar de verdade da economia de tokens.',
    kicker: 'Guia em destaque',
    tags: ['Claude Code', 'Memória e contexto', 'Tokens'],
    readingTime: '12 min',
    updatedAt: '2026-11-04',
    featured: true,
    resources: ['graphify', 'obsidian-skills'],
    sources: [
      { label: 'Graphify no GitHub', href: 'https://github.com/Graphify-Labs/graphify' },
      { label: 'Como o Graphify funciona (benchmark)', href: 'https://github.com/Graphify-Labs/graphify/blob/v8/docs/how-it-works.md' },
      { label: 'Pacote graphifyy no PyPI', href: 'https://pypi.org/project/graphifyy/' },
      { label: 'Obsidian', href: 'https://obsidian.md/' },
      { label: 'kepano/obsidian-skills', href: 'https://github.com/kepano/obsidian-skills' },
    ],
    sections: [
      {
        id: 'introducao',
        heading: 'Por que juntar as duas ferramentas',
        blocks: [
          p('Para responder perguntas sobre um projeto, um agente de código costuma buscar e ler arquivos. Em projetos grandes, boa parte do contexto vai embora nessa etapa: abrir arquivos só para descobrir onde algo está definido ou o que depende do quê.'),
          p('O **Graphify** monta um grafo de conhecimento do projeto. Em vez de varrer pastas, o agente consulta as relações já mapeadas e abre apenas o que interessa.'),
          p('O **Obsidian** guarda o que não está no código: decisões, contexto de clientes, notas de projeto e resumos de sessão, tudo em arquivos Markdown que você controla.'),
          p('Juntos, eles organizam o contexto e reduzem leitura repetida. Quanto isso economiza depende do tamanho do projeto, do tipo de pergunta, de como você recupera as informações e de manter grafo e notas atualizados.'),
          note('Este guia propõe um fluxo de trabalho. Nenhuma das ferramentas cria memória automática por conta própria: o efeito depende de configuração e de hábito.', 'Expectativa honesta'),
        ],
      },
      {
        id: 'graphify',
        kicker: '01',
        heading: 'Graphify: o mapa do projeto',
        blocks: [
          h3('Passo 1 — Instale o Graphify'),
          p('Requisito: **Python 3.10 ou mais novo**. A forma recomendada pelo projeto é instalar a CLI em um ambiente isolado com o `uv`:'),
          code('terminal', 'uv tool install graphifyy\ngraphify install'),
          p('Se você prefere `pip`:'),
          code('terminal', 'pip install graphifyy\ngraphify install'),
          list(
            'O nome do pacote é `graphifyy`, com dois “y”. Outros pacotes `graphify*` no PyPI não são do projeto oficial.',
            'O comando da CLI é `graphify`.',
            '`uv tool install` cria um ambiente separado e evita boa parte dos problemas de Python e PATH. Se o comando não for encontrado depois, rode `uv tool update-shell`.',
            'Esses comandos rodam no terminal do sistema, não dentro do Claude Code.',
            '`graphify install` detecta o assistente instalado e registra a skill do Graphify.',
          ),
          h3('Passo 2 — Gere o mapa do projeto'),
          p('Abra o Claude Code com a pasta do projeto como diretório de trabalho e rode o comando de barra:'),
          code('claude-code', '/graphify .'),
          p('O Graphify cria a pasta `graphify-out/` com três arquivos: `graph.json` (o grafo completo, que pode ser consultado a qualquer momento), `GRAPH_REPORT.md` (conceitos principais, conexões e perguntas sugeridas) e `graph.html` (visualização interativa no navegador).'),
          p('O código é analisado localmente por AST, sem chamadas ao modelo. Já documentos, PDFs e imagens passam por uma etapa semântica que usa o modelo do seu assistente, então essa primeira extração tem custo de tokens.'),
          h3('Passo 3 — Configure o uso contínuo'),
          p('Com o grafo pronto, rode uma vez no projeto:'),
          code('terminal', 'graphify claude install'),
          p('Isso grava uma configuração de projeto que orienta o Claude Code a consultar o grafo em perguntas sobre o código, preferindo consultas pontuais como `graphify query "<pergunta>"` a varrer arquivos. No Claude Code, um hook também sugere o caminho do grafo antes de buscas e leituras de arquivos.'),
          warn('A configuração orienta, não proíbe. O Claude ainda vai abrir arquivos quando precisar editar código, conferir um detalhe ou quando o grafo estiver desatualizado.', 'O agente continua lendo código'),
          h3('Mantenha o grafo atualizado'),
          p('Um grafo velho induz a respostas erradas. Atualize depois de mudanças relevantes, ou instale o hook de git para reconstruir a cada commit:'),
          code('projeto', 'graphify update .\ngraphify hook install'),
        ],
      },
      {
        id: 'obsidian',
        kicker: '02',
        heading: 'Obsidian: a memória organizada',
        blocks: [
          h3('Passo 1 — Instale o Obsidian e crie um vault'),
          p('O [Obsidian](https://obsidian.md/) é um aplicativo de notas local-first: tudo fica em arquivos Markdown no seu computador. Instale, crie um vault (uma pasta comum) e use uma estrutura simples:'),
          code('projeto', 'vault/\n├── inbox/\n├── projects/\n├── clients/\n├── decisions/\n└── wiki/', 'Estrutura sugerida'),
          list(
            '`inbox/` — entrada rápida: ideias e notas ainda não organizadas.',
            '`projects/` — uma nota (ou pasta) por projeto, com contexto e resumos de sessão.',
            '`clients/` — contexto de clientes. Cuidado redobrado com dados pessoais.',
            '`decisions/` — registro de decisões: o que foi decidido, quando e por quê.',
            '`wiki/` — conhecimento reutilizável: padrões, comandos, explicações.',
          ),
          p('O Obsidian não registra sozinho o que o agente faz. As notas existem porque você ou o agente escrevem nelas.'),
          h3('Passo 2 — Instale as skills do Obsidian'),
          p('Dentro do Claude Code:'),
          code('claude-code', '/plugin marketplace add kepano/obsidian-skills\n/plugin install obsidian@obsidian-skills'),
          p('As [skills](https://github.com/kepano/obsidian-skills) ensinam o agente a escrever no formato do Obsidian: wikilinks, propriedades, Bases e Canvas. A capacidade real de ler e escrever no vault depende das permissões de arquivo do agente, das integrações disponíveis e de onde o vault está.'),
          h3('Passo 3 — Crie um fluxo de memória de sessão'),
          p('Cole uma instrução como esta nas instruções do projeto (por exemplo, no `CLAUDE.md`) e ajuste o caminho do vault:'),
          code('prompt', 'Ao final de cada sessão, salve uma nota no meu vault do Obsidian contendo um resumo do trabalho realizado, as decisões tomadas, os arquivos relevantes e os próximos passos.\n\nNo início de cada nova sessão, consulte a nota mais recente relacionada ao projeto antes de continuar.\n\nUtilize apenas as informações necessárias para a tarefa atual e evite reler documentos completos quando um resumo atualizado for suficiente.\n\nAntes de registrar informações sensíveis ou dados de clientes, solicite minha autorização.', 'Instrução de memória de sessão'),
          note('É um fluxo operacional proposto, não um recurso nativo de memória. Ele só funciona se o agente tiver acesso à pasta do vault e se você mantiver o hábito.', 'Configuração necessária'),
        ],
      },
      {
        id: 'integracao',
        kicker: '03',
        heading: 'Integrando o mapa e a memória',
        blocks: [
          {
            type: 'compare',
            columns: [
              { title: 'Graphify cuida de', items: ['Estrutura do projeto', 'Relações no código', 'Navegação pela arquitetura', 'Descoberta de dependências relevantes'] },
              { title: 'Obsidian cuida de', items: ['Resumos de sessão', 'Decisões', 'Notas de projeto', 'Contexto de clientes', 'Documentação contínua'] },
            ],
          },
          { type: 'diagram' },
          p('O Graphify também exporta o grafo como notas do Obsidian, para você navegar pelo projeto dentro do vault:'),
          code('claude-code', '/graphify . --obsidian'),
          p('Por padrão, a exportação vai para `graphify-out/obsidian/`. Para gravar em outro lugar, informe o destino, trocando `<caminho-do-vault>` pelo caminho da pasta (por exemplo, `~/vault/wiki/projeto-x`):'),
          code('claude-code', '/graphify . --obsidian --obsidian-dir <caminho-do-vault>'),
          p('Em versões recentes, a CLI também oferece a exportação como subcomando:'),
          code('terminal', 'graphify export obsidian --dir <caminho-do-vault>'),
          warn('Opções mudam entre versões. Confira com `graphify --help` qual forma a sua versão aceita. Prefira exportar para uma subpasta dedicada do vault, e não para a raiz.', 'Confira a sua versão'),
          p('A exportação é de mão única: o Graphify gera notas a partir do grafo. Grafo e vault não se sincronizam sozinhos nos dois sentidos — para refletir mudanças, gere a exportação de novo.'),
        ],
      },
      {
        id: 'economia',
        kicker: '04',
        heading: 'Quanto dá para economizar, de verdade',
        blocks: [
          {
            type: 'stat',
            value: '71,5x',
            label: 'menos tokens por consulta em um teste específico do Graphify',
            text: 'Esse resultado foi relatado pelo projeto Graphify em um conjunto de 52 arquivos, comparando consultas ao grafo com a leitura direta dos arquivos. Não representa uma economia garantida em qualquer projeto.',
          },
          p('No mesmo documento, o projeto mostra que o efeito cai com o tamanho do material: em um conjunto de 4 arquivos a redução relatada foi de 5,4x, e em uma biblioteca sintética de 6 arquivos ficou em torno de 1x. Com poucos arquivos, tudo já cabe no contexto e o ganho é de organização, não de compressão.'),
          list(
            'A construção inicial do grafo consome tokens.',
            'Projetos pequenos tendem a ver pouca redução.',
            'A complexidade da pergunta muda o resultado: perguntas amplas puxam mais contexto.',
            'O benchmark compara o custo de contexto de consultas específicas, não a sua fatura inteira.',
            'A economia total depende de todo o fluxo: conversas longas, anexos e ferramentas ligadas também pesam.',
            'Um grafo desatualizado ou incompleto é menos útil e pode exigir leituras extras.',
          ),
          p('Os números vêm do próprio projeto, não de uma avaliação independente. Eles também não indicam, por si só, que as respostas do modelo ficam mais corretas.'),
        ],
      },
    ],
  },
  {
    slug: 'economizar-tokens',
    title: '7 hábitos para o seu limite do Claude render mais',
    shortTitle: 'Economizar tokens',
    subtitle: 'O que realmente pesa no uso, e o que fazer a respeito.',
    description:
      'Respostas mais diretas, conversas mais curtas, o modelo certo para cada tarefa e menos ferramentas ligadas sem necessidade.',
    kicker: 'Produtividade',
    tags: ['Tokens', 'Claude', 'Claude Code'],
    readingTime: '7 min',
    updatedAt: '2026-11-04',
    resources: ['caveman', 'code-review-graph', 'markitdown'],
    sources: [
      { label: 'Central de ajuda do Claude', href: 'https://support.claude.com/' },
      { label: 'Documentação do Claude', href: 'https://docs.claude.com/' },
      { label: 'code-review-graph', href: 'https://github.com/tirth8205/code-review-graph' },
    ],
    sections: [
      {
        id: 'como-funciona',
        heading: 'Primeiro, o que é um token',
        blocks: [
          p('Token é o pedaço de texto que o modelo lê e escreve. Entra na conta tudo o que está na conversa: suas mensagens, as respostas, os arquivos anexados e as definições das ferramentas ligadas. A conversa inteira é considerada a cada nova mensagem, por isso chats longos e anexos pesados consomem o limite mais rápido.'),
          note('Nenhum destes hábitos tem porcentagem garantida de economia. O efeito depende de como você usa o Claude. Para regras atuais de limite, consulte a [central de ajuda](https://support.claude.com/).', 'Sem promessas'),
        ],
      },
      {
        id: 'respostas-diretas',
        kicker: '01',
        heading: 'Peça respostas diretas',
        blocks: [
          p('Introduções, repetição da pergunta e resumos no fim ocupam espaço e voltam para o contexto a cada mensagem. Uma instrução fixa resolve. No app, ela vai nas instruções da conta ou do projeto:'),
          code('prompt', 'Responda de forma direta: sem introdução, sem repetir minha pergunta e sem resumo no final. Use frases curtas. Em tarefas, faça e mostre só o resultado.'),
          p('Quando quiser uma explicação completa — para estudar, por exemplo — peça isso naquela mensagem.'),
        ],
      },
      {
        id: 'mapa-do-codigo',
        kicker: '02',
        heading: 'Dê um mapa do código ao Claude Code',
        blocks: [
          p('Em projetos de programação, ferramentas de grafo como o [Graphify](recursos/graphify.html) e o [code-review-graph](recursos/code-review-graph.html) ajudam o agente a abrir só os arquivos relevantes. O ganho é maior em repositórios grandes. O guia [Graphify + Obsidian](guias/graphify-obsidian.html) detalha o processo.'),
        ],
      },
      {
        id: 'modelo-certo',
        kicker: '03',
        heading: 'Use o modelo certo para cada tarefa',
        blocks: [
          p('Modelos maiores consomem mais. Reserve o mais capaz para tarefas longas e difíceis, use um intermediário para o dia a dia e o mais leve para tarefas simples e repetitivas. Os preços atuais de cada modelo estão na [documentação oficial](https://docs.claude.com/).'),
          p('No Claude Code, `/model` troca o modelo e `/effort` ajusta o nível de esforço para tarefas simples.'),
        ],
      },
      {
        id: 'documentos',
        kicker: '04',
        heading: 'Não reenvie o mesmo PDF em todo chat',
        blocks: [
          p('PDFs são processados como texto e, em muitos casos, também como imagem de cada página. Se você só precisa do conteúdo, resuma uma vez em um chat separado e trabalhe com o texto limpo:'),
          code('prompt', 'Leia este documento com atenção. Remova repetições e formatação. Extraia só as informações principais e devolva em texto simples, em tópicos.'),
          p('Para documentos usados com frequência, um Projeto do Claude evita reenviar o arquivo. Se gráficos ou imagens importam, envie só as páginas necessárias. Ferramentas como o [MarkItDown](recursos/markitdown.html) convertem arquivos em Markdown antes.'),
        ],
      },
      {
        id: 'conversas-curtas',
        kicker: '05',
        heading: 'Troque de conversa sem perder o contexto',
        blocks: [
          p('Uma conversa muito longa fica mais cara a cada mensagem. Antes de começar outra, peça um resumo para levar adiante:'),
          code('prompt', 'Quando eu escrever RESUMO, resuma nossa conversa em 5 a 7 tópicos com todo o contexto importante, as decisões e os trechos de código relevantes, pronto para eu colar em um chat novo.'),
          p('No Claude Code, `/compact` resume a conversa e libera espaço, e `/context` mostra o que está ocupando o contexto.'),
        ],
      },
      {
        id: 'ferramentas',
        kicker: '06',
        heading: 'Desligue o que você não está usando',
        blocks: [
          list(
            'Conectores e servidores MCP ligados adicionam definições ao contexto. No Claude Code, `/mcp` lista e permite desativar cada um.',
            'Pensamento estendido e níveis altos de esforço valem para problemas difíceis, não para rotina.',
            'Busca na web só quando a informação precisa ser atual.',
            'Mantenha instruções de projeto curtas e remova arquivos que não usa mais.',
          ),
        ],
      },
      {
        id: 'acompanhe',
        kicker: '07',
        heading: 'Acompanhe o seu uso',
        blocks: [
          p('No app, a área de uso nas configurações mostra o consumo da sessão atual e quando o limite renova. No Claude Code, o comando é `/usage`. Olhar isso de vez em quando mostra o que mais pesa no seu dia.'),
          list('Junte perguntas sobre o mesmo assunto em uma mensagem.', 'Seja claro de primeira: pedidos vagos geram idas e vindas.', 'Um assunto por conversa.'),
        ],
      },
    ],
  },
  {
    slug: 'cursos-gratuitos',
    title: 'Cursos gratuitos de IA com certificado ou selo',
    shortTitle: 'Cursos gratuitos',
    subtitle: 'Nove cursos de Anthropic, Google, Microsoft e IBM para estudar no seu ritmo.',
    description: 'Uma seleção de cursos gratuitos com comprovante de conclusão, e uma ordem sugerida conforme o seu nível.',
    kicker: 'Aprendizado',
    tags: ['Cursos', 'Certificado'],
    readingTime: '5 min',
    updatedAt: '2026-11-04',
    resources: [],
    sources: [
      { label: 'Anthropic Academy', href: 'https://anthropic.skilljar.com/' },
      { label: 'Google Skills', href: 'https://www.skills.google/' },
      { label: 'Microsoft Learn', href: 'https://learn.microsoft.com/pt-br/training/' },
      { label: 'IBM SkillsBuild', href: 'https://skills.yourlearning.ibm.com/' },
    ],
    sections: [
      {
        id: 'antes',
        heading: 'Antes de começar',
        blocks: [
          p('Os cursos da Anthropic emitem **certificado de conclusão**. Os do Google, da Microsoft e da IBM emitem um **selo digital** (badge) que fica no seu perfil e pode ser compartilhado.'),
          note('Preço, regras e idioma mudam com o tempo. Confira a página oficial de cada curso antes de começar.', 'Confira antes'),
        ],
      },
      {
        id: 'anthropic',
        kicker: '01',
        heading: 'Anthropic Academy',
        blocks: [
          p('Em inglês, no seu ritmo, com certificado no fim. Se travar em algum trecho, peça ao Claude para explicar em português.'),
          {
            type: 'links',
            items: [
              { label: 'Claude 101', href: 'https://anthropic.skilljar.com/claude-101', meta: 'Uso do Claude no dia a dia' },
              { label: 'AI Fluency: Framework & Foundations', href: 'https://anthropic.skilljar.com/ai-fluency-framework-foundations', meta: 'Método para trabalhar com IA de forma eficiente e responsável' },
              { label: 'AI Fluency for students', href: 'https://anthropic.skilljar.com/ai-fluency-for-students', meta: 'Versão para estudantes; faça o anterior antes' },
            ],
          },
        ],
      },
      {
        id: 'google',
        kicker: '02',
        heading: 'Google Skills',
        blocks: [
          p('Em inglês, com login da conta Google. Os três fazem parte da trilha introdutória de IA generativa.'),
          {
            type: 'links',
            items: [
              { label: 'Introduction to Generative AI', href: 'https://www.skills.google/course_templates/536', meta: 'Cerca de 45 min · bom primeiro passo' },
              { label: 'Introduction to Large Language Models', href: 'https://www.skills.google/course_templates/539', meta: 'Cerca de 1 h' },
              { label: 'Responsible AI: Applying AI Principles with Google Cloud', href: 'https://www.skills.google/course_templates/388', meta: 'Cerca de 2 h' },
            ],
          },
        ],
      },
      {
        id: 'microsoft',
        kicker: '03',
        heading: 'Microsoft Learn',
        blocks: [
          p('Em português, com conta Microsoft. Cada módulo concluído gera um selo no perfil do Learn.'),
          {
            type: 'links',
            items: [
              { label: 'Introdução aos conceitos de IA', href: 'https://learn.microsoft.com/pt-br/training/modules/get-started-ai-fundamentals/', meta: 'Cerca de 40 min' },
              { label: 'Introdução à IA generativa e aos agentes', href: 'https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/', meta: 'Cerca de 37 min' },
            ],
          },
        ],
      },
      {
        id: 'ibm',
        kicker: '04',
        heading: 'IBM SkillsBuild',
        blocks: [
          p('O mais longo da lista: trilha com testes e simulações práticas. O selo é emitido pelo Credly. A conta é para maiores de 18 anos.'),
          {
            type: 'links',
            items: [{ label: 'Artificial Intelligence Fundamentals', href: 'https://skills.yourlearning.ibm.com/activity/PLAN-7913EE1DB030', meta: 'Algumas horas · pede login com IBMid' }],
          },
        ],
      },
      {
        id: 'ordem',
        heading: 'Por onde começar',
        blocks: [
          list(
            '**Nunca estudou IA:** comece pelos módulos da Microsoft (em português) e depois o Introduction to Generative AI do Google.',
            '**Já usa IA no trabalho:** vá direto para o Claude 101 e o AI Fluency: Framework & Foundations.',
            '**É estudante:** AI Fluency: Framework & Foundations e, em seguida, AI Fluency for students.',
            '**Quer o selo mais completo:** a trilha da IBM.',
          ),
          p('Faça um de cada vez. Estudar com o Claude aberto ao lado, pedindo explicações e perguntas de revisão, ajuda a fixar o conteúdo.'),
        ],
      },
    ],
  },
  {
    slug: 'primeira-semana-claude-code',
    title: 'Sua 1ª semana no Claude Code, dia a dia',
    shortTitle: 'Primeira semana',
    subtitle: 'Sete dias, 10 a 15 minutos por dia, numa pasta só.',
    description:
      'Do zero ao Claude Code instalado, com permissões sob controle, um CLAUDE.md, uma skill, um subagente e uma rotina que gasta menos limite.',
    kicker: 'Para começar',
    tags: ['Claude Code', 'Iniciante', 'Rotina'],
    readingTime: '15 min',
    updatedAt: '2026-11-08',
    resources: ['anthropic-skills', 'caveman'],
    sources: [
      { label: 'Documentação do Claude Code', href: 'https://code.claude.com/docs' },
      { label: 'Central de ajuda do Claude', href: 'https://support.claude.com/' },
      { label: 'Marketplace de plugins', href: 'https://claude.com/marketplace' },
    ],
    sections: [
      {
        id: 'antes',
        heading: 'Antes de começar',
        blocks: [
          p('O Claude Code é a versão do Claude que trabalha com os arquivos do seu computador. Ele roda no terminal e também na aba Code do app do Claude para computador.'),
          list(
            '**Plano pago:** Pro, Max, Ultra, Team, Enterprise ou créditos da API. O plano gratuito não inclui o Claude Code.',
            '**Sistema:** Windows 10 (1809 ou mais novo), macOS 13 ou mais novo, ou Ubuntu 20.04 ou mais novo.',
            '**Máquina:** 4 GB de memória e internet.',
          ),
          note('Tudo acontece numa pasta só, que nasce no dia 1 e cresce até o dia 7. O Claude Code muda rápido: se algo estiver diferente na sua tela, rode `/help`.', 'Como usar'),
        ],
      },
      {
        id: 'dia-1',
        kicker: '01',
        heading: 'Dia 1 — Instalar e fazer o primeiro pedido',
        blocks: [
          p('Abra o terminal (no Windows, o PowerShell; no Mac, o Terminal) e cole a linha do seu sistema. O comando não mostra progresso: espere terminar.'),
          code('terminal', 'curl -fsSL https://claude.ai/install.sh | bash', 'Mac ou Linux'),
          code('terminal', 'irm https://claude.ai/install.ps1 | iex', 'Windows (PowerShell)'),
          p('Feche e abra o terminal, e confirme com `claude --version`. Depois crie a sua pasta e entre nela:'),
          code('terminal', 'mkdir minha-semana\ncd minha-semana\nclaude'),
          p('Na primeira vez, o login abre no navegador. Depois fica salvo. Escreva o primeiro pedido em português normal: ele lê os arquivos da pasta sozinho, você não precisa colar nada.'),
          warn('Se aparecer `claude is not recognized` no Windows, o sistema não achou o programa: a pasta `%USERPROFILE%\\.local\\bin` precisa estar no PATH. No Mac, o equivalente é `$HOME/.local/bin`. A documentação oficial tem as linhas prontas para os dois casos.', 'Deu erro?'),
        ],
      },
      {
        id: 'dia-2',
        kicker: '02',
        heading: 'Dia 2 — Permissões e modo plano',
        blocks: [
          p('Antes de dar trabalho grande, aprenda a controlar o que ele faz sozinho. O atalho **Shift+Tab** alterna os modos de permissão: num deles o Claude pesquisa e escreve um plano sem tocar em nada, e espera a sua aprovação para executar.'),
          p('Use o modo plano sempre que a tarefa mexa em vários arquivos ou em algo que você não quer refazer.'),
          code('claude-code', 'Antes de mexer em qualquer arquivo, monta um plano pra organizar\nesta pasta por mês e espera a minha aprovação.'),
          note('Os modos e os nomes mudaram ao longo das versões do Claude Code. Rode `/help` para ver os atalhos da versão que você tem instalada.', 'Confira na sua versão'),
        ],
      },
      {
        id: 'dia-3',
        kicker: '03',
        heading: 'Dia 3 — CLAUDE.md: ensine uma vez, vale sempre',
        blocks: [
          p('O `CLAUDE.md` é um arquivo de texto que o Claude Code lê no começo de toda conversa. O que vale para todos os projetos fica em `~/.claude/CLAUDE.md`; o que vale só para uma pasta fica num `CLAUDE.md` dentro dela.'),
          p('O comando `/init` cria um primeiro rascunho a partir da pasta, e `/memory` abre o arquivo para editar. Escreva curto: quanto mais específico, mais ele segue.'),
          code('projeto', '# CLAUDE.md\n\n## Quem eu sou\n[Seu nome], [o que você faz]. Meu público: [quem é].\n\n## Tom\nCurto. Direto. Português do Brasil, do jeito que eu falo.\n\n## Regras\n- Pergunte antes de fazer uma mudança grande.\n- Antes de escrever, leia a pasta /marca.\n- Não invente números: se não souber, diga que não sabe.\n\n## Onde estão as coisas\n- /marca: cores, fontes, logo e o documento "como eu escrevo"\n- /ofertas: produtos, preços e links', 'Modelo de CLAUDE.md'),
        ],
      },
      {
        id: 'dia-4',
        kicker: '04',
        heading: 'Dia 4 — Skills: o procedimento que você não repete mais',
        blocks: [
          p('Uma skill é uma pasta com um arquivo `SKILL.md` que ensina uma tarefa do seu jeito. As suas ficam em `~/.claude/skills/<nome>/SKILL.md`. O campo `name` vira o comando e o `description` diz ao Claude quando usar a skill sem você pedir.'),
          code('projeto', '---\nname: relatorio-semanal\ndescription: Transforma minhas anotações da semana no resumo de sexta\npro cliente. Use quando eu pedir o relatório da semana.\n---\n\n# Relatório semanal\n\n1. Leia references/modelo.md e siga a estrutura.\n2. Puxe das minhas anotações as 3 maiores vitórias da semana.\n3. Liste o que ficou pendente e o próximo passo de cada item.\n4. No máximo 200 palavras, no tom do arquivo como-eu-escrevo.md.\n5. Termine com uma pergunta pro cliente.', '~/.claude/skills/relatorio-semanal/SKILL.md'),
          p('Se você pede a mesma coisa toda semana, vira skill. Usou e não gostou? Peça "ajusta a skill relatorio-semanal pra escrever no meu tom" e o Claude edita o arquivo.'),
        ],
      },
      {
        id: 'dia-5',
        kicker: '05',
        heading: 'Dia 5 — Plugins e MCP',
        blocks: [
          p('Um plugin instala de uma vez skills, agentes, hooks e servidores MCP. A loja oficial já vem configurada: `/plugin` abre o catálogo, e a vitrine na web fica em [claude.com/marketplace](https://claude.com/marketplace).'),
          code('claude-code', '/plugin install commit-commands@claude-plugins-official'),
          p('O MCP é o padrão aberto que liga o Claude Code a outras ferramentas e APIs. No terminal, fora da sessão:'),
          code('terminal', 'claude mcp add --transport http notion https://mcp.notion.com/mcp'),
          p('`claude mcp list` lista e `claude mcp remove <nome>` remove. Dentro da sessão, `/mcp` mostra o status, faz o login e liga ou desliga cada servidor.'),
          warn('Só ligue servidores em que você confia: conteúdo vindo de fora pode trazer instruções escondidas para o agente. Desligue o que não usa, porque cada servidor ligado ocupa contexto.', 'Segurança'),
        ],
      },
      {
        id: 'dia-6',
        kicker: '06',
        heading: 'Dia 6 — Subagentes e tarefas agendadas',
        blocks: [
          p('O Claude pode dividir o trabalho com subagentes, cada um com a própria conversa. Basta pedir, ou criar um agente seu em `~/.claude/agents/`.'),
          code('projeto', '---\nname: revisor\ndescription: Revisa textos antes de publicar. Use depois de escrever\nqualquer post, e-mail ou página.\ntools: Read, Grep\n---\n\nVocê é um revisor exigente. Leia o texto e aponte:\n1. Erros de português.\n2. Frases longas demais (mais de 20 palavras).\n3. Qualquer número sem fonte.\nDevolva uma lista curta, do mais grave pro menos grave.', '~/.claude/agents/revisor.md'),
          p('As tarefas agendadas rodam sozinhas no horário que você escolher. As que rodam no seu computador precisam do app aberto e da máquina acordada; as que rodam na nuvem funcionam com o computador desligado.'),
          code('claude-code', 'Usa 3 subagentes em paralelo: um pesquisa [concorrente A], outro\n[concorrente B] e outro [concorrente C]. No fim, junta tudo numa\ntabela com preço, oferta e diferencial.'),
        ],
      },
      {
        id: 'dia-7',
        kicker: '07',
        heading: 'Dia 7 — Gaste menos limite',
        blocks: [
          p('O comando `/usage` mostra o seu consumo, os limites e as estatísticas da sessão. `/context` mostra o que está ocupando o contexto agora, e `/compact` resume a conversa para liberar espaço.'),
          list(
            'Troque de modelo conforme a tarefa: `/model` para escolher, `/effort` para baixar o esforço em tarefas simples.',
            'Desligue os servidores MCP que não usa nesta sessão.',
            'Uma conversa por assunto. Conversa longa fica mais cara a cada mensagem.',
            'Dê um mapa do projeto ao agente, em vez de deixá-lo abrir arquivo por arquivo.',
          ),
          note('O guia [Graphify + Obsidian](guias/graphify-obsidian.html) e o guia [7 hábitos](guias/economizar-tokens.html) detalham essa parte.', 'Para ir além'),
        ],
      },
      {
        id: 'creditos',
        heading: 'Crédito',
        blocks: [
          p('Este roteiro de sete dias foi adaptado de um e-book gratuito publicado por **@clubedasskills**. O texto aqui foi reescrito e os comandos foram conferidos na documentação oficial.'),
        ],
      },
    ],
  },
  {
    slug: 'claude-no-maximo',
    title: 'O Claude no máximo, em 5 níveis',
    shortTitle: 'Claude em 5 níveis',
    subtitle: 'Configure uma vez para ele já saber quem você é e como você trabalha.',
    description:
      'Contexto, skills, agentes, ferramentas conectadas e critério editorial — um nível por vez, do mais simples ao mais avançado.',
    kicker: 'Configuração',
    tags: ['Claude', 'Claude Code', 'Configuração'],
    readingTime: '11 min',
    updatedAt: '2026-11-08',
    resources: ['anthropic-skills', 'notion-mcp', 'claude-duet'],
    sources: [
      { label: 'Documentação do Claude Code', href: 'https://code.claude.com/docs' },
      { label: 'Central de ajuda do Claude', href: 'https://support.claude.com/' },
      { label: 'Skills prontas da Anthropic', href: 'https://github.com/anthropics/skills' },
    ],
    sections: [
      {
        id: 'intro',
        heading: 'Não existe prompt mágico',
        blocks: [
          p('Quem tira mais do Claude não decorou uma frase secreta: configurou o Claude uma vez para ele já saber quem é a pessoa, como ela trabalha e onde estão as coisas dela. Faça um nível por vez.'),
          p('Parte disso é no app do Claude e parte no Claude Code. O Claude Code, as tarefas agendadas e o Claude no Chrome pedem plano pago.'),
        ],
      },
      {
        id: 'nivel-1',
        kicker: '01',
        heading: 'Nível 1 — Contexto',
        blocks: [
          p('**Um CLAUDE.md sobre você.** O que vale para tudo fica em `~/.claude/CLAUDE.md`; o que vale para uma pasta fica dentro dela. `/init` cria um rascunho e `/memory` abre para editar.'),
          p('**Fale em vez de digitar.** No app, toque no microfone e despeje o pedido falando: você dá muito mais contexto do que digitando.'),
          p('**Ligue a memória.** Nas configurações, ative a busca nas conversas antigas e a memória gerada a partir delas. Conversas dentro de um projeto ficam numa memória separada daquele projeto.'),
          p('**Mostre, não descreva.** Mande 2 ou 3 exemplos do que você gosta, ou um print do visual que você quer.'),
          code('projeto', '# Como eu escrevo\n\n- Frases curtas. Uma ideia por parágrafo.\n- Falo como amigo, não como marca.\n- Sem jargão. Se precisar de um termo técnico, explico em uma frase.\n- Começo pelo resultado, depois explico o como.\n\n## 3 textos meus que eu gosto\n1. [cole aqui]\n2. [cole aqui]\n3. [cole aqui]', 'como-eu-escrevo.md'),
        ],
      },
      {
        id: 'nivel-2',
        kicker: '02',
        heading: 'Nível 2 — Skills',
        blocks: [
          p('Uma skill ensina uma tarefa uma vez e fica disponível como comando. A pasta da skill pode ter arquivos de referência, como um modelo ou exemplos antigos, e o `SKILL.md` diz quando ler cada um.'),
          p('A Anthropic publica skills prontas em [anthropics/skills](https://github.com/anthropics/skills). No Claude Code, `/plugin` abre o catálogo oficial.'),
          note('A [biblioteca deste hub](biblioteca.html?categoria=skills) reúne skills da comunidade com instalação e pontos de atenção.', 'Onde achar mais'),
        ],
      },
      {
        id: 'nivel-3',
        kicker: '03',
        heading: 'Nível 3 — Agentes',
        blocks: [
          p('**Modo plano primeiro.** No Claude Code, o Shift+Tab alterna os modos; no modo plano ele pesquisa e monta o plano sem mexer em nada.'),
          p('**Tarefas agendadas.** Na aba Code do app para computador, em Scheduled, você cria uma tarefa diária, de dias úteis ou semanal. A local roda com o app aberto; a da nuvem roda com o computador desligado.'),
          p('**Subagentes.** O Claude divide o trabalho com outros agentes, cada um com a própria conversa. **Hooks** são regras que rodam sempre, num momento fixo — por exemplo, depois de cada arquivo editado.'),
          code('claude-code', 'Cria uma tarefa agendada pra todo dia útil às 8h: lê a minha agenda\ne os e-mails de ontem e me entrega um resumo com o que é urgente.\nDeixa só rascunhos, não envia nada.'),
        ],
      },
      {
        id: 'nivel-4',
        kicker: '04',
        heading: 'Nível 4 — Ferramentas conectadas',
        blocks: [
          p('Nas configurações do Claude, em conectores, você liga Gmail, Google Drive, Google Agenda, Notion e outros. Os conectores usam o padrão MCP, o mesmo do Claude Code.'),
          list(
            '**Google Agenda:** resumo do dia e marcação de reunião.',
            '**Gmail:** rascunho de respostas e busca de e-mails antigos.',
            '**Google Drive:** ler e resumir documentos e planilhas.',
            '**Notion:** anotações, tarefas e base de conhecimento.',
            '**Canva ou Figma:** se você cria peças ou telas.',
          ),
          p('O **Claude no Chrome** é uma extensão que deixa o Claude navegar, clicar e preencher no navegador, nos planos pagos.'),
          code('prompt', 'Olha a minha agenda de amanhã e os e-mails não respondidos\ne me diz o que eu preciso preparar.', 'Para testar'),
        ],
      },
      {
        id: 'nivel-5',
        kicker: '05',
        heading: 'Nível 5 — Critério',
        blocks: [
          p('O que separa um texto bom de um texto com cara de IA não é a ferramenta, é o critério de quem revisa.'),
          list(
            'Peça 3 opções bem diferentes, em vez de pedir uma e ficar ajustando.',
            'Peça para o Claude revisar o próprio texto como um editor exigente.',
            'Dê retorno específico: "corta a introdução, abre com o número, no máximo 3 linhas".',
            'Crie um estilo próprio no app, a partir de textos seus.',
            'Leia tudo antes de publicar. A última palavra é sempre sua.',
          ),
          code('prompt', 'Antes de me entregar, confira:\n- Abriu com o resultado, não com uma introdução?\n- Tem alguma frase que dá pra cortar sem perder nada? Corte.\n- Tirou as palavras de encher linguiça: "vale ressaltar", "além\n  disso", "no mundo de hoje", "mergulhar", "jornada".\n- Nenhum número que eu não te passei.\n- Está no tom do como-eu-escrevo.md?\nSe algum item falhar, corrija antes de mostrar.', 'Checklist'),
        ],
      },
      {
        id: 'ordem',
        heading: 'Por onde começar',
        blocks: [
          list(
            '**Hoje:** escreva o seu CLAUDE.md e o seu "como eu escrevo", e ligue a memória.',
            '**Esta semana:** escolha a tarefa que você mais repete e transforme numa skill.',
            '**Depois:** um agente agendado. Comece pelo resumo da manhã.',
          ),
        ],
      },
    ],
  },
  {
    slug: 'unslop',
    title: 'unslop: tire a cara de IA das suas telas',
    shortTitle: 'unslop',
    subtitle: 'A skill que audita o visual, escolhe uma direção e refaz em nove passadas.',
    description:
      'Instalação da skill unslop no Claude Code, como funciona a auditoria e os pedidos prontos para painel, landing page, ícones, textos e gráficos.',
    kicker: 'Design',
    tags: ['Design', 'Claude Code', 'Interface'],
    readingTime: '9 min',
    updatedAt: '2026-11-08',
    resources: ['unslop', 'ui-ux-pro-max', 'impeccable'],
    sources: [
      { label: 'unslop no GitHub', href: 'https://github.com/heydamir/unslop' },
      { label: 'Licença CC BY 4.0', href: 'https://github.com/heydamir/unslop/blob/main/LICENSE' },
    ],
    sections: [
      {
        id: 'o-que-e',
        heading: 'O problema que ela resolve',
        blocks: [
          p('App gerado por IA costuma sair com a mesma cara: gradiente roxo, cards brilhando, emoji em cada rótulo e título que serviria para qualquer produto. A **unslop** é uma skill gratuita criada pelo designer Damir Sokolovsky que tira essa aparência.'),
          p('Ela olha a sua tela, lista cada sinal, escolhe uma direção a partir do que o produto faz e arruma o visual em nove passadas. As funções, os textos que importam e a ordem das seções continuam iguais.'),
          p('Funciona em painéis, apps e landing pages feitos em Next.js, React, Vue, Svelte, Tailwind ou HTML puro, e também num site no ar quando você só tem o link.'),
        ],
      },
      {
        id: 'instalacao',
        kicker: '01',
        heading: 'Instale a skill',
        blocks: [
          p('Você precisa do Claude Code, que vem nos planos pagos, e do projeto numa pasta do computador. O caminho mais direto do README copia a skill para a sua pasta de skills:'),
          code('terminal', 'git clone https://github.com/heydamir/unslop\nmkdir -p ~/.claude/skills && cp -r unslop/skills/unslop ~/.claude/skills/'),
          p('Prefere que o próprio Claude faça? Abra o Claude Code e peça:'),
          code('claude-code', 'Instala pra mim a skill unslop do repositório oficial\nhttps://github.com/heydamir/unslop: copia a pasta skills/unslop\npara ~/.claude/skills/unslop. Depois confere se o arquivo\n~/.claude/skills/unslop/SKILL.md existe e me avisa.'),
          p('Quer a skill só num projeto? Peça para copiar para `.claude/skills/` dentro da pasta dele. Depois, digite `/` e veja se o `unslop` aparece na lista.'),
        ],
      },
      {
        id: 'como-roda',
        kicker: '02',
        heading: 'Como ela trabalha',
        blocks: [
          list(
            '**Auditoria.** Lista cada sinal de visual de IA e onde ele está.',
            '**Direção.** Descreve o que o produto faz e para quem, o jeito dele em duas ou três palavras, onde a cor entra e um detalhe que só ele tem. Aqui ela para e espera você confirmar.',
            '**Nove passadas**, nesta ordem: espaçamento, cor, ícones, textos, tipografia, layout, detalhes, imagens e movimento. Cada uma vale para a tela inteira antes da próxima.',
            '**Conferência.** Ela revisa a lista do começo e mostra o que mudou.',
          ),
          note('Se a tela já estiver boa, ela diz isso e sugere ajustes pequenos em vez de refazer tudo. Se tiver só um pouco de cara de IA, faz um polimento e mantém as suas cores e a sua marca.', 'Ela não refaz à força'),
        ],
      },
      {
        id: 'pedidos',
        kicker: '03',
        heading: 'Pedidos prontos',
        blocks: [
          h3('O painel inteiro'),
          code('claude-code', '/unslop o painel principal do app [nome da tela ou caminho do arquivo].\nMe mostra a auditoria e a direção antes de mexer.'),
          h3('A landing page'),
          code('claude-code', '/unslop a landing page do meu site. Mantém as seções na mesma ordem\ne não inventa números nem depoimentos.'),
          h3('Só os ícones'),
          code('claude-code', '/unslop só os ícones do app: tira os emojis e usa um conjunto só de\nícones de linha, todos do mesmo tamanho e da mesma espessura.'),
          h3('Só os textos'),
          code('claude-code', '/unslop só os textos desta tela: tira exclamação, saudação no título\ne palavra de propaganda, põe a referência nos números (tipo "+12% em\nrelação ao mês passado") e escreve o que cada coisa faz.'),
          h3('Os gráficos'),
          code('claude-code', '/unslop os gráficos do painel: no máximo duas cores, grade discreta\ne uma cor de destaque só no que importa.'),
          h3('A sua direção'),
          p('A direção sai do que o seu produto faz. Evite palavras como *moderno*, *limpo* ou *premium*: a skill não aceita, porque servem para qualquer app.'),
          code('claude-code', '/unslop a tela inicial. O produto é [o que ele faz e pra quem].\nQuero que ele pareça [2 ou 3 palavras concretas, tipo calmo,\nexato e acolhedor].'),
        ],
      },
      {
        id: 'extras',
        kicker: '04',
        heading: 'Site no ar e vídeo de antes e depois',
        blocks: [
          p('Para arrumar um site do qual você só tem o link, ou para gerar o vídeo de antes e depois, a skill precisa do Playwright. Rode dentro da pasta do projeto:'),
          code('projeto', 'npm install -D playwright\nnpx playwright install chromium'),
          p('O vídeo também precisa do ffmpeg instalado e disponível no PATH.'),
          warn('A licença é CC BY 4.0: você pode usar, alterar e distribuir, inclusive comercialmente, desde que credite Damir Sokolovsky e aponte para o repositório. O vídeo gerado já sai com esse crédito.', 'Licença e crédito'),
        ],
      },
      {
        id: 'sinais',
        kicker: '05',
        heading: 'O que costuma entregar uma tela gerada por IA',
        blocks: [
          list(
            'Gradiente roxo e azul no fundo, nos cards e nos botões, e texto em gradiente.',
            'Brilho colorido em volta de tudo e manchas desfocadas atrás do conteúdo.',
            'Tudo destacado ao mesmo tempo: quando tudo chama atenção, nada chama.',
            'Emoji no lugar de ícone, e o brilhinho de "IA" em cada rótulo.',
            'Etiquetas "PRO", "New" e "Beta" espalhadas pela tela.',
            'Rótulo em maiúsculas espaçadas e títulos com peso 800 ou 900 em tudo.',
            'Números em formatos misturados e porcentagem sem referência.',
            'Saudação no título, no lugar do nome da página.',
            'Espaçamento no chute, cada distância de um tamanho.',
            'Topo de página de modelo pronto: selo, título genérico e bolha 3D brilhante.',
          ),
        ],
      },
    ],
  },
  {
    slug: 'agentic-os',
    title: 'Agentic OS: painel, voz e memória no seu computador',
    shortTitle: 'Agentic OS',
    subtitle: 'Claude Code, Obsidian e voz local em duas telas que leem o mesmo cofre.',
    description:
      'Instalação do Agentic OS pelo próprio Claude Code, as duas portas do sistema, a voz que roda na sua máquina e como trocar os botões pelas suas skills.',
    kicker: 'Fluxo de trabalho',
    tags: ['Claude Code', 'Obsidian', 'Voz'],
    readingTime: '8 min',
    updatedAt: '2026-11-08',
    resources: ['agentic-os', 'obsidian-skills'],
    sources: [
      { label: 'Agentic OS no GitHub', href: 'https://github.com/ctskool/agentic-os-starter-v2' },
      { label: 'Obsidian', href: 'https://obsidian.md/' },
      { label: 'faster-whisper', href: 'https://github.com/SYSTRAN/faster-whisper' },
      { label: 'kokoro-onnx', href: 'https://github.com/thewh1teagle/kokoro-onnx' },
    ],
    sections: [
      {
        id: 'o-que-e',
        heading: 'O que é',
        blocks: [
          p('O Agentic OS é um projeto aberto, com licença MIT, que junta num painel só o Claude Code fazendo o trabalho, o Obsidian guardando a memória, uma voz que roda no seu computador e botões para as suas skills.'),
          p('São duas portas para o mesmo sistema: o painel Jarvis, no navegador, e o painel dentro do Obsidian. Você não precisa saber programar — quem instala é o próprio Claude Code.'),
        ],
      },
      {
        id: 'requisitos',
        kicker: '01',
        heading: 'O que você precisa',
        blocks: [
          list(
            '**Plano pago do Claude.** O Claude Code não vem no plano gratuito.',
            '**Obsidian**, o app de notas gratuito. Pode ser um cofre novo ou um que você já usa.',
            '**Programas de apoio:** Node e Python. O README traz as versões exatas, que mudam entre releases — confira antes de começar.',
            '**Espaço em disco.** Só a voz baixa cerca de 1,3 GB.',
          ),
        ],
      },
      {
        id: 'instalar',
        kicker: '02',
        heading: 'Instale com um pedido',
        blocks: [
          p('Abra o Claude Code e cole o pedido. Ele clona o projeto, vê o que falta na sua máquina, pergunta qual cofre do Obsidian usar e testa tudo no fim. Quando pedir permissão para instalar algo, leia antes de aprovar.'),
          code('claude-code', 'Clona o https://github.com/ctskool/agentic-os-starter-v2 em ~/agentic-os\ne configura pra mim. Me explica cada passo antes de rodar, fala comigo\nem português e me pergunta antes de instalar qualquer programa.'),
          p('Se algo não funcionar, peça a checagem do próprio projeto:'),
          code('projeto', 'node aos.mjs doctor'),
        ],
      },
      {
        id: 'duas-portas',
        kicker: '03',
        heading: 'As duas portas',
        blocks: [
          p('O **painel do Obsidian** mostra o plano do dia, as prioridades, a agenda e os botões de tarefa; os relatórios ficam no cofre como notas que você lê e edita. O **painel Jarvis** abre no navegador, em tela cheia, com os terminais do Claude Code e a voz.'),
          p('No cofre, as pastas principais são `daily-notes/` (o plano de cada dia), `inbox/` (notas e relatórios que chegam) e `content/` (guias e artigos). O `CLAUDE.md` do cofre é o mapa que o Claude lê para saber onde fica cada coisa.'),
        ],
      },
      {
        id: 'voz',
        kicker: '04',
        heading: 'A voz',
        blocks: [
          p('A voz usa dois projetos abertos: o **faster-whisper**, que transforma a sua fala em texto, e o **kokoro-onnx**, que lê a resposta em voz alta. Os dois rodam no seu computador, então o áudio não sai dele. O texto do pedido vai para o Claude, como qualquer mensagem.'),
          p('No Mac, Control + Option + J; no Windows, Ctrl + Alt + J. Espere o sinal, fale e faça uma pausa: o silêncio envia o pedido.'),
          note('Na primeira vez, o sistema pede permissão para o microfone. Confira se o app que está pedindo é mesmo o Obsidian, ou o seu navegador no caso do Jarvis.', 'Permissão de microfone'),
        ],
      },
      {
        id: 'skills',
        kicker: '05',
        heading: 'Troque os botões pelas suas skills',
        blocks: [
          p('O sistema vem com tarefas prontas, como planejar o dia e resumo da manhã. Em *Customize dashboard* você escolhe os botões, e a escolha aparece nos dois painéis.'),
          code('prompt', 'Olhando o que eu fiz com você nos últimos 30 dias, que tarefas eu\nrepito e que poderiam virar skill? Monte uma tabela com a área, a\ntarefa, um nome curto pra skill e se ela pode rodar sozinha num\nhorário ou se eu preciso conferir antes. Comece pelas 3 que mais\nme economizam tempo.', 'Para descobrir as suas skills'),
        ],
      },
      {
        id: 'cuidados',
        heading: 'Cuidados',
        blocks: [
          list(
            'Os serviços rodam só no seu computador, no endereço 127.0.0.1. Não exponha o painel para a internet.',
            'Os pedidos ao Claude usam a sua conta e podem levar o conteúdo das notas que a tarefa lê.',
            'As tarefas que vêm com o sistema escrevem rascunhos e relatórios: não enviam mensagem, não publicam e não apagam notas. As suas skills seguem as regras que você escrever nelas.',
            'O Jev, que classifica os pedidos de voz, é opcional e usa a OpenRouter, paga à parte. A chave é colada numa página local — nunca no chat.',
          ),
        ],
      },
    ],
  },
  {
    slug: 'claude-duet',
    title: 'Claude Duet: o que é, e a versão que dá para montar aqui',
    shortTitle: 'Claude Duet',
    subtitle: 'Prévia de pesquisa só nos EUA — e um resumo automático que funciona hoje.',
    description:
      'O que a Anthropic diz sobre o Duet, o que ele exige, e como montar um resumo da manhã com tarefas agendadas enquanto ele não chega ao Brasil.',
    kicker: 'Agentes',
    tags: ['Claude', 'Agentes', 'Tarefas agendadas'],
    readingTime: '8 min',
    updatedAt: '2026-11-08',
    resources: ['claude-duet'],
    sources: [
      { label: 'Como começar a usar o Claude Duet', href: 'https://support.claude.com/en/articles/17631495-get-started-with-claude-duet' },
      { label: 'Notas de versão do Claude', href: 'https://support.claude.com/en/articles/12138966-release-notes' },
      { label: 'Conectores do Claude', href: 'https://claude.ai/customize/connectors' },
    ],
    sections: [
      {
        id: 'o-que-e',
        heading: 'O que é o Duet',
        blocks: [
          p('O Claude Duet é um aplicativo da Anthropic em que o Claude age como agente: você conversa com ele por mensagem, como faria com uma pessoa, e ele trabalha nos apps que você conectou, continuando mesmo com o app fechado.'),
          p('Antes de enviar uma mensagem, pagar, assinar ou apagar qualquer coisa, ele pede a sua aprovação.'),
          warn('A central de ajuda da Anthropic descreve o Duet como **research preview**, por lista de espera, **apenas nos Estados Unidos**, nos planos Pro, Max e Ultra. Não está disponível em Team e Enterprise, e não há data anunciada para o Brasil. A prévia foi aberta em 21 de outubro de 2026.', 'Disponibilidade, conferida em 08/11/2026'),
          list(
            'Durante a prévia, vem incluído nos planos Pro, Max e Ultra, sem custo extra.',
            'Consome os limites do seu plano no mesmo ritmo das conversas — inclusive as verificações que ele faz sozinho.',
            'Não dá para escolher o modelo.',
            'Alguns conectores funcionam com limitações, e o Microsoft 365 ainda não está disponível.',
          ),
        ],
      },
      {
        id: 'conectores',
        kicker: '01',
        heading: 'O que conectar primeiro',
        blocks: [
          p('O Duet usa os mesmos conectores que você liga no Claude, então dá para deixar tudo pronto agora. Nas configurações, em Conectores, ligue nesta ordem:'),
          list(
            '**E-mail e agenda.** É deles que sai o resumo da manhã.',
            '**Arquivos.** Para ele achar contrato, planilha e apresentação sem você mandar.',
            '**Conversa da equipe.** Ajuda no resumo, com as limitações de cada conector.',
            '**Ferramentas de vendas e cobrança**, se você usa.',
          ),
          note('Comece pelos dois primeiros e só adicione o resto quando o resumo da manhã já estiver útil. Cada conector ligado ocupa contexto.', 'Um de cada vez'),
        ],
      },
      {
        id: 'versao-br',
        kicker: '02',
        heading: 'A sua versão, hoje',
        blocks: [
          p('Sem o Duet, o caminho mais próximo são as **tarefas agendadas** do Claude. Você escreve o pedido uma vez e escolhe o horário; o Claude roda sozinho e deixa o resultado pronto.'),
          p('No app para computador, na aba Code, em Scheduled, crie uma tarefa nova, cole o pedido e escolha os dias e o horário. Esse tipo roda no seu computador: o app precisa estar aberto e a máquina acordada. Para rodar com o computador desligado, crie a tarefa na nuvem.'),
          p('Na primeira execução, acompanhe: quando ele pedir permissão para usar um conector, autorize para que as próximas rodem sem travar.'),
          warn('A diferença para o Duet é que aqui ele não te procura sozinho — você abre o resultado. E vale a regra de ouro: peça sempre o rascunho, nunca o envio direto.', 'O que muda'),
        ],
      },
      {
        id: 'prompts',
        kicker: '03',
        heading: 'Os pedidos',
        blocks: [
          h3('Resumo da manhã'),
          code('prompt', 'Você é o meu assistente. Olha o meu e-mail das últimas 24 horas e a\nminha agenda de hoje e me entrega:\n\n1. Os 3 assuntos que mais precisam de mim hoje, em ordem de\nurgência, com o motivo em uma frase.\n2. Os e-mails que pedem resposta, cada um com um rascunho curto no\nmeu tom. Não envie nada: deixa só o rascunho.\n3. As reuniões do dia, com horário e o que eu preciso levar pra cada\numa.\n4. Conversas paradas há mais de 3 dias que eu deveria cobrar.\n\nSe a tarefa rodar depois das 12h, avisa no topo que o resumo está\natrasado.'),
          h3('Preparar uma reunião'),
          code('prompt', 'Monta um resumo sobre a [EMPRESA OU PESSOA] pra minha reunião das\n[HORÁRIO]. Usa os e-mails que já trocamos, os arquivos com esse nome\ne o que tiver no site deles. Me entrega: quem são, o que já\nconversamos, o que está pendente dos dois lados e 3 perguntas que eu\ndevo fazer. Uma página no máximo.'),
          h3('Limpar a caixa de entrada'),
          code('prompt', 'Separa os e-mails da minha caixa de entrada desta semana em três\ngrupos: precisa de mim, só pra ler e pode arquivar. Mostra a lista de\ncada grupo com remetente e assunto. Não arquive nem apague nada:\nespera eu confirmar o grupo "pode arquivar".'),
        ],
      },
      {
        id: 'cuidados',
        heading: 'Antes de ligar qualquer coisa',
        blocks: [
          list(
            '**Gasta o seu limite.** Tanto o Duet quanto as tarefas agendadas consomem o limite do plano. Comece com uma por dia.',
            '**Ele erra.** A própria Anthropic avisa que o agente pode ler uma conversa errado ou errar o que é urgente. Leia o rascunho antes de aprovar.',
            '**Cuidado com o que ele lê.** E-mails e páginas podem trazer instruções escondidas para enganar o agente. Por isso os pedidos acima terminam sempre em rascunho.',
            '**Senha nunca vai no chat.** Se um site pedir login, use o campo próprio do aplicativo.',
          ),
        ],
      },
    ],
  },
  {
    slug: 'marca-pessoal-claude-design',
    title: 'Kit de marca pessoal com o Claude Design',
    shortTitle: 'Marca pessoal',
    subtitle: 'Um bloco de dados no começo de todo prompt, e a mesma identidade em tudo.',
    description:
      'Banner, destaque, posts e carrosséis com a mesma cara, usando o Claude Design — e o que ele não faz.',
    kicker: 'Design',
    tags: ['Claude Design', 'Marca', 'Conteúdo'],
    readingTime: '9 min',
    updatedAt: '2026-11-08',
    resources: ['claude-design'],
    sources: [
      { label: 'O que são artifacts', href: 'https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them' },
      { label: 'Notas de versão do Claude', href: 'https://support.claude.com/en/articles/12138966-release-notes' },
    ],
    sections: [
      {
        id: 'intro',
        heading: 'A ideia',
        blocks: [
          p('Montar a marca inteira de uma vez, com a mesma cara em tudo. O segredo é um só: um **bloco de dados** com quem você é, que vai no começo de todo prompt. Muda o bloco, muda a marca; os prompts continuam os mesmos.'),
          p('O design é feito no **Claude Design**, a parte do Claude que cria peças visuais e exporta em PDF, PPTX ou HTML, ou envia para o Canva. Desde setembro de 2026, a central de ajuda diz que os artifacts, incluindo Claude Design, Slides e Docs, estão em todos os planos, inclusive no gratuito; nos planos Enterprise estão em beta.'),
          warn('O Claude não gera fotos de pessoas. Os retratos do passo 2 saem de outra ferramenta; depois você sobe as imagens no Claude Design para montar as peças.', 'O que ele não faz'),
        ],
      },
      {
        id: 'bloco',
        kicker: '01',
        heading: 'Preencha o seu bloco de dados',
        blocks: [
          p('Uma vez só. Use apenas fatos reais: número que você não pode provar não entra. Não sabe as suas cores e fontes? Deixe em branco e peça três opções no passo seguinte.'),
          code('prompt', '# [seu nome]\n[o que você faz, numa linha]\n\n## Fatos\n[fato real com número]\n[outro fato real]\n[seu site ou contato]\n\n## Voz\n[3 palavras do seu jeito de falar]\n\n## Cores\n[cor 1 #hex] · [cor 2 #hex] · [cor 3 #hex] · [cor 4 #hex]\n\n## Fontes\n[fonte dos títulos] · [fonte do texto]\n\n## Próximo passo\n[o que a pessoa deve fazer]\n\n## Regra\nNunca inventar números, depoimentos ou fatos que não estão aqui.', 'Bloco de dados'),
        ],
      },
      {
        id: 'identidade',
        kicker: '02',
        heading: 'Monte a identidade',
        blocks: [
          p('Peça um design no chat, anexe as suas fotos e cole o bloco de dados no começo da mensagem. Quando gostar da prancha, peça para guardar a identidade e usar em tudo naquele projeto, e faça todas as peças seguintes no mesmo lugar.'),
          code('prompt', '[cole aqui o seu bloco de dados]\n\nMonta a prancha da minha marca pessoal, com 7 cartões:\n01 Logo: meu nome escrito, com a linha do que eu faço embaixo.\n02 Cores: as 4 cores do bloco, com nome e código.\n03 Fonte: um "Aa" grande com as duas fontes.\n04 Foto: a minha foto anexada.\n05 Selo: um selo redondo com uma frase minha em volta.\n06 Post: um exemplo de post com o meu título principal.\n07 Padrão: um fundo repetido simples, nas minhas cores.\n\nSe o bloco não tiver cores ou fontes, me propõe 3 opções antes de\nmontar. Muito espaço vazio, no máximo 2 cores de destaque, nada de\ntexto inventado.'),
        ],
      },
      {
        id: 'banner',
        kicker: '03',
        heading: 'O banner',
        blocks: [
          p('A capa do LinkedIn é larga, no formato 4:1 (1584 × 396 px). A sua foto de perfil cobre o canto inferior esquerdo, então o texto vai para o meio e para a direita. Teste no celular: a capa fica pequena, e o título precisa ser grande e curto.'),
          code('prompt', '[cole aqui o seu bloco de dados]\n\nFaz a capa do meu LinkedIn, 1584 x 396 px (formato 4:1), com a minha\nidentidade deste projeto.\nO canto esquerdo de baixo fica vazio: a foto de perfil cobre ele.\nAs palavras vão no meio e na direita: uma frase de promessa curta e\num botão com o meu próximo passo.\nLetra grande: tem que dar pra ler no celular.'),
        ],
      },
      {
        id: 'posts',
        kicker: '04',
        heading: 'Posts e carrosséis',
        blocks: [
          p('Cada post pega um fato do bloco e vira imagem. Dois modelos funcionam bem: o post de prova, com o número grande, e o post com foto e uma frase.'),
          code('prompt', '[cole aqui o seu bloco de dados]\n\nFaz 2 modelos de post, no formato 4:5, com a minha identidade deste\nprojeto:\n1. Post de prova: um fato do bloco com o número bem grande, uma linha\nexplicando e a minha foto pequena num canto.\n2. Post com foto: a minha foto ocupando tudo, escurecida embaixo, com\na minha frase principal.\nPra cada um, escreve a legenda: 2 frases, no meu jeito de falar.'),
          p('O carrossel conta uma história curta em três slides: **gancho** (a pergunta que faz parar), **ajuda** (a resposta em três itens) e **pedido** (o que a pessoa faz agora).'),
          code('prompt', '[cole aqui o seu bloco de dados]\n\nFaz 2 carrosséis de 3 slides, no formato 4:5, com a minha identidade\ndeste projeto. Cada carrossel tem: 01 Gancho, 02 Ajuda (resposta em 3\nitens numerados), 03 Pedido (o meu próximo passo, com a minha foto).\nTema do carrossel 1: [tema]\nTema do carrossel 2: [tema]\nNada de dado inventado: se precisar de número, usa só os do bloco.'),
        ],
      },
      {
        id: 'exportar',
        kicker: '05',
        heading: 'Exportar',
        blocks: [
          list(
            '**Banner:** 4:1 (1584 × 396 px). Nada importante no canto inferior esquerdo.',
            '**Posts:** 4:5 ou 1:1. Deixe margem livre em volta do texto.',
            '**Carrossel:** 4:5, exportado em PDF — no LinkedIn ele sobe como documento.',
            '**Foto de perfil:** recortada em quadrado, com o rosto no meio.',
          ),
          note('O uso do Claude Design conta no mesmo limite do resto do Claude. Peças grandes consomem mais.', 'Sobre o limite'),
        ],
      },
    ],
  },
];

export const GUIDES = [...BASE_GUIDES, ...EXTRA_GUIDES, ...GUIDES_NOV15_DEV, ...GUIDES_NOV15_VIDEO, ...GUIDES_NOV15_PROMPTS];
