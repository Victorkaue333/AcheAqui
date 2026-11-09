# Code Style — Ache Aqui

> Padrões propostos; configurações executáveis (ESLint, TypeScript, Ruff) prevalecem quando existirem.

## 1. Regra de ouro
Código próximo, consistente e tipado. Nunca inventar endpoint, comando, requisito ou estado de implementação.

## 2. Portões
`lint`, `typecheck`, `test`, `build`, `prisma validate`, `ruff check`, `pytest`, testes E2E críticos. Os scripts serão definidos na implementação; não afirmar que já passam.

## 3. TypeScript
`strict`, sem `any` injustificado, schema Zod em fronteiras, `unknown` para dados externos, discriminated unions para estados. Imports server-only para domínio. Nunca importar Prisma em Client Component.

## 4. Nomes
Arquivos kebab-case; componentes PascalCase; funções camelCase; constantes UPPER_SNAKE_CASE; banco consistente com Prisma. UI e documentação pt-BR; nomes técnicos em inglês quando padrão de ecossistema.

## 5. Frontend
Server Components por padrão; Client Components apenas para interatividade. React Hook Form + Zod. Dados obtidos por caso de uso server-side. Tratar loading/empty/error, acessibilidade e ambos os temas. Não hardcodar hex.

## 6. Backend Next.js
Route Handler fino → validação → autenticação/autorização → use case → repository → resposta. Não executar scraping em request. Erros tipados e sanitizados; nunca confiar em `userId` do cliente.

## 7. Worker
Jobs idempotentes, timeouts, retries limitados, logs estruturados e correlação. Não serializar currículo integral em Redis se puder referenciar ID.

## 8. Python
Python 3.12+ como alvo; `ruff`, `pytest`, type hints; funções pequenas; adapters isolados; stdout JSONL válido, stderr logs sanitizados. Sem acesso ao banco do produto.

## 9. Testes
Unitários de matching e normalização; integração para auth, CRUD, idempotência; E2E do fluxo principal; fixtures sem dados pessoais reais. Testar falhas de fonte e indisponibilidade de IA.

## 10. Git e documentação
Conventional Commits em português (proposta); PR com requisitos, testes e docs; não fazer commit automaticamente. ADR para mudanças estruturais; changelog para alterações relevantes.
