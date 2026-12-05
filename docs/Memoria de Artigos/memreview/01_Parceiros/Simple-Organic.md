---
parceiro: "Simple Organic"
slug_cupom: "simple-organic"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-03-03"
---

# Dossiê Factual: Simple Organic

Parceria iniciada em 03/11/2026 com a página `/cupons/simple-organic` e pacote editorial ativo em `/reviews/loja/simple-organic`. Fica na prateleira de beleza de `/cupons`.

---

## 1. Dados Comerciais & Cupons (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom `S-EMCASACOMCECILIA`: 5% OFF em todo o site | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `simple-organic`) | 2026-12-05 | 2027-01-03 | Entrou em avulso, em kit promocional (`R$ 128 -> R$ 121,60`), no item pago da `Linha POP: leve 2, pague 1` (`R$ 138 -> R$ 65,55` em `02/12` e `05/12`) e sobre o progressivo das `Soluções` (`2 × R$ 99 -> R$ 158,40`, `PDRN + Gaba -> R$ 222,40` e `3 × R$ 99 -> R$ 193,05` em `05/12`) | Alta |
| A política geral de cupons da loja diz que cupom não soma com promoção e não vale em Simple Collabs, Simple Guests, Kits, Duos e Simple Collection, e que cupons valem uma vez por pessoa | condicao_comercial_volatil | `simpleorganic.com.br/pages/politica-de-promocoes-e-cupons` | 2026-12-05 | 2027-01-03 | Nos testes de `03/11`, `10/11`, `22/11`, `02/12` e `05/12`, o código entrou em kit e promoção; relatar sempre como resultado observado no teste e orientar conferir o resumo antes de pagar | Alta |
| Campanha ativa: `Linha POP: leve 2, pague 1` (`01/12/2026 a 03/01/2027`) | condicao_comercial_volatil | Home (`simpleorganic.com.br`) e `/collections/linha-pop` (13 produtos) | 2026-12-05 | 2027-01-04 | Na compra de dois itens da linha POP, o de menor valor sai grátis (`PROMO POP`). Na Clean Friday de novembro, a vitrine havia praticado até 50% OFF (encerrada) | Alta |
| Frete grátis a partir de **R$ 149,00** (calculado após o cupom) | condicao_comercial_volatil | Faixa do topo do site e barra da sacola | 2026-12-05 | 2027-01-03 | Subiu de R$ 99 para R$ 149 em dezembro. No teste de `02/12`, R$ 153,00 com `-R$ 7,65` (5%) caiu para R$ 145,35 e a barra acusou `"Faltam R$3,65 para seu frete grátis!"` | Alta |
| Checkout externo `checkout.simpleorganic.com.br` (Buda Digital) | condicao_comercial_volatil | `checkout.simpleorganic.com.br` | 2026-12-05 | 2027-01-03 | A gaveta `#app-minicart` pode reter código antigo sem migrar ao checkout; no celular, o campo fica recolhido sob `"Exibir resumo da compra: Aplicar cupom/gift card"` no topo. Orientar sempre abrir o resumo e reaplicar `S-EMCASACOMCECILIA` se faltar | Alta |
| Frete pelo CEP (tabela dos Correios), por PAC, Sedex ou JadLog; despacho em 3 a 5 dias úteis depois da confirmação do pagamento | condicao_comercial_volatil | `simpleorganic.com.br/policies/shipping-policy` | 2026-12-05 | 2027-01-03 | Em ações grandes o prazo de expedição pode chegar a 5 dias úteis | Alta |
| Troca ou desistência em até 7 dias corridos depois do recebimento, com o produto na embalagem original, sem uso e com o lacre inviolado | condicao_comercial_volatil | `simpleorganic.com.br/policies/refund-policy` | 2026-12-05 | 2027-01-03 | Pedido por e-mail (`shop@simpleorganic.com.br`), com o número do pedido; sem política especial de troca de Natal publicada | Alta |
| Parcelamento publicado: até 5x sem juros no cartão, com parcela mínima de R$ 30 | condicao_comercial_volatil | `simpleorganic.com.br/pages/politica-de-pagamento` | 2026-12-05 | 2027-01-03 | Cards da vitrine exibem `6x`, mas a página de política mantém `5x` com mínimo de R$ 30; Pix com QR Code válido por 2h sem desconto extra anunciado | Alta |
| Link de afiliado: `https://simpleorganic.com.br//discount/S-EMCASACOMCECILIA` | condicao_comercial_volatil | Bruno, 03/11/2026; `offerUrl` em `src/lib/couponsData.ts` | 2026-11-03 | 2027-02-03 | Vai exatamente como veio (com a barra dupla). Abre a home com o cupom aplicado; links de produto vão limpos | Alta |

### Histórico resumido de testes
- **2026-12-02 (`1-bruto/20261203-reforco/`):**
  - Avulso (`Ultra Sérum Niacinamida`): `R$ 69,00` → `-R$ 3,45` (`5%`) → **`R$ 65,55`**.
  - Kit (`Rotina pele sensível`, de `R$ 182` por `R$ 128`): `R$ 128,00` → `-R$ 6,40` (`5%`) → **`R$ 121,60`** em `checkout.simpleorganic.com.br`.
  - `PROMO POP` (`1x Ultra Sérum Niacinamida R$ 69` + `1x Ultra Sérum Retinol R$ 69`): `Niacinamida` Grátis (`-R$ 69,00`) + `-R$ 3,45` (`5%`) no `Retinol` → **`R$ 65,55`** pelos dois frascos (`R$ 32,78` cada).
  - Piso de frete (`Solução Vitamina C R$ 99 + Hidratante Antioleosidade R$ 54 = R$ 153,00`): caiu a `R$ 145,35` com o código e perdeu o frete grátis por `R$ 3,65` (piso `R$ 149` pós-cupom).
- **2026-11-03 a 2026-11-22 (Clean Friday):** código também aplicou 5% sobre itens e kits promocionais; piso de frete era R$ 99 naquele período.

---

## 2. Fatos Oficiais, Societários, Reputação & Catálogo

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Razão social `SIMPLE ORGANIC BEAUTY S.A.`, CNPJ `24.692.452/0001-40`, Praça Getulio Vargas, 268, Centro, Florianópolis (SC) | fato_oficial | Rodapé do site e Reclame Aqui | 2026-12-05 | 2027-03-03 | — |
| Criada em 2017 em Florianópolis por Patrícia Lima; entrada no grupo Hypera Pharma em 2020; **100% de participação direta da Hypera S.A.** em 30/06/2026 | fato_oficial | `simpleorganic.com.br/pages/sobre-nos` e ITR 2T26 Hypera S.A. (Nota 15, pp. 55–56) | 2026-12-03 | 2027-06-03 | A página *Sobre nós* cita a entrada em 2020; o ITR de junho/2026 registra 100% do capital sem acionistas não controladores |
| Reclame Aqui (`empresa/simple-organic`): `Boa 7,9/10` nos 6 meses (`jun–nov/2026`, `165` recebidas, `100%` respondidas, `81` avaliadas, `82,7%` resolvidas, `69,1%` voltariam, consumidor `6,89`, `2d 7h`); `Ótima 8,4` (12m), `Ótima 8,0` (2025), `Ótima 8,2` (Geral, `21,5%` atraso na entrega) | reputacao_volatil | `reclameaqui.com.br/empresa/simple-organic/` | 2026-12-05 | 2027-01-03 | Selo `Empresa verificada`, 9 anos de cadastro, sem RA1000 |
| `Solução Exossomos + PDRN + Peptídeos` (`solucao-pdrn`): **30 mL**, **R$ 179,00**, PDRN vegano derivado do DNA do arroz, exossomos de centella asiática e peptídeos vegetais, com `Parfum` e `Limonene` no INCI | fato_oficial | `simpleorganic.com.br/products/solucao-pdrn` | 2026-12-03 | 2027-03-03 | #2 em Mais Vendidos da loja; sem % declarado dos três ativos |
| Catálogo em `02/12/2026`: `124` produtos ativos; coleção `/collections/protecao-solar` vazia; 9 kits ativos com página válida em `/collections/kits-e-rotinas` e 3 Caixas de Presente a R$ 12 | fato_oficial | `/products.json` e `/collections/kits-e-rotinas` | 2026-12-05 | 2027-01-03 | Dossiê detalhado em `02_Artigos/simple-organic-reforco-fatos-0212.md` |

---

## 3. Alertas Editoriais

- Usar `affiliate: "simple-organic"` e link relativo para `/cupons/simple-organic`, conforme `docs/CONTRATO-ARTIGO-AFILIADO.md`.
- O link da parceria (`https://simpleorganic.com.br//discount/S-EMCASACOMCECILIA`) só aplica o cupom pela home; links de produto nos artigos vão limpos e o texto orienta conferir o resumo em `checkout.simpleorganic.com.br` e aplicar `S-EMCASACOMCECILIA` se faltar.
- Respostas rápidas enxutas: decisão direta + benefício do cupom em forma curta, deixando tabelas de preços e minúcias para os capítulos do corpo.
- 12 handles antigos da Clean Friday (`hidratante-facial-super-glow`, `kit-body-splash`, `duo-rotina-sem-erro`, `duo-limpeza-regeneracao`, `dupla-limpeza-diaria`, `dupla-anti-manchas`, `kit-lapis-de-boca-...`, `kit-glow-hidratante`, `ritual-noturno-de-regeneracao`, `rotina-anti-idade`, `rotina-pele-madura`, `dupla-antimanchas`) retornam `HTTP 404` desde dezembro de 2026 — nunca linkar.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/simple-organic.png` | Logo oficial (SVG do cabeçalho do site), em 300 px de largura com margem, 340 × 113 | Parceiros comerciais no `/sobre` | Identificação da marca parceira |
| `/images/about/partners/simple-organic-icon.png` | O "S|" do ícone oficial do site (SVG), centralizado em 256 × 256 sobre branco | Bolinha da home, chip e imagem de compartilhamento | Identificação da marca parceira |
| `/images/logos/watermarks/simple-organic.webp` | Logo oficial, 480 × 148, fundo transparente | Marca-d'água da página e dos cards | Identificação da marca parceira |
| `/images/logos/bolinhas/simple-organic.png` | O "S\|" do ícone oficial do site, em SVG, baixado em 2026-11-11, em 512 × 512 transparente (80% do lado) | Bolinha da home e de `/reviews` | Identificação da marca parceira |

- **2026-12-05 (`1-bruto/20261205-reforco/`, `[[simple-organic-reforco-fatos-0512]]`):**
  - Zoom 1:1 confirmou validade `01/12/2026 a 03/01/2027` na arte `SIMPLE WEEK — LEVE 2 PAGUE 1` (`Niacinamida + Ácido Hialurônico` = `R$ 65,55` com `S-EMCASACOMCECILIA`).
  - Desconto progressivo em `/collections/solucoes` (sem datas publicadas): checkout aplicou `15%` em 2 unidades e `30%` em 3 unidades sem cupom, e somou `+5%` com `S-EMCASACOMCECILIA` (`2 × R$ 99 = R$ 158,40`; `PDRN R$ 179 + Gaba R$ 99 = R$ 222,40`; `3 × R$ 99 = R$ 193,05`, todos com frete grátis).
  - Handoff preparado para `/cupons/simple-organic` (`metaTitleMonth: false` -> `568 px` em vez de `679 px`, FAQ de blogueira e canais oficiais, `relatedContent`).
