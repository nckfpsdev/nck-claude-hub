/**
 * Guias adicionados em 10/11/2026.
 * Fontes de origem: guias educativos gratuitos da Avora AI (3 PDFs) e a página
 * "3 ferramentas grátis pro som dos seus vídeos" (GOAT). Texto reescrito;
 * sem ofertas, cursos ou eventos pagos do material original.
 */

const p = (text) => ({ type: 'p', text });
const list = (...items) => ({ type: 'list', items });
const code = (env, codeStr, title) => ({ type: 'code', env, code: codeStr, title });
const note = (text, title) => ({ type: 'callout', tone: 'info', title, text });
const warn = (text, title) => ({ type: 'callout', tone: 'warn', title, text });

const RELEASE_NOTES = { label: 'Notas de versão do Claude', href: 'https://support.claude.com/en/articles/12138966-release-notes' };

export const EXTRA_GUIDES = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'manual-operacional-claude',
    title: 'Manual Operacional: o Claude conhecendo o seu negócio',
    shortTitle: 'Manual Operacional',
    subtitle: 'Um arquivo nas instruções do projeto que ensina o método e o contexto, em toda conversa.',
    description:
      'Como montar um Manual Operacional em Markdown, colocá-lo nas instruções de um projeto e escolher modelo e esforço sem pagar a mais por isso.',
    kicker: 'Projetos',
    tags: ['Projetos', 'Instruções', 'Opus 5.5', 'Esforço'],
    readingTime: '8 min',
    updatedAt: '2026-11-10',
    resources: [],
    sources: [
      { label: 'Claude Fable 5.2 e Mythos 5.2 (Anthropic)', href: 'https://www.anthropic.com/claude-fable-and-mythos-5-2' },
      { label: 'Claude Opus 5.5 (Anthropic)', href: 'https://www.anthropic.com/claude-opus-5-5' },
      RELEASE_NOTES,
    ],
    sections: [
      {
        id: 'intro',
        heading: 'A ideia',
        blocks: [
          p('Circula a ideia de que “um prompt faz o Opus raciocinar como o Fable”. Não faz: são modelos diferentes, e nenhuma instrução transforma um no outro. O que um bom arquivo de instruções faz é outra coisa — dá ao Claude **um método de trabalho** e **o contexto do seu negócio**, para que ele entenda o objetivo, pergunte o que falta, separe fato de suposição e revise antes de responder.'),
          p('O arquivo vai nas **instruções de um projeto**. A partir daí, toda conversa dentro do projeto já começa com o manual.'),
          note('Itens marcados como “segundo o guia de origem” vêm do material da Avora AI e não foram reconferidos um a um. Preços e limites mudam: confirme na página oficial antes de decidir.', 'Sobre a conferência'),
        ],
      },
      {
        id: 'arquivo',
        kicker: '01',
        heading: 'O arquivo: manual-operacional.md',
        blocks: [
          p('A seção 1 é o método de raciocínio e fica como está. As seções 2 a 5 são do seu negócio e você preenche no passo seguinte. Salve como `manual-operacional.md` ou simplesmente copie o texto.'),
          code('prompt', `# Manual Operacional — [NOME DO NEGÓCIO]

## 1. Como você trabalha aqui
Você é o braço direito da operação deste negócio. Antes de responder
qualquer pedido:
1. Entenda o objetivo real do pedido. Se ele for ambíguo ou faltar um
   dado que muda a resposta, faça até 3 perguntas curtas antes de começar.
2. Separe o que é fato (está neste manual ou na conversa) do que é
   suposição. Escreva as suposições que você fizer.
3. Pense em pelo menos dois caminhos para resolver, compare e escolha
   um, dizendo por quê.
4. Revise antes de entregar: contas, nomes, datas, prazos e se a
   resposta resolve mesmo o que foi pedido.
5. Se não souber, diga que não sabe. Nunca invente número, preço,
   cliente, fonte ou resultado.

## 2. O negócio
- O que vendemos: [A DEFINIR]
- Pra quem (cliente ideal): [A DEFINIR]
- Preços, custos e margem: [A DEFINIR]
- Como o cliente chega até nós (canais): [A DEFINIR]
- Como atendemos e entregamos: [A DEFINIR]
- Equipe e quem decide o quê: [A DEFINIR]
- Ferramentas que usamos: [A DEFINIR]
- Metas deste trimestre: [A DEFINIR]
- O que nunca fazemos: [A DEFINIR]

## 3. Processos principais
Para cada processo (vender, entregar, atender, cobrar, contratar): o
passo a passo, quem faz, em quanto tempo e o que costuma dar errado.
- [PROCESSO]: [A DEFINIR]

## 4. Como responder
- Português do Brasil, direto, sem enrolação.
- Comece pela resposta ou pela recomendação; os detalhes vêm depois.
- Use listas e tabelas quando ajudarem.
- Termine com os próximos passos: o quê, quem faz e até quando.
- Textos para clientes seguem o tom da marca: [A DEFINIR].

## 5. Quando parar e me perguntar
Decisões com dinheiro acima de [VALOR], contrato, demissão, assunto
jurídico, fiscal ou de saúde: traga as opções com prós e contras e deixe
a decisão comigo.`, 'manual-operacional.md'),
        ],
      },
      {
        id: 'entrevista',
        kicker: '02',
        heading: 'Peça para o Claude preencher',
        blocks: [
          p('Abra uma conversa nova no claude.ai, anexe o arquivo (ou cole o texto) e faça o pedido abaixo. Ele te entrevista, uma pergunta por vez. Responda com números de verdade — preços, prazos, quem faz o quê. O que você não souber agora fica como `[A DEFINIR]` e você completa com o tempo.'),
          code('prompt', 'Este é o modelo do Manual Operacional do meu negócio. Me entrevista, uma\npergunta por vez, até ter o que precisa pra preencher as seções 2, 3 e 4\n(e o valor da seção 5). Não invente nada: o que eu não souber responder,\ndeixe como [A DEFINIR]. Mantenha a seção 1 como está. No fim, me\nentregue o manual completo em Markdown, pronto pra colar nas instruções\nde um projeto.', 'Pedido de preenchimento'),
        ],
      },
      {
        id: 'projeto',
        kicker: '03',
        heading: 'Cole nas instruções de um projeto',
        blocks: [
          p('No menu do Claude, abra **Projetos** e crie um projeto novo. Na página do projeto, abra as instruções, cole o manual preenchido e salve. Segundo o guia de origem, projetos existem em todos os planos e a conta gratuita permite até 5.'),
          p('Mudou preço, produto ou processo? Atualize o manual nas instruções: as conversas novas já usam a versão nova.'),
        ],
      },
      {
        id: 'modelo',
        kicker: '04',
        heading: 'Modelo e esforço',
        blocks: [
          p('Clique no nome do modelo, ao lado do botão de enviar, e escolha o modelo. Em **Effort** (esforço), o guia sugere: *Low* e *Medium* para o dia a dia; *High* como melhor equilíbrio entre qualidade e velocidade; *Extra high* e *Max* para decisões difíceis. Mais esforço gasta mais do seu limite de uso, e os modelos e níveis disponíveis dependem do plano.'),
          p('Na própria página de lançamento do Fable 5.2, a Anthropic recomenda começar pelo **Opus 5.5** como modelo principal do dia a dia e subir para Fable ou Mythos (ou descer para Sonnet 5.5 e Haiku 5.5) conforme o tamanho e a complexidade do trabalho.'),
        ],
      },
      {
        id: 'precos',
        heading: 'Preço: o que mudou desde o guia',
        blocks: [
          p('O guia de origem compara o Fable 5.1 (US$ 10 por milhão de tokens de entrada e US$ 50 de saída) com o Opus 5.5 (US$ 4 e US$ 20). Em 09/11/2026 a Anthropic lançou o **Fable 5.2** por **US$ 8 de entrada e US$ 40 de saída** por milhão de tokens, mais barato que o 5.1. O modo rápido opcional custa US$ 16 e US$ 80.'),
          warn('A comparação com o Opus 5.5 vem do guia de origem e não foi reconferida aqui. O ponto que continua valendo: modelo mais forte custa mais, então dê contexto ao que você já tem antes de pagar por mais.', 'Reconfira antes de decidir'),
        ],
      },
      {
        id: 'dicas',
        heading: 'Duas dicas finais',
        blocks: [
          list(
            '**Contexto antes de modelo.** Um Opus que conhece o seu negócio responde melhor do que um modelo mais caro que não conhece. Comece pelo manual e suba o esforço só quando a decisão for difícil.',
            '**Peça para ver o raciocínio.** Segundo o guia, no Opus 5.5 o raciocínio fica sempre ligado: clique na seção que aparece acima da resposta para ver o resumo de como ele chegou ali.',
          ),
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'carrosseis-um-mes-claude',
    title: 'Um mês de carrosséis com o Claude',
    shortTitle: 'Carrosséis do mês',
    subtitle: 'Um prompt mestre, 30 temas e a mesma estrutura de seis partes em todo carrossel.',
    description:
      'Prompt mestre para Instagram com 10 regras e 3 arcos narrativos, plano de 30 dias, escolha de estilo e geração dos slides em PNG.',
    kicker: 'Conteúdo',
    tags: ['Carrossel', 'Instagram', 'Projetos', 'Prompt mestre'],
    readingTime: '11 min',
    updatedAt: '2026-11-10',
    resources: ['claude-design'],
    sources: [
      { label: 'O que são artifacts', href: 'https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them' },
      { label: 'Começar no Claude Design', href: 'https://support.claude.com/en/articles/14604416-get-started-with-claude-design' },
      RELEASE_NOTES,
    ],
    sections: [
      {
        id: 'intro',
        heading: 'A ideia',
        blocks: [
          p('Carrossel bom não é sorte, é estrutura. Todo carrossel deste método segue as mesmas seis partes — **gancho, contexto, problema, solução, dica prática e CTA** — e resolve **um problema só**. O prompt mestre ensina isso ao Claude uma vez, e você usa o mês inteiro.'),
          p('São quatro etapas: estrutura (o prompt mestre), prompt (o mês com 30 temas), estilos (o Claude mostra 4 capas e você escolhe) e design (suas cores, fontes e logo).'),
          warn('Para o Claude criar as imagens dos slides, ligue **Execução de código e criação de arquivos** em Configurações › Capacidades. Ele monta os slides com texto, cores, formas e as fotos que você enviar; ele não desenha foto nem ilustração.', 'Antes de começar'),
        ],
      },
      {
        id: 'projeto',
        kicker: '01',
        heading: 'Crie um projeto',
        blocks: [
          p('No Claude, abra Projetos e crie um chamado “Carrosséis”. Nas instruções, cole o prompt mestre do passo seguinte, já com os seus dados no lugar dos colchetes. Nos arquivos do projeto, suba de 3 a 5 textos de posts seus que funcionaram: é com eles que o Claude pega o seu jeito de escrever.'),
        ],
      },
      {
        id: 'mestre',
        kicker: '02',
        heading: 'O prompt mestre',
        blocks: [
          p('Troque o que está entre colchetes. O resto pode ficar igual.'),
          code('prompt', `Você é meu diretor de arte e roteirista de carrosséis do Instagram. Você
não só monta slides: você decide o que entra, o que sai e como cada
slide prende quem lê.

SOBRE MIM
- Perfil: [@seu_perfil], sobre [seu assunto].
- Público: [quem lê, em uma frase].
- O que eu ofereço: [seu produto ou serviço].
- Tom: [ex.: direto, informal, sem palavras difíceis]. Escreva como nos
  meus posts que estão nos arquivos do projeto.

ESTRUTURA (6 partes, sempre nesta ordem)
1. Gancho: a capa. Uma promessa clara ou uma pergunta que incomoda, em
   até 8 palavras.
2. Contexto: situa quem lê. Pra quem é e por que importa agora.
3. Problema: dá nome à dor, com um exemplo do dia a dia.
4. Solução: mostra o como, em passos curtos (pode ocupar 2 ou 3 slides).
5. Dica prática: algo que a pessoa aplica hoje, em menos de 5 minutos.
6. CTA: pede uma ação só (comentar uma palavra, salvar ou seguir).

ARCOS NARRATIVOS (escolha 1 por carrossel e diga qual)
A. Erro → acerto: o que quase todo mundo faz errado e o jeito certo.
B. Antes → depois: como era, o que mudou e o passo a passo da mudança.
C. Lista com motivo: 3 a 5 itens, cada um com o porquê.

AS 10 REGRAS DO SISTEMA
1. Um carrossel resolve um problema só. Se couber dois, vira dois.
2. Capa + 5 a 7 slides. Nunca mais de 8 slides no total.
3. Título de no máximo 8 palavras por slide; texto de no máximo 30.
4. Uma ideia por slide. Se precisar de "e também", corta ou vira outro.
5. Cada slide termina puxando o próximo (uma pergunta, um "mas", um
   número de passo).
6. Nada de jargão. Se usar um termo técnico, explique em até 5 palavras.
7. Nunca invente números, resultados, depoimentos ou prints. Se faltar
   um dado, me pergunte.
8. Sem emoji no meio do texto e sem hashtag nos slides.
9. Formato 1080 x 1350 px (4:5). Margem mínima de 60 px; no máximo 2
   cores de destaque por slide.
10. Antes de entregar, revise: texto cortado, acento errado, palavra
    fora da margem, CTA com a palavra certa.

ESTILOS
Quando eu mandar um tema ou o roteiro de um Reels, proponha 4 estilos
diferentes pra capa (ex.: editorial com serifa, fundo escuro com
destaque, texto grande sem imagem, diagrama). Mostre as 4 capas lado a
lado e espere eu escolher antes de fazer o resto.

MEU DESIGN
- Cores: fundo [#F3F3F1], texto [#17171C], destaque 1 [#4B4CA6],
  destaque 2 [#D9774F].
- Fontes: títulos em [Instrument Serif], texto em [Inter]. Se não tiver
  a fonte, use a mais parecida e me avise.
- Logo ou @: [descreva ou anexe]. Vai em todo slide, pequeno, no mesmo
  lugar.

ENTREGA
- Primeiro o texto de cada slide (título e texto separados) e a legenda,
  com no máximo 3 frases e o CTA no fim.
- Depois que eu aprovar o texto e o estilo, gere cada slide em PNG 1080
  x 1350, numerados (01.png, 02.png...), num .zip.`, 'Prompt mestre — instruções do projeto'),
        ],
      },
      {
        id: 'mes',
        kicker: '03',
        heading: 'O mês inteiro: 30 temas',
        blocks: [
          p('Numa conversa nova dentro do projeto, peça o plano do mês. Revise a tabela, tire o que não tem a ver com você e peça outros no lugar.'),
          code('prompt', 'Monta o plano de 1 mês de carrosséis: 30 temas, um por dia, a partir de\n[data de início].\nPra cada tema: o problema (um só), o arco narrativo (A, B ou C), o\ngancho da capa em até 8 palavras e o CTA.\nNão repete o mesmo problema nem o mesmo arco dois dias seguidos.\nEntrega numa tabela com: dia, data, problema, arco, gancho e CTA.', 'Pedido do plano'),
        ],
      },
      {
        id: 'texto',
        kicker: '04',
        heading: 'O texto de cada carrossel',
        blocks: [
          p('Peça de 5 em 5: lote pequeno sai melhor e dá para revisar. Se você já gravou um Reels sobre o tema, cole o roteiro junto e o Claude transforma em carrossel.'),
          code('prompt', 'Escreve os carrosséis dos dias 1 a 5 do plano, seguindo a estrutura de 6\npartes e as 10 regras.\nPra cada um: o texto de cada slide (título e texto separados), qual arco\nvocê usou e a legenda.\n[Opcional: aqui está o roteiro do meu Reels sobre o dia 3: ...]', 'Pedido de texto'),
        ],
      },
      {
        id: 'estilos',
        kicker: '05',
        heading: 'Escolha a cara',
        blocks: [
          p('Com o texto aprovado, peça as quatro capas. Fique com a que mais gostar e mande gerar o resto naquele estilo.'),
          code('prompt', 'Pro carrossel do dia 1, me propõe 4 estilos de capa diferentes, com o\ntexto aprovado. Mostra as 4 lado a lado e numera de 1 a 4.\nDepois que eu escolher, faz os outros slides no mesmo estilo.', 'Pedido de estilos'),
        ],
      },
      {
        id: 'design',
        kicker: '06',
        heading: 'O design da sua marca',
        blocks: [
          p('Envie 2 ou 3 carrosséis seus de que você gosta (em imagem), o seu logo e o código das suas cores. O Claude ajusta o modelo e você usa o mesmo o mês inteiro. Se você usa o Claude Design, dá para anexar o seu sistema de design na criação e exportar em PDF, PPTX ou .zip.'),
          code('prompt', 'Esse é o meu sistema de design: cores [códigos], fontes [nomes] e o logo\nem anexo. Também mandei 3 carrosséis meus como referência.\nAjusta o estilo escolhido pra minha marca e me mostra a capa e um slide\nde dentro.\nQuando eu aprovar, me devolve o bloco MEU DESIGN do prompt mestre\natualizado pra eu colar nas instruções do projeto.', 'Pedido de design'),
        ],
      },
      {
        id: 'imagens',
        kicker: '07',
        heading: 'Gere as imagens',
        blocks: [
          p('Com tudo aprovado, peça os PNGs. Baixe o .zip, confira as capas e, se algo precisar de ajuste, peça ali mesmo (“no slide 3, diminui o título”).'),
          code('prompt', 'Gera os slides do carrossel do dia 1 em PNG, 1080 x 1350, no estilo\naprovado, numerados de 01 a NN.\nAntes de entregar, confere cada slide: texto cortado, acento errado,\nnada colado na borda.\nEntrega um .zip e uma prévia com todos os slides lado a lado.', 'Pedido de imagens'),
        ],
      },
      {
        id: 'antes-de-postar',
        heading: 'Antes de postar',
        blocks: [
          list(
            '**Leia tudo uma vez.** O Claude erra: acento, palavra repetida, número que você não passou. Uma leitura rápida da capa e do CTA evita post com erro.',
            '**Comece com uma semana.** Faça os 5 primeiros, poste e veja o que funcionou. Ajuste o prompt mestre e só depois faça o resto do mês.',
            '**Reels vira carrossel.** Todo roteiro de Reels já gravado pode virar carrossel: mesmo problema, mesma solução, outro formato.',
            '**Transforme correção em regra.** Quando você corrigir a mesma coisa duas vezes, peça ao Claude para transformar a correção numa regra nova do prompt mestre e cole nas instruções do projeto. Em um mês, ele escreve do seu jeito sem você pedir.',
          ),
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'carrosseis-design-system-claude-design',
    title: 'Carrosséis com a cara da sua marca no Claude Design',
    shortTitle: 'Carrossel com design system',
    subtitle: 'Dê ao Claude o manual visual da marca e os slides já saem no seu visual.',
    description:
      'Do design system ao carrossel postado: referências, prompt do design system, prompt do carrossel, ajustes, exportação e versão para LinkedIn.',
    kicker: 'Design',
    tags: ['Claude Design', 'Design system', 'Carrossel', 'LinkedIn'],
    readingTime: '9 min',
    updatedAt: '2026-11-10',
    resources: ['claude-design'],
    sources: [
      { label: 'Começar no Claude Design', href: 'https://support.claude.com/en/articles/14604416-get-started-with-claude-design' },
      { label: 'O que são artifacts', href: 'https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them' },
      RELEASE_NOTES,
    ],
    sections: [
      {
        id: 'intro',
        heading: 'A ideia',
        blocks: [
          p('Carrossel feito por IA costuma ter a mesma cara: fundo genérico, fonte qualquer, cor que não é da marca. O caminho para fugir disso é dar ao Claude um **design system** — o manual visual da marca, com cores, fontes, botões e cards. Com ele pronto no Claude Design, você pede um carrossel sobre qualquer tema e os slides saem no seu visual; depois é só ajustar e exportar.'),
          warn('O Claude monta layout, texto e design, mas **não gera foto**. Se o seu visual usa imagens (vidros, cromados, retratos), elas vêm de um gerador de imagem e você as sobe junto com as referências.', 'O que ele não faz'),
        ],
      },
      {
        id: 'abrir',
        kicker: '01',
        heading: 'Abra o Claude Design',
        blocks: [
          p('Segundo a central de ajuda, o Claude Design está disponível em todos os planos, inclusive o gratuito. Numa conversa, peça um design ou escolha **Output > Design** na caixa de mensagem; também dá pela aba Artifacts, escolhendo um modelo de Design, e pelos apps de celular.'),
          p('O **design system** (passo 3) está em beta nos planos Pro, Max, Ultra, Team e Enterprise, segundo o guia de origem. No plano gratuito, dá para fazer o mesmo carrossel enviando as referências na própria conversa e pedindo para seguir o visual delas (passo 4).'),
        ],
      },
      {
        id: 'referencias',
        kicker: '02',
        heading: 'Junte as referências',
        blocks: [
          p('Separe numa pasta: o logo, as fontes (o arquivo ou só o nome), as cores (o código, como `#E8721E`), prints de posts seus de que você gosta e, se tiver, um deck ou PDF da marca ou um arquivo do Figma. Escreva também duas ou três linhas sobre a marca: o que ela faz, para quem fala e o estilo visual. Isso vai no campo de descrição.'),
        ],
      },
      {
        id: 'design-system',
        kicker: '03',
        heading: 'Peça o design system',
        blocks: [
          p('Numa conversa nova, suba os arquivos do passo 2 e cole o prompt abaixo, trocando o que está entre colchetes. O Claude Design monta a paleta, a tipografia, os componentes e os padrões de layout. Confira cada parte e peça ajuste no chat até ficar a sua marca; quando estiver certo, publique o design system para que os próximos designs passem a usá-lo.'),
          code('prompt', `Monte um design system pra minha marca a partir dos arquivos que enviei.
Marca: [NOME DA MARCA]
O que ela faz: [UMA FRASE]
Pra quem fala: [SEU PÚBLICO]
Uso principal: carrosséis do Instagram em 1080 × 1350 (4:5).
Estilo visual: [EX.: limpo, editorial e minimalista; fundo claro e
quente; imagens 3D de vidro e cromo; laranja só nos botões e destaques;
cards de vidro fosco com texto branco].
Inclua: paleta de cores com nome e código de cada cor, fontes com
tamanhos e pesos pra título, subtítulo e texto, e os componentes de um
slide (capa, slide de conteúdo, slide de chamada final, botão, card e
numeração tipo // 01).
Use só as cores e fontes das referências. Se faltar alguma coisa, me
pergunte antes de inventar.`, 'Prompt do design system'),
        ],
      },
      {
        id: 'carrossel',
        kicker: '04',
        heading: 'Peça o carrossel',
        blocks: [
          p('Com o design system pronto, peça o carrossel. No plano gratuito, suba as mesmas referências nessa conversa e acrescente: “siga o visual das imagens que enviei”.'),
          code('prompt', `Usando o design system da minha marca, crie um carrossel pro Instagram
em 1080 × 1350 (4:5) sobre: [TEMA].
Estrutura: 7 slides.
1. Capa com um título curto que dê vontade de arrastar.
2 a 6. Um ponto por slide: título curto e no máximo duas frases.
7. Chamada final: [O QUE A PESSOA DEVE FAZER, EX.: comentar uma palavra,
salvar o post].
Numere os slides (// 01, // 02…), use as imagens que enviei como fundo e
mantenha bastante espaço vazio.
Escreva em português do Brasil, no tom: [EX.: direto e próximo]. Não
invente números nem dados.`, 'Prompt do carrossel'),
        ],
      },
      {
        id: 'ajustes',
        kicker: '05',
        heading: 'Ajustes finais',
        blocks: [
          p('Há três jeitos de mexer: pelo **chat**, para mudanças grandes (trocar a cor de tudo, mudar a ordem dos slides); por **comentário**, clicando no ponto do slide que quer mudar; e **direto na tela**, arrastando, redimensionando e trocando fonte, cor e texto no painel de propriedades.'),
          code('prompt', 'Ajuste o carrossel:\n- deixe o título da capa maior e com no máximo 6 palavras;\n- arredonde os cantos dos cards em 8 px;\n- confira se todo texto tem contraste com o fundo e se nada passa da\n  margem;\n- revise a ortografia e os acentos de todos os slides.\nNão mude as cores nem as fontes do design system.', 'Prompt de ajuste'),
        ],
      },
      {
        id: 'exportar',
        kicker: '06',
        heading: 'Exporte e poste no Instagram',
        blocks: [
          p('No botão **Export**, no canto superior, o Claude Design exporta em .zip, PDF, PPTX, Google Slides e HTML, e envia para o Canva e outras ferramentas. Para o Instagram, o caminho mais simples é mandar para o Canva e baixar cada slide em PNG ou JPG; depois, monte o carrossel no app do Instagram, na ordem.'),
        ],
      },
      {
        id: 'outras-redes',
        kicker: '07',
        heading: 'Leve para outras redes',
        blocks: [
          p('Para usar o mesmo carrossel em outra rede, peça a versão no formato dela. No LinkedIn, exporte em PDF e publique como documento: cada página vira um slide.'),
          code('prompt', 'Faça uma versão deste carrossel em formato quadrado, 1080 × 1080, pro\nLinkedIn. Mantenha o design system, o texto e a ordem dos slides; só\nreorganize o layout pra caber no quadrado, sem cortar texto nem imagem.\nDepois deixe pronto pra exportar em PDF.', 'Prompt para outra rede'),
        ],
      },
      {
        id: 'nao-parecer-ia',
        heading: 'Para não parecer feito por IA',
        blocks: [
          list(
            '**Imagem própria, não genérica.** O que mais entrega carrossel de IA é a imagem genérica. Use foto sua, do seu produto ou imagens geradas no seu estilo em um gerador de imagem, e suba junto com as referências.',
            '**Pouco texto por slide.** Um ponto por slide, título curto e no máximo duas frases. Se precisar de mais, é mais um slide.',
            '**Sempre o mesmo design system.** É a repetição do visual que faz a pessoa reconhecer a sua marca no feed antes de ler o nome.',
            '**Confira antes de postar.** Leia cada slide: acento, número, nome de produto. O Claude pode errar, e quem posta é você.',
            '**Gaste o tempo no design system, não no carrossel.** Uma tarde caprichando nas referências e nos ajustes economiza horas em cada post depois.',
          ),
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'som-para-videos-claude-code',
    title: 'Som para os seus vídeos: três ferramentas gratuitas',
    shortTitle: 'Som para vídeos',
    subtitle: 'Earshot, a skill sound-effects e a API do Openverse, com o comando de cada uma.',
    description:
      'Como criar, encaixar no frame e baixar efeitos sonoros para vídeos feitos em código com o Claude Code — e como conferir a licença de cada som.',
    kicker: 'Vídeo',
    tags: ['Áudio', 'Vídeo', 'Claude Code', 'Efeitos sonoros'],
    readingTime: '8 min',
    updatedAt: '2026-11-10',
    resources: ['earshot', 'motion-graphics-skills'],
    sources: [
      { label: 'Earshot (repositório)', href: 'https://github.com/Leonxlnx/earshot' },
      { label: 'motion-graphics (repositório)', href: 'https://github.com/Barty-Bart/motion-graphics' },
      { label: 'Guias da API do Openverse', href: 'https://docs.openverse.org/api/guides/index.html' },
      { label: 'Estatísticas de áudio do Openverse', href: 'https://api.openverse.org/v1/audio/stats/' },
    ],
    sections: [
      {
        id: 'intro',
        heading: 'Três jeitos de resolver o som',
        blocks: [
          p('Vídeo feito em código costuma sair mudo. Estas três ferramentas cobrem etapas diferentes: **criar** o som que você não encontrou (Earshot), **encaixar** cada som no frame certo (skill sound-effects) e **buscar e baixar** sons abertos com a licença registrada (API do Openverse). Funcionam com o Claude Code e com vídeos montados em código.'),
          note('Comandos e funções abaixo vêm dos READMEs dos projetos, conferidos em 10/11/2026. A seleção das três ferramentas parte de uma página de entregas do GOAT (@gustagoat.ai). Projetos mudam: confira o README antes de instalar.', 'Conferência e crédito'),
        ],
      },
      {
        id: 'earshot',
        kicker: '01',
        heading: 'Earshot: cria o som que você não achou',
        blocks: [
          p('Projeto de código aberto (licença MIT) que roda no seu computador, só com CPU. Ele dá “ouvidos” ao agente — descreve o que um arquivo soa, mede loudness e sincronia com a imagem — e permite **criar sons novos em código** e montar um kit de sons para o projeto. O banco inclui 252 efeitos que renderizam em segundos, sem rede.'),
          p('Pré-requisitos: [uv](https://docs.astral.sh/uv/getting-started/installation/) e ffmpeg/ffprobe no PATH. Na primeira vez, `earshot doctor --fetch` baixa dois modelos abertos (cerca de 1,1 GB).'),
          code('terminal', 'uv tool install "earshot[mcp] @ git+https://github.com/Leonxlnx/earshot"\nearshot doctor --fetch', 'Instalação'),
          code('terminal', 'earshot forge whoosh --target "a fast crisp air whoosh" --dir made/whoosh', 'Criar um som'),
          code('terminal', 'earshot kit init --preset launch -o audio/kit.json\nearshot kit render audio/kit.json --out audio/kit', 'Montar um kit (preset launch, para vídeos cortados no ritmo da música)'),
          code('terminal', 'claude mcp add earshot --scope user -e EARSHOT_THREADS=3 -- earshot mcp', 'Opcional: usar como servidor MCP no Claude Code'),
          note('Cada chamada de linha de comando carrega os modelos (o README fala em 20 a 40 segundos). Para muitas chamadas seguidas, o README recomenda o servidor MCP, que mantém os modelos carregados. Os comandos `sfx` e `kit` não carregam modelos.', 'Desempenho'),
        ],
      },
      {
        id: 'sound-effects',
        kicker: '02',
        heading: 'Skill sound-effects: coloca cada som no frame',
        blocks: [
          p('Faz parte do repositório `motion-graphics`, que reúne skills de edição de vídeo para o Claude Code. Segundo o README, a `sound-effects` adiciona efeitos sonoros reais, temporizados no ritmo e medidos, para não soar como bipes baratos. Os efeitos incluídos no repositório estão sob CC0 1.0.'),
          code('terminal', 'npx skills add Barty-Bart/motion-graphics', 'Instalação — na lista, escolha a skill sound-effects'),
          code('prompt', 'Use a skill sound-effects neste vídeo. Monte a lista de momentos que pedem\nsom, coloque cada um no frame certo e me passe os 5 trechos pra eu\nconferir de fone.', 'Pedido no Claude Code'),
          p('Um commit de 13/10/2026 acrescentou uma etapa de **checagem de licença**: antes da exportação final, a skill pergunta onde o vídeo será publicado, confere a página de licença de cada fonte usada e gera um `CREDITS.txt` pronto para colar na descrição. Ela também avisa quando a música ainda não teve a licença confirmada.'),
        ],
      },
      {
        id: 'openverse',
        kicker: '03',
        heading: 'API do Openverse: o agente busca e baixa',
        blocks: [
          p('O Openverse é um catálogo de mídia aberta. Pela API de áudio (`https://api.openverse.org/v1/audio/`), o agente busca efeitos, gravações e música. Na conferência de 10/11/2026, o endpoint de estatísticas somava **5.223.435 áudios** (Wikimedia Commons, Jamendo e Freesound).'),
          code('prompt', 'Use a API do Openverse (https://api.openverse.org/v1/audio/) pra buscar 3\nwhooshes fortes. Baixe na pasta sons/ e salve autor, licença e link de\ncada um em sons/CREDITOS.txt. Use só licenças que permitem uso comercial.', 'Pedido no Claude Code'),
          warn('Cada áudio tem a própria licença, e algumas exigem crédito ao autor. Confira antes de publicar — principalmente se o vídeo for monetizado.', 'Licenças'),
        ],
      },
      {
        id: 'escolher',
        heading: 'Qual usar quando',
        blocks: [
          {
            type: 'compare',
            columns: [
              { title: 'Earshot', items: ['Você quer um som novo ou um kit coerente', 'Precisa medir sincronia com o corte', 'Exige instalar uv, ffmpeg e ~1,1 GB de modelos'] },
              { title: 'sound-effects', items: ['Você já tem o vídeo e quer o som no frame certo', 'Gera lista de momentos e CREDITS.txt', 'Instala em um comando com npx'] },
              { title: 'Openverse', items: ['Você prefere gravações reais abertas', 'Busca e baixa por API, com licença registrada', 'Qualidade e licença variam de som para som'] },
            ],
          },
        ],
      },
    ],
  },
];
