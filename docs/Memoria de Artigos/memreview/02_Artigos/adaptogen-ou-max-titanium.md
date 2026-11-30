---
titulo_provisorio: "Adaptogen ou Max Titanium: whey gourmet, proteína mais barata e creatina pelo rótulo"
seo_title: "Adaptogen ou Max Titanium: whey gourmet e proteína barata"
meta_description: "MAX10EMCASACOMCECILIA dá até 10% OFF na Max Titanium; CECILIA, 10% OFF na Adaptogen. Whey e creatina pelo rótulo e pelo preço."
slug_sugerido: "adaptogen-ou-max-titanium"
parceiro: "[[Adaptogen]] e [[Max-Titanium]]"
pauta_id: "MX8"
category: "guias-praticos-utilidade"
reviewKind: "guia"
type: "Comparativo de Suplemento"
anexo_tipo: "Anexo-Suplementos-Alimentos"
status: "briefing"
responsavel: "Claude"
proxima_acao: "decisao-do-bruno"
bloqueado_por: ""
score_autoridade: 60
score_conversao: 65
score_ponderado_total: 74
data_criacao: "2026-11-30"
i18n_cluster: null
translationKey: null
modo_i18n: "somente-pt"
idioma_fonte: "pt"
idiomas_alvo: []
status_i18n: "nao-aplicavel"
affiliate: ["adaptogen", "max-titanium"]
---

# Briefing de Pauta: Adaptogen ou Max Titanium (MX8)

Pauta MX8 da segunda leva da Max Titanium (`03_Memoria/Fila-de-Pautas.md`, seção "Propostas sem GO", com GO do Bruno em 30/11/2026). É a dupla conversão do item A da diretriz de 26/11: a linha gourmet de sabores da Adaptogen (Tasty Whey 3W, Tasty Iso) contra o custo por 100 g de proteína da Max, com creatina nas duas marcas. Duas parceiras no mesmo artigo: sem "qual é melhor" nem "vale mais a pena" no título e no texto; cada marca entra no cenário que atende, com o código de cada uma dito junto da loja.

**Estado da pesquisa (30/11/2026):** catálogo VTEX da Max lido por API pública; tabela nutricional de cada produto lida na imagem da própria loja (7 imagens e a do Creapure). Adaptogen lida pelo HTML público (páginas de produto e de categoria), sem login, sem carrinho e sem o link de afiliado. Tabela do Tasty Whey 3W lida em texto na página; tabela do Tasty Iso e das creatinas da Adaptogen não relidas hoje (ver Conflitos). Nada no Chrome.

---

## Portões

- [x] **1. Evidência:** preço de venda de hoje da Max (VTEX), tabela de cada whey e creatina da Max na imagem, Tasty Whey 3W em texto, preço de hoje do Tasty Whey 3W e do Tasty Iso na página da Adaptogen. A creatina da Adaptogen usa o preço do dia 26/11 (ver Conflitos).
- [x] **2. Segurança:** só rótulo, ficha e preço. Sem efeito, sem força, sem "é bom" nosso. Sem alegação da loja sobre saúde, emagrecimento ou Alzheimer (a Creatina Pro da Adaptogen tem essa alegação e fica fora).
- [x] **3. Fronteira:** ninguém do site provou os produtos. Sabor é o que a loja informa ("23 sabores", "7 sabores"), não avaliação nossa.
- [x] **4. Canibalização:** os dois artigos de produto e os dois de marca do lado de cada loja não comparam uma com a outra (ver a seção de canibalização).
- [x] **5. Classe:** `guias-praticos-utilidade`, `reviewKind: guia`, tipo "Comparativo de Suplemento", como os `*-ou-dux` e `*-ou-growth` no ar.
- [x] **6. Fontes:** VTEX da Max (30/11), tabelas da Max (imagem, 30/11), Tasty Whey 3W e Tasty Iso (páginas da Adaptogen, 30/11), creatina Platinum (página, 30/11 e 26/11), tabela do Tasty Whey 3W (texto, 30/11), tabela do Tasty Iso (imagem, 18/11, em `adaptogen-fatos-1811`).
- [x] **7. i18n:** `somente-pt`.
- [ ] **8. Cupons:** conferido em `src/lib/couponsData.ts`. Adaptogen: código `CECILIA`, "10% OFF", link de afiliado `?parceiro=CECILIA` (não aberto). Max: código `MAX10EMCASACOMCECILIA`, "Até 10% OFF", sem link de afiliado (`/cupons/max-titanium`).

Pontuação proposta (o Bruno confirma): dor 18/25, demanda 13/20, valor 16/20, visita 13/15, cluster 8/10, viabilidade 6/10. Total 74 na régua do molde (o mesmo número do cabeçalho).

---

## Função da pauta

- **Trabalho principal:** escolha por cenário entre duas marcas. Quem quer sabor e variedade olha a Adaptogen; quem quer proteína mais barata por real olha a Max.
- **Resiste à compressão por IA?** Sim. A conta por 100 g de proteína e por grama de creatina sai das tabelas e dos preços do dia, e a lista de sabores e de lactose vem do rótulo.
- **Atualiza artigo existente ou cria novo?** Cria novo. Os artigos de cada marca encurtam e linkam para este.
- **URL mais próxima:** `/reviews/adaptogen-ou-growth`, `/reviews/adaptogen-ou-dux`, `/reviews/max-titanium-ou-dux` (comparativos com terceiros, sem a outra parceira).

---

## Busca (autocompletar do Google, 30/11/2026)

Consultas lidas hoje em `suggestqueries.google.com` (client firefox, pt-BR, br):

- "adaptogen ou max titanium": "whey adaptogen ou max titanium", "creatina adaptogen ou max titanium", "qual melhor whey adaptogen ou max titanium", "qual creatina é melhor adaptogen ou max titanium".
- "max titanium ou adaptogen": "whey max titanium ou adaptogen", "qual whey é melhor max titanium ou adaptogen". "max titanium ou adaptogen creatina" trouxe só "creatina adaptogen ou max titanium".
- Recorte em "whey" e em "creatina": as mesmas duas sugestões de "qual melhor" nos dois sentidos.

As buscas com "qual melhor" e "qual creatina é melhor" são respondidas pelo cenário: a resposta do capítulo diz para quem cada marca serve, sem nomear vencedora. O título e a resposta rápida não usam a expressão.

Não apareceu no autocompletar nenhum termo de "vale a pena" para o par.

---

## Canibalização

| Artigo no ar | O que cobre | Como MX8 se diferencia |
|---|---|---|
| `adaptogen-ou-growth` | Whey das duas marcas, lactose, sabores | Compara Adaptogen × Growth; MX8 compara Adaptogen × Max |
| `adaptogen-ou-dux` | Whey 3W, concentrado e isolado × Dux | Compara com a Dux; MX8 só com a Max |
| `max-titanium-ou-growth` | Whey e creatina da Max × Growth, hipercalórico | Compara com a Growth; MX8 só com a Adaptogen |
| `max-titanium-ou-dux` | Whey, creatina, multi e pré × Dux | Idem; a Dux não entra em MX8 |
| `tasty-iso-adaptogen-vale-a-pena` | Tasty Iso sozinho, preço por 100 g | MX8 usa o número do Tasty Iso e linka; não repete a ficha |
| `creatina-adaptogen-e-boa` | As três creatinas da Adaptogen | MX8 usa só a Platinum na conta; Pro e Flavor ficam no artigo de origem |
| `whey-max-titanium-qual-escolher` | Linha de whey da Max por tipo e dose | MX8 usa a linha da Max na conta do custo por 100 g e linka; o whey da Max de 30/11 é conferido aqui |
| `creatina-max-titanium-qual-pote` | Potes de creatina da Max por grama e Creapure | MX8 usa os potes da Max na conta e linka; não repete a análise do selo |

**Atenção:** `whey-max-titanium-qual-escolher` e `creatina-max-titanium-qual-pote` estão no ar com preços de 05/11 e 28/10. Os de hoje mudaram (ver Dados). O MX8 não corrige os dois: fica para a revisão de preços.

---

## O que só este artigo dá

Ninguém no ar compara a Adaptogen com a Max diretamente. Só este artigo põe lado a lado:

1. **O Tasty Whey 3W e o Tasty Iso contra a linha de whey da Max, na mesma conta** de custo por 100 g de proteína, com o preço de hoje das duas lojas.
2. **O que o rótulo de cada um diz sobre lactose e glúten**, nos sabores que a loja lista. A Max declara "contém lactose" nos wheys; a Adaptogen tem sabores com zero lactose (o Tasty Iso, na maioria) e sabores com glúten (Cookies and Cream e Chocolate Maltado no Tasty Whey 3W; Cookies and Cream no Tasty Iso).
3. **Creatina por grama e por dose nas duas marcas, com a dose do rótulo de cada uma:** a Max usa 5 g por dosador; a Adaptogen Platinum usa 3 g. O preço por dose, sozinho, engana: a conta sai por grama de creatina.

---

## Esqueleto

1. **Resposta rápida:** duas marcas para compras diferentes. Sabor e variedade estão na Adaptogen; proteína por real, na Max. Sem número de estoque e sem "melhor". Última frase: os cupons de cada uma, com o código.
2. **Duas marcas, dois cenários:** o que cada loja vende em whey e creatina, em uma passada, com o código de cada uma junto do nome da loja. A Adaptogen vende os wheys gourmet; a Max, a linha de treino e a creatina.
3. **Whey gourmet da Adaptogen:** Tasty Whey 3W (23 sabores, 24 g em 34 g, lactose, glúten em dois sabores) e Tasty Iso (7 sabores, 25 g em 30 g, zero lactose na maioria). Preço de cartão e Pix da página.
4. **Whey da Max pela tabela e pelo custo por 100 g de proteína:** 100% Whey (21 g em 30 g), Whey Pro (15 g em 40 g), Top Whey 3W + Sabor (25 g em 40 g), IsoWhey (26 g em 30 g). Tabela principal, com a última coluna.
5. **A régua do cenário:** o comparativo de proteína por real e por sabor, com a frase de quem compra o quê. Sem veredito.
6. **Creatina pela grama:** Max 300 g, 500 g, 1 kg e Creapure 250 g; Adaptogen Platinum 100 g, 300 g e 1 kg (o 500 g está indisponível hoje). Mesma conta, dose de cada rótulo.
7. **Lactose e glúten pelo rótulo:** tabela curta dos sabores de cada linha, sem juízo de saúde.
8. **Cupons:** CECILIA, 10% OFF na Adaptogen (`/cupons/adaptogen`); MAX10EMCASACOMCECILIA, até 10% OFF na Max (`/cupons/max-titanium`). Preço de tabela, sem conta com cupom.
9. **Perguntas frequentes:** "Qual whey rende mais proteína por real, Adaptogen ou Max?" (resposta por cenário, sem vencedora); "Qual creatina sai mais barata por grama?" (conta por grama do rótulo); "A Adaptogen tem whey sem lactose?"; "A Max tem whey zero lactose?".
10. **Decisão (leve se / passe se):** 1 a 3 frases por lado, sem R$ e sem markdown (texto abaixo).
11. **Links de ida e volta:** os comparativos e os guias de produto citados na seção de canibalização.

---

## Dados (leitura de 30/11/2026)

### Max Titanium (VTEX e tabela na imagem da loja)

Preço de venda de hoje (o `Price` da VTEX). Proteína da tabela da imagem.

| Produto | Dose (rótulo) | Proteína por dose | Preço de venda (30/11) | Porções | Proteína no pote | Por 100 g de proteína | Fonte |
|---|---|---|---|---|---|---|---|
| 100% Whey Pote 900 g, baunilha | 30 g (2 dosadores) | 21 g | R$ 210,39 | 30 | 630 g | R$ 33,40 | VTEX e tabela (imagem) |
| 100% Whey Refil 900 g, baunilha | 30 g | 21 g (tabela do pote; a do refil não relida hoje) | R$ 196,39 | 30 | 630 g | R$ 31,17 | VTEX; tabela do pote |
| Whey Pro 1 kg, chocolate | 40 g (1 + ½ dosador) | 15 g | R$ 99,90 | 25 | 375 g | R$ 26,64 | VTEX e tabela (imagem) |
| Top Whey 3W + Sabor 900 g, brigadeiro | 40 g (2 dosadores) | 25 g | R$ 189,00 | 23 | 575 g | R$ 32,87 | VTEX e tabela (imagem) |
| IsoWhey 900 g, baunilha | 30 g (2 dosadores) | 26 g | R$ 326,18 | 30 | 780 g | R$ 41,82 | VTEX e tabela (imagem) |

- **Lactose:** os wheys da Max declaram "contém lactose" (ficha da 100% Whey; a Whey Pro: "Contém proteínas, lactose e minerais").
- **Glúten:** a 100% Whey Pote diz "gluten free" no destaque; a ficha da Whey Pro não cita glúten.
- **Descrição da 100% Whey Pote** diz "até 20g" por dose; a tabela diz 21 g. Vale a tabela (a regra do dossiê).

### Max Titanium, creatina (VTEX e tabela na imagem)

| Produto | Preço de venda (30/11) | Porção (rótulo) | Porções | Creatina no pote | Por grama | Por dose | Fonte |
|---|---|---|---|---|---|---|---|
| Creatina 300 g | R$ 59,90 | 5 g (1 dosador) | 60 | 300 g | R$ 0,200 | R$ 1,00 | VTEX e tabela (imagem) |
| Creatina 500 g | R$ 59,90 (lista R$ 115,60) | 5 g | 100 | 500 g | R$ 0,120 | R$ 0,60 | VTEX e tabela (imagem) |
| Creatina 1 kg | R$ 99,90 (lista R$ 119,90) | 5 g | 200 | 1.000 g | R$ 0,100 | R$ 0,50 | VTEX e tabela (imagem) |
| Creatina Creapure 250 g | R$ 139,89 (lista R$ 147,20) | 5 g | 50 | 250 g | R$ 0,560 | R$ 2,80 | VTEX e tabela (imagem) |

- **Creatina 100 g:** sem estoque hoje; fora da conta.
- **Selo Creapure:** só o pote de 250 g declara Creapure na ficha (lida em 28/10; a ficha não foi relida hoje). Os de 300 g, 500 g e 1 kg não citam.
- **Ingredientes:** "Creatina monohidratada e antiumectante dióxido de silício. Não contém glúten." (ficha de 28/10).

### Adaptogen (página de produto, HTML público, 30/11/2026)

Preço de cartão = "6x de … sem juros" × 6. Preço no Pix, o que a página mostra com "no pix".

| Produto | Preço no cartão (30/11) | Preço no Pix (30/11) | Porção (rótulo) | Porções | Proteína por dose | Proteína no pote | Por 100 g de proteína (cartão) | Por 100 g de proteína (Pix) |
|---|---|---|---|---|---|---|---|---|
| Tasty Whey 3W Gourmet 900 g, 23 sabores | R$ 317,88 (6x de R$ 52,98) | R$ 302,00 | 34 g (2 dosadores) | cerca de 26 | 24 g | cerca de 624 g | R$ 50,94 | R$ 48,40 |
| Tasty Iso 900 g, 7 sabores | R$ 460,92 (6x de R$ 76,82) | R$ 437,86 | 30 g (tabela de 18/11) | 30 | 25 g | 750 g | R$ 61,46 | R$ 58,38 |

- **Tasty Whey 3W, tabela (texto da página, 30/11):** porção 34 g; 134 kcal; carboidratos 4,3 g; açúcares 3,8 g; proteínas 24 g; gorduras 2 g; sódio 50 mg; cerca de 26 porções. Bate com o que `adaptogen-fatos-1811` lê.
- **Tasty Whey 3W, ingredientes (30/11):** proteína concentrada (WPC), isolada (WPI) e hidrolisada (WPH); aroma; cloreto de potássio; goma xantana; sucralose e acessulfame. "Contém lactose." "Não contém glúten (exceto Cookies and Cream e Chocolate Maltado, que contêm glúten)."
- **Tasty Iso, página (30/11):** "25g de proteína por dose"; "Sabor: Cookies e Cream: CONTÉM GLÚTEN e Zero Lactose"; "Demais sabores" sem o aviso; "Não exceda três porções diárias" no modo de preparo. Preparo: 30 g em 200 ml de água gelada ou bebida.
- **Creatina Platinum Series (30/11):** 100 g a R$ 35,10 (hoje, sem desconto de Pix na página). Os tamanhos 300 g, 500 g e 1 kg só aparecem depois de escolher o tamanho; o 500 g está indisponível hoje.
- **Creatina Platinum, rótulo (26/11, imagem):** porção 3 g (½ dosador); 33 porções no pote de 100 g; 100 porções no de 300 g; "Creatine 100% Pure"; sem Creapure no rótulo.
- **Creatina Platinum, preços de 26/11 (não relidos hoje):** 300 g a R$ 79,00 (cartão R$ 67,15; Pix R$ 63,79); 1 kg a R$ 229,00 (Pix R$ 184,92). Por grama: 300 g R$ 0,263; 1 kg R$ 0,229. Por dose de 3 g: R$ 0,79 e R$ 0,69.
- **Creatina Flavor 300 g (30/11, sem tabela):** R$ 109,25 no Pix; 2x de R$ 57,50 no cartão (R$ 115,00). Fica de fora da conta: é a creatina com sabor, e a Max tem a 7Belo (300 g, R$ 66,17), que também fica fora.
- **Creatina Pro 300 g:** não achada hoje pelas páginas de categoria; preço de 26/11 e alegação de saúde na página (Alzheimer, Parkinson). Fica fora do texto.

### Autocompletar e frete

- Frete: a Adaptogen mostra "Frete Grátis para todo Brasil - consulte condições" (topo). A regra por região não foi relida; não entra no texto.
- Pix e parcelamento: entram com "no Pix" e "sem juros" como estão na página. Nenhum desconto de campanha.

---

## Contas (pressupostos para o Bruno aprovar)

- Preço por 100 g de proteína = preço ÷ (porções × proteína por dose) × 100. Preço de venda de hoje da Max; preço de cartão (6x) e Pix da Adaptogen, os dois.
- Preço por grama de creatina = preço ÷ (porções × dose do rótulo). Dose da Max: 5 g; dose da Adaptogen Platinum: 3 g. Comparar por grama, nunca por dose.
- **Sem cupom na conta.** O cupom da Adaptogen é 10% exato e o da Max é "até 10%": nenhuma linha de carrinho entra. A frase do cupom diz "até 10%" para a Max.
- Preço de lista (o riscado) não entra. Quando o preço de venda é menor que a lista (ver Conflitos), o texto usa o preço de venda e não cita a lista.

---

## Decisão (leve se / passe se), 1 a 3 frases por lado, sem R$ e sem markdown

**Leve a Adaptogen se o sabor pesa mais.** O Tasty Whey 3W tem 23 sabores e o Tasty Iso, sete, e a loja informa zero lactose na maioria dos sabores do Iso. Para creatina de 300 g a 1 kg, a Adaptogen não é a opção de menor preço por grama de creatina.

**Leve a Max se a conta é proteína por real.** Na linha de whey, a Max sai mais barata por 100 g de proteína em todos os potes comparados, com o Whey Pro no menor preço. Na creatina, o pote de 1 kg da Max é o de menor preço por grama entre os que temos.

---

## Matriz de claims

| Afirmação planejada | Rótulo no texto | Fonte | Pode publicar? |
|---|---|---|---|
| Tasty Whey 3W: 24 g em 34 g, cerca de 26 porções | A loja informa: | Tabela em texto da página (30/11) | Sim |
| Tasty Iso: 25 g por dose, 7 sabores | A loja informa: | Página (30/11) e tabela de 18/11 | Sim |
| Tasty Whey 3W tem 23 sabores | A loja informa: | Seletor da página (30/11) | Sim |
| Tasty Iso: zero lactose na maioria dos sabores | A loja informa: | Página (30/11) | Sim, com "na maioria" |
| Cookies and Cream (Iso e 3W) contém glúten | A loja informa: | Página (30/11) | Sim |
| Max 100% Whey: 21 g em 30 g | A loja informa: | Tabela na imagem (30/11) | Sim |
| Max Whey Pro: 15 g em 40 g | A loja informa: | Tabela na imagem (30/11) | Sim |
| Max Top Whey 3W + Sabor: 25 g em 40 g | A loja informa: | Tabela na imagem (30/11) | Sim |
| Max IsoWhey: 26 g em 30 g | A loja informa: | Tabela na imagem (30/11) | Sim |
| Preço por 100 g de proteína de cada linha | Conta nossa: | VTEX e tabela (30/11); página da Adaptogen (30/11) | Sim, com data na legenda |
| Creatina Max: 5 g por dose, 60, 100, 200 e 50 porções | A loja informa: | Tabelas na imagem (30/11) | Sim |
| Creatina Adaptogen Platinum: 3 g por dose | A loja informa: | Rótulo na imagem (26/11) | Sim, com data |
| Preço por grama de creatina | Conta nossa: | Tabelas e preços (30/11 e 26/11) | Sim; a Platinum com data 26/11 |
| Creapure só no pote de 250 g da Max | A loja informa: | Ficha (28/10) | Sim, com data; reler a ficha antes |
| Max declara "contém lactose" nos wheys | A loja informa: | Ficha e alergênicos | Sim |
| CECILIA, 10% OFF na Adaptogen | A loja informa: | `couponsData.ts`; teste de 18/11 | Sim |
| MAX10EMCASACOMCECILIA, até 10% OFF na Max, sem "varia" | A loja informa: | `couponsData.ts`; decisão do Bruno de 25/11 | Sim |
| "Creatina melhora força", "ganho de massa", "Alzheimer e Parkinson" | — | Alegação da loja | Não |
| "A Adaptogen é mais saborosa" ou "a Max tem mais sabor" | — | Juízo nosso, sem teste | Não |
| "Qual é melhor", "vale mais a pena" | — | Diretriz de 26/11 | Não |
| "Aprovada pela Anvisa", "laudos de pureza" (Adaptogen) | — | Alegação da loja, sem laudo público | Não |

---

## Links

- **Afiliados (`affiliate`):** `["adaptogen", "max-titanium"]`, a lista de várias lojas. Sem `coupon` no cabeçalho (o artigo de várias lojas leva o código de cada loja no bloco).
- **Internos de loja:** `/cupons/adaptogen` (CECILIA, 10% OFF); `/cupons/max-titanium` (MAX10EMCASACOMCECILIA, até 10% OFF).
- **Internos de conteúdo:** `/reviews/tasty-iso-adaptogen-vale-a-pena`, `/reviews/creatina-adaptogen-e-boa`, `/reviews/whey-max-titanium-qual-escolher`, `/reviews/creatina-max-titanium-qual-pote`, `/reviews/adaptogen-ou-growth`, `/reviews/max-titanium-ou-growth`.
- **Os links de afiliado da Adaptogen** (`?parceiro=CECILIA`) não foram abertos para conferência, por regra.

---

## Mídia

- **Capa:** Job 6 (`covers:render` e folha de aprovação do Bruno). Uma capa com as duas bolinhas das marcas e o código de cada uma, sem o nome da loja repetido no lugar do código (regra de capa).
- **Foto no corpo:** a tabela nutricional da Top Whey 3W + Sabor (imagem da própria loja da Max), com crédito da marca. Escolha do Bruno.
- **Foto com link:** nenhuma marca tem link de afiliado de produto no artigo. Foto sem `href`.

---

## Metadados sugeridos

- **seo_title:** "Adaptogen ou Max Titanium: whey gourmet e proteína barata" (contar antes de publicar).
- **metaDescription:** "MAX10EMCASACOMCECILIA dá até 10% OFF na Max Titanium; CECILIA, 10% OFF na Adaptogen. Whey e creatina pelo rótulo e pelo preço." (126 caracteres; código exato e "até 10% OFF" na primeira frase; o primeiro código termina antes do caractere 100; sem R$; sem data com dia; não abre com "Cupom <loja>").
- **description:** "Whey e creatina das duas marcas pelo rótulo: a Adaptogen pelo sabor do Tasty Whey e do Tasty Iso, a Max pelo custo por 100 g de proteína e por grama de creatina." (161 caracteres; entre 150 e 180).
- **Resposta rápida (40 a 60 palavras):** "Adaptogen e Max Titanium servem a compras diferentes. A Adaptogen tem mais sabores: 23 no Tasty Whey 3W e sete no Tasty Iso. A Max sai mais barata por 100 g de proteína nos potes comparados, e a creatina de 1 kg da Max custa menos por grama. Cupons: CECILIA na Adaptogen e MAX10EMCASACOMCECILIA, até 10% OFF, na Max." (Contagem de palavras e caracteres no final do briefing.)
- **Título (`titulo_provisorio`):** "Adaptogen ou Max Titanium: whey gourmet, proteína mais barata e creatina pelo rótulo".

---

## Leituras no dia (30/11/2026)

- Catálogo VTEX da Max: `https://www.maxtitanium.com.br/api/catalog_system/pub/products/search?ft=whey` e `?ft=creatina` (50 itens cada).
- Detalhe VTEX da Max (9 produtos): `/api/catalog_system/pub/products/search/<slug>/p` para `100-whey-pote-900g`, `100-whey-refil-900g`, `whey-pro-1kg`, `top-whey-3w-mais-sabor-900g`, `iso-whey-900g-max-titanium`, `creatina-pote-300g`, `creatine-pote-500g`, `creatina-1kg`, `creatina-creapure-250g`.
- Tabelas nutricionais da Max (imagem): `lojamaxtitanium.vteximg.com.br/arquivos/ids/167867` (100% Whey Pote), `168594` (Whey Pro), `169800` (Top Whey 3W + Sabor), `169125` (IsoWhey), `168554` (Creatina 300 g), `168525` (Creatina 500 g), `170435` (Creatina 1 kg), `169150` (Creapure 250 g).
- Adaptogen: `https://www.adaptogen.com.br/busca?q=tasty`, `/busca?q=creatina`, `/creatina`, `/proteinas/whey-protein/whey-protein-3w`, `/proteinas/whey-protein/whey-isolado`.
- Adaptogen, páginas de produto: `/produto/tasty-whey-3w-gourmet-900g-23-sabores-150434`, `/produto/tasty-iso-900g-7-sabores-150214`, `/produto/creatina-platinum-series-150227`, `/produto/creatina-flavor-300g-2-sabores-150228`.
- Autocompletar: 6 consultas listadas na seção de busca.

Total de URLs lidas (contagem): 27, sendo 2 do catálogo, 9 de produto da Max, 8 de tabela da Max, 5 de busca e categoria da Adaptogen e 4 de produto da Adaptogen, mais 6 consultas de autocompletar. Nenhum link de afiliado foi aberto.

---

## Perguntas para o Bruno

1. **Preço de venda abaixo da lista.** Hoje a Max mostra preço de venda abaixo do riscado em cinco itens usados aqui: Top Whey 3W + Sabor (R$ 189,00 contra R$ 273,55), Whey Pro (R$ 99,90 contra R$ 126,20), Creatina 500 g (R$ 59,90 contra R$ 115,60), Creatina 1 kg (R$ 99,90 contra R$ 119,90) e Creapure 250 g (R$ 139,89 contra R$ 147,20). O briefing usa o preço de venda de hoje e nunca o riscado. Se a diferença for campanha de Black Friday, a conta do Top Whey, do Whey Pro e da creatina de 500 g muda. Qual preço vai ao texto?
2. **Preço de cartão ou de Pix da Adaptogen.** O briefing usa o preço de cartão (6x sem juros) como comparação e cita o Pix à parte, porque a Max não mostra Pix na VTEX. Confirma?
3. **Formato de afiliado.** A proposta é `affiliate` em lista, sem `coupon` no cabeçalho, como artigo de várias lojas. Se preferir o molde de comparativo de duas marcas (`affiliate` único), diga.
4. **Creatina Platinum 300 g e 1 kg.** Os preços são de 26/11, porque o site só mostra o preço de cada tamanho depois de escolher. Vale reler na navegação antes da redação (um clique em cada tamanho). Quer que o redator faça esse passo, ou aceita o preço de 26/11 com a data na legenda?
5. **Creatina Pro.** A página não apareceu nas buscas de hoje. Fica fora do texto, ou entra com o preço de 26/11?
6. **Creapure.** A ficha do pote de 250 g é de 28/10; a Max declara o selo só nela. Relê-la antes da redação?

---

## Conflitos e lacunas

- **Max, "varia por produto" nos artigos no ar.** `whey-max-titanium-qual-escolher` diz "até 10%, varia por produto" e a `creatina-max-titanium-qual-pote` usa o mesmo aviso. A decisão de 25/11 do Bruno proíbe o "varia por produto" e o percentual menor. MX8 segue a decisão: "até 10%", sem o aviso. Os dois artigos no ar precisam de revisão. Não foi mexido.
- **Preço da Max mudou desde os artigos no ar.** `whey-max-titanium-qual-escolher` tem 100% Whey Pote a R$ 179,90 (05/11), hoje R$ 210,39; Whey Pro a R$ 109,90 (05/11), hoje R$ 99,90. `creatina-max-titanium-qual-pote` tem o 500 g a R$ 87,53 (28/10), hoje R$ 59,90. Os dois artigos precisam de nova conta.
- **Dose da creatina Max de 300 g.** O achado 5.4 do briefing de 28/10 (3 g ou 5 g) está resolvido pelo rótulo de hoje: 5 g, 60 porções. Checar se `creatina-max-titanium-qual-pote` já usa 60 porções.
- **100% Whey Pote: "até 20 g" na descrição e 21 g na tabela.** O briefing usa a tabela. A descrição da Max fica como dado de loja, sem número.
- **Refil de 900 g.** A tabela do refil não foi relida hoje; a conta usa a do pote (mesma dose e mesma porção no VTEX). A conta do refil está marcada.
- **Tasty Iso, tabela.** A porção de 30 g e os 25 g vêm da página de hoje (25 g por dose) e da tabela de 18/11 (30 porções). Não foi relida hoje.
- **Creatina Adaptogen: preços de 26/11.** 300 g e 1 kg; a Platinum de 100 g é de hoje (R$ 35,10). O 500 g está indisponível hoje, e isso sai do texto como "indisponível na data".
- **Pix da Max.** A Max não mostra Pix na VTEX. Não se cita Pix da Max.
- **Cupom da Adaptogen.** O `couponsData.ts` diz "10% OFF" (sem "até"), e o texto usa essa forma. Só a Max leva "até 10%".
- **Ficha do Tasty Whey 3W e Tasty Iso.** Os textos "A proteína mais saborosa do mercado" e "o melhor sabor" são alegação da loja. Não entram.
