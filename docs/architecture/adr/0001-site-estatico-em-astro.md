# ADR-0001: site estático em Astro com o design system

- Estado: aceita
- Data: 17/12/2026

## Contexto

A empresa precisa de uma página institucional que mude pouco, carregue rápido e custe quase nada para manter. Os outros projetos usam Astro para o site (condominio-erp) e o design system compartilhado `@aleatoriosolucoes/ui`.

## Decisão

- Astro 7 com `output: 'static'`, em `apps/site`, no mesmo molde do site do condominio-erp.
- Estilo só pelo design system: `@import '@aleatoriosolucoes/ui/styles.css'`, paleta padrão (azul petróleo) e logo no `BrandLogo` com o ícone `Dice5` do Lucide (dado, de "aleatório").
- Componentes React do design system são renderizados no build. A página final não carrega JavaScript.
- CSS sempre em arquivo (`build.inlineStylesheets: 'never'`), para a CSP ser `style-src 'self'` e `script-src 'none'`.
- Seções escuras usam a classe `dark` do design system num invólucro, sem cores próprias.

## Consequências

- Mudar o texto é editar `src/data/*.ts` e publicar uma imagem nova.
- Qualquer interação que precise de script (formulário, carrossel) exige rever a CSP e esta ADR.
