# Denavita — Segunda Passada Pós-Black Friday e Fatos Consolidados (`04/12/2026`)

- **Parceiro:** Denavita (`slug: denavita`, código `EMCASA`, `10% OFF` regular, vitrine `https://www.denavita.com.br/`, checkout `https://seguro.denavita.com.br/checkout`, link afiliado `https://denavita.gogroup.com.br/emcasacomcecilia` — **nunca abrir**).
- **Bruto arquivado:** `../05_Demanda/parceiros/denavita/1-bruto/20261204-reforco/FONTE.md` (15 arquivos com SHA-256).
- **GO do Bruno (`05/12/2026 00:05 -03:00`):** itens `1`, `2` e `3` aprovados integralmente.

---

## 1. Vitrine, campanha, frete e anúncios (`04/12/2026`)

- **Campanha sazonal encerrada:** zero menção a `"Black Friday"`, `"Cyber Week"`, `"Natal"` ou `"Dezembro"` nos 4 banners principais da home (`Laranja Moro a partir de R$ 76,90`, `Tons R$ 75,90`, `NAC+`, `Trio de Favoritos por R$ 138,90`) e nos `~480` anúncios ativos na Biblioteca de Anúncios da Meta (`page_id=106177979051818`). Apenas o item `"Ofertas"` do menu superior ainda aponta para `/collections/black-friday`.
- **Faixa fixa do topo (política padrão atual):** `"ATÉ 40% OFF EM TODO O SITE • FRETE GRÁTIS EM COMPRAS A PARTIR DE R$139* • PARCELAMENTO EM ATÉ 12X NO CARTÃO"` (sem desconto adicional anunciado para Pix). Nas fichas de produto, o bloco de preço exibe `3x sem juros` e `"Parcele em até 10x no cartão"`.
- **Rodapé e CNPJ:** vitrine segue exibindo `VITALITA COMÉRCIO E ESTRATÉGIAS DIGITAIS LTDA 43.777.011/0002-78` e portal `https://trocas-gobeaute.devgogroup.com/denavita`; rodapé do checkout exibe `43.777.011/0001-95` (matriz, mesmo CNPJ do perfil verificado no Reclame Aqui).
- **Decisão de campanha:** apagado `content/campanhas/denavita-black-friday-2026.json`, sem abrir novo banner sazonal.

---

## 2. Retestes de checkout em `seguro.denavita.com.br/checkout` (`04/12/2026`)

O código **`EMCASA` voltou de `15%` para `10% OFF`** após a Black Friday e **confirmou acúmulo sobre avulso em oferta, variante por quantidade (`Compre 2 Leve 3` / `90 cápsulas`) e kit pronto**:

| Teste | Carrinho | Subtotal Produtos | Desconto `EMCASA` | Total antes do frete | Evidência |
|---|---|---:|---:|---:|---|
| 1 | `Laranja Moro` — `1 Unidade` (`30 cáps.`) | R$ 76,90 | −R$ 7,69 (`10%`) | **R$ 69,21** | `checkout-laranja-moro-1un-emcasa-10off.png` |
| 2 | `Laranja Moro` — `3 meses de tratamento (Pote de 90 cápsulas)` (`Compre 2 Leve 3`) | R$ 153,80 | −R$ 15,38 (`10%`) | **R$ 138,42** | `checkout-laranja-moro-3m-emcasa-10off.png` |
| 3 | `Trio de Favoritos` (`Laranja Moro + NAC + Trio Magnésio`) | R$ 138,90 | −R$ 13,89 (`10%`) | **R$ 125,01** | `checkout-trio-favoritos-emcasa-10off.png` |

---

## 3. Catálogo e preços lidos em `04/12/2026` (Denavita + Desinchá)

### 3.1. Denavita (`www.denavita.com.br`)

| Produto / Kit | Slug | Variante | De | Por (`04/12`) | Com `EMCASA` (`10%`) | Observação |
|---|---|---|---:|---:|---:|---|
| `Laranja Moro Morosil®, Picolinato de Cromo e Café Verde` | `/products/laranja-moro-cafe-verde-e-cromo-30-caps` | `1 Unidade` (`30d`) | R$ 129,90 | **R$ 76,90** | R$ 69,21 (`R$ 2,31/dia`) | Caiu de R$ 89,90 (27/11) para R$ 76,90 |
| `Laranja Moro` | idem | `3 meses (90 cáps.)` | R$ 311,40 | **R$ 153,80** | R$ 138,42 (`R$ 1,54/dia`) | Testado no checkout com `EMCASA` |
| `Laranja Moro` | idem | `5 meses (150 cáps.)` | R$ 519,00 | **R$ 230,70** | R$ 207,63 (`R$ 1,38/dia`) | Sinaliza `Frete Grátis` na variante |
| `Trio Magnésio` | `/products/trio-magnesio` | `1 Unidade` (`30d`) | R$ 89,90 | **R$ 69,90** | R$ 62,91 (`R$ 2,10/dia`) | Subiu de R$ 44,90/46,90 para R$ 69,90 |
| `Trio Magnésio` | idem | `2 Unidades` (`60d`) | R$ 179,80 | **R$ 114,90** | R$ 103,41 (`R$ 1,72/dia`) | R$ 57,45/pote sem cupom |
| `Trio Magnésio` | idem | `LEVE 3 E PAGUE 2` (`90d`) | R$ 269,70 | **R$ 149,90** | R$ 134,91 (`R$ 1,50/dia`) | R$ 49,97/pote sem cupom |
| `Bio Magnésio - Quelato e Bisglicinato` | `/products/magnesio-quelato-30-caps` | `1 Unidade` (`30d`) | R$ 83,90 | **R$ 59,90** | R$ 53,91 (`R$ 1,80/dia`) | Mais barato no avulso que o Trio Magnésio |
| `Bio Magnésio` | idem | `Compre 2 Leve 3` (`90d`) | R$ 251,70 | **R$ 119,80** | R$ 107,82 (`R$ 1,20/dia`) | Anomalia de 27/11 (R$ 219,90) corrigida (`R$ 39,93/pote`) |
| `Bio Magnésio` | idem | `Compre 3 Leve 5` (`150d`) | R$ 419,50 | **R$ 179,70** | R$ 161,73 (`R$ 1,08/dia`) | Anomalia de 27/11 (R$ 329,90) corrigida (`R$ 35,94/pote`) |
| `Tons – Equilíbrio` | `/products/tons` | `1 / 2 / 3 Unidades` | — | **R$ 75,90 / R$ 141,90 / R$ 151,80** | R$ 68,31 / R$ 127,71 / R$ 136,62 | Kit de 3 caiu de R$ 208,90 para R$ 151,80 (`R$ 1,52/dia` c/ cupom) |
| `NAC + Polivitamínico A a Z` | `/products/nac-polivitaminico` | `1 / 2 / Compre 2 Leve 3` | — | **R$ 49,90 / R$ 89,90 / R$ 99,80** | R$ 44,91 / R$ 80,91 / R$ 89,82 | Estável frente a novembro |
| `Coenzima Q10, Ômega 3 e Vitamina E` | `/products/coenzima-q10-omega-3-e-selenio-30-caps` | `1 un. / Compre 2 Leve 3` | R$ 98,50 / R$ 295,50 | **R$ 89,90 / R$ 179,90** | R$ 80,91 / R$ 161,91 | Botão `Esgotado` em 04/12 (não declarar estoque dinâmico no texto) |
| `Creatina 100% Pura - 250g` | `/products/creatina-monohidratada-creatine-100-pura-micronizada-250g-denavita` | `1 un. / 5 un.` | R$ 107,90 / R$ 539,50 | **R$ 98,90 / R$ 359,90** | R$ 89,01 / R$ 323,91 | Variante de 3 un. saiu da ficha |
| `Jejoom - Shot Matinal` | `/products/jejoom-shot-matinal-para-metabolismo` | `1 / 2 / 3 Unidades` | — | **R$ 119,90 / R$ 209,90 / R$ 299,90** | R$ 107,91 / R$ 188,91 / R$ 269,91 | Subiu frente a 21/11 (R$ 94,90 avulso) |
| `Digestino` | `/products/digestino` | `1 / 2 / 3 Unidades` | — | **R$ 99,90 / R$ 189,90 / R$ 259,90** | R$ 89,91 / R$ 170,91 / R$ 233,91 | Ativo (`HTTP 200`) |
| `Quitosana, Pysillium e Triptofano` (`DV13`) | `/products/quitosana-pysillium-e-triptofano-3-em-1` | `1 / Compre 2 Leve 3 / Compre 3 Leve 5` | — | **R$ 59,90 / R$ 119,80 / R$ 179,70** | R$ 53,91 / R$ 107,82 / R$ 161,73 | Galeria (5 fotos) segue sem tabela nutricional traseira nem `ALÉRGICOS:` |
| `Trio de Favoritos` | `/products/trio-de-favoritos` | Kit único | R$ 306,10 | **R$ 138,90** | **R$ 125,01** | Avulsos equivalentes somam R$ 196,70 em 04/12 (`76,90 + 49,90 + 69,90`) |
| `Kit Vida Fit` | `/products/kit-vida-fit` | Kit único | R$ 229,80 | **R$ 159,90** | R$ 143,91 | Caiu de R$ 199,90 para R$ 159,90 |
| `Turbo Metabolismo` | `/products/turbo-metabolismo` | Kit único | R$ 299,90 | **R$ 199,90** | R$ 179,91 | Estável |
| `Kit Queridinho do Consumidor` | `/products/kit-queridinho-consumidor` | Kit único | R$ 379,70 | **R$ 249,90** | R$ 224,91 | Ativo em `/collections/combos` (`23` kits) |
| Slugs despublicados (`HTTP 404`) | `/products/kit-queridinhos-denavita` e `/products/omega-3-com-epa-dha` | — | — | **HTTP 404** | — | Links 404 removidos dos 5 artigos onde apareciam (`/search?q=omega` sem Ômega 3 puro ativo na vitrine noturna de `04/12`) |

### 3.2. Desinchá (`www.desincha.com.br` — campanha prorrogada em `04/12`)
- `Desinchá Laranja Moro e Hibisco (30 sachês)`: `1 caixa` **R$ 56,20** (de R$ 69,90) · `Compre 1 Leve 2` **R$ 69,90** (de R$ 139,80).
- `Super Caps Moro HD (60 cápsulas = 30 doses)`: `1 frasco` **R$ 114,20** (de R$ 139,90) · `Compre 2 Leve 3` **R$ 279,80** (de R$ 419,70). Frete grátis acima de R$ 299, até 6x sem juros.

---

## 4. Search Console (`05/11–02/12/2026`) e Bing (`04/09–03/12/2026`)

- **GSC Recorte A (`Page contains denavita`):** `8` cliques · `1.924` impressões · CTR `0,4%` · posição média `8,5` (13 URLs). Destaques: `laranja-moro-denavita` (`1` clique, `499` impr., pos. `7,6`), `denavita-e-confiavel` (`3` cliques, `471` impr., pos. `7,9`), `denavita-e-boa` (`0` cliques, `215` impr., pos. `11,4`), `denavita-tons` (`2` cliques, `210` impr., pos. `7,9`), `laranja-moro-denavita-ou-desincha` (`0` cliques, `141` impr., pos. `9,2`), `/cupons/denavita` (`0` cliques, `115` impr., pos. `9,3`), `denavita-ou-rituaria` (`2` cliques, `111` impr., pos. `5,3`), `trio-magnesio-ou-bio-magnesio-denavita` (`0` cliques, `64` impr., pos. `6,3`).
- **URL Inspection:** `/cupons/denavita`, `black-friday-denavita`, `laranja-moro-denavita-ou-desincha` (`DV12`) e `trio-magnesio-ou-bio-magnesio-denavita` (`DV14`) **todas indexadas no Google**. Como `DV12` e `DV14` só tinham `/reviews` como página de referência, adicionamos links contextuais em prosa em `laranja-moro-denavita`, `denavita-e-boa` e `denavita-ou-rituaria`.
- **Bing Webmaster Tools (3M):** Search Performance `0` cliques / `0` impressões; **AI Performance (Copilot): `14` citações** (`denavita-ou-rituaria` `7`, `denavita-e-confiavel` `6`, `laranja-moro-denavita` `1`).

---

## 5. Handoff para a sessão `/cupons` (`src/lib/couponsData.ts`, slug `denavita`)

O `seoTitle` renderizado (`Cupom Denavita: EMCASA 10% OFF (dez/2026)`, `469 px`) e `discount: "10% OFF"` já estão corretos, mas **`shipping`, `stacking[2]`, `lastVerified`, `testedAt`, `testNote`, `faqs[0..2]` e a FAQ de frete ainda trazem `R$ 199,90` e o teste de `01/12` com `15% OFF` (R$ 89,90 → R$ 76,42)**. Atualizar em `src/lib/couponsData.ts`:

```ts
shipping:
  "O site anuncia frete grátis em compras a partir de R$ 139*, com regras próprias; o valor do frete e o prazo saem no checkout depois do CEP",
stacking: [
  {
    benefit: "promocoes",
    stacks: "sim",
    condition:
      "Entra sobre o preço promocional, combos e kits: no reteste de 04/12, abateu 10% no Laranja Moro avulso (R$ 76,90 → R$ 69,21), na opção de 90 cápsulas (R$ 153,80 → R$ 138,42) e no Trio de Favoritos (R$ 138,90 → R$ 125,01)",
  },
  {
    benefit: "pix",
    stacks: "sim",
    condition: "No teste, o desconto do cupom se manteve com o Pix escolhido",
  },
  {
    benefit: "frete",
    stacks: "depende",
    condition:
      "O site anuncia frete grátis a partir de R$ 139*; confira a opção no checkout depois do CEP",
  },
],
lastVerified: "2026-12-04",
testedAt: "2026-12-04",
testNote:
  "Retestamos o EMCASA em 04/12/2026 no resumo do checkout oficial (seguro.denavita.com.br): após a Black Friday, o código voltou aos 10% OFF regulares e abateu R$ 7,69 na Laranja Moro avulsa (R$ 76,90 → R$ 69,21), R$ 15,38 na opção de 3 meses / 90 cápsulas (R$ 153,80 → R$ 138,42) e R$ 13,89 no kit Trio de Favoritos (R$ 138,90 → R$ 125,01), antes da entrega.",
// Em faqs:
// [0] Quanto de desconto o cupom EMCASA dá na Denavita?
//     -> "10% OFF nos produtos do site oficial. No reteste de 04/12, o checkout mostrou R$ 7,69 de desconto na Laranja Moro avulsa (R$ 76,90 → R$ 69,21), R$ 15,38 na opção de 90 cápsulas (R$ 153,80 → R$ 138,42) e R$ 13,89 no Trio de Favoritos (R$ 138,90 → R$ 125,01)."
// [1] Os cupons de 15% e 20% que aparecem por aí funcionam na Denavita?
//     -> "Fora de picos sazonais (como na Black Friday, quando o próprio EMCASA chegou temporariamente a 15%), o desconto regular verificado no checkout é de 10% OFF com EMCASA. Códigos divulgados por aí como VITA15 e VITA20 deram Cupom inválido no checkout da loja."
// [2] O cupom Denavita soma com os produtos em promoção?
//     -> "Sim. No reteste pós-campanha, entrou sobre a Laranja Moro promocional (R$ 76,90 → R$ 69,21), sobre a variante de 90 cápsulas (R$ 153,80 → R$ 138,42) e sobre o kit Trio de Favoritos (R$ 138,90 → R$ 125,01)."
// [11] O cupom dá frete grátis?
//     -> trocar "a partir de R$ 199,90" por "a partir de R$ 139*" mantendo a orientação de conferir no checkout pelo CEP.
```
