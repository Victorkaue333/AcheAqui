# Graph Report - AcheAqui  (2026-11-11)

## Corpus Check
- 123 files · ~48,603 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1583 nodes · 3682 edges · 99 communities (82 shown, 17 thin omitted)
- Extraction: 75% EXTRACTED · 24% INFERRED · 0% AMBIGUOUS · INFERRED: 896 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Montar currículo e busca pelo currículo
- ATS e geração de currículo
- Guard HTTP e rotas do backend
- Tempo real (SSE) e navegação
- Currículos: importação e skills
- Currículo-base (resume-base.ts)
- Pesquisa 30 candidaturas/dia
- backend/package.json
- Template de currículo e ATS (código)
- Pesquisa ATS
- Tokens de design
- Vagas: coleta, dedupe e filtros
- Sugestão de buscas pelo perfil
- Visão e self-hosted
- Design system e telas
- Tela Montar currículo
- Arquitetura planejada
- Fila diária (spec)
- Variáveis de ambiente
- Tela de Currículos
- Changelog e mapa do projeto
- Pendências [PRECISA ESCLARECER]
- CLAUDE.md e guardrails
- README e INDEX
- Telas buscas/candidaturas/salvas
- Dashboard alinhado às telas de assets/telas/
- tsconfig do backend
- tsconfig do frontend
- Worker Python: due-check
- Fluxos e jobs de busca
- assets/README.md
- Rodar o projeto
- Adaptadores Adzuna/JobSpy
- logotipos/
- Fila diária (código)
- Rotas de IA (Ollama)
- Matching determinístico
- Critérios de aceite do MVP
- Security Guide
- Testes de fontes / Jooble
- Dashboard (página)
- matching.ts
- ADR-09 — Fontes isoladas por adaptadores, sem bypass de proteção
- worker.py
- §4 Requisitos não funcionais
- Code Style
- Template de feature
- Adaptadores Remotive/Arbeitnow
- Testes de currículo
- Next.js UI + BFF
- Buscas (FR-SRCH)
- Coletor Python isolado
- Normalização de fontes (base.py)
- Processo de feature
- MVP (P0)
- frontend/package.json
- vagas/page.tsx
- SECURITY.md
- DEPLOY
- Docker Compose
- frontend/package.json (2)
- Classe Source
- Ingestão e dedupe (código)
- Candidaturas e vagas salvas
- frontend/package.json (3)
- Cliente api() do frontend
- useEvents (SSE no cliente)
- NFR-02 — Dados e arquivos privados com autorização server-side
- Dashboard e shell no layout das telas de referência (topbar, navegação, métricas 7 dias, candidaturas)
- backend
- environment
- postgres
- worker
- Feature — Busca melhor e mais fontes
- fixture
- environment (2)
- Modelo lógico de dados
- next.config
- frontend
- FR-SET-01 — Configurar fontes, periodicidade e privacidade
- SECURITY.md (2)
- CLAUDE.md — Ache Aqui
- healthcheck
- DEPLOY (2)
- frontend/package.json (4)
- Rodar o projeto (2)
- Template de feature (2)
- frontend/src/app/api/events/route.ts
- Rodar o projeto (3)
- Coletor (services/collector)

## God Nodes (most connected - your core abstractions)
1. `guard()` - 62 edges
2. `fail()` - 54 edges
3. `next` - 37 edges
4. `api()` - 33 edges
5. `[Não publicado]` - 32 edges
6. `detectSkills()` - 26 edges
7. `CLAUDE.md — Ache Aqui` - 24 edges
8. `FR-JOB-01 — Importar/coletar e normalizar vagas com origem e URL` - 23 edges
9. `MVP executável (backend/, frontend/, python/worker.py, database/)` - 23 edges
10. `db` - 21 edges

## Surprising Connections (you probably didn't know these)
- `Segurança e privacidade` --references--> `guard()`  [INFERRED]
  docs/spec/features/busca-pelo-curriculo.md → backend/src/lib/http.ts
- `Evidências de entrega` --references--> `guard()`  [INFERRED]
  docs/spec/features/tempo-real.md → backend/src/lib/http.ts
- `5.1 O que pode e o que não pode` --references--> `buildResume()`  [INFERRED]
  docs/research/ats.md → backend/src/lib/resume-template.ts
- `Fora de escopo e pendências` --references--> `buildResume()`  [INFERRED]
  docs/spec/features/montar-curriculo.md → backend/src/lib/resume-template.ts
- `Contratos (fixos; frontend e backend implementam o mesmo)` --references--> `fingerprint()`  [INFERRED]
  docs/spec/features/busca-e-fontes.md → backend/src/lib/dedupe.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Pipeline de jobs de busca (search.run → source.collect → jobs.normalize → jobs.match)** — docs_architecture_search_run, docs_architecture_source_collect, docs_architecture_jobs_normalize, docs_architecture_jobs_match, docs_architecture_worker_typescript, docs_architecture_coletor_python_isolado, docs_architecture_redis_bullmq [EXTRACTED 1.00]
- **Cadeia de jobs do worker (search.run → source.collect → jobs.normalize → jobs.match)** — docs_architecture_search_run, docs_architecture_source_collect, docs_architecture_jobs_normalize, docs_architecture_jobs_match, readme_worker [EXTRACTED 1.00]
- **Diferenciais inegociáveis** — readme_self_hosted_sem_saas_obrigatório, readme_nenhum_fato_inventado, readme_consentimento_por_candidatura, readme_sem_contornar_proteções, readme_isolamento_por_usuário, readme_matching_determinístico_e_explicável, readme_origem_verificável [EXTRACTED 1.00]
- **Autorização e isolamento por usuário no servidor** — docs_code_style_backend_next_js, docs_code_style_route_handler_fino, docs_security_guide_autenticação_e_autorização, docs_security_guide_banco_e_storage, docs_security_guide_checklist_de_pr, docs_templates_feature_readme_testes, docs_templates_feature_readme_segurança_e_privacidade [INFERRED 0.85]
- **Fluxo de execução via scripts npm e Docker Compose** — claude_rodar_o_projeto, claude_env_na_raiz, package_scripts_docker_up, docker_docker_compose, claude_profile_worker, claude_proxy_api [INFERRED 0.85]
- **Fluxo importar → confirmar skills → recalcular compatibilidade** — frontend_src_app_curriculos_page_curriculos_extract, backend_src_app_api_resume_import_route_post, backend_src_app_api_profile_route_put, backend_src_app_api_matches_recompute_route_post, backend_src_lib_matching_match [INFERRED 0.85]
- **Garantia AC-02: só skills confirmadas pontuam** — docs_spec_features_curriculos_rb_cv_1, docs_spec_spec_driven_development_con_04, docs_spec_spec_driven_development_ac_02, backend_src_lib_matching_match, docs_spec_features_curriculos_teste_ac_02_skills_confirmadas [INFERRED 0.85]
- **IA opcional e degradação graciosa** — docs_environment_ai_provider, docs_environment_ollama_base_url, docs_environment_ollama_model, docs_deploy_ollama, docs_deploy_checklist, docs_code_style_testes, docs_templates_feature_readme_fluxos_alternativos, docs_security_guide_ia_e_fontes_externas [INFERRED 0.85]
- **Isolamento de dados por usuário** — docs_database_isolamento_por_userid, docs_spec_spec_driven_development_rb_06, docs_prd_nfr_02, docs_spec_spec_driven_development_ac_07, docs_spec_spec_driven_development_candidate, docs_database_rls [INFERRED 0.85]
- **Segredos e PII fora de logs e do cliente** — docs_environment_regras, docs_environment_next_public, docs_environment_log_level, docs_security_guide_segredos, docs_security_guide_logs_e_privacidade, docs_deploy_checklist, docs_code_style_python, docs_code_style_worker [INFERRED 0.85]
- **Fluxo: busca marcada para execução → coleta pelo worker → ingestão com dedupe → evento SSE jobs** — docs_spec_features_busca_pelo_curriculo_post_api_searches_from_profile, docs_spec_features_busca_e_fontes_post_api_searches_run, docs_spec_features_busca_e_fontes_due_check_do_worker, docs_spec_features_busca_e_fontes_post_api_internal_ingest, docs_spec_features_busca_e_fontes_dedupe_por_fingerprint, docs_spec_features_tempo_real_evento_jobs [EXTRACTED 1.00]
- **IA local propõe, usuário decide** — docs_decisions_adr_12, docs_spec_features_ats_e_geracao_post_api_resume_variants_ai, docs_spec_features_ats_e_geracao_rb_ag_2, docs_spec_features_montar_curriculo_post_api_profile_extract, docs_spec_features_montar_curriculo_rb_mc_1, docs_spec_features_pipeline_diario_rb_pd_3 [INFERRED 0.85]
- **Critérios da rubrica ATS 0–100 proposta** — docs_research_ats_rubrica_ats_0_100, docs_research_ats_terms_required_e_terms_nice, docs_research_ats_criterio_title, docs_research_ats_criterio_dates, docs_research_ats_criterio_contact, docs_research_ats_criterio_hygiene, docs_research_ats_redistribuicao_de_peso_sem_vaga [EXTRACTED 1.00]
- **Controle humano sobre candidaturas (sem envio autônomo)** — docs_decisions_adr_07, docs_spec_spec_driven_development_con_03, docs_spec_spec_driven_development_rb_05, docs_spec_spec_driven_development_rb_09, docs_prd_fr_app_01, docs_prd_fr_auto_01, docs_spec_spec_driven_development_ac_08, docs_prd_fora_de_escopo_p0 [INFERRED 0.85]
- **Dashboard com métricas reais (frontend → proxy → stats)** — docs_changelog_dashboard_alinhado_às_telas, frontend_src_app_dashboard_page_dashboard, frontend_src_app_api_proxy_path_route_proxy, backend_src_app_api_stats_route_get [INFERRED 0.85]

## Communities (99 total, 17 thin omitted)

### Community 0 - "Montar currículo e busca pelo currículo"
Cohesion: 0.07
Nodes (20): POST/GET /api/v1/resumes, POST /api/v1/resumes/{id}/confirm, POST /api/v1/resumes/{id}/extract, Módulo resumes, resume-template.ts: competências não aparecem duas vezes, Entidade Resume, Entidade ResumeFact, FR-CV-01 — Importar PDF/DOCX, extrair e revisar fatos antes do uso (+12 more)

### Community 1 - "ATS e geração de currículo"
Cohesion: 0.06
Nodes (10): ATS e geração, Pesquisa ATS, Checklist ATS (determinístico, `backend/src/lib/ats.ts`), Contratos, Feature — Análise ATS e geração de currículo por vaga, Fora de escopo, Identificação, Problema e resultado esperado (+2 more)

### Community 2 - "Guard HTTP e rotas do backend"
Cohesion: 0.12
Nodes (36): GET(), DELETE(), GET(), PATCH(), POST(), dynamic, GET(), runtime (+28 more)

### Community 3 - "Tempo real (SSE) e navegação"
Cohesion: 0.06
Nodes (17): ADR-0013, Navegação e motion, Tempo real, Evidências de entrega, Feature — Barra de navegação recolhível e motion, Identificação, Regras, Resultado esperado (+9 more)

### Community 4 - "Currículos: importação e skills"
Cohesion: 0.08
Nodes (31): unpdf@^2.1.0, POST(), GET(), PUT(), POST(), toText(), Unsupported, GET() (+23 more)

### Community 5 - "Currículo-base (resume-base.ts)"
Cohesion: 0.08
Nodes (36): arr(), BaseProfile, clean(), date(), Education, educationItem, educationSchema, experienceItem (+28 more)

### Community 6 - "Pesquisa 30 candidaturas/dia"
Cohesion: 0.06
Nodes (36): 0. Estado real do repositório (para não confundir spec com código), 1.10 SmartRecruiters, 1.11 Gupy, 1.1 Adzuna, 1.2 Jooble, 1.3 Remotive, 1.4 Arbeitnow, 1.5 RemoteOK (+28 more)

### Community 7 - "backend/package.json"
Cohesion: 0.07
Nodes (34): dependencies, docx@^9.5.1, mammoth@^1.13.0, next@^15.3.0, @prisma/client@^6.9.0, react@^19.0.0, react-dom@^19.0.0, zod@^3.24.0 (+26 more)

### Community 8 - "Template de currículo e ATS (código)"
Cohesion: 0.12
Nodes (24): POST(), GET(), ADR-0011, analyzeAts(), AtsCheck, AtsResult, bare(), fold() (+16 more)

### Community 9 - "Pesquisa ATS"
Cohesion: 0.07
Nodes (28): 1.1 O que cada ATS documenta, 1.2 O que quebra o parsing (lista oficial da Greenhouse), 1.3 O que o Ache Aqui faria, 1. Como os ATS de mercado leem currículos hoje, 2.1 O ATS "rejeita sozinho"?, 2.2 Knockout questions, 2.3 Como o recrutador busca dentro do ATS, 2.4 Implicações para uma nota ATS do lado do candidato (+20 more)

### Community 11 - "Tokens de design"
Cohesion: 0.17
Nodes (21): sistema-de-design.webp, Assets, --background, --border, --brand, --brand-foreground, DESIGN, --focus (+13 more)

### Community 12 - "Vagas: coleta, dedupe e filtros"
Cohesion: 0.25
Nodes (21): GET /api/v1/jobs, GET /api/v1/jobs/{id}, Adaptadores por fonte (capability flags), Módulo jobs, jobs.normalize, Entidade Job, Entidade JobSource, Entidade SearchJob (+13 more)

### Community 13 - "Sugestão de buscas pelo perfil"
Cohesion: 0.11
Nodes (21): guessSeniority(), LEVELS, levelsIn(), ProfileInput, rankSkills(), roleFrom(), SuggestedSearch, suggestSearches() (+13 more)

### Community 14 - "Visão e self-hosted"
Cohesion: 0.18
Nodes (17): PRD, SDD, arquitetura, API proposta, modelo de dados e design system, Desenvolvedor(a) em transição, NFR-01 — Self-hosted via Docker Compose; sem dependência obrigatória de SaaS pago, NFR-08 — Backup e restauração documentados e testados antes de produção, Operador self-hosted, Pessoa em busca de estágio, Visão, AC-10 — instalação reinicia → subir containers → dados e arquivos permanecem (+9 more)

### Community 15 - "Design system e telas"
Cohesion: 0.13
Nodes (23): ApplicationKanban, AppShell, Candidaturas, Componentes, Configurações, ConfirmDialog, Dashboard, Explorar vagas (+15 more)

### Community 16 - "Tela Montar currículo"
Cohesion: 0.13
Nodes (22): blankEdu, blankExp, Draft, Edu, empty, Exp, fromProfile(), lines() (+14 more)

### Community 17 - "Arquitetura planejada"
Cohesion: 0.13
Nodes (21): .env na raiz com POSTGRES_PASSWORD e API_TOKEN, Stack e limites, Mapa futuro, Monorepo pnpm, Camada packages/contracts, ADR-02 (Worker BullMQ), ADR-03 (Coletor Python), ADR-04 (Dados PostgreSQL + Prisma) (+13 more)

### Community 19 - "Variáveis de ambiente"
Cohesion: 0.23
Nodes (21): Instalação, Ollama, web, worker, AI_PROVIDER, APP_BASE_URL, Auth.js, AUTH_SECRET (+13 more)

### Community 21 - "Tela de Currículos"
Cohesion: 0.12
Nodes (16): text(), Fluxo principal, AiStatus, Ats, AtsView(), blank, Curriculos(), download() (+8 more)

### Community 22 - "Changelog e mapa do projeto"
Cohesion: 0.16
Nodes (21): Grafo de conhecimento (graphify) — obrigatório, Busca e fontes, Buscar com base no meu currículo, CLAUDE.md: grafo obrigatório e guardrail 9, DESIGN.md §11 aponta para assets/; INDEX.md lista mapa e identidade, Fila diária, .gitignore inicial, .gitignore ignora só build e segredos; graphify/ versionado por inteiro (+13 more)

### Community 23 - "Pendências [PRECISA ESCLARECER]"
Cohesion: 0.14
Nodes (21): Módulo auth, Auth.js (proposta), Decisões abertas, Entidade User, RPO/RTO, FR-AUTH-01 — Login e sessão segura na instalação, §3.1 Acesso (FR-AUTH-01), §17 Pendências para homologação (+13 more)

### Community 24 - "CLAUDE.md e guardrails"
Cohesion: 0.17
Nodes (6): Ao finalizar, CLAUDE.md — Ache Aqui, Identidade e estado — MVP executável, Modelos de IA (Claude Code) — obrigatório, CLAUDE.md: MVP executável, modelos de IA, Rodar o projeto e guardrail 10, Pendência: licença e titular do projeto

### Community 25 - "README e INDEX"
Cohesion: 0.18
Nodes (17): Leia antes de alterar, Guia por área (alteração → leitura), Área: API (API.md, Security-Guide.md), Área: banco (DATABASE.md), Área: coletor (ARCHITECTURE.md, SDD coleta), Área: deploy/env (DEPLOY.md, ENVIRONMENT.md), Área: UI (DESIGN.md, Code-Style.md), Estrutura inicial de documentação AEX (+9 more)

### Community 26 - "Telas buscas/candidaturas/salvas"
Cohesion: 0.13
Nodes (15): MODALITY, Run, SOURCE, STATUS, when(), Item, Job, STATUS (+7 more)

### Community 27 - "Dashboard alinhado às telas de assets/telas/"
Cohesion: 0.18
Nodes (15): dashboard-tema-claro.webp, dashboard-tema-escuro.webp, telas/, GET /api/v1/dashboard/summary, Dashboard alinhado às telas de assets/telas/, EmptyState, FR-STAT-01 — Exibir métricas reais e status de execução, AC-09 — tema claro → abrir dashboard → background principal #FFFFFF (+7 more)

### Community 28 - "tsconfig do backend"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 29 - "tsconfig do frontend"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 30 - "Worker Python: due-check"
Cohesion: 0.22
Nodes (6): DueCheckTests, FakeSource, run(), RunSearchTests, search(), is_due()

### Community 31 - "Fluxos e jobs de busca"
Cohesion: 0.22
Nodes (12): mockup-app-moderno.webp, mockup-app-tema-escuro.webp, Modelo de jobs, search.run, source.collect, Entidade TaskExecution, Fluxo 1 — Onboarding → perfil → currículo → revisão → buscas, Fluxo 2 — Busca agendada → coletor → normalização → deduplicação → matching → dashboard (+4 more)

### Community 32 - "assets/README.md"
Cohesion: 0.26
Nodes (15): apps/web/public/brand/, exploracao-de-icones.webp, Formato SVG (vetor), Formato WebP (raster), icons/, manual-de-identidade.webp, marca/, mockup/ (+7 more)

### Community 33 - "Rodar o projeto"
Cohesion: 0.23
Nodes (15): Coletor Python atrás do profile worker (COMPOSE_PROFILES=worker), Rodar o projeto, Docker em docker/ (Dockerfile, worker.Dockerfile, compose e override), scripts, build, db:generate, db:migrate, dev (+7 more)

### Community 34 - "Adaptadores Adzuna/JobSpy"
Cohesion: 0.18
Nodes (8): parse(), _salary(), iso(), job(), text(), JobspyIndeed, parse(), HelperTests

### Community 35 - "logotipos/"
Cohesion: 0.19
Nodes (16): guia-de-marca.webp, logo-horizontal-laranja (.svg · .webp), logo-horizontal-laranja-branco (.svg · .webp), logo-horizontal-negativo.svg, logo-horizontal-principal.svg, logo-vertical-laranja (.svg · .webp), logo-vertical-laranja-creme (.svg · .webp), logotipos/ (+8 more)

### Community 36 - "Fila diária (código)"
Cohesion: 0.31
Nodes (11): POST(), ADR-0012, GET(), dailyTarget(), dayKey(), DEFAULT_TARGET, PlanCandidate, queueNote() (+3 more)

### Community 37 - "Rotas de IA (Ollama)"
Cohesion: 0.31
Nodes (12): POST(), POST(), detectSkills(), aiConfigured(), AiNotConfigured, generate(), buildExtractPrompt(), aiFacts() (+4 more)

### Community 38 - "Matching determinístico"
Cohesion: 0.34
Nodes (12): GET /api/v1/jobs/{id}/match, IA opcional (Ollama / provider), jobs.match, Módulo matching, Entidade JobMatch, FR-AI-01 — Configurar provedor local/opcional; fallback sem IA, FR-MATCH-01 — Calcular score determinístico e justificativa de critérios, NFR-06 — IA opcional; fluxo determinístico disponível sem modelo (+4 more)

### Community 39 - "Critérios de aceite do MVP"
Cohesion: 0.18
Nodes (15): GET/PATCH /api/v1/profile, Módulo profile, Entidade Education, Entidade Experience, Entidade Profile, Entidade Skill, Critérios de aceite do MVP, FR-PROF-01 — Editar identidade profissional, habilidades, experiência e preferências (+7 more)

### Community 40 - "Security Guide"
Cohesion: 0.25
Nodes (9): ResumeUpload, LOG_LEVEL, Checklist de PR, LGPD, Riscos abertos, Security Guide, SSRF, Segurança e privacidade (+1 more)

### Community 41 - "Testes de fontes / Jooble"
Cohesion: 0.18
Nodes (4): recent(), Jooble, parse(), LoadTests

### Community 42 - "Dashboard (página)"
Cohesion: 0.17
Nodes (14): STATUS, Dashboard e shell no layout das telas de referência (topbar, navegação, métricas 7 dias, candidaturas), Count(), Dashboard(), createSearch(), runNow(), toggleSave(), toggleSearch() (+6 more)

### Community 43 - "matching.ts"
Cohesion: 0.20
Nodes (13): POST(), Candidate, has(), match(), mentions(), SKILLS, TERMS, Vacancy (+5 more)

### Community 44 - "ADR-09 — Fontes isoladas por adaptadores, sem bypass de proteção"
Cohesion: 0.25
Nodes (9): Evolução da API, FR-AUTO-01 — Preencher formulários com revisão e autorização, FR-AUTO-02 — Confirmar resultado do envio por evidência, §3.9 IA e automação (FR-AI-01/FR-AUTO-01/02), Pós-MVP, ADR-07 (Segurança e consentimento), Fora de escopo no P0, FR-AUTO-01 preencher formulários com revisão e autorização por operação (+1 more)

### Community 45 - "worker.py"
Cohesion: 0.21
Nodes (5): http_json(), call(), main(), run_search(), _ts()

### Community 46 - "§4 Requisitos não funcionais"
Cohesion: 0.21
Nodes (14): GET /api/v1/health, Contrato HTTP /api/v1, Convenções da API, Códigos de status HTTP, Envelope de resposta, Módulo observability, NFR-03 — API de leitura simples p95 ≤ 500 ms em ambiente de teste definido posteriormente, NFR-04 — Interface responsiva ≥ 360 px; WCAG 2.2 AA como alvo (+6 more)

### Community 47 - "Code Style"
Cohesion: 0.18
Nodes (6): Code Style, Conventional Commits, Prisma, Server Components, Zod, Zod

### Community 48 - "Template de feature"
Cohesion: 0.16
Nodes (13): Contratos, docs/spec/features, Fluxo principal, Fluxos alternativos, Fora de escopo e pendências, Given/When/Then, Identificação, [PRECISA ESCLARECER] (+5 more)

### Community 49 - "Adaptadores Remotive/Arbeitnow"
Cohesion: 0.21
Nodes (6): Arbeitnow, parse(), select(), html_to_text(), parse(), Remotive

### Community 50 - "Testes de currículo"
Cohesion: 0.23
Nodes (4): filler, profile, profile, profile

### Community 51 - "Next.js UI + BFF"
Cohesion: 0.23
Nodes (10): Frontend fala com backend via /api/proxy/*, Camada apps/web/src/app, Camada apps/web/src/features, Camada apps/web/src/server/modules, Browser, Next.js UI + BFF, ADR-01 (Web + BFF Next.js), Módulos de domínio (src/server/modules) (+2 more)

### Community 52 - "Buscas (FR-SRCH)"
Cohesion: 0.36
Nodes (13): GET/POST /api/v1/searches, GET/PATCH/DELETE /api/v1/searches/{id}, POST/GET /api/v1/searches/{id}/runs, Exemplo de criação de busca, Módulo searches, Entidade Search, Entidade SearchRun, FR-SRCH-01 — CRUD de buscas com cargo, local, modalidade, senioridade, termos e frequência (+5 more)

### Community 53 - "Coletor Python isolado"
Cohesion: 0.33
Nodes (9): Camada apps/worker, Coletor Python isolado, Redis / BullMQ, Camada services/collector, Visão geral da arquitetura, Worker TypeScript, Registro de ADRs, §11 Arquitetura (+1 more)

### Community 54 - "Normalização de fontes (base.py)"
Cohesion: 0.19
Nodes (3): matches_query(), normalize(), _Text

### Community 55 - "Processo de feature"
Cohesion: 0.24
Nodes (11): Processo de feature, Área: nova funcionalidade (template de feature, PRD, SDD), Keep a Changelog, SemVer, PRD.md, spec/spec-driven-development.md (SDD), templates/feature/README.md, NFR-09 — Testes unitários, integração e E2E para fluxos P0 (+3 more)

### Community 56 - "MVP (P0)"
Cohesion: 0.19
Nodes (13): POST/DELETE /api/v1/jobs/{id}/save, Módulo saved-jobs, Entidade SavedJob, FR-SAVE-01 — Salvar e remover vagas de interesse, UI-08 Vagas salvas (/salvas), FR-AUTH-01 login e sessão segura, FR-CV-01 importar PDF/DOCX, extrair e revisar fatos, FR-MATCH-01 score determinístico com justificativa (+5 more)

### Community 57 - "frontend/package.json"
Cohesion: 0.19
Nodes (12): dependencies, lucide-react@^0.468.0, next@^15.3.0, react@^19.0.0, react-dom@^19.0.0, zod@^3.24.0, next, react (+4 more)

### Community 58 - "vagas/page.tsx"
Cohesion: 0.17
Nodes (10): DAYS, EMPTY, Job, MODALITY, Page(), Result, SOURCE, Vagas() (+2 more)

### Community 59 - "SECURITY.md"
Cohesion: 0.26
Nodes (5): Fontes permitidas, Riscos e dependências, ADR-09 (Coleta sem contornar proteções), Fontes autorizadas, Fora de escopo da política (sistemas externos de recrutamento)

### Community 60 - "DEPLOY"
Cohesion: 0.30
Nodes (5): Checklist, DEPLOY, NEXT_PUBLIC_*, O que protegemos, Setup local (runbook previsto)

### Community 61 - "Docker Compose"
Cohesion: 0.21
Nodes (8): stdout JSONL, collector, Docker Compose, postgres, Proxy HTTPS, redis, Operação (Docker Compose self-hosted), Pipeline de deploy proposto

### Community 62 - "frontend/package.json (2)"
Cohesion: 0.17
Nodes (11): devDependencies, autoprefixer@^10.4.20, postcss@^8.4.49, tailwindcss@^3.4.17, @types/node@^22.0.0, @types/react@^19.0.0, @types/react-dom@^19.0.0, Tailwind CSS + shadcn/ui (+3 more)

### Community 64 - "Ingestão e dedupe (código)"
Cohesion: 0.33
Nodes (8): job, POST(), schema, validDate(), duplicateTarget(), fingerprint(), normalize(), Evidências de entrega

### Community 65 - "Candidaturas e vagas salvas"
Cohesion: 0.47
Nodes (10): GET/POST /api/v1/applications, PATCH /api/v1/applications/{id}, Módulo applications, Entidade Application, Entidade ApplicationEvent, FR-APP-01 — Registrar candidatura manual e atualizar status, AC-08 — candidatura rascunho → clicar link externo → não muda para applied automaticamente, Estados de candidatura (draft/applied/screening/interview/offer/rejected/withdrawn) (+2 more)

### Community 66 - "frontend/package.json (3)"
Cohesion: 0.22
Nodes (10): typescript@^5.7.3, devDependencies, concurrently@^9.1.2, typescript@^5.7.3, typescript, name, packageManager, private (+2 more)

### Community 67 - "Cliente api() do frontend"
Cohesion: 0.27
Nodes (10): Buscas(), remove(), runNow(), submit(), Candidaturas(), Perfil(), save(), Salvas() (+2 more)

### Community 68 - "useEvents (SSE no cliente)"
Cohesion: 0.24
Nodes (10): ApplicationsEvent, connect(), EventHandlers, JobsEvent, NAMES, onVisibility(), RunEvent, Sub (+2 more)

### Community 69 - "NFR-02 — Dados e arquivos privados com autorização server-side"
Cohesion: 0.38
Nodes (5): Storage privado local, NFR-02 — Dados e arquivos privados com autorização server-side, AC-07 — usuário B → acessar recurso de A → acesso negado sem dados, §12 Segurança e privacidade, Storage privado local (STORAGE_DIR)

### Community 70 - "Dashboard e shell no layout das telas de referência (topbar, navegação, métricas 7 dias, candidaturas)"
Cohesion: 0.29
Nodes (6): Correção: tema no localStorage como boolean em shell.tsx, metadata, RootLayout(), isDesktop(), Shell(), toggle()

### Community 71 - "backend"
Cohesion: 0.22
Nodes (9): command, depends_on, expose, extra_hosts, image, restart, postgres, condition (+1 more)

### Community 72 - "environment"
Cohesion: 0.25
Nodes (9): ADZUNA_APP_ID, ADZUNA_APP_KEY, API_TOKEN, BACKEND_INTERNAL_URL, JOOBLE_KEY, SCRAPER_POLL_SECONDS, SOURCES, environment (+1 more)

### Community 73 - "postgres"
Cohesion: 0.22
Nodes (9): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, environment, image, restart, volumes, services (+1 more)

### Community 74 - "worker"
Cohesion: 0.29
Nodes (8): build, context, dockerfile, worker, build, depends_on, profiles, restart

### Community 75 - "Feature — Busca melhor e mais fontes"
Cohesion: 0.25
Nodes (8): Contratos (fixos; frontend e backend implementam o mesmo), Feature — Busca melhor e mais fontes, Fontes (ADR-09: só meios documentados), Fora de escopo, Identificação, Problema e resultado esperado, Regras de negócio, Testes

### Community 77 - "environment (2)"
Cohesion: 0.29
Nodes (7): environment, DAILY_APPLY_TARGET, DATABASE_URL, OLLAMA_MODEL, OLLAMA_URL, RESUME_MAX_BYTES, TZ

### Community 78 - "Modelo lógico de dados"
Cohesion: 0.48
Nodes (5): PostgreSQL / Prisma, Camada prisma, Modelo lógico de dados, prisma/schema.prisma, §6 Modelo de dados

### Community 79 - "next.config"
Cohesion: 0.33
Nodes (3): nextConfig, ADR-0010, nextConfig

### Community 80 - "frontend"
Cohesion: 0.33
Nodes (6): command, depends_on, image, ports, restart, frontend

### Community 81 - "FR-SET-01 — Configurar fontes, periodicidade e privacidade"
Cohesion: 0.53
Nodes (5): GET/PATCH /api/v1/settings, Módulo settings, Entidade AppSetting, FR-SET-01 — Configurar fontes, periodicidade e privacidade, UI-10 Configurações (/configuracoes)

### Community 82 - "SECURITY.md (2)"
Cohesion: 0.47
Nodes (4): Conteúdo do reporte, Pendência: canal privado de reporte e prazos de divulgação coordenada, Processo de divulgação coordenada, Versões cobertas

### Community 84 - "healthcheck"
Cohesion: 0.40
Nodes (5): interval, retries, test, timeout, healthcheck

### Community 85 - "DEPLOY (2)"
Cohesion: 0.70
Nodes (5): Ambientes, Local, Produção, Staging, Ambientes

### Community 86 - "frontend/package.json (4)"
Cohesion: 0.40
Nodes (5): scripts, build, dev, start, typecheck

### Community 87 - "Rodar o projeto (2)"
Cohesion: 0.50
Nodes (3): ports, services, postgres

## Ambiguous Edges - Review These
- `docker-compose.yml` → `Docker Compose`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `docker-compose.yml` → `Estrutura planejada (monorepo pnpm)`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `build` → `Portões de qualidade previstos`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `typecheck` → `Portões de qualidade previstos`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `Rodar o projeto` → `Setup local (runbook previsto)`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `Identidade e estado — MVP executável` → `Stack e limites`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to
- `Identidade e estado — MVP executável` → `Estágio de especificação (SDD 0.1, aguardando homologação)`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to
- `Mapa do projeto (graphify/)` → `.gitignore ignora só build e segredos; graphify/ versionado por inteiro`  [AMBIGUOUS]
  docs/CHANGELOG.md · relation: conceptually_related_to
- `Pendência: pastas backend/, frontend/ e database/ vazias na raiz, fora do layout documentado` → `MVP executável (backend/, frontend/, python/worker.py, database/)`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `logo-horizontal-laranja-branco (.svg · .webp)` → `logo-horizontal-negativo.svg`  [AMBIGUOUS]
  assets/README.md · relation: references
- `SVGs provisórios dos logos` → `Identidade visual no frontend (logotipos, favicon, Inter, tokens)`  [AMBIGUOUS]
  docs/CHANGELOG.md · relation: conceptually_related_to

## Knowledge Gaps
- **30 isolated node(s):** `ADR-0011`, `ADR-0011`, `ADR-0012`, `ADR-0012`, `Lucide` (+25 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 376 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `MVP executável (backend/, frontend/, python/worker.py, database/)` connect `Guard HTTP e rotas do backend` to `Ingestão e dedupe (código)`, `Coletor (services/collector)`, `Currículos: importação e skills`, `vagas/page.tsx`, `Dashboard (página)`, `worker.py`, `Arquitetura planejada`, `Next.js UI + BFF`, `Changelog e mapa do projeto`, `Pendências [PRECISA ESCLARECER]`, `CLAUDE.md e guardrails`, `Telas buscas/candidaturas/salvas`?**
  _High betweenness centrality (0.215) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `guard()` (e.g. with `MVP executável (backend/, frontend/, python/worker.py, database/)` and `Segurança e privacidade`) actually correct?**
  _`guard()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ADR-0011`, `ADR-0011`, `ADR-0012` to the rest of the system?**
  _30 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Montar currículo e busca pelo currículo` be split into smaller, more focused modules?**
  _Cohesion score 0.07103825136612021 - nodes in this community are weakly interconnected._
- **Why does `[Não publicado]` connect `Changelog e mapa do projeto` to `assets/README.md`, `ATS e geração de currículo`, `Montar currículo e busca pelo currículo`, `Rodar o projeto`, `Currículos: importação e skills`, `logotipos/`, `Dashboard e shell no layout das telas de referência (topbar, navegação, métricas 7 dias, candidaturas)`, `Guard HTTP e rotas do backend`, `Tempo real (SSE) e navegação`, `Dashboard (página)`, `matching.ts`, `Visão e self-hosted`, `Fila diária (spec)`, `Processo de feature`, `CLAUDE.md e guardrails`, `README e INDEX`, `Dashboard alinhado às telas de assets/telas/`, `DEPLOY`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `docker-compose.yml` and `Docker Compose`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `docker-compose.yml` and `Estrutura planejada (monorepo pnpm)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._