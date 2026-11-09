# Security Guide — Ache Aqui

> Como desenvolver com segurança. Reporte responsável: [`../SECURITY.md`](../SECURITY.md).

## 1. O que protegemos
Currículos e histórico profissional, e-mail, sessões, preferências de localização, respostas de candidatura, segredos de integrações, logs de coleta e backups.

## 2. Autenticação e autorização
Autenticação local/self-hosted com sessão segura; verificar no servidor em toda mutação e leitura privada. Usuário só acessa seus perfis, currículos, buscas, saves e candidaturas. Não confiar em IDs recebidos do browser.

## 3. Entrada
Zod para payloads; tamanho/MIME/assinatura real de upload; limite de páginas e tempo para parsing; sanitizar HTML de descrições; prevenir SSRF em URL de vaga; não seguir URL interna/metadata de cloud.

## 4. Rate limit e abuso
Limites por usuário/IP em login, upload e execução manual. Limites por fonte e concorrência; backoff; nunca contornar CAPTCHA ou bloqueios.

## 5. Cabeçalhos e transporte
HTTPS fora de localhost, cookies HttpOnly/Secure/SameSite, CSRF, CSP, proteção contra clickjacking, sem CORS aberto desnecessário.

## 6. Segredos
Nunca em client bundle, URLs, screenshots ou logs; rotação e permissões mínimas. Redis/Postgres em rede interna.

## 7. Banco e storage
Queries com escopo de usuário; migrations revisadas; armazenamento privado, paths não derivados diretamente de nome enviado; antivírus/isolamento de parsing quando viável; download autenticado.

## 8. Logs e privacidade
Request IDs e códigos de erro; mascarar e-mails, URLs com tokens, dados de currículo e conteúdo de formulários. Política de retenção e exclusão a ratificar. Exportação/eliminação de dados para direitos LGPD.

## 9. IA e fontes externas
Tratar descrição de vaga e currículo como **dados não confiáveis**: prompt injection não altera instruções nem acessa segredos. Não enviar PII para provedor remoto sem consentimento e aviso claro. Respostas geradas são sugestões, revisadas antes do uso.

## 10. Checklist de PR
Autorização testada; input validado; sem segredos; logs seguros; falhas e timeouts; testes de isolamento; documentação atualizada; coleta respeita políticas da fonte.

## 11. Riscos abertos
[PRECISA ESCLARECER] Política de autenticação multiusuário, retenção, licença, provedor de e-mail e fontes permitidas.
