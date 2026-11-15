/**
 * Guias adicionados em 15/11/2026 (grupo: prompts, conteúdo e redes sociais).
 * Texto reescrito a partir de guias em PDF enviados ao site. Fatos que dependem de
 * planos, preços ou limites vêm marcados como "segundo o guia" ou foram conferidos
 * em fonte primária (indicada em "Fontes"). Sem ofertas, cursos ou eventos pagos.
 */

const p = (text) => ({ type: 'p', text });
const h3 = (text) => ({ type: 'h3', text });
const list = (...items) => ({ type: 'list', items });
const code = (env, codeStr, title) => ({ type: 'code', env, code: codeStr, title });
const note = (text, title) => ({ type: 'callout', tone: 'info', title, text });
const warn = (text, title) => ({ type: 'callout', tone: 'warn', title, text });

const RULES_LANDING = `Regras: um arquivo HTML só, sem biblioteca externa, e mostra funcionando
aqui. Cores: preto #111111, branco #FAFAF8 e laranja #F26B3A. Fonte
Figtree, do Google Fonts. Funciona no celular e respeita a opção de
reduzir movimento do aparelho (prefers-reduced-motion). Troca os textos
de exemplo pelos meus: [cole aqui os seus textos ou apague esta frase].`;

const L = (body) => code('prompt', `${body}\n\n${RULES_LANDING}`);

export const GUIDES_NOV15_PROMPTS = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'prompts-para-escrever-melhor-no-claude',
    title: 'Como escrever prompts que funcionam no Claude',
    shortTitle: 'Escrever prompts',
    subtitle: 'Cinco dicas do guia oficial da Anthropic em português simples, com o jeito fraco, o jeito que funciona e um modelo completo.',
    description:
      'Seja claro, explique o porquê, mostre exemplos, separe as partes com etiquetas e pergunte no final: cinco dicas, dois extras e um modelo de prompt para copiar, baseados na documentação oficial de prompting da Anthropic.',
    kicker: 'Prompts',
    tags: ['Prompts', 'Iniciante', 'Boas práticas'],
    readingTime: '6 min',
    updatedAt: '2026-11-15',
    resources: [],
    sources: [
      { label: 'Prompt engineering overview (Anthropic, em inglês)', href: 'https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview' },
    ],
    sections: [
      {
        id: 'intro',
        heading: 'A ideia',
        blocks: [
          p('A Anthropic mantém um guia oficial de como escrever prompts, feito para quem programa, mas as dicas principais servem para qualquer pessoa. Tudo aqui funciona na conta grátis: as dicas são sobre **como pedir**, não sobre plano. Cada dica traz o jeito fraco e o jeito que funciona; copie o segundo, troque pelo seu caso e mande.'),
          note('As frases “testes da Anthropic” e “até 30%” abaixo vêm do guia de origem, que as atribui à documentação oficial; confira na documentação (em inglês) se precisar do número exato.', 'Sobre os números'),
        ],
      },
      {
        id: 'dicas',
        heading: 'As 5 dicas',
        blocks: [
          h3('1. Seja claro e direto'),
          p('Em vez de “Faz um post sobre a minha padaria”. Pense no Claude como um funcionário brilhante que acabou de chegar: ele não conhece o seu jeito de trabalhar. Explique o que quer, para quem, em que formato e com quais limites. Teste: mostre o prompt a alguém sem contexto; se a pessoa ficaria perdida, o Claude também fica.'),
          code('prompt', 'Escreve uma legenda de Instagram pra minha padaria anunciando o pão de fermentação natural que sai toda sexta às 7h. Tom leve, no máximo 3 frases, terminando com um convite pra pessoa passar aqui.'),
          h3('2. Explique o porquê'),
          p('Em vez de “Nunca use reticências”. Uma regra solta o Claude segue ao pé da letra; com o motivo, ele entende o objetivo e acerta também nos casos parecidos.'),
          code('prompt', 'Esse texto vai ser lido em voz alta por um programa de narração, então não use reticências: o programa não sabe como pronunciar.'),
          h3('3. Mostre exemplos'),
          p('Exemplos ensinam formato e tom melhor que qualquer explicação. Use de 3 a 5, parecidos com o seu caso e diferentes entre si (um elogio, uma reclamação, uma dúvida), cada um entre `<exemplo>` e `</exemplo>` para ele saber que é modelo e não ordem.'),
          code('prompt', `Responde as avaliações abaixo no mesmo estilo destes exemplos:
<exemplo>Valeu demais, Ana! Sexta tem fornada nova, te esperamos.</exemplo>
<exemplo>Poxa, Carlos, desculpa pela demora. Já falei com a equipe e na próxima o café é por nossa conta.</exemplo>
<exemplo>Que bom que gostou do bolo, Marina! A receita é da minha avó.</exemplo>`),
          h3('4. Separe as partes com etiquetas'),
          p('Pedido com instrução, contexto e material junto? Ponha cada parte entre etiquetas como `<contexto>`. São só nomes entre `< >` que abrem e fecham cada parte; invente nomes que façam sentido e use sempre os mesmos.'),
          code('prompt', `<contexto>Tenho uma loja de roupas online e vendo pra mulheres de 25 a 40 anos.</contexto>
<tarefa>Resume as reclamações abaixo em 5 tópicos, do mais citado pro menos citado.</tarefa>
<reclamacoes>[cola aqui]</reclamacoes>`),
          h3('5. Pergunte no final'),
          p('Com material longo (contrato, relatório, vários PDFs), coloque o material primeiro e a pergunta por último. Segundo o guia, a documentação da Anthropic diz que isso melhorou a qualidade das respostas em até 30% nos testes deles, principalmente com vários documentos.'),
          code('prompt', `<documento>[cola aqui o contrato inteiro]</documento>
Com base nesse contrato, quais são as 3 cláusulas que mais podem me dar prejuízo? Explica cada uma em linguagem simples.`),
        ],
      },
      {
        id: 'extras',
        heading: 'Dois extras e o modelo completo',
        blocks: [
          h3('Dê um papel ao Claude'),
          code('prompt', 'Você é um contador que explica tudo pra quem nunca abriu uma planilha. Me explica a diferença entre lucro e faturamento usando o exemplo de uma loja de bairro.'),
          h3('Diga o que fazer, não o que não fazer'),
          code('prompt', 'Escreve a resposta em parágrafos corridos, como um texto de revista, sem listas nem tópicos.'),
          h3('Modelo completo'),
          p('Não precisa usar tudo sempre: pedido simples pede prompt simples. Troque o que está entre colchetes e apague o que não usar.'),
          code('prompt', `Você é [QUEM O CLAUDE DEVE SER, ex.: um redator de anúncios experiente].
<material>
[COLE AQUI O TEXTO, DOCUMENTO OU DADOS, SE TIVER]
</material>
<contexto>
[QUEM É VOCÊ, O QUE VENDE OU FAZ, PRA QUEM]
</contexto>
<exemplo>
[UM EXEMPLO DO RESULTADO QUE VOCÊ GOSTA]
</exemplo>
<tarefa>
[O QUE VOCÊ QUER, EM QUE FORMATO E TAMANHO]. Isso é importante porque [O MOTIVO].
</tarefa>`, 'Modelo completo'),
          list(
            'A primeira resposta é rascunho: peça “deixa mais curto”, “muda o tom para mais sério” ou “me faz 3 perguntas antes de refazer”.',
            'Cole o seu pedido e pergunte “como eu deixo esse prompt mais claro? O que está faltando?”.',
            'Sem exemplos prontos? Mande 1 ou 2 e peça para o Claude criar mais alguns parecidos.',
          ),
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'projeto-carrosseis-claude',
    title: 'O prompt para criar carrosséis com um Projeto no Claude',
    shortTitle: 'Projeto de carrosséis',
    subtitle: 'Instruções fixas, uma base com 10 estruturas e 20 ganchos, e um pedido por conversa.',
    description:
      'Como montar o projeto “Carrosséis” no Claude: prompt das instruções, base com 10 estruturas e 20 ganchos de capa, e o primeiro pedido que gera três ganchos e depois o carrossel slide a slide.',
    kicker: 'Projetos',
    tags: ['Projetos', 'Carrossel', 'Instagram', 'Conteúdo'],
    readingTime: '8 min',
    updatedAt: '2026-11-15',
    resources: [],
    sources: [
      { label: 'Central de ajuda do Claude', href: 'https://support.claude.com' },
    ],
    sections: [
      {
        id: 'ideia',
        heading: 'A ideia',
        blocks: [
          p('Um **Projeto** no Claude é um espaço com instruções fixas e arquivos que valem para todas as conversas dentro dele. Você explica uma vez quem é, para quem fala e como escreve; depois é só mandar o tema. O Claude escreve gancho da capa, texto de cada slide, chamada para ação e legenda, e sugere o que mostrar em cada imagem; o visual você monta no Canva ou no app que já usa.'),
          note('Segundo o guia, projetos funcionam em todos os planos, inclusive o grátis (até 5 projetos no grátis). Planos e nomes de botões mudam: confira na central de ajuda. O nome e a descrição do projeto o Claude não lê; ele segue as **instruções** e os **arquivos**. Monte pelo computador (colar instruções e subir arquivos é mais fácil).', 'Planos e interface'),
        ],
      },
      {
        id: 'montar',
        kicker: '01–04',
        heading: 'Crie o projeto e cole as instruções',
        blocks: [
          p('Em Projetos, crie um projeto chamado **Carrosséis**. Depois abra as instruções do projeto, cole o prompt abaixo e salve. Troque tudo entre colchetes por dados seus e, se puder, cole duas ou três legendas suas no fim: o Claude copia o ritmo muito melhor com exemplo do que com descrição.'),
          code('projeto', `Você é o redator de carrosséis do Instagram de [seu nome].
Seu trabalho: escrever carrosséis que prendem no primeiro slide, ensinam
uma coisa útil e soam exatamente como eu falo. Não como você acha que eu
deveria falar.

SOBRE MIM
- Nome e @: [seu nome e @]
- Nicho: [ex.: finanças pra autônomos]
- O que eu vendo: [produto ou serviço]
- Pra quem eu falo: [seu cliente ideal]
- Problema que eu resolvo: [em uma frase]
- Meu jeito de falar: [ex.: direto, informal, com humor leve]

COMO USAR A BASE
Antes de escrever, consulte o arquivo "Base de carrosséis" deste projeto.
Escolha a estrutura que mais combina com o tema e me diga qual escolheu e
por quê. Use os ganchos como modelo: adapte, nunca copie igual.

COMO ENTREGAR
1. Primeiro, me mostre 3 opções de gancho pra capa (até 10 palavras cada) e
   espere eu escolher.
2. Depois, escreva o carrossel slide a slide ("Slide 1:", "Slide 2:"...),
   com no máximo 10 slides e até 30 palavras por slide. Uma ideia por slide.
3. O último slide é a chamada pra ação: comentar uma palavra, salvar ou seguir.
4. Pra cada slide, sugira em uma linha o que mostrar na imagem.
5. No fim, escreva uma legenda curta pro post, sem hashtags.

REGRAS
- Português do Brasil, frases curtas, palavras do dia a dia.
- Nunca invente número, resultado, depoimento ou fato. Se faltar um dado,
  me pergunte.
- Se eu mandar um rascunho, reescreva no meu jeito de falar e mantenha as
  minhas ideias.`, 'Instruções do projeto'),
        ],
      },
      {
        id: 'base',
        kicker: '05',
        heading: 'A base: 10 estruturas e 20 ganchos',
        blocks: [
          p('Cole o bloco abaixo num arquivo de texto, salve como `Base de carrosséis.txt` e suba no conhecimento do projeto. Com o tempo, acrescente os seus carrosséis que mais deram certo: o Claude passa a usá-los como modelo.'),
          code('prompt', `BASE DE CARROSSÉIS

10 ESTRUTURAS
1. Passo a passo — Capa: "Como [resultado] em [N] passos". Um passo por slide: o que fazer e por quê. Penúltimo: o erro mais comum. Último: chamada pra ação.
2. Lista — Capa: "[N] [ferramentas, dicas, hábitos] pra [benefício]". Um item por slide: nome, o que faz e pra quem serve. Penúltimo: resumo. Último: "salva pra não perder".
3. Erros comuns — Capa: "[N] erros que [público] comete com [tema]". Um erro por slide e, abaixo, o que fazer no lugar.
4. Antes e depois — Capa com o contraste. Slide 2: como é hoje. Slide 3: como fica depois. Seguintes: os 3 passos pra chegar lá.
5. Mito ou verdade — Capa: "Você ainda acredita nisso?". Um mito por slide, com a verdade e de onde ela vem.
6. História com lição (só histórias reais) — situação, problema, virada, lição, como o leitor aplica hoje.
7. Comparação — Capa: "[A] ou [B]: qual escolher?". Um critério por slide. Penúltimo: quando usar cada um.
8. Checklist — Capa: "Antes de [ação], confere isso". Itens curtos com caixinha, 3 ou 4 por slide.
9. Contra a maré — Capa: "Pare de [coisa que todo mundo faz]". Por que todo mundo faz, por que não funciona, o que fazer no lugar.
10. Bastidores (só o que você faz de verdade) — Capa: "Como eu [faço X], por dentro". Ferramentas, processo, o que deu errado.

20 GANCHOS DE CAPA
1. Como [resultado] sem [parte chata]
2. Pare de [erro comum]. Faça isso no lugar.
3. O erro que faz [público] perder [tempo, dinheiro, clientes]
4. Ninguém te conta isso sobre [tema]
5. Você está usando [ferramenta] do jeito errado
6. Salva este post antes de [ação]
7. [A] ou [B]? A resposta depende de uma coisa
8. O passo a passo que eu queria ter quando comecei em [tema]
9. [N] sinais de que você precisa de [solução]
10. Se você [situação], lê isso até o fim
11. O jeito mais simples de [resultado]
12. Tudo que você precisa saber sobre [tema] em [N] slides
13. Isso mudou o jeito que eu [atividade]
14. [N] perguntas pra fazer antes de [decisão]
15. Copia este [modelo, roteiro, prompt] pra [resultado]
16. Por que [crença comum] está te atrasando
17. Começa por aqui se você é iniciante em [tema]
18. [N] [ferramentas] grátis que fazem [tarefa] por você
19. O que eu faria se tivesse que começar [tema] do zero hoje
20. [Tarefa] que levava [tempo] agora leva [tempo] (só com números reais)`, 'Base de carrosséis.txt'),
        ],
      },
      {
        id: 'pedir',
        kicker: '06',
        heading: 'O primeiro pedido',
        blocks: [
          p('Abra uma conversa nova **dentro do projeto**, uma por carrossel: a conversa fica curta e você não mistura temas.'),
          code('prompt', `Quero um carrossel sobre: [tema, ex.: 3 erros de quem está começando a investir].
Objetivo: [ensinar, atrair seguidor novo ou vender (qual produto)].
Palavra do CTA: [ex.: comenta "GUIA" que eu te mando o material].
O que eu sei sobre o tema e quero que entre: [suas ideias, exemplos e números reais].
Segue as instruções do projeto: primeiro as 3 opções de gancho, depois o carrossel.`, 'Primeiro pedido'),
          list(
            'Escolher a capa é metade do trabalho: peça só os ganchos primeiro.',
            'Não gostou de um slide? “Reescreve o slide 3 mais curto.” Se o ajuste vale sempre, ponha nas instruções.',
            'Leia tudo e **confira cada dado** antes de postar: quem assina o post é você.',
          ),
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'carrossel-claude-design-prompts',
    title: 'Os prompts do carrossel no Design do Claude',
    shortTitle: 'Carrossel no Claude Design',
    subtitle: 'Prints de um carrossel de referência de estilo, rascunho lado a lado, slides 1080×1350 e legenda.',
    description:
      'Sete passos e cinco prompts para montar um carrossel de Instagram no modo Design do Claude a partir de prints de referência de estilo, ajustar, exportar para o Canva e escrever a legenda.',
    kicker: 'Design',
    tags: ['Claude Design', 'Carrossel', 'Instagram', 'Canva'],
    readingTime: '7 min',
    updatedAt: '2026-11-15',
    resources: ['claude-design'],
    sources: [
      { label: 'Central de ajuda do Claude', href: 'https://support.claude.com' },
    ],
    sections: [
      {
        id: 'ideia',
        heading: 'O que esperar',
        blocks: [
          p('O Claude tem um modo de **design**: em vez de só texto, ele monta uma tela com o layout pronto, que você ajusta conversando. Segundo o guia, está em todos os planos, inclusive o grátis, e gasta o mesmo limite das conversas (quanto mais versões, mais limite): pode ter mudado, confira na central de ajuda.'),
          warn('O Claude **não gera foto**: o design é feito de texto, formas, cores e das imagens que você manda. Se o carrossel tiver foto, suba a sua. Os prints de referência servem **só como referência de estilo** (cores, tipo de letra, organização): texto, fotos e marca são de quem fez. Nunca use foto, logo ou personagem de outra pessoa ou marca.', 'Direitos e limites'),
        ],
      },
      {
        id: 'passos',
        heading: 'Os 7 passos',
        blocks: [
          h3('1 e 2. Ache uma referência e tire os prints'),
          p('No Instagram, pesquise um assunto do seu nicho, abra carrosséis (ícone de vários quadrados) com muitos comentários e escolha um visual que combine com você. Tire um print de cada slide; não precisa de app para baixar nada.'),
          h3('3. Abra o Design e mande os prints + o seu texto'),
          p('Numa conversa nova, escolha Output → Design (ou a aba Artifacts com um modelo de Design), mande os prints e cole o prompt 1. Ainda não tem o texto? Peça antes numa conversa normal: “escreve o texto de um carrossel de [N] slides sobre [ASSUNTO] pra [SEU PÚBLICO], uma ideia por slide”.'),
          code('prompt', `Quero montar um carrossel pro Instagram.
Os prints são a referência de ESTILO: cores, tipo de letra, tamanho dos
títulos, espaços e organização dos elementos. Não copia textos, fotos,
logos nem o nome de quem fez.
O texto do meu carrossel é este (não muda nenhuma palavra):
SLIDE 1 (CAPA): [TEXTO]
SLIDE 2: [TEXTO]
(até o último)
Minha marca: @[SEU @], cores [SUAS CORES, se tiver].
Antes de montar, me diz em 3 linhas o que você entendeu do estilo.`, 'Prompt 1 · estilo + texto'),
          h3('4. O rascunho numa tela só'),
          code('prompt', `Monta um rascunho com o carrossel inteiro numa tela só: todos os slides
lado a lado, na ordem, no formato vertical 4:5.
Mantém o mesmo estilo em todos.`, 'Prompt 2 · rascunho'),
          h3('5. Ajuste, uma coisa de cada vez'),
          p('Dá para pedir no chat, comentar sobre o ponto exato da tela ou mexer direto (arrastar, redimensionar, alinhar).'),
          code('prompt', `Aumenta o título da capa e deixa mais espaço em volta dele.
No slide [N], o texto está grande demais: divide em dois parágrafos curtos.
Troca o azul por [SUA COR] em todos os slides.
Coloca a minha foto (que eu vou mandar agora) na capa, do lado direito.`, 'Prompt 3 · exemplos de ajuste'),
          h3('6. Os slides no tamanho do Instagram e exportar'),
          p('Quando o rascunho estiver bom, peça os slides finais em 1080×1350. Depois, em Export, envie ao Canva e baixe em PNG ou JPG (Compartilhar → Baixar). Segundo o guia, o Design do Claude não baixa PNG direto: as opções são PDF, PowerPoint, Google Slides, HTML e envio ao Canva.'),
          code('prompt', `Agora monta os [N] slides, um por um, no tamanho do Instagram (1080×1350),
cada um numa página separada. Confere que nenhum texto ficou cortado ou
encostado na borda, e que os acentos estão certos.`, 'Prompt 4 · slides finais'),
          h3('7. Legenda, revisão e post'),
          code('prompt', `Escreve a legenda desse carrossel pro Instagram, em 3 partes:
1. Primeira linha: pede pra comentar [PALAVRA] pra receber [O QUE VOCÊ VAI MANDAR].
2. Um resumo de 2 ou 3 frases do que o carrossel ensina, sem prometer resultado.
3. No fim, repete o pedido de comentário de outro jeito.
Sem hashtags.`, 'Prompt 5 · legenda'),
          list(
            'Revise cada slide: acento, palavra trocada, texto cortado. Se algo sair errado, peça para corrigir só aquele slide.',
            'No Instagram, escolha todas as imagens na mesma postagem, na ordem certa.',
            'Peça o rascunho primeiro e os slides finais só no fim, para gastar menos limite.',
            'Gostou do estilo? Peça ao Claude para descrevê-lo num parágrafo e cole no Prompt 1 dos próximos.',
          ),
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'postar-uma-vez-todas-as-redes-claude-buffer',
    title: 'Poste uma vez e esteja em todas as redes com o Claude e o Buffer',
    shortTitle: 'Claude + Buffer: todas as redes',
    subtitle: 'Perfil de voz, conector do Buffer, versões por rede, arte no Canva, aprovação, agenda e leitura de números.',
    description:
      'Sistema semanal: um projeto no Claude com o seu Perfil de voz, o conector do Buffer para agendar e publicar em até 12 redes, adaptação por rede, arte no Canva e análise dos números, com limites do plano grátis conferidos.',
    kicker: 'Automação',
    tags: ['Buffer', 'Conectores', 'Projetos', 'Redes sociais'],
    readingTime: '10 min',
    updatedAt: '2026-11-15',
    resources: [],
    sources: [
      { label: 'Buffer MCP', href: 'https://buffer.com/mcp' },
      { label: 'Planos do Buffer', href: 'https://buffer.com/pricing' },
      { label: 'Central de ajuda do Claude', href: 'https://support.claude.com' },
    ],
    sections: [
      {
        id: 'ideia',
        heading: 'O que o Claude faz e o que não faz',
        blocks: [
          p('Você entrega uma ideia e o Claude escreve a versão de cada rede, no seu tom. Depois de aprovar, ele deixa tudo agendado. **Quem publica é o Buffer**, app de agendamento conectado ao Claude. O Claude escreve, adapta, organiza e analisa; ele **não assiste vídeo** (você cola a transcrição), **não desenha a arte sozinho** (para isso entra o Canva, que também conecta ao Claude) e **não posta por conta própria**: só pelo Buffer, nas redes que você ligou lá.'),
          note('Conferido em 15/11/2026 na página de planos do Buffer: o plano grátis conecta até 3 canais, com 10 posts agendados por canal. A página do Buffer MCP e uma análise de terceiros indicam o servidor `mcp.buffer.com/mcp`, com login (OAuth) e sem chave de API. O guia afirma que o plano pago custa US$ 5 por mês por canal e que o Free do Claude permite 1 conector personalizado: não reconferimos esses dois pontos, confirme antes de assinar.', 'Custos e limites'),
          p('Segundo o guia, o Buffer publica em 12 redes: Instagram, TikTok, YouTube, LinkedIn, X, Threads, Facebook, Pinterest, Bluesky, Mastodon, Perfil da Empresa no Google e Substack. A lista pode mudar: veja a página do Buffer.'),
        ],
      },
      {
        id: 'passos',
        heading: 'O ciclo, passo a passo',
        blocks: [
          h3('1. Crie o projeto “Conteúdo” e o seu Perfil de voz'),
          p('Em Projetos, crie “Conteúdo”. Separe de 5 a 10 posts seus que você considera bons e mande o prompt abaixo. Copie o parágrafo de instrução e o Perfil de voz para as instruções do projeto: toda conversa nele começa no seu tom.'),
          code('prompt', `Quero que você aprenda a escrever do meu jeito. Abaixo estão posts meus que
eu gosto. Analisa e monta o meu "Perfil de voz" com:
1. Tom (como eu soo, em 3 palavras)
2. Tamanho das frases e do texto
3. Palavras e expressões que eu uso muito
4. Palavras que eu nunca uso
5. Como eu abro um post (o tipo de gancho)
6. Como eu fecho (a chamada pra ação)
7. Uso de emoji, hashtag e lista
8. 3 exemplos de frases bem minhas
No fim, escreve um parágrafo curto de instrução: "Sempre que escrever pra
mim, faça assim: ...".
MEUS POSTS:
[cole aqui]`, 'Ajuste da voz'),
          h3('2. Conecte o Buffer ao Claude'),
          p('Crie a conta no Buffer e ligue as redes lá dentro. No Claude: Customize → Connectors → + Add; procure Buffer. Se não aparecer, escolha Add custom connector, dê o nome Buffer, cole o endereço abaixo, clique em Connect e aprove o acesso. Teste numa conversa nova: ligue o Buffer e peça “Lista os meus canais do Buffer”.'),
          code('app', 'https://mcp.buffer.com/mcp', 'Endereço do conector'),
          warn('Conectar o Buffer dá ao Claude acesso para criar e agendar posts nas suas redes. Aprove só a conta certa, revise cada rascunho antes de liberar e revogue o acesso nas configurações do Buffer se não for mais usar.', 'Permissões'),
          h3('3. Capture a ideia'),
          code('prompt', `Essa é a minha ideia de hoje (pode ser transcrição de vídeo, áudio ditado ou
anotação solta). Usando o meu Perfil de voz, me devolve:
1. Banco de ganchos: 5 primeiras frases diferentes, cada uma com um ângulo
   (curiosidade, erro comum, resultado, polêmica, passo a passo)
2. Frases de destaque: as 3 frases mais fortes, prontas pra virar imagem
3. Roteiro de carrossel: 8 slides, com o título e o texto de cada um
4. Cortes curtos: os 4 melhores trechos pra virar vídeo curto (se for
   transcrição com tempo, diz o início e o fim de cada trecho)
Não invente número, dado ou resultado que não esteja no meu texto.
MINHA IDEIA:
[cole aqui]`),
          h3('4. Adapte para cada rede'),
          code('prompt', `Agora escreve uma versão pra cada rede que eu tenho no Buffer (confere a lista
nos meus canais), sempre no meu Perfil de voz:
- Instagram: legenda com gancho na primeira linha, texto curto e chamada no fim
- TikTok e YouTube Shorts: roteiro falado de até 45 segundos, com o gancho nos 3
  primeiros segundos, e a legenda
- LinkedIn: texto mais formal, com o que a pessoa aprende em tópicos
- X e Threads: um fio, com uma ideia por post e cada linha enxuta
- Facebook: texto de conversa, com uma pergunta no fim
- Pinterest: título e descrição com as palavras que alguém buscaria
- Bluesky e Mastodon: post curto e direto
- Perfil da Empresa no Google: novidade curta pra quem procura o meu negócio
- Substack: abertura de newsletter com um parágrafo de contexto
Respeita o limite de caracteres de cada rede. Me mostra tudo numa tabela: rede,
texto, e se precisa de imagem ou vídeo.`),
          h3('5. Faça a arte no tamanho certo (Canva)'),
          p('Conecte o Canva em Customize → Connectors. Segundo o guia, redimensionar um design pronto é recurso dos planos pagos do Canva; no grátis, peça um design novo em cada tamanho.'),
          code('prompt', `Usa o Canva pra criar a arte deste post com as cores e as fontes da minha
marca: [descreva ou cite o seu modelo no Canva]. Faz uma versão em cada formato:
- Instagram (feed e carrossel): 4:5, 1080x1350
- TikTok e Shorts: 9:16, 1080x1920
- Miniatura do YouTube: 16:9, 1280x720
- LinkedIn: 1:1, 1080x1080
- Pinterest: 2:3, 1000x1500
Me manda o link de cada design pra eu conferir.`),
          h3('6. Revise e aprove'),
          p('Leia a tabela, mude o que quiser em português e, quando estiver bom, mande o prompt. Os posts entram **como rascunho** no Buffer, e você ainda pode olhar lá antes de liberar.'),
          code('prompt', `Aprovado. Cria cada versão como rascunho no Buffer, no canal certo, com o texto
exatamente como está na tabela. Depois me mostra a lista dos rascunhos criados,
um por linha, com a rede e as primeiras palavras.`),
          h3('7. Marque os horários'),
          code('prompt', `Agenda os rascunhos no Buffer nestes horários (horário de Brasília):
- Instagram: amanhã às 9:00
- LinkedIn: amanhã às 11:30
- YouTube: amanhã às 14:00
- X: amanhã às 17:00
- TikTok: amanhã às 19:30
- Facebook: amanhã às 21:00
Antes de agendar, confere se a imagem ou o vídeo de cada post está anexado. No
fim, me mostra o que ficou agendado nesta semana.`),
          p('Troque pelos horários em que o seu público mais aparece nas estatísticas. No plano grátis, cada canal aceita até 10 posts agendados de uma vez.'),
          h3('8. Leia o que deu certo'),
          p('Uma vez por semana, tire um print ou exporte a planilha das estatísticas de cada app e cole na conversa do projeto.'),
          code('prompt', `Esses são os números dos meus posts desta semana, por rede (prints ou planilha
abaixo). Me responde:
1. O ranking das redes por engajamento (curtidas, comentários, salvamentos e
   compartilhamentos somados, dividido pelo alcance)
2. Os 3 posts que mais funcionaram e o que eles têm em comum (gancho, tema,
   formato, horário)
3. Os 2 que menos funcionaram e um palpite do porquê
4. Onde eu devo insistir na semana que vem
5. Um banco de 10 ideias novas parecidas com as que funcionaram
Use só os números que eu colei. Se faltar algum dado, me diz qual.
MEUS NÚMEROS:
[cole aqui]`),
          list(
            'Comece com 3 redes (o que o plano grátis libera) e rode o ciclo por algumas semanas antes de aumentar.',
            '**Revise sempre**: post com erro em 12 redes é erro 12 vezes. Confira número, nome e promessa.',
            'Quando um post bombar, cole-o no projeto e peça “atualiza o meu Perfil de voz com o que tem de bom neste post”.',
          ),
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'pacote-motion-oito-animacoes-site',
    title: 'Pacote Motion: 8 animações de site com o Claude',
    shortTitle: 'Pacote Motion (8 prompts)',
    subtitle: 'Cada prompt pede ao Claude uma página pronta com uma animação de landing page, mostrada num artifact.',
    description:
      'Oito prompts para pedir ao Claude animações de página: troca de palavra, pedidos ao vivo, números que sobem, caminho que acende, chat que digita, pilha de depoimentos, cards com holofote e preço que gira.',
    kicker: 'Design',
    tags: ['Artifacts', 'Animação', 'Landing page', 'Prompts'],
    readingTime: '8 min',
    updatedAt: '2026-11-15',
    resources: [],
    sources: [
      { label: 'Central de ajuda do Claude (artifacts)', href: 'https://support.claude.com' },
    ],
    sections: [
      {
        id: 'intro',
        heading: 'Como usar',
        blocks: [
          p('Abra o claude.ai, cole um prompt e mande. O Claude escreve a página e a mostra rodando num painel ao lado da conversa (o **artifact**). Segundo o guia, funciona em qualquer plano; confira na central de ajuda. Não precisa programar: para mudar algo, peça na mesma conversa. **Os textos e números dos prompts são de exemplo**: troque pelos seus antes de publicar.'),
          warn('Prova social inventada queima a confiança: use só pedidos, números e depoimentos reais (com a permissão do cliente). Todos os prompts pedem para respeitar `prefers-reduced-motion`: não tire isso.', 'Ética e acessibilidade'),
        ],
      },
      {
        id: 'prompts',
        heading: 'Os 8 prompts',
        blocks: [
          h3('1. Troca de palavra'),
          p('Um topo de página que fala com cada tipo de visitante. Troque as 4 palavras pelo que você vende.'),
          code('prompt', `Cria uma página HTML única (HTML, CSS e JavaScript num arquivo só, sem
biblioteca externa) com a seção de topo de um site, em fundo preto. Em
cima, um texto pequeno, espaçado e cinza: "ESTÚDIO · FEITO COM CLAUDE".
No centro, o título em três linhas, numa fonte sem serifa bem pesada: "A
gente cria" em branco; no meio, uma palavra dentro de uma pílula laranja
(#FF8A1F) com brilho suave em volta; e "que vendem." em cinza. A palavra
da pílula troca a cada 2,2 segundos, em ciclo, entre "landing pages",
"lojas virtuais", "páginas de venda" e "portfólios": a palavra velha
sobe e some, a nova entra de baixo com desfoque que vai sumindo, e a
pílula muda de largura suavemente para caber a palavra nova. Embaixo, 4
pontinhos mostram qual palavra está na tela. Se a pessoa preferir menos
movimento (prefers-reduced-motion), troca a palavra sem animação.`),
          h3('2. Pedidos ao vivo'),
          p('Prova social em loja ou página de produto. Valores de exemplo: no site de verdade, só dados reais.'),
          code('prompt', `Cria uma página HTML única (HTML, CSS e JavaScript num arquivo só, sem
biblioteca externa), em fundo bege bem claro. À esquerda, um celular
desenhado em CSS com a tela de bloqueio escura: a data e a hora "9:41"
grandes. A cada 3 segundos, uma notificação de pedido desce do topo da
tela do celular com uma mola suave ("Novo pedido · R$ 189,90" e o nome
do produto embaixo), empilhando sobre as anteriores, no máximo 3 na
tela. À direita, dois cartões brancos: "FATURAMENTO DE HOJE", com o
valor em reais que sobe contando a cada pedido novo, uma seta verde com
a porcentagem contra ontem e um gráfico de linha pequeno que cresce; e
"VISITANTES AGORA", com uma bolinha verde pulsando e um número que varia
um pouco a cada poucos segundos. Use dados de exemplo e respeite
prefers-reduced-motion.`),
          h3('3. Números que sobem'),
          p('Contadores, anel e gráfico. Troque os números pelos seus resultados reais.'),
          code('prompt', `Cria uma página HTML única (HTML, CSS e JavaScript num arquivo só, sem
biblioteca externa) com uma seção de resultados em cartões brancos sobre
fundo claro. Cartão 1: um anel de progresso azul (#4F6BED) que se
preenche até 87% enquanto o número no centro conta de 0 a 87%, com o
rótulo "CLIENTES QUE VOLTAM". Cartão 2: "FATURAMENTO", contando de R$ 0
até R$ 1,2 mi. Cartão 3: "NOTA", contando de 0,0 até 4,9 /5, com 5
estrelas que acendem uma a uma. Embaixo, um cartão largo, "TAXA DE
CONVERSÃO · ÚLTIMOS 30 DIAS", com um gráfico de linha que se desenha da
esquerda para a direita, com área azul clara embaixo. As animações só
começam quando a seção aparece na tela (IntersectionObserver), duram
cerca de 1,8 segundo e desaceleram no final. Números no formato
brasileiro (vírgula decimal). Respeite prefers-reduced-motion.`),
          h3('4. Caminho que acende'),
          p('A seção “como funciona”. Dá para pedir 4 ou 5 passos: diga quantos e escreva o texto de cada um.'),
          code('prompt', `Cria uma página HTML única (HTML, CSS e JavaScript num arquivo só, sem
biblioteca externa) com uma seção "como funciona" em fundo preto. Em
cima, três círculos numerados (01, 02 e 03) ligados por uma linha curva
tracejada em SVG. Embaixo de cada círculo, um cartão escuro: "PASSO 01 ·
Briefing: você conta o objetivo numa conversa rápida", "PASSO 02 ·
Design: layout e animações feitos com o Claude" e "PASSO 03 · No ar:
testado e publicado em 7 dias". Em ciclo, uma linha rosa (#F0508C) com
brilho se desenha por cima do tracejado, de um círculo ao próximo;
quando chega, o círculo acende em rosa e o cartão dele ganha borda
clara, sobe 4 px e o texto fica branco. Depois do terceiro, tudo apaga
devagar e recomeça. Respeite prefers-reduced-motion mostrando os três
passos acesos.`),
          h3('5. Chat que digita'),
          p('Mostra o que o seu produto com IA faz. Troque pergunta e resposta por um exemplo real.'),
          code('prompt', `Cria uma página HTML única (HTML, CSS e JavaScript num arquivo só, sem
biblioteca externa) com a janela de um assistente de IA, branca e limpa.
No topo, um ícone de brilho laranja e o nome "Assistente". A conversa
roda sozinha, em ciclo: a mensagem da pessoa entra pela direita num
balão escuro ("Me ajuda a escrever o título da minha página?"); aparecem
três pontinhos pulando por 1 segundo; então a resposta é digitada letra
por letra num balão cinza claro à esquerda, com um cursor piscando
("Claro! Que tal: 'Seu site pronto em 7 dias, sem dor de cabeça.' Quer
mais duas opções?"). A conversa desce sozinha conforme cresce. Embaixo,
um campo "Pergunte qualquer coisa…" com um botão redondo de enviar.
Depois de 4 segundos, a conversa limpa e recomeça com outra pergunta e
outra resposta. Respeite prefers-reduced-motion.`),
          h3('6. Pilha de depoimentos'),
          p('Só com depoimentos reais e com permissão. Os do prompt são para teste.'),
          code('prompt', `Cria uma página HTML única (HTML, CSS e JavaScript num arquivo só, sem
biblioteca externa) com uma seção de depoimentos em fundo preto. No
centro, uma pilha de 5 cartões brancos de depoimento, um atrás do outro,
cada um um pouco menor, mais baixo e girado. O da frente mostra 5
estrelas verdes (#22B07D), a frase entre aspas em letra grande e,
embaixo, um círculo com a inicial, o nome e o cargo da pessoa. A cada
3,5 segundos, o cartão da frente sai voando para a esquerda girando um
pouco e vai para o fundo da pilha, e os outros avançam uma posição com
efeito de mola. A pessoa também pode arrastar o cartão da frente com o
mouse ou com o dedo. Embaixo da pilha: "★ 4,9 de média em 1.200+
avaliações". Use depoimentos de exemplo, todos em português, e respeite
prefers-reduced-motion.`),
          h3('7. Cards com holofote'),
          p('Grade de recursos que reage ao mouse. Escreva os 6 recursos do seu produto.'),
          code('prompt', `Cria uma página HTML única (HTML, CSS e JavaScript num arquivo só, sem
biblioteca externa) com uma grade de 6 cartões de recursos (3 colunas e
2 linhas) em fundo preto. Cada cartão é cinza bem escuro, com borda
fina, um ícone de linha num quadradinho, um título em branco e uma frase
curta em cinza: "Publicação na hora", "Segurança pronta", "Rápido no
mundo todo", "Métricas ao vivo", "Equipe e permissões" e "Histórico de
versões". Quando o mouse passa pela grade, um brilho azul (#4F6BED) em
forma de círculo desfocado segue o cursor por dentro do cartão, e a
borda do cartão mais perto acende na mesma cor, usando variáveis de CSS
atualizadas pelo JavaScript. No celular, sem mouse, o brilho passeia
sozinho devagar de cartão em cartão. Respeite prefers-reduced-motion.`),
          h3('8. Preço que gira'),
          p('Faz o plano anual parecer um bom negócio. Se o desconto anual for outro, troque os 20%.'),
          code('prompt', `Cria uma página HTML única (HTML, CSS e JavaScript num arquivo só, sem
biblioteca externa) com uma seção de planos sobre fundo claro. Em cima,
um botão de alternar "Mensal | Anual" com a parte escura deslizando de
um lado para o outro. Embaixo, três cartões: "Inicial" (R$ 19/mês),
"Pro" (R$ 49/mês, cartão preto, um pouco maior, com o selo "Popular"
rosa, #F0508C) e "Equipe" (R$ 99/mês). Cada um tem uma lista com ✓:
Páginas ilimitadas, Domínio próprio, Métricas e Suporte prioritário, com
os itens que o plano não tem em cinza claro. Ao trocar para "Anual",
cada dígito do preço rola na vertical como um contador de bomba de
gasolina até o valor com 20% de desconto, e aparece um selo "economize
20%". O botão do plano Pro é rosa e cresce um pouco quando o mouse
passa. Respeite prefers-reduced-motion.`),
        ],
      },
      {
        id: 'bonus',
        heading: 'Do Claude para o seu site',
        blocks: [
          list(
            'Ajuste conversando: “troca a cor pra verde”, “deixa a animação mais lenta”, “coloca o texto da minha empresa”.',
            'Junte duas ou três: “junta essas animações numa landing page só, nessa ordem”.',
            'O código fica visível no painel do artifact (copiar e baixar). Se o seu construtor aceita um bloco de HTML personalizado, é ali que ele entra; senão, envie o arquivo a quem cuida do site.',
            'Peça “deixa tudo funcionando bem no celular” e teste numa tela pequena antes de publicar.',
            'Use uma ou duas animações por página, onde importam (topo, prova social, preços).',
          ),
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'doze-prompts-animacao-landing-page',
    title: 'Os 12 prompts para a sua landing page se mexer',
    shortTitle: '12 prompts de animação',
    subtitle: 'Uma animação para cada parte da página, do topo ao botão final, com o prompt completo para colar no Claude.',
    description:
      'Doze prompts de animação para landing page (entrada do topo, palavra que gira, avisos de venda, depoimentos em pilha, números, bento, tour com cursor, linha do processo, antes e depois, preço que rola, nós × eles e botão com confete), mais como juntar tudo e publicar.',
    kicker: 'Design',
    tags: ['Artifacts', 'Animação', 'Landing page', 'Prompts'],
    readingTime: '12 min',
    updatedAt: '2026-11-15',
    resources: [],
    sources: [
      { label: 'Central de ajuda do Claude (artifacts)', href: 'https://support.claude.com' },
    ],
    sections: [
      {
        id: 'intro',
        heading: 'Como usar',
        blocks: [
          p('Animação boa numa landing page não é enfeite: mostra para onde olhar. O Claude escreve a página e mostra a animação funcionando ao lado da conversa, num **artifact**. Segundo o guia, em 9/11/2026 a central de ajuda da Anthropic dizia que os artifacts estão em todos os planos, inclusive o grátis; confirme lá. Cole **um prompt por vez** numa conversa nova e, no fim de cada um, troque o colchete pelos textos do seu negócio (ou apague a frase para ver com os de exemplo).'),
          warn('Textos, preços e números dos prompts são de exemplo. Número que você não pode provar não vai para a página. Use depoimentos reais, com autorização do cliente, e compare só o que é verdade sobre o seu serviço.', 'Antes de publicar'),
          p('Todos os prompts terminam com o mesmo bloco de regras (HTML único, sem biblioteca, cores, fonte Figtree, celular e `prefers-reduced-motion`), que já vem incluído abaixo. Não gostou de algo? Peça em português normal: “deixa mais lento”, “troca o laranja pelo azul da minha marca”, “o título tá grande demais no celular”.'),
        ],
      },
      {
        id: 'prompts',
        heading: 'Os 12 prompts',
        blocks: [
          h3('01 · Entrada do topo'),
          p('Para: os 3 primeiros segundos de qualquer landing page.'),
          L(`Cria o topo (hero) de uma landing page com uma animação de entrada.
Título: "Design que vende enquanto você dorme." Cada palavra entra uma
de cada vez, a cada 80 ms: começa 24 px abaixo, transparente e desfocada
(blur de 8 px) e sobe até o lugar em 0,6 s, com curva de saída suave
(ease-out). A palavra "vende" fica em laranja. Depois do título, entram
nesta ordem: o subtítulo, os dois botões (Começar, em preto, e Ver
trabalhos, com borda) e, por fim, um card de painel que sobe de baixo
com uma leve sombra. Tudo acontece uma vez, quando a página abre, e
termina em menos de 2 segundos.`),
          h3('02 · Palavra que gira'),
          L(`Cria um título de topo em fundo preto: "A gente cria" / [palavra que
gira] / "que vendem.". A palavra do meio fica dentro de uma pílula
laranja com texto preto e um brilho laranja suave em volta. A cada 2,2 s
ela troca entre: landing pages, lojas online, páginas de venda, sites de
evento. Na troca, a palavra atual sai pra cima e some, a nova entra de
baixo com efeito de mola (passa um pouquinho do lugar e volta), e a
pílula muda de largura suavemente pra caber a palavra nova. Embaixo, 4
bolinhas mostram qual palavra está na tela; a atual vira um traço laranja.`),
          h3('03 · Avisos de venda'),
          p('Prova social numa loja online. Use dados reais ou deixe claro que é ilustração.'),
          L(`Cria uma seção de prova social pra uma loja online. À esquerda, um
celular desenhado em CSS com a tela de bloqueio (hora 9:41). Nele, a
cada 1,5 s chega uma notificação nova de pedido ("Novo pedido", com o
valor, o nome do produto e "agora"): ela desce do topo com efeito de
mola e empurra as anteriores pra baixo; no máximo 4 na tela. À direita,
um card "Faturamento de hoje" cujo valor sobe contando a cada pedido,
com um gráfico de linha que cresce junto, e um card "pessoas na loja
agora" com uma bolinha verde pulsando. Usa dados de exemplo e deixa
claro no código onde trocar pelos dados reais.`),
          h3('04 · Depoimentos em pilha'),
          L(`Cria uma seção de depoimentos em fundo escuro, com os cards empilhados
como um baralho: o da frente inteiro, os de trás um pouco menores e mais
altos, aparecendo só a borda. A cada 3 s o card da frente desliza pra
baixo, some e vai pro fundo da pilha, enquanto os outros avançam uma
posição com uma transição suave. Cada card tem 5 estrelas, a frase do
cliente, a foto redonda (pode ser um círculo com as iniciais), o nome e
a empresa. Embaixo da pilha, uma linha com a nota média. Pausa quando o
mouse passa por cima. Usa 4 depoimentos de exemplo e marca no código
onde colocar os depoimentos reais.`),
          h3('05 · Números que contam'),
          p('Só comece a contar quando a seção aparecer na tela.'),
          L(`Cria uma seção de resultados com 4 cards em grade: um anel de progresso
que enche até 76% ("clientes que voltam"), um valor em reais que conta
de 0 até 2,4 milhões com barras que crescem do lado ("receita"), uma
nota que conta até 4,9 com 5 estrelas que acendem uma por uma, e um
gráfico de linha que se desenha da esquerda pra direita ("taxa de
conversão"). Os números só começam a contar quando a seção aparece na
tela (IntersectionObserver), duram 1,6 s e desaceleram no fim (ease-
out). Números no formato brasileiro (2,4 mi; 4,9). São dados de exemplo:
deixa num lugar fácil de trocar.`),
          h3('06 · Grade que se monta'),
          p('Blocos de tamanhos diferentes (“bento”) que se encaixam um depois do outro.'),
          L(`Cria uma seção de recursos em grade estilo bento (blocos de tamanhos
diferentes) em fundo escuro, com 6 blocos: Textos prontos, Ao vivo (com
um mini gráfico de barras), Integra com tudo (bolinhas coloridas), Feito
pra equipes (avatares), Segurança (escudo com check) e um bloco grande
de destaque. Quando a seção aparece na tela, cada bloco entra um depois
do outro, a cada 90 ms: começa um pouco menor (escala 0,92), girado 2
graus e transparente, e encaixa no lugar com efeito de mola. Ao passar o
mouse, o bloco sobe 4 px e a borda acende em laranja.`),
          h3('07 · Tour com cursor'),
          p('Mostra um app sem gravar a tela.'),
          L(`Cria uma demonstração de produto sem gravar tela: uma janela de app
feita em HTML (barra lateral, título Projetos, cards de projeto) e um
cursor de mouse falso que se move sozinho, em loop. Roteiro: o cursor
vai até o botão "+ Novo projeto" e clica (o botão afunda e aparece um
círculo de clique); abre uma janela "Novo projeto"; o texto "Primavera"
é digitado letra por letra no campo; o cursor vai até "Criar" e clica; o
card novo aparece na lista com um destaque laranja. Os movimentos do
cursor têm curva suave (ease-in-out), nunca em linha reta com velocidade
constante. Depois de 2 s parado, recomeça.`),
          h3('08 · Linha do processo'),
          L(`Cria uma seção "Como funciona" em fundo escuro com 3 etapas lado a lado:
Briefing, Design e No ar, cada uma com um círculo numerado e um card com
2 linhas de texto. Uma linha curva liga os 3 círculos. Quando a seção
aparece na tela, a linha se desenha da esquerda pra direita em laranja
(animação de stroke-dashoffset no SVG); quando ela chega em cada
círculo, o círculo acende em laranja com um check e o card de baixo sobe
e aparece. Total: 2,5 s. No celular, as etapas ficam uma embaixo da
outra e a linha vira vertical.`),
          h3('09 · Antes e depois'),
          p('Para portfólio e casos de redesign.'),
          L(`Cria um comparador de antes e depois pra um portfólio de redesign. As
duas versões ficam uma em cima da outra, do mesmo tamanho: o antes é um
site velho feito em HTML (fonte Times, faixa azul, texto amarelo
piscando, botões cinza) e o depois é um site moderno e limpo do mesmo
produto. Uma linha vertical com uma alça redonda (‹ ›) divide as duas:
arrastando com o mouse ou o dedo, mostra mais de um lado ou do outro.
Quando a seção aparece, a linha vai sozinha até 70% e volta até 50%, pra
mostrar que dá pra arrastar. Etiquetas "Antes" e "Depois" nos cantos.`),
          h3('10 · Preço que rola'),
          L(`Cria uma tabela de preços com 3 planos (Inicial, Pro e Equipe), o do
meio em destaque (fundo preto, selo "Mais escolhido", botão laranja). Em
cima, um seletor Mensal | Anual com uma pílula que desliza entre as
opções. Ao trocar, cada dígito do preço gira como um contador de
quilometragem (odômetro): os números rolam na vertical até o valor novo,
cada dígito com um pequeno atraso, em 0,6 s. No anual aparece um selo
"economize 20%" que entra com efeito de mola. Preços de exemplo: R$ 19,
49 e 99 no mensal; 15, 39 e 79 no anual.`),
          h3('11 · Nós × eles'),
          p('Compare só o que é verdade sobre o seu serviço.'),
          L(`Cria uma tabela de comparação em fundo escuro: 5 linhas de vantagens
(Entrega rápida, Revisões sem limite, Design que converte, Preço fixo
por mês, Arquivos do Figma inclusos) e 2 colunas: "Outros" e "Nós". A
coluna "Nós" tem fundo destacado com borda laranja que brilha. Quando a
tabela aparece na tela, linha por linha, a cada 150 ms: na coluna
"Outros" um X cinza aparece riscado, e na coluna "Nós" um check laranja
se desenha dentro de um círculo que dá um pulinho. No fim, aparece
embaixo o botão "Quero mudar".`),
          h3('12 · Clique → sucesso'),
          L(`Cria um botão de cadastro que comemora quando é clicado. Estado 1: botão
laranja "Quero entrar". Ao clicar: o botão encolhe até virar um círculo
com um anel girando (carregando) por 0,8 s; depois vira um check branco
no círculo laranja, com um pulinho; ao mesmo tempo, sai uma explosão de
confete (uns 40 pedacinhos de papel coloridos, feitos em canvas, que
caem com gravidade e giram); embaixo aparece "Pronto, você entrou!" e
"Confere seu e-mail pra começar.". Um link "Repetir" volta ao estado 1.`),
        ],
      },
      {
        id: 'juntar',
        heading: 'Juntar tudo e levar para o seu site',
        blocks: [
          p('Na mesma conversa em que fez as animações, peça a página inteira:'),
          code('prompt', `Junta numa landing page só, nesta ordem, as animações que a gente fez
nesta conversa: [liste, por exemplo: 01 Entrada do topo, 05 Números que
contam, 08 Linha do processo, 10 Preço que rola, 12 Clique → sucesso].
Mantém o mesmo visual em todas, um menu simples no topo e um rodapé.
Cada animação só começa quando a seção dela aparece na tela. Um arquivo
HTML só, funcionando no celular.`),
          list(
            '**Ainda não tem site**: o HTML que o Claude entrega já é uma página; salve como `index.html` numa pasta e publique num serviço de hospedagem estática (o guia cita o Netlify Drop).',
            '**Site em construtor (Webflow, Framer, WordPress)**: procure o bloco de código personalizado e cole a seção; se não aceitar o arquivo inteiro, peça “separa só essa seção, com o estilo e o script dela, pra eu colar num bloco de HTML”.',
            '**Site feito por programador**: envie o arquivo a ele.',
          ),
          note('Escolha 3 ou 4 animações, não as 12: uma no topo, uma na prova (números ou depoimentos), uma nos preços e o botão final. Regras do guia: uma coisa de cada vez; entre 0,3 e 0,8 s, desacelerando no fim; só começar quando a seção aparece; respeitar quem desliga animações por enjoo ou labirintite.', '4 regras para a animação não cansar'),
        ],
      },
    ],
  },
];
