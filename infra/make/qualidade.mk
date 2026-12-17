# Verificações de scripts e do compose. Incluído pelo Makefile raiz.
SHELLCHECK_IMAGE ?= koalaman/shellcheck:v0.11.0

.PHONY: verify-scripts verify-compose
verify-scripts: ## Shellcheck dos scripts de infra
	docker run --rm -v "$(CURDIR):/mnt:ro" -w /mnt $(SHELLCHECK_IMAGE) infra/scripts/*.sh

verify-compose: ## Valida os arquivos de compose
	docker compose -f infra/compose/compose.yaml -f infra/compose/compose.local.yaml config -q

VERIFY_TARGETS += verify-scripts verify-compose
