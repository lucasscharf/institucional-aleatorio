# Alvos do site (apps/site). Incluído pelo Makefile raiz.
PNPM := pnpm

.PHONY: setup dev build-site preview verify-js
setup: ## Instala as dependências (Node 24 e pnpm 12 via corepack)
	$(PNPM) install --frozen-lockfile

dev: ## Astro em modo desenvolvimento em http://localhost:4431
	$(PNPM) --filter site dev

build-site: ## Build estático em apps/site/dist
	$(PNPM) --filter site build

preview: build-site ## Serve o build em http://localhost:4431
	$(PNPM) --filter site preview

verify-js: ## Formatação, lint, tipos, testes com cobertura e build do site
	$(PNPM) format:check
	$(PNPM) --filter site lint
	$(PNPM) --filter site typecheck
	$(PNPM) --filter site test:coverage
	$(PNPM) --filter site build

VERIFY_TARGETS += verify-js
