# Graph Report - AcheAqui  (2026-11-09)

## Corpus Check
- Corpus is ~13,040 words - fits in a single context window. You may not need a graph.

## Summary
- 565 nodes · 1486 edges · 19 communities (18 shown, 1 thin omitted)
- Extraction: 59% EXTRACTED · 41% INFERRED · 0% AMBIGUOUS · INFERRED: 614 edges (avg confidence: 0.86)
- Token cost: 545,096 input · 0 output

## Community Hubs (Navigation)
- Arquitetura e contrato HTTP
- Deploy, ambiente e padrões de código
- Governança e regras para agentes
- Design system e telas
- Coleta, vagas e matching
- Identidade visual (assets)
- Currículo, fatos verificados e automação
- Buscas, execuções e dashboard
- Diferenciais e ADRs
- Pipeline de jobs do worker
- Vagas salvas e candidaturas
- Perfil profissional
- Roadmap do MVP (P0)
- Convenções de engenharia
- Estrutura planejada do monorepo
- Zero invenção e roadmap P1
- Consentimento e automação P2
- Pré-requisitos e operação self-hosted
- Matching determinístico e IA opcional

## God Nodes (most connected - your core abstractions)
1. `[Não publicado]` - 25 edges
2. `Worker (apps/worker)` - 21 edges
3. `FR-JOB-01 — Importar/coletar e normalizar vagas com origem e URL` - 20 edges
4. `Ache Aqui` - 19 edges
5. `Web + BFF (apps/web)` - 19 edges
6. `spec/spec-driven-development.md (SDD)` - 19 edges
7. `Componentes` - 19 edges
8. `Pendências abertas [PRECISA ESCLARECER]` - 17 edges
9. `ENVIRONMENT` - 17 edges
10. `FR-JOB-02 — Deduplicar por fonte/ID e URL canônica` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Visão` --semantically_similar_to--> `Proposta de valor`  [INFERRED] [semantically similar]
  docs/PRD.md → PROJECT_CONTEXT.md
- `Desenvolvedor(a) em transição` --semantically_similar_to--> `Pessoa candidata`  [INFERRED] [semantically similar]
  docs/PRD.md → PROJECT_CONTEXT.md
- `Pessoa em busca de estágio` --semantically_similar_to--> `Pessoa candidata`  [INFERRED] [semantically similar]
  docs/PRD.md → PROJECT_CONTEXT.md
- `Decisões abertas` --semantically_similar_to--> `Pendências`  [INFERRED] [semantically similar]
  docs/ARCHITECTURE.md → PROJECT_CONTEXT.md
- `§17 Pendências para homologação` --semantically_similar_to--> `Pendências`  [INFERRED] [semantically similar]
  docs/spec/spec-driven-development.md → PROJECT_CONTEXT.md

## Hyperedges (group relationships)
- **Pipeline de jobs de busca (search.run → source.collect → jobs.normalize → jobs.match)** — docs_architecture_search_run, docs_architecture_source_collect, docs_architecture_jobs_normalize, docs_architecture_jobs_match, docs_architecture_worker_typescript, docs_architecture_coletor_python_isolado, docs_architecture_redis_bullmq [EXTRACTED 1.00]
- **Controle humano sobre candidaturas (sem envio autônomo)** — docs_decisions_adr_07, docs_spec_spec_driven_development_con_03, docs_spec_spec_driven_development_rb_05, docs_spec_spec_driven_development_rb_09, docs_prd_fr_app_01, docs_prd_fr_auto_01, docs_spec_spec_driven_development_ac_08, docs_prd_fora_de_escopo_p0 [INFERRED 0.85]
- **Isolamento de dados por usuário** — docs_database_isolamento_por_userid, docs_spec_spec_driven_development_rb_06, docs_prd_nfr_02, docs_spec_spec_driven_development_ac_07, docs_spec_spec_driven_development_candidate, docs_database_rls [INFERRED 0.85]
- **Cadeia de jobs do worker (search.run → source.collect → jobs.normalize → jobs.match)** — readme_search_run, readme_source_collect, readme_jobs_normalize, readme_jobs_match, readme_worker, readme_redis, readme_coletor [EXTRACTED 1.00]
- **Diferenciais inegociáveis do Ache Aqui** — readme_self_hosted_sem_saas_obrigatório, readme_nenhum_fato_inventado, readme_consentimento_por_candidatura, readme_sem_contornar_proteções, readme_isolamento_por_usuário, readme_matching_determinístico_e_explicável, readme_origem_verificável [EXTRACTED 1.00]
- **Guardrails para agentes de IA (CLAUDE.md)** — claude_guardrail_1, claude_guardrail_2, claude_guardrail_3, claude_guardrail_4, claude_guardrail_5, claude_guardrail_6, claude_guardrail_7, claude_guardrail_8, claude_guardrail_9 [EXTRACTED 1.00]
- **IA opcional e degradação graciosa** — docs_environment_ai_provider, docs_environment_ollama_base_url, docs_environment_ollama_model, docs_deploy_ollama, docs_deploy_checklist, docs_code_style_testes, docs_templates_feature_readme_fluxos_alternativos, docs_security_guide_ia_e_fontes_externas [INFERRED 0.85]
- **Segredos e PII fora de logs e do cliente** — docs_environment_regras, docs_environment_next_public, docs_environment_log_level, docs_security_guide_segredos, docs_security_guide_logs_e_privacidade, docs_deploy_checklist, docs_code_style_python, docs_code_style_worker [INFERRED 0.85]
- **Autorização e isolamento por usuário no servidor** — docs_code_style_backend_next_js, docs_code_style_route_handler_fino, docs_security_guide_autenticação_e_autorização, docs_security_guide_banco_e_storage, docs_security_guide_checklist_de_pr, docs_templates_feature_readme_testes, docs_templates_feature_readme_segurança_e_privacidade [INFERRED 0.85]

## Communities (19 total, 1 thin omitted)

### Community 0 - "Arquitetura e contrato HTTP"
Cohesion: 0.05
Nodes (65): GET /api/v1/health, GET/PATCH /api/v1/settings, Contrato HTTP /api/v1, Convenções da API, Códigos de status HTTP, Envelope de resposta, Camada apps/web/src/app, Camada apps/web/src/features (+57 more)

### Community 1 - "Deploy, ambiente e padrões de código"
Cohesion: 0.06
Nodes (61): Code Style, Conventional Commits, Prisma, stdout JSONL, Zod, Ambientes, Checklist, collector (+53 more)

### Community 2 - "Governança e regras para agentes"
Cohesion: 0.07
Nodes (56): Ao finalizar (relato obrigatório), Leia antes de alterar, Processo de feature (agentes), Guia por área (alteração → leitura), Área: API (API.md, Security-Guide.md), Área: banco (DATABASE.md), Área: coletor (ARCHITECTURE.md, SDD coleta), Área: deploy/env (DEPLOY.md, ENVIRONMENT.md) (+48 more)

### Community 3 - "Design system e telas"
Cohesion: 0.06
Nodes (48): Server Components, ApplicationKanban, AppShell, Assets, --background, --border, --brand, --brand-foreground (+40 more)

### Community 4 - "Coleta, vagas e matching"
Cohesion: 0.12
Nodes (41): GET /api/v1/jobs, GET /api/v1/jobs/{id}, GET /api/v1/jobs/{id}/match, Adaptadores por fonte (capability flags), Fontes permitidas, IA opcional (Ollama / provider), Módulo jobs, jobs.match (+33 more)

### Community 5 - "Identidade visual (assets)"
Cohesion: 0.11
Nodes (37): apps/web/public/brand/, dashboard-tema-claro.webp, dashboard-tema-escuro.webp, exploracao-de-icones.webp, Formato SVG (vetor), Formato WebP (raster), guia-de-marca.webp, icons/ (+29 more)

### Community 6 - "Currículo, fatos verificados e automação"
Cohesion: 0.19
Nodes (18): POST/GET /api/v1/resumes, POST /api/v1/resumes/{id}/confirm, POST /api/v1/resumes/{id}/extract, Evolução da API, Módulo resumes, Entidade Resume, Entidade ResumeFact, FR-AUTO-01 — Preencher formulários com revisão e autorização (+10 more)

### Community 7 - "Buscas, execuções e dashboard"
Cohesion: 0.19
Nodes (20): GET /api/v1/dashboard/summary, GET/POST /api/v1/searches, GET/PATCH/DELETE /api/v1/searches/{id}, POST/GET /api/v1/searches/{id}/runs, Exemplo de criação de busca, search.run, Módulo searches, Entidade Search (+12 more)

### Community 8 - "Diferenciais e ADRs"
Cohesion: 0.18
Nodes (12): DECISIONS.md, Ache Aqui, ADR-01 (Web + BFF Next.js), ADR-02 (Worker BullMQ), ADR-03 (Coletor Python), ADR-04 (Dados PostgreSQL + Prisma), ADR-05 (Operação Docker Compose self-hosted), ADR-09 (Coleta sem contornar proteções) (+4 more)

### Community 9 - "Pipeline de jobs do worker"
Cohesion: 0.24
Nodes (16): Stack e limites, BullMQ, Contrato JSONL worker ↔ coletor, Dados (PostgreSQL + Prisma, Redis, storage privado, Ollama opcional), Entidades Job, SearchJob, JobMatch, SearchRun e TaskExecution, Estados de execução (queued/running/partial/succeeded/failed/cancelled), Fluxo de uma busca ponta a ponta, FR-SRCH-02 execução manual e agendada com histórico (+8 more)

### Community 10 - "Vagas salvas e candidaturas"
Cohesion: 0.27
Nodes (16): GET/POST /api/v1/applications, PATCH /api/v1/applications/{id}, POST/DELETE /api/v1/jobs/{id}/save, Módulo applications, Módulo saved-jobs, Entidade Application, Entidade ApplicationEvent, Entidade SavedJob (+8 more)

### Community 11 - "Perfil profissional"
Cohesion: 0.27
Nodes (11): GET/PATCH /api/v1/profile, Módulo profile, Entidade Education, Entidade Experience, Entidade Profile, Entidade Skill, Fluxo 1 — Onboarding → perfil → currículo → revisão → buscas, FR-PROF-01 — Editar identidade profissional, habilidades, experiência e preferências (+3 more)

### Community 12 - "Roadmap do MVP (P0)"
Cohesion: 0.18
Nodes (10): Deduplicação de vagas, Definição de pronto do MVP, FR-AUTH-01 login e sessão segura, FR-JOB-02 deduplicar por fonte/ID e URL canônica, FR-JOB-03 filtrar, ordenar, visualizar e ignorar vagas, FR-PROF-01 perfil profissional, FR-SAVE-01 salvar e remover vagas, FR-SRCH-01 CRUD de buscas (cargo, local, modalidade, senioridade, termos, frequência) (+2 more)

### Community 14 - "Estrutura planejada do monorepo"
Cohesion: 0.33
Nodes (9): Mapa futuro, Browser, Envelope de resposta /api/v1, Estrutura planejada (monorepo pnpm), Módulos de domínio (src/server/modules), packages/contracts, Tailwind CSS + shadcn/ui, Web + BFF (apps/web) (+1 more)

### Community 15 - "Zero invenção e roadmap P1"
Cohesion: 0.29
Nodes (5): FR-AI-01 provedor de IA local/opcional com fallback sem IA, FR-CV-02 currículo adaptado só com fatos verificados, FR-CV-03 editar, aprovar e exportar documento, FR-SET-01 fontes, periodicidade e privacidade, P1

### Community 16 - "Consentimento e automação P2"
Cohesion: 0.38
Nodes (5): ADR-07 (Segurança e consentimento), FR-APP-01 registrar candidatura manual e atualizar status, FR-AUTO-01 preencher formulários com revisão e autorização por operação, FR-AUTO-02 confirmar resultado do envio por evidência, P2

### Community 17 - "Pré-requisitos e operação self-hosted"
Cohesion: 0.29
Nodes (6): Docker Compose, Ollama, Operação (Docker Compose self-hosted), Pendência: infraestrutura mínima suportada (versões mínimas de Node, pnpm, Python e Docker), Pré-requisitos previstos, Python 3.12+

### Community 18 - "Matching determinístico e IA opcional"
Cohesion: 0.40
Nodes (4): ADR-06 (IA opcional), FR-MATCH-01 score determinístico com justificativa, IA opcional (AI_PROVIDER), Pendência: critério mensurável de qualidade do matching

## Ambiguous Edges - Review These
- `logo-horizontal-negativo.svg` → `logo-horizontal-laranja-branco (.svg · .webp)`  [AMBIGUOUS]
  assets/README.md · relation: references

## Knowledge Gaps
- **36 isolated node(s):** `NFR-04 — Interface responsiva ≥ 360 px; WCAG 2.2 AA como alvo`, `Browser`, `Entidade Education`, `Tailwind CSS + shadcn/ui`, `FR-PROF-01 perfil profissional` (+31 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 41 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Ache Aqui` connect `Diferenciais e ADRs` to `Governança e regras para agentes`, `Identidade visual (assets)`, `Pipeline de jobs do worker`, `Convenções de engenharia`, `Estrutura planejada do monorepo`, `Zero invenção e roadmap P1`, `Consentimento e automação P2`, `Pré-requisitos e operação self-hosted`, `Matching determinístico e IA opcional`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `[Não publicado]` (e.g. with `Estágio de especificação (SDD 0.1, aguardando homologação)` and `Segurança (stack-alvo, ADR-07)`) actually correct?**
  _`[Não publicado]` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `NFR-04 — Interface responsiva ≥ 360 px; WCAG 2.2 AA como alvo`, `Browser`, `Entidade Education` to the rest of the system?**
  _36 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Arquitetura e contrato HTTP` be split into smaller, more focused modules?**
  _Cohesion score 0.053194333066025126 - nodes in this community are weakly interconnected._
- **Why does `Critérios de aceite do MVP` connect `Coleta, vagas e matching` to `Vagas salvas e candidaturas`, `Perfil profissional`, `Currículo, fatos verificados e automação`, `Buscas, execuções e dashboard`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Are the 13 inferred relationships involving `FR-JOB-01 — Importar/coletar e normalizar vagas com origem e URL` (e.g. with `Módulo jobs` and `jobs.normalize`) actually correct?**
  _`FR-JOB-01 — Importar/coletar e normalizar vagas com origem e URL` has 13 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `logo-horizontal-negativo.svg` and `logo-horizontal-laranja-branco (.svg · .webp)`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._