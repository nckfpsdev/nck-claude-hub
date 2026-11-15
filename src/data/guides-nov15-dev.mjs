/**
 * Guias adicionados em 15/11/2026 (grupo: desenvolvimento e ferramentas).
 * Texto reescrito a partir de guias em PDF enviados ao site. Onde há fonte primária
 * conferida em 15/11/2026, ela está em "Fontes"; o restante vem marcado
 * como "segundo o guia". Sem ofertas, cursos ou eventos pagos do material original.
 */

const p = (text) => ({ type: 'p', text });
const h3 = (text) => ({ type: 'h3', text });
const list = (...items) => ({ type: 'list', items });
const code = (env, codeStr, title) => ({ type: 'code', env, code: codeStr, title });
const note = (text, title) => ({ type: 'callout', tone: 'info', title, text });
const warn = (text, title) => ({ type: 'callout', tone: 'warn', title, text });

export const GUIDES_NOV15_DEV = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'limpar-tv-android-claude-code',
    title: 'Limpar a sua TV Android com o Claude Code (CleanYourTV)',
    shortTitle: 'Limpar a TV Android',
    subtitle: 'Backup, apps de anúncio e rastreio desligados sem apagar nada, tela inicial limpa e como desfazer tudo.',
    description:
      'Passo a passo do CleanYourTV, projeto aberto que usa o Claude Code para limpar uma TV Android ou Google TV pelo Wi-Fi: preparação, riscos, garantia, ADB aberto, notas por marca e como desfazer.',
    kicker: 'Claude Code',
    tags: ['Claude Code', 'Android TV', 'Privacidade', 'ADB'],
    readingTime: '15 min',
    updatedAt: '2026-11-15',
    resources: ['cleanyourtv'],
    sources: [
      { label: 'CleanYourTV no GitHub (Gathin23)', href: 'https://github.com/Gathin23/cleanyourtv' },
      { label: 'PROMPT.md oficial do projeto', href: 'https://github.com/Gathin23/cleanyourtv/blob/main/PROMPT.md' },
      { label: 'Como desfazer tudo (restore.md)', href: 'https://github.com/Gathin23/cleanyourtv/blob/main/docs/restore.md' },
      { label: 'Depois de uma atualização da TV (firmware-updates.md)', href: 'https://github.com/Gathin23/cleanyourtv/blob/main/docs/firmware-updates.md' },
      { label: 'Procurar o seu modelo de TV', href: 'https://cleanyour.tv/tvs' },
      { label: 'Samsung, LG, Roku e VIDAA', href: 'https://cleanyour.tv/not-android' },
      { label: 'Instalar o Claude Code', href: 'https://code.claude.com/docs/en/setup' },
      { label: 'Platform-Tools, o ADB oficial do Google', href: 'https://developer.android.com/tools/releases/platform-tools' },
    ],
    sections: [
      {
        id: 'intro',
        heading: 'O que é e o que esperar',
        blocks: [
          p('O **CleanYourTV** é um projeto gratuito e aberto (licença MIT, segundo o guia) em que você cola um prompt no Claude Code e ele entra na sua **TV Android ou Google TV** pelo Wi-Fi, faz backup, **desliga** (não desinstala) apps de anúncio e rastreio e instala uma tela inicial limpa. O Claude Code usa os scripts do próprio repositório, e é neles que moram o backup, a trava que nunca deixa a TV sem tela inicial e o registro para desfazer.'),
          p('O código é grátis; o que custa é o assistente. O Claude Code exige plano pago do Claude (o guia cita o Pro, US$ 20 por mês, e diz que o README também aceita Codex, Gemini CLI e Antigravity CLI). Segundo o guia, o repositório foi conferido pelo autor em 7/11/2026; antes de seguir, confira o README atual. Crédito: o texto é uma reescrita condensada de um guia assinado por Fabiano (fabiano.app); o projeto e o prompt original são de Gathin (Gathin23).'),
          warn('Isto muda o software de uma TV sua, por sua conta. O projeto não faz root nem troca firmware, mas o próprio README avisa que mexer no software da TV pode afetar garantia ou suporte. Se a TV está na garantia com defeito para reclamar, restaure o padrão antes de levar à assistência.', 'Leia antes'),
          note('Só funciona em **Android TV e Google TV**. Samsung (Tizen), LG (webOS), Roku, Vizio e Hisense com VIDAA não têm essa ponte (ADB): para elas, o projeto indica a página cleanyour.tv/not-android, com o caminho de cada menu para desligar o rastreio pelo controle. A Fire TV só entra na metade da limpeza, porque o Fire OS não entrega a tela inicial para outro launcher.', 'Compatibilidade'),
        ],
      },
      {
        id: 'preparar',
        kicker: '01–03',
        heading: 'Preparar a TV',
        blocks: [
          h3('1. Confirme que é Android TV ou Google TV'),
          list(
            'Na TV: Configurações → Sobre. Se aparecer a versão do Android TV OS ou o logo do Google TV, ela serve.',
            'Procure o modelo em cleanyour.tv/tvs. Com lista pronta, o Claude Code pula a fase de descobrir o que desligar; sem lista, o prompt manda descobrir os apps e perguntar antes de mexer.',
            'No Brasil, segundo o guia, TVs Roku (Semp TCL, Philco, AOC) ficam de fora e a maioria das Hisense vendidas aqui usa VIDAA: confira antes.',
          ),
          h3('2. Opções do desenvolvedor e depuração USB'),
          list(
            'Android TV: Configurações → Preferências do dispositivo → Sobre → aperte OK 7 vezes em **Build**.',
            'Google TV (inclui Chromecast e Google TV Streamer): Configurações → Sistema → Sobre → OK 7 vezes em **Build do SO do Android TV**.',
            'Volte uma tela, abra **Opções do desenvolvedor** e ligue a **Depuração USB** (e Depuração de rede/ADB, se existir). Não precisa de cabo: em muitas TVs a depuração USB já abre o ADB pelo Wi-Fi, na porta 5555.',
            'Deixe a TV ligada a sessão inteira: alguns aparelhos cortam a energia da USB com a depuração ligada (na Mi Box S, caixa de som, pendrive e adaptador Ethernet USB param até você desligar a depuração).',
          ),
          note('Em TV de operadora, as Opções do desenvolvedor podem vir travadas por senha. O docs/TROUBLESHOOTING.md do projeto mostra o que dá para contornar; quando o menu some de vez, não há jeito.', 'Pode travar'),
          h3('3. IP da TV, fixo no roteador'),
          list(
            'Em geral: Configurações → Rede e Internet → toque no nome do Wi-Fi. Na Fire TV: Configurações → Minha Fire TV → Sobre → Rede.',
            'Se não achar, escreva NÃO SEI no prompt: o Claude Code procura a TV pela tabela ARP ou pelo nome.',
            '**Fixe o IP com uma reserva de DHCP no roteador.** O registro que desfaz a limpeza é salvo com o endereço da TV no nome do arquivo; se o IP mudar, o restore pode não achar o registro.',
            'Computador e TV precisam estar na mesma rede (rede de visitantes bloqueia a conexão).',
          ),
        ],
      },
      {
        id: 'computador',
        kicker: '04–06',
        heading: 'Preparar o computador e testar a conexão',
        blocks: [
          p('O Claude Code pede plano pago do Claude. Para montar a tela inicial nova, o guia lista: Python 3, Git, **JDK de 17 a 22** (o JDK 23 em diante para o Gradle 8.9) e Android SDK platform 34 com build-tools 34. Alternativa: o `tools/docker-build.sh` (ou `.ps1` no Windows) monta tudo dentro do Docker; o primeiro build leva alguns minutos e cria uma imagem de cerca de 1,5 GB.'),
          code('terminal', `# Mac (Homebrew)
brew install python git openjdk@17 android-commandlinetools
sdkmanager "platforms;android-34" "build-tools;34.0.0"
curl -fsSL https://claude.ai/install.sh | bash
claude --version   # tem que mostrar um número de versão`, 'Mac'),
          code('terminal', `# Windows (PowerShell), um por linha
winget install Python.Python.3.12
winget install Git.Git
winget install EclipseAdoptium.Temurin.17.JDK
winget install Google.AndroidStudio
winget install Anthropic.ClaudeCode`, 'Windows'),
          p('O projeto traz um cliente de ADB próprio em Python (`tools/tv.py`). O **ADB oficial do Google** só faz falta para parear a depuração sem fio (Chromecast com Google TV, Google TV Streamer e algumas Google TV que não abrem a porta 5555).'),
          code('terminal', `# Mac
brew install --cask android-platform-tools
# Windows (PowerShell)
winget install Google.PlatformTools
# nos dois, num terminal novo
adb version`, 'ADB do Google (só se precisar)'),
          p('Clone o repositório. Clonar importa: o Claude Code usa os scripts do projeto em vez de escrever os dele. O `--probe` é o primeiro teste: responde modelo, versão do Android e firmware, e é nessa hora que a TV pergunta se permite a depuração.'),
          code('terminal', `git clone https://github.com/Gathin23/cleanyourtv
cd cleanyourtv
python3 -m venv tools/venv
tools/venv/bin/pip install -r tools/requirements.txt
export TV_HOST=192.168.0.50   # troque pelo IP da sua TV
tools/venv/bin/python -I tools/tv.py --probe
claude https://github.com/Gathin23/cleanyourtv`, 'Mac e Linux'),
          list(
            'No Windows, o venv e o `--probe` usam `tools\\venv\\Scripts\\python.exe`; o IP vai em `$env:TV_HOST = "192.168.0.50"`.',
            '`could not reach`: confira IP e rede. `refused the connection`: a porta 5555 está fechada (veja o pareamento sem fio abaixo).',
            'Com VPN ligada no computador a rede de casa some: desligue a VPN na sessão ou ative a opção de permitir rede local.',
          ),
        ],
      },
      {
        id: 'sessao',
        kicker: '07–10',
        heading: 'A sessão: prompt, autorização e limpeza em lotes',
        blocks: [
          p('Com o Claude Code aberto **dentro da pasta cleanyourtv**, cole o prompt (veja a versão condensada no fim) com modelo e IP. Quando ele conectar, a TV mostra “Permitir depuração USB?” com a impressão digital da chave do computador: marque **Sempre permitir deste computador** e aperte OK. Só aceite a janela quando foi você que pediu a conexão naquele momento.'),
          list(
            'A janela volta toda hora? Cada tentativa não aceita põe mais uma janela na fila: feche todas com Voltar, apague `tools/adbkey` e aceite uma só.',
            '**Chromecast, Google TV Streamer e algumas Google TV/Philips**: a porta 5555 fica fechada até o pareamento sem fio (Android 13+ nas TVs): Opções do desenvolvedor → Depuração sem fio → Parear com código. As portas mostradas na tela mudam a cada vez.',
          ),
          code('terminal', `adb pair 192.168.0.50:37123      # IP e porta da tela de pareamento; depois o código
adb connect 192.168.0.50:41234   # IP e porta da tela principal da depuração sem fio
adb tcpip 5555
tools/venv/bin/python -I tools/tv.py --probe`, 'Pareamento sem fio (números são exemplo)'),
          h3('O checklist e os lotes'),
          list(
            'Antes de desligar qualquer coisa, o Claude Code salva a lista de pacotes, os já desativados, o `getprop` e as configurações; o `tools/disable.sh` grava em `~/.cleanyourtv` como a TV estava.',
            'Ele separa os apps em telemetria, anúncios e fileiras patrocinadas, serviços de fundo, pré-instalados e streaming, e pergunta o que você usa, quantos apps quer no dock (4 a 7) e se mantém assistente de voz, Chromecast e atualizações.',
            'Desliga com `pm disable-user --user 0`, um comando por vez, em lotes pequenos, com um print da TV entre os lotes. **Nada é desinstalado**: qualquer app volta por Configurações → Apps, mesmo sem computador.',
            'Depois do último lote espera cerca de 15 segundos antes de reiniciar (o Android grava o estado dos pacotes no disco uns 10 segundos depois) e compara o que ficou desligado: alguns firmwares religam pacotes a cada boot.',
            'Na dúvida sobre um app, deixe ligado: dá para desligar depois rodando a lista de novo.',
          ),
          warn('No Chromecast com Google TV, desligar o assistente de configuração do Google (`setupwraith`) quebra o espelhamento do celular e pode derrubar o Wi-Fi salvo na configuração inicial. Se você usa Chromecast pelo celular, escolha a lista `debloat-keep-cast.txt`. Desligue a tela de fábrica do Google TV só depois de a nova estar instalada e rodando.', 'Chromecast e Google TV'),
          h3('A tela inicial nova'),
          p('Segundo o guia, o launcher do projeto tem cerca de 572 KB, não tem permissão de internet nem serviço em segundo plano e pede Android 8.0 ou mais novo: fundo preto, dock dos seus apps embaixo, grade de apps, botão Entradas (HDMI, AV, TV ao vivo) e protetor de tela com relógio. Para reorganizar, segure OK em Configurações ou num app. O repositório traz temas (28, segundo o guia) pelo `tools/theme.sh`.'),
        ],
      },
      {
        id: 'fechar',
        kicker: '11',
        heading: 'Feche a porta do ADB e guarde o kit para desfazer',
        blocks: [
          warn('O ADB pela rede na porta 5555 **não tem criptografia**, e em alguns firmwares qualquer aparelho da casa ganha acesso a ele. Este é o último passo e não é opcional. Nunca abra a porta da TV no roteador.', 'Segurança'),
          list(
            'Na TV: desligue Depuração USB, Depuração de rede e Depuração sem fio (a que existir), revogue as autorizações de depuração USB e reinicie.',
            'Do computador, confirme que a porta recusa a conexão. O botão desligado no menu da TV não prova nada.',
            'Guarde a lista aplicada e a pasta `~/.cleanyourtv`, o registro de como a TV estava. A tela inicial nova continua funcionando com a depuração desligada.',
          ),
          code('terminal', `python3 tools/adb-closed.py 192.168.0.50
# saída 0 = porta fechada, 1 = aberta, 2 = não deu para conferir
python3 tools/adb-closed.py 192.168.0.50 41234   # porta da depuração sem fio, antes de reiniciar`, 'Conferir que fechou'),
          code('terminal', `# desfazer tudo (Google TV: com a tela de fábrica no fim)
TV_HOST=192.168.0.50 tools/restore.sh examples/PASTA_DA_SUA_TV/debloat.txt com.google.android.apps.tv.launcherx`, 'Desfazer com um comando'),
        ],
      },
      {
        id: 'marcas',
        heading: 'Notas por marca (segundo o guia, conferidas em 7/11/2026)',
        blocks: [
          p('Os cabeçalhos das listas na pasta `examples` do repositório dizem em que firmware cada uma foi testada e o que o dono manteve ligado de propósito. Trate a lista como ponto de partida e comente a linha do app que você usa. Segundo o guia, há listas testadas em TVs vendidas no Brasil, como TCL 65C7K, C635 e Semp TCL 50P8M, Philips TA7, Sony XBR-55X805G e KD-43X80K (América Latina), Philco, AIWA AI PONT, JVC LT55MB508 e Fire TV Stick 4K.'),
          list(
            '**TCL / Semp TCL**: o `com.tcl.ttvs` faz o rastreio via Samba TV e, em vários modelos, também é o atualizador de firmware (o cabeçalho da lista diz se sai ou fica). Mantenha o `tv.mopa.ginga` (Ginga, TV aberta) e o `com.tcl.suspension` (botão Entradas). Na 65C7K a depuração sem fio só liga pelo Wi-Fi.',
            '**Sony BRAVIA**: nunca desligue `com.sony.dtv.tvx` nem `com.sony.dtv.tvinput` (tocam HDMI e TV aberta). A lista da KD-43X80K mantém o sintonizador ISDB-T pelo serviço brasileiro da Sony.',
            '**Xiaomi / Mi Box**: a limpeza tira a fileira de anúncios (PatchWall) e o analytics da Mi. Na Mi Box S a USB fica sem energia com a depuração ligada: faça tudo numa sessão só e religue o adaptador no fim.',
            '**Philips (Google TV, TA7)**: o botão de engrenagem do controle só volta com o `HomeKeyService` ligado; o TalkBack religou a cada boot numa unidade brasileira. Algumas (feitas pela Skyworth) pedem o pareamento sem fio.',
            '**Hisense**: só as com Android TV/Google TV. As com VIDAA (maioria no Brasil, segundo o guia) ficam só com os ajustes de privacidade do controle.',
            '**Google TV Streamer e Chromecast com Google TV**: porta 5555 fechada até o pareamento sem fio. Com o `setupwraith` desligado, o Chromecast embutido perde credenciais a cada reinício; a lista `debloat-keep-cast.txt` desliga poucos pacotes e mantém o Cast.',
            '**Fire TV**: Configurações → Minha Fire TV → Sobre, 7 toques no nome do aparelho, depois Depuração ADB. A tela inicial da Amazon é protegida e nenhum launcher assume a Home; os ajustes de privacidade mudam pelo menu, porque sincronizam com a conta da Amazon.',
          ),
        ],
      },
      {
        id: 'nunca',
        heading: 'O que a limpeza desliga, o que depende de você e o que nunca toca',
        blocks: [
          list(
            '**Desliga**: telemetria e reconhecimento do que você assiste (ACR, como Samba TV), anúncios e fileiras patrocinadas, pré-instalados que você não abre e serviços de fundo.',
            '**Só se você marcar no checklist**: streaming, assistente de voz, Chromecast/Miracast e serviço de atualização.',
            '**Nunca toca**: app de TV e entradas HDMI, sintonizador e middleware da TV aberta, menu de Entradas, controle remoto e Bluetooth, Play Store e Play Services, núcleo do Android e middleware da placa. Segundo o guia, um Mi TV Stick original nunca mais ligou depois de uma lista que tirou seis desses, e o `tools/disable.sh` hoje recusa qualquer lista que tente.',
            'Anúncio **dentro de apps** (como o YouTube) não sai com a limpeza: vem do mesmo servidor do vídeo.',
          ),
        ],
      },
      {
        id: 'riscos',
        heading: 'Riscos e como sair deles',
        blocks: [
          list(
            '**Atualização de firmware traz os apps de volta**: os pacotes da lista voltam e podem surgir pré-instalados novos. Reabra a depuração e rode `tools/check.py` (sai com 0 se bate, 1 se algo voltou, 2 se não conseguiu conferir); `--fix` põe a lista de volta.',
            '**A TV não liga direito depois de um lote**: nada foi apagado, então Configurações → Apps religa o pacote. Se nem chega a esse menu, a restauração de fábrica pelo menu de recuperação costuma ser a volta, e apaga seus apps e contas. Por isso os lotes são pequenos.',
            '**Google TV com tela preta**: religue a tela de fábrica com `tools/venv/bin/python -I tools/tv.py \'pm enable --user 0 com.google.android.apps.tv.launcherx\'`.',
            '**Mac, “No route to host” com a TV ligada**: é a privacidade de Rede Local do macOS barrando o app do terminal (libere em Ajustes do Sistema → Privacidade e Segurança → Rede Local).',
            '**Outro cliente de ADB segurando a TV** (servidor do `adb`, integração ADB do Home Assistant): rode `adb kill-server` e desligue a integração durante a sessão.',
            '**Windows com processador ARM**: o `pip` pode falhar na biblioteca `cryptography`; crie o venv com o Python x64 do python.org.',
            '**TV recusa qualquer APK** (`INSTALL_FAILED_VERIFICATION_FAILURE` ou `INSTALL_FAILED_OLDER_SDK`): faça só a limpeza e fique com a tela de fábrica; o cabeçalho da lista do seu modelo diz se é o caso.',
          ),
          note('Para a lista completa de tropeços e saídas, veja o docs/TROUBLESHOOTING.md do repositório.', 'Mais detalhes'),
        ],
      },
      {
        id: 'prompt',
        heading: 'Prompt condensado para colar no Claude Code',
        blocks: [
          p('Versão resumida, em português, das regras do guia (que por sua vez se baseia no PROMPT.md oficial, em inglês, também colável). O prompt oficial é mais completo e traz as armadilhas por marca: se possível, use-o.'),
          code('prompt', `Quero limpar a minha TV e trocar a tela inicial por uma tela limpa.
Modelo da TV: [MODELO EXATO, COMO APARECE EM CONFIGURAÇÕES → SOBRE]
Sistema: [ANDROID TV OU GOOGLE TV]   IP na minha rede: [IP OU NÃO SEI]
Meu computador: [MAC OU WINDOWS]

Trabalhe passo a passo, confira cada mudança com um print da própria TV
e me pergunte antes de qualquer decisão que dependa do meu uso. Fale em português.

Base:
1. Use o repositório oficial https://github.com/Gathin23/cleanyourtv (clone se
   a pasta atual não tiver tools, launcher e examples).
2. Leia PROMPT.md, AGENTS.md e docs/TROUBLESHOOTING.md antes de começar.
3. Use os scripts do repositório (tools/tv.py, disable.sh, restore.sh,
   check.py), não escreva os seus.
4. Procure em examples a pasta do meu modelo e me mostre o cabeçalho da lista
   antes de usar.

Conexão: ache a TV pelo IP, pela tabela ARP ou pelo nome e rode tv.py --probe.
Me avise ANTES de a TV mostrar "Permitir depuração USB". Se for Samsung, LG,
Roku ou VIDAA, pare e me mande para cleanyour.tv/not-android.

Backup: antes de qualquer mudança, salve a lista de pacotes, os já desativados,
o getprop e as configurações. Pergunte o que está ligado na USB da TV.

Limpeza: mostre a tabela (telemetria, anúncios, serviços de fundo, pré-instalados,
streaming) antes de desligar. Use pm disable-user --user 0, em lotes pequenos,
com print entre os lotes. Nunca desinstale pacote de sistema e nunca desligue
HDMI, TV aberta, controle remoto, Play Store/Services ou o núcleo do Android.
Pergunte por checklist antes de mexer em streaming, voz, Chromecast e atualização.

No fim: espere ~15 s, reinicie uma vez, compare o que ficou desligado e me
lembre de fechar a porta do ADB com tools/adb-closed.py.`, 'Prompt condensado'),
          note('Sete conferências antes do primeiro comando, segundo o guia: clonou de github.com/Gathin23/cleanyourtv (não baixou app/APK de site com nome parecido); a TV é Android TV/Google TV; IP fixo no roteador; leu o cabeçalho da lista do seu modelo; escolheu a lista que mantém o Cast se espelha do celular; reservou uma sessão só com a TV ligada e nada importante na USB; e vai fechar a porta no fim.', 'Checklist'),
          warn('O README do projeto avisa que outros domínios com o nome (como cleanyourtv.com e clean-your-tv.net) não são do projeto, e que ele não publica app em loja nenhuma. Os domínios oficiais são o GitHub e cleanyour.tv. Os apps “da comunidade” listados no site oficial não são do projeto nem endossados por ele.', 'Só pelo link oficial'),
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'novas-regras-contexto-claude-code',
    title: 'As novas regras de contexto no Claude Code',
    shortTitle: 'Regras de contexto (Claude 5)',
    subtitle: 'Seis mudanças que a Anthropic fez no prompt do Claude Code e como enxugar o seu CLAUDE.md.',
    description:
      'O que a Anthropic publicou em 24/07/2026 sobre cortar mais de 80% do prompt de sistema do Claude Code e como aplicar as seis mudanças ao seu CLAUDE.md, skills e pedidos, com prompt de faxina e /doctor prompt-audit.',
    kicker: 'Contexto',
    tags: ['CLAUDE.md', 'Contexto', 'Skills', 'Claude 5'],
    readingTime: '8 min',
    updatedAt: '2026-11-15',
    resources: [],
    sources: [
      { label: 'The new rules of context engineering for Claude 5 generation models (Anthropic, 24/07/2026)', href: 'https://claude.com/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models' },
      { label: 'Changelog do Claude Code', href: 'https://code.claude.com/docs/en/changelog' },
    ],
    sections: [
      {
        id: 'intro',
        heading: 'O que a Anthropic disse',
        blocks: [
          p('Em **24 de julho de 2026**, Thariq Shihipar publicou no blog da Anthropic que a empresa removeu **mais de 80% do prompt de sistema do Claude Code** para modelos como o Claude Opus 5 e o Claude Fable 5, **sem perda mensurável** nas avaliações de programação (confirmado na página oficial do post). O texto lista práticas antigas que viraram “mitos”, no formato “antes → agora”.'),
          p('O prompt de sistema é o texto que o Claude Code lê antes de todo pedido seu. A lição vale para o que você escreve: o CLAUDE.md, as skills e as regras que você repete.'),
          note('O resumo oficial dos seis pares é: regras → julgamento; exemplos → desenhar interfaces; tudo de cara → divulgação progressiva; repetir → descrições simples; memória em CLAUDE.md → memória automática; especificações simples → referências ricas. A aplicação prática abaixo é a interpretação do guia de origem, com o nosso texto; leia o post original para o contexto completo.', 'Fonte e interpretação'),
        ],
      },
      {
        id: 'seis',
        heading: 'As 6 mudanças e o que fazer com cada uma',
        blocks: [
          h3('1. Dar regras → deixar usar o bom senso'),
          p('Regra fixa erra justamente no caso que foge dela. Troque “NUNCA faça X” por um princípio com o porquê. Em vez de “NUNCA use emoji”: “o texto vai para clientes de banco, então tom sóbrio”. O guia cita o exemplo de comentários no código: o prompt antigo mandava não comentar; o novo manda escrever código parecido com o do entorno.'),
          h3('2. Dar exemplos → ferramentas bem desenhadas'),
          p('Exemplo prende o Claude naquele caminho. Em vez de colar cinco exemplos de post, diga do que o post precisa (tamanho, público, formato) e deixe o Claude montar.'),
          h3('3. Tudo de cara → contexto aos poucos'),
          p('O CLAUDE.md não precisa ter tudo. Instrução longa que vale só para uma tarefa (publicar, revisar) vira uma **skill** ou arquivo separado, citado no CLAUDE.md numa linha.'),
          h3('4. Repetir → descrições simples'),
          p('Se a mesma regra aparece no CLAUDE.md, numa skill e no seu pedido, deixe num lugar só. Regra repetida ou que briga com outra faz o Claude gastar tempo decidindo qual vale.'),
          h3('5. Memória no CLAUDE.md → memória automática'),
          p('Segundo o guia, o Claude guarda sozinho o que importa sobre o trabalho e sobre você (preferências, correções, decisões do projeto) e não anota o que dá para descobrir olhando os arquivos. Use `/memory` para ver, ligar ou desligar.'),
          h3('6. Texto simples → referências ricas'),
          p('Mostre em vez de descrever: uma página HTML pronta, uma bateria de testes ou o código de outro projeto. Para citar um arquivo no pedido, digite `@` e o nome: “faz a página nova igual a @modelo.html”.'),
        ],
      },
      {
        id: 'faxina',
        heading: 'Faxina do CLAUDE.md',
        blocks: [
          warn('Salve uma cópia do CLAUDE.md antes. Use a versão curta por alguns dias; se o Claude errar algo, volte com aquela regra, de preferência explicando o porquê.', 'Antes de mexer'),
          code('prompt', `Lê o meu CLAUDE.md (e os CLAUDE.md das outras pastas, se tiver) e me
ajuda a enxugar, seguindo as regras novas da Anthropic pros modelos Claude 5:
1. Corta o que você descobriria sozinho olhando os arquivos: estrutura de
   pastas, o que cada arquivo faz, coisas óbvias.
2. Troca regra rígida ("NUNCA", "SEMPRE") por princípio com o porquê,
   quando der.
3. Junta as regras repetidas e me mostra as que brigam entre si, pra eu
   escolher qual fica.
4. Instrução longa que só vale pra uma tarefa vira uma skill separada,
   citada no CLAUDE.md numa linha.
5. No CLAUDE.md fica só: pra que serve a pasta e as pegadinhas do projeto.
Antes de mudar qualquer arquivo, me mostra o antes e o depois e espera eu aprovar.`, 'Prompt de faxina (Claude Code, dentro da pasta do projeto)'),
          code('projeto', `# [Nome do projeto]
[Uma frase: o que tem nesta pasta e pra que serve.]

## Pegadinhas
- [Algo que o Claude erraria sem saber. Ex.: os preços ficam só na planilha precos.xlsx.]
- [Outra. Ex.: os arquivos da pasta antigos/ não valem mais.]

## Quando precisar
- Pra publicar, siga a skill publicar.
- Pra revisar, siga a skill revisar.`, 'Modelo de CLAUDE.md curto'),
        ],
      },
      {
        id: 'doctor',
        heading: 'Auditoria: /doctor prompt-audit',
        blocks: [
          p('Segundo o guia, o comando `/doctor prompt-audit` faz o Claude conferir CLAUDE.md, skills e outras configurações em busca de instrução escrita para modelo antigo, arquivos ou comandos que não existem mais e regras que brigam entre si. Ele entrega um relatório, e nada muda até você pedir. O guia indica Claude Code **2.1.283 ou mais novo**; se o comando não aparecer, rode `claude update`.'),
          code('claude-code', '/doctor prompt-audit'),
          note('Não conseguimos reconferir a versão exata no changelog oficial durante esta atualização; trate “2.1.283” como informação do guia e confirme em `claude --version` e no changelog.', 'Não verificado'),
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'claude-codex-plugin-us-40',
    title: 'Claude + Codex por US$ 40 por mês',
    shortTitle: 'Claude + Codex',
    subtitle: 'O plugin oficial da OpenAI que coloca o Codex dentro do Claude Code para revisar e executar tarefas.',
    description:
      'Como instalar o plugin openai/codex-plugin-cc no Claude Code, ligar a conta do ChatGPT, usar /codex:review, /codex:adversarial-review e /codex:rescue e dividir o trabalho entre os dois sem estourar limites.',
    kicker: 'Plugins',
    tags: ['Claude Code', 'Codex', 'Plugin', 'Revisão de código'],
    readingTime: '7 min',
    updatedAt: '2026-11-15',
    resources: ['codex-plugin-cc'],
    sources: [
      { label: 'codex-plugin-cc (OpenAI, GitHub)', href: 'https://github.com/openai/codex-plugin-cc' },
      { label: 'Instalar o Claude Code', href: 'https://code.claude.com/docs/en/setup' },
      { label: 'Planos do Claude', href: 'https://claude.com/pricing' },
    ],
    sections: [
      {
        id: 'ideia',
        heading: 'A ideia',
        blocks: [
          p('Antes de subir para um plano caro do Claude, o guia propõe somar duas assinaturas básicas e usar as duas juntas. O Codex é a IA de programação do ChatGPT; a OpenAI publica o plugin **codex-plugin-cc**, que o coloca dentro do Claude Code. O Claude planeja; o Codex revisa ou executa tarefas. **Cada um gasta o limite do próprio plano.**'),
          p('Requisitos (conferidos no README em 15/11/2026): Claude Code, uma conta do ChatGPT e **Node.js 18.18 ou mais novo**. Segundo o guia, Claude Pro e ChatGPT Plus custam US$ 20 por mês cada; no cartão brasileiro entram IOF e impostos, e os dois planos têm limite de uso por janela de horas e por semana. Confira os preços nas páginas oficiais antes de assinar.'),
        ],
      },
      {
        id: 'instalar',
        heading: 'Instalar e ligar a conta',
        blocks: [
          p('Dentro do Claude Code, um comando de cada vez (confirmados no README):'),
          code('claude-code', `/plugin marketplace add openai/codex-plugin-cc
/plugin install codex@openai-codex
/reload-plugins`, 'Instalar o plugin'),
          code('claude-code', `/codex:setup
!codex login`, 'Conferir e entrar na conta do ChatGPT'),
          p('O `/codex:setup` diz se o Codex está pronto e, se faltar, oferece instalar. Se avisar que você não entrou, rode `!codex login` (com a exclamação) e depois o `/codex:setup` de novo. Segundo o guia, o README diz que até a conta grátis do ChatGPT funciona, com acesso bem limitado, o que permite testar antes de assinar.'),
        ],
      },
      {
        id: 'comandos',
        heading: 'Comandos do dia a dia',
        blocks: [
          list(
            '`/codex:review`: revisão normal e **somente leitura** do que mudou no projeto.',
            '`/codex:adversarial-review`: revisão “do contra”, que questiona as escolhas; aceita um foco (“vê se dá para perder dado aqui”). Também só lê.',
            '`/codex:rescue`: passa uma tarefa para o Codex (investigar um erro, tentar uma correção). Você também pode pedir ao Claude “passa isso pro Codex”.',
            '`/codex:status`, `/codex:result` e `/codex:cancel`: acompanham, mostram o resultado e cancelam tarefas. O README também lista `/codex:transfer`, para passar sessões.',
          ),
          code('claude-code', `/codex:review --background
/codex:status
/codex:result`, 'Primeiro teste: revisão em segundo plano'),
          p('Revisão de muitos arquivos demora: use `--background` e confira com `/codex:status`.'),
        ],
      },
      {
        id: 'dividir',
        heading: 'O Claude pensa, o Codex executa',
        blocks: [
          p('A ordem sugerida: o Claude faz o plano; as partes braçais vão para o Codex; no fim, uma revisão do Codex antes de dar por pronto. Troque o que está entre colchetes.'),
          code('prompt', `1) Quero [O QUE VOCÊ QUER FAZER]. Antes de mexer em qualquer coisa, me mostra
um plano em passos curtos e me diz quais passos são trabalho braçal que dá
pra passar pro Codex.

2) Passa pro Codex os passos [NÚMEROS] do plano, um de cada vez, em segundo
plano. Enquanto isso, você cuida dos outros. Quando ele terminar, confere o
que ele fez e me resume.

3) /codex:adversarial-review --background vê se o que foi feito pode quebrar
alguma coisa ou perder dado, e questiona se tinha um jeito mais simples`, 'Três pedidos em sequência'),
          warn('O `/codex:setup --enable-review-gate` faz o Codex revisar toda resposta do Claude. O próprio README avisa que isso pode virar um vai e volta longo e **gastar o limite rápido**. Só ligue se for acompanhar a sessão. Desligue com `--disable-review-gate`.', 'Revisão automática'),
          note('O que o Codex faz sai do limite do ChatGPT, não do Claude. Se mesmo assim você bater no limite toda semana, aí vale olhar um plano maior. Comece pelos dois básicos e veja como fica.', 'Limites'),
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'sete-assinaturas-alternativas-abertas',
    title: '7 assinaturas com alternativa aberta no GitHub',
    shortTitle: '7 alternativas abertas',
    subtitle: 'Notion, Calendly, Wispr Flow, Loom, ElevenLabs, Intercom e Semrush: o que muda ao trocar, com prompts para o Claude Code instalar.',
    description:
      'Sete apps pagos e seus equivalentes de código aberto (AppFlowy, Cal.diy, OpenWhispr, Cap, VoiceStudio, Chatwoot, OpenSEO): o que cada um faz, custo real, o que você perde e um prompt para o Claude Code guiar a instalação.',
    kicker: 'Produtividade',
    tags: ['Código aberto', 'Claude Code', 'Economia', 'Autohospedagem'],
    readingTime: '9 min',
    updatedAt: '2026-11-15',
    resources: [],
    sources: [
      { label: 'AppFlowy', href: 'https://github.com/AppFlowy-IO/AppFlowy' },
      { label: 'Cal.diy', href: 'https://github.com/calcom/cal.diy' },
      { label: 'OpenWhispr', href: 'https://github.com/OpenWhispr/openwhispr' },
      { label: 'Cap', href: 'https://github.com/CapSoftware/Cap' },
      { label: 'VoiceStudio', href: 'https://github.com/debpalash/VoiceStudio' },
      { label: 'Chatwoot', href: 'https://github.com/chatwoot/chatwoot' },
      { label: 'OpenSEO', href: 'https://github.com/every-app/open-seo' },
    ],
    sections: [
      {
        id: 'intro',
        heading: 'Antes de cancelar qualquer coisa',
        blocks: [
          p('O guia soma o plano pago mais simples de sete apps populares entre criadores e times pequenos (US$ 245 por mês, segundo o guia, com preços do site de cada app em 15/11/2026 e em dólar) e mostra a versão aberta de cada um. **Aberto não quer dizer igual.** Três são só baixar e abrir (AppFlowy, OpenWhispr, Cap); o VoiceStudio também, mas pede computador mais forte; Cal.diy, Chatwoot e OpenSEO rodam em servidor seu, e aí entram custo e manutenção.'),
          p('Todos os repositórios foram verificados como existentes em 15/11/2026; preços, licenças e limites são os do guia e mudam, então confirme na página oficial. Para instalar, abra o Claude Code numa pasta vazia, cole o prompt do item e deixe-o ler as instruções do projeto, conferir o computador e pedir confirmação a cada comando.'),
          warn('Use a versão aberta junto com a paga por alguns dias. **Exporte seus dados antes de cancelar** (páginas, gravações, contatos): alguns serviços apagam os arquivos depois. Comece pelos que são só baixar (Cap, OpenWhispr, AppFlowy) e deixe os de servidor para depois.', 'Cuidados'),
        ],
      },
      {
        id: 'trocas',
        heading: 'As 7 trocas',
        blocks: [
          h3('1. Notion → AppFlowy (AGPL-3.0)'),
          p('Notas, documentos, wikis e quadros, com IA, em app para Mac, Windows e Linux. Exporte o espaço do Notion (.zip) e importe pelo guia oficial “Import From Notion”. **O que muda:** o próprio time do AppFlowy diz que ainda não supera o Notion em recursos e design; teste com parte das páginas.'),
          code('prompt', 'Quero trocar o Notion pelo AppFlowy (https://github.com/AppFlowy-IO/AppFlowy). Confira qual é o meu sistema, me diga qual arquivo baixar na página de lançamentos do projeto e me guie na instalação. Depois leia o guia https://docs.appflowy.io/docs/guides/import-from-notion e me explique, passo a passo e em linguagem simples, como exportar o meu espaço do Notion e importar no AppFlowy.'),
          h3('2. Calendly → Cal.diy (MIT) + o seu servidor'),
          p('Versão comunitária do Cal.com: página de agendamento ligada à sua agenda. **O que muda:** não existe versão hospedada; o projeto avisa que é para uso pessoal e que instalar pede conhecimento de servidor e segurança; recursos de equipe e fluxos automáticos ficaram de fora; ligar ao Google Agenda exige credencial no Google Cloud.'),
          code('prompt', 'Leia o README de https://github.com/calcom/cal.diy e me ajude a rodar o Cal.diy no meu computador pelo Docker, só pra testar. Confira antes se eu tenho o Docker instalado e me diga o que falta. Depois suba o Cal.diy, me passe o endereço pra abrir no navegador e me explique, em linguagem simples, como ligar o Google Agenda e o que eu precisaria pra deixar ele no ar num servidor.'),
          h3('3. Wispr Flow → OpenWhispr (MIT)'),
          p('Ditado em qualquer app: atalho, fala, texto no cursor. Com modelos locais (Whisper ou NVIDIA Parakeet) funciona sem internet e o áudio não sai da máquina. **O que muda:** computador mais novo transcreve mais rápido; modelos na nuvem exigem a sua chave.'),
          code('prompt', 'Quero trocar o Wispr Flow pelo OpenWhispr (https://github.com/OpenWhispr/openwhispr). Confira o meu sistema e o meu computador, me diga qual instalador baixar e me guie na instalação. Depois me ajude a escolher um modelo de voz local que funcione bem em português no meu computador e a configurar o atalho de ditado.'),
          h3('4. Loom → Cap (maior parte AGPL-3.0)'),
          p('Grava tela e câmera, edita e gera link para compartilhar; app para Mac, Windows e Linux. A troca mais rápida da lista. **O que muda:** o Cap também tem planos pagos na nuvem para recursos de equipe; para gravar e mandar o link, o app basta.'),
          code('prompt', 'Quero trocar o Loom pelo Cap (https://github.com/CapSoftware/Cap). Leia o README, confira o meu sistema e me diga qual versão baixar em https://cap.so/download. Depois me explique, em linguagem simples, como gravar a tela com a câmera, cortar o começo e o fim e gerar o link pra compartilhar.'),
          h3('5. ElevenLabs → VoiceStudio (AGPL-3.0)'),
          p('Clona e cria vozes, dubla vídeos, transcreve e narra audiolivros localmente, sem crédito por caractere (o guia fala em 646 idiomas). **O que muda:** voz local pede computador mais forte. **Só clone a voz de alguém com autorização por escrito.**'),
          code('prompt', 'Quero trocar o ElevenLabs pelo VoiceStudio (https://github.com/debpalash/VoiceStudio). Leia o README, confira se o meu computador aguenta rodar os modelos de voz e me diga qual arquivo baixar. Depois me guie na instalação e me explique como clonar a minha própria voz a partir de um áudio meu e gerar uma narração em português.'),
          h3('6. Intercom → Chatwoot + o seu servidor'),
          p('Caixa única para chat do site, e-mail, WhatsApp, Instagram, Facebook, Telegram e outros, com respostas prontas e equipe junta. **O que muda:** a versão aberta roda no seu servidor (o README tem instalação em um clique no Heroku e DigitalOcean); você paga só o servidor, sem licença por pessoa. Ligar WhatsApp e Instagram exige configurar contas da Meta. Existe versão hospedada paga.'),
          code('prompt', 'Leia o README de https://github.com/chatwoot/chatwoot e a documentação de instalação. Me explique, em linguagem simples, as opções pra eu ter o Chatwoot no ar (Docker no meu servidor, Heroku ou DigitalOcean), quanto custa o servidor em cada uma e qual é a mais fácil pra quem não é programador. Depois me guie na opção que eu escolher e me ajude a ligar o chat do meu site.'),
          h3('7. Semrush → OpenSEO (MIT)'),
          p('Pesquisa de palavras-chave, posição no Google, concorrentes, backlinks e auditoria. **O que muda:** o programa é grátis, mas os dados vêm da DataForSEO, que cobra por consulta (sem mensalidade). Roda em Docker ou numa conta grátis da Cloudflare; tem servidor MCP, então o Claude Code consulta seus dados de SEO na conversa.'),
          code('prompt', 'Leia o README de https://github.com/every-app/open-seo e me ajude a rodar o OpenSEO no meu computador pelo Docker. Me explique como criar a chave da DataForSEO e quanto custa uma pesquisa de palavras-chave. Quando ele estiver no ar, siga a documentação https://openseo.so/docs/mcp pra ligar o OpenSEO a você (Claude Code) e faça uma pesquisa de palavras-chave de teste pro meu site.'),
          note('Instalar software de um repositório exige confiança no dono do projeto. Confira o dono no GitHub (os links estão em “Fontes”), leia o que o app pede de permissão e nunca cole chaves de API em arquivos do projeto.', 'Segurança'),
        ],
      },
    ],
  },
];
