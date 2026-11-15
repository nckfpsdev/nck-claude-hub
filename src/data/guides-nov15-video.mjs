/**
 * Guias adicionados em 15/11/2026 (grupo: edição de vídeo com Claude Code).
 * Texto reescrito a partir de guias em PDF enviados ao site. Os repositórios citados
 * foram verificados como existentes em 15/11/2026; licenças e requisitos são os dos
 * guias de origem ("segundo o guia") e mudam: confira o README antes de instalar.
 * Sem ofertas, cursos ou eventos pagos do material original.
 */

const p = (text) => ({ type: 'p', text });
const h3 = (text) => ({ type: 'h3', text });
const list = (...items) => ({ type: 'list', items });
const code = (env, codeStr, title) => ({ type: 'code', env, code: codeStr, title });
const note = (text, title) => ({ type: 'callout', tone: 'info', title, text });
const warn = (text, title) => ({ type: 'callout', tone: 'warn', title, text });

export const GUIDES_NOV15_VIDEO = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'editar-video-claude-code-remotion',
    title: 'Editar vídeo com o Claude: passo a passo com Claude Code, FFmpeg e Remotion',
    shortTitle: 'Editar vídeo (passo a passo)',
    subtitle: 'Cortar silêncios, aplicar filtro de cor, legenda, textos animados, sons e exportar vertical.',
    description:
      'Do zero ao vídeo final: instalar Claude Code, FFmpeg e Remotion e usar cinco prompts prontos para cortar silêncios, aplicar LUT, legendar, animar a marca, pôr efeitos sonoros e exportar 1080x1920.',
    kicker: 'Vídeo',
    tags: ['Claude Code', 'Remotion', 'FFmpeg', 'Reels'],
    readingTime: '10 min',
    updatedAt: '2026-11-15',
    resources: ['remotion-skills'],
    sources: [
      { label: 'Instalar o Claude Code', href: 'https://code.claude.com/docs/en/setup' },
      { label: 'Skills oficiais do Remotion (GitHub)', href: 'https://github.com/remotion-dev/skills' },
      { label: 'Remotion', href: 'https://www.remotion.dev' },
      { label: 'FFmpeg', href: 'https://ffmpeg.org' },
      { label: 'Node.js', href: 'https://nodejs.org' },
    ],
    sections: [
      {
        id: 'intro',
        heading: 'Como funciona',
        blocks: [
          p('Você fala com o Claude como falaria com um editor, e ele mexe no arquivo de verdade, no seu computador. São três peças: o **Claude Code** (o Claude que trabalha nas pastas do computador), o **FFmpeg** (programa gratuito que corta, junta e muda a cor do vídeo) e o **Remotion** (cria textos, legendas e animações por código que o Claude escreve).'),
          note('Segundo o guia, até 09/11/2026 não existia conector oficial do CapCut no Claude; tudo aqui roda com ferramentas oficiais. O Claude Code exige plano pago do Claude (o plano grátis não o inclui, segundo o guia). O Remotion é grátis para pessoa física e empresa com até 3 funcionários; empresa maior precisa de licença paga, segundo o guia: confira em remotion.dev.', 'Requisitos'),
          list(
            'Mac, Windows ou Linux, com pelo menos 4 GB de memória e Node.js (versão LTS).',
            'Seu vídeo bruto e, se quiser filtro de cor, um arquivo LUT (`.cube`) na pasta do projeto.',
            'O Claude mostra o que vai fazer e pede permissão antes de rodar comandos. O original não é apagado: o editado sai como arquivo novo.',
          ),
        ],
      },
      {
        id: 'instalar',
        kicker: '01–03',
        heading: 'Instalar tudo',
        blocks: [
          code('terminal', `# Claude Code — Mac ou Linux (Terminal)
curl -fsSL https://claude.ai/install.sh | bash
# Claude Code — Windows (PowerShell)
irm https://claude.ai/install.ps1 | iex
# depois: claude --version`, 'Claude Code'),
          code('terminal', `# Mac (Homebrew)
brew install ffmpeg
# Windows (PowerShell)
winget install --id Gyan.FFmpeg
# conferir
ffmpeg -version`, 'FFmpeg'),
          p('Se travar, abra o Claude Code e peça: “instala o FFmpeg neste computador pra mim e confere se funcionou”.'),
          code('terminal', `npx create-video --yes --blank meus-videos
cd meus-videos
npx remotion skills add
claude`, 'Pasta do Remotion com as skills oficiais'),
          p('Coloque o vídeo bruto e o LUT dentro de `meus-videos`. Para ver a prévia no navegador, peça ao Claude para rodar `npm run dev`.'),
        ],
      },
      {
        id: 'prompts',
        kicker: '04–09',
        heading: 'Os cinco pedidos, um de cada vez',
        blocks: [
          p('Primeiro os cortes, depois a legenda, depois os textos. Se algo sair errado, você sabe em qual passo foi e ajusta só aquilo.'),
          code('prompt', `Tenho um vídeo nesta pasta: [bruto.mp4].
1. Corta os silêncios maiores que 0,5 segundo e deixa com um ritmo natural e
   fluido. Não corta no meio de palavra e deixa uma pequena folga antes e
   depois de cada fala.
2. Aplica o filtro de cor (LUT) que está na mesma pasta: [meu-filtro.cube].
3. Salva o resultado como "editado.mp4", sem mexer no original.
No fim, me diz quanto tempo o vídeo tinha e quanto ficou.`, 'Prompt 1 · silêncios + filtro de cor'),
          code('prompt', `Usa o Remotion. Transcreve a fala do "editado.mp4" e cria uma legenda na tela:
- de 2 a 4 palavras por vez, sincronizada com a fala;
- letra branca grossa com contorno preto, no terço de baixo do vídeo;
- a palavra que está sendo falada em destaque na cor [ex.: amarelo].
Antes de gerar o vídeo, me mostra o texto da legenda pra eu corrigir.`, 'Prompt 2 · legenda'),
          note('Para a legenda, o Claude precisa transcrever o áudio; segundo o guia, o Remotion tem ferramenta oficial para isso (Whisper, rodando no seu computador). Confira o texto: a transcrição erra nome próprio e palavra técnica.', 'Transcrição'),
          code('prompt', `Usa o Remotion e o "editado.mp4" com a legenda.
Minha marca: cores [ex.: azul #1d8fd0 e branco], fonte [nome da fonte],
logo em public/[logo.png].
1. Cria um título animado nos 3 primeiros segundos com o texto: [o gancho do vídeo].
2. Quando eu falar de [assunto], mostra uma chamada na tela com: [texto curto].
3. Põe o meu logo pequeno no canto de cima, o vídeo todo.
Animações suaves, nada piscando. Me mostra a prévia antes de exportar.`, 'Prompt 3 · textos e animações com a marca'),
          code('prompt', `Usa os sons da pasta public/sons.
Põe um "whoosh" quando o título entra, um "pop" em cada chamada na tela e um
clique quando o logo aparece. O volume dos efeitos fica baixo, sem atrapalhar
a minha voz.`, 'Prompt 4 · efeitos sonoros'),
          p('O Claude não cria som: usa os arquivos que você põe em `public/sons`. Baixe efeitos livres de direitos autorais e confira a licença de cada um.'),
          code('prompt', `Exporta o vídeo final com tudo (cortes, filtro de cor, legenda, textos,
animações e sons) em 1080x1920, vertical, 30 quadros por segundo, em MP4, com o
nome "final.mp4". Depois confere se a duração bate e se o áudio está sincronizado
com a imagem.`, 'Prompt 5 · exportar para Reels'),
        ],
      },
      {
        id: 'dicas',
        heading: 'Para sair do jeito que você quer',
        blocks: [
          list(
            '**Teste com 30 segundos** antes do vídeo importante.',
            '**Salve o seu estilo**: depois de acertar, peça “anota no CLAUDE.md desta pasta como eu gosto dos cortes, da legenda e das cores”.',
            '**Assista inteiro antes de postar**: o Claude confere duração e sincronia, mas quem decide se ficou bom é você.',
          ),
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'oito-skills-editar-video-claude-code',
    title: 'As 8 skills para editar vídeo com o Claude Code',
    shortTitle: '8 skills de edição de vídeo',
    subtitle: 'video-use, ffmpeg-skill, Herk Edit Kit, Claude GIF, Motion Design, Remotion, Video Editor Skills e OpenMontage.',
    description:
      'Oito skills de código aberto que fazem o Claude Code cortar, legendar, converter, animar e montar vídeos, com requisitos, custos de serviços externos, licenças e comando de instalação de cada uma.',
    kicker: 'Vídeo',
    tags: ['Skills', 'Vídeo', 'FFmpeg', 'Claude Code'],
    readingTime: '9 min',
    updatedAt: '2026-11-15',
    resources: ['video-use', 'ffmpeg-skill', 'herk-edit-kit', 'claude-gif', 'claude-motion-design', 'remotion-skills', 'video-editor-skills', 'openmontage'],
    sources: [
      { label: 'browser-use/video-use', href: 'https://github.com/browser-use/video-use' },
      { label: 'kajisho5/ffmpeg-skill', href: 'https://github.com/kajisho5/ffmpeg-skill' },
      { label: 'nateherkai/herk-edit-kit', href: 'https://github.com/nateherkai/herk-edit-kit' },
      { label: 'AgriciDaniel/claude-gif', href: 'https://github.com/AgriciDaniel/claude-gif' },
      { label: 'howseen-ai/claude-motion-design', href: 'https://github.com/howseen-ai/claude-motion-design' },
      { label: 'remotion-dev/skills', href: 'https://github.com/remotion-dev/skills' },
      { label: 'appariciojunior/video-editor-skills', href: 'https://github.com/appariciojunior/video-editor-skills' },
      { label: 'calesthio/OpenMontage', href: 'https://github.com/calesthio/OpenMontage' },
    ],
    sections: [
      {
        id: 'intro',
        heading: 'Antes de escolher',
        blocks: [
          p('Uma skill é um pacote de instruções que ensina o Claude a fazer uma tarefa nova. Estas oito fazem o Claude editar vídeo no seu computador: você descreve em texto e ele corta, legenda, converte, anima e gera o arquivo. Rodam no Claude Code (exige plano pago do Claude) e quase todas usam o FFmpeg. Na primeira vez, peça “instala o que essa skill precisa” e o Claude guia.'),
          warn('O código é grátis, mas nem tudo em volta é: algumas pedem chave de serviço externo (transcrição, imagens com IA) ou programa pago. Está em “Atenção” de cada uma. Trabalhe numa **cópia** dos vídeos e teste com 1 ou 2 minutos: editar gasta bastante uso do Claude. Os requisitos e licenças abaixo são os do guia de origem (conferidos pelo autor em 09/11/2026); os repositórios existem em 15/11/2026, mas confira o README e o dono antes de instalar.', 'Custo e segurança'),
          note('Comece pela que resolve o seu problema: só cortar e legendar → video-use ou ffmpeg-skill. Reels toda semana → Herk Edit Kit. Vídeo animado sem gravar nada → Claude Motion Design, Remotion ou OpenMontage.', 'Qual escolher'),
        ],
      },
      {
        id: 'skills',
        heading: 'As 8 skills',
        blocks: [
          h3('1. video-use — corta pausas e tropeços, legenda e cor'),
          p('Põe os brutos numa pasta e pede o vídeo. Tira palavras de enchimento, falsos começos e tempo morto, acerta a cor, legenda e pode criar animações. Mostra o plano e espera o seu ok antes de cortar. **Atenção:** pede chave da ElevenLabs (transcrição, conta própria), ffmpeg e Python. MIT.'),
          code('prompt', 'Instala pra mim o https://github.com/browser-use/video-use. Lê o install.md primeiro, configura o ffmpeg, registra a skill e me pede a chave da ElevenLabs quando precisar. Depois lê o SKILL.md.', 'Instalação (do README, traduzido)'),
          h3('2. ffmpeg-skill — corta, comprime, converte e exporta'),
          p('42 ferramentas sobre o FFmpeg: cortar e juntar, tirar tempo morto, mudar formato, comprimir, limpar áudio, nivelar volume, legenda, logo e exportação para Reels/TikTok/Shorts/YouTube. Local, sem nuvem e sem chave. **Atenção:** legenda a partir da fala pede um programa de transcrição à parte (o README sugere faster-whisper). MIT.'),
          code('terminal', 'npx ffmpeg-skill\nnpx ffmpeg-skill doctor'),
          h3('3. Herk Edit Kit — 15 skills para Reels e Shorts'),
          p('Kit com 15 skills: transcreve, tira silêncio e erros, planeja gancho e fechamento, legenda, B-roll, música, efeitos e animações (com HyperFrames). **Atenção:** Node.js 22+, Git, ffmpeg e Chrome; a transcrição usa ElevenLabs (chave paga à parte), mas dá para pedir o Whisper local. MIT.'),
          code('terminal', 'git clone https://github.com/nateherkai/herk-edit-kit.git\ncd herk-edit-kit\nnpm ci\nnpm run setup'),
          h3('4. Claude GIF — vídeo em GIF leve'),
          p('Seis caminhos: converter vídeo, juntar imagens, animar em código (Remotion), SVG animado com fundo transparente, imagens com IA e vídeo com IA (Veo 3.1), além de ajustar o tamanho por destino. **Atenção:** converter e juntar imagens não custa nada; os caminhos com IA pedem chave do Google e geram custo (o guia cita de US$ 0,60 a US$ 4 por clipe de vídeo, segundo o README). Segundo o guia, sem atualização desde abril de 2026. MIT.'),
          code('terminal', 'git clone --depth 1 https://github.com/AgriciDaniel/claude-gif.git\nbash claude-gif/install.sh'),
          code('claude-code', '/gif setup\n/gif convert video.mp4', 'Testar'),
          h3('5. Claude Motion Design — vídeo animado só com código'),
          p('O Claude desenha cada cena numa página, gera quadro a quadro, sincroniza a troca de cena com a batida da música e põe efeitos sonoros. Também refaz um vídeo de lançamento que você goste com a sua marca. **Atenção:** tudo grátis (Chromium, ffmpeg, Python); músicas e imagens de bancos gratuitos (confira a licença de cada uma). MIT.'),
          code('terminal', 'git clone https://github.com/howseen-ai/claude-motion-design.git\ncd claude-motion-design\nmkdir -p ~/.claude/skills && cp -r skill/motion-design ~/.claude/skills/\npip install playwright imageio-ffmpeg numpy pillow && python -m playwright install chromium'),
          h3('6. Remotion Skills — as skills oficiais do Remotion'),
          p('Criar projeto, montar cenas, legendas, mapas animados, abrir prévia e gerar MP4; bom para vídeos repetidos com dados diferentes. **Atenção:** exige Node.js. A licença do Remotion é grátis só para pessoas, empresas pequenas e ONGs (segundo o guia); empresa maior paga.'),
          code('terminal', 'npx skills add remotion-dev/skills'),
          code('claude-code', '/remotion-create   (e, na mesma linha, o que você quer)\n/remotion-studio\n/remotion-render', 'Uso (do README)'),
          h3('7. Video Editor Skills — primeiro corte no DaVinci Resolve'),
          p('12 skills que dão o primeiro corte de vlogs e aulas dentro do DaVinci Resolve: importa, tira regravações e tempo morto, mantém B-roll, põe música, legenda e monta a timeline. **Atenção:** pede o DaVinci Resolve **Studio** (pago, porque a versão grátis não aceita comando externo) e serviço de transcrição com tempo por palavra. Licença **CC BY-NC 4.0**: pode usar nos seus vídeos, mas é proibido vender as skills ou usá-las em produto/serviço pago.'),
          code('terminal', 'git clone https://github.com/appariciojunior/video-editor-skills.git\ncd video-editor-skills\ncp -R skills/* ~/.claude/skills/'),
          h3('8. OpenMontage — estúdio completo, do roteiro ao vídeo'),
          p('Você descreve o vídeo e ele pesquisa, escreve o roteiro, faz a narração, acha música livre, gera ou busca imagens, legenda palavra por palavra e monta (12 linhas de produção, segundo o guia). **Atenção:** funciona sem chave paga (narração grátis com Piper, acervos abertos); com chaves de serviços pagos ganha geração de vídeo e voz com IA. Licença **AGPL-3.0**.'),
          code('terminal', 'git clone https://github.com/calesthio/OpenMontage.git\ncd OpenMontage\nmake setup'),
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'oito-repositorios-github-editor-video',
    title: '8 repositórios do GitHub que transformam o Claude num editor de vídeo',
    shortTitle: '8 repositórios de vídeo',
    subtitle: 'O Claude não edita sozinho: ele comanda ferramentas. Estes projetos são essas ferramentas.',
    description:
      'Ghost Editor, FFmpeg Skill, Claude Shorts, Motion Skills, yt-dlp, Whisper, Awesome Claude Video Skills e HyperFrames: o que cada um faz, requisitos e como começar, com os cuidados de licença e de direitos de uso.',
    kicker: 'Vídeo',
    tags: ['GitHub', 'Vídeo', 'Skills', 'Whisper'],
    readingTime: '7 min',
    updatedAt: '2026-11-15',
    resources: ['ghost-editor', 'ffmpeg-skill', 'claude-shorts', 'motion-skills', 'awesome-claude-video-skills', 'hyperframes'],
    sources: [
      { label: 'kurbaitaev/ghost-editor', href: 'https://github.com/kurbaitaev/ghost-editor' },
      { label: 'kajisho5/ffmpeg-skill', href: 'https://github.com/kajisho5/ffmpeg-skill' },
      { label: 'AgriciDaniel/claude-shorts', href: 'https://github.com/AgriciDaniel/claude-shorts' },
      { label: 'iart-ai/motion-skills', href: 'https://github.com/iart-ai/motion-skills' },
      { label: 'yt-dlp/yt-dlp', href: 'https://github.com/yt-dlp/yt-dlp' },
      { label: 'openai/whisper', href: 'https://github.com/openai/whisper' },
      { label: 'zhuyansen/awesome-claude-video-skills', href: 'https://github.com/zhuyansen/awesome-claude-video-skills' },
      { label: 'heygen-com/hyperframes', href: 'https://github.com/heygen-com/hyperframes' },
    ],
    sections: [
      {
        id: 'intro',
        heading: 'A ideia',
        blocks: [
          p('O Claude não abre um programa de edição nem mexe na imagem como um editor. O que ele faz bem é **comandar as ferramentas que editam**. Seis dos oito projetos são skills; dois (yt-dlp e Whisper) são programas que o Claude usa por baixo dos panos. Todos existem no GitHub em 15/11/2026; licenças e requisitos abaixo são os do guia de origem (conferidos em 08/11/2026): confirme no README. Comece por um, teste com um vídeo curto e só depois vá para o próximo.'),
          warn('Há muitas cópias desses projetos no GitHub. Use os links desta página, confira o **dono do repositório** e leia o que o projeto pede de permissão antes de instalar. Baixe vídeo só do que você tem direito de usar: o seu, conteúdo livre ou com autorização.', 'Só pelo link oficial'),
        ],
      },
      {
        id: 'oito',
        heading: 'Os 8 projetos',
        blocks: [
          h3('1. Ghost Editor — editar a gravação crua'),
          p('Pega a gravação falando para a câmera (frases repetidas e erros) e devolve um Reels: escolhe a melhor tentativa de cada frase, corta, põe legenda, efeitos e som; mais de 20 estilos; dá para pedir “edita o meu igual a este Reels”. **Atenção:** precisa de Mac com chip Apple (M1+) e cerca de 4 GB livres; chave grátis do Gemini opcional. Testado em inglês e russo. MIT.'),
          code('prompt', 'Install the ghost-editor skill: clone https://github.com/kurbaitaev/ghost-editor into ~/.claude/skills/ghost-editor and follow its docs/INSTALL.md.'),
          h3('2. FFmpeg Skill — cortar, aparar, converter'),
          p('42 ferramentas de edição sobre o FFmpeg, tudo local, sem chave. Precisa de Node.js e FFmpeg. MIT.'),
          code('terminal', 'npx ffmpeg-skill'),
          h3('3. Claude Shorts — vídeo longo em Shorts'),
          p('Lê a transcrição de um vídeo longo, dá nota aos melhores trechos e mostra as opções; você escolhe e ele corta na vertical, acompanha quem fala e põe legenda animada. Python 3.10+, Node 18+ e FFmpeg; no Windows, só via WSL 2. MIT.'),
          code('terminal', 'git clone https://github.com/AgriciDaniel/claude-shorts.git\ncd claude-shorts\nbash install.sh'),
          h3('4. Motion Skills — motion graphics'),
          p('56 skills em 19 pacotes por assunto (texto animado, vídeo explicativo, TikTok/Reels, mapas animados); instale só o que for usar. **Atenção:** é de uma empresa (iart.ai) que também vende uma ferramenta pronta; as skills são grátis e abertas (MIT). A lista dos pacotes está no README.'),
          code('terminal', 'npx skills add iart-ai/tiktok-video-skills   # troque pelo pacote que quiser'),
          h3('5. yt-dlp — baixar vídeos'),
          p('Baixa vídeo e áudio do YouTube e de milhares de sites. Com ele instalado, basta pedir ao Claude “baixa esse vídeo” e colar o link. Domínio público (Unlicense). **Respeite os direitos de uso do conteúdo.**'),
          code('terminal', 'python3 -m pip install -U "yt-dlp[default]"'),
          h3('6. Whisper — transcrever'),
          p('Transforma a fala em texto com o tempo de cada trecho e funciona em português; base para legenda e para editar pelo texto (“corta a parte em que eu falo do preço”). Roda no seu computador, grátis, e precisa do FFmpeg. É da OpenAI. MIT.'),
          code('terminal', 'pip install -U openai-whisper'),
          h3('7. Awesome Claude Video Skills — achar mais ferramentas'),
          p('Lista com mais de 400 repositórios para editar, animar e criar vídeo com o Claude Code, por tipo, com nota de segurança e teste lado a lado de 16 deles (segundo o guia). **É uma lista, não se instala.** Trate as notas de segurança de terceiros como ponto de partida, não como garantia.'),
          h3('8. HyperFrames — vídeos com código'),
          p('O Claude monta o vídeo como uma página web (texto, imagens, animações) e o HyperFrames o transforma em vídeo: explicativo, anúncio, abertura, demo. É da HeyGen. Precisa de Node.js 22+. Apache 2.0.'),
          code('terminal', 'npx hyperframes skills update   # uma vez só; depois é só pedir o vídeo'),
        ],
      },
      {
        id: 'combinar',
        heading: 'Um jeito de combinar',
        blocks: [
          list(
            '**Gravou falando para a câmera?** Ghost Editor; para mais controle por corte, FFmpeg Skill com Whisper.',
            '**Vídeo longo (live, aula, podcast)?** Claude Shorts acha os melhores momentos e entrega vertical com legenda.',
            '**Sem câmera?** HyperFrames ou um pacote das Motion Skills.',
          ),
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'vinte-efeitos-video-claude-skills',
    title: '20 efeitos de vídeo para o Claude: skills para criar com um prompt',
    shortTitle: '20 efeitos de vídeo',
    subtitle: 'Grave um take só; o Claude Code monta o efeito por cima, com FFmpeg, OpenCV e MediaPipe.',
    description:
      'Prompt para preparar o computador e criar 20 skills de efeito de vídeo no Claude Code (holofote, título em órbita, portal, mural e mais), como chamá-las por segundo e o pacote Claude Video Effects como atalho.',
    kicker: 'Vídeo',
    tags: ['Skills', 'Vídeo', 'FFmpeg', 'Efeitos'],
    readingTime: '9 min',
    updatedAt: '2026-11-15',
    resources: ['claude-video-effects'],
    sources: [
      { label: 'Claude Video Effects (Vibha-Ramprakash, GitHub)', href: 'https://github.com/Vibha-Ramprakash/claude-video-effects' },
      { label: 'Instalar o Claude Code', href: 'https://code.claude.com/docs/en/setup' },
      { label: 'FFmpeg', href: 'https://ffmpeg.org' },
    ],
    sections: [
      {
        id: 'intro',
        heading: 'Como funciona',
        blocks: [
          p('Você grava um take do jeito que já grava e o Claude Code monta o efeito por cima: escreve um código que acha o rosto quadro a quadro, recorta você do fundo e monta cada camada com o **FFmpeg**. O som original fica intacto. Cada efeito vira uma **skill**, que você chama pelo nome (por exemplo `/holofote`) dizendo em que segundo ela entra.'),
          note('O guia diz que as skills do criador estrangeiro que inspirou o conteúdo não são públicas, então aqui você cria as suas com um prompt. Os efeitos são versões iniciais: confira o resultado antes de postar e peça ajuste em palavras simples (“o texto está cobrindo meu rosto”). Exige Claude Code, que pede plano pago do Claude.', 'Antes de começar'),
        ],
      },
      {
        id: 'preparar',
        kicker: '01',
        heading: 'Prepare o computador (uma vez)',
        blocks: [
          code('prompt', `Quero editar vídeos com efeitos feitos em código aqui no Claude Code.
Confere se este computador tem tudo o que precisa e instala o que faltar, me
explicando cada passo em palavras simples:
1. FFmpeg (o programa que lê e grava vídeo).
2. Node.js 18 ou mais novo.
3. Python 3.10 ou mais novo, com os pacotes opencv-python, mediapipe, numpy e pillow.
No fim, me diz em uma frase o que foi instalado e se está tudo pronto.`, 'Cole no Claude Code'),
        ],
      },
      {
        id: 'skills',
        kicker: '02',
        heading: 'Crie as 20 skills com um prompt',
        blocks: [
          p('O prompt cria uma pasta por efeito em `~/.claude/skills/<nome>/SKILL.md`, valendo em todos os projetos. O `disable-model-invocation: true` faz a skill rodar só quando você chamar pelo nome, e `$ARGUMENTS` é onde entra o que você escreve depois do nome (o vídeo e o tempo), conforme o guia, que cita a documentação de skills do Claude Code.'),
          code('prompt', `Cria 20 skills pessoais de efeitos de vídeo, cada uma em
~/.claude/skills/<nome>/SKILL.md, com os nomes exatos da lista abaixo.
Em todas, o frontmatter tem:
- name: o nome da skill
- description: o que o efeito faz, em uma frase
- disable-model-invocation: true (só roda quando eu chamar com /nome)
O corpo de todas segue estas regras:
- Entrada: $ARGUMENTS traz o vídeo e quando o efeito entra ("de 2 a 5 segundos",
  "quando eu falo 'olha isso'"). Se eu der uma frase, transcreve o áudio e acha o
  segundo exato. Sem tempo, usa os 3 primeiros segundos.
- Ferramentas: Python (OpenCV pra achar o rosto, MediaPipe Selfie Segmentation
  pra recortar a pessoa) e FFmpeg pra montar. Remotion só se pedir 3D ou interface.
- Nada cobre o rosto: o que passaria na frente do rosto vai pra trás da cabeça.
- Entrada e saída do efeito com movimento suave (ease-in-out), nunca linear.
- Áudio original intacto e mesma resolução, proporção e fps do vídeo.
- Antes de entregar, tira 3 quadros do resultado (começo, meio e fim), olha e
  corrige o que estiver errado.
- Salva como <nome do vídeo>_<efeito>.mp4 do lado do original e me diz onde ficou.
As 20 receitas:
1. mural: a câmera recua e o vídeo vira um quadrinho num mural inclinado de cópias dele mesmo; depois mergulha de volta.
2. titulo-orbita: um texto gira numa elipse em volta da cabeça; a metade de trás passa atrás da cabeça.
3. lupa: um disco de vidro desliza pelo quadro e aumenta 2x o que está embaixo.
4. portal: anéis de luz azul se abrem em volta do rosto e a câmera avança através deles.
5. clones: cópias recortadas da pessoa, menores e mais escuras, saem de trás dela.
6. zoom-infinito: o quadro encolhe dentro de uma moldura, que está dentro de outra.
7. cubo: o vídeo vira a face de um cubo 3D que gira 90 graus.
8. vidro-liquido: uma gota de vidro fosco cai embaixo e vira uma barra de vidro com ícones.
9. tela-na-tela: a câmera recua e o vídeo passa na tela de um notebook.
10. quebra-foto: o vídeo vira uma foto com moldura preta e a cabeça sai por cima da moldura.
11. tunel: o fundo vira um túnel de azulejos em perspectiva e a pessoa fica na frente.
12. janelas-3d: janelas de apps flutuam em volta da cabeça em 3D, algumas atrás dela.
13. vertigem: a pessoa fica do mesmo tamanho enquanto o fundo estica e foge pra trás.
14. leque: celulares abrem em leque como cartas e o do meio mostra o vídeo.
15. estilhaco: o quadro racha como vidro e os cacos revelam o próximo trecho.
16. holofote: o quadro escurece e um círculo de luz de teatro acha o rosto e o acompanha.
17. bastidores: a câmera recua e o vídeo aparece dentro de um editor, com linha do tempo.
18. faixa: uma faixa colorida com uma frase minha dá a volta na pessoa.
19. chat-voando: balões de um chat com o Claude voam pra dentro do vídeo e param ao lado da cabeça.
20. cabeca-pra-fora: o vídeo encolhe pra dentro de um painel colorido e a cabeça pula pra fora da borda de cima.
Depois de criar, lista as 20 com o comando de cada uma.`, 'Cole no Claude Code'),
        ],
      },
      {
        id: 'usar',
        kicker: '03–05',
        heading: 'Usar no seu vídeo',
        blocks: [
          p('Arraste o vídeo para a conversa (ou ponha na pasta) e digite `/` com o nome, o arquivo e o momento. Na primeira vez o Claude escreve e testa o código (alguns minutos); nas próximas reaproveita. Vídeo em pé, com você no meio do quadro, dá o melhor resultado.'),
          code('claude-code', `/cabeca-pra-fora meu-video.mp4 de 0 a 3 segundos
/holofote meu-video.mp4 quando eu falo "presta atenção"
/titulo-orbita meu-video.mp4 de 1 a 4 segundos, com o texto CLAUDE CODE
/estilhaco meu-video.mp4 no segundo 12, como transição`, 'Exemplos'),
          list(
            '**Ganchos (5)**: titulo-orbita, portal, clones, vertigem, holofote.',
            '**Transições (7)**: mural, lupa, zoom-infinito, cubo, vidro-liquido, tunel, estilhaco.',
            '**Telas (5)**: tela-na-tela, janelas-3d, leque, bastidores, chat-voando.',
            '**Quebras de quadro (3)**: quebra-foto, faixa, cabeca-pra-fora.',
          ),
          note('Comece pelo `/cabeca-pra-fora`, o mais simples de acertar. Não empilhe os 20 no mesmo vídeo: dois ou três já mudam a cara do conteúdo. Para gravar, deixe espaço acima da cabeça, luz de frente e fundo sem bagunça: os efeitos que passam atrás de você dependem de um recorte limpo. Nem as suas skills nem o pacote abaixo põem trilha ou legenda: finalize no seu editor.', 'Dicas'),
        ],
      },
      {
        id: 'atalho',
        kicker: '06',
        heading: 'Atalho: um pacote pronto',
        blocks: [
          p('O **Claude Video Effects** é um projeto público e gratuito (licença MIT, segundo o guia) da criadora @vibha.in.progress, com 51 efeitos prontos. Os nomes dos efeitos são em inglês. Na primeira vez ele se prepara sozinho (cerca de 2 minutos, segundo o guia). No Windows, troque `~/.claude/skills/effects` por `$HOME\\.claude\\skills\\effects`.'),
          code('terminal', 'git clone https://github.com/Vibha-Ramprakash/claude-video-effects ~/.claude/skills/effects'),
          code('claude-code', '/effects spotlight de 3 a 6 segundos', 'Uso'),
          warn('Há cópias de pacotes de efeitos espalhadas pelo GitHub. Use o link deste guia e confira o dono do projeto antes de instalar.', 'Só pelo link oficial'),
        ],
      },
    ],
  },
];
