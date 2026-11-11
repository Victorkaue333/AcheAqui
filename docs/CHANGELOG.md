# Changelog — Ache Aqui

Formato [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Versões conforme SemVer após o primeiro release.

## [Não publicado]
### Adicionado
- MVP executável: `backend/` (Next.js API + Prisma: vagas, buscas, perfil, stats, matches, resume-variants, health, ingest/runs internos protegidos por `API_TOKEN`), `frontend/` (Next.js: dashboard, vagas, buscas, perfil, falando com o backend só via `/api/proxy`), `python/worker.py` (coletor JobSpy opcional) e `database/` (schema e migration de referência).
- Docker: `docker/` com `Dockerfile`, `worker.Dockerfile`, `docker-compose.yml` e override; scripts `npm run docker:up|db|ps|logs|down` na raiz (compose roda com `--project-directory .`).
- Dashboard alinhado às telas de `assets/telas/`: métricas reais (vagas encontradas, compatíveis, buscas ativas, candidaturas), última coleta (`SearchRun`), vagas recomendadas por score com fallback para vagas recentes, painel "Buscar vagas" que cria uma busca, lista "Minhas buscas", estados vazios e aviso para completar o perfil. `stats` passa a devolver `activeSearches`, `matches` e `lastRun`; proxy libera `matches`.
- Identidade visual no frontend: logotipos SVG em `frontend/public/brand/` (principal no tema claro, negativo no escuro), favicon via `app/icon.svg`, fonte Inter com fallback, tokens de cor de `docs/DESIGN.md` §3 em `globals.css`, item ativo da navegação e card "Melhore seu perfil".
- `CLAUDE.md`: estado "MVP executável", seção de modelos de IA (só Opus e Haiku, nunca Fable, inclusive subagentes), seção "Rodar o projeto" e guardrail 10 (commits feature por feature, direto na `main`, só quando pedido).
- Estrutura inicial de documentação AEX adaptada ao Ache Aqui.
- PRD, SDD, arquitetura Next.js/worker/Python, API proposta, modelo de dados e design system.
- Regras de segurança, deploy self-hosted e orientações para agentes.
- Mapa de conhecimento do projeto em `graphify/` (Graphify): `graph.html` interativo, `graph.svg`, `graph.json` e `GRAPH_REPORT.md`; `.graphifyignore` deixa as imagens de `assets/` fora do corpus.
- `assets/` organizado em `icons/`, `logotipos/`, `marca/`, `mockup/` e `telas/`, nomes em kebab-case; rasters convertidos de PNG para WebP; logos e símbolo vetorizados em SVG com variantes principal, negativo e carvão; inventário em `assets/README.md`.
- README reescrito no padrão dos READMEs irmãos: visão geral, arquitetura com diagramas, stack-alvo, estrutura real e planejada, mapa do projeto, identidade visual, documentação.
- `.gitignore` inicial (temporários do graphify e lixo de sistema).

### Alterado
- `.gitignore` passa a ignorar só artefatos de build e segredos; `graphify/` é versionado por inteiro (cache e backups datados incluídos).
- `CLAUDE.md`: seção obrigatória do grafo de conhecimento (consultar antes de qualquer tarefa, atualizar depois de qualquer alteração) e guardrail 9 (commits e PRs sem autoria ou assinatura de IA).
- `docs/DESIGN.md` §11 passa a apontar para `assets/`; `docs/INDEX.md` lista o mapa do projeto e a identidade visual.

### Corrigido
- `backend/src/lib/matching.ts`: regex de escape com classe de caracteres não fechada quebrava o `next build`.
- `frontend/src/components/shell.tsx`: tema gravado no `localStorage` como boolean em vez de `dark`/`light`.
- Não aplicável.

### Removido
- Não aplicável.

### Segurança
- Definidas diretrizes iniciais de proteção de currículos, autorização e coleta responsável.
