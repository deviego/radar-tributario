# Radar 2027 · landing page

Landing page do Radar 2027: a conta da Reforma Tributária (CBS e IBS) para cinco setores, com o motor de cálculo de código aberto da Receita Federal.

Site estático em HTML, CSS e JavaScript puro, sem build e sem dependências.

## Páginas

Cada setor tem o próprio endereço, para mandar no WhatsApp:

- `/` página principal
- `/#contabilidade`, `/#academia`, `/#imobiliaria`, `/#moda`, `/#servicos`

## Onde editar

- `assets/content.js`: textos, preços, prazos e **número do WhatsApp** (`config.whatsapp`, só dígitos com DDI e DDD)
- `assets/styles.css` e `assets/sections.css`: visual
- `assets/fx.js`: animações (adaptadas da vitrine do canal Não Codei)
- `assets/componentes.js`: card de conferência, gráfico de crédito e gráfico da transição
- `assets/app.js`: montagem das páginas

## Rodar local

Abra `index.html` no navegador, ou `npx serve .` nesta pasta.

## Deploy

Projeto estático na Vercel, sem comando de build. Cada push na `main` publica sozinho.

O Radar 2027 é independente e não tem vínculo com a Receita Federal.
