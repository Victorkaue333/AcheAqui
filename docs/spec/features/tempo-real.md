# Feature — Atualização em tempo real (SSE)

## Identificação
- Nome: Eventos em tempo real
- Responsável: Victor
- Status: em desenvolvimento
- IDs: FR-STAT-01, NFR (observabilidade), ADR-13
- Prioridade: P2

## Resultado esperado
Quando o coletor grava vagas novas, o Dashboard e Explorar vagas atualizam sozinhos: contador sobe com animação, lista recebe as novas no topo, "Última coleta" muda. Sem recarregar.

## Decisão (ADR-13)
Server-Sent Events, não Socket.IO: o backend é Next.js com `next start` (sem servidor custom), SSE é HTTP puro, passa pelo proxy e pelo Compose sem dependência nova. Se um dia houver mensagens do cliente para o servidor, reavaliar WebSocket.

## Contratos
| Tela | Endpoint | Comportamento |
|---|---|---|
| Todas (hook `useEvents`) | `GET /api/events` (backend) | `text/event-stream`; a cada 3 s compara `count(Job)`, `max(Job.createdAt)`, `max(SearchRun.startedAt)`, `count(Application)` e emite `event: jobs` `{total, newSince, latestIds[]}`, `event: run` `{status, source, startedAt}`, `event: applications` `{total}`; `event: ping` a cada 25 s; encerra limpo quando o cliente fecha |
| Frontend | `GET /api/events` (rota própria do frontend, fora do `/api/proxy`) | repassa o stream do backend com `x-api-token`, `Content-Type: text/event-stream`, `Cache-Control: no-cache`, sem buffer |
| Dashboard / Vagas | `EventSource('/api/events')` | em `jobs`: refetch de `stats`/`jobs`, contador anima do valor antigo ao novo, item novo entra com destaque; em `run`: atualiza "Última coleta"; reconexão automática do `EventSource` |

## Regras
- Polling do banco só no servidor (um loop por conexão, 3 s); clientes não fazem polling.
- `prefers-reduced-motion` desliga a animação do contador.
- Sem token no cliente: o stream do frontend injeta `API_TOKEN` no servidor.

## Testes
- Manual: com o worker ligado, criar uma busca e ver as vagas entrarem sem reload; `curl -N` no stream mostra `event: ping`.

## Evidências de entrega
- Backend: `backend/src/app/api/events/route.ts` (`guard()`, `ReadableStream`, um loop de 3 s por conexão sem sobreposição; 1º ciclo é linha de base silenciosa; compara `count(Job)`, `max(Job.createdAt)`, último `SearchRun` (`startedAt`+`status`) e `count(Application)` como string; emite `jobs {total,newSince,latestIds[≤20]}`, `run {status,source,startedAt}`, `applications {total}`; `ping` a cada 25 s; `retry: 5000`; encerra em `request.signal` abort e em `cancel()`; `Cache-Control: no-cache, no-transform`, `X-Accel-Buffering: no`, `force-dynamic`, runtime Node).
- Frontend: `frontend/src/app/api/events/route.ts` (fora do `/api/proxy`, injeta `x-api-token` de `API_TOKEN` no servidor, usa `BACKEND_INTERNAL_URL`, repassa o corpo sem buffer, `signal: req.signal` cancela o upstream quando a aba fecha; 502 se o backend falhar).
- Hook: `frontend/src/lib/useEvents.ts` (uma única `EventSource` por aba compartilhada por Shell e páginas; fecha com a aba oculta (`visibilitychange`) e em `pagehide`, reabre e recarrega ao voltar; reconexão com backoff 1 s→30 s quando o navegador desiste após resposta não-200; `reconnect` dispara recarga para cobrir eventos perdidos).
- Consumo: Dashboard (`jobs` → stats + lista, contador anima, linhas novas com destaque e selo "Nova"; `run` → "Última coleta" e buscas; `applications` → stats/salvas), Explorar vagas (`jobs` → recarrega a página atual com destaque), Minhas buscas (`run` → histórico), Shell (`applications` → contador de salvas).
- Verificação executada: `npm run -s typecheck` na raiz passou.
- Não executado: worker ligado com vagas entrando sem reload, `curl -N` mostrando `event: ping`, e confirmação de que a compressão do `next start` não segura os eventos (mitigado com `no-transform`).
