# DECISIONS — Ache Aqui

> ADRs estáveis. Alteração de decisão cria novo ADR substitutivo, não apaga histórico. Status **Proposta** até aprovação explícita.

| ID | Decisão | Status |
|---|---|---|
| ADR-01 | Next.js como frontend + BFF/backend de domínio | Proposta |
| ADR-02 | Worker TypeScript separado com BullMQ/Redis | Proposta |
| ADR-03 | Python apenas para adaptadores de coleta/extração especializada | Proposta |
| ADR-04 | PostgreSQL + Prisma como fonte de verdade | Proposta |
| ADR-05 | Docker Compose self-hosted sem dependência obrigatória de nuvem | Proposta |
| ADR-06 | IA opcional e matching determinístico explicável como baseline | Proposta |
| ADR-07 | Aprovação humana obrigatória antes de envio | Proposta |
| ADR-08 | Design system tokenizado; branco puro no light e cinza neutro no dark | Aprovada em briefing |
| ADR-09 | Fontes isoladas por adaptadores, sem bypass de proteção | Proposta |

## ADR-01 — Next.js como núcleo
### Contexto
Desejo de reduzir stacks mantendo divisão frontend/backend.
### Decisão
App Router para UI e handlers; regras em `server/modules`; worker separado.
### Alternativas consideradas
NestJS separado; FastAPI full backend.
### Consequências
Menos deploys, mas exige disciplina para não acoplar UI e domínio.

## ADR-02 — Processamento assíncrono
### Contexto
Coleta e matching podem durar minutos.
### Decisão
Redis/BullMQ em processo independente.
### Alternativas consideradas
Cron dentro de request; serviço de fila SaaS.
### Consequências
Mais um container, observabilidade e retry confiáveis.

## ADR-03 — Python especializado
### Contexto
Ecossistema de coleta e parsing.
### Decisão
Contrato JSON entre worker Node e coletor Python isolado.
### Alternativas consideradas
Toda coleta em Node; FastAPI público.
### Consequências
Dois runtimes, fronteira simples, sem segunda API de domínio.

## ADR-04 — Persistência
### Contexto
Vagas compartilhadas entre buscas e perfis privados.
### Decisão
PostgreSQL/Prisma com índices e migrations.
### Alternativas consideradas
SQLite; MongoDB.
### Consequências
Boa integridade e consultas; operação de banco necessária.

## ADR-05 — Self-hosted
### Contexto
Controle e independência de serviços externos.
### Decisão
Docker Compose, volumes persistentes e backup documentado.
### Alternativas consideradas
SaaS gerenciado obrigatório.
### Consequências
Usuário assume atualizações, segredos e segurança do host.

## ADR-06 — IA opcional
### Contexto
Não exigir GPU nem API paga.
### Decisão
Matching determinístico sempre disponível; IA como enriquecimento.
### Alternativas consideradas
Matching somente por LLM.
### Consequências
Explicabilidade e menor custo; refinamento semântico opcional.

## ADR-07 — Controle humano
### Contexto
Risco de candidaturas incorretas ou não autorizadas.
### Decisão
Seleção e aprovação explícitas por candidatura; não enviar automaticamente no MVP.
### Alternativas consideradas
Envio em massa sem revisão.
### Consequências
Menos automação imediata; maior controle.

## ADR-08 — Identidade visual
### Contexto
Marca Ache Aqui aprovada conceitualmente.
### Decisão
Símbolo de duas formas interligadas; `#FF783D`; light `#FFFFFF`; dark `#1C1C1E`; tipografia Inter como referência.
### Consequências
Tokens consistentes; SVG final ainda precisa ser produzido e validado.

## ADR-09 — Coleta responsável
### Contexto
Fontes têm termos e controles diferentes.
### Decisão
Usar meios autorizados, limites por fonte e importação manual de fallback.
### Consequências
Cobertura variável; nenhuma promessa de acesso irrestrito.

## ADR-10 — Leitura de currículos PDF/DOCX no backend
### Contexto
FR-CV-01 exige importar PDF/DOCX. O backend é Next.js (Node 22) e não deve depender de serviço externo nem de IA para ler o arquivo.
### Decisão
Duas dependências no `backend/`: `unpdf` (pdf.js empacotado para Node, sem binários) para PDF e `mammoth` para DOCX. Tipo validado pelos primeiros bytes, limite `RESUME_MAX_BYTES` (padrão 5 MB), texto devolvido ao cliente sem persistir até a confirmação do usuário.
### Consequências
PDF escaneado (sem camada de texto) não é lido: a tela pede o texto colado. Layouts em colunas podem sair fora de ordem. Export do currículo adaptado continua em `.txt` até nova decisão.
