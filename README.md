# Nck | Claude Hub

Hub independente e curado sobre o ecossistema Claude: skills, plugins, MCP servers, guias e novidades verificadas. Site estático em pt-BR, sem dependências.

## Rodar

```bash
node build.mjs          # gera dist/
node scripts/serve.mjs  # http://localhost:4321
```

Requer Node 22. Nenhum `npm install`.

## Publicar na Vercel

Importe o repositório. O `vercel.json` já define `buildCommand: node build.mjs` e `outputDirectory: dist`.
Defina `SITE_URL` (ex.: `https://seu-dominio.com`) nas variáveis de ambiente para gerar canonical e Open Graph absolutos.

## Estrutura

```
src/data/site.mjs        nome, navegação, categorias, link do GitHub (SITE.github)
src/data/resources.mjs   biblioteca (tipo Resource + ResourceSection documentado no topo)
src/data/guides.mjs      guias (Graphify + Obsidian, tokens, cursos)
src/data/updates.mjs     novidades — só com fonte oficial e data
src/render.mjs           componentes: layout, blocos de código, biblioteca, diagrama
src/assets/styles.css    design system (tokens no :root)
src/assets/app.js        busca, filtros, cópia, paleta Ctrl K, sumário, menu, paralaxe
public/avatar/           recortes do personagem 8-bit
```

## Adicionar um recurso

Inclua um objeto em `RESOURCES` com `slug`, `category` (um id de `CATEGORIES`), `origin` (`anthropic` | `vendor` | `community`) e pelo menos `repositoryUrl` ou `documentationUrl`. O build falha se faltar fonte, se a categoria não existir ou se o nome do autor original do material de referência aparecer no conteúdo.

## Regras editoriais

- Todo comando indica onde roda: Terminal, Claude Code, Pasta do projeto ou Prompt.
- Sem notas, downloads ou selos inventados.
- Números sempre com o cenário em que foram medidos.
- Projeto independente, sem afiliação com a Anthropic.
