# Diário — Denavita

## 2026-11-27 · Rodada enxuta de reforço (seção 2.3 do `PROGRAMA.md`)

- **Papel e sessão:** coleta enxuta e preparação de briefings executadas pela sessão Gemini, com revisão cruzada do Claude e do ChatGPT sobre os PRs `#1525` e `#1527` e confirmação de checkout do Bruno no `#1526` (`ccffd2373`).
- **Coletas realizadas (`1-bruto/20261127-0915-reforco-enxuto/FONTE.md`):**
  1. Search Console (`sc-domain:emcasacomcecilia.com`, leitura de consultas `*denavita`, páginas `*denavita` e inspeção de 4 URLs) e Bing Webmaster Tools (`19/11` último rastreamento; *AI Performance* sem linhas até `25/11`).
  2. Google Autocompletar (`client=firefox`, `hl=pt-BR`, `gl=BR`, 18 sementes) e Google Trends Brasil (`geo=BR`, 12 meses e 90 dias, marca, grupos de categorias e dois grupos de concorrentes).
  3. Vitrine pública (`denavita.com.br`), amostra de 27 cartões ativos na Biblioteca de Anúncios da Meta (`country=BR`, ~820 resultados), fichas públicas de 4 produtos da Denavita + 2 da Desinchá (`desincha.com.br`) e 2 simulações de resumo em `seguro.denavita.com.br` antes da etapa de identificação.
- **Bloqueios e paradas respeitados:** `denavita.com.br/products.json` devolveu `HTTP 429` à requisição simples (parada imediata, leitura feita pelo navegador com espaçamento); `/pages/regras-de-frete-gratis` devolveu erro da própria loja; simulação em `seguro.denavita.com.br` parou antes de `1 · Identificação` (sem CPF/dados pessoais).
- **Saídas integradas:**
  - `black-friday-denavita.json` atualizado com os `15% OFF` de `27/11` (alinhado ao `#1526`, reconferência em `28/11`), banner de frete grátis `R$ 139*` e seção do `Trio de Favoritos`; `denavita-e-boa.json` mantido perene a `10%` com menção qualitativa ao kit e malha `relatedArticles` atualizada nos 7 artigos de 19/11.
  - Briefings `DV12`, `DV13` (com pendência explícita do rótulo traseiro) e `DV14` na seção 1 da `Fila-de-Pautas.md`; `DV15` (`Coenzima Q10`, esgotada em `27/11`) na seção 2.

## 2026-12-04 · Segunda passada rápida pós-Black Friday (`Fase 1, #1`)

- **Coletas realizadas (`1-bruto/20261204-reforco/FONTE.md`):**
  1. Vitrine `denavita.com.br` e catálogo `/collections/combos` (23 kits), confirmando fim da Black Friday, faixa padrão `"ATÉ 40% OFF EM TODO O SITE • FRETE GRÁTIS EM COMPRAS A PARTIR DE R$139* • PARCELAMENTO EM ATÉ 12X NO CARTÃO"` e dois slugs antigos despublicados (`HTTP 404`: `/products/kit-queridinhos-denavita` e `/products/omega-3-com-epa-dha`).
  2. Três retestes no checkout `seguro.denavita.com.br/checkout` (parando antes da identificação): `EMCASA` voltou a **10% OFF** e acumulou em `Laranja Moro` `1 un.` (`R$ 76,90 → R$ 69,21`), variante de `3 meses / 90 cáps.` (`R$ 153,80 → R$ 138,42`) e kit `Trio de Favoritos` (`R$ 138,90 → R$ 125,01`).
  3. Leitura completa dos preços de `04/12` na Denavita (incluindo correção da anomalia dos combos do `Bio Magnésio` `R$ 59,90 / R$ 119,80 / R$ 179,70`, subida do `Trio Magnésio` `R$ 69,90 / R$ 114,90 / R$ 149,90`, retorno do `Laranja Moro` a `R$ 76,90 / R$ 153,80 / R$ 230,70`, queda de `Tons` 3 un. a `R$ 151,80` e checagem das 5 fotos de `DV13` `Quitosana, Psyllium e Triptofano`, que segue sem rótulo traseiro) e na Desinchá (`R$ 56,20 / R$ 69,90` sachê; `R$ 114,20 / R$ 279,80` Moro HD).
  4. Search Console (`05/11–02/12/2026`: `8` cliques, `1.924` impressões, pos. `8,5`; 4 URLs inspecionadas e indexadas, incluindo `DV12` e `DV14`), Bing AI Performance (`14` citações no Copilot) e Meta Ads Library (`~480` anúncios ativos sem menção a Black Friday).
- **Saídas integradas (GO do Bruno em `05/12/2026 00:05 -03:00`):**
  - Banner `content/campanhas/denavita-black-friday-2026.json` removido; `black-friday-denavita.json` virado ao passado (`seoTitle` `533 px`); 9 demais artigos afetados atualizados com preços/combos/frete `R$ 139*` de `04/12`, remoção dos dois links `404` e costura de links internos em prosa para `DV12` e `DV14`; handoff de `/cupons/denavita` entregue em `../../02_Artigos/denavita-reforco-fatos-0412.md`; `Fila-de-Pautas.md` limpa (`DV13` movida para seção 2 bloqueada pelo rótulo traseiro).
