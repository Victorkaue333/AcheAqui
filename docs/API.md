# API — Ache Aqui

> **Contrato HTTP planejado**, não endpoints existentes. Versão `/api/v1`; JSON; autenticação por sessão segura; validação Zod no servidor. O SDD define rastreabilidade.

## Convenções
- Sucesso: `{ "data": ..., "meta"?: ... }`; erro: `{ "error": { "code": "...", "message": "...", "requestId": "...", "details"?: ... } }`.
- Paginação por cursor onde necessário; filtros por query; timestamps ISO 8601 UTC; IDs UUID.
- Nunca retornar stack trace, segredos, caminho interno ou texto bruto de currículo em logs.
- `401` sem sessão, `403` sem permissão, `404` recurso ausente/não autorizado, `409` conflito, `422` validação, `429` limite, `503` dependência.

## Endpoints propostos
| Método | Rota | Uso | FR |
|---|---|---|---|
| GET | `/api/v1/health` | Liveness sem dados sensíveis | NFR-01 |
| GET/PATCH | `/api/v1/profile` | Ler/atualizar perfil | FR-PROF-01 |
| POST | `/api/v1/resumes` | Upload validado de currículo | FR-CV-01 |
| GET | `/api/v1/resumes` | Listar currículos | FR-CV-01 |
| POST | `/api/v1/resumes/{id}/extract` | Iniciar extração | FR-CV-01 |
| POST | `/api/v1/resumes/{id}/confirm` | Confirmar fatos extraídos | FR-CV-01 |
| GET/POST | `/api/v1/searches` | Listar/criar buscas | FR-SRCH-01 |
| GET/PATCH/DELETE | `/api/v1/searches/{id}` | Gerenciar busca | FR-SRCH-01 |
| POST | `/api/v1/searches/{id}/runs` | Executar busca | FR-SRCH-02 |
| GET | `/api/v1/searches/{id}/runs` | Histórico | FR-SRCH-02 |
| GET | `/api/v1/jobs` | Explorar vagas | FR-JOB-03 |
| GET | `/api/v1/jobs/{id}` | Detalhe e origem | FR-JOB-03 |
| GET | `/api/v1/jobs/{id}/match` | Score e explicação | FR-MATCH-01 |
| POST/DELETE | `/api/v1/jobs/{id}/save` | Salvar/remover | FR-SAVE-01 |
| GET/POST | `/api/v1/applications` | Pipeline e registro manual | FR-APP-01 |
| PATCH | `/api/v1/applications/{id}` | Atualizar status | FR-APP-01 |
| GET | `/api/v1/dashboard/summary` | Métricas reais | FR-STAT-01 |
| GET/PATCH | `/api/v1/settings` | Configurações | FR-SET-01 |

## Exemplo de criação de busca
```json
{"name":"Estágio remoto","query":"Desenvolvedor Full Stack","seniority":["intern"],"workModes":["remote"],"regions":["BR"],"keywords":["Python","React"],"intervalMinutes":360,"enabled":true}
```

## Segurança e idempotência
Mutação exige sessão, validação de propriedade, proteção CSRF compatível com mecanismo de sessão e rate limiting. Iniciar execução aceita `Idempotency-Key` e retorna `202` com ID da execução. Não expor endpoint de disparo direto de scraping sem autorização.

## Evolução
Contratos de geração documental e automação P1/P2 exigem spec de feature antes de publicação. Quando o código existir, este catálogo deverá espelhar rotas reais.
