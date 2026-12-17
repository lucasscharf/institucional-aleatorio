// @ts-check
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

const portOffset = Number(process.env.PORT_OFFSET ?? 0);

export default defineConfig({
  // Endereço canônico (sitemap, Open Graph, JSON-LD). O www redireciona para cá (ADR-0002).
  site: process.env.PUBLIC_SITE_URL ?? 'https://aleatoriosolucoes.com.br',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file',
    // CSS sempre em arquivo: a CSP do Caddy não libera estilo inline (ADR-0001).
    inlineStylesheets: 'never',
  },
  integrations: [react(), sitemap()],
  server: {
    port: 4431 + portOffset,
    host: true,
    allowedHosts: ['localhost', '.localhost'],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
