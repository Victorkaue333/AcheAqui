<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logotipos/logo-horizontal-negativo.svg">
    <img src="assets/logotipos/logo-horizontal-principal.svg" alt="Ache Aqui" width="340">
  </picture>
</p>

# 🔎 Ache Aqui — a plataforma self-hosted que encontra, explica e organiza as suas vagas

![Status](https://img.shields.io/badge/status-especifica%C3%A7%C3%A3o-blue?style=flat)
![Docs](https://img.shields.io/badge/docs-SDD%200.1%20proposta-blue?style=flat)
![Next.js](https://img.shields.io/badge/Next.js-App%20Router%20(alvo)-000000?style=flat&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict%20(alvo)-3178C6?style=flat&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-PostgreSQL%20(alvo)-2D3748?style=flat&logo=prisma&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-BullMQ%20(alvo)-DC382D?style=flat&logo=redis&logoColor=white)
![Python](https://img.shields.io/badge/Python-coletor%20isolado%20(alvo)-3776AB?style=flat&logo=python&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose%20(alvo)-2496ED?style=flat&logo=docker&logoColor=white)
![Idioma](https://img.shields.io/badge/idioma-pt--BR-009C3B?style=flat)
![License](https://img.shields.io/badge/license-a%20definir-lightgrey?style=flat)

> 🧭 O **Ache Aqui** é um software **self-hosted** que descobre vagas em fontes autorizadas, compara os requisitos com um currículo revisado pela própria pessoa, **explica** por que cada vaga combina (ou não) e ajuda a preparar a candidatura com controle humano em cada passo. Roda no computador ou na VPS de quem usa: currículo, histórico e preferências ficam com a pessoa, não em um SaaS. O sistema não garante contratação, não inventa fatos e não envia candidaturas sem autorização.

Contexto de negócio (o "porquê"): [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) · Requisitos: [`docs/PRD.md`](docs/PRD.md) · Contrato de execução: [`docs/spec/spec-driven-development.md`](docs/spec/spec-driven-development.md)

**📅 Estágio:** especificação (SDD versão 0.1, aguardando homologação). **O que existe:** documentação de produto (PRD), contrato de execução (SDD), arquitetura e nove ADRs, catálogo de API, modelo de dados, guia de design, padrões de código, guia de segurança, runbook de deploy, identidade visual em SVG e WebP e o mapa de conhecimento do projeto. **O que não existe:** nenhum módulo implementado — não há `package.json`, `docker-compose.yml`, `.env.example`, `prisma/schema.prisma`, migrations nem testes. **O que está pendente:** homologação do SDD, aprovação dos ADRs (todos em status *Proposta*, exceto ADR-08) e a lista de `[PRECISA ESCLARECER]` consolidada em [Ajuda](#-ajuda). Tudo o que descreve comportamento é *arquitetura pretendida*, não software pronto; qualquer comando só passa a valer quando existir no `package.json` real. A regra vale para pessoas e para agentes de IA ([`CLAUDE.md`](CLAUDE.md)).

---

## 🧭 Visão geral

| Produto/Área | O que é | Status |
|--------------|---------|--------|
| **Web + BFF** (`apps/web`) | Next.js App Router: UI, route handlers `/api/v1/*`, autenticação, casos de uso e persistência em `src/server/modules` | 📝 Especificado (ADR-01, proposta) |
| **Worker** (`apps/worker`) | TypeScript + BullMQ: agenda execuções, orquestra coleta, normalização, deduplicação e matching; retentativas e cancelamento | 📝 Especificado (ADR-02, proposta) |
| **Coletor** (`services/collector`) | Python isolado: um adaptador por fonte autorizada, saída JSONL, sem acesso ao banco nem a credenciais | 📝 Especificado (ADR-03 e ADR-09, propostas) |
| **Dados** | PostgreSQL + Prisma como fonte da verdade, Redis para filas, storage privado local para currículos, Ollama opcional | 📝 Especificado (ADR-04 e ADR-06, propostas) |
| **Operação** | Docker Compose self-hosted (`web`, `worker`, `collector`, `postgres`, `redis`, perfil `ollama`), proxy HTTPS, backups | 📝 Especificado (ADR-05, proposta) |
| **Documentação** (`docs/`) | PRD, SDD, arquitetura, API, banco, design, código, segurança, deploy, ambiente, ADRs, changelog | ✅ Versão 0.1, proposta — aguardando homologação |
| **Identidade visual** (`assets/`) | Logos e símbolo em SVG (vetor) e WebP (raster), guia de marca, manual, styleboard, mockups e telas | ✅ Conceito aprovado (ADR-08) · SVGs provisórios até auditoria |
| **Mapa do projeto** (`graphify/`) | Grafo de conhecimento gerado da documentação: nós, arestas, comunidades e relatório | ✅ Gerado — consultar antes, atualizar depois |

**Loop do produto:** perfil e currículo → revisão dos fatos extraídos → busca configurada → worker agenda a execução → coletor consulta fontes autorizadas → normalização e deduplicação → matching explicável → explorar vagas → salvar ou ignorar → preparar candidatura → revisar → registrar no pipeline. Os três fluxos do PRD (onboarding, busca agendada, seleção → candidatura) são recortes desse loop.

**Diferenciais inegociáveis:**

- 🏠 **Self-hosted sem SaaS obrigatório** — roda no PC ou na VPS da pessoa; nenhuma dependência de nuvem ou API paga (CON-01, NFR-01, ADR-05).
- 🧾 **Nenhum fato inventado** — fato de currículo não revisado não entra em documento adaptado nem conta como confirmado no matching (CON-04, RB-04, AC-02).
- 🙋 **Consentimento por candidatura** — nada é enviado automaticamente no MVP; toda ação externa automatizada exige aprovação por operação (CON-03, RB-09, ADR-07).
- 🚧 **Sem contornar proteções** — CAPTCHA, login, bloqueios, rate limits ou termos de terceiros (CON-05, ADR-09).
- 🔒 **Isolamento por usuário** — toda leitura e escrita com escopo de `userId`, inclusive joins, mesmo em instalação individual (RB-06, NFR-02, AC-07).
- 🧮 **Matching determinístico e explicável** — score 0–100 heurístico (não probabilidade de contratação) com requisitos atendidos, ausentes e não verificáveis; IA só como enriquecimento opcional (ADR-06, RB-03, AC-05).
- 🔗 **Origem verificável** — toda vaga carrega fonte e URL obrigatórias; a mesma vaga em duas buscas não vira duas entidades (FR-JOB-01, FR-JOB-02, RB-01).

---

## ✅ Pré-requisitos (previstos)

Nada aqui pode ser verificado contra o projeto ainda, porque não há código. A lista vem de [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md), [`docs/Code-Style.md`](docs/Code-Style.md), [`docs/DEPLOY.md`](docs/DEPLOY.md) e [`docs/ENVIRONMENT.md`](docs/ENVIRONMENT.md). A coluna "Verificar" confere a ferramenta na sua máquina, não o projeto.

| Ferramenta | Versão | Para quê | Verificar |
|------------|--------|----------|-----------|
| 🟢 **Node.js** | LTS atual — mínima a fixar na implementação | `apps/web` (Next.js) e `apps/worker` (BullMQ) | `node -v` |
| 📦 **pnpm** | atual — a fixar | monorepo com workspaces | `pnpm -v` |
| 🐍 **Python** | ≥ 3.12 (Code-Style §8) | `services/collector`: adaptadores de coleta e extração | `python --version` |
| 🐳 **Docker + Docker Compose** | atual — a fixar | `postgres`, `redis`, `web`, `worker`, `collector`; perfil `ollama` opcional | `docker compose version` |
| 🧠 **Ollama** (opcional) | qualquer, local | `AI_PROVIDER=ollama`; o fluxo determinístico funciona sem (NFR-06) | `ollama --version` |
| 🔧 **Git** | atual | versionamento; Conventional Commits em português (proposta) | `git --version` |

Versões mínimas, imagens base dos containers e máquina mínima fazem parte da pendência "infraestrutura mínima suportada" do SDD §17 (`[PRECISA ESCLARECER]`).

---

## 🏗️ Arquitetura

Decisões estruturais em [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) e [`docs/DECISIONS.md`](docs/DECISIONS.md) (ADR-01 a ADR-09). Monorepo pnpm. Frontend e backend são **fronteiras lógicas separadas** dentro do mesmo app Next.js; o worker é processo independente; o Python é adaptador de coleta, não um segundo domínio nem API pública; jobs **nunca** rodam dentro de um request HTTP. Primeiro uma instalação e um banco; escalar o worker horizontalmente só depois de métricas; sem microserviços sem necessidade. O resumo visual:

```text
Browser
  │ HTTPS · sessão em cookies HttpOnly/Secure/SameSite · CSRF
  ▼
Next.js — UI + BFF (apps/web)                      única porta exposta, atrás de proxy TLS
  ├── src/app              rotas, páginas e route handlers /api/v1/*
  ├── src/features         componentes, formulários e estado de UI
  └── src/server/modules   casos de uso, autorização, contratos e persistência
            │ Prisma                               │ BullMQ (produz search.run)
            ▼                                      ▼
      PostgreSQL ◄───────────────────────────── Redis
            ▲                                      │ consome
            │ Prisma                               ▼
      Worker TypeScript (apps/worker)
      search.run → source.collect → jobs.normalize → jobs.match
            │ subprocesso isolado · JSONL em stdout · timeout e máximo de registros
            ▼
      Coletor Python (services/collector) → fontes autorizadas (APIs, feeds, páginas permitidas)

      IA opcional (Ollama ou provider) — enriquecimento; o fluxo determinístico funciona sem ela
      Storage privado local (STORAGE_DIR) — currículos, nunca servidos sem autenticação
```

### 🔗 Como os componentes se comunicam

| De → Para | Protocolo / mecanismo |
|-----------|-----------------------|
| **Browser → Next.js** (`apps/web`) | HTTPS; sessão em cookies `HttpOnly/Secure/SameSite`; CSRF, CSP e rate limit em login, upload e execução manual; JSON em `/api/v1/*` com envelope `{ data, meta? }` ou `{ error: { code, message, requestId } }`; erros `401/403/404/409/422/429/503`; sem stack trace, segredo ou texto bruto de currículo na resposta |
| **Next.js → PostgreSQL** | Prisma, só em `src/server/modules` (import server-only); toda query com escopo de `userId`, inclusive joins; nunca confiar em `userId` vindo do cliente; nunca Prisma em Client Component |
| **Next.js → Redis (BullMQ)** | Produz `search.run` com chave de idempotência `searchId + janela + fonte`; a rota aceita `Idempotency-Key` e responde `202` com o ID da execução; sem scraping dentro do request |
| **Redis (BullMQ) → Worker** (`apps/worker`) | Consome a cadeia `search.run → source.collect → jobs.normalize → jobs.match`; retries exponenciais limitados, timeout, cancelamento; estados `queued/running/partial/succeeded/failed/cancelled`; `TaskExecution` registra tentativas sem payload sensível |
| **Worker → Coletor Python** (`services/collector`) | Subprocesso isolado: JSONL em `stdout`, uma linha por vaga (`source`, `externalId?`, `url`, `title`, `company`, `location?`, `workMode?`, `description?`, `postedAt?`, `collectedAt`); `stderr` só diagnóstico sanitizado; configuração por arquivo temporário seguro ou parâmetros não secretos; timeout, máximo de registros e exit code explícitos; schema validado no Node. Alternativa futura, via ADR: serviço HTTP interno autenticado |
| **Coletor → fontes externas** | Só meios autorizados: APIs, feeds e páginas com acesso permitido; respeita termos, `robots` quando aplicável, rate limits e privacidade; um adaptador por fonte com *capability flags*; falha de uma fonte não bloqueia as outras (run `partial`) |
| **Worker → PostgreSQL** | Prisma: grava `Job`, `SearchJob`, `JobMatch`, `SearchRun` e `TaskExecution`; dedup por `Job(sourceId, externalId)` ou hash da URL canônica; transação ao vincular vaga a buscas |
| **Worker → IA** (opcional) | `AI_PROVIDER=none` ou `ollama`, `OLLAMA_BASE_URL`, `OLLAMA_MODEL`; saída sempre validada e tratada como sugestão; descrição de vaga e currículo são **dados não confiáveis** (prompt injection não altera instruções nem acessa segredos); sem PII para provedor remoto sem consentimento |
| **Módulo → módulo** (`src/server/modules`) | Casos de uso e contratos (`packages/contracts`, schemas Zod) entre `auth`, `profile`, `resumes`, `searches`, `jobs`, `matching`, `saved-jobs`, `applications`, `settings` e `observability`; nunca import de componentes |
| **Next.js → storage privado** | Volume local `STORAGE_DIR`; arquivo por chave privada (`fileKey`, `sha256`), path não derivado do nome enviado; validação de tamanho, MIME e assinatura real; download só autenticado |
| **Internet → serviços internos** | Nunca: PostgreSQL, Redis, coletor e Ollama ficam em rede interna; só `web` atrás do proxy HTTPS, com firewall, TLS e cookies seguros |

### Diagramas

**Componentes e quem fala com quem (proposto):**

```mermaid
flowchart TD
    U[Browser] -->|"HTTPS · sessão segura"| W["Next.js · UI + BFF<br/>apps/web"]
    W --> AUTH["Auth.js (proposta)"]
    W -->|"Prisma"| D[("PostgreSQL")]
    W -->|"produz search.run"| R[("Redis · BullMQ")]
    R -->|"consome"| Q["Worker TypeScript<br/>apps/worker"]
    Q -->|"subprocesso · JSONL"| C["Coletor Python<br/>services/collector"]
    C -->|"APIs, feeds, páginas permitidas"| S["Fontes autorizadas"]
    Q -.->|"opcional"| AI["IA · Ollama ou provider"]
    Q -->|"Prisma"| D
    W -->|"STORAGE_DIR"| F["Storage privado local"]
```

**Fluxo de uma busca, ponta a ponta (proposto):**

```mermaid
sequenceDiagram
    participant U as Pessoa
    participant W as Next.js BFF
    participant R as Redis BullMQ
    participant K as Worker
    participant C as Coletor Python
    participant DB as PostgreSQL

    U->>W: POST /api/v1/searches/{id}/runs (Idempotency-Key)
    W->>W: valida sessão, propriedade, payload e rate limit
    W->>R: enfileira search.run (searchId + janela + fonte)
    W-->>U: 202 + runId
    R->>K: search.run → source.collect
    K->>C: subprocesso (timeout, máximo de registros)
    C-->>K: JSONL por vaga (source, url, title, company, ...)
    Note over K,C: fonte fora do ar → run parcial, demais fontes preservadas
    K->>K: jobs.normalize → dedup por fonte+ID ou URL canônica
    K->>K: jobs.match → score 0–100 e explicação (sem IA também)
    K->>DB: Job + SearchJob + JobMatch
    K->>DB: SearchRun → succeeded / partial / failed
    U->>W: GET /api/v1/jobs
    W->>DB: consulta com escopo de userId
    W-->>U: vagas com score, justificativa e origem
```

---

## 🧱 Stack-alvo

Cada item nomeia o ADR que o decidiu ([`docs/DECISIONS.md`](docs/DECISIONS.md)); todos em status *Proposta*, exceto ADR-08.

- 🎨 **Web + BFF** (ADR-01): Next.js App Router · TypeScript `strict`, sem `any` injustificado · Tailwind CSS + shadcn/ui (stack-alvo declarada no README original; sem ADR próprio ainda) · Server Components por padrão, Client Components só para interatividade · React Hook Form + Zod · dados obtidos por caso de uso server-side · Route Handler fino → validação → autenticação/autorização → use case → repository → resposta · temas claro e escuro como primeira classe, sem flash na hidratação · tipografia Inter, ícones outline Lucide.
- ⚙️ **Worker** (ADR-02): Node/TypeScript · BullMQ sobre Redis em processo independente · jobs idempotentes com retries exponenciais limitados, timeout e cancelamento · logs estruturados sem PII, correlação por `requestId`/`runId` · não serializar currículo integral em Redis quando basta o ID.
- 🐍 **Coletor** (ADR-03, ADR-09): Python 3.12+ · `ruff`, `pytest`, type hints, funções pequenas · adapters isolados por fonte com *capability flags* · contrato JSONL versionado com o worker · sem acesso ao banco do produto nem a credenciais de usuários · importação manual como fallback quando a coleta externa não for autorizada.
- 🗄️ **Dados** (ADR-04): PostgreSQL + Prisma · UUID, `createdAt`/`updatedAt`, timestamps UTC · isolamento por `userId` em todo dado privado · índices `Job(sourceId, externalId)` parcial, hash de URL canônica, `SearchRun(searchId, startedAt desc)`, `JobMatch(userId, score desc)`, `Application(userId, status)` · migrations versionadas e revisadas, nunca `db push` em produção · RLS como defesa em profundidade, não substituto da autorização · Redis para filas · storage privado em volume local.
- 🤖 **IA** (ADR-06): opcional — `AI_PROVIDER=none` ou `ollama` · matching heurístico determinístico sempre disponível · saída validada e revisada antes do uso · sem GPU nem API paga como requisito.
- 🔐 **Segurança** (ADR-07 e [`docs/Security-Guide.md`](docs/Security-Guide.md)): autenticação local com sessão segura (Auth.js é proposta, não decisão) · autorização no servidor em toda mutação e leitura privada · Zod nas fronteiras, `unknown` para dado externo · HTTPS fora de localhost, CSRF, CSP, anti-clickjacking, sem CORS aberto · rate limit por usuário/IP · segredos fora do bundle (`NEXT_PUBLIC_*` é público), de URLs e de logs · prevenção de SSRF em URL de vaga · exportação e eliminação de dados (LGPD) · aprovação humana antes de qualquer envio.
- 🐳 **Operação** (ADR-05): Docker Compose com `web`, `worker`, `collector`, `postgres` e `redis`; Ollama em perfil separado · proxy HTTPS recomendado · volumes persistentes · backup cifrado fora do host e restauração testada · pipeline push → lint/typecheck/test/build/security scan → imagens versionadas → backup → migrations → rollout → healthcheck → smoke test.
- 🎯 **Design** (ADR-08 e [`docs/DESIGN.md`](docs/DESIGN.md)): tokens (`--background`, `--brand`, `--focus`…) em vez de hex no componente · light `#FFFFFF`, dark `#1C1C1E`, acento `#FF783D` · WCAG 2.2 AA como alvo · responsivo ≥ 360 px · estados loading, empty, error, success, disabled e foco visível · `prefers-reduced-motion`.
- 🧰 **Qualidade (prevista)** ([`docs/Code-Style.md`](docs/Code-Style.md) §2): ESLint, TypeScript e Ruff como configurações executáveis; portões `lint`, `typecheck`, `test`, `build`, `prisma validate`, `ruff check`, `pytest` e E2E dos fluxos P0 — **nenhum script existe ainda**.

---

## 📂 Estrutura de pastas

**Hoje, o que existe de fato:**

```text
AcheAqui/
├── assets/                   # identidade visual — inventário em assets/README.md
│   ├── logotipos/            # lockups e símbolo em SVG (vetor, paleta oficial) e WebP (raster original)
│   ├── icons/                # exploração de ícones
│   ├── marca/                # guia de marca, manual, quadro, styleboard e sistema de design
│   ├── mockup/               # mockups de app (tema claro e escuro) e de marca
│   └── telas/                # dashboard em tema claro e escuro (referência de UI)
├── docs/                     # 13 guias (padrão AEX) + SDD + template — índice em docs/INDEX.md
│   ├── spec/                 # spec-driven-development.md — contrato FR ⇄ tela ⇄ entidade ⇄ endpoint ⇄ teste
│   └── templates/feature/    # modelo de spec por feature
├── graphify/                 # mapa de conhecimento — graph.html, graph.svg, graph.json, GRAPH_REPORT.md
│                             # (cache/ e temporários do pipeline ficam fora do git)
├── backend/ · frontend/ · database/   # pastas vazias — ver nota abaixo
├── .gitignore                # temporários do graphify e lixo de sistema; o grafo em si é versionado
├── .graphifyignore           # imagens de assets/ e a própria saída ficam fora do grafo
├── CLAUDE.md                 # regras para agentes de IA: grafo obrigatório, guardrails, processo
├── PROJECT_CONTEXT.md        # problema, público, objetivos, hipóteses e métricas
├── SECURITY.md               # reporte responsável de vulnerabilidades
├── LICENSE-NOTE.md           # licença ainda não definida
└── README.md
```

**Planejado para a implementação** ([`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md), [`docs/AGENTS.md`](docs/AGENTS.md), [`docs/DESIGN.md`](docs/DESIGN.md) §11, [`docs/templates/feature/README.md`](docs/templates/feature/README.md)):

```text
apps/web/                     # Next.js — UI, BFF e domínio
│   src/app                   #   rotas, páginas e route handlers /api/v1/*
│   src/features              #   componentes, formulários e estado de UI (sem SQL, sem segredos)
│   src/server/modules        #   casos de uso, autorização, contratos e persistência (sem React)
│   public/brand/             #   assets de produção: SVGs otimizados e exportações 16/32/64/192/512 px
apps/worker/                  # BullMQ — agendamento, orquestração e retentativas (sem HTTP request longo)
services/collector/           # Python — adaptadores de coleta e normalização (sem acesso ao banco)
packages/contracts/           # schemas Zod e tipos de fronteira (sem lógica de produto)
prisma/                       # schema.prisma e migrations — fonte da verdade do modelo após implementação
docs/spec/features/<slug>.md  # uma spec por feature, copiada do template
```

Compose e Dockerfiles ainda não têm pasta definida: [`docs/DEPLOY.md`](docs/DEPLOY.md) fixa os serviços (`web`, `worker`, `collector`, `postgres`, `redis`, perfil `ollama`), não o local dos arquivos.

> As pastas `backend/`, `frontend/` e `database/` existentes na raiz estão **vazias** e não constam do layout documentado. `[PRECISA ESCLARECER]` se serão removidas ou se o layout planejado muda para elas.

---

## ⚙️ Setup local

**Ainda não existe.** Não há `package.json`, `docker-compose.yml`, `.env.example`, `prisma/schema.prisma` nem migrations neste repositório, e nenhum comando deve ser executado como se existisse.

**Runbook previsto** ([`docs/DEPLOY.md`](docs/DEPLOY.md), a ser substituído pelos comandos reais quando forem criados):

1. Clonar o repositório e copiar `.env.example` para `.env` (catálogo de variáveis em [`docs/ENVIRONMENT.md`](docs/ENVIRONMENT.md); nenhum segredo em `NEXT_PUBLIC_*`).
2. Configurar segredos e URL pública (`DATABASE_URL`, `REDIS_URL`, `AUTH_SECRET`, `APP_BASE_URL`, `STORAGE_DIR`, `COLLECTOR_COMMAND`, `COLLECTOR_TIMEOUT_MS`, `SEARCH_MAX_CONCURRENCY`; `AI_PROVIDER` opcional).
3. Provisionar volumes e rede privada.
4. Subir o Compose e aplicar migrations — comandos documentados só depois de criados.
5. Verificar healthcheck (`GET /api/v1/health`), login, persistência e fila.
6. Configurar proxy TLS, backups e atualizações.

**Ordem de entrega prevista** (SDD §15, 12h como objetivo e não garantia; cada janela tem um *gate*):

1. Base do monorepo, Compose, tokens de design e *skeleton* — gate: boot e persistência.
2. Perfil e currículo (ou entrada manual) — gate: CRUD e validação.
3. Buscas e fila — gate: run idempotente.
4. Coleta inicial ou importação manual — gate: fonte e deduplicação.
5. Matching e exploração — gate: explicação consistente.
6. Dashboard, E2E e docs — gate: fluxo vertical aprovado.

Quando esses passos existirem, esta seção passa a trazer os comandos reais, validados em CI, e o checklist de [`docs/DEPLOY.md`](docs/DEPLOY.md): health OK, dados e arquivos persistem após restart, worker retoma jobs sem duplicar, acesso externo protegido, segredos não expostos, backup testado, logs sem currículo, IA desligada não quebra o fluxo.

---

## 📋 Comandos úteis

**Reais hoje:** só os do mapa do projeto. A saída do Graphify fica em `graphify/` em vez do padrão `graphify-out/`, por isso a CLI precisa saber onde o grafo está (`--graph graphify/graph.json` ou a variável `GRAPHIFY_OUT=graphify`).

```bash
# consultar antes de mexer em qualquer coisa
graphify query "<pergunta>" --graph graphify/graph.json
graphify explain "<nó>" --graph graphify/graph.json
graphify path "<nó A>" "<nó B>" --graph graphify/graph.json
graphify god-nodes --graph graphify/graph.json

# reconstruir depois de alterar documentação ou código
#   Claude Code:  /graphify . --update                    (docs e código; re-extrai só o que mudou e regenera o HTML)
#   CLI:          GRAPHIFY_OUT=graphify graphify update .  (só código, via AST; documentos exigem o comando acima)
```

No PowerShell, a variável é `$env:GRAPHIFY_OUT = "graphify"`.

**Previstos — nenhum script existe ainda** ([`docs/Code-Style.md`](docs/Code-Style.md) §2 e §9, [`docs/PRD.md`](docs/PRD.md) NFR-09, [`docs/DEPLOY.md`](docs/DEPLOY.md)). Os nomes abaixo são os portões de qualidade que a implementação deve criar no `package.json` real; não os execute antes disso.

| Portão | Ferramenta prevista | O que cobre |
|--------|---------------------|-------------|
| `lint` | ESLint | padrões de TypeScript em `apps/web` e `apps/worker` |
| `typecheck` | TypeScript `strict` | tipos, sem `any` injustificado |
| `test` | unitários e integração (ferramenta a definir) | matching, normalização, auth, CRUD, idempotência; fixtures sem dados pessoais reais |
| `build` | Next.js e worker | compilação de `apps/web` e `apps/worker` |
| `prisma validate` | Prisma | `schema.prisma` e migrations |
| `ruff check` | Ruff | coletor Python |
| `pytest` | pytest | adapters, normalização e falhas de fonte |
| E2E | ferramenta a definir | fluxos P0: perfil → currículo → busca → vagas → candidatura (NFR-09) |
| security scan | a definir | etapa do pipeline de deploy proposto |

---

## 🗺️ Mapa do projeto (Graphify)

O repositório carrega um **grafo de conhecimento** da própria documentação, gerado pelo [Graphify](https://github.com/Graphify-Labs/graphify): cada conceito, requisito, entidade, endpoint e decisão vira um nó; as referências entre documentos viram arestas; comunidades agrupam o que anda junto. É a representação visual de como o projeto está.

<p align="center">
  <a href="graphify/graph.html"><img src="graphify/graph.svg" alt="Grafo de conhecimento do Ache Aqui" width="820"></a>
</p>

| Arquivo | Para quê |
|---------|----------|
| [`graphify/graph.html`](graphify/graph.html) | Grafo interativo: abra no navegador, filtre por comunidade, clique nos nós |
| [`graphify/graph.svg`](graphify/graph.svg) | Imagem estática do grafo (a que aparece acima) |
| [`graphify/GRAPH_REPORT.md`](graphify/GRAPH_REPORT.md) | Relatório legível: *god nodes*, conexões surpreendentes, perguntas sugeridas, custo em tokens |
| [`graphify/graph.json`](graphify/graph.json) | Dados brutos (nós, arestas, comunidades) para consulta por CLI ou MCP |

Os comandos de consulta e de reconstrução estão em [Comandos úteis](#-comandos-úteis). **Regra para agentes de IA** ([`CLAUDE.md`](CLAUDE.md), seção "Grafo de conhecimento — obrigatório"): consultar o grafo **antes de qualquer tarefa**, atualizar o grafo e regenerar `graph.html` e `graph.svg` **depois de qualquer alteração** em documentação ou código; tarefa não termina com grafo desatualizado. As imagens de `assets/` (`*.webp`, `*.svg`, `*.png`) ficam fora do grafo de propósito — cada uma custaria um subagente de visão — enquanto `assets/README.md` entra ([`.graphifyignore`](.graphifyignore)). Os quatro arquivos acima são versionados; só o cache e os temporários do pipeline ficam no `.gitignore`.

---

## 🎨 Identidade visual

Guia completo em [`docs/DESIGN.md`](docs/DESIGN.md) e ADR-08 ("Aprovada em briefing"). Nome oficial **Ache Aqui** (não "Acha Aqui" nem "AcharAqui"). Símbolo: duas faixas geométricas interligadas, off-white e laranja — conexão, descoberta, oportunidade. Tipografia de referência: Inter. Laranja é acento, nunca superfície inteira de conteúdo; o dark é cinza neutro, sem preto absoluto.

**Tokens propostos** (DESIGN §3; usar o token, nunca o hex no componente):

| Token | Light | Dark |
|-------|-------|------|
| `--background` | `#FFFFFF` | `#1C1C1E` |
| `--surface` | `#F5F5F5` | `#242426` |
| `--surface-raised` | `#FFFFFF` | `#2C2C2E` |
| `--foreground` | `#12151D` | `#F6F4F0` |
| `--muted-foreground` | `#6B7280` | `#A1A1AA` |
| `--border` | `#E5E7EB` | `#363638` |
| `--brand` | `#FF783D` | `#FF783D` |
| `--brand-foreground` | `#12151D` | `#12151D` |
| `--focus` | `#D95D26` | `#FF9A70` |

`#12151D` é o *midnight* da marca, não o fundo do tema escuro; os boards de `assets/marca/` imprimem valores que nem sempre batem entre si — a tabela acima é a fonte da verdade. Texto branco sobre laranja não é permitido sem verificação de contraste WCAG.

**Arquivos.** Os logos em **SVG** (`assets/logotipos/*.svg`) foram vetorizados a partir dos PNGs originais, com as cores encaixadas exatamente na paleta oficial — `#FF783D` (laranja), `#1C1C1E` (carvão), `#FFFFFF` (branco) e `#F6F4F0` (creme). São **provisórios**: ainda não passaram pela auditoria de padding óptico, monocromia e favicon que DESIGN §2 e §11 exigem antes de uso em produção. Os **WebP** ao lado são os rasters originais (PNGs convertidos, sem cópia dos PNGs no repositório). Variantes: `logo-horizontal-principal.svg` (fundo claro), `logo-horizontal-negativo.svg` (fundo escuro), `simbolo-carvao-laranja.svg` e `simbolo-branco-laranja.svg` (símbolo isolado), além dos lockups verticais. Dimensões, fundo recomendado e descrição de cada board, mockup e tela estão em [`assets/README.md`](assets/README.md). Destino futuro dos assets de produção: `apps/web/public/brand/`.

<p align="center">
  <img src="assets/telas/dashboard-tema-claro.webp" alt="Dashboard em tema claro (referência conceitual)" width="49%">
  <img src="assets/telas/dashboard-tema-escuro.webp" alt="Dashboard em tema escuro (referência conceitual)" width="49%">
</p>

> Mockups e telas são **referência conceitual**: a UI deve refletir a intenção (hierarquia, estados, tokens), não copiar pixels. Conteúdo fictício só em protótipo, nunca em produção. O critério de aceite AC-09 exige background principal `#FFFFFF` no dashboard em tema claro.

---

## 📏 Convenções

Fonte: [`docs/Code-Style.md`](docs/Code-Style.md) (configurações executáveis prevalecem quando existirem) e os guardrails de [`CLAUDE.md`](CLAUDE.md).

- **Zero invenção.** Nunca inventar endpoint, comando, requisito, estado de implementação, experiência, qualificação ou candidatura concluída. Dashboard só exibe contagens obtidas do banco.
- **TypeScript estrito.** `strict`, sem `any` injustificado, `unknown` para dado externo, discriminated unions para estados; imports server-only para domínio; nunca Prisma em Client Component.
- **Zod nas fronteiras.** Payloads HTTP, variáveis de ambiente no boot, saída do coletor e saída da IA são validados por schema antes de uso.
- **Server Components por padrão.** Client Components só para interatividade; React Hook Form + Zod em formulários; tratar loading/empty/error, acessibilidade e os dois temas; não hardcodar hex.
- **Backend fino.** Route Handler → validação → autenticação/autorização → use case → repository → resposta; erros tipados e sanitizados; nunca confiar em `userId` do cliente; nenhum scraping em request.
- **Jobs idempotentes.** Timeouts, retries limitados, logs estruturados e correlação por job/request; reexecução não duplica registros (RB-08).
- **Python isolado.** 3.12+, `ruff`, `pytest`, type hints; adapters pequenos e isolados; `stdout` JSONL válido, `stderr` sanitizado; sem acesso ao banco do produto.
- **Nomes.** Arquivos kebab-case; componentes PascalCase; funções camelCase; constantes UPPER_SNAKE_CASE; UI e documentação em pt-BR; termos técnicos em inglês quando padrão do ecossistema.
- **Testes.** Unitários de matching e normalização; integração para auth, CRUD e idempotência; E2E do fluxo principal; fixtures sem dados pessoais reais; testar falha de fonte e indisponibilidade de IA.
- **Git.** Conventional Commits em português (proposta); PR com requisitos, testes e docs; **sem commit sem pedido**; commits e PRs saem sem autoria nem assinatura de IA (nenhum `Co-Authored-By` de IA, nenhum rodapé "Generated with…").
- **Decisões.** Dúvida em aberto marcada com `[PRECISA ESCLARECER]`; mudança estrutural, de escopo ou de dependência exige ADR (novo ADR substitui, nunca apaga histórico) e atualização do contrato; changelog para alterações relevantes.
- **Segurança por padrão.** Autorização testada, input validado, sem segredos em código/logs/URLs, falhas e timeouts tratados, isolamento entre usuários testado, coleta respeita políticas da fonte (checklist de PR em Security-Guide §10).

### Processo de feature

1. Consultar o grafo (`graphify query`) e ler na ordem SDD → PRD/ADRs → guia do domínio.
2. Criar a spec em `docs/spec/features/<slug>.md` a partir de [`docs/templates/feature/README.md`](docs/templates/feature/README.md), rastreando FR → tela → endpoint → tabela → teste (matriz do SDD §16).
3. Implementar com testes; rodar `lint`, `typecheck`, `test` e `build` quando existirem no `package.json` real.
4. Atualizar docs, [`docs/CHANGELOG.md`](docs/CHANGELOG.md) e o grafo (`/graphify . --update`).
5. Relatar arquivos alterados, verificações **realmente executadas**, pendências, riscos, confirmação de grafo atualizado e ausência de commit.

---

## 🗺️ Roadmap

Prioridades e IDs de [`docs/PRD.md`](docs/PRD.md); comportamento detalhado no SDD §3. Nenhuma etapa está iniciada.

**MVP (P0)** — o que precisa existir para o fluxo vertical:

- `FR-AUTH-01` login e sessão segura · `FR-PROF-01` perfil profissional · `FR-CV-01` importar PDF/DOCX, extrair e revisar fatos.
- `FR-SRCH-01` CRUD de buscas (cargo, local, modalidade, senioridade, termos, frequência) · `FR-SRCH-02` execução manual e agendada com histórico.
- `FR-JOB-01` coletar/importar e normalizar vagas com origem e URL · `FR-JOB-02` deduplicar por fonte/ID e URL canônica · `FR-JOB-03` filtrar, ordenar, visualizar e ignorar.
- `FR-MATCH-01` score determinístico com justificativa · `FR-SAVE-01` salvar e remover vagas · `FR-APP-01` registrar candidatura manual e atualizar status · `FR-STAT-01` dashboard com métricas reais.

**P1** — `FR-CV-02` proposta de currículo adaptado só com fatos verificados · `FR-CV-03` editar, aprovar e exportar documento · `FR-AI-01` provedor de IA local/opcional com fallback sem IA · `FR-SET-01` fontes, periodicidade e privacidade.

**P2** — `FR-AUTO-01` preencher formulários com revisão e autorização por operação · `FR-AUTO-02` confirmar resultado do envio por evidência. Sempre sem bypass de CAPTCHA e sem envio em massa.

**Pós-MVP** ([`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md), SDD §2, [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)) — documentos avançados, automação assistida de formulários, notificações e analytics; RBAC completo; coletor como serviço HTTP interno autenticado (via ADR); escala horizontal do worker só depois de métricas.

**Plano de execução** (SDD §15): as seis janelas com *gates* listadas em [Setup local](#️-setup-local), 12h como objetivo e não garantia. **Regra de corte:** se a coleta externa bloquear, manter importação manual e tratar a integração de fonte como P1; não prometer automação de candidatura nesse ciclo.

**Definição de pronto do MVP** (critérios de aceite do PRD): perfil e currículo revisado persistem após reinício; busca salva e execução manual geram histórico e estados claros; a mesma vaga em duas buscas não cria duas entidades globais; cada score mostra fatores positivos e lacunas sem afirmar precisão científica; dashboard só exibe contagens do banco; candidatura manual registrada sem automação externa; sistema funciona sem Ollama ou API paga.

**Fora de escopo no P0:** envio autônomo em massa, bypass de CAPTCHA, scraping indiscriminado, assinatura SaaS, app mobile nativo, recomendação treinada em dados de terceiros.

---

## 🆘 Ajuda

- **Dúvida de escopo** → [`docs/PRD.md`](docs/PRD.md) e [`docs/spec/spec-driven-development.md`](docs/spec/spec-driven-development.md) respondem; o SDD prevalece como contrato.
- **Divergência entre documentos ou entre doc e intenção** → alinhar antes de implementar; não inventar regra de negócio. Mudança estrutural pede ADR.
- **Segurança** → [`SECURITY.md`](SECURITY.md) para reporte responsável (canal privado ainda pendente), [`docs/Security-Guide.md`](docs/Security-Guide.md) para desenvolver com segurança. Nunca publique vulnerabilidade explorável em issue pública.
- **Agentes de IA** → [`CLAUDE.md`](CLAUDE.md) e [`docs/AGENTS.md`](docs/AGENTS.md); mapa de "o que alterar → o que ler" em AGENTS.
- **Onde fica X** → `graphify query "<pergunta>" --graph graphify/graph.json` ou [`graphify/GRAPH_REPORT.md`](graphify/GRAPH_REPORT.md).

**Pendências abertas** — todos os `[PRECISA ESCLARECER]` da documentação, consolidados (fonte entre parênteses):

- Fontes de vagas autorizadas prioritárias, limites e concorrência por fonte (PROJECT_CONTEXT, ARCHITECTURE, SDD §17, Security-Guide §11).
- Single-user ou multiusuário no primeiro release e política de autenticação multiusuário (PROJECT_CONTEXT, ARCHITECTURE, SDD §2 e §17, Security-Guide §11).
- Estratégia final de autenticação: Auth.js versus login local; mecanismo a ratificar em `User` (ARCHITECTURE, SDD §16 e §17, DATABASE).
- Política de retenção e exclusão de currículos e dados pessoais (PROJECT_CONTEXT, SDD §12 e §17, DATABASE, Security-Guide §8 e §11).
- Licença e titular do projeto (LICENSE-NOTE, PROJECT_CONTEXT, SDD §17, Security-Guide §11).
- Tamanho máximo de upload de currículo (SDD §17).
- Critério mensurável de qualidade do matching (SDD §17).
- Infraestrutura mínima suportada, incluindo versões mínimas de Node, pnpm, Python e Docker (SDD §17).
- Armazenamento de arquivos: volume local versus S3 compatível (ARCHITECTURE).
- Provedor de e-mail (Security-Guide §11).
- Canal privado para reporte de vulnerabilidades e prazos de divulgação coordenada (SECURITY).
- RPO/RTO definidos antes de produção (DEPLOY).
- Auditoria dos SVGs (padding óptico, monocromia, favicon) antes de uso em produção (DESIGN §2 e §11, ADR-08).
- Pastas `backend/`, `frontend/` e `database/` vazias na raiz, fora do layout documentado (este README).

---

## 📖 Documentação

Padrão de documentação AEX: camada fina e autoritativa que resume e aponta para o detalhe. Índice por tema em [`docs/INDEX.md`](docs/INDEX.md).

| Documento | Conteúdo |
|-----------|----------|
| [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) | Problema, público, proposta de valor, objetivos, hipóteses, métricas, riscos e pendências |
| [`CLAUDE.md`](CLAUDE.md) · [`docs/AGENTS.md`](docs/AGENTS.md) | Regras para agentes de IA: grafo obrigatório, guardrails, processo de feature, mapa "alteração → leitura" |
| [`docs/INDEX.md`](docs/INDEX.md) | Índice da documentação por tema |
| [`docs/PRD.md`](docs/PRD.md) | Personas, requisitos funcionais (FR-*) e não funcionais (NFR-*), fluxos, critérios de aceite, fora de escopo |
| [`docs/spec/spec-driven-development.md`](docs/spec/spec-driven-development.md) | Contrato de execução: atores, FRs detalhados, restrições (CON-*), telas (UI-*), fluxos, regras de negócio (RB-*), critérios (AC-*), plano, matriz de rastreabilidade, pendências |
| [`docs/templates/feature/README.md`](docs/templates/feature/README.md) | Modelo de spec por feature (copiar para `docs/spec/features/<slug>.md`) |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Camadas e proibições, contrato Python ↔ worker, modelo de jobs, isolamento de módulos, integrações, escala, decisões abertas |
| [`docs/DECISIONS.md`](docs/DECISIONS.md) | ADR-01 a ADR-09: contexto, decisão, alternativas e consequências |
| [`docs/API.md`](docs/API.md) | Catálogo HTTP `/api/v1` planejado, convenções de envelope e erros, idempotência |
| [`docs/DATABASE.md`](docs/DATABASE.md) | Entidades, relações, índices, migrações e segurança do modelo lógico |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Princípios, marca, tokens, tipografia, componentes, layout, temas, acessibilidade, assets |
| [`docs/Code-Style.md`](docs/Code-Style.md) | Portões, TypeScript, nomes, frontend, backend, worker, Python, testes, Git |
| [`docs/Security-Guide.md`](docs/Security-Guide.md) · [`SECURITY.md`](SECURITY.md) | Como desenvolver com segurança · como reportar vulnerabilidades |
| [`docs/DEPLOY.md`](docs/DEPLOY.md) · [`docs/ENVIRONMENT.md`](docs/ENVIRONMENT.md) | Runbook self-hosted planejado, backup, rollback, checklist · catálogo de variáveis de ambiente |
| [`docs/CHANGELOG.md`](docs/CHANGELOG.md) | Histórico de mudanças (Keep a Changelog) — **a fonte mais atual do repositório** |
| [`graphify/GRAPH_REPORT.md`](graphify/GRAPH_REPORT.md) | Relatório do grafo de conhecimento: *god nodes*, comunidades, perguntas sugeridas |
| [`assets/README.md`](assets/README.md) | Inventário da identidade visual: formatos, dimensões, fundo recomendado, avisos |
| [`LICENSE-NOTE.md`](LICENSE-NOTE.md) | Licença pendente de decisão; nenhuma licença concedida |

**Ordem de leitura sugerida:** [`CLAUDE.md`](CLAUDE.md) → [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) → [`docs/PRD.md`](docs/PRD.md) → [`docs/spec/spec-driven-development.md`](docs/spec/spec-driven-development.md) → [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) e [`docs/DECISIONS.md`](docs/DECISIONS.md) → guia do domínio que você vai tocar (API, banco, design, segurança, código) → [`graphify/GRAPH_REPORT.md`](graphify/GRAPH_REPORT.md) → [`docs/CHANGELOG.md`](docs/CHANGELOG.md).

---

<p align="center">

**Licença:** a definir ([`LICENSE-NOTE.md`](LICENSE-NOTE.md)). O titular e os termos do Ache Aqui ainda não foram escolhidos; este repositório não concede licença. Decidir explicitamente (MIT, Apache-2.0, proprietária ou outra) antes de publicar.

</p>

<small>Última atualização: 09/novembro/2026</small>
