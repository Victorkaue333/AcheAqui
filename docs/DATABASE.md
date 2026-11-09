# DATABASE — Ache Aqui

> Modelo lógico proposto; fonte da verdade após implementação será `prisma/schema.prisma` e migrations versionadas.

## Visão geral
PostgreSQL, Prisma, UUID, `createdAt`/`updatedAt`, timestamps UTC. Isolamento por `userId` para todos os dados privados, mesmo em instalação inicialmente individual.

## Entidades
| Entidade | Campos centrais | Restrições |
|---|---|---|
| `User` | id, email, passwordHash?, createdAt | email único; mecanismo de auth a ratificar |
| `Profile` | id, userId, headline, summary, location | userId único |
| `Experience` | id, profileId, company, role, startAt, endAt, description | ordem cronológica |
| `Education` | id, profileId, institution, degree, dates | vínculo perfil |
| `Skill` | id, profileId, name, level? | normalização futura |
| `Resume` | id, userId, fileKey, mime, sha256, parseStatus, reviewedAt | arquivo privado |
| `ResumeFact` | id, resumeId, type, valueJson, verified | não usar fato não revisado |
| `Search` | id, userId, name, filtersJson, intervalMinutes, enabled | filtro validado |
| `SearchRun` | id, searchId, status, startedAt, finishedAt, countsJson | histórico imutável |
| `JobSource` | id, key, enabled, configJson | chave única |
| `Job` | id, sourceId, externalId?, canonicalUrl, title, company, description, collectedAt | índice único por fonte+ID quando disponível; URL canônica alternativa |
| `SearchJob` | searchId, jobId, firstSeenAt | PK composta |
| `JobMatch` | id, userId, jobId, profileVersion, score, explanationJson | único por versão |
| `SavedJob` | userId, jobId, savedAt | PK composta |
| `Application` | id, userId, jobId, status, appliedAt?, notes | histórico separado |
| `ApplicationEvent` | id, applicationId, fromStatus, toStatus, actor, at | trilha auditável |
| `TaskExecution` | id, queue, jobKey, status, attempts, errorCode? | sem payload sensível em log |
| `AppSetting` | id, userId?, key, valueJson | segredos não em JSON plaintext |

## Diagrama
```mermaid
erDiagram
 USER ||--|| PROFILE : owns
 USER ||--o{ RESUME : uploads
 USER ||--o{ SEARCH : creates
 SEARCH ||--o{ SEARCH_RUN : executes
 SEARCH ||--o{ SEARCH_JOB : finds
 JOB ||--o{ SEARCH_JOB : appears
 USER ||--o{ JOB_MATCH : receives
 JOB ||--o{ JOB_MATCH : scored
 USER ||--o{ SAVED_JOB : saves
 JOB ||--o{ SAVED_JOB : saved
 USER ||--o{ APPLICATION : tracks
 JOB ||--o{ APPLICATION : applied
 APPLICATION ||--o{ APPLICATION_EVENT : records
```

## Índices e integridade
`Job(sourceId, externalId)` parcial quando ID existe; hash de URL canônica quando não existe; `SearchRun(searchId, startedAt desc)`; `JobMatch(userId, score desc)`; `Application(userId, status)`; transações para vincular vaga a buscas. Evitar deletar vaga global quando usuário a descarta.

## Migrações
Migrations Prisma versionadas e revisadas; backup antes de alterações destrutivas; rollback via restore ou migration corretiva, nunca `db push` em produção. Retenção e exclusão de currículos precisam de política aprovada.

## Segurança
Isolamento obrigatório em toda query por usuário, inclusive joins; arquivo armazenado por chave privada; criptografia em trânsito e proteção de volume/backup. RLS pode ser adicionada como defesa em profundidade, não substitui autorização na API.
