# Graph Report - AcheAqui  (2026-11-11)

## Corpus Check
- 2 files · ~19,698 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 952 nodes · 2325 edges · 27 communities (22 shown, 5 thin omitted)
- Extraction: 65% EXTRACTED · 35% INFERRED · 0% AMBIGUOUS · INFERRED: 806 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Identidade visual e dashboard
- CLAUDE.md e guardrails
- Vagas, matching e critérios do MVP
- Rotas do backend (MVP)
- Design system e telas
- Shell, candidaturas e vagas salvas
- Dashboard (página)
- Currículo, IA e aprovação humana
- Candidaturas e vagas salvas
- Padrões, deploy e ambientes
- tsconfig do backend
- Layout, tema e shell
- tsconfig do frontend
- Páginas do frontend
- backend/package.json
- Rodar o projeto
- frontend/package.json
- Arquitetura worker e coletor (ADRs)
- Contrato HTTP /api/v1
- Serviço backend no Compose
- Tela de Currículos
- next.config

## God Nodes (most connected - your core abstractions)
1. `guard()` - 39 edges
2. `fail()` - 35 edges
3. `api()` - 29 edges
4. `next` - 25 edges
5. `CLAUDE.md — Ache Aqui` - 24 edges
6. `MVP executável (backend/, frontend/, python/worker.py, database/)` - 23 edges
7. `[Não publicado]` - 21 edges
8. `FR-JOB-01 — Importar/coletar e normalizar vagas com origem e URL` - 21 edges
9. `Dashboard alinhado às telas de assets/telas/` - 20 edges
10. `FR-JOB-02 — Deduplicar por fonte/ID e URL canônica` - 19 edges

## Surprising Connections (you probably didn't know these)
- `Dashboard alinhado às telas de assets/telas/` --references--> `Match`  [INFERRED]
  docs/CHANGELOG.md → frontend/src/app/dashboard/page.tsx
- `Dashboard alinhado às telas de assets/telas/` --references--> `SearchItem`  [INFERRED]
  docs/CHANGELOG.md → frontend/src/app/dashboard/page.tsx
- `Dashboard alinhado às telas de assets/telas/` --references--> `Stats`  [INFERRED]
  docs/CHANGELOG.md → frontend/src/app/dashboard/page.tsx
- `Dashboard e shell no layout das telas de referência (topbar, navegação, métricas 7 dias, candidaturas)` --references--> `search()`  [INFERRED]
  docs/CHANGELOG.md → frontend/src/components/shell.tsx
- `TypeScript estrito` --semantically_similar_to--> `TypeScript`  [INFERRED] [semantically similar]
  README.md → docs/Code-Style.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Pipeline de jobs de busca (search.run → source.collect → jobs.normalize → jobs.match)** — docs_architecture_search_run, docs_architecture_source_collect, docs_architecture_jobs_normalize, docs_architecture_jobs_match, docs_architecture_worker_typescript, docs_architecture_coletor_python_isolado, docs_architecture_redis_bullmq [EXTRACTED 1.00]
- **Cadeia de jobs do worker (search.run → source.collect → jobs.normalize → jobs.match)** — docs_architecture_search_run, docs_architecture_source_collect, docs_architecture_jobs_normalize, docs_architecture_jobs_match, readme_worker [EXTRACTED 1.00]
- **Diferenciais inegociáveis** — readme_self_hosted_sem_saas_obrigatório, readme_nenhum_fato_inventado, readme_consentimento_por_candidatura, readme_sem_contornar_proteções, readme_isolamento_por_usuário, readme_matching_determinístico_e_explicável, readme_origem_verificável [EXTRACTED 1.00]
- **Autorização e isolamento por usuário no servidor** — docs_code_style_backend_next_js, docs_code_style_route_handler_fino, docs_security_guide_autenticação_e_autorização, docs_security_guide_banco_e_storage, docs_security_guide_checklist_de_pr, docs_templates_feature_readme_testes, docs_templates_feature_readme_segurança_e_privacidade [INFERRED 0.85]
- **Fluxo de execução via scripts npm e Docker Compose** — claude_rodar_o_projeto, claude_env_na_raiz, package_scripts_docker_up, docker_docker_compose, claude_profile_worker, claude_proxy_api [INFERRED 0.85]
- **Controle humano sobre candidaturas (sem envio autônomo)** — docs_decisions_adr_07, docs_spec_spec_driven_development_con_03, docs_spec_spec_driven_development_rb_05, docs_spec_spec_driven_development_rb_09, docs_prd_fr_app_01, docs_prd_fr_auto_01, docs_spec_spec_driven_development_ac_08, docs_prd_fora_de_escopo_p0 [INFERRED 0.85]
- **Dashboard com métricas reais (frontend → proxy → stats)** — docs_changelog_dashboard_alinhado_às_telas, frontend_src_app_dashboard_page_dashboard, frontend_src_app_api_proxy_path_route_proxy, backend_src_app_api_stats_route_get [INFERRED 0.85]
- **Fluxo importar → confirmar skills → recalcular compatibilidade** — frontend_src_app_curriculos_page_curriculos_extract, backend_src_app_api_resume_import_route_post, backend_src_app_api_profile_route_put, backend_src_app_api_matches_recompute_route_post, backend_src_lib_matching_match [INFERRED 0.85]
- **Garantia AC-02: só skills confirmadas pontuam** — docs_spec_features_curriculos_rb_cv_1, docs_spec_spec_driven_development_con_04, docs_spec_spec_driven_development_ac_02, backend_src_lib_matching_match, docs_spec_features_curriculos_teste_ac_02_skills_confirmadas [INFERRED 0.85]
- **IA opcional e degradação graciosa** — docs_environment_ai_provider, docs_environment_ollama_base_url, docs_environment_ollama_model, docs_deploy_ollama, docs_deploy_checklist, docs_code_style_testes, docs_templates_feature_readme_fluxos_alternativos, docs_security_guide_ia_e_fontes_externas [INFERRED 0.85]
- **Isolamento de dados por usuário** — docs_database_isolamento_por_userid, docs_spec_spec_driven_development_rb_06, docs_prd_nfr_02, docs_spec_spec_driven_development_ac_07, docs_spec_spec_driven_development_candidate, docs_database_rls [INFERRED 0.85]
- **Segredos e PII fora de logs e do cliente** — docs_environment_regras, docs_environment_next_public, docs_environment_log_level, docs_security_guide_segredos, docs_security_guide_logs_e_privacidade, docs_deploy_checklist, docs_code_style_python, docs_code_style_worker [INFERRED 0.85]

## Communities (27 total, 5 thin omitted)

### Community 0 - "Identidade visual e dashboard"
Cohesion: 0.07
Nodes (61): apps/web/public/brand/, dashboard-tema-claro.webp, dashboard-tema-escuro.webp, exploracao-de-icones.webp, Formato SVG (vetor), Formato WebP (raster), guia-de-marca.webp, icons/ (+53 more)

### Community 1 - "CLAUDE.md e guardrails"
Cohesion: 0.05
Nodes (54): Ao finalizar, CLAUDE.md — Ache Aqui, Grafo de conhecimento (graphify) — obrigatório, Identidade e estado — MVP executável, Leia antes de alterar, Modelos de IA (Claude Code) — obrigatório, Processo de feature, Guia por área (alteração → leitura) (+46 more)

### Community 2 - "Vagas, matching e critérios do MVP"
Cohesion: 0.05
Nodes (86): GET /api/v1/dashboard/summary, GET /api/v1/jobs, GET /api/v1/jobs/{id}, GET /api/v1/jobs/{id}/match, GET/PATCH /api/v1/profile, GET/POST /api/v1/searches, GET/PATCH/DELETE /api/v1/searches/{id}, POST/GET /api/v1/searches/{id}/runs (+78 more)

### Community 3 - "Rotas do backend (MVP)"
Cohesion: 0.05
Nodes (77): dependencies, mammoth@^1.13.0, next@^15.3.0, @prisma/client@^6.9.0, react@^19.0.0, unpdf@^2.1.0, zod@^3.24.0, GET() (+69 more)

### Community 4 - "Design system e telas"
Cohesion: 0.11
Nodes (27): ApplicationKanban, AppShell, Candidaturas, Componentes, Configurações, ConfirmDialog, Currículos, Dashboard (+19 more)

### Community 5 - "Shell, candidaturas e vagas salvas"
Cohesion: 0.20
Nodes (12): STATUS, Dashboard e shell no layout das telas de referência (topbar, navegação, métricas 7 dias, candidaturas), Search, Item, STATUS, Saved, Job, Result (+4 more)

### Community 6 - "Dashboard (página)"
Cohesion: 0.22
Nodes (8): Application, Job, LEVELS, Match, MODALITY, SearchItem, Stats, when()

### Community 7 - "Currículo, IA e aprovação humana"
Cohesion: 0.10
Nodes (32): mockup-app-moderno.webp, mockup-app-tema-escuro.webp, POST/GET /api/v1/resumes, POST /api/v1/resumes/{id}/confirm, POST /api/v1/resumes/{id}/extract, Evolução da API, Módulo resumes, Entidade Resume (+24 more)

### Community 8 - "Candidaturas e vagas salvas"
Cohesion: 0.26
Nodes (16): GET/POST /api/v1/applications, PATCH /api/v1/applications/{id}, POST/DELETE /api/v1/jobs/{id}/save, Módulo applications, Módulo saved-jobs, Entidade Application, Entidade ApplicationEvent, Entidade SavedJob (+8 more)

### Community 9 - "Padrões, deploy e ambientes"
Cohesion: 0.05
Nodes (63): Code Style, Conventional Commits, Prisma, Zod, Ambientes, Checklist, collector, DEPLOY (+55 more)

### Community 10 - "tsconfig do backend"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 11 - "Layout, tema e shell"
Cohesion: 0.29
Nodes (6): Correção: tema no localStorage como boolean em shell.tsx, metadata, RootLayout(), Shell(), search(), toggle()

### Community 14 - "tsconfig do frontend"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 15 - "Páginas do frontend"
Cohesion: 0.16
Nodes (19): Buscas(), remove(), submit(), Candidaturas(), change(), Dashboard(), createSearch(), toggleSave() (+11 more)

### Community 16 - "backend/package.json"
Cohesion: 0.09
Nodes (25): react-dom@^19.0.0, devDependencies, prisma@^6.9.0, @types/node@^22.0.0, @types/react@^19.0.0, @types/react-dom@^19.0.0, typescript@^5.7.3, typescript (+17 more)

### Community 17 - "Rodar o projeto"
Cohesion: 0.13
Nodes (21): Coletor Python atrás do profile worker (COMPOSE_PROFILES=worker), Rodar o projeto, ports, services, postgres, volumes, postgres_data, Docker em docker/ (Dockerfile, worker.Dockerfile, compose e override) (+13 more)

### Community 20 - "frontend/package.json"
Cohesion: 0.06
Nodes (38): dependencies, lucide-react@^0.468.0, next@^15.3.0, react@^19.0.0, react-dom@^19.0.0, zod@^3.24.0, devDependencies, autoprefixer@^10.4.20 (+30 more)

### Community 24 - "Arquitetura worker e coletor (ADRs)"
Cohesion: 0.05
Nodes (50): .env na raiz com POSTGRES_PASSWORD e API_TOKEN, Stack e limites, Mapa futuro, Camada apps/web/src/app, Camada apps/web/src/features, Camada apps/web/src/server/modules, Camada apps/worker, Browser (+42 more)

### Community 27 - "Contrato HTTP /api/v1"
Cohesion: 0.05
Nodes (63): Frontend fala com backend via /api/proxy/*, GET /api/v1/health, GET/PATCH /api/v1/settings, Contrato HTTP /api/v1, Convenções da API, Códigos de status HTTP, Envelope de resposta, Módulo auth (+55 more)

### Community 28 - "Serviço backend no Compose"
Cohesion: 0.05
Nodes (43): build, command, depends_on, environment, expose, image, restart, context (+35 more)

### Community 33 - "Tela de Currículos"
Cohesion: 0.23
Nodes (10): Fluxo principal, blank, Curriculos(), download(), extract(), patch(), save(), norm() (+2 more)

### Community 36 - "next.config"
Cohesion: 0.33
Nodes (3): nextConfig, ADR-0010, nextConfig

## Ambiguous Edges - Review These
- `docker-compose.yml` → `Docker Compose`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `docker-compose.yml` → `Estrutura planejada (monorepo pnpm)`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `build` → `Portões de qualidade previstos`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `typecheck` → `Portões de qualidade previstos`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `Identidade visual no frontend (logotipos, favicon, Inter, tokens)` → `SVGs provisórios dos logos`  [AMBIGUOUS]
  docs/CHANGELOG.md · relation: conceptually_related_to
- `logo-horizontal-laranja-branco (.svg · .webp)` → `logo-horizontal-negativo.svg`  [AMBIGUOUS]
  assets/README.md · relation: references
- `.gitignore ignora só build e segredos; graphify/ versionado por inteiro` → `Mapa do projeto (graphify/)`  [AMBIGUOUS]
  docs/CHANGELOG.md · relation: conceptually_related_to
- `Identidade e estado — MVP executável` → `Stack e limites`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to
- `Identidade e estado — MVP executável` → `Estágio de especificação (SDD 0.1, aguardando homologação)`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to
- `Rodar o projeto` → `Setup local (runbook previsto)`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `MVP executável (backend/, frontend/, python/worker.py, database/)` → `Pendência: pastas backend/, frontend/ e database/ vazias na raiz, fora do layout documentado`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to

## Knowledge Gaps
- **27 isolated node(s):** `ADR-0010`, `Lucide`, `logo-vertical-laranja (.svg · .webp)`, `Keep a Changelog`, `SemVer` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 176 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `MVP executável (backend/, frontend/, python/worker.py, database/)` connect `Rotas do backend (MVP)` to `CLAUDE.md e guardrails`, `Shell, candidaturas e vagas salvas`, `Dashboard (página)`, `Páginas do frontend`, `Rodar o projeto`, `Arquitetura worker e coletor (ADRs)`, `Contrato HTTP /api/v1`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `guard()` (e.g. with `MVP executável (backend/, frontend/, python/worker.py, database/)` and `Segurança e privacidade`) actually correct?**
  _`guard()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ADR-0010`, `Lucide`, `logo-vertical-laranja (.svg · .webp)` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Identidade visual e dashboard` be split into smaller, more focused modules?**
  _Cohesion score 0.06519114688128773 - nodes in this community are weakly interconnected._
- **Why does `[Não publicado]` connect `CLAUDE.md e guardrails` to `Identidade visual e dashboard`, `Rotas do backend (MVP)`, `Shell, candidaturas e vagas salvas`, `Layout, tema e shell`, `Rodar o projeto`, `Contrato HTTP /api/v1`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `docker-compose.yml` and `Docker Compose`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `docker-compose.yml` and `Estrutura planejada (monorepo pnpm)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._