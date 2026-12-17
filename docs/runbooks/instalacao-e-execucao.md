# Instalar, rodar e testar

## Pré-requisitos

- Node 24 e pnpm 12 (`corepack enable` instala o pnpm da versão do `package.json`).
- Docker com Compose v2, para a imagem e para o `make verify`.

## Rodar

```sh
make setup        # pnpm install
make dev          # Astro em http://localhost:4431, com recarga ao editar
make up           # imagem de produção em http://127.0.0.1:8450 (make down para parar)
```

Para testar o redirecionamento do `www` na imagem local:

```sh
curl -sI -H 'Host: www.aleatoriosolucoes.com.br' http://127.0.0.1:8450/   # 301 para o apex
```

Para ver o contato completo, crie `infra/compose/.env` a partir do `.env.example` (fora do Git) e rode `make up` de novo.

## Testar

```sh
make verify
```

O `verify` roda, nesta ordem:

1. Prettier, ESLint e `astro check`.
2. Vitest com cobertura mínima de 90% de linhas e 80% de ramos. Os testes cobrem o contato configurável, os dígitos verificadores do CNPJ, o JSON-LD, o menu apontando para seções que existem e a ausência de telefone ou e-mail pessoal no código.
3. O build do Astro.
4. O build da imagem e o `infra/scripts/smoke.sh`, que sobe o container e confere:
   - o 200 das páginas e o 404 próprio;
   - o 301 do `www` com caminho e query;
   - a CSP sem script, o HSTS, a ausência do cabeçalho `Server` e o cache imutável dos arquivos com hash.
5. O shellcheck dos scripts e a validação do compose.
