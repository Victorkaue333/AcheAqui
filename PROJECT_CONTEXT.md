# PROJECT_CONTEXT — Ache Aqui

> **Por quê:** fonte concisa do contexto de negócio. Para o quê: [`docs/PRD.md`](docs/PRD.md); para execução: [`docs/spec/spec-driven-development.md`](docs/spec/spec-driven-development.md).

## Problema
A procura por emprego exige repetir filtros em portais, comparar descrições heterogêneas, adaptar currículos e acompanhar candidaturas em lugares diferentes. A descoberta automatizada frequentemente traz duplicatas e pouca explicação de relevância.

## Para quem
Pessoa candidata que busca estágio, vaga júnior ou outras oportunidades; inicialmente operador individual de uma instalação self-hosted. Estrutura preparada para múltiplas contas sem assumir SaaS público no MVP.

## Proposta de valor
Controle das fontes e preferências; busca recorrente; matching transparente; currículo factual e editável; histórico local e autonomia de hospedagem. O usuário decide onde se candidatar.

## Objetivos
1. Diminuir tempo de triagem sem sacrificar qualidade.
2. Encontrar vagas novas e relevantes, com origem verificável.
3. Explicar por que uma vaga combina ou não com o perfil.
4. Preparar candidatura sem fabricar fatos.
5. Preservar controle, privacidade e portabilidade self-hosted.

## Hipóteses a validar
- Usuário configura uma busca em até 5 minutos (meta inicial, não medição).
- 90% das vagas exibidas têm URL e origem identificáveis (meta).
- Deduplicação evita reapresentação da mesma vaga entre buscas.
- Matching explicável é mais útil que score sem justificativa.

## Métricas de sucesso
Vagas novas por execução; duplicatas evitadas; taxa de vagas salvas; tempo até selecionar vaga; falhas por fonte; proporção de currículos revisados; jobs concluídos; incidentes de privacidade.

## Escopo
MVP: perfil, currículo revisado, buscas, coleta de fontes permitidas/importação, vagas, matching, salvos e pipeline manual. Pós-MVP: documentos avançados, automação assistida de formulários, notificações e analytics.

## Riscos e dependências
Mudanças em sites; restrições contratuais e anti-bot; parsing imperfeito de currículo; classificação inexata; disponibilidade de IA local; recursos da máquina; dados pessoais e segurança de instalação exposta.

## Pendências
[PRECISA ESCLARECER] Fontes autorizadas prioritárias, suporte multiusuário no primeiro release, política de retenção e licença.
