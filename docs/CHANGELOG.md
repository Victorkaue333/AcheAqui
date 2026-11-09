# Changelog — Ache Aqui

Formato [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Versões conforme SemVer após o primeiro release.

## [Não publicado]
### Adicionado
- Estrutura inicial de documentação AEX adaptada ao Ache Aqui.
- PRD, SDD, arquitetura Next.js/worker/Python, API proposta, modelo de dados e design system.
- Regras de segurança, deploy self-hosted e orientações para agentes.
- Mapa de conhecimento do projeto em `graphify/` (Graphify): `graph.html` interativo, `graph.svg`, `graph.json` e `GRAPH_REPORT.md`; `.graphifyignore` deixa as imagens de `assets/` fora do corpus.
- `assets/` organizado em `icons/`, `logotipos/`, `marca/`, `mockup/` e `telas/`, nomes em kebab-case; rasters convertidos de PNG para WebP; logos e símbolo vetorizados em SVG com variantes principal, negativo e carvão; inventário em `assets/README.md`.
- README reescrito no padrão dos READMEs irmãos: visão geral, arquitetura com diagramas, stack-alvo, estrutura real e planejada, mapa do projeto, identidade visual, documentação.
- `.gitignore` inicial (temporários do graphify e lixo de sistema).

### Alterado
- Nenhuma alteração de código: este pacote contém apenas documentação.
- `CLAUDE.md`: seção obrigatória do grafo de conhecimento (consultar antes de qualquer tarefa, atualizar depois de qualquer alteração) e guardrail 9 (commits e PRs sem autoria ou assinatura de IA).
- `docs/DESIGN.md` §11 passa a apontar para `assets/`; `docs/INDEX.md` lista o mapa do projeto e a identidade visual.

### Corrigido
- Não aplicável.

### Removido
- Não aplicável.

### Segurança
- Definidas diretrizes iniciais de proteção de currículos, autorização e coleta responsável.
