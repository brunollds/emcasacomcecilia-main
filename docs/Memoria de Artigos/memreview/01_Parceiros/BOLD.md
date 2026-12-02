---
parceiro: "BOLD Snacks"
slug_cupom: "bold"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-01-02"
---

# Dossiê Factual: BOLD Snacks

Loja de código, cadastrada em 18/11/2026 a pedido do Bruno (`https://www.boldsnacks.com.br/discount/CECILIA15`). Página `/cupons/bold`, só em português. Marca de barras de proteína e snacks proteicos; o site roda no Shopify, com o checkout padrão. Reforço `v1.2` executado em `02/12/2026` ([[bold-snacks-reforco-fatos-0212]]).

---

## 1. Dados Comerciais (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom CECILIA15: 10% OFF nos testes pós-Black, cliente novo e antigo | condicao_comercial_volatil | Checkout Shopify (`boldsnacks.com.br`); handoff enviado para `src/lib/couponsData.ts` | 2026-12-02 | 2027-01-02 | O nome traz 15 da faixa anterior da parceria e chegou a 20% e 25% na Black Friday; fora de campanha aplicou 10%. `offerUrl` = `/discount/CECILIA15` (nunca abrir) | Alta |
| Testes compra única (02/12): 1x BOLD Caixa Mista R$ 179,00 -> R$ 161,10 (-R$ 17,90); Caixa Mista + Whey Chocolate ao Leite 450 g (de R$ 209,00 por R$ 189,00) = R$ 368,00 -> R$ 331,20 (-R$ 36,80, frete grátis, zero brinde de campanha) | teste_carrinho | Checkout Shopify, sem login e sem finalizar (`1-bruto/20261202-reforco/`) | 2026-12-02 | 2027-01-02 | Soma sobre preço promocional; um cupom por pedido | Alta |
| Frete grátis anunciado acima de R$ 249 na faixa do topo; no teste, Caixa Mista (R$ 179,00) + Creatina 300 g (R$ 89,00) = R$ 268,00 -> R$ 241,20 manteve Frete Grátis | teste_carrinho | Faixa do topo da home e checkout Shopify | 2026-12-02 | 2027-01-02 | A política escrita só cita cálculo pelo CEP; escrever como resultado observado no teste, sem generalizar | Alta |
| Assinatura BOLD Club (02/12): 1x BOLD Caixa Mista Mensal a R$ 152,00 -> R$ 136,80 com CECILIA15 (-R$ 15,20, 10%) + brinde KIT BOLD CHOCOMALTE 14G grátis + Frete Grátis. Preços no modal: 21 g R$ 152, 14 g R$ 109, Crunch R$ 152, Wafer R$ 101, Tube R$ 101, Whey 900 g R$ 279,65 | teste_carrinho | `/pages/bold-club` e checkout Shopify | 2026-12-02 | 2027-01-02 | A política de assinatura diz que condições não se acumulam automaticamente com cupons, com permanência mínima de 2 ciclos; escrever como valor observado na adesão | Alta |
| Reclame Aqui (6 meses: 01/06 a 30/11/2026): Boa, 7,6/10, 127 reclamações, 100% respondidas, 80,9% resolvidas, 63,8% voltariam, nota 6,45, 6d 1h (12m: Boa 7,7/10; Geral: Boa 7,7/10, atraso na entrega 22,13%) | reputacao | `reclameaqui.com.br/empresa/bold-snacks/` | 2026-12-02 | 2027-01-02 | Empresa verificada, CNPJ 28.866.724/0001-31, alerta contra golpe das 48 barras por R$ 99,90 | Alta |
| Cashback de até 10% para a próxima compra (validade 60 a 120 dias, abate até 30%) | condicao_comercial_volatil | `/pages/politica-de-cashback` | 2026-12-02 | 2027-01-02 | Não soma com cupons nem vale em produto em promoção pela política | Alta |

---

## 2. Fatos Oficiais (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Marca criada em 2018 ("Desde 2018 construímos produtos...") | fato_oficial | `/pages/sobre-nos` e Receita (CNPJ 28.866.724/0001-31) | 2026-12-02 | 2027-03-02 | BARRIND INDUSTRIA E COMERCIO DE ALIMENTOS LTDA, Divinópolis (MG) |
| Acordo com o Grupo Ferrero anunciado em 18/03/2026 | fato_publico | Comunicado oficial da Ferrero (`ferrero.com/br/pt/node/235`) | 2026-12-02 | 2027-03-02 | Sem confirmação pública de fechamento nas fontes primárias consultadas; retirar menção a "depende do Cade" |
| Linha: barras BOLD (21 g e 14 g de proteína), Crunch, Tube, Wafer, whey 3W em pacote (900 g, 450 g, incluindo Creme de Coco no 900 g) e sachês, creatina 300 g | fato_oficial | Menu e fichas da loja | 2026-12-02 | 2027-03-02 | Creatina 300 g (R$ 89) segue sem tabela HTML, ingredientes em texto ou laudo na página |
| Trocas: desistência em até 7 dias da entrega, embalagem original sem violação do lacre, com a nota fiscal e todos os produtos do pedido; troca e cancelamento pelo atendimento | fato_oficial | `/pages/politica-de-trocas-e-devolucoes` | 2026-12-02 | 2027-03-02 | |

---

## 3. Alertas Editoriais

- **Percentual dinâmico do código `CECILIA15`:** sempre conferir no checkout; fora de campanha aplicou `10%` em `02/12/2026`, tendo chegado a `20%` e `25%` na Black Friday e trazendo `15` no nome da parceria. Nas FAQs de cupom, registrar que faixas maiores podem voltar em campanhas e que vale o resumo do checkout no momento da compra.
- **Nunca citar os cupons da própria loja** (decisão do Bruno em 18/11), nem dizer que o `CECILIA15` é o maior desconto. Nunca abrir `/discount/CECILIA15`.
- **Rótulos:** `BOLD 21 g`, `BOLD 14 g` e `Crunch` trazem colágeno hidrolisado nos ingredientes (`Wafer` e `Tube`, não); `Cookies Black 14 g` tem tabela HTML publicada (`157 kcal`, `2,5 g` açúcares totais), mas foto secundária divergente na galeria; `Chocomalte 21 g` ainda repete `"46,3g"` no texto corrido abaixo da tabela (`6,3 g`); `Tube` mantém tabela repetida de `179 kcal` em Avelã e Trufa; `Whey Creme de Coco 900 g` declara `122 kcal`, `22 g` proteína, `2,3 g` açúcares totais e `leite de coco em pó`. Todos declaram `"contém glúten"` e `"contém lactose"`.
- Suplemento e alimento sem promessa de efeito. Nos artigos, usar `affiliate: "bold"`, `coupon: "CECILIA15"` e link relativo para `/cupons/bold`, com a âncora `"cupom BOLD"`.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/bold.png` | Marca BOLD recortada da imagem de compartilhamento oficial do site (`bold_snacks_seo.png`, baixada em 2026-11-18), em #00A0B1, centrada em 256 × 256 sobre branco | Página da loja, cards, imagem de compartilhamento e `/sobre` | Logo da marca parceira, para divulgação da parceria |
| `/images/logos/bolinhas/bold.png` | A mesma marca em branco, 512 × 512 transparente, sobre o `background` #00A0B1 | Bolinha da vitrine e de /reviews | Idem |
| `/images/logos/watermarks/bold.webp` | A mesma marca em preto, 480 px de largura | Marca-d'água da página e dos cards | Idem |
| `/images/reviews/bold/cupom-bold-checkout-com-cupom.webp` | Coluna do resumo do checkout no teste de 18/11, sem dado pessoal | `cartPrint` em "Como usar" | Próprio |

Para trocar um logo, criar arquivo com nome novo, conforme `docs/GUIA-MIDIA-EDITORIAL.md`.
