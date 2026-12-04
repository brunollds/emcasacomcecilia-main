---
parceiro: "Cicatribem"
slug_cupom: "cicatribem"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-01-04"
---

# Dossiê Factual: Cicatribem

Loja de cupom, cadastrada em 04/12/2026 a pedido do Bruno ("Novo afiliado", com o link e o cupom EMCASACOMCECILIA).
Página `/cupons/cicatribem`, só em PT. O `offerUrl` é o link como veio, da Inbazz:
`https://cicatribem.com.br/?utm_source=inbazz&utm_medium=EMCASACOMCECILIA&utm_campaign=CAMPANHA`. Marca de
dermocosméticos em Shopify. Razão social nos termos: FACCO E F Comércio de Cosméticos e Suplemento e Serviços EIRELI,
CNPJ 39.420.373/0001-57.

---

## 1. Dados Comerciais (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| EMCASACOMCECILIA dá 10% em cada produto | condicao_comercial_volatil | Teste pelo Chrome na gaveta do carrinho; `src/lib/couponsData.ts` (slug: `cicatribem`) | 2026-12-04 | 2027-01-04 | Creme Clareador para Rosto, Corpo e Área Íntima: R$ 159,90 −R$ 15,99 = R$ 143,91 | Alta |
| Soma com kit em promoção e com o desconto por quantidade | condicao_comercial_volatil | Mesmo teste, conferido no checkout | 2026-12-04 | 2027-01-04 | Kit Duplinha Regenerador e Esfoliante Corporal a R$ 233,82 (de R$ 259,80) −R$ 23,38 = R$ 210,44. Pedido: R$ 393,72 → R$ 354,35 com o cupom → "6% OFF - 2 UNIDADES" −R$ 21,26 = R$ 333,09 (economia total R$ 60,63). A gaveta anuncia 12% com 3 itens; a faixa da home, 18% com 4. Não testados: 3 e 4 itens | Alta |
| O cupom entra na gaveta "Seu carrinho": campo "Código de desconto", botão "Aplicar", linha "Desconto"; segue aplicado no checkout | condicao_comercial_volatil | Teste pelo Chrome | 2026-12-04 | 2027-01-04 | Caminho: "Comprar agora" no produto, oferta extra recusada em "Não quero, seguir sem". Parar na tela de Informações do checkout (pede e-mail e endereço) | Alta |
| Vale para clientes novos e antigos | condicao_comercial_volatil | Regra das parcerias; teste feito sem login | 2026-12-04 | 2027-01-04 | Sem ressalva | Alta |
| Sem frete grátis: R$ 4,90 em Sul, Sudeste e Centro-Oeste acima de R$ 124,90; R$ 9,90 em Norte e Nordeste acima de R$ 199; abaixo, cotação. Conta o total depois dos descontos | condicao_comercial_volatil | "Condições de Frete" (`/pages/condicoes-frete`, julho de 2026) | 2026-12-04 | 2027-01-04 | Frete não simulado (pede endereço) | Alta |
| Pix com 5%; cartão em até 12x com juros a partir de 2x; Apple Pay e Google Pay | condicao_comercial_volatil | "Formas de Pagamentos" (`/pages/formas-de-pagamentos`) | 2026-12-04 | 2027-01-04 | Pix com o cupom não testado (etapa de pagamento pede dados pessoais) | Alta |
| Cashback de 25% dos produtos, cupom pelo WhatsApp, 60 dias, pedido mínimo de 4× o cashback; o resgate não é cumulativo com outros cupons, salvo indicação em contrário | condicao_comercial_volatil | "Regulamento Cashback" (`/pages/regulamento-cashback-cicatribem`, vigência desde 10/07/2026) | 2026-12-04 | 2027-01-04 | Não testado se a compra com o EMCASACOMCECILIA acumula cashback | Alta |

---

## 2. Fatos Oficiais (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Linha: clareadores (rosto, corpo, área íntima), antiestrias, esfoliante, gel redutor, séruns faciais (GHK-Cu, PDRN), protetor solar mineral FPS 50, linhas Pérolas e Sensation, kits de rotina | fato_oficial | Home e rodapé | 2026-12-04 | 2027-03-04 | Fotos de antes e depois e prazos de resultado são da loja: não repetir como promessa |
| Pedido faturado e despachado em 3 a 5 dias úteis; modalidades Expresso, Econômico e Super Expressa; rastreio pelo CPF em `rastreio.cicatribem.com.br` | fato_oficial | "Política de frete" (`/policies/shipping-policy`) | 2026-12-04 | 2027-03-04 | O FAQ da loja fala em 7 a 15 dias úteis de entrega |
| Troca ou desistência em até 7 dias corridos do recebimento, reembolso em até 10 dias úteis ou troca por produto em estoque; defeito pelo contato com a equipe | fato_oficial | "Política de reembolso" (`/policies/refund-policy`) | 2026-12-04 | 2027-03-04 | Sem ressalva |

---

## 3. Alertas Editoriais

- O cupom de 10% da newsletter (primeira compra) é da loja: **não citar**.
- Dermocosmético: nenhuma promessa de resultado ("clareia", "elimina estrias") como fato nosso; o que a loja diz, atribuído a ela.
- O link de afiliado é da Inbazz: não abrir nem clicar nele nos testes; usar `cicatribem.com.br` direto.
- Não foi pesquisado se sites de cupom anunciam percentual maior: a página não tem a pergunta "Existe cupom Cicatribem de X%?".
- Retestar em 01/01 pelo caminho do cliente, com um kit em promoção e 2 itens no carrinho.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/cicatribem.png` | Logo do cabeçalho do site (`cicatribem.com.br/cdn/shop/files/LogoSite.png`, 280 × 80 px, baixado em 2026-12-04 com o OK do Bruno), 196 px de largura centrado em 256 × 256 sobre branco | Página da loja, cards, imagem de compartilhamento e `/sobre` | Logo da marca, para divulgação do cupom |
| `/images/logos/bolinhas/cicatribem.png` | O mesmo letreiro em branco, 400 px de largura em 512 × 512 transparente, sobre o `background` #007ca0, com `round: true` | Bolinha da vitrine e de /reviews | Idem |
| `/images/logos/watermarks/cicatribem.webp` | O mesmo letreiro nas cores originais, 480 px de largura | Marca-d'água da página e dos cards | Idem |
| `/images/reviews/cicatribem/cupom-cicatribem-checkout-33309-0412.webp` | Print do resumo do checkout com o EMCASACOMCECILIA e o 6% por 2 unidades (teste pelo Chrome, 04/12/2026) | `cartPrint` da página | Print próprio |
| `/images/reviews/cicatribem/*-capa.webp` (seis capas do pacote CI1 a CI4, CI6 e CI7) e as fotos `clareador-cicatribem-creme-quadrada`, `clareador-cicatribem-serum-quadrada`, `clareador-cicatribem-kit-protetor-quadrada` e `creme-para-estrias-cicatribem-quadrada` (as versões `-frasco`/`-kit-protetor` do #1766 saíram cortadas pelo trim automático e não são usadas) | Fotos das páginas de produto no CDN da loja, baixadas em 2026-12-04 com o OK do Bruno; capas no painel verde, aprovadas no mesmo dia (`docs/auditoria-capas/lote-20261204-cicatribem`); nas capas, os selos de texto das fotos do creme e do sérum foram apagados | Artigos do pacote Cicatribem | Imagens oficiais da marca parceira, para divulgação |

O logo de origem é pequeno: se a marca mandar o arquivo em vetor, refazer os três com nome novo, conforme
`docs/GUIA-MIDIA-EDITORIAL.md`. Cor da marca: #007ca0, a do letreiro.
