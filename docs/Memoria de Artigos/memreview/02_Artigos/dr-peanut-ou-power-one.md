---
titulo_provisorio: "Dr. Peanut ou Power One: qual pasta de amendoim escolher (rótulo e preço por 100 g)"
seo_title: "Dr. Peanut ou Power One: qual pasta de amendoim escolher"
slug_sugerido: "dr-peanut-ou-power-one"
parceiro: "[[Dr-Peanut]]"
concorrente: "Power One (NUT Ingredientes), sem link, cupom, foto ou reputação"
category: "guias-praticos-utilidade"
reviewKind: "guia"
type: "Comparativo de Suplemento"
status: "pronto-para-deploy"
responsavel: "Claude"
proxima_acao: "deploy-com-go-do-bruno"
bloqueado_por: "[PENDENTE: tabela] a tabela nutricional da Power One não está no HTML da loja"
data_criacao: "2026-11-30"
pauta_id: "DP1 (Frente B, GO do Bruno em 30/11/2026)"
i18n_cluster: null
translationKey: null
modo_i18n: "somente-pt"
idioma_fonte: "pt"
idiomas_alvo: []
status_i18n: "nao-aplicavel"
affiliate: "dr-peanut"
coupon: "DREMCASACOMCECILIA"
score_ponderado_total: "74 (estimativa, sem Trends relido)"
---

# Briefing de Pauta: Dr. Peanut ou Power One: qual pasta de amendoim escolher (rótulo e preço por 100 g)

> Série "X ou Y" (DP1), um concorrente por artigo. A Power One (marca da NUT Ingredientes) não é parceira: sem link de afiliado, sem cupom, sem foto e sem reputação dela. O preço dela vem só do site oficial, `loja.power1one.com.br`. A parceira é a Dr. Peanut, com DREMCASACOMCECILIA (10% em todo o site, pelo `couponsData.ts`). Modelo de forma: `dr-peanut-ou-la-ganexa` (a LG7 virou comparativo entre as duas parceiras; este fica com uma parceira e um concorrente).

---

## Status de leitura (30/11/2026)

- **Power One: lida.** Listagem de pastas, fichas da integral (500 g e 1,005 kg), da crocante (1,005 kg), do Chocolate e Avelã (1,005 kg) e de 6 sabores de 600 g, por `fetch` com user-agent de navegador (HTML da loja, sem login). URLs em "Dados coletados".
- **Dr. Peanut: catálogo, preço e uma ficha lidos em 30/11 no navegador** (seção no fim deste briefing); a tabela de cada sabor segue de 27/10, a reler no Job 2. O script de 30/11 parou no bloqueio: `https://www.drpeanut.com.br/pastas-de-amendoim` devolveu HTTP 429 com a página "Vercel Security Checkpoint" (mesmo bloqueio de 11/11). Pela regra do brief, parei. Os números da Dr. Peanut abaixo são os da leitura de 27/10/2026 (`dr-peanut-melhor-sabor-fatos-2710`), marcados "a reler". Nenhum preço, tabela ou ingrediente da Dr. Peanut foi lido em 30/11.
- **Tabela nutricional da Power One: [PENDENTE: tabela].** As fichas lidas trazem ingredientes e alegações, mas nenhuma tabela em texto. A galeria carrega por JavaScript e não foi possível ler a imagem por `fetch`. Sem a tabela, a proteína por 100 g da Power One fica em branco.

---

## Abertura: buscas que a pauta responde

Da Fila (DP1, conferido no autocompletar de 30/11/2026): "pasta de amendoim dr peanut ou " abre com power one, la ganexa, growth e nutrata; "power one pasta de amendoim", com integral, é boa, tabela nutricional, ingredientes, 1kg, chocolate com avelã e crocante. Trends e SERP do relatório não foram relidos aqui.

---

## 1. Portões Obrigatórios (Hard Gates)

- [~] **1. Evidência Factual Suficiente:** Power One sim (30/11). Dr. Peanut pendente (bloqueio) e tabela da Power One pendente.
- [x] **2. Segurança Regulatória & Ética:** comparação por rótulo e preço. Sem "saudável", "engorda", "fit", "fonte de energia" ou "ganho de massa". "Fonte natural de proteínas", "rico em fibras" e "zero adição de açúcares" da Power One entram só como "a loja informa".
- [x] **3. Fronteira Factual vs Experiência:** sem degustação. Nada de sabor, textura ou "é bom". As 26 opiniões da Power One e as estrelas da Dr. Peanut ficam fora.
- [x] **4. Anti-Canibalização:** seção 2. Este artigo não repete a tabela de sabores, o rótulo de cada produto nem as contas de tamanho.
- [x] **5. Classe Canônica Válida:** `guias-praticos-utilidade`, `reviewKind: guia`, com o rótulo "Comparativo de Suplemento" dos `X ou Y`.
- [~] **6. Fontes Acessíveis, Exatas & Atuais:** Power One em 30/11. Dr. Peanut em 27/10 (a reler). A Power One mostra preço "de/por" em 8% a 43% dos itens; ver pergunta 3.
- [x] **7. Decisão i18n Registrada:** `somente-pt`.

---

## 2. Canibalização

- **`dr-peanut-ou-la-ganexa`** (25/10, revisão LG7 de 13/11): mesmo eixo (rótulo e preço por 100 g), mesma busca "dr peanut ou ...". É o maior risco. Diferença: aquele compara a Dr. Peanut com a La Ganexa, e este com a Power One. Não repetir a lista "sabor contra sabor" nem o quadro de perfis da La Ganexa. Este artigo linka o da La Ganexa.
- **`dr-peanut-e-saudavel`** (20/10, revisão de 22/11): o rótulo de cada produto da Dr. Peanut (pasta, alfajor, Doctor Bar, wafer, whey). Aqui entram só as linhas da pasta que servem à comparação (proteína, açúcares, polióis, lactose, adoçante). O resto fica no guia dele.
- **`dr-peanut-qual-tamanho-compensa`** (25/10, revisão de 22/11): preço por 100 g dos potes e kits da Dr. Peanut, com cupom e frete. Aqui o preço da Dr. Peanut aparece só como o pote de 250 g e o de 600 g, lado a lado com a Power One. Os combos e a assinatura ficam no guia dele.
- **`dr-peanut-melhor-sabor`** (sabores, 10 pastas): a tabela por sabor fica nele. Este artigo linka para lá.
- Power One: nenhum artigo no ar a trata. Uma busca por "power one", "powerone" e "power1one" em `content/reviews` não acha nada (30/11). Por isso não há risco de canibalização com outro artigo da casa, só de SERP.

---

## 3. O que só este artigo dá

- **A pasta de um ingrediente só, no rótulo da loja** (amendoim torrado e moído) lado a lado com a pasta de sabor da Dr. Peanut, que leva proteína do soro e adoçantes. Quem busca "pasta só de amendoim" encontra aqui a conta, não só a frase.
- **O preço por 100 g da Power One em 1,005 kg** (R$ 3,64 na integral) ao lado do preço por 100 g da Dr. Peanut em 600 g com o código (R$ 8,98, a reler). Não existe essa conta em nenhum artigo no ar.
- **O aviso honesto:** a Power One não tem, em 30/11, pasta saborizada com whey à venda. Ver pergunta 2.

---

## 4. Pontuação Ponderada (estimativa)

| Critério | Peso | Nota | Justificativa |
|---|---|---|---|
| 1. Dor / Dúvida real | 25 | 20 | A busca "dr peanut ou" abre com power one (Fila, 30/11) |
| 2. Evidência de demanda | 20 | 12 | Autocompletar de 30/11; Trends do relatório não relido |
| 3. Valor exclusivo | 20 | 16 | Rótulo de um ingrediente e o preço por 100 g do 1 kg |
| 4. Necessidade de visita | 15 | 12 | Tabela da Power One e Dr. Peanut pendentes |
| 5. Cluster / links | 10 | 9 | Liga ao "é saudável", ao "tamanho" e ao "melhor sabor" |
| 6. Viabilidade | 10 | 5 | Dr. Peanut bloqueada e tabela da Power One fora do HTML |

---

## 5. Dados coletados

### 5.1 Power One (30/11/2026; loja oficial `loja.power1one.com.br`, Tray)

Preço "Por" exibido na listagem `/pastas-de-amendoim`, sem cupom. Por 100 g = preço ÷ gramas, arredondado.

| Produto (ficha lida) | Preço exibido (de / por) | Por 100 g | Ingredientes e alegações (a loja informa) |
|---|---|---|---|
| Pasta de Amendoim Tradicional Integral 500 g | R$ 29,90 (sem riscado) | R$ 5,98 | Ficha não lida |
| Pasta de Amendoim Tradicional Integral 1,005 kg (`/pasta-de-amendoim-tradicional-integral`) | R$ 39,90 / R$ 36,55 | R$ 3,64 | "Amendoim torrado moído. Contém amendoim. Não contém glúten." Destaques: apenas 1 ingrediente, zero adição de açúcares, zero lactose, vegano, sem conservantes |
| Pasta de Amendoim Crocante Integral 500 g | R$ 29,90 | R$ 5,98 | Ficha não lida |
| Pasta de Amendoim Crocante Integral 1,005 kg (`/pasta-de-amendoim-crocante-integral`) | R$ 39,90 / R$ 36,55 | R$ 3,64 | "Amendoim torrado moído", zero lactose, sem glúten, vegana |
| Sabor Chocolate e Avelã 1,005 kg (`/pasta-de-amendoim-chocolate-e-avela`) | R$ 69,90 / R$ 49,90 | R$ 4,97 | Ingredientes: "amendoim torrado e moído, avelã torrada e moída, cacau em pó, edu..." (campo cortado pela loja) |
| Sabor Beijinho 500 g; Sabor Brigadeiro 500 g | R$ 49,90 / R$ 34,90 | R$ 6,98 | Fichas não lidas |
| Sabor 600 g: Morango Trufado, Bombom de Avelã, Bombom de Caramelo, Brownie, Salted Caramel, Cheesecake | R$ 59,90 / R$ 39,90 | R$ 6,65 | Ingredientes cortados pela loja. Brownie e Cheesecake levam cookie e creme "sabor leitinho" (óleo vegetal, leite em pó) |
| Sabor Cookies n Cream 600 g | R$ 59,90 / R$ 49,90 | R$ 8,32 | "Amendoim torrado e moído, cookies (farinha de arroz, gordura vegetal..." (cortado) |
| Sabor Leite em Pó 600 g (listagem) | R$ 59,90 / R$ 49,90 | R$ 8,32 | Conflito: a ficha do slug `pasta-de-amendoim-sabor-leite-em-po-600g` mostra "Pote 120g", R$ 19,90 e "Contém lactose" |
| Crocante Integral 4 kg | fora do recorte | n/d | Não lido (tamanho fora da comparação) |
| "Leite em Pó com Whey Protein 650 g" (edição limitada) | n/d | n/d | Página `/produtos/...-com-whey-protein-650g` devolve "Produto não encontrado" em 30/11 |

Nota sobre o rótulo: nenhuma ficha da Power One lida traz a palavra "whey" nos ingredientes dos sabores. Os campos de ingredientes são cortados pela loja, então a lista completa não foi lida. Ver lacunas.

### 5.2 Dr. Peanut (leitura de 27/10/2026; a reler quando o navegador liberar)

- Preço exibido, sem cupom: 250 g R$ 25,89 (de R$ 28,90); 600 g R$ 59,89 (de R$ 64,90). Igual em todos os sabores do mesmo tamanho.
- Por 100 g, sem cupom: 250 g R$ 10,36; 600 g R$ 9,98.
- Por 100 g com DREMCASACOMCECILIA (10% sobre o preço exibido, conta nossa): 250 g R$ 9,32; 600 g R$ 8,98.
- **Correção de um número de 27/10:** o `dr-peanut-melhor-sabor-fatos-2710` põe "com o cupom" como 250 g R$ 23,30 e 600 g R$ 53,90. São os preços do pote, não por 100 g. Os valores por 100 g estão acima. O fatos de 27/10 não foi alterado.
- Rótulo, 12 sabores, tabela por 100 g da leitura de 27/10 (faixas): calorias de 551 a 602 kcal; proteína de 17 a 20 g; açúcares totais de 4,6 a 10 g; açúcares adicionados 0 g em todos; polióis de 6,4 a 20 g.
- Todos os 12 levam "proteína concentrada do soro do leite", "CONTÉM LACTOSE" e maltitol, xilitol, sucralose e acessulfame de potássio. Glicosídeos de esteviol só em Brownie e Banoffee.
- Integral: **não aparece** no catálogo de 27/10 (12 sabores, todos com soro do leite). Ver pergunta 1.
- Tabela do pote de 250 g: não há tabela própria lida. A da leitura de 27/10 é do pote de 600 g. Ver lacunas.

### 5.3 Comparação por 100 g (preço e rótulo)

| Pasta | Preço por 100 g (sem cupom) | Com o código | Proteína | Lactose | Adoçantes |
|---|---|---|---|---|---|
| Dr. Peanut sabor 250 g (12 sabores, soro do leite) | R$ 10,36 | R$ 9,32 (DREMCASACOMCECILIA) | 17 a 20 g (tabela de 600 g) | Contém | Maltitol, xilitol, sucralose, acessulfame K |
| Dr. Peanut sabor 600 g | R$ 9,98 | R$ 8,98 (DREMCASACOMCECILIA) | 17 a 20 g | Contém | Idem |
| Power One integral 500 g | R$ 5,98 | não se aplica | [PENDENTE: tabela] | Ficha: zero lactose | Nenhum listado |
| Power One integral 1,005 kg | R$ 3,64 | não se aplica | [PENDENTE: tabela] | Ficha: zero lactose | Nenhum listado |
| Power One sabor 600 g | R$ 6,65 a R$ 8,32 | não se aplica | [PENDENTE: tabela] | Varia (ficha de 120 g diz "contém") | Não completo (ingredientes cortados) |
| Power One sabor Chocolate e Avelã 1,005 kg | R$ 4,97 | não se aplica | [PENDENTE: tabela] | Não confirmado | Não completo |

---

## 6. Onde cada uma atende (cenários, sem vencedora)

- **Quer uma pasta de um ingrediente, sem lactose e sem adoçante, em pote grande:** a Power One integral de 1,005 kg (R$ 3,64 por 100 g) ou de 500 g (R$ 5,98). A loja descreve a pasta assim. A Dr. Peanut não tem integral no catálogo lido em 27/10.
- **Quer sabor de sobremesa com proteína do soro, e aceita lactose e adoçante:** a Dr. Peanut, com DREMCASACOMCECILIA (10% em todo o site). Por 100 g, a preço de 27/10: R$ 8,98 no pote de 600 g e R$ 9,32 no de 250 g, já com o código.
- **Quer pasta de sabor sem whey, em pote grande:** a Power One de 1,005 kg (Chocolate e Avelã, R$ 4,97 por 100 g) é o menor preço por 100 g de pasta saborizada desta comparação, sem cupom nosso. Não é a mesma linha da Dr. Peanut e não entra como equivalente.

---

## 7. Esqueleto (Job 2)

- Resposta rápida (40 a 60 palavras).
- Como comparamos, sem degustação (site oficial das duas; rótulo e preço por 100 g; dia da leitura). Revisão do Job 3: não vira capítulo (C7); o dia da leitura vai na legenda da tabela de preço e o método fica aqui.
- O que muda entre as duas: integral de um ingrediente contra sabor com soro do leite e adoçante.
- Rótulo por 100 g: proteína, açúcares, polióis, lactose, adoçantes; "a loja informa" em cada campo.
- Preço por 100 g: tabela com a Dr. Peanut com o código e a Power One sem cupom.
- Onde cada uma atende: os três cenários da seção 6, sem "é melhor".
- Perguntas frequentes: "A Power One tem cupom?" (não; sem cupom nosso); "A Dr. Peanut tem pasta integral?" (depende da pergunta 1); "Tem whey na Power One?" (não nas fichas lidas); "Quanto frete?" (sem conta, depende do CEP).
- Nota editorial (campo `editorialNote`, no cabeçalho; não é seção do corpo, o `validate:content` barra a seção "Nota de transparência"): "Podemos receber comissão pela Dr. Peanut. A Power One não é parceira: comparamos rótulo e preço no site oficial dela, sem degustação."
- Plano de imagens: capa e quadro por 100 g do Job 6; sem foto da Power One.

---

## 8. Matriz de claims

| Afirmação | Fonte | Status |
|---|---|---|
| Código DREMCASACOMCECILIA, 10%, todo o site, soma com promoção | `couponsData.ts` (`dr-peanut`) | testado no carrinho em 12/11/2026 e conferido em 22/11 (`testedAt` e `lastVerified` do `couponsData.ts`); reler no carrinho com o pote |
| Power One: pasta integral de 1,005 kg, R$ 36,55 por, R$ 39,90 de | `loja.power1one.com.br/pasta-de-amendoim-tradicional-integral`, 30/11 | verificado; reler no dia |
| Power One: "apenas 1 ingrediente", zero lactose, vegana, sem glúten | ficha (texto da loja) | "a loja informa" |
| Power One: a linha de sabor não tem whey nas fichas lidas | 6 fichas de sabor lidas em 30/11; campos cortados | verificado com ressalva (lacuna) |
| Dr. Peanut: 12 sabores com proteína do soro, lactose e adoçantes | fatos de 27/10 (tabelas e fichas lidas) | a reler; PENDENTE |
| Dr. Peanut: preço 250 g R$ 25,89 e 600 g R$ 59,89 | listagem de 27/10 | a reler; PENDENTE |
| Power One: 500 g de integral a R$ 29,90 sem riscado | listagem de 30/11 | verificado na listagem; ficha não lida |
| Frete Dr. Peanut: R$ 149,90 (Sul e Sudeste) e R$ 199,90 (demais), depois do cupom | dossiê (política de frete, 14/10; relida em 12/11 para a LG7) | a reler |
| "Pasta de amendoim com sabor sem açúcar" ou "saudável" | nenhuma fonte nossa | não escrever |

---

## 9. Perguntas para o Bruno

**Revisão do Job 1 (30/11):** nenhuma destas volta ao Bruno. A 1 e a 4 foram respondidas pela leitura de 30/11 no navegador (a Dr. Peanut não vende pasta integral; seção no fim). A 2 segue o GO: cada marca no cenário dela, com a diferença escrita. A 3 tem regra: vale o preço exibido ("por"), nunca o "de" riscado; preço de campanha passageira da marca de referência não entra (decisão de 09/11), então o Job 2 relê depois da Cyber Week. A 5: se a listagem e a ficha seguirem em conflito no dia, o sabor Leite em Pó fica fora da tabela. O código não precisa de confirmação do Bruno: foi testado no carrinho em 12/11/2026 e conferido em 22/11 (`testedAt` e `lastVerified` do `couponsData.ts`).

1. **A Dr. Peanut tem pasta integral hoje?** O catálogo de 27/10 tem 12 sabores, todos com soro do leite, e nenhum integral. Se não tem, a DP1 compara "integral da Power One contra sabor com whey da Dr. Peanut", e o título segue. Se tiver, preciso da URL da ficha.
2. **A Power One não tem pasta saborizada com whey à venda em 30/11.** A única com whey (650 g, edição limitada com a Mansão Maromba) dá "Produto não encontrado". O recorte "saborizada com whey" então cai do lado da Power One. Seguir com a saborizada sem whey, com essa diferença escrita, ou pausar a DP1 até a Power One voltar a vender?
3. **Preço da Power One: o "por" exibido ou o preço de tabela?** O brief pede preço de tabela, mas a loja mostra "de" e "por" em 8% a 43% dos itens. Usei o "por" exibido (regra de preço do brief), sem o "de" riscado. Confirma?
4. **Dr. Peanut bloqueada (429) em 30/11.** Libera a leitura pelo navegador, como em 24/10 e 27/10? Sem isso, o Job 2 sai só com os dados de 27/10 e com [PENDENTE] na tabela de 250 g.
5. **O 600 g de "Leite em pó" da Power One:** a listagem mostra 600 g a R$ 49,90, e a ficha do mesmo link é de 120 g a R$ 19,90. Qual é o produto que você quer no artigo, ou tiro o sabor?

---

## 10. Conflitos e lacunas

- **Dr. Peanut sem leitura de 30/11** (429). Todos os números dela são de 27/10 e precisam ser relidos antes do Job 2.
- **Número de 27/10 corrigido aqui:** o "com o cupom" de `dr-peanut-melhor-sabor-fatos-2710` é preço de pote, não por 100 g.
- **Tabela da Power One:** não encontrada no HTML das fichas. Sem a proteína, o rótulo fica pela metade. Ver se a galeria tem a tabela como imagem.
- **Ingredientes dos sabores da Power One cortados** pelo próprio campo da loja. A ausência de whey é "nas fichas lidas", não "na lista completa".
- **Fichas da Power One não lidas:** integral 500 g, crocante 500 g, Beijinho 500 g, Brigadeiro 500 g, e os 600 g de sabor (só as ingredientes cortadas).
- **Dr. Peanut 250 g:** a tabela lida é a do 600 g. O 250 g assume a mesma receita, o que precisa de confirmação.
- **Preço por 100 g da Dr. Peanut** com cupom é conta nossa sobre o preço de 27/10; não foi testado no carrinho nesta rodada.
- **Maltitol:** a leitura de 27/10 põe maltitol, xilitol, sucralose e acessulfame de potássio nos 12 sabores; a ficha do Bueníssimo lida em 30/11 lista como edulcorantes só xilitol, sucralose e acessulfame de potássio. O Job 2 lê a lista de ingredientes de cada sabor antes de escrever "maltitol em todos".
- **Preço da Dr. Peanut:** R$ 25,89 e R$ 59,89 são os mesmos de 27/10, 11/11 e 13/11 (dossiê e `testNote`). O riscado é permanente, não é preço de Black Friday.
- **Trends e SERP** do relatório da Fila não foram relidos; a busca vem do autocompletar.
- **Frete e Pix** ficam fora da conta nesta pauta (pergunta 3 cobre o preço).

---

## 11. Leituras no dia (Job 2)

1. Dr. Peanut (com liberação): `https://www.drpeanut.com.br/pastas-de-amendoim`; fichas de 250 g e 600 g de cada sabor, tabela nutricional, e um carrinho com DREMCASACOMCECILIA para o desconto do dia. [PENDENTE: navegador]
2. Power One: `https://loja.power1one.com.br/pastas-de-amendoim`, fichas da integral 500 g e 1,005 kg, da crocante, do Chocolate e Avelã 1 kg e dos sabores de 600 g; tabela nutricional da integral (galeria).
3. Relê os preços no dia da redação, porque a Black Friday mexe nos "de/por" das duas lojas.
4. Confere o topo do Google para "dr peanut ou power one" depois da publicação.

---

## 12. Metadados sugeridos

- **slug:** `dr-peanut-ou-power-one`
- **seoTitle:** "Dr. Peanut ou Power One: qual pasta de amendoim escolher" (56 caracteres)
- **metaDescription:** "DREMCASACOMCECILIA dá 10% OFF na Dr. Peanut. Pasta de amendoim com whey ou integral da Power One: rótulo e preço por 100 g, lado a lado." (136 caracteres; o código termina no caractere 18; sem R$ e sem data)
- **description (subtítulo):** "Dr. Peanut com proteína do soro ou Power One integral comparadas pelo rótulo, pela proteína, pelos adoçantes e pelo preço por 100 g, com o código da Dr. Peanut." (160 caracteres)
- **Resposta rápida:** "A Dr. Peanut vende pastas saborizadas com proteína do soro do leite, adoçantes e lactose no rótulo. A Power One vende pastas integrais de um ingrediente só, o amendoim. Este texto põe as duas lado a lado pelo rótulo e pelo preço por 100 g, com o código DREMCASACOMCECILIA na Dr. Peanut." (286 caracteres, 52 palavras)
- **affiliate:** `dr-peanut`; **coupon:** `DREMCASACOMCECILIA`; sem `cta`; loja da Power One só como texto, sem link.
- **relatedArticles:** `dr-peanut-melhor-sabor`, `dr-peanut-qual-tamanho-compensa`, `dr-peanut-e-saudavel`, `dr-peanut-ou-la-ganexa`.
- **Quadro decision (1 a 3 frases cada, sem R$, sem markdown):**
  - Leve: "Leve a Power One integral se quer pasta com um ingrediente só, sem lactose e sem adoçante, em pote de 1 kg."
  - Leve: "Leve a Dr. Peanut se quer sabor de sobremesa com proteína do soro, aceita lactose e adoçante, e tem o código de 10%."
  - Passe: "Passe da Power One se quer sabor de sobremesa com soro do leite, que é a linha que a Dr. Peanut faz."
  - Passe: "Passe da Dr. Peanut se o problema é lactose ou adoçante, porque os 12 sabores dela levam os dois."
- **editorialNote:** "Podemos receber comissão pela Dr. Peanut. A Power One não é parceira: comparamos rótulo e preço no site oficial dela, sem degustação."

## Leitura da Dr. Peanut em 30/11 (navegador do app, depois do 429 do script)

Lido em `drpeanut.com.br/pastas-de-amendoim` e na ficha do Bueníssimo 250 g (`/pasta-de-amendoim-buenissimo-com-whey-proteine/p?skuId=12`):

- A categoria tem 19 produtos, todos saborizados (Bueníssimo, Chocolate Branco, Bombom Italiano, Avelã, Cookies & Cream, Leite em Pó, Brownie, Doce de Leite, Pistache, Banoffee, Beijinho e Caramelo Salgado), em 250 g e 600 g; alguns sabores só em 600 g. **Não há pasta integral (só amendoim) à venda em 30/11.** O texto diz isso como está: na Dr. Peanut, só pasta saborizada.
- Preço exibido: R$ 25,89 o pote de 250 g e R$ 59,89 o de 600 g, em todos os sabores (o "de" riscado, R$ 28,90 e R$ 64,90, não entra). Por 100 g: R$ 10,36 e R$ 9,98; com o DREMCASACOMCECILIA (10%, conta): R$ 9,32 e R$ 8,98. O desconto exibido pode ser de Black Friday: o Job 2 relê no dia.
- Ficha do Bueníssimo: edulcorantes xilitol, sucralose e acessulfame de potássio; "NÃO CONTÉM GLÚTEN. CONTÉM LACTOSE." Alérgicos: amendoim, avelãs, castanha-de-caju, derivados de leite e soja; "pode conter" castanha-do-pará, aveia, ovos, macadâmias, nozes, pistaches e amêndoa. Os outros sabores: reler a ficha de cada um no Job 2.
- A ficha não mostra o desconto do Pix no texto; segue o do dossiê, fora das contas.

Com isso, o `[PENDENTE: navegador]` da Dr. Peanut fica resolvido para catálogo e preço; a tabela de cada sabor segue para o Job 2.
# Rascunho (Job 2, 30/11/2026)

**title:** Dr. Peanut ou Power One: qual pasta de amendoim escolher (rótulo e preço por 100 g)
**seoTitle:** Dr. Peanut ou Power One: qual pasta de amendoim escolher
**metaDescription:** DREMCASACOMCECILIA dá 10% OFF na Dr. Peanut. Pasta com proteína do soro ou só amendoim da Power One: rótulo e preço por 100 g.
**description:** Dr. Peanut com proteína do soro e Power One de um ingrediente só, comparadas pelo rótulo, pela proteína, pelos adoçantes e pelo preço por 100 g, com o código da Dr. Peanut.
**category:** guias-praticos-utilidade | **reviewKind:** guia | **type:** Comparativo de Suplemento | **affiliate:** dr-peanut | **coupon:** DREMCASACOMCECILIA | **somente-pt**

Convenção do rascunho: `[RELER 01/12]` marca cada preço e cada conta derivada; `[LER NO NAVEGADOR: ...]` marca o que não foi lido e tem de ser lido antes do Job 4. As marcas saem do texto final depois da releitura.

## Resposta rápida

Depende do que você quer no pote. A Dr. Peanut só vende pasta de sabor, com proteína do soro e lactose, e o código DREMCASACOMCECILIA dá 10%. A Power One integral leva só amendoim e, no pote de 1 kg, custa menos da metade por 100 g. Sabor de sobremesa ou só amendoim: é isso que decide.

## Pasta de um ingrediente ou pasta de sabor

Quem quer pasta de amendoim e nada mais, sem lactose nem adoçante no rótulo, procura a Power One. Quem quer sabor de sobremesa com proteína procura a Dr. Peanut, e é aí que as duas se separam.

A Power One vende as pastas integral e crocante só com amendoim torrado e moído, em 500 g e 1,005 kg. A loja informa: "apenas 1 ingrediente", zero adição de açúcares, zero lactose e vegana. A Dr. Peanut não tem pasta só de amendoim: na loja dela, toda pasta leva sabor, em 250 g ou 600 g.

Na Dr. Peanut, a proteína do soro do leite entra na receita dos sabores, e a página do Bueníssimo de 250 g avisa "CONTÉM LACTOSE". As fichas oficiais dos 12 sabores listados declaram lactose e trazem maltitol na composição; no Bueníssimo, o maltitol aparece na lista de ingredientes do creme, antes dos edulcorantes citados no fim: xilitol, sucralose e acessulfame de potássio. A Power One também tem pastas de sabor, mas a loja mostra a lista de ingredientes delas cortada. No trecho que aparece não há whey; quem precisa da lista inteira confere o rótulo do sabor antes de comprar.

A Power One Integral leva só amendoim torrado e moído. A Dr. Peanut vende pastas saborizadas com proteína do soro do leite, em potes de 250 g e 600 g. Na Dr. Peanut, o cupom DREMCASACOMCECILIA dá 10% OFF.

## O rótulo por 100 g

No rótulo, a diferença é de receita: a Dr. Peanut soma proteína do soro do leite e adoçantes ao amendoim, e a Power One integral declara amendoim e mais nada.

| Por 100 g | Dr. Peanut, sabores | Power One Integral 1,005 kg |
|---|---|---|
| Proteína | 17 a 20 g | 27 g |
| Açúcares totais | 4,6 a 10 g | 4 g |
| Açúcares adicionados | 0 g | 0 g |
| Polióis | 6,4 a 20 g | nenhum adoçante na lista |
| Lactose | contém | 0 g |
| Adoçantes | maltitol, xilitol, sucralose e acessulfame de potássio; no Bueníssimo, o maltitol vem na lista do creme, antes dos outros | nenhum na lista |

*Legenda: Dr. Peanut pela faixa entre os sabores, na tabela de cada sabor (relida em 30/11). Power One Integral 1,005 kg pela tabela nutricional da página do produto, lida em 30/11.*

A Power One Integral tem 27 g de proteína por 100 g, contra 17 a 20 g da Dr. Peanut, e 4 g de açúcar total, abaixo da faixa dela. Entre os sabores da Dr. Peanut, o açúcar total é o que mais muda: mais que dobra entre as pontas da faixa. Cada sabor está em [Dr. Peanut, sabor por sabor](/reviews/dr-peanut-melhor-sabor). Na Power One, o que pesa é a lista curta: um ingrediente e nenhum adoçante.

[Imagem 1 do plano: pote de 250 g do Bueníssimo, com link de afiliado no href. Legenda: "O Bueníssimo de 250 g: a lista de ingredientes traz proteína do soro do leite e adoçantes. Imagem: Dr. Peanut."]

## Quanto custa cada 100 g

Nos potes saborizados de 600 g, a Power One sai a R$ 7,15 por 100 g, e a Dr. Peanut custa R$ 9,98, ou R$ 8,98 com o código. Quem quer levar mais pasta de um ingrediente só encontra a integral de 1,005 kg, a R$ 3,64 por 100 g, menos da metade de qualquer pote da Dr. Peanut, mesmo com o código.

| Pote | Preço exibido | Por 100 g |
|---|---|---|
| Power One sabor, 600 g (sete sabores, como Morango Trufado, Cheesecake e Cookies n Cream) | R$ 42,90 | R$ 7,15 |
| Dr. Peanut sabor, 600 g | R$ 59,89 | R$ 9,98 |
| Dr. Peanut sabor, 600 g, com DREMCASACOMCECILIA | R$ 53,90 | R$ 8,98 |
| Power One integral, 1,005 kg | R$ 36,55 | R$ 3,64 |
| Power One chocolate e avelã, 1,005 kg | R$ 49,90 | R$ 4,97 |
| Power One integral, 500 g | R$ 29,90 | R$ 5,98 |
| Dr. Peanut sabor, 250 g | R$ 25,89 | R$ 10,36 |
| Dr. Peanut sabor, 250 g, com DREMCASACOMCECILIA | R$ 23,30 | R$ 9,32 |

*Legenda: Preços do site de cada marca em 01/12, sem Pix e sem frete. Por 100 g = preço ÷ peso do pote em gramas × 100 (a integral de 1,005 kg usa 1.005 g). Fora da conta: o sabor Leite em Pó da Power One, com tamanho divergente na loja.*

O preço da Dr. Peanut é igual em todos os sabores do mesmo tamanho. Conta nossa: os 10% do DREMCASACOMCECILIA saem do preço exibido, antes do Pix e do frete. O código vale em todas as formas de pagamento e soma com as promoções do site; o total de verdade aparece no resumo do carrinho, e é lá que vale conferir.

O pote de 1 kg da Power One integral não é o pote de sabor, e a diferença por 100 g entre ele e a Dr. Peanut é diferença de produto, não de loja. Entre os potes de sabor de 600 g, a comparação é direta: cada marca cobra o mesmo preço em todos os sabores desse tamanho.

## Quem escolhe o quê

A escolha sai do rótulo antes do preço: só amendoim é Power One, sabor de sobremesa com proteína do soro é Dr. Peanut.

- **Pasta só de amendoim, sem lactose nem adoçante, em pote grande:** a Power One integral de 1,005 kg. É a menor conta por 100 g da tabela, e a loja diz o que ela não leva.
- **Sabor de sobremesa com proteína do soro, com lactose e adoçante aceitos:** a Dr. Peanut, com o código. O pote de 600 g sai abaixo do de 250 g por 100 g, com ou sem o código; os kits estão em [qual tamanho da Dr. Peanut compensa](/reviews/dr-peanut-qual-tamanho-compensa).
- **Pasta de sabor em pote grande, sem a proteína do soro como critério:** a Power One chocolate e avelã de 1,005 kg. É outra linha, não um equivalente da Dr. Peanut.

Na dúvida entre as duas, comece pela lactose e pelos adoçantes: se algum deles é problema, a tabela do rótulo já decide. Restrição a lactose, a adoçante ou alergia é conversa com médico ou nutricionista; o rótulo só diz o que a pasta leva.

## Perguntas frequentes

Qual é o cupom da Dr. Peanut? DREMCASACOMCECILIA dá 10% OFF em todo o site, com todas as formas de pagamento; ele entra no campo "Código" do carrinho, e as regras estão na [página da loja](/cupons/dr-peanut).

A Power One tem cupom? Não temos cupom da Power One. A conta dela usa o preço que a loja exibe, sem desconto.

A Dr. Peanut tem pasta integral? Não. Na loja dela, toda pasta leva sabor.

Tem whey na Power One? A integral e a crocante levam só amendoim. Nos sabores, a loja mostra a lista de ingredientes cortada, e no trecho que aparece não há whey; confira o rótulo do sabor antes de comprar.

Quanto custa o frete? Depende do CEP e do valor do carrinho. A Dr. Peanut mostra o frete e o mínimo para frete grátis no carrinho, antes do pagamento.

## decision

- **takeIf:**
  1. Leve a Power One integral se quer pasta de um ingrediente só, sem lactose e sem adoçante, em pote de 1 kg.
  2. Leve a Dr. Peanut se quer sabor de sobremesa com proteína do soro, aceita lactose e adoçante, e vai usar o DREMCASACOMCECILIA de 10%.
- **skipIf:**
  1. Passe da Dr. Peanut se o rótulo precisa ser sem lactose ou sem adoçante: os sabores dela levam os dois.
  2. Passe da Power One se quer sabor de sobremesa com proteína do soro do leite: essa é a linha da Dr. Peanut.

## editorialNote

Podemos receber comissão pela Dr. Peanut; a Power One não é parceira. Ninguém da equipe usou as pastas: comparamos rótulo e preço no site de cada marca.

## relatedArticles sugeridos (só slug)

`dr-peanut-melhor-sabor`, `dr-peanut-qual-tamanho-compensa`, `dr-peanut-e-saudavel`, `dr-peanut-ou-la-ganexa`

Links no corpo (4): `/cupons/dr-peanut`, `/reviews/dr-peanut-melhor-sabor`, `/reviews/dr-peanut-qual-tamanho-compensa` e o link de afiliado da foto da Dr. Peanut (sponsored, no plano de imagens).

## Plano de imagens

Capa (Job 6): só a Dr. Peanut, um pote de sabor com a marca, sem sabor de resultado. A Power One não entra em foto, logo ou print.

| # | Seção | Mostra | Origem | Alt sugerido | Legenda sugerida | href |
|---|---|---|---|---|---|---|
| 1 | O rótulo por 100 g | Pote de 250 g da Dr. Peanut, sabor Bueníssimo | Foto oficial da loja (ficha lida em 30/11) | Pote de 250 g da pasta de amendoim Dr. Peanut, sabor Bueníssimo | O Bueníssimo de 250 g: a lista de ingredientes traz proteína do soro do leite e adoçantes. Imagem: Dr. Peanut. | https://www.drpeanut.com.br/pasta-de-amendoim-buenissimo-com-whey-proteine/p (sponsored) |
| 2 | O rótulo por 100 g | Tabela nutricional de um sabor Dr. Peanut de 600 g | Imagem da loja, tabela do sabor Avelã 600 g (https://drpeanut.vteximg.com.br/arquivos/ids/157231/Avela-600G.png) | Tabela nutricional de um sabor da pasta Dr. Peanut de 600 g | Tabela do pote de 600 g: a proteína e os polióis estão aqui. Imagem: Dr. Peanut. | ficha do sabor (sponsored) |
| 3 | Quanto custa cada 100 g | Quadro de preços nosso, só texto, só depois da releitura de 01/12 | Montagem nossa | Quadro com o preço por 100 g das pastas das duas marcas | O preço por 100 g, pote a pote | nenhum |

## Matriz de claims

| Afirmação | Tipo | Fonte | Status |
|---|---|---|---|
| Power One integral e crocante: amendoim torrado e moído, apenas 1 ingrediente, zero lactose, vegana, sem glúten | Ficha | `loja.power1one.com.br`, fichas da integral 1,005 kg e da crocante, 30/11 | a loja informa |
| Power One integral 1,005 kg: R$ 36,55 por, R$ 39,90 de | Preço | Listagem `/pastas-de-amendoim`, 30/11 e 01/12 | relido 01/12 |
| Power One integral 500 g: R$ 29,90 sem riscado | Preço | Listagem, 30/11 e 01/12 | relido 01/12 |
| Power One chocolate e avelã 1,005 kg: R$ 49,90 por | Preço | Listagem, 30/11 e 01/12 | relido 01/12 |
| Power One sabores de 600 g: R$ 42,90 por (sete sabores, Cookies n Cream incluído) | Preço | Listagem, 01/12 (em 30/11: R$ 39,90 e R$ 49,90) | relido 01/12 |
| Power One: sem whey no trecho visível das listas de ingredientes dos sabores | Ficha | Seis fichas de sabor, campos cortados pela loja | verificado com ressalva; o texto manda conferir o rótulo |
| Power One Integral 1,005 kg, por 100 g: 27 g de proteína, 4 g de açúcares totais, 0 g de açúcares adicionados, 0 g de lactose | Rótulo | Tabela nutricional da página do produto, 30/11 | lido |
| Dr. Peanut: R$ 25,89 (250 g) e R$ 59,89 (600 g), por; riscado fora | Preço | Categoria `/pastas-de-amendoim`, 30/11 e 01/12 | relido 01/12 |
| Dr. Peanut: todas as pastas da categoria são saborizadas | Catálogo | Categoria, 30/11 e 01/12 (19 produtos em 250 g e 600 g) | relido 01/12 |
| Dr. Peanut: proteína 17 a 20 g, açúcares 4,6 a 10 g, polióis 6,4 a 20 g, açúcar adicionado 0 g | Rótulo | Tabelas dos 12 sabores, relidas em 30/11 (seção "Releitura dos rótulos") | lido |
| Dr. Peanut: os sabores levam proteína do soro do leite, lactose e adoçantes | Ficha | 12 fichas oficiais de sabor, 30/11 (lactose e maltitol); proteína do soro: leitura de 27/10 (briefing, 5.2) e Bueníssimo relido em 30/11 | lactose e adoçantes lidos; proteína do soro nos demais sabores segue da leitura de 27/10 |
| Dr. Peanut: maltitol na composição dos 12 sabores; no Bueníssimo, na lista do creme, antes de xilitol, sucralose e acessulfame de potássio | Ficha | 12 fichas oficiais, 30/11 | lido; o conflito de 27/10 com a ficha do Bueníssimo fica resolvido |
| DREMCASACOMCECILIA: 10%, todo o site, todas as formas de pagamento, soma com promoções, campo "Código" do carrinho | Condição comercial | `src/lib/couponsData.ts` (`dr-peanut`) | verificado |
| Conta com 10%: R$ 23,30 (250 g) e R$ 53,90 (600 g); por 100 g R$ 9,32 e R$ 8,98 | Conta nossa | Preço exibido x 0,9 | refeito 01/12 |
| Por 100 g da Power One: R$ 5,98, R$ 3,64, R$ 4,97, R$ 7,15 | Conta nossa | Preço exibido ÷ gramas do pote × 100 | refeito 01/12 |
| Power One integral 1 kg abaixo da metade de qualquer pote da Dr. Peanut por 100 g | Conta nossa | R$ 3,64 contra R$ 8,98 (metade: R$ 4,49) | refeito 01/12 |
| Power One não é parceira: sem link, cupom, foto ou reputação | Regra da série | Briefing DP1 | verificado |

## Preços a reler em 01/12

Dr. Peanut (site oficial, preço exibido, sem Pix e sem cupom; leitura de 30/11):
- Pote de 250 g, categoria `https://www.drpeanut.com.br/pastas-de-amendoim`: R$ 25,89 (o riscado de R$ 28,90 fica fora)
- Pote de 600 g: R$ 59,89 (riscado de R$ 64,90 fora)
- Contas com DREMCASACOMCECILIA: R$ 23,30 (250 g, R$ 9,32 por 100 g) e R$ 53,90 (600 g, R$ 8,98 por 100 g)
- Por 100 g sem o código: R$ 10,36 (250 g) e R$ 9,98 (600 g)
- Catálogo: se a categoria segue só com pasta de sabor (frase "toda pasta leva sabor", no capítulo 1 e no FAQ)
- Faixas do rótulo (17 a 20 g de proteína, 4,6 a 10 g de açúcares totais, 6,4 a 20 g de polióis): relidas em 30/11, sem diferença
- Frete grátis da Dr. Peanut (dossiê, não relido em 30/11): conferir o mínimo no carrinho antes de citar

Power One (listagem `loja.power1one.com.br/pastas-de-amendoim`, leitura de 30/11):
- Integral 500 g: R$ 29,90 (R$ 5,98 por 100 g)
- Integral 1,005 kg: R$ 36,55 (R$ 3,64 por 100 g)
- Chocolate e avelã 1,005 kg: R$ 49,90 (R$ 4,97 por 100 g)
- Seis sabores de 600 g: R$ 39,90 (R$ 6,65 por 100 g)
- Cookies n Cream 600 g: R$ 49,90 (R$ 8,32 por 100 g)
- Se o "por" de algum pote voltar ao "de" (R$ 39,90 na integral de 1 kg, R$ 69,90 no chocolate e avelã, R$ 59,90 nos 600 g), o de 30/11 era promoção passageira e não entra: a tabela usa o preço de 01/12

Refazer depois da releitura: todas as contas por 100 g; "custa menos da metade por 100 g" (resposta rápida e capítulo de preço); "entre as pastas de sabor das duas marcas, a distância é bem menor"; "a Power One tem dois preços nesse tamanho"; "a menor conta por 100 g da tabela" e "o pote de 600 g sai abaixo do de 250 g, com ou sem o código" (quem escolhe o quê); e a conta com o código.

Lacunas que seguem abertas e não entram no texto como fato:
- Imagem 2: tabela do Avelã 600 g (id 157231), lida em 30/11.
- Fichas da Power One não lidas: integral 500 g, crocante 500 g, Beijinho e Brigadeiro 500 g. Os sabores de 600 g estão com ingredientes cortados.
- Sabor Leite em Pó da Power One: fora da tabela, por conflito entre a listagem (600 g, R$ 49,90) e a ficha (120 g, R$ 19,90).

## Revisão (Job 3, 30/11/2026)

**Veredito: APROVADO COM PENDÊNCIAS** (a releitura de preços de 01/12 e três leituras no navegador). Resposta rápida: 58 palavras. Description: 172 caracteres. metaDescription: 126, código até o caractere 18. Datas no corpo: 1 (legenda da tabela de preço).

Números conferidos contra o briefing (seções 5.1, 5.2 e "Leitura da Dr. Peanut em 30/11") e refeitos: os 9 preços, os 9 valores por 100 g (R$ 5,98, R$ 3,64, R$ 4,97, R$ 6,65, R$ 8,32, R$ 10,36, R$ 9,32, R$ 9,98, R$ 8,98) e a conta com 10% (R$ 23,30 e R$ 53,90). Todos batem. O código, o percentual, "todas as formas de pagamento", "soma com as promoções" e o campo "Código" batem com o `couponsData.ts`.

O que mudou (antes → depois):
- **Resposta rápida:** terminava em "os quadros estão abaixo" e dizia só "fica abaixo" → diz o que decide (sabor ou só amendoim), cita o código de 10% e a conta ("menos da metade por 100 g", R$ 3,64 contra R$ 8,98).
- **Capítulo 1:** "as fichas de sabor que lemos não listam whey... vale só para o que lemos" (bastidor) → o que a loja mostra e o que o leitor confere: "a loja mostra a lista cortada; confira o rótulo do sabor". "Na categoria da loja, todos os produtos" → "na loja dela, toda pasta leva sabor".
- **Rótulo, 1ª frase (C12):** o capítulo abria na tabela → abre com a conclusão (diferença de receita).
- **Rótulo, tabela:** "a loja informa:" em três células (C9: o rótulo vale uma vez) → o valor declarado, com a origem na legenda. Açúcares totais da Power One: "zero adição de açúcares" (não é o total) → `[LER NO NAVEGADOR]`. "Maltitol em outros sabores" (o Bueníssimo de 30/11 não lista; 27/10 listava nos 12) → saiu a afirmação, ficou o marcador. Legenda sem "publicada em outubro".
- **Rótulo, prosa (C6):** "de 4,6 g a 10 g por 100 g", repetido da tabela → "mais que dobra entre as pontas da faixa".
- **Legenda da foto do Bueníssimo:** "estão na lista, não no nome" (o produto se chama "com whey proteine") → "a lista de ingredientes traz proteína do soro do leite e adoçantes".
- **Preço, 1ª frase (C12):** o capítulo abria na legenda → abre com a conclusão; a legenda desceu para baixo da tabela e ganhou a fórmula e o "fora da conta" (Leite em Pó).
- **Preço, tabela:** entrou o Cookies n Cream de 600 g (R$ 49,90, R$ 8,32 por 100 g, do briefing 5.1): sem ele, a tabela dava a entender que todo sabor de 600 g da Power One custa R$ 39,90.
- **Preço, prosa (C6):** saiu a repetição de R$ 23,30 e R$ 53,90; "a conta é sobre a vitrine, não sobre um carrinho de hoje" → "o total de verdade aparece no resumo do carrinho, e é lá que vale conferir". Legenda: "no cartão" saiu (ninguém leu forma de pagamento na Power One).
- **Quem escolhe o quê:** "não há uma pasta que vença nos três casos" → abertura com o critério; "sem whey nas fichas que lemos" e "4,97 por 100 g" saíram do terceiro perfil; entrou o link de `dr-peanut-qual-tamanho-compensa` e a frase única de médico ou nutricionista (item 2 e anexo de Suplementos-Alimentos).
- **FAQ:** "não na categoria que lemos" → "Não. Na loja dela, toda pasta leva sabor"; a do whey ganhou a instrução de conferir o rótulo; a do cupom, o nome do campo ("Código").
- **decision:** os dois `skipIf` tinham "que lemos" → restrição real de perfil, sem bastidor.
- **editorialNote:** 4 frases → 2 (cabe em 3 linhas no celular), sem repetir "sem link, cupom nem foto".
- **Briefing (C11):** o item "Como comparamos, sem degustação" do esqueleto (seção 7) ganhou a nota de que não vira capítulo (C7), para o Job 4 não herdar.

Checklist: itens 1 a 10 passam, o 1 com as três leituras abertas abaixo e o 9 com 1 imagem no corpo (a 2 depende de URL; o capítulo de preço ganharia o quadro 3 depois da releitura). C1 a C14 passam: C1 = nenhum valor em reais na resposta rápida; C2 = 1 data; C3 = 0; C4 = 0; C5 = 0 no corpo; C6 = prosa sem valor repetido da tabela; C7 = 0; C8 = foto do Bueníssimo com href, Power One sem foto; C9 = "A loja informa:" 1 vez e "Conta nossa:" 1 vez; C10 = anexo de Suplementos-Alimentos seguido; C12 = os 4 capítulos abrem com conclusão; C13c = `decision` sem R$ e sem markdown; C13d = pergunta literal do cupom no FAQ, campo do código no texto; C14 = nenhum título em pergunta. Leitura em voz alta (resposta rápida e capítulo do preço): soa como pessoa ajudando.

Pontos para o Bruno:
- **Tabela nutricional da Power One não foi lida.** A linha de proteína e a de açúcares totais dela estão com `[LER NO NAVEGADOR]`. Sem essa leitura, o artigo sai sem comparar proteína, que está no subtítulo ("pela proteína"): ou alguém lê a galeria no navegador, ou a linha vira "não informado na página" e a description perde "pela proteína".
- **Maltitol na Dr. Peanut:** a leitura de 27/10 põe maltitol nos 12 sabores, e a ficha do Bueníssimo de 30/11 lista só xilitol, sucralose e acessulfame. O texto não afirma maltitol; falta ler a lista de cada sabor.
- **"Contém lactose" e "os sabores levam adoçantes"** valem para todos os sabores pela leitura de 27/10; em 30/11 só o Bueníssimo foi relido.
- **Preço da Power One:** o "por" de 30/11 tem riscado de 8% a 33% e pode ser de Cyber Week. Se em 01/12 voltar ao "de", vale o preço de 01/12, e a frase "menos da metade por 100 g" tem de ser reconferida (com R$ 39,90, a integral de 1 kg dá R$ 3,97 por 100 g, e ainda fica abaixo da metade de R$ 8,98).
- **Cookies n Cream de 600 g** entrou na tabela por decisão da revisão; se preferir a tabela mais curta, sai a linha e a frase "a Power One tem dois preços nesse tamanho".
- **Imagem 2** (tabela nutricional de um sabor de 600 g) segue sem URL; o Job 6 decide se entra.
- O `bloqueado_por` do frontmatter ("tabela nutricional da Power One") continua valendo e não foi alterado.

Pendente para 01/12:
- Reler os 9 preços da lista "Preços a reler em 01/12", refazer as contas e tirar os marcadores `[RELER 01/12]`.
- Reconferir as frases que dependem da ordem dos preços (lista em "Refazer depois da releitura").
- Fechar os `[LER NO NAVEGADOR]` antes do Job 4.

## Capa e imagens (Job 6, aprovado por Bruno em 01/12/2026)

Lote `docs/auditoria-capas/lote-20261130-dr-peanut-dp1-dp2/` (local, não versionado), fotos do acervo do site.

- Capa: `out/dr-peanut-ou-power-one-capa.webp` → `/images/reviews/dr-peanut/dr-peanut-ou-power-one-capa.webp` (1600×900, sha256 `c463bab6bba1…`, `imageFit: contain`). Chamada: Pasta de / amendoim / ou Power One? / saborizada ou integral. Alt: Potes de 600 g da pasta de amendoim Dr. Peanut nos sabores Bueníssimo e Pistache, ao lado do painel verde com o logo da marca.
- Corpo (Um ingrediente ou um sabor): `/images/reviews/dr-peanut/dr-peanut-ou-power-one-sabores.webp`. Alt: Os potes de pasta de amendoim saborizada da Dr. Peanut lado a lado, um por sabor. Legenda: A linha saborizada da Dr. Peanut.

## Revisão externa aplicada (30/11/2026)

- Tabela do rótulo: a coluna virou "Power One Integral 1,005 kg", com 27 g de proteína, 4 g de açúcares totais, 0 g de açúcares adicionados e 0 g de lactose (loja, 30/11). Legenda com a origem.
- Maltitol e lactose fechados: as 12 fichas oficiais declaram lactose e trazem maltitol na composição; no Bueníssimo, o maltitol está na lista do creme, antes dos edulcorantes do fim. Marcadores de maltitol, lactose e ingredientes saíram do texto, da tabela, da matriz e das lacunas.
- Abertura do bloco de sabor trocada pelo texto aprovado (cupom DREMCASACOMCECILIA, 10% OFF).
- Capítulo de preço: abre com os potes de 600 g; a integral de 1,005 kg vem como resposta a "quanto custa levar mais pasta de um ingrediente só". Tabela na mesma ordem.
- Legenda da tabela de preço: fórmula completa (preço ÷ gramas × 100; integral com 1.005 g). Todas as contas por 100 g conferidas; batem.
- Frase de proteína e açúcar da Power One acrescentada à leitura do rótulo.
- Resposta rápida reescrita para 58 palavras (sem o marcador de preço).
- Capa refeita após a revisão externa (30/11): chamada Dr. Peanut / ou Power One? / Integral ou saborizada?; mesmas fotos; sha256 `62940011bcf5…`. A versão anterior está em `rejeitadas/v1/` do lote.

## Releitura dos rótulos (30/11/2026, navegador)

Tabelas nutricionais dos 12 sabores lidas nas imagens oficiais da galeria de cada ficha (drpeanut.vteximg.com.br, ids 157219, 156145, 157210, 157231, 156350, 156294, 157201, 156149, 156340, 156377, 156373 e 156691; cópias em `docs/auditoria-capas/lote-20261130-dr-peanut-dp1-dp2/rotulos-3011/`). Por 100 g:

| Sabor | Proteína | Açúcares totais | Adicionados | Polióis | Sódio |
|---|---|---|---|---|---|
| Bueníssimo | 19 g | 6,6 g | 0 g | 6,7 g | 139 mg |
| Chocolate Branco | 17 g | 5,1 g | 0 g | 19 g | 167 mg |
| Bombom Italiano | 17 g | 7,4 g | 0 g | 17 g | 151 mg |
| Avelã | 20 g | 5,5 g | 0 g | 6,4 g | 160 mg |
| Cookies & Cream | 17 g | 4,6 g | 0 g | 20 g | 151 mg |
| Leite em Pó | 20 g | 8,5 g | 0 g | 8,4 g | 193 mg |
| Brownie | 19 g | 4,7 g | 0 g | 6,7 g | 127 mg |
| Doce de Leite | 18 g | 9 g | 0 g | 12 g | 193 mg |
| Pistache | 19 g | 7,6 g | 0 g | 16 g | 147 mg |
| Banoffee | 17 g | 6,7 g | 0 g | 18 g | 147 mg |
| Beijinho | 19 g | 10 g | 0 g | 8 g | 187 mg |
| Caramelo Salgado (250 g) | 17 g | 8,7 g | 0 g | 19 g | 326 mg |

Sem diferença em relação à leitura de 27/10: proteína 17 a 20 g, açúcares totais 4,6 a 10 g, adicionados 0 g, polióis 6,4 a 20 g, sódio 127 a 326 mg. As faixas do texto ficam como estão, agora com fonte de 30/11.

## Releitura de preços (01/12/2026)

Dr. Peanut pelo Chrome (a loja devolve 429 a script) e Power One por `fetch` com user-agent de navegador; sites oficiais, sem login e sem carrinho.

- Dr. Peanut, categoria `/pastas-de-amendoim`: os 19 produtos seguem só de sabor, a R$ 25,89 (250 g) e R$ 59,89 (600 g); o riscado de R$ 28,90 e R$ 64,90 fica fora. Sem mudança.
- Power One: integral 500 g R$ 29,90, crocante 500 g R$ 29,90, integral e crocante 1,005 kg R$ 36,55, chocolate e avelã 1,005 kg R$ 49,90, Beijinho e Brigadeiro 500 g R$ 34,90. Sem mudança.
- Power One, mudou: os sabores de 600 g (Morango Trufado, Bombom de Avelã, Salted Caramel, Bombom de Caramelo, Cheesecake, Brownie e Cookies n Cream) estão todos a R$ 42,90 (R$ 7,15 por 100 g). Em 30/11, seis estavam a R$ 39,90 e o Cookies n Cream a R$ 49,90.
- Aplicado no texto: a frase do capítulo de preço ("sai a R$ 7,15 por 100 g"), as duas linhas da tabela viraram uma, a legenda passou a 01/12, e "a Power One tem dois preços nesse tamanho" deu lugar a "cada marca cobra o mesmo preço em todos os sabores desse tamanho". As demais contas foram refeitas sem diferença, e a integral de 1 kg segue abaixo da metade do menor preço por 100 g da Dr. Peanut (R$ 3,64 contra R$ 4,49).
- Leite em Pó 600 g da Power One: a listagem mostra R$ 42,90; segue fora da tabela pelo conflito com a ficha (120 g).
- Não relido: frete grátis da Dr. Peanut no carrinho (o texto não cita valor).

## Job 4 (01/12/2026)

- **Arquivo:** `content/reviews/dr-peanut-ou-power-one.json`, id 1625, `isNew: true`, `draft: false`, `locale: "pt"`, publishedAt "1 de dezembro de 2026" (ISO 2026-12-01). Sem `cta` (a loja entra pelo bloco da loja, `affiliate: "dr-peanut"`), `pros` e `cons` vazios como no modelo.
- **Texto:** o do rascunho após a revisão de 30/11 e a releitura de preços de 01/12, sem marcador `[RELER]` nem `[LER NO NAVEGADOR]`. Decisão e FAQ: versão da seção "Revisão"/rascunho (não a do bloco de metadados, que é anterior à revisão).
- **Imagens (Job 6 aprovado):** capa `/images/reviews/dr-peanut/dr-peanut-ou-power-one-capa.webp` (`imageFit: contain`, `imageAspect: landscape`); corpo `/images/reviews/dr-peanut/dr-peanut-ou-power-one-sabores.webp` na seção "Pasta de um ingrediente ou pasta de sabor" (`image` do objeto, com alt e legenda aprovados). Sem `objectFit`/`aspectRatio`: as dimensões do arquivo do corpo não foram verificadas (não está em `out/` do lote nem em `public/`). Sem `href`: o plano de imagens tinha foto do Bueníssimo com link, mas não foi aprovado no Job 6. Imagem do Bueníssimo e tabela de Avelã 600 g ficaram de fora.
- **Interpretação:** a legenda "Legenda: ..." da tabela virou `caption` sem o prefixo. Os cabeçalhos de tabela são os do rascunho ("Por 100 g", "Pote", "Preço exibido").
- **Mudança mínima:** nenhuma no texto para passar nas regras. `validate:content` passou para este slug (datas em legenda de tabela não foram barradas).
- **Pendente antes do gate:** `_manifest.json` (não editado nesta rodada, por ordem), `build-index` e a nota de crédito ("Imagem: Dr. Peanut") na legenda da foto do corpo, que a Job 6 não trouxe (decisão do Bruno).

## Job 5 (01/12/2026)

Ajustes da sessão principal: crédito "Imagem: Dr. Peanut." na legenda da foto do corpo e `aspectRatio` pelas dimensões do lote; saiu "(relida em 30/11)" da legenda da tabela de rótulos, porque o corpo passava de 2 datas.

Lote combinado na branch `feat/lote-0112-dp-bk-mx` (DP1, DP2, BK1 a BK3, MX5 a MX8). Mídia: as 33 imagens aprovadas no Job 6 foram copiadas com o hash conferido para `public/`, entraram no `data/media-manifest.json` (só inserções), subiram ao CDN por FTPS (GO do Bruno em 01/12: "pode concluir os jobs que faltam"), foram verificadas por HTTPS (`verified`) e entraram no mapa de entrega. Gates: `build-index`, `typecheck`, `validate:content` (sem erro; aviso do "17500" na MX5, que é nome de produto), `test-delivery-integration`, `phase5-export --check`, `npm run build` (todos os testes) e `test-review-delivery-html` passaram. A página da MX8 foi aberta no navegador (servidor local): capa, sumário, cupom e imagens pelo CDN. Status: pronto para deploy, que depende do GO do Bruno.
