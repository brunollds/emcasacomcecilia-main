---
parceiro: "Pink Cheeks"
slug_cupom: "pinkcheeks"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-01-03"
---

# Dossiê Factual: Pink Cheeks

Loja de código, cadastrada em 19/11/2026 a pedido do Bruno ("Novo parceiro: PNK-EMCASACOMCECILIA (10% OFF) não tem UTM
https://pinkcheeks.com.br/"). Página `/cupons/pinkcheeks`, só em português. Marca de protetor solar e maquiagem com FPS
para quem pratica esporte; o site roda no Shopify, com o checkout padrão. A parceria não tem link próprio: o `offerUrl` é
o site oficial.

---

## 1. Dados Comerciais (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom `PNK-EMCASACOMCECILIA`: 10% OFF no pedido, cliente novo e antigo | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `pinkcheeks`) | 2026-12-03 | 2027-01-03 | O código tem hífen depois de PNK; validado em avulsos, kits regulares, kits para presente e itens em promoção | Alta |
| Teste 03/12 (avulsos + piso de frete): Pink Stick 21 KM R$ 129,90 + Antiatrito Redless 18g R$ 79,90 = R$ 209,80 (Frete Grátis em SP `01001-000` antes do código); com `PNK-EMCASACOMCECILIA` (−R$ 20,98, 10%), produtos = R$ 188,82 e frete passou a ser cobrado (R$ 9,77 Expresso / R$ 11,09 Standard; total entregue R$ 198,59) | teste_carrinho | Checkout Shopify (`05_Demanda/parceiros/pinkcheeks/1-bruto/20261203-reforco/`) | 2026-12-03 | 2027-01-03 | Prova que o piso de R$ 199 de frete grátis conta depois do cupom (mínimo R$ 221,12 antes dos 10%) | Alta |
| Teste 03/12 (kit para presente + Pix): Pink Stick Para Presente 21 KM R$ 119,90 → `PNK-EMCASACOMCECILIA` abateu −R$ 11,99 (10%) → R$ 107,91 + Frete Loggi R$ 9,89 = R$ 117,80; Pix selecionado (PagBrasil) sem desconto extra e mantendo o cupom | teste_carrinho | Checkout Shopify (`20261203-reforco/`) | 2026-12-03 | 2027-01-03 | Soma com o desconto embutido do kit de presente (`ECONOMIA TOTAL R$ 37,35`) | Alta |
| Teste 03/12 (kit regular + avulsos): Kit Natação R$ 269,70 + 3x Ultra Balm R$ 149,70 = R$ 419,40 → −R$ 41,94 (10%) → R$ 377,46 + Frete Grátis | teste_carrinho | Checkout Shopify (`20261203-reforco/`) | 2026-12-03 | 2027-01-03 | | Alta |
| Histórico de testes em campanha: em 22/11/2026 (Black Friday), Kit Natação R$ 134,85 (de R$ 269,70) + Pink Stick 21 KM R$ 99,90 (de R$ 129,90) = R$ 234,75 → −R$ 23,47 (10%) → R$ 211,28; em 19/11/2026, Pó Sport Powder R$ 99,90 + Blush Terracota R$ 69,90 (de R$ 89,90) = R$ 169,80 → −R$ 16,98 → R$ 152,82 (`cartPrint` atual) | historico_teste | Dossiê de novembro | 2026-11-22 | — | Mantido como prova histórica de que o código soma com promoção de vitrine | Alta |
| Fim da Black Friday e vitrine de Presenteáveis: 0/125 produtos com `compare_at_price > price` em 03/12; 8 kits "Para Presente" ativos (7 mais baratos que os avulsos, ex.: Pink Stick Para Presente R$ 119,90 contra R$ 129,90) | condicao_comercial_volatil | Home e `/products.json` | 2026-12-03 | 2027-01-03 | Sem banner de campanha com desconto percentual nem data de encerramento | Alta |
| Frete grátis na Entrega Normal a partir de R$ 199 após o cupom; Expressa com valor e prazo no checkout | condicao_comercial_volatil | `/pages/regras-de-frete` e topo do site | 2026-12-03 | 2027-01-03 | A frase "acima de 3 itens" saiu do topo e não consta na política (embora 4x Ultra Balm a R$ 179,64 pós-cupom ainda tenha zerado o frete no checkout em 03/12; não prometer no site) | Alta |
| Parcelamento em até 5x sem juros; cartão, débito e Pix (sem desconto extra no Pix; checkout processado via PagBrasil em 03/12; `/pages/formas-de-pagamento` lista Mercado Pago e PayPal) | condicao_comercial_volatil | `/pages/formas-de-pagamento` e checkout | 2026-12-03 | 2027-01-03 | | Alta |
| Reclame Aqui (`pink-cheeks-comercio-de-cosmeticos`): 6m Regular 6,9/10 (95 rec., 100% resp., 40 aval., 65% sol., 62,5% volt., 5,65, 2d 2h); 12m Boa 7,5/10 (136 rec., 100% resp., 67 aval., 71,6% sol.); 2025 Ótima 8,3; 2024 Boa 7,7; Geral Boa 7,8 (310 rec., 98,7% resp., 76,1% sol.). Das 5 últimas queixas em 03/12 (todas há <= 1d, sem resposta ainda), 4 citam atraso/extravio/rastreio | reputacao_volatil | Reclame Aqui | 2026-12-03 | 2027-01-03 | | Alta |

---

## 2. Fatos Oficiais (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| "Nascida no esporte há mais de uma década, a PINK CHEEKS foi criada por atletas para pessoas reais" | fato_oficial | Meta description da home | 2026-11-19 | 2027-02-19 | |
| Gramaturas impressas nos tubos: Pink Stick FPS90 FPUVA70 = 15,5 g (8 tons com cor + 5 KM sem cor); Pro Stick FPS96 = 16 g; Clear Stick FPS70 = 12 g; Pro Cream FPS96 e Speedo FPS96 = 14 g | fato_oficial | Fotos oficiais dos tubos nas PDPs (`20261203-reforco/`) | 2026-12-03 | 2027-03-03 | As PDPs atuais do Pink Stick e do Pro Stick omitem o peso em texto, mas exibem `15,5g` e `16g` no rótulo frontal |
| Linhas: proteção solar, maquiagens com FPS (blush, pó, batom, corretivo, sombra), antiatrito, cabelos, kits e acessórios | fato_oficial | Menu do site | 2026-12-03 | 2027-03-03 | Fora do `/products.json` em 03/12: `kit-favoritos-manu-cit`, `sport-powder` com estojo (resta o refil) e `Kit Favoritos da Juh Pasa` |
| Trocas: desistência em até 7 dias do recebimento; defeito em até 30 dias; pedido pelo portal `pinkcheeks.troque.app.br` com e-mail ou CPF e o número do pedido | fato_oficial | `/policies/refund-policy` | 2026-11-19 | 2027-02-19 | |

---

## 3. Alertas Editoriais

- Testar pelo caminho do cliente: "Adicionar ao carrinho" no produto, gaveta, "Finalizar pedido"; no checkout, campo
  "Código de desconto ou cartão-presente", botão "Aplicar"; o desconto sai numa linha só, "Desconto no pedido".
- A gaveta do carrinho também tem um campo "Cupom"; a página ensina pelo checkout.
- Nunca citar cupons próprios da loja ou de terceiros (`BEMVINDO`, `CARRINHO10`, códigos de influenciadoras) nos artigos públicos.
- Protetor solar e maquiagem com FPS: sem promessa de efeito além do rótulo. Nos artigos, usar `affiliate: "pinkcheeks"`, `coupon: "PNK-EMCASACOMCECILIA"` (o código) e link
  relativo para `/cupons/pinkcheeks`, com a âncora exata "cupom Pink Cheeks".

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/pinkcheeks.png` | Logo laranja do header do site (`pinkcheeks_orange_….png`, baixado em 2026-11-19), em #FF7800, centrado em 256 × 256 sobre branco | Página da loja, cards, imagem de compartilhamento e `/sobre` | Logo da marca parceira, para divulgação da parceria |
| `/images/logos/bolinhas/pinkcheeks.png` | O mesmo logo em branco, 512 × 512 transparente, sobre o `background` #FF7800 | Bolinha da vitrine e de /reviews | Idem |
| `/images/logos/watermarks/pinkcheeks.webp` | O mesmo logo em preto, 480 px de largura | Marca-d'água da página e dos cards | Idem |
| `/images/reviews/pinkcheeks/cupom-pinkcheeks-checkout-com-cupom.webp` | Coluna do resumo do checkout no teste de 19/11, sem dado pessoal | `cartPrint` em "Como usar" | Próprio |

Para trocar um logo, criar arquivo com nome novo, conforme `docs/GUIA-MIDIA-EDITORIAL.md`.
