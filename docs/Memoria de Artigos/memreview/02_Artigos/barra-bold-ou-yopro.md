---
titulo_provisorio: "BOLD ou YoPRO: barra de proteína pelo rótulo e pelo preço por 100 g de proteína"
seo_title: "BOLD ou YoPRO: barra de proteína, rótulo e preço"
meta_description: "CECILIA15 dá 10% OFF na BOLD Snacks. Compare a barra BOLD e a YoPRO pelo rótulo e pelo preço por 100 g de proteína."
slug_sugerido: "barra-bold-ou-yopro"
parceiro: "[[BOLD]]"
parceiro_slug: "bold"
concorrente: "YoPRO"
category: "guias-praticos-utilidade"
reviewKind: "guia"
type: "comparativo"
anexo_tipo: "Anexo-Suplementos-Alimentos"
status: "pronto-para-deploy"
responsavel: "Claude"
proxima_acao: "deploy (merge #1662 em 02/12, id 1637; revisão de prosa no #1663)"
bloqueado_por: "-"
pauta_id: "BO10"
score_autoridade: 55
score_conversao: 62
score_ponderado_total: 63
data_criacao: "2026-11-23"
i18n_cluster: null
translationKey: null
modo_i18n: "somente-pt"
idioma_fonte: "pt"
idiomas_alvo: []
status_i18n: "nao-aplicavel"
affiliate: "bold"
coupon: "CECILIA15"
---

# Briefing de Pauta: BOLD ou YoPRO (BO10)

Comparativo com **uma** marca só (regra "uma marca por artigo"): a BOLD, que é a parceira, contra a barra YoPRO de 55 g. A
YoPRO não tem link de afiliado, cupom nem foto no artigo: o nome vai em texto puro, sem link. Não é loja parceira; o artigo não
a recomenda nem a desqualifica. Sem experiência própria com nenhuma das duas.

## Titularidade da YoPRO (lida em 02/12)

- A barra YoPRO de 55 g é **fabricada e vendida pela Nutrata** (MMC Indústria de Produtos Nutracêuticos Ltda.), sob a marca YoPRO.
  Fonte: loja oficial da Nutrata (conferida por mim em 02/12, ver Checklist) e a outra sessão (handoff de 02/12).
- O site yopro.com.br (Danone, segundo o handoff) só tem bebidas lácteas e iogurtes, sem barra. Se a Danone aparecer no artigo,
  é só como dona da marca YoPRO de bebidas, sem link. A Danone não é fabricante da barra.
- Sabores na loja oficial: **Chocolate** e **Morango com Chocolate Branco**. Não há Cappuccino na loja oficial: as listagens de
  farmácia que mostram cappuccino (e 20 g de proteína nele) ficam fora do artigo.

## Busca (autocompletar de 23/11/2026)

"barra de proteina bold ou yopro" (única; está no estoque da Fila desde 18/11). Presença de busca, não volume. "Melhor barra de proteina" está
em ascensão no Trends (+90%) para "barra bold". **Não há consulta do Search Console nem do Bing com "yopro".** Peso de demanda baixo.

## Conflitos com artigo no ar

- Nenhum artigo do site fala da YoPRO (`grep` em `content/reviews/` e no vault: só `nutren-protein-ou-whey` e
  `nestle-nutre-produtos-para-que-servem` citam a palavra, em contexto de outra marca).
- **Desconto da BOLD (o mais grave):** `src/lib/couponsData.ts` ainda diz **25% OFF** (percentual de Black Friday, #1526 de 27/11). Esta
  pauta usa **10%** (CECILIA15, confirmado pelo Bruno no handoff de 02/12). A `/cupons/bold` precisa ser atualizada antes da
  publicação (sessão de cupons). O Job 2 confere o percentual no dia e refaz as contas se mudar.
- **Artigos no ar com 20%:** `barra-bold-21g-ou-14g` (BO8), `barra-bold-e-boa`, `barra-bold-saudavel-rotulo`, `bold-snacks-e-boa`,
  `bold-snacks-e-confiavel`, `bold-snacks-reclame-aqui-nota-reputacao`, `black-friday-bold-snacks`, `cupom-bold-snacks-como-usar`,
  `cupom-bold-snacks-primeira-compra`, `whey-bold-e-bom` e `barra-bold-bendu-ou-mais-mu` ainda dizem 20% (no `barra-bold-bendu-ou-mais-mu`,
  também 10% para a Mais Mu). A BO10 não edita nenhum deles: a diferença aparece no link para a BO8, cuja conta é de 20%.
- `barra-bold-21g-ou-14g` (BO8) tem a conta de preço por proteína da BOLD por linha, **a 20%** (R$ 56,83 e R$ 61,43 por 100 g). A BO10 **não
  refaz a tabela de cinco linhas**: usa só as linhas da BOLD mais próximas em proteína (21 g e 14 g) e a conta a 10%
  (R$ 63,93 e R$ 69,11). Quem lê as duas vê números diferentes para o mesmo produto; o Bruno decide se a BO8 é refeita antes.
- `barra-de-proteina-qual-escolher` (BP1) é o guia amplo de marcas; esta pauta é o par, sem repetir.
- **Fila:** "bold ou nutrata (e barra nutrata ou bold)" é pauta separada no estoque. Como a YoPRO é a barra da Nutrata, as duas
  pautas encostam: o Bruno decide se a "BOLD ou Nutrata" nasce como esta (Pergunta 2). Recomendação: esta BO10 cobre só a YoPRO;
  a "BOLD ou Nutrata" segue no estoque para as outras barras da Nutrata, sem comparar a YoPRO de novo.
- **Pontuação:** a tabela da seção 4 soma 63, o frontmatter diz 63 e o "Score B" dizia 62. Não recalculada nesta atualização (ver seção 4).

## 1. Portões Obrigatórios (Hard Gates)
- [ ] **1. Evidência factual:** tabelas e preço da YoPRO lidos (handoff de 02/12 e loja oficial conferida por mim). **Falta a captura
  na main**: as duas tabelas do rótulo (Chocolate e Morango com Chocolate Branco) entram por PR de outra sessão. A pauta não vai
  à redação sem essa captura na main.
- [x] **2. Segurança regulatória:** só rótulo; sem efeito no corpo.
- [x] **3. Fronteira factual:** nenhuma frase de uso; "a ficha diz".
- [x] **4. Anti-canibalização:** não duplica nenhum artigo.
- [x] **5. Classe canônica:** `guias-praticos-utilidade`.
- [ ] **6. Fontes acessíveis e atuais:** YoPRO lida em 02/12 (loja oficial e handoff); BOLD: preço e % de 02/12 vêm do handoff,
  não relidos por mim. Releitura no Job 2, no dia da redação.
- [x] **7. i18n:** somente PT.

## 2. Função da Pauta & Comportamento de Busca
- **Trabalho principal:** Visita/Decisão (comparativo).
- **Resiste à compressão por IA?** Parcial: o quadro lado a lado e a conta por 100 g de proteína exigem a página.
- **O que exige a visita:** o quadro com o rótulo de cada uma e a conta do preço por 100 g de proteína.
- **Como o código chega ao leitor:** o preço da BOLD já com o CECILIA15 (10%) aparece no quadro e na conta (regra de 19/11: parceira
  sempre com o código); link `/cupons/bold`.
- **Atualiza ou cria?** Cria novo.
- **URL mais próxima:** `/reviews/barra-bold-21g-ou-14g` (BO8) e `/reviews/barra-de-proteina-qual-escolher`.

## 3. A Dor do Consumidor & Oportunidade
- **Pergunta literal:** "barra de proteina bold ou yopro".
- **O que as marcas respondem:** cada uma só fala de si. A YoPRO é vendida na loja da Nutrata e em farmácias; a BOLD no site próprio.
- **Por que falha:** a comparação direta exige igualar porção (55 g de uma, 40 g e 60 g da outra), proteína declarada, preço por
  unidade, glúten e lactose. Nenhum dos dois sites faz essa conta lado a lado.
- **Valor exclusivo:** quadro lado a lado com o que cada rótulo declara, a conta por 100 g de proteína e a regra de leitura, sem
  veredito de sabor.

## 4. Pontuação Ponderada

| Critério | Peso | Nota | Justificativa |
|---|---|---|---|
| 1. Dor / dúvida real | 25 | 18 | Dúvida de compra "X ou Y"; marca concorrente conhecida e vendida em farmácia. |
| 2. Evidência de demanda | 20 | 8 | Uma sugestão do autocompletar; nenhum termo "yopro" no GSC ou no Bing. |
| 3. Valor exclusivo | 20 | 13 | Preço por 100 g de proteína, lado a lado, que nenhum dos dois sites faz. |
| 4. Necessidade de visita | 15 | 11 | Quadro e conta exigem a página. |
| 5. Cluster e links | 10 | 7 | Liga a BO8, a BO5, o guia BP1 e `/cupons/bold`. |
| 6. Viabilidade e manutenção | 10 | 6 | Ficha da YoPRO lida (02/12), falta a captura na main; preço da BOLD e % mudam com campanha: releitura em cada redação. |
| **TOTAL** | **100** | **63** | |

- **Score A:** 55/100. **Score B:** 62/100 (a tabela soma 63; o número de B fica para o Bruno acertar).
- Pontuação **não recalculada** nesta atualização: a nota 6 da viabilidade ficou, porque a releitura de preço continua obrigatória.

## 5. Mídia & Planejamento Visual
- **Imagem principal:** foto oficial da caixa BOLD 21 g (CDN, `/images/reviews/bold/barra-bold-21g.webp`) sozinha ou com o título; **sem foto da YoPRO** (regra: concorrente sem foto).
- **Contrato de mídia:** `docs/GUIA-MIDIA-EDITORIAL.md`; o Bruno escolhe.
- **Inline (mínimo 1):** foto oficial da BOLD 14 g ou 21 g com o link; quadro como imagem só se o Bruno quiser.
- **Fotos com `href`:** as fotos da BOLD levam o link de afiliado da loja (`https://www.boldsnacks.com.br/discount/CECILIA15`). Sem
  `href` em nenhuma imagem da YoPRO.
- **Vídeo:** nenhum.

## 6. Matriz de Claims

Rótulos usados: "A marca informa:" (BOLD e preço de loja oficial), "O rótulo declara:" (YoPRO, tabela da embalagem), "Conta nossa:" (cálculo do Job 1).

| Afirmação planejada | Rótulo | Tipo | Fonte exata | Data | Pode publicar? |
|---|---|---|---|---|---|
| BOLD 21 g: 21 g de proteína por barra de 60 g, 215 a 239 kcal, açúcares totais 1,8 g a 5,3 g | A marca informa: | Fato oficial | Tabelas das páginas de cada sabor (handoff de 02/12 e leitura de 18/11) | 18/11 e 02/12 | [x] Sim, com releitura no Job 2 |
| BOLD 14 g: 14 g por barra de 40 g, 151 a 161 kcal, açúcares totais 1,6 g a 3,6 g | A marca informa: | Fato oficial | Idem | 18/11 e 02/12 | [x] Sim, com releitura no Job 2 |
| BOLD: "CONTÉM LACTOSE. CONTÉM GLÚTEN" nas duas linhas; colágeno hidrolisado entre os ingredientes | A marca informa: | Fato oficial | Rótulo nas páginas da BOLD (handoff de 02/12) | 02/12 | [x] Sim, com releitura no Job 2 |
| Caixa BOLD 21 g de 12 unidades: R$ 179,00 na vitrine, R$ 161,10 com CECILIA15 (10%) | A marca informa: | Preço | Vitrine e cálculo do handoff de 02/12 (o % é o confirmado pelo Bruno) | 02/12 | [x] Sim, com releitura de preço e do % no Job 2 |
| Caixa BOLD 14 g de 12 unidades: R$ 129,00 na vitrine, R$ 116,10 com CECILIA15 (10%) | A marca informa: | Preço | Idem | 02/12 | [x] Sim, com releitura no Job 2 |
| BOLD, por unidade e por 100 g de proteína com 10%: 21 g R$ 13,43 e R$ 63,93; 14 g R$ 9,68 e R$ 69,11 | Conta nossa: | Conta | Preço da caixa com 10% ÷ 12 (unidade) e ÷ (12 × proteína) × 100 | 02/12 | [x] Sim, com releitura do preço e do % |
| BOLD Mousse de Maracujá "em oferta" a R$ 159,00 | — | Preço de campanha | Vitrine do handoff | 02/12 | [ ] **Não entra** no texto: preço de campanha |
| YoPRO: 55 g por barra, 15 g de proteína | O rótulo declara: | Fato oficial | Tabela do Chocolate e do Morango com Chocolate Branco (capturas abaixo, ainda fora da main) | 02/12 | [ ] Só com a captura na main |
| YoPRO Chocolate: 229 kcal, carboidratos 15 g (açúcares totais 2,7 g, adicionados 0 g), gorduras 11 g (saturadas 8,5 g, trans 0 g), fibras 5 g, sódio 99 mg | O rótulo declara: | Fato oficial | Tabela do Chocolate (handoff de 02/12) | 02/12 | [ ] Só com a captura na main |
| YoPRO Morango com Chocolate Branco: 233 kcal, carboidratos 16 g (açúcares totais 2,7 g, adicionados 0 g), gorduras 11 g (saturadas 8,5 g, trans 0 g), fibras 5 g, sódio 99 mg | O rótulo declara: | Fato oficial | Tabela do Morango (handoff de 02/12) | 02/12 | [ ] Só com a captura na main |
| YoPRO: "CONTÉM LACTOSE. NÃO CONTÉM GLÚTEN" (os dois sabores); derivados de leite e soja; colágeno hidrolisado, proteína concentrada do leite, caseinato, whey concentrado e isolado entre os ingredientes | O rótulo declara: | Fato oficial | Rótulo dos dois sabores (handoff de 02/12) | 02/12 | [ ] Só com a captura na main |
| Diferença de glúten: BOLD contém, YoPRO não contém | O rótulo declara: / A marca informa: | Fato oficial | As duas linhas acima | 02/12 | [ ] Só com a captura da YoPRO na main |
| YoPRO: fabricada e vendida pela Nutrata (MMC Indústria de Produtos Nutracêuticos Ltda.), sob a marca YoPRO | A marca informa: | Fato | Loja oficial `loja.nutrata.com.br/barras-de-proteina/nutrata-yopro` (conferida por mim em 02/12) | 02/12 | [x] Sim |
| yopro.com.br (Danone): só bebidas lácteas e iogurtes, sem barra | A marca informa: | Fato | yopro.com.br/produtos/ (handoff de 02/12; não relido por mim) | 02/12 | [x] Sim, com releitura no Job 2; sem link |
| YoPRO: sabores Chocolate e Morango com Chocolate Branco; sem Cappuccino | A marca informa: | Fato | Loja oficial, dois produtos (conferido pelo Job 1 no navegador em 02/12) | 02/12 | [x] Sim |
| YoPRO: display de 12 barras de 55 g a R$ 150,00 (dois sabores, mesmo preço) e R$ 12,50 por barra | A marca informa: | Preço | Loja oficial (conferido pelo Job 1 no navegador em 02/12), sem código | 02/12 | [x] Sim, com releitura no Job 2 |
| YoPRO, por 100 g de proteína sem código: R$ 83,33 | Conta nossa: | Conta | R$ 12,50 ÷ 15 g × 100 | 02/12 | [x] Sim, com releitura do preço |
| Preço de farmácia da YoPRO (R$ 9,59 a R$ 17,99 por unidade, de 23/11) | — | Preço de revendedor | Listagens de farmácia de 23/11 | 23/11 | [ ] **Não**: não é preço da marca |
| "BOLD é melhor", "YoPRO é melhor", "sabor", "qualidade", "efeito" | — | Juízo | — | — | [ ] Não |

**Capturas das tabelas (fora da main):** `05_Demanda/parceiros/bold/1-bruto/20261202-reforco/nutrata-yopro-55g-chocolate-tabela-0212.webp`
e `nutrata-yopro-55g-morango-tabela-0212.webp`, com SHA-256 registrado na pasta. Entram por PR de outra sessão; esta atualização
só cita os nomes e registra que ainda não estão na main.

## 7. Estratégia de Links Contextuais
- **Afiliado:** `bold`. **Código:** `CECILIA15`, **10% OFF** (confirmado pelo Bruno no handoff de 02/12). A `/cupons/bold` da main
  ainda diz 25%: atualizar antes da publicação. Job 2 confere o percentual no dia. Nunca citar cupom da loja.
- **Links internos (máx 3):** `/cupons/bold` (âncora "cupom BOLD"); `/reviews/barra-bold-21g-ou-14g` (BO8, ver Conflitos: ainda a 20%);
  `/reviews/barra-bold-e-boa`.
- **YoPRO e Nutrata:** texto puro, **sem link, sem cupom, sem foto, sem link de loja, sem reputação**. Danone só como dona da marca
  de bebidas, sem link.

## 8. Decisão Multilíngue
Somente PT.

## 9. Esqueleto do artigo
- **Resposta rápida (proposta, 2 frases, com o número decisivo):** "Pela ficha, a YoPRO de 55 g tem 15 g de
  proteína e sai a R$ 83,33 por 100 g de proteína, sem código. A BOLD de 21 g fica em R$ 63,93 com o CECILIA15 (10%) e a de 14 g em
  R$ 69,11; a BOLD contém glúten e a YoPRO declara que não."
- **Subtítulo (`description`, proposto):** "Barra BOLD ou YoPRO: a proteína declarada no rótulo, o preço por 100 g de proteína e o
  glúten lado a lado, com a conta de cada uma e o que cada rótulo diz sobre lactose."
- **BOLD ou YoPRO lado a lado** (busca: "bold ou yopro"): quadro com peso da barra, proteína declarada, calorias, açúcares totais,
  carboidratos, gorduras, glúten, lactose e ingredientes principais. Coluna BOLD pela ficha (a levantar no Job 2: carboidratos, gorduras
  e sódio da BOLD não estão no insumo). Coluna YoPRO pelo rótulo (captura na main antes da redação).
- **Qual linha da BOLD compara com a YoPRO** (título direto): equivalência pela proteína declarada, não pelo nome. A YoPRO tem 15 g; a
  BOLD de 14 g (40 g) fica perto em proteína; a de 21 g (60 g) é outro patamar. Os dois lados ficam no quadro.
- **Preço por 100 g de proteína** (título direto): BOLD 21 g a R$ 63,93 e 14 g a R$ 69,11, com o CECILIA15 (10%); YoPRO a R$ 83,33,
  sem código. Pressupostos escritos: caixa de 12 unidades da BOLD com código; display de 12 barras da YoPRO na loja oficial, sem código.
  Sem bloco `simulator`: a YoPRO tem um só tamanho de embalagem na loja oficial.
- **O que o rótulo de cada uma diz sobre glúten, lactose e origem da proteína** (título direto): a BOLD declara glúten e lactose; a
  YoPRO declara lactose e que não contém glúten; as duas têm colágeno hidrolisado entre os ingredientes. A proteína declarada não diz
  de onde ela vem.
- **Onde a YoPRO ganha** (justiça): barra de 55 g, preço por unidade menor na loja da marca que a BOLD de 21 g, e a ausência de glúten
  declarada, dito sem virar manchete.
- **Veredito + `decision` (Leve a BOLD se / Passe se):** por perfil, com o número decisivo.
- **FAQ:** qual tem mais proteína; qual é mais barata por 100 g de proteína; qual tem lactose e glúten; onde compra cada uma.

## Lista de produtos citados

| Produto | Preço do dia | Preço riscado | Data da leitura | URL relativa |
|---|---|---|---|---|
| BOLD 21 g, caixa de 12 | R$ 179,00 (vitrine, handoff 02/12); R$ 161,10 com 10% | não usar | 02/12 (handoff) | `/products/` da Caixa Mista 21 g |
| BOLD 14 g, caixa de 12 | R$ 129,00 (vitrine, handoff 02/12); R$ 116,10 com 10% | não usar | 02/12 (handoff) | idem |
| YoPRO 55 g, Chocolate e Morango com Chocolate Branco, display de 12 | R$ 150,00 cada, sem código (loja oficial, conferido 02/12) | — | 02/12 | `loja.nutrata.com.br/barras-de-proteina/nutrata-yopro` (sem link no artigo) |

## Checklist de fontes (atualizada em 02/12/2026)
- [x] Loja oficial da Nutrata, página YoPRO: dois produtos a R$ 150,00, sem Cappuccino (conferido pelo Job 1 no navegador, 02/12).
- [x] yopro.com.br/produtos/: só bebidas lácteas e iogurtes (handoff de 02/12; não relido por mim).
- [ ] Captura da tabela do Chocolate: `05_Demanda/parceiros/bold/1-bruto/20261202-reforco/nutrata-yopro-55g-chocolate-tabela-0212.webp` (fora da main).
- [ ] Captura da tabela do Morango com Chocolate Branco: `05_Demanda/parceiros/bold/1-bruto/20261202-reforco/nutrata-yopro-55g-morango-tabela-0212.webp` (fora da main).
- [ ] BOLD: preço de 02/12 e o % do CECILIA15 (10%, confirmado pelo Bruno no handoff): releitura no Job 2.
- [ ] `/cupons/bold` e `couponsData.ts` dizem 25%: atualizar antes da publicação (sessão de cupons).
- [ ] Tabela completa da BOLD 21 g e 14 g (carboidratos, gorduras, sódio): não está no insumo; ler no rótulo da página da BOLD no Job 2.
- [x] Fatos da BOLD de 18/11 (`bold-fatos-1811.md`), para o que não mudou.

## 10. O que só o site dá
- **Perfis:** quem quer a barra menor por unidade (14 g da BOLD, 40 g); quem quer 15 g de proteína no formato de 55 g (YoPRO); quem
  quer o menor preço por 100 g de proteína (conta); quem precisa evitar glúten (a YoPRO declara que não tem; a BOLD declara que tem) ou
  lactose (as duas declaram).
- **Conta própria:** preço por 100 g de proteína = preço da caixa ÷ (unidades × proteína por unidade) × 100. Pressupostos: BOLD pela
  caixa de 12 com o código; YoPRO pelo display de 12 da loja oficial, sem código. O Bruno aprova antes da redação.
- **Armadilha:** comparar a "21 g" da BOLD com a "15 g" da YoPRO só pelo tamanho; a proteína declarada não diz de onde ela vem (leite,
  soja e colágeno aparecem entre os ingredientes das duas).

## Perguntas para o Bruno
1. ~~A YoPRO só tem ficha em farmácia. Seguimos com leitura pelo navegador?~~ **Respondida (Bruno, 02/12): seguir pelo navegador.** A
   loja oficial da Nutrata foi lida em 02/12 e as tabelas vieram do handoff.
2. As farmácias vendem como "Nutrata YoPRO". **A "BOLD ou Nutrata" da Fila vira esta pauta, ou ficam duas?** Recomendação: a BO10
   cobre "bold ou yopro"; a "BOLD ou Nutrata" segue no estoque para as outras barras da Nutrata, e a BO10 não as compara.
3. O preço da YoPRO vem de qual canal: o da marca, se existir, ou o de uma farmácia que você escolhe? Usamos a loja oficial da Nutrata
   (R$ 150,00 o display de 12, sem código). Confirma esse canal?

## Decisões do Bruno (<data>)
*(preencher)*

## Decisões do Bruno (23/11/2026)

- GO (Bruno, 23/11), mas parada (Fila, seção 2): faltava a ficha oficial da YoPRO (tabela nutricional e preço por canal), a ler pelo navegador. A "BOLD ou Nutrata" segue separada no estoque.

## Atualização de 02/12/2026 (insumo BO10 e leitura no navegador)

- Pergunta 1 respondida: seguir pelo navegador. Leitura da loja oficial da Nutrata feita em 02/12 (sem login, sem compra).
- Titularidade: a barra é da Nutrata, sob a marca YoPRO; yopro.com.br só tem bebidas e iogurtes.
- Sabores: Chocolate e Morango com Chocolate Branco. Sem Cappuccino.
- Tabelas, alérgenos, preço do display e preço por barra e por 100 g de proteína lidos (captura da tabela ainda fora da main).
- BOLD: preços de 02/12 com 10% (CECILIA15), contas por barra e por 100 g de proteína. Mousse de Maracujá em oferta fora do texto.
- Pauta continua em briefing: falta a captura na main, a correção de 25% e 20% em cupom e artigos, e a releitura do Job 2.
