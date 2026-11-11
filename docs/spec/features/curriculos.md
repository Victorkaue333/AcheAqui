# Feature — Currículos: importar, confirmar skills, compatibilidade e currículo por vaga

## Identificação
- Nome: Currículos (`/curriculos`)
- Responsável: Victor
- Status: em desenvolvimento
- IDs FR/NFR/ADR relacionados: FR-CV-01, FR-CV-02, FR-CV-03, FR-MATCH-01, CON-04, RB-04, AC-02, ADR-10
- Prioridade: P0 (FR-CV-01) / P1 (FR-CV-02/03)

## Problema e resultado esperado
Hoje o perfil só aceita texto colado e uma lista de tecnologias digitada à mão; nada calcula a compatibilidade (o dashboard fica vazio) e o rascunho de currículo por vaga não tem tela. Resultado esperado: o usuário envia o currículo (PDF, DOCX ou texto), vê as tecnologias detectadas, **confirma** as que realmente domina, salva, recebe a compatibilidade de cada vaga e prepara/revisa/aprova/exporta um currículo por vaga.

## Fluxo principal
Pré-condições: backend e banco no ar; nenhuma IA necessária.
1. Em `/curriculos`, o usuário envia um arquivo (PDF/DOCX/TXT até `RESUME_MAX_BYTES`, padrão 5 MB) ou cola o texto e clica "Extrair informações".
2. `POST /api/resume/import` devolve `{text, detected[]}`; nada é salvo.
3. A tela mostra o texto (editável) e os termos detectados como **sugestões**. O usuário confirma (vira skill), descarta, ou adiciona termos manualmente.
4. "Salvar" envia `PUT /api/profile` com o perfil completo (skills confirmadas + texto) e em seguida `POST /api/matches/recompute`.
5. O dashboard passa a listar "Vagas recomendadas" (score > 0) e "Compatíveis".
6. Em Explorar vagas, "Preparar currículo" cria (ou reaproveita) um rascunho `ResumeVariant` e leva para `/curriculos`, onde o usuário edita, aprova e baixa `.txt`.
Pós-condições: `Profile.skills` contém só termos confirmados; `JobMatch` reflete as skills confirmadas; variantes aprovadas ficam com `status=APPROVED`.

## Fluxos alternativos
- Sem perfil: a tela pede o nome antes de salvar; `matches` devolve 409 e o dashboard mostra "Cadastre seu perfil".
- Arquivo acima do limite: 413 com a mensagem do limite. Formato não suportado (checado pelo conteúdo, não pela extensão): 415. PDF sem camada de texto: 422 pedindo texto colado.
- Backend fora: proxy responde 502 e a tela mostra a mensagem sem perder o texto digitado.
- Nenhum termo conhecido no currículo: lista de sugestões vazia; o usuário adiciona manualmente.
- Segundo clique em "Preparar currículo" para a mesma vaga: reaproveita o rascunho existente.

## Regras de negócio
- RB-CV-1 (CON-04/AC-02): termo detectado é sugestão; só entra em `Profile.skills` após confirmação explícita. O matching usa **somente** `skills` confirmadas e `headline` como evidência; `resumeText` nunca pontua.
- RB-CV-2: nada do upload é persistido antes do "Salvar"; o texto do currículo nunca vai para logs.
- RB-CV-3: o rascunho por vaga é determinístico (reordena competências e anexa o texto-base); nenhuma experiência é inventada. Status `DRAFT` → `APPROVED` só por ação do usuário.
- RB-CV-4: só termos da lista conhecida (`TERMS` em `backend/src/lib/matching.ts`) influenciam o score; skills manuais fora da lista ficam no perfil, mas não pontuam. `[PRECISA ESCLARECER: lista extensível de termos ou extração com IA local]`
- RB-CV-5: compatível = score > 0. `[PRECISA ESCLARECER: limiar mínimo de compatibilidade]`

## Contratos
| Tela | Endpoint/caso de uso | Entidades | Eventos/jobs | Critério de aceite |
|---|---|---|---|---|
| `/curriculos` importar | `POST /api/resume/import` (multipart `file` ou campo `text`) | — | — | devolve texto + termos detectados; 413/415/422 nos erros; nada salvo |
| `/curriculos` confirmar/salvar | `PUT /api/profile`, `POST /api/matches/recompute` | Profile, JobMatch | — | skills = confirmadas; `{evaluated, compatible}` devolvido |
| Dashboard | `GET /api/stats`, `GET /api/matches` | JobMatch | — | só score > 0 conta como compatível/recomendada |
| Explorar vagas → Preparar currículo | `POST /api/resume-variants` | ResumeVariant | — | reaproveita rascunho DRAFT da mesma vaga |
| `/curriculos` variantes | `GET/PATCH /api/resume-variants` | ResumeVariant | — | editar, aprovar, baixar `.txt` |

## Segurança e privacidade
- Todas as rotas exigem `x-api-token`; o frontend só fala via `/api/proxy/*` (allowlist explícita). Token nunca chega ao cliente.
- Upload: limite de tamanho antes de parsear; tipo validado pelos primeiros bytes (`%PDF-`, `PK`), texto limitado a 200k caracteres; parsers rodam no servidor.
- Texto do currículo não aparece em logs (só `error.message` genérico).
- Sem IA externa: extração determinística; Ollama continua opcional e desligado.

## Testes
- Given texto com "Next.js, C# e .NET" When `detectSkills` Then `['next.js','c#','.net']` e `next-js` não conta (escape do ponto).
- Given currículo cita python, skills confirmadas = `['react']`, vaga exige python e react When `match` Then `matched=['react']`, `missing=['python']`, score 50 (AC-02).
- Given vaga sem termos conhecidos When `match` Then score 0 e `insufficientEvidence=true`.
- Manual: upload PDF e DOCX sintéticos, arquivo acima do limite (413), binário renomeado (415), confirmar chips, salvar, recompute, preparar/editar/aprovar/baixar variante, temas claro e escuro.

## Fora de escopo e pendências
- Export PDF/DOCX do currículo adaptado (só `.txt`). `[PRECISA ESCLARECER: formato de export]`
- Adaptação do currículo com IA (FR-CV-02 completo) e extração de experiências/formação.
- Múltiplos currículos por perfil (API planejada `/api/v1/resumes`); hoje há um `resumeText` por perfil.

## Evidências de entrega
Executado em 2026-11-11 (ambiente dev local em 3001/3002 contra o Postgres do Compose; depois rebuild da imagem):
- `npm test` → 3 testes passando (`detectSkills`, AC-02, vaga sem termos).
- `npm run typecheck` limpo.
- `POST /api/resume/import` via proxy com fixtures sintéticas: PDF real (gerado pelo Playwright) → 7 termos; DOCX mínimo → 7 termos; TXT → 6 termos; binário renomeado `.pdf` → 415; arquivo de 6 MB → 413; campo `text` → 200; sem nada → 400.
- Fluxo: `PUT /api/profile` (skills confirmadas) → `POST /api/matches/recompute` `{evaluated:1,compatible:1}` → `GET /api/matches` score 67 com `missing=['python','docker']` embora o `resumeText` cite os dois (AC-02) → `POST /api/resume-variants` duas vezes (segunda devolve "Rascunho existente reaproveitado") → `PATCH` para APPROVED.
- Navegador (Playwright, 1440×1000, temas claro e escuro): upload do PDF, "Extrair informações", confirmar `java` e `kubernetes`, descartar `sql`, "Salvar e calcular compatibilidade" → "Perfil salvo. 1 vaga(s) avaliada(s), 1 compatível(is)"; perfil ficou com as skills confirmadas e o match subiu para 83. Sem erros de console.
- Dados de teste apagados por `psql` ao final (contagens zeradas). Screenshots ficaram fora do repositório.
