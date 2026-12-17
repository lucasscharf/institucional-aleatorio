# Site institucional da Aleatório: regras para agentes

Leia antes de qualquer tarefa: `docs/PRD.md`, `docs/architecture/README.md` e as ADRs em `docs/architecture/adr/`.

## Regras inegociáveis

1. O repositório é público. Telefone, e-mail pessoal, CPF e qualquer segredo nunca entram em arquivo, commit ou log. Contato publicado entra só pelo build (ADR-0003); o teste `conteudo.test.ts` barra telefone e e-mail pessoal no código.
2. Resultados de empresas em que o fundador trabalhou aparecem atribuídos a elas e nunca como clientes da Aleatório. Não use logotipos de terceiros.
3. Cores, fontes, raios e espaçamentos vêm só do design system (`@aleatoriosolucoes/ui`). Não crie tokens paralelos.
4. A página não executa JavaScript: a CSP do Caddy é `script-src 'none'` (ADR-0001). Componentes React rodam só no build.
5. Nunca desative testes, lint, cobertura ou validações para fazer algo passar.
6. Decisão arquitetural nova exige ADR.
7. Commits pequenos, mensagens em português, terminando com a linha `Co-Authored-By:` do modelo que escreveu o commit.

## Convenções

| Item                               | Valor                                                      |
| ---------------------------------- | ---------------------------------------------------------- |
| Node                               | 24, pnpm 12 (corepack)                                     |
| Site                               | Astro 7 estático, `apps/site`                              |
| Design system                      | `@aleatoriosolucoes/ui`                                    |
| Textos de interface, docs, commits | português do Brasil                                        |
| Endereço                           | `aleatoriosolucoes.com.br` (canônico); `www.` responde 301 |
| Porta do Astro em dev              | 4431 (+ `PORT_OFFSET`)                                     |
| Porta local da imagem              | 8450 (`SITE_PORT`)                                         |

## Comandos

| Comando                 | Uso                                    |
| ----------------------- | -------------------------------------- |
| `make setup`            | instala dependências                   |
| `make dev`              | Astro em modo desenvolvimento          |
| `make verify`           | portão de entrega: precisa estar verde |
| `make up` / `make down` | imagem de produção local               |
