# ADR-0003: contato sem formulário e sem dado pessoal no repositório

- Estado: aceita
- Data: 17/12/2026

## Contexto

Um formulário exigiria backend, envio de e-mail, proteção contra spam e uma base legal para guardar o que o visitante escrevesse. O repositório é público, e o e-mail e o telefone pessoais do fundador não devem ficar nele.

## Decisão

- O site não coleta dados: sem formulário, cookie ou analytics.
- O LinkedIn da empresa é o canal sempre presente.
- E-mail, WhatsApp e CNPJ entram só no build, por `CONTACT_EMAIL`, `CONTACT_WHATSAPP` e `CNPJ` (args do Dockerfile, variáveis `PUBLIC_*` do Astro). Valores mal formados são ignorados.
- Um teste (`apps/site/src/data/conteudo.test.ts`) falha se aparecer telefone ou e-mail de provedor pessoal no código do site.

## Consequências

- Para mostrar e-mail ou WhatsApp, o dono informa o valor no servidor (arquivo `.env` fora do Git) e o site é reconstruído.
- Um formulário no futuro exige nova ADR e atualização de `docs/lgpd/`.
