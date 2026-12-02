---
titulo_provisorio: "Hórus Elite Max Titanium: 390 g, tabela nutricional e 400 mg de cafeína"
seo_title: "Hórus Elite Max Titanium: 390 g, tabela e 400 mg de cafeína"
meta_description: "Use MAX10EMCASACOMCECILIA: até 10% OFF na Max Titanium. O Hórus Elite de 390 g declara 400 mg de cafeína em 13 g de pó, na tabela do rótulo."
slug_sugerido: "horus-elite-max-titanium-e-bom"
parceiro: "[[Max-Titanium]]"
pauta_id: "MX5"
category: "guias-praticos-utilidade"
reviewKind: "guia"
type: "Guia de Produto"
anexo_tipo: "Anexo-Suplementos-Alimentos"
status: "pronto-para-deploy"
responsavel: "Claude"
proxima_acao: "deploy-com-go-do-bruno"
bloqueado_por: ""
score_autoridade: 75
score_conversao: 60
score_ponderado_total: 75
data_criacao: "2026-11-30"
i18n_cluster: null
translationKey: null
modo_i18n: "somente-pt"
idioma_fonte: "pt"
idiomas_alvo: []
status_i18n: "nao-aplicavel"
parceiro_slug: "max-titanium"
affiliate: "max-titanium"
coupon: "MAX10EMCASACOMCECILIA"
---

# Briefing de Pauta: Hórus Elite Max Titanium (MX5)

Pauta MX5 da segunda leva de 30/11/2026, com GO do Bruno em 30/11 (linha da Fila, seção "Max Titanium, segunda leva"). Os números saem da leitura de 30/11/2026 do catálogo VTEX da loja, da página do produto e das tabelas nutricionais e versos dos rótulos em imagem (lista de URLs em "Leituras no dia"). Ninguém do site usou os produtos.

**Estado da pesquisa (30/11/2026):** tabela nutricional lida nos três sabores do Hórus Elite (imagem da loja), verso lido em dois sabores (Red Explosion e Orange Nitro) e no Pink Lemonade. Para comparar, lidas as tabelas do Hórus 300 g, do Shook Uva 300 g e do TDZ Force 300 g, e o verso do Hórus 300 g. Preço de cartão da API de 30/11. Sem navegador: nenhum bloqueio.

**Achado que muda a pauta:** o Elite declara 400 mg de cafeína na porção de 13 g (dois dosadores), e o próprio rótulo sugere 2 porções de 6,5 g ao dia, que somam esses 13 g. Os 400 mg são a sugestão diária do rótulo, não uma dose por tomada. O texto tem de dizer "porção de 13 g" e "sugestão diária do rótulo", nunca "por dose". Detalhe em "Conflitos e lacunas".

**Demanda:** autocompletar de 30/11 (10 buscas lidas em `suggestqueries`, em "Leituras no dia"). O relatório colado pelo Bruno em 30/11 (Trends, SERP, anúncios e estoque) não foi relido aqui. Sinal forte na busca "horus elite" e na variação "horus elite 390g".

**Risco regulatório:** médio. O produto tem 400 mg de cafeína por porção e a ficha tem alegação de desempenho ("energia, foco e pump", "maior dose do mercado", "vasodilatação real"). Nada disso entra. Entram o rótulo, o preço de tabela e os avisos do rótulo com "A loja informa:".

---

## Busca

Consultas do autocompletar de 30/11/2026 (`https://suggestqueries.google.com/complete/search?client=firefox&hl=pt-BR&gl=br&q=...`):

- "horus elite": max titanium, pré treino, 390g, tabela nutricional, "hórus elite 390g pré treino 400mg cafeína max titanium", red explosion.
- "horus elite 390g": "pote 390g", "pré treino", "sabor frutas vermelhas" (o Elite não tem esse sabor; ver Conflitos).
- "horus elite tabela nutricional": só a própria consulta.
- "horus elite sabores": só a própria consulta.
- "horus elite é bom" (sugestões): "pré treino hórus elite é bom". Sem "é bom" no título nem como fato: responde com "o que o rótulo diz".
- "max titanium horus elite": "pré treino max titanium horus elite".
- "horus elite 400mg": "hórus elite 390g pré treino 400mg cafeína" e a versão com "max titanium".
- Sem sugestão: "horus elite cafeina", "horus elite vale a pena", "horus elite ou horus 300g".

Intenção da busca: qual o peso, quanta cafeína por porção, o que vem na tabela e qual sabor existe. A resposta existe no rótulo e no preço, e o texto responde nessa ordem.

---

## Canibalização

**Existente que toca o tema:** `content/reviews/pre-treino-max-titanium-horus-ou-egide.json` (no ar desde 29/10/2026, id 654; atualizado em 22/11/2026). Cobre Hórus, Égide e Night Train. Não cita o Elite. Seo title atual: "Pré-treino Max Titanium: Hórus, Égide ou Night Train".

**Divisão de buscas:**

| Busca | Quem responde | Motivo |
|---|---|---|
| "horus max titanium", "horus max titanium 150g/300g", "horus max titanium qual melhor" | `pre-treino-max-titanium-horus-ou-egide` (existente) | Linha 150 g e 300 g; Hórus, Égide e Night Train |
| "horus elite", "horus elite 390g", "horus elite tabela nutricional", "horus elite 400mg cafeína", "horus elite sabores" | `horus-elite-max-titanium-e-bom` (este, novo) | Produto de 390 g; a busca é pelo peso e pela tabela do Elite |
| "pré treino hórus elite é bom" | Este artigo, respondido pelo rótulo | Sem "é bom" como fato nosso |

O título novo começa por "Hórus Elite" e traz "390 g", e o título existente não usa "Elite". Não há sobreposição de título nem de tabela: o Hórus 300 g aparece aqui só como comparação de porção e cafeína, com link para o existente, sem repetir a tabela de Égide e Night Train.

**Links de ida e volta:**

- Ida (este artigo para o existente): a seção de comparação e o `relatedArticles` apontam para `/reviews/pre-treino-max-titanium-horus-ou-egide`, uma frase, sem repetir a tabela.
- Volta (existente para este): mudança pedida ao existente, para a seção 4 da Fila. Não editei a Fila nem o artigo.

**Linha de mudança para o artigo existente (item para a seção 4 da Fila, sem executar):**

> `pre-treino-max-titanium-horus-ou-egide`: (1) no bloco do Hórus, uma frase com link para `/reviews/horus-elite-max-titanium-e-bom`: "O Hórus Elite, de 390 g, tem outra cafeína: 400 mg na porção de 13 g, pelo rótulo." (2) em `relatedArticles`, incluir `{ "slug": "horus-elite-max-titanium-e-bom" }`. (3) confirmar a linha do Hórus 300 g com a tabela lida em 30/11: 150 mg em 8,4 g, sugestão de uma porção ao dia. Égide e Night Train seguem pendentes de tabela (não lidas nesta rodada).

Outro artigo: `max-titanium-ou-dux` cita o Shook. Este artigo linka a ele para o Shook, sem tabela de comparação com a Dux.

---

## O que só este artigo dá

- A cafeína do Elite por porção de 13 g, pela tabela de cada um dos três sabores (22, 22 e 20 kcal; cafeína igual, 400 mg), com a conversão do uso diário sugerido pelo rótulo: 2 porções de 6,5 g somam 13 g, que é uma porção da tabela.
- A comparação com o Hórus 300 g, o Shook e o TDZ Force, na mesma porção do rótulo e no preço de tabela do dia. Nenhum outro artigo do site põe os quatro lado a lado.
- O que o rótulo não diz: não traz limite de cafeína em miligramas, só "não exceder a recomendação diária de consumo indicada na embalagem". O texto informa isso e não inventa um limite.
- Os sabores à venda na página (Pink Lemonade, Red Explosion, Orange Nitro), com a tabela de cada sabor e a diferença de kcal e de sódio.

---

## 1. Esqueleto do artigo (para o Job 2)

*(Uma linha por capítulo. Números são do rótulo e do preço de tabela, com a data.)*

- **Resposta rápida (40 a 60 palavras):** ver "Metadados sugeridos". Diz o peso, os 400 mg por porção de 13 g, a sugestão diária do rótulo, o código e o aviso de idade.
- **Avisos do rótulo (antes dos números):** "A loja informa:" com as advertências: não é medicamento; indicado para maiores de 19 anos; não deve ser consumido por gestantes, lactantes e crianças; não exceder a recomendação diária indicada na embalagem; mantenha fora do alcance de crianças; pode conter leite, ovo e soja. Sem mg de limite, porque o rótulo não traz.
- **Como ler a porção:** 13 g (dois dosadores), cerca de 30 porções por pote, sugestão do rótulo de 2 porções de 6,5 g (1 dosador) ao dia, preferencialmente uma hora antes do exercício (texto do rótulo, com o prefixo). Preparo: 6,5 g em 150 mL de água gelada.
- **Tabela por sabor:** uma tabela com os três sabores (kcal, carboidrato, açúcares totais, açúcares adicionados com %VD, cafeína, taurina, arginina, beta-alanina, citrulina, sódio quando declarado). Açúcares adicionados: 2,6 g (5% VD) no Red, 2,5 g (5%) no Pink e 2,1 g (4%) no Orange. Os três têm proteína zero.
- **Comparação com a linha da marca:** tabela de quatro linhas (Elite, Hórus 300 g, Shook Uva 300 g, TDZ Force 300 g): porção, cafeína por porção, cafeína por 100 g, preço de tabela, preço por porção. Sem ranking e sem "melhor".
- **Preço e cupom:** preço de tabela em cada linha; conta por porção com o número de porções do rótulo; "com o código, até 10% OFF" e a conta do teto, como conta nossa.
- **Sabores à venda:** os três sabores da página, com o nome do SKU. Sem avaliação de sabor.
- **Ingredientes e alérgicos (do rótulo):** lista do verso, com o prefixo da loja.
- **Quem escolhe o quê:** quadro "Leve se / Passe se" (ver Metadados).
- **FAQ:** "Hórus Elite tem quantos mg de cafeína?"; "Hórus Elite tem 390 g?"; "Hórus Elite tem tabela nutricional por sabor?"; "Hórus Elite tem sabor de frutas vermelhas?" (não tem: resposta pelos três sabores à venda).
- **Links:** `/cupons/max-titanium` (código e página da loja); `/reviews/pre-treino-max-titanium-horus-ou-egide` (Hórus 300 g, Égide, Night Train); `/reviews/max-titanium-ou-dux` (Shook). Links de produto para a loja, sponsored.

---

## 2. Leituras no dia (30/11/2026)

**API VTEX (catálogo público, sem login, sem carrinho):**

- `https://www.maxtitanium.com.br/api/catalog_system/pub/products/search/horus-elite-390g/p` (Hórus Elite: SKUs, preço, imagens, descrição)
- `https://www.maxtitanium.com.br/api/catalog_system/pub/products/search?ft=horus` (lista da família Hórus)
- `https://www.maxtitanium.com.br/api/catalog_system/pub/products/search?ft=elite` e `?ft=horus%20elite` (busca por nome)
- `https://www.maxtitanium.com.br/api/catalog_system/pub/products/search/horus/p` (Hórus 300 g)
- `https://www.maxtitanium.com.br/api/catalog_system/pub/products/search/pre-treino-shook-rafael-brandao-300g/p` (Shook 300 g)
- `https://www.maxtitanium.com.br/api/catalog_system/pub/products/search/pre-treino-tdz-force-gabriel-zancanelli-300g/p` (TDZ Force 300 g)
- `?ft=tdz` e `?ft=shook` (nomes exatos dos produtos)

**Página do produto (HTML, sem login, sem carrinho):**

- `https://www.maxtitanium.com.br/horus-elite-390g/p` (preço de cartão e Pix, sabores, ficha, modo de preparo, alergênicos, faixa de idade)

**Imagens da loja (tabelas e versos, lidas visualmente):**

- Tabelas do Elite: `MAX-HORUS-ELITE-RED-TABELA.jpg` (id 163973), `...PINK-TABELA.jpg` (163977), `...ORANGE-TABELA.jpg` (163981).
- Versos do Elite: `...RED-VERSO1.jpg` (163971), `...RED-VERSO2.jpg` (163972), `...PINK-VERSO1.jpg` (163975), `...ORANGE-VERSO1.jpg` (163979). O `...PINK-VERSO2.jpg` (163976) foi baixado e não lido.
- Hórus 300 g Amora: tabela `https://lojamaxtitanium.vteximg.com.br/arquivos/ids/167761/Horus-Amora-300g-Tabela-Nutricional.png`; verso `https://lojamaxtitanium.vteximg.com.br/arquivos/ids/160159/Horus-Amora---Lado-02.png`.
- Shook Uva 300 g: tabela `https://lojamaxtitanium.vteximg.com.br/arquivos/ids/168605/shook-brandao-300g-uva-Tabela-Nutricional.jpg`.
- TDZ Force 300 g Purple Lemonade: tabela `https://lojamaxtitanium.vteximg.com.br/arquivos/ids/168603/TDZ-Force-Zanca-300g-Puple-Lemonade-Tabela-Nutricional.jpg`.

**Autocompletar (`suggestqueries`, 30/11/2026):** 10 consultas: "horus elite", "horus elite 390g", "horus elite tabela nutricional", "horus elite cafeina", "horus elite sabores", "horus elite vale a pena", "horus elite é bom", "horus elite ou horus 300g", "horus elite 400mg", "max titanium horus elite".

**Total:** 9 chamadas de API (contando as buscas por nome), 1 página HTML, 11 imagens lidas e 10 consultas de autocompletar.

---

## 3. Metadados sugeridos

**Título (`titulo_provisorio`):** "Hórus Elite Max Titanium: 390 g, tabela nutricional e 400 mg de cafeína no rótulo".

**`seo_title`:** "Hórus Elite Max Titanium: 390 g, tabela e 400 mg de cafeína" (59 caracteres; limite de 60).

**`metaDescription` (snippet):** "Use MAX10EMCASACOMCECILIA: até 10% OFF na Max Titanium. O Hórus Elite de 390 g declara 400 mg de cafeína por porção de 13 g, na tabela do rótulo."
- Contagem: 145 caracteres (limite 155). Código termina no caractere 25 (limite 100). Primeira frase traz o código e "até 10% OFF". Sem data com dia, sem R$, sem "Cupom Max Titanium" no início.

**`description` (subtítulo):** "Pela tabela do rótulo, o Hórus Elite tem 400 mg de cafeína em cada porção de 13 g, e o Hórus 300 g, 150 mg em 8,4 g. Veja a porção, o preço por porção e os avisos da loja."
- Contagem: 171 caracteres (faixa de 150 a 180).

**Resposta rápida (40 a 60 palavras):** "O Hórus Elite da Max Titanium tem 390 g e declara 400 mg de cafeína em cada porção de 13 g, que é a sugestão diária do rótulo. O Hórus 300 g declara 150 mg em 8,4 g, também uma porção por dia. Código MAX10EMCASACOMCECILIA: até 10% OFF. A loja informa: indicado para maiores de 19 anos."
- Contagem de palavras: confirmar no Job 2 com o mesmo critério (texto acima tem 57 palavras, com o código contado como uma palavra). Sem R$, sem "é bom".

**Quadro `decision` (leve se / passe se, 1 a 3 frases cada, sem R$, sem markdown):**

- `takeIf`: "Leve o Hórus Elite se a cafeína por porção é o critério: 400 mg na porção de 13 g, contra 150 mg na de 8,4 g do Hórus 300 g, pelas tabelas de cada um." / "Leve o Hórus 300 g se você quer a porção menor e a cafeína de 150 mg na sugestão diária do rótulo."
- `skipIf`: "Passe no Elite se você quer menos cafeína por porção: são 400 mg, contra 150 mg do Hórus 300 g." / "Passe no Hórus 300 g se você quer o pote com cerca de 36 porções e um preço por porção menor, pelo preço de tabela do dia."

**Categoria e tipo:** `category` guias-praticos-utilidade, `reviewKind` guia (classe editorial pelo guia de Guias & Análises; não é review de produto, pois não há uso nosso). `type` sugerido: "Guia de Produto". Se o Bruno preferir a família de "Guia de Escolha" do MX2 e do pré-treino existente, troca em um campo.

**Imagem:** a capa é do Job 6 (não nesta pauta). Fonte sugerida para foto de produto: frente do pote Elite, `https://lojamaxtitanium.vteximg.com.br/arquivos/ids/163970/MAX-HORUS-ELITE-RED-FRENTE.jpg` (loja, 30/11/2026). Sem foto de pessoa em uso.

**Pontuação ponderada (estimativa):**

| Critério | Peso | Nota | Justificativa |
|---|---|---|---|
| Dor / dúvida real | 25 | 18 | "horus elite" com 10 sugestões e "400mg cafeína" no autocompletar |
| Demanda | 20 | 12 | Sinal do autocompletar; sem GSC nem Bing nesta rodada; relatório não relido |
| Valor exclusivo | 20 | 17 | Tabela por sabor, porção, preço por porção e comparação com a linha |
| Necessidade de visita | 15 | 13 | Porção e sugestão diária do rótulo mudam a conta |
| Contribuição para cluster | 10 | 8 | Liga o Elite ao Hórus 300 g existente e ao Dux (Shook) |
| Viabilidade | 10 | 7 | Dados lidos; alegação de desempenho na ficha exige corte |
| **Total** | **100** | **75** | |

---

## 4. Matriz de Claims & Afirmações Planejadas

> *Regra: sem "é bom", sem efeito, sem alegação da ficha. Todo número com fonte exata.*

Abreviações de fonte: T-R, T-P, T-O = tabelas do Elite (Red, Pink, Orange); V-R1 e V-R2 = versos do Elite Red; V-O1 = verso Orange; V-P1 = verso Pink; VTEX = API de 30/11.

| Afirmação planejada no artigo | Rótulo no texto | Tipo de dado | Fonte exata | Localização | Data consulta | Pode publicar? |
|---|---|---|---|---|---|---|
| Hórus Elite de 390 g | Nome do produto na loja | Fato do catálogo | VTEX `productName` e SKU | Nome | 30/11 | [x] Sim |
| Porção de 13 g (2 dosadores), cerca de 30 porções | A loja informa: | Fato do rótulo | T-R, T-P, T-O | Topo da tabela | 30/11 | [x] Sim |
| 400 mg de cafeína por porção de 13 g, nos três sabores | A loja informa: | Fato do rótulo | T-R, T-P, T-O | Linha Cafeína | 30/11 | [x] Sim, com "porção" e "sugestão diária do rótulo"; não "por dose" |
| 200 mg por 6,5 g (1 dosador) | Conta nossa: | Conta (metade da porção) | T-R e V-R1 (6,5 g, 1 dosador raso) | Conta | 30/11 | [x] Só como conta, sem chamar de dose |
| Sugestão: 2 porções de 6,5 g (1 dosador) ao dia, preferencialmente uma hora antes do exercício | A loja informa: | Uso do rótulo | V-R1, V-O1, V-P1 | Sugestão de uso | 30/11 | [x] Sim, com o prefixo |
| Modo de preparo: 6,5 g em 150 mL de água gelada | A loja informa: | Modo de preparo | V-R1 | Modo de preparo | 30/11 | [x] Sim |
| Taurina, arginina e beta-alanina: 2.000 mg cada por porção; citrulina 4 mg | A loja informa: | Fato do rótulo | T-R, T-P, T-O | Linhas do rótulo | 30/11 | [x] Sim |
| Kcal por porção: 22 (Red), 22 (Pink), 20 (Orange) | A loja informa: | Fato do rótulo | T-R, T-P, T-O | Linha kcal | 30/11 | [x] Sim, por sabor |
| Açúcares adicionados: 2,6 g (Red), 2,5 g (Pink), 2,1 g (Orange) | A loja informa: | Fato do rótulo | T-R, T-P, T-O | Linha açúcares adicionados | 30/11 | [x] Sim, por sabor, sem juízo de saúde |
| Sódio: 6 mg no Orange; os outros dois não declaram quantidade significativa | A loja informa: | Fato do rótulo | T-O; T-R e T-P (nota "não contém quantidades significativas de... sódio") | Nota | 30/11 | [x] Sim |
| Não é medicamento; não exceder a recomendação diária indicada na embalagem; mantenha fora do alcance de crianças | A loja informa: | Advertência do rótulo | V-R1, V-O1, V-P1 | Caixa de advertências | 30/11 | [x] Sim |
| Não deve ser consumido por gestantes, lactantes e crianças | A loja informa: | Advertência do rótulo | V-R1, V-O1, V-P1 | Caixa de advertências | 30/11 | [x] Sim |
| Indicado para maiores de 19 anos | A loja informa: | Advertência do rótulo | V-R1, V-O1, V-P1 (e a página: "Indicado para atletas maiores de 19 anos") | Texto do rótulo | 30/11 | [x] Sim, com a frase do rótulo ("Indicado para maiores de 19 anos") |
| Contém citrulina | A loja informa: | Advertência do rótulo | V-R1, V-O1, V-P1 | Caixa de advertências | 30/11 | [x] Sim |
| Pode conter leite, ovo e soja | A loja informa: | Alergênico do rótulo | V-R1, V-O1, V-P1 | "Alérgicos" | 30/11 | [x] Sim |
| O rótulo não traz limite de cafeína em miligramas | Conta/observação sobre o rótulo | Fato sobre o rótulo | V-R1, V-O1, V-P1 (não há mg de limite) | Verso | 30/11 | [x] Sim, dito assim |
| Hórus 300 g: 150 mg em 8,4 g (1 e ½ dosador), cerca de 36 porções | A loja informa: | Fato do rótulo | Tabela Hórus Amora (vteximg 167761) | Topo da tabela | 30/11 | [x] Sim (confirma a ficha VTEX de 28/10) |
| Hórus 300 g: sugestão de uma porção ao dia | A loja informa: | Uso do rótulo | Verso Hórus Amora (vteximg 160159) | Sugestão de uso | 30/11 | [x] Sim |
| Shook Uva 300 g: 200 mg em 8 g, cerca de 38 porções | A loja informa: | Fato do rótulo | Tabela Shook Uva (vteximg 168605) | Topo da tabela | 30/11 | [x] Sim (uso sugerido não lido) |
| TDZ Force Purple Lemonade 300 g: 200 mg em 8 g, cerca de 38 porções | A loja informa: | Fato do rótulo | Tabela TDZ (vteximg 168603) | Topo da tabela | 30/11 | [x] Sim (uso sugerido não lido) |
| Preço do Elite: R$ 136,74 (cartão, preço de tabela) | Preço de tabela | Preço | VTEX `Price` e página (cartão) | Card do produto | 30/11 | [x] Sim, sem riscado |
| Preço do Hórus 300 g: R$ 88,89; Shook e TDZ: R$ 109,89 | Preço de tabela | Preço | VTEX `Price` | Card | 30/11 | [x] Sim, sem riscado; o preço "de" (lista) não entra |
| Preço por porção: Elite R$ 4,56 (30 porções); Hórus 300 g R$ 2,47 (36); Shook e TDZ R$ 2,89 (38) | Conta nossa: | Preço + conta | VTEX `Price` e porções do rótulo | Conta | 30/11 | [x] Com a porção escrita |
| Cafeína por 100 g: Elite 3.077 mg; Hórus 300 g 1.786 mg; Shook e TDZ 2.500 mg | Conta nossa: | Conta | Rótulo (mg por porção ÷ g por porção) | Conta | 30/11 | [x] Com a porção escrita |
| Preço por 100 g: Elite R$ 35,06; Hórus 300 g R$ 29,63; Shook e TDZ R$ 36,63 | Conta nossa: | Conta | VTEX `Price` ÷ gramas do pote | Conta | 30/11 | [x] Com a data |
| Cupom: até 10% OFF. Conta do teto: Elite R$ 123,07; Hórus 300 g R$ 80,00 | Conta nossa: | Condição + conta | Dossiê (14/10) e `couponsData.ts` | Teto, não promessa | 30/11 | [x] "até 10% OFF", sem "varia por produto" nem percentual menor |
| Sabores à venda: Pink Lemonade, Red Explosion, Orange Nitro | A loja informa: | Catálogo | VTEX SKUs e página ("Sabor 1") | Seletor de sabor | 30/11 | [x] Sim |
| Ingredientes do rótulo (isomaltulose, beta-alanina, taurina, L-arginina, cafeína, alga chondrus crispus, citrulina) | A loja informa: | Ingredientes | V-R1 e V-O1 | Ingredientes | 30/11 | [x] Sim |
| "Pink Boost" como sabor | — | Erro da ficha | Descrição da página (VTEX) | Texto de venda | 30/11 | [ ] Não (ver Conflitos) |
| "Energia, foco e pump"; "diminuir fadiga"; "vasodilatação real"; "aumento do foco"; "desempenho de exercícios" | — | Alegação de desempenho | Ficha e verso | Texto de venda | — | [ ] Não |
| "Maior dose do mercado"; "o pré-treino mais potente da Max" | — | Juízo comparativo | Ficha | Texto de venda | — | [ ] Não |
| "É bom", "vale a pena", "o melhor" | — | Juízo nosso | — | — | — | [ ] Não |
| "Café e outros produtos com cafeína somam ao total" | Aviso nosso (sem fonte no rótulo) | Aviso | — | Bloco de avisos | — | [x] Aprovado pelo Bruno em 30/11, marcado como aviso nosso |
| Estoque: "três sabores em estoque" | — | Disponibilidade | VTEX (`AvailableQuantity` 99999 = sem controle) | — | 30/11 | [ ] Não citar número nem garantia; só "à venda na página no dia" |
| Pix com 5% OFF e preço de R$ 132,64 à vista | — | Condição de pagamento | Página (30/11) | — | 30/11 | [ ] Não no texto (pergunta 3) |
| Limite de cafeína da EFSA ou outra referência | — | Referência externa | Não lida | — | — | [ ] Não |

---

## 5. Perguntas para o Bruno

1. **"Por dose" ou "porção de 13 g":** o rótulo põe os 400 mg na porção de 13 g (dois dosadores), e a sugestão diária do rótulo é 2 porções de 6,5 g, que somam 13 g. **Recomendação:** escrever "400 mg por porção de 13 g, a sugestão diária do rótulo" e nunca "por dose". Aceita?
2. **Aviso de soma com café e outros produtos:** não está no rótulo (é aviso nosso). **Recomendação:** incluir uma frase no bloco de avisos, marcada como aviso nosso: "Café e outros produtos com cafeína somam ao total." Aceita, ou não entra?
3. **Pix:** a página mostra R$ 132,64 à vista no Pix e R$ 136,74 no cartão. **Recomendação:** conta só com o preço de tabela (R$ 136,74), como a regra manda, e o Pix fora do texto. Aceita?
4. **Sabor "Pink Boost":** a descrição da página diz "Pink Boost"; o seletor e o SKU dizem "Pink Lemonade". **Recomendação:** usar o nome do SKU (Pink Lemonade) e não citar "Pink Boost". Aceita?
5. **Shook e TDZ sem uso sugerido:** as tabelas foram lidas; o verso (uso e advertências) não. **Recomendação:** publicar só porção, cafeína e preço desses dois, e o uso diário só depois de ler o verso (pendência abaixo). Ou ler agora?
6. **Slug com "e-bom":** o slug da pauta é `horus-elite-max-titanium-e-bom`, e a busca "é bom" aparece no autocompletar. **Recomendação:** manter o slug da pauta; o título, o snippet e o texto não dizem "é bom". Aceita?

---

## 6. Conflitos e lacunas

- **"400 mg por dose" (pauta e relatório) x rótulo:** o rótulo põe 400 mg na porção de 13 g, e a sugestão diária é essa porção. A cafeína por tomada de 6,5 g, pela conta, é 200 mg, mas o rótulo não diz isso. Tratado no texto: "porção de 13 g" e "sugestão diária do rótulo".
- **Descrição da página x SKUs:** a descrição diz "Red Explosion e Pink Boost"; o seletor e a API dizem Pink Lemonade, Red Explosion e Orange Nitro. Usar os SKUs. Vale avisar a loja (fora do escopo do artigo).
- **Ingredientes da página:** a lista de ingredientes aparece com o título "Frutas Vermelhas:" antes da lista do Red Explosion. O rótulo do Red não diz "frutas vermelhas". Não usar esse título como nome de sabor.
- **Sabor "frutas vermelhas" na busca:** o autocompletar sugere "horus elite pote 390g sabor frutas vermelhas". O Elite não tem esse sabor no catálogo lido. O Hórus 300 g tem, com a disponibilidade do dia. O FAQ responde pelos três sabores do Elite.
- **Tabelas por sabor diferem:** kcal (22, 22, 20), açúcares (2,6; 2,5; 2,1) e sódio (só no Orange). Não fazer média; mostrar por sabor.
- **Sem limite em mg no rótulo:** só a frase "não exceder a recomendação diária indicada na embalagem". Não citar referência de limite: a EFSA não foi lida nesta rodada.
- **Preço de tabela x Pix:** o cartão é R$ 136,74; o Pix é R$ 132,64. Conta feita só com o de tabela.
- **Lista x venda:** o Hórus 300 g tem preço de lista de R$ 115,70 no VTEX. Não mostrar, por regra.
- **Estoque:** o Elite aparece com `AvailableQuantity` 99999 (sem controle de estoque), que não é quantidade. Não citar número. O Hórus 300 g tem o sabor Frutas Vermelhas com disponibilidade zero no dia (sem número no texto).
- **Pendência de leitura:** uso sugerido e advertências do Shook Uva 300 g e do TDZ Force 300 g (versos não lidos). Ler antes de publicar qualquer uso desses dois.
- **Pendência de leitura do Pink:** o verso 2 do Pink foi baixado e não lido (os textos do verso 1 do Pink batem com o Red e o Orange).
- **Pendência no artigo existente (fora deste briefing):** Égide e Night Train seguem sem tabela lida. O Hórus 300 g agora tem tabela lida (150 mg em 8,4 g), o que fecha uma pendência de `pre-treino-max-titanium-horus-ou-egide-fatos-2810.md`.
- **Relatório de 30/11 não relido:** Trends, SERP e anúncios são do relatório. Não entram como fato neste briefing.
- **Dossiê da Max:** a seção de alertas fala de proteína por dose e do Zero Lactose do Mass; nada desta pauta muda essas notas.

---

# Rascunho (Job 2, 30/11/2026)

> Status: revisado (Job 3, 30/11), segue para o Job 6. Todo preço marcado com [RELER 01/12] vem da leitura de 30/11, último dia da Black Friday, e é provisório. Perguntas 1 a 6 do briefing respondidas pelo Bruno em 30/11 e aplicadas abaixo.

## Metadados

- **slug:** `horus-elite-max-titanium-e-bom`
- **title:** Hórus Elite Max Titanium: 390 g, tabela nutricional e 400 mg de cafeína
- **seoTitle:** Hórus Elite Max Titanium: 390 g, tabela e 400 mg de cafeína (59 caracteres)
- **metaDescription:** Use MAX10EMCASACOMCECILIA: até 10% OFF na Max Titanium. O Hórus Elite de 390 g declara 400 mg de cafeína em 13 g de pó, na tabela do rótulo. (140 caracteres; o código termina no caractere 25)
- **description:** O Hórus Elite declara 400 mg de cafeína em 13 g de pó, e o Hórus 300 g, 150 mg em 8,4 g. Veja a tabela de cada sabor, o preço por porção e os avisos do rótulo. (159 caracteres)
- **category:** guias-praticos-utilidade | **reviewKind:** guia | **type:** Guia de Produto
- **affiliate:** max-titanium | **coupon:** MAX10EMCASACOMCECILIA | **translationKey:** vazio (só PT)
- **editorialNote:** Não usamos os produtos. Podemos receber comissão pelo cupom MAX10EMCASACOMCECILIA.

---

## Resposta rápida

O Hórus Elite da Max Titanium declara 400 mg de cafeína em 13 g de pó, o que corresponde a dois dosadores de 6,5 g, a quantidade diária indicada no rótulo. O Hórus de 300 g declara 150 mg em 8,4 g. O código MAX10EMCASACOMCECILIA dá até 10% OFF. O rótulo indica o Elite para maiores de 19 anos.

*(59 palavras, 4 frases, sem link, sem negrito, sem R$.)*

---

## Avisos do rótulo antes dos números

O Hórus Elite é pré-treino para adulto: o verso do pote traz "indicado para maiores de 19 anos" e diz que gestantes, lactantes e crianças não devem consumir. A loja informa: "este produto não é um medicamento"; "não exceder a recomendação diária de consumo indicada na embalagem"; "mantenha fora do alcance de crianças"; "contém citrulina"; "este produto não deve ser consumido por gestantes, lactantes e crianças"; e, em alérgicos, "pode conter leite, ovo e soja". Os três sabores trazem os mesmos avisos.

O verso não dá um limite de cafeína em miligramas: manda só não passar da recomendação diária da embalagem, que são os 400 mg do capítulo seguinte. Dúvida sobre cafeína ou sobre o seu caso é pergunta para médico ou nutricionista, antes da compra.

O próximo aviso é nosso e não está no rótulo. Café e outros produtos com cafeína somam ao total.

---

## 13 g de pó: o que são os 400 mg

A tabela do Hórus Elite declara 400 mg de cafeína em 13 g de pó. Essa quantidade corresponde a dois dosadores de 6,5 g, que juntos somam a quantidade diária indicada no rótulo: o verso sugere 2 dosadores de 6,5 g ao dia, preferencialmente uma hora antes do exercício. A tabela indica cerca de 30 porções de 13 g por pote, e o preparo indicado é 6,5 g (1 dosador raso) em 150 mL de água gelada.

Conta nossa: cada dosador de 6,5 g tem metade, 200 mg de cafeína e 1.000 mg de taurina, de arginina e de beta-alanina.

O verso avisa que a quantidade que cabe no dosador varia com a densidade do pó.

---

## Tabela nutricional por sabor

A cafeína é a mesma nos três sabores; o que muda é caloria, açúcar e sódio. A tabela abaixo é a de cada sabor, para 13 g de pó.

**Tabela (comparisonTable):** Item (por 13 g) | Pink Lemonade | Red Explosion | Orange Nitro

| Item (por 13 g) | Pink Lemonade | Red Explosion | Orange Nitro |
|---|---|---|---|
| Valor energético | 22 kcal | 22 kcal | 20 kcal |
| Carboidratos | 5,4 g | 5,5 g | 4,9 g |
| Açúcares totais | 2,5 g | 2,6 g | 2,1 g |
| Açúcares adicionados (%VD) | 2,5 g (5%) | 2,6 g (5%) | 2,1 g (4%) |
| Proteínas | 0 g | 0 g | 0 g |
| Cafeína | 400 mg | 400 mg | 400 mg |
| Taurina | 2.000 mg | 2.000 mg | 2.000 mg |
| Arginina | 2.000 mg | 2.000 mg | 2.000 mg |
| Beta-alanina | 2.000 mg | 2.000 mg | 2.000 mg |
| L-citrulinilarginina | 4 mg | 4 mg | 4 mg |
| Sódio | sem quantidade significativa | sem quantidade significativa | 6 mg |

*Caption:* Tabela nutricional de cada sabor do Hórus Elite 390 g, para 13 g de pó (2 dosadores), como está no rótulo.

Para quem confere açúcar, o Red Explosion tem a maior linha e o Orange Nitro a menor, com décimos de grama de diferença; só o Orange declara sódio. A nota de rodapé da mesma tabela diz que o produto não tem quantidade significativa de açúcares, embora a linha traga o número: confira a embalagem que chegar. Esses três são os sabores à venda na página do produto.

**Imagens (corpo):** frente do pote Red Explosion, com o link do produto, e a tabela do Red (Plano de imagens, itens 1 e 2).

---

## Ingredientes: o que o verso lista

O Elite leva sucralose e corante artificial, e é por esta lista que confere quem evita os dois. O verso traz isomaltulose, beta-alanina, taurina, L-arginina, cafeína, alga Chondrus crispus invernal, aromatizantes, ácido cítrico, ácido málico, estearato de magnésio e sucralose, mais um corante que muda com o sabor: no Red Explosion, o vermelho allura AC. O rótulo diz "não contém glúten".

---

## Elite, Hórus 300 g, Shook e TDZ Force: porção e cafeína

Para comparar cafeína entre potes, olhe a porção de cada um: ela não é do mesmo tamanho. A tabela põe o Elite ao lado de três pré-treinos com cafeína da Max.

**Tabela (comparisonTable):**

| Produto | Porção da tabela | Porções por pote | Cafeína por porção | Cafeína por 100 g de pó | Sugestão diária do verso |
|---|---|---|---|---|---|
| [Hórus Elite 390 g](https://www.maxtitanium.com.br/horus-elite-390g/p) | 13 g (2 dosadores) | cerca de 30 | 400 mg | 3.077 mg | 2 dosadores de 6,5 g |
| [Hórus 300 g](https://www.maxtitanium.com.br/horus/p) | 8,4 g (1 dosador e meio) | cerca de 36 | 150 mg | 1.786 mg | 1 porção de 8,4 g |
| [Shook 300 g](https://www.maxtitanium.com.br/pre-treino-shook-rafael-brandao-300g/p) | 8 g (1 dosador) | cerca de 38 | 200 mg | 2.500 mg | 1 porção de 8 g |
| [TDZ Force 300 g](https://www.maxtitanium.com.br/pre-treino-tdz-force-gabriel-zancanelli-300g/p) | 8 g (1 dosador) | cerca de 38 | 200 mg | 2.500 mg | 1 porção de 8 g |

*Caption:* Tabela nutricional e verso de cada pote (Hórus 300 g, sabor Amora; Shook, sabor Uva; TDZ Force, Purple Lemonade). Cafeína por 100 g: mg da tabela dividido pelos gramas da porção, vezes 100.

O Elite tem a maior cafeína por porção por dois motivos: a porção dele é a maior e o pó é o mais concentrado dos quatro. Por 100 g, que é a medida que compara pó com pó, a distância para o Hórus de 300 g cai de mais de duas vezes e meia para menos do dobro.

Shook e TDZ Force têm a mesma tabela; só os carboidratos mudam com o sabor, 2,4 g no Shook Uva e 2,6 g no TDZ Force Purple Lemonade. Os versos dos dois sugerem uma porção ao dia, uma hora antes do exercício, em 300 mL de água gelada, e repetem os avisos do Elite, a idade mínima de 19 anos inclusive.

Égide e Night Train, também da Max, estão em [Pré-treino Max Titanium: Hórus, Égide ou Night Train](/reviews/pre-treino-max-titanium-horus-ou-egide), e o Shook aparece também em [Max Titanium ou Dux](/reviews/max-titanium-ou-dux).

**Imagens (corpo):** frentes dos potes Hórus 300 g, Shook Uva e TDZ Force, cada uma com o link do produto (Plano de imagens, itens 3 a 5).

---

## Preço por pote, por porção e por 100 g

O Elite é o pote mais caro e também o de maior porção, então o preço por porção e o preço por 100 g contam histórias diferentes. A conta é a mesma da cafeína: preço do pote no cartão dividido pelas porções da tabela, e pelos gramas do pote.

**Tabela (comparisonTable):**

| Produto | Preço do pote | Por porção | Por 100 g de pó |
|---|---|---|---|
| Hórus Elite 390 g | R$ 136,74 | R$ 4,56 (30 porções de 13 g) | R$ 35,06 |
| Hórus 300 g | R$ 88,89 | R$ 2,47 (36 porções de 8,4 g) | R$ 29,63 |
| Shook 300 g | R$ 109,89 | R$ 2,89 (38 porções de 8 g) | R$ 36,63 |
| TDZ Force 300 g | R$ 109,89 | R$ 2,89 (38 porções de 8 g) | R$ 36,63 |

*Caption:* Preço no cartão, 01/12, sem frete. Preço por porção: preço do pote dividido pelas porções da tabela.

Por porção, o Elite fica no topo; por 100 g de pó, fica entre o Hórus de 300 g e o par Shook e TDZ Force. O Hórus de 300 g é o mais barato nas três medidas: pote, porção e 100 g.

O código MAX10EMCASACOMCECILIA dá até 10% OFF no site da Max Titanium, em todas as formas de pagamento. Ele vai no campo "Cupom de Desconto" do carrinho, e as regras estão na [página do cupom Max Titanium](/cupons/max-titanium). Pela nossa conta, feita sobre o preço do pote: com os 10% cheios, o Elite iria a R$ 123,07 e o Hórus de 300 g a R$ 80,00.

---

## Qual escolher

A escolha é de perfil: mais cafeína por porção, menor porção com menor preço, ou o meio-termo de 8 g.

- **Mais cafeína por porção:** Hórus Elite, com os 400 mg em dois dosadores. Só para maiores de 19 anos, depois de ler os avisos do início.
- **Menor preço por porção:** Hórus de 300 g, que também é o de menor cafeína por porção entre os quatro.
- **Meio-termo de cafeína:** Shook ou TDZ Force, na porção de um dosador. Entre os dois muda o sabor.
- **Entre os sabores do Elite:** o Orange Nitro tem a menor linha de calorias e de açúcares, e é o único que declara sódio.

A diferença objetiva entre os dois Hórus: o Elite declara 400 mg em 13 g de pó, e o Hórus de 300 g, 150 mg em 8,4 g; o Elite custa mais por pote, por porção e por 100 g.

**Cartão de destaque (`emphasis`):** Antes de comparar potes, olhe a quantidade de pó: os 400 mg do Elite são 13 g de pó, dois dosadores de 6,5 g, a quantidade diária indicada no rótulo, e não a cafeína de um dosador.

**Links (sponsored, loja):** "Ver o Hórus Elite na Max Titanium" para `https://www.maxtitanium.com.br/horus-elite-390g/p`.

---

## Perguntas frequentes

- Qual é o cupom da Max Titanium? É o MAX10EMCASACOMCECILIA, com até 10% OFF, em todas as formas de pagamento; as regras estão no capítulo de preço.
- Hórus Elite tem quantos mg de cafeína? A tabela declara 400 mg em 13 g de pó, nos três sabores; são dois dosadores de 6,5 g, a quantidade diária indicada no rótulo. A tabela por sabor está acima.
- Hórus Elite tem 390 g? Sim: o pote é de 390 g, e a tabela indica cerca de 30 porções de 13 g de pó.
- Hórus Elite tem tabela nutricional por sabor? Tem: Pink Lemonade, Red Explosion e Orange Nitro. A cafeína é igual nos três, e mudam calorias, açúcares e sódio.
- Hórus Elite tem sabor de frutas vermelhas? Não: os sabores do Elite são Pink Lemonade, Red Explosion e Orange Nitro. Frutas vermelhas é um sabor do Hórus de 300 g.

---

## Quadro Leve se / Passe se (`decision`)

- **takeIf:**
  - "Leve o Hórus Elite se a cafeína por porção da tabela decide e você tem mais de 19 anos: são 400 mg em 13 g de pó, contra 150 mg em 8,4 g no Hórus de 300 g."
  - "Leve o Hórus de 300 g se você quer a menor porção e o menor preço por porção entre os quatro, pelo preço do cartão."
- **skipIf:**
  - "Passe no Elite se você quer menos cafeína por porção ou o menor preço por porção: o Hórus de 300 g tem menos cafeína e custa menos por porção."
  - "Passe no Elite se você tem menos de 19 anos, está grávida ou amamentando: o rótulo indica o pote para maiores de 19 anos e diz que não deve ser consumido por gestantes, lactantes e crianças."

---

## relatedArticles sugeridos

- `pre-treino-max-titanium-horus-ou-egide` (ida e volta: ver linha de volta abaixo)
- `max-titanium-ou-dux`
- `whey-max-titanium-qual-escolher`
- `cupom-max-titanium-como-usar`

**Sugestão de volta (não editei o outro artigo):** em `pre-treino-max-titanium-horus-ou-egide`, uma frase no bloco do Hórus com link para `/reviews/horus-elite-max-titanium-e-bom` e `{ "slug": "horus-elite-max-titanium-e-bom" }` em `relatedArticles`. O artigo existente já fala do Elite (tabela de 13 g, preparo de 6,5 g, avisos e preço com "R$ 4,56 por 13 g"): o Job 3 deve conferir que os dois não se contradizem, sobretudo no vocabulário ("dose" no existente, "porção" e "dosador" aqui) e nos preços.

---

## Plano de imagens

Piso: ao menos 1 imagem no corpo além da capa. Este plano traz 6. A capa é do Job 6 (modelo de guia, painel verde; foto de produto da loja, sem pessoa em uso).

| # | Seção | O que mostra | Origem | Alt sugerido | Legenda sugerida | Link |
|---|---|---|---|---|---|---|
| 1 | Tabela por sabor | Frente do pote Hórus Elite Red Explosion | Foto oficial da loja, `MAX-HORUS-ELITE-RED-FRENTE.jpg` (id 163970) | Pote do pré-treino Hórus Elite 390 g da Max Titanium, sabor Red Explosion | Foto oficial da Max Titanium: Hórus Elite 390 g, Red Explosion. | `href` da página do produto |
| 2 | Tabela por sabor | Tabela nutricional do Red Explosion (13 g, 400 mg de cafeína) | Imagem da loja, `...RED-TABELA.jpg` (id 163973) | Tabela nutricional do Hórus Elite Red Explosion: porção de 13 g, cerca de 30 porções, 22 kcal, 400 mg de cafeína, 2.000 mg de taurina, de arginina e de beta-alanina | Tabela nutricional do Hórus Elite, sabor Red Explosion. | sem link |
| 3 | Comparação | Frente do Hórus 300 g (Amora) | Foto oficial, `Horus-Amora---Frente.png` (id 160157) | Pote do pré-treino Hórus 300 g da Max Titanium, sabor Amora | Hórus 300 g, sabor Amora. | `href` do Hórus 300 g |
| 4 | Comparação | Frente do Shook Uva 300 g | Foto oficial, `Shook-Uva---Frente.png` (id 160272) | Pote do pré-treino Shook 300 g da Max Titanium, sabor Uva | Shook 300 g, sabor Uva. | `href` do Shook |
| 5 | Comparação | Frente do TDZ Force 300 g | Foto oficial, `TDZ-Force-Zanca---Frente.png` (id 160260) | Pote do pré-treino TDZ Force 300 g da Max Titanium, sabor Purple Lemonade | TDZ Force 300 g, Purple Lemonade. | `href` do TDZ Force |
| 6 | (opcional, Job 6) | Quadro comparativo feito por nós: porção, cafeína por porção e por 100 g | Montagem nossa a partir da tabela do capítulo | Quadro com a porção e a cafeína do Hórus Elite, do Hórus 300 g, do Shook e do TDZ Force | Cafeína por porção e por 100 g de pó, pelas tabelas dos rótulos. | sem link |

Mídia: seguir o `GUIA-MIDIA-EDITORIAL.md` no Job 6 (comprimir, original preservado, inventário com `--merge --stdout`, só entradas novas no manifesto). Nenhuma foto da Cecília nem de uso: ninguém do site usou os produtos.

---

## Matriz de claims

| Afirmação no texto | Tipo | Fonte exata | Trecho | Data | Status |
|---|---|---|---|---|---|
| Hórus Elite de 390 g | Catálogo | API VTEX `search/horus-elite-390g/p`, `productName` | "Hórus Elite 390g Pré-Treino 400mg Cafeína" | 30/11 | [x] |
| Porção de 13 g (2 dosadores), cerca de 30 porções | Rótulo | Tabelas Red, Pink, Orange (163973, 163977, 163981) | "Porção: 13 g (2 dosadores)"; "Cerca de 30" | 30/11 | [x] |
| 400 mg de cafeína em 13 g de pó, nos 3 sabores | Rótulo | As 3 tabelas | Linha Cafeína | 30/11 | [x] sem "por dose" |
| 13 g de pó = 2 dosadores de 6,5 g = quantidade diária indicada no rótulo | Conta nossa sobre o rótulo | Tabela Red x verso Red | "Porção: 13 g (2 dosadores)"; "consumir 2 porções de 6,5g (1 dosador) ao dia" | 30/11 | [x] o texto não usa "porção" para o dosador |
| Sugestão diária: 2 porções de 6,5 g (1 dosador), uma hora antes do exercício | Rótulo (verso) | Verso Red (163971) e versos Pink e Orange | "SUGESTÃO DE USO: Consumir 2 porções de 6,5g (1 dosador) ao dia, preferencialmente uma hora antes do exercício." | 30/11 | [x] citado com o prefixo |
| Preparo: 6,5 g (1 dosador raso) em 150 mL de água gelada; dosador varia com a densidade | Rótulo (verso) | Verso Red | "MODO DE PREPARO" e nota do asterisco | 30/11 | [x] |
| 200 mg de cafeína e 1.000 mg de taurina, arginina e beta-alanina por dosador de 6,5 g | Conta nossa | Metade da tabela de 13 g | 400/2; 2.000/2 | 30/11 | [x] conta, sem chamar de dose |
| Kcal 22/22/20; carboidratos 5,4/5,5/4,9; açúcares totais 2,5/2,6/2,1; adicionados 2,5 (5%)/2,6 (5%)/2,1 (4%); proteína 0 | Rótulo | Tabelas Pink, Red, Orange | Linhas da tabela | 30/11 | [x] por sabor |
| Taurina 2.000, arginina 2.000, beta-alanina 2.000, L-citrulinilarginina 4 mg | Rótulo | As 3 tabelas | Linhas da tabela | 30/11 | [x] |
| Sódio: 6 mg no Orange; Red e Pink sem quantidade significativa | Rótulo | Tabela Orange; notas de rodapé de Red e Pink | "Não contém quantidades significativas de ... sódio" | 30/11 | [x] |
| Indicado para maiores de 19 anos; não é medicamento; não exceder a recomendação diária; fora do alcance de crianças; contém citrulina; não deve ser consumido por gestantes, lactantes e crianças | Advertências (verso) | Versos Red, Pink, Orange | Caixa de advertências | 30/11 | [x] com "A loja informa:" |
| Pode conter leite, ovo e soja; não contém glúten | Rótulo | Verso Red (e Pink e Orange) | "ALÉRGICOS" e "NÃO CONTÉM GLÚTEN" | 30/11 | [x] |
| O verso não traz limite de cafeína em mg | Observação sobre o rótulo | Versos Red, Pink, Orange | Só "não exceder a recomendação diária..." | 30/11 | [x] sem citar EFSA |
| Ingredientes (isomaltulose ... sucralose) e corante vermelho allura AC no Red | Rótulo | Verso Red | "INGREDIENTES" | 30/11 | [x] corantes de Pink e Orange não citados |
| Hórus 300 g: 150 mg em 8,4 g, cerca de 36 porções; sugestão de uma porção ao dia | Rótulo | Tabela Amora (167761) e verso (160159) | Topo da tabela; "SUGESTÃO DE USO" | 30/11 | [x] (lido pelo briefing; Job 3 reconfirma) |
| Shook Uva: 8 g, cerca de 38 porções, 200 mg, 10 kcal, 2,4 g carboidratos, taurina 1.200, arginina 1.000, beta-alanina 2.000, citrulinilarginina 4 | Rótulo | Imagem `Shook-Uva---Lado-01.png` (id 160273) e tabela 168605 | Tabela | 30/11 | [x] lido agora |
| TDZ Force Purple Lemonade: mesma tabela, 2,6 g de carboidratos | Rótulo | Tabela 168603 | Tabela | 30/11 | [x] |
| Shook e TDZ: uma porção ao dia, uma hora antes; 8 g (1 dosador cheio) em 300 mL; maiores de 19 anos; avisos iguais | Rótulo (verso) | `Shook-Uva---Lado-02.png` (160274) e `TDZ-Force-Zanca---Lado-02.png` (160262) | "MODO DE PREPARO", "SUGESTÃO DE USO", caixa de advertências | 30/11 | [x] lido agora |
| "Café e outros produtos com cafeína somam ao total." | Aviso nosso | Decisão do Bruno de 30/11 (pergunta 2 do briefing) | Bloco de avisos, parágrafo próprio, fora do "A loja informa:" | 30/11 | [x] marcado como aviso nosso |
| Rodapé da tabela do Elite diz "não contém quantidades significativas de açúcares totais, aç adicionados", e a linha traz 2,1 a 2,6 g | Divergência do rótulo | Tabelas Red (163973) e Pink (163976) | Rodapé x linha | 30/11 | [x] uma frase, no capítulo da tabela |
| O Elite é o pó de maior cafeína por 100 g dos quatro; a razão para o Hórus 300 g é 2,67 por porção e 1,72 por 100 g | Conta nossa | 400÷150; 3.077÷1.786 | Cálculo | 30/11 | [x] |
| Código no campo "Cupom de Desconto" do carrinho | Checkout | Dossiê, teste de 14/10 | Seção 1 | 30/11 | [x] |
| Preços de cartão: Elite 136,74; Hórus 300 g 88,89; Shook e TDZ 109,89 | Preço | API VTEX, `Price` | `commertialOffer.Price` | 30/11 e 01/12 | [x] relido 01/12, sem mudança |
| Por porção: 4,56; 2,47; 2,89; por 100 g: 35,06; 29,63; 36,63 | Conta nossa | Preço ÷ porções da tabela; preço ÷ gramas | Cálculo | 30/11 | [x] conferido 01/12 (preços iguais) |
| Cafeína por 100 g: 3.077; 1.786; 2.500 | Conta nossa | mg por porção ÷ g da porção × 100 | Cálculo | 30/11 | [x] |
| Cupom MAX10EMCASACOMCECILIA: até 10% OFF, todas as formas de pagamento | Condição comercial | `couponsData.ts` (`max-titanium`); dossiê (Bruno, 14/10 e 25/11) | Dossiê, seção 1 | 30/11 | [x] sem percentual menor |
| Teto: Elite R$ 123,07 e Hórus 300 g R$ 80,00 | Conta nossa | 136,74 × 0,9; 88,89 × 0,9 | Cálculo, dita como conta sobre o pote | 30/11 | [x] conferido 01/12 (preços iguais) |
| Sabores à venda do Elite: Pink Lemonade, Red Explosion, Orange Nitro | Catálogo | API VTEX, nomes dos 3 SKUs | `items[].name` | 30/11 | [x] sem "Pink Boost" |
| Frutas vermelhas é sabor do Hórus 300 g | Catálogo | API VTEX `search/horus/p`, SKU "Frutas Vermelhas" | `items[].name` | 30/11 | [x] sem citar estoque |
| Não entram | "energia, foco e pump", "maior dose do mercado", "vasodilatação real", "é bom", Pix, estoque, EFSA | Ficha / decisões do Bruno | — | — | [ ] fora |

---

## Preços a reler em 01/12

30/11 foi o último dia da Black Friday: todo preço acima é provisório. Reler o `Price` da API VTEX (preço de cartão, nunca o de campanha, sem riscado, sem Pix) e refazer por porção, por 100 g e o teto de 10%.

| Produto | URL | Número usado (30/11) | Onde aparece |
|---|---|---|---|
| Hórus Elite 390 g | https://www.maxtitanium.com.br/horus-elite-390g/p | R$ 136,74 | Tabela de preço; teto de R$ 123,07 |
| Hórus 300 g | https://www.maxtitanium.com.br/horus/p | R$ 88,89 | Tabela de preço; teto de R$ 80,00 |
| Shook 300 g | https://www.maxtitanium.com.br/pre-treino-shook-rafael-brandao-300g/p | R$ 109,89 | Tabela de preço |
| TDZ Force 300 g | https://www.maxtitanium.com.br/pre-treino-tdz-force-gabriel-zancanelli-300g/p | R$ 109,89 | Tabela de preço |

A data da legenda da tabela ("Preço no cartão, 30/11") passa para a data da releitura. Datas no corpo: 1 (a da legenda). Reler também a ordem de preço do fechamento do capítulo "Qual escolher" (o Elite custa mais por pote, por porção e por 100 g).

---

## Pendências e notas para o Job 3

- A tabela do Elite lista açúcares totais e adicionados com número, e a nota de rodapé da mesma tabela diz "não contém quantidades significativas de açúcares totais, aç adicionados...". Usei a linha numérica (vale a tabela) e não escrevi a divergência no corpo; o Job 3 decide se vale uma frase.
- O teste de checkout de 30/11 do artigo irmão (Elite com código) deu desconto bem abaixo de 10%; por regra de 25/11 não usei esse número, e o teto aparece como conta sobre o preço do pote, dita como tal.
- Título termina em "no rótulo", como no briefing; se o Job 3 ler isso como sufixo defensivo, cortar para "Hórus Elite Max Titanium: 390 g, tabela nutricional e 400 mg de cafeína".
- Hórus 300 g (150 mg em 8,4 g, uma porção ao dia) vem das leituras do briefing; não reli essas imagens.
- O artigo irmão usa "dose"; este usa "13 g de pó" e "dosador". Alinhar na volta do link.

---

## Revisão (Job 3, 30/11/2026)

**Veredito:** APROVADO COM PENDÊNCIAS (preços de 01/12 e um conflito com o artigo irmão, abaixo). Resposta rápida: 57 palavras. Description: 164 caracteres. metaDescription: 145 caracteres, código até o caractere 25.

Fontes relidas nesta revisão (imagens da loja): verso e tabela do Elite Red (163971, 163973), verso 2 do Pink (163976), verso do Shook Uva (160274) e verso do Hórus 300 g Amora (160159). Os números de rótulo conferidos nessas cinco imagens batem com o rascunho; as tabelas do Orange, do Hórus 300 g, do Shook e do TDZ ficaram pela leitura do briefing e do Job 2. Contas refeitas (por porção, por 100 g, cafeína por 100 g e teto de 10%): todas batem.

### O que mudou (antes → depois)

- **Título:** "…400 mg de cafeína no rótulo" → "…400 mg de cafeína" (sufixo defensivo; frontmatter e metadados).
- **Aviso sobre café (decisão do Bruno):** fora do texto → parágrafo próprio no fim do bloco de avisos, "O próximo aviso é nosso e não está no rótulo. Café e outros produtos com cafeína somam ao total.", separado do "A loja informa:".
- **Rótulo "A loja informa:":** "A loja informa, no verso dos sabores…" → "A loja informa:" exato, uma vez; a primeira frase do capítulo passou a entregar a conclusão (pré-treino para adulto, 19 anos, gestantes, lactantes e crianças).
- **Porção 13 g × dosador 6,5 g:** três frases → duas, dita uma vez só; saiu o "confira a embalagem que chegar" repetido.
- **Description:** "Pela tabela do rótulo… avisos da loja" → sem a abertura defensiva e com "avisos do rótulo" (os avisos são do verso do pote).
- **Número repetido (C6):** saíram da prosa os 2,6 g e 2,1 g de açúcar, os 200 mg do Shook e do TDZ e, no veredito, os 150 mg em 8,4 g e os 200 mg em 8 g; ficou só o número decisivo do Elite.
- **Erro de fato:** "os quatro pré-treinos da linha com cafeína" → "o Elite ao lado de três pré-treinos com cafeína da Max" (o Égide também tem cafeína e não está na tabela).
- **Erro de leitura:** "maior cafeína por porção porque a porção dele é a maior" → dois motivos, porção maior e pó mais concentrado (3.077 mg por 100 g é o maior dos quatro).
- **Divergência do rótulo, nova:** o rodapé da tabela do Elite diz que não há quantidade significativa de açúcares, e a linha traz o número. Uma frase no capítulo da tabela, com "confira a embalagem que chegar".
- **Aviso do Shook:** a citação ficou, agora dita como cópia literal "sem o nome do ingrediente" (o verso do Shook não diz a que os 2 g se referem).
- **Cupom:** entrou onde colar (campo "Cupom de Desconto" do carrinho, C13d); "Na mesma conta, sobre o preço do pote e não sobre o carrinho" → "Pela nossa conta, feita sobre o preço do pote".
- **Veredito e cartão:** o fechamento e o `emphasis` repetiam a frase do capítulo de comparação; o fechamento agora decide ("comece pelo de 300 g") e o cartão diz que os 400 mg são dois dosadores, a sugestão do dia.
- **Metadado:** "o código termina no caractere 38" → 25.
- **Matriz:** aviso do café passou a [x]; Pink verso 2 lido (é o lado da tabela, sem caixa de avisos: o Elite não tem a linha extra do Shook).

### Checklist

Itens 1 a 10: passam (7 imagens no plano; 3 links internos; `editorialNote` curto e sem data). C1: sem preço na resposta rápida. C2: 1 data (legenda da tabela de preço). C3: 0. C4: 0. C5: 0. C6: corrigido. C7: 0. C8: fotos de Hórus 300 g, Shook e TDZ no capítulo deles, com `href`. C9: "A loja informa:" 1, "Conta nossa:" 1. C10: Anexo-Suplementos-Alimentos seguido (orientação profissional uma vez). C12: corrigido em Avisos e Ingredientes. C13c: `decision` sem R$ e sem markdown. C13d: pergunta literal do cupom no FAQ. C14: nenhum título em pergunta. Leitura em voz alta (resposta rápida e capítulo de comparação): soa como pessoa ajudando.

### Pendente para 01/12

- Reler os quatro preços de cartão (lista "Preços a reler em 01/12"), refazer por porção, por 100 g e o teto de 10%, conferir se as frases de ordem continuam verdadeiras ("o Elite fica entre…", "o Hórus de 300 g é o mais barato nas três medidas", "custa menos por porção, por 100 g e por pote") e trocar a data da legenda. Tirar os marcadores [RELER 01/12] antes do Job 4.
- **Conflito com o artigo irmão, para o Bruno decidir:** `pre-treino-max-titanium-horus-ou-egide` (no ar) publica o Elite com o código a R$ 134,01, visto no carrinho, e o Hórus de 300 g a R$ 87,11. Este rascunho, pela regra da leva, mostra só o teto por conta nossa (R$ 123,07 e R$ 80,00). Os dois artigos se linkam, e o leitor vai ver os dois números.
- Vocabulário na volta do link: o irmão usa "dose", este usa "porção" e "dosador".
- A linha de volta para a seção 4 da Fila segue sem executar.

## Revisão externa aplicada (30/11/2026)

- Abertura, resposta rápida, metaDescription, description, capítulo, FAQ, `emphasis` e quadro `decision`: "400 mg por porção de 13 g, a sugestão diária do rótulo" saiu. Entrou "A tabela do Hórus Elite declara 400 mg de cafeína em 13 g de pó. Essa quantidade corresponde a dois dosadores de 6,5 g, que juntos somam a quantidade diária indicada no rótulo." Vocabulário do artigo: "13 g de pó" e "dosador de 6,5 g". O capítulo passou a se chamar "13 g de pó: o que são os 400 mg", e o parágrafo que explicava as duas "porções" do rótulo saiu.
- Fechamento do "Qual escolher": "na dúvida, comece pelo de 300 g" saiu. Agora diz a diferença objetiva entre o Elite e o Hórus 300 g (400 mg em 13 g de pó contra 150 mg em 8,4 g, e o Elite mais caro por pote, por porção e por 100 g, com [RELER 01/12]), sem recomendar por onde começar.
- Aviso avulso do Shook ("quantidade diária máxima de 2g com doses divididas…") tirado do corpo, da matriz e das pendências; no bullet do meio-termo, "o aviso a mais do Shook" também saiu. O rótulo não diz a que substância ele se refere.
- Plano de imagens: tirada a imagem "avisos do rótulo" (verso inteiro, ilegível); a tabela recortada do Red Explosion fica. Plano com 6 imagens, renumerado, e referências do corpo ajustadas.
- Os registros históricos da seção "Revisão (Job 3)" não foram reescritos e ainda citam o fechamento e o aviso do Shook como eram.
- Frontmatter e briefing (acima do rascunho) não foram tocados: o `meta_description` do frontmatter ainda diz "por porção de 13 g" e deve ser alinhado na conversão para o JSON.

## Capa e imagens (Job 6, aprovado por Bruno em 30/11/2026)

Lote local: `docs/auditoria-capas/lote-20261130-max-mx5-mx8/` (não versionado). Upload ao CDN e integração: no Job 4, em 01/12.

- **Capa:** `/images/reviews/max-titanium/horus-elite-max-titanium-e-bom-capa.webp` (arquivo `out/horus-elite-max-titanium-e-bom-capa.webp`, sha256 `106a059b218071a58a745b630081ce8008057c32aee6a7fa205546441a821c34`), `imageFit: "contain"`.
  - alt: Pote do pré-treino Hórus Elite 390 g da Max Titanium, sabor Red Explosion, de frente, ao lado do painel verde com o logo da marca.
  - origem: Imagem: Max Titanium (catálogo VTEX público) (https://lojamaxtitanium.vteximg.com.br/arquivos/ids/163970/MAX-HORUS-ELITE-RED-FRENTE.jpg?v=639129760096900000, 2026-11-30)
- **Corpo, Tabela por sabor:** `/images/reviews/max-titanium/horus-elite-max-titanium-e-bom-tabela-red-explosion.webp` (sha256 `cd3653b3ebe7be0633a0a0f0999791e7e0f7d3768356a17837df5504fb063041`), aspectRatio 0.7404
  - alt: Tabela nutricional do Hórus Elite Red Explosion: porção de 13 g, cerca de 30 porções, 22 kcal, 400 mg de cafeína e 2.000 mg de taurina.
  - legenda: Tabela nutricional do Hórus Elite, sabor Red Explosion. Imagem: Max Titanium.
  - origem: url: https://lojamaxtitanium.vteximg.com.br/arquivos/ids/163973/MAX-HORUS-ELITE-RED-TABELA.jpg?v=639129760097100000; pagina: https://www.maxtitanium.com.br/horus-elite-390g/p; data: 2026-11-30; credito: Imagem: Max Titanium (catálogo VTEX público)
- **Corpo, Comparação:** `/images/reviews/max-titanium/horus-elite-max-titanium-e-bom-horus-300g-amora.webp` (sha256 `e7521585127667269399cb44a64a0f1380591f9b1dc1d6141c6c1efbcfa3c54d`), aspectRatio 0.8786
  - alt: Pote do pré-treino Hórus 300 g da Max Titanium, sabor Amora, de frente.
  - legenda: Hórus 300 g, sabor Amora. Imagem: Max Titanium.
  - origem: url: https://lojamaxtitanium.vteximg.com.br/arquivos/ids/160157/Horus-Amora---Frente.png?v=639089409878700000; pagina: https://www.maxtitanium.com.br/horus/p; data: 2026-11-30; credito: Imagem: Max Titanium (catálogo VTEX público)
- **Corpo, Comparação:** `/images/reviews/max-titanium/horus-elite-max-titanium-e-bom-shook-300g-uva.webp` (sha256 `9ff47ce8ecfcb1496264513bb341f6248665183b37172d60ab0b5b575ac03416`), aspectRatio 0.9614
  - alt: Pote do pré-treino Shook 300 g da linha Rafael Brandão, da Max Titanium, sabor Uva, de frente.
  - legenda: Shook Pré-treino Rafael Brandão 300 g, sabor Uva. Imagem: Max Titanium.
  - origem: url: https://lojamaxtitanium.vteximg.com.br/arquivos/ids/160272/Shook-Uva---Frente.png?v=639076447685200000; pagina: https://www.maxtitanium.com.br/pre-treino-shook-rafael-brandao-300g/p; data: 2026-11-30; credito: Imagem: Max Titanium (catálogo VTEX público)
- **Corpo, Comparação:** `/images/reviews/max-titanium/horus-elite-max-titanium-e-bom-tdz-force-300g.webp` (sha256 `ee997afa461b7a6e8bcbaee505161a208cb754dda2a5ee0a034dd60a18ca4328`), aspectRatio 0.8784
  - alt: Pote do pré-treino TDZ Force 300 g da Max Titanium, sabor Purple Lemonade, de frente.
  - legenda: TDZ Force 300 g, Purple Lemonade. Imagem: Max Titanium.
  - origem: url: https://lojamaxtitanium.vteximg.com.br/arquivos/ids/160260/TDZ-Force-Zanca---Frente.png?v=639076441488400000; pagina: https://www.maxtitanium.com.br/pre-treino-tdz-force-gabriel-zancanelli-300g/p; data: 2026-11-30; credito: Imagem: Max Titanium (catálogo VTEX público)
- Quadros de preço do plano: depois da releitura de 01/12.

## Releitura de preços (01/12/2026)

API pública VTEX da Max, `Price`, sem Pix e sem cupom. Os quatro preços seguem os de 30/11: Elite R$ 136,74, Hórus 300 g R$ 88,89, Shook e TDZ Force R$ 109,89. Por porção, por 100 g e o teto de 10% não mudam, e as frases de ordem continuam verdadeiras. Saíram as marcas `[RELER 01/12]` do texto e a legenda passou a 01/12.

Estoque em 01/12 (fora do texto): no Hórus 300 g, Amora, Frutas Vermelhas e Limão Yuzu sem estoque; no Shook, Manga e Pêssego sem estoque. O Elite tem os três sabores.

## Job 4 (01/12/2026)

- **Arquivo e id:** `content/reviews/horus-elite-max-titanium-e-bom.json`, id 1632. Mesmos campos de data e `isNew` do Job 4 da MX8. `type` "Guia de Produto" mantido do rascunho.
- **Afiliado:** `affiliate` "max-titanium" e `coupon` MAX10EMCASACOMCECILIA. Sem `cta`; o link "Ver o Hórus Elite na Max Titanium" do capítulo "Qual escolher" ficou em `links`, sponsored.
- **Resposta rápida:** 59 palavras, sem R$.
- **Imagens:** 4 do Job 6 (`MAPA-4-ROTAS-E-ALTS.json`): tabela do Red Explosion em "Tabela nutricional por sabor"; Hórus 300 g, Shook e TDZ Force em "Elite, Hórus 300 g, Shook e TDZ Force". A frente do pote Red Explosion que o plano listava não entrou: o Job 6 não a aprovou para o corpo. Fotos dos três potes com `href` para o produto (plano); tabela sem `href`.
- **Relacionados:** 4, todos publicados em PT.
- **Fora deste Job:** o rascunho sugere uma frase de volta em `pre-treino-max-titanium-horus-ou-egide` com o link do Elite. Não editei o outro artigo; fica para quem cuida dele.
- **Pontos de interpretação:** nenhum além dos acima.

## Job 5 (01/12/2026)

Lote combinado na branch `feat/lote-0112-dp-bk-mx` (DP1, DP2, BK1 a BK3, MX5 a MX8). Mídia: as 33 imagens aprovadas no Job 6 foram copiadas com o hash conferido para `public/`, entraram no `data/media-manifest.json` (só inserções), subiram ao CDN por FTPS (GO do Bruno em 01/12: "pode concluir os jobs que faltam"), foram verificadas por HTTPS (`verified`) e entraram no mapa de entrega. Gates: `build-index`, `typecheck`, `validate:content` (sem erro; aviso do "17500" na MX5, que é nome de produto), `test-delivery-integration`, `phase5-export --check`, `npm run build` (todos os testes) e `test-review-delivery-html` passaram. A página da MX8 foi aberta no navegador (servidor local): capa, sumário, cupom e imagens pelo CDN. Status: pronto para deploy, que depende do GO do Bruno.
