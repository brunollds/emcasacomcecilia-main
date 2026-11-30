---
parceiro: "Cléa Store"
slug_cupom: "clea-store"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-01-14"
---

# Dossiê Factual: Cléa Store

Parceria iniciada em 14/10/2026 com a página `/cupons/clea-store`, ainda sem artigo. Fica na
prateleira de moda de `/cupons`.

---

## 1. Dados Comerciais & Cupons (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom `CSEMCASACOMCECILIA`: 10% OFF em todo o site | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `clea-store`) | 2026-10-14 | 2026-11-14 | Todas as formas de pagamento; conta nova e antiga; soma com as promoções (Bruno, 14/10) | Alta |
| Soma com o cashback da loja | condicao_comercial_volatil | Print do checkout de 14/10/2026 | 2026-10-14 | 2026-11-14 | As regras do cashback não proíbem o cupom; o pedido com cupom gerou R$ 23,22 de cashback, calculado sobre o valor com desconto | Alta |
| Frete grátis acima de R$ 599 | condicao_comercial_volatil | Faixa do site | 2026-10-14 | 2026-11-14 | Abaixo disso, frete pela loja | Média |
| Sem link de afiliado: `offerUrl` é o site oficial | condicao_comercial_volatil | `offerUrl` em `src/lib/couponsData.ts` | 2026-10-14 | 2026-11-14 | A atribuição é pelo cupom | Alta |

Teste de checkout em 2026-10-14 (prints do Bruno, guardados para o futuro artigo de como usar): kit
de 3 t-shirts em promoção, de R$ 387,00 por R$ 258,00; com o cupom, R$ 25,80 de desconto e total de
R$ 232,20 (10% sobre o preço promocional), e o pedido continuou gerando cashback.

Pagamento e frete publicados pela loja, lidos no site dela em 2026-11-12 pela sessão de cupons (estão em `/cupons` desde o #924) e reconferidos em `2026-11-29` ([[clea-store-reforco-fatos-2911]]):

- Parcelamento (divergência entre páginas institucionais em `29/11/2026`): `/p/formas-de-pagamento` informa até `3x sem juros` no cartão, com parcela mínima de `R$ 50,00`; `/p/termos-de-uso` cita até `12x`, sendo até `4x sem juros`, com parcela mínima de `R$ 10`; o rodapé da home exibe apenas `"Cartão de crédito ou PIX"`, sem número de parcelas. Nos artigos, orientar a consulta das parcelas no checkout. Ao informar as 3x sem juros, atribuir à página Formas de pagamento.

---

## 2. Fatos Oficiais & Catálogo (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Marca brasileira de moda feminina: alfaiataria, blusas, camisas, vestidos, conjuntos, t-shirts e acessórios | fato_oficial | Site oficial cleastore.com.br | 2026-10-14 | 2027-01-14 | |
| Programa de cashback próprio | fato_oficial | Site oficial e checkout do teste | 2026-10-14 | 2027-01-14 | Conferir as regras antes de citar prazos e valores |

---

## 3. Alertas Editoriais

Nos artigos deste parceiro, usar `affiliate: "clea-store"` e link relativo para
`/cupons/clea-store`, conforme `docs/CONTRATO-ARTIGO-AFILIADO.md`. Os artigos de onboarding passam
primeiro pela pauta (Job 1) e depois pela sessão de artigos (Bruno, 14/10/2026).

### Decisões do Bruno que valem para todos os artigos da Cléa

- **Conjuntos (24/10/2026):** a loja não vende conjunto de alfaiataria (os "conjuntos" à venda são de crochê); o guia de verão monta conjuntos "monte o seu" com peças de cor e tecido iguais, sem chamá-los de conjunto da loja. Briefing [[alfaiataria-verao-clea-store]].

- **Devolução grátis** (14/10/2026): os artigos podem dizer que a devolução é grátis. Troca direta de tamanho e reembolso de compra com cupom não foram confirmados: não afirmar.
- **Mercado Livre** (14/10 e 19/10/2026): o vendedor "Clea Oficial" é a própria Cléa Store. O onboarding não cita o Mercado Livre; ele entra no artigo `clea-store-mercado-livre-ou-site`, com o link meli.la do `couponsData.ts` e a data da pesquisa de preço, porque os básicos (t-shirts e bodies) costumam sair mais baratos lá, sem o cupom. Nas outras pautas, no máximo uma frase com link para esse artigo.
- **Loja física** (14/10/2026, confirmada em 29/11/2026): não citar. A FAQ `"De onde é a Cléa Store?"` em `clea-store-e-confiavel` cobre apenas a sede em Jaraguá do Sul (SC).
- **Contador de promoção do site** (19/10/2026): é estratégia de marketing, não data de fim. A data da promoção dos 14 anos é acompanhada pelo Bruno (até 31/10/2026).
- **Catálogo em 23/10/2026:** camiseta só no modelo oversized (100% algodão; avulsa R$ 129, kit de 3 a R$ 258); sem calça branca nem peça dourada à venda. Gramatura não publicada; tabela de medidas num widget (Sizebay).
- **Catálogo em 08/11/2026:** além da oversized, há a Camiseta Comfort Algodão Peruano (4434): malha interlock, caimento regular, off white, preto e marrom, P/M/G, avulsa, R$ 199,90 de lista. Continuam sem calça branca nem peça dourada à venda (100 produtos lidos). Colete e blazer vermelhos esgotados.
- **Catálogo e checkout em 29/11/2026 ([[clea-store-reforco-fatos-2911]]):** `T-Shirts Oversized Algodão` (`4189`) passou a listar `11` cores (incluindo `azul turquesa`); em `/bestseller`, `Camiseta Comfort Algodão Peruano` liderou em `#1` à frente dos 4 kits oversized e da avulsa; `Body Tule Gola Alta Second Skin` (`4019`, lista `R$ 159,00` em marrom escuro, preto e vinho e `R$ 179,00` em amarelo, conforme a conferência complementar de 29/11; kit 3 `4027` lista `R$ 477,00`) traz body em `90% poliéster e 10% elastano` sem forro costurado + top incluso em `94% viscose e 6% elastano`. No `/checkout` de `29/11`, `CSEMCASACOMCECILIA` (`-R$ 36,93`) entrou sobre `Kit 3 Classic` (`R$ 258,00`) + `Body Regata Duplo` (`R$ 111,30`) = `R$ 332,37`, mantendo o brinde de t-shirt (`R$ 0,00`), `PAC Grátis` na ação `"só hoje"` e cashback previsto (`R$ 25,80` + `R$ 7,44`).
- **Cupom na Black Friday (teste de 08/11/2026, carrinho sem fechar pedido):** Kit 3 T-Shirts de R$ 199,00 fechou em R$ 179,10; com um vestido a R$ 487,90 (30% OFF), subtotal R$ 686,90, desconto R$ 68,69, total R$ 618,21. O teste cobriu kit de preço fixo e peça com 30%; os termos da loja seguem prevendo exceção.
- **Sem experiência própria** (19/10/2026): ninguém do site comprou nem recebeu peças. "A camiseta da Cléa é boa?" foi reaberta pelo Bruno em 23/10/2026 como guia sem uso próprio ([[camiseta-clea-store-e-boa]]); quando houver uma peça para testar, vira artigo novo ou atualização.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/clea-store.png` | Logotipo SVG branco do cabeçalho do site oficial ("CLÉASTORE"), recolorido para escuro, baixado em 2026-10-14 | Parceiros comerciais no `/sobre` | Identificação da marca parceira |
| `/images/about/partners/clea-store-icon.png` | Ícone oficial do site ("C" preto), sobre branco em 256 × 256 | Bolinha da home, chip e imagem de compartilhamento | Identificação da marca parceira |
| `/images/logos/watermarks/clea-store.webp` | Silhueta do logotipo | Marca-d'água da página e dos cards | Identificação da marca parceira |
| `/images/logos/bolinhas/clea-store.png` | SVG inline do cabeçalho de `https://www.cleastore.com.br/` (`h1.logo > a > svg`, 471 × 79), salvo em 2026-11-11. Recortado o "C" do logo "CLÉASTORE" e pintado de preto, como o ícone oficial, em 512 × 512 transparente (100% do lado) | Bolinha da home e de /reviews | Identificação da marca parceira |

Os logos estão no CDN e no mapa de entrega. Para trocar um logo, criar arquivo com nome novo,
conforme `docs/GUIA-MIDIA-EDITORIAL.md`.
