# DEPLOY — Ache Aqui

> Runbook **planejado**; Dockerfiles e Compose ainda não foram criados.

## Visão geral
Self-hosted via Docker Compose com `web`, `worker`, `collector` (invocado pelo worker ou container isolado), `postgres`, `redis`; Ollama opcional em profile separado. Proxy HTTPS recomendado para acesso externo.

## Ambientes
| Ambiente | Destino | Persistência |
|---|---|---|
| Local | Docker Compose no computador | volumes DB, Redis (se necessário), arquivos |
| Staging | VPS separada opcional | dados fictícios |
| Produção | VPS/servidor do operador | volumes e backup externo criptografado |

## Pipeline proposto
Push → lint/typecheck/test/build/security scan → imagens versionadas → backup → migrations revisadas → rollout → healthcheck → smoke test.

## Instalação
1. Clonar repositório e copiar `.env.example` para `.env`.
2. Configurar secrets e URL pública.
3. Provisionar volumes e rede privada.
4. Executar Compose e migrations com comandos reais documentados após criação.
5. Verificar healthcheck, login, persistência e fila.
6. Configurar proxy TLS, backups e atualizações.

## Segurança de rede
Não expor PostgreSQL, Redis, coletor nem Ollama diretamente à internet. Somente web atrás de proxy. Configurar firewall, TLS, cookies seguros e rate limit.

## Backup e restauração
Backup consistente do Postgres + arquivos de currículo + configuração necessária (sem publicar segredos); cifrar e guardar fora do host; testar restauração em ambiente isolado. Definir RPO/RTO antes de produção.

## Rollback
Imagem anterior e restore quando migration não for retrocompatível; migrations destrutivas exigem plano próprio. Não prometer rollback automático de schema.

## Checklist
Health OK; DB e arquivos persistem após restart; worker retoma jobs sem duplicar; acesso externo protegido; secrets não expostos; backup testado; logs sem currículo; AI desligada não quebra fluxo.
