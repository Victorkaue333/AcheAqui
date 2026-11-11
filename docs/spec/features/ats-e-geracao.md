# Feature — Análise ATS e geração de currículo por vaga

## Identificação
- Nome: ATS + geração (determinística e com IA local)
- Responsável: Victor
- Status: em desenvolvimento
- IDs: FR-CV-02, FR-CV-03, FR-AI-01, CON-04, RB-04, ADR-10, ADR-11, ADR-12
- Prioridade: P1

## Problema e resultado esperado
O rascunho por vaga só reordena skills e sai em `.txt`; não há leitura "como um ATS" nem apoio de IA. Resultado: nota ATS com checklist acionável, currículo por vaga estruturado, export DOCX, e proposta de reescrita pela IA local que o usuário aceita ou rejeita.

## Contratos
| Tela | Endpoint | Payload / resposta |
|---|---|---|
| Currículos → aba ATS | `POST /api/ats` `{variantId?}` | sem `variantId` analisa `profile.resumeText` genérico; com `variantId` analisa o conteúdo da variante contra os requisitos da vaga. Resposta `{score:0-100, checks:[{id,label,ok,detail}], presentTerms:[], missingTerms:[], source:'profile'\|'variant'}` |
| Currículos | `POST /api/resume-variants` `{jobId}` | conteúdo determinístico estruturado: cabeçalho (nome, headline, contato), "Resumo", "Competências" (as da vaga primeiro), "Experiência" e demais seções do texto-base reorganizadas, nada inventado |
| Currículos | `POST /api/resume-variants/ai` `{id, kind:'resume'\|'cover'}` | **só propõe**: `{proposal:string, model:string, warnings:string[]}` (`warnings` = tecnologias/números da proposta ausentes dos fatos); 503 `{error}` sem Ollama; nunca salva |
| Currículos | `GET /api/resume-variants/export?id=&format=docx` | binário `application/vnd.openxmlformats-officedocument.wordprocessingml.document` com `content-disposition` |

## Regras de negócio
- RB-AG-1: ATS lê o texto do currículo (estimativa); o match usa só skills confirmadas. Os dois números são rotulados e podem diferir.
- RB-AG-2: a IA recebe apenas fatos do perfil/variante e a vaga; o prompt proíbe inventar experiências; a saída vai para a tela como proposta com diff e só entra no conteúdo quando o usuário clica "Usar proposta".
- RB-AG-3: sem `OLLAMA_URL`, o botão de IA fica desabilitado com explicação; nada quebra.

## Checklist ATS (determinístico, `backend/src/lib/ats.ts`)
Seções presentes (contato, resumo, experiência, formação, competências); cobertura de termos da vaga; tamanho (300–1200 palavras); bullets com verbo de ação; presença de números/resultados; texto parseável (linhas curtas, sem tabela/colunas detectáveis); e-mail/telefone presentes.

## Testes
- Unit `ats.test.mjs`: currículo completo pontua alto; sem contato perde pontos; termos ausentes listados.
- DOCX gerado relido por `mammoth` (round-trip) em teste.

## Fora de escopo
- PDF. `[PRECISA ESCLARECER: formato PDF]`

## Evidências de entrega
Implementado em 2026-11-11 (sem commit):
- `backend/src/lib/ats.ts`: `analyzeAts(text, jobText?)` e `sectionOf(line)`. Checks: `email`, `phone`, `section-resumo|experiencia|formacao|competencias`, `terms` (cobertura ≥ 70% dos termos da vaga; sem vaga, ≥ 3 termos reconhecidos e `missingTerms` vazio), `length` (300–1200 palavras), `action-verbs` (≥ 50% dos bullets), `results`, `parseable` (nenhuma linha > 300 caracteres, < 3 linhas com cara de tabela/colunas). Pesos somam 100; `terms` pontua proporcional à cobertura.
- `backend/src/lib/resume-template.ts`: `buildResume` (cabeçalho, RESUMO = bio + resumo do texto-base, COMPETÊNCIAS = só skills confirmadas com as da vaga primeiro, EXPERIÊNCIA, FORMAÇÃO e demais seções do texto-base); `aiFacts`/`buildAiPrompt` (fatos F1..Fn como única fonte, vaga em `<vaga>` marcada como não confiável) e `inventionWarnings`.
- `backend/src/lib/resume-docx.ts` (ADR-11) e rotas `POST /api/ats`, `POST /api/resume-variants` (template; reaproveita rascunho; PATCH igual), `POST /api/resume-variants/ai`, `GET /api/resume-variants/export`.
- `frontend/src/app/curriculos/page.tsx`: painel ATS do currículo-base e por variante, "Gerar currículo/carta com IA" com comparação lado a lado, alertas, "Usar proposta"/"Descartar", botões desabilitados com explicação conforme `ai/status`, "Baixar DOCX" (desabilitado com edição não salva).

Verificado: `npm run -s typecheck` (backend + frontend) sem erros; `npm test` 27/27, incluindo `ats.test.mjs` (completo pontua alto, sem contato perde 20 pontos, termos ausentes listados), `resume-template.test.mjs` (nada inventado, toda linha do texto-base preservada, empresa em maiúsculas não vira título, sinônimo de skill ordena, prompt delimitado, alertas) e `resume-docx.test.mjs` (round-trip com `mammoth`).

Não verificado: rotas HTTP, tela e download não foram executados (sem servidor nem banco); caminho com Ollama não testado (Ollama não confirmado nesta máquina); qualidade do texto gerado pela IA.

Pendências:
- `[PRECISA ESCLARECER: persistência da carta de apresentação]`: não há campo no schema; a carta aceita fica só na tela.
- `[PRECISA ESCLARECER: proposta persistida como não aprovada]` para a fila diária (ver `docs/research/candidaturas-30-por-dia.md` §5.5).
- A seção de competências do texto-base é mantida abaixo das skills confirmadas (não é descartada).
- Rascunhos DRAFT já existentes são reaproveitados e mantêm o formato antigo; só variantes novas usam o template.
- Fatos enviados à IA não têm teto de tamanho: currículo muito longo pode estourar `OLLAMA_NUM_CTX` sem erro.
- Títulos de seção fora da lista (`sectionOf` + `OTHER` em `ats.ts`) ficam como conteúdo da seção anterior.
