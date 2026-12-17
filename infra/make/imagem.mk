# Imagem Docker do site e teste de integração dela. Incluído pelo Makefile raiz.
SITE_IMAGE ?= institucional-site:local
SMOKE_PORT ?= 18450
# A imagem do smoke publica um e-mail fictício, para testar o caminho do contato por e-mail.
SMOKE_IMAGE ?= institucional-site:smoke
SMOKE_CONTACT_EMAIL ?= contato@exemplo.com.br
COMPOSE := docker compose -f infra/compose/compose.yaml -f infra/compose/compose.local.yaml

.PHONY: imagem imagem-smoke smoke up down logs verify-imagem
imagem: ## Constrói a imagem do site (Caddy com o build estático)
	docker build -f infra/docker/site.Dockerfile -t $(SITE_IMAGE) .

imagem-smoke:
	docker build -f infra/docker/site.Dockerfile -t $(SMOKE_IMAGE) \
		--build-arg CONTACT_EMAIL=$(SMOKE_CONTACT_EMAIL) .

smoke: imagem-smoke ## Sobe a imagem num container descartável e confere páginas, 301 do www, e-mail e cabeçalhos
	./infra/scripts/smoke.sh $(SMOKE_IMAGE) $(SMOKE_PORT) $(SMOKE_CONTACT_EMAIL)

up: ## Sobe o site com o compose em http://127.0.0.1:8450
	SITE_IMAGE=$(SITE_IMAGE) $(COMPOSE) up -d --build --wait

down: ## Derruba o site local
	$(COMPOSE) down

logs: ## Logs do site local
	$(COMPOSE) logs -f --tail=100

verify-imagem: smoke

VERIFY_TARGETS += verify-imagem
