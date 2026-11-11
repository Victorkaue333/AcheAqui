# Graph Report - AcheAqui  (2026-11-09)

## Corpus Check
- 62 files · ~15,547 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 5, .prisma 2, .example 1)

## Summary
- 841 nodes · 1889 edges · 38 communities (31 shown, 7 thin omitted)
- Extraction: 67% EXTRACTED · 33% INFERRED · 0% AMBIGUOUS · INFERRED: 614 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b173c18f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- §4 Requisitos não funcionais
- Deploy, ambiente e padrões de código
- Governança e regras para agentes
- Design system e telas
- Coleta, vagas e matching
- Identidade visual (assets)
- Currículo, fatos verificados e automação
- ADR-08 — Design system tokenizado; branco puro no light e cinza neutro no dark
- Diferenciais e ADRs
- Pipeline de jobs do worker
- guard
- backend
- Roadmap do MVP (P0)
- Worker (apps/worker)
- Estrutura planejada do monorepo
- Zero invenção e roadmap P1
- Consentimento e automação P2
- Pré-requisitos e operação self-hosted
- DECISIONS.md
- backend/package.json
- frontend/package.json
- api
- Coletor Python isolado
- Ache Aqui
- compilerOptions
- compilerOptions
- NFR-02 — Dados e arquivos privados com autorização server-side
- package.json
- worker.py
- Modelo lógico de dados
- Entidade User
- backend/next.config.mjs
- services

## God Nodes (most connected - your core abstractions)
1. `guard()` - 27 edges
2. `fail()` - 25 edges
3. `[Não publicado]` - 25 edges
4. `Worker (apps/worker)` - 21 edges
5. `FR-JOB-01 — Importar/coletar e normalizar vagas com origem e URL` - 20 edges
6. `Web + BFF (apps/web)` - 19 edges
7. `spec/spec-driven-development.md (SDD)` - 19 edges
8. `Componentes` - 19 edges
9. `Ache Aqui` - 19 edges
10. `ENVIRONMENT` - 17 edges

## Surprising Connections (you probably didn't know these)
- `Desenvolvedor(a) em transição` --semantically_similar_to--> `Pessoa candidata`  [INFERRED] [semantically similar]
  docs/PRD.md → PROJECT_CONTEXT.md
- `Pessoa em busca de estágio` --semantically_similar_to--> `Pessoa candidata`  [INFERRED] [semantically similar]
  docs/PRD.md → PROJECT_CONTEXT.md
- `Visão` --semantically_similar_to--> `Proposta de valor`  [INFERRED] [semantically similar]
  docs/PRD.md → PROJECT_CONTEXT.md
- `Decisões abertas` --semantically_similar_to--> `Pendências`  [INFERRED] [semantically similar]
  docs/ARCHITECTURE.md → PROJECT_CONTEXT.md
- `§17 Pendências para homologação` --semantically_similar_to--> `Pendências`  [INFERRED] [semantically similar]
  docs/spec/spec-driven-development.md → PROJECT_CONTEXT.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Cadeia de jobs do worker (search.run → source.collect → jobs.normalize → jobs.match)** — readme_search_run, readme_source_collect, readme_jobs_normalize, readme_jobs_match, readme_worker, readme_redis, readme_coletor [EXTRACTED 1.00]
- **Diferenciais inegociáveis do Ache Aqui** — readme_self_hosted_sem_saas_obrigatório, readme_nenhum_fato_inventado, readme_consentimento_por_candidatura, readme_sem_contornar_proteções, readme_isolamento_por_usuário, readme_matching_determinístico_e_explicável, readme_origem_verificável [EXTRACTED 1.00]
- **Guardrails para agentes de IA (CLAUDE.md)** — claude_guardrail_1, claude_guardrail_2, claude_guardrail_3, claude_guardrail_4, claude_guardrail_5, claude_guardrail_6, claude_guardrail_7, claude_guardrail_8, claude_guardrail_9 [EXTRACTED 1.00]
- **Pipeline de jobs de busca (search.run → source.collect → jobs.normalize → jobs.match)** — docs_architecture_search_run, docs_architecture_source_collect, docs_architecture_jobs_normalize, docs_architecture_jobs_match, docs_architecture_worker_typescript, docs_architecture_coletor_python_isolado, docs_architecture_redis_bullmq [EXTRACTED 1.00]
- **Autorização e isolamento por usuário no servidor** — docs_code_style_backend_next_js, docs_code_style_route_handler_fino, docs_security_guide_autenticação_e_autorização, docs_security_guide_banco_e_storage, docs_security_guide_checklist_de_pr, docs_templates_feature_readme_testes, docs_templates_feature_readme_segurança_e_privacidade [INFERRED 0.85]
- **Controle humano sobre candidaturas (sem envio autônomo)** — docs_decisions_adr_07, docs_spec_spec_driven_development_con_03, docs_spec_spec_driven_development_rb_05, docs_spec_spec_driven_development_rb_09, docs_prd_fr_app_01, docs_prd_fr_auto_01, docs_spec_spec_driven_development_ac_08, docs_prd_fora_de_escopo_p0 [INFERRED 0.85]
- **IA opcional e degradação graciosa** — docs_environment_ai_provider, docs_environment_ollama_base_url, docs_environment_ollama_model, docs_deploy_ollama, docs_deploy_checklist, docs_code_style_testes, docs_templates_feature_readme_fluxos_alternativos, docs_security_guide_ia_e_fontes_externas [INFERRED 0.85]
- **Isolamento de dados por usuário** — docs_database_isolamento_por_userid, docs_spec_spec_driven_development_rb_06, docs_prd_nfr_02, docs_spec_spec_driven_development_ac_07, docs_spec_spec_driven_development_candidate, docs_database_rls [INFERRED 0.85]
- **Segredos e PII fora de logs e do cliente** — docs_environment_regras, docs_environment_next_public, docs_environment_log_level, docs_security_guide_segredos, docs_security_guide_logs_e_privacidade, docs_deploy_checklist, docs_code_style_python, docs_code_style_worker [INFERRED 0.85]

## Communities (38 total, 7 thin omitted)

### Community 0 - "§4 Requisitos não funcionais"
Cohesion: 0.16
Nodes (18): GET /api/v1/health, Contrato HTTP /api/v1, Convenções da API, Códigos de status HTTP, Envelope de resposta, Módulo observability, Camada packages/contracts, Entidade TaskExecution (+10 more)

### Community 1 - "Deploy, ambiente e padrões de código"
Cohesion: 0.06
Nodes (61): Code Style, Conventional Commits, Prisma, stdout JSONL, Zod, Ambientes, Checklist, collector (+53 more)

### Community 2 - "Governança e regras para agentes"
Cohesion: 0.06
Nodes (59): Ao finalizar (relato obrigatório), Leia antes de alterar, Processo de feature (agentes), Guia por área (alteração → leitura), Área: API (API.md, Security-Guide.md), Área: banco (DATABASE.md), Área: coletor (ARCHITECTURE.md, SDD coleta), Área: deploy/env (DEPLOY.md, ENVIRONMENT.md) (+51 more)

### Community 3 - "Design system e telas"
Cohesion: 0.06
Nodes (48): Server Components, ApplicationKanban, AppShell, Assets, --background, --border, --brand, --brand-foreground (+40 more)

### Community 4 - "Coleta, vagas e matching"
Cohesion: 0.08
Nodes (66): GET /api/v1/dashboard/summary, GET /api/v1/jobs, GET /api/v1/jobs/{id}, GET /api/v1/jobs/{id}/match, GET/PATCH /api/v1/profile, GET/POST /api/v1/searches, GET/PATCH/DELETE /api/v1/searches/{id}, POST/GET /api/v1/searches/{id}/runs (+58 more)

### Community 5 - "Identidade visual (assets)"
Cohesion: 0.11
Nodes (37): apps/web/public/brand/, dashboard-tema-claro.webp, dashboard-tema-escuro.webp, exploracao-de-icones.webp, Formato SVG (vetor), Formato WebP (raster), guia-de-marca.webp, icons/ (+29 more)

### Community 6 - "Currículo, fatos verificados e automação"
Cohesion: 0.12
Nodes (33): GET/POST /api/v1/applications, PATCH /api/v1/applications/{id}, POST/DELETE /api/v1/jobs/{id}/save, POST/GET /api/v1/resumes, POST /api/v1/resumes/{id}/confirm, POST /api/v1/resumes/{id}/extract, Evolução da API, Módulo applications (+25 more)

### Community 8 - "Diferenciais e ADRs"
Cohesion: 0.21
Nodes (9): Ache Aqui, ADR-05 (Operação Docker Compose self-hosted), ADR-09 (Coleta sem contornar proteções), Coletor (services/collector), Fontes autorizadas, Fora de escopo no P0, FR-JOB-01 coletar/importar e normalizar vagas com origem e URL, FR-SET-01 fontes, periodicidade e privacidade (+1 more)

### Community 9 - "Pipeline de jobs do worker"
Cohesion: 0.28
Nodes (8): Contrato JSONL worker ↔ coletor, Estados de execução (queued/running/partial/succeeded/failed/cancelled), Fluxo de uma busca ponta a ponta, FR-SRCH-02 execução manual e agendada com histórico, jobs.match, jobs.normalize, search.run, source.collect

### Community 10 - "guard"
Cohesion: 0.09
Nodes (36): GET(), job, POST(), schema, GET(), input, POST(), GET() (+28 more)

### Community 11 - "backend"
Cohesion: 0.06
Nodes (35): build, command, depends_on, environment, expose, restart, postgres, API_TOKEN (+27 more)

### Community 12 - "Roadmap do MVP (P0)"
Cohesion: 0.20
Nodes (9): Deduplicação de vagas, Definição de pronto do MVP, FR-JOB-02 deduplicar por fonte/ID e URL canônica, FR-JOB-03 filtrar, ordenar, visualizar e ignorar vagas, FR-PROF-01 perfil profissional, FR-SAVE-01 salvar e remover vagas, FR-SRCH-01 CRUD de buscas (cargo, local, modalidade, senioridade, termos, frequência), MVP (P0) (+1 more)

### Community 13 - "Worker (apps/worker)"
Cohesion: 0.24
Nodes (13): Stack e limites, Browser, BullMQ, Dados (PostgreSQL + Prisma, Redis, storage privado, Ollama opcional), Entidades Job, SearchJob, JobMatch, SearchRun e TaskExecution, Envelope de resposta /api/v1, Next.js App Router, PostgreSQL (+5 more)

### Community 14 - "Estrutura planejada do monorepo"
Cohesion: 0.47
Nodes (5): Mapa futuro, Estrutura planejada (monorepo pnpm), Módulos de domínio (src/server/modules), packages/contracts, Zod

### Community 15 - "Zero invenção e roadmap P1"
Cohesion: 0.33
Nodes (4): FR-AI-01 provedor de IA local/opcional com fallback sem IA, FR-CV-02 currículo adaptado só com fatos verificados, FR-CV-03 editar, aprovar e exportar documento, P1

### Community 16 - "Consentimento e automação P2"
Cohesion: 0.38
Nodes (5): ADR-07 (Segurança e consentimento), FR-APP-01 registrar candidatura manual e atualizar status, FR-AUTO-01 preencher formulários com revisão e autorização por operação, FR-AUTO-02 confirmar resultado do envio por evidência, P2

### Community 17 - "Pré-requisitos e operação self-hosted"
Cohesion: 0.33
Nodes (5): Docker Compose, Ollama, Operação (Docker Compose self-hosted), Pré-requisitos previstos, Python 3.12+

### Community 18 - "DECISIONS.md"
Cohesion: 0.22
Nodes (8): DECISIONS.md, ADR-01 (Web + BFF Next.js), ADR-02 (Worker BullMQ), ADR-03 (Coletor Python), ADR-04 (Dados PostgreSQL + Prisma), ADR-06 (IA opcional), FR-MATCH-01 score determinístico com justificativa, IA opcional (AI_PROVIDER)

### Community 19 - "backend/package.json"
Cohesion: 0.08
Nodes (33): dependencies, next@^15.3.0, @prisma/client@^6.9.0, react@^19.0.0, react-dom@^19.0.0, zod@^3.24.0, devDependencies, prisma@^6.9.0 (+25 more)

### Community 20 - "frontend/package.json"
Cohesion: 0.08
Nodes (32): dependencies, next@^15.3.0, react@^19.0.0, react-dom@^19.0.0, zod@^3.24.0, devDependencies, autoprefixer@^10.4.20, postcss@^8.4.49 (+24 more)

### Community 21 - "api"
Cohesion: 0.11
Nodes (21): lucide-react@^0.468.0, Buscas(), remove(), submit(), Search, Dashboard(), Stats, metadata (+13 more)

### Community 22 - "Coletor Python isolado"
Cohesion: 0.22
Nodes (13): Camada apps/web/src/app, Camada apps/web/src/server/modules, Camada apps/worker, Browser, Coletor Python isolado, Monorepo pnpm, Next.js UI + BFF, Redis / BullMQ (+5 more)

### Community 23 - "Ache Aqui"
Cohesion: 0.20
Nodes (15): Desenvolvedor(a) em transição, NFR-01 — Self-hosted via Docker Compose; sem dependência obrigatória de SaaS pago, NFR-08 — Backup e restauração documentados e testados antes de produção, Operador self-hosted, Pessoa em busca de estágio, Visão, AC-10 — instalação reinicia → subir containers → dados e arquivos permanecem, candidate (+7 more)

### Community 24 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 25 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 26 - "NFR-02 — Dados e arquivos privados com autorização server-side"
Cohesion: 0.21
Nodes (14): Camada apps/web/src/features, Módulo auth, Auth.js (proposta), Decisões abertas, Storage privado local, FR-AUTH-01 — Login e sessão segura na instalação, NFR-02 — Dados e arquivos privados com autorização server-side, AC-07 — usuário B → acessar recurso de A → acesso negado sem dados (+6 more)

### Community 27 - "package.json"
Cohesion: 0.14
Nodes (15): devDependencies, concurrently@^9.1.2, typescript@^5.7.3, typescript, name, packageManager, private, scripts (+7 more)

### Community 28 - "worker.py"
Cohesion: 0.22
Nodes (3): call(), collect(), main()

### Community 29 - "Modelo lógico de dados"
Cohesion: 0.48
Nodes (5): PostgreSQL / Prisma, Camada prisma, Modelo lógico de dados, prisma/schema.prisma, §6 Modelo de dados

### Community 30 - "Entidade User"
Cohesion: 0.53
Nodes (6): GET/PATCH /api/v1/settings, Módulo settings, Entidade AppSetting, Entidade User, FR-SET-01 — Configurar fontes, periodicidade e privacidade, UI-10 Configurações (/configuracoes)

### Community 32 - "services"
Cohesion: 0.50
Nodes (3): ports, services, postgres

## Ambiguous Edges - Review These
- `logo-horizontal-laranja-branco (.svg · .webp)` → `logo-horizontal-negativo.svg`  [AMBIGUOUS]
  assets/README.md · relation: references

## Knowledge Gaps
- **36 isolated node(s):** `Browser`, `NFR-04 — Interface responsiva ≥ 360 px; WCAG 2.2 AA como alvo`, `Conventional Commits`, `stdout JSONL`, `RPO/RTO` (+31 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 171 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Ache Aqui` connect `Diferenciais e ADRs` to `Governança e regras para agentes`, `Identidade visual (assets)`, `Worker (apps/worker)`, `Zero invenção e roadmap P1`, `Consentimento e automação P2`, `Pré-requisitos e operação self-hosted`, `DECISIONS.md`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `[Não publicado]` (e.g. with `Estágio de especificação (SDD 0.1, aguardando homologação)` and `Segurança (stack-alvo, ADR-07)`) actually correct?**
  _`[Não publicado]` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Browser`, `NFR-04 — Interface responsiva ≥ 360 px; WCAG 2.2 AA como alvo`, `Conventional Commits` to the rest of the system?**
  _36 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Deploy, ambiente e padrões de código` be split into smaller, more focused modules?**
  _Cohesion score 0.05533279871692061 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `api` to `frontend/package.json`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Are the 13 inferred relationships involving `FR-JOB-01 — Importar/coletar e normalizar vagas com origem e URL` (e.g. with `Módulo jobs` and `jobs.normalize`) actually correct?**
  _`FR-JOB-01 — Importar/coletar e normalizar vagas com origem e URL` has 13 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `logo-horizontal-laranja-branco (.svg · .webp)` and `logo-horizontal-negativo.svg`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._