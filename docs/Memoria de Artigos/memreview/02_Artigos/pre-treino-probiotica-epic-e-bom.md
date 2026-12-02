---
titulo_provisorio: "Pré-treino Probiótica Epic: 200 mg de cafeína por porção, preparo e custo por dose"
seo_title: "Pré-treino Probiótica Epic: 200 mg de cafeína por porção"
meta_description: "PRO10EMCASACOMCECILIA: até 10% OFF na Probiótica. O Epic 300 g declara 200 mg de cafeína por porção de 5 g, pelo rótulo."
slug_sugerido: "pre-treino-probiotica-epic-e-bom"
parceiro: "[[Probiotica]]"
pauta_id: "PB2"
category: "guias-praticos-utilidade"
reviewKind: "guia"
type: "Guia de Produto"
anexo_tipo: "Anexo-Suplementos-Alimentos"
status: "pronto-para-deploy"
responsavel: "Gemini"
proxima_acao: "abrir-pr-e-merge"
bloqueado_por: ""
score_autoridade: 70
score_conversao: 60
score_ponderado_total: 68
data_criacao: "2026-12-01"
i18n_cluster: null
translationKey: null
modo_i18n: "somente-pt"
idioma_fonte: "pt"
idiomas_alvo: []
status_i18n: "nao-aplicavel"
parceiro_slug: "probiotica"
affiliate: "probiotica"
coupon: "PRO10EMCASACOMCECILIA"
---

# Briefing de Pauta: Pré-treino Probiótica Epic 300 g (PB2)

Pauta PB2 da Frente B da Probiótica, com GO do Bruno em 30/11/2026 (linha da Fila, bloco "Probiótica, Frente B"). Briefing feito em 01/12/2026, depois da leitura do catálogo, do rótulo e do carrinho do mesmo dia. Os fatos saem de [[probiotica-reforco-fatos-0112]] (seção 5.2 e seção 3.3 e 4 das leituras). Nesta rodada, a ficha do Epic foi relida na API pública da VTEX. Ninguém do site usou o produto.

**Estado da pesquisa (01/12/2026):** ficha e preço do Epic lidos na VTEX (mesmo preço do pote nos seis sabores); rótulo (tabela e porção) lido na página da loja e nas leituras do reforço; carrinho com o código lido no reforço de 01/12. Não há versão sem cafeína nem sachê do Epic, e a busca por elas recebe resposta honesta no texto.

**Achado que muda a pauta:** a ficha da loja (descrição da página) usa "energia, foco e resistência" e "suporte energético" para a taurina. Nada disso entra: é alegação de desempenho da loja. O texto usa só a porção, a cafeína e a taurina em miligramas, como o rótulo declara. Segundo achado: no carrinho de 01/12, o código tirou R$ 1,78 do pote (R$ 88,89 para R$ 87,11), algo perto de 2% do preço exibido. A regra de 25/11 proíbe escrever o percentual e manda usar o valor em reais. Por isso o artigo mostra os reais. Vai como pergunta ao Bruno (seção 5).

**Risco regulatório:** médio. A cafeína e a taurina têm aviso de idade e de gestação no rótulo, e a ficha tem alegação de desempenho. Entram o rótulo, os avisos com "A loja informa:" e o preço do dia, sem efeito, sem "é bom" como fato e sem promessa de energia ou de foco.

---

## Busca

Consultas do autocompletar do reforço e da sessão de 30/11 (`https://suggestqueries.google.com/complete/search?client=firefox&hl=pt-BR&gl=br&q=...`), lidas em [[Pesquisas-de-Pauta]] (seção "Probiótica: Frente B, hipercalórico e pré-treino (30/11/2026)"):

- "epic probiotica" → para que serve, pré treino, frutas vermelhas, tabela nutricional, 300g, "pre workout epic probiotica". Resposta: porção, cafeína por porção, sabores e tabela, pelo rótulo.
- "pré treino probiotica" → frutas vermelhas, epic, sachê, maçã verde, melancia, é bom, tabela nutricional, sem cafeína, 300g.
- "pré treino probiotica sem cafeína" (consulta da pauta): o Epic tem cafeína em todas as porções e não há versão sem ela. Resposta honesta no texto: a loja não vende o pré-treino sem cafeína. Como alternativa para quem não quer cafeína, aparece a Beta Alanina 100% Pure 150 g, que é aminoácido isolado, sem cafeína, pela ficha da loja.
- "pré treino probiotica sachê" (consulta da pauta): a loja não vende o Epic em sachê; só o pote de 300 g. Resposta: "não há sachê", sem comparação.
- "é bom" (sugestão): sem "é bom" no título nem como fato. Responde-se com o que o rótulo diz.
- "maçã verde" e "sabor maçã verde" (sugestões): o Epic não tem esse sabor. Ele aparece no pré-treino M5, que fica fora desta pauta (ver Conflitos).
- Não rodadas nesta rodada: o autocompletar de 01/12 não foi refeito; as consultas acima são as de 30/11 (Pesquisas-de-Pauta).

Intenção da busca: quanta cafeína por porção, como preparar, o que vem na tabela, quanto custa cada porção e se existe versão sem cafeína ou em sachê. A resposta existe no rótulo e no preço, e o texto responde nessa ordem.

---

## Canibalização

**Existente que toca o tema:** nenhum artigo no ar cita o Epic (busca em `content/reviews/*.json` e em `02_Artigos/` em 01/12). O pré-treino da Max Titanium (`pre-treino-max-titanium-horus-ou-egide`) é de concorrente: sem link, sem cupom e sem reputação.

**Divisão de buscas:**

| Busca | Quem responde | Motivo |
|---|---|---|
| "epic probiotica", "epic probiotica 300g", "epic probiotica tabela nutricional", "pre workout epic probiotica" | `pre-treino-probiotica-epic-e-bom` (este, novo) | Produto e tabela do Epic |
| "pré treino probiotica" (sem cafeína, sachê, melancia, frutas vermelhas) | Este artigo, respondido pelo rótulo e pela oferta da loja | Mesma linha de pré-treino, sem concorrência de artigo |
| "probiotica é boa", "probiotica é confiável" | `probiotica-e-boa`, `probiotica-e-confiavel` (existentes) | Marca inteira; o artigo novo linka para eles e não repete a reputação |
| "cupom probiotica", "probiotica cupom como usar" | `cupom-probiotica-como-usar` (existente) | Passo a passo do código; o artigo novo só cita o código e o link |

**Links de ida (este artigo para os outros):** `/cupons/probiotica` (código e página da loja); `/reviews/cupom-probiotica-como-usar` (uso do código no carrinho); `/reviews/probiotica-e-boa` (a loja como um todo). Sem link para `pre-treino-max-titanium-horus-ou-egide` nem para `max-titanium-ou-probiotica`: a Max é concorrente.

**Links opcionais de outras parceiras (pré-treino, sem comparação de "qual é melhor"):** `pre-treino-exquenta-mais-mu-e-bom` e `pre-treino-black-skull-bope-ou-bone-crusher`, uma linha no fim, para quem procura outro pré-treino. Job 2 decide se entra.

**Linha de volta (item para a seção 4 da Fila, sem executar):** nenhum artigo no ar precisa de mudança. Só se o Job 2 criar o link de `probiotica-e-boa` para este.

---

## O que só este artigo dá

- A cafeína por porção de 5 g (200 mg), a beta-alanina (2.000 mg) e a taurina (1.200 mg), pelo rótulo, com o modo de preparo em 150 mL de água gelada. Nenhum artigo do site traz esses números para o Epic.
- Custo por dose (porção de 5 g) nos três preços do dia: cartão R$ 1,48 (R$ 88,89 em 60 porções), com o código R$ 1,45 (R$ 87,11) e Pix R$ 1,44 (R$ 86,22). Conta nossa, com a porção escrita.
- A resposta honesta às três buscas de versão: "sem cafeína" (só Beta Alanina 100% Pure 150 g, sem cafeína e com 75 porções de 2 g, a R$ 0,80 por porção no cartão de 01/12, sem código), "sachê" (não existe) e "maçã verde" (não existe no Epic).
- Os seis sabores à venda do Epic, com o preço igual nos seis, e os avisos de idade e de gestação do rótulo, com a frase de quem não deve tomar.

---

## 1. Esqueleto do artigo (para o Job 2)

*(Uma linha por capítulo. Números são do rótulo e do preço do dia, com a data.)*

- **Resposta rápida (40 a 60 palavras):** ver "Metadados sugeridos". Diz o produto, os 200 mg por porção de 5 g, o modo de preparo, o código com "até 10% OFF" e o aviso de idade. Sem "é bom".
- **Avisos do rótulo (antes dos números):** caixa "A loja informa:" com: indicado para maiores de 19 anos; não deve ser consumido por gestantes, lactantes e crianças; "LACTOSE: Não contém"; "NÃO CONTÉM GLÚTEN"; "PODE CONTER LEITE, OVO E SOJA"; edulcorante sucralose e corantes artificiais conforme o sabor. Recomendação de procurar médico ou nutricionista, especialmente quem tem sensibilidade à cafeína (fecho do texto, nosso).
- **Como ler a porção:** 5 g (1 dosador raso), 60 porções por pote de 300 g. Preparo: diluir a porção em 150 mL de água gelada. Uso: "A loja informa: consumir antes do treino, conforme a embalagem". Sem número de dose fora do rótulo.
- **Tabela da porção (Limão, única lida):** cafeína 200 mg, beta-alanina 2.000 mg, taurina 1.200 mg, valor energético não significativo. Os outros cinco sabores não têm tabela lida (ver Conflitos).
- **Custo por dose:** tabela de três linhas (cartão, código, Pix) com o preço exibido do dia e o preço por porção. Sem riscado, sem "de".
- **Beta-alanina sem cafeína (alternativa):** uma seção curta, com o produto da ficha, o preço por porção no cartão e a frase "a loja informa: aminoácido isolado, sem cafeína".
- **Sabores à venda:** os seis sabores (Brazilian Fruits, Frutas Vermelhas, Guaraná com Laranja, Limão, Melancia e Tipo Energético), sem avaliação de sabor. Sem contagem de unidade.
- **Preço e cupom:** "Com o código PRO10EMCASACOMCECILIA, até 10% OFF" e os reais do carrinho de 01/12 (ver pergunta 2). O código copia e leva à loja (link de afiliado da loja, sponsored).
- **Quem escolhe o quê:** quadro "Leve se / Passe se" (ver Metadados).
- **FAQ:** "Epic tem quantos mg de cafeína?"; "Epic tem versão sem cafeína?" (não: resposta com a Beta Alanina); "Epic tem sachê?" (não); "Epic tem sabor maçã verde?" (não entre os seis).
- **Links:** `/cupons/probiotica`; `/reviews/cupom-probiotica-como-usar`; `/reviews/probiotica-e-boa`. Links de produto para a loja, sponsored.

---

## 2. Leituras no dia (01/12/2026)

**API VTEX (catálogo público, sem login, sem carrinho), lida nesta rodada:**

- `https://www.probiotica.com.br/api/catalog_system/pub/products/search/epic-300g/p` (Pré-Treino Epic 300g: seis SKUs e preço exibido de R$ 88,89 em cada, `ListPrice` R$ 115,70, descrição com a ficha; a leitura de disponibilidade mostra quantidade alta nos sabores, sem número no texto).

**Lidas no reforço de 01/12 (não refeitas aqui; ver [[probiotica-reforco-fatos-0112]]):**

- Página do produto `/epic-300g/p`: preço no cartão (R$ 88,89 em 5x sem juros), no Pix (R$ 86,22), o modo de preparo e a faixa de idade.
- Rótulo (tabela e verso) do Limão, leitura do reforço: 200 mg de cafeína, 2.000 mg de beta-alanina, 1.200 mg de taurina por porção de 5 g; 60 porções; avisos de idade e de gestação; alergênicos.
- Carrinho VTEX com `PRO10EMCASACOMCECILIA`, 01/12: R$ 88,89 para R$ 87,11 (`-R$ 1,78`).
- Categoria pré-treino (vitrine): 100% Pure Beta Alanina 150 g (`/100-pure-beta-alanina-150g/p`), R$ 59,89 no cartão, 75 porções de 2 g, aminoácido isolado sem cafeína.

**Total desta rodada:** 1 chamada de API (VTEX). Nenhum acesso ao carrinho nem a login. Nenhum bloqueio.

**Autocompletar:** o do reforço de 30/11 (ver Busca); nada novo nesta rodada.

---

## 3. Metadados sugeridos

**Título (`titulo_provisorio`):** "Pré-treino Probiótica Epic: 200 mg de cafeína por porção, preparo e custo por dose".

**`seo_title`:** "Pré-treino Probiótica Epic: 200 mg de cafeína por porção" (56 caracteres; limite de 60).

**`metaDescription` (snippet):** "PRO10EMCASACOMCECILIA: até 10% OFF na Probiótica. O Epic 300 g declara 200 mg de cafeína por porção de 5 g, pelo rótulo."
- Contagem: 120 caracteres (limite 155). Código termina no caractere 21 (limite 100). Primeira frase traz o código exato e "até 10% OFF". Sem data com dia, sem R$, sem "Cupom Probiótica" no início.

**`description` (subtítulo):** "Pelo rótulo, o Epic 300 g traz 200 mg de cafeína, 2.000 mg de beta-alanina e 1.200 mg de taurina por porção de 5 g. Veja o preparo, os avisos da loja e o preço por porção."
- Contagem: 171 caracteres (faixa de 150 a 180).

**Resposta rápida (40 a 60 palavras):** "O Epic 300 g da Probiótica declara 200 mg de cafeína por porção de 5 g, um dosador raso diluído em 150 mL de água gelada, com 60 porções por pote. Com o código PRO10EMCASACOMCECILIA, até 10% OFF, o pote saiu de R$ 88,89 para R$ 87,11 em 01/12. A loja informa: indicado para maiores de 19 anos."
- Contagem: 58 palavras, com o código contado como uma palavra. Confirmar no Job 2 com o mesmo critério. Sem "é bom" e sem efeito.

**Quadro `decision` (leve se / passe se, 1 a 3 frases cada, sem R$, sem markdown):**

- `takeIf`: "Leve o Epic se você quer o pré-treino da própria loja, com 200 mg de cafeína e 2.000 mg de beta-alanina por porção de 5 g, pelo rótulo." / "Leve a Beta Alanina 100% Pure 150 g se você quer só o aminoácido, sem cafeína, e não quer taurina nem cafeína na mesma porção."
- `skipIf`: "Passe no Epic se você não quer cafeína: a loja não vende o pré-treino sem ela, e a porção de 5 g já traz 200 mg." / "Passe na Beta Alanina 150 g se você quer o pré-treino completo, porque ela traz só beta-alanina."

**Categoria e tipo:** `category` guias-praticos-utilidade, `reviewKind` guia (classe editorial pelo guia de Guias & Análises; sem uso nosso do produto). `type` sugerido: "Guia de Produto", o mesmo do MX5.

**Imagem:** a capa é do Job 6. Foto de produto só da loja, sem pessoa em uso; a URL da foto não foi lida nesta rodada (ver Conflitos).

**Pontuação ponderada (estimativa):**

| Critério | Peso | Nota | Justificativa |
|---|---|---|---|
| Dor / dúvida real | 25 | 14 | "epic probiotica" com 10 sugestões e "pré treino probiotica" com "sem cafeína" e "sachê" |
| Demanda | 20 | 10 | Sinal do autocompletar; sem GSC nem Bing nesta rodada |
| Valor exclusivo | 20 | 16 | Cafeína por porção, custo por dose nos três preços do dia e resposta às versões que não existem |
| Necessidade de visita | 15 | 12 | A conta por porção e a resposta sobre versão mudam a decisão |
| Contribuição para cluster | 10 | 8 | Liga o Epic à marca (`probiotica-e-boa`) e ao cupom |
| Viabilidade | 10 | 8 | Ficha e rótulo lidos; a alegação de desempenho sai, e o texto não depende dela |
| **Total** | **100** | **68** | |

---

## 4. Matriz de Claims & Afirmações Planejadas

> *Regra: sem "é bom", sem efeito, sem energia, foco ou desempenho. Todo número com fonte exata.*

Abreviações de fonte: R-L = rótulo do Limão (leitura do reforço de 01/12); P-E = página `/epic-300g/p` e API VTEX de 01/12; C-01 = carrinho VTEX de 01/12; B-A = Beta Alanina 150 g (vitrine).

| Afirmação planejada no artigo | Rótulo no texto | Tipo de dado | Fonte exata | Localização | Data consulta | Pode publicar? |
|---|---|---|---|---|---|---|
| Pré-Treino Epic 300 g | Nome do produto | Fato do catálogo | VTEX `productName` | Nome | 01/12 | [x] Sim |
| Porção de 5 g (1 dosador raso), 60 porções por pote de 300 g | A loja informa: | Fato do rótulo | R-L | Topo da tabela | 01/12 | [x] Sim |
| 200 mg de cafeína por porção de 5 g | A loja informa: | Fato do rótulo | R-L; ficha `200mg` | Linha Cafeína | 01/12 | [x] Sim, por porção (não "por dose" sem a porção ao lado) |
| 2.000 mg de beta-alanina por porção | A loja informa: | Fato do rótulo | R-L; ficha `Beta Alanina 2g` | Linha beta-alanina | 01/12 | [x] Sim |
| 1.200 mg de taurina por porção | A loja informa: | Fato do rótulo | R-L; ficha `Taurina 1.200mg` | Linha taurina | 01/12 | [x] Sim, só o número; a frase "suporte energético" da ficha não entra |
| Modo de preparo: um dosador raso em 150 mL de água gelada | A loja informa: | Modo de preparo | R-L | Modo de preparo | 01/12 | [x] Sim |
| "Consumir antes do treino, conforme a embalagem" | A loja informa: | Uso da ficha | P-E (`Como usar`) | Uso | 01/12 | [x] Sim, com o prefixo |
| Valor energético não significativo (tabela do Limão) | A loja informa: | Fato do rótulo | R-L | Tabela | 01/12 | [x] Sim, só no Limão |
| Indicado para maiores de 19 anos | A loja informa: | Advertência do rótulo | R-L; P-E | Caixa de avisos | 01/12 | [x] Sim, com a frase do rótulo |
| Não deve ser consumido por gestantes, lactantes e crianças | A loja informa: | Advertência do rótulo | R-L | Caixa de avisos | 01/12 | [x] Sim |
| "LACTOSE: Não contém"; "NÃO CONTÉM GLÚTEN"; "PODE CONTER LEITE, OVO E SOJA" | A loja informa: | Alergênico do rótulo | R-L | Alergênicos | 01/12 | [x] Sim |
| Sucralose e corantes artificiais conforme o sabor; tartrazina no Limão | A loja informa: | Fato do rótulo | R-L (Limão); demais sabores não lidos | Ingredientes | 01/12 | [x] Só o Limão; ver Conflitos |
| Preço do pote: R$ 88,89 no cartão (5x sem juros) e R$ 86,22 no Pix | Preço exibido | Preço | P-E; API VTEX `Price` | Card do produto | 01/12 | [x] Sim, sem o "de" riscado |
| Com o código, o pote sai de R$ 88,89 para R$ 87,11 | Conta do carrinho, em reais | Preço no carrinho | C-01 | Carrinho | 01/12 | [x] Sim, em reais; percentual proibido (ver pergunta 2) |
| Custo por dose (porção de 5 g): R$ 1,48 cartão; R$ 1,45 com código; R$ 1,44 Pix | Conta nossa, com a porção escrita | Conta (preço / 60) | P-E e C-01 | Tabela de custo | 01/12 | [x] Com a porção escrita |
| Beta Alanina 100% Pure 150 g: sem cafeína, 75 porções de 2 g, R$ 59,89 no cartão | A loja informa: | Fato da ficha | B-A | Alternativa | 01/12 | [x] Só pela ficha; sem código (não testado) |
| Beta Alanina 150 g: R$ 0,80 por porção no cartão | Conta nossa | Conta (preço / 75) | B-A | Alternativa | 01/12 | [x] Com a porção escrita, sem código |
| Seis sabores à venda: Brazilian Fruits, Frutas Vermelhas, Guaraná com Laranja, Limão, Melancia, Tipo Energético | Nome do SKU | Fato do catálogo | VTEX (SKUs) | Sabores | 01/12 | [x] Sim |
| "Não há versão sem cafeína nem sachê do Epic" | Resposta à busca | Fato do catálogo | VTEX (6 SKUs, todos com cafeína) | FAQ | 01/12 | [x] Sim |
| Descrição da loja: "energia, foco e resistência"; "suporte energético" | — | Alegação de desempenho | P-E | — | 01/12 | [ ] Não. Não entra no texto |

---

## 5. Perguntas para o Bruno

1. **"Por dose" ou "porção de 5 g":** o rótulo declara 200 mg na porção de 5 g (um dosador raso), e a busca pergunta por dose. **Recomendação:** escrever "200 mg por porção de 5 g" e usar "dose" só na conta de custo ("custo por dose"). Aceita?
2. **Desconto do código em reais:** no carrinho de 01/12, o código tirou R$ 1,78 do pote do Epic (R$ 88,89 para R$ 87,11), perto de 2% do preço exibido. A regra de 25/11 proíbe escrever o percentual. **Recomendação:** mostrar só os reais do carrinho ("no carrinho de 01/12, o código tirou R$ 1,78 do pote") e manter o "até 10% OFF" da marca, sem ressalva nova. Aceita, ou o Bruno quer outro texto?
3. **Alternativa sem cafeína:** a Beta Alanina 100% Pure 150 g entra numa seção curta, só pela ficha e com o preço no cartão (sem código, não testado no carrinho). **Recomendação:** entrar. Aceita?
4. **Teste do código com Pix:** o carrinho de 01/12 foi lido no cartão. Não se sabe se o código com Pix sai mais barato que R$ 86,22. **Recomendação:** não afirmar o Pix com código; o texto fala só do cartão e do preço exibido no Pix. Aceita, ou o Bruno autoriza nova leitura de carrinho com Pix?
5. **Links opcionais de pré-treino:** `pre-treino-exquenta-mais-mu-e-bom` e `pre-treino-black-skull-bope-ou-bone-crusher` no fim do texto, para quem procura outro pré-treino (sem "qual é melhor"). **Recomendação:** entram uma linha cada, sem comparação. Aceita?

---

## 6. Conflitos e lacunas

- **Descrição da loja x regra editorial:** a ficha diz "auxiliam na energia, foco e resistência", "suporte energético" e "Contém cafeína (200mg) para energia e foco". Não entra nada disso. Só o número por porção e o rótulo, como o briefing manda.
- **Desconto no carrinho x "até 10%":** o código deu R$ 1,78 no pote de R$ 88,89 em 01/12 (cerca de 2%). Tratado como pergunta 2. Não se escreve percentual.
- **Pix com código:** não testado. O Pix sem código é R$ 86,22 (exibido); o cartão com código é R$ 87,11. Pergunta 4.
- **M5 300 g (fora do título e da recomendação):** o M5 aparece na busca "pré treino probiotica" com maçã verde e frutas vermelhas, e no reforço de 01/12 os sabores Frutas Vermelhas e Maçã Verde estavam sem estoque. **Para o Job 2 reler:** não citar o M5 no texto nem na recomendação, e nenhuma palavra que diga que o sabor acabou; a busca "maçã verde" recebe a resposta de que o Epic não tem esse sabor, sem nomear o M5. Não há número de estoque em nenhum lugar.
- **Sabores do Epic sem tabela:** só o rótulo do Limão foi lido. Sucralose e corantes por sabor (tartrazina no Limão) valem só para o Limão. **Para o Job 2:** ler o rótulo de cada um dos outros cinco sabores antes de citar corante ou edulcorante deles.
- **Formigamento da beta-alanina:** não está na ficha nem no rótulo lidos. Não entra no texto, mesmo que a busca pergunte (a busca não apareceu nas consultas desta pauta).
- **Isomaltulose:** o reforço diz que alguns sabores trazem isomaltulose na lista de ingredientes; o Limão não traz. Não entra no texto sem leitura do sabor que a traz.
- **Preço em dia de Black Friday:** hoje (01/12) a Black Friday pode ainda afetar preços. **Para o Job 2:** reler o preço exibido e o carrinho no dia da publicação; o texto usa o preço do dia com a data.
- **Foto de produto:** a URL da imagem do Epic não foi lida nesta rodada. A capa é do Job 6.
- **Beta-alanina pura (alternativa):** sem leitura do rótulo da 100% Pure Beta Alanina 150 g nesta rodada; o que entra é a ficha da vitrine e o preço no cartão (pergunta 3).
- **Sabor "Frutas Vermelhas" e "Guaraná com Laranja" sem controle de estoque na API:** a quantidade `99999` é só o cadastro, não estoque. Não citar número.
- **Concorrentes:** nenhum concorrente entra no texto (sem link, cupom, reputação ou foto).

---

## Decisões do Bruno e Leitura Integral dos 6 Sabores (`01/12/2026`)
- GO de pauta em 30/11 e handoff para redação em 01/12 (`PRO10EMCASACOMCECILIA`, `"até 10% OFF"` em todas as formas de pagamento; apenas valores em reais do carrinho, `R$ 87,11` / `R$ 1,45` por dose de `5 g`).
- `M5` mantido fora do título, da recomendação e do corpo; sem alegações `"energia, foco e resistência"`; sem versão descafeinada nem sachê (`100% Pure Beta Alanina 150 g` citada só como alternativa sem cafeína pela ficha/tabela oficial).
- Rótulos e tabelas em imagem de **todos os 6 sabores disponíveis** (`Limão`, `Melancia`, `Brazilian Fruits`, `Guaraná com Laranja`, `Tipo Energético`, `Frutas Vermelhas`) lidos em `01/12/2026` (`[[probiotica-pb1-pb2-leituras-0112]]`): `Tipo Energético` e `Limão` levam amarelo tartrazina (`INS 102`); `Melancia` leva vermelho 40; `Brazilian Fruits` e `Frutas Vermelhas` levam amaranto e azul brilhante FCF; `Guaraná com Laranja` leva caramelo IV. Todos levam sucralose; `Guaraná com Laranja` e `Frutas Vermelhas` não trazem isomaltulose.

---

## Capa e Imagens (Job 6 — aprovado pelo Bruno e verificado no CDN em 01/12/2026)

| Papel | Caminho local (`public/`) | Dimensões (`aspectRatio`) | `alt` / `caption` | Origem |
|---|---|---|---|---|
| **Capa (Hero)** | `/images/reviews/probiotica/pre-treino-probiotica-epic-e-bom-capa.webp` | `1600×900` (`1.778`, `imageFit: "contain"`) | Potes de 300 g do pré-treino Epic da Probiótica nos sabores Melancia e Tipo Energético. A capa mostra o logo Probiótica e o cupom PRO10EMCASACOMCECILIA até 10% OFF. | Montagem `covers/render.mjs` sobre fotos oficiais `ids/160800` e `ids/158116` + `probiotica.png` (`01/12/2026`) |
| **Corpo 1 (`Epic 300 g`)** | `/images/reviews/probiotica/probiotica-pre-treino-epic-300g-limao.webp` | `1000×1054` (`0.949`) | **Alt:** Pote azul de 300 g do pré-treino Epic Probiótica sabor Limão, de frente. **Legenda:** Pré-Treino Epic 300 g no sabor Limão. Foto: Probiótica. | PDP oficial (`ids/160992`, recorte justo, `href` com UTM) |
| **Corpo 2 (`Tabela`)** | `/images/reviews/probiotica/probiotica-epic-300g-tabela-limao.webp` | `1018×822` (`1.238`) | **Alt:** Tabela nutricional oficial do pré-treino Epic 300 g sabor Limão mostrando 60 porções de 5 g, 2.000 mg de beta-alanina, 200 mg de cafeína e 1.200 mg de taurina. **Legenda:** Tabela nutricional oficial do Epic 300 g no sabor Limão. Imagem: Probiótica. | Tabela oficial VTEX (`ids/161428`, recorte justo) |
| **Corpo 3 (`Beta Alanina`)** | `/images/reviews/probiotica/probiotica-100-pure-beta-alanina-150g.webp` | `801×859` (`0.932`) | **Alt:** Pote azul de 150 g do suplemento 100% Pure Beta Alanina da Probiótica, sem cafeína. **Legenda:** 100% Pure Beta Alanina 150 g, suplemento isolado sem cafeína vendido pela marca. Foto: Probiótica. | PDP oficial (`ids/158935`, recorte justo, `href` com UTM) |
