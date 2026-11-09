# CLAUDE.md — Ache Aqui

> Instruções para qualquer agente de IA. **Não declarar implementado o que está somente especificado.** Ordem: SDD → PRD/ADRs → guias de domínio → código/configuração executável (para constatar comportamento real).

## Identidade e estado
Ache Aqui, plataforma self-hosted de busca e gestão de vagas. Fase: documentação e planejamento. Não há aplicação entregue neste pacote.

## Stack e limites
Next.js App Router no web/BFF; worker TypeScript BullMQ; coletor Python isolado; PostgreSQL/Prisma; Redis; Docker Compose. Frontend e backend são **fronteiras lógicas separadas** dentro do mesmo app Next.js; jobs não rodam em request HTTP.

## Grafo de conhecimento (graphify) — obrigatório
O repositório carrega um grafo de conhecimento gerado pelo Graphify em `graphify/` (saída fora do padrão `graphify-out/`; a CLI precisa de `--graph graphify/graph.json` ou de `GRAPHIFY_OUT=graphify`).
1. **Antes de qualquer tarefa**, consultar o grafo: `graphify query "<pergunta>" --graph graphify/graph.json` (também `explain`, `path`, `god-nodes`) ou `/graphify` no Claude Code. Usar o resultado para localizar documentos e relações antes de ler arquivos à mão.
2. **Depois de qualquer alteração** em documentação ou código, atualizar o grafo e regenerar `graph.html` e `graph.svg`: `/graphify . --update` no Claude Code (documentos exigem extração semântica); só código: `GRAPHIFY_OUT=graphify graphify update .`. Tarefa não termina com grafo desatualizado.
3. O que fica fora do grafo está em `.graphifyignore` (imagens de `assets/`). Não incluir imagens sem pedido.

## Leia antes de alterar
- Produto: `PROJECT_CONTEXT.md`, `docs/PRD.md`.
- Contrato de execução: `docs/spec/spec-driven-development.md`.
- Arquitetura: `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`.
- UI: `docs/DESIGN.md`; banco: `docs/DATABASE.md`; API: `docs/API.md`.
- Segurança: `docs/Security-Guide.md`; padrões: `docs/Code-Style.md`.
- Identidade visual: `assets/README.md`.

## Guardrails
1. Não inventar experiências, qualificações ou candidaturas concluídas.
2. Não automatizar envio sem consentimento explícito por candidatura.
3. Não contornar CAPTCHA, login, bloqueios ou limites de terceiros.
4. Não expor chaves, cookies, currículos ou tokens em logs, URLs ou cliente.
5. Não usar dados de outro usuário; validar autorização no servidor.
6. Não executar migration destrutiva, alterar licença ou fazer commit sem pedido.
7. Não adicionar dependências/serviços sem justificativa e ADR quando estrutural.
8. Marcar decisões pendentes com `[PRECISA ESCLARECER]`.
9. Commit ou PR, quando pedido, sai **sem autoria nem assinatura de IA**: nenhum `Co-Authored-By` de Claude, Codex ou outra IA, nenhum rodapé "Generated with …", nenhum trailer automático. O autor é só o usuário. Vale para qualquer ferramenta de IA que atue neste repositório.

## Processo de feature
Consultar o grafo, criar spec usando `docs/templates/feature/README.md`, rastrear FR→tela→endpoint→tabela→teste, implementar testes, rodar lint/typecheck/test/build e atualizar docs, changelog e grafo. Comandos só são válidos depois de definidos no package.json real.

## Ao finalizar
Informar arquivos alterados, verificações realmente executadas, pendências, riscos, confirmação de que o grafo foi atualizado e ausência de commit.
