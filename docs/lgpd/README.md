# LGPD

O site não coleta dados de visitantes: não tem formulário, cookie, analytics nem recurso de terceiros (ADR-0003). O Caddy não grava log de acesso, só de erro.

| Dado | Onde | Base legal | Retenção |
| --- | --- | --- | --- |
| IP e dados técnicos da requisição | Cloudflare, que entrega a página | Legítimo interesse (art. 7º, IX): entregar a página e protegê-la contra abuso | Pela política da Cloudflare |
| Nome, trajetória e formação do fundador | Conteúdo público do site | Consentimento do titular, que é o dono da empresa (art. 7º, I) | Enquanto o site estiver no ar |
| Mensagens de quem procura a empresa por e-mail, WhatsApp ou LinkedIn | Fora do site, na caixa do canal usado | Procedimentos preliminares de contrato (art. 7º, V) | Enquanto durar a conversa ou o contrato |

A política publicada fica em `apps/site/src/pages/privacidade.astro` e muda junto com esta tabela.

## Políticas dos produtos

- `apps/site/src/pages/privacidade/central-de-conversas.astro`: política da Central de Conversas e do app da Meta, escrita a partir do `docs/lgpd/README.md` do repositório `central-conversas`. Muda junto com ele.
- `apps/site/src/pages/privacidade/exclusao-de-dados.astro`: instruções de exclusão de dados, a URL pedida pela Meta nas configurações do app.

As duas são proposta técnica e passam pela revisão jurídica junto com o registro de LGPD da Central de Conversas.
