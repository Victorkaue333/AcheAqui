# Changelog — Ache Aqui

Formato [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Versões conforme SemVer após o primeiro release.

## [Não publicado]
### Adicionado
- MVP executável: `backend/` (Next.js API + Prisma: vagas, buscas, perfil, stats, matches, resume-variants, health, ingest/runs internos protegidos por `API_TOKEN`), `frontend/` (Next.js: dashboard, vagas, buscas, perfil, falando com o backend só via `/api/proxy`), `python/worker.py` (coletor JobSpy opcional) e `database/` (schema e migration de referência).
- Docker: `docker/` com `Dockerfile`, `worker.Dockerfile`, `docker-compose.yml` e override; scripts `npm run docker:up|db|ps|logs|down` na raiz (compose roda com `--project-directory .`).
- Dashboard alinhado às telas de `assets/telas/`: métricas reais (vagas encontradas, compatíveis, buscas ativas, candidaturas), última coleta (`SearchRun`), vagas recomendadas por score com fallback para vagas recentes, painel "Buscar vagas" que cria uma busca, lista "Minhas buscas", estados vazios e aviso para completar o perfil. `stats` passa a devolver `activeSearches`, `matches` e `lastRun`; proxy libera `matches`.
- Identidade visual no frontend: logotipos SVG em `frontend/public/brand/` (principal no tema claro, negativo no escuro), favicon via `app/icon.svg`, fonte Inter com fallback, tokens de cor de `docs/DESIGN.md` §3 em `globals.css`, item ativo da navegação e card "Melhore seu perfil".
- Currículos (`/curriculos`, spec em `docs/spec/features/curriculos.md`, ADR-10): importação de PDF/DOCX/TXT ou texto colado via `POST /api/resume/import` (limite `RESUME_MAX_BYTES`, tipo validado pelo conteúdo, nada persistido), tecnologias detectadas como sugestões que o usuário confirma antes de entrar no perfil (CON-04/AC-02), `POST /api/matches/recompute` recalcula a compatibilidade de todas as vagas, botão "Preparar currículo" em Explorar vagas, lista de currículos por vaga com edição, aprovação e download `.txt`. Matching passa a usar só skills confirmadas + headline como evidência; compatível = score > 0. Proxy aceita rotas aninhadas, upload binário e `PATCH`. Teste `npm test` (node --test) cobre `detectSkills`, AC-02 e vaga sem termos.
- Dashboard e shell no layout das telas de referência: topbar com busca global (`/vagas?q=`), tema e chip do perfil; navegação com Vagas salvas (badge), Candidaturas e Currículos; métricas com variação real em 7 dias (`jobsLast7Days`, `matchesLast7Days`, `saved`, `inProgress` em `stats`); chips de requisitos e botão de salvar nas vagas recomendadas; painel "Explorar vagas" com modalidade, nível e localização; pausar/retomar busca (`PATCH /api/searches`). Novas rotas `GET/POST/PATCH/DELETE /api/applications` (status SAVED → APPLIED … WITHDRAWN) e páginas `/salvas` e `/candidaturas`.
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
