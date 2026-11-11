# Feature — Busca melhor e mais fontes

## Identificação
- Nome: Busca local, execução sob demanda, dedupe e fontes por API
- Responsável: Victor
- Status: em desenvolvimento
- IDs: FR-SRCH-01, FR-SRCH-02, FR-JOB-01, FR-JOB-02, FR-JOB-03, FR-SET-01, ADR-03, ADR-09
- Prioridade: P0

## Problema e resultado esperado
A busca local só olha título/empresa; não há filtros, ordenação por score, "ignorar", nem execução imediata; o worker guarda o "último run" em memória e re-executa tudo a cada restart; só existe Indeed via JobSpy; duplicatas entre fontes viram vagas repetidas. Resultado: filtros e ordenação úteis, "Executar agora", histórico de execuções por fonte, dedupe marcado (nunca apagado) e fontes extras só por API documentada.

## Contratos (fixos; frontend e backend implementam o mesmo)
| Tela | Endpoint | Payload / resposta |
|---|---|---|
| Explorar vagas | `GET /api/jobs?q&modality&source&days&sort=score\|recent&page&ignored=0\|1` | `q` busca em título, empresa, descrição e localização; resposta `{items:[{...job, score:number\|null, ignored, duplicateOfId}], total, page, pageSize, sources:string[]}`; por padrão oculta `ignored=true` e `duplicateOfId != null` |
| Explorar vagas | `PATCH /api/jobs` `{id, ignored:boolean}` | vaga atualizada |
| Minhas buscas / Dashboard | `POST /api/searches/run` `{id}` | grava `Search.runRequestedAt = now()`; resposta: a busca |
| Minhas buscas | `GET /api/searches` | cada busca traz `runs` (últimas 5 `SearchRun`, mais recente primeiro) e `lastRun` |
| Worker | `GET /api/searches` → due se `runRequestedAt` presente, ou sem run SUCCESS, ou último run mais antigo que `intervalHours` | — |
| Worker | `POST /api/internal/ingest` `{searchId, source, jobs[]}` | marca duplicatas por `fingerprint` (título+empresa normalizados) com `duplicateOfId`; nunca apaga; resposta `{created, updated, duplicates}` |
| Worker | `POST /api/internal/runs` `{searchId, source, status, found, error}` | cria `SearchRun` com `source`, `finishedAt = now()`, e limpa `runRequestedAt` da busca |

## Fontes (ADR-09: só meios documentados)
- `SOURCES` (env, padrão `jobspy_indeed,remotive,arbeitnow`): lista de adaptadores ativos em `python/sources/`.
- Sem chave a fonte fica desligada e é reportada como não testada: `ADZUNA_APP_ID`/`ADZUNA_APP_KEY`, `JOOBLE_KEY`.
- Cada adaptador: `fetch(search) -> list[dict]` com `title, company, description, url, location, modality, salary, seniority, publishedAt, source, sourceId`; parsers testados com respostas salvas em `python/tests/fixtures/`.
- User-Agent genérico, sem nome ou e-mail do usuário.

## Regras de negócio
- RB-SF-1: `last run` vem do banco (`SearchRun`), nunca de memória.
- RB-SF-2: duplicata é marcada, não apagada (candidaturas e variantes apontam para a vaga).
- RB-SF-3: "ignorar" só esconde; reversível.
- RB-SF-4: `seniority` e `technologies` da busca são passados ao coletor quando a fonte suporta.

## Testes
- Unit: fingerprint normaliza acentos/caixa/pontuação; dedupe entre fontes; due-check do worker (unit em Python, `python -m unittest`).
- Parsers de cada fonte com fixture salva.

## Fora de escopo
- Tela "Configurações" de fontes (FR-SET-01 completo). `[PRECISA ESCLARECER: fontes pagas]`

## Evidências de entrega
- UI (frontend): `frontend/src/app/vagas/page.tsx` envia `q, modality, source, days, sort=recent|score, page, ignored=1` (filtros e ordenação voltam à página 1; opções de fonte vêm de `sources`; selo de score quando `score != null`; "Ignorar"/"Desfazer" via `PATCH /api/jobs {id, ignored}` mantendo a linha esmaecida; "Mostrar ignoradas"; mantém `?q=` da busca global, "Preparar currículo" e "Adicionar vaga"). `frontend/src/app/buscas/page.tsx`: "Executar agora" (`POST /api/searches/run {id}`, selo "Na fila" enquanto `runRequestedAt`) e histórico `runs` (status, fonte, encontradas, início, erro). Dashboard: "Executar agora" no painel "Minhas buscas". Campos novos tratados como opcionais (funciona com backend antigo). Verificação: `npm run -s typecheck` passou; teste no navegador não executado.
- Backend, worker e coletor:
  - Endpoints: `backend/src/app/api/jobs/route.ts` (GET com `q`/filtros/`sort`/`ignored`, `score`, `sources`; PATCH `ignored`), `backend/src/app/api/searches/route.ts` (`runs` últimas 5 + `lastRun`), `backend/src/app/api/searches/run/route.ts`, `backend/src/app/api/internal/ingest/route.ts` (fingerprint, `duplicateOfId`, `{created, updated, duplicates}`), `backend/src/app/api/internal/runs/route.ts` (`source`, `finishedAt`, limpa `runRequestedAt`).
  - Libs: `backend/src/lib/dedupe.ts` (fingerprint e escolha da original); `backend/src/lib/matching.ts` usa `SKILLS` (termo canônico → sinônimos), com `TERMS`/`detectSkills`/`match` na mesma assinatura.
  - Coletor: `python/worker.py` (due-check pelo banco, uma ingestão + um run por busca×fonte, erro sem segredos) e `python/sources/` (`base.py`, `jobspy_indeed`, `remotive`, `arbeitnow`, `adzuna`, `jooble`).
  - Fontes e documentação oficial consultada em 2026-11-11:
    - `remotive`: https://github.com/remotive-io/remote-jobs-api; fixture real `python/tests/fixtures/remotive.json` (cortada para 2 vagas). Cache de 6 h por consulta (limite de ~4 chamadas/dia).
    - `arbeitnow`: https://www.arbeitnow.com/blog/job-board-api (+ `meta.info` da resposta); fixture real `arbeitnow.json` (2 vagas). A API não busca por texto: filtro local por palavras e modalidade; cache de 1 h.
    - `jobspy_indeed`: https://github.com/speedyapply/JobSpy; fixture **sintética** (o scraping do Indeed não foi executado).
    - `adzuna`: https://developer.adzuna.com/docs/search; fixture **sintética**; liga só com `ADZUNA_APP_ID`+`ADZUNA_APP_KEY`; **não testada** contra a API. `[PRECISA ESCLARECER: país fixo "br"; lista oficial de países não confirmada]`
    - `jooble`: https://jooblehelpcenter.freshdesk.com/en/support/solutions/articles/60001448238-rest-api-documentation; fixture **sintética**; liga só com `JOOBLE_KEY`; **não testada** contra a API (a chave é por domínio de país).
  - Verificações executadas: `npm run -s typecheck` (ok), `npm test` (25/25), `python -I -m unittest discover -s python/tests -t python` (18/18); `fetch()` de `remotive` e `arbeitnow` contra a API real (sem backend).
  - Não verificado: rotas contra banco (não há banco descartável), worker ponta a ponta, `next build`, Indeed/Adzuna/Jooble ao vivo.
  - Desvios: (1) sem nenhum run SUCCESS, o worker espera 15 min desde a última falha antes de tentar de novo, para não martelar uma fonte com erro a cada ciclo; (2) `ignored=1` mostra tudo (ignoradas e duplicatas); (3) RB-SF-4: nenhuma fonte tem parâmetro documentado de senioridade/tecnologias, então só `query`, `location` e `modality` são repassados; (4) `Job.source` mantém o padrão maiúsculo existente (`JOBSPY_INDEED`, `REMOTIVE`, ...) e `SearchRun.source` usa o nome do adaptador (`remotive`); (5) vagas antigas sem `fingerprint` só entram no dedupe quando forem reingeridas; (6) a lista de skills ficou em `SKILLS` no próprio `matching.ts`, não em JSON, para não depender de import de JSON no build do Next.
