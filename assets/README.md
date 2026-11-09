# assets/ — identidade visual do Ache Aqui

> Inventário dos arquivos de marca. Regras de uso, tokens e auditoria pendente em [`../docs/DESIGN.md`](../docs/DESIGN.md) (§2, §3 e §11) e no ADR-08 de [`../docs/DECISIONS.md`](../docs/DECISIONS.md). Nomes em kebab-case ASCII, sem acento, sem sufixo de exportação.

## Formatos

| Formato | O que é | Quando usar |
|---------|---------|-------------|
| `.svg` | Vetor. Traçado a partir do PNG original após posterizar para a paleta oficial; cores exatas `#FF783D` (laranja), `#1C1C1E` (carvão), `#FFFFFF` (branco), `#F6F4F0` (creme). `viewBox` definido, escala sem perda | README, UI, favicon, impressão. **Provisório** até a auditoria de padding óptico, monocromia e favicon pedida em DESIGN §2/§11 |
| `.webp` | Raster. Logos com transparência em WebP *lossless*; boards, mockups e telas em WebP com qualidade 85 | Referência visual, documentação, apresentações |

Os PNGs originais foram substituídos pelos WebP (mesmas dimensões, cerca de 1/9 do tamanho). Não há cópia deles no repositório.

## logotipos/

| Arquivo | Dimensões | Conteúdo | Fundo recomendado |
|---------|-----------|----------|-------------------|
| `logo-horizontal-principal.svg` | 2029×400 | Símbolo carvão + laranja, "Ache" carvão, "Aqui" laranja. **Variante principal** do guia de marca; derivada de `logo-horizontal-laranja-branco.svg` trocando o `fill` da forma branca | Claro (`#FFFFFF`) |
| `logo-horizontal-negativo.svg` | 2029×400 | Símbolo branco + laranja, "Ache" branco, "Aqui" laranja. **Variante negativa**; derivada trocando o `fill` do texto | Escuro (`#1C1C1E`) |
| `logo-horizontal-laranja-branco.svg` · `.webp` | 2029×400 · 2172×724 | Original gerado: símbolo branco + laranja, "Ache" carvão. Só funciona sobre fundo médio (cinza, laranja, foto) | Médio |
| `logo-horizontal-laranja.svg` · `.webp` | 1868×361 · 2172×724 | Segunda exportação do lockup horizontal, quase idêntica à anterior | Médio |
| `logo-vertical-laranja-creme.svg` · `.webp` | 1073×736 · 1536×1024 | Lockup vertical, forma superior creme `#F6F4F0` | Médio ou escuro |
| `logo-vertical-laranja.svg` · `.webp` | 1194×678 · 1536×1024 | Lockup vertical, forma superior branca | Médio ou escuro |
| `simbolo-branco-laranja.svg` · `.webp` | 1047×672 · 1536×1024 | Símbolo isolado, branco + laranja | Escuro ou laranja |
| `simbolo-carvao-laranja.svg` | 1047×672 | Símbolo isolado, carvão + laranja; derivado do anterior | Claro |

As dimensões dos SVG são o `viewBox` (recorte justo com 8 px de margem); as dos WebP são as do PNG original, com a área transparente preservada.

## icons/

| Arquivo | Dimensões | Conteúdo |
|---------|-----------|----------|
| `exploracao-de-icones.webp` | 1672×941 | Board com cinco variações do ícone: outline, sólido, destaque (fundo laranja), escuro (primário) e monocromático, com indicação de uso de cada uma |

## marca/

| Arquivo | Dimensões | Conteúdo |
|---------|-----------|----------|
| `guia-de-marca.webp` | 1536×1024 | Guia em oito blocos: conceito, variações do logotipo, ícone, paleta, tipografia Inter, área de proteção, tamanhos mínimos (≥ 120 px / 80 px / 32 px) e aplicações |
| `manual-de-identidade.webp` | 1199×1312 | Manual: variações, versão para fundo escuro, monocromáticas, ícone em 256/128/64/32/16 px, paleta e tipografia, aplicações em navegador e sidebar |
| `quadro-de-identidade.webp` | 1536×1024 | Quadro com logotipos em tema claro e escuro, paleta estendida (superfícies `#F5F6F7`, `#24272B`, texto secundário `#87909F`), tipografia, elementos de marca e componentes de interface |
| `sistema-de-design.webp` | 1536×1024 | Design System v1.0: identidade, paleta primária e neutra, tipografia (H1–H4, texto, legenda), botões, inputs, chips, navegação, cards, ícones, telas e breakpoints (desktop ≥ 1280, tablet 768–1279, mobile ≤ 767) |
| `styleboard-de-identidade.webp` | 1672×941 | Styleboard: logotipo em tema escuro e claro, variações, ícones, favicon, paleta e conceito do símbolo (conexão, descoberta, oportunidade) |

## mockup/

| Arquivo | Dimensões | Conteúdo |
|---------|-----------|----------|
| `mockup-app-tema-escuro.webp` | 1536×1024 | Cinco telas mobile em tema escuro: início, buscar vagas, detalhe da vaga, vagas salvas, candidaturas; paleta, ícones e componentes |
| `mockup-app-moderno.webp` | 1536×1024 | Cinco telas mobile em tema claro: onboarding, busca, detalhe, salvas, candidaturas; paleta, tipografia e variações do logotipo |
| `mockup-marca.webp` | 1536×1024 | Aplicações da marca: ícone de app (claro e escuro), favicon, avatar, telas em celular e navegador |

## telas/

| Arquivo | Dimensões | Conteúdo |
|---------|-----------|----------|
| `dashboard-tema-claro.webp` | 1672×941 | Dashboard desktop em tema claro: sidebar, métricas (vagas encontradas, compatíveis, salvas, candidaturas), vagas recomendadas com score, painel de busca e minhas buscas |
| `dashboard-tema-escuro.webp` | 1672×941 | Dashboard desktop em tema escuro: métricas, recomendadas, salvas, atividade de vagas, distribuição por modalidade, candidaturas em andamento |

## Avisos

- Mockups e telas são **referência conceitual**: a UI segue a intenção (hierarquia, estados, tokens), não copia pixels. Conteúdo fictício só em protótipo.
- Os valores de cor impressos dentro dos boards nem sempre batem entre si (por exemplo `#12151D` e `#1C1C1E` para o escuro). A fonte de verdade é a tabela de tokens de [`../docs/DESIGN.md`](../docs/DESIGN.md) §3.
- Estes arquivos ficam **fora do grafo de conhecimento** ([`../.graphifyignore`](../.graphifyignore)); este README entra.
- Destino futuro dos assets de produção: `apps/web/public/brand/` com exportações 16/32/64/192/512 px (DESIGN §11).
