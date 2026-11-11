# Feature — Fila diária de candidaturas (com consentimento por vaga)

## Identificação
- Nome: Pipeline diário
- Responsável: Victor
- Status: em desenvolvimento
- IDs: FR-SAVE-01, FR-APP-01, FR-AUTO-01, FR-AI-01, ADR-12; guardrails 2 e 3
- Prioridade: P1

## Problema e resultado esperado
Meta do usuário: ~30 candidaturas por dia. Portais (LinkedIn, Indeed) proíbem bots e o produto não envia sem consentimento. Resultado: todo dia o sistema monta uma fila com as N vagas mais compatíveis ainda não tratadas, prepara currículo (e carta, se IA) para cada uma, e o usuário percorre a fila aprovando uma a uma: abre a vaga, aplica no portal, marca "Candidatei-me". Limite diário configurável.

## Contratos
| Tela | Endpoint | Payload / resposta |
|---|---|---|
| Candidaturas → "Fila de hoje" | `POST /api/pipeline/plan` (corpo vazio) | seleciona até `DAILY_APPLY_TARGET` (padrão 30) − aplicadas hoje − já na fila pendente de hoje, entre vagas com `JobMatch.score >= MIN_SCORE` do primeiro perfil, não ignoradas, `duplicateOfId` nulo e sem nenhuma `Application`; ordem score desc, depois mais recente, depois id; cria só `Application{status:'SAVED', notes:'fila YYYY-MM-DD'}` em uma transação; resposta `{planned, skipped, date, target}` (`skipped` = elegíveis que ficaram fora pelo limite). 409 sem perfil |
| Candidaturas | `GET /api/pipeline/today` | `{date, target, planned, applied, remaining, items:[{application, job, score, variantId}]}`; `items` = Applications com `notes` do dia (qualquer status), ordenadas por score; `applied` = Applications com status ≠ SAVED atualizadas hoje; `variantId` = ResumeVariant DRAFT/APPROVED mais recente da vaga ou `null` |
| Candidaturas → "Preparar currículo" | `POST /api/resume-variants` `{jobId}` | variante determinística criada **sob demanda** (não no `plan`); depois link para `/curriculos` |
| Candidaturas → "Gerar carta" | `POST /api/resume-variants/ai` `{id, kind:'cover'}` | cria a variante antes, se faltar; mostra `{proposal, model}` só como proposta (não salva); 503 com IA desligada vira mensagem |
| Candidaturas → "Candidatei-me" / select de status | `PATCH /api/applications` `{id, status}` | só por clique do usuário |

> Desvio aprovado em relação à versão inicial desta spec: o `plan` não cria a variante de currículo nem dispara IA em segundo plano; ambos ficam sob demanda na tela (RB-PD-3 vira "IA sob demanda"). `hasAiProposal` e `{limit?}` saíram do contrato.

## Regras de negócio
- RB-PD-1: nenhuma candidatura é enviada pelo sistema; `APPLIED` só por ação explícita do usuário na tela.
- RB-PD-2: limite diário conta Applications com status ≠ SAVED atualizadas hoje (fuso do servidor); `plan` não ultrapassa `target - applied - pendentes da fila de hoje` (repetir o `plan` completa a fila, não a duplica).
- RB-PD-3: a IA (quando configurada) gera a carta sob demanda, por clique; falha ou IA desligada não bloqueia a fila.
- RB-PD-4: `DAILY_APPLY_TARGET` em env (compose e `.env.example`).

## Testes
- Unit: seleção respeita limite, exclui ignoradas/duplicatas/já tratadas, ordena por score.
- Manual: planejar, aprovar 1, verificar contador e que `GET today` reflete.

## Fora de escopo
- Preenchimento automático de formulários (FR-AUTO-01 completo). `[PRECISA ESCLARECER: automação assistida via API oficial de ATS]`

## Evidências de entrega
- Código: `backend/src/lib/pipeline.ts` (seleção pura `selectForPlan`, `dailyTarget`, `dayKey`/`queueNote`), `backend/src/app/api/pipeline/plan/route.ts`, `backend/src/app/api/pipeline/today/route.ts`, `frontend/src/app/candidaturas/page.tsx` (seção "Fila de hoje"). `applications/route.ts` sem alteração.
- Unit: `backend/src/lib/pipeline.test.mjs` (limite, exclusões, `target - applied - fila`, desempate, imutabilidade, meta padrão, chave do dia). `npm test` na raiz: 10/10 passando (2026-11-11).
- `npm run -s typecheck` na raiz (backend + frontend): sem erros (2026-11-11).
- Não verificado: teste manual (planejar, aprovar 1, conferir contador e `GET today`) e rotas contra banco real; a rota `resume-variants/ai` pertence a outra entrega.
- Limites conhecidos: dia no fuso do servidor (container em UTC muda o "hoje" às 21h em Brasília) `[PRECISA ESCLARECER: fuso do dia da meta]`; `applied` conta qualquer mudança de status do dia, inclusive de candidaturas antigas; sem índice único em `Application.jobId`, dois `plan` simultâneos podem duplicar uma vaga.
