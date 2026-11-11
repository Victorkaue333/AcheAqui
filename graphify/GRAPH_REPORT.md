# Graph Report - AcheAqui  (2026-11-11)

## Corpus Check
- 43 files · ~16,047 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 860 nodes · 1949 edges · 48 communities (42 shown, 6 thin omitted)
- Extraction: 67% EXTRACTED · 33% INFERRED · 0% AMBIGUOUS · INFERRED: 647 edges (avg confidence: 0.86)
- Token cost: 104,337 input · 0 output

## Community Hubs (Navigation)
- Endpoints de vagas e candidaturas
- Deploy, ambiente e padrões de código
- Contrato e convenções da API
- Rotas do backend (MVP)
- Frontend e componentes de UI
- Identidade visual (assets)
- Buscas, dashboard e health
- Páginas do frontend
- CLAUDE.md e guardrails de commit
- Processo de feature e changelog
- Grafo e leituras obrigatórias
- tsconfig do backend
- Proxy front-back e BFF
- tsconfig do frontend
- Currículos (resumes)
- Dependências do backend
- Guia por área e segredos
- Dependências do frontend
- Rodar o projeto (scripts npm)
- Serviço Postgres no Compose
- Coletor Python (worker.py)
- Coleta sem contornar proteções
- Consentimento e ADRs
- Stack, BullMQ e dados
- docker-compose.yml
- IA opcional e matching
- Vagas, deduplicação e MVP
- package.json da raiz
- Operação Docker Compose
- Pipeline de jobs do worker
- devDependencies do backend
- Scripts do backend
- Estado do MVP e coletor JobSpy
- Build das imagens Docker
- Serviços backend no Compose
- Tailwind e PostCSS
- Ambiente e storage local
- Variáveis de ambiente do Compose
- next.config
- Scripts do frontend
- docker-compose.override.yml
- @types/node
- @types/react-dom

## God Nodes (most connected - your core abstractions)
1. `guard()` - 27 edges
2. `CLAUDE.md — Ache Aqui` - 26 edges
3. `[Não publicado]` - 25 edges
4. `fail()` - 25 edges
5. `Worker (apps/worker)` - 21 edges
6. `Web + BFF (apps/web)` - 20 edges
7. `FR-JOB-01 — Importar/coletar e normalizar vagas com origem e URL` - 20 edges
8. `Ache Aqui` - 19 edges
9. `spec/spec-driven-development.md (SDD)` - 19 edges
10. `Componentes` - 19 edges

## Surprising Connections (you probably didn't know these)
- `prisma@^6.9.0` --declares--> `Prisma`  [EXTRACTED]
  backend/package.json → docs/Code-Style.md
- `Desenvolvedor(a) em transição` --semantically_similar_to--> `Pessoa candidata`  [INFERRED] [semantically similar]
  docs/PRD.md → PROJECT_CONTEXT.md
- `Pessoa em busca de estágio` --semantically_similar_to--> `Pessoa candidata`  [INFERRED] [semantically similar]
  docs/PRD.md → PROJECT_CONTEXT.md
- `Visão` --semantically_similar_to--> `Proposta de valor`  [INFERRED] [semantically similar]
  docs/PRD.md → PROJECT_CONTEXT.md
- `Decisões abertas` --semantically_similar_to--> `Pendências`  [INFERRED] [semantically similar]
  docs/ARCHITECTURE.md → PROJECT_CONTEXT.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Cadeia de jobs do worker (search.run → source.collect → jobs.normalize → jobs.match)** — readme_search_run, readme_source_collect, readme_jobs_normalize, readme_jobs_match, readme_worker, readme_redis, readme_coletor [EXTRACTED 1.00]
- **Diferenciais inegociáveis do Ache Aqui** — readme_self_hosted_sem_saas_obrigatório, readme_nenhum_fato_inventado, readme_consentimento_por_candidatura, readme_sem_contornar_proteções, readme_isolamento_por_usuário, readme_matching_determinístico_e_explicável, readme_origem_verificável [EXTRACTED 1.00]
- **Pipeline de jobs de busca (search.run → source.collect → jobs.normalize → jobs.match)** — docs_architecture_search_run, docs_architecture_source_collect, docs_architecture_jobs_normalize, docs_architecture_jobs_match, docs_architecture_worker_typescript, docs_architecture_coletor_python_isolado, docs_architecture_redis_bullmq [EXTRACTED 1.00]
- **Autorização e isolamento por usuário no servidor** — docs_code_style_backend_next_js, docs_code_style_route_handler_fino, docs_security_guide_autenticação_e_autorização, docs_security_guide_banco_e_storage, docs_security_guide_checklist_de_pr, docs_templates_feature_readme_testes, docs_templates_feature_readme_segurança_e_privacidade [INFERRED 0.85]
- **Controle humano sobre candidaturas (sem envio autônomo)** — docs_decisions_adr_07, docs_spec_spec_driven_development_con_03, docs_spec_spec_driven_development_rb_05, docs_spec_spec_driven_development_rb_09, docs_prd_fr_app_01, docs_prd_fr_auto_01, docs_spec_spec_driven_development_ac_08, docs_prd_fora_de_escopo_p0 [INFERRED 0.85]
- **IA opcional e degradação graciosa** — docs_environment_ai_provider, docs_environment_ollama_base_url, docs_environment_ollama_model, docs_deploy_ollama, docs_deploy_checklist, docs_code_style_testes, docs_templates_feature_readme_fluxos_alternativos, docs_security_guide_ia_e_fontes_externas [INFERRED 0.85]
- **Isolamento de dados por usuário** — docs_database_isolamento_por_userid, docs_spec_spec_driven_development_rb_06, docs_prd_nfr_02, docs_spec_spec_driven_development_ac_07, docs_spec_spec_driven_development_candidate, docs_database_rls [INFERRED 0.85]
- **Segredos e PII fora de logs e do cliente** — docs_environment_regras, docs_environment_next_public, docs_environment_log_level, docs_security_guide_segredos, docs_security_guide_logs_e_privacidade, docs_deploy_checklist, docs_code_style_python, docs_code_style_worker [INFERRED 0.85]
- **Fluxo de execução via scripts npm e Docker Compose** — claude_rodar_o_projeto, claude_env_na_raiz, package_scripts_docker_up, docker_docker_compose, claude_profile_worker, claude_proxy_api [INFERRED 0.85]

## Communities (48 total, 6 thin omitted)

### Community 0 - "Endpoints de vagas e candidaturas"
Cohesion: 0.07
Nodes (69): GET/POST /api/v1/applications, PATCH /api/v1/applications/{id}, GET /api/v1/jobs, GET /api/v1/jobs/{id}, GET /api/v1/jobs/{id}/match, POST/DELETE /api/v1/jobs/{id}/save, GET/PATCH /api/v1/profile, Adaptadores por fonte (capability flags) (+61 more)

### Community 1 - "Deploy, ambiente e padrões de código"
Cohesion: 0.06
Nodes (59): Code Style, Conventional Commits, Prisma, stdout JSONL, Ambientes, Checklist, collector, DEPLOY (+51 more)

### Community 2 - "Contrato e convenções da API"
Cohesion: 0.05
Nodes (60): GET/PATCH /api/v1/settings, Contrato HTTP /api/v1, Convenções da API, Códigos de status HTTP, Envelope de resposta, Camada apps/web/src/app, Camada apps/web/src/features, Camada apps/web/src/server/modules (+52 more)

### Community 3 - "Rotas do backend (MVP)"
Cohesion: 0.08
Nodes (40): GET(), job, POST(), schema, GET(), input, POST(), GET() (+32 more)

### Community 4 - "Frontend e componentes de UI"
Cohesion: 0.06
Nodes (50): Server Components, Zod, ApplicationKanban, AppShell, Assets, --background, --border, --brand (+42 more)

### Community 5 - "Identidade visual (assets)"
Cohesion: 0.11
Nodes (35): apps/web/public/brand/, dashboard-tema-claro.webp, dashboard-tema-escuro.webp, exploracao-de-icones.webp, Formato SVG (vetor), Formato WebP (raster), guia-de-marca.webp, icons/ (+27 more)

### Community 6 - "Buscas, dashboard e health"
Cohesion: 0.15
Nodes (27): GET /api/v1/dashboard/summary, GET /api/v1/health, GET/POST /api/v1/searches, GET/PATCH/DELETE /api/v1/searches/{id}, POST/GET /api/v1/searches/{id}/runs, Exemplo de criação de busca, Modelo de jobs, Módulo observability (+19 more)

### Community 7 - "Páginas do frontend"
Cohesion: 0.15
Nodes (17): lucide-react@^0.468.0, Buscas(), remove(), submit(), Search, Dashboard(), Stats, blank (+9 more)

### Community 8 - "CLAUDE.md e guardrails de commit"
Cohesion: 0.15
Nodes (7): Ao finalizar, CLAUDE.md — Ache Aqui, Modelos de IA (Claude Code) — obrigatório, Pendência: licença e titular do projeto, Ache Aqui, Estrutura real do repositório, Versões cobertas

### Community 9 - "Processo de feature e changelog"
Cohesion: 0.15
Nodes (18): Processo de feature, Área: nova funcionalidade (template de feature, PRD, SDD), Keep a Changelog, SemVer, spec/spec-driven-development.md (SDD), templates/feature/README.md, Estrutura planejada (monorepo pnpm), Pendência: critério mensurável de qualidade do matching (+10 more)

### Community 10 - "Grafo e leituras obrigatórias"
Cohesion: 0.28
Nodes (18): Grafo de conhecimento (graphify) — obrigatório, Leia antes de alterar, [Não publicado], API.md, ARCHITECTURE.md, DATABASE.md, DEPLOY.md, DESIGN.md (+10 more)

### Community 11 - "tsconfig do backend"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "Proxy front-back e BFF"
Cohesion: 0.15
Nodes (12): Frontend fala com backend via /api/proxy/*, Mapa futuro, Code-Style.md, ADR-01 (Web + BFF Next.js), Browser, Envelope de resposta /api/v1, Módulos de domínio (src/server/modules), Next.js App Router (+4 more)

### Community 13 - "tsconfig do frontend"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 14 - "Currículos (resumes)"
Cohesion: 0.27
Nodes (15): POST/GET /api/v1/resumes, POST /api/v1/resumes/{id}/confirm, POST /api/v1/resumes/{id}/extract, Evolução da API, Módulo resumes, Entidade Resume, Entidade ResumeFact, FR-AUTO-02 — Confirmar resultado do envio por evidência (+7 more)

### Community 15 - "Dependências do backend"
Cohesion: 0.19
Nodes (13): dependencies, next@^15.3.0, @prisma/client@^6.9.0, react@^19.0.0, react-dom@^19.0.0, zod@^3.24.0, next, react (+5 more)

### Community 16 - "Guia por área e segredos"
Cohesion: 0.18
Nodes (12): Guia por área (alteração → leitura), Área: API (API.md, Security-Guide.md), Área: banco (DATABASE.md), Área: coletor (ARCHITECTURE.md, SDD coleta), Área: UI (DESIGN.md, Code-Style.md), Security-Guide.md, Auth.js (proposta), FR-AUTH-01 login e sessão segura (+4 more)

### Community 17 - "Dependências do frontend"
Cohesion: 0.21
Nodes (12): react-dom, dependencies, next@^15.3.0, react@^19.0.0, react-dom@^19.0.0, zod@^3.24.0, next, react (+4 more)

### Community 18 - "Rodar o projeto (scripts npm)"
Cohesion: 0.24
Nodes (12): Rodar o projeto, scripts, build, db:generate, db:migrate, dev, docker:db, docker:down (+4 more)

### Community 19 - "Serviço Postgres no Compose"
Cohesion: 0.15
Nodes (13): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, interval, retries, test, timeout, environment (+5 more)

### Community 20 - "Coletor Python (worker.py)"
Cohesion: 0.22
Nodes (3): call(), collect(), main()

### Community 21 - "Coleta sem contornar proteções"
Cohesion: 0.23
Nodes (7): ADR-09 (Coleta sem contornar proteções), Fontes autorizadas, Pendência: fontes de vagas autorizadas prioritárias, limites e concorrência por fonte, Conteúdo do reporte, Fora de escopo da política (sistemas externos de recrutamento), Pendência: canal privado de reporte e prazos de divulgação coordenada, Processo de divulgação coordenada

### Community 22 - "Consentimento e ADRs"
Cohesion: 0.22
Nodes (6): DECISIONS.md, ADR-07 (Segurança e consentimento), FR-APP-01 registrar candidatura manual e atualizar status, FR-AUTO-01 preencher formulários com revisão e autorização por operação, FR-AUTO-02 confirmar resultado do envio por evidência, P2

### Community 23 - "Stack, BullMQ e dados"
Cohesion: 0.38
Nodes (10): Stack e limites, ADR-02 (Worker BullMQ), ADR-04 (Dados PostgreSQL + Prisma), BullMQ, Dados (PostgreSQL + Prisma, Redis, storage privado, Ollama opcional), Entidades Job, SearchJob, JobMatch, SearchRun e TaskExecution, PostgreSQL, Prisma (+2 more)

### Community 24 - "docker-compose.yml"
Cohesion: 0.20
Nodes (9): command, depends_on, image, ports, restart, services, frontend, volumes (+1 more)

### Community 25 - "IA opcional e matching"
Cohesion: 0.22
Nodes (8): ADR-06 (IA opcional), FR-AI-01 provedor de IA local/opcional com fallback sem IA, FR-CV-02 currículo adaptado só com fatos verificados, FR-CV-03 editar, aprovar e exportar documento, FR-MATCH-01 score determinístico com justificativa, FR-SET-01 fontes, periodicidade e privacidade, IA opcional (AI_PROVIDER), P1

### Community 26 - "Vagas, deduplicação e MVP"
Cohesion: 0.22
Nodes (9): Deduplicação de vagas, Definição de pronto do MVP, FR-JOB-01 coletar/importar e normalizar vagas com origem e URL, FR-JOB-02 deduplicar por fonte/ID e URL canônica, FR-JOB-03 filtrar, ordenar, visualizar e ignorar vagas, FR-PROF-01 perfil profissional, FR-SAVE-01 salvar e remover vagas, FR-SRCH-01 CRUD de buscas (cargo, local, modalidade, senioridade, termos, frequência) (+1 more)

### Community 27 - "package.json da raiz"
Cohesion: 0.25
Nodes (8): devDependencies, concurrently@^9.1.2, typescript@^5.7.3, name, packageManager, private, workspaces, concurrently

### Community 28 - "Operação Docker Compose"
Cohesion: 0.22
Nodes (7): ADR-05 (Operação Docker Compose self-hosted), Docker Compose, Fora de escopo no P0, Ollama, Operação (Docker Compose self-hosted), Pré-requisitos previstos, Python 3.12+

### Community 29 - "Pipeline de jobs do worker"
Cohesion: 0.28
Nodes (8): Contrato JSONL worker ↔ coletor, Estados de execução (queued/running/partial/succeeded/failed/cancelled), Fluxo de uma busca ponta a ponta, FR-SRCH-02 execução manual e agendada com histórico, jobs.match, jobs.normalize, search.run, source.collect

### Community 30 - "devDependencies do backend"
Cohesion: 0.25
Nodes (8): devDependencies, prisma@^6.9.0, @types/react@^19.0.0, typescript@^5.7.3, @types/react, @types/react@^19.0.0, typescript@^5.7.3, typescript

### Community 31 - "Scripts do backend"
Cohesion: 0.25
Nodes (8): scripts, build, db:deploy, db:generate, db:migrate, dev, start, typecheck

### Community 32 - "Estado do MVP e coletor JobSpy"
Cohesion: 0.32
Nodes (6): Identidade e estado — MVP executável, Coletor Python atrás do profile worker (COMPOSE_PROFILES=worker), python-jobspy >=1.1,<2, ADR-03 (Coletor Python), Coletor (services/collector), Ordem de entrega (seis janelas com gates)

### Community 33 - "Build das imagens Docker"
Cohesion: 0.29
Nodes (8): build, context, dockerfile, worker, build, depends_on, profiles, restart

### Community 34 - "Serviços backend no Compose"
Cohesion: 0.25
Nodes (8): command, depends_on, expose, image, restart, postgres, condition, backend

### Community 35 - "Tailwind e PostCSS"
Cohesion: 0.25
Nodes (7): devDependencies, autoprefixer@^10.4.20, postcss@^8.4.49, tailwindcss@^3.4.17, autoprefixer, postcss, tailwindcss

### Community 36 - "Ambiente e storage local"
Cohesion: 0.38
Nodes (7): .env na raiz com POSTGRES_PASSWORD e API_TOKEN, Área: deploy/env (DEPLOY.md, ENVIRONMENT.md), ENVIRONMENT.md, FR-CV-01 importar PDF/DOCX, extrair e revisar fatos, Setup local (runbook previsto), Storage privado local (STORAGE_DIR), Variáveis de ambiente

### Community 37 - "Variáveis de ambiente do Compose"
Cohesion: 0.40
Nodes (6): environment, API_TOKEN, BACKEND_INTERNAL_URL, DATABASE_URL, environment, environment

### Community 39 - "Scripts do frontend"
Cohesion: 0.40
Nodes (5): scripts, build, dev, start, typecheck

### Community 40 - "docker-compose.override.yml"
Cohesion: 0.50
Nodes (3): ports, services, postgres

### Community 41 - "@types/node"
Cohesion: 0.67
Nodes (3): @types/node@^22.0.0, @types/node, @types/node@^22.0.0

### Community 42 - "@types/react-dom"
Cohesion: 0.67
Nodes (3): @types/react-dom@^19.0.0, @types/react-dom, @types/react-dom@^19.0.0

## Ambiguous Edges - Review These
- `logo-horizontal-laranja-branco (.svg · .webp)` → `logo-horizontal-negativo.svg`  [AMBIGUOUS]
  assets/README.md · relation: references
- `Estágio de especificação (SDD 0.1, aguardando homologação)` → `Identidade e estado — MVP executável`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to
- `Identidade e estado — MVP executável` → `Stack e limites`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to

## Knowledge Gaps
- **36 isolated node(s):** `Conventional Commits`, `stdout JSONL`, `RPO/RTO`, `TZ`, `LGPD` (+31 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 174 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `typescript` connect `devDependencies do backend` to `Dependências do frontend`, `package.json da raiz`, `Dependências do backend`?**
  _High betweenness centrality (0.231) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `[Não publicado]` (e.g. with `Estágio de especificação (SDD 0.1, aguardando homologação)` and `Segurança (stack-alvo, ADR-07)`) actually correct?**
  _`[Não publicado]` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Conventional Commits`, `stdout JSONL`, `RPO/RTO` to the rest of the system?**
  _36 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Endpoints de vagas e candidaturas` be split into smaller, more focused modules?**
  _Cohesion score 0.06729356450191008 - nodes in this community are weakly interconnected._
- **Why does `Prisma` connect `Deploy, ambiente e padrões de código` to `Frontend e componentes de UI`, `devDependencies do backend`, `Dependências do backend`?**
  _High betweenness centrality (0.165) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `logo-horizontal-laranja-branco (.svg · .webp)` and `logo-horizontal-negativo.svg`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._
- **What is the exact relationship between `Estágio de especificação (SDD 0.1, aguardando homologação)` and `Identidade e estado — MVP executável`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._