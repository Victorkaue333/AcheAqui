# Changelog — Ache Aqui

Formato [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Versões conforme SemVer após o primeiro release.

## [Não publicado]
### Adicionado
- Busca e fontes (`docs/spec/features/busca-e-fontes.md`): `GET /api/jobs` com `q` em título/empresa/descrição/local, filtros de modalidade, fonte e período, `sort=score|recent`, `score` por vaga e `sources`; `PATCH /api/jobs` para ignorar/desfazer (reversível); `POST /api/searches/run` ("Executar agora") e histórico `runs` por busca; dedupe por `fingerprint` (título+empresa normalizados) marcando `duplicateOfId` sem apagar; worker decide pelo banco (`SearchRun`, `runRequestedAt`), roda uma vez por busca×fonte e lê `SOURCES`; adaptadores `python/sources/` com `remotive` e `arbeitnow` (APIs públicas documentadas, fixtures reais) e `adzuna`/`jooble` só com chave; `SKILLS` com sinônimos em `matching.ts`. Migration aditiva `20261111050635_search_run_now_job_dedupe`. Testes: `npm test` e `python -m unittest` (18).
- Tempo real (`docs/spec/features/tempo-real.md`, ADR-13 na própria spec): `GET /api/events` em SSE (3 s de polling só no servidor, `ping`, `X-Accel-Buffering: no`), passthrough `frontend/src/app/api/events`, hook `useEvents` com uma única `EventSource` por aba; Dashboard, Explorar vagas e Minhas buscas atualizam sem recarregar, contador anima e vaga nova ganha destaque.
- Navegação e motion (`docs/spec/features/navegacao-e-motion.md`): barra lateral recolhível (só ícones, `aria-expanded`, atalho `[`, estado em `ache-nav`), drawer no mobile, transições de página/cards/botões/tema, skeletons; tudo desligado sob `prefers-reduced-motion`.
- ATS e geração (`docs/spec/features/ats-e-geracao.md`, ADR-11, ADR-12): `POST /api/ats` com nota 0–100 e checklist (contato, seções, cobertura de termos, tamanho, verbos de ação, resultados, parseabilidade); currículo por vaga estruturado por `resume-template.ts`; `POST /api/resume-variants/ai` propõe currículo/carta via Ollama local com fatos numerados e aviso de termos inventados, nunca salva; `GET /api/resume-variants/export?format=docx` (lib `docx`, round-trip testado com `mammoth`); painel ATS e comparação lado a lado em Currículos.
- Fila diária (`docs/spec/features/pipeline-diario.md`): `POST /api/pipeline/plan` monta até `DAILY_APPLY_TARGET` (30) candidaturas com as vagas mais compatíveis ainda não tratadas; `GET /api/pipeline/today` com meta/aplicadas/restantes; seção "Fila de hoje" em Candidaturas com abrir vaga, preparar currículo, gerar carta e "Candidatei-me" (o envio é sempre do usuário). `TZ` do backend em `America/Sao_Paulo`.
- Cliente Ollama (`backend/src/lib/ollama.ts`): `OLLAMA_URL`, `OLLAMA_MODEL`, `num_ctx` 8192, `keep_alive`, `format: json`; compose e `.env.example` com `OLLAMA_*`, `DAILY_APPLY_TARGET`, `SOURCES`, chaves Adzuna/Jooble, `SCRAPER_POLL_SECONDS`.
- Montar currículo (`docs/spec/features/montar-curriculo.md`): assistente em 5 passos (`/montar-curriculo`) que grava `Profile.experiences`/`education` estruturados (zod, sem mudança de schema), gera o currículo-base em texto (`renderBaseResume`) usado por matching, ATS e currículos por vaga, rascunho em `localStorage`, `POST /api/profile/extract` (Ollama propõe a estrutura a partir de "me fala sobre você"; sem IA devolve só termos detectados) e `GET /api/profile/export?format=txt`. `PUT /api/profile` aceita campos nulos sem apagar o que está salvo.
- Buscar com base no meu currículo (`docs/spec/features/busca-pelo-curriculo.md`): botão em Explorar vagas que chama `POST /api/searches/from-profile` e cria até 3 buscas determinísticas (cargo do headline, cargo + 2 skills confirmadas mais citadas, senioridade só se explícita) já marcadas para execução imediata; ordenação padrão por compatibilidade quando há perfil; recompute de matches ao chegar vaga nova via SSE.
- Pesquisa ATS: `docs/research/ats.md` (como Greenhouse, Workday, Gupy e outros parseiam; rejeição automática vem de perguntas eliminatórias, não do texto; busca literal de recrutadores; regras para pt-BR e Gupy; rubrica 0–100 proposta e top 10 de melhorias para o checklist).
- Pesquisa: `docs/research/candidaturas-30-por-dia.md` (APIs oficiais e termos de uso de LinkedIn, Indeed, Adzuna, Jooble, Remotive, Greenhouse/Lever/Workable; fluxos semiautomáticos com consentimento; modelos e prompts para Ollama; limite diário e anti-spam; SSE vs Socket.IO).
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
- `resume-template.ts`: competências não aparecem duas vezes no currículo por vaga.
- `backend/src/lib/matching.ts`: regex de escape com classe de caracteres não fechada quebrava o `next build`.
- `frontend/src/components/shell.tsx`: tema gravado no `localStorage` como boolean em vez de `dark`/`light`.
- Não aplicável.

### Removido
- Não aplicável.

### Segurança
- Definidas diretrizes iniciais de proteção de currículos, autorização e coleta responsável.
