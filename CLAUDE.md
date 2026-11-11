# CLAUDE.md — Ache Aqui

> Instruções para qualquer agente de IA. **Não declarar implementado o que está somente especificado.** Ordem: SDD → PRD/ADRs → guias de domínio → código/configuração executável (para constatar comportamento real).

## Identidade e estado
Ache Aqui, plataforma self-hosted de busca e gestão de vagas. Fase: MVP executável. Existe código em `backend/` (Next.js API + Prisma), `frontend/` (Next.js UI) e `python/` (coletor JobSpy), com Compose em `docker/`. Grande parte da documentação em `docs/` ainda descreve o plano (BullMQ, Redis, pnpm) e não o código real — confiar no código para constatar comportamento.

## Modelos de IA (Claude Code) — obrigatório
- **Não usar Fable** (Mythos-class) neste repositório. Usar só os modelos baratos: **Opus** e **Haiku**.
- Sessão principal: `/model opus` (ou `/model haiku` para tarefas simples). CLAUDE.md não troca o modelo de uma sessão já aberta; é o usuário quem seleciona.
- Subagentes (Agent tool): sempre passar `model: "haiku"` (busca, leitura, localização de código) ou `model: "opus"` (implementação, revisão). Nunca usar `subagent_type: "fork"`, que herda o modelo da sessão.
- Vale também para extração semântica do graphify e qualquer outra automação disparada daqui.

## Rodar o projeto
- Pré-requisitos: Docker Desktop ativo, `.env` na raiz com `POSTGRES_PASSWORD` e `API_TOKEN` (copiar de `.env.example`).
- Compose e Dockerfiles ficam em `docker/`; os caminhos são relativos à raiz, por isso rodar sempre pelos scripts da raiz: `npm run docker:up`, `npm run docker:ps`, `npm run docker:logs`, `npm run docker:down`.
- App: `http://127.0.0.1:3000`. Backend só na rede interna (`backend:3001`); frontend fala com ele via `/api/proxy/*`.
- Coletor Python é opcional e fica atrás de um profile: `COMPOSE_PROFILES=worker npm run docker:up` (`--profile` é flag global do compose e não passa pelos scripts npm).
- Fora do Docker: `npm run docker:db` sobe só o Postgres (porta 5432 no loopback); depois `npm run dev` para front+back com `backend/.env` e `frontend/.env`. Não combinar `docker:up` com `npm run dev`: os dois ocupam a porta 3000.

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
10. Commits de trabalho já implementado saem **feature por feature**: um commit por feature (ex.: `feat(backend): API de buscas`, `feat(frontend): tela de vagas`, `chore(docker): compose em docker/`), direto na `main`, sem branches, e `git push` ao final. Nunca um commit único com tudo misturado. Só quando o usuário pedir o commit.

## Processo de feature
Consultar o grafo, criar spec usando `docs/templates/feature/README.md`, rastrear FR→tela→endpoint→tabela→teste, implementar testes, rodar lint/typecheck/test/build e atualizar docs, changelog e grafo. Comandos só são válidos depois de definidos no package.json real.

## Ao finalizar
Informar arquivos alterados, verificações realmente executadas, pendências, riscos, confirmação de que o grafo foi atualizado e ausência de commit.
