# Feature — Montar currículo (assistente do currículo-base)

## Identificação
- Nome: Montar currículo (`/montar-curriculo`)
- Responsável: Victor
- Status: em desenvolvimento
- IDs FR/NFR/ADR relacionados: FR-PROF-01, FR-CV-01, FR-CV-03, FR-AI-01, CON-04, RB-04, RB-CV-1 (`curriculos.md`)
- Prioridade: P0 (caminho manual) / P1 (organizar com IA)

## Problema e resultado esperado
Quem não tem currículo pronto (ou tem um PDF mal estruturado) não consegue alimentar matching, ATS e currículos por vaga, porque o perfil só guarda um texto livre. Resultado esperado: um assistente em passos coleta, de forma estruturada, dados pessoais, experiências, formação, idiomas, certificações e competências; ao salvar, o sistema gera um **currículo-base em texto** (pt-BR, determinístico, sem fatos inventados) e o grava em `Profile.resumeText`, que é o que o resto do produto já consome.

## Fluxo principal
Pré-condições: backend e banco no ar. IA local é opcional.
1. Em `/montar-curriculo`, a tela carrega `GET /api/profile` e preenche os passos (ou restaura o rascunho local `ache-cv-builder`, que tem prioridade).
2. Passo 1 "Sobre você": nome (obrigatório), headline, localização, e-mail, resumo (`bio`). Opcional: texto livre "Me fala sobre você" + "Organizar com IA" → `POST /api/profile/extract`. A proposta preenche só campos vazios e **acrescenta** experiências/formação; competências viram sugestões. Nada é salvo.
3. Passo 2 "Experiências": cartões repetíveis (empresa, cargo, início, fim ou "atual", local, conquistas uma por linha); adicionar, remover, mover para cima/baixo.
4. Passo 3 "Formação, idiomas e certificações": cartões de formação + listas uma por linha.
5. Passo 4 "Competências": chips confirmados (removíveis), sugestões para confirmar e inclusão manual.
6. Passo 5 "Revisão": "Salvar e gerar currículo-base" → `PUT /api/profile` com `renderResume:true` → mostra o `resumeText` devolvido; em seguida `POST /api/matches/recompute`. Oferece "Baixar .txt" (`GET /api/profile/export?format=txt`) e link "Preparar por vaga" (`/curriculos`). O rascunho local é apagado.
Pós-condições: `Profile.experiences`, `Profile.education`, `skills` e `resumeText` refletem o assistente; matches recalculados.

## Fluxos alternativos
- Sem IA (`OLLAMA_URL` ausente): `profile/extract` responde 503 `{error:'IA local não configurada', detectedSkills}`; a tela mostra a mensagem, sugere os termos detectados de forma determinística e o usuário preenche à mão.
- IA indisponível/timeout: 502 com `detectedSkills`; mesmo tratamento. Resposta da IA que não é JSON ou não passa no schema: 502; itens inválidos isolados são descartados e o restante é aproveitado.
- Campos obrigatórios faltando: "Próximo" não avança (validação nativa); ao salvar, a tela aponta o passo com problema. Servidor rejeita com 400 o que escapar.
- Backend fora: 502 do proxy; o rascunho local continua guardado.
- Recarregar a página: rascunho restaurado com aviso e opção "Descartar rascunho".
- Recompute falha depois do save: perfil fica salvo; a tela informa que a compatibilidade não foi recalculada.

## Regras de negócio
- RB-MC-1 (CON-04/guardrail 1): nada é inventado. O currículo-base só contém o que está no perfil; a proposta da IA é rascunho editável e só persiste após "Salvar"; competências propostas ou detectadas são **sugestões** até o usuário confirmar (RB-CV-1).
- RB-MC-2: formato JSON persistido (sem mudança de schema; colunas `Json?` existentes):
  - `Profile.experiences = {items:[{company, role, start, end|null, current, location?, bullets[]}]}`
  - `Profile.education = {items:[{institution, degree, field?, start?, end?}], languages:[], certifications:[]}`
  - Datas `AAAA-MM` (`<input type="month">`); `end ≥ start` quando ambos existem; `current:true` exige `end:null`.
- RB-MC-3: `PUT /api/profile` continua compatível. `experiences`/`education` são opcionais e aceitam `null`: ausentes ou `null` deixam os valores guardados intactos (não viram `null`), porque `/perfil` e `/curriculos` devolvem o objeto do GET inteiro. `resumeText` só é **substituído** por `renderBaseResume(...)` quando o corpo traz `renderResume:true` (o assistente sempre envia), usando o corpo + o que já estava salvo; o eco das outras telas não descarta o texto que elas editaram. A tela de Revisão avisa quando isso vai sobrescrever um texto importado.
- RB-MC-4: currículo-base em texto pt-BR, determinístico. Cabeçalho (nome, headline, `localização · e-mail`), depois seções em MAIÚSCULAS (`RESUMO`, `EXPERIÊNCIA`, `FORMAÇÃO`, `COMPETÊNCIAS`, `IDIOMAS`, `CERTIFICAÇÕES`), itens com marcador `- `; seção vazia é omitida. Títulos em maiúsculas e marcadores são exigência de `sectionOf`/`buildResume` (currículo por vaga) e do checklist ATS.
- RB-MC-5: experiências saem da mais recente para a mais antiga: atuais primeiro, depois `end` desc, depois `start` desc. Ordenação estável: a ordem manual (mover para cima/baixo) só decide empates.
- RB-MC-6: export `.txt` renderiza do perfil salvo, nunca do rascunho. DOCX do currículo-base fica fora (o DOCX existente é por variante).

## Contratos
| Tela | Endpoint/caso de uso | Entidades | Eventos/jobs | Critério de aceite |
|---|---|---|---|---|
| Carregar | `GET /api/profile` | Profile | — | prefill com `experiences.items`, `education.items/languages/certifications` |
| Passo 1 "Organizar com IA" | `POST /api/profile/extract` `{text}` (1..12000 chars) | — | — | 200 `{proposal:{headline?,bio?,skills[],experiences,education},model,detectedSkills}`; 503 `{error:'IA local não configurada',detectedSkills}`; 502 `{error,detectedSkills}`; nunca salva |
| Passo 5 Salvar | `PUT /api/profile` `{...perfil, experiences, education, renderResume:true}` | Profile | — | 200 com o perfil e `resumeText` renderizado; 400 em item malformado; sem `renderResume:true` (ou com `experiences/education` nulos) = comportamento antigo |
| Passo 5 Salvar | `POST /api/matches/recompute` | JobMatch | — | matches refletem as skills confirmadas |
| Passo 5 Baixar | `GET /api/profile/export?format=txt` | Profile | — | `text/plain; charset=utf-8`, `attachment; filename="curriculo-base.txt"`; 400 formato ≠ txt; 404 sem perfil |

Código: `backend/src/lib/resume-base.ts` (schemas, `renderBaseResume`, `parseProposal`, prompt), `backend/src/app/api/profile/{route,extract/route,export/route}.ts`, `frontend/src/app/montar-curriculo/page.tsx`. O proxy já lista `profile/extract` e `profile/export`.

## Segurança e privacidade
- Todas as rotas exigem `x-api-token` (via `/api/proxy/*`); token nunca vai ao cliente.
- Entrada validada com zod no servidor (limites de tamanho por campo e por lista). Texto livre e resposta da IA nunca vão para log (só `error.name`).
- Prompt: o texto do usuário vai cercado como dado (`<<<DADOS ... DADOS>>>`), com instrução de ignorar ordens contidas nele e de não inventar fatos; a saída da IA é tratada como não confiável e validada pelo schema.
- O rascunho `ache-cv-builder` guarda PII (nome, e-mail, experiências) no `localStorage` do navegador até o save; é apagado após salvar ou por "Descartar rascunho". Instância self-hosted de usuário único. `[PRECISA ESCLARECER: rascunho local é aceitável em máquina compartilhada?]`

## Testes
Automatizados (`backend/src/lib/resume-base.test.mjs`):
- Given duas experiências encerradas e uma atual When `renderBaseResume` Then a atual vem primeiro e as demais por `end` desc; empate mantém a ordem informada.
- Given perfil só com nome e skills When render Then só cabeçalho + `COMPETÊNCIAS` (seções vazias omitidas).
- Given item sem empresa, data `2020/01`, `end < start` ou `current` com `end` When schema Then rejeita.
- Given texto renderizado When `buildResume(..., [])` (currículo por vaga) Then `EXPERIÊNCIA`, `FORMAÇÃO`, `IDIOMAS` e `CERTIFICAÇÕES` são reconhecidas como seções e o cabeçalho não duplica.
- Given resposta da IA com um item inválido When `parseProposal` Then descarta só o item; JSON inválido → `null`.
- Given corpo legado com `experiences:null, education:null` ou com o eco do objeto guardado When schema do PUT Then aceita e `renderResume` fica ausente (sem regenerar).
Manuais (não executados nesta entrega): fluxo completo no navegador, restauração do rascunho, export, caminho com Ollama.

## Fora de escopo e pendências
- DOCX/PDF do currículo-base.
- Telefone/links (LinkedIn) no cabeçalho: não há coluna no `Profile`. `[PRECISA ESCLARECER: incluir contato extra no perfil]`
- Competências duplicadas no currículo por vaga: `buildResume` concatena as skills do perfil com a seção `COMPETÊNCIAS` do texto-base sem deduplicar (ver Evidências). Correção sugerida em `resume-template.ts`, fora deste escopo.
- Link no menu (`shell.tsx`), changelog e atualização do grafo ficam com o responsável pela integração.

## Evidências de entrega
Executado em 2026-11-11, sem servidor, sem Docker e sem acesso ao banco:
- `node --test src/lib/resume-base.test.mjs` → 8 testes passando (ordem, empate estável, seções vazias/JSON inválido, schema rejeitando 5 itens malformados, round-trip com `buildResume`, `parseProposal`, cerca do prompt, corpo legado do PUT).
- `npm test` (raiz) → 36 testes, 35 passando; 1 falha em `src/lib/search-suggest.test.mjs` (arquivo de outra frente, não desta feature: `search-suggest.ts` importa `./matching` sem extensão e o hook de resolução não está registrado nesse teste → `ERR_MODULE_NOT_FOUND`). Numa execução anterior, antes desse arquivo aparecer, 34/34.
- `npm run -s typecheck` (raiz, backend + frontend) → exit 0.
- Verificado à parte com `buildResume({...perfil, resumeText: renderBaseResume(perfil)}, [])`: a seção `COMPETÊNCIAS` do currículo por vaga sai com cada skill duas vezes (`• React` das skills do perfil e `- React` do texto-base). Correção de uma linha em `resume-template.ts`: deduplicar `[...skills, ...of('competencias')]` comparando sem o marcador.

**Não executado:** nenhuma rota foi chamada de verdade (`PUT /api/profile`, `profile/extract`, `profile/export`); nenhum teste no navegador (passos, validação nativa, restauração do rascunho, foco, temas); caminho com Ollama (prompt e qualidade da proposta) não testado porque a IA local não está confirmada. Sem screenshots.
