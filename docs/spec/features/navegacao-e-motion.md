# Feature — Barra de navegação recolhível e motion

## Identificação
- Nome: Sidebar recolhível + micro-interações
- Responsável: Victor
- Status: em desenvolvimento
- IDs: DESIGN §6 (AppShell, Sidebar), §8 (acessibilidade)
- Prioridade: P2

## Resultado esperado
Botão para recolher/expandir a barra lateral (modo só ícones), estado persistido como o tema, e transições suaves em toda a UI: entrada de páginas e cards, hover/press em botões e links, troca de tema, abertura da sidebar, skeleton enquanto carrega.

## Regras
- Só CSS/Tailwind (sem dependência nova); `transition`, `@keyframes`, `animation-delay` escalonado nos cards.
- `prefers-reduced-motion: reduce` desliga animações.
- Botão com `aria-expanded`, `aria-controls`, atalho de teclado (ex.: `[`), rótulo visível no modo recolhido via `title`/tooltip.
- Estado em `localStorage` (`ache-nav` = `open`/`collapsed`); no mobile a barra vira menu sobreposto.
- Conteúdo principal continua centralizado (`max-w-7xl mx-auto`) nos dois estados.

## Testes
- Manual: 1440 e 390 px, tema claro/escuro, `prefers-reduced-motion` emulado no Playwright, teclado.

## Evidências de entrega
- Código: `frontend/src/components/shell.tsx` (botão recolher/expandir no topo com `aria-expanded`/`aria-controls="sidebar"`, `title` nos itens no modo só ícones, atalho `[` ignorado em campos de texto e com modificadores, drawer sobreposto no mobile com backdrop, fecha com Esc/troca de rota, foco vai para "Fechar menu"); `frontend/src/app/layout.tsx` (script de boot aplica `ache-theme` e `ache-nav` antes da pintura); `frontend/src/app/globals.css` (larguras 16rem/5rem via `html[data-nav=collapsed]`, rótulos `sr-only` no modo recolhido, cartão de perfil oculto, símbolo `simbolo-*.svg` no lugar do logo; motion só em `@media (prefers-reduced-motion:no-preference)`: entrada de página, cards escalonados `.stagger`, hover/press de botões, crossfade de tema via classe temporária `theme-fade`, transição da sidebar só após o 1º frame `.nav-ready`, skeleton com shimmer, destaque `.job-new`, contador `.count-bump`).
- Skeleton: Dashboard (métricas), Explorar vagas, Minhas buscas, Vagas salvas.
- Conteúdo continua em `max-w-7xl mx-auto` nos dois estados.
- Verificação executada: `npm run -s typecheck` na raiz (backend + frontend) passou.
- Não executado: teste manual 1440/390 px, temas claro/escuro, `prefers-reduced-motion` emulado no Playwright e navegação por teclado (pendente de passada no navegador).
