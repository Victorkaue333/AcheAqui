# PRD — Ache Aqui

> O **quê** do produto; contrato detalhado em [`spec/spec-driven-development.md`](spec/spec-driven-development.md). Status: proposta inicial, ainda não homologada.

## Visão
Software self-hosted que descobre vagas em fontes autorizadas, compara requisitos com currículo revisado, permite selecionar oportunidades e prepara candidaturas com controle humano.

## Personas
| Persona | Necessidade | Contexto |
|---|---|---|
| Pessoa em busca de estágio | Encontrar vagas relevantes | Pouco tempo e muitos portais |
| Desenvolvedor(a) em transição | Encontrar stack e modalidade adequadas | Busca recorrente e filtros específicos |
| Operador self-hosted | Privacidade e controle de infraestrutura | PC ou VPS própria |

## Requisitos funcionais
| ID | Módulo | Requisito | Prioridade |
|---|---|---|---|
| FR-AUTH-01 | Acesso | Login e sessão segura na instalação | P0 |
| FR-PROF-01 | Perfil | Editar identidade profissional, habilidades, experiência e preferências | P0 |
| FR-CV-01 | Currículo | Importar PDF/DOCX, extrair e revisar fatos antes do uso | P0 |
| FR-SRCH-01 | Buscas | CRUD de buscas com cargo, local, modalidade, senioridade, termos e frequência | P0 |
| FR-SRCH-02 | Buscas | Executar busca manual e agendada, com histórico | P0 |
| FR-JOB-01 | Vagas | Importar/coletar e normalizar vagas com origem e URL | P0 |
| FR-JOB-02 | Vagas | Deduplicar por fonte/ID e URL canônica | P0 |
| FR-JOB-03 | Vagas | Filtrar, ordenar, visualizar e ignorar vagas | P0 |
| FR-MATCH-01 | Matching | Calcular score determinístico e justificativa de critérios | P0 |
| FR-SAVE-01 | Seleção | Salvar e remover vagas de interesse | P0 |
| FR-APP-01 | Pipeline | Registrar candidatura manual e atualizar status | P0 |
| FR-CV-02 | Documentos | Gerar proposta de currículo adaptado baseada em fatos | P1 |
| FR-CV-03 | Documentos | Editar, aprovar e exportar documento | P1 |
| FR-AI-01 | IA | Configurar provedor local/opcional; fallback sem IA | P1 |
| FR-AUTO-01 | Automação | Preencher formulários com revisão e autorização | P2 |
| FR-AUTO-02 | Automação | Confirmar resultado do envio por evidência | P2 |
| FR-STAT-01 | Dashboard | Exibir métricas reais e status de execução | P0 |
| FR-SET-01 | Configurações | Configurar fontes, periodicidade e privacidade | P1 |

## Requisitos não funcionais
| ID | Requisito / meta inicial |
|---|---|
| NFR-01 | Self-hosted via Docker Compose; sem dependência obrigatória de SaaS pago |
| NFR-02 | Dados e arquivos privados com autorização server-side |
| NFR-03 | API de leitura simples p95 ≤ 500 ms em ambiente de teste definido posteriormente |
| NFR-04 | Interface responsiva ≥ 360 px; WCAG 2.2 AA como alvo |
| NFR-05 | Jobs idempotentes, retry limitado, timeout e registro de falhas |
| NFR-06 | IA opcional; fluxo determinístico disponível sem modelo |
| NFR-07 | Logs estruturados sem PII; correlação por job/request |
| NFR-08 | Backup e restauração documentados e testados antes de produção |
| NFR-09 | Testes unitários, integração e E2E para fluxos P0 |
| NFR-10 | UI pt-BR; horários persistidos em UTC e exibidos no fuso configurado |

## Fluxos principais
1. Onboarding → perfil → currículo → revisão → buscas.
2. Busca agendada → coletor → normalização → deduplicação → matching → dashboard.
3. Seleção → vaga salva → currículo adaptado → revisão → candidatura manual/assistida → pipeline.

## Critérios de aceite do MVP
- Perfil e currículo revisado persistem após reinício.
- Busca salva e execução manual geram histórico e estados claros.
- Mesma vaga em duas buscas não cria duas entidades globais.
- Cada score mostra fatores positivos e lacunas, sem afirmar precisão científica.
- Dashboard só exibe contagens obtidas do banco.
- Usuário registra candidatura manual sem automação externa.
- Sistema funciona sem Ollama ou API paga.

## Fora de escopo P0
Envio autônomo em massa, bypass de CAPTCHA, scraping indiscriminado, assinatura SaaS, app mobile nativo, recomendação treinada em dados de terceiros.
