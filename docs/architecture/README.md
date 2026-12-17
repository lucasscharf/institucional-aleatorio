# Arquitetura

Site estático. O Astro gera HTML e CSS no build; um Caddy num container serve os arquivos. Não há backend, banco, sessão nem JavaScript executado no navegador.

## Contexto (C4, nível 1)

```mermaid
C4Context
  title Contexto do site institucional
  Person(visitante, "Visitante", "Cliente em potencial ou parceiro")
  System(site, "Site institucional", "aleatoriosolucoes.com.br")
  System_Ext(cloudflare, "Cloudflare", "DNS, TLS e túnel")
  System_Ext(linkedin, "LinkedIn", "Canal de contato")
  Rel(visitante, cloudflare, "HTTPS")
  Rel(cloudflare, site, "Túnel (HTTP na rede interna)")
  Rel(visitante, linkedin, "Contato")
```

## Containers (C4, nível 2)

```mermaid
C4Container
  title Containers no servidor de demos
  Person(visitante, "Visitante")
  System_Ext(cloudflare, "Cloudflare", "TLS e túnel demos")
  Container_Boundary(servidor, "Servidor de demos") {
    Container(cloudflared, "cloudflared", "Container do servidor-demos", "Entrega o tráfego dos hosts aleatoriosolucoes.com.br e www")
    Container(site, "institucional-site", "Caddy 2 + HTML estático", "Serve o build do Astro; 301 do www para o apex; cabeçalhos de segurança")
  }
  Rel(visitante, cloudflare, "HTTPS")
  Rel(cloudflare, cloudflared, "Túnel de saída")
  Rel(cloudflared, site, "HTTP :8080, rede demos-edge")
```

## Componentes do build (C4, nível 3)

```mermaid
flowchart LR
  conteudo["src/data/conteudo.ts\nsite.ts"] --> paginas["src/pages/*.astro"]
  ds["@aleatoriosolucoes/ui\n(tokens, Tailwind, Inter, BrandLogo)"] --> paginas
  componentes["src/components\n(Header, Footer, Section, Logo)"] --> paginas
  paginas -->|astro build| dist["dist/ (HTML, CSS, fontes)"]
  dist -->|COPY| imagem["Imagem Caddy"]
```

## Decisões

As decisões estão em [`adr/`](adr/README.md).
