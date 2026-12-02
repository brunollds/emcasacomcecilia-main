---
titulo_provisorio: "Adaptogen ou Max Titanium: whey gourmet, proteína mais barata e creatina por grama"
seo_title: "Adaptogen ou Max Titanium: whey gourmet e proteína barata"
meta_description: "MAX10EMCASACOMCECILIA dá até 10% OFF na Max Titanium; CECILIA, 10% OFF na Adaptogen. Whey e creatina pelo rótulo e pelo preço."
slug_sugerido: "adaptogen-ou-max-titanium"
parceiro: "[[Adaptogen]] e [[Max-Titanium]]"
pauta_id: "MX8"
category: "guias-praticos-utilidade"
reviewKind: "guia"
type: "Comparativo de Suplemento"
anexo_tipo: "Anexo-Suplementos-Alimentos"
status: "pronto-para-deploy"
responsavel: "Claude"
proxima_acao: "deploy-com-go-do-bruno"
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

- **Max, "varia por produto" nos artigos no ar: resolvido.** `whey-max-titanium-qual-escolher` e `creatina-max-titanium-qual-pote` foram limpos no PR #1592 ("até 10% OFF", sem percentual menor). MX8 segue a mesma regra.
- **Preço da Max mudou desde os artigos no ar.** `whey-max-titanium-qual-escolher` tem 100% Whey Pote a R$ 179,90 (05/11), hoje R$ 210,39; Whey Pro a R$ 109,90 (05/11), hoje R$ 99,90. `creatina-max-titanium-qual-pote` tem o 500 g a R$ 87,53 (28/10), hoje R$ 59,90. Os dois artigos precisam de nova conta.
- **Dose da creatina Max de 300 g.** O achado 5.4 do briefing de 28/10 (3 g ou 5 g) está resolvido pelo rótulo de hoje: 5 g, 60 porções. Checar se `creatina-max-titanium-qual-pote` já usa 60 porções.
- **100% Whey Pote: "até 20 g" na descrição e 21 g na tabela.** O briefing usa a tabela. A descrição da Max fica como dado de loja, sem número.
- **Refil de 900 g.** A tabela do refil não foi relida hoje; a conta usa a do pote (mesma dose e mesma porção no VTEX). A conta do refil está marcada.
- **Tasty Iso, tabela.** A porção de 30 g e os 25 g vêm da página de hoje (25 g por dose) e da tabela de 18/11 (30 porções). Não foi relida hoje.
- **Creatina Adaptogen: preços de 26/11.** 300 g e 1 kg; a Platinum de 100 g é de hoje (R$ 35,10). O 500 g está indisponível hoje, e isso sai do texto como "indisponível na data".
- **Pix da Max.** A Max não mostra Pix na VTEX. Não se cita Pix da Max.
- **Cupom da Adaptogen.** O `couponsData.ts` diz "10% OFF" (sem "até"), e o texto usa essa forma. Só a Max leva "até 10%".
- **Ficha do Tasty Whey 3W e Tasty Iso.** Os textos "A proteína mais saborosa do mercado" e "o melhor sabor" são alegação da loja. Não entram.

---

# Rascunho (Job 2, 30/11/2026)

> Marcas `[RELER 01/12]` ficam no rascunho até a releitura de preços de 01/12 e saem na conversão para o JSON. Todo preço abaixo é provisório (30/11 foi o último dia de Black Friday).

## Metadados

- **title:** Adaptogen ou Max Titanium: whey gourmet, proteína mais barata e creatina por grama
- **seoTitle:** Adaptogen ou Max Titanium: whey gourmet e proteína barata
- **metaDescription:** MAX10EMCASACOMCECILIA dá até 10% OFF na Max Titanium; CECILIA, 10% OFF na Adaptogen. Whey e creatina pelo rótulo e pelo preço.
- **description:** Tasty Whey 3W e Tasty Iso, da Adaptogen, e quatro wheys e a creatina da Max Titanium: sabores, lactose, preço por 100 g de proteína e por grama de creatina.
- **category / reviewKind / type:** guias-praticos-utilidade / guia / Comparativo de Suplemento
- **affiliate:** ["adaptogen", "max-titanium"] (sem `coupon`)
- **editorialNote:** Podemos receber comissão pelos cupons e links. Ninguém da equipe usou os produtos.

---

## Resposta rápida

O Tasty Whey 3W da Adaptogen tem 23 sabores. A Max Titanium teve o menor custo por 100 g de proteína nos produtos comparados, e o 100% Whey Refil foi o mais barato nessa conta. Na Adaptogen, o CECILIA dá 10% OFF; na Max, o MAX10EMCASACOMCECILIA dá até 10% OFF.

---

## O que este guia compara

Este guia compara o Tasty Whey 3W e o Tasty Iso, da Adaptogen, com quatro wheys da Max: 100% Whey, Whey Pro, Top Whey 3W + Sabor e IsoWhey. Na creatina, a Platinum Series da Adaptogen fica ao lado dos potes de 300 g, 500 g e 1 kg da Max e do Creapure de 250 g. O código de cada loja está no capítulo dela.

---

## Adaptogen: 23 sabores no Tasty Whey 3W e sete no Tasty Iso

Quem enjoa do shake antes de o pote acabar tem por onde trocar na Adaptogen. A loja informa: o Tasty Whey 3W Gourmet vem em 23 sabores, e o Tasty Iso, em sete. O 3W mistura proteína concentrada, isolada e hidrolisada do soro, e o Iso está na categoria de whey isolado da loja. A página do Iso pede para não passar de três porções por dia.

O Tasty Whey 3W tem 23 sabores e mistura três proteínas do soro. Ele declara lactose: quem precisa evitar olha o Iso, no capítulo de lactose e glúten. O Tasty Iso é o isolado da marca, em sete sabores. Para a conta de proteína por real, passe pelo capítulo de custo: ali a Adaptogen sai mais cara em todos os potes comparados.

O código CECILIA dá 10% OFF na Adaptogen, em todas as formas de pagamento. As regras estão na página do [cupom Adaptogen](/cupons/adaptogen). O Tasty Iso tem artigo próprio, com o custo por 100 g de proteína: [Tasty Iso da Adaptogen vale a pena?](/reviews/tasty-iso-adaptogen-vale-a-pena).

(imagens: potes do Tasty Whey 3W e do Tasty Iso, ver Plano de imagens)

---

## Max Titanium: quatro wheys pela proporção de proteína

Na Max, o que muda de um pote para o outro é quanto do pó é proteína. No Whey Pro, menos da metade de cada porção; no IsoWhey, quase 90%. O 100% Whey e o Top Whey 3W + Sabor ficam no meio. O 100% Whey é concentrado do soro, o IsoWhey é isolado, e o Top Whey 3W junta concentrado, isolado e hidrolisado. O Whey Pro leva também maltodextrina, colágeno hidrolisado e frutose, então a proteína da tabela dele não vem só do soro.

A descrição da página do 100% Whey diz "até 20 g" por dose, e a tabela diz 21 g: vale a tabela. O refil de 900 g tem a mesma dose do pote.

O Whey Pro serve a quem quer o pote de menor preço e aceita menos proteína por porção; não é para quem quer só proteína do soro. O IsoWhey serve a quem quer o isolado da marca e aceita o pote mais caro dos quatro. O Top Whey 3W + Sabor é o meio-termo, com três proteínas do soro.

O código MAX10EMCASACOMCECILIA dá até 10% OFF na Max Titanium, vale em todas as formas de pagamento e soma com as promoções do site. Digite no campo de cupom do carrinho. As regras estão na página do [cupom Max Titanium](/cupons/max-titanium). A linha completa de whey da Max está em [Whey Max Titanium: qual escolher](/reviews/whey-max-titanium-qual-escolher).

(imagens: tabela nutricional do Top Whey 3W + Sabor e pote do IsoWhey, ver Plano de imagens)

---

## Quanto custa 100 g de proteína em cada whey

Mesmo o IsoWhey, o mais caro da Max, fica abaixo do Tasty Whey 3W, o mais barato da Adaptogen, quando a conta é por 100 g de proteína. Conta nossa: o preço do site dividido pela proteína do pote (porções × proteína por dose, as duas do rótulo), vezes 100.

**Tabela:** Whey: preço por 100 g de proteína

Legenda: Preços do site em 01/12, sem cupom, frete nem Pix. Max: preço no cartão. Adaptogen: preço normal da loja, fora de campanha. Cada marca usa a dose do próprio rótulo.

| Produto | Preço | Proteína por dose | Porções | Proteína no pote | R$ por 100 g de proteína |
|---|---|---|---|---|---|
| Adaptogen Tasty Whey 3W 900 g | R$ 317,90 | 24 g em 34 g | cerca de 26 | cerca de 624 g | R$ 50,95 |
| Adaptogen Tasty Iso 900 g | R$ 460,90 | 25 g em 30 g | 30 | 750 g | R$ 61,45 |
| Max 100% Whey Pote 900 g | R$ 210,39 | 21 g em 30 g | 30 | 630 g | R$ 33,40 |
| Max 100% Whey Refil 900 g | R$ 196,39 | 21 g em 30 g | 30 | 630 g | R$ 31,17 |
| Max Whey Pro 1 kg | R$ 126,20 | 15 g em 40 g | 25 | 375 g | R$ 33,65 |
| Max Top Whey 3W + Sabor 900 g | R$ 189,00 | 25 g em 40 g | 23 | 575 g | R$ 32,87 |
| Max IsoWhey 900 g | R$ 326,18 | 26 g em 30 g | 30 | 780 g | R$ 41,82 |

A conta por 100 g não é a conta por shake. Por 100 g de proteína, o menor valor é o do 100% Whey Refil; por shake, é o do Whey Pro, porque cada porção dele leva menos proteína que a dos outros. Para pagar menos por proteína, vale a conta por 100 g; para pagar menos por shake, divida o preço do pote pelas porções.

---

## Creatina: a conta é por grama, não por dose

Por grama, a Max sai abaixo da Adaptogen nos potes de 300 g a 1 kg. Por dose a comparação engana, porque a Max usa 5 g por dosador, e a Platinum Series da Adaptogen, 3 g (meio dosador): no pote de 300 g, a dose da Platinum sai mais barata que a da Max, mas o grama sai mais caro. A tabela traz as duas contas, com a dose de cada rótulo.

**Tabela:** Creatina: preço por grama e por dose

Legenda: Mesmos critérios da tabela de whey. Dose da Max: 5 g; dose da Platinum: 3 g. Fora da conta: as creatinas com sabor e a Creatina Pro, da Adaptogen, que leva carboidrato.

| Produto | Preço | Porções | Creatina no pote | R$ por grama | R$ por dose |
|---|---|---|---|---|---|
| Adaptogen Platinum Series 100 g | R$ 35,10 | 33 | 100 g | R$ 0,35 | R$ 1,05 |
| Adaptogen Platinum Series 300 g | R$ 79,00 | 100 | 300 g | R$ 0,26 | R$ 0,79 |
| Adaptogen Platinum Series 1 kg | R$ 229,00 | cerca de 333 | 1.000 g | R$ 0,23 | R$ 0,69 |
| Max Creatina 300 g | R$ 59,90 | 60 | 300 g | R$ 0,20 | R$ 1,00 |
| Max Creatina 500 g | R$ 87,53 | 100 | 500 g | R$ 0,18 | R$ 0,88 |
| Max Creatina 1 kg | R$ 119,90 | 200 | 1.000 g | R$ 0,12 | R$ 0,60 |
| Max Creapure 250 g | R$ 139,89 | 50 | 250 g | R$ 0,56 | R$ 2,80 |

A Max declara o selo Creapure só no pote de 250 g; os potes de 300 g, 500 g e 1 kg não citam. O rótulo da Platinum diz "Creatine 100% Pure" e não cita Creapure. Quem quer o selo no rótulo olha o Creapure da Max e paga por ele, o maior valor por grama da tabela. Quem não faz questão do selo compara os potes de 300 g a 1 kg. Os potes da Platinum estão em [Creatina Adaptogen é boa?](/reviews/creatina-adaptogen-e-boa), e os da Max, em [Creatina Max Titanium: qual pote](/reviews/creatina-max-titanium-qual-pote).

(imagens: potes da Creatina Platinum Series e da Creatina Creapure 250 g, ver Plano de imagens)

---

## Lactose e glúten: o que cada rótulo diz

Whey zero lactose, entre as duas marcas, só o Tasty Iso, e nos sabores que a loja marca assim; os wheys da Max declaram lactose. A tabela mostra o que as páginas dizem de cada um. Sabor e embalagem mudam, então confira a embalagem que chegar.

**Tabela:** Lactose e glúten por whey

| Whey | Lactose | Glúten |
|---|---|---|
| Adaptogen Tasty Whey 3W | Contém lactose | Sem glúten, exceto nos sabores Cookies and Cream e Chocolate Maltado |
| Adaptogen Tasty Iso | Zero lactose na maioria dos sabores | O Cookies e Cream contém glúten |
| Max 100% Whey | Contém lactose | A página diz "gluten free" |
| Max Whey Pro | Contém lactose | A ficha não cita glúten |
| Max Top Whey 3W + Sabor e IsoWhey | Contém lactose | Confira a embalagem que chegar |

Isolado não quer dizer sem lactose: o IsoWhey da Max declara lactose, como os outros wheys dela. O "Zero Lactose" do menu da Max é o Mass Titanium 17500, um hipercalórico, não um whey.

---

## Quem escolhe o quê

Na Adaptogen, o que se destaca é o Tasty Whey 3W, com 23 sabores, e o Tasty Iso, isolado com zero lactose na maioria dos sabores. Na Max, é o preço por 100 g de proteína, do 100% Whey Refil ao IsoWhey, e a creatina de 1 kg, a R$ 0,12 o grama.

- Compra pelo sabor, em muitas opções: Tasty Whey 3W, da Adaptogen, com o código CECILIA.
- Quer isolado e aceita pagar mais por proteína: Tasty Iso, da Adaptogen, ou IsoWhey, da Max. Entre os dois, o da Max sai abaixo por 100 g de proteína.
- Compra pela conta de proteína: 100% Whey Refil e Top Whey 3W + Sabor, da Max, os dois menores valores da tabela, com o código MAX10EMCASACOMCECILIA.
- Compra creatina por grama, em pote de 300 g a 1 kg: Max. Quem já vai pedir o whey da Adaptogen pode levar a Platinum no mesmo pedido, sabendo que o grama custa mais.
- Quer o selo Creapure no rótulo: o pote de 250 g da Max.
- Precisa evitar lactose: Tasty Iso, nos sabores que a loja marca como zero lactose.

Quanto tomar e dúvida sobre intolerância são assunto para médico ou nutricionista.

Emphasis (sugestão): Na conta por 100 g de proteína, os wheys da Max saíram abaixo dos da Adaptogen; no número de sabores, o Tasty Whey 3W tem 23. Divida o preço pelo que o pote entrega de proteína, não pelo peso do pote.

---

## Perguntas frequentes

- Qual é o cupom da Adaptogen? É o CECILIA, com 10% OFF em todas as formas de pagamento. As regras estão no capítulo da Adaptogen, acima.
- Qual é o cupom da Max Titanium? É o MAX10EMCASACOMCECILIA, com até 10% OFF no site oficial e no aplicativo, em todas as formas de pagamento. As regras estão no capítulo da Max, acima.
- Qual whey rende mais proteína por real, Adaptogen ou Max? Os da Max: por 100 g de proteína, eles ficam abaixo dos da Adaptogen em todos os potes comparados. Os números estão na tabela de custo.
- Qual creatina sai mais barata por grama? A da Max, nos potes de 300 g a 1 kg. Compare sempre por grama: a dose do rótulo é de 5 g na Max e de 3 g na Platinum, e o preço por dose engana.
- A Adaptogen e a Max têm whey sem lactose? A Adaptogen marca zero lactose na maioria dos sabores do Tasty Iso, e os rótulos da Max declaram lactose em todos os wheys. A tabela de lactose e glúten mostra cada um.

---

## Decision (leve se / passe se)

- **takeIf:**
  1. Leve a Adaptogen se o sabor pesa mais: o Tasty Whey 3W tem 23 sabores, e o Tasty Iso, sete, com zero lactose na maioria deles.
  2. Leve a Max se a conta é proteína por real: nos potes comparados, ela sai abaixo da Adaptogen por 100 g de proteína, com o 100% Whey Refil no menor valor.
  3. Leve a creatina da Max se o que decide é o preço por grama, nos potes de 300 g a 1 kg.
- **skipIf:**
  1. Passe na Adaptogen se o preço por 100 g de proteína decide a compra e você não liga para o sabor.
  2. Passe na Max se você precisa de whey zero lactose: os wheys dela declaram lactose.

---

## relatedArticles sugeridos

`tasty-iso-adaptogen-vale-a-pena`, `creatina-adaptogen-e-boa`, `whey-max-titanium-qual-escolher`, `creatina-max-titanium-qual-pote`, `adaptogen-ou-growth`, `max-titanium-ou-growth`

---

## Plano de imagens

| # | Seção | O que mostra | Origem | Alt sugerido | Legenda sugerida |
|---|---|---|---|---|---|
| 0 | Capa (Job 6) | Bolinhas das duas marcas e o código de cada uma, sem o nome da loja repetido no lugar do código | `covers:render` e folha de aprovação | A definir no Job 6 | n/a |
| 1 | Adaptogen: 23 sabores no Tasty Whey 3W e sete no Tasty Iso | Pote do Tasty Whey 3W Gourmet 900 g | Foto oficial da Adaptogen (página do produto); sem `href` | Pote de 900 g do Tasty Whey 3W Gourmet da Adaptogen | Tasty Whey 3W Gourmet 900 g. Imagem: Adaptogen. |
| 2 | Adaptogen: 23 sabores no Tasty Whey 3W e sete no Tasty Iso | Pote do Tasty Iso 900 g | Foto oficial da Adaptogen; sem `href` | Pote de 900 g do Tasty Iso da Adaptogen | Tasty Iso 900 g. Imagem: Adaptogen. |
| 3 | Max Titanium: quatro wheys pela proporção de proteína | Tabela nutricional do Top Whey 3W + Sabor (porção de 40 g, 25 g de proteína), imagem da loja `lojamaxtitanium.vteximg.com.br/arquivos/ids/169800`; escolha do Bruno | Imagem da própria loja da Max, com crédito | Tabela nutricional do Top Whey 3W + Sabor 900 g da Max Titanium, com porção de 40 g e 25 g de proteína | Tabela nutricional do Top Whey 3W + Sabor. Imagem: Max Titanium. |
| 4 | Max Titanium: quatro wheys pela proporção de proteína | Pote do IsoWhey 900 g (já no repositório: `/images/reviews/whey/max-titanium-isowhey.webp`) | Foto oficial da Max; sem `href` | Pote de 900 g do IsoWhey da Max Titanium, whey protein isolado | IsoWhey 900 g. Imagem: Max Titanium. |
| 5 | Creatina: a conta é por grama | Pote da Creatina Platinum Series da Adaptogen | Foto oficial da Creatina Platinum Series (`creatina-platinum-series-150227`), da Adaptogen; não usar a Creatina Flavor; sem `href` | Pote da Creatina Platinum Series da Adaptogen | Creatina Platinum Series. Imagem: Adaptogen. |
| 6 | Creatina: a conta é por grama | Pote da Creatina Creapure 250 g da Max | Foto oficial da Max; sem `href` | Pote da Creatina Creapure de 250 g da Max Titanium | Creatina Creapure 250 g. Imagem: Max Titanium. |

Nenhuma marca tem link de afiliado de produto neste artigo: foto sem `href`. Pelo menos uma imagem no corpo além da capa (a 3 é a obrigatória; as demais são o piso de foto por produto). A tabela nutricional da creatina de 300 g da Max não entra neste plano: fica só no plano da MX7. Buscar, comprimir e subir é o Job 6.

---

## Matriz de claims

| Afirmação no texto | Rótulo | Fonte | Pode publicar? |
|---|---|---|---|
| Tasty Whey 3W: 23 sabores; Tasty Iso: sete | A loja informa: | Páginas da Adaptogen (30/11) | Sim |
| Tasty Whey 3W mistura WPC, WPI e WPH | A loja informa: | Ingredientes da página do 3W (30/11) | Sim |
| Tasty Iso na categoria de whey isolado | Rótulo da loja | `/proteinas/whey-protein/whey-isolado` (30/11) | Sim |
| Página do Iso: "não exceda três porções diárias" | A loja informa: (posologia) | Modo de preparo da página (30/11) | Sim, com a orientação de médico ou nutricionista no veredito |
| 3W: 24 g em 34 g, cerca de 26 porções | Dose do rótulo | Tabela em texto da página (30/11) | Sim |
| Iso: 25 g em 30 g, 30 porções | Dose do rótulo | Página (30/11) e tabela de 18/11 | Sim; tabela do Iso não relida em 30/11 |
| Max 100% Whey 21 g em 30 g; Whey Pro 15 g em 40 g; Top Whey 3W + Sabor 25 g em 40 g; IsoWhey 26 g em 30 g | Dose do rótulo | Tabelas na imagem da loja (30/11) | Sim |
| 100% Whey: página diz "até 20 g", tabela diz 21 g | Divergência dita uma vez | Descrição e tabela (30/11) | Sim; vale a tabela |
| Refil com a mesma dose do pote | Capítulo da Max | VTEX (mesma dose e porção) | Sim; tabela do refil não relida, reler em 01/12 |
| 100% Whey é WPC; IsoWhey é WPI; Top Whey 3W junta WPC, WPI e WPH | Rótulo da Max | Artigo no ar `whey-max-titanium-qual-escolher` e fichas | Sim |
| Preço por 100 g de proteína de cada whey | Conta nossa: | VTEX (01/12) e páginas da Adaptogen (01/12, preço normal riscado na campanha) | Sim, refeito 01/12; Adaptogen pelo preço normal (decisão do Bruno, 01/12) |
| Pix da Adaptogen | Página da Adaptogen | Páginas (30/11 e 01/12) | Não: o Pix de 01/12 é preço de campanha (R$ 241,60 e R$ 350,28); a frase saiu |
| A tabela usa o cartão nas duas lojas; Pix da Max fora do texto | Critério da conta | Regra da leva (o site da Max anuncia desconto no Pix, não lido por produto) | Sim; a frase "a Max não mostra Pix" saiu no Job 3 |
| Whey Pro leva maltodextrina, colágeno hidrolisado e frutose, além das proteínas do soro | Ficha da Max | Artigo no ar `whey-max-titanium-qual-escolher` (ingredientes do Whey Pro) | Sim; reler a ficha em 01/12 |
| Max: 5 g de creatina por dose; 60, 100, 200 e 50 porções | Rótulo da Max | Tabelas na imagem (30/11) | Sim |
| Platinum: 3 g por dose, 33 porções (100 g), 100 (300 g); sem Creapure no rótulo | Rótulo da Adaptogen | Imagem do rótulo (26/11) | Sim; reler a ficha em 01/12 |
| Platinum 300 g R$ 79,00 e 1 kg R$ 229,00 | Preço do site | Preço de tabela (o "de") de 26/11, igual em 01/12 | Sim: preço normal da loja, o mesmo critério dos wheys da Adaptogen (decisão do Bruno, 01/12) |
| Creapure só no pote de 250 g da Max | Ficha da Max | Ficha (28/10); API VTEX em 01/12 (só o 250 g cita Creapure) | Sim, relido 01/12 |
| Zero lactose na maioria dos sabores do Iso | A loja informa | Página (30/11) | Sim, com "na maioria" |
| Cookies and Cream e Chocolate Maltado do 3W, e Cookies e Cream do Iso, contêm glúten | A loja informa | Páginas (30/11) | Sim |
| Max: "contém lactose"; 100% Whey "gluten free"; Whey Pro sem citar glúten | Ficha da Max | Fichas (30/11) | Sim |
| Max não vende whey zero lactose; o "Zero Lactose" do menu é o Mass Titanium 17500 | Dossiê da Max | `01_Parceiros/Max-Titanium.md` | Sim |
| CECILIA: 10% OFF, todas as formas de pagamento | Dados da loja | `couponsData.ts`; regra do Bruno | Sim |
| MAX10EMCASACOMCECILIA: até 10% OFF, todas as formas de pagamento, soma com promoções do site | Dados da loja | `couponsData.ts`; decisão do Bruno de 25/11 | Sim, sem percentual menor |
| Creatina melhora força, ganho de massa, Alzheimer, Parkinson; "aprovada pela Anvisa"; "proteína mais saborosa do mercado" | — | Alegação da loja | Não entra |
| "Qual é melhor", "vale mais a pena" | — | Diretriz de 26/11 | Não entra |

---

## Preços a reler em 01/12

Todo preço do rascunho vem do briefing de 30/11 (último dia de Black Friday). Reler no dia 01/12 o preço normal, fora de campanha.

| Produto | URL | Número usado |
|---|---|---|
| Adaptogen Tasty Whey 3W 900 g | `adaptogen.com.br/produto/tasty-whey-3w-gourmet-900g-23-sabores-150434` | R$ 317,88 no cartão (6x de R$ 52,98); Pix R$ 302,00 |
| Adaptogen Tasty Iso 900 g | `adaptogen.com.br/produto/tasty-iso-900g-7-sabores-150214` | R$ 460,92 no cartão (6x de R$ 76,82); Pix R$ 437,86 |
| Adaptogen Creatina Platinum 100 g | `adaptogen.com.br/produto/creatina-platinum-series-150227` | R$ 35,10 (30/11) |
| Adaptogen Creatina Platinum 300 g | idem (escolher o tamanho) | R$ 79,00 (preço de tabela de 26/11; cartão em campanha R$ 67,15) |
| Adaptogen Creatina Platinum 1 kg | idem (escolher o tamanho) | R$ 229,00 (preço de tabela de 26/11; cartão em campanha 3x de R$ 64,88) |
| Max 100% Whey Pote 900 g | `maxtitanium.com.br/100-whey-pote-900g/p` | R$ 210,39 |
| Max 100% Whey Refil 900 g | `maxtitanium.com.br/100-whey-refil-900g/p` | R$ 196,39 |
| Max Whey Pro 1 kg | `maxtitanium.com.br/whey-pro-1kg/p` | R$ 99,90 (lista R$ 126,20) |
| Max Top Whey 3W + Sabor 900 g | `maxtitanium.com.br/top-whey-3w-mais-sabor-900g/p` | R$ 189,00 (lista R$ 273,55) |
| Max IsoWhey 900 g | `maxtitanium.com.br/iso-whey-900g-max-titanium/p` | R$ 326,18 |
| Max Creatina 300 g | `maxtitanium.com.br/creatina-pote-300g/p` | R$ 59,90 |
| Max Creatina 500 g | `maxtitanium.com.br/creatine-pote-500g/p` | R$ 59,90 (lista R$ 115,60) |
| Max Creatina 1 kg | `maxtitanium.com.br/creatina-1kg/p` | R$ 99,90 (lista R$ 119,90) |
| Max Creapure 250 g | `maxtitanium.com.br/creatina-creapure-250g/p` | R$ 139,89 (lista R$ 147,20); reler a ficha do selo |

Contas a refazer com os preços de 01/12: toda a coluna "R$ por 100 g de proteína" e "R$ por grama" e "R$ por dose", a frase "Mesmo o IsoWhey... fica abaixo do Tasty Whey 3W", o Pix da Adaptogen, o "R$ 0,10 o grama" do capítulo final e a ordem do FAQ. Reler também as frases de ordem da resposta rápida ("menor custo por 100 g", "Whey Pro mais barato") e a abertura de "Quem escolhe o quê". Também dependem do preço: "no pote de 300 g, a dose da Platinum sai mais barata que a da Max, mas o grama sai mais caro"; "o Whey Pro tem o menor valor nas duas" contas (por 100 g e por shake); "Whey Pro e 100% Whey Refil, os dois menores valores"; "o IsoWhey é o pote mais caro dos quatro"; o Creapure como "maior valor por grama da tabela"; a resposta rápida e o quadro de decisão ("nos wheys comparados", "potes de 300 g a 1 kg").

---

## Revisão (Job 3, 30/11/2026)

**Veredito: APROVADO COM PENDÊNCIAS** (texto e claims aprovados; preços provisórios até a releitura de 01/12).

Contagens: resposta rápida com 60 palavras; description com 161 caracteres; metaDescription com 126; seoTitle com 57; uma data no corpo (30/11, na legenda da tabela de whey); decision com 3 + 2 frases, sem R$ e sem markdown; FAQ com "Qual é o cupom da Adaptogen?" e "Qual é o cupom da Max Titanium?".

Números conferidos contra o briefing: os 7 preços e as 7 contas por 100 g de proteína, as duas contas no Pix da Adaptogen, os 7 preços e as contas por grama e por dose da creatina, doses, porções, sabores, lactose e glúten. Tudo bate. Leitura em voz alta (resposta rápida e capítulo da Max): pessoa ajudando.

### O que mudou (antes → depois)

1. **Título:** "...e creatina pelo rótulo" → "...e creatina por grama" (sem sufixo defensivo), no rascunho e no frontmatter.
2. **Resposta rápida:** "A Adaptogen tem sabor" e última frase sobre "3 g contra 5 g" → "tem 23 sabores..." e fecho "O que decide é sabor ou conta: a tabela de custo mostra a distância". "Por grama de creatina nos potes comparados" → "nos potes de 300 g a 1 kg" (o Creapure fica acima da Platinum).
3. **"A Adaptogen tem mais opções/sabores" (FAQ):** saiu. O número de sabores da Max não foi lido; o comparativo era juízo sem fonte.
4. **Abertura dos capítulos (C12):** Adaptogen ("É nessa dúvida que a Adaptogen entra" → "tem por onde trocar na Adaptogen"), creatina (conclusão por grama na primeira frase) e lactose ("Whey zero lactose, entre as duas, só o Tasty Iso...").
5. **Número repetido (C6):** o capítulo da Max repetia as quatro doses da tabela → proporção em palavras ("menos da metade", "quase 90%"); o parágrafo "15 g... 26 g" depois da tabela → "a conta por 100 g não é a conta por shake".
6. **Whey Pro:** entrou "leva também maltodextrina, colágeno hidrolisado e frutose" e o "não é para quem quer só proteína do soro" (fonte: ingredientes no artigo no ar `whey-max-titanium-qual-escolher`; fora do briefing, linha nova na matriz).
7. **"A Max não mostra Pix no preço do site":** saiu (o site da Max anuncia desconto no Pix; ver dossiê) → "A tabela usa o cartão nas duas lojas, para comparar igual com igual".
8. **FAQ da creatina:** "porque a dose do rótulo da Max (5 g) é maior" (causa errada) → "Compare sempre por grama... o preço por dose engana". FAQ do whey: "Depende do que você compra" → resposta direta pela conta.
9. **Orientação profissional:** duas vezes (lactose e veredito) → uma, no veredito, cobrindo dose e intolerância. No veredito, o item de lactose passou a nomear o Tasty Iso.
10. **Links da página da loja:** 4 → 2 (um por loja, no capítulo); o FAQ aponta o capítulo.
11. **Miudezas:** "Conta nossa:" no formato do rótulo; legenda sem "o refil usa a tabela do pote" (método); "cerca de 333" porções no 1 kg da Platinum (conta, não rótulo); editorialNote "pelos cupons e links" (a Adaptogen tem link de afiliado); emphasis "a conta do pote que vai pagar, não a do preço da etiqueta" → "divida o preço pelo que o pote entrega de proteína"; "Tasty Iso serve a quem quer um isolado com menos opções" → "o isolado da marca e se resolve com sete sabores"; marcadores de imagem nos capítulos de produto.
12. **Briefing, Conflitos:** a pendência "varia por produto" dos artigos de whey e creatina da Max virou "resolvido" (PR #1592).

### Pendente para 01/12

- Reler os 14 preços da lista "Preços a reler em 01/12" e refazer as contas e as frases listadas ali.
- **Platinum 300 g e 1 kg:** os R$ 79,00 e R$ 229,00 são o preço de tabela (o "de") de 26/11, não o de cartão (em campanha: R$ 67,15 e 3x de R$ 64,88). As conclusões não mudam com nenhum dos dois, mas a tabela tem de sair com o preço de cartão de 01/12, como as outras linhas. O mesmo vale para a Platinum 100 g (R$ 35,10).
- Reler a ficha do Creapure 250 g (selo), a do Whey Pro (ingredientes), a tabela do refil do 100% Whey e a do Tasty Iso (30 porções; "zero lactose na maioria").
- Lactose do Top Whey 3W + Sabor e do IsoWhey: vem do artigo no ar e do dossiê; confirmar no rótulo na releitura.
- Portão 8 (cupons) segue desmarcado no briefing: conferir `couponsData.ts` no Job 4.
- Job 6: capa e as 6 imagens do plano.

## Revisão externa aplicada (30/11/2026)

- Saíram as frases vagas: "atendem compras diferentes", "se resolve com sete sabores", "quem compra pelo sabor fica com a Adaptogen" (no emphasis) e "comece pelo que mais pesa: sabor ou conta" (em "Quem escolhe o quê"), mais a primeira frase do capítulo de abertura ("A Adaptogen põe o sabor na frente, e a Max, a conta do pote"), cujo título passou a "O que este guia compara".
- Resposta rápida direta, com a ordem de preço marcada [RELER 01/12] (53 palavras): 23 sabores do Tasty Whey 3W, menor custo por 100 g de proteína na Max, Whey Pro como o mais barato nessa conta e com colágeno hidrolisado, e o código de cada loja.
- Capítulo da Adaptogen, abertura de "Quem escolhe o quê" e emphasis reescritos com fatos (23 sabores, zero lactose na maioria dos sabores do Iso, preço por 100 g, creatina a R$ 0,10 o grama) em vez de perfis. `description` reescrita sem "pelo sabor".
- Plano de imagens: a imagem de creatina da Adaptogen é a Creatina Platinum Series (foto oficial, `creatina-platinum-series-150227`), com a nota de não usar a Creatina Flavor. O rascunho já não tinha a Flavor no plano nem a tabela da creatina de 300 g da Max; a nota deixa explícito que essa tabela fica só na MX7.

## Capa e imagens (Job 6, aprovado por Bruno em 30/11/2026)

Lote local: `docs/auditoria-capas/lote-20261130-max-mx5-mx8/` (não versionado). Upload ao CDN e integração: no Job 4, em 01/12.

- **Capa:** `/images/reviews/adaptogen/adaptogen-ou-max-titanium-capa.webp` (arquivo `out/adaptogen-ou-max-titanium-capa.webp`, sha256 `ac7ceb8a5972e80c2d2f95444b700a3717d466359c8fd2f170cb8a6e25a40679`), `imageFit: "contain"`.
  - alt: À esquerda, com o logo da Adaptogen: pote do Tasty Whey 3W de 900 g e pote preto de creatina da marca. À direita, com o logo da Max Titanium: pote do Iso Whey de 900 g sabor baunilha e pote da Creatina Creapure de 250 g.
  - origem: Imagem: Adaptogen (CDN da loja; URL achada no HTML público da home, sem login) (https://adaptogen.fbitsstatic.net/img/p/tasty-whey-3w-gourmet-900g-23-sabores-150434/337789-1.jpg, 2026-11-30); Imagem: Adaptogen (CDN da loja; URL achada no HTML público da home, sem login) (https://adaptogen.fbitsstatic.net/img/p/creatina-platinum-series-150227/336795-1.jpg, 2026-11-30); Imagem: Max Titanium (catálogo VTEX público) (https://lojamaxtitanium.vteximg.com.br/arquivos/ids/168582/iso-whey-max-titanium-900g-baunilha-1.jpg?v=639219822428600000, 2026-11-30); Imagem: Max Titanium (catálogo VTEX público) (https://lojamaxtitanium.vteximg.com.br/arquivos/ids/160058/Creatina-Creapure---Frente.png?v=639089379129000000, 2026-11-30)
- **Corpo, Adaptogen: 23 sabores:** `/images/reviews/adaptogen/adaptogen-ou-max-titanium-tasty-iso-900g.webp` (sha256 `a90df7328346e3571828e5870c24b22a68b4ebe55f98d0a330bb482546b94346`), aspectRatio 0.5552
  - alt: Pote de 900 g do Tasty Iso da Adaptogen, sabor banana.
  - legenda: Tasty Iso 900 g. Imagem: Adaptogen.
  - origem: url: None; pagina: None; data: 2026-11-30; credito: Reaproveitada do projeto: foto oficial da Adaptogen já publicada no repositório (sem URL original registrada); usada no corpo.
- **Corpo, Max Titanium: quatro wheys:** `/images/reviews/adaptogen/adaptogen-ou-max-titanium-top-whey-3w-tabela.webp` (sha256 `34d53a6b321d760a415cd76c9f94b3076ebed75d29e27c570457d2a7185ae12d`), aspectRatio 0.6627
  - alt: Tabela nutricional do Top Whey 3W + Sabor 900 g da Max Titanium, sabor brigadeiro: porção de 40 g com 25 g de proteína.
  - legenda: Tabela nutricional do Top Whey 3W + Sabor. Imagem: Max Titanium.
  - origem: url: https://lojamaxtitanium.vteximg.com.br/arquivos/ids/169800/Top-Whey-3W-Performance-900g-Brigadeiro-Tabela-Nutricional.jpg?v=639288719282070000; pagina: https://www.maxtitanium.com.br/top-whey-3w-mais-sabor-900g/p; data: 2026-11-30; credito: Imagem: Max Titanium (catálogo VTEX público)
- **Corpo, Creatina: a conta é por grama:** `/images/reviews/adaptogen/adaptogen-ou-max-titanium-creatina-platinum-tabela-300g.webp` (sha256 `19aac02186d167c4445de964e259c8f740e45d06a81ff8ec779d3908282ac542`), aspectRatio 2.1650
  - alt: Tabela nutricional da Creatina Platinum Series da Adaptogen, pote de 300 g: porção de 3 g (1/2 dosador), 100 porções por embalagem e 3.000 mg de creatina por porção.
  - legenda: Tabela da Creatina Platinum Series, pote de 300 g, da Adaptogen. Imagem: Adaptogen.
  - origem: url: https://adaptogen.fbitsstatic.net/img/p/creatina-platinum-series-150227/336795-5.jpg; pagina: https://www.adaptogen.com.br/produto/creatina-platinum-series-150227; data: 2026-11-30; credito: Imagem: Adaptogen (galeria oficial do produto; recorte da tabela nutricional da foto 5)
- Quadros de preço do plano: depois da releitura de 01/12.

## Releitura de preços (01/12/2026)

Max pela API pública VTEX (`Price`, cartão); Adaptogen no navegador, sem login e sem carrinho.

- **Adaptogen em campanha em 01/12.** Tasty Whey 3W: R$ 317,90 riscado, R$ 254,32 no cartão (5x de R$ 50,86), R$ 241,60 no Pix. Tasty Iso: R$ 460,90 riscado, R$ 368,72 no cartão (6x de R$ 61,45), R$ 350,28 no Pix. Platinum: R$ 35,10, R$ 79,00 e R$ 229,00 riscados (100 g, 300 g e 1 kg), R$ 28,08, R$ 63,20 e 3x de R$ 61,07 no cartão.
- **Decisão do Bruno (01/12, opção A):** a Adaptogen entra pelo preço normal (R$ 317,90 e R$ 460,90; Platinum como já estava). Com o preço de campanha, o 3W cairia a R$ 40,76 por 100 g de proteína, abaixo do IsoWhey da Max, e a conclusão do artigo mudaria até o fim da campanha. A frase do Pix saiu, porque o Pix do dia é de campanha.
- **Max, mudaram:** Whey Pro 1 kg de R$ 99,90 para R$ 126,20 (agora igual ao `ListPrice`); creatina 500 g de R$ 59,90 para R$ 87,53 (sem estoque em 01/12; mantida na tabela, decisão do Bruno); creatina 1 kg de R$ 99,90 para R$ 119,90.
- **Max, iguais:** 100% Whey pote R$ 210,39 e refil R$ 196,39, Top Whey 3W + Sabor R$ 189,00, IsoWhey R$ 326,18, creatina 300 g R$ 59,90, Creapure R$ 139,89.

O que mudou no texto: o Whey Pro (R$ 33,65 por 100 g de proteína) deixou de ser o mais barato nessa conta; o menor valor é o do 100% Whey Refil (R$ 31,17), seguido do Top Whey 3W + Sabor (R$ 32,87). Mudaram a resposta rápida, o parágrafo da conta por shake (o Whey Pro segue o mais barato por shake, R$ 5,05, e por pote), "Quem escolhe o quê" (abertura e perfil da conta de proteína) e o takeIf 2. Creatina da Max: 500 g a R$ 0,18 o grama e R$ 0,88 a dose; 1 kg a R$ 0,12 e R$ 0,60. As frases de ordem da creatina seguem verdadeiras (Max abaixo da Platinum por grama de 300 g a 1 kg; no pote de 300 g, a dose da Platinum sai mais barata). O IsoWhey (R$ 41,82) segue abaixo do 3W (R$ 50,95).

Selo Creapure relido na API: só o pote de 250 g cita. Ingredientes do Whey Pro (maltodextrina, colágeno, frutose): a API não traz a lista, segue a fonte do artigo no ar.

## Job 4 (01/12/2026)

- **Arquivo e id:** `content/reviews/adaptogen-ou-max-titanium.json`, id 1630. `locale` pt, `isNew` true, `draft` false, `publishedAt` "1 de dezembro de 2026", `publishedAtISO` "2026-12-01". Pauta MX8 no frontmatter (o pedido do Job 4 chamava de MX5; o MX5 é o Hórus Elite).
- **Afiliado:** `affiliate` em lista (`["adaptogen", "max-titanium"]`), sem `coupon` no cabeçalho, como no rascunho. Os dois códigos ficam no texto e no capítulo de cada loja (CECILIA 10% OFF; MAX10EMCASACOMCECILIA até 10% OFF). Sem `cta` e sem `store`: não há link externo de loja no corpo (só os internos `/cupons/adaptogen` e `/cupons/max-titanium`). Se o Bruno quiser botão de loja no fim, é decisão de artigo de várias lojas.
- **Imagens:** capa do Job 6 (`contain`, 16:9, `landscape`). Corpo, 3 fotos, sem `href` (o plano pede foto sem link): Tasty Iso em "Adaptogen: 23 sabores"; tabela do Top Whey 3W + Sabor em "Max Titanium: quatro wheys"; tabela da Platinum 300 g em "Creatina: a conta é por grama". A seção de cada foto vem do campo `secao` de `docs/auditoria-capas/lote-20261130-max-mx5-mx8/MAPA-4-ROTAS-E-ALTS.json`.
- **Texto:** saíram as marcas de tabela ("**Tabela:**") e os marcadores "(imagens: ...)"; a legenda de cada tabela virou `caption`; o "Emphasis (sugestão)" virou `emphasis` de "Quem escolhe o quê". Nenhum número, claim ou frase novos. Preços do rascunho já com a releitura de 01/12 (Adaptogen pelo preço normal, decisão do Bruno).
- **Resposta rápida:** 50 palavras, sem R$.
- **Relacionados:** 6, todos publicados em PT (existem em `content/reviews`).
- **Pontos de interpretação:** nenhum além dos acima.

## Job 5 (01/12/2026)

Lote combinado na branch `feat/lote-0112-dp-bk-mx` (DP1, DP2, BK1 a BK3, MX5 a MX8). Mídia: as 33 imagens aprovadas no Job 6 foram copiadas com o hash conferido para `public/`, entraram no `data/media-manifest.json` (só inserções), subiram ao CDN por FTPS (GO do Bruno em 01/12: "pode concluir os jobs que faltam"), foram verificadas por HTTPS (`verified`) e entraram no mapa de entrega. Gates: `build-index`, `typecheck`, `validate:content` (sem erro; aviso do "17500" na MX5, que é nome de produto), `test-delivery-integration`, `phase5-export --check`, `npm run build` (todos os testes) e `test-review-delivery-html` passaram. A página da MX8 foi aberta no navegador (servidor local): capa, sumário, cupom e imagens pelo CDN. Status: pronto para deploy, que depende do GO do Bruno.
