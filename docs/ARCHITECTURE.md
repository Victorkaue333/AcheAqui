# ARCHITECTURE — Ache Aqui

> Arquitetura **proposta**; decisões em [`DECISIONS.md`](DECISIONS.md). Sem serviços implementados neste pacote.

## Visão geral
Monorepo pnpm; separação entre frontend e backend por camadas, mantendo Next.js como runtime web/BFF. Worker TypeScript separado executa jobs. Python é adaptador de coleta, não segundo domínio/API pública.

## Diagrama de componentes
```mermaid
flowchart TD
 U[Browser] --> W[Next.js UI + BFF]
 W --> AUTH[Auth.js - proposta]
 W --> D[(PostgreSQL / Prisma)]
 W --> R[(Redis / BullMQ)]
 R --> Q[Worker TypeScript]
 Q --> C[Coletor Python isolado]
 C --> S[Fontes permitidas]
 Q --> AI[IA opcional Ollama / provider]
 Q --> D
 W --> F[Storage privado local]
```

## Camadas e responsabilidades
| Camada | Responsabilidade | Proibido |
|---|---|---|
| `apps/web/src/app` | Rotas, páginas e handlers | Regras de negócio extensas no JSX |
| `apps/web/src/features` | Componentes, formulários, estado de UI | SQL e segredos |
| `apps/web/src/server/modules` | Casos de uso, autorização, contratos e persistência | Dependência de componentes React |
| `apps/worker` | Agendamento, orquestração, retentativas | HTTP request longo |
| `services/collector` | Buscar, extrair e normalizar dados públicos autorizados | Acesso direto ao DB/credenciais de usuários |
| `packages/contracts` | Schemas e tipos de fronteira | Lógica de produto |
| `prisma` | Modelo e migrations | SQL improvisado no UI |

## Contrato Python ↔ worker
Invocação como subprocesso isolado (MVP) via JSONL em stdout, stderr para diagnóstico sanitizado; stdin/config por arquivo temporário seguro ou parâmetros não secretos. Saída por vaga: `source`, `externalId?`, `url`, `title`, `company`, `location?`, `workMode?`, `description?`, `postedAt?`, `collectedAt`. Validar com schema no Node. Timeout, máximo de registros e exit code explícitos. Alternativa futura: serviço interno HTTP autenticado via ADR.

## Modelo de jobs
`search.run` → `source.collect` → `jobs.normalize` → `jobs.match`; chave de idempotência `searchId + janela + fonte`; retries exponenciais limitados; cancelamento; estados `queued/running/succeeded/partial/failed/cancelled`.

## Isolamento de módulos
`auth`, `profile`, `resumes`, `searches`, `jobs`, `matching`, `saved-jobs`, `applications`, `settings`, `observability`. Comunicação via casos de uso/contratos, não import de componentes.

## Integrações externas
Preferir APIs, feeds e páginas com acesso permitido; respeitar termos, robots quando aplicável, rate limits e política de privacidade. Adaptadores por fonte com capability flags. Falha em uma fonte não bloqueia outras.

## Estratégia de escala
Primeiro uma instalação e um banco; processos web/worker/collector independentes no Compose. Escalar worker horizontalmente apenas após métricas; não introduzir microserviços sem necessidade.

## Decisões abertas
[PRECISA ESCLARECER] Single-user ou multiuser no MVP; Auth.js versus login local alternativo; provedores de coleta iniciais; armazenamento em volume versus S3 compatível; limite de concorrência por fonte.
