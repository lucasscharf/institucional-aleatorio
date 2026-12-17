# Deploy e rollback

O site roda no servidor de demos (repositório `servidor-demos`), atrás do túnel da Cloudflare (ADR-0002). O servidor não tem Node: o build acontece dentro do Docker.

## Primeira instalação (uma vez)

1. Clone o repositório no lugar dos checkouts de deploy:

   ```sh
   git clone https://github.com/lucasscharf/institucional-aleatorio.git /srv/demos/institucional-aleatorio
   ```

2. No `servidor-demos`, crie `institucional/compose.demo.yaml`. Ele liga o serviço à rede de entrada:

   ```yaml
   services:
     site:
       networks:
         edge:
           aliases: [institucional-site]
   networks:
     edge:
       name: demos-edge
       external: true
   ```

3. No `Makefile` do `servidor-demos`, acrescente `INSTITUCIONAL_SRC=/srv/demos/institucional-aleatorio` ao `.env` e os alvos:

   ```make
   INSTITUCIONAL := docker compose -p institucional \
   	-f $(INSTITUCIONAL_SRC)/infra/compose/compose.yaml \
   	-f $(CURDIR)/institucional/compose.demo.yaml \
   	$(if $(wildcard institucional/.env),--env-file $(CURDIR)/institucional/.env)

   institucional-up: ## Constrói e sobe o site institucional (https://aleatoriosolucoes.com.br)
   	$(INSTITUCIONAL) up -d --build --wait --remove-orphans
   ```

   O `institucional/.env` é opcional e serve só para o contato (`CONTACT_EMAIL`, `CONTACT_WHATSAPP`, `CNPJ`; ADR-0003). Fica fora do Git, com modo 0600.

4. Em `cloudflared/config.yml`, troque a regra que hoje responde 404 para o `www` por estas duas, antes do curinga, e recrie o `cloudflared`:

   ```yaml
   - hostname: aleatoriosolucoes.com.br
     service: http://institucional-site:8080
   - hostname: www.aleatoriosolucoes.com.br
     service: http://institucional-site:8080
   ```

5. Crie o registro DNS do apex. O `www` já é coberto pelo curinga:

   ```sh
   cloudflared tunnel route dns demos aleatoriosolucoes.com.br
   ```

## Atualizar

```sh
git -C /srv/demos/institucional-aleatorio pull --ff-only
make -C <servidor-demos> institucional-up
```

## Conferir

```sh
curl -sI https://aleatoriosolucoes.com.br/ | head -n 1                        # HTTP/2 200
curl -sI https://www.aleatoriosolucoes.com.br/privacidade | grep -i location  # https://aleatoriosolucoes.com.br/privacidade
curl -s https://aleatoriosolucoes.com.br/robots.txt                             # aponta o sitemap do apex
```

## Rollback

Não há banco: voltar é só reconstruir um commit anterior.

```sh
git -C /srv/demos/institucional-aleatorio checkout --detach <sha anterior>
make -C <servidor-demos> institucional-up
```

Para retomar a `main` depois: `git -C /srv/demos/institucional-aleatorio checkout main && git pull --ff-only`.
