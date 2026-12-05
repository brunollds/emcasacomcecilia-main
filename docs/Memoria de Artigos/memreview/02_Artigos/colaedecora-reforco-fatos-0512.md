# Cola e Decora — Segunda Passada Pós-Black Friday e Fatos Consolidados (`05/12/2026`)

- **Parceiro:** Cola e Decora (`slug: colaedecora`, código `EMCASACOMCECILIA`, `10% OFF`, sem link rastreado, Loja Integrada `https://www.lojacolaedecora.com.br/`).
- **Bruto arquivado:** `../05_Demanda/parceiros/colaedecora/1-bruto/20261205-reforco/FONTE.md` (10 arquivos com SHA-256).
- **Revisão e GO (`05/12/2026`):** pareceres convergentes do ChatGPT e do Claude repassados pelo Bruno (`1B` manter banner com `verifiedAt: "2026-12-05"` e reconferir em `12/12`; `seoTitle` de `black-friday-colaedecora` em `564 px` fora da baseline; handoff `/cupons/colaedecora` sem mês em `545 px`; atualizações de frete, Nina Evolutiva, envio Theo, Reclame Aqui `jun–nov` e malha `NT9 ↔ CD10`).

---

## 1. Vitrine, campanha e anúncios (`05/12/2026`)

- **Vitrine oficial (`/live` e home):** a loja mantém ativa a campanha `"BLACK FRIDAY COLA E DECORA"` (menu superior com ícone de chama apontando para `/live`, banner hero `"BLACK FRIDAY COLA E DECORA / OS MENORES PREÇOS DO ANO"` e etiquetas `"Black Friday"` nos cards), renovando diariamente um contador sem data pública de término (nenhum texto nosso repete o `"Termina hoje"`). Nenhuma data-limite oficial de compra para o Natal está publicada.
- **Meta Ads Library (`q=cola e decora`, `~120` resultados):** 100% dos anúncios ativos renderizados usam copy perene (camas montessorianas, Bicama Theo/Nina, Escrivaninha Teen/Juvenil e organizadores), sem menção a Black Friday ou Natal.
- **Decisão de campanha (`1B`):** mantido `content/campanhas/colaedecora-black-2026.json` com `verifiedAt: "2026-12-05"` e reconferência agendada para `12/12/2026`.

---

## 2. Reteste de carrinho, piso de frete `R$ 599` pós-cupom e conta da `Mini Cozinha Pocket` (`05/12/2026`)

1. **Teste 1 (`Prateleira de Livros 50cm Rosa - Theo` R$ 59,90 + `Quadro Infantil Oração Santo Anjo` R$ 79,90):**
   - Subtotal antes do código: **R$ 139,80** (`"Faltam R$ 459,20 para o frete grátis"`, rodapé `"* Para as regiões Sul e Sudeste."`).
   - Com **`EMCASACOMCECILIA` (`10% OFF`)**: desconto de **−R$ 13,98** → subtotal **R$ 125,82** (`"Faltam R$ 473,18 para o frete grátis"`).
2. **Teste 2 (`Mini Cozinha Infantil Pocket - Verde Oliva`, R$ 649,90 — piso pós-cupom de R$ 599 e total entregue):**
   - **Sem cupom (R$ 649,90):** barra `"Oba! Seu frete é GRÁTIS"` (apesar do rodapé fixo `"* Para as regiões Sul e Sudeste."` antes do CEP); em `/store/cart/zipcode`, liberou **`R$ 0,00 Frete Grátis`** em **São Paulo (`01310-100`, 14 dias úteis)** e em **Salvador (`40020-000`, 15 dias úteis)**, confirmando alcance nacional na prática conforme `/pagina/frete-gratis.html` (`"Frete grátis em compras acima de R$ 599 para todo o Brasil"`).
   - **Com `EMCASACOMCECILIA` (−R$ 64,99 → R$ 584,91):** caiu abaixo de R$ 599 (`"Faltam R$ 14,09 para o frete grátis"`) e voltou a cobrar entrega: **R$ 35,30** em São Paulo (**total entregue de R$ 620,21**, ainda **R$ 29,69** mais barato que os R$ 649,90 sem cupom!) e **R$ 42,59** em Salvador (**total entregue de R$ 627,50**, ainda **R$ 22,40** mais barato que sem cupom!).

---

## 3. Catálogo de `05/12/2026` (32 móveis/itens + brinquedos, zero `404`)

- **`Cama Montessoriana Evolutiva Nina` (`/cama-montessoriana-evolutiva-verde-nina` e `/cama-montessoriana-evolutiva-branca-nina`):** o **preço de tabela ("de") segue R$ 1.499,00**, mas o preço promocional ("por") subiu de R$ 899,00 para **R$ 1.099,00** (**R$ 989,10** na estimativa com `EMCASACOMCECILIA`, em até 10x sem juros).
- **Demais 30 móveis/itens e os brinquedos da `NT9`:** todos mantiveram exatamente os mesmos preços de `27–28/11` (`Baixa` R$ 699,90, `Bella` R$ 999,00, `Cercadinho` R$ 999,00, `Noah` R$ 1.099,00, `Casinha` R$ 1.099,00, `Cercadinho Casal` R$ 1.599,00; `Bicama Theo` R$ 1.299,00, `Bicama Nina` R$ 1.249,00, `Cama Pinus Theo` R$ 1.099,00; `Prateleira Theo` R$ 59,90, `Quadro Santo Anjo` R$ 79,90, `Escadinha` R$ 179,90, `Estante Bella` R$ 469,90, `Penteadeira c/ Regulagem` R$ 469,90, `Mini Penteadeira Flor` R$ 299,90; `Mesa Theo` R$ 269,90, `Cadeira Theo` R$ 159,90, `Combo Theo` R$ 659,90; `Pocket` R$ 649,90, `3 Módulos` R$ 1.299,00, `Geladeira Pocket` R$ 399,90 de R$ 599,00, `Mercadinho Pocket` R$ 549,90 de R$ 899,00).
- **Prazo de envio na linha Pinus Theo (`CD8`):** nas fichas de `/bicama-infantil-pinus-theo` e `/cama-infantil-pinus-theo`, o selo de disponibilidade passou de `"Envio em até 7 dias"` para **`"Envio em até 15 dias"`** (prazo de despacho; a entrega final depende do CEP), enquanto `/bicama-infantil-branca-nina` permaneceu em `"Envio em até 7 dias"`.

---

## 4. Reclame Aqui — Virada Semestral (`01/06/2026 a 30/11/2026`)

| Aba | Reputação e nota | Reclamações | Respondidas (aguardando) | Tempo médio de resposta | Avaliadas | Resolvidas | Voltariam | Nota consumidor |
|---|---|---:|---|---|---:|---:|---:|---:|
| **Últimos 6 meses** (`01/06 a 30/11/2026`) | **Boa · 7,1/10** | 65 | 83,1% (11) | **21 dias e 18 horas** | 21 | 90% | 45% | 6,05 |
| **Últimos 12 meses** (`01/12/2025 a 30/11/2026`) | **Ótima · 8,0/10** | 141 | 92,2% (11) | 16 dias e 12 horas | 52 | 94,1% | 66,7% | 6,75 |
| **Geral** (`04/12/2023 a 03/12/2026`) | **Ótima · 8,2/10** | 230 | 92,6% (14) | 19 dias e 16 horas | 99 | 96,9% | 71,1% | 6,87 |

- **Principais problemas (aba Geral, até 3 anos):** **`Atraso na entrega` — 48,7% (`112` reclamações)**; `Produto danificado` (`32`); `Qualidade do produto` (`18`); `Outro problema` (`13`); `Estorno do valor pago` (`12`). Categoria mais citada: `Móveis Infantis` — `24,35%` (`56` reclamações).

---

## 5. Search Console (`05/11–02/12/2026`) e Bing (`04/09–03/12/2026`)

- **GSC Recorte A (`Page contains colaedecora`):** `5` cliques · `1.780` impressões · CTR `0,3%` · pos. `8,1` (12 URLs; `bicama-infantil-colaedecora-theo-nina` já com `1` clique e `57` impr. na pos. `6,5`; consulta exata `"cupom cola e decora"` com `126` impr., `0` cliques, pos. `6,2`, enquanto `"cupom de desconto cola e decora"` e `"cupom loja cola e decora"` tiveram `1` clique cada). `NT9` (`presente-de-natal-para-crianca-de-1-a-3-anos`) indexada em `02/12` (`1` impr., pos. `1,0`, sem páginas de referência antes desta PR).
- **Bing Search (3M):** `2` cliques (`"loja cola e decora é confiavel?"` pos. `3,5` e `"cama montessori colaedecora"` pos. `3,0`); `0` citações em AI Performance.

---

## 6. Handoff para a sessão `/cupons` (`src/lib/couponsData.ts`, slug `colaedecora`)

Pela regra de `24/10` (o mês só entra se couber na régua de `600 px`; hoje com mês bate `656 px`), desligar `metaTitleMonth: false` preservando código e percentual juntos em **`545 px`** e atualizar as datas de verificação:

```ts
metaTitle: 'Cupom Cola e Decora: EMCASACOMCECILIA 10% OFF',
metaTitleMonth: false, // 545 px (com "(dez/2026)" subia para 656 px; exceção registrada pela regra de 24/10)
lastVerified: '2026-12-05',
testedAt: '2026-12-05',
```
*(Os textos de `shipping`, `stacking[2]` e `faqs[11]` já estão atualizados desde o `#1549`).*
