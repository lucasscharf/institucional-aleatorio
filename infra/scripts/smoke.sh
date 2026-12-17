#!/usr/bin/env bash
# Teste de integração da imagem: sobe o container e confere páginas, redirecionamento do www,
# cabeçalhos de segurança, 404 e o e-mail de contato. Uso: smoke.sh <imagem> [porta] [e-mail]
# Com o e-mail, a imagem precisa ter sido construída com CONTACT_EMAIL igual a ele.
set -euo pipefail

IMAGEM="${1:?uso: smoke.sh <imagem> [porta]}"
PORTA="${2:-18450}"
EMAIL="${3:-}"
NOME="institucional-smoke-$$"
APEX=aleatoriosolucoes.com.br
falhas=0

limpar() { docker rm -f "$NOME" >/dev/null 2>&1 || true; }
trap limpar EXIT

ok() { printf '  ok   %s\n' "$1"; }
falha() { printf '  FALHA %s\n' "$1"; falhas=$((falhas + 1)); }

docker run -d --name "$NOME" --read-only --cap-drop ALL \
  --tmpfs /config:uid=65534,gid=65534 --tmpfs /data:uid=65534,gid=65534 \
  -e SITE_HOST="$APEX" -p "127.0.0.1:${PORTA}:8080" "$IMAGEM" >/dev/null

for _ in $(seq 1 30); do
  if curl -fs -o /dev/null "http://127.0.0.1:${PORTA}/healthz" 2>/dev/null; then break; fi
  sleep 0.5
done

url="http://127.0.0.1:${PORTA}"
# status <caminho> <host> -> código HTTP
status() { curl -s -o /dev/null -w '%{http_code}' -H "Host: $2" "$url$1"; }
cabecalho() { curl -s -D - -o /dev/null -H "Host: $2" "$url$1" | tr -d '\r' | grep -i "^$3:" || true; }

# checar <descrição> <comando...>: conta uma falha se o comando não passar.
checar() {
  local descricao="$1"
  shift
  if "$@"; then ok "$descricao"; else falha "$descricao"; fi
}
igual() { [ "$1" = "$2" ]; }
contem() { [[ "$1" == *"$2"* ]]; }
preenchido() { [ -n "$1" ]; }
vazio() { [ -z "$1" ]; }

checar "/ responde 200" igual "$(status / "$APEX")" 200
checar "/privacidade responde 200" igual "$(status /privacidade "$APEX")" 200
checar "política da Central de Conversas responde 200" \
  igual "$(status /privacidade/central-de-conversas "$APEX")" 200
checar "exclusão de dados responde 200" igual "$(status /privacidade/exclusao-de-dados "$APEX")" 200
checar "sitemap responde 200" igual "$(status /sitemap-index.xml "$APEX")" 200
checar "caminho inexistente responde 404" igual "$(status /nao-existe "$APEX")" 404
checar "404 usa a página própria" contem "$(curl -s -H "Host: $APEX" "$url/nao-existe")" 'Página não encontrada'

checar "www responde 301" igual "$(status /servicos "www.$APEX")" 301
checar "www redireciona para o apex com caminho e query" \
  contem "$(cabecalho '/privacidade?x=1' "www.$APEX" location)" "https://$APEX/privacidade?x=1"

checar "CSP sem script" contem "$(cabecalho / "$APEX" content-security-policy)" "script-src 'none'"
checar "HSTS presente" preenchido "$(cabecalho / "$APEX" strict-transport-security)"
checar "404 também leva a CSP" preenchido "$(cabecalho /nao-existe "$APEX" content-security-policy)"
checar "sem cabeçalho Server" vazio "$(cabecalho / "$APEX" server)"

pagina="$(curl -s -H "Host: $APEX" "$url/")"
css="$(grep -o '/_astro/[^"]*\.css' <<<"$pagina" | head -n 1)"
checar "CSS com cache imutável" contem "$(cabecalho "$css" "$APEX" cache-control)" immutable
checar "JSON-LD presente" contem "$pagina" '<script type="application/ld+json">'
sem_script_executavel() { ! grep -Eq '<script( src=|>)' <<<"$1"; }
checar "página sem script executável" sem_script_executavel "$pagina"

if [ -n "$EMAIL" ]; then
  # A Cloudflare ofusca e-mail com um script que a CSP bloqueia; todo mailto precisa estar entre
  # os marcadores <!--email_off--> (componente SemOfuscacao).
  fora_dos_marcadores() { perl -0pe 's/<!--email_off-->.*?<!--\/email_off-->//gs' <<<"$1"; }
  sem_email_exposto() { ! grep -q "$EMAIL" <<<"$(fora_dos_marcadores "$1")"; }
  # Texto colado ao link ("privacidade:contato@") é espaço perdido antes de um componente.
  sem_texto_colado() { ! grep -Eq '[[:alnum:]:]<!--email_off-->' <<<"$1"; }
  for caminho in / /privacidade /privacidade/central-de-conversas /privacidade/exclusao-de-dados; do
    conteudo="$(curl -s -H "Host: $APEX" "$url$caminho")"
    checar "$caminho publica o e-mail" contem "$conteudo" "mailto:$EMAIL"
    checar "$caminho protege o e-mail da ofuscação" sem_email_exposto "$conteudo"
    checar "$caminho tem espaço antes do e-mail" sem_texto_colado "$conteudo"
  done
fi

if [ "$falhas" -gt 0 ]; then
  echo "smoke: $falhas falha(s)"
  docker logs "$NOME" 2>&1 | tail -n 20
  exit 1
fi
echo "smoke: tudo certo"
