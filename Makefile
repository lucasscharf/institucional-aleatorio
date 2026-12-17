# Makefile fino: os alvos ficam em infra/make/<area>.mk. `make help` lista todos.
SHELL := /bin/bash
.DEFAULT_GOAL := help

VERIFY_TARGETS :=

include infra/make/site.mk
include infra/make/imagem.mk
include infra/make/qualidade.mk

.PHONY: help verify
help: ## Lista os alvos
	@grep -hE '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-18s %s\n", $$1, $$2}'

verify: $(VERIFY_TARGETS) ## Portão de entrega: formatação, lint, tipos, testes, build, scripts e imagem
	@echo "verify: tudo verde"
