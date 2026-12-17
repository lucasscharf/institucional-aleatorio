# ADR-0002: publicação no servidor de demos, no apex

- Estado: aceita
- Data: 17/12/2026

## Contexto

O servidor de demos (repositório `servidor-demos`) publica os produtos em `*.aleatoriosolucoes.com.br` por um único túnel da Cloudflare, e cada projeto pendura o seu ponto de entrada na rede `demos-edge`. O dono pediu o institucional no domínio principal, `aleatoriosolucoes.com.br`, e o condominio-erp (Quotis) em `quotis.com.br`.

## Decisão

- Endereço canônico: `https://aleatoriosolucoes.com.br`. O `www.` chega ao mesmo container e recebe 301 para o apex, com caminho e query preservados.
- O container é a imagem `infra/docker/site.Dockerfile`: Caddy sem TLS, sem admin, usuário não root, sistema de arquivos só leitura, escutando na 8080.
- No servidor, o compose do repositório (`infra/compose/compose.yaml`) recebe um arquivo do `servidor-demos` que liga o serviço à `demos-edge` com o apelido `institucional-site`. O `cloudflared/config.yml` do servidor manda o apex e o `www` para `http://institucional-site:8080`, antes do curinga.
- O apex precisa de um registro DNS próprio na zona (CNAME achatado para o túnel `demos`); o `www` já é coberto pelo curinga.
- O repositório é público, então não pode ter runner self-hosted (um pull request de fork rodaria no servidor). O deploy é manual pelo servidor (`git pull` e `make`), até o dono decidir tornar o repositório privado ou publicar a imagem num registro.

## Consequências

- Atualizar o site é rodar no servidor os passos do runbook de deploy; rollback é voltar o checkout para o commit anterior e reconstruir.
- Sem banco, não há backup a fazer: o estado inteiro está no Git.
