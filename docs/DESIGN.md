# DESIGN — Ache Aqui

> Guia de design e identidade **aprovada conceitualmente**; assets vetoriais finais não estão incluídos. UI deve refletir os mockups como referência, não copiar pixels cegamente.

## 1. Princípios
1. Light com background principal **branco puro** `#FFFFFF`.
2. Dark em **cinza neutro** próximo ao Instagram, sem preto absoluto como fundo padrão.
3. Laranja como acento, nunca superfície inteira de conteúdo.
4. Token, não hexadecimal direto em componente.
5. Interfaces compactas, legíveis, acessíveis e responsivas.
6. Componentes com estados loading, empty, error, success, disabled e foco visível.

## 2. Marca
Nome oficial **Ache Aqui** (não Acha Aqui/AcharAqui). Símbolo escolhido: duas faixas geométricas interligadas, off-white e laranja. Aplicações horizontal, vertical, símbolo isolado, favicon e monocromático; arquivos SVG devem ser construídos e auditados antes de produção. Não presumir que PNG de mockup seja asset definitivo.

## 3. Tokens propostos
| Token | Light | Dark |
|---|---|---|
| `--background` | `#FFFFFF` | `#1C1C1E` |
| `--surface` | `#F5F5F5` | `#242426` |
| `--surface-raised` | `#FFFFFF` | `#2C2C2E` |
| `--foreground` | `#12151D` | `#F6F4F0` |
| `--muted-foreground` | `#6B7280` | `#A1A1AA` |
| `--border` | `#E5E7EB` | `#363638` |
| `--brand` | `#FF783D` | `#FF783D` |
| `--brand-foreground` | `#12151D` | `#12151D` |
| `--focus` | `#D95D26` | `#FF9A70` |

Cores propostas devem ser testadas para contraste WCAG; texto branco sobre laranja não é permitido sem verificação. `#12151D` é o midnight da marca, não o background dark do app.

## 4. Tipografia
Inter; escala em rem: 12/14/16/18/20/24/30/36 px equivalentes; corpo 14–16 px; títulos com hierarquia consistente; números tabulares para indicadores.

## 5. Forma e motion
Raios 8/12/16 px; bordas 1 px; sombras discretas; animações 120–240 ms e respeitar `prefers-reduced-motion`. Ícones outline (Lucide) consistentes, tamanho 16–20 px.

## 6. Componentes
AppShell, Sidebar, Topbar, MetricCard, SearchForm, SearchRunStatus, JobCard, MatchScore, RequirementList, ResumeUpload, ApplicationKanban, EmptyState, Skeleton, ConfirmDialog, Toast. Evitar depender apenas de cor para status.

## 7. Layout
Desktop sidebar fixa; tablet colapsável; mobile navegação adaptada e cards em coluna. Conteúdo max-width coerente, sem scroll horizontal a 360 px. Estados de tabela devem permitir navegação por teclado.

## 8. Temas
Tema claro e escuro como primeira classe, preferências persistidas localmente ou no perfil; sistema como opção. Não gerar flash de tema incorreto na hidratação.

## 9. Acessibilidade
Alvo WCAG 2.2 AA; foco visível; contraste; rótulos; aria apenas quando necessário; navegação por teclado; feedback textual de erros; áreas clicáveis adequadas.

## 10. Telas
Dashboard, Explorar vagas, Minhas buscas, Vagas salvas, Candidaturas, Currículos, Meu perfil, Configurações, Login/Onboarding. Conteúdo fictício apenas em protótipos, nunca em produção.

## 11. Assets
Guardar futuras versões em `apps/web/public/brand/`; SVGs otimizados e exportações 16/32/64/192/512 px; validar monocromia, padding óptico e favicon. Referência atual em `../assets/` (logos vetorizados em SVG a partir dos PNGs originais, com cores encaixadas na paleta de §3; rasters em WebP; guia de marca, mockups e telas), inventariada em `../assets/README.md`. Os SVGs ainda não passaram pela auditoria desta seção: tratá-los como provisórios até isso.
