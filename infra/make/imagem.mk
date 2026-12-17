# Imagem Docker do site e teste de integração dela. Incluído pelo Makefile raiz.
SITE_IMAGE ?= institucional-site:local
SMOKE_PORT ?= 18450
COMPOSE := docker compose -f infra/compose/compose.yaml -f infra/compose/compose.local.yaml

.PHONY: imagem smoke up down logs verify-imagem
imagem: ## Constrói a imagem do site (Caddy com o build estático)
	docker build -f infra/docker/site.Dockerfile -t $(SITE_IMAGE) .

smoke: ## Sobe a imagem num container descartável e confere páginas, 301 do www e cabeçalhos
	./infra/scripts/smoke.sh $(SITE_IMAGE) $(SMOKE_PORT)

up: ## Sobe o site com o compose em http://127.0.0.1:8450
	SITE_IMAGE=$(SITE_IMAGE) $(COMPOSE) up -d --build --wait

down: ## Derruba o site local
	$(COMPOSE) down

logs: ## Logs do site local
	$(COMPOSE) logs -f --tail=100

verify-imagem: imagem smoke

VERIFY_TARGETS += verify-imagem
