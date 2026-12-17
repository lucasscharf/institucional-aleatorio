# Imagem do site: build estático do Astro servido por um Caddy sem TLS (o TLS termina na
# Cloudflare, ADR-0002). Contexto de build: raiz do repositório.
#   docker build -f infra/docker/site.Dockerfile -t institucional-site:local .
# Contato opcional (ADR-0003): --build-arg CONTACT_EMAIL=... CONTACT_WHATSAPP=... CNPJ=...

FROM node:24.22.3-alpine AS build
ARG SITE_URL=https://aleatoriosolucoes.com.br
ARG CONTACT_EMAIL=
ARG CONTACT_WHATSAPP=
ARG CNPJ=
WORKDIR /repo
ENV CI=true \
    COREPACK_ENABLE_DOWNLOAD_PROMPT=0 \
    npm_config_store_dir=/pnpm/store \
    pnpm_config_store_dir=/pnpm/store \
    PUBLIC_SITE_URL=$SITE_URL \
    PUBLIC_CONTACT_EMAIL=$CONTACT_EMAIL \
    PUBLIC_CONTACT_WHATSAPP=$CONTACT_WHATSAPP \
    PUBLIC_CNPJ=$CNPJ
RUN corepack enable

# pnpm fetch só precisa do lockfile: a camada do store é reaproveitada enquanto as
# dependências não mudarem.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm fetch

COPY . .
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile --filter site... \
 && pnpm --filter site build

FROM caddy:2.11.9-alpine
COPY infra/caddy/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /repo/apps/site/dist /srv/site
RUN caddy validate --adapter caddyfile --config /etc/caddy/Caddyfile
USER 65534:65534
EXPOSE 8080
HEALTHCHECK --interval=15s --timeout=3s --retries=5 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
