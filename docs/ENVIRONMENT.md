# ENVIRONMENT — Ache Aqui

> Catálogo **proposto**. Após implementação, `.env.example` será fonte da verdade e deverá espelhar este arquivo. Nenhum segredo real aqui.

| Variável | Serviço | Descrição | Obrigatória |
|---|---|---|---|
| `DATABASE_URL` | web/worker | URL PostgreSQL privada | Sim |
| `REDIS_URL` | web/worker | Redis para filas | Sim |
| `AUTH_SECRET` | web | Segredo de sessão Auth.js, se adotado | Sim |
| `AUTH_URL` | web | Origem pública correta | Conforme auth |
| `APP_BASE_URL` | web | URL da aplicação | Sim |
| `STORAGE_DIR` | web/worker | Volume privado de currículos | Sim |
| `COLLECTOR_COMMAND` | worker | Comando do coletor Python | Sim |
| `COLLECTOR_TIMEOUT_MS` | worker | Timeout máximo | Sim |
| `SEARCH_MAX_CONCURRENCY` | worker | Concorrência global | Sim |
| `AI_PROVIDER` | worker | `none` ou `ollama` inicialmente | Não |
| `OLLAMA_BASE_URL` | worker | Endpoint interno opcional | Não |
| `OLLAMA_MODEL` | worker | Modelo escolhido | Não |
| `LOG_LEVEL` | todos | Nível de log sem PII | Não |
| `TZ` | containers | Preferir UTC; apresentação por fuso do usuário | Não |

## Regras
`NEXT_PUBLIC_*` é público; nunca colocar segredo nesse prefixo. Não imprimir `.env` em logs. Segredos via arquivo/secret manager de implantação; permissões mínimas. Validar variáveis no boot com schema.

## Ambientes
Local, staging opcional e produção self-hosted. Cada ambiente com DB/Redis/storage separados. Mudança de variável exige atualização simultânea deste catálogo e `.env.example`.
