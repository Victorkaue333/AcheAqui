# Spec-Driven Development — Ache Aqui

> **Versão:** 0.1 (proposta). **Status:** aguardando homologação. **Idioma:** pt-BR. Contrato de execução rastreável FR ⇄ Tela ⇄ Entidade ⇄ Endpoint ⇄ Critério de aceite ⇄ Teste.

## Índice
1. Visão e contexto; 2. Atores; 3. Requisitos funcionais; 4. Requisitos não funcionais; 5. Restrições; 6. Dados; 7. API; 8. Telas; 9. Fluxos; 10. Regras de negócio; 11. Arquitetura; 12. Segurança; 13. Observabilidade; 14. Testes; 15. Plano de execução; 16. Matriz de rastreabilidade; 17. Pendências.

## 1. Visão e contexto
Plataforma self-hosted de descoberta, avaliação e gestão de vagas. Fonte: `../../PROJECT_CONTEXT.md`. O sistema **não garante contratação**, não inventa fatos e não envia candidaturas sem autorização.

## 2. Atores e permissões
- `owner`: instala, configura fontes, gerencia segredos e backups.
- `candidate`: administra somente seus dados, buscas, vagas e candidaturas.
- `worker`: identidade de serviço sem acesso a sessões humanas.
No MVP, owner e candidate podem ser a mesma pessoa; isolamento por usuário permanece obrigatório. RBAC completo pós-MVP.

## 3. Requisitos funcionais (FR-*)
IDs e prioridades em `../PRD.md`; especificação de comportamento:

### 3.1. Acesso (FR-AUTH-01)
Sessão necessária em rotas privadas; sessão expirada redireciona para login; acesso cruzado retorna 404/403 sem vazamento.

### 3.2. Perfil (FR-PROF-01)
Editar experiências, formação, habilidades e preferências; persistir; versionar perfil para invalidar scores antigos.

### 3.3. Currículos (FR-CV-01/02/03)
Upload PDF/DOCX com limite configurável; extração cria **rascunho não verificado**; usuário confirma fatos. Documento adaptado só usa fatos verificados; edição e exportação P1.

### 3.4. Buscas (FR-SRCH-01/02)
CRUD com filtros e frequência; desativar não apaga histórico; execução manual ou agendada; estados `queued/running/partial/succeeded/failed/cancelled`.

### 3.5. Vagas (FR-JOB-01/02/03)
Adaptadores por fonte, origem e URL obrigatórias; normalizar, deduplicar, vincular a várias buscas; filtro por local, modalidade, cargo, empresa e score. Fonte falha não impede outras.

### 3.6. Matching (FR-MATCH-01)
Score 0–100 **heurístico**, não probabilidade de contratação. Explicar requisitos atendidos, ausentes e não verificáveis; versionar algoritmo e perfil. Sem IA, manter cálculo determinístico.

### 3.7. Seleção e pipeline (FR-SAVE-01/FR-APP-01)
Salvar/ignorar; registrar candidatura manual; estados `draft/applied/screening/interview/offer/rejected/withdrawn`; registrar evento em cada transição. Não marcar `applied` por mero clique externo.

### 3.8. Dashboard (FR-STAT-01)
Métricas derivadas do banco; estados vazios; indicar última execução e falhas por fonte.

### 3.9. IA e automação (FR-AI-01/FR-AUTO-01/02)
IA opcional e isolada; saída sempre validada. P2: preencher com aprovação, sem bypass de CAPTCHA e sem envio em massa.

## 4. Requisitos não funcionais (NFR-*)
NFR-01 a NFR-10 em `../PRD.md`. Metas de performance são hipóteses e exigem ambiente de medição documentado. Cobrir segurança, disponibilidade, observabilidade, responsividade, acessibilidade, backup, testes e portabilidade.

## 5. Restrições (CON-*)
- CON-01: self-hosted sem SaaS obrigatório.
- CON-02: Next.js para frontend e domínio HTTP; Python só especializado.
- CON-03: sem envio autônomo no MVP.
- CON-04: nenhum fato de currículo sem confirmação.
- CON-05: não contornar proteção/termos de plataformas.
- CON-06: segredos e arquivos privados nunca chegam ao cliente.
- CON-07: dark neutro `#1C1C1E`, light branco `#FFFFFF`, destaque `#FF783D`.
- CON-08: mudanças de escopo/arquitetura exigem ADR e atualização do contrato.

## 6. Modelo de dados
Entidades, chaves e índices em `../DATABASE.md`; migrations serão implementadas depois. Regras críticas: `SearchJob` muitos-para-muitos, `JobMatch` versionado, `ApplicationEvent` append-only, `ResumeFact.verified` explícito.

## 7. Catálogo HTTP
`../API.md` contém rotas propostas. Toda rota mutável valida sessão, propriedade, payload e rate limit; execução longa responde `202` e ID do job. Os contratos devem ser implementados e testados antes de marcar feature pronta.

## 8. Catálogo de telas
| ID | Tela | Caminho proposto | FR |
|---|---|---|---|
| UI-01 | Login | `/login` | AUTH-01 |
| UI-02 | Dashboard | `/dashboard` | STAT-01 |
| UI-03 | Meu perfil | `/perfil` | PROF-01 |
| UI-04 | Currículos | `/curriculos` | CV-01 |
| UI-05 | Minhas buscas | `/buscas` | SRCH-01/02 |
| UI-06 | Explorar vagas | `/vagas` | JOB-03/MATCH-01 |
| UI-07 | Detalhe de vaga | `/vagas/[id]` | JOB-03 |
| UI-08 | Vagas salvas | `/salvas` | SAVE-01 |
| UI-09 | Candidaturas | `/candidaturas` | APP-01 |
| UI-10 | Configurações | `/configuracoes` | SET-01 |

## 9. Fluxos principais
```mermaid
flowchart TD
 A[Perfil e currículo] --> B[Revisão dos fatos]
 B --> C[Busca configurada]
 C --> D[Worker agenda]
 D --> E[Python coleta fontes autorizadas]
 E --> F[Normalização e deduplicação]
 F --> G[Matching explicável]
 G --> H[Explorar vagas]
 H --> I{Selecionar?}
 I -->|Sim| J[Salvar / preparar]
 J --> K[Revisar candidatura]
 K --> L[Registrar candidatura]
 I -->|Não| M[Ignorar]
```
Fluxos alternativos: fonte indisponível → execução parcial; parsing falho → edição manual; IA indisponível → matching determinístico; URL inválida → vaga rejeitada; job repetido → idempotência.

## 10. Regras de negócio
- RB-01: vaga pode pertencer a N buscas, sem duplicar registro global.
- RB-02: desativar busca não apaga resultados/histórico.
- RB-03: score não é garantia de contratação.
- RB-04: fato não revisado não entra em currículo adaptado.
- RB-05: candidatura enviada exige confirmação externa ou registro manual explícito.
- RB-06: usuário só lê/escreve seus recursos.
- RB-07: falha de fonte é isolada e reportada.
- RB-08: reexecução idempotente não duplica registros.
- RB-09: toda ação externa automatizada requer consentimento por operação.
- RB-10: dados externos são não confiáveis, inclusive contra prompt injection.

## 11. Arquitetura
`../ARCHITECTURE.md` define Next.js BFF, worker BullMQ, coletor Python e PostgreSQL. Não usar request HTTP para scraping de longa duração. Contrato Python JSONL versionado.

## 12. Segurança e privacidade
`../Security-Guide.md`; testar isolamento entre usuários, SSRF em URLs, upload malicioso, vazamento de dados em logs, CSRF, exposição de serviços e prompt injection. Política de retenção pendente.

## 13. Observabilidade
Métricas por fonte e execução: duração, vagas novas, duplicadas, falhas, retries, throughput; requestId e runId. Logs sem PII. Alertas para falhas recorrentes e fila travada.

## 14. Verificação e critérios de aceite
| Cenário | Given | When | Then |
|---|---|---|---|
| AC-01 | perfil válido | salvar e reiniciar | dados persistem |
| AC-02 | currículo extraído | não confirmar fatos | matching não os usa como confirmados |
| AC-03 | busca ativa | executar | run tem status e contagens |
| AC-04 | mesma vaga em duas fontes/buscas | normalizar | dedup evita duplicata quando identidade verificável |
| AC-05 | IA offline | calcular score | heurística funciona e explica critérios |
| AC-06 | fonte fora | rodar busca multi-fonte | estado parcial e resultados válidos preservados |
| AC-07 | usuário B | acessar recurso de A | acesso negado sem dados |
| AC-08 | candidatura rascunho | clicar link externo | não muda para applied automaticamente |
| AC-09 | tema claro | abrir dashboard | background principal #FFFFFF |
| AC-10 | instalação reinicia | subir containers | dados e arquivos permanecem |

## 15. Plano de execução (12h como objetivo, não garantia)
| Janela | Entrega | Gate |
|---|---|---|
| 0–2h | base monorepo, Compose, tokens, skeleton | boot e persistência |
| 2–4h | perfil e currículo/manual | CRUD e validação |
| 4–6h | buscas e fila | run idempotente |
| 6–8h | coleta inicial/importação | fonte e dedup |
| 8–10h | matching e exploração | explicação consistente |
| 10–12h | dashboard, E2E e docs | fluxo vertical aprovado |

Corte: se coleta externa bloquear, manter importação manual e integração de fonte como P1. Não prometer automação de candidatura nesse ciclo.

## 16. Matriz de rastreabilidade
| FR | Tela | Entidade | Endpoint | Teste |
|---|---|---|---|---|
| PROF-01 | UI-03 | Profile/Experience/Skill | `/profile` | AC-01 |
| CV-01 | UI-04 | Resume/ResumeFact | `/resumes` | AC-02 |
| SRCH-01/02 | UI-05 | Search/SearchRun | `/searches` | AC-03 |
| JOB-01/02/03 | UI-06/07 | Job/SearchJob | `/jobs` | AC-04/06 |
| MATCH-01 | UI-06/07 | JobMatch | `/jobs/{id}/match` | AC-05 |
| APP-01 | UI-09 | Application/Event | `/applications` | AC-08 |
| STAT-01 | UI-02 | agregações | `/dashboard/summary` | AC-03 |
| AUTH-01 | UI-01 | User/Session | auth a definir | AC-07 |

## 17. Pendências para homologação
[PRECISA ESCLARECER] fontes de vagas e autorização; estratégia final de auth; política de retenção; multiusuário inicial; licenciamento; tamanho máximo de upload; limites por fonte; critério mensurável de matching; infraestrutura mínima suportada.
