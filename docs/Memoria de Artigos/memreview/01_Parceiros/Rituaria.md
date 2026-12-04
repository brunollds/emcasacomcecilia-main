---
parceiro: "Rituária"
slug_cupom: "rituaria"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-01-04"
---

# Dossiê Factual: Rituária

Loja de código, sem link de afiliado, cadastrada em 17/11/2026 a pedido do Bruno ("Para divulgar · 10% para quem
comprar", EMCASA, "não tem utm pelo que vi") e revalidada em 04/12/2026 (`05_Demanda/parceiros/rituaria/1-bruto/20261204-reforco/`). Página `/cupons/rituaria`, só em português. Marca brasileira de
suplementos, superfoods e dermocosméticos; o site é Shopify, com o checkout próprio em `seguro.rituaria.com.br`.

---

## 1. Dados Comerciais (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom EMCASA, 10% OFF, cliente novo e antigo, sobre preços promocionais e kits | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `rituaria`) e testes em `seguro.rituaria.com.br` | 2026-12-04 | 2027-01-04 | Sem link próprio: o botão leva a `https://www.rituaria.com.br/`. Em 04/12: `Brain+ 30d` R$ 79,90 − R$ 7,99 = **R$ 71,91** (10% exatos; em 01/12 houve variação pontual de 15%, R$ 59,90 → R$ 50,92, já encerrada) | Alta |
| Teste 04/12 com 3 suplementos da coleção `/collections/leve-3-pague-2`: `Greens Maçã Verde` (R$ 59,90) + `Mov Nutri` (R$ 69,90) + `Fórmula Fabulosa` (R$ 69,90) = R$ 199,70 → `EMCASA` − R$ 19,97 → **R$ 179,73** | teste_carrinho | Checkout `seguro.rituaria.com.br`, sem login, sem finalizar | 2026-12-04 | 2027-01-04 | **Black November / Leve 3, Pague 2 encerrado no checkout:** embora `/collections/leve-3-pague-2` seguisse aberta com 19 itens, `"L3P2 SUPLEMENTOS"` não disparou em 04/12 (testes históricos de 17/11, 18/11 e 22/11 ficam como registro da campanha de novembro) | Alta |
| Pix: "Você ganhou 5% de desconto pagando com Pix" | condicao_comercial_volatil | Checkout, etapa de identificação | 2026-12-04 | 2027-01-04 | A soma com o cupom no pagamento não foi vista (etapa bloqueada antes da identificação); regra do Bruno: cupom vale em todo pagamento | Média |
| Cashback de 10% para a próxima compra, em forma de cupom; "Descontos e Cashback não são cumulativos. Você pode escolher apenas um benefício por compra." | condicao_comercial_volatil | `https://www.rituaria.com.br/policies/terms-of-service` e faixa da home | 2026-12-04 | 2027-01-04 | Com o EMCASA aplicado, o checkout segue mostrando o aviso de 10% de cashback, mas os Termos vedam acúmulo | Alta |
| Frete grátis: SP, ES, RJ e MG acima de **R$ 159,90**; PR, SC, RS, DF, GO, MS e MT acima de **R$ 169,90**; Nordeste e Norte acima de **R$ 189,90** | condicao_comercial_volatil | Faixa da home (`"A PARTIR DE R$159,9*"`) e Central de Ajuda (`app.goconnect360.com.br/hc/rituaria/pt_BR/categories/poltica-de-frete`) | 2026-12-04 | 2027-01-04 | Correios (PAC e SEDEX); não informa se o mínimo conta antes ou depois do cupom (etapa `2 Entrega` exige identificação pessoal) | Alta |
| Parcelamento: 3x sem juros no cartão | condicao_comercial_volatil | Faixa da home | 2026-12-04 | 2027-01-04 | | Média |
| Reclame Aqui (`/empresa/rituaria-home/`, CNPJ `60.453.162/0003-79`, 5 anos, `Empresa verificada`, 5º lugar em Suplementos Alimentares e Fórmulas) | reputacao_volatil | Leitura no navegador em 04/12/2026 | 2026-12-04 | 2027-01-04 | 6m (`01/06–30/11/2026`): **RA1000 8,7/10** (803 rec., 100% resp., 0 aguardando, 460 aval., 93,6% sol., 77,2% volt., nota cons. 7,73, 4d 15h). 12m: RA1000 8,7 (1.880 rec., 95,5% sol., 3d 17h). 2025: RA1000 8,4. 2024: RA1000 8,5. Geral: RA1000 8,6 (2.679 rec., 99,6% resp., 12 aguardando; `Produto não recebido` 32,47%) | Alta |

---

## 2. Fatos Oficiais (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Marca criada em 2021, idealizada pela Gabi; suplementos, superfoods e skincare, "de dentro para fora e de fora para dentro"; possui Loja Oficial verificada no Mercado Livre (`mercadolivre.com.br/loja/rituaria`), mas `EMCASA` vale apenas em `rituaria.com.br` | fato_oficial | `https://www.rituaria.com.br/pages/sobre-nos` e SERP/ML lida em 04/12/2026 | 2026-12-04 | 2027-03-04 | Operação da Beauty Hub Varejo Ltda, CNPJ 60.453.162/0001-07, Serra/ES (rodapé); Reclame Aqui traz 60.453.162/0003-79 (mesma raiz); termos citam Maga Comércio Ltda (38.246.589/0001-85). Na Amazon há anúncios com a marca, sem loja oficial confirmada |
| Trocas: desistência em 7 dias corridos do recebimento, devolução gratuita e reembolso integral com frete; defeito, avaria ou produto errado em até 30 dias; sem troca por insatisfação depois do uso | fato_oficial | Central de ajuda, Trocas e Cancelamentos | 2026-12-04 | 2027-03-04 | Pedido pelo portal de trocas da loja |

---

## 3. Alertas Editoriais

Nunca citar códigos de terceiros nem da loja: em 17/11 a IA do Google listava códigos de outros sites e cupons da
própria loja (inclusive de primeira compra), com percentuais de 10% a 20%. A página responde "Existe cupom Rituária de
20%?" sem nomear código. O cadastro do site oferece 10% de boas-vindas: não citar sem decisão do Bruno. Nos artigos,
usar `affiliate: "rituaria"`, `coupon: "EMCASA"` (o código) e link relativo para `/cupons/rituaria`, com a âncora exata "cupom Rituária".

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/rituaria.png` | Logo oficial do site (`/cdn/shop/files/logo_rituaria_oficial.png`, PNG 1009 × 301), baixado em 2026-11-17 com o OK do Bruno, centrado em 256 × 256 sobre branco | Página da loja, cards, imagem de compartilhamento e `/sobre` | Logo da marca parceira, para divulgação da parceria |
| `/images/logos/bolinhas/rituaria.png` | O mesmo nome em branco, 512 × 512 transparente, sobre o `background` #8E7396 (o lilás do botão Atacado do site) | Bolinha da vitrine e de /reviews | Idem |
| `/images/logos/watermarks/rituaria.webp` | O mesmo logo em preto, 480 px de largura | Marca-d'água da página e dos cards | Idem |
| `/images/reviews/rituaria/cupom-rituaria-checkout-com-cupom.webp` | Print do resumo do checkout no teste 1 de 17/11, sem dado pessoal | `cartPrint` em "Como usar" | Próprio |
| `/images/reviews/rituaria/rituaria-cabelo-*.webp` (capa, frascos e tabelas do Capilar Nutri e da Fórmula Fabulosa) | Fotos das páginas de produto no CDN da loja, baixadas em 2026-12-04 com o OK do Bruno; capa no painel verde, aprovada no mesmo dia (`docs/auditoria-capas/lote-20261204-rituaria-rt7`) | RT7, `rituaria-cabelo-capilar-nutri-ou-formula-fabulosa` | Imagens oficiais da marca parceira, para divulgação |
| `/images/reviews/rituaria/4mag-rituaria-*.webp` (capa, frasco de 30 dias, pote de 90 dias, tabela de 152 mg e os quatro tipos de magnésio) | Fotos das páginas do 4Mag no CDN da loja, baixadas em 2026-12-04 com o OK do Bruno; capa no painel verde, aprovada no mesmo dia (`docs/auditoria-capas/lote-20261204-rituaria-rt9`). Fora: as artes que falam de sono, TPM ou humor | RT9, `4mag-rituaria-para-que-serve-como-tomar` | Imagens oficiais da marca parceira, para divulgação |
| `/images/reviews/rituaria/rituaria-ou-always-fit-capa.webp` | Capa no painel verde com os recortes do 4Mag e do Capilar Nutri (fotos oficiais de 2026-12-04), aprovada pelo Bruno no mesmo dia (`docs/auditoria-capas/lote-20261204-rituaria-rt11`); sem foto nem logo da Always Fit | RT11, `rituaria-ou-always-fit` | Imagens oficiais da marca parceira, para divulgação |

Os arquivos estão no CDN e no mapa de entrega. Para trocar um logo, criar arquivo com nome novo, conforme
`docs/GUIA-MIDIA-EDITORIAL.md`.
