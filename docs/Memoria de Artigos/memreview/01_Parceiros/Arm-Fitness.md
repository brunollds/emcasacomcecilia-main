---
parceiro: "Arm Fitness"
slug_cupom: "arm-fitness"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-01-01"
---

# Dossiê Factual: Arm Fitness

Loja de cupom, cadastrada em 01/12/2026 a pedido do Bruno ("Novo afiliado Arm Fitness EMCASARM — 5% OFF pra quem usar,
sem link utm"). Página `/cupons/arm-fitness`, só em PT. A parceria veio sem link próprio: o `offerUrl` é o site oficial,
`https://www.armfitness.com.br/`. Marca de moda fitness feminina de Gaspar/SC (CNPJ 30.844.523/0001-85, pelo rodapé do
site), em Magazord, com aplicativo.

---

## 1. Dados Comerciais (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| EMCASARM dá 5% no pedido | condicao_comercial_volatil | Teste pelo Chrome no carrinho do site; `src/lib/couponsData.ts` (slug: `arm-fitness`) | 2026-12-01 | 2027-01-01 | Uma Legging Darkness preta: R$ 79,90 −R$ 4,00. Com o Top Faixa Alça Premium Amarelo Solar: R$ 168,90 −R$ 8,45. Com duas leggings e o top: R$ 248,80 −R$ 12,44 = R$ 236,36 | Alta |
| Soma com peça em promoção | condicao_comercial_volatil | Mesmo teste: o top estava a R$ 89,00 (de R$ 165,00) na página "Black Friday" (`/sale50off`) e entrou na base dos 5% | 2026-12-01 | 2027-01-01 | Não testado: Mystery Box e combos | Alta |
| O cupom entra no carrinho (`/checkout/cart`), em "Resumo da compra": campo "Cupom de desconto", botão "Aplicar", aviso "Cupom aplicado com sucesso!", linha "Descontos" com "Remover cupom", antes do login | condicao_comercial_volatil | Teste pelo Chrome | 2026-12-01 | 2027-01-01 | Caminho: tamanho, "Comprar", "Finalizar compra" no aviso. Parar antes do segundo "Finalizar compra", que leva ao login | Alta |
| Vale para clientes novos e antigos | condicao_comercial_volatil | Bruno, 01/12/2026 ("5% OFF pra quem usar") | 2026-12-01 | 2027-01-01 | Teste feito sem login | Alta |
| Frete grátis para todo o Brasil acima de R$ 199 | condicao_comercial_volatil | Rodapé do site e carrinho | 2026-12-01 | 2027-01-01 | O carrinho conta o valor dos produtos antes do cupom: com R$ 168,90 faltavam R$ 30,10; com R$ 248,80, frete grátis e total de R$ 236,36. CEP simulado de São Paulo/SP: R$ 10,75 a R$ 11,20, 9 a 10 dias úteis | Alta |
| Até 10x sem juros, parcela mínima de R$ 35; Pix pelo mesmo valor do cartão | condicao_comercial_volatil | "Política de Pagamento" e "Ver todas as formas de pagamento" do carrinho | 2026-12-01 | 2027-01-01 | Não aceita cartão internacional nem dois cartões na mesma compra | Alta |

---

## 2. Fatos Oficiais (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Moda fitness feminina: leggings, tops, shorts, conjuntos e macaquinhos; a loja cita mais de 100 mil pedidos entregues e mais de 500 mil peças produzidas | fato_oficial | Home e "Quem Somos" (`/sustentabilidade-fitness`) | 2026-12-01 | 2027-03-01 | Os números são da própria loja; o `aboutBrand` não os usa |
| Envio em até 72 h úteis depois do pagamento, por transportadora ou Correios | fato_oficial | "Política de Entrega" | 2026-12-01 | 2027-03-01 | O prazo conta a partir do despacho |
| Troca ou devolução pedida em até 7 dias do recebimento, pelo `armfitness.troque.app.br` ou por e-mail; peça nova, sem uso ou lavagem, com etiqueta; frete da troca pago pela loja (código de postagem); reembolso por estorno ou Pix em até 7 dias depois de a loja receber a peça | fato_oficial | "Política de Trocas e Devoluções" | 2026-12-01 | 2027-03-01 | O Item Misterioso não tem troca, salvo defeito de fabricação |

---

## 3. Alertas Editoriais

- O cupom da faixa "CUPOM" do site e os cupons de campanha da loja: **não citar**.
- Sem link de afiliado: o botão da página abre o site oficial.
- O cupom vale para clientes novos e antigos (regra das parcerias).
- Não foi pesquisado se sites de cupom anunciam percentual maior: a página não tem a pergunta "Existe cupom Arm Fitness de X%?".
- Retestar em 01/01 pelo caminho do cliente, com uma peça em promoção no carrinho.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/arm-fitness.png` | Logo do cabeçalho do site (`armfitness.cdn.magazord.com.br/resources/logo-arm.png`, 146 × 61 px, baixado em 2026-12-01 com o OK do Bruno), ampliado com a borda refeita, em #111111, 196 px de largura centrado em 256 × 256 sobre branco | Página da loja, cards, imagem de compartilhamento e `/sobre` | Logo da marca, para divulgação do cupom |
| `/images/logos/bolinhas/arm-fitness.png` | O mesmo letreiro em branco, 400 px de largura em 512 × 512 transparente, sobre o `background` #111111, com `round: true` | Bolinha da vitrine e de /reviews | Idem |
| `/images/logos/watermarks/arm-fitness.webp` | O mesmo letreiro em #111111, 480 px de largura | Marca-d'água da página e dos cards | Idem |
| `/images/reviews/arm-fitness/cupom-arm-fitness-carrinho-com-cupom.webp` | Print do carrinho do site com o EMCASARM aplicado (teste pelo Chrome, 01/12/2026), página ampliada a 150% e recortada | `cartPrint` da página | Print próprio |

O logo de origem é pequeno: se a marca mandar o arquivo em vetor, refazer os três com nome novo, conforme
`docs/GUIA-MIDIA-EDITORIAL.md`.
