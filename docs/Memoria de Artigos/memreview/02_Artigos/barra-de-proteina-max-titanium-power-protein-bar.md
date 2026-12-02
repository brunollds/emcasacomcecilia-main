---
titulo_provisorio: "Barra de proteína Max Titanium: Power Protein Bar 41 g, 90 g e Crisp, com proteína, açúcar e preço por grama"
seo_title: "Barra de proteína Max Titanium: proteína e preço por grama"
meta_description: "Com o código MAX10EMCASACOMCECILIA, até 10% OFF na Max Titanium. Power Protein Bar 41 g e 90 g e Crisp: proteína, açúcar e preço por grama."
slug_sugerido: "barra-de-proteina-max-titanium-power-protein-bar"
parceiro: "[[Max-Titanium]]"
pauta_id: "MX6"
category: "guias-praticos-utilidade"
reviewKind: "guia"
type: "Guia de Escolha"
anexo_tipo: "Anexo-Suplementos-Alimentos"
status: "pronto-para-deploy"
responsavel: "Claude"
proxima_acao: "deploy-com-go-do-bruno"
bloqueado_por: ""
score_autoridade: 64
score_conversao: 58
score_ponderado_total: 64
data_criacao: "2026-11-30"
i18n_cluster: null
translationKey: null
modo_i18n: "somente-pt"
idioma_fonte: "pt"
idiomas_alvo: []
status_i18n: "nao-aplicavel"
affiliate: "max-titanium"
coupon: "MAX10EMCASACOMCECILIA"
---

# Briefing de Pauta: Barra de proteína Max Titanium (MX6)

Pauta MX6 do lote de 30/11/2026 (segunda leva da Max Titanium), aprovada pelo Bruno com GO em 30/11. Os números saem da leitura de 30/11 da API pública VTEX da loja e das 24 tabelas nutricionais em imagem da própria loja, lidas uma a uma. Dados brutos em `C:\Users\Bruno\AppData\Local\Temp\claude\a208b932d02a21a3\9b469ae8-be36-42ef-93b4-70f236a4d3e4\scratchpad\mx\raw\` (JSON das buscas e dos produtos; `img\` com as tabelas).

**Estado da pesquisa (30/11/2026):** catálogo, preço, estoque e ficha lidos por API, sem navegador, sem carrinho e sem login. Tabela nutricional de cada sabor lida na imagem. Preço de tabela (o `price` da API, que é igual ao `ListPrice` em todos os itens, ou seja, sem riscado no dia). A loja vende por display (caixa): 12 unidades nas barras de 41 g e na Crisp, 8 na de 90 g. Não há venda avulsa, então o preço por barra é a caixa dividida pelo número de barras.

**Demanda:** buscas do autocompletar de 30/11, enviadas pelo Bruno e conferidas em `03_Memoria/Pesquisas-de-Pauta.md` (seção "Max Titanium: segunda leva"). Sem GSC nem Bing nesta rodada. Sinal modesto, mas o relatório do Bruno (não relido) cita anúncio de parceria ativo da Power Protein Crispy.

**Ninguém do site usou os produtos.** Guia pelo rótulo e pelo preço do dia. Sem sabor, sem efeito, sem rendimento no treino.

**Sobre o "28 g" da busca:** não existe barra de 28 g no catálogo. A busca "28g" volta vazia (VTEX, 30/11). O número é a proteína da barra de 90 g, que a tabela diz entre 27 e 29 g conforme o sabor. Fica explicado no artigo, sem produto de 28 g.

---

## 1. Portões Obrigatórios (Hard Gates)
- [x] **1. Evidência Factual Suficiente:** tabela nutricional lida na imagem de todos os sabores à venda ou esgotados das três linhas (9 de 41 g, 9 de 90 g, 6 de Crisp). Preço e estoque da API de 30/11. Divergências de ficha anotadas em "Conflitos e lacunas".
- [x] **2. Segurança Regulatória & Ética:** sem promessa de saúde, de efeito ou de desempenho. "Tem açúcar" responde só pela tabela. Alergênicos e lactose só com "A loja informa:", com a divergência escrita.
- [x] **3. Fronteira Factual vs Experiência:** guia pelo rótulo e pelo preço. Nenhuma sensação de sabor ou de textura entra, nem a ficha ("recheio cremoso", "textura macia", "sabor maravilhoso").
- [x] **4. Anti-Canibalização:** nenhum artigo publicado compara barras da Max por tabela e preço por grama. `barra-de-proteina-qual-escolher` (14/11) só cita a Max numa frase, com link para o cupom. `black-friday-max-titanium` cita a Power Protein Bar 41 g como brinde de uma campanha (ver Canibalização). Sem sobreposição de tabela.
- [x] **5. Classe Canônica Válida:** `guias-praticos-utilidade`, `reviewKind: guia`.
- [x] **6. Fontes Acessíveis, Exatas & Atuais:** API VTEX e imagens da própria loja, lidas em 30/11/2026. Reler preço e estoque no dia de publicar.
- [x] **7. Decisão i18n Registrada:** `somente-pt`.

---

## 2. Função da Pauta & Comportamento de Busca
- **Trabalho Principal:** Visita/Decisão. Qual das barras da Max tem a conta mais baixa por grama de proteína, com a tabela de cada formato na mão.
- **Resiste à compressão por IA?** Sim. "Depende do sabor" não responde. A proteína muda por sabor (13, 15 ou 28 a 29 g) e a conta por grama só existe com a tabela do sabor e o preço do display.
- **O que exige a visita:** a tabela de cada sabor (proteína, açúcar total, açúcar adicionado, kcal), o preço do display e o número de barras por caixa.
- **Como o código chega:** MAX10EMCASACOMCECILIA na resposta rápida ("até 10% OFF", sem preço fixo), no fim e no bloco da loja. A conta com o código é simulação sobre o preço de tabela.
- **Atualiza ou cria:** cria novo.
- **URL mais próxima (risco):** `barra-de-proteina-qual-escolher` (BP1, 14/11, comparativo de quatro lojas). Este artigo é só da Max, sem comparar com as parceiras; o BP1 ganha um link de volta (ver "Para a Fila" abaixo).

### Abertura: buscas que a pauta responde
"Barra de proteína Max Titanium tem açúcar?", "Power Protein Bar 90 g tem quanta proteína?", "Power Protein Crisp, 44 g, quanto custa por grama de proteína?", "tem barra de 28 g da Max?", "Max Titanium barra tabela nutricional", "power protein bar dark chocolate truffle".

---

## 3. A Dor do Consumidor & Oportunidade
- **Buscas do Bruno (30/11, autocompletar):** "barra de proteína max titanium" → crisp, dark chocolate truffle, tem açúcar, tabela nutricional, 90g, 41g, cookies, 28g. "power protein bar" → max titanium, 90g, 41g, tabela nutricional, dark chocolate truffle.
- **O que a marca responde oficialmente:** a ficha de cada barra traz "Até 13g", "Até 28g" e "Até 15g" de proteína, e "Destaques" com recheio, textura e BCAA. Nenhuma ficha põe as três linhas lado a lado, e nenhuma põe o açúcar na frente.
- **Por que a resposta oficial falha:** a proteína real muda por sabor (uma barra de 41 g vai de 13 a 15 g; uma de 90 g vai de 27 a 29 g), e a ficha diz "até". O açúcar só aparece na tabela.
- **Valor exclusivo:** a tabela de cada sabor numa linha só, com a conta por grama de proteína pelo preço de tabela do dia e o estoque sem número.

---

## 4. Pontuação ponderada (estimativa)

| Critério | Peso | Nota | Justificativa |
|---|---|---|---|
| 1. Dor / dúvida real do usuário | 25 | 16 | "tem açúcar", "tabela", "quanto de proteína": dúvida de compra, mas com sinal modesto |
| 2. Evidência de demanda (GSC / buscas) | 20 | 8 | Autocompletar de 30/11; sem GSC |
| 3. Valor exclusivo além do oficial | 20 | 17 | Proteína e açúcar por sabor, conta por grama; a ficha não tem isso |
| 4. Necessidade de visita (anti-compressão) | 15 | 13 | Nove sabores em cada formato, com proteína diferente |
| 5. Contribuição para cluster / links | 10 | 4 | Liga o BP1 (link de volta); pouco cluster Max além disso |
| 6. Viabilidade de produção & manutenção | 10 | 6 | Estoque muda; divergências de ficha |
| **TOTAL** | **100** | **64** | Scores A e B abaixo |

- **Score A (Autoridade Editorial):** 64/100
- **Score B (Visita & Conversão):** 58/100

---

## 5. Dados (30/11/2026, VTEX, sem cupom)

Preço de tabela da caixa, sem Pix. "Por barra" é a caixa dividida pelo número de barras. "Com o código" é a conta de até 10% sobre o preço de tabela, nunca um resultado de carrinho.

| Linha | Caixa | Barras | Por barra | Proteína (faixa na tabela) | Por g de proteína | Com o código: por barra e por g |
|---|---|---|---|---|---|---|
| Power Protein Bar 41 g | R$ 95,67 | 12 | R$ 7,97 | 13 g; 15 g (Bom Bom de Avelã com Coco) | R$ 0,61 (13 g); R$ 0,53 (15 g) | até R$ 7,18 e até R$ 0,55 (13 g); até R$ 0,48 (15 g) |
| Power Protein Bar 90 g | R$ 123,89 | 8 | R$ 15,49 | 27 g (Avelã com Coco); 28 g; 29 g (Milk Caramel, Napolitano, Frutas Vermelhas) | R$ 0,57 (27 g); R$ 0,55 (28 g); R$ 0,53 (29 g) | até R$ 13,94 e até R$ 0,52 (27 g), R$ 0,50 (28 g), R$ 0,48 (29 g) |
| Power Protein Crisp 44 g | R$ 91,46 | 12 | R$ 7,62 | 15 g em todos os sabores | R$ 0,51 | até R$ 6,86 e até R$ 0,46 |

**Por sabor, por barra (tabela da imagem; kcal; proteína; açúcares totais e adicionados; disponibilidade no dia):**

Power Protein Bar 41 g (porção 41 g, 12 barras):

| Sabor | kcal | Proteína | Açúcares totais | Açúcar adicionado | Disponível em 30/11 |
|---|---|---|---|---|---|
| Dark Chocolate Truffle | 177 | 13 g | 3,8 g | 3,3 g | sim |
| Milk Caramel | 172 | 13 g | 1,5 g | 1,1 g | sim |
| Morango Sensation | 168 | 13 g | 1,5 g | 0,1 g | não |
| Peanut Butter | 177 | 13 g | 1,5 g | 1 g | sim |
| Napolitano | 178 | 13 g | 1,6 g | 1,1 g | sim |
| Chocolate com Coco | 178 | 13 g | 1,5 g | 1,2 g | sim |
| Cookies | 182 | 13 g | 1,4 g | 1,2 g | não |
| Bom Bom de Avelã com Coco | 181 | **15 g** | 1,5 g | 1,1 g | sim |
| Frutas Vermelhas | 168 | 13 g | 2,5 g | 0,3 g | sim |

Power Protein Bar 90 g (porção 90 g, 8 barras):

| Sabor | kcal | Proteína | Açúcares totais | Açúcar adicionado | Disponível em 30/11 |
|---|---|---|---|---|---|
| Dark Chocolate Truffle | 388 | 28 g | 7,8 g | 7,1 g | sim |
| Milk Caramel | 380 | **29 g** | 2,5 g | 2,1 g | sim |
| Morango Sensation | 372 | 28 g | 2,7 g | 0,2 g | não |
| Peanut Butter | 388 | 28 g | 2,7 g | 2,2 g | sim |
| Napolitano | 393 | **29 g** | 1,9 g | 0,1 g | sim |
| Chocolate com Coco | 392 | 28 g | 3,7 g | 2,8 g | não |
| Cookies | 385 | 28 g | 3,2 g | 2,6 g | sim |
| Bom Bom de Avelã com Coco | 381 | **27 g** | 3,5 g | 2,7 g | sim |
| Frutas Vermelhas | 375 | **29 g** | 5,6 g | 0,7 g | sim |

Power Protein Crisp 44 g (porção 44 g, 12 barras):

| Sabor | kcal | Proteína | Açúcares totais | Açúcar adicionado | Disponível em 30/11 |
|---|---|---|---|---|---|
| Cookies | 188 | 15 g | 1 g | 0,2 g | sim |
| Dark Chocolate | 184 | 15 g | 2,5 g | 0,1 g | sim |
| Frutas Vermelhas | 186 | 15 g | 2,6 g | 0,4 g | sim |
| Milk Caramel | 183 | 15 g | 1,5 g | 0,1 g | sim |
| Cappuccino | 191 | 15 g | 6 g | 0,5 g | sim |
| Banoffee | 190 | 15 g | 7,6 g | 0,3 g | não |

- **Faixas:** açúcar total de 1,4 a 3,8 g (41 g), de 1,9 a 7,8 g (90 g) e de 1 a 7,6 g (Crisp). Açúcar adicionado de 0,1 a 3,3 g (41 g), de 0,1 a 7,1 g (90 g) e de 0,1 a 0,5 g (Crisp). kcal de 168 a 182 (41 g), de 372 a 393 (90 g) e de 183 a 191 (Crisp).
- **Confirmação da Crisp:** o nome do produto é "Power Protein Crisp", a ficha diz "Power Protein Crisp 44g" e a porção da tabela é 44 g. O relatório estava certo.
- **Estoque:** sem número. Em 30/11, esgotados: Morango e Cookies (41 g), Morango e Chocolate com Coco (90 g), Banoffee (Crisp).
- **Mesmo preço de 14/11:** a Power Protein Bar 41 g (R$ 95,67) e a 90 g (R$ 123,89) estão com o mesmo preço da leitura de 14/11 (`barra-de-proteina-qual-escolher-fatos-1411.md`), que leu o sabor Dark Chocolate Truffle. Os números de 14/11 batem com esse sabor.
- **Fora da pauta, mesma busca:** Top Whey Bar 41 g (caixa de 12 por R$ 83,04, 12 g de proteína; tabela de 4 sabores). Não entra: o pedido é a linha Power.

---

## 6. Matriz de Claims & Afirmações Planejadas
> *Regra Inegociável: Proibido aprovar com "Fonte Exata" vazia ou genérica.*

Fonte de todas as linhas de rótulo e de catálogo: tabelas em imagem e API VTEX de 30/11/2026 (seção 5 deste briefing; URLs em "Leituras no dia").

| Afirmação planejada no artigo | Rótulo no texto | Tipo de Dado | Fonte Exata | Localização / Trecho | Data Consulta | Pode Publicar? |
|---|---|---|---|---|---|---|
| Power 41 g: 13 g de proteína por barra, em 8 sabores | A loja informa: | Fato do rótulo | Tabelas dos sabores (imagens `32-*`) | Tabela, "Proteínas" | 30/11 | [x] Sim |
| Power 41 g Bom Bom de Avelã com Coco: 15 g de proteína | A loja informa: | Fato do rótulo | Tabela `32-796` | Tabela, "Proteínas" | 30/11 | [x] Sim, com a divergência da ficha ("Até 13g") escrita |
| Power 90 g: 27 a 29 g de proteína por barra | A loja informa: | Fato do rótulo | Tabelas `30-*` | Tabela, "Proteínas" | 30/11 | [x] Sim |
| Power 90 g: "até 28 g" da ficha | A loja informa: | Ficha (Destaques) | Ficha `30`, "Destaques" | Texto | 30/11 | [ ] Não como fato; só a tabela (pergunta 2) |
| Crisp 44 g: 15 g de proteína por barra em todos os sabores | A loja informa: | Fato do rótulo | Tabelas `243-*` | Tabela, "Proteínas" | 30/11 | [x] Sim |
| Açúcar total e adicionado por barra, por sabor (faixas acima) | A loja informa: | Fato do rótulo | Tabelas de todos os sabores | Tabela, "Açúcares" | 30/11 | [x] Sim, com a faixa e a tabela do sabor |
| "Tem açúcar": todas as barras lidas têm açúcar total | Conta nossa: | Tabela | Tabelas | Linha "Açúcares totais" | 30/11 | [x] Sim, sem juízo de saúde |
| Preço por caixa: R$ 95,67 (41 g), R$ 123,89 (90 g), R$ 91,46 (Crisp) | Conta nossa: | Preço | API VTEX, 30/11 | `price` = `ListPrice` | 30/11 | [x] com data e sem riscado |
| Por barra e por g de proteína (tabela da seção 5) | Conta nossa: | Preço + conta | API de 30/11 e tabela | Caixa ÷ barras ÷ proteína | 30/11 | [x] com a porção escrita |
| Com o código: até 10% sobre o preço de tabela (por barra e por g) | Conta nossa: | Preço + cupom | `couponsData.ts` e dossiê (até 10%) | Teto, não promessa | 30/11 | [x] "até 10%", sem número fixo de carrinho |
| Código MAX10EMCASACOMCECILIA: até 10% OFF, sem "varia por produto" | — | Cupom | Decisão do Bruno de 25/11 | Regra fixa | 30/11 | [x] (sem variação no texto) |
| Alergênicos: CONTÉM GLÚTEN (as três linhas) | A loja informa: | Alergênico | Ficha `Alergênicos`/`Ingredientes` | Texto | 30/11 | [x] Sim |
| Lactose: a página traz "CONTÉM LACTOSE" no campo de alergênicos e "NÃO CONTÉM LACTOSE" no aviso | A loja informa: | Alergênico (divergente) | Ficha `Alergênicos` e `Advertências` | Texto | 30/11 | [x] Só com as duas leituras escritas; sem "zero lactose" (pergunta 4) |
| Soja: "Sem proteína de soja" (Destaques) e "CONTÉM DERIVADOS DE LEITE E SOJA" (alergênicos, 41 g e 90 g); Crisp com "proteína isolada de soja" nos crispies | A loja informa: | Alergênico (divergente) | Fichas `32`, `30`, `243` | Texto | 30/11 | [x] Só como divergência; sem "sem soja" (pergunta 4) |
| Advertência da ficha: não substitui dieta equilibrada; quem tem alergia ao leite ou intolerância à lactose deve evitar | A loja informa: | Advertência do rótulo | Ficha `Advertências` | Atribuído | 30/11 | [x] Sim |
| Barra não substitui dieta equilibrada; a quantidade de proteína depende de idade, sexo e atividade | A loja informa: | Advertência da ficha | Ficha `Advertências` | Atribuído | 30/11 | [x] Sim |
| "Sabor maravilhoso", "recheio cremoso", "textura macia", "é boa" | — | Alegação de sabor | Ficha e nosso uso | Não é fato nosso | — | [ ] Não |
| "Auxílio no ganho de massa", "recuperação muscular", "composição corporal", "desempenho", "energia", "saciedade" | — | Alegação de efeito | Ficha `Benefícios` | Texto de venda | — | [ ] Não |
| "Até 13g", "Até 28g", "Até 15g" (Destaques) | A loja informa: | Ficha | Ficha `Destaques` | Texto | 30/11 | [ ] Não como fato; usar a tabela |
| "Barra de 28 g" | — | Produto | Busca "28g" vazia | Não existe | 30/11 | [ ] Não; explicar a proteína de 28 g da 90 g |
| Estoque: "esgotado" por sabor | Conta nossa: | Disponibilidade | API de 30/11 | Campo `AvailableQuantity` | 30/11 | [x] com a data; sem número |
| Pix (meta "5% Off no Pix") | — | Condição | Meta da VTEX | Não confirmada | — | [ ] Não |
| Kit Power Protein 41 g + Hórus, Kit Max Shape (90 g + Shot Dry) | — | Kit | API | Outro produto | — | [ ] Fora do artigo |

---

## 7. Estratégia de Links Contextuais
- **Afiliado (`affiliate`):** `max-titanium`, sem link de afiliado (o `offerUrl` é o site oficial). Botões de loja com `rel="sponsored"`.
- **Código (`coupon`):** `MAX10EMCASACOMCECILIA` ("até 10% OFF").
- **Links de produto (loja, sponsored):** `https://www.maxtitanium.com.br/power-protein-bar-41g/p`, `https://www.maxtitanium.com.br/power-protein-bar-08-un/p`, `https://www.maxtitanium.com.br/power-protein-crispy/p`.
- **Links internos para a página da loja (máx 3):** `/cupons/max-titanium`.
- **Links internos de artigo:** `/reviews/barra-de-proteina-qual-escolher` (uma frase no fim: "a Max tem as barras aqui; as outras lojas estão na comparação"; sem números de outra loja). Nenhum link para outro artigo de barra da Max.
- **Concorrentes:** nenhum citado.
- **Cuidado com a campanha:** `black-friday-max-titanium` fala de uma caixa de Power Protein Bar 41 g como brinde acima de R$ 199. Este artigo não cita a campanha nem usa o preço dela.

---

## 8. Decisão Multilíngue
- **Modo i18n:** [x] Somente PT.
- **URL prevista:** `/reviews/barra-de-proteina-max-titanium-power-protein-bar`.

---

## 9. Esqueleto do artigo (para o Job 2)
*(Uma linha por capítulo, com o tema e o dado que usa.)*

- **Resposta rápida:** a Crisp com a conta mais baixa por grama de proteína; a 90 g com 27 a 29 g; a 41 g com 13 g, ou 15 g no Bom Bom de Avelã com Coco; açúcar presente em todas, pela tabela; código na mesma linha.
- **Aviso de lactose e soja (antes de tudo):** as duas leituras da página, sem escolher. Quem tem alergia ao leite ou intolerância à lactose deve evitar, pela própria ficha; orientação de nutricionista para quem tem restrição.
- **Intro e transparência:** de onde saem os dados (tabela de cada sabor e preço de tabela da loja, em 30/11). Ninguém do site usou as barras.
- **Como ler o rótulo:** porção (41 g, 44 g ou 90 g, 1 barra), proteína por barra, açúcar total e adicionado, kcal. O que é a faixa e o que é um sabor.
- **Tabela das três linhas:** formato, barras por caixa, proteína (faixa), kcal (faixa), açúcar (faixa), preço da caixa e por barra.
- **Os sabores, por linha:** uma tabela curta por formato (sabor, proteína, açúcar adicionado, disponível ou não).
- **Preço por grama de proteína e código:** a conta com o preço de tabela e a conta "até 10%", sem prometer desconto.
- **Tem açúcar?:** resposta pela tabela, com a faixa de açúcar adicionado por formato. Sem juízo de saúde.
- **Lactose e soja:** a página traz leituras diferentes; o artigo mostra as duas e manda conferir o rótulo do produto na hora da compra.
- **Perguntas frequentes:** "barra da Max tem 28 g?" (não existe; a 90 g tem 27 a 29 g); "a Max tem barra zero lactose?" (a página diz as duas coisas; o artigo não afirma); "qual tem mais proteína por barra?" (a 90 g); "qual tem a menor conta por grama?" (a Crisp, pela tabela do dia).
- **Quadro de decisão (decision, 1 a 3 frases cada):**
  - Leve se: você quer a menor conta por grama de proteína e aceita a Crisp de 44 g, com 15 g em todos os sabores.
  - Passe se: você precisa de zero lactose ou de produto sem soja; a página da Max traz duas leituras sobre os dois, e este guia não escolhe.
- **Quadro final:** uma linha por formato e por sabor disponível no dia da publicação.

---

## Canibalização

- **`barra-de-proteina-qual-escolher` (BP1, 14/11):** o único artigo que toca barras da Max. Só diz que a Max vende barras e linka o cupom (`postParagraphs`, parágrafo "A Max Titanium também vende barras de proteína"). Este guia preenche essa lacuna e não compara com as parceiras do BP1. O BP1 não muda a decisão da sua lista de lojas (seção 9 do BP1, pergunta ao Bruno).
- **`black-friday-max-titanium`:** cita a Power Protein Bar 41 g dentro de uma campanha ("caixa de barras proteicas à escolha acima de R$ 199"). Não é guia de barra. Este artigo não repete a campanha, e o link de volta deve ficar fora da seção de campanha dele.
- **`wafer-proteico-qual-escolher` e `salgadinho-proteico-qual-escolher`:** tocam a categoria de snack proteico, sem nenhuma barra da Max. Sem sobreposição.
- **Kits no catálogo** (Kit Power Protein 41 g + Hórus 300 g; Kit Max Shape, Power 90 g + Shot Dry): ficam fora. Kit é outro produto.
- **Chocowheyfer Max (Mais Mu):** nome parecido, marca diferente. Não entra, não se liga à Max Titanium.

---

## O que só este artigo dá
- Proteína, açúcar total, açúcar adicionado e kcal de cada sabor da Power Protein Bar 41 g, da Power Protein Bar 90 g e da Power Protein Crisp, lidos na tabela de cada imagem.
- A conta por grama de proteína por formato, com o preço de tabela do dia e o teto de 10% do código, sem carrinho.
- A diferença entre a ficha ("até 13 g", "até 28 g") e a tabela, sabor a sabor.
- Estoque por sabor, sem número.

---

## Metadados sugeridos (contagens feitas com o texto deste briefing)
- **seo_title:** "Barra de proteína Max Titanium: proteína e preço por grama". 58 caracteres (limite de 60 para o título). Sem data, sem R$.
- **metaDescription (snippet):** "Com o código MAX10EMCASACOMCECILIA, até 10% OFF na Max Titanium. Power Protein Bar 41 g e 90 g e Crisp: proteína, açúcar e preço por grama." 139 caracteres (máximo 155). O código termina no caractere 34 (até o 100). "até 10% OFF" na primeira frase. Sem data com dia, sem R$, não abre com "Cupom <loja>".
- **description (subtítulo):** "Power Protein Bar de 41 g e 90 g e Power Protein Crisp, da Max Titanium: proteína, açúcar adicionado e preço por grama de proteína, pela tabela do rótulo e o preço de tabela." 174 caracteres (150 a 180).
- **Resposta rápida:** "A Crisp tem 15 g de proteína e a menor conta por grama: R$ 0,51. A Power Protein Bar de 90 g tem 27 a 29 g, e a de 41 g, 13 g (15 g no Bom Bom de Avelã com Coco). Todas têm açúcar pela tabela. Código MAX10EMCASACOMCECILIA: até 10% OFF." 53 palavras (40 a 60). Preço com R$ permitido na resposta rápida.
- **Quadro decision:** 1 frase em cada lado; sem R$ e sem markdown.
- **Título provisório:** "Barra de proteína Max Titanium: Power Protein Bar 41 g e 90 g e Crisp, pela tabela e pelo preço por grama de proteína".
- **Score:** A 64 e B 58 (estimativa; ver seção 4).

---

## Perguntas para o Bruno
*(Só o que é decisão dele.)*

1. **Bom Bom de Avelã com Coco, 41 g (15 g na tabela; a ficha diz "Até 13g").** **Recomendação:** usar a tabela (15 g) e escrever a diferença no texto. Aceita?
2. **Power 90 g (29 g em Milk Caramel, Napolitano e Frutas Vermelhas; a ficha diz "Até 28g").** **Recomendação:** usar a faixa da tabela (27 a 29 g) e não repetir o "até 28 g". Aceita?
3. **Top Whey Bar 41 g (outra linha da Max, 12 g, caixa de R$ 83,04).** **Recomendação:** fora desta pauta; se quiser, vira linha própria. Abrimos?
4. **Lactose e soja, com a página em duas leituras.** **Recomendação:** o artigo mostra as duas, sem "zero lactose" e sem "sem soja", e manda conferir o rótulo. Aceita, ou prefere retirar o campo de alergênicos do texto?
5. **Link de volta no BP1.** **Recomendação:** aplicar a linha da seção "Para a Fila" abaixo. Quer que entre já com o MX6 ou só depois da redação?

---

## Conflitos e lacunas
- **Proteína da 41 g Bom Bom de Avelã com Coco:** tabela 15 g, ficha "Até 13g". Escolha da tabela (pergunta 1).
- **Proteína da 90 g:** tabela 29 g em três sabores, ficha "Até 28g". Escolha da tabela (pergunta 2).
- **Lactose:** "CONTÉM LACTOSE" no campo de alergênicos e "NÃO CONTÉM LACTOSE" no aviso das três linhas. Registrado nas três fichas, sem escolher (pergunta 4).
- **Soja:** "Sem proteína de soja" nos destaques da 41 g e da 90 g e "CONTÉM DERIVADOS DE LEITE E SOJA" nos alergênicos das duas. A Crisp leva proteína isolada de soja nos crispies. Sem "sem soja" no texto (pergunta 4).
- **Glúten:** "CONTÉM GLÚTEN" em todas. Sem divergência.
- **"28 g":** não existe barra de 28 g. A busca "28g" volta vazia. Explicado como proteína da 90 g.
- **Preço por barra:** a loja só vende caixa. Preço por barra é conta nossa, não é preço de venda avulso.
- **Pix:** não lido. A meta de "5% Off no Pix" não é confirmada, e o texto não cita Pix.
- **Estoque:** muda. Reler no dia de publicar, sem número.
- **Chocowheyfer Max (Mais Mu):** homônimo, excluído.
- **Relatório do Bruno (não relido):** "Crisp, 44 g" confirmada na loja; os anúncios de parceria da Power Protein Crispy e o SERP de "barra de proteína max titanium" não foram relidos.
- **Black Friday:** o artigo de campanha cita a Power 41 g como brinde. Não é conflito de fato, mas a campanha pode mudar antes da publicação; este artigo não a usa.

---

## Leituras no dia (30/11/2026)

Todas em `https://www.maxtitanium.com.br/api/catalog_system/pub/products/search/` (API pública VTEX, sem login, user-agent de navegador, pelo menos 3 s entre requisições). Sem bloqueio (HTTP 200), exceto três buscas com espaço (`power protein`, `barra de proteina`, `protein bar`), que voltaram 400 e foram refeitas com uma palavra só.

- Buscas (com `?ft=`): `protein`, `proteina`, `barra`, `bar`, `crisp`, `titanium` e `28g` (a última vazia). Além das três que voltaram 400.
- Produtos (com `?fq=productId:`): `32` (Power Protein Bar 41G), `30` (Power Protein Bar 90G), `243` (Power Protein Crisp), `146` (Top Whey Bar 41g, só para o aviso da seção 5).
- Tabelas nutricionais (imagens `vteximg` da loja, lidas uma a uma): 9 da 41 g (`lojamaxtitanium.vteximg.com.br/arquivos/ids/169439` a `169495`), 9 da 90 g (`ids/169313` a `169369`), 6 da Crisp (`ids/169502` a `169537`).
- Total: 11 respostas JSON e 24 imagens (35 leituras bem-sucedidas).
- Páginas de produto em HTML: não lidas (a API trouxe a ficha e as tabelas).

---

## Para a Fila (seção 4, não editada)

**MX6 (30/11/2026): barra de proteína Max Titanium, GO do Bruno em 30/11.** Briefing em `02_Artigos/barra-de-proteina-max-titanium-power-protein-bar.md`. Busca: "barra de proteína max titanium" (crisp, dark chocolate truffle, tem açúcar, tabela nutricional, 90g, 41g, cookies, 28g); "power protein bar" (max titanium, 90g, 41g). Sem barra de 28 g no catálogo (a 28 g é a proteína da 90 g). Perguntas abertas: 1 (Bom Bom 41 g, 15 g na tabela), 2 (90 g até 28 g x tabela 27 a 29 g), 3 (Top Whey Bar fora), 4 (lactose e soja divergentes), 5 (link de volta no BP1, agora ou depois).

**Linha de mudança no artigo no ar (`barra-de-proteina-qual-escolher`, 14/11):** no `postParagraphs` que diz "A Max Titanium também vende barras de proteína", trocar por um texto com o link `/reviews/barra-de-proteina-max-titanium-power-protein-bar` na palavra "barras" (ex.: "A Max Titanium também vende [barras de proteína](/reviews/barra-de-proteina-max-titanium-power-protein-bar), com tabela e preço por grama de cada sabor. As regras do código da marca estão em [cupom Max Titanium](/cupons/max-titanium)."). Sem número, sem comparação e sem mudar a lista de lojas do artigo. Depois, `npm run validate:content` e o `test:build-output` do artigo.


---

# Rascunho (Job 2, 30/11/2026)

Redator: Job 2, 30/11/2026. Artigo só em PT, `reviewKind: guia`, `category: guias-praticos-utilidade`, `type: Guia de Escolha`. Todo preço deste rascunho é provisório e leva [RELER 01/12] na primeira menção (30/11 foi o último dia da Black Friday); o rodapé "Preços a reler em 01/12" lista cada um.

## Metadados

- **title (H1):** Barra de proteína Max Titanium: Power Protein Bar 41 g, 90 g e Crisp, com proteína, açúcar e preço por grama
- **seoTitle:** Barra de proteína Max Titanium: proteína e preço por grama
- **metaDescription:** Com o código MAX10EMCASACOMCECILIA, até 10% OFF na Max Titanium. Power Protein Bar 41 g e 90 g e Crisp: proteína, açúcar e preço por grama.
- **description (subtítulo):** Power Protein Bar de 41 g e 90 g e Power Protein Crisp, da Max Titanium: proteína e açúcar de cada sabor, e quanto custa o grama de proteína de cada linha.
- **slug:** barra-de-proteina-max-titanium-power-protein-bar
- **affiliate:** max-titanium · **coupon:** MAX10EMCASACOMCECILIA
- **editorialNote:** Ninguém da equipe provou as barras. Podemos receber comissão pelo código MAX10EMCASACOMCECILIA.

---

## Resposta rápida

A Crisp tem 15 g de proteína em todos os sabores. A Power Protein Bar de 90 g tem de 27 a 29 g. A de 41 g tem 13 g na maioria dos sabores e 15 g no Bom Bom de Avelã com Coco. Menor conta por grama: Crisp, R$ 0,51. Código MAX10EMCASACOMCECILIA: até 10% OFF.

---

## Lactose e soja: o que a loja declara

Se você evita lactose ou soja, não dá para decidir por uma página só da Max: cada linha declara o seu, e as de 41 g e de 90 g se contradizem na mesma página.

Na página da Power Protein Bar de 41 g, a loja informa: a lista de alergênicos traz "contém lactose" e o aviso do produto, "não contém lactose". Os destaques dizem "sem proteína de soja", e os alergênicos, "contém derivados de leite e soja". Também contém glúten.

Na página da Power Protein Bar de 90 g, a declaração é a mesma: os alergênicos trazem "contém lactose" e o aviso do produto, "não contém lactose"; os destaques dizem "sem proteína de soja", e os alergênicos, "contém derivados de leite e soja". Também contém glúten.

Na página da Power Protein Crisp, não há campo de alergênicos. O aviso diz "não contém lactose", mas os ingredientes listam soro de leite e caseína, e os crispies levam proteína isolada de soja. Também contém glúten.

As páginas das três linhas avisam que quem tem alergia ao leite ou intolerância à lactose deve evitar o consumo, e que o produto não é para gestantes, lactantes e crianças. Se é o seu caso, converse com um nutricionista antes de comprar e confira o rótulo da caixa que chegar.

---

## As três linhas lado a lado

A barra de 41 g e a Crisp custam quase o mesmo por barra; a de 90 g sai por quase o dobro e traz cerca do dobro da proteína. A Max só vende caixa fechada, com 12 barras na de 41 g e na Crisp e 8 na de 90 g. Conta nossa: o preço por barra do quadro é o da caixa dividido pelo número de barras. Proteína, calorias e açúcar valem para uma barra inteira, que é a porção da tabela nutricional.

**Tabela 1: as três linhas** (legenda: "Faixas de todos os sabores de cada linha, inclusive os esgotados. Preço do site em 01/12, no cartão, sem cupom e sem frete. Proteína, calorias e açúcar por barra, pela tabela nutricional de cada sabor.")

| Linha | Barras por caixa | Proteína por barra | Calorias por barra | Açúcares totais | Açúcar adicionado | Preço da caixa | Preço por barra |
|---|---|---|---|---|---|---|---|
| [Power Protein Bar 41 g](https://www.maxtitanium.com.br/power-protein-bar-41g/p) | 12 | 13 g (15 g no Bom Bom de Avelã com Coco) | 168 a 182 kcal | 1,4 a 3,8 g | 0,1 a 3,3 g | R$ 95,67 | R$ 7,97 |
| [Power Protein Bar 90 g](https://www.maxtitanium.com.br/power-protein-bar-08-un/p) | 8 | 27 a 29 g | 372 a 393 kcal | 1,9 a 7,8 g | 0,1 a 7,1 g | R$ 123,89 | R$ 15,49 |
| [Power Protein Crisp 44 g](https://www.maxtitanium.com.br/power-protein-crispy/p) | 12 | 15 g | 183 a 191 kcal | 1 a 7,6 g | 0,1 a 0,5 g | R$ 91,46 | R$ 7,62 |

O preço por barra não fecha a escolha, porque cada barra entrega uma quantidade diferente de proteína. A conta por grama de proteína está no capítulo de preço, mais abaixo.

---

## Power Protein Bar 41 g: 13 g por barra, e 15 g num sabor

Na barra de 41 g, só um sabor foge da regra: o Bom Bom de Avelã com Coco tem 2 g de proteína a mais que os outros oito. A página do produto fala em "até 13 g", mas a tabela nutricional desse sabor traz 15 g, e é a tabela que vale. O açúcar muda mais que a proteína: o Dark Chocolate Truffle tem o maior açúcar total e o maior adicionado da linha.

Vale para quem quer uma barra pequena, de lanche. Nos oito sabores de 13 g, o grama de proteína é o mais caro deste guia; se a conta por grama decide, vá de Bom Bom de Avelã com Coco ou troque de linha.

**Tabela 2: Power Protein Bar 41 g, por sabor** (legenda: "Por barra de 41 g, pela tabela nutricional de cada sabor. Estoque muda: confira no site.")

| Sabor | Proteína | Calorias | Açúcares totais | Açúcar adicionado | No site |
|---|---|---|---|---|---|
| Dark Chocolate Truffle | 13 g | 177 kcal | 3,8 g | 3,3 g | Disponível |
| Milk Caramel | 13 g | 172 kcal | 1,5 g | 1,1 g | Disponível |
| Morango Sensation | 13 g | 168 kcal | 1,5 g | 0,1 g | Esgotado |
| Peanut Butter | 13 g | 177 kcal | 1,5 g | 1 g | Disponível |
| Napolitano | 13 g | 178 kcal | 1,6 g | 1,1 g | Disponível |
| Chocolate com Coco | 13 g | 178 kcal | 1,5 g | 1,2 g | Disponível |
| Cookies | 13 g | 182 kcal | 1,4 g | 1,2 g | Esgotado |
| Bom Bom de Avelã com Coco | 15 g | 181 kcal | 1,5 g | 1,1 g | Disponível |
| Frutas Vermelhas | 13 g | 168 kcal | 2,5 g | 0,3 g | Disponível |

Link do capítulo (sponsored): "Ver a Power Protein Bar 41 g na Max Titanium" → https://www.maxtitanium.com.br/power-protein-bar-41g/p

---

## Power Protein Bar 90 g: 27 a 29 g numa barra só

Não existe barra de 28 g da Max: 28 g é a proteína da Power Protein Bar de 90 g em cinco sabores. O Bom Bom de Avelã com Coco fica 1 g abaixo, e Milk Caramel, Napolitano e Frutas Vermelhas, 1 g acima.

É a linha para quem quer mais proteína numa barra só e aceita a caixa de 8, com cada barra custando quase o dobro da de 41 g. Se 90 g é barra demais para um lanche, fique na de 41 g ou na Crisp. No açúcar, olhe o sabor: o Dark Chocolate Truffle tem bem mais açúcar adicionado que os outros.

**Tabela 3: Power Protein Bar 90 g, por sabor** (legenda: "Por barra de 90 g, pela tabela nutricional de cada sabor. Estoque muda: confira no site.")

| Sabor | Proteína | Calorias | Açúcares totais | Açúcar adicionado | No site |
|---|---|---|---|---|---|
| Dark Chocolate Truffle | 28 g | 388 kcal | 7,8 g | 7,1 g | Disponível |
| Milk Caramel | 29 g | 380 kcal | 2,5 g | 2,1 g | Disponível |
| Morango Sensation | 28 g | 372 kcal | 2,7 g | 0,2 g | Esgotado |
| Peanut Butter | 28 g | 388 kcal | 2,7 g | 2,2 g | Disponível |
| Napolitano | 29 g | 393 kcal | 1,9 g | 0,1 g | Disponível |
| Chocolate com Coco | 28 g | 392 kcal | 3,7 g | 2,8 g | Esgotado |
| Cookies | 28 g | 385 kcal | 3,2 g | 2,6 g | Disponível |
| Bom Bom de Avelã com Coco | 27 g | 381 kcal | 3,5 g | 2,7 g | Disponível |
| Frutas Vermelhas | 29 g | 375 kcal | 5,6 g | 0,7 g | Disponível |

Link do capítulo (sponsored): "Ver a Power Protein Bar 90 g na Max Titanium" → https://www.maxtitanium.com.br/power-protein-bar-08-un/p

---

## Power Protein Crisp 44 g: 15 g em todos os sabores

Na Crisp, a proteína não depende do sabor: os seis têm a mesma, numa barra de 44 g. É a linha de quem decide pela conta por grama, a mais baixa do guia, e não quer conferir sabor por sabor. Se você quer mais de 15 g numa barra só, só a de 90 g chega lá.

O açúcar adicionado fica baixo em todos os sabores, mas o total muda bastante: Cappuccino e Banoffee têm várias vezes o açúcar total do Cookies. E os crispies levam proteína isolada de soja, o que pesa para quem evita soja.

**Tabela 4: Power Protein Crisp 44 g, por sabor** (legenda: "Por barra de 44 g, pela tabela nutricional de cada sabor. Estoque muda: confira no site.")

| Sabor | Proteína | Calorias | Açúcares totais | Açúcar adicionado | No site |
|---|---|---|---|---|---|
| Cookies | 15 g | 188 kcal | 1 g | 0,2 g | Disponível |
| Dark Chocolate | 15 g | 184 kcal | 2,5 g | 0,1 g | Disponível |
| Frutas Vermelhas | 15 g | 186 kcal | 2,6 g | 0,4 g | Disponível |
| Milk Caramel | 15 g | 183 kcal | 1,5 g | 0,1 g | Disponível |
| Cappuccino | 15 g | 191 kcal | 6 g | 0,5 g | Esgotado |
| Banoffee | 15 g | 190 kcal | 7,6 g | 0,3 g | Esgotado |

Link do capítulo (sponsored): "Ver a Power Protein Crisp na Max Titanium" → https://www.maxtitanium.com.br/power-protein-crispy/p

---

## Barra de proteína Max Titanium tem açúcar?

Tem, nas três linhas: nenhuma tabela traz açúcar zero. O que muda é quanto, e a tabela separa dois números que não andam juntos, os açúcares totais e o açúcar adicionado. Na Crisp Cappuccino, quase nada do açúcar total é adicionado; no Dark Chocolate Truffle de 90 g, quase tudo é.

Se o que você acompanha é o açúcar adicionado, leia esse número na tabela do sabor, não o total. A Crisp tem as menores faixas de adicionado, e a barra de 90 g, a maior. Para restrição médica de açúcar vale o mesmo que para a lactose: a conversa com o nutricionista vem antes da compra.

---

## Preço por grama de proteína: a Crisp tem a menor conta

A Crisp tem a menor conta por grama de proteína, e os oito sabores de 13 g da barra de 41 g, a maior. A conta divide o preço da barra pela proteína do sabor; por isso as barras de 41 g e de 90 g aparecem mais de uma vez no quadro, uma para cada quantidade de proteína.

**Tabela 5: preço por grama de proteína** (legenda: "Preço por barra do primeiro quadro dividido pela proteína de cada sabor. A coluna 'Com o código' é a nossa conta com 10% de desconto sobre o preço do site, não um valor visto no carrinho.")

| Barra | Proteína por barra | R$ por grama de proteína | Com o código: R$ por grama de proteína |
|---|---|---|---|
| Power Protein Crisp 44 g, todos os sabores | 15 g | R$ 0,51 | R$ 0,46 |
| Power Protein Bar 41 g, Bom Bom de Avelã com Coco | 15 g | R$ 0,53 | R$ 0,48 |
| Power Protein Bar 90 g, Milk Caramel, Napolitano e Frutas Vermelhas | 29 g | R$ 0,53 | R$ 0,48 |
| Power Protein Bar 90 g, cinco sabores de 28 g | 28 g | R$ 0,55 | R$ 0,50 |
| Power Protein Bar 90 g, Bom Bom de Avelã com Coco | 27 g | R$ 0,57 | R$ 0,52 |
| Power Protein Bar 41 g, os outros oito sabores | 13 g | R$ 0,61 | R$ 0,55 |

Olhar só o preço da barra engana: a de 90 g custa quase o dobro da de 41 g, mas por grama de proteína a diferença é pequena, e o Bom Bom de Avelã com Coco de 41 g empata com os sabores de 29 g da de 90 g. Tirando os oito sabores de 13 g, as linhas ficam a poucos centavos umas das outras por grama.

---

## Cupom MAX10EMCASACOMCECILIA: até 10% OFF e como aplicar

O [cupom Max Titanium](/cupons/max-titanium) MAX10EMCASACOMCECILIA dá até 10% OFF no site da Max, em todas as formas de pagamento, e soma com as promoções do site. Digite o código no campo "Cupom de Desconto" do carrinho e confira o valor final antes de pagar. Na nossa conta de 10% sobre o preço do site, a barra de 41 g sai por R$ 7,18, a de 90 g por R$ 13,94 e a Crisp por R$ 6,86.

O frete grátis e os brindes da loja contam o valor depois do desconto. Se o carrinho está no limite de um dos dois, confira de novo depois de aplicar o código.

Link do capítulo (sponsored): "Ir para a Max Titanium" → https://www.maxtitanium.com.br/

---

## Qual barra escolher

A Crisp leva quem decide pela conta por grama, a de 90 g, quem quer mais proteína numa barra só, e a de 41 g, quem quer a barra pequena.

- Menor conta por grama de proteína: Power Protein Crisp, com 15 g em qualquer sabor.
- Mais proteína numa barra só: Power Protein Bar de 90 g; Milk Caramel, Napolitano e Frutas Vermelhas são os sabores com mais.
- Barra pequena: Power Protein Bar de 41 g; no Bom Bom de Avelã com Coco, a conta por grama empata com a mais baixa da de 90 g.
- Açúcar adicionado baixo: Crisp, em qualquer sabor; nas outras duas, confira a tabela do sabor.
- Restrição de lactose, soja ou açúcar: comece pelo capítulo de lactose e soja, no início.

Para comparar barras de outras lojas, veja [barra de proteína: qual escolher](/reviews/barra-de-proteina-qual-escolher).

**emphasis (um só, neste capítulo):** "Na hora de escolher barra, o nome da linha diz menos que a tabela do sabor: a proteína e o açúcar mudam de um sabor para outro."

---

## Perguntas frequentes

- Qual é o cupom da Max Titanium? É o MAX10EMCASACOMCECILIA, com até 10% OFF no site da Max, em todas as formas de pagamento. As regras estão na página do [cupom Max Titanium](/cupons/max-titanium).
- A Max Titanium tem barra de proteína de 28 g? Não. 28 g é a proteína da Power Protein Bar de 90 g em cinco sabores; a tabela dessa barra vai de 27 a 29 g conforme o sabor.
- Qual barra da Max Titanium tem mais proteína? A Power Protein Bar de 90 g. Os sabores com mais proteína estão no quadro do capítulo dela.
- A barra da Max Titanium é zero lactose? Não dá para afirmar nas barras de 41 g e de 90 g: a página de cada uma traz "contém lactose" nos alergênicos e "não contém lactose" no aviso. Na Crisp, o aviso diz "não contém lactose", mas os ingredientes listam soro de leite e caseína. O capítulo de lactose e soja mostra o que cada página declara.
- Qual barra da Max tem a menor conta por grama de proteína? A Power Protein Crisp, pelo preço do site. A ordem completa está no capítulo de preço por grama.

---

## decision

- **takeIf:**
  - Leve a Power Protein Crisp se a conta por grama de proteína decide e 15 g por barra bastam, em qualquer sabor.
  - Leve a Power Protein Bar de 90 g se quer mais proteína numa barra só: são de 27 a 29 g, conforme o sabor.
  - Leve a Power Protein Bar de 41 g se prefere a barra pequena, com 13 g de proteína, ou 15 g no Bom Bom de Avelã com Coco.
- **skipIf:**
  - Passe nas três linhas se precisa de produto sem lactose ou sem soja: as páginas da Max declaram lactose, leite e soja de formas que se contradizem, e a escolha pede o rótulo da caixa e a orientação de um nutricionista.
  - Passe nos sabores de 13 g da barra de 41 g se a conta por grama de proteína decide: é a mais alta do guia.

---

## relatedArticles sugeridos (6, todos publicados; só `{ slug }`)

1. `barra-de-proteina-qual-escolher`
2. `max-titanium-e-boa`
3. `whey-max-titanium-qual-escolher`
4. `pre-treino-max-titanium-horus-ou-egide`
5. `creatina-max-titanium-qual-pote`
6. `cupom-max-titanium-como-usar`

(Não entram `black-friday-max-titanium` nem kits.)

---

## Plano de imagens

Origem de todas as fotos: catálogo oficial da loja (VTEX, `lojamaxtitanium.vteximg.com.br/arquivos/ids/...`); crédito "Imagem: Max Titanium"; registrar origem e licença no vault conforme o Guia de mídia. Buscar, comprimir, montar a capa e subir ao CDN é o Job 6.

| # | Onde | O que mostra | Origem | alt sugerido | legenda sugerida | href |
|---|---|---|---|---|---|---|
| Capa | topo | Montagem das três caixas (41 g, 90 g e Crisp) lado a lado, modelo de capa de Guia de Escolha da Max; sem texto de preço | fotos oficiais `169433` (41 g Dark Truffle), `169307` (90 g, display) e `169497` (Crisp Cookies) | "Caixas da Power Protein Bar de 41 g e de 90 g e da Power Protein Crisp, da Max Titanium." | (sem legenda na capa) | n/a |
| 1 | cap. "Power Protein Bar 41 g" | Barra e caixa de 12, sabor Dark Chocolate Truffle (`Power-Protein-Bar-41g-Dark-Truffle`, id 169433) | foto oficial | "Caixa de 12 barras da Power Protein Bar 41 g da Max Titanium, sabor Dark Chocolate Truffle." | "Power Protein Bar 41 g. Imagem: Max Titanium." | link do produto 41 g |
| 2 | cap. "Power Protein Bar 41 g" | Tabela nutricional do Bom Bom de Avelã com Coco, 41 g (15 g de proteína, o número que diverge da ficha). Imagem da tabela que a loja publica para esse sabor (`32-796` na leitura; id exato entre 169439 e 169495, a confirmar no Job 6) | print/recorte da imagem oficial da tabela | "Tabela nutricional da Power Protein Bar 41 g sabor Bom Bom de Avelã com Coco: porção de 41 g com 15 g de proteína." | "Tabela nutricional do Bom Bom de Avelã com Coco, 41 g. Imagem: Max Titanium." | sem href |
| 3 | cap. "Power Protein Bar 90 g" | Display de 8 barras da 90 g (`POWER-DARK-90G-DISPLAY`, id 169307) | foto oficial | "Display da Power Protein Bar de 90 g da Max Titanium, sabor Dark Chocolate Truffle." | "Power Protein Bar 90 g. Imagem: Max Titanium." | link do produto 90 g |
| 4 | cap. "Power Protein Crisp 44 g" | Barra e embalagem, sabor Cookies (`PowerProteinCrisp-44g-Cookies`, id 169497) | foto oficial | "Power Protein Crisp de 44 g da Max Titanium, sabor Cookies." | "Power Protein Crisp 44 g. Imagem: Max Titanium." | link do produto Crisp |
| 5 (opcional) | cap. "Preço por grama" | Quadro nosso com a tabela 5, sem preço riscado, refeito em 01/12 com os preços relidos | quadro feito por nós | "Quadro com o preço por grama de proteína de cada barra da Max Titanium." | "Conta nossa a partir do preço de tabela." | sem href |

Nenhuma imagem repete a capa; cada foto é de um capítulo e do tema dele.

---

## Matriz de claims

Fonte de todas as linhas de rótulo e de catálogo: API pública VTEX da Max e tabelas nutricionais em imagem, lidas em 30/11/2026 (briefing, seções 5 e "Leituras no dia"). Preços relidos em 01/12, sem mudança.

| Afirmação no texto | Tipo | Fonte exata | Localização | Data | Status |
|---|---|---|---|---|---|
| 41 g: 13 g de proteína em oito sabores; 15 g no Bom Bom de Avelã com Coco | Rótulo | Tabelas dos sabores (imagens `32-*`, em especial `32-796`) | Linha "Proteínas" | 30/11 | [x] Aprovado |
| Ficha diz "até 13 g" e a tabela do Bom Bom traz 15 g; vale a tabela (dito uma vez) | Divergência ficha x tabela | Ficha produto `32`, "Destaques"; tabela `32-796` | Texto | 30/11 | [x] Decisão do Bruno (resposta 1) |
| 90 g: 27 a 29 g (27: Bom Bom; 28: cinco sabores; 29: Milk Caramel, Napolitano, Frutas Vermelhas) | Rótulo | Tabelas `30-*` | Linha "Proteínas" | 30/11 | [x] Aprovado; sem "até 28 g" (resposta 2) |
| Não existe produto de 28 g | Catálogo | Busca `?ft=28g` vazia (VTEX) | n/a | 30/11 | [x] Aprovado |
| Crisp: 15 g em todos os sabores; porção de 44 g | Rótulo | Tabelas `243-*` | Linha "Proteínas" | 30/11 | [x] Aprovado |
| Calorias e açúcares totais e adicionados por sabor e faixas por linha | Rótulo | Tabelas de todos os sabores | Linhas "Valor energético" e "Açúcares" | 30/11 | [x] Aprovado |
| "Tem açúcar": toda tabela traz açúcares totais acima de zero | Conta nossa sobre tabela | Tabelas | Linha "Açúcares totais" | 30/11 | [x] Sem juízo de saúde |
| Cappuccino Crisp: 6 g totais, 0,5 g adicionado; Dark Truffle 90 g: 7,8 g e 7,1 g | Rótulo | Tabelas `243-*` e `30-*` | Linha "Açúcares" | 30/11 | [x] Aprovado |
| Caixas de 12 (41 g, Crisp) e de 8 (90 g); sem barra avulsa | Catálogo | Nomes dos itens ("12 Unidades", "8 unidades", "12 unidades de 44g") | `items[].name` | 30/11 | [x] Aprovado |
| Preço da caixa: R$ 95,67, R$ 123,89, R$ 91,46 | Preço | API VTEX `Price` = `ListPrice` | `commertialOffer` | 30/11 e 01/12 | [x] relido 01/12, sem mudança |
| Preço por barra (tabela 1) e por grama de proteína (tabela 5) | Conta nossa | Caixa ÷ barras ÷ proteína | Aritmética | 30/11 | [x] Refeita pelo Job 3, bate; refazer com preço relido |
| Com o código: conta de 10% sobre o preço do site (por grama na tabela 5; por barra no capítulo do cupom) | Conta nossa | `couponsData.ts` e decisão do Bruno de 25/11 ("até 10% OFF") | Aritmética | 30/11 | [x] Dita como conta, não como carrinho |
| Código: campo "Cupom de Desconto"; vale em todas as formas de pagamento e soma com promoções do site | Cupom | Dossiê Max (Bruno, 14/10/2026; teste de checkout 14/10) | Dossiê, seção 1 | 14/10 | [x] Reconferir na revisão |
| Lactose: 41 g e 90 g com "contém lactose" nos alergênicos e "não contém lactose" no aviso; Crisp só com "não contém lactose" no aviso (a ficha `243` não tem campo de alergênicos) e soro de leite e caseína nos ingredientes | Alergênico divergente | Fichas `32`, `30` e `243` (JSON da API relido no Job 3) | `Alergênicos`, `Advertências` e `Ingredientes` | 30/11 | [x] Duas leituras escritas; sem "zero lactose" (resposta 4) |
| Soja: 41 g e 90 g "sem proteína de soja" nos destaques e "contém derivados de leite e soja" nos alergênicos; Crisp com proteína isolada de soja nos crispies | Alergênico divergente | Fichas `32`, `30` e `243` | `Destaques`, `Alergênicos`, ingredientes | 30/11 | [x] Sem "sem soja" (resposta 4) |
| Glúten: todas as linhas contêm | Alergênico | Fichas | `Alergênicos` | 30/11 | [x] Aprovado |
| Alergia ao leite ou intolerância à lactose devem evitar; não é para gestantes, lactantes e crianças | Advertência da ficha | Ficha `Advertências` das três linhas ("ESTE PRODUTO NÃO DEVE SER CONSUMIDO POR GESTANTES, LACTANTES E CRIANÇAS") | Texto | 30/11 | [x] Atribuído à página; conferido no JSON pelo Job 3. "Não substitui dieta equilibrada" saiu do texto (não muda a compra) |
| Frete grátis e brindes contam o valor depois do desconto do cupom | Regra da loja | Dossiê Max, políticas de frete e de brindes relidas em 30/11 (`max-titanium-reforco-fatos-3011`) | Dossiê, seção 1 | 30/11 | [x] Sem número no texto; acréscimo do Job 3 |
| Crisp: sabor "Dark Chocolate" | Catálogo | Tabela nutricional `243-1176` diz "Dark Chocolate"; o item da loja se chama "Dark Chocolate Truffle" | Título da tabela | 30/11 | [x] Vale a tabela |
| Estoque: Morango e Cookies (41 g), Morango e Chocolate com Coco (90 g), Banoffee e Cappuccino (Crisp) esgotados | Disponibilidade | API, `AvailableQuantity` | `commertialOffer` | 01/12 | [x] Sem número; relido 01/12 |
| "Recheio cremoso", "sabor", "textura", "BCAA", "TCM", "auxílio", "recuperação", "desempenho" | Alegação | Ficha | n/a | n/a | [ ] Fora do texto |
| Top Whey Bar | Outra linha | n/a | n/a | n/a | [ ] Fora (resposta 3) |
| Campanha de brinde da Black Friday | n/a | n/a | n/a | n/a | [ ] Não citada |
| Pix | n/a | n/a | n/a | n/a | [ ] Não citado |

---

## Preços a reler em 01/12

Cada item vem da API pública VTEX da Max (`Price`, caixa inteira, sem Pix, sem cupom). Reler os três, refazer tabelas 1 e 5 (por barra, por grama, "com o código"), a frase de preço por barra com o código no capítulo do cupom (R$ 7,18, R$ 13,94 e R$ 6,86), a resposta rápida (R$ 0,51), a ordem do capítulo de preço, o "decision" (a 41 g de 13 g como a mais cara por grama) e o estoque por sabor.

| Produto | URL | Número usado | Onde aparece |
|---|---|---|---|
| Power Protein Bar 41 g, caixa de 12 | https://www.maxtitanium.com.br/power-protein-bar-41g/p | R$ 95,67 (R$ 7,97 por barra; R$ 0,61 por g com 13 g; R$ 0,53 com 15 g) | tabelas 1 e 5 |
| Power Protein Bar 90 g, caixa de 8 | https://www.maxtitanium.com.br/power-protein-bar-08-un/p | R$ 123,89 (R$ 15,49 por barra; R$ 0,57, R$ 0,55 e R$ 0,53 por g) | tabelas 1 e 5 |
| Power Protein Crisp 44 g, caixa de 12 | https://www.maxtitanium.com.br/power-protein-crispy/p | R$ 91,46 (R$ 7,62 por barra; R$ 0,51 por g) | resposta rápida, tabelas 1 e 5 |

Contas "com o código" (10% sobre o preço de tabela, nunca visto no carrinho): R$ 7,18 e R$ 0,55 / R$ 0,48 (41 g); R$ 13,94 e R$ 0,52 / R$ 0,50 / R$ 0,48 (90 g); R$ 6,86 e R$ 0,46 (Crisp).

---

## Notas para o Job 3 e para depois da publicação

- Link de volta: em `barra-de-proteina-qual-escolher` (BP1), trocar o parágrafo "A Max Titanium também vende barras de proteína" pela linha da seção "Para a Fila" deste briefing. Fica para depois da publicação deste artigo (resposta 5); não editar o BP1 agora.
- Datas no corpo: uma só (legenda da tabela 1, 30/11). Reler 01/12 pode trocar a data.
- Linha de gestantes, lactantes e crianças: acréscimo meu no capítulo de lactose e soja, a partir da advertência da ficha lida na API; Job 3 pode tirar. (Job 3: conferida nas três fichas, fica.)
- Capítulo "Cupom ...": a frase "soma com as promoções do site" vem do dossiê de 14/10; reconferir antes de publicar.
- Tabelas de sabor trazem os esgotados; no quadro final, só os sabores disponíveis no dia da publicação.

---

## Revisão (Job 3, 30/11/2026)

**Veredito: APROVADO COM PENDÊNCIAS** (as pendências são só a releitura de 01/12). Conferido: as 24 linhas de sabor do rascunho contra a seção 5 do briefing (todas batem), 7 tabelas nutricionais relidas na imagem (41 g Bom Bom e Dark Truffle; 90 g Bom Bom, Milk Caramel e Dark Truffle; Crisp Cappuccino e Dark Chocolate), preço, caixa e estoque contra o JSON da API de 30/11, e toda a aritmética (por barra, por grama, com 10%).

### O que mudou (antes → depois)

1. **Lactose na Crisp (erro de fato).** "No campo de alergênicos, as três linhas contêm lactose" → só a 41 g e a 90 g têm o campo com "contém lactose"; a ficha da Crisp não tem campo de alergênicos, traz só "não contém lactose" no aviso, com soro de leite e caseína nos ingredientes. Corrigido no capítulo e na matriz. O briefing (matriz e "Conflitos e lacunas") diz "três linhas" e não foi editado.
2. **Resposta rápida.** Uma frase longa com ponto e vírgula mais duas → três frases, 59 palavras; o "até 10% OFF" e o R$ 0,51 ficam.
3. **Primeira frase de cada capítulo (C12).** "A Max vende barra só em caixa" → "A barra de 41 g e a Crisp custam quase o mesmo por barra; a de 90 g sai por quase o dobro..."; "Quem busca barra de 28 g não vai achar" → "Não existe barra de 28 g da Max: 28 g é a proteína..."; "Cada perfil tem uma saída" → a escolha por perfil em uma frase; o mesmo na 41 g, na Crisp e no preço.
4. **Número repetido (C6).** As faixas de proteína e os gramas de açúcar saíram da prosa dos capítulos de sabor e de açúcar ("6 g e 0,5 g", "7,8 g e 7,1 g" → "quase nada / quase tudo é adicionado"; "13 g em oito e 15 g" → "2 g a mais que os outros oito").
5. **Preço por barra duplicado.** A coluna "Com o código: preço por barra" da tabela 5 repetia R$ 13,94 em três linhas e R$ 7,18 em duas → saiu da tabela e virou uma frase no capítulo do cupom. Preço por barra sem código fica só na tabela 1.
6. **Título em pergunta (C14).** "Tem açúcar? O que a tabela mostra" → "Barra de proteína Max Titanium tem açúcar?" (igual ao banco de buscas). No FAQ, a pergunta de açúcar (duplicada com o capítulo) deu lugar a "Qual barra da Max Titanium tem mais proteína?", que estava no esqueleto.
7. **Frases confusas.** "Pela tabela e pelo preço de tabela", "a linha da 41 g aparece em mais de uma linha do quadro", "duas linhas que não andam juntas", "leia o rótulo da caixa que chegar... antes de comprar" e "Quando não escolher:" foram reescritas. "Preço de tabela" virou "preço do site" no corpo, para não confundir com a tabela nutricional.
8. **Orientação profissional e "o guia não decide".** Apareciam em cinco lugares → a orientação completa fica no capítulo de lactose e soja e no decision; açúcar, veredito e FAQ apontam para lá.
9. **decision.** "Ela é a mais cara por grama das três" (são seis linhas na conta) → "é a mais alta do guia". Sem R$ e sem markdown.
10. **Acréscimos e ajustes menores.** Frete grátis e brindes contam o valor depois do desconto (dossiê, políticas relidas em 30/11), sem número; soja dos crispies lembrada no capítulo da Crisp; "não substitui dieta equilibrada" saiu; legenda da tabela 1 com "no cartão, sem cupom e sem frete"; `titulo_provisorio` do frontmatter sem "pela tabela"; editorialNote "Não provamos" → "Ninguém da equipe provou".

### Checagens

- Itens 1 a 10: passam. Matriz conferida; aviso de nutricionista presente; editorialNote curto e sem data; links da loja relativos; código chamado de cupom (correto na Max); plano com 4 imagens no corpo além da capa.
- C1 passa (R$ 0,51, também na tabela 5). C2 passa: 1 data no corpo (30/11, legenda da tabela 1). C3 zero. C4 zero. C5 zero. C6 passa. C7 zero. C8: fotos de produto com href no plano. C9: "A loja informa:" 1, "Conta nossa:" 1. C10: Anexo Suplementos-Alimentos seguido. C11 sem conflito. C12 passa. C13, C13b, C13c e C13d passam. C14 passa.
- Contagens: resposta rápida 59 palavras; description 155 caracteres; metaDescription 139 (código termina no caractere 34); seoTitle 58.
- Leitura em voz alta (resposta rápida e capítulo da 90 g): soa como pessoa ajudando.
- Regras fixas: "até 10% OFF" sem percentual menor nem "varia"; conta com código dita como conta nossa; sem "zero lactose" nem "sem soja" como afirmação (as expressões só aparecem na pergunta do FAQ e na necessidade do leitor no decision); sem efeito no corpo; "ninguém usou" só no editorialNote.

### Pendente para 01/12

- Reler os três preços de caixa fora da campanha e refazer: tabelas 1 e 5, a frase de preço por barra com o código (capítulo do cupom), o R$ 0,51 da resposta rápida, a ordem da tabela 5, o empate "Bom Bom 41 g = 29 g da 90 g", o "quase o dobro" e o skipIf dos sabores de 13 g.
- Reler o estoque por sabor (coluna "No site") e trocar a data da legenda da tabela 1.
- Reconferir "soma com as promoções do site" (dossiê de 14/10) e a regra de frete e brindes depois do desconto.
- Job 6: nome do sabor da Crisp. A tabela nutricional diz "Dark Chocolate" e o item da loja, "Dark Chocolate Truffle"; o texto segue a tabela.
- Depois de publicar: link de volta no BP1 (seção "Para a Fila").

## Revisão externa aplicada (30/11/2026)

- Resposta rápida: abre com a proteína de cada linha sem esconder a exceção ("A Crisp tem 15 g de proteína em todos os sabores. A Power Protein Bar de 90 g tem de 27 a 29 g. A de 41 g tem 13 g na maioria dos sabores e 15 g no Bom Bom de Avelã com Coco."), mais a conta por grama (R$ 0,51 [RELER 01/12]) e o código; saiu a frase "todas têm açúcar" e o "veja os quadros" (58 palavras).
- Capítulo de lactose e soja: título "Lactose e soja: o que a loja declara"; um parágrafo por linha (41 g, 90 g e Crisp), cada um com o que a página daquela linha declara, mais uma frase de abertura. A frase "a mesma página avisa" virou "as páginas das três linhas avisam".
- FAQ de lactose: diz a quais linhas a divergência se aplica (41 g e 90 g: "contém lactose" nos alergênicos e "não contém lactose" no aviso; Crisp: "não contém lactose" no aviso e soro de leite e caseína nos ingredientes).
- `decision`: o skipIf de lactose e soja deixou de dizer "duas leituras" para as três linhas.

## Capa e imagens (Job 6, aprovado por Bruno em 30/11/2026)

Lote local: `docs/auditoria-capas/lote-20261130-max-mx5-mx8/` (não versionado). Upload ao CDN e integração: no Job 4, em 01/12.

- **Capa:** `/images/reviews/max-titanium/barra-de-proteina-max-titanium-power-protein-bar-capa.webp` (arquivo `out/barra-de-proteina-max-titanium-power-protein-bar-capa.webp`, sha256 `aae24c265315a6f3edf2d125a99cc65f70f4984826665f39b19b5e179a879424`), `imageFit: "contain"`.
  - alt: Caixa da Power Protein Bar 41 g sabor Dark Chocolate Truffle e display da Power Protein Bar 90 g, ambas da Max Titanium, com a barra da Power Protein Crisp 44 g abaixo.
  - origem: Imagem: Max Titanium (catálogo VTEX público) (https://lojamaxtitanium.vteximg.com.br/arquivos/ids/169433/Power-Protein-Bar-41g-Dark-Truffle.jpg?v=639264780961570000, 2026-11-30); Imagem: Max Titanium (catálogo VTEX público) (https://lojamaxtitanium.vteximg.com.br/arquivos/ids/169307/POWER-DARK-90G-DISPLAY.png?v=639264764044070000, 2026-11-30); Imagem: Max Titanium (catálogo VTEX público) (https://lojamaxtitanium.vteximg.com.br/arquivos/ids/169497/PowerProteinCrisp-44g-Cookies.png?v=639264789436700000, 2026-11-30)
- **Corpo, Power Protein Bar 41 g:** `/images/reviews/max-titanium/barra-de-proteina-max-titanium-power-protein-bar-41g-barra.webp` (sha256 `1dcec636ca1539cdf8d3210a4ca0ed175e9d057cd240c4c1d341256de2b058e4`), aspectRatio 2.7526
  - alt: Barra da Power Protein Bar 41 g da Max Titanium, sabor Dark Chocolate Truffle.
  - legenda: Power Protein Bar 41 g, sabor Dark Chocolate Truffle. Imagem: Max Titanium.
  - origem: url: https://lojamaxtitanium.vteximg.com.br/arquivos/ids/169434/Power-Protein-Bar-41g-Dark-Truffle-barra.jpg?v=639264780961700000; pagina: https://www.maxtitanium.com.br/power-protein-bar-41g/p; data: 2026-11-30; credito: Imagem: Max Titanium (catálogo VTEX público)
- **Corpo, Power Protein Bar 41 g:** `/images/reviews/max-titanium/barra-de-proteina-max-titanium-power-protein-bar-41g-tabela-bom-bom.webp` (sha256 `b3d1c4c2002aa5f8fe65ce2fd159e138df05ebce48f1e2a70db780e569d210c3`), aspectRatio 2.2473
  - alt: Tabela nutricional da Power Protein Bar 41 g sabor Bom Bom de Avelã com Coco: porção de 41 g com 15 g de proteína.
  - legenda: Tabela nutricional do Bom Bom de Avelã com Coco, 41 g. Imagem: Max Titanium.
  - origem: url: https://lojamaxtitanium.vteximg.com.br/arquivos/ids/169488/Power-Protein-Bar-41g-bom-bom-de-avela-com-coco-Tabela-Nutricional.jpg?v=639264780965100000; pagina: https://www.maxtitanium.com.br/power-protein-bar-41g/p; data: 2026-11-30; credito: Imagem: Max Titanium (catálogo VTEX público)
- **Corpo, Power Protein Bar 90 g:** `/images/reviews/max-titanium/barra-de-proteina-max-titanium-power-protein-bar-90g-unidade.webp` (sha256 `107bdbf1738054906c4f149dbff3b03fd29c33a88f461648fe1eb3e60c35af49`), aspectRatio 2.6559
  - alt: Barra da Power Protein Bar 90 g da Max Titanium, sabor Dark Chocolate Truffle.
  - legenda: Power Protein Bar 90 g. Imagem: Max Titanium.
  - origem: url: https://lojamaxtitanium.vteximg.com.br/arquivos/ids/169308/POWER-DARK-90G.png?v=639264764044270000; pagina: https://www.maxtitanium.com.br/power-protein-bar-08-un/p; data: 2026-11-30; credito: Imagem: Max Titanium (catálogo VTEX público)
- **Corpo, Power Protein Crisp 44 g:** `/images/reviews/max-titanium/barra-de-proteina-max-titanium-power-protein-bar-crisp-44g.webp` (sha256 `440194174428b1b6af35208a7be2ba10a8e5f1251ed9d4e297e6a6ed01efd97a`), aspectRatio 1.0886
  - alt: Display de caixas da Power Protein Crisp 44 g da Max Titanium, sabor Cookies, com barras na frente.
  - legenda: Power Protein Crisp 44 g, sabor Cookies. Imagem: Max Titanium.
  - origem: url: https://lojamaxtitanium.vteximg.com.br/arquivos/ids/169496/POWER-PROTEIN-CRISP-41G---COOKIES.jpg?v=639264789436200000; pagina: https://www.maxtitanium.com.br/power-protein-crispy/p; data: 2026-11-30; credito: Imagem: Max Titanium (catálogo VTEX público)
- Quadros de preço do plano: depois da releitura de 01/12.

## Releitura de preços (01/12/2026)

API pública VTEX da Max, `Price`, sem Pix e sem cupom. As três caixas seguem com o preço de 30/11: R$ 95,67 (41 g), R$ 123,89 (90 g) e R$ 91,46 (Crisp), com `Price` igual a `ListPrice`. Tabelas 1 e 5, a resposta rápida e as contas com o código não mudam; saíram as marcas `[RELER 01/12]` do texto e a legenda da tabela 1 passou a 01/12.

Estoque: o Cappuccino da Crisp esgotou desde 30/11 (a tabela da Crisp passou a "Esgotado"). Os demais esgotados são os mesmos de 30/11. Reler o estoque no dia de publicar.

## Job 4 (01/12/2026)

- **Arquivo e id:** `content/reviews/barra-de-proteina-max-titanium-power-protein-bar.json`, id 1631. Mesmos campos de data e `isNew` do Job 4 da MX8.
- **Afiliado:** `affiliate` "max-titanium" e `coupon` MAX10EMCASACOMCECILIA. Sem `cta`: o link "Ir para a Max Titanium" do rascunho ficou em `links` da seção do cupom, como botão sponsored.
- **Resposta rápida:** saiu "R$ 0,51" (regra da resposta rápida: sem R$); a frase ficou "Na conta por grama, a Crisp fica na frente." 59 palavras. A conta de 0,51 continua na tabela 5.
- **Imagens:** o plano do rascunho (caixa de 41 g e display de 90 g) foi trocado pelo que o Job 6 aprovou (`corpo/` do lote e `MAPA-4-ROTAS-E-ALTS.json`): barra de 41 g e tabela do Bom Bom na seção "Power Protein Bar 41 g" (2 fotos em `images`), barra de 90 g na sua seção, display da Crisp na sua. Foto da barra de 41 g, de 90 g e da Crisp com `href` para o produto (plano); tabela do Bom Bom sem `href`. Capa do Job 6.
- **Relacionados:** 6, todos publicados em PT.
- **Pontos de interpretação:** nenhum outro. Preços e estoque do rascunho já com a releitura de 01/12 (Crisp Cappuccino esgotado).

## Job 5 (01/12/2026)

Lote combinado na branch `feat/lote-0112-dp-bk-mx` (DP1, DP2, BK1 a BK3, MX5 a MX8). Mídia: as 33 imagens aprovadas no Job 6 foram copiadas com o hash conferido para `public/`, entraram no `data/media-manifest.json` (só inserções), subiram ao CDN por FTPS (GO do Bruno em 01/12: "pode concluir os jobs que faltam"), foram verificadas por HTTPS (`verified`) e entraram no mapa de entrega. Gates: `build-index`, `typecheck`, `validate:content` (sem erro; aviso do "17500" na MX5, que é nome de produto), `test-delivery-integration`, `phase5-export --check`, `npm run build` (todos os testes) e `test-review-delivery-html` passaram. A página da MX8 foi aberta no navegador (servidor local): capa, sumário, cupom e imagens pelo CDN. Status: pronto para deploy, que depende do GO do Bruno.
