# PRD: site institucional da Aleatório Soluções em TI

## Problema

A Aleatório Soluções em TI não tem página própria. Quem recebe uma proposta, um contato ou um link de produto (os produtos ficam em subdomínios de `aleatoriosolucoes.com.br`) não encontra quem é a empresa, o que ela faz e por que confiar nela.

## Objetivo

Uma página corporativa em `aleatoriosolucoes.com.br` que, em poucos minutos de leitura, mostre:

1. o que a empresa faz (serviços);
2. provas de experiência (resultados medidos, trajetória do fundador, formação);
3. como a empresa trabalha (método);
4. como entrar em contato.

## Público

Donos e gestores de pequenas e médias empresas com um sistema crítico, e líderes técnicos que procuram arquitetura, desempenho, observabilidade, segurança ou desenvolvimento com IA.

## Requisitos

| Código | Requisito |
| --- | --- |
| INS-01 | Página inicial com hero, números, serviços, resultados, setores, método, quem somos, tecnologias e contato. |
| INS-02 | Conteúdo baseado no currículo do fundador; resultados de empresas anteriores atribuídos a elas. |
| INS-03 | Contato pelo LinkedIn sempre; e-mail e WhatsApp quando configurados no build. CNPJ no rodapé, na política de privacidade e no JSON-LD. |
| INS-04 | Política de privacidade do site em `/privacidade`; dos produtos em `/privacidade/<produto>` (hoje, `central-de-conversas`), e instruções de exclusão de dados em `/privacidade/exclusao-de-dados`, exigidas pelo app da Meta. |
| INS-05 | Visual corporativo com o design system compartilhado e o logo no `BrandLogo`. |
| INS-06 | Funciona no celular, com menu sem JavaScript. |
| INS-07 | SEO básico: título, descrição, canonical, Open Graph, sitemap, robots e JSON-LD da organização. |
| INS-08 | Nenhuma coleta de dados: sem formulário, cookie, analytics ou recurso de terceiros. |
| INS-09 | `www.aleatoriosolucoes.com.br` redireciona (301) para o apex. |
| INS-10 | Rodapé com nome empresarial, CNPJ e endereço iguais aos do cartão CNPJ, para a verificação da empresa na Meta. |

## Fora do escopo por enquanto

- Formulário de contato (exigiria backend e base legal de coleta; ver ADR-0003).
- Blog, que já existe em `aleatorio.dev.br`.
- Vitrine de produtos próprios (Quotis, Central de Conversas): entra quando o dono decidir quais aparecem.
- Versão em inglês.

## Inspirações

- jdtech.com.br: estrutura de empresa de TI de pequeno porte (dor, módulos, segmentos, método, chamadas para contato).
- laripancieri.com: provas de credibilidade com a métrica no título e a trajetória com resultado por empresa.
- estudiobrendadasilvadesign.com.br: não pôde ser lido pela ferramenta (página acima de 10 MB).
