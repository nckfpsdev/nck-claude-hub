// Funções de renderização compartilhadas (HTML como string, sem dependências).
import { SITE, NAV, CATEGORIES, ORIGINS } from './data/site.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const catLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const MONTHS_LONG = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export const fmtDate = (iso, long = false) => {
  const [y, m, d] = iso.split('-').map(Number);
  return long ? `${d} de ${MONTHS_LONG[m - 1]} de ${y}` : `${String(d).padStart(2, '0')} ${MONTHS[m - 1]} ${y}`;
};

export const normalize = (s) =>
  String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Markdown inline mínimo: `código`, **negrito** e [texto](link). Links relativos recebem o prefixo da página. */
export function inline(text, rel = '') {
  let out = esc(text);
  out = out.replace(/`([^`]+)`/g, '<code class="ic">$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*\w])\*([^*\n]+)\*(?![*\w])/g, '$1<em>$2</em>');
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const ext = /^https?:/.test(href);
    const url = ext || href.startsWith('#') ? href : rel + href;
    return ext
      ? `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}<span class="sr-only"> (abre em nova aba)</span></a>`
      : `<a href="${url}">${label}</a>`;
  });
  return out;
}

/* ---------- Ícones (traços no estilo Lucide, inline) ---------- */
const I = (d, extra = '') =>
  `<svg class="icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
export const ICON = {
  search: I('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  arrow: I('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>'),
  external: I('<path d="M7 17 17 7"/><path d="M8 7h9v9"/>'),
  copy: I('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>'),
  check: I('<path d="M20 6 9 17l-5-5"/>'),
  menu: I('<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>'),
  close: I('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),
  book: I('<path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6.5A2.5 2.5 0 0 0 4 21.5Z"/><path d="M8 7h8"/>'),
  info: I('<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>'),
  alert: I('<path d="M12 3 2 21h20L12 3Z"/><path d="M12 10v4"/><path d="M12 17h.01"/>'),
  github: I('<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.5 2-5-2-7-2"/>'),
  instagram: I('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'),
  chevron: I('<path d="m6 9 6 6 6-6"/>'),
};

/* ---------- Destaque de sintaxe simples para comandos ---------- */
const ENV = {
  terminal: { label: 'Terminal', hint: 'Execute no terminal do sistema' },
  'claude-code': { label: 'Claude Code', hint: 'Execute dentro de uma sessão do Claude Code' },
  projeto: { label: 'Pasta do projeto', hint: 'Execute no terminal, dentro da pasta do projeto' },
  prompt: { label: 'Prompt', hint: 'Cole como instrução para o Claude' },
  app: { label: 'App do Claude', hint: 'No aplicativo do Claude' },
};

function highlightLine(line) {
  if (/^\s*#/.test(line)) return `<span class="t-com">${esc(line)}</span>`;
  const tokens = line.split(/(\s+)/);
  let first = true;
  return tokens
    .map((tok) => {
      if (/^\s+$/.test(tok) || tok === '') return tok;
      let cls = '';
      if (/^<[^>]+>$/.test(tok)) cls = 't-ph';
      else if (first && tok.startsWith('/')) cls = 't-slash';
      else if (first) cls = 't-cmd';
      else if (/^--?[a-z]/i.test(tok)) cls = 't-flag';
      else if (/^https?:\/\//.test(tok)) cls = 't-url';
      else if (/^["'].*["']$/.test(tok)) cls = 't-str';
      else if (tok === '&&' || tok === '|' || tok === '--') cls = 't-op';
      if (tok === '&&') first = true;
      else first = false;
      return cls ? `<span class="${cls}">${esc(tok)}</span>` : esc(tok);
    })
    .join('');
}

let codeId = 0;
export function codeBlock({ env = 'terminal', code, title }) {
  const e = ENV[env] ?? ENV.terminal;
  const plain = env === 'prompt' || /[├└│]/.test(code);
  const body = plain ? esc(code) : code.split('\n').map(highlightLine).join('\n');
  const id = `code-${++codeId}`;
  return `<figure class="code" data-env="${env}">
  <figcaption class="code__bar">
    <span class="code__env" title="${esc(e.hint)}"><span class="code__dot" aria-hidden="true"></span>${e.label}</span>
    ${title ? `<span class="code__title">${esc(title)}</span>` : ''}
    <button type="button" class="code__copy" data-copy="${id}" aria-label="Copiar ${esc(title || e.label.toLowerCase())}">${ICON.copy}<span>Copiar</span></button>
  </figcaption>
  <pre class="code__pre${plain ? ' is-wrap' : ''}" tabindex="0" aria-label="${esc(e.hint)}"><code id="${id}">${body}</code></pre>
</figure>`;
}

/* ---------- Blocos de conteúdo ---------- */
export function blocks(list, rel = '') {
  return list
    .map((b) => {
      switch (b.type) {
        case 'p':
          return `<p>${inline(b.text, rel)}</p>`;
        case 'h3':
          return `<h3 class="step">${inline(b.text, rel)}</h3>`;
        case 'list':
          return `<ul class="list">${b.items.map((i) => `<li>${inline(i, rel)}</li>`).join('')}</ul>`;
        case 'code':
          return codeBlock(b);
        case 'callout':
          return `<aside class="callout callout--${b.tone}" role="note">
  <span class="callout__icon">${b.tone === 'warn' ? ICON.alert : ICON.info}</span>
  <div>${b.title ? `<p class="callout__title">${esc(b.title)}</p>` : ''}<p>${inline(b.text, rel)}</p></div>
</aside>`;
        case 'stat':
          return statBlock(b);
        case 'compare':
          return `<div class="compare">${b.columns
            .map(
              (c, i) => `<div class="compare__col${i === 0 ? ' is-graph' : ' is-vault'}"><p class="compare__title">${esc(c.title)}</p><ul>${c.items
                .map((x) => `<li>${esc(x)}</li>`)
                .join('')}</ul></div>`,
            )
            .join('')}</div>`;
        case 'diagram':
          return diagram();
        case 'links':
          return `<ul class="linklist">${b.items
            .map(
              (l) => `<li><a href="${l.href}" target="_blank" rel="noopener noreferrer"><span class="linklist__label">${esc(l.label)}</span><span class="linklist__meta">${esc(l.meta || '')}</span>${ICON.external}<span class="sr-only"> (abre em nova aba)</span></a></li>`,
            )
            .join('')}</ul>`;
        default:
          return '';
      }
    })
    .join('\n');
}

export function statBlock(b) {
  return `<div class="stat">
  <p class="stat__value">${esc(b.value)}</p>
  <p class="stat__label">${esc(b.label)}</p>
  <p class="stat__caveat">${esc(b.text)}</p>
</div>`;
}

/** Diagrama Graphify + Obsidian — HTML editável, responsivo. */
export function diagram() {
  const lane = (cls, title, nodes) => `<div class="dg__lane dg__lane--${cls}">
    <p class="dg__lane-title">${title}</p>
    <ol class="dg__nodes">${nodes.map((n, i) => `<li class="dg__node${i === nodes.length - 1 ? ' is-last' : ''}"><span class="dg__idx">${String(i + 1).padStart(2, '0')}</span>${n}</li>`).join('')}</ol>
  </div>`;
  return `<figure class="dg" aria-labelledby="dg-cap">
  <div class="dg__grid">
    ${lane('graph', 'Mapa do projeto', ['Arquivos do projeto', 'Graphify', 'Grafo de conhecimento'])}
    <div class="dg__hub" aria-hidden="false">
      <span class="dg__hub-ring" aria-hidden="true"></span>
      <span class="dg__hub-label">Claude Code</span>
      <span class="dg__hub-sub">consulta as duas fontes quando configurado</span>
    </div>
    ${lane('vault', 'Memória organizada', ['Vault do Obsidian', 'Notas de sessão e decisões', 'Contexto reutilizável'])}
  </div>
  <figcaption id="dg-cap" class="dg__cap">À esquerda, o Graphify transforma os arquivos em um grafo. À direita, o vault guarda notas e decisões. O Claude Code consulta os dois — desde que o grafo esteja instalado e o agente tenha acesso ao vault.</figcaption>
</figure>`;
}

/* ---------- Componentes de recurso ---------- */
const originTag = (r) => `<span class="tag tag--${r.origin}">${ORIGINS[r.origin]}</span>`;

export function resourceRow(r, idx, rel) {
  const search = normalize([r.title, r.description, r.tags.join(' '), catLabel(r.category), r.author].join(' '));
  return `<li class="row reveal" data-cat="${r.category}" data-search="${esc(search)}">
  <a class="row__link" href="${rel}recursos/${r.slug}.html">
    <span class="row__idx" aria-hidden="true">${String(idx + 1).padStart(2, '0')}</span>
    <span class="row__main">
      <span class="row__title">${esc(r.title)}</span>
      <span class="row__desc">${esc(r.description)}</span>
    </span>
    <span class="row__meta">
      <span class="row__cat">${esc(catLabel(r.category))}</span>
      ${originTag(r)}
    </span>
    <span class="row__go" aria-hidden="true">${ICON.arrow}</span>
  </a>
</li>`;
}

export function libraryBlock(resources, rel, { syncUrl = false, idPrefix = 'lib', limit = 0 } = {}) {
  const counts = Object.fromEntries(CATEGORIES.map((c) => [c.id, resources.filter((r) => r.category === c.id).length]));
  const pills = [{ id: 'todas', label: 'Todas', n: resources.length }, ...CATEGORIES.map((c) => ({ ...c, n: counts[c.id] }))]
    .filter((c) => c.n > 0)
    .map(
      (c, i) => `<button type="button" class="pill" data-filter="${c.id}" aria-pressed="${i === 0}">${esc(c.label)}<span class="pill__n">${c.n}</span></button>`,
    )
    .join('');
  const more = limit
    ? `<a class="lnk lnk--int lnk--more" href="${rel}biblioteca.html">Ver todos os ${resources.length} recursos na biblioteca${ICON.arrow}</a>`
    : '';
  return `<div class="library" data-library ${syncUrl ? 'data-sync-url' : ''} ${limit ? `data-limit="${limit}"` : ''}>
  <div class="library__controls">
    <label class="field" for="${idPrefix}-q">
      <span class="sr-only">Buscar na biblioteca por nome, descrição ou tag</span>
      ${ICON.search}
      <input id="${idPrefix}-q" type="search" data-q placeholder="Buscar por nome, descrição ou tag" autocomplete="off" spellcheck="false" />
    </label>
    <div class="pills" role="group" aria-label="Filtrar por categoria">${pills}</div>
  </div>
  <p class="library__status" data-status aria-live="polite">${resources.length} recursos</p>
  <ol class="rows" data-list>${resources.map((r, i) => resourceRow(r, i, rel)).join('')}</ol>
  <div class="empty" data-empty hidden>
    <img src="${rel}avatar/acao-pensando.png" alt="" width="117" height="140" class="px" loading="lazy" />
    <div>
      <p class="empty__title">Nada encontrado por aqui.</p>
      <p>Tente outra palavra ou volte para todas as categorias.</p>
      <button type="button" class="btn btn--ghost" data-reset>Limpar filtros</button>
    </div>
  </div>
  ${more}
</div>`;
}

/* ---------- Layout ---------- */
export function layout({ title, description, path, rel = '', active = '', body, bodyClass = '', ogType = 'website' }) {
  const fullTitle = title ? `${title} — ${SITE.name}` : `${SITE.name} — skills, plugins e guias do ecossistema Claude`;
  const desc = description || SITE.description;
  const canonical = SITE.url ? `${SITE.url}/${path.replace(/index\.html$/, '').replace(/\.html$/, '')}` : '';
  const ogImage = SITE.url ? `${SITE.url}/avatar/nck-faiscas.png` : '';
  const nav = NAV.map(
    (n) => `<li><a href="${rel}${n.href}" class="nav__link"${n.key === active ? ' aria-current="page"' : ''}>${n.label}</a></li>`,
  ).join('');
  return `<!doctype html>
<html lang="pt-BR" data-root="${rel}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}" />
<meta name="theme-color" content="#09090B" />
<meta name="color-scheme" content="dark" />
${canonical ? `<link rel="canonical" href="${canonical}" />` : ''}
<meta property="og:type" content="${ogType}" />
<meta property="og:locale" content="${SITE.locale}" />
<meta property="og:site_name" content="${esc(SITE.name)}" />
<meta property="og:title" content="${esc(title || SITE.name)}" />
<meta property="og:description" content="${esc(desc)}" />
${canonical ? `<meta property="og:url" content="${canonical}" />` : ''}
${ogImage ? `<meta property="og:image" content="${ogImage}" />` : ''}
<meta name="twitter:card" content="summary" />
<script>document.documentElement.classList.add('js')</script>
<link rel="icon" href="${rel}avatar/nck-quadrado.png" type="image/png" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap" />
<link rel="stylesheet" href="${rel}assets/styles.css" />
<script src="${rel}assets/search-index.js" defer></script>
<script src="${rel}assets/app.js" defer></script>
</head>
<body class="${bodyClass}">
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<div class="bg" aria-hidden="true"><div class="bg__grid"></div></div>
<header class="nav" data-nav>
  <div class="nav__inner wrap">
    <a class="brand" href="${rel}index.html" aria-label="${esc(SITE.name)} — página inicial">
      <img class="brand__mark px" src="${rel}avatar/nck-quadrado.png" alt="" width="28" height="28" />
      <span class="brand__name">Nck</span><span class="brand__sep" aria-hidden="true">|</span><span class="brand__hub">Claude Hub</span>
    </a>
    <nav aria-label="Principal" class="nav__menu" id="menu" data-menu>
      <ul class="nav__list">${nav}</ul>
    </nav>
    ${SITE.instagram ? `<a class="social-btn" href="${SITE.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram do Nck (abre em nova aba)" title="Instagram">${ICON.instagram.replace('width="18" height="18"', 'width="20" height="20"')}</a>` : ''}
    <button type="button" class="search-btn" data-open-search aria-haspopup="dialog" aria-controls="palette">
      ${ICON.search}<span class="search-btn__label">Buscar</span><kbd class="kbd" aria-hidden="true">Ctrl K</kbd>
    </button>
    <button type="button" class="menu-btn" data-menu-toggle aria-expanded="false" aria-controls="menu" aria-label="Abrir menu">
      <span class="menu-btn__open">${ICON.menu}</span><span class="menu-btn__close">${ICON.close}</span>
    </button>
  </div>
</header>
<main id="conteudo" tabindex="-1">
${body}
</main>
${footer(rel)}
${palette()}
</body>
</html>`;
}

function footer(rel) {
  const links = NAV.map((n) => `<li><a href="${rel}${n.href}">${n.label}</a></li>`).join('');
  return `<footer class="footer">
  <div class="wrap footer__grid">
    <div class="footer__brand">
      <a class="brand" href="${rel}index.html">
        <img class="brand__mark px" src="${rel}avatar/nck-quadrado.png" alt="" width="28" height="28" loading="lazy" />
        <span class="brand__name">Nck</span><span class="brand__sep" aria-hidden="true">|</span><span class="brand__hub">Claude Hub</span>
      </a>
      <p class="footer__tag">Descobrir. Entender. Instalar. Usar.</p>
      ${SITE.github ? `<a class="footer__gh" href="${SITE.github}" target="_blank" rel="noopener noreferrer">${ICON.github}<span>GitHub do Nck</span></a>` : ''}
      ${SITE.instagram ? `<a class="footer__gh" href="${SITE.instagram}" target="_blank" rel="noopener noreferrer">${ICON.instagram}<span>Instagram do Nck</span></a>` : ''}
    </div>
    <nav aria-label="Rodapé"><p class="footer__h">Navegar</p><ul class="footer__list">${links}<li><a href="${rel}biblioteca.html">Biblioteca completa</a></li></ul></nav>
    <div class="footer__notes">
      <p class="footer__h">Avisos</p>
      <p><strong>Projeto independente.</strong> O Nck | Claude Hub não é afiliado, patrocinado nem mantido pela Anthropic. Claude e Claude Code são marcas da Anthropic.</p>
      <p>Cada ferramenta pertence aos seus autores e mantém a sua própria licença. Os links de repositório foram conferidos em ${fmtDate(SITE.verifiedAt, true)}; projetos mudam, então revise o README antes de instalar.</p>
      <p>Parte da curadoria partiu de guias educativos gratuitos publicados pela Avora AI e por @clubedasskills, reescritos e conferidos com as fontes originais.</p>
    </div>
  </div>
  <div class="wrap footer__base"><span>© ${new Date().getFullYear()} Nck</span><span class="mono">feito com curiosidade e pixels</span></div>
</footer>`;
}

function palette() {
  return `<div class="palette" id="palette" role="dialog" aria-modal="true" aria-labelledby="palette-title" hidden data-palette>
  <div class="palette__backdrop" data-close-search></div>
  <div class="palette__panel">
    <h2 id="palette-title" class="sr-only">Buscar no Claude Hub</h2>
    <div class="palette__field">
      ${ICON.search}
      <input type="search" data-palette-input placeholder="Buscar recursos e guias…" aria-label="Buscar recursos e guias" aria-controls="palette-results" autocomplete="off" spellcheck="false" />
      <button type="button" class="kbd kbd--btn" data-close-search aria-label="Fechar busca">Esc</button>
    </div>
    <ul class="palette__results" id="palette-results" role="listbox" aria-label="Resultados" data-palette-results></ul>
    <p class="palette__hint mono" aria-hidden="true">↑ ↓ para navegar · Enter para abrir</p>
  </div>
</div>`;
}

export const sectionHead = (kicker, title, text = '', id = '') =>
  `<header class="shead reveal">
  <p class="kicker">${esc(kicker)}</p>
  <h2 class="shead__title"${id ? ` id="${id}"` : ''}>${title}</h2>
  ${text ? `<p class="shead__text">${text}</p>` : ''}
</header>`;
