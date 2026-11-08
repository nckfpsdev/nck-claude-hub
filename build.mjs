// Gera o site estático em dist/. Uso: node build.mjs
import { mkdir, writeFile, cp, rm, readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, CATEGORIES } from './src/data/site.mjs';
import { RESOURCES } from './src/data/resources.mjs';
import { GUIDES } from './src/data/guides.mjs';
import { UPDATES } from './src/data/updates.mjs';
import {
  esc, ICON, blocks, layout, libraryBlock, sectionHead, catLabel, fmtDate, statBlock, normalize, codeBlock,
} from './src/render.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, 'dist');

/* ---------- validação editorial ---------- */
function validate() {
  const errors = [];
  const slugs = new Set();
  for (const r of RESOURCES) {
    if (slugs.has(r.slug)) errors.push(`slug duplicado: ${r.slug}`);
    slugs.add(r.slug);
    if (!CATEGORIES.some((c) => c.id === r.category)) errors.push(`${r.slug}: categoria inválida ${r.category}`);
    if (!r.repositoryUrl && !r.documentationUrl) errors.push(`${r.slug}: sem link de fonte`);
  }
  for (const g of GUIDES) for (const id of g.resources) if (!slugs.has(id)) errors.push(`guia ${g.slug}: recurso ${id} inexistente`);
  const all = JSON.stringify({ RESOURCES, GUIDES, UPDATES });
  if (/gutin|gut1n/i.test(all)) errors.push('Nome do autor original encontrado no conteúdo');
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exit(1);
  }
}

const updates = [...UPDATES].sort((a, b) => b.date.localeCompare(a.date));
const featuredResources = RESOURCES.filter((r) => r.featured);
const resBySlug = Object.fromEntries(RESOURCES.map((r) => [r.slug, r]));

/* ---------- peças reutilizadas ---------- */
function resourceLinks(r, { compact = false } = {}) {
  const ext = [];
  if (r.repositoryUrl) ext.push(`<a class="lnk" href="${r.repositoryUrl}" target="_blank" rel="noopener noreferrer">Repositório${ICON.external}<span class="sr-only"> (abre em nova aba)</span></a>`);
  if (r.documentationUrl) ext.push(`<a class="lnk" href="${r.documentationUrl}" target="_blank" rel="noopener noreferrer">${compact ? 'Site' : 'Documentação'}${ICON.external}<span class="sr-only"> (abre em nova aba)</span></a>`);
  return ext.join('');
}

const firstCode = (r) => r.content.flatMap((s) => s.blocks).find((b) => b.type === 'code');

function featureCard(r, i, rel) {
  const sprite = { graphify: 'acao-trabalhando', 'obsidian-skills': 'acao-digitando', superpowers: 'acao-ideia', 'anthropic-skills': 'acao-comemorando', unslop: 'acao-pensando' }[r.slug];
  return `<article class="fcard reveal${i === 0 ? ' fcard--lead' : ''}" style="--d:${i}">
  <div class="fcard__top">
    <span class="kicker kicker--sm">${esc(catLabel(r.category))}</span>
    ${sprite ? `<img class="fcard__sprite px" src="${rel}avatar/${sprite}.png" alt="" width="${i === 0 ? 140 : 96}" height="${i === 0 ? 135 : 93}" loading="lazy" />` : ''}
  </div>
  <h3 class="fcard__title"><a href="${rel}recursos/${r.slug}.html" class="stretch">${esc(r.title)}</a></h3>
  <p class="fcard__desc">${esc(r.description)}</p>
  <p class="fcard__use"><span class="mono">Na prática</span>${esc(r.useCase)}</p>
  ${r.compatibility ? `<p class="fcard__compat mono">${r.compatibility.map(esc).join(' · ')}</p>` : ''}
  ${i < 2 && firstCode(r) ? `<div class="fcard__code">${codeBlock({ ...firstCode(r), title: 'Instalação rápida' })}</div>` : ''}
  <div class="fcard__foot">
    <span class="lnk lnk--int">Ver detalhes${ICON.arrow}</span>
    <span class="fcard__ext">${resourceLinks(r, { compact: true })}</span>
  </div>
</article>`;
}

function updatesList(items, rel, { limit } = {}) {
  const list = limit ? items.slice(0, limit) : items;
  if (!list.length)
    return `<div class="empty"><div><p class="empty__title">Nenhuma novidade verificada no momento.</p><p>Só publicamos atualizações com fonte oficial e data.</p></div></div>`;
  return `<ol class="timeline">${list
    .map(
      (u) => `<li class="tl reveal">
  <time class="tl__date mono" datetime="${u.date}">${fmtDate(u.date)}</time>
  <div class="tl__body">
    <p class="tl__cat">${esc(u.category)}</p>
    <h3 class="tl__title">${esc(u.title)}</h3>
    <p class="tl__sum">${esc(u.summary)}</p>
    <a class="lnk" href="${u.url}" target="_blank" rel="noopener noreferrer">Fonte oficial: ${esc(u.source)}${ICON.external}<span class="sr-only"> (abre em nova aba)</span></a>
  </div>
</li>`,
    )
    .join('')}</ol>`;
}

function guideCard(g, rel, i = 0) {
  return `<article class="gcard reveal" style="--d:${i}">
  <p class="kicker kicker--sm">${esc(g.kicker)}</p>
  <h3 class="gcard__title"><a class="stretch" href="${rel}guias/${g.slug}.html">${esc(g.title)}</a></h3>
  <p class="gcard__desc">${esc(g.description)}</p>
  <p class="gcard__meta mono">${esc(g.readingTime)} de leitura · atualizado em ${fmtDate(g.updatedAt)}</p>
  <span class="lnk lnk--int">Ler guia${ICON.arrow}</span>
</article>`;
}

const EXPRESSIONS = [
  ['neutro', 'Neutro'], ['feliz', 'Feliz'], ['rindo', 'Rindo'], ['confiante', 'Confiante'],
  ['pensando', 'Pensando'], ['surpreso', 'Surpreso'], ['oculos', 'De óculos escuros'], ['piscando', 'Piscando'],
];

function aboutBlock(rel, { full = false } = {}) {
  return `<div class="about reveal">
  <div class="about__avatar">
    <div class="about__frame"><img data-expr-target class="px" src="${rel}avatar/expr-neutro.png" alt="Avatar em pixel art do Nck: jovem de cabelo cacheado escuro, moletom preto e fone de ouvido branco" width="128" height="128" /></div>
    <div class="about__exprs" role="group" aria-label="Expressões do avatar">
      ${EXPRESSIONS.map(
        ([id, label], i) => `<button type="button" class="expr" data-expr="${rel}avatar/expr-${id}.png" aria-pressed="${i === 0}" aria-label="Expressão: ${label}"><img class="px" src="${rel}avatar/expr-${id}.png" alt="" width="40" height="40" loading="lazy" /></button>`,
      ).join('')}
    </div>
  </div>
  <div class="about__text">
    <p class="about__lead">O Nck é um entusiasta independente do ecossistema Claude. Este hub é onde ele organiza o que testa, lê e recomenda: ferramentas, comandos e guias escritos em português.</p>
    <p>A regra é simples: cada recurso tem fonte, cada comando aponta para o projeto de origem e cada número vem com a sua ressalva. Nada de avaliações inventadas, contadores de popularidade ou promessas de economia.</p>
    ${full ? `<p>O personagem em 8 bits é a identidade visual do Nck. Ele aparece pelo site trabalhando, pensando e comemorando — sempre o mesmo personagem.</p>` : ''}
    <ul class="about__rules mono">
      <li>Fonte em cada recurso</li><li>Comandos com ambiente de execução</li><li>Números com contexto</li><li>Sem afiliação com a Anthropic</li>
    </ul>
  </div>
</div>`;
}

/* ---------- páginas ---------- */
function home() {
  const rel = '';
  const g = GUIDES.find((x) => x.featured);
  const stat = g.sections.flatMap((s) => s.blocks).find((b) => b.type === 'stat');
  const body = `
<section class="hero wrap" aria-labelledby="hero-title">
  <div class="hero__copy">
    <p class="kicker hero__kicker"><span class="pxdot" aria-hidden="true"></span>Hub independente · curadoria do Nck</p>
    <h1 class="hero__title" id="hero-title">Explore o <span class="hl">ecossistema</span> Claude.</h1>
    <p class="hero__sub">Skills, plugins e conhecimento para desenvolver melhor com IA.</p>
    <p class="hero__desc">Descubra ferramentas, acompanhe atualizações e aprenda a criar fluxos de trabalho mais eficientes com Claude e Claude Code.</p>
    <div class="hero__cta">
      <a class="btn btn--primary" href="#biblioteca">Explorar biblioteca${ICON.arrow}</a>
      <a class="btn btn--ghost" href="guias.html">Ver guias</a>
    </div>
    <dl class="facts">
      <div><dt>Recursos</dt><dd>${RESOURCES.length}</dd></div>
      <div><dt>Guias</dt><dd>${GUIDES.length}</dd></div>
      <div><dt>Links conferidos</dt><dd>${fmtDate(SITE.verifiedAt)}</dd></div>
    </dl>
  </div>
  <div class="hero__stage" data-parallax>
    <div class="stage__halo" data-depth="8"></div>
    <div class="stage__frame" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
    <svg class="stage__lines" data-depth="14" viewBox="0 0 400 520" preserveAspectRatio="none" aria-hidden="true">
      <path d="M40 92 H118 V150" /><path d="M368 176 H300 V214" /><path d="M24 388 H96 V352" /><path d="M376 446 H312 V404" />
      <rect x="114" y="146" width="8" height="8" /><rect x="296" y="210" width="8" height="8" /><rect x="92" y="348" width="8" height="8" /><rect x="308" y="400" width="8" height="8" />
    </svg>
    <div class="stage__portrait-wrap" data-depth="20"><img class="stage__portrait stage__float px" src="avatar/nck-retrato.png" alt="Nck em pixel art: retrato de um jovem de cabelo cacheado escuro, moletom preto com o asterisco laranja e fone de ouvido branco" width="418" height="655" fetchpriority="high" /></div>
    <ul class="stage__tags" aria-label="Temas do hub">
      <li class="ftag" style="--x:2%;--y:13%" data-depth="34">Claude Code</li>
      <li class="ftag" style="--x:70%;--y:30%" data-depth="30">Agent Skills</li>
      <li class="ftag" style="--x:0%;--y:71%" data-depth="38">MCP</li>
      <li class="ftag" style="--x:72%;--y:83%" data-depth="28">Plugins</li>
    </ul>
    <span class="stage__bit" style="--x:86%;--y:8%" aria-hidden="true"></span>
    <span class="stage__bit stage__bit--sm" style="--x:12%;--y:52%" aria-hidden="true"></span>
    <span class="stage__bit stage__bit--sm" style="--x:93%;--y:62%" aria-hidden="true"></span>
    <p class="stage__caption mono" aria-hidden="true">NCK · 8-BIT · RETRATO</p>
  </div>
</section>

<section class="section wrap" aria-labelledby="destaques">
  ${sectionHead('Curadoria', 'Ferramentas em <span class="hl">destaque</span>', 'Cinco recursos para começar: um mapa do projeto, memória em Markdown, planejamento antes do código, as skills oficiais de documentos e a skill que tira a cara de IA das telas.', 'destaques')}
  <div class="fgrid">${featuredResources.map((r, i) => featureCard(r, i, rel)).join('')}</div>
</section>

<section class="section wrap" id="biblioteca" aria-labelledby="biblioteca-t">
  ${sectionHead('Índice', 'Biblioteca de ferramentas', 'Busque por nome, descrição ou tag e filtre por categoria. Cada item leva a uma página com instalação, compatibilidade e pontos de atenção.', 'biblioteca-t')}
  ${libraryBlock(RESOURCES, rel, { idPrefix: 'home', limit: 8 })}
</section>

<section class="section wrap" aria-labelledby="guia-destaque">
  <div class="feature-guide reveal">
    <div class="feature-guide__copy">
      <p class="kicker">Guia em destaque · ${esc(g.readingTime)}</p>
      <h2 class="feature-guide__title" id="guia-destaque">Graphify + Obsidian: como reduzir o consumo de tokens no Claude</h2>
      <p class="feature-guide__sub">${esc(g.subtitle)}</p>
      <ol class="feature-guide__steps">
        <li><span class="mono">01</span>Instale o Graphify e gere o mapa do projeto.</li>
        <li><span class="mono">02</span>Organize um vault do Obsidian para decisões e sessões.</li>
        <li><span class="mono">03</span>Ligue os dois e entenda quanto dá para economizar.</li>
      </ol>
      <a class="btn btn--primary" href="guias/${g.slug}.html">Ler o guia completo${ICON.arrow}</a>
    </div>
    <div class="feature-guide__aside">
      ${statBlock(stat)}
      <img class="feature-guide__sprite px" src="avatar/acao-pensando.png" alt="" width="117" height="140" loading="lazy" />
    </div>
  </div>
</section>

<section class="section wrap" aria-labelledby="novidades">
  <div class="split">
    ${sectionHead('Atualizações', 'Novidades do ecossistema Claude', 'Só entra aqui o que tem fonte oficial e data publicada.', 'novidades')}
    <div>${updatesList(updates, rel, { limit: 3 })}<a class="lnk lnk--int lnk--more" href="atualizacoes.html">Todas as atualizações${ICON.arrow}</a></div>
  </div>
</section>

<section class="section wrap" aria-labelledby="sobre">
  ${sectionHead('Sobre', 'Quem faz o <span class="hl">hub</span>', '', 'sobre')}
  ${aboutBlock(rel)}
</section>`;
  return layout({ path: 'index.html', rel, active: 'inicio', body, bodyClass: 'is-home' });
}

function libraryPage() {
  const rel = '';
  const body = `
<section class="page-hero wrap">
  <p class="kicker">Biblioteca</p>
  <h1 class="page-hero__title">Biblioteca de ferramentas</h1>
  <p class="page-hero__text">${RESOURCES.length} skills, plugins e servidores MCP com instalação, compatibilidade e fonte. Use os filtros ou a busca; o endereço da página guarda a sua seleção.</p>
</section>
<section class="section section--tight wrap" aria-label="Recursos">${libraryBlock(RESOURCES, rel, { syncUrl: true, idPrefix: 'bib' })}</section>`;
  return layout({ title: 'Biblioteca', description: 'Skills, plugins e MCP servers do ecossistema Claude, com busca e filtros por categoria.', path: 'biblioteca.html', rel, active: 'biblioteca', body });
}

function resourcePage(r) {
  const rel = '../';
  const related = RESOURCES.filter((x) => x.slug !== r.slug && (x.category === r.category || x.tags.some((t) => r.tags.includes(t)))).slice(0, 3);
  const guide = GUIDES.find((g) => g.resources.includes(r.slug));
  const toc = r.content.map((s) => `<li><a href="#${s.id}">${esc(s.heading)}</a></li>`).join('');
  const body = `
<article class="doc wrap">
  <nav class="crumbs mono" aria-label="Você está em"><a href="${rel}index.html">Início</a><span aria-hidden="true">/</span><a href="${rel}biblioteca.html?categoria=${r.category}">${esc(catLabel(r.category))}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(r.title)}</span></nav>
  <header class="doc__head">
    <p class="kicker">${esc(catLabel(r.category))}</p>
    <h1 class="doc__title">${esc(r.title)}</h1>
    <p class="doc__lede">${esc(r.description)}</p>
  </header>
  <div class="doc__grid">
    <aside class="meta" aria-label="Ficha técnica">
      <dl>
        <div><dt>Categoria</dt><dd>${esc(catLabel(r.category))}</dd></div>
        <div><dt>Origem</dt><dd>${esc({ anthropic: 'Oficial Anthropic', vendor: 'Oficial do fornecedor', community: 'Comunidade' }[r.origin])}</dd></div>
        <div><dt>Autor</dt><dd>${esc(r.author)}</dd></div>
        ${r.compatibility ? `<div><dt>Compatibilidade</dt><dd>${r.compatibility.map(esc).join('<br/>')}</dd></div>` : ''}
        ${r.paid ? `<div><dt>Custo</dt><dd>Tem uso pago</dd></div>` : ''}
        <div><dt>Tags</dt><dd class="meta__tags">${r.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</dd></div>
      </dl>
      <div class="meta__links">${resourceLinks(r)}</div>
      ${guide ? `<a class="meta__guide" href="${rel}guias/${guide.slug}.html">${ICON.book}<span>Guia: ${esc(guide.shortTitle)}</span></a>` : ''}
    </aside>
    <div class="prose">
      <div class="usecase"><p class="mono">Na prática</p><p>${esc(r.useCase)}</p></div>
      ${r.content
        .map((s) => `<section class="prose__sec" aria-labelledby="${s.id}"><h2 id="${s.id}">${esc(s.heading)}</h2>${blocks(s.blocks, rel)}${s.id === 'atencao' && guide ? '' : ''}</section>`)
        .join('')}
      ${guide && r.content.some((s) => s.blocks.some((b) => b.title === 'Guia completo')) ? `<p><a class="btn btn--ghost" href="${rel}guias/${guide.slug}.html">Abrir o guia completo${ICON.arrow}</a></p>` : ''}
    </div>
  </div>
  ${related.length ? `<section class="related" aria-labelledby="rel-t"><h2 class="related__title" id="rel-t">Relacionados</h2><ol class="rows">${related.map((x, i) => `<li class="row"><a class="row__link" href="${rel}recursos/${x.slug}.html"><span class="row__idx" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span class="row__main"><span class="row__title">${esc(x.title)}</span><span class="row__desc">${esc(x.description)}</span></span><span class="row__meta"><span class="row__cat">${esc(catLabel(x.category))}</span></span><span class="row__go" aria-hidden="true">${ICON.arrow}</span></a></li>`).join('')}</ol></section>` : ''}
</article>`;
  void toc;
  return layout({ title: r.title, description: r.description, path: `recursos/${r.slug}.html`, rel, active: r.category === 'plugins' ? 'plugins' : r.category === 'skills' ? 'skills' : '', body, ogType: 'article' });
}

function guidesIndex() {
  const rel = '';
  const body = `
<section class="page-hero wrap">
  <p class="kicker">Guias</p>
  <h1 class="page-hero__title">Guias práticos</h1>
  <p class="page-hero__text">Passo a passo com comandos copiáveis, o ambiente certo para cada um e expectativas honestas sobre resultado.</p>
</section>
<section class="section section--tight wrap"><div class="ggrid">${GUIDES.map((g, i) => guideCard(g, rel, i)).join('')}</div></section>`;
  return layout({ title: 'Guias', description: 'Guias práticos sobre Claude e Claude Code em português.', path: 'guias.html', rel, active: 'guias', body });
}

function guidePage(g) {
  const rel = '../';
  const toc = g.sections
    .map((s) => `<li><a href="#${s.id}" data-toc-link>${s.kicker ? `<span class="mono">${s.kicker}</span>` : ''}${esc(s.heading)}</a></li>`)
    .join('');
  const resources = g.resources.map((s) => resBySlug[s]).filter(Boolean);
  const body = `
<article class="doc doc--guide wrap">
  <nav class="crumbs mono" aria-label="Você está em"><a href="${rel}index.html">Início</a><span aria-hidden="true">/</span><a href="${rel}guias.html">Guias</a><span aria-hidden="true">/</span><span aria-current="page">${esc(g.shortTitle)}</span></nav>
  <header class="doc__head doc__head--guide">
    <p class="kicker">${esc(g.kicker)} · ${esc(g.readingTime)} de leitura</p>
    <h1 class="doc__title">${esc(g.title)}</h1>
    <p class="doc__lede">${esc(g.subtitle)}</p>
    <p class="doc__byline mono">Por Nck · atualizado em ${fmtDate(g.updatedAt, true)}</p>
  </header>
  <div class="doc__grid doc__grid--guide">
    <aside class="toc" aria-label="Neste guia">
      <details class="toc__box" data-toc open>
        <summary class="toc__sum"><span>Neste guia</span>${ICON.chevron}</summary>
        <ol class="toc__list">${toc}</ol>
      </details>
      ${resources.length ? `<div class="toc__res"><p class="mono">Recursos do guia</p>${resources.map((r) => `<a href="${rel}recursos/${r.slug}.html">${esc(r.title)}${ICON.arrow}</a>`).join('')}</div>` : ''}
    </aside>
    <div class="prose prose--guide">
      ${g.sections
        .map(
          (s) => `<section class="prose__sec" id="${s.id}" data-toc-section aria-labelledby="${s.id}-h">
  <h2 id="${s.id}-h">${s.kicker ? `<span class="prose__num mono">${s.kicker}</span>` : ''}${esc(s.heading)}</h2>
  ${blocks(s.blocks, rel)}
</section>`,
        )
        .join('')}
      <section class="sources" aria-labelledby="fontes"><h2 id="fontes">Fontes</h2><ul class="linklist">${g.sources
        .map((s) => `<li><a href="${/^https?:/.test(s.href) ? s.href : rel + s.href}" target="_blank" rel="noopener noreferrer"><span class="linklist__label">${esc(s.label)}</span><span class="linklist__meta">${esc(s.href.replace(/^https?:\/\//, ''))}</span>${ICON.external}<span class="sr-only"> (abre em nova aba)</span></a></li>`)
        .join('')}</ul>
      <p class="sources__note">Comandos e opções conferidos em ${fmtDate(SITE.verifiedAt, true)}. Ferramentas mudam com frequência: em caso de divergência, vale o que diz a documentação oficial.</p></section>
    </div>
  </div>
</article>`;
  return layout({ title: g.shortTitle, description: g.description, path: `guias/${g.slug}.html`, rel, active: 'guias', body, ogType: 'article' });
}

function updatesPage() {
  const rel = '';
  const body = `
<section class="page-hero wrap">
  <p class="kicker">Atualizações</p>
  <h1 class="page-hero__title">Novidades do ecossistema Claude</h1>
  <p class="page-hero__text">Registro em ordem cronológica. Critério: anúncio oficial, com data de publicação e link para a fonte. Rumores e recursos experimentais sem anúncio não entram.</p>
</section>
<section class="section section--tight wrap">${updatesList(updates, rel)}</section>`;
  return layout({ title: 'Atualizações', description: 'Novidades verificadas do ecossistema Claude, com data e fonte oficial.', path: 'atualizacoes.html', rel, active: 'atualizacoes', body });
}

function aboutPage() {
  const rel = '';
  const sprites = [['acao-parado', 'Parado'], ['acao-trabalhando', 'Trabalhando'], ['acao-digitando', 'Digitando'], ['acao-pensando', 'Pensando'], ['acao-ideia', 'Ideia'], ['acao-comemorando', 'Comemorando']];
  const body = `
<section class="page-hero wrap">
  <p class="kicker">Sobre</p>
  <h1 class="page-hero__title">Sobre o Nck | Claude Hub</h1>
  <p class="page-hero__text">Um hub independente e curado para descobrir, entender, instalar e usar ferramentas do ecossistema Claude.</p>
</section>
<section class="section section--tight wrap">${aboutBlock(rel, { full: true })}</section>
<section class="section wrap" aria-labelledby="metodo">
  ${sectionHead('Método', 'Como a curadoria funciona', '', 'metodo')}
  <div class="method reveal">
    <div><p class="method__n mono">01</p><h3>Fonte primeiro</h3><p>Cada recurso aponta para o repositório ou a documentação oficial. Se não há fonte, não entra.</p></div>
    <div><p class="method__n mono">02</p><h3>Comando com contexto</h3><p>Todo comando indica onde roda: terminal, Claude Code, pasta do projeto ou prompt.</p></div>
    <div><p class="method__n mono">03</p><h3>Números com ressalva</h3><p>Benchmarks aparecem com o cenário em que foram medidos e com o que eles não provam.</p></div>
    <div><p class="method__n mono">04</p><h3>Origem visível</h3><p>Cada item diz se é oficial da Anthropic, oficial do fornecedor ou da comunidade.</p></div>
  </div>
</section>
<section class="section wrap" aria-labelledby="personagem">
  ${sectionHead('Identidade', 'O personagem', 'O avatar 8-bit é o símbolo do Nck no site. Estas são algumas poses usadas nas páginas.', 'personagem')}
  <ul class="sprites reveal">${sprites.map(([f, l]) => `<li><img class="px" src="avatar/${f}.png" alt="Nck ${l.toLowerCase()}" height="120" loading="lazy" /><span class="mono">${l}</span></li>`).join('')}</ul>
</section>
<section class="section wrap" aria-labelledby="avisos">
  ${sectionHead('Transparência', 'Avisos', '', 'avisos')}
  <div class="prose prose--narrow reveal">
    <p><strong>Projeto independente.</strong> O Nck | Claude Hub não é afiliado, patrocinado nem mantido pela Anthropic. Claude e Claude Code são marcas da Anthropic, citadas apenas para identificar os produtos.</p>
    <p><strong>Ferramentas de terceiros.</strong> Recursos marcados como “Comunidade” são mantidos por pessoas ou empresas independentes. Antes de instalar, verifique a data da última atualização, a licença e o que o instalador executa na sua máquina.</p>
    <p><strong>Chaves e credenciais.</strong> Chaves de API e links de servidores MCP dão acesso às suas contas. Nunca publique em prints, posts ou repositórios.</p>
    <p><strong>Créditos.</strong> Parte da curadoria partiu de guias educativos gratuitos publicados pela Avora AI e pelo @clubedasskills. O conteúdo foi reescrito, conferido com as fontes originais e não inclui material promocional.</p>
    <p><strong>Licenças de terceiros.</strong> A skill unslop é distribuída sob CC BY 4.0, que exige crédito a Damir Sokolovsky e link para o repositório — os dois constam na página do recurso e no guia.</p>
  </div>
</section>`;
  return layout({ title: 'Sobre', description: 'Quem faz o Nck | Claude Hub, como funciona a curadoria e avisos de transparência.', path: 'sobre.html', rel, active: 'sobre', body });
}

function notFound() {
  const body = `<section class="page-hero page-hero--center wrap">
  <img class="px" src="/avatar/expr-surpreso.png" alt="" width="128" height="128" />
  <p class="kicker">Erro 404</p>
  <h1 class="page-hero__title">Esta página não existe.</h1>
  <p class="page-hero__text">O link pode ter mudado. Tente a busca ou volte ao início.</p>
  <div class="hero__cta"><a class="btn btn--primary" href="/index.html">Ir para o início</a><a class="btn btn--ghost" href="/biblioteca.html">Abrir a biblioteca</a></div>
</section>`;
  return layout({ title: 'Página não encontrada', path: '404.html', rel: '/', body });
}

/* ---------- índice de busca ---------- */
function searchIndex() {
  const items = [
    ...GUIDES.map((g) => ({ t: g.title, d: g.description, u: `guias/${g.slug}.html`, k: 'Guia', s: normalize(`${g.title} ${g.description} ${g.tags.join(' ')}`) })),
    ...RESOURCES.map((r) => ({ t: r.title, d: r.description, u: `recursos/${r.slug}.html`, k: catLabel(r.category), s: normalize(`${r.title} ${r.description} ${r.tags.join(' ')} ${r.author}`) })),
    { t: 'Biblioteca de ferramentas', d: 'Todos os recursos com busca e filtros', u: 'biblioteca.html', k: 'Página', s: 'biblioteca ferramentas recursos' },
    { t: 'Atualizações', d: 'Novidades verificadas do ecossistema', u: 'atualizacoes.html', k: 'Página', s: 'atualizacoes novidades noticias lancamentos' },
    { t: 'Sobre o Nck', d: 'Quem faz o hub e como funciona a curadoria', u: 'sobre.html', k: 'Página', s: 'sobre nck curadoria avisos' },
  ];
  return `window.__NCK_INDEX=${JSON.stringify(items)};`;
}

/* ---------- escrita ---------- */
async function write(path, content) {
  const full = join(OUT, path);
  await mkdir(dirname(full), { recursive: true });
  await writeFile(full, content);
}

validate();
await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
await cp(join(ROOT, 'public'), OUT, { recursive: true });
await cp(join(ROOT, 'src/assets'), join(OUT, 'assets'), { recursive: true });
await write('assets/search-index.js', searchIndex());
await write('index.html', home());
await write('biblioteca.html', libraryPage());
await write('guias.html', guidesIndex());
await write('atualizacoes.html', updatesPage());
await write('sobre.html', aboutPage());
await write('404.html', notFound());
for (const r of RESOURCES) await write(`recursos/${r.slug}.html`, resourcePage(r));
for (const g of GUIDES) await write(`guias/${g.slug}.html`, guidePage(g));

const count = (await readdir(OUT, { recursive: true })).filter((f) => f.endsWith('.html')).length;
console.log(`✓ ${count} páginas geradas em dist/ (${RESOURCES.length} recursos, ${GUIDES.length} guias, ${UPDATES.length} atualizações)`);
