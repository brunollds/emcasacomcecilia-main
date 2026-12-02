# Job 4: Conformação Técnica para JSON Canônico

---

## 1. Missão
Converter o texto revisado em Markdown para o arquivo JSON estruturado em `content/reviews/<slug>.json` e registrá-lo no `content/reviews/_manifest.json`. Artigo que sai em outros idiomas vira uma família de 11 JSONs (seção 3).

---

## 2. Regras Estritas do JSON
1. **Campos Obrigatórios:** `id`, `slug`, `title`, `description`, `publishedAt`, `publishedAtISO`, `category`, `reviewKind`, `type`, `author`, `contentSections`.
   *(Nota: `readingTime` NÃO é campo do JSON; o tempo de leitura é calculado automaticamente em tempo de execução pelo template).*
   - `id`: número inteiro que nenhum outro JSON usa. Numa família, cada versão tem o seu.
   - `isNew: true` só no artigo em português e só no mês em que ele sai. As traduções levam `isNew: false`.
2. **Afiliados (quando aplicável):**
   - `coupon`: o código que o leitor copia no dock e na sidebar (ex: `"CECI"`). O campo se chama `coupon`, mas o texto chama o código pelo nome que ele tem na loja: o `CECILIA010` da YesStyle é código de recompensa, nunca cupom (regras em `CONTRATOS-DE-CONTEUDO.md`).
   - `affiliate`: Slug do cupom correspondente em `src/lib/couponsData.ts`. Artigo de várias lojas leva uma lista (`"affiliate": ["shein", "temu"]`, de 2 a 6 lojas, sem repetir; uma loja só é o slug, sem lista). Nele, todo link de loja diz de qual loja é pelo campo `store`: o botão de seção externo e patrocinado (`section.links[]`), a foto com `href` e a peça do card de estilo com `url`. Sem `store`, ou com `store` fora da lista do `affiliate`, o `validate:content` barra (`scripts/multi-store-checks.ts`). Em artigo de uma loja só, `store` não existe.
   - `editorialNote`: Texto de divulgação, com no máximo 3 linhas no celular e sem data.
   - `metaDescription`: obrigatória em todo artigo em português com `coupon`. Vem do `meta_description` do briefing e segue a regra do Job 1 ("Snippet com o código"): código e % na 1ª frase, código até o caractere 100, até 155 caracteres, sem data, sem R$, salvo o preço da promoção em artigo de campanha (`bodyDatesReason: "campanha"`) e o valor de regra da loja ("acima de R$ 99", "pedido mínimo de R$ 100", "frete grátis a partir de R$ 199"), e sem abrir com "Cupom <loja>".
3. **Mídia, Imagens & Vídeos (Sub-etapa de Assets):**
   - A capa e as imagens do corpo chegam prontas do Job 6: aprovadas pelo Bruno, no CDN e verificadas, com caminhos, alts e legendas na seção "Capa e imagens" da nota. Sem esse registro o Job 4 não começa. Aqui elas só entram no JSON, com as regras abaixo; imagem nova que aparecer no Job 4 volta ao Job 6.
   - `image`: Caminho da imagem principal (Hero).
   - `imageAlt`: Texto alternativo descritivo e acessível (sem clickbait).
   - `imageFit` (`"contain"` | `"cover"` | `"wide"` | `"square"`) e `imageAspect`.
   - Imagens inline nas `contentSections`, a partir do Plano de imagens do Job 2: **no mínimo uma além da capa** (o piso, não a meta; quanto mais, melhor, sem repetir e sem fugir do tema). A folha de contato que o Bruno aprova antes do upload mostra a capa e todas as imagens do corpo, com o alt e a legenda de cada uma. PR de artigo só com a capa não é aberto.
   - `gallery`: Array de fotos com legenda (`caption`) rica quando houver múltiplos ângulos/detalhes.
   - `video` (MP4/loop) ou `youtubeUrl` (registrado em `video-metadata.js` se for primário).
   - **Caminhos sempre locais:** `image`, `imageAlt`, `images[].src` e `gallery[].image` usam `/images/reviews/<marca>/<arquivo>.webp`. Nunca escrever URL `cdn.emcasacomcecilia.com` no JSON nem alterar chaves de `localVideoMetadata`/`video-pages`: o mapa de entrega troca pela URL do CDN só na renderização.
   - **Toda imagem NOVA precisa entrar na biblioteca de mídia** (seguir `docs/GUIA-MIDIA-EDITORIAL.md`): arquivo comprimido em `public/images/...`, inventário gerado com `--merge --stdout`, upload FTPS + verificação HTTPS, `prepare-delivery --append` e `phase5-export --write/--check`. No `data/media-manifest.json`, inserir **só as entradas novas**, onde a ordem alfabética as põe, sem reordenar o resto: gravar o `--merge` inteiro reordena blocos antigos e reescreve centenas de referências. Imagem em `public/` fora do manifesto/mapa reprova o `candidate-proof`/`deploy:prepare` (bytes novos não mapeados). Upload é escrita em produção e depende de GO do Bruno.
   - **Proporção antes do `imageFit`:** conferir largura×altura reais. `"contain"` sem `imageAspectRatio` cai numa caixa 16:9 e gera barras brancas em foto quadrada/quase quadrada. Foto quadrada: `"square"`; outras: declarar `imageAspectRatio` (ex.: `1.3333` para 4:3, `1.7758` para 16:9). Hero: `imageAspect` coerente com a foto (`landscape`/`portrait`/`square`).
   - **A capa nos cartões:** o `imageFit` do topo também decide como a capa aparece nos cartões das listas (a `/reviews`, as subpáginas de loja e a home), que cortam as laterais de uma capa 16:9. Capa com texto escrito, ilustração com legenda, montagem de produtos ou grade de logos: `"contain"` (a capa inteira sobre fundo branco). Foto sem texto: `"cover"`, com o `imagePosition` se o assunto não estiver no centro. Na capa larga do topo do artigo o campo não muda nada.
   - **Carrossel:** várias fotos na mesma seção via `images[]` (cada item com `src`, `alt`, `caption`, `objectFit`, `aspectRatio`). Não repetir no `gallery` as fotos já usadas no corpo.
   - **Origem e licença:** registrar na nota do vault a origem de cada foto (própria, foto de manual, marca) e a autoria; crédito também na `caption` quando a imagem não for da autora.
4. **Links nas Seções:**
   - Link para a página da loja é relativo e fica no idioma do artigo: `/cupons/<marca>` em português e `/<locale>/coupons/<marca>` nos outros idiomas (ex.: `/en/coupons/yesstyle`). O `npm run test:review-i18n` reprova link de loja em outro idioma.
   - Links externos de loja devem ter `"sponsored": true`.
4b. **Resposta rápida:** a primeira seção (`Resposta rápida` e equivalentes nos idiomas) leva só `heading` e `paragraphs` com um item de 40 a 60 palavras; sem `bullets`, `postParagraphs`, `comparisonTable`, `couponTiers`, `emphasis`, `image` ou `images` (`REGRAS-GLOBAIS.md`, seção 6).
4c. **Relacionados (`relatedArticles`):** cada item é só `{ "slug": "<slug>" }`, de um artigo publicado no mesmo idioma (rascunho não tem página). Sem `title`: a sidebar e a gaveta do celular mostram o título atual do artigo de destino. O `validate:content` barra o `title`, qualquer outro campo e o slug que não leva a um artigo publicado no idioma.
4d. **Card de estilo (`styling`):** artigo novo de moda com card ganha entrada em `scripts/styling-required.json`, com o título exato de cada capítulo que o briefing lista. O `validate:content` barra capítulo da lista sem o card.
4e. **Blocos do caderno (#1354):** campos da seção, usados só quando o briefing ou o texto pede (quando usar: Job 2, seção 5). O `validate:content` barra o que fugir dos limites.
   - `metrics`: `{ "items": [{ "label", "value", "unit"?, "note"? }], "summary"?: { "badge"?, "text" } }`. De 2 a 6 itens, rótulos sem repetir, sem markdown em `label`, `value`, `unit`, `note` e `badge`; o `summary.text` aceita `**negrito**`. O `unit` é o sufixo colado ao valor ("/10", "h", "%").
   - `comparisonTable.filters`: `[{ "label", "rows": [0, 2, …] }]`. De 2 a 6 filtros; `rows` são os índices (a partir de 0) das linhas de `comparisonTable.rows`, sem repetir e dentro da tabela. Mudou a ordem das linhas, refazer os índices.
   - `checklist`: `{ "title"?, "items": ["…"] }`. De 2 a 8 itens; `title` sem markdown (sem título, o site usa o do idioma). O código da loja citado num item fica copiável, como no corpo.
   - `simulator`: `{ "title"?, "scenarios": [{ "label", "lines": [{ "label", "value", "highlight"? }], "totalLabel"?, "totalValue", "note"? }] }`. De 2 a 4 cenários, de 1 a 6 linhas por cenário, sem rótulo repetido no mesmo cenário, sem markdown em rótulos e valores. `highlight` marca a linha do desconto. O `note` diz se o cenário foi visto no carrinho ou é conta pela regra da loja.
   - Família: mesma forma nas 11 versões (número de itens, de filtros com as mesmas linhas, de itens da lista, de cenários e de linhas), com o texto traduzido (`test:review-i18n`).
4f. **Quadro de decisão, botões de seção, acordeão e print do carrinho:**
   - `decision`: no nível do artigo, `{ "takeIf": ["…"], "skipIf": ["…"] }`, o quadro "Leve se / Passe se" logo antes do FAQ. De 1 a 3 frases em cada lista, sem markdown e sem "R$"; só campos `takeIf` e `skipIf`; os rótulos vêm do site. Guia e comparativo (`reviewKind` `guia` ou `editorial`) podem levar, e o Job 2 diz quando entra; `reviewKind: "produto"` nunca leva (tem prós e contras), e o `validate:content` barra. Família: o mesmo número de frases em cada lista nas 11 versões, nenhuma igual à do PT (`test:review-i18n`).
   - `section.links[]`: botões de link da seção, `[{ "label", "href", "sponsored"?, "store"? }]`. Link externo de loja leva `"sponsored": true`; o link para a página da loja segue a regra da seção 2, item 4. Em artigo de várias lojas, `store` é obrigatório (item 2). Família: mesmos links e mesmos `store` em todos os idiomas, só o `label` traduzido.
   - `accordionBlock`: `{ "heading": "…", "paragraphs": ["…"] }`, um bloco recolhido no fim da seção, para lista longa ou detalhe que não precisa estar à vista. O texto aceita o markdown curto do site (`[texto](/caminho)` e `**negrito**`), entra no tempo de leitura e no "Ouvir", e passa pelas mesmas regras de prosa do corpo (datas, "R$" e as demais de `scripts/review-prose-checks.ts`). Não serve para esconder FAQ, preço ou o passo a passo do checkout, que ficam no corpo.
   - `cartPrint` (em `src/lib/couponsData.ts`, não no JSON do artigo): o print do código aplicado no carrinho, no fim do "Como usar" da loja, só em português. O campo `article` é o slug do tutorial "como usar" que mostra o mesmo cenário do print. Só entra print que mostra o código e o percentual de hoje; trocou a oferta, troca ou tira o print. Artigo novo de "como usar" de uma loja que tem `cartPrint` confere se o `article` aponta para ele.
5. **FAQ:** uma seção de `contentSections` com o título de FAQ do idioma e `bullets`, um por pergunta: a pergunta terminando em `?` (`？` em chinês e japonês; `؟` em árabe) e a resposta logo depois, no mesmo item. Pergunta sem negrito: `Pergunta? resposta`, nunca `**Pergunta?** resposta` (o FAQ corta no primeiro `?` e os asteriscos aparecem no acordeão e no `FAQPage`; o `validate:content` barra). É essa seção que vira o `FAQPage` no schema da página.

   | Idioma | Título da seção |
   |---|---|
   | pt | Perguntas frequentes |
   | en | Frequently asked questions |
   | es | Preguntas frecuentes |
   | fr | Questions fréquentes |
   | de | Häufige Fragen |
   | it | Domande frequenti |
   | ko | 자주 묻는 질문 |
   | ja | よくある質問 |
   | zh-hant | 常見問題 |
   | zh-hans | 常见问题 |
   | ar | الأسئلة الشائعة |

6. **Manifesto:** acrescentar o `<slug>` no fim de `content/reviews/_manifest.json`, que segue a ordem de publicação. Uma família entra junta, na ordem dos idiomas da tabela acima.
7. **Índice gerado:** depois de criar ou editar JSON, rodar `node scripts/content/build-index.mjs` e commitar `src/lib/generated/content-index.ts` junto com os JSONs. O `npm run dev` lê só esse índice.
8. **Conferência comercial e visual da página pronta:** antes de avançar para os gates, confirmar nos artigos comerciais com oferta aplicável: (a) a pergunta literal sobre o cupom no FAQ, trazendo código e percentual na 1ª frase quando essa for a mecânica da loja, coerente no acordeão HTML e no `FAQPage`; (b) os links de afiliado (`href` em https) nas fotos de produto elegíveis tanto no artigo quanto no lightbox; e (c) o passo a passo visível do checkout no corpo e, quando existir tutorial "como usar" com o mesmo cenário da captura da loja, o vínculo `cartPrint.article` em `couponsData.ts`.

---

## 3. Artigos em outros idiomas

A build confere estas regras; o resumo técnico também está no `CLAUDE.md`, em "Artigos em outros idiomas".

1. Uma família é o conjunto de JSONs com a mesma `translationKey`: uma versão em cada um dos 11 idiomas (`pt`, `en`, `es`, `fr`, `de`, `it`, `ko`, `ja`, `zh-hant`, `zh-hans`, `ar`, sendo `ar` em direção RTL), cada uma com `locale` explícito, inclusive o `locale: "pt"` da fonte. O `npm run test:review-i18n` reprova família com idioma faltando.
2. A URL sai sozinha: `/reviews/<slug>` em português e `/<locale>/reviews/<slug>` nos outros idiomas. Não criar `page.tsx`, hreflang, seletor de idioma nem entrada em `src/lib/i18n/clusters/` para a tradução aparecer. Redirect só ao mudar a URL de um artigo já publicado.
3. Iguais nas 11 versões: `translationKey`, `category`, `reviewKind`, `author`, `affiliate`, `coupon`, `image`, `imageFit`, `imageAspect`, o vídeo e `draft`, e também `publishedAtISO` quando as versões saem juntas (o `isNew` vai só no português; item 1 da seção 2). A build reprova `affiliate` ou `coupon` diferentes. O link do `cta` é o mesmo nos 11 idiomas na YesStyle; na SHEIN, o português usa o link brasileiro do código e os outros idiomas usam o link neutro (nota do cluster SHEIN).
4. Escritos em cada idioma: `title`, `seoTitle`, `description`, `metaDescription`, `type`, `imageAlt`, `pros`, `cons`, `contentSections`, `editorialNote`, o `text` e o `label` do `cta`, e `publishedAt` no formato de data do idioma (`28 de setembro de 2026`, `September 28, 2026`, `28. September 2026`, `2026년 9월 28일`, `2026年9月28日`, `21 نوفمبر 2026`). O `seoTitle` de pt, en, es, fr, de e it é medido com `npm run title:width -- "<título>"`: até 590 px, e acima de 600 px o `validate:content` barra.

   O `type` aparece no cabeçalho do artigo, nos cards da vitrine do idioma e nos relacionados, então vai no idioma da versão, com o sentido do PT e o termo que as famílias já usam (tabela abaixo). Igual ao PT só "Editorial" em `en` e `es`; em `ko`, `ja`, `zh-hant` e `zh-hans`, nunca em letras latinas; em `ar`, em escrita árabe. O `npm run test:review-i18n` reprova os casos fora da regra. "Editorial" segue o selo do mesmo cabeçalho (`kindLabel.editorial` em `src/components/review/articleCopy.ts`), para os dois rótulos baterem. Rótulo novo: traduzir o sentido e acrescentar a coluna aqui.

   | Idioma | Guia & Cupons | Editorial | Primeiras Impressões | Guia de Black Friday | Comparativo | Guia do Código de Indicação | Comparativo de Lojas | Guia de Entrega e Frete | Análise de Reputação | Guia de Compra | Guia de Tamanho | Guia de Decisão |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | en | Guide & Coupons | Editorial | First Impressions | Black Friday Guide | Comparison Guide | Referral Code Guide | Store Comparison | Shipping Guide | Reputation Analysis | Buying Guide | Size Guide | Decision Guide |
   | es | Guía & Cupones | Editorial | Primeras Impresiones | Guía de Black Friday | Guía comparativa | Guía del código de referido | Comparativa de Tiendas | Guía de Envíos | Análisis de reputación | Guía de compra | Guía de tallas | Guía de decisión |
   | fr | Guide & Coupons | Éditorial | Premières impressions | Guide Black Friday | Guide comparatif | Guide du code de parrainage | Comparatif de boutiques | Guide de livraison | Analyse de réputation | Guide d'achat | Guide des tailles | Guide de décision |
   | de | Ratgeber & Gutscheine | Redaktionell | Erste Eindrücke | Black-Friday-Ratgeber | Vergleich | Empfehlungscode-Ratgeber | Shop-Vergleich | Versand-Ratgeber | Reputationsanalyse | Kaufratgeber | Größenratgeber | Entscheidungsratgeber |
   | it | Guida e coupon | Editoriale | Prime impressioni | Guida al Black Friday | Guida comparativa | Guida al codice invito | Confronto tra negozi | Guida alle spedizioni | Analisi della reputazione | Guida all'acquisto | Guida alle taglie | Guida alla decisione |
   | ko | 가이드 & 쿠폰 | 에디토리얼 | 첫인상 리뷰 | 블랙프라이데이 가이드 | 비교 가이드 | 추천 코드 가이드 | 쇼핑몰 비교 | 배송 가이드 | 평판 분석 | 구매 가이드 | 사이즈 가이드 | 결정 가이드 |
   | ja | ガイド＆クーポン | エディトリアル | ファーストインプレッション | ブラックフライデーガイド | 比較ガイド | 紹介コードガイド | ショップ比較 | 配送ガイド | 評判分析 | 購入ガイド | サイズガイド | 判断ガイド |
   | zh-hant | 指南與優惠碼 | 編輯專題 | 初次使用心得 | 黑色星期五指南 | 比較指南 | 推薦碼指南 | 購物平台比較 | 運送指南 | 口碑分析 | 購買指南 | 尺碼指南 | 決策指南 |
   | zh-hans | 指南与优惠码 | 编辑专题 | 首次使用体验 | 黑色星期五指南 | 对比指南 | 推荐码指南 | 购物平台比较 | 运送指南 | 口碑分析 | 购买指南 | 尺码指南 | 决策指南 |
   | ar | دليل وكوبونات | مقال تحريري | انطباعات أولى | دليل الجمعة البيضاء | مقارنة | دليل رمز الإحالة | مقارنة متاجر | دليل الشحن | تحليل السمعة | دليل شراء | دليل المقاسات | دليل |

   Em `ar`, os artigos de guia geral dos clusters de tecnologia e e-commerce usam também `دليل`, `دليل عملي`, `دليل الاستضافة` e `دليل استخدام` (valores dos JSONs `-ar` no ar). A coluna de Guia de Decisão fica `دليل`, o termo que os JSONs `-ar` usam hoje; "دليل القرار" não existe em nenhum deles.

5. `slug` no idioma da versão em `en`, `es`, `fr`, `de` e `it`. Em `ko`, `ja`, `zh-hant`, `zh-hans` e `ar`, slug em ASCII terminado no código do idioma (ex.: `abib-skincare-routine-30-ja`, `yesstyle-app-reward-code-ar`).
6. Toda versão fora do português leva `hideFromPortugueseListings: true`. A vitrine em português também filtra pelo `locale`, mas a flag é o padrão das traduções e o `validate:content` a exige nas famílias registradas em `clusters/yesstyle.ts`.
7. `relatedArticles` aponta para artigos do mesmo idioma, no formato do item 4c da seção 2.
8. Modelo de família: `yesstyle-skincare-30` (publicada em 28/09/2026), a mais recente e a mais uniforme. As famílias mais antigas têm campos só em alguns idiomas; não copiar essa diferença.
9. Atualizar a matriz da nota do cluster com a chave, o slug da fonte em português e a data.
10. **Releitura das traduções, antes do `pronto-para-gates`.** A build confere a estrutura, não o texto. Reler cada uma das 10 versões ao lado do PT aprovado no Job 3, um idioma por vez, de preferência com outro agente (não o que traduziu), e conferir:
    - o sentido é o do PT: os mesmos claims, nada acrescentado sem fonte, nada cortado;
    - preço, moeda, frete, disponibilidade e campanha aparecem como fatos do mercado de origem, sem conversão;
    - o código tem o nome do idioma (tabela em `CONTRATOS-DE-CONTEUDO.md`); na SHEIN, sem aviso de país e sem "SHEIN Brasil" (regra de 02/11);
    - o link do `cta` é o do idioma (item 3 desta seção): na SHEIN, nenhum link brasileiro fora do português;
    - a escrita está certa: caracteres tradicionais em `zh-hant`, simplificados em `zh-hans`, nenhuma palavra ou frase ficou em português, e o `type` é o da tabela do item 4;
    - o FAQ segue o item 5 da seção 2, o `publishedAt` está no formato do idioma e o `editorialNote` tem até 3 linhas;
    - o texto soa natural no idioma, sem tradução literal.

    Corrigir no JSON e registrar na nota do vault, por idioma, a data da releitura e o que mudou.
