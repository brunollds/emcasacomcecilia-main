---
parceiro: "Probiótica"
slug_cupom: "probiotica"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-03-01"
---

# Dossiê Factual: Probiótica

Parceria iniciada em 13/10/2026 com a página `/cupons/probiotica` e hoje com 18 artigos vinculados (12 dedicados + 6 multi-loja). A Probiótica é do Grupo Supley, o mesmo da Dr. Peanut e da Max Titanium (ver [[Dr-Peanut]]). Reforço completo `v1.2` consolidado em `01/12/2026` em [[probiotica-reforco-fatos-0112]] e `05_Demanda/parceiros/probiotica/1-bruto/20261201-reforco/`.

---

## 1. Dados Comerciais & Cupons (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom `PRO10EMCASACOMCECILIA`: até 10% OFF | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `probiotica`) e carrinho VTEX | 2026-12-01 | 2027-01-01 | Regra de 25/11: nos artigos, dizer apenas `"até 10% OFF"` e usar valores reais em reais no carrinho (nunca escrever `2%`, `7%` ou `"varia por produto"`) | Alta |
| Link de parceria com UTM | condicao_comercial_volatil | `offerUrl` em `src/lib/couponsData.ts` | 2026-12-01 | 2027-01-01 | `utm_source=creators`, `utm_medium=PRO10EMCASACOMCECILIA`, `utm_campaign=probi`; manter exatamente como veio | Alta |
| Política de brindes (`/politica-de-brindes`) | regra_oficial | `probiotica.com.br/politica-de-brindes` e carrinho VTEX | 2026-12-01 | 2027-03-01 | Ticket mínimo medido após todos os descontos (cupons, Pix e demais formas); selecionar no carrinho antes de finalizar; troca por defeito em 30d (alimentícios) ou 90d (duráveis) | Alta |

Testes de carrinho registrados:
- `2026-10-13`: carrinho de R$ 659,35 com kit de colágeno, creatina em promoção, camiseta e barra de proteína; com o cupom, R$ 54,75 de desconto e total de R$ 604,60. O campo no carrinho se chama `"Cupom de Desconto"`.
- `2026-12-01` ([[probiotica-reforco-fatos-0112]]): `Mass Monster 3200 3 kg` Morango (`R$ 186,40 -> R$ 167,76`), `Hiper 100% Whey 900 g` Baunilha (`R$ 124,90 -> R$ 116,16`), `100% Pure Whey Pote 900 g` Baunilha (`R$ 252,49 -> R$ 247,44`), `Refil 900 g` Baunilha (`R$ 235,65 -> R$ 230,94`), `Zero Lactose 900 g` Chocolate (`R$ 241,97 -> R$ 237,13`), `Creatina 300 g` (`R$ 59,89 -> R$ 58,69`), `Creatina 100 g` (`R$ 33,89 -> R$ 33,21`), `Creatina Monodose 30 sachês` (`R$ 69,89 -> R$ 68,49`), `Massa Nitro 2,52 kg` Baunilha (`R$ 105,89 -> R$ 103,77`) e `Epic 300 g` Limão (`R$ 88,89 -> R$ 87,11`). Na sacola `Mass Monster + Hiper` (`R$ 311,30 -> R$ 283,92`), o frete grátis seguiu mantido em SP e a segunda faixa de amostras (`V4`) saiu ao cair abaixo do ticket pós-desconto.

Decisão do Bruno (13/10/2026 e 25/11/2026): em `/cupons/probiotica` o destaque mantém o aviso exigido por `test:coupon-offer-modes`; já nos **artigos publicados** (`#1457`, `#1458`, `#1460`), o código é apresentado sempre como `"até 10% OFF"` sem citar percentuais menores nem `"varia por produto"`, e toda conta com cupom usa o valor observado em reais no carrinho (nunca simulação hipotética de 10%).

Bruno (14/10/2026): o cupom vale em **todas as formas de pagamento** e vale para conta nova e para
quem já comprou. Prints do teste em
`midia-staging/2026-10-14-onboarding-probiotica/checkout/`.

Bruno (25/10/2026): o cupom **soma com as promoções** da loja (como diz o `couponsData.ts`, teste de 13/10
com creatina em promoção no carrinho).

Pagamento e frete publicados pela loja, lidos no site dela em 2026-11-12 pela sessão de cupons (estão em `/cupons` desde o #924; reler na rodada mensal):

- Parcelamento: 6x sem juros (faixa do topo do site).
- Frete grátis por região: R$ 104 na capital de São Paulo, R$ 134 no Sudeste, R$ 204 no Centro-Oeste, R$ 249 no Sul, R$ 299 no Nordeste e R$ 599 no Norte, pelo envio de menor valor; com cupom, o frete pode ser cobrado se o total ficar abaixo do mínimo (`/politica-de-frete-gratis`).

---

## 2. Fatos Oficiais & Catálogo (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Marca brasileira de suplementos ("Suplementos de Qualidade para Conquistas Reais") | fato_oficial | Título do site probiotica.com.br | 2026-10-13 | 2027-01-13 | Loja VTEX |
| Linha vista no carrinho: colágeno, creatina, barras de proteína, camisetas | fato_oficial | Carrinho do teste de 13/10 | 2026-10-13 | 2027-01-13 | "Produto fornecido e entregue por Probiótica" |
| Fundada em 1986, segundo material da marca; parte do Grupo Supley | fato_oficial | Página institucional citada em buscas; ABC da Comunicação | 2026-10-13 | 2027-01-13 | Reconfirmar no site antes de citar em artigo |

---

## 3. Alertas Editoriais

- **Tabelas lidas em `01/12/2026` ([[probiotica-reforco-fatos-0112]]):** lidas no navegador as tabelas nutricionais de `100% Pure Whey Zero Lactose 900 g` nos três sabores (`Baunilha` e `Morango` com `22 g` de proteína em `30 g`, stevia/taumatina sem sucralose; `Chocolate` com `21 g` de proteína em `30 g`), `3 Whey Protein 900 g` (`24 g` em `32 g`, `~28` doses), `Massa Nitro 2,52 kg`, `Mass Monster 3200 3 kg`, `Epic 300 g` e `M5 300 g`, além do Reclame Aqui consolidado em `01/06 a 30/11/2026` (`Boa 7,7/10`, `89` reclamações, `95,5%` respondidas, `83,3%` de solução).
Nos artigos deste parceiro, usar `affiliate: "probiotica"` e link relativo para `/cupons/probiotica` (único destino da âncora exata `"cupom Probiótica"`), conforme `docs/CONTRATO-ARTIGO-AFILIADO.md`. Nunca prometer 10% em todo produto nem citar percentuais menores (`2%`, `7%`) no texto publicado.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/probiotica.png` | Logotipo SVG do site oficial, sem o slogan, baixado em 2026-10-13 | Parceiros comerciais no `/sobre` | Identificação da marca parceira |
| `/images/about/partners/probiotica-icon.png` | Favicon SVG oficial ("pb"), baixado em 2026-10-13 | Bolinha da home, chip e imagem de compartilhamento | Identificação da marca parceira |
| `/images/logos/watermarks/probiotica.webp` | Silhueta do logotipo | Marca-d'água da página e dos cards | Identificação da marca parceira |
| `/images/logos/bolinhas/probiotica.png` | Favicon SVG oficial, o "pb" azul (`https://www.probiotica.com.br/favicon.svg`), baixado em 2026-11-11. Sem troca de cor, em 512 × 512 transparente (80% do lado) | Bolinha da home e de /reviews | Identificação da marca parceira |

Os logos estão no CDN e no mapa de entrega. Para trocar um logo, criar arquivo com nome novo,
conforme `docs/GUIA-MIDIA-EDITORIAL.md`.
