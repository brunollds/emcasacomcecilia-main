---
parceiro: "Black Skull"
slug_cupom: "black-skull"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-01-13"
---

# Dossiê Factual: Black Skull

Parceria iniciada em 13/10/2026 com a página `/cupons/black-skull`, ainda sem artigo.

---

## 1. Dados Comerciais & Cupons (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom `CECILIA10`: 10% OFF em todo o site | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `black-skull`) | 2026-12-05 | 2027-01-05 | Todas as formas de pagamento; soma com as promoções vigentes (retestado na sacola em 30/11 e em 05/12/2026: 10% lineares sobre itens remarcados, R$ 354,60 -> R$ 319,14) | Alta |
| Sem link de afiliado: `offerUrl` é o site oficial | condicao_comercial_volatil | `offerUrl` em `src/lib/couponsData.ts` | 2026-12-05 | 2027-01-05 | `blackskull.com.br` redireciona para `blackskullusa.com.br` | Alta |
| Mercado Livre: loja oficial `mercadolivre.com.br/loja/black-skull`; três shortlinks no código: `https://meli.la/1R7Zwan` (`mercadoLivreUrl` em `couponsData.ts`), `https://meli.la/2knUCTL` (loja em `black-skull-mercado-livre-ou-site.json`) e `https://meli.la/2Sr34hZ` (produto `Whey 100% HD 900 g` baunilha em `black-skull-mercado-livre-ou-site.json`) | condicao_comercial_volatil | Bruno, 27/10/2026; auditoria de 30/11/2026 | 2026-12-05 | 2027-01-05 | O cupom não vale no Mercado Livre; lá vale o preço do anúncio. Conferir com o Bruno/sessão de cupons qual atalho de loja (`1R7Zwan` ou `2knUCTL`) deve ficar unificado | Alta |

Testes de checkout:
- `2026-10-13` (prints do Bruno): carrinho de R\$ 364,33 com regata, kit de whey, creatina e pré-treino e glutamina → R\$ 327,89 com `CECILIA10` (`-R$ 36,44`).
- `2026-11-30` ([[black-skull-reforco-fatos-3011]] e `05_Demanda/parceiros/black-skull/1-bruto/20261130-reforco/`): sacola de 6 itens R\$ 434,81 → R\$ 391,33 com frete grátis (`CEP 01310-100`); prova real do piso de R\$ 199,90 pós-cupom com 4 itens de R\$ 213,60 (frete grátis antes do código) → R\$ 192,24 em produtos + R\$ 13,26 de frete (`Mandaê`) = R\$ 205,50 (economia líquida de R\$ 8,10); `Whey 100% HD 1,8 kg` a R\$ 219,90 (frete grátis) → R\$ 197,91 + R\$ 13,32 de frete = R\$ 211,23.

O código `CECILIA10` também foi o da Kopenhagen (pausada) e o primeiro da DAMIE (histórico). Nos
artigos, o código vale para a loja do `affiliate` do artigo.

Pagamento e frete publicados pela loja, lidos no site dela em 2026-11-12 pela sessão de cupons (estão em `/cupons` desde o #924; reler na rodada mensal):

- Parcelamento: até 8x sem juros no cartão, com parcela mínima de R$ 50; Pix parcelado em 4x sem juros, com a primeira parcela na hora e as demais a cada 15 dias (`/institucional/politica-de-pagamento`).
- Frete grátis: acima de R$ 199,90 no Sul e no Sudeste, de R$ 249,90 no Centro-Oeste e de R$ 299,90 nas demais regiões, sobre o total do carrinho já com os descontos (`/institucional/politica-de-entrega`). A faixa "frete grátis para todo o Brasil" da home remete a essas regras.

---

## 2. Fatos Oficiais & Catálogo (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Marca de suplementos para treino ("Heavy Sports Nutrition"), loja VTEX em blackskullusa.com.br | fato_oficial | Site oficial | 2026-10-13 | 2027-01-13 | Vendedor no carrinho: "BLACKSKULL USA" |
| Linha vista no carrinho: whey, creatina, pré-treino, glutamina, regatas | fato_oficial | Carrinho do teste de 13/10 | 2026-10-13 | 2027-01-13 | |

| Empresa: GDS Grow Dietary Supplements do Brasil S/A, CNPJ 19.897.687/0001-38, matriz em Embu das Artes (SP), ativa desde 18/03/2014, fábrica de complementos alimentares | fato_oficial | Rodapé e BrasilAPI | 2026-10-14 | 2027-01-13 | O "Sobre nós" diz "marca brasileira", "inaugurada no Brasil em 2015", "através da Grow Dietary Supplements Labs USA (GDS)". Nenhuma fonte oficial cita Integralmédica nem Probiótica |
| Trocas: arrependimento em 7 dias (loja paga, sem devolução parcial); troca comum pedida em 30 dias, com postagem e reenvio pagos pelo cliente; defeito pago pela loja | politica | `/institucional/trocas-e-devolucoes` | 2026-10-14 | 2027-01-13 | E-mail sac@blackskullusa.com |
| Frete grátis: Sul e Sudeste acima de R$ 199,90; Centro-Oeste acima de R$ 249,90; demais acima de R$ 299,90; conta o total com desconto | condicao_comercial_volatil | `/institucional/politica-de-entrega` | 2026-10-14 | 2026-11-14 | |
| Atendimento: SAC 0800-770 4260, (11) 4189-7000, segunda a sexta, das 8h às 18h. Pagamento: cartões em até 8x sem juros (parcela mínima R$ 50), Pix, Pix parcelado em 4x e boleto | fato_oficial | `/institucional/entre-em-contato` e `/institucional/politica-de-pagamento` | 2026-11-30 | 2027-01-30 | Em 30/11, `/institucional/sobre-nos`, `/entre-em-contato`, `/trocas-e-devolucoes`, `/politica-de-entrega` e `/politica-de-pagamento` responderam normalmente |

Bruno (14/10/2026): o `CECILIA10` vale em todas as formas de pagamento e para conta nova e antiga.
Prints do checkout e do Reclame Aqui em `midia-staging/2026-10-14-onboarding-black-skull/`.

---

## 3. Alertas Editoriais

- **Origem e comparativo com a Dark Lab (24/10/2026):** o site oficial diz "marca brasileira", sede em Embu das Artes (SP), no Brasil desde 2015, desenvolvida "através da Grow Dietary Supplements Labs USA (GDS)"; empresa GDS Grow Dietary Supplements do Brasil S/A, CNPJ 19.897.687/0001-38 (BrasilAPI). Nenhuma fonte primária a liga à Integralmédica. Na série 1 a 1, a Dark Lab entra sem link, cupom, foto ou print, e o caso Bioghen fica fora do texto (Bruno). Briefing [[black-skull-ou-dark-lab]].

> [!WARNING]
> Em fevereiro de 2025, a Anvisa proibiu 19 produtos manipulados vendidos com o nome Black Skull,
> feitos por uma farmácia de manipulação (OficialMed, Apucarana/PR). A marca disse que a linha
> tradicional de suplementos não foi atingida. A página de cupom não cita o caso (decisão do
> Bruno, 13/10/2026). Os artigos de onboarding também não citam o caso (decisão do Bruno de
> 14/10/2026, PR #88). Se um artigo futuro tratar o tema, usar as fontes oficiais da Anvisa.

- **Leitura de 23/10/2026 (pautas A6, A12, A14):** nenhuma página mostra desconto no Pix; a loja não vende pré-treino sem cafeína; a tabela do Bone Crusher 300 g na página é uma imagem chamada "ChatGPT Image 8 de out. de 2026" e só vira fato com confirmação da marca; a Creatine Turbo explica na página que os rótulos foram atualizados quando a recomendação passou de 3 g para 5 g de creatina por dia.

Nos artigos deste parceiro, usar `affiliate: "black-skull"` e link relativo para
`/cupons/black-skull`, conforme `docs/CONTRATO-ARTIGO-AFILIADO.md`.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/black-skull.png` | Logotipo SVG branco do cabeçalho do site oficial, recolorido para escuro, baixado em 2026-10-13 | Parceiros comerciais no `/sobre` | Identificação da marca parceira |
| `/images/about/partners/black-skull-icon.png` | Ícone SVG da caveira no círculo laranja, do site oficial, achatado sobre branco | Bolinha da home, chip e imagem de compartilhamento | Identificação da marca parceira |
| `/images/logos/watermarks/black-skull.webp` | Silhueta do logotipo | Marca-d'água da página e dos cards | Identificação da marca parceira |
| `/images/logos/bolinhas/black-skull.png` | Ícone SVG da home do site (`https://blackskullusa.vtexassets.com/arquivos/images-newhome-skull.svg`), baixado em 2026-11-11. Só a caveira branca, em 512 × 512 transparente (78% do lado); o círculo laranja virou o `background` (`#FF9601`) | Bolinha da home e de /reviews | Identificação da marca parceira |

Os logos estão no CDN e no mapa de entrega. Para trocar um logo, criar arquivo com nome novo,
conforme `docs/GUIA-MIDIA-EDITORIAL.md`.

- **2026-12-05 (`1-bruto/20261205-reforco/`, `[[black-skull-reforco-fatos-0512]]`):**
  - Banner `Cyber Week até 40% OFF` mantido com `verifiedAt: 2026-12-05` (reconferir em `~12/12`), mas wheys e `Creator 500 g` já subiram frente a `30/11` (`80% HD Refil` `R$ 229,90`; `100% HD 1,8 kg` `R$ 259,90 -> R$ 233,91` novo menor custo por proteína; `Creator 300 g` `R$ 29,90 -> R$ 26,91` empatado por grama com `Creator 500 g` `R$ 49,90 -> R$ 44,91`; `Whey Bar Gourmet Zero` `R$ 89,90 -> R$ 80,91`; `Glutamine 300 g` `R$ 49,90 -> R$ 44,91`).
  - Reclame Aqui `01/06 a 30/11/2026`: `Regular 6,1/10` em 6m (`89` rec, `97,8%` resp, `57,1%` sol, `48,6%` voltariam) e `Regular 6,9/10` em 12m (`71,4%` sol).
