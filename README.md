# Site institucional da Aleatório Soluções em TI

Página da empresa em `https://aleatoriosolucoes.com.br`, com o `www.` redirecionando para o apex. É um site estático em Astro com o design system `@aleatoriosolucoes/ui`, servido por um Caddy num container, sem banco, segredo nem coleta de dados.

```sh
make setup     # dependências (Node 24 e pnpm 12)
make dev       # http://localhost:4431
make verify    # portão de entrega: precisa estar verde antes de publicar
make up        # imagem de produção em http://127.0.0.1:8450
make help      # todos os alvos
```

## Documentação

- Produto: [`docs/PRD.md`](docs/PRD.md)
- Arquitetura e decisões: [`docs/architecture/`](docs/architecture/README.md)
- Operação (rodar, testar, publicar, rollback): [`docs/runbooks/`](docs/runbooks/README.md)
- LGPD: [`docs/lgpd/README.md`](docs/lgpd/README.md)

## Conteúdo

O texto da página fica em `apps/site/src/data/conteudo.ts` (serviços, resultados, setores, método, trajetória e tecnologias) e em `apps/site/src/data/site.ts` (nome, menu, redes). Os fatos vêm do currículo do fundador. Resultados obtidos em empresas anteriores aparecem atribuídos a elas, nunca como clientes da Aleatório.

O contato pessoal não entra no repositório, que é público. E-mail e WhatsApp entram só pelo build (`CONTACT_EMAIL`, `CONTACT_WHATSAPP`; ADR-0003). Sem eles, o site mostra o LinkedIn. O CNPJ, dado público da empresa, fica em `apps/site/src/data/site.ts`.
