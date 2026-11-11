# Feature — Buscar com base no meu currículo

## Identificação
- Nome: Buscas sugeridas pelo currículo em "Explorar vagas"
- Responsável: Victor
- Status: em desenvolvimento
- IDs FR/NFR/ADR relacionados: FR-SRCH-01, FR-JOB-01, CON-04, RB-CV-1 (`curriculos.md`), RB-SF-4 (`busca-e-fontes.md`)
- Prioridade: P1

## Problema e resultado esperado
Digitar termos de busca é impreciso: o usuário não sabe quais palavras rendem vagas compatíveis. O currículo já tem cargo (headline), competências confirmadas e o texto do currículo-base. Resultado esperado: um botão em "Explorar vagas" cria, de forma determinística e sem IA, até 3 buscas derivadas do currículo, pede ao worker que as execute já e passa a lista para "Maior compatibilidade".

## Fluxo principal
Pré-condições: perfil salvo (`/montar-curriculo` ou `/perfil`) com headline ou skills confirmadas.
1. Em `/vagas`, o usuário clica em "Buscar com base no meu currículo".
2. A tela envia `POST /api/searches/from-profile {}`.
3. O backend lê o perfil, calcula as sugestões (`suggestSearches`), cria as que ainda não existem com `enabled=true`, `intervalHours=24`, `runRequestedAt=now()` e responde `{created, skipped}`.
4. A tela mostra "N buscas criadas a partir do seu currículo (nomes), coleta em andamento…" e muda a ordenação para `score`.
5. O worker vê `runRequestedAt` no próximo ciclo (due-check de `busca-e-fontes.md`), coleta e ingere; o evento SSE `jobs` recarrega a lista e destaca as vagas novas.

## Fluxos alternativos
- Sem perfil, ou perfil sem headline e sem skills: `409 {error:'Cadastre seu currículo primeiro'}`; a tela mostra a mensagem com link para `/montar-curriculo`.
- Todas as sugestões já existem: `200 {created:[], skipped:[nomes]}`; a tela diz que as buscas já existem e indica "Executar agora" em Minhas buscas. Nada é recriado nem re-executado.
- Perfil com dados, mas nenhuma sugestão possível (sem headline e sem skill com termo reconhecido): `200 {created:[], skipped:[]}`; a tela pede cargo ou competências reconhecidas, com link para `/montar-curriculo`.
- Backend indisponível ou erro: mensagem de erro no status do botão; a lista continua como estava.

## Regras de negócio
- RB-BC-1: o papel (role) é a headline com espaços normalizados, cortada no primeiro `,`, `|` ou `;` ("Desenvolvedor Full Stack, com foco em SaaS" → "Desenvolvedor Full Stack"). Erros de digitação são mantidos.
- RB-BC-2: só skills **confirmadas** (`Profile.skills`) que mapeiam para um termo conhecido (`TERMS`/sinônimos de `matching.ts`) entram em query e `technologies`. Termo citado no texto do currículo mas não confirmado nunca entra (CON-04).
- RB-BC-3: as skills confirmadas são ordenadas pelo número de linhas do `resumeText` que as citam (`detectSkills` por linha); empate segue a ordem do perfil. `technologies` = até 5 primeiras, como termo canônico.
- RB-BC-4: senioridade só por palavra explícita (estágio/estagiário(a), júnior/junior, pleno, sênior/senior). A headline decide; o texto do currículo só conta se citar exatamente um nível; caso contrário `null`.
- RB-BC-5: sugestões, na ordem: (a) o papel; (b) e (c) "papel + skill" para as 2 primeiras skills ranqueadas que ainda não aparecem no papel. Sem papel, (b) e (c) são só a skill. `name = query`. Sugestão cujo texto coincide (sem diferenciar caixa) com `name` ou `query` de busca existente, ou com outra sugestão, é pulada: o clique repetido é idempotente.
- RB-BC-6: modalidade `REMOTE`; localização = `Profile.location` ou "Brasil".
- RB-BC-7: as buscas criadas nascem com `runRequestedAt = now()`, para o worker rodar sem esperar o intervalo; jobs não rodam no request HTTP.
- RB-BC-8: ordenação padrão de `/vagas`: valor salvo em `localStorage['ache-vagas-sort']` (`recent|score`) vence; sem valor salvo, `score` se existe perfil, senão `recent`. Só a troca manual no seletor grava o valor; o botão do currículo muda para `score` sem gravar.
- RB-BC-9: a ingestão não calcula `JobMatch`; com a ordenação em `score`, cada evento SSE `jobs` agenda `POST /api/matches/recompute` (agrupado em 1,5 s; erro ignorado) e recarrega a lista, para as vagas novas entrarem na ordem por compatibilidade.

## Contratos
| Tela | Endpoint/caso de uso | Entidades | Eventos/jobs | Critério de aceite |
|---|---|---|---|---|
| Explorar vagas | `POST /api/searches/from-profile` `{}` → `201 {created:Search[], skipped:string[]}` (`200` se `created` vazio); `409 {error}` sem perfil utilizável | `Profile` (leitura), `Search` (criação) | worker roda as criadas via `runRequestedAt`; SSE `jobs` recarrega | até 3 buscas criadas, nomes exibidos, ordenação `score` |
| Explorar vagas | `GET /api/profile` (só para decidir a ordenação padrão) | `Profile` | — | com perfil e sem escolha salva, abre em "Maior compatibilidade" |
| Explorar vagas | `GET /api/jobs?sort=score` (contrato de `busca-e-fontes.md`) | `Job`, `JobMatch` | — | vagas com match primeiro |
| Biblioteca | `suggestSearches(profile, existing) → {name, query, modality, location, seniority\|null, technologies}[]` em `backend/src/lib/search-suggest.ts` | — | — | pura e determinística |

## Segurança e privacidade
- Rota protegida por `guard` (token interno); o navegador só alcança via proxy com allowlist (`searches/from-profile` já listada).
- Nenhum texto do currículo vai para logs, URL ou resposta; a resposta traz só as buscas criadas.
- Sem IA e sem envio a terceiros: as queries geradas saem para as fontes como qualquer busca manual.

## Testes
`backend/src/lib/search-suggest.test.mjs` (Given/When/Then):
- Given headline com vírgula e espaços extras, When `roleFrom`, Then papel limpo e cortado (RB-BC-1).
- Given perfil completo, When `suggestSearches(p, [])`, Then 3 buscas: papel, papel+python, papel+react; remoto; local do perfil (RB-BC-3/5/6).
- Given "docker" frequente no texto mas não confirmado, Then nunca aparece em query nem `technologies` (RB-BC-2).
- Given empate de frequência, Then ordem do perfil; `technologies` ≤ 5 (RB-BC-3).
- Given headline "Desenvolvedor React" e skill react, Then não gera "Desenvolvedor React react" (RB-BC-5).
- Given sem headline, Then buscas só pelas skills; sem headline nem skill reconhecida, Then `[]`; sem local, Then "Brasil".
- Given headline "Sênior" e texto com "estagiária"/"júnior", Then "Sênior"; texto com dois níveis e headline sem nível, Then `null`; "Plenamente"/"seniority" não contam (RB-BC-4).
- Given busca existente com mesmo nome ou query (caixa diferente), Then pulada; segunda chamada com as já criadas, Then `[]` (RB-BC-5).

Não automatizados: a rota contra o banco e a tela (não há banco descartável nem teste de UI no projeto).

## Fora de escopo e pendências
- Re-executar buscas já existentes ao clicar de novo (hoje: só informa e aponta "Executar agora").
- Score das vagas novas no servidor: a ingestão não calcula `JobMatch`; hoje a tela compensa (RB-BC-9), mas o recálculo varre até 500 vagas por vez e só acontece com `/vagas` aberta em `score`. `[PRECISA ESCLARECER: recalcular match na ingestão ou ao fim de cada run]`
- Senioridade/tecnologias não são repassadas às fontes (RB-SF-4, desvio 3 de `busca-e-fontes.md`).

## Evidências de entrega
- Código: `backend/src/lib/search-suggest.ts`, `backend/src/lib/search-suggest.test.mjs`, `backend/src/app/api/searches/from-profile/route.ts`, `frontend/src/app/vagas/page.tsx` (botão, status com link, ordenação padrão por `localStorage`/perfil, guarda contra resposta fora de ordem em `load`, recálculo de match no evento `jobs` em `score`).
- Verificações executadas em 2026-11-11, na raiz: `npm run -s typecheck` (ok, backend e frontend); `npm test` (43/43; 8 são desta feature, os demais vêm de outras mudanças em andamento no repositório — linha de base antes desta feature: 34/34).
- Não verificado: rota contra banco real, tela no navegador, worker executando as buscas criadas, `next build`.
- Grafo (`graphify/`) e `docs/CHANGELOG.md` não atualizados nesta entrega (fora do escopo autorizado); sem commit.
