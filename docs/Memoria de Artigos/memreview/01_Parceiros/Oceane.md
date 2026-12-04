---
parceiro: "Océane"
slug_cupom: "oceane"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-01-03"
---

# Dossiê Factual: Océane

Loja de cupom, cadastrada em 23/11/2026 a pedido do Bruno ("Novo afiliado Oceane", com o print da sacola do app) e revalidada em 03/12/2026 (`05_Demanda/parceiros/oceane/1-bruto/20261203-reforco/`). Página
`/cupons/oceane`, só em PT. O link da parceria é o site oficial com o parâmetro da campanha:
`https://www.oceane.com.br/?utmi_pc=emcasa`, guardado como veio. Marca de beleza de Vila Velha/ES (CNPJ 04.484.321/0007-55,
pelo rodapé do site), em VTEX, com aplicativo e lojas físicas.

---

## 1. Dados Comerciais (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| EMCASA dá 10% no pedido, no app e no site, inclusive sobre itens remarcados, kits de presente e desconto progressivo de 10% | condicao_comercial_volatil | Teste no app (23/11) e testes na sacola VTEX do site em 23/11 e 03/12/2026; `src/lib/couponsData.ts` (slug: `oceane`) | 2026-12-03 | 2027-01-03 | Site (03/12, 3 itens no progressivo): Esponja Flat Blend R$ 41,90 + Kit Minis Blush/Iluminador R$ 79,90 + Batom Glossy R$ 59,90 = R$ 181,70 → R$ 163,53 com progressivo de 10% → **R$ 147,18** com `EMCASA` (desconto total R$ 34,52, 19% sobre a vitrine). App (23/11): R$ 201,70 −R$ 20,17 = R$ 181,53 | Alta |
| Campanha "Natal OCN" com Desconto Progressivo em itens selecionados (`/desconto-progressivo`, sem data de fim publicada) e Kits de Natal (`/kits-de-natal`) | condicao_comercial_volatil | Home, `/desconto-progressivo` e `/kits-de-natal` lidos no navegador em 03/12/2026; banner `oceane-desconto-progressivo-natal-2026.json` | 2026-12-03 | 2026-12-26 | 5% OFF em 2 itens selecionados, 10% OFF em 3 ou mais e 15% OFF no app em 4 ou mais (acúmulo com `EMCASA` testado na faixa de 10% no site). Sacola de presente anunciada a R$ 1 no carrinho em `/kits-de-natal` (avulsas R$ 10 P / R$ 12 M) | Alta |
| Soma com os preços especiais do app | condicao_comercial_volatil | Print do Bruno (23/11/2026): Face Palette (R$ 89,90 no app) e Mini Retouch (R$ 45,90 no app) ganharam os 10% | 2026-11-23 | 2026-12-23 | O app mostra, em cada item, o preço já com o cupom (Face Palette esgotada no site em 03/12) | Alta |
| O cupom entra na sacola do checkout (`/checkout/#/cart`): campo "Cupom de desconto", botão "Adicionar", linha "Descontos", antes da identificação | condicao_comercial_volatil | Testes pelo navegador em 23/11 e 03/12/2026 | 2026-12-03 | 2027-01-03 | Caminho: "Adicionar à sacola", gaveta da sacola, botão no fim da gaveta. Parar antes de submeter pagamento | Alta |
| Mesmo desconto dos cupons de primeira compra da loja | condicao_comercial_volatil | Bruno, 23/11/2026 | 2026-12-03 | 2027-01-03 | Os cupons próprios da loja (primeira compra no app e no site, faixa do topo do site) **não são citados** | Alta |
| O cupom vale no Pix e em todas as formas de pagamento | condicao_comercial_volatil | Regra do Bruno (20/11/2026) + `/politica-de-pagamento` (03/12/2026) | 2026-12-03 | 2027-01-03 | Não há desconto extra de Pix anunciado pela loja | Alta |
| Até 6x sem juros no cartão (parcela mínima de R$ 30); mínimo de frete grátis e de brindes conta **depois** dos descontos | condicao_comercial_volatil | `/politica-de-pagamento`, `/politica-de-entrega` e teste de sacola em SP (`01001-000`) em 03/12/2026 | 2026-12-03 | 2027-01-03 | A política não publica piso fixo de frete grátis nem de brindes (**não publicar "R$ 300" nem faixas de brinde**). No teste em SP: R$ 307,35 tinha frete grátis; com `EMCASA`, caiu a R$ 276,62 + R$ 14,92 de frete = **R$ 291,54** (e trocou o brinde) | Alta |
| Reclame Aqui `Océane Beauty & Smart - Loja Online` (`/empresa/oceane-beauty-e-smart-loja-online/`, CNPJ `04.484.321/0007-55`, 8 anos, selo `Empresa verificada`) | reputacao_volatil | Leitura no navegador em 03/12/2026 | 2026-12-03 | 2027-01-03 | 6m (`01/06–30/11/2026`): **Ótima 8,6/10** (331 rec., 92,7% resp., 17 aguardando, 208 aval., 90,4% sol., 81,8% volt., nota cons. 8,14, 1d 7h). 12m: Boa 7,4 (1.584 rec., 15d 1h). 2025: Boa 7,3. 2024: Boa 7,4 (22d 23h). Geral: Boa 7,5 (3.697 rec.; Produto não recebido 26,44%). Separar do perfil físico `oceane-femme` (9,3 RA1000) | Alta |

---

## 2. Fatos Oficiais (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Marca de beleza criada em 2008; maquiagem (linha Océane Edition), skincare com itens específicos feitos na Coreia do Sul, cabelos, bem-estar e acessórios; primeiro produto foram os lenços removedores de esmalte | fato_oficial | `/quem-somos` e blog oficial | 2026-11-23 | 2027-02-23 | Base do `aboutBrand` |
| Devolução em até 7 dias corridos do recebimento; defeito em até 30 dias; sem uso, embalagem original, com a DANFE e os lacres; pedido pelo e-mail info@oceane.com.br; troca vira vale-troca / vale-compras com validade de 30 dias após o recebimento, vinculado ao CPF do comprador | fato_oficial | Páginas "Trocas e devoluções" e `/politica-de-pagamento` (03/12/2026) | 2026-12-03 | 2027-03-03 | A FAQ e os guias de confiança citam |

---

## 3. Alertas Editoriais

- Os cupons próprios da loja (primeira compra no site e no app, cupom da faixa do topo): **não citar**.
- O link da parceria (`?utmi_pc=emcasa`) não se abre nos testes: testar pelo site sem o parâmetro.
- O código EMCASA também é o de outras parceiras (Denavita, HolyFoods, Petz, Rituária): todo texto sobre ele diz qual loja.
- O cupom vale para clientes novos e antigos (regra das parcerias).
- **Frete e brindes**: nunca publicar `"R$ 300"` como piso de frete grátis nem publicar faixas fixas de brinde; escrever apenas que o mínimo varia por região e conta depois dos descontos, citando os dois pontos observados no teste (`R$ 307,35` sem frete vs `R$ 276,62 + R$ 14,92 = R$ 291,54` em SP).
- **Reclame Aqui**: não incluir número decimal (`8,3`, `8,6`) em `description` ou `metaDescription` dos artigos (deixar apenas a faixa `"Ótima"` nos snippets para não vencer na virada do mês).

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/oceane.png` | Logo do checkout do site (SVG do `oceane.vtexassets.com`, baixado em 2026-11-23), grafite #383935 com o ponto rosé #BF9DA0, centrado em 256 × 256 sobre branco | Página da loja, cards, imagem de compartilhamento e `/sobre` | Logo da marca, para divulgação do cupom |
| `/images/logos/bolinhas/oceane.png` | O mesmo letreiro em branco (o ponto segue rosé), 430 px de largura em 512 × 512 transparente, sobre o `background` #383935, com `round: true` | Bolinha da vitrine e de /reviews | Idem |
| `/images/logos/watermarks/oceane.webp` | O mesmo letreiro nas cores originais, 480 px de largura | Marca-d'água da página e dos cards | Idem |
| `/images/reviews/oceane/cupom-oceane-sacola-app-com-cupom.webp` | Print do Bruno da Sacola do app com o cupom (23/11/2026), sem a barra de status | `cartPrint` da página | Print próprio |

Para trocar um logo, criar arquivo com nome novo, conforme `docs/GUIA-MIDIA-EDITORIAL.md`.
