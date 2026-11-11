# Graph Report - AcheAqui  (2026-11-11)

## Corpus Check
- 61 files · ~16,612 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 868 nodes · 2045 edges · 50 communities (42 shown, 8 thin omitted)
- Extraction: 63% EXTRACTED · 37% INFERRED · 1% AMBIGUOUS · INFERRED: 748 edges (avg confidence: 0.86)
- Token cost: 165,464 input · 0 output

## Community Hubs (Navigation)
- Identidade visual e dashboard
- CLAUDE.md, README e changelog
- Vagas, matching e critérios do MVP
- Rotas do backend (MVP)
- Design system e telas
- Visão, NFRs e pendências
- Buscas, jobs e métricas
- Currículo, IA e aprovação humana
- Candidaturas e vagas salvas
- Variáveis de ambiente e worker
- tsconfig do backend
- Stack, coletor e contrato JSONL
- Guia de segurança
- Template de feature e testes
- tsconfig do frontend
- devDependencies
- Dependências do backend
- Rodar o projeto (Docker e scripts)
- Padrões de código
- Deploy e ambientes
- Dependências do frontend
- Coletor Python (worker.py)
- Isolamento e privacidade de dados
- Next.js UI + BFF e módulos
- Arquitetura worker e coletor (ADRs)
- package.json da raiz
- Docker Compose e rede
- Contrato HTTP /api/v1
- Serviço postgres (compose)
- Scripts do backend
- Serviço worker (compose)
- Serviço backend (compose)
- Autenticação (FR-AUTH)
- Variáveis de ambiente (compose)
- Serviço frontend (compose)
- PostgreSQL / Prisma
- next.config
- Healthcheck (compose)
- Monorepo pnpm planejado
- Configurações (FR-SET)
- Scripts do frontend
- docker-compose.override.yml
- Tailwind CSS
- Volume postgres_data
- requirements.txt do coletor

## God Nodes (most connected - your core abstractions)
1. `guard()` - 28 edges
2. `fail()` - 25 edges
3. `CLAUDE.md — Ache Aqui` - 24 edges
4. `MVP executável (backend/, frontend/, python/worker.py, database/)` - 23 edges
5. `FR-JOB-01 — Importar/coletar e normalizar vagas com origem e URL` - 21 edges
6. `FR-JOB-02 — Deduplicar por fonte/ID e URL canônica` - 19 edges
7. `ENVIRONMENT` - 19 edges
8. `Componentes` - 19 edges
9. `[Não publicado]` - 19 edges
10. `Dashboard alinhado às telas de assets/telas/` - 19 edges

## Surprising Connections (you probably didn't know these)
- `Pipeline de deploy proposto` --semantically_similar_to--> `Pipeline proposto`  [INFERRED] [semantically similar]
  README.md → docs/DEPLOY.md
- `Dashboard alinhado às telas de assets/telas/` --references--> `Match`  [INFERRED]
  docs/CHANGELOG.md → frontend/src/app/dashboard/page.tsx
- `Dashboard alinhado às telas de assets/telas/` --references--> `SearchItem`  [INFERRED]
  docs/CHANGELOG.md → frontend/src/app/dashboard/page.tsx
- `Dashboard alinhado às telas de assets/telas/` --references--> `Stats`  [INFERRED]
  docs/CHANGELOG.md → frontend/src/app/dashboard/page.tsx
- `Contrato JSONL worker ↔ coletor` --conceptually_related_to--> `collect()`  [INFERRED]
  README.md → python/worker.py

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Pipeline de jobs de busca (search.run → source.collect → jobs.normalize → jobs.match)** — docs_architecture_search_run, docs_architecture_source_collect, docs_architecture_jobs_normalize, docs_architecture_jobs_match, docs_architecture_worker_typescript, docs_architecture_coletor_python_isolado, docs_architecture_redis_bullmq [EXTRACTED 1.00]
- **Autorização e isolamento por usuário no servidor** — docs_code_style_backend_next_js, docs_code_style_route_handler_fino, docs_security_guide_autenticação_e_autorização, docs_security_guide_banco_e_storage, docs_security_guide_checklist_de_pr, docs_templates_feature_readme_testes, docs_templates_feature_readme_segurança_e_privacidade [INFERRED 0.85]
- **Fluxo de execução via scripts npm e Docker Compose** — claude_rodar_o_projeto, claude_env_na_raiz, package_scripts_docker_up, docker_docker_compose, claude_profile_worker, claude_proxy_api [INFERRED 0.85]
- **Controle humano sobre candidaturas (sem envio autônomo)** — docs_decisions_adr_07, docs_spec_spec_driven_development_con_03, docs_spec_spec_driven_development_rb_05, docs_spec_spec_driven_development_rb_09, docs_prd_fr_app_01, docs_prd_fr_auto_01, docs_spec_spec_driven_development_ac_08, docs_prd_fora_de_escopo_p0 [INFERRED 0.85]
- **IA opcional e degradação graciosa** — docs_environment_ai_provider, docs_environment_ollama_base_url, docs_environment_ollama_model, docs_deploy_ollama, docs_deploy_checklist, docs_code_style_testes, docs_templates_feature_readme_fluxos_alternativos, docs_security_guide_ia_e_fontes_externas [INFERRED 0.85]
- **Isolamento de dados por usuário** — docs_database_isolamento_por_userid, docs_spec_spec_driven_development_rb_06, docs_prd_nfr_02, docs_spec_spec_driven_development_ac_07, docs_spec_spec_driven_development_candidate, docs_database_rls [INFERRED 0.85]
- **Segredos e PII fora de logs e do cliente** — docs_environment_regras, docs_environment_next_public, docs_environment_log_level, docs_security_guide_segredos, docs_security_guide_logs_e_privacidade, docs_deploy_checklist, docs_code_style_python, docs_code_style_worker [INFERRED 0.85]
- **Cadeia de jobs do worker (search.run → source.collect → jobs.normalize → jobs.match)** — docs_architecture_search_run, docs_architecture_source_collect, docs_architecture_jobs_normalize, docs_architecture_jobs_match, readme_worker [EXTRACTED 1.00]
- **Diferenciais inegociáveis** — readme_self_hosted_sem_saas_obrigatório, readme_nenhum_fato_inventado, readme_consentimento_por_candidatura, readme_sem_contornar_proteções, readme_isolamento_por_usuário, readme_matching_determinístico_e_explicável, readme_origem_verificável [EXTRACTED 1.00]
- **Dashboard com métricas reais (frontend → proxy → stats)** — docs_changelog_dashboard_alinhado_às_telas, frontend_src_app_dashboard_page_dashboard, frontend_src_app_api_proxy_path_route_proxy, backend_src_app_api_stats_route_get [INFERRED 0.85]

## Communities (50 total, 8 thin omitted)

### Community 0 - "Identidade visual e dashboard"
Cohesion: 0.05
Nodes (66): apps/web/public/brand/, dashboard-tema-claro.webp, dashboard-tema-escuro.webp, exploracao-de-icones.webp, Formato SVG (vetor), Formato WebP (raster), guia-de-marca.webp, icons/ (+58 more)

### Community 1 - "CLAUDE.md, README e changelog"
Cohesion: 0.06
Nodes (51): Ao finalizar, CLAUDE.md — Ache Aqui, Grafo de conhecimento (graphify) — obrigatório, Identidade e estado — MVP executável, Leia antes de alterar, Modelos de IA (Claude Code) — obrigatório, Processo de feature, Guia por área (alteração → leitura) (+43 more)

### Community 2 - "Vagas, matching e critérios do MVP"
Cohesion: 0.07
Nodes (54): GET /api/v1/jobs, GET /api/v1/jobs/{id}, GET /api/v1/jobs/{id}/match, GET/PATCH /api/v1/profile, Adaptadores por fonte (capability flags), Fontes permitidas, IA opcional (Ollama / provider), Módulo jobs (+46 more)

### Community 3 - "Rotas do backend (MVP)"
Cohesion: 0.10
Nodes (39): GET(), job, POST(), schema, GET(), input, POST(), GET() (+31 more)

### Community 4 - "Design system e telas"
Cohesion: 0.07
Nodes (48): DESIGN.md §11 aponta para assets/; INDEX.md lista mapa e identidade, Server Components, ApplicationKanban, AppShell, Assets, --background, --border, --brand (+40 more)

### Community 5 - "Visão, NFRs e pendências"
Cohesion: 0.07
Nodes (38): Decisões abertas, PRD, SDD, arquitetura, API proposta, modelo de dados e design system, RPO/RTO, Desenvolvedor(a) em transição, NFR-01 — Self-hosted via Docker Compose; sem dependência obrigatória de SaaS pago, NFR-03 — API de leitura simples p95 ≤ 500 ms em ambiente de teste definido posteriormente, NFR-04 — Interface responsiva ≥ 360 px; WCAG 2.2 AA como alvo, NFR-08 — Backup e restauração documentados e testados antes de produção (+30 more)

### Community 6 - "Buscas, jobs e métricas"
Cohesion: 0.12
Nodes (32): mockup-app-moderno.webp, mockup-app-tema-escuro.webp, GET /api/v1/dashboard/summary, GET/POST /api/v1/searches, GET/PATCH/DELETE /api/v1/searches/{id}, POST/GET /api/v1/searches/{id}/runs, Exemplo de criação de busca, Modelo de jobs (+24 more)

### Community 7 - "Currículo, IA e aprovação humana"
Cohesion: 0.12
Nodes (25): POST/GET /api/v1/resumes, POST /api/v1/resumes/{id}/confirm, POST /api/v1/resumes/{id}/extract, Evolução da API, Módulo resumes, Entidade Resume, Entidade ResumeFact, FR-AUTO-01 — Preencher formulários com revisão e autorização (+17 more)

### Community 8 - "Candidaturas e vagas salvas"
Cohesion: 0.16
Nodes (23): GET/POST /api/v1/applications, PATCH /api/v1/applications/{id}, POST/DELETE /api/v1/jobs/{id}/save, Módulo applications, Módulo saved-jobs, Entidade Application, Entidade ApplicationEvent, Entidade SavedJob (+15 more)

### Community 9 - "Variáveis de ambiente e worker"
Cohesion: 0.23
Nodes (21): Instalação, Ollama, web, worker, AI_PROVIDER, APP_BASE_URL, Auth.js, AUTH_SECRET (+13 more)

### Community 10 - "tsconfig do backend"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 11 - "Stack, coletor e contrato JSONL"
Cohesion: 0.15
Nodes (17): .env na raiz com POSTGRES_PASSWORD e API_TOKEN, Stack e limites, stdout JSONL, ADR-02 (Worker BullMQ), ADR-03 (Coletor Python), ADR-04 (Dados PostgreSQL + Prisma), BullMQ, Coletor (services/collector) (+9 more)

### Community 12 - "Guia de segurança"
Cohesion: 0.22
Nodes (10): LOG_LEVEL, NEXT_PUBLIC_*, Checklist de PR, LGPD, O que protegemos, Riscos abertos, Security Guide, SSRF (+2 more)

### Community 13 - "Template de feature e testes"
Cohesion: 0.13
Nodes (14): Prompt injection, Contratos, docs/spec/features, Fluxo principal, Fluxos alternativos, Fora de escopo e pendências, Given/When/Then, Identificação (+6 more)

### Community 14 - "tsconfig do frontend"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 15 - "devDependencies"
Cohesion: 0.13
Nodes (17): devDependencies, prisma@^6.9.0, @types/node@^22.0.0, @types/react@^19.0.0, @types/react-dom@^19.0.0, @types/node, @types/react, @types/react-dom (+9 more)

### Community 16 - "Dependências do backend"
Cohesion: 0.17
Nodes (15): dependencies, next@^15.3.0, @prisma/client@^6.9.0, react@^19.0.0, react-dom@^19.0.0, zod@^3.24.0, next, react (+7 more)

### Community 17 - "Rodar o projeto (Docker e scripts)"
Cohesion: 0.25
Nodes (14): Coletor Python atrás do profile worker (COMPOSE_PROFILES=worker), Rodar o projeto, Docker em docker/ (Dockerfile, worker.Dockerfile, compose e override), scripts, build, db:generate, db:migrate, dev (+6 more)

### Community 18 - "Padrões de código"
Cohesion: 0.19
Nodes (5): Code Style, Conventional Commits, Prisma, Zod, Zod

### Community 19 - "Deploy e ambientes"
Cohesion: 0.26
Nodes (10): GET /api/v1/health, Ambientes, Checklist, DEPLOY, Local, Produção, Staging, Ambientes (+2 more)

### Community 20 - "Dependências do frontend"
Cohesion: 0.21
Nodes (12): dependencies, lucide-react@^0.468.0, next@^15.3.0, react@^19.0.0, zod@^3.24.0, next, react, zod (+4 more)

### Community 21 - "Coletor Python (worker.py)"
Cohesion: 0.22
Nodes (3): call(), collect(), main()

### Community 22 - "Isolamento e privacidade de dados"
Cohesion: 0.32
Nodes (5): Storage privado local, NFR-02 — Dados e arquivos privados com autorização server-side, AC-07 — usuário B → acessar recurso de A → acesso negado sem dados, §12 Segurança e privacidade, Storage privado local (STORAGE_DIR)

### Community 23 - "Next.js UI + BFF e módulos"
Cohesion: 0.29
Nodes (9): Camada apps/web/src/app, Camada apps/web/src/features, Camada apps/web/src/server/modules, Browser, Next.js UI + BFF, ADR-01 (Web + BFF Next.js), Módulos de domínio (src/server/modules), Next.js App Router (+1 more)

### Community 24 - "Arquitetura worker e coletor (ADRs)"
Cohesion: 0.41
Nodes (8): Camada apps/worker, Coletor Python isolado, Redis / BullMQ, Camada services/collector, Visão geral da arquitetura, Worker TypeScript, Registro de ADRs, §11 Arquitetura

### Community 25 - "package.json da raiz"
Cohesion: 0.22
Nodes (10): typescript@^5.7.3, devDependencies, concurrently@^9.1.2, typescript@^5.7.3, typescript, name, packageManager, private (+2 more)

### Community 26 - "Docker Compose e rede"
Cohesion: 0.27
Nodes (7): collector, Docker Compose, postgres, Proxy HTTPS, redis, Operação (Docker Compose self-hosted), Pipeline de deploy proposto

### Community 27 - "Contrato HTTP /api/v1"
Cohesion: 0.33
Nodes (7): Frontend fala com backend via /api/proxy/*, Contrato HTTP /api/v1, Convenções da API, Códigos de status HTTP, Envelope de resposta, §7 Catálogo HTTP, Envelope de resposta /api/v1

### Community 28 - "Serviço postgres (compose)"
Cohesion: 0.22
Nodes (9): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, environment, image, restart, volumes, services (+1 more)

### Community 29 - "Scripts do backend"
Cohesion: 0.25
Nodes (8): scripts, build, db:deploy, db:generate, db:migrate, dev, start, typecheck

### Community 30 - "Serviço worker (compose)"
Cohesion: 0.29
Nodes (8): build, context, dockerfile, worker, build, depends_on, profiles, restart

### Community 31 - "Serviço backend (compose)"
Cohesion: 0.25
Nodes (8): command, depends_on, expose, image, restart, postgres, condition, backend

### Community 32 - "Autenticação (FR-AUTH)"
Cohesion: 0.52
Nodes (7): Módulo auth, Auth.js (proposta), Entidade User, FR-AUTH-01 — Login e sessão segura na instalação, §3.1 Acesso (FR-AUTH-01), UI-01 Login (/login), Pendência: estratégia final de autenticação (Auth.js versus login local; mecanismo em User)

### Community 33 - "Variáveis de ambiente (compose)"
Cohesion: 0.40
Nodes (6): environment, API_TOKEN, BACKEND_INTERNAL_URL, DATABASE_URL, environment, environment

### Community 34 - "Serviço frontend (compose)"
Cohesion: 0.33
Nodes (6): command, depends_on, image, ports, restart, frontend

### Community 35 - "PostgreSQL / Prisma"
Cohesion: 0.60
Nodes (4): PostgreSQL / Prisma, Camada prisma, Modelo lógico de dados, prisma/schema.prisma

### Community 37 - "Healthcheck (compose)"
Cohesion: 0.40
Nodes (5): interval, retries, test, timeout, healthcheck

### Community 38 - "Monorepo pnpm planejado"
Cohesion: 0.50
Nodes (5): Mapa futuro, Monorepo pnpm, Camada packages/contracts, Estrutura planejada (monorepo pnpm), packages/contracts

### Community 39 - "Configurações (FR-SET)"
Cohesion: 0.70
Nodes (5): GET/PATCH /api/v1/settings, Módulo settings, Entidade AppSetting, FR-SET-01 — Configurar fontes, periodicidade e privacidade, UI-10 Configurações (/configuracoes)

### Community 40 - "Scripts do frontend"
Cohesion: 0.40
Nodes (5): scripts, build, dev, start, typecheck

### Community 41 - "docker-compose.override.yml"
Cohesion: 0.50
Nodes (3): ports, services, postgres

### Community 42 - "Tailwind CSS"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, Tailwind CSS + shadcn/ui, tailwindcss

## Ambiguous Edges - Review These
- `build` → `Portões de qualidade previstos`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `typecheck` → `Portões de qualidade previstos`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `docker-compose.yml` → `Docker Compose`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `docker-compose.yml` → `Estrutura planejada (monorepo pnpm)`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `Rodar o projeto` → `Setup local (runbook previsto)`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `logo-horizontal-laranja-branco (.svg · .webp)` → `logo-horizontal-negativo.svg`  [AMBIGUOUS]
  assets/README.md · relation: references
- `Stack e limites` → `Identidade e estado — MVP executável`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to
- `Identidade e estado — MVP executável` → `Estágio de especificação (SDD 0.1, aguardando homologação)`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to
- `Mapa do projeto (graphify/)` → `.gitignore ignora só build e segredos; graphify/ versionado por inteiro`  [AMBIGUOUS]
  docs/CHANGELOG.md · relation: conceptually_related_to
- `SVGs provisórios dos logos` → `Identidade visual no frontend (logotipos, favicon, Inter, tokens)`  [AMBIGUOUS]
  docs/CHANGELOG.md · relation: conceptually_related_to
- `Pendência: pastas backend/, frontend/ e database/ vazias na raiz, fora do layout documentado` → `MVP executável (backend/, frontend/, python/worker.py, database/)`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to

## Knowledge Gaps
- **23 isolated node(s):** `Entidade Education`, `TZ`, `Given/When/Then`, `Problema e resultado esperado`, `Status da feature` (+18 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 153 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `MVP executável (backend/, frontend/, python/worker.py, database/)` connect `Rotas do backend (MVP)` to `Identidade visual e dashboard`, `CLAUDE.md, README e changelog`, `Visão, NFRs e pendências`, `Stack, coletor e contrato JSONL`, `requirements.txt do coletor`, `Coletor Python (worker.py)`, `Contrato HTTP /api/v1`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `MVP executável (backend/, frontend/, python/worker.py, database/)` (e.g. with `db.ts` and `guard()`) actually correct?**
  _`MVP executável (backend/, frontend/, python/worker.py, database/)` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Entidade Education`, `TZ`, `Given/When/Then` to the rest of the system?**
  _23 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Identidade visual e dashboard` be split into smaller, more focused modules?**
  _Cohesion score 0.051582278481012656 - nodes in this community are weakly interconnected._
- **Why does `[Não publicado]` connect `CLAUDE.md, README e changelog` to `Identidade visual e dashboard`, `Rotas do backend (MVP)`, `Design system e telas`, `Visão, NFRs e pendências`, `Rodar o projeto (Docker e scripts)`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `build` and `Portões de qualidade previstos`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `typecheck` and `Portões de qualidade previstos`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._