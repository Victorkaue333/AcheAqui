# AGENTS — Ache Aqui

Entrada curta para Codex, Claude Code, Cursor e outros agentes. Leia `../CLAUDE.md` e `spec/spec-driven-development.md` antes de implementar. Não confundir arquitetura planejada com software pronto.

## Mapa futuro
`apps/web/` Next.js UI + BFF; `apps/worker/` processamento assíncrono; `services/collector/` Python; `packages/contracts/` esquemas compartilhados; `prisma/` schema e migrations; `docs/` contrato e referência.

## Guia por área
| Alteração | Ler |
|---|---|
| Nova funcionalidade | `templates/feature/README.md`, `PRD.md`, SDD |
| UI | `DESIGN.md`, `Code-Style.md` |
| API | `API.md`, `Security-Guide.md` |
| Banco | `DATABASE.md` |
| Coletor | `ARCHITECTURE.md`, SDD coleta |
| Deploy/env | `DEPLOY.md`, `ENVIRONMENT.md` |

## Disciplina
Pequenas alterações verificáveis; tipagem estrita; testes; documentação sincronizada; nunca presumir endpoint ou comando existente. Não fazer commit sem solicitação. Ao concluir, relatar limitações e evidências.
